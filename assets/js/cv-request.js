/* CV page "Request CV" section (_includes/cv-request.html).
   - The form starts hidden behind a "Request a copy" button (a deliberate
     extra step); without JS the form simply shows. Arriving via
     /cv/#cv-request opens it.
   - Opening it moves focus to the form itself (tabindex -1), never to a
     field: focusing the Title select made phones pop its list open, and
     the owner wants every field to respond only when clicked. Keyboard
     users press Tab once to reach Title.
   - Submits to Formspree with fetch, so the visitor stays on the page; on
     success the form is replaced by a thank-you line. On failure it says
     so and points to the contact email. */
(function () {
  "use strict";
  var form = document.getElementById("cv-request-form");
  var open = document.querySelector(".cv-request-open");
  if (!form || !open) return;

  var status = form.querySelector(".cv-request-status");
  var submit = form.querySelector(".cv-request-submit");

  form.hidden = true;
  open.hidden = false;
  function reveal(focus) {
    form.hidden = false;
    open.hidden = true;
    open.setAttribute("aria-expanded", "true");
    if (focus) form.focus({ preventScroll: true });
  }
  open.addEventListener("click", function () { reveal(true); });

  // Arriving on /cv/#cv-request (or following such a link while on the CV
  // page) opens the form.
  function fromHash() {
    if (location.hash === "#cv-request") {
      reveal(false);
      document.getElementById("cv-request").scrollIntoView();
    }
  }
  fromHash();
  window.addEventListener("hashchange", fromHash);

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    submit.disabled = true;
    status.textContent = "Sending…";
    form.querySelectorAll(".cv-field-error").forEach(function (el) { el.textContent = ""; });
    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    }).then(function (response) {
      if (!response.ok) {
        // Formspree answers {"errors":[{"field":"email","message":"..."}]}
        // for problems it can name; show those beside the field.
        return response.json().catch(function () { return {}; }).then(function (data) {
          var shown = false;
          (data.errors || []).forEach(function (err) {
            var slot = err.field && form.querySelector('[data-error-for="' + err.field + '"]');
            if (slot) { slot.textContent = err.message; shown = true; }
          });
          throw new Error(shown ? "field" : "status " + response.status);
        });
      }
      var done = document.createElement("p");
      done.className = "cv-request-done";
      done.setAttribute("role", "status");
      done.textContent = "Thank you. Your request has been sent, and a reply will follow by email.";
      form.replaceWith(done);
    }).catch(function (err) {
      submit.disabled = false;
      status.textContent = err && err.message === "field"
        ? "Please check the highlighted field."
        : "The request could not be sent. Please try again later, or use the email address under Contact.";
    });
  });
})();
