// obtenemos valores del documento
const foto=document.getElementById("foto1");
const visor = document.getElementById("visor");
const cerrar = document.getElementById("cerrar");

// inicializamos variable de foto agrandada
let fotoGrande; 

// si la foto no existe en el visor la crea, si ya existe simplemente la muestra
const ampliarFoto = () => {
    if (!fotoGrande) {
    fotoGrande = document.createElement("img");
    fotoGrande.style.width = "800px";
    fotoGrande.style.height = "600px";
    fotoGrande.style.objectFit = "contain";
    visor.appendChild(fotoGrande);
    }

    fotoGrande.src = foto.src;
    visor.style.display = "block";
}

const ocultarVisor = () => {
    visor.style.display = "none"; 
}

// controla evento click al apretar la foto o el boton de cerrar
foto.addEventListener("click", ampliarFoto);
cerrar.addEventListener("click",ocultarVisor);

// funcion para volver a la pagina de inicio
const goinicio = () => {
    window.location.href = "index.html";
}

// funcion para volver a la pagina de listado
const goback = () => {
    window.location.href = "listado.html";
}

// obtiene elemento para el boton de inicio y boton de volver atras
const backbtn = document.getElementById("goback-btn");
const iniciobtn = document.getElementById("goinicio-btn");

// copntrola el evento click de los botones de inicio y volver atras
backbtn.addEventListener("click", goback);
iniciobtn.addEventListener("click", goinicio);
