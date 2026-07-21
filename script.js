// ============================
// CARRITO DE COMPRAS
// ============================

// Cargar carrito desde localStorage o inicializar vacío
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Agregar un producto al carrito
function agregarCarrito(nombreProducto, precio) {
    const producto = { nombre: nombreProducto, precio: precio };
    carrito.push(producto);

  // Guardar en localStorage para persistir entre páginas
    localStorage.setItem("carrito", JSON.stringify(carrito));

    alert(`¡${nombreProducto} fue agregado al carrito!`);
    console.log("Estado actual del carrito:", carrito);
}

// Renderizar la lista de productos en carrito.html
function mostrarCarrito() {
    const listaCarrito = document.getElementById("lista-carrito");
    const totalPrecio = document.getElementById("total-precio");    
    if (!listaCarrito || !totalPrecio) return;  
    listaCarrito.innerHTML = "";
    let total = 0;  
    if (carrito.length === 0) {
        listaCarrito.innerHTML = '<tr><td colspan="3">El carrito está vacío.</td></tr>';
        totalPrecio.innerText = "$0 COP";
        return;
    }   
    carrito.forEach((producto, index) => {
    total += producto.precio;

    const fila = document.createElement("tr");
    fila.innerHTML = `
        <td>${producto.nombre}</td>
        <td>$${producto.precio.toLocaleString("es-CO")} COP</td>
        <td><button onclick="eliminarDelCarrito(${index})">❌ Eliminar</button></td>
    `;
    listaCarrito.appendChild(fila);
    });

    totalPrecio.innerText = `$${total.toLocaleString("es-CO")} COP`;
}

// Eliminar un producto individual por índice
function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
}

// Vaciar todo el carrito
function vaciarCarrito() {
    if (carrito.length === 0) return;

    carrito = [];
    localStorage.removeItem("carrito");
    mostrarCarrito();
}

// Finalizar el proceso de compra
function finalizarCompra() {
    if (carrito.length === 0) {
    alert("Tu carrito está vacío.");
    return;
    }

    alert("¡Gracias por tu compra en Urban Shoes!");
    vaciarCarrito();
    window.location.href = "index.html";
}

// ============================
// EVENTOS AL CARGAR EL DOM
// ============================

document.addEventListener("DOMContentLoaded", () => {
  // Inicializar carrito si la vista contiene la tabla
    if (document.getElementById("lista-carrito")) {
    mostrarCarrito();
    }

  // Manejo de Inicio de Sesión
    const formLogin = document.getElementById("form-login");
    if (formLogin) {
    formLogin.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("¡Inicio de sesión exitoso!");
        window.location.href = "index.html";
    });
    }

  // Manejo de Registro de Usuario
    const formRegistro = document.getElementById("form-registro");
    if (formRegistro) {
    formRegistro.addEventListener("submit", (e) => {
        e.preventDefault();

        const pass = document.getElementById("pass").value;
        const passConfirm = document.getElementById("pass-confirm").value;

        if (pass !== passConfirm) {
        alert("Las contraseñas no coinciden. Intenta de nuevo.");
        return;
        }

        alert("¡Usuario registrado con éxito!");
        window.location.href = "login.html";
    });
    }
});