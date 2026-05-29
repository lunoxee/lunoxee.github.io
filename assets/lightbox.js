(function () {
    let lightbox;
    let enlargedImage;
    let caption;
    let closeButton;

    function getPageImages() {
        return Array.from(document.querySelectorAll('main img, .container img'))
            .filter((image) => !image.closest('.image-lightbox'));
    }

    function prepareImage(image) {
        image.classList.add('lightbox-enabled');
        image.setAttribute('tabindex', '0');
        image.setAttribute('role', 'button');
        image.setAttribute('aria-label', image.alt ? `Agrandir l'image : ${image.alt}` : "Agrandir l'image");
    }

    function prepareImages() {
        getPageImages().forEach(prepareImage);
    }

    function ensureLightbox() {
        if (lightbox) {
            return;
        }

        lightbox = document.createElement('div');
        lightbox.className = 'image-lightbox';
        lightbox.hidden = true;
        lightbox.innerHTML = [
            "<button class=\"image-lightbox__close\" type=\"button\" aria-label=\"Fermer l'image agrandie\">&times;</button>",
            '<figure class="image-lightbox__figure">',
            '<img class="image-lightbox__image" alt="">',
            '<figcaption class="image-lightbox__caption"></figcaption>',
            '</figure>'
        ].join('');

        document.body.appendChild(lightbox);
        enlargedImage = lightbox.querySelector('.image-lightbox__image');
        caption = lightbox.querySelector('.image-lightbox__caption');
        closeButton = lightbox.querySelector('.image-lightbox__close');
    }

    function openImage(image) {
        ensureLightbox();
        enlargedImage.src = image.currentSrc || image.src;
        enlargedImage.alt = image.alt || '';
        caption.textContent = image.alt || '';
        caption.hidden = !image.alt;
        lightbox.hidden = false;
        document.body.classList.add('lightbox-open');
        closeButton.focus();
    }

    function closeImage() {
        if (!lightbox || lightbox.hidden) {
            return;
        }

        lightbox.hidden = true;
        document.body.classList.remove('lightbox-open');
        enlargedImage.removeAttribute('src');
    }

    function handleClick(event) {
        const target = event.target instanceof Element ? event.target : event.target.parentElement;
        if (!target) {
            return;
        }

        const closeTarget = target.closest('.image-lightbox__close');

        if (closeTarget || target.classList.contains('image-lightbox')) {
            event.preventDefault();
            event.stopImmediatePropagation();
            closeImage();
            return;
        }

        if (target.closest('.image-lightbox')) {
            event.preventDefault();
            event.stopImmediatePropagation();
            return;
        }

        const image = target.closest('img');
        if (!image || image.closest('.image-lightbox') || !getPageImages().includes(image)) {
            return;
        }

        event.preventDefault();
        event.stopImmediatePropagation();
        openImage(image);
    }

    function handleKeydown(event) {
        if (event.key === 'Escape') {
            if (lightbox && !lightbox.hidden) {
                event.stopImmediatePropagation();
            }
            closeImage();
            return;
        }

        if (event.key !== 'Enter' && event.key !== ' ') {
            return;
        }

        const image = document.activeElement;
        if (!image?.matches?.('main img, .container img') || image.closest('.image-lightbox')) {
            return;
        }

        event.preventDefault();
        event.stopImmediatePropagation();
        openImage(image);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', prepareImages, { once: true });
    } else {
        prepareImages();
    }

    document.addEventListener('click', handleClick, true);
    document.addEventListener('keydown', handleKeydown, true);

    new MutationObserver(prepareImages).observe(document.documentElement, {
        childList: true,
        subtree: true
    });
}());
