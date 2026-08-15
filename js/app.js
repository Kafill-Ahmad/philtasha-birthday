/* =========================================================
   PHILTASHA — APP.JS
   Master Controller
   Mantasha Ahmad • Manna
   15 August 2007
   ========================================================= */

"use strict";


/* =========================================================
   01. APP CONFIG
   ========================================================= */

const PHILTASHA_APP = {

    name: "Philtasha",

    herName: "Mantasha Ahmad",

    nickname: "Manna",

    hisNickname: "Gusse Ki Dukaan",

    birthday: {
        day: 15,
        month: 7,
        year: 2007
    },

    version: "1.0.0"

};


/* =========================================================
   02. DOM READY
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        initPhiltashaApp();

    }
);


/* =========================================================
   03. MASTER INITIALIZATION
   ========================================================= */

function initPhiltashaApp() {

    /*
     * Add application class.
     */

    document.documentElement.classList.add(
        "philtasha-ready"
    );


    /*
     * Initialize all general
     * application functionality.
     */

    initPageLoader();

    initSmoothAnchors();

    initRevealAnimations();

    initLazyImages();

    initLoveButtons();

    initBirthdaySurprise();

    initScrollProgress();

    initBackToTop();

    initDynamicText();

    initConsoleMessage();


    /*
     * Set current year where needed.
     */

    updateCurrentYear();


    /*
     * Global object.
     */

    window.PHILTASHA =
        window.PHILTASHA || {};


    window.PHILTASHA.app =
        PHILTASHA_APP;


    window.PHILTASHA.ready =
        true;


    console.log(
        "💗 Philtasha is ready."
    );

}


/* =========================================================
   04. PAGE LOADER
   ========================================================= */

function initPageLoader() {

    const loader =
        document.querySelector(
            ".page-loader"
        );


    if (!loader) {
        return;
    }


    /*
     * Wait until images and page
     * resources are ready.
     */

    window.addEventListener(
        "load",
        () => {

            setTimeout(
                () => {

                    loader.classList.add(
                        "loaded"
                    );


                    document.body.classList.add(
                        "page-loaded"
                    );


                },
                500
            );

        }
    );


    /*
     * Safety fallback.
     */

    setTimeout(
        () => {

            loader.classList.add(
                "loaded"
            );

            document.body.classList.add(
                "page-loaded"
            );

        },
        3500
    );

}


/* =========================================================
   05. SMOOTH ANCHOR NAVIGATION
   ========================================================= */

function initSmoothAnchors() {

    const links =
        document.querySelectorAll(
            'a[href^="#"]'
        );


    links.forEach(
        link => {

            link.addEventListener(
                "click",
                event => {

                    const href =
                        link.getAttribute(
                            "href"
                        );


                    if (
                        !href ||
                        href === "#"
                    ) {
                        return;
                    }


                    const target =
                        document.querySelector(
                            href
                        );


                    if (!target) {
                        return;
                    }


                    event.preventDefault();


                    const header =
                        document.querySelector(
                            ".site-header"
                        );


                    const offset =
                        header
                            ? header.offsetHeight
                            : 0;


                    const position =
                        target.getBoundingClientRect()
                            .top +
                        window.scrollY -
                        offset -
                        15;


                    window.scrollTo({

                        top:
                            position,

                        behavior:
                            "smooth"

                    });

                }
            );

        }
    );

}


/* =========================================================
   06. SCROLL REVEAL
   ========================================================= */

function initRevealAnimations() {

    const elements =
        document.querySelectorAll(
            "[data-reveal], .reveal"
        );


    if (!elements.length) {
        return;
    }


    /*
     * Fallback for old browsers.
     */

    if (
        !("IntersectionObserver" in window)
    ) {

        elements.forEach(
            element => {

                element.classList.add(
                    "is-visible"
                );

            }
        );

        return;

    }


    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(
                    entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "is-visible"
                            );


                            /*
                             * Animate only once.
                             */

                            observer.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },
            {
                threshold: 0.12,

                rootMargin:
                    "0px 0px -50px 0px"

            }
        );


    elements.forEach(
        element => {

            observer.observe(
                element
            );

        }
    );

}


/* =========================================================
   07. LAZY IMAGE LOADING
   ========================================================= */

function initLazyImages() {

    const images =
        document.querySelectorAll(
            "img[data-src]"
        );


    if (!images.length) {
        return;
    }


    /*
     * Browser native lazy loading.
     */

    images.forEach(
        image => {

            image.loading =
                "lazy";

        }
    );


    if (
        !("IntersectionObserver" in window)
    ) {

        images.forEach(
            loadImage
        );

        return;

    }


    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(
                    entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            loadImage(
                                entry.target
                            );


                            observer.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },
            {
                rootMargin:
                    "200px"
            }
        );


    images.forEach(
        image => {

            observer.observe(
                image
            );

        }
    );

}


