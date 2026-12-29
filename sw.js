/* Service Worker v7.02 - CBVI Reportes
   v7.02: dibujos con más detalle y movimiento en toda la app.
   v7.01: dibujos de ayuda en Nuevo incidente, Nueva actividad, Asistencia y EDAN.
   v7.00: RUFE en blanco para imprimir y llenar a mano, con guía.
   v6.99: Siguiente avanza aunque falte algo (se exige al enviar); Guardar y salir queda abajo.
   v6.98: en Nuevo incidente se puede ir a cualquier paso y dejar para después; el borrador guarda aunque solo haya una firma.
   v6.97: al marcar la estrella al Comandante de Incidente aparece su espacio de firma; esa firma sale en el PDF oficial
   v6.96: al editar un reporte viejo, un nombre de la base mal escrito se debe corregir antes de guardar
   v6.93: una persona por casilla y solo nombres de la base; Panel con Nombres por corregir.
   v6.92: el buscador de personas solo ofrece gente de la base; Operatividad usa siempre el nombre de la base.
   v6.91: al tocar Ver, el reporte muestra los vehículos que salieron, quién iba en cada uno (⭐ a cargo) y quién llegó por su cuenta.
   v6.90: la pantalla de revisión se quitó; al tocar Ver se ve lo que le falta al reporte y las fotos a pantalla completa.
   v6.89: actividades con horas, revisión de reportes para la bonificación y mejor abrir sin señal.
   v6.88: reportes repetidos por hora y bomberos; RUFE por familia en el EDAN.
   v6.87: ventana de envío, daños por tarjetas, personal por su cuenta y repetidos por parejas.
   v6.84: posibles reportes repetidos marcados en la lista del administrador.
   v6.83: tipos por grupos, lugar en el mapa, cruce de nombres con la base y aviso de reporte repetido.
   v6.82: mapeo correcto al RUE (textos oficiales de QUEMA PROHIBIDA y OTRAS QUEMAS PROHIBIDAS).
   v6.81: reporte de incidente por pasos, con aviso de inconsistencias.
   v6.80: panel de administración en pestañas; unidades de área solo ha, m² y km².
   v6.79: la CSP vuelve a permitir los onclick; en v6.78 quedaron bloqueados todos los botones.
   v6.78: validación de MIME en subidas de fotos, CSP sin unsafe-inline y ADMIN_EMAILS fuera del front.
   v6.77: quemas como tipos propios, guía para clasificar fuego en vegetación y área en varias unidades.
   v6.76: con señal débil la app abre con lo guardado (espera la red 4 s una sola vez) y se
          actualiza por detrás.
   v6.75: aviso de horas en desorden en el reporte; fondo nuevo en el ingreso.
   v6.74: control de acceso reforzado; una cuenta sin acceso sale de inmediato.
   v6.73: control de acceso por aprobación.
   v6.72: fotos y firmas en el PDF de reportes descargados e Inicio reorganizado.
   v6.71: identidad propia de los impresos y verificación por QR.
   v6.70: fotos múltiples, sin Turno / Guardia e impresiones con el diseño de los certificados.
   v6.69: EDAN con fotos, jerarquía visual más clara y censo con las listas del -08 oficial.
   v6.68: EDAN — censo de familias (formato -08), impresión de 13 por hoja y CSV.
   v6.67: sección EDAN (evaluación de daños y necesidades), funciona sin señal.
   NETWORK-FIRST para los archivos del propio sitio: con internet SIEMPRE
   baja la última versión (se acabó el caché viejo pegado en el teléfono).
   El caché queda solo como respaldo cuando NO hay señal. */
const CACHE = 'bomberos-inirida-v7-02';
/* v6.76: tiempo de espera de la red antes de abrir con lo guardado. Sin este tope, con señal débil
   (no nula) el teléfono esperaba la red indefinidamente. Solo actúa si hay copia guardada: sin copia
   se sigue esperando la red, igual que antes. */
