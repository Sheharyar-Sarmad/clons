


const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

function navanimation(){
        let nav = document.getElementById("nav");
nav.addEventListener("mouseenter",function(){ 
    let bottom=document.querySelector(".bottom-div")
    gsap.to(".bottom-div h5",{
             opacity:1,
             delay:0.2,
             scale:1,
             stagger:{amount:0.3},
              y:0,
    });
});
nav.addEventListener("mouseleave",function(){
    let bottom=document.querySelector(".bottom-div")
    gsap.to(".bottom-div h5",{
             opacity:0,
             scale:0,
             y:100,
    });
});

let talkbtn=document.querySelector(".talk");

talkbtn.addEventListener("mouseenter",function(){
                 gsap.to(".talk",{
                    backgroundColor:'transparent',
                    color:'#0ba34e',
                    border:'1px solid #dadada'
                   
                 });

                   let pen=document.getElementById("pen");
                   gsap.to("pen",{   
                             display:none,
                   });

             let arrow=document.getElementById("arrow");
             gsap.to("#arrow",{
                 backgroundColor:'#0ba34e',
                 color:'white',
                 display:'flex',
             });
});
};

// let relem = document.querySelector("#right-elem1");
// let relemImg = document.querySelector("#right-elem1 img");

// relem.addEventListener("mouseenter", function() {
//   relemImg.style.opacity = 1;
//   console.log("relem is now working");
// });

function page2animations(){
    let rigthElem=document.querySelectorAll(".right-elem");
    rigthElem.forEach(function(elem){

         elem.addEventListener("mouseenter",function(){
              gsap.to(elem.childNodes[3],{
                    opacity:1,
                    scale:1,
              });
              });


            elem.addEventListener("mouseleave",function(){
                   gsap.to(elem.childNodes[3],{
                    opacity:0,
                    scale:0,
              });
                });



        elem.addEventListener("mousemove",function(dets){
                gsap.to(elem.childNodes[3],{

                    x:dets.x - elem.getBoundingClientRect().x-70,
                    y:dets.y - elem.getBoundingClientRect().y-175,
             });
        });       
    });


};
function page3VideoAnimation() {
    let page3Center = document.querySelector(".page3-center")
    let video = document.querySelector("#page3 video")

    page3Center.addEventListener("click", function () {
        video.play();
        gsap.to(video, {
            transform: "scaleX(1) scaleY(1)",
            opacity: 1,
            borderRadius: 0
        });
    });
    video.addEventListener("click", function () {
        video.pause()
        gsap.to(video, {
            transform: "scaleX(0.7) scaleY(0)",
            opacity: 0,
            borderRadius: "30px"
        });
    });
};


function automativeVideo(){
    let sections =document.querySelectorAll(".sec-right");
 sections.forEach(function(elem){
        elem.addEventListener("mouseenter",function(){
            elem.childNodes[3].style.opacity =1;
            elem.childNodes[3].play();
        });
    
   elem.addEventListener("mouseleave",function(){
            elem.childNodes[3].style.opacity =0;
            elem.childNodes[3].load();
        });

       
 });
};





automativeVideo();

page3VideoAnimation();

page2animations();

navanimation();


