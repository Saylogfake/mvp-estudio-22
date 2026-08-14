window.STUDIO_CONFIG = {
  brand: {
    name: "STUDIO 22",
    tagline: "Body Piercing & Tattoo",
    taglineAlt: "Arte que llevas contigo."
  },
  whatsapp: {
    number: "5491100000000",
    defaultMessage: "Hola, STUDIO22. Quiero recibir más información.",
    bookingMessage: "Hola, STUDIO22. Quiero agendar una cita.",
    selectionMessage: "Hola, STUDIO22. Quiero consultar por estos diseños:\n\n",
    vipMessage: "Hola, STUDIO22. Quiero unirme al Club VIP."
  },
  contact: {
    instagram: "https://instagram.com/studio22",
    instagramHandle: "@studio22",
    email: "hola@studio22.com",
    phone: "+54 11 0000-0000",
    address: "Av. Alvear 22, Palermo, Buenos Aires",
    hours: [
      { day: "Martes a Viernes", time: "11:00 — 20:00" },
      { day: "Sábados", time: "10:00 — 18:00" },
      { day: "Domingo y Lunes", time: "Cerrado" }
    ],
    mapsUrl: "https://maps.google.com/?q=Av.+Alvear+22,+Buenos+Aires"
  },
  api: {
    baseUrl: "",
    endpoints: {
      designs: "/api/designs",
      categories: "/api/categories",
      favorites: "/api/favorites",
      selections: "/api/selections",
      users: "/api/users",
      vip: "/api/vip",
      promotions: "/api/promotions",
      faqs: "/api/faqs",
      gallery: "/api/gallery",
      newsletter: "/api/newsletter"
    }
  },
  flags: {
    useBackend: false
  },
  notes: {
    whatsappNumber: "Reemplazar con el número real con código de país y sin +.",
    useBackend: "Al conectarse al backend, los datos de data.js dejan de usarse."
  }
};
