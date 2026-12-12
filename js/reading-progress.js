(() => {
  const header = document.querySelector(".site-header");

  if (!header || document.querySelector(".reading-progress")) {
    return;
  }

  const progressBar = document.createElement("div");
  progressBar.className = "reading-progress";
  progressBar.setAttribute("role", "progressbar");
  progressBar.setAttribute("aria-label", "目前頁面閱讀進度");
  progressBar.setAttribute("aria-valuemin", "0");
  progressBar.setAttribute("aria-valuemax", "100");
  progressBar.setAttribute("aria-valuenow", "0");
  progressBar.setAttribute("aria-valuetext", "0%");

  const track = document.createElement("span");
  track.className = "reading-progress__track";
  track.setAttribute("aria-hidden", "true");

  const fill = document.createElement("span");
  fill.className = "reading-progress__fill";
  track.append(fill);

  const label = document.createElement("span");
  label.className = "reading-progress__label";
  label.setAttribute("aria-hidden", "true");
  label.textContent = "0%";

  progressBar.append(track, label);
  header.insertAdjacentElement("afterend", progressBar);

  let animationFrame = 0;

  const updateProgress = () => {
    animationFrame = 0;

    const root = document.documentElement;
    const maxScroll = Math.max(0, root.scrollHeight - root.clientHeight);
    const progress =
      maxScroll === 0
        ? 1
        : Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    const percent = Math.round(progress * 100);

    fill.style.transform = `scaleX(${progress})`;
    label.textContent = `${percent}%`;
    progressBar.setAttribute("aria-valuenow", String(percent));
    progressBar.setAttribute("aria-valuetext", `${percent}%`);
  };

  const scheduleUpdate = () => {
    if (animationFrame !== 0) {
      return;
    }

    animationFrame = window.requestAnimationFrame(updateProgress);
  };

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  window.addEventListener("pageshow", scheduleUpdate);

  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", scheduleUpdate);
  }

  if ("ResizeObserver" in window) {
    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(document.body);
  }

  scheduleUpdate();
})();
