
const popup = document.getElementById("popup");
const overlay = document.getElementById("overlay");

gsap.registerPlugin(ScrollTrigger);

// 🔥 HERO ANIMATION
gsap.from(".title",{
  y:120,
  opacity:0,
  duration:1.2,
  ease:"power3.out"
});

gsap.from(".subtitle",{
  y:60,
  opacity:0,
  duration:1,
  delay:.4
});

// 🚗 SCROLL ANIMATION
gsap.utils.toArray(".car").forEach((el,i)=>{
  gsap.from(el,{
    scrollTrigger:{
      trigger:el,
      start:"top 85%"
    },
    y:100,
    opacity:0,
    duration:1,
    delay:i*0.1,
    ease:"power3.out"
  });
});

// 🖱️ CURSOR GLOW
const cursor = document.getElementById("cursor");

document.addEventListener("mousemove",e=>{
  gsap.to(cursor,{
    x:e.clientX,
    y:e.clientY,
    duration:0.3,
    ease:"power2.out"
  });
});

// 💀 POPUP + GALLERY
let currentIndex = 0;
let images = [];

function show(btn){
  const car = btn.closest(".car");

  const name = car.querySelector("h2").innerText;

  // 🟢 هات السعر لو موجود
  const priceEl = car.querySelector(".price");
  const price = priceEl ? priceEl.innerText : "جميعها صور حقيقيه من داخل المعرض";

  const yearEl = car.querySelector(".year");
  const year = yearEl ? yearEl.innerText : "غير محدد";



  images = Array.from(car.querySelectorAll(".gallery img")).map(i=>i.src);

  currentIndex = 0;

  render(name,price,year);

  gsap.to("#popup",{
    scale:1,
    opacity:1,
    duration:.5,
    ease:"back.out(1.7)"
  });

  gsap.to("#overlay",{
    opacity:1,
    visibility:"visible",
    duration:.3
  });
}


// render popup
function render(name,price,year){
 popup.innerHTML = `
<div class="slider">
  <span class="arrow left" onclick="prev()">◀</span>
  <img src="${images[currentIndex]}">
  <span class="arrow right" onclick="next()">▶</span>
</div>

<div class="dots">
  ${images.map((_,i)=>`<span class="dot ${i==currentIndex?'active':''}" onclick="go(${i})"></span>`).join("")}
</div>

<h2>${name}</h2>
<p>📅 ${year}</p>

<a href="https://wa.me/966564490496?text=السلام%20عليكم%20عايز%20استفسر%20عن%20${name}" target="_blank" class="btnn">
💬 تواصل واتساب
</a>
`;
}

// slider controls
function next(){
  currentIndex=(currentIndex+1)%images.length;
  update();
}

function prev(){
  currentIndex=(currentIndex-1+images.length)%images.length;
  update();
}

function go(i){
  currentIndex=i;
  update();
}

function update(){
  document.querySelector(".slider img").src=images[currentIndex];

  document.querySelectorAll(".dot").forEach((d,i)=>{
    d.classList.toggle("active",i===currentIndex);
  });
}

// ❌ close popup
function closePopup(){
  gsap.to("#popup",{
    scale:.6,
    opacity:0,
    duration:.4
  });

  gsap.to("#overlay",{
    opacity:0,
    duration:.3,
    onComplete:()=>{
      overlay.style.visibility="hidden";
    }
  });
}
document.addEventListener("keydown", function(e){
  if(e.key === "Escape"){
    closePopup();
  }
});
// 🌙 DARK MODE
function toggleMode(){
  document.body.classList.toggle("light");

  const isLight = document.body.classList.contains("light");

  document.getElementById("icon").innerText = isLight ? "☀️" : "🌙";

  localStorage.setItem("mode",isLight);
}


// load mode
if(localStorage.getItem("mode")==="true"){
  document.body.classList.add("light");
  document.getElementById("icon").innerText="☀️";
}

window.addEventListener("scroll",()=>{
  const nav = document.querySelector("nav");

  if(window.scrollY > 50){
    nav.style.background = "rgba(0,0,0,0.7)";
  }else{
    nav.style.background = "rgba(0,0,0,0.4)";
  }
});

window.addEventListener("scroll",()=>{
  const nav = document.querySelector("nav");

  nav.style.background = window.scrollY > 50
    ? "rgba(0,0,0,0.8)"
    : "rgba(0,0,0,0.4)";
});


const topBtn = document.getElementById("topBtn");
if(topBtn){
  window.onscroll = () => {
    topBtn.style.display = window.scrollY > 300 ? "block" : "none";
  };

  topBtn.onclick = () => window.scrollTo({top:0, behavior:"smooth"});
}