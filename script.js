// ===================================
// CHRISTMAS SNOW ANIMATION
// ===================================

const snowButton = document.getElementById("snowButton");
const snowContainer = document.querySelector(".snow-container");

let snowEnabled = true;
let snowInterval;

function createSnow() {
    if (!snowEnabled) return;

    const snow = document.createElement("span");

    snow.classList.add("snowflake");
    snow.textContent = Math.random() > 0.5 ? "❄" : "✧";

    snow.style.left = Math.random() * 100 + "vw";
    snow.style.fontSize = (8 + Math.random() * 17) + "px";

    const duration = 6 + Math.random() * 8;
    snow.style.animationDuration = duration + "s";

    snowContainer.appendChild(snow);

    setTimeout(() => snow.remove(), duration * 1000);
}

function startSnow() {
    clearInterval(snowInterval);
    snowInterval = setInterval(createSnow, 250);
}

// SNOW ON/OFF BUTTON

snowButton.addEventListener("click", () => {
    snowEnabled = !snowEnabled;

    snowButton.textContent = snowEnabled
        ? "❄ Snow: ON"
        : "✧ Snow: OFF";

    if (snowEnabled) {
        startSnow();
    } else {
        clearInterval(snowInterval);
        snowContainer.innerHTML = "";
    }
});


// ===================================
// CHRISTMAS SPARKLES
// ===================================

const sparkleContainer = document.querySelector(".sparkle-container");

function createSparkle() {
    const sparkle = document.createElement("span");

    sparkle.classList.add("sparkle");
    sparkle.textContent = Math.random() > 0.5 ? "✧" : "✦";

    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.top = Math.random() * 100 + "vh";
    sparkle.style.fontSize = (8 + Math.random() * 12) + "px";

    sparkleContainer.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 4000);
}

setInterval(createSparkle, 700);


// ===================================
// SCROLL REVEAL ANIMATION
// ===================================

const revealElements = document.querySelectorAll(
    ".appreciation, .gallery-section, .letter"
);

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });

} else {
    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}


// ===================================
// CHRISTMAS BACKGROUND MUSIC
// ===================================

const bgMusic = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", async () => {

    if (bgMusic.paused) {

        try {
            await bgMusic.play();
            musicButton.textContent = "♫ Pause Music";
        } catch (error) {
            musicButton.textContent = "Music unavailable";
            console.error("Music could not play:", error);
        }

    } else {

        bgMusic.pause();
        musicButton.textContent = "♫ Play Music";

    }

});

bgMusic.addEventListener("ended", () => {
    musicButton.textContent = "♫ Play Music";
});


// ===================================
// START THE CHRISTMAS MAGIC
// ===================================

startSnow();file:///data/user/0/com.foxdebug.acodefree/files/public/Chichichi/script.js