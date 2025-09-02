
// Handle page navigation with transitions
const links = document.querySelectorAll("nav a");
const pages = document.querySelectorAll(".page");

links.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const targetPage = link.getAttribute("data-page");

    pages.forEach(page => {
      page.classList.remove("active");
      if (page.id === targetPage) {
        page.classList.add("active");
      }
    });
  });
});
