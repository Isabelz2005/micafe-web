// Base de datos de todos los productos de MICAFE con nombres y precios oficiales
const productos = [
  // --- CAFÉ Y FRAPPES ---
  {
    id: 1,
    nombre: "Espresso Clásico de la Casa",
    categoria: "cafe",
    precio: 7.00,
    descripcion: "Espresso intenso recién extraído con crema dorada y aroma característico de MI CAFÉ.",
    imagen: "img/CafeH.jpg"
  },
  {
    id: 2,
    nombre: "Americano con Crema",
    categoria: "cafe",
    precio: 8.50,
    descripcion: "Café americano suave con toque de crema que realza su cuerpo.",
    imagen: "img/AmericanoH.jpg"
  },
  {
    id: 3,
    nombre: "Frappé de Oreo",
    categoria: "cafe",
    precio: 14.00,
    descripcion: "Bebida fría batida con galleta Oreo, hielo y textura cremosa.",
    imagen: "img/FrappeOreoH.jpg"
  },
  {
    id: 4,
    nombre: "Frappé de Café Moca",
    categoria: "cafe",
    precio: 13.50,
    descripcion: "Frappé helado con café y chocolate, ideal para días cálidos.",
    imagen: "img/FrappeMocaH.jpg"
  },
  {
    id: 5,
    nombre: "Latte Frío Cremoso (Iced Latte)",
    categoria: "cafe",
    precio: 11.50,
    descripcion: "Espresso con leche fría y hielo, suave y refrescante.",
    imagen: "img/LatteFrioH.jpg"
  },
  {
    id: 6,
    nombre: "Latte Art Cisne",
    categoria: "cafe",
    precio: 12.00,
    descripcion: "Bebida de café con leche vaporizada y arte latte en forma de cisne.",
    imagen: "img/ArtCisneH.jpg"
  },
  {
    id: 7,
    nombre: "Latte Art Corazón",
    categoria: "cafe",
    precio: 11.50,
    descripcion: "Café con leche espumosa artesanal decorado con corazón.",
    imagen: "img/ArtCorazonH.jpg"
  },
  {
    id: 8,
    nombre: "Latte Art Rosetta (Espiga)",
    categoria: "cafe",
    precio: 12.00,
    descripcion: "Espresso con espuma sedosa y diseño tipo rosetta o espiga.",
    imagen: "img/ArtRosettaH.jpg"
  },
  {
    id: 9,
    nombre: "Latte Art Osito",
    categoria: "cafe",
    precio: 12.50,
    descripcion: "Latte artesanal de barista con detalle de osito en la espuma.",
    imagen: "img/ArtOsoH.jpg"
  },
  {
    id: 10,
    nombre: "Latte Art Tulipán",
    categoria: "cafe",
    precio: 12.00,
    descripcion: "Café con leche cremosa y vertido artístico en forma de tulipán.",
    imagen: "img/ArtTulipanH.jpeg"
  },

  // --- BEBIDAS E INFUSIONES ---
  {
    id: 11,
    nombre: "Té Verde Clásico",
    categoria: "bebidas",
    precio: 8.00,
    descripcion: "Infusión natural ligera y aromática de té verde.",
    imagen: "img/TeVerdeH.jpeg"
  },
  {
    id: 12,
    nombre: "Infusión de Frutos Rojos",
    categoria: "bebidas",
    precio: 9.00,
    descripcion: "Infusión frutal con notas vibrantes y dulces de frutos rojos.",
    imagen: "img/TeFrutosRojosH.jpeg"
  },
  {
    id: 13,
    nombre: "Té Chai Latte",
    categoria: "bebidas",
    precio: 11.00,
    descripcion: "Infusión especiada con leche caliente y aroma reconfortante.",
    imagen: "img/TeChaiLatteH.jpeg"
  },
  {
    id: 14,
    nombre: "Infusión de Manzanilla y Miel",
    categoria: "bebidas",
    precio: 8.50,
    descripcion: "Infusión suave de manzanilla endulzada naturalmente con miel.",
    imagen: "img/TeManzanillaH.jpeg"
  },
  {
    id: 15,
    nombre: "Té Helado de Limón (Iced Tea)",
    categoria: "bebidas",
    precio: 9.50,
    descripcion: "Bebida fría refrescante con toque cítrico de limón.",
    imagen: "img/TeHeladoLimonH.jpg"
  },

  // --- POSTRES ---
  {
    id: 16,
    nombre: "Torta de Chocolate Húmeda",
    categoria: "postres",
    precio: 12.00,
    descripcion: "Porción casera de torta de chocolate húmeda y de sabor intenso.",
    imagen: "img/TortaChocolateH.jpg"
  },
  {
    id: 17,
    nombre: "Pie de Limón",
    categoria: "postres",
    precio: 11.00,
    descripcion: "Base crocante con relleno cítrico de limón y merengue suave.",
    imagen: "img/PieLimonH.jpg"
  },
  {
    id: 18,
    nombre: "Brownie Clásico de Chocolate",
    categoria: "postres",
    precio: 9.50,
    descripcion: "Brownie casero de chocolate con centro suave y borde ligeramente crocante.",
    imagen: "img/BrownieH.jpg"
  },
  {
    id: 19,
    nombre: "Alfajores de Maicena con Manjar (Porción x2)",
    categoria: "postres",
    precio: 8.50,
    descripcion: "Porción de 2 alfajores de maicena rellenos con generoso manjarblanco.",
    imagen: "img/AlfajorMaicenaH.jpg"
  },
  {
    id: 20,
    nombre: "Cheesecake de Maracuyá",
    categoria: "postres",
    precio: 13.00,
    descripcion: "Postre cremoso con cobertura natural y refrescante de maracuyá.",
    imagen: "img/CheesecakeMaracuyaH.jpg"
  },

  // --- COMIDA CASERA ---
  {
    id: 21,
    nombre: "Sándwich Ciabatta con Jamón, Queso y Cebolla Caramelizada",
    categoria: "comida",
    precio: 14.50,
    descripcion: "Pan ciabatta con jamón, queso y cebolla caramelizada casera.",
    imagen: "img/SándwichCiabattaJamónQuesoCebollaH.jpg"
  },
  {
    id: 22,
    nombre: "Sándwich Mixto Grillado",
    categoria: "comida",
    precio: 11.50,
    descripcion: "Sándwich mixto dorado a la plancha con jamón y queso.",
    imagen: "img/SándwichMixtoGrilladoH.jpg"
  },
  {
    id: 23,
    nombre: "Croissant Relleno de Pollo y Papas al Hilo",
    categoria: "comida",
    precio: 14.00,
    descripcion: "Croissant horneado relleno de pollo casero y papas al hilo crocantes.",
    imagen: "img/CroissantRellenoPolloPapasHiloH.jpg"
  },
  {
    id: 24,
    nombre: "Tostadas con Palta y Huevo (Avocado Toast)",
    categoria: "comida",
    precio: 16.50,
    descripcion: "Tostadas artesanales acompañadas de palta fresca y huevo al gusto.",
    imagen: "img/TostadasPaltaHuevoH.jpg"
  },
  {
    id: 25,
    nombre: "Omelette Clásico de Jamón y Queso con Pan",
    categoria: "comida",
    precio: 15.50,
    descripcion: "Omelette casero de jamón y queso servido con pan fresco.",
    imagen: "img/OmeletteClásicoHuevosRevueltos-PanH.jpg"
  },

  // --- COMBOS PROMOCIONALES ---
  {
    id: 101,
    nombre: "Combo: Americano + Sándwich de Pollo",
    categoria: "comida",
    precio: 15.00,
    descripcion: "Promoción especial de desayuno.",
    imagen: "img/SandwichMixtoGrilladoH.jpg"
  },
  {
    id: 102,
    nombre: "Combo: 2 Cappuccinos + Torta de Chocolate",
    categoria: "postres",
    precio: 24.00,
    descripcion: "Promoción especial para compartir.",
    imagen: "img/TortaChocolateH.jpg"
  }
];

