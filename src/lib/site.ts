export const site = {
  name: "JAX",
  legalSubtitle: "Technology Solutions",
  tagline: "Transformamos procesos en soluciones digitales.",
  description:
    "Desarrollamos software a medida, automatizaciones con n8n e integraciones con IA para ayudar a empresas y negocios a optimizar procesos y escalar sus operaciones.",
  email: "contacto@jax.pe",
  linkedinUrl: "https://linkedin.com",
  githubUrl: "https://github.com",
  // Número con código de país sin "+" ni espacios (ej: "51987654321" para Perú).
  // Déjalo vacío "" si prefieres usar correo hasta habilitar WhatsApp Business.
  whatsapp: "51999999999",
  location: "Lima, Perú · Atención nacional e internacional",
};

export interface ServiceLine {
  code: string;
  title: string;
  badge: string;
  summary: string;
  items: string[];
  featured?: boolean;
}

export const services: ServiceLine[] = [
  {
    code: "01",
    title: "Desarrollo de software",
    badge: "Servicio principal",
    featured: true,
    summary:
      "Construimos sistemas web y aplicaciones empresariales diseñadas alrededor de tu operación real, sin plantillas rígidas.",
    items: [
      "Sistemas web personalizados",
      "Paneles administrativos y roles",
      "Control de inventario, ventas y pedidos",
      "Landing pages y sitios corporativos",
    ],
  },
  {
    code: "02",
    title: "Automatización e integración",
    badge: "Alta demanda",
    featured: true,
    summary:
      "Eliminamos tareas manuales repetitivas conectando tus herramientas actuales mediante APIs, flujos en n8n e inteligencia artificial.",
    items: [
      "Flujos automatizados con n8n",
      "Integraciones entre plataformas vía API",
      "Notificaciones y reportes automáticos",
      "Integraciones prácticas con IA",
    ],
  },
  {
    code: "03",
    title: "Consultoría y soluciones digitales",
    badge: "Acompañamiento",
    summary:
      "Acompañamos la digitalización ordenada de pequeños negocios y pymes, optimizando procesos antes de escribir código.",
    items: [
      "Digitalización de pequeños negocios",
      "Diagnóstico y optimización de procesos",
      "Mantenimiento y mejora evolutiva",
      "Arquitectura tecnológica a medida",
    ],
  },
];

export type ProjectCategory = "software" | "automatizacion";

export interface CaseStudy {
  code: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  status: string;
  sector: string;
  summary: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  outcome: string;
}

export const caseStudies: CaseStudy[] = [
  {
    code: "CB-01",
    title: "AgroAlerta",
    category: "software",
    categoryLabel: "Sistema Web",
    status: "Caso demostrativo",
    sector: "Sector agrícola",
    summary:
      "Plataforma integral para la gestión de parcelas, cultivos, campañas agrícolas, riegos, gastos, cosechas y ventas.",
    problem:
      "Productores y empresas agrícolas llevaban el control de campañas, costos por parcela y cosechas en cuadernos u hojas sueltas, perdiendo trazabilidad de rentabilidad.",
    solution:
      "Sistema web centralizado con registro por campaña y parcela, control operativo de riegos e insumos, y tablero financiero de gastos frente a ventas.",
    features: [
      "Gestión de parcelas, cultivos y campañas",
      "Registro y programación de riegos",
      "Control de gastos operativos e insumos",
      "Seguimiento de cosechas y ventas",
    ],
    stack: ["React", "Next.js", "TypeScript", "PostgreSQL", "REST API"],
    outcome:
      "Centraliza la trazabilidad de cada campaña agrícola en un único panel operativo.",
  },
  {
    code: "CB-02",
    title: "Delivery App",
    category: "software",
    categoryLabel: "Plataforma Operativa",
    status: "Caso demostrativo",
    sector: "Comercio y logística",
    summary:
      "Plataforma de gestión de pedidos y repartos con panel administrativo, control de roles y arquitectura cliente-servidor.",
    problem:
      "Negocios con reparto propio perdían visibilidad sobre el estado de cada pedido, asignaciones a repartidores y cierres diarios.",
    solution:
      "Aplicación web con autenticación por roles (administrador, operador, repartidor), flujo de estados en tiempo real y panel administrativo.",
    features: [
      "Panel administrativo de pedidos",
      "Autenticación y control de roles",
      "Seguimiento de estados de entrega",
      "Arquitectura frontend / backend desacoplada",
    ],
    stack: ["React", "Node.js", "TypeScript", "Auth RBAC", "Tailwind CSS"],
    outcome:
      "Ordena el flujo completo desde la recepción del pedido hasta la confirmación de entrega.",
  },
  {
    code: "CB-03",
    title: "Automatizaciones e Integraciones",
    category: "automatizacion",
    categoryLabel: "n8n & APIs",
    status: "Soluciones implementables",
    sector: "Pymes y servicios",
    summary:
      "Flujos automatizados con n8n, webhooks y APIs para conectar formularios, WhatsApp, CRM, hojas de cálculo y asistentes con IA.",
    problem:
      "Equipos comerciales y administrativos invertían horas diarias copiando datos entre formularios, correos, WhatsApp y hojas de cálculo.",
    solution:
      "Orquestación de flujos en n8n con validaciones, webhooks y enriquecimiento con IA para registrar leads, emitir alertas y generar resúmenes automáticos.",
    features: [
      "Captura automática de leads a CRM / Sheets",
      "Alertas inmediatas por WhatsApp o correo",
      "Sincronización entre sistemas vía API REST",
      "Clasificación y resumen de mensajes con IA",
    ],
    stack: ["n8n", "Webhooks", "REST APIs", "OpenAI / Gemini", "JSON"],
    outcome:
      "Reduce drásticamente tareas manuales repetitivas y tiempos de respuesta al cliente.",
  },
];

export interface PricingItem {
  id: string;
  name: string;
  range: string;
  timeline: string;
  scope: string;
  minPrice: number;
}

export const pricingCatalog: PricingItem[] = [
  {
    id: "landing",
    name: "Landing page",
    range: "S/350 – 700",
    timeline: "5 a 7 días",
    scope: "Diseño profesional, responsive, optimizada para captación y WhatsApp.",
    minPrice: 350,
  },
  {
    id: "web-corporativa",
    name: "Web empresarial",
    range: "S/700 – 1,500",
    timeline: "1 a 2 semanas",
    scope: "Múltiples secciones, catálogo o portafolio, formulario y SEO técnico base.",
    minPrice: 700,
  },
  {
    id: "automatizacion",
    name: "Automatización sencilla",
    range: "S/250 – 600",
    timeline: "3 a 5 días",
    scope: "Flujo en n8n conectando 2 a 3 herramientas con notificaciones automáticas.",
    minPrice: 250,
  },
  {
    id: "integracion-api",
    name: "Integración de API",
    range: "S/300 – 900",
    timeline: "4 a 7 días",
    scope: "Conexión entre plataformas, webhooks, transformación de datos y pruebas.",
    minPrice: 300,
  },
  {
    id: "sistema-admin",
    name: "Sistema administrativo",
    range: "Desde S/1,500",
    timeline: "3 a 5 semanas",
    scope: "Módulos de inventario, ventas, pedidos o gestión interna con roles.",
    minPrice: 1500,
  },
];

export const maintenancePlan = {
  name: "Mantenimiento mensual",
  range: "Desde S/100 / mes",
  description:
    "Monitoreo, respaldos, ajustes menores y soporte continuo como servicio independiente.",
};

export function whatsappUrl(message?: string): string | null {
  if (!site.whatsapp) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${site.whatsapp}${text}`;
}
