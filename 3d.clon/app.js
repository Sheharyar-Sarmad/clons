
const scroll = new LocomotiveScroll({
    el: document.querySelector('body'),
    smooth: true
});


function videoconanimation(){
    let videocon=document.querySelector(".video-container");

let playbtn=document.querySelector("#play");

videocon.addEventListener("mouseenter",function(){
            gsap.to(playbtn,{
                opacity:1,
                 scale:1
            })
});

videocon.addEventListener("mouseleave",function(){
            gsap.to(playbtn,{
                opacity:0,
                 scale:0
            })
});

videocon.addEventListener("mousemove",function(dets){
            gsap.to(playbtn,{
                left:dets.x-0,
                top:dets.y-0,
                //scale:0,//
            })
});
}

function loadingAnimation(){
    gsap.from(".page1 h1 ,.video-container",{
    y:100,
    opacity:-1,
    delay:0.5,
    duration:0.5,
    stagger:0.2,
})
}

document.body.addEventListener("mousemove",function
    (dets){
        gsap.to("#cursor",{
            left:dets.x,
            top:dets.y,
        })
});

let cursorbtn=document.querySelector("#cursor");
 

document.querySelector("#child1").addEventListener("mouseenter",function(){
            gsap.to("#cursor",{
                scale:1,
                transform: 'translate(-50%,-50%) scale(0)',
            });
});

let child1=document.getElementById("child1")
child1.addEventListener("mouseenter",function(){
     gsap.to("#cursor",{
                scale:1,
                transform: 'translate(-50%,-50%) scale(0)',
            });
});


// document.querySelectorAll(".child").foreach(function(elem){
// gsap.to("#cursor",{
//                 scale:1,
//                 transform: 'translate(-50%,-50%) scale(1)',
//             });
// });

// let a=document.querySelector(".child");
// a.foreach(function(elem){
//       gsap.to("#cursor",{
//                 scale:1,
//                 transform: 'translate(-50%,-50%) scale(0)',
//             });
// });



// document.querySelector("mousemove",function(dets){
//        gsap.to("#cursor",{
//               left:dets.x,
//               top:dets.y,
//        });
// });






loadingAnimation();
   
videoconanimation();