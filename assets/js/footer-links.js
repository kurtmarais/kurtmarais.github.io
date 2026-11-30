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
  Footer, 768px and up: the name sits left, the page links in the middle
  and the social icons right, in one row. If the icons would wrap onto a
  second line there, or the name would break onto two lines, the footer
  gets `.is-stacked`: the name centres above the links and the icons take
  their own centred row under them, as on phones. Measured, not a fixed
  width, so it stays right when links or icons are added. Re-checked on
  resize, after fonts load and after the icon script swaps <i> for <svg>.
*/
(function () {
  var row = document.querySelector(".footer-row");
  var icons = document.querySelector(".social-media-icons");
  var brand = row && row.querySelector(".footer-brand");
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

  // The name breaks onto two lines when it is taller than one line of text.
  function brandWrapped() {
    if (!brand) return false;
    var line = parseFloat(getComputedStyle(brand).lineHeight) || 20;
    return brand.getBoundingClientRect().height > line * 1.5;
  }

  function evaluate() {
    row.classList.remove("is-stacked");
    if (window.innerWidth >= 768 && (wrapped() || brandWrapped())) row.classList.add("is-stacked");
  }

  evaluate();
  window.addEventListener("load", evaluate);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(evaluate);
  if (window.ResizeObserver) new ResizeObserver(evaluate).observe(row);
  else window.addEventListener("resize", evaluate);
})();
