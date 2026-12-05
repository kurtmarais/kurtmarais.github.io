document.addEventListener("DOMContentLoaded", function () {

  /* DARK MODE */

  const toggles = document.querySelectorAll(
    "#dark-mode-toggle, #dark-mode-toggle-desktop"
  );

  /* The theme itself is applied before first paint by the inline script at
     the top of <body> (_layouts/default.html): light by default, dark when
     the visitor chose it with the toggle. Here the toggles are synced to it. */
  toggles.forEach(function (toggle) {
    toggle.checked = document.body.classList.contains("dark-mode");
  });

  /* Crossfade the page between themes (THEME FADE in main.scss) where
     the browser supports View Transitions and motion is welcome; otherwise
     switch at once. The knob of the toggle that was used is named for the
     transition so it slides on top of the fade. */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var VEIL_LIFT_MS = 100; // half of $themeFade (0.2s) in main.scss

  /* iPhone Safari colours its toolbars (back, forward, share, tabs) from the
     page, but doesn't look again after a theme switch until something on
     the page changes, e.g. the menu's fixed tint appearing. So after each
     switch, a full-screen fixed layer in the new page colour (all but
     invisible) is shown for a moment, which makes Safari take the colour
     again. */
  function refreshToolbars() {
    var layer = document.createElement("div");
    layer.setAttribute("aria-hidden", "true");
    layer.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:-1;opacity:0.01;background:" +
      getComputedStyle(document.documentElement).backgroundColor;
    document.body.appendChild(layer);
    setTimeout(function () { layer.remove(); }, 300);
  }
  function applyTheme(on, toggle) {
    function flip() {
      window.siteSetTheme(on);
      toggles.forEach(function (other) { other.checked = on; });
    }
    if (!document.startViewTransition || reduceMotion.matches) {
      flip();
      refreshToolbars();
      return;
    }
    var root = document.documentElement;
    var knob = toggle.parentNode.querySelector(".theme-knob");
    if (knob) knob.style.viewTransitionName = "theme-knob";
    // With the mobile menu open, the crossfade's snapshots leave out the
    // menu's backdrop blur, so the page's text would show clearly through
    // it. html.menu-veil makes the menu nearly opaque at the start of the
    // fade (on at once, before the first snapshot); halfway through
    // (VEIL_LIFT_MS, half of the 0.2s fade) it drops straight to the new
    // theme's level, 86% light / 94% dark (owner's choice), so the menu
    // has its final translucency by the time the fade ends. The "after"
    // side of the fade is live, so the change shows during it.
    var menu = document.querySelector(".mobile-navigation");
    var veil = menu && menu.classList.contains("open");
    if (veil) root.classList.add("menu-veil");
    var transition = document.startViewTransition(function () {
      root.classList.add("theme-switching");
      flip();
    });
    if (veil) {
      transition.ready.then(function () {
        setTimeout(function () { root.classList.remove("menu-veil"); }, VEIL_LIFT_MS);
      }).catch(function () {});
    }
    transition.finished.finally(function () {
      root.classList.remove("theme-switching", "menu-veil");
      if (knob) knob.style.viewTransitionName = "";
      refreshToolbars();
    });
  }

  toggles.forEach(function (toggle) {
    toggle.addEventListener("change", function () {
      var on = toggle.checked;
      applyTheme(on, toggle);
      try { localStorage.setItem("darkMode", on ? "enabled" : "disabled"); } catch (e) {}
    });
  });


  /* MOBILE MENU */

  const menuToggle = document.querySelector(".mobile-menu-toggle");
  const mobileNavigation = document.querySelector(".mobile-navigation");

  if (menuToggle && mobileNavigation) {

    // The page stays scrollable while the menu is open. On phones the
    // column hangs from the sticky header (CSS), so they move together;
    // these values only size it: --menu-right reaches the screen's right
    // edge, --menu-header-h sets its height to the bottom of the screen.
    // On wider screens the column is fixed, with --menu-top on the
    // header's bottom edge, re-measured on scroll (header scrolls away
    // there, and the column then rises to the top of the screen).
    var header = document.querySelector(".site-header");
    var root = document.documentElement;
    function placeMenu() {
      if (!header) return;
      var r = header.getBoundingClientRect();
      mobileNavigation.style.setProperty("--menu-top", Math.max(r.bottom, 0) + "px");
      mobileNavigation.style.setProperty("--menu-right", (root.clientWidth - r.right) + "px");
      mobileNavigation.style.setProperty("--menu-header-h", r.height + "px");
    }

    function setMenu(open) {
      // Start at the top of the list each time it opens.
      if (open) { placeMenu(); mobileNavigation.scrollTop = 0; }
      mobileNavigation.classList.toggle("open", open);
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    }
    window.siteSetMenu = setMenu;

    ["scroll", "resize"].forEach(function (type) {
      window.addEventListener(type, function () {
        if (mobileNavigation.classList.contains("open")) placeMenu();
      }, { passive: true });
    });

    menuToggle.addEventListener("click", function () {
      setMenu(!mobileNavigation.classList.contains("open"));
    });

    // Close on the tint around the panel, on Escape, and after a link is
    // followed (an in-page link such as #contact would otherwise leave it
    // open).
    var scrim = document.querySelector(".mobile-nav-scrim");
    if (scrim) scrim.addEventListener("click", function () { setMenu(false); });
    mobileNavigation.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mobileNavigation.classList.contains("open")) {
        setMenu(false);
        menuToggle.focus();
      }
    });

  }

});
