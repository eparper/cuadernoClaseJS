export class Bicho {
  //propiedades privadas
  #id;
  #tamanio;
  #velocidad;
  #altura;
  #puntos;
  #vivo;

  #posX;

  #imagen;
  #intervalo;
  #juego;

  
  constructor(id, tamaño, velocidad, juego) {
    
    
    if (!this.validaEntero(id)) {
      throw new Exception("El id es incorrecto");
    }

    this.#id = id; 
    //-----------------------------------------
    if (!this.validaEntero(tamaño)) {
      throw new Exception("El tamaño es incorrecto");
    }
    
    if (tamaño < 20 || tamaño > 200) {
      this.#tamanio = 100;
    }
    else {
      this.#tamanio = tamaño;
    }
    
    

    //-----------------------------------------
    if (velocidad == "") {
      throw new Exception("La velocidad es incorrecta");
    } 

    velocidad = parseInt(velocidad);
    
    if (isNaN(velocidad)) {
      return false;
    } 
    if (parseInt(velocidad) <= 0 || parseInt(velocidad) > 50) {
      this.#velocidad = 5;
    }

    this.#velocidad = velocidad;

    //-----------------------------------------
    if (!(juego instanceof Juego))
      throw new Exception("La instancia de Juego es incorrecta");

    this.#juego = juego;

    //-----------------------------------------

    this.#puntos = Math.round(velocidad * 100 / tamaño);

    //-----------------------------------------

    this.#vivo = true;

    //-----------------------------------------

    //debe estar entre 899.2 y 569.6
    this.#altura = Math.floor(Math.random() * (899.2 - 569.6) + 569.6);

    //situamos al bicho fuera de la pantalla por la izquierda, a distinta distancia
    //para que no entren todos a la vez: (al tamaño en negativo, le restamos el id por una cantidad
    //de píxeles, que son la distancia entre bicho y bicho)
    this.#posX = -this.#tamanio - (this.#id * 150);
  }

  //getters y setters
  get Id() {
    return this.#id;
  }

  get Tamanio() {
    return this.#tamanio;
  }

  get Velocidad() {
    return this.#velocidad;
  }

  get Altura() {
    return this.#altura;
  }

  get Puntos() {
    return this.#puntos;
  }

  get Vivo() {
    return this.#vivo;
  }

  get PosX() {
    return this.#posX;
  }

  get Imagen() {
    return this.#imagen;
  }

  get Intervalo() {
    return this.#intervalo;
  }

  get Juego() {
    return this.#juego;
  }

  //setters
  set Id(newValue) {
    this.#id = newValue;
  }

  set Tamanio(newValue) {
    this.#tamanio = newValue;
  }

  set Velocidad(newValue) {
    this.#velocidad = newValue;
  }

  set Altura(newValue) {
    this.#altura = newValue;
  }

  set Puntos(newValue) {
    this.#puntos = newValue;
  }

  set Vivo(newValue) {
    this.#vivo = newValue;
  }

  set PosX(newValue) {
    this.#posX = newValue;
  }

  set Imagen(newValue) {
    this.#imagen = newValue;
  }

  set Intervalo(newValue) {
    this.#intervalo = newValue;
  }

  set Juego(newValue) {
    this.#juego = newValue;
  }


  //--------------------------------------

  validaEntero(id) {
    if (id == "") {
      return false;
    } 

    id = parseInt(id);
    
    if (isNaN(id)) {
      return false;
    } 
    if (parseInt(id) < 0)
      return false;

    return true;
  }

  //contenedor es el padre que contiene la imagen, en este caso zonaBichos es el contenedor
  mostrar(contenedor) {
    this.#imagen = document.createElement("img");
    this.#imagen.src = "src/m1t.png";
    this.#imagen.classList.add("bicho");
    
    this.#imagen.style.width = `${this.#tamanio}px`;
    this.#imagen.style.height = `${this.#tamanio}px`;
    this.#imagen.style.left = `${this.#posX}px`;      // <-- Aquí se coloca fuera por la izquierda
    this.#imagen.style.top = `${this.#altura}px`;

    this.#imagen.addEventListener("click", () => {
        this.morir();
    });

    contenedor.appendChild(this.#imagen);
    this.volar();
  }

  volar() {
    setInterval(function () {

      this.PosX += 10;

    }, 50);
  }

  
}

