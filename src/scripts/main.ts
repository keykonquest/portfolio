// ************************ Navbar ************************

const toggle = document.querySelector<HTMLButtonElement>('#menu-toggle');
const menu = document.querySelector<HTMLElement>('#mobile-menu');
const mobileQuery = window.matchMedia('(max-width: 768px)');

if (toggle && menu) {
  // Event listener to flip the state of mobile menu when button clicked
  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    const flipState = !isOpen;
    toggle.setAttribute('aria-expanded', String(flipState));
    toggle.setAttribute(
      'aria-label',
      isOpen ? 'Open-navigation' : 'Close navigation'
    );
    menu.classList.toggle('active', flipState);
    menu.inert = !flipState;
  });

  // Event listener for closing the menu when clicking outside of it
  document.addEventListener('click', (event) => {
    const target = event.target as Node;
    if (
        menu.classList.contains('active') &&
        !menu.contains(target) &&
        !toggle.contains(target)
    ) {
        menu.classList.remove('active');
        menu.inert = true;
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation');
    }
  });

  // Change the attributes of menu depending on its state
  mobileQuery.addEventListener('change', () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
    menu.classList.remove('active');
    menu.inert = true;
  });

}


// ************************ Return to top ************************


const toTop = document.querySelector<HTMLAnchorElement>('.to-top');
const timeline = document.querySelector<HTMLElement>('#timeline');

if (toTop) {
    const updateToTop = () => {
        const reachedThreshold = timeline
            ? timeline.getBoundingClientRect().bottom <= window.innerHeight
            : window.scrollY >= window.innerHeight * 1.5;

        toTop.hidden = !reachedThreshold;
    };

    window.addEventListener('scroll', updateToTop, { passive: true });
    window.addEventListener('resize', updateToTop);
    updateToTop();
}

export {};