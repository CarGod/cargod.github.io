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
    const setActive = (next) => {
      if (!next || next === activeLink) return;
      if (activeLink) activeLink.removeAttribute("data-active");
      next.setAttribute("data-active", "true");
      activeLink = next;
    };

    const update = () => {
      const threshold = 132;
      let current = entries[0].link;
      for (const { link, heading } of entries) {
        if (heading.getBoundingClientRect().top <= threshold) current = link;
        else break;
      }
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
  }
}
