
const trailerScreen = document.getElementById("trailerScreen");
const mainContent = document.getElementById("mainContent");

const bgMusic = document.getElementById("bgMusic");

const trailerMusicBtn = document.getElementById("trailerMusicBtn");
const mainMusicBtn = document.getElementById("mainMusicBtn");


// NEW YEAR UNLOCK TIME: 1 JANUARY 2027, 12:00 AM IST

const unlockDate = new Date(
    "2026-12-27T00:00:00+05:30"
).getTime();


// MUSIC CONTROL

async function playMusic(button) {

    try {

        bgMusic.volume = 0.5;

        await bgMusic.play();

        trailerMusicBtn.textContent = "♪ Our Song Is Playing ❤️";
        mainMusicBtn.textContent = "♪ Our Song Is Playing ❤️";

    } catch (error) {

        console.log("Music could not start:", error);

        button.textContent = "Tap Again To Play ❤️";

    }

}


trailerMusicBtn.addEventListener("click", () => {
    playMusic(trailerMusicBtn);
});


mainMusicBtn.addEventListener("click", () => {
    playMusic(mainMusicBtn);
});


// COUNTDOWN AND AUTOMATIC UNLOCK

function checkUnlock() {

    const now = Date.now();

    const remaining = unlockDate - now;


    // BEFORE NEW YEAR

    if (remaining > 0) {

        trailerScreen.classList.remove("hidden");
        mainContent.classList.add("hidden");


        const days = Math.floor(
            remaining / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (remaining / (1000 * 60 * 60)) % 24
        );

        const minutes = Math.floor(
            (remaining / (1000 * 60)) % 60
        );

        const seconds = Math.floor(
            (remaining / 1000) % 60
        );


        document.getElementById("trailerDays").textContent =
            String(days).padStart(2, "0");

        document.getElementById("trailerHours").textContent =
            String(hours).padStart(2, "0");

        document.getElementById("trailerMinutes").textContent =
            String(minutes).padStart(2, "0");

        document.getElementById("trailerSeconds").textContent =
            String(seconds).padStart(2, "0");

    }


    // ON OR AFTER NEW YEAR

    else {

        trailerScreen.classList.add("hidden");
        mainContent.classList.remove("hidden");

    }

}


// CHECK IMMEDIATELY AND EVERY SECOND

checkUnlock();

setInterval(checkUnlock, 1000);


// FLOATING HEARTS ANIMATION

const floatingHearts = document.getElementById("floatingHearts");

function createHeart() {

    const heart = document.createElement("span");

    heart.classList.add("floating-heart");

    const symbols = ["❤️", "💕", "💗", "💖", "💘"];

    heart.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (15 + Math.random() * 22) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    floatingHearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);

}

setInterval(createHeart, 700);
