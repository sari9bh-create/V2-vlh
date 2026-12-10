const DEFAULT_WEBHOOKS = {
  arcadia: "https://discord.com/api/webhooks/1578859974279438386/ANS0YfahkdTvl8JQof7owc5ymmHbTUzmmh_YsAtBj4kV864aPR-W3TrbjQSd0e3iQK5j",
  tank:    "https://discord.com/api/webhooks/1578859071350771904/sDwDrMNsihwTWGuK6dJ6Z34wESdlkpItc88qs4P6LRJQnvLJNUrIHsymrLlZ7kRKZDD8",
  events:  "https://discord.com/api/webhooks/1578859676945219605/a7NRs-7vZXtHhnuK_6LtHDzvOTWw70HfRN4JNxefuHyR5YQYZy2Lmr-B_4iUzMM3sYjd",
  siege:   "https://discord.com/api/webhooks/1578859676945219605/a7NRs-7vZXtHhnuK_6LtHDzvOTWw70HfRN4JNxefuHyR5YQYZy2Lmr-B_4iUzMM3sYjd",
  gollion: "https://discord.com/api/webhooks/1578859676945219605/a7NRs-7vZXtHhnuK_6LtHDzvOTWw70HfRN4JNxefuHyR5YQYZy2Lmr-B_4iUzMM3sYjd",
  turbo:   "https://discord.com/api/webhooks/1578859676945219605/a7NRs-7vZXtHhnuK_6LtHDzvOTWw70HfRN4JNxefuHyR5YQYZy2Lmr-B_4iUzMM3sYjd",
  vs:      "https://discord.com/api/webhooks/1578859676945219605/a7NRs-7vZXtHhnuK_6LtHDzvOTWw70HfRN4JNxefuHyR5YQYZy2Lmr-B_4iUzMM3sYjd",
  heart:   "https://discord.com/api/webhooks/1578859676945219605/a7NRs-7vZXtHhnuK_6LtHDzvOTWw70HfRN4JNxefuHyR5YQYZy2Lmr-B_4iUzMM3sYjd",
  default: "https://discord.com/api/webhooks/1578859676945219605/a7NRs-7vZXtHhnuK_6LtHDzvOTWw70HfRN4JNxefuHyR5YQYZy2Lmr-B_4iUzMM3sYjd"
};

const DEFAULT_SECTIONS = {
  arcadia: { id: "arcadia", name: "الغزو الأركادي", title: "🚨 الغزو الأركادي", color: 0xE74C3C, enabled: true, thumbnail: "", image: "" },
  tank:    { id: "tank",    name: "غارة الخزان",    title: "🔵 غارة الخزان",    color: 0x3498DB, enabled: true, thumbnail: "", image: "" },
  siege:   { id: "siege",   name: "حصار التحالف",   title: "🛡️ حصار التحالف",   color: 0xF1C40F, enabled: true, thumbnail: "", image: "" },
  gollion: { id: "gollion", name: "فخ الغوليون",   title: "🔥 فخ الغوليون",   color: 0xE67E22, enabled: true, thumbnail: "", image: "" },
  events:  { id: "events",  name: "قوة التحدي",     title: "⚡ قوة التحدي",     color: 0xF1C40F, enabled: true, thumbnail: "", image: "" },
  turbo:   { id: "turbo",   name: "سلحفاة تيربو",   title: "🐢 سلحفاة تيربو",   color: 0x2ECC71, enabled: true, thumbnail: "", image: "" },
  vs:      { id: "vs",      name: "تحدي vs",        title: "⚔️ تحدي vs",        color: 0x9B59B6, enabled: true, thumbnail: "", image: "" },
  heart:   { id: "heart",   name: "قلب التحالف",     title: "❤️ قلب التحالف",     color: 0xFF4D6D, enabled: true, thumbnail: "", image: "" }
};

