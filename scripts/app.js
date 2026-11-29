const motionOff = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!motionOff && "IntersectionObserver" in window) {
  document.body.classList.add("reveal-ready");
  const revealItems = document.querySelectorAll(".section, .bio-grid, .manifesto, .project-card, .project-cta");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
}

const portrait = document.querySelector(".portrait-frame");
if (portrait && !motionOff && window.matchMedia("(pointer: fine)").matches) {
  const movePortrait = (event) => {
    const bounds = portrait.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    portrait.parentElement.style.transform = `translate(${x * 7}px, ${y * 7}px)`;
  };
  portrait.addEventListener("pointermove", movePortrait);
  portrait.addEventListener("pointerleave", () => { portrait.parentElement.style.transform = ""; });
}

const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
if (finePointer) {
  const cursor = document.createElement("div");
  cursor.className = "site-cursor";
  cursor.setAttribute("aria-hidden", "true");
  document.body.appendChild(cursor);
  document.body.classList.add("custom-cursor-active");

  const cursorPositionKey = "setletint-cursor-position";
  try {
    const savedPosition = JSON.parse(sessionStorage.getItem(cursorPositionKey));
    if (savedPosition && Number.isFinite(savedPosition.x) && Number.isFinite(savedPosition.y)) {
      const x = Math.min(Math.max(savedPosition.x, 0), window.innerWidth);
      const y = Math.min(Math.max(savedPosition.y, 0), window.innerHeight);
      cursor.style.left = `${x}px`;
      cursor.style.top = `${y}px`;
      cursor.classList.add("is-visible");
      if (document.elementFromPoint(x, y)?.closest("a, button, [role=button]")) {
        cursor.classList.add("is-link");
      }
    }
  } catch {
    // Storage may be unavailable when opening the site directly from a file.
  }

  document.addEventListener("pointermove", (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
    cursor.classList.add("is-visible");
    try {
      sessionStorage.setItem(cursorPositionKey, JSON.stringify({ x: event.clientX, y: event.clientY }));
    } catch {
      // The live cursor remains available without session storage.
    }
  });

  document.addEventListener("pointerover", (event) => {
    if (event.target.closest("a, button, [role=button]")) {
      cursor.classList.add("is-link");
    }
  });

  document.addEventListener("pointerout", (event) => {
    if (event.target.closest("a, button, [role=button]") &&
        !event.relatedTarget?.closest("a, button, [role=button]")) {
      cursor.classList.remove("is-link");
    }
  });

  document.documentElement.addEventListener("pointerleave", () => {
    cursor.classList.remove("is-visible");
  });
}
