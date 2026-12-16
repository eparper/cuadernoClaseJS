import { usuarios, videojuegos } from "./data.js";

let bRegistrarse = document.getElementById("btn-toggle-auth");

//REGISTRO FORM
let nombreRegistro = document.getElementsByName("reg-user")[0];
let emailRegistro = document.getElementsByName("reg-email")[0];
let contraseniaRegistro = document.getElementsByName("reg-password")[0];
let botonRegistro = document.getElementsByClassName("btn btn-primary btn-block")[1];

//iniciar sesión
let usuarioLogin = document.getElementsByName("login-user")[0];
let passLogin = document.getElementsByName("login-password")[0];

let botonLogin = document.getElementsByClassName("btn btn-primary btn-block")[0];

//meter contraseña
let meter = document.getElementsByTagName("meter")[0];

//cerrar sesión
let bCerrar = document.getElementById("btn-logout");

let buscador = document.getElementsByName("buscar")[0];

let arrayNodosTarjetas = [];

let swMinus = false;
let swMayus = false;
let swNum = false;
let swSimbolos = false;
let swLong = false;

//EVENTOS
buscador.addEventListener("input", function () {

    limpiaTabla();
    let escrito = buscador.value;

    let arrayCoincidenciasFiltrosBuscar = videojuegos;

    let regExp = new RegExp(escrito);

    arrayCoincidenciasFiltrosBuscar = arrayCoincidenciasFiltrosBuscar.filter(obVideoj => {

        return regExp.test(obVideoj.titulo);
    });

    console.log(arrayCoincidenciasFiltrosBuscar);
    
    for (let i in arrayCoincidenciasFiltrosBuscar) {
        document.getElementById("catalog").appendChild(crearTarjetaVideojuego(arrayCoincidenciasFiltrosBuscar[i]));
    }
    


});

function limpiaTabla() {
    for (let i of arrayNodosTarjetas) {
        i.remove();
    }
}

bCerrar.addEventListener("click", function (e) {

    document.getElementById("user-zone").className = "user-zone hidden";
});



let selectGenero = document.getElementsByName("genero")[0];

let arrayGeneros = [];

for (let vid of videojuegos) {
    if (!arrayGeneros.includes(vid.genero))
        arrayGeneros.push(vid.genero);
}

arrayGeneros.sort();

for (let gen in arrayGeneros) {
    let cont = 0;
    let option = createNode("option", arrayGeneros[gen], "", "", [{value: 0}]);
    cont++;
    selectGenero.appendChild(option);
}




for (let vid of videojuegos) {
    let tarjeta = crearTarjetaVideojuego(vid);
    document.getElementById("catalog").appendChild(tarjeta);

    arrayNodosTarjetas.push(tarjeta);
    
}



function crearTarjetaVideojuego(videojuego) {
    let tarjeta = createNode("article", "", "", "", [{class: "card"}, {"data-id": videojuego.id}]);

    let divImagen = createNode("div", "", "", "", [{class: "card-img-wrap"}, {"data-id": videojuego.id}]);
    let img = createNode("img", "", "", "", [{class: "card-img-wrap"}, {src: videojuego.imagenPortada}]);
    let span = createNode("img", videojuego.genero, "", "", [{class: "badge badge-genre"}]);

    divImagen.appendChild(img);
    divImagen.appendChild(span);

    tarjeta.appendChild(divImagen);


    let divBody = createNode("div", "", "", "", [{class: "card-body"}]);
    let h3Titulo = createNode("h3", videojuego.titulo, "", "", [{class: "card-title"}]);
    divBody.appendChild(h3Titulo);


    let divPlat = createNode("div", "", "", "", [{class: "card-platforms"}]);

    for (let vid of videojuegos) {

        if (vid.id == videojuego.id) {
            for (let plat of vid.plataformas) {

        
                let span1 = createNode("span", plat, "", "", [{class: "platform-tag"}]);
                divPlat.appendChild(span1);
                
            }
        }
        
        
    }

    divBody.appendChild(divPlat);


    let divPie = createNode("div", "", "", "", [{class: "card-footer"}]);
    let divPie1 = createNode("div", "", "", "", []);

    let p1 = createNode("p", videojuego.precio + " €", "", "", [{class: "card-price"}]);
    divPie1.appendChild(p1);

    let cadena = "";
    let p2 = "";

    if (parseInt(videojuego.stock) == 0) {
        cadena = "Agotado";
        p2 = createNode("p", cadena, "", "", [{class: "card-stock out"}]);
        document.getElementById("bAnadir").disabled;
        divPie1.appendChild(p2);

    }
    else if (parseInt(videojuego.stock) < 5) {
        cadena = "¡Últimas " + videojuego.stock + " unidades!";
        p2 = createNode("p", cadena, "", "", [{class: "card-stock low"}]);
        divPie1.appendChild(p2);
    }

    
    //divPie1.appendChild(p2);

    divPie.appendChild(divPie1);

    let but = createNode("button", "Añadir", "bAnadir", "", [{class: "btn btn-primary btn-add"}]);
    divPie.appendChild(but);

    divBody.appendChild(divPie);

    tarjeta.appendChild(divBody);



    tarjeta.addEventListener("mouseenter", function () {
        tarjeta.style.borderColor = "#7c5cff";
    });

    tarjeta.addEventListener("mouseleave", function () {
        tarjeta.style.borderColor = "";
    });


    return tarjeta;
}












