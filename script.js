/* ===== ENVELOPPE OUVERTURE ===== */

const heart = document.getElementById("heart");
const flap = document.getElementById("flap");
const envelope = document.getElementById("envelope");
const card = document.getElementById("valentineCard");

heart.addEventListener("click", () => {
    flap.style.transform = "rotateX(180deg)";
    
    setTimeout(() => {
        envelope.style.display = "none";
        card.style.display = "block";
    }, 800);
});

/* ===== BOUTON NON QUI FUIT ===== */

const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

function sayYes() {
    card.innerHTML = "<h1>YAAAAAY 💕</h1><p>Je t’aime fort ❤️</p><p>plus*</p>";
}

/* ===== PLUIE DE COEURS ===== */

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart-fall");
    heart.innerHTML = ["💖","💗","💘","💝"][Math.floor(Math.random()*4)];

    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.fontSize = (Math.random() * 20 + 10) + "px";
    heart.style.animationDuration = (Math.random() * 3 + 2) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 300);