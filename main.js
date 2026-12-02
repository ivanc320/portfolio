// Page behaviour: language, theme, typed text, mobile menu, active nav link.
(function () {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Language ---------- */
  captureEnglish();
  let currentLang = initialLanguage();
  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.lang !== currentLang) {
        currentLang = btn.dataset.lang;
        applyLanguage(currentLang);
      }
    });
  });

  /* ---------- Theme ---------- */
  document.querySelector(".theme-toggle").addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) { /* storage blocked */ }
  });

  /* ---------- Typed text ---------- */
  const typedEl = document.querySelector(".typed");
  let typedTimer = null;

  function startTyping(lang) {
    clearTimeout(typedTimer);
    const phrases = TYPED[lang] || TYPED.en;
    if (reduceMotion) { typedEl.textContent = phrases[0]; return; }
    let phrase = 0, chars = 0, deleting = false;
    const tick = () => {
      const text = phrases[phrase];
      chars += deleting ? -1 : 1;
      typedEl.textContent = text.slice(0, chars);
      let delay = deleting ? 35 : 70;
      if (!deleting && chars === text.length) { deleting = true; delay = 1800; }
      else if (deleting && chars === 0) { deleting = false; phrase = (phrase + 1) % phrases.length; delay = 350; }
      typedTimer = setTimeout(tick, delay);
    };
    tick();
  }
  document.addEventListener("languagechange", (e) => startTyping(e.detail.lang));

  /* ---------- Mobile menu ---------- */
  const menuBtn = document.querySelector(".menu-toggle");
  const links = document.getElementById("nav-links");
  menuBtn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  links.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      links.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- Active nav link ---------- */
  const navLinks = [...links.querySelectorAll("a")];
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href")));
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => s && navObserver.observe(s));

  /* ---------- Footer year ---------- */
  document.querySelector(".year").textContent = new Date().getFullYear();

  applyLanguage(currentLang);
})();
