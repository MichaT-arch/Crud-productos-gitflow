let productos = JSON.parse(localStorage.getItem("productos")) || [];

const form = document.getElementById("producto-form");
const inputId = document.getElementById("producto-id");
const inputNombre = document.getElementById("nombre");
const inputPrecio = document.getElementById("precio");
const inputStock = document.getElementById("stock");
const btnGuardar = document.getElementById("btn-guardar");
const btnCancelar = document.getElementById("btn-cancelar");
const mensajeError = document.getElementById("mensaje-error");
const listaProductos = document.getElementById("lista-productos");
const inputBuscador = document.getElementById("buscador");
const btnLimpiarBusqueda = document.getElementById("btn-limpiar-busqueda");
const contadorResultados = document.getElementById("contador-resultados");
let terminoBusqueda = "";

function guardarEnStorage() {
  localStorage.setItem("productos", JSON.stringify(productos));
}

function validarDatos(nombre, precio, stock) {
  mensajeError.textContent = "";

  if (!nombre || nombre.trim().length < 2) {
    mensajeError.textContent = "El nombre debe tener al menos 2 caracteres.";
    return false;
  }

  if (Number.isNaN(precio) || precio <= 0) {
    mensajeError.textContent = "El precio debe ser un número mayor que 0.";
    return false;
  }

  if (Number.isNaN(stock) || stock < 0) {
    mensajeError.textContent = "El stock debe ser un número entero mayor o igual a 0.";
    return false;
  }

  return true;
}

function crearProducto(nombre, precio, stock) {
  const nuevoProducto = {
    id: Date.now(),
    nombre,
    precio,
    stock
  };
  productos.push(nuevoProducto);
  guardarEnStorage();
  cancelarEdicion();
  renderizarProductos();
}

function renderizarProductos() {
  const filtrados = productos.filter((p) =>
    p.nombre.toLowerCase().includes(terminoBusqueda.toLowerCase())
  );

  if (terminoBusqueda) {
    contadorResultados.textContent = `Mostrando ${filtrados.length} de ${productos.length} productos.`;
    btnLimpiarBusqueda.classList.remove("hidden");
  } else {
    contadorResultados.textContent =
      productos.length > 0 ? `Total de productos: ${productos.length}` : "";
    btnLimpiarBusqueda.classList.add("hidden");
  }

  if (filtrados.length === 0) {
    const mensajeVacio = terminoBusqueda
      ? `No se encontraron productos que coincidan con "${terminoBusqueda}".`
      : "No hay productos registrados.";

    listaProductos.innerHTML = `
      <tr>
        <td colspan="5" class="empty">${mensajeVacio}</td>
      </tr>`;
    return;
  }

  listaProductos.innerHTML = filtrados
    .map(
      (p) => `
      <tr>
        <td>${p.id}</td>
        <td>${p.nombre}</td>
        <td>RD$ ${p.precio.toFixed(2)}</td>
        <td>${p.stock}</td>
        <td>
          <button type="button" class="edit" onclick="cargarEnFormulario(${p.id})">Editar</button>
          <button type="button" class="delete" onclick="eliminarProducto(${p.id})">Eliminar</button>
        </td>
      </tr>`
    )
    .join("");
}

function cargarEnFormulario(id) {
  const producto = productos.find((p) => p.id === id);
  if (!producto) return;

  inputId.value = producto.id;
  inputNombre.value = producto.nombre;
  inputPrecio.value = producto.precio;
  inputStock.value = producto.stock;
  btnGuardar.textContent = "Actualizar producto";
  btnCancelar.classList.remove("hidden");
  mensajeError.textContent = "";
}

function actualizarProducto(id, nombre, precio, stock) {
  const indice = productos.findIndex((p) => p.id === id);
  if (indice === -1) return;

  productos[indice] = { id, nombre, precio, stock };
  guardarEnStorage();
  cancelarEdicion();
  renderizarProductos();
}

function cancelarEdicion() {
  form.reset();
  inputId.value = "";
  btnGuardar.textContent = "Agregar producto";
  btnCancelar.classList.add("hidden");
  mensajeError.textContent = "";
}

function eliminarProducto(id) {
  const confirmar = confirm("¿Seguro que deseas eliminar este producto?");
  if (!confirmar) return;

  productos = productos.filter((p) => p.id !== id);
  guardarEnStorage();

  if (Number(inputId.value) === id) {
    cancelarEdicion();
  }
  renderizarProductos();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = inputNombre.value;
  const precio = parseFloat(inputPrecio.value);
  const stock = parseInt(inputStock.value, 10);

  if (!validarDatos(nombre, precio, stock)) return;

  if (inputId.value) {
    actualizarProducto(Number(inputId.value), nombre.trim(), precio, stock);
  } else {
    crearProducto(nombre.trim(), precio, stock);
  }
});

btnCancelar.addEventListener("click", cancelarEdicion);
inputBuscador.addEventListener("input", (e) => {
  terminoBusqueda = e.target.value.trim();
  renderizarProductos();
});

btnLimpiarBusqueda.addEventListener("click", () => {
  inputBuscador.value = "";
  terminoBusqueda = "";
  renderizarProductos();
  inputBuscador.focus();
});

renderizarProductos();