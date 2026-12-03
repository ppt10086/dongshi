/* Museum mount for nine UI Moments original controls.
 * Payloads and interaction helpers are the author's originals.
 * This file only wraps each payload in a shadow-DOM custom element
 * so it can live on a card. It does not rewrite the effects.
 */
(function () {
  const FONT = "@font-face{font-family:Geist;src:url('vendor/ui-moments/fonts/Geist-latin-wght.woff2') format('woff2');font-weight:100 900;font-display:swap;}";
  const HOST = ":host{display:block;width:100%;height:100%;min-height:180px;background:#161618;color:#fafafa;}";

  class MomentsCard extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      const id = this.getAttribute("exhibit") || "";
      const payload = (window.UiMomentsPayloads || {})[id];
      const shadow = this.attachShadow({ mode: "open" });
      if (!payload) {
        shadow.innerHTML = "<p style=\"color:#9a9aa1;font:12px/1.4 sans-serif\">缺少展品。</p>";
        return;
      }

      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "vendor/ui-moments/interaction.css";
      shadow.appendChild(link);

      const style = document.createElement("style");
      style.textContent = FONT + HOST + "\n" + payload.style;
      shadow.appendChild(style);

      const root = document.createElement("div");
      root.className = "original-root";
      root.lang = "en";
      root.dataset.embedded = "true";
      root.dataset.theme = "dark";
      root.dataset.galleryActive = "true";
      root.innerHTML = payload.html;
      shadow.appendChild(root);

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
      const sourceUrl = "https://guanmo-ai.github.io/ui-moments/gallery/originals/" + payload.page;
      try {
        payload.init({
          root: root,
          reducedMotion: reducedMotion,
          motionEnabled: function () {
            return !reducedMotion.matches && root.dataset.galleryActive !== "false";
          },
          $: function (selector, scope) {
            return (scope || shadow).querySelector(selector);
          },
          $$: function (selector, scope) {
            return Array.from((scope || shadow).querySelectorAll(selector));
          },
          clamp: function (value, min, max) {
            return Math.min(max, Math.max(min, value));
          },
          document: {
            createElement: function (name) { return document.createElement(name); },
            get hidden() { return document.hidden; },
            fonts: document.fonts
          },
          sourceUrl: sourceUrl
        });
      } catch (error) {
        console.error("UI Moments exhibit failed to mount:", id, error);
      }
    }
  }

  if (!customElements.get("moments-card")) {
    customElements.define("moments-card", MomentsCard);
  }
})();
