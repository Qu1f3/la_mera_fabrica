// Cambia este número por el WhatsApp real de La Mera Fábrica.
// Usa código de país sin signos ni espacios. Ejemplo Honduras: 50499999999.
const WHATSAPP_NUMBER = "50433136649";

// Edita estas categorías si deseas agregar o quitar filtros.
const categorias = ["Todos", "Liso", "Granito", "Maya", "Acera", "Espiral", "Palmera"];

const PRODUCT_SIZE = "25 x 25 cm";

// Catálogo editable. Las variantes son vistas del mismo mosaico instalado, no medidas distintas.
const productos = [
  {
    nombre: "Liso Gris",
    categoria: "Liso",
    variantes: [
      { medida: "1x1", imagen: "assets/productos/liso-gris-1x1.png" },
      { medida: "2x2", imagen: "assets/productos/liso-gris-2x2.png" },
    ],
  },
  {
    nombre: "Liso Rojo",
    categoria: "Liso",
    variantes: [
      { medida: "1x1", imagen: "assets/productos/liso-rojo-1x1.png" },
      { medida: "2x2", imagen: "assets/productos/liso-rojo-2x2.png" },
    ],
  },
  {
    nombre: "Liso Amarillo",
    categoria: "Liso",
    variantes: [
      { medida: "1x1", imagen: "assets/productos/liso-amarillo-1x1.png" },
      { medida: "2x2", imagen: "assets/productos/liso-amarillo-2x2.png" },
    ],
  },
  {
    nombre: "Liso Negro",
    categoria: "Liso",
    variantes: [
      { medida: "1x1", imagen: "assets/productos/liso-negro-1x1.png" },
      { medida: "2x2", imagen: "assets/productos/liso-negro-2x2.png" },
    ],
  },
  {
    nombre: "Maya Roja Pringa Blanca y Negra",
    categoria: "Maya",
    variantes: [
      { medida: "1x1", imagen: "assets/productos/maya-roja-pringa-blanca-negra-1x1.png" },
      { medida: "2x2", imagen: "assets/productos/maya-roja-pringa-blanca-negra-2x2.png" },
    ],
  },
  {
    nombre: "Maya Gris Pringa Blanca y Azul",
    categoria: "Maya",
    variantes: [
      { medida: "1x1", imagen: "assets/productos/maya-gris-pringa-blanca-azul-1x1.png" },
      { medida: "2x2", imagen: "assets/productos/maya-gris-pringa-blanca-azul-2x2.png" },
    ],
  },
  {
    nombre: "Acera Palmera Verde Pringa Blanca y Negra",
    categoria: "Acera",
    variantes: [
      { medida: "1x1", imagen: "assets/productos/acera-palmera-verde-pringa-blanca-negra-1x1.png" },
      { medida: "2x2", imagen: "assets/productos/acera-palmera-verde-pringa-blanca-negra-2x2.png" },
      { medida: "4x4", imagen: "assets/productos/acera-palmera-verde-pringa-blanca-negra-4x4.png" },
    ],
  },
  {
    nombre: "Acera Roja",
    categoria: "Acera",
    variantes: [
      { medida: "1x1", imagen: "assets/productos/acera-roja-1x1.png" },
      { medida: "2x2", imagen: "assets/productos/acera-roja-2x2.png" },
    ],
  },
  {
    nombre: "Espiral Rojo Pringa Negra",
    categoria: "Espiral",
    variantes: [
      { medida: "1x1", imagen: "assets/productos/espiral-rojo-pringa-negra-1x1.png" },
      { medida: "2x2", imagen: "assets/productos/espiral-rojo-pringa-negra-2x2.png" },
      { medida: "4x4", imagen: "assets/productos/espiral-rojo-pringa-negra-4x4.png" },
    ],
  },
  {
    nombre: "Palmera Negra Pringa Blanca",
    categoria: "Palmera",
    variantes: [
      { medida: "1x1", imagen: "assets/productos/palmera-negra-pringa-blanca-1x1.png" },
      { medida: "2x2", imagen: "assets/productos/palmera-negra-pringa-blanca-2x2.png" },
      { medida: "4x4", imagen: "assets/productos/palmera-negra-pringa-blanca-4x4.png" },
    ],
  },
  {
    nombre: "Granito Negro Pringa Amarilla",
    categoria: "Granito",
    variantes: [
      { medida: "1x1", imagen: "assets/productos/granito-negro-pringa-amarilla-1x1.png" },
      { medida: "2x2", imagen: "assets/productos/granito-negro-pringa-amarilla-2x2.png" },
    ],
  },
  {
    nombre: "Granito Rojo Pringa Blanca y Amarilla",
    categoria: "Granito",
    variantes: [
      { medida: "1x1", imagen: "assets/productos/granito-rojo-pringa-blanca-amarilla-1x1.png" },
      { medida: "2x2", imagen: "assets/productos/granito-rojo-pringa-blanca-amarilla-2x2.png" },
    ],
  },
  {
    nombre: "Granito Verde Pringa Roja y Blanca",
    categoria: "Granito",
    variantes: [
      { medida: "1x1", imagen: "assets/productos/granito-verde-pringa-roja-blanca-1x1.png" },
      { medida: "2x2", imagen: "assets/productos/granito-verde-pringa-roja-blanca-2x2.png" },
    ],
  },
  {
    nombre: "Granito Negro Pringa Roja y Blanca",
    categoria: "Granito",
    variantes: [
      { medida: "1x1", imagen: "assets/productos/granito-negro-pringa-roja-blanca-1x1.png" },
      { medida: "2x2", imagen: "assets/productos/granito-negro-pringa-roja-blanca-2x2.png" },
    ],
  },
  {
    nombre: "Granito Gris Pringa Blanca y Verde Manzana",
    categoria: "Granito",
    variantes: [
      { medida: "1x1", imagen: "assets/productos/granito-gris-pringa-blanca-verde-manzana-1x1.png" },
      { medida: "2x2", imagen: "assets/productos/granito-gris-pringa-blanca-verde-manzana-2x2.png" },
    ],
  },
  {
    nombre: "Granito Gris Pringa Negra y Blanca",
    categoria: "Granito",
    variantes: [
      { medida: "1x1", imagen: "assets/productos/granito-gris-pringa-negra-blanca-1x1.png" },
      { medida: "2x2", imagen: "assets/productos/granito-gris-pringa-negra-blanca-2x2.png" },
    ],
  },
  {
    nombre: "Granito Gris Pringa Verde y Blanca",
    categoria: "Granito",
    variantes: [
      { medida: "1x1", imagen: "assets/productos/granito-gris-pringa-verde-blanca-1x1.png" },
      { medida: "2x2", imagen: "assets/productos/granito-gris-pringa-verde-blanca-2x2.png" },
    ],
  },
  {
    nombre: "Granito Rosado Pringa Blanca y Roja",
    categoria: "Granito",
    variantes: [
      { medida: "1x1", imagen: "assets/productos/granito-rosado-pringa-blanca-roja-1x1.png" },
      { medida: "2x2", imagen: "assets/productos/granito-rosado-pringa-blanca-roja-2x2.png" },
    ],
  },
  {
    nombre: "Granito Amarillo Pringa Blanca y Negra",
    categoria: "Granito",
    variantes: [
      { medida: "1x1", imagen: "assets/productos/granito-amarillo-pringa-blanca-negra-1x1.png" },
      { medida: "2x2", imagen: "assets/productos/granito-amarillo-pringa-blanca-negra-2x2.png" },
    ],
  },
];

