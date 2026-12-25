// Age Transition

const ageWrapper = document.querySelector(".age-wrapper");

setTimeout(() => {

    ageWrapper.classList.add("changed");

}, 1800);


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

const wishButton = document.getElementById("wishButton");

const birthdayCard = document.getElementById("birthdayCard");

wishButton.addEventListener("click", () => {

    birthdayCard.style.display = "block";

    wishButton.style.display = "none";

});