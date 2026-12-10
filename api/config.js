export default async function handler(req, res) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !supabaseKey) {
    return res.status(500).json({ ok: false, error: "Missing Supabase environment variables" });
  }

  if (req.method === "GET") {
    const resp = await fetch(`${supabaseUrl}/rest/v1/app_config?id=eq.main&select=data`, {
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`
      }
    });
    if (!resp.ok) {
      return res.status(500).json({ ok: false, error: "Failed to load config" });
    }
    const rows = await resp.json();
    return res.status(200).json({ ok: true, config: rows?.[0]?.data || null });
  }

  if (req.method === "POST") {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    const resp = await fetch(`${supabaseUrl}/rest/v1/app_config?id=eq.main`, {
      method: "PATCH",
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal"
      },
      body: JSON.stringify({ data: body, updated_at: new Date().toISOString() })
    });
    if (!resp.ok) {
      return res.status(500).json({ ok: false, error: "Failed to save config" });
    }
    return res.status(200).json({ ok: true });
  }

  return res.status(405).json({ ok: false, error: "Method not allowed" });
}
