

// Apparition douce des sections au défilement
document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(".section, .activity-card, .top-info");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("scroll-visible");
      } else {
        entry.target.classList.remove("scroll-visible");
      }
    });
  }, { threshold: 0.2 });

  elements.forEach((el) => {
    el.classList.add("scroll-appear");
    observer.observe(el);
  });
});
<script>
document.addEventListener("DOMContentLoaded",()=>{console.log("Bienvenue sur le CV d’Awa Diouf ✨");const msg=document.createElement("p");msg.textContent="Bienvenue sur mon CV 💻";document.body.prepend(msg);window.addEventListener("scroll",()=>{document.querySelectorAll(".section").forEach(e=>e.classList.add("scroll-visible"));});});
</script>

