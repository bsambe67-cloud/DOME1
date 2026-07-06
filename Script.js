const plusButtons = document.querySelectorAll(".plus");

const minusButtons = document.querySelectorAll(".minus");

const deleteButtons = document.querySelectorAll(".delete");

const hearts = document.querySelectorAll(".heart");

function updateTotal(){

let total = 0;

const items = document.querySelectorAll(".item");

items.forEach(item=>{

const price = Number(item.querySelector(".price").dataset.price);

const quantity = Number(item.querySelector(".quantity").textContent);

total += price * quantity;

});

document.getElementById("total").textContent = total;

}

plusButtons.forEach(button=>{

button.addEventListener("click",()=>{

const quantity = button.previousElementSibling;

quantity.textContent++;

updateTotal();

});

});

minusButtons.forEach(button=>{

button.addEventListener("click",()=>{

const quantity = button.nextElementSibling;

if(quantity.textContent>0){

quantity.textContent--;

}

updateTotal();

});

});

deleteButtons.forEach(button=>{

button.addEventListener("click",()=>{

button.closest(".item").remove();

updateTotal();

});

});

hearts.forEach(heart=>{

heart.addEventListener("click",()=>{

heart.classList.toggle("active");

});

});

updateTotal();