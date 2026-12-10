import { createNode } from "./utils.js";

let asideConfig = createNode("aside", "", "asideConfig", "width: 28vw;");

// Fieldset Config
let fieldsetConfig = createNode("fieldset", "", "fieldsetConfig", "");
let legendConfig = createNode(
  "legend",
  "Configuración visual",
  "legendConfig",
  "",
);

let h4Config = createNode(
  "h4",
  "Tema de interfaz",
  "h4Config",
  "font-weight: bold;",
);

let inputRadio1Config = createNode("input", "", "inputRadio1Config", "", [
  { type: "radio" },
  { name: "config" },
  { checked: true },
]);
let labelRadio1Config = createNode("label", "Claro", "labelRadio1Config", "");

let inputRadio2Config = createNode("input", "", "inputRadio2Config", "", [
  { type: "radio" },
  { name: "config" },
]);
let labelRadio2Config = createNode("label", "Oscuro", "labelRadio2Config", "");

let inputRadio3Config = createNode("input", "", "inputRadio3Config", "", [
  { type: "radio" },
  { name: "config" },
]);
let labelRadio3Config = createNode(
  "label",
  "Alto contraste",
  "labelRadio3Config",
  "",
);

let inputRange1Config = createNode("input", "", "inputRange1Config", "", [
  { type: "range" },
  { min: 10 },
  { max: 24 },
  { value: 16 },
]);

let buttonResetConfig = createNode(
  "button",
  "Resetear configuración",
  "buttonResetConfig",
  "",
);

// Fieldset Alta
let fieldsetAlta = createNode("fieldset", "", "fieldsetAlta", "");
let legendAlta = createNode("legend", "Alta de empleado", "legendAlta", "");

let inputNombre = createNode("input", "", "inputNombre", "", [
  { type: "text" },
]);
let inputEmail = createNode("input", "", "inputEmail", "", [{ type: "email" }]);
let inputPassword = createNode("input", "", "inputPassword", "", [
  { type: "password" },
]);
let inputConfirmarPassword = createNode(
  "input",
  "",
  "inputConfirmarPassword",
  "",
  [{ type: "password" }],
);

let inputFechaContratacion = createNode(
  "input",
  "",
  "inputFechaContratacion",
  "",
  [{ type: "date" }],
);

let inputUrl = createNode("input", "", "inputUrl", "", [{ type: "url" }]);

let checkboxAlta = createNode("input", "", "checkboxAlta", "", [
  { type: "checkbox" },
]);

let selectMulti = createNode("select", "", "selectMulti", "", [
  { multiple: true },
  { size: 5 },
]);

let opcion1 = createNode("option", "JS", "", "", [{ value: "JS" }]);
let opcion2 = createNode("option", "CSS", "", "", [{ value: "CSS" }]);
let opcion3 = createNode("option", "HTML", "", "", [{ value: "HTML" }]);
let opcion4 = createNode("option", "Python", "", "", [{ value: "Python" }]);
let opcion5 = createNode("option", "SQL", "", "", [{ value: "SQL" }]);

selectMulti.appendChild(opcion1);
selectMulti.appendChild(opcion2);
selectMulti.appendChild(opcion3);
selectMulti.appendChild(opcion4);
selectMulti.appendChild(opcion5);

let buttonRegistrar = createNode(
  "button",
  "Registrar empleado",
  "buttonResgistrar",
  "margin-top: 15px; width: 100%; background: #007bff; color: white; padding: 10px; border: none; cursor: pointer;",
  [{ type: "submit" }],
);

// Añadir al fieldset Config
fieldsetConfig.appendChild(legendConfig);
fieldsetConfig.appendChild(h4Config);

fieldsetConfig.appendChild(inputRadio1Config);
fieldsetConfig.appendChild(labelRadio1Config);

fieldsetConfig.appendChild(createNode("br", "", "", ""));

fieldsetConfig.appendChild(inputRadio2Config);
fieldsetConfig.appendChild(labelRadio2Config);