const DEFAULT_CHANNELS = [
  { id: "ch_arcadia", name: "قناة الغزو الأركادي", webhook: DEFAULT_WEBHOOKS.arcadia, sectionId: "arcadia", taskId: "", enabled: true },
  { id: "ch_tank",    name: "قناة غارة الخزان",    webhook: DEFAULT_WEBHOOKS.tank,    sectionId: "tank",    taskId: "", enabled: true },
  { id: "ch_siege",   name: "قناة حصار التحالف",   webhook: DEFAULT_WEBHOOKS.siege,   sectionId: "siege",   taskId: "", enabled: true },
  { id: "ch_gollion", name: "قناة فخ الغوليون",   webhook: DEFAULT_WEBHOOKS.gollion, sectionId: "gollion", taskId: "", enabled: true },
  { id: "ch_events",  name: "قناة قوة التحدي",     webhook: DEFAULT_WEBHOOKS.events,  sectionId: "events",  taskId: "", enabled: true },
  { id: "ch_turbo",   name: "قناة سلحفاة تيربو",   webhook: DEFAULT_WEBHOOKS.turbo,   sectionId: "turbo",   taskId: "", enabled: true },
  { id: "ch_vs",      name: "قناة تحدي vs",        webhook: DEFAULT_WEBHOOKS.vs,      sectionId: "vs",      taskId: "", enabled: true },
  { id: "ch_heart",   name: "قلب التحالف",         webhook: DEFAULT_WEBHOOKS.heart,   sectionId: "heart",   taskId: "", enabled: true }
];

const DEFAULT_HEART = {
  enabled: true,
  offsetFromGollionStart: 890,
  emptyAlertIntervalMinutes: 300,
  emptyAlertChannelId: "ch_heart",
  pool: [],
  winners: [],
  lastDrawCycle: null,
  emptyCycleStartedAt: null,
  lastEmptyAlertAt: null,
  winTemplate: "❤️ ألف مبروك يا قلب التحالف للبطل/ة: {name}!\nتم اختيارك اليوم لتحمل علامة «قلب التحالف» المميزة تقديراً لحضورك وتفاعلك.\nندعو جميع الأعضاء في اللعبة لدعمه باللايكات والورود والهدايا والتفاعل.\nألف مبروك مجدداً وبالتوفيق للجميع في إسعاد أبطالنا!"
};

const DAY_NAMES = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
const LOCAL_STORAGE_KEY = "alliance_panel_config_v1";

function cloneData(obj) {
  return JSON.parse(JSON.stringify(obj));
}

let state = {
  auth: { username: "admin", password: "123" },
  cronSecret: "CHANGE_ME_SECRET",
  gollionStart: "2026-12-09T06:00:00+03:00",
  sections: cloneData(DEFAULT_SECTIONS),
  channels: cloneData(DEFAULT_CHANNELS),
  allianceHeart: cloneData(DEFAULT_HEART),
  gollionMessages: [],
  weeklyMessages: []
};

let activeSectionId = "arcadia";

document.addEventListener("DOMContentLoaded", () => {
  loadInitialState();
  bindEvents();
});

function loadInitialState() {
  const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      state = {
        ...state,
        ...parsed,
        sections: { ...DEFAULT_SECTIONS, ...(parsed.sections || {}) },
        channels: Array.isArray(parsed.channels) ? parsed.channels : cloneData(DEFAULT_CHANNELS),
        allianceHeart: { ...DEFAULT_HEART, ...(parsed.allianceHeart || {}) }
      };
    } catch (_) {}
  }
}

function saveStateLocal() {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
}

