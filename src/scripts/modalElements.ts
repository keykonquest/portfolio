import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';

const projectCards = document.querySelectorAll('.project-card');
const certCards = document.querySelectorAll('.cert-card');


// Initialize Swiper objects
function makeSwiper(dialog: HTMLDialogElement) {

    const swiperElement = dialog.querySelector<HTMLElement>('.swiper');

    if (!swiperElement) return;

    const wrapper = swiperElement.querySelector<HTMLElement>('.swiper-slide');

    if (!wrapper) return;

    const swiper = new Swiper(swiperElement, {
        modules: [Navigation],
        slidesPerView: 1,
        spaceBetween: 20,
        init: false,
        speed: 0,
        observer: true,
        observeParents: true,
        updateOnWindowResize: true,
        pagination: {el: swiperElement.querySelector<HTMLElement>('.swiper-pagination')},
        navigation: {
            nextEl: swiperElement.querySelector<HTMLElement>('.swiper-button-next'),
            prevEl: swiperElement.querySelector<HTMLElement>('.swiper-button-prev'),
        },
    });

    return swiper
}


// Open modal window on button/ thumbnail click
function openSwiper(dialog: HTMLDialogElement, swiper: Swiper, modalClose: HTMLButtonElement) {
    modalClose.style.opacity = '0';

    dialog.showModal();

    if (!swiper.initialized) {
        swiper.init();
    } else {
        swiper.update();
    }

    setTimeout(() => {
        modalClose.style.opacity = '1';
    }, 600);
}


// Close modal window on external click
function externalClickExit(swiper: Swiper, dialog: HTMLDialogElement, event: MouseEvent) {
    const activeSlide = swiper.slides[swiper.activeIndex];
        const slideImage = activeSlide?.querySelector('img');

        const right = swiper.navigation.nextEl;
        const left = swiper.navigation.prevEl;

        if (!slideImage) return;

        const dialogBounds = slideImage.getBoundingClientRect();

        const clickedOutside: boolean =
            (event.clientX > dialogBounds.right ||
            event.clientX < dialogBounds.left ||
            event.clientY > dialogBounds.bottom ||
            event.clientY < dialogBounds.top) && (
                event.target !== left && event.target !== right
            );


        if (clickedOutside) dialog.close();
}


projectCards.forEach((card) => {

    const projectModalThumb = card.querySelector<HTMLButtonElement>('.project-modal-trigger');
    const dialog = card.querySelector<HTMLDialogElement>('.project-modal');
    const modalClose = card.querySelector<HTMLButtonElement>('.project-modal-close');

    if (!projectModalThumb || !dialog || !modalClose) return;

    const swiper = makeSwiper(dialog)

    if (!swiper) return;

    projectModalThumb.addEventListener('click', () => {
        openSwiper(dialog, swiper, modalClose);
    });

    modalClose.addEventListener('click', () => {
        dialog.close();
    });

    dialog.addEventListener('click', (event: MouseEvent) => {
        externalClickExit(swiper, dialog, event)
    });

});


certCards.forEach((card) => {

    const certModalThumb = card.querySelector<HTMLButtonElement>('.cert-modal-trigger');
    const dialog = card.querySelector<HTMLDialogElement>('.project-modal');
    const modalClose = card.querySelector<HTMLButtonElement>('.project-modal-close');

    if (!certModalThumb || !dialog || !modalClose) return;

    const swiper = makeSwiper(dialog)

    if (!swiper) return;

    certModalThumb.addEventListener('click', () => {
        openSwiper(dialog, swiper, modalClose);
    });

    modalClose.addEventListener('click', () => {
        dialog.close();
    });

    dialog.addEventListener('click', (event: MouseEvent) => {
        externalClickExit(swiper, dialog, event)
    });

});