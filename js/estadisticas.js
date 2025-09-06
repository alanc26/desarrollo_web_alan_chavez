// obtiene del documento el boton para volver al inicio
const iniciobtn = document.getElementById("goinicio-btn");

// funcion para volver a la pagina de inicio
const goinicio = () => {
    window.location.href = "index.html";
}

// controla el evento de click del boton para volver al inicio
iniciobtn.addEventListener("click", goinicio);