function bindEvents() {
  document.getElementById("loginBtn").addEventListener("click", () => {
    const u = document.getElementById("loginUser").value.trim();
    const p = document.getElementById("loginPass").value;
    if (u === state.auth.username && p === state.auth.password) {
      document.getElementById("loginScreen").classList.add("hidden");
      document.getElementById("dashboardApp").classList.remove("hidden");
      renderAll();
    } else {
      alert("بيانات الدخول غير صحيحة");
    }
  });

  document.getElementById("logoutBtn").addEventListener("click", () => {
    document.getElementById("dashboardApp").classList.add("hidden");
    document.getElementById("loginScreen").classList.remove("hidden");
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });

  document.getElementById("activeSectionSelect").addEventListener("change", (e) => {
    activeSectionId = e.target.value;
    renderSectionEditor();
  });

  document.getElementById("addSectionBtn").addEventListener("click", () => {
    const id = "sec_" + Date.now();
    state.sections[id] = {
      id,
      name: "قسم جديد",
      title: "📌 قسم جديد",
      color: 0x3498DB,
      enabled: true,
      thumbnail: "",
      image: ""
    };
    activeSectionId = id;
    renderAll();
  });

  document.getElementById("addChannelBtn").addEventListener("click", () => {
    state.channels.push({
      id: "ch_" + Date.now(),
      name: "قناة جديدة",
      webhook: "",
      sectionId: activeSectionId || "events",
      taskId: "",
      enabled: true
    });
    renderChannels();
  });

  document.getElementById("addWeeklyTaskBtn").addEventListener("click", () => {
    state.weeklyMessages.unshift({
      id: "m_" + Date.now(),
      taskName: "مهمة أسبوعية جديدة",
      enabled: true,
      days: "all",
      times: ["12:00"],
      channel: activeSectionId || "events",
      text: "نص التنبيه الجديد."
    });
    renderTasks();
  });

  document.getElementById("addGollionTaskBtn").addEventListener("click", () => {
    state.gollionMessages.push({
      id: "g_" + Date.now(),
      taskName: "تنبيه فخ الغوليون",
      enabled: true,
      offset: 900,
      channel: "gollion",
      text: "تنبيه فخ الغوليون."
    });
    renderTasks();
  });

  document.getElementById("taskFilterSection").addEventListener("change", renderTasks);
  document.getElementById("drawSaveOnlyBtn").addEventListener("click", () => performHeartDraw(false));
  document.getElementById("drawSendNowBtn").addEventListener("click", () => performHeartDraw(true));
  document.getElementById("saveAllBtn").addEventListener("click", saveAllConfig);
}

function renderAll() {
  populateSectionSelectors();
  renderSectionEditor();
  renderChannels();
  renderHeart();
  renderTasks();
  renderSettings();
}

function populateSectionSelectors() {
  const secList = Object.values(state.sections);
  if (!state.sections[activeSectionId] && secList.length > 0) {
    activeSectionId = secList[0].id;
  }

  const activeSel = document.getElementById("activeSectionSelect");
  activeSel.innerHTML = secList
    .map((s) => `<option value="${esc(s.id)}" ${s.id === activeSectionId ? "selected" : ""}>${esc(s.name)}</option>`)
    .join("");

  const filterSel = document.getElementById("taskFilterSection");
  const prevFilter = filterSel.value || "all";
  filterSel.innerHTML =
    `<option value="all">كل الأقسام</option>` +
    secList.map((s) => `<option value="${esc(s.id)}" ${s.id === prevFilter ? "selected" : ""}>${esc(s.name)}</option>`).join("");
}

