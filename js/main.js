/* =========================================================
   TURBO CAOS · lógica del portal
   ========================================================= */
(function () {
  "use strict";
  const TC = window.TC;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const miles = n => n.toLocaleString("es-BO");

  /* ---------------- sonido (apagado hasta que el visitante lo active) ---------------- */
  const Sonido = {
    on: false, musica: null, cache: {},
    efecto(nombre, vol = 0.5) {
      if (!this.on) return;
      try {
        const a = (this.cache[nombre] = this.cache[nombre] || new Audio("audio/" + nombre + ".mp3"));
        const c = a.cloneNode(); c.volume = vol; c.play().catch(() => {});
      } catch (e) { /* sin audio */ }
    },
    alternar() {
      this.on = !this.on;
      const b = $("#btnSonido");
      b.setAttribute("aria-pressed", this.on);
      b.innerHTML = this.on ? '<i class="bi bi-volume-up-fill"></i>' : '<i class="bi bi-volume-mute-fill"></i>';
      if (!this.musica) { this.musica = new Audio("audio/musica_menu.mp3"); this.musica.loop = true; this.musica.volume = 0.32; }
      if (this.on && !Juego.activo) this.musica.play().catch(() => {}); else this.musica.pause();
      this.efecto("clic", 0.6);
    },
    pausarMusica() { if (this.musica) this.musica.pause(); },
    reanudarMusica() { if (this.on && this.musica) this.musica.play().catch(() => {}); }
  };
  $("#btnSonido").addEventListener("click", () => Sonido.alternar());

  /* ---------------- pantalla de carga con semáforo ---------------- */
  (function carga() {
    document.body.classList.add("cargando");
    const luces = $$(".semaforo span");
    luces.forEach((l, i) => setTimeout(() => l.classList.add("on"), 250 + i * 320));
    let listo = false;
    const ocultar = () => {
      if (listo) return; listo = true;
      luces.forEach(l => { l.classList.remove("on"); l.classList.add("ya"); });
      $(".carga-texto").textContent = "¡YA!";
      setTimeout(() => { $("#carga").classList.add("oculta"); document.body.classList.remove("cargando"); }, 380);
    };
    const minimo = new Promise(r => setTimeout(r, 1300));
    const cargado = new Promise(r => (document.readyState === "complete" ? r() : window.addEventListener("load", r)));
    Promise.all([minimo, cargado]).then(ocultar);
    setTimeout(ocultar, 4000); // nunca se queda trabada
  })();

  /* ---------------- menú, progreso y botón arriba ---------------- */
  const menu = $("#menu"), barra = $(".progreso-ruta"), autoBarra = $(".progreso-auto"), btnArriba = $("#btnArriba");
  function alDesplazar() {
    const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? y / max : 0;
    menu.classList.toggle("solido", y > 40);
    barra.style.width = (p * 100) + "%";
    autoBarra.style.left = (p * 100) + "%";
    btnArriba.classList.toggle("ver", y > 700);
  }
  window.addEventListener("scroll", alDesplazar, { passive: true });
  alDesplazar();
  btnArriba.addEventListener("click", () => { Sonido.efecto("turbo", 0.4); window.scrollTo({ top: 0, behavior: "smooth" }); });

  // cerrar el menú del celular al elegir una sección
  const offMenu = $("#menuMovil");
  $$(".menu-movil a").forEach(a => a.addEventListener("click", () => bootstrap.Offcanvas.getOrCreateInstance(offMenu).hide()));

  /* ---------------- portada: frase, desfile y paralaje ---------------- */
  (function escritura() {
    const frases = [
      "Carreras con combate por los 9 departamentos de Bolivia",
      "Del Illimani nevado a la selva de Pando",
      "Misiles, dinamita, cohetillos y turbo",
      "¡Sube, sube! El Minibús Alteño ya está en la pista",
      "Gana el campeonato y sube al podio con morenada"
    ];
    const el = $("#escritura");
    if (reducido) { el.textContent = frases[0]; return; }
    let f = 0, i = 0, borrando = false;
    (function paso() {
      const t = frases[f];
      el.textContent = t.slice(0, i);
      if (!borrando && i < t.length) { i++; setTimeout(paso, 42); }
      else if (!borrando) { borrando = true; setTimeout(paso, 1900); }
      else if (i > 0) { i--; setTimeout(paso, 18); }
      else { borrando = false; f = (f + 1) % frases.length; setTimeout(paso, 300); }
    })();
  })();


  (function paralaje() {
    if (reducido) return;
    const capas = $$("[data-paralaje]");
    let mx = 0, my = 0, raf = 0;
    const aplicar = () => {
      raf = 0;
      const sy = Math.min(window.scrollY, innerHeight);
      capas.forEach(c => {
        const f = parseFloat(c.dataset.paralaje);
        c.style.transform = `translate3d(${mx * f * 30}px, ${my * f * 12 + sy * f * 0.35}px, 0)`;
      });
    };
    window.addEventListener("pointermove", e => {
      mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5;
      if (!raf) raf = requestAnimationFrame(aplicar);
    }, { passive: true });
    window.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(aplicar); }, { passive: true });
  })();

  /* ---------------- contadores ---------------- */
  const obsContar = new IntersectionObserver(ents => {
    ents.forEach(e => {
      if (!e.isIntersecting) return;
      obsContar.unobserve(e.target);
      const fin = +e.target.dataset.contar, t0 = performance.now(), dur = reducido ? 1 : 1400;
      (function tic(t) {
        const p = Math.min(1, (t - t0) / dur), v = Math.round(fin * (1 - Math.pow(1 - p, 3)));
        e.target.textContent = e.target.dataset.miles ? miles(v) : v;
        if (p < 1) requestAnimationFrame(tic);
      })(t0);
    });
  }, { threshold: 0.4 });
  $$("[data-contar]").forEach(el => obsContar.observe(el));

  /* =====================================================
     JUGAR: Unity Play dentro del portal + pantalla completa
     ===================================================== */
  const Juego = {
    activo: false,
    pantalla: $("#pantallaJuego"),
    iframe: null,
    estado(txt, vivo) { const e = $("#estadoJuego"); e.textContent = txt; e.classList.toggle("vivo", !!vivo); },
    iniciar() {
      if (this.activo) return;
      this.activo = true;
      Sonido.pausarMusica();
      Sonido.efecto("bip_ya", 0.5);
      $("#pantallaInicio").classList.add("d-none");
      const cargando = $("#pantallaCargando");
      cargando.classList.remove("d-none", "desvanecer");
      const f = document.createElement("iframe");
      f.src = TC.unityFrame;
      f.title = "Turbo Caos · juego";
      f.allow = "autoplay; fullscreen; gamepad; xr-spatial-tracking; cross-origin-isolated";
      f.setAttribute("allowfullscreen", "");
      f.setAttribute("scrolling", "no");
      f.addEventListener("load", () => {
        cargando.classList.add("desvanecer");
        setTimeout(() => cargando.classList.add("d-none"), 650);
        this.estado("EN VIVO", true);
        try { f.focus(); } catch (e) {}
      });
      this.pantalla.prepend(f);
      this.iframe = f;
      this.estado("CARGANDO");
      $("#btnRecargar").disabled = false; $("#btnDetener").disabled = false;
    },
    detener() {
      if (!this.activo) return;
      this.salirCompleta();
      this.iframe.remove(); this.iframe = null; this.activo = false;
      $("#pantallaInicio").classList.remove("d-none");
      $("#pantallaCargando").classList.add("d-none");
      $("#btnRecargar").disabled = true; $("#btnDetener").disabled = true;
      this.estado("EN ESPERA");
      Sonido.reanudarMusica();
    },
    reiniciar() { if (!this.activo) return; this.detener(); this.iniciar(); },
    enCompleta() { return !!(document.fullscreenElement || document.webkitFullscreenElement) || this.pantalla.classList.contains("casi-completa"); },
    completa() {
      this.iniciar();
      const el = this.pantalla;
      const pedir = el.requestFullscreen || el.webkitRequestFullscreen;
      const respaldo = () => { el.classList.add("casi-completa"); document.body.style.overflow = "hidden"; };
      if (pedir) {
        try {
          const r = pedir.call(el, { navigationUI: "hide" });
          if (r && r.catch) r.catch(respaldo);
        } catch (e) { respaldo(); }
      } else respaldo();
      try { screen.orientation.lock("landscape").catch(() => {}); } catch (e) {}
      setTimeout(() => { try { this.iframe && this.iframe.focus(); } catch (e) {} }, 300);
    },
    salirCompleta() {
      if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
      else if (document.webkitFullscreenElement && document.webkitExitFullscreen) document.webkitExitFullscreen();
      this.pantalla.classList.remove("casi-completa"); document.body.style.overflow = "";
    }
  };
  $("#btnStart").addEventListener("click", () => Juego.iniciar());
  $("#btnCompleta").addEventListener("click", () => (Juego.enCompleta() ? Juego.salirCompleta() : Juego.completa()));
  $("#btnSalirCompleta").addEventListener("click", () => Juego.salirCompleta());
  $("#btnRecargar").addEventListener("click", () => Juego.reiniciar());
  $("#btnDetener").addEventListener("click", () => Juego.detener());
  ["fullscreenchange", "webkitfullscreenchange"].forEach(ev => document.addEventListener(ev, () => {
    const b = $("#btnCompleta"), en = Juego.enCompleta();
    b.innerHTML = en ? '<i class="bi bi-fullscreen-exit"></i> Salir de pantalla completa' : '<i class="bi bi-arrows-fullscreen"></i> Pantalla completa';
  }));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && Juego.pantalla.classList.contains("casi-completa")) Juego.salirCompleta(); });
  $("#linkUnity").href = TC.unityPagina;
  $("#linkUnityPie").href = TC.unityPagina;

  /* revisión del navegador */
  (function revisar() {
    const li = k => $(`#revision [data-r="${k}"]`);
    const poner = (k, ok, txt) => {
      const icon = ok === true ? "bi-check-circle-fill" : ok === false ? "bi-x-circle-fill" : "bi-exclamation-triangle-fill";
      const el = li(k); el.querySelector("i").className = "bi " + icon;
      let s = el.querySelector("small"); if (!s) { s = document.createElement("small"); el.appendChild(s); }
      s.textContent = txt;
    };
    let gl2 = false;
    try { gl2 = !!document.createElement("canvas").getContext("webgl2"); } catch (e) {}
    poner("webgl", gl2, gl2 ? "listo" : "no disponible");
    const ua = navigator.userAgent;
    const nav = /Edg\//.test(ua) ? "Edge" : /OPR\//.test(ua) ? "Opera" : /Firefox\//.test(ua) ? "Firefox" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "Otro";
    poner("nav", nav === "Safari" || nav === "Otro" ? null : true, nav);
    const movil = matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 820;
    poner("pantalla", movil ? null : innerWidth >= 1000 ? true : null, movil ? "celular" : `${screen.width}×${screen.height}`);
    poner("mando", null, "opcional");
    window.addEventListener("gamepadconnected", e => poner("mando", true, "conectado"));
    const nota = $("#revisionNota");
    if (!gl2) nota.textContent = "Tu navegador no tiene WebGL 2: prueba con Chrome o Edge actualizados.";
    else if (movil) nota.textContent = "Estás en un celular. El juego se maneja con teclado o mando: para jugar usa una computadora.";
    else nota.textContent = "Todo listo para correr. Si tienes un mando, conéctalo y presiona un botón.";
  })();

  /* =====================================================
     GARAJE
     ===================================================== */
  const Garaje = {
    i: 0, radar: null,
    rangos: { vel: [0.85, 1.12], acel: [0.8, 1.2], agarre: [0.8, 1.2], integ: [50, 180] },
    norm(k, v) { const [a, b] = this.rangos[k]; return Math.max(0.04, Math.min(1, (v - a) / (b - a))); },
    init() {
      const mini = $("#miniaturas");
      TC.autos.forEach((a, i) => {
        const b = document.createElement("button");
        b.type = "button"; b.setAttribute("role", "tab"); b.title = a.nombre; b.setAttribute("aria-label", a.nombre);
        b.innerHTML = `<img src="img/autos/auto_${i}.webp" alt="" loading="lazy">${a.nuevo ? '<span class="pin-nuevo" title="Nuevo en la versión 4"></span>' : ""}`;
        b.addEventListener("click", () => this.elegir(i));
        mini.appendChild(b);
      });
      const sel = $("#compararCon");
      TC.autos.forEach((a, i) => sel.add(new Option(a.nombre, i)));
      sel.value = 5;
      sel.addEventListener("change", () => this.dibujarRadar());
      $("#garajeAnt").addEventListener("click", () => this.elegir((this.i + 9) % 10));
      $("#garajeSig").addEventListener("click", () => this.elegir((this.i + 1) % 10));
      // flechas del teclado cuando el garaje está a la vista
      document.addEventListener("keydown", e => {
        if (!/Arrow(Left|Right)/.test(e.key) || /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
        const r = $("#garaje").getBoundingClientRect();
        if (r.top < innerHeight * 0.5 && r.bottom > innerHeight * 0.5) { e.preventDefault(); this.elegir((this.i + (e.key === "ArrowRight" ? 1 : 9)) % 10); }
      });
      // deslizar en el celular
      let x0 = null;
      const esc = $("#escenarioAuto");
      esc.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
      esc.addEventListener("touchend", e => {
        if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
        if (Math.abs(dx) > 40) this.elegir((this.i + (dx < 0 ? 1 : 9)) % 10);
      });
      this.elegir(0, true);
      $('[data-bs-target="#tabComparar"]').addEventListener("shown.bs.tab", () => this.dibujarRadar());
    },
    elegir(i, inicial) {
      this.i = i;
      const a = TC.autos[i], p = TC.pilotos[a.piloto];
      if (!inicial) Sonido.efecto("moneda", 0.35);
      $$("#miniaturas button").forEach((b, k) => { b.classList.toggle("activo", k === i); b.setAttribute("aria-selected", k === i); });
      $("#escenarioAuto").style.setProperty("--color-auto", a.color);
      const img = $("#garajeImg");
      img.classList.add("cambiando");
      setTimeout(() => { img.src = `img/autos/auto_${i}.webp`; img.alt = a.nombre; img.classList.remove("cambiando"); }, inicial ? 0 : 220);
      $("#garajeNum").textContent = i + 1;
      $("#garajeNombre").innerHTML = a.nombre + (a.nuevo ? '<span class="etiqueta-nuevo">NUEVO</span>' : "");
      $("#garajePiloto").innerHTML = `<img src="img/pilotos/piloto_${a.piloto}.webp" alt="" style="--c:${p.color}"> Piloto: <b>${p.nombre}</b>`;
      $("#garajePrecio").innerHTML = a.precio ? `<img src="img/iconos/icono_moneda.webp" alt=""> ${miles(a.precio)}` : "GRATIS";
      $("#garajeDesc").textContent = a.desc;
      const kmh = Math.round(TC.velocidadBase * a.vel);
      const filas = [
        ["Velocidad", this.norm("vel", a.vel), kmh + " km/h"],
        ["Aceleración", this.norm("acel", a.acel), Math.round(a.acel * 100) + " %"],
        ["Agarre", this.norm("agarre", a.agarre), Math.round(a.agarre * 100) + " %"],
        ["Integridad", this.norm("integ", a.integ), a.integ]
      ];
      const st = $("#garajeStats");
      st.innerHTML = filas.map(f => `<div class="stat"><span>${f[0]}</span><div class="stat-barra"><i></i></div><b>${f[2]}</b></div>`).join("");
      requestAnimationFrame(() => requestAnimationFrame(() => $$("#garajeStats .stat-barra i").forEach((el, k) => { el.style.width = (filas[k][1] * 100) + "%"; })));
      $("#garajeMejoras").innerHTML = a.mejoras.map((m, k) => `
        <li><img src="img/iconos/icono_${TC.iconosMejoras[k]}.webp" alt="">
          <div><b>${m[0]}</b><span>${TC.nombresMejoras[k]} · ${m[1]}</span></div>
          <div class="niveles" title="3 niveles"><i></i><i></i><i></i></div></li>`).join("");
      const sel = $("#compararCon");
      if (+sel.value === i) sel.value = (i + 1) % 10;
      this.dibujarRadar();
    },
    datos(a) { return [this.norm("vel", a.vel), this.norm("acel", a.acel), this.norm("agarre", a.agarre), this.norm("integ", a.integ)].map(v => Math.round(v * 100)); },
    dibujarRadar() {
      if (!window.Chart || !$("#tabComparar").classList.contains("active")) return;
      const a = TC.autos[this.i], b = TC.autos[+$("#compararCon").value];
      const conjuntos = [
        { label: a.nombre, data: this.datos(a), borderColor: "#f2c14e", backgroundColor: "rgba(242,193,78,.28)", pointBackgroundColor: "#f2c14e", borderWidth: 2 },
        { label: b.nombre, data: this.datos(b), borderColor: "#7fd4ff", backgroundColor: "rgba(127,212,255,.18)", pointBackgroundColor: "#7fd4ff", borderWidth: 2 }
      ];
      if (this.radar) { this.radar.data.datasets = conjuntos; this.radar.update(); return; }
      this.radar = new Chart($("#radar"), {
        type: "radar",
        data: { labels: ["Velocidad", "Aceleración", "Agarre", "Integridad"], datasets: conjuntos },
        options: {
          responsive: true, maintainAspectRatio: false,
          scales: { r: { min: 0, max: 100, ticks: { display: false, stepSize: 25 }, grid: { color: "rgba(255,255,255,.12)" }, angleLines: { color: "rgba(255,255,255,.12)" }, pointLabels: { color: "#f6e9d4", font: { family: "Sniglet", size: 13 } } } },
          plugins: { legend: { labels: { color: "#f6e9d4", font: { family: "Sniglet" } } } }
        }
      });
    }
  };
  Garaje.init();

  /* =====================================================
     PORTADA: escena destacada + parrilla con los 10 corredores
     ===================================================== */
  (function portada() {
    const escena = $("#escena"), roster = $("#roster"), DUR = 4200;
    TC.autos.forEach((a, i) => {
      const p = TC.pilotos[a.piloto];
      const b = document.createElement("button");
      b.type = "button"; b.className = "corredor"; b.setAttribute("role", "tab");
      b.style.setProperty("--c", p.color); b.style.setProperty("--t", DUR + "ms");
      b.setAttribute("aria-label", `${a.nombre}, piloto ${p.nombre}`);
      b.innerHTML = `<span class="c-num">${String(i + 1).padStart(2, "0")}</span>${a.nuevo ? '<span class="c-nuevo" title="Nuevo"></span>' : ""}
        <img class="c-busto" src="img/pilotos/piloto_${a.piloto}.webp" alt="" width="256" height="256">
        <img class="c-auto" src="img/autos/auto_${i}.webp" alt="" width="640" height="400"><span class="c-barra"></span>`;
      b.addEventListener("click", () => { elegir(i, true); Sonido.efecto("turbo", 0.35); });
      roster.appendChild(b);
    });
    let actual = -1, timer = 0, pausa = false;
    function elegir(i, manual) {
      if (i === actual) return;
      actual = i;
      const a = TC.autos[i], p = TC.pilotos[a.piloto];
      escena.style.setProperty("--c", p.color);
      $("#escenaAuto").src = `img/autos/auto_${i}.webp`; $("#escenaAuto").alt = a.nombre;
      $("#escenaBusto").src = `img/pilotos/piloto_${a.piloto}.webp`; $("#escenaBusto").alt = p.nombre;
      $("#escenaNum").textContent = String(i + 1).padStart(2, "0");
      $("#escenaAutoNombre").textContent = a.nombre;
      $("#escenaPiloto").textContent = p.nombre;
      $("#escenaOrigen").textContent = p.origen;
      $("#escenaStats").innerHTML = `<span><i class="bi bi-speedometer2"></i> ${Math.round(TC.velocidadBase * a.vel)} km/h</span><span><i class="bi bi-shield-fill"></i> ${a.integ}</span><span>${a.precio ? '<i class="bi bi-coin"></i> ' + miles(a.precio) : '<i class="bi bi-unlock-fill"></i> Gratis'}</span>`;
      if (!reducido) { escena.classList.remove("cambio"); void escena.offsetWidth; escena.classList.add("cambio"); }
      const botones = $$(".corredor", roster);
      botones.forEach((b, k) => { b.classList.toggle("activo", k === i); b.setAttribute("aria-selected", k === i); });
      // en pantallas chicas, centrar el corredor activo dentro de la parrilla (sin mover la página)
      const b = botones[i];
      if (roster.scrollWidth > roster.clientWidth) roster.scrollTo({ left: b.offsetLeft - roster.clientWidth / 2 + b.offsetWidth / 2, behavior: manual ? "smooth" : "auto" });
      clearTimeout(timer);
      if (!reducido) timer = setTimeout(siguiente, DUR);
    }
    function siguiente() {
      if (pausa || document.hidden || window.scrollY > innerHeight) { timer = setTimeout(siguiente, 800); return; }
      elegir((actual + 1) % TC.autos.length);
    }
    const parar = v => { pausa = v; roster.classList.toggle("pausa", v); };
    roster.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") parar(true); });
    roster.addEventListener("pointerleave", () => parar(false));
    escena.addEventListener("click", () => { Garaje.elegir(actual); $("#garaje").scrollIntoView({ behavior: "smooth" }); });
    escena.style.cursor = "pointer"; escena.title = "Ver en el garaje";
    elegir(0);
  })();

  /* =====================================================
     PILOTOS
     ===================================================== */
  (function pilotos() {
    const g = $("#gridPilotos");
    g.className = "row g-3 row-cols-2 row-cols-md-3 row-cols-lg-5";
    TC.pilotos.forEach((p, i) => {
      const auto = TC.autos.findIndex(a => a.piloto === i);
      const col = document.createElement("div");
      col.className = "col";
      col.setAttribute("data-aos", "fade-up"); col.setAttribute("data-aos-delay", (i % 5) * 70);
      col.innerHTML = `
        <div class="tarjeta-piloto" tabindex="0" style="--c:${p.color}" aria-label="${p.nombre}, de ${p.origen}">
          <div class="giro">
            <div class="cara cara-frente">
              ${p.nuevo ? '<span class="etiqueta-nuevo">NUEVO</span>' : ""}
              <img src="img/pilotos/piloto_${i}.webp" alt="${p.nombre}" loading="lazy" width="256" height="256">
              <div class="nombre"><b>${p.nombre}</b><span><i class="bi bi-geo-alt-fill"></i> ${p.origen}</span></div>
            </div>
            <div class="cara cara-dorso">
              <h4>${p.nombre}</h4>
              <p>${p.desc}</p>
              <div class="su-auto"><img src="img/autos/auto_${auto}.webp" alt="" loading="lazy"><span>Maneja<br><b>${TC.autos[auto].nombre}</b></span></div>
              <button type="button" class="btn btn-turbo btn-sm" data-auto="${auto}"><i class="bi bi-car-front-fill"></i> Ver su auto</button>
            </div>
          </div>
        </div>`;
      g.appendChild(col);
    });
    g.addEventListener("click", e => {
      const b = e.target.closest("[data-auto]");
      if (b) { e.stopPropagation(); Garaje.elegir(+b.dataset.auto); $("#garaje").scrollIntoView({ behavior: "smooth" }); return; }
      const t = e.target.closest(".tarjeta-piloto");
      if (t && matchMedia("(hover: none)").matches) { t.classList.toggle("volteada"); Sonido.efecto("clic", 0.5); }
    });
    g.addEventListener("keydown", e => { const t = e.target.closest(".tarjeta-piloto"); if (t && e.key === "Enter") t.classList.toggle("volteada"); });

    // paleta de colores de la personalización (Datos.ColoresPersonalizar)
    const colores = [["Rojo", "#cc1f29"], ["Naranja", "#f27314"], ["Amarillo", "#f7c71a"], ["Verde", "#4db833"], ["Turquesa", "#0d8073"], ["Azul", "#266be6"], ["Morado", "#7333bf"], ["Rosado", "#e659a6"], ["Blanco", "#f2f0e6"], ["Negro", "#1f1f24"]];
    const pal = $("#paleta");
    colores.forEach(([n, c], k) => {
      const b = document.createElement("button");
      b.type = "button"; b.style.setProperty("--c", c); b.title = n; b.setAttribute("aria-label", "Color " + n);
      b.addEventListener("click", () => {
        $$("#paleta button").forEach(x => x.classList.remove("activo")); b.classList.add("activo");
        $("#escenarioAuto").style.setProperty("--color-auto", c);
        Sonido.efecto("clic", 0.5);
      });
      pal.appendChild(b);
    });
  })();

  /* =====================================================
     MAPA DE BOLIVIA
     ===================================================== */
  const Mapa = {
    i: 0, vista: "vista",
    init() {
      const capas = $("#capasDeps"), hit = window.TC_MAPA_HIT;
      TC.mapas.forEach((m, i) => {
        // centro del departamento (para que crezca desde ahí)
        let sx = 0, sy = 0, n = 0;
        hit.forEach((fila, y) => { for (let x = 0; x < fila.length; x++) if (fila[x] === String(i)) { sx += x; sy += y; n++; } });
        m.cx = sx / n / 100; m.cy = sy / n / 112;
        const d = document.createElement("div");
        d.style.cssText = `--c:${m.color};--ox:${m.cx * 100}%;--oy:${m.cy * 100}%;-webkit-mask-image:url(img/deps/dep_${m.id}.png);mask-image:url(img/deps/dep_${m.id}.png)`;
        capas.appendChild(d);
        const b = document.createElement("button");
        b.type = "button"; b.textContent = m.nombre;
        b.addEventListener("click", () => this.elegir(i));
        $("#botonesDeps").appendChild(b);
      });
      const caja = $("#mapaBolivia"), tip = $("#mapaTooltip");
      const dep = e => {
        const r = caja.getBoundingClientRect();
        const x = Math.floor((e.clientX - r.left) / r.width * 100), y = Math.floor((e.clientY - r.top) / r.height * 112);
        const c = (hit[y] || "")[x];
        return c && c !== "." ? +c : -1;
      };
      caja.addEventListener("pointermove", e => {
        const k = dep(e), r = caja.getBoundingClientRect();
        $$("#capasDeps > div").forEach((d, j) => d.classList.toggle("hover", j === k));
        if (k >= 0) { tip.textContent = TC.mapas[k].nombre; tip.style.left = (e.clientX - r.left) + "px"; tip.style.top = (e.clientY - r.top) + "px"; tip.classList.add("ver"); }
        else tip.classList.remove("ver");
        caja.style.cursor = k >= 0 ? "pointer" : "default";
      });
      caja.addEventListener("pointerleave", () => { tip.classList.remove("ver"); $$("#capasDeps > div").forEach(d => d.classList.remove("hover")); });
      caja.addEventListener("click", e => { const k = dep(e); if (k >= 0) this.elegir(k); });
      $$(".mapa-vistas button").forEach(b => b.addEventListener("click", () => {
        this.vista = b.dataset.vista;
        $$(".mapa-vistas button").forEach(x => x.classList.toggle("activo", x === b));
        this.elegir(this.i, true);
      }));
      // precarga de las vistas
      TC.mapas.forEach(m => { const p = new Image(); p.src = `img/mapas/vista_${m.id}.webp`; });
      this.elegir(0, true);
    },
    elegir(i, silencio) {
      this.i = i;
      const m = TC.mapas[i];
      if (!silencio) Sonido.efecto("clic", 0.5);
      $$("#capasDeps > div").forEach((d, j) => d.classList.toggle("activo", j === i));
      $$("#botonesDeps button").forEach((b, j) => { b.classList.toggle("activo", j === i); b.setAttribute("aria-pressed", j === i); });
      const img = $("#mapaImg");
      img.classList.add("cambiando");
      setTimeout(() => { img.src = `img/mapas/${this.vista}_${m.id}.webp`; img.alt = `${m.nombre}: ${this.vista === "vista" ? "vista aérea de la pista" : "miniatura de la pista"}`; img.classList.remove("cambiando"); }, 180);
      $("#mapaEtapa").textContent = `Etapa ${i + 1} de 9`;
      $("#mapaNombre").textContent = m.nombre;
      $("#mapaLema").textContent = m.lema;
      $("#mapaDesc").textContent = m.desc;
      $("#mapaMusica").innerHTML = `<i class="bi bi-music-note-beamed"></i> Música ${m.musica.toLowerCase()}`;
    }
  };
  Mapa.init();

  /* =====================================================
     MODOS, DIFICULTAD
     ===================================================== */
  (function modos() {
    const g = $("#gridNiveles");
    TC.niveles.forEach((n, i) => {
      const hora = n.hora === "Noche" ? "noche" : n.hora === "Atardecer" ? "atardecer" : "dia";
      const ico = n.hora === "Noche" ? "bi-moon-stars-fill" : n.hora === "Atardecer" ? "bi-sunset-fill" : "bi-sun-fill";
      const src = n.icono.startsWith("icono_") ? n.icono : n.icono;
      g.insertAdjacentHTML("beforeend", `
        <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="${(i % 3) * 80}">
          <div class="tarjeta-nivel"><span class="num">${i + 1}</span>
            <img src="img/iconos/${src}.webp" alt="" loading="lazy">
            <div><span class="hora ${hora}"><i class="bi ${ico}"></i> ${n.hora}</span></div>
            <h3>${n.nombre}</h3><p>${n.desc}</p>
          </div>
        </div>`);
    });
    const r = $("#rangoDificultad");
    const pintar = () => { const d = TC.dificultades[+r.value]; $("#difNombre").textContent = d.nombre; $("#difDesc").textContent = d.desc; };
    r.addEventListener("input", () => { pintar(); Sonido.efecto("bip", 0.4); });
    pintar();
  })();

  /* =====================================================
     PODERES + caja sorpresa
     ===================================================== */
  (function poderes() {
    const g = $("#gridPoderes");
    TC.poderes.forEach((p, i) => {
      g.insertAdjacentHTML("beforeend", `
        <div class="col-sm-6 col-poder" data-tipo="${p.tipo}">
          <div class="poder" id="poder${i}">
            <img src="img/iconos/icono_${p.icono}.webp" alt="" loading="lazy">
            <div><b>${p.nombre}</b><span>${p.desc}</span></div>
          </div>
        </div>`);
    });
    const filtrar = f => {
      $$(".filtros button").forEach(b => b.classList.toggle("activo", b.dataset.filtro === f));
      $$(".col-poder").forEach(c => c.classList.toggle("oculto", f !== "todos" && c.dataset.tipo !== f));
    };
    $$(".filtros button").forEach(b => b.addEventListener("click", () => { filtrar(b.dataset.filtro); Sonido.efecto("clic", 0.5); }));

    const ruleta = $("#ruleta"), img = $("#ruletaImg"), nombre = $("#ruletaNombre"), btn = $("#btnRuleta");
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      btn.disabled = true; filtrar("todos");
      $$(".poder").forEach(p => p.classList.remove("destacado"));
      ruleta.classList.remove("premio"); ruleta.classList.add("girando");
      Sonido.efecto("caja", 0.5);
      const premio = Math.floor(Math.random() * TC.poderes.length);
      let paso = 0, total = reducido ? 1 : 16, espera = 60;
      (function girar() {
        const k = paso < total - 1 ? Math.floor(Math.random() * TC.poderes.length) : premio;
        img.src = `img/iconos/icono_${TC.poderes[k].icono}.webp`;
        nombre.textContent = TC.poderes[k].nombre.toUpperCase();
        Sonido.efecto("bip", 0.15);
        paso++;
        if (paso < total) { espera *= 1.13; setTimeout(girar, espera); return; }
        ruleta.classList.remove("girando"); void ruleta.offsetWidth; ruleta.classList.add("premio");
        Sonido.efecto("moneda", 0.6);
        const tarjeta = $("#poder" + premio); tarjeta.classList.add("destacado");
        if (window.confetti && !reducido) {
          const r = ruleta.getBoundingClientRect();
          confetti({ particleCount: 60, spread: 70, startVelocity: 30, origin: { x: (r.left + r.width / 2) / innerWidth, y: (r.top + r.height / 2) / innerHeight }, colors: ["#d52b1e", "#f9e300", "#007934", "#f2c14e"] });
        }
        btn.disabled = false; btn.innerHTML = '<i class="bi bi-arrow-repeat"></i> Otra caja';
      })();
    });
  })();

  /* =====================================================
     LAN: puntos del campeonato y calculadora del pozo
     ===================================================== */
  (function lan() {
    $("#rutaCampeonato").innerHTML = TC.mapas.map((m, i) => `<span style="--c:${m.color}">${i + 1}. ${m.nombre}</span>`).join('<i class="bi bi-chevron-right"></i>');
    let grafico = null;
    const crear = () => {
      if (grafico || !window.Chart) return;
      grafico = new Chart($("#graficoPuntos"), {
        type: "bar",
        data: { labels: ["1.º", "2.º", "3.º", "4.º", "5.º", "6.º"], datasets: [{ label: "Puntos por carrera", data: [10, 8, 6, 5, 4, 3], backgroundColor: ["#f2c14e", "#c9d0d8", "#d9925a", "#8f1c3b", "#8f1c3b", "#8f1c3b"], borderRadius: 8 }] },
        options: {
          responsive: true, maintainAspectRatio: false, animation: { duration: reducido ? 0 : 1200 },
          plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => c.raw + " puntos" } } },
          scales: { x: { ticks: { color: "#f6e9d4", font: { family: "Sniglet", size: 14 } }, grid: { display: false } }, y: { beginAtZero: true, max: 10, ticks: { color: "#cdb8bf", stepSize: 2 }, grid: { color: "rgba(255,255,255,.08)" } } }
        }
      });
    };
    const obs = new IntersectionObserver(e => { if (e[0].isIntersecting) { crear(); obs.disconnect(); } }, { threshold: 0.3 });
    obs.observe($("#graficoPuntos"));

    const j = $("#pozoJugadores"), ap = $("#pozoApuesta");
    const calc = () => {
      const n = +j.value, a = +ap.value, pozo = n * a;
      $("#pozoJugadoresTxt").textContent = n;
      $("#pozoTotal").textContent = miles(pozo);
      $("#pozo1").textContent = miles(Math.floor(pozo * 0.5));
      $("#pozo2").textContent = miles(Math.floor(pozo * 0.3));
      $("#pozo3").textContent = miles(Math.floor(pozo * 0.2));
    };
    j.addEventListener("input", () => { calc(); Sonido.efecto("moneda", 0.3); });
    ap.addEventListener("change", () => { calc(); Sonido.efecto("compra", 0.4); });
    calc();
  })();

  /* =====================================================
     SHADERS + demo de agua en WebGL
     ===================================================== */
  (function shaders() {
    $("#gridShaders").innerHTML = TC.shaders.map((s, i) => `
      <div class="col-sm-6 col-lg-3" data-aos="fade-up" data-aos-delay="${(i % 4) * 70}">
        <div class="shader"><i class="bi ${s.icono}"></i><h3>${s.nombre}</h3><p>${s.desc}</p></div>
      </div>`).join("");

    const cv = $("#aguaDemo");
    let gl = null;
    try { gl = cv.getContext("webgl", { antialias: false, premultipliedAlpha: false }); } catch (e) {}
    if (!gl) { cv.remove(); return; }
    const vs = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
    // Agua estilizada: olas seno + ruido, Fresnel falso según la altura, brillo del sol y espuma.
    const fs = `precision mediump float;
      uniform vec2 r; uniform float t;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float olas(vec2 p){
        float a=sin(p.x*1.3+t*1.1)*.35+sin(p.y*1.7-t*.9+p.x*.4)*.25+sin((p.x+p.y)*2.3+t*1.6)*.15;
        a+=n(p*2.+vec2(t*.35,t*.2))*.55+n(p*5.-vec2(t*.5,0.))*.22; return a;}
      void main(){
        vec2 uv=gl_FragCoord.xy/r; vec2 p=vec2(uv.x*r.x/r.y,uv.y)*4.;
        p.y=p.y/(.35+uv.y*1.1); // perspectiva
        float e=.02; float w=olas(p);
        vec3 nor=normalize(vec3(olas(p+vec2(e,0))-w,olas(p+vec2(0,e))-w,e*1.4));
        float fres=pow(1.-max(nor.z,0.),1.5);
        vec3 hondo=vec3(.02,.12,.22), claro=vec3(.05,.42,.55), cielo=vec3(.55,.75,.95);
        vec3 c=mix(hondo,claro,smoothstep(-.2,1.,w));
        c=mix(c,cielo,fres*.65+uv.y*.15);
        vec3 sol=normalize(vec3(.3,.8,.6)); float sp=pow(max(dot(reflect(-sol,nor),vec3(0,0,1)),0.),60.);
        c+=vec3(1.,.9,.7)*sp*1.4;
        float espuma=smoothstep(.92,1.05,w+n(p*9.+t)*.2); c=mix(c,vec3(.95),espuma*.6);
        gl_FragColor=vec4(c,1.);
      }`;
    const sh = (tipo, src) => { const s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { cv.remove(); return; }
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(pr, "r"), uT = gl.getUniformLocation(pr, "t");
    let visible = false, raf = 0;
    const escala = 0.5;
    const tam = () => { cv.width = Math.max(2, cv.clientWidth * escala); cv.height = Math.max(2, cv.clientHeight * escala); gl.viewport(0, 0, cv.width, cv.height); };
    const dibujar = ms => {
      gl.uniform2f(uR, cv.width, cv.height); gl.uniform1f(uT, ms / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (visible && !reducido) raf = requestAnimationFrame(dibujar);
    };
    new IntersectionObserver(e => {
      visible = e[0].isIntersecting;
      if (visible) { tam(); cancelAnimationFrame(raf); raf = requestAnimationFrame(dibujar); }
    }).observe(cv);
    window.addEventListener("resize", () => { if (visible) tam(); });
  })();

  /* =====================================================
     TECLADO INTERACTIVO
     ===================================================== */
  (function teclado() {
    const usos = {
      Escape: "Pausa", F1: "Panel técnico", Digit1: "Cámara 1", Digit2: "Cámara 2", Digit3: "Cámara 3", Digit4: "Cámara 4",
      KeyQ: "Mirar atrás (mantener)", KeyW: "Acelerar", KeyE: "Usar el poder", KeyR: "Volver a la pista", KeyP: "Pausa",
      KeyA: "Girar a la izquierda", KeyS: "Frenar y reversa", KeyD: "Girar a la derecha", KeyF: "Disparar el cañón (mantener = ráfaga)", KeyH: "Ayuda",
      Enter: "Reiniciar (en pausa o al final)", ShiftLeft: "Turbo", ShiftRight: "Turbo", KeyC: "Mirar atrás (mantener)",
      Space: "Derrapar (suelta para el mini-turbo)", ArrowUp: "Acelerar", ArrowDown: "Frenar y reversa", ArrowLeft: "Girar a la izquierda", ArrowRight: "Girar a la derecha"
    };
    const filas = [
      [["Escape", "Esc"], ["F1", "F1"], ["Digit1", "1"], ["Digit2", "2"], ["Digit3", "3"], ["Digit4", "4"], ["Digit5", "5"], ["Digit6", "6"], ["Digit7", "7"], ["Digit8", "8"], ["Digit9", "9"], ["Digit0", "0"]],
      [["Tab", "Tab", 1.5], ["KeyQ", "Q"], ["KeyW", "W"], ["KeyE", "E"], ["KeyR", "R"], ["KeyT", "T"], ["KeyY", "Y"], ["KeyU", "U"], ["KeyI", "I"], ["KeyO", "O"], ["KeyP", "P"]],
      [["CapsLock", "Bloq", 1.8], ["KeyA", "A"], ["KeyS", "S"], ["KeyD", "D"], ["KeyF", "F"], ["KeyG", "G"], ["KeyH", "H"], ["KeyJ", "J"], ["KeyK", "K"], ["KeyL", "L"], ["Enter", "Enter", 1.8]],
      [["ShiftLeft", "Shift", 2.3], ["KeyZ", "Z"], ["KeyX", "X"], ["KeyC", "C"], ["KeyV", "V"], ["KeyB", "B"], ["KeyN", "N"], ["KeyM", "M"], ["ShiftRight", "Shift", 1.6], ["ArrowUp", "↑"]],
      [["ControlLeft", "Ctrl", 1.5], ["AltLeft", "Alt", 1.2], ["Space", "Espacio", 6.5], ["AltRight", "Alt", 1.2], ["ArrowLeft", "←"], ["ArrowDown", "↓"], ["ArrowRight", "→"]]
    ];
    const t = $("#teclado"), info = $("#tecladoInfo");
    filas.forEach(f => {
      const fila = document.createElement("div"); fila.className = "fila-teclas";
      f.forEach(([cod, txt, ancho]) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "tecla" + (usos[cod] ? " usa" : ""); b.textContent = txt; b.dataset.cod = cod;
        if (ancho) b.style.flexGrow = ancho;
        if (!usos[cod]) b.tabIndex = -1;
        b.setAttribute("aria-label", txt + (usos[cod] ? ": " + usos[cod] : ""));
        fila.appendChild(b);
      });
      t.appendChild(fila);
    });
    const mostrar = (cod, on) => {
      const b = t.querySelector(`[data-cod="${cod}"]`);
      if (!b) return;
      b.classList.toggle("activa", on);
      if (on && usos[cod]) info.innerHTML = `<kbd>${b.textContent}</kbd> ${usos[cod]}`;
    };
    t.addEventListener("pointerover", e => { const b = e.target.closest(".usa"); if (b) mostrar(b.dataset.cod, true); });
    t.addEventListener("pointerout", e => { const b = e.target.closest(".usa"); if (b) mostrar(b.dataset.cod, false); });
    t.addEventListener("focusin", e => { const b = e.target.closest(".usa"); if (b) mostrar(b.dataset.cod, true); });
    t.addEventListener("focusout", e => { const b = e.target.closest(".usa"); if (b) mostrar(b.dataset.cod, false); });
    const visible = () => { const r = $("#controles").getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };
    document.addEventListener("keydown", e => { if (visible() && !e.repeat) mostrar(e.code, true); });
    document.addEventListener("keyup", e => mostrar(e.code, false));
  })();

  /* =====================================================
     GALERÍA con visor
     ===================================================== */
  (function galeria() {
    const g = $("#gridGaleria");
    TC.galeria.forEach(([f, txt], i) => {
      g.insertAdjacentHTML("beforeend", `<button type="button" data-i="${i}" data-aos="fade-up"><img src="img/galeria/${f}.webp" alt="${txt}" loading="lazy"><span>${txt}</span></button>`);
    });
    const visor = new bootstrap.Modal($("#visor"));
    let i = 0;
    const ver = k => { i = (k + TC.galeria.length) % TC.galeria.length; const [f, txt] = TC.galeria[i]; $("#visorImg").src = `img/galeria/${f}.webp`; $("#visorImg").alt = txt; $("#visorTxt").textContent = txt; };
    g.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; ver(+b.dataset.i); visor.show(); });
    $("#visorAnt").addEventListener("click", () => ver(i - 1));
    $("#visorSig").addEventListener("click", () => ver(i + 1));
    $("#visor").addEventListener("keydown", e => { if (e.key === "ArrowLeft") ver(i - 1); if (e.key === "ArrowRight") ver(i + 1); });
  })();

  /* ---------------- llamado final ---------------- */
  $("#btnFinal").addEventListener("click", () => {
    Sonido.efecto("turbo", 0.5);
    if (window.confetti && !reducido) {
      const c = ["#d52b1e", "#f9e300", "#007934"];
      confetti({ particleCount: 80, angle: 60, spread: 60, origin: { x: 0, y: 0.8 }, colors: c });
      confetti({ particleCount: 80, angle: 120, spread: 60, origin: { x: 1, y: 0.8 }, colors: c });
    }
  });

  /* ---------------- animaciones al bajar ---------------- */
  if (window.AOS) AOS.init({ once: true, duration: 700, offset: 50, disable: reducido });
})();
