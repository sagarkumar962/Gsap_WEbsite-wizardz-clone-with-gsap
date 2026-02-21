
function pag1(){
    var tl = gsap.timeline();




tl.from("nav h3,nav button,nav h1",{
    y:-30,
    opacity:0,
    delay:1,
    duration:0.5,
    stagger:0.10
})

tl.from(" .center1  h1",{
    x:-300,
    opacity:0,
    duration:0.5
})

tl.from(" .center1  p",{
    x:-200,
    opacity:0,
    duration:0.4
})
tl.from(" .center1  button",{
    opacity:0,
    duration:0.4
})

tl.from(" .center2  img",{
    opacity:0,
    duration:0.4
},"-=0.5")

tl.from(" .center1b  img",{
    y:200,
    opacity:0,
    duration:0.4,
    stagger:0.15
})
}
function page2(){
    var tl2= gsap.timeline({
    scrollTrigger:{
        trigger:".section2",
        scroller:"body",
        markers:true,
        start:"top 70%",
        scrub:2,
        end:"top 0"

    }
});

tl2.from(".services",{
    // x:-100,
    opacity:0,
    duration:0.5,
    
})

tl2.from(".elem.line1.left",{
    x:-300,
    opacity:0,
    duration:1
},"anim")

tl2.from(".elem.line1.right",{
    x:300,
    opacity:0,
    duration:1
},"anim")


tl2.from(".elem.line2.left",{
    x:-300,
    opacity:0,
    duration:1
},"anime")

tl2.from(".elem.line2.right",{
    x:300,
    opacity:0,
    duration:1
},"anime")
}

pag1();
page2();