function renderSectionEditor() {
  const sec = state.sections[activeSectionId];
  const container = document.getElementById("sectionEditorContainer");
  if (!sec) {
    container.innerHTML = `<p class="muted">لا يوجد قسم محدد.</p>`;
    return;
  }

  const hexColor = "#" + Number(sec.color || 0xF1C40F).toString(16).padStart(6, "0");
  const sectionTasks = [
    ...state.weeklyMessages.filter((m) => m.channel === sec.id),
    ...state.gollionMessages.filter((g) => g.channel === sec.id)
  ];
  const sampleText = sectionTasks[0]?.text || "معاينة نص التنبيه المعمّم على رسائل هذا القسم.";

  container.innerHTML = `
    <div class="sub-card">
      <div class="section-header">
        <div class="inline-row">
          <span class="badge ${sec.enabled !== false ? "on" : "off"}">${sec.enabled !== false ? "مفعّل" : "متوقف"}</span>
          <strong>${esc(sec.name)}</strong>
        </div>
        <div class="actions-row">
          <button id="toggleSecBtn" class="btn warning">${sec.enabled !== false ? "إيقاف القسم" : "تشغيل القسم"}</button>
          <button id="deleteSecBtn" class="btn danger">حذف القسم</button>
        </div>
      </div>

      <div class="grid-2">
        <div>
          <label class="field-label">اسم القسم</label>
          <input id="secNameInput" type="text" value="${esc(sec.name)}" />

          <label class="field-label">عنوان البطاقة في ديسكورد (يُعمّم على رسائل القسم)</label>
          <input id="secTitleInput" type="text" value="${esc(sec.title)}" />

          <label class="field-label">لون البطاقة (يُعمّم على رسائل القسم)</label>
          <input id="secColorInput" type="color" value="${hexColor}" />
        </div>

        <div>
          <label class="field-label">الصورة المربعة الصغيرة (Thumbnail — رابط أو رفع ملف، تُعمّم على القسم)</label>
          <div class="inline-row">
            <input id="secThumbInput" type="text" value="${esc(sec.thumbnail || "")}" placeholder="https://... أو صورة مرفوعة" />
            <input id="secThumbFile" type="file" accept="image/*" />
            <button id="clearSecThumbBtn" class="btn secondary">مسح</button>
          </div>

          <label class="field-label">الصورة السفلية الكبيرة (Image — رابط أو رفع ملف، تُعمّم على القسم)</label>
          <div class="inline-row">
            <input id="secImageInput" type="text" value="${esc(sec.image || "")}" placeholder="https://... أو صورة مرفوعة" />
            <input id="secImageFile" type="file" accept="image/*" />
            <button id="clearSecImageBtn" class="btn secondary">مسح</button>
          </div>
        </div>
      </div>

      <div class="discord-preview-box">
        <div class="discord-mention">@everyone</div>
        <div class="discord-embed" style="border-right-color:${hexColor}">
          <div>
            <div class="discord-embed-title">${esc(sec.title || sec.name)}</div>
            <div class="discord-embed-desc">${esc(sampleText)}</div>
          </div>
          ${sec.thumbnail ? `<img class="discord-thumb" src="${esc(sec.thumbnail)}" alt="thumbnail preview" />` : ""}
        </div>
        ${sec.image ? `<img class="discord-banner" src="${esc(sec.image)}" alt="banner preview" />` : ""}
      </div>
    </div>
  `;

  document.getElementById("secNameInput").addEventListener("input", (e) => {
    sec.name = e.target.value;
    populateSectionSelectors();
  });
  document.getElementById("secTitleInput").addEventListener("input", (e) => {
    sec.title = e.target.value;
    renderSectionEditor();
  });
  document.getElementById("secColorInput").addEventListener("input", (e) => {
    sec.color = parseInt(e.target.value.slice(1), 16);
    renderSectionEditor();
  });
  document.getElementById("secThumbInput").addEventListener("change", (e) => {
    sec.thumbnail = e.target.value.trim();
    renderSectionEditor();
  });
  document.getElementById("secImageInput").addEventListener("change", (e) => {
    sec.image = e.target.value.trim();
    renderSectionEditor();
  });
  document.getElementById("secThumbFile").addEventListener("change", (e) => {
    readFileAsDataUrl(e.target.files?.[0], (dataUrl) => {
      sec.thumbnail = dataUrl;
      renderSectionEditor();
    });
  });
  document.getElementById("secImageFile").addEventListener("change", (e) => {
    readFileAsDataUrl(e.target.files?.[0], (dataUrl) => {
      sec.image = dataUrl;
      renderSectionEditor();
    });
  });
  document.getElementById("clearSecThumbBtn").addEventListener("click", () => {
    sec.thumbnail = "";
    renderSectionEditor();
  });
  document.getElementById("clearSecImageBtn").addEventListener("click", () => {
    sec.image = "";
    renderSectionEditor();
  });
  document.getElementById("toggleSecBtn").addEventListener("click", () => {
    sec.enabled = sec.enabled === false ? true : false;
    renderSectionEditor();
  });
  document.getElementById("deleteSecBtn").addEventListener("click", () => {
    if (Object.keys(state.sections).length <= 1) {
      alert("يجب الإبقاء على قسم واحد على الأقل");
      return;
    }
    delete state.sections[sec.id];
    activeSectionId = Object.keys(state.sections)[0];
    renderAll();
  });
}

