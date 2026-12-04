//---
console.log(document.querySelectorAll(".botonOperacion").length)
//array con todos los botones de operaciones para poder quitarlos en el modo avanzado
//Se usa querySelectorAll para coger los elementos por la clase botonOperacion.
//con querySelectorAll no se cambian los índices al borrar elementos.
const nodos = Array.from(document.querySelectorAll(".botonOperacion")); 

const taResultado = document.getElementById("taResultado");

//radios
var arrayRadioSeleccionado = document.getElementsByName("versiones");

const operando = document.getElementById("operando");

//calculadora modo avanzada
//<input type="button" value="+" class="botonOperacion"></input>


let nodosBorradosBasica = [...nodos]; //esto hace una copia del array nodos
let nodosBorradosAvanzada = [];

let valorOperando1 = "";
let valorOperando2 = "";



document.getElementById("bLimpiar").addEventListener("click", limpiar);
nodos[5].addEventListener("click", igual); 

operando.addEventListener("input", function (e) {

    //aquí vemos que sean solo números y puntos decimal
    //var regExp = new RegExp("/^\d+(\.\d+)?$/",""); ///^\d+(\.\d+)?$/;
    
    let valor = e.target.value.replace(/[^0-9./]/g, ""); // Elimina cualquier carácter que NO sea 
                                                        // número o punto

    // Si hay más de un punto, conserva solo el primero
    const partes = valor.split("."); //separa el número por el punto decimal
    if (partes.length > 2) { //si las partes son dos o una está bien
        valor = partes[0] + "." + partes.slice(1).join(""); //slice devuelve una copia del array partes pero sin el primer
                                                            //elemento, porque es desde el índice 1 en adelante
                                                            //y join lo que hace es unir esas partes por ningún operador
    }

    e.target.value = valor; //esto es lo que realmente borra el segundo punto, porque sobreescribes el valor del textarea por el valor ya puesto bien


    //al principio no se va a poder pulsar ningún botón hasta que se escriba en el oninput este
    let modo = document.querySelector('input[name="versiones"]:checked'); // input con name versiones que esté checked

    //distinguimos entre versión básica y versión avanzada
    if (modo.id == "versionBasica") {
        activarListener(true);
    }
    else {
        activarListenerAvanzada(true);
    }

    
    
});



//-----------------------------------------------------------------------------------------

//-----------------------------------------------------------------------------------------

//recorremos inputs radios para borrar nodos según lo que pulsemos
for (let inputRadio of arrayRadioSeleccionado) {

    //sacamos el input que está seleccionado:
    inputRadio.addEventListener("change", function (e) {

        //console.log(e.target); //input radio seleccionado

        if (e.target.id == "versionBasica") {

            while (nodosBorradosAvanzada.length > 0) {
                let boton = nodosBorradosAvanzada.shift(); // Saca el primero y lo elimina del array
                boton.parentNode.removeChild(boton);     // Lo borra del DOM
            }

            //ponemos los botones de la versión básica:
            document.getElementById("tdOperacion1").appendChild(nodos[0]);
            
            //nodosBorradosBasica.push(nodosBorradosBasica[0]);
            document.getElementById("tdOperacion2").appendChild(nodos[1]);
            //nodosBorradosBasica.push(nodosBorradosBasica[1]);
            document.getElementById("tdOperacion3").appendChild(nodos[2]);
            //nodosBorradosBasica.push(nodosBorradosBasica[2]);
            document.getElementById("tdOperacion4").appendChild(nodos[3]);
            //nodosBorradosBasica.push(nodosBorradosBasica[3]);

            document.getElementById("tdOperacion5").appendChild(nodos[4]);
            //nodosBorradosBasica.push(nodosBorradosBasica[3]);
            document.getElementById("tdOperacion8").appendChild(nodos[5]);
            //nodosBorradosBasica.push(nodosBorradosBasica[5]);


            
        }
        if (e.target.id == "versionAvanzada") {

            
            //borramos los botones de la versión básica:
            
            while (nodosBorradosBasica.length > 0) {
                let boton = nodosBorradosBasica.shift(); // Saca el primero y lo elimina del array
                boton.parentNode.removeChild(boton);     // Lo borra del DOM
            }

            nodosBorradosBasica = [...nodos]; //esto hace una copia del array nodos para que luego en versionBasica podamos recorrerlo otra vez

            let nodoLog = createNode("input", "", "opLog", "", [{type: "button"}, {value: "log"}, {class: "botonOperacion"}]);
            document.getElementById("tdOperacion1").appendChild(nodoLog);
            nodosBorradosAvanzada.push(nodoLog);
            //nodoLog.onclick = () => operacionesAvanzada("Log()");

            let nodoAbs = createNode("input", "", "opAbs", "", [{type: "button"}, {value: "abs"}, {class: "botonOperacion"}]);
            document.getElementById("tdOperacion2").appendChild(nodoAbs);
            nodosBorradosAvanzada.push(nodoAbs);
            //nodoAbs.onclick = () => operacionesAvanzada("Abs()");

            let nodoCos = createNode("input", "", "opCos", "", [{type: "button"}, {value: "cos"}, {class: "botonOperacion"}]);
            document.getElementById("tdOperacion3").appendChild(nodoCos);
            nodosBorradosAvanzada.push(nodoCos);
            //nodoCos.onclick = () => operacionesAvanzada("Cos()");

            let nodoSen = createNode("input", "", "opSen", "", [{type: "button"}, {value: "sen"}, {class: "botonOperacion"}]);
            document.getElementById("tdOperacion4").appendChild(nodoSen);
            nodosBorradosAvanzada.push(nodoSen);
            //nodoSen.onclick = () => operacionesAvanzada("Sen()");

            let nodoArcocos = createNode("input", "", "opArcocos", "", [{type: "button"}, {value: "arcocos"}, {class: "botonOperacion"}]);
            document.getElementById("tdOperacion5").appendChild(nodoArcocos);
            nodosBorradosAvanzada.push(nodoArcocos);
            //nodoArcocos.onclick = () => operacionesAvanzada("Arcocos()");

            let nodoArcosen = createNode("input", "", "opArcosen", "", [{type: "button"}, {value: "arcosen"}, {class: "botonOperacion"}]);
            document.getElementById("tdOperacion6").appendChild(nodoArcosen);
            nodosBorradosAvanzada.push(nodoArcosen);
            //nodoArcosen.onclick = () => operacionesAvanzada("Arcosen()");

            let nodoIgual = createNode("input", "", "opIgual", "", [{type: "button"}, {value: "="}, {class: "botonOperacion"}]);
            document.getElementById("tdOperacion8").appendChild(nodoIgual);
            nodosBorradosAvanzada.push(nodoIgual);

            nodoIgual.onclick = igual;




            
        }

    });
}



