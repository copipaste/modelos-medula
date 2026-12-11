import { renderExtra } from './extras.js';
import { moduleGroups } from './modules.js';

const root = document.querySelector('#app');

const products = [
  { id: 'filtro', name: 'Filtro de aceite Corolla', sku: 'REP-1042', category: 'Motor y filtros', central: 48, norte: 12, taller: 4, reserved: 8, min: 20, price: 86, location: 'A3 · 02', status: 'normal' },
  { id: 'pastillas', name: 'Pastillas de freno delanteras', sku: 'FRE-2081', category: 'Frenos', central: 9, norte: 3, taller: 2, reserved: 4, min: 18, price: 235, location: 'B1 · 06', status: 'bajo' },
  { id: 'amortiguador', name: 'Amortiguador delantero', sku: 'SUS-3408', category: 'Suspensión', central: 6, norte: 0, taller: 1, reserved: 2, min: 12, price: 680, location: 'C2 · 01', status: 'critico' },
  { id: 'bateria', name: 'Batería 65 Ah', sku: 'ELE-1165', category: 'Eléctrico', central: 31, norte: 11, taller: 3, reserved: 5, min: 16, price: 790, location: 'D1 · 03', status: 'normal' },
  { id: 'sensor', name: 'Sensor ABS delantero', sku: 'ELE-2420', category: 'Eléctrico', central: 0, norte: 0, taller: 0, reserved: 0, min: 8, price: 420, location: '—', status: 'sin-stock' },
  { id: 'correa', name: 'Correa de distribución', sku: 'MOT-5521', category: 'Motor y filtros', central: 22, norte: 7, taller: 2, reserved: 3, min: 15, price: 315, location: 'A4 · 01', status: 'normal' },
];

const warehouses = [
  { id: 'central', name: 'Almacén central' },
  { id: 'norte', name: 'Sucursal Norte' },
  { id: 'taller', name: 'Taller' },
];
const reservedByWarehouse = {
  filtro: [6, 2, 0], pastillas: [2, 1, 1], amortiguador: [2, 0, 0],
  bateria: [3, 2, 0], sensor: [0, 0, 0], correa: [2, 1, 0],
};
const stockRecords = products.flatMap((product) => warehouses.map((warehouse, index) => {
  const physical = product[warehouse.id];
  const reserved = reservedByWarehouse[product.id][index];
  const available = physical - reserved;
  const minimum = index === 0 ? product.min : Math.max(1, Math.ceil(product.min * (index === 1 ? .3 : .15)));
  const status = physical === 0 ? 'sin-stock' : available <= minimum / 2 ? 'critico' : available < minimum ? 'bajo' : 'normal';
  return {
    id: `${product.id}-${warehouse.id}`, product, warehouse, physical, reserved, available, minimum, status,
    location: physical === 0 ? 'Sin definir' : index === 0 ? product.location : `${index === 1 ? 'N' : 'T'}${products.indexOf(product) + 1} · 01`,
    value: physical * product.price,
  };
}));

const concepts = {
  a: { name: 'Mesa de control', caption: 'Navegación lateral · detalle en panel · traspaso en modal', short: 'Familiar y directa' },
  b: { name: 'Flujo abierto', caption: 'Sidebar izquierdo · detalle y traspaso en páginas completas', short: 'Espacio para decidir' },
  c: { name: 'Contexto continuo', caption: 'Rail compacto · lista y contexto visibles · acciones a la derecha', short: 'Todo a la vista' },
  d: { name: 'Curva continua', caption: 'Sidebar flotante redondeado · componentes suaves · páginas completas', short: 'Todo con bordes suaves' },
  e: { name: 'Libro de stock', caption: 'Navegación y filtros a la izquierda · tabla densa', short: 'Datos de trabajo' },
  f: { name: 'Radar de alertas', caption: 'Sidebar izquierdo · productos agrupados por estado', short: 'Ver el riesgo' },
  g: { name: 'Mapa de almacenes', caption: 'Navegación y sedes a la izquierda · comparación', short: 'Ubicación primero' },
  h: { name: 'Consola nocturna', caption: 'Sidebar izquierdo · comandos rápidos · alta densidad', short: 'Operación intensiva' },
  i: { name: 'Lienzo modular', caption: 'Sidebar izquierdo · resumen y bloques de trabajo', short: 'Panorama de trabajo' },
  j: { name: 'Ruta guiada', caption: 'Sidebar izquierdo · prioridades · traspaso guiado', short: 'Avanzar con confianza' },
  k: { name: 'Arco operativo', caption: 'Sidebar oscuro redondeado · accesos en cuadrícula · formulario centrado', short: 'Redondeado y enfocado' },
};

const navDefaults = {
  a: ['operations', 'system'],
  b: ['commercial', 'operations', 'finance', 'intelligence', 'system'],
  c: [],
  d: ['operations'],
  e: ['operations'],
  f: ['operations'],
  g: ['operations'],
  h: ['operations'],
  i: ['operations'],
  j: ['operations'],
  k: ['operations'],
};

const iconPaths = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  boxes: '<path d="m12 2 8 4-8 4-8-4 8-4Z"/><path d="M4 6v10l8 4 8-4V6M12 10v10"/>',
  chart: '<path d="M3 3v18h18M7 16v-4m5 4V7m5 9v-7"/>',
  arrows: '<path d="M4 7h16m-4-4 4 4-4 4M20 17H4m4-4-4 4 4 4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  filter: '<path d="M4 7h16M7 12h10m-7 5h4"/><circle cx="8" cy="7" r="2"/><circle cx="15" cy="12" r="2"/>',
  alert: '<path d="m12 3 10 18H2L12 3Z"/><path d="M12 9v5m0 3h.01"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  back: '<path d="M20 12H4m6-6-6 6 6 6"/>',
  warehouse: '<path d="m3 9 9-6 9 6v12H3V9Z"/><path d="M8 21v-8h8v8M3 9h18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  document: '<path d="M6 3h9l4 4v14H6V3Z"/><path d="M15 3v5h4M9 13h7m-7 4h7"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>',
  users: '<path d="M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 20v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M2 3h2l2.4 12.4a2 2 0 0 0 2 1.6h11a2 2 0 0 0 2-1.6L23 7H5"/>',
  trophy: '<path d="M7 4h10v8a5 5 0 0 1-10 0V4ZM7 6H4v3a4 4 0 0 0 4 4m9-7h3v3a4 4 0 0 1-4 4M12 17v4m-4 0h8"/>',
  cash: '<circle cx="12" cy="12" r="9"/><path d="M15 8.5c-.7-.7-1.7-1-2.8-1-1.7 0-3 .8-3 2.2 0 3.1 5.8 1.2 5.8 4.4 0 1.4-1.3 2.4-3 2.4-1.1 0-2.2-.4-3-1.1M12 5v14"/>',
  calculator: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h2m4 0h2m-8 4h2m4 0h2m-8 4h2m4 0h2"/>',
  message: '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8A8.5 8.5 0 0 1 12.5 20a8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 12.5 3a8.5 8.5 0 0 1 8.5 8.5Z"/>',
  support: '<path d="M4 13v-2a8 8 0 0 1 16 0v2M4 13H2v5h3v-5H4Zm16 0h2v5h-3v-5h1ZM19 18a5 5 0 0 1-5 4h-2"/>',
  truck: '<path d="M3 5h11v12H3V5Zm11 4h4l3 3v5h-7V9Z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
  package: '<path d="m12 2 9 5-9 5-9-5 9-5ZM3 7v10l9 5 9-5V7M12 12v10"/>',
  folder: '<path d="M3 5h7l2 2h9v12H3V5Z"/><path d="M3 10h18"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18M8 14h3m3 0h3"/>',
  tool: '<path d="M15 6a5 5 0 0 0-6 6L3 18l3 3 6-6a5 5 0 0 0 6-6l-3 3-3-3 3-3Z"/>',
  receipt: '<path d="M5 3h14v18l-3-2-4 2-4-2-3 2V3Z"/><path d="M8 8h8m-8 4h8m-8 4h5"/>',
  repeat: '<path d="M4 7h14l-3-3m3 3-3 3M20 17H6l3-3m-3 3 3 3"/>',
  wallet: '<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 9h18m-4 5h2"/>',
  shield: '<path d="m12 2 8 3v6c0 5-3.4 8.3-8 11-4.6-2.7-8-6-8-11V5l8-3Z"/><path d="m9 12 2 2 4-4"/>',
};

