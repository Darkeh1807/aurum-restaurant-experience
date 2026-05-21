document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();
  
  // Footer dynamic year
  const footerYear = document.querySelector(".footer .container p:first-child");
  if (footerYear) {
    footerYear.innerHTML = `&copy; ${new Date().getFullYear()} AETHER Fine Dining. All rights reserved.`;
  }

  // Scroll reveal observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
  });
});
