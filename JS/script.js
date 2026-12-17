
const panel = document.querySelector(".scroll_panel");
const images = document.querySelectorAll(".product_images .img");
const dots = document.querySelectorAll(".dot");

let currentIndex = 0;
let autoScroll;

// Move to selected image
function goToSlide(index) {

    currentIndex = index;

    const image = images[currentIndex];

    panel.scrollTo({
        left: image.offsetLeft - images[0].offsetLeft,
        behavior: "smooth"
    });

    updateDots();
}

// Update active dot
function updateDots() {

    dots.forEach((dot, index) => {

        dot.classList.toggle(
            "active",
            index === currentIndex
        );

    });

}

// Automatic scrolling
function startAutoScroll() {

    stopAutoScroll();

    autoScroll = setInterval(() => {

        currentIndex++;

        if (currentIndex >= images.length) {
            currentIndex = 0;
        }

        goToSlide(currentIndex);

    }, 4000);

}

// Stop automatic scrolling
function stopAutoScroll() {
    clearInterval(autoScroll);
}

// Clickable dots
dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        goToSlide(index);

        startAutoScroll();

    });

});

// Pause when mouse enters
panel.addEventListener("mouseenter", stopAutoScroll);

// Resume when mouse leaves
panel.addEventListener("mouseleave", startAutoScroll);

// Initial setup
goToSlide(0);
startAutoScroll();