fieldsetConfig.appendChild(createNode("br", "", "", ""));

fieldsetConfig.appendChild(inputRadio3Config);
fieldsetConfig.appendChild(labelRadio3Config);

fieldsetConfig.appendChild(createNode("br", "", "", ""));
fieldsetConfig.appendChild(createNode("br", "", "", ""));

fieldsetConfig.appendChild(createNode("label", "Zoom dinámico", "", ""));
fieldsetConfig.appendChild(inputRange1Config);

fieldsetConfig.appendChild(buttonResetConfig);

// Añadir al fieldset Alta
fieldsetAlta.appendChild(legendAlta);

fieldsetAlta.appendChild(createNode("label", "Nombre:", "", ""));
fieldsetAlta.appendChild(inputNombre);

fieldsetAlta.appendChild(createNode("label", "Email:", "", ""));
fieldsetAlta.appendChild(inputEmail);

fieldsetAlta.appendChild(createNode("label", "Password:", "", ""));
fieldsetAlta.appendChild(inputPassword);

fieldsetAlta.appendChild(createNode("label", "Confirmar Password:", "", ""));
fieldsetAlta.appendChild(inputConfirmarPassword);

fieldsetAlta.appendChild(createNode("label", "Fecha Contratación:", "", ""));
fieldsetAlta.appendChild(inputFechaContratacion);

fieldsetAlta.appendChild(createNode("label", "Url:", "", ""));
fieldsetAlta.appendChild(inputUrl);

fieldsetAlta.appendChild(createNode("br", "", "", ""));
fieldsetAlta.appendChild(createNode("br", "", "", ""));

fieldsetAlta.appendChild(checkboxAlta);
fieldsetAlta.appendChild(createNode("label", "Acepto términos", "", ""));

fieldsetAlta.appendChild(createNode("br", "", "", ""));
fieldsetAlta.appendChild(createNode("br", "", "", ""));

fieldsetAlta.appendChild(createNode("label", "Habilidades", "", ""));
fieldsetAlta.appendChild(selectMulti);

fieldsetAlta.appendChild(buttonRegistrar);

// Añadir al aside
asideConfig.appendChild(fieldsetConfig);
asideConfig.appendChild(fieldsetAlta);

// Añadir al body
document.body.appendChild(asideConfig);

let mainEmpleados = createNode("main", "", "mainEmpleados", "width: 66vw;");
document.body.appendChild(mainEmpleados);

let buttonInforme = createNode("button", "Informe", "buttonInforme", "");
insertAfter(buttonInforme, document.getElementById("main-title"));

// =======
// EVENTOS
// =======

document.getElementById("buttonResetConfig").addEventListener("click", () => {
  document.getElementById("inputRadio1Config").checked = true;
  document.body.className = "container";
  document.getElementById("inputRange1Config").value = 16;
  document.body.style.fontSize = "16px";
});

/**
 * Listener en main para Clonar y Borrar
 */
mainEmpleados.addEventListener("click", (e) => {
  let boton = e.target.closest("button");
  if (!boton) {
    return;
  } else if (boton.id === "buttonClonar") {
    let copia = boton.closest("article").cloneNode(true);
    copia.style.opacity = "70%";
    mainEmpleados.appendChild(copia);
  } else if (boton.id === "buttonDespedir") {
    let tarjeta = boton.closest("article");
    let idTarjeta = Number(tarjeta.getAttribute("data-id"));
    if (window.getComputedStyle(tarjeta).opacity !== "0.7") {
      contadorEmpleados--;
      arrayEmpleados = arrayEmpleados.filter((emp) => emp.Id !== idTarjeta);
    }
    tarjeta.remove();
  }
});

/**
 * Cambiar tamaño de la fuente
 */
document.getElementById("inputRange1Config").addEventListener("input", (e) => {
  let tamanioFuente = e.target.value;
  document.body.style.fontSize = tamanioFuente + "px";
});