/*************************************************************************** */

function operacionesAvanzada(signo) {

    valorOperando1 = operando.value;
    taResultado.value = valorOperando1 + " " + signo;
    operando.value = "";

    activarListenerAvanzada(false);
}

function activarListenerAvanzada(sw) {


    document.getElementById("opLog").onclick = sw ? () => operacionesAvanzada("Log()") : null;
    document.getElementById("opAbs").onclick = sw ? () => operacionesAvanzada("Abs()") : null;
    document.getElementById("opCos").onclick = sw ? () => operacionesAvanzada("Cos()") : null;
    document.getElementById("opSen").onclick = sw ? () => operacionesAvanzada("Sen()") : null;
    document.getElementById("opArcocos").onclick = sw ? () => operacionesAvanzada("Arcocos()") : null;
    document.getElementById("opArcosen").onclick = sw ? () => operacionesAvanzada("Arcosen()") : null;


    // if (sw) {

    //     document.getElementById("opLog").onclick = () => operacionesAvanzada("Log()");
    //     document.getElementById("opAbs").onclick = () => operacionesAvanzada("Abs()");
    //     document.getElementById("opCos").onclick = () => operacionesAvanzada("Cos()");
    //     document.getElementById("opSen").onclick = () => operacionesAvanzada("Sen()");
    //     document.getElementById("opArcocos").onclick = () => operacionesAvanzada("Arcocos()");
    //     document.getElementById("opArcosen").onclick = () => operacionesAvanzada("Arcosen()");
        
        
    // }
    // else {
    //     document.getElementById("opLog").onclick = "";
    //     document.getElementById("opAbs").onclick = "";
    //     document.getElementById("opCos").onclick = "";
    //     document.getElementById("opSen").onclick = "";
    //     document.getElementById("opArcocos").onclick = "";
    //     document.getElementById("opArcosen").onclick = "";
    //     //document.getElementById("opIgual").onclick = "";
    // }
    
}


function suma() {

    valorOperando1 = operando.value;
    taResultado.value = valorOperando1 + " +";
    operando.value = "";

    activarListener(false);
    
}

function resta() {

    valorOperando1 = operando.value;
    taResultado.value = valorOperando1 + " -";
    operando.value = "";

    activarListener(false);
}

function multiplicacion() {

    valorOperando1 = operando.value;
    taResultado.value = valorOperando1 + " x";
    operando.value = "";

    activarListener(false);
}

function division() {

    valorOperando1 = operando.value;
    taResultado.value = valorOperando1 + " /";
    operando.value = "";

    activarListener(false);
}

