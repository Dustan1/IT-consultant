// Mobile menu toggle
    const mobileBtn = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('icon-open');
    const iconClose = document.getElementById('icon-close');

    mobileBtn.addEventListener('click', () => {
      const expanded = mobileBtn.getAttribute('aria-expanded') === 'true';
      mobileBtn.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.classList.toggle('hidden');
      iconOpen.classList.toggle('hidden');
      iconClose.classList.toggle('hidden');
    });

// Mobile dropdown toggle
    const mobileDropdownBtn = document.getElementById('mobile-dropdown-button');
    const mobileDropdown = document.getElementById('mobile-dropdown');
    const mobileDropdownIcon = document.getElementById('mobile-dropdown-icon');

    mobileDropdownBtn.addEventListener('click', () => {
      const isHidden = mobileDropdown.classList.contains('hidden');
      if (isHidden) {
        mobileDropdown.classList.remove('hidden');
        mobileDropdownIcon.classList.add('rotate-180');
      } else {
        mobileDropdown.classList.add('hidden');
        mobileDropdownIcon.classList.remove('rotate-180');
      }
    });

    // Close mobile menu when clicking outside (optional enhancement)
    document.addEventListener('click', (e) => {
      const target = e.target;
      if (!mobileMenu.contains(target) && !mobileBtn.contains(target)) {
        if (!mobileMenu.classList.contains('hidden')) {
          mobileMenu.classList.add('hidden');
          iconOpen.classList.remove('hidden');
          iconClose.classList.add('hidden');
          mobileBtn.setAttribute('aria-expanded', 'false');
        }
      }
    });
