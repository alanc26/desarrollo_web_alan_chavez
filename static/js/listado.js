// obtiene el boton para volver atras
const iniciobtn = document.getElementById("goback-btn");

// controla la direccion que nos llevara el boton
const goinicio = () => {
    window.location.href = "/";
}

// controla el evento click con su respectiva funcion
iniciobtn.addEventListener("click", goinicio);

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".fila-aviso").forEach(fila => {
    fila.addEventListener("click", () => {
      const id = fila.dataset.id;
      const pagina  = Number(fila.dataset.page);
      console.log(id)
      window.location.href = `/listado_detalle/${id}?pagina=${pagina}`;
    });
  });
});