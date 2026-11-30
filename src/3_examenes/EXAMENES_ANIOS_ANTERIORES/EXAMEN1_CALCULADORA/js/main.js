//---
//array con todos los botones de operaciones para poder quitarlos en el modo avanzado
//Se usa querySelectorAll para coger los elementos por la clase botonOperacion.
//con querySelectorAll no se cambian los índices al borrar elementos.
const listaBotonesOperaciones = document.querySelectorAll(".botonOperacion"); 

//radios
var arrayRadioSeleccionado = document.getElementsByName("versiones");

//calculadora modo avanzada
//<input type="button" value="+" class="botonOperacion"></input>

let nodosBorrados = [];

//recorremos inputs radios para borrar nodos según lo que pulsemos
for (let inputRadio of arrayRadioSeleccionado) {

    //sacamos el input que está seleccionado:
    inputRadio.addEventListener("change", function (e) {

        //console.log(e.target); //input radio seleccionado

        if (e.target.id == "versionBasica") {

            for (let boton of nodosBorrados) {
                
                //borramos botones antes de ponerlos 
                boton.parentNode.removeChild(boton);

            }

            //ponemos los botones de la versión básica:

            document.getElementById("tdOperacion1").appendChild(nodosBorrados[0]);
            document.getElementById("tdOperacion2").appendChild(nodosBorrados[1]);
            document.getElementById("tdOperacion3").appendChild(nodosBorrados[2]);
            document.getElementById("tdOperacion4").appendChild(nodosBorrados[3]);

            document.getElementById("tdOperacion5").appendChild(nodosBorrados[4]);
            document.getElementById("tdOperacion8").appendChild(nodosBorrados[5]);


            
        }
        if (e.target.id == "versionAvanzada") {
            //borramos los botones de la versión básica:
            for (let boton of listaBotonesOperaciones) {
                //console.log(boton.parentNode);
                //añadimos al array nodoBorrados cada nodo borrado
                nodosBorrados.push(boton.parentNode.removeChild(boton));

                
            }

            let nodoLog = createNode("input", "", "", "", [{type: "button"}, {value: "log"}, {class: "botonOperacion"}]);
            document.getElementById("tdOperacion1").appendChild(nodoLog);

            let nodoAbs = createNode("input", "", "", "", [{type: "button"}, {value: "abs"}, {class: "botonOperacion"}]);
            document.getElementById("tdOperacion2").appendChild(nodoAbs);

            let nodoCos = createNode("input", "", "", "", [{type: "button"}, {value: "cos"}, {class: "botonOperacion"}]);
            document.getElementById("tdOperacion3").appendChild(nodoCos);

            let nodoSen = createNode("input", "", "", "", [{type: "button"}, {value: "sen"}, {class: "botonOperacion"}]);
            document.getElementById("tdOperacion4").appendChild(nodoSen);

            let nodoArcocos = createNode("input", "", "", "", [{type: "button"}, {value: "arcocos"}, {class: "botonOperacion"}]);
            document.getElementById("tdOperacion5").appendChild(nodoArcocos);

            let nodoArcosen = createNode("input", "", "", "", [{type: "button"}, {value: "arcosen"}, {class: "botonOperacion"}]);
            document.getElementById("tdOperacion8").appendChild(nodoArcosen);
        }

    });
}



/*************************************************************************** */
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
