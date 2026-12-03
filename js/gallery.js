/* Gallery shell: kits, kinds, update history, and mounting the studies. */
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
  const KIT_NAME = {
    aura: "Aura Clash UI",
    sakuga: "Sakuga VFX",
    hose: "Rubber Hose UI",
    soap: "Soap Film UI",
    bench: "ScreenBench 微动效",
    moments: "UI Moments",
    "house-ui": "本馆控件",
    "house-study": "本馆研究",
  };
  const KITS = {
    hose: {
      kicker: "受邀套装 · 十一件",
      name: "Rubber Hose UI",
      by: "Justin Finkelman · MIT",
      lead: "每个控件都是一个橡皮管卡通角色。按钮会被拍扁，滑杆是一把长号，通知是一台吐司机；下面仍是真正能用的控件。版权与许可全文在 vendor/rubber-hose-ui/LICENSE。",
      note: "本馆按 MIT 许可原样陈列，效果没有改写。角色为浅色纸面而画，所以展台是米色的。这不是 Rubber Hose、X 或 Vercel 的官方站点。",
      links: [
        ["GitHub 源码", "https://github.com/finktheartist/rubber-hose-ui"],
        ["原馆现场", "https://rubber-hose-ui.vercel.app"],
        ["@crtvTeknologist", "https://x.com/crtvTeknologist"],
        ["许可全文", "vendor/rubber-hose-ui/LICENSE"],
      ],
    },
    aura: {
      kicker: "受邀套装 · 十二件",
      name: "Aura Clash UI",
      by: "Justin Finkelman · MIT",
      lead: "同一套对波、斩击与爆气的语言。平时是按钮、滑杆、勾选；动手时会爆气、对波、闪步、斩击。音效默认关掉，可以在这里打开。版权与许可全文在 vendor/aura-clash-ui/LICENSE。",
      note: "本馆按 MIT 许可原样陈列，效果没有改写。这不是 Aura Clash、X 或 Vercel 的官方站点。",
      links: [
        ["GitHub 源码", "https://github.com/finktheartist/aura-clash-ui"],
        ["原馆现场", "https://aura-clash-ui.vercel.app/gallery/"],
        ["@crtvTeknologist", "https://x.com/crtvTeknologist"],
        ["许可全文", "vendor/aura-clash-ui/LICENSE"],
      ],
    },
    sakuga: {
      kicker: "受邀套装 · 十一件",
      name: "Sakuga VFX",
      by: "Justin Finkelman · MIT",
      lead: "平时是普通界面；动手时用弹簧压扁、过冲，并在同一张画布上画出烟、冲击、飞溅、斩击和拟声字。版权与许可全文在 vendor/sakuga-vfx/LICENSE。",
      note: "本馆按 MIT 许可原样陈列，组件文件没有改写。这不是 Sakuga、X 或 Vercel 的官方站点。",
      links: [
        ["GitHub 源码", "https://github.com/finktheartist/sakuga-vfx"],
        ["原馆现场", "https://sakuga-vfx.vercel.app/gallery/"],
        ["@crtvTeknologist", "https://x.com/crtvTeknologist"],
        ["许可全文", "vendor/sakuga-vfx/LICENSE"],
      ],
    },
    soap: {
      kicker: "受邀套装 · 八件",
      name: "Soap Film UI",
      by: "Justin Finkelman · MIT",
      lead: "每个控件都是一层会流动的皂膜。滑杆的填充会拉伸，按住会吹出一颗泡，菜单里的皂液会流到你点的那颗；下面仍是真正能用的控件。版权与许可全文在 vendor/soap-film-ui/LICENSE。",
      note: "本馆按 MIT 许可原样陈列，效果没有改写。它们为白底而画，所以展台是白色的。音效默认关掉，可以在这里打开。这不是 Soap Film、X 或 Vercel 的官方站点。",
      links: [
        ["GitHub 源码", "https://github.com/finktheartist/soap-film-ui"],
        ["原馆现场", "https://soap-film-ui.vercel.app"],
        ["@crtvTeknologist", "https://x.com/crtvTeknologist"],
        ["许可全文", "vendor/soap-film-ui/LICENSE"],
      ],
    },
    bench: {
      kicker: "受邀套装 · 八件",
      name: "ScreenBench 微动效",
      by: "朝朝 · MIT",
      lead: "八件开源的物理弹簧微动效。流光绕着胶囊走，灵动岛会过冲变形，底栏按高斯曲线抬升邻近的图标；复制按钮和购物车角标可以直接放进项目。版权与许可全文在 vendor/screenbench/LICENSE。",
      note: "本馆按 MIT 许可原样陈列，效果没有改写。只收录了作者公开的八件免费微动效，没有收入 Pro 动效或多屏风格库。这不是 ScreenBench 的官方站点。",
      links: [
        ["GitHub 源码", "https://github.com/xintu1314/screenbench"],
        ["原馆现场", "https://screenbench.dev/studio/"],
        ["@DZhao63405", "https://x.com/DZhao63405"],
        ["许可全文", "vendor/screenbench/LICENSE"],
      ],
    },
    moments: {
      kicker: "受邀套装 · 九件",
      name: "UI Moments",
      by: "观默 · MIT",
      lead: "九件原创控件。墨色从滑块铺满轨道，旋钮吸着刻度走，进度是一圈潮汐，评分是五颗石子；液体、刻度和弹簧都还可以直接放进项目。版权与许可全文在 vendor/ui-moments/LICENSE。",
      note: "本馆按 MIT 许可原样陈列，效果没有改写。只收录了九件作者原创控件，没有收入 Fluent UI、Astryx 或其他示例。这不是 UI Moments 的官方站点。",
      links: [
        ["GitHub 源码", "https://github.com/guanmo-ai/ui-moments"],
        ["原馆现场", "https://guanmo-ai.github.io/ui-moments/"],
        ["@guanmo_ai", "https://x.com/guanmo_ai"],
        ["许可全文", "vendor/ui-moments/LICENSE"],
      ],
    },
    "house-ui": {
      kicker: "本馆套装 · 可取用",
      name: "本馆控件",
      by: "动势馆 · 为本馆写的现场",
      lead: "能放进项目里的控件：分段、计数、抄下、送出、日夜，以及迎上来、逐字、下一室、换位、液态、追随、按住确认、焦点环、速度。卡片上留着可以用在什么地方。",
      note: "",
      links: [],
    },
    "house-study": {
      kicker: "本馆套装 · 研究",
      name: "本馆研究",
      by: "动势馆 · 为本馆写的现场",
      lead: "探索性的现场，还不是一套控件：薄膜、墨迹、展柜光、珠串、近与远、丝线、挂幅。挂幅受 Jesper Landberg《Cloth Posters》启发，现场为本馆重写。",
      note: "",
      links: [],
    },
  };
  /* 其他品类从这里长。新的一门加一条，并在展品上写 data-kind。 */
  const OTHER_KINDS = [
    { id: "type", label: "排版", gloss: "字怎样到来、滚动、翻面。" },
    { id: "cursor", label: "光标", gloss: "指针经过时留下的痕迹。" },
    { id: "layout", label: "布局", gloss: "格子、标签、分段怎样换位。" },
    { id: "material", label: "光影与材质", gloss: "膜、光、布的表面。" },
    { id: "transition", label: "转场", gloss: "从一室走到另一室。" },
    { id: "micro", label: "微交互", gloss: "一小下，发生在控件附近。" },
  ];
  const KIND_LABEL = {
    control: "组件",
    motion: "动效",
  };
  OTHER_KINDS.forEach(function (k) { KIND_LABEL[k.id] = k.label; });
  const KIND_LEAD = {
    control: "跨套装的控件。卡片上写着它属于哪一套，现场仍可动手。",
    motion: "跨套装的动效。运动本身是题目的那些件，也包括同时又是控件的。",
    type: "跨套装的排版。字的入场、滚动和翻面。",
    cursor: "跨套装的光标。",
    layout: "跨套装的布局。格子、标签和分段。",
    material: "跨套装的光影与材质。",
    transition: "跨套装的转场。",
    micro: "跨套装的微交互。若一件同时也是组件或动效，那边仍能找到它。",
  };
  const LEGACY_KIND = {
    all: "",
    usable: "control",
    button: "control",
    motion: "motion",
    micro: "micro",
    type: "type",
    transition: "transition",
    cursor: "cursor",
    material: "material",
    layout: "layout",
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
    {
      id: "hose",
      at: "2026-12-01",
      when: "12月1日上午",
      title: "Rubber Hose 入馆",
      lead: "新入十一件受邀控件：一拍、点亮、长号、自勾、醒来、蘸墨、站起来、升温、合唱、叮一声、一啼。",
    },
    {
      id: "soap",
      at: "2026-12-01",
      when: "12月1日午前",
      title: "Soap Film 入馆",
      lead: "新入八件受邀控件：拉膜、吹泡、揭膜、倒进、分出、一抹、合泡、旋涡。",
    },
    {
      id: "bench",
      at: "2026-12-01",
      when: "12月1日下午",
      title: "ScreenBench 入馆",
      lead: "新入八件受邀微动效：流光、灵岛、磁栏、追点、抄成、入袋、揭字、息光。",
    },
    {
      id: "moments",
      at: "2026-12-03",
      when: "12月3日上午",
      title: "UI Moments 入馆",
      lead: "新入九件受邀原创控件：磁阵、墨开、刻度、潮汐、果冻、融滴、色轮、石子、滚轮。",
    },
  ];
  const LATEST = UPDATES[UPDATES.length - 1].id;

  const indexnav = document.getElementById("indexnav");
  const items = [...document.querySelectorAll("#grid > *")];
  const cards = [...document.querySelectorAll(".card")];
  const empty = document.getElementById("empty");
  const showing = document.getElementById("showing");
  const countLabel = document.getElementById("count-label");
  const rail = document.getElementById("annals-rail");
  const live = document.getElementById("annals-live");
  const results = document.getElementById("results");
  const suite = document.getElementById("suite");
  const suiteKicker = document.getElementById("suite-kicker");
  const suiteTitle = document.getElementById("suite-title");
  const suiteBy = document.getElementById("suite-by");
  const suiteLead = document.getElementById("suite-lead");
  const suiteLinks = document.getElementById("suite-links");
  const suiteTools = document.getElementById("suite-tools");
  const suiteNote = document.getElementById("suite-note");
  const kindHead = document.getElementById("kind-head");
  const kindTitle = document.getElementById("kind-title");
  const kindLead = document.getElementById("kind-lead");
  const kindTools = document.getElementById("kind-tools");
  const kindWrap = document.getElementById("kind-wrap");
  const viewKits = document.getElementById("view-kits");
  const viewKinds = document.getElementById("view-kinds");
  const viewUpdates = document.getElementById("view-updates");
  const library = document.getElementById("library");
  const soundBtn = document.getElementById("aura-sound");
  const soundHome = soundBtn ? soundBtn.parentElement : null;
  const soapBtn = document.getElementById("soap-sound");
  const soapHome = soapBtn ? soapBtn.parentElement : null;
  let route = { view: "kits", hash: "#kits" };
  let booted = false;
  let annalsCustom = false;
  let pendingScroll = "view";

  function catsOf(el) {
    return (el.dataset.cats || "").split(/\s+/).filter(Boolean);
  }
  function kindsOf(el) {
    return (el.dataset.kind || "").split(/\s+/).filter(Boolean);
  }
  function pieceCount(pred) {
    return cards.filter(pred).length;
  }
  function parseRoute(hash) {
    let raw = "";
    try { raw = decodeURIComponent((hash || "").replace(/^#/, "")).trim(); }
    catch (err) { raw = (hash || "").replace(/^#/, "").trim(); }
    if (!raw || raw === "kits") return { view: "kits", hash: "#kits" };
    if (raw.indexOf("kit/") === 0) {
      const kit = raw.slice(4);
      if (KITS[kit]) return { view: "suite", kit: kit, hash: "#kit/" + kit };
      return { view: "kits", hash: "#kits" };
    }
    if (raw === "kinds") return { view: "kinds", kind: "", hash: "#kinds" };
    if (raw.indexOf("kind/") === 0) {
      const kind = raw.slice(5);
      return { view: "kinds", kind: kind, hash: "#kind/" + kind };
    }
    if (raw === "updates") return { view: "updates", era: "", hash: "#updates" };
    if (raw.indexOf("updates/") === 0) {
      const era = raw.slice(8);
      if (UPDATES.some(function (u) { return u.id === era; })) return { view: "updates", era: era, hash: "#updates/" + era };
      return { view: "updates", era: "", hash: "#updates" };
    }
    const parts = raw.split(",").filter(Boolean);
    let legacyKind = null;
    let era = "";
    let saw = false;
    for (const part of parts) {
      if (part.indexOf("u-") === 0) {
        const id = part.slice(2);
        if (UPDATES.some(function (u) { return u.id === id; })) era = id;
        saw = true;
      } else if (Object.prototype.hasOwnProperty.call(LEGACY_KIND, part)) {
        legacyKind = LEGACY_KIND[part];
        saw = true;
      }
    }
    if (!saw) return { view: "kits", hash: "#kits" };
    if (legacyKind) return { view: "kinds", kind: legacyKind, hash: "#kind/" + legacyKind };
    if (era) return { view: "updates", era: era, hash: "#updates/" + era };
    return { view: "kits", hash: "#kits" };
  }
  function matches(el) {
    if (route.view === "suite") return el.classList.contains("card") && el.dataset.kit === route.kit;
    if (route.view === "kinds") {
      if (!route.kind) return false;
      return el.classList.contains("card") && kindsOf(el).includes(route.kind);
    }
    if (route.view === "updates") {
      if (el.classList.contains("banner")) return !route.era || el.dataset.update === route.era;
      if (!el.classList.contains("card")) return false;
      return !route.era || el.dataset.update === route.era;
    }
    return false;
  }
  function placeBtn(btn, node) {
    if (!btn || !node || btn.parentElement === node) return;
    node.append(btn);
  }
  function placeSound(node) { placeBtn(soundBtn, node); }
  function showSound() {
    const auraOn = cards.some(function (card) { return !card.hidden && card.dataset.ac; });
    const soapOn = cards.some(function (card) { return !card.hidden && card.dataset.soap; });
    const banner = soundHome && soundHome.closest(".banner");
    const soapBanner = soapHome && soapHome.closest(".banner");
    if (route.view === "suite" && route.kit === "aura") placeSound(suiteTools);
    else if (route.view === "updates" && banner && !banner.hidden) placeSound(soundHome);
    else if (auraOn && route.view === "kinds") placeSound(kindTools);
    else if (soundHome) placeSound(soundHome);
    if (route.view === "suite" && route.kit === "soap") placeBtn(soapBtn, suiteTools);
    else if (route.view === "updates" && soapBanner && !soapBanner.hidden) placeBtn(soapBtn, soapHome);
    else if (soapOn && route.view === "kinds") placeBtn(soapBtn, kindTools);
    else if (soapHome) placeBtn(soapBtn, soapHome);
  }
  function fillEyebrow(node, text) {
    node.replaceChildren();
    text.split(" · ").forEach(function (part, i) {
      if (i) node.append(document.createElement("i"));
      const span = document.createElement("span");
      span.textContent = part;
      node.append(span);
    });
  }
  function paintSuite() {
    const kit = KITS[route.kit];
    if (!kit) return;
    fillEyebrow(suiteKicker, kit.kicker);
    suiteTitle.textContent = kit.name;
    suiteBy.textContent = kit.by;
    suiteLead.textContent = kit.lead;
    suiteLinks.replaceChildren();
    kit.links.forEach(function (pair) {
      const a = document.createElement("a");
      a.href = pair[1];
      a.textContent = pair[0];
      if (/^https?:/.test(pair[1])) {
        a.target = "_blank";
        a.rel = "noopener";
      }
      suiteLinks.append(a);
    });
    suiteNote.hidden = !kit.note;
    suiteNote.textContent = kit.note || "";
  }
  function renderKindWrap() {
    if (!kindWrap) return;
    const known = new Set(OTHER_KINDS.map(function (k) { return k.id; }));
    const extras = [];
    const seen = new Set();
    cards.forEach(function (card) {
      kindsOf(card).forEach(function (id) {
        if (id === "control" || id === "motion" || known.has(id) || seen.has(id)) return;
        seen.add(id);
        extras.push({ id: id, label: id, gloss: "新加入的品类。" });
        KIND_LABEL[id] = id;
      });
    });
    kindWrap.replaceChildren();
    OTHER_KINDS.concat(extras).forEach(function (k) {
      const a = document.createElement("a");
      a.className = "kind-item";
      a.href = "#kind/" + k.id;
      a.dataset.kind = k.id;
      a.setAttribute("role", "listitem");
      const n = pieceCount(function (card) { return kindsOf(card).includes(k.id); });
      const kicker = document.createElement("span");
      kicker.className = "kind-item-k";
      kicker.textContent = "其他";
      const title = document.createElement("strong");
      title.textContent = k.label;
      const gloss = document.createElement("span");
      gloss.className = "kind-item-g";
      gloss.textContent = k.gloss;
      const count = document.createElement("em");
      count.textContent = n + " 件";
      a.append(kicker, title, gloss, count);
      kindWrap.append(a);
    });
    const slot = document.createElement("div");
    slot.className = "kind-slot";
    slot.setAttribute("role", "listitem");
    const sk = document.createElement("span");
    sk.className = "kind-item-k";
    sk.textContent = "此后可续";
    const st = document.createElement("strong");
    st.textContent = "下一类";
    const sg = document.createElement("span");
    sg.className = "kind-item-g";
    sg.textContent = "新的前端门类接在这里。不另起一条横滑。";
    slot.append(sk, st, sg);
    kindWrap.append(slot);
  }
  function syncCounts() {
    document.querySelectorAll("[data-kit-count]").forEach(function (el) {
      const id = el.dataset.kitCount;
      el.textContent = String(pieceCount(function (card) { return card.dataset.kit === id; }));
    });
    document.querySelectorAll("[data-kind-count]").forEach(function (el) {
      const id = el.dataset.kindCount;
      el.textContent = String(pieceCount(function (card) { return kindsOf(card).includes(id); }));
    });
  }
  function syncKitTags() {
    const show = route.view === "kinds" && !!route.kind;
    cards.forEach(function (card) {
      let tag = card.querySelector(".kit-name");
      if (!tag) {
        tag = document.createElement("span");
        tag.className = "kit-name";
        card.querySelector(".kicker")?.prepend(tag);
      }
      tag.textContent = KIT_NAME[card.dataset.kit] || "";
      tag.hidden = !show;
    });
  }
  function syncNav() {
    const current = route.view === "suite" ? "kits" : route.view;
    indexnav?.querySelectorAll("a[data-view]").forEach(function (a) {
      if (a.dataset.view === current) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    document.querySelectorAll("a[data-kind]").forEach(function (a) {
      const on = route.view === "kinds" && route.kind === a.dataset.kind;
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }
  function syncAnnals() {
    if (!rail) return;
    rail.querySelectorAll("[data-era]").forEach(function (b) {
      const id = b.dataset.era;
      const on = route.view === "updates" && (route.era ? id === route.era : id === "all");
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (!live || route.view !== "updates") return;
    if (route.era) {
      const u = UPDATES.find(function (x) { return x.id === route.era; });
      if (u) live.textContent = "只看「" + u.title + "」这一批。再点一次，或点「全部馆藏」回到全馆。";
      annalsCustom = true;
      return;
    }
    if (annalsCustom) live.textContent = "看全部馆藏，从开馆到此刻。";
  }
  function paintCount(shown) {
    let label = "套装";
    let n = "4";
    if (route.view === "kits") {
      label = "套装";
      n = String(Object.keys(KITS).length);
    } else if (route.view === "suite") {
      label = "这一套";
      n = String(shown);
    } else if (route.view === "kinds" && !route.kind) {
      label = "品类";
      n = String(2 + document.querySelectorAll("#kind-wrap .kind-item").length);
    } else if (route.view === "kinds") {
      label = "这一类";
      n = String(shown);
    } else if (route.era) {
      label = "这一批";
      n = String(shown);
    } else {
      label = "馆藏";
      n = String(pieceCount(function () { return true; }));
    }
    if (countLabel) countLabel.textContent = label;
    if (showing) showing.textContent = n;
  }
  function paintTitle() {
    let title = "动势馆";
    if (route.view === "suite" && KITS[route.kit]) title = KITS[route.kit].name + " · 动势馆";
    else if (route.view === "kinds" && route.kind) title = (KIND_LABEL[route.kind] || route.kind) + " · 动势馆";
    else if (route.view === "kinds") title = "品类 · 动势馆";
    else if (route.view === "updates" && route.era) {
      const u = UPDATES.find(function (x) { return x.id === route.era; });
      title = (u ? u.title : "更新") + " · 动势馆";
    } else if (route.view === "updates") title = "更新 · 动势馆";
    document.title = title;
  }
  function apply() {
    const hideResults = route.view === "kits" || (route.view === "kinds" && !route.kind);
    if (viewKits) viewKits.hidden = route.view !== "kits";
    if (viewKinds) {
      viewKinds.hidden = route.view !== "kinds";
      viewKinds.classList.toggle("is-browsing", route.view === "kinds" && !!route.kind);
    }
    if (viewUpdates) viewUpdates.hidden = route.view !== "updates";
    if (suite) suite.hidden = route.view !== "suite";
    if (kindHead) kindHead.hidden = !(route.view === "kinds" && route.kind);
    if (results) results.hidden = hideResults;
    if (route.view === "suite") paintSuite();
    if (route.view === "kinds" && route.kind) {
      if (kindTitle) kindTitle.textContent = KIND_LABEL[route.kind] || route.kind;
      if (kindLead) kindLead.textContent = KIND_LEAD[route.kind] || "跨套装。卡片上写着所属的套装，现场仍可动手。";
    }
    let shown = 0;
    let delay = 0;
    for (const el of items) {
      const on = !hideResults && matches(el);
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
    if (empty) {
      empty.hidden = hideResults || shown !== 0;
      empty.textContent = route.view === "kinds" && shown === 0
        ? "馆里还没有这一类。新的品类可以接在「其他」那一列。"
        : "这一室暂时没有展品。";
    }
    syncKitTags();
    syncNav();
    syncAnnals();
    showSound();
    paintCount(shown);
    paintTitle();
  }
  function scrollToCurrent(mode) {
    const behavior = mode === "boot" || D.reduced() ? "auto" : "smooth";
    if (mode === "era" && route.era) {
      const first = cards.find(function (c) { return c.dataset.update === route.era && !c.hidden; });
      if (first) {
        first.scrollIntoView({ behavior: behavior, block: "start" });
        return;
      }
    }
    const target = route.view === "suite" ? suite : route.view === "updates" ? document.getElementById("annals") : library;
    if (mode === "boot" && route.view === "kits") return;
    target?.scrollIntoView({ behavior: behavior, block: "start" });
  }
  function render(scrollMode) {
    const next = parseRoute(location.hash);
    const want = next.hash === "#kits" && !location.hash ? "" : next.hash;
    if ((location.hash || "") !== want) history.replaceState(null, "", want || location.pathname + location.search);
    route = next;
    apply();
    document.documentElement.dataset.booted = "1";
    if (scrollMode !== "boot") {
      const head = route.view === "suite" ? suiteTitle : route.view === "kinds" && route.kind ? kindTitle : null;
      if (head && scrollMode !== "era") head.focus({ preventScroll: true });
    }
    if (scrollMode === "boot") {
      if (route.view !== "kits") scrollToCurrent("boot");
    } else scrollToCurrent(scrollMode);
  }

  function paintCards() {
    const unseen = (function () {
      try {
        const seen = localStorage.getItem(SEEN_KEY);
        if (!seen) return new Set();
        const idx = UPDATES.findIndex(function (u) { return u.id === seen; });
        if (idx < 0) return new Set(UPDATES.map(function (u) { return u.id; }));
        return new Set(UPDATES.slice(idx + 1).map(function (u) { return u.id; }));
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
      let tag = card.querySelector(".kit-name");
      if (!tag) {
        tag = document.createElement("span");
        tag.className = "kit-name";
        tag.hidden = true;
        card.querySelector(".kicker")?.prepend(tag);
      }
      tag.textContent = KIT_NAME[card.dataset.kit] || "";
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
    allBtn.setAttribute("aria-pressed", "true");
    allBtn.innerHTML = "<em>全部馆藏</em><span>由旧到新看</span>";
    all.append(allBtn);
    rail.append(all);
    UPDATES.forEach(function (u, i) {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.era = u.id;
      btn.className = u.id === LATEST ? "is-latest" : "";
      btn.setAttribute("aria-pressed", "false");
      const n = cards.filter(function (c) { return c.dataset.update === u.id; }).length;
      const tag = u.id === LATEST ? '<b class="fresh">本次更新</b>' : "<b>" + String(i + 1).padStart(2, "0") + "</b>";
      btn.innerHTML = tag + "<em>" + u.title + "</em><time datetime=\"" + u.at + "\">" + u.when + "</time><span>" + u.lead + (n ? " · " + n + " 件展品" : "") + "</span>";
      li.append(btn);
      rail.append(li);
    });
    const missed = UPDATES.filter(function (u) { return unseen.has(u.id); });
    if (live) {
      if (missed.length) {
        const n = cards.filter(function (c) { return missed.some(function (u) { return u.id === c.dataset.update; }); }).length;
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
    if (!indexnav) return;
    const h = Math.round(indexnav.getBoundingClientRect().height);
    document.documentElement.style.setProperty("--nav-h", h + "px");
  }

  rail?.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-era]");
    if (!btn) return;
    const id = btn.dataset.era === "all" ? "" : btn.dataset.era;
    let target = "#updates";
    if (id && id !== route.era) target = "#updates/" + id;
    pendingScroll = id && target !== "#updates" ? "era" : "view";
    if ((location.hash || "#updates") === target || (target === "#updates" && location.hash === "#updates")) {
      render(pendingScroll);
      return;
    }
    location.hash = target;
  });

  window.addEventListener("hashchange", function () {
    const mode = pendingScroll;
    pendingScroll = "view";
    render(mode || "view");
  });

  function say(card, text) {
    const slot = card.querySelector(".said");
    if (slot) slot.textContent = String(text).replace(/[\u2018\u2019\u02BC]/g, "'").replace(/[\u201C\u201D]/g, '"');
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

  function wireHose(card) {
    const kind = card.dataset.hose;
    const el = card.querySelector("hose-" + kind);
    if (!el) return;
    el.addEventListener("hose:line", function (e) {
      const text = e.detail && e.detail.text;
      if (text) say(card, text);
    });
    if (kind === "toast") {
      card.querySelector('[data-act="arrive"]')?.addEventListener("click", function () {
        el.show("已入馆");
      });
      return;
    }
    if (kind === "progress") {
      let timer = 0;
      const run = function () {
        if (timer) clearInterval(timer);
        el.reset();
        let t = 0;
        timer = setInterval(function () {
          t += 0.07;
          el.set(Math.min(1, t));
          if (t >= 1) {
            clearInterval(timer);
            timer = 0;
          }
        }, 120);
      };
      run();
      card.querySelector('[data-act="replay"]')?.addEventListener("click", run);
    }
  }
  function bootSoap() {
    const SF = window.SoapFilm;
    if (!SF) return;
    SF.sound = false;
    const btn = document.getElementById("soap-sound");
    const sync = function () {
      if (!btn) return;
      btn.textContent = SF.sound ? "关掉音效" : "打开音效";
    };
    sync();
    btn?.addEventListener("click", function () {
      SF.sound = !SF.sound;
      sync();
    });
  }
  function wireSoap(card) {
    const kind = card.dataset.soap;
    const el = card.querySelector("soap-" + kind);
    if (!el) return;
    if (kind === "slider" || kind === "dial") {
      const report = function () { say(card, "停在 " + el.value + "。"); };
      el.addEventListener("input", report);
      el.addEventListener("change", report);
      return;
    }
    if (kind === "hold-button") {
      el.addEventListener("confirm", function () { say(card, "泡破了，已送出。"); });
      card.querySelector('[data-act="reset"]')?.addEventListener("click", function () {
        el.reset();
        say(card, "又回到按住之前。");
      });
      return;
    }
    if (kind === "pull-refresh") {
      const seed = [
        { initials: "林", name: "林澄", preview: "把样张放进了展柜", time: "2分" },
        { initials: "周", name: "周南", preview: "刷新这一页看看", time: "刚刚" },
        { initials: "方", name: "方序", preview: "膜会跟着缝涨满", time: "昨天" },
      ];
      const extras = [
        { initials: "江", name: "江晚", preview: "新到的一条说明", time: "刚刚" },
        { initials: "沈", name: "沈白", preview: "又来一条", time: "刚刚" },
        { initials: "韩", name: "韩池", preview: "第三次刷新", time: "刚刚" },
      ];
      let n = 0;
      el.items = seed.slice();
      el.addEventListener("refresh", function (e) {
        const row = extras[n % extras.length];
        n += 1;
        e.detail.waitUntil(new Promise(function (resolve) {
          setTimeout(function () { resolve([row]); }, 900);
        }));
        say(card, "膜开着，正在等新的一行。");
      });
      el.addEventListener("refreshed", function (e) {
        const row = e.detail && e.detail.row;
        say(card, row ? "撕开了，进来了「" + row.name + "」。" : "撕开了，没有新的一行。");
      });
      card.querySelector('[data-act="refresh"]')?.addEventListener("click", function () { el.refresh(); });
      return;
    }
    if (kind === "menu") {
      const names = { home: "首页", search: "查找", inbox: "信箱", saved: "收藏", profile: "我" };
      el.addEventListener("change", function () {
        say(card, "流到「" + (names[el.value] || el.value) + "」。");
      });
      return;
    }
    if (kind === "fab") {
      const names = { camera: "拍照", note: "纸条", mic: "录音", link: "链接" };
      let justActed = false;
      el.addEventListener("toggle", function (e) {
        const open = e.detail && e.detail.open;
        if (open) {
          justActed = false;
          say(card, "分出来了。");
          return;
        }
        if (justActed) {
          justActed = false;
          return;
        }
        say(card, "合回去了。");
      });
      el.addEventListener("action", function (e) {
        justActed = true;
        const v = e.detail && e.detail.value;
        say(card, "点了「" + (names[v] || v) + "」，那颗泡破了。");
      });
      return;
    }
    if (kind === "notifications") {
      const start = [
        { icon: "chat", title: "林澄", body: "把样张放进了展柜", time: "2分" },
        { icon: "check", title: "已入馆", body: "Soap Film 八件已陈列", time: "刚刚" },
        { icon: "bell", title: "提醒", body: "把一条抹掉试试", time: "刚才" },
      ];
      const more = [
        { icon: "download", title: "新文件", body: "说明已放到边上", time: "刚刚" },
        { icon: "calendar", title: "日程", body: "下午还有一场", time: "刚刚" },
        { icon: "chat", title: "周南", body: "膜的颜色是算出来的", time: "刚刚" },
      ];
      let i = 0;
      el.items = start.slice();
      el.addEventListener("dismiss", function (e) {
        const title = e.detail && e.detail.title;
        say(card, title ? "抹掉了「" + title + "」。" : "抹掉了一条。");
      });
      card.querySelector('[data-act="push"]')?.addEventListener("click", function () {
        const item = more[i % more.length];
        i += 1;
        const ok = el.push(item);
        say(card, ok ? "来了「" + item.title + "」。" : "已经四条了，先抹掉一条。");
      });
      return;
    }
    if (kind === "tags") {
      const names = { design: "设计", urgent: "紧急", audio: "声音", saved: "收藏" };
      const label = function (groups) {
        return (groups || []).map(function (g) {
          return g.map(function (v) { return names[v] || v; }).join("＋");
        }).join("，");
      };
      el.addEventListener("change", function () {
        say(card, "现在是 " + label(el.groups) + "。");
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
  document.querySelectorAll("[data-hose]").forEach(wireHose);
  document.querySelectorAll("[data-soap]").forEach(wireSoap);
  bootAura();
  bootSoap();

  const unseen = paintCards();
  paintAnnals(unseen);
  renderKindWrap();
  syncCounts();
  syncNavH();
  if (indexnav) new ResizeObserver(syncNavH).observe(indexnav);
  window.addEventListener("resize", syncNavH);
  render("boot");

  window.addEventListener("pagehide", rememberVisit);
  setTimeout(rememberVisit, 8000);

  D.commit = COMMIT;
  D.updates = UPDATES;
})();
