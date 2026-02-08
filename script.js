// 1. Get names from URL or fallback to defaults
const urlParams = new URLSearchParams(window.location.search);
// Default to "My Love" if no name provided in URL
const WIFE_NAME = urlParams.get('valentineName') || "Naish"; 
const selfName = urlParams.get('name') || "Jam";

// 2. Setup Configuration
const EVADE_DISTANCE = 50;
const MOVE_MS = 140;
let evasionStarted = false;

// 3. Update DOM with names
document.getElementById("who").textContent = WIFE_NAME;
document.getElementById("whoself").textContent = `~ ${selfName}`;

// 4. Get Elements
const askCard = document.getElementById("askCard");
const yayCard = document.getElementById("yayCard");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const playground = document.getElementById("playground");
const confetti = document.getElementById("confetti");
const noSlot = document.getElementById("noSlot");

// 5. "No" Button Logic (The tricky part)
noBtn.addEventListener("mouseover", (e) => {
    moveNoRandom();
    setFunnyNoText();
});

noBtn.addEventListener("click", (e) => {
    e.preventDefault();
    moveNoRandom();
    setFunnyNoText();
});

// "Yes" Button Logic
yesBtn.addEventListener("click", () => {
    askCard.classList.add("hidden");
    yayCard.classList.remove("hidden");
    startConfetti();

    document.getElementById("loveSong").play();
});



// Helper Functions
function moveNoRandom() {
    // Determine the boundaries of the slot
    const bounds = noSlot.getBoundingClientRect();
    const bw = bounds.width;
    const bh = bounds.height;
    
    // Determine button size
    const btnRect = noBtn.getBoundingClientRect();
    const w = btnRect.width;
    const h = btnRect.height;

    if (!evasionStarted) {
        evasionStarted = true;
        noBtn.classList.add("evading");
        // Center it initially so animation starts from center
        noBtn.style.left = `${(bw - w) / 2}px`;
        noBtn.style.top = `${(bh - h) / 2}px`;
    }

    // Calculate random position within the slot
    const maxX = Math.max(0, bw - w);
    const maxY = Math.max(0, bh - h);

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
    noBtn.style.pointerEvents = "auto"; // Re-enable clicks
}

const funnyNoTexts = [
    "This could be a mistake!", "Think again 😶‍🌫️", "Don’t do this to me 💔",
    "Give it another thought!", "You might regret this!", "Really sure ?",
    "Surely not!", "Last chance! 😬", "Are you absolutely certain? 🙅‍♂️",
    "I will cry 😭", "Please no 🥺"
];

function setFunnyNoText() {
    const idx = Math.floor(Math.random() * funnyNoTexts.length);
    noBtn.textContent = funnyNoTexts[idx];
}

// Background Animations (Hearts)
const hearts = document.getElementById("hearts");
const heartEmojis = ["💗", "💖", "💞", "💕", "💘"];

for (let i = 0; i < 22; i++) {
    const s = document.createElement("span");
    s.className = "heart";
    s.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    s.style.left = Math.random() * 100 + "vw";
    s.style.animationDuration = (7 + Math.random() * 9) + "s";
    s.style.animationDelay = (-Math.random() * 10) + "s";
    s.style.fontSize = (16 + Math.random() * 16) + "px";
    hearts.appendChild(s);
}

// Confetti Animation
function startConfetti() {
    confetti.classList.remove("hidden");
    confetti.innerHTML = "";
    const pieces = 80;
    for (let i = 0; i < pieces; i++) {
        const p = document.createElement("i");
        p.style.left = (Math.random() * 100) + "vw";
        p.style.animationDelay = (Math.random() * 1.2) + "s";
        p.style.animationDuration = (1.4 + Math.random() * 1.5) + "s";
        const hue = Math.floor(Math.random() * 360);
        p.style.background = `hsl(${hue} 90% 60%)`;
        confetti.appendChild(p);
    }
    setTimeout(() => confetti.classList.add("hidden"), 7000);
}

// ✅ Gallery Logic

// 1. Add your photo filenames here!
const myPhotos = [
    "images/photo1.jpg",
    "images/photofirst.jpg",
    "images/photo2.jpg",
    "images/photo3.jpg", 
    "images/photo4.jpg",
    "images/photo5.jpg",
    "images/photo6.jpg" 
];

let currentPhotoIndex = 0;

const btnOpenGallery = document.getElementById("btnOpenGallery");
const galleryCard = document.getElementById("galleryCard");
const btnCloseGallery = document.getElementById("btnCloseGallery");
const galleryImage = document.getElementById("galleryImage");
const btnPrev = document.getElementById("btnPrev");
const btnNext = document.getElementById("btnNext");

// // Open Gallery
// btnOpenGallery.addEventListener("click", () => {
//     yayCard.classList.add("hidden");
//     galleryCard.classList.remove("hidden");
//     updateImage();
// });
const countdownModal = document.getElementById("countdownModal");
const countdownNumber = document.getElementById("countdownNumber");

btnOpenGallery.addEventListener("click", () => {
    // 1. Hide the Yay card
    yayCard.classList.add("hidden");
    
    // 2. Show the Countdown Modal
    countdownModal.classList.remove("hidden");
    
    // 3. Start the timer
    let count = 5;
    countdownNumber.textContent = count;

    const timer = setInterval(() => {
        count--;
        if (count > 0) {
            countdownNumber.textContent = count;
        } else {
            // 4. When time is up...
            clearInterval(timer);
            countdownModal.classList.add("hidden");      // Hide countdown
            galleryCard.classList.remove("hidden");      // Show photos
            updateImage();                               // Load first photo
        }
    }, 1000); // Run every 1 second
});

// Close Gallery
btnCloseGallery.addEventListener("click", () => {
    galleryCard.classList.add("hidden");
    yayCard.classList.remove("hidden");
});

// Next Button
btnNext.addEventListener("click", () => {
    currentPhotoIndex++;
    if (currentPhotoIndex >= myPhotos.length) {
        currentPhotoIndex = 0; // Loop back to start
    }
    updateImage();
});

// Previous Button
btnPrev.addEventListener("click", () => {
    currentPhotoIndex--;
    if (currentPhotoIndex < 0) {
        currentPhotoIndex = myPhotos.length - 1; // Loop to end
    }
    updateImage();
});

function updateImage() {
    galleryImage.src = myPhotos[currentPhotoIndex];
}