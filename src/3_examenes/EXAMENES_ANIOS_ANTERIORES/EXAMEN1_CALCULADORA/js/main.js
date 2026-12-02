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

nodos[0].addEventListener("click", suma); //este es el +

taResultado.addEventListener("input", function (e) {

    //aquí vemos que sean solo números y puntos decimal
    //var regExp = new RegExp("/^\d+(\.\d+)?$/",""); ///^\d+(\.\d+)?$/;
    
    let valor = e.target.value.replace(/[^0-9.\n/]/g, ""); // Elimina cualquier carácter que NO sea 
                                                        // número o punto

    // Si hay más de un punto, conserva solo el primero
    const partes = valor.split("."); //separa el número por el punto decimal
    if (partes.length > 2) { //si las partes son dos o una está bien
        valor = partes[0] + "." + partes.slice(1).join(""); //slice devuelve una copia del array partes pero sin el primer
                                                            //elemento, porque es desde el índice 1 en adelante
                                                            //y join lo que hace es unir esas partes por ningún operador
    }

    
    

    e.target.value = valor; //esto es lo que realmente borra el segundo punto, porque sobreescribes el valor del textarea por el valor ya puesto bien


    
});

//-----------------------------------------------------------------------------------------
//ESTO ES PARA QUE NO PUEDA ESCRIBIR EN LA PRIMERA LÍNEA UNA VEZ PULSADO SUMA
// Función que pone el cursor al final
function cursorAlFinal() {
    const fin = taResultado.value.length;
    taResultado.setSelectionRange(fin, fin);
}

nodos[0].addEventListener("click", () => {
    taResultado.value += "\n";
    taResultado.focus();
    cursorAlFinal();          // <- esto es lo que faltaba
});

// Bloquea teclas que mueven el cursor hacia atrás
taResultado.addEventListener("keydown", (e) => {
    const bloqueadas = ["ArrowUp", "ArrowLeft", "Home", "PageUp"];
    if (bloqueadas.includes(e.key)) e.preventDefault();
});

// Al hacer clic, el cursor vuelve al final en vez de bloquear el ratón
taResultado.addEventListener("mouseup", cursorAlFinal);
taResultado.addEventListener("focus", cursorAlFinal);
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

            let nodoLog = createNode("input", "", "", "", [{type: "button"}, {value: "log"}, {class: "botonOperacion"}]);
            document.getElementById("tdOperacion1").appendChild(nodoLog);
            nodosBorradosAvanzada.push(nodoLog);

            let nodoAbs = createNode("input", "", "", "", [{type: "button"}, {value: "abs"}, {class: "botonOperacion"}]);
            document.getElementById("tdOperacion2").appendChild(nodoAbs);
            nodosBorradosAvanzada.push(nodoAbs);

            let nodoCos = createNode("input", "", "", "", [{type: "button"}, {value: "cos"}, {class: "botonOperacion"}]);
            document.getElementById("tdOperacion3").appendChild(nodoCos);
            nodosBorradosAvanzada.push(nodoCos);

            let nodoSen = createNode("input", "", "", "", [{type: "button"}, {value: "sen"}, {class: "botonOperacion"}]);
            document.getElementById("tdOperacion4").appendChild(nodoSen);
            nodosBorradosAvanzada.push(nodoSen);

            let nodoArcocos = createNode("input", "", "", "", [{type: "button"}, {value: "arcocos"}, {class: "botonOperacion"}]);
            document.getElementById("tdOperacion5").appendChild(nodoArcocos);
            nodosBorradosAvanzada.push(nodoArcocos);

            let nodoArcosen = createNode("input", "", "", "", [{type: "button"}, {value: "arcosen"}, {class: "botonOperacion"}]);
            document.getElementById("tdOperacion6").appendChild(nodoArcosen);
            nodosBorradosAvanzada.push(nodoArcosen);

            let nodoIgual = createNode("input", "", "", "", [{type: "button"}, {value: "="}, {class: "botonOperacion"}]);
            document.getElementById("tdOperacion8").appendChild(nodoIgual);
            nodosBorradosAvanzada.push(nodoIgual);
        }

    });
}



/*************************************************************************** */

function suma() {

    

    let ultimoDigito = taResultado.value.substr(-1, 1);

    if (ultimoDigito !== "+" && ultimoDigito !== "") { //si el último dígito no es un más y tampoco vacío, le concatenamos el más
        taResultado.value += "\n";
        operando.placeholder = "+";
    }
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
