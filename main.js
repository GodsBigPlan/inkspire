
// Mobile nav toggle
const nav = document.querySelector('.nav');
const toggle = document.querySelector('.nav-toggle');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const ex = nav.getAttribute('aria-expanded') === 'true';
    nav.setAttribute('aria-expanded', String(!ex));
    toggle.setAttribute('aria-expanded', String(!ex));
  });
}

// Theme toggle (light/dark)
const btn = document.getElementById('themeToggle');
const key = 'inkspirenz-theme';
const apply = (t) => document.documentElement.dataset.theme = t;
const saved = localStorage.getItem(key) || 'dark';
apply(saved);
if (btn) {
  btn.setAttribute('aria-pressed', saved === 'dark' ? 'true' : 'false');
  btn.addEventListener('click', () => {
    const curr = document.documentElement.dataset.theme || 'dark';
    const next = curr === 'dark' ? 'light' : 'dark';
    apply(next);
    localStorage.setItem(key, next);
    btn.setAttribute('aria-pressed', next === 'dark' ? 'true' : 'false');
  });
}

// Year in footer
const y = document.getElementById('y');
if (y) y.textContent = new Date().getFullYear();
