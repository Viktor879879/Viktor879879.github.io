// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

// Safety net: if something below the fold never gets scrolled into view
// (headless renderers, link-preview bots, very short viewports), make sure
// it still becomes visible instead of staying hidden forever.
setTimeout(() => {
  revealEls.forEach(el => el.classList.add('visible'));
}, 2500);

// Copy email to clipboard. The address stays plain selectable text either way,
// so this is a convenience, not the only way to get it.
const copyBtn = document.getElementById('copyEmail');
const emailAddress = document.getElementById('emailAddress');

if (copyBtn && emailAddress) {
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(emailAddress.textContent.trim());
      copyBtn.textContent = 'Copied';
      copyBtn.classList.add('copied');
      setTimeout(() => {
        copyBtn.textContent = 'Copy';
        copyBtn.classList.remove('copied');
      }, 1600);
    } catch (err) {
      // Clipboard blocked (no HTTPS, denied permission): select the text instead
      // so the visitor can copy it manually.
      const range = document.createRange();
      range.selectNodeContents(emailAddress);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
  });
}

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
