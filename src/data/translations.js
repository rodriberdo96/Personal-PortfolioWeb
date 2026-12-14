export const translations = {
  en: {
    nav: {
      services: "Services",
      work: "Case Studies",
      process: "Process",
      capabilities: "Capabilities",
      contact: "Contact",
      cta: "Start a Project",
      studioLabel: "Web Engineering",
    },
    hero: {
      status: "Available for new client engagements",
      headlinePre: "Websites & web applications",
      headlineAccent: "engineered for business growth.",
      description:
        "I partner with businesses, founders, and teams to design and build fast, reliable websites, full-stack React & Node.js applications, and automated workflows that convert visitors into clients.",
      ctaPrimary: "Start a Project",
      ctaSecondary: "View Case Studies",
      trustLine: "Based in Buenos Aires · Working with clients across LATAM, US & Europe",
      showcaseLabel: "Recent Production Launches",
      showcaseBadge: "Live",
      metrics: {
        years: "Years Experience",
        shipped: "Shipped Projects",
        clients: "Live Client Sites",
      },
      highlights: [
        "Mobile-First & Responsive",
        "Performance & SEO Ready",
        "Clean Full-Stack Architecture",
      ],
      visitLive: "Open Live Site",
      focusStrip: [
        "Business Websites",
        "React & TypeScript",
        "Node.js APIs",
        "E-Commerce Systems",
        "Workflow Automation",
      ],
    },
    services: {
      eyebrow: "Services",
      title: "Focused engineering built around measurable outcomes.",
      description:
        "Whether launching a high-trust business website or shipping a custom web platform, every engagement is built for speed, clarity, and long-term maintainability.",
      items: [
        {
          number: "01",
          scopeIndex: 0,
          title: "Business Websites & Landing Pages",
          description:
            "Custom-designed, responsive websites built to elevate your brand credibility, rank well in search, and turn traffic into qualified inquiries.",
          deliverables: ["Mobile-first UI/UX", "Technical SEO setup", "Conversion & lead flows"],
        },
        {
          number: "02",
          scopeIndex: 1,
          title: "Full-Stack Web Applications",
          description:
            "End-to-end React and Node.js products including dashboards, client portals, e-commerce platforms, authentication, and scalable data models.",
          deliverables: ["React & TypeScript UI", "Node.js / Express APIs", "Production deployment"],
        },
        {
          number: "03",
          scopeIndex: 4,
          title: "API & Third-Party Integrations",
          description:
            "Clean backend architecture connecting payment gateways, CRMs, maps, booking flows, and external services into one reliable system.",
          deliverables: ["REST API architecture", "Stripe & CRM hooks", "Secure auth & validation"],
        },
        {
          number: "04",
          scopeIndex: 4,
          title: "Workflow & AI Automation",
          description:
            "Automated lead qualification, WhatsApp intake, and operational pipelines using Make.com, n8n, and AI agents to eliminate manual bottlenecks.",
          deliverables: ["Make.com & n8n flows", "WhatsApp lead routing", "Webhook orchestration"],
        },
      ],
      inquireService: "Inquire about this service",
      principal: {
        eyebrow: "Principal Engineer",
        bio: "I'm Rodrigo Berdomás, an independent Full Stack Web Engineer based in Buenos Aires. I work directly with business owners and product teams—without agency bloat—delivering polished interfaces and dependable backend code from discovery through launch.",
        ctaCv: "Download Profile / CV",
        ctaContact: "Discuss Your Project",
      },
    },
    work: {
      eyebrow: "Selected Work",
      title: "Client websites & production systems.",
      description:
        "Real-world websites, full-stack web applications, and automation pipelines engineered for reliability and business impact.",
      moreGithub: "GitHub Archive",
      filters: {
        all: "All Work",
        client: "Client Websites",
        fullstack: "Full-Stack Apps",
        automation: "Automation & AI",
      },
      visitSite: "Visit Live Site",
      viewCode: "Source Code",
      viewDetails: "Project Overview",
      buildSimilar: "Build something similar",
      modalOutcomesLabel: "Key Highlights & Deliverables",
      modalStackLabel: "Technologies Used",
      liveBadge: "Live Production",
      moreWorkTitle: "Additional Platforms & Engineering Builds",
      items: {
        bamovil: {
          title: "Buenos Aires Móvil",
          subtitle: "Out-of-Home Advertising Platform",
          kicker: "Featured Client Website",
          description:
            "Complete digital relaunch for a Buenos Aires outdoor advertising company. Built a fast, dark-themed corporate site featuring an interactive Leaflet coverage map, bus route explorer, service catalog, and conversion-focused lead intake.",
          outcomes: [
            "Interactive AMBA coverage map with Leaflet",
            "Bus route & media format explorer",
            "Mobile-first lead generation architecture",
          ],
        },
        drluciano: {
          title: "Dr. Luciano Ruggeri",
          subtitle: "Aesthetic & Restorative Dentistry",
          kicker: "Live Client Website",
          description:
            "High-trust clinical website for a specialist dental practice in Palermo, Buenos Aires. Designed with refined typography, direct WhatsApp consultation booking, treatment showcases, and local SEO structure.",
          outcomes: [
            "Direct WhatsApp & appointment booking flow",
            "Clinical treatment & case presentation",
            "Local SEO architecture for Palermo, CABA",
          ],
        },
        aiBuilder: {
          title: "AI Website Builder Pro",
          kicker: "Full-Stack SaaS",
          description:
            "Full-stack application that generates responsive websites from natural-language prompts with real-time preview and streamlined deployment.",
        },
        ecommerce: {
          title: "E-Commerce Full-Stack Platform",
          kicker: "Full-Stack Application",
          description:
            "End-to-end ordering and commerce platform built with React, Node.js, JWT authentication, cart workflows, Stripe checkout, and order management.",
        },
        interior: {
          title: "Hakz Interior Design",
          kicker: "Client Website",
          description:
            "Editorial brand website for an interior design studio, highlighting project photography, studio positioning, and clear client inquiry pathways.",
        },
        chatbot: {
          title: "Real Estate WhatsApp Automation",
          kicker: "Workflow Automation",
          description:
            "Automated WhatsApp lead intake and qualification workflow built with Make.com, webhooks, and CRM routing to respond to prospects instantly.",
        },
        agent: {
          title: "AI Agent & Tools Assistant",
          kicker: "AI Integration",
          description:
            "Conversational AI assistant built with Relevance AI, combining tool integrations, structured reasoning, and automated task execution.",
        },
        backend: {
          title: "Commerce REST API Architecture",
          kicker: "Backend System",
          description:
            "API-first Node.js & MongoDB backend featuring secure JWT authentication, structured product/order models, and scalable storefront endpoints.",
        },
        monorepo: {
          title: "Monorepo Commerce Architecture",
          kicker: "System Architecture",
          description:
            "Modular monorepo architecture sharing domain types, API contracts, and UI packages across storefront and admin applications.",
        },
      },
    },
    process: {
      eyebrow: "How We Work",
      title: "A clear, predictable path from idea to launch.",
      description:
        "Direct communication, transparent milestones, and clean execution at every stage of the project.",
      steps: [
        {
          number: "01",
          timeframe: "Days 1–3",
          title: "Discovery & Strategy",
          description:
            "We align on business goals, target audience, scope, and technical requirements to define a focused roadmap before writing code.",
          output: "Project scope, sitemap, technical plan & fixed milestone timeline.",
        },
        {
          number: "02",
          timeframe: "Week 1",
          title: "UI/UX & Architecture",
          description:
            "I design clean, responsive layouts and plan the component structure, data flows, and integrations for seamless desktop and mobile use.",
          output: "Responsive visual direction, component system & data/API blueprint.",
        },
        {
          number: "03",
          timeframe: "Weeks 2–3",
          title: "Engineering & QA",
          description:
            "Iterative development with modern React, TypeScript, and Node.js—tested across mobile devices, browsers, and real-world network conditions.",
          output: "Staging preview link, cross-device mobile QA & performance checks.",
        },
        {
          number: "04",
          timeframe: "Launch",
          title: "Launch & Ongoing Support",
          description:
            "Smooth deployment with SEO fundamentals, performance tuning, analytics, and clear documentation so your team stays in full control.",
          output: "Production launch, domain/SSL setup, SEO metadata & post-launch support.",
        },
      ],
      selectedOutputLabel: "Phase Deliverable",
      nextStepLabel: "Next Step",
    },
    capabilities: {
      eyebrow: "Technical Capabilities",
      title: "Modern stack chosen for reliability and speed.",
      description:
        "Proven technologies that keep your site fast, maintainable, and easy to scale as your business grows.",
      groups: {
        frontend: {
          title: "Frontend Engineering",
          summary: "Responsive interfaces, corporate websites, dashboards, and accessible component systems.",
        },
        backend: {
          title: "Backend & Data",
          summary: "Secure REST APIs, authentication, database modeling, and commerce workflows.",
        },
        tools: {
          title: "Cloud & Delivery",
          summary: "Automated deployments, version control, containerization, and interactive mapping.",
        },
        automation: {
          title: "Automation & AI",
          summary: "Webhook pipelines, CRM integrations, WhatsApp routing, and AI-assisted workflows.",
        },
      },
    },
    contact: {
      eyebrow: "Start a Conversation",
      title: "Ready to build or upgrade your website?",
      description:
        "Tell me about your business goals, timeline, and what you need built. I respond within 24 hours with clear next steps.",
      directLabel: "Direct Channels",
      scopeLabel: "What are you looking to build?",
      projectTypes: [
        "Business Website",
        "Web Application",
        "Website Redesign",
        "E-Commerce",
        "API / Automation",
      ],
      timelineLabel: "Target timeline",
      timelines: ["ASAP (2–4 weeks)", "1–2 months", "Flexible"],
      copyEmail: "Copy",
      copiedEmail: "Copied",
      preselectedNotice: "Pre-selected from",
      sendAnother: "Send another inquiry",
      cards: {
        email: "Email",
        whatsapp: "WhatsApp",
        location: "Location",
      },
      labelName: "Full name",
      labelEmail: "Work or personal email",
      labelDetails: "Project overview",
      placeholderName: "Alex Rivera",
      placeholderEmail: "alex@company.com",
      placeholderDetails:
        "Share a brief summary of your project, goals, target launch date, or existing website URL...",
      submit: "Send Email Inquiry",
      sendWhatsapp: "Send via WhatsApp",
      sending: "Sending...",
      toastSuccessTitle: "Inquiry received",
      toastSuccessDesc: "Thank you for reaching out. I'll reply within 24 hours.",
      toastErrorTitle: "Unable to send via form",
      toastErrorDesc: "You can send your details via WhatsApp below or email me directly at",
      responseNote: "Typically responds within 24 hours · English & Español",
      fastReplyWhatsapp: "Need a faster reply? Message on WhatsApp",
      waGreeting: "Hi Rodrigo! I'd like to inquire about a project:",
      waScope: "Scope",
      waTimeline: "Timeline",
      waName: "Name",
      waEmail: "Email",
      waDetails: "Details",
    },
    footer: {
      tagline:
        "Independent web engineering focused on fast, conversion-ready business websites, full-stack applications, and operational automation.",
      navigation: "Navigation",
      connect: "Connect",
      copyright: "All rights reserved.",
      backToTop: "Back to top",
    },
  },
  es: {
    nav: {
      services: "Servicios",
      work: "Casos de Éxito",
      process: "Proceso",
      capabilities: "Tecnologías",
      contact: "Contacto",
      cta: "Iniciar Proyecto",
      studioLabel: "Ingeniería Web",
    },
    hero: {
      status: "Disponible para nuevos proyectos",
      headlinePre: "Sitios web y aplicaciones",
      headlineAccent: "diseñadas para hacer crecer tu negocio.",
      description:
        "Acompaño a empresas, profesionales y startups en el diseño y desarrollo de sitios web veloces, aplicaciones full-stack en React y Node.js, y automatizaciones que convierten visitas en clientes.",
      ctaPrimary: "Iniciar un Proyecto",
      ctaSecondary: "Ver Casos de Éxito",
      trustLine: "Buenos Aires, Argentina · Trabajo remoto con clientes en LATAM, EE. UU. y Europa",
      showcaseLabel: "Lanzamientos Recientes en Producción",
      showcaseBadge: "En vivo",
      metrics: {
        years: "Años de Experiencia",
        shipped: "Proyectos Entregados",
        clients: "Sitios de Clientes",
      },
      highlights: [
        "Diseño Mobile-First",
        "Rendimiento y SEO Técnico",
        "Arquitectura Full-Stack Escalable",
      ],
      visitLive: "Abrir Sitio",
      focusStrip: [
        "Sitios Web Corporativos",
        "React & TypeScript",
        "APIs en Node.js",
        "E-Commerce a Medida",
        "Automatización de Flujos",
      ],
    },
    services: {
      eyebrow: "Servicios",
      title: "Ingeniería enfocada en resultados medibles.",
      description:
        "Ya sea lanzar un sitio institucional de alta confianza o desarrollar una plataforma a medida, cada proyecto se construye priorizando velocidad, claridad y mantenibilidad.",
      items: [
        {
          number: "01",
          scopeIndex: 0,
          title: "Sitios Web Corporativos y Landing Pages",
          description:
            "Sitios web a medida y responsivos diseñados para fortalecer la imagen de tu marca, posicionarse en buscadores y generar consultas calificadas.",
          deliverables: ["UI/UX mobile-first", "SEO técnico y velocidad", "Flujos de conversión y WhatsApp"],
        },
        {
          number: "02",
          scopeIndex: 1,
          title: "Aplicaciones Web Full-Stack",
          description:
            "Productos completos en React y Node.js: paneles de gestión, portales de clientes, tiendas online, autenticación y bases de datos escalables.",
          deliverables: ["Frontend React & TypeScript", "APIs Node.js / Express", "Despliegue en producción"],
        },
        {
          number: "03",
          scopeIndex: 4,
          title: "APIs e Integraciones de Terceros",
          description:
            "Arquitectura backend limpia para conectar pasarelas de pago, CRMs, mapas interactivos, sistemas de turnos y servicios externos.",
          deliverables: ["Arquitectura REST API", "Integración Stripe y CRM", "Seguridad y autenticación"],
        },
        {
          number: "04",
          scopeIndex: 4,
          title: "Automatización de Procesos e IA",
          description:
            "Calificación automática de leads, flujos de atención en WhatsApp y automatizaciones operativas con Make.com, n8n y agentes de IA.",
          deliverables: ["Flujos Make.com y n8n", "Atención por WhatsApp", "Orquestación con Webhooks"],
        },
      ],
      inquireService: "Consultar por este servicio",
      principal: {
        eyebrow: "Ingeniero Principal",
        bio: "Soy Rodrigo Berdomás, Ingeniero Web Full Stack independiente radicado en Buenos Aires. Trabajo de forma directa con dueños de negocios y equipos de producto —sin intermediarios— entregando interfaces cuidadas y código confiable de principio a fin.",
        ctaCv: "Descargar Perfil / CV",
        ctaContact: "Consultar por tu Proyecto",
      },
    },
    work: {
      eyebrow: "Casos Seleccionados",
      title: "Sitios de clientes y sistemas en producción.",
      description:
        "Sitios web comerciales, aplicaciones full-stack y sistemas de automatización diseñados para generar impacto real.",
      moreGithub: "Ver en GitHub",
      filters: {
        all: "Todos",
        client: "Sitios de Clientes",
        fullstack: "Apps Full-Stack",
        automation: "Automatización e IA",
      },
      visitSite: "Visitar Sitio",
      viewCode: "Ver Código",
      viewDetails: "Ver Detalles",
      buildSimilar: "Construir algo similar",
      modalOutcomesLabel: "Aspectos Destacados y Entregables",
      modalStackLabel: "Tecnologías Utilizadas",
      liveBadge: "En Producción",
      moreWorkTitle: "Otras Plataformas y Desarrollos",
      items: {
        bamovil: {
          title: "Buenos Aires Móvil",
          subtitle: "Plataforma de Publicidad en Vía Pública",
          kicker: "Caso de Cliente Destacado",
          description:
            "Rediseño digital integral para una empresa de publicidad en vía pública en Buenos Aires. Sitio corporativo moderno con mapa interactivo de cobertura en Leaflet, explorador de líneas, catálogo de servicios y captación optimizada.",
          outcomes: [
            "Mapa interactivo de cobertura AMBA con Leaflet",
            "Explorador de recorridos y formatos publicitarios",
            "Arquitectura mobile-first orientada a consultas",
          ],
        },
        drluciano: {
          title: "Dr. Luciano Ruggeri",
          subtitle: "Odontología Estética y Restauradora",
          kicker: "Sitio de Cliente en Vivo",
          description:
            "Sitio web institucional de alta confianza para consultorio odontológico en Palermo, Buenos Aires. Diseñado con tipografía refinada, solicitud directa de turnos por WhatsApp, presentación de tratamientos y SEO local.",
          outcomes: [
            "Flujo directo de turnos y consultas por WhatsApp",
            "Catálogo de tratamientos y casos clínicos",
            "Estructura SEO local para Palermo, CABA",
          ],
        },
        aiBuilder: {
          title: "AI Website Builder Pro",
          kicker: "SaaS Full-Stack",
          description:
            "Aplicación full-stack que genera sitios web responsivos a partir de instrucciones en lenguaje natural, con vista previa en tiempo real.",
        },
        ecommerce: {
          title: "Plataforma E-Commerce Full-Stack",
          kicker: "Aplicación Full-Stack",
          description:
            "Sistema de comercio electrónico completo en React y Node.js con autenticación JWT, carrito, pagos con Stripe y gestión de pedidos.",
        },
        interior: {
          title: "Hakz Interior Design",
          kicker: "Sitio de Cliente",
          description:
            "Sitio web editorial para estudio de diseño de interiores, enfocado en narrativa visual, posicionamiento de marca y captación de clientes.",
        },
        chatbot: {
          title: "Automatización WhatsApp Inmobiliaria",
          kicker: "Automatización",
          description:
            "Flujo automatizado en WhatsApp con Make.com, webhooks y CRM para calificar consultas inmobiliarias y responder al instante.",
        },
        agent: {
          title: "Plataforma de Agente IA y Herramientas",
          kicker: "Integración IA",
          description:
            "Asistente conversacional desarrollado con Relevance AI integrando herramientas externas, razonamiento estructurado y automatización.",
        },
        backend: {
          title: "Arquitectura API REST E-Commerce",
          kicker: "Sistema Backend",
          description:
            "Backend API-first en Node.js y MongoDB con autenticación segura JWT, modelado de productos/órdenes y endpoints escalables.",
        },
        monorepo: {
          title: "Arquitectura E-Commerce Monorepo",
          kicker: "Arquitectura de Sistemas",
          description:
            "Arquitectura modular en monorepo compartiendo modelos, contratos de API y componentes entre tienda y panel administrativo.",
        },
      },
    },
    process: {
      eyebrow: "Cómo Trabajo",
      title: "Un proceso claro desde la idea hasta el lanzamiento.",
      description:
        "Comunicación directa, hitos transparentes y ejecución técnica cuidada en cada etapa.",
      steps: [
        {
          number: "01",
          timeframe: "Días 1–3",
          title: "Diagnóstico y Estrategia",
          description:
            "Definimos objetivos comerciales, público objetivo, alcance y requisitos técnicos para trazar una hoja de ruta clara antes de programar.",
          output: "Alcance definido, mapa del sitio, plan técnico y cronograma de hitos.",
        },
        {
          number: "02",
          timeframe: "Semana 1",
          title: "Diseño UI/UX y Arquitectura",
          description:
            "Diseño interfaces limpias y responsivas junto con la estructura de componentes, flujos de datos e integraciones para móvil y escritorio.",
          output: "Dirección visual responsiva, sistema de componentes y arquitectura de datos.",
        },
        {
          number: "03",
          timeframe: "Semanas 2–3",
          title: "Desarrollo y Pruebas",
          description:
            "Implementación iterativa en React, TypeScript y Node.js, probada en dispositivos móviles reales, navegadores y distintas velocidades de red.",
          output: "Entorno de vista previa, QA en móviles reales y optimización de rendimiento.",
        },
        {
          number: "04",
          timeframe: "Lanzamiento",
          title: "Lanzamiento y Acompañamiento",
          description:
            "Despliegue en producción con SEO técnico, optimización de carga, analíticas y documentación clara para que mantengas control total.",
          output: "Publicación en producción, dominio/SSL, SEO técnico y soporte post-lanzamiento.",
        },
      ],
      selectedOutputLabel: "Entregable de esta etapa",
      nextStepLabel: "Siguiente etapa",
    },
    capabilities: {
      eyebrow: "Capacidades Técnicas",
      title: "Tecnologías modernas elegidas por su solidez y velocidad.",
      description:
        "Un stack probado que mantiene tu sitio rápido, estable y preparado para crecer junto a tu negocio.",
      groups: {
        frontend: {
          title: "Ingeniería Frontend",
          summary: "Interfaces responsivas, sitios corporativos, paneles y sistemas de componentes accesibles.",
        },
        backend: {
          title: "Backend y Datos",
          summary: "APIs REST seguras, autenticación, modelado de bases de datos y flujos transaccionales.",
        },
        tools: {
          title: "Cloud y Despliegue",
          summary: "Despliegues continuos, control de versiones, contenedores y mapas interactivos.",
        },
        automation: {
          title: "Automatización e IA",
          summary: "Webhooks, integraciones CRM, flujos de WhatsApp y automatizaciones asistidas por IA.",
        },
      },
    },
    contact: {
      eyebrow: "Hablemos de tu Proyecto",
      title: "¿Listo para lanzar o renovar tu sitio web?",
      description:
        "Cuéntame sobre tu negocio, tus objetivos y los tiempos que manejas. Respondo en menos de 24 horas con los próximos pasos.",
      directLabel: "Canales Directos",
      scopeLabel: "¿Qué necesitas construir?",
      projectTypes: [
        "Sitio Web Corporativo",
        "Aplicación Web",
        "Rediseño Web",
        "E-Commerce",
        "API / Automatización",
      ],
      timelineLabel: "Plazo estimado",
      timelines: ["Lo antes posible (2–4 sem.)", "1–2 meses", "Flexible"],
      copyEmail: "Copiar",
      copiedEmail: "Copiado",
      preselectedNotice: "Preseleccionado desde",
      sendAnother: "Enviar otra consulta",
      cards: {
        email: "Correo",
        whatsapp: "WhatsApp",
        location: "Ubicación",
      },
      labelName: "Nombre completo",
      labelEmail: "Correo electrónico",
      labelDetails: "Detalles del proyecto",
      placeholderName: "Tu Nombre",
      placeholderEmail: "tu@empresa.com",
      placeholderDetails:
        "Cuéntame brevemente sobre tu proyecto, objetivos, fecha estimada o sitio web actual...",
      submit: "Enviar por Correo",
      sendWhatsapp: "Enviar por WhatsApp",
      sending: "Enviando...",
      toastSuccessTitle: "Consulta enviada",
      toastSuccessDesc: "Gracias por escribir. Te responderé en menos de 24 horas.",
      toastErrorTitle: "No se pudo enviar el formulario",
      toastErrorDesc: "Puedes enviar tu consulta por WhatsApp abajo o escribirme a",
      responseNote: "Respuesta habitual en menos de 24 horas · Español & English",
      fastReplyWhatsapp: "¿Buscas una respuesta más rápida? Escribir por WhatsApp",
      waGreeting: "¡Hola Rodrigo! Quiero consultar por un proyecto:",
      waScope: "Tipo",
      waTimeline: "Plazo",
      waName: "Nombre",
      waEmail: "Correo",
      waDetails: "Detalles",
    },
    footer: {
      tagline:
        "Ingeniería web independiente enfocada en sitios corporativos rápidos, aplicaciones full-stack y automatización operativa.",
      navigation: "Navegación",
      connect: "Contacto",
      copyright: "Todos los derechos reservados.",
      backToTop: "Volver arriba",
    },
  },
};