function renderChannels() {
  const container = document.getElementById("channelsContainer");
  container.innerHTML = state.channels
    .map((ch, idx) => `
      <div class="sub-card">
        <div class="section-header">
          <div class="inline-row">
            <span class="badge ${ch.enabled !== false ? "on" : "off"}">${ch.enabled !== false ? "مفعّلة" : "متوقفة"}</span>
            <input type="text" data-ch-name="${idx}" value="${esc(ch.name)}" placeholder="اسم القناة" style="max-width:240px" />
          </div>
          <div class="actions-row">
            <button type="button" class="btn warning" data-ch-toggle="${idx}">${ch.enabled !== false ? "إيقاف" : "تشغيل"}</button>
            <button type="button" class="btn danger" data-ch-del="${idx}">حذف</button>
          </div>
        </div>
        <div class="grid-2">
          <div>
            <label class="field-label">رابط Discord Webhook</label>
            <input type="text" data-ch-url="${idx}" value="${esc(ch.webhook)}" placeholder="https://discord.com/api/webhooks/..." />
          </div>
          <div>
            <label class="field-label">القسم / الفعالية المخصصة لتوجيه رسائله إلى هذه القناة</label>
            <select data-ch-sec="${idx}">
              ${Object.values(state.sections)
                .map((s) => `<option value="${esc(s.id)}" ${s.id === ch.sectionId ? "selected" : ""}>${esc(s.name)}</option>`)
                .join("")}
            </select>
          </div>
        </div>
      </div>
    `)
    .join("");

  container.querySelectorAll("[data-ch-name]").forEach((el) => {
    el.addEventListener("input", (e) => {
      state.channels[Number(e.target.dataset.chName)].name = e.target.value;
    });
  });
  container.querySelectorAll("[data-ch-url]").forEach((el) => {
    el.addEventListener("input", (e) => {
      state.channels[Number(e.target.dataset.chUrl)].webhook = e.target.value.trim();
    });
  });
  container.querySelectorAll("[data-ch-sec]").forEach((el) => {
    el.addEventListener("change", (e) => {
      state.channels[Number(e.target.dataset.chSec)].sectionId = e.target.value;
    });
  });
  container.querySelectorAll("[data-ch-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.chToggle);
      state.channels[i].enabled = state.channels[i].enabled === false ? true : false;
      renderChannels();
    });
  });
  container.querySelectorAll("[data-ch-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.channels.splice(Number(btn.dataset.chDel), 1);
      renderChannels();
    });
  });
}

