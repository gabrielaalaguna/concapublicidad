let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCart(){
    const list = document.getElementById("list");
    const totalEl = document.getElementById("total");
    const count = document.getElementById("count");

    if(!list) return;

    list.innerHTML="";
    let total=0;

    cart.forEach((p,index)=>{
        let li=document.createElement("li");
        li.innerHTML = `
            ${p.name} - $${p.price}
            <button onclick="removeItem(${index})">❌</button>
        `;
        list.appendChild(li);
        total+=p.price;
    });

    totalEl.textContent=total;
    count.textContent=cart.length;

    localStorage.setItem("cart",JSON.stringify(cart));
}

function addCart(name,price){
    cart.push({name,price});
    updateCart();
}

function removeItem(index){
    cart.splice(index,1);
    updateCart();
}

function toggleCart(){
    document.getElementById("cartPanel").classList.toggle("active");
}

function sendOrder(){
    if(cart.length===0){
        alert("Carrito vacío");
        return;
    }

    let folio="CONCA-"+Date.now().toString().slice(-5);

    document.getElementById("folio").innerHTML="Folio: "+folio;

    let items=cart.map(p=>p.name+" $"+p.price).join("%0A");
    let total=cart.reduce((a,b)=>a+b.price,0);

    window.location.href="lagunamandujanoerikadaniela@gmail.com?subject=Pedido&body=Folio:"+folio+"%0A"+items+"%0ATotal:$"+total;

    cart=[];
    localStorage.clear();
    updateCart();
}

window.onload=updateCart;