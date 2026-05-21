export function BurgerOpen() {
    const header = document.querySelector('.header');
    const burger = document.querySelector('.header__burger');

    if (!header || !burger) return;

    burger.addEventListener('click', () => {
        header.classList.toggle('header--open');
    });
}
