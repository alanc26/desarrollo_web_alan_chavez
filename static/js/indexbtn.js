// obtiene los botones de navegacion de la pagina inicio
const aviso = document.getElementById("aviso-btn");
const ver = document.getElementById("ver-btn");
const estadisticas = document.getElementById("estadisticas-btn");

// funciones que controlan la navegacion de la pagina de inicio
const goaviso = () => {
    window.location.href = "aviso";
}
const golistado = () => {
    window.location.href = "listado";
}
const goestadisticas = () => {
    window.location.href = "estadisticas";
}

// eventos de clicks de boton en la pagina de inicio, llaman a su respectiva funcion para permetir la navegacion
aviso.addEventListener("click", goaviso);
ver.addEventListener("click", golistado);
estadisticas.addEventListener("click", goestadisticas);






