// DAY/NIGHT TOGGLE
document.getElementById("modeToggle")?.addEventListener("click",()=>{
  document.body.classList.toggle("night");
});

// FOCUS MODE TOGGLE
let isFocus=false;
document.getElementById("focusToggle")?.addEventListener("click",()=>{
  isFocus=!isFocus;
  document.body.classList.toggle("focus-mode",isFocus);
});

// MUSIC
const music=document.getElementById("bgMusic");
document.getElementById("musicPlay")?.addEventListener("click",()=>music.play().catch(()=>{}));
document.getElementById("musicPause")?.addEventListener("click",()=>music.pause());

// CARD NAV & COUNTERS
document.querySelectorAll(".card").forEach(card=>{
  card.addEventListener("click",()=>{
    const url=card.dataset.url;
    if(url){window.open(url,"_blank");
      if(url.includes("scratch")) document.getElementById("scratch-count").textContent=parseInt(document.getElementById("scratch-count").textContent)+1;
      else document.getElementById("websites-count").textContent=parseInt(document.getElementById("websites-count").textContent)+1;
    }
  });
});

// CURSOR TRAIL
document.addEventListener("mousemove", e=>{
  const dot=document.createElement("div");
  dot.className="trail";
  dot.style.left=e.clientX+"px";
  dot.style.top=e.clientY+"px";
  document.body.appendChild(dot);
  setTimeout(()=>dot.remove(),400);
});

let timerInterval=null;
let remainingTime=0;

const timerDisplay=document.getElementById("timerDisplay");
const startTimerBtn=document.getElementById("startTimer");
const resetTimerBtn=document.getElementById("resetTimer");

function updateTimerDisplay(){
  const mins=Math.floor(remainingTime/60).toString().padStart(2,"0");
  const secs=(remainingTime%60).toString().padStart(2,"0");
  if(timerDisplay) timerDisplay.textContent=`${mins}:${secs}`;
}

startTimerBtn?.addEventListener("click",()=>{
  if(timerInterval) return;
  if(remainingTime===0) remainingTime=25*60;
  timerInterval=setInterval(()=>{
    remainingTime--;
    updateTimerDisplay();
    if(remainingTime<=0){
      clearInterval(timerInterval);
      timerInterval=null;
    }
  },1000);
});

resetTimerBtn?.addEventListener("click",()=>{
  clearInterval(timerInterval);
  timerInterval=null;
  remainingTime=0;
  updateTimerDisplay();
});

updateTimerDisplay();




