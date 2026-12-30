import { Juego } from "./Juego.js";

export class Bicho {
  //propiedades privadas
  #id;
  #tamanio;
  #velocidad;
  #altura;
  #puntos;
  #vivo = true;

  #posX;

  #imagen;
  #intervalo;
  #juego;

  
  constructor(id, tamaño, velocidad, juego) {
    
    
    if (!this.validaEntero(id)) {
      throw new Error("El id es incorrecto");
    }

    this.#id = id; 
    //-----------------------------------------
    if (!this.validaEntero(tamaño)) {
      throw new Error("El tamaño es incorrecto");
    }
    
    if (tamaño < 20 || tamaño > 200) {
      this.#tamanio = 100;
    }
    else {
      this.#tamanio = tamaño;
    }
    
    

    //-----------------------------------------
    if (velocidad == "") {
      throw new Error("La velocidad es incorrecta");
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
      throw new Error("La instancia de Juego es incorrecta");

    this.#juego = juego;

    //-----------------------------------------

    this.#puntos = Math.round(this.#velocidad * 100 / this.#tamanio);

    //-----------------------------------------

    this.#vivo = true;

    //-----------------------------------------

    const zona = document.getElementById("zonaBichos");
    this.#altura = Math.floor(Math.random() * (zona.clientHeight - this.#tamanio));

    //situamos al bicho fuera de la pantalla por la izquierda, a distinta distancia
    //para que no entren todos a la vez: (al tamaño en negativo, le restamos el id por una cantidad
    //de píxeles, que son la distancia entre bicho y bicho)
    this.#posX = -this.#tamanio - (this.#id * 150);
  }

  //getters y setters
  get Puntos() {
    return this.#puntos;
  }

  get Vivo() {
    return this.#vivo;
  }


  //--------------------------------------
  //comprueba que el número sea entero y sea 0 o positivo
  validaEntero(valor) {
    return Number.isInteger(valor) && valor >= 0;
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

    this.detener();
    let fotograma = 1;

    //para avanzar:
    this.#intervalo = setInterval(() => {

      this.#posX += this.#velocidad;
      this.#imagen.style.left = `${this.#posX}px`;


      //alternar imágenes:
      if (fotograma == 1) {
        fotograma = 2;
      }
      else {
        fotograma = 1;
      }

      //la ruta
      this.#imagen.src = `src/m${fotograma}t.png`;

      //si ha salido entero por la derecha:
      if (this.#posX > this.#imagen.parentElement.clientWidth) {
        this.detener();
        this.#juego.bichoEscapado(this);
      }


    }, 50);
  }

  


  detener() {
    clearInterval(this.#intervalo);
  }


  morir() {
    //si el bicho NO sigue vivo o la partida NO está en juego:
    if (!this.#vivo || this.#juego.Estado !== "jugando")
      return; //sale de la función


    this.#vivo = false; //lo matamos
    this.detener();

    //explosión:
    this.#imagen.src = "src/explosion01.png";
    new Audio("src/explosion01.wav").play();

    this.#juego.bichoMuerto(this);
    setTimeout(() => this.eliminar(), 300);

  }

  eliminar() {
    this.detener();
    this.#imagen.remove(); //quita la imagen del DOM
  }

}