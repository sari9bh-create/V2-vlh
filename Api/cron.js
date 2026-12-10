export default async function handler(req, res) {
  const secret = req.query?.secret || req.headers["x-cron-secret"] || "";
  if (process.env.CRON_SECRET && secret !== process.env.CRON_SECRET) {
    return res.status(401).json({ ok: false, error: "Unauthorized cron call" });
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !supabaseKey) {
    return res.status(500).json({ ok: false, error: "Missing Supabase environment variables" });
  }

  const cfg = await fetchSupabaseConfig(supabaseUrl, supabaseKey);
  if (!cfg) {
    return res.status(404).json({ ok: false, error: "Config row not found in Supabase" });
  }

  const now = new Date();
  const nowMs = now.getTime();
  const riyadh = new Date(nowMs + 3 * 3600 * 1000);
  const day = riyadh.getUTCDay();
  const hh = String(riyadh.getUTCHours()).padStart(2, "0");
  const mm = String(riyadh.getUTCMinutes()).padStart(2, "0");
  const currentHM = `${hh}:${mm}`;

  const queue = [];
  let dirty = false;

  const startMs = new Date(cfg.gollionStart || "2026-12-09T06:00:00+03:00").getTime();
  const diffMin = Math.floor((nowMs - startMs) / 60000);

  if (diffMin >= 0) {
    const cycleIndex = Math.floor(diffMin / 2880);
    const cyclePos = diffMin % 2880;

    for (const g of cfg.gollionMessages || []) {
      if (g.enabled === false) continue;
      const targetPos = ((Number(g.offset) % 2880) + 2880) % 2880;
      if (cyclePos === targetPos) {
        queue.push({ channel: g.channel || "gollion", text: g.text || "" });
      }
    }

    const heart = cfg.allianceHeart || {};
    const heartPos = ((Number(heart.offsetFromGollionStart ?? 890) % 2880) + 2880) % 2880;

    if (heart.enabled !== false && cyclePos === heartPos && heart.lastDrawCycle !== cycleIndex) {
      heart.lastDrawCycle = cycleIndex;
      dirty = true;
      const pool = Array.isArray(heart.pool) ? [...heart.pool] : [];
      heart.winners = Array.isArray(heart.winners) ? heart.winners : [];

      if (pool.length > 0) {
        heart.emptyCycleStartedAt = null;
        heart.lastEmptyAlertAt = null;
        const winIdx = Math.floor(Math.random() * pool.length);
        const winnerName = String(pool[winIdx]).trim();
        pool.splice(winIdx, 1);
        heart.pool = pool;
        heart.winners.unshift({ name: winnerName, wonAt: now.toISOString() });

        const tpl = heart.winTemplate || "❤️ مبروك لقلب التحالف: {name}";
        queue.push({ channel: "heart", text: tpl.replace(/\{name\}/g, winnerName) });
      } else {
        if (!heart.emptyCycleStartedAt) heart.emptyCycleStartedAt = nowMs;
        heart.lastEmptyAlertAt = nowMs;
        queue.push({
          channel: "heart",
          text: "⚠️ تنبيه: انتهت قائمة أسماء قرعة «قلب التحالف». يرجى إضافة أسماء جديدة من لوحة التحكم."
        });
      }
    }

    const poolCount = Array.isArray(heart.pool) ? heart.pool.length : 0;
    if (heart.enabled !== false && poolCount === 0 && heart.emptyCycleStartedAt) {
      const intervalMs = (Number(heart.emptyAlertIntervalMinutes) || 300) * 60000;
      const lastAlert = Number(heart.lastEmptyAlertAt || heart.emptyCycleStartedAt);
      if (nowMs - lastAlert >= intervalMs) {
        heart.lastEmptyAlertAt = nowMs;
        dirty = true;
        queue.push({
          channel: "heart",
          text: "🔔 تذكير: قائمة أسماء «قلب التحالف» ما زالت فارغة."
        });
      }
    }
  }

  for (const m of cfg.weeklyMessages || []) {
    if (m.enabled === false) continue;
    const matchDay = m.days === "all" || (Array.isArray(m.days) && m.days.includes(day));
    const matchTime = Array.isArray(m.times) && m.times.includes(currentHM);
    if (matchDay && matchTime) {
      queue.push({ channel: m.channel || "events", text: m.text || "" });
    }
  }

  for (const item of queue) {
    const sec = cfg.sections?.[item.channel];
    if (sec && sec.enabled === false) continue;

    const targets = resolveWebhooksForSection(cfg, item.channel);
    const embed = {
      title: sec?.title || sec?.name || item.channel,
      description: item.text,
      color: Number(sec?.color) || 0xF1C40F
    };
    if (sec?.thumbnail && sec.thumbnail.startsWith("http")) {
      embed.thumbnail = { url: sec.thumbnail };
    }
    if (sec?.image && sec.image.startsWith("http")) {
      embed.image = { url: sec.image };
    }

    for (const url of targets) {
      await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: "@everyone",
          allowed_mentions: { parse: ["everyone"] },
          embeds: [embed]
        })
      });
    }
  }

  if (dirty) {
    await saveSupabaseConfig(supabaseUrl, supabaseKey, cfg);
  }

  return res.status(200).json({ ok: true, sentCount: queue.length, timeGMT3: `${hh}:${mm}` });
}

function resolveWebhooksForSection(cfg, sectionId) {
  const urls = new Set();
  for (const ch of cfg.channels || []) {
    if (ch && ch.enabled !== false && ch.sectionId === sectionId && ch.webhook?.startsWith("http")) {
      urls.add(ch.webhook.trim());
    }
  }
  return Array.from(urls);
}

async function fetchSupabaseConfig(url, key) {
  const resp = await fetch(`${url}/rest/v1/app_config?id=eq.main&select=data`, {
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`
    }
  });
  if (!resp.ok) return null;
  const rows = await resp.json();
  return rows?.[0]?.data || null;
}

async function saveSupabaseConfig(url, key, data) {
  await fetch(`${url}/rest/v1/app_config?id=eq.main`, {
    method: "PATCH",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal"
    },
    body: JSON.stringify({ data, updated_at: new Date().toISOString() })
  });
}
