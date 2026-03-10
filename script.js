document.addEventListener("DOMContentLoaded", () => {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.style.opacity = "1";
          e.target.style.transform = "translateY(0)";
        }
      });
    },
    { threshold: 0.07 }
  );

  document.querySelectorAll(".phase, .paid-section, .explanation-card").forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(26px)";
    el.style.transition = "opacity .55s ease, transform .55s ease";
    obs.observe(el);
  });

  document.querySelectorAll(".topic-item").forEach((el) => {
    el.addEventListener("mouseenter", function () {
      const parent = this.closest(".phase") || this.closest("body");
      const c = getComputedStyle(parent).getPropertyValue("--color").trim() || "#54a0ff"; 
      this.style.borderColor = c + "55";
      this.style.boxShadow = `0 0 12px ${c}22`;
    });
    el.addEventListener("mouseleave", function () {
      this.style.borderColor = "rgba(255,255,255,.07)";
      this.style.boxShadow = "none";
    });
  });
});
