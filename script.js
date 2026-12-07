
const welcome = document.getElementById("welcomeScreen");
const letter = document.getElementById("letterScreen");

const continueBtn = document.getElementById("continueBtn");
const mailEnvelope = document.querySelector(".mail-envelope");
const rainOverlay = document.getElementById("rainOverlay");

// Soft flower and heart rain that stays behind every screen
const rainSymbols = ["♡", "♥", "🌸", "✿", "🌷", "🌼"];

function createRainDrop() {
    const drop = document.createElement("span");
    const symbol = rainSymbols[Math.floor(Math.random() * rainSymbols.length)];
    const isFlower = symbol !== "♡" && symbol !== "♥";

    drop.className = `rain-drop ${isFlower ? "flower" : "heart"}`;
    drop.textContent = symbol;
    drop.style.left = `${Math.random() * 100}%`;
    drop.style.fontSize = `${14 + Math.random() * 15}px`;
    drop.style.animationDuration = `${5 + Math.random() * 4}s`;
    drop.style.setProperty("--drift", `${-70 + Math.random() * 140}px`);

    rainOverlay.appendChild(drop);

    setTimeout(() => drop.remove(), 9500);
}

for (let i = 0; i < 18; i++) {
    setTimeout(createRainDrop, i * 260);
}

setInterval(createRainDrop, 420);

function changeScreen(from, to) {
    from.classList.remove("active");

    setTimeout(() => {
        from.style.display = "none";
        to.style.display = "flex";
        to.classList.add("active");
    }, 500);
}

// Continue button
function goToLetter() {
    changeScreen(welcome, letter);
    startHearts();
}

continueBtn.addEventListener("click", goToLetter);

mailEnvelope.addEventListener("click", goToLetter);
mailEnvelope.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        goToLetter();
    }
});

// Floating hearts
function startHearts() {
    const container = document.getElementById("floatingHearts");

    setInterval(() => {
        const heart = document.createElement("span");

        heart.innerHTML = Math.random() > 0.5 ? "♡" : "♥";
        heart.style.left = Math.random() * 100 + "%";
        heart.style.animationDuration = (3 + Math.random() * 3) + "s";

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6000);

    }, 700);
}