/**
 * Cambiar tema interfaz
 */
let arrayRadios = document.getElementsByName("config");

for (const radio of arrayRadios) {
  radio.addEventListener("click", (e) => {
    try {
      if (e.target.id === "inputRadio1Config") {
        // Claro
        if (document.body.className === "container") {
          throw new Error("El tema Claro ya está aplicado");
        }
        document.body.className = "container";
      } else if (e.target.id === "inputRadio2Config") {
        // Oscuro
        if (document.body.className === "oscuro") {
          throw new Error("El tema Oscuro ya está aplicado");
        }
        document.body.className = "oscuro";
      } else {
        // Alto contraste
        if (document.body.className === "alto-contraste") {
          throw new Error("El tema Alto Contraste ya está aplicado");
        }
        document.body.className = "alto-contraste";
      }

      // Si no hubo error, limpiamos cualquier mensaje previo en el h3
      document.getElementById("er").innerText = "";
    } catch (error) {
      // Notificamos el error en el h3 con id="er"
      document.getElementById("er").innerText = error.message;
    }
  });
}

let efi = 0;

// Requisitos Password
document.getElementById("inputPassword").addEventListener("input", () => {
  // Eliminar la lista anterior si existe
  let anterior = document.getElementById("listaDinamica");
  if (anterior) anterior.remove();

  // Lista (padre)
  let listaDinamica = createNode("ul", "", "listaDinamica", "");

  // Opciones de la lista (hijos)
  let minusLista = createNode("li", "Contiene minúsculas", "minusLista", "");
  let mayusLista = createNode("li", "Contiene mayúsculas", "mayusLista", "");
  let numLista = createNode("li", "Contiene números", "numLista", "");
  let symbolLista = createNode("li", "Contiene símbolos", "symbolLista", "");
  let lengthLista = createNode(
    "li",
    "Longitud 8 caracteres",
    "lengthLista",
    "",
  );

  // Añadir opciones a la lista (appendChild)
  listaDinamica.appendChild(minusLista);
  listaDinamica.appendChild(mayusLista);
  listaDinamica.appendChild(numLista);
  listaDinamica.appendChild(symbolLista);
  listaDinamica.appendChild(lengthLista);

  insertAfter(listaDinamica, document.getElementById("inputEmail"));

  let pass = document.getElementById("inputPassword").value;

  let expRegMinus = new RegExp("[a-z]", "g");
  let expRegMayus = new RegExp("[A-Z]", "g");
  let expRegNum = new RegExp("\\d", "g");
  let expRegSymbol = new RegExp("[\$%&]", "g");

  if (expRegMinus.test(pass)) {
    document.getElementById("minusLista").style.color = "green";
    document.getElementById("minusLista").style.textDecoration = "line-through";
  }
  if (expRegMayus.test(pass)) {
    document.getElementById("mayusLista").style.color = "green";
    document.getElementById("mayusLista").style.textDecoration = "line-through";
  }
  if (expRegNum.test(pass)) {
    document.getElementById("numLista").style.color = "green";
    document.getElementById("numLista").style.textDecoration = "line-through";
  }
  if (expRegSymbol.test(pass)) {
    document.getElementById("symbolLista").style.color = "green";
    document.getElementById("symbolLista").style.textDecoration =
      "line-through";
  }
  if (pass.length >= 8) {
    document.getElementById("lengthLista").style.color = "green";
    document.getElementById("lengthLista").style.textDecoration =
      "line-through";
  }
});

let empleado = null;
let contadorEmpleados = 0;
let arrayEmpleados = [];

