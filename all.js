const blueBox = document.querySelector('.blueBox');
const redBox = document.querySelector('.redBox');

const timeline = gsap.timeline();
timeline.to(blueBox,
    {
        x: 500,
        duration: 1.5,
        backgroundColor: 'red',
        ease: 'circ.out',

    });
timeline.to(redBox,
    {
        x: 500,
        duration: 1.2,
        backgroundColor: 'green',
        ease: 'circ.out',

    });