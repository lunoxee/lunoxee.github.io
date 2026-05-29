(function () {
    const images = Array.from(document.querySelectorAll('main img, .container img'))
        .filter((image) => !image.closest('.image-lightbox'));

    if (!images.length) {
        return;
    }

    const lightbox = document.createElement('div');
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

    const enlargedImage = lightbox.querySelector('.image-lightbox__image');
    const caption = lightbox.querySelector('.image-lightbox__caption');
    const closeButton = lightbox.querySelector('.image-lightbox__close');

    function openImage(image) {
        enlargedImage.src = image.currentSrc || image.src;
        enlargedImage.alt = image.alt || '';
        caption.textContent = image.alt || '';
        caption.hidden = !image.alt;
        lightbox.hidden = false;
        document.body.classList.add('lightbox-open');
        closeButton.focus();
    }

    function closeImage() {
        lightbox.hidden = true;
        document.body.classList.remove('lightbox-open');
        enlargedImage.removeAttribute('src');
    }

    images.forEach((image) => {
        image.classList.add('lightbox-enabled');
        image.setAttribute('tabindex', '0');
        image.setAttribute('role', 'button');
        image.setAttribute('aria-label', image.alt ? `Agrandir l'image : ${image.alt}` : 'Agrandir l'image');

        image.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            openImage(image);
        });

        image.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                event.stopPropagation();
                openImage(image);
            }
        });
    });

    lightbox.addEventListener('click', (event) => {
        event.stopPropagation();

        if (event.target === lightbox || event.target === closeButton) {
            closeImage();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !lightbox.hidden) {
            closeImage();
        }
    });
}());
