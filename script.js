// Mobile nav toggle
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.navtoggle');
  const links = document.querySelector('.navlinks');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
  }

  // Terminal boot sequence (index page only)
  const lines = document.querySelectorAll('.console-line');
  lines.forEach((line, i) => {
    line.style.animation = `fadein .4s ease forwards`;
    line.style.animationDelay = `${i * 0.45}s`;
  });

  const style = document.createElement('style');
  style.textContent = `@keyframes fadein{ from{opacity:0; transform:translateY(4px);} to{opacity:1; transform:translateY(0);} }`;
  document.head.appendChild(style);

  // Stagger loss bars
  document.querySelectorAll('.lossbars i').forEach((bar, i) => {
    bar.style.animationDelay = `${0.9 + i * 0.08}s`;
  });
});
