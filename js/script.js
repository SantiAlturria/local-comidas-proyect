// ==============================
// Selección de elementos
// ==============================
const productos = document.querySelectorAll(".producto");
const carritoItems = document.getElementById("items-carrito");
const totalEl = document.getElementById("total");
const detalleEl = document.getElementById("detalle-pedido");
const btnConfirmar = document.getElementById("btn-confirmar");
const btnEnviar = document.getElementById("btn-enviar");
const whatsNum = document.getElementById("whats-num");
const observaciones = document.getElementById("observaciones");

// Modal
const modal = document.getElementById("modal");
const modalNombre = document.getElementById("modal-nombre");
const modalPrecio = document.getElementById("modal-precio");
const modalCantidad = document.getElementById("modal-cantidad");
const modalObs = document.getElementById("modal-observacion");
const modalCancelar = document.getElementById("modal-cancelar");
const modalAgregar = document.getElementById("modal-agregar");

// ==============================
// Carrito
// ==============================
let carrito = [];
let productoSeleccionado = null;

// ==============================
// Funciones de carrito
// ==============================
function renderCarrito() {
  carritoItems.innerHTML = "";
  let total = 0;

  carrito.forEach((item, index) => {
    const subtotal = item.precio * item.cantidad;
    total += subtotal;

    const row = document.createElement("div");
    row.classList.add("cart-row");
    row.style.display = "grid";
    row.style.gridTemplateColumns = "2fr 1fr 1fr 1fr 0.5fr";
    row.style.alignItems = "center";

    row.innerHTML = `
      <span>${item.nombre}${item.observacion ? " ("+item.observacion+")" : ""}</span>
      <span>$${item.precio}</span>
      <span>${item.cantidad}</span>
      <span>$${subtotal}</span>
      <button class="btn" style="padding:2px 6px;">X</button>
    `;

    row.querySelector("button").addEventListener("click", () => {
      carrito.splice(index, 1);
      renderCarrito();
    });

    carritoItems.appendChild(row);
  });

  totalEl.innerText = `$${total}`;
}

// ==============================
// Eventos de productos
// ==============================
productos.forEach(prod => {
  prod.addEventListener("click", () => {
    const nombreEl = prod.querySelector("h3");
    const precioEl = prod.querySelector(".precio");

    if (!nombreEl || !precioEl) return;

    const nombre = nombreEl.innerText;
    const precio = parseInt(precioEl.innerText.replace("$", ""));

    productoSeleccionado = { nombre, precio };

    modalNombre.innerText = nombre;
    modalPrecio.innerText = `Precio: $${precio}`;
    modalCantidad.value = 1;
    modalObs.value = "";

    modal.style.display = "flex";
  });
});

// Cancelar modal
modalCancelar.addEventListener("click", () => {
  modal.style.display = "none";
});

// Agregar desde modal
modalAgregar.addEventListener("click", () => {
  if (!productoSeleccionado) return;

  const cantidad = parseInt(modalCantidad.value);
  if (isNaN(cantidad) || cantidad < 1) return;

  const obs = modalObs.value.trim();

  carrito.push({
    nombre: productoSeleccionado.nombre,
    precio: productoSeleccionado.precio,
    cantidad,
    observacion: obs
  });

  modal.style.display = "none";
  renderCarrito();
});

// ==============================
// Confirmar pedido
// ==============================
btnConfirmar.addEventListener("click", () => {
  if (carrito.length === 0) {
    alert("El carrito está vacío.");
    return;
  }

  let resumen = "Pedido:\n";
  carrito.forEach(item => {
    resumen += `${item.nombre} x${item.cantidad} - $${item.precio * item.cantidad}`;
    if (item.observacion) resumen += ` (${item.observacion})`;
    resumen += "\n";
  });
  resumen += `\nTotal: ${totalEl.innerText}`;

  if (observaciones && observaciones.value.trim() !== "") {
    resumen += `\n\nObservaciones generales: ${observaciones.value}`;
  }

  detalleEl.textContent = resumen;
  btnEnviar.disabled = false;
});

// ==============================
// Enviar por WhatsApp
// ==============================
btnEnviar.addEventListener("click", () => {
  if (!whatsNum) {
    alert("No se encontró el input de WhatsApp.");
    return;
  }

  const numero = whatsNum.value.trim();
  if (numero === "") {
    alert("Ingrese un número de WhatsApp válido.");
    return;
  }

  const mensaje = encodeURIComponent(detalleEl.textContent);
  const url = `https://wa.me/${numero}?text=${mensaje}`;
  window.open(url, "_blank");
});
