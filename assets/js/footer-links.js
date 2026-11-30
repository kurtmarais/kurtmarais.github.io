const currentPageFooterLinks = document.querySelectorAll(".footer-link.is-current");

currentPageFooterLinks.forEach(function (link) {
  link.addEventListener("click", function (event) {

    event.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });
});

/*
  Footer social icons, 768px and up: they sit in the grid's right-hand
  column, beside the page links. If they would wrap onto a second line
  there, the footer gets `.socials-below` and the icons move to their own
  centred row under the page links, as on phones. Measured, not a fixed
  width, so it stays right when links or icons are added. Re-checked on
  resize, after fonts load and after the icon script swaps <i> for <svg>.
*/
(function () {
  var row = document.querySelector(".footer-row");
  var icons = document.querySelector(".social-media-icons");
  if (!row || !icons) return;

  function wrapped() {
    var items = icons.querySelectorAll("a");
    if (items.length < 2) return false;
    var top = items[0].offsetTop;
    for (var i = 1; i < items.length; i++) {
      if (Math.abs(items[i].offsetTop - top) > 2) return true;
    }
    return false;
  }

  function evaluate() {
    row.classList.remove("socials-below");
    if (window.innerWidth >= 768 && wrapped()) row.classList.add("socials-below");
  }

  evaluate();
  window.addEventListener("load", evaluate);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(evaluate);
  if (window.ResizeObserver) new ResizeObserver(evaluate).observe(row);
  else window.addEventListener("resize", evaluate);
})();
