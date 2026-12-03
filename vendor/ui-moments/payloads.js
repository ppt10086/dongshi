/* Generated from gallery/originals HTML, using the same section/block split as tools/build-original-cards.mjs.
 * HTML, CSS, and init bodies are the author originals. They were not rewritten.
 * Copyright (c) 2026 guanmo-ai. MIT license: see LICENSE in this directory.
 */
(function (global) {
  const { rubberBand, springValue, vibrateOnTouch, bindDrag } = global.UiMomentsInteraction;
  global.UiMomentsPayloads = {
  "magnet-grid": {
    page: "visual.html",
    style: "\n    \n\n    /* standalone:theme */\n    /* Monochrome tokens. Only the Color set adds hues of its own. */\n    .original-root {\n      color-scheme: light;\n      --page: #fafafa;\n      --surface: #f2f2f3;\n      --raised: #fff;\n      --ink: #18181b;\n      --muted: #6b6b72;\n      --rail: rgb(24 24 27 / .11);\n      --line: rgb(24 24 27 / .09);\n      --accent: #18181b;\n      --on-accent: #fafafa;\n      --accent-soft: rgb(24 24 27 / .07);\n      --danger: var(--ink);\n      --danger-soft: rgb(24 24 27 / .1);\n      --shadow: 0 1px 2px rgb(0 0 0 / .1), 0 6px 18px rgb(0 0 0 / .07);\n      --spring: cubic-bezier(.3, 1.45, .5, 1);\n      --ease: cubic-bezier(.16, 1, .3, 1);\n      --font: Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", system-ui, sans-serif;\n    }\n\n    .original-root[data-theme=\"dark\"] {\n      color-scheme: dark;\n      --page: #0b0b0c;\n      --surface: #161618;\n      --raised: #232326;\n      --ink: #fafafa;\n      --muted: #9a9aa1;\n      --rail: rgb(250 250 250 / .13);\n      --line: rgb(250 250 250 / .09);\n      --accent: #fafafa;\n      --on-accent: #0b0b0c;\n      --accent-soft: rgb(250 250 250 / .09);\n      --danger-soft: rgb(250 250 250 / .12);\n      --shadow: 0 1px 2px rgb(0 0 0 / .5), 0 8px 24px rgb(0 0 0 / .35);\n    }\n    /* /standalone:theme */\n\n    *, *::before, *::after { box-sizing: border-box; }\n    [hidden] { display: none !important; }\n\n\n    button, input, output { font: inherit; color: inherit; }\n    button { cursor: pointer; -webkit-tap-highlight-color: transparent; }\n    a { color: inherit; text-underline-offset: .25em; }\n    :focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }\n    .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n\n\n    /* standalone:stage */\n    .sample { min-width: 0; }\n    .stage {\n      position: relative;\n      display: grid;\n      grid-template: minmax(0, 1fr) / minmax(0, 1fr);\n      place-items: center;\n      height: 220px;\n      border-radius: 22px;\n      background: var(--surface);\n      container-type: size;\n      overflow: hidden;\n    }\n\n\n\n    /* /standalone:stage */\n\n\n    /* standalone:widget */\n    /* Controls scale with the card; pointer maths always uses real geometry. */\n    .widget { display: grid; place-items: center; transition: scale .3s var(--ease); }\n    @container (max-height: 160px) { .widget { scale: .82; } }\n    @container (max-width: 215px) { .widget { scale: .8; } }\n    @container (max-height: 128px) { .widget { scale: .7; } }\n    @container (max-width: 180px) { .widget { scale: .66; } }\n    @container (min-height: 300px) and (min-width: 440px) { .widget { scale: 1.35; } }\n    /* /standalone:widget */\n\n\n\n\n\n\n    .original-root { --glow: var(--page); }\n    /* standalone:pad */\n    .pad { position: relative; width: 210px; height: 140px; border-radius: 18px; touch-action: pan-y; }\n    .pad:focus-visible { outline-offset: 2px; }\n    /* /standalone:pad */\n\n    /* standalone:magnet-grid-style */\n    /* Magnet Grid */\n    .magnet { display: grid; grid-template-columns: repeat(8, 1fr); place-items: center; padding: 14px; cursor: crosshair; }\n    .magnet i { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); opacity: calc(.28 + var(--p, 0) * .72); transform: translate(var(--x, 0), var(--y, 0)) scale(calc(1 + var(--p, 0) * 1.5)); transition: transform .45s var(--spring), opacity .3s; }\n    /* /standalone:magnet-grid-style */\n\n    \n\n    [data-embedded] body, [data-embedded] html { background: var(--surface); }\n    [data-embedded] .page, [data-embedded] .sample { width: 100%; max-width: none; padding: 0; }\n    [data-embedded] .intro, [data-embedded] .masthead, [data-embedded] .credit, [data-embedded] .caption, [data-embedded] .tide-hint { display: none; }\n    [data-embedded] .stage { height: 100%; border-radius: 0; }\n\n\n    @media (max-width: 520px) {\n      .page { padding: 0 18px; }\n      .samples { grid-template-columns: 1fr; }\n      .stage { height: 190px; }\n    }\n    /* standalone:reduced-motion */\n    @media (prefers-reduced-motion: reduce) {\n      *, *::before, *::after { transition-duration: 0s !important; transition-delay: 0s !important; }\n    }\n    /* /standalone:reduced-motion */\n    [data-gallery-active=\"false\"] * { transition-duration: 0s !important; transition-delay: 0s !important; }\n  \n      .original-root { height: 100%; background: var(--surface); color: var(--ink); font: 400 14px/1.6 var(--font); -webkit-font-smoothing: antialiased; }\n      .original-root .sample { height: 100%; width: 100%; }\n",
    html: "<section class=\"sample\" id=\"magnet-grid\" aria-labelledby=\"magnet-title\"> <div class=\"stage\"><div class=\"widget\"><div class=\"pad magnet\" tabindex=\"0\" role=\"img\" aria-label=\"Magnet grid: move the pointer or use the arrow keys and the dots gather toward it\"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div></div> <div class=\"caption\"><h2 id=\"magnet-title\">Magnet Grid</h2><p>Move the pointer</p></div> </section>",
    init({ root, reducedMotion, motionEnabled, $, $$, clamp, document, sourceUrl }) {


    /* standalone:magnet-grid-script */
    /* ---------- Magnet Grid ---------- */
      const pad = $('.magnet');
      const dots = pad.children.length ? Array.from(pad.children) : Array.from({ length: 40 }, () => pad.appendChild(document.createElement('i')));
      let cursor, centers, width, height, frame = 0, point;
      function attract(x, y) {
        if (pad.offsetWidth !== width || pad.offsetHeight !== height) {
          width = pad.offsetWidth;
          height = pad.offsetHeight;
          centers = dots.map(dot => [dot.offsetLeft + dot.offsetWidth / 2, dot.offsetTop + dot.offsetHeight / 2]);
        }
        dots.forEach((dot, index) => {
          const [cx, cy] = centers[index];
          const dx = x - cx, dy = y - cy;
          const distance = Math.hypot(dx, dy);
          const pull = Math.max(0, 1 - distance / 80);
          dot.style.setProperty('--x', (dx / (distance || 1)) * pull * 11 + 'px');
          dot.style.setProperty('--y', (dy / (distance || 1)) * pull * 11 + 'px');
          dot.style.setProperty('--p', pull.toFixed(3));
        });
      }
      function release() {
        cancelAnimationFrame(frame);
        frame = 0;
        cursor = null;
        for (const dot of dots) {
          dot.style.setProperty('--x', '0px');
          dot.style.setProperty('--y', '0px');
          dot.style.setProperty('--p', 0);
        }
      }
      function follow(event) {
        const box = pad.getBoundingClientRect();
        const scale = box.width / pad.offsetWidth || 1;
        cursor = { x: (event.clientX - box.left) / scale, y: (event.clientY - box.top) / scale };
        attract(cursor.x, cursor.y);
      }
      pad.addEventListener('pointermove', event => {
        point = event;
        if (!frame) frame = requestAnimationFrame(() => { frame = 0; follow(point); });
      }, {passive: true});
      pad.addEventListener('pointerdown', event => { if (event.isPrimary && event.button === 0) follow(event); });
      pad.addEventListener('pointerleave', release);
      pad.addEventListener('blur', release);
      pad.addEventListener('keydown', event => {
        const move = { ArrowLeft: [-14, 0], ArrowRight: [14, 0], ArrowUp: [0, -14], ArrowDown: [0, 14] }[event.key];
        if (!move) return;
        event.preventDefault();
        cursor ??= { x: pad.offsetWidth / 2, y: pad.offsetHeight / 2 };
        cursor.x = clamp(cursor.x + move[0], 0, pad.offsetWidth);
        cursor.y = clamp(cursor.y + move[1], 0, pad.offsetHeight);
        attract(cursor.x, cursor.y);
      });

    },
  },
  "ink-switch": {
    page: "index.html",
    style: "\n    \n\n    /* standalone:theme */\n    /* Monochrome tokens. Only the Color set adds hues of its own. */\n    .original-root {\n      color-scheme: light;\n      --page: #fafafa;\n      --surface: #f2f2f3;\n      --raised: #fff;\n      --ink: #18181b;\n      --muted: #6b6b72;\n      --rail: rgb(24 24 27 / .11);\n      --line: rgb(24 24 27 / .09);\n      --accent: #18181b;\n      --on-accent: #fafafa;\n      --accent-soft: rgb(24 24 27 / .07);\n      --danger: var(--ink);\n      --danger-soft: rgb(24 24 27 / .1);\n      --shadow: 0 1px 2px rgb(0 0 0 / .1), 0 6px 18px rgb(0 0 0 / .07);\n      --spring: cubic-bezier(.3, 1.45, .5, 1);\n      --ease: cubic-bezier(.16, 1, .3, 1);\n      --font: Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", system-ui, sans-serif;\n    }\n\n    .original-root[data-theme=\"dark\"] {\n      color-scheme: dark;\n      --page: #0b0b0c;\n      --surface: #161618;\n      --raised: #232326;\n      --ink: #fafafa;\n      --muted: #9a9aa1;\n      --rail: rgb(250 250 250 / .13);\n      --line: rgb(250 250 250 / .09);\n      --accent: #fafafa;\n      --on-accent: #0b0b0c;\n      --accent-soft: rgb(250 250 250 / .09);\n      --danger-soft: rgb(250 250 250 / .12);\n      --shadow: 0 1px 2px rgb(0 0 0 / .5), 0 8px 24px rgb(0 0 0 / .35);\n    }\n    /* /standalone:theme */\n\n    *, *::before, *::after { box-sizing: border-box; }\n    [hidden] { display: none !important; }\n\n\n    button, input, output { font: inherit; color: inherit; }\n    button { cursor: pointer; -webkit-tap-highlight-color: transparent; }\n    a { color: inherit; text-underline-offset: .25em; }\n    :focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }\n    .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n\n\n    /* standalone:stage */\n    .sample { min-width: 0; }\n    .stage {\n      position: relative;\n      display: grid;\n      grid-template: minmax(0, 1fr) / minmax(0, 1fr);\n      place-items: center;\n      height: 220px;\n      border-radius: 22px;\n      background: var(--surface);\n      container-type: size;\n      overflow: hidden;\n    }\n\n\n\n    /* /standalone:stage */\n\n\n    /* standalone:widget */\n    /* Controls scale with the card; pointer maths always uses real geometry. */\n    .widget { display: grid; place-items: center; transition: scale .3s var(--ease); }\n    @container (max-height: 160px) { .widget { scale: .82; } }\n    @container (max-width: 215px) { .widget { scale: .8; } }\n    @container (max-height: 128px) { .widget { scale: .7; } }\n    @container (max-width: 180px) { .widget { scale: .66; } }\n    @container (min-height: 300px) and (min-width: 440px) { .widget { scale: 1.35; } }\n    /* /standalone:widget */\n\n\n\n\n\n\n    /* standalone:ink-switch-style */\n    .ink {\n      position: relative;\n      width: 84px;\n      height: 46px;\n      padding: 0;\n      border: 0;\n      border-radius: 23px;\n      background: var(--rail);\n      overflow: hidden;\n      isolation: isolate;\n    }\n    .ink-fill { position: absolute; inset: 0; background: var(--accent); clip-path: circle(0 at 23px 50%); }\n    .ink[aria-checked=\"true\"] .ink-fill { clip-path: circle(80px at 61px 50%); }\n    .ink-knob {\n      position: absolute;\n      top: 5px;\n      left: 5px;\n      width: 36px;\n      height: 36px;\n      border-radius: 18px;\n      background: var(--raised);\n      box-shadow: var(--shadow);\n      transition: translate .52s var(--spring);\n    }\n    .ink-knob::after {\n      position: absolute;\n      inset: 12px;\n      content: '';\n      border-radius: 50% 50% 50% 50% / 58% 58% 42% 42%;\n      background: var(--accent);\n      transition: scale .42s var(--spring) .26s;\n    }\n    .ink[aria-checked=\"true\"] .ink-knob { translate: 38px 0; }\n    .ink[aria-checked=\"true\"] .ink-knob::after { scale: 0; transition-delay: 0s; transition-duration: .22s; }\n    .ink-splash i { position: absolute; top: 50%; left: 23px; width: 5px; height: 5px; margin: -2.5px; border-radius: 50%; background: var(--accent); opacity: 0; pointer-events: none; }\n    .ink:hover .ink-knob { box-shadow: var(--shadow), 0 0 0 4px var(--accent-soft); }\n    /* /standalone:ink-switch-style */\n\n    \n\n    [data-embedded] body, [data-embedded] html { background: var(--surface); }\n    [data-embedded] .page, [data-embedded] .sample { width: 100%; max-width: none; padding: 0; }\n    [data-embedded] .intro, [data-embedded] .masthead, [data-embedded] .credit, [data-embedded] .caption, [data-embedded] .tide-hint { display: none; }\n    [data-embedded] .stage { height: 100%; border-radius: 0; }\n\n\n    @media (max-width: 520px) {\n      .page { padding: 0 18px; }\n      .samples { grid-template-columns: 1fr; }\n      .stage { height: 190px; }\n    }\n    /* standalone:reduced-motion */\n    @media (prefers-reduced-motion: reduce) {\n      *, *::before, *::after { transition-duration: 0s !important; transition-delay: 0s !important; }\n    }\n    /* /standalone:reduced-motion */\n    [data-gallery-active=\"false\"] * { transition-duration: 0s !important; transition-delay: 0s !important; }\n  \n      .original-root { height: 100%; background: var(--surface); color: var(--ink); font: 400 14px/1.6 var(--font); -webkit-font-smoothing: antialiased; }\n      .original-root .sample { height: 100%; width: 100%; }\n",
    html: "<section class=\"sample\" id=\"ink-switch\" aria-labelledby=\"ink-title\"> <div class=\"stage\"> <div class=\"widget\"> <button class=\"ink\" type=\"button\" role=\"switch\" aria-checked=\"false\" aria-label=\"Ink Switch\"> <span class=\"ink-fill\" aria-hidden=\"true\"></span> <span class=\"ink-splash\" aria-hidden=\"true\"><i></i><i></i><i></i></span> <span class=\"ink-knob\" aria-hidden=\"true\"></span> </button> </div> </div> <div class=\"caption\"><h2 id=\"ink-title\">Ink Switch</h2><p>Tap to toggle</p></div> </section>",
    init({ root, reducedMotion, motionEnabled, $, $$, clamp, document, sourceUrl }) {


    /* standalone:ink-switch-script */
      const ink = $('.ink');
      const fill = $('.ink-fill', ink);
      const knob = $('.ink-knob', ink);
      const splash = $$('.ink-splash i', ink);
      let motions = [];

      function cancelMotions() {
        motions.forEach(motion => motion.cancel());
        motions = [];
      }
      reducedMotion.addEventListener('change', cancelMotions);

      ink.addEventListener('click', () => {
        const on = ink.getAttribute('aria-checked') !== 'true';
        ink.setAttribute('aria-checked', String(on));
        ink.dispatchEvent(new Event('change', { bubbles: true }));
        cancelMotions();
        if (!motionEnabled()) return;
        const easing = 'cubic-bezier(.2,.75,.25,1)';
        motions.push(knob.animate([
          { scale: '1 1' },
          { scale: '1.3 .84', offset: .32 },
          { scale: '.94 1.06', offset: .68 },
          { scale: '1 1' },
        ], { duration: 520, easing: 'cubic-bezier(.3,.7,.4,1)' }));
        if (on) {
          motions.push(fill.animate([
            { clipPath: 'circle(0px at 23px 50%)' },
            { clipPath: 'circle(14px at 23px 50%)', offset: .18 },
            { clipPath: 'circle(80px at 23px 50%)' },
          ], { duration: 640, easing }));
          splash.forEach((drop, index) => {
            const angle = (-60 + index * 60) * Math.PI / 180;
            const x = Math.cos(angle) * (22 + index * 4), y = Math.sin(angle) * 14;
            motions.push(drop.animate([
              { opacity: 1, transform: 'translate(0, 0) scale(1)' },
              { opacity: 1, transform: `translate(${x}px, ${y}px) scale(.9)`, offset: .55 },
              { opacity: 0, transform: `translate(${x * 1.25}px, ${y * 1.25}px) scale(0)` },
            ], { duration: 460, delay: 40 + index * 30, easing: 'cubic-bezier(.2,.8,.3,1)' }));
          });
        } else {
          motions.push(fill.animate([
            { clipPath: 'circle(80px at 61px 50%)' },
            { clipPath: 'circle(18px at 61px 50%)', offset: .7 },
            { clipPath: 'circle(0px at 61px 50%)' },
          ], { duration: 460, easing: 'cubic-bezier(.5,0,.3,1)' }));
        }
      });

    },
  },
  "detent-dial": {
    page: "index.html",
    style: "\n    \n\n    /* standalone:theme */\n    /* Monochrome tokens. Only the Color set adds hues of its own. */\n    .original-root {\n      color-scheme: light;\n      --page: #fafafa;\n      --surface: #f2f2f3;\n      --raised: #fff;\n      --ink: #18181b;\n      --muted: #6b6b72;\n      --rail: rgb(24 24 27 / .11);\n      --line: rgb(24 24 27 / .09);\n      --accent: #18181b;\n      --on-accent: #fafafa;\n      --accent-soft: rgb(24 24 27 / .07);\n      --danger: var(--ink);\n      --danger-soft: rgb(24 24 27 / .1);\n      --shadow: 0 1px 2px rgb(0 0 0 / .1), 0 6px 18px rgb(0 0 0 / .07);\n      --spring: cubic-bezier(.3, 1.45, .5, 1);\n      --ease: cubic-bezier(.16, 1, .3, 1);\n      --font: Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", system-ui, sans-serif;\n    }\n\n    .original-root[data-theme=\"dark\"] {\n      color-scheme: dark;\n      --page: #0b0b0c;\n      --surface: #161618;\n      --raised: #232326;\n      --ink: #fafafa;\n      --muted: #9a9aa1;\n      --rail: rgb(250 250 250 / .13);\n      --line: rgb(250 250 250 / .09);\n      --accent: #fafafa;\n      --on-accent: #0b0b0c;\n      --accent-soft: rgb(250 250 250 / .09);\n      --danger-soft: rgb(250 250 250 / .12);\n      --shadow: 0 1px 2px rgb(0 0 0 / .5), 0 8px 24px rgb(0 0 0 / .35);\n    }\n    /* /standalone:theme */\n\n    *, *::before, *::after { box-sizing: border-box; }\n    [hidden] { display: none !important; }\n\n\n    button, input, output { font: inherit; color: inherit; }\n    button { cursor: pointer; -webkit-tap-highlight-color: transparent; }\n    a { color: inherit; text-underline-offset: .25em; }\n    :focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }\n    .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n\n\n    /* standalone:stage */\n    .sample { min-width: 0; }\n    .stage {\n      position: relative;\n      display: grid;\n      grid-template: minmax(0, 1fr) / minmax(0, 1fr);\n      place-items: center;\n      height: 220px;\n      border-radius: 22px;\n      background: var(--surface);\n      container-type: size;\n      overflow: hidden;\n    }\n\n\n\n    /* /standalone:stage */\n\n\n    /* standalone:widget */\n    /* Controls scale with the card; pointer maths always uses real geometry. */\n    .widget { display: grid; place-items: center; transition: scale .3s var(--ease); }\n    @container (max-height: 160px) { .widget { scale: .82; } }\n    @container (max-width: 215px) { .widget { scale: .8; } }\n    @container (max-height: 128px) { .widget { scale: .7; } }\n    @container (max-width: 180px) { .widget { scale: .66; } }\n    @container (min-height: 300px) and (min-width: 440px) { .widget { scale: 1.35; } }\n    /* /standalone:widget */\n\n\n\n\n\n\n    /* standalone:detent-dial-style */\n    .dial { position: relative; width: 140px; height: 140px; }\n    .dial-ticks i {\n      position: absolute;\n      left: 50%;\n      top: 50%;\n      width: 3px;\n      height: 8px;\n      margin: -4px -1.5px;\n      border-radius: 2px;\n      background: var(--rail);\n      transform: rotate(var(--a)) translateY(-63px);\n      transition: background .25s, height .3s var(--spring), margin .3s var(--spring);\n    }\n    .dial-ticks i[data-on] { background: var(--accent); height: 12px; margin-top: -6px; }\n    .dial-knob {\n      position: absolute;\n      inset: 26px;\n      border-radius: 50%;\n      background: radial-gradient(circle at 50% 30%, color-mix(in srgb, var(--raised) 100%, #fff 6%), var(--raised) 70%);\n      box-shadow: var(--shadow), inset 0 0 0 1px var(--line);\n      rotate: var(--turn, 0deg);\n      transition: scale 130ms var(--return-ease);\n      touch-action: pan-y;\n      cursor: grab;\n    }\n    .dial-knob:focus-visible { outline-offset: 6px; outline-color: var(--accent); }\n    .dial[data-dragging] .dial-knob { scale: .96; transition: scale var(--press-duration) var(--press-ease); cursor: grabbing; }\n    .dial-notch { position: absolute; top: 7px; left: 50%; width: 4px; height: 14px; margin-left: -2px; border-radius: 2px; background: var(--accent); }\n    .dial-value {\n      position: absolute;\n      inset: 0;\n      display: grid;\n      place-items: center;\n      pointer-events: none;\n      font-size: 22px;\n      font-weight: 650;\n      font-variant-numeric: tabular-nums;\n      letter-spacing: -.03em;\n    }\n    /* /standalone:detent-dial-style */\n\n    \n\n    [data-embedded] body, [data-embedded] html { background: var(--surface); }\n    [data-embedded] .page, [data-embedded] .sample { width: 100%; max-width: none; padding: 0; }\n    [data-embedded] .intro, [data-embedded] .masthead, [data-embedded] .credit, [data-embedded] .caption, [data-embedded] .tide-hint { display: none; }\n    [data-embedded] .stage { height: 100%; border-radius: 0; }\n\n\n    @media (max-width: 520px) {\n      .page { padding: 0 18px; }\n      .samples { grid-template-columns: 1fr; }\n      .stage { height: 190px; }\n    }\n    /* standalone:reduced-motion */\n    @media (prefers-reduced-motion: reduce) {\n      *, *::before, *::after { transition-duration: 0s !important; transition-delay: 0s !important; }\n    }\n    /* /standalone:reduced-motion */\n    [data-gallery-active=\"false\"] * { transition-duration: 0s !important; transition-delay: 0s !important; }\n  \n      .original-root { height: 100%; background: var(--surface); color: var(--ink); font: 400 14px/1.6 var(--font); -webkit-font-smoothing: antialiased; }\n      .original-root .sample { height: 100%; width: 100%; }\n",
    html: "<section class=\"sample\" id=\"detent-dial\" aria-labelledby=\"dial-title\"> <div class=\"stage\"> <div class=\"widget\"> <div class=\"dial\" style=\"--turn:-27deg\"> <div class=\"dial-ticks\" aria-hidden=\"true\"><i style=\"--a:-135deg\" data-on></i><i style=\"--a:-108deg\" data-on></i><i style=\"--a:-81deg\" data-on></i><i style=\"--a:-54deg\" data-on></i><i style=\"--a:-27deg\" data-on></i><i style=\"--a:0deg\"></i><i style=\"--a:27deg\"></i><i style=\"--a:54deg\"></i><i style=\"--a:81deg\"></i><i style=\"--a:108deg\"></i><i style=\"--a:135deg\"></i></div> <div class=\"dial-knob\" role=\"slider\" tabindex=\"0\" aria-labelledby=\"dial-title\" aria-valuemin=\"0\" aria-valuemax=\"10\" aria-valuenow=\"4\"><span class=\"dial-notch\" aria-hidden=\"true\"></span></div> <output class=\"dial-value\" aria-hidden=\"true\">4</output> </div> </div> </div> <div class=\"caption\"><h2 id=\"dial-title\">Detent Dial</h2><p>Drag to turn</p></div> </section>",
    init({ root, reducedMotion, motionEnabled, $, $$, clamp, document, sourceUrl }) {


    /* standalone:ink-switch-script */
      const dial = $('.dial');
      const knob = $('.dial-knob', dial);
      const output = $('.dial-value', dial);
      const ticks = $('.dial-ticks', dial);
      const min = 0, max = 10, sweep = 135, step = sweep * 2 / max;
      const angleOf = value => -sweep + value * step;
      const normalize = value => clamp(Math.round(value), min, max);
      const initialValue = Number(knob.getAttribute('aria-valuenow'));
      let value = Number.isFinite(initialValue) ? normalize(initialValue) : min;
      let dragAngle, offset, pop;

      if (!ticks.children.length) ticks.append(...Array.from({ length: max + 1 }, (_, index) => {
        const tick = document.createElement('i');
        tick.style.setProperty('--a', angleOf(index) + 'deg');
        return tick;
      }));
      const tickList = Array.from(ticks.children);
      reducedMotion.addEventListener('change', () => {
        pop?.cancel();
        tickList.forEach(tick => tick.getAnimations().forEach(animation => animation.cancel()));
      });

      const position = springValue([angleOf(value)], ([turn]) => {
        dial.style.setProperty('--turn', turn + 'deg');
      }, motionEnabled);

      function renderValue() {
        output.value = String(value);
        knob.setAttribute('aria-valuenow', value);
        tickList.forEach((tick, index) => tick.toggleAttribute('data-on', index <= value));
      }

      function setValue(next, pointerTurn) {
        const previous = value;
        value = normalize(next);
        const detent = angleOf(value);
        const turn = pointerTurn !== undefined && motionEnabled() ? detent + (pointerTurn - detent) * .32 : detent;
        if (pointerTurn === undefined) position.to([turn]);
        else position.set([turn]);
        if (previous === value) return;
        renderValue();
        pop?.cancel();
        if (motionEnabled()) {
          pop = output.animate([
            { transform: `translateY(${value > previous ? 7 : -7}px)`, opacity: .2 },
            { transform: 'none', opacity: 1 },
          ], { duration: 260, easing: 'cubic-bezier(.2,.9,.3,1.2)' });
          tickList[value].animate([{ scale: '1 1.6' }, { scale: '1 1' }], { duration: 300, easing: 'ease-out' });
        }
        knob.dispatchEvent(new Event('change', { bubbles: true }));
      }

      function pointerAngle(event) {
        const box = dial.getBoundingClientRect();
        const dx = event.clientX - (box.left + box.width / 2);
        const dy = event.clientY - (box.top + box.height / 2);
        if (Math.hypot(dx, dy) < box.width * .07) return dragAngle;
        const angle = Math.atan2(dx, -dy) * 180 / Math.PI;
        // Crossing the gap at the bottom keeps the current side.
        return Math.abs(angle) > sweep ? (dragAngle < 0 ? -sweep : sweep) : angle;
      }

      bindDrag(knob, {
        horizontal: true,
        start(event) {
          position.stop();
          dragAngle = position.value[0];
          offset = position.value[0] - pointerAngle(event);
          dial.dataset.dragging = '';
        },
        move(event) {
          const angle = pointerAngle(event);
          dragAngle = angle;
          const turn = rubberBand(angle + offset, -sweep, sweep, 22);
          setValue((turn + sweep) / step, turn);
        },
        end() {
          delete dial.dataset.dragging;
          position.to([angleOf(value)]);
        },
      });
      knob.addEventListener('keydown', event => {
        const delta = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 2, PageDown: -2 }[event.key];
        let next = delta === undefined ? null : value + delta;
        if (event.key === 'Home') next = min;
        if (event.key === 'End') next = max;
        if (next === null) return;
        event.preventDefault();
        setValue(next);
      });
      position.set(position.value);
      renderValue();

    },
  },
  "tide-progress": {
    page: "index.html",
    style: "\n    \n\n    /* standalone:theme */\n    /* Monochrome tokens. Only the Color set adds hues of its own. */\n    .original-root {\n      color-scheme: light;\n      --page: #fafafa;\n      --surface: #f2f2f3;\n      --raised: #fff;\n      --ink: #18181b;\n      --muted: #6b6b72;\n      --rail: rgb(24 24 27 / .11);\n      --line: rgb(24 24 27 / .09);\n      --accent: #18181b;\n      --on-accent: #fafafa;\n      --accent-soft: rgb(24 24 27 / .07);\n      --danger: var(--ink);\n      --danger-soft: rgb(24 24 27 / .1);\n      --shadow: 0 1px 2px rgb(0 0 0 / .1), 0 6px 18px rgb(0 0 0 / .07);\n      --spring: cubic-bezier(.3, 1.45, .5, 1);\n      --ease: cubic-bezier(.16, 1, .3, 1);\n      --font: Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", system-ui, sans-serif;\n    }\n\n    .original-root[data-theme=\"dark\"] {\n      color-scheme: dark;\n      --page: #0b0b0c;\n      --surface: #161618;\n      --raised: #232326;\n      --ink: #fafafa;\n      --muted: #9a9aa1;\n      --rail: rgb(250 250 250 / .13);\n      --line: rgb(250 250 250 / .09);\n      --accent: #fafafa;\n      --on-accent: #0b0b0c;\n      --accent-soft: rgb(250 250 250 / .09);\n      --danger-soft: rgb(250 250 250 / .12);\n      --shadow: 0 1px 2px rgb(0 0 0 / .5), 0 8px 24px rgb(0 0 0 / .35);\n    }\n    /* /standalone:theme */\n\n    *, *::before, *::after { box-sizing: border-box; }\n    [hidden] { display: none !important; }\n\n\n    button, input, output { font: inherit; color: inherit; }\n    button { cursor: pointer; -webkit-tap-highlight-color: transparent; }\n    a { color: inherit; text-underline-offset: .25em; }\n    :focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }\n    .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n\n\n    /* standalone:stage */\n    .sample { min-width: 0; }\n    .stage {\n      position: relative;\n      display: grid;\n      grid-template: minmax(0, 1fr) / minmax(0, 1fr);\n      place-items: center;\n      height: 220px;\n      border-radius: 22px;\n      background: var(--surface);\n      container-type: size;\n      overflow: hidden;\n    }\n\n\n\n    /* /standalone:stage */\n\n\n    /* standalone:widget */\n    /* Controls scale with the card; pointer maths always uses real geometry. */\n    .widget { display: grid; place-items: center; transition: scale .3s var(--ease); }\n    @container (max-height: 160px) { .widget { scale: .82; } }\n    @container (max-width: 215px) { .widget { scale: .8; } }\n    @container (max-height: 128px) { .widget { scale: .7; } }\n    @container (max-width: 180px) { .widget { scale: .66; } }\n    @container (min-height: 300px) and (min-width: 440px) { .widget { scale: 1.35; } }\n    /* /standalone:widget */\n\n\n\n\n\n\n    /* Tide Progress */\n    .tide {\n      position: relative;\n      width: 116px;\n      height: 116px;\n      padding: 0;\n      border: 1px solid var(--line);\n      border-radius: 50%;\n      background: var(--raised);\n      box-shadow: var(--shadow);\n      overflow: hidden;\n      transition: scale .35s var(--spring);\n    }\n    .tide:active { scale: .96; transition-duration: .12s; }\n    .tide canvas { display: block; width: 100%; height: 100%; }\n    .tide-hint { margin-top: 10px; font-size: 12px; color: var(--muted); text-align: center; }\n\n    \n\n    [data-embedded] body, [data-embedded] html { background: var(--surface); }\n    [data-embedded] .page, [data-embedded] .sample { width: 100%; max-width: none; padding: 0; }\n    [data-embedded] .intro, [data-embedded] .masthead, [data-embedded] .credit, [data-embedded] .caption, [data-embedded] .tide-hint { display: none; }\n    [data-embedded] .stage { height: 100%; border-radius: 0; }\n\n\n    @media (max-width: 520px) {\n      .page { padding: 0 18px; }\n      .samples { grid-template-columns: 1fr; }\n      .stage { height: 190px; }\n    }\n    /* standalone:reduced-motion */\n    @media (prefers-reduced-motion: reduce) {\n      *, *::before, *::after { transition-duration: 0s !important; transition-delay: 0s !important; }\n    }\n    /* /standalone:reduced-motion */\n    [data-gallery-active=\"false\"] * { transition-duration: 0s !important; transition-delay: 0s !important; }\n  \n      .original-root { height: 100%; background: var(--surface); color: var(--ink); font: 400 14px/1.6 var(--font); -webkit-font-smoothing: antialiased; }\n      .original-root .sample { height: 100%; width: 100%; }\n",
    html: "<section class=\"sample\" id=\"tide-progress\" aria-labelledby=\"tide-title\"> <div class=\"stage\"> <div class=\"widget\"> <button class=\"tide\" type=\"button\" aria-label=\"Tide Progress 40%\" aria-describedby=\"tide-hint\"><canvas aria-hidden=\"true\"></canvas></button> <p class=\"tide-hint\" id=\"tide-hint\">Tap to add 25%. Tap again when full to empty.</p> </div> </div> <div class=\"caption\"><h2 id=\"tide-title\">Tide Progress</h2><p>Tap to fill</p></div> </section>",
    init({ root, reducedMotion, motionEnabled, $, $$, clamp, document, sourceUrl }) {


    /* standalone:ink-switch-script */
      const button = $('.tide');
      const canvas = $('canvas', button);
      const context = canvas.getContext('2d');
      let target = .4, level = .4, velocity = 0, slosh = .02, phase = 0;
      let colors, frame = 0, last = 0, size = 0, ratio = 1;

      function readColors() {
        const style = getComputedStyle(root);
        colors = Object.fromEntries(['accent', 'on-accent', 'ink', 'accent-soft'].map(name => [name, style.getPropertyValue('--' + name).trim()]));
      }

      function resize() {
        ratio = Math.min(devicePixelRatio || 1, 2);
        size = button.clientWidth;
        canvas.width = Math.round(size * ratio);
        canvas.height = Math.round(size * ratio);
        draw();
      }

      function surface(offset, amplitude, tilt) {
        const base = size * (1 - level);
        context.beginPath();
        context.moveTo(0, size);
        for (let x = 0; x <= size; x += 2) {
          const t = x / size;
          context.lineTo(x, base + Math.sin(t * Math.PI * 2.2 + phase + offset) * amplitude * size + (t - .5) * tilt * size);
        }
        context.lineTo(size, size);
        context.closePath();
      }

      function label(color) {
        context.fillStyle = color;
        context.font = `650 ${Math.round(size * .2)}px Geist, system-ui, sans-serif`;
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(Math.round(level * 100) + '%', size / 2, size / 2 + 1);
      }

      function draw() {
        if (!size || !colors) return;
        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        context.clearRect(0, 0, size, size);
        const amplitude = level <= .002 || level >= .998 ? 0 : slosh;
        const tilt = clamp(velocity * .5, -.25, .25);
        surface(1.6, amplitude * .8, -tilt * .6);
        context.fillStyle = colors['accent-soft'];
        context.fill();
        label(colors.ink);
        context.save();
        surface(0, amplitude, tilt);
        context.fillStyle = colors.accent;
        context.fill();
        context.clip();
        label(colors['on-accent']);
        context.restore();
      }

      function step(now) {
        const dt = Math.min(.034, (now - last) / 1000 || .016);
        last = now;
        const acceleration = 46 * (target - level) - 10.5 * velocity;
        velocity += acceleration * dt;
        level = clamp(level + velocity * dt, 0, 1);
        slosh += (.016 + Math.min(.09, Math.abs(velocity) * .22) - slosh) * Math.min(1, dt * 3.2);
        phase += dt * (2.2 + Math.abs(velocity) * 6);
        draw();
        frame = requestAnimationFrame(step);
      }

      function sync() {
        cancelAnimationFrame(frame);
        frame = 0;
        if (motionEnabled() && !document.hidden) {
          last = performance.now();
          frame = requestAnimationFrame(step);
        } else {
          level = target;
          velocity = 0;
          slosh = .016;
          draw();
        }
        button.setAttribute('aria-label', `Tide Progress ${Math.round(target * 100)}%`);
      }

      button.addEventListener('click', () => {
        target = target >= .999 ? 0 : Math.min(1, Math.round((target + .25) * 4) / 4);
        slosh = Math.min(.1, slosh + .03);
        if (!frame) sync();
        button.setAttribute('aria-label', `Tide Progress ${Math.round(target * 100)}%`);
      });

      readColors();
      new ResizeObserver(resize).observe(button);
      new MutationObserver(() => { readColors(); sync(); }).observe(root, { attributes: true, attributeFilter: ['data-theme', 'data-gallery-active'] });
      reducedMotion.addEventListener('change', sync);
      document.fonts?.ready.then(draw);
      sync();

    },
  },
  "jelly-pad": {
    page: "visual.html",
    style: "\n    \n\n    /* standalone:theme */\n    /* Monochrome tokens. Only the Color set adds hues of its own. */\n    .original-root {\n      color-scheme: light;\n      --page: #fafafa;\n      --surface: #f2f2f3;\n      --raised: #fff;\n      --ink: #18181b;\n      --muted: #6b6b72;\n      --rail: rgb(24 24 27 / .11);\n      --line: rgb(24 24 27 / .09);\n      --accent: #18181b;\n      --on-accent: #fafafa;\n      --accent-soft: rgb(24 24 27 / .07);\n      --danger: var(--ink);\n      --danger-soft: rgb(24 24 27 / .1);\n      --shadow: 0 1px 2px rgb(0 0 0 / .1), 0 6px 18px rgb(0 0 0 / .07);\n      --spring: cubic-bezier(.3, 1.45, .5, 1);\n      --ease: cubic-bezier(.16, 1, .3, 1);\n      --font: Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", system-ui, sans-serif;\n    }\n\n    .original-root[data-theme=\"dark\"] {\n      color-scheme: dark;\n      --page: #0b0b0c;\n      --surface: #161618;\n      --raised: #232326;\n      --ink: #fafafa;\n      --muted: #9a9aa1;\n      --rail: rgb(250 250 250 / .13);\n      --line: rgb(250 250 250 / .09);\n      --accent: #fafafa;\n      --on-accent: #0b0b0c;\n      --accent-soft: rgb(250 250 250 / .09);\n      --danger-soft: rgb(250 250 250 / .12);\n      --shadow: 0 1px 2px rgb(0 0 0 / .5), 0 8px 24px rgb(0 0 0 / .35);\n    }\n    /* /standalone:theme */\n\n    *, *::before, *::after { box-sizing: border-box; }\n    [hidden] { display: none !important; }\n\n\n    button, input, output { font: inherit; color: inherit; }\n    button { cursor: pointer; -webkit-tap-highlight-color: transparent; }\n    a { color: inherit; text-underline-offset: .25em; }\n    :focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }\n    .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n\n\n    /* standalone:stage */\n    .sample { min-width: 0; }\n    .stage {\n      position: relative;\n      display: grid;\n      grid-template: minmax(0, 1fr) / minmax(0, 1fr);\n      place-items: center;\n      height: 220px;\n      border-radius: 22px;\n      background: var(--surface);\n      container-type: size;\n      overflow: hidden;\n    }\n\n\n\n    /* /standalone:stage */\n\n\n    /* standalone:widget */\n    /* Controls scale with the card; pointer maths always uses real geometry. */\n    .widget { display: grid; place-items: center; transition: scale .3s var(--ease); }\n    @container (max-height: 160px) { .widget { scale: .82; } }\n    @container (max-width: 215px) { .widget { scale: .8; } }\n    @container (max-height: 128px) { .widget { scale: .7; } }\n    @container (max-width: 180px) { .widget { scale: .66; } }\n    @container (min-height: 300px) and (min-width: 440px) { .widget { scale: 1.35; } }\n    /* /standalone:widget */\n\n\n\n\n\n\n    .original-root { --glow: var(--page); }\n    /* standalone:pad */\n    .pad { position: relative; width: 210px; height: 140px; border-radius: 18px; touch-action: pan-y; }\n    .pad:focus-visible { outline-offset: 2px; }\n    /* /standalone:pad */\n\n    /* standalone:jelly-pad-style */\n    .jelly { display: grid; place-items: center; padding: 0; border: 0; background: none; cursor: grab; }\n    .jelly[data-drag] { cursor: grabbing; }\n    .jelly[data-drag] .jelly-cube { scale: .96; }\n    .jelly-cube { width: 62px; height: 62px; will-change: transform; transition: scale var(--press-duration) var(--press-ease); }\n    .jelly-surface {\n      display: block;\n      width: 100%;\n      height: 100%;\n      border-radius: 18px;\n      background: linear-gradient(145deg, color-mix(in srgb, var(--accent) 85%, #fff), var(--accent));\n      box-shadow: inset 0 -6px 12px rgb(0 0 0 / .12), var(--shadow);\n      transform: rotate(var(--angle, 0deg)) scale(calc(1 + var(--stretch, 0)), calc(1 - var(--stretch, 0) * .6)) rotate(calc(-1 * var(--angle, 0deg)));\n    }\n    .jelly-surface::after { display: block; width: 18px; height: 9px; margin: 11px 0 0 12px; content: ''; border-radius: 50%; background: rgb(255 255 255 / .55); rotate: -18deg; }\n    /* /standalone:jelly-pad-style */\n\n    \n\n    [data-embedded] body, [data-embedded] html { background: var(--surface); }\n    [data-embedded] .page, [data-embedded] .sample { width: 100%; max-width: none; padding: 0; }\n    [data-embedded] .intro, [data-embedded] .masthead, [data-embedded] .credit, [data-embedded] .caption, [data-embedded] .tide-hint { display: none; }\n    [data-embedded] .stage { height: 100%; border-radius: 0; }\n\n\n    @media (max-width: 520px) {\n      .page { padding: 0 18px; }\n      .samples { grid-template-columns: 1fr; }\n      .stage { height: 190px; }\n    }\n    /* standalone:reduced-motion */\n    @media (prefers-reduced-motion: reduce) {\n      *, *::before, *::after { transition-duration: 0s !important; transition-delay: 0s !important; }\n    }\n    /* /standalone:reduced-motion */\n    [data-gallery-active=\"false\"] * { transition-duration: 0s !important; transition-delay: 0s !important; }\n  \n      .original-root { height: 100%; background: var(--surface); color: var(--ink); font: 400 14px/1.6 var(--font); -webkit-font-smoothing: antialiased; }\n      .original-root .sample { height: 100%; width: 100%; }\n",
    html: "<section class=\"sample\" id=\"jelly-pad\" aria-labelledby=\"jelly-title\"> <div class=\"stage\"> <div class=\"widget\"> <button class=\"pad jelly\" type=\"button\" aria-labelledby=\"jelly-title\" aria-describedby=\"jelly-help\" aria-keyshortcuts=\"ArrowLeft ArrowRight ArrowUp ArrowDown\"> <span class=\"jelly-cube\" aria-hidden=\"true\"><span class=\"jelly-surface\"></span></span> </button> </div> </div> <div class=\"caption\"><h2 id=\"jelly-title\">Jelly Cube</h2><p id=\"jelly-help\">Drag or use arrow keys</p></div> </section>",
    init({ root, reducedMotion, motionEnabled, $, $$, clamp, document, sourceUrl }) {


    /* standalone:magnet-grid-script */
    /* ---------- Magnet Grid ---------- */
      const pad = $('.jelly');
      const cube = $('.jelly-cube', pad);
      let origin, scale, resetTimer;
      const position = springValue([0, 0], ([x, y]) => {
        cube.style.transform = `translate(${x}px, ${y}px)`;
        // Keep the tension visible during a slow pull or while held away from center.
        const stretch = motionEnabled() ? Math.min(.18, Math.hypot(x, y) / 280) : 0;
        cube.style.setProperty('--stretch', stretch);
        cube.style.setProperty('--angle', Math.atan2(y, x) + 'rad');
      }, motionEnabled);
      bindDrag(pad, {
        horizontal: true,
        start(event) {
          clearTimeout(resetTimer);
          position.stop();
          scale = pad.getBoundingClientRect().width / pad.offsetWidth || 1;
          origin = [event.clientX / scale - position.value[0], event.clientY / scale - position.value[1]];
          pad.dataset.drag = '';
        },
        move(event) {
          const limits = [pad.offsetWidth / 2 - 30, pad.offsetHeight / 2 - 30];
          position.set([event.clientX, event.clientY].map((value, axis) => {
            const limit = limits[axis];
            return rubberBand(value / scale - origin[axis], -limit, limit, 18);
          }));
        },
        end(_event, {vx, vy}) {
          delete pad.dataset.drag;
          position.to([0, 0], [vx / scale * .35, vy / scale * .35]);
        },
      });
      function nudge(x, y) {
        if (pad.hasAttribute('data-pointer-active')) return;
        clearTimeout(resetTimer);
        position.set([x * 14, y * 14]);
        if (motionEnabled()) position.to([0, 0], [x * 300, y * 300]);
        else resetTimer = setTimeout(() => position.set([0, 0]), 150);
      }
      pad.addEventListener('keydown', event => {
        const push = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
        if (!push) return;
        event.preventDefault();
        nudge(...push);
      });
      pad.addEventListener('click', event => { if (event.detail === 0) nudge(0, -1); });

    },
  },
  "merge-drops": {
    page: "visual.html",
    style: "\n    \n\n    /* standalone:theme */\n    /* Monochrome tokens. Only the Color set adds hues of its own. */\n    .original-root {\n      color-scheme: light;\n      --page: #fafafa;\n      --surface: #f2f2f3;\n      --raised: #fff;\n      --ink: #18181b;\n      --muted: #6b6b72;\n      --rail: rgb(24 24 27 / .11);\n      --line: rgb(24 24 27 / .09);\n      --accent: #18181b;\n      --on-accent: #fafafa;\n      --accent-soft: rgb(24 24 27 / .07);\n      --danger: var(--ink);\n      --danger-soft: rgb(24 24 27 / .1);\n      --shadow: 0 1px 2px rgb(0 0 0 / .1), 0 6px 18px rgb(0 0 0 / .07);\n      --spring: cubic-bezier(.3, 1.45, .5, 1);\n      --ease: cubic-bezier(.16, 1, .3, 1);\n      --font: Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", system-ui, sans-serif;\n    }\n\n    .original-root[data-theme=\"dark\"] {\n      color-scheme: dark;\n      --page: #0b0b0c;\n      --surface: #161618;\n      --raised: #232326;\n      --ink: #fafafa;\n      --muted: #9a9aa1;\n      --rail: rgb(250 250 250 / .13);\n      --line: rgb(250 250 250 / .09);\n      --accent: #fafafa;\n      --on-accent: #0b0b0c;\n      --accent-soft: rgb(250 250 250 / .09);\n      --danger-soft: rgb(250 250 250 / .12);\n      --shadow: 0 1px 2px rgb(0 0 0 / .5), 0 8px 24px rgb(0 0 0 / .35);\n    }\n    /* /standalone:theme */\n\n    *, *::before, *::after { box-sizing: border-box; }\n    [hidden] { display: none !important; }\n\n\n    button, input, output { font: inherit; color: inherit; }\n    button { cursor: pointer; -webkit-tap-highlight-color: transparent; }\n    a { color: inherit; text-underline-offset: .25em; }\n    :focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }\n    .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n\n\n    /* standalone:stage */\n    .sample { min-width: 0; }\n    .stage {\n      position: relative;\n      display: grid;\n      grid-template: minmax(0, 1fr) / minmax(0, 1fr);\n      place-items: center;\n      height: 220px;\n      border-radius: 22px;\n      background: var(--surface);\n      container-type: size;\n      overflow: hidden;\n    }\n\n\n\n    /* /standalone:stage */\n\n\n    /* standalone:widget */\n    /* Controls scale with the card; pointer maths always uses real geometry. */\n    .widget { display: grid; place-items: center; transition: scale .3s var(--ease); }\n    @container (max-height: 160px) { .widget { scale: .82; } }\n    @container (max-width: 215px) { .widget { scale: .8; } }\n    @container (max-height: 128px) { .widget { scale: .7; } }\n    @container (max-width: 180px) { .widget { scale: .66; } }\n    @container (min-height: 300px) and (min-width: 440px) { .widget { scale: 1.35; } }\n    /* /standalone:widget */\n\n\n\n\n\n\n    .original-root { --glow: var(--page); }\n    /* standalone:pad */\n    .pad { position: relative; width: 210px; height: 140px; border-radius: 18px; touch-action: pan-y; }\n    .pad:focus-visible { outline-offset: 2px; }\n    /* /standalone:pad */\n\n    /* Merge Drops */\n    .drops { cursor: grab; }\n    .drops svg { width: 100%; height: 100%; overflow: visible; }\n    .drops .small { transform-box: fill-box; transform-origin: center; }\n    .drops[data-pointer-active] .small { scale: .96; }\n    .drops circle { fill: var(--accent); }\n\n    \n\n    [data-embedded] body, [data-embedded] html { background: var(--surface); }\n    [data-embedded] .page, [data-embedded] .sample { width: 100%; max-width: none; padding: 0; }\n    [data-embedded] .intro, [data-embedded] .masthead, [data-embedded] .credit, [data-embedded] .caption, [data-embedded] .tide-hint { display: none; }\n    [data-embedded] .stage { height: 100%; border-radius: 0; }\n\n\n    @media (max-width: 520px) {\n      .page { padding: 0 18px; }\n      .samples { grid-template-columns: 1fr; }\n      .stage { height: 190px; }\n    }\n    /* standalone:reduced-motion */\n    @media (prefers-reduced-motion: reduce) {\n      *, *::before, *::after { transition-duration: 0s !important; transition-delay: 0s !important; }\n    }\n    /* /standalone:reduced-motion */\n    [data-gallery-active=\"false\"] * { transition-duration: 0s !important; transition-delay: 0s !important; }\n  \n      .original-root { height: 100%; background: var(--surface); color: var(--ink); font: 400 14px/1.6 var(--font); -webkit-font-smoothing: antialiased; }\n      .original-root .sample { height: 100%; width: 100%; }\n",
    html: "<section class=\"sample\" id=\"merge-drops\" aria-labelledby=\"drops-title\"> <div class=\"stage\"><div class=\"widget\"><div class=\"pad drops\" tabindex=\"0\" role=\"img\" aria-label=\"Merge drops: drag the small drop into the big one and they merge\"> <svg viewBox=\"0 0 210 140\" aria-hidden=\"true\"><defs><filter id=\"goo\"><feGaussianBlur in=\"SourceGraphic\" stdDeviation=\"7\"/><feColorMatrix values=\"1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9\"/></filter></defs><g filter=\"url(#goo)\"><circle class=\"big\" cx=\"78\" cy=\"70\" r=\"30\"/><circle class=\"small\" cx=\"150\" cy=\"70\" r=\"17\"/></g></svg> </div></div></div> <div class=\"caption\"><h2 id=\"drops-title\">Merge Drops</h2><p>Drag it closer</p></div> </section>",
    init({ root, reducedMotion, motionEnabled, $, $$, clamp, document, sourceUrl }) {


    /* standalone:magnet-grid-script */
    /* ---------- Magnet Grid ---------- */
      const pad = $('.drops');
      const svg = $('svg', pad);
      const small = $('.small', pad);
      const home = [150, 70];
      let origin, units, keyTimer, merged;
      const position = springValue(home, ([x, y]) => {
        small.setAttribute('cx', x.toFixed(1));
        small.setAttribute('cy', y.toFixed(1));
      }, motionEnabled);
      function toSvg(event) {
        const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse());
        return [point.x, point.y];
      }
      bindDrag(pad, {
        horizontal: true,
        start(event) {
          clearTimeout(keyTimer);
          position.stop();
          units = 1 / Math.abs(svg.getScreenCTM().a);
          const point = toSvg(event);
          origin = point.map((value, axis) => value - position.value[axis]);
          merged = false;
        },
        move(event) {
          const [x, y] = toSvg(event).map((value, axis) => value - origin[axis]);
          position.set([rubberBand(x, 18, 192, 16), rubberBand(y, 18, 122, 12)]);
          const touching = Math.hypot(x - 75, y - 70) < 23;
          if (touching && !merged) vibrateOnTouch(event);
          merged = touching;
        },
        end(_event, {vx, vy}) { position.to(home, [vx * units * .3, vy * units * .3]); },
      });
      pad.addEventListener('keydown', event => {
        const move = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[event.key];
        if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); position.to(home); return; }
        if (!move) return;
        event.preventDefault();
        clearTimeout(keyTimer);
        const [x, y] = position.value;
        position.set([clamp(x + move[0], 18, 192), clamp(y + move[1], 18, 122)]);
        keyTimer = setTimeout(() => position.to(home), 900);
      });

    },
  },
  "hue-orbit": {
    page: "color.html",
    style: "\n    \n\n    /* Monochrome tokens. Only the Color set adds hues of its own. */\n    .original-root {\n      color-scheme: light;\n      --page: #fafafa;\n      --surface: #f2f2f3;\n      --raised: #fff;\n      --ink: #18181b;\n      --muted: #6b6b72;\n      --rail: rgb(24 24 27 / .11);\n      --line: rgb(24 24 27 / .09);\n      --accent: #18181b;\n      --on-accent: #fafafa;\n      --accent-soft: rgb(24 24 27 / .07);\n      --danger: var(--ink);\n      --danger-soft: rgb(24 24 27 / .1);\n      --shadow: 0 1px 2px rgb(0 0 0 / .1), 0 6px 18px rgb(0 0 0 / .07);\n      --spring: cubic-bezier(.3, 1.45, .5, 1);\n      --ease: cubic-bezier(.16, 1, .3, 1);\n      --font: Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", system-ui, sans-serif;\n    }\n\n    .original-root[data-theme=\"dark\"] {\n      color-scheme: dark;\n      --page: #0b0b0c;\n      --surface: #161618;\n      --raised: #232326;\n      --ink: #fafafa;\n      --muted: #9a9aa1;\n      --rail: rgb(250 250 250 / .13);\n      --line: rgb(250 250 250 / .09);\n      --accent: #fafafa;\n      --on-accent: #0b0b0c;\n      --accent-soft: rgb(250 250 250 / .09);\n      --danger-soft: rgb(250 250 250 / .12);\n      --shadow: 0 1px 2px rgb(0 0 0 / .5), 0 8px 24px rgb(0 0 0 / .35);\n    }\n\n    *, *::before, *::after { box-sizing: border-box; }\n    [hidden] { display: none !important; }\n\n\n    button, input, output { font: inherit; color: inherit; }\n    button { cursor: pointer; -webkit-tap-highlight-color: transparent; }\n    a { color: inherit; text-underline-offset: .25em; }\n    :focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }\n    .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n\n\n    .sample { min-width: 0; }\n    .stage {\n      position: relative;\n      display: grid;\n      grid-template: minmax(0, 1fr) / minmax(0, 1fr);\n      place-items: center;\n      height: 220px;\n      border-radius: 22px;\n      background: var(--surface);\n      container-type: size;\n      overflow: hidden;\n    }\n\n\n\n\n\n    /* Controls scale with the card; pointer maths always uses real geometry. */\n    .widget { display: grid; place-items: center; transition: scale .3s var(--ease); }\n    @container (max-height: 160px) { .widget { scale: .82; } }\n    @container (max-width: 215px) { .widget { scale: .8; } }\n    @container (max-height: 128px) { .widget { scale: .7; } }\n    @container (max-width: 180px) { .widget { scale: .66; } }\n    @container (min-height: 300px) and (min-width: 440px) { .widget { scale: 1.35; } }\n\n\n\n\n\n\n    .original-root { --glow: #f2b33d; --sun: #e09a2b; --moon: #6b74c9; }\n    .original-root[data-theme=\"dark\"] { --glow: #ffd27a; --sun: #ffc46b; --moon: #bcc4ff; }\n    /* Hue Orbit */\n    .hue { position: relative; width: 150px; height: 150px; border-radius: 50%; cursor: grab; touch-action: pan-y; }\n    .hue[data-pointer-active] .hue-core { scale: .96; }\n    .hue i { position: absolute; top: 50%; left: 50%; width: 16px; height: 16px; margin: -8px; border-radius: 50%; background: oklch(.72 .15 var(--h)); transform: rotate(var(--h)) translateY(-62px) scale(var(--s, 1)); transition: transform .35s var(--spring), box-shadow .3s; }\n    .hue i[data-on] { --s: 1.45; box-shadow: 0 0 0 3px var(--surface), 0 0 0 4.5px oklch(.72 .15 var(--h)); }\n    .hue-core { position: absolute; inset: 40px; border-radius: 50%; background: oklch(.72 .15 var(--hue)); box-shadow: 0 10px 28px -6px oklch(.6 .17 var(--hue) / .7); transition: background .25s, box-shadow .25s; }\n\n    \n\n    [data-embedded] body, [data-embedded] html { background: var(--surface); }\n    [data-embedded] .page, [data-embedded] .sample { width: 100%; max-width: none; padding: 0; }\n    [data-embedded] .intro, [data-embedded] .masthead, [data-embedded] .credit, [data-embedded] .caption, [data-embedded] .tide-hint { display: none; }\n    [data-embedded] .stage { height: 100%; border-radius: 0; }\n\n\n    @media (max-width: 520px) {\n      .page { padding: 0 18px; }\n      .samples { grid-template-columns: 1fr; }\n      .stage { height: 190px; }\n    }\n    @media (prefers-reduced-motion: reduce) {\n      *, *::before, *::after { transition-duration: 0s !important; transition-delay: 0s !important; }\n    }\n    [data-gallery-active=\"false\"] * { transition-duration: 0s !important; transition-delay: 0s !important; }\n  \n      .original-root { height: 100%; background: var(--surface); color: var(--ink); font: 400 14px/1.6 var(--font); -webkit-font-smoothing: antialiased; }\n      .original-root .sample { height: 100%; width: 100%; }\n",
    html: "<section class=\"sample\" id=\"hue-orbit\" aria-labelledby=\"hue-title\"> <div class=\"stage\"><div class=\"widget\"><div class=\"hue\" role=\"slider\" tabindex=\"0\" aria-labelledby=\"hue-title\" aria-valuemin=\"0\" aria-valuemax=\"330\" aria-valuenow=\"270\" style=\"--hue:270\"><span class=\"hue-core\"></span></div></div></div> <div class=\"caption\"><h2 id=\"hue-title\">Hue Orbit</h2><p>Circle to pick</p></div> </section>",
    init({ root, reducedMotion, motionEnabled, $, $$, clamp, document, sourceUrl }) {


    /* ---------- Hue Orbit ---------- */
      const wheel = $('.hue');
      const core = $('.hue-core', wheel);
      const swatches = Array.from({ length: 12 }, (_, index) => {
        const swatch = document.createElement('i');
        swatch.style.setProperty('--h', index * 30 + 'deg');
        return wheel.appendChild(swatch);
      });
      let hue = 270;
      function set(next, pulse = true) {
        next = ((Math.round(next / 30) * 30) % 360 + 360) % 360;
        const changed = next !== hue;
        hue = next;
        wheel.style.setProperty('--hue', hue);
        wheel.setAttribute('aria-valuenow', hue);
        wheel.setAttribute('aria-valuetext', `Hue ${hue}°`);
        swatches.forEach((swatch, index) => swatch.toggleAttribute('data-on', index * 30 === hue));
        if (changed && pulse && motionEnabled()) core.animate([{ scale: '1' }, { scale: '1.12' }, { scale: '1' }], { duration: 320, easing: 'cubic-bezier(.3,1.5,.5,1)' });
      }
      function fromPointer(event) {
        const box = wheel.getBoundingClientRect();
        set(Math.atan2(event.clientX - (box.left + box.width / 2), -(event.clientY - (box.top + box.height / 2))) * 180 / Math.PI);
      }
      bindDrag(wheel, {horizontal: true, start: fromPointer, move: fromPointer});
      wheel.addEventListener('keydown', event => {
        const delta = { ArrowRight: 30, ArrowUp: 30, ArrowLeft: -30, ArrowDown: -30 }[event.key];
        if (delta === undefined) return;
        event.preventDefault();
        set(hue + delta);
      });
      set(hue, false);

    },
  },
  "pebble-rating": {
    page: "inputs.html",
    style: "\n    \n\n    /* Monochrome tokens. Only the Color set adds hues of its own. */\n    .original-root {\n      color-scheme: light;\n      --page: #fafafa;\n      --surface: #f2f2f3;\n      --raised: #fff;\n      --ink: #18181b;\n      --muted: #6b6b72;\n      --rail: rgb(24 24 27 / .11);\n      --line: rgb(24 24 27 / .09);\n      --accent: #18181b;\n      --on-accent: #fafafa;\n      --accent-soft: rgb(24 24 27 / .07);\n      --danger: var(--ink);\n      --danger-soft: rgb(24 24 27 / .1);\n      --shadow: 0 1px 2px rgb(0 0 0 / .1), 0 6px 18px rgb(0 0 0 / .07);\n      --spring: cubic-bezier(.3, 1.45, .5, 1);\n      --ease: cubic-bezier(.16, 1, .3, 1);\n      --font: Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", system-ui, sans-serif;\n    }\n\n    .original-root[data-theme=\"dark\"] {\n      color-scheme: dark;\n      --page: #0b0b0c;\n      --surface: #161618;\n      --raised: #232326;\n      --ink: #fafafa;\n      --muted: #9a9aa1;\n      --rail: rgb(250 250 250 / .13);\n      --line: rgb(250 250 250 / .09);\n      --accent: #fafafa;\n      --on-accent: #0b0b0c;\n      --accent-soft: rgb(250 250 250 / .09);\n      --danger-soft: rgb(250 250 250 / .12);\n      --shadow: 0 1px 2px rgb(0 0 0 / .5), 0 8px 24px rgb(0 0 0 / .35);\n    }\n\n    *, *::before, *::after { box-sizing: border-box; }\n    [hidden] { display: none !important; }\n\n\n    button, input, output { font: inherit; color: inherit; }\n    button { cursor: pointer; -webkit-tap-highlight-color: transparent; }\n    a { color: inherit; text-underline-offset: .25em; }\n    :focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }\n    .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n\n\n    .sample { min-width: 0; }\n    .stage {\n      position: relative;\n      display: grid;\n      grid-template: minmax(0, 1fr) / minmax(0, 1fr);\n      place-items: center;\n      height: 220px;\n      border-radius: 22px;\n      background: var(--surface);\n      container-type: size;\n      overflow: hidden;\n    }\n\n\n\n\n\n    /* Controls scale with the card; pointer maths always uses real geometry. */\n    .widget { display: grid; place-items: center; transition: scale .3s var(--ease); }\n    @container (max-height: 160px) { .widget { scale: .82; } }\n    @container (max-width: 215px) { .widget { scale: .8; } }\n    @container (max-height: 128px) { .widget { scale: .7; } }\n    @container (max-width: 180px) { .widget { scale: .66; } }\n    @container (min-height: 300px) and (min-width: 440px) { .widget { scale: 1.35; } }\n\n\n\n\n\n\n    .original-root { --weak: color-mix(in srgb, var(--ink) 40%, transparent); --warn: color-mix(in srgb, var(--ink) 65%, transparent); --ok: var(--ink); }\n\n    /* Pebble Rating */\n    .pebbles { display: grid; justify-items: center; gap: 12px; margin: 0; padding: 0; border: 0; }\n    .pebble-row { display: flex; flex-direction: row-reverse; gap: 7px; }\n    .pebble-row input { position: absolute; opacity: 0; pointer-events: none; }\n    .pebble-row label { display: block; width: 28px; height: 24px; border-radius: var(--shape); background: var(--rail); cursor: pointer; transition: background .25s, translate .3s var(--spring); }\n    .pebble-row label:nth-of-type(1) { --shape: 52% 48% 46% 54% / 60% 55% 45% 40%; }\n    .pebble-row label:nth-of-type(2) { --shape: 45% 55% 58% 42% / 50% 62% 38% 50%; }\n    .pebble-row label:nth-of-type(3) { --shape: 58% 42% 50% 50% / 46% 52% 48% 54%; }\n    .pebble-row label:nth-of-type(4) { --shape: 48% 52% 42% 58% / 58% 44% 56% 42%; }\n    .pebble-row label:nth-of-type(5) { --shape: 55% 45% 52% 48% / 42% 58% 42% 58%; }\n    .pebble-row input:checked ~ label { background: var(--accent); }\n    .pebble-row:hover input ~ label { background: var(--rail); }\n    .pebble-row label:hover, .pebble-row label:hover ~ label { background: color-mix(in srgb, var(--accent) 60%, transparent) !important; translate: 0 -2px; }\n    .pebble-row input:focus-visible + label { outline: 2px solid var(--accent); outline-offset: 3px; }\n    .pebble-word { min-height: 20px; margin: 0; font-size: 13px; color: var(--muted); font-variant-numeric: tabular-nums; }\n\n    \n\n    [data-embedded] body, [data-embedded] html { background: var(--surface); }\n    [data-embedded] .page, [data-embedded] .sample { width: 100%; max-width: none; padding: 0; }\n    [data-embedded] .intro, [data-embedded] .masthead, [data-embedded] .credit, [data-embedded] .caption, [data-embedded] .tide-hint { display: none; }\n    [data-embedded] .stage { height: 100%; border-radius: 0; }\n\n\n    @media (max-width: 520px) {\n      .page { padding: 0 18px; }\n      .samples { grid-template-columns: 1fr; }\n      .stage { height: 190px; }\n    }\n    @media (prefers-reduced-motion: reduce) {\n      *, *::before, *::after { transition-duration: 0s !important; transition-delay: 0s !important; }\n    }\n    [data-gallery-active=\"false\"] * { transition-duration: 0s !important; transition-delay: 0s !important; }\n  \n      .original-root { height: 100%; background: var(--surface); color: var(--ink); font: 400 14px/1.6 var(--font); -webkit-font-smoothing: antialiased; }\n      .original-root .sample { height: 100%; width: 100%; }\n",
    html: "<section class=\"sample\" id=\"pebble-rating\" aria-labelledby=\"pebble-title\"> <div class=\"stage\"><div class=\"widget\"> <fieldset class=\"pebbles\"><legend class=\"sr-only\">Rating</legend> <div class=\"pebble-row\"> <input type=\"radio\" name=\"pebble\" id=\"pebble-5\" value=\"5\"><label for=\"pebble-5\" title=\"Great\"><span class=\"sr-only\">5 of 5</span></label> <input type=\"radio\" name=\"pebble\" id=\"pebble-4\" value=\"4\" checked><label for=\"pebble-4\" title=\"Good\"><span class=\"sr-only\">4 of 5</span></label> <input type=\"radio\" name=\"pebble\" id=\"pebble-3\" value=\"3\"><label for=\"pebble-3\" title=\"Okay\"><span class=\"sr-only\">3 of 5</span></label> <input type=\"radio\" name=\"pebble\" id=\"pebble-2\" value=\"2\"><label for=\"pebble-2\" title=\"Poor\"><span class=\"sr-only\">2 of 5</span></label> <input type=\"radio\" name=\"pebble\" id=\"pebble-1\" value=\"1\"><label for=\"pebble-1\" title=\"Bad\"><span class=\"sr-only\">1 of 5</span></label> </div> <p class=\"pebble-word\" aria-live=\"polite\">4 / 5 · Good</p> </fieldset> </div></div> <div class=\"caption\"><h2 id=\"pebble-title\">Pebble Rating</h2><p>Tap to rate</p></div> </section>",
    init({ root, reducedMotion, motionEnabled, $, $$, clamp, document, sourceUrl }) {


    /* ---------- Pebble Rating ---------- */
      const words = ['', 'Bad', 'Poor', 'Okay', 'Good', 'Great'];
      const group = $('.pebbles');
      const word = $('.pebble-word', group);
      group.addEventListener('change', event => {
        const value = Number(event.target.value);
        word.textContent = `${value} / 5 · ${words[value]}`;
        if (!motionEnabled()) return;
        for (let index = 1; index <= value; index++) {
          $(`label[for="pebble-${index}"]`, group).animate(
            [{ transform: 'translateY(0) scale(1)' }, { transform: 'translateY(-7px) scale(1.12, .9)' }, { transform: 'none' }],
            { duration: 380, delay: (index - 1) * 45, easing: 'cubic-bezier(.3,.7,.4,1.4)' },
          );
        }
      });

    },
  },
  "odometer-stepper": {
    page: "index.html",
    style: "\n    \n\n    /* standalone:theme */\n    /* Monochrome tokens. Only the Color set adds hues of its own. */\n    .original-root {\n      color-scheme: light;\n      --page: #fafafa;\n      --surface: #f2f2f3;\n      --raised: #fff;\n      --ink: #18181b;\n      --muted: #6b6b72;\n      --rail: rgb(24 24 27 / .11);\n      --line: rgb(24 24 27 / .09);\n      --accent: #18181b;\n      --on-accent: #fafafa;\n      --accent-soft: rgb(24 24 27 / .07);\n      --danger: var(--ink);\n      --danger-soft: rgb(24 24 27 / .1);\n      --shadow: 0 1px 2px rgb(0 0 0 / .1), 0 6px 18px rgb(0 0 0 / .07);\n      --spring: cubic-bezier(.3, 1.45, .5, 1);\n      --ease: cubic-bezier(.16, 1, .3, 1);\n      --font: Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", system-ui, sans-serif;\n    }\n\n    .original-root[data-theme=\"dark\"] {\n      color-scheme: dark;\n      --page: #0b0b0c;\n      --surface: #161618;\n      --raised: #232326;\n      --ink: #fafafa;\n      --muted: #9a9aa1;\n      --rail: rgb(250 250 250 / .13);\n      --line: rgb(250 250 250 / .09);\n      --accent: #fafafa;\n      --on-accent: #0b0b0c;\n      --accent-soft: rgb(250 250 250 / .09);\n      --danger-soft: rgb(250 250 250 / .12);\n      --shadow: 0 1px 2px rgb(0 0 0 / .5), 0 8px 24px rgb(0 0 0 / .35);\n    }\n    /* /standalone:theme */\n\n    *, *::before, *::after { box-sizing: border-box; }\n    [hidden] { display: none !important; }\n\n\n    button, input, output { font: inherit; color: inherit; }\n    button { cursor: pointer; -webkit-tap-highlight-color: transparent; }\n    a { color: inherit; text-underline-offset: .25em; }\n    :focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }\n    .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n\n\n    /* standalone:stage */\n    .sample { min-width: 0; }\n    .stage {\n      position: relative;\n      display: grid;\n      grid-template: minmax(0, 1fr) / minmax(0, 1fr);\n      place-items: center;\n      height: 220px;\n      border-radius: 22px;\n      background: var(--surface);\n      container-type: size;\n      overflow: hidden;\n    }\n\n\n\n    /* /standalone:stage */\n\n\n    /* standalone:widget */\n    /* Controls scale with the card; pointer maths always uses real geometry. */\n    .widget { display: grid; place-items: center; transition: scale .3s var(--ease); }\n    @container (max-height: 160px) { .widget { scale: .82; } }\n    @container (max-width: 215px) { .widget { scale: .8; } }\n    @container (max-height: 128px) { .widget { scale: .7; } }\n    @container (max-width: 180px) { .widget { scale: .66; } }\n    @container (min-height: 300px) and (min-width: 440px) { .widget { scale: 1.35; } }\n    /* /standalone:widget */\n\n\n\n\n\n\n    /* Odometer Stepper */\n    .stepper {\n      display: flex;\n      align-items: center;\n      gap: 4px;\n      height: 54px;\n      padding: 5px;\n      border-radius: 27px;\n      background: var(--raised);\n      box-shadow: var(--shadow);\n    }\n    .step { --active-cursor: pointer;\n      display: grid;\n      place-items: center;\n      width: 44px;\n      height: 44px;\n      padding: 0;\n      border: 0;\n      border-radius: 50%;\n      background: var(--surface);\n      font-size: 20px;\n      line-height: 1;\n      transition: scale .35s var(--spring), background .2s, opacity .2s;\n      user-select: none;\n      -webkit-user-select: none;\n      touch-action: manipulation;\n    }\n    .step svg { width: 16px; height: 16px; stroke: currentColor; stroke-width: 2; stroke-linecap: round; }\n    .step:hover { background: var(--accent-soft); color: var(--accent); }\n    .step:active, .step[data-pressing] { scale: .86; transition-duration: .12s; }\n    .step[aria-disabled=\"true\"] { opacity: .38; }\n    .reels { display: flex; padding: 0 6px; border-radius: 10px; font-size: 26px; font-weight: 650; font-variant-numeric: tabular-nums; letter-spacing: -.02em; }\n    .reels:focus-visible { outline-offset: 2px; }\n    .reel {\n      --line: 1.5em;\n      height: var(--line);\n      overflow: hidden;\n      mask-image: linear-gradient(transparent, #000 22%, #000 78%, transparent);\n      -webkit-mask-image: linear-gradient(transparent, #000 22%, #000 78%, transparent);\n      transition: opacity .3s;\n    }\n    .reel[data-zero] { opacity: .28; }\n    .strip { display: flex; flex-direction: column; line-height: var(--line); text-align: center; width: .64em; }\n\n    \n\n    [data-embedded] body, [data-embedded] html { background: var(--surface); }\n    [data-embedded] .page, [data-embedded] .sample { width: 100%; max-width: none; padding: 0; }\n    [data-embedded] .intro, [data-embedded] .masthead, [data-embedded] .credit, [data-embedded] .caption, [data-embedded] .tide-hint { display: none; }\n    [data-embedded] .stage { height: 100%; border-radius: 0; }\n\n\n    @media (max-width: 520px) {\n      .page { padding: 0 18px; }\n      .samples { grid-template-columns: 1fr; }\n      .stage { height: 190px; }\n    }\n    /* standalone:reduced-motion */\n    @media (prefers-reduced-motion: reduce) {\n      *, *::before, *::after { transition-duration: 0s !important; transition-delay: 0s !important; }\n    }\n    /* /standalone:reduced-motion */\n    [data-gallery-active=\"false\"] * { transition-duration: 0s !important; transition-delay: 0s !important; }\n  \n      .original-root { height: 100%; background: var(--surface); color: var(--ink); font: 400 14px/1.6 var(--font); -webkit-font-smoothing: antialiased; }\n      .original-root .sample { height: 100%; width: 100%; }\n",
    html: "<section class=\"sample\" id=\"odometer-stepper\" aria-labelledby=\"stepper-title\"> <div class=\"stage\"> <div class=\"widget\"> <div class=\"stepper\"> <button class=\"step\" type=\"button\" data-step=\"-1\" aria-label=\"Decrease\"><svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path d=\"M3.5 8h9\"/></svg></button> <div class=\"reels\" role=\"spinbutton\" tabindex=\"0\" aria-labelledby=\"stepper-title\" aria-valuemin=\"0\" aria-valuemax=\"99\" aria-valuenow=\"8\"> <span class=\"reel\" aria-hidden=\"true\"><span class=\"strip\"></span></span> <span class=\"reel\" aria-hidden=\"true\"><span class=\"strip\"></span></span> </div> <button class=\"step\" type=\"button\" data-step=\"1\" aria-label=\"Increase\"><svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path d=\"M3.5 8h9M8 3.5v9\"/></svg></button> </div> </div> </div> <div class=\"caption\"><h2 id=\"stepper-title\">Odometer Stepper</h2><p>Tap or hold</p></div> </section>",
    init({ root, reducedMotion, motionEnabled, $, $$, clamp, document, sourceUrl }) {


    /* standalone:ink-switch-script */
      const reels = $('.reels');
      const columns = $$('.reel', reels).map(reel => {
        const strip = $('.strip', reel);
        strip.append(...Array.from({ length: 11 }, (_, index) => {
          const digit = document.createElement('span');
          digit.textContent = index % 10;
          return digit;
        }));
        return { reel, strip, digit: 0, position: 0, motion: null };
      });
      const [minus, plus] = $$('.step');
      const min = 0, max = 99;
      let value = 8, repeat, repeatDelay, nudge;
      const line = () => columns[0].reel.offsetHeight || 39;
      const offset = position => `translateY(${-position * line()}px)`;

      // The 11th cell repeats 0, so 9→0 keeps rolling up and 0→9 rolls back down.
      function roll(column, digit, rising) {
        let from = new DOMMatrixReadOnly(getComputedStyle(column.strip).transform).m42;
        column.motion?.cancel();
        if (column.position === 10) {
          column.position = 0;
          from += 10 * line();
        }
        let target = digit;
        if (rising && digit < column.digit) target = 10;
        if (!rising && digit > column.digit) from = -10 * line();
        column.strip.style.transform = offset(target);
        column.position = target;
        column.digit = digit;
        const settle = () => {
          if (column.position !== 10) return;
          column.strip.style.transform = offset(0);
          column.position = 0;
        };
        if (!motionEnabled() || Math.abs(from + target * line()) < .5) return settle();
        column.motion = column.strip.animate([{ transform: `translateY(${from}px)` }, { transform: offset(target) }], {
          duration: 420, easing: 'cubic-bezier(.25,1.35,.45,1)',
        });
        column.motion.onfinish = settle;
      }

      function render(rising = true) {
        const digits = String(value).padStart(2, '0').split('').map(Number);
        columns.forEach((column, index) => roll(column, digits[index], rising));
        columns[0].reel.toggleAttribute('data-zero', digits[0] === 0);
        reels.setAttribute('aria-valuenow', value);
        minus.setAttribute('aria-disabled', String(value === min));
        plus.setAttribute('aria-disabled', String(value === max));
      }

      function change(delta) {
        const next = clamp(value + delta, min, max);
        if (next === value) {
          stop();
          nudge?.cancel();
          if (motionEnabled()) {
            const x = delta > 0 ? 4 : -4;
            nudge = reels.animate([{ translate: '0 0' }, { translate: `${x}px 0` }, { translate: `${-x / 2}px 0` }, { translate: '0 0' }], { duration: 300, easing: 'ease-out' });
          }
          return;
        }
        value = next;
        render(delta > 0);
      }

      function stop() {
        clearTimeout(repeatDelay);
        clearTimeout(repeat);
        for (const button of [minus, plus]) delete button.dataset.pressing;
      }

      for (const button of [minus, plus]) {
        const delta = Number(button.dataset.step);
        bindDrag(button, {start() {
          button.dataset.pressing = '';
          change(delta);
          let interval = 140;
          const tick = () => {
            change(delta);
            interval = Math.max(45, interval * .86);
            repeat = setTimeout(tick, interval);
          };
          repeatDelay = setTimeout(tick, 420);
        }, end: stop});
        button.addEventListener('click', event => { if (event.detail === 0) change(delta); });
        button.addEventListener('contextmenu', event => event.preventDefault());
      }
      reels.addEventListener('keydown', event => {
        const delta = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 10, PageDown: -10 }[event.key];
        if (event.key === 'Home') { event.preventDefault(); value = min; render(false); return; }
        if (event.key === 'End') { event.preventDefault(); value = max; render(true); return; }
        if (delta === undefined) return;
        event.preventDefault();
        change(delta);
      });
      const initial = String(value).padStart(2, '0').split('').map(Number);
      columns.forEach((column, index) => {
        column.digit = column.position = initial[index];
        column.strip.style.transform = offset(initial[index]);
      });
      render();

    },
  }
  };
})(window);
