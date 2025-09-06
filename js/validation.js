// inicializamos fecha para guardarla
let new_fecha;

// funcion para prellenar la fecha del formulario 3 horas mas despues de que se cargue
const prellenadoFecha = () => {
  const inputFecha = document.getElementById('fecha');
  const ahora = new Date();
  ahora.setHours(ahora.getHours() + 3);

  const year = ahora.getFullYear();
  const month = String(ahora.getMonth() + 1).padStart(2, '0');
  const day = String(ahora.getDate()).padStart(2, '0');
  const hours = String(ahora.getHours()).padStart(2, '0');
  const minutes = String(ahora.getMinutes()).padStart(2, '0');

  new_fecha = `${year}-${month}-${day}T${hours}:${minutes}`;
  inputFecha.value = new_fecha;
  inputFecha.min = new_fecha;
}

// valida que este seleccionada una region en el formulario
const validateRegion = (region) =>{
  if(!region){
    return false;
  }
  else {
    return true;
  }
}

// valida que este seleccionada una comuna en el formulario
const validateComuna = (comuna) =>{
  if(!comuna){
    return false;
  }
  else {
    return true;
  }
}

// valida que si existe el sector cumpla con el largo requerido, es opcional por lo que si no existe pasa
const validateSector = (sector) =>{
  if(!sector){
    return true; // es opcional
  }
  else{
    if(sector.trim().length > 100)
      return false;
    else{
      return true;
    }
  }
}

// valida que exista un nombre y cumpla con el largo requerido
const validateName = (name) => {
  if(!name) return false;
  let lengthValid = (name.trim().length >= 3) && name.trim().length <= 200;
  return lengthValid;
}

// valida que exista email y cumpla con el largo y formato requerido
const validateEmail = (email) => {
  if (!email) return false;
  let lengthValid = email.length <= 100;

  let re = /^[\w.]+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/;
  let formatValid = re.test(email);

  return lengthValid && formatValid;
};

// valida que que cumpla con el largo y formato requerido si no existe pasa pues es opcional
const validateCelular = (celular) => {
  if (!celular) return true; // es opcional
  
  let re = /^\+\d{3}\.\d{8}$/;
  let formatValid = re.test(celular);

  return formatValid;
};

// valida que si selecciono informacion de contacto cumpla con el largo requerido o que no este vacio, si agrega extras con el boton y no selecciono metodo de contacto
// valida correctamente ya que es informacion opcional, no valida si selecciono un metodo de contacto y no ingreso informacion.
// valida que no se ingresen mas de 5 metodos
const validateContacto = (contactoGroups) => {
  let validate = true;
  
  if (contactoGroups.length > 5) {
    return false;
  }
  contactoGroups.forEach((group, index) => {
    console.log(group,length) 
    const select = group.querySelector(".contacto");
    const input = group.querySelector(".url");
    if (select.value == "") {
      validate &&=true; // es opcional!
    } else {
      if (input.value == "") {
        validate &&=false; // selecciono pero no puso informacion
      }
      else if (input.value.length < 4 || input.value.length > 50){
        validate &&=false; //valida el largo
        cantidad++;
      }
    }
  });
  
  return validate;
}

// valida que exista un tipo de mascota seleccionado
const validateTipo = (tipo) => {
  if(!tipo) return false;
  else{
    return true;
  }
}

// valida que exista una cantidad de mascota y que ese numero sea >=1
const validateCantidad = (cantidad) => {
  if(!cantidad) return false;

  let numCantidad =  Number(cantidad);
  if(numCantidad >= 1) {
    return true;
  }
  else{
    return false;
  }
}

// valida que exista una edad de mascota y que ese numero sea >=1
const validateEdad = (edad) => {
  if(!edad) return false;

  let numEdad =  Number(edad);
  if(numEdad >= 1) {
    return true;
  }
  else{
    return false;
  }
}

// valida que exista una medida de edad seleccionada
const validateMedida = (medida) => {
  if(!medida) return false;
  else{
    return true;
  }
}

// valida que exista una fecha seleccionada y que esta fecha sea >= a la fecha del prellenado (new_fecha es 3 horas mas al momento de cargar la pag)
const validateFecha = (fecha) => {
  if(!fecha) return false;
  else{
    if(fecha >= new_fecha){
      return true;
    }
    else {
      return false;
    }
  }
}

// valida que exista una cantidad de archivos determinada y que si se selecciona boton para agregar fotos estas contengan fotos, tambien valida el tipo de archivo subido
const validateFiles = (inputs) => {
  let largo = 0;
  let typeValid = true;
  let emptyFile = true;

  inputs.forEach(input => {
    // verifica que no este vacio
    if (input.files.length === 0) {
      emptyFile &&=false;
    }

    largo++;
    const files = input.files;
    //validacion tipo de archivo
    for (const file of files) {
      let fileFamily = file.type.split("/")[0];
      typeValid &&= fileFamily == "image" || file.type == "application/pdf";
    };
  });

  // validación del número de archivos
  let lengthValid = 1 <= largo && largo <= 5;

  return lengthValid && typeValid && emptyFile;
};


