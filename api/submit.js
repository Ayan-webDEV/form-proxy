export default async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const payload =
      typeof req.body === "object" && req.body !== null
        ? req.body
        : JSON.parse(req.body || "{}");

    const googleUrl =
      "https://script.google.com/macros/s/AKfycbxz8IRmiIJMwkwvKob59pY1bP5MkpmM4v412rpGoxFbES9SD8ntWU0bAKrvppPwQTFe/exec"; // <-- change this

    // https://script.google.com/macros/s/AKfycbxz8IRmiIJMwkwvKob59pY1bP5MkpmM4v412rpGoxFbES9SD8ntWU0bAKrvppPwQTFe/exec

    const body = new URLSearchParams(payload).toString();

    const response = await fetch(googleUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });

    const text = await response.text();
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Content-Type", "application/json");
    return res.status(200).send(text);
  } catch (err) {
    console.error("Proxy error:", err);
    res.setHeader("Access-Control-Allow-Origin", "*");
    return res.status(500).json({ error: err.message });
  }
}
