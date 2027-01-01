
document.addEventListener("DOMContentLoaded", () => {

  const music = document.getElementById("valentineMusic");
  const musicButton = document.getElementById("musicButton");
  const startScreen = document.getElementById("startScreen");

  const envelopeScene = document.getElementById("envelopeScene");
  const letterScene = document.getElementById("letterScene");
  const heartScene = document.getElementById("heartScene");
  const roseScene = document.getElementById("roseScene");

  const letterText = document.getElementById("letterText");
  const closingMessage = document.getElementById("closingMessage");

  const particles = document.getElementById("particles");
  const petals = document.getElementById("petals");

  let animationStarted = false;
  let particleInterval = null;
  let petalInterval = null;

  // Initial state: no animation and no music.
  music.pause();
  music.currentTime = 0;

  function wait(seconds) {
    return new Promise(resolve => {
      setTimeout(resolve, seconds * 1000);
    });
  }

  function showScene(scene) {
    [
      envelopeScene,
      letterScene,
      heartScene,
      roseScene
    ].forEach(item => {
      item.classList.remove("active");
    });

    scene.classList.add("active");
  }

  // Floating hearts and sparkles.
  function createParticle() {
    const particle = document.createElement("span");

    particle.className = "particle";
    particle.textContent =
      Math.random() > 0.5 ? "♥" : "✨";

    particle.style.left = Math.random() * 100 + "%";
    particle.style.fontSize =
      (10 + Math.random() * 18) + "px";

    particle.style.animationDuration =
      (5 + Math.random() * 6) + "s";

    particles.appendChild(particle);

    setTimeout(() => {
      particle.remove();
    }, 12000);
  }

  // Falling flowers.
  function createPetal() {
    const petal = document.createElement("span");

    petal.className = "falling-petal";
    petal.textContent = "🌸";

    petal.style.left = Math.random() * 100 + "%";
    petal.style.fontSize =
      (12 + Math.random() * 15) + "px";

    petal.style.animationDuration =
      (6 + Math.random() * 5) + "s";

    petals.appendChild(petal);

    setTimeout(() => {
      petal.remove();
    }, 12000);
  }

  function startBackgroundEffects() {
    stopBackgroundEffects();

    particleInterval = setInterval(createParticle, 450);
    petalInterval = setInterval(createPetal, 700);
  }

  function stopBackgroundEffects() {
    if (particleInterval) {
      clearInterval(particleInterval);
      particleInterval = null;
    }

    if (petalInterval) {
      clearInterval(petalInterval);
      petalInterval = null;
    }

    particles.innerHTML = "";
    petals.innerHTML = "";
  }

  // Letter typing animation.
  async function typeLetter() {
    const message = letterText.dataset.message;

    letterText.textContent = "";

    for (const character of message) {
      letterText.textContent += character;
      await wait(0.065);
    }
  }

  function resetScenes() {
    [
      envelopeScene,
      letterScene,
      heartScene,
      roseScene
    ].forEach(scene => {
      scene.classList.remove("active");
    });

    closingMessage.classList.remove("show");

    letterText.textContent = "";
  }

  function finishAnimation() {
    music.pause();
    music.currentTime = 0;

    stopBackgroundEffects();
    resetScenes();

    startScreen.style.display = "flex";

    animationStarted = false;

    musicButton.disabled = false;
    musicButton.textContent =
      "💕 Let My Heart Bloom Again 💕";
  }

  async function startAnimation() {
    if (animationStarted) return;

    animationStarted = true;

    musicButton.disabled = true;
    musicButton.textContent =
      "💞 A Little Love Is Coming...";

    try {

      // Start music from the button click.
      music.currentTime = 0;
      await music.play();

      // Hide start screen after music starts.
      startScreen.style.display = "none";

      // Start floating effects.
      startBackgroundEffects();

      // SCENE 1: ENVELOPE
      showScene(envelopeScene);
      await wait(10);

      // SCENE 2: LETTER
      showScene(letterScene);
      await typeLetter();
      await wait(8);

      // SCENE 3: HEART
      showScene(heartScene);
      await wait(12);

      // SCENE 4: ROSE
      showScene(roseScene);
      await wait(15);

      // FINAL MESSAGE
      [
        envelopeScene,
        letterScene,
        heartScene,
        roseScene
      ].forEach(scene => {
        scene.classList.remove("active");
      });

      closingMessage.classList.add("show");

      await wait(10);

      // End animation and stop music.
      finishAnimation();

    } catch (error) {

      console.error("Animation or music error:", error);

      music.pause();
      music.currentTime = 0;

      stopBackgroundEffects();
      resetScenes();

      startScreen.style.display = "flex";

      musicButton.disabled = false;
      musicButton.textContent =
        "💗 Tap to Try Again 💗";

      animationStarted = false;
    }
  }

  musicButton.addEventListener("click", startAnimation);

});
