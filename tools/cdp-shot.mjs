// Screenshot + Overflow-Diagnose über CDP (Node >= 22).
// Nutzung: node tools/cdp-shot.mjs <url> <out.png> <breite>
import { writeFileSync } from "node:fs";

const CDP = "http://127.0.0.1:9222";
const url = process.argv[2] || "http://127.0.0.1:8080/";
const out = process.argv[3] || "/tmp/shot.png";
const width = Number(process.argv[4] || 390);
const height = Number(process.argv[5] || 1400);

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
  const msg = JSON.parse(e.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg.result);
    pending.delete(msg.id);
  }
};

const mobile = width < 600;
await send("Emulation.setDeviceMetricsOverride", {
  width,
  height,
  deviceScaleFactor: 1,
  mobile,
});
await send("Page.enable");
await send("Page.navigate", { url });
await new Promise((r) => setTimeout(r, 1200));

const diag = await send("Runtime.evaluate", {
  expression: `JSON.stringify((() => {
    const vw = document.documentElement.clientWidth;
    const out = [];
    document.querySelectorAll("*").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && (r.right > vw + 1 || r.left < -1)) {
        out.push({ tag: el.tagName.toLowerCase(), cls: typeof el.className === "string" ? el.className : "", w: Math.round(r.width), right: Math.round(r.right) });
      }
    });
    return { vw, scrollW: document.documentElement.scrollWidth, offenders: out.slice(0, 10) };
  })())`,
  returnByValue: true,
});
console.log(diag.result.value);

const h = await send("Runtime.evaluate", {
  expression: "document.documentElement.scrollHeight",
  returnByValue: true,
});
const cap = Number(process.argv[6] || (mobile ? 1800 : 4200));
const fullHeight = Math.min(Number(h.result.value), cap);
await send("Emulation.setDeviceMetricsOverride", {
  width,
  height: fullHeight,
  deviceScaleFactor: 1,
  mobile,
});
await new Promise((r) => setTimeout(r, 400));
const shot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
writeFileSync(out, Buffer.from(shot.data, "base64"));
console.log("saved", out, width + "x" + fullHeight);
ws.close();
