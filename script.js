let currentIndex = 0;

let images = document.querySelectorAll(".gallery-item");

let lightbox = document.getElementById("lightbox");

let lightboxImg = document.getElementById("lightbox-img");

function openLightbox(img) {
    images = document.querySelectorAll(".gallery-item");

    currentIndex = Array.from(images).indexOf(img);

    lightbox.style.display = "flex";

    lightboxImg.src = img.src;
}

function closeLightbox() {
    lightbox.style.display = "none";
}

function changeImage(direction) {
    currentIndex += direction;

    if (currentIndex < 0) {
    currentIndex = images.length - 1;
    }

    if (currentIndex >= images.length) {
    currentIndex = 0;
    }

    lightboxImg.src = images[currentIndex].src;
}

function filterImages(category) {
    let items = document.querySelectorAll(".gallery-item");

    if (category === "all") {
    items.forEach(function (item) {
        item.style.display = "block";
    });
    return;
    }

  /* convert category name to class format */
    let formattedCategory = category.toLowerCase().replace(/\s+/g, "-");

    items.forEach(function (item) {
    if (
        item.classList.contains(formattedCategory) ||
        item.classList.contains(category.toLowerCase())
    ) {
        item.style.display = "block";
    } else {
        item.style.display = "none";
    }
    });
}
