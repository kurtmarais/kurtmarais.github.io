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
  function applyTheme(on, toggle) {
    function flip() {
      window.siteSetTheme(on);
      toggles.forEach(function (other) { other.checked = on; });
    }
    if (!document.startViewTransition || reduceMotion.matches) { flip(); return; }
    var root = document.documentElement;
    var knob = toggle.parentNode.querySelector(".theme-knob");
    if (knob) knob.style.viewTransitionName = "theme-knob";
    var transition = document.startViewTransition(function () {
      root.classList.add("theme-switching");
      flip();
    });
    transition.finished.finally(function () {
      root.classList.remove("theme-switching");
      if (knob) knob.style.viewTransitionName = "";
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

    // The panel is fixed to the screen with its top on the header's
    // bottom edge. While it is open the page cannot scroll (html gets
    // .menu-locked), so the header never moves under it: no bounce at the
    // top or bottom of the page on phones, and the column never covers the
    // header line. The scrollbar's width is added back as padding on wider
    // screens so the page doesn't shift sideways.
    var header = document.querySelector(".site-header");
    var root = document.documentElement;
    function placeMenu() {
      if (!header) return;
      var bottom = Math.max(header.getBoundingClientRect().bottom, 0);
      mobileNavigation.style.setProperty("--menu-top", bottom + "px");
    }

    function setMenu(open) {
      if (open) {
        var scrollbar = window.innerWidth - root.clientWidth;
        if (scrollbar > 0) document.body.style.paddingRight = scrollbar + "px";
        root.classList.add("menu-locked");
        placeMenu();
      } else {
        root.classList.remove("menu-locked");
        document.body.style.paddingRight = "";
      }
      mobileNavigation.classList.toggle("open", open);
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    }
    window.siteSetMenu = setMenu;

    window.addEventListener("resize", function () {
      if (mobileNavigation.classList.contains("open")) placeMenu();
    }, { passive: true });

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
