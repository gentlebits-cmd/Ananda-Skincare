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
//cart
let count=0;
const cartCount=document.getElementById("cartCount");
const addButtons=document.querySelectorAll(".add-btn");
addButtons.forEach(function(button){
  button.addEventListener("click",function(){
    count=count+1;
    cartCount.textContent=count;
  });
});
const FREE_DELIVERY_OVER=5000;
const DELIVERY_FEE=250;
let cart=[];
const cartItems=document.getElementById("cartItems");
const cartSubtotal=document.getElementById("cartSubtotal");
const cartDelivery=document.getElementById("cartDelivery");
const deliveryHint=document.getElementById("deliveryHint");
const cartTotal=document.getElementById("cartTotal");
const cartPanel=document.getElementById("cartPanel");
const overlay=document.getElementById("overlay");

addButtons.forEach(function(button){
  button.addEventListener("click",function(){
    const clickedName=button.dataset.name;
    const clickedPrice= Number(button.dataset.price);
    const clickedImage=button.dataset.image;
    const found=cart.find(function(item){
      return item.name=== clickedName;
    });
    if(found){
      found.qty=found.qty+1;
    }
    else{
      cart.push({name:clickedName,price:clickedPrice,image:clickedImage,qty:1})
    }
    renderCart();
  });

});

function renderCart() {
  let html = "";
  let subtotal = 0;
  let count = 0;

  cart.forEach(function (item, index) {
    subtotal += item.price * item.qty;
    count += item.qty;

    html += `<div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <b>${item.name}</b>
        <div class="qty">
          <button class="cartbutton"data-action="minus" data-index="${index}">−</button>
          <span>${item.qty}</span>
          <button class="cartbutton" data-action="plus" data-index="${index}">+</button>
          <button class="indexremove" data-action="remove" data-index="${index}">x</button>
        </div>
      </div>
      <b class="price">Rs. ${item.price * item.qty}</b>
    </div>`;
  });

  
  const delivery = (subtotal === 0 || subtotal >= FREE_DELIVERY_OVER) ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;

  cartItems.innerHTML = html || "<p>Your cart is empty.</p>";
  cartSubtotal.textContent = subtotal;
  cartDelivery.textContent = delivery === 0 ? "Free" :  delivery;
  cartTotal.textContent = total;
  cartCount.textContent = count;
  checkoutBtn.disabled = count === 0;

  if (subtotal > 0 && delivery > 0) {
    deliveryHint.textContent = "Add Rs. " + ""+(FREE_DELIVERY_OVER - subtotal) + " more for free delivery";
  } else {
    deliveryHint.textContent = "";
  }
}


cartItems.addEventListener("click", function (e) {
  const button = e.target.closest("button");
  if (!button) return;

  const index = Number(button.dataset.index);
  const action = button.dataset.action;

  if (action === "plus") {
    cart[index].qty += 1;
  }
  if (action === "minus") {
    cart[index].qty -= 1;
    if (cart[index].qty === 0) {
      cart.splice(index, 1);
    }
  }
  if (action === "remove") {
    cart.splice(index, 1);
  }

  renderCart();
});


function openCart() {
  cartPanel.classList.add("open");
  overlay.classList.add("open");
}
function closeCart() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("open");
}

document.getElementById("cartlink").addEventListener("click", function (e) {
  e.preventDefault();
  openCart();
});
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

renderCart();
//form
const checkoutModal = document.getElementById("checkoutModal");
const checkoutForm = document.getElementById("checkoutForm");
const successMsg = document.getElementById("successMsg");
checkoutBtn.addEventListener("click", function () {
  closeCart();
  document.getElementById("formTotal").textContent = cartTotal.textContent;
  checkoutModal.classList.add("open");
});
document.getElementById("closeCheckout").addEventListener("click", function () {
  checkoutModal.classList.remove("open");
  openCart();
});
checkoutForm.addEventListener("submit", function (e) {
  e.preventDefault();
    checkoutForm.hidden = true;
     document.getElementById('checkoutTitle').hidden=true;
  successMsg.hidden = false;
  cart = [];
  renderCart();
});
document.getElementById("doneBtn").addEventListener("click", function () {
  checkoutModal.classList.remove("open");
    document.getElementById('checkoutTitle').hidden=false;
  checkoutForm.reset();
  checkoutForm.hidden = false;
  successMsg.hidden = true;
  
});