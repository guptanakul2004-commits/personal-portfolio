
document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector(".menu-btn");
  const nav = document.querySelector(".nav-links");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => nav.classList.toggle("open"));

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => nav.classList.remove("open"));
    });
  }

  const rawPage = window.location.pathname.split("/").pop().split("?")[0].split("#")[0];
  const currentPage = rawPage === "" ? "index.html" : rawPage;
  document.querySelectorAll(".nav-links a").forEach(link => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("active");
    }
  });

  document.querySelectorAll("[data-toggle-password]").forEach(btn => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.togglePassword);
      if (!input) return;
      input.type = input.type === "password" ? "text" : "password";
      btn.textContent = input.type === "password" ? "Show" : "Hide";
    });
  });

  document.querySelectorAll("form[data-validate]").forEach(form => {
    form.addEventListener("submit", e => {
      const password = form.querySelector("#password");
      const confirm = form.querySelector("#confirmPassword");
      const error = form.querySelector("[data-password-error]");
      if (password && confirm && password.value !== confirm.value) {
        e.preventDefault();
        if (error) error.textContent = "Passwords do not match.";
        confirm.focus();
      } else if (error) {
        error.textContent = "";
      }
    });
  });

  document.querySelectorAll("[data-year]").forEach(el => {
    el.textContent = new Date().getFullYear();
  });
});
