// Prüft eine Seite im Browser auf CSP-Verstöße, fehlgeschlagene Requests und Konsolenfehler.
// Nutzung: node tools/check-console.mjs <url>
const CDP = "http://127.0.0.1:9222";
const url = process.argv[2] || "http://127.0.0.1:8090/";

const targets = await (await fetch(CDP + "/json/list")).json();
const page = targets.find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
let id = 0;
const pending = new Map();
const events = [];
const send = (method, params = {}) =>
  new Promise((resolve) => {
    const msgId = ++id;
    pending.set(msgId, resolve);
    ws.send(JSON.stringify({ id: msgId, method, params }));
  });

await new Promise((r) => (ws.onopen = r));
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    pending.get(m.id)(m.result);
    pending.delete(m.id);
    return;
  }
  if (m.method === "Log.entryAdded") events.push(["log", m.params.entry.level, m.params.entry.text]);
  if (m.method === "Runtime.consoleAPICalled")
    events.push(["console", m.params.type, (m.params.args || []).map((a) => a.value).join(" ")]);
  if (m.method === "Runtime.exceptionThrown")
    events.push(["exception", "error", m.params.exceptionDetails.text]);
  if (m.method === "Network.loadingFailed")
    events.push(["network", "error", m.params.errorText]);
};

await send("Page.enable");
await send("Runtime.enable");
await send("Log.enable");
await send("Network.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
await send("Page.navigate", { url });
await new Promise((r) => setTimeout(r, 2000));

const status = await send("Runtime.evaluate", {
  expression: `JSON.stringify({
    title: document.title,
    css: [...document.styleSheets].map(s => (s.href||'inline') + ':' + (()=>{try{return s.cssRules.length}catch(e){return 'blocked'}})()),
    jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].length,
    h1: document.querySelectorAll('h1').length,
    scripts: document.querySelectorAll('script:not([type="application/ld+json"])').length,
    ext: [...document.querySelectorAll('[src],[href]')].map(e=>e.src||e.href).filter(u=>u && !u.startsWith(location.origin) && !u.startsWith('mailto:') && !u.startsWith('tel:')).length
  })`,
  returnByValue: true,
});
console.log(status.result.value);
console.log("events:", JSON.stringify(events, null, 1));
ws.close();
