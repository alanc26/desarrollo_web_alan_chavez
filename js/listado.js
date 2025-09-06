// obtiene el boton para volver atras
const iniciobtn = document.getElementById("goback-btn");

// controla la direccion que nos llevara el boton
const goinicio = () => {
    window.location.href = "index.html";
}

// controla el evento click con su respectiva funcion
iniciobtn.addEventListener("click", goinicio);
