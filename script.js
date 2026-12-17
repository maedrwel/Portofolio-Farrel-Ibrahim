(() => {
  const ready = () => {
    document.body.classList.add('js-ready');

    const menuButton = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.primary-nav');
    const navLinks = [...document.querySelectorAll('.primary-nav a[href^="#"]')];
    const revealItems = document.querySelectorAll('.reveal');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (menuButton && nav) {
      menuButton.addEventListener('click', () => {
        const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
        menuButton.setAttribute('aria-expanded', String(!isOpen));
        menuButton.setAttribute('aria-label', isOpen ? 'Buka menu' : 'Tutup menu');
        nav.classList.toggle('is-open', !isOpen);
      });

      navLinks.forEach((link) => {
        link.addEventListener('click', () => {
          nav.classList.remove('is-open');
          menuButton.setAttribute('aria-expanded', 'false');
          menuButton.setAttribute('aria-label', 'Buka menu');
        });
      });

      document.addEventListener('click', (event) => {
        if (!nav.contains(event.target) && !menuButton.contains(event.target)) {
          nav.classList.remove('is-open');
          menuButton.setAttribute('aria-expanded', 'false');
          menuButton.setAttribute('aria-label', 'Buka menu');
        }
      });
    }

    if ('IntersectionObserver' in window && !reduceMotion) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
      revealItems.forEach((item) => revealObserver.observe(item));
    } else {
      revealItems.forEach((item) => item.classList.add('is-visible'));
    }

    const sections = [...document.querySelectorAll('main section[id]')];
    if ('IntersectionObserver' in window) {
      const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            if (link.getAttribute('href') === `#${entry.target.id}`) {
              link.setAttribute('aria-current', 'location');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        });
      }, { rootMargin: '-35% 0px -55% 0px' });
      sections.forEach((section) => sectionObserver.observe(section));
    }

    const copyButton = document.querySelector('.copy-email');
    if (copyButton) {
      const originalText = 'Salin alamat email';
      copyButton.addEventListener('click', async () => {
        const email = copyButton.dataset.email;
        try {
          await navigator.clipboard.writeText(email);
          copyButton.innerHTML = 'Email berhasil disalin <span aria-hidden="true">✓</span>';
        } catch {
          window.location.href = `mailto:${email}`;
          copyButton.innerHTML = 'Buka aplikasi email <span aria-hidden="true">↗</span>';
        }
        window.setTimeout(() => {
          copyButton.innerHTML = `${originalText} <span aria-hidden="true">⎘</span>`;
        }, 2200);
      });
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ready, { once: true });
  } else {
    ready();
  }
})();
