const photo = document.getElementById("photo");
const slot = document.getElementById("slot");
const track = document.getElementById("track");

const images = [
    "images/hero1.png",
    "images/hero2.png",
    "images/hero3.jpg",
    "images/hero4.png",
    "images/hero5.jpg",
    "images/hero6.jpg",
    "images/hero7.jpg",
    "images/hero8.jpg"
]
images.forEach((src) => {
  const img = new Image();
  img.src = src;
});

let imgIndex = 0;
photo.src = images[0];

setInterval(() => {
  imgIndex = (imgIndex + 1) % images.length;
  photo.src = images[imgIndex];
},900);

let wordIndex = 0;

function moveWord(animate, index) {
  if (animate) {
    track.style.transition = "transform 0.45s cubic-bezier(0.7, 0, 0.3, 1)";
    slot.style.transition = "width 0.45s cubic-bezier(0.7, 0, 0.3, 1)";
  } else {
    track.style.transition = "none";
    slot.style.transition = "none";
  }

  track.style.transform = `translateY(-${index * 20}%)`;
  slot.style.width = track.children[index].offsetWidth + "px";
}

moveWord(false, 0);

setInterval(() => {
  wordIndex++;
  moveWord(true, wordIndex);

  if (wordIndex === 4) {
    setTimeout(() => {
      wordIndex = 0;
      moveWord(false, 0);
    }, 460);
  }
}, 1400);