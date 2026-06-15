/* ===== Navigace — mobilní menu ===== */
const nav = document.querySelector('.nav');
const navWrapper = document.querySelector('.nav-wrapper');
const toggle = document.querySelector('.nav__toggle');

function closeMenu() {
  nav.classList.remove('is-open');
  navWrapper?.classList.remove('is-open');
  toggle?.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  navWrapper?.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
});

/* Zavři menu po kliknutí na odkaz */
document.querySelectorAll('.nav__links a, .nav__cta').forEach(link => {
  link.addEventListener('click', closeMenu);
});

/* ===== Scroll reveal ===== */
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ===== Aktuální rok v patičce ===== */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ===== Formulář — mailto fallback ===== */
function handleFormSubmit(e) {
  const form = e.target;
  const jmeno  = form.jmeno?.value.trim();
  const email  = form.email?.value.trim();
  const zprava = form.zprava?.value.trim();

  if (!jmeno || !email || !zprava) {
    e.preventDefault();
    alert('Prosím vyplň všechna pole.');
    return false;
  }

  /* Přesměruj na mailto s předvyplněným tělem */
  const body = `Jméno: ${jmeno}\nE-mail: ${email}\n\n${zprava}`;
  window.location.href =
    `mailto:zuzana.chlupova@protonmail.com?subject=Zpráva od ${encodeURIComponent(jmeno)}&body=${encodeURIComponent(body)}`;

  e.preventDefault();
  return false;
}
