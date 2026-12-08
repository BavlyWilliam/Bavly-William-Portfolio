/*
  Navigation behaviour: the glass bar's scrolled state, the active-section
  indicator (which can be dragged between sections on desktop) and the
  mobile menu.

  Progressive enhancement: without this script the bar still works. Every
  link shows inline at every width and goes to the same place.
*/
(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var bar = header && header.querySelector(".site-header__inner");
  var nav = header && header.querySelector(".site-nav");
  var toggle = header && header.querySelector(".nav-toggle");
  if (!header || !bar || !nav) return;

  var mobile = window.matchMedia("(max-width: 48rem)");
  var links = Array.prototype.slice.call(nav.querySelectorAll("a[href]"));

  header.classList.add("js-nav");

  /* ---------- Active section ---------- */

  // The sliding pill behind the current link (desktop only)
  var indicator = document.createElement("span");
  indicator.className = "site-nav__indicator";
  indicator.setAttribute("aria-hidden", "true");
  nav.insertBefore(indicator, nav.firstChild);

  // Links that point to a section on this page ("#work"), paired with that section
  var targets = [];
  links.forEach(function (a) {
    var href = a.getAttribute("href") || "";
    if (href.charAt(0) !== "#" || href.length < 2) return;
    var section = document.getElementById(href.slice(1));
    if (section) targets.push({ link: a, section: section });
  });
  // On a case-study page nothing above the contact band has a link of its own,
  // so the link marked data-nav-default (Work) stays current there.
  var fallback = nav.querySelector("[data-nav-default]");

  var current = null;
  var lockUntil = 0;
  var drag = null; // set while the indicator is being dragged (desktop)
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function isDragging() {
    return !!(drag && drag.active);
  }

  function isShown(el) {
    return !el.hidden && el.getClientRects().length > 0;
  }

  function pickActive() {
    var visible = targets.filter(function (t) { return isShown(t.section) && isShown(t.link); });
    if (!visible.length) return fallback;
    // At the very bottom the last section wins, even if it is too short to reach the line
    var doc = document.documentElement;
    if (window.innerHeight + window.scrollY >= doc.scrollHeight - 2) return visible[visible.length - 1].link;
    // Otherwise: the last section whose top has passed a line a third of the way down the screen
    var line = bar.getBoundingClientRect().bottom + window.innerHeight * 0.3;
    var found = null;
    visible.forEach(function (t) {
      if (t.section.getBoundingClientRect().top <= line) found = t.link;
    });
    return found || fallback;
  }

  function moveIndicator() {
    if (isDragging()) return; // the pointer places it while dragging
    var show = current && !current.classList.contains("site-nav__cta") && !mobile.matches;
    if (!show) {
      indicator.classList.remove("is-visible");
      return;
    }
    var wasHidden = !indicator.classList.contains("is-visible");
    // Appearing from nothing: jump straight to the link, then fade in, instead of sliding from the left
    if (wasHidden) indicator.classList.add("no-slide");
    indicator.style.setProperty("--x", current.offsetLeft + "px");
    indicator.style.setProperty("--w", current.offsetWidth + "px");
    if (wasHidden) {
      void indicator.offsetWidth; // apply the position before the transitions come back
      indicator.classList.remove("no-slide");
    }
    indicator.classList.add("is-visible");
  }

  function setActive(link) {
    if (link === current) return;
    if (current) current.removeAttribute("aria-current");
    current = link || null;
    if (current) current.setAttribute("aria-current", "true");
    moveIndicator();
  }

  function update() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
    if (!isDragging() && Date.now() >= lockUntil) setActive(pickActive());
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      update();
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  // A smooth scroll has finished: let the scroll position decide again
  window.addEventListener("scrollend", function () {
    lockUntil = 0;
    update();
  });
  // Link widths change when the fonts arrive or a hidden link appears
  if (window.ResizeObserver) new ResizeObserver(moveIndicator).observe(nav);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveIndicator);

  /* ---------- Mobile menu ---------- */

  function isOpen() {
    return header.classList.contains("is-open");
  }

  function openMenu() {
    header.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
  }

  function closeMenu(returnFocus) {
    if (!isOpen()) return;
    header.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    if (returnFocus) toggle.focus();
  }

  if (toggle) {
    toggle.hidden = false;
    toggle.addEventListener("click", function () {
      if (isOpen()) closeMenu(false);
      else openMenu();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isOpen()) closeMenu(true);
    });
    // A tap anywhere outside the bar and its menu closes it
    document.addEventListener("click", function (event) {
      if (isOpen() && !bar.contains(event.target)) closeMenu(false);
    });
    // Tabbing out of the menu closes it
    header.addEventListener("focusout", function (event) {
      if (isOpen() && event.relatedTarget && !header.contains(event.relatedTarget)) closeMenu(false);
    });
  }

  // Switching between phone and desktop layouts: close the menu, re-place the pill
  function onLayoutChange() {
    closeMenu(false);
    moveIndicator();
  }
  if (mobile.addEventListener) mobile.addEventListener("change", onLayoutChange);
  else if (mobile.addListener) mobile.addListener(onLayoutChange);

  /* ---------- Dragging the indicator (desktop) ----------
     Press on any link and slide sideways: the glass pill follows the pointer, and
     the page scrolls to each section as the pill passes over its link. Let go and
     the pill settles on the nearest link. A press without a slide stays a normal click. */

  var DRAG_START_PX = 6;
  var justDragged = false;

  function shownLinks() {
    return links.filter(isShown);
  }

  // The link nearest to a point on the bar (x measured from the nav's left edge)
  function linkAt(x) {
    var best = null;
    var bestDist = Infinity;
    shownLinks().forEach(function (a) {
      var left = a.offsetLeft;
      var right = left + a.offsetWidth;
      var dist = x < left ? left - x : x > right ? x - right : 0;
      if (dist < bestDist) {
        bestDist = dist;
        best = a;
      }
    });
    return best;
  }

  // Go to a link's section. Links to another page are only followed when the drag ends.
  function goTo(link, final) {
    var href = link.getAttribute("href") || "";
    if (href.charAt(0) === "#") {
      var section = document.getElementById(href.slice(1));
      if (!section) return;
      section.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
      if (window.history && window.history.replaceState) window.history.replaceState(null, "", href);
    } else if (final) {
      window.location.href = link.href;
    }
  }

  function placeLens(clientX) {
    var list = shownLinks();
    if (!list.length) return null;
    var x = clientX - nav.getBoundingClientRect().left;
    var target = linkAt(x);
    var w = target.offsetWidth;
    var first = list[0];
    var last = list[list.length - 1];
    var min = first.offsetLeft;
    var max = last.offsetLeft + last.offsetWidth - w;
    var left = Math.min(max, Math.max(min, x - w / 2));
    indicator.style.setProperty("--x", left + "px");
    indicator.style.setProperty("--w", w + "px");
    return target;
  }

  nav.addEventListener("pointerdown", function (event) {
    if (mobile.matches || event.button !== 0 || !event.isPrimary) return;
    var a = event.target.closest ? event.target.closest("a[href]") : null;
    if (!a || !nav.contains(a)) return;
    drag = { id: event.pointerId, startX: event.clientX, active: false, target: null };
  });

  nav.addEventListener("pointermove", function (event) {
    if (!drag || event.pointerId !== drag.id) return;
    if (!drag.active) {
      if (Math.abs(event.clientX - drag.startX) < DRAG_START_PX) return;
      drag.active = true;
      try { nav.setPointerCapture(event.pointerId); } catch (e) { /* pointer already gone */ }
      nav.classList.add("is-dragging");
      indicator.classList.remove("no-slide");
      indicator.classList.add("is-visible");
    }
    event.preventDefault();
    var target = placeLens(event.clientX);
    if (target && target !== drag.target) {
      drag.target = target;
      setActive(target);
      goTo(target, false);
    }
  });

  function endDrag(event) {
    if (!drag || event.pointerId !== drag.id) return;
    var wasActive = drag.active;
    var target = drag.target;
    var cancelled = event.type === "pointercancel";
    drag = null;
    if (!wasActive) return; // a plain click: the link does its normal job
    nav.classList.remove("is-dragging");
    // The click that follows this release must not trigger the link under the pointer
    justDragged = true;
    window.setTimeout(function () { justDragged = false; }, 0);
    // Settle on the chosen link; the scroll spy waits until the smooth scroll ends
    lockUntil = Date.now() + 1200;
    moveIndicator();
    if (target && !cancelled) goTo(target, true);
  }
  nav.addEventListener("pointerup", endDrag);
  nav.addEventListener("pointercancel", endDrag);

  nav.addEventListener("click", function (event) {
    if (!justDragged) return;
    justDragged = false;
    event.preventDefault();
    event.stopPropagation();
  }, true);

  // Stop the browser's own "drag this link" behaviour, which would cancel ours
  nav.addEventListener("dragstart", function (event) {
    event.preventDefault();
  });

  /* ---------- Clicking a link ---------- */

  links.forEach(function (a) {
    a.addEventListener("click", function () {
      var isTarget = targets.some(function (t) { return t.link === a; });
      if (isTarget) {
        // Go straight to the clicked link instead of sliding through every section on the way.
        // The lock ends when the smooth scroll does (or after 1.2s where scrollend is missing).
        setActive(a);
        lockUntil = Date.now() + 1200;
      }
      closeMenu(false);
    });
  });

  update();
})();