// Validar URL y Calcular Días Trabajados
document.getElementById("buttonResgistrar").addEventListener("click", () => {
  // Si no hubo error, limpiamos cualquier mensaje previo en el h3
  document.getElementById("er").innerText = "";

  let nombre = document.getElementById("inputNombre").value;
  let email = document.getElementById("inputEmail").value;
  let pass = document.getElementById("inputPassword").value;
  let passConfirm = document.getElementById("inputConfirmarPassword").value;
  let url = document.getElementById("inputUrl").value;
  let fecha = document.getElementById("inputFechaContratacion").value;
  let diasTrabajados = 0;
  let checkBoxTerminos = document.getElementById("checkboxAlta").checked; // true o false
  let selectMultiple = document.getElementById("selectMulti").selectedOptions;

  document.getElementById("inputNombre").value = "David";
  document.getElementById("inputEmail").value = "david@gmail.com";
  document.getElementById("inputPassword").value = "1qaz2wsX$";
  document.getElementById("inputConfirmarPassword").value = "1qaz2wsX$";
  document.getElementById("inputUrl").value = "https://linkedin.com/davidvalverde";
  document.getElementById("inputFechaContratacion").value = "2026-12-08";
  document.getElementById("checkboxAlta").checked = true;
  document.getElementById("selectMulti").options[0].selected = true;
  document.getElementById("selectMulti").options[3].selected = true;

  let expRegMinus = new RegExp("[a-z]", "g");
  let expRegMayus = new RegExp("[A-Z]", "g");
  let expRegNum = new RegExp("\\d", "g");
  let expRegSymbol = new RegExp("[\$%&]", "g");

  // Validar nombre
  try {
    if (nombre === "") {
      throw new Error("Nombre no válido");
    }
  } catch (error) {
    // Notificamos el error en el h3 con id="er"
    document.getElementById("er").innerText += error.message + "\n";
  }

  // Validar email
  try {
    if (email === "") {
      throw new Error("Email no válido");
    }
  } catch (error) {
    // Notificamos el error en el h3 con id="er"
    document.getElementById("er").innerText += error.message + "\n";
  }

  // Validar password
  try {
    if (
      !(
        expRegMinus.test(pass) &&
        expRegMayus.test(pass) &&
        expRegNum.test(pass) &&
        expRegSymbol.test(pass) &&
        pass.length >= 8
      )
    ) {
      throw new Error("Contraseña no válida");
    }
  } catch (error) {
    // Notificamos el error en el h3 con id="er"
    document.getElementById("er").innerText += error.message + "\n";
  }

  // Validar confirmar password
  try {
    if (pass !== passConfirm) {
      throw new Error("Las contraseñas no coinciden");
    }
  } catch (error) {
    // Notificamos el error en el h3 con id="er"
    document.getElementById("er").innerText += error.message + "\n";
  }

  // Validar fecha contratacion
  try {
    let fechaDate = new Date(fecha);
    let fechaHoy = new Date();

    diasTrabajados = parseInt((fechaHoy - fechaDate) / 1000 / 60 / 60 / 24);

    if (diasTrabajados < 0 || isNaN(diasTrabajados)) {
      throw new Error("Días trabajados no válidos");
    }
  } catch (error) {
    // Notificamos el error en el h3 con id="er"
    document.getElementById("er").innerText += error.message + "\n";
  }

  // Validar url
  try {
    let expReg = new RegExp(
      "^(https:\/\/www.linkedin.com\/|https:\/\/linkedin.com\/)",
      "igm",
    );

    if (!expReg.test(url)) {
      throw new Error("Url no válida");
    }
  } catch (error) {
    // Notificamos el error en el h3 con id="er"
    document.getElementById("er").innerText += error.message + "\n";
  }

  // Validar terminos (checkbox)
  try {
    if (!checkBoxTerminos) {
      throw new Error("Tienes que aceptar los términos");
    }
  } catch (error) {
    // Notificamos el error en el h3 con id="er"
    document.getElementById("er").innerText += error.message + "\n";
  }

  // Validar habilidades (select multiple)
  try {
    if (selectMultiple.length === 0) {
      throw new Error("Escoge mínimo una habilidad");
    }
  } catch (error) {
    // Notificamos el error en el h3 con id="er"
    document.getElementById("er").innerText += error.message + "\n";
  }

  setInterval(() => {
    document.getElementById("er").innerText = "";
  }, 3000);

  // Si no hay errores se registra el usuario
  if (document.getElementById("er").innerText === "") {
    efi = parseInt(Math.random() * 100);

    empleado = {
      Id: Date.now(),
      Nombre: nombre,
      Email: email,
      Antiguedad: diasTrabajados,
      Habilidades: selectMultiple,
      Eficiencia: efi,
    };

    arrayEmpleados.push(empleado);

    contadorEmpleados++;

    // Crear tarjeta empleado
    let miTarjetaEmpleado = crearTarjetaEmpleado(empleado);
    mainEmpleados.appendChild(miTarjetaEmpleado);
  }
});