const icon = (name, size = 18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.grid}</svg>`;
const brandBase = '/brand';
function medulaBrand(color = 'black', compact = false) {
  const suffix = color === 'white' ? '-white' : '';
  return `<span class="medula-brand${compact ? ' medula-brand-compact' : ''}" role="img" aria-label="Medula ERP"><img class="medula-brand-icon" src="${brandBase}/logo-medula-icon${suffix}.png" alt="" /><img class="medula-brand-wordmark" src="${brandBase}/logo-medula-wordmark${suffix}.png" alt="" /></span>`;
}
const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const number = (value) => new Intl.NumberFormat('es-BO').format(value);
const money = (value) => `Bs ${new Intl.NumberFormat('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value)}`;
const total = (product) => product.central + product.norte + product.taller;
const available = (product) => total(product) - product.reserved;
const statusText = { normal: 'Normal', bajo: 'Stock bajo', critico: 'Crítico', 'sin-stock': 'Sin stock' };
const status = (product) => `<span class="status status-${product.status}"><span class="status-dot"></span>${statusText[product.status]}</span>`;
const selectedProduct = () => products.find((product) => product.id === state.product) || products[1];
const selectedTransferProduct = () => products.find((product) => product.id === state.transferProduct);
const selectedAvailable = () => stockRecords.find((record) => record.product.id === state.transferProduct && record.warehouse.id === state.from)?.available ?? 0;
const currentWarehouse = () => state.concept === 'g' ? state.warehouse : state.warehouseFilter;
const scopedRecords = () => stockRecords.filter((record) => {
  const query = state.search.trim().toLocaleLowerCase();
  const location = state.recordLocations[record.id] ?? record.location;
  return (!query || `${record.product.name} ${record.product.sku} ${record.warehouse.name} ${location}`.toLocaleLowerCase().includes(query))
    && (currentWarehouse() === 'all' || record.warehouse.id === currentWarehouse());
});
const filteredRecords = () => scopedRecords().filter((record) => state.status === 'all'
  || (state.status === 'attention' && ['bajo', 'critico'].includes(record.status))
  || (state.status === 'normal' && record.status === 'normal')
  || (state.status === 'empty' && record.status === 'sin-stock'));
const filteredProducts = () => products.filter((product) => {
  const matchesText = !state.search || `${product.name} ${product.sku} ${product.category} ${warehouses.map((warehouse) => warehouse.name).join(' ')} ${stockRecords.filter((record) => record.product.id === product.id).map((record) => state.recordLocations[record.id] ?? record.location).join(' ')}`.toLocaleLowerCase().includes(state.search.toLocaleLowerCase());
  const matchesStatus = state.status === 'all' || product.status === state.status || (state.status === 'attention' && ['bajo', 'critico'].includes(product.status)) || (state.status === 'empty' && product.status === 'sin-stock');
  return matchesText && matchesStatus;
});

const params = new URLSearchParams(location.search);
const state = {
  switcherOpen: false,
  concept: concepts[params.get('design')] ? params.get('design') : 'a',
  view: ['stock', 'detail', 'transfer'].includes(params.get('view')) ? params.get('view') : 'stock',
  product: 'pastillas',
  transferProduct: '',
  search: '',
  status: 'all',
  warehouseFilter: 'all',
  recordLocations: {},
  themeChoice: 'system',
  detailTab: 'stock',
  demoMessage: '',
  from: 'central',
  to: 'norte',
  quantity: '',
  note: '',
  submitted: false,
  attempted: false,
  warehouse: 'central',
  step: 1,
  moduleSearch: '',
  navOpen: [...navDefaults[concepts[params.get('design')] ? params.get('design') : 'a']],
  navFlyout: null,
  navSearchOpen: false,
};

function setView(view) {
  const previousView = state.view;
  state.view = view;
  state.submitted = false;
  state.attempted = false;
  state.step = 1;
  state.detailTab = 'stock';
  state.demoMessage = '';
  if (view === 'transfer' && previousView !== 'transfer') {
    state.transferProduct = previousView === 'detail' ? state.product : '';
    state.quantity = '';
    state.note = '';
  }
  render();
  if (state.concept === 'a' && view !== 'stock') requestAnimationFrame(() => root.querySelector('[data-dialog-start]')?.focus());
}

function floatingSwitcher() {
  const concept = concepts[state.concept];
  return `${state.switcherOpen ? '<div class="lab-switcher-dismiss" data-action="close-switcher" aria-hidden="true"></div>' : ''}
    <div class="lab-switcher">
      <button type="button" class="lab-switcher-trigger" data-action="toggle-switcher" aria-expanded="${state.switcherOpen}" ${state.switcherOpen ? 'aria-controls="lab-switcher-panel"' : ''} aria-label="Cambiar interfaz: ${concept.name}, ${state.view === 'detail' ? 'Producto' : state.view === 'transfer' ? 'Traspaso' : 'Stock'}">${icon('grid', 16)}<span>Diseños</span><b>${state.concept.toUpperCase()}</b>${icon('down', 14)}</button>
      ${state.switcherOpen ? `<section id="lab-switcher-panel" class="lab-switcher-panel" aria-label="Comparar interfaces">
        <div class="lab-switcher-head"><div><strong>Explorar interfaces</strong><span>11 diseños · 3 vistas · datos de ejemplo</span></div><button type="button" class="lab-switcher-close" data-action="close-switcher" aria-label="Cerrar selector">${icon('close', 17)}</button></div>
        <div class="lab-switcher-current"><strong>${concept.name}</strong><span>${concept.caption}</span></div>
        <div class="lab-switcher-label">Vista</div>
        <div class="lab-switcher-views" role="group" aria-label="Elegir vista">${[['stock', 'Stock'], ['detail', 'Producto'], ['transfer', 'Traspaso']].map(([key, label]) => `<button type="button" class="${state.view === key ? 'active' : ''}" data-switcher-view="${key}" aria-pressed="${state.view === key}">${label}</button>`).join('')}</div>
        <div class="lab-switcher-label">Diseño</div>
        <div class="lab-switcher-grid" role="group" aria-label="Elegir diseño">${Object.entries(concepts).map(([key, item]) => `<button type="button" class="${state.concept === key ? 'active' : ''}" data-concept="${key}" aria-pressed="${state.concept === key}" title="${item.caption}"><small>${key.toUpperCase()}</small><span>${item.name}</span></button>`).join('')}</div>
      </section>` : ''}
    </div>`;
}

function setSwitcherOpen(open) {
  state.switcherOpen = open;
  render();
  root.querySelector(open ? '.lab-switcher-close' : '.lab-switcher-trigger')?.focus({ preventScroll: true });
}

function inventoryChrome() {
  const sections = [
    ['Stock', 'boxes'], ['Movimientos', 'arrows'], ['Transferencias', 'truck'],
    ['Kardex', 'document'], ['Ajustes', 'settings'], ['Conteos', 'check'],
    ['Almacenes', 'warehouse'], ['Alertas', 'alert'], ['Valorización', 'chart'],
  ];
  const item = ([label, glyph], withIcon = false, tab = false) => `<button type="button" class="${label === 'Stock' ? 'active' : ''}" ${tab ? `role="tab" aria-selected="${label === 'Stock'}"` : label === 'Stock' ? 'aria-current="page"' : ''} ${label === 'Stock' ? 'data-view="stock"' : `data-demo="${label}"`}>${withIcon ? icon(glyph, 16) : ''}<span>${label}</span></button>`;
  const all = (withIcon = false, tab = false) => sections.map((section) => item(section, withIcon, tab)).join('');
  const group = (title, entries) => `<section class="inventory-section-group"><strong>${title}</strong><div>${entries.map((name) => item(sections.find(([label]) => label === name), true)).join('')}</div></section>`;
  const content = {
    a: `<div class="inventory-module-tabs" role="tablist" aria-label="Pestañas de Inventario">${all(false, true)}</div>`,
    b: `<div class="inventory-b-heading"><strong>Inventario</strong><span>Elige una sección</span></div><div class="inventory-b-pills">${all()}</div>`,
    c: `<details class="inventory-c-selector"><summary><span>Sección actual <strong>Stock</strong></span>${icon('down', 17)}</summary><div class="inventory-c-menu">${all(true)}</div></details>`,
    d: `<div class="inventory-d-label"><strong>Inventario</strong><span>Secciones</span></div><div class="inventory-d-pills">${all(true)}</div>`,
    e: `<strong class="inventory-e-label">ÍNDICE DE INVENTARIO</strong><div class="inventory-e-list">${sections.map((section, index) => `<div><small>${String(index + 1).padStart(2, '0')}</small>${item(section)}</div>`).join('')}</div>`,
    f: `<div class="inventory-f-groups">${group('Consultar', ['Stock', 'Kardex', 'Valorización'])}${group('Operar', ['Movimientos', 'Transferencias', 'Ajustes'])}${group('Supervisar', ['Conteos', 'Almacenes', 'Alertas'])}</div>`,
    g: `<details class="inventory-g-selector"><summary>${icon('grid', 17)}<span>Secciones de Inventario</span>${icon('down', 14)}</summary><div class="inventory-g-grid">${all(true)}</div></details>`,
    h: `<details class="inventory-h-command"><summary><span>${icon('grid', 17)} Ir a una sección de Inventario</span><b>ABRIR</b></summary><div class="inventory-h-menu"><strong>SECCIONES DISPONIBLES</strong>${sections.map((section, index) => `<div><small>${String(index + 1).padStart(2, '0')}</small>${item(section, true)}</div>`).join('')}</div></details>`,
    i: `<div class="inventory-i-heading"><strong>Espacios de Inventario</strong><span>Accede a una sección</span></div><div class="inventory-i-grid">${all(true)}</div>`,
    j: `<div class="inventory-j-path">${group('01 · Consultar', ['Stock', 'Kardex', 'Valorización'])}${group('02 · Mover', ['Movimientos', 'Transferencias', 'Ajustes'])}${group('03 · Supervisar', ['Conteos', 'Almacenes', 'Alertas'])}</div>`,
    k: `<div class="inventory-k-grid">${all(true)}</div>`,
  }[state.concept];
  return `<nav class="inventory-chrome inventory-nav-${state.concept}" aria-label="Secciones de Inventario">${content}</nav>`;
}

function inventoryActions(layout) {
  const button = (label, glyph) => `<button type="button" data-demo="${label}">${icon(glyph, 16)}<span>${label}</span></button>`;
  const exportButton = button('Exportar CSV', 'document');
  const alertButton = button('Alertas', 'alert');
  const adjustButton = button('Ajuste de Inventario', 'settings');
  const countButton = button('Conteo Físico', 'check');
  const theme = `<div class="inventory-theme" role="group" aria-label="Tema de Stock">${[['system', 'Auto'], ['light', 'Claro'], ['dark', 'Oscuro']].map(([value, label]) => `<button type="button" data-theme="${value}" aria-pressed="${state.themeChoice === value}" class="${state.themeChoice === value ? 'active' : ''}">${label}</button>`).join('')}</div>`;
  const content = {
    a: `<div class="ia-heading"><strong>Herramientas de stock</strong>${theme}</div><div class="ia-a-buttons">${exportButton}${alertButton}<span class="ia-divider"></span>${adjustButton}${countButton}</div>`,
    b: `<div class="ia-heading"><div><strong>Acciones rápidas</strong><small>Desde la lista de existencias</small></div>${theme}</div><div class="ia-b-grid">${alertButton}${countButton}${adjustButton}${exportButton}</div>`,
    c: `<div class="ia-heading"><strong>Operar con el stock</strong></div><div class="ia-c-stack">${adjustButton}${countButton}${alertButton}${exportButton}</div>${theme}`,
    d: `<div class="ia-heading"><div><strong>Herramientas</strong><small>Acciones de stock</small></div></div><div class="ia-d-stack">${exportButton}${alertButton}${adjustButton}${countButton}</div>${theme}`,
    e: `<div class="ia-e-start"><strong>Operaciones del libro</strong>${exportButton}</div><div class="ia-e-end">${alertButton}${adjustButton}${countButton}${theme}</div>`,
    f: `<div class="ia-heading"><div><strong>Acciones para resolver</strong><small>Parte de una incidencia y continúa con el stock</small></div>${theme}</div><div class="ia-f-grid">${alertButton}${adjustButton}${countButton}${exportButton}</div>`,
    g: `<strong class="ia-g-title">ACCIONES DE ALMACÉN</strong><div class="ia-g-stack">${adjustButton}${countButton}${alertButton}${exportButton}</div>${theme}`,
    h: `<span class="ia-h-label">COMANDOS</span><div class="ia-h-buttons">${alertButton}${adjustButton}${countButton}${exportButton}</div>${theme}`,
    i: `<div class="ia-heading"><div><strong>Herramientas</strong><small>Elige la siguiente operación</small></div>${theme}</div><div class="ia-i-grid">${exportButton}${alertButton}${adjustButton}${countButton}</div>`,
    j: `<div class="ia-heading"><div><strong>Otras tareas</strong><small>Continúa con una acción de inventario</small></div>${theme}</div><div class="ia-j-list">${alertButton}${adjustButton}${countButton}${exportButton}</div>`,
    k: `<div class="ia-k-actions"><strong>Acciones de stock</strong>${exportButton}${alertButton}${adjustButton}${countButton}</div>${theme}`,
  }[layout];
  return `<section class="inventory-actions ia-${layout}" aria-label="Acciones de stock">${content}</section>`;
}

function detailTabs() {
  return `<div class="detail-tabs" role="tablist" aria-label="Detalle del producto">
    <button type="button" role="tab" data-detail-tab="stock" aria-selected="${state.detailTab === 'stock'}" class="${state.detailTab === 'stock' ? 'active' : ''}">Stock por Almacén</button>
    <button type="button" role="tab" data-detail-tab="kardex" aria-selected="${state.detailTab === 'kardex'}" class="${state.detailTab === 'kardex' ? 'active' : ''}">Línea de Tiempo (Kardex)</button>
  </div>`;
}

function warehouseFilterControl() {
  return `<label class="record-warehouse-filter"><span class="sr-only">Filtrar por almacén</span>${icon('warehouse', 15)}<select data-warehouse-filter>${state.concept === 'g' ? '' : `<option value="all" ${currentWarehouse() === 'all' ? 'selected' : ''}>Todos los almacenes</option>`}${warehouses.map((warehouse) => `<option value="${warehouse.id}" ${currentWarehouse() === warehouse.id ? 'selected' : ''}>${warehouse.name}</option>`).join('')}</select></label>`;
}

function searchControl(placeholder = 'Buscar producto o SKU') {
  return `<label class="search-field">${icon('search', 18)}<span class="sr-only">Buscar producto, SKU, almacén o ubicación</span><input data-search type="search" value="${escapeHtml(state.search)}" placeholder="${placeholder}" autocomplete="off" />${state.search ? `<button type="button" class="clear-search" data-action="clear-search" aria-label="Borrar búsqueda">${icon('close', 14)}</button>` : ''}</label>`;
}

function filterControls() {
  const rows = scopedRecords();
  const counts = { all: rows.length, attention: rows.filter((record) => ['bajo', 'critico'].includes(record.status)).length, normal: rows.filter((record) => record.status === 'normal').length, empty: rows.filter((record) => record.status === 'sin-stock').length };
  return `<div class="filter-list" role="group" aria-label="Filtrar por estado">${[['all', 'Todos'], ['attention', 'Requieren atención'], ['normal', 'Normal'], ['empty', 'Sin stock']].map(([key, label]) => `<button class="filter-pill ${state.status === key ? 'active' : ''}" data-status="${key}" aria-pressed="${state.status === key}">${label}<span>${number(counts[key])}</span></button>`).join('')}</div>`;
}

function emptyState() {
  return `<div class="empty-state">${icon('search', 26)}<strong>No hay coincidencias</strong><p>Prueba con otro nombre, SKU o estado.</p><button class="text-button" data-action="clear-filters">Limpiar filtros</button></div>`;
}

function stockTable(variant) {
  const rows = filteredRecords();
  return `<div class="record-tools">${warehouseFilterControl()}<span>${number(rows.length)} de ${number(stockRecords.length)} registros</span></div>${!rows.length ? emptyState() : `<div class="table-scroll"><table class="stock-table record-table ${variant}"><thead><tr><th>Producto</th><th>Almacén</th><th class="numeric">Disponible</th><th class="numeric">Reservado</th><th class="numeric">Físico</th><th class="numeric">Mínimo</th><th>Ubicación</th><th class="numeric">Valor</th><th>Estado</th><th><span class="sr-only">Detalle</span></th></tr></thead><tbody>
    ${rows.map((record) => `<tr><td><button class="product-link" data-product="${record.product.id}"><span class="product-symbol">${icon('boxes', 18)}</span><span><strong>${record.product.name}</strong><small>${record.product.sku} · ${record.product.category}</small></span></button></td><td>${record.warehouse.name}</td><td class="numeric emph">${number(record.available)}</td><td class="numeric">${number(record.reserved)}</td><td class="numeric">${number(record.physical)}</td><td class="numeric">${number(record.minimum)}</td><td><input class="record-location" data-record-location="${record.id}" aria-label="Ubicación de ${record.product.name} en ${record.warehouse.name}" value="${escapeHtml(state.recordLocations[record.id] ?? record.location)}" placeholder="Sin definir" /></td><td class="numeric">${money(record.value)}</td><td>${status({ status: record.status })}</td><td><button class="row-arrow" data-product="${record.product.id}" aria-label="Ver detalle de ${record.product.name}">${icon('chevron', 17)}</button></td></tr>`).join('')}
  </tbody></table></div><div class="record-pagination"><span>1–${rows.length} de ${rows.length} registros · 25 por página</span><div><button type="button" disabled aria-label="Página anterior">Anterior</button><button type="button" class="active" aria-current="page">1</button><button type="button" disabled aria-label="Página siguiente">Siguiente</button></div></div>`}`;
}

function stockRecordPanel() {
  return `<section class="record-panel" aria-label="Detalle de existencias por almacén"><div class="record-panel-heading"><h2>Detalle de existencias</h2><p>Registros por producto y almacén · datos de ejemplo</p></div>${stockTable('table-records')}</section>`;
}

function compactList() {
  const rows = filteredProducts();
  if (!rows.length) return emptyState();
  return `<div class="compact-list">${rows.map((product) => `<button class="compact-row ${state.product === product.id ? 'selected' : ''}" data-select-product="${product.id}" aria-pressed="${state.product === product.id}"><span class="compact-main"><strong>${product.name}</strong><small>${product.sku} · ${product.category}</small></span><span class="compact-number">${number(available(product))}<small>disp.</small></span>${state.product === product.id ? icon('check', 17) : icon('chevron', 17)}</button>`).join('')}</div>`;
}

function metricBand(variant = '') {
  const inStock = products.filter((product) => total(product) > 0).length;
  const attention = stockRecords.filter((record) => ['bajo', 'critico'].includes(record.status)).length;
  const value = stockRecords.reduce((sum, record) => sum + record.value, 0);
  return `<div class="metric-band ${variant}"><div><span>Productos con stock</span><strong>${number(inStock)}</strong></div><div><span>Requieren atención</span><strong>${number(attention)}</strong></div><div><span>Almacenes activos</span><strong>${number(warehouses.length)}</strong></div><div><span>Valor del inventario</span><strong>${money(value)}</strong></div></div>`;
}

function warehouseBreakdown(product) {
  const records = stockRecords.filter((record) => record.product.id === product.id);
  return `<div class="warehouse-breakdown" ${state.view === 'detail' && state.detailTab === 'kardex' ? 'hidden' : ''}><div class="warehouse-heading"><strong>Desglose de existencias</strong><span>Por almacén · ejemplo</span></div>${records.map((record) => `<div class="warehouse-line"><div class="warehouse-line-title"><span>${icon('warehouse', 16)}${record.warehouse.name}</span>${status({ status: record.status })}</div><div class="warehouse-line-values"><span>Disponible <strong>${number(record.available)}</strong></span><span>Reservado <strong>${number(record.reserved)}</strong></span><span>Valorizado <strong>${money(record.value)}</strong></span></div></div>`).join('')}</div>`;
}

function movementList() {
  const movements = [
    ['Traspaso de salida', '10 dic · 09:42', 'Reposición de sucursal', 'TR-2048', 'Almacén central', '−4', 'arrows'],
    ['Ingreso por compra', 'Ayer · 16:18', 'Recepción de proveedor', 'OC-1182', 'Almacén central', '+12', 'boxes'],
    ['Ajuste de inventario', '8 dic · 11:05', 'Corrección de conteo', 'AJ-0205', 'Sucursal Norte', '−2', 'settings'],
  ];
  return `<div class="movement-list" ${state.view === 'detail' && state.detailTab === 'stock' ? 'hidden' : ''}><div class="movement-heading"><strong>Línea de Tiempo (Kardex)</strong><span>Datos de ejemplo</span></div>${movements.map(([type, date, note, reference, warehouse, quantity, symbol]) => `<div><span class="movement-icon">${icon(symbol, 16)}</span><span><strong>${type}</strong><small>${date} · ${note}</small><small>Ref: ${reference} · Almacén: ${warehouse}</small></span><b>${quantity}</b></div>`).join('')}</div>`;
}

function productHeading(product) {
  return `<div class="product-heading"><div class="product-emblem">${icon('boxes', 28)}</div><div><span class="product-sku">${product.sku} · ${product.category}</span><h2>${product.name}</h2>${status(product)}</div></div>`;
}

function detailNumbers(product) {
  return `<div class="detail-numbers"><div><span>Disponible</span><strong>${number(available(product))}</strong></div><div><span>Reservado</span><strong>${number(product.reserved)}</strong></div><div><span>Stock físico</span><strong>${number(total(product))}</strong></div><div><span>Mínimo</span><strong>${number(product.min)}</strong></div></div>`;
}

function transferFields() {
  const product = selectedTransferProduct();
  const quantity = Number(state.quantity);
  const sameWarehouse = state.from === state.to;
  const exceedsAvailable = Boolean(product && state.quantity && quantity > selectedAvailable());
  const canConfirm = Boolean(product && Number.isInteger(quantity) && quantity > 0 && !sameWarehouse && !exceedsAvailable);
  return `<form id="transfer-form" class="transfer-form" novalidate>
    <label>Producto<select data-field="product"><option value="" ${!state.transferProduct ? 'selected' : ''}>Seleccione un producto...</option>${products.map((item) => `<option value="${item.id}" ${item.id === state.transferProduct ? 'selected' : ''}>${item.sku} · ${item.name}</option>`).join('')}</select></label>
    <div class="form-pair"><label>Origen<select data-field="from"><option value="central" ${state.from === 'central' ? 'selected' : ''}>Almacén central</option><option value="norte" ${state.from === 'norte' ? 'selected' : ''}>Sucursal Norte</option><option value="taller" ${state.from === 'taller' ? 'selected' : ''}>Taller</option></select></label><label>Destino<select data-field="to"><option value="central" ${state.to === 'central' ? 'selected' : ''}>Almacén central</option><option value="norte" ${state.to === 'norte' ? 'selected' : ''}>Sucursal Norte</option><option value="taller" ${state.to === 'taller' ? 'selected' : ''}>Taller</option></select></label></div>
    <div class="form-pair"><label>Cantidad<input data-field="quantity" type="number" min="1" step="1" value="${escapeHtml(state.quantity)}" placeholder="Ej. 4" /></label><div class="available-note"><span>Disponible en origen</span><strong>${number(selectedAvailable())} <small>unidades</small></strong></div></div>
    <label>Motivo / Notas<textarea data-field="note" rows="3" placeholder="Opcional">${escapeHtml(state.note)}</textarea></label>
    ${sameWarehouse ? '<p class="form-error" role="alert">El origen y el destino no pueden ser el mismo almacén.</p>' : ''}
    ${exceedsAvailable ? `<p class="form-error" role="alert">La cantidad supera el stock disponible (${number(selectedAvailable())}) en el almacén origen.</p>` : ''}
    <p class="demo-disclaimer">Esta es una simulación de diseño. No se registran cambios en inventario.</p>
    <div class="form-actions"><button class="button-quiet" type="button" data-view="stock">Cancelar</button><button class="button-primary" type="submit" ${canConfirm ? '' : 'disabled'}>Confirmar Traspaso ${icon('arrow', 17)}</button></div>
  </form>`;
}

function transferSuccess() {
  const fromName = { central: 'Almacén central', norte: 'Sucursal Norte', taller: 'Taller' };
  return `<div class="success-state" role="status"><span class="success-icon">${icon('check', 30)}</span><h2>Traspaso simulado</h2><p>${number(Number(state.quantity))} unidades de <strong>${selectedTransferProduct()?.name ?? 'producto'}</strong> de ${fromName[state.from]} a ${fromName[state.to]}.</p><p class="demo-disclaimer">No se registró ningún movimiento real.</p><button class="button-primary" data-action="reset-transfer">Crear otra simulación</button></div>`;
}

function moduleItem([name, iconName], groupTitle = '', position = '') {
  const label = escapeHtml(name);
  const body = `${position ? `<i class="real-nav-item-index" aria-hidden="true">${position}</i>` : ''}${icon(iconName, 17)}<span>${label}${groupTitle ? `<small>${escapeHtml(groupTitle)}</small>` : ''}</span>`;
  return name === 'Inventario & Almacenes'
    ? `<button class="real-nav-item current" data-view="stock" aria-current="page" title="${label}">${body}</button>`
    : `<span class="real-nav-item" title="${label} · vista no incluida en este prototipo">${body}</span>`;
}

function moduleSearchResults() {
  const query = state.moduleSearch.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (!query) return '<p class="real-nav-empty">Escribe el nombre de un módulo.</p>';
  const matches = moduleGroups.flatMap((group) => group.items
    .filter(([name]) => name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(query))
    .map((item) => moduleItem(item, group.title)));
  if ('dashboard'.includes(query)) matches.unshift(`<span class="real-nav-item" title="Dashboard">${icon('grid', 17)}<span>Dashboard<small>Inicio</small></span></span>`);
  return matches.length ? matches.join('') : '<p class="real-nav-empty">No hay módulos con ese nombre.</p>';
}

function moduleNav(mode = 'full') {
  const compact = mode === 'compact' || (typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches);
  const searchInput = `<label class="real-nav-search-field">${icon('search', 15)}<span class="sr-only">Buscar módulo</span><input data-module-search type="search" value="${escapeHtml(state.moduleSearch)}" placeholder="Buscar módulo..." autocomplete="off" /></label>`;
  const groups = moduleGroups.map((group, groupIndex) => {
    const expanded = state.navOpen.includes(group.id);
    const flyout = state.navFlyout === group.id;
    const groupNumber = String(groupIndex + 1).padStart(2, '0');
    return `<section class="real-nav-group real-nav-group-${group.id} real-nav-default-item ${expanded ? 'is-open' : ''} ${flyout ? 'flyout-open' : ''}">
      <button class="real-nav-group-toggle ${group.id === 'operations' ? 'active-group' : ''}" data-nav-group="${group.id}" title="${escapeHtml(group.title)}" aria-expanded="${compact ? flyout : expanded}"><i class="real-nav-group-index" aria-hidden="true">${groupNumber}</i>${icon(group.icon, 17)}<span>${escapeHtml(group.title)}</span><b class="real-nav-group-count" aria-hidden="true">${group.items.length}</b>${icon('down', 13)}</button>
      <div class="real-nav-group-items"><strong class="real-nav-flyout-title">${escapeHtml(group.title)}</strong>${group.items.map((item, itemIndex) => moduleItem(item, '', `${groupNumber}.${String(itemIndex + 1).padStart(2, '0')}`)).join('')}</div>
    </section>`;
  }).join('');
  const dashboard = `<span class="real-nav-dashboard real-nav-default-item" title="Dashboard">${icon('grid', 17)}<span>Dashboard</span></span>`;
  return `<div class="real-nav real-nav-${state.concept} ${compact ? 'real-nav-compact' : ''} ${state.moduleSearch.trim() ? 'has-search' : ''}" role="navigation" aria-label="Módulos de Medula ERP">
    ${state.concept === 'c' ? '' : `<div class="real-nav-heading"><strong>${{ a: 'MÓDULOS', b: 'Explorar Medula', d: 'MÓDULOS', e: 'ÍNDICE DE MÓDULOS', f: 'CENTRO DE TRABAJO', g: 'MÓDULOS', h: 'SYS / NAV', i: 'ESPACIOS', j: 'RUTAS DE TRABAJO', k: 'MÓDULOS' }[state.concept]}</strong><small>41 módulos</small></div>`}
    <div class="real-nav-search-desktop">${searchInput}</div>
    <button class="real-nav-search-trigger" data-action="toggle-module-search" aria-label="Buscar módulo" title="Buscar módulo">${icon('search', 19)}</button>
    ${state.navSearchOpen ? `<div class="real-nav-search-popover">${searchInput}<div class="real-nav-search-results">${moduleSearchResults()}</div></div>` : ''}
    <div class="real-nav-scroll">${dashboard}${groups}<div class="real-nav-filtered real-nav-search-results">${moduleSearchResults()}</div></div>
  </div>`;
}

function aSidebar() {
  return `<aside class="a-sidebar"><div class="a-brand">${medulaBrand('white')}</div><div class="a-company"><span class="company-avatar">AM</span><span><strong>Autopartes Méndez</strong><small>Empresa activa</small></span>${icon('down', 15)}</div>${moduleNav()}<div class="a-sidebar-bottom"><span class="user-avatar">JM</span><span><strong>Jhoel Méndez</strong><small>Administrador</small></span>${icon('more', 18)}</div></aside>`;
}

function sharedSidebar(key) {
  return `<aside class="lab-sidebar lab-sidebar-${key}" aria-label="Navegación principal">
    <div class="lab-sidebar-brand">${medulaBrand(['h', 'k'].includes(key) ? 'white' : 'black')}</div>
    <div class="lab-sidebar-company"><span class="lab-sidebar-avatar">AM</span><span><strong>Autopartes Méndez</strong><small>Empresa activa</small></span></div>
    ${moduleNav()}
    <div class="lab-sidebar-user"><span class="lab-sidebar-avatar">JM</span><span><strong>Jhoel Méndez</strong><small>Administrador</small></span></div>
  </aside>`;
}

function aStock() {
  return `<div class="a-stock"><div class="a-page-head"><div><div class="breadcrumb">Inventario ${icon('chevron', 14)} Stock</div><h1>Stock</h1><p>Disponibilidad por producto y almacén.</p></div><div class="head-actions"><button class="button-primary" data-view="transfer">${icon('plus', 18)} Transferir Stock</button></div></div>${inventoryActions('a')}${metricBand('metric-a')}<div class="a-content-grid"><section class="a-table-panel"><div class="panel-title"><div><h2>Existencias</h2><p>${filteredRecords().length} de ${stockRecords.length} registros</p></div><span class="updated">Datos de ejemplo</span></div><div class="a-table-tools">${searchControl('Buscar producto, SKU o ubicación')}${filterControls()}</div>${stockTable('table-a')}</section><aside class="a-insights"><div class="insight-title">${icon('alert', 19)} <strong>Necesitan atención</strong></div><p>Prioriza los productos con disponibilidad por debajo del mínimo.</p><div class="insight-row"><span>Amortiguador delantero</span><b>Crítico</b></div><div class="insight-row"><span>Pastillas de freno</span><b>Stock bajo</b></div><div class="insight-row"><span>Sensor ABS delantero</span><b>Sin stock</b></div><button class="text-button" data-status="attention">Ver productos ${icon('arrow', 15)}</button></aside></div></div>`;
}

function aOverlay() {
  if (state.view === 'stock') return '';
  const product = selectedProduct();
  if (state.view === 'detail') return `<div class="a-scrim" data-action="close-overlay"><section class="a-drawer" role="dialog" aria-modal="true" aria-label="Detalle de ${product.name}"><div class="drawer-top"><span>Detalle de producto</span><button class="icon-button" data-view="stock" data-dialog-start aria-label="Cerrar detalle">${icon('close', 19)}</button></div><div class="drawer-body">${productHeading(product)}${detailTabs()}${detailNumbers(product)}${warehouseBreakdown(product)}${movementList()}</div><div class="drawer-foot"><button class="button-outline" data-view="stock">Volver a stock</button><button class="button-primary" data-view="transfer">Nuevo traspaso ${icon('arrow', 17)}</button></div></section></div>`;
  return `<div class="a-scrim modal-scrim" data-action="close-overlay"><section class="a-modal" role="dialog" aria-modal="true" aria-label="Nuevo traspaso"><div class="modal-top"><div><span>Inventario / Traspasos</span><h2>Nuevo traspaso</h2></div><button class="icon-button" data-view="stock" data-dialog-start aria-label="Cerrar traspaso">${icon('close', 19)}</button></div><div class="modal-body">${state.submitted ? transferSuccess() : transferFields()}</div></section></div>`;
}

function renderA() {
  return `<div class="concept concept-a">${aSidebar()}<div class="a-frame"><div class="a-topbar"><div><span class="topbar-square">${icon('boxes', 17)}</span> Inventario <span class="topbar-divider">/</span> Stock</div><div class="topbar-right"><span>Datos de ejemplo</span><button class="icon-button" data-demo="Notificaciones" aria-label="Notificaciones">${icon('bell', 19)}</button><span class="top-avatar">JM</span></div></div>${inventoryChrome()}<main>${aStock()}</main></div>${aOverlay()}</div>`;
}

function bNav() {
  return `<header class="b-nav"><span class="b-nav-location">Inventario / ${state.view === 'transfer' ? 'Traspasos' : 'Stock'}</span><div class="b-nav-end"><span class="b-company">Autopartes Méndez ${icon('down', 15)}</span><span class="b-avatar">JM</span></div></header>`;
}

function bStock() {
  return `<main class="b-main"><div class="b-header"><div><p class="b-path">Inventario / Stock</p><h1>Todo el inventario,<br><em>en orden.</em></h1><p>Encuentra lo que necesitas y actúa sobre cada producto.</p></div><button class="b-action" data-view="transfer">Transferir Stock ${icon('arrow', 20)}</button></div>${inventoryActions('b')}${metricBand('metric-b')}<section class="b-list"><div class="b-list-top"><div><h2>Existencias</h2><p>Detalle por producto y almacén</p></div><div class="b-toolbox">${searchControl('Nombre, SKU o ubicación')}${filterControls()}</div></div>${stockTable('table-b')}</section></main>`;
}

function bDetail() {
  const product = selectedProduct();
  return `<main class="b-main b-detail"><button class="back-link" data-view="stock">${icon('back', 17)} Volver a existencias</button><div class="b-detail-head"><div>${productHeading(product)}${detailTabs()}</div><button class="b-action" data-view="transfer">Traspasar unidades ${icon('arrow', 20)}</button></div><div class="b-detail-layout"><section><div class="b-big-number"><span>Unidades disponibles</span><strong>${number(available(product))}</strong><p>De ${number(total(product))} unidades físicas · ${number(product.reserved)} reservadas</p></div>${warehouseBreakdown(product)}</section><aside><div class="b-side-block"><span>Ficha rápida</span><div><span>SKU</span><strong>${product.sku}</strong></div><div><span>Categoría</span><strong>${product.category}</strong></div><div><span>Ubicación central</span><strong>${product.location}</strong></div><div><span>Valor unitario</span><strong>${money(product.price)}</strong></div></div>${movementList()}</aside></div></main>`;
}

function bTransfer() {
  return `<main class="b-main b-transfer"><button class="back-link" data-view="stock">${icon('back', 17)} Volver a existencias</button><div class="b-transfer-head"><div><p class="b-path">Inventario / Traspasos</p><h1>Nuevo traspaso</h1><p>Define qué sale, hacia dónde va y cuánto se mueve.</p></div><div class="b-step"><span>1</span> Datos del movimiento <span class="step-line"></span> 2 Revisión</div></div><div class="b-transfer-layout"><section class="b-form-block">${state.submitted ? transferSuccess() : transferFields()}</section><aside class="b-help"><div class="b-help-icon">${icon('arrows', 23)}</div><h2>Control antes de mover</h2><p>La cantidad debe estar disponible en el almacén de origen. Revisa el destino y el producto antes de confirmar en el sistema real.</p><div class="b-help-rule"><strong>Origen y destino</strong><span>Deben ser almacenes diferentes.</span></div><div class="b-help-rule"><strong>Disponibilidad</strong><span>Se calcula para el producto seleccionado.</span></div></aside></div></main>`;
}

function renderB() {
  return `<div class="concept concept-b">${sharedSidebar('b')}<div class="side-work">${bNav()}${inventoryChrome()}${state.view === 'stock' ? bStock() : state.view === 'detail' ? bDetail() : bTransfer()}</div></div>`;
}

function cRail() {
  return `<aside class="c-rail"><div class="c-brand" title="Medula ERP">${medulaBrand('black', true)}</div>${moduleNav('compact')}<div class="c-rail-bottom"><span>JM</span></div></aside>`;
}

function cStockCenter() {
  return `<section class="c-center"><div class="c-head"><div><span>Autopartes Méndez / Inventario</span><h1>Stock</h1></div><button class="c-circle-action" data-view="transfer" title="Transferir Stock" aria-label="Transferir Stock">${icon('plus', 21)}</button></div>${metricBand('metric-c')}<div class="c-toolbar">${searchControl('Buscar producto o ubicación')}${filterControls()}</div>${compactList()}${stockRecordPanel()}</section>`;
}

function cDetailCenter() {
  const product = selectedProduct();
  return `<section class="c-center c-detail-center"><button class="back-link" data-view="stock">${icon('back', 16)} Todos los productos</button>${productHeading(product)}${detailTabs()}<div class="c-hero-number"><strong>${number(available(product))}</strong><span>unidades disponibles</span></div>${detailNumbers(product)}${warehouseBreakdown(product)}${movementList()}</section>`;
}

function cAside() {
  const product = selectedProduct();
  if (state.view === 'transfer') return `<aside class="c-aside c-transfer-aside"><div class="c-aside-top"><span>Acción contextual</span><button class="icon-button" data-view="stock" aria-label="Cerrar traspaso">${icon('close', 18)}</button></div><h2>Traspasar stock</h2><p>La lista permanece visible mientras preparas el movimiento.</p>${state.submitted ? transferSuccess() : transferFields()}</aside>`;
  return `<aside class="c-aside"><div class="c-aside-top"><span>${state.view === 'detail' ? 'Acciones y contexto' : 'Producto seleccionado'}</span>${icon('more', 18)}</div><div class="c-preview-symbol">${icon('boxes', 30)}</div><span class="c-sku">${product.sku}</span><h2>${product.name}</h2>${status(product)}<div class="c-side-number"><strong>${number(available(product))}</strong><span>disponibles<br>en 3 almacenes</span></div><div class="c-side-list"><div><span>Físico</span><strong>${number(total(product))}</strong></div><div><span>Reservado</span><strong>${number(product.reserved)}</strong></div><div><span>Mínimo</span><strong>${number(product.min)}</strong></div><div><span>Ubicación</span><strong>${product.location}</strong></div></div><div class="c-aside-actions"><button class="button-primary" data-view="transfer">Traspasar ${icon('arrow', 17)}</button><button class="button-outline" data-view="detail">Ver ficha completa</button></div>${state.view === 'stock' ? inventoryActions('c') : ''}<p class="c-aside-foot">Selecciona otro producto de la lista para actualizar este panel.</p></aside>`;
}

function renderC() {
  return `<div class="concept concept-c">${cRail()}<div class="c-workspace"><div class="c-top"><div><span class="c-top-indicator"></span> Inventario <span>/</span> ${state.view === 'transfer' ? 'Traspasos' : 'Stock'}</div><div>Autopartes Méndez ${icon('down', 15)} <span class="c-top-avatar">JM</span></div></div>${inventoryChrome()}<div class="c-columns">${state.view === 'detail' ? cDetailCenter() : cStockCenter()}${cAside()}</div></div></div>`;
}

function render() {
  const query = new URLSearchParams({ design: state.concept, view: state.view });
  history.replaceState(null, '', `${location.pathname}?${query}`);
  const extraApi = { state, products, stockRecords, icon, number, money, total, available, status, selectedProduct, selectedTransferProduct, selectedAvailable, scopedRecords, filteredRecords, filteredProducts, searchControl, filterControls, emptyState, stockTable, stockRecordPanel, compactList, metricBand, warehouseBreakdown, movementList, productHeading, detailNumbers, detailTabs, transferFields, transferSuccess, escapeHtml, medulaBrand, sharedSidebar, moduleNav, inventoryChrome, inventoryActions };
  root.classList.add('lab-bar-hidden');
  root.innerHTML = `${floatingSwitcher()}${state.concept === 'a' ? renderA() : state.concept === 'b' ? renderB() : state.concept === 'c' ? renderC() : renderExtra(state.concept, state.view, extraApi)}${state.demoMessage ? `<div class="demo-toast" role="status"><span>${escapeHtml(state.demoMessage)}</span><button type="button" data-action="close-demo" aria-label="Cerrar aviso">${icon('close', 15)}</button></div>` : ''}`;
  document.title = `${concepts[state.concept].name} · ${state.view === 'stock' ? 'Stock' : state.view === 'detail' ? 'Producto' : 'Traspaso'} · Medula ERP`;
}

root.addEventListener('click', (event) => {
  const conceptButton = event.target.closest('[data-concept]');
  if (conceptButton) { state.concept = conceptButton.dataset.concept; state.switcherOpen = false; state.navOpen = [...navDefaults[state.concept]]; state.step = 1; state.moduleSearch = ''; state.navSearchOpen = false; state.navFlyout = null; render(); window.scrollTo(0, 0); root.querySelector('.lab-switcher-trigger')?.focus({ preventScroll: true }); return; }
  const switcherViewButton = event.target.closest('[data-switcher-view]');
  if (switcherViewButton) { state.switcherOpen = false; setView(switcherViewButton.dataset.switcherView); window.scrollTo(0, 0); root.querySelector('.lab-switcher-trigger')?.focus({ preventScroll: true }); return; }
  const themeButton = event.target.closest('[data-theme]');
  if (themeButton) { state.themeChoice = themeButton.dataset.theme; state.demoMessage = `Tema «${themeButton.textContent.trim()}» seleccionado como maqueta. La paleta de cada propuesta se mantiene para compararlas.`; render(); return; }
  const detailTabButton = event.target.closest('[data-detail-tab]');
  if (detailTabButton) { state.detailTab = detailTabButton.dataset.detailTab; render(); return; }
  const demoButton = event.target.closest('[data-demo]');
  if (demoButton) { state.demoMessage = `«${demoButton.dataset.demo}» está representado en la maqueta. Esta comparación incluye solo Stock, Producto y Traspaso.`; render(); return; }
  const navGroupButton = event.target.closest('[data-nav-group]');
  if (navGroupButton) {
    const id = navGroupButton.dataset.navGroup;
    state.navOpen = state.navOpen.includes(id) ? state.navOpen.filter((item) => item !== id) : [...state.navOpen, id];
    state.navFlyout = state.navFlyout === id ? null : id;
    state.navSearchOpen = false;
    state.moduleSearch = '';
    render();
    return;
  }
  const viewButton = event.target.closest('[data-view]');
  if (viewButton) { setView(viewButton.dataset.view); return; }
  const selectProductButton = event.target.closest('[data-select-product]');
  if (selectProductButton) { state.product = selectProductButton.dataset.selectProduct; render(); return; }
  const productButton = event.target.closest('[data-product]');
  if (productButton) { state.product = productButton.dataset.product; state.view = 'detail'; state.detailTab = 'stock'; render(); if (state.concept === 'a') requestAnimationFrame(() => root.querySelector('[data-dialog-start]')?.focus()); return; }
  const statusButton = event.target.closest('[data-status]');
  if (statusButton) { state.status = statusButton.dataset.status; state.view = 'stock'; render(); return; }
  const warehouseButton = event.target.closest('[data-warehouse]');
  if (warehouseButton) { state.warehouse = warehouseButton.dataset.warehouse; render(); return; }
  const actionButton = event.target.closest('[data-action]');
  if (actionButton?.dataset.action === 'toggle-switcher') { setSwitcherOpen(!state.switcherOpen); return; }
  if (actionButton?.dataset.action === 'close-switcher') { setSwitcherOpen(false); return; }
  if (actionButton?.dataset.action === 'toggle-module-search') {
    state.navSearchOpen = !state.navSearchOpen;
    state.navFlyout = null;
    if (!state.navSearchOpen) state.moduleSearch = '';
    render();
    if (state.navSearchOpen) requestAnimationFrame(() => root.querySelector('.real-nav-search-popover [data-module-search]')?.focus());
    return;
  }
  if (actionButton?.dataset.action === 'clear-filters') { state.search = ''; state.status = 'all'; state.warehouseFilter = 'all'; render(); }
  if (actionButton?.dataset.action === 'clear-search') { state.search = ''; render(); }
  if (actionButton?.dataset.action === 'close-demo') { state.demoMessage = ''; render(); }
  if (actionButton?.dataset.action === 'close-overlay' && event.target === actionButton) setView('stock');
  if (actionButton?.dataset.action === 'reset-transfer') { state.submitted = false; state.attempted = false; state.transferProduct = ''; state.quantity = ''; state.note = ''; state.step = 1; render(); }
  if (actionButton?.dataset.action === 'next-step') { state.attempted = state.from === state.to || !state.transferProduct; if (!state.attempted) state.step = 2; render(); }
  if (actionButton?.dataset.action === 'previous-step') { state.step = 1; state.attempted = false; render(); }
});

root.addEventListener('input', (event) => {
  if (event.target.matches('[data-module-search]')) {
    const selection = event.target.selectionStart;
    state.moduleSearch = event.target.value;
    render();
    const input = root.querySelector(state.navSearchOpen ? '.real-nav-search-popover [data-module-search]' : '.real-nav-search-desktop [data-module-search]');
    input?.focus();
    try { input?.setSelectionRange(selection, selection); } catch { /* search inputs may reject selection */ }
    return;
  }
  if (event.target.matches('[data-search]')) {
    const selection = event.target.selectionStart;
    state.search = event.target.value;
    render();
    const input = root.querySelector('[data-search]');
    input?.focus();
    try { input?.setSelectionRange(selection, selection); } catch { /* search inputs may reject selection */ }
  }
  if (event.target.matches('[data-field="quantity"]')) { state.quantity = event.target.value; render(); root.querySelector('[data-field="quantity"]')?.focus(); return; }
  if (event.target.matches('[data-field="note"]')) state.note = event.target.value;
});

root.addEventListener('change', (event) => {
  if (event.target.matches('[data-warehouse-filter]')) { if (state.concept === 'g') state.warehouse = event.target.value; else state.warehouseFilter = event.target.value; render(); return; }
  if (event.target.matches('[data-record-location]')) { state.recordLocations[event.target.dataset.recordLocation] = event.target.value; render(); return; }
  const field = event.target.dataset.field;
  if (field && ['product', 'from', 'to'].includes(field)) { if (field === 'product') { state.transferProduct = event.target.value; if (event.target.value) state.product = event.target.value; state.quantity = ''; } else state[field] = event.target.value; state.attempted = false; render(); }
});

root.addEventListener('submit', (event) => {
  if (event.target.id !== 'transfer-form') return;
  event.preventDefault();
  state.attempted = true;
  const quantity = Number(state.quantity);
  if (state.transferProduct && Number.isInteger(quantity) && quantity > 0 && quantity <= selectedAvailable() && state.from !== state.to) {
    state.submitted = true;
  }
  render();
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (state.switcherOpen) { setSwitcherOpen(false); return; }
  if (state.concept === 'a' && state.view !== 'stock') setView('stock');
});

if (typeof window !== 'undefined') window.matchMedia('(max-width: 900px)').addEventListener('change', render);

render();
