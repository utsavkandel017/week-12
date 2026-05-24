// Array of image URLs
const images = [
  "https://picsum.photos/id/1015/400/250",
  "https://picsum.photos/id/1025/400/250",
  "https://picsum.photos/id/1035/400/250"
];

// Starting image index
let currentIndex = 0;

// Get HTML elements
const galleryImage = document.getElementById("galleryImage");
const nextBtn = document.getElementById("nextBtn");

// Button click event
nextBtn.addEventListener("click", function () {

  // Increase index
  currentIndex++;

  // IMPORTANT IF STATEMENT
  // Prevents undefined image error
  if (currentIndex >= images.length) {
    currentIndex = 0;
  }

  // Change image
  galleryImage.src = images[currentIndex];
});