// funcion para validar el formulario
const validateForm = () => {
  // obtener elementos del DOM
  let myForm = document.forms["myForm"];
  let region = myForm["region"].value;
  let comuna = myForm["comuna"].value;
  let sector = myForm["sector"].value;
  let name = myForm["nombre"].value;
  let email = myForm["email"].value;
  let celular = myForm["celular"].value;
  const container = document.getElementById("contacto-container");
  const contactoGroups = container.querySelectorAll(".contacto-group");

  let tipo = document.querySelector('input[name="mascota"]:checked')
  let cantidad =  myForm["cantidad"].value;
  let edad =  myForm["edad"].value;
  let medida =  document.querySelector('input[name="medida"]:checked')
  let fecha =  myForm["fecha"].value;
  
  let foto = myForm["foto"].files;
  const fileInputs = myForm.querySelectorAll("input[type='file']");
  
  // variables auxiliares
  let invalidInputs = [];
  let isValid = true;
  const setInvalidInput = (inputName) => {
    invalidInputs.push(inputName);
    isValid &&= false;
  };

  // lógica de validación
  if (!validateRegion(region)){
    setInvalidInput("Region")
  }
  if (!validateRegion(comuna)){
    setInvalidInput("Comuna")
  }
  if (!validateSector(sector)){
    setInvalidInput("Sector")
  }
  if (!validateName(name)) {
    setInvalidInput("Nombre");
  }
  if (!validateEmail(email)) {
    setInvalidInput("Email");
  }
  if (!validateCelular(celular)) {
    setInvalidInput("Celular");
  }
  if (!validateContacto(contactoGroups)) {
    setInvalidInput("Contacto")
  }
  if (!validateTipo(tipo)) {
    setInvalidInput("Tipo");
  }
  if (!validateCantidad(cantidad)) {
    setInvalidInput("Cantidad");
  }
  if (!validateEdad(edad)) {
    setInvalidInput("Edad");
  }
  if (!validateMedida(medida)) {
    setInvalidInput("Unidad de medida");
  }
  if (!validateFecha(fecha)) {
    setInvalidInput("Fecha")
  }
  if (!validateFiles(fileInputs)) {
    setInvalidInput("Fotos")
  }
  // para mostrar la validacion
  let validationBox = document.getElementById("val-box");
  let validationMessageElem = document.getElementById("val-msg");
  let validationListElem = document.getElementById("val-list");

  if (!isValid) {
    validationListElem.textContent = "";
    // agregar elementos inválidos
    for (input of invalidInputs) {
      let listElement = document.createElement("li");
      listElement.innerText = input;
      validationListElem.append(listElement);
    }
    // establecer mensaje de validacion
    validationMessageElem.innerText = "Los siguientes campos son inválidos:";
    validationBox.style.backgroundColor = "#ffdddd";
    validationBox.style.borderLeftColor = "#f44336";

    // hacer visible el mensaje de validación
    validationBox.hidden = false;
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  } else {
    // Ocultar el formulario
    myForm.style.display = "none";

    // establecer mensaje de éxito
    validationMessageElem.innerText = "¿Está seguro que desea agregar este aviso de adopción?";
    validationListElem.textContent = "";
    validationBox.style.backgroundColor = "#ddffdd";
    validationBox.style.borderLeftColor = "#4CAF50";

    // Agregar botones para enviar el formulario
    let submitButton = document.createElement("button");
    submitButton.innerText = "Sí, estoy seguro";
    submitButton.style.marginRight = "10px";
    
    // boton para volver al formulario
    let backButton = document.createElement("button");
    backButton.innerText = "No, no estoy seguro,\nquiero volver al formulario";
    backButton.addEventListener("click", () => {
      // Mostrar el formulario nuevamente
      myForm.style.display = "block";
      validationBox.hidden = true;
    });

    validationListElem.appendChild(submitButton);
    validationListElem.appendChild(backButton);

    // hacer visible el mensaje de validación
    validationBox.hidden = false;
    
    // evento para enviar el formulario
    submitButton.addEventListener("click", () => {
      // myForm.submit(); (no hay backend!)
      validationMessageElem.innerText = "Hemos recibido la información de adopción, muchas gracias y suerte!";
      
      backButton.style.display = "none"
      //volvemos al inicio
      submitButton.innerText = "Volver al\ninicio";
      submitButton.addEventListener("click", () => {
        window.location.href = "index.html";
      });
      
    });
  }
};

// obtiene el boton para validar el formulario y lo valida con validateForm
let submitBtn = document.getElementById("submit-btn");
submitBtn.addEventListener("click", validateForm);



// prellena la fecha con +3Horas al cargar la pagina
window.onload = () => {
  prellenadoFecha();
  
};