const state = {
  categoria: "Todos",
  busqueda: "",
  variantesSeleccionadas: {},
};

const productGrid = document.querySelector("#productGrid");
const categoryFilter = document.querySelector("#categoryFilter");
const searchInput = document.querySelector("#searchInput");
const resultsCount = document.querySelector("#resultsCount");
const emptyState = document.querySelector("#emptyState");
const clearFilters = document.querySelector("#clearFilters");

function normalizarTexto(valor) {
  return valor
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function getDefaultVariantIndex(producto) {
  return 0;
}

function getSelectedVariant(producto, productIndex) {
  const selectedIndex = state.variantesSeleccionadas[productIndex] ?? getDefaultVariantIndex(producto);
  return producto.variantes[selectedIndex] || producto.variantes[0];
}

function crearMensajeWhatsapp(producto, medida) {
  return `Hola, estoy interesado en el producto ${producto.nombre}. ¿Me podría brindar más información?`;
}

function crearWhatsappUrl(mensaje) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
}

function crearBotonesCategoria() {
  categoryFilter.innerHTML = categorias
    .map(
      (categoria) => `
        <button class="${categoria === state.categoria ? "is-active" : ""}" type="button" data-category="${categoria}">
          ${categoria}
        </button>
      `
    )
    .join("");
}

