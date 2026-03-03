function initMenu() {
  const btn = document.getElementById("menu-btn");
  const menu = document.getElementById("mobile-menu");

  if (btn && menu) {
    btn.addEventListener("click", () => {
      const isOpen = menu.style.maxHeight;

      if (isOpen) {
        menu.style.maxHeight = null;
        btn.setAttribute("aria-expanded", "false");
      } else {
        menu.style.maxHeight = menu.scrollHeight + "px";
        btn.setAttribute("aria-expanded", "true");
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", initMenu);

document.addEventListener("astro:page-load", initMenu);