(() => {
  const root = document.documentElement;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Theme: the page head sets it from the saved choice or the system setting.
  const button = document.querySelector(".theme");
  const setTheme = (theme) => {
    root.dataset.theme = theme;
    button?.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} mode`);
  };
  setTheme(root.dataset.theme === "light" ? "light" : "dark");
  button?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
  });

  // Grid spotlight follows the pointer.
  addEventListener("pointermove", (event) => {
    root.style.setProperty("--mx", `${event.clientX}px`);
    root.style.setProperty("--my", `${event.clientY}px`);
  });

  // Photo tilts toward the pointer.
  const photo = document.querySelector(".photo");
  if (photo && !calm) {
    photo.addEventListener("pointermove", (event) => {
      const box = photo.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      photo.style.setProperty("--ry", `${x * 10}deg`);
      photo.style.setProperty("--rx", `${-y * 10}deg`);
    });
    photo.addEventListener("pointerleave", () => {
      photo.style.setProperty("--ry", "0deg");
      photo.style.setProperty("--rx", "0deg");
    });
  }

  // Mono labels scramble into place on load and on hover.
  const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#/+";
  const scramble = (el) => {
    if (el.dataset.busy) return;
    const text = el.dataset.text;
    const start = performance.now();
    const duration = 350 + text.length * 18;
    el.dataset.busy = "1";
    const tick = (now) => {
      const shown = Math.floor(((now - start) / duration) * text.length);
      if (shown >= text.length) {
        el.textContent = text;
        delete el.dataset.busy;
        return;
      }
      let out = text.slice(0, shown);
      for (let i = shown; i < text.length; i++) {
        out += /\s/.test(text[i]) ? text[i] : glyphs[Math.floor(Math.random() * glyphs.length)];
      }
      el.textContent = out;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (!calm) {
    document.querySelectorAll("[data-scramble]").forEach((el) => {
      el.dataset.text = el.textContent;
      el.setAttribute("aria-label", el.textContent);
      scramble(el);
      if (el.tagName === "A") el.addEventListener("pointerenter", () => scramble(el));
    });
  }
})();
