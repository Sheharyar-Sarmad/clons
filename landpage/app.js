



Shery.imageMasker(".back" /* Element to target.*/, {
  //Parameters are optional.
  mouseFollower: true,
  text: "SEE MORE",
  ease: "cubic-bezier(0.23, 1, 0.320, 1)",
  duration: 1,
});



Shery.imageEffect(".back",{ style:5,config:{"a":{"value":2,"range":[0,30]},
  "b":{"value":-0.95,"range":[-1,1]},"zindex":{"value":-9996999,"range":[-9999999,9999999]},"aspect":{"value":1.9816216216216216},"ignoreShapeAspect":{"value":true},"shapePosition":{"value":{"x":0,"y":0}},"shapeScale":{"value":{"x":14,"y":100}},"shapeEdgeSoftness":{"value":0,"range":[0,0.5]},"shapeRadius":{"value":0,"range":[0,2]},"currentScroll":{"value":0},"scrollLerp":{"value":0.07},"gooey":{"value":true},"infiniteGooey":{"value":true},"growSize":{"value":15,"range":[1,15]},"durationOut":{"value":1,"range":[0.1,5]},"durationIn":{"value":1,"range":[0.1,5]},"displaceAmount":{"value":0.5},"masker":{"value":false},"maskVal":{"value":1,"range":[1,5]},"scrollType":{"value":0},"geoVertex":{"range":[1,64],"value":1},"noEffectGooey":{"value":false},"onMouse":{"value":1},"noise_speed":{"value":0.5,"range":[0,10]},"metaball":{"value":0.05,"range":[0,2],"_gsap":{"id":3}},"discard_threshold":{"value":0.47,"range":[0,1]},"antialias_threshold":{"value":0,"range":[0,0.1]},"noise_height":{"value":0.5,"range":[0,2]},"noise_scale":{"value":31.3,"range":[0,100]}},  
  gooey:true});




// let h1s =document.querySelectorAll(".elem h1");
// let index=0;
// document.querySelector(".main").addEventListener("click",function(){
//    gsap.to(h1s[index],{
//         top:'-=100%',
//         ease:Expo.easeInOut,
//         duration:1,
//         onComplete:function(){
//             gsap.set(this.target[0], {top:"100%"})
//         }
//    });
   
//    index++;
//       gsap.to(h1s[index],{
//         top:'-=100%',
//         ease:Expo.easeInOut,
//         duration:1,
//    })  ;
   
// });