botonLogin.addEventListener("click", function (e) {

    e.preventDefault();

    let sw = false;
    let usuario = null;

    for (let user of usuarios) {
        if (user.login == usuarioLogin.value && user.password == passLogin.value) {
            sw = true;
            usuario = user;
        }
            
    }

    if (sw) {
        document.getElementById("auth-section").className = "auth-section hidden";
        document.getElementById("user-zone").className = "user-zone";
        document.getElementById("user-name").innerHTML = usuario.login;
        
    }
    else {
        document.getElementsByClassName("form-message")[0].innerHTML = "Credenciales no correctas";
    }
});




bRegistrarse.addEventListener("click", function () {
    if (document.getElementById("auth-section").className == "auth-section hidden") {
        document.getElementById("auth-section").className = "auth-section";

    }
    else {
        document.getElementById("auth-section").className = "auth-section hidden";
    }
});

nombreRegistro.value = "hola";
emailRegistro.value = "a@gmail.com";
contraseniaRegistro.value = "";

//-----------------
botonRegistro.addEventListener("click", function (e) {

    e.preventDefault();

    let expRegNombre = new RegExp("[a-zA-z0-9]", "g");
    let expRegEmail = /^[\w.+-]+@[\w-]+(\.[\w-]+)*\.[a-zA-Z]{2,}$/g;
    let obUser = null;

    try {
        if (!expRegNombre.test(nombreRegistro.value)) {
            throw new Error("El nombre es incorrecto");
        }

        if (nombreRegistro.value.length < 4) {
            throw new Error("El nombre debe tener al menos 4 caracteres");
        }

        for (let user of usuarios) {
            if (user.login == nombreRegistro.value) {
                throw new Error("El usuario ya existe");
                
            }
        }


        nombreRegistro.setAttribute("class", "is-valid");
        document.getElementsByClassName("field-error")[0].innerHTML = "";

        //obUser.login = nombreRegistro.value;

    }
    catch (error) {
        nombreRegistro.setAttribute("class", "is-invalid");
        document.getElementsByClassName("field-error")[0].innerHTML = error.message;
    }


    //email
    try {
        if (!expRegEmail.test(emailRegistro.value)) {
            throw new Error("El email es incorrecto");
        }

        emailRegistro.setAttribute("class", "is-valid");
        document.getElementsByClassName("field-error")[1].innerHTML = "";
        //obUser.email = emailRegistro.value;
    }
    catch (error) {
        emailRegistro.setAttribute("class", "is-invalid");
        document.getElementsByClassName("field-error")[1].innerHTML = error.message;
    }

    //contraseña
    try {
        if (swLong == false || swMinus == false || swMayus == false || swSimbolos == false || swNum == false)
            throw new Error("La contraseña es incorrecta");

        contraseniaRegistro.setAttribute("class", "is-valid");
        document.getElementsByClassName("field-error")[2].innerHTML = "";
        //obUser.password = contraseniaRegistro.value;


        obUser = {"login": nombreRegistro.value, "password": contraseniaRegistro.value, "email": emailRegistro.value};
        
    }
    catch (error3) {
        contraseniaRegistro.setAttribute("class", "is-invalid");
        document.getElementsByClassName("field-error")[2].innerHTML = error3.message;
    }

    //si el registro es correcto
    if (document.getElementsByClassName("field-error")[0].innerHTML == "" &&
        document.getElementsByClassName("field-error")[1].innerHTML == "" &&
        document.getElementsByClassName("field-error")[2].innerHTML == "") {
        usuarios.push(obUser);
        alert("Usuario registrado correctamente");
        obUser == null;

        nombreRegistro.value = "";
        emailRegistro.value = "";
        contraseniaRegistro.value = "";
        meter.value = 0;
        document.getElementsByClassName("strength-text")[0].innerHTML = "";
        
    }
    

});



