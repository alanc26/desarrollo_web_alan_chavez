// data contiene los datos de contacto posibles que seran agregados al menu de seleccion
const data = [
  "Whatsapp","Telegram","X","Instagram","Tiktok","Otra"
];

let addNumber = 1; // para contar la cantidad de contactos existentes

// funcion para poblar el mennu de seleccion con la informacion de "data"
const poblarContacto = (select) => {
  for (const elemento of data) {
      let option = document.createElement("option");
      option.value = elemento;
      option.text = elemento;
      select.appendChild(option);
  }
};

// funcion para agregar el cuadro de texto para ingresar los datos de contacto, aparece solo si se selecciona algo como metodo de contacto
const changeArguments = (event) => {
  const select = event.target;
  const group = select.closest(".contacto-group");
  const label = group.querySelector("label[for='url']");
  const input = group.querySelector("input[name='url']");
  
  if (select.value !== "") {
      label.style.display = "block";
      input.style.display = "block";
  } else {
      label.style.display = "none";
      input.style.display = "none";
  }
}

// permite agregar nuevos menus de seleccion al metodo de contacto, maximo 5 o retorna
const agregarForm = () => {
  if(addNumber >= 5) {
    return
  }
  addNumber++;
  const container = document.getElementById("contacto-container");
  const newGroup = document.createElement("div");
  newGroup.classList.add("contacto-group");

  newGroup.innerHTML = `
    <br>
    <label for="contacto">Contactar por:</label><br>
    <select name="contacto" class="contacto">
      <option value="">Seleccione un método de contacto</option>
    </select><br>

    <label for="url" style="display: none;"><br>ID o URL</label>
    <input name="url" class="url" style="display: none;">
  `;

  container.appendChild(newGroup);

  const select = newGroup.querySelector(".contacto");
  poblarContacto(select);
  select.addEventListener("change", changeArguments);
}

// lama a la funcion agregarForm cuando se apreta el boton "+"
let addBtn = document.getElementById("add-btn");
addBtn.addEventListener("click", agregarForm);

// pobla el menu de seleccion con la funcion poblarContacto, luego llama a la funcion changeArguments cuando se detecta "cambio" en el menu de seleccion
let firstSelect = document.querySelector(".contacto");
poblarContacto(firstSelect);
firstSelect.addEventListener("change", changeArguments);
  