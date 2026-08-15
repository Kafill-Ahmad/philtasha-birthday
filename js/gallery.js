/* =========================================================
   PHILTASHA — GALLERY.JS
   Premium Memory Gallery / Lightbox
   ========================================================= */

"use strict";


document.addEventListener("DOMContentLoaded", () => {

    initGallery();

});


/* =========================================================
   01. INITIALIZE
   ========================================================= */

function initGallery() {

    const galleryItems =
        document.querySelectorAll(
            "[data-gallery-item]"
        );


    if (!galleryItems.length) {
        return;
    }


    const lightbox =
        createLightbox();


    const state = {

        items:
            Array.from(galleryItems),

        current:
            0,

        startX:
            0,

        startY:
            0,

        isOpen:
            false

    };


    galleryItems.forEach(
        (item, index) => {

            item.addEventListener(
                "click",
                event => {

                    event.preventDefault();

                    openGallery(
                        index
                    );

                }
            );

        }
    );


    function openGallery(index) {

        state.current =
            normalizeIndex(
                index,
                state.items.length
            );


        state.isOpen =
            true;


        lightbox.classList.add(
            "active"
        );


        document.body.classList.add(
            "lightbox-open"
        );


        updateLightbox();


        /*
         * Focus close button for
         * keyboard accessibility.
         */

        setTimeout(() => {

            lightbox
                .querySelector(
                    ".gallery-close"
                )
                ?.focus();

        }, 50);

    }


    function closeGallery() {

        state.isOpen =
            false;


        lightbox.classList.remove(
            "active"
        );


        document.body.classList.remove(
            "lightbox-open"
        );


        /*
         * Clear image after transition.
         */

        setTimeout(() => {

            if (
                !state.isOpen
            ) {

                lightbox
                    .querySelector(
                        ".gallery-image"
                    )
                    .removeAttribute(
                        "src"
                    );

            }

        }, 350);

    }


    function showNext() {

        if (
            !state.items.length
        ) {
            return;
        }


        state.current =
            normalizeIndex(
                state.current + 1,
                state.items.length
            );


        updateLightbox();

    }


    function showPrevious() {

        if (
            !state.items.length
        ) {
            return;
        }


        state.current =
            normalizeIndex(
                state.current - 1,
                state.items.length
            );


        updateLightbox();

    }


    function updateLightbox() {

        const item =
            state.items[
                state.current
            ];


        if (!item) return;


        const image =
            getGalleryImage(
                item
            );


        const title =
            item.dataset.galleryTitle ||
            image?.alt ||
            "A beautiful memory";


        const description =
            item.dataset.galleryDescription ||
            "";


        const imageElement =
            lightbox.querySelector(
                ".gallery-image"
            );


        const titleElement =
            lightbox.querySelector(
                ".gallery-title"
            );


        const descriptionElement =
            lightbox.querySelector(
                ".gallery-description"
            );


        const counterElement =
            lightbox.querySelector(
                ".gallery-counter"
            );


        if (image) {

            const source =
                image.dataset.src ||
                image.currentSrc ||
                image.src;


            imageElement.src =
                source;


            imageElement.alt =
                title;

        }


        titleElement.textContent =
            title;


        descriptionElement.textContent =
            description;


        counterElement.textContent =
            `${state.current + 1} / ${state.items.length}`;


        /*
         * Trigger a small image transition.
         */

        imageElement.classList.remove(
            "gallery-image-changing"
        );


        void imageElement.offsetWidth;


        imageElement.classList.add(
            "gallery-image-changing"
        );

    }


    /* =====================================================
       02. BUTTON CONTROLS
       ===================================================== */

    lightbox
        .querySelector(
            ".gallery-close"
        )
        .addEventListener(
            "click",
            closeGallery
        );


    lightbox
        .querySelector(
            ".gallery-next"
        )
        .addEventListener(
            "click",
            showNext
        );


    lightbox
        .querySelector(
            ".gallery-prev"
        )
        .addEventListener(
            "click",
            showPrevious
        );


    /*
     * Clicking backdrop closes gallery.
     */

    lightbox.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                lightbox
            ) {

                closeGallery();

            }

        }
    );


    /* =====================================================
       03. KEYBOARD CONTROLS
       ===================================================== */

    document.addEventListener(
        "keydown",
        event => {

            if (
                !state.isOpen
            ) {
                return;
            }


            switch (
                event.key
            ) {

                case "Escape":

                    closeGallery();

                    break;


                case "ArrowRight":

                    showNext();

                    break;


                case "ArrowLeft":

                    showPrevious();

                    break;

            }

        }
    );


    /* =====================================================
       04. TOUCH / SWIPE
       ===================================================== */

    const imageArea =
        lightbox.querySelector(
            ".gallery-stage"
        );


    imageArea.addEventListener(
        "touchstart",
        event => {

            const touch =
                event.changedTouches[0];


            state.startX =
                touch.clientX;


            state.startY =
                touch.clientY;

        },
        {
            passive: true
        }
    );


    imageArea.addEventListener(
        "touchend",
        event => {

            const touch =
                event.changedTouches[0];


            const endX =
                touch.clientX;


            const endY =
                touch.clientY;


            const deltaX =
                endX -
                state.startX;


            const deltaY =
                endY -
                state.startY;


            /*
             * Ignore mostly vertical swipes.
             */

            if (
                Math.abs(deltaY) >
                Math.abs(deltaX)
            ) {
                return;
            }


            const threshold =
                45;


            if (
                deltaX <
                -threshold
            ) {

                showNext();

            } else if (
                deltaX >
                threshold
            ) {

                showPrevious();

            }

        },
        {
            passive: true
        }
    );


    /* =====================================================
       05. PRELOAD ADJACENT IMAGES
       ===================================================== */

    function preloadAround() {

        const nextIndex =
            normalizeIndex(
                state.current + 1,
                state.items.length
            );


        const previousIndex =
            normalizeIndex(
                state.current - 1,
                state.items.length
            );


        [
            nextIndex,
            previousIndex
        ].forEach(index => {

            const image =
                getGalleryImage(
                    state.items[index]
                );


            if (!image) return;


            const source =
                image.dataset.src ||
                image.currentSrc ||
                image.src;


            if (!source) return;


            const preload =
                new Image();


            preload.src =
                source;

        });

    }


    /*
     * Wrap update function so
     * adjacent images preload.
     */

    const originalUpdate =
        updateLightbox;


    updateLightbox = function() {

        originalUpdate();

        preloadAround();

    };


    /* =====================================================
       06. EXPOSE API
       ===================================================== */

    window.PHILTASHA =
        window.PHILTASHA || {};


    window.PHILTASHA.gallery = {

        open: openGallery,

        close: closeGallery,

        next: showNext,

        previous: showPrevious

    };

}


