/* Practical, take-home studies for 动势馆. No third-party runtime. */
(function () {
  const D = window.Dongshi;
  const exhibits = (D.exhibits = D.exhibits || {});
  const S = (x, k, d) => new D.Spring(x, k, d);

  exhibits.segment = function (api) {
    const items = [
      ["日", "今天这一日的现场。"],
      ["周", "从开馆算起的这一周。"],
      ["月", "十一月，馆藏还在长。"],
    ];
    const root = document.createElement("div");
    root.className = "seg";
    const list = document.createElement("div");
    list.className = "seg-list";
    list.setAttribute("role", "tablist");
    list.setAttribute("aria-label", "分段");
    const pill = document.createElement("span");
    pill.className = "seg-pill";
    pill.setAttribute("aria-hidden", "true");
    list.append(pill);
    const buttons = items.map(function (pair, i) {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("role", "tab");
      b.id = "seg-tab-" + i;
      b.setAttribute("aria-selected", i === 0 ? "true" : "false");
      b.setAttribute("tabindex", i === 0 ? "0" : "-1");
      b.textContent = pair[0];
      list.append(b);
      return b;
    });
    const panel = document.createElement("p");
    panel.className = "seg-panel";
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", "seg-tab-0");
    panel.textContent = items[0][1];
    root.append(list, panel);
    api.stage.append(root);
    const x = S(0, 280, 22);
    const w = S(0, 280, 22);
    let current = 0;
    function measure(i) {
      const b = buttons[i];
      return { x: b.offsetLeft, w: b.offsetWidth };
    }
    function go(i, fromUser) {
      current = i;
      buttons.forEach(function (b, n) {
        b.setAttribute("aria-selected", n === i ? "true" : "false");
        b.setAttribute("tabindex", n === i ? "0" : "-1");
      });
      panel.setAttribute("aria-labelledby", "seg-tab-" + i);
      panel.textContent = items[i][1];
      const m = measure(i);
      x.to = m.x;
      w.to = m.w;
      if (fromUser) {
        buttons[i].focus();
        api.say("停在「" + items[i][0] + "」。");
      }
    }
    buttons.forEach(function (b, i) {
      b.addEventListener("click", function () { go(i, true); });
    });
    list.addEventListener("keydown", function (e) {
      const order = { ArrowRight: 1, ArrowLeft: -1, Home: "home", End: "end" };
      if (!(e.key in order)) return;
      e.preventDefault();
      if (e.key === "Home") go(0, true);
      else if (e.key === "End") go(items.length - 1, true);
      else go((current + order[e.key] + items.length) % items.length, true);
    });
    function snap() {
      const m = measure(current);
      x.set(m.x);
      w.set(m.w);
    }
    api.stage.addEventListener("stage:show", snap);
    new ResizeObserver(snap).observe(list);
    requestAnimationFrame(snap);
    D.bindLoop(api.stage, function (dt) {
      pill.style.transform = "translateX(" + x.step(dt).toFixed(2) + "px)";
      pill.style.width = Math.max(0, w.step(dt)).toFixed(2) + "px";
    });
  };

  exhibits.digits = function (api) {
    const jumps = [7, 12, 48, 128, 365, 1024, 2026];
    const root = document.createElement("div");
    root.className = "digits";
    root.innerHTML = [
      '<div class="digits-board">',
      '<p class="digits-label">在册</p>',
      '<div class="digits-row" aria-live="polite" aria-atomic="true"></div>',
      "</div>",
      '<div class="digits-acts">',
      '<button type="button" data-step="-1" aria-label="减一">−</button>',
      '<button type="button" data-step="1" aria-label="加一">＋</button>',
      '<button type="button" data-jump>换一个</button>',
      "</div>",
    ].join("");
    api.stage.append(root);
    const row = root.querySelector(".digits-row");
    let value = 36;
    const cols = [];
    function makeCol() {
      const col = document.createElement("span");
      col.className = "digit";
      const strip = document.createElement("span");
      strip.className = "digit-strip";
      for (let n = 0; n < 10; n++) {
        const i = document.createElement("span");
        i.textContent = String(n);
        strip.append(i);
      }
      col.append(strip);
      col._spring = S(0, 260, 22);
      col._h = 1;
      return { el: col, strip: strip, spring: col._spring };
    }
    function heightOf(col) {
      const first = col.strip.firstElementChild;
      return first ? first.getBoundingClientRect().height : col.el.getBoundingClientRect().height;
    }
    function render(animate) {
      const text = String(value);
      row.setAttribute("aria-label", "在册 " + text);
      while (cols.length < text.length) {
        const col = makeCol();
        row.append(col.el);
        cols.push(col);
        if (animate && !D.reduced()) {
          col.el.animate(
            [{ opacity: 0, transform: "translateY(20%)" }, { opacity: 1, transform: "none" }],
            { duration: 320, easing: "cubic-bezier(.16,1,.3,1)" }
          );
        }
      }
      while (cols.length > text.length) {
        const col = cols.pop();
        col.el.remove();
      }
      text.split("").forEach(function (ch, i) {
        const col = cols[i];
        const n = Number(ch);
        const h = heightOf(col) || 1;
        col.h = h;
        if (!animate || D.reduced()) col.spring.set(-n * h);
        else col.spring.to = -n * h;
      });
    }
    function setValue(next, how) {
      next = Math.max(0, Math.min(9999, next));
      if (next === value) return;
      value = next;
      render(true);
      api.say(how || ("现在是 " + value + "。"));
    }
    root.querySelector("[data-step='-1']").addEventListener("click", function () {
      if (value === 0) {
        api.say("到头了，停在 0。");
        return;
      }
      setValue(value - 1, "减一，现在是 " + (value - 1) + "。");
    });
    root.querySelector("[data-step='1']").addEventListener("click", function () {
      setValue(value + 1);
    });
    root.querySelector("[data-jump]").addEventListener("click", function () {
      const pool = jumps.filter((n) => n !== value);
      const pick = pool[Math.floor(Math.random() * pool.length)];
      setValue(pick, "换成 " + pick + "。位数跟着走。");
    });
    api.stage.addEventListener("stage:show", function () { render(false); });
    new ResizeObserver(function () { render(false); }).observe(row);
    render(false);
    D.bindLoop(api.stage, function (dt) {
      for (const col of cols) {
        col.strip.style.transform = "translateY(" + col.spring.step(dt).toFixed(2) + "px)";
      }
    });
  };

  exhibits.copy = function (api) {
    const snippet = "cubic-bezier(.16, 1, .3, 1)";
    const root = document.createElement("div");
    root.className = "copyrow";
    root.innerHTML = '<code class="copy-code"></code><button type="button" class="copy-btn"><span>抄下</span></button>';
    root.querySelector("code").textContent = snippet;
    api.stage.append(root);
    const btn = root.querySelector(".copy-btn");
    const label = btn.querySelector("span");
    let timer = 0;
    let done = false;
    function idle() {
      done = false;
      btn.classList.remove("is-done");
      label.textContent = "抄下";
    }
    function ok() {
      done = true;
      btn.classList.add("is-done");
      label.textContent = "已抄下";
      if (!D.reduced()) {
        btn.animate(
          [
            { transform: "scale(1)" },
            { transform: "scale(0.92, 1.06)" },
            { transform: "scale(1.04, 0.96)" },
            { transform: "scale(1)" },
          ],
          { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" }
        );
      }
      clearTimeout(timer);
      timer = setTimeout(idle, 2200);
    }
    btn.addEventListener("click", function () {
      const go = function (okCopy) {
        ok();
        api.say(okCopy ? "曲线已经在剪贴板里。" : "没能写入剪贴板，请手动选中再抄。");
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(snippet).then(function () { go(true); }, function () { go(false); });
      } else go(false);
    });
  };

  exhibits.send = function (api) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "send";
    btn.innerHTML = '<svg viewBox="0 0 168 56" aria-hidden="true" preserveAspectRatio="none"><rect x="2" y="2" width="164" height="52" rx="26"/></svg><span>送出</span>';
    api.stage.append(btn);
    const svg = btn.querySelector("svg");
    const rect = btn.querySelector("rect");
    const label = btn.querySelector("span");
    let len = 1;
    let mode = "idle";
    let p = 0;
    function fitRing() {
      const w = Math.max(1, btn.offsetWidth);
      const h = Math.max(1, btn.offsetHeight);
      svg.setAttribute("viewBox", "0 0 " + w + " " + h);
      const inset = 2;
      const rw = Math.max(1, w - inset * 2);
      const rh = Math.max(1, h - inset * 2);
      const rx = rh / 2;
      rect.setAttribute("x", String(inset));
      rect.setAttribute("y", String(inset));
      rect.setAttribute("width", String(rw));
      rect.setAttribute("height", String(rh));
      rect.setAttribute("rx", String(rx));
      len = rect.getTotalLength ? rect.getTotalLength() : 2 * (rw + rh);
      rect.style.strokeDasharray = String(len);
      paint();
    }
    function paint() {
      rect.style.strokeDashoffset = String(len * (1 - p));
    }
    function idle() {
      mode = "idle";
      p = 0;
      paint();
      btn.classList.remove("is-sent", "is-busy");
      label.textContent = "送出";
    }
    function sent() {
      mode = "sent";
      p = 1;
      paint();
      btn.classList.remove("is-busy");
      btn.classList.add("is-sent");
      label.textContent = "已送出";
      api.say("送到了。再点一次，回到待送。");
    }
    btn.addEventListener("click", function () {
      if (mode === "busy") return;
      if (mode === "sent") {
        idle();
        api.say("回到待送。");
        return;
      }
      if (D.reduced()) {
        sent();
        return;
      }
      mode = "busy";
      p = 0;
      paint();
      btn.classList.add("is-busy");
      label.textContent = "在送";
      api.say("环走完之前，先等一下。");
    });
    fitRing();
    new ResizeObserver(fitRing).observe(btn);
    D.bindLoop(api.stage, function (dt) {
      if (mode !== "busy") return;
      p = Math.min(1, p + dt / 0.85);
      paint();
      if (p >= 1) sent();
    });
  };

  exhibits.daynight = function (api) {
    const root = document.createElement("div");
    root.className = "dn";
    root.dataset.theme = "day";
    root.innerHTML = [
      '<div class="dn-wash" aria-hidden="true"></div>',
      '<div class="dn-card">',
      '<p class="dn-k">展签</p>',
      '<p class="dn-h">纸本标本</p>',
      '<p class="dn-p">光线从你的方向来。</p>',
      "</div>",
      '<button type="button" class="dn-btn" aria-pressed="false" aria-label="换成夜间">',
      '<span class="dn-icon" aria-hidden="true"></span>',
      "<span>夜间</span>",
      "</button>",
    ].join("");
    api.stage.append(root);
    const btn = root.querySelector(".dn-btn");
    const wash = root.querySelector(".dn-wash");
    const caption = btn.querySelector("span:last-child");
    let night = false;
    function apply(fromUser, ev) {
      const next = night ? "night" : "day";
      const color = night ? "#1c1712" : "#f3eee6";
      btn.setAttribute("aria-pressed", String(night));
      btn.setAttribute("aria-label", night ? "换成白日" : "换成夜间");
      caption.textContent = night ? "白日" : "夜间";
      if (fromUser) api.say(night ? "换成夜间。颜色从按下的地方长出来。" : "回到白日。");
      if (!fromUser || D.reduced()) {
        root.dataset.theme = next;
        wash.style.clipPath = "none";
        wash.style.background = "transparent";
        return;
      }
      const r = root.getBoundingClientRect();
      const x = ev ? ev.clientX - r.left : r.width * 0.5;
      const y = ev ? ev.clientY - r.top : r.height * 0.82;
      const rad = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y));
      const origin = " at " + x.toFixed(1) + "px " + y.toFixed(1) + "px)";
      wash.style.background = color;
      wash.style.clipPath = "circle(0px" + origin;
      const anim = wash.animate(
        [
          { clipPath: "circle(0px" + origin },
          { clipPath: "circle(" + Math.ceil(rad) + "px" + origin },
        ],
        { duration: 640, easing: "cubic-bezier(.7,0,.2,1)", fill: "forwards" }
      );
      anim.onfinish = function () {
        root.dataset.theme = next;
        wash.style.clipPath = "none";
        wash.style.background = "transparent";
        anim.cancel();
      };
    }
    btn.addEventListener("click", function (e) {
      night = !night;
      apply(true, e);
    });
  };
})();
