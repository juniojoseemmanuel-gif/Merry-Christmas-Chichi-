document.addEventListener("DOMContentLoaded", function () {

    // SNOW EFFECT

    const snowContainer = document.querySelector(".snow-container");
    const snowButton = document.getElementById("snowButton");

    let snowEnabled = true;
    let snowInterval;

    function createSnow() {
        if (!snowEnabled || !snowContainer) return;

        const snow = document.createElement("span");

        snow.className = "snowflake";
        snow.textContent = Math.random() > 0.5 ? "❄" : "✧";

        snow.style.left = Math.random() * 100 + "vw";
        snow.style.fontSize = (10 + Math.random() * 15) + "px";

        const duration = 6 + Math.random() * 6;
        snow.style.animationDuration = duration + "s";

        snowContainer.appendChild(snow);

        setTimeout(() => snow.remove(), duration * 1000);
    }

    function startSnow() {
        clearInterval(snowInterval);

        createSnow();
        snowInterval = setInterval(createSnow, 250);
    }

    if (snowButton && snowContainer) {
        snowButton.addEventListener("click", function () {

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

        startSnow();
    }


    // SPARKLES

    const sparkleContainer = document.querySelector(".sparkle-container");

    function createSparkle() {
        if (!sparkleContainer) return;

        const sparkle = document.createElement("span");

        sparkle.className = "sparkle";
        sparkle.textContent = Math.random() > 0.5 ? "✧" : "✦";

        sparkle.style.left = Math.random() * 100 + "vw";
        sparkle.style.top = Math.random() * 100 + "vh";
        sparkle.style.fontSize = (8 + Math.random() * 12) + "px";

        sparkleContainer.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 4000);
    }

    if (sparkleContainer) {
        setInterval(createSparkle, 700);
    }


    // SCROLL REVEAL

    const revealElements = document.querySelectorAll(
        ".appreciation, .gallery-section, .letter"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        }, { threshold: 0.15 });

        revealElements.forEach(function (element) {
            element.classList.add("reveal");
            observer.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });

    }


    // BACKGROUND MUSIC

    const bgMusic = document.getElementById("bgMusic");
    const musicButton = document.getElementById("musicButton");

    if (bgMusic && musicButton) {

        musicButton.addEventListener("click", async function () {

            if (bgMusic.paused) {

                try {
                    await bgMusic.play();
                    musicButton.textContent = "♫ Pause Music";
                } catch (error) {
                    musicButton.textContent = "Music couldn't play";
                    console.error("Music error:", error);
                }

            } else {

                bgMusic.pause();
                musicButton.textContent = "♫ Play Music";

            }

        });

        bgMusic.addEventListener("pause", function () {
            musicButton.textContent = "♫ Play Music";
        });

        bgMusic.addEventListener("play", function () {
            musicButton.textContent = "♫ Pause Music";
        });

        bgMusic.addEventListener("error", function () {
            musicButton.textContent = "Music file not found";
            console.error("Check your music file path and format.");
        });

    }

});
