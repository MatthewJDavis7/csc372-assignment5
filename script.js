const choices = ["rock.PNG", "paper.PNG", "scissors.PNG"];
const btn = document.getElementById("play");
const resultImg = document.getElementById("result");
const resultText = document.getElementById("resultText");

let userChoice = null;
let computerChoice = null;
let animationInterval = null;

document.getElementById("img1").addEventListener("click", pick1);

function pick1() {
    document.getElementById("img1").style.border = "4px solid red";
    userChoice = "rock.PNG";
    let i = 0;
    let c = 0;
    animationInterval = setInterval(() => {
        resultImg.src = "images/" + choices[i];
        index = (i + 1) % choices.length;
        c++;

        if (c >= 6) {
            clearInterval(animationInterval);
            setTimeout(pickComputerChoice, 200);
        }
    }, 500);
}

document.getElementById("img2").addEventListener("click", pick2);

function pick2() {
    document.getElementById("img2").style.border = "4px solid red";
    userChoice = "paper.PNG";
    let i = 0;
    let c = 0;
    animationInterval = setInterval(() => {
        resultImg.src = "images/" + choices[i];
        index = (i + 1) % choices.length;
        c++;

        if (c >= 6) {
            clearInterval(animationInterval);
            setTimeout(pickComputerChoice, 200);
        }
    }, 500);
}

document.getElementById("img3").addEventListener("click", pick3);

function pick3() {
    document.getElementById("img3").style.border = "4px solid red";
    userChoice = "scissors.PNG";
    let i = 0;
    let c = 0;
    animationInterval = setInterval(() => {
        resultImg.src = "images/" + choices[i];
        index = (i + 1) % choices.length;
        c++;

        if (c >= 6) {
            clearInterval(animationInterval);
            setTimeout(pickComputerChoice, 200);
        }
    }, 500);
}

function pickComputerChoice() {
    computerChoice = choices[Math.floor(Math.random() * choices.length)];
    resultImg.src = "images/" + computerChoice;
    resultImg.style.border = "4px solid blue";

    if (userChoice === computerChoice) {
        resultText.textContent = "RESULTS: TIE!";
    } else if (
        (userChoice === "rock.PNG" && computerChoice === "scissors.PNG") ||
        (userChoice === "paper.PNG" && computerChoice === "rock.PNG") ||
        (userChoice === "scissors.PNG" && computerChoice === "paper.PNG")
    ) {
        resultText.textContent = "RESULTS: YOU WIN!";
    } else {
        resultText.textContent = "RESULTS: YOU LOSE!";
    }
}

btn.addEventListener("click", () => {
    document.getElementById("img1").style.border = "2px solid gray";
    document.getElementById("img2").style.border = "2px solid gray";
    document.getElementById("img3").style.border = "2px solid gray";
    resultImg.style.border = "2px solid gray";
    resultImg.src = "images/question-mark.PNG";
    resultText.textContent = "RESULTS:";
    userChoice = null;
    computerChoice = null;
});