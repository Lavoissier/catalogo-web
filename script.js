let imagenes = [];
let index = 0;

function abrirModal(titulo, precio, imgs) {
    imagenes = imgs;
    index = 0;

    document.getElementById("modal").style.display = "block";
    document.getElementById("modalTitulo").innerText = titulo;
    document.getElementById("modalPrecio").innerText = precio;
    document.getElementById("modalImg").src = imagenes[index];
}

function cerrarModal() {
    document.getElementById("modal").style.display = "none";
}

function siguiente() {
    index = (index + 1) % imagenes.length;
    document.getElementById("modalImg").src = imagenes[index];
}

function anterior() {
    index = (index - 1 + imagenes.length) % imagenes.length;
    document.getElementById("modalImg").src = imagenes[index];
}