function renderHeart() {
  const heart = state.allianceHeart;
  const pool = Array.isArray(heart.pool) ? heart.pool : [];
  const winners = Array.isArray(heart.winners) ? heart.winners : [];

  document.getElementById("heartContainer").innerHTML = `
    <div class="grid-2">
      <div class="sub-card">
        <label class="inline-row">
          <input id="heartEnabledCheck" type="checkbox" ${heart.enabled !== false ? "checked" : ""} />
          <strong>تفعيل قرعة قلب التحالف</strong>
        </label>

        <label class="field-label">إزاحة وقت التشغيل بالدقائق من بداية دورة فخ الغوليون (890 = قبل 21:00 بـ 10 دقائق)</label>
        <input id="heartOffsetInput" type="number" value="${Number(heart.offsetFromGollionStart ?? 890)}" />

        <label class="field-label">فترة تكرار تنبيه نفاد القائمة بالدقائق (300 = كل 5 ساعات)</label>
        <input id="heartEmptyIntervalInput" type="number" value="${Number(heart.emptyAlertIntervalMinutes ?? 300)}" />

        <label class="field-label">قائمة الأسماء دفعة واحدة (اسم واحد في كل سطر — المتبقي: ${pool.length})</label>
        <textarea id="heartPoolTextarea" placeholder="اسم العضو الأول&#10;اسم العضو الثاني&#10;اسم العضو الثالث">${esc(pool.join("\n"))}</textarea>
      </div>

      <div class="sub-card">
        <label class="field-label">قالب رسالة الفوز (استخدم {name} لاسم الفائز)</label>
        <textarea id="heartTemplateTextarea">${esc(heart.winTemplate || "")}</textarea>

        <label class="field-label">سجل الفائزين (${winners.length})</label>
        <div class="sub-card">
          ${
            winners.length === 0
              ? `<p class="muted">لا يوجد فائزون مسجلون بعد.</p>`
              : winners.map((w) => `<p class="muted">❤️ <strong>${esc(w.name)}</strong> — ${esc(w.wonAt || "")}</p>`).join("")
          }
        </div>
      </div>
    </div>
  `;

  document.getElementById("heartEnabledCheck").addEventListener("change", (e) => {
    heart.enabled = e.target.checked;
  });
  document.getElementById("heartOffsetInput").addEventListener("change", (e) => {
    heart.offsetFromGollionStart = Number(e.target.value || 890);
  });
  document.getElementById("heartEmptyIntervalInput").addEventListener("change", (e) => {
    heart.emptyAlertIntervalMinutes = Number(e.target.value || 300);
  });
  document.getElementById("heartPoolTextarea").addEventListener("input", (e) => {
    heart.pool = e.target.value.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  });
  document.getElementById("heartTemplateTextarea").addEventListener("input", (e) => {
    heart.winTemplate = e.target.value;
  });
}

function performHeartDraw(sendToDiscord) {
  const pool = state.allianceHeart.pool || [];
  if (pool.length === 0) {
    alert("القائمة فارغة! أضف أسماء أولاً.");
    return;
  }
  const idx = Math.floor(Math.random() * pool.length);
  const winner = pool.splice(idx, 1)[0];
  state.allianceHeart.winners.unshift({
    name: winner,
    wonAt: new Date().toISOString()
  });
  saveStateLocal();
  renderHeart();
  alert(`تم اختيار الفائز: ${winner} وحذفه من القائمة${sendToDiscord ? " (سيتم الإرسال عبر نقطة التشغيل/الاختبار)" : ""}`);
}

