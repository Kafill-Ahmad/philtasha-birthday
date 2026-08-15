/* =========================================================
   PHILTASHA — EFFECTS.JS
   Particles • Hearts • Glow • Tilt • Cinematic Effects
   ========================================================= */

"use strict";


document.addEventListener("DOMContentLoaded", () => {

    initEffects();

});


/* =========================================================
   01. MASTER INITIALIZATION
   ========================================================= */

function initEffects() {

    initFloatingParticles();

    initFloatingHearts();

    initMouseGlow();

    initTiltCards();

    initMagneticButtons();

    initCursorPosition();

}


/* =========================================================
   02. FLOATING PARTICLES
   ========================================================= */

function initFloatingParticles() {

    const container =
        document.querySelector(
            ".particles"
        );


    if (!container) return;


    /*
     * Don't create heavy particles on
     * reduced-motion devices.
     */

    if (
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {
        return;
    }


    /*
     * Keep mobile lightweight.
     */

    const isMobile =
        window.innerWidth <= 760;


    const particleCount =
        isMobile ? 18 : 35;


    const fragment =
        document.createDocumentFragment();


    for (
        let i = 0;
        i < particleCount;
        i++
    ) {

        const particle =
            document.createElement("span");


        particle.className =
            "floating-particle";


        const size =
            random(
                1,
                isMobile ? 3 : 4
            );


        const left =
            random(0, 100);


        const delay =
            random(0, 8);


        const duration =
            random(5, 12);


        const drift =
            random(-80, 80);


        particle.style.width =
            `${size}px`;


        particle.style.height =
            `${size}px`;


        particle.style.left =
            `${left}%`;


        particle.style.animationDelay =
            `${delay}s`;


        particle.style.animationDuration =
            `${duration}s`;


        particle.style.setProperty(
            "--particle-drift",
            `${drift}px`
        );


        fragment.appendChild(
            particle
        );

    }


    container.appendChild(
        fragment
    );

}


/* =========================================================
   03. FLOATING HEARTS
   ========================================================= */

function initFloatingHearts() {

    const container =
        document.querySelector(
            ".floating-hearts"
        );


    if (!container) return;


    if (
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {
        return;
    }


    const isMobile =
        window.innerWidth <= 760;


    const count =
        isMobile ? 7 : 12;


    const symbols = [
        "♡",
        "♥",
        "♡",
        "✦"
    ];


    const fragment =
        document.createDocumentFragment();


    for (
        let i = 0;
        i < count;
        i++
    ) {

        const heart =
            document.createElement("span");


        heart.className =
            "floating-heart";


        heart.textContent =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];


        heart.style.left =
            `${random(0, 100)}%`;


        heart.style.bottom =
            `${random(-10, 20)}%`;


        heart.style.fontSize =
            `${random(9, 18)}px`;


        heart.style.animationDelay =
            `${random(0, 7)}s`;


        heart.style.animationDuration =
            `${random(7, 14)}s`;


        fragment.appendChild(
            heart
        );

    }


    container.appendChild(
        fragment
    );

}


/* =========================================================
   04. MOUSE GLOW
   ========================================================= */

function initMouseGlow() {

    const glow =
        document.querySelector(
            ".mouse-glow"
        );


    if (!glow) return;


    /*
     * No cursor effects on touch devices.
     */

    if (
        window.matchMedia(
            "(hover: none)"
        ).matches
    ) {
        return;
    }


    if (
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {
        return;
    }


    let currentX = 0;
    let currentY = 0;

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


    function animate() {

        currentX +=
            (targetX - currentX) *
            0.08;


        currentY +=
            (targetY - currentY) *
            0.08;


        glow.style.left =
            `${currentX}px`;


        glow.style.top =
            `${currentY}px`;


        requestAnimationFrame(
            animate
        );

    }


    animate();

}


/* =========================================================
   05. CURSOR POSITION VARIABLES
   ========================================================= */

function initCursorPosition() {

    if (
        window.matchMedia(
            "(hover: none)"
        ).matches
    ) {
        return;
    }


    window.addEventListener(
        "pointermove",
        event => {

            const x =
                event.clientX /
                window.innerWidth;


            const y =
                event.clientY /
                window.innerHeight;


            document.documentElement.style.setProperty(
                "--cursor-x",
                `${x * 100}%`
            );


            document.documentElement.style.setProperty(
                "--cursor-y",
                `${y * 100}%`
            );

        },
        {
            passive: true
        }
    );

}


/* =========================================================
   06. 3D TILT CARDS
   ========================================================= */

function initTiltCards() {

    const cards =
        document.querySelectorAll(
            "[data-tilt], .tilt-card"
        );


    if (!cards.length) return;


    if (
        window.matchMedia(
            "(hover: none)"
        ).matches
    ) {
        return;
    }


    if (
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {
        return;
    }


    cards.forEach(card => {

        card.addEventListener(
            "pointermove",
            event => {

                const rect =
                    card.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left;


                const y =
                    event.clientY -
                    rect.top;


                const centerX =
                    rect.width / 2;


                const centerY =
                    rect.height / 2;


                const rotateX =
                    ((y - centerY) /
                    centerY) *
                    -3;


                const rotateY =
                    ((x - centerX) /
                    centerX) *
                    3;


                card.style.transform =
                    `
                    perspective(900px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    translateY(-5px)
                    scale(1.01)
                    `;

            }
        );


        card.addEventListener(
            "pointerleave",
            () => {

                card.style.transform =
                    "";

            }
        );

    });

}


/* =========================================================
   07. MAGNETIC BUTTONS
   ========================================================= */

function initMagneticButtons() {

    const buttons =
        document.querySelectorAll(
            "[data-magnetic]"
        );


    if (!buttons.length) return;


    if (
        window.matchMedia(
            "(hover: none)"
        ).matches
    ) {
        return;
    }


    buttons.forEach(button => {

        button.addEventListener(
            "pointermove",
            event => {

                const rect =
                    button.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left -
                    rect.width / 2;


                const y =
                    event.clientY -
                    rect.top -
                    rect.height / 2;


                const strength =
                    parseFloat(
                        button.dataset.magnetic
                    ) || 0.15;


                button.style.transform =
                    `
                    translate(
                        ${x * strength}px,
                        ${y * strength}px
                    )
                    `;

            }
        );


        button.addEventListener(
            "pointerleave",
            () => {

                button.style.transform =
                    "";

            }
        );

    });

}


/* =========================================================
   08. RANDOM NUMBER
   ========================================================= */

function random(
    min,
    max
) {

    return Math.random() *
        (max - min) +
        min;

}


/* =========================================================
   09. HEART BURST
   ========================================================= */

function createHeartBurst(
    x,
    y,
    amount = 18
) {

    const container =
        document.body;


    const symbols = [
        "♥",
        "♡",
        "✦",
        "✧"
    ];


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        const heart =
            document.createElement(
                "span"
            );


        heart.className =
            "heart-burst";


        heart.textContent =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];


        heart.style.left =
            `${x}px`;


        heart.style.top =
            `${y}px`;


        const angle =
            Math.random() *
            Math.PI *
            2;


        const distance =
            random(45, 150);


        heart.style.setProperty(
            "--burst-x",
            `${Math.cos(angle) * distance}px`
        );


        heart.style.setProperty(
            "--burst-y",
            `${Math.sin(angle) * distance}px`
        );


        heart.style.setProperty(
            "--burst-rotate",
            `${random(-180, 180)}deg`
        );


        heart.style.animationDelay =
            `${random(0, .12)}s`;


        container.appendChild(
            heart
        );


        setTimeout(
            () => {

                heart.remove();

            },
            1200
        );

    }

}


/* =========================================================
   10. CLICK HEART EFFECT
   ========================================================= */

document.addEventListener(
    "click",
    event => {

        const trigger =
            event.target.closest(
                "[data-heart-burst]"
            );


        if (!trigger) return;


        createHeartBurst(
            event.clientX,
            event.clientY
        );

    }
);


/* =========================================================
   11. SPECIAL LOVE EFFECT
   ========================================================= */

function loveBurst() {

    const centerX =
        window.innerWidth / 2;


    const centerY =
        window.innerHeight / 2;


    createHeartBurst(
        centerX,
        centerY,
        30
    );

}


window.PHILTASHA =
    window.PHILTASHA || {};


window.PHILTASHA.effects = {

    createHeartBurst,

    loveBurst

};