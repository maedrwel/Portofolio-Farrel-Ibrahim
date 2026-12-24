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

    const lifeSkillGrid = document.querySelector('.life-skill-grid');
    const featuredSkill = document.querySelector('.life-skill-featured');
    const skillDialog = document.querySelector('#public-speaking-dialog');

    if (lifeSkillGrid && featuredSkill) {
      featuredSkill.addEventListener('mouseenter', () => {
        lifeSkillGrid.classList.add('is-focusing');
      });
      featuredSkill.addEventListener('mouseleave', () => {
        if (!featuredSkill.classList.contains('is-active')) {
          lifeSkillGrid.classList.remove('is-focusing');
        }
      });
      featuredSkill.addEventListener('focus', () => {
        lifeSkillGrid.classList.add('is-focusing');
      });
      featuredSkill.addEventListener('blur', () => {
        if (!featuredSkill.classList.contains('is-active')) {
          lifeSkillGrid.classList.remove('is-focusing');
        }
      });
    }

    if (featuredSkill && skillDialog) {
      const closeButton = skillDialog.querySelector('.skill-dialog-close');
      featuredSkill.addEventListener('click', () => {
        featuredSkill.classList.add('is-active');
        lifeSkillGrid.classList.remove('is-focusing');
        skillDialog.showModal();
      });
      closeButton?.addEventListener('click', () => {
        skillDialog.close();
        featuredSkill.classList.remove('is-active');
      });
      skillDialog.addEventListener('click', (event) => {
        if (event.target === skillDialog) {
          skillDialog.close();
          featuredSkill.classList.remove('is-active');
        }
      });
      skillDialog.addEventListener('close', () => {
        featuredSkill.classList.remove('is-active');
      });
    }

    const languageGrid = document.querySelector('.language-grid');
    const languageTriggers = document.querySelectorAll('.language-trigger');

    languageTriggers.forEach((trigger) => {
      const dialog = document.getElementById(trigger.getAttribute('aria-controls'));
      if (!dialog || !languageGrid) return;

      const closeButton = dialog.querySelector('.skill-dialog-close');
      const clearFocus = () => {
        trigger.classList.remove('is-focused');
        if (!languageGrid.querySelector('.language-trigger.is-focused, .language-trigger.is-active')) {
          languageGrid.classList.remove('is-focusing');
        }
      };

      trigger.addEventListener('mouseenter', () => {
        languageGrid.classList.add('is-focusing');
        trigger.classList.add('is-focused');
      });
      trigger.addEventListener('mouseleave', clearFocus);
      trigger.addEventListener('focus', () => {
        languageGrid.classList.add('is-focusing');
        trigger.classList.add('is-focused');
      });
      trigger.addEventListener('blur', clearFocus);
      trigger.addEventListener('click', () => {
        trigger.classList.remove('is-focused');
        trigger.classList.add('is-active');
        languageGrid.classList.add('is-focusing');
        dialog.showModal();
      });
      closeButton?.addEventListener('click', () => dialog.close());
      dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
      });
      dialog.addEventListener('close', () => {
        trigger.classList.remove('is-active', 'is-focused');
        if (!languageGrid.querySelector('.language-trigger.is-focused, .language-trigger.is-active')) {
          languageGrid.classList.remove('is-focusing');
        }
      });
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ready, { once: true });
  } else {
    ready();
  }
})();
