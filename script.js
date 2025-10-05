let cart = [];
let itemInput = document.getElementById("itemInput");
let addItemButton = document.getElementById("addItemButton");
let removeItemButton = document.getElementById("removeItemButton");
let cartList = document.getElementById("cart");

addItemButton.addEventListener('click', function() {
    let item = itemInput.value;
    console.log ("item: " + item);  
    if (item === ''){
        alert("please enter an item");
        return;
    }
    cart.push(item);
    console.log ("added item passed to render " + item);      
    renderCart();
    itemInput.value="";
});

removeItemButton.addEventListener('click', function(){
    const removed = cart.pop();
    console.log ("removed item passed to render " + removed);      
    renderCart();
});

function renderCart() {
    cartList.innerHTML = "";
    for (let i=0; i<cart.length; i++ ){
        let listItem = document.createElement("li");
        listItem.innerText = cart[i];
        cartList.appendChild(listItem);
            console.log ("listItem in loop " + cartList.innerHTML);      
    }
}