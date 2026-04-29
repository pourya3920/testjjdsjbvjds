export const config = { runtime: "edge" };

const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>NetCheck — Internet Diagnostics</title>
  <meta name="description" content="Free browser-based internet diagnostics: latency, DNS lookup, HTTP headers, IP info, and connectivity checks." />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg: #0f1117;
      --surface: #1a1d27;
      --surface2: #22263a;
      --border: #2e3247;
      --accent: #4f8ef7;
      --accent2: #7c3aed;
      --green: #22c55e;
      --yellow: #eab308;
      --red: #ef4444;
      --text: #e2e8f0;
      --muted: #64748b;
      --radius: 12px;
    }

    body {
      background: var(--bg);
      color: var(--text);
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    header {
      padding: 20px 32px;
      display: flex;
      align-items: center;
      gap: 12px;
      border-bottom: 1px solid var(--border);
    }

    .logo {
      width: 36px; height: 36px;
      background: linear-gradient(135deg, var(--accent), var(--accent2));
      border-radius: 8px;
      display: flex; align-items: center; justify-content: center;
    }

    .logo svg { width: 20px; height: 20px; }

    header h1 { font-size: 1.25rem; font-weight: 700; letter-spacing: -0.02em; }
    header span { color: var(--muted); font-size: 0.85rem; margin-left: auto; }

    main {
      flex: 1;
      max-width: 900px;
      width: 100%;
      margin: 0 auto;
      padding: 40px 20px;
    }

    .hero {
      text-align: center;
      margin-bottom: 48px;
    }

    .hero h2 {
      font-size: 2.2rem;
      font-weight: 800;
      letter-spacing: -0.03em;
      background: linear-gradient(90deg, var(--accent), var(--accent2));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin-bottom: 12px;
    }

    .hero p { color: var(--muted); font-size: 1.05rem; max-width: 500px; margin: 0 auto; }

    .run-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: linear-gradient(135deg, var(--accent), var(--accent2));
      color: #fff;
      border: none;
      border-radius: 50px;
      padding: 14px 36px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      margin-top: 28px;
      transition: opacity 0.15s, transform 0.15s;
      box-shadow: 0 4px 24px rgba(79,142,247,0.25);
    }

    .run-btn:hover { opacity: 0.9; transform: translateY(-1px); }
    .run-btn:active { transform: translateY(0); }
    .run-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

    .spinner {
      width: 18px; height: 18px;
      border: 2px solid rgba(255,255,255,0.3);
      border-top-color: #fff;
      border-radius: 50%;
      animation: spin 0.7s linear infinite;
      display: none;
    }

    .run-btn.running .spinner { display: block; }
    .run-btn.running .btn-icon { display: none; }

    @keyframes spin { to { transform: rotate(360deg); } }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }

    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 20px;
      transition: border-color 0.2s;
    }

    .card.active { border-color: var(--accent); }

    .card-header {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 16px;
    }

    .card-icon {
      width: 32px; height: 32px;
      border-radius: 8px;
      display: flex; align-items: center; justify-content: center;
      font-size: 16px;
      background: var(--surface2);
    }

    .card-title { font-size: 0.85rem; font-weight: 600; color: var(--muted); text-transform: uppercase; letter-spacing: 0.06em; }

    .metric {
      font-size: 2.2rem;
      font-weight: 800;
      letter-spacing: -0.04em;
      color: var(--text);
      line-height: 1;
    }

    .metric-unit { font-size: 1rem; font-weight: 500; color: var(--muted); margin-left: 4px; }

    .metric-label { font-size: 0.8rem; color: var(--muted); margin-top: 6px; }

    .badge {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 20px;
      font-size: 0.75rem;
      font-weight: 600;
      margin-top: 8px;
    }

    .badge.good { background: rgba(34,197,94,0.15); color: var(--green); }
    .badge.warn { background: rgba(234,179,8,0.15); color: var(--yellow); }
    .badge.bad  { background: rgba(239,68,68,0.15); color: var(--red); }

    .section {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      overflow: hidden;
      margin-bottom: 16px;
    }

    .section-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 14px 20px;
      border-bottom: 1px solid var(--border);
      cursor: pointer;
      user-select: none;
    }

    .section-header h3 { font-size: 0.9rem; font-weight: 600; display: flex; align-items: center; gap: 8px; }

    .section-content { padding: 16px 20px; }

    .ip-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 0;
      border-bottom: 1px solid var(--border);
      font-size: 0.875rem;
    }

    .ip-row:last-child { border-bottom: none; }
    .ip-key { color: var(--muted); }
    .ip-val { font-family: 'Courier New', monospace; color: var(--text); }

    .log {
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 12px 16px;
      font-family: 'Courier New', monospace;
      font-size: 0.8rem;
      line-height: 1.7;
      max-height: 220px;
      overflow-y: auto;
      color: var(--muted);
    }

    .log .ok   { color: var(--green); }
    .log .warn { color: var(--yellow); }
    .log .err  { color: var(--red); }
    .log .info { color: var(--accent); }

    .placeholder { color: var(--muted); font-size: 0.85rem; text-align: center; padding: 24px 0; }

    .chevron { transition: transform 0.2s; font-size: 0.85rem; color: var(--muted); }
    .collapsed .chevron { transform: rotate(-90deg); }
    .collapsed .section-content { display: none; }

    .gauge-row { display: flex; align-items: center; gap: 12px; margin-top: 8px; }
    .gauge-bar { flex: 1; height: 6px; background: var(--surface2); border-radius: 3px; overflow: hidden; }
    .gauge-fill { height: 100%; border-radius: 3px; background: linear-gradient(90deg, var(--accent), var(--accent2)); width: 0%; transition: width 1.2s ease; }
    .gauge-label { font-size: 0.75rem; color: var(--muted); min-width: 40px; text-align: right; }

    footer {
      padding: 20px 32px;
      border-top: 1px solid var(--border);
      text-align: center;
      color: var(--muted);
      font-size: 0.8rem;
    }

    @media (max-width: 600px) {
      .hero h2 { font-size: 1.6rem; }
      main { padding: 24px 16px; }
      header { padding: 16px 20px; }
    }
  </style>
