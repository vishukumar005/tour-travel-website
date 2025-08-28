function searchTours() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let cards = document.querySelectorAll("#tourList .card");

  cards.forEach(card => {
    let title = card.querySelector("h3").innerText.toLowerCase();
    if (title.includes(input)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}
// Handle Booking Form
document.addEventListener("DOMContentLoaded", () => {
  const bookingForm = document.getElementById("bookingForm");
  const confirmationMessage = document.getElementById("confirmationMessage");

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      let name = document.getElementById("name").value;
      let tour = document.getElementById("tour").value;
      let date = document.getElementById("date").value;
      let travelers = document.getElementById("travelers").value;

      confirmationMessage.innerHTML = 
        `✅ Thank you, <strong>${name}</strong>! Your booking for <strong>${tour}</strong> on <strong>${date}</strong> for <strong>${travelers} traveler(s)</strong> is confirmed.`;
      
      bookingForm.reset();
    });
  }
});

// Registration
document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("registerForm");
  const registerMessage = document.getElementById("registerMessage");

  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();

      let name = document.getElementById("regName").value;
      let email = document.getElementById("regEmail").value;
      let password = document.getElementById("regPassword").value;

      // Save user in localStorage (temporary, frontend only)
      localStorage.setItem("user", JSON.stringify({ name, email, password }));

      registerMessage.innerHTML = `✅ Account created successfully! You can <a href="login.html">login</a> now.`;

      registerForm.reset();
    });
  }

  // Login
  const loginForm = document.getElementById("loginForm");
  const loginMessage = document.getElementById("loginMessage");

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      let email = document.getElementById("loginEmail").value;
      let password = document.getElementById("loginPassword").value;
      let user = JSON.parse(localStorage.getItem("user"));

      if (user && user.email === email && user.password === password) {
        loginMessage.innerHTML = `✅ Welcome back, <strong>${user.name}</strong>!`;
        setTimeout(() => {
          window.location.href = "index.html"; // Redirect to homepage
        }, 1500);
      } else {
        loginMessage.innerHTML = "❌ Invalid email or password.";
        loginMessage.style.color = "red";
      }
    });
  }
});


// Contact Form
document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");
  const contactMessage = document.getElementById("contactMessage");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let name = document.getElementById("cname").value;
      contactMessage.innerHTML = `✅ Thank you, ${name}! Your message has been received. We’ll contact you soon.`;
      contactForm.reset();
    });
  }
});







