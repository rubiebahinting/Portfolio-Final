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
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const subject = encodeURIComponent('Hello from ' + form.elements.name.value);
    const body = encodeURIComponent(document.getElementById('message').value);
    const to = 's25101307@stu.edu.tw';
    if (window.matchMedia('(pointer: coarse)').matches) {
      // Phones and tablets: open the email app
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    } else {
      // Computers: open a ready-to-send Gmail message in a new tab
      window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`, '_blank');
    }
  });
}
