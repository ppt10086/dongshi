/* Museum mount for ScreenBench's 8 free motions.
 * The HTML, CSS, and JS payloads are the author's originals from motions.js.
 * This file only wraps each payload in a shadow-DOM custom element so it can
 * live on a card. It does not rewrite the effects.
 */
(function () {
  const HOST_CSS = [
    ":host{display:grid;place-items:center;width:100%;min-height:160px;font-family:'Inter','Alibaba PuHuiTi 3.0',-apple-system,'PingFang SC',sans-serif;-webkit-font-smoothing:antialiased;",
    "--ease:cubic-bezier(.16,1,.3,1);--spring:cubic-bezier(.34,1.56,.64,1);",
    "--bg:#0c0c0e;--fg:#f4f4f5;--surface:#1b1b1f;--muted:#71717a;--border:rgba(255,255,255,.1);",
    "background:var(--bg);color:var(--fg);}",
    "*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}",
    "button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}"
  ].join("");

  class BenchMotion extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      const id = this.getAttribute("motion") || "";
      const list = window.ScreenBenchMotions || [];
      const motion = list.find(function (item) { return item.id === id; });
      const root = this.attachShadow({ mode: "open" });
      if (!motion) {
        root.innerHTML = "<p style=\"color:#71717a;font:12px/1.4 sans-serif\">缺少展品。</p>";
        return;
      }
      const style = document.createElement("style");
      style.textContent = HOST_CSS + "\n" + motion.css;
      root.appendChild(style);
      const wrap = document.createElement("div");
      wrap.innerHTML = motion.html;
      while (wrap.firstChild) root.appendChild(wrap.firstChild);
      if (motion.js && motion.js.trim()) {
        const run = new Function("root", motion.js);
        run(root);
      }
    }
  }

  if (!customElements.get("bench-motion")) {
    customElements.define("bench-motion", BenchMotion);
  }
})();