function raiz() {

    valorOperando1 = operando.value;
    taResultado.value = valorOperando1 + " √";
    operando.value = "";

    activarListener(false);
}

function igual() {

    let numero1 = parseFloat(valorOperando1);
    let numero2;

    valorOperando2 = operando.value;

    if (valorOperando2 == "") {
        numero2 = 0;
    }
    else {
        numero2 = parseFloat(valorOperando2);
    }

    operando.value = "";

    let operador = taResultado.value.substr(-1);

    
    

    switch (operador) {
        case "+": {
            taResultado.value += " " + valorOperando2 + " = " + (numero1 + numero2);
        } break;
        case "-": {
            taResultado.value += " " + valorOperando2 + " = " + (numero1 - numero2);
        } break;
        case "x": {
            taResultado.value += " " + valorOperando2 + " = " + (numero1 * numero2);
        } break;
        case "/": {
            taResultado.value += " " + valorOperando2 + " = " + (numero1 / numero2);
        } break;
        case "√": {
            taResultado.value += " = " + Math.sqrt(numero1);
        } break;
        //avanzada
        



        
    }

    let expresion = taResultado.value.split(" = ")[0];

    if (expresion.includes("Log()")) {
        taResultado.value = expresion + " = " + Math.log(numero1);
    }
    else if (expresion.includes("Abs()")) {
        taResultado.value = expresion + " = " + Math.abs(numero1);
    }
    else if (expresion.includes("Cos()")) {
        taResultado.value = expresion + " = " + Math.cos(numero1);
    }
    else if (expresion.includes("Sen()")) {
        taResultado.value = expresion + " = " + Math.sin(numero1);
    }
    else if (expresion.includes("Arcocos()")) {
        taResultado.value = expresion + " = " + Math.acos(numero1);
    }
    else if (expresion.includes("Arcosen()")) {
        taResultado.value = expresion + " = " + Math.asin(numero1);
    }

    let modo = document.querySelector('input[name="versiones"]:checked'); // input con name versiones que esté checked

    //distinguimos entre versión básica y versión avanzada
    if (modo.id == "versionBasica") {
        activarListener(false);
    }
    else {
        activarListenerAvanzada(false);
    }
    
}
function activarListener(sw) {

    if (sw) {
        nodos[0].addEventListener("click", suma); //este es el +
        //nodos[5].addEventListener("click", igual); 
        nodos[1].addEventListener("click", resta); 
        nodos[2].addEventListener("click", multiplicacion); 
        nodos[3].addEventListener("click", division);
        nodos[4].addEventListener("click", raiz);
    }
    else {
        nodos[0].removeEventListener("click", suma);
        //nodos[5].removeEventListener("click", igual);
        nodos[1].removeEventListener("click", resta);
        nodos[2].removeEventListener("click", multiplicacion);
        nodos[3].removeEventListener("click", division);
        nodos[4].removeEventListener("click", raiz);
    }
    
}


function limpiar() {

    taResultado.value = "";
    operando.value = "";

    valorOperando1 = "";
    valorOperando2 = "";

    //let modo = document.querySelector('input[name="versiones"]:checked'); // input con name versiones que esté checked

    //distinguimos entre versión básica y versión avanzada
    // if (modo.id == "versionBasica") {
    //     activarListener(true);
    // }
    // else {
    //     activarListenerAvanzada(true);
    // }
}


//---------------------------------------------
//                 FUNCIÓN CREARNODOS
//---------------------------------------------
/**
 * @param string tipo nombre del elemento
 * @param string Texto El texto que contienen las etiquetas
 * @param string id El id que tiene
 * @param string styles Estilos
 * @param array props Es un array de objetos
 * @return node o null si no se ha podido crear el nodo
 */
function createNode(tipo, texto, id, styles, props) { //controlar con arguments[] si solo se llaman dos parámetros

    let elemento = null;

    if ((tipo) && (typeof tipo === "string")) //si le paso undefined o null | 
        elemento = document.createElement(tipo);    
    else
        return null; //porque el throw error termina la aplicación
        //throw new Error("Debes indicar el tipo de nodo en un string");

    if (texto && (typeof texto === "string")) { //por ejemplo si es una imagen
        let elementoText = document.createTextNode(texto);
        elemento.appendChild(elementoText);
    }

    if (id && typeof id === "string") 
        elemento.id = id;

    if ((styles) && (typeof styles === "string"))
        elemento.style = styles;

    if (Array.isArray(props)) { //si props es un array

        //recorro el array primero
        for (let obj of props) { //for of para recorrer los objetos

            //recorremos cada objeto
            for (let propiedad in obj) { //for in para recorrer las propiedades
                elemento.setAttribute(propiedad, obj[propiedad]);
            }
        }
    }

    return elemento;

}
