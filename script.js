// ===== Site interactions =====
document.addEventListener("DOMContentLoaded", () => {
  // Highlight the current page in the nav
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((a) => {
    if (a.getAttribute("href") === page) a.classList.add("active");
  });

  // Mobile menu
  const btn = document.querySelector(".menu-btn");
  const links = document.querySelector(".nav-links");
  if (btn && links) {
    btn.addEventListener("click", () => {
      btn.classList.toggle("open");
      links.classList.toggle("open");
    });
  }

  // Header shadow, reading progress bar, back-to-top button
  const header = document.querySelector(".site-header");
  const progress = document.querySelector(".progress");
  const backTop = document.querySelector(".back-top");
  const onScroll = () => {
    const y = window.scrollY;
    header && header.classList.toggle("scrolled", y > 10);
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    backTop && backTop.classList.toggle("show", y > 500);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  backTop && backTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  // Count-up numbers
  const countUp = (el) => {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const dur = 1400;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  // Grow chart bars
  const growChart = (chart) => {
    const max = Math.max(...[...chart.querySelectorAll(".bar")].map((b) => +b.dataset.value));
    chart.querySelectorAll(".bar").forEach((b, i) => {
      setTimeout(() => (b.style.height = (b.dataset.value / max) * 85 + "%"), i * 120);
    });
    chart.classList.add("in");
  };

  // Reveal on scroll
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        el.classList.add("in");
        if (el.dataset.count) countUp(el);
        if (el.classList.contains("chart")) growChart(el);
        io.unobserve(el);
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal, [data-count], .chart").forEach((el) => io.observe(el));
});