let miVentana = null;

document.getElementById("buttonInforme").addEventListener("click", () => {
  miVentana = window.open(
    "./src/informe.html",
    "_blank",
    "height=400,width=500",
  );

  miVentana.onload = function () {
    miVentana.document.getElementById("total").innerText = contadorEmpleados;
    miVentana.document.getElementById("fecha").innerText +=
      " " + new Date().toLocaleDateString(); // 10/12/2026

    let cuerpoTabla = miVentana.document.getElementById("empleados");

    for (const empleados of arrayEmpleados) {
      let miTr = createNode("tr", "", "", "");

      miTr.appendChild(createNode("td", empleados.Nombre, "", ""));
      miTr.appendChild(createNode("td", empleados.Eficiencia, "", ""));

      cuerpoTabla.appendChild(miTr);
    }
  };
});

// ================================================================================================================

function crearTarjetaEmpleado(empleadoTarjeta) {
  let articleEmpleado = createNode("article", "", "articleEmpleado", "");
  articleEmpleado.setAttribute("data-id", empleadoTarjeta.Id);

  // Crear divCabecera
  let divCabecera = createNode("div", "", "divCabecera", "");

  let h3Div = createNode("h3", empleadoTarjeta.Nombre, "h3Div", "");
  let parrafoDiv = createNode(
    "p",
    empleadoTarjeta.Email +
      " | Antigüedad: " +
      empleadoTarjeta.Antiguedad +
      " días",
  );

  // Añadir al divCabecera
  divCabecera.appendChild(h3Div);
  divCabecera.appendChild(parrafoDiv);

  let meterEficiencia = createNode("meter", "", "meterEficiencia", "", [
    { value: efi },
    { min: 0 },
    { max: 100 },
  ]);

  let listaEmpleado = createNode("ul", "", "listaEmpleado", "");

  for (const habilidad of empleadoTarjeta.Habilidades) {
    listaEmpleado.appendChild(createNode("li", habilidad.value, "", ""));
  }

  // Botón Clonar
  let buttonClonar = createNode("button", "Clonar", "buttonClonar", "");

  // Botón Despedir
  let buttonDespedir = createNode("button", "Despedir", "buttonDespedir", "");

  articleEmpleado.appendChild(divCabecera);
  articleEmpleado.appendChild(
    createNode("label", "Rendimiento anual:\t", "", ""),
  );
  articleEmpleado.appendChild(meterEficiencia);
  articleEmpleado.appendChild(createNode("br", "", "", ""));
  articleEmpleado.appendChild(createNode("br", "", "", ""));
  articleEmpleado.appendChild(createNode("label", "Habilidades:\t", "", ""));
  articleEmpleado.appendChild(createNode("br", "", "", ""));
  articleEmpleado.appendChild(listaEmpleado);
  articleEmpleado.appendChild(buttonClonar);
  articleEmpleado.appendChild(buttonDespedir);

  return articleEmpleado;
}

/**
 * Función para insertar despues de un nodo ya existente
 * @param {*} i
 * @param {*} e
 */
function insertAfter(i, e) {
  if (e.nextSibling) {
    // El siguiente hermano de e
    e.parentNode.insertBefore(i, e.nextSibling);
  } else {
    e.parentNode.appendChild(i);
  }
}
