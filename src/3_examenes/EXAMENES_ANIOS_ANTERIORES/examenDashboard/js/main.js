import { createNode } from "./funcionesVarias.js";

let asideConfig = createNode("aside", "", "asideConfig", "");

let fieldset1 = createNode("fieldset", "", "fieldset1", "");

let legend1 = createNode("legend", "Configuración visual", "legend1", "");

let h4Tema = createNode("h4", "Tema de interfaz", "h4Tema", "font-weight:bolder");

let iRadioClaro = createNode("input", "", "iRadioClaro", "", [{type: "radio"}, {name: "radioTema"}, {checked: "true"}]);
let labelIRadioClaro = createNode("label", "Claro", "", "", [{for: "radioTema"}]);

let iRadioOscuro = createNode("input", "", "iRadioOscuro", "", [{type: "radio"}, {name: "radioTema"}]);
let labelIRadioOscuro = createNode("label", "Oscuro", "", "", [{for: "radioTema"}]);

let iRadioAltoContraste = createNode("input", "", "iRadioAltoContraste", "", [{type: "radio"}, {name: "radioTema"}]);
let labelIRadioAltoContraste = createNode("label", "Alto contraste", "", "", [{for: "radioTema"}]);

let iRange1 = createNode("input", "", "iRange1", "", [{type: "range"}, {name: "range1"}, {min: 10}, {max: 24}, {value: 16}]);

let bBotonResetear = createNode("button", "Resetear Configuración", "bBotonResetear", "", [{type: "range"}, {name: "range1"}, {min: 10}, {max: 24}, {value: 16}]);


let fieldset2 = createNode("fieldset", "", "fieldset2", "");

let legend2 = createNode("legend", "Alta de Empleado", "legend1", "");

let labelNombre = createNode("label", "Nombre: ", "", "", [{for: "nombre"}]);
let iNombre = createNode("input", "", "iNombre", "", [{type: "text"}, {name: "nombre"}]);

let labelEmail = createNode("label", "Email: ", "", "", [{for: "mail"}]);
let iEmail = createNode("input", "", "iEmail", "", [{type: "email"}, {name: "mail"}]);

let labelPass = createNode("label", "Password: ", "", "", [{for: "pass"}]);
let iPass = createNode("input", "", "iPass", "", [{type: "password"}, {name: "pass"}]);

let labelPassConfirmar = createNode("label", "Confirmar password: ", "", "", [{for: "pass2"}]);
let iPassConfirmar = createNode("input", "", "iPassConfirmar", "", [{type: "password"}, {name: "pass2"}]);

let labelFechaContratacion = createNode("label", "Fecha Contratación: ", "", "", [{for: "fechaContr"}]);
let iFechaContratacion = createNode("input", "", "iFechaContratacion", "", [{type: "date"}, {name: "fechaContr"}]);


fieldset1.appendChild(h4Tema);


fieldset1.appendChild(iRadioClaro);
fieldset1.appendChild(labelIRadioClaro);
fieldset1.appendChild(createNode("br", "", "", "", []));

fieldset1.appendChild(iRadioOscuro);
fieldset1.appendChild(labelIRadioOscuro);
fieldset1.appendChild(createNode("br", "", "", "", []));

fieldset1.appendChild(iRadioAltoContraste);
fieldset1.appendChild(labelIRadioAltoContraste);

fieldset1.appendChild(iRange1);

fieldset1.appendChild(bBotonResetear);

fieldset1.appendChild(createNode("br", "", "", "", []));

fieldset1.appendChild(legend1);

asideConfig.appendChild(fieldset1);



fieldset2.appendChild(labelNombre);
fieldset2.appendChild(iNombre);

fieldset2.appendChild(labelEmail);
fieldset2.appendChild(iEmail);

fieldset2.appendChild(labelPass);
fieldset2.appendChild(iPass);

fieldset2.appendChild(labelPassConfirmar);
fieldset2.appendChild(iPassConfirmar);

fieldset2.appendChild(legend2);


asideConfig.appendChild(fieldset2);

document.body.appendChild(asideConfig);

