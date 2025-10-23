nav.addEventListner("mouseenter",function(){
    let tl = gsap.timeline()

    tl.to("#nav-bottom",{
        height:"21vh"
    })
    tl.to(".nav-part2 h5",{
        display:"block"
    })
    tl.from(".nav-part2 h5 span",{
        y:25,
        stagger:{
            amount:0.2
        }
    })
})

nav.addEventListner("mouseenter",function(){
    let tl = gsap.timeline()
     tl.to(".nav-part2 h5 span",{
        y:25,
        stagger:{
            amount:0.2
        }
    })
    tl.to(".nav-part2 h5",{
        display:"none",
        duration:0.1
    })
    tl.to(".nav-bottom",{
        height:0,
        duration:0.2
    })
})
