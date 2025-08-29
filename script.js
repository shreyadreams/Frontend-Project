// Loader handling
const form = document.querySelector("form");
const loader = document.querySelector(".fade-loader");

loader.style.display = "none"; // hide by default

form.addEventListener("submit", (e) => {
  e.preventDefault();
  loader.style.display = "flex"; // show loader
  setTimeout(() => {
    loader.style.display = "none"; // hide after 3 sec
    alert("Login Successful (demo)");
  }, 3000);
});

// Show/Hide password
const password = document.getElementById("password");
const showPass = document.getElementById("showPass");

showPass.addEventListener("change", () => {
  password.type = showPass.checked ? "text" : "password";
});
// Animate rows on load with delay
document.addEventListener("DOMContentLoaded", () => {
  const rows = document.querySelectorAll(".row-animate");
  rows.forEach((row, index) => {
    setTimeout(() => {
      row.style.opacity = "1";
      row.style.transform = "translateY(0)";
      row.style.transition = "all 0.6s ease";
    }, index * 300); // delay for cascade effect
  });

  // Button animation on click
  const buttons = document.querySelectorAll(".book-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      btn.innerText = "✔ Booked";
      btn.style.background = "#28a745";
      btn.style.transform = "scale(1.15)";
      setTimeout(() => {
        btn.style.transform = "scale(1)";
      }, 300);
    });
  });
});
/* ---------- Booking / Confirmation page interactions ---------- */

/* BOOK NOW (booking.html) */
const bookBtn = document.getElementById('bookNow');
if (bookBtn) {
  bookBtn.addEventListener('click', () => {
    // micro animation
    bookBtn.disabled = true;
    bookBtn.innerText = 'Processing...';
    bookBtn.style.transform = 'scale(.98)';
    setTimeout(() => {
      // small success micro-interaction
      bookBtn.innerText = '✔ Booked';
      bookBtn.style.background = '#28a745';
      bookBtn.style.transform = 'scale(1.05)';
      setTimeout(() => {
        // go to confirmation page
        window.location.href = 'confirmation.html';
      }, 700);
    }, 900);
  });
}

/* CONFIRM / CANCEL (confirmation.html) */
const confirmBtn = document.getElementById('confirmBtn');
const cancelBtn = document.getElementById('cancelBtn');

if (confirmBtn) {
  confirmBtn.addEventListener('click', () => {
    confirmBtn.disabled = true;
    confirmBtn.innerText = 'Confirmed ✔';
    confirmBtn.style.transform = 'scale(1.05)';
    setTimeout(() => {
      // show success alert (demo)
      alert('Booking confirmed! (demo) — Redirecting to Home');
      window.location.href = 'index.html';
    }, 700);
  });
}
if (cancelBtn) {
  cancelBtn.addEventListener('click', () => {
    // go back to listing
    window.location.href = 'flight-listing.html';
  });
}

