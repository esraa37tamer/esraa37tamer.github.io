/**
 * Cinematic Project Video Modal
 * Embeds Google Drive video demos inside a glassmorphic cinema player,
 * with a direct fallback link in case Drive permissions restrict embedding.
 */
export function initProjectModal() {
  const modal = document.getElementById("video-modal");
  const iframe = document.getElementById("video-modal-iframe");
  const titleEl = document.getElementById("video-modal-title");
  const externalBtn = document.getElementById("video-modal-external");
  const closeBtn = document.getElementById("video-modal-close");

  if (!modal || !iframe) return { open: () => {} };

  function open(project) {
    if (titleEl) titleEl.textContent = project.title;
    if (externalBtn) externalBtn.href = project.url;
    iframe.src = project.embedUrl || project.url;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  }

  function close() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    iframe.src = "";
    document.body.style.overflow = "";
  }

  closeBtn?.addEventListener("click", close);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      close();
    }
  });

  return { open, close };
}
