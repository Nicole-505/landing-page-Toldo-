const banner = document.getElementById("banner");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

const images = [
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1600",
    "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1600",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600"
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