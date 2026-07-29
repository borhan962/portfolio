  const settingsToggle = document.getElementById("settings-toggle");
  const settingsSidebar = document.getElementById("settings-sidebar");
  const closeSettings = document.getElementById("close-settings");
  const navLinks = document.getElementById("nav-list");
  const navLinksButton = document.getElementById("nav-links-button");
  const tajawal = document.getElementById("tajawal");
  const alexandria = document.getElementById("alexandria");
  const cairo = document.getElementById("cairo");
  const body = document.body;
  const html = document.documentElement;
  const blue = document.getElementById("blue");
  const green = document.getElementById("green");
  const red = document.getElementById("red");
  const yellow = document.getElementById("yellow");
  const purple = document.getElementById("purple");
  const pink = document.getElementById("pink");
  const themeToggle = document.getElementById("theme-toggle-button");
  const reset = document.getElementById("reset-settings");
  const portfolioFilter = document.querySelectorAll(".portfolio-filter");
  const category = document.querySelectorAll("[data-category]");
  const filterButtons = document.querySelectorAll("[data-filter]");
  const lazyImage = document.querySelectorAll("[lazy]");
  const nextTestimonial = document.getElementById("next-testimonial");
  const prevTestimonial = document.getElementById("prev-testimonial");
  const testimonials = document.querySelectorAll(".testimonial-card");
  const scrollToTop = document.getElementById("scroll-to-top");
  const dataIndex = document.querySelectorAll("[data-index]");
  const localFont = localStorage.getItem("font");
  const localTheme = localStorage.getItem("theme-toggle") || "dark";
  const sections = document.querySelectorAll("section");
  const linksSpy = document.querySelectorAll(".links");


  // sidebar settings
  
  if (localFont === "tajawal") {
    body.classList.add("font-tajawal");
    checkActiveFont();
  }
  if (localFont === "alexandria") {
    body.classList.add("font-alexandria");
    checkActiveFont();
  }
  if (localFont === "cairo") {
    body.classList.add("font-cairo");
    checkActiveFont();
  }

  const themes = {
    purple: { primary: "#6366f1", secondary: "#8b5cf6", accent: "#ec4899" },
    pink: { primary: "#ec4899", secondary: "#f97316", accent: "#ef4444" },
    green: { primary: "#10b981", secondary: "#059669", accent: "#34d399" },
    blue: { primary: "#3b82f6", secondary: "#06b6d4", accent: "#60a5fa" },
    red: { primary: "#ef4444", secondary: "#f43f5e", accent: "#fb7185" },
    yellow: { primary: "#f59e0b", secondary: "#ea580c", accent: "#fbbf24" }
  };

  const themeButtons = {
    purple,
    pink,
    green,
    blue,
    red,
    yellow
  };

  const activeClasses = [
    "ring-2",
    "ring-primary",
    "ring-offset-2",
    "ring-offset-white",
    "dark:ring-offset-slate-900"
  ];

  function applyTheme(themeName) {
    const theme = themes[themeName];
    if (!theme) return;


    html.style.setProperty("--color-primary", theme.primary);
    html.style.setProperty("--color-secondary", theme.secondary);
    html.style.setProperty("--color-accent", theme.accent);


    localStorage.setItem("theme", themeName);

 
    Object.keys(themeButtons).forEach(name => {
      const btn = themeButtons[name];
      if (!btn) return;
      if (name === themeName) {
        btn.classList.add(...activeClasses);
      } else {
        btn.classList.remove(...activeClasses);
      }
    });
  }


  Object.keys(themeButtons).forEach(themeName => {
    const btn = themeButtons[themeName];
    if (btn) {
      btn.addEventListener("click", () => {
        applyTheme(themeName);
      });
    }
  });


  const savedTheme = localStorage.getItem("theme") || "purple";
  applyTheme(savedTheme);



    tajawal.addEventListener("click", () => {
   body.classList.add("font-tajawal");
   body.classList.remove("font-alexandria", "font-cairo");
   tajawal.classList.add("active")
   tajawal.style.border = "2px solid var(--color-primary)";
   alexandria.classList.remove("active")
   alexandria.style.border = "";
   cairo.classList.remove("active")
   cairo.style.border = "";

   localStorage.setItem("font", "tajawal");
  })
  
  alexandria.addEventListener("click", () => {
    body.classList.add("font-alexandria");
    body.classList.remove("font-tajawal", "font-cairo");
    alexandria.classList.add("active")
    alexandria.style.border = "2px solid var(--color-primary)";
    tajawal.classList.remove("active")
    tajawal.style.border = "";
    cairo.classList.remove("active")
    cairo.style.border = "";

    localStorage.setItem("font", "alexandria");
  })
  
  cairo.addEventListener("click", () => {
    body.classList.add("font-cairo");
    body.classList.remove("font-tajawal", "font-alexandria");
    cairo.classList.add("active")
    cairo.style.border = "2px solid var(--color-primary)";
    tajawal.classList.remove("active")
    tajawal.style.border = "";
    alexandria.classList.remove("active")
    alexandria.style.border = "";
 
    localStorage.setItem("font", "cairo");
  })


  function checkActiveFont() {
    if (body.classList.contains("font-tajawal")) {
      tajawal.classList.add("active")
      tajawal.style.border = "2px solid var(--color-primary)";
      alexandria.classList.remove("active")
      alexandria.style.border = "";
      cairo.classList.remove("active")
      cairo.style.border = "";
    }
    if (body.classList.contains("font-alexandria")) {
      alexandria.classList.add("active")
      alexandria.style.border = "2px solid var(--color-primary)";
      tajawal.classList.remove("active")
      tajawal.style.border = "";
      cairo.classList.remove("active")
      cairo.style.border = "";
    }
    if (body.classList.contains("font-cairo")) {
      cairo.classList.add("active")
      cairo.style.border = "2px solid var(--color-primary)";
      tajawal.classList.remove("active")
      tajawal.style.border = "";
      alexandria.classList.remove("active")
      alexandria.style.border = "";
    }
  }checkActiveFont()
   

  settingsToggle.addEventListener("click", () => {
    openSidebar();
  })


