/* =========================================================
   PHILTASHA — MUSIC.JS
   Birthday Background Music Controller
   ========================================================= */

"use strict";


/* =========================================================
   01. MUSIC CONFIG
   ========================================================= */

const MUSIC_CONFIG = {

    /*
     * Music file:
     *
     * assets/
     * └── music/
     *     └── manna-birthday.mp3
     */

    source:
        "assets/music/manna-birthday.mp3",

    volume:
        0.35,

    loop:
        true

};


/* =========================================================
   02. INITIALIZE
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        initMusic();

    }
);


/* =========================================================
   03. GET CORRECT MUSIC PATH
   ========================================================= */

function getMusicSource() {

    /*
     * music.js ko jis page se load kiya gaya hai,
     * us page ke relative path ke according
     * music automatically locate hoga.
     *
     * index.html:
     * assets/music/manna-birthday.mp3
     *
     * pages/story.html:
     * ../assets/music/manna-birthday.mp3
     */

    const currentPath =
        window.location.pathname;


    const isInsidePages =
        currentPath.includes("/pages/");


    if (isInsidePages) {

        return "../assets/music/manna-birthday.mp3";

    }


    return "assets/music/manna-birthday.mp3";

}


/* =========================================================
   04. INITIALIZE MUSIC
   ========================================================= */

function initMusic() {

    const musicButton =
        document.querySelector(
            "[data-music-toggle]"
        );


    /*
     * Agar page par music button nahi hai,
     * audio create nahi hoga.
     */

    if (!musicButton) {

        return;

    }


    const audio =
        createAudio();


    const state = {

        playing:
            false,

        muted:
            false,

        initialized:
            false

    };


    setupControls(
        audio,
        musicButton,
        state
    );


    setupAudioEvents(
        audio,
        musicButton,
        state
    );


    setupAutoplayFallback(
        audio,
        musicButton,
        state
    );


    updateMusicUI(
        musicButton,
        state
    );


    /*
     * Global API
     */

    window.PHILTASHA =
        window.PHILTASHA || {};


    window.PHILTASHA.music = {

        audio,

        play:
            () =>
                playMusic(
                    audio,
                    musicButton,
                    state
                ),

        pause:
            () =>
                pauseMusic(
                    audio,
                    musicButton,
                    state
                ),

        toggle:
            () =>
                toggleMusic(
                    audio,
                    musicButton,
                    state
                ),

        mute:
            () =>
                muteMusic(
                    audio,
                    musicButton,
                    state
                ),

        unmute:
            () =>
                unmuteMusic(
                    audio,
                    musicButton,
                    state
                )

    };

}


/* =========================================================
   05. CREATE AUDIO
   ========================================================= */

function createAudio() {

    const existingAudio =
        document.querySelector(
            "audio[data-background-music]"
        );


    /*
     * Agar HTML mein audio already hai,
     * use reuse karo.
     */

    if (existingAudio) {

        existingAudio.loop =
            MUSIC_CONFIG.loop;

        existingAudio.volume =
            MUSIC_CONFIG.volume;

        return existingAudio;

    }


    const audio =
        document.createElement(
            "audio"
        );


    audio.setAttribute(
        "data-background-music",
        ""
    );


    audio.preload =
        "auto";


    audio.loop =
        MUSIC_CONFIG.loop;


    audio.volume =
        MUSIC_CONFIG.volume;


    /*
     * Automatically correct path.
     */

    audio.src =
        getMusicSource();


    audio.controls =
        false;


    document.body.appendChild(
        audio
    );


    return audio;

}


/* =========================================================
   06. CONTROLS
   ========================================================= */

function setupControls(
    audio,
    button,
    state
) {

    /*
     * Main music button
     */

    button.addEventListener(
        "click",
        () => {

            toggleMusic(
                audio,
                button,
                state
            );

        }
    );


    /*
     * Optional mute button
     */

    const muteButton =
        document.querySelector(
            "[data-music-mute]"
        );


    if (muteButton) {

        muteButton.addEventListener(
            "click",
            () => {

                if (audio.muted) {

                    unmuteMusic(
                        audio,
                        button,
                        state
                    );

                } else {

                    muteMusic(
                        audio,
                        button,
                        state
                    );

                }

            }
        );

    }


    /*
     * Optional volume slider
     */

    const volumeSlider =
        document.querySelector(
            "[data-music-volume]"
        );


    if (volumeSlider) {

        volumeSlider.value =
            audio.volume * 100;


        volumeSlider.addEventListener(
            "input",
            event => {

                const value =
                    Number(
                        event.target.value
                    );


                setMusicVolume(
                    audio,
                    value / 100
                );

            }
        );

    }

}


/* =========================================================
   07. AUDIO EVENTS
   ========================================================= */

function setupAudioEvents(
    audio,
    button,
    state
) {

    audio.addEventListener(
        "play",
        () => {

            state.playing =
                true;


            state.initialized =
                true;


            updateMusicUI(
                button,
                state
            );

        }
    );


    audio.addEventListener(
        "pause",
        () => {

            state.playing =
                false;


            updateMusicUI(
                button,
                state
            );

        }
    );


    audio.addEventListener(
        "volumechange",
        () => {

            state.muted =
                audio.muted;


            updateMusicUI(
                button,
                state
            );


            updateVolumeUI(
                audio
            );

        }
    );


    audio.addEventListener(
        "error",
        () => {

            console.warn(
                "PHILTASHA music could not be loaded:",
                audio.src
            );


            button.classList.add(
                "music-error"
            );

        }
    );

}


/* =========================================================
   08. PLAY
   ========================================================= */

