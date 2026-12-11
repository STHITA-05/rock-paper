let userScore= 0;
let compScore= 0;

const userScoreP= document.querySelector("#user-s");
const compScoreP= document.querySelector("#comp-s");

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");



const genCompChoice = () => {
    let options = ["rock","paper","scissors" ];
    const randomIdx = Math.floor(Math.random()*3) ;
    return options[randomIdx];
};

const drawGame = () =>{
    msg.innerText = "Game Was Draw , Play Again!";
     msg.style.backgroundColor = "#170F11";
};

const showWinner = (userWin,userChoice,compChoice) => {
    if(userWin) {
        userScore++;
        userScoreP.innerText = userScore;
        msg.innerText = `You win . Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    } else {
        compScore++;
        compScoreP.innerText = compScore;
        msg.innerText = `You lose .  ${compChoice} beats  ypur ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
};


const playGame = (userChoice) =>{
    // Genrate computer choice
     const compChoice = genCompChoice();
    

     if(userChoice === compChoice){
        drawGame();
     } else{
        let userWin= true;
        if(userChoice === "rock"){
            //scissors, paper
            userWin =compChoice === "paper" ? false : true;
        }
        else if(userChoice === "paper"){
            // rock , scissors
            userWin = compChoice === "scissors"? false: true ;
        }else{
            userWin = compChoice === "rock" ?false:true ;
        }

        showWinner(userWin,userChoice,compChoice);
    }

};

choices.forEach((choice) => {
    choice.addEventListener("click" , () => {
        const userChoice = choice.getAttribute("id");
        
        playGame(userChoice);
    })
});