// Estado de la aplicación
let carrito = JSON.parse(localStorage.getItem("micafe_carrito")) || [];
let pedidosRegistrados = JSON.parse(localStorage.getItem("micafe_pedidos")) || [];
let categoriaActual = "todos";

// Referencias al DOM
const productsGrid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");
const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartDelivery = document.getElementById("cartDelivery");
const cartTotal = document.getElementById("cartTotal");
const clienteZona = document.getElementById("clienteZona");
const deliveryForm = document.getElementById("deliveryForm");
const adminModal = document.getElementById("adminModal");
const adminOrdersList = document.getElementById("adminOrdersList");
const adminBadge = document.getElementById("adminBadge");

// Inicializar aplicación
document.addEventListener("DOMContentLoaded", () => {
  renderizarCatalogo();
  actualizarCarritoUI();
  actualizarAdminUI();
});

// 1. Renderizar Catálogo con filtros y búsqueda dinámica
function renderizarCatalogo() {
  const textoBusqueda = searchInput.value.toLowerCase().trim();

  const filtrados = productos.filter((prod) => {
    // Ocultar combos de la grilla principal si se desea, o mostrarlos todos
    if (prod.id >= 100) return false;

    const coincideCategoria = categoriaActual === "todos" || prod.categoria === categoriaActual;
    const coincideTexto =
      prod.nombre.toLowerCase().includes(textoBusqueda) ||
      prod.descripcion.toLowerCase().includes(textoBusqueda);

    return coincideCategoria && coincideTexto;
  });

  if (filtrados.length === 0) {
    productsGrid.innerHTML = `<p>No se encontraron productos con ese criterio de búsqueda.</p>`;
    return;
  }

  productsGrid.innerHTML = filtrados
    .map(
      (prod) => `
      <article class="product-card">
        <img src="${prod.imagen}" alt="${prod.nombre}" class="product-img">
        <div class="product-body">
          <span class="product-cat">${formatearCategoria(prod.categoria)}</span>
          <h3 class="product-title">${prod.nombre}</h3>
          <p class="product-desc">${prod.descripcion}</p>
          <div class="product-footer">
            <span class="product-price">S/ ${prod.precio.toFixed(2)}</span>
            <button class="btn-primary btn-sm" onclick="agregarProducto(${prod.id})">+ Agregar</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function formatearCategoria(cat) {
  const nombres = {
    cafe: "Café Orgánico",
    comida: "Comida Casera",
    postres: "Postres",
    bebidas: "Bebidas"
  };
  return nombres[cat] || cat;
}

// Eventos de filtros y buscador
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    categoriaActual = btn.dataset.category;
    renderizarCatalogo();
  });
});

searchInput.addEventListener("input", renderizarCatalogo);

// 2. Funciones del Carrito de Compras
function agregarProducto(id) {
  const producto = productos.find((p) => p.id === id);
  if (!producto) return;

  const itemExistente = carrito.find((item) => item.id === id);
  if (itemExistente) {
    itemExistente.cantidad += 1;
  } else {
    carrito.push({ ...producto, cantidad: 1 });
  }

  guardarCarrito();
  actualizarCarritoUI();
  mostrarToast(`"${producto.nombre}" agregado al carrito`);
}

function cambiarCantidad(id, cambio) {
  const item = carrito.find((p) => p.id === id);
  if (!item) return;

  item.cantidad += cambio;
  if (item.cantidad <= 0) {
    carrito = carrito.filter((p) => p.id !== id);
  }

  guardarCarrito();
  actualizarCarritoUI();
}

function guardarCarrito() {
  localStorage.setItem("micafe_carrito", JSON.stringify(carrito));
}

function obtenerCostoDelivery() {
  const zona = clienteZona.value;
  if (zona === "Recojo en tienda" || carrito.length === 0) return 0;
  if (zona === "Delicias de Villa" || zona === "") return 3.0;
  return 4.0;
}

function actualizarCarritoUI() {
  const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  cartCount.textContent = totalItems;

  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p style="color:#6b5b52; text-align:center;">Tu carrito está vacío. ¡Elige algo rico del catálogo!</p>`;
  } else {
    cartItemsContainer.innerHTML = carrito
      .map(
        (item) => `
        <div class="cart-item">
          <div class="cart-item-info">
            <h4>${item.nombre}</h4>
            <span>S/ ${item.precio.toFixed(2)} c/u</span>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="cambiarCantidad(${item.id}, -1)">-</button>
            <span>${item.cantidad}</span>
            <button class="qty-btn" onclick="cambiarCantidad(${item.id}, 1)">+</button>
          </div>
        </div>
      `
      )
      .join("");
  }

  const subtotal = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  const delivery = obtenerCostoDelivery();
  const total = subtotal + delivery;

  cartSubtotal.textContent = `S/ ${subtotal.toFixed(2)}`;
  cartDelivery.textContent = `S/ ${delivery.toFixed(2)}`;
  cartTotal.textContent = `S/ ${total.toFixed(2)}`;
}

