const appointment = document.querySelector('#appointment');
const treatmentDialog = document.querySelector('#treatmentdialog');
const reason = document.querySelector('#reason');
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
const treatments = {
  implant: {
    name: 'Dental implants',
    icon: 'implant',
    description: 'If you are considering replacing a missing tooth, arrange an implant consultation. Dr. Kate can assess the area, review any imaging you bring, and discuss treatment options, costs, and the visits involved.'
  },
  general: {
    name: 'General dentistry',
    icon: 'tooth',
    description: 'Book a check-up for a toothache, sensitivity, or routine dental care. The clinic offers root canal treatment and can help you understand the findings and the options for your tooth.'
  }
};
function openBooking(topic) {
  reason.value = topic || 'General consultation';
  appointment.showModal();
}
document.querySelectorAll('[data-book]').forEach(button => {
  button.addEventListener('click', () => openBooking(button.dataset.book));
});
let chosenTreatment;
document.querySelectorAll('[data-treatment]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    chosenTreatment = treatments[link.dataset.treatment];
    document.querySelector('#treattitle').textContent = chosenTreatment.name;
    document.querySelector('#treatdesc').textContent = chosenTreatment.description;
    document.querySelector('#treaticon').replaceChildren(link.querySelector('.icon').cloneNode(true));
    treatmentDialog.showModal();
  });
});
document.querySelector('#treatbook').addEventListener('click', () => {
  treatmentDialog.close();
  openBooking(chosenTreatment.name);
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.dismiss').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
});
document.querySelector('#apptform').addEventListener('submit', event => {
  event.preventDefault();
  const message = 'Hello Dr. Kate’s Dental Care, I would like to request an appointment for ' + reason.value + '. Please let me know which times are available.';
  window.open('https://wa.me/918055251205?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
});
function showMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menu.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
}
menu.addEventListener('click', () => showMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!event.target.closest('.navbar')) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    showMenu(false);
    menu.focus();
  }
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => showMenu(false)));
const navLinks = Array.from(nav.querySelectorAll('a'));
function highlightSection() {
  const links = navLinks.filter(link => document.querySelector(link.hash).getBoundingClientRect().top < window.innerHeight * 0.45);
  const current = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3 ? navLinks.at(-1) : links.at(-1) || navLinks[0];
  navLinks.forEach(link => {
    link.classList.toggle('selected', link === current);
    if (link === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlightSection, {passive:true});
highlightSection();
