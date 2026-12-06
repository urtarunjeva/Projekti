const slides = document.querySelectorAll(".slide");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dotsBox = document.getElementById("dots");

let current = 0;
let timer;

slides.forEach(function (slide, index) {
    const dot = document.createElement("button");
    dot.classList.add("dot");
    if (index === 0) {
        dot.classList.add("active");
    }
    dot.addEventListener("click", function () {
        showSlide(index);
        restartTimer();
    });
    dotsBox.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

function showSlide(index) {
    slides[current].classList.remove("active");
    dots[current].classList.remove("active");

    if (index >= slides.length) {
        index = 0;
    } else if (index < 0) {
        index = slides.length - 1;
    }

    current = index;
    slides[current].classList.add("active");
    dots[current].classList.add("active");
}

function restartTimer() {
    clearInterval(timer);
    timer = setInterval(function() {
        showSlide(current + 1);
    }, 5000);
}

nextBtn.addEventListener("click", function () {
    showSlide(current + 1);
    restartTimer();
});

prevBtn.addEventListener("click", function () {
    showSlide(current - 1);
    restartTimer();
});

restartTimer();