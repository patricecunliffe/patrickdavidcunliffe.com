/* Enquiry form.
   Submissions go to the address in data-endpoint on the <form> in index.html (Web3Forms, which emails them on; the access key is a hidden field in the form).
   If the key is still the placeholder, the form opens an email to data-fallback-email instead. */
const form = document.getElementById("enquiry-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = new FormData(form);
  if (data.get("botcheck")) return; // spam trap
  const endpoint = String(data.get("access_key")).startsWith("YOUR_") ? "" : form.dataset.endpoint;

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
