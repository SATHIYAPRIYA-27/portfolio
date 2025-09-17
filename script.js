// script.js
document.addEventListener("DOMContentLoaded", () => {
  // ====== NAVBAR & SIDEBAR ======
  const menuIcon = document.getElementById("menu-icon");
  const sidebar = document.getElementById("sidebar");

  // When click hamburger
  menuIcon.addEventListener("click", () => {
    sidebar.classList.toggle("active");
  });

  // When click sidebar link → auto close
  const links = sidebar.querySelectorAll("a");
  links.forEach(link => {
    link.addEventListener("click", () => {
      sidebar.classList.remove("active");
    });
  });

  // ====== CONTACT FORM VALIDATION ======
  const form = document.querySelector("form");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop page refresh

    const fname = document.getElementById("fname").value.trim();
    const lname = document.getElementById("lname").value.trim();
    const country = document.getElementById("country").value.trim();
    const subject = document.getElementById("subject").value.trim();

    if (fname && lname && country && subject) {
      alert("✅ Successfully Submitted");
      form.reset();
    } else {
      alert("❌ Filled is not full");
    }
  });
});
