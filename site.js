const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
const links = [...nav.querySelectorAll('a[href^="#"]')];
const sections = links.map(link => document.querySelector(link.hash));
const mobile = matchMedia('(max-width: 930px)');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
function resizeMenu(){
  menu.hidden = !mobile.matches;
  setMenu(false);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) setMenu(false);
});
mobile.addEventListener('change', resizeMenu);
resizeMenu();
document.documentElement.classList.add('enhanced');
function currentSection(){
  const marker = Math.min(window.innerHeight * .32, 245);
  let index = 0;
  sections.forEach((section,i) => {
    if (section.getBoundingClientRect().top <= marker) index = i;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) index = links.length - 1;
  links.forEach((link,i) => {
    if (i === index) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',currentSection,{passive:true});
window.addEventListener('resize',currentSection);
window.addEventListener('load',currentSection);
currentSection();