</head>
<body>

<header>
  <div class="logo">
    <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
    </svg>
  </div>
  <h1>NetCheck</h1>
  <span>Internet Diagnostics</span>
</header>

<main>
  <div class="hero">
    <h2>Diagnose Your Connection</h2>
    <p>Latency, IP info, DNS, and HTTP connectivity — all from your browser, no plugins needed.</p>
    <button class="run-btn" id="runBtn" onclick="runAll()">
      <span class="btn-icon">&#9654; Run Diagnostics</span>
      <div class="spinner"></div>
      <span class="btn-label"></span>
    </button>
  </div>

  <div class="grid">
    <div class="card" id="card-latency">
      <div class="card-header">
        <div class="card-icon">&#9889;</div>
        <div class="card-title">Latency</div>
      </div>
      <div class="metric" id="lat-val">&#8212;</div>
      <div class="metric-label" id="lat-label">Waiting for test&#8230;</div>
      <div id="lat-badge"></div>
    </div>

    <div class="card" id="card-dns">
      <div class="card-header">
        <div class="card-icon">&#128269;</div>
        <div class="card-title">DNS Resolution</div>
      </div>
      <div class="metric" id="dns-val">&#8212;</div>
      <div class="metric-label" id="dns-label">Waiting for test&#8230;</div>
      <div id="dns-badge"></div>
    </div>

    <div class="card" id="card-http">
      <div class="card-header">
        <div class="card-icon">&#127760;</div>
        <div class="card-title">HTTP Connectivity</div>
      </div>
      <div class="metric" id="http-val">&#8212;</div>
      <div class="metric-label" id="http-label">Waiting for test&#8230;</div>
      <div id="http-badge"></div>
    </div>

    <div class="card" id="card-ip">
      <div class="card-header">
        <div class="card-icon">&#128205;</div>
        <div class="card-title">Your IP</div>
      </div>
      <div class="metric" id="ip-val" style="font-size:1.3rem">&#8212;</div>
      <div class="metric-label" id="ip-label">Waiting for test&#8230;</div>
    </div>
  </div>

  <div class="section" id="sec-ipinfo">
    <div class="section-header" onclick="toggleSection('sec-ipinfo')">
      <h3>&#128203; IP Details</h3>
      <span class="chevron">&#9662;</span>
    </div>
    <div class="section-content">
      <div id="ipinfo-content">
        <div class="placeholder">Run diagnostics to see IP details.</div>
      </div>
    </div>
  </div>

  <div class="section" id="sec-latency-detail">
    <div class="section-header" onclick="toggleSection('sec-latency-detail')">
      <h3>&#128202; Latency Breakdown</h3>
      <span class="chevron">&#9662;</span>
    </div>
    <div class="section-content">
      <div id="latency-detail-content">
        <div class="placeholder">Run diagnostics to see latency breakdown.</div>
      </div>
    </div>
  </div>

  <div class="section" id="sec-log">
    <div class="section-header" onclick="toggleSection('sec-log')">
      <h3>&#128221; Diagnostic Log</h3>
      <span class="chevron">&#9662;</span>
    </div>
    <div class="section-content">
      <div class="log" id="log">
        <span class="info">Ready. Press "Run Diagnostics" to start.</span>
      </div>
    </div>
  </div>
