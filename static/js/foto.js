// setea el maximo de fotos que se pueden ingresar
const maxFotos = 5;

// obtiene datos del boton de agregar mas fotos y su contenedor
const fotoBtn = document.getElementById('foto-btn');
const fotoContainer = document.getElementById('foto-container');

// controla evento de aoretar el boton de agregar mas fotos, si no esta en la maxima cantidad crea nuevos grupoos y los agrega al contenedor
fotoBtn.addEventListener('click', () => {
  const currentFotos = fotoContainer.querySelectorAll('input[type="file"]').length;

  if (currentFotos < maxFotos) {
    const newGroup = document.createElement('div');
    newGroup.classList.add('foto-group');

    const newLabel = document.createElement('label');
    newLabel.textContent = `Foto:`;

    const newInput = document.createElement('input');
    newInput.type = 'file';
    newInput.name = 'foto';
    newInput.required = true;

    newGroup.appendChild(newLabel);
    newGroup.appendChild(document.createElement('br'));
    newGroup.appendChild(newInput);
    newGroup.appendChild(document.createElement('br'));
    newGroup.appendChild(document.createElement('br'));
    fotoContainer.appendChild(newGroup);

    if (currentFotos + 1 === maxFotos) {
      fotoBtn.disabled = true; // desactiva el boton si llega al maximo
      fotoBtn.style.backgroundColor = 'gray'; 
      fotoBtn.style.cursor = 'not-allowed'; 
    }
  }
})