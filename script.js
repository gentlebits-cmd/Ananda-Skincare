const menuBtn=document.getElementById("menuBtn");
const links=document.getElementById("links");

menuBtn.addEventListener("click",function(){
  links.classList.toggle("show");
});
//shopnow
const shopNow=document.getElementById("shopnow");
shopNow.addEventListener("click",function(){
shop.scrollIntoView({
  behavior:"smooth"
});
});
//filter
const cards=document.querySelectorAll(".card");
const filterBtns=document.querySelectorAll(".filter-btn");

filterBtns.forEach(function(btn){
btn.addEventListener("click",function(){
filterBtns.forEach(function(b){
b.classList.remove("active");
});
btn.classList.add("active");
const filter= btn.dataset.filter;
cards.forEach(function(card){
  if(filter === "all" || card.dataset.cat===filter){
    card.style.display="flex";
  }
  else{
    card.style.display="none";
  }
});
});

});

//tetimony cards
const container=document.querySelectorAll(".cards");
const prevBtn=document.getElementById("prev");
const nextBtn=document.getElementById("next");
let index=0;
function showCards(n){
  index=(n+container.length) % container.length;
  container.forEach(cards=>cards.classList.remove("active"));
  container[index].classList.add("active");
}
nextBtn.addEventListener("click",function(){
  index= index+1;
  showCards(index);

});
prevBtn.addEventListener("click",function(){
  index=index-1;
  showCards(index);
});
