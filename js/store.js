window.STUDIO_STORE = (function () {
  var KEYS = {
    selection: "studio22_selection",
    favorites: "studio22_favorites",
    user: "studio22_user",
    newsletter: "studio22_newsletter"
  };

  function read(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {}
  }

  var selection = {
    list: function () { return read(KEYS.selection, []); },
    has: function (slug) { return selection.list().indexOf(slug) !== -1; },
    toggle: function (slug) {
      var list = selection.list();
      var i = list.indexOf(slug);
      if (i === -1) { list.push(slug); } else { list.splice(i, 1); }
      write(KEYS.selection, list);
      return list;
    },
    add: function (slug) {
      if (!selection.has(slug)) {
        var list = selection.list();
        list.push(slug);
        write(KEYS.selection, list);
      }
      return selection.list();
    },
    remove: function (slug) {
      write(KEYS.selection, selection.list().filter(function (s) { return s !== slug; }));
      return selection.list();
    },
    clear: function () { write(KEYS.selection, []); },
    count: function () { return selection.list().length; }
  };

  var favorites = {
    list: function () { return read(KEYS.favorites, []); },
    has: function (slug) { return favorites.list().indexOf(slug) !== -1; },
    toggle: function (slug) {
      var list = favorites.list();
      var i = list.indexOf(slug);
      if (i === -1) { list.push(slug); } else { list.splice(i, 1); }
      write(KEYS.favorites, list);
      return list;
    },
    count: function () { return favorites.list().length; }
  };

  var auth = {
    getUser: function () { return read(KEYS.user, null); },
    isLoggedIn: function () { return !!auth.getUser(); },
    isVip: function () {
      var user = auth.getUser();
      return !!(user && user.vip && user.vipStatus === "activo");
    },
    saveUser: function (user) { write(KEYS.user, user); return user; },
    login: function (email, password) {
      var users = read("studio22_users_db", []);
      var user = users.find(function (u) { return u.email === email && u.password === password; });
      if (user) {
        var clone = Object.assign({}, user);
        delete clone.password;
        write(KEYS.user, clone);
        return { ok: true, user: clone };
      }
      return { ok: false, error: "Email o contraseña incorrectos." };
    },
    register: function (data) {
      var users = read("studio22_users_db", []);
      if (users.some(function (u) { return u.email === data.email; })) {
        return { ok: false, error: "Ya existe una cuenta con ese email." };
      }
      var user = {
        id: "u" + Date.now(),
        name: data.name,
        email: data.email,
        whatsapp: data.whatsapp || "",
        password: data.password,
        registeredAt: new Date().toISOString().slice(0, 10),
        vip: false,
        vipStatus: "inactivo",
        vipSince: null,
        vipUntil: null,
        commsEmail: true,
        commsWhatsapp: !!data.whatsapp
      };
      users.push(user);
      write("studio22_users_db", users);
      var clone = Object.assign({}, user);
      delete clone.password;
      write(KEYS.user, clone);
      return { ok: true, user: clone };
    },
    updateProfile: function (patch) {
      var user = auth.getUser();
      if (!user) return null;
      var users = read("studio22_users_db", []);
      var stored = users.find(function (u) { return u.id === user.id; });
      if (stored) { Object.assign(stored, patch); write("studio22_users_db", users); }
      Object.assign(user, patch);
      write(KEYS.user, user);
      return user;
    },
    logout: function () { localStorage.removeItem(KEYS.user); },
    makeVip: function (plan) {
      var today = new Date();
      var until = new Date(today);
      until.setMonth(until.getMonth() + (plan && plan.months ? plan.months : 1));
      var user = auth.updateProfile({
        vip: true,
        vipStatus: "activo",
        vipSince: today.toISOString().slice(0, 10),
        vipUntil: until.toISOString().slice(0, 10),
        vipPlan: plan ? plan.name : "STUDIO22 VIP"
      });
      return user;
    }
  };

  var newsletter = {
    subscribers: function () { return read(KEYS.newsletter, []); },
    subscribe: function (data) {
      var list = newsletter.subscribers();
      if (!list.some(function (s) { return s.email === data.email; })) {
        list.push({
          name: data.name,
          email: data.email,
          whatsapp: data.whatsapp || "",
          consent: !!data.consent,
          date: new Date().toISOString().slice(0, 10)
        });
        write(KEYS.newsletter, list);
      }
      return list;
    }
  };

  return {
    selection: selection,
    favorites: favorites,
    auth: auth,
    newsletter: newsletter
  };
})();