/* =========================================================
   07. CREATE LIGHTBOX
   ========================================================= */

function createLightbox() {

    /*
     * Reuse existing lightbox if
     * the HTML already contains one.
     */

    let lightbox =
        document.querySelector(
            ".gallery-lightbox"
        );


    if (lightbox) {
        return lightbox;
    }


    lightbox =
        document.createElement(
            "div"
        );


    lightbox.className =
        "gallery-lightbox";


    lightbox.setAttribute(
        "role",
        "dialog"
    );


    lightbox.setAttribute(
        "aria-modal",
        "true"
    );


    lightbox.setAttribute(
        "aria-label",
        "Memory gallery"
    );


    lightbox.innerHTML = `

        <button
            class="gallery-close"
            type="button"
            aria-label="Close gallery"
        >
            ×
        </button>


        <button
            class="gallery-prev"
            type="button"
            aria-label="Previous memory"
        >
            ‹
        </button>


        <div class="gallery-stage">

            <div class="gallery-image-wrap">

                <img
                    class="gallery-image"
                    src=""
                    alt=""
                >

            </div>


            <div class="gallery-info">

                <span class="gallery-counter">
                    1 / 1
                </span>

                <h3 class="gallery-title">
                    A beautiful memory
                </h3>

                <p class="gallery-description"></p>

            </div>

        </div>


        <button
            class="gallery-next"
            type="button"
            aria-label="Next memory"
        >
            ›
        </button>

    `;


    document.body.appendChild(
        lightbox
    );


    return lightbox;

}


/* =========================================================
   08. GET IMAGE FROM GALLERY ITEM
   ========================================================= */

function getGalleryImage(
    item
) {

    if (!item) {
        return null;
    }


    /*
     * If item itself is an image.
     */

    if (
        item.tagName ===
        "IMG"
    ) {

        return item;

    }


    /*
     * Otherwise find image inside.
     */

    return item.querySelector(
        "img"
    );

}


/* =========================================================
   09. NORMALIZE INDEX
   ========================================================= */

function normalizeIndex(
    index,
    length
) {

    if (
        length <= 0
    ) {
        return 0;
    }


    if (
        index < 0
    ) {

        return length - 1;

    }


    if (
        index >= length
    ) {

        return 0;

    }


    return index;

}