function loadImage(
    image
) {

    const source =
        image.dataset.src;


    if (!source) {
        return;
    }


    image.src =
        source;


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


    image.addEventListener(
        "error",
        () => {

            image.classList.add(
                "image-error"
            );

        },
        {
            once: true
        }
    );


    delete image.dataset.src;

}


/* =========================================================
   08. LOVE BUTTONS
   ========================================================= */

function initLoveButtons() {

    const buttons =
        document.querySelectorAll(
            "[data-love-action]"
        );


    buttons.forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    const action =
                        button.dataset.loveAction;


                    switch (
                        action
                    ) {

                        case "burst":

                            triggerLoveBurst();

                            break;


                        case "music":

                            if (
                                window.PHILTASHA?.music
                            ) {

                                window.PHILTASHA.music.toggle();

                            }

                            break;


                        case "surprise":

                            triggerBirthdaySurprise();

                            break;


                        default:

                            triggerLoveBurst();

                    }

                }
            );

        }
    );

}


/* =========================================================
   09. LOVE BURST
   ========================================================= */

function triggerLoveBurst() {

    if (
        window.PHILTASHA?.effects?.loveBurst
    ) {

        window.PHILTASHA.effects.loveBurst();

        return;

    }


    /*
     * Fallback if effects.js isn't loaded.
     */

    createFallbackHearts();

}


function createFallbackHearts() {

    const amount =
        15;


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        const heart =
            document.createElement(
                "span"
            );


        heart.textContent =
            "♥";


        heart.className =
            "fallback-heart";


        heart.style.left =
            `${randomNumber(
                20,
                80
            )}%`;


        heart.style.top =
            `${randomNumber(
                30,
                70
            )}%`;


        document.body.appendChild(
            heart
        );


        setTimeout(
            () => {

                heart.remove();

            },
            1500
        );

    }

}


/* =========================================================
   10. BIRTHDAY SURPRISE
   ========================================================= */

function initBirthdaySurprise() {

    const surpriseButtons =
        document.querySelectorAll(
            "[data-birthday-surprise]"
        );


    surpriseButtons.forEach(
        button => {

            button.addEventListener(
                "click",
                event => {

                    event.preventDefault();

                    triggerBirthdaySurprise();

                }
            );

        }
    );


    /*
     * If today is her birthday,
     * mark the page appropriately.
     */

    if (
        isBirthdayToday()
    ) {

        document.body.classList.add(
            "birthday-today"
        );

    }

}


/* =========================================================
   11. TRIGGER SURPRISE
   ========================================================= */

function triggerBirthdaySurprise() {

    /*
     * Prevent accidental double triggering.
     */

    if (
        document.body.classList.contains(
            "surprise-active"
        )
    ) {

        return;

    }


    document.body.classList.add(
        "surprise-active"
    );


    /*
     * Heart explosion.
     */

    if (
        window.PHILTASHA?.effects?.loveBurst
    ) {

        window.PHILTASHA.effects.loveBurst();

    }


    /*
     * Confetti.
     */

    launchConfetti();


    /*
     * Music.
     */

    if (
        window.PHILTASHA?.music
    ) {

        window.PHILTASHA.music.play();

    }


    /*
     * Show special message.
     */

    showBirthdayMessage();


    /*
     * Remove active class later.
     */

    setTimeout(
        () => {

            document.body.classList.remove(
                "surprise-active"
            );

        },
        2500
    );

}


/* =========================================================
   12. BIRTHDAY MESSAGE
   ========================================================= */

function showBirthdayMessage() {

    let message =
        document.querySelector(
            ".birthday-message-popup"
        );


    /*
     * Create popup if it doesn't
     * exist in HTML.
     */

    if (!message) {

        message =
            document.createElement(
                "div"
            );


        message.className =
            "birthday-message-popup";


        message.innerHTML = `

            <div class="birthday-popup-inner">

                <span class="birthday-popup-small">
                    FOR MY Manna
                </span>

                <h2>
                    Happy Birthday,
                    <br>
                    Mantasha ❤️
                </h2>

                <p>
                    Meri Jaan,
                    meri Manna,
                    meri favourite person.
                </p>

                <button
                    type="button"
                    class="birthday-popup-close"
                >
                    Keep this moment forever ✨
                </button>

            </div>

        `;


        document.body.appendChild(
            message
        );

    }


    requestAnimationFrame(
        () => {

            message.classList.add(
                "show"
            );

        }
    );


    const close =
        message.querySelector(
            ".birthday-popup-close"
        );


    if (close) {

        close.onclick =
            () => {

                message.classList.remove(
                    "show"
                );

            };

    }


    /*
     * Auto close after 8 seconds.
     */

    setTimeout(
        () => {

            message.classList.remove(
                "show"
            );

        },
        8000
    );

}


/* =========================================================
   13. CONFETTI
   ========================================================= */

