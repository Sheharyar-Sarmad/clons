




const navtoggle =document.querySelector('.navtoggle')
const navmenu =document.querySelector('.nav-menu')


navtoggle.addEventListener('click' , () =>{
    navtoggle.classList.toggle('active');
    navmenu.classList.toggle('active');
})