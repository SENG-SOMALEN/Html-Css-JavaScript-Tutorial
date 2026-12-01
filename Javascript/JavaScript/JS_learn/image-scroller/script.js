"use strict";

const images = [
    {
        id: 1,
        image: "./images/01.jpg",
        alt: "image01"
    },
    {
        id: 2,
        image: "./images/02.jpg",
        alt: "image02"
    },
    {
        id: 3,
        image: "./images/03.jpg",
        alt: "image03"
    },
    {
        id: 4,
        image: "./images/04.jpg",
        alt: "image04"
    },
    {
        id: 5,
        image: "./images/05.jpg",
        alt: "image05"
    },
    {
        id: 6,
        image: "./images/06.jpg",
        alt: "image06"
    },
    {
        id: 7,
        image: "./images/07.jpg",
        alt: "image07"
    },
    {
        id: 8,
        image: "./images/08.jpg",
        alt: "image08"
    },
    {
        id: 9,
        image: "./images/09.jpg",
        alt: "image09"
    },
    {
        id: 10,
        image: "./images/010.jpg",
        alt: "image10"
    },
    {
        id: 11,
        image: "./images/011.jpg",
        alt: "image11"
    }
];

// Populate images into the container
const imageScroll = document.querySelector(".imageScroll");
images.forEach((img)=>{
    imageScroll.innerHTML += `
    <img src="${img.image}" alt="${img.alt}" class="object-cover 
    rounded-lg w-60 h-40 hover:-translate-y-4 transition-all duration-300 
    ease-in-out hidden-image"/>
    `;
});

// Function to scroll images
function scrollImages(container, direction) {
    const scrollAmount = 1000; // Adjust scroll amount as needed
    
    if (direction === "left") {
        container.scrollBy({
            left: -scrollAmount,
            behavior: 'smooth'
        });
    } else {
        container.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
        });
    }
}

// Add event listeners to all buttons
const div = document.querySelectorAll('.containScroll').forEach((container, index) => {
    const leftButton = container.querySelector('.fa-less-than').parentElement;
    const rightButton = container.querySelector('.fa-greater-than').parentElement;
    const imageScroll = container.querySelector('.imageScroll');
    
    leftButton.addEventListener('click', () => {
        scrollImages(imageScroll, "left");
    });
    
    rightButton.addEventListener('click', () => {
        scrollImages(imageScroll, "right");
    });
});

// Optional: Auto-scroll functionality
// let autoScrollInterval;

// function startAutoScroll() {
//     autoScrollInterval = setInterval(() => {
//         imageScrollContainers.forEach(container => {
//             scrollImages(container, "right");
//         });
//     }, 3000); // Scroll every 3 seconds
// }

// function stopAutoScroll() {
//     clearInterval(autoScrollInterval);
// }

// // Start auto-scroll
// startAutoScroll();

// // Pause auto-scroll on hover
// imageScrollContainers.forEach(container => {
//     container.addEventListener('mouseenter', stopAutoScroll);
//     container.addEventListener('mouseleave', startAutoScroll);
// });