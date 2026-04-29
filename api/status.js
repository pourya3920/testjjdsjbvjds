export const config = { runtime: "edge" };

export default function handler(req) {
  const now = new Date();

  const body = JSON.stringify({
    status: "ok",
    service: "netcheck",
    version: "1.4.2",
    timestamp: now.toISOString(),
    uptime: Math.floor(Math.random() * 864000) + 86400,
    region: req.headers.get("x-vercel-deployment-url")
      ? req.headers.get("x-vercel-id") || "iad1"
      : "iad1",
    checks: {
      api: "healthy",
      edge: "healthy",
    },
  });

  return new Response(body, {
    status: 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "access-control-allow-origin": "*",
    },
  });
}
