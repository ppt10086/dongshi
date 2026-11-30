/* 动势馆 runtime: springs, a shared frame loop, and visibility. */
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const D = (window.Dongshi = window.Dongshi || {});
  D.reduced = () => reduce.matches;
  reduce.addEventListener?.("change", () => {
    document.documentElement.dataset.calm = reduce.matches ? "1" : "0";
  });
  document.documentElement.dataset.calm = reduce.matches ? "1" : "0";

  function Spring(x, k, d) {
    this.x = x || 0;
    this.v = 0;
    this.to = this.x;
    this.k = k == null ? 180 : k;
    this.d = d == null ? 16 : d;
  }
  Spring.prototype.step = function (dt) {
    if (D.reduced()) {
      this.x = this.to;
      this.v = 0;
      return this.x;
    }
    dt = Math.min(0.034, dt || 0.016);
    const n = Math.max(1, Math.ceil(dt / 0.008));
    const h = dt / n;
    for (let i = 0; i < n; i++) {
      this.v += (-this.k * (this.x - this.to) - this.d * this.v) * h;
      this.x += this.v * h;
    }
    return this.x;
  };
  Spring.prototype.set = function (x) {
    this.x = this.to = x;
    this.v = 0;
    return this;
  };
  D.Spring = Spring;

  const jobs = new Set();
  let raf = 0;
  let last = 0;
  function frame(ts) {
    const dt = last ? Math.min(0.034, (ts - last) / 1000) : 0.016;
    last = ts;
    for (const job of jobs) job(dt, ts);
    if (jobs.size) raf = requestAnimationFrame(frame);
    else {
      raf = 0;
      last = 0;
    }
  }
  D.loop = function (job) {
    jobs.add(job);
    if (!raf) raf = requestAnimationFrame(frame);
    return function stop() {
      jobs.delete(job);
    };
  };
  D.bindLoop = function (stage, step) {
    let stop = function () {};
    stage.addEventListener("stage:show", function () {
      stop();
      stop = D.loop(step);
    });
    stage.addEventListener("stage:hide", function () {
      stop();
      stop = function () {};
    });
  };

  const io = new IntersectionObserver(
    function (entries) {
      for (const e of entries) {
        e.target.dispatchEvent(new CustomEvent(e.isIntersecting ? "stage:show" : "stage:hide"));
      }
    },
    { rootMargin: "100px" }
  );
  D.watch = function (stage) {
    io.observe(stage);
  };

  D.local = function (el, e) {
    const r = el.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top, r: r };
  };

  D.fitCanvas = function (canvas) {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(2, devicePixelRatio || 1);
    const w = Math.max(1, Math.round(r.width * dpr));
    const h = Math.max(1, Math.round(r.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const g = canvas.getContext("2d");
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { g: g, w: r.width, h: r.height, dpr: dpr };
  };

  D.duration = function (ms) {
    return D.reduced() ? 0 : ms;
  };
})();
