const menuBtn=document.getElementById("menuBtn");
const links=document.getElementById("links");

menuBtn.addEventListener("click",function(){
  links.classList.toggle("open");
});