//evento input contraseña
contraseniaRegistro.addEventListener("input", (e) => {
    //e.preventDefault();
    let pass = contraseniaRegistro.value;

    let expRegMinus = new RegExp("[a-z]");
    let expRegMayus = new RegExp("[A-Z]");
    let expRegNum = new RegExp("\\d");
    let expRegSimbolos = new RegExp("[\$%&]");

    
    if (expRegMinus.test(pass.substring(-1)) && swMinus == false) {
        meter.value = parseInt(meter.value) + 1;
        swMinus = true; //ya contiene la letra
    }
    else if (!expRegMinus.test(pass) && swMinus == true) {
        meter.value = parseInt(meter.value) - 1;
        swMinus = false;
    }

    else if (expRegMayus.test(pass.substring(-1)) && swMayus == false) {
        meter.value = parseInt(meter.value) + 1;
        swMayus = true; //ya contiene la letra
    }
    else if (!expRegMayus.test(pass) && swMayus == true) {
        meter.value = parseInt(meter.value) - 1;
        swMayus = false;
    }

    else if (expRegNum.test(pass.substring(-1)) && swNum == false) {
        meter.value = parseInt(meter.value) + 1;
        swNum = true; //ya contiene la letra
    }
    else if (!expRegNum.test(pass) && swNum == true) {
        meter.value = parseInt(meter.value) - 1;
        swNum = false;
    }

    else if (expRegSimbolos.test(pass.substring(-1)) && swSimbolos == false) {
        meter.value = parseInt(meter.value) + 1;
        swSimbolos = true; //ya contiene la letra
    }
    else if (!expRegSimbolos.test(pass) && swSimbolos == true) {
        meter.value = parseInt(meter.value) - 1;
        swSimbolos = false;
    }
    
    else if (pass.length >= 8 && swLong == false) {
        meter.value = parseInt(meter.value) + 1;
        swLong = true; //ya contiene la letra
    }
    else if (pass.length < 8 && swLong == true) {
        meter.value = parseInt(meter.value) - 1;
        swLong = false;
    }
    
    

    //fuerza
    switch (meter.value) {
        case 1:
        case 2: {
            document.getElementsByClassName("strength-text")[0].innerHTML = "Débil";
        } break;
        case 3: {
            document.getElementsByClassName("strength-text")[0].innerHTML = "Media";
        } break;
        case 4:
        case 5: {
            document.getElementsByClassName("strength-text")[0].innerHTML = "Fuerte";
        } break;
        default: {
            document.getElementsByClassName("strength-text")[0].innerHTML = "";
        }


    }
    
    
   
});


/**
 * Crea un nodo HTML
 *
 * @param {string} tipo    etiqueta del nodo ("tr", "td", "span"...)
 * @param {string|number} texto   texto que llevará dentro ("" si no lleva)
 * @param {string} id      id del nodo ("" si no lleva)
 * @param {string} estilos estilos en línea ("" si no lleva)
 * @param {Array} props    array de objetos con atributos: [{ class: "avatar" }, { title: "hola" }]
 *
 * @return {Node|null} el nodo creado, o null si no se ha podido crear
 */
function createNode(tipo, texto, id, estilos, props) {
  let elemento = null;

  if (tipo && typeof tipo === "string") {
    elemento = document.createElement(tipo);
  } else {
    return null;
  }

  if (texto !== undefined && texto !== "") {
    let elementoText = document.createTextNode(String(texto));
    elemento.appendChild(elementoText);
  }

  if (id) {
    elemento.id = id;
  }

  if (estilos && typeof estilos === "string") {
    elemento.style = estilos;
  }

  if (props && Array.isArray(props)) {
    for (const prop of props) {
      for (const clave in prop) {
        elemento.setAttribute(clave, prop[clave]);
      }
    }
  }

  return elemento;
}