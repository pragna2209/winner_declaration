// State Variables
let p1Score = 0;
let p2Score = 0;
let drawScore = 0;
let isRolling = false;

// DOM Elements
const heading = document.getElementById("result-heading");
const img1 = document.querySelector(".img1");
const img2 = document.querySelector(".img2");
const rollBtn = document.getElementById("roll-btn");
const resetBtn = document.getElementById("reset-btn");

const p1NameEl = document.getElementById("p1-name");
const p2NameEl = document.getElementById("p2-name");
const p1ScoreNameEl = document.getElementById("p1-score-name");
const p2ScoreNameEl = document.getElementById("p2-score-name");

const p1ScoreEl = document.getElementById("p1-score");
const p2ScoreEl = document.getElementById("p2-score");
const drawScoreEl = document.getElementById("draw-score");

// Sync edited names to the scoreboard
p1NameEl.addEventListener("input", () => {
  p1ScoreNameEl.textContent = p1NameEl.textContent.trim() || "Player 1";
});

p2NameEl.addEventListener("input", () => {
  p2ScoreNameEl.textContent = p2NameEl.textContent.trim() || "Player 2";
});

// Main Roll Function
function rollDice() {
  if (isRolling) return; // Prevent double-clicks mid-animation
  isRolling = true;

  // Add shake animation class
  img1.classList.add("rolling");
  img2.classList.add("rolling");
  heading.textContent = "Rolling...";

  // Wait 400ms for animation to finish before showing results
  setTimeout(() => {
    const randomNumber1 = Math.floor(Math.random() * 6) + 1;
    const randomNumber2 = Math.floor(Math.random() * 6) + 1;

    img1.setAttribute("src", `images/dice${randomNumber1}.png`);
    img2.setAttribute("src", `images/dice${randomNumber2}.png`);

    const p1Name = p1NameEl.textContent.trim() || "Player 1";
    const p2Name = p2NameEl.textContent.trim() || "Player 2";

    // Determine winner and update scores
    if (randomNumber1 > randomNumber2) {
      heading.textContent = `🚩 ${p1Name} Wins!`;
      p1Score++;
      p1ScoreEl.textContent = p1Score;
    } else if (randomNumber2 > randomNumber1) {
      heading.textContent = `${p2Name} Wins! 🚩`;
      p2Score++;
      p2ScoreEl.textContent = p2Score;
    } else {
      heading.textContent = "Draw! 🤝";
      drawScore++;
      drawScoreEl.textContent = drawScore;
    }

    // Remove animation class so it can be triggered again
    img1.classList.remove("rolling");
    img2.classList.remove("rolling");
    isRolling = false;
  }, 400);
}

// Reset Scoreboard
function resetGame() {
  p1Score = 0;
  p2Score = 0;
  drawScore = 0;
  p1ScoreEl.textContent = "0";
  p2ScoreEl.textContent = "0";
  drawScoreEl.textContent = "0";
  heading.textContent = "Click Roll to Play!";
  img1.setAttribute("src", "images/dice6.png");
  img2.setAttribute("src", "images/dice6.png");
}

// Event Listeners
rollBtn.addEventListener("click", rollDice);
resetBtn.addEventListener("click", resetGame);

// Allow Spacebar to roll (unless typing a name)
document.addEventListener("keydown", (event) => {
  if (
    event.code === "Space" &&
    document.activeElement !== p1NameEl &&
    document.activeElement !== p2NameEl
  ) {
    event.preventDefault();
    rollDice();
  }
});
