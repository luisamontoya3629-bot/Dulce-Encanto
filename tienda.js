let carrito = [];
// Función para actualizar la visualización del carrito
function actualizarCarrito() {
  const contenedor = document.getElementById('carrito-contenedor');
  const totalSpan = document.getElementById('carrito-total');
  contenedor.innerHTML = '';
  if (carrito.length === 0) {
    contenedor.innerHTML = '<p>El carrito está vacío.</p>';
    totalSpan.textContent = '0';
    return;
  }
  carrito.forEach(producto => {
    const div = document.createElement('div');
    div.classList.add('d-flex', 'justify-content-between', 'align-items-center', 'mb-2', 'border', 'p-2', 'rounded');
    div.innerHTML = `
      <div>
        <strong>${producto.nombre}</strong> <br>
        Precio: $${producto.precio} x 
        <input type="number" min="1" value="${producto.cantidad}" style="width: 60px;" data-id="${producto.id}" class="cantidad-input">
      </div>
      <div>
        <span>$${producto.precio * producto.cantidad}</span>
        <button class="btn btn-danger btn-sm ms-3 eliminar-btn" data-id="${producto.id}">Eliminar</button>
      </div>
    `;
    contenedor.appendChild(div);
  });
  const total = carrito.reduce((acc, prod) => acc + prod.precio * prod.cantidad, 0);

  totalSpan.textContent = total;

}


//el fetch 
//es tambien una promesa
//es una api nativa de javascript para consumir apis


const url = 'https://jsonplaceholder.typicode.com/posts';

const getData = ()=>{
   fetch(url)
   .then(Response=>Response.json())
   .then(result=>console.log(result))
   
   .catch(error=>console.error(error))

}

getData();

// las funciones asincronas que hemos visto son:
//las promesas emtre este el fetch
//los temporizadores como el settimeout, setinterval y ahora vamos a ver la asinc-await
//async significa asincrono y lleva siempre el await que significa esperar
async function getData(params) {
    const Response = await fetch(url);
    const result = Response.json();
    console.log(result);

    
}

(async ()=>{
    try{
        const Response = await fetch('https://jsonplaceholder.typicode.com/posts');
      
        }
        const result = await Response.json();
        console.log(result);
    } catch (error){
        new error("no se puedo hacer la peticion"+ error);
    }

})();






