const root = document.documentElement;
const themeButton = document.getElementById('theme');
const menuButton = document.getElementById('menu');

function setTheme(mode) {
  root.dataset.theme = mode;
  themeButton.textContent = mode === 'dark' ? '☀️' : '🌙';
}
let saved = 'light';
try { saved = localStorage.getItem('theme') || 'light'; } catch (e) {}
setTheme(saved);

themeButton.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  try { localStorage.setItem('theme', next); } catch (e) {}
});

root.classList.add('js');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', open);
  document.getElementById('nav').classList.toggle('open', open);
});

const form = document.getElementById('contact-form');
if (form) {
  const status = document.getElementById('form-status');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.textContent = 'Sending...';
    try {
      const response = await fetch('https://formspree.io/f/xpprorgo', {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (!response.ok) throw new Error('Not sent');
      form.reset();
      status.textContent = 'Message sent! Thank you.';
    } catch (error) {
      status.textContent = 'Sorry, your message was not sent. Please try again.';
    }
  });

  document.getElementById('gmail').addEventListener('click', () => {
    if (!form.reportValidity()) return;
    const subject = encodeURIComponent('Hello from ' + form.elements.name.value);
    const body = encodeURIComponent(form.elements.message.value);
    const to = 's25101307@stu.edu.tw';
    if (window.matchMedia('(pointer: coarse)').matches) {
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    } else {
      window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`, '_blank');
    }
  });
}
