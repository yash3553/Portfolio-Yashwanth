/* ============================================================
   PORTFOLIO — Yashwanth G N
   JavaScript: Navbar, Scroll Animations, Form & Interactions
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- ELEMENT REFERENCES ---------- */
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const navLinkItems = document.querySelectorAll(".nav-link");
  const backToTop = document.getElementById("backToTop");
  const sections = document.querySelectorAll(".section, .hero");
  const reveals = document.querySelectorAll(".reveal");

  /* ---------- MOBILE NAV TOGGLE ---------- */
  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("open");
    navLinks.classList.toggle("open");
  });

  // Close mobile nav when a link is clicked
  navLinkItems.forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.classList.remove("open");
      navLinks.classList.remove("open");
    });
  });

  /* ---------- NAVBAR SCROLL EFFECT ---------- */
  const handleNavScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };

  /* ---------- ACTIVE NAV LINK ON SCROLL ---------- */
  const handleActiveLink = () => {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinkItems.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  };

  /* ---------- BACK TO TOP BUTTON ---------- */
  const handleBackToTop = () => {
    if (window.scrollY > 400) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  };

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- SCROLL REVEAL ANIMATION ---------- */
  const revealOnScroll = () => {
    reveals.forEach((el) => {
      const windowHeight = window.innerHeight;
      const elementTop = el.getBoundingClientRect().top;
      const revealPoint = 100;

      if (elementTop < windowHeight - revealPoint) {
        el.classList.add("active");
      }
    });
  };

  /* ---------- COMBINED SCROLL HANDLER ---------- */
  const onScroll = () => {
    handleNavScroll();
    handleActiveLink();
    handleBackToTop();
    revealOnScroll();
  };

  // Throttle scroll events for performance
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        onScroll();
        ticking = false;
      });
      ticking = true;
    }
  });

  // Run once on load
  onScroll();


  /* ---------- TOAST NOTIFICATION ---------- */
  function showToast(msg, type) {
    // Remove any existing toast
    const existing = document.querySelector(".toast");
    if (existing) existing.remove();

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.textContent = msg;

    // Style the toast
    Object.assign(toast.style, {
      position: "fixed",
      bottom: "30px",
      left: "50%",
      transform: "translateX(-50%) translateY(20px)",
      padding: "14px 28px",
      borderRadius: "12px",
      fontSize: "0.9rem",
      fontWeight: "500",
      color: "#fff",
      zIndex: "9999",
      opacity: "0",
      transition: "all 0.3s ease",
      background:
        type === "success"
          ? "linear-gradient(135deg, #00b894, #00cec9)"
          : "linear-gradient(135deg, #e17055, #d63031)",
      boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
    });

    document.body.appendChild(toast);

    // Animate in
    requestAnimationFrame(() => {
      toast.style.opacity = "1";
      toast.style.transform = "translateX(-50%) translateY(0)";
    });

    // Auto dismiss after 3 seconds
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(-50%) translateY(20px)";
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }


  /* ---------- SMOOTH SCROLL FOR ALL ANCHOR LINKS ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});
