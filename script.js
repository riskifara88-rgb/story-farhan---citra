const startDate = new Date("2024-03-14T00:00:00+07:00");

const opening = document.getElementById("openingScreen");
const questionScreen = document.getElementById("questionScreen");
const mainContent = document.getElementById("mainContent");
const door = document.getElementById("door");
const openDoor = document.getElementById("openDoor");
const questionTitle = document.getElementById("questionTitle");
const questionText = document.getElementById("questionText");
const questionOptions = document.getElementById("questionOptions");
const skipQuestion = document.getElementById("skipQuestion");

document.body.classList.add("locked");
mainContent.style.opacity = "0";

const questions = [
  {
    title:"Pertanyaan 1 💌",
    text:"Siapa yang paling kamu sayang ?",
    options:[
      {text:"Muhammad Farhan ❤️", correct:true},
      {text:"Muhammad Ikhsan 😆", correct:false},
      {text:"jaya septian 🐱", correct:false}
    ]
  },
  {
    title:"Pertanyaan 2 💕",
    text:"Kapan cerita hubungan kita dimulai?",
    options:[
      {text:"14 Maret 2024 ", correct:true},
      {text:"17 Agustus 2024", correct:false},
      {text:"1 Januari 2023", correct:false}
    ]
  },
  {
    title:"Pertanyaan 3 ✨",
    text:"Kalau aku ada salah mau memaafkan?",
    options:[
      {text:"tidak  😆", correct:false},
      {text:"iya engga 😆", correct:false},
      {text:"maafkan 😆", correct:true}
    ]
  },
  {
    title:"Pertanyaan 4 💍",
    text:"Kalau boleh memilih, citra tetap memilih siapa?",
    options:[
      {text:"ikhsan 🍕", correct:false},
      {text:"Farhan 💍", correct:true},
      {text:"septian 😴", correct:false}
    ]
  }
];

let qIndex = 0;
let wrongAttempts = 0;

function showQuestion(message = "") {
  const q = questions[qIndex];
  questionTitle.textContent = q.title;
  questionText.innerHTML = message
    ? `<strong class="wrong-message">${message}</strong><br>${q.text}`
    : q.text;

  questionOptions.innerHTML = "";

  q.options.forEach(answer => {
    const b = document.createElement("button");
    b.className = "question-option";
    b.textContent = answer.text;
    b.type = "button";

    b.onclick = () => {
      if (answer.correct) {
        b.classList.add("correct-answer");
        setTimeout(() => {
          qIndex++;
          wrongAttempts = 0;

          if (qIndex < questions.length) {
            showQuestion("Benar! ❤️ Lanjut ke pertanyaan berikutnya.");
          } else {
            enterStory();
          }
        }, 650);
      } else {
        wrongAttempts++;
        b.classList.add("wrong-answer");
        showQuestion("❌ Salah! bakal ketahuan.  ❤️");
      }
    };

    questionOptions.appendChild(b);
  });

  // Tidak ada tombol lewati: semua pertanyaan harus benar.
  skipQuestion.style.display = "none";
}

function enterStory() {
  questionScreen.classList.add("hidden");
  mainContent.style.opacity = "1";
  document.body.classList.remove("locked");
  setTimeout(() => opening.classList.add("hidden"), 500);
}

openDoor.addEventListener("click", () => {
  door.classList.add("open");

  setTimeout(() => {
    opening.classList.add("hidden");
    questionScreen.classList.remove("hidden");
    showQuestion();
  }, 900);
});

showQuestion();

function updateCounter(){
  const elapsed=Math.max(0,Date.now()-startDate.getTime());
  const total=Math.floor(elapsed/1000);
  const days=Math.floor(total/86400);
  const hours=Math.floor((total%86400)/3600);
  const minutes=Math.floor((total%3600)/60);
  const seconds=total%60;
  document.getElementById("days").textContent=days.toLocaleString("id-ID");
  document.getElementById("hours").textContent=String(hours).padStart(2,"0");
  document.getElementById("minutes").textContent=String(minutes).padStart(2,"0");
  document.getElementById("seconds").textContent=String(seconds).padStart(2,"0");
}
updateCounter(); setInterval(updateCounter,250);

const music=document.getElementById("bgMusic");
const musicBtn=document.getElementById("musicBtn");
musicBtn.addEventListener("click",async()=>{
  if(music.paused){try{await music.play();musicBtn.textContent="🔊"}catch(e){musicBtn.textContent="🎵"}}
  else{music.pause();musicBtn.textContent="🎵"}
});

function createHeart(){
  const h=document.createElement("div");h.className="heart";h.textContent=["❤","💗","💕","💖"][Math.floor(Math.random()*4)];
  h.style.left=Math.random()*100+"vw";h.style.fontSize=12+Math.random()*18+"px";h.style.animationDuration=6+Math.random()*7+"s";
  document.getElementById("hearts").appendChild(h);setTimeout(()=>h.remove(),14000);
}
setInterval(createHeart,900);

const memories=[
{src:"images/gallery/f.jpeg",title:"Our Beginning",sub:"14 Maret 2024"},
{src:"images/gallery/d.jpeg",title:"A Sweet Moment",sub:"A moment to remember"},
{src:"images/gallery/b.jpeg",title:"Just Us",sub:"Just the two of us"},
{src:"images/gallery/c.jpeg",title:"Little Happiness",sub:"Little things matter"},
{src:"images/gallery/a.jpeg",title:"Our Day",sub:"Another beautiful day"},
{src:"images/gallery/a.jpeg",title:"A Beautiful Memory",sub:"Saved in our hearts"},
{src:"images/gallery/b.jpeg",title:"Together",sub:"Better together"},
{src:"images/gallery/e.jpeg",title:"Your Smile",sub:"Your smile, my favorite"},
{src:"images/gallery/d.jpeg",title:"Our Story",sub:"A page of our story"},
{src:"images/gallery/g.jpeg",title:"Always",sub:"Still choosing you"}
];
const gallery=document.getElementById("gallery");
const lightbox=document.getElementById("lightbox");
const lightboxImage=document.getElementById("lightboxImage");
const lightboxTitle=document.getElementById("lightboxTitle");
const lightboxSub=document.getElementById("lightboxSub");
let currentMemory=0;

function showMemory(index){
  if(index<0) index=memories.length-1;
  if(index>=memories.length) index=0;
  currentMemory=index;
  const m=memories[index];
  lightboxImage.src=m.src;
  lightboxImage.alt=m.title;
  lightboxTitle.textContent=m.title;
  lightboxSub.textContent=m.sub;
}
function openMemory(index){
  showMemory(index);
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden","false");
}
function closeMemory(){
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden","true");
}

gallery.addEventListener("click",e=>{const card=e.target.closest(".memory-card");if(card)openMemory(Number(card.dataset.index))});
document.getElementById("lightboxClose").onclick=closeMemory;
document.getElementById("prevPhoto").onclick=()=>showMemory(currentMemory-1);
document.getElementById("nextPhoto").onclick=()=>showMemory(currentMemory+1);
lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeMemory()});
document.addEventListener("keydown",e=>{if(!lightbox.classList.contains("open"))return;if(e.key==="Escape")closeMemory();if(e.key==="ArrowLeft")showMemory(currentMemory-1);if(e.key==="ArrowRight")showMemory(currentMemory+1)});
