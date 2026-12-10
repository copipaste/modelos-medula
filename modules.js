// Catálogo de navegación para el prototipo. Fuente: src/config/navigation.tsx.
// El producto real filtra estos módulos según plan, tenant y permisos.
export const moduleGroups = [
  {
    id: 'commercial', title: 'Comercial y Relaciones', icon: 'users', items: [
      ['CRM & Clientes', 'users'],
      ['Oportunidades de Venta', 'target'],
      ['Ventas & Cotizaciones', 'cart'],
      ['Metas de Ventas', 'trophy'],
      ['Comisiones', 'cash'],
      ['Punto de Venta', 'calculator'],
      ['Marketing & Campañas', 'document'],
      ['Central de Avisos', 'message'],
      ['Soporte', 'support'],
    ],
  },
  {
    id: 'operations', title: 'Operaciones y Logística', icon: 'truck', items: [
      ['Inventario & Almacenes', 'boxes'],
      ['Productos & Servicios', 'package'],
      ['Logística & Entregas', 'truck'],
      ['Producción', 'settings'],
      ['Gestión de Proyectos', 'folder'],
      ['Agenda & Reservas', 'calendar'],
      ['Taller', 'tool'],
    ],
  },
  {
    id: 'finance', title: 'Finanzas & Admin', icon: 'wallet', items: [
      ['Facturación', 'receipt'],
      ['Notas de Crédito/Débito', 'document'],
      ['Facturación Recurrente', 'repeat'],
      ['Cuentas por Cobrar', 'arrows'],
      ['Compras & Proveedores', 'cart'],
      ['Cuentas por Pagar', 'arrows'],
      ['Tesorería & Caja', 'wallet'],
      ['Contabilidad', 'calculator'],
      ['Presupuestos', 'chart'],
      ['Gestión de Activos', 'package'],
      ['Recursos Humanos', 'users'],
      ['Nómina', 'cash'],
      ['Feedbacks', 'message'],
      ['Solicitudes de Gastos', 'receipt'],
    ],
  },
  {
    id: 'intelligence', title: 'Inteligencia & Procesos', icon: 'chart', items: [
      ['Reportes', 'document'],
      ['Business Intelligence', 'chart'],
      ['Automatización & IA', 'settings'],
      ['Centro de Aprobaciones', 'shield'],
      ['Gestor Documental', 'document'],
      ['Gestión de Contratos', 'document'],
      ['Cumplimiento y Riesgos', 'shield'],
      ['Auditoría', 'document'],
    ],
  },
  {
    id: 'system', title: 'Sistema', icon: 'settings', items: [
      ['Configuraciones generales', 'settings'],
      ['Plantillas de documentos', 'document'],
      ['Configuración de usuario', 'users'],
    ],
  },
];