const ESPERA_RED_MS = 4000;
/* MODO SEÑAL DÉBIL: el navegador pide la app en oleadas (página → estilos y mapa → logos y app), y
   con un tope por petición los 4 s se SUMABAN (medido en Chromium: 16 s con la red a 15 s). Cuando una
   petición agota el tope, durante 30 s las siguientes salen de lo guardado SIN esperar (la red sigue
   por detrás y actualiza el caché). Al vencer la ventana se vuelve a red primero.
   La ventana NO se corta porque algo llegue rápido: con señal débil lo pequeño (el CSS) llega a tiempo
   y lo grande no; cortarla ahí hacía esperar otros 4 s por logos.js (medido: 8,2 s en vez de 4,1 s).
   Solo afecta archivos de la app: el backend y Google nunca pasan por aquí, los datos siempre son de la red. */
const VENTANA_LENTA_MS = 30000;
let lentaHasta = 0;
// v5.99: se agregan los archivos de Leaflet (ahora autoalojados). Antes venían
// de unpkg.com y NO se cacheaban: sin señal, la libreria del mapa no existia y
// la pantalla solo podia mostrar el aviso de "revisa tu conexion".
// v6.89: index.html pide app.js?v=X. Aquí se guardaba sin ese final y no se encontraba: después de instalar o actualizar,
// abrir sin señal mostraba la pantalla pero ningún botón respondía.
const FIN = '?v=' + CACHE.replace(/^.*-v/, '').replace('-', '.');
const ARCHIVOS = ['./', './index.html', './app.js' + FIN, './logos.js' + FIN, './manifest.json',
  './vendor/leaflet/leaflet.js', './vendor/leaflet/leaflet.css'];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(c => Promise.allSettled(ARCHIVOS.map(a => c.add(new Request(a, { cache: 'reload' }))))).catch(() => {})
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = req.url;
  if (url.includes('accounts.google.com') || url.includes('googleapis.com') ||
      url.includes('script.google.com') || url.includes('nominatim.openstreetmap.org') ||
      url.includes('googleusercontent.com')) {
    return;
  }
  let mismoOrigen = false;
  try { mismoOrigen = (new URL(url).origin === self.location.origin); } catch (_) {}
  if (req.method !== 'GET' || !mismoOrigen) return;
  // La red sigue siendo la fuente: aunque se abra con lo guardado, la descarga continúa por detrás
  // (waitUntil) y actualiza el caché, así que la versión nueva llega en la apertura siguiente.
  const red = fetch(req);
  e.waitUntil(red.then(r => {
    if (r && r.status === 200) {
      const clon = r.clone();
      return caches.open(CACHE).then(c => c.put(req, clon));
    }
  }).catch(() => {}));
  // sinRed: la red ya falló. Ahí sirve la copia aunque sea de otra versión; con la red apenas lenta, no se mezclan.
  const respaldo = (sinRed) => caches.match(req).then(resp => {
    if (resp) return resp;
    // Solo devolver index.html como respaldo en navegaciones (SPA).
    // Para un JS/CSS/imagen que falte en caché, devolver index.html rompería
    // la app (HTML servido como script). Mejor un error de red limpio.
    if (req.mode === 'navigate') return caches.match('./index.html');
    return sinRed ? caches.match(req, { ignoreSearch: true }) : null;
  });
  const inicio = Date.now();
  const espera = inicio < lentaHasta ? 0 : ESPERA_RED_MS;   // en modo señal débil, sin esperar
  e.respondWith(new Promise(resolve => {
    let listo = false;
    const dar = (r) => { if (!listo && r) { listo = true; resolve(r); } };
    const reloj = setTimeout(() => {
      if (espera) lentaHasta = Date.now() + VENTANA_LENTA_MS;
      respaldo().then(dar).catch(() => {});      // sin copia: se sigue esperando la red
    }, espera);
    red.then(r => { clearTimeout(reloj); dar(r); })
      .catch(() => {
        clearTimeout(reloj);
        respaldo(true).then(r => dar(r || Response.error())).catch(() => dar(Response.error()));
      });
  }));
});