function renderTasks() {
  const filter = document.getElementById("taskFilterSection").value || "all";
  const container = document.getElementById("tasksContainer");

  const weeklyFiltered = state.weeklyMessages
    .map((m, idx) => ({ m, idx }))
    .filter(({ m }) => filter === "all" || m.channel === filter);

  const gollionFiltered = state.gollionMessages
    .map((g, idx) => ({ g, idx }))
    .filter(({ g }) => filter === "all" || g.channel === filter);

  container.innerHTML = `
    <h3>المهام الأسبوعية (${weeklyFiltered.length})</h3>
    ${weeklyFiltered.map(({ m, idx }) => {
      const isAll = m.days === "all";
      return `
        <div class="sub-card">
          <div class="section-header">
            <div class="inline-row">
              <span class="badge ${m.enabled !== false ? "on" : "off"}">${m.enabled !== false ? "مفعّلة" : "متوقفة"}</span>
              <input type="text" data-w-name="${idx}" value="${esc(m.taskName || "")}" style="max-width:240px" />
              <select data-w-sec="${idx}" style="max-width:180px">
                ${Object.values(state.sections)
                  .map((s) => `<option value="${esc(s.id)}" ${s.id === m.channel ? "selected" : ""}>${esc(s.name)}</option>`)
                  .join("")}
              </select>
              <input type="text" data-w-times="${idx}" value="${esc((m.times || []).join(", "))}" placeholder="03:00, 15:00" style="max-width:160px" />
            </div>
            <div class="actions-row">
              <button type="button" class="btn warning" data-w-toggle="${idx}">${m.enabled !== false ? "إيقاف" : "تشغيل"}</button>
              <button type="button" class="btn danger" data-w-del="${idx}">حذف</button>
            </div>
          </div>

          <div class="days-grid">
            <label class="day-chip">
              <input type="checkbox" data-w-all="${idx}" ${isAll ? "checked" : ""} /> كل الأيام
            </label>
            ${DAY_NAMES.map((dayLabel, dayNum) => {
              const checked = !isAll && Array.isArray(m.days) && m.days.includes(dayNum);
              return `
                <label class="day-chip">
                  <input type="checkbox" data-w-day="${idx}:${dayNum}" ${checked ? "checked" : ""} ${isAll ? "disabled" : ""} />
                  ${dayLabel}
                </label>
              `;
            }).join("")}
          </div>

          <label class="field-label">نص الرسالة</label>
          <textarea data-w-text="${idx}">${esc(m.text || "")}</textarea>
        </div>
      `;
    }).join("")}

    <h3 style="margin-top:20px">رسائل فخ الغوليون (${gollionFiltered.length})</h3>
    ${gollionFiltered.map(({ g, idx }) => `
      <div class="sub-card">
        <div class="section-header">
          <div class="inline-row">
            <span class="badge ${g.enabled !== false ? "on" : "off"}">${g.enabled !== false ? "مفعّلة" : "متوقفة"}</span>
            <input type="text" data-g-name="${idx}" value="${esc(g.taskName || "")}" style="max-width:240px" />
            <span>الإزاحة (دقيقة):</span>
            <input type="number" data-g-offset="${idx}" value="${Number(g.offset || 0)}" style="max-width:110px" />
          </div>
          <div class="actions-row">
            <button type="button" class="btn warning" data-g-toggle="${idx}">${g.enabled !== false ? "إيقاف" : "تشغيل"}</button>
            <button type="button" class="btn danger" data-g-del="${idx}">حذف</button>
          </div>
        </div>
        <label class="field-label">نص الرسالة</label>
        <textarea data-g-text="${idx}">${esc(g.text || "")}</textarea>
      </div>
    `).join("")}
  `;

  container.querySelectorAll("[data-w-name]").forEach((el) => {
    el.addEventListener("input", (e) => {
      state.weeklyMessages[Number(e.target.dataset.wName)].taskName = e.target.value;
    });
  });
  container.querySelectorAll("[data-w-sec]").forEach((el) => {
    el.addEventListener("change", (e) => {
      state.weeklyMessages[Number(e.target.dataset.wSec)].channel = e.target.value;
      renderTasks();
    });
  });
  container.querySelectorAll("[data-w-times]").forEach((el) => {
    el.addEventListener("input", (e) => {
      state.weeklyMessages[Number(e.target.dataset.wTimes)].times = e.target.value.split(",").map((s) => s.trim()).filter(Boolean);
    });
  });
  container.querySelectorAll("[data-w-all]").forEach((el) => {
    el.addEventListener("change", (e) => {
      const i = Number(e.target.dataset.wAll);
      state.weeklyMessages[i].days = e.target.checked ? "all" : [1];
      renderTasks();
    });
  });
  container.querySelectorAll("[data-w-day]").forEach((el) => {
    el.addEventListener("change", (e) => {
      const [iStr, dStr] = e.target.dataset.wDay.split(":");
      const item = state.weeklyMessages[Number(iStr)];
      const dayNum = Number(dStr);
      let arr = Array.isArray(item.days) ? [...item.days] : [];
      if (e.target.checked && !arr.includes(dayNum)) arr.push(dayNum);
      if (!e.target.checked) arr = arr.filter((x) => x !== dayNum);
      item.days = arr;
    });
  });
  container.querySelectorAll("[data-w-text]").forEach((el) => {
    el.addEventListener("input", (e) => {
      state.weeklyMessages[Number(e.target.dataset.wText)].text = e.target.value;
    });
  });
  container.querySelectorAll("[data-w-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.wToggle);
      state.weeklyMessages[i].enabled = state.weeklyMessages[i].enabled === false ? true : false;
      renderTasks();
    });
  });
  container.querySelectorAll("[data-w-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.weeklyMessages.splice(Number(btn.dataset.wDel), 1);
      renderTasks();
    });
  });

  container.querySelectorAll("[data-g-name]").forEach((el) => {
    el.addEventListener("input", (e) => {
      state.gollionMessages[Number(e.target.dataset.gName)].taskName = e.target.value;
    });
  });
  container.querySelectorAll("[data-g-offset]").forEach((el) => {
    el.addEventListener("input", (e) => {
      state.gollionMessages[Number(e.target.dataset.gOffset)].offset = Number(e.target.value || 0);
    });
  });
  container.querySelectorAll("[data-g-text]").forEach((el) => {
    el.addEventListener("input", (e) => {
      state.gollionMessages[Number(e.target.dataset.gText)].text = e.target.value;
    });
  });
  container.querySelectorAll("[data-g-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.gToggle);
      state.gollionMessages[i].enabled = state.gollionMessages[i].enabled === false ? true : false;
      renderTasks();
    });
  });
  container.querySelectorAll("[data-g-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.gollionMessages.splice(Number(btn.dataset.gDel), 1);
      renderTasks();
    });
  });
}