function openSidebar() {
  settingsSidebar.classList.remove("translate-x-full");
  settingsSidebar.classList.add("translate-x-0");
  settingsToggle.style.right = "20rem";
}

function closeSidebar() {
    settingsSidebar.classList.remove("translate-x-0");
    settingsSidebar.classList.add("translate-x-full");
    settingsToggle.style.right = "";
}

  closeSettings.addEventListener("click", closeSidebar);


   reset.addEventListener("click",resetDefultSettings)

  function resetDefultSettings() {
    localStorage.setItem("font", "tajawal");
    localStorage.setItem("theme", "purple");
    window.location.reload();
  }
    
  // end sidebar settings

  // responsive nav
    navLinksButton.addEventListener("click", () => {
      if (window.innerWidth < 1024) {
        closeSidebar()
        if (navLinks.style.transform === "translateX(0%)") {
          navLinks.style.transform = "translateX(100%)";
        } else {
          navLinks.style.transform = "translateX(0%)";
        }
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024) {
        navLinks.style.transform = "";
      }
    });

  // end responsive nav


  // theme toggle
  themeToggle.addEventListener("click", colorTheme);


  function colorTheme() {

    const isDark = document.documentElement.classList.contains("dark");
    if (isDark) {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
      localStorage.setItem("theme-toggle", "light");
    } else {
      document.documentElement.classList.remove("light");
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme-toggle", "dark");
    }
  }

  const savedDarkMode = localStorage.getItem("theme-toggle") || "dark";
  if (savedDarkMode === "light") {
    document.documentElement.classList.remove("dark");
    document.documentElement.classList.add("light");
  } else {
    document.documentElement.classList.remove("light");
    document.documentElement.classList.add("dark");
  }
  
//scroll spy

 const observerOptions = {
    root: null,
    rootMargin: "-20% 0px -60% 0px", 
    threshold: 0,
  };

  const observer = new IntersectionObserver((entries) => {

    const activeClasses_nav  = ["text-primary", "font-bold"];
    const inactiveClasses_nav = ["text-slate-600", "dark:text-slate-300"];
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");

        linksSpy.forEach((link) => {
          link.classList.remove(...activeClasses_nav);
          link.classList.add(...inactiveClasses_nav);
          
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.remove(...inactiveClasses_nav);
            link.classList.add(...activeClasses_nav);
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach((section) => observer.observe(section));

  // end scroll spy



  // filter navTabs
  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const filterValue = button.getAttribute("data-filter");

      category.forEach((item) => {
        item.style.transition = "opacity 0.25s ease";
        item.style.opacity = "0";
      });

      setTimeout(() => {
        category.forEach((item) => {
          const itemCategory = item.getAttribute("data-category");

          if (filterValue === "all" || itemCategory === filterValue) {
            item.classList.remove("hidden");

            void item.offsetWidth;
            item.style.opacity = "1";
          } else {
            item.classList.add("hidden");
          }
        });
      }, 250); 
    });
  });

portfolioFilter.forEach((button) => {
  button.addEventListener("click", function (e) {
    const clicked = e.currentTarget;

    portfolioFilter.forEach((btn) => {
      btn.classList.remove("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white", "shadow-lg", "border-primary/40");
    });

    clicked.classList.add("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white", "shadow-lg", "border-primary/40");
  });
});
// end filter navTabs


// testimonial carousel
let currentIndex = 0;

nextTestimonial.addEventListener("click", () => {
    if (currentIndex === 3) {
      currentIndex = 0; 
    } else {
      currentIndex = currentIndex + 1;
      
    }
    updateDataIndex()
    updateCarousel();

});


function updateCarousel() {
  testimonials.forEach((testimonial) => {
    testimonial.style.transform = `translateX(${currentIndex * 100}%)`;
    testimonial.style.transition = "transform 0.25s ease";
  });
}


prevTestimonial.addEventListener("click", function () {
    if (currentIndex === 0) {
      currentIndex = 3; 
    } else {
      currentIndex = currentIndex - 1;
    }
    updateDataIndex()
    updateCarousel();

});



function updateDataIndex() {
  dataIndex.forEach((button) => {
    const targetIndex = parseInt(button.getAttribute("data-index"));
    if (targetIndex === currentIndex) {
      button.classList.add("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white", "shadow-lg", "border-primary/40", "scale-125");
    } else {
      button.classList.remove("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white", "shadow-lg", "border-primary/40", "scale-125");
    }
  });
}updateDataIndex();


dataIndex.forEach((button) => {
  const targetIndex = parseInt(button.getAttribute("data-index"));
  button.addEventListener("click", () => {
    currentIndex = targetIndex;
    updateCarousel();
    updateDataIndex();
  });
});
// end testimonial carousel


// scroll to top
window.addEventListener("scroll", function () {
  const scrollPosition = window.scrollY;

  if (scrollPosition > 300) {
    scrollToTop.classList.remove("opacity-0", "scale-110");
    scrollToTop.classList.add("opacity-100", "scale-110");
    
  } else {
    scrollToTop.classList.remove("opacity-100", "scale-110");
    scrollToTop.classList.add("opacity-0", "scale-110");
  }
});


scrollToTop.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});






