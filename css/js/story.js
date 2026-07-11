/*===========================================
        STORY.JS
===========================================*/

gsap.registerPlugin(ScrollTrigger);

//-------------------------------------
// Hero Timeline
//-------------------------------------

const heroTimeline = gsap.timeline();

heroTimeline

.from(".small-title",{

    y:80,
    opacity:0,
    duration:1

})

.from(".hero h1",{

    y:120,
    opacity:0,
    duration:1

},"-=0.5")

.from(".typing",{

    opacity:0,
    y:50

},"-=0.6")

.from(".hero-text",{

    opacity:0,
    y:50

},"-=0.7")

.from(".hero-buttons",{

    opacity:0,
    y:60

},"-=0.6")

.from(".stats",{

    opacity:0,
    y:80

},"-=0.6");