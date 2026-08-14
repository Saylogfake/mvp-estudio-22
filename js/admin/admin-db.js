window.ADMIN_DB = (function () {
  var KEY = "studio22_db_v1";
  var SESSION = "studio22_admin_session";
  var source = window.STUDIO_DATA;

  function clone(x) { return JSON.parse(JSON.stringify(x)); }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return seed();
  }

  function nextId(list, prefix) {
    var max = 0;
    list.forEach(function (x) { if (x.id > max) max = x.id; });
    return max + 1;
  }

  function seed() {
    var categories = clone(source.categories).map(function (c, i) { return { id: i + 1, slug: c.slug, label: c.label, order: c.order || i + 1 }; });
    var designs = clone(source.designs).map(function (d, i) {
      return Object.assign({ id: d.id, order: i + 1, status: d.status || "published", slug: d.slug, ref: d.ref, title: d.title, category: d.category, style: d.style, description: d.description, size: d.size, zone: d.zone, price: d.price, priceMin: d.priceMin, availability: d.availability, vip: !!d.vip, exclusive: !!d.exclusive, featured: !!d.featured, tags: d.tags || [], images: d.images || [] });
    });
    var faqs = clone(source.faqs).map(function (f, i) { return { id: f.id, category: f.category, question: f.question, answer: f.answer, order: i + 1 }; });
    var promotions = clone(source.promotions).map(function (p, i) { return { id: p.id, title: p.title, badge: p.badge, text: p.text, validUntil: p.validUntil, vipOnly: !!p.vipOnly, active: true, order: i + 1 }; });

    var clients = [
      { id: 1, name: "Lucía Fernández", email: "lucia.f@example.com", whatsapp: "+54 9 11 2345-6789", registeredAt: "2025-03-12", vip: true, vipStatus: "activo", vipSince: "2026-06-01", vipUntil: "2026-09-01", vipPlan: "STUDIO22 VIP", commsEmail: true, commsWhatsapp: true },
      { id: 2, name: "Mateo Gómez", email: "mateo.g@example.com", whatsapp: "+54 9 11 3456-7890", registeredAt: "2025-05-28", vip: true, vipStatus: "activo", vipSince: "2026-07-15", vipUntil: "2026-10-15", vipPlan: "STUDIO22 VIP", commsEmail: true, commsWhatsapp: false },
      { id: 3, name: "Sofía Herrera", email: "sofia.h@example.com", whatsapp: "+54 9 11 4567-8901", registeredAt: "2025-08-04", vip: false, vipStatus: "inactivo", vipSince: null, vipUntil: null, vipPlan: null, commsEmail: true, commsWhatsapp: true },
      { id: 4, name: "Julián Pérez", email: "julian.p@example.com", whatsapp: "+54 9 11 5678-9012", registeredAt: "2025-09-19", vip: true, vipStatus: "activo", vipSince: "2026-04-20", vipUntil: "2026-07-20", vipPlan: "STUDIO22 VIP", commsEmail: false, commsWhatsapp: true },
      { id: 5, name: "Valentina Ruiz", email: "valen.r@example.com", whatsapp: "", registeredAt: "2025-11-02", vip: false, vipStatus: "inactivo", vipSince: null, vipUntil: null, vipPlan: null, commsEmail: true, commsWhatsapp: false },
      { id: 6, name: "Nicolás Castro", email: "nico.c@example.com", whatsapp: "+54 9 11 6789-0123", registeredAt: "2026-01-11", vip: false, vipStatus: "vencido", vipSince: "2026-02-01", vipUntil: "2026-05-01", vipPlan: "STUDIO22 VIP", commsEmail: true, commsWhatsapp: true }
    ];

    var db = { designs: designs, categories: categories, faqs: faqs, promotions: promotions, clients: clients, revision: Date.now() };
    save(db);
    return db;
  }

  function save(db) {
    db.revision = Date.now();
    try {
      localStorage.setItem(KEY, JSON.stringify(db));
    } catch (e) {}
  }

  var db = load();

  function registeredUsers() {
    try {
      var users = JSON.parse(localStorage.getItem("studio22_users_db") || "[]");
      return users.map(function (u) {
        return { id: u.id, name: u.name, email: u.email, whatsapp: u.whatsapp || "", registeredAt: u.registeredAt, vip: !!u.vip, vipStatus: u.vipStatus || "inactivo", vipSince: u.vipSince || null, vipUntil: u.vipUntil || null, vipPlan: u.vipPlan || null, commsEmail: u.commsEmail !== false, commsWhatsapp: !!u.commsWhatsapp };
      });
    } catch (e) { return []; }
  }

  return {
    KEY: KEY,
    SESSION: SESSION,
    data: db,

    save: function () { save(db); },

    // ----- Designs -----
    getDesigns: function () { return db.designs; },
    getDesign: function (id) { return db.designs.find(function (d) { return d.id === id; }); },
    saveDesign: function (design) {
      if (design.id) {
        var i = db.designs.findIndex(function (d) { return d.id === design.id; });
        if (i !== -1) db.designs[i] = design;
      } else {
        design.id = nextId(db.designs);
        design.order = db.designs.length + 1;
        db.designs.push(design);
      }
      save(db);
      return design;
    },
    deleteDesign: function (id) {
      db.designs = db.designs.filter(function (d) { return d.id !== id; });
      save(db);
    },
    toggleStatus: function (id) {
      var d = db.designs.find(function (x) { return x.id === id; });
      if (d) { d.status = d.status === "published" ? "draft" : "published"; save(db); }
      return d;
    },
    moveDesign: function (id, dir) {
      var i = db.designs.findIndex(function (d) { return d.id === id; });
      var j = i + dir;
      if (i > -1 && j > -1 && j < db.designs.length) {
        var tmp = db.designs[i];
        db.designs[i] = db.designs[j];
        db.designs[j] = tmp;
        save(db);
      }
    },
    nextRef: function () {
      var max = 0;
      db.designs.forEach(function (d) {
        var n = parseInt(String(d.ref || "").replace(/\D/g, ""), 10);
        if (!isNaN(n) && n > max) max = n;
      });
      return "Diseño #" + String(max + 1).padStart(3, "0");
    },

    // ----- Categories -----
    getCategories: function () { return db.categories; },
    saveCategory: function (cat) {
      if (cat.id) {
        var i = db.categories.findIndex(function (c) { return c.id === cat.id; });
        if (i !== -1) db.categories[i] = cat;
      } else {
        cat.id = nextId(db.categories);
        cat.order = db.categories.length + 1;
        db.categories.push(cat);
      }
      save(db);
      return cat;
    },
    deleteCategory: function (id) {
      db.categories = db.categories.filter(function (c) { return c.id !== id; });
      save(db);
    },
    moveCategory: function (id, dir) {
      var i = db.categories.findIndex(function (c) { return c.id === id; });
      var j = i + dir;
      if (i > -1 && j > -1 && j < db.categories.length) {
        var tmp = db.categories[i];
        db.categories[i] = db.categories[j];
        db.categories[j] = tmp;
        save(db);
      }
    },

    // ----- FAQ -----
    getFaqs: function () { return db.faqs; },
    saveFaq: function (faq) {
      if (faq.id) {
        var i = db.faqs.findIndex(function (f) { return f.id === faq.id; });
        if (i !== -1) db.faqs[i] = faq;
      } else {
        faq.id = nextId(db.faqs);
        faq.order = db.faqs.length + 1;
        db.faqs.push(faq);
      }
      save(db);
      return faq;
    },
    deleteFaq: function (id) {
      db.faqs = db.faqs.filter(function (f) { return f.id !== id; });
      save(db);
    },
    moveFaq: function (id, dir) {
      var i = db.faqs.findIndex(function (f) { return f.id === id; });
      var j = i + dir;
      if (i > -1 && j > -1 && j < db.faqs.length) {
        var tmp = db.faqs[i];
        db.faqs[i] = db.faqs[j];
        db.faqs[j] = tmp;
        save(db);
      }
    },

    // ----- Promotions -----
    getPromotions: function () { return db.promotions; },
    savePromotion: function (p) {
      if (p.id) {
        var i = db.promotions.findIndex(function (x) { return x.id === p.id; });
        if (i !== -1) db.promotions[i] = p;
      } else {
        p.id = nextId(db.promotions);
        p.order = db.promotions.length + 1;
        db.promotions.push(p);
      }
      save(db);
      return p;
    },
    deletePromotion: function (id) {
      db.promotions = db.promotions.filter(function (p) { return p.id !== id; });
      save(db);
    },

    // ----- Clients & VIP -----
    getClients: function () {
      var map = {};
      db.clients.forEach(function (c) { map[c.email] = c; });
      registeredUsers().forEach(function (u) {
        if (!map[u.email]) map[u.email] = u;
        else {
          if (u.vip) { map[u.email].vip = true; map[u.email].vipStatus = u.vipStatus; map[u.email].vipUntil = u.vipUntil; }
        }
      });
      return Object.keys(map).map(function (k) { return map[k]; });
    },
    setClientVip: function (email, plan, months) {
      var c = db.clients.find(function (x) { return x.email === email; });
      var today = new Date();
      var until = new Date(today);
      until.setMonth(until.getMonth() + (months || 1));
      var iso = function (d) { return d.toISOString().slice(0, 10); };
      if (c) {
        c.vip = true;
        c.vipStatus = "activo";
        c.vipSince = c.vipSince || iso(today);
        c.vipUntil = iso(until);
        c.vipPlan = plan || "STUDIO22 VIP";
      } else {
        db.clients.push({ id: nextId(db.clients), name: "Cliente externo", email: email, whatsapp: "", registeredAt: iso(today), vip: true, vipStatus: "activo", vipSince: iso(today), vipUntil: iso(until), vipPlan: plan || "STUDIO22 VIP", commsEmail: true, commsWhatsapp: false });
      }
      save(db);
    },
    deactivateVip: function (email) {
      var c = db.clients.find(function (x) { return x.email === email; });
      if (c) {
        c.vip = false;
        c.vipStatus = "inactivo";
        c.vipUntil = null;
        save(db);
      }
    },
    renewVip: function (email) {
      var c = db.clients.find(function (x) { return x.email === email; });
      if (c) {
        var base = c.vipUntil && new Date(c.vipUntil) > new Date() ? new Date(c.vipUntil) : new Date();
        var until = new Date(base);
        until.setMonth(until.getMonth() + 1);
        c.vip = true;
        c.vipStatus = "activo";
        c.vipUntil = until.toISOString().slice(0, 10);
        save(db);
      }
    },
    deleteClient: function (email) {
      db.clients = db.clients.filter(function (c) { return c.email !== email; });
      save(db);
    },

    // ----- Session -----
    isAdmin: function () {
      try { return !!localStorage.getItem(SESSION); } catch (e) { return false; }
    },
    login: function (email, password) {
      var valid = email === "admin@studio22.com" && password === "admin123";
      if (valid) {
        try { localStorage.setItem(SESSION, JSON.stringify({ email: email, loginAt: Date.now() })); } catch (e) {}
      }
      return valid;
    },
    logout: function () {
      try { localStorage.removeItem(SESSION); } catch (e) {}
    }
  };
})();
