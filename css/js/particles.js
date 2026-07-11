/*=========================================
    PARTICLES.JS
    Luxury Biomedical Portfolio
==========================================*/

const particleContainer = document.getElementById("particles");

const PARTICLE_COUNT = 80;

for (let i = 0; i < PARTICLE_COUNT; i++) {

    const particle = document.createElement("span");

    particle.classList.add("particle");

    const size = Math.random() * 6 + 2;

    particle.style.width = size + "px";
    particle.style.height = size + "px";

    particle.style.left = Math.random() * 100 + "vw";
    particle.style.top = Math.random() * 100 + "vh";

    particle.style.animationDuration =
        (10 + Math.random() * 20) + "s";

    particle.style.animationDelay =
        (Math.random() * 8) + "s";

    particle.style.opacity =
        Math.random() * .8 + .2;

    particleContainer.appendChild(particle);

}

// Mouse Interaction

document.addEventListener("mousemove", (e) => {

    const particles = document.querySelectorAll(".particle");

    particles.forEach((particle, index) => {

        const speed = (index % 6) + 1;

        const x =
            (window.innerWidth / 2 - e.clientX) /
            (120 + speed * 20);

        const y =
            (window.innerHeight / 2 - e.clientY) /
            (120 + speed * 20);

        particle.style.transform =
            `translate(${x}px,${y}px)`;

    });

});

// Floating Animation Reset

setInterval(() => {

    document.querySelectorAll(".particle").forEach(p => {

        p.style.left =
            Math.random() * 100 + "vw";

    });

},15000);