function launchConfetti() {

    const container =
        document.createElement(
            "div"
        );


    container.className =
        "philtasha-confetti";


    document.body.appendChild(
        container
    );


    const pieces =
        100;


    const fragment =
        document.createDocumentFragment();


    for (
        let i = 0;
        i < pieces;
        i++
    ) {

        const piece =
            document.createElement(
                "span"
            );


        piece.className =
            "confetti-piece";


        piece.style.left =
            `${randomNumber(
                0,
                100
            )}%`;


        piece.style.animationDelay =
            `${randomNumber(
                0,
                1.4
            )}s`;


        piece.style.animationDuration =
            `${randomNumber(
                2.2,
                4
            )}s`;


        piece.style.setProperty(
            "--confetti-x",
            `${randomNumber(
                -180,
                180
            )}px`
        );


        piece.style.setProperty(
            "--confetti-r",
            `${randomNumber(
                -720,
                720
            )}deg`
        );


        fragment.appendChild(
            piece
        );

    }


    container.appendChild(
        fragment
    );


    setTimeout(
        () => {

            container.remove();

        },
        5000
    );

}


/* =========================================================
   14. SCROLL PROGRESS
   ========================================================= */

function initScrollProgress() {

    const progress =
        document.querySelector(
            ".scroll-progress"
        );


    if (!progress) {
        return;
    }


    function update() {

        const scrollTop =
            window.scrollY;


        const documentHeight =
            document.documentElement
                .scrollHeight -
            window.innerHeight;


        if (
            documentHeight <= 0
        ) {

            progress.style.width =
                "0%";

            return;

        }


        const percentage =
            (
                scrollTop /
                documentHeight
            ) *
            100;


        progress.style.width =
            `${Math.min(
                100,
                Math.max(
                    0,
                    percentage
                )
            )}%`;

    }


    window.addEventListener(
        "scroll",
        update,
        {
            passive: true
        }
    );


    update();

}


/* =========================================================
   15. BACK TO TOP
   ========================================================= */

function initBackToTop() {

    const button =
        document.querySelector(
            "[data-back-to-top]"
        );


    if (!button) {
        return;
    }


    function updateVisibility() {

        if (
            window.scrollY >
            500
        ) {

            button.classList.add(
                "visible"
            );

        } else {

            button.classList.remove(
                "visible"
            );

        }

    }


    window.addEventListener(
        "scroll",
        updateVisibility,
        {
            passive: true
        }
    );


    button.addEventListener(
        "click",
        () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );


    updateVisibility();

}


/* =========================================================
   16. DYNAMIC TEXT
   ========================================================= */

function initDynamicText() {

    const elements =
        document.querySelectorAll(
            "[data-philtasha-text]"
        );


    elements.forEach(
        element => {

            const type =
                element.dataset.philtashaText;


            switch (
                type
            ) {

                case "her-name":

                    element.textContent =
                        PHILTASHA_APP.herName;

                    break;


                case "nickname":

                    element.textContent =
                        PHILTASHA_APP.nickname;

                    break;


                case "combo":

                    element.textContent =
                        "Philtasha";

                    break;


                case "his-nickname":

                    element.textContent =
                        PHILTASHA_APP.hisNickname;

                    break;


                case "birthday":

                    element.textContent =
                        "15 August";

                    break;


                case "birth-year":

                    element.textContent =
                        PHILTASHA_APP.birthday.year;

                    break;

            }

        }
    );

}


/* =========================================================
   17. CURRENT YEAR
   ========================================================= */

function updateCurrentYear() {

    const elements =
        document.querySelectorAll(
            "[data-current-year]"
        );


    const year =
        new Date()
            .getFullYear();


    elements.forEach(
        element => {

            element.textContent =
                year;

        }
    );

}


/* =========================================================
   18. BIRTHDAY CHECK
   ========================================================= */

function isBirthdayToday(
    date = new Date()
) {

    return (

        date.getDate() ===
        PHILTASHA_APP.birthday.day &&

        date.getMonth() ===
        PHILTASHA_APP.birthday.month

    );

}


/* =========================================================
   19. RANDOM NUMBER
   ========================================================= */

function randomNumber(
    min,
    max
) {

    return Math.random() *
        (max - min) +
        min;

}


/* =========================================================
   20. CONSOLE MESSAGE
   ========================================================= */

function initConsoleMessage() {

    console.log(
        "%c PHILTASHA 💗 ",
        "font-size:20px;font-weight:bold;"
    );


    console.log(
        "%c Made for Manna — Mantasha Ahmad ",
        "font-size:13px;"
    );


    console.log(
        "%c From her Gusse Ki Dukaan ❤️ ",
        "font-size:12px;"
    );

}


/* =========================================================
   21. GLOBAL APP API
   ========================================================= */

window.PHILTASHA =
    window.PHILTASHA || {};


window.PHILTASHA.app =
    PHILTASHA_APP;


window.PHILTASHA.actions = {

    surprise:
        triggerBirthdaySurprise,

    love:
        triggerLoveBurst,

    top:
        () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }

};