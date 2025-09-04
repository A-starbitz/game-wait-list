// Countdown Timer
const releaseDate = new Date();
releaseDate.setDate(releaseDate.getDate() + 5); // 5 days from now

function updateCountdown() {
  const now = new Date().getTime();
  const distance = releaseDate - now;

  if (distance < 0) {
    document.querySelector(".countdown").innerHTML = "🎉 The game is released!";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerHTML = days + "<span>Days</span>";
  document.getElementById("hours").innerHTML = hours + "<span>Hours</span>";
  document.getElementById("minutes").innerHTML = minutes + "<span>Minutes</span>";
  document.getElementById("seconds").innerHTML = seconds + "<span>Seconds</span>";
}
setInterval(updateCountdown, 1000);

// Register form
document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const username = document.getElementById("username").value;
  document.getElementById("registerMsg").textContent = "🔥 Welcome " + username + "! You're on the list.";
  this.reset();
});

// Random Comments
const names = ["Alex", "Jamie", "Taylor", "Chris", "Jordan", "Morgan", "Sam", "Riley", "Casey", "Dakota"];
const comments = [
  "This game looks amazing! Can't wait!",
  "The graphics are stunning, so excited!",
  "I’m hyped for this release!",
  "This will be the best adventure ever!",
  "Finally, something fresh and unique!",
  "I love the theme already 😍",
  "Been waiting for a game like this!",
  "This is going to be legendary!",
  "Knights + Adventure = Perfect combo!",
  "Take my money already!"
];

function generateComments() {
  const commentList = document.getElementById("commentList");
  commentList.innerHTML = ""; // Clear old comments
  for (let i = 0; i < 5; i++) {
    const div = document.createElement("div");
    div.classList.add("comment");
    const name = names[Math.floor(Math.random() * names.length)];
    const comment = comments[Math.floor(Math.random() * comments.length)];
    div.innerHTML = "<strong>" + name + ":</strong> " + comment;
    commentList.appendChild(div);
  }
}
generateComments();
setInterval(generateComments, 10000); // refresh every 10s

// Lightbox with Next/Prev
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeBtn = document.getElementById("closeBtn");
const galleryImgs = document.querySelectorAll(".gallery img");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentIndex = 0;

function showImage(index) {
  if (index < 0) index = galleryImgs.length - 1;
  if (index >= galleryImgs.length) index = 0;
  currentIndex = index;
  lightboxImg.src = galleryImgs[currentIndex].src;
  lightbox.style.display = "flex";
}

galleryImgs.forEach((img, i) => {
  img.addEventListener("click", () => {
    showImage(i);
  });
});

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") lightbox.style.display = "none";
  if (e.key === "ArrowRight") showImage(currentIndex + 1);
  if (e.key === "ArrowLeft") showImage(currentIndex - 1);
});

nextBtn.addEventListener("click", () => showImage(currentIndex + 1));
prevBtn.addEventListener("click", () => showImage(currentIndex - 1));
