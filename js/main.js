/* =========================================================
   PHILTASHA — MAIN.JS
   Global website controller
   ========================================================= */

"use strict";


/* =========================================================
   01. DOM READY
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    initPage();

});


/* =========================================================
   02. GLOBAL INITIALIZATION
   ========================================================= */

function initPage() {

    document.body.classList.add("page-loaded");

    initRevealAnimations();

    initSmoothScrolling();

    initExternalLinks();

    initImageLoading();

    initCurrentYear();

    initButtonFeedback();

    initPageTransition();

    initLazyImages();

}


/* =========================================================
   03. SCROLL REVEAL
   ========================================================= */

function initRevealAnimations() {

    const elements = document.querySelectorAll(
        ".reveal, " +
        ".fade-up, " +
        ".scroll-reveal, " +
        "[data-reveal]"
    );


    if (!elements.length) return;


    /*
     * If browser does not support IntersectionObserver,
     * simply show everything.
     */

    if (!("IntersectionObserver" in window)) {

        elements.forEach(element => {

            element.classList.add("visible");

        });

        return;

    }


    const observer = new IntersectionObserver(
        (entries, observerInstance) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;


                entry.target.classList.add("visible");


                /*
                 * Once visible, stop observing.
                 */

                observerInstance.unobserve(
                    entry.target
                );

            });

        },
        {
            threshold: 0.12,

            rootMargin:
                "0px 0px -60px 0px"
        }
    );


    elements.forEach(element => {

        observer.observe(element);

    });

}


/* =========================================================
   04. SMOOTH SCROLLING
   ========================================================= */

function initSmoothScrolling() {

    const links = document.querySelectorAll(
        'a[href^="#"]'
    );


    links.forEach(link => {

        link.addEventListener("click", event => {

            const targetId =
                link.getAttribute("href");


            if (
                !targetId ||
                targetId === "#"
            ) {
                return;
            }


            const target =
                document.querySelector(targetId);


            if (!target) return;


            event.preventDefault();


            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });


            /*
             * Update URL without jumping.
             */

            try {

                history.pushState(
                    null,
                    "",
                    targetId
                );

            } catch (error) {

                // Ignore history errors.

            }

        });

    });

}


/* =========================================================
   05. EXTERNAL / PAGE LINKS
   ========================================================= */

function initExternalLinks() {

    const links = document.querySelectorAll(
        "a[href]"
    );


    links.forEach(link => {

        const href =
            link.getAttribute("href");


        if (!href) return;


        /*
         * Ignore:
         * - anchors
         * - javascript
         * - mail
         * - tel
         */

        if (
            href.startsWith("#") ||
            href.startsWith("javascript:") ||
            href.startsWith("mailto:") ||
            href.startsWith("tel:")
        ) {
            return;
        }


        /*
         * Internal HTML page links get
         * a tiny transition.
         */

        if (
            href.endsWith(".html") ||
            href.includes("/pages/")
        ) {

            link.addEventListener(
                "click",
                event => {

                    /*
                     * Don't interfere with
                     * Ctrl/Cmd + click.
                     */

                    if (
                        event.ctrlKey ||
                        event.metaKey ||
                        event.shiftKey ||
                        event.button !== 0
                    ) {
                        return;
                    }


                    const target =
                        link.getAttribute("target");


                    if (
                        target === "_blank"
                    ) {
                        return;
                    }


                    event.preventDefault();


                    document.body.classList.add(
                        "page-exit"
                    );


                    const destination =
                        link.href;


                    setTimeout(() => {

                        window.location.href =
                            destination;

                    }, 350);

                }
            );

        }

    });

}


/* =========================================================
   06. IMAGE LOADING
   ========================================================= */

function initImageLoading() {

    const images =
        document.querySelectorAll("img");


    images.forEach(image => {

        /*
         * Already loaded images.
         */

        if (image.complete) {

            image.classList.add(
                "image-loaded"
            );

        } else {

            image.addEventListener(
                "load",
                () => {

                    image.classList.add(
                        "image-loaded"
                    );

                },
                {
                    once: true
                }
            );

        }


        /*
         * Failed image fallback.
         */

        image.addEventListener(
            "error",
            () => {

                image.classList.add(
                    "image-error"
                );

                console.warn(
                    "Image could not be loaded:",
                    image.src
                );

            },
            {
                once: true
            }
        );

    });

}


/* =========================================================
   07. LAZY IMAGES
   ========================================================= */

