// Shakes Peers - Christmas snowfall (canvas). Shows automatically from September to December.
(function () {
  "use strict";
  // Months are counted from 0: 8 = September ... 11 = December. Add ?snow=on to a page address to preview it any time.
  var month = new Date().getMonth();
  var inSeason = month >= 8 && month <= 11;
  var forced = /[?&]snow=(on|1|true)\b/.test(window.location.search);
  if (!inSeason && !forced) return;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canvas = document.createElement("canvas");
  canvas.id = "snow-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var flakes = [], w = 0, h = 0, dpr = 1, running = false, last = 0, enabled = true;

  try { enabled = localStorage.getItem("snowOff") !== "1"; } catch (e) {}
  if (reduceMotion) enabled = false;

  var toggle = document.createElement("button");
  toggle.type = "button";
  toggle.id = "snow-toggle";
  document.body.appendChild(toggle);

  function setToggle() {
    toggle.textContent = "❄";
    toggle.classList.toggle("off", !enabled);
    toggle.title = enabled ? "Turn snow off" : "Turn snow on";
    toggle.setAttribute("aria-pressed", String(enabled));
    toggle.setAttribute("aria-label", enabled ? "Turn snow off" : "Turn snow on");
  }
  toggle.addEventListener("click", function () {
    enabled = !enabled;
    try { localStorage.setItem("snowOff", enabled ? "0" : "1"); } catch (e) {}
    setToggle();
    enabled ? start() : stop();
  });

  function make(initial) {
    var r = 0.8 + Math.random() * 2.6;
    return {
      x: Math.random() * w,
      y: initial ? Math.random() * h : -r * 2,
      r: r,
      v: 22 + r * 14 + Math.random() * 16,      // fall speed (px per second)
      sway: 10 + Math.random() * 22,             // side-to-side distance
      phase: Math.random() * Math.PI * 2,
      freq: 0.4 + Math.random() * 0.8,
      a: 0.35 + Math.random() * 0.55
    };
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + "px"; canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var target = Math.round(Math.min(150, Math.max(45, w / 9)));
    while (flakes.length < target) flakes.push(make(true));
    flakes.length = Math.min(flakes.length, target);
  }

  function frame(t) {
    if (!running) return;
    var dt = Math.min((t - last) / 1000, 0.05); last = t;
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.v * dt;
      f.phase += f.freq * dt;
      var x = f.x + Math.sin(f.phase) * f.sway;
      if (f.y > h + 6) { flakes[i] = make(false); continue; }
      ctx.beginPath();
      ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255," + f.a + ")";
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  function start() {
    if (running || reduceMotion) return;
    canvas.style.display = "block"; document.documentElement.classList.add("snow-on"); running = true; last = performance.now(); requestAnimationFrame(frame);
  }
  function stop() { running = false; ctx.clearRect(0, 0, w, h); canvas.style.display = "none"; document.documentElement.classList.remove("snow-on"); }

  var timer;
  window.addEventListener("resize", function () { clearTimeout(timer); timer = setTimeout(resize, 150); });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) running = false; else if (enabled) start();
  });

  setToggle();
  resize();
  if (reduceMotion) { toggle.style.display = "none"; canvas.style.display = "none"; }
  else if (enabled) start(); else canvas.style.display = "none";
})();
