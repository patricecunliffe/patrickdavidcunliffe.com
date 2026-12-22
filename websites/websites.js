/* Enquiry form.
   To receive enquiries in an inbox: create a form at a form service (for example Formspree),
   then put its address in data-endpoint on the <form> in index.html.
   Until then, the form opens an email to the fallback address instead. */
const form = document.getElementById("enquiry-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = new FormData(form);
  if (data.get("_gotcha")) return; // spam trap
  const endpoint = form.dataset.endpoint;

  if (endpoint) {
    status.textContent = "Sending...";
    try {
      const response = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("failed");
      form.reset();
      status.textContent = "Thanks, your enquiry is in. I'll reply within a couple of business days.";
    } catch (error) {
      status.textContent = "Sorry, that didn't send. Please email " + form.dataset.fallbackEmail + " instead.";
    }
    return;
  }

  const body = ["Name: " + data.get("name"), "Email: " + data.get("email"), "Business: " + data.get("business"),
    "Website: " + (data.get("website") || "none"), "", "What I need:", data.get("need")].join("\n");
  window.location.href = "mailto:" + form.dataset.fallbackEmail +
    "?subject=" + encodeURIComponent("PDC Studio enquiry: " + data.get("business")) +
    "&body=" + encodeURIComponent(body);
  status.textContent = "Your email app should open with your enquiry ready to send.";
});
