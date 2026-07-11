/* ==========================================
   SAMRAWIT BEZANI PORTFOLIO
   MAIN.JS
========================================== */

// ==========================================
// AOS
// ==========================================

AOS.init({
    duration: 1000,
    once: true,
    offset: 120
});

// ==========================================
// LOADER
// ==========================================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

    }, 1800);

});

// ==========================================
// CUSTOM CURSOR GLOW
// ==========================================

const cursor = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

});

// ==========================================
// HEADER EFFECT
// ==========================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background = "rgba(5,15,28,.85)";
        header.style.padding = "15px 45px";
        header.style.boxShadow = "0 10px 40px rgba(0,0,0,.4)";

    }

    else {

        header.style.background = "rgba(8,18,30,.45)";
        header.style.padding = "18px 45px";
        header.style.boxShadow = "none";

    }

});

// ==========================================
// HERO PARALLAX
// ==========================================

const hero = document.querySelector(".hero");
const profile = document.querySelector(".profile-card");

hero.addEventListener("mousemove", (e) => {

    const x = (window.innerWidth / 2 - e.pageX) / 35;
    const y = (window.innerHeight / 2 - e.pageY) / 35;

    profile.style.transform =
        `rotateY(${x}deg) rotateX(${-y}deg)`;

});

hero.addEventListener("mouseleave", () => {

    profile.style.transform =
        "rotateY(0deg) rotateX(0deg)";

});

// ==========================================
// BUTTON RIPPLE
// ==========================================

const buttons = document.querySelectorAll(".btn-primary,.btn-secondary");

buttons.forEach(button => {

    button.addEventListener("mousemove", function (e) {

        const x = e.pageX - this.offsetLeft;
        const y = e.pageY - this.offsetTop;

        this.style.setProperty("--x", x + "px");
        this.style.setProperty("--y", y + "px");

    });

});

// ==========================================
// STATS COUNTER
// ==========================================

const counters = document.querySelectorAll(".stats h2");

const speed = 80;

const counterAnimation = () => {

    counters.forEach(counter => {

        const target =
            parseInt(counter.innerText);

        let count = 0;

        const update = () => {

            const increment = target / speed;

            if (count < target) {

                count += increment;

                counter.innerText =
                    Math.ceil(count) + "+";

                requestAnimationFrame(update);

            }

            else {

                counter.innerText =
                    target + "+";

            }

        };

        update();

    });

};

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            counterAnimation();

        }

    });

});

const statsSection = document.querySelector(".stats");

if (statsSection) {
    observer.observe(statsSection);
}

// ==========================================
// SCROLL PROGRESS BAR
// ==========================================

const progress = document.createElement("div");

progress.style.position = "fixed";
progress.style.left = "0";
progress.style.top = "0";
progress.style.height = "4px";
progress.style.background = "#00D4FF";
progress.style.width = "0%";
progress.style.zIndex = "999999";

document.body.appendChild(progress);

window.addEventListener("scroll", () => {

    const totalHeight =
        document.body.scrollHeight -
        window.innerHeight;

    const progressHeight =
        (window.pageYOffset / totalHeight) * 100;

    progress.style.width =
        progressHeight + "%";

});

// ==========================================
// GALLERY ZOOM
// ==========================================

const gallery =
    document.querySelectorAll(".gallery-grid img");

gallery.forEach(img => {

    img.addEventListener("mouseenter", () => {

        img.style.filter =
            "brightness(110%)";

    });

    img.addEventListener("mouseleave", () => {

        img.style.filter =
            "brightness(100%)";

    });

});

// ==========================================
// FLOATING CARDS
// ==========================================

gsap.to(".card1", {

    y: -18,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"

});

gsap.to(".card2", {

    y: 20,
    duration: 2.8,
    repeat: -1,
    yoyo: true

});

gsap.to(".card3", {

    y: -15,
    duration: 3,
    repeat: -1,
    yoyo: true

});

// ==========================================
// HERO TEXT
// ==========================================

gsap.from(".hero h1", {

    y: 100,
    opacity: 0,
    duration: 1.2

});

gsap.from(".hero-text", {

    y: 50,
    opacity: 0,
    delay: .4,
    duration: 1

});

gsap.from(".hero-buttons", {

    opacity: 0,
    y: 50,
    delay: .7,
    duration: 1

});
/* ==========================================
   MAIN.JS PART 2
========================================== */

