alert("JavaScript is connected!");
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  console.log("JS Loaded", hamburger, navLinks);

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      console.log("Menu toggled");
    });
  } else {
    console.error("Elements not found");
  }
});

// Form submit handler (optional) - example using fetch to web3forms
const contactForm = document.querySelector("#contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = new FormData(contactForm);
    // Replace ACCESS_KEY with your Web3Forms access key or swap for formsubmit.co
    const accessKey = "YOUR_WEB3FORMS_ACCESS_KEY";
    const payload = { access_key: accessKey };
    data.forEach((v, k) => {
      payload[k] = v;
    });
    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then((json) => {
        if (json.success) {
          alert("Thanks — we will reach out shortly");
          contactForm.reset();
        } else {
          alert("Submission failed. Please try email support@budgetmate.com");
        }
      })
      .catch((err) => {
        console.error(err);
        alert("Submission error. Please contact support@budgetmate.com");
      });
  });
}
