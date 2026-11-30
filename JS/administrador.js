if (sessionStorage.getItem("rol") !== "admin") {
    window.location.href = "index.html";
}

const listaPendientes = document.getElementById("listaPendientes");

function mostrarPendientes() {
    let anuncios = JSON.parse(localStorage.getItem("anunciosMercado")) || [];

    listaPendientes.innerHTML = "";

    anuncios.forEach(function (anuncio, index) {
        if (anuncio.estado === "pendiente" || anuncio.estado === "aprobado" || anuncio.estado === "rechazado") {
            listaPendientes.innerHTML += `
                <div>
                    <h3>${anuncio.material}</h3>
                    <p>Tipo: ${anuncio.tipo}</p>
                    <p>Cantidad: ${anuncio.cantidad}</p>
                    <p>Fábrica: ${anuncio.fabrica}</p>

                    ${anuncio.estado === "pendiente" ? `
    <button onclick="cambiarEstado(${index}, 'aprobado')">
        Aprobar
    </button>

    <button onclick="cambiarEstado(${index}, 'rechazado')">
        Rechazar
    </button>
` : `<p>Estado: ${anuncio.estado}</p>`}
                </div>
            `;
        }
    });
}
function cambiarEstado(index, nuevoEstado) {
    let anuncios = JSON.parse(localStorage.getItem("anunciosMercado")) || [];

    anuncios[index].estado = nuevoEstado;

    localStorage.setItem("anunciosMercado", JSON.stringify(anuncios));

    mostrarPendientes();
}
mostrarPendientes();

document.getElementById("btnCerrarSesion").addEventListener("click", function () {
    sessionStorage.clear();
    window.location.href = "index.html";
});