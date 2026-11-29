// axe-core direkt im Browser ausführen und Kontrastdaten ausgeben (Diagnose).
import { readFileSync } from "node:fs";

const CDP = "http://127.0.0.1:9222";
const url = process.argv[2] || "http://127.0.0.1:8080/notar/";
const width = Number(process.argv[3] || 1024);
const height = Number(process.argv[4] || 768);

const axeSource = readFileSync("node_modules/axe-core/axe.min.js", "utf8");
const targets = await (await fetch(CDP + "/json/list")).json();
const page = targets.find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
let id = 0;
const pending = new Map();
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
  }
};

await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
await send("Page.enable");
await send("Page.navigate", { url });
await new Promise((r) => setTimeout(r, 1500));
await send("Runtime.evaluate", { expression: axeSource });
const res = await send("Runtime.evaluate", {
  expression: `axe.run(document, { runOnly: ['color-contrast'] }).then(r => JSON.stringify({
    v: axe.version,
    vw: innerWidth,
    violations: r.violations.map(v => ({ id: v.id, nodes: v.nodes.slice(0,6).map(n => ({ target: n.target, msg: n.any[0] && n.any[0].message, data: n.any[0] && n.any[0].data })) })),
    incomplete: r.incomplete.length
  }))`,
  awaitPromise: true,
  returnByValue: true,
});
console.log(res.result.value);
ws.close();
