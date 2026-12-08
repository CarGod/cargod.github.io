const tocNav = document.querySelector(".content-toc");
if (tocNav) {
  const links = [...tocNav.querySelectorAll('a[href^="#"]')];
  const entries = links
    .map((link) => {
      const id = decodeURIComponent(link.getAttribute("href").slice(1));
      const heading = document.getElementById(id);
      return heading ? { link, heading } : null;
    })
    .filter(Boolean);

  if (entries.length) {
    const laser = document.createElement("span");
    laser.className = "toc-laser-beam";
    laser.setAttribute("aria-hidden", "true");
    tocNav.prepend(laser);
    tocNav.classList.add("has-laser");

    let activeLink = null;
    let ticking = false;

    const syncLaser = (link) => {
      if (!link) return;
      const top = link.offsetTop;
      const height = Math.max(20, link.offsetHeight);
      tocNav.style.setProperty("--toc-y", `${top}px`);
      tocNav.style.setProperty("--toc-h", `${height}px`);
      tocNav.style.setProperty("--toc-laser-opacity", "1");
    };

    const setActive = (next) => {
      if (!next) return;
      if (next !== activeLink) {
        if (activeLink) activeLink.removeAttribute("data-active");
        next.setAttribute("data-active", "true");
        activeLink = next;
      }
      syncLaser(next);
    };

    const update = () => {
      ticking = false;
      const threshold = 148;
      let current = entries[0].link;
      for (const { link, heading } of entries) {
        if (heading.getBoundingClientRect().top <= threshold) current = link;
        else break;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => syncLaser(activeLink), { passive: true });
  }
}
