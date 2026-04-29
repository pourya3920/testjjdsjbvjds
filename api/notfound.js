export const config = { runtime: "edge" };

const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>404 — Not Found | NetCheck</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: #0f1117;
      color: #e2e8f0;
      font-family: 'Segoe UI', system-ui, sans-serif;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 24px;
    }
    .code {
      font-size: 6rem;
      font-weight: 900;
      letter-spacing: -0.05em;
      background: linear-gradient(135deg, #4f8ef7, #7c3aed);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      line-height: 1;
      margin-bottom: 16px;
    }
    h1 { font-size: 1.4rem; font-weight: 600; margin-bottom: 10px; }
    p { color: #64748b; font-size: 0.95rem; max-width: 380px; line-height: 1.6; }
    a {
      display: inline-block;
      margin-top: 28px;
      padding: 10px 28px;
      background: linear-gradient(135deg, #4f8ef7, #7c3aed);
      color: #fff;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 0.9rem;
    }
    a:hover { opacity: 0.85; }
  </style>
</head>
<body>
  <div class="code">404</div>
  <h1>Page Not Found</h1>
  <p>The page you are looking for does not exist or has been moved.</p>
  <a href="/">Go to NetCheck</a>
</body>
</html>`;

export default function handler() {
  return new Response(HTML, {
    status: 404,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}
