const result = document.getElementById("result");
const rockBtn = document.getElementById("rock");
const paperBtn = document.getElementById("paper");
const scissorBtn = document.getElementById("scissor");
const gameRound = document.querySelector(".game-round");
const gameScore = document.querySelector(".game-score");
const turnWinner = document.querySelector(".turn-winner");

function getComputerChoice() {
  let computerChoice = Math.floor(Math.random() * 3);
  if (computerChoice === 0) {
    return "rock";
  } else if (computerChoice === 1) {
    return "paper";
  } else if (computerChoice === 2) {
    return "scissor";
  }
  console.log("Get Computer Choice function");
}

rockBtn.addEventListener("click", function (e) {
  console.log(e.target.innerHTML);
  gameRound.innerHTML = `<p class="turn">
            Your choice: <span class="your-turn">${e.target.innerHTML}</span> | Com choice:
            <span class="com-turn">${getComputerChoice()}</span>
          </p>`;
  playRound(e.target.innerHTML, getComputerChoice());
});

paperBtn.addEventListener("click", function (e) {
  console.log(e.target.innerHTML);
  gameRound.innerHTML = `<p class="turn">
            Your choice: <span class="your-turn">${e.target.innerHTML}</span> | Com choice:
            <span class="com-turn">${getComputerChoice()}</span>
          </p>`;
  playRound(e.target.innerHTML, getComputerChoice());
});

scissorBtn.addEventListener("click", function (e) {
  console.log(e.target.innerHTML);
  gameRound.innerHTML = `<p class="turn">
            Your choice: <span class="your-turn">${e.target.innerHTML}</span> | Com choice:
            <span class="com-turn">${getComputerChoice()}</span>
          </p>`;
  playRound(e.target.innerHTML, getComputerChoice());
});

let humanScore = 0;
let computerScore = 0;

console.log("Game End");
console.log(humanScore, computerScore);

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    turnWinner.innerHTML = "Game Draw";
    computerScore++;
    humanScore++;
  } else {
    if (humanChoice === "paper" && computerChoice === "scissor") {
      turnWinner.innerHTML = "Computer Win";
      computerScore++;
    } else if (humanChoice === "scissor" && computerChoice === "paper") {
      turnWinner.innerHTML = "You Win";
      humanScore++;
    } else if (humanChoice === "rock" && computerChoice === "paper") {
      turnWinner.innerHTML = "Computer Win";
      computerScore++;
    } else if (humanChoice === "paper" && computerChoice === "rock") {
      turnWinner.innerHTML = "You Win";
      humanScore++;
    } else if (humanChoice === "rock" && computerChoice === "scissor") {
      turnWinner.innerHTML = "You Win";
      humanScore++;
    } else if (humanChoice === "scissor" && computerChoice === "rock") {
      turnWinner.innerHTML = "Computer Win";
      computerScore++;
    }
  }

  gameScore.innerHTML = `<p>Your Score: <span class="your-score">${humanScore}</span></p>
<p>Com Score: <span class="com-score">${computerScore}</span></p>`;
  gameDraw();
}

function gameDraw() {
  if (humanScore >= 5 || computerScore >= 5) {
    if (humanScore > computerScore) {
      result.classList.add("active");
      result.innerHTML = `<h1 class="winner">You Win</h1>
      <button class="reset-btn">reset</button>`;
    } else {
      result.classList.add("active");
      result.innerHTML = `<h1 class="winner">Computer Win</h1>
      <button class="reset-btn">reset</button>`;
    }
  }
}

gameDraw();