function initLazyImages() {

    const images =
        document.querySelectorAll(
            "img[data-src]"
        );


    if (!images.length) return;


    /*
     * Fallback for older browsers.
     */

    if (!("IntersectionObserver" in window)) {

        images.forEach(image => {

            loadLazyImage(image);

        });

        return;

    }


    const observer =
        new IntersectionObserver(
            (entries, observerInstance) => {

                entries.forEach(entry => {

                    if (
                        !entry.isIntersecting
                    ) {
                        return;
                    }


                    loadLazyImage(
                        entry.target
                    );


                    observerInstance.unobserve(
                        entry.target
                    );

                });

            },
            {
                rootMargin:
                    "250px 0px"
            }
        );


    images.forEach(image => {

        observer.observe(image);

    });

}


function loadLazyImage(image) {

    const source =
        image.getAttribute("data-src");


    if (!source) return;


    image.src = source;

    image.removeAttribute(
        "data-src"
    );

}


/* =========================================================
   08. CURRENT YEAR
   ========================================================= */

function initCurrentYear() {

    const yearElements =
        document.querySelectorAll(
            "[data-current-year]"
        );


    const year =
        new Date().getFullYear();


    yearElements.forEach(element => {

        element.textContent = year;

    });

}


/* =========================================================
   09. BUTTON FEEDBACK
   ========================================================= */

function initButtonFeedback() {

    const buttons =
        document.querySelectorAll(
            "button, .primary-button, .secondary-button, .outline-button"
        );


    buttons.forEach(button => {

        button.addEventListener(
            "pointerdown",
            () => {

                button.classList.add(
                    "is-pressed"
                );

            }
        );


        button.addEventListener(
            "pointerup",
            () => {

                setTimeout(() => {

                    button.classList.remove(
                        "is-pressed"
                    );

                }, 120);

            }
        );


        button.addEventListener(
            "pointerleave",
            () => {

                button.classList.remove(
                    "is-pressed"
                );

            }
        );

    });

}


/* =========================================================
   10. PAGE TRANSITION
   ========================================================= */

function initPageTransition() {

    /*
     * Prevent animation from staying active
     * if browser restores page from cache.
     */

    window.addEventListener(
        "pageshow",
        () => {

            document.body.classList.remove(
                "page-exit"
            );

        }
    );

}


/* =========================================================
   11. UTILITY — DEBOUNCE
   ========================================================= */

function debounce(
    callback,
    delay = 150
) {

    let timeout;


    return (...args) => {

        clearTimeout(timeout);


        timeout = setTimeout(
            () => {

                callback(...args);

            },
            delay
        );

    };

}


/* =========================================================
   12. UTILITY — THROTTLE
   ========================================================= */

function throttle(
    callback,
    limit = 100
) {

    let waiting = false;


    return (...args) => {

        if (waiting) return;


        callback(...args);

        waiting = true;


        setTimeout(() => {

            waiting = false;

        }, limit);

    };

}


/* =========================================================
   13. PARALLAX
   ========================================================= */

function initParallax() {

    const elements =
        document.querySelectorAll(
            "[data-parallax]"
        );


    if (!elements.length) return;


    const handleParallax =
        throttle(() => {

            const scrollY =
                window.scrollY;


            elements.forEach(element => {

                const speed =
                    parseFloat(
                        element.dataset.parallax
                    ) || 0.1;


                element.style.transform =
                    `translate3d(0, ${scrollY * speed}px, 0)`;

            });

        }, 16);


    window.addEventListener(
        "scroll",
        handleParallax,
        {
            passive: true
        }
    );

}


/* =========================================================
   14. MOUSE GLOW
   ========================================================= */

function initMouseGlow() {

    const glow =
        document.querySelector(
            ".mouse-glow"
        );


    if (!glow) return;


    /*
     * Disable on touch devices.
     */

    if (
        window.matchMedia(
            "(hover: none)"
        ).matches
    ) {
        return;
    }


    let x = 0;
    let y = 0;

    let targetX = 0;
    let targetY = 0;


    window.addEventListener(
        "pointermove",
        event => {

            targetX =
                event.clientX;

            targetY =
                event.clientY;

        },
        {
            passive: true
        }
    );


    function animateGlow() {

        x +=
            (targetX - x) * .12;

        y +=
            (targetY - y) * .12;


        glow.style.transform =
            `translate3d(${x}px, ${y}px, 0)`;


        requestAnimationFrame(
            animateGlow
        );

    }


    animateGlow();

}


/* =========================================================
   15. DOCUMENT VISIBILITY
   ========================================================= */

document.addEventListener(
    "visibilitychange",
    () => {

        if (
            document.hidden
        ) {

            document.body.classList.add(
                "page-hidden"
            );

        } else {

            document.body.classList.remove(
                "page-hidden"
            );

        }

    }
);


/* =========================================================
   16. EXPORT GLOBAL UTILITIES
   ========================================================= */

window.PHILTASHA = {

    debounce,

    throttle,

    loadLazyImage,

    initRevealAnimations,

    initSmoothScrolling,

    initParallax,

    initMouseGlow

};