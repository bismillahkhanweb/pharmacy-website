      // --- Mobile Menu Toggle ---
      const hamburger = document.querySelector(".hamburger");
      const navLinks = document.querySelector(".nav-links");
      const navLinksItems = document.querySelectorAll(".nav-link");

      hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        hamburger.querySelector("i").classList.toggle("fa-bars");
        hamburger.querySelector("i").classList.toggle("fa-times");
      });

      // Close mobile menu when a link is clicked
      navLinksItems.forEach((link) => {
        link.addEventListener("click", () => {
          navLinks.classList.remove("active");
          hamburger.querySelector("i").classList.add("fa-bars");
          hamburger.querySelector("i").classList.remove("fa-times");
        });
      });

      // --- Sticky Navbar ---
      const header = document.querySelector("header");
      window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
          header.classList.add("sticky");
        } else {
          header.classList.remove("sticky");
        }
      });

      // --- Scroll Reveal Animation ---
      const revealElements = document.querySelectorAll(".reveal");

      const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        revealElements.forEach((reveal) => {
          const elementTop = reveal.getBoundingClientRect().top;
          if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add("active");
          }
        });
      };

      window.addEventListener("scroll", revealOnScroll);
      // Trigger once on load
      revealOnScroll();

      // --- Animated Counters (Stats) ---
      const statsSection = document.querySelector(".stats");
      const counters = document.querySelectorAll(".stat-item h2");
      let started = false;

      const startCounters = () => {
        counters.forEach((counter) => {
          const target = +counter.getAttribute("data-target");
          const count = +counter.innerText;
          const increment = target / 200;

          const updateCount = () => {
            const c = +counter.innerText;
            if (c < target) {
              counter.innerText = Math.ceil(c + increment);
              setTimeout(updateCount, 20);
            } else {
              counter.innerText = target;
            }
          };
          updateCount();
        });
      };

      // Use Intersection Observer for Stats
      const statsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !started) {
          startCounters();
          started = true;
        }
      });

      if (statsSection) {
        statsObserver.observe(statsSection);
      }

      // --- Product Filter ---
      const filterBtns = document.querySelectorAll(".filter-btn");
      const productCards = document.querySelectorAll(".product-card");

      filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          // Remove active class from all buttons
          filterBtns.forEach((b) => b.classList.remove("active"));
          // Add active class to clicked button
          btn.classList.add("active");

          const filterValue = btn.getAttribute("data-filter");

          productCards.forEach((card) => {
            if (
              filterValue === "all" ||
              card.getAttribute("data-category") === filterValue
            ) {
              card.classList.remove("hide");
              card.classList.add("show");
            } else {
              card.classList.remove("show");
              card.classList.add("hide");
            }
          });
        });
      });

      // --- Testimonial Auto Slider ---
      const track = document.querySelector(".testimonial-track");
      const slides = document.querySelectorAll(".testimonial-item");
      let currentIndex = 0;

      const nextSlide = () => {
        currentIndex++;
        if (currentIndex >= slides.length) {
          currentIndex = 0;
        }
        const width = slides[0].clientWidth;
        track.style.transform = `translateX(-${currentIndex * width}px)`;
      };

      let sliderInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds

      // Reset slider on resize to fix width issues
      window.addEventListener("resize", () => {
        const width = slides[0].clientWidth;
        track.style.transform = `translateX(-${currentIndex * width}px)`;
      });

      // --- Back to Top Button ---
      const backToTopBtn = document.getElementById("backToTop");

      window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
          backToTopBtn.classList.add("show");
        } else {
          backToTopBtn.classList.remove("show");
        }
      });

      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      });

      // --- Toast Notification Utility ---
      function showToast(message) {
        const toast = document.getElementById("toast");
        toast.innerText = message;
        toast.classList.add("show");
        setTimeout(() => {
          toast.classList.remove("show");
        }, 3000);
      }

      // --- Cart Interaction Simulation ---
      const addToCartBtns = document.querySelectorAll(".add-to-cart");
      addToCartBtns.forEach((btn) => {
        btn.addEventListener("click", function () {
          showToast("Product added to cart!");
        });
      });
    
