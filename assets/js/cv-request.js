/* CV page "Request CV" section (_includes/cv-request.html).
   - The form starts hidden behind a "Request a copy" button (a deliberate
     extra step); without JS the form simply shows.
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
  open.addEventListener("click", function () {
    form.hidden = false;
    open.hidden = true;
    open.setAttribute("aria-expanded", "true");
    var first = form.querySelector("input[name=name]");
    if (first) first.focus();
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    submit.disabled = true;
    status.textContent = "Sending…";
    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    }).then(function (response) {
      if (!response.ok) throw new Error("status " + response.status);
      var done = document.createElement("p");
      done.className = "cv-request-done";
      done.setAttribute("role", "status");
      done.textContent = "Thank you. Your request has been sent, and a reply will follow by email.";
      form.replaceWith(done);
    }).catch(function () {
      submit.disabled = false;
      status.textContent = "The request could not be sent. Please try again later, or use the email address under Contact.";
    });
  });
})();
