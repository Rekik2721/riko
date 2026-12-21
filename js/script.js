document.getElementById("year").textContent = new Date().getFullYear();
  // Close the mobile navigation after selecting a section.
  document.querySelectorAll(".navbar .nav-link").forEach(function(link) {
    link.addEventListener("click", function() {
      const nav = document.getElementById("mainNav");
      if (nav.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(nav).hide();
      }
    });
  });

  // Dark mode preference is saved in this browser.
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("rekik-portfolio-theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
  }

  function updateThemeButton() {
    const isDark = document.body.classList.contains("dark-mode");
    themeToggle.innerHTML = isDark
      ? '<i class="bi bi-sun-fill me-1"></i><span>Light mode</span>'
      : '<i class="bi bi-moon-stars-fill me-1"></i><span>Dark mode</span>';
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  }
  updateThemeButton();

  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem(
      "rekik-portfolio-theme",
      document.body.classList.contains("dark-mode") ? "dark" : "light"
    );
    updateThemeButton();
  });


  // Prepare an email from the visitor's form.
  // This uses the visitor's email application; it does not store messages on a server.
  const visitorMessageForm = document.getElementById("visitorMessageForm");
  if (visitorMessageForm) {
    visitorMessageForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!visitorMessageForm.reportValidity()) return;

      const visitorName = document.getElementById("visitorName").value.trim();
      const visitorEmail = document.getElementById("visitorEmail").value.trim();
      const visitorMessage = document.getElementById("visitorMessage").value.trim();
      const subject = encodeURIComponent("Portfolio message from " + visitorName);
      const body = encodeURIComponent(
        "Name: " + visitorName + "\n" +
        "Email: " + visitorEmail + "\n\n" +
        "Message:\n" + visitorMessage
      );
      document.getElementById("messageFormStatus").textContent =
        "Opening your email app. Please review and press Send.";
      window.location.href =
        "mailto:rekikyeshewalul@gmail.com?subject=" + subject + "&body=" + body;
    });
  }
