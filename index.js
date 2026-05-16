const yourTurn = document.querySelector(".your-turn");
const comTurn = document.querySelector(".com-turn");
const result = document.getElementById("result");
const rockBtn = document.getElementById("rock");
const paperBtn = document.getElementById("paper");
const scissorBtn = document.getElementById("scissor");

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

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    console.log("Game Draw");
    gameRound.innerHTML = `Your Choice: ${humanChoice} and Computer Choice: ${computerChoice}`;
    computerScore++;
    humanScore++;
  } else {
    if (humanChoice === "paper" && computerChoice === "scissor") {
      gameRound.innerHTML = `Your Choice: ${humanChoice} and Computer Choice: ${computerChoice}`;
      console.log(`Computer win`);
      computerScore++;
    } else if (humanChoice === "scissor" && computerChoice === "paper") {
      gameRound.innerHTML = `Your Choice: ${humanChoice} and Computer Choice: ${computerChoice}`;
      console.log(`You win`);
      humanScore++;
    } else if (humanChoice === "rock" && computerChoice === "paper") {
      gameRound.innerHTML = `Your Choice: ${humanChoice} and Computer Choice: ${computerChoice}`;
      console.log(`Computer win`);
      computerScore++;
    } else if (humanChoice === "paper" && computerChoice === "rock") {
      gameRound.innerHTML = `Your Choice: ${humanChoice} and Computer Choice: ${computerChoice}`;
      console.log(`You win`);
      humanScore++;
    } else if (humanChoice === "rock" && computerChoice === "scissor") {
      gameRound.innerHTML = `Your Choice: ${humanChoice} and Computer Choice: ${computerChoice}`;
      console.log(`You win`);
      humanScore++;
    } else if (humanChoice === "scissor" && computerChoice === "rock") {
      gameRound.innerHTML = `Your Choice: ${humanChoice} and Computer Choice: ${computerChoice}`;
      console.log(`Computer win`);
      computerScore++;
    }
  }
}

rockBtn.addEventListener("click", (event) => {
  playRound(event.target.innerHTML, getComputerChoice());
  console.log(event.target.innerHTML);
});
paperBtn.addEventListener("click", (event) => {
  playRound(event.target.innerHTML, getComputerChoice());
  console.log(event.target.innerHTML);
});
scissorBtn.addEventListener("click", (event) => {
  playRound(event.target.innerHTML, getComputerChoice());
  console.log(event.target.innerHTML);
});

console.log("Game End");
console.log(humanScore, computerScore);
