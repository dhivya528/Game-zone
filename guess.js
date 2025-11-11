let secretNumber = parseInt(Math.random() * 100) + 1;
let attempts = 0;

const input = document.getElementById("guessInput");
const btn = document.getElementById("checkBtn");
const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");

btn.addEventListener("click", function() {
  const guess = Number(input.value);
  attempts++;

  if (guess < secretNumber) {
    message.textContent = "Too low! Try again.";
  } else if (guess > secretNumber) {
    message.textContent = "Too high! Try again.";
  } else {
    message.textContent = "🎉 Correct! You found the number!";
  }

  attemptsText.textContent = "Attempts: " + attempts;
});
