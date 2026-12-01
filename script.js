(function () {
  // 1. Copy email interaction
  const btn = document.getElementById("copy-email-btn");
  const label = document.getElementById("copy-email-label");
  const emailEl = document.getElementById("email-address");

  if (btn && label && emailEl) {
    btn.addEventListener("click", async () => {
      const email = (emailEl.textContent || "").trim();
      try {
        await navigator.clipboard.writeText(email);
        label.textContent = "Copied ✓";
        btn.setAttribute("aria-label", "Email copied to clipboard");
        setTimeout(() => {
          label.textContent = "Copy Email";
          btn.removeAttribute("aria-label");
        }, 2200);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(emailEl);
        const sel = window.getSelection();
        if (sel) {
          sel.removeAllRanges();
          sel.addRange(range);
        }
        label.textContent = "Selected";
        setTimeout(() => {
          label.textContent = "Copy Email";
        }, 2200);
      }
    });
  }

  // 2. Interactive YouTube facade -> inject player on click
  const videoSlot = document.getElementById("video-slot");
  const facade = document.getElementById("video-facade");
  if (videoSlot && facade) {
    facade.addEventListener("click", () => {
      const iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube.com/embed/eaxt0Kyn3Ss?autoplay=1&rel=0";
      iframe.title = "Meet Feng Chen — Production AI Agent & Verifier Architecture";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.allowFullscreen = true;
      videoSlot.replaceChildren(iframe);
    });
  }

  // 3. Subtle active section indicator in top navigation
  const navLinks = Array.from(document.querySelectorAll(".nav-links a[data-nav]"));
  if ("IntersectionObserver" in window && navLinks.length > 0) {
    const sections = navLinks
      .map((a) => document.getElementById(a.dataset.nav || ""))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            for (const link of navLinks) {
              link.classList.toggle("is-active", link.dataset.nav === id);
            }
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );

    for (const sec of sections) observer.observe(sec);
  }
})();
