let TeamA = document.getElementById('Team-A')
let TeamB = document.getElementById('Team-B')

let ScoreForA = 0
function ForPointOne(){
  ScoreForA =ScoreForA +1
TeamA.innerText =ScoreForA
}

function ForPointTwo(){
      ScoreForA =ScoreForA +2
TeamA.innerText =ScoreForA
}
function ForPointThree(){
      ScoreForA =ScoreForA +3
TeamA.innerText =ScoreForA
}
let ScoreForB = 0

function ForPointOneB(){
  ScoreForB =ScoreForB +1
TeamB.innerText =ScoreForB
}

function ForPointTwoB(){
      ScoreForB =ScoreForB +2
TeamB.innerText =ScoreForB
}   
function ForPointThreeB(){
      ScoreForB =ScoreForB +3
TeamB.innerText =ScoreForB
}

function reset(){
 ScoreForA = 0
ScoreForB = 0
TeamA.innerText =0
TeamB.innerText = 0
}