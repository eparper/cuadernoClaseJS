import muestraPassword, {sayHello, edad, Usuario as User, Usuario, Gamer} from "./modules/usuarios"; //muestraPassword es el por defecto

const info = document.getElementById("info");

//info.innerHTML = sayHello("Pepe") + " tienes " + edad + " años.";

//edad es una variable de solo lectura, cuando la importamos se convierte en constante
//podemos copiarla en otra variable y trabajar con la copia
//edad*=5;

//info.innerHTML += "<br>" + muestraPassword();

//si solo hacemos esto del botón y comentamos todo lo anterior, no se descarga usuarios.js en el navegador
//hasta que pulsamos el botón
// document.getElementById("btn1").addEventListener("click", async function () {
  
//   const modulo = await import("./modules/usuarios.js"); //hay que crear una constante
  
//   info.innerHTML = `Contraseña ${modulo.default()}`; //default() llama a la función exportada por defecto

//   console.log(window);

// });

//********************** */
var user1 = new User("Pepe", "Ordoñez");
var user2 = new User("Iron man", "Pérez");
var user3 = new User("Ana", "Jiménez"); //SI NO QUEREMOS PONER APELLIDOS SE PONE UNDEFINED
var user4 = new User("Capitán América", "Gutiérrez");
var user5 = new User("Hulk", "Del pozo");

// user1.nombre = "holamundo";
//aquí se hace el set de nombre
user1.Nombre = "Pepito"; //se pueden modificar las propiedades, o sea, que por defecto son públicas
user1.apellidos = "Grillo";

info.innerHTML = `Usuario ${user1.Nombre} ${user1.apellidos} ${user1.password} creado correctamente.`;
info.innerHTML += `<hr>Usuario ${user2.Nombre} ${user2.apellidos} ${user2.password} creado correctamente.`;
info.innerHTML += `<hr>Usuario ${user3.Nombre} ${user3.apellidos} ${user3.password} creado correctamente.`;

let arrayUsuarios = [user1, user2, user3, user4, user5];

let usuariosOrdenados = Usuario.sortByName(arrayUsuarios);

console.dir(usuariosOrdenados);

let gamer1 = new Gamer("Gabriel", "González", "aurun26", "Animal Crossing");

console.dir(gamer1.Nombre);

info.innerHTML = "Gamer 1: " + gamer1.Nombre;