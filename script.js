let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userscorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#comp-score");


const genCompChoice = () => {
    const options = ["rock", "paper", "scissor"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

function drawGame() {
    msg.innerText = "Game was Draw.Play Again.";
    msg.style.backgroundColor = "#081b31";

}

function showWinner(userWin,userChoice,compChoice) {
    if (userWin) {
        userScore++
        userscorepara.innerText=userScore;
        msg.innerText = `You Win !.your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    } else {
        compScore++
        compscorepara.innerText=compScore;
        msg.innerText = `You Lose. ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";

    }

}
const playGame = (userChoice) => {
 
    //Genrate computer choicee;
    const compChoice = genCompChoice();


    if (userChoice === compChoice) {
        drawGame();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "scissor") {
            userWin = compChoice === "rock" ? false : true;

        } else {
            userWin = compChoice === "scissor" ? false : true;
        }
        showWinner(userWin,userChoice,compChoice);
    }
}
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");

        playGame(userChoice);
    });

});