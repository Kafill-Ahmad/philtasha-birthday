/* =========================================================
   PHILTASHA — NAVIGATION.JS
   Navigation • Mobile Menu • Header • Back To Top
   ========================================================= */

"use strict";


document.addEventListener("DOMContentLoaded", () => {

    initNavigation();

});


/* =========================================================
   01. MAIN NAVIGATION
   ========================================================= */

function initNavigation() {

    const header =
        document.querySelector(
            ".site-header"
        );

    const menuToggle =
        document.querySelector(
            ".menu-toggle"
        );

    const nav =
        document.querySelector(
            ".nav-links"
        );

    const navLinks =
        document.querySelectorAll(
            ".nav-links a"
        );


    /*
     * If this page doesn't contain
     * navigation, stop safely.
     */

    if (!nav) return;


    initMobileMenu(
        menuToggle,
        nav,
        navLinks
    );


    initHeaderScroll(
        header
    );


    initActiveNavigation(
        navLinks
    );


    initEscapeClose(
        menuToggle,
        nav
    );


    initBackToTop();

}


/* =========================================================
   02. MOBILE MENU
   ========================================================= */

function initMobileMenu(
    menuToggle,
    nav,
    navLinks
) {

    if (!menuToggle) return;


    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );


    menuToggle.setAttribute(
        "aria-controls",
        "main-navigation"
    );


    nav.id =
        nav.id ||
        "main-navigation";


    menuToggle.addEventListener(
        "click",
        () => {

            const isOpen =
                nav.classList.contains(
                    "open"
                );


            if (isOpen) {

                closeMenu(
                    menuToggle,
                    nav
                );

            } else {

                openMenu(
                    menuToggle,
                    nav
                );

            }

        }
    );


    /*
     * Close menu after clicking
     * any navigation link.
     */

    navLinks.forEach(link => {

        link.addEventListener(
            "click",
            () => {

                closeMenu(
                    menuToggle,
                    nav
                );

            }
        );

    });


    /*
     * Close menu if clicking outside.
     */

    document.addEventListener(
        "click",
        event => {

            if (
                !nav.classList.contains(
                    "open"
                )
            ) {
                return;
            }


            const clickedInsideNav =
                nav.contains(
                    event.target
                );


            const clickedToggle =
                menuToggle.contains(
                    event.target
                );


            if (
                !clickedInsideNav &&
                !clickedToggle
            ) {

                closeMenu(
                    menuToggle,
                    nav
                );

            }

        }
    );

}


function openMenu(
    menuToggle,
    nav
) {

    nav.classList.add(
        "open"
    );


    menuToggle.classList.add(
        "active"
    );


    menuToggle.setAttribute(
        "aria-expanded",
        "true"
    );


    document.body.classList.add(
        "menu-open"
    );

}


function closeMenu(
    menuToggle,
    nav
) {

    nav.classList.remove(
        "open"
    );


    menuToggle.classList.remove(
        "active"
    );


    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );


    document.body.classList.remove(
        "menu-open"
    );

}


/* =========================================================
   03. ESCAPE KEY
   ========================================================= */

function initEscapeClose(
    menuToggle,
    nav
) {

    if (!menuToggle || !nav) {
        return;
    }


    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key !== "Escape"
            ) {
                return;
            }


            if (
                nav.classList.contains(
                    "open"
                )
            ) {

                closeMenu(
                    menuToggle,
                    nav
                );


                menuToggle.focus();

            }

        }
    );

}


/* =========================================================
   04. HEADER ON SCROLL
   ========================================================= */

function initHeaderScroll(
    header
) {

    if (!header) return;


    let ticking = false;


    function updateHeader() {

        const scrollY =
            window.scrollY;


        if (scrollY > 30) {

            header.classList.add(
                "scrolled"
            );

        } else {

            header.classList.remove(
                "scrolled"
            );

        }


        ticking = false;

    }


    window.addEventListener(
        "scroll",
        () => {

            if (!ticking) {

                window.requestAnimationFrame(
                    updateHeader
                );

                ticking = true;

            }

        },
        {
            passive: true
        }
    );


    updateHeader();

}


