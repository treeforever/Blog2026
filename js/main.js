// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  links.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    })
  );
}

// Gallery filters
const filterButtons = document.querySelectorAll('.filter-btn');
const workCards = document.querySelectorAll('.work-card');
filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    workCards.forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

// Email subscribe
// NOTE: This is a front-end-only demo. Emails are saved to localStorage.
// To collect real subscribers, point the form at a service such as
// Buttondown, ConvertKit, or Mailchimp (set the form's `action` and remove
// the preventDefault below), or post to your own API endpoint.
const form = document.querySelector('.subscribe-form');
if (form) {
  const input = form.querySelector('input[type="email"]');
  const message = document.querySelector('.form-message');
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = input.value.trim().toLowerCase();
    message.className = 'form-message';

    if (!EMAIL_RE.test(email)) {
      message.textContent = 'Please enter a valid email address.';
      message.classList.add('error');
      input.focus();
      return;
    }

    const subscribers = JSON.parse(localStorage.getItem('subscribers') || '[]');
    if (subscribers.includes(email)) {
      message.textContent = "You're already subscribed — thanks!";
      message.classList.add('success');
      return;
    }

    subscribers.push(email);
    localStorage.setItem('subscribers', JSON.stringify(subscribers));
    message.textContent = 'Thanks for subscribing! Watch your inbox for the next post.';
    message.classList.add('success');
    form.reset();
  });
}

// Footer year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
