// cluring.com: the few things that need script. No libraries.
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saver = !!(navigator.connection && navigator.connection.saveData);
  var root = document.documentElement;

  // Silent loops: play only while on screen, never with reduced motion or data saver; one pause button each.
  document.querySelectorAll("video[data-loop]").forEach(function (video) {
    var button = document.querySelector('[data-pause-for="' + video.id + '"]');
    var wanted = !reduce && !saver;
    function label() {
      if (!button) { return; }
      button.classList.toggle("is-paused", video.paused);
      button.setAttribute("aria-label", video.paused ? "Play the video" : "Pause the video");
    }
    function play() { var p = video.play(); if (p && p.catch) { p.catch(label); } }
    video.addEventListener("play", label);
    video.addEventListener("pause", label);
    if (button) {
      button.hidden = false;
      button.addEventListener("click", function (e) {
        e.preventDefault(); e.stopPropagation();
        wanted = video.paused;
        if (wanted) { play(); } else { video.pause(); }
      });
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) { if (entry.isIntersecting && wanted) { play(); } else { video.pause(); } });
      }, { threshold: 0.15 }).observe(video);
    } else if (wanted) { play(); }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { video.pause(); } else if (wanted) { play(); }
    });
    label();
  });

  // The front page's top bar: hidden until the pointer comes near the top of the window.
  if (root.dataset.page === "home" && window.matchMedia("(hover: hover)").matches) {
    var bar = document.querySelector(".bar"), hideTimer = 0, near = 80;
    document.addEventListener("mousemove", function (e) {
      var inBar = root.dataset.bar === "on" && bar && e.clientY <= bar.offsetHeight + 24;
      if (e.clientY <= near || inBar) {
        clearTimeout(hideTimer); hideTimer = 0;
        root.dataset.bar = "on";
      } else if (root.dataset.bar === "on" && !hideTimer) {
        hideTimer = setTimeout(function () { hideTimer = 0; delete root.dataset.bar; }, 260);
      }
    }, { passive: true });
    document.documentElement.addEventListener("mouseleave", function () { delete root.dataset.bar; });
  }

  // The gallery: thumbnails choose the large picture, arrows step through, and the pictures cross-fade.
  document.querySelectorAll("[data-gallery]").forEach(function (gallery) {
    var thumbs = Array.prototype.slice.call(gallery.querySelectorAll(".g-thumbs button"));
    var layers = gallery.querySelectorAll(".g-layer");
    var count = gallery.querySelector(".g-count span");
    var row = gallery.querySelector(".g-thumbs");
    var index = 0, token = 0, front = 0;

    function reveal(i) {
      var t = thumbs[i], mine = ++token, back = layers[1 - front];
      var img = back.querySelector(".g-img"), blur = back.querySelector(".g-back");
      back.classList.toggle("is-contain", t.dataset.fit === "contain");
      img.alt = t.dataset.alt || "";
      img.sizes = "(min-width: 1800px) 1600px, 92vw";
      img.srcset = t.dataset.srcset;
      img.src = t.dataset.mid;
      blur.src = t.dataset.mid;
      var ready = img.decode ? img.decode() : Promise.resolve();
      ready.catch(function () {}).then(function () {
        if (mine !== token) { return; }
        back.classList.add("is-on"); back.removeAttribute("aria-hidden");
        layers[front].classList.remove("is-on"); layers[front].setAttribute("aria-hidden", "true");
        front = 1 - front;
      });
    }
    function show(i, focus) {
      i = (i + thumbs.length) % thumbs.length;
      if (i === index) { return; }
      index = i;
      thumbs.forEach(function (b, n) { b.setAttribute("aria-pressed", n === i ? "true" : "false"); });
      if (count) { count.textContent = String(i + 1); }
      if (focus) { thumbs[i].focus({ preventScroll: true }); }
      if (row.scrollWidth > row.clientWidth + 2) {
        var li = thumbs[i].parentNode;
        row.scrollTo({ left: li.offsetLeft - (row.clientWidth - li.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
      }
      reveal(i);
    }
    thumbs.forEach(function (b, n) { b.addEventListener("click", function () { show(n, false); }); });
    gallery.querySelector(".g-prev").addEventListener("click", function () { show(index - 1, false); });
    gallery.querySelector(".g-next").addEventListener("click", function () { show(index + 1, false); });
    gallery.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") { return; }
      e.preventDefault();
      show(index + (e.key === "ArrowLeft" ? -1 : 1), thumbs.indexOf(document.activeElement) >= 0);
    });
  });
})();

// Under construction: show the notice once per visit (sessionStorage, no cookies); the tag opens it again.
(function () {
  "use strict";
  var dialog = document.getElementById("wip");
  if (!dialog || typeof dialog.showModal !== "function") { return; }
  var key = "cluring-wip-seen";
  function open() { if (!dialog.open) { dialog.showModal(); } }
  var seen = false;
  try { seen = sessionStorage.getItem(key) === "1"; } catch (e) { /* storage blocked: show it */ }
  if (!seen) { open(); }
  dialog.addEventListener("close", function () { try { sessionStorage.setItem(key, "1"); } catch (e) { /* fine */ } });
  dialog.addEventListener("click", function (e) { if (e.target === dialog) { dialog.close(); } });
  document.querySelectorAll("[data-wip-open]").forEach(function (b) { b.addEventListener("click", open); });
})();
