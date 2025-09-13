// metodos de array
// el carrito es un array de objetos
const carrito =[
{nombre:"laptop", precio: 5000, marca: "lenovo"},
{nombre:"deskyop", precio: 7000, marca: "HP"},
{nombre:"todo en uno", precio: 15000, marca: "Samsung"},
{nombre:"smarfwatch", precio: 5000, marca: "Redmi"},
{nombre:"tablet", precio: 5000, marca: "lenovo"},
{nombre:"tablet", precio: 5000, marca: "lenovo"},

]


for (let i = 0; i < 10; i++){
    console.log(`imprimiendo la variable ${i}`)

}

carrito.forEach((producto) => {
    console.log(`lista de productos ${JSON.stringify(producto)}`); // el metedo stringy convierte a json 
    // json significa objeto de notacion javascrit
    //un json es un formato de trasferencia de datos

})

const resultado = carrito.filter(producto=>producto.precio >5000)
console-log(resultado);

const result = carrito.map(()=>{
    producto-precio -(producto.precio * 0.10);

});
console.log(result);

const total = carrito.reduce((total,producto) => {
    return total = total + producto.precio,0;
});
 console.log(total);

 const personas = [
 {nombre: "luisa", edad :18},
 {nombre: "cristiano", edad :18},
 {nombre: "luis", edad :18},
 {nombre: "sara", edad :18},
 
 ]

 const mayores = personas.every((personas) => personas.edad ==18);
 console.log(mayores);

 const index = personas.findIndex((persona)=> personas.nombre =="cristiano");
 console.log(index);

 // los callbacks
 // es una funcion que  recibe como parametro otras funcion


 const getNombre = ()=>{
    const nombre = prompt("ingresar tu nombre: ");
 }

 const estudiantes = [" mateo", "Dilan","evenlin"];

  const nombre = prompt("ingresa tu nombre: ")
 const agregarAlumno = (luisa, saludo)=>{
    estudiantes.push(nombre)
    saludo(nombre);


 }
 

 const saludo = (nombre)=>{
    console.log(`Bienvenido ${nombre} a la clase de javascript`);

 }
 
 //temporizadores en javascript, tembien son funciones asenticronas
 //setTimeout ejecuta un codigo cuando cuando se acaba un tiempo

 setTimeout( ( )=>{
    console.log(`me ejecuto despues de terminado tiempo`);
 

 },2000)
 setInterval( ()=>{
    console.log(`me ejecuto cada cierto tiempo`);

 })

 crearInterval(intervalo);

 //promesas
 //las promesas son funciones asincronas
 //codigos de estados
 //100 informativos
 //200 satictorios
 //300 radio

 const paises = ["colombia", "españa","usa","mexico"];

 const promesa = (()=>{
    return new Promise((resolve,reject)=>{
        const encontrado = paises.find(pais=> pais=== "Colombia");
        setTimeout( ()=>{
            if(encontrado){
                resolve(`se encontro el pais ${encontrado}`)

            }else{
                reject("no se pudo encontra el pais");
            }
        },5000)
    })
 })



promesa().then(result=>console.log(result))
    .catch(error=>console.error(error));









