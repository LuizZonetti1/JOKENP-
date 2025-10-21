const result = document.querySelector(".result-message")
const humanScore = document.querySelector("#human-score")
const machineScore = document.querySelector("#machine-score")

let youWin = 10
let machineWin = 0

const playHuman = (humanChoice) => {

    playTheGame(humanChoice, playMachine());
}

const playMachine = () => {
    const choices = ['rock', 'paper', 'scissors'];
    let machineChoice = Math.floor(Math.random() * choices.length);

    return choices[machineChoice]
}

const playTheGame = (human, machine) => {

    console.log('Humano: ' + human + ' Maquina: ' + machine);

    if (human === machine) {
        result.innerHTML = "Empate!";
    }else if ((human === 'rock' && machine === 'scissors') ||
              (human === 'paper' && machine === 'rock') ||
              (human === 'scissors' && machine === 'paper')) {
        youWin++
        humanScore.innerHTML = youWin
        result.innerHTML = "Você ganhou!"

    } else {
        machineWin++
        machineScore.innerHTML = machineWin
        result.innerHTML = "Você perdeu!"
        
    }


}
