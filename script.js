const btn = document.getElementById('menu-btn');
  const menu = document.getElementById('mobile-menu');
  btn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
  });

  const mobileDropdownBtn = document.getElementById('mobile-dropdown-btn');
  const mobileDropdownMenu = document.getElementById('mobile-dropdown-menu');
  mobileDropdownBtn.addEventListener('click', () => {
    mobileDropdownMenu.classList.toggle('hidden');
  });
