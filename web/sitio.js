/* Arma las páginas a partir de contenido.js.
   Para cambiar textos, fotos o proyectos, edita contenido.js, no este archivo. */

(() => {
  const main = document.getElementById("contenido");
  const pagina = document.body.dataset.pagina;

  if (typeof CONTENIDO === "undefined") {
    main.innerHTML = `<p class="aviso">Hay un error de escritura en <b>contenido.js</b>.
      Casi siempre es una coma o una comilla que falta cerca del último cambio.</p>`;
    return;
  }

  const { estudio, contacto, plano, detalles, tarjetas = [] } = CONTENIDO;
  const proyectos = CONTENIDO.proyectos.filter(p => !p.oculto);
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- utilidades

  const t = (s = "") => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const $ = (sel, base = document) => base.querySelector(sel);
  const $$ = (sel, base = document) => [...base.querySelectorAll(sel)];
  const enlaceA = p => `proyecto.html?ver=${encodeURIComponent(p.id)}`;
  const tono = p => `--tono:${t(p.color)};--tono-texto:${t(p.colorTexto)}`;

  const img = (src, alt = "", { prisa = false, clase = "", enfoque = "" } = {}) =>
    `<img src="${t(src)}" alt="${t(alt)}" class="${clase}" ${enfoque ? `style="object-position:${t(enfoque)}"` : ""} decoding="async" ${prisa ? 'fetchpriority="high"' : 'loading="lazy"'}>`;

  // Una foto horizontal, o dos o tres verticales lado a lado. En el celular queda una, vertical.
  const primera = p => [].concat(p.portada)[0];
  const vertical = p => p.portadaVertical ? `<source media="(max-aspect-ratio: 4/5)" srcset="${t(p.carpeta + p.portadaVertical)}">` : "";
  const portada = (p, prisa, cuales = p.portada) => {
    const fotos = [].concat(cuales);
    return `<div class="portada ${fotos.length > 1 ? "varias" : ""}">
      ${fotos.map((f, i) => `<picture>${i ? "" : vertical(p)}${img(p.carpeta + f, i ? "" : p.nombre, { prisa, enfoque: p.enfoque })}</picture>`).join("")}
    </div>`;
  };

  // ---------- cabecera y pie, iguales en todas las páginas

  const inicio = pagina === "portada" ? "" : "index.html";
  const nav = [["Proyectos", "proyectos.html"], ["Estudio", `${inicio}#estudio`], ["Contacto", "#contacto"]];

  document.body.insertAdjacentHTML("afterbegin", `
    <a class="saltar" href="#contenido">Ir al contenido</a>
    <header class="cabecera ${pagina === "proyectos" ? "" : "sobre-foto"}">
      <button class="menu-boton" aria-expanded="false" aria-controls="menu" aria-label="Abrir menú"><i></i><i></i></button>
      <nav class="cabecera-nav" aria-label="Principal">${nav.slice(0, 2).map(([n, h]) => `<a href="${h}">${n}</a>`).join("")}</nav>
      <a class="marca" href="index.html" aria-label="${t(estudio.nombre)}, inicio">${t(estudio.nombre)}</a>
      <nav class="cabecera-nav derecha" aria-label="Contacto"><a href="#contacto">Contacto</a></nav>
    </header>
    <div class="menu" id="menu" inert>
      <nav aria-label="Menú">${nav.map(([n, h]) => `<a href="${h}">${n}</a>`).join("")}</nav>
      <p>${t(contacto.ciudad)}</p>
    </div>`);

  // El chat de WhatsApp pide el número completo: a uno de 10 dígitos se le pone la clave de México
  const chat = () => {
    let n = String(contacto.whatsapp || "").replace(/\D/g, "");
    if (n.length === 10) n = "52" + n;
    return n.length >= 11 && n.length <= 15 ? `https://wa.me/${n}?text=${encodeURIComponent(contacto.whatsappMensaje || "")}` : "";
  };
  const globo = `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>`;
  const whatsapp = chat()
    ? `<a class="pie-whatsapp" href="${t(chat())}" target="_blank" rel="noopener">${globo}<span class="ancha">${t(contacto.whatsappBoton)}</span></a>`
    : `<p class="pie-whatsapp sin-numero">${globo}<span>Falta tu número de WhatsApp. Escríbelo en <b>contenido.js</b>, en la parte de contacto.</span></p>`;

  main.insertAdjacentHTML("afterend", `
    <footer class="pie" id="contacto">
      <h2 class="ancha">${t(contacto.titulo)}</h2>
      ${whatsapp}
      ${contacto.correo ? `<p class="pie-correo">o por correo, <a class="enlace" href="mailto:${t(contacto.correo)}">${t(contacto.correo)}</a></p>` : ""}
      <div class="pie-base">
        <span>${t(contacto.ciudad)}</span>
        ${contacto.instagram ? `<a href="https://www.instagram.com/${encodeURIComponent(contacto.instagram)}/" target="_blank" rel="noopener">Instagram</a>` : ""}
        <a href="proyectos.html">Proyectos</a>
      </div>
      <p class="pie-marca" aria-hidden="true"><span>${t(estudio.nombre)}</span></p>
    </footer>`);

  // ---------- piezas

  const comparador = ({ dibujo, foto, descripcion, enfoque }) => `
    <div class="comparador" style="--x:50%">
      ${img(foto, descripcion, { enfoque })}
      <div class="comparador-dibujo">${img(dibujo, "", { enfoque })}</div>
      <span class="comparador-linea" aria-hidden="true"><b></b></span>
      <input type="range" min="0" max="100" value="50" aria-label="Comparar dibujo y espacio terminado">
    </div>`;

  const foto = (p, f, clase = "") => `
    <button class="foto ${clase}" type="button" data-ampliar="${t(p.carpeta + f.foto)}" aria-label="Ampliar: ${t(f.descripcion)}">
      ${img(p.carpeta + f.foto, f.descripcion, { clase: "paralaje", enfoque: f.enfoque })}
    </button>`;

  const formas = {
    completa: (p, b) => `<section class="pg pg-completa">${foto(p, b)}</section>`,
    centrada: (p, b) => `<section class="pg pg-centrada">${foto(p, b)}</section>`,
    doble:    (p, b) => `<section class="pg pg-doble">${b.fotos.map(f => foto(p, f, "justa")).join("")}</section>`,
    desfase:  (p, b) => `<section class="pg pg-desfase">${b.fotos.map(f => foto(p, f)).join("")}</section>`,
    nota:     (p, b) => `<section class="pg pg-nota">${foto(p, b)}<p class="aparece">${t(b.texto)}</p></section>`,
    texto:    (p, b) => `<section class="pg pg-texto"><p class="aparece">${t(b.texto)}</p></section>`,
    plano:    (p, b) => `<section class="pg">${comparador({ dibujo: p.carpeta + b.dibujo, foto: p.carpeta + b.foto, descripcion: b.descripcion, enfoque: b.enfoque })}</section>`
  };

  // ---------- páginas

  const paginas = {

    portada() {
      const destacados = proyectos.filter(p => p.destacado);
      const deplano = plano && proyectos.find(p => p.id === plano.proyecto);
      const elegidos = (CONTENIDO.carrusel || []).map(id => proyectos.find(p => p.id === id)).filter(Boolean);
      const laminas = elegidos.length ? elegidos : proyectos;

      main.innerHTML = `
        <h1 class="oculto">${t(estudio.nombre)}, diseño de interiores</h1>

        <section class="hero" aria-label="Proyectos recientes">
          ${laminas.map((p, i) => `
            <div class="hero-lamina ${i ? "" : "activa"}" ${i ? "inert" : ""}>
              ${portada(p, i === 0)}
              <div class="hero-texto">
                <h2 class="ancha">${t(p.nombre)}</h2>
                <a class="enlace" href="${enlaceA(p)}">Ver proyecto</a>
              </div>
            </div>`).join("")}
          <button class="hero-pausa" type="button" aria-label="Pausar"><i></i></button>
          <div class="hero-marcas">${laminas.map((p, i) => `<button type="button" aria-label="Ver ${t(p.nombre)}" ${i ? "" : 'aria-current="true"'}></button>`).join("")}</div>
        </section>

        <section class="frase"><p class="aparece">${t(estudio.frase)}</p></section>

        <section class="tipos" aria-label="Espacios">
          <div class="tipos-pista" tabindex="0" role="group" aria-label="Desliza para ver más">
            ${tarjetas.map(x => `
              <a class="tarjeta" href="${enlaceA({ id: x.proyecto })}" draggable="false">
                <span class="tarjeta-foto">${img(x.foto, "", { clase: "paralaje", enfoque: x.enfoque })}</span>
                <span class="ancha">${t(x.titulo)}</span>
                <span class="tarjeta-frase">${t(x.frase)}</span>
              </a>`).join("")}
          </div>
          <div class="puntos">${tarjetas.map(x => `<button type="button" aria-label="Ir a ${t(x.titulo)}"></button>`).join("")}</div>
        </section>

        <div class="pantallas">
          ${destacados.map(p => {
            const amplia = p.paginas.find(b => b.forma === "completa");
            return `
            <section class="pantalla">
              ${portada(p, false, p.pantalla || (amplia ? amplia.foto : p.portada))}
              <div class="pantalla-texto">
                <h2 class="ancha">${t(p.nombre)}</h2>
                <p>${t(p.tipo)}</p>
                <a class="enlace" href="${enlaceA(p)}">Descubrir</a>
              </div>
            </section>`;
          }).join("")}
        </div>

        ${plano ? `<section class="plano">
          <div class="plano-texto">
            <h2 class="ancha">${t(plano.titulo)}</h2>
            <p>${t(plano.texto)}</p>
          </div>
          ${comparador(plano)}
          ${deplano ? `<p class="plano-pie">${t(deplano.nombre)} <a class="enlace" href="${enlaceA(deplano)}">Ver proyecto</a></p>` : ""}
          ${plano.nota ? `<p class="plano-pie">${t(plano.nota)}</p>` : ""}
        </section>` : ""}

        ${detalles ? `<section class="detalles">
          <h2 class="ancha">${t(detalles.titulo)}</h2>
          <div class="detalles-fotos">
            ${detalles.fotos.map(x => {
              const p = proyectos.find(y => y.id === x.proyecto);
              return `
              <a class="detalle" ${p ? `href="${enlaceA(p)}"` : ""}>
                <span class="detalle-foto">${img(x.foto, "", { clase: "paralaje", enfoque: x.enfoque })}</span>
                <span class="detalle-texto">${t(x.texto)}${p ? ` <span>${t(p.nombre)}</span>` : ""}</span>
              </a>`;
            }).join("")}
          </div>
        </section>` : ""}

        <section class="estudio" id="estudio">
          <div class="estudio-foto">${img(estudio.foto, estudio.fotoDescripcion, { clase: "paralaje" })}</div>
          <div class="estudio-texto">
            <h2 class="ancha">${t(estudio.titulo)}</h2>
            ${estudio.texto.map(x => `<p>${t(x)}</p>`).join("")}
            <ul>${estudio.servicios.map(s => `<li>${t(s)}</li>`).join("")}</ul>
          </div>
        </section>`;
    },

    proyectos() {
      const lista = [...new Set(proyectos.map(p => p.tipo))];
      main.innerHTML = `
        <section class="indice-titulo">
          <h1 class="ancha">Proyectos</h1>
          <div class="filtros" role="group" aria-label="Filtrar por tipo" ${lista.length < 2 ? "hidden" : ""}>
            <button class="enlace" type="button" data-tipo="">Todos</button>
            ${lista.map(x => `<button class="enlace" type="button" data-tipo="${t(x)}">${t(x)}</button>`).join("")}
          </div>
        </section>
        <div class="filas">
          ${proyectos.map(p => `
            <a class="fila" href="${enlaceA(p)}" style="${tono(p)}" data-tipo="${t(p.tipo)}">
              <span class="fila-texto">
                <h2 class="ancha">${t(p.nombre)}</h2>
                <span class="fila-tipo">${t(p.tipo)}</span>
                <span class="enlace">Ver proyecto</span>
              </span>
              <span class="fila-fotos">${p.fila.map(f => `<span class="justa">${img(p.carpeta + f)}</span>`).join("")}</span>
            </a>`).join("")}
        </div>`;

      const filtrar = () => {
        const pedido = decodeURIComponent(location.hash.slice(1));
        const tipo = lista.includes(pedido) ? pedido : "";
        $$(".fila").forEach(f => { f.hidden = Boolean(tipo) && f.dataset.tipo !== tipo; });
        $$(".filtros button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tipo === tipo)));
      };
      $$(".filtros button").forEach(b => b.addEventListener("click", () => {
        history.replaceState(null, "", "#" + encodeURIComponent(b.dataset.tipo));
        filtrar();
      }));
      addEventListener("hashchange", filtrar);
      filtrar();
    },

    proyecto() {
      const i = Math.max(0, proyectos.findIndex(p => p.id === new URLSearchParams(location.search).get("ver")));
      const p = proyectos[i];
      const otros = [1, 2].map(n => proyectos[(i + n) % proyectos.length]).filter((x, n, a) => x !== p && a.indexOf(x) === n);
      document.title = `${p.nombre} | ${estudio.nombre}`;

      const datos = [["Ciudad", p.ciudad], ["Tipo", p.tipo], ["Año", p.anio], ["Superficie", p.superficie]].filter(d => d[1]);

      main.innerHTML = `
        <section class="entrada">${portada(p, true)}</section>
        <section class="ficha" style="${tono(p)}">
          <div>
            <h1 class="ancha">${t(p.nombre)}</h1>
            <dl>${datos.map(([k, v]) => `<div><dt>${k}</dt><dd>${t(v)}</dd></div>`).join("")}</dl>
          </div>
          <p>${t(p.resumen)}</p>
        </section>
        ${p.paginas.map(b => formas[b.forma] ? formas[b.forma](p, b) : `<p class="aviso">No existe la forma "${t(b.forma)}". Revisa contenido.js.</p>`).join("")}
        <nav class="otros" aria-label="Otros proyectos">
          ${otros.map(o => `
            <a href="${enlaceA(o)}">
              ${img(o.carpeta + (o.portadaVertical || primera(o)))}
              <span><span class="ancha">${t(o.nombre)}</span><span class="enlace">Ver proyecto</span></span>
            </a>`).join("")}
        </nav>
        <dialog class="visor" aria-label="Fotos del proyecto">
          <img alt="">
          <p aria-live="polite"></p>
          <button class="visor-lado izq" type="button" aria-label="Foto anterior"></button>
          <button class="visor-lado der" type="button" aria-label="Foto siguiente"></button>
          <button class="visor-cerrar enlace" type="button">Cerrar</button>
        </dialog>`;
      visor();
    }
  };

  paginas[pagina]();

  // ---------- comportamiento

  // Si falta una foto, se dice cuál en lugar de dejar un hueco
  $$("img").forEach(im => im.addEventListener("error", () => {
    const aviso = document.createElement("span");
    aviso.className = "falta";
    aviso.textContent = `Falta la foto ${im.getAttribute("src")}`;
    im.replaceWith(aviso);
  }));

  // Filas justificadas: cada foto toma el ancho que pide su proporción
  $$(".justa").forEach(caja => {
    const im = $("img", caja);
    const medir = () => im.naturalWidth && caja.style.setProperty("--r", im.naturalWidth / im.naturalHeight);
    im.complete ? medir() : im.addEventListener("load", medir);
  });

  // La marca del pie llena el ancho, mida lo que mida el nombre
  const marcaPie = $(".pie-marca span");
  document.fonts.ready.then(() => {
    marcaPie.style.fontSize = `${(11 * marcaPie.parentElement.clientWidth / marcaPie.offsetWidth).toFixed(2)}cqw`;
  });

  // Cabecera: transparente sobre la foto, se esconde al bajar y vuelve al subir
  const cab = $(".cabecera");
  const conFoto = pagina !== "proyectos";
  let antes = scrollY;
  const cabecera = () => {
    const y = Math.max(0, scrollY);
    const tope = conFoto ? innerHeight * 0.85 : 8;
    cab.classList.toggle("sobre-foto", conFoto && y < tope);
    if (Math.abs(y - antes) > 6) {
      cab.classList.toggle("escondida", y > antes && y > 120);
      antes = y;
    }
  };

  // Profundidad: las fotos se mueven un poco más lento que la página
  const visibles = new Set();
  const mirar = new IntersectionObserver(es => es.forEach(e => {
    e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
  }), { rootMargin: "10%" });
  if (!quieto) $$(".paralaje").forEach(im => mirar.observe(im.parentElement));
  const mover = () => visibles.forEach(caja => {
    const im = caja.firstElementChild;
    const r = caja.getBoundingClientRect();
    const k = (r.top + r.height / 2 - innerHeight / 2) / (innerHeight / 2 + r.height / 2);
    im.style.transform = `translate3d(0, ${(Math.max(-1, Math.min(1, k)) * -4.5).toFixed(2)}%, 0) scale(1.1)`;
  });

  let pendiente = false;
  const alMover = () => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(() => { pendiente = false; cabecera(); mover(); });
  };
  addEventListener("scroll", alMover, { passive: true });
  addEventListener("resize", alMover);
  alMover();

  // Textos que aparecen al llegar a ellos
  if (!quieto) {
    const asoma = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("visto"); asoma.unobserve(e.target); }
    }), { threshold: 0.2 });
    $$(".aparece").forEach(el => { el.classList.add("espera"); asoma.observe(el); });
  }

  // Menú del celular
  const boton = $(".menu-boton"), menu = $(".menu");
  const abrirMenu = si => {
    document.documentElement.classList.toggle("con-menu", si);
    boton.setAttribute("aria-expanded", String(si));
    boton.setAttribute("aria-label", si ? "Cerrar menú" : "Abrir menú");
    menu.inert = !si;
  };
  boton.addEventListener("click", () => abrirMenu(menu.inert));
  menu.addEventListener("click", e => e.target.closest("a") && abrirMenu(false));
  addEventListener("keydown", e => { if (e.key === "Escape" && !menu.inert) { abrirMenu(false); boton.focus(); } });
  matchMedia("(min-width: 821px)").addEventListener("change", e => e.matches && abrirMenu(false));

  // Portada: láminas que se van fundiendo
  const hero = $(".hero");
  if (hero) {
    const laminas = $$(".hero-lamina", hero), marcas = $$(".hero-marcas button", hero), pausa = $(".hero-pausa", hero);
    let n = 0, reloj = null;
    const ir = k => {
      n = (k + laminas.length) % laminas.length;
      laminas.forEach((l, i) => { l.classList.toggle("activa", i === n); l.inert = i !== n; });
      marcas.forEach((m, i) => i === n ? m.setAttribute("aria-current", "true") : m.removeAttribute("aria-current"));
    };
    const correr = si => {
      clearInterval(reloj);
      reloj = si ? setInterval(() => ir(n + 1), 6500) : null;
      hero.classList.toggle("en-pausa", !si);
      pausa.setAttribute("aria-label", si ? "Pausar" : "Reproducir");
    };
    pausa.addEventListener("click", () => correr(!reloj));
    marcas.forEach((m, i) => m.addEventListener("click", () => { ir(i); if (reloj) correr(true); }));
    correr(!quieto);
  }

  // Tarjetas: se arrastran con el ratón y encajan solas
  const pista = $(".tipos-pista");
  if (pista) {
    const tarjetas = $$(".tarjeta", pista), puntos = $$(".puntos button");
    const izquierda = el => el.offsetLeft - tarjetas[0].offsetLeft;
    const marcar = () => {
      const fin = pista.scrollLeft >= pista.scrollWidth - pista.clientWidth - 2;
      let cerca = fin && pista.scrollLeft > 0 ? tarjetas.length - 1 : 0;
      if (!fin) tarjetas.forEach((c, i) => { if (Math.abs(izquierda(c) - pista.scrollLeft) < Math.abs(izquierda(tarjetas[cerca]) - pista.scrollLeft)) cerca = i; });
      puntos.forEach((p, i) => i === cerca ? p.setAttribute("aria-current", "true") : p.removeAttribute("aria-current"));
    };
    pista.addEventListener("scroll", marcar, { passive: true });
    marcar();
    puntos.forEach((p, i) => p.addEventListener("click", () => pista.scrollTo({ left: izquierda(tarjetas[i]), behavior: quieto ? "auto" : "smooth" })));

    let desde = null, inicioX = 0, movido = false;
    pista.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && e.button === 0) { desde = e.clientX; inicioX = pista.scrollLeft; movido = false; } });
    addEventListener("pointermove", e => {
      if (desde === null) return;
      if (Math.abs(e.clientX - desde) > 5) { movido = true; pista.classList.add("arrastrando"); }
      if (movido) pista.scrollLeft = inicioX - (e.clientX - desde);
    });
    addEventListener("pointerup", () => {
      if (desde === null) return;
      desde = null;
      if (!movido) return;
      const destino = tarjetas.reduce((a, b) => Math.abs(izquierda(b) - pista.scrollLeft) < Math.abs(izquierda(a) - pista.scrollLeft) ? b : a);
      pista.scrollTo({ left: izquierda(destino), behavior: quieto ? "auto" : "smooth" });
      setTimeout(() => pista.classList.remove("arrastrando"), 450);
    });
    pista.addEventListener("click", e => { if (movido) { e.preventDefault(); movido = false; } }, true);
    pista.addEventListener("dragstart", e => e.preventDefault());
  }

  // Dibujo contra foto
  $$(".comparador").forEach(c => {
    const rango = $("input", c);
    let tomado = false;
    const poner = v => { const x = Math.max(0, Math.min(100, v)); c.style.setProperty("--x", x + "%"); rango.value = x; };
    const seguir = e => { const r = c.getBoundingClientRect(); poner((e.clientX - r.left) / r.width * 100); };
    c.addEventListener("pointerdown", e => { tomado = true; c.classList.remove("solo"); c.setPointerCapture(e.pointerId); seguir(e); });
    c.addEventListener("pointermove", e => tomado && seguir(e));
    ["pointerup", "pointercancel"].forEach(x => c.addEventListener(x, () => { tomado = false; }));
    rango.addEventListener("input", () => { c.classList.remove("solo"); poner(Number(rango.value)); });
    if (!quieto) {
      poner(92);
      const entra = new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return;
        entra.disconnect();
        if (tomado) return;
        c.classList.add("solo");
        poner(46);
        setTimeout(() => c.classList.remove("solo"), 1900);
      }), { threshold: 0.55 });
      entra.observe(c);
    }
  });

  // Visor de fotos a pantalla completa
  function visor() {
    const caja = $(".visor"), grande = $("img", caja), cuenta = $("p", caja), fotos = $$("[data-ampliar]");
    let n = 0;
    const ver = k => {
      n = (k + fotos.length) % fotos.length;
      grande.src = fotos[n].dataset.ampliar;
      grande.alt = $("img", fotos[n])?.alt || "";
      cuenta.textContent = `${n + 1} / ${fotos.length}`;
    };
    fotos.forEach((f, i) => f.addEventListener("click", () => { ver(i); caja.showModal(); }));
    $(".izq", caja).addEventListener("click", () => ver(n - 1));
    $(".der", caja).addEventListener("click", () => ver(n + 1));
    $(".visor-cerrar", caja).addEventListener("click", () => caja.close());
    caja.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") ver(n - 1);
      if (e.key === "ArrowRight") ver(n + 1);
    });
    caja.addEventListener("close", () => fotos[n].scrollIntoView({ block: "center" }));
  }

  // Al llegar con #estudio o #contacto, la sección se crea después: hay que ir a ella
  if (pagina !== "proyectos" && location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
})();
