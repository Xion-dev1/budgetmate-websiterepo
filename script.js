// script.js — mobile menu, smooth scroll, form handling (Web3Forms example)
document.addEventListener("DOMContentLoaded", function () {
  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Simple mobile menu toggle (requires .menu-toggle in header)
  const menuToggle = document.querySelector(".menu-toggle");
  // const navLinks = document.querySelector(".nav-links");
  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");

  hamburger.addEventListener("click", () => {
    nav - links.classList.toggle("active");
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
});
