(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;

  var status = document.getElementById("contact-form-status");
  var button = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    status.textContent = "";
    status.removeAttribute("data-state");
    button.disabled = true;
    form.setAttribute("aria-busy", "true");

    try {
      var response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });
      var result = await response.json();
      if (!response.ok) throw new Error(result.error || "Your enquiry could not be sent. Please try again.");
      status.dataset.state = "success";
      status.textContent = result.message;
      form.reset();
    } catch (error) {
      status.dataset.state = "error";
      status.textContent = error.message || "Unable to reach the contact service. Please try again.";
    } finally {
      button.disabled = false;
      form.removeAttribute("aria-busy");
    }
  });
})();