function productoCoincide(producto) {
  const categoriaCoincide = state.categoria === "Todos" || producto.categoria === state.categoria;
  const busqueda = normalizarTexto(state.busqueda.trim());

  if (!categoriaCoincide) return false;
  if (!busqueda) return true;

  const vistas = producto.variantes.map((variante) => variante.medida).join(" ");
  const texto = normalizarTexto(
    `${producto.nombre} ${producto.categoria} ${PRODUCT_SIZE} ${vistas}`
  );

  return texto.includes(busqueda);
}

function renderizarCatalogo() {
  const productosFiltrados = productos
    .map((producto, index) => ({ ...producto, index }))
    .filter(productoCoincide);

  productGrid.innerHTML = productosFiltrados
    .map((producto) => {
      const variante = getSelectedVariant(producto, producto.index);
      const whatsappUrl = crearWhatsappUrl(crearMensajeWhatsapp(producto, variante.medida));

      return `
        <article class="product-card" data-product-index="${producto.index}">
          <div class="product-media">
            <img src="${variante.imagen}" alt="${producto.nombre} medida ${variante.medida}" loading="lazy" />
            <span class="category-pill">${producto.categoria}</span>
          </div>
          <div class="product-body">
            <h3>${producto.nombre}</h3>
            <p class="product-size">Medida: ${PRODUCT_SIZE}</p>
            <div class="measure-group">
              <p class="measure-label">Vista del mosaico</p>
              <div class="variant-list">
                ${producto.variantes
                  .map(
                    (item, variantIndex) => `
                      <button
                        class="variant-button ${item.medida === variante.medida ? "is-active" : ""}"
                        type="button"
                        data-product-index="${producto.index}"
                        data-variant-index="${variantIndex}"
                      >
                        ${item.medida}
                      </button>
                    `
                  )
                  .join("")}
              </div>
            </div>
            <a class="btn btn-whatsapp product-whatsapp" href="${whatsappUrl}" target="_blank" rel="noopener">
              <img class="whatsapp-icon" src="assets/icons/wa_icono.png" alt="" aria-hidden="true" />
              Cotizar por WhatsApp
            </a>
          </div>
        </article>
      `;
    })
    .join("");

  resultsCount.textContent = `${productosFiltrados.length} ${
    productosFiltrados.length === 1 ? "producto" : "productos"
  }`;
  emptyState.hidden = productosFiltrados.length > 0;
}

function renderizar() {
  crearBotonesCategoria();
  renderizarCatalogo();
}

function setGeneralWhatsappLinks() {
  const mensaje = "Hola, estoy interesado en el catálogo de mosaicos de La Mera Fábrica. ¿Me podría brindar más información?";
  const url = crearWhatsappUrl(mensaje);

  ["headerWhatsapp", "contactWhatsapp"].forEach((id) => {
    const element = document.getElementById(id);
    if (element) element.href = url;
  });
}

categoryFilter.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;

  state.categoria = button.dataset.category;
  renderizar();
});

searchInput.addEventListener("input", (event) => {
  state.busqueda = event.target.value;
  renderizarCatalogo();
});

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".variant-button");
  if (!button) return;

  state.variantesSeleccionadas[button.dataset.productIndex] = Number(button.dataset.variantIndex);
  renderizarCatalogo();
});

clearFilters.addEventListener("click", () => {
  state.categoria = "Todos";
  state.busqueda = "";
  searchInput.value = "";
  renderizar();
});

document.querySelector("#currentYear").textContent = new Date().getFullYear();
setGeneralWhatsappLinks();
renderizar();
