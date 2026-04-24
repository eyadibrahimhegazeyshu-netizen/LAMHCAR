
// ================= DARK MODE =================
const themeBtn = document.getElementById('themeBtn');

if(localStorage.getItem('theme') === 'dark'){
  document.body.classList.add('dark');
}

themeBtn.onclick = () => {
  document.body.classList.toggle('dark');

  const isDark = document.body.classList.contains('dark');
  themeBtn.innerText = isDark ? "☀️ الوضع النهاري" : "🌙 الوضع الليلي";

  localStorage.setItem('theme', isDark ? 'dark' : 'light');
};

// ================= IMAGE CAROUSEL =================
const slides = document.querySelectorAll(".slide");
let imageIndex = 0;

function updateCarousel(){
  slides.forEach(slide=>{
    slide.classList.remove("left","center","right");
  });

  let left = (imageIndex - 1 + slides.length) % slides.length;
  let right = (imageIndex + 1) % slides.length;

  if(slides.length < 3) return;

  slides[imageIndex].classList.add("center");
  slides[left].classList.add("left");
  slides[right].classList.add("right");
}

function nextSlide(){
  imageIndex = (imageIndex + 1) % slides.length;
  updateCarousel();
}

updateCarousel();
setInterval(nextSlide,4000);

// ================= CARDS CAROUSEL =================
const carousel2 = document.getElementById("carousel-2");

if(carousel2){
  const cards = carousel2.querySelector(".cards-1");
  const allCards = carousel2.querySelectorAll(".cardtwo");

  let cardIndex = 0;

  function getVisibleCards(){
    if(window.innerWidth <= 600) return 1;
    if(window.innerWidth <= 768) return 2;
    if(window.innerWidth <= 1024) return 3;
    return 4;
  }

  function getCardWidth(){
    return allCards[0].offsetWidth + 20;
  }

  const nextBtn = carousel2.querySelector(".next");
  const prevBtn = carousel2.querySelector(".prev");

  nextBtn.onclick = () => {
    if(cardIndex < allCards.length - getVisibleCards()){
      cardIndex++;
      updateCards();
    }
  };

  prevBtn.onclick = () => {
    if(cardIndex > 0){
      cardIndex--;
      updateCards();
    }
  };

  function updateCards(){
    cards.style.transform = `translateX(-${cardIndex * getCardWidth()}px)`;
  }

  // Swipe
  let startX = 0;
  let endX = 0;

  carousel2.addEventListener("touchstart", e=>{
    startX = e.touches[0].clientX;
  });

  carousel2.addEventListener("touchend", e=>{
    endX = e.changedTouches[0].clientX;

    if(startX - endX > 50 && cardIndex < allCards.length - getVisibleCards()){
      cardIndex++;
      updateCards();
    }

    if(endX - startX > 50 && cardIndex > 0){
      cardIndex--;
      updateCards();
    }
  });

  let resizeTimeout;

  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(updateCards, 200);
  });
}

// ================= TOP BUTTON =================
const topBtn = document.getElementById("topBtn");

if(topBtn){
  window.onscroll = () => {
    topBtn.style.display = window.scrollY > 300 ? "block" : "none";
  };

  topBtn.onclick = () => window.scrollTo({top:0, behavior:"smooth"});
}
window.onload = () => {
  document.getElementById("loader").style.display = "none";
};