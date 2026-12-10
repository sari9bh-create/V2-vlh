export default async function handler(req, res) {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

  if (!url || !token) {
    return res.status(500).json({ ok: false, error: "Missing Upstash/KV environment variables" });
  }

  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json"
  };

  if (req.method === "GET") {
    try {
      const resp = await fetch(`${url}/get/valhalla_main_config`, { headers });
      if (!resp.ok) {
        return res.status(500).json({ ok: false, error: "Failed to load config" });
      }
      const json = await resp.json();
      const parsed = json?.result ? JSON.parse(json.result) : null;
      return res.status(200).json({ ok: true, config: parsed });
    } catch (err) {
      return res.status(500).json({ ok: false, error: err.message || "Failed to load config" });
    }
  }

  if (req.method === "POST") {
    try {
      const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
      const resp = await fetch(`${url}/set/valhalla_main_config`, {
        method: "POST",
        headers,
        body: JSON.stringify(JSON.stringify(body))
      });
      if (!resp.ok) {
        return res.status(500).json({ ok: false, error: "Failed to save config" });
      }
      return res.status(200).json({ ok: true });
    } catch (err) {
      return res.status(500).json({ ok: false, error: err.message || "Failed to save config" });
    }
  }

  return res.status(405).json({ ok: false, error: "Method not allowed" });
}
