function getComputerChoice() {
  let computerChoice = Math.floor(Math.random() * 3);
  if (computerChoice === 0) {
    return "rock";
  } else if (computerChoice === 1) {
    return "paper";
  } else if (computerChoice === 2) {
    return "scissor";
  }
}

function getHumanChoice() {
  let humanChoice = prompt("Enter you choice rock, paper or scissor");
  return humanChoice;
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;
  function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
      console.log("Game Draw");
      console.log(
        `Your Choice: ${humanChoice} and Computer Choice: ${computerChoice}`,
      );
      computerScore++;
      humanScore++;
    } else {
      if (humanChoice === "paper" && computerChoice === "scissor") {
        console.log(
          `Your Choice: ${humanChoice} and Computer Choice: ${computerChoice}`,
        );
        console.log(`Computer win`);
        computerScore++;
      } else if (humanChoice === "scissor" && computerChoice === "paper") {
        console.log(
          `Your Choice: ${humanChoice} and Computer Choice: ${computerChoice}`,
        );
        console.log(`You win`);
        humanScore++;
      } else if (humanChoice === "rock" && computerChoice === "paper") {
        console.log(
          `Your Choice: ${humanChoice} and Computer Choice: ${computerChoice}`,
        );
        console.log(`Computer win`);
        computerScore++;
      } else if (humanChoice === "paper" && computerChoice === "rock") {
        console.log(
          `Your Choice: ${humanChoice} and Computer Choice: ${computerChoice}`,
        );
        console.log(`You win`);
        humanScore++;
      } else if (humanChoice === "rock" && computerChoice === "scissor") {
        console.log(
          `Your Choice: ${humanChoice} and Computer Choice: ${computerChoice}`,
        );
        console.log(`You win`);
        humanScore++;
      } else if (humanChoice === "scissor" && computerChoice === "rock") {
        console.log(
          `Your Choice: ${humanChoice} and Computer Choice: ${computerChoice}`,
        );
        console.log(`Computer win`);
        computerScore++;
      }
    }
  }

  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  console.log("Game End");
  console.log(`Human Score: ${humanScore}, Computer Score: ${computerScore}`);
}

playGame();
