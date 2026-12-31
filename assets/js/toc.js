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
    let activeLink = null;
    let ticking = false;

    const setActive = (next) => {
      if (!next || next === activeLink) return;
      if (activeLink) activeLink.removeAttribute("data-active");
      next.setAttribute("data-active", "true");
      activeLink = next;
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
    window.addEventListener("resize", update, { passive: true });
  }
}
