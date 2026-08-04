/* ==========================
   LOADING
========================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
    }, 1500);

});

/* ==========================
   PLAY MUSIC
========================== */

const music = document.getElementById("bgm");
const startBtn = document.querySelector(".start-btn");

startBtn.addEventListener("click", () => {

    if (music) {
        music.play().catch(() => {});
    }

});

/* ==========================
   SCROLL REVEAL
========================== */

const boxes = document.querySelectorAll(".text-box");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.25
});

boxes.forEach((box) => {
    observer.observe(box);
});
/* ==========================
   HEART ANIMATION
========================== */

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = ["🤍","💗","💕","💖","🌸"][Math.floor(Math.random()*5)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (18 + Math.random() * 22) + "px";

    heart.style.animationDuration = (5 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 9000);

}

setInterval(createHeart, 500);


/* ==========================
   PHOTO EFFECT
========================== */

const photo = document.querySelector(".photo-card img");

if(photo){

const photoObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

photo.style.transform="scale(1.05)";

}else{

photo.style.transform="scale(1)";

}

});

},{
threshold:0.5
});

photoObserver.observe(photo);

}


/* ==========================
   HUG BUTTON
========================== */

const hugBtn = document.getElementById("hugBtn");

if(hugBtn){

hugBtn.addEventListener("click",()=>{

alert(
"🤍\n\nSemangat ya Sinta.\n\nSemoga setiap hari kamu semakin kuat.\n\nIngat...\nMasih ada kita yang selalu peduli sama kamu. ❤️"
);

});

}
/* ==========================
   SCROLL PROGRESS BAR
========================== */

const progress = document.createElement("div");

progress.id = "progressBar";

document.body.appendChild(progress);

window.addEventListener("scroll", () => {

    const total =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const percent =
        (window.scrollY / total) * 100;

    progress.style.width = percent + "%";

});


/* ==========================
   PARALLAX HERO
========================== */

const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {

    let y = window.scrollY;

    if(hero){

        hero.style.transform =
        `translateY(${y * 0.2}px)`;

    }

});


/* ==========================
   TITLE EFFECT
========================== */

window.addEventListener("scroll", () => {

    const title = document.querySelector(".hero h1");

    if(window.scrollY > 100){

        title.style.opacity = ".4";

    }else{

        title.style.opacity = "1";

    }

});


/* ==========================
   END MESSAGE
========================== */

const ending = document.querySelector(".ending");

const endObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

document.title="🤍 Semangat Sinta 🤍";

}

});

});

endObserver.observe(ending);
/* ==========================
   POPUP
========================== */

const popup = document.getElementById("popup");

const closePopup = document.getElementById("closePopup");

if(hugBtn){

hugBtn.onclick = ()=>{

popup.classList.add("show");

};

}

if(closePopup){

closePopup.onclick = ()=>{

popup.classList.remove("show");

};

}

if(popup){

popup.addEventListener("click",(e)=>{

if(e.target===popup){

popup.classList.remove("show");

}

});

}
/* ==========================
   WELCOME
========================== */

const welcome =
document.getElementById("welcome");

const openWebsite =
document.getElementById("openWebsite");

openWebsite.onclick=()=>{

welcome.style.opacity="0";

setTimeout(()=>{

welcome.style.display="none";

},900);

if(music){

music.play().catch(()=>{});

}

window.scrollTo({

top:0,

behavior:"smooth"

});

};
/* ==========================
   FADE UP
========================== */

const sections=document.querySelectorAll("section");

const fadeObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:.15
});

sections.forEach(sec=>{

sec.classList.add("fade-up");

fadeObserver.observe(sec);

});

/* ==========================
   SPARKLE
========================== */

function sparkle(){

const s=document.createElement("div");

s.className="sparkle";

s.innerHTML=["✨","⭐","🌸","🤍"][Math.floor(Math.random()*4)];

s.style.left=Math.random()*100+"vw";

s.style.bottom="-20px";

s.style.fontSize=(10+Math.random()*18)+"px";

s.style.animationDuration=(5+Math.random()*4)+"s";

document.body.appendChild(s);

setTimeout(()=>{

s.remove();

},8000);

}

setInterval(sparkle,800);
/* ==========================
   TYPEWRITER
========================== */

const endingTitle=document.querySelector(".ending-card h1");

if(endingTitle){

endingTitle.classList.add("typing");

const typingObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

endingTitle.classList.add("show");

}

});

},{threshold:.5});

typingObserver.observe(endingTitle);

}
/* ==========================
   MUSIC FADE IN
========================== */

if(music){

music.volume=0;

const startMusic=()=>{

music.play().catch(()=>{});

let volume=0;

const fade=setInterval(()=>{

volume+=0.05;

if(volume>=1){

volume=1;

clearInterval(fade);

}

music.volume=volume;

},200);

};

const start=document.querySelector("#openWebsite");

if(start){

start.addEventListener("click",startMusic);

}

}
/* ==========================
   SAKURA
========================== */

function createSakura(){

const sakura=document.createElement("div");

sakura.className="sakura";

sakura.innerHTML="🌸";

sakura.style.left=Math.random()*100+"vw";

sakura.style.fontSize=(18+Math.random()*18)+"px";

sakura.style.animationDuration=(6+Math.random()*4)+"s";

document.body.appendChild(sakura);

setTimeout(()=>{

sakura.remove();

},10000);

}

setInterval(createSakura,700);