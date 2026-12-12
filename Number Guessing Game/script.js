const guessNumber = document.getElementById("guess-number")
const gameHint = document.getElementById("game-hint")
const hinnt = document.getElementById("hint")
const gameButton = document.getElementById("game-btn")
const attemPtVal = document.getElementById("attempt-val")
const playAgain = document.getElementById("play-again")



let secretNum = Math.floor(Math.random() * 100) +1
let attemPt = 0;
let gameOver = false;

gameButton.addEventListener("click", function(){
    if (gameOver){
        return;
    }
    let guess = parseInt(guessNumber.value)
    
    if (guess > secretNum){
    hinnt.style.display = "block"
    gameHint.innerHTML = "Too high!"
    }else if(guess < secretNum){
    hinnt.style.display = "block"
    gameHint.innerHTML = "Too low!"
    }else{
    hinnt.style.display = "block"
    document.querySelector(".hint h4").style.display = "none";
    gameHint.innerHTML = " 🎉 Genius! You found it"}


    attemPt ++;
    attemPtVal.innerHTML = attemPt

    attemptTime()
})
 
function attemptTime(){
    if (attemPt >= 10){
    document.querySelector(".hint h4").style.display = "none";;
    gameHint.innerHTML = "You are out of moves."
    gameOver = true;
    }
    
}

playAgain.addEventListener("click", function(){
    secretNum = Math.floor(Math.random() * 100) +1
    attemPt = 0;
    gameOver = false;

    document.querySelector(".hint h4").style.display = "block";

    attemPtVal.innerHTML = 0;

    guessNumber.value = "";
    gameHint.innerHTML = "";

    gameHint.style.display = "none";
})


