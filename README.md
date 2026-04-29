# NetCheck — Internet Diagnostics

A lightweight web app deployed on **Vercel Edge Functions** that measures and displays network quality metrics directly from the browser.

## Features

- Round-trip latency measurement (5 samples with breakdown)
- Public IP address and geolocation info
- DNS lookup timing
- HTTP/S connectivity check
- No plugins, no installs — runs entirely in the browser

## Endpoints

| Path | Response |
|---|---|
| `/` | Diagnostics UI (HTML) |
| `/api/status` | Service health JSON |
| `/api/health` | Same as `/api/status` |
| anything else | 404 HTML page |

## Project structure

```
api/
  home.js       Serves the HTML diagnostics page at /
  index.js      Handles API forwarding based on RELAY_PATH
  status.js     Returns a health-check JSON response
public/
  index.html    Static copy of the UI (for local reference)
  robots.txt
  sitemap.xml
vercel.json     Routing config
```

## Deploy

### Environment variables

| Variable | Description | Example |
|---|---|---|
| `TARGET_DOMAIN` | Base URL of the backend server | `https://api.example.com:2096` |
| `RELAY_PATH` | URL path prefix to forward to the backend | `/mypath` |

### Via Vercel CLI

```bash
npm i -g vercel
vercel login
vercel env add TARGET_DOMAIN
vercel env add RELAY_PATH
vercel --prod
```

### Via Dashboard

1. Import the repo at [vercel.com/new](https://vercel.com/new)
2. Add `TARGET_DOMAIN` and `RELAY_PATH` in **Environment Variables**
3. Click **Deploy**

> After deploying, go to **Settings → Deployment Protection** and set **Vercel Authentication** to **Disabled**.

### Verify

```bash
# Should return HTTP 200 with text/html
curl -I https://your-project.vercel.app/

# Should return JSON
curl https://your-project.vercel.app/api/status
```

## Local development

Open `public/index.html` in a browser to preview the UI.

To test edge functions locally:

```bash
npm i -g vercel
vercel dev
```

## License

MIT
