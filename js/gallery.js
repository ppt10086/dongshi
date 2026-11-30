/* Gallery shell: filters, update history, Sakuga wiring, and mounting the studies. */
(function () {
  const D = window.Dongshi;
  const COMMIT = "58e1fae697fde98957d4bdad21e9ae8184bed7bf";
  const SEEN_KEY = "dongshi-seen-update";
  const CAT_LABEL = {
    motion: "动效",
    micro: "微交互",
    button: "按钮与反馈",
    type: "排版动效",
    transition: "转场",
    cursor: "光标",
    material: "光影与材质",
    layout: "布局",
  };
  const UPDATES = [
    {
      id: "open",
      at: "2026-11-30",
      when: "11月30日上午",
      title: "开馆",
      lead: "十五件本馆研究，十一件 Sakuga VFX 入馆。",
    },
    {
      id: "cloth",
      at: "2026-11-30",
      when: "同日上午稍后",
      title: "挂幅入馆",
      lead: "新入一件：挂幅。布面可拖、可提起。",
    },
    {
      id: "use",
      at: "2026-11-30",
      when: "同日上午续展",
      title: "可取用",
      lead: "新入五件能直接拿去用的控件：分段、计数、抄下、送出、日夜。馆藏沿革上线，并修了滤镜栏裁切、多标签和薄膜等问题。",
    },
    {
      id: "aura",
      at: "2026-11-30",
      when: "同日傍晚",
      title: "Aura Clash 入馆",
      lead: "新入十二件受邀控件：一击、对波、蓄力、格挡、闪步、斩签、连招、追踪、印成、切入、锻入、劈抄。",
    },
  ];
  const LATEST = UPDATES[UPDATES.length - 1].id;

  const filters = document.querySelector(".filters");
  const items = [...document.querySelectorAll("#grid > *")];
  const cards = [...document.querySelectorAll(".card")];
  const empty = document.getElementById("empty");
  const showing = document.getElementById("showing");
  const buttons = [...filters.querySelectorAll("[data-filter]")];
  const rail = document.getElementById("annals-rail");
  const live = document.getElementById("annals-live");
  let current = "all";
  let era = null;
  let booted = false;

  function catsOf(el) {
    return (el.dataset.cats || "").split(/\s+/).filter(Boolean);
  }
  function matches(el) {
    if (era && el.dataset.update && el.dataset.update !== era && !el.classList.contains("banner")) {
      return false;
    }
    if (era && el.classList.contains("banner") && el.dataset.update !== era) return false;
    if (current === "all") return true;
    if (current === "usable") return el.dataset.usable === "1";
    return catsOf(el).includes(current);
  }
  function updateCounts() {
    for (const btn of buttons) {
      const key = btn.dataset.filter;
      const n = cards.filter(function (card) {
        if (key === "all") return true;
        if (key === "usable") return card.dataset.usable === "1";
        return catsOf(card).includes(key);
      }).length;
      const slot = btn.querySelector(".n");
      if (slot) slot.textContent = String(n);
    }
  }
  function apply() {
    let shown = 0;
    let delay = 0;
    for (const el of items) {
      const on = matches(el);
      const was = !el.hidden;
      el.hidden = !on;
      if (!on || !el.classList.contains("card")) continue;
      shown++;
      if (booted && !was && !D.reduced()) {
        el.animate(
          [
            { opacity: 0, transform: "translateY(8px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 380, delay: delay, easing: "cubic-bezier(.2,.7,.2,1)" }
        );
        delay = Math.min(delay + 28, 220);
      }
    }
    booted = true;
    if (empty) empty.hidden = shown !== 0;
    if (showing) showing.textContent = String(shown);
    for (const btn of buttons) {
      const on = btn.dataset.filter === current;
      btn.setAttribute("aria-checked", on ? "true" : "false");
    }
    if (rail) {
      rail.querySelectorAll("[data-era]").forEach(function (b) {
        const id = b.dataset.era;
        const on = era ? id === era : id === "all";
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }
  }
  function setFilter(key, scroll) {
    if (!buttons.some((b) => b.dataset.filter === key)) key = "all";
    current = key;
    apply();
    const bits = [];
    if (key !== "all") bits.push(key);
    if (era) bits.push("u-" + era);
    const hash = bits.length ? "#" + bits.join(",") : "";
    if (location.hash !== hash) history.replaceState(null, "", hash || location.pathname);
    if (scroll) {
      const active = buttons.find((b) => b.dataset.filter === key);
      active?.scrollIntoView({ inline: "center", block: "nearest" });
    }
  }
  function setEra(id, scrollTo) {
    era = id && UPDATES.some((u) => u.id === id) ? id : null;
    apply();
    setFilter(current, false);
    if (scrollTo && era) {
      const first = cards.find((c) => c.dataset.update === era && !c.hidden);
      first?.scrollIntoView({ behavior: D.reduced() ? "auto" : "smooth", block: "start" });
    }
  }

  function paintCards() {
    const unseen = (function () {
      try {
        const seen = localStorage.getItem(SEEN_KEY);
        if (!seen) return new Set();
        const idx = UPDATES.findIndex((u) => u.id === seen);
        if (idx < 0) return new Set(UPDATES.map((u) => u.id));
        return new Set(UPDATES.slice(idx + 1).map((u) => u.id));
      } catch (err) {
        return new Set();
      }
    })();
    for (const card of cards) {
      const cats = catsOf(card);
      const catHost = card.querySelector(".kicker .cats");
      if (catHost) {
        catHost.replaceChildren();
        cats.forEach(function (key) {
          if (!CAT_LABEL[key]) return;
          const span = document.createElement("span");
          span.className = "cat";
          span.textContent = CAT_LABEL[key];
          catHost.append(span);
        });
      }
      const isLatest = card.dataset.update === LATEST;
      const isNew = isLatest || unseen.has(card.dataset.update);
      card.classList.toggle("is-fresh", Boolean(isNew));
      let mark = card.querySelector(".fresh");
      if (isNew) {
        if (!mark) {
          mark = document.createElement("span");
          mark.className = "fresh";
          const kicker = card.querySelector(".kicker");
          kicker?.append(mark);
        }
        mark.textContent = isLatest ? "最新" : "新";
      } else if (mark) mark.remove();
    }
    return unseen;
  }

  function paintAnnals(unseen) {
    if (!rail) return;
    rail.replaceChildren();
    const all = document.createElement("li");
    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.dataset.era = "all";
    allBtn.setAttribute("aria-pressed", era ? "false" : "true");
    allBtn.innerHTML = "<em>全部馆藏</em><span>由旧到新看</span>";
    all.append(allBtn);
    rail.append(all);
    UPDATES.forEach(function (u, i) {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.era = u.id;
      btn.className = u.id === LATEST ? "is-latest" : "";
      btn.setAttribute("aria-pressed", era === u.id ? "true" : "false");
      const n = cards.filter((c) => c.dataset.update === u.id).length;
      const tag = u.id === LATEST ? '<b class="fresh">本次更新</b>' : "<b>" + String(i + 1).padStart(2, "0") + "</b>";
      btn.innerHTML = tag + "<em>" + u.title + "</em><time datetime=\"" + u.at + "\">" + u.when + "</time><span>" + u.lead + (n ? " · " + n + " 件展品" : "") + "</span>";
      li.append(btn);
      rail.append(li);
    });
    const missed = UPDATES.filter((u) => unseen.has(u.id));
    if (live) {
      if (missed.length) {
        const n = cards.filter((c) => missed.some((u) => u.id === c.dataset.update)).length;
        live.textContent = "自你上次来访，新入馆 " + n + " 件。点「本次更新」先看新的。";
      } else {
        live.textContent = "开馆于 2026 年 11 月 30 日，由旧到新一件件加上来。本次更新是「" + UPDATES[UPDATES.length - 1].title + "」。";
      }
    }
  }

  function rememberVisit() {
    try { localStorage.setItem(SEEN_KEY, LATEST); } catch (err) {}
  }

  function syncNavH() {
    if (!filters) return;
    const h = Math.round(filters.getBoundingClientRect().height);
    document.documentElement.style.setProperty("--nav-h", h + "px");
  }

  filters.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    setFilter(btn.dataset.filter, false);
  });
  filters.addEventListener("keydown", function (e) {
    const order = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!order.includes(e.key)) return;
    const i = buttons.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    let n = i;
    if (e.key === "Home") n = 0;
    else if (e.key === "End") n = buttons.length - 1;
    else if (e.key === "ArrowRight") n = (i + 1) % buttons.length;
    else n = (i - 1 + buttons.length) % buttons.length;
    buttons[n].focus();
    setFilter(buttons[n].dataset.filter, true);
  });
  rail?.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-era]");
    if (!btn) return;
    const id = btn.dataset.era === "all" ? null : btn.dataset.era;
    if (id === era || btn.dataset.era === "all") {
      setEra(null, false);
      if (live && btn.dataset.era === "all") live.textContent = "看全部馆藏，从开馆到此刻。";
      return;
    }
    setEra(id, true);
    const u = UPDATES.find((x) => x.id === id);
    if (live && u) live.textContent = "只看「" + u.title + "」这一批。再点一次，或点「全部馆藏」回到全馆。";
  });

  function say(card, text) {
    const slot = card.querySelector(".said");
    if (slot) slot.textContent = text;
  }
  function localizeRating(el) {
    const names = ["一颗", "两颗", "三颗", "四颗", "五颗"];
    const apply = function () {
      const root = el.shadowRoot;
      if (!root) return;
      root.querySelectorAll('[role="radio"]').forEach(function (btn, i) {
        const name = names[i];
        if (name && btn.getAttribute("aria-label") !== name) btn.setAttribute("aria-label", name);
      });
    };
    const start = function () {
      apply();
      if (el.shadowRoot) {
        new MutationObserver(apply).observe(el.shadowRoot, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-label"] });
      }
    };
    if (el.shadowRoot) start();
    else customElements.whenDefined("sakuga-rating").then(function () { requestAnimationFrame(start); });
  }
  function bootAura() {
    const AC = window.AuraClash;
    if (!AC) return;
    AC.setTheme("dark");
    AC.muted = true;
    const btn = document.getElementById("aura-sound");
    const sync = function () {
      if (!btn) return;
      btn.textContent = AC.muted ? "打开音效" : "关掉音效";
    };
    sync();
    btn?.addEventListener("click", function () {
      AC.muted = !AC.muted;
      sync();
    });
  }
  function wireAura(card) {
    const kind = card.dataset.ac;
    const el = card.querySelector("aura-" + kind);
    if (!el) return;
    if (kind === "button") {
      el.addEventListener("click", function () {
        say(card, "松开了。冲击和气焰会一起出来。");
      });
      return;
    }
    if (kind === "slider") {
      const report = function () {
        const v = Number(el.value);
        if (v <= 0) say(card, "左侧到头，另一束断了。");
        else if (v >= 100) say(card, "右侧到头，另一束断了。");
        else if (v === 50) say(card, "两束顶住了。");
        else say(card, "停在 " + Math.round(v) + "。");
      };
      el.addEventListener("input", report);
      el.addEventListener("change", report);
      return;
    }
    if (kind === "meter") {
      card.querySelector('[data-act="replay"]')?.addEventListener("click", function () {
        el.replay();
        say(card, "重新从空的开始蓄。");
      });
      return;
    }
    if (kind === "checkbox") {
      const names = ["格挡", "碎甲", "三连"];
      el.addEventListener("change", function (e) {
        const i = e.detail && e.detail.index;
        const on = e.detail && e.detail.checked;
        const name = names[i] != null ? names[i] : i;
        say(card, (on ? "勾上了「" : "勾掉了「") + name + "」。");
      });
      return;
    }
    if (kind === "toggle") {
      el.addEventListener("change", function () {
        say(card, el.checked ? "开。闪步过去了。" : "关。烟散掉了。");
      });
      return;
    }
    if (kind === "tabs") {
      const names = ["序厅", "正厅", "库房"];
      el.addEventListener("change", function (e) {
        const i = e.detail;
        say(card, "斩到「" + (names[i] != null ? names[i] : i) + "」。");
      });
      return;
    }
    if (kind === "input") {
      el.addEventListener("input", function () {
        say(card, el.value ? "写下了「" + el.value + "」。" : "还空着。");
      });
      el.addEventListener("aura-submit", function (e) {
        say(card, "收招：「" + (e.detail || el.value) + "」。");
      });
      return;
    }
    if (kind === "radio") {
      el.addEventListener("change", function (e) {
        say(card, "改成 " + (e.detail || el.value) + "。");
      });
      return;
    }
    if (kind === "hold") {
      el.addEventListener("aura-confirm", function () {
        say(card, "印成了。");
      });
      return;
    }
    if (kind === "toast") {
      card.querySelector('[data-act="arrive"]')?.addEventListener("click", function () {
        el.arrive("展品已入馆。");
        say(card, "通知切进来了。关掉时会被斩开。");
      });
      el.addEventListener("aura-dismiss", function () {
        say(card, "斩开了。");
      });
      return;
    }
    if (kind === "dropzone") {
      el.addEventListener("aura-files", function (e) {
        const list = e.detail;
        const n = list && list.length ? list.length : 0;
        const name = list && list[0] ? list[0].name : "";
        say(card, n ? "锻入了「" + name + "」" + (n > 1 ? " 等 " + n + " 个。" : "。") : "没有文件。");
      });
      return;
    }
    if (kind === "copy") {
      el.addEventListener("aura-copy", function () {
        say(card, "劈开了，已经抄进剪贴板。");
      });
    }
  }
  function wireSakuga(card) {
    const kind = card.dataset.sk;
    if (kind === "rating") {
      const el = card.querySelector("sakuga-rating");
      if (el) localizeRating(el);
    }
    if (kind === "button") {
      const primary = card.querySelector("[data-demo=primary]");
      const secondary = card.querySelector('sakuga-button[variant="secondary"]');
      primary?.addEventListener("click", function () {
        say(card, "按下了。勾会在它完成时落下。");
        setTimeout(function () {
          primary.done();
          say(card, "勾落下了。");
        }, 760);
      });
      secondary?.addEventListener("click", () => say(card, "取消。只剩一小下。"));
      return;
    }
    if (kind === "toast") {
      const toast = card.querySelector("sakuga-toast");
      card.querySelector("[data-demo=save]")?.addEventListener("click", function () {
        toast.show("已存好");
        say(card, "提示条抹进来，停住，再缩走。");
      });
      return;
    }
    if (kind === "progress") {
      const el = card.querySelector("sakuga-progress");
      el?.addEventListener("sakuga:done", () => say(card, "装到头了。点它，再走一遍。"));
      return;
    }
    if (kind === "tabs") {
      card.querySelector("sakuga-tabs")?.addEventListener("change", function (e) {
        say(card, "停在「" + e.detail.label + "」。");
      });
      return;
    }
    if (kind === "tooltip") {
      const el = card.querySelector("sakuga-tooltip");
      const note = () => say(card, "注弹开了。移开，或按 Esc。");
      el?.addEventListener("pointerenter", note);
      el?.addEventListener("focusin", note);
      return;
    }
    const el = card.querySelector("sakuga-" + kind);
    if (!el) return;
    const report = () => {
      if (kind === "toggle") say(card, el.checked ? "开。再拨回来。" : "关。");
      else if (kind === "checkbox") say(card, el.checked ? "勾上了。" : "勾掉了。");
      else if (kind === "slider") say(card, "停在 " + el.value + "。");
      else if (kind === "radio") {
        const picked = [...el.querySelectorAll("option")].find((o) => (o.value || o.textContent.trim()) === el.value);
        say(card, "改成「" + (picked ? picked.textContent.trim() : el.value) + "」。");
      }
      else if (kind === "input") say(card, el.value ? "写下了「" + el.value + "」。" : "纸面还空着。");
      else if (kind === "rating") say(card, el.value >= 5 ? "五颗。爆开了。" : el.value ? el.value + " 颗。" : "清空了。");
    };
    el.addEventListener("change", report);
    if (kind === "input" || kind === "slider") el.addEventListener("input", report);
  }

  document.querySelectorAll("[data-mount]").forEach(function (stage) {
    const id = stage.dataset.mount;
    const card = stage.closest("article");
    const fn = D.exhibits[id];
    if (!fn) {
      console.error("missing exhibit", id);
      return;
    }
    fn({
      stage: stage,
      card: card,
      say: (text) => say(card, text),
      act: (name) => card.querySelector('[data-act="' + name + '"]'),
    });
    D.watch(stage);
  });
  document.querySelectorAll("[data-sk]").forEach(wireSakuga);
  document.querySelectorAll("[data-ac]").forEach(wireAura);
  bootAura();

  const unseen = paintCards();
  paintAnnals(unseen);
  updateCounts();
  syncNavH();
  new ResizeObserver(syncNavH).observe(filters);
  window.addEventListener("resize", syncNavH);

  const raw = location.hash.replace("#", "");
  const parts = raw.split(",").filter(Boolean);
  const known = new Set(buttons.map((b) => b.dataset.filter));
  let startFilter = "all";
  let startEra = null;
  for (const part of parts) {
    if (part.startsWith("u-")) startEra = part.slice(2);
    else if (known.has(part)) startFilter = part;
    else if (known.has(raw)) startFilter = raw;
  }
  era = startEra && UPDATES.some((u) => u.id === startEra) ? startEra : null;
  setFilter(startFilter, false);

  window.addEventListener("pagehide", rememberVisit);
  setTimeout(rememberVisit, 8000);

  D.commit = COMMIT;
  D.updates = UPDATES;
})();
