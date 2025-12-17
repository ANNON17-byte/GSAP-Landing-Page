gsap.from(".logo ,h4 , #but",
    {
        y : -30,
        opacity : 0,
        duration :0.1,
        stagger : 0.1,
        delay : 0.5
    }
)
gsap.from(".center1 h1 , .center1 p, .center1 button", 
    {
        x : -30,
        opacity :0,
        duration : 0.3,
        delay : 2,
        stagger : 0.3
    }
)
gsap.from(".center2",
    {
        x: 1000,
         opacity :0,
        duration : 0.7,
        delay : 3,
        stagger : 0.3
    }
)