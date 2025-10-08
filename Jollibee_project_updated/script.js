// Basic interactive behaviors: mobile menu toggle and accessible dropdown focus handling.

// Mobile nav
const mobileToggle = document.getElementById('mobileToggle');
const mobileNav = document.getElementById('mobileNav');
const mobileClose = document.getElementById('mobileClose');

mobileToggle.addEventListener('click', () => {
  mobileNav.setAttribute('aria-hidden', 'false');
  mobileNav.classList.add('open');
});
mobileClose.addEventListener('click', () => {
  mobileNav.setAttribute('aria-hidden', 'true');
  mobileNav.classList.remove('open');
});

// Simple keyboard accessibility for dropdowns
document.querySelectorAll('.has-dropdown > a').forEach(a => {
  a.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const parent = a.parentElement;
      parent.classList.toggle('open');
      const dd = parent.querySelector('.dropdown');
      if (dd) dd.style.display = parent.classList.contains('open') ? 'block' : 'none';
    }
  });
});

/* Small CSS injection for mobile nav animation */
const mobileCss = document.createElement('style');
mobileCss.innerHTML = `
.mobile-nav{position:fixed;inset:0;background:rgba(0,0,0,0.4);display:none;z-index:60}
.mobile-nav .mobile-inner{background:#fff;width:280px;height:100%;padding:1rem;transform:translateX(-100%);transition:transform .28s}
.mobile-nav.open{display:block}
.mobile-nav.open .mobile-inner{transform:translateX(0)}
.mobile-inner button{background:transparent;border:0;font-size:22px;margin-bottom:0.5rem}
.mobile-inner ul{list-style:none;padding:0}
.mobile-inner a{display:block;padding:0.6rem 0;text-decoration:none;color:#333}
`;
document.head.appendChild(mobileCss);

// When mobileNav has class open toggle display
const observer = new MutationObserver(() => {
  if (mobileNav.classList.contains('open')) {
    mobileNav.style.display = 'block';
  } else {
    mobileNav.style.display = 'none';
  }
});
observer.observe(mobileNav, {attributes: true, attributeFilter: ['class']});



function toggleForm(){
  const form = document.getElementById("franchiseForm");
  form.style.display = form.style.display === "block" ? "none" : "block";
}
