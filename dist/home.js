const languageControls = document.querySelectorAll('[data-lang]');
function selectLanguage(lang) {
  document.documentElement.lang = lang;
  document.title = lang === 'en' ? 'Huixin Chen · Fudan University' : '陈慧欣 Huixin Chen · 复旦大学';
  languageControls.forEach(b => b.setAttribute('aria-pressed', String(lang === b.dataset.lang)));
}
languageControls.forEach(b => b.onclick = () => selectLanguage(b.dataset.lang));
if (new URLSearchParams(location.search).get('lang') === 'en') selectLanguage('en');

const aliases = {projects:'research', academic:'education', practice:'tools', awards:'news',
  ai4ss:'research', 'ai4ss-cases':'research', 'ai4ss-writing':'writing'};
function showSection() {
  const key = location.hash.slice(1);
  if (['awards','practice','ai4ss','ai4ss-cases','ai4ss-writing','project-memory'].includes(key)) {
    location.replace('portfolio.html#' + (key === 'project-memory' ? 'awards' : key));
    return;
  }
  const destination = document.getElementById(aliases[key] || key);
  if (!destination) return;
  if (destination.matches('details')) destination.open = true;
  destination.scrollIntoView();
}
window.addEventListener('hashchange',showSection);
showSection();
let closed;
window.addEventListener('beforeprint', () => {
  closed = [...document.querySelectorAll('details:not([open])')];
  closed.forEach(d => d.open = true);
});
window.addEventListener('afterprint', () => closed?.forEach(d => d.open = false));
document.getElementById('print').onclick = () => window.print();
