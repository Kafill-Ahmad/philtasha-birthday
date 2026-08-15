/* =========================================================
   PHILTASHA — COUNTDOWN.JS
   Birthday Countdown • Age • Birthday State
   Mantasha Ahmad / Manna
   Birthday: 15 August 2007
   ========================================================= */

"use strict";


/* =========================================================
   01. BIRTHDAY CONFIGURATION
   ========================================================= */

const BIRTHDAY_CONFIG = {

    month: 7,       // August — JavaScript month starts at 0

    day: 15,

    birthYear: 2007,

    name: "Mantasha Ahmad",

    nickname: "Manna"

};


/* =========================================================
   02. DOM READY
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        initBirthdayCountdown();

    }
);


/* =========================================================
   03. INITIALIZE
   ========================================================= */

function initBirthdayCountdown() {

    const countdown =
        document.querySelector(
            "[data-countdown]"
        );


    /*
     * If this page doesn't contain
     * a countdown, don't do anything.
     */

    if (!countdown) return;


    /*
     * Find countdown elements.
     */

    const days =
        document.querySelector(
            '[data-countdown="days"]'
        );

    const hours =
        document.querySelector(
            '[data-countdown="hours"]'
        );

    const minutes =
        document.querySelector(
            '[data-countdown="minutes"]'
        );

    const seconds =
        document.querySelector(
            '[data-countdown="seconds"]'
        );


    /*
     * Start immediately.
     */

    updateCountdown(
        days,
        hours,
        minutes,
        seconds
    );


    /*
     * Update every second.
     */

    const timer =
        setInterval(
            () => {

                updateCountdown(
                    days,
                    hours,
                    minutes,
                    seconds
                );

            },
            1000
        );


    /*
     * Store timer globally so it
     * can be stopped if needed.
     */

    window.PHILTASHA =
        window.PHILTASHA || {};


    window.PHILTASHA.countdownTimer =
        timer;

}


/* =========================================================
   04. GET NEXT BIRTHDAY
   ========================================================= */

function getNextBirthday(
    now = new Date()
) {

    let year =
        now.getFullYear();


    let birthday =
        new Date(
            year,
            BIRTHDAY_CONFIG.month,
            BIRTHDAY_CONFIG.day,
            0,
            0,
            0,
            0
        );


    /*
     * If this year's birthday has already
     * passed, use next year.
     */

    if (
        now > birthday
    ) {

        birthday =
            new Date(
                year + 1,
                BIRTHDAY_CONFIG.month,
                BIRTHDAY_CONFIG.day,
                0,
                0,
                0,
                0
            );

    }


    return birthday;

}


/* =========================================================
   05. CHECK BIRTHDAY TODAY
   ========================================================= */

function isBirthdayToday(
    now = new Date()
) {

    return (

        now.getMonth() ===
        BIRTHDAY_CONFIG.month &&

        now.getDate() ===
        BIRTHDAY_CONFIG.day

    );

}


/* =========================================================
   06. UPDATE COUNTDOWN
   ========================================================= */

function updateCountdown(
    daysElement,
    hoursElement,
    minutesElement,
    secondsElement
) {

    const now =
        new Date();


    /*
     * Birthday mode.
     */

    if (
        isBirthdayToday(now)
    ) {

        activateBirthdayMode();

        /*
         * Keep showing zeros rather
         * than a negative countdown.
         */

        setCountdownValue(
            daysElement,
            "00"
        );

        setCountdownValue(
            hoursElement,
            "00"
        );

        setCountdownValue(
            minutesElement,
            "00"
        );

        setCountdownValue(
            secondsElement,
            "00"
        );

        return;

    }


    /*
     * Normal countdown.
     */

    deactivateBirthdayMode();


    const nextBirthday =
        getNextBirthday(now);


    let difference =
        nextBirthday.getTime() -
        now.getTime();


    if (
        difference < 0
    ) {

        difference = 0;

    }


    const totalSeconds =
        Math.floor(
            difference / 1000
        );


    const days =
        Math.floor(
            totalSeconds / 86400
        );


    const hours =
        Math.floor(
            (totalSeconds % 86400) /
            3600
        );


    const minutes =
        Math.floor(
            (totalSeconds % 3600) /
            60
        );


    const seconds =
        totalSeconds % 60;


    updateCountdownValue(
        daysElement,
        days
    );


    updateCountdownValue(
        hoursElement,
        hours
    );


    updateCountdownValue(
        minutesElement,
        minutes
    );


    updateCountdownValue(
        secondsElement,
        seconds
    );

}


/* =========================================================
   07. COUNTDOWN VALUE
   ========================================================= */

function updateCountdownValue(
    element,
    value
) {

    if (!element) return;


    const formatted =
        String(value).padStart(
            2,
            "0"
        );


    /*
     * Don't animate if value
     * hasn't changed.
     */

    if (
        element.textContent ===
        formatted
    ) {
        return;
    }


    element.classList.remove(
        "tick"
    );


    /*
     * Force browser reflow so
     * animation can restart.
     */

    void element.offsetWidth;


    element.textContent =
        formatted;


    element.classList.add(
        "tick"
    );

}


