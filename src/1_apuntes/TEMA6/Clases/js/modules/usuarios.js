export {saludar as sayHello, edad}; 



function saludar (nombre) {
    
    return iniciaSaludo() + " " + nombre;
}

var edad = 30;

function iniciaSaludo() {
    let dateNow = new Date();
    let result = "";

    if (dateNow.getHours() <= 12) {
        result = "Buenos días ";
    }
    else {
        result = "Buenas tardes ";
    }

    return result;
}


//no se pueden exportar por defecto ni variables ni constantes
var password = "cvkneorkdf048";

//NO PUEDEN HABER DOS DEFAULT!!!!!!!!!!

export default function muestraPassword() {
    return password;
}

// export default function muestraPassword3() {
//     return password;
// }



export class Usuario {
  //propiedades privadas
  #nombre = "anónimo";

  //LAS LLAVES EN LOS PARÁMETROS SON PARA NO INDICAR LUEGO EN LA LLAMADA AL CONSTRUCTOR
  constructor(nombre, apellidos, password = "1234") {
    if (nombre)
      //si existe nombre, se le pone el nombre que se le pasa al constructor
      this.#nombre = nombre;
    this.apellidos = apellidos || "SIN APELLIDOS"; //SI NO LE PASO NINGÚN VALOR VÁLIDO COMO APELLIDOS, SE PONE ESTA CADENA "SIN APELLIDOS"
    this.password = password;
  }

  get Nombre() {
    return this.#nombre;
  }

  set Nombre(newValue) {
    this.#nombre = newValue;
  }

  get Apellidos() {
    return this.apellidos;
  }

  set Apellidos(newValue) {
    this.apellidos = newValue;
  }

  static sortByName(arrayUsuarios) {

    let result; 

    if (arrayUsuarios.length > 1) {
        result = arrayUsuarios.sort((a, b) => a.Nombre.localeCompare(b.Nombre));
    }

    return result;
  }

  //este spread es para pasarle en la llamada cada usuario sin array
//   static sortByName(...arrayUsuarios) {

//     let result; 

//     if (arrayUsuarios.length > 1) {
//         result = arrayUsuarios.sort((a, b) => a.Nombre.localeCompare(b.Nombre));
//     }

//     return result;
//   }
}

export class Gamer extends Usuario {


    constructor (nombre, apellidos, password = "1234", juego = "GTA VI") {
        super(nombre, apellidos, password = "1234");

        this.juego = juego; 

    }

    set Juego(newGame) {
        this.juego = newGame;

    }

    get Juego() {
        return this.juego;
    }

    //este es redefinido/sobreescrito de la clase padre
    get Nombre() {
        let nombrePadre = super.Nombre; //se llama al get de la clase padre
        return nombrePadre + ". Juego favorito: " + this.juego;
    }
}