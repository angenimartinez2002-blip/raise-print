let carrito = [];
function agregarCarrito(nombre,precio){
  carrito.push({nombre,precio});
  localStorage.setItem('carrito',JSON.stringify(carrito));
  alert(nombre+" agregado al carrito!");
}
function mostrarCarrito(){
  let lista=document.getElementById("listaCarrito");
  let total=0;
  lista.innerHTML="";
  carrito.forEach(p=>{
    let li=document.createElement("li");
    li.textContent=p.nombre+" - $"+p.precio;
    lista.appendChild(li);
    total+=p.precio;
  });
  document.getElementById("total").textContent="Total: $"+total;
}
function pagar(){
  alert("Pago simulado. Total: $"+carrito.reduce((sum,p)=>sum+p.precio,0));
  carrito=[];
  localStorage.removeItem('carrito');
  mostrarCarrito();
}

// Comentarios dinámicos
function agregarComentario(){
  let c=document.getElementById("nuevoComentario").value;
  if(c.trim()!==""){
    let div=document.createElement("div");
    div.textContent=c;
    document.getElementById("comentarios-clientes").appendChild(div);
    document.getElementById("nuevoComentario").value="";
  }
}

// Scroll suave
function scrollToSection(id){
  document.getElementById(id).scrollIntoView({behavior:'smooth'});
}

// Cargar carrito al abrir carrito.html
document.addEventListener('DOMContentLoaded',()=>{
  if(localStorage.getItem('carrito')){
    carrito=JSON.parse(localStorage.getItem('carrito'));
    if(document.getElementById('listaCarrito')){
      mostrarCarrito();
    }
  }
});s