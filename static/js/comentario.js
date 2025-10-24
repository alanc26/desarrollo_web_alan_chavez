document.addEventListener("DOMContentLoaded", () => {

    // incialmente cargamos los comentarios desde la db
    fetch(`/comentarios/${avisoId}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("Error en la respuesta del servidor");
            }
            return response.json();
        })
        .then(data => {
            const cont = document.getElementById("comentarios-container");
            cont.innerHTML = "";
            if (data.length === 0) {
                cont.innerHTML = "<p>No hay comentarios!</p>";
            } else {
                data.forEach(c => {
                    cont.innerHTML += `<p>${c.fecha} - <strong>${c.nombre}</strong><br>${c.texto}</p>
                    `;
                });
            }
        })
        .catch(() => {
            document.getElementById("comentarios-container").innerHTML = "<p>Error al cargar los comentarios.</p>";
        });
        

    // para agregar comentarios
    document.getElementById("btn-comentario").addEventListener("click", () => {
        const nombre = document.getElementById("nombre").value.trim();
        const texto = document.getElementById("texto").value.trim();
        const error = document.getElementById("msj-error");

        // validacion
        if (nombre.length < 3 || nombre.length > 80) {
            error.textContent = "Error en el largo del nombre";
            return;
        }
        if (texto.length < 5 || texto.length > 200) {
            error.textContent = "Error en el largo del texto";
            return;
        }
        error.textContent = ""; 

        fetch(`/agregar_comentario/${avisoId}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nombre, texto })
        })
        .then(response  => {
            if (!response.ok) {
                throw new Error("Error en la respuesta del servidor");
            }
            return response.json();
        })
        .then(resp => {
            if (resp.ok) {
                // caso primer comentario
                if (document.getElementById("comentarios-container").innerHTML === "<p>No hay comentarios.</p>"){
                    document.getElementById("comentarios-container").innerHTML = `<p>${resp.fecha} - <strong>${resp.nombre}</strong><br>${resp.texto}</p>`
                }
                // caso ya existian comentarios
                else{
                document.getElementById("comentarios-container").innerHTML = `<p>${resp.fecha} - <strong>${resp.nombre}</strong><br>${resp.texto}</p>` + document.getElementById("comentarios-container").innerHTML;
                document.getElementById("form-comentario").reset();
                }
            } else {
                error.textContent = resp.error;
            }
        })
        .catch(error => {
            error.textContent = "Error al enviar el comentario.";
        });
    });
});