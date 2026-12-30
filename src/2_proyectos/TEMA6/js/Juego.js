import { Bicho } from "./Bicho.js";

const NIVELES = [
  { cantidad: 3,  tamMin: 90, tamMax: 120, velMin: 3, velMax: 5 },
  { cantidad: 5,  tamMin: 75, tamMax: 105, velMin: 4, velMax: 7 },
  { cantidad: 7,  tamMin: 60, tamMax: 90,  velMin: 6, velMax: 9 },
  { cantidad: 9,  tamMin: 45, tamMax: 75,  velMin: 7, velMax: 11 },
  { cantidad: 12, tamMin: 30, tamMax: 60,  velMin: 9, velMax: 14 },
];

export class Juego {

    //propiedades privadas
    #bichos = [];
    #puntos = 0;
    #nivel = 0;
    #estado = "menu";
    #zona = document.getElementById("zonaBichos");
    #lPuntos = document.getElementById("marcador");
    #lNivel = document.getElementById("nivel");
    #lVivos = document.getElementById("vivos");
    #lMensaje = document.getElementById("mensaje");
    #botones = document.querySelectorAll(".nivel");


    get Estado() {
        return this.#estado;
    }

    get Puntos() {
        return this.#puntos;
    }

    set Puntos(valor) {
        this.#puntos = valor;
        this.#lPuntos.textContent = valor;
    }

    set Mensaje(texto) {
        this.#lMensaje.textContent = texto;
    }

    iniciar() {
        for (const boton of this.#botones) {
            boton.addEventListener("click", () => {
                this.seleccionarNivel(Number(boton.dataset.nivel));
            });
            
        }

        this.Mensaje = "SELECCIONA UN NIVEL";
    }

    seleccionarNivel(n) {

        //si se supera el nivel, se conservan los puntos 
        if (this.#estado !== "ganado") {
            this.Puntos = 0;
        }

        this.limpiar();
        this.#estado = "jugando";
        this.#nivel = n;
        this.#lNivel.textContent = n;
        this.Mensaje = "¡A POR ELLOS!";

        //quita el resaltado a todos y se lo pone al elegido
        for (const boton of this.#botones) {
            boton.classList.remove("activo");
            if (Number(boton.dataset.nivel) === n) {
                boton.classList.add("activo");
            }
        }

        const config = NIVELES[n - 1]; //n-1 porque en NIVELES es también con el 0

        //config es el nivel
        for (let i = 0; i < config.cantidad; i++) {
            const tam = azar(config.tamMin, config.tamMax);
            const vel = azar(config.velMin, config.velMax);

            const bicho = new Bicho(i, tam, vel, this);

            this.#bichos.push(bicho);

            bicho.mostrar(this.#zona);
        }

        this.#lVivos.textContent = this.contarVivos();

    }

    contarVivos() {
        let vivos = 0;

        for (const bicho of this.#bichos) {
            if (bicho.Vivo) { // si vivo es true
                vivos++;
            }
        }

        return vivos;
    }

    bichoMuerto(bicho) {
        this.Puntos += bicho.Puntos;
        const vivos = this.contarVivos();
        this.#lVivos.textContent = vivos;

        if (vivos == 0) {
            this.#estado = "ganado";
            new Audio("src/win.wav").play();

            if (this.#nivel == NIVELES.length) {
                this.Mensaje = "¡HAS GANADO EL JUEGO!";

            }
            else {
                this.Mensaje = "¡NIVEL " + this.#nivel + " SUPERADO!";
            }
        }

    }

    bichoEscapado() {

        //comprobamos que el estado sea jugando
        if (this.#estado !== "jugando") {
            return;
        }

        this.#estado = "perdido";
        this.Mensaje = "HAS PERDIDO - Puntos: " + this.Puntos;
        new Audio("src/game-over-arcade.wav").play();
        this.limpiar();
    }


    limpiar() {
        for (const bicho of this.#bichos) {
            bicho.eliminar();
        }
        this.#bichos = [];
    }


}

/**devuelve un número entero al azar entre min y max, ambos incluidos*/
function azar(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}