function renderSettings() {
  const cronUrl = `${window.location.origin}/api/cron?secret=${encodeURIComponent(state.cronSecret)}`;
  document.getElementById("settingsContainer").innerHTML = `
    <div class="grid-2">
      <div class="sub-card">
        <label class="field-label">اسم المستخدم للوحة</label>
        <input id="setUserInput" type="text" value="${esc(state.auth.username)}" />

        <label class="field-label">كلمة المرور للوحة</label>
        <input id="setPassInput" type="password" value="${esc(state.auth.password)}" />

        <label class="field-label">مفتاح حماية نقطة التشغيل للمراسل (cron-job.org)</label>
        <input id="setSecretInput" type="text" value="${esc(state.cronSecret)}" />
      </div>

      <div class="sub-card">
        <label class="field-label">بداية دورة فخ الغوليون (ISO مع GMT+3)</label>
        <input id="setGollionStartInput" type="text" value="${esc(state.gollionStart)}" />

        <label class="field-label">رابط التشغيل الذي يضبط في المراسل (cron-job.org) كل دقيقة</label>
        <input type="text" readonly value="${esc(cronUrl)}" />
        <p class="muted">ضع هذا الرابط في مهمة cron-job.org بتكرار كل دقيقة (Every 1 minute).</p>
      </div>
    </div>
  `;

  document.getElementById("setUserInput").addEventListener("input", (e) => {
    state.auth.username = e.target.value.trim() || "admin";
  });
  document.getElementById("setPassInput").addEventListener("input", (e) => {
    state.auth.password = e.target.value;
  });
  document.getElementById("setSecretInput").addEventListener("input", (e) => {
    state.cronSecret = e.target.value.trim() || "CHANGE_ME_SECRET";
    renderSettings();
  });
  document.getElementById("setGollionStartInput").addEventListener("input", (e) => {
    state.gollionStart = e.target.value.trim();
  });
}

async function saveAllConfig() {
  saveStateLocal();
  try {
    const res = await fetch("/api/config", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-user": state.auth.username,
        "x-admin-pass": state.auth.password
      },
      body: JSON.stringify(state)
    });
    if (res.ok) {
      alert("تم حفظ كافة التعديلات في قاعدة البيانات بنجاح");
      return;
    }
  } catch (_) {}
  alert("تم حفظ التعديلات محلياً في المتصفح (اربط /api/config بقاعدة بيانات Supabase لحفظها سحابياً)");
}

function readFileAsDataUrl(file, cb) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => cb(String(reader.result || ""));
  reader.readAsDataURL(file);
}

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
