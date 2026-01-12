let gameSeq = [];
let userSeq = [];
let started = false;
let level = 0;
let highScore = 0;

let btns = ["yellow", "red", "purple", "green"];
let h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
    if (started == false) {
        console.log("game started");
        started = true;
        levelUp();
    }
});

function gameflash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
}

function userflash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 250);
}

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `level ${level}`;

    
    let randIdx = Math.floor(Math.random() * 4);

    let randColor = btns[randIdx];

    
    let randbtn = document.querySelector(`#${randColor}`);

    gameSeq.push(randColor);

    console.log(gameSeq);
    console.log(randIdx);
    console.log(randColor);
    console.log(randbtn);

    gameflash(randbtn);
}

function checkAns(idx) {
    
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
          if (level > highScore) {
        highScore = level;
        document.querySelector("#highScoreDisplay").innerText =
            `Highest Score: ${highScore}`;
    }
        h2.innerHTML = `Game Over!your score is<b> ${level}</b> <br>Press any key to start.`;
        document.querySelector("body").style.backgroundColor="red";    
         setTimeout(function(){
          document.querySelector("body").style.backgroundColor="white"; 
         },150);
        reset();
    }
}

function btnPress() {
    console.log(this);
    let btn = this;
    userflash(btn);

    
    let userColor = btn.getAttribute("id");

    userSeq.push(userColor);
    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (let btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}