// ==========================================
// TYPING EFFECT
// ==========================================

const typingElement = document.querySelector(".typing");

const roles = [
    "Biomedical Engineer",
    "Sales Engineer",
    "Service Engineer",
    "Technical Manager"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingElement) return;

    const currentRole = roles[roleIndex];

    if (!deleting) {

        typingElement.textContent =
            currentRole.substring(0, charIndex++);

        if (charIndex > currentRole.length) {

            deleting = true;

            setTimeout(typeEffect, 1800);

            return;

        }

    } else {

        typingElement.textContent =
            currentRole.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            roleIndex++;

            if (roleIndex >= roles.length)
                roleIndex = 0;

        }

    }

    setTimeout(typeEffect, deleting ? 45 : 100);

}

typeEffect();


// ==========================================
// MAGNETIC BUTTONS
// ==========================================

document.querySelectorAll(".btn-primary,.btn-secondary")
.forEach(button=>{

    button.addEventListener("mousemove",e=>{

        const rect=button.getBoundingClientRect();

        const x=e.clientX-rect.left;
        const y=e.clientY-rect.top;

        const moveX=(x-rect.width/2)/7;
        const moveY=(y-rect.height/2)/7;

        button.style.transform=
        `translate(${moveX}px,${moveY}px)`;

    });

    button.addEventListener("mouseleave",()=>{

        button.style.transform="translate(0,0)";

    });

});


// ==========================================
// HERO IMAGE LIGHT EFFECT
// ==========================================

const profileCard=document.querySelector(".profile-card");

document.addEventListener("mousemove",e=>{

    if(!profileCard) return;

    const rect=profileCard.getBoundingClientRect();

    const x=e.clientX-rect.left;
    const y=e.clientY-rect.top;

    profileCard.style.background=
    `radial-gradient(circle at ${x}px ${y}px,
    rgba(255,255,255,.18),
    rgba(255,255,255,.05) 60%)`;

});


// ==========================================
// GLASS CARD TILT
// ==========================================

const cards=document.querySelectorAll(
".glass-box,.timeline-card,.contact-box"
);

cards.forEach(card=>{

    card.addEventListener("mousemove",e=>{

        const rect=card.getBoundingClientRect();

        const x=e.clientX-rect.left;
        const y=e.clientY-rect.top;

        const rotateX=-(y-rect.height/2)/18;

        const rotateY=(x-rect.width/2)/18;

        card.style.transform=
        `perspective(900px)
         rotateX(${rotateX}deg)
         rotateY(${rotateY}deg)
         translateY(-10px)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform=
        "perspective(900px) rotateX(0deg) rotateY(0deg)";

    });

});


// ==========================================
// NAV ACTIVE LINKS
// ==========================================

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const top=section.offsetTop-200;

        if(window.scrollY>=top){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")=="#"+current){

            link.classList.add("active");

        }

    });

});


// ==========================================
// HERO PARALLAX TEXT
// ==========================================

window.addEventListener("mousemove",e=>{

    const heroTitle=document.querySelector(".hero h1");

    if(!heroTitle) return;

    const moveX=(window.innerWidth/2-e.clientX)/70;
    const moveY=(window.innerHeight/2-e.clientY)/70;

    heroTitle.style.transform=
    `translate(${moveX}px,${moveY}px)`;

});


// ==========================================
// IMAGE FADE-IN
// ==========================================

const images=document.querySelectorAll("img");

const imageObserver=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";
            entry.target.style.transform="translateY(0)";
        }

    });

});

images.forEach(img=>{

    img.style.opacity="0";
    img.style.transform="translateY(40px)";
    img.style.transition="1s";

    imageObserver.observe(img);

});


// ==========================================
// FLOATING BACKGROUND CIRCLES
// ==========================================

for(let i=0;i<20;i++){

    const circle=document.createElement("span");

    circle.className="floating-circle";

    circle.style.left=Math.random()*100+"vw";

    circle.style.animationDuration=
    (10+Math.random()*10)+"s";

    circle.style.animationDelay=
    Math.random()*5+"s";

    document.body.appendChild(circle);

}


// ==========================================
// HERO SCROLL ANIMATION
// ==========================================

window.addEventListener("scroll",()=>{

    const hero=document.querySelector(".hero");

    if(!hero) return;

    hero.style.transform=
    `translateY(${window.scrollY*.15}px)`;

});


// ==========================================
// END OF PART 2
// ==========================================