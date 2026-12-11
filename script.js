// ================= DATOS INICIALES =================
const productos = [
  { id: 1, foto: "🍅", producto: "Tomates orgánicos (1 kg)", nombre: "Puesto Doña Rosa", precio: 2.50 },
  { id: 2, foto: "🥔", producto: "Papa amarilla fresca (1 kg)", nombre: "Agrícola San Juan", precio: 1.80 },
  { id: 3, foto: "🍞", producto: "Pan integral artesanal", nombre: "Panadería El Trigo", precio: 3.20 },
  { id: 4, foto: "🧀", producto: "Queso fresco de vaca", nombre: "Lácteos del Valle", precio: 5.50 }
];

// Estado inicial del carrito según lo solicitado: 9 elementos (10,90)
let carritoCantidad = 9;
let carritoTotal = 10.90;

let anuncios = [
  { id: 1, texto: "Anuncio 1: Oferta de tomates orgánicos hoy" },
  { id: 2, texto: "Anuncio 2: Pan recién horneado desde las 7:00 am" },
  { id: 3, texto: "Anuncio 3: Descuento especial para vecinos mayores" }
];

// ================= NAVEGACIÓN ENTRE PANTALLAS =================
function cambiarPantalla(nombre) {
  // Ocultar todas las pantallas y quitar estado activo del menú
  document.querySelectorAll('.screen').forEach(sec => sec.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

  // Mostrar la seleccionada
  document.getElementById('pantalla-' + nombre).classList.add('active');
  document.getElementById('nav-' + nombre).classList.add('active');
}

function mostrarAlerta(mensaje) {
  alert(mensaje);
}

// ================= PANTALLA 1: COMPRAR =================
function renderizarProductos(lista) {
  const contenedor = document.getElementById('lista-productos');
  contenedor.innerHTML = '';

  lista.forEach(item => {
    const div = document.createElement('div');
    div.className = 'product-item';
    div.innerHTML = `
      <div class="product-photo">${item.foto}</div>
      <div class="product-info">
        <div class="product-title">${item.producto}</div>
        <div class="product-sub">${item.nombre} — S/ ${item.precio.toFixed(2).replace('.', ',')}</div>
      </div>
      <button class="btn-accent" onclick="agregarAlCarrito(${item.precio})">Agregar al carrito</button>
    `;
    contenedor.appendChild(div);
  });
}

function filtrarProductos() {
  const texto = document.getElementById('buscador').value.toLowerCase();
  const filtrados = productos.filter(p =>
    p.producto.toLowerCase().includes(texto) || p.nombre.toLowerCase().includes(texto)
  );
  renderizarProductos(filtrados);
}

function agregarAlCarrito(precio) {
  carritoCantidad += 1;
  carritoTotal += precio;
  actualizarCarritoUI();
}

function actualizarCarritoUI() {
  document.getElementById('cart-count').textContent = carritoCantidad;
  document.getElementById('badge-carrito').textContent = carritoCantidad;
  document.getElementById('cart-total').textContent = carritoTotal.toFixed(2).replace('.', ',');
}

function verCarrito() {
  alert(`Resumen del Carrito:\n• Elementos: ${carritoCantidad}\n• Total a pagar: ${carritoTotal.toFixed(2).replace('.', ',')}`);
}

// ================= PANTALLA 3: ANUNCIOS =================
function renderizarAnuncios() {
  const contenedor = document.getElementById('lista-anuncios');
  contenedor.innerHTML = '';

  if (anuncios.length === 0) {
    contenedor.innerHTML = '<p>No hay anuncios publicados.</p>';
    return;
  }

  anuncios.forEach((anuncio, index) => {
    const div = document.createElement('div');
    div.className = 'ad-row';
    div.innerHTML = `
      <div class="ad-left">
        <span class="status-dot" title="Activo"></span>
        <span class="ad-text">${anuncio.texto}</span>
      </div>
      <div class="ad-actions">
        <button class="btn-icon-round" onclick="eliminarAnuncio(${index})" title="Eliminar">🗑️</button>
        <button class="btn-icon-round" onclick="editarAnuncio(${index})" title="Editar">✏️</button>
        <button class="btn-icon-round" onclick="verAnuncio(${index})" title="Ver">👁️</button>
      </div>
    `;
    contenedor.appendChild(div);
  });
}

function agregarAnuncio() {
  const nuevoTexto = prompt("Escribe el texto del nuevo anuncio:");
  if (nuevoTexto && nuevoTexto.trim() !== "") {
    const numero = anuncios.length + 1;
    anuncios.push({ id: Date.now(), texto: `Anuncio ${numero}: ${nuevoTexto.trim()}` });
    renderizarAnuncios();
  }
}

function eliminarAnuncio(index) {
  if (confirm("¿Seguro que deseas eliminar este anuncio?")) {
    anuncios.splice(index, 1);
    renderizarAnuncios();
  }
}

function editarAnuncio(index) {
  const editado = prompt("Editar anuncio:", anuncios[index].texto);
  if (editado && editado.trim() !== "") {
    anuncios[index].texto = editado.trim();
    renderizarAnuncios();
  }
}

function verAnuncio(index) {
  alert("Vista previa del anuncio (Estado: Activo)\n\n" + anuncios[index].texto);
}

// ================= INICIALIZAR =================
renderizarProductos(productos);
renderizarAnuncios();
