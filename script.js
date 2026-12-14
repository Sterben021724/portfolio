const pages = Array.from(document.querySelectorAll('.page'));
const navigationLinks = Array.from(document.querySelectorAll('.nav-link'));
const pageLinks = Array.from(document.querySelectorAll('[data-page]'));

function showPage(pageId, updateHistory = true) {
  const target = document.getElementById(pageId);
  if (!target || !target.classList.contains('page')) return;

  pages.forEach((page) => {
    const isActive = page === target;
    page.hidden = !isActive;
    page.classList.toggle('active', isActive);
  });

  navigationLinks.forEach((link) => {
    const isActive = link.dataset.page === pageId;
    link.classList.toggle('active', isActive);
    if (isActive) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  if (updateHistory) {
    history.replaceState(null, '', `#${pageId}`);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

pageLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const pageId = link.dataset.page;
    if (!pageId) return;
    event.preventDefault();
    showPage(pageId);
  });
});

window.addEventListener('hashchange', () => {
  showPage(window.location.hash.slice(1) || 'home', false);
});

showPage(window.location.hash.slice(1) || 'home', false);
