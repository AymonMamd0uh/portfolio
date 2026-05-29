const cards = document.querySelectorAll(".card");

const lightbox = document.getElementById("lightbox");

const lightboxImg = document.querySelector(".lightbox-img");

const closeBtn = document.querySelector(".close");

const nextBtn = document.querySelector(".next");

const prevBtn = document.querySelector(".prev");

let currentIndex = 0;

/* OPEN LIGHTBOX */

cards.forEach((card, index) => {

    card.addEventListener("click", () => {

        currentIndex = index;

        showImage();

        lightbox.style.display = "flex";

    });

});

/* SHOW IMAGE */

function showImage(){

    const img =
    cards[currentIndex].querySelector("img");

    lightboxImg.src = img.src;

}

/* NEXT */

nextBtn.addEventListener("click", () => {

    currentIndex++;

    if(currentIndex >= cards.length){

        currentIndex = 0;

    }

    showImage();

});

/* PREVIOUS */

prevBtn.addEventListener("click", () => {

    currentIndex--;

    if(currentIndex < 0){

        currentIndex = cards.length - 1;

    }

    showImage();

});

/* CLOSE */

closeBtn.addEventListener("click", () => {

    lightbox.style.display = "none";

});

/* CLOSE OUTSIDE */

lightbox.addEventListener("click", (e) => {

    if(e.target === lightbox){

        lightbox.style.display = "none";

    }

});

/* KEYBOARD NAVIGATION */

document.addEventListener("keydown", (e) => {

    if(lightbox.style.display === "flex"){

        if(e.key === "ArrowRight"){

            nextBtn.click();

        }

        else if(e.key === "ArrowLeft"){

            prevBtn.click();

        }

        else if(e.key === "Escape"){

            closeBtn.click();

        }

    }

});