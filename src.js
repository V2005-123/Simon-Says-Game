let gameSeq=[];
let userSeq=[];
let btns=["yellow","red","purple","green"];


const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSound(typeOrColor) {

    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    let frequency = 300;
    let type = 'sine';
    let duration = 0.25;

    
    switch(typeOrColor) {
        case "green": frequency = 300; break;
        case "red": frequency = 400; break;
        case "yellow": frequency = 500; break;
        case "purple": frequency = 600; break;
        case "wrong": 
            frequency = 150; 
            type = 'sawtooth'; 
            duration = 0.5;
            break;
    }

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime);

    
    gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + duration);
}

let started=false;
let level=0;
let h2=document.querySelector("h2");



document.addEventListener("keypress",function(){
    if(started==false){
    console.log("game is started");
    started=true;
    levelUp();

    }
})


function gameFlash(btn){
    playSound(btn.getAttribute("id"));
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}
function userFlash(btn){
    playSound(btn.getAttribute("id"));
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}

function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`;
    


    


    let randIdx=Math.floor(Math.random()*4);
    let randColor=btns[randIdx];
    let randBtn=document.querySelector(`.${randColor}`);
  


  gameSeq.push(randColor);
  console.log(gameSeq);
    gameFlash(randBtn);

}
function checkAns(idx){
    
    if(userSeq[idx]==gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
          setTimeout(levelUp,1000) ; 
        }
        
    }else{
        playSound("wrong");
        h2.innerHTML=`game Over! your score was <b>${level}</b></br>Press any key to start.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150);
        reset();
    }
}
function btnPress(){
    let btn=this;
    userFlash(btn);
    userColor=btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);

}

let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started=false;
    userSeq=[];
    gameSeq=[];
    level=0;
}

