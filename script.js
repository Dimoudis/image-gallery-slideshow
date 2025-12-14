//array of images
const images = ["images/1.jpg", "images/2.jpg", "images/3.webp", "images/4.avif", 
    "images/5.webp", "images/6.jpg", "images/7.jpg", "images/8.webp"];

//array of titles of every image
const imageTitles = [
    "Paris – Eiffel Tower",
    "London – Big Ben",
    "New York – Manhattan Skyline",
    "Rome – Colosseum",
    "Barcelona – Sagrada Familia",
    "Sydney – Opera House",
    "Dubai – Burj Khalifa",
    "Athens – Acropolis",
];

//pointer 
let currentIndex = 0;

//fishing  galleryImage element (img)
const galleryImage = document.getElementById("galleryImage");

//fishing imageTitle element (p)
const imageTitle = document.getElementById("imageTitle");

//fishing button elements
const nextButton = document.getElementById("nextButton");
const prevButton = document.getElementById("prevButton");

nextButton.addEventListener("click", () => {
    currentIndex ++;                         //go ahead 
    if (currentIndex >= images.length)       //after last image
        currentIndex = 0                     //go to the first one 
    galleryImage.src = images[currentIndex]; //update src
    imageTitle.textContent = imageTitles[currentIndex]; //update title
});

prevButton.addEventListener("click", () => {
    currentIndex --;                      //go back
    if (currentIndex === -1)              //before first image (-1)
        currentIndex = images.length - 1; //go to the last one 
    galleryImage.src = images[currentIndex]; //update src
    imageTitle.textContent = imageTitles[currentIndex]; //update title
});

//move to the next image every 5sec
setInterval(() => {
    currentIndex++;
    if (currentIndex >= images.length)
        currentIndex = 0;
    galleryImage.src = images[currentIndex];
    imageTitle.textContent = imageTitles[currentIndex];
}, 5000); //5 seconds