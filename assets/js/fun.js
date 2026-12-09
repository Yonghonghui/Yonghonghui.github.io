// Playful touches for the site: oscilloscope hero, typewriter, counters,
// scroll reveal, card tilt and a rocket easter egg.
// Every animation is skipped when the user prefers reduced motion.
(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function themeColor() {
    var c = getComputedStyle(document.documentElement).getPropertyValue("--global-theme-color").trim();
    return c || "#b509ac";
  }

  // ---------------------------------------------------------------------------
  // Oscilloscope: scrolling synthetic neural trace (LFP-like wave + spikes)
  // ---------------------------------------------------------------------------
  function initScope() {
    var canvas = document.getElementById("scope-canvas");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var dpr = Math.max(1, window.devicePixelRatio || 1);
    var w = 0,
      h = 0,
      samples = [],
      t = 0,
      spikeLeft = 0,
      visible = true;

    function resize() {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      while (samples.length < w) samples.push(next());
      if (samples.length > w) samples = samples.slice(samples.length - w);
    }

    // Spike waveform shape: quick negative dip, then a positive overshoot
    var spikeShape = [0.15, -0.35, -1.0, -0.55, 0.35, 0.55, 0.4, 0.22, 0.1];

    function next() {
      t += 1;
      var v = 0.16 * Math.sin(t * 0.045) + 0.09 * Math.sin(t * 0.13 + 1.3) + 0.05 * Math.sin(t * 0.31) + (Math.random() - 0.5) * 0.08;
      if (spikeLeft > 0) {
        v += spikeShape[spikeShape.length - spikeLeft] * 0.75;
        spikeLeft -= 1;
      } else if (Math.random() < 0.012) {
        spikeLeft = spikeShape.length;
      }
      return v;
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      var color = themeColor();

      // Grid
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(128,128,128,0.18)";
      ctx.beginPath();
      var step = h / 4;
      for (var y = 0; y <= h; y += step) {
        ctx.moveTo(0, Math.round(y) + 0.5);
        ctx.lineTo(w, Math.round(y) + 0.5);
      }
      for (var x = 0; x <= w; x += step) {
        ctx.moveTo(Math.round(x) + 0.5, 0);
        ctx.lineTo(Math.round(x) + 0.5, h);
      }
      ctx.stroke();

      // Trace
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 6;
      ctx.beginPath();
      var mid = h / 2;
      for (var i = 0; i < samples.length; i++) {
        var py = mid - samples[i] * (h * 0.42);
        if (i === 0) ctx.moveTo(i, py);
        else ctx.lineTo(i, py);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Leading dot
      var last = samples[samples.length - 1] || 0;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(samples.length - 1, mid - last * (h * 0.42), 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    function loop() {
      if (visible) {
        for (var k = 0; k < 2; k++) {
          samples.push(next());
          samples.shift();
        }
        draw();
      }
      window.requestAnimationFrame(loop);
    }

    resize();
    draw();
    window.addEventListener("resize", function () {
      resize();
      draw();
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
      }).observe(canvas);
    }

    // Redraw on light/dark toggle so the trace picks up the new color
    new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    if (!reduceMotion) window.requestAnimationFrame(loop);
  }

  // ---------------------------------------------------------------------------
  // Typewriter
  // ---------------------------------------------------------------------------
  function initTyper() {
    var el = document.getElementById("typer");
    if (!el) return;
    var words;
    try {
      words = JSON.parse(el.getAttribute("data-words"));
    } catch (e) {
      return;
    }
    if (!words || !words.length) return;
    if (reduceMotion) {
      el.textContent = words[0];
      return;
    }
    var wi = 0,
      ci = 0,
      deleting = false;
    el.textContent = "";

    function tick() {
      var word = Array.from(words[wi]);
      if (!deleting) {
        ci += 1;
        el.textContent = word.slice(0, ci).join("");
        if (ci >= word.length) {
          deleting = true;
          return setTimeout(tick, 1600);
        }
        return setTimeout(tick, 70);
      }
      ci -= 1;
      el.textContent = word.slice(0, ci).join("");
      if (ci <= 0) {
        deleting = false;
        wi = (wi + 1) % words.length;
        return setTimeout(tick, 300);
      }
      setTimeout(tick, 35);
    }
    tick();
  }

  // ---------------------------------------------------------------------------
  // Count-up numbers
  // ---------------------------------------------------------------------------
  function initCounters() {
    var els = document.querySelectorAll(".count[data-to]");
    if (!els.length || reduceMotion || !("IntersectionObserver" in window)) return;

    function run(el) {
      var to = parseFloat(el.getAttribute("data-to"));
      var dec = parseInt(el.getAttribute("data-decimals") || "0", 10);
      var start = null,
        dur = 1400;
      function frame(ts) {
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (to * eased).toFixed(dec);
        if (p < 1) window.requestAnimationFrame(frame);
      }
      window.requestAnimationFrame(frame);
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            run(e.target);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    els.forEach(function (el) {
      el.textContent = (0).toFixed(parseInt(el.getAttribute("data-decimals") || "0", 10));
      io.observe(el);
    });
  }

  // ---------------------------------------------------------------------------
  // Scroll reveal
  // ---------------------------------------------------------------------------
  function initReveal() {
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    var targets = document.querySelectorAll(
      ".post article h2, .interest-card, .stat, .journey-node, .projects .card, .repo-card, .skill-group, .about-quote, .cv .card"
    );
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            var t = e.target;
            t.classList.add("is-revealed");
            io.unobserve(t);
            // Drop the stagger delay afterwards so hover/tilt stay snappy
            setTimeout(function () {
              t.style.transitionDelay = "";
            }, 900);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    targets.forEach(function (el, i) {
      // Skip anything already on screen so the first paint never flashes
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) return;
      el.classList.add("reveal");
      el.style.transitionDelay = (i % 3) * 80 + "ms";
      io.observe(el);
    });
  }

  // ---------------------------------------------------------------------------
  // 3D tilt on project cards (pointer devices only)
  // ---------------------------------------------------------------------------
  function initTilt() {
    if (reduceMotion || !window.matchMedia("(hover: hover)").matches) return;
    document.querySelectorAll(".projects .card, .repo-card, .interest-card").forEach(function (card) {
      card.classList.add("tilt");
      card.addEventListener("mousemove", function (ev) {
        var r = card.getBoundingClientRect();
        var px = (ev.clientX - r.left) / r.width - 0.5;
        var py = (ev.clientY - r.top) / r.height - 0.5;
        card.style.transform = "perspective(800px) rotateX(" + (-py * 6).toFixed(2) + "deg) rotateY(" + (px * 6).toFixed(2) + "deg) translateY(-4px)";
        card.style.setProperty("--glare-x", ((px + 0.5) * 100).toFixed(1) + "%");
        card.style.setProperty("--glare-y", ((py + 0.5) * 100).toFixed(1) + "%");
      });
      card.addEventListener("mouseleave", function () {
        card.style.transform = "";
      });
    });
  }

  // ---------------------------------------------------------------------------
  // Rocket easter egg: click any .launch or type the Konami code
  // ---------------------------------------------------------------------------
  var launching = false;
  function launchRocket() {
    if (launching || reduceMotion) return;
    launching = true;
    var rocket = document.createElement("div");
    rocket.className = "rocket-fly";
    rocket.textContent = "🚀";
    rocket.setAttribute("aria-hidden", "true");
    document.body.appendChild(rocket);

    var startX = window.innerWidth * 0.1,
      startY = window.innerHeight + 40;
    var endX = window.innerWidth * 0.9,
      endY = -80;
    var start = null,
      dur = 2200,
      lastPuff = 0;

    function frame(ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var e = p * p; // accelerate like a real launch
      var x = startX + (endX - startX) * e;
      var y = startY + (endY - startY) * e + Math.sin(p * Math.PI) * -60;
      rocket.style.transform = "translate(" + x + "px," + y + "px)";
      if (ts - lastPuff > 40 && p < 0.95) {
        lastPuff = ts;
        var puff = document.createElement("div");
        puff.className = "rocket-puff";
        puff.style.left = x + 6 + "px";
        puff.style.top = y + 34 + "px";
        document.body.appendChild(puff);
        setTimeout(function () {
          puff.remove();
        }, 1200);
      }
      if (p < 1) window.requestAnimationFrame(frame);
      else {
        rocket.remove();
        launching = false;
      }
    }
    window.requestAnimationFrame(frame);
  }

  function initEasterEgg() {
    document.querySelectorAll(".launch").forEach(function (el) {
      el.addEventListener("click", launchRocket);
      el.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          launchRocket();
        }
      });
    });
    var code = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
    var pos = 0;
    document.addEventListener("keydown", function (ev) {
      var key = ev.key && ev.key.length === 1 ? ev.key.toLowerCase() : ev.key;
      pos = key === code[pos] ? pos + 1 : key === code[0] ? 1 : 0;
      if (pos === code.length) {
        pos = 0;
        launchRocket();
      }
    });
  }

  function init() {
    initScope();
    initTyper();
    initCounters();
    initReveal();
    initTilt();
    initEasterEgg();
    if (window.console) {
      console.log("%c🚀 Hi there, curious engineer! Thanks for peeking under the hood. Let's talk: honghui25@g.ucla.edu", "color:" + themeColor() + ";font-size:13px;font-weight:bold");
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
