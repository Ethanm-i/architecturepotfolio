const slider = document.querySelector(".slider");
if (slider) {
  const slides = [...slider.querySelectorAll(".slide")];
  const controls = slider.querySelector(".slider-controls");
  const count = slider.querySelector(".slider-count");
  const projectTitle = slider.querySelector(".project-title");
  const projectDescription = slider.querySelector(".projectdiscription");
  let current = 0;
  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.hidden = i !== current;
    });
    projectTitle.textContent = slides[current].dataset.title;
    projectDescription.textContent = slides[current].dataset.description;
    count.textContent =
      String(current + 1).padStart(2, "0") +
      " / " +
      String(slides.length).padStart(2, "0");
  }
  if (slides.length > 1) {
    slider.classList.add("slider-ready");
    controls.hidden = false;
    slider
      .querySelector(".slider-prev")
      .addEventListener("click", () => showSlide(current - 1));
    slider
      .querySelector(".slider-next")
      .addEventListener("click", () => showSlide(current + 1));
    showSlide(0);
  }
}

const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#main-navigation');
const scrollHeader = document.querySelector('.site-header');
let menuClosingUntil = 0;
let hideHeaderTimer;

function setMenu(open) {
  if (!menu || !menuButton) return;
  menu.classList.toggle('menu-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  if (open) {
    menuClosingUntil = 0;
    clearTimeout(hideHeaderTimer);
    scrollHeader?.classList.remove('header-hidden');
  }
}

if (menuButton && menu) {
  menuButton.closest('.site-header').classList.add('menu-ready');
  menuButton.hidden = false;
  menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') { setMenu(false); menuButton.focus(); } });
  window.addEventListener('resize', () => { if (window.innerWidth > 700) setMenu(false); });
}

if (scrollHeader) {
  let lastScrollY = Math.max(0, window.scrollY);
  window.addEventListener('scroll', () => {
    const currentY = Math.max(0, window.scrollY);
    scrollHeader.classList.toggle('header-scrolled', currentY > 20);
    const change = currentY - lastScrollY;
    if (Math.abs(change) < 5 && currentY > 20) return;
    if (menuButton?.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuClosingUntil = Date.now() + (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 320);
    }
    clearTimeout(hideHeaderTimer);
    const hide = currentY > scrollHeader.offsetHeight && change > 0;
    if (hide) {
      const delay = Math.max(0, menuClosingUntil - Date.now());
      if (delay) hideHeaderTimer = setTimeout(() => scrollHeader.classList.add('header-hidden'), delay);
      else scrollHeader.classList.add('header-hidden');
    } else {
      scrollHeader.classList.remove('header-hidden');
    }
    lastScrollY = currentY;
  }, { passive: true });
}

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const recipient = contactForm.dataset.recipient.trim();
    const status = contactForm.querySelector('.contact-status');
    if (!recipient) {
      status.textContent = 'The contact form needs an email address before it can send messages.';
      return;
    }
    const data = new FormData(contactForm);
    const subject = encodeURIComponent('Portfolio inquiry from ' + data.get('name'));
    const body = encodeURIComponent('Name: ' + data.get('name') + '\nEmail: ' + data.get('email') + '\n\n' + data.get('message'));
    status.textContent = 'Opening your email app to send your message.';
    window.location.href = 'mailto:' + encodeURIComponent(recipient) + '?subject=' + subject + '&body=' + body;
  });
}
