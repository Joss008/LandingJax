export const site = {
  name: "JAX",
  legalSubtitle: "Technology Solutions",
  tagline: "Transformamos procesos en soluciones digitales.",
  description:
    "Desarrollamos software a medida, automatizaciones mediante APIs e integraciones con IA para ayudar a empresas y negocios a optimizar procesos y escalar sus operaciones.",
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
      "Eliminamos tareas manuales repetitivas conectando tus herramientas actuales mediante APIs, webhooks e inteligencia artificial.",
    items: [
      "Integraciones entre plataformas vía API",
      "Automatización de tareas repetitivas",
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
    categoryLabel: "APIs & IA",
    status: "Soluciones implementables",
    sector: "Pymes y servicios",
    summary:
      "Conexión automática entre formularios, WhatsApp, CRM, hojas de cálculo y asistentes con IA mediante APIs y webhooks.",
    problem:
      "Equipos comerciales y administrativos invertían horas diarias copiando datos entre formularios, correos, WhatsApp y hojas de cálculo.",
    solution:
      "Servicios backend y webhooks personalizados con validaciones y enriquecimiento con IA para registrar leads, emitir alertas y generar resúmenes automáticos.",
    features: [
      "Captura automática de leads a CRM / Sheets",
      "Alertas inmediatas por WhatsApp o correo",
      "Sincronización entre sistemas vía API REST",
      "Clasificación y resumen de mensajes con IA",
    ],
    stack: ["REST APIs", "Webhooks", "Node.js", "OpenAI / Gemini", "JSON"],
    outcome:
      "Reduce drásticamente tareas manuales repetitivas y tiempos de respuesta al cliente.",
  },
];

export const solutionTypes = [
  {
    id: "landing",
    name: "Landing page o web corporativa",
    timeline: "Entrega ágil",
    scope: "Sitio profesional, responsive y optimizado para captar clientes y consultas directas.",
  },
  {
    id: "sistema-admin",
    name: "Sistema web administrativo",
    timeline: "Por hitos",
    scope: "Módulos a medida para inventario, ventas, pedidos, reportes y control de roles.",
  },
  {
    id: "integracion-api",
    name: "Integración de APIs y automatización",
    timeline: "A medida",
    scope: "Conexión entre tus plataformas actuales, webhooks, alertas y flujos asistidos con IA.",
  },
  {
    id: "consultoria",
    name: "Digitalización y soporte evolutivo",
    timeline: "Continuo",
    scope: "Diagnóstico de procesos, mejoras sobre sistemas existentes y mantenimiento.",
  },
];

export function whatsappUrl(message?: string): string | null {
  if (!site.whatsapp) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${site.whatsapp}${text}`;
}