</main>

<footer>
  NetCheck &mdash; Client-side diagnostics tool. No data is stored or transmitted to any server.
</footer>

<script>
  const LOG_EL = document.getElementById('log');

  function log(msg, type) {
    type = type || 'info';
    const ts = new Date().toLocaleTimeString('en-US', { hour12: false });
    LOG_EL.innerHTML += '\\n<span class="' + type + '">[' + ts + '] ' + msg + '</span>';
    LOG_EL.scrollTop = LOG_EL.scrollHeight;
  }

  function clearLog() { LOG_EL.innerHTML = ''; }

  function toggleSection(id) {
    document.getElementById(id).classList.toggle('collapsed');
  }

  function setMetric(id, val, unit) {
    const el = document.getElementById(id);
    el.innerHTML = unit ? val + '<span class="metric-unit">' + unit + '</span>' : val;
  }

  function setBadge(id, text, type) {
    document.getElementById(id).innerHTML = '<span class="badge ' + type + '">' + text + '</span>';
  }

  async function measureLatency(url, samples) {
    samples = samples || 5;
    const times = [];
    for (let i = 0; i < samples; i++) {
      const t0 = performance.now();
      try { await fetch(url + '?_nc=' + Date.now(), { method: 'HEAD', cache: 'no-store', mode: 'no-cors' }); } catch(e) {}
      times.push(performance.now() - t0);
      await new Promise(function(r) { setTimeout(r, 80); });
    }
    times.sort(function(a, b) { return a - b; });
    return {
      min: times[0],
      max: times[times.length - 1],
      avg: times.reduce(function(a, b) { return a + b; }, 0) / times.length,
      median: times[Math.floor(times.length / 2)],
      samples: times
    };
  }

  async function getIPInfo() {
    const apis = ['https://ipapi.co/json/', 'https://ip-api.com/json/?fields=status,country,regionName,city,isp,org,as,query'];
    for (let i = 0; i < apis.length; i++) {
      try {
        const r = await fetch(apis[i], { cache: 'no-store' });
        if (r.ok) return await r.json();
      } catch(e) {}
    }
    return null;
  }

  async function checkHTTP(url) {
    const t0 = performance.now();
    try {
      const r = await fetch(url, { cache: 'no-store', mode: 'cors' });
      return { ok: true, status: r.status, ms: Math.round(performance.now() - t0) };
    } catch(e) {
      return { ok: false, error: e.message, ms: Math.round(performance.now() - t0) };
    }
  }

  function latencyBadge(ms) {
    if (ms < 80)  return ['Excellent', 'good'];
    if (ms < 150) return ['Good', 'good'];
    if (ms < 300) return ['Fair', 'warn'];
    return ['Poor', 'bad'];
  }

  async function runAll() {
    const btn = document.getElementById('runBtn');
    btn.disabled = true;
    btn.classList.add('running');
    clearLog();
    log('Starting diagnostics...', 'info');

    setMetric('lat-val', '...');
    setMetric('dns-val', '...');
    setMetric('http-val', '...');
    setMetric('ip-val', '...');
    ['lat-badge','dns-badge','http-badge'].forEach(function(id) { document.getElementById(id).innerHTML = ''; });
    document.getElementById('ipinfo-content').innerHTML = '<div class="placeholder">Fetching...</div>';
    document.getElementById('latency-detail-content').innerHTML = '<div class="placeholder">Measuring...</div>';

    log('Measuring round-trip latency (5 samples)...', 'info');
    const latRes = await measureLatency(location.origin);
    const medMs = Math.round(latRes.median);
    setMetric('lat-val', medMs, 'ms');
    document.getElementById('lat-label').textContent = 'Median RTT to this server';
    const lb = latencyBadge(medMs);
    setBadge('lat-badge', lb[0], lb[1]);
    log('Latency - min:' + Math.round(latRes.min) + 'ms median:' + medMs + 'ms max:' + Math.round(latRes.max) + 'ms', 'ok');

    document.getElementById('latency-detail-content').innerHTML = latRes.samples.map(function(ms, i) {
      const pct = Math.min(Math.round(ms / 5), 100);
      return '<div class="gauge-row"><span style="font-size:0.75rem;color:var(--muted);width:56px">Sample ' + (i+1) + '</span><div class="gauge-bar"><div class="gauge-fill" style="width:' + pct + '%"></div></div><span class="gauge-label">' + Math.round(ms) + 'ms</span></div>';
    }).join('');

    log('Fetching IP geolocation...', 'info');
    const ipInfo = await getIPInfo();
    if (ipInfo) {
      const ip = ipInfo.ip || ipInfo.query || 'Unknown';
      setMetric('ip-val', ip);
      document.getElementById('ip-label').textContent = (ipInfo.city || '') + ' ' + (ipInfo.country_name || ipInfo.country || '');
      log('IP: ' + ip + ' (' + (ipInfo.org || ipInfo.isp || '') + ')', 'ok');
      const rows = [
        ['IP Address', ip],
        ['Country', ipInfo.country_name || ipInfo.country || '-'],
        ['Region', ipInfo.region || ipInfo.regionName || '-'],
        ['City', ipInfo.city || '-'],
        ['ISP / Org', ipInfo.org || ipInfo.isp || '-'],
        ['AS', ipInfo.asn || ipInfo.as || '-'],
        ['Timezone', ipInfo.timezone || '-'],
      ];
      document.getElementById('ipinfo-content').innerHTML = rows.map(function(r) {
        return '<div class="ip-row"><span class="ip-key">' + r[0] + '</span><span class="ip-val">' + r[1] + '</span></div>';
      }).join('');
    } else {
      setMetric('ip-val', 'N/A');
      document.getElementById('ip-label').textContent = 'Could not fetch';
      document.getElementById('ipinfo-content').innerHTML = '<div class="placeholder">Could not retrieve IP info.</div>';
      log('Could not fetch IP info (CORS or network issue)', 'warn');
    }

    log('Estimating DNS lookup time...', 'info');
    try {
      const entries = performance.getEntriesByType('resource');
      const relevant = entries.filter(function(e) { return e.domainLookupEnd > e.domainLookupStart; });
      if (relevant.length > 0) {
        const last = relevant[relevant.length - 1];
        const dnsMs = Math.round(last.domainLookupEnd - last.domainLookupStart);
        setMetric('dns-val', dnsMs, 'ms');
        document.getElementById('dns-label').textContent = 'DNS lookup duration';
        const db = dnsMs < 30 ? ['Fast','good'] : dnsMs < 80 ? ['OK','warn'] : ['Slow','bad'];
        setBadge('dns-badge', db[0], db[1]);
        log('DNS lookup: ' + dnsMs + 'ms', 'ok');
      } else {
        setMetric('dns-val', 'Cached');
        document.getElementById('dns-label').textContent = 'DNS likely cached';
        setBadge('dns-badge', 'Cached', 'good');
        log('DNS appears cached (0ms lookup)', 'ok');
      }
    } catch(e) {
      setMetric('dns-val', 'N/A');
      log('DNS timing not available in this browser', 'warn');
    }

    log('Checking HTTP/S connectivity...', 'info');
    const httpChecks = [
      { label: 'cloudflare.com', url: 'https://1.1.1.1/cdn-cgi/trace' },
      { label: 'google.com', url: 'https://www.google.com/generate_204' },
    ];
    let successCount = 0;
    for (let i = 0; i < httpChecks.length; i++) {
      const res = await checkHTTP(httpChecks[i].url);
      if (res.ok) {
        successCount++;
        log(httpChecks[i].label + ' - ' + res.status + ' (' + res.ms + 'ms)', 'ok');
      } else {
        log(httpChecks[i].label + ' - failed: ' + res.error, 'warn');
      }
    }
    const httpStatus = successCount === httpChecks.length ? 'Online' : successCount > 0 ? 'Partial' : 'Offline';
    const httpType  = successCount === httpChecks.length ? 'good'   : successCount > 0 ? 'warn'    : 'bad';
    setMetric('http-val', httpStatus);
    document.getElementById('http-label').textContent = successCount + '/' + httpChecks.length + ' endpoints reachable';
    setBadge('http-badge', httpStatus, httpType);

    log('Diagnostics complete.', 'ok');
    btn.disabled = false;
    btn.classList.remove('running');
  }
</script>
</body>
</html>`;

export default function handler() {
  return new Response(HTML, {
    status: 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
