
/* =========================================
   VALENTINE ANIMATION
   WITH BACKGROUND MUSIC
========================================= */


/* =========================================
   1. BACKGROUND MUSIC
========================================= */

const music = new Audio("./Valentine-Music.mp3");

music.loop = true;
music.volume = 0.7;
music.preload = "auto";

let musicStarted = false;

async function startMusic() {

    if (musicStarted || !music.paused) return;

    try {

        await music.play();

        musicStarted = true;

        console.log("Valentine music started!");

    } catch (error) {

        console.log(
            "Autoplay blocked. Waiting for user interaction.",
            error
        );

    }
}

// Attempt autoplay when website loads
window.addEventListener("load", startMusic);

// Start music after visitor interaction
document.addEventListener("pointerdown", startMusic);

document.addEventListener("keydown", startMusic);

// Detect missing or inaccessible music
music.addEventListener("error", () => {

    console.error(
        "Music file not found. Check Valentine-Music.mp3"
    );

});


/* =========================================
   2. ELEMENTS
========================================= */

const envelopeScene = document.getElementById("envelopeScene");

const letterScene = document.getElementById("letterScene");

const heartScene = document.getElementById("heartScene");

const roseScene = document.getElementById("roseScene");

const envelope = document.querySelector(".envelope");

const paper = document.querySelector(".paper");

const letterText = document.getElementById("letterText");

const heart = document.querySelector(".heart");

const rose = document.querySelector(".rose");

const closingMessage = document.getElementById("closingMessage");

const particles = document.getElementById("particles");

const petals = document.getElementById("petals");


/* =========================================
   3. HELPER FUNCTIONS
========================================= */

const sleep = ms =>
    new Promise(resolve => setTimeout(resolve, ms));


function show(scene) {

    [
        envelopeScene,
        letterScene,
        heartScene,
        roseScene
    ].forEach(item => {

        item.classList.add("hidden");

    });

    scene.classList.remove("hidden");
}


/* =========================================
   4. BACKGROUND SPARKLES
========================================= */

function createSparkles() {

    for (let i = 0; i < 85; i++) {

        const spark = document.createElement("span");

        spark.className = "sparkle";

        spark.style.left =
            Math.random() * 100 + "%";

        spark.style.top =
            Math.random() * 100 + "%";

        const size = Math.random() * 3 + 1;

        spark.style.width = size + "px";

        spark.style.height = size + "px";

        spark.style.animationDelay =
            Math.random() * 4 + "s";

        spark.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        particles.appendChild(spark);

    }

}


/* =========================================
   5. FLOATING PARTICLES
========================================= */

function createFloatingParticles() {

    for (let i = 0; i < 30; i++) {

        const spark = document.createElement("span");

        spark.className = "sparkle";

        spark.style.left =
            Math.random() * 100 + "%";

        spark.style.top = "100%";

        const size = Math.random() * 4 + 1;

        spark.style.width = size + "px";

        spark.style.height = size + "px";

        spark.animate(

            [
                {
                    transform: "translateY(0)",
                    opacity: 0
                },

                {
                    transform:
                        `translateY(-${window.innerHeight}px)`,
                    opacity: 1
                },

                {
                    transform:
                        `translateY(-${window.innerHeight}px)`,
                    opacity: 0
                }
            ],

            {
                duration: 4000 + Math.random() * 5000,

                iterations: Infinity,

                delay: Math.random() * 3000
            }

        );

        particles.appendChild(spark);

    }

}


/* =========================================
   6. LOVE LETTER TYPING EFFECT
========================================= */

async function typeLetter() {

    const message =
`I want you to know
I will never stop loving you.

You are my love,
my happiness and everything
I wish to hold.`;

    letterText.textContent = "";

    for (const character of message) {

        letterText.textContent += character;

        await sleep(
            character === "\n" ? 500 : 65
        );

    }

}


/* =========================================
   7. FALLING ROSE PETALS
========================================= */

function startPetals() {

    const interval = setInterval(() => {

        if (roseScene.classList.contains("hidden")) {
            return;
        }

        const petal = document.createElement("div");

        petal.className = "falling-petal";

        petal.style.left =
            Math.random() * 100 + "%";

        petal.style.animationDuration =
            (4 + Math.random() * 5) + "s";

        petal.style.width =
            (8 + Math.random() * 10) + "px";

        petals.appendChild(petal);

        setTimeout(() => {

            petal.remove();

        }, 10000);

    }, 180);

    return interval;

}


/* =========================================
   8. MAIN ANIMATION
========================================= */

let animationRunning = false;

async function playAnimation() {

    if (animationRunning) return;

    animationRunning = true;

    let petalInterval = null;

    try {

        // RESET ALL ANIMATIONS

        envelope.classList.remove("open");

        paper.classList.remove("burning");

        heart.classList.remove("draw-heart");

        rose.classList.remove("bloom");

        closingMessage.classList.remove("show-message");

        letterText.textContent = "";


        /* -------------------------
           SCENE 1: ENVELOPE
        ------------------------- */

        show(envelopeScene);

        await sleep(1800);


        /* -------------------------
           SCENE 2: OPEN ENVELOPE
        ------------------------- */

        envelope.classList.add("open");

        await sleep(1700);


        /* -------------------------
           SCENE 3: LETTER
        ------------------------- */

        show(letterScene);

        await sleep(500);


        /* -------------------------
           SCENE 4: TYPING
        ------------------------- */

        await typeLetter();

        await sleep(1800);


        /* -------------------------
           SCENE 5: BURNING PAPER
        ------------------------- */

        paper.classList.add("burning");

        await sleep(3500);


        /* -------------------------
           SCENE 6: GLOWING HEART
        ------------------------- */

        show(heartScene);

        heart.classList.remove("draw-heart");

        void heart.offsetWidth;

        heart.classList.add("draw-heart");

        await sleep(4200);


        /* -------------------------
           SCENE 7: BLOOMING ROSE
        ------------------------- */

        show(roseScene);

        await sleep(400);

        rose.classList.add("bloom");


        /* -------------------------
           SCENE 8: FALLING PETALS
        ------------------------- */

        petalInterval = startPetals();


        /* -------------------------
           SCENE 9: ROMANTIC MESSAGE
        ------------------------- */

        await sleep(4500);

        closingMessage.classList.add("show-message");


        /* -------------------------
           SCENE 10: HOLD ROSE
        ------------------------- */

        await sleep(5000);

        closingMessage.classList.remove("show-message");


        /* -------------------------
           SCENE 11: RETURN
        ------------------------- */

        await sleep(1000);

        show(envelopeScene);

        await sleep(2500);

    } catch (error) {

        console.error("Animation error:", error);

    } finally {

        if (petalInterval !== null) {

            clearInterval(petalInterval);

        }

        animationRunning = false;

    }

    // AUTOMATIC ANIMATION LOOP

    playAnimation();

}


/* =========================================
   9. INITIALIZE
========================================= */

function initializeValentine() {

    createSparkles();

    createFloatingParticles();

    playAnimation();

}

// Initialize after HTML loads
if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeValentine,
        { once: true }
    );

} else {

    initializeValentine();

}
