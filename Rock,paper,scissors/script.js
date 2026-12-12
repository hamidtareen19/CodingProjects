// Here I have called all my IDs with I need to change them in the websites
const handRock = document.getElementById("rock")
const handPaper = document.getElementById("paper")
const handScissors = document.getElementById("scissors")
const pointWin = document.getElementById("win")
const pointLoss = document.getElementById("lose")
const pointTie = document.getElementById("tie")
const compChoice = document.getElementById("comp-choice")

//This is the random choices made by computer
const choices = ["rock","paper","scissors"]; // The list where computer chooses.
const randomChoice = Math.floor(Math.random() * 3); // Randomly generate the number
const computerChoice = choices[randomChoice] // Generate randomly the choices for computer
let win = 0;
let tie = 0;
let lose = 0;

handRock.addEventListener("click", function(){
    const randomChoice = Math.floor(Math.random() * 3);
    const computerChoice = choices[randomChoice]
    let playerChoice = "rock";
    if (computerChoice == "rock"){
        tie ++
        compChoice.innerHTML = "✊Rock"
        pointTie.innerHTML = "Ties = " + tie  
    }else if (computerChoice == "paper"){
        lose ++
        compChoice.innerHTML = "✋Paper"
        pointLoss.innerHTML = "Losses = " + lose 
    }else{
        win++
        compChoice.innerHTML = "✌️Scissors"
        pointWin.innerHTML = "Wins = " + win
    }
})

handPaper.addEventListener("click", function(){
    const randomChoice = Math.floor(Math.random() * 3);
    const computerChoice = choices[randomChoice]
    let playerChoice = "paper";
    if (computerChoice == "paper"){
        tie ++
        compChoice.innerHTML = "✋Paper"
        pointTie.innerHTML = "Ties = " + tie  
    }else if (computerChoice == "scissors"){
        lose ++
        compChoice.innerHTML = "✌️Scissors"
        pointLoss.innerHTML = "Losses = " + lose 
    }else{
        win++
        compChoice.innerHTML = "✊Rock"
        pointWin.innerHTML = "Wins = " + win
    }
})

handScissors.addEventListener("click", function(){
    const randomChoice = Math.floor(Math.random() * 3);
    const computerChoice = choices[randomChoice]
    let playerChoice = "scissores";
    if (computerChoice == "scissors"){
        tie ++
        compChoice.innerHTML = "✌️Scissores"
        pointTie.innerHTML = "Ties = " + tie  
    }else if (computerChoice == "rock"){
        lose ++
        compChoice.innerHTML = "✊Rock"
        pointLoss.innerHTML = "Losses = " + lose 
    }else{
        win++
        compChoice.innerHTML = "✋Paper"
        pointWin.innerHTML = "Wins = " + win
    }
})

