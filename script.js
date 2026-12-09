const banner = document.getElementById("banner");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

const images = [
    "web.jpg",
    "game.jpg",
    "analyze.jpg"
];

let index = 0;

// NEXT BUTTON
next.onclick = function() {
    index++;

    if (index >= images.length) {
        index = 0;
    }

    banner.src = images[index];
};

// PREVIOUS BUTTON
prev.onclick = function() {
    index--;

    if (index < 0) {
        index = images.length - 1;
    }

    banner.src = images[index];
};