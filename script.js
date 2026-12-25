


// Sparkles Animation

const sparkleContainer = document.getElementById("sparkles");

function createSparkle() {

    const sparkle = document.createElement("div");

    sparkle.classList.add("sparkle");

    sparkle.style.left = Math.random() * 100 + "%";

    sparkle.style.animationDuration =
        (Math.random() * 3 + 2) + "s";

    sparkleContainer.appendChild(sparkle);

    setTimeout(() => {

        sparkle.remove();

    }, 5000);

}

setInterval(createSparkle, 150);


// Open Birthday Card

// Open Birthday Surprise

const wishButton = document.getElementById("wishButton");
const music = document.getElementById("birthdayMusic");

const ageWrapper = document.querySelector(".age-wrapper");
const message = document.querySelector(".message");
const birthdayCard = document.getElementById("birthdayCard");

let started = false;

music.volume = 0.4;

wishButton.addEventListener("click", async () => {

    if (started) return;

    started = true;

    // 1. Start Background Music
    try {
        await music.play();
    } catch (error) {
        console.log("Music Error:", error);
    }

    // 2. Start Age Animation
    ageWrapper.classList.add("changed");

    // 3. Show Birthday Message
    message.classList.add("show");

    // 4. Hide Surprise Button
    wishButton.style.display = "none";

    // 5. Show Birthday Card
    birthdayCard.style.display = "block";

});