clienteZona.addEventListener("change", actualizarCarritoUI);

// Abrir / Cerrar Carrito
document.getElementById("btnAbrirCarrito").addEventListener("click", () => {
  cartSidebar.classList.add("open");
  cartOverlay.classList.remove("hidden");
});

function cerrarCarrito() {
  cartSidebar.classList.remove("open");
  cartOverlay.classList.add("hidden");
}

document.getElementById("btnCerrarCarrito").addEventListener("click", cerrarCarrito);
cartOverlay.addEventListener("click", cerrarCarrito);

// 3. Módulo de Pedidos para Delivery
deliveryForm.addEventListener("submit", (e) => {
  e.preventDefault();

  if (carrito.length === 0) {
    alert("Por favor, agrega al menos un producto al carrito antes de confirmar tu pedido.");
    return;
  }

  const subtotal = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  const delivery = obtenerCostoDelivery();

  const nuevoPedido = {
    id: "PED-" + Math.floor(1000 + Math.random() * 9000),
    fecha: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    cliente: document.getElementById("clienteNombre").value.trim(),
    telefono: document.getElementById("clienteTelefono").value.trim(),
    zona: clienteZona.value,
    direccion: document.getElementById("clienteDireccion").value.trim(),
    pago: document.getElementById("metodoPago").value,
    productos: [...carrito],
    total: (subtotal + delivery).toFixed(2),
    estado: "Pendiente"
  };

  pedidosRegistrados.unshift(nuevoPedido);
  localStorage.setItem("micafe_pedidos", JSON.stringify(pedidosRegistrados));

  // Limpiar carrito y formulario
  carrito = [];
  guardarCarrito();
  actualizarCarritoUI();
  actualizarAdminUI();
  deliveryForm.reset();
  cerrarCarrito();

  alert(`¡Pedido ${nuevoPedido.id} confirmado con éxito!\nGracias ${nuevoPedido.cliente}, estamos preparando tu orden en MICAFE.`);
});

