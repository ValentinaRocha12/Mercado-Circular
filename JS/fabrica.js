if (sessionStorage.getItem("rol") !== "fabrica") {
    window.location.href = "index.html";
}

let anuncios = JSON.parse(localStorage.getItem("anunciosMercado")) || [];

const formulario = document.getElementById("formAnuncio");
const tipo = document.getElementById("tipo");
const material = document.getElementById("material");
const cantidad = document.getElementById("cantidad");

formulario.addEventListener("submit", function (event) {
    event.preventDefault();
    if (material.value === "" || cantidad.value === "" || cantidad.value <= 0) {
    alert("Completa los datos");
    return;
}
    const nuevoAnuncio = {
        tipo: tipo.value,
        material: material.value,
        cantidad: cantidad.value,
        fabrica: sessionStorage.getItem("usuario"),
        estado: "pendiente"
    };

    anuncios.push(nuevoAnuncio);
    localStorage.setItem("anunciosMercado", JSON.stringify(anuncios));
    alert("Anuncio publicado correctamente. Espera la aprobación del administrador.");
    formulario.reset();
});

const listaAnuncios=document.getElementById("listaAnuncios");

function mostrarAnuncios() {
    listaAnuncios.innerHTML = "";

    anuncios.forEach(function (anuncio) {
        if (anuncio.estado === "aprobado" && anuncio.fabrica !== sessionStorage.getItem("usuario")) {
            listaAnuncios.innerHTML += `
                <div>
                    <h3>${anuncio.material}</h3>
                    <p>Tipo: ${anuncio.tipo}</p>
                    <p>Cantidad: ${anuncio.cantidad}</p>
                    <p>Fábrica: ${anuncio.fabrica}</p>
                </div>
            `;
        }
    });
}

mostrarAnuncios();

document.getElementById("btnCerrarSesion").addEventListener("click", function() {
    sessionStorage.clear();
    window.location.href = "index.html";
});