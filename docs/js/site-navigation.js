"use strict";

(() => {
  const mainLinks = [
    ["index.html", "Início"],
    ["vocabulario.html", "Vocabulário", "vocabulario/"],
    ["frases.html", "Frases", "frases/"],
    ["ingles-do-zero-em-7-dias.html", "Guia de 7 dias"],
    ["complete-o-dialogo.html", "Jogo"],
    ["anatomia.html", "Anatomia 3D", "anatomy/"],
    ["estados-unidos.html", "Estados dos EUA"],
    ["bandeiras.html", "Bandeiras"]
  ];
  const moreLinks = [
    ["trilha-de-palavras.html", "Trilha de palavras"],
    ["como-funciona.html", "Como funciona"],
    ["blog.html", "Blog", "blog/"],
    ["sobre.html", "Sobre"],
    ["contato.html", "Contato"],
    ["doar.html", "Apoie o projeto"]
  ];
  const compact = matchMedia("(max-width: 880px)");
  let active;

  function closeMenu(restoreFocus = false) {
    if (!active?.header.isConnected) return;
    active.toggle.setAttribute("aria-expanded", "false");
    active.more.open = false;
    if (restoreFocus) active.toggle.focus();
  }

  function mount(header) {
    if (!header || header.classList.contains("nc-header")) return;
    const brand = header.querySelector(".brand");
    if (!brand) return;

    const current = new URL(location.href);
    const root = new URL(".", brand.href);
    const nav = document.createElement("nav");
    nav.id = "nightclass-navigation";
    nav.className = "nc-nav";
    nav.setAttribute("aria-label", "Navegação principal");

    function createLink([file, title, section]) {
      const link = document.createElement("a");
      const target = new URL(file, root);
      link.href = target.href;
      link.textContent = title;
      if (current.origin === target.origin && (current.pathname === target.pathname ||
          (file === "index.html" && current.pathname === root.pathname))) {
        link.setAttribute("aria-current", "page");
      } else if (section && current.origin === root.origin && current.pathname.startsWith(new URL(section, root).pathname)) {
        link.setAttribute("aria-current", "location");
      }
      return link;
    }

    mainLinks.forEach((entry, index) => {
      const link = createLink(entry);
      if (index === 0) link.className = "nc-home-link";
      nav.append(link);
    });

    const more = document.createElement("details");
    more.className = "nc-more";
    const summary = document.createElement("summary");
    summary.textContent = "Mais";
    const other = document.createElement("div");
    other.className = "nc-more-links";
    for (const entry of moreLinks) other.append(createLink(entry));
    if (other.querySelector("[aria-current]")) more.classList.add("nc-more-current");
    more.append(summary, other);
    nav.append(more);

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "nc-menu-toggle";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", nav.id);
    const icon = document.createElement("span");
    icon.className = "nc-menu-icon";
    icon.setAttribute("aria-hidden", "true");
    toggle.append(icon, "Menu");

    const original = header.querySelector("nav");
    if (original) original.replaceWith(nav);
    else header.append(nav);
    header.insertBefore(toggle, nav);
    const sound = header.querySelector(".nc-header-sound");
    if (sound) header.insertBefore(sound, toggle);
    header.classList.add("nc-header");

    active = {header, nav, toggle, more, summary};
    toggle.addEventListener("click", () => {
      if (toggle.getAttribute("aria-expanded") === "true") closeMenu();
      else toggle.setAttribute("aria-expanded", "true");
    });
  }

  document.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !active?.header.isConnected) return;
    if (active.more.open && active.more.contains(document.activeElement)) {
      active.more.open = false;
      active.summary.focus();
    } else if (compact.matches && active.toggle.getAttribute("aria-expanded") === "true") {
      closeMenu(true);
    } else {
      active.more.open = false;
    }
  });

  document.addEventListener("click", event => {
    if (!active?.header.isConnected) return;
    if (!active.header.contains(event.target)) closeMenu();
    else if (!active.more.contains(event.target)) active.more.open = false;
  });

  compact.addEventListener("change", () => {
    if (!active?.header.isConnected) return;
    const focusWasInNav = active.nav.contains(document.activeElement);
    closeMenu(compact.matches && focusWasInNav);
  });

  window.NCNavigation = { mount };
  document.addEventListener("DOMContentLoaded", () => {
    mount(document.querySelector("header.site, header.top"));
  }, { once: true });
})();
