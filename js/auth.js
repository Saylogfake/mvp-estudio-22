document.addEventListener("DOMContentLoaded", function () {
  var store = window.STUDIO_STORE;
  var ui = window.STUDIO_UI;

  var params = new URLSearchParams(window.location.search);
  var next = params.get("next") || "cuenta.html";
  var loginView = document.getElementById("auth-login-view");
  var registerView = document.getElementById("auth-register-view");

  function showMode(mode) {
    var isLogin = mode === "login";
    loginView.hidden = !isLogin;
    registerView.hidden = isLogin;
  }

  var initial = params.get("mode") === "register" ? "register" : "login";
  if (store.auth.isLoggedIn()) {
    window.location.href = "cuenta.html";
    return;
  }
  showMode(initial);

  document.querySelectorAll("[data-switch]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      showMode(btn.dataset.switch);
    });
  });

  function redirect() {
    if (next && next.indexOf("auth.html") === -1) window.location.href = next;
    else window.location.href = "cuenta.html";
  }

  function fieldError(input, msg) {
    var wrap = input.closest(".field");
    if (!wrap) return;
    if (msg) {
      wrap.classList.add("is-error");
      var el = wrap.querySelector(".error-msg");
      if (!el) {
        el = document.createElement("span");
        el.className = "error-msg";
        wrap.appendChild(el);
      }
      el.textContent = msg;
    } else {
      wrap.classList.remove("is-error");
    }
  }

  function validateEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

  var loginForm = document.querySelector("[data-auth-login]");
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = loginForm.email.value.trim();
    var password = loginForm.password.value;

    var ok = true;
    if (!validateEmail(email)) { fieldError(loginForm.email, "Ingresá un email válido."); ok = false; } else fieldError(loginForm.email);
    if (!password) { fieldError(loginForm.password, "Ingresá tu contraseña."); ok = false; } else fieldError(loginForm.password);
    if (!ok) return;

    var res = store.auth.login(email, password);
    if (!res.ok && email === "demo@studio22.com" && password === "demo123") {
      res = store.auth.register({
        name: "Cliente Demo",
        email: email,
        password: password,
        whatsapp: ""
      });
    }
    if (!res.ok) {
      ui.toast(res.error || "No pudimos iniciar sesión.");
      fieldError(loginForm.email, res.error);
      return;
    }
    ui.toast("¡Hola, " + res.user.name + "!", "ok");
    setTimeout(redirect, 700);
  });

  var registerForm = document.querySelector("[data-auth-register]");
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = registerForm.name.value.trim();
    var email = registerForm.email.value.trim();
    var whatsapp = registerForm.whatsapp.value.trim();
    var password = registerForm.password.value;

    var ok = true;
    if (name.length < 2) { fieldError(registerForm.name, "Ingresá tu nombre."); ok = false; } else fieldError(registerForm.name);
    if (!validateEmail(email)) { fieldError(registerForm.email, "Ingresá un email válido."); ok = false; } else fieldError(registerForm.email);
    if (password.length < 6) { fieldError(registerForm.password, "La contraseña debe tener al menos 6 caracteres."); ok = false; } else fieldError(registerForm.password);
    if (!ok) return;

    var res = store.auth.register({
      name: name,
      email: email,
      password: password,
      whatsapp: whatsapp
    });

    if (!res.ok) {
      ui.toast(res.error);
      fieldError(registerForm.email, res.error);
      return;
    }
    ui.toast("¡Cuenta creada! Bienvenido a STUDIO 22.", "ok");
    setTimeout(redirect, 700);
  });

  document.querySelectorAll("[data-auth-google]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      ui.toast("Conectando con Google...");
      setTimeout(function () {
        var res = store.auth.register({
          name: "Cliente Studio22",
          email: "google@studio22.com",
          password: "google-demo",
          whatsapp: ""
        });
        if (!res.ok) {
          res = store.auth.login("google@studio22.com", "google-demo");
        }
        if (res.ok) {
          ui.toast("Sesión iniciada con Google (demo).", "ok");
          setTimeout(redirect, 700);
        }
      }, 700);
    });
  });
});
