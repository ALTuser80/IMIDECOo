// Nav scroll state
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.section h2, .card, .gallery figure, .reviews blockquote, .prose, .info, .form').forEach(el => {
  el.classList.add('reveal'); io.observe(el);
});

// Contact form
const form = document.getElementById('contactForm');
const msg = document.getElementById('formMsg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  if (!data.name || !data.phone || !data.message) return;
  msg.textContent = 'Merci ' + data.name + ', votre demande a bien été reçue. Nous vous recontactons rapidement.';
  form.reset();
});
