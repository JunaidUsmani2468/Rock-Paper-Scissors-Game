let userScore = 0;
let compScore = 0;
let tMatch = 0;

const choices = document.querySelectorAll(`.choice`);
const msg = document.querySelector(`#msg`);
const userScorePara = document.querySelector(`#user-score`);
const compScorePara = document.querySelector(`#comp-score`);
const totalMatches = document.querySelector(`#totalMatches`);
const yourDesigen = document.querySelector(`#yourDesigen`);
const compDesigen = document.querySelector(`#compDesigen`);

const genCompChoice = () => {
    const option = [`Rock`, `Paper`, `Sicssors`];
    const randIdx = Math.floor(Math.random() * 3 );
    return option [randIdx];
};

const drawGame = () => {
    msg.innerText = `Game was Draw. Play Again >`
    msg.style.backgroundColor = `#081b31`;
    yourDesigen.style.borderColor = `rgb(153, 50, 204)`;
    compDesigen.style.borderColor = `rgb(153, 50, 204)`;
};

const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win! Your ${userChoice} Beats ${compChoice}`;
        msg.style.backgroundColor = `rgb(0, 225, 0)`;
        yourDesigen.style.borderColor = `rgb(0, 225, 0)`;
        compDesigen.style.borderColor = `rgb(225, 0, 0)`;
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `Computer Win! ${compChoice} Beats Your ${userChoice}`
        msg.style.backgroundColor = `rgb(225, 0, 0)`;
        yourDesigen.style.borderColor = `rgb(225, 0, 0)`;
        compDesigen.style.borderColor = `rgb(0, 225, 0)`;
    }
};

const playGame = (userChoice) => {
    tMatch++;
    totalMatches.innerText = tMatch;
    const compChoice = genCompChoice();
    yourEmojis(userChoice);
    compEmojis(compChoice);
    
    if (userChoice === compChoice) {
        drawGame();
    } else {
        let userWin = true;
        if (userChoice === `Rock`) {
            // Paper, Sicssors
            userWin = compChoice === `Paper` ? false : true ;
        } else if (userChoice === `Paper`) {
            // Rock, Sicssors
            userWin = compChoice === `Sicssors` ? false : true ;
        } else if (userChoice === `Sicssors`) {
            // Rock, Paper
            userWin = compChoice === `Rock` ? false : true ;
        }
        showWinner(userWin, userChoice, compChoice);
    }
};

const yourEmojis = (userChoice) => {
    if (userChoice === `Rock`) {
        yourDesigen.innerText = `🤜`;
    } else if (userChoice === `Sicssors`) {
        yourDesigen.innerText = `✌️`;
    } else {
        yourDesigen.innerText = `🫱`;
    }
}

const compEmojis = (compChoice) => {
    if (compChoice === `Rock`) {
        compDesigen.innerText = `🤛`;
    } else if (compChoice === `Sicssors`) {
        compDesigen.innerText = `✌️`;
    } else {
        compDesigen.innerText = `🫲`;
    }
}

choices.forEach ((choice) => {
    choice.addEventListener(`click`, () => {
        const userChoice = choice.getAttribute(`id`);
        playGame(userChoice);
    });
});