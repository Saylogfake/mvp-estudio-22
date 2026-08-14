window.STUDIO_DATA = (function () {
  var IMG = "assets/img/designs/";

  var categories = [
    { slug: "tatuajes", label: "Tatuajes", order: 1 },
    { slug: "piercing", label: "Piercing", order: 2 },
    { slug: "minimalista", label: "Minimalista", order: 3 },
    { slug: "blackwork", label: "Blackwork", order: 4 },
    { slug: "fine-line", label: "Fine Line", order: 5 },
    { slug: "geometrico", label: "Geométrico", order: 6 },
    { slug: "lettering", label: "Lettering", order: 7 },
    { slug: "exclusivos", label: "Diseños exclusivos", order: 8 }
  ];

  var designs = [
    {
      id: 24, slug: "diseno-024", ref: "Diseño #024", title: "Rosa y daga",
      category: "fine-line", style: "Fine Line",
      description: "Composición clásica de daga atravesando una rosa, ejecutada con línea fina y sombreado sutil. Un clásico atemporal con presencia editorial.",
      size: "8 cm", zone: "Antebrazo", price: "Desde USD 120", priceMin: 120,
      availability: "disponible", vip: false, exclusive: true, featured: true,
      tags: ["clásico", "rosas", "línea fina"],
      images: [IMG + "dagger-flower.svg", IMG + "floral.svg"],
      createdAt: "2025-11-02", status: "published", order: 1
    },
    {
      id: 12, slug: "diseno-012", ref: "Diseño #012", title: "Luna creciente",
      category: "minimalista", style: "Minimalista",
      description: "Luna creciente con estrellas en línea mínima. Un diseño discreto, elegante y fácil de integrar en cualquier zona del cuerpo.",
      size: "5 cm", zone: "Muñeca / Clavícula", price: "Desde USD 70", priceMin: 70,
      availability: "disponible", vip: false, exclusive: false, featured: true,
      tags: ["minimal", "luna", "estrellas"],
      images: [IMG + "moon.svg", IMG + "constellation.svg"],
      createdAt: "2025-10-14", status: "published", order: 2
    },
    {
      id: 31, slug: "diseno-031", ref: "Diseño #031", title: "Serpiente blackwork",
      category: "blackwork", style: "Blackwork",
      description: "Serpiente en blackwork con alto contraste y escamas trabajadas a mano. Diseño exclusivo del Club VIP.",
      size: "18 cm", zone: "Brazo / Espalda", price: null, priceMin: null,
      availability: "bajo-demanda", vip: true, exclusive: true, featured: true,
      tags: ["serpiente", "blackwork", "VIP"],
      images: [IMG + "snake.svg", IMG + "cross.svg"],
      createdAt: "2025-12-01", status: "published", order: 3
    },
    {
      id: 47, slug: "diseno-047", ref: "Diseño #047", title: "Mandala geométrica",
      category: "geometrico", style: "Geométrico",
      description: "Mandala construida sobre proporciones exactas y simetría perfecta. Ideal para zonas planas como espalda o tórax.",
      size: "14 cm", zone: "Espalda / Tórax", price: "Desde USD 180", priceMin: 180,
      availability: "disponible", vip: false, exclusive: false, featured: true,
      tags: ["mandala", "geometría", "simetría"],
      images: [IMG + "mandala.svg", IMG + "geometry.svg"],
      createdAt: "2025-09-20", status: "published", order: 4
    },
    {
      id: 58, slug: "diseno-058", ref: "Diseño #058", title: "Mariposa fine line",
      category: "fine-line", style: "Fine Line",
      description: "Mariposa en línea fina con delicados detalles internos. Un diseño sutil pensado para acompañar otras piezas.",
      size: "6 cm", zone: "Costilla / Tobillo", price: "Desde USD 90", priceMin: 90,
      availability: "disponible", vip: false, exclusive: false, featured: false,
      tags: ["mariposa", "femenino", "línea fina"],
      images: [IMG + "butterfly.svg", IMG + "moon.svg"],
      createdAt: "2025-08-11", status: "published", order: 5
    },
    {
      id: 36, slug: "diseno-036", ref: "Diseño #036", title: "Lettering script",
      category: "lettering", style: "Lettering",
      description: "Lettering caligráfico trabajado como pieza independiente. Frases, fechas y nombres con composición editorial.",
      size: "Variable", zone: "Según composición", price: "Desde USD 110", priceMin: 110,
      availability: "disponible", vip: false, exclusive: false, featured: false,
      tags: ["frases", "script", "caligrafía"],
      images: [IMG + "lettering.svg", IMG + "dagger-flower.svg"],
      createdAt: "2025-07-05", status: "published", order: 6
    },
    {
      id: 19, slug: "diseno-019", ref: "Diseño #019", title: "León geométrico",
      category: "blackwork", style: "Geométrico",
      description: "León construido con planos facetados y rellenos de alto contraste. Fuerza y geometría en una sola pieza.",
      size: "20 cm", zone: "Bíceps / Hombro", price: "Desde USD 260", priceMin: 260,
      availability: "reservado", vip: false, exclusive: true, featured: false,
      tags: ["león", "facetado", "fuerza"],
      images: [IMG + "lion.svg", IMG + "mandala.svg"],
      createdAt: "2025-06-18", status: "published", order: 7
    },
    {
      id: 73, slug: "diseno-073", ref: "Diseño #073", title: "Ola tradicional",
      category: "blackwork", style: "Blackwork",
      description: "Ola estilo oriental con movimiento contenido. Pieza exclusiva VIP de gran formato y alto impacto.",
      size: "25 cm", zone: "Antebrazo / Pierna", price: null, priceMin: null,
      availability: "bajo-demanda", vip: true, exclusive: true, featured: false,
      tags: ["ola", "oriental", "VIP"],
      images: [IMG + "wave.svg", IMG + "snake.svg"],
      createdAt: "2025-12-18", status: "published", order: 8
    },
    {
      id: 5, slug: "diseno-005", ref: "Diseño #005", title: "Geometría sagrada",
      category: "geometrico", style: "Minimalista",
      description: "Composición de círculos y polígonos sobre proporción áurea. Un clásico del estilo geométrico en su forma más pura.",
      size: "10 cm", zone: "Nuca / Muñeca", price: "Desde USD 130", priceMin: 130,
      availability: "disponible", vip: false, exclusive: false, featured: false,
      tags: ["sagrado", "círculos", "mínimo"],
      images: [IMG + "geometry.svg", IMG + "mandala.svg"],
      createdAt: "2025-05-22", status: "published", order: 9
    },
    {
      id: 42, slug: "diseno-042", ref: "Diseño #042", title: "Ramo floral",
      category: "fine-line", style: "Fine Line",
      description: "Florales finos que se adaptan a la anatomía. Composiciones orgánicas con caída natural.",
      size: "9 cm", zone: "Hombro / Costilla", price: "Desde USD 140", priceMin: 140,
      availability: "disponible", vip: false, exclusive: false, featured: false,
      tags: ["florales", "orgánico", "línea fina"],
      images: [IMG + "floral.svg", IMG + "butterfly.svg"],
      createdAt: "2025-04-03", status: "published", order: 10
    },
    {
      id: 88, slug: "diseno-088", ref: "Diseño #088", title: "Constelación",
      category: "minimalista", style: "Minimalista",
      description: "Constelación conectada por líneas finas y puntos. Exclusivo del Club VIP, disponible por tiempo limitado.",
      size: "4 cm", zone: "Clavícula / Costilla", price: null, priceMin: null,
      availability: "bajo-demanda", vip: true, exclusive: true, featured: false,
      tags: ["constelación", "estrellas", "VIP"],
      images: [IMG + "constellation.svg", IMG + "moon.svg"],
      createdAt: "2026-01-08", status: "published", order: 11
    },
    {
      id: 61, slug: "diseno-061", ref: "Diseño #061", title: "Cruz ornamental",
      category: "blackwork", style: "Blackwork",
      description: "Cruz de líneas firmes y detalles ornamentales. Trabajo manual con presencia fuerte y carácter propio.",
      size: "12 cm", zone: "Antebrazo / Pecho", price: "Desde USD 160", priceMin: 160,
      availability: "disponible", vip: false, exclusive: false, featured: false,
      tags: ["cruz", "ornamental", "tradicional"],
      images: [IMG + "cross.svg", IMG + "geometry.svg"],
      createdAt: "2025-03-15", status: "published", order: 12
    }
  ];

  var gallery = [
    { id: 1, title: "Rosa y daga", category: "tattoos", img: IMG + "dagger-flower.svg", ratio: "tall" },
    { id: 2, title: "Industrial barbell", category: "piercings", img: IMG + "piercing.svg", ratio: "tall" },
    { id: 3, title: "Serpiente blackwork", category: "blackwork", img: IMG + "snake.svg", ratio: "tall" },
    { id: 4, title: "Luna creciente", category: "fine-line", img: IMG + "moon.svg", ratio: "wide" },
    { id: 5, title: "Joyería de titanio", category: "joyeria", img: IMG + "jewelry.svg", ratio: "tall" },
    { id: 6, title: "Mandala geométrica", category: "tattoos", img: IMG + "mandala.svg", ratio: "tall" },
    { id: 7, title: "Healing · Día 21", category: "healing", img: IMG + "arm.svg", ratio: "wide" },
    { id: 8, title: "Mariposa fine line", category: "fine-line", img: IMG + "butterfly.svg", ratio: "wide" },
    { id: 9, title: "León geométrico", category: "blackwork", img: IMG + "lion.svg", ratio: "tall" },
    { id: 10, title: "Ola oriental", category: "blackwork", img: IMG + "wave.svg", ratio: "tall" },
    { id: 11, title: "Nave industrial", category: "piercings", img: IMG + "piercing.svg", ratio: "wide" },
    { id: 12, title: "Constelación", category: "fine-line", img: IMG + "constellation.svg", ratio: "wide" },
    { id: 13, title: "Lettering script", category: "tattoos", img: IMG + "lettering.svg", ratio: "wide" },
    { id: 14, title: "Geometría sagrada", category: "tattoos", img: IMG + "geometry.svg", ratio: "wide" },
    { id: 15, title: "Curación en proceso", category: "healing", img: IMG + "arm.svg", ratio: "tall" },
    { id: 16, title: "Ramo floral", category: "tattoos", img: IMG + "floral.svg", ratio: "tall" },
    { id: 17, title: "Cruz ornamental", category: "blackwork", img: IMG + "cross.svg", ratio: "tall" },
    { id: 18, title: "Piercing de hélice", category: "piercings", img: IMG + "jewelry.svg", ratio: "wide" },
    { id: 19, title: "Estudios de línea", category: "fine-line", img: IMG + "dagger-flower.svg", ratio: "wide" },
    { id: 20, title: "Arm stack", category: "piercings", img: IMG + "piercing.svg", ratio: "tall" }
  ];

  var galleryCategories = [
    { slug: "todos", label: "Todos" },
    { slug: "tattoos", label: "Tattoos" },
    { slug: "piercings", label: "Piercings" },
    { slug: "fine-line", label: "Fine Line" },
    { slug: "blackwork", label: "Blackwork" },
    { slug: "healing", label: "Healing" },
    { slug: "joyeria", label: "Joyería" }
  ];

  var faqs = [
    {
      id: 1, category: "agenda", question: "¿Cómo puedo agendar una cita?",
      answer: "El método más rápido es escribirnos por WhatsApp con el diseño que te interesa. También podés usar el formulario de contacto. Te responderemos con disponibilidad, presupuesto y requisitos de preparación."
    },
    {
      id: 2, category: "proceso", question: "¿Cómo funciona el proceso?",
      answer: "1) Explorás el catálogo y elegís un diseño. 2) Nos escribís por WhatsApp para agendar. 3) Hacemos una consulta previa (presencial o virtual) para ajustar tamaño, zona y detalles. 4) El día de la cita realizamos el trabajo y te entregamos las instrucciones de cuidado."
    },
    {
      id: 3, category: "precio", question: "¿Cuánto cuesta un tatuaje?",
      answer: "Cada pieza es única. Los precios orientativos de cada diseño aparecen en su ficha. El presupuesto final depende del tamaño, la complejidad, la zona y el número de sesiones."
    },
    {
      id: 4, category: "precio", question: "¿Qué factores determinan el precio?",
      answer: "Tamaño, nivel de detalle, estilo, ubicación en el cuerpo, tiempo estimado de sesión y, en algunos casos, la exclusividad del diseño. Siempre te damos un presupuesto cerrado antes de agendar."
    },
    {
      id: 5, category: "materiales", question: "¿Qué materiales utilizan?",
      answer: "Agujas y cartuchos descartables de grado médico, tintas de alta pigmentación homologadas, máquinas profesionales y materiales nuevos abiertos frente a vos en cada sesión."
    },
    {
      id: 6, category: "piercing", question: "¿Qué cuidados necesita un piercing?",
      answer: "Limpiar dos veces al día con solución salina, evitar tocar con las manos sin lavar, no girar la joyería y evitar piscinas o saunas durante las primeras semanas. Te entregamos una guía completa al colocarlo."
    },
    {
      id: 7, category: "piercing", question: "¿Cuánto tarda en cicatrizar?",
      answer: "Un piercing en lóbulo tarda entre 6 y 8 semanas; en cartílago, entre 4 y 12 meses. El tatuaje cicatriza la capa superficial en 2 o 3 semanas y completa su asentamiento en alrededor de un mes."
    },
    {
      id: 8, category: "diseño", question: "¿Puedo llevar mi propio diseño?",
      answer: "Sí. Podés traer referencias, bocetos o una idea. La trabajamos junto a vos para adaptarla a tu cuerpo y transformarla en una pieza profesional y permanente."
    },
    {
      id: 9, category: "diseño", question: "¿Puedo modificar un diseño?",
      answer: "Por supuesto. Los diseños del catálogo son puntos de partida. Tamaño, orientación, estilo y detalles se ajustan en la consulta previa hasta que quede exactamente como lo imaginás."
    },
    {
      id: 10, category: "vip", question: "¿Cómo funciona STUDIO22 VIP?",
      answer: "El Club VIP es nuestra comunidad de clientes. Con tu membresía recibís acceso anticipado a nuevos diseños, piezas exclusivas, promociones y lanzamientos antes que el público general, además de contenido y beneficios especiales."
    }
  ];

  var vipPlans = [
    {
      id: 1, name: "STUDIO22 VIP", price: "USD 5 / mes", billing: "Mensual, sin permanencia",
      features: [
        "Acceso anticipado a nuevos diseños",
        "Diseños exclusivos solo para miembros",
        "Promociones y descuentos especiales",
        "Lanzamientos antes que el público general",
        "Invitaciones a eventos del estudio",
        "Contenido y novedades en primicia"
      ]
    }
  ];

  var promotions = [
    {
      id: 1, title: "Lanzamiento: Constelación", badge: "Solo VIP",
      text: "Primera semana de reservas con 15% off para miembros del club.",
      validUntil: "2026-08-31", vipOnly: true
    },
    {
      id: 2, title: "Nueva joyería de titanio", badge: "Novedad",
      text: "Joyería de titanio y acero quirúrgico disponible en el estudio.",
      validUntil: "2026-09-15", vipOnly: false
    }
  ];

  var testimonials = [
    {
      id: 1, name: "Lucas M.", vip: true,
      text: "Entré por un diseño y salí con una pieza que superó lo que imaginaba. El proceso, la atención y el ambiente son de otro nivel."
    },
    {
      id: 2, name: "Camila R.", vip: true,
      text: "El Club VIP vale cada centavo. Vi el lanzamiento de la ola una semana antes que nadie y pude reservarla con descuento."
    },
    {
      id: 3, name: "Agustín P.", vip: false,
      text: "Todas mis piezas las hice en STUDIO22. Línea fina impecable y cuidados explicados al detalle. Es mi estudio de confianza."
    }
  ];

  var featuredSelection = [24, 12, 31, 47];

  return {
    categories: categories,
    designs: designs,
    gallery: gallery,
    galleryCategories: galleryCategories,
    faqs: faqs,
    vipPlans: vipPlans,
    promotions: promotions,
    testimonials: testimonials,
    featuredSelection: featuredSelection,
    bySlug: function (slug) {
      return designs.find(function (d) { return d.slug === slug; });
    },
    categoryLabel: function (slug) {
      var c = categories.find(function (x) { return x.slug === slug; });
      return c ? c.label : slug;
    }
  };
})();
