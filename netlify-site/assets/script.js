const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
}
const cfg = window.PORTFOLIO_CONFIG || {};
const emailLink = document.getElementById('email-link');
const linkedinLink = document.getElementById('linkedin-link');
if (cfg.email && emailLink) {
  emailLink.href = `mailto:${cfg.email}`;
  emailLink.textContent = `${cfg.email} ↗`;
}
if (cfg.linkedin && linkedinLink) {
  linkedinLink.href = cfg.linkedin;
  linkedinLink.textContent = 'Connect on LinkedIn ↗';
}
