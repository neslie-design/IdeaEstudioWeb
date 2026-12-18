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
  const medidas = typeof FOTOS === "undefined" ? {} : FOTOS;      // img/indice.js
  const dibujos = typeof DIBUJOS === "undefined" ? {} : DIBUJOS;
  const proyectos = CONTENIDO.proyectos.filter(p => !p.oculto);
  const raiz = document.documentElement;

  // Quien pide menos movimiento en su equipo ve la página completa, pero quieta
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  raiz.classList.toggle("vivo", !quieto);

  const abierto = pagina === "proyecto"
    ? proyectos[Math.max(0, proyectos.findIndex(p => p.id === new URLSearchParams(location.search).get("ver")))]
    : null;

  // ---------- utilidades

  const t = (s = "") => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const $ = (sel, base = document) => base.querySelector(sel);
  const $$ = (sel, base = document) => [...base.querySelectorAll(sel)];
  const limitar = x => Math.max(0, Math.min(1, x));
  const tramo = (p, a, b) => limitar((p - a) / (b - a));
  const suave = x => x * x * (3 - 2 * x);
  const enlaceA = p => `proyecto.html?ver=${encodeURIComponent(p.id)}`;
  const tono = p => `--tono:${t(p.color)};--tono-texto:${t(p.colorTexto)}`;

  // Cada foto pide la copia del tamaño que le toca (las hace preparar-fotos.sh)
  const copias = src => {
    const [w] = medidas[src] || [];
    if (!w) return "";
    return [640, 1280].filter(a => a < w).map(a => `${encodeURI(`img/_ligeras/${a}/${src.slice(4)}`)} ${a}w`)
      .concat(`${encodeURI(src)} ${w}w`).join(", ");
  };
  const proporcion = src => { const [w, h] = medidas[src] || []; return w ? w / h : 0; };
  const img = (src, alt = "", { prisa = false, clase = "", enfoque = "", ancho = "100vw" } = {}) => {
    const [w, h, color] = medidas[src] || [];
    const estilo = `${enfoque ? `object-position:${t(enfoque)};` : ""}${color ? `background-color:${color}` : ""}`;
    return `<img src="${t(src)}" ${w ? `srcset="${t(copias(src))}" sizes="${ancho}" width="${w}" height="${h}"` : ""} alt="${t(alt)}" class="${clase}" style="${estilo}" decoding="async" ${prisa ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
  };

  // Una foto horizontal, o dos o tres verticales lado a lado. En el celular queda una, vertical.
  const primera = p => [].concat(p.portada)[0];
  const vertical = p => {
    const src = p.portadaVertical && p.carpeta + p.portadaVertical;
    return src ? `<source media="(max-aspect-ratio: 4/5)" srcset="${t(copias(src) || src)}" sizes="${Math.round(proporcion(src) * 100) || 100}vh">` : "";
  };
  const portada = (p, prisa, cuales = p.portada) => {
    const fotos = [].concat(cuales);
    const ancho = f => `max(${Math.ceil(100 / fotos.length)}vw, ${Math.round((proporcion(p.carpeta + f) || 1) * 100)}vh)`;
    return `<div class="portada ${fotos.length > 1 ? "varias" : ""}">
      ${fotos.map((f, i) => `<picture>${i ? "" : vertical(p)}${img(p.carpeta + f, i ? "" : p.nombre, { prisa, enfoque: p.enfoque, ancho: ancho(f) })}</picture>`).join("")}
    </div>`;
  };

  // Títulos que suben palabra por palabra, y textos que se van encendiendo al bajar
  const enPalabras = (s, f) => String(s).trim().split(/\s+/).map(f).join(" ");
  const titulo = (s, nivel = 2, clase = "") =>
    `<h${nivel} class="ancha sube ${clase}">${enPalabras(s, (x, i) => `<span class="tapa"><span style="--i:${i}">${t(x)}</span></span>`)}</h${nivel}>`;
  const ilumina = s =>
    `<p class="ilumina" style="--n:${String(s).trim().split(/\s+/).length}">${enPalabras(s, (x, i) => `<span style="--i:${i}">${t(x)}</span>`)}</p>`;

  // ---------- contacto: WhatsApp primero, los demás con la misma forma

  const dibujo = {
    whatsapp: `<path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>`,
    correo: `<g fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3.5" width="22" height="17" rx="2.6"/><path d="M1.8 5.4 12 13.2 22.2 5.4"/></g>`,
    instagram: `<g fill="none" stroke="currentColor" stroke-width="2.1"><rect x="1.2" y="1.2" width="21.6" height="21.6" rx="6.2"/><circle cx="12" cy="12" r="5"/></g><circle cx="18.2" cy="5.8" r="1.45" fill="currentColor"/>`,
    tiktok: `<path fill="currentColor" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>`
  };
  const icono = id => `<svg class="icono" viewBox="0 0 24 24" aria-hidden="true">${dibujo[id]}</svg>`;
  const flecha = `<svg class="flecha" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M7.5 5H19v11.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`;

  // El chat de WhatsApp pide el número completo: a uno de 10 dígitos se le pone la clave de México.
  // Desde la página de un proyecto, el saludo dice cuál estaban viendo.
  const chat = () => {
    let n = String(contacto.whatsapp || "").replace(/\D/g, "");
    if (n.length === 10) n = "52" + n;
    const saludo = abierto && contacto.whatsappMensajeProyecto
      ? contacto.whatsappMensajeProyecto.replace("{proyecto}", abierto.nombre)
      : contacto.whatsappMensaje || "";
    return n.length >= 11 && n.length <= 15 ? `https://wa.me/${n}?text=${encodeURIComponent(saludo)}` : "";
  };
  const usuario = s => String(s || "").trim().replace(/^@/, "");
  const canales = [
    chat() && { id: "whatsapp", nombre: contacto.whatsappBoton, corto: "WhatsApp", dato: contacto.whatsapp, url: chat() },
    contacto.correo && { id: "correo", nombre: "Correo", dato: contacto.correo, url: `mailto:${contacto.correo}` },
    contacto.instagram && { id: "instagram", nombre: "Instagram", dato: `@${usuario(contacto.instagram)}`, url: `https://www.instagram.com/${encodeURIComponent(usuario(contacto.instagram))}/` },
    contacto.tiktok && { id: "tiktok", nombre: "TikTok", dato: `@${usuario(contacto.tiktok)}`, url: `https://www.tiktok.com/@${encodeURIComponent(usuario(contacto.tiktok))}` }
  ].filter(Boolean);
  const fuera = c => c.id === "correo" ? "" : 'target="_blank" rel="noopener"';

  // ---------- cabecera y pie, iguales en todas las páginas

  const inicio = pagina === "portada" ? "" : "index.html";
  const nav = [["Proyectos", "proyectos.html"], ["Estudio", `${inicio}#estudio`], ["Contacto", "#contacto"]];

  document.body.insertAdjacentHTML("afterbegin", `
    <a class="saltar" href="#contenido">Ir al contenido</a>
    <header class="cabecera ${pagina === "proyectos" ? "" : "sobre-foto"}">
      <button class="menu-boton" aria-expanded="false" aria-controls="menu" aria-label="Abrir menú"><i></i><i></i></button>
      <nav class="cabecera-nav" aria-label="Principal">${nav.slice(0, 2).map(([n, h]) => `<a href="${h}">${n}</a>`).join("")}</nav>
      <a class="marca" href="index.html" aria-label="${t(estudio.nombre)}, inicio"><span>${t(estudio.nombre)}</span></a>
      <div class="cabecera-fin">
        <nav class="cabecera-nav" aria-label="Contacto"><a href="#contacto">Contacto</a></nav>
        ${chat() ? `<a class="cabecera-chat" href="${t(chat())}" target="_blank" rel="noopener" aria-label="${t(contacto.whatsappBoton)}">${icono("whatsapp")}</a>` : ""}
      </div>
    </header>
    <div class="menu" id="menu" inert>
      <nav aria-label="Menú">${nav.map(([n, h]) => `<a href="${h}">${n}</a>`).join("")}</nav>
      <ul class="menu-canales">${canales.map(c => `<li><a href="${t(c.url)}" ${fuera(c)}>${icono(c.id)}<span>${t(c.corto || c.nombre)}</span></a></li>`).join("")}</ul>
    </div>
    <div class="telon" aria-hidden="true"><span class="ancha"></span></div>
    <i class="regla" aria-hidden="true"></i>`);

  main.insertAdjacentHTML("afterend", `
    <footer class="pie" id="contacto">
      ${titulo(contacto.titulo)}
      ${chat() ? "" : `<p class="sin-numero">Falta tu número de WhatsApp. Escríbelo en <b>contenido.js</b>, en la parte de contacto.</p>`}
      <ul class="canales aparece">
        ${canales.map(c => `
          <li class="canal ${c.id === "whatsapp" ? "principal" : ""}">
            <a href="${t(c.url)}" ${fuera(c)}>
              ${icono(c.id)}
              <span class="canal-texto"><span class="ancha">${t(c.nombre)}</span><span class="canal-dato">${t(c.dato)}</span></span>
              ${flecha}
            </a>
          </li>`).join("")}
      </ul>
      <div class="pie-base">
        <span>© ${new Date().getFullYear()} ${t(estudio.nombre)}${contacto.ciudad ? `, ${t(contacto.ciudad)}` : ""}</span>
        <a class="enlace" href="proyectos.html">Proyectos</a>
        <a class="enlace" href="#arriba">Volver arriba</a>
      </div>
      <p class="pie-marca" aria-hidden="true"><span>${[...estudio.nombre].map((x, i) => `<i style="--i:${i}">${t(x)}</i>`).join("")}</span></p>
    </footer>`);

  // ---------- piezas

  // Del dibujo a la foto. Al bajar, el dibujo se traza solo y la línea lo convierte en el espacio.
  const comparador = (b, { encabezado = "", cierre = "", pasos = [] } = {}) => {
    const [ex, ey] = (b.enfoque || "50% 50%").split(" ").map(x => parseFloat(x) / 100);
    const r = proporcion(b.foto) || 4 / 3;
    const ancho = `max(100vw, ${Math.round(r * 100)}vh)`;
    return `
    <section class="plano">
      <div class="plano-fija">
        ${encabezado ? `<div class="plano-texto">${encabezado}</div>` : ""}
        <div class="comparador" style="--R:${r.toFixed(4)};--ex:${ex};--ey:${ey}">
          <div class="capa"><div class="encuadre">${img(b.foto, b.descripcion, { ancho })}</div></div>
          <div class="capa comparador-dibujo"><div class="encuadre">${dibujos[b.dibujo] || img(b.dibujo, "", { ancho })}</div></div>
          <span class="comparador-linea" aria-hidden="true"><b></b></span>
          <input type="range" min="0" max="100" value="50" aria-label="Comparar dibujo y espacio terminado">
          ${pasos.length ? `<p class="plano-pasos">${pasos.map(x => `<span>${t(x)}</span>`).join("")}</p>` : ""}
        </div>
        ${cierre}
      </div>
    </section>`;
  };

  const foto = (p, f, { clase = "", ancho = "100vw" } = {}) => {
    const r = proporcion(p.carpeta + f.foto);
    return `
    <button class="foto ${clase}" type="button" data-ampliar="${t(p.carpeta + f.foto)}" aria-label="Ampliar: ${t(f.descripcion)}" ${r ? `style="--r:${r.toFixed(4)}"` : ""}>
      ${img(p.carpeta + f.foto, f.descripcion, { clase: "paralaje", enfoque: f.enfoque, ancho })}
    </button>`;
  };
  const medio = "(max-width: 820px) 100vw, 60vw";

  const formas = {
    completa: (p, b) => `<section class="pg pg-completa">${foto(p, b)}</section>`,
    centrada: (p, b) => `<section class="pg pg-centrada">${foto(p, b, { ancho: "(max-width: 820px) 80vw, 46rem" })}</section>`,
    doble:    (p, b) => `<section class="pg pg-doble">${b.fotos.map(f => foto(p, f, { clase: "justa", ancho: `(max-width: 820px) 100vw, ${Math.ceil(110 / b.fotos.length)}vw` })).join("")}</section>`,
    desfase:  (p, b) => `<section class="pg pg-desfase">${b.fotos.map((f, i) => `<div class="pg-pieza">${foto(p, f, { ancho: i ? "(max-width: 820px) 70vw, 40vw" : medio })}</div>`).join("")}</section>`,
    nota:     (p, b) => `<section class="pg pg-nota">${foto(p, b, { ancho: medio })}<p class="aparece">${t(b.texto)}</p></section>`,
    texto:    (p, b) => `<section class="pg pg-texto">${ilumina(b.texto)}</section>`,
    plano:    (p, b) => comparador({ ...b, dibujo: p.carpeta + b.dibujo, foto: p.carpeta + b.foto })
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

        <div class="hero-caja">
          <section class="hero" aria-label="Proyectos recientes">
            <div class="hero-laminas">
              ${laminas.map((p, i) => `
                <div class="hero-lamina ${i ? "" : "lista activa"}" ${i ? "inert" : ""}>
                  ${portada(p, i === 0)}
                  <div class="hero-texto">
                    ${titulo(p.nombre)}
                    <a class="enlace" href="${enlaceA(p)}">Ver proyecto</a>
                  </div>
                </div>`).join("")}
            </div>
            <div class="hero-mandos">
              <button class="hero-pausa" type="button" aria-label="Pausar"><i></i></button>
              <div class="hero-marcas">${laminas.map((p, i) => `<button type="button" aria-label="Ver ${t(p.nombre)}" ${i ? "" : 'aria-current="true"'}></button>`).join("")}</div>
            </div>
          </section>
        </div>

        <section class="frase"><div class="frase-fija">${ilumina(estudio.frase)}</div></section>

        <section class="tipos" aria-label="Espacios">
          <div class="tipos-fija">
            <div class="tipos-pista" role="group" aria-label="Espacios, de lado a lado">
              ${tarjetas.map((x, i) => `
                <a class="tarjeta" href="${enlaceA({ id: x.proyecto })}" draggable="false" style="--i:${i / Math.max(1, tarjetas.length - 1)}">
                  <span class="tarjeta-foto">${img(x.foto, "", { enfoque: x.enfoque, ancho: "(max-width: 820px) 90vw, 36vw" })}</span>
                  <span class="ancha">${t(x.titulo)}</span>
                  <span class="tarjeta-frase">${t(x.frase)}</span>
                </a>`).join("")}
            </div>
            <div class="puntos">${tarjetas.map(x => `<button type="button" aria-label="Ir a ${t(x.titulo)}"></button>`).join("")}</div>
          </div>
        </section>

        <div class="pantallas">
          ${destacados.map(p => {
            const amplia = p.paginas.find(b => b.forma === "completa");
            return `
            <i class="hito" aria-hidden="true"></i>
            <section class="pantalla">
              <div class="pantalla-fondo">${portada(p, false, p.pantalla || (amplia ? amplia.foto : p.portada))}</div>
              <div class="pantalla-texto">
                <h2 class="ancha">${t(p.nombre)}</h2>
                <p>${t(p.tipo)}</p>
                <a class="enlace" href="${enlaceA(p)}">Descubrir</a>
              </div>
            </section>`;
          }).join("")}
        </div>

        ${plano ? comparador(plano, {
          encabezado: `${titulo(plano.titulo)}`,
          pasos: plano.pasos,
          cierre: `<p class="plano-pie"><span>${t(plano.texto)}</span>${deplano ? `<a class="enlace" href="${enlaceA(deplano)}">${t(deplano.nombre)}</a>` : ""}</p>`
        }) : ""}

        ${detalles ? `<section class="detalles">
          <h2 class="ancha detalles-titulo">${t(detalles.titulo)}</h2>
          <div class="detalles-fotos">
            ${detalles.fotos.map(x => {
              const p = proyectos.find(y => y.id === x.proyecto);
              return `
              <div class="detalle">
                <a class="detalle-mueve" ${p ? `href="${enlaceA(p)}"` : ""}>
                  <span class="detalle-foto cortina">${img(x.foto, "", { clase: "paralaje", enfoque: x.enfoque, ancho: medio })}</span>
                  <span class="detalle-texto">${t(x.texto)}${p ? ` <span>${t(p.nombre)}</span>` : ""}</span>
                </a>
              </div>`;
            }).join("")}
          </div>
        </section>` : ""}

        <section class="estudio" id="estudio">
          <div class="estudio-foto"><div class="cortina">${img(estudio.foto, estudio.fotoDescripcion, { clase: "paralaje", enfoque: estudio.enfoque, ancho: medio })}</div></div>
          <div class="estudio-texto">
            ${titulo(estudio.titulo)}
            ${estudio.texto.map(x => `<p class="aparece">${t(x)}</p>`).join("")}
            <ul>${estudio.servicios.map((s, i) => `<li class="renglon" style="--i:${i}"><span>${t(s)}</span></li>`).join("")}</ul>
          </div>
        </section>`;
    },

    proyectos() {
      const lista = [...new Set(proyectos.map(p => p.tipo))];
      main.innerHTML = `
        <section class="indice-titulo">
          ${titulo("Proyectos", 1)}
          <div class="filtros" role="group" aria-label="Filtrar por tipo" ${lista.length < 2 ? "hidden" : ""}>
            <button class="enlace" type="button" data-tipo="">Todos</button>
            ${lista.map(x => `<button class="enlace" type="button" data-tipo="${t(x)}">${t(x)}</button>`).join("")}
          </div>
        </section>
        <div class="filas">
          ${proyectos.map((p, i) => `
            <a class="fila" href="${enlaceA(p)}" style="${tono(p)};view-transition-name:fila-${i}" data-tipo="${t(p.tipo)}">
              <span class="fila-texto">
                <h2 class="ancha">${t(p.nombre)}</h2>
                <span class="fila-tipo">${t(p.tipo)}</span>
                <span class="enlace">Ver proyecto</span>
              </span>
              <span class="fila-fotos">${p.fila.map((f, k) => {
                const r = proporcion(p.carpeta + f);
                return `<span class="justa" style="--i:${k};${r ? `--r:${r.toFixed(4)}` : ""}">${img(p.carpeta + f, "", { prisa: !i, ancho: `(max-width: 820px) ${Math.ceil(120 / p.fila.length)}vw, ${Math.ceil(95 / p.fila.length)}vw` })}</span>`;
              }).join("")}</span>
            </a>`).join("")}
        </div>`;

      const filtrar = () => {
        const pedido = decodeURIComponent(location.hash.slice(1));
        const tipo = lista.includes(pedido) ? pedido : "";
        $$(".fila").forEach(f => { f.hidden = Boolean(tipo) && f.dataset.tipo !== tipo; });
        $$(".filtros button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tipo === tipo)));
      };
      const conCambio = f => document.startViewTransition && !quieto ? document.startViewTransition(f) : f();
      $$(".filtros button").forEach(b => b.addEventListener("click", () => {
        history.replaceState(null, "", "#" + encodeURIComponent(b.dataset.tipo));
        conCambio(filtrar);
      }));
      addEventListener("hashchange", filtrar);
      filtrar();
    },

    proyecto() {
      const p = abierto, i = proyectos.indexOf(p);
      const otros = [1, 2].map(n => proyectos[(i + n) % proyectos.length]).filter((x, n, a) => x !== p && a.indexOf(x) === n);
      document.title = `${p.nombre} | ${estudio.nombre}`;

      const datos = [["Ciudad", p.ciudad], ["Tipo", p.tipo], ["Año", p.anio], ["Superficie", p.superficie]].filter(d => d[1]);

      main.innerHTML = `
        <section class="entrada">${portada(p, true)}</section>
        <div class="cuerpo">
          <section class="ficha" style="${tono(p)}">
            <div>
              ${titulo(p.nombre, 1)}
              <dl>${datos.map(([k, v]) => `<div><dt>${k}</dt><dd>${t(v)}</dd></div>`).join("")}</dl>
            </div>
            <p class="aparece">${t(p.resumen)}</p>
          </section>
          ${p.paginas.map(b => formas[b.forma] ? formas[b.forma](p, b) : `<p class="aviso">No existe la forma "${t(b.forma)}". Revisa contenido.js.</p>`).join("")}
          <nav class="otros" aria-label="Otros proyectos">
            ${otros.map(o => `
              <a href="${enlaceA(o)}">
                ${img(o.carpeta + (o.portadaVertical || primera(o)), "", { clase: "paralaje", ancho: medio })}
                <span><span class="ancha">${t(o.nombre)}</span><span class="enlace">Ver proyecto</span></span>
              </a>`).join("")}
          </nav>
        </div>
        <dialog class="visor" aria-label="Fotos del proyecto">
          <img alt="">
          <p aria-live="polite"></p>
          <button class="visor-lado izq" type="button" aria-label="Foto anterior"></button>
          <button class="visor-lado der" type="button" aria-label="Foto siguiente"></button>
          <button class="visor-cerrar enlace" type="button">Cerrar</button>
        </dialog>`;
    }
  };

  paginas[pagina]();

  // ---------- motor de movimiento

  // Cada escena convierte la posición de un elemento en un avance de 0 a 1 y se lo pasa a su efecto.
  //   entra  0 al asomar por abajo, 1 cuando toca el borde de arriba
  //   cruza  0 al asomar por abajo, 1 al salir por arriba
  //   fija   avance dentro de una sección más alta que la pantalla
  //   final  1 al llegar al fondo de la página
  // El elemento que se mide nunca es el que se mueve: si lo fuera, se perseguiría a sí mismo.
  const regla = $(".regla");
  let alto = regla.offsetHeight;
  const avance = {
    entra: r => (alto - r.top) / alto,
    cruza: r => (alto - r.top) / (alto + r.height),
    fija: r => -r.top / Math.max(1, r.height - alto),
    final: r => 1 - (r.bottom - raiz.clientHeight) / Math.max(1, r.height)
  };
  const escenas = [];
  const escena = (medir, tipo, hacer) => { if (medir && !quieto) escenas.push({ medir, tipo, hacer, p: NaN }); };
  const enVariable = (nombre, el) => p => el.style.setProperty(nombre, p.toFixed(4));

  let andando = false, ultimo = 0, deGolpe = true;
  const paso = ahora => {
    const dt = Math.max(8, Math.min(50, ahora - ultimo));
    ultimo = ahora;
    const k = 1 - Math.exp(-dt / 85);
    const metas = escenas.map(e => limitar(avance[e.tipo](e.medir.getBoundingClientRect())));
    let sigue = false;
    escenas.forEach((e, i) => {
      const meta = metas[i];
      if (meta === e.p) return;
      let p = deGolpe || Number.isNaN(e.p) ? meta : e.p + (meta - e.p) * k;
      if (Math.abs(meta - p) < 0.0005) p = meta; else sigue = true;
      e.p = p;
      e.hacer(p);
    });
    deGolpe = false;
    andando = sigue;
    if (sigue) requestAnimationFrame(paso);
  };
  const avanzar = () => {
    if (andando) return;
    andando = true;
    ultimo = performance.now();
    requestAnimationFrame(paso);
  };
  const saltarA = y => { scrollTo({ top: y, behavior: "instant" }); deGolpe = true; avanzar(); };

  // ---------- comportamiento

  // Si falta una copia ligera se usa la foto; si falta la foto, se dice cuál
  $$("img").forEach(im => im.addEventListener("error", () => {
    if (im.srcset) { im.removeAttribute("srcset"); return; }
    if (!im.getAttribute("src")) return;
    const aviso = document.createElement("span");
    aviso.className = "falta";
    aviso.textContent = `Falta la foto ${im.getAttribute("src")}`;
    im.replaceWith(aviso);
  }));

  // Filas justificadas: cada foto toma el ancho que pide su proporción
  $$(".justa").filter(c => !c.style.getPropertyValue("--r")).forEach(caja => {
    const im = $("img", caja);
    const medir = () => im.naturalWidth && caja.style.setProperty("--r", im.naturalWidth / im.naturalHeight);
    im.complete ? medir() : im.addEventListener("load", medir);
  });

  // Deslizar con el dedo: hacia un lado o hacia el otro
  const deslizar = (el, hacer) => {
    let x = 0, y = 0;
    el.addEventListener("touchstart", e => { x = e.changedTouches[0].clientX; y = e.changedTouches[0].clientY; }, { passive: true });
    el.addEventListener("touchend", e => {
      const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) hacer(dx < 0 ? 1 : -1);
    }, { passive: true });
  };

  // Portada: láminas que se van fundiendo. Al bajar, la foto se encoge hasta quedar enmarcada
  const cab = $(".cabecera"), marca = $(".marca");
  const hero = $(".hero"), heroCaja = $(".hero-caja");
  let marco = 0;
  if (hero) {
    const laminas = $$(".hero-lamina", hero), marcas = $$(".hero-marcas button", hero), pausa = $(".hero-pausa", hero);
    let n = 0, reloj = null;
    const preparar = k => laminas[(k + laminas.length) % laminas.length].classList.add("lista");
    const ir = k => {
      n = (k + laminas.length) % laminas.length;
      preparar(n);
      void hero.offsetWidth;
      laminas.forEach((l, i) => { l.classList.toggle("activa", i === n); l.inert = i !== n; });
      marcas.forEach((m, i) => i === n ? m.setAttribute("aria-current", "true") : m.removeAttribute("aria-current"));
      preparar(n + 1);
    };
    const correr = si => {
      clearInterval(reloj);
      reloj = si ? setInterval(() => { if (!document.hidden && marco < 0.5) ir(n + 1); }, 6500) : null;
      hero.classList.toggle("en-pausa", !si);
      pausa.setAttribute("aria-label", si ? "Pausar" : "Reproducir");
    };
    const elegir = k => { ir(k); if (reloj) correr(true); };
    pausa.addEventListener("click", () => correr(!reloj));
    marcas.forEach((m, i) => m.addEventListener("click", () => elegir(i)));
    deslizar(hero, d => elegir(n + d));
    correr(!quieto);
    addEventListener("load", () => preparar(1), { once: true });

    escena(heroCaja, "fija", p => {
      marco = suave(tramo(p, 0.3, 1));
      hero.style.setProperty("--q", marco.toFixed(4));
      cab.style.setProperty("--m", (1 - suave(tramo(p, 0, 0.42))).toFixed(4));
      cabecera();
    });
  }

  // Cabecera: transparente sobre la foto, se esconde al bajar y vuelve al subir
  const conFoto = pagina !== "proyectos";
  let antes = scrollY;
  function cabecera() {
    const y = Math.max(0, scrollY);
    const enHero = heroCaja && !quieto;
    const tope = enHero ? heroCaja.offsetHeight - alto * 0.7 : conFoto ? innerHeight * 0.85 : 8;
    cab.classList.toggle("sobre-foto", conFoto && y < tope && !(enHero && marco * alto * 0.13 > 30));
    if (Math.abs(y - antes) > 6) {
      cab.classList.toggle("escondida", y > antes && y > (enHero ? tope : 120));
      antes = y;
    }
  }

  // La frase se enciende palabra por palabra
  escena($(".frase"), "fija", p => $(".frase").style.setProperty("--t", tramo(p, 0.02, 0.86).toFixed(4)));
  $$(".pg-texto").forEach(s => escena(s, "cruza", p => s.style.setProperty("--t", tramo(p, 0.2, 0.62).toFixed(4))));

  // Tarjetas: en computadora corren de lado mientras se baja; en el celular se deslizan con el dedo
  const tipos = $(".tipos");
  let medirTipos = () => {};
  if (tipos && tarjetas.length) {
    const fijaT = $(".tipos-fija"), pista = $(".tipos-pista"), cartas = $$(".tarjeta", pista), puntos = $$(".puntos button");
    const amplia = matchMedia("(min-width: 821px) and (hover: hover) and (pointer: fine)");
    const izquierda = el => el.offsetLeft - cartas[0].offsetLeft;
    const ultima = cartas.length - 1;
    let corre = false, recorrido = 0;
    const marcarPunto = k => puntos.forEach((p, i) => i === k ? p.setAttribute("aria-current", "true") : p.removeAttribute("aria-current"));
    const yDe = p => tipos.getBoundingClientRect().top + scrollY + p * recorrido;

    medirTipos = () => {
      corre = !quieto && amplia.matches;
      tipos.classList.toggle("corre", corre);
      // Se mide hasta la última tarjeta: Safari calcula más corto el ancho de la pista
      const fin = cartas[ultima].offsetLeft + cartas[ultima].offsetWidth + cartas[0].offsetLeft;
      recorrido = corre ? Math.max(0, fin - fijaT.clientWidth) : 0;
      tipos.style.height = corre ? `calc(100vh + ${recorrido}px)` : "";
      if (!corre) pista.style.transform = "";
    };
    escena(tipos, "fija", p => {
      if (!corre) return;
      pista.style.transform = `translate3d(${(-p * recorrido).toFixed(2)}px, 0, 0)`;
      pista.style.setProperty("--h", p.toFixed(4));
      marcarPunto(Math.round(p * ultima));
    });

    const marcar = () => {
      if (corre) return;
      const fin = pista.scrollLeft >= pista.scrollWidth - pista.clientWidth - 2;
      let cerca = fin && pista.scrollLeft > 0 ? ultima : 0;
      if (!fin) cartas.forEach((c, i) => { if (Math.abs(izquierda(c) - pista.scrollLeft) < Math.abs(izquierda(cartas[cerca]) - pista.scrollLeft)) cerca = i; });
      marcarPunto(cerca);
    };
    pista.addEventListener("scroll", marcar, { passive: true });
    marcar();
    puntos.forEach((p, i) => p.addEventListener("click", () => corre
      ? scrollTo({ top: yDe(i / ultima), behavior: "smooth" })
      : pista.scrollTo({ left: izquierda(cartas[i]), behavior: quieto ? "auto" : "smooth" })));

    // Con el teclado, la página acompaña a la tarjeta elegida
    pista.addEventListener("focusin", e => {
      const carta = e.target.closest(".tarjeta");
      if (corre && carta && carta.matches(":focus-visible")) scrollTo({ top: yDe(limitar(izquierda(carta) / recorrido)), behavior: "instant" });
    });
    // Arrastrar o mover los dos dedos de lado sobre el trackpad también las mueve
    fijaT.addEventListener("wheel", e => {
      if (!corre || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      scrollBy({ top: e.deltaX, behavior: "instant" });
    }, { passive: false });
    let desde = null, inicioX = 0, movido = false;
    pista.addEventListener("pointerdown", e => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      desde = e.clientX; inicioX = corre ? scrollY : pista.scrollLeft; movido = false;
    });
    addEventListener("pointermove", e => {
      if (desde === null) return;
      if (Math.abs(e.clientX - desde) > 5) { movido = true; pista.classList.add("arrastrando"); }
      if (!movido) return;
      if (corre) scrollTo({ top: inicioX - (e.clientX - desde) * 1.4, behavior: "instant" });
      else pista.scrollLeft = inicioX - (e.clientX - desde);
    });
    addEventListener("pointerup", () => {
      if (desde === null) return;
      desde = null;
      if (movido) setTimeout(() => pista.classList.remove("arrastrando"), 60);
    });
    pista.addEventListener("click", e => { if (movido) { e.preventDefault(); movido = false; } }, true);
    pista.addEventListener("dragstart", e => e.preventDefault());
  }

  // Pantallas completas: las fotos llegan a distinto ritmo y se juntan; la anterior se aleja
  const pantallas = $$(".pantalla");
  $$(".hito").forEach((h, i) => escena(h, "entra", p => {
    pantallas[i].style.setProperty("--e", p.toFixed(4));
    if (i) pantallas[i - 1].style.setProperty("--s", p.toFixed(4));
  }));

  // Dibujo contra foto
  $$(".comparador").forEach(c => {
    const rango = $("input", c), seccion = c.closest(".plano"), svg = $("svg", c);
    let inicio = null, tomado = false, manual = false;
    const poner = v => { const x = Math.max(0, Math.min(100, v)); c.style.setProperty("--x", x.toFixed(2) + "%"); rango.value = x; };
    const seguir = e => { const r = c.getBoundingClientRect(); manual = true; poner((e.clientX - r.left) / r.width * 100); };
    c.addEventListener("pointerdown", e => {
      inicio = [e.clientX, e.clientY];
      if (e.pointerType === "mouse" && e.button === 0) { tomado = true; c.setPointerCapture(e.pointerId); seguir(e); }
    });
    // Con el dedo se espera a saber si quiere mover la línea o seguir bajando
    c.addEventListener("pointermove", e => {
      if (!tomado && inicio && e.pointerType !== "mouse" && Math.abs(e.clientX - inicio[0]) > 8) { tomado = true; c.setPointerCapture(e.pointerId); }
      if (tomado) seguir(e);
    });
    ["pointerup", "pointercancel"].forEach(x => c.addEventListener(x, () => { tomado = false; inicio = null; }));
    rango.addEventListener("input", () => { manual = true; poner(Number(rango.value)); });
    poner(50);
    if (quieto) return;

    // Las líneas se trazan en orden; las texturas aparecen después
    const papel = svg && $("rect", svg)?.getAttribute("fill");
    if (papel) seccion.style.setProperty("--papel-dibujo", papel);
    const piezas = svg ? $$("path, ellipse, circle, line, polyline, polygon, rect", svg).filter(x => getComputedStyle(x).stroke !== "none") : [];
    if (piezas.length < 400) piezas.forEach((x, i) => {
      const relleno = x.getAttribute("fill");
      const sombra = x.hasAttribute("opacity") || (relleno && relleno !== "none" && relleno !== papel);
      x.style.setProperty("--d", (i / piezas.length * 0.66).toFixed(3));
      if (sombra) { x.style.setProperty("--o", x.getAttribute("opacity") || 1); x.classList.add("sombra"); }
      else { x.setAttribute("pathLength", 1); x.classList.add("trazo"); }
    });
    escena(seccion, "fija", p => {
      seccion.style.setProperty("--p", p.toFixed(4));
      seccion.style.setProperty("--t", tramo(p, 0.03, 0.48).toFixed(4));
      if (p < 0.5) manual = false;
      if (!manual) poner(100 - 100 * suave(tramo(p, 0.54, 0.88)));
    });
  });

  // De cerca: el título se queda atrás y cada foto pasa a su propio ritmo
  escena($(".detalles"), "fija", p => $(".detalles").style.setProperty("--t", p.toFixed(4)));
  $$(".detalle").forEach(d => escena(d, "cruza", enVariable("--p", d)));

  // Página de proyecto: la ficha sube como cortina y cada forma tiene su entrada
  escena($(".cuerpo"), "entra", p => $(".entrada").style.setProperty("--s", p.toFixed(4)));
  $$(".pg-completa, .pg-doble, .pg-centrada").forEach(s => escena(s, "entra", enVariable("--e", s)));
  $$(".pg-desfase").forEach(s => escena(s, "cruza", enVariable("--p", s)));

  // Profundidad: las fotos se mueven un poco más lento que la página
  $$(".paralaje").forEach(im => escena(im.parentElement, "cruza", p => im.style.setProperty("--y", p.toFixed(4))));

  // Pie: la marca sube letra por letra al llegar al fondo, y llena el ancho mida lo que mida el nombre
  const marcaPie = $(".pie-marca span");
  escena($(".pie-marca"), "final", p => marcaPie.style.setProperty("--p", p.toFixed(4)));

  const medirTodo = () => {
    alto = regla.offsetHeight;
    medirTipos();
    if (heroCaja && !quieto) {
      const margen = parseFloat(getComputedStyle(cab).paddingLeft);
      cab.style.setProperty("--K", ((raiz.clientWidth - 2 * margen) / marca.offsetWidth).toFixed(3));
      cab.style.setProperty("--Y", `${cab.offsetHeight * 0.72}px`);
    }
    deGolpe = true;
    avanzar();
  };
  document.fonts.ready.then(() => {
    marcaPie.style.fontSize = `${(11 * marcaPie.parentElement.clientWidth / marcaPie.offsetWidth).toFixed(2)}cqw`;
    medirTodo();
  });
  medirTodo();
  addEventListener("resize", medirTodo);
  addEventListener("scroll", () => { cabecera(); avanzar(); }, { passive: true });
  cabecera();

  // Lo que aparece una sola vez, al llegar a ello
  const porVer = $$(".aparece, .sube, .cortina, .renglon, .fila-fotos").filter(el => !el.closest(".hero-lamina"));
  if (quieto) porVer.forEach(el => el.classList.add("visto"));
  else {
    const asoma = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("visto"); asoma.unobserve(e.target); }
    }), { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    porVer.forEach(el => asoma.observe(el));
  }

  // Lista: la fila que pasa por el centro toma el color de su proyecto
  const centro = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("activa", e.isIntersecting)), { rootMargin: "-50% 0px -50% 0px" });
  if (!quieto) $$(".fila").forEach(f => centro.observe(f));

  // Menú del celular
  const boton = $(".menu-boton"), menu = $(".menu");
  const abrirMenu = si => {
    raiz.classList.toggle("con-menu", si);
    boton.setAttribute("aria-expanded", String(si));
    boton.setAttribute("aria-label", si ? "Cerrar menú" : "Abrir menú");
    menu.inert = !si;
  };
  boton.addEventListener("click", () => abrirMenu(menu.inert));
  addEventListener("keydown", e => { if (e.key === "Escape" && !menu.inert) { abrirMenu(false); boton.focus(); } });
  matchMedia("(min-width: 821px)").addEventListener("change", e => e.matches && abrirMenu(false));

  // ---------- telón: el paso de una página a otra, con el color del proyecto al que se va

  const telon = $(".telon"), letrero = $("span", telon);
  const vestir = ({ nombre = "", color = "", texto = "" } = {}) => {
    letrero.textContent = nombre;
    telon.style.setProperty("--tono", color || "var(--tinta)");
    telon.style.setProperty("--tono-texto", texto || "var(--papel)");
  };
  const curva = "cubic-bezier(.72, 0, .18, 1)";
  const cerrarTelon = () => {
    telon.classList.add("puesto");
    return telon.animate([{ transform: "translateY(100%)" }, { transform: "none" }], { duration: 520, easing: curva, fill: "forwards" }).finished;
  };
  const abrirTelon = () => {
    const a = telon.animate([{ transform: "none" }, { transform: "translateY(-100%)" }], { duration: 760, easing: curva, fill: "forwards" });
    return a.finished.then(() => { telon.getAnimations().forEach(x => x.cancel()); telon.classList.remove("puesto"); });
  };
  const guardar = v => { try { v ? sessionStorage.setItem("telon", JSON.stringify(v)) : sessionStorage.removeItem("telon"); } catch { /* sin memoria: se entra sin telón */ } };
  const recordar = () => { try { return JSON.parse(sessionStorage.getItem("telon")); } catch { return null; } };
  const destino = hash => hash === "#arriba" || !hash ? 0 : document.getElementById(hash.slice(1))?.getBoundingClientRect().top + scrollY;

  document.addEventListener("click", e => {
    const a = e.target.closest("a[href]");
    if (!a || a.target || a.matches(".saltar") || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const url = new URL(a.href);
    if (url.protocol !== location.protocol || url.host !== location.host) return;
    const aqui = url.pathname === location.pathname && url.search === location.search;
    if (quieto) {
      if (aqui) { e.preventDefault(); abrirMenu(false); saltarA(destino(url.hash)); }
      return;
    }
    e.preventDefault();
    const p = proyectos.find(x => url.pathname.endsWith("/proyecto.html") && x.id === url.searchParams.get("ver"));
    const traje = p ? { nombre: p.nombre, color: p.color, texto: p.colorTexto } : { nombre: aqui ? "" : estudio.nombre };
    vestir(traje);
    cerrarTelon().then(() => {
      if (!aqui) { guardar(traje); location.href = a.href; return; }
      abrirMenu(false);
      saltarA(destino(url.hash));
      cab.classList.add("escondida");
      abrirTelon();
    });
  });
  // Al volver con el botón "atrás", el navegador muestra la página como quedó: hay que quitar el telón
  addEventListener("pageshow", e => {
    if (!e.persisted) return;
    telon.getAnimations().forEach(x => x.cancel());
    telon.classList.remove("puesto");
  });

  if (abierto) visor();

  // Al llegar con #estudio o #contacto, la sección se crea después: hay que ir a ella
  if (pagina !== "proyectos" && location.hash) saltarA(destino(location.hash) || 0);

  const pase = quieto ? null : recordar();
  guardar(null);
  if (pase) {
    vestir(pase);
    telon.classList.add("puesto", "lleno");
    const primeraFoto = $("main img");
    const lista = primeraFoto ? primeraFoto.decode().catch(() => {}) : Promise.resolve();
    Promise.race([lista, new Promise(r => setTimeout(r, 900))]).then(() => {
      telon.classList.remove("lleno");
      raiz.classList.add("estreno");
      abrirTelon();
    });
  } else raiz.classList.add("estreno");

  // ---------- visor de fotos a pantalla completa

  function visor() {
    const caja = $(".visor"), grande = $("img", caja), cuenta = $("p", caja), fotos = $$("[data-ampliar]");
    let n = 0;
    const ruta = k => fotos[(k + fotos.length) % fotos.length].dataset.ampliar;
    const ver = k => {
      n = (k + fotos.length) % fotos.length;
      grande.src = ruta(n);
      grande.alt = $("img", fotos[n])?.alt || "";
      cuenta.textContent = `${n + 1} / ${fotos.length}`;
      [n - 1, n + 1].forEach(x => { new Image().src = ruta(x); });
    };
    // La foto crece desde su lugar en la página, y al cerrar regresa a él
    const viajar = (de, a, cambio) => {
      if (!document.startViewTransition || quieto) { cambio(); return; }
      de().style.viewTransitionName = "foto";
      const v = document.startViewTransition(async () => {
        de().style.viewTransitionName = "";
        cambio();
        a().style.viewTransitionName = "foto";
        await grande.decode().catch(() => {});
      });
      v.finished.finally(() => { a().style.viewTransitionName = ""; });
    };
    const cerrar = () => viajar(() => grande, () => fotos[n], () => {
      caja.close();
      const r = fotos[n].getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) { fotos[n].scrollIntoView({ block: "center", behavior: "instant" }); deGolpe = true; avanzar(); }
      fotos[n].focus({ preventScroll: true });
    });
    fotos.forEach((f, i) => f.addEventListener("click", () => viajar(() => f, () => grande, () => { ver(i); caja.showModal(); })));
    $(".izq", caja).addEventListener("click", () => ver(n - 1));
    $(".der", caja).addEventListener("click", () => ver(n + 1));
    $(".visor-cerrar", caja).addEventListener("click", cerrar);
    deslizar(caja, d => ver(n + d));
    caja.addEventListener("cancel", e => { e.preventDefault(); cerrar(); });
    caja.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") ver(n - 1);
      if (e.key === "ArrowRight") ver(n + 1);
    });
  }
})();
