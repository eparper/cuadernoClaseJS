export class Bicho {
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