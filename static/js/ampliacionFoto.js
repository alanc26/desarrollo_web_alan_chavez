// obtenemos valores del documento
const fotos = document.querySelectorAll(".detalle-img");
const visor = document.getElementById("visor");
const cerrar = document.getElementById("cerrar");

// inicializamos variable de foto agrandada
let fotoGrande; 

// si la foto no existe en el visor la crea, si ya existe simplemente la muestra
fotos.forEach(foto => {
    foto.addEventListener("click", () => {
        if (!fotoGrande) {
            fotoGrande = document.createElement("img");
            fotoGrande.style.width = "800px";
            fotoGrande.style.height = "600px";
            fotoGrande.style.objectFit = "contain";
            fotoGrande.alt = "Foto Grande";
            visor.appendChild(fotoGrande);
        }
        fotoGrande.src = foto.src;
        visor.style.display = "flex";
    });
});

const ocultarVisor = () => {
    visor.style.display = "none"; 
}

// controla evento click al apretar la foto o el boton de cerrar

cerrar.addEventListener("click",ocultarVisor);

// funcion para volver a la pagina de inicio
const goinicio = () => {
    console.log("inicio")
    window.location.href = "/";
}

// funcion para volver a la pagina de listado
const goback = () => {
    const pagina = backbtn.dataset.page
    window.location.href = `/listado?pagina=${pagina}`;
}

// obtiene elemento para el boton de inicio y boton de volver atras
const backbtn = document.getElementById("goback-btn");
const iniciobtn = document.getElementById("goinicio-btn");

// copntrola el evento click de los botones de inicio y volver atras
backbtn.addEventListener("click", goback);
iniciobtn.addEventListener("click", goinicio);
