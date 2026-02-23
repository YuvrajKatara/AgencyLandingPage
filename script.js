/* Navbar shadow on scroll */
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  navbar.style.boxShadow =
    window.scrollY > 10 ? "0 8px 30px rgba(0,0,0,0.6)" : "none";
});

/* Liquid ripple position tracking */
document.querySelectorAll(".btn-primary, .btn-outline").forEach(btn => {
  btn.addEventListener("mousemove", e => {
    const rect = btn.getBoundingClientRect();
    btn.style.setProperty("--x", `${e.clientX - rect.left}px`);
    btn.style.setProperty("--y", `${e.clientY - rect.top}px`);
  });
});