/* =========================================================
   05. ACTIVE NAVIGATION
   ========================================================= */

function initActiveNavigation(
    navLinks
) {

    if (!navLinks.length) {
        return;
    }


    const currentPath =
        normalizePath(
            window.location.pathname
        );


    navLinks.forEach(link => {

        const href =
            link.getAttribute(
                "href"
            );


        if (!href) return;


        /*
         * Don't process anchor links.
         */

        if (
            href.startsWith("#")
        ) {
            return;
        }


        const linkURL =
            new URL(
                href,
                window.location.href
            );


        const linkPath =
            normalizePath(
                linkURL.pathname
            );


        if (
            linkPath === currentPath
        ) {

            link.classList.add(
                "active"
            );

            link.setAttribute(
                "aria-current",
                "page"
            );

        } else {

            link.classList.remove(
                "active"
            );

            link.removeAttribute(
                "aria-current"
            );

        }

    });

}


/* =========================================================
   06. PATH NORMALIZER
   ========================================================= */

function normalizePath(
    path
) {

    if (!path) {
        return "/";
    }


    /*
     * Remove trailing slash.
     */

    path =
        path.replace(
            /\/+$/,
            ""
        );


    if (
        path === ""
    ) {
        return "/";
    }


    /*
     * Treat index.html as root.
     */

    if (
        path.endsWith(
            "/index.html"
        )
    ) {

        path =
            path.slice(
                0,
                -"index.html".length
            );


        if (
            path === ""
        ) {
            return "/";
        }

    }


    return path;

}


/* =========================================================
   07. BACK TO TOP
   ========================================================= */

function initBackToTop() {

    let button =
        document.querySelector(
            ".back-to-top"
        );


    /*
     * If the HTML doesn't already
     * have one, create it.
     */

    if (!button) {

        button =
            createBackToTopButton();

    }


    if (!button) return;


    window.addEventListener(
        "scroll",
        () => {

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

        },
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

}


function createBackToTopButton() {

    const button =
        document.createElement(
            "button"
        );


    button.className =
        "back-to-top";


    button.type =
        "button";


    button.setAttribute(
        "aria-label",
        "Back to top"
    );


    button.innerHTML =
        "↑";


    document.body.appendChild(
        button
    );


    return button;

}


/* =========================================================
   08. RESIZE HANDLING
   ========================================================= */

let resizeTimer;


window.addEventListener(
    "resize",
    () => {

        clearTimeout(
            resizeTimer
        );


        resizeTimer =
            setTimeout(
                () => {

                    handleResize();

                },
                150
            );

    }
);


function handleResize() {

    const nav =
        document.querySelector(
            ".nav-links"
        );

    const menuToggle =
        document.querySelector(
            ".menu-toggle"
        );


    /*
     * Desktop mode:
     * reset mobile menu state.
     */

    if (
        window.innerWidth > 760 &&
        nav &&
        menuToggle
    ) {

        closeMenu(
            menuToggle,
            nav
        );

    }

}


/* =========================================================
   09. KEYBOARD ACCESSIBILITY
   ========================================================= */

document.addEventListener(
    "keydown",
    event => {

        /*
         * Add a class when user navigates
         * with keyboard.
         */

        if (
            event.key === "Tab"
        ) {

            document.body.classList.add(
                "keyboard-user"
            );

        }

    }
);


document.addEventListener(
    "pointerdown",
    () => {

        document.body.classList.remove(
            "keyboard-user"
        );

    },
    {
        passive: true
    }
);


/* =========================================================
   10. GLOBAL NAVIGATION API
   ========================================================= */

window.PHILTASHA =
    window.PHILTASHA || {};


window.PHILTASHA.navigation = {

    openMenu,

    closeMenu,

    normalizePath

};