// 4. Vista Administrativa Básica para el Personal de MICAFE
document.getElementById("btnAdminToggle").addEventListener("click", () => {
  adminModal.classList.remove("hidden");
  actualizarAdminUI();
});

document.getElementById("btnCerrarAdmin").addEventListener("click", () => {
  adminModal.classList.add("hidden");
});

function actualizarAdminUI() {
  const pendientes = pedidosRegistrados.filter((p) => p.estado !== "Entregado").length;
  const hayEntregados = pedidosRegistrados.some((p) => p.estado === "Entregado");
  adminBadge.textContent = pendientes;

  if (pedidosRegistrados.length === 0) {
    adminOrdersList.innerHTML = `<p>Aún no hay pedidos registrados en esta sesión.</p>`;
    return;
  }

  const botonLimpiarTodos = hayEntregados
    ? `<div style="display:flex; justify-content:flex-end; margin-bottom:12px;">
         <button class="btn-sm" style="background:#fdecea; color:#b71c1c; border:1px solid #ef9a9a; border-radius:6px; cursor:pointer; font-weight:600;" onclick="limpiarPedidosEntregados()">
           🧹 Limpiar entregados
         </button>
       </div>`
    : "";

  const tarjetasPedidos = pedidosRegistrados
    .map(
      (ped, index) => `
      <div class="order-card">
        <div class="order-card-header">
          <strong>${ped.id} - ${ped.cliente} (${ped.hora || ped.fecha})</strong>
          <span class="status-badge">${ped.estado}</span>
        </div>
        <p><strong>Tel:</strong> ${ped.telefono} | <strong>Zona:</strong> ${ped.zona}</p>
        <p><strong>Dirección:</strong> ${ped.direccion} | <strong>Pago:</strong> ${ped.pago}</p>
        <p><strong>Detalle:</strong> ${ped.productos.map((p) => `${p.cantidad}x ${p.nombre}`).join(", ")}</p>
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-top:10px;">
          <strong>Total: S/ ${ped.total}</strong>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button class="btn-sm" style="border:1px solid #cbbba8; background:#fff; border-radius:6px; cursor:pointer;" onclick="cambiarEstadoPedido(${index}, 'En preparación')">Preparando</button>
            <button class="btn-primary btn-sm" onclick="cambiarEstadoPedido(${index}, 'Entregado')">Marcar Entregado</button>
            ${
              ped.estado === "Entregado"
                ? `<button class="btn-sm" style="background:#c62828; color:#fff; border:none; border-radius:6px; cursor:pointer; font-weight:600;" onclick="eliminarPedido(${index})">🗑 Limpiar</button>`
                : ""
            }
          </div>
        </div>
      </div>
    `
    )
    .join("");

  adminOrdersList.innerHTML = botonLimpiarTodos + tarjetasPedidos;
}

function cambiarEstadoPedido(index, nuevoEstado) {
  pedidosRegistrados[index].estado = nuevoEstado;
  localStorage.setItem("micafe_pedidos", JSON.stringify(pedidosRegistrados));
  actualizarAdminUI();
}

function eliminarPedido(index) {
  pedidosRegistrados.splice(index, 1);
  localStorage.setItem("micafe_pedidos", JSON.stringify(pedidosRegistrados));
  actualizarAdminUI();
  mostrarToast("Pedido entregado eliminado de la lista");
}

function limpiarPedidosEntregados() {
  pedidosRegistrados = pedidosRegistrados.filter((p) => p.estado !== "Entregado");
  localStorage.setItem("micafe_pedidos", JSON.stringify(pedidosRegistrados));
  actualizarAdminUI();
  mostrarToast("Pedidos entregados limpiados");
}

// Notificación visual rápida
function mostrarToast(mensaje) {
  const toast = document.getElementById("toast");
  toast.textContent = mensaje;
  toast.classList.remove("hidden");
  setTimeout(() => {
    toast.classList.add("hidden");
  }, 2200);
}