// ── Dark mode ──────────────────────────────────────────
const html = document.documentElement;
const toggle = document.getElementById('dark-toggle');

function applyDark(on) {
  html.classList.toggle('dark', on);
}

// Initialise from storage, fall back to OS preference
const stored = localStorage.getItem('darkMode');
if (stored !== null) {
  applyDark(stored === 'true');
} else {
  applyDark(window.matchMedia('(prefers-color-scheme: dark)').matches);
}

toggle.addEventListener('click', () => {
  const isDark = html.classList.contains('dark');
  applyDark(!isDark);
  localStorage.setItem('darkMode', String(!isDark));
});

// ── Auto-hide header on scroll ─────────────────────────
const header = document.getElementById('site-header');
let lastY = 0;
let hideTimer;

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y > lastY && y > 80) {
    header.classList.add('hidden');
  } else {
    header.classList.remove('hidden');
  }
  lastY = y;

  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => header.classList.remove('hidden'), 2000);
}, { passive: true });

// ── Expandable bio ─────────────────────────────────────
const expandBtn = document.getElementById('expand-btn');
const moreText  = document.getElementById('about-more');

expandBtn.addEventListener('click', () => {
  const expanded = expandBtn.getAttribute('aria-expanded') === 'true';
  moreText.hidden = expanded;
  expandBtn.setAttribute('aria-expanded', String(!expanded));
  expandBtn.textContent = expanded ? 'More ↓' : 'Less ↑';
});
