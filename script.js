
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

const sleep = ms =>
    new Promise(resolve => setTimeout(resolve, ms));

function show(scene) {
    [envelopeScene, letterScene, heartScene, roseScene]
        .forEach(item => item.classList.add("hidden"));

    scene.classList.remove("hidden");
}

// Background sparkles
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

// Floating particles
function createFloatingParticles() {
    for (let i = 0; i < 30; i++) {
        const spark = document.createElement("span");

        spark.className = "sparkle";

        spark.style.left = Math.random() * 100 + "%";
        spark.style.top = "100%";

        const size = Math.random() * 4 + 1;

        spark.style.width = size + "px";
        spark.style.height = size + "px";

        spark.animate([
            {
                transform: "translateY(0)",
                opacity: 0
            },
            {
                transform: `translateY(-${window.innerHeight}px)`,
                opacity: 1
            },
            {
                transform: `translateY(-${window.innerHeight}px)`,
                opacity: 0
            }
        ], {
            duration: 4000 + Math.random() * 5000,
            iterations: Infinity,
            delay: Math.random() * 3000
        });

        particles.appendChild(spark);
    }
}

// Letter typing effect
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
        await sleep(character === "\n" ? 500 : 65);
    }
}

// Falling rose petals
function startPetals() {

    const interval = setInterval(() => {

        if (roseScene.classList.contains("hidden")) {
            return;
        }

        const petal = document.createElement("div");

        petal.className = "falling-petal";

        petal.style.left = Math.random() * 100 + "%";

        petal.style.animationDuration =
            (4 + Math.random() * 5) + "s";

        petal.style.width =
            (8 + Math.random() * 10) + "px";

        petals.appendChild(petal);

        setTimeout(() => petal.remove(), 10000);

    }, 180);

    return interval;
}

// Main animation sequence
async function playAnimation() {

    // Reset
    envelope.classList.remove("open");
    paper.classList.remove("burning");
    heart.classList.remove("draw-heart");
    rose.classList.remove("bloom");

    closingMessage.classList.remove("show-message");

    letterText.textContent = "";

    // 1. Envelope appears
    show(envelopeScene);

    await sleep(1800);

    // 2. Envelope opens
    envelope.classList.add("open");

    await sleep(1700);

    // 3. Letter appears
    show(letterScene);

    await sleep(500);

    // 4. Type letter
    await typeLetter();

    await sleep(1800);

    // 5. Burning paper
    paper.classList.add("burning");

    await sleep(3500);

    // 6. Glowing heart
    show(heartScene);

    heart.classList.remove("draw-heart");

    // Restart SVG animation
    void heart.offsetWidth;

    heart.classList.add("draw-heart");

    await sleep(4200);

    // 7. Blooming rose
    show(roseScene);

    await sleep(400);

    rose.classList.add("bloom");

    // 8. Falling petals
    const petalInterval = startPetals();

    // 9. Closing message
    await sleep(4500);

    closingMessage.classList.add("show-message");

    // Hold rose scene
    await sleep(5000);

    clearInterval(petalInterval);

    // 10. Return to envelope
    closingMessage.classList.remove("show-message");

    await sleep(1000);

    show(envelopeScene);

    // Repeat
    await sleep(2500);

    playAnimation();
}

// Start
createSparkles();
createFloatingParticles();

playAnimation();
