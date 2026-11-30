/* Original studies for 动势馆. No third-party runtime. */
(function () {
  const D = window.Dongshi;
  const exhibits = (D.exhibits = {});
  const S = (x, k, d) => new D.Spring(x, k, d);

  exhibits.film = function (api) {
    const canvas = document.createElement("canvas");
    canvas.className = "fill-canvas";
    api.stage.append(canvas);
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, premultipliedAlpha: false, preserveDrawingBuffer: false });
    if (!gl) {
      api.stage.innerHTML = '<p class="fail">这个浏览器没有给出 WebGL，薄膜没法铺开。</p>';
      return;
    }
    const vs = "attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}";
    const fs = [
      "precision mediump float;",
      "uniform vec2 u_res, u_mouse;",
      "uniform float u_time, u_shift;",
      "float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}",
      "float noise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);float a=hash(i);float b=hash(i+vec2(1.0,0.0));float c=hash(i+vec2(0.0,1.0));float d=hash(i+vec2(1.0,1.0));vec2 u=f*f*(3.0-2.0*f);return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);}",
      "void main(){",
      "vec2 fc=vec2(gl_FragCoord.x,u_res.y-gl_FragCoord.y);",
      "vec2 p=(fc-0.5*u_res)/u_res.y;",
      "vec2 m=(u_mouse-0.5*u_res)/u_res.y;",
      "float t=u_time*0.18;",
      "float n=noise(p*1.6+vec2(t,-t*0.6));",
      "float n2=noise(p*3.1+vec2(-t*0.45,t*0.7));",
      "vec2 q=p+vec2(n-0.5,n2-0.5)*0.38;",
      "float r=length(q-m);",
      "float wave=sin(r*13.0-n*5.0+u_shift*6.28318);",
      "float wave2=sin(dot(q,vec2(0.85,1.25))*8.0+n2*4.0-u_shift*3.1);",
      "float f=wave*0.32+wave2*0.18+0.5;",
      "vec3 ink=vec3(0.09,0.07,0.055);",
      "vec3 gold=vec3(0.62,0.42,0.22);",
      "vec3 verm=vec3(0.78,0.24,0.16);",
      "vec3 bone=vec3(0.86,0.78,0.66);",
      "vec3 col=mix(ink,gold,smoothstep(0.28,0.72,f));",
      "col=mix(col,verm,smoothstep(0.58,0.9,f)*0.8);",
      "col=mix(col,bone,smoothstep(0.84,1.0,f)*0.55);",
      "float light=exp(-r*r*2.2);",
      "col+=vec3(0.95,0.8,0.58)*light*0.32;",
      "float vig=smoothstep(0.98,0.22,length(p));",
      "col*=mix(0.5,1.0,vig);",
      "col+=(hash(fc)-0.5)*0.04;",
      "gl_FragColor=vec4(col,1.0);",
      "}",
    ].join("");
    function compile(type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(sh));
        return null;
      }
      return sh;
    }
    const vsh = compile(gl.VERTEX_SHADER, vs);
    const fsh = compile(gl.FRAGMENT_SHADER, fs);
    if (!vsh || !fsh) {
      api.stage.innerHTML = '<p class="fail">薄膜的着色器没有编译成功。</p>';
      return;
    }
    const prog = gl.createProgram();
    gl.attachShader(prog, vsh);
    gl.attachShader(prog, fsh);
    gl.linkProgram(prog);
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uShift = gl.getUniformLocation(prog, "u_shift");
    let mx = 0.62;
    let my = 0.4;
    let shift = 0.08;
    let time = 0;
    function resize() {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(2, devicePixelRatio || 1);
      const w = Math.max(1, Math.round(r.width * dpr));
      const h = Math.max(1, Math.round(r.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    }
    function draw(dt) {
      if (!D.reduced()) time += dt;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mx * canvas.width, my * canvas.height);
      gl.uniform1f(uTime, time);
      gl.uniform1f(uShift, shift);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function setPointer(e) {
      const p = D.local(canvas, e);
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      mx = p.x / r.width;
      my = p.y / r.height;
    }
    canvas.addEventListener("pointermove", setPointer);
    canvas.addEventListener("pointerdown", function (e) {
      setPointer(e);
      shift = (shift + 0.17) % 1;
      api.say("膜色偏了一档。光源还在你的指针下。");
    });
    api.act("shift")?.addEventListener("click", function () {
      shift = (shift + 0.17) % 1;
      api.say("膜色偏了一档。");
    });
    resize();
    new ResizeObserver(resize).observe(api.stage);
    D.bindLoop(api.stage, draw);
    };

  exhibits.magnetic = function (api) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mag-btn";
    btn.innerHTML = "<i></i>靠近";
    api.stage.append(btn);
    const ox = S(0, 140, 12);
    const oy = S(0, 140, 12);
    const sc = S(1, 280, 16);
    const shy = S(1, 280, 16);
    let inside = false;
    function centerPull(e) {
      const p = D.local(api.stage, e);
      const c = { x: p.r.width / 2, y: p.r.height / 2 };
      let dx = (p.x - c.x) * 0.38;
      let dy = (p.y - c.y) * 0.38;
      const mag = Math.hypot(dx, dy) || 1;
      const max = 46;
      if (mag > max) {
        dx = (dx / mag) * max;
        dy = (dy / mag) * max;
      }
      ox.to = dx;
      oy.to = dy;
      inside = true;
    }
    api.stage.addEventListener("pointermove", centerPull);
    api.stage.addEventListener("pointerdown", centerPull);
    api.stage.addEventListener("pointerleave", function () {
      inside = false;
      ox.to = 0;
      oy.to = 0;
    });
    btn.addEventListener("pointerdown", function (e) {
      if (e.button != null && e.button !== 0) return;
      btn.setPointerCapture(e.pointerId);
      sc.to = 1.08;
      shy.to = 0.9;
      api.say("按下。它先压扁。");
    });
    function release(e) {
      if (e && e.pointerId != null) {
        try { btn.releasePointerCapture(e.pointerId); } catch (err) {}
      }
      sc.to = 1;
      shy.to = 1;
      api.say(inside ? "松开。它还停在你附近。" : "松开。它回到原位。");
    }
    btn.addEventListener("pointerup", release);
    btn.addEventListener("pointercancel", release);
    D.bindLoop(api.stage, function (dt) {
      const x = ox.step(dt);
      const y = oy.step(dt);
      const sx = sc.step(dt);
      const sy = shy.step(dt);
      btn.style.transform = "translate(calc(-50% + " + x.toFixed(2) + "px), calc(-50% + " + y.toFixed(2) + "px)) scale(" + sx.toFixed(3) + "," + sy.toFixed(3) + ")";
    });
  };

  exhibits.ink = function (api) {
    const canvas = document.createElement("canvas");
    canvas.className = "ink-canvas";
    api.stage.append(canvas);
    const pts = [];
    let drawing = false;
    let pigment = "#1c1712";
    let vermilion = false;
    let last = null;
    function add(e, permanent) {
      const p = D.local(canvas, e);
      const speed = last ? Math.hypot(p.x - last.x, p.y - last.y) : 0;
      const w = permanent ? Math.max(1.2, 7 - speed * 0.18) : Math.max(0.8, 3.2 - speed * 0.08);
      if (last && speed < 0.4) return;
      pts.push({ x: p.x, y: p.y, w: w, life: 1, keep: permanent, color: pigment });
      last = p;
      if (pts.length > 1600) pts.splice(0, pts.length - 1600);
    }
    canvas.addEventListener("pointerdown", function (e) {
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      last = null;
      add(e, true);
      api.say(vermilion ? "朱砂落下。" : "墨落下。");
    });
    canvas.addEventListener("pointermove", function (e) {
      if (drawing) add(e, true);
      else if (e.pointerType === "mouse" && !D.reduced()) add(e, false);
    });
    function up(e) {
      if (!drawing) return;
      drawing = false;
      last = null;
      try { canvas.releasePointerCapture(e.pointerId); } catch (err) {}
    }
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    canvas.addEventListener("pointerleave", function () {
      last = null;
    });
    api.act("clear")?.addEventListener("click", function () {
      pts.length = 0;
      api.say("纸面擦干净了。");
    });
    api.act("pigment")?.addEventListener("click", function (e) {
      vermilion = !vermilion;
      pigment = vermilion ? "#e23b24" : "#1c1712";
      e.currentTarget.textContent = vermilion ? "换回墨" : "换成朱砂";
      api.say(vermilion ? "下一笔是朱砂。" : "下一笔是墨。");
    });
    function draw() {
      const fit = D.fitCanvas(canvas);
      const g = fit.g;
      g.clearRect(0, 0, fit.w, fit.h);
      g.lineCap = "round";
      g.lineJoin = "round";
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        if (a.color !== b.color) continue;
        const alpha = Math.min(a.life, b.life);
        if (alpha < 0.02) continue;
        g.strokeStyle = a.color;
        g.globalAlpha = alpha;
        g.lineWidth = (a.w + b.w) / 2;
        g.beginPath();
        g.moveTo(a.x, a.y);
        g.lineTo(b.x, b.y);
        g.stroke();
      }
      g.globalAlpha = 1;
    }
    D.bindLoop(api.stage, function (dt) {
      if (!D.reduced()) {
        for (const p of pts) if (!p.keep) p.life -= dt * 0.85;
        for (let i = pts.length - 1; i >= 0; i--) if (pts[i].life <= 0) pts.splice(i, 1);
      }
      draw();
    });
  };

  exhibits.type = function (api) {
    const wrap = document.createElement("div");
    wrap.className = "type-wrap";
    const phrase = "动手，它才算发生。";
    wrap.innerHTML = '<p class="type-giant">势</p><p class="type-line"></p>';
    const line = wrap.querySelector(".type-line");
    const giant = wrap.querySelector(".type-giant");
    for (const ch of phrase) {
      const s = document.createElement("span");
      s.textContent = ch;
      line.append(s);
    }
    api.stage.append(wrap);
    const chars = [...line.children];
    const springs = chars.map(() => ({ x: S(0, 220, 14), y: S(0, 220, 14) }));
    const gx = S(0, 80, 14);
    const gy = S(0, 80, 14);
    function play(fromUser) {
      chars.forEach(function (c, i) {
        c.getAnimations().forEach((a) => a.cancel());
        if (D.reduced()) {
          c.style.opacity = "1";
          return;
        }
        const anim = c.animate(
          [
            { opacity: 0, transform: "translateY(46%)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 680, delay: 40 + i * 42, easing: "cubic-bezier(.16,1,.3,1)", fill: "both" }
        );
        anim.onfinish = () => anim.cancel();
      });
      if (fromUser) api.say("再入场一次。");
    }
    api.stage.addEventListener("pointermove", function (e) {
      const p = D.local(api.stage, e);
      gx.to = (p.x / p.r.width - 0.5) * -10;
      gy.to = (p.y / p.r.height - 0.5) * -8;
      chars.forEach(function (c, i) {
        const r = c.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const push = Math.max(0, 1 - dist / 110) * 16;
        springs[i].x.to = (-dx / dist) * push;
        springs[i].y.to = (-dy / dist) * push;
      });
    });
    api.stage.addEventListener("pointerleave", function () {
      gx.to = 0;
      gy.to = 0;
      springs.forEach((s) => {
        s.x.to = 0;
        s.y.to = 0;
      });
    });
    api.act("replay")?.addEventListener("click", function () { play(true); });
    D.bindLoop(api.stage, function (dt) {
      giant.style.transform = "translate(" + gx.step(dt).toFixed(2) + "px," + gy.step(dt).toFixed(2) + "px)";
      chars.forEach(function (c, i) {
        if (c.getAnimations().length) return;
        const x = springs[i].x.step(dt);
        const y = springs[i].y.step(dt);
        c.style.transform = "translate(" + x.toFixed(2) + "px," + y.toFixed(2) + "px)";
      });
    });
    play(false);
  };

  exhibits.tilt = function (api) {
    const plate = document.createElement("div");
    plate.className = "plate";
    plate.innerHTML = '<div class="sheen"></div><p class="plate-k">No. 07</p><p class="plate-h">纸本标本</p><p class="plate-p">光线从你的方向来。</p>';
    api.stage.append(plate);
    const rx = S(0, 90, 14);
    const ry = S(0, 90, 14);
    const sx = S(50, 90, 16);
    const sy = S(28, 90, 16);
    function aim(e) {
      const p = D.local(plate, e);
      const px = p.x / p.r.width;
      const py = p.y / p.r.height;
      ry.to = (px - 0.5) * -12;
      rx.to = (py - 0.5) * 9;
      sx.to = px * 100;
      sy.to = py * 100;
    }
    plate.addEventListener("pointermove", aim);
    plate.addEventListener("pointerdown", aim);
    plate.addEventListener("pointerleave", function () {
      rx.to = 0;
      ry.to = 0;
      sx.to = 50;
      sy.to = 28;
      api.say("光回到标本中央。");
    });
    D.bindLoop(api.stage, function (dt) {
      plate.style.transform = "rotateX(" + rx.step(dt).toFixed(2) + "deg) rotateY(" + ry.step(dt).toFixed(2) + "deg)";
      plate.style.setProperty("--sx", sx.step(dt).toFixed(2) + "%");
      plate.style.setProperty("--sy", sy.step(dt).toFixed(2) + "%");
    });
    };

  exhibits.rooms = function (api) {
    const root = document.createElement("div");
    root.className = "rooms";
    const scenes = [
      ["壹", "先看见", "这一室还安静。下一室从下面长上来。"],
      ["贰", "再穿过", "同一枚印从旧位置走到新位置。"],
      ["叁", "然后留下", "三室走完，可以再回到壹。"],
    ];
    scenes.forEach(function (s, i) {
      const room = document.createElement("article");
      room.className = "room";
      room.dataset.i = String(i);
      room.innerHTML = '<p class="big">' + s[0] + '</p><p class="cap">' + s[1] + "</p><span class=\"sealette\">印</span>";
      if (i) room.style.clipPath = "inset(100% 0 0 0)";
      root.append(room);
    });
    const nav = document.createElement("div");
    nav.className = "room-nav";
    nav.innerHTML = '<button type="button" data-go="next">下一室</button><button type="button" data-go="0">壹</button><button type="button" data-go="1">贰</button><button type="button" data-go="2">叁</button>';
    root.append(nav);
    api.stage.append(root);
    const rooms = [...root.querySelectorAll(".room")];
    const dots = [...nav.querySelectorAll("[data-go]")].slice(1);
    let index = 0;
    let busy = false;
    function mark() {
      dots.forEach((d, i) => d.setAttribute("aria-current", i === index ? "true" : "false"));
      rooms.forEach((r, i) => r.setAttribute("aria-hidden", i === index ? "false" : "true"));
    }
    function travel(fromEl, toEl) {
      const host = root.getBoundingClientRect();
      const a = fromEl.getBoundingClientRect();
      const b = toEl.getBoundingClientRect();
      const ghost = fromEl.cloneNode(true);
      ghost.classList.add("traveling");
      root.append(ghost);
      const ax = a.left - host.left;
      const ay = a.top - host.top;
      const bx = b.left - host.left;
      const by = b.top - host.top;
      const anim = ghost.animate(
        [
          { left: ax + "px", top: ay + "px", width: a.width + "px", height: a.height + "px" },
          { left: bx + "px", top: by + "px", width: b.width + "px", height: b.height + "px" },
        ],
        { duration: D.duration(640), easing: "cubic-bezier(.7,0,.2,1)", fill: "forwards" }
      );
      anim.onfinish = () => ghost.remove();
    }
    function go(next) {
      next = (next + rooms.length) % rooms.length;
      if (next === index || busy) return;
      const prev = index;
      index = next;
      mark();
      const a = rooms[prev];
      const b = rooms[next];
      api.say(scenes[next][2]);
      if (D.reduced()) {
        rooms.forEach((r, i) => {
          r.style.clipPath = i === next ? "inset(0 0 0 0)" : "inset(100% 0 0 0)";
        });
        return;
      }
      busy = true;
      b.style.zIndex = "2";
      a.style.zIndex = "1";
      travel(a.querySelector(".sealette"), b.querySelector(".sealette"));
      const anim = b.animate(
        [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
        { duration: 680, easing: "cubic-bezier(.7,0,.15,1)", fill: "both" }
      );
      function settle() {
        b.style.clipPath = "inset(0 0 0 0)";
        a.style.clipPath = "inset(100% 0 0 0)";
        busy = false;
      }
      anim.onfinish = settle;
      anim.oncancel = settle;
    }
    api.stage.addEventListener("stage:hide", function () {
      busy = false;
    });
    nav.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-go]");
      if (!btn) return;
      if (btn.dataset.go === "next") go(index + 1);
      else go(+btn.dataset.go);
    });
    mark();
    api.say(scenes[0][2]);
  };

  exhibits.beads = function (api) {
    const canvas = document.createElement("canvas");
    canvas.className = "bead-canvas";
    api.stage.append(canvas);
    const N = 10;
    let beads = [];
    let rest = 26;
    let grab = -1;
    let w = 1;
    let h = 1;
    let vx = 0;
    let vy = 0;
    let px = 0;
    let py = 0;
    let ptime = 0;
    function layout(force) {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      rest = Math.min(30, Math.max(16, (w - 48) / (N - 1)));
      if (!force && beads.length === N && grab < 0) return;
      const x0 = (w - rest * (N - 1)) / 2;
      const y0 = h * 0.34;
      beads = Array.from({ length: N }, function (_, i) {
        const x = x0 + i * rest;
        return { x: x, y: y0, px: x, py: y0 };
      });
    }
    layout(true);
    new ResizeObserver(function () {
      if (grab < 0) layout(true);
    }).observe(api.stage);
    function nearest(x, y) {
      let best = -1;
      let bestD = 36;
      beads.forEach(function (b, i) {
        const d = Math.hypot(b.x - x, b.y - y);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      return best;
    }
    canvas.addEventListener("pointerdown", function (e) {
      const p = D.local(canvas, e);
      grab = nearest(p.x, p.y);
      if (grab < 0) return;
      canvas.setPointerCapture(e.pointerId);
      px = p.x;
      py = p.y;
      ptime = performance.now();
      api.say("抓住了。甩出去。");
    });
    canvas.addEventListener("pointermove", function (e) {
      if (grab < 0) return;
      const p = D.local(canvas, e);
      const now = performance.now();
      const dt = Math.max(0.008, (now - ptime) / 1000);
      vx = (p.x - px) / dt;
      vy = (p.y - py) / dt;
      px = p.x;
      py = p.y;
      ptime = now;
      const b = beads[grab];
      b.px = b.x;
      b.py = b.y;
      b.x = p.x;
      b.y = p.y;
    });
    function release(e) {
      if (grab < 0) return;
      const b = beads[grab];
      b.px = b.x - Math.max(-60, Math.min(60, vx)) * 0.016;
      b.py = b.y - Math.max(-60, Math.min(60, vy)) * 0.016;
      grab = -1;
      try { canvas.releasePointerCapture(e.pointerId); } catch (err) {}
      api.say("松手。珠串还带着你的速度。");
    }
    canvas.addEventListener("pointerup", release);
    canvas.addEventListener("pointercancel", release);
    function simulate(dt) {
      if (!beads.length || D.reduced()) return;
      const sub = 4;
      const step = Math.min(dt, 0.034) / sub;
      for (let s = 0; s < sub; s++) {
        for (let i = 0; i < N; i++) {
          if (i === grab) continue;
          const b = beads[i];
          const vx0 = (b.x - b.px) * 0.992;
          const vy0 = (b.y - b.py) * 0.992;
          b.px = b.x;
          b.py = b.y;
          b.x += vx0;
          b.y += vy0 + 1600 * step * step;
        }
        for (let k = 0; k < 5; k++) {
          for (let i = 0; i < N - 1; i++) {
            const a = beads[i];
            const b = beads[i + 1];
            let dx = b.x - a.x;
            let dy = b.y - a.y;
            const dist = Math.hypot(dx, dy) || 0.0001;
            const diff = ((dist - rest) / dist) * 0.5;
            if (i !== grab) {
              a.x += dx * diff;
              a.y += dy * diff;
            }
            if (i + 1 !== grab) {
              b.x -= dx * diff;
              b.y -= dy * diff;
            }
          }
        }
        for (const b of beads) {
          if (b.x < 12) b.x = 12;
          if (b.x > w - 12) b.x = w - 12;
          if (b.y < 12) b.y = 12;
          if (b.y > h - 14) {
            b.y = h - 14;
            b.py = b.y;
          }
        }
      }
    }
    function draw() {
      const fit = D.fitCanvas(canvas);
      w = fit.w;
      h = fit.h;
      const g = fit.g;
      g.clearRect(0, 0, w, h);
      g.strokeStyle = "rgba(28,23,18,0.45)";
      g.lineWidth = 1.4;
      g.beginPath();
      beads.forEach(function (b, i) {
        if (i) g.lineTo(b.x, b.y);
        else g.moveTo(b.x, b.y);
      });
      g.stroke();
      beads.forEach(function (b, i) {
        g.beginPath();
        g.fillStyle = i === grab ? "#e23b24" : "#1c1712";
        g.arc(b.x, b.y, i === grab ? 9 : 6.5, 0, Math.PI * 2);
        g.fill();
      });
    }
    D.bindLoop(api.stage, function (dt) {
      simulate(dt);
      draw();
    });
    api.stage.addEventListener("stage:show", function () {
      if (!beads.length) layout(true);
    });
  };

  exhibits.bento = function (api) {
    const tiles = [
      ["甲", "压扁"],
      ["乙", "过冲"],
      ["丙", "追随"],
      ["丁", "涂抹"],
      ["戊", "揭示"],
      ["己", "落定"],
    ];
    const grid = document.createElement("div");
    grid.className = "bento";
    tiles.forEach(function (pair, i) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tile";
      btn.dataset.tone = String(i % 3);
      btn.innerHTML = "<b>" + pair[0] + "</b><small>" + pair[1] + "</small>";
      grid.append(btn);
    });
    api.stage.append(grid);
    function orderText() {
      return [...grid.children].map((el) => el.querySelector("b").textContent).join(" · ");
    }
    function flip(except) {
      const first = new Map();
      for (const el of grid.children) {
        if (el !== except) first.set(el, el.getBoundingClientRect());
      }
      return function play() {
        for (const el of grid.children) {
          if (el === except) continue;
          const a = first.get(el);
          if (!a) continue;
          const b = el.getBoundingClientRect();
          const dx = a.left - b.left;
          const dy = a.top - b.top;
          if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) continue;
          el.animate(
            [{ transform: "translate(" + dx + "px," + dy + "px)" }, { transform: "none" }],
            { duration: D.duration(420), easing: "cubic-bezier(.2,.75,.2,1)" }
          );
        }
      };
    }
    let drag = null;
    grid.addEventListener("pointerdown", function (e) {
      const tile = e.target.closest(".tile");
      if (!tile || e.button !== 0) return;
      e.preventDefault();
      tile.setPointerCapture(e.pointerId);
      const rect = tile.getBoundingClientRect();
      drag = { tile: tile, dx: e.clientX - rect.left, dy: e.clientY - rect.top, id: e.pointerId };
      tile.classList.add("is-drag");
    });
    grid.addEventListener("pointermove", function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      const tile = drag.tile;
      const visualLeft = e.clientX - drag.dx;
      const visualTop = e.clientY - drag.dy;
      const prev = tile.style.transform;
      tile.style.transform = "none";
      const layout = tile.getBoundingClientRect();
      tile.style.transform = prev;
      const tx = visualLeft - layout.left;
      const ty = visualTop - layout.top;
      tile.style.transform = "translate(" + tx + "px," + ty + "px) scale(1.04)";
      let target = null;
      for (const el of grid.children) {
        if (el === tile) continue;
        const r = el.getBoundingClientRect();
        if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
          target = el;
          break;
        }
      }
      if (!target) return;
      const children = [...grid.children];
      const from = children.indexOf(tile);
      const to = children.indexOf(target);
      if (from === to) return;
      const play = flip(tile);
      if (from < to) grid.insertBefore(tile, target.nextSibling);
      else grid.insertBefore(tile, target);
      play();
      tile.style.transform = "none";
      const next = tile.getBoundingClientRect();
      tile.style.transform = "translate(" + (visualLeft - next.left) + "px," + (visualTop - next.top) + "px) scale(1.04)";
    });
    function end(e) {
      if (!drag || (e && e.pointerId !== drag.id)) return;
      const tile = drag.tile;
      drag = null;
      tile.classList.remove("is-drag");
      const visual = tile.getBoundingClientRect();
      tile.style.transform = "none";
      const layout = tile.getBoundingClientRect();
      const dx = visual.left - layout.left;
      const dy = visual.top - layout.top;
      if (Math.hypot(dx, dy) > 0.5) {
        tile.animate(
          [
            { transform: "translate(" + dx + "px," + dy + "px) scale(1.04)" },
            { transform: "none" },
          ],
          { duration: D.duration(460), easing: "cubic-bezier(.2,.8,.2,1)" }
        );
      }
      api.say("现在的顺序是 " + orderText() + "。");
    }
    grid.addEventListener("pointerup", end);
    grid.addEventListener("pointercancel", end);
    api.act("shuffle")?.addEventListener("click", function () {
      const play = flip(null);
      const arr = [...grid.children];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = arr[i];
        arr[i] = arr[j];
        arr[j] = tmp;
      }
      for (const el of arr) grid.append(el);
      play();
      api.say("打乱了。顺序是 " + orderText() + "。");
    });
  };

  exhibits.scroll = function (api) {
    const well = document.createElement("div");
    well.className = "well";
    well.tabIndex = 0;
    well.setAttribute("aria-label", "可滚动的小厅");
    well.innerHTML = [
      '<p class="well-bg" aria-hidden="true">势</p>',
      '<div class="well-body">',
      "<p>把这张卡片当成一间小厅。</p>",
      "<p>近处的字走得快。</p>",
      "<p>远处的大字只肯慢一点。</p>",
      "<p>动势不是贴上去的装饰。</p>",
      "<p>它该记得你的速度。</p>",
      "<p>松手之后，多走一步，再回来。</p>",
      "<p>滚到底，厅还在上面。</p>",
      "</div>",
      '<span class="well-hint">在框里滚动</span>',
    ].join("");
    api.stage.append(well);
    const bg = well.querySelector(".well-bg");
    const lines = [...well.querySelectorAll(".well-body p")];
    const hint = well.querySelector(".well-hint");
    function place() {
      const host = well.getBoundingClientRect();
      if (!D.reduced()) bg.style.transform = "translateY(" + (-well.scrollTop * 0.38).toFixed(1) + "px)";
      else bg.style.transform = "none";
      for (const line of lines) {
        if (D.reduced()) {
          line.style.opacity = "1";
          line.style.transform = "none";
          continue;
        }
        const r = line.getBoundingClientRect();
        const mid = (r.top + r.height / 2 - host.top) / Math.max(1, host.height);
        const vis = 1 - Math.min(1, Math.abs(mid - 0.4) / 0.55);
        const t = Math.max(0, vis);
        line.style.opacity = String(0.18 + t * 0.82);
        line.style.transform = "translateY(" + ((1 - t) * 16).toFixed(1) + "px)";
      }
    }
    well.addEventListener("scroll", function () {
      if (hint && well.scrollTop > 8) hint.hidden = true;
      place();
      const atEnd = well.scrollTop + well.clientHeight >= well.scrollHeight - 8;
      api.say(atEnd ? "到底了。再往上，字会重新走近。" : "近处清楚，远处退后。");
    }, { passive: true });
    api.stage.addEventListener("stage:show", place);
    requestAnimationFrame(place);
  };

  exhibits.liquid = function (api) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "liq";
    btn.setAttribute("role", "switch");
    btn.setAttribute("aria-checked", "false");
    btn.setAttribute("aria-label", "液态开关");
    btn.innerHTML = '<span class="liq-shell"><span class="liq-goo"><span class="drop a"></span><span class="drop b"></span><span class="blob"></span></span></span><span class="liq-word">关</span>';
    if (!document.getElementById("goo")) {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("width", "0");
      svg.setAttribute("height", "0");
      svg.style.position = "absolute";
      svg.innerHTML = '<filter id="goo" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur"/><feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"/></filter>';
      document.body.append(svg);
    }
    api.stage.append(btn);
    const blob = btn.querySelector(".blob");
    const word = btn.querySelector(".liq-word");
    const x = S(0, 120, 11);
    let on = false;
    let travel = 100;
    function measure() {
      const goo = btn.querySelector(".liq-goo");
      travel = Math.max(40, goo.clientWidth - blob.offsetWidth);
      x.to = on ? travel : 0;
      if (!on && x.x === 0) x.set(0);
    }
    new ResizeObserver(measure).observe(btn);
    requestAnimationFrame(measure);
    btn.addEventListener("click", function () {
      on = !on;
      btn.setAttribute("aria-checked", String(on));
      word.textContent = on ? "开" : "关";
      x.to = on ? travel : 0;
      api.say(on ? "液滴并进右侧。" : "液滴回到左侧。");
    });
    D.bindLoop(api.stage, function (dt) {
      const p = x.step(dt);
      const smear = 1 + Math.min(0.7, Math.abs(x.v) * 0.012);
      const squash = 1 / Math.sqrt(smear);
      blob.style.transform = "translateX(" + p.toFixed(2) + "px) scale(" + smear.toFixed(3) + "," + squash.toFixed(3) + ")";
    });
  };

  exhibits.menu = function (api) {
    const items = ["序厅", "正厅", "侧室", "库房", "尾声"];
    const dock = document.createElement("div");
    dock.className = "dock";
    dock.setAttribute("role", "listbox");
    dock.setAttribute("aria-label", "展厅");
    const floater = document.createElement("span");
    floater.className = "floater";
    floater.setAttribute("aria-hidden", "true");
    dock.append(floater);
    const buttons = items.map(function (name, i) {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("role", "option");
      b.textContent = name;
      b.setAttribute("aria-selected", i === 0 ? "true" : "false");
      dock.append(b);
      return b;
    });
    api.stage.append(dock);
    const sx = S(0, 210, 18);
    const sy = S(0, 210, 18);
    const sw = S(0, 210, 20);
    const sh = S(0, 210, 20);
    let selected = 0;
    let hot = 0;
    function measure(btn) {
      return { x: btn.offsetLeft, y: btn.offsetTop, w: btn.offsetWidth, h: btn.offsetHeight };
    }
    function aim(i) {
      hot = i;
      const m = measure(buttons[i]);
      sx.to = m.x;
      sy.to = m.y;
      sw.to = m.w;
      sh.to = m.h;
      buttons.forEach((b, n) => b.classList.toggle("hot", n === i));
      buttons.forEach(function (b, n) {
        const dist = Math.abs(n - i);
        const mag = dist === 0 ? 0 : Math.max(0, 7 - dist * 3);
        b.style.transform = D.reduced() ? "none" : "translateX(" + mag + "px)";
      });
    }
    buttons.forEach(function (b, i) {
      b.addEventListener("pointerenter", () => aim(i));
      b.addEventListener("focus", () => aim(i));
      b.addEventListener("click", function () {
        selected = i;
        buttons.forEach((btn, n) => btn.setAttribute("aria-selected", n === i ? "true" : "false"));
        aim(i);
        api.say("停在「" + items[i] + "」。");
      });
    });
    dock.addEventListener("pointerleave", () => aim(selected));
    api.stage.addEventListener("stage:show", function () {
      aim(hot);
      const m = measure(buttons[hot]);
      sx.set(m.x);
      sy.set(m.y);
      sw.set(m.w);
      sh.set(m.h);
    });
    D.bindLoop(api.stage, function (dt) {
      floater.style.transform = "translate(" + sx.step(dt).toFixed(2) + "px," + sy.step(dt).toFixed(2) + "px)";
      floater.style.width = Math.max(0, sw.step(dt)).toFixed(2) + "px";
      floater.style.height = Math.max(0, sh.step(dt)).toFixed(2) + "px";
    });
    requestAnimationFrame(function () {
      aim(0);
    });
  };

  exhibits.thread = function (api) {
    const wrap = document.createElement("div");
    wrap.className = "thread-wrap";
    wrap.innerHTML = '<svg class="thread-svg" aria-hidden="true"></svg><p class="thread-num">0<small>%</small></p>';
    api.stage.append(wrap);
    const svg = wrap.querySelector("svg");
    const num = wrap.querySelector(".thread-num");
    const NS = "http://www.w3.org/2000/svg";
    const path = document.createElementNS(NS, "path");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "#1c1712");
    path.setAttribute("stroke-width", "2");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    const ghost = document.createElementNS(NS, "path");
    ghost.setAttribute("fill", "none");
    ghost.setAttribute("stroke", "rgba(28,23,18,0.18)");
    ghost.setAttribute("stroke-width", "2");
    ghost.setAttribute("stroke-linecap", "round");
    const knot = document.createElementNS(NS, "circle");
    knot.setAttribute("r", "7");
    knot.setAttribute("fill", "#e23b24");
    svg.append(ghost, path, knot);
    let p = 0;
    let playing = false;
    let box = { w: 320, h: 150 };
    function point(t) {
      const x = 16 + (box.w - 32) * t;
      const y = box.h * 0.46 + Math.sin(t * Math.PI * 2) * (box.h * 0.22);
      return { x: x, y: y };
    }
    function build() {
      const r = svg.getBoundingClientRect();
      box = { w: Math.max(80, r.width), h: Math.max(80, r.height) };
      svg.setAttribute("viewBox", "0 0 " + box.w.toFixed(1) + " " + box.h.toFixed(1));
      let d = "";
      for (let i = 0; i <= 60; i++) {
        const q = point(i / 60);
        d += (i ? "L" : "M") + q.x.toFixed(2) + " " + q.y.toFixed(2);
      }
      ghost.setAttribute("d", d);
      path.setAttribute("d", d);
    }
    new ResizeObserver(function () {
      build();
      render();
    }).observe(svg);
    build();
    function render() {
      const len = path.getTotalLength ? path.getTotalLength() : 100;
      path.style.strokeDasharray = String(len);
      path.style.strokeDashoffset = String(len * (1 - p));
      const q = point(p);
      knot.setAttribute("cx", q.x.toFixed(2));
      knot.setAttribute("cy", q.y.toFixed(2));
      const shown = Math.round(p * 100);
      num.firstChild.textContent = String(shown);
    }
    function setFromEvent(e) {
      const r = svg.getBoundingClientRect();
      const t = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      p = t;
      playing = false;
      render();
    }
    svg.addEventListener("pointerdown", function (e) {
      svg.setPointerCapture(e.pointerId);
      setFromEvent(e);
      api.say("线头跟着你。");
    });
    svg.addEventListener("pointermove", function (e) {
      if (e.buttons) setFromEvent(e);
    });
    api.act("play")?.addEventListener("click", function () {
      if (D.reduced()) {
        p = 1;
        render();
        api.say("线已经画完。");
        return;
      }
      p = 0;
      playing = true;
      api.say("丝线自己往前走。");
    });
    api.act("rewind")?.addEventListener("click", function () {
      playing = false;
      p = 0;
      render();
      api.say("收回来了。");
    });
    D.bindLoop(api.stage, function (dt) {
      if (playing) {
        p = Math.min(1, p + dt * 0.45);
        if (p >= 1) {
          playing = false;
          api.say("线走到头了。");
        }
        render();
      }
    });
    render();
  };

  exhibits.hold = function (api) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hold";
    btn.innerHTML = '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/></svg><span>按住</span>';
    api.stage.append(btn);
    const circle = btn.querySelector("circle");
    const label = btn.querySelector("span");
    const len = 2 * Math.PI * 52;
    circle.style.strokeDasharray = String(len);
    let p = 0;
    let holding = false;
    let done = false;
    function paint() {
      circle.style.strokeDashoffset = String(len * (1 - p));
    }
    function complete() {
      done = true;
      holding = false;
      p = 1;
      paint();
      btn.classList.add("done");
      label.textContent = "已确认";
      api.say("环走完了。这件事确认了。");
    }
    function reset() {
      done = false;
      holding = false;
      p = 0;
      paint();
      btn.classList.remove("done");
      label.textContent = "按住";
      api.say("回到未确认。");
    }
    function start(e) {
      if (e.button != null && e.button !== 0) return;
      if (done) {
        api.say("已经确认。按重置再来。");
        return;
      }
      if (D.reduced()) {
        complete();
        return;
      }
      holding = true;
      api.say("按住，别松。");
    }
    function stop() {
      if (!holding || done) return;
      holding = false;
      api.say("松开太早，环退了回去。");
    }
    btn.addEventListener("pointerdown", function (e) {
      start(e);
      if (holding) {
        try { btn.setPointerCapture(e.pointerId); } catch (err) {}
      }
    });
    btn.addEventListener("pointerup", stop);
    btn.addEventListener("pointercancel", stop);
    btn.addEventListener("keydown", function (e) {
      if (e.repeat) return;
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        start(e);
      }
    });
    btn.addEventListener("keyup", function (e) {
      if (e.key === " " || e.key === "Enter") stop();
    });
    btn.addEventListener("contextmenu", (e) => e.preventDefault());
    api.act("reset")?.addEventListener("click", reset);
    paint();
    D.bindLoop(api.stage, function (dt) {
      if (holding && !done) {
        p = Math.min(1, p + dt / 0.9);
        if (p >= 1) complete();
      } else if (!done && p > 0) {
        p = Math.max(0, p - dt * 1.8);
      }
      paint();
    });
  };

  exhibits.focus = function (api) {
    const foci = document.createElement("div");
    foci.className = "foci";
    foci.innerHTML = '<span class="ring" aria-hidden="true"></span><button type="button" class="round">圆</button><button type="button" class="sq">方</button><button type="button" class="word">字</button>';
    api.stage.append(foci);
    const ring = foci.querySelector(".ring");
    const buttons = [...foci.querySelectorAll("button")];
    const tx = S(0, 180, 16);
    const ty = S(0, 180, 16);
    const tw = S(0, 180, 16);
    const th = S(0, 180, 16);
    const tr = S(20, 180, 16);
    const names = { round: "圆", sq: "方", word: "字" };
    function shapeOf(btn) {
      if (btn.classList.contains("sq")) return "sq";
      if (btn.classList.contains("word")) return "word";
      return "round";
    }
    function measure(btn) {
      const host = foci.getBoundingClientRect();
      const b = btn.getBoundingClientRect();
      const pad = 7;
      const w = b.width + pad * 2;
      const h = b.height + pad * 2;
      const kind = shapeOf(btn);
      const r = kind === "sq" ? 14 : h / 2;
      return { x: b.left - host.left - pad, y: b.top - host.top - pad, w: w, h: h, r: r, kind: kind };
    }
    function aim(btn, quiet) {
      const m = measure(btn);
      tx.to = m.x;
      ty.to = m.y;
      tw.to = m.w;
      th.to = m.h;
      tr.to = m.r;
      if (!quiet) api.say("环迁到「" + names[m.kind] + "」。");
    }
    let current = buttons[0];
    buttons.forEach(function (b) {
      b.addEventListener("pointerenter", () => aim(b));
      b.addEventListener("focus", function () {
        current = b;
        aim(b);
      });
      b.addEventListener("click", function () {
        current = b;
        aim(b);
      });
    });
    foci.addEventListener("pointerleave", () => aim(current, true));
    function snap() {
      const m = measure(current);
      tx.set(m.x);
      ty.set(m.y);
      tw.set(m.w);
      th.set(m.h);
      tr.set(m.r);
    }
    api.stage.addEventListener("stage:show", snap);
    new ResizeObserver(snap).observe(foci);
    D.bindLoop(api.stage, function (dt) {
      ring.style.transform = "translate(" + tx.step(dt).toFixed(2) + "px," + ty.step(dt).toFixed(2) + "px)";
      ring.style.width = Math.max(0, tw.step(dt)).toFixed(2) + "px";
      ring.style.height = Math.max(0, th.step(dt)).toFixed(2) + "px";
      ring.style.borderRadius = Math.max(0, tr.step(dt)).toFixed(2) + "px";
    });
    requestAnimationFrame(snap);
  };

  exhibits.drag = function (api) {
    const ghosts = [0, 1].map(function () {
      const el = document.createElement("div");
      el.className = "slab ghost";
      el.setAttribute("aria-hidden", "true");
      api.stage.append(el);
      return { el: el, x: S(0, 28, 10), y: S(0, 22, 9) };
    });
    const slab = document.createElement("div");
    slab.className = "slab";
    slab.tabIndex = 0;
    slab.setAttribute("role", "application");
    slab.setAttribute("aria-label", "可拖动的方块");
    slab.innerHTML = "<i></i>速度";
    api.stage.append(slab);
    const pos = { x: S(0, 90, 9), y: S(0, 90, 9) };
    let dragging = false;
    let vx = 0;
    let vy = 0;
    let lastT = 0;
    let cx = 0;
    let cy = 0;
    const sw = 132;
    const sh = 86;
    function center() {
      const r = api.stage.getBoundingClientRect();
      cx = r.width / 2;
      cy = r.height / 2;
    }
    function place(set) {
      center();
      if (set) {
        pos.x.set(cx);
        pos.y.set(cy);
        ghosts.forEach((g) => {
          g.x.set(cx);
          g.y.set(cy);
        });
      }
    }
    api.stage.addEventListener("stage:show", () => place(true));
    new ResizeObserver(function () {
      center();
      if (!dragging) {
        pos.x.to = cx;
        pos.y.to = cy;
      }
    }).observe(api.stage);
    slab.addEventListener("pointerdown", function (e) {
      dragging = true;
      slab.setPointerCapture(e.pointerId);
      lastT = performance.now();
      const p = D.local(api.stage, e);
      pos.x.set(p.x);
      pos.y.set(p.y);
      vx = 0;
      vy = 0;
      api.say("拖。越快，拉得越长。");
    });
    slab.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      const p = D.local(api.stage, e);
      const now = performance.now();
      const dt = Math.max(0.008, (now - lastT) / 1000);
      vx = (p.x - pos.x.x) / dt;
      vy = (p.y - pos.y.y) / dt;
      lastT = now;
      pos.x.set(p.x);
      pos.y.set(p.y);
    });
    function up(e) {
      if (!dragging) return;
      dragging = false;
      try { slab.releasePointerCapture(e.pointerId); } catch (err) {}
      center();
      pos.x.to = cx;
      pos.y.to = cy;
      if (!D.reduced()) {
        pos.x.v = vx * 0.22;
        pos.y.v = vy * 0.22;
      }
      api.say("松手。它多走一步，再回到中央。");
    }
    slab.addEventListener("pointerup", up);
    slab.addEventListener("pointercancel", up);
    function paint(el, x, y, ang, stretch, opacity) {
      el.style.opacity = String(opacity);
      el.style.transform = "translate(" + (x - sw / 2).toFixed(2) + "px," + (y - sh / 2).toFixed(2) + "px) rotate(" + ang.toFixed(3) + "rad) scale(" + stretch.toFixed(3) + "," + (1 / Math.sqrt(stretch)).toFixed(3) + ")";
    }
    D.bindLoop(api.stage, function (dt) {
      if (!dragging) {
        vx *= Math.exp(-dt * 4);
        vy *= Math.exp(-dt * 4);
      }
      const x = pos.x.step(dt);
      const y = pos.y.step(dt);
      const speed = Math.hypot(vx, vy);
      const stretch = 1 + Math.min(0.55, speed / 1800);
      const ang = speed > 40 ? Math.atan2(vy, vx) : 0;
      ghosts.forEach(function (g, i) {
        g.x.to = x;
        g.y.to = y;
        const gx = g.x.step(dt);
        const gy = g.y.step(dt);
        paint(g.el, gx, gy, ang, 1, 0.22 - i * 0.07);
      });
      paint(slab, x, y, ang, stretch, 1);
    });
    place(true);
  };
  exhibits.cloth = function (api) {
    const canvas = document.createElement("canvas");
    canvas.className = "fill-canvas";
    canvas.style.cursor = "grab";
    api.stage.append(canvas);

    const COLS = 17;
    const ROWS = 19;
    const ITER = 8;
    const pts = [];
    let grabbing = -1;
    let grabDx = 0;
    let grabDy = 0;
    let pointer = { x: 0, y: 0 };
    let moved = 0;
    let lift = null;
    let layoutW = 0;
    let layoutH = 0;
    let restW = 0;
    let restH = 0;
    let spacing = 8;

    function idx(c, r) {
      return r * COLS + c;
    }
    function layout() {
      const box = canvas.getBoundingClientRect();
      const w = box.width;
      const h = box.height;
      if (w < 8 || h < 8) return;
      const changed = Math.abs(w - layoutW) > 0.5 || Math.abs(h - layoutH) > 0.5;
      layoutW = w;
      layoutH = h;
      const left = w * 0.16;
      const top = h * 0.16;
      restW = w * 0.68;
      restH = h * 0.66;
      spacing = restW / (COLS - 1);
      if (!pts.length) {
        for (let r = 0; r < ROWS; r++) {
          for (let c = 0; c < COLS; c++) {
            const x = left + (c / (COLS - 1)) * restW;
            const y = top + (r / (ROWS - 1)) * restH;
            pts.push({ x: x, y: y, z: 0, px: x, py: y, pz: 0, rx: x, ry: y });
          }
        }
        return;
      }
      if (!changed) return;
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const p = pts[idx(c, r)];
          const nx = left + (c / (COLS - 1)) * restW;
          const ny = top + (r / (ROWS - 1)) * restH;
          const dx = p.x - p.rx;
          const dy = p.y - p.ry;
          p.rx = nx;
          p.ry = ny;
          p.x = nx + dx;
          p.y = ny + dy;
          p.px = p.x - (p.x - p.px);
          p.py = p.y - (p.y - p.py);
        }
      }
    }
    function nearest(x, y) {
      let best = 0;
      let d = 1e9;
      for (let i = 0; i < pts.length; i++) {
        const pr = project(pts[i]);
        const dd = (pr.x - x) * (pr.x - x) + (pr.y - y) * (pr.y - y);
        if (dd < d) {
          d = dd;
          best = i;
        }
      }
      return best;
    }
    function project(p) {
      return { x: p.x + p.z * 0.12, y: p.y - p.z * 0.42 };
    }
    function startLift(i) {
      lift = { i: i, t: 0 };
      api.say("从这一点提起。");
    }

    canvas.addEventListener("pointerdown", function (e) {
      const p = D.local(canvas, e);
      canvas.setPointerCapture(e.pointerId);
      grabbing = nearest(p.x, p.y);
      const pr = project(pts[grabbing]);
      grabDx = pr.x - pts[grabbing].x;
      grabDy = pr.y - pts[grabbing].y;
      pointer.x = p.x;
      pointer.y = p.y;
      moved = 0;
      canvas.style.cursor = "grabbing";
      api.say("布被拉住了。");
    });
    canvas.addEventListener("pointermove", function (e) {
      if (grabbing < 0) return;
      const p = D.local(canvas, e);
      moved += Math.hypot(p.x - pointer.x, p.y - pointer.y);
      pointer.x = p.x;
      pointer.y = p.y;
    });
    function release(e) {
      if (grabbing < 0) return;
      const i = grabbing;
      grabbing = -1;
      canvas.style.cursor = "grab";
      try { canvas.releasePointerCapture(e.pointerId); } catch (err) {}
      if (moved < 7) startLift(i);
      else api.say("松手。褶还在往回走。");
    }
    canvas.addEventListener("pointerup", release);
    canvas.addEventListener("pointercancel", release);
    api.act("lift")?.addEventListener("click", function () {
      startLift(idx(COLS - 1, ROWS - 1));
      api.say("从一角提起。");
    });

    function constrain(a, b, restLen) {
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dz = b.z - a.z;
      const d = Math.hypot(dx, dy, dz) || 1e-6;
      const s = (d - restLen) / d * 0.52;
      a.x += dx * s;
      a.y += dy * s;
      a.z += dz * s;
      b.x -= dx * s;
      b.y -= dy * s;
      b.z -= dz * s;
    }
    function pinGrabbed() {
      if (grabbing < 0) return;
      const p = pts[grabbing];
      p.x = pointer.x - grabDx;
      p.y = pointer.y - grabDy;
      p.z = 0;
      p.px = p.x;
      p.py = p.y;
      p.pz = 0;
    }
    function step(dt) {
      if (!pts.length) return;
      if (D.reduced()) {
        for (const p of pts) {
          p.x = p.rx;
          p.y = p.ry;
          p.z = 0;
          p.px = p.x;
          p.py = p.y;
          p.pz = 0;
        }
        pinGrabbed();
        if (lift) lift = null;
        return;
      }
      if (lift) {
        lift.t += dt;
        if (lift.t > 1.15) lift = null;
      }
      const src = lift ? pts[lift.i] : null;
      const maxD = Math.hypot(restW, restH) || 1;
      const sub = Math.max(1, Math.ceil(dt / 0.008));
      const h = dt / sub;
      for (let s = 0; s < sub; s++) {
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i];
          if (i === grabbing) continue;
          let vx = p.x - p.px;
          let vy = p.y - p.py;
          let vz = p.z - p.pz;
          p.px = p.x;
          p.py = p.y;
          p.pz = p.z;
          let tx = p.rx;
          let ty = p.ry;
          let tz = 0;
          if (src && lift) {
            const dist = Math.hypot(p.rx - src.rx, p.ry - src.ry);
            const delay = (dist / maxD) * 0.28;
            const u = (lift.t - delay) / 0.72;
            if (u > 0 && u < 1) {
              const wave = Math.sin(u * Math.PI);
              const awayX = (p.rx - src.rx) / (dist || 1);
              const awayY = (p.ry - src.ry) / (dist || 1);
              tx += awayX * wave * 10;
              ty += awayY * wave * 6 - wave * 36;
              tz += wave * 46;
            }
          }
          vx += (tx - p.x) * 18 * h;
          vy += (ty - p.y) * 18 * h;
          vz += (tz - p.z) * 16 * h;
          vx *= 0.975;
          vy *= 0.975;
          vz *= 0.96;
          p.x += vx;
          p.y += vy;
          p.z += vz;
        }
        pinGrabbed();
        const restX = spacing;
        const restY = restH / (ROWS - 1);
        const restD = Math.hypot(restX, restY);
        for (let k = 0; k < ITER; k++) {
          for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS - 1; c++) constrain(pts[idx(c, r)], pts[idx(c + 1, r)], restX);
          }
          for (let r = 0; r < ROWS - 1; r++) {
            for (let c = 0; c < COLS; c++) constrain(pts[idx(c, r)], pts[idx(c, r + 1)], restY);
          }
          if (k % 2 === 0) {
            for (let r = 0; r < ROWS - 1; r++) {
              for (let c = 0; c < COLS - 1; c++) {
                constrain(pts[idx(c, r)], pts[idx(c + 1, r + 1)], restD);
                constrain(pts[idx(c + 1, r)], pts[idx(c, r + 1)], restD);
              }
            }
          }
          pinGrabbed();
        }
        for (let r = 0; r < ROWS - 1; r++) {
          for (let c = 0; c < COLS - 1; c++) {
            const a = pts[idx(c, r)];
            const b = pts[idx(c + 1, r)];
            const d = pts[idx(c, r + 1)];
            const ux = b.x - a.x, uy = b.y - a.y, uz = b.z - a.z;
            const vx = d.x - a.x, vy = d.y - a.y, vz_ = d.z - a.z;
            let nx = uy * vz_ - uz * vy;
            let ny = uz * vx - ux * vz_;
            let nz = ux * vy - uy * vx;
            const nl = Math.hypot(nx, ny, nz) || 1;
            nx /= nl; ny /= nl; nz /= nl;
            const vax = a.x - a.px, vay = a.y - a.py, vaz = a.z - a.pz;
            const vbx = b.x - b.px, vby = b.y - b.py, vbz = b.z - b.pz;
            const vdx = d.x - d.px, vdy = d.y - d.py, vdz = d.z - d.pz;
            const relx = (vax + vbx + vdx) / 3;
            const rely = (vay + vby + vdy) / 3;
            const relz = (vaz + vbz + vdz) / 3;
            const into = relx * nx + rely * ny + relz * nz;
            if (into <= 0) continue;
            const force = into * 0.55;
            const fx = nx * force, fy = ny * force, fz = nz * force;
            if (idx(c, r) !== grabbing) { a.x -= fx; a.y -= fy; a.z -= fz; }
            if (idx(c + 1, r) !== grabbing) { b.x -= fx; b.y -= fy; b.z -= fz; }
            if (idx(c, r + 1) !== grabbing) { d.x -= fx; d.y -= fy; d.z -= fz; }
          }
        }
        pinGrabbed();
      }
    }

    const light = (function () {
      const x = 0.32, y = -0.62, z = 0.72;
      const l = Math.hypot(x, y, z);
      return { x: x / l, y: y / l, z: z / l };
    })();

    function shade(a, b, c) {
      const ux = b.x - a.x, uy = b.y - a.y, uz = b.z - a.z;
      const vx = c.x - a.x, vy = c.y - a.y, vz = c.z - a.z;
      let nx = uy * vz - uz * vy;
      let ny = uz * vx - ux * vz;
      let nz = ux * vy - uy * vx;
      const l = Math.hypot(nx, ny, nz) || 1;
      nx /= l; ny /= l; nz /= l;
      if (nz < 0) { nx = -nx; ny = -ny; nz = -nz; }
      const diff = Math.max(0, nx * light.x + ny * light.y + nz * light.z);
      const he = Math.max(0, nz * 0.55 + diff * 0.45);
      const spec = Math.pow(he, 18);
      const paper = [0.95, 0.933, 0.902];
      const ink = [0.22, 0.18, 0.14];
      const gold = [0.86, 0.74, 0.52];
      const k = 0.42 + diff * 0.62;
      const r = paper[0] * k + gold[0] * spec * 0.35 + ink[0] * (1 - k) * 0.08;
      const g = paper[1] * k + gold[1] * spec * 0.28 + ink[1] * (1 - k) * 0.08;
      const bch = paper[2] * k + gold[2] * spec * 0.18 + ink[2] * (1 - k) * 0.08;
      return "rgb(" + Math.round(r * 255) + "," + Math.round(g * 255) + "," + Math.round(bch * 255) + ")";
    }
    function drawSeal(g) {
      const c0 = Math.floor((COLS - 1) / 2) - 1;
      const r0 = Math.floor((ROWS - 1) / 2) - 1;
      const a = project(pts[idx(c0, r0)]);
      const b = project(pts[idx(c0 + 2, r0)]);
      const c = project(pts[idx(c0, r0 + 2)]);
      const o = project(pts[idx(c0 + 1, r0 + 1)]);
      const e1x = (b.x - a.x) / 2, e1y = (b.y - a.y) / 2;
      const e2x = (c.x - a.x) / 2, e2y = (c.y - a.y) / 2;
      const rad = Math.max(16, Math.hypot(e1x + e2x, e1y + e2y) * 0.85);
      g.save();
      g.translate(o.x, o.y);
      g.transform(e1x / (spacing || 1), e1y / (spacing || 1), e2x / (restH / (ROWS - 1) || 1), e2y / (restH / (ROWS - 1) || 1), 0, 0);
      g.strokeStyle = "#e23b24";
      g.lineWidth = 1.6;
      g.beginPath();
      g.arc(0, 0, 18, 0, Math.PI * 2);
      g.stroke();
      g.beginPath();
      g.arc(0, 0, 15.2, 0, Math.PI * 2);
      g.stroke();
      g.fillStyle = "#e23b24";
      g.font = "600 18px 'Noto Serif SC', serif";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText("势", 0, 1);
      g.restore();
      return rad;
    }
    function draw() {
      const fit = D.fitCanvas(canvas);
      const g = fit.g;
      g.clearRect(0, 0, fit.w, fit.h);
      if (!pts.length) return;
      g.fillStyle = "rgba(0,0,0,0.28)";
      g.beginPath();
      for (let c = 0; c < COLS; c++) {
        const p = project(pts[idx(c, 0)]);
        const d = pts[idx(c, 0)];
        const x = p.x + 10 + d.z * 0.08;
        const y = p.y + 14 + Math.max(0, -d.z) * 0.12;
        if (c === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
      for (let c = COLS - 1; c >= 0; c--) {
        const p = project(pts[idx(c, ROWS - 1)]);
        const d = pts[idx(c, ROWS - 1)];
        g.lineTo(p.x + 10 + d.z * 0.08, p.y + 16 + Math.max(0, -d.z) * 0.12);
      }
      g.closePath();
      g.fill();
      for (let r = 0; r < ROWS - 1; r++) {
        for (let c = 0; c < COLS - 1; c++) {
          const a = pts[idx(c, r)];
          const b = pts[idx(c + 1, r)];
          const d0 = pts[idx(c, r + 1)];
          const e = pts[idx(c + 1, r + 1)];
          const pa = project(a), pb = project(b), pd = project(d0), pe = project(e);
          g.fillStyle = shade(a, b, d0);
          g.beginPath();
          g.moveTo(pa.x, pa.y);
          g.lineTo(pb.x, pb.y);
          g.lineTo(pe.x, pe.y);
          g.lineTo(pd.x, pd.y);
          g.closePath();
          g.fill();
        }
      }
      g.strokeStyle = "rgba(28,23,18,0.07)";
      g.lineWidth = 0.7;
      for (let r = 0; r < ROWS; r += 2) {
        g.beginPath();
        for (let c = 0; c < COLS; c++) {
          const p = project(pts[idx(c, r)]);
          if (c === 0) g.moveTo(p.x, p.y);
          else g.lineTo(p.x, p.y);
        }
        g.stroke();
      }
      drawSeal(g);
    }

    layout();
    new ResizeObserver(layout).observe(api.stage);
    D.bindLoop(api.stage, function (dt) {
      if (!pts.length) layout();
      step(dt);
      draw();
    });
  };

})();