function playMusic(
    audio,
    button,
    state
) {

    const promise =
        audio.play();


    if (
        promise &&
        typeof promise.then ===
        "function"
    ) {

        promise
            .then(
                () => {

                    state.playing =
                        true;


                    state.initialized =
                        true;


                    updateMusicUI(
                        button,
                        state
                    );

                }
            )
            .catch(
                () => {

                    /*
                     * Browser ne autoplay block kiya.
                     * User interaction ke baad play hoga.
                     */

                    state.playing =
                        false;


                    updateMusicUI(
                        button,
                        state
                    );

                }
            );

    }

}


/* =========================================================
   09. PAUSE
   ========================================================= */

function pauseMusic(
    audio,
    button,
    state
) {

    audio.pause();


    state.playing =
        false;


    updateMusicUI(
        button,
        state
    );

}


/* =========================================================
   10. TOGGLE
   ========================================================= */

function toggleMusic(
    audio,
    button,
    state
) {

    if (audio.paused) {

        playMusic(
            audio,
            button,
            state
        );

    } else {

        pauseMusic(
            audio,
            button,
            state
        );

    }

}


/* =========================================================
   11. MUTE
   ========================================================= */

function muteMusic(
    audio,
    button,
    state
) {

    audio.muted =
        true;


    state.muted =
        true;


    updateMusicUI(
        button,
        state
    );

}


/* =========================================================
   12. UNMUTE
   ========================================================= */

function unmuteMusic(
    audio,
    button,
    state
) {

    audio.muted =
        false;


    state.muted =
        false;


    updateMusicUI(
        button,
        state
    );

}


/* =========================================================
   13. VOLUME
   ========================================================= */

function setMusicVolume(
    audio,
    volume
) {

    const safeVolume =
        Math.min(
            1,
            Math.max(
                0,
                volume
            )
        );


    audio.volume =
        safeVolume;


    if (safeVolume === 0) {

        audio.muted =
            true;

    } else if (audio.muted) {

        audio.muted =
            false;

    }


    updateVolumeUI(
        audio
    );

}


/* =========================================================
   14. MUSIC UI
   ========================================================= */

function updateMusicUI(
    button,
    state
) {

    if (!button) {

        return;

    }


    const icon =
        button.querySelector(
            "[data-music-icon]"
        );


    const label =
        button.querySelector(
            "[data-music-label]"
        );


    if (state.playing) {

        button.classList.add(
            "is-playing"
        );


        button.setAttribute(
            "aria-label",
            "Pause birthday music"
        );


        if (icon) {

            icon.textContent =
                "❚❚";

        }


        if (label) {

            label.textContent =
                "Playing";

        }

    } else {

        button.classList.remove(
            "is-playing"
        );


        button.setAttribute(
            "aria-label",
            "Play birthday music"
        );


        if (icon) {

            icon.textContent =
                "▶";

        }


        if (label) {

            label.textContent =
                "Music";

        }

    }


    if (state.muted) {

        button.classList.add(
            "is-muted"
        );

    } else {

        button.classList.remove(
            "is-muted"
        );

    }

}


/* =========================================================
   15. VOLUME UI
   ========================================================= */

function updateVolumeUI(
    audio
) {

    const slider =
        document.querySelector(
            "[data-music-volume]"
        );


    if (!slider) {

        return;

    }


    slider.value =
        audio.muted
            ? 0
            : audio.volume * 100;

}


/* =========================================================
   16. AUTOPLAY FALLBACK
   ========================================================= */

function setupAutoplayFallback(
    audio,
    button,
    state
) {

    /*
     * Pehle autoplay try hoga.
     *
     * Browser allow karega to music
     * automatically start ho jayega.
     *
     * Agar block hua to first interaction
     * par music start hoga.
     */

    const attempt =
        audio.play();


    if (
        attempt &&
        typeof attempt.catch ===
        "function"
    ) {

        attempt
            .then(
                () => {

                    state.playing =
                        true;


                    state.initialized =
                        true;


                    updateMusicUI(
                        button,
                        state
                    );

                }
            )
            .catch(
                () => {

                    setupFirstInteraction(
                        audio,
                        button,
                        state
                    );

                }
            );

    }

}


/* =========================================================
   17. FIRST INTERACTION PLAY
   ========================================================= */

function setupFirstInteraction(
    audio,
    button,
    state
) {

    let started =
        false;


    const events = [

        "pointerdown",

        "keydown",

        "touchstart"

    ];


    function firstInteraction() {

        if (started) {

            return;

        }


        started =
            true;


        playMusic(
            audio,
            button,
            state
        );


        events.forEach(
            eventName => {

                document.removeEventListener(
                    eventName,
                    firstInteraction
                );

            }
        );

    }


    events.forEach(
        eventName => {

            document.addEventListener(
                eventName,
                firstInteraction,
                {
                    once: false,
                    passive:
                        eventName !==
                        "keydown"
                }
            );

        }
    );

}


/* =========================================================
   18. PAGE VISIBILITY
   ========================================================= */

document.addEventListener(
    "visibilitychange",
    () => {

        const music =
            window.PHILTASHA?.music;


        if (
            !music ||
            !music.audio
        ) {

            return;

        }


        if (document.hidden) {

            if (
                !music.audio.paused
            ) {

                music.audio.dataset.wasPlaying =
                    "true";


                music.audio.pause();

            }

        } else {

            if (
                music.audio.dataset.wasPlaying ===
                "true"
            ) {

                delete music.audio.dataset.wasPlaying;


                music.audio
                    .play()
                    .catch(
                        () => {}
                    );

            }

        }

    }
);


/* =========================================================
   19. CONFIG API
   ========================================================= */

window.PHILTASHA =
    window.PHILTASHA || {};


window.PHILTASHA.musicConfig =
    MUSIC_CONFIG;