/* =========================================================
   08. STATIC ZERO
   ========================================================= */

function setCountdownValue(
    element,
    value
) {

    if (!element) return;


    element.textContent =
        value;

}


/* =========================================================
   09. BIRTHDAY MODE
   ========================================================= */

function activateBirthdayMode() {

    document.body.classList.add(
        "birthday-today"
    );


    /*
     * Update birthday-specific
     * text if available.
     */

    const birthdayMessages =
        document.querySelectorAll(
            "[data-birthday-message]"
        );


    birthdayMessages.forEach(
        element => {

            element.textContent =
                `Happy Birthday, ${BIRTHDAY_CONFIG.nickname} ❤️`;

        }
    );


    /*
     * Update countdown heading.
     */

    const countdownTitles =
        document.querySelectorAll(
            "[data-countdown-title]"
        );


    countdownTitles.forEach(
        element => {

            element.textContent =
                "Today is all about you.";

        }
    );


    /*
     * Update countdown subtitle.
     */

    const countdownSubtitles =
        document.querySelectorAll(
            "[data-countdown-subtitle]"
        );


    countdownSubtitles.forEach(
        element => {

            element.textContent =
                "Happy Birthday to my Manna ❤️";

        }
    );


    /*
     * Update age if element exists.
     */

    updateAge();

}


/* =========================================================
   10. NORMAL COUNTDOWN MODE
   ========================================================= */

function deactivateBirthdayMode() {

    document.body.classList.remove(
        "birthday-today"
    );


    const countdownTitles =
        document.querySelectorAll(
            "[data-countdown-title]"
        );


    countdownTitles.forEach(
        element => {

            /*
             * Only restore if it has
             * a default value defined.
             */

            const defaultText =
                element.dataset.defaultText;


            if (
                defaultText
            ) {

                element.textContent =
                    defaultText;

            }

        }
    );


    const countdownSubtitles =
        document.querySelectorAll(
            "[data-countdown-subtitle]"
        );


    countdownSubtitles.forEach(
        element => {

            const defaultText =
                element.dataset.defaultText;


            if (
                defaultText
            ) {

                element.textContent =
                    defaultText;

            }

        }
    );


    updateAge();

}


/* =========================================================
   11. AGE CALCULATOR
   ========================================================= */

function calculateAge(
    date = new Date()
) {

    let age =
        date.getFullYear() -
        BIRTHDAY_CONFIG.birthYear;


    const birthdayThisYear =
        new Date(
            date.getFullYear(),
            BIRTHDAY_CONFIG.month,
            BIRTHDAY_CONFIG.day
        );


    if (
        date < birthdayThisYear
    ) {

        age--;

    }


    return age;

}


/* =========================================================
   12. UPDATE AGE ELEMENTS
   ========================================================= */

function updateAge() {

    const age =
        calculateAge();


    const ageElements =
        document.querySelectorAll(
            "[data-age]"
        );


    ageElements.forEach(
        element => {

            element.textContent =
                age;

        }
    );


    const ageTextElements =
        document.querySelectorAll(
            "[data-age-text]"
        );


    ageTextElements.forEach(
        element => {

            element.textContent =
                `${age} years`;

        }
    );

}


/* =========================================================
   13. BIRTHDAY DATE TEXT
   ========================================================= */

function updateBirthdayDate() {

    const elements =
        document.querySelectorAll(
            "[data-birthday-date]"
        );


    const birthday =
        new Date(
            2007,
            BIRTHDAY_CONFIG.month,
            BIRTHDAY_CONFIG.day
        );


    const formatted =
        birthday.toLocaleDateString(
            "en-IN",
            {
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        );


    elements.forEach(
        element => {

            element.textContent =
                formatted;

        }
    );

}


/* =========================================================
   14. NEXT BIRTHDAY DATE
   ========================================================= */

function updateNextBirthdayDate() {

    const elements =
        document.querySelectorAll(
            "[data-next-birthday]"
        );


    const nextBirthday =
        getNextBirthday();


    const formatted =
        nextBirthday.toLocaleDateString(
            "en-IN",
            {
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        );


    elements.forEach(
        element => {

            element.textContent =
                formatted;

        }
    );

}


/* =========================================================
   15. INITIAL STATIC DATA
   ========================================================= */

updateBirthdayDate();

updateNextBirthdayDate();

updateAge();


/* =========================================================
   16. COUNTDOWN API
   ========================================================= */

window.PHILTASHA =
    window.PHILTASHA || {};


window.PHILTASHA.birthday = {

    config:
        BIRTHDAY_CONFIG,

    getNextBirthday,

    isBirthdayToday,

    calculateAge,

    updateCountdown

};