
/* =========================================
   VALENTINE ANIMATION
   WITH BACKGROUND MUSIC
========================================= */

// BACKGROUND MUSIC
const music = new Audio("Valentine-Music.mp3");

music.loop = true;
music.volume = 0.6;
music.preload = "auto";

// Attempt autoplay
async function startMusic() {
    if (!music.paused) return;

    try {
        await music.play();
        console.log("Valentine music started!");
    } catch (error) {
        console.log("Autoplay blocked. Waiting for user interaction.");
    }
}

// Try autoplay immediately
startMusic();

// Start music on first user interaction if blocked
document.addEventListener("pointerdown", startMusic, {
    once: true
});


/* =========================================
   ELEMENTS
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
   HELPER FUNCTIONS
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
   BACKGROUND SPARKLES
========================================= */

function createSparkles() {

    for (let i = 0; i < 85; i++) {

        const spark = document.createElement("span");

        spark.className = "sparkle";

        spark.style.left = Math.random() * 100 + "%";
        spark.style.top = Math.random() * 100 + "%";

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
   FLOATING PARTICLES
========================================= */

function createFloatingParticles() {

    for (let i = 0; i < 30; i++) {

        const spark = document.createElement("span");

        spark.className = "sparkle";

        spark.style.left = Math.random() * 100 + "%";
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
   LOVE LETTER TYPING EFFECT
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
   FALLING ROSE PETALS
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
   MAIN ANIMATION SEQUENCE
========================================= */

let animationRunning = false;

async function playAnimation() {

    // Prevent multiple animation instances
    if (animationRunning) return;

    animationRunning = true;

    try {

        // RESET ANIMATION
        envelope.classList.remove("open");

        paper.classList.remove("burning");

        heart.classList.remove("draw-heart");

        rose.classList.remove("bloom");

        closingMessage.classList.remove("show-message");

        letterText.textContent = "";


        /* -------------------------
           1. ENVELOPE APPEARS
        ------------------------- */

        show(envelopeScene);

        await sleep(1800);


        /* -------------------------
           2. ENVELOPE OPENS
        ------------------------- */

        envelope.classList.add("open");

        await sleep(1700);


        /* -------------------------
           3. LOVE LETTER APPEARS
        ------------------------- */

        show(letterScene);

        await sleep(500);


        /* -------------------------
           4. TYPEWRITER EFFECT
        ------------------------- */

        await typeLetter();

        await sleep(1800);


        /* -------------------------
           5. BURNING LETTER
        ------------------------- */

        paper.classList.add("burning");

        await sleep(3500);


        /* -------------------------
           6. GLOWING HEART
        ------------------------- */

        show(heartScene);

        heart.classList.remove("draw-heart");

        // Restart SVG animation
        void heart.offsetWidth;

        heart.classList.add("draw-heart");

        await sleep(4200);


        /* -------------------------
           7. BLOOMING ROSE
        ------------------------- */

        show(roseScene);

        await sleep(400);

        rose.classList.add("bloom");


        /* -------------------------
           8. FALLING PETALS
        ------------------------- */

        const petalInterval = startPetals();


        /* -------------------------
           9. ROMANTIC MESSAGE
        ------------------------- */

        await sleep(4500);

        closingMessage.classList.add("show-message");


        /* -------------------------
           10. HOLD ROSE SCENE
        ------------------------- */

        await sleep(5000);

        clearInterval(petalInterval);

        closingMessage.classList.remove("show-message");


        /* -------------------------
           11. RETURN TO ENVELOPE
        ------------------------- */

        await sleep(1000);

        show(envelopeScene);

        await sleep(2500);

    } finally {

        animationRunning = false;

    }

    // Repeat animation automatically
    playAnimation();
}


/* =========================================
   INITIALIZE
========================================= */

createSparkles();

createFloatingParticles();

// Start animation
playAnimation();
