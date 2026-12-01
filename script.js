(function () {
  const btn = document.getElementById("copy-email-btn");
  const label = document.getElementById("copy-email-label");
  const emailEl = document.getElementById("email-address");

  if (!btn || !label || !emailEl) return;

  btn.addEventListener("click", async () => {
    const email = (emailEl.textContent || "").trim();
    try {
      await navigator.clipboard.writeText(email);
      label.textContent = "Copied";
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
})();
