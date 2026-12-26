/* ============================================================
   APP DE REPORTE DE EMERGENCIAS - BOMBEROS INÍRIDA v4
   Login con Google, Sistema de administrador, Auto-completado GPS
   ============================================================ */

// ==================== CONFIGURACIÓN HARDCODED ====================
const GOOGLE_CLIENT_ID = '1091938050057-ccvp04hm6mg5m1aao1j3lv2cqn474vs5.apps.googleusercontent.com';
// v6.78: la lista de admins ya NO vive en el código (fuga de correos → phishing).
// esAdmin() usa esAdminSrv del servidor, cacheado en IndexedDB tras el login.
const ADMIN_EMAILS = [];
const ADMIN_EMAIL = 'admin@cbvi.app'; // placeholder, ya no se usa para auth
const ADMIN_PASSWORD = ''; // La contraseña NO está en el código — el admin la escribe al entrar al panel.
const TELEFONO_ESTACION = '314 531 1605';
const NOMBRE_ESTACION = 'CBVI';
const URL_BACKEND = 'https://script.google.com/macros/s/AKfycbzVI3oEk78vHY2kQ15oz-U1jpkR0-L56cxEwby8tMi2mVJi5A5D74XMi25WKdod6wn2QA/exec';

// ===== VERSIONADO DE LA APP =====
// Subir este número cada vez que se despliegue una versión nueva.
// Cuando un dispositivo detecta versión distinta a la guardada,
// muestra el banner verde por 10 min con la lista de cambios.
// Video-tutorial: enlace que Jeferson grabará. Hasta que exista, URL_TUTORIAL_VIDEO
// está vacía y el botón lo dice ("Video: próximamente"). Es un solo lugar que cambiar.
const URL_TUTORIAL_VIDEO = '';
const APP_VERSION = '6.94';
// Reportes creados desde aquí: firma quien llena el reporte. Los anteriores conservan «Comandante del incidente». Misma fecha en Codigo.gs.
const FIRMA_LLENA_DESDE = '2026-12-27T00:00:00-05:00';
const APP_VERSION_NOTAS = [
  'v6.94: Las horas van en formato militar en toda la app: 1700 son las 5 de la tarde. El reporte lo firma quien lo llena, y es obligatorio marcar con ⭐ a quien dirigió.',
  'v6.93: En cada casilla de personal va una sola persona y debe ser de la base: al escribir sale la lista, también sin señal. Si alguien falta, toque No está en la lista y ponga su cédula. Los administradores tienen en el Panel, pestaña Personal, la tarjeta Nombres por corregir para arreglar los nombres viejos de una vez.',
  'v6.92: Al buscar una persona ya solo salen los nombres de la base, y puede escribir nombre y apellido en cualquier orden. En Operatividad cada persona sale en una sola tarjeta, siempre con su nombre de la base, y el resumen por bombero de la hoja vuelve a actualizarse.',
  'v6.91: Al tocar 👁️ Ver, el reporte ahora muestra qué vehículos salieron, quién iba en cada uno y quién lo dirigió (⭐), y quiénes llegaron por su cuenta. Es la misma información que ya se anota al hacer el reporte; antes no se veía al revisarlo.',
  'v6.90: La pantalla "Revisión para la bonificación" se quitó. Al tocar 👁️ Ver, el reporte muestra arriba lo que le falta para quedar bien diligenciado (tipo, lugar, horas, bomberos, relato, fotos) y las fotos se ven grandes a pantalla completa dentro de la app.',
  'v6.89: Nueva actividad: botones para poner cuánto duró, aviso si las horas quedan muy altas, buscador en la lista y se pueden elegir varias personas de una vez. El comandante revisa los reportes para la bonificación en una sola lista, marcando con un toque cuál es válido. Asistencia de los domingos: ya nadie queda marcado por error y se corrige en la misma pantalla. EDAN: no pisa lo que registró otro teléfono, botón para enviar ahora, se salta entre pasos, buscador de familias, hectáreas con decimales y la fecha del evento aparte. Sin señal, la app abre con los botones funcionando.',
  'v6.88: EDAN: registro RUFE por familia, con los datos de la vivienda, cultivos y animales, y la hoja lista para imprimir. Reportes repetidos: ya no salen solo por estar cerca; se comparan la hora, las salidas y llegadas, y los bomberos que fueron. Copia de seguridad: dice si ya quedó programada.',
  'v6.87: Mapas con foto satelital reciente, nombres de vías y vista de sitios. Actividades: se guardan solas como borrador, muestran cuánto duran y avisan si algo falta o ya se registró. EDAN: marca el punto en el mapa y revisa que las cifras cuadren. Sanciones: muestra cuántas horas quedan antes de registrar.',
  'v6.86: Víctimas: el total ya no se escribe, se cuenta solo con las personas que agregue. Recursos: un solo botón; si elige Personal solo pide los nombres de quienes llegaron por su cuenta. Posibles repetidos: estar cerca ya no basta, pesan más la hora, el relato y la persona afectada, y al comparar se ven las fotos de los dos.',
  'v6.85: Al enviar, una ventana dice si el reporte sigue subiendo, si ya se recibió o si quedó guardado sin señal, para no hacerlo dos veces. Daños va en tarjetas: se abre solo lo que aplica. El personal que llegó por su cuenta ya no se pide como vehículo. Los posibles repetidos se comparan por parejas y se ve en qué coinciden.',
  'v6.84: Posibles reportes repetidos marcados en la lista del administrador, también los que ya estaban guardados. Un botón muestra solo esos, juntos para compararlos, y otro quita la marca cuando no son el mismo incidente.',
  'v6.83: Reporte más fácil de llenar. Los tipos de incidente van por grupos y cada uno dice cuándo marcarlo. El lugar se puede marcar moviendo un mapa. Si un nombre no está en la base, la app ofrece los parecidos. Víctimas: los números y la lista se cuadran solos y solo se pide lo que aplica. Si el incidente parece ya reportado, la app avisa antes de enviarlo.',
  'v6.82: Mapeo correcto al RUE. Los tipos Quema prohibida y Quema de basura o llantas ahora apuntan a los dos textos oficiales del catálogo de 48 eventos (sin esto, el RUE los rechazaría como evento inexistente). Nada cambia en los reportes ya guardados.',
  'v6.81: El reporte de incidente ahora se llena por pasos, un tema por pantalla. Usted responde qué hubo (víctimas, daños, apoyo) y solo ve lo que aplica. La app le avisa si algo falta o no concuerda y al final le muestra todo para revisar. Si prefiere el formulario de siempre, toque Ver todo el formulario. El barrio, vereda o comunidad ahora es obligatorio.',
  'v6.80: Panel de administración más despejado: tres pestañas (Reportes, Personal y Estación) y cada herramienta se abre al tocarla. El área de incendios de vegetación y quemas se anota solo en hectáreas, metros cuadrados o kilómetros cuadrados.',
  'v6.79: Corregido: los botones de la app vuelven a responder.',
  'v6.78: Refuerzo de seguridad interno (subidas de fotos y protección del navegador). No cambia nada visible.',
  'v6.77: Nuevos tipos: Quema prohibida, Quema controlada y Quema de basura o llantas. Al marcar un incendio de vegetación o una quema se abre una guía de 2 o 3 preguntas que le dice cuál marcar y cómo va en el RUE. El área afectada se puede anotar en fanegadas, cuadras, m² u otras unidades y la app la pasa sola a hectáreas.',
  'v6.76: Con señal débil la app abre más rápido con lo que ya tiene guardado y se actualiza sola por detrás. Si algo falla en su teléfono, la app ahora lo avisa sola al administrador para corregirlo.',
  'v6.75: El reporte avisa si las horas quedaron en desorden (por ejemplo, la salida antes de la llamada) y lo lleva a corregirlas. La pantalla de ingreso estrena fondo.',
  'v6.74: Control de acceso reforzado: una cuenta sin aprobar o bloqueada ya no puede entrar ni enviar, aunque tuviera la sesión abierta.',
  'v6.73: Más control de acceso: una cuenta nueva debe ser aprobada por un administrador antes de usar la app. Quienes ya la usan siguen entrando igual.',
  'v6.72: El PDF del reporte vuelve a traer fotos y firmas también en los reportes descargados al teléfono. Inicio más ordenado: menos ruido, los últimos incidentes y accesos más compactos.',
  'v6.71: Los reportes impresos estrenan identidad propia y traen código QR: al escanearlo cualquiera confirma que el documento es auténtico y vigente. Solo se imprime lo que tiene datos, en menos hojas.',
  'v6.70: Fotos del reporte: ahora puede elegir varias de una vez. Se quitó Turno / Guardia del formulario. Todas las impresiones estrenan el diseño de los certificados, sin el triángulo gigante ni la hoja en blanco, y ya salen las firmas guardadas.',
  'v6.69: EDAN más claro: fotos en evento, viviendas y vías; títulos que se distinguen de los campos; menos casillas que no aplican en Guainía, y el censo con las listas del formato oficial.',
  'v6.68: EDAN — nuevo censo de familias afectadas (formato -08): se imprime de 13 personas por hoja y se exporta a CSV. Por seguridad, el censo se borra del teléfono después de enviarlo.',
  'v6.67: Nuevo — sección EDAN: evaluación de daños y necesidades para el CMGRD, funciona sin señal e imprime el consolidado.',
  'v6.66: Nuevo historial individual imprimible de horas voluntarias desde Operatividad; las pagas se muestran aparte.',
  'v6.65: Asistencia de domingos permite agregar varios encargados y adjuntar hasta seis fotos, tanto al registrar como al editar.',
  'v6.64: Identidad renovada: icono y splash más limpios, con mayor aire y zona segura para recortes de Android.',
  'v6.63: Sesión de administrador más robusta: si al entrar no queda activa (señal intermitente u otro motivo), la app reintenta sola y, si aún falla, te muestra el motivo en pantalla en vez de fallar al Firmar sin avisar.',
  'v6.62: Operatividad incorpora barras proporcionales y anillos de participación sin ocultar ninguna cifra.',
  'v6.61: La app arranca más liviana: los escudos pesan 60 % menos, sin cambiar de imagen.',
  'v6.60: Nuevo diseño Campo: alto contraste para leer a pleno sol. Se elige en el menú del avatar o en Configuración → Tema.',
  'v6.59: Cada tipo de incidente estrena un pictograma del oficio en el mapa, la leyenda, el Inicio y el detalle. El texto siempre permanece visible.',
  'v6.58: El aviso de error al cargar la flota vuelve a verse en rojo; la lista sin vehículos conserva su mensaje en verde en ambos temas.',
  'v6.57: Nuevas ilustraciones del oficio en listas vacías: reportes, actividades, personal, vehículos y búsquedas. Los mensajes y las acciones siguen iguales; también funcionan sin señal.',
  'v6.56: Refuerzo interno de la sincronización de personal por incidente (auto-repara registros a medias). Nada cambia para ti.',
  'v6.55: Refuerzo de seguridad interno tras la auditoría. No cambia cómo trabajas ni tus datos.',
  'v6.54: Ajuste del color de la barra del sistema al arrancar: ahora coincide con el azul marino de la aplicación y el fondo de inicio. No cambia funciones ni datos.',
  'v6.53: Nuevo icono oficial de la aplicación y arranque con identidad CBVI. El escudo se mantiene legible en las distintas formas de icono de Android y el inicio usa un fondo azul noche sin destello blanco. No cambia funciones ni datos.',
  'v6.52: ◇ La interfaz estrena un sistema propio de iconos SVG: más nítido, consistente y legible en distintos teléfonos, sin descargar recursos externos.',
  'v6.51: Los botones de las ventanas de confirmación tienen un área táctil mínima de 44 px para facilitar su uso en el teléfono.',
  'v6.50: Si falta un dato obligatorio en una sección cerrada del formulario, la app la abre y muestra el campo que debe completar. Sus datos y las demás funciones no cambian.',
  'v6.49: La última tanda visual convierte acceso, ayuda, configuración y administración en un puesto de mando más claro. Los vacíos, errores, cargas y ventanas tienen señales operativas consistentes; los cuatro accesos de ayuda ahora funcionan correctamente con teclado. No cambia datos, permisos ni servidor.',
  'v6.48: Mesa de operaciones más clara. Actividades y asistencias se leen como una bitácora; los detalles parecen expedientes; la asistencia resalta la fila en uso; Operatividad organiza mejor filtros, cifras y rankings; y el mapa reúne sus controles en un panel más limpio. También se ampliaron a 44 px los botones pequeños de firma. No cambia datos ni permisos.',
  'v6.47: Reportar un incidente ahora es más fácil de recorrer: las 13 secciones están agrupadas en tres fases (aviso, respuesta y cierre), la sección abierta se distingue mejor y las filas, fotos, firmas y botones son más cómodos en el celular. No cambia tus datos ni la forma de guardarlos.',
  'v6.46: Formulario más simple: en Recursos ya no se piden "Cantidad" ni "Placa" — la placa y la clase del vehículo salen del catálogo de la estación y van al PDF solas. Se aclaró quién es el afectado que firma y quiénes son las víctimas. Tus reportes anteriores no cambian.',
  'v6.45: Diseño operativo en toda la app: formularios, asistencia, administración, consultas, ayuda y ventanas más legibles; controles cómodos y una sirena visible al navegar. Conserva tus datos y la forma de trabajar.',
  'v6.44: Blindaje de seguridad. El prefijo del consecutivo (Configuración) ahora solo acepta letras y números, y todos los números de reporte se muestran de forma segura en la app y en el PDF. No cambia cómo trabajas ni tus datos.',
  'v6.43: Inicio operativo renovado. Nuevo incidente destaca como acción principal. Registrar actividades, asistencia y consultar están ahora antes del historial, con textos más legibles y los colores del CBVI. Se conservan las funciones, los permisos y tus datos.',
  'v6.42: Reporte de incidente + Nueva Actividad mejorados. En el REPORTE ahora se registra la HORA DE SALIDA de la estación (además de llamada, llegada y cierre). En NUEVA ACTIVIDAD: ahora son 6 fotos (antes 3); se agregó el tipo "Pernotar" (servicio nocturno — las horas cuentan aunque el turno cruce la medianoche); podés indicar si la actividad fue VOLUNTARIA o PAGA (contratada); y una misma actividad puede registrar VARIAS ATENCIONES (p. ej. varios primeros auxilios en unos Juegos), cada una con sus datos y hasta 3 fotos propias. Todo sale en el detalle y el PDF. Nada de lo anterior se pierde.',
  'v6.41: Cargas con carácter. Los "girando…" genéricos se reemplazaron por animaciones del oficio, repartidas por toda la app: una SIRENA que parpadea, un DESPACHO de puntos que rebotan, y una barra de SINCRONIZANDO. Se ven al enviar un reporte, guardar asistencia, abrir un reporte, cargar el personal, verificar el PIN, etc. — cada acción muestra una distinta. Los skeletons (barras que brillan) siguen para las listas. Solo cambia el aspecto.',
  'v6.40: Diseño "Minimalista" a tono. El otro diseño (el que se elige en el menú → Tema) ahora usa el AZUL MARINO de tus escudos en vez del azul genérico que traía, para que combine con la imagen nueva. Solo cambia el aspecto de ese tema; si usás el diseño Original, nada cambia.',
  'v6.39: Cierre de las animaciones. Los pines del Mapa de Emergencias ahora CAEN al aparecer, y las cifras de la pantalla de Operatividad (unidades, emergencias, domingos, asistencias) SUBEN desde 0 al abrir. Además, se corrigió el último morado fuera de marca (la tarjeta "Asistencias totales" quedó en azul). Todo respeta el modo "reducir movimiento".',
  'v6.38: Animaciones que SE NOTAN. Ahora CADA botón, al tocarlo, hace una onda (ripple) que confirma el toque. Los números del Inicio (total, pendientes, enviados) SUBEN desde 0 al abrir. Y al enviar un reporte con un campo obligatorio vacío, ese campo se MARCA EN ROJO, se SACUDE, y la app te LLEVA directo a él (antes había que buscarlo en un formulario largo). Todo respeta el modo "reducir movimiento".',
  'v6.37: NUEVA IMAGEN. La app se rediseñó con los colores de tus DOS escudos: el azul marino del escudo Nacional como base (el header ahora es azul), el rojo bombero de tu escudo de Inírida como color de acción (más brillante, más parecido a tu escudo real que el rojo vino anterior) y el oro de seguridad como acento. Además, la pantalla de Operatividad ya NO sale morada (estaba fuera de tu marca, hasta en los PDF impresos): ahora va en tu rojo. Solo cambia el aspecto: la lógica y tus datos NO cambian.',
  'v6.36: Movimiento en el Panel de Administrador y más. Antes el Panel entraba sin animación; ahora las listas de reportes, de personal pendiente, de Operatividad y de Deudores entran escalonadas (una tarjeta tras otra) al abrirlas. Además, en Ver Deudores, la flechita ▼ de cada persona gira y el detalle de sus domingos se despliega con un suavizado. Todo liviano y respeta el modo "reducir movimiento".',
  'v6.35: Más movimiento (Fase 2). Ahora TODAS las ventanas emergentes se cierran con una animación suave (antes algunas desaparecían de golpe), el PIN muestra una rueda girando mientras verifica y SACUDE si te equivocás, el aviso verde de nueva versión baja y sube suave, y en el reporte la foto recién tomada y cada vehículo/víctima que agregás entran con una pequeña animación. Todo liviano y respeta el modo "reducir movimiento". No cambia datos ni cómo funciona.',
  'v6.34: La app se siente más viva. Se agregó movimiento en las piezas que se usan en todos lados: las ventanas de confirmación y el menú ahora también se cierran con una animación suave (antes desaparecían de golpe), los avisos suben al aparecer, las listas de reportes y actividades entran escalonadas, los botones "ocupados" se atenúan suave, y los campos muestran mejor cuál está activo. Todo liviano para que no trabe, y respeta el modo "reducir movimiento" del celular. No cambia ningún dato ni cómo funciona: solo cómo se ve.',
  'v6.33: Menos riesgo de perder trabajo. (1) Al salir de Asistencia o de una Actividad sin haber guardado, ahora la app avisa antes de descartar lo que marcaste (antes se perdía de un toque). (2) El reporte que estás llenando se autoguarda solo: si el celular cierra la app de golpe, no pierdes lo dictado. (3) Los reportes que quedaron "pendientes" por falta de señal ahora se envían solos al reabrir la app con internet, sin tener que forzarlos a mano. Además, un ajuste interno de seguridad al mostrar las fotos y firmas.',
  'v6.32: Al entrar al Panel de Administrador, el PIN ahora pregunta "¿qué administrador entra?" en vez de "¿quién está de guardia?" — esa pregunta se queda donde sí aplica (sanciones, asistencia, etc.), porque a Panel Admin solo entran administradores. Además, si "🚒 Vehículos del cuerpo" no logra cargar (sin señal, servidor ocupado), ahora avisa "no se pudo cargar" en vez de decir "todavía no hay vehículos" como si se hubieran borrado.',
  'v6.31: Tour interactivo + 👥 Unidades vinculadas. El recorrido de ayuda ya no es una tarjeta de texto: ahora se mueve de verdad por la app y señala cada botón real, con uno para unidades y otro, más completo, para administradores (escudo, PIN, relevo, nómina, flota, Asistencia, Deudores, Operatividad, Mapa). Además, en el Panel de Administrador → "Unidades vinculadas" (solo el administrador principal), vea todo correo que ya usa la app y bloquéele el acceso a quien haga falta — sin borrar sus datos, y siempre reversible.',
  'v6.30: Rediseño visual "Acta Oficial" (el mismo de la app de Cruz de Malta). Tipografía de imprenta (Oswald + Barlow), el rojo institucional del CBVI usado con disciplina y un dorado de seguridad como acento. La app se ve como un instrumento oficial de bomberos. Cambia solo el aspecto: la lógica, la estructura y tus datos NO cambian. Los emojis siguen a color.',
  'v6.29: Arreglado "Registrar horas cumplidas" en Ver Deudores. Daba el error "_pwd is not defined" y no descontaba la sanción; ahora funciona con tu usuario y PIN, como el resto. (No afectaba a ninguna otra acción.)',
  'v6.28: Los pines del mapa ahora se AGRUPAN cuando están amontonados: en vez de muchos marcadores encimados, ves un círculo con el número, y al acercar el zoom se abren. La estación (🚒) y el mapa de calor no se agrupan.',
  'v6.27: Mapa de calor. En ⚙️ Herramientas → ✨ Vistas, el botón "Mapa de calor" pinta en rojo las zonas donde más se repiten los incidentes. Respeta el filtro que tengas puesto (tipo y fecha).',
  'v6.26: Estación en el mapa. En ⚙️ Herramientas → "Fijar estación (mi ubicación)" guardás dónde queda la estación (parado ahí, una sola vez). Después el mapa muestra un 🚒 y, en cada reporte, a cuántos km está de la estación.',
  'v6.25: Mapa más ordenado: los controles ahora se despliegan en dos menús — "⚙️ Herramientas" (fechas y acciones) y "🏷️ Tipos" (la leyenda) — para no saturar la pantalla. Además, filtros rápidos de fecha: Últimos 30 días, Este mes, Este año.',
  'v6.24: Ajustes al mapa: la capa 🛰️ Satélite ahora deja acercar más (antes salía "sin datos" al hacer zoom, porque el satélite de Inírida llega hasta cierto nivel), y el botón 📍 Mi ubicación dibuja un círculo con la precisión — en el celular con GPS es exacta; en el computador es aproximada (no tiene GPS).',
  'v6.23: Mapa de Incidentes mejorado. Botones "✓ Todos" y "✕ Ninguno", y un "solo" en cada tipo para ver únicamente ese de un toque (antes había que apagar los demás uno por uno). Nueva capa 🛰️ Satélite (además de calles) y botón 📍 Mi ubicación.',
  'v6.22: Importar personal, más robusto: reconoce cuando el nombre y el apellido vienen en columnas separadas (los une en el nombre completo) y detecta la cédula aunque el título diga "Cédula (CC)", "Documento" u otras variantes. Antes esas columnas se perdían.',
  'v6.21: Nuevo tipo "Incendio en red eléctrica" (transformadores, loncheras, cables y redes del servicio público; en el RUE es FALLA ELÉCTRICA). El término "Incendio de interfaz" vuelve a su significado real: fuego donde el monte se junta con el pueblo.',
  'v6.20: La Vista RUE ahora muestra los recursos desplegados con su CLASE. Al ver un reporte y tocar "Ver para RUE", un tercer bloque cruza los vehículos que atendieron con la flota del cuerpo y muestra la clase de cada uno (lo que el RUE pide para categorizar). Si un vehículo no está registrado con clase, lo avisa.',
  'v6.19: Vehículos editables. En el Panel de Administrador ahora puede registrar cada vehículo con su indicativo (Móvil 1, M-3…) y su clase (lo que entiende el RUE), sin tocar código. La lista arranca con la flota de siempre; edítela cuando quiera. El indicativo es lo que aparece al reportar. Si un vehículo no carga por falta de señal, el formulario sigue mostrando la lista de siempre.',
  'v6.18: Vocabulario alineado con el Sistema Comando de Incidentes (SCI, Res. 358/2014): el botón principal ahora dice "NUEVO INCIDENTE", y la app habla de "incidente" en vez de "emergencia" en las pantallas principales. El nombre de la app (CBVI Reportes) y las citas legales no cambian.',
  'v6.17: Vista "Ver para RUE". Al ver un reporte en el Panel de Administrador, un botón ordena sus datos en el MISMO orden del formulario oficial del RUE, con un botón Copiar por campo. Avisa qué datos exige el RUE y cuáles conviene verificar. No envía nada solo: el RUE se sigue llenando a mano en su plataforma.',
  'v6.16: Importar personal desde Excel. En el Panel de Administrador puede pegar las filas de su Excel (con la fila de títulos) y la app reconoce las columnas por el nombre y agrega solo a quien falte, sin borrar ni pisar a nadie. Muestra un resumen antes de confirmar.',
  'v6.15: Recorrido de bienvenida. La primera vez que entra al inicio, la app ofrece un tour rápido de 6 pasos (se puede omitir). Después queda disponible en ℹ️ Acerca de, junto a un botón para el video con el paso a paso (estará pronto).',
  'v6.14: Nueva pantalla "Acerca de" (tarjeta en el Inicio, junto a Manual y Bases legales): muestra la versión de la app, el logo del cuerpo, la autoría y los derechos de autor.',
  'v6.13: Ya puede subir el escudo del cuerpo desde el Panel de Administrador. Reemplaza el logo en el encabezado, la pantalla de inicio y los informes en PDF. Si lo quita, vuelve el escudo por defecto de la estación. La imagen se reduce sola antes de guardarse.',
  'v6.12: Arreglada la impresión desde el navegador. En la app del celular funcionaba, pero al imprimir desde un navegador se abría una pestaña EN BLANCO: ya genera el informe correctamente. Además, el pie de los informes ya no muestra el correo ni el teléfono de contacto del autor.',
  'v6.11: IMPORTANTE — Corregir una emergencia ya se guarda de verdad. Hasta ahora, cuando el autor editaba su propio reporte dentro de las 24 horas, el cambio se veía en el celular pero NO llegaba a la base de datos: la app decía que había guardado y no era cierto. Si alguna vez corregiste un reporte y después seguía apareciendo el dato viejo, era por esto. Ya quedó arreglado. Las fotos y las firmas nunca se tocan al editar.',
  'v6.11: El campo "Otra clasificación" tampoco se guardaba al editar un reporte como administrador. Se descartaba en silencio por un error interno de nombres. Ya se guarda.',
  'v6.11: Las animaciones del Panel de Administrador ya funcionan. Al cambiar entre la lista de reportes, ver un reporte y editarlo, las secciones ahora aparecen con una transición en vez de saltar de golpe. Los cuadros de contraseña, PIN y confirmación también entran suavemente. Si tienes activado "reducir animaciones" en tu teléfono, la app lo respeta y no muestra ninguna.',
  'v6.10: Los vehículos ya no se eligen por "Máquina extintora 1", "Máquina extintora 2"... ahora aparecen con su nombre real de estación: Móvil 1, Móvil 2, Móvil 3, Móvil 5, Móvil 6, Móvil 8, Motocarguero y Lancha/Voladora, cada uno con su tipo. Se usa igual al registrar una actividad, al editarla y al reportar una emergencia — es la misma lista en los tres lugares. Los reportes viejos no cambian: se siguen viendo con el nombre que tenían.',
  'v6.09: Para anotar o corregir la asistencia de un domingo, y para descontar horas de sanción, ya NO se pide la contraseña de administrador: basta tu usuario y tu PIN. La guardia puede hacer su trabajo sin depender de la comandancia, y de paso queda registrado QUIÉN lo hizo (la contraseña es una sola para todos y no decía nada de eso). Borrar un domingo o una actividad sí sigue pidiendo contraseña.',
  'v6.09: Si escribes mal la contraseña de administrador, ahora te lo dice de una vez: el cuadro se sacude, marca el error en rojo y te deja intentar de nuevo ahí mismo. Antes seguía de largo sin avisar y el error aparecía mucho después, con un mensaje que no explicaba nada — y peor, la contraseña equivocada quedaba guardada y todo lo demás fallaba hasta cerrar la app.',
  'v6.09: Tu firma ahora se cierra sola: al cerrar la aplicación y a los 30 minutos sin usarla. Si dejas el celular en la mesa, nadie puede seguir haciendo cambios a tu nombre. Mientras estés trabajando no se vence, porque cada acción reinicia el tiempo.',
  'v6.09: La ventana de editar una actividad quedó igual de completa que la de crearla: el tipo de vehículo se elige de la lista (antes se escribía a mano) y el maquinista tiene autocompletado.',
  'v6.09: Los vehículos de una ACTIVIDAD ya se guardan. Hasta ahora esa parte del formulario estaba desconectada por dentro: se podía escribir el vehículo y el maquinista, pero al registrar la actividad NO se guardaba nada y no había ningún aviso. Si revisas actividades viejas y no aparecen vehículos, es por esto — el dato no llegó a la base. De aquí en adelante sí queda, con su maquinista y su cédula.',
  'v6.09: El campo "Maquinista / Responsable" de las actividades ya autocompleta. Escribe la inicial y elige de la lista, igual que en Encargado y Comandante de guardia. Antes no salía nada por más que escribieras.',
  'v6.09: El botón "Agregar vehículo" de las actividades ahora sí muestra el vehículo en pantalla, se puede quitar con la ✕, y no deja agregar dos veces la misma unidad.',
  'v6.08: Al tocar "volver" ahora se ve una transición: un oscurecido suave que cruza la pantalla y se va. Antes la pantalla anterior desaparecía de golpe, sin ningún aviso de que estabas saliendo. Si tienes activado "reducir animaciones" en tu teléfono, la app lo respeta y no la muestra.',
  'v6.07: La lista de PIN de las unidades ya no es un rollo interminable. Ahora tiene BUSCADOR (por nombre o cédula), las unidades que todavía NO tienen PIN salen de primeras, y la lista tiene su propio desplazamiento: ya no empuja el resto del Panel hacia abajo. Arriba se ve cuántas faltan.',
  'v6.07: Los botones "Ver / asignar" y "Ver / cambiar" del Panel ahora se llaman "Actualizar" y muestran la rueda de carga mientras trabajan. Antes no daban ninguna señal al tocarlos —la lista ya venía cargada— y parecía que estaban dañados.',
  'v6.07: El aviso de "Abriendo.../Cerrando..." al cambiar de pantalla ahora dura lo suficiente para alcanzar a leerlo, y la aparición de cada pantalla es un poco más notoria. Estaba tan rápido que pasaba desapercibido.',
  'v6.06: ARREGLADO: el personal administrativo (Secretaría) no podía firmar. Al escribir su nombre en "¿Quién está de guardia?" el buscador no lo encontraba —solo buscaba entre las unidades bomberiles— así que no podía tocarse a sí misma y quedaba trabada sin poder hacer nada, aunque ya tuviera su PIN. Ahora sí aparece.',
  'v6.06: Si escribes un nombre y no aparece nadie, ahora la app te lo DICE en vez de quedarse muda. Antes no se sabía si el nombre estaba mal escrito o si la app se había colgado.',
  'v6.05: ARREGLADO lo importante: agregar o quitar un administrador ya surte efecto de verdad. Antes la app escribía el cambio en la base de datos pero seguía preguntándole a una lista fija escrita dentro del programa, así que a la persona agregada nunca se le habilitaba nada. Ahora quien manda es la lista del Panel. La persona lo ve la próxima vez que abra la app con señal.',
  'v6.05: La caja de Administradores y la de PIN de las unidades ahora se llenan solas al abrir el Panel. Antes salían vacías y había que adivinar que tocaba presionar "Ver / cambiar": parecía un adorno.',
  'v6.05: Las siluetas animadas de carga ahora sí se ven en TODAS las listas, incluido el Panel de Administrador. Estaban puestas desde la v5.89 pero la app las borraba de inmediato y las cambiaba por un "Cargando..." quieto, así que casi nunca alcanzaban a verse.',
  'v6.04: Corregido: al agregar un operador administrativo o un administrador, la app pedía los datos en un cuadro de CONTRASEÑA — el nombre salía con puntitos y el botón decía \"Entrar\". Ahora cada dato se pide con su propio cuadro: el nombre se lee mientras lo escribes, la cédula abre el teclado numérico y el botón dice lo que realmente hace.',
  'v6.04: Al asignar un PIN ahora se ve mientras lo escribes (antes salía oculto), porque eres tú quien se lo tiene que dictar a esa unidad.',

  'v6.03: El PIN pasa a ser OBLIGATORIO para todo lo de administrador. Sin firmar no se puede descontar sanciones, ni registrar o editar asistencias, ni borrar nada. Reportar emergencias NO cambió: eso sigue funcionando sin PIN, como siempre.',
  'v6.03: Si una unidad de guardia todavía no tiene PIN y el administrador principal no está disponible, existe una llave de comandancia para desbloquear en el momento. Cada uso queda registrado como excepción.',
  'v6.03: El administrador principal ahora puede agregar y quitar administradores desde el Panel, sin depender de nadie. Su propio correo no se puede quitar, para que nunca quede la app sin administrador.',
  'v6.03: Se puede dar acceso a personal administrativo que no es bombero (Secretaría, por ejemplo): firma y queda auditado igual, pero NO entra a la base de personal, así que no aparece en el llamado a lista de los domingos ni suma horas en Operatividad.',
  'v6.03: El resumen de sanciones ahora también le llega al Sargento Eliodoro López Martínez.',

  'v6.02: La firma de guardia ahora pide PIN. Antes bastaba escribir un nombre, así que cualquiera podía firmar con el nombre de otro compañero — y el registro habría culpado a quien no fue. Ahora cada unidad tiene su PIN de 4 dígitos y el sistema comprueba que coincida con la cédula: nadie puede registrar acciones a nombre ajeno.',
  'v6.02: Botón "Cambiar (relevo)" arriba del Panel de Administrador, para que el turno que entra firme sin tener que cerrar la app. Arriba se ve siempre quién está operando.',
  'v6.02: El administrador asigna y cambia los PIN desde el Panel. Se guardan cifrados: ni abriendo la hoja de cálculo se pueden ver, solo reemplazar. Si alguien olvida el suyo, el administrador le pone uno nuevo.',
  'v6.01: El celular de la guardia lo usan distintas unidades, así que al entrar al Panel de Administrador la app ahora pregunta QUIÉN está operando. Ese nombre queda registrado junto a lo que se haga (descontar sanciones, registrar o editar asistencias). Se pregunta una sola vez por sesión.',
  'v6.01: Borrar la asistencia de un domingo COMPLETO ahora pide la contraseña de comandancia, porque eso borra el registro de todas las unidades de ese día y recalcula las sanciones. Para corregir un domingo sin borrarlo sigue estando Editar (✏️), que no cambió y no pide nada nuevo.',
  'v6.01: Si se corta el internet justo al aprobar o descartar a alguien de la lista de "esperando alta", la app ya no muestra un error falso: revisa cómo quedó de verdad y te lo dice.',
  'v6.01: En la lista de "esperando alta" hay un botón nuevo para ver la actividad donde apareció esa persona, y así corregirla si el nombre quedó mal escrito.',
  'v6.00: Nuevo en el Panel de Administrador: si alguien registra una actividad con un compañero que todavía no está en la base de personal, esa persona YA NO SE PIERDE. Queda en una lista de "esperando alta" arriba del Panel, y el administrador la aprueba (o la descarta) con un toque. Antes no entraba a la base y después no aparecía en el autocompletado ni la reconocía el aviso de "nombre desconocido".',
  'v6.00: Las cédulas escritas con puntos o espacios ya no crean personas repetidas en la base de personal: "1.234.567" y "1234567" ahora se reconocen como la misma persona al registrarla, tanto desde Actividades como desde Asistencia.',
  'v6.00: Arreglo interno: dos administradores trabajando al mismo tiempo ya no pueden duplicar por accidente la misma persona en la base.',
  'v6.00: Al editar un domingo ya guardado (botón ✏️) ahora se puede AGREGAR a alguien que quedó fuera de la lista: buscas el nombre, entra como "Presente" y le cambias el estado si hace falta. Antes tocaba borrar el domingo entero y volver a registrarlo persona por persona.',
  'v6.00: Corregido un problema serio: si abrías un domingo YA guardado desde la pantalla de Asistencia y volvías a guardar, se BORRABAN el tipo de reunión, el tema, el lugar, el encargado y el comandante de guardia. Ahora esos datos se cargan solos y se conservan.',
  'v5.99: El mapa ahora carga desde la propia app y no desde un servidor de terceros. Es más seguro y arranca más rápido; el mapa ya no depende de que ese servidor externo esté disponible.',
  'v5.99: Refuerzo de seguridad: se quitó el permiso que la app le daba a ese servidor externo para ejecutar código.',
  'v5.98: La lista de nombres que sale al escribir (en reportes, actividades y asistencia) ahora se toma DIRECTO de la hoja del personal. Antes venía de una lista fija dentro de la app: por eso seguían apareciendo compañeros que ya no están y NO aparecían los que se agregaron después. Ahora se actualiza sola.',
  'v5.98: El aviso de "nombre desconocido" al enviar un reporte ya no se equivoca: dejó de alertar con personal que sí está en la hoja, y dejó de dejar pasar en silencio a quien ya no está.',
  'v5.98: Sigue funcionando sin señal: la lista queda guardada en el teléfono y se usa igual cuando no hay internet.',
  'v5.97: Ajustes internos de seguridad y de configuración del sitio. No cambia nada de lo que ves, ni cómo inicias sesión, ni cómo se usa la app.',
  'v5.96: La leyenda del Mapa de Emergencias ahora muestra TODAS las clasificaciones con su emoji, aunque vayan en cero — antes solo salían los tipos que ya tenían reportes.',
  'v5.96: Corregido: los reportes con VARIAS clasificaciones marcadas salían como "Sin clasificar" en el mapa (solo cruzaba bien cuando era una sola). Ahora se leen todas y el pin toma su color/emoji correcto. Al editar un reporte, las casillas de clasificación ya aparecen marcadas como corresponde.',
  'v5.96: En Operatividad, las cédulas escritas con puntos o espacios ya no crean tarjetas duplicadas de la misma persona. La tarjeta grande ahora dice "Unidades con registros" y muestra aparte cuántas unidades tiene la base activa; los registros con el nombre escrito distinto salen marcados en ámbar para poder corregirlos.',
  'v5.96: Corregido: algunos reportes viejos no mostraban sus fotos (el enlace quedó guardado en un formato antiguo). Ahora se leen también esos formatos. Y si al ENVIAR un reporte alguna foto no se puede subir, la app lo avisa de inmediato en vez de callar.',
  'v5.95: Corregido en Operatividad: al tocar "Ver emerg. / Ver activ. / Ver dom." de una unidad, el detalle ahora muestra TODO lo que suma el total, aunque el nombre esté escrito distinto en registros viejos (ahora se cruza también por cédula). Antes el total podía decir 6.3h y el detalle mostrar menos.',
  'v5.95: Al EDITAR la asistencia de un domingo, los campos 👤 Encargado y 🛡️ Guardia ahora AUTOCOMPLETAN buscando en el personal (escribe las iniciales y toca el nombre), igual que al registrar.',
  'v5.95: Al agregar personal a la asistencia ya no se cuela una persona repetida por tener la cédula escrita con puntos o espacios (ej: 1.234.567 y 1234567 ya se reconocen como la misma).',
  'v5.95: En las bonificaciones, los nombres con tilde o Ñ ya no se duplican ("JOSÉ" y "JOSE" son la misma persona) y el botón de quitar elimina bien ambas formas.',
  'v5.95: Refuerzos internos de seguridad y estabilidad en varias pantallas y en el servidor.',
  'v5.94: Nuevos tipos de emergencia en la Clasificación: Incendio de interfaz, Búsqueda y rescate, Traslado, Atención de árbol caído y Atención de abejas / avispas. Si marcas "Búsqueda y rescate", escribe en "Otra" la modalidad exacta (extraviado, acuática, colapso, etc.). En el Mapa de Emergencias cada uno tiene su propio pin (las abejas van con 🐝).',
  'v5.94: Ahora cada unidad ve en su Inicio ÚNICAMENTE su propia sanción pendiente (antes solo el admin veía la lista). Toca el aviso para ver de qué domingos viene tu deuda. Nadie ve la de los demás.',
  'v5.94: Corregido: al abrir "Ver reporte completo" desde el Mapa a veces salía el reporte vacío o pedía la contraseña sin cargar. Ahora la sesión se valida mejor, y si la descarga falla se muestra un aviso con botón de reintentar en vez de un reporte en blanco. Al reentrar al Panel ya no queda abierto el reporte anterior.',
  'v5.93: Corregido (sanciones): al descontar horas cumplidas, ahora el pago SIEMPRE se cruza con la deuda aunque la cédula esté escrita distinto (con puntos, espacios o como número) en la asistencia y en el registro. Antes, en esos casos, salía "✅ registrado" pero la deuda no bajaba. Ya no hay que corregir la cédula a mano.',
  'v5.92: NUEVO: al escribir las coordenadas a mano aparece una VISTA PREVIA EN VIVO debajo de los campos que muestra cómo quedará el pin (en decimal y en grados) o te avisa si algo está mal — así lo confirmas antes de enviar el reporte, sin depender de tener señal.',
  'v5.92: Corregido: al escribir las coordenadas A MANO ahora se aceptan con COMA o con punto decimal (ej: 3,8650 o 3.8650). Antes, si se escribía con coma, la app las guardaba mal y el pin caía en el lugar equivocado del Mapa de Emergencias. También reconoce si pegas las dos coordenadas juntas en un solo campo y el formato de grados (3°51\'54"N). Al guardar, muestra cómo quedaron interpretadas para que las revises.',
  'v5.91: CAMBIO IMPORTANTE EN LAS SANCIONES. Por cada domingo que pase sin que cumplas tus horas, la deuda se DUPLICA (2h → 4h → 8h → 16h...), con un tope de 32 horas. Asistir NO detiene la duplicación y presentar excusa TAMPOCO: la excusa justifica que no viniste, no que dejaste de cumplir lo que ya debías. Lo único que la detiene es cumplir las horas antes del próximo domingo.',
  'v5.91: Ajuste por única vez: como antes el sistema no aplicaba bien esta regla, a quienes les habría subido de golpe se les dejó la deuda en el valor que ya venían viendo duplicado una sola vez, y no en el total que les correspondía. De aquí en adelante la regla corre normal para todos.',
  'v5.91: Las alertas quedan igual: 3 domingos seguidos = llamado de atención verbal · 4 = llamado escrito con copia a la hoja de vida · 5 = deserción, con retiro de las actividades bomberiles y a consideración del Capitán el reingreso.',
  'v5.91: El correo de sanción ahora explica cómo crece la deuda y hasta qué tope, además de los domingos que faltaste.',
  'v5.90: Se QUITÓ la barra de navegación inferior que se agregó en la v5.89. Devolvía accesos que ya estaban en el Inicio y quitaba espacio de pantalla. Todo se navega igual que antes desde el Inicio.',
  'v5.90: Diseño renovado del tema 🚒 Original: encabezado con más profundidad y filo dorado, tarjetas con relieve suave, botones con volumen, campos que se iluminan en rojo al escribir y esquinas más redondeadas. El tema 🍎 Minimalista quedó exactamente igual.',
  'v5.90: Al descontar horas de sanción en "Ver Deudores" ahora se abre un cuadro que pide LA ACTIVIDAD QUE REALIZÓ la unidad (aseo, mantenimiento, apoyo, etc.). Queda como constancia permanente junto con las horas.',
  'v5.90: Los correos de sanción que le llegan a cada unidad ahora DICEN EXACTAMENTE qué domingos faltó (fecha y tema de cada uno), no solo el total de horas. Si una fecha está mal, ya se puede reclamar con el dato en la mano.',
  'v5.90: El ícono al abrir la app ya no sale dentro de un cuadro blanco: el escudo se ve recortado sobre el fondo rojo institucional.',
  'v5.89: NUEVO: barra de navegación inferior con acceso directo a 🏠 Inicio, 🎯 Nueva Actividad, 🚨 Nuevo Reporte (botón central), 📋 Registros y ⚙️ Ajustes. Ya no hay que devolverse al Inicio para cambiar de sección.',
  'v5.89: Animaciones suaves al cambiar de pantalla y al tocar botones (estilo app profesional). Si tu teléfono tiene activada la opción "reducir movimiento" (accesibilidad), la app la respeta y no anima.',
  'v5.89: Mientras cargan los Registros, la Operatividad o los Deudores ahora se ve una "silueta" animada en vez del texto "Cargando..." — se nota que la app está trabajando.',
  'v5.89: Mejorado en pantallas grandes (PC y tabletas): la barra inferior se centra y no se estira a todo lo ancho.',
  'v5.88: NUEVO: ahora puedes elegir el DISEÑO de la app — 🚒 Original o 🍎 Minimalista (estilo limpio tipo Apple). Está en el menú de tu avatar (arriba a la derecha) y en Configuración → Diseño de la app. Tu elección se guarda solo en este dispositivo.',
  'v5.88: Diseño Minimalista: fondo claro, tarjetas con bordes redondeados, sombras suaves, encabezado translúcido y transiciones suaves. TODO funciona exactamente igual — solo cambia el aspecto.',
  'v5.87: Los avisos de éxito (actividad guardada, asistencia registrada, foto cargada...) ahora salen en VERDE como corresponde — antes salían en negro neutro.',
  'v5.87: Si el Mapa de Emergencias falla por falta de señal, ahora aparece un botón 🔄 Reintentar en vez de quedarse pegado en el error.',
  'v5.87: Blindaje interno: la pantalla de Operatividad "Por Unidad" ya no puede romperse completa si llega un registro sin nombre, y se reforzó el escape de texto en más listas (sanciones, deudores, personal).',
  'v5.86: El Mapa de Emergencias ahora se puede ampliar a pantalla completa (botón ⛶) para ver mejor los pines, con botón ✕ para regresar al tamaño normal.',
  'v5.86: Refuerzos internos de seguridad: se reforzó el escape de texto libre (nombres, víctimas, recursos) en varias vistas y en el PDF del reporte.',
  'v5.85: Corregido: una coordenada GPS mal escrita (sin punto decimal) podía "romper" el Mapa de Emergencias y dejar TODOS los pines fuera de la vista. Ahora se valida el rango y se avisa si el dato es inválido.',
  'v5.84: Corregido (importante): reenviar un reporte "Pendiente" ya NO lo duplica en la base — el servidor ahora reconoce los reintentos aunque lleguen varios toques seguidos.',
  'v5.84: El botón "Enviar" del reporte pendiente ahora muestra "Enviando..." y se bloquea mientras trabaja — se acabó tocar varias veces "porque no pasaba nada".',
  'v5.84: Los botones "+ Agregar recurso / víctima / organización" del formulario ahora se ven claros y grandes (antes quedaban casi invisibles).',
  'v5.83: Refuerzos internos de seguridad en el servidor.',
  'v5.82: Mapa de Emergencias renovado: cada pin lleva el EMOJI de su tipo (🔥 incendio, 🚑 primeros auxilios, 🚗 rescate vehicular...) con colores más fáciles de distinguir.',
  'v5.82: La leyenda ahora FILTRA: toca un tipo para ocultar/mostrar sus pines. Nuevos filtros por año y mes, contador de emergencias visibles y botón 🎯 para reencuadrar el mapa.',
  'v5.82: Corregido: la fecha en los pines del mapa se veía en formato técnico feo — ahora sale como día normal (2026-07-13).',
  'v5.82: El resumen general de sancionados ahora llega también a un tercer correo administrativo autorizado.',
  'v5.81: Al abrir una asistencia de domingo (desde Mis Actividades o el historial) ahora aparece DE INMEDIATO la ventana "Abriendo asistencia..." con animación — antes parecía que el toque no hacía nada.',
  'v5.81: El llamado a lista ahora va por rangos: OFICIALES (Capitán, Teniente, Subteniente) → SUBOFICIALES (Sargento, Cabo) → BOMBEROS → ASPIRANTES. Dentro de cada rango se respeta el orden de las filas de la hoja Personal_CBVI (1, 2, 3...): ordena la hoja y la app llama a lista en ese orden.',
  'v5.81: Al marcar a alguien "C/excusa" se abre al instante el cuadro para escribir la observación (motivo de la excusa) — ya no toca guardar y luego editar el domingo. La observación queda visible bajo el nombre y se corrige tocándola.',
  'v5.81: Nuevos rangos disponibles al registrar bombero: Subteniente y Cabo.',
  'v5.76: NUEVO: alerta de sanciones por correo. Cada viernes a las 09:30 la estación recibe el resumen de unidades que deben horas y cada deudor su recordatorio personal. El admin también puede enviarla al instante desde Configuración → Zona Administrador.',
  'v5.76: El servidor ahora deja registro permanente de seguridad (intentos no autorizados y acciones administrativas) y avisa por correo a la estación si detecta actividad sospechosa.',
  'v5.75: Nueva cuenta de administración habilitada (Tesorería CBVI) para apoyar la gestión de la estación.',
  'v5.74: Corregido (importante): si el servidor rechazaba un reporte (mala señal, mantenimiento…), la app lo marcaba como "Enviado" igual y el reporte se perdía en silencio. Ahora queda "Pendiente" y se reenvía solo al volver la señal — sin duplicarse.',
  'v5.74: Blindaje del servidor: enviar, actualizar o eliminar reportes y consultar la base de personal ahora exige sesión válida. Si un día te pide volver a iniciar sesión, es normal — tu reporte no se pierde.',
  'v5.74: Corregido: al entrar con OTRA cuenta de Google en el mismo teléfono ya no se mezclan las sesiones (antes podía quedar activa la identidad anterior).',
  'v5.74: Los mensajes de error del servidor ahora se muestran de forma segura en pantalla.',
  'v5.73: Ahora, si dos bomberos quedaron con la misma cédula, la app te avisa con claridad (te dice con quién choca) en vez de un confuso “ya está”. Corrige la cédula repetida en la base y listo.',
  'v5.72: Corregido en Asistencia: al agregar un bombero que ya estaba, la app te lleva a su fila y la resalta (se acabó el “ya está pero no lo veo”). Búsqueda de duplicados más precisa (por cédula o nombre).',
  'v5.71: Blindaje profesional: descontar horas de sanción ahora es a prueba de fallos de red. Si se cae el internet justo al guardar y reintentas, ya NUNCA se descuenta dos veces.',
  'v5.70: Corregido: al marcar horas de sanción cumplidas en "Ver Deudores" ya no sale "No autorizado". Ahora pide la contraseña de administrador si hace falta, y se evita cualquier doble descuento por doble toque.',
  'v5.69: Seguridad del servidor reforzada: ahora solo tú puedes editar tu propio perfil, y agregar personal a la base es exclusivo del administrador. Registrar actividades exige sesión válida.',
  'v5.69: Tu sesión ahora dura más sin pedirte iniciar sesión tan seguido. Si una vez te pide volver a entrar, es normal por esta mejora.',
  'v5.68: Seguridad reforzada: los textos que se escriben (temas, lugares, novedades, narrativa, dirección) ahora se muestran de forma segura en toda la app.',
  'v5.68: Corregido el inicio de sesión con Google para nombres con tildes o Ñ (antes podía fallar o mostrarse con símbolos raros).',
  'v5.68: Avisos que no se veían en el APK (cerrar la app, aviso de foto no guardada) ahora usan las ventanas propias de la app.',
  'v5.68: Mejora de estabilidad sin conexión.',
  'v5.67: Corregido: las coordenadas GPS ahora se editan SOLO desde la sección 3 (Ubicación) al usar ✏️ Editar — ya se guardan correctamente y se reflejan en el Mapa.',
  'v5.67: La vista "Ver" de bonificaciones ahora es solo lectura — para agregar o quitar bomberos usa ✏️ Editar.',
  'v5.66: Fotos del domingo AHORA editables (Inicio/Intermedio/Final) — antes no aparecían al editar. También Tipo de reunión, Tema, Lugar y Observación por persona.',
  'v5.66: Admin puede corregir las coordenadas GPS de un reporte si quedaron mal capturadas (aparece al editar en el Panel Admin).',
  'v5.66: Mapa de Emergencias: cada pin tiene el color según el tipo de emergencia (incendio, primeros auxilios, rescate...) + leyenda con la tabla de colores.',
  'v5.65: Arreglado: el Mapa de Emergencias no cargaba (la política de seguridad del sitio bloqueaba la librería del mapa). Ya carga con internet normal.',
  'v5.65: Aviso de "nueva versión" corregido: ya no tapa el botón de cerrar (antes crecía con TODO el historial; ahora solo muestra lo nuevo de esta versión, y tiene scroll si hace falta).',
  'v5.65: Mensaje breve "Abriendo.../Cerrando..." al navegar entre pantallas, además de "Cargando.../Guardando..." que ya existían.',
  'v5.65: Si ves pantallas viejas en la PC (ej. deudores dentro de Asistencia), es caché del navegador — Ctrl+Shift+R para forzar la versión nueva.',
  'v5.64: NUEVA pantalla "Ver Deudores": toca un nombre y mira EXACTAMENTE qué domingos (fecha + tema) generaron la deuda.',
  'v5.64: NUEVO "Mapa de Emergencias" (solo admin): ubica en un mapa cada emergencia con GPS registrado.',
  'v5.64: Doble click corregido en TODAS las acciones (antes solo 3): eliminar, editar, sanciones, cierre de mes, bonificaciones, etc.',
  'v5.64: Corregido: los totales de Emergencias y Horas en Operatividad ya no se inflaban al multiplicarse por el número de asistentes.',
  'v5.64: Ahora se muestran por separado "Domingos realizados" y "Asistencias totales" (antes se mezclaban).',
  'v5.64: 3 ventanas de confirmación que fallaban en silencio en el APK (cerrar sesión, cancelar edición, quitar bombero de bonificación) ahora usan el modal seguro de la app.',
  'v5.63: Doble click corregido — los botones se bloquean y muestran "Cargando..." mientras envían (no más registros duplicados).',
  'v5.63: Se acabaron los números feos tipo "28.09999h" — todo redondeado a 1 decimal.',
  'v5.63: Autocompletado sin nombres duplicados (tildes y Ñ ya no crean personas dobles).',
  'v5.63: NUEVO recordatorio de sanciones en la pantalla de inicio (solo admins): quién debe horas y su nivel de alerta.',
  'v5.63: Nueva regla de sanciones: la deuda se duplica si no se cumple (2h→4h→8h→16h→32h). Alertas por faltas consecutivas: 3=verbal, 4=escrito, 5=DESERCIÓN.',
  'v5.63: Las horas de sanción cumplidas ya quedan registradas para siempre (no se pierden al registrar más domingos).',
  'v5.63: Nuevos tipos de actividad: Bomberitos Junior y Arreglos/Reparaciones (institución).',
  'v5.63: La sesión de admin se renueva sola al abrir la app — adiós al "cierra y vuelve a iniciar sesión".',
  'v5.63: Aviso al enviar emergencias con nombres que no están en la base (evita duplicados en Operatividad).',
  'v5.63: Manual y "Cómo funciona" actualizados.',
  'v5.59: ARREGLADO: las fotos de las actividades ahora SÍ se guardan y se ven (se comprimen antes de subir). Detalle del domingo con sanciones.',
  'v5.56: "Mis Actividades" ahora muestra TAMBIÉN la asistencia de domingos (presentes, con/sin excusa). El admin ya no se desloguea seguido. Ranking sin duplicados.',
  'v5.49: Horas en actividades cuenta actividades únicas. Sesión expira cada 8h. Dirección GPS arreglada.',
  'v5.48: Seguridad reforzada — tu identidad se verifica con Google. Si te lo pide, vuelve a iniciar sesión.',
  'v5.25: Botón guardar admin: CORREGIDO — leerFormulario usaba reporteActual (null) en vez del reporte admin.',
  'v5.24: Botón guardar admin: toast en línea 1 + captura de errores en leerFormulario.',
  'v5.23: Editor admin: firma comandante visible + guardar con diagnóstico de error en pantalla.',
  'v5.22: Los borradores ya no tienen restricción de 24 horas — solo aplica a reportes enviados.',
  'v5.21: Cierre de mes corregido — el botón Aplicar ahora funciona correctamente.',
  'El Comandante de Incidente ahora se marca con la estrella ⭐ al lado del bombero en la lista (ya no se escribe aparte). Es quien dirigió en el lugar; distinto del comandante que FIRMA (ítem 13).',
  'NUEVO: en "Recursos Desplegados" cada vehículo lleva su Responsable/Maquinista y la lista de tripulantes que fueron en ese vehículo, todo con AUTOCOMPLETAR (escriba la inicial y elija el nombre de la base de bomberos).',
  'NUEVO: casilla de Comandante de Incidente (arriba de la sección) y Observaciones de mando (transferencia / continúa otro día).',
  'NUEVO: el Total de personal se suma SOLO (nombres distintos). Una misma persona cuenta 1 aunque vaya varios días.',
  'Arreglo: la app ya no se queda pegada por caché viejo; con internet siempre carga la última versión.',
  'Login con red de seguridad: si Google no carga, aparece aviso + botón Reintentar.'
];

// === ROSTER DE BOMBEROS (autocompletar) ===
// v5.98: ESTA LISTA YA NO MANDA. Es solo la SEMILLA para una instalación nueva
// que todavía no se ha conectado nunca (celular recién instalado y sin señal).
// La lista de verdad se lee de la hoja Personal_CBVI al iniciar sesión y queda
// cacheada en IndexedDB: ver `_cargarRosterDesdeHoja()` y `_rosterVigente()`.
// Cadena de respaldo: hoja → caché → esta semilla.
//
// Antes de v5.98 esta lista era la ÚNICA fuente y estaba congelada: mostraba 10
// personas que ya no estaban en la hoja y escondía 6 que sí (entre ellas JONNY
// SUMAY SUÁREZ). Peor: el autocompletado escribía nombres con una grafía
// distinta a la de la hoja, y esos registros después no cruzaban en Operatividad.
// NO hace falta editarla a mano nunca más; se actualiza sola desde la hoja.
const ROSTER_BOMBEROS = [
  "ARIEL FERNANDO CARDENAS TEJEIRO","BAUDILIO GALINDO MARÍN","CRISTIAN ANDRES VIDAL TRUJILLO",
  "DAVID FELIPE MUÑOZ ACOSTA","DELIO PINZON ALDANA","EIKER ALEJANDRO PEÑA RIVAS",
  "ELIODORO LOPEZ MARTINEZ","ELIPSYS ALEXANDRA RONDON MORILLO","ELKIN AUGUSTO RODRIGUEZ GONZALEZ",
  "FREDY ANDREY SIERRA BORRERO","GERMAN ALONSO ROJAS GARZON","GUILLERMO DIAZ SABOGAL",
  "HAROLD HENDER BARRETO SAENZ","HECTOR DE JESUS GARCIA CUARTAS","HELIODORO LOPEZ VALENCIA",
  "HERBHERT ARTEMIO DIAZ AGAPITO","JEFERSON JEANCARLOS RANGEL GIL","JHON JAIRO LÓPEZ SANTANA",
  "JONNY SUMAY SUÁREZ","JOSE LUIS FERNANDEZ RODRIGUEZ","JOSE ROSENDO PALMA NARVAEZ",
  "LEIDY KATHERINE ZAPATA RINCON","MERY JOSEFINA MORILLO MARIÑO","MIGUEL ANGEL CONTRERAS PACHECOS",
  "MONICA LUZ MERY DIAZ AGAPITO","OSCAR ESTIBEN MARTINEZ LOPEZ","RUTH FÁTIMA CHAGAS BARRETO",
  "VERONICA ALEJANDRA CAMICO GARRIDO","WILDER JOSE GAITAN DIAZ","WILFREDO MIGUEL NUÑEZ TORRES",
  "WILLIAM MARTINEZ PATIÑO","YADHIRA NAYERLY DIAZ AGAPITO","YORDAN SANTIAGO TOVAR MARTÍNEZ",
  "YORDI ALONSO MARTINEZ SAMPAYO"
];

const CREDITO_AUTOR = {
  nombre: 'Bombero Jeferson Jeancarlos Rangel Gil',
  cuerpo: 'Cuerpo de Bomberos Voluntarios de Inírida',
  correo: 'gilrangeljeancarlosjeferson@gmail.com',
  telefono: '320 960 6428',
  facebook: 'https://www.facebook.com/jeancarlos.rangel.1420'
};

// v5.94: tipos nuevos pedidos por la comandancia — incendio de interfaz,
// árbol caído, abejas/avispas, búsqueda y rescate (la modalidad exacta se
// escribe en "Otra") y "Traslado" como casilla propia junto a Primeros
// auxilios. Agregar tipos aquí es seguro: la lista de casillas, el PDF y el
// mapa se pintan DESDE este arreglo; los reportes viejos no se afectan.
const TIPOS_EVENTO = [
  'Incendio estructural', 'Incendio forestal', 'Incendio de interfaz', 'Incendio vehicular',
  // v6.21: "Incendio en red eléctrica" = transformadores, loncheras, cables y redes del
  // servicio público → en el RUE es FALLA ELÉCTRICA. Antes esto se marcaba como "Incendio
  // de interfaz" (que en realidad es fuego monte-pueblo). migrarInterfazAElectrico() en
  // Codigo.gs reetiqueta los reportes viejos una sola vez.
  'Incendio en red eléctrica',
  // v6.77: las quemas tenían que marcarse como "Incendio forestal" o ir a "Otra": inflaban los
  // incendios y no se podían pasar al RUE, que las cuenta aparte (QUEMA PROHIBIDA, OTRAS QUEMAS).
  'Quema prohibida', 'Quema controlada', 'Quema de basura o llantas',
  'Rescate vehicular', 'Rescate en altura', 'Rescate acuático', 'Búsqueda y rescate',
  'Primeros auxilios', 'Traslado', 'Materiales peligrosos (MATPEL)',
  'Atención de árbol caído', 'Atención de abejas / avispas', 'Rescate animal',
  'Inundación / desastre natural', 'Colapso estructural', 'Otra'
];

/* v6.77: texto que VE la unidad en la casilla. El valor guardado no cambia (reportes viejos, RUE,
   estadísticas y mapa siguen leyendo 'Incendio forestal'). Las unidades creían que "cobertura
   vegetal" era otro tipo: para el IDEAM y el RUE es el mismo evento. */
const ETIQUETA_TIPO = { 'Incendio forestal': 'Incendio forestal / cobertura vegetal' };

/* v6.77: tipos que despliegan el apartado de fuego en vegetación (guía de clasificación) y, los
   que queman vegetación, el área afectada con conversión de unidades. */
const TIPOS_FUEGO_VEGETAL = ['Incendio forestal', 'Incendio de interfaz', 'Quema prohibida', 'Quema controlada', 'Quema de basura o llantas'];
const TIPOS_CON_AREA = ['Incendio forestal', 'Incendio de interfaz', 'Quema prohibida', 'Quema controlada'];
const RUE_FUEGO_VEGETAL = {
  'Incendio forestal': 'INCENDIO FORESTAL (COBERTURA VEGETAL)',
  'Incendio de interfaz': 'INCENDIO DE INTERFAZ',
  'Quema prohibida': 'QUEMA PROHIBIDA (AFECTACION VEGETAL MENOR A 1 HECTAREA)',
  'Quema de basura o llantas': 'OTRAS QUEMAS PROHIBIDAS (BASURA, LLANTAS, ETC)',
  'Quema controlada': 'OTROS (el RUE no tiene evento para la quema con permiso)'
};
/* Umbrales: conato < 5.000 m² (IDEAM); el evento del RUE "QUEMA PROHIBIDA" es para menos de 1 ha. */
const HA_CONATO = 0.5;
const HA_LIMITE_QUEMA = 1;
/* Lo guardado está siempre en hectáreas; estas son las unidades en que se puede escribir. */
const UNIDADES_AREA = [
  { id: 'ha', nombre: 'ha', m2: 10000 },
  { id: 'm2', nombre: 'm²', m2: 1 },
  { id: 'km2', nombre: 'km²', m2: 1000000 }
];

/* Reporte por pasos: recorre el MISMO formulario, un tema por pantalla. Cada bloque del HTML lleva
   data-paso con uno de estos ids; `si` = solo se muestra si esa pregunta de "aplica" se respondió Sí. */
const PASOS_FORM = [
  { id: 'tipo', titulo: '¿Qué pasó?', ayuda: 'Marque el tipo de incidente.' },
  { id: 'cuando', titulo: '¿Cuándo fue?', ayuda: 'Hora de la llamada, salida, llegada y cierre.' },
  { id: 'donde', titulo: '¿Dónde fue?', ayuda: 'El GPS llena lo que puede. Complete o corrija.' },
  { id: 'aviso', titulo: '¿Quién avisó?', ayuda: 'Si el aviso fue anónimo, siga al siguiente paso.' },
  { id: 'relato', titulo: '¿Qué reportaron y qué encontraron?', ayuda: 'Puede dictarlo con el micrófono del teclado.' },
  { id: 'fotos', titulo: 'Fotos del incidente', ayuda: 'Hasta 6. Si no tiene, siga.' },
  { id: 'equipo', titulo: '¿Quiénes atendieron?', ayuda: 'Elija el vehículo y anote quiénes iban. Si alguien llegó por su cuenta, elija Personal. Marque con ⭐ a quien dirigió.' },
  { id: 'acciones', titulo: '¿Qué hizo el cuerpo de bomberos?', ayuda: 'Cuéntelo en orden, paso a paso.' },
  { id: 'aplica', titulo: '¿Qué más hubo?', ayuda: 'Responda Sí o No. Solo verá lo que aplica.' },
  { id: 'victimas', si: 'victimas', titulo: 'Víctimas', ayuda: 'Agregue a cada persona. El total se cuenta solo.' },
  { id: 'danos', si: 'danos', titulo: 'Daños y afectados', ayuda: 'Toque solo lo que se dañó. Lo que no toque queda en cero.' },
  { id: 'afectado', si: 'afectado', titulo: 'Propietario o responsable', ayuda: 'La persona a cargo del lugar. Pídale que firme.' },
  { id: 'causa', si: 'causa', titulo: '¿Por qué ocurrió?', ayuda: 'Marque la causa y anote lo que la apoya.' },
  { id: 'orgs', si: 'orgs', titulo: '¿Quién más apoyó?', ayuda: 'Agregue cada entidad o persona.' },
  { id: 'notas', titulo: 'Observaciones y recomendaciones', ayuda: 'Opcional. Si no hay nada más, siga.' },
  { id: 'firma', titulo: 'Firma de quien llena el reporte', ayuda: 'Revise su nombre, grado y cédula, y firme.' },
  { id: 'revisar', titulo: 'Revise y envíe', ayuda: 'Toque cualquier línea para cambiarla.' }
];
const PREGUNTAS_FORM = [
  { k: 'victimas', q: '¿Hubo personas heridas, fallecidas, desaparecidas o rescatadas?' },
  { k: 'danos', q: '¿Hubo daños o familias afectadas?' },
  { k: 'afectado', q: '¿Había un dueño o responsable del lugar?' },
  { k: 'causa', q: '¿Se conoce o sospecha la causa?' },
  { k: 'orgs', q: '¿Apoyó otra entidad o persona?' }
];

/* Paso "¿Qué pasó?": los mismos TIPOS_EVENTO repartidos en grupos, cada uno con una frase que dice
   cuándo marcarlo. Un tipo nuevo tiene que entrar aquí o la prueba de pasos falla. */
const GRUPOS_TIPO = [
  { titulo: 'Incendio', ej: 'Casa, vehículo, monte, cables', tipos: {
    'Incendio estructural': 'Casa, local, bodega u otra construcción.',
    'Incendio vehicular': 'Carro, moto, lancha u otro vehículo.',
    'Incendio forestal': 'Monte, rastrojo, pasto o sabana, sin nadie que lo controle.',
    'Incendio de interfaz': 'Fuego de monte que llega a las casas o las amenaza.',
    'Incendio en red eléctrica': 'Transformador, cable, poste o lonchera.' } },
  { titulo: 'Quema', ej: 'De vegetación, basura o llantas', tipos: {
    'Quema prohibida': 'Vegetación, sin permiso y de menos de 1 hectárea.',
    'Quema controlada': 'Con permiso y vigilada por quien la prendió.',
    'Quema de basura o llantas': 'Basura, llantas u otros residuos.' } },
  { titulo: 'Accidente o rescate de personas', ej: 'Choque, río, altura, persona extraviada', tipos: {
    'Rescate vehicular': 'Choque, volcamiento u otro accidente de tránsito.',
    'Rescate en altura': 'Persona en un árbol, torre, techo o andamio.',
    'Rescate acuático': 'Persona en río, caño, laguna o piscina.',
    'Búsqueda y rescate': 'Persona extraviada o desaparecida.' } },
  { titulo: 'Atención de salud', ej: 'Primeros auxilios, traslado', tipos: {
    'Primeros auxilios': 'Se atendió en el lugar a una persona herida o enferma.',
    'Traslado': 'Se llevó a una persona al hospital u otro sitio.' } },
  { titulo: 'Animales y árboles', ej: 'Abejas, árbol caído, animal en riesgo', tipos: {
    'Atención de árbol caído': 'Sobre una vía, casa o cable, o a punto de caer.',
    'Atención de abejas / avispas': 'Enjambre o panal.',
    'Rescate animal': 'Animal atrapado, herido o en riesgo.' } },
  { titulo: 'Desastre o materiales peligrosos', ej: 'Inundación, vendaval, gas, colapso', tipos: {
    'Inundación / desastre natural': 'Inundación, creciente, vendaval o deslizamiento.',
    'Colapso estructural': 'Se cayó una construcción o parte de ella.',
    'Materiales peligrosos (MATPEL)': 'Fuga o derrame de gas, combustible o químicos.' } },
  { titulo: 'Otra cosa', ej: 'Solo si no está en ningún grupo', tipos: {
    'Otra': 'Escriba abajo cuál fue.' } }
];
/* Palabras del relato que apuntan a un tipo concreto. Solo preguntan en la revisión. */
const PISTAS_TIPO = [
  ['abeja|avispa|enjambre', 'Atención de abejas / avispas'],
  ['arbol(?:es)? caid[oa]', 'Atención de árbol caído'],
  ['transformador|lonchera', 'Incendio en red eléctrica'],
  ['extraviad[oa]', 'Búsqueda y rescate'],
  ['inundaci|creciente', 'Inundación / desastre natural']
];
/* Respuestas de "¿Qué más hubo?" que el tipo ya deja claras. Solo sugiere Sí: un No lo decide la unidad. */
const SUGIERE_SI = {
  victimas: ['Rescate vehicular', 'Rescate en altura', 'Rescate acuático', 'Búsqueda y rescate', 'Primeros auxilios', 'Traslado'],
  danos: ['Incendio estructural', 'Incendio vehicular', 'Colapso estructural', 'Inundación / desastre natural'],
  afectado: ['Incendio estructural', 'Incendio vehicular']
};
/* Con solo estos tipos no hay construcciones ni puentes que contar: esos campos se esconden (nunca si
   ya traen un dato) y quedan a un toque. */
/* El valor guardado no cambia; solo lo que lee la unidad. */
const TIPOS_VICTIMA = [['Lesionado', 'Herido'], ['Fallecido', 'Fallecido'], ['Desaparecido', 'Desaparecido'], ['Ileso', 'Rescatado ileso']];
const CONTADOR_VICTIMA = { Lesionado: 'f_heridos', Fallecido: 'f_muertos', Desaparecido: 'f_desaparecidos' };
const CAMPOS_VICTIMA = { Lesionado: ['lesiones', 'atencion', 'traslado'], Fallecido: ['lesiones', 'atencion', 'traslado'], Desaparecido: [], Ileso: ['atencion', 'traslado'] };
const MAPA_INICIO = { centro: [3.8653, -67.9239], zoom: 14 };

const CAUSAS = [
  'Accidental – falla eléctrica', 'Accidental – descuido humano',
  'Accidental – niño con fósforos', 'Técnica – fuga de gas',
  'Técnica – cortocircuito', 'Técnica – falla mecánica',
  'Intencional (incendio provocado)', 'Natural (rayo, sismo, etc.)',
  'En investigación', 'Otra'
];

/* v6.10: FUENTE ÚNICA de los vehículos reales de la estación. Lo pidió Jeferson:
   hasta hoy los tres formularios que preguntan "qué vehículo" usaban indicativos
   genéricos ("Máquina extintora 1", "Carro tanque 2"...) — y para colmo las TRES
   listas ya estaban desalineadas entre sí (una decía "Carro tanque", otra "Carro
   tanque 1" y "Carro tanque 2"). Ahora los tres formularios pintan ESTA lista, así
   que no se pueden volver a desalinear.
   Backend: verificado que Codigo.gs NO valida ni usa este texto en ningún punto
   (viaja y se guarda tal cual, como cualquier otro campo libre) — cambiar esta
   lista es seguro, no exige tocar Apps Script ni redesplegar nada.
   Compatibilidad: los reportes/actividades viejos guardaron el nombre genérico
   anterior; como es texto libre, se siguen viendo igual que siempre (no se
   reescribe el histórico). Solo lo nuevo que se registre de acá en adelante usa
   los nombres reales. Sin Móvil 4 ni Móvil 7 a propósito: no existen en la
   estación, no se inventan números. */
const VEHICULOS_CBVI = [
  'Móvil 1 — Máquina extintora',
  'Móvil 2 — Carro tanque',
  'Móvil 3 — Intervención rápida (camioneta)',
  'Móvil 5 — Camión de carga',
  'Móvil 6 — Intervención rápida',
  'Móvil 8 — Carro tanque',
  'Motocarguero',
  'Lancha / Voladora (fibra de vidrio)',
];

// ==================== BASE DE DATOS LOCAL ====================
const DB = {
  db: null,
  NOMBRE: 'BomberosIniridaDB',
  VERSION: 3,   // v6.67: + store 'edan' (aditivo; reportes/config/contador intactos)

  abrir() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(this.NOMBRE, this.VERSION);
      req.onerror = () => reject(req.error);
      req.onsuccess = () => { this.db = req.result; resolve(this.db); };
      // v6.67: la subida a v3 espera si otra pestaña tiene la base abierta.
      req.onblocked = () => { try { if (typeof app !== 'undefined' && app.toast) app.toast('Cierre otras pestañas de la app para actualizar', 'error'); } catch (e) {} };
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('reportes')) {
          const store = db.createObjectStore('reportes', { keyPath: 'id' });
          store.createIndex('estado', 'estado');
          store.createIndex('fecha', 'fechaCreacion');
        }
        if (!db.objectStoreNames.contains('config')) {
          db.createObjectStore('config', { keyPath: 'clave' });
        }
        if (!db.objectStoreNames.contains('contador')) {
          db.createObjectStore('contador', { keyPath: 'anio' });
        }
        if (!db.objectStoreNames.contains('edan')) {
          const edan = db.createObjectStore('edan', { keyPath: 'id' });
          edan.createIndex('estado', 'estado');
        }
      };
    });
  },

  guardarReporte(r) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(['reportes'], 'readwrite');
      tx.objectStore('reportes').put(r);
      tx.oncomplete = () => resolve(r);
      tx.onerror = () => reject(tx.error);
    });
  },

  obtenerReporte(id) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(['reportes'], 'readonly');
      const req = tx.objectStore('reportes').get(id);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  },

  listarReportes() {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(['reportes'], 'readonly');
      const req = tx.objectStore('reportes').getAll();
      req.onsuccess = () => resolve(req.result.sort((a, b) =>
        new Date(b.fechaCreacion) - new Date(a.fechaCreacion)
      ));
      req.onerror = () => reject(req.error);
    });
  },

  eliminarReporte(id) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(['reportes'], 'readwrite');
      tx.objectStore('reportes').delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  },

  guardarConfig(clave, valor) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(['config'], 'readwrite');
      tx.objectStore('config').put({ clave, valor });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  },

  obtenerConfig(clave) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(['config'], 'readonly');
      const req = tx.objectStore('config').get(clave);
      req.onsuccess = () => resolve(req.result?.valor);
      req.onerror = () => reject(req.error);
    });
  },

  // v6.67: EDAN — espejo de los métodos de reportes, en su propio store.
  guardarEDAN(e) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(['edan'], 'readwrite');
      tx.objectStore('edan').put(e);
      tx.oncomplete = () => resolve(e);
      tx.onerror = () => reject(tx.error);
    });
  },

  obtenerEDAN(id) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(['edan'], 'readonly');
      const req = tx.objectStore('edan').get(id);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  },

  listarEDAN() {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(['edan'], 'readonly');
      const req = tx.objectStore('edan').getAll();
      req.onsuccess = () => resolve((req.result || []).sort((a, b) =>
        String(b.actualizadoLocal || '').localeCompare(String(a.actualizadoLocal || ''))
      ));
      req.onerror = () => reject(req.error);
    });
  },

  eliminarEDANLocal(id) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(['edan'], 'readwrite');
      tx.objectStore('edan').delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }
};

// ==================== APP ====================
const app = {
  reporteActual: null,
  pantallaActual: 'pantallaLogin',
  pilaPantallas: [],  // Para navegación atrás

  config: {
    urlBackend: URL_BACKEND,
    token: '',
    proximoNumero: 1,
    prefijo: 'RE'
  },

  usuario: null,  // {email, nombre, foto, grado, cedula, telefono}

  fotosTemp: [null, null, null, null, null, null],
  firmas: { afectado: null, comandante: null },
  modalCallback: null,
  fotoSlotActivo: null,
  modoUbicacion: 'auto',

  async init() {
    // v5.48 SEGURIDAD: inyecta el idToken de Google en toda petición al backend.
    this._instalarFetchToken();
    // v6.76: errores del teléfono → servidor (lo antes posible, para ver también los del arranque).
    this._instalarReporteErrores();

    // v5.88: aplica el diseño elegido (original | apple) antes de pintar la UI.
    this.aplicarTema(this._temaGuardado(), true);

    // v6.13: el logo sale del escudo subido por el admin (si hay), si no del
    // LOGO_SMALL por defecto. _pintarLogos lee el escudo cacheado en localStorage.
    this._pintarLogos();

    // === Detectar nueva versión y mostrar banner por 10 min ===
    this._mostrarBannerSiHayNuevaVersion();

    await DB.abrir();
    await this.cargarConfig();
    this.escucharConexion();
    this._h24Montar(document);
    this.inicializarCheckboxes();
    this.poblarSelectVehiculos();
    this.inicializarFirmas();
    this.configurarFoto();
    this.configurarBotonAtrasMovil();
    this.registrarServiceWorker();
    // Intentar iniciar brújula sin permiso (Android la deja directo; iOS necesitará botón)
    try { this.iniciarEscuchaBrujula(); } catch (e) {}

    // Verificar si hay sesión activa
    const sesion = await DB.obtenerConfig('sesion');
    if (sesion && sesion.email) {
      // v5.53: la sesión local NUNCA se borra sola → la app funciona OFFLINE
      // siempre (su razón de ser). La seguridad de admin la controla el backend
      // con el "pase" de 8h: si vence, las acciones admin piden re-login SOLO
      // cuando hay internet. Un bombero normal trabaja sin conexión sin límite.
      this.usuario = sesion;
      this._googleIdToken = sesion.idToken || '';
      this._googleTokenExp = sesion.tokenExp || 0;
      this._pase = sesion.pase || '';
      // v5.63 (BUG 9): renovar el pase de 30 días en segundo plano cada vez
      // que se abre la app → el admin ya no queda atado al token de 1h.
      this._renovarPaseSesion().catch(() => {});
      // v5.98: refrescar el roster desde la hoja Personal_CBVI (caché primero,
      // red después). En segundo plano: no debe demorar el arranque de la app.
      this._cargarRosterDesdeHoja().catch(() => {});
      this._cargarFlota().catch(() => {});   // v6.19: flota lista para el formulario
      this.actualizarUIUsuario();
      // Si ya completó registro complementario, ir a Home
      if (sesion.registroCompleto) {
        this.irA('pantallaHome');
        await this.actualizarHome();
        // Sincronizar reportes del servidor en segundo plano
        // (al abrir la app con sesión activa también, no solo tras login nuevo).
        // Esto permite que un reporte hecho en otro dispositivo con el mismo
        // correo aparezca aquí al refrescar.
        this.sincronizarReportesDesdeServidor().catch(e => console.warn('Sincronización falló:', e));
        /* v6.33: subir también lo que quedó PENDIENTE (creado sin señal). El evento
           'online' solo dispara en la transición sin-señal→con-señal con la app viva;
           si el celular mató el WebView y se reabre YA en línea, el pendiente se
           quedaba pegado hasta forzarlo a mano. sincronizarReporte es idempotente
           (v5.84) y tiene candado _syncEnCurso, así que subir al arranque no duplica. */
        if (navigator.onLine) this.sincronizarPendientes(true).catch(() => {});
        if (navigator.onLine) this.sincronizarEDANPendientes(true).catch(() => {});  // v6.67
        // v6.76: errores guardados de sesiones anteriores; con retraso para no competir con el arranque.
        setTimeout(() => this._enviarErroresCliente(), 8000);
      } else {
        this.irA('pantallaRegistroComplemento');
      }
    } else {
      // Esperar a que cargue Google Identity Services
      this.iniciarGoogleSignIn();
    }

    setInterval(() => this._reintentarSolo(), 180000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) this._reintentarSolo(); });
    window.addEventListener('online', () => {
      this.toast('Volvió la conexión', 'exito');
      this.sincronizarPendientes(true).catch(() => {});
      this.sincronizarEDANPendientes(true).catch(() => {});  // v6.67
      setTimeout(() => this._enviarErroresCliente(), 5000);  // v6.76
    });
  },

  // Banner de notificación de nueva versión.
  // Compara APP_VERSION con la guardada en localStorage; si cambió o no
  // existe, muestra un banner verde arriba con la versión y los cambios.
  // El banner se auto-oculta a los 10 minutos o cuando el usuario pulsa "Cerrar".
  _mostrarBannerSiHayNuevaVersion() {
    let versionGuardada = null;
    try { versionGuardada = localStorage.getItem('cbvi_app_version'); }
    catch (e) { /* localStorage puede no estar disponible */ }

    // Primera vez en este dispositivo: solo guardar la versión, no mostrar banner
    if (!versionGuardada) {
      try { localStorage.setItem('cbvi_app_version', APP_VERSION); } catch (e) {}
      return;
    }
    if (versionGuardada === APP_VERSION) return; // ya está al día

    // Hay versión nueva → mostrar banner
    const versionAnterior = versionGuardada;
    try { localStorage.setItem('cbvi_app_version', APP_VERSION); } catch (e) {}

    // v5.64 (BUG 5): solo las notas de ESTA versión — mostrar TODO el
    // historial (v5.59, v5.63...) hacía crecer el banner cada release hasta
    // tapar el botón de cerrar, sobre todo en pantallas chicas.
    const prefijoVersion = 'v' + APP_VERSION + ':';
    const notasHTML = (APP_VERSION_NOTAS || [])
      .filter(n => n.startsWith(prefijoVersion))
      .map(n => `<li style="margin:2px 0;">${n.slice(prefijoVersion.length).trim()}</li>`).join('');

    const banner = document.createElement('div');
    banner.id = 'bannerNuevaVersion';
    banner.style.cssText = [
      'position:fixed', 'top:0', 'left:0', 'right:0',
      'max-height:85vh', 'overflow-y:auto',
      'background:#065f46', 'color:#fff',
      'padding:12px 16px', 'z-index:10000',
      'font-size:13px', 'line-height:1.5',
      'box-shadow:0 2px 12px rgba(0,0,0,0.3)',
      'display:flex', 'gap:12px', 'align-items:flex-start',
      'flex-wrap:wrap'
    ].join(';');
    banner.innerHTML = `
      <div style="flex:1;min-width:220px;">
        <div style="font-weight:700;font-size:14px;margin-bottom:4px;">
          🆕 Nueva versión instalada: v${APP_VERSION}
          <span style="font-weight:400;opacity:0.75;font-size:11px;">
            (anterior: v${versionAnterior})
          </span>
        </div>
        <div style="font-size:12px;opacity:0.95;margin-bottom:4px;">Cambios:</div>
        <ul style="margin:0;padding-left:18px;font-size:12px;opacity:0.95;">${notasHTML}</ul>
      </div>
      <button onclick="app._cerrarBanner()"
              style="position:sticky;top:0;flex-shrink:0;background:rgba(255,255,255,0.25);color:#fff;border:none;padding:6px 12px;border-radius:6px;cursor:pointer;font-weight:600;font-size:12px;align-self:flex-start;">
        ✕ Cerrar
      </button>
    `;
    if (document.body) {
      document.body.appendChild(banner);
      // Auto-quitar a los 10 minutos (con la misma salida animada que el botón ✕).
      setTimeout(() => this._cerrarBanner(), 10 * 60 * 1000);
    } else {
      // Por si el DOM no está aún listo
      document.addEventListener('DOMContentLoaded', () => {
        document.body.appendChild(banner);
        setTimeout(() => this._cerrarBanner(), 10 * 60 * 1000);
      });
    }
  },

  /* v6.35: cierre animado del banner de nueva versión — sube y se va (antes hacía
     un .remove() seco). NO se le quita el id: la animación de subida (CSS) depende
     de él, y el banner es único (no se reabre), así que no hay colisión posible. */
  _cerrarBanner() {
    const el = document.getElementById('bannerNuevaVersion');
    if (!el || el._cerrando) return;
    el._cerrando = true;
    el.classList.add('cbvi-subiendo');
    setTimeout(() => { try { el.remove(); } catch (e) {} }, 320);
  },

  // ==================== LOGIN GOOGLE ====================
  iniciarGoogleSignIn() {
    let intentos = 0;
    const MAX_INTENTOS = 24; // ~12 segundos esperando a Google
    const mostrarErrorLogin = (msg) => {
      const box = document.getElementById('loginErrorBox');
      if (!box) return;
      box.style.display = 'block';
      box.innerHTML =
        (msg || 'No se pudo cargar el inicio de sesión de Google.') +
        '<br><button onclick="location.reload()" ' +
        'style="margin-top:10px;background:#991b1b;color:#fff;border:none;padding:10px 18px;border-radius:6px;font-size:14px;cursor:pointer;">' +
        '🔄 Reintentar / Recargar</button>';
    };
    const intentar = () => {
      if (typeof google === 'undefined' || !google.accounts || !google.accounts.id) {
        intentos++;
        if (intentos >= MAX_INTENTOS) {
          mostrarErrorLogin('No se pudo conectar con Google. Revise su conexión a internet y toque Reintentar.');
          return;
        }
        setTimeout(intentar, 500);
        return;
      }
      try {
        google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: (resp) => this.manejarRespuestaGoogle(resp),
          auto_select: false
        });
        const btnDiv = document.getElementById('google-signin-btn');
        if (btnDiv) {
          btnDiv.innerHTML = '';
          google.accounts.id.renderButton(btnDiv, {
            theme: 'filled_blue',
            size: 'large',
            text: 'continue_with',
            shape: 'rectangular',
            logo_alignment: 'left',
            width: 280
          });
          setTimeout(() => {
            if (btnDiv && btnDiv.childElementCount === 0) {
              mostrarErrorLogin('El botón de Google no se mostró. Toque Reintentar.');
            }
          }, 3000);
        }
      } catch (err) {
        console.error('Error iniciando Google:', err);
        mostrarErrorLogin('Error cargando login de Google. Verifique su conexión y toque Reintentar.');
      }
    };
    intentar();
  },

  /* ── v6.76: ERRORES DEL TELÉFONO → servidor ─────────────────────────────────
     Antes un error de JavaScript se quedaba en el teléfono y se sabía cuando un bombero lo contaba.
     Ahora se guarda un resumen técnico (mensaje, archivo:línea, versión) en una cola local y se manda
     al backend (reportarErrorCliente → Log_Seguridad) cuando hay señal y sesión. Sin datos de
     reportes ni de personas: solo el texto del error, recortado.
     Reglas: nunca rompe la app (todo en try/catch, sin reintentos en bucle); ignora el ruido sin
     información ("Script error.", fallos de carga de imágenes, ResizeObserver); el mismo error se
     guarda una vez por sesión; máximo 5 por sesión y 10 en la cola. */
  _ERR_COLA: 'cbvi_errores_pendientes',
  _errVistos: null,
  _errEnviando: false,
  _errTimer: null,

  _instalarReporteErrores() {
    if (window.__cbviErroresInstalado) return;
    window.__cbviErroresInstalado = true;
    this._errVistos = {};
    window.addEventListener('error', (ev) => {
      try {
        // Un <img> o <script> que no carga dispara 'error' sin mensaje: no es un error de código.
        if (!ev || (ev.target && ev.target !== window)) return;
        const err = ev.error;
        this._registrarErrorCliente(ev.message || (err && err.message) || '',
          (ev.filename || '') + (ev.lineno ? ':' + ev.lineno + (ev.colno ? ':' + ev.colno : '') : ''),
          err && err.stack);
      } catch (e) {}
    }, true);
    window.addEventListener('unhandledrejection', (ev) => {
      try {
        const r = ev && ev.reason;
        const msg = r && r.message ? r.message : (typeof r === 'string' ? r : '');
        this._registrarErrorCliente('Promesa sin atender: ' + msg, '', r && r.stack);
      } catch (e) {}
    });
  },

  _registrarErrorCliente(mensaje, lugar, pila) {
    try {
      const m = String(mensaje || '').replace(/\s+/g, ' ').trim().slice(0, 180);
      if (!m || /^Script error\.?$/i.test(m) || /ResizeObserver loop/i.test(m)) return;
      if (/^Promesa sin atender:\s*$/.test(m)) return;   // rechazo sin motivo: nada que investigar
      // Lugar: solo nombre de archivo y línea, sin dominio ni ?v=. Si no vino, la primera línea útil de la pila.
      let f = String(lugar || '');
      if (!f && pila) {
        const linea = String(pila).split('\n').find(l => /\.(js|html)/.test(l)) || '';
        const mm = linea.match(/([\w.-]+\.(?:js|html))(?:\?[^:)\s]*)?:(\d+)(?::(\d+))?/);
        if (mm) f = mm[1] + ':' + mm[2] + (mm[3] ? ':' + mm[3] : '');
      }
      f = f.replace(/^.*\//, '').replace(/\?[^:]*/, '').slice(0, 80);
      if (!this._errVistos) this._errVistos = {};
      const clave = f + '|' + m;
      if (this._errVistos[clave] || Object.keys(this._errVistos).length >= 5) return;
      this._errVistos[clave] = true;
      let cola = [];
      try { cola = JSON.parse(localStorage.getItem(this._ERR_COLA) || '[]'); } catch (e) { cola = []; }
      if (!Array.isArray(cola)) cola = [];
      cola.push({ m: m, f: f, v: APP_VERSION });
      localStorage.setItem(this._ERR_COLA, JSON.stringify(cola.slice(-10)));
      clearTimeout(this._errTimer);
      this._errTimer = setTimeout(() => this._enviarErroresCliente(), 3000);
    } catch (e) {}
  },

  async _enviarErroresCliente() {
    if (this._errEnviando) return;
    try {
      if (!navigator.onLine) return;
      const pase = (this.usuario && this.usuario.pase) || this._pase || '';
      if (!pase) return;                       // sin sesión el servidor lo rechazaría: espera en la cola
      let cola = [];
      try { cola = JSON.parse(localStorage.getItem(this._ERR_COLA) || '[]'); } catch (e) { cola = []; }
      if (!Array.isArray(cola) || !cola.length) return;
      const lote = cola.slice(0, 5);
      this._errEnviando = true;
      const resp = await fetch(URL_BACKEND, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ accion: 'reportarErrorCliente', errores: lote })
      });
      const j = await resp.json();
      if (j && j.ok) {
        // Releer: pudo entrar otro error mientras viajaba el lote.
        let actual = [];
        try { actual = JSON.parse(localStorage.getItem(this._ERR_COLA) || '[]'); } catch (e) { actual = []; }
        const resto = Array.isArray(actual) ? actual.slice(lote.length) : [];
        if (resto.length) localStorage.setItem(this._ERR_COLA, JSON.stringify(resto));
        else localStorage.removeItem(this._ERR_COLA);
      }
    } catch (e) { /* sin señal o servidor caído: queda en la cola para la próxima */ }
    finally { this._errEnviando = false; }
  },

  // ── v5.48 SEGURIDAD ────────────────────────────────────────────────────────
  // Envuelve window.fetch UNA sola vez. Para cualquier POST al backend, agrega
  // el idToken de Google si no viene ya. Es DEFENSIVO: si algo falla, deja la
  // petición original intacta (nunca rompe el flujo existente).
  _instalarFetchToken() {
    if (window.__cbviFetchPatched) return;
    window.__cbviFetchPatched = true;
    const _orig = window.fetch.bind(window);
    const self = this;
    window.fetch = function (url, opts) {
      try {
        if (typeof url === 'string' && url.indexOf(URL_BACKEND) === 0 &&
            opts && opts.method && String(opts.method).toUpperCase() === 'POST' &&
            typeof opts.body === 'string') {
          const tok = (self.usuario && self.usuario.idToken) || self._googleIdToken || '';
          const obj = JSON.parse(opts.body);
          if (obj && typeof obj === 'object') {
            let cambio = false;
            if (tok && !obj.idToken) { obj.idToken = tok; cambio = true; }
            // v5.51: pase de 8h (no depende del token de 1h de Google)
            const pase = (self.usuario && self.usuario.pase) || self._pase || '';
            if (pase && !obj.pase) { obj.pase = pase; cambio = true; }
            /* v6.01: FIRMA DEL OPERADOR. El correo admin vive en el celular de la
               guardia y la guardia rota, así que el correo no dice quién operó.
               Acá se inyecta el nombre que la unidad declaró al entrar al Panel,
               y el backend lo guarda en el log de auditoría. Va en el interceptor
               a propósito: así viaja en TODA llamada sin tener que acordarse de
               agregarlo en cada fetch (que es como se cuelan los olvidos). */
            // v6.09: una firma vencida NO puede viajar. Se comprueba acá porque
            // este es el único punto por el que pasan TODAS las llamadas.
            if (self._firmaVencida && self._firmaVencida()) self._borrarFirma();
            const oper = self._operadorSesion || '';
            if (oper && !obj.operador) {
              // Usar la app cuenta como actividad: el reloj de los 30 minutos se
              // reinicia con cada llamada, así que a nadie trabajando se le vence.
              if (self._tocarFirma) self._tocarFirma();
              obj.operador = oper;
              // v6.02: van también cédula y PIN porque el backend NO se cree el
              // nombre: valida el PIN y saca el nombre de Personal_CBVI por cédula.
              obj.operadorCedula = self._operadorCedula || '';
              obj.operadorPin = self._operadorPin || '';
              // v6.03: si se firmó con la llave de comandancia, viaja la llave en
              // vez del PIN, y el backend la registra como excepción.
              if (self._operadorLlave) obj.llaveComandancia = self._operadorLlave;
              cambio = true;
            }
            if (cambio) opts = Object.assign({}, opts, { body: JSON.stringify(obj) });
          }
        }
      } catch (e) { /* nunca romper la petición original */ }

      const p = _orig(url, opts);
      // Detectar "No autorizado" + token vencido → sugerir re-login (sin cortar nada).
      try {
        if (typeof url === 'string' && url.indexOf(URL_BACKEND) === 0) {
          return p.then(function (resp) {
            try {
              if (resp && resp.ok) {
                resp.clone().json().then(function (j) {
                  self._vigilarRespuestaAcceso(j);
                  if (j && j.ok === false && /no autorizado/i.test(j.error || '')) {
                    self._avisarTokenSiExpirado();
                    /* v6.09: si el servidor rechazó por CONTRASEÑA, hay que
                       olvidarla en el acto o queda cacheada y todo lo demás
                       falla en cadena sin volver a preguntarla nunca. Se hace
                       acá, en el interceptor, porque el problema aparecía en las
                       ~20 pantallas que mandan adminPassword y arreglarlas una
                       por una es justo como se cuelan los olvidos.
                       Se excluyen los rechazos por PIN (v6.00 los redacta
                       diciendo "firma con tu usuario y PIN"): ahí la contraseña
                       puede estar perfecta y borrarla sería molestar de gratis. */
                    if (!/\bPIN\b/i.test(String(j.error || ''))) self._olvidarPwdAdmin();
                  }
                }).catch(function () {});
              }
            } catch (e2) {}
            return resp;
          });
        }
      } catch (e3) {}
      return p;
    };
  },

  _avisarTokenSiExpirado() {
    const ahora = Date.now();
    const vencido = !this._googleTokenExp || ahora >= this._googleTokenExp;
    if (!vencido) return; // no era por token; el backend negó por otra razón
    if (this._avisoTokenMostrado) return; // no spamear
    this._avisoTokenMostrado = true;
    try {
      this.toast('Tu sesión expiró. Cierra sesión y vuelve a iniciar sesión para continuar.', 'error');
    } catch (e) {}
    setTimeout(() => { this._avisoTokenMostrado = false; }, 30000);
  },

  async manejarRespuestaGoogle(response) {
    try {
      // Decodificar el JWT (sin verificar firma — Google ya lo firmó).
      // Usa decodificador base64url + UTF-8 (nombres con tildes/Ñ, tokens con - _).
      const payload = this._decodificarJWT(response.credential);

      // v5.48 SEGURIDAD: guardamos el idToken firmado por Google. El backend lo
      // verifica para confirmar la identidad real (anti-suplantación de admin).
      this._googleIdToken = response.credential;
      this._googleTokenExp = (payload.exp ? payload.exp * 1000 : 0); // ms epoch

      // v5.74: limpiar cualquier pase de una sesión ANTERIOR (otra cuenta de
      // Google en el mismo teléfono). Sin esto, el inyector de fetch adjuntaba
      // el pase viejo y el backend (que prefiere pase sobre token) respondía
      // con la identidad de la cuenta anterior → sesiones mezcladas.
      this._pase = '';

      // 1. Buscar perfil LOCAL primero (más rápido)
      const claveBomberoPorCorreo = 'bombero:' + payload.email;
      let perfilGuardado = await DB.obtenerConfig(claveBomberoPorCorreo);

      // 2. Si NO hay perfil local, intentar traerlo del SERVIDOR (sobrevive a borrar caché)
      if (!perfilGuardado || !perfilGuardado.registroCompleto) {
        try {
          this.toast('Buscando tu perfil en el servidor...', 'info');
          const respServ = await fetch(URL_BACKEND, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({ accion: 'obtenerPerfilBombero', email: payload.email })
          });
          const dataServ = await respServ.json();
          if (dataServ.ok && dataServ.perfil && dataServ.perfil.registroCompleto) {
            perfilGuardado = dataServ.perfil;
            // Guardar localmente para próximas veces
            await DB.guardarConfig(claveBomberoPorCorreo, perfilGuardado);
            this.toast('Perfil restaurado del servidor', 'exito');
          }
        } catch (e) {
          console.warn('No se pudo consultar perfil en servidor:', e);
        }
      }

      const usuario = {
        email: payload.email,
        nombre: payload.name || '',
        nombrePila: payload.given_name || '',
        foto: payload.picture || '',
        emailVerificado: payload.email_verified,
        nombreCompleto: perfilGuardado?.nombreCompleto || '',
        grado: perfilGuardado?.grado || '',
        cedula: perfilGuardado?.cedula || '',
        telefono: perfilGuardado?.telefono || '',
        registroCompleto: !!(perfilGuardado && perfilGuardado.registroCompleto),
        idToken: response.credential,            // v5.48: token verificable por el backend
        tokenExp: this._googleTokenExp || 0,
        creadaEn: Date.now()                     // v5.49: para expirar sesión a las 8h
      };

      this.usuario = usuario;
      await DB.guardarConfig('sesion', usuario);

      // v5.51: pedir al backend un "pase" de 8h (no depende del token de 1h de Google).
      // Si falla, no se rompe el login; el admin caería al modo token de 1h.
      // v6.63: emisión del pase con REINTENTOS y motivo VISIBLE. Antes, si esta
      // llamada fallaba (red o token rechazado), el error se tragaba en silencio:
      // el teléfono entraba SIN pase y toda acción de admin/firma decía "Sesión
      // inválida" sin explicar por qué. Ahora reintenta y, si de verdad no puede,
      // lo dice en pantalla con el motivo real (ver _emitirPase / _avisarSesionAdmin).
      const _rp = await this._emitirPase({ accion: 'iniciarSesion', idToken: response.credential });
      if (_rp.accesoPendiente) { await this._mostrarAccesoPendiente(_rp.data); return; }
      if (_rp.ok) {
        this._pase = _rp.data.pase;
        this.usuario.pase = _rp.data.pase;
        // v6.05: el backend ya dice si es admin SEGÚN LA HOJA. Guardarlo es lo
        // que hace que "Agregar administrador" sirva de algo: sin esta línea,
        // la persona agregada nunca veía la zona de administrador.
        if (typeof _rp.data.esAdmin === 'boolean') this.usuario.esAdminSrv = _rp.data.esAdmin;
        // v6.13: escudo del cuerpo → se cachea y repinta el logo al instante.
        if (typeof _rp.data.escudoUrl === 'string') this._aplicarEscudo(_rp.data.escudoUrl);
        this._ultimoErrorPase = '';
        this._ocultarAvisoSesionAdmin();
        await DB.guardarConfig('sesion', this.usuario);
      } else {
        this._ultimoErrorPase = _rp.error || '';
        console.warn('No se pudo emitir el pase:', _rp.error);
        // Solo se avisa si esta cuenta ES admin: a un bombero normal no le afecta
        // (él no hace acciones que exijan el pase de admin).
        if (this.esAdmin()) this._avisarSesionAdmin(_rp.error);
      }

      this.toast(`Bienvenido, ${usuario.nombrePila || usuario.email}`, 'exito');

      // v5.98: tras un login NUEVO también se trae el roster de la hoja
      // (el arranque con sesión ya restaurada lo hace en su propia rama).
      this._cargarRosterDesdeHoja().catch(() => {});
      this._cargarFlota().catch(() => {});   // v6.19: flota lista para el formulario

      if (usuario.registroCompleto) {
        this.actualizarUIUsuario();
        this.irA('pantallaHome');
        await this.actualizarHome();
        // Sincronizar reportes del servidor en segundo plano (tipo Gmail)
        this.sincronizarReportesDesdeServidor().catch(e => console.warn('Sincronización falló:', e));
        // v6.33: subir lo pendiente también tras un login nuevo (ver init).
        if (navigator.onLine) this.sincronizarPendientes(true).catch(() => {});
        if (navigator.onLine) this.sincronizarEDANPendientes(true).catch(() => {});  // v6.67
      } else {
        document.getElementById('saludoRegistro').textContent =
          `${usuario.email} — Complete sus datos para empezar`;
        document.getElementById('reg_nombre').value = usuario.nombre || '';
        this.irA('pantallaRegistroComplemento');
      }

    } catch (err) {
      console.error('Error procesando login:', err);
      document.getElementById('loginErrorBox').style.display = 'block';
      document.getElementById('loginErrorBox').textContent =
        'Error procesando el login. Intente de nuevo.';
    }
  },

  async completarRegistro() {
    const nombre = document.getElementById('reg_nombre').value.trim();
    const grado = document.getElementById('reg_grado').value;
    const cedula = document.getElementById('reg_cedula').value.trim();
    const telefono = document.getElementById('reg_telefono').value.trim();

    if (!nombre || !grado || !cedula || !telefono) {
      this.toast('Llene todos los campos obligatorios', 'error');
      return;
    }

    this.usuario.nombreCompleto = nombre;
    this.usuario.grado = grado;
    this.usuario.cedula = cedula;
    this.usuario.telefono = telefono;
    this.usuario.registroCompleto = true;
    await DB.guardarConfig('sesion', this.usuario);

    // GUARDAR PERFIL POR CORREO (persiste aunque se cierre sesión)
    await this.guardarPerfilBombero();

    this.actualizarUIUsuario();
    this.toast(`Listo, ${this.usuario.nombrePila || String(nombre || '').split(' ')[0]} 🚒`, 'exito');
    this.irA('pantallaHome');
    await this.actualizarHome();
  },

  // Guarda el perfil del bombero asociado a su correo (sobrevive a cerrar sesión + borrar caché)
  async guardarPerfilBombero() {
    if (!this.usuario || !this.usuario.email) return;
    const clave = 'bombero:' + this.usuario.email;
    const perfil = {
      email: this.usuario.email,
      nombreCompleto: this.usuario.nombreCompleto,
      grado: this.usuario.grado,
      cedula: this.usuario.cedula,
      telefono: this.usuario.telefono,
      foto: this.usuario.foto,
      registroCompleto: true,
      ultimaActualizacion: new Date().toISOString()
    };
    // 1. Guardar local
    await DB.guardarConfig(clave, perfil);
    // 2. Guardar también en SERVIDOR (sobrevive a limpiar caché del teléfono)
    try {
      const d = await this._pedir({ accion: 'guardarPerfilBombero', ...perfil }, 30000);
      return !!(d && d.ok);
    } catch (e) {
      console.warn('No se pudo guardar perfil en servidor:', e);
      return false;
    }
  },

  // SINCRONIZACIÓN TIPO GMAIL: descargar del servidor todos los reportes del usuario
  // y reconciliarlos con los locales. Sobrevive a borrar caché del teléfono.
  async sincronizarReportesDesdeServidor() {
    if (!this.usuario || !this.usuario.email) return;
    const correo = this.usuario.email.toLowerCase();
    try {
      const data = await this._pedir({ accion: 'listarMisReportes', email: this.usuario.email });
      if (!data || !data.ok) return;
      const servidor = (data.reportes || []).filter(r => r.id), estan = new Set(servidor.map(r => r.id));
      let nuevos = 0, cambiados = 0, eliminados = 0, porCompletar = 10;   // los incompletos se piden de a pocos por apertura
      for (const s of servidor) {
        const local = await DB.obtenerReporte(s.id);
        if (!local) {
          // Está en el servidor y no en este teléfono: se baja todo (otro dispositivo, o app reinstalada).
          const todo = await this._descargarMiReporteCompleto(s.id);
          await DB.guardarReporte(Object.assign({}, s, todo || {}, { estado: 'enviado', sincronizado: true, _hidratadoServidor: true }));
          nuevos++;
          continue;
        }
        // La app anterior dejaba como "borrador" un reporte ya enviado con solo abrirlo para corregir. Vuelve a "enviado" y lo escrito queda aparte.
        const reabierto = local.estado === 'borrador' && !!local.consecutivo;
        if (local.estado !== 'enviado' && local.estado !== 'eliminado' && !reabierto) continue;   // sin subir: manda el teléfono
        let todo = null;
        if ((local.recursos === undefined || (local._hidratadoServidor && !local.auxCompletos)) && porCompletar > 0) {
          porCompletar--;
          todo = await this._descargarMiReporteCompleto(s.id);
          if (todo && !todo.auxCompletos) porCompletar = 0;   // servidor sin actualizar: no vale la pena seguir pidiendo
        }
        const ahora = await DB.obtenerReporte(s.id);   // mientras se consultaba, la persona pudo corregirlo o enviarlo
        if (!ahora || ahora.estado !== local.estado || this._enUso(s.id)) continue;
        const nuevo = this._unirConServidor(ahora, Object.assign({}, s, todo || {}));
        if (reabierto) nuevo._edicion = { fecha: ahora.fechaModificacion || new Date().toISOString(), datos: Object.assign({}, ahora) };
        if (JSON.stringify(nuevo) === JSON.stringify(ahora)) continue;
        await DB.guardarReporte(nuevo);
        cambiados++;
      }
      // Los que ya no vienen en la lista: se confirma uno por uno antes de marcarlos.
      const faltan = (await DB.listarReportes()).filter(l => l.estado === 'enviado' && l.consecutivo && !estan.has(l.id) && String(l.operadorEmail || '').toLowerCase() === correo);
      for (const l of faltan.slice(0, 5)) {
        const d = await this._pedirMiReporte(l.id);
        if (d && d.ok && !d.reporte && !this._enUso(l.id)) { await this._marcarEliminado(l); eliminados++; }
      }
      if (nuevos) this.toast(nuevos === 1 ? 'Se descargó un reporte del servidor' : 'Se descargaron ' + nuevos + ' reportes del servidor', 'exito');
      if (nuevos || cambiados || eliminados) await this.actualizarHome();
    } catch (e) {
      console.warn('Sincronización falló:', e);
    }
  },

  // Descarga UN reporte propio desde el servidor, con recursos, víctimas y
  // organizaciones (las fotos y firmas no viajan). El backend valida que el email del
  // solicitante coincida con el operadorEmail del reporte.
  // Devuelve el objeto reporte o null si falla.
  async _descargarMiReporteCompleto(idReporte) {
    const d = await this._pedirMiReporte(idReporte);
    return (d && d.ok && d.reporte) || null;
  },

  // null = no hubo respuesta. { ok: true, reporte: null } = el servidor contestó que ya no existe.
  async _pedirMiReporte(idReporte) {
    if (!this.usuario || !this.usuario.email) return null;
    try {
      return await this._pedir({ accion: 'obtenerMiReporteCompleto', email: this.usuario.email, idReporte: idReporte }, 25000);
    } catch (e) { return null; }
  },

  // Junta la copia del teléfono con la del servidor. Manda el servidor (el comandante pudo corregir algo), pero las fotos,
  // las firmas y lo que está a medio escribir son del teléfono.
  _unirConServidor(local, s) {
    const r = Object.assign({}, local, s, { estado: 'enviado', sincronizado: true });
    ['fotos', 'firmas'].forEach(k => { if (local[k] !== undefined) r[k] = local[k]; });
    ['observacionesMando', 'comandanteIncidente'].forEach(k => { if (!s[k] && local[k]) r[k] = local[k]; });   // la base no los tenía antes
    delete r._actualizar;
    return r;
  },

  _enUso(id) {
    return !!(this._syncEnCurso && this._syncEnCurso.has(id)) || (this.pantallaActual === 'pantallaForm' && !!this.reporteActual && this.reporteActual.id === id);
  },

  async _marcarEliminado(r) {
    r.estado = 'eliminado';
    ['_actualizar', '_edicion', 'fotosNuevas', 'firmasNuevas'].forEach(k => delete r[k]);
    await DB.guardarReporte(r);
  },

  // Con el detalle abierto y señal, se trae lo último: número, personal y correcciones del comandante.
  async _refrescarAbierto(r) {
    if (r.estado !== 'enviado' || !navigator.onLine) return;
    const d = await this._pedirMiReporte(r.id), l = d && d.ok ? await DB.obtenerReporte(r.id) : null;
    if (!l || l.estado !== 'enviado' || this._enUso(r.id)) return;
    if (!d.reporte) await this._marcarEliminado(l);
    else {
      const n = this._unirConServidor(l, d.reporte);
      if (JSON.stringify(n) === JSON.stringify(l)) return;
      await DB.guardarReporte(n);
    }
    if (this.pantallaActual === 'pantallaDetalle' && this.reporteActual && this.reporteActual.id === r.id) await this.verDetalle(r.id, true);
  },

  /* v6.05: quién es administrador lo decide la HOJA, no el código.
     Bug reportado por Jeferson ("Agregar administrador está de adorno"): el
     backend YA respondía `esAdmin` en iniciarSesion (Codigo.gs:559, calculado con
     _enAdmins sobre la hoja Administradores) y el front tiraba esa respuesta a la
     basura: le preguntaba a ADMIN_EMAILS, la lista quemada en la línea 8. Por eso
     agregar a alguien escribía la fila en la hoja y no le habilitaba NADA en su
     celular: su app seguía consultando el código.
     ADMIN_EMAILS queda SOLO como respaldo: primer arranque y sin señal (Inírida).
     Sin red no se puede consultar la hoja, y dejar sin Panel al admin por estar
     offline sería peor que el bug. El servidor valida igual en cada acción
     (_enAdmins), así que esto decide únicamente qué se MUESTRA, nunca qué se
     puede hacer: editar esto en el teléfono no otorga ningún permiso real. */
  esAdmin() {
    const email = (this.usuario && this.usuario.email || '').toLowerCase().trim();
    if (!email) return false;
    if (this.usuario && typeof this.usuario.esAdminSrv === 'boolean') return this.usuario.esAdminSrv;
    return ADMIN_EMAILS.map(e => e.toLowerCase()).includes(email);
  },

  actualizarUIUsuario() {
    if (!this.usuario) return;
    const inicial = (this.usuario.nombreCompleto || this.usuario.nombre || this.usuario.email).charAt(0).toUpperCase();

    // Avatar header
    const avatar = document.getElementById('userAvatar');
    if (this.esAdmin()) avatar.classList.add('admin');
    else avatar.classList.remove('admin');

    if (this.usuario.foto) {
      avatar.innerHTML = `<img src="${app._esc(this.usuario.foto)}" alt="">`;
    } else {
      avatar.innerHTML = `<span>${app._esc(inicial)}</span>`;
    }

    // Menú desplegable
    const avatarGrande = document.getElementById('avatarGrande');
    if (this.usuario.foto) {
      avatarGrande.innerHTML = `<img src="${app._esc(this.usuario.foto)}" alt="">`;
    } else {
      avatarGrande.innerHTML = `<span>${app._esc(inicial)}</span>`;
    }
    document.getElementById('menuNombreUsuario').textContent = this.usuario.nombreCompleto || this.usuario.nombre;
    document.getElementById('menuGradoUsuario').textContent =
      (this.usuario.grado || 'Bombero') + ' · ' + NOMBRE_ESTACION;
    document.getElementById('menuCorreoUsuario').textContent = this.usuario.email;
    document.getElementById('menuBadgeAdmin').style.display = this.esAdmin() ? 'inline-block' : 'none';
  },

  toggleUserMenu() {
    const m = document.getElementById('userMenu');
    if (m.classList.contains('visible')) { this.cerrarUserMenu(); return; }
    // v6.34: al abrir, cancelar un cierre en curso y limpiar la clase de salida.
    if (m._tCerrar) { clearTimeout(m._tCerrar); m._tCerrar = null; }
    m.classList.remove('cbvi-cerrando');
    m.classList.add('visible');
  },

  cerrarUserMenu() {
    const m = document.getElementById('userMenu');
    if (!m || !m.classList.contains('visible')) return;
    this._animarCierre(m, () => m.classList.remove('visible'));   // v6.34: cierre animado
  },

  // ==================== TEMA DE DISEÑO (v5.88) ====================
  // Dos diseños: 'original' (clásico CBVI) y 'apple' (Minimalista). La
  // elección vive en localStorage del dispositivo (NO se sube al servidor)
  // y también se aplica en el <head> antes de pintar la página (anti-flash).
  // La estética cambia SOLO por CSS ([data-theme] + variables) — ninguna
  // pantalla, flujo ni dato se toca. Riesgo funcional: cero.
  _temaGuardado() {
    try {
      const t = localStorage.getItem('cbvi_tema');
      return (t === 'apple' || t === 'campo') ? t : 'original';
    } catch (e) { return 'original'; }
  },

  aplicarTema(tema, silencioso = false) {
    const t = (tema === 'apple' || tema === 'campo') ? tema : 'original';
    try { localStorage.setItem('cbvi_tema', t); } catch (e) {}
    document.documentElement.setAttribute('data-theme', t);
    // Color de la barra de estado del teléfono acorde al tema activo
    const metaTema = document.getElementById('metaThemeColor');
    if (metaTema) metaTema.setAttribute('content', t === 'apple' ? '#f5f5f7' : '#16223f');
    this._sincronizarUITema();
    if (!silencioso) {
      this.toast(t === 'apple' ? '🍎 Diseño Minimalista activado' : (t === 'campo' ? '☀️ Diseño Campo activado' : '🚒 Diseño Original activado'), 'exito');
    }
  },

  // Marca el botón activo en AMBOS selectores (menú de usuario y Configuración)
  _sincronizarUITema() {
    const t = this._temaGuardado();
    document.querySelectorAll('[data-tema-opcion]').forEach(btn => {
      btn.classList.toggle('activo', btn.getAttribute('data-tema-opcion') === t);
    });
  },

  // v5.89: barra de navegación inferior. Se OCULTA en login/registro y en
  // pantallas de formulario/detalle (esas ya tienen sus propios botones
  // flotantes abajo y la barra estorbaría). Se MARCA el ítem de la sección
  // activa. Si la barra no existe (HTML viejo), no hace nada — nunca rompe.
  _actualizarBottomNav(pantallaId) {
    const barra = document.getElementById('bottomNav');
    if (!barra) return;
    const OCULTA_EN = ['pantallaLogin', 'pantallaAccesoPendiente', 'pantallaRegistroComplemento', 'pantallaForm', 'pantallaDetalle', 'pantallaEDANForm'];
    barra.classList.toggle('oculta', OCULTA_EN.indexOf(pantallaId) !== -1);
    const SECCION = {
      pantallaHome: 'home', pantallaActividades: 'actividad',
      pantallaListaActividades: 'registros', pantallaDetalleActividad: 'registros',
      pantallaConfig: 'config'
    };
    const activa = SECCION[pantallaId] || '';
    barra.querySelectorAll('[data-nav]').forEach(btn => {
      btn.classList.toggle('activo', btn.getAttribute('data-nav') === activa);
    });
  },

  async cerrarSesion() {
    // Cerrar el menú primero para que la confirmación se vea bien
    this.cerrarUserMenu();
    // v5.64: window.confirm() falla en silencio en el APK (WebView Android) —
    // se usa el modal propio (this.confirmar), igual que en el resto de la app.
    const ok = await this.confirmar('¿Cerrar sesión?', 'Los reportes ya enviados al servidor seguirán disponibles cuando vuelva a iniciar sesión. Los borradores locales no enviados se mantendrán en este dispositivo.');
    if (!ok) return;

    try {
      await DB.guardarConfig('sesion', null);
      await DB.guardarConfig('asistencia_personal', null);
      // Limpiar reportes ENVIADOS del usuario actual (los descargará del servidor al volver a entrar)
      // Mantenemos los borradores y pendientes (no se han subido aún)
      if (this.usuario && this.usuario.email) {
        const todos = await DB.listarReportes();
        const emailUsuario = this.usuario.email.toLowerCase();
        for (const r of todos) {
          // Borrar reportes enviados del usuario actual
          // (porque están en el servidor y se redescargarán al iniciar sesión)
          if ((r.estado === 'enviado' || r.estado === 'eliminado') && !r._edicion &&
              r.operadorEmail &&
              r.operadorEmail.toLowerCase() === emailUsuario) {
            try { await DB.eliminarReporte(r.id); } catch (e) { /* ignore */ }
          }
        }
      }
    } catch (e) {
      console.error('Error borrando sesión:', e);
    }
    this.usuario = null;

    // Avisar a Google que no auto-seleccione esta cuenta
    try {
      if (typeof google !== 'undefined' && google.accounts && google.accounts.id) {
        google.accounts.id.disableAutoSelect();
      }
    } catch (e) {}

    // Forzar recarga limpia (con timestamp para evitar cache)
    location.replace(location.pathname + '?t=' + Date.now());
  },

  // ==================== CONFIG ====================
  async cargarConfig() {
    const cfg = await DB.obtenerConfig('app');
    if (cfg) this.config = { ...this.config, ...cfg };
    // SIEMPRE forzar la URL hardcoded (los bomberos no pueden cambiarla)
    this.config.urlBackend = URL_BACKEND;

    const set = (id, val) => { const el = document.getElementById(id); if (el) el.value = val ?? ''; };
    set('cfg_url_backend', this.config.urlBackend);
    set('cfg_token', this.config.token);
    set('cfg_proximo_numero', this.config.proximoNumero || 1);
    set('cfg_prefijo', this.config.prefijo || 'RE');
    // v5.88: reflejar el tema activo en el selector de Configuración
    this._sincronizarUITema();
  },

  async guardarConfig() {
    let enServidor = true;
    // Datos del usuario (todos pueden editar los suyos)
    if (this.usuario) {
      this.usuario.nombreCompleto = document.getElementById('cfg_perfil_nombre').value.trim();
      this.usuario.grado = document.getElementById('cfg_perfil_grado').value.trim();
      this.usuario.cedula = document.getElementById('cfg_perfil_cedula').value.trim();
      this.usuario.telefono = document.getElementById('cfg_perfil_telefono').value.trim();
      await DB.guardarConfig('sesion', this.usuario);
      // También actualizar el perfil persistente por correo
      enServidor = await this.guardarPerfilBombero();
      this.actualizarUIUsuario();
    }

    // URL del backend está HARDCODEADA — siempre se usa la del código
    this.config.urlBackend = URL_BACKEND;
    this.config.token = document.getElementById('cfg_token').value.trim();

    // Solo admin puede cambiar consecutivo
    if (this.esAdmin()) {
      this.config.proximoNumero = +document.getElementById('cfg_proximo_numero').value || 1;
      // v6.44: mismo filtro que el backend (_prefijoSeguro) — solo letras/dígitos, máx 6.
      this.config.prefijo = document.getElementById('cfg_prefijo').value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || 'RE';
    }

    await DB.guardarConfig('app', this.config);
    if (enServidor) this.toast('Configuración guardada', 'exito');
    else this.toast('Quedó guardada en este teléfono, pero no llegó al servidor. Vuelva a guardar cuando tenga señal.', 'error');
  },

  // ==================== NAVEGACIÓN ====================
  irA(pantallaId, sinHistorial = false) {
    // v5.64 (BUG 3): pill "Abriendo.../Cerrando..." — atras() marca _yendoAtras
    // antes de llamar aquí, así distinguimos ir hacia adelante de volver.
    if (this._yendoAtras) { this._flashAccion('Cerrando...'); this._veloCierre(); this._yendoAtras = false; }
    else { this._flashAccion('Abriendo...'); }

    if (this.pantallaActual === 'pantallaForm' && pantallaId !== 'pantallaForm') this._dejarEdicionAdmin();
    if (!sinHistorial && this.pantallaActual !== pantallaId) {
      // Solo guardamos en historial las pantallas principales
      if (['pantallaHome', 'pantallaForm', 'pantallaDetalle', 'pantallaConfig', 'pantallaEDAN'].includes(this.pantallaActual)) {
        this.pilaPantallas.push(this.pantallaActual);
      }
    }

    document.querySelectorAll('.pantalla').forEach(p => p.classList.remove('activa'));
    /* v6.11: el reflow que faltaba. El remove y el add ocurren en la MISMA tarea
       síncrona, así que el navegador nunca recalcula el estilo con la clase
       ausente: si el destino es la pantalla que YA estaba activa, cbviFadeIn no
       se vuelve a reproducir. Mismo problema y misma solución que _veloCierre. */
    const _pantallaDestino = document.getElementById(pantallaId);
    void _pantallaDestino.offsetWidth;
    _pantallaDestino.classList.add('activa');
    this.pantallaActual = pantallaId;
    window.scrollTo(0, 0);
    // v5.89: actualizar la barra inferior SIEMPRE (incluido el early-return
    // del login, que es justo donde debe quedar oculta).
    this._actualizarBottomNav(pantallaId);

    const header = document.getElementById('header');
    const btnVolver = document.getElementById('btnVolver');

    if (pantallaId === 'pantallaLogin' || pantallaId === 'pantallaAccesoPendiente' || pantallaId === 'pantallaRegistroComplemento') {
      header.style.display = 'none';
      return;
    }
    header.style.display = 'flex';

    // Llenar configuración con datos del usuario actual
    if (pantallaId === 'pantallaListaActividades') { this.cargarListaActividades(); }
    if (pantallaId === 'pantallaAsistencia') { this.cargarPantallaAsistencia(); }
    if (pantallaId === 'pantallaOperatividad') { this.cargarOperatividad(); }
    if (pantallaId === 'pantallaDeudores') { this.cargarPantallaDeudores(); }
    if (pantallaId === 'pantallaForm') { this._pasosIniciar(); }
    if (pantallaId === 'pantallaMapa') { this.cargarPantallaMapa(); }
    if (pantallaId === 'pantallaAcercaDe') { this._pintarAcercaDe(); }
    if (pantallaId === 'pantallaEDAN') { this.cargarListaEDAN(); }       // v6.67
    if (pantallaId === 'pantallaEDANForm') { this._edanRender(); }       // v6.67
    if (pantallaId === 'pantallaConfig' && this.usuario) {
      document.getElementById('cfg_perfil_nombre').value = this.usuario.nombreCompleto || this.usuario.nombre || '';
      document.getElementById('cfg_perfil_grado').value = this.usuario.grado || '';
      document.getElementById('cfg_perfil_cedula').value = this.usuario.cedula || '';
      document.getElementById('cfg_perfil_correo').value = this.usuario.email || '';
      document.getElementById('cfg_perfil_telefono').value = this.usuario.telefono || '';
      // Mostrar zona admin solo si es administrador
      document.getElementById('zonaAdmin').style.display = this.esAdmin() ? 'block' : 'none';
    }

    if (pantallaId === 'pantallaHome') {
      btnVolver.style.display = 'none';
      document.getElementById('headerTitulo').textContent = 'CBVI Reportes';
      this.actualizarHome();
      this._ofrecerTour();   // v6.15: recorrido de bienvenida, una sola vez
    } else {
      btnVolver.style.display = 'inline-block';
      btnVolver.onclick = () => this.atras();
      const titulos = {
        pantallaForm: 'Registro de Incidente',
        pantallaDetalle: 'Detalle del Incidente',
        pantallaConfig: 'Configuración',
        pantallaActividades: '🎯 Nueva Actividad',
        pantallaListaActividades: '📋 Actividades',
        pantallaDetalleActividad: '🎯 Detalle Actividad',
        pantallaAsistencia: '📅 Asistencia',
        pantallaOperatividad: '📊 Operatividad',
        pantallaDeudores: '⚠️ Ver Deudores',
        pantallaMapa: '🗺️ Mapa de Emergencias',
        pantallaAcercaDe: 'ℹ️ Acerca de',
        pantallaEDAN: 'EDAN',
        pantallaEDANForm: 'Evaluación EDAN'
      };
      document.getElementById('headerTitulo').textContent = titulos[pantallaId] || 'CBVI Reportes';
    }
  },

  /* v6.33 — RED DE SEGURIDAD AL SALIR (pérdida de datos).
     Antes SOLO el formulario de emergencia avisaba al salir. Asistencia y
     Actividad —las tareas más repetidas— descartaban en silencio todo el
     marcado/carga en memoria con un toque en "Volver" o el botón físico Atrás:
     marcar 30 personas y salir sin querer = todo perdido. Estas pantallas viven
     en memoria (_asistRegistros, _actPersonal…) y no se guardan hasta pulsar su
     propio botón Guardar/Registrar. */
  _hayCambiosSinGuardar() {
    if (this.pantallaActual === 'pantallaForm') {
      if (this._modoEdicionAdmin) return { titulo: 'Salir sin guardar', mensaje: 'Si sale ahora, los cambios de este reporte se pierden. ¿Salir?' };
      if (this._edicionAparte) return this._textoEdicion(this.leerFormulario()) === this._edicionBase ? null : { titulo: 'Cambios sin enviar',
        mensaje: 'Quedan guardados en este teléfono, pero todavía no se han enviado. Para seguir, abra el reporte y toque Editar. ¿Salir?' };
      return this._formVacio() ? null : { titulo: 'Salir del reporte', mensaje: 'Lo escrito queda como borrador en este teléfono. Todavía no se ha enviado. ¿Salir?' };
    }
    if (this.pantallaActual === 'pantallaAsistencia' && this._asistDirty) {
      return { titulo: 'Salir sin guardar',
        mensaje: 'La asistencia no se ha guardado y este teléfono no pudo guardar la copia. Si sale, se pierde lo que marcó. ¿Salir?' };
    }
    if (this.pantallaActual === 'pantallaActividades' && this._actividadTieneDatos()) {
      return { titulo: 'Salir sin guardar',
        mensaje: '¿Salir de la Actividad? Se perderá lo que registraste. Usa "Registrar Actividad" primero.' };
    }
    return null;
  },

  // Actividad "con datos" = contenido real sin guardar. Se calcula al salir (el
  // formulario arranca vacío y se limpia al guardar), sin flag por cada cambio.
  _actividadTieneDatos() {
    if ((this._actPersonal || []).length || (this._actRecursos || []).length) return true;
    const f = this._actFotos || {};
    if (f.inicio || f.medio || f.fin || f.f4 || f.f5 || f.f6 || this._atencionesParaEnviar().length) return true;
    const desc = document.getElementById('actDescripcion');
    const nov = document.getElementById('actNovedades');
    return !!((desc && desc.value.trim()) || (nov && nov.value.trim()) || ['actTipo', 'actLugar', 'actHoraInicio'].some(id => (document.getElementById(id) || {}).value));
  },

  async _confirmarSalidaSiSucio() {
    // v6.67: el EDAN no pregunta: guarda lo escrito como borrador local y sale.
    if (this.pantallaActual === 'pantallaEDANForm') return this._edanSalir();
    const g = this._hayCambiosSinGuardar();
    if (!g) return true;
    if (this.pantallaActual === 'pantallaActividades' && await this._actGuardarBorrador()) {
      this.toast('La actividad quedó como borrador en este teléfono. Todavía no se ha registrado.', 'info');
      return true;
    }
    if (this.pantallaActual === 'pantallaAsistencia' && await this._asistGuardarBorrador()) {
      this.toast('La asistencia del ' + this._fechaCorta(this._asistCargada) + ' quedó en este teléfono. Todavía no se ha guardado en el sistema.', 'info');
      return true;
    }
    const sale = await this.confirmar(g.titulo, g.mensaje);
    if (sale && this.pantallaActual === 'pantallaForm') await this._autoguardarBorrador();
    return sale;
  },

  /* Los botones "← Volver" de Asistencia/Actividad llaman a esto (antes iban
     directo a irA('pantallaHome'), saltándose cualquier aviso). El "←" del
     header y el botón físico Atrás ya pasan por atras(), que tiene el mismo guard. */
  async volverDesde(destino) {
    if (!(await this._confirmarSalidaSiSucio())) return;
    this._yendoAtras = true;
    this.irA(destino || 'pantallaHome', true);
  },

  async atras() {
    if (this.pantallaActual === 'pantallaForm' && this._pasosActivo && this._pasosAtras()) return;
    // v6.33: red de seguridad unificada (formulario + asistencia + actividad).
    if (!(await this._confirmarSalidaSiSucio())) return;

    if (this.pilaPantallas.length > 0) {
      const anterior = this.pilaPantallas.pop();
      this._yendoAtras = true;
      this.irA(anterior, true);
    } else {
      this._yendoAtras = true;
      this.irA('pantallaHome', true);
    }
  },

  configurarBotonAtrasMovil() {
    // Manejar el botón Atrás del navegador y del celular
    history.pushState({ pantalla: 'inicio' }, '');
    window.addEventListener('popstate', (e) => {
      // v6.31: el botón Atrás del celular cierra el tour antes que cualquier
      // otra cosa (no tiene sentido navegar atrás de verdad con el tour
      // encima tapando la app).
      if (this._tourActivo) {
        this._cerrarTour();
        history.pushState({ pantalla: this.pantallaActual }, '');
        return;
      }
      if (this._avisoEnvio) {   // mientras sube, Atrás no saca de la app
        history.pushState({ pantalla: this.pantallaActual }, '');
        return;
      }
      if (this._visorFoto) {
        this._cerrarFotoRep();
        history.pushState({ pantalla: this.pantallaActual }, '');
        return;
      }
      // La ventana de más arriba se cancela; si obliga a elegir entre dos cosas, se queda como está.
      const abierta = [...document.querySelectorAll('.cbvi-modal-js, #_domModal')].filter(m => !m._cerrando).pop();
      if (abierta) {
        const cerrar = [...abierta.querySelectorAll('button')].find(b => /^(cancelar|cerrar|volver|ahora no)\b/i.test((b.textContent.trim() || b.getAttribute('aria-label') || '')));
        if (cerrar) cerrar.click();
        history.pushState({ pantalla: this.pantallaActual }, '');
        return;
      }
      if (this._mapaPin) {
        this._cerrarMapaPin();
        history.pushState({ pantalla: this.pantallaActual }, '');
        return;
      }
      // Cerrar menús/modales primero
      const userMenu = document.getElementById('userMenu');
      if (userMenu.classList.contains('visible')) {
        userMenu.classList.remove('visible');
        history.pushState({ pantalla: this.pantallaActual }, '');
        return;
      }
      const modalConfirmar = document.getElementById('modalConfirmar');
      if (modalConfirmar.classList.contains('visible')) {
        this.cerrarModal();
        history.pushState({ pantalla: this.pantallaActual }, '');
        return;
      }
      const modalFoto = document.getElementById('modalFotoOpciones');
      if (modalFoto.classList.contains('visible')) {
        modalFoto.classList.remove('visible');
        history.pushState({ pantalla: this.pantallaActual }, '');
        return;
      }
      // v5.86: si el Mapa de Emergencias está en pantalla completa, el botón
      // Atrás del celular la cierra primero (no debe sacar al admin de la
      // pantalla del mapa de un solo toque).
      const mapaWrap = document.getElementById('mapaWrap');
      if (mapaWrap && mapaWrap.classList.contains('mapa-fullscreen')) {
        this._toggleMapaFullscreen(false);
        history.pushState({ pantalla: this.pantallaActual }, '');
        return;
      }

      // Si está en login, dejar que el navegador haga su acción
      if (this.pantallaActual === 'pantallaLogin' || this.pantallaActual === 'pantallaAccesoPendiente' || this.pantallaActual === 'pantallaRegistroComplemento') {
        return;
      }

      // Si está en home, preguntar antes de cerrar.
      // confirm() NATIVO no funciona en el APK/WebView Android (devuelve false
      // en silencio) → usamos el modal propio de la app.
      if (this.pantallaActual === 'pantallaHome') {
        this.confirmar('¿Cerrar la app?', 'Se cerrará la aplicación. Los reportes ya enviados quedan guardados en el servidor.')
          .then(ok => {
            if (ok) { history.back(); }                                 // salir
            else { history.pushState({ pantalla: 'pantallaHome' }, ''); } // quedarse
          });
        return;
      }

      // En cualquier otra pantalla, ir atrás
      this.atras();
      history.pushState({ pantalla: this.pantallaActual }, '');
    });
  },

  // ==================== HOME ====================
  async actualizarHome() {
    // v5.63 (BUG 10): widget de sanciones para admins (no bloquea el Home)
    this._cargarWidgetSanciones().catch(() => {});
    this._cargarWidgetSolicitudes().catch(() => {});
    let reportes = await DB.listarReportes();
    // FILTRO POR CORREO: cada bombero solo ve SUS propios reportes
    // Identificamos por operadorEmail (el correo con que se creó el reporte)
    if (this.usuario && this.usuario.email) {
      reportes = reportes.filter(r => {
        // Reportes legacy sin email se atribuyen al usuario actual la primera vez
        if (!r.operadorEmail) return true;
        return r.operadorEmail.toLowerCase() === this.usuario.email.toLowerCase();
      });
    }
    // v6.38: los totales SUBEN desde 0 (count-up) en vez de aparecer secos.
    this._countUp(document.getElementById('statTotal'), reportes.filter(r => r.estado !== 'eliminado').length);
    this._countUp(document.getElementById('statPendientes'), reportes.filter(r => r.estado === 'pendiente').length);
    this._countUp(document.getElementById('statEnviados'), reportes.filter(r => r.estado === 'enviado').length);
    this._avisoPendientes(reportes.filter(r => r.estado === 'pendiente').length);
    this._pintarResumenHome(reportes.filter(r => r.estado === 'pendiente').length);

    const lista = document.getElementById('listaReportes');
    if (reportes.length === 0) {
      lista.innerHTML = `
        <div class="vacio-estado empty-state">
          <div class="icono"><svg class="empty-art" viewBox="0 0 128 96" aria-hidden="true" focusable="false"><use href="#empty-report" xlink:href="#empty-report" xmlns:xlink="http://www.w3.org/1999/xlink"></use></svg></div>
          <div>No hay reportes aún</div>
          <div style="font-size: 12px; margin-top: 4px;">Toque "Nuevo incidente" para empezar</div>
        </div>`;
      return;
    }
    const visibles = this._reportesVisiblesHome(reportes);
    lista.innerHTML = visibles.map(r => {
      const tipos = (r.clasificacion || []).slice(0, 2).join(', ') || 'Sin clasificar';
      const fecha = new Date(r.fechaCreacion).toLocaleDateString('es-CO', { day: '2-digit', month: 'short' }) + ', ' + this._fechaHora24(r.fechaCreacion).slice(-5);
      // v6.44 (I5): consecutivo y clasificación llegan del servidor (listarMisReportes) —
      // el consecutivo lo arma el backend con un prefijo que MANDA EL CLIENTE. Nada
      // que venga de otra persona va crudo a innerHTML.
      return `
        <div class="reporte-item ${this._esc(r.estado)}" data-id="${app._esc(r.id)}" onclick="app.verDetalle(this.dataset.id)">
          <div class="info">
            <div class="consec">${this._esc(r.consecutivo || 'Sin asignar')}</div>
            <div class="desc">${this._pictoSvg(r.clasificacion)} ${this._esc(tipos)}</div>
            <div class="fecha">${fecha}</div>${r._edicion && this.puedeEditarReporte(r).permitido ? '<div class="sin-enviar">Tiene cambios sin enviar</div>' : ''}
          </div>
          <span class="badge ${this._esc(r.estado)}">${this.etiquetaEstado(r.estado)}</span>
        </div>`;
    }).join('') + this._botonRecientesHome(reportes.length, visibles.length);
  },

  /* Lo que falta enviar nunca se esconde; el resto se completa con lo más reciente. */
  _reportesVisiblesHome(reportes) {
    if (this._homeVerTodos) return reportes.slice(0, 20);
    const vistos = new Set(reportes.filter(r => r.estado !== 'enviado').map(r => r.id));
    for (const r of reportes) {
      if (vistos.size >= 3) break;
      vistos.add(r.id);
    }
    return reportes.filter(r => vistos.has(r.id));
  },

  _botonRecientesHome(total, visibles) {
    if (this._homeVerTodos) return total > 3 ? '<button type="button" class="home-ver-mas" onclick="app._alternarRecientesHome()">Ver menos</button>' : '';
    if (total <= visibles) return '';
    return `<button type="button" class="home-ver-mas" onclick="app._alternarRecientesHome()">${total > 20 ? 'Ver los últimos 20' : 'Ver los ' + total + ' incidentes'}</button>`;
  },

  _alternarRecientesHome() {
    this._homeVerTodos = !this._homeVerTodos;
    return this.actualizarHome();
  },

  _pintarResumenHome(pendientes) {
    const home = document.getElementById('pantallaHome');
    if (home && home.classList) home.classList.toggle('home-es-admin', this.esAdmin());
    const num = document.getElementById('statPendientes');
    const tarjeta = num && num.closest ? num.closest('.stat-card') : null;
    if (tarjeta) tarjeta.classList.toggle('hay', pendientes > 0);
  },

  _avisoPendientes(n) {
    const aviso = document.getElementById('homePendientes'), p = aviso && aviso.querySelector('p');
    if (!p) return;
    aviso.hidden = !n;
    if (n) p.textContent = n === 1 ? 'Hay un reporte sin enviar. Está en este teléfono y se envía al tener señal.' : 'Hay ' + n + ' reportes sin enviar. Están en este teléfono y se envían al tener señal.';
  },

  etiquetaEstado(estado) {
    return { borrador: 'Borrador', pendiente: 'Pendiente', enviado: 'Enviado', eliminado: 'Eliminado' }[estado] || this._esc(estado);
  },

  // ═══ v5.63 (BUG 10): widget "Sanciones pendientes" en el Home (solo admin) ═══
  // Recuerda a los admins qué unidades deben horas SIN tener que entrar a
  // Asistencia. Falla en silencio si no hay conexión (no molesta al bombero).
  async _cargarWidgetSanciones() {
    const cont = document.getElementById('homeSanciones');
    if (!cont) return;
    if (!navigator.onLine) { cont.style.display = 'none'; return; }
    // v5.94: la unidad NO admin que tenga deuda ve ÚNICAMENTE su propia sanción
    // (no la de los demás). El admin sigue viendo el listado completo.
    if (!this.esAdmin()) { return this._cargarWidgetMiSancion(cont); }
    try {
      const resp = await fetch(URL_BACKEND, {
        method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ accion: 'listarSanciones', adminEmail: this.usuario ? this.usuario.email : '' })
      });
      const data = await resp.json();
      if (!data.ok) { cont.style.display = 'none'; return; }
      const sanc = (data.sanciones || []).filter(s => Number(s.horasPendientes) > 0 && !s.retirado);
      if (!sanc.length) { cont.style.display = 'none'; return; }
      sanc.sort((a,b) => Number(b.horasPendientes) - Number(a.horasPendientes));
      const enDesercion = sanc.filter(s => s.tipoAlerta === 'DESERCION' || s.tipoAlerta === 'RETIRO').length;
      cont.innerHTML = '<button type="button" class="home-alerta" onclick="app.abrirDeudores()"><span class="home-alerta-ic" aria-hidden="true"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/></svg></span>'
        + '<span class="home-alerta-tx"><strong>' + sanc.length + (sanc.length === 1 ? ' unidad' : ' unidades') + ' con horas de sanción</strong>'
        + '<small>' + (enDesercion ? enDesercion + ' en deserción. ' : '') + 'Toque para ver quiénes deben</small></span></button>';
      cont.style.display = 'block';
    } catch (e) { cont.style.display = 'none'; }
  },

  // ═══ v5.94: sanción propia para la unidad (NO admin) ═══
  // Muestra en el Inicio SOLO la deuda de quien está en sesión — nunca la de
  // los demás. La identidad se verifica en el backend con el pase firmado
  // (no con el email declarado), así que nadie puede pedir la de otro.
  async _cargarWidgetMiSancion(cont) {
    try {
      const resp = await fetch(URL_BACKEND, {
        method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ accion: 'miSancion', pase: this._pase || '', idToken: this._googleIdToken || '' })
      });
      const data = await resp.json();
      if (!data.ok || !data.sancion || Number(data.sancion.horasPendientes) <= 0) { cont.style.display = 'none'; return; }
      this._miSancionCache = data;
      const s = data.sancion;
      const badge =
        (s.tipoAlerta === 'DESERCION' || s.tipoAlerta === 'RETIRO') ? '<span style="background:#c00;color:#fff;border-radius:4px;padding:1px 6px;font-size:10px;font-weight:700;margin-left:6px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M6 17h12l-1-8a5 5 0 0 0-10 0zM4 20h16M12 2v2M3 8l2 1M21 8l-2 1"/></svg> DESERCIÓN</span>'
        : (s.tipoAlerta === 'LLAMADO_ESCRITO') ? '<span style="background:#e65100;color:#fff;border-radius:4px;padding:1px 6px;font-size:10px;font-weight:700;margin-left:6px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M6 3h8l4 4v14H6zM14 3v5h5M9 13h6M9 17h6"/></svg> ESCRITO</span>'
        : (s.tipoAlerta === 'LLAMADO_VERBAL') ? '<span style="background:#ff9800;color:#fff;border-radius:4px;padding:1px 6px;font-size:10px;font-weight:700;margin-left:6px;">🗣️ VERBAL</span>'
        : '';
      cont.innerHTML =
        '<div onclick="app.abrirMiSancion()" style="background:#fff5f5;border:1px solid #ffcdd2;border-left:4px solid #c00;border-radius:12px;padding:12px 14px;margin:12px 0;cursor:pointer;">'
        + '<div style="font-weight:700;color:#c00;font-size:14px;margin-bottom:4px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/></svg> Tienes ' + app._esc(String(s.horasPendientes)) + ' horas de sanción pendientes' + badge + '</div>'
        + '<div style="font-size:12px;color:#c00;">Toca para ver de qué domingos vienen <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m9 5 7 7-7 7"/></svg></div>'
        + '</div>';
      cont.style.display = 'block';
    } catch (e) { cont.style.display = 'none'; }
  },

  // v5.94: detalle en solo lectura de la deuda propia (modal, sin diálogos
  // nativos — I4). Usa lo ya traído por _cargarWidgetMiSancion.
  abrirMiSancion() {
    const data = this._miSancionCache;
    if (!data || !data.sancion) return;
    const s = data.sancion;
    const faltas = data.faltas || [];
    const filas = faltas.length
      ? faltas.map(f =>
          '<div style="display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #ffe0e0;font-size:13px;">'
          + '<span style="font-weight:600;white-space:nowrap;">' + app._esc(f.fecha || '-') + '</span>'
          + '<span style="color:#555;text-align:right;">' + app._esc(f.tema || '(sin tema)') + '</span>'
          + '</div>').join('')
      : '<div style="color:#777;font-style:italic;padding:8px 0;">No hay domingos sin excusa registrados para ti.</div>';
    const modal = document.createElement('div');
    modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.55);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;';
    modal.className = 'cbvi-modal-js';   // v6.11: sin esto ninguna regla CSS lo alcanza
    modal.innerHTML = '<div style="background:#fff;border-radius:16px;padding:20px;max-width:420px;width:100%;max-height:80vh;overflow:auto;box-shadow:0 8px 32px rgba(0,0,0,0.3);">'
      + '<div style="font-size:16px;font-weight:800;color:#c00;text-align:center;margin-bottom:4px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/></svg> Mi sanción</div>'
      + '<div style="text-align:center;font-size:14px;color:#333;margin-bottom:12px;">Debes <b style="color:#c00;">' + app._esc(String(s.horasPendientes)) + ' horas</b></div>'
      + '<div style="font-size:12px;color:#666;margin-bottom:6px;">Domingos sin excusa que generaron tu deuda:</div>'
      + filas
      + '<div style="font-size:11px;color:#888;margin-top:12px;line-height:1.5;">La deuda se duplica cada domingo que pase sin cumplir tus horas (tope 32h). Cumplir las horas a tiempo es lo único que la detiene. Si ves un error, avisa al administrador.</div>'
      + '<button id="_miSancCerrar" style="margin-top:14px;width:100%;padding:12px;background:#c0392b;color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:14px;">Cerrar</button>'
      + '</div>';
    document.body.appendChild(modal);
    const cerrar = () => { if (modal.parentNode) app._cerrarModalJS(modal); };
    document.getElementById('_miSancCerrar').onclick = cerrar;
    modal.onclick = (ev) => { if (ev.target === modal) cerrar(); };
  },

  // ═══ v5.63 (BUG 9): renovación automática del pase de sesión ═══
  // El pase de 30 días solo se pedía UNA vez al hacer login con Google. Si esa
  // petición fallaba (mala señal) o el pase vencía, el admin quedaba con el
  // token de Google de 1h → "cierra y vuelve a iniciar sesión" constante.
  // Ahora, al abrir la app: se renueva el pase usando el pase vigente (el
  // backend acepta pase válido) o el token de Google si aún sirve.
  // v6.63: pide el pase al backend con hasta 3 intentos (una red mala no debe
  // dejar al admin sin sesión). Devuelve { ok:true, data } o { ok:false, error }
  // con el MOTIVO real (error del backend, HTTP o excepción) para poder mostrarlo.
  async _emitirPase(body) {
    let ultimo = 'desconocido';
    for (let intento = 1; intento <= 3; intento++) {
      try {
        const resp = await fetch(URL_BACKEND, {
          method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(body)
        });
        if (!resp.ok) { ultimo = 'HTTP ' + resp.status; }
        else {
          const data = await resp.json();
          if (data && data.ok && data.pase) return { ok: true, data: data };
          if (data && (data.codigo === 'ACCESO_PENDIENTE' || data.codigo === 'ACCESO_REVOCADO')) return { ok: false, accesoPendiente: true, data: data, error: data.error };
          ultimo = (data && data.error) ? data.error : 'el servidor respondió sin pase';
        }
      } catch (e) { ultimo = (e && e.message) ? e.message : 'sin conexión'; }
      if (intento < 3) { await new Promise(r => setTimeout(r, 1200 * intento)); }
    }
    return { ok: false, error: ultimo };
  },

  // v6.63: aviso persistente y legible cuando la sesión de admin NO quedó activa.
  // Reemplaza el "se traga el error en silencio" que dejaba al admin creyendo que
  // había entrado. Usa textContent (I5): el motivo viene del backend, nunca a innerHTML.
  _avisarSesionAdmin(motivo) {
    try {
      let b = document.getElementById('cbviAvisoSesion');
      if (!b) {
        b = document.createElement('div');
        b.id = 'cbviAvisoSesion';
        b.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:10000;background:#b91c1c;color:#fff;padding:12px 14px;font-size:13px;line-height:1.45;box-shadow:0 2px 10px rgba(0,0,0,.35);text-align:center;';
        document.body.appendChild(b);
      }
      b.textContent = '';
      const t = document.createElement('div');
      t.textContent = '⚠️ Tu sesión de administrador no quedó activa en este dispositivo, por eso "Firmar" falla. Motivo: ' + (motivo || 'desconocido');
      const fila = document.createElement('div');
      fila.style.cssText = 'margin-top:8px;display:flex;gap:8px;justify-content:center;';
      const bR = document.createElement('button');
      bR.textContent = 'Reintentar';
      bR.style.cssText = 'padding:6px 16px;background:#fff;color:#b91c1c;border:none;border-radius:6px;font-weight:700;cursor:pointer;';
      bR.onclick = () => { bR.textContent = 'Reintentando…'; bR.disabled = true; app._renovarPaseSesion(true); };
      const bS = document.createElement('button');
      bS.textContent = 'Cerrar sesión y reingresar';
      bS.style.cssText = 'padding:6px 16px;background:transparent;color:#fff;border:1px solid #fff;border-radius:6px;font-weight:700;cursor:pointer;';
      bS.onclick = () => { try { app.cerrarSesion(); } catch (e) {} };
      fila.appendChild(bR); fila.appendChild(bS);
      b.appendChild(t); b.appendChild(fila);
      b.style.display = 'block';
    } catch (e) { /* nunca romper por el aviso */ }
  },
  _ocultarAvisoSesionAdmin() {
    try { const b = document.getElementById('cbviAvisoSesion'); if (b) b.style.display = 'none'; } catch (e) {}
  },

  async _renovarPaseSesion(mostrarAviso) {
    try {
      if (!navigator.onLine || !this.usuario || !this.usuario.email) return;
      const body = { accion: 'iniciarSesion' };
      if (this._pase) body.pase = this._pase;
      if (this._googleIdToken && this._googleTokenExp && Date.now() < this._googleTokenExp) {
        body.idToken = this._googleIdToken;
      }
      if (!body.pase && !body.idToken) {
        // v6.63: sin pase y sin token fresco no hay con qué renovar. Si esta cuenta
        // es admin, se le avisa que reingrese (antes: silencio y "Sesión inválida").
        if (this.esAdmin()) this._avisarSesionAdmin('tu ingreso con Google no dejó una sesión activa. Cierra sesión e inicia de nuevo con buena señal.');
        return;
      }
      const _rp = await this._emitirPase(body);
      if (_rp.accesoPendiente) { await this._mostrarAccesoPendiente(_rp.data); return; }
      if (_rp.ok) {
        const data = _rp.data;
        this._pase = data.pase;
        this.usuario.pase = data.pase;
        this._ultimoErrorPase = '';
        this._ocultarAvisoSesionAdmin();
        // v6.05: se refresca el privilegio desde la hoja en CADA arranque con
        // señal. Si cambió (te agregaron o te quitaron), la interfaz se redibuja
        // sola; si no, el menú seguiría mostrando lo de antes indefinidamente.
        if (typeof data.esAdmin === 'boolean') {
          const antesEraAdmin = this.usuario.esAdminSrv;
          this.usuario.esAdminSrv = data.esAdmin;
          if (antesEraAdmin !== data.esAdmin) {
            try {
              this.actualizarUIUsuario();
              this.actualizarHome();
              // Si Ajustes está abierto en ese momento, la zona admin también.
              const _za = document.getElementById('zonaAdmin');
              if (_za) _za.style.display = this.esAdmin() ? 'block' : 'none';
            } catch (e) { /* la UI se corrige sola al navegar */ }
          }
        }
        await DB.guardarConfig('sesion', this.usuario);
      } else {
        // v6.63: falló la renovación. Si es admin (o se pidió explícito), avisar el motivo.
        this._ultimoErrorPase = _rp.error || '';
        if (mostrarAviso || this.esAdmin()) this._avisarSesionAdmin(_rp.error);
      }
    } catch (e) { /* silencioso: sin conexión no pasa nada */ }
  },

  // ==================== ACCESO PENDIENTE DE APROBACIÓN ====================
  /* La decisión la toma el servidor; esta pantalla solo explica el estado. No borra reportes del teléfono. */
  async _mostrarAccesoPendiente(data) {
    const d = data || {};
    this._accesoPendiente = { email: String(d.email || (this.usuario && this.usuario.email) || ''), estado: d.codigo === 'ACCESO_REVOCADO' ? 'revocado' : (d.estado || 'ninguno'), nombre: (this.usuario && this.usuario.nombre) || '' };
    this.usuario = null;
    this._pase = '';
    document.querySelectorAll('.cbvi-modal-js').forEach(m => m.remove());
    try { await DB.guardarConfig('sesion', null); } catch (e) {}
    this._pintarAccesoPendiente();
    this.irA('pantallaAccesoPendiente');
  },

  _pintarAccesoPendiente() {
    const p = this._accesoPendiente || {};
    const correo = document.getElementById('accesoCorreo');
    if (correo) correo.textContent = p.email || '';
    const textos = {
      ninguno: ['Solicite su acceso', 'Esta app es solo para el personal autorizado. Envíe sus datos y un administrador revisará la solicitud.'],
      pendiente: ['Solicitud enviada', 'Un administrador debe aprobarla. Cuando la aprueben, toque «Revisar de nuevo».'],
      rechazada: ['Solicitud no aprobada', 'Un administrador no aprobó este acceso. Si cree que es un error, contacte a su administrador.'],
      revocado: ['Acceso revocado', 'Un administrador retiró el acceso de esta cuenta. Si cree que es un error, contacte a su administrador.']
    };
    const t = textos[p.estado] || textos.ninguno;
    document.getElementById('accesoTitulo').textContent = t[0];
    document.getElementById('accesoTexto').textContent = t[1];
    document.getElementById('accesoFormulario').style.display = p.estado === 'ninguno' ? 'block' : 'none';
    document.getElementById('btnAccesoRevisar').style.display = p.estado === 'pendiente' ? 'block' : 'none';
    const nombre = document.getElementById('accesoNombre');
    if (nombre && !nombre.value) nombre.value = p.nombre || '';
  },

  async enviarSolicitudAcceso(btn) {
    const nombre = document.getElementById('accesoNombre').value.trim();
    const motivo = document.getElementById('accesoMotivo').value.trim();
    if (!nombre) { this.toast('Escriba su nombre completo', 'error'); return; }
    await this._conBloqueo(btn, 'Enviando...', async () => {
      try {
        const resp = await fetch(URL_BACKEND, {
          method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ accion: 'solicitarAcceso', idToken: this._googleIdToken || '', nombre, motivo })
        });
        const d = await resp.json();
        if (!d || d.ok !== true) { this.toast(d && d.error ? d.error : 'No se pudo enviar. Intente de nuevo.', 'error'); return; }
        if (d.estado === 'aprobado') { location.reload(); return; }
        this._accesoPendiente.estado = d.estado;
        this._pintarAccesoPendiente();
      } catch (e) { this.toast('Sin conexión. Intente de nuevo.', 'error'); }
    });
  },

  async revisarMiAcceso(btn) {
    await this._conBloqueo(btn, 'Revisando...', async () => {
      try {
        const resp = await fetch(URL_BACKEND, {
          method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ accion: 'iniciarSesion', idToken: this._googleIdToken || '' })
        });
        const d = await resp.json();
        if (d && d.ok && d.pase) { this.toast('Acceso aprobado. Entre de nuevo con su cuenta.', 'exito'); setTimeout(() => location.reload(), 1200); return; }
        if (d && (d.codigo === 'ACCESO_PENDIENTE' || d.codigo === 'ACCESO_REVOCADO')) {
          this._accesoPendiente.estado = d.codigo === 'ACCESO_REVOCADO' ? 'revocado' : d.estado;
          this._pintarAccesoPendiente();
          this.toast('Su solicitud sigue pendiente.', 'info');
          return;
        }
        this.toast('Su ingreso venció. Toque «Usar otra cuenta» y entre de nuevo.', 'error');
      } catch (e) { this.toast('Sin conexión. Intente de nuevo.', 'error'); }
    });
  },

  /* El servidor decide en cada petición: si responde que la cuenta ya no tiene acceso, la sesión se cierra en ese momento. */
  _vigilarRespuestaAcceso(j) {
    if (!this.usuario || !j || j.ok !== false) return;
    if (j.codigo === 'ACCESO_PENDIENTE' || j.codigo === 'ACCESO_REVOCADO') return this._mostrarAccesoPendiente(j);
  },

  _revisarAccesoAlVolver() {
    if (document.visibilityState === 'hidden' || !this.usuario) return;
    const ahora = Date.now();
    if (ahora - (this._ultimaRevisionAcceso || 0) < 120000) return;
    this._ultimaRevisionAcceso = ahora;
    return this._renovarPaseSesion();
  },

  salirDeAccesoPendiente() {
    location.reload();
  },

  /* Bandeja del Panel Admin. Secundaria como las altas: si falla la red se oculta y no rompe el Panel. */
  async cargarSolicitudesAcceso() {
    const wrap = document.getElementById('solicitudesAccesoWrap');
    const cont = document.getElementById('listaSolicitudesAcceso');
    const titulo = document.getElementById('solicitudesAccesoTitulo');
    if (!wrap || !cont) return;
    try {
      const resp = await fetch(URL_BACKEND, {
        method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ accion: 'listarSolicitudesAcceso', adminEmail: this.usuario.email, adminPassword: this._adminPwdSession || '' })
      });
      const data = await resp.json();
      const lista = (data && data.ok && Array.isArray(data.solicitudes)) ? data.solicitudes : [];
      if (!lista.length) { wrap.style.display = 'none'; cont.innerHTML = ''; return; }
      const pend = lista.filter(s => s.estado === 'pendiente').length;
      if (titulo) titulo.textContent = pend === 1 ? '1 solicitud de acceso' : pend + ' solicitudes de acceso';
      cont.innerHTML = lista.map(s => {
        const c = app._esc(s.correo || '');
        const rechazada = s.estado === 'rechazada';
        const fecha = s.fecha && !isNaN(new Date(s.fecha).getTime()) ? new Date(s.fecha).toLocaleDateString('es-CO') : '';
        return `<div class="acceso-solicitud${rechazada ? ' rechazada' : ''}">
          <strong>${app._esc(s.nombre || '(sin nombre)')}</strong>
          <span>${c}${fecha ? ' · ' + app._esc(fecha) : ''}${rechazada ? ' · Rechazada' : ''}</span>
          ${s.motivo ? `<p>${app._esc(s.motivo)}</p>` : ''}
          <div class="acceso-acciones">
            <button type="button" class="acceso-aprobar" data-correo="${c}" data-nombre="${app._esc(s.nombre || '')}" onclick="app.decidirSolicitudAcceso(this, 'aprobar')">Aprobar</button>
            ${rechazada ? '' : `<button type="button" class="acceso-rechazar" data-correo="${c}" data-nombre="${app._esc(s.nombre || '')}" onclick="app.decidirSolicitudAcceso(this, 'rechazar')">Rechazar</button>`}
          </div>
        </div>`;
      }).join('');
      wrap.style.display = 'block';
    } catch (e) {
      wrap.style.display = 'none';
    }
  },

  async decidirSolicitudAcceso(btn, decision) {
    const correo = btn.dataset.correo, nombre = btn.dataset.nombre || correo;
    const ok = await this.confirmar(decision === 'aprobar' ? 'Aprobar acceso' : 'Rechazar acceso', decision === 'aprobar' ? '¿Dar acceso a ' + nombre + ' (' + correo + ')? Podrá ver y registrar información del cuerpo.' : '¿Rechazar la solicitud de ' + nombre + '?');
    if (!ok) return;
    await this._conBloqueo(btn, decision === 'aprobar' ? 'Aprobando...' : 'Rechazando...', async () => {
      try {
        const resp = await fetch(URL_BACKEND, {
          method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ accion: 'decidirSolicitudAcceso', adminEmail: this.usuario.email, adminPassword: this._adminPwdSession || '', correo, decision })
        });
        const d = await resp.json();
        this.toast(d && d.ok ? d.mensaje : ('Error: ' + ((d && d.error) || 'no se pudo guardar')), d && d.ok ? 'exito' : 'error');
      } catch (e) {
        this.toast('No llegó la confirmación. Revisando cómo quedó...', 'info');
      }
      await this.cargarSolicitudesAcceso();
    });
  },

  async _cargarWidgetSolicitudes() {
    const cont = document.getElementById('homeSolicitudes');
    if (!cont) return;
    if (!navigator.onLine || !this.esAdmin()) { cont.style.display = 'none'; return; }
    try {
      const resp = await fetch(URL_BACKEND, {
        method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ accion: 'contarSolicitudesAcceso' })
      });
      const d = await resp.json();
      const n = d && d.ok ? Number(d.pendientes) || 0 : 0;
      if (!n) { cont.style.display = 'none'; return; }
      cont.innerHTML = '<button type="button" class="home-alerta home-alerta-acceso" onclick="app.abrirPanelAdmin()"><span class="home-alerta-tx"><strong>' + n + (n === 1 ? ' persona espera' : ' personas esperan') + ' aprobación</strong><small>Toque para revisar las solicitudes de acceso</small></span></button>';
      cont.style.display = 'block';
    } catch (e) { cont.style.display = 'none'; }
  },

  // ==================== NUEVO REPORTE ====================
  generarConsecutivoLocal() {
    const anio = new Date().getFullYear();
    const numero = String(this.config.proximoNumero || 1).padStart(4, '0');
    return `${this.config.prefijo}-${anio}-${numero}`;
  },

  async nuevoReporte() {
    const ahora = new Date();
    this._dejarEdicionAdmin();
    this._soltarEdicion();
    this.reporteActual = {
      id: this.uuid(),
      consecutivo: '',  // El backend lo asigna al enviar
      estado: 'borrador',
      fechaCreacion: ahora.toISOString(),
      fechaModificacion: ahora.toISOString(),
      operador: this.usuario?.nombreCompleto || '',
      operadorEmail: this.usuario?.email || '',
      operadorGrado: this.usuario?.grado || '',
      operadorCC: this.usuario?.cedula || '',
      operadorTel: this.usuario?.telefono || '',
      clasificacion: [],
      causas: [],
      recursos: [],
      victimas: [],
      organizaciones: [],
      gps: null,
      gpsManual: false,
      fotos: [],
      firmas: {}
    };

    this.fotosTemp = [null, null, null, null, null, null];
    this.firmas = { afectado: null, comandante: null };
    this.modoUbicacion = 'auto';
    this._gpsEscribir = false;
    this._autoDir = {};

    this.limpiarFormulario();
    document.getElementById('f_consecutivo').value = 'Se asigna al enviar';
    document.getElementById('f_fecha_llamada').value = this.fechaLocalISO(ahora);
    document.getElementById('f_municipio').value = 'Inírida';

    // Pre-llenar comandante con datos del usuario
    if (this.usuario && this.usuario.nombreCompleto) {
      document.getElementById('f_comandante_nombre').value = this.usuario.nombreCompleto;
      this._firmaDe = this._normFuerte(this.usuario.nombreCompleto);
      document.getElementById('f_comandante_grado').value = this.usuario.grado || '';
      document.getElementById('f_comandante_cc').value = this.usuario.cedula || '';
      document.getElementById('f_comandante_estacion').value = NOMBRE_ESTACION;
    }

    this.actualizarUIGPS();
    this.capturarGPS();
    this.actualizarProgreso();
    this.irA('pantallaForm');
    this._ofrecerEquipo();
  },

  limpiarFormulario() {
    document.querySelectorAll('#pantallaForm input:not([type=file]), #pantallaForm textarea').forEach(el => {
      if (el.type === 'checkbox') el.checked = false;
      else if (el.type === 'number') el.value = el.defaultValue || '';
      else el.value = '';
    });
    document.getElementById('f_municipio').value = 'Inírida';
    document.getElementById('f_comandante_estacion').value = NOMBRE_ESTACION;
    document.querySelectorAll('.foto-slot').forEach((slot, i) => {
      slot.innerHTML = `<span class="icono"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="14" r="4"/></svg></span><span>Foto ${i+1}</span>`;
      slot.classList.remove('con-foto');
    });
    this.limpiarFirma('firmaAfectado');
    this.limpiarFirma('firmaComandante');
    document.getElementById('tablaRecursos').innerHTML = '';
    this._nuevas = {}; this._nombresPrevios = new Set();
    this._firmaDe = '';
    this._sinFicha = {};
    document.getElementById('tablaVictimas').innerHTML = '';
    this._pintarVictimas();
    document.getElementById('tablaOrgs').innerHTML = '';
    this.recalcularPersonal();
    document.getElementById('autoCompletarInfo').classList.remove('visible');
    this._vegCargar({});   // v6.77: apartado de fuego en vegetación en blanco y oculto
  },

  inicializarCheckboxes() {
    const clasif = document.getElementById('checkboxClasificacion');
    clasif.innerHTML = GRUPOS_TIPO.map(g => `
      <details class="tipo-grupo"><summary><span><b>${app._esc(g.titulo)}</b><small>${app._esc(g.ej)}</small></span><span class="tipo-cuenta"></span></summary>
      <div class="tipo-lista">${Object.keys(g.tipos).map(t => `
      <label class="checkbox-card">
        <input type="checkbox" value="${app._esc(t)}" data-grupo="clasificacion">
        <span><b>${app._esc(ETIQUETA_TIPO[t] || t)}</b><small>${app._esc(g.tipos[t])}</small></span>
      </label>`).join('')}</div></details>
    `).join('');
    // v6.77: marcar o desmarcar un tipo de fuego en vegetación despliega (o recoge) su apartado.
    clasif.addEventListener('change', (ev) => {
      if (ev.target && ev.target.matches('[data-grupo="clasificacion"]')) { this._actualizarSeccionVegetal(); this._pintarTiposElegidos(); }
    });

    const causas = document.getElementById('checkboxCausas');
    causas.innerHTML = CAUSAS.map(c => `
      <label class="checkbox-card">
        <input type="checkbox" value="${c}" data-grupo="causas">
        <span>${c}</span>
      </label>
    `).join('');
  },

  /* Abre los grupos que tienen algo marcado y muestra arriba lo elegido. */
  _pintarTiposElegidos(abrir) {
    const cont = document.getElementById('checkboxClasificacion');
    const elegidos = [];
    cont.querySelectorAll('details').forEach(d => {
      const suyos = [...d.querySelectorAll('input:checked')].map(c => c.value);
      if (abrir) d.open = suyos.length > 0;
      d.querySelector('.tipo-cuenta').textContent = suyos.length ? suyos.length + (suyos.length === 1 ? ' marcado' : ' marcados') : '';
      elegidos.push(...suyos);
    });
    const caja = document.getElementById('tiposElegidos');
    caja.hidden = !elegidos.length;
    caja.innerHTML = '<span>Marcó:</span>' + elegidos.map(t => '<button type="button" data-t="' + this._esc(t) + '" onclick="app._quitarTipo(this)" aria-label="Quitar ' + this._esc(ETIQUETA_TIPO[t] || t) + '">' + this._esc(ETIQUETA_TIPO[t] || t) + ' <b aria-hidden="true">×</b></button>').join('');
  },

  _quitarTipo(btn) {
    const c = [...document.querySelectorAll('[data-grupo="clasificacion"]')].find(x => x.value === btn.dataset.t);
    if (c) { c.checked = false; c.dispatchEvent(new Event('change', { bubbles: true })); }
    this._programarAutoguardado();
  },

  // ==================== MAPAS: CAPAS COMPARTIDAS ====================
  _MAPA_CAPAS: { satelite: 'Satélite', calles: 'Calles', sitios: 'Sitios' },

  /* Foto satelital de Esri. Donde no hay foto tan de cerca (en Guainía llega al acercamiento 17) usa la del
     nivel anterior ampliada, en vez del cartel gris; en las ciudades llega hasta 19. */
  _capaFoto() {
    if (!this._ClaseFoto) this._ClaseFoto = L.GridLayer.extend({
      createTile(c, listo) {
        const caja = document.createElement('div'), img = new Image(), lado = this.getTileSize().x;
        let sube = 0;
        caja.style.overflow = 'hidden';
        img.alt = '';
        const pedir = () => {
          const k = Math.pow(2, sube);
          img.style.cssText = 'position:absolute;max-width:none;width:' + lado * k + 'px;height:' + lado * k + 'px;left:' + -(c.x % k) * lado + 'px;top:' + -(c.y % k) * lado + 'px';
          img.src = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/' + (c.z - sube) + '/' + Math.floor(c.y / k) + '/' + Math.floor(c.x / k) + '?blankTile=false';
        };
        img.onload = () => listo(null, caja);
        img.onerror = () => { if (navigator.onLine && sube < 3 && c.z - sube > 1) { sube++; pedir(); } else listo(new Error('sin foto'), caja); };
        caja.appendChild(img);
        pedir();
        return caja;
      }
    });
    return new this._ClaseFoto({ maxZoom: 19, attribution: 'Foto © Esri, Vantor' });
  },

  _capaMapa(cual) {
    if (cual === 'calles') return L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' });
    if (cual === 'sitios') return L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', { maxZoom: 19, subdomains: 'ab', attribution: '© OpenStreetMap, estilo HOT, OSM France' });
    const nombres = (capa, max) => L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/' + capa + '/MapServer/tile/{z}/{y}/{x}', { maxZoom: max, maxNativeZoom: 16 });
    return L.layerGroup([this._capaFoto(), nombres('World_Boundaries_and_Places', 13), nombres('World_Transportation', 18)]);
  },

  /* Un solo selector de capas para todos los mapas. Recuerda la última elegida en este teléfono. */
  _ponerCapas(mapa, alFallar) {
    let actual = null;
    const leer = () => { try { return localStorage.getItem('mapa_capa'); } catch (e) { return ''; } };
    const caja = L.DomUtil.create('div', 'capas-mapa');
    caja.setAttribute('role', 'group');
    caja.setAttribute('aria-label', 'Tipo de mapa');
    const poner = cual => {
      if (actual) mapa.removeLayer(actual);
      actual = this._capaMapa(cual).addTo(mapa);
      if (alFallar) (actual.getLayers ? actual.getLayers()[0] : actual).on('tileerror', alFallar);
      caja.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.capa === cual)));
    };
    Object.keys(this._MAPA_CAPAS).forEach(k => {
      const b = L.DomUtil.create('button', '', caja);
      b.type = 'button'; b.dataset.capa = k; b.textContent = this._MAPA_CAPAS[k];
      b.onclick = () => { poner(k); try { localStorage.setItem('mapa_capa', k); } catch (e) {} };
    });
    L.DomEvent.disableClickPropagation(caja);
    const control = L.control({ position: 'topright' });
    control.onAdd = () => caja;
    control.addTo(mapa);
    L.control.scale({ imperial: false, position: 'bottomleft' }).addTo(mapa);
    poner(this._MAPA_CAPAS[leer()] ? leer() : 'satelite');
  },

  // ==================== MARCAR EL LUGAR EN EL MAPA ====================
  /* El pin está fijo en el centro y se mueve el mapa: con guantes o pantalla pequeña es más fácil que
     acertarle a un punto. */
  /* Sin opciones marca el lugar del incidente. o = { guia, nombre, inicio: [lat, lng], usar(lat, lng) } sirve para otros lugares. */
  _abrirMapaPin(o) {
    if (this._mapaPin) return;
    if (typeof L === 'undefined') { this.toast('El mapa no cargó. Use el GPS o escriba las coordenadas.', 'error'); return; }
    const g = o ? null : this._gpsDelFormulario();
    o = o || { guia: 'Mueva el mapa hasta que la <b>punta del pin rojo</b> quede en el lugar del incidente.', nombre: 'Marcar el lugar en el mapa',
      inicio: g && [g.lat, g.lng], usar: (lat, lng) => this._ponerUbicacionMapa(lat, lng) };
    const modal = document.createElement('div');
    modal.className = 'cbvi-modal-js mapa-pin';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', o.nombre);
    modal.innerHTML = '<div class="mapa-pin-caja"><p class="mapa-pin-guia">' + o.guia + '</p>'
      + '<div class="mapa-pin-lienzo"><div class="mapa-pin-mapa"></div>'
      + '<svg class="mapa-pin-marca" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 24S3.5 14.6 3.5 8.5a8.5 8.5 0 0 1 17 0C20.5 14.6 12 24 12 24z" fill="#c1121f" stroke="#fff" stroke-width="1.2"/><circle cx="12" cy="8.5" r="3" fill="#fff"/></svg></div>'
      + '<p class="mapa-pin-aviso" role="status" hidden></p>'
      + '<button type="button" class="mapa-pin-yo" onclick="app._mapaPinMiUbicacion()">Ir a donde estoy</button>'
      + '<div class="mapa-pin-botones"><button type="button" class="btn btn-secundario" onclick="app._cerrarMapaPin()">Cancelar</button>'
      + '<button type="button" class="btn btn-primary" onclick="app._usarMapaPin()">Usar este punto</button></div></div>';
    document.body.appendChild(modal);
    const est = this._estacionCoord();
    const mapa = L.map(modal.querySelector('.mapa-pin-mapa')).setView(o.inicio || est || MAPA_INICIO.centro, o.inicio ? 17 : (est ? 15 : MAPA_INICIO.zoom));
    this._ponerCapas(mapa, () => this._avisoMapaPin(navigator.onLine ? 'Parte del mapa no cargó. Muévalo un poco o toque otro tipo de mapa.' : 'Sin internet el mapa no se ve. Use el GPS si está en el lugar.'));
    mapa.on('click', e => mapa.panTo(e.latlng));
    this._mapaPin = { modal, mapa, usar: o.usar };
    setTimeout(() => { if (this._mapaPin) mapa.invalidateSize(); }, 60);
    if (!navigator.onLine) this._avisoMapaPin('Sin internet el mapa no se ve. Use el GPS si está en el lugar, o márquelo cuando tenga señal.');
    if (!o.inicio && !est) this._mapaPinMiUbicacion();
  },

  _avisoMapaPin(texto) {
    if (!this._mapaPin) return;
    const p = this._mapaPin.modal.querySelector('.mapa-pin-aviso');
    p.textContent = texto;
    p.hidden = false;
  },

  _mapaPinMiUbicacion() {
    if (!navigator.geolocation) { this._avisoMapaPin('Este teléfono no permite usar la ubicación.'); return; }
    navigator.geolocation.getCurrentPosition(
      pos => {
        const m = this._mapaPin;
        if (!m) return;
        const yo = [pos.coords.latitude, pos.coords.longitude], prec = Math.round(pos.coords.accuracy || 0);
        if (m.yo) m.mapa.removeLayer(m.yo);
        m.yo = L.layerGroup([L.circle(yo, { radius: prec, color: '#1565c0', weight: 1, fillColor: '#42a5f5', fillOpacity: 0.15 }),
          L.circleMarker(yo, { radius: 7, color: '#fff', weight: 2, fillColor: '#1565c0', fillOpacity: 1 })]).addTo(m.mapa);
        m.mapa.setView(yo, 17);
        if (prec > 50) this._avisoMapaPin('Su ubicación puede fallar por unos ' + prec + ' metros. Revise que la punta del pin quede bien.');
      },
      () => this._avisoMapaPin('No se pudo tomar su ubicación. Mueva el mapa con el dedo.'),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 });
  },

  _cerrarMapaPin() {
    const m = this._mapaPin;
    if (!m) return;
    this._mapaPin = null;
    try { m.mapa.remove(); } catch (e) {}
    this._cerrarModalJS(m.modal);
  },

  _usarMapaPin() {
    const m = this._mapaPin;
    if (!m) return;
    if (m.mapa.getZoom() < 14) { this._avisoMapaPin('Acerque más el mapa para que el punto quede bien ubicado.'); return; }
    const c = m.mapa.getCenter().wrap();
    this._cerrarMapaPin();
    m.usar(c.lat, c.lng);
  },

  _ponerUbicacionMapa(lat, lng) {
    this._gpsEscribir = false;
    this.modoUbicacion = 'manual';
    document.getElementById('f_lat_manual').value = lat.toFixed(6);
    document.getElementById('f_lng_manual').value = lng.toFixed(6);
    this.actualizarUIGPS();
    document.getElementById('gpsCoords').textContent = lat.toFixed(6) + ', ' + lng.toFixed(6) + ' (marcado en el mapa)';
    this._previewCoordsManual();
    this.autoCompletarDireccion(lat, lng);
    this.actualizarProgreso();
    this._programarAutoguardado();
  },

  _gpsDelFormulario() {
    if (this.modoUbicacion === 'manual') {
      const c = this._leerCoordsManual();
      if (c.latOk && c.lngOk) return { lat: c.lat, lng: c.lng };
    }
    const g = (this.reporteActual || {}).gps;
    return g && isFinite(g.lat) && isFinite(g.lng) ? g : null;
  },

  _enColombia(lat, lng) { return lat >= -4.5 && lat <= 13.6 && lng >= -82 && lng <= -66; },

  /* Dos errores de digitación que daban un punto válido en otro continente: el teclado numérico de
     muchos Android no trae el signo menos, y la latitud y la longitud escritas al revés. */
  _corregirCoords(lat, lng) {
    if (isNaN(lat) || isNaN(lng) || this._enColombia(lat, lng)) return [lat, lng, false];
    const otra = [[lat, -lng], [lng, lat], [lng, -lat]].find(p => this._enColombia(p[0], p[1]));
    return otra ? [otra[0], otra[1], true] : [lat, lng, false];
  },

  // ==================== GPS Y AUTO-COMPLETADO ====================
  modoGPS(modo) {
    // Si ya había un punto marcado o escrito, abrir las casillas no puede cambiarlo por la lectura del GPS.
    const yaPuesto = this.modoUbicacion === 'manual' && !!document.getElementById('f_lat_manual').value.trim();
    this.modoUbicacion = modo;
    this._gpsEscribir = modo === 'manual';
    this.actualizarUIGPS();
    if (modo === 'auto') {
      this.capturarGPS();
      const box = document.getElementById('gpsPreview');   // v5.92: ocultar vista previa manual
      if (box) { box.style.display = 'none'; box.innerHTML = ''; }
    } else {
      const coords = document.getElementById('gpsCoords');
      coords.textContent = 'Escriba las coordenadas abajo';
      if (!yaPuesto && this.reporteActual?.gps) {
        document.getElementById('f_lat_manual').value = this.reporteActual.gps.lat || '';
        document.getElementById('f_lng_manual').value = this.reporteActual.gps.lng || '';
      }
      this._previewCoordsManual();   // v5.92: muestra en vivo lo que ya hay cargado
    }
  },

  actualizarUIGPS() {
    const card = document.getElementById('gpsCard');
    const btnAuto = document.getElementById('btnGpsAuto');
    const btnManual = document.getElementById('btnGpsManual');
    const btnActualizar = document.getElementById('btnGpsActualizar');

    card.classList.remove('manual', 'error');
    card.classList.toggle('escribir', this.modoUbicacion === 'manual' && !!this._gpsEscribir);
    btnAuto.classList.remove('activo');
    btnManual.classList.remove('activo');

    if (this.modoUbicacion === 'manual') {
      card.classList.add('manual');
      if (this._gpsEscribir) btnManual.classList.add('activo');
      btnActualizar.style.display = 'none';
      const detalles = document.getElementById('gpsDetalles');
      if (detalles) detalles.style.display = 'none';
    } else {
      btnAuto.classList.add('activo');
      btnActualizar.style.display = 'inline-block';
    }
  },

  // Convertir decimal a Grados Minutos Segundos (formato 3°52'11"N)
  decimalAGMS(decimal, esLatitud) {
    if (decimal === null || decimal === undefined || isNaN(decimal)) return '';
    const dir = decimal >= 0 ? (esLatitud ? 'N' : 'E') : (esLatitud ? 'S' : 'W');
    const abs = Math.abs(decimal);
    const grados = Math.floor(abs);
    const minutosFlotante = (abs - grados) * 60;
    const minutos = Math.floor(minutosFlotante);
    const segundos = Math.round((minutosFlotante - minutos) * 60);
    return `${grados}°${String(minutos).padStart(2,'0')}'${String(segundos).padStart(2,'0')}"${dir}`;
  },

  // v5.92: Convierte UN token de coordenada escrito a mano en un número decimal (o NaN).
  // Causa raíz del bug del mapa: en Colombia el separador decimal es la COMA, y
  // parseFloat("3,8650") devuelve 3 (corta en la coma). Como 3 es una latitud válida
  // cerca de Inírida, pasaba el chequeo de rango y se guardaba MAL en silencio: el pin
  // caía en (3, -67) en vez de (3.8650, -67.9239) → "desordenado en el mapa".
  // Ahora tolera: coma o punto decimal, separador de miles, letras de hemisferio
  // (N/S/E/W/O), grados-minutos-segundos (3°51'54"N) y espacios/símbolos sobrantes.
  _numDesdeCoord(txt) {
    if (txt === null || txt === undefined) return NaN;
    let s = String(txt).trim();
    if (!s) return NaN;

    // Signo: '-' al inicio, o letra de hemisferio Sur/Oeste (S / W / O de "Oeste").
    const neg = /^-/.test(s) || /[SWOswo]/.test(s);
    s = s.replace(/[NSEWOnsewo]/g, ' ');   // fuera letras de hemisferio

    // ¿Grados-minutos-segundos? Tiene símbolos ° ' " o 2-3 grupos numéricos separados.
    const tieneSimbolos = /[°'"]/.test(s);
    const grupos = s.replace(/[°'"]/g, ' ').trim().split(/\s+/).filter(t => /\d/.test(t));
    if (tieneSimbolos || grupos.length >= 2) {
      const p = grupos.map(x => Math.abs(parseFloat(x.replace(',', '.'))));
      if (!p.length || p.some(isNaN)) return NaN;
      const dec = (p[0] || 0) + (p[1] || 0) / 60 + (p[2] || 0) / 3600;
      return neg ? -dec : dec;
    }

    // Decimal simple. Normaliza coma / punto (deja solo dígitos, punto y coma).
    s = s.replace(/[^\d.,]/g, '');
    if (s.includes('.') && s.includes(',')) {
      // El ÚLTIMO separador es el decimal; el otro son miles → se elimina.
      if (s.lastIndexOf(',') > s.lastIndexOf('.')) s = s.replace(/\./g, '').replace(',', '.');
      else s = s.replace(/,/g, '');
    } else if (s.includes(',')) {
      s = s.replace(',', '.');             // coma decimal (Colombia)
    }
    const n = parseFloat(s);
    if (isNaN(n)) return NaN;
    return neg ? -Math.abs(n) : Math.abs(n);
  },

  // v5.92: Si la unidad pegó AMBAS coordenadas juntas en un solo campo
  // (ej. "3.8650, -67.9239" copiado de Google Maps) y el otro campo quedó vacío,
  // intenta separarlas. Solo devuelve [lat, lng] si logra DOS coordenadas EN RANGO;
  // si no, devuelve null y el flujo cae al parseo campo por campo.
  _dividirParDeCoords(txt) {
    const s = String(txt || '').trim();
    if (!s) return null;
    const intentos = [];
    if (s.includes(';')) intentos.push(s.split(';'));           // separadas por ';'
    if (/,\s+/.test(s)) intentos.push(s.split(/,\s+/));         // coma+espacio (no parte la coma decimal)
    const mNeg = s.match(/^(.+?)[,\s]+(-.+)$/);                 // la longitud arranca con '-' (Inírida)
    if (mNeg) intentos.push([mNeg[1], mNeg[2]]);
    if (/\s+/.test(s)) intentos.push(s.split(/\s+/));           // separadas por espacio(s)
    for (const par of intentos) {
      if (!par || par.length !== 2) continue;
      const a = this._numDesdeCoord(par[0]);
      const b = this._numDesdeCoord(par[1]);
      if (!isNaN(a) && !isNaN(b) && a >= -90 && a <= 90 && b >= -180 && b <= 180) return [a, b];
    }
    return null;
  },

  // v5.92: Lee los dos campos manuales tolerando formatos y el caso "ambas en un campo".
  _leerCoordsManual() {
    const latTxt = (document.getElementById('f_lat_manual').value || '').trim();
    const lngTxt = (document.getElementById('f_lng_manual').value || '').trim();
    let lat = NaN, lng = NaN;
    if (latTxt && !lngTxt) {
      const par = this._dividirParDeCoords(latTxt);
      if (par) [lat, lng] = par;
    } else if (lngTxt && !latTxt) {
      const par = this._dividirParDeCoords(lngTxt);
      if (par) [lat, lng] = par;
    }
    if (isNaN(lat) || isNaN(lng)) {
      lat = this._numDesdeCoord(latTxt);
      lng = this._numDesdeCoord(lngTxt);
    }
    let corregida = false;
    [lat, lng, corregida] = this._corregirCoords(lat, lng);
    return {
      lat, lng, corregida,
      latOk: !isNaN(lat) && lat >= -90 && lat <= 90,
      lngOk: !isNaN(lng) && lng >= -180 && lng <= 180,
      hayTexto: !!(latTxt || lngTxt)
    };
  },

  // v5.92: Vista previa EN VIVO de las coordenadas manuales (se llama en cada `oninput`).
  // Muestra exactamente cómo se guardará el pin ANTES de enviar, así la unidad detecta
  // al instante si escribió mal. Sin llamadas de red ni mapa: funciona sin señal (rural
  // Inírida) y no mete texto libre a innerHTML (solo números ya parseados y GMS derivado).
  _previewCoordsManual() {
    const box = document.getElementById('gpsPreview');
    if (!box) return;
    const c = this._leerCoordsManual();
    if (!c.hayTexto) { box.style.display = 'none'; box.innerHTML = ''; box.className = 'gps-preview'; return; }
    box.style.display = 'block';
    if (c.latOk && c.lngOk) {
      const gms = `${this.decimalAGMS(c.lat, true)} ${this.decimalAGMS(c.lng, false)}`;
      box.className = 'gps-preview ok';
      box.innerHTML = '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/></svg> <b>Así se guardará el pin:</b><br>' +
        `🌐 <span class="val">${c.lat.toFixed(6)}, ${c.lng.toFixed(6)}</span><br>` +
        `📐 <span class="val">${gms}</span>` + (c.corregida ? '<br>Se acomodó el signo o el orden para que quede en Colombia.' : '');
    } else {
      box.className = 'gps-preview err';
      let msg;
      if (!isNaN(c.lat) && !isNaN(c.lng)) {
        msg = 'Coordenadas fuera de rango (latitud −90 a 90, longitud −180 a 180). ¿Falta el punto o la coma decimal?';
      } else {
        msg = 'Aún no se entienden. Escriba con coma o punto decimal (ej: 3,8650 y -67,9239).';
      }
      box.innerHTML = `<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/></svg> ${msg}`;
    }
  },

  // Orientación brújula a texto (105 → "105° E")
  headingATexto(grados) {
    if (grados === null || grados === undefined || isNaN(grados)) return '';
    const g = Math.round(grados);
    let dir = 'N';
    if (g >= 22 && g < 67) dir = 'NE';
    else if (g >= 67 && g < 112) dir = 'E';
    else if (g >= 112 && g < 157) dir = 'SE';
    else if (g >= 157 && g < 202) dir = 'S';
    else if (g >= 202 && g < 247) dir = 'SW';
    else if (g >= 247 && g < 292) dir = 'W';
    else if (g >= 292 && g < 337) dir = 'NW';
    return `${g}° ${dir}`;
  },

  capturarGPS() {
    if (this.modoUbicacion !== 'auto') return;
    const card = document.getElementById('gpsCard');
    const coords = document.getElementById('gpsCoords');
    const detalles = document.getElementById('gpsDetalles');

    if (!navigator.geolocation) {
      coords.textContent = 'GPS no disponible. Use modo manual.';
      card.classList.add('error');
      return;
    }
    coords.textContent = '⏳ Obteniendo ubicación precisa...';
    card.classList.remove('error');

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        if (this.modoUbicacion !== 'auto') return;   // ya marcó el lugar a mano mientras el GPS buscaba
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        const acc = pos.coords.accuracy;
        const altitude = pos.coords.altitude; // metros sobre nivel del mar (msnm)
        const speed = pos.coords.speed;       // m/s
        const speedKmh = (speed !== null && speed !== undefined) ? speed * 3.6 : null;
        const headingTxt = this.headingATexto(this._brujulaActual);
        const gmsLat = this.decimalAGMS(lat, true);
        const gmsLng = this.decimalAGMS(lng, false);
        const gmsTexto = `${gmsLat} ${gmsLng}`;

        // Resumen breve
        coords.textContent = `${lat.toFixed(6)}, ${lng.toFixed(6)} (±${Math.round(acc)}m)` + (acc > 100 ? ' — poco precisa: márquelo en el mapa' : '');

        // Detalles completos
        if (detalles) {
          detalles.style.display = 'block';
          detalles.innerHTML = `
            <div class="gps-fila"><span class="gps-etiq"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/></svg> Coords GMS:</span><span class="gps-val">${gmsTexto}</span></div>
            <div class="gps-fila"><span class="gps-etiq">🌐 Decimal:</span><span class="gps-val">${lat.toFixed(6)}, ${lng.toFixed(6)}</span></div>
            <div class="gps-fila"><span class="gps-etiq"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg> Precisión:</span><span class="gps-val">±${Math.round(acc)} m</span></div>
            ${altitude !== null && altitude !== undefined ? `<div class="gps-fila"><span class="gps-etiq">⛰️ Altitud:</span><span class="gps-val">${altitude.toFixed(1)} msnm</span></div>` : ''}
            ${speedKmh !== null && speedKmh !== undefined ? `<div class="gps-fila"><span class="gps-etiq">💨 Velocidad:</span><span class="gps-val">${speedKmh.toFixed(1)} km/h</span></div>` : ''}
            ${headingTxt ? `<div class="gps-fila"><span class="gps-etiq">🧭 Orientación:</span><span class="gps-val">${headingTxt}</span></div>` : '<div class="gps-fila"><span class="gps-etiq"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><path d="m15 9-2 4-4 2 2-4z"/></svg> Orientación:</span><button onclick="app.activarBrujula()" style="background:rgba(255,255,255,0.2);color:white;border:none;padding:3px 8px;border-radius:3px;font-size:10px;cursor:pointer;">Activar brújula</button></div>'}
            <div class="gps-fila"><span class="gps-etiq">🕒 Capturado:</span><span class="gps-val">${this._fechaHora24(new Date())}</span></div>
          `;
        }

        if (this.reporteActual) {
          this.reporteActual.gps = {
            lat, lng,
            accuracy: acc,
            altitude: altitude !== null ? altitude : null,
            speedKmh: speedKmh,
            heading: headingTxt
          };
          this.reporteActual.gpsGMS = gmsTexto;
          this.reporteActual.gpsManual = false;
        }
        // Auto-completar dirección
        this.autoCompletarDireccion(lat, lng);
        this.actualizarProgreso();
      },
      (err) => {
        if (this.modoUbicacion !== 'auto') return;
        const msgs = {
          1: 'El teléfono no dio permiso de ubicación. Márquelo en el mapa.',
          2: 'Sin señal GPS. Salga al exterior o márquelo en el mapa.',
          3: 'El GPS tardó demasiado. Reintente o márquelo en el mapa.'
        };
        coords.textContent = msgs[err.code] || 'Error de GPS';
        card.classList.add('error');
      },
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 }
    );
  },

  // Activar brújula del celular (requiere permiso en iOS)
  async activarBrujula() {
    try {
      // iOS 13+ requiere permiso explícito
      if (typeof DeviceOrientationEvent !== 'undefined' &&
          typeof DeviceOrientationEvent.requestPermission === 'function') {
        const permiso = await DeviceOrientationEvent.requestPermission();
        if (permiso !== 'granted') {
          this.toast('Permiso de brújula denegado', 'error');
          return;
        }
      }
      this.iniciarEscuchaBrujula();
      this.toast('Brújula activada. Vuelva a tocar GPS.', 'exito');
    } catch (e) {
      console.error('Error activando brújula:', e);
      this.toast('Brújula no disponible', 'error');
    }
  },

  iniciarEscuchaBrujula() {
    if (this._brujulaActiva) return;
    this._brujulaActiva = true;
    const handler = (e) => {
      // En iOS Safari: webkitCompassHeading; en otros navegadores: alpha
      let heading = null;
      if (typeof e.webkitCompassHeading === 'number') {
        heading = e.webkitCompassHeading;
      } else if (e.alpha !== null && e.alpha !== undefined) {
        heading = (360 - e.alpha) % 360;
      }
      if (heading !== null) this._brujulaActual = heading;
    };
    if ('ondeviceorientationabsolute' in window) {
      window.addEventListener('deviceorientationabsolute', handler);
    } else {
      window.addEventListener('deviceorientation', handler);
    }
  },

  async autoCompletarDireccion(lat, lng) {
    if (!navigator.onLine) return;

    try {
      const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1&accept-language=es`;
      const resp = await fetch(url, {
        headers: { 'User-Agent': 'CBVI-Reportes/4.1 (gilrangeljeancarlosjeferson@gmail.com)' }
      });
      if (!resp.ok) return;
      const data = await resp.json();
      if (!data || !data.address) return;

      const addr = data.address;
      const direccionInput = document.getElementById('f_direccion');
      const barrioInput = document.getElementById('f_barrio');
      const localidadInput = document.getElementById('f_localidad');
      const municipioInput = document.getElementById('f_municipio');
      const referenciaInput = document.getElementById('f_referencia');

      let huboCambio = false;
      // Lo que llenó la app para el punto anterior se vuelve a llenar; lo que escribió la unidad no se toca.
      const autos = { direccionInput, barrioInput, localidadInput, referenciaInput }, previo = this._autoDir || {};
      Object.keys(autos).forEach(k => { if (previo[k] && autos[k].value === previo[k]) autos[k].value = ''; });
      const antes = {};
      Object.keys(autos).forEach(k => { antes[k] = autos[k].value; });

      // Solo llenar si están vacíos (no sobrescribir lo que el bombero ya escribió)
      if (!direccionInput.value) {
        const partesDir = [];
        if (addr.road) partesDir.push(addr.road);
        if (addr.house_number) partesDir.push('#' + addr.house_number);
        if (partesDir.length > 0) {
          direccionInput.value = partesDir.join(' ');
          huboCambio = true;
        }
      }

      if (!barrioInput.value) {
        const barrio = addr.suburb || addr.neighbourhood || addr.quarter ||
                       addr.village || addr.hamlet || '';
        if (barrio) { barrioInput.value = barrio; huboCambio = true; }
      }

      if (!localidadInput.value) {
        const loc = addr.city_district || addr.borough || addr.county || '';
        if (loc) { localidadInput.value = loc; huboCambio = true; }
      }

      if (!municipioInput.value || municipioInput.value === 'Inírida') {
        const mun = addr.city || addr.town || addr.municipality || '';
        if (mun) { municipioInput.value = mun; huboCambio = true; }
      }

      // Si Nominatim no dio dirección detallada, sugerir el display_name como referencia
      if (!referenciaInput.value && data.display_name && !direccionInput.value) {
        referenciaInput.value = data.display_name;
        huboCambio = true;
      }
      this._autoDir = {};
      Object.keys(autos).forEach(k => { if (autos[k].value !== antes[k]) this._autoDir[k] = autos[k].value; });

      const aviso = document.getElementById('autoCompletarInfo');
      if (huboCambio) {
        aviso.classList.add('visible');
        aviso.innerHTML = '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m5 12 4 4L19 6"/></svg> Datos detectados automáticamente. Puede editar abajo si necesita corregir.';
      } else {
        aviso.classList.add('visible');
        aviso.innerHTML = '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/></svg> El GPS detectó la zona pero <strong>no tiene la dirección detallada</strong> registrada. Por favor escriba la dirección manualmente abajo. Las coordenadas SÍ quedaron guardadas.';
      }
    } catch (err) {
      console.log('No se pudo auto-completar dirección:', err);
      const aviso = document.getElementById('autoCompletarInfo');
      aviso.classList.add('visible');
      aviso.innerHTML = '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/></svg> Sin internet o falló auto-completado. Escriba la dirección manualmente. Las coordenadas SÍ quedaron guardadas.';
    }
  },

  // ==================== FOTOS ====================
  configurarFoto() {
    const handler = async (e) => {
      const archivos = Array.from(e.target.files || []);
      e.target.value = '';
      const slotInicial = this.fotoSlotActivo;
      this.fotoSlotActivo = null;
      if (archivos.length) await this._agregarFotosFormulario(archivos, slotInicial);
    };
    document.getElementById('inputFotoCamara').addEventListener('change', handler);
    document.getElementById('inputFotoGaleria').addEventListener('change', handler);
  },

  _pintarFotoSlot(slot, src) {
    const slotEl = document.querySelector(`.foto-slot[data-foto="${slot}"]`);
    if (!slotEl) return;
    slotEl.innerHTML = `
        <img src="${app._esc(src)}" alt="">
        <button class="quitar" onclick="event.stopPropagation(); app.quitarFoto(${slot})"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
      `;
    slotEl.classList.add('con-foto');
  },

  /* Se comprimen de a una: varias fotos de cámara a la vez agotan la memoria de un teléfono de gama baja. */
  async _agregarFotosFormulario(archivos, slotInicial) {
    const fotosDelReporte = this.fotosTemp;
    const cupo = 6 - (this._fotosServidor || 0);   // las que ya están en el servidor también ocupan lugar
    const proximoSlot = (preferido) => {
      const elegido = preferido !== null && preferido !== undefined;
      if (fotosDelReporte.filter(Boolean).length >= cupo && !(elegido && fotosDelReporte[preferido])) return null;
      if (elegido) return preferido;
      const libre = fotosDelReporte.findIndex(f => !f);
      return libre === -1 ? null : libre;
    };
    if (proximoSlot(slotInicial) === null) { this.toast('Ya tiene 6 fotos. Quite una para agregar otra.', 'error'); return; }
    if (archivos.length > 1) this.toast(`Procesando ${archivos.length} fotos…`, 'info');
    let agregadas = 0, fallidas = 0, sinCupo = 0, preferido = slotInicial;
    for (const archivo of archivos) {
      if (this.fotosTemp !== fotosDelReporte) return;
      const slot = proximoSlot(preferido);
      if (slot === null) { sinCupo++; continue; }
      let temporizador;
      try {
        const limite = new Promise((_, rechazar) => { temporizador = setTimeout(() => rechazar(new Error('tiempo')), 30000); });
        const dataUrl = await Promise.race([this.comprimirImagen(archivo, 1280, 0.7), limite]);
        if (this.fotosTemp !== fotosDelReporte) return;
        fotosDelReporte[slot] = dataUrl;
        this._pintarFotoSlot(slot, dataUrl);
        agregadas++;
        preferido = null;
      } catch (err) {
        fallidas++;
      } finally {
        clearTimeout(temporizador);
      }
    }
    if (agregadas) this.actualizarProgreso();
    if (sinCupo || fallidas) {
      const partes = [`${agregadas} foto(s) agregada(s)`];
      if (sinCupo) partes.push(`${sinCupo} no cupieron (máximo 6)`);
      if (fallidas) partes.push(`${fallidas} no se pudieron leer`);
      this.toast(partes.join('. ') + '.', 'error');
    } else if (archivos.length > 1) {
      this.toast(`${agregadas} fotos agregadas`, 'exito');
    }
  },

  elegirVariasFotos() {
    if (this.fotosTemp.filter(Boolean).length + (this._fotosServidor || 0) >= 6) { this.toast('Ya tiene 6 fotos. Quite una para agregar otra.', 'error'); return; }
    this.fotoSlotActivo = null;
    document.getElementById('inputFotoGaleria').click();
  },

  elegirFoto(slot) {
    this.fotoSlotActivo = slot;
    document.getElementById('modalFotoOpciones').classList.add('visible');
  },

  cerrarModalFoto() {
    document.getElementById('modalFotoOpciones').classList.remove('visible');
    this.fotoSlotActivo = null;
  },

  tomarFoto(origen) {
    document.getElementById('modalFotoOpciones').classList.remove('visible');
    if (this.fotoSlotActivo === null) return;
    const input = origen === 'camara'
      ? document.getElementById('inputFotoCamara')
      : document.getElementById('inputFotoGaleria');
    input.click();
  },

  quitarFoto(slot) {
    if (this._mediosAntes && this._mediosAntes.fotos.has(this.fotosTemp[slot])) {
      this._fotosServidor = (this._fotosServidor || 0) + 1;
      this._pintarFotosYa();
      this.toast('Se quita de este teléfono. En el servidor sigue guardada: para borrarla, pídale al administrador.', 'info');
    }
    this.fotosTemp[slot] = null;
    const slotEl = document.querySelector(`.foto-slot[data-foto="${slot}"]`);
    slotEl.innerHTML = `<span class="icono"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="14" r="4"/></svg></span><span>Foto ${slot+1}</span>`;
    slotEl.classList.remove('con-foto');
    this.actualizarProgreso();
  },

  comprimirImagen(file, maxWidth, calidad) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let w = img.width, h = img.height;
          if (w > maxWidth) { h = h * maxWidth / w; w = maxWidth; }
          canvas.width = w; canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL('image/jpeg', calidad));
        };
        img.onerror = reject;
        img.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  },

  // ==================== FIRMAS ====================
  inicializarFirmas() {
    ['firmaAfectado', 'firmaComandante'].forEach(id => this.configurarCanvasFirma(id));
  },

  configurarCanvasFirma(canvasId) {
    const canvas = document.getElementById(canvasId);
    const observer = new ResizeObserver(() => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0) {
        canvas.width = rect.width * 2;
        canvas.height = rect.height * 2;
        const ctx = canvas.getContext('2d');
        ctx.scale(2, 2);
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#1a1a1a';
      }
    });
    observer.observe(canvas);

    let dibujando = false;
    let tieneFirma = false;
    const ctx = canvas.getContext('2d');

    const inicio = (e) => {
      e.preventDefault();
      dibujando = true;
      tieneFirma = true;
      const rect = canvas.getBoundingClientRect();
      const x = (e.touches?.[0]?.clientX ?? e.clientX) - rect.left;
      const y = (e.touches?.[0]?.clientY ?? e.clientY) - rect.top;
      ctx.beginPath();
      ctx.moveTo(x, y);
    };
    const dibujar = (e) => {
      if (!dibujando) return;
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const x = (e.touches?.[0]?.clientX ?? e.clientX) - rect.left;
      const y = (e.touches?.[0]?.clientY ?? e.clientY) - rect.top;
      ctx.lineTo(x, y);
      ctx.stroke();
    };
    const fin = () => {
      if (dibujando && tieneFirma) {
        const tipo = canvasId === 'firmaAfectado' ? 'afectado' : 'comandante';
        this.firmas[tipo] = canvas.toDataURL('image/png');
      }
      dibujando = false;
    };

    canvas.addEventListener('mousedown', inicio);
    canvas.addEventListener('mousemove', dibujar);
    canvas.addEventListener('mouseup', fin);
    canvas.addEventListener('mouseleave', fin);
    canvas.addEventListener('touchstart', inicio, { passive: false });
    canvas.addEventListener('touchmove', dibujar, { passive: false });
    canvas.addEventListener('touchend', fin);
  },

  limpiarFirma(canvasId) {
    const canvas = document.getElementById(canvasId);
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const tipo = canvasId === 'firmaAfectado' ? 'afectado' : 'comandante';
    this.firmas[tipo] = null;
  },

  // Redibuja las firmas guardadas en sus canvas correspondientes.
  // Se llama al cargar un borrador o al editar un reporte enviado.
  // Reintenta hasta 3 segundos por si el canvas no es visible aún.
  redibujarFirmasGuardadas() {
    ['firmaAfectado', 'firmaComandante'].forEach(canvasId => {
      const tipo = canvasId === 'firmaAfectado' ? 'afectado' : 'comandante';
      const dataURL = this.firmas[tipo];
      if (!dataURL) return;

      const canvas = document.getElementById(canvasId);
      if (!canvas) return;

      let intentos = 0;
      const dibujar = () => {
        const rect = canvas.getBoundingClientRect();
        // Si el canvas no es visible o no tiene dimensiones, reintentar
        if (rect.width === 0 || canvas.width === 0) {
          if (intentos < 30) {
            intentos++;
            setTimeout(dibujar, 100);
          }
          return;
        }

        const img = new Image();
        img.onload = () => {
          const ctx = canvas.getContext('2d');
          // Guardar transformación actual (que tiene scale 2,2 por high-DPI)
          ctx.save();
          // Resetear a identidad para dibujar al tamaño nativo del canvas
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          // Restaurar transformación (vuelve a tener scale 2,2 para futuros trazos)
          ctx.restore();
        };
        img.src = dataURL;
      };
      dibujar();
    });
  },

  // ==================== TABLAS DINÁMICAS ====================
  agregarRecurso(datos) {
    const cont = document.getElementById('tablaRecursos');
    const div = document.createElement('div');
    div.className = 'fila';
    div.innerHTML = `
      <button class="quitar-fila" onclick="this.parentElement.remove(); app.recalcularPersonal()"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
      <div class="campo">
        <label>Recurso</label>
        <select data-campo="recurso" onchange="app.cambioTipoRecurso(this)">
          <option value="">-- Seleccione --</option>
          ${app._flotaOpciones()}
          <option value="Personal">Personal (llegó por su cuenta)</option>
          <option>Otro</option>
        </select>
        <input type="text" data-campo="recurso_otro" placeholder="¿Cuál? Ej.: lancha, moto" style="display:none; margin-top: 6px;">
        <small class="rec-nota" hidden>Llegaron por sus propios medios, no en un vehículo de la estación.</small>
      </div>
      <div class="campo" data-caja-resp hidden>
        <label data-rotulo>Responsable / Maquinista</label>
        <div class="nombre-con-ci">
          <input type="text" data-campo="responsable" autocomplete="off" placeholder="Escriba y elija el nombre" oninput="app._alEscribirNombre(this)" onchange="app._revisarNombre(this)" onblur="app._alSalirNombre(this, event)">
          <button type="button" class="btn-ci" title="Marcar como Comandante de Incidente (quien dirigió en el lugar)" onclick="app.marcarComandante(this)"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z"/></svg></button>
        </div>
      </div>
      <div class="campo personal-bloque" hidden>
        <label data-rotulo>Otros bomberos en este vehículo (tripulantes)</label>
        <div class="personal-lista" data-personal></div>
        <button type="button" class="agregar-personal" onclick="app.agregarBombero(this)">+ Agregar bombero</button>
      </div>
    `;
    cont.appendChild(div);

    if (datos) {
      const sel = div.querySelector('[data-campo="recurso"]');
      /* v6.10: la misma lista que arriba, no una copia aparte — así un reporte
         VIEJO cuyo recurso ya no está en el catálogo (p. ej. "Carro tanque 1" de
         antes de hoy) cae en "Otro" con el texto original visible, en vez de
         desaparecer. Es exactamente el comportamiento que ya existía; solo se
         corrige que estuviera duplicada y pudiera desalinearse con el select. */
      const opciones = this._flotaIndicativos().concat(['Personal', 'Otro']);
      if (opciones.includes(datos.recurso)) {
        sel.value = datos.recurso;
      } else if (datos.recurso) {
        sel.value = 'Otro';
        div.querySelector('[data-campo="recurso_otro"]').value = datos.recurso;
        div.querySelector('[data-campo="recurso_otro"]').style.display = 'block';
      }
      // v6.46 (PLAN-20260915-01): cantidad y código ya no se piden. Los de reportes VIEJOS se conservan
      // en el dataset de la fila para no perderlos al re-guardar (leerRecursos los lee de ahí).
      div.dataset.cantidad = datos.cantidad != null ? String(datos.cantidad) : '';
      div.dataset.codigo = datos.codigo || '';
      div.querySelector('[data-campo="responsable"]').value = datos.responsable || '';
      this._revisarNombre(div.querySelector('[data-campo="responsable"]'));
      if (datos.personal && Array.isArray(datos.personal)) {
        datos.personal.forEach(nombre => this.agregarBomberoConNombre(div, nombre));
      }
      this.cambioTipoRecurso(sel);   // al final: en "Personal" pasa todos los nombres a una sola lista
      // En "Personal" la cantidad es el número de nombres. Si la guardada ya cuadraba, se vuelve a contar al editar.
      if (sel.value === 'Personal' && +div.dataset.cantidad === [...div.querySelectorAll('[data-personal] input')].filter(i => i.value.trim()).length) div.dataset.cantidad = '';
    }
  },

  cambioTipoRecurso(select) {
    const fila = select.closest('.fila');
    const otroInput = fila.querySelector('[data-campo="recurso_otro"]');
    const esOtro = select.value === 'Otro';
    otroInput.style.display = esOtro ? 'block' : 'none';
    // "Personal" = llegaron por su cuenta: no hay a cargo ni tripulantes, solo una lista de nombres.
    const esPersonal = select.value === 'Personal';
    const resp = fila.querySelector('[data-campo="responsable"]'), lista = fila.querySelector('[data-personal]');
    const estrella = x => x.parentElement.querySelector('.btn-ci');
    if (esPersonal) {
      if (resp.value.trim()) {
        this.agregarBomberoConNombre(fila, resp.value);
        const item = lista.lastElementChild;
        lista.prepend(item);
        if (estrella(resp).classList.contains('activo')) { estrella(resp).classList.remove('activo'); item.querySelector('.btn-ci').classList.add('activo'); }
        resp.value = ''; this._revisarNombre(resp);
      }
      if (!lista.children.length) this.agregarBomberoConNombre(fila, '');
    } else {
      // Se arrepintió de "Personal": el primero vuelve a su casilla y no quedan filas vacías.
      [...lista.children].filter(i => !i.querySelector('input').value.trim()).forEach(i => i.remove());
      const item = lista.firstElementChild;
      if (item && !resp.value.trim()) {
        resp.value = item.querySelector('input').value;
        estrella(resp).classList.toggle('activo', item.querySelector('.btn-ci').classList.contains('activo'));
        item.remove(); this._revisarNombre(resp);
      }
    }
    const rotulos = esPersonal ? ['', 'Bomberos que llegaron por su cuenta']
      : esOtro ? ['Bombero a cargo', 'Otros bomberos con este recurso'] : ['Responsable / Maquinista', 'Otros bomberos en este vehículo (tripulantes)'];
    fila.querySelectorAll('[data-rotulo]').forEach((l, i) => { l.textContent = rotulos[i]; });
    fila.querySelector('.rec-nota').hidden = !esPersonal;
    // Sin elegir el recurso no se piden nombres (salvo que un reporte viejo ya los traiga).
    const espera = !select.value && !resp.value.trim() && !lista.children.length;
    fila.querySelector('[data-caja-resp]').hidden = esPersonal || espera;
    fila.querySelector('.personal-bloque').hidden = espera;
    this.recalcularPersonal();
  },

  agregarBombero(btn) {
    this.agregarBomberoConNombre(btn.closest('.fila'), '');
  },

  agregarBomberoConNombre(filaRecurso, nombre) {
    const lista = filaRecurso.querySelector('[data-personal]');
    const item = document.createElement('div');
    item.className = 'item-personal';
    item.innerHTML = `
      <input type="text" autocomplete="off" placeholder="Escriba y elija el nombre" value="${app._esc(String(nombre || ''))}" oninput="app._alEscribirNombre(this)" onchange="app._revisarNombre(this)" onblur="app._alSalirNombre(this, event)">
      <button type="button" class="btn-ci" title="Marcar como Comandante de Incidente (quien dirigió en el lugar)" onclick="app.marcarComandante(this)"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z"/></svg></button>
      <button type="button" class="quitar-personal" onclick="this.parentElement.remove(); app.recalcularPersonal();"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    `;
    lista.appendChild(item);
    if (nombre) this._revisarNombre(item.querySelector('input'));
    this.recalcularPersonal();
  },

  // ============ PERSONAL: roster, autocompletar, auto-suma ============
  // v5.98: lista de nombres VIGENTE para autocompletar y para validar.
  // Orden de preferencia: lo que se leyó de la hoja (this._rosterVivo) →
  // la semilla del código. Nunca devuelve vacío, así que si falla la red o
  // la caché, la app se comporta como antes y no queda peor.
  _rosterVigente() {
    if (Array.isArray(this._rosterVivo) && this._rosterVivo.length) return this._rosterVivo;
    return (typeof ROSTER_BOMBEROS !== 'undefined') ? ROSTER_BOMBEROS : [];
  },

  // v5.98: la hoja Personal_CBVI manda. Se llama al restaurar sesión y tras
  // iniciar sesión. Primero pinta lo cacheado (instantáneo y funciona SIN
  // señal), luego refresca desde el backend en segundo plano.
  // Inírida se queda sin cobertura por días: por eso nunca se bloquea ni se
  // borra la caché ante un fallo de red.
  async _cargarRosterDesdeHoja() {
    // 1) Caché primero — sirve offline y evita parpadeo.
    try {
      const cache = await DB.obtenerConfig('roster_personal');
      if (Array.isArray(cache) && cache.length) {
        this._rosterVivo = cache;
      }
    } catch (e) { /* sin caché: seguimos con la semilla */ }

    // 2) Refresco desde la hoja (solo si hay internet).
    if (!navigator.onLine) return;
    try {
      // El interceptor de fetch agrega idToken y pase automáticamente.
      const r = await fetch(URL_BACKEND, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ accion: 'listarTodoPersonal' })
      });
      const d = await r.json();
      if (!d || !d.ok || !Array.isArray(d.personal)) return;
      const nombres = d.personal
        .map(p => String((p && p.nombre) || '').trim())
        .filter(n => n !== '');
      // Si la hoja viniera vacía, NO se pisa lo que ya funciona.
      if (!nombres.length) return;
      this._rosterVivo = nombres;
      await DB.guardarConfig('roster_personal', nombres);
    } catch (e) {
      /* silencioso: sin señal se sigue usando la caché o la semilla */
    }
  },

  /* v6.10: llena el <select> de "Nueva Actividad <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m9 5 7 7-7 7"/></svg> Recursos / Vehículos" desde
     VEHICULOS_CBVI (única fuente). El HTML solo trae el placeholder; el resto se
     pinta acá, igual que inicializarCheckboxes() pinta TIPOS_EVENTO. Los otros
     dos usos (reporte de emergencia, editor de actividad) mapean el mismo
     arreglo directamente donde arman su HTML — no necesitan pasar por acá. */
  poblarSelectVehiculos() {
    const sel = document.getElementById('actRecursoTipo');
    if (!sel) return;
    sel.innerHTML = '<option value="">Tipo de vehículo...</option>'
      + this._flotaOpciones()
      + '<option value="Otro">Otro</option>';
  },

  // v5.95: se eliminó una definición duplicada (débil, sin quitar tildes) de
  // _normNombre que había aquí — la vigente (fuerte) vive junto a _cedKey.

  // v5.63 (BUG decimales): redondea a 1 decimal — evita "28.099999999999994h"
  _r1(n) {
    return Math.round((Number(n) || 0) * 10) / 10;
  },

  // v5.63 (BUG duplicados): normalización FUERTE de nombres — mayúsculas,
  // sin tildes y Ñ→N. Así "GERMÁN ROJAS" == "GERMAN ROJAS" y "MARIÑO" == "MARINO".
  _normFuerte(s) {
    return (s || '').toString().trim().toUpperCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ');
  },

  // v5.63 (anti-fallas): confirmación async con modal propio (APK-safe)
  _confirmarAsync(mensajeHTML, txtOk, txtCancel) {
    return new Promise((resolve) => {
      const modal = document.createElement('div');
      modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.55);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;';
      modal.className = 'cbvi-modal-js';   // v6.11: sin esto ninguna regla CSS lo alcanza
      modal.innerHTML = '<div style="background:#fff;border-radius:16px;padding:22px;max-width:340px;width:100%;box-shadow:0 8px 32px rgba(0,0,0,0.3);">'
        + '<div style="font-size:14px;color:#333;margin-bottom:16px;line-height:1.5;">'+mensajeHTML+'</div>'
        + '<div style="display:flex;gap:10px;">'
        + '<button id="_caCancel" style="flex:1;padding:12px;background:#f5f5f5;color:#333;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:13px;">'+(txtCancel||'Cancelar')+'</button>'
        + '<button id="_caOk" style="flex:1;padding:12px;background:#1e8449;color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:13px;">'+(txtOk||'Continuar')+'</button>'
        + '</div></div>';
      document.body.appendChild(modal);
      const fin = (v) => { try { app._cerrarModalJS(modal); } catch(e){} resolve(v); };
      modal.querySelector('#_caCancel').onclick = () => fin(false);
      modal.querySelector('#_caOk').onclick = () => fin(true);
    });
  },

  /* Nombre de la base que corresponde a lo escrito. Exacto (sin contar tildes ni mayúsculas) o ''. */
  _nombreDeBase(texto) {
    const n = this._normFuerte(texto);
    return n ? (this._rosterVigente().find(x => this._normFuerte(x) === n) || '') : '';
  },

  /* Hasta 3 nombres de la base parecidos a lo escrito: tolera nombres incompletos, en otro orden y
     una o dos letras cambiadas. Nunca reemplaza solo: la unidad elige. */
  _sugerirNombres(texto) {
    const partes = s => this._normFuerte(s).split(/[^A-Z0-9]+/).filter(x => x.length > 1);
    const distancia = (a, b) => {
      let fila = Array.from({ length: b.length + 1 }, (_, j) => j);
      for (let i = 1; i <= a.length; i++) {
        const nueva = [i];
        for (let j = 1; j <= b.length; j++) nueva[j] = Math.min(fila[j] + 1, nueva[j - 1] + 1, fila[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        fila = nueva;
      }
      return fila[b.length];
    };
    const parecido = (a, b) => {
      if (a === b) return 3;
      const corto = Math.min(a.length, b.length);
      if (corto >= 3 && (a.startsWith(b) || b.startsWith(a))) return 2;
      return corto >= 4 && distancia(a, b) <= (corto >= 7 ? 2 : 1) ? 2 : 0;
    };
    const q = partes(texto);
    if (!q.length) return [];
    return this._rosterVigente().map(nombre => {
      const libres = partes(nombre);
      let puntos = 0, aciertos = 0;
      q.forEach(a => {
        let mejor = 0, cual = -1;
        libres.forEach((b, i) => { const p = parecido(a, b); if (p > mejor) { mejor = p; cual = i; } });
        if (cual >= 0) { puntos += mejor; aciertos++; libres.splice(cual, 1); }
      });
      return { nombre, puntos, vale: aciertos >= 2 || aciertos / q.length > 0.6 };
    }).filter(x => x.vale).sort((a, b) => b.puntos - a.puntos).slice(0, 3).map(x => x.nombre);
  },

  /* ═══ Una persona por casilla ═══ */
  /* Qué hay escrito en una casilla de personal. No cambia nada: solo lo reconoce.
     estado: 'una' (es ese nombre de la base), 'varias', 'dudoso' (se parece a alguien), 'ninguna' o 'vacio'. */
  _analizarNombre(texto) {
    const base = this._rosterVigente(), norm = this._normFuerte(texto);
    if (!norm || !base.length) return { estado: 'vacio', personas: [] };
    const clave = s => this._normFuerte(s).replace(/[^A-Z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    const gente = base.map(n => ({ n, p: clave(n) })), propias = new Set(gente.flatMap(g => g.p));
    const exacta = p => (gente.find(g => g.p.join(' ') === p.join(' ')) || {}).n || '';
    const una = n => ({ estado: 'una', personas: [{ nombre: n, texto: n, sug: [n] }] });
    const directo = this._nombreDeBase(texto) || exacta(clave(texto));
    if (directo) return una(directo);
    // "Bro", "Capitán", "(foto)"… no son parte del nombre, salvo que alguien de la base se llame así.
    const trato = p => !propias.has(p) && (/^\d+$/.test(p) || /^(BROS?|BOMB|BOMBER[OA]S?|CAPITAN|CAP|CT|TENIENTE|TTE|TE|ST|SUBTENIENTE|SARGENTO|SGTO|SG|CABO|CBO|ASPIRANTE|ASP|MAQUINISTA|MAQ|COMANDANTE|CDTE|UNIDAD(ES)?|SRA?|DON|DONA|DRA?|FOTOS?)$/.test(p));
    const trozos = [[]];
    norm.replace(/[,;/+&|]|\s-\s|\bE(?=\s+H?I)|(^|\s)Y(?=\s)/g, m => m.trim() === 'Y' && propias.has('Y') ? m : ' , ').replace(/[^A-Z0-9 ,]/g, ' ').split(/\s+/).forEach(p => {
      if (!p) return;
      if (p === ',' || trato(p)) { if (trozos[trozos.length - 1].length) trozos.push([]); } else trozos[trozos.length - 1].push(p);
    });
    const persona = p => { const n = exacta(p), t = p.join(' '); return { nombre: n, texto: n || t, sug: n ? [n] : this._sugerirNombres(t) }; };
    let personas = trozos.filter(t => t.length).map(persona), seguro = true;
    if (personas.length > 1) {   // un pedazo suelto que no se parece a nadie no es otra persona
      const valen = personas.filter(x => x.nombre || x.sug.length || x.texto.includes(' '));
      if (valen.length < 2) personas = [persona(trozos.flat())]; else personas = valen;
    }
    if (personas.length === 1 && !personas[0].nombre) {
      const seguidas = this._partirSeguidos(trozos.flat(), gente);
      if (seguidas.length > 1) { personas = seguidas.map(persona); seguro = false; }
    }
    if (!personas.length) return { estado: 'ninguna', personas: [], limpio: '' };
    if (personas.length > 1) {
      personas = personas.filter((x, i) => !x.nombre || personas.findIndex(y => y.nombre === x.nombre) === i);
      if (personas.length > 1) return { estado: 'varias', personas, seguro };
    }
    if (personas[0].nombre) return una(personas[0].nombre);
    return { estado: personas[0].sug.length ? 'dudoso' : 'ninguna', personas, limpio: personas[0].texto };
  },

  /* "JEFERSON RANGEL ARIEL CARDENAS" → dos grupos. Solo cuenta un grupo que empiece por un nombre y traiga un apellido
     de la misma persona de la base; si sobra algo que no es de nadie, no se parte. */
  _partirSeguidos(palabras, gente) {
    const grupos = [];
    for (let i = 0; i < palabras.length;) {
      let largo = 0;
      gente.forEach(g => {
        const ini = g.p.indexOf(palabras[i]); if (ini < 0 || ini > 1) return;
        const quedan = g.p.slice(); let n = 0, apellido = false;
        while (i + n < palabras.length) { const k = quedan.indexOf(palabras[i + n]); if (k < 0) break; if (k >= Math.min(2, g.p.length - 1)) apellido = true; quedan[k] = ''; n++; }
        if (n > 1 && apellido && n > largo) largo = n;
      });
      if (!largo) return [];
      grupos.push(palabras.slice(i, i + largo)); i += largo;
    }
    return grupos;
  },

  _casillasNombre() { return [...document.querySelectorAll('#tablaRecursos [data-campo="responsable"], #tablaRecursos [data-personal] input')]; },
  _casillaFirma() { return document.getElementById('f_comandante_nombre'); },
  _baseBajada() { return Array.isArray(this._rosterVivo) && this._rosterVivo.length > 0; },

  /* Sirve tal como está: es de la base, es una persona nueva con cédula, o ya venía en un reporte recibido. */
  _nombreAceptado(texto) {
    const k = this._normFuerte(texto);
    return !!(this._nombreDeBase(texto) || (this._nuevas || {})[k] || (this._nombresPrevios && this._nombresPrevios.has(k)));
  },

  /* true = se puede seguir. Lleva a la primera casilla con un nombre que no es de la base. Nunca frena si el teléfono
     todavía no ha bajado la base, ni si la revisión misma falla. */
  _exigirNombres(paso) {
    try {
      if (!this._baseBajada()) return true;
      const firma = this._casillaFirma(), casillas = (paso === 'firma' ? [] : this._casillasNombre()).concat(paso === 'equipo' || !firma ? [] : firma);
      const malas = () => casillas.filter(i => i.value.trim() && !this._nombreAceptado(i.value));
      malas().forEach(i => this._revisarNombre(i));   // lo que se arregla solo, se arregla
      const quedan = malas();
      if (!quedan.length) return true;
      const va = quedan[0] === firma ? 'firma' : 'equipo';
      if (this._pasosActivo && this._paso !== va) this._pasosIr(va);
      const a = this._analizarNombre(quedan[0].value);
      try { quedan[0].scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
      this.toast(a.estado === 'varias' ? (va === 'firma' ? 'Firma una sola persona. Elija quién llena el reporte.' : 'En cada casilla va una sola persona. Toque Separarlas.')
        : quedan.length > 1 ? 'Hay ' + quedan.length + ' nombres que no están en la base. Corríjalos para seguir.' : '"' + quedan[0].value.trim() + '" no está en la base. Elija el nombre para seguir.', 'error');
      return false;
    } catch (e) { return true; }
  },

  /* Lista de la base mientras se escribe. Sale del teléfono: funciona sin señal. */
  _alEscribirNombre(input) {
    this.recalcularPersonal();
    const caja = input.closest('.item-personal') || input.closest('.campo');
    const aviso = caja.querySelector('.nombre-aviso'); if (aviso) aviso.remove();
    input.classList.remove('nombre-ok', 'nombre-duda');
    let lista = caja.querySelector('.nombre-lista');
    const q = this._normFuerte(input.value).split(/[^A-Z0-9]+/).filter(Boolean), exacto = this._nombreDeBase(input.value);
    const hay = q.join('').length < 2 || exacto ? [] : this._rosterVigente().filter(n => {
      const p = this._normFuerte(n).split(/[^A-Z0-9]+/);
      return q.every(a => { const k = p.findIndex(b => b.startsWith(a)); if (k >= 0) p.splice(k, 1); return k >= 0; });
    }).slice(0, 6);
    if (!hay.length) { if (lista) lista.remove(); return; }
    if (!lista) { lista = document.createElement('div'); lista.className = 'nombre-lista'; caja.appendChild(lista); }
    // mousedown sin efecto: si la casilla perdiera el foco antes del toque, la pantalla se movería y se tocaría otra cosa.
    lista.innerHTML = hay.map(n => '<button type="button" data-nombre="' + this._esc(n) + '" onmousedown="event.preventDefault()" onclick="app._elegirNombre(this)">' + this._esc(n) + '</button>').join('');
  },

  _alSalirNombre(input, ev) {
    const caja = input.closest('.item-personal') || input.closest('.campo'), lista = caja && caja.querySelector('.nombre-lista');
    if (lista && !(ev && ev.relatedTarget && lista.contains(ev.relatedTarget))) lista.remove();
  },

  /* Al salir de un campo de personal: si es alguien de la base queda escrito igual que allá; si no, dice qué hacer ahí mismo. */
  _revisarNombre(input) {
    const caja = input.closest('.item-personal') || input.closest('.campo');
    caja.querySelectorAll('.nombre-aviso, .nombre-lista').forEach(x => x.remove());
    input.classList.remove('nombre-ok', 'nombre-duda');
    if (!input.value.trim() || !this._rosterVigente().length) return;
    const a = this._analizarNombre(input.value), nueva = (this._nuevas || {})[this._normFuerte(input.value)];
    const firma = input.id === 'f_comandante_nombre';
    if (a.estado === 'una') {
      if (firma && this._normFuerte(input.value) === this._firmaDe) this._firmaDe = this._normFuerte(a.personas[0].nombre);   // misma persona, mejor escrita
      input.value = a.personas[0].nombre; input.classList.add('nombre-ok'); this.recalcularPersonal(); return; }
    const aviso = document.createElement('div');
    aviso.className = 'nombre-aviso';
    aviso.setAttribute('role', 'status');
    if (nueva) {
      input.classList.add('nombre-ok'); aviso.classList.add('es-nueva');
      aviso.innerHTML = '<small>Persona nueva, con cédula ' + this._esc(nueva.cedula) + '. Un administrador la aprueba después.</small>';
      caja.appendChild(aviso); return;
    }
    input.classList.add('nombre-duda');
    const boton = (n, txt, f, clase) => '<button type="button"' + (clase ? ' class="' + clase + '"' : '') + ' data-nombre="' + this._esc(n) + '" onclick="app.' + f + '(this)">' + this._esc(txt) + '</button>';
    const noEsta = boton('', 'No está en la lista: es una persona nueva', '_personaNueva', 'nombre-otra');
    if (a.estado === 'varias' && firma) {
      aviso.innerHTML = '<p>Firma una sola persona. ¿Quién llena el reporte?</p>' + a.personas.map(p => boton(this._nombreProbable(p), this._nombreProbable(p), '_elegirNombre')).join('');
    } else if (a.estado === 'varias') {
      aviso.innerHTML = '<p>Aquí hay ' + a.personas.length + ' personas y en cada casilla va una sola.</p><ul>'
        + a.personas.map(p => '<li>' + this._esc(this._nombreProbable(p)) + '</li>').join('') + '</ul>'
        + boton('', 'Separarlas', '_separarNombres') + (a.seguro ? '' : noEsta);
    } else {
      const sug = a.personas.length ? a.personas[0].sug : [];
      aviso.innerHTML = '<p>' + (sug.length ? 'Ese nombre no está en la base. ¿Es alguno de estos?' : 'Ese nombre no está en la base. Revise cómo está escrito.') + '</p>'
        + sug.map(n => boton(n, n, '_elegirNombre')).join('') + noEsta
        + (firma ? '' : '<small>Si es de otra institución, quítelo de aquí y anótelo en «¿Quién más apoyó?».</small>');
    }
    caja.appendChild(aviso);
  },

  /* Con un solo parecido se propone ese; con más, se deja lo escrito y la unidad elige. */
  _nombreProbable(p) { return p.nombre || (p.sug.length === 1 ? p.sug[0] : p.texto); },

  _elegirNombre(btn) {
    const caja = btn.closest('.item-personal') || btn.closest('.campo');
    const input = caja.querySelector('input');
    input.value = btn.dataset.nombre;
    this._revisarNombre(input);
    if (input === this._casillaFirma()) this._firmaCambio();
    this.recalcularPersonal();
    this._programarAutoguardado();
  },

  /* La primera persona queda en la casilla y las demás pasan a casillas nuevas del mismo vehículo. */
  _separarNombres(btn) {
    const caja = btn.closest('.item-personal') || btn.closest('.campo'), input = caja.querySelector('input'), fila = caja.closest('.fila');
    const todos = this._analizarNombre(input.value).personas.map(p => this._nombreProbable(p));
    const ya = new Set(this._casillasNombre().filter(i => i !== input).map(i => this._normFuerte(i.value)).filter(Boolean));
    const van = todos.filter(n => !ya.has(this._normFuerte(n)));
    // Si a quien dirigió lo tenían escrito también en otra casilla, la estrella se va con esa persona.
    const estrella = input.parentElement.querySelector('.btn-ci');
    if (estrella && estrella.classList.contains('activo') && van[0] !== todos[0]) { estrella.classList.remove('activo'); this._marcarComandantePorNombre(todos[0]); }
    input.value = van[0] || '';
    this._revisarNombre(input);
    van.slice(1).forEach(n => this.agregarBomberoConNombre(fila, n));
    if (!van.length && caja.classList.contains('item-personal')) caja.remove();
    this.recalcularPersonal();
    this._programarAutoguardado();
    this.toast('Listo: una persona en cada casilla', 'exito');
  },

  /* Alguien que todavía no está en la base: nombre completo y cédula. El reporte sale y un administrador aprueba después. */
  async _personaNueva(btn) {
    const input = (btn.closest('.item-personal') || btn.closest('.campo')).querySelector('input');
    const escrito = input.value, a = this._analizarNombre(escrito);
    let nombre = a.limpio || escrito.trim(), cedula = '', error = '';
    while (true) {
      const listo = this._confirmarAsync('<b>Persona nueva</b><p class="nueva-ayuda">Escriba el nombre completo y la cédula. Un administrador la aprueba después; el reporte sale igual.</p>'
        + '<label class="nueva-campo">Nombre completo<input type="text" id="_pnNombre" autocomplete="off" value="' + this._esc(nombre) + '"></label>'
        + '<label class="nueva-campo">Cédula<input type="text" id="_pnCedula" inputmode="numeric" autocomplete="off" value="' + this._esc(cedula) + '"></label>'
        + (error ? '<p class="nueva-error" role="alert">' + this._esc(error) + '</p>' : ''), 'Guardar', 'Cancelar');
      const cN = document.getElementById('_pnNombre'), cC = document.getElementById('_pnCedula');
      setTimeout(() => { try { (nombre.includes(' ') ? cC : cN).focus(); } catch (e) {} }, 60);
      if (!(await listo) || !input.isConnected || input.value !== escrito) return;
      nombre = cN.value.toUpperCase().replace(/\s+/g, ' ').trim(); cedula = cC.value.replace(/[.\s-]/g, '');
      const b = this._analizarNombre(nombre);
      if (b.estado === 'una') { nombre = b.personas[0].nombre; break; }   // sí estaba: queda el de la base
      error = b.estado === 'varias' && b.seguro ? 'Escriba una sola persona.' : nombre.split(' ').length < 2 ? 'Escriba el nombre y el apellido.'
        : !/^\d{5,11}$/.test(cedula) ? 'La cédula debe tener entre 5 y 11 números.' : '';
      if (!error) { this._nuevas = Object.assign({}, this._nuevas, { [this._normFuerte(nombre)]: { nombre, cedula } }); break; }
    }
    input.value = nombre;
    this._revisarNombre(input);
    if (input === this._casillaFirma()) this._firmaCambio();
    this.recalcularPersonal();
    this._programarAutoguardado();
  },

  /* Si firma otra persona, el grado y la cédula de la anterior no pueden quedarse. Los de la propia cuenta sí se conocen. */
  _firmaCambio() {
    const k = this._normFuerte(this._casillaFirma().value), u = this.usuario || {};
    if (k === this._firmaDe) return;
    this._firmaDe = k;
    const mia = k && k === this._normFuerte(u.nombreCompleto || ''), nueva = (this._nuevas || {})[k];
    document.getElementById('f_comandante_grado').value = mia ? u.grado || '' : '';
    document.getElementById('f_comandante_cc').value = mia ? u.cedula || '' : nueva ? nueva.cedula : '';
  },

  /* Reporte creado cuando ya firmaba quien lo llena. */
  _firmaLlena(r) { return new Date(r.fechaCreacion || 0) >= new Date(FIRMA_LLENA_DESDE); },

  /* Todo reporte nuevo con gente dice quién dirigió. */
  _faltaEstrella(r) {
    return !r.consecutivo && !String(r.comandanteIncidente || '').trim() && (r.recursos || []).some(x => String(x.responsable || '').trim() || (x.personal || []).some(n => String(n || '').trim()));
  },

  /* Personas nuevas que de verdad quedaron en el reporte. */
  _personasNuevasDelForm() {
    const van = new Set(this._casillasNombre().concat(this._casillaFirma() || []).map(i => this._normFuerte(i.value)));
    return Object.keys(this._nuevas || {}).filter(k => van.has(k) && !this._nombreDeBase(this._nuevas[k].nombre)).map(k => this._nuevas[k]);
  },

  /* Maquinista de una actividad: alguien de la base o ya puesto en el personal de esa actividad. null = no se acepta. */
  _nombreParaActividad(escrito, gente, cedula) {
    if (!escrito) return '';
    const a = this._analizarNombre(escrito), n = this._normFuerte(escrito);
    if (a.estado === 'una') return a.personas[0].nombre;
    const puesto = (gente || []).find(x => this._normFuerte(x.nombre) === n);
    if (puesto) return puesto.nombre;
    if (a.estado === 'varias' && a.seguro) { this.toast('Escriba una sola persona como maquinista', 'error'); return null; }
    if (cedula || !this._baseBajada()) return escrito;
    this.toast('"' + escrito + '" no está en la base. Elija el nombre de la lista' + (a.personas.length && a.personas[0].sug.length ? ': ¿' + a.personas[0].sug[0] + '?' : ' o agréguelo primero al personal.'), 'error');
    return null;
  },

  // v5.63 (BUG anti-tontos): revisa los nombres del personal del reporte contra
  // la base de bomberos. Si hay nombres desconocidos (typo, tilde, apodo),
  // avisa ANTES de enviar → menos duplicados en Operatividad.
  _nombresDesconocidosEnForm() {
    // v5.98: valida contra la lista VIGENTE (hoja → caché → semilla). Antes
    // usaba la lista congelada del código: alertaba "nombre desconocido" con
    // personal real recién agregado y dejaba pasar en silencio a los retirados.
    const conocidos = new Set(this._rosterVigente().map(n => this._normFuerte(n)).concat(Object.keys(this._nuevas || {})));
    const desconocidos = [];
    const revisar = (n) => {
      const norm = this._normFuerte(n);
      if (norm && !conocidos.has(norm) && desconocidos.indexOf(n.trim()) === -1) desconocidos.push(n.trim());
    };
    document.querySelectorAll('#tablaRecursos .fila').forEach(fila => {
      const resp = fila.querySelector('[data-campo="responsable"]');
      if (resp && resp.value.trim()) revisar(resp.value);
      fila.querySelectorAll('[data-personal] input').forEach(i => { if (i.value.trim()) revisar(i.value); });
    });
    return desconocidos;
  },

  // ═══ v5.63 (BUG doble click): bloqueo universal de botones ═══
  // Envuelve cualquier acción async: deshabilita el botón, muestra spinner
  // "Cargando..." y lo restaura al terminar (éxito o error). Si el usuario
  // vuelve a tocar mientras corre, se ignora → NO más registros duplicados.
  async _conBloqueo(btn, textoCargando, fn) {
    if (btn && btn.dataset && btn.dataset.ocupado === '1') return; // ya corriendo
    let htmlOrig = '';
    if (btn) {
      btn.dataset.ocupado = '1';
      htmlOrig = btn.innerHTML;
      btn.disabled = true;
      btn.style.opacity = '0.65';
      btn.innerHTML = '<span class="ld-despacho"><i></i><i></i><i></i></span> ' + (textoCargando || 'Cargando...');
    }
    try {
      await fn();
    } finally {
      if (btn) {
        btn.dataset.ocupado = '';
        btn.disabled = false;
        btn.style.opacity = '';
        btn.innerHTML = htmlOrig;
      }
    }
  },

  // Cuenta personas distintas desde el FORMULARIO (comandante + responsables + tripulantes)
  resumenPersonalDeForm() {
    const nombres = [];
    const ic = this._nombreComandanteMarcado();
    if (ic) nombres.push(ic);
    document.querySelectorAll('#tablaRecursos .fila').forEach(fila => {
      const resp = fila.querySelector('[data-campo="responsable"]');
      if (resp && resp.value.trim()) nombres.push(resp.value);
      fila.querySelectorAll('[data-personal] input').forEach(i => {
        if (i.value.trim()) nombres.push(i.value);
      });
    });
    const vistos = new Set();
    nombres.forEach(n => vistos.add(this._normNombre(n)));
    return { total: vistos.size, comandante: ic.trim() };
  },

  // Cuenta personas distintas desde un REPORTE guardado (para el PDF)
  resumenPersonalDeReporte(r) {
    const nombres = [];
    if (r.comandanteIncidente && String(r.comandanteIncidente).trim()) nombres.push(r.comandanteIncidente);
    (r.recursos || []).forEach(rec => {
      if (rec.responsable && String(rec.responsable).trim()) nombres.push(rec.responsable);
      (rec.personal || []).forEach(n => { if (n && String(n).trim()) nombres.push(n); });
    });
    const vistos = new Set();
    nombres.forEach(n => vistos.add(this._normNombre(n)));
    return { total: vistos.size, comandante: (r.comandanteIncidente || '').toString().trim() };
  },

  recalcularPersonal() {
    const { total, comandante } = this.resumenPersonalDeForm();
    const elTotal = document.getElementById('totalPersonalAuto');
    if (elTotal) elTotal.textContent = total;
    const elCmd = document.getElementById('comandanteIncidenteAuto');
    if (elCmd) elCmd.textContent = comandante || '— (sin asignar) · marque con ⭐';
  },

  // Marca/desmarca a una persona como Comandante de Incidente (solo uno)
  marcarComandante(btn) {
    const yaActivo = btn.classList.contains('activo');
    document.querySelectorAll('#tablaRecursos .btn-ci.activo').forEach(b => b.classList.remove('activo'));
    if (!yaActivo) btn.classList.add('activo');
    document.getElementById('tablaRecursos').classList.remove('cbvi-campo-error');
    this.recalcularPersonal();
  },

  // Nombre de la persona marcada con la estrella (Comandante de Incidente)
  _nombreComandanteMarcado() {
    const btn = document.querySelector('#tablaRecursos .btn-ci.activo');
    if (!btn) return '';
    const inp = btn.parentElement.querySelector('input');
    return inp ? (inp.value || '').trim() : '';
  },

  // Al editar: marca la estrella de la persona cuyo nombre coincide con el CI guardado
  _marcarComandantePorNombre(nombre) {
    if (!nombre) return;
    const deBase = this._analizarNombre(nombre);   // la casilla pudo quedar con el nombre de la base
    const norm = this._normNombre(nombre), norm2 = deBase.estado === 'una' ? this._normNombre(deBase.personas[0].nombre) : norm;
    document.querySelectorAll('#tablaRecursos .btn-ci').forEach(b => {
      const inp = b.parentElement.querySelector('input');
      if (inp && [norm, norm2].includes(this._normNombre(inp.value))) b.classList.add('activo');
    });
  },

  agregarVictima(datos) {
    const cont = document.getElementById('tablaVictimas');
    const div = document.createElement('div');
    div.className = 'fila';
    const tipo = datos ? String(datos.tipo || '') : (Object.keys(CONTADOR_VICTIMA).find(t => this._sinFicha[t] > 0) || '');
    const opciones = TIPOS_VICTIMA.some(x => x[0] === tipo) || !tipo ? TIPOS_VICTIMA : TIPOS_VICTIMA.concat([[tipo, tipo]]);
    div.innerHTML = `
      <button class="quitar-fila" onclick="app._quitarVictima(this)"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
      <div class="campo">
        <label>¿Cómo está la persona?</label>
        <select data-campo="tipo" onchange="app._cambioTipoVictima(this)">
          <option value="">-- Seleccione --</option>
          ${opciones.map(x => '<option value="' + app._esc(x[0]) + '">' + app._esc(x[1]) + '</option>').join('')}
        </select>
      </div>
      <div class="campo-fila">
        <div class="campo"><label>Nombre</label><input type="text" data-campo="nombre" placeholder="Si no se sabe: Sin identificar"></div>
        <div class="campo"><label>Edad</label><input type="number" data-campo="edad" min="0"></div>
      </div>
      <div class="campo"><label>Lesiones</label><input type="text" data-campo="lesiones" placeholder="Ej. quemaduras de 2do grado"></div>
      <div class="campo"><label>Atención brindada</label><input type="text" data-campo="atencion" placeholder="Ej. primeros auxilios, oxígeno"></div>
      <div class="campo"><label>Trasladado a</label><input type="text" data-campo="traslado" placeholder="Ej. Hospital. Si no hubo traslado, déjelo vacío"></div>
    `;
    cont.appendChild(div);
    if (datos) {
      div.querySelectorAll('[data-campo]').forEach(inp => {
        if (datos[inp.dataset.campo] !== undefined) inp.value = datos[inp.dataset.campo];
      });
    } else div.querySelector('[data-campo="tipo"]').value = tipo;
    this._estadoVictima(div, tipo);
  },

  /* Heridos, fallecidos y desaparecidos NO se escriben: son las personas de la lista. _sinFicha guarda lo que un
     reporte de antes traía de más en el número (4 heridos y 2 en la lista): no se pierde, se avisa y se va
     gastando al agregar a cada persona. */
  _sinFicha: {},
  _estadoVictima(fila, tipo) {
    if (fila.dataset.tomado) { this._sinFicha[fila.dataset.tomado]++; delete fila.dataset.tomado; }
    if (this._sinFicha[tipo] > 0) { this._sinFicha[tipo]--; fila.dataset.tomado = tipo; }
    fila.dataset.estado = tipo;
    this._camposVictima(fila);
    this._pintarVictimas();
  },
  _pintarVictimas() {
    const n = t => document.querySelectorAll('#tablaVictimas .fila[data-estado="' + t + '"]').length;
    const dice = (c, uno, varios) => c ? c + ' ' + (c === 1 ? uno : varios) : '';
    const nombres = { Lesionado: ['herido', 'heridos'], Fallecido: ['fallecido', 'fallecidos'], Desaparecido: ['desaparecido', 'desaparecidos'] };
    const total = [], sueltos = [];
    Object.keys(CONTADOR_VICTIMA).forEach(t => {
      const de = this._sinFicha[t] || 0, c = n(t) + de;
      document.getElementById(CONTADOR_VICTIMA[t]).value = c;
      total.push(dice(c, ...nombres[t])); sueltos.push(dice(de, ...nombres[t]));
    });
    total.push(dice(n('Ileso'), 'rescatado ileso', 'rescatados ilesos'));
    const falta = sueltos.filter(Boolean).join(', ');
    const caja = document.getElementById('totalVictimas');
    if (caja) caja.innerHTML = '<b>Total: ' + (total.filter(Boolean).join(', ') || 'nadie todavía') + '</b>'
      + (falta ? '<p>De ese total faltan los datos de ' + falta + ': solo venía el número. Agregue a cada persona o cuente solo las de la lista.</p><button type="button" onclick="app._quitarSinFicha()">Contar solo las personas de la lista</button>' : '');
  },
  _quitarSinFicha() {
    this._sinFicha = {};
    document.querySelectorAll('#tablaVictimas .fila').forEach(f => { delete f.dataset.tomado; });
    this._pintarVictimas();
    this._programarAutoguardado();
  },


  _camposVictima(fila) {
    const ver = CAMPOS_VICTIMA[fila.dataset.estado] || [];
    ['lesiones', 'atencion', 'traslado'].forEach(c => {
      const inp = fila.querySelector('[data-campo="' + c + '"]');
      inp.closest('.campo').hidden = !ver.includes(c) && !inp.value.trim();
    });
  },

  _cambioTipoVictima(sel) {
    this._estadoVictima(sel.closest('.fila'), sel.value);
  },

  _quitarVictima(btn) {
    const fila = btn.closest('.fila');
    this._estadoVictima(fila, '');
    fila.remove();
    this._pintarVictimas();
  },

  agregarOrg(datos) {
    const cont = document.getElementById('tablaOrgs');
    const div = document.createElement('div');
    div.className = 'fila';
    div.innerHTML = `
      <button class="quitar-fila" onclick="this.parentElement.remove(); app.recalcularPersonal()"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
      <div class="campo"><label>Entidad / Persona</label><input type="text" data-campo="entidad" placeholder="Ej. Policía Nacional, Defensa Civil"></div>
      <div class="campo"><label>Rol / Función</label><input type="text" data-campo="rol" placeholder="Ej. Acordonamiento, traslado de heridos"></div>
      <div class="campo"><label>Contacto</label><input type="text" data-campo="contacto" placeholder="Nombre y teléfono"></div>
    `;
    cont.appendChild(div);
    if (datos) {
      div.querySelectorAll('[data-campo]').forEach(inp => {
        if (datos[inp.dataset.campo] !== undefined) inp.value = datos[inp.dataset.campo];
      });
    }
  },

  toggleSeccion(header) {
    header.parentElement.classList.toggle('colapsada');
  },

  // ==================== LECTURA / ESCRITURA FORMULARIO ====================
  leerFormulario() {
    // En modo edición admin, reporteActual puede ser null.
    // Usar el reporte que se está editando como base, o crear uno nuevo.
    const r = this._modoEdicionAdmin
      ? (this._reporteAdminEditando || this.reporteActual || {})
      : (this.reporteActual || {});
    r.fechaModificacion = new Date().toISOString();
    r.estacion = NOMBRE_ESTACION;
    r.fechaLlamada = document.getElementById('f_fecha_llamada').value;
    r.fechaSalida = document.getElementById('f_fecha_salida').value;
    r.fechaLlegada = document.getElementById('f_fecha_llegada').value;
    r.fechaCierre = document.getElementById('f_fecha_cierre').value;
    r.reportaNombre = document.getElementById('f_reporta_nombre').value;
    r.reportaTel = document.getElementById('f_reporta_tel').value;
    r.reportaRelacion = document.getElementById('f_reporta_relacion').value;

    r.clasificacion = Array.from(document.querySelectorAll('[data-grupo="clasificacion"]:checked')).map(c => c.value);
    r.clasificacionOtra = document.getElementById('f_clasif_otra').value;

    if (this.modoUbicacion === 'manual') {
      // v5.92: parser robusto — tolera coma decimal (Colombia), GMS, letras de
      // hemisferio y ambas coordenadas pegadas en un solo campo. Antes se usaba
      // parseFloat crudo: "3,8650" → 3 (corta en la coma) se guardaba mal en
      // silencio y el pin caía en (3, -67). La validación de RANGO de v5.85 se
      // conserva dentro de _leerCoordsManual().
      const c = this._leerCoordsManual();
      if (c.latOk && c.lngOk) {
        r.gps = { lat: c.lat, lng: c.lng, accuracy: 0, altitude: null, speedKmh: null, heading: '' };
        r.gpsGMS = `${this.decimalAGMS(c.lat, true)} ${this.decimalAGMS(c.lng, false)}`;
        r.gpsManual = true;
        // Refleja lo que se interpretó, para que la unidad LO VEA antes de enviar.
        document.getElementById('f_lat_manual').value = c.lat.toFixed(6);
        document.getElementById('f_lng_manual').value = c.lng.toFixed(6);
        this._previewCoordsManual();   // v5.92: sincroniza la vista previa con lo guardado
      } else if (c.hayTexto) {
        this.toast('⚠️ Coordenadas inválidas. Use punto o coma decimal (ej: 3,8650 y -67,9239). Latitud entre −90 y 90, longitud entre −180 y 180.', 'error');
      }
    }

    r.direccion = document.getElementById('f_direccion').value;
    r.barrio = document.getElementById('f_barrio').value;
    r.localidad = document.getElementById('f_localidad').value;
    r.municipio = document.getElementById('f_municipio').value;
    r.referencia = document.getElementById('f_referencia').value;

    r.narrativa = document.getElementById('f_narrativa').value;
    r.condiciones = document.getElementById('f_condiciones').value;
    r.fotos = this.fotosTemp.filter(f => f);

    r.recursos = this.leerRecursos();
    r.personasNuevas = this._personasNuevasDelForm();

    // Comandante de incidente + observaciones de mando + total automatico
    r.comandanteIncidente = this._nombreComandanteMarcado();
    r.observacionesMando = (document.getElementById('f_observaciones_mando') || {}).value || '';
    r.totalPersonal = this.resumenPersonalDeForm().total;
    r.victimas = this.leerTabla('tablaVictimas').filter(f => Object.values(f).some(v => String(v || '').trim()));   // una tarjeta sin llenar no es una víctima
    r.organizaciones = this.leerTabla('tablaOrgs');

    r.muertos = +document.getElementById('f_muertos').value || 0;
    r.heridos = +document.getElementById('f_heridos').value || 0;
    r.desaparecidos = +document.getElementById('f_desaparecidos').value || 0;
    r.personasAfectadas = +document.getElementById('f_personas_afectadas').value || 0;
    r.familiasAfectadas = +document.getElementById('f_familias_afectadas').value || 0;
    r.viviendasDestruidas = +document.getElementById('f_viv_destruidas').value || 0;
    r.viviendasAveriadas = +document.getElementById('f_viv_averiadas').value || 0;
    r.hectareas = +document.getElementById('f_hectareas').value || 0;
    r.viasAfectadas = +document.getElementById('f_vias').value || 0;
    r.puentesAfectados = +document.getElementById('f_puentes').value || 0;
    r.perdidaEstimada = +document.getElementById('f_perdida').value || 0;
    r.zonaOrigen = document.getElementById('f_origen').value;
    r.areasAfectadas = document.getElementById('f_areas_afectadas').value;

    r.afectadoNombre = document.getElementById('f_afectado_nombre').value;
    r.afectadoCC = document.getElementById('f_afectado_cc').value;
    r.afectadoCel = document.getElementById('f_afectado_cel').value;

    r.acciones = document.getElementById('f_acciones').value;

    r.causas = Array.from(document.querySelectorAll('[data-grupo="causas"]:checked')).map(c => c.value);
    r.causaProbable = document.getElementById('f_causa_prob').value;
    r.evidencias = document.getElementById('f_evidencias').value;
    r.causaConfirmada = document.getElementById('f_causa_confirm').value;

    r.observaciones = document.getElementById('f_observaciones').value;
    r.recomendaciones = document.getElementById('f_recomendaciones').value;

    r.comandanteNombre = document.getElementById('f_comandante_nombre').value;
    r.comandanteGrado = document.getElementById('f_comandante_grado').value;
    r.comandanteCC = document.getElementById('f_comandante_cc').value;
    r.comandanteEstacion = document.getElementById('f_comandante_estacion').value;

    // Datos del operador (quien creó el reporte) - viene del usuario logueado
    r.operador = this.usuario?.nombreCompleto || '';
    r.operadorEmail = this.usuario?.email || '';
    r.operadorGrado = this.usuario?.grado || '';
    r.operadorCC = this.usuario?.cedula || '';
    r.operadorTel = this.usuario?.telefono || '';

    r.firmas = { ...this.firmas };
    if (this._pasosActivo) r._pasos = { paso: this._paso, resp: { ...this._pasosResp }, sug: { ...this._pasosSug } };
    return r;
  },

  leerRecursos() {
    const filas = document.querySelectorAll('#tablaRecursos .fila');
    return Array.from(filas).map(fila => {
      const sel = fila.querySelector('[data-campo="recurso"]');
      let recurso = sel.value;
      if (recurso === 'Otro') {
        recurso = fila.querySelector('[data-campo="recurso_otro"]').value || 'Otro';
      }
      const personal = Array.from(fila.querySelectorAll('[data-personal] input'))
        .map(i => i.value.trim()).filter(v => v);
      let responsable = fila.querySelector('[data-campo="responsable"]').value;
      // La hoja sigue igual: el primero de la lista va en "Responsable" y los demás en el personal del recurso.
      if (recurso === 'Personal' && !responsable.trim() && personal.length) responsable = personal.shift();
      return {
        recurso,
        // cantidad derivada: vehículo/otro = 1; Personal = nombres (responsable + tripulantes). Un reporte viejo
        // conserva la suya (dataset). Así la columna "Cantidad" de la hoja sigue teniendo sentido sin digitarla.
        cantidad: fila.dataset.cantidad || (recurso === 'Personal' ? String(personal.length + (responsable.trim() ? 1 : 0)) : '1'),
        codigo: fila.dataset.codigo || '',
        responsable,
        personal
      };
    }).filter(x => x.recurso || x.responsable.trim() || x.personal.length);   // una tarjeta sin llenar no se guarda
  },

  leerTabla(idTabla) {
    const filas = document.querySelectorAll(`#${idTabla} .fila`);
    return Array.from(filas).map(fila => {
      const obj = {};
      fila.querySelectorAll('[data-campo]').forEach(input => {
        obj[input.dataset.campo] = input.value;
      });
      return obj;
    });
  },

  // Convierte una fecha ISO o cualquier string parseable a 'YYYY-MM-DDTHH:MM'
  // que es el formato requerido por <input type="datetime-local">.
  // Devuelve '' si la fecha no es válida o está vacía.
  _isoADatetimeLocal(v) {
    if (!v) return '';
    // Si ya viene en formato datetime-local (sin Z ni segundos), respetar
    if (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(v)) {
      return v;
    }
    const d = new Date(v);
    if (isNaN(d.getTime())) return '';
    // Construir 'YYYY-MM-DDTHH:MM' en HORA LOCAL (no UTC)
    const pad = n => String(n).padStart(2, '0');
    return d.getFullYear() + '-' +
           pad(d.getMonth() + 1) + '-' +
           pad(d.getDate()) + 'T' +
           pad(d.getHours()) + ':' +
           pad(d.getMinutes());
  },

  cargarEnFormulario(r) {
    document.getElementById('f_consecutivo').value = r.consecutivo || 'Se asigna al enviar';
    document.getElementById('f_fecha_llamada').value = this._isoADatetimeLocal(r.fechaLlamada);
    document.getElementById('f_fecha_salida').value = this._isoADatetimeLocal(r.fechaSalida);
    document.getElementById('f_fecha_llegada').value = this._isoADatetimeLocal(r.fechaLlegada);
    document.getElementById('f_fecha_cierre').value = this._isoADatetimeLocal(r.fechaCierre);
    document.getElementById('f_reporta_nombre').value = r.reportaNombre || '';
    document.getElementById('f_reporta_tel').value = r.reportaTel || '';
    document.getElementById('f_reporta_relacion').value = r.reportaRelacion || '';

    document.querySelectorAll('[data-grupo="clasificacion"]').forEach(c => {
      c.checked = (r.clasificacion || []).includes(c.value);
    });
    document.getElementById('f_clasif_otra').value = r.clasificacionOtra || '';

    document.getElementById('f_direccion').value = r.direccion || '';
    document.getElementById('f_barrio').value = r.barrio || '';
    document.getElementById('f_localidad').value = r.localidad || '';
    document.getElementById('f_municipio').value = r.municipio || 'Inírida';
    document.getElementById('f_referencia').value = r.referencia || '';

    document.getElementById('f_narrativa').value = r.narrativa || '';
    document.getElementById('f_condiciones').value = r.condiciones || '';

    // FIX foto fantasma: primero limpiar TODOS los 6 slots (no solo los que
    // tengan foto), si no quedan visibles las del reporte anterior.
    this.fotosTemp = [null, null, null, null, null, null];
    document.querySelectorAll('.foto-slot').forEach((slot, i) => {
      slot.innerHTML = `<span class="icono"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="14" r="4"/></svg></span><span>Foto ${i+1}</span>`;
      slot.classList.remove('con-foto');
    });
    (r.fotos || []).forEach((f, i) => {
      if (i < 6 && f) {
        this.fotosTemp[i] = f;
        const slotEl = document.querySelector(`.foto-slot[data-foto="${i}"]`);
        if (slotEl) {
          slotEl.innerHTML = `
            <img src="${app._esc(this._imgDrive(f))}" alt="">
            <button class="quitar" onclick="event.stopPropagation(); app.quitarFoto(${i})"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
          `;
          slotEl.classList.add('con-foto');
        }
      }
    });

    document.getElementById('tablaRecursos').innerHTML = '';
    this._nuevas = {};
    (r.personasNuevas || []).forEach(p => { if (p && p.nombre) this._nuevas[this._normFuerte(p.nombre)] = { nombre: p.nombre, cedula: p.cedula }; });
    // Lo que ya venía en un reporte recibido no frena la corrección de otra cosa.
    this._nombresPrevios = new Set(!r.consecutivo ? [] : [r.comandanteNombre].concat((r.recursos || []).flatMap(x => [x.responsable].concat(x.personal || []))).map(n => this._normFuerte(n)).filter(Boolean));
    (r.recursos || []).forEach(rec => this.agregarRecurso(rec));
    {
      this._marcarComandantePorNombre(r.comandanteIncidente);
      const _om = document.getElementById('f_observaciones_mando');
      if (_om) _om.value = r.observacionesMando || '';
      this.recalcularPersonal();
    }

    this._sinFicha = {};
    document.getElementById('tablaVictimas').innerHTML = '';
    (r.victimas || []).forEach(v => this.agregarVictima(v));
    [['Fallecido', r.muertos], ['Lesionado', r.heridos], ['Desaparecido', r.desaparecidos]].forEach(x => {
      this._sinFicha[x[0]] = Math.max(0, (+x[1] || 0) - (r.victimas || []).filter(v => v.tipo === x[0]).length);
    });
    this._pintarVictimas();

    document.getElementById('tablaOrgs').innerHTML = '';
    (r.organizaciones || []).forEach(o => this.agregarOrg(o));

    document.getElementById('f_personas_afectadas').value = r.personasAfectadas || 0;
    document.getElementById('f_familias_afectadas').value = r.familiasAfectadas || 0;
    document.getElementById('f_viv_destruidas').value = r.viviendasDestruidas || 0;
    document.getElementById('f_viv_averiadas').value = r.viviendasAveriadas || 0;
    document.getElementById('f_hectareas').value = r.hectareas || 0;
    this._vegCargar(r);   // v6.77: despliega el apartado si el reporte es de fuego en vegetación
    document.getElementById('f_vias').value = r.viasAfectadas || 0;
    document.getElementById('f_puentes').value = r.puentesAfectados || 0;
    document.getElementById('f_perdida').value = r.perdidaEstimada || 0;
    document.getElementById('f_origen').value = r.zonaOrigen || '';
    document.getElementById('f_areas_afectadas').value = r.areasAfectadas || '';

    document.getElementById('f_afectado_nombre').value = r.afectadoNombre || '';
    document.getElementById('f_afectado_cc').value = r.afectadoCC || '';
    document.getElementById('f_afectado_cel').value = r.afectadoCel || '';

    document.getElementById('f_acciones').value = r.acciones || '';

    document.querySelectorAll('[data-grupo="causas"]').forEach(c => {
      c.checked = (r.causas || []).includes(c.value);
    });
    document.getElementById('f_causa_prob').value = r.causaProbable || '';
    document.getElementById('f_evidencias').value = r.evidencias || '';
    document.getElementById('f_causa_confirm').value = r.causaConfirmada || '';

    document.getElementById('f_observaciones').value = r.observaciones || '';
    document.getElementById('f_recomendaciones').value = r.recomendaciones || '';

    document.getElementById('f_comandante_nombre').value = r.comandanteNombre || '';
    this._firmaDe = this._normFuerte(r.comandanteNombre || '');
    document.getElementById('f_comandante_grado').value = r.comandanteGrado || '';
    document.getElementById('f_comandante_cc').value = r.comandanteCC || '';
    document.getElementById('f_comandante_estacion').value = r.comandanteEstacion || NOMBRE_ESTACION;

    this.firmas = { ...(r.firmas || {}) };
    // Redibujar las firmas guardadas en los canvas (fix bug firma vacía al editar)
    this.redibujarFirmasGuardadas();
    this.modoUbicacion = r.gpsManual ? 'manual' : 'auto';
    this._gpsEscribir = false;
    this._autoDir = {};
    this.actualizarUIGPS();

    if (r.gps) {
      const coords = `${r.gps.lat.toFixed(6)}, ${r.gps.lng.toFixed(6)}`;
      document.getElementById('gpsCoords').textContent = r.gpsManual
        ? `${coords} (manual)`
        : `${coords} (±${Math.round(r.gps.accuracy)}m)`;
      document.getElementById('f_lat_manual').value = r.gps.lat;
      document.getElementById('f_lng_manual').value = r.gps.lng;
    }

    this.actualizarProgreso();
  },

  actualizarProgreso() {
    if (this._pasosActivo) { this._pasosBarra(); return; }
    const total = 13;
    let llenas = 0;
    if (document.getElementById('f_reporta_nombre').value) llenas++;
    if (document.querySelectorAll('[data-grupo="clasificacion"]:checked').length > 0) llenas++;
    if (document.getElementById('f_direccion').value) llenas++;
    if (document.getElementById('f_narrativa').value) llenas++;
    if (document.getElementById('tablaRecursos').children.length > 0) llenas++;
    if (+document.getElementById('f_personas_afectadas').value > 0 || +document.getElementById('f_muertos').value > 0 || +document.getElementById('f_heridos').value > 0) llenas++;
    if (document.getElementById('f_afectado_nombre').value) llenas++;
    if (document.getElementById('f_acciones').value) llenas++;
    if (document.getElementById('tablaVictimas').children.length > 0 || (+document.getElementById('f_heridos').value === 0 && +document.getElementById('f_muertos').value === 0)) llenas++;
    if (document.querySelectorAll('[data-grupo="causas"]:checked').length > 0) llenas++;
    llenas++;
    llenas++;
    if (document.getElementById('f_comandante_nombre').value) llenas++;

    const pct = Math.min(100, Math.round((llenas / total) * 100));
    document.getElementById('progresoFill').style.width = pct + '%';
    document.getElementById('progresoTexto').textContent = pct + '%';
  },

  // ==================== REPORTE POR PASOS ====================
  _pasosActivo: false,
  _pasosResp: {},
  _pasosSug: {},
  _paso: 'tipo',

  _pasosIniciar() {
    const r = this.reporteActual || {};
    if (this._pasosId !== r.id) {
      const g = r._pasos || {};
      this._pasosId = r.id;
      this._pasosResp = Object.assign({}, g.resp);
      this._pasosSug = Object.assign({}, g.sug);
      this._paso = g.paso || 'tipo';
      this._pasoVolver = false;
    }
    let completo = false;
    try { completo = localStorage.getItem('form_completo') === '1'; } catch (e) {}
    const borrador = !this._modoEdicionAdmin && (!r.estado || r.estado === 'borrador');
    this._pasosModo(borrador && !completo);
  },

  _pasosAlternar() {
    const activar = !this._pasosActivo;
    try { localStorage.setItem('form_completo', activar ? '0' : '1'); } catch (e) {}
    this._pasosModo(activar);
    window.scrollTo(0, 0);
  },

  _pasosModo(activo) {
    this._pasosActivo = activo;
    const f = document.getElementById('pantallaForm');
    f.classList.toggle('por-pasos', activo);
    f.classList.remove('ver-ayuda');
    document.getElementById('btnModoForm').textContent = activo ? 'Ver todo el formulario' : 'Llenar por pasos';
    document.getElementById('pasoModo').hidden = !!this._modoEdicionAdmin;
    if (activo) {
      const r = this.leerFormulario();
      PREGUNTAS_FORM.forEach(p => { if (this._pasoTieneDatos(p.k, r)) this._pasosResp[p.k] = 'si'; });
      this._pasosPintarPreguntas();
      this._pasosIr(this._paso);
    } else {
      f.classList.remove('paso-final');
      f.querySelectorAll('.paso-no').forEach(e => e.classList.remove('paso-no'));
      this._danosPintar(true);
      this.redibujarFirmasGuardadas();
      this.actualizarProgreso();
    }
  },

  _pasosLista() { return PASOS_FORM.filter(p => !p.si || this._pasosResp[p.si] === 'si'); },

  /* Al llegar a "¿Qué más hubo?" deja en Sí lo que el tipo ya dice. Si cambió el tipo, retira la
     sugerencia que nadie confirmó. Lo que la unidad respondió no se toca. */
  _pasosSugerir() {
    const r = this.leerFormulario();
    PREGUNTAS_FORM.forEach(p => {
      const aplica = (SUGIERE_SI[p.k] || []).some(t => r.clasificacion.includes(t));
      if (aplica && !this._pasosResp[p.k]) { this._pasosResp[p.k] = 'si'; this._pasosSug[p.k] = true; }
      else if (!aplica && this._pasosSug[p.k]) {
        delete this._pasosSug[p.k];
        if (!this._pasoTieneDatos(p.k, r)) delete this._pasosResp[p.k];
      }
    });
    this._pasosPintarPreguntas();
  },

  /* Daños: cada tarjeta dice lo que ya tiene anotado. Con `abrir` deja abiertas solo las que traen datos. */
  _danosPintar(abrir) {
    document.querySelectorAll('#danosGrupos details').forEach(d => {
      const datos = [...d.querySelectorAll('[data-corto]')].map(el => {
        if (el.tagName === 'TEXTAREA') return el.value.trim() ? el.dataset.corto : '';
        return +el.value > 0 ? el.dataset.corto + ': ' + (el.id === 'f_perdida' ? '$ ' : '') + this._fmtCO(+el.value) : '';
      }).filter(Boolean);
      d.querySelector('.dano-cuenta').textContent = datos.join(' · ');
      d.classList.toggle('con-datos', datos.length > 0);
      if (abrir) d.open = datos.length > 0;
    });
  },

  _sumar(btn, n) {
    const el = btn.parentElement.querySelector('input');
    el.value = Math.max(0, (+el.value || 0) + n);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    this._programarAutoguardado();
  },

  _ponerAhora(id) {
    const el = document.getElementById(id);
    el.value = this.fechaLocalISO(new Date());
    el.dispatchEvent(new Event('input', { bubbles: true }));
    this._programarAutoguardado();
  },

  _pasosIr(id) {
    if (id === 'aplica') this._pasosSugerir();
    const lista = this._pasosLista();
    const paso = lista.find(p => p.id === id) || lista.find(p => p.id === 'aplica');
    this._paso = paso.id;
    this._pasoDesde = Date.now();
    const f = document.getElementById('pantallaForm');
    f.querySelectorAll('[data-paso]').forEach(e => e.classList.toggle('paso-no', e.dataset.paso !== paso.id));
    f.querySelectorAll('.seccion-form:not([data-paso])').forEach(s =>
      s.classList.toggle('paso-no', !s.querySelector('[data-paso="' + paso.id + '"]')));
    // Hectáreas solo aplica a fuego en vegetación (allí se pide en el primer paso). Si ya trae un valor, se muestra.
    const ha = document.getElementById('f_hectareas');
    const conArea = [...f.querySelectorAll('[data-grupo="clasificacion"]:checked')].some(c => TIPOS_CON_AREA.includes(c.value));
    ha.closest('details').classList.toggle('paso-no', !conArea && !(+ha.value > 0));
    if (paso.id === 'danos') this._danosPintar(true);
    // La primera tarjeta ya sale abierta: no hay que adivinar que se toca un botón.
    if (paso.id === 'equipo' && !document.getElementById('tablaRecursos').children.length) this.agregarRecurso();
    if (paso.id === 'victimas' && !document.getElementById('tablaVictimas').children.length && !Object.values(this._sinFicha).some(n => n > 0)) this.agregarVictima();
    document.getElementById('toast').classList.remove('visible');   // el aviso era del paso anterior
    f.classList.remove('ver-ayuda');
    f.classList.toggle('paso-final', paso.id === 'revisar');
    document.getElementById('pasoTitulo').textContent = paso.titulo;
    document.getElementById('pasoAyuda').textContent = paso.ayuda;
    document.getElementById('btnPasoAyuda').hidden = !f.querySelector('.seccion-form:not(.paso-no) .ayuda-seccion');
    document.getElementById('btnPasoAyuda').setAttribute('aria-expanded', 'false');
    document.getElementById('btnPasoAtras').disabled = lista[0].id === paso.id;
    document.getElementById('btnPasoSiguiente').textContent = this._pasoVolver ? 'Volver a la revisión' : 'Siguiente';
    if (paso.id === 'revisar') { this._pasoVolver = false; this._pasosPintarRevision(); }
    this._pasosBarra();
    window.scrollTo(0, 0);
    try { document.getElementById('pasoTitulo').focus({ preventScroll: true }); } catch (e) {}
    // Al volver a mostrarse, el recuadro de firma cambia de tamaño y se borra: se repinta lo guardado.
    if (paso.id === 'firma' || paso.id === 'afectado') requestAnimationFrame(() => requestAnimationFrame(() => this.redibujarFirmasGuardadas()));
  },

  _pasosBarra() {
    const lista = this._pasosLista();
    const i = lista.findIndex(p => p.id === this._paso);
    document.getElementById('progresoFill').style.width = Math.round(((i + 1) / lista.length) * 100) + '%';
    document.getElementById('progresoTexto').textContent = 'Paso ' + (i + 1) + ' de ' + lista.length;
  },

  _pasosVerAyuda(btn) {
    btn.setAttribute('aria-expanded', String(document.getElementById('pantallaForm').classList.toggle('ver-ayuda')));
  },

  _pasosGuardarSalir() { return this.guardarBorrador(); },

  _pasoDeCampo(id) {
    const el = document.getElementById(id);
    const b = el && el.closest('[data-paso]');
    return b ? b.dataset.paso : 'tipo';
  },

  _pasosFaltantes(id, r) {
    const f = [];
    if (id === 'tipo' && !r.clasificacion.length && !r.clasificacionOtra.trim()) f.push(['checkboxClasificacion', 'marcar el tipo de incidente']);
    if (id === 'cuando' && !r.fechaLlamada) f.push(['f_fecha_llamada', 'la fecha de la llamada']);
    if (id === 'donde' && !r.direccion.trim()) f.push(['f_direccion', 'la dirección']);
    if (id === 'donde' && !r.barrio.trim()) f.push(['f_barrio', 'el barrio, vereda o comunidad']);
    if (id === 'relato' && !r.narrativa.trim()) f.push(['f_narrativa', 'la narrativa inicial']);
    if (id === 'firma' && !r.comandanteNombre.trim()) f.push(['f_comandante_nombre', 'el nombre de quien llena el reporte']);
    if (id === 'equipo' && this._faltaEstrella(r)) f.push(['tablaRecursos', 'marcar con ⭐ a quien dirigió en el lugar']);
    if (id === 'victimas' && !this._pasoTieneDatos('victimas', r)) f.push(['tablaVictimas', 'anotar a la persona y marcar cómo está. Si no hubo víctimas, vuelva atrás y marque No']);
    else if (id === 'victimas' && r.victimas.some(v => !String(v.tipo || '').trim())) f.push(['tablaVictimas', 'marcar cómo está la persona']);
    if (id === 'aplica') PREGUNTAS_FORM.filter(p => !this._pasosResp[p.k]).forEach(p => f.push(['preg_' + p.k, 'responder: ' + p.q]));
    return f;
  },

  async _pasosSiguiente(btn) {
    if (Date.now() - (this._pasoDesde || 0) < 300) return;   // doble toque: no saltarse un paso
    const id = this._paso;
    let destino = '';
    await this._conBloqueo(btn, 'Siguiente', async () => {
      if ((id === 'equipo' || id === 'firma') && !this._exigirNombres(id)) return;
      if (id === 'cuando' && !this._h24Bien(document.getElementById('pantallaForm'))) return;
      const r = this.leerFormulario();
      const faltan = this._pasosFaltantes(id, r);
      if (faltan.length) {
        faltan.forEach(x => this._marcarCampoFalta(x[0]));
        try { this._campoVisible(faltan[0][0]).scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
        this.toast(id === 'aplica' ? 'Responda Sí o No en las preguntas marcadas' : 'Falta ' + faltan[0][1], 'error');
        return;
      }
      const choques = this._pasosHallazgos(r).filter(h => h.paso === id && h.nivel === 'choque');
      if (choques.length) {
        const seguir = await this._confirmarAsync('⚠️ <b>Revise esto antes de seguir:</b><br><br>'
          + choques.map(h => '• ' + this._esc(h.texto)).join('<br><br>'), 'Seguir así', 'Corregir');
        if (!seguir) return;
      }
      // Antes de llenar lo demás: si ya está reportado, que no pierda el tiempo.
      if (id === 'donde' && !(await this._confirmarNoRepetido(r))) { await this._dejarPorRepetido(r); return; }
      const lista = this._pasosLista();
      const sig = lista[lista.findIndex(p => p.id === id) + 1];
      destino = this._pasoVolver ? 'revisar' : sig.id;
    });
    // Fuera del candado: _conBloqueo repone el texto del botón al terminar.
    if (destino) { this._pasosIr(destino); this._programarAutoguardado(); }
  },

  _pasosAtras() {
    const lista = this._pasosLista();
    const i = lista.findIndex(p => p.id === this._paso);
    if (i <= 0) return false;
    this._pasoVolver = false;
    this._pasosIr(lista[i - 1].id);
    return true;
  },

  _pasosIrDesdeRevision(id) {
    this._pasoVolver = true;
    this._pasosIr(id);
  },

  _pasosPintarPreguntas() {
    document.getElementById('pasoPreguntas').innerHTML = PREGUNTAS_FORM.map(p =>
      '<div class="paso-preg" id="preg_' + p.k + '"><p id="pregt_' + p.k + '">' + this._esc(p.q) + '</p>' + (this._pasosSug[p.k] ? '<small class="paso-sug">Marcado por el tipo de incidente. Cámbielo si no fue así.</small>' : '') + '<div role="group" aria-labelledby="pregt_' + p.k + '">'
      + [['si', 'Sí'], ['no', 'No']].map(o => '<button type="button" data-k="' + p.k + '" data-v="' + o[0] + '" aria-pressed="' + (this._pasosResp[p.k] === o[0]) + '" onclick="app._pasosResponder(this)">' + o[1] + '</button>').join('')
      + '</div></div>').join('');
  },

  _pasoTieneDatos(k, r) {
    const t = (...c) => c.some(x => String(x || '').trim());
    if (k === 'victimas') return !!(r.muertos || r.heridos || r.desaparecidos || r.victimas.length);
    if (k === 'danos') return !!(r.personasAfectadas || r.familiasAfectadas || r.viviendasDestruidas || r.viviendasAveriadas || r.viasAfectadas || r.puentesAfectados || r.perdidaEstimada || t(r.areasAfectadas));
    if (k === 'afectado') return t(r.afectadoNombre, r.afectadoCC, r.afectadoCel) || !!(r.firmas && r.firmas.afectado);
    if (k === 'causa') return !!r.causas.length || t(r.causaProbable, r.evidencias, r.causaConfirmada, r.zonaOrigen);
    if (k === 'orgs') return !!r.organizaciones.length;
    return false;
  },

  _pasoVaciar(k) {
    const pon = (ids, v) => ids.forEach(id => { document.getElementById(id).value = v; });
    if (k === 'victimas') { this._sinFicha = {}; document.getElementById('tablaVictimas').innerHTML = ''; this._pintarVictimas(); }
    if (k === 'danos') { pon(['f_personas_afectadas', 'f_familias_afectadas', 'f_viv_destruidas', 'f_viv_averiadas', 'f_vias', 'f_puentes', 'f_perdida'], 0); pon(['f_areas_afectadas'], ''); }
    if (k === 'afectado') { pon(['f_afectado_nombre', 'f_afectado_cc', 'f_afectado_cel'], ''); this.limpiarFirma('firmaAfectado'); }
    if (k === 'causa') { document.querySelectorAll('[data-grupo="causas"]').forEach(c => { c.checked = false; }); pon(['f_causa_prob', 'f_evidencias', 'f_causa_confirm', 'f_origen'], ''); }
    if (k === 'orgs') document.getElementById('tablaOrgs').innerHTML = '';
  },

  async _pasosResponder(btn) {
    const k = btn.dataset.k, v = btn.dataset.v;
    if (v === 'no' && this._pasoTieneDatos(k, this.leerFormulario())) {
      const quitar = await this._confirmarAsync('Ya había datos en esa parte. Si responde <b>No</b>, se borran de este reporte.', 'Borrar esos datos', 'Conservarlos');
      if (!quitar) return;
      this._pasoVaciar(k);
    }
    this._pasosResp[k] = v;
    delete this._pasosSug[k];
    const sug = btn.closest('.paso-preg').querySelector('.paso-sug');
    if (sug) sug.remove();
    btn.parentElement.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    btn.closest('.paso-preg').classList.remove('cbvi-campo-error');
    this._pasosBarra();
    this._programarAutoguardado();
  },

  _pasosHallazgos(r) {
    let desconocidos = [];
    try { desconocidos = this._nombresDesconocidosEnForm(); } catch (e) {}
    try { return this._inconsistencias(r, this._pasosResp, desconocidos); } catch (e) { return []; }
  },

  /* Palabras del relato, salvo que vengan negadas ("sin heridos", "no hubo lesionados"). */
  _relatoMenciona(texto, patron) {
    const t = String(texto || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const re = new RegExp('\\b(?:' + patron + ')[a-z]*', 'g');
    let m;
    while ((m = re.exec(t))) {
      const antes = t.slice(Math.max(0, m.index - 45), m.index).split(/[.,;:\n]/).pop();
      if (!/\b(sin|no|ni|ningun|ninguna|nadie)\b/.test(antes)) return m[0];
    }
    return '';
  },

  /* Pura. nivel 'choque' = dos datos que no concuerdan (pregunta en el paso); 'dato' = algo útil que
     falta (solo en la revisión). Nada de esto impide enviar. */
  _inconsistencias(r, resp, desconocidos) {
    const h = [];
    const choque = (paso, texto, arreglo) => h.push({ nivel: 'choque', paso, texto, arreglo: arreglo || '' });
    const dato = (paso, texto) => h.push({ nivel: 'dato', paso, texto });
    const vacio = v => !String(v || '').trim();
    const tipos = r.clasificacion || [];
    const de = lista => tipos.filter(t => lista.includes(t));
    const datos = k => this._pasoTieneDatos(k, r);

    if (tipos.includes('Búsqueda y rescate') && vacio(r.clasificacionOtra)) choque('tipo', 'Marcó Búsqueda y rescate: escriba en "Otra" la modalidad (persona extraviada, acuática, etc.).');
    else if (tipos.includes('Otra') && vacio(r.clasificacionOtra)) choque('tipo', 'Marcó "Otra": escriba cuál fue.');
    this._avisosVegetacion(r).forEach(a => choque('tipo', a));
    if (tipos.length > 3) choque('tipo', 'Marcó ' + tipos.length + ' tipos. Deje solo los que de verdad ocurrieron.');
    if (r.hectareas > 0 && !de(TIPOS_CON_AREA).length) choque('tipo', 'Hay ' + this._fmtCO(r.hectareas) + ' ha anotadas, pero el tipo marcado no es de fuego en vegetación.', 'hectareas');

    this._horasFueraDeOrden(r).forEach(m => choque('cuando', 'La hora de ' + m.nombre.toLowerCase() + ' quedó antes que la de ' + m.antesDe.toLowerCase() + '.'));
    const futuras = [['llamada', r.fechaLlamada], ['salida', r.fechaSalida], ['llegada', r.fechaLlegada], ['cierre', r.fechaCierre]]
      .filter(x => new Date(x[1] || 0).getTime() > Date.now() + 600000).map(x => x[0]);
    if (futuras.length) choque('cuando', 'Fecha en el futuro: ' + futuras.join(', ') + '.');
    const sinHora = [['salida', r.fechaSalida], ['llegada', r.fechaLlegada], ['cierre', r.fechaCierre]].filter(x => vacio(x[1])).map(x => x[0]);
    if (sinHora.length) dato('cuando', 'Sin hora de ' + sinHora.join(', ') + ': no se pueden calcular los tiempos de respuesta.');

    if (!r.gps) dato('donde', 'Sin coordenadas: el incidente no saldrá en el mapa. Puede marcarlo moviendo el mapa.');
    else if (!this._enColombia(+r.gps.lat, +r.gps.lng)) choque('donde', 'El punto marcado queda fuera de Colombia.');
    const telMalo = v => { const n = String(v || '').replace(/\D/g, '').replace(/^57(?=\d{10}$)/, '').length; return !vacio(v) && n !== 7 && n !== 10; };
    if (telMalo(r.reportaTel)) choque('aviso', 'El teléfono de quien avisó no tiene 10 dígitos (o 7 si es fijo).');
    if (vacio(r.condiciones)) dato('relato', 'No contó qué encontraron al llegar.');
    if (!(r.fotos || []).length) dato('fotos', 'Sin fotos.');

    const recursos = r.recursos || [];
    if (!recursos.length) choque('equipo', 'No agregó ningún vehículo ni personal.');
    else {
      const donde = {};
      recursos.forEach((x, i) => [x.responsable].concat(x.personal || []).filter(n => !vacio(n)).forEach(n => {
        const k = this._normNombre(n); (donde[k] = donde[k] || { n, en: new Set() }).en.add(i);
      }));
      Object.values(donde).filter(x => x.en.size > 1).forEach(x => choque('equipo', x.n + ' aparece en más de un recurso.'));
      if (!Object.keys(donde).length) choque('equipo', 'Hay recursos, pero ninguna persona anotada.');
      else if (vacio(r.comandanteIncidente)) dato('equipo', 'Nadie está marcado con ⭐ como comandante de incidente.');
    }
    const nombresRec = recursos.map(x => String(x.recurso || '').trim()).filter(n => n && n !== 'Otro');
    [...new Set(nombresRec.filter((n, i) => nombresRec.indexOf(n) !== i))].forEach(n => choque('equipo', n + ' está agregado dos veces. Deje una sola tarjeta con todos los nombres.'));
    recursos.filter(x => !vacio(x.recurso) && vacio(x.responsable) && !(x.personal || []).length && recursos.length > 1).forEach(x => dato('equipo', x.recurso + ' no tiene a nadie anotado.'));
    if ((desconocidos || []).length) choque('equipo', 'No están en la base de bomberos: ' + desconocidos.join(', ') + '. Un nombre mal escrito duplica datos en Operatividad.');
    if (vacio(r.acciones)) choque('acciones', 'No contó qué se hizo para atender el incidente.');

    if (recursos.some(x => vacio(x.recurso) && !vacio(x.responsable))) dato('equipo', 'Hay personal sin vehículo elegido. Si no fueron en vehículo, elija Personal.');
    const relato = [r.narrativa, r.condiciones, r.acciones].join('. ');
    if (tipos.length) PISTAS_TIPO.forEach(x => {
      const p = tipos.includes(x[1]) || tipos.includes('Otra') ? '' : this._relatoMenciona(relato, x[0]);
      if (p) choque('tipo', 'El relato menciona "' + p + '", pero no marcó "' + x[1] + '". ¿Es el tipo correcto?');
    });
    if (resp.victimas === 'no') {
      const t = de(['Primeros auxilios', 'Traslado', 'Rescate vehicular', 'Rescate en altura', 'Rescate acuático', 'Búsqueda y rescate']);
      if (t.length) choque('aplica', 'Marcó ' + t.join(', ') + ', pero respondió que no hubo personas heridas ni rescatadas.');
      else if (!tipos.includes('Rescate animal')) {
        const p = this._relatoMenciona(relato, 'herid[oa]|lesionad[oa]|fallecid[oa]|muert[oa]s?\\b|desaparecid[oa]');
        if (p) choque('aplica', 'El relato menciona "' + p + '", pero respondió que no hubo víctimas.');
      }
    }
    if (resp.danos === 'no') {
      const t = de(['Incendio estructural', 'Incendio vehicular', 'Colapso estructural', 'Inundación / desastre natural']);
      if (t.length) choque('aplica', 'Marcó ' + t.join(', ') + ', pero respondió que no hubo daños.');
    }
    if (resp.orgs === 'no') {
      const p = this._relatoMenciona(relato, 'policia|ejercito|armada\\b|defensa civil|cruz roja|ambulancia');
      if (p) choque('aplica', 'El relato menciona "' + p + '", pero respondió que no apoyó otra entidad.');
    }

    const v = r.victimas || [];
    const blanca = f => Object.keys(f).every(k => k === 'tipo' || vacio(f[k]));
    if (resp.victimas === 'si' && !datos('victimas')) choque('victimas', 'Respondió que sí hubo víctimas, pero no anotó ninguna.');
    if (v.some(blanca)) choque('victimas', 'Hay una persona en blanco: anote algún dato o quítela. Si no se sabe quién es, escriba Sin identificar.');
    [['Lesionado', r.heridos, 'heridos'], ['Fallecido', r.muertos, 'fallecidos'], ['Desaparecido', r.desaparecidos, 'desaparecidos']].forEach(x => {
      const n = v.filter(f => f.tipo === x[0]).length;
      if (n > x[1] || (v.length && n < x[1])) choque('victimas', 'El total dice ' + x[1] + ' ' + x[2] + ', pero en la lista hay ' + n + '. Agregue a los que faltan o cuente solo los de la lista.');
    });
    const nomV = v.map(f => this._normNombre(f.nombre)).filter(n => n && !/IDENTIFICA|^N\.?N\.?$/i.test(n));
    [...new Set(nomV.filter((n, i) => nomV.indexOf(n) !== i))].forEach(n => choque('victimas', n + ' está dos veces en la lista. Si es la misma persona, quite una.'));
    if (v.some(f => !blanca(f) && vacio(f.tipo))) choque('victimas', 'Falta marcar cómo está una de las personas.');
    if (!v.length && (r.heridos || r.muertos || r.desaparecidos)) dato('victimas', 'Hay un número de víctimas, pero no se agregó a ninguna persona.');
    v.filter(f => !blanca(f)).forEach(f => {
      const falta = [['nombre', 'el nombre'], ['edad', 'la edad']].concat(f.tipo === 'Lesionado' ? [['lesiones', 'las lesiones'], ['atencion', 'la atención brindada']] : []).filter(x => vacio(f[x[0]])).map(x => x[1]);
      if (falta.length) dato('victimas', (vacio(f.nombre) ? 'A una víctima' : 'A ' + f.nombre) + ' le falta: ' + falta.join(', ') + '.');
    });
    if (resp.victimas === 'si' && tipos.includes('Traslado') && !v.some(f => !vacio(f.traslado))) choque('victimas', 'Marcó Traslado: anote a dónde llevaron a la persona.');

    if (resp.danos === 'si' && !datos('danos')) choque('danos', 'Respondió que sí hubo daños, pero todo está en cero.');
    if (r.personasAfectadas > 0 && r.familiasAfectadas > r.personasAfectadas) choque('danos', 'Hay más familias que personas afectadas.');

    if (resp.afectado === 'si') {
      if (vacio(r.afectadoNombre)) choque('afectado', 'Falta el nombre del propietario o responsable.');
      if (telMalo(r.afectadoCel)) choque('afectado', 'El celular del responsable no tiene 10 dígitos.');
      if (vacio(r.afectadoCC) || vacio(r.afectadoCel)) dato('afectado', 'Falta la cédula o el celular del responsable.');
      if (!(r.firmas && r.firmas.afectado)) dato('afectado', 'Sin firma del propietario o responsable.');
    }

    const causas = r.causas || [];
    if (resp.causa === 'si' && !datos('causa')) choque('causa', 'Respondió que se conoce la causa, pero no anotó ninguna.');
    if (causas.includes('En investigación') && !vacio(r.causaConfirmada)) choque('causa', 'Marcó "En investigación", pero también escribió una causa confirmada.');
    const familias = new Set(causas.map(c => (c.match(/^(Accidental|Técnica|Intencional|Natural)/) || [])[1]).filter(Boolean));
    if (familias.has('Intencional') && familias.size > 1) choque('causa', 'Marcó causa intencional junto con ' + [...familias].filter(x => x !== 'Intencional').join(' y ').toLowerCase() + '.');

    if (resp.orgs === 'si' && !datos('orgs')) choque('orgs', 'Respondió que hubo apoyo, pero no agregó ninguna entidad.');
    if ((r.organizaciones || []).some(blanca)) choque('orgs', 'Hay una entidad en blanco: complétela o quítela.');
    if (!(r.firmas && r.firmas.comandante)) dato('firma', 'Sin la firma de quien llena el reporte.');
    return h;
  },

  _pasosResumen(r) {
    const corto = t => { t = String(t || '').trim(); return t.length > 70 ? t.slice(0, 70) + '…' : t; };
    const n = (c, uno, varios) => c ? c + ' ' + (c === 1 ? uno : varios) : '';
    const junta = a => a.filter(Boolean).join(' · ');
    return {
      tipo: junta([r.clasificacion.join(', '), r.clasificacionOtra]),
      cuando: String(r.fechaLlamada || '').replace('T', ' '),
      donde: junta([r.direccion, r.barrio]),
      aviso: junta([r.reportaNombre, r.reportaTel]),
      relato: corto(r.narrativa), fotos: n(r.fotos.length, 'foto', 'fotos'),
      equipo: junta([n(r.recursos.length, 'recurso', 'recursos'), n(r.totalPersonal, 'persona', 'personas')]),
      acciones: corto(r.acciones),
      aplica: PREGUNTAS_FORM.filter(p => this._pasosResp[p.k] === 'si').length + ' de ' + PREGUNTAS_FORM.length + ' con Sí',
      victimas: junta([n(r.heridos, 'herido', 'heridos'), n(r.muertos, 'fallecido', 'fallecidos'), n(r.desaparecidos, 'desaparecido', 'desaparecidos'), n(r.victimas.filter(v => v.tipo === 'Ileso').length, 'rescatado ileso', 'rescatados ilesos')]),
      danos: junta([n(r.personasAfectadas, 'persona', 'personas'), n(r.viviendasDestruidas + r.viviendasAveriadas, 'vivienda', 'viviendas'), corto(r.areasAfectadas)]),
      afectado: r.afectadoNombre, causa: corto(r.causas.join(', ') || r.causaProbable),
      orgs: corto(r.organizaciones.map(o => o.entidad).filter(Boolean).join(', ')),
      notas: corto(r.observaciones || r.recomendaciones), firma: r.comandanteNombre
    };
  },

  _pasosPintarRevision() {
    const r = this.leerFormulario();
    const hallazgos = this._pasosHallazgos(r);
    const grupo = (nivel, titulo) => {
      const l = hallazgos.filter(h => h.nivel === nivel);
      if (!l.length) return '';
      return '<div class="paso-hallazgos ' + nivel + '"><h4>' + titulo + '</h4>' + l.map(h => '<div class="paso-hallazgo"><p>' + this._esc(h.texto) + '</p>'
        + (h.arreglo === 'hectareas' ? '<button type="button" onclick="app._pasosQuitarHectareas()">Quitar</button>' : '')
        + '<button type="button" data-p="' + h.paso + '" onclick="app._pasosIrDesdeRevision(this.dataset.p)">' + (nivel === 'choque' ? 'Corregir' : 'Agregar') + '</button></div>').join('') + '</div>';
    };
    const res = this._pasosResumen(r);
    document.getElementById('pasoRevision').innerHTML =
      (grupo('choque', 'No concuerda') + grupo('dato', 'Le falta, pero puede enviar así') || '<p class="paso-bien">Todo concuerda. Puede enviar el reporte.</p>')
      + '<div class="paso-resumen">' + this._pasosLista().filter(p => p.id !== 'revisar').map(p =>
        '<button type="button" data-p="' + p.id + '" onclick="app._pasosIrDesdeRevision(this.dataset.p)"><span>' + this._esc(p.titulo) + '</span><b>' + this._esc(res[p.id] || 'Sin llenar') + '</b></button>').join('') + '</div>';
  },

  _pasosQuitarHectareas() {
    document.getElementById('f_hectareas').value = 0;
    document.getElementById('f_veg_area').value = '';
    this._programarAutoguardado();
    this._pasosPintarRevision();
  },

  // ==================== ¿ESTE INCIDENTE YA SE REPORTÓ? ====================
  _datosParecido(r) {
    const limpio = s => this._normFuerte(s).replace(/[^A-Z0-9]/g, '');
    const g = r.gps || {};
    const ms = f => { const t = String(this._isoADatetimeLocal(f) || '').slice(0, 16); return t ? Date.parse(t + ':00Z') : NaN; };
    const nombres = [].concat(r.participantes || [], r.comandanteIncidente || []);
    (Array.isArray(r.recursos) ? r.recursos : []).forEach(x => nombres.push(...[].concat((x && x.responsable) || [], (x && x.personal) || [])));
    return { t: ms(r.fechaLlamada), hs: [r.fechaSalida, r.fechaLlegada, r.fechaCierre].map(ms), tipos: (r.clasificacion || []).filter(x => x !== 'Otra'), dir: limpio(r.direccion), barrio: limpio(r.barrio),
      lat: g.lat == null ? NaN : Number(g.lat), lng: g.lng == null ? NaN : Number(g.lng),
      bom: [...new Set(nombres.map(n => this._normFuerte(n).split(/[^A-Z0-9]+/).filter(Boolean).sort().join(' ')).filter(Boolean))],
      rel: [...new Set(this._normFuerte(r.narrativa).split(/[^A-Z0-9]+/).filter(p => p.length > 3))],
      afe: this._normFuerte(r.afectadoNombre).split(/[^A-Z0-9]+/).filter(p => p.length > 2 && ['SIN', 'IDENTIFICAR', 'IDENTIFICADO', 'NINGUNO', 'NINGUNA', 'APLICA', 'DESCONOCIDO', 'DESCONOCIDA', 'COMUNIDAD', 'GENERAL', 'ANONIMO', 'REGISTRA', 'LOS', 'DEL'].indexOf(p) === -1) };
  },

  /* Pura. ¿Fueron los mismos? Al menos 2 nombres iguales que sean el 60 % de la lista más corta, o el único de cada una. */
  _mismaGente(a, b) {
    const n = a.bom.filter(x => b.bom.indexOf(x) !== -1).length, menor = Math.min(a.bom.length, b.bom.length);
    return n >= 2 ? n / menor >= 0.6 : n === 1 && Math.max(a.bom.length, b.bom.length) === 1;
  },

  /* Pura. Devuelve por qué parecen el mismo incidente, o '' si no. Mandan la hora y los bomberos: los mismos no pueden
     estar en dos emergencias a la vez. Estar cerca NUNCA basta: solo cuenta si además la llamada fue a la misma hora
     (30 minutos). Misma regla que _sonParecidos en Codigo.gs (la prueba compara las dos). */
  _sonParecidos(a, b) {
    const min = Math.abs(a.t - b.t) / 60000;
    if (!(min <= 720)) return '';
    const comun = (x, y) => { const n = x.filter(p => y.indexOf(p) !== -1).length; return n ? n / (x.length + y.length - n) : 0; };
    const relato = Math.min(a.rel.length, b.rel.length) >= 5 ? comun(a.rel, b.rel) : 0;
    if (relato >= 0.9) return 'el relato es el mismo';
    const gente = this._mismaGente(a, b);
    if (gente && min <= 30) return 'fueron los mismos bomberos y la llamada fue a la misma hora';
    const mismoTipo = a.tipos.some(x => b.tipos.indexOf(x) !== -1);
    const horas = a.hs.filter((h, i) => Math.abs(h - b.hs[i]) <= 300000).length;
    if (horas >= 2 && (gente || mismoTipo)) return 'coinciden las horas de salida, llegada o cierre' + (gente ? ' y los bomberos' : '');
    const persona = comun(a.afe, b.afe);
    if (persona >= 0.6 && Math.min(a.afe.length, b.afe.length) >= 2 && (mismoTipo || min <= 120)) return 'es la misma persona afectada, el mismo día';
    if (a.afe.length && b.afe.length && !persona) return '';
    const mismaDir = a.dir.length >= 5 && a.dir === b.dir;
    if (relato >= 0.6 && (mismaDir || min <= 180)) return 'el relato es muy parecido';
    const metros = Math.sqrt(Math.pow((a.lat - b.lat) * 111320, 2) + Math.pow((a.lng - b.lng) * 111320 * Math.cos(a.lat * Math.PI / 180), 2));
    return min <= 30 && (mismaDir || (mismoTipo && metros <= 150)) ? 'fueron a la misma hora y en el mismo lugar' : '';
  },

  async _buscarParecidos(r) {
    const vistos = r.noEsRepetidoDe || [];
    const mio = this._datosParecido(r);
    const lista = [];
    try {
      (await DB.listarReportes()).filter(x => x.id !== r.id).forEach(x => { const motivo = this._sonParecidos(mio, this._datosParecido(x)); if (motivo) lista.push({ motivo,
        clave: x.consecutivo || x.id, consecutivo: x.consecutivo || '', borrador: x.estado === 'borrador', fecha: this._isoADatetimeLocal(x.fechaLlamada),
        tipos: x.clasificacion || [], lugar: [x.direccion, x.barrio].filter(Boolean).join(', '), operador: 'usted, en este teléfono' }); });
    } catch (e) {}
    if (navigator.onLine) {
      const corte = new AbortController();
      const reloj = setTimeout(() => corte.abort(), 7000);
      try {
        const resp = await fetch(URL_BACKEND, {
          method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, signal: corte.signal,
          body: JSON.stringify({ accion: 'buscarReporteParecido', token: this.config.token || '', id: r.id, fechaLlamada: r.fechaLlamada, clasificacion: r.clasificacion,
            direccion: r.direccion, barrio: r.barrio, narrativa: r.narrativa, afectadoNombre: r.afectadoNombre, fechaSalida: r.fechaSalida, fechaLlegada: r.fechaLlegada, fechaCierre: r.fechaCierre,
            bomberos: this._datosParecido(r).bom, gps: r.gps ? { lat: r.gps.lat, lng: r.gps.lng } : null })
        });
        const d = await resp.json();
        if (d && d.ok && Array.isArray(d.parecidos)) d.parecidos.forEach(x => {
          if (!lista.some(y => y.consecutivo && y.consecutivo === x.consecutivo)) lista.push({ clave: x.consecutivo, consecutivo: x.consecutivo, fecha: x.fecha, tipos: x.tipos || [], lugar: x.lugar, operador: x.operador, motivo: x.motivo });
        });
      } catch (e) { /* sin señal o servidor lento: no se detiene el reporte; el servidor avisa al recibirlo */ }
      clearTimeout(reloj);
    }
    return lista.filter(x => vistos.indexOf(x.clave) === -1).slice(0, 3);
  },

  /* true = seguir. Solo pregunta en reportes nuevos; nunca bloquea si algo falla. */
  // En una guardia suelen salir los mismos: se ofrece el equipo del último reporte propio.
  async _ofrecerEquipo() {
    const caja = document.getElementById('equipoUltimo'), id = (this.reporteActual || {}).id;
    if (!caja) return;
    caja.hidden = true; this._equipoUltimo = null;
    let lista = [];
    try { lista = await DB.listarReportes(); } catch (e) { return; }
    const yo = String((this.usuario || {}).email || '').toLowerCase();
    const u = lista.find(r => r.id !== id && r.estado !== 'eliminado' && String(r.operadorEmail || '').toLowerCase() === yo && (r.recursos || []).some(x => x.responsable || (x.personal || []).length));
    if (!u || (this.reporteActual || {}).id !== id) return;
    this._equipoUltimo = u.recursos;
    caja.hidden = false;
  },

  async _usarEquipo() {
    const norm = n => this._normFuerte(n), nombres = x => [x.responsable].concat(x.personal || []).map(n => String(n || '').trim()).filter(Boolean);
    const ya = this.leerRecursos(), estan = new Set(ya.flatMap(nombres).map(norm)), carros = new Set(ya.map(x => x.recurso));
    const eq = (this._equipoUltimo || []).filter(x => !carros.has(x.recurso)).map(x => {
      const g = nombres(x).filter(n => !estan.has(norm(n)));
      return { recurso: x.recurso, responsable: x.responsable && g[0] === String(x.responsable).trim() ? g.shift() : '', personal: g };
    });
    if (!eq.length) { this.toast('Ese equipo ya está en este reporte.', 'info'); return; }
    const ok = await this._confirmarAsync('<b>Equipo de su último reporte</b>' + eq.map(x => '<p class="equipo-linea"><b>' + this._esc(x.recurso || 'Sin vehículo') + '</b><br>' + this._esc(nombres(x).join(', ') || 'Sin nombres') + '</p>').join('')
      + 'Después de cargarlo, quite a quien no fue a este incidente.', 'Cargar equipo', 'Cancelar');
    if (!ok) return;
    document.querySelectorAll('#tablaRecursos .fila').forEach(f => { if (![...f.querySelectorAll('select, input')].some(i => i.value.trim())) f.remove(); });
    eq.forEach(x => this.agregarRecurso(x));
    document.getElementById('equipoUltimo').hidden = true;
    this.recalcularPersonal(); this.actualizarProgreso(); this._programarAutoguardado();
    this.toast('Equipo cargado. Quite a quien no fue.', 'exito');
  },

  async _confirmarNoRepetido(r) {
    if (r.consecutivo || this._esEdicionReporteExistente || this._modoEdicionAdmin) return true;
    let lista = [];
    try { lista = await this._buscarParecidos(r); } catch (e) { return true; }
    if (!lista.length) return true;
    const esOtro = await this._confirmarAsync('<b>Este incidente parece que ya se reportó:</b>'
      + lista.map(x => '<div class="parecido"><b>' + this._esc(x.consecutivo || (x.borrador ? 'Borrador sin enviar' : 'Pendiente de enviar')) + '</b><br>'
        + this._esc(x.tipos.join(', ') || 'Sin tipo') + '<br>' + this._esc(String(x.fecha || '').replace('T', ' ')) + (x.lugar ? ' · ' + this._esc(x.lugar) : '')
        + '<br>Lo hizo: ' + this._esc(x.operador || 'sin dato') + (x.motivo ? '<br>Se parecen porque ' + this._esc(x.motivo) + '.' : '') + '</div>').join('')
      + 'Un incidente lleva un solo reporte, aunque hayan ido varias unidades.', 'Es otro, seguir', 'Es el mismo');
    if (esOtro) r.noEsRepetidoDe = (r.noEsRepetidoDe || []).concat(lista.map(x => x.clave));
    return esOtro;
  },

  async _dejarPorRepetido(r) {
    r.estado = 'borrador';
    await DB.guardarReporte(r);
    this.irA('pantallaHome');
    this.toast('No se envió. Quedó como borrador: bórrelo si ya no lo necesita.', 'exito');
  },

  // ==================== GUARDAR Y ENVIAR ====================
  async guardarBorrador() {
    const r = this.leerFormulario();
    if (this._edicionAparte === r.id) {
      await this._guardarEdicion(r);
      this.toast('Los cambios quedaron en este teléfono. Todavía no se han enviado.', 'exito');
      this.irA('pantallaHome');
      return;
    }
    r.estado = 'borrador';
    await DB.guardarReporte(r);
    this.toast('Borrador guardado', 'exito');
    if (navigator.vibrate) navigator.vibrate(50);
    this.irA('pantallaHome');
  },

  /* v6.33 — AUTOGUARDADO del reporte en curso (pérdida de datos).
     El WebView de gama baja se muere solo (llamada entrante por radio, poca RAM)
     y un reporte largo dictado por voz se perdía entero si no tocaban "Borrador"
     a mano. Se guarda SILENCIOSO en el MISMO id del reporte en curso (leerFormulario
     reusa this.reporteActual, así que NO acumula borradores basura), reusando el
     pipeline durable de borrador (IndexedDB). El borrador queda visible en Inicio
     como cualquier otro y se reabre desde ahí; al enviar con éxito se transforma
     en 'enviado'/'pendiente'. NO corre en edición de admin (eso edita un reporte
     ya existente del servidor, no un borrador local). */
  _autoguardarBorrador() {
    if (this.pantallaActual !== 'pantallaForm' || !this.reporteActual || this._modoEdicionAdmin) return;
    try {
      const r = this.leerFormulario();
      if (this._edicionAparte === r.id) return this._textoEdicion(r) === this._edicionBase ? undefined : this._guardarEdicion(r).catch(() => {});
      if (this._formVacio()) return;   // abrir y salir sin escribir no deja un borrador vacío
      r.estado = 'borrador';
      return DB.guardarReporte(r);   // quien llama no espera: un autoguardado no debe bloquear el llenado
    } catch (e) { /* si el autoguardado falla, no molestar — el usuario sigue escribiendo */ }
  },

  _programarAutoguardado() {
    clearTimeout(this._tAutoguardar);
    this._tAutoguardar = setTimeout(() => this._autoguardarBorrador(), 2500);
  },

  async enviarReporte(btn) {
    // v5.63 (BUG doble click): si ya está enviando, ignorar toques extra
    if (this._enviandoReporte) return;
    // "Siguiente" y "Enviar" ocupan el mismo lugar: el segundo toque de un doble toque no puede enviar.
    if (this._pasosActivo && Date.now() - (this._pasoDesde || 0) < 600) return;
    if (!this._h24Bien(document.getElementById('pantallaForm'))) return;
    let r = this.leerFormulario();
    // Un reporte ya numerado puede ser anterior a que el barrio fuera obligatorio: no se le exige al editar.
    const sinBarrio = !r.barrio.trim() && !r.consecutivo, sinEstrella = this._faltaEstrella(r);
    if (!r.narrativa || !r.direccion || !r.comandanteNombre || !r.fechaLlamada || sinBarrio || sinEstrella) {
      // v6.38: en vez de un aviso genérico, se MARCA y SACUDE cada campo que falta
      // y la app te LLEVA al primero (antes había que buscarlo en un formulario largo).
      const faltantes = [
        ['f_fecha_llamada', !r.fechaLlamada, 'la fecha de la llamada'],
        ['f_direccion', !r.direccion, 'la dirección'],
        ['f_barrio', sinBarrio, 'el barrio, vereda o comunidad'],
        ['f_narrativa', !r.narrativa, 'la narrativa inicial'],
        ['tablaRecursos', sinEstrella, 'marcar con ⭐ a quien dirigió en el lugar'],
        ['f_comandante_nombre', !r.comandanteNombre, 'el nombre de quien llena el reporte']
      ].filter(x => x[1]);
      if (this._pasosActivo) this._pasosIr(this._pasoDeCampo(faltantes[0][0]));
      faltantes.forEach(x => this._marcarCampoFalta(x[0]));
      const primero = this._campoVisible(faltantes[0][0]);
      if (primero) {
        try { primero.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
        setTimeout(() => { try { primero.focus(); } catch (e) {} }, 300);
      }
      this.toast('Falta ' + faltantes[0][2] + (faltantes.length > 1 ? ' (y ' + (faltantes.length - 1) + ' más marcados en rojo)' : ''), 'error');
      return;
    }
    // Una persona por casilla y todas de la base (o nuevas, con su cédula).
    if (!this._exigirNombres()) return;
    r = this.leerFormulario();   // por si algún nombre se arregló solo
    if (!this._pasosActivo) {   // por pasos, estos avisos ya salieron en cada paso y en la revisión
      // v6.75: horas en desorden → confirmar antes de enviar
      try { if (!(await this._confirmarOrdenDeHoras(r))) return; } catch (eH) { /* nunca rompe el envío */ }
      // v6.77: fuego en vegetación mal clasificado o sin área → confirmar antes de enviar
      try { if (!(await this._confirmarAvisosVegetacion(r))) return; } catch (eV2) { /* nunca rompe el envío */ }
    }
    this._enviandoReporte = true;
    if (btn) { btn.disabled = true; btn.style.opacity='0.65'; btn.innerHTML='<span class="ld-sirena"></span> Enviando...'; }
    try {
      if (!(await this._confirmarNoRepetido(r))) { await this._dejarPorRepetido(r); return; }
      await this._enviarReporteInterno(r);
    } finally {
      this._enviandoReporte = false;
      if (btn) { btn.disabled = false; btn.style.opacity=''; btn.innerHTML='<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M12 16V3M7 8l5-5 5 5M4 14v7h16v-7"/></svg> Enviar'; }
    }
  },

  async _enviarReporteInterno(r) {
    r.estado = 'pendiente';

    // === EDICIÓN vs CREACIÓN ===
    // Si esta sesión del formulario es una edición de un reporte que ya está
    // en el servidor, preservamos el consecutivo y marcamos _actualizar:true
    // para que el backend actualice la fila + regenere hojas auxiliares
    // (Recursos, Personal, Victimas, Organizaciones, Bonificaciones).
    // Si es uno nuevo: consecutivo vacío → el servidor asigna nuevo.
    // Un pendiente pudo subir por detrás mientras se corregía: ya tiene número, y también es una edición.
    let previo = null;
    try { previo = await DB.obtenerReporte(r.id); } catch (e) {}
    const numero = (r.id === this._idReporteEditandoBombero && this._consecutivoOriginalBombero) || (previo && previo.consecutivo) || '';
    const esEdicion = !!numero;
    r.consecutivo = numero;
    if (esEdicion) { r._actualizar = true; Object.assign(r, this._mediosNuevos(r, previo)); }
    else delete r._actualizar;

    await DB.guardarReporte(r);

    if (navigator.vibrate) navigator.vibrate([50, 50, 50]);
    this.irA('pantallaHome');

    // Limpiar bandera de edición después de enviar
    this._soltarEdicion();
    await this._subirConAviso(r, esEdicion);
  },

  /* Ventana de espera. pintar(clase, título, textos, botón) la dibuja; espera() se cumple al tocar el botón. */
  _cajaEnvio() {
    const modal = document.createElement('div');
    modal.className = 'cbvi-modal-js aviso-envio';
    modal.innerHTML = '<div role="alertdialog" aria-modal="true" aria-live="polite"></div>';
    const caja = modal.firstChild;
    let tocar;
    document.body.appendChild(modal);
    this._avisoEnvio = modal;
    return {
      pintar: (clase, titulo, texto, boton) => {
        caja.className = clase;
        caja.innerHTML = (clase === 'subiendo' ? '<div class="ld-despacho-g"><i></i><i></i><i></i></div>' : '') + '<h3>' + this._esc(titulo) + '</h3>'
          + texto.filter(Boolean).map(t => '<p>' + this._esc(t) + '</p>').join('') + (boton ? '<button type="button" class="btn btn-primary">' + this._esc(boton) + '</button>' : '');
        const b = caja.querySelector('button');
        if (b) { b.onclick = () => tocar('toque'); try { b.focus(); } catch (e) {} }
      },
      espera: () => new Promise(res => { tocar = res; }),
      cerrar: () => { this._avisoEnvio = null; this._cerrarModalJS(modal); }
    };
  },

  /* La misma ventana para lo que no es un reporte (actividades, EDAN, horas de sanción). o.tarea() devuelve
     { ok, titulo, texto } y puede pedir que no se muestre nada con sinAviso. o.alSeguir deja continuar por
     detrás si la señal está lenta; solo se ofrece cuando el dato ya está guardado en el teléfono. */
  async _ventanaEnvio(o) {
    const { pintar, espera, cerrar } = this._cajaEnvio();
    try {
      let salir = espera(), titulo = o.titulo, tarde = false;
      const pinta = () => tarde ? pintar('subiendo', titulo, ['Sigue subiendo: la señal está lenta.', 'No lo haga otra vez.'], o.alSeguir ? 'Seguir usando la app' : '')
        : pintar('subiendo', titulo, ['Espere: no cierre la app ni lo haga otra vez.', o.nota], '');
      pinta();
      const lento = setTimeout(() => { tarde = true; pinta(); }, 10000);
      const trabajo = o.tarea(t => { titulo = t; pinta(); }).catch(e => ({ ok: false, titulo: 'No se pudo guardar', texto: [e.message] }));
      const r = await Promise.race([trabajo, salir]);
      clearTimeout(lento);
      if (r === 'toque') { trabajo.then(o.alSeguir); return { sigue: true }; }
      if (r.sinAviso) return r;
      salir = espera();
      pintar(r.ok ? 'recibido' : 'guardado', r.titulo, r.texto || [], r.ok ? 'Listo' : 'Entendido');
      await salir;
      return r;
    } finally { cerrar(); }
  },

  /* Petición con límite de tiempo: sin él, con mala señal la ventana podría quedarse minutos sin respuesta. */
  async _pedir(datos, ms = 120000) {
    const corte = new AbortController(), reloj = setTimeout(() => corte.abort(), ms);
    try {
      const resp = await fetch(URL_BACKEND, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(datos), signal: corte.signal });
      return await resp.json();
    } finally { clearTimeout(reloj); }
  },

  /* Ventana de envío. Antes la app volvía al inicio y subía el reporte por detrás, sin decir si había
     llegado: con fotos y poca señal parecía que no pasó nada, y lo volvían a hacer con otro id. */
  async _subirConAviso(r, esEdicion) {
    const { pintar, espera, cerrar } = this._cajaEnvio(), nFotos = ((esEdicion ? r.fotosNuevas : r.fotos) || []).filter(Boolean).length;
    const guardado = 'Quedó guardado en este teléfono y se enviará al volver la señal o al abrir la app. No lo haga otra vez.';
    try {
      if (!navigator.onLine || !this.config.urlBackend) {
        const fin = espera(); pintar('guardado', 'Sin internet', [guardado], 'Entendido'); await fin; return;
      }
      this._rechazoEnvio = ''; this._parecidoEnvio = ''; this._fotosEnvio = '';
      const titulo = esEdicion ? 'Subiendo los cambios…' : 'Subiendo el reporte…', calma = 'Espere: no cierre la app ni lo haga otra vez.';
      const fotos = nFotos ? 'Lleva ' + nFotos + (nFotos === 1 ? ' foto' : ' fotos') + ': puede tardar.' : '';
      let salir = espera();
      pintar('subiendo', titulo, [calma, fotos], '');
      const lento = setTimeout(() => pintar('subiendo', titulo, ['Sigue subiendo. La señal está lenta, pero el reporte ya quedó guardado en este teléfono.', 'No lo haga otra vez.'], 'Seguir usando la app'), 10000);
      const subida = this.sincronizarReporte(r);
      const res = await Promise.race([subida, salir]);
      clearTimeout(lento);
      if (res === 'toque') {   // sigue por detrás; se avisa cómo terminó
        subida.then(ok => this.toast(ok ? 'Reporte recibido' + (r.consecutivo ? ': ' + r.consecutivo : '') : 'El reporte sigue pendiente. Se enviará al volver la señal.', ok ? 'exito' : 'error'));
        return;
      }
      salir = espera();
      if (res) pintar('recibido', esEdicion ? 'Cambios recibidos' : 'Reporte recibido', [r.consecutivo ? 'Quedó con el número ' + r.consecutivo + '.' : '', this._parecidoEnvio ? 'Se parece al ' + this._parecidoEnvio + '. Si es el mismo incidente, avísele al administrador.' : '', this._fotosEnvio], 'Listo');
      else if (r.estado === 'eliminado') pintar('guardado', 'Este reporte ya no existe', ['El administrador lo eliminó del sistema. Los cambios no se guardaron allá.'], 'Entendido');
      else if (this._rechazoEnvio) pintar('guardado', 'El servidor no lo aceptó', [this._rechazoEnvio, 'Quedó guardado en este teléfono. Avísele al administrador y no lo haga otra vez.'], 'Entendido');
      else pintar('guardado', 'Todavía no se pudo enviar', [guardado], 'Entendido');
      await salir;
    } finally { cerrar(); }
  },

  // `callado`: quien llama da el aviso (los reintentos automáticos no deben llenar la pantalla de mensajes).
  async sincronizarReporte(reporte, callado) {
    if (!this.config.urlBackend) return false;
    // v5.84: candado por reporte — si este id ya tiene un envío EN CURSO
    // (toques repetidos, o botón + sincronización automática a la vez), no
    // se dispara otra petición paralela del MISMO reporte.
    this._syncEnCurso = this._syncEnCurso || new Set();
    if (this._syncEnCurso.has(reporte.id)) return false;
    this._syncEnCurso.add(reporte.id);
    try {
      const payload = { ...reporte, token: this.config.token || '' };
      delete payload._pasos;   // avance del formulario: solo le sirve a este teléfono
      delete payload._edicion;
      if (payload._actualizar && payload.consecutivo) {
        delete payload.fotos; delete payload.firmas;   // van solo las nuevas (fotosNuevas, firmasNuevas)
        // Sin esto, el servidor no vacía una lista: no sabe si la persona quitó todo o si la copia venía incompleta.
        payload.auxCompletos = reporte.auxCompletos === true || !reporte._hidratadoServidor;
      }
      // Usamos modo 'cors' para PODER LEER la respuesta del servidor
      // El servidor devuelve el consecutivo asignado oficialmente
      const resp = await fetch(this.config.urlBackend, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
        redirect: 'follow'
      });

      // v5.74: Apps Script SIEMPRE responde HTTP 200, incluso en errores
      // ({ok:false}, p. ej. "Demasiadas peticiones" o "No autorizado"). Antes se
      // marcaba "enviado" sin mirar data.ok y un reporte rechazado se perdía en
      // silencio. Ahora solo se marca enviado con confirmación real del servidor;
      // si no, queda "pendiente" y sincronizarPendientes lo reintenta al volver
      // la señal (el backend ignora duplicados por id → no se duplica nada).
      let consecutivoServidor = '';
      try {
        const data = await resp.json();
        if (!data || data.ok !== true) {
          console.warn('Servidor rechazó el reporte:', data && data.error);
          this._rechazoEnvio = String((data && data.error) || 'Error desconocido');
          if (data && data.eliminado) {   // lo borró el administrador: reintentar no sirve
            await this._marcarEliminado(reporte);
            this.actualizarHome();
          }
          if (!this._avisoEnvio && !callado) this.toast('El servidor no aceptó el reporte: ' + ((data && data.error) || 'error desconocido') + '. Queda pendiente y se reintentará.', 'error');
          return false;
        }
        if (data.consecutivo) consecutivoServidor = data.consecutivo;
        this._parecidoEnvio = data.parecidoA || '';
        if (data.parecidoA && !this._avisoEnvio) this.toast('⚠️ El reporte llegó, pero se parece al ' + data.parecidoA + '. Si es el mismo incidente, avísele al administrador.', 'error');
        // v5.96: si Drive rechazó alguna foto (muy pesada, permisos de carpeta),
        // antes fallaba EN SILENCIO y el reporte quedaba sin esa foto para
        // siempre. Ahora se avisa a la unidad en el momento del envío.
        // Las que faltaron quedan en `fotosNuevas`: al editar y enviar otra vez se vuelven a subir solas.
        const porSubir = (reporte._actualizar ? reporte.fotosNuevas : reporte.fotos) || [];
        const mal = Array.isArray(data.urlsFotos) ? porSubir.slice(0, 6).filter((f, i) => !data.urlsFotos[i])
          : reporte._actualizar ? (data.fotosSubidas === undefined && !data.fotosMal ? (data.actualizado && porSubir.length && data.fotosFaltaron === undefined ? porSubir : []) : porSubir.filter((f, i) => (data.fotosMal || []).includes(i))) : [];
        const subidas = Array.isArray(data.urlsFotos) ? data.urlsFotos.filter(Boolean).length : (reporte.numFotos || 0) + (data.fotosSubidas || 0);
        if (Array.isArray(data.urlsFotos) || data.fotosSubidas) reporte.numFotos = subidas;
        if (mal.length) reporte.fotosNuevas = mal; else delete reporte.fotosNuevas;
        if (!data.firmasFaltaron) delete reporte.firmasNuevas;
        const falta = [mal.length ? (mal.length === 1 ? 'una foto' : mal.length + ' fotos') : '', data.firmasFaltaron ? 'una firma' : ''].filter(Boolean).join(' y ');
        this._fotosEnvio = falta ? 'No se pudo guardar ' + falta + '. El resto quedó bien. Abra el reporte, toque Editar y envíe otra vez para volver a subir lo que faltó.' : '';
        if (falta && !this._avisoEnvio) this.toast(this._fotosEnvio, 'error');
      } catch (e) {
        // Respuesta ilegible = SIN confirmación → queda pendiente (reintento
        // seguro: el backend detecta el id repetido y no duplica).
        console.warn('No se pudo leer respuesta del servidor:', e);
        return false;
      }

      // Si el servidor devolvió un consecutivo, lo guardamos en el reporte local
      if (consecutivoServidor) {
        reporte.consecutivo = consecutivoServidor;
      }

      reporte.estado = 'enviado';
      reporte.fechaEnviado = new Date().toISOString();
      delete reporte._actualizar; // bandera temporal, no debe persistir local
      delete reporte.personasNuevas;   // el servidor ya las anotó
      const enTelefono = await DB.obtenerReporte(reporte.id);
      if (enTelefono && enTelefono.estado === 'pendiente' && enTelefono.fechaModificacion !== reporte.fechaModificacion) {
        // Mientras subía, la persona lo corrigió otra vez: lo de ahora sigue pendiente, ya con su número.
        Object.assign(enTelefono, { consecutivo: reporte.consecutivo, numFotos: reporte.numFotos, _actualizar: true });
        if (!enTelefono.fotosNuevas) Object.assign(enTelefono, { fotosNuevas: (enTelefono.fotos || []).filter(f => !(reporte.fotos || []).includes(f)) });
        await DB.guardarReporte(enTelefono);
      } else {
        if (enTelefono && enTelefono._edicion) reporte._edicion = enTelefono._edicion;
        await DB.guardarReporte(reporte);
      }
      this.actualizarHome();
      return true;
    } catch (err) {
      console.error('Error al sincronizar:', err);
      return false;
    } finally {
      this._syncEnCurso.delete(reporte.id);
    }
  },

  // Solo admin: renumerar reportes en el servidor
  async renumerarReportes(btn) {
    if (!this.esAdmin()) {
      this.toast('Solo el administrador puede renumerar', 'error');
      return;
    }
    if (!this.config.urlBackend) {
      this.toast('Configure URL del backend primero', 'error');
      return;
    }
    const ok = await this.confirmar(
      '⚠️ Renumerar todos los reportes',
      'Esto reasignará TODOS los consecutivos en orden cronológico. La acción NO se puede deshacer. ¿Continuar?'
    );
    if (!ok) return;

    await this._conBloqueo(btn, 'Renumerando...', async () => {
    const pwd = await this._obtenerPwdAdmin('Escriba la contraseña de administrador para renumerar todos los reportes');
    if (!pwd) return;
    this.toast('Renumerando... espere', 'exito');
    try {
      const resp = await fetch(this.config.urlBackend, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          accion: 'renumerar',
          adminEmail: this.usuario.email,
          adminPassword: pwd,
          token: this.config.token || ''
        })
      });
      const data = await resp.json();
      if (data && data.ok) {
        this.toast(`✅ ${data.actualizados || 0} reportes renumerados correctamente`, 'exito');
      } else {
        this.toast('Error al renumerar: ' + (data?.error || 'desconocido'), 'error');
      }
    } catch (err) {
      console.error('Error renumerando:', err);
      this.toast('Error de red al renumerar', 'error');
    }
    });
  },

  // ═══ v5.76: alerta de sanciones bajo demanda (botón en Configuración) ═══
  // El backend recalcula sanciones, manda el correo personal a cada deudor y
  // el resumen a la estación. El pase firmado viaja solo (interceptor de
  // fetch); el servidor tiene enfriamiento de 10 min contra doble envío y
  // _conBloqueo evita el doble toque local.
  async enviarAlertaSanciones(btn) {
    if (!this.esAdmin()) {
      this.toast('Solo el administrador', 'error');
      return;
    }
    if (!this.config.urlBackend) {
      this.toast('Configure URL del backend primero', 'error');
      return;
    }
    const ok = await this.confirmar(
      '📨 Enviar alerta de sanciones',
      'Se enviará AHORA un correo a cada unidad deudora (a su correo personal) y el resumen completo a la estación. ¿Continuar?'
    );
    if (!ok) return;

    await this._conBloqueo(btn, 'Enviando...', async () => {
      try {
        const resp = await fetch(this.config.urlBackend, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            accion: 'enviarAlertaSanciones',
            adminEmail: this.usuario.email
          })
        });
        const data = await resp.json();
        if (data && data.ok) {
          if (!data.deudores) {
            this.toast('✅ No hay unidades con horas pendientes — no se envió ningún correo', 'exito');
          } else {
            const faltantes = (data.sinCorreo && data.sinCorreo.length) ? ' · ' + data.sinCorreo.length + ' sin correo en la base' : '';
            this.toast('✅ Alerta enviada: ' + data.enviados + ' de ' + data.deudores + ' deudor(es) con correo' + faltantes, 'exito');
          }
        } else {
          this.toast('Error: ' + ((data && data.error) || 'desconocido'), 'error');
        }
      } catch (err) {
        console.error('Error enviando alerta de sanciones:', err);
        this.toast('Error de red al enviar la alerta', 'error');
      }
    });
  },

  // ==========  v5.3: CIERRE DE MES POR FECHA DE LLAMADA ==========
  // Renumera SOLO los reportes de un mes específico, ordenándolos
  // cronológicamente por fecha de llamada.
  async abrirCierreMes() {
    if (!this.esAdmin()) {
      this.toast('Solo el administrador', 'error');
      return;
    }
    if (!this.config.urlBackend) {
      this.toast('Configure URL del backend primero', 'error');
      return;
    }

    // Construir selector de mes/año
    const ahora = new Date();
    const mesActual = ahora.getMonth() + 1;
    const anioActual = ahora.getFullYear();
    const nombresMeses = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];

    // Generar opciones de meses
    const opcionesMeses = nombresMeses.map((nom, idx) =>
      `<option value="${idx + 1}" ${idx + 1 === mesActual ? 'selected' : ''}>${nom}</option>`
    ).join('');

    // Generar opciones de años (3 años atrás, año actual, 1 adelante)
    const opcionesAnios = [];
    for (let a = anioActual - 3; a <= anioActual + 1; a++) {
      opcionesAnios.push(`<option value="${a}" ${a === anioActual ? 'selected' : ''}>${a}</option>`);
    }

    const html = `
      <div style="padding: 20px;">
        <h3 style="color: var(--rojo); margin-bottom: 12px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M7 14h3M14 14h3M7 18h3"/></svg> Cierre de mes y renumeración</h3>
        <p style="font-size: 14px; color: #555; margin-bottom: 16px; line-height: 1.5;">
          Esta acción reorganizará los consecutivos del mes seleccionado en <strong>orden cronológico por fecha de llamada</strong>.
          Los reportes de otros meses NO se tocan.
        </p>
        <div style="margin-bottom: 16px;">
          <label style="display: block; font-weight: 600; margin-bottom: 6px;">Mes:</label>
          <select id="cierre_mes" style="width: 100%; padding: 10px; font-size: 16px; border: 2px solid #ddd; border-radius: 8px;">
            ${opcionesMeses}
          </select>
        </div>
        <div style="margin-bottom: 16px;">
          <label style="display: block; font-weight: 600; margin-bottom: 6px;">Año:</label>
          <select id="cierre_anio" style="width: 100%; padding: 10px; font-size: 16px; border: 2px solid #ddd; border-radius: 8px;">
            ${opcionesAnios.join('')}
          </select>
        </div>
        <div id="cierre_previsualizacion" style="margin-top: 12px;"></div>
        <div style="display: flex; gap: 8px; margin-top: 20px;">
          <button class="btn btn-secundario" onclick="app.cerrarModalCierreMes()" style="flex: 1;">Cancelar</button>
          <button class="btn" onclick="app.previsualizarCierreMes()" style="flex: 1; background: #f59e0b; color: #fff;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg> Previsualizar</button>
        </div>
        <button id="btn_aplicar_cierre" class="btn btn-completo" onclick="app.aplicarCierreMes()" style="display: none; margin-top: 8px; background: var(--rojo); color: #fff;">
          ✅ Aplicar cambios definitivamente
        </button>
      </div>
    `;

    this.mostrarModalCierreMes(html);
  },

  mostrarModalCierreMes(html) {
    // Crear o reutilizar modal
    let modal = document.getElementById('modalCierreMes');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'modalCierreMes';
      modal.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;';
      document.body.appendChild(modal);
    }
    modal.innerHTML = `
      <div style="background:#fff;border-radius:12px;max-width:500px;width:100%;max-height:90vh;overflow-y:auto;">
        ${html}
      </div>
    `;
    modal.style.display = 'flex';
  },

  cerrarModalCierreMes() {
    const modal = document.getElementById('modalCierreMes');
    if (modal) modal.style.display = 'none';
  },

  async previsualizarCierreMes() {
    const mes = parseInt(document.getElementById('cierre_mes').value, 10);
    const anio = parseInt(document.getElementById('cierre_anio').value, 10);
    const cont = document.getElementById('cierre_previsualizacion');
    cont.innerHTML = '<p style="text-align:center;padding:12px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><path d="M12 7v6l4 2"/></svg> Consultando servidor...</p>';

    try {
      const resp = await fetch(this.config.urlBackend, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          accion: 'previsualizarCierreMes',
          adminEmail: this.usuario.email,
          mes: mes,
          anio: anio,
          token: this.config.token || ''
        })
      });
      const data = await resp.json();

      if (!data.ok) {
        { const _d=document.createElement("div"); _d.style.cssText="background:#fee;padding:12px;border-radius:8px;color:#c00;"; _d.textContent="❌ "+(data.error||"Error"); cont.innerHTML=""; cont.appendChild(_d); }
        return;
      }

      if (data.totalReportesMes === 0) {
        cont.innerHTML = `<div class="empty-state" style="background:#f0f0f0;padding:12px;border-radius:8px;"><svg class="empty-art" viewBox="0 0 128 96" aria-hidden="true" focusable="false"><use href="#empty-search" xlink:href="#empty-search" xmlns:xlink="http://www.w3.org/1999/xlink"></use></svg> No hay reportes en ${data.nombreMes} ${data.anio}</div>`;
        document.getElementById('btn_aplicar_cierre').style.display = 'none';
        return;
      }

      if (data.cambiosRealizarian === 0) {
        cont.innerHTML = `
          <div style="background:#dcfce7;padding:12px;border-radius:8px;color:#15803d;">
            ✅ <strong>Todo está en orden</strong><br>
            ${data.totalReportesMes} reportes en ${data.nombreMes} ${data.anio} ya están en el orden correcto. No es necesario renumerar.
          </div>`;
        document.getElementById('btn_aplicar_cierre').style.display = 'none';
        return;
      }

      // Construir tabla de cambios
      const filasCambios = data.previsualizacion
        .filter(p => p.cambio)
        .slice(0, 20)
        .map(p => {
          const fecha = this._fechaHora24(p.fechaLlamada, 'dia');
          return `
            <tr>
              <td style="padding:6px;font-size:12px;">${fecha}</td>
              <td style="padding:6px;font-size:12px;color:#999;text-decoration:line-through;">${app._esc(p.consecutivoAnterior)}</td>
              <td style="padding:6px;font-size:12px;color:#15803d;font-weight:700;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m9 5 7 7-7 7"/></svg> ${app._esc(p.consecutivoNuevo)}</td>
            </tr>`;
        }).join('');

      const masTexto = data.cambiosRealizarian > 20 ? `<p style="font-size:12px;color:#888;text-align:center;margin-top:8px;">... y ${data.cambiosRealizarian - 20} cambios más</p>` : '';

      cont.innerHTML = `
        <div style="background:#fff7ed;padding:12px;border-radius:8px;border:1px solid #fed7aa;">
          <p style="font-weight:600;margin-bottom:8px;">
            📊 ${data.nombreMes} ${data.anio}: ${data.totalReportesMes} reportes totales · ${data.cambiosRealizarian} cambiarán
          </p>
          <div style="max-height:280px;overflow-y:auto;background:#fff;border-radius:6px;">
            <table style="width:100%;border-collapse:collapse;font-size:12px;">
              <thead>
                <tr style="background:#f3f4f6;position:sticky;top:0;">
                  <th style="padding:6px;text-align:left;">Fecha llamada</th>
                  <th style="padding:6px;text-align:left;">Antes</th>
                  <th style="padding:6px;text-align:left;">Después</th>
                </tr>
              </thead>
              <tbody>${filasCambios}</tbody>
            </table>
          </div>
          ${masTexto}
        </div>
      `;

      // Guardar el mes/año para el botón de aplicar
      this._cierreMesPendiente = { mes, anio, totalReportesMes: data.totalReportesMes, cambiosRealizarian: data.cambiosRealizarian, nombreMes: data.nombreMes };
      document.getElementById('btn_aplicar_cierre').style.display = 'block';
    } catch (err) {
      console.error('Error previsualizando:', err);
      { const _d=document.createElement("div"); _d.style.cssText="background:#fee;padding:12px;border-radius:8px;color:#c00;"; _d.textContent="❌ Error de red: "+(err.message||""); cont.innerHTML=""; cont.appendChild(_d); }
    }
  },

  async aplicarCierreMes() {
    if (this._aplicandoCierreMes) return; // v5.64 (BUG 2): anti doble-click
    if (!this._cierreMesPendiente) {
      this.toast('Primero debes previsualizar', 'error');
      return;
    }
    const info = this._cierreMesPendiente;

    // Cerrar el modal de cierre ANTES de confirmar (si no, el confirm queda tapado detrás z-index:9999)
    this.cerrarModalCierreMes();
    const ok = await this.confirmar(
      '⚠️ ¿Confirmar cierre de mes?',
      `Se renumerarán ${info.cambiosRealizarian} reportes de ${info.nombreMes} ${info.anio}. Esta acción NO se puede deshacer. ¿Continuar?`
    );
    const pwd = ok && await this._obtenerPwdAdmin('Escriba la contraseña de administrador para cerrar el mes');
    if (!pwd) { this._cierreMesPendiente = null; return; }
    this._aplicandoCierreMes = true;
    this.toast('Aplicando cierre de mes... espere', 'exito');

    try {
      const resp = await fetch(this.config.urlBackend, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          accion: 'cerrarMesYRenumerar',
          adminEmail: this.usuario.email,
          adminPassword: pwd,
          mes: info.mes,
          anio: info.anio,
          token: this.config.token || ''
        })
      });
      const data = await resp.json();

      if (data && data.ok) {
        this.toast(`✅ ${info.nombreMes} ${info.anio}: ${data.cambiosRealizados} consecutivos actualizados`, 'exito');
        // Re-sincronizar reportes locales para reflejar los nuevos consecutivos
        if (this.sincronizarReportesDesdeServidor) {
          setTimeout(() => this.sincronizarReportesDesdeServidor(), 1500);
        }
      } else {
        this.toast('Error: ' + (data?.error || 'desconocido'), 'error');
      }
    } catch (err) {
      console.error('Error aplicando cierre de mes:', err);
      this.toast('Error de red: ' + err.message, 'error');
    } finally {
      this._aplicandoCierreMes = false;
    }

    this._cierreMesPendiente = null;
  },

  // ========== PANEL ADMIN CON CONTRASEÑA ==========
  // Lista TODOS los reportes (no solo del usuario actual) para que el admin pueda editar
  async abrirPanelAdmin() {
    if (!this.esAdmin()) {
      this.toast('Solo el administrador', 'error');
      return;
    }
    // Pedir contraseña — el backend valida, no el frontend
    // v5.63: modal propio (window.prompt está bloqueado en el APK)
    // v6.32: 'panelAdmin' → el modal de firma pregunta "qué administrador
    // entra", no "quién está de guardia" (los guardias no llegan hasta acá).
    const pw = await this._obtenerPwdAdmin('🔐 Contraseña de administrador', 'panelAdmin');
    if (!pw) return;
    this._adminAutorizado = true;
    this.irA('pantallaPanelAdmin');
    this._pintarEscudoPanel();
    this._cargarFlota(true).then(() => this._renderFlotaAdmin()).catch(() => {});
    // v5.94: si venías de "Ver reporte completo" (p. ej. desde el Mapa de
    // Emergencias), la vista de detalle quedaba abierta y al reentrar al Panel
    // se veía ese reporte (a veces vacío) en lugar de la lista. Reseteamos.
    this._resetVistaPanelAdmin();
    await this.cargarReportesAdmin();
    // v6.00: bandeja de altas pendientes. Sin await a propósito: es información
    // secundaria y no debe demorar la apertura del Panel ni romperla si falla.
    this.cargarPersonalPendiente();
    this.cargarSolicitudesAcceso();
    // v6.02: mostrar quién quedó firmado (la firma se pidió en _obtenerPwdAdmin).
    const _et = document.getElementById('operActualTxt');
    if (_et) _et.textContent = this._operadorSesion || 'sin firmar';
    // v6.03: la gestión de administradores solo se muestra al administrador
    // principal. El backend valida igual — esto evita ofrecer botones que fallan.
    const _aw = document.getElementById('adminsWrap');
    if (_aw) _aw.style.display = this.esSuperAdmin() ? 'block' : 'none';
    // v6.31: unidades vinculadas — mismo criterio que Administradores.
    const _uw = document.getElementById('unidadesWrap');
    if (_uw) _uw.style.display = this.esSuperAdmin() ? 'block' : 'none';
    // v6.05: las cajas se llenan SOLAS al abrir el Panel. Hasta v6.04 solo se
    // hacían visibles y quedaban vacías: un título, un texto que hablaba de una
    // lista, y ninguna lista. Por eso se veía "de adorno" (lo reportó Jeferson).
    // Sin await a propósito: son datos secundarios y no deben demorar la apertura
    // del Panel ni romperla si el servidor tarda o falla.
    if (_aw && _aw.style.display === 'block') this.cargarAdministradores();
    if (_uw && _uw.style.display === 'block') this.cargarUnidadesVinculadas();
    // v6.07: el buscador arranca limpio en cada apertura. Sin esto, si habías
    // filtrado antes de salir, al volver la lista aparecía recortada y parecía
    // que faltaba personal.
    this._pinsFiltro = '';
    this.cargarEstadoPins();
  },

  // v5.94: deja el Panel Admin en su estado inicial (lista visible, detalle y
  // edición ocultos). Seguro de llamar aunque algún nodo no exista.
  _vistaPanel(vista) {
    document.querySelectorAll('#pantallaPanelAdmin .pa-vista').forEach(x => { x.hidden = x.dataset.vista !== vista; });
    document.querySelectorAll('#pantallaPanelAdmin .pa-tabs button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.vista === vista)));
  },

  _resetVistaPanelAdmin() {
    this._vistaPanel('reportes');
    this._adminVer = 40;
    const viendo = document.getElementById('panelAdminViendo');
    const editando = document.getElementById('panelAdminEditando');
    const wrap = document.getElementById('listaReportesAdminWrap');
    if (viendo) viendo.style.display = 'none';
    if (editando) editando.style.display = 'none';
    if (wrap) { wrap.style.display = 'block'; this._animarEntrada(wrap); }  // v6.11
    this._reporteAdminViendo = null;
  },

  /* ═══════ v6.03: SUPERADMIN — gestión de administradores ═══════
     El backend valida con _esSuperAdmin (identidad verificada + contraseña); esto
     de acá solo decide si se muestran los botones, para no ofrecer lo que va a
     fallar. Nadie gana permisos por editar el HTML: el servidor manda. */
  esSuperAdmin() {
    return String((this.usuario && this.usuario.email) || '').toLowerCase().trim() === 'gilrangeljeancarlosjeferson@gmail.com';
  },

  // v6.07: `btn` opcional, mismo criterio que cargarEstadoPins — el botón
  //  Actualizar tiene que dar señal de que se tocó.
  async cargarAdministradores(btn) {
    const cont = document.getElementById('listaAdmins');
    if (!cont) return;
    if (btn) return this._conBloqueo(btn, 'Actualizando...', () => this.cargarAdministradores());
    cont.innerHTML = this._skeleton(3, 'linea');
    try {
      const resp = await fetch(URL_BACKEND, { method:'POST',
        headers:{'Content-Type':'text/plain;charset=utf-8'},
        body: JSON.stringify({ accion:'listarAdministradores', adminEmail:this.usuario.email, adminPassword:this._adminPwdSession||'' }) });
      const d = await resp.json();
      if (!d.ok) { cont.innerHTML = '<div style="font-size:12px;color:#c00;padding:8px;">'+app._esc(d.error||'Error')+'</div>'; return; }
      if (d.usandoRespaldo) {
        // La hoja está vacía: la app corre con la lista del código. Hay que decirlo
        // o parecería que no hay administradores.
        cont.innerHTML = '<div style="font-size:11px;color:#92400e;background:#fffbeb;border:1px solid #fcd34d;border-radius:6px;padding:8px;line-height:1.5;">'
          + 'Todavía no hay lista propia: la app está usando la lista de respaldo del código ('
          + (d.respaldo||[]).length + ' correos). En cuanto agregues el primer administrador, '
          + 'los de respaldo se copian solos y desde ahí gestionas todo desde acá.</div>';
        return;
      }
      cont.innerHTML = (d.administradores||[]).map(a => {
        const em = app._esc(a.email||'');
        const activo = a.estado !== 'INACTIVO';
        return '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 0;border-bottom:1px solid #fecaca;'+(activo?'':'opacity:0.5;')+'">'
          + '<div style="flex:1;min-width:0;"><div style="font-size:12px;font-weight:600;color:#1f2937;word-break:break-all;">'+em
          + (a.esSuper ? ' <span style="font-size:9px;color:#991b1b;font-weight:700;">(TÚ — no se puede quitar)</span>' : '')
          + (activo ? '' : ' <span style="font-size:9px;color:#666;">(inactivo)</span>') + '</div>'
          + (a.nombre||a.cargo ? '<div style="font-size:10px;color:#94a3b8;">'+app._esc([a.nombre,a.cargo].filter(Boolean).join(' · '))+'</div>' : '')
          + '</div>'
          + (a.esSuper || !activo ? '' : '<button data-em="'+em+'" onclick="app.quitarAdmin(this, this.dataset.em)" style="padding:6px 10px;background:#991b1b;color:#fff;border:none;border-radius:6px;font-weight:600;cursor:pointer;font-size:11px;">Quitar</button>')
          + '</div>';
      }).join('');
    } catch (e) {
      cont.innerHTML = '<div style="font-size:12px;color:#c00;padding:8px;">Error de red: '+app._esc(e.message||'')+'</div>';
    }
  },

  async agregarAdmin() {
    const em = await this._pedirTexto('📧 Correo del nuevo administrador<div style="font-size:11px;font-weight:400;color:#666;margin-top:6px;">Tiene que ser la cuenta de Google con la que va a entrar a la app.</div>',
      { tipo:'email', inputmode:'email', placeholder:'nombre@gmail.com', boton:'Agregar' });
    if (!em || !em.trim() || em.indexOf('@') < 1) { if (em !== null) this.toast('Correo inválido', 'error'); return; }
    try {
      const resp = await fetch(URL_BACKEND, { method:'POST',
        headers:{'Content-Type':'text/plain;charset=utf-8'},
        body: JSON.stringify({ accion:'agregarAdministrador', email: em.trim(),
          adminEmail:this.usuario.email, adminPassword:this._adminPwdSession||'' }) });
      const d = await resp.json();
      if (!d.ok) { this.toast('Error: ' + (d.error||'?'), 'error'); return; }
      this.toast('🛡️ ' + (d.mensaje||'Administrador agregado'), 'exito');
      await this.cargarAdministradores();
    } catch (e) {
      this.toast('No llegó la confirmación. Revisando cómo quedó...', 'info');
      await this.cargarAdministradores();
    }
  },

  async quitarAdmin(btn, email) {
    const ok = await this.confirmar('Quitar administrador',
      `¿Quitarle el acceso de administrador a "${email}"? Va a poder seguir usando la app como bombero, pero no entrar al Panel.`);
    if (!ok) return;
    await this._conBloqueo(btn, 'Quitando...', async () => {
      try {
        const resp = await fetch(URL_BACKEND, { method:'POST',
          headers:{'Content-Type':'text/plain;charset=utf-8'},
          body: JSON.stringify({ accion:'quitarAdministrador', email: email,
            adminEmail:this.usuario.email, adminPassword:this._adminPwdSession||'' }) });
        const d = await resp.json();
        if (!d.ok) { this.toast('Error: ' + (d.error||'?'), 'error'); return; }
        this.toast('🛡️ ' + (d.mensaje||'Quitado'), 'info');
        await this.cargarAdministradores();
      } catch (e) {
        this.toast('No llegó la confirmación. Revisando cómo quedó...', 'info');
        await this.cargarAdministradores();
      }
    });
  },

  /* ═══ v6.31: UNIDADES VINCULADAS — quién usa la app, y bloquear/desbloquear ═══
     Mismo patrón que Administradores (arriba): _conBloqueo anti-doble-click,
     app.confirmar() en vez de confirm() nativo (I4), data-* en vez de IDs
     escapados en el onclick (I10), _esc() en todo lo que viene del servidor (I5). */
  async cargarUnidadesVinculadas(btn) {
    const cont = document.getElementById('listaUnidadesVinculadas');
    if (!cont) return;
    if (btn) return this._conBloqueo(btn, 'Actualizando...', () => this.cargarUnidadesVinculadas());
    cont.innerHTML = this._skeleton(3, 'linea');
    try {
      const resp = await fetch(URL_BACKEND, { method:'POST',
        headers:{'Content-Type':'text/plain;charset=utf-8'},
        body: JSON.stringify({ accion:'listarUnidadesVinculadas', adminEmail:this.usuario.email, adminPassword:this._adminPwdSession||'' }) });
      const d = await resp.json();
      if (!d.ok) { cont.innerHTML = '<div style="font-size:12px;color:#c00;padding:8px;">'+app._esc(d.error||'Error')+'</div>'; return; }
      if (!d.unidades || !d.unidades.length) {
        cont.innerHTML = '<div class="empty-state" style="font-size:11px;color:#999;padding:8px;"><svg class="empty-art" viewBox="0 0 128 96" aria-hidden="true" focusable="false"><use href="#empty-personnel" xlink:href="#empty-personnel" xmlns:xlink="http://www.w3.org/1999/xlink"></use></svg>Todavía nadie ha iniciado sesión en la app.</div>';
        return;
      }
      const miCorreo = String((this.usuario&&this.usuario.email)||'').toLowerCase().trim();
      cont.innerHTML = d.unidades.map(u => {
        const correoCrudo = String(u.correo||'').toLowerCase().trim();
        const correo = app._esc(u.correo||'');
        const nombre = app._esc(u.nombre||'');
        const visto = u.ultimoAcceso ? app._esc(this._fechaHora24(u.ultimoAcceso)) : 'nunca entró';
        const bloqueada = !!u.bloqueado;
        let botones = '';
        if (u.esSuper) {
          botones = '<span style="font-size:9px;color:#991b1b;font-weight:700;">(TÚ — no se puede bloquear)</span>';
        } else if (correoCrudo === miCorreo) {
          botones = '<span style="font-size:9px;color:#666;">(no puede bloquearse a sí mismo)</span>';
        } else if (bloqueada) {
          botones = '<button data-co="'+correo+'" onclick="app.desbloquearUnidadApp(this, this.dataset.co)" style="padding:6px 10px;background:#166534;color:#fff;border:none;border-radius:6px;font-weight:600;cursor:pointer;font-size:11px;">Desbloquear</button>';
        } else {
          botones = '<button data-co="'+correo+'" onclick="app.bloquearUnidadApp(this, this.dataset.co)" style="padding:6px 10px;background:#991b1b;color:#fff;border:none;border-radius:6px;font-weight:600;cursor:pointer;font-size:11px;">Bloquear</button>';
        }
        return '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 0;border-bottom:1px solid #fecaca;'+(bloqueada?'opacity:0.6;':'')+'">'
          + '<div style="flex:1;min-width:0;">'
          + '<div style="font-size:12px;font-weight:600;color:#1f2937;word-break:break-all;">'+(nombre||correo)
          + (u.esAdmin && !u.esSuper ? ' <span style="font-size:9px;color:#991b1b;font-weight:700;">(admin)</span>' : '')
          + (bloqueada ? ' <span style="font-size:9px;color:#991b1b;font-weight:700;">(bloqueada)</span>' : '') + '</div>'
          + (nombre ? '<div style="font-size:10px;color:#94a3b8;word-break:break-all;">'+correo+'</div>' : '')
          + '<div style="font-size:10px;color:#94a3b8;">Última vez: '+visto+'</div>'
          + '</div>' + botones + '</div>';
      }).join('');
    } catch (e) {
      cont.innerHTML = '<div style="font-size:12px;color:#c00;padding:8px;">Error de red: '+app._esc(e.message||'')+'</div>';
    }
  },

  async bloquearUnidadApp(btn, correo) {
    const ok = await this.confirmar('Bloquear acceso',
      `¿Bloquear el acceso a la app de "${correo}"? No podrá volver a entrar hasta que lo desbloquee. No borra sus datos ni lo saca de Personal.`);
    if (!ok) return;
    await this._conBloqueo(btn, 'Bloqueando...', async () => {
      try {
        const resp = await fetch(URL_BACKEND, { method:'POST',
          headers:{'Content-Type':'text/plain;charset=utf-8'},
          body: JSON.stringify({ accion:'bloquearUnidad', correo: correo,
            adminEmail:this.usuario.email, adminPassword:this._adminPwdSession||'' }) });
        const d = await resp.json();
        if (!d.ok) { this.toast('Error: ' + (d.error||'?'), 'error'); return; }
        this.toast('🚫 ' + (d.mensaje||'Bloqueado'), 'info');
        await this.cargarUnidadesVinculadas();
      } catch (e) {
        this.toast('No llegó la confirmación. Revisando cómo quedó...', 'info');
        await this.cargarUnidadesVinculadas();
      }
    });
  },

  async desbloquearUnidadApp(btn, correo) {
    await this._conBloqueo(btn, 'Restaurando...', async () => {
      try {
        const resp = await fetch(URL_BACKEND, { method:'POST',
          headers:{'Content-Type':'text/plain;charset=utf-8'},
          body: JSON.stringify({ accion:'desbloquearUnidad', correo: correo,
            adminEmail:this.usuario.email, adminPassword:this._adminPwdSession||'' }) });
        const d = await resp.json();
        if (!d.ok) { this.toast('Error: ' + (d.error||'?'), 'error'); return; }
        this.toast('✅ ' + (d.mensaje||'Restaurado'), 'exito');
        await this.cargarUnidadesVinculadas();
      } catch (e) {
        this.toast('No llegó la confirmación. Revisando cómo quedó...', 'info');
        await this.cargarUnidadesVinculadas();
      }
    });
  },

  /* Operador administrativo: alguien con acceso de admin que NO es unidad
     bomberil (la Secretaría General, por ejemplo). Va a una hoja aparte para que
     no aparezca en el llamado a lista de los domingos, ni en Operatividad, ni en
     el autocompletado de reportes: no es una unidad y no debe sumar horas. */
  async agregarOperadorAdministrativo() {
    const nombre = await this._pedirTexto('👤 Nombre completo<div style="font-size:11px;font-weight:400;color:#666;margin-top:6px;">Personal administrativo que NO es bombero pero necesita firmar lo que hace (Secretaría, Tesorería…).</div>',
      { placeholder:'Nombres y apellidos', boton:'Siguiente' });
    if (!nombre || !nombre.trim()) return;
    const ced = await this._pedirTexto('🪪 Cédula de ' + app._esc(nombre.trim()),
      { inputmode:'numeric', placeholder:'Solo números', boton:'Siguiente' });
    if (!ced || !ced.trim()) return;
    const cargo = await this._pedirTexto('💼 Cargo<div style="font-size:11px;font-weight:400;color:#666;margin-top:6px;">Para qué está autorizada esta persona. Se ve en el registro de auditoría.</div>',
      { placeholder:'Ej. SECRETARIA GENERAL', boton:'Agregar' });
    if (cargo === null) return;
    try {
      const resp = await fetch(URL_BACKEND, { method:'POST',
        headers:{'Content-Type':'text/plain;charset=utf-8'},
        body: JSON.stringify({ accion:'agregarOperadorAdmin', nombre: nombre.trim(), cedula: ced.trim(),
          cargo: (cargo||'').trim(), adminEmail:this.usuario.email, adminPassword:this._adminPwdSession||'' }) });
      const d = await resp.json();
      if (!d.ok) { this.toast('Error: ' + (d.error||'?'), 'error'); return; }
      this.toast('✅ ' + (d.mensaje||'Agregado'), 'exito');
      await this.cargarEstadoPins();
    } catch (e) {
      this.toast('No llegó la confirmación. Revisando cómo quedó...', 'info');
      await this.cargarEstadoPins();
    }
  },

  /* ═══════ v6.02: GESTIÓN DE PIN DE LAS UNIDADES ═══════
     Solo muestra QUIÉN tiene PIN y quién no. El backend nunca devuelve un PIN ni
     su hash, así que desde acá no hay forma de averiguar el de nadie: se puede
     reemplazar, no leer. Los que NO tienen PIN salen primero, porque son los que
     todavía no pueden firmar. */
  // v6.07: `btn` es opcional. Cuando viene (lo manda el botón  Actualizar) se
  // usa _conBloqueo para que el botón muestre el spinner: hasta v6.06 tocarlo no
  // producía NINGUNA señal visible, porque desde v6.05 la lista ya venía cargada
  // al abrir el Panel. Se sentía muerto (lo reportó Jeferson).
  async cargarEstadoPins(btn) {
    const cont = document.getElementById('listaEstadoPins');
    if (!cont) return;
    const traer = async () => {
      cont.innerHTML = this._skeleton(4, 'linea');
      try {
        const resp = await fetch(URL_BACKEND, { method:'POST',
          headers:{'Content-Type':'text/plain;charset=utf-8'},
          body: JSON.stringify({ accion:'listarEstadoPins', adminEmail:this.usuario.email, adminPassword:this._adminPwdSession||'' }) });
        const d = await resp.json();
        if (!d.ok) { this._pinsData = null; cont.innerHTML = '<div style="font-size:12px;color:#c00;padding:8px;">'+app._esc(d.error||'Error')+'</div>'; return; }
        if (!d.personal || !d.personal.length) { this._pinsData = null; cont.innerHTML = '<div class="empty-state empty-compact" style="font-size:12px;color:#999;padding:8px;"><svg class="empty-art" viewBox="0 0 128 96" aria-hidden="true" focusable="false"><use href="#empty-personnel" xlink:href="#empty-personnel" xmlns:xlink="http://www.w3.org/1999/xlink"></use></svg>Sin personal activo.</div>'; return; }
        // Se guarda en memoria para poder filtrar SIN volver a pedirle al servidor:
        // en Inírida cada consulta de más se paga en segundos de espera.
        this._pinsData = d;
        this._pintarEstadoPins();
      } catch (e) {
        this._pinsData = null;
        cont.innerHTML = '<div style="font-size:12px;color:#c00;padding:8px;">Error de red: '+app._esc(e.message||'')+'</div>';
      }
    };
    if (btn) await this._conBloqueo(btn, 'Actualizando...', traer);
    else await traer();
  },

  // v6.07: filtro del buscador de PINes. No toca la red, solo repinta.
  _filtrarPins(valor) {
    this._pinsFiltro = valor || '';
    this._pintarEstadoPins();
  },

  /* v6.07: pinta la lista de PINes desde this._pinsData.
     Separado de la descarga por tres motivos que reportó Jeferson:
     - El roster son ~36 unidades: sin tope de altura la caja medía ~1.400px y
       empujaba "Agregar operador administrativo" y toda la sección de
       Administradores tan abajo que parecían no existir. Ahora la lista tiene
       su propio scroll y el resto del Panel queda siempre a la vista.
     - Sin buscador había que barrer 36 filas a ojo para encontrar a alguien.
     - Las unidades SIN PIN van primero: son las únicas que exigen acción. */
  _pintarEstadoPins() {
    const cont = document.getElementById('listaEstadoPins');
    const d = this._pinsData;
    if (!cont || !d) return;
    const q = String(this._pinsFiltro || '').trim();
    const qNom = this._normNombre(q);
    const qCed = this._cedKey(q);
    const todas = (d.personal || []).slice().sort((a, b) => {
      if (!!a.tienePin !== !!b.tienePin) return a.tienePin ? 1 : -1;   // sin PIN primero
      return this._normNombre(a.nombre||'').localeCompare(this._normNombre(b.nombre||''));
    });
    const lista = !q ? todas : todas.filter(p =>
      this._normNombre(p.nombre||'').indexOf(qNom) !== -1 ||
      (qCed !== '' && this._cedKey(p.cedula||'').indexOf(qCed) !== -1));

    const filas = lista.map(p => {
      const ced = app._esc(p.cedula||'');
      const nom = app._esc(p.nombre||'(sin nombre)');
      const badge = p.tienePin
        ? '<span style="font-size:10px;color:#065f46;font-weight:700;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m5 12 4 4L19 6"/></svg> con PIN' + (p.desde ? ' · ' + app._esc(p.desde) : '') + '</span>'
        : '<span style="font-size:10px;color:#b45309;font-weight:700;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/></svg> sin PIN</span>';
      return '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 0;border-bottom:1px solid #e2e8f0;">'
        + '<div style="flex:1;min-width:0;"><div style="font-size:12px;font-weight:600;color:#1f2937;">'+nom+'</div>'
        // Contraste subido de #94a3b8 a #475569: la línea de la cédula era
        // casi ilegible bajo el sol.
        + '<div style="font-size:10px;color:#475569;">CC '+ced+' · '+badge+'</div></div>'
        + '<button data-c="'+ced+'" data-n="'+nom+'" onclick="app.asignarPinUnidad(this, this.dataset.c, this.dataset.n)" '
        + 'style="padding:6px 10px;background:'+(p.tienePin?'#64748b':'#b45309')+';color:#fff;border:none;border-radius:6px;font-weight:600;cursor:pointer;font-size:11px;white-space:nowrap;">'
        + (p.tienePin ? 'Cambiar' : 'Asignar') + '</button>'
        + '</div>';
    }).join('');

    const sinPin = todas.filter(p => !p.tienePin).length;
    cont.innerHTML =
        '<div style="font-size:11px;color:#475569;margin-bottom:8px;font-weight:600;">'
      + d.conPin + ' de ' + d.total + ' unidades ya tienen PIN'
      + (sinPin ? ' · <span style="color:#b45309;">faltan ' + sinPin + '</span>' : ' · <span style="color:#065f46;">todas al día</span>')
      + '</div>'
      + '<input type="text" id="_pinBuscar" oninput="app._filtrarPins(this.value)" '
      + 'placeholder="🔍 Buscar por nombre o cédula..." '
      + 'style="width:100%;box-sizing:border-box;padding:7px 10px;margin-bottom:8px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;">'
      // Tope de altura: la lista hace su propio scroll en vez de estirar la caja.
      + '<div style="max-height:290px;overflow-y:auto;-webkit-overflow-scrolling:touch;">'
      + (filas || '<div style="font-size:12px;color:#999;padding:10px 2px;">Nadie coincide con esa búsqueda.</div>')
      + '</div>';

    // Se repone el texto y el cursor: innerHTML destruyó el input que se estaba usando.
    const inp = document.getElementById('_pinBuscar');
    if (inp && q) { inp.value = q; inp.focus(); inp.setSelectionRange(q.length, q.length); }
  },

  async asignarPinUnidad(btn, cedula, nombre) {
    // El PIN va como texto normal, NO oculto: sos vos solo en tu pantalla y se lo
    // tenés que dictar a esa unidad. Con puntitos es fácil equivocarse y dictar mal.
    const pin = await this._pedirTexto('🔑 PIN de 4 dígitos para ' + app._esc(nombre) + '<div style="font-size:11px;font-weight:400;color:#666;margin-top:6px;">Anótalo: se lo tienes que decir a esa unidad. Si cancelas, no se cambia nada.</div>',
      { inputmode:'numeric', maxlength:4, centrado:true, placeholder:'0000', boton:'Guardar PIN' });
    if (pin === null) return;
    const p = String(pin || '').trim();
    if (!/^\d{4}$/.test(p)) { this.toast('El PIN son exactamente 4 dígitos', 'error'); return; }
    await this._conBloqueo(btn, 'Guardando...', async () => {
      try {
        const resp = await fetch(URL_BACKEND, { method:'POST',
          headers:{'Content-Type':'text/plain;charset=utf-8'},
          body: JSON.stringify({ accion:'asignarPinOperador', cedula: cedula, pin: p,
            adminEmail:this.usuario.email, adminPassword:this._adminPwdSession||'' }) });
        const d = await resp.json();
        if (!d.ok) { this.toast('Error: ' + (d.error||'?'), 'error'); return; }
        this.toast('🔑 PIN asignado a ' + nombre + '. Dáselo a esa unidad.', 'exito');
        await this.cargarEstadoPins();
      } catch (e) {
        this.toast('No llegó la confirmación. Revisando cómo quedó...', 'info');
        await this.cargarEstadoPins();
      }
    });
  },

  /* ═══════ v6.00: BANDEJA DE ALTAS PENDIENTES AL ROSTER ═══════
     Cuando una actividad la registra alguien que NO es administrador, el
     personal nuevo que aparece ahí no puede entrar solo a la base (escribir en
     Personal_CBVI es acción de admin desde v5.69, y así debe seguir). Hasta
     v5.93 esa alta simplemente se perdía en silencio: la persona quedaba
     "desconocida" para el autocompletado y para el aviso anti-typos, sin que
     nadie se enterara. Ahora el backend la deja en una bandeja y vos decidís.
     Esta sección es secundaria: si falla la red, se oculta y no rompe el Panel. */
  /* ═══ Panel → Personal → Nombres por corregir ═══ Se pide al abrir la tarjeta: revisa varias hojas. */
  async cargarNombresPorCorregir(btn) {
    const cont = document.getElementById('listaNombresPorCorregir');
    if (!cont) return;
    if (btn) return this._conBloqueo(btn, 'Buscando...', () => this.cargarNombresPorCorregir());
    cont.innerHTML = this._skeleton(3, 'linea');
    try {
      const d = await this._pedir({ accion: 'listarNombresPorCorregir', adminEmail: this.usuario.email, adminPassword: this._adminPwdSession || '' }, 60000);
      if (!d.ok) { cont.innerHTML = '<p class="nom-nota">' + this._esc(d.error || 'No se pudo cargar') + '</p>'; return; }
      this._baseNombres = d.base || [];
      const lista = d.nombres || [];
      cont.innerHTML = lista.length ? '<p class="nom-nota">' + (lista.length === 1 ? 'Hay 1 nombre que no es' : 'Hay ' + lista.length + ' nombres que no son') + ' de nadie de la base.</p>' + lista.slice(0, 60).map(x => this._filaNombre(x)).join('')
        + (lista.length > 60 ? '<p class="nom-nota">Se muestran los 60 más repetidos. Al corregirlos y buscar de nuevo salen los demás.</p>' : '')
        : '<p class="nom-nota">Todos los nombres de reportes y actividades son de la base.</p>';
    } catch (e) {
      cont.innerHTML = '<p class="nom-nota">No se pudo cargar. Revise la señal y toque Buscar.</p>';
    }
  },

  _filaNombre(x) {
    const cuantos = [[x.reportes, 'reporte'], [x.actividades, 'actividad']].filter(c => c[0]).map(c => c[0] + ' ' + c[1] + (c[0] === 1 ? '' : c[1] === 'reporte' ? 's' : 'es')).join(' y ');
    // Se propone solo cuando hay un único candidato; con más, la casilla queda en blanco para que alguien decida.
    const a = this._analizarNombre(x.texto), prop = x.seguro ? [x.seguro] : a.personas.map(p => { const n = this._nombreProbable(p); return this._baseNombres.includes(n) ? n : ''; });
    return '<div class="nom-fila" data-texto="' + this._esc(x.texto) + '"><b>' + this._esc(x.texto) + '</b><small>En ' + cuantos + ((x.ejemplos || []).length ? ': ' + this._esc(x.ejemplos.join(', ')) + (x.reportes > x.ejemplos.length ? '…' : '') : '') + '</small>'
      + '<div class="nom-quien">' + (prop.length ? prop : ['']).map((p, i) => this._selectNombre(p, i)).join('') + '</div>'
      + '<button type="button" class="nom-mas" onclick="app._otraPersonaNombre(this)">+ Otra persona</button>'
      + '<div class="nom-botones"><button type="button" class="nom-si" onclick="app.corregirNombre(this)">Corregir</button><button type="button" class="nom-no" onclick="app.dejarNombreAsi(this)">Dejar así</button></div></div>';
  },

  _selectNombre(elegido, i) {
    return '<select aria-label="Persona ' + (i + 1) + ' de la base"><option value="">¿Quién es?</option>' + this._baseNombres.map(n => '<option' + (n === elegido ? ' selected' : '') + '>' + this._esc(n) + '</option>').join('') + '</select>';
  },

  _otraPersonaNombre(btn) {
    const q = btn.closest('.nom-fila').querySelector('.nom-quien');
    if (q.children.length < 8) q.insertAdjacentHTML('beforeend', this._selectNombre('', q.children.length));
  },

  async corregirNombre(btn) {
    const fila = btn.closest('.nom-fila'), texto = fila.dataset.texto;
    const nombres = [...new Set([...fila.querySelectorAll('select')].map(s => s.value).filter(Boolean))];
    if (!nombres.length) { this.toast('Elija quién es', 'error'); return; }
    const faltan = [...fila.querySelectorAll('select')].filter(s => !s.value).length;
    await this._conBloqueo(btn, 'Corrigiendo...', async () => {
      const seguir = await this._confirmarAsync('Donde dice <b>' + this._esc(texto) + '</b> va a quedar:<br><br>' + nombres.map(n => '• <b>' + this._esc(n) + '</b>').join('<br>')
        + (faltan ? '<br><br>Dejó ' + (faltan === 1 ? 'una casilla' : faltan + ' casillas') + ' sin elegir: a esa persona no se le va a contar.' : '')
        + '<br><br>Se cambia en ' + this._esc(fila.querySelector('small').textContent.replace(/^En /, '').replace(/:.*$/, '')) + '. Los reportes ya impresos dirán «Versión anterior» al leer su código QR.', 'Corregir', 'Cancelar');
      if (!seguir) return;
      try {
        const d = await this._pedir({ accion: 'corregirNombre', texto, nombres, adminEmail: this.usuario.email, adminPassword: this._adminPwdSession || '' }, 180000);
        if (!d.ok) { this.toast(d.error || 'No se pudo corregir', 'error'); return; }
        this._quitarFilaNombre(fila);
        this.toast(d.avisoResumen ? 'Nombre corregido, pero el resumen no se pudo recalcular' : 'Nombre corregido', d.avisoResumen ? 'error' : 'exito');
      } catch (e) { this.toast('No hubo respuesta. Toque Buscar para ver si quedó corregido.', 'error'); }
    });
  },

  async dejarNombreAsi(btn) {
    const fila = btn.closest('.nom-fila'), texto = fila.dataset.texto;
    await this._conBloqueo(btn, 'Guardando...', async () => {
      if (!(await this._confirmarAsync('<b>' + this._esc(texto) + '</b> se queda como está y no vuelve a salir en esta lista. Úselo con quien ya no está en el cuerpo o es de otra institución.', 'Dejar así', 'Cancelar'))) return;
      try {
        const d = await this._pedir({ accion: 'corregirNombre', texto, dejar: true, adminEmail: this.usuario.email, adminPassword: this._adminPwdSession || '' }, 60000);
        if (!d.ok) { this.toast(d.error || 'No se pudo guardar', 'error'); return; }
        this._quitarFilaNombre(fila);
      } catch (e) { this.toast('No hubo respuesta. Intente otra vez.', 'error'); }
    });
  },

  _quitarFilaNombre(fila) {
    const cont = fila.parentElement; fila.remove();
    const n = cont.querySelectorAll('.nom-fila').length, nota = cont.querySelector('.nom-nota');
    if (nota) nota.textContent = n ? (n === 1 ? 'Falta 1 nombre.' : 'Faltan ' + n + ' nombres.') : 'No queda ninguno en esta lista.';
  },

  async cargarPersonalPendiente() {
    const wrap = document.getElementById('pendientesRosterWrap');
    const cont = document.getElementById('listaPendientesRoster');
    const titulo = document.getElementById('pendientesRosterTitulo');
    if (!wrap || !cont) return;
    try {
      const resp = await fetch(URL_BACKEND, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          accion: 'listarPersonalPendiente',
          adminEmail: this.usuario.email,
          adminPassword: this._adminPwdSession || ''
        })
      });
      const data = JSON.parse(await resp.text());
      const lista = (data && data.ok && Array.isArray(data.pendientes)) ? data.pendientes : [];
      if (!lista.length) { wrap.style.display = 'none'; cont.innerHTML = ''; return; }
      if (titulo) titulo.textContent = lista.length === 1
        ? '1 persona esperando alta'
        : lista.length + ' personas esperando alta';
      // I5: todo texto libre pasa por _esc. I10: los datos van en data-*, nunca
      // interpolados dentro del string del onclick (una cédula o un nombre con
      // comilla rompería el handler).
      cont.innerHTML = lista.map(p => {
        const nom = app._esc(p.nombre || '(sin nombre)');
        const ced = app._esc(p.cedula || '');
        const quien = p.registradoPor ? `<div style="font-size:10px;color:#92400e;margin-top:2px;">Lo registró: ${app._esc(p.registradoPor)}${p.fecha ? ' · ' + app._esc(p.fecha) : ''}</div>` : '';
        /* v6.01: enlace a la actividad donde apareció. Descartar NO borra la
           participación (queda en Personal_Actividad y por eso la persona sigue
           saliendo en Operatividad, marcada como "no cruza con la base"). Si el
           nombre estaba mal escrito o la persona no debía estar, hay que ir a la
           actividad y corregirla: este botón te lleva directo. */
        const deReporte = p.idActividad && !/^ACT-/i.test(p.idActividad);
        const verAct = deReporte ? `<div style="font-size:12px;color:#92400e;margin-top:6px;">Salió en el reporte ${app._esc(p.idActividad)}</div>` : p.idActividad ? `<button data-act="${app._esc(p.idActividad)}" onclick="app.verDetalleActividad(this.dataset.act)" style="width:100%;margin-top:6px;padding:7px;background:#fff;color:#92400e;border:1px solid #f59e0b;border-radius:6px;font-weight:600;cursor:pointer;font-size:12px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4V2h6v2M8 10h8M8 14h8M8 18h5"/></svg> Ver la actividad donde apareció</button>` : '';
        return `
          <div style="background:#fff;border:1px solid #fcd34d;border-radius:8px;padding:10px;margin-bottom:8px;">
            <div style="font-weight:700;font-size:14px;color:#1f2937;">${nom}</div>
            <div style="font-size:12px;color:#555;">CC ${ced}${p.rango ? ' · ' + app._esc(p.rango) : ''}</div>
            ${quien}
            <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;">
              <button data-ced="${ced}" data-nom="${nom}"
                      onclick="app.aprobarPendienteRoster(this, this.dataset.ced, this.dataset.nom)"
                      style="flex:1;min-width:110px;padding:9px;background:#065f46;color:#fff;border:none;border-radius:6px;font-weight:700;cursor:pointer;font-size:13px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m5 12 4 4L19 6"/></svg> Aprobar</button>
              <button data-ced="${ced}" data-nom="${nom}"
                      onclick="app.descartarPendienteRoster(this, this.dataset.ced, this.dataset.nom)"
                      style="flex:1;min-width:110px;padding:9px;background:#991b1b;color:#fff;border:none;border-radius:6px;font-weight:700;cursor:pointer;font-size:13px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6"/></svg> Descartar</button>
            </div>
            ${verAct}
          </div>`;
      }).join('');
      wrap.style.display = 'block';
      this._animarEntradaLista(cont);   // v6.36: las altas pendientes entran escalonadas
    } catch (e) {
      wrap.style.display = 'none';
    }
  },

  async aprobarPendienteRoster(btn, cedula, nombre) {
    await this._conBloqueo(btn, 'Aprobando...', async () => {
      try {
        const resp = await fetch(URL_BACKEND, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            accion: 'aprobarPersonalPendiente',
            adminEmail: this.usuario.email,
            adminPassword: this._adminPwdSession || '',
            cedula: cedula
          })
        });
        const data = JSON.parse(await resp.text());
        if (!data.ok) { this.toast('Error: ' + (data.error || '?'), 'error'); return; }
        this.toast('✅ ' + (data.mensaje || nombre + ' quedó en el roster'), 'exito');
        await this.cargarPersonalPendiente();
      } catch (e) {
        /* v6.01: la orden PUDO haber llegado igual. Con la red de Inírida pasa:
           el backend ejecuta y la respuesta se corta en el camino, así que el
           teléfono muestra "Failed to fetch" sobre algo que sí funcionó. Antes
           eso te empujaba a apretar de nuevo. Ahora se recarga la bandeja y ves
           el estado REAL en vez de un error que miente. */
        this.toast('No llegó la confirmación. Revisando cómo quedó...', 'info');
        await this.cargarPersonalPendiente();
      }
    });
  },

  async descartarPendienteRoster(btn, cedula, nombre) {
    // I4: modal propio, nunca confirm() nativo (falla en silencio en el APK).
    const ok = await this.confirmar('Descartar del roster',
      `¿Descartar a "${nombre}"? No entrará a la base de personal. Si vuelve a salir en otra actividad, se anotará de nuevo.`);
    if (!ok) return;
    await this._conBloqueo(btn, 'Descartando...', async () => {
      try {
        const resp = await fetch(URL_BACKEND, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            accion: 'descartarPersonalPendiente',
            adminEmail: this.usuario.email,
            adminPassword: this._adminPwdSession || '',
            cedula: cedula
          })
        });
        const data = JSON.parse(await resp.text());
        if (!data.ok) { this.toast('Error: ' + (data.error || '?'), 'error'); return; }
        this.toast('🗑️ ' + (data.mensaje || nombre + ' descartado'), 'info');
        await this.cargarPersonalPendiente();
      } catch (e) {
        // v6.01: mismo caso que en aprobar — recargar en vez de mostrar un error
        // sobre una orden que el backend probablemente ya ejecutó.
        this.toast('No llegó la confirmación. Revisando cómo quedó...', 'info');
        await this.cargarPersonalPendiente();
      }
    });
  },

  async cargarReportesAdmin() {
    const cont = document.getElementById('listaReportesAdmin');
    if (!cont) return;
    cont.innerHTML = this._skeleton(4);
    try {
      const resp = await fetch(URL_BACKEND, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          accion: 'listarTodosReportes',
          adminEmail: this.usuario.email,
          adminPassword: this._adminPwdSession || '',
          pase: this._pase || ''             // v5.94: identidad firmada (ver obtenerReporteCompleto)
        })
      });
      const text = await resp.text();
      let data;
      try { data = JSON.parse(text); }
      catch (e) {
        cont.innerHTML = '<div style="padding:20px;color:#c00;">Error: respuesta del servidor no es JSON. Verifica que el backend Apps Script esté actualizado a la versión más reciente.<br><br><small>Respuesta: ' + text.substring(0, 200) + '</small></div>';
        return;
      }
      if (!data.ok) {
        cont.innerHTML = '<div style="padding:20px;color:#c00;">Error: ' + app._esc(data.error || 'desconocido') + '<br><br><small>Si dice "No autorizado", verifica que el backend tenga la versión nueva.</small></div>';
        return;
      }
      this._reportesAdmin = data.reportes || [];
      this._fotosRep = {};
      if (this._reportesAdmin.length === 0) {
        cont.innerHTML = '<div style="padding:20px;text-align:center;color:#666;">El servidor respondió correctamente, pero no hay reportes registrados aún.</div>';
        return;
      }
      this.filtrarAdmin();
      this._animarEntradaLista(cont);   // v6.36: las tarjetas entran escalonadas al cargar (no al filtrar)
    } catch (e) {
      { const _d=document.createElement("div"); _d.style.cssText="padding:20px;color:#c00;"; _d.textContent="Error de red: "+(e.message||"")+". Verifica tu conexión."; cont.innerHTML=""; cont.appendChild(_d); }
    }
  },

  // ==================== POSIBLES REPETIDOS (lista del administrador) ====================
  _noRepetidos() {
    try { const l = JSON.parse(localStorage.getItem('no_repetidos') || '[]'); return Array.isArray(l) ? l : []; } catch (e) { return []; }
  },

  _claveRepetido(a, b) { return [String(a), String(b)].sort().join('|'); },

  /* Misma regla que el aviso del formulario. Ordena por fecha y solo compara lo que cae en 12 horas.
     Devuelve Map(reporte → parecidos). Se calcula en cada pintada: la lista cambia al editar o eliminar. */
  _marcarRepetidos(reportes, regla = '_sonParecidos') {
    const vistos = new Set(this._noRepetidos());
    const l = reportes.map(r => ({ r: r, d: this._datosParecido(r) })).filter(x => !isNaN(x.d.t)).sort((a, b) => a.d.t - b.d.t);
    const pares = new Map();
    const unir = (a, b) => { if (!pares.has(a)) pares.set(a, []); pares.get(a).push(b); };
    for (let i = 0; i < l.length; i++) {
      for (let j = i + 1; j < l.length && l[j].d.t - l[i].d.t <= 12 * 3600000; j++) {
        if (!this[regla](l[i].d, l[j].d) || vistos.has(this._claveRepetido(l[i].r.id, l[j].r.id))) continue;
        unir(l[i].r, l[j].r); unir(l[j].r, l[i].r);
      }
    }
    return pares;
  },

  /* Pura. Segundo nivel, menos seguro: mismo tipo y, además, la misma hora o los mismos bomberos. El lugar no cuenta
     aquí: muchos reportes comparten sitio sin ser el mismo. Se muestra aparte y solo si el administrador lo pide. */
  _quizaRepetidos(a, b) {
    const min = Math.abs(a.t - b.t) / 60000;
    if (!(min <= 120) || this._sonParecidos(a, b)) return '';
    if (!a.tipos.some(x => b.tipos.indexOf(x) !== -1)) return '';
    if (a.afe.length && b.afe.length && !a.afe.some(p => b.afe.indexOf(p) !== -1)) return '';
    return this._mismaGente(a, b) ? 'son del mismo tipo y fueron los mismos bomberos, con menos de 2 horas entre las llamadas'
      : min <= 30 ? 'son del mismo tipo y la llamada fue a la misma hora' : '';
  },

  /* Pura. Qué tienen igual y en qué cambian dos reportes parecidos. */
  _compararReportes(a, b) {
    const da = this._datosParecido(a), db = this._datosParecido(b), limpio = s => this._normFuerte(s).replace(/[^A-Z0-9]/g, '');
    const hora = v => (this._isoADatetimeLocal(v) || '').replace('T', ' ');
    const min = Math.round(Math.abs(da.t - db.t) / 60000);
    const metros = Math.round(Math.sqrt(Math.pow((da.lat - db.lat) * 111320, 2) + Math.pow((da.lng - db.lng) * 111320 * Math.cos(da.lat * Math.PI / 180), 2)));
    const iguales = da.bom.filter(n => db.bom.includes(n)), cerca = i => da.hs[i] === db.hs[i];
    const autor = x => String(x.operadorEmail || x.operador || '').trim().toLowerCase();
    const mismoAutor = !!autor(a) && autor(a) === autor(b);
    const victimas = x => [[x.heridos, 'heridos'], [x.muertos, 'fallecidos'], [x.desaparecidos, 'desaparecidos']].filter(v => +v[0] > 0).map(v => v[1] + ': ' + +v[0]).join(', ') || 'Ninguna';
    const corto = s => { const t = String(s || '').trim(); return t.length > 160 ? t.slice(0, 160) + '…' : t; };
    const filas = [
      ['Hora de la llamada', hora(a.fechaLlamada), hora(b.fechaLlamada)],
      ['Salida', hora(a.fechaSalida), hora(b.fechaSalida), cerca(0)], ['Llegada', hora(a.fechaLlegada), hora(b.fechaLlegada), cerca(1)], ['Cierre', hora(a.fechaCierre), hora(b.fechaCierre), cerca(2)],
      ['Bomberos que fueron', (a.participantes || []).join(', '), (b.participantes || []).join(', '), !!da.bom.length && da.bom.length === db.bom.length && iguales.length === da.bom.length],
      ['Cuándo se llenó', hora(a.fechaCreacion), hora(b.fechaCreacion)],
      ['Quién lo hizo', a.operador || a.operadorEmail, b.operador || b.operadorEmail, mismoAutor],
      ['Tipo', (a.clasificacion || []).join(', '), (b.clasificacion || []).join(', ')],
      ['Dirección', a.direccion, b.direccion], ['Barrio', a.barrio, b.barrio],
      ['Relato', corto(a.narrativa), corto(b.narrativa), !!limpio(a.narrativa) && limpio(a.narrativa) === limpio(b.narrativa)],
      ['Qué encontraron', corto(a.condiciones), corto(b.condiciones)], ['Qué hicieron', corto(a.acciones), corto(b.acciones)],
      ['Víctimas', victimas(a), victimas(b)], ['Afectado', a.afectadoNombre, b.afectadoNombre], ['Quien firmó', a.comandanteNombre, b.comandanteNombre]
    ].filter(f => f[1] || f[2]).map(f => ({ n: f[0], a: String(f[1] || ''), b: String(f[2] || ''), igual: f[3] !== undefined ? f[3] : !!limpio(f[1]) && limpio(f[1]) === limpio(f[2]) }));
    const igual = n => filas.some(f => f.n === n && f.igual);
    const comunes = da.tipos.filter(t => db.tipos.includes(t));
    const coinciden = [comunes.length ? 'tipo (' + comunes.join(', ') + ')' : '', igual('Dirección') ? 'dirección' : '', igual('Barrio') ? 'barrio' : '',
      min <= 30 ? 'hora de la llamada' : '', iguales.length ? iguales.length + (iguales.length === 1 ? ' bombero' : ' bomberos') : '',
      igual('Relato') ? 'relato' : '', igual('Afectado') ? 'persona afectada' : '', mismoAutor ? 'quién lo hizo' : ''].filter(Boolean);
    const lapso = min < 1 ? 'Misma hora de llamada.' : min < 60 ? min + ' min de diferencia en la llamada.' : (min / 60).toFixed(1).replace('.', ',').replace(',0', '') + ' h de diferencia en la llamada.';
    const mapa = isNaN(metros) ? '' : ' En el mapa están a ' + (metros < 1000 ? metros + ' m.' : (metros / 1000).toFixed(1).replace('.', ',') + ' km.');
    const motivo = mismoAutor && igual('Relato') ? 'Parece el mismo reporte enviado dos veces.'
      : mismoAutor ? 'La misma persona hizo dos reportes parecidos.' : 'Dos personas distintas hicieron reportes parecidos.';
    return { filas, coinciden, lapso: lapso + mapa, motivo, porque: this._sonParecidos(da, db) || this._quizaRepetidos(da, db) };
  },

  // Cada pareja una sola vez, con el reporte más reciente primero.
  _parejasRepetidas(reportes, pares) {
    const salida = [], vistas = new Set();
    reportes.forEach(a => (pares.get(a) || []).forEach(b => {
      const k = this._claveRepetido(a.id, b.id);
      if (vistas.has(k)) return;
      vistas.add(k); salida.push({ k, a, b });
    }));
    // Primero los más claros: el mismo relato.
    const claro = p => /relato es el mismo/.test(this._sonParecidos(this._datosParecido(p.a), this._datosParecido(p.b))) ? 0 : 1;
    return salida.map(p => [claro(p), p]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  },

  _htmlPareja(p, i, total) {
    const e = v => app._esc(v || 'Sin dato'), c = this._compararReportes(p.a, p.b), num = x => x.consecutivo || '(sin consecutivo)';
    const botones = x => '<div><button type="button" data-id="' + app._esc(x.id) + '" aria-label="Ver ' + app._esc(num(x)) + '" onclick="app.verReporteAdmin(this.dataset.id)">Ver</button>'
      + '<button type="button" class="borrar" data-id="' + app._esc(x.id) + '" data-consec="' + app._esc(x.consecutivo || '') + '" aria-label="Eliminar ' + app._esc(num(x)) + '" onclick="app.eliminarReporteAdmin(this.dataset.id, this.dataset.consec)">Eliminar</button></div>';
    return '<section class="rep-pareja" data-par="' + app._esc(p.k) + '"><h4>Pareja ' + (i + 1) + ' de ' + total + '</h4><p><b>' + app._esc(c.motivo) + '</b></p>'
      + (c.porque ? '<p>Salen juntos porque ' + app._esc(c.porque) + '.</p>' : '')
      + '<p>Coinciden en: ' + app._esc(c.coinciden.join(', ') || 'la hora') + '. ' + app._esc(c.lapso) + '</p>'
      + '<div class="rep-dos rep-num"><b>' + app._esc(num(p.a)) + '</b><b>' + app._esc(num(p.b)) + '</b></div>'
      + '<div class="rep-fila"><small>Fotos</small><div class="rep-dos">' + [p.a, p.b].map(x => '<div class="rep-fotos" data-rep="' + app._esc(x.id) + '" data-num="' + app._esc(num(x)) + '"><span>Cargando…</span></div>').join('') + '</div></div>'
      + c.filas.map(f => '<div class="rep-fila' + (f.igual ? ' igual' : '') + '"><small>' + app._esc(f.n) + (f.igual ? ': igual' : '') + '</small>'
        + (f.igual ? '<span>' + e(f.a) + '</span>' : '<div class="rep-dos"><span>' + e(f.a) + '</span><span>' + e(f.b) + '</span></div>') + '</div>').join('')
      + '<div class="rep-dos rep-acc">' + botones(p.a) + botones(p.b) + '</div>'
      + '<button type="button" class="rep-no" data-a="' + app._esc(p.a.id) + '" data-b="' + app._esc(p.b.id) + '" onclick="app._descartarRepetido(this.dataset.a, this.dataset.b)">No son el mismo incidente</button></section>';
  },

  // En la lista normal: con cuál coincide y en qué, y un toque para compararlos.
  _htmlRepetido(r, parecidos) {
    return '<div class="parecido rep-admin">' + parecidos.map(x => { const c = this._compararReportes(r, x);
      return '<div class="rep-par"><b>Posible repetido de ' + app._esc(x.consecutivo || '(sin consecutivo)') + '</b><small>Coinciden en: ' + app._esc(c.coinciden.join(', ') || 'la hora') + '. ' + app._esc(c.lapso) + '</small>'
        + '<button type="button" data-par="' + app._esc(this._claveRepetido(r.id, x.id)) + '" onclick="app._verRepetidos(this.dataset.par)">Comparar los dos</button></div>'; }).join('') + '</div>';
  },

  _pintarAvisoRepetidos(n, parejas, quiza = 0) {
    const caja = document.getElementById('avisoRepetidos');
    if (!caja) return;
    if (this._soloRepetidos === 'quiza' ? !quiza : !n) this._soloRepetidos = false;
    const modo = this._soloRepetidos, k = x => x + (x === 1 ? ' pareja' : ' parejas');
    const boton = (texto, m) => '<button type="button" onclick="app._verRepetidos(\'\', \'' + m + '\')">' + texto + '</button>';
    caja.hidden = !n && !quiza;
    caja.className = 'aviso-repetidos' + (n ? '' : ' suave');
    caja.innerHTML = caja.hidden ? '' : modo === 'quiza'
      ? '<p>' + k(quiza) + ' por revisar, menos seguras</p><small>Son del mismo tipo y coinciden en la hora o en los bomberos, pero nada más lo confirma. Pueden ser emergencias distintas: compare antes de eliminar.</small>' + boton('Ver todos los reportes', '')
      : (n ? '<p>' + n + ' reportes pueden estar repetidos, en ' + k(parejas) + '.</p>' : '<p>No hay reportes claramente repetidos.</p>')
        + (modo ? '<small>Compare las fotos y el relato. Conserve el más completo: lo eliminado no se recupera.</small>' + boton('Ver todos los reportes', '') : '')
        + (n && !modo ? boton('Comparar las parejas', 'claras') : '')
        + (quiza && !modo ? '<small class="quiza">Hay ' + k(quiza) + ' menos seguras: mismo tipo, y coincide la hora o los bomberos.</small>' + boton('Revisar las menos seguras', 'quiza') : '');
  },

  _verRepetidos(par, modo) {
    this._soloRepetidos = par ? 'claras' : modo !== undefined ? modo || false : (this._soloRepetidos ? false : 'claras');
    const f = document.getElementById('filtroAdmin');
    if (f) f.value = '';
    this.renderizarListaAdmin();
    const lista = document.getElementById('listaReportesAdmin');
    lista.scrollTop = 0;
    const el = par && [...lista.querySelectorAll('.rep-pareja')].find(x => x.dataset.par === par);
    if (el) el.scrollIntoView({ block: 'start' });
  },

  /* Fotos de las parejas a la vista: de a 12 reportes por viaje, en orden, y se recuerdan hasta recargar la lista. */
  _fotosRep: {},
  async _cargarFotosParejas() {
    this._pintarFotosParejas();
    if (this._fotosRepOcupado) return;
    this._fotosRepOcupado = true;
    try {
      for (;;) {
        const faltan = [...new Set([...document.querySelectorAll('#listaReportesAdminWrap .rep-fotos')].map(x => x.dataset.rep))].filter(id => this._fotosRep[id] === undefined).slice(0, 12);
        if (!faltan.length) break;
        let d = null;
        try {
          const resp = await fetch(URL_BACKEND, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({ accion: 'fotosDeReportes', adminEmail: this.usuario.email, adminPassword: this._adminPwdSession || '', pase: this._pase || '', ids: faltan }) });
          d = await resp.json();
        } catch (e) {}
        faltan.forEach(id => { this._fotosRep[id] = d && d.ok && d.fotos ? (Array.isArray(d.fotos[id]) ? d.fotos[id] : []) : null; });
        this._pintarFotosParejas();
      }
    } finally { this._fotosRepOcupado = false; }
  },

  _pintarFotosParejas() {
    document.querySelectorAll('#listaReportesAdminWrap .rep-fotos').forEach(c => {
      const l = this._fotosRep[c.dataset.rep];
      if (l === undefined || c.dataset.listo === '1') return;
      c.dataset.listo = '1';
      c.innerHTML = l === null ? '<span>No se pudieron cargar.</span><button type="button" onclick="app._reintentarFotos()">Reintentar</button>'
        : !l.length ? '<span>Sin fotos</span>'
        : l.map((u, i) => '<button type="button" class="rep-foto" data-url="' + app._esc(u) + '" aria-label="Ampliar foto ' + (i + 1) + ' de ' + app._esc(c.dataset.num) + '" onclick="app._verFotoRep(this)"><img loading="lazy" alt="" src="' + app._esc(this._imgDrive(u).replace('sz=w1600', 'sz=w400')) + '" onerror="this.parentElement.classList.add(\'sin\')"></button>').join('');
    });
  },

  _reintentarFotos() {
    Object.keys(this._fotosRep).forEach(id => { if (this._fotosRep[id] === null) delete this._fotosRep[id]; });
    document.querySelectorAll('#listaReportesAdminWrap .rep-fotos').forEach(c => { if (this._fotosRep[c.dataset.rep] === undefined) { c.dataset.listo = ''; c.innerHTML = '<span>Cargando…</span>'; } });
    this._cargarFotosParejas();
  },

  _verFotoRep(btn) {
    this._cerrarFotoRep();
    const m = document.createElement('div');
    m.className = 'cbvi-modal-js visor-foto';
    m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', btn.getAttribute('aria-label'));
    m.innerHTML = '<p>' + app._esc(btn.closest('.rep-fotos').dataset.num) + '</p><img alt="Foto del reporte" src="' + app._esc(this._imgDrive(btn.dataset.url)) + '"><button type="button" onclick="app._cerrarFotoRep()">Cerrar</button>';
    m.onclick = e => { if (e.target === m) this._cerrarFotoRep(); };
    document.body.appendChild(m);
    this._visorFoto = { m, volver: btn };
    m.querySelector('button').focus();
  },
  _cerrarFotoRep() {
    if (!this._visorFoto) return;
    this._visorFoto.m.remove();
    try { this._visorFoto.volver.focus({ preventScroll: true }); } catch (e) {}
    this._visorFoto = null;
  },

  async _descartarRepetido(a, b) {
    const ok = await this.confirmar('No son el mismo incidente', 'Se quita la marca entre estos dos reportes en este teléfono. Los reportes no cambian.');
    if (!ok) return;
    try { localStorage.setItem('no_repetidos', JSON.stringify(this._noRepetidos().concat(this._claveRepetido(a, b)).slice(-500))); }
    catch (e) { this.toast('Este teléfono no pudo guardar el cambio', 'error'); return; }
    this.filtrarAdmin();
  },

  // ==================== COPIA DE SEGURIDAD (Panel → Estación) ====================
  async cargarEstadoRespaldo() {
    const el = document.getElementById('respaldoEstado');
    if (!el) return;
    el.innerHTML = '<p>Consultando…</p>';
    let d;
    try { d = await this._pedir({ accion: 'estadoRespaldo', adminEmail: this.usuario.email, adminPassword: this._adminPwdSession || '', pase: this._pase || '' }, 40000); }
    catch (e) { el.innerHTML = '<p>No se pudo consultar. Revise el internet, cierre esta caja y ábrala otra vez.</p>'; return; }
    el.innerHTML = d.ok ? this._htmlRespaldo(d, Date.now())
      : '<p class="mal">' + this._esc(/no reconocida/i.test(d.error || '') ? 'El servidor todavía no tiene esta función: falta publicar la versión nueva de Apps Script.' : d.error || 'Error desconocido') + '</p>';
  },

  /* Pura. d = respuesta de estadoRespaldo. */
  _htmlRespaldo(d, ahora) {
    const horas = d.bien ? (ahora - d.bien) / 3600000 : Infinity, recien = !!d.programada && ahora - d.programada < 36 * 3600000, p = (t, mal) => '<p' + (mal ? ' class="mal"' : '') + '>' + this._esc(t) + '</p>';
    const cuando = d.bien ? new Date(d.bien).toLocaleString('es-CO', { timeZone: 'America/Bogota', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }) : '';
    return p(!d.bien ? 'Todavía no hay ninguna copia.' : 'Última copia: ' + cuando + (horas > 48 ? '. Tiene más de 2 días.' : '.'), horas > 48)
      + (d.hojas ? p('Se comprobó contra la base: ' + d.hojas + ' hojas y ' + d.filas + ' filas.') : '')
      + p(d.automatica ? 'La copia automática de cada día está activa.' : recien ? 'La copia automática ya quedó programada. La primera se hace esta madrugada.'
        : d.programada ? 'La copia automática se programó, pero no se ha hecho en los últimos 2 días. Avísele al administrador técnico.'
        : 'La copia automática de cada día no se ve activa. Pídale al administrador técnico que la active.', !d.automatica && !recien)
      + (d.error ? p('El último intento falló: ' + d.error, true) : '');
  },

  async respaldarAhora(btn) {
    await this._conBloqueo(btn, 'Haciendo la copia…', async () => {
      if (!(await this._obtenerPwdAdmin('🔐 Contraseña de administrador'))) return;
      await this._ventanaEnvio({ titulo: 'Haciendo la copia…', nota: 'Puede tardar un minuto.', tarea: async () => {
        const d = await this._pedir({ accion: 'respaldarAhora', adminEmail: this.usuario.email, adminPassword: this._adminPwdSession || '', pase: this._pase || '' }, 200000);
        return d.ok ? { ok: true, titulo: 'Copia lista', texto: ['Se comprobó contra la base: ' + d.hojas + ' hojas y ' + d.filas + ' filas.'] } : { ok: false, titulo: 'No se hizo la copia', texto: [d.error] };
      } });
      await this.cargarEstadoRespaldo();
    });
  },


  // ─── Avisos: lo que le falta a un reporte para quedar bien diligenciado ──────────
  // Se calculan en el teléfono (no usan backend). Se muestran arriba al tocar "Ver".
  _avisosDe(r) {
    if (!r) return [];
    const todos = this._reportesAdmin || [], repetidos = this._marcarRepetidos(todos);
    const x = { repetidos, cruces: this._crucesReportes(todos, repetidos), base: new Set(this._rosterVigente().map(n => this._normFuerte(n))), ahora: this._msDe(new Date().toISOString()) };
    return this._avisosRevision(r, x);
  },

  _estadoRevision(r) { return r.revision && r.revision.estado && !r.revision.cambio ? r.revision.estado : ''; },

  _msDe(f) { const t = String(this._isoADatetimeLocal(f) || '').slice(0, 16); return t ? Date.parse(t + ':00Z') : NaN; },

  /* Mismo bombero en dos emergencias a la vez: { id: ['ANA PEÑA estaba en RE-… a esa hora'] } */
  _crucesReportes(reportes, repetidos) {
    const por = {}, o = {};
    reportes.forEach(r => { const a = this._msDe(r.fechaSalida || r.fechaLlamada), b = this._msDe(r.fechaCierre); if (b > a && b - a < 864e5) (r.bonif || []).forEach(n => { const k = this._normFuerte(n); (por[k] = por[k] || []).push({ r, a, b, n }); }); });
    Object.values(por).forEach(l => { l.sort((x, y) => x.a - y.a); for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length && l[j].a < l[i].b; j++) {
      const x = l[i], y = l[j]; if (x.r === y.r || (repetidos.get(x.r) || []).includes(y.r)) continue;
      [[x, y], [y, x]].forEach(([p, q]) => { (o[p.r.id] = o[p.r.id] || []).push(p.n + ' también aparece en ' + (q.r.consecutivo || 'otro reporte') + ' a esa hora'); });
    } });
    return o;
  },

  /* Lo que el comandante tendría que mirar. Sin avisos = listo para validar. No decide nada por sí sola. */
  _avisosRevision(r, x) {
    const a = [], ms = f => this._msDe(f), ll = ms(r.fechaLlamada), sal = ms(r.fechaSalida), lle = ms(r.fechaLlegada), cie = ms(r.fechaCierre), hay = v => String(v || '').trim();
    (x.repetidos.get(r) || []).forEach(o => a.push('Puede estar repetido con ' + (o.consecutivo || 'otro reporte') + ': ' + this._sonParecidos(this._datosParecido(r), this._datosParecido(o))));
    if (!(r.bonif || []).length) a.push('No dice qué bomberos fueron');
    const raros = !x.base.size ? [] : (r.bonif || []).filter(n => !x.base.has(this._normFuerte(n)));
    if (raros.length) a.push(raros.join(', ') + (raros.length === 1 ? ' no está' : ' no están') + ' en la base de personal');
    (x.cruces[r.id] || []).forEach(t => a.push(t));
    if (hay(r.narrativa).length + hay(r.acciones).length < 25) a.push(hay(r.narrativa) || hay(r.acciones) ? 'El relato es muy corto' : 'No tiene relato ni acciones');
    if (!hay(r.direccion) && !hay(r.barrio)) a.push('No dice el lugar');
    if (!(r.clasificacion || []).length) a.push('No dice qué tipo de incidente fue');
    const sin = [[ll, 'llamada'], [lle, 'llegada'], [cie, 'cierre']].filter(h => isNaN(h[0])).map(h => h[1]);
    if (sin.length) a.push('Falta la hora de ' + sin.join(' y '));
    const orden = [ll, sal, lle, cie].filter(t => !isNaN(t));
    if (orden.some((t, i) => i && t < orden[i - 1])) a.push('Las horas están en desorden');
    else if (cie - ll > 864e5) a.push('Entre la llamada y el cierre pasa más de un día');
    if (ll > x.ahora + 36e5) a.push('La fecha es futura');
    const cre = ms(r.fechaCreacion); if (cre - ll > 3 * 864e5) a.push('Se llenó ' + Math.floor((cre - ll) / 864e5) + ' días después');
    if (!r.numFotos) a.push('No tiene fotos');
    return a;
  },

  _revCuando(r) { const f = String(this._isoADatetimeLocal(r.fechaLlamada) || ''); return f ? this._fechaCorta(f) + ', ' + this._hora24(f.slice(11, 16)) : 'Sin fecha'; },
  renderizarListaAdmin(filtro = '') {
    const cont = document.getElementById('listaReportesAdmin');
    if (!cont || !this._reportesAdmin) return;
    const f = this._normFuerte(filtro), ver = this._adminVer || 40;
    const pares = this._marcarRepetidos(this._reportesAdmin);
    const reportes = this._reportesAdmin
      .filter(r => !f || this._normFuerte([r.consecutivo, r.operador, r.operadorEmail, r.direccion, r.barrio, (r.clasificacion || []).join(' '), (r.bonif || r.participantes || []).join(' '), this._revCuando(r), String(r.fechaLlamada).slice(0, 10)].join(' ')).includes(f))
      .sort((a, b) => (b.consecutivo || '').localeCompare(a.consecutivo || ''));
    const enParejas = m => this._parejasRepetidas([...m.keys()].sort((a, b) => (b.consecutivo || '').localeCompare(a.consecutivo || '')), m);
    const parejas = enParejas(pares), quiza = enParejas(this._marcarRepetidos(this._reportesAdmin, '_quizaRepetidos'));
    this._pintarAvisoRepetidos(pares.size, parejas.length, quiza.length);
    if (this._soloRepetidos) {
      const van = (this._soloRepetidos === 'quiza' ? quiza : parejas).filter(p => reportes.includes(p.a) || reportes.includes(p.b));
      cont.innerHTML = van.map((p, i) => this._htmlPareja(p, i, van.length)).join('') || '<p>Ninguna pareja coincide con la búsqueda.</p>';
      this._cargarFotosParejas();
      return;
    }

    if (reportes.length === 0) {
      cont.innerHTML = '<div class="empty-state" style="padding:20px;text-align:center;color:#666;"><svg class="empty-art" viewBox="0 0 128 96" aria-hidden="true" focusable="false"><use href="#empty-report" xlink:href="#empty-report" xmlns:xlink="http://www.w3.org/1999/xlink"></use></svg>No hay reportes</div>';
      return;
    }

    cont.innerHTML = reportes.slice(0, ver).map(r => `
      <div class="reporte-card" style="margin-bottom:10px;padding:12px;border-left:4px solid var(--rojo);background:#fff;border-radius:6px;">
        <div style="font-weight:bold;color:var(--rojo);font-size:15px;">${app._esc(r.consecutivo || '(sin consecutivo)')}</div>
        <div style="font-size:13px;color:#333;margin-top:2px;">${app._esc(r.direccion || 'Sin dirección')}</div>
        <div style="font-size:13px;color:#4a5560;margin-top:4px;line-height:1.4;">${app._esc(this._revCuando(r))}<br>${app._esc((r.clasificacion || []).join(', ') || 'Sin clasificar')}<br>${app._esc((r.bonif || r.participantes || []).join(', ') || 'Sin bomberos')}<br>Lo llenó: ${app._esc(r.operador || '')} ${app._esc(r.operadorEmail || '')}</div>
        ${this._estadoRevision(r) ? '<i class="rev-estado' + (r.revision.estado === 'VALIDO' ? '">Válido' : ' no">No válido: ' + app._esc(r.revision.motivo)) + '</i>' : ''}
        ${pares.has(r) ? this._htmlRepetido(r, pares.get(r)) : ''}
        <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;">
          <button data-id="${app._esc(r.id)}" onclick="app.verReporteAdmin(this.dataset.id)"
                  style="flex:1;min-width:80px;padding:8px 6px;background:#065f46;color:#fff;border:none;border-radius:4px;font-weight:600;cursor:pointer;font-size:12px;">
            👁️ Ver
          </button>
          <button data-id="${app._esc(r.id)}" onclick="app.editarReporteAdmin(this.dataset.id)"
                  style="flex:1;min-width:80px;padding:8px 6px;background:var(--rojo);color:#fff;border:none;border-radius:4px;font-weight:600;cursor:pointer;font-size:12px;">
            ✏️ Editar
          </button>
          <button data-id="${app._esc(r.id)}" onclick="app.imprimirReporteAdmin(this.dataset.id)"
                  style="flex:1;min-width:80px;padding:8px 6px;background:#1e40af;color:#fff;border:none;border-radius:4px;font-weight:600;cursor:pointer;font-size:12px;">
            🖨️ Imprimir
          </button>
          <button data-id="${app._esc(r.id)}" data-consec="${app._esc(r.consecutivo || '')}" onclick="app.eliminarReporteAdmin(this.dataset.id, this.dataset.consec)"
                  style="flex:1;min-width:80px;padding:8px 6px;background:#991b1b;color:#fff;border:none;border-radius:4px;font-weight:600;cursor:pointer;font-size:12px;">
            🗑️ Eliminar
          </button>
        </div>
      </div>
    `).join('') + (reportes.length > ver ? '<button type="button" class="btn-linea" onclick="app._adminVer+=40;app.renderizarListaAdmin(document.getElementById(\'filtroAdmin\').value)">Ver anteriores (' + (reportes.length - ver) + ')</button>' : '');
  },

  async eliminarReporteAdmin(id, consecutivo) {
    if (!this.esAdmin()) {
      this.toast('Solo el administrador', 'error');
      return;
    }
    const ok = await this.confirmar(
      '⚠️ Eliminar reporte',
      `Consecutivo: ${consecutivo || '(sin consecutivo)'}. Se borrará la fila del Google Sheets y la subcarpeta de fotos/firmas en Drive. Esta acción NO se puede deshacer. ¿Continuar?`
    );
    if (!ok) return;

    const cont = document.getElementById('listaReportesAdmin');
    const cardOriginal = cont ? cont.innerHTML : '';
    if (cont) cont.innerHTML = '<div style="padding:20px;text-align:center;color:#666;">Eliminando reporte del servidor...</div>';

    try {
      const resp = await fetch(URL_BACKEND, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          accion: 'eliminarReporte',
          adminEmail: this.usuario.email,
          adminPassword: this._adminPwdSession || '',
          idReporte: id
        })
      });
      const text = await resp.text();
      let data;
      try { data = JSON.parse(text); }
      catch (e) {
        if (cont) cont.innerHTML = cardOriginal;
        this.toast('Respuesta del servidor no válida. Verifica que el backend esté actualizado.', 'error');
        return;
      }
      if (!data.ok) {
        if (cont) cont.innerHTML = cardOriginal;
        this.toast('Error: ' + (data.error || 'desconocido'), 'error');
        return;
      }
      // También borrar localmente si está en este dispositivo
      try { await DB.eliminarReporte(id); } catch (e) { /* ignore */ }
      this._reportesAdmin = (this._reportesAdmin || []).filter(r => r.id !== id);
      this.renderizarListaAdmin(document.getElementById('filtroAdmin')?.value || '');
      await this.actualizarHome();
      this.toast(`Reporte ${consecutivo || ''} eliminado`, 'exito');
    } catch (e) {
      if (cont) cont.innerHTML = cardOriginal;
      this.toast('Error de red al eliminar: ' + e.message, 'error');
    }
  },

  filtrarAdmin() {
    const f = document.getElementById('filtroAdmin'); this._adminVer = 40;
    this.renderizarListaAdmin(f ? f.value : '');
  },

  // ========== VER DETALLE DE UN REPORTE (admin) ==========
  // Descarga el reporte completo del servidor (con fotos+firmas) y lo muestra
  // en read-only dentro del panel admin, sin tocar la BD local del bombero.
  async verReporteAdmin(idReporte) {
    const rBase = (this._reportesAdmin || []).find(x => x.id === idReporte);
    if (!rBase) { this.toast('Reporte no encontrado', 'error'); return; }

    // Mostrar el panel de visualización
    this._vistaPanel('reportes');
    document.getElementById('listaReportesAdminWrap').style.display = 'none';
    document.getElementById('panelAdminViendo').style.display = 'block';
    this._animarEntrada(document.getElementById('panelAdminViendo'));   // v6.11
    const cont = document.getElementById('panelAdminViendoContenido');
    cont.innerHTML = app._cargador('Cargando el reporte completo…');

    // Descargar reporte completo. v5.94: si la descarga falla (auth intermitente
    // o red caída en Inírida) NO mostramos el stub pobre del mapa como si fuera
    // el reporte real — eso era el "reporte vacío" que confundía. Mostramos un
    // aviso claro con botón de reintento, sin dejar el detalle a medias.
    const rCompleto = await this._descargarReporteCompletoAdmin(idReporte);
    if (!rCompleto) {
      const _cid = String(idReporte).replace(/"/g, '&quot;');
      cont.innerHTML = '<div style="padding:24px;text-align:center;color:#c00;">'
        + '<div style="font-size:40px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/></svg></div>'
        + '<div style="margin-top:8px;font-weight:700;">No se pudo cargar el reporte completo</div>'
        + '<div style="font-size:13px;color:#666;margin-top:6px;">Puede ser la conexión o que la sesión de administrador expiró. Intenta de nuevo.</div>'
        + '<button data-id="' + _cid + '" onclick="app.verReporteAdmin(this.dataset.id)" style="margin-top:14px;padding:10px 18px;background:#d81f27;color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M20 7v5h-5M4 17v-5h5M6 8a7 7 0 0 1 12-2l2 2M18 16a7 7 0 0 1-12 2l-2-2"/></svg> Reintentar</button>'
        + '</div>';
      this._reporteAdminViendo = null;
      return;
    }
    const r = rCompleto;
    this._reporteAdminViendo = r;

    // Conectar el botón "Imprimir" del panel a este reporte
    const btnImpr = document.getElementById('btnImprimirDesdeVista');
    if (btnImpr) {
      btnImpr.onclick = () => this._imprimirReporteEnVentanaNueva(r);
    }

    // Renderizar contenido
    const avisos = this._avisosDe(rBase);
    cont.innerHTML = this._renderDetalleReporteAdmin(r, avisos);

    // Cargar chips de bomberos para bonificaciones (asíncrono, no bloquea render)
    this._cargarBomberosBonifAdmin(r.id);
  },

  cerrarVistaAdmin() {
    document.getElementById('panelAdminViendo').style.display = 'none';
    document.getElementById('listaReportesAdminWrap').style.display = 'block';
    this._animarEntrada(document.getElementById('listaReportesAdminWrap'));   // v6.11
    this._reporteAdminViendo = null;
  },

  // Renderiza el HTML de detalle de un reporte (read-only) — incluye todas
  // las secciones del formulario más fotos clickeables (se abren a tamaño real).
  _renderDetalleReporteAdmin(r, avisos) {
    const fmt = (v) => (v === null || v === undefined || v === '') ? '<span style="color:#999;">—</span>' : app._esc(v);
    const fecha = (v) => {
      if (!v) return '—';
      return this._fechaHora24(v) || app._esc(String(v));
    };
    const lista = (arr) => (arr && arr.length) ? arr.map(x => app._esc(x)).join(', ') : '—';

    const fotos = (r.fotos || []);
    const fotosHTML = fotos.length === 0
      ? '<div style="color:#999;font-style:italic;padding:8px;">Sin fotografías</div>'
      : `<div class="rep-fotos" data-num="${app._esc(r.consecutivo || '')}">${
          fotos.map((u, i) => `<button type="button" class="rep-foto" data-url="${app._esc(u)}" aria-label="Ampliar foto ${i + 1} de ${app._esc(r.consecutivo || 'reporte')}" onclick="app._verFotoRep(this)"><img loading="lazy" alt="" src="${app._esc(this._imgDrive(u).replace('sz=w1600', 'sz=w400'))}" onerror="this.parentElement.classList.add('sin')"></button>`).join('')
        }</div>`;

    const avisosHTML = (avisos && avisos.length)
      ? `<div class="aviso-ambar" style="margin-bottom:12px;"><p style="margin:0 0 6px;font-weight:700;">Para que el reporte quede bien diligenciado, revise:</p><ul style="margin:0;padding-left:20px;">${avisos.map(t => `<li>${app._esc(t)}</li>`).join('')}</ul></div>`
      : `<div style="margin-bottom:12px;padding:10px 12px;border-radius:8px;background:#dcfce7;color:#14532d;font-weight:700;">El reporte está bien diligenciado. No le falta nada.</div>`;

    // v6.91: Vehículos y personal — el formulario ya captura quién fue en cada vehículo
    // (⭐ a cargo) y quién llegó por su cuenta; aquí solo se PINTA en modo lectura.
    // obtenerReporteCompleto devuelve recursos = [{recurso, responsable, personal[]}].
    const _recursos   = Array.isArray(r.recursos) ? r.recursos : [];
    const _recVehic   = _recursos.filter(x => x && x.recurso && x.recurso !== 'Personal');
    const _recCuenta  = _recursos.filter(x => x && x.recurso === 'Personal');
    const _porSuCuenta = _recCuenta
      .reduce((acc, x) => acc.concat(x.responsable ? [x.responsable] : [], Array.isArray(x.personal) ? x.personal : []), [])
      .filter(n => String(n || '').trim());
    const recursosHTML = (() => {
      if (!_recVehic.length && !_porSuCuenta.length) {
        return '<div style="color:#999;font-style:italic;padding:4px;">No se registraron vehículos ni personal.</div>';
      }
      const vehicHTML = _recVehic.map(x => {
        const aCargo = String(x.responsable || '').trim()
          ? `<div style="margin-top:3px;"><strong>A cargo:</strong> ⭐ ${app._esc(x.responsable)}</div>` : '';
        const tripul = (Array.isArray(x.personal) ? x.personal : []).filter(n => String(n || '').trim());
        const tripulHTML = tripul.length
          ? `<div style="margin-top:3px;"><strong>Tripulación:</strong> ${app._esc(tripul.join(', '))}</div>`
          : (aCargo ? '' : '<div style="margin-top:3px;color:#999;font-style:italic;">Sin personal anotado</div>');
        return `<div style="border:1px solid #e5e5e5;border-radius:6px;padding:8px;margin-bottom:6px;background:#fafafa;">
          <div style="font-weight:700;color:#222;">🚒 ${app._esc(x.recurso)}</div>
          ${aCargo}${tripulHTML}
        </div>`;
      }).join('');
      const cuentaHTML = _porSuCuenta.length
        ? `<div style="border:1px dashed #cbd5e1;border-radius:6px;padding:8px;background:#f8fafc;">
             <div style="font-weight:700;color:#222;">🚶 Llegaron por su cuenta</div>
             <div style="margin-top:3px;">${app._esc(_porSuCuenta.join(', '))}</div>
           </div>` : '';
      return vehicHTML + cuentaHTML;
    })();

    const firmas = r.firmas || {};
    // Si el servidor devolvió URLs de Drive (firmaAfectadoURL / firmaComandanteURL), las usamos
    // cuando no hay base64 local (caso normal en admin: ve el reporte de otro bombero).
    const _srcFirmaAf  = firmas.afectado  || r.firmaAfectadoURL  || '';
    const _srcFirmaCmd = firmas.comandante || r.firmaComandanteURL || '';
    const renderFirma = (url, etiqueta) => {
      if (!url) return `<div style="color:#999;font-style:italic;">${etiqueta}: —</div>`;
      // v5.49: URL de Drive → convertir a imagen directa (thumbnail) y embeber.
      // Si falla, deja enlace de respaldo a Drive.
      const src = this._imgDrive(url);
      const esDrive = url.startsWith('http') && !url.startsWith('data:');
      return `<div style="border:1px solid #ccc;border-radius:6px;padding:6px;background:#fafafa;">
        <div style="font-size:11px;color:#666;margin-bottom:4px;">${etiqueta}</div>
        <a href="${app._esc(url)}" target="_blank">
          <img src="${app._esc(src)}" alt="${app._esc(etiqueta)}"
               style="max-width:100%;max-height:80px;background:white;border:1px solid #eee;"
               onerror="this.style.display='none';this.parentNode.innerHTML='${esDrive ? '✍️ Ver firma en Drive' : '—'}';">
        </a>
      </div>`;
    };

    const card = (titulo, contenidoHTML) => `
      <div style="background:#fff;border:1px solid #e5e5e5;border-radius:8px;padding:12px;margin-bottom:10px;">
        <h4 style="color:var(--rojo);margin:0 0 8px 0;font-size:14px;">${titulo}</h4>
        <div style="font-size:13px;color:#222;line-height:1.5;">${contenidoHTML}</div>
      </div>
    `;

    const fila = (label, valor) => `<div><strong>${label}:</strong> ${fmt(valor)}</div>`;

    return `
      <h3 style="color:var(--rojo);margin:0 0 12px 0;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M6 3h8l4 4v14H6zM14 3v5h5M9 13h6M9 17h6"/></svg> ${app._esc(r.consecutivo || '(sin consecutivo)')}</h3>
      <div style="font-size:12px;color:#666;margin-bottom:12px;">
        ID: <code>${app._esc(r.id)}</code> · Estación: ${fmt(r.estacion)}
      </div>

      ${avisosHTML}

      ${card('🕐 Fechas y reportante', `
        ${fila('Creación', fecha(r.fechaCreacion))}
        ${fila('Llamada', fecha(r.fechaLlamada))}
        ${fila('Salida de la estación', fecha(r.fechaSalida))}
        ${fila('Llegada', fecha(r.fechaLlegada))}
        ${fila('Cierre', fecha(r.fechaCierre))}
        ${fila('Reporta nombre', r.reportaNombre)}
        ${fila('Reporta tel', r.reportaTel)}
        ${fila('Relación', r.reportaRelacion)}
        ${r.turno ? fila('Turno', r.turno) : ''}
      `)}

      ${card('🚨 Clasificación', `
        ${fila('Tipos', lista(r.clasificacion))}
        ${fila('Otra clasificación', r.clasificacionOtra)}
      `)}

      ${card('📍 Ubicación', `
        ${fila('Dirección', r.direccion)}
        ${fila('Barrio', r.barrio)}
        ${fila('Localidad', r.localidad)}
        ${fila('Municipio', r.municipio)}
        ${fila('Referencia', r.referencia)}
      `)}

      ${card('📝 Descripción del evento', `
        <div><strong>Narrativa:</strong><br>${fmt(r.narrativa)}</div>
        <div style="margin-top:6px;"><strong>Condiciones al llegar:</strong><br>${fmt(r.condiciones)}</div>
      `)}

      ${card('🩺 Diagnóstico', `
        ${fila('Muertos', r.muertos)}
        ${fila('Heridos', r.heridos)}
        ${fila('Desaparecidos', r.desaparecidos)}
        ${fila('Personas afectadas', r.personasAfectadas)}
        ${fila('Familias afectadas', r.familiasAfectadas)}
        ${fila('Viviendas destruidas', r.viviendasDestruidas)}
        ${fila('Viviendas averiadas', r.viviendasAveriadas)}
        ${fila('Hectáreas', r.hectareas)}
        ${fila('Vías afectadas', r.viasAfectadas)}
        ${fila('Puentes', r.puentesAfectados)}
        ${fila('Pérdida estimada $', r.perdidaEstimada)}
        ${fila('Zona origen', r.zonaOrigen)}
        ${fila('Áreas afectadas', r.areasAfectadas)}
      `)}

      ${card('👤 Afectado', `
        ${fila('Nombre', r.afectadoNombre)}
        ${fila('CC', r.afectadoCC)}
        ${fila('Celular', r.afectadoCel)}
      `)}

      ${card('🛠️ Acciones y causas', `
        <div><strong>Acciones realizadas:</strong><br>${fmt(r.acciones)}</div>
        <div style="margin-top:6px;">${fila('Causas', lista(r.causas))}</div>
        ${fila('Causa probable', r.causaProbable)}
        <div><strong>Evidencias:</strong><br>${fmt(r.evidencias)}</div>
        ${fila('Causa confirmada', r.causaConfirmada)}
      `)}

      ${card('💬 Observaciones', `
        <div><strong>Observaciones:</strong><br>${fmt(r.observaciones)}</div>
        <div style="margin-top:6px;"><strong>Recomendaciones:</strong><br>${fmt(r.recomendaciones)}</div>
      `)}

      ${card(this._firmaLlena(r) ? '✍️ Quien llenó el reporte' : '👨‍🚒 Comandante', `
        ${fila('Nombre', r.comandanteNombre)}
        ${fila('Grado', r.comandanteGrado)}
        ${fila('CC', r.comandanteCC)}
        ${fila('Estación', r.comandanteEstacion)}
        ${r.comandanteIncidente ? fila('Comandante de incidente', r.comandanteIncidente) : ''}
      `)}

      ${card('📱 Operador que reportó', `
        ${fila('Nombre', r.operador)}
        ${fila('Email', r.operadorEmail)}
        ${fila('Grado', r.operadorGrado)}
        ${fila('CC', r.operadorCC)}
        ${fila('Tel', r.operadorTel)}
      `)}

      ${card(`📷 Fotografías (${fotos.length})`, fotosHTML)}

      ${card('✍️ Firmas', `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          ${renderFirma(_srcFirmaAf, 'Firma del afectado')}
          ${renderFirma(_srcFirmaCmd, this._firmaLlena(r) ? 'Firma de quien llenó el reporte' : 'Firma del comandante')}
        </div>
      `)}

      ${card('🚒 Vehículos y personal', recursosHTML)}

      ${card('💰 Bonificaciones — bomberos que participaron', `
        <div style="font-size:12px;color:#555;background:#f0f7ff;padding:8px;border-radius:4px;margin-bottom:10px;border:1px solid #b0cfe0;">
          Lista de bomberos registrados en la hoja <em>Bonificaciones</em>
          para este reporte. Para agregar o quitar bomberos usa <strong>✏️ Editar</strong>.
        </div>
        <div id="adminBonifChips_${r.id}" style="min-height:36px;display:flex;flex-wrap:wrap;gap:6px;padding:8px;background:#f8f8f8;border:1px solid #e5e5e5;border-radius:6px;">
          <span style="color:#888;font-style:italic;font-size:12px;">Cargando...</span>
        </div>
      `)}
    `;
  },

  // Carga la lista de bomberos registrados en Bonificaciones para un reporte
  // y la pinta como chips dentro del contenedor adminBonifChips_<id>.
  async _cargarBomberosBonifAdmin(idReporte) {
    const cont = document.getElementById('adminBonifChips_' + idReporte);
    if (!cont) return;
    try {
      const resp = await fetch(URL_BACKEND, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          accion: 'listarBomberosBonificacion',
          adminEmail: this.usuario.email,
          adminPassword: this._adminPwdSession || '',
          pase: this._pase || '',            // v5.94: identidad firmada (ver obtenerReporteCompleto)
          idReporte: idReporte
        })
      });
      const text = await resp.text();
      let data;
      try { data = JSON.parse(text); }
      catch (e) {
        cont.innerHTML = '<span style="color:#c00;font-size:12px;">Error de respuesta del servidor</span>';
        return;
      }
      if (!data.ok) {
        { const _sp=document.createElement("span"); _sp.style.cssText="color:#c00;font-size:12px;"; _sp.textContent=data.error||"Error"; cont.innerHTML=""; cont.appendChild(_sp); }
        return;
      }
      const bomberos = data.bomberos || [];
      if (bomberos.length === 0) {
        cont.innerHTML = '<span style="color:#888;font-style:italic;font-size:12px;">Sin bomberos registrados aún.</span>';
        return;
      }
      // Si NO existe el input de agregar, estamos en modo "Ver" → chips sin botón ×
      const esVistaReadOnly = !document.getElementById('adminBonifInput_' + idReporte);
      // Render chips
      cont.innerHTML = bomberos.map(nombre => {
        // v5.95 (I5+I10): _esc completo (antes solo comillas) y datos por data-*, no en el string del onclick.
        const btnQuitar = esVistaReadOnly ? '' : `
            <button data-id="${app._esc(idReporte)}" data-nombre="${app._esc(nombre)}"
                    onclick="app.quitarBomberoBonifAdmin(this, this.dataset.id, this.dataset.nombre)"
                    title="Quitar"
                    style="background:rgba(255,255,255,0.25);color:#fff;border:none;border-radius:50%;width:20px;height:20px;cursor:pointer;font-size:14px;line-height:1;padding:0;display:inline-flex;align-items:center;justify-content:center;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m6 6 12 12M18 6 6 18"/></svg></button>`;
        return `
          <span style="display:inline-flex;align-items:center;gap:6px;background:#065f46;color:#fff;padding:5px ${esVistaReadOnly ? '10px' : '8px'} 5px 10px;border-radius:14px;font-size:12px;font-weight:600;">
            ${app._esc(nombre)}${btnQuitar}
          </span>
        `;
      }).join('') +
      `<span style="width:100%;font-size:11px;color:#666;margin-top:4px;">Total: ${bomberos.length} bombero(s)</span>`;
    } catch (e) {
      { const _sp=document.createElement("span"); _sp.style.cssText="color:#c00;font-size:12px;"; _sp.textContent="Error de red: "+(e.message||""); cont.innerHTML=""; cont.appendChild(_sp); }
    }
  },

  // Agrega UN bombero a Bonificaciones del reporte
  async agregarBomberoBonifAdmin(btn, idReporte) {
    const inp = document.getElementById('adminBonifInput_' + idReporte);
    if (!inp) return;
    const nombre = (inp.value || '').trim();
    if (!nombre) { this.toast('Escribe un nombre', 'error'); return; }
    await this._conBloqueo(btn, 'Agregando...', async () => {
    try {
      const resp = await fetch(URL_BACKEND, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          accion: 'agregarBomberoBonificacion',
          adminEmail: this.usuario.email,
          adminPassword: this._adminPwdSession || '',
          idReporte: idReporte,
          nombre: nombre
        })
      });
      const text = await resp.text();
      let data;
      try { data = JSON.parse(text); }
      catch (e) {
        this.toast('Respuesta no válida del servidor', 'error');
        return;
      }
      if (!data.ok) {
        this.toast('Error: ' + (data.error || '?'), 'error');
        return;
      }
      if (data.duplicado) {
        this.toast(data.mensaje || 'Ya estaba registrado', 'info');
      } else {
        this.toast(`✅ ${data.bombero} agregado`, 'exito');
      }
      inp.value = '';
      inp.focus();
      await this._cargarBomberosBonifAdmin(idReporte);
    } catch (e) {
      this.toast('Error de red: ' + e.message, 'error');
    }
    });
  },

  // Quita UN bombero específico de Bonificaciones del reporte
  async quitarBomberoBonifAdmin(btn, idReporte, nombre) {
    const ok = await this.confirmar('Quitar bombero', `¿Quitar a "${nombre}" de las bonificaciones de este reporte?`);
    if (!ok) return;
    await this._conBloqueo(btn, 'Quitando...', async () => {
    try {
      const resp = await fetch(URL_BACKEND, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          accion: 'quitarBomberoBonificacion',
          adminEmail: this.usuario.email,
          adminPassword: this._adminPwdSession || '',
          idReporte: idReporte,
          nombre: nombre
        })
      });
      const text = await resp.text();
      let data;
      try { data = JSON.parse(text); }
      catch (e) {
        this.toast('Respuesta no válida del servidor', 'error');
        return;
      }
      if (!data.ok) {
        this.toast('Error: ' + (data.error || '?'), 'error');
        return;
      }
      this.toast(`🗑️ ${nombre} eliminado`, 'exito');
      await this._cargarBomberosBonifAdmin(idReporte);
    } catch (e) {
      this.toast('Error de red: ' + e.message, 'error');
    }
    });
  },

  async editarReporteAdmin(idReporte) {
    const rBase = (this._reportesAdmin || []).find(x => x.id === idReporte);
    if (!rBase) { this.toast('Reporte no encontrado', 'error'); return; }

    // Descargar reporte completo (con fotos+firmas) para poder editar TODO
    this.toast('Cargando reporte completo para editar...', 'info');
    const r = await this._descargarReporteCompletoAdmin(idReporte);
    // Con la copia de la lista (sin vehículos, personal ni víctimas) se guardaba el reporte incompleto encima del bueno.
    if (!r) { this.toast('No se pudo traer el reporte completo. Revise la señal e intente otra vez.', 'error'); return; }
    this._soltarEdicion();
    this._adminMedios = { fotos: (r.fotos || []).filter(Boolean), firmas: Object.assign({}, r.firmas) };

    // === MODO EDICIÓN ADMIN ===
    // Reusamos el formulario principal (las 14 secciones) en lugar de
    // un editor con solo 6 campos. Se marca una bandera para que al
    // guardar se llame al endpoint editarReporte (no a crear uno nuevo).
    this._modoEdicionAdmin = true;
    this._reporteAdminEditando = r;
    this._reporteAdminOriginalId = r.id;
    this._reporteAdminOriginalConsec = r.consecutivo;

    // Cargar el reporte completo en el formulario principal
    this.cargarEnFormulario(r);
    this.fotosTemp = [...(r.fotos || []), null, null, null, null, null, null].slice(0, 6);

    // v5.67: Forzar modo manual para que el admin siempre pueda editar
    // coordenadas desde la sección 3, y leerFormulario() las capture.
    this.modoUbicacion = 'manual';
    this.actualizarUIGPS();

    // Cambiar UI a modo edición admin
    this._aplicarUIEdicionAdmin(true, r);

    this.irA('pantallaForm');
  },

  // Aplica los cambios de UI cuando entramos / salimos del modo edición admin
  _aplicarUIEdicionAdmin(activo, r) {
    const acciones = document.querySelector('#pantallaForm .acciones-form, #pantallaForm .acciones-flotantes, #pantallaForm .botones-form');
    // Si no encontramos el contenedor por clase, buscar por botones conocidos
    const btnEnviar  = document.querySelector('#pantallaForm button[onclick*="enviarReporte"]');
    const btnBorrad  = document.querySelector('#pantallaForm button[onclick*="guardarBorrador"]');

    // Marcar consecutivo si está visible (solo lectura)
    const lblConsec = document.getElementById('f_consecutivo');
    if (lblConsec) {
      if (activo) {
        lblConsec.value = (r && r.consecutivo) || lblConsec.value;
      }
    }

    // Quitar / reponer botones que YA existían (los conservamos pero ocultos en modo admin)
    if (btnEnviar) btnEnviar.style.display = activo ? 'none' : '';
    if (btnBorrad) btnBorrad.style.display = activo ? 'none' : '';

    // Crear o quitar barra admin
    let barra = document.getElementById('barraEdicionAdmin');
    if (activo) {
      if (!barra) {
        barra = document.createElement('div');
        barra.id = 'barraEdicionAdmin';
        barra.style.cssText = 'position:sticky;bottom:0;left:0;right:0;background:var(--rojo);color:#fff;padding:10px 12px;display:flex;gap:8px;flex-wrap:wrap;z-index:50;box-shadow:0 -2px 8px rgba(0,0,0,0.25);';
        barra.innerHTML = `
          <div style="flex:1 1 100%;font-size:13px;font-weight:700;margin-bottom:4px;">
            🛡️ Editando como administrador — ${ app._esc((r && r.consecutivo) || '') }
          </div>
          <div style="flex:1 1 100%;margin-bottom:6px;font-size:11px;opacity:0.85;">
            📍 Para corregir coordenadas GPS, edítalas en la sección <strong>3 — Ubicación del Incidente</strong> arriba.
          </div>
          <button onclick="app.cancelarEdicionAdminCompleta()"
                  style="flex:1;min-width:120px;padding:10px;background:#444;color:#fff;border:none;border-radius:6px;font-weight:700;cursor:pointer;">
            ← Cancelar
          </button>
          <button onclick="app.guardarEdicionAdminCompleta(this)"
                  style="flex:2;min-width:160px;padding:10px;background:#065f46;color:#fff;border:none;border-radius:6px;font-weight:700;cursor:pointer;">
            💾 Guardar cambios admin
          </button>
        `;
        const formContenedor = document.getElementById('pantallaForm');
        if (formContenedor) formContenedor.appendChild(barra);
      } else {
        barra.style.display = 'flex';
      }
    } else if (barra) {
      barra.remove();
    }
  },

  async cancelarEdicionAdminCompleta() {
    const ok = await this.confirmar('Cancelar edición', '¿Cancelar la edición? Los cambios no guardados se perderán.');
    if (!ok) return;
    this._dejarEdicionAdmin();
    // Volver al panel admin
    this.irA('pantallaPanelAdmin');
  },

  // Lee el formulario completo y envía editarReporte al backend con TODOS los campos
  // (incluye recursos, víctimas, organizaciones para regenerar hojas auxiliares)
  async guardarEdicionAdminCompleta(btn) {
    await this._conBloqueo(btn, 'Guardando...', async () => {
    // Toast en línea 1 para confirmar que el botón llega aquí
    this.toast('⏳ Preparando datos...', 'info');
    if (!this._modoEdicionAdmin) { this.toast('❌ No está en modo edición admin', 'error'); return; }
    const idOrig = this._reporteAdminOriginalId;
    if (!idOrig) { this.toast('❌ Falta ID del reporte', 'error'); return; }
    if (!this._exigirNombres() || !this._h24Bien(document.getElementById('pantallaForm'))) return;

    let r;
    try {
      r = this.leerFormulario();
    } catch (formErr) {
      this.toast('❌ Error al leer formulario: ' + formErr.message, 'error');
      console.error('leerFormulario error:', formErr);
      return;
    }

    // v6.75: horas en desorden → confirmar antes de guardar
    try { if (!(await this._confirmarOrdenDeHoras(r))) return; } catch (eH) { /* nunca rompe el guardado */ }
    // v6.77: fuego en vegetación mal clasificado o sin área → confirmar antes de guardar
    try { if (!(await this._confirmarAvisosVegetacion(r))) return; } catch (eV2) { /* nunca rompe el guardado */ }

    // Las fotos y firmas nuevas se suben; las que se quitan aquí no se borran de la carpeta.
    const antes = this._adminMedios || { fotos: [], firmas: {} }, f = r.firmas || {};
    const fotosNuevas = (r.fotos || []).filter(x => /^data:/.test(x) && !antes.fotos.includes(x));
    const firmasNuevas = {};
    ['afectado', 'comandante'].forEach(k => { if (/^data:/.test(f[k] || '') && f[k] !== antes.firmas[k]) firmasNuevas[k] = f[k]; });
    const quitadas = antes.fotos.filter(x => !(r.fotos || []).includes(x)).length;
    if (quitadas && !(await this.confirmar('Fotos quitadas', (quitadas === 1 ? 'Quitó una foto' : 'Quitó ' + quitadas + ' fotos') + ' de la pantalla, pero en el reporte siguen guardadas: desde aquí no se borran. ¿Guardar los demás cambios?'))) return;

    // Si cambió el consecutivo, hacer cambio aparte
    const consecForm = (document.getElementById('admin_consecutivo')?.value || r.consecutivo || '').trim();

    // Construir payload de cambios (todos los campos del reporte)
    const cambios = {
      fechaLlamada: r.fechaLlamada || '',
      fechaSalida: r.fechaSalida || '',
      fechaLlegada: r.fechaLlegada || '',
      fechaCierre: r.fechaCierre || '',
      reportaNombre: r.reportaNombre || '',
      reportaTel: r.reportaTel || '',
      reportaRelacion: r.reportaRelacion || '',
      turno: r.turno || '',
      clasificacion: r.clasificacion || [],
      clasificacionOtra: r.clasificacionOtra || '',
      direccion: r.direccion || '',
      barrio: r.barrio || '',
      localidad: r.localidad || '',
      municipio: r.municipio || '',
      referencia: r.referencia || '',
      narrativa: r.narrativa || '',
      condiciones: r.condiciones || '',
      muertos: r.muertos || 0,
      heridos: r.heridos || 0,
      desaparecidos: r.desaparecidos || 0,
      personasAfectadas: r.personasAfectadas || 0,
      familiasAfectadas: r.familiasAfectadas || 0,
      viviendasDestruidas: r.viviendasDestruidas || 0,
      viviendasAveriadas: r.viviendasAveriadas || 0,
      hectareas: r.hectareas || 0,
      viasAfectadas: r.viasAfectadas || 0,
      puentesAfectados: r.puentesAfectados || 0,
      perdidaEstimada: r.perdidaEstimada || 0,
      zonaOrigen: r.zonaOrigen || '',
      areasAfectadas: r.areasAfectadas || '',
      afectadoNombre: r.afectadoNombre || '',
      afectadoCC: r.afectadoCC || '',
      afectadoCel: r.afectadoCel || '',
      acciones: r.acciones || '',
      causas: r.causas || [],
      causaProbable: r.causaProbable || '',
      evidencias: r.evidencias || '',
      causaConfirmada: r.causaConfirmada || '',
      observacionesMando: r.observacionesMando || '',
      comandanteIncidente: r.comandanteIncidente || '',
      observaciones: r.observaciones || '',
      recomendaciones: r.recomendaciones || '',
      comandanteNombre: r.comandanteNombre || '',
      comandanteGrado: r.comandanteGrado || '',
      comandanteCC: r.comandanteCC || '',
      comandanteEstacion: r.comandanteEstacion || ''
    };

    // v5.67: GPS se lee de la sección 3 del formulario (r.gps), no de un campo separado.
    // leerFormulario() ya leyó f_lat_manual / f_lng_manual porque modoUbicacion='manual'.
    if (r.gps && !isNaN(r.gps.lat) && !isNaN(r.gps.lng)) {
      cambios.gpsCoordenadas = r.gps.lat + ', ' + r.gps.lng;
    }

    this.toast('⏳ Guardando cambios...', 'info');
    try {
      // 1) Campos planos + recursos/victimas/organizaciones
      let respText = '';
      try {
        const resp = await fetch(URL_BACKEND, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            accion: 'editarReporte',
            adminEmail: this.usuario.email,
            adminPassword: this._adminPwdSession || '',
            idReporte: idOrig,
            cambios: cambios,
            auxCompletos: true, fotosNuevas, firmasNuevas, personasNuevas: r.personasNuevas || [],
            recursos: r.recursos || [],
            victimas: r.victimas || [],
            organizaciones: r.organizaciones || []
          })
        });
        respText = await resp.text();
      } catch (fetchErr) {
        this.toast('❌ Error de red: ' + fetchErr.message, 'error');
        return;
      }
      let data;
      try { data = JSON.parse(respText); }
      catch (parseErr) {
        this.toast('❌ Respuesta inesperada del servidor. Revise la consola.', 'error');
        console.error('Respuesta cruda:', respText);
        return;
      }
      if (!data.ok) {
        this.toast('❌ Error: ' + (data.error || 'sin detalle'), 'error');
        return;
      }

      // 2) Si cambió consecutivo
      const consecOrig = this._reporteAdminOriginalConsec || '';
      if (consecForm && consecForm !== consecOrig) {
        try {
          const respC = await fetch(URL_BACKEND, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
              accion: 'cambiarConsecutivo',
              adminEmail: this.usuario.email,
              adminPassword: this._adminPwdSession || '',
              idReporte: idOrig,
              nuevoConsecutivo: consecForm
            })
          });
          const dataC = await respC.json();
          if (!dataC.ok) this.toast('Datos guardados, pero el consecutivo no cambió: ' + (dataC.error || '?'), 'error');
        } catch (e) { /* no bloquear por esto */ }
      }

      const sinSubir = fotosNuevas.length ? (data.fotosSubidas === undefined ? fotosNuevas.length : data.fotosFaltaron || 0) : 0;
      if (sinSubir) this.toast('Los datos quedaron guardados, pero ' + (sinSubir === 1 ? 'una foto no se pudo subir' : sinSubir + ' fotos no se pudieron subir') + '. Agréguela otra vez.', 'error');
      else this.toast('✅ Reporte actualizado correctamente', 'exito');
      this._dejarEdicionAdmin();
      this.irA('pantallaPanelAdmin');
      try { await this.cargarReportesAdmin(); } catch (e) { /* lista se actualiza en próxima carga */ }
    } catch (e) {
      this.toast('❌ Error inesperado: ' + e.message, 'error');
    }
    });
  },

  cancelarEdicionAdmin() {
    document.getElementById('panelAdminEditando').style.display = 'none';
    document.getElementById('listaReportesAdminWrap').style.display = 'block';
    this._animarEntrada(document.getElementById('listaReportesAdminWrap'));   // v6.11
    this._reporteAdminEditando = null;
  },

  async guardarEdicionAdmin(btn) {
    const r = this._reporteAdminEditando;
    if (!r) return;
    await this._conBloqueo(btn, 'Guardando...', async () => {
    const nuevoCons = document.getElementById('admin_consecutivo').value.trim();

    const cambios = {
      direccion: document.getElementById('admin_direccion').value.trim(),
      barrio: document.getElementById('admin_barrio').value.trim(),
      municipio: document.getElementById('admin_municipio').value.trim(),
      narrativa: document.getElementById('admin_narrativa').value.trim(),
      acciones: document.getElementById('admin_acciones').value.trim(),
      observaciones: document.getElementById('admin_observaciones').value.trim()
    };

    try {
      // Si cambió consecutivo, hacer cambio especial
      if (nuevoCons && nuevoCons !== r.consecutivo) {
        const respC = await fetch(URL_BACKEND, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            accion: 'cambiarConsecutivo',
            adminEmail: this.usuario.email,
            adminPassword: this._adminPwdSession || '',
            idReporte: r.id,
            nuevoConsecutivo: nuevoCons
          })
        });
        const dataC = await respC.json();
        if (!dataC.ok) {
          this.toast('Error cambiando consecutivo: ' + dataC.error, 'error');
          return;
        }
      }

      // Guardar otros cambios
      const resp = await fetch(URL_BACKEND, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          accion: 'editarReporte',
          adminEmail: this.usuario.email,
          adminPassword: this._adminPwdSession || '',
          idReporte: r.id,
          cambios: cambios
        })
      });
      const data = await resp.json();
      if (data.ok) {
        this.toast(`✅ ${data.actualizados} campos actualizados`, 'exito');
        this.cancelarEdicionAdmin();
        await this.cargarReportesAdmin();
      } else {
        this.toast('Error: ' + (data.error || '?'), 'error');
      }
    } catch (e) {
      this.toast('Error de red: ' + e.message, 'error');
    }
    });
  },

  // ========== IMPRIMIR DESDE ADMIN ==========
  // Imprime el reporte que se está editando ACTUALMENTE en el panel admin,
  // tomando los cambios sin guardar como parte del PDF (vista previa de la edición).
  async imprimirReporteEditandoAdmin() {
    const r = this._reporteAdminEditando;
    if (!r) {
      this.toast('No hay reporte abierto para imprimir', 'error');
      return;
    }
    // Tomar valores actuales del formulario (incluso si no se guardó)
    const rConCambios = {
      ...r,
      consecutivo: document.getElementById('admin_consecutivo').value.trim() || r.consecutivo,
      direccion: document.getElementById('admin_direccion').value.trim() || r.direccion,
      barrio: document.getElementById('admin_barrio').value.trim() || r.barrio,
      municipio: document.getElementById('admin_municipio').value.trim() || r.municipio,
      narrativa: document.getElementById('admin_narrativa').value.trim() || r.narrativa,
      acciones: document.getElementById('admin_acciones').value.trim() || r.acciones,
      observaciones: document.getElementById('admin_observaciones').value.trim() || r.observaciones
    };
    await this._imprimirReporteEnVentanaNueva(rConCambios, { sinVerificar: 'Contiene cambios sin guardar.' });
  },

  // ========== IMPRIMIR DESDE LISTA ADMIN ==========
  // Genera el PDF directamente del reporte del servidor SIN tocar la BD local del bombero,
  // así puede imprimir reportes de otros usuarios sin que aparezcan en su lista personal.
  // Primero descarga el reporte COMPLETO del servidor (con fotos+firmas extraídas
  // de los hipervínculos del Sheet) para que aparezcan en el PDF.
  async imprimirReporteAdmin(idReporte) {
    const rBase = (this._reportesAdmin || []).find(x => x.id === idReporte);
    if (!rBase) {
      this.toast('Reporte no encontrado', 'error');
      return;
    }
    const ventana = window.open('', '_blank', 'width=900,height=1200');
    if (!ventana) {
      this.toast('El navegador bloqueó la ventana emergente. Permita pop-ups e intente de nuevo.', 'error');
      return;
    }
    try { ventana.opener = null; } catch (e) {}
    ventana.document.write('<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Preparando reporte</title></head><body style="font-family:Arial,sans-serif;padding:32px">Cargando fotos y firmas del servidor…</body></html>');
    ventana.document.close();
    this.toast('Cargando fotos y firmas del servidor...', 'info');
    const r = await this._descargarReporteCompletoAdmin(idReporte);
    if (!r) {
      try { ventana.close(); } catch (e) {}
      this.toast('No se pudo traer el reporte completo (recursos, fotos y firmas). Revise la conexión o entre de nuevo al Panel Admin e intente otra vez.', 'error');
      return;
    }
    await this._imprimirReporteEnVentanaNueva(r, { ventana });
  },

  // Descarga UN reporte completo del backend (incluye fotos+firmas como URLs).
  // Devuelve null si falla.
  async _descargarReporteCompletoAdmin(idReporte) {
    try {
      const resp = await fetch(URL_BACKEND, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          accion: 'obtenerReporteCompleto',
          adminEmail: this.usuario.email,
          adminPassword: this._adminPwdSession || '',
          pase: this._pase || '',            // v5.94: identidad firmada — sin esto el backend rechaza cuando EXIGIR_TOKEN está estricto o el candado anti-fuerza-bruta está activo
          idReporte: idReporte
        })
      });
      const text = await resp.text();
      let data;
      try { data = JSON.parse(text); } catch (e) { return null; }
      if (data && data.ok && data.reporte) return data.reporte;
      return null;
    } catch (e) {
      return null;
    }
  },

  // Helper interno: abre ventana nueva con el HTML del reporte y lanza el diálogo de impresión
  // ── v5.49 FIX IMPRESIÓN ──────────────────────────────────────────────────
  // Las fotos/firmas guardadas en el servidor son URLs de PÁGINA de Drive
  // (drive.google.com/file/d/ID/view). Eso no se puede pintar en <img>.
  // Esta función las convierte a URL de imagen directa. Las fotos locales
  // (base64 data:) pasan sin tocar. Repara también reportes viejos.
  _imgDrive(url) {
    if (!url || typeof url !== 'string') return '';
    if (url.startsWith('data:')) return url;            // base64 local: intacta
    let id = '';
    let m = url.match(/drive\.google\.com\/file\/d\/([\w-]{10,})/);
    if (m) id = m[1];
    if (!id) { m = url.match(/[?&]id=([\w-]{10,})/); if (m) id = m[1]; }
    if (!id) return url;                                 // otra URL: intacta
    return 'https://drive.google.com/thumbnail?id=' + id + '&sz=w1600';
  },

  // Espera a que TODAS las imágenes de la ventana de impresión carguen
  // (máximo 10 s, pensado para el internet de Inírida) antes de imprimir.
  _imprimirCuandoCarguenImagenes(ventana, maxMs) {
    const imgs = Array.from(ventana.document.images || []);
    const esperas = imgs.map(img => new Promise(res => {
      if (img.complete) return res();
      img.onload = () => res();
      img.onerror = () => res(); // no colgar si una foto falla
    }));
    const caras = Array.from(ventana.document.fonts || []);
    caras.forEach(c => esperas.push(c.load().catch(() => {})));
    const tope = new Promise(res => setTimeout(res, maxMs || 10000));
    Promise.race([Promise.all(esperas), tope]).then(() => {
      setTimeout(() => { try { if (!ventana.closed) { ventana.focus(); ventana.print(); } } catch (e) { console.warn(e); } }, 300);
    });
  },

  /* ═══════════════ ESCUDO DEL CUERPO (subible desde el Panel) ═══════════════
     Reemplaza el logo por defecto (LOGO_SMALL en header/login, LOGO_BIG en el
     PDF) por uno que sube el admin. Se guarda en la hoja del cuerpo (Config_CBVI)
     y se cachea en localStorage para pintarlo al instante y aun sin señal. */
  _escudoActual() {
    try { return localStorage.getItem('cbvi_escudo') || ''; } catch (e) { return ''; }
  },

  /* Pinta el logo del header y del login: el escudo subido si hay, si no el
     LOGO_SMALL de siempre. Reutilizable para refrescar al instante. */
  _pintarLogos() {
    const escudo = this._escudoActual();
    const def = (typeof LOGO_SMALL !== 'undefined') ? LOGO_SMALL : '';
    ['logoHeader', 'logoLogin'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.src = escudo || def;
    });
  },

  _pintarEscudoPanel() {
    const escudo = this._escudoActual();
    const def = (typeof LOGO_BIG !== 'undefined') ? LOGO_BIG
              : ((typeof LOGO_SMALL !== 'undefined') ? LOGO_SMALL : '');
    const prev = document.getElementById('escudoPreview');
    if (prev) prev.src = escudo || def;
    const btn = document.getElementById('btnQuitarEscudo');
    if (btn) btn.style.display = escudo ? 'block' : 'none';
  },

  /* El logo que va en los PDF: el escudo subido si hay, si no LOGO_BIG. */
  _logoImpresion() {
    return this._escudoActual() || ((typeof LOGO_BIG !== 'undefined') ? LOGO_BIG : '');
  },

  /* Toma el archivo, lo REDUCE en el navegador a máx 180px y lo manda como PNG
     (conserva transparencia). Reducir acá evita mandar 5MB y mantiene la imagen
     chica para que quepa en una celda de la hoja (~50KB). */
  _procesarEscudo(input) {
    const file = input.files && input.files[0];
    input.value = '';   // permite volver a elegir el mismo archivo
    if (!file) return;
    if (String(file.type).indexOf('image/') !== 0) { this.toast('Elija una imagen (PNG o JPG).', 'error'); return; }
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const MAX = 180;
        let w = img.width, h = img.height;
        if (w > h && w > MAX) { h = Math.round(h * MAX / w); w = MAX; }
        else if (h > MAX) { w = Math.round(w * MAX / h); h = MAX; }
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        let dataUrl;
        try { dataUrl = c.toDataURL('image/png'); } catch (err) { this.toast('No se pudo procesar la imagen.', 'error'); return; }
        // Si el PNG sale muy grande (foto con muchos colores), se recomprime en JPEG.
        if (dataUrl.length > 46000) { try { dataUrl = c.toDataURL('image/jpeg', 0.85); } catch (e2) {} }
        if (dataUrl.length > 46000) { this.toast('La imagen es muy compleja. Use uno más simple o recórtelo.', 'error'); return; }
        this._subirEscudo(dataUrl);
      };
      img.onerror = () => this.toast('No se pudo leer la imagen.', 'error');
      img.src = e.target.result;
    };
    reader.onerror = () => this.toast('No se pudo leer el archivo.', 'error');
    reader.readAsDataURL(file);
  },

  async _subirEscudo(dataUrl) {
    const pw = await this._obtenerPwdAdmin('🔐 Contraseña de administrador');
    if (!pw) return;
    this.toast('Guardando el escudo...', 'info');
    try {
      const r = await fetch(URL_BACKEND, {
        method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ accion: 'guardarEscudo', escudo: dataUrl, adminEmail: this.usuario.email, adminPassword: this._adminPwdSession || '' })
      });
      const d = await r.json();
      if (!d.ok) { this.toast(d.error || 'No se pudo guardar.', 'error'); return; }
      this._aplicarEscudo(d.escudoUrl || '');
      this.toast('✅ Escudo actualizado.', 'exito');
    } catch (e) { this.toast('Sin conexión: no se pudo guardar el escudo.', 'error'); }
  },

  async quitarEscudo() {
    const ok = await this.confirmar('Quitar escudo', '¿Volver al escudo por defecto de la estación?');
    if (!ok) return;
    this._subirEscudo('');   // vacío = quitar
  },

  /* Cachea el escudo y refresca la UI al instante — header, login y el preview
     del Panel — sin recargar. */
  _aplicarEscudo(escudoUrl) {
    try { localStorage.setItem('cbvi_escudo', escudoUrl || ''); } catch (e) {}
    this._pintarLogos();
    this._pintarEscudoPanel();
    if (this.pantallaActual === 'pantallaAcercaDe') this._pintarAcercaDe();
  },

  /* Pinta la pantalla Acerca de: la versión y el logo (el escudo subido si hay,
     si no el LOGO_BIG por defecto de la estación). */
  _pintarAcercaDe() {
    const v = document.getElementById('acercaVersion');
    if (v) v.textContent = (typeof APP_VERSION !== 'undefined' ? APP_VERSION : '');
    const cont = document.getElementById('acercaLogo');
    if (cont) {
      const esc = this._escudoActual() || ((typeof LOGO_BIG !== 'undefined') ? LOGO_BIG : '');
      cont.innerHTML = esc ? '<img src="' + esc + '" alt="" style="width:76px;height:76px;border-radius:16px;object-fit:contain;">' : '';
    }
    const btn = document.getElementById('btnVideoTutorial');
    if (btn) {
      const hay = typeof URL_TUTORIAL_VIDEO !== 'undefined' && URL_TUTORIAL_VIDEO;
      btn.textContent = hay ? '🎬 Ver tutorial en video' : '🎬 Video: próximamente';
      btn.style.opacity = hay ? '' : '0.6';
    }
    // v6.31: el tour de administrador solo se ofrece a quien lo es.
    const btnTA = document.getElementById('btnTourAdmin');
    if (btnTA) btnTA.style.display = this.esAdmin() ? 'block' : 'none';
  },

  abrirVideoTutorial() {
    const url = (typeof URL_TUTORIAL_VIDEO !== 'undefined') ? URL_TUTORIAL_VIDEO : '';
    if (!url) { this.toast('El video estará disponible pronto.', 'info'); return; }
    try { window.open(url, '_blank', 'noopener'); } catch (e) { location.href = url; }
  },

  /* ═══ Tour interactivo "Bitácora de Guardia" (v6.31, portado del Producto) ═══
     La app navega de verdad con irA(); un anillo dorado (#tourAnillo) señala el
     elemento real y un panel inferior (#tourPanel) narra cada paso, sin
     oscurecer el resto de la pantalla. #tourCatcher absorbe los toques sobre la
     app real mientras el tour está activo, para que ninguna acción real se
     dispare por accidente (Regla 1).
     Adaptado a lo que Inírida SÍ tiene y el Producto no (Asistencia, Deudores),
     y SIN lo que el Producto sí tiene y acá no existe (invitar por link/QR,
     solicitudes de ingreso: acá el personal se carga por Excel, no por
     auto-registro). "Quién opera"/relevo SÍ mantiene el lenguaje de guardia:
     acá es una estación real con turnos de guardia de verdad (a diferencia del
     Producto, donde ese lenguaje no aplicaba). */
  _ofrecerTour() {
    const esAdm = this.esAdmin();
    // v6.31: dos tours separados con su propia bandera — quien entró como
    // unidad y luego se volvió admin recibe la oferta del tour de admin una
    // sola vez, sin repetirle el básico que ya vio.
    const clave = esAdm ? 'app_tour_visto_admin' : 'app_tour_visto_operativo';
    if (this._tourActivo) return;
    try { if (localStorage.getItem(clave)) return; } catch (e) { return; }
    try { localStorage.setItem(clave, '1'); } catch (e) {}
    setTimeout(() => {
      if (!this.usuario) { try { localStorage.removeItem(clave); } catch (e) {} return; }
      try { this._preguntarTour(esAdm ? 'admin' : 'no_admin'); } catch (e) {}
    }, 700);
  },

  _preguntarTour(rol) {
    const esAdm = rol === 'admin';
    const m = document.createElement('div');
    m.className = 'cbvi-modal-js';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(26,21,18,.55);z-index:9998;display:flex;align-items:center;justify-content:center;padding:20px;';
    m.innerHTML = '<div style="background:#fff;border-radius:var(--radio-lg);padding:24px;max-width:340px;width:100%;text-align:center;box-shadow:var(--sombra-fuerte);border-top:4px solid var(--oro);">'
      + '<div style="font-size:38px;">' + (esAdm ? '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M12 3 4 6v6c0 5 3 8 8 10 5-2 8-5 8-10V6z"/><path d="m8 12 3 3 5-6"/></svg>' : '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><path d="M7 4h4M9 4v3"/></svg>') + '</div>'
      + '<div style="font-family:var(--disp);font-size:17px;font-weight:600;text-transform:uppercase;letter-spacing:.02em;color:var(--rojo);margin:8px 0 4px;">¡Bienvenido' + (esAdm ? ', administrador' : '') + '!</div>'
      + '<div style="font-size:13px;color:#555;line-height:1.5;margin-bottom:18px;">¿Quiere un recorrido interactivo por la app' + (esAdm ? ', enfocado en lo que solo usted administra' : '') + '? Se mueve por las pantallas reales y lo puede saltar cuando quiera.</div>'
      + '<button id="_tourVer" style="width:100%;background:var(--rojo);color:#fff;border:none;border-radius:var(--radio);padding:13px;font-weight:700;cursor:pointer;font-size:15px;margin-bottom:8px;font-family:var(--disp);text-transform:uppercase;letter-spacing:.02em;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z"/></svg> Ver recorrido</button>'
      + '<button id="_tourNo" style="width:100%;background:#f5f5f5;color:#555;border:none;border-radius:var(--radio);padding:11px;font-weight:700;cursor:pointer;font-size:13px;">Omitir</button>'
      + '<div style="font-size:11px;color:#999;margin-top:12px;">Siempre puede verlo de nuevo en <b><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/></svg> Acerca de</b>.</div>'
      + '</div>';
    document.body.appendChild(m);
    const cerrar = () => { try { app._cerrarModalJS(m); } catch (e) {} };
    m.querySelector('#_tourNo').onclick = cerrar;
    m.querySelector('#_tourVer').onclick = () => { cerrar(); this.mostrarTour(rol); };
  },

  /* Guion del tour para unidades SIN permisos admin. Todo dentro de Inicio +
     Configuración (ambas sin efectos reales): no navega a pantallaForm ni al
     detalle de un incidente porque abrirlos de verdad exige efectos reales
     (nuevoReporte() pide GPS, el detalle necesita un incidente real) que el
     tour no debe disparar (Regla 1). */
  _TOUR_NO_ADMIN: [
    { id: 'nuevo-incidente', pantalla: 'pantallaHome', selector: '[data-tour="cta-nuevo-incidente"]', icono: '🚨', titulo: 'Nuevo incidente', texto: 'Registra un incidente oficial: clasificación, ubicación por GPS automático, recursos, víctimas y firmas en 13 secciones con barra de avance. Sin señal igual queda guardado y se envía solo cuando vuelva a tener señal.' },
    { id: 'contadores', pantalla: 'pantallaHome', selector: '[data-tour="stats-home"]', icono: '🔢', titulo: 'Sus contadores', texto: 'Total es todo lo que usted ha registrado. Pendientes es lo que guardó sin señal — se envía solo, o lo puede forzar desde Configuración. Enviados ya quedó en el servidor.' },
    { id: 'informes', pantalla: 'pantallaHome', selector: '[data-tour="informes-recientes"]', icono: '🧾', titulo: 'Incidentes recientes', texto: 'Toque cualquiera para ver su detalle: ahí imprime el PDF oficial, ve el resumen listo para copiar al RUE, o lo edita durante las primeras 24 horas. Cada quien ve solo sus propios incidentes.' },
    { id: 'actividades', pantalla: 'pantallaHome', selector: '[data-tour="fila-registrar"]', icono: '🎯', titulo: 'Nueva actividad', texto: 'Acá registra lo que no es un incidente: capacitaciones, entrenamientos, jornadas. La asistencia de los domingos la registra el administrador, en 📅 Asistencia.' },
    { id: 'config-perfil', pantalla: 'pantallaConfig', selector: '[data-tour="config-perfil"]', icono: '👤', titulo: 'Su perfil', texto: 'Por el avatar de arriba a la derecha llega aquí: corrija su nombre, grado, cédula y teléfono, elija el diseño de la app, y sincronice sus incidentes pendientes cuando quiera.' },
    { id: 'ayuda', pantalla: 'pantallaHome', selector: '[data-tour="ayuda-home"]', icono: '📖', titulo: 'Manual y ayuda', texto: 'Manual explica cada pantalla paso a paso, Cómo funciona cuenta dónde viven sus datos, y Bases legales reúne la norma nacional que respalda cada informe.' },
    { id: 'cierre', pantalla: 'pantallaHome', selector: '[data-tour="lema-home"]', icono: '🎖️', titulo: 'Listo para operar', texto: 'Operatividad, Deudores, Mapa, Asistencia y Panel de administrador quedan solo para su administrador. Ya conoce lo que necesita para trabajar.' }
  ],

  /* Guion del tour para administradores. Más largo a propósito: es quien
     necesita entender TODO el sistema, incluido lo exclusivo de Inírida
     (Asistencia de guardia, Deudores de sanción) que el Producto no tiene.
     Entra al Panel Admin navegando directo (irA), SIN pedir la contraseña ni
     firmar: eso es un candado real que el tour no debe destrabar por su
     cuenta. Las tarjetas se ven vacías/con datos viejos hasta que se abre el
     Panel de verdad — no rompe nada, solo no fuerza una apertura real. */
  _TOUR_ADMIN: [
    { id: 'bienvenida-admin', pantalla: 'pantallaHome', selector: '[data-tour="fila-consultar"]', icono: '🛡️', titulo: 'Bienvenido, administrador', texto: 'Ya conoce Nuevo Incidente y Actividades igual que cualquier unidad. Este recorrido es distinto: todo lo que solo ve un administrador, empezando por esta fila y siguiendo por el Panel de Administrador.' },
    { id: 'datos', pantalla: 'pantallaPanelAdmin', selector: '[data-tour="panel-titulo"]', icono: '🗄️', titulo: 'Dónde viven sus datos', texto: 'Todo lo que se registra queda en el Google Sheets del CBVI, bajo la cuenta institucional — no es un servidor externo. Puede abrirlo y revisarlo, y se respalda solo todos los días.' },
    { id: 'escudo', pantalla: 'pantallaPanelAdmin', selector: '[data-tour="panel-escudo"]', icono: '🎖️', titulo: 'Escudo del cuerpo', texto: 'Suba el escudo del CBVI: reemplaza el escudo por defecto en el encabezado, la pantalla de inicio y el PDF de cada informe.' },
    { id: 'relevo', pantalla: 'pantallaPanelAdmin', selector: '[data-tour="panel-relevo"]', icono: '🪪', titulo: 'Quién opera', texto: 'Acá se ve qué unidad está firmando de guardia ahora mismo. Al cambiar de turno, toque "Cambiar (relevo)" para que quien entra firme con su propio PIN y no quede todo a nombre del turno anterior.' },
    { id: 'llaves', pantalla: 'pantallaPanelAdmin', selector: '[data-tour="panel-pins"]', icono: '🔑', titulo: 'PIN de las unidades', texto: 'Cada unidad necesita un PIN de 4 dígitos para firmar lo que hace de guardia. Se guardan cifrados — ni usted los ve, solo los reemplaza.' },
    { id: 'unidades-vinculadas', pantalla: 'pantallaPanelAdmin', selector: '[data-tour="panel-unidades"]', icono: '👥', titulo: 'Quién usa la app', texto: 'Solo si usted es el administrador principal: acá ve todo correo que ya inició sesión, cuándo fue su último ingreso, y puede bloquearle el acceso a quien haga falta — sin borrar sus datos, y siempre reversible.' },
    { id: 'importar', pantalla: 'pantallaPanelAdmin', selector: '[data-tour="panel-importar"]', icono: '📋', titulo: 'Cargar su nómina', texto: 'Pegue su lista completa desde el Excel que ya tiene. Reconoce las columnas por el título, no por el orden, y solo agrega a quien todavía no esté: no borra ni pisa nada.' },
    { id: 'flota', pantalla: 'pantallaPanelAdmin', selector: '[data-tour="panel-vehiculos"]', icono: '🚒', titulo: 'Vehículos del cuerpo', texto: 'Registre cada vehículo con el indicativo que usan en la radio — Móvil 1, M-3 — y su clase, que es lo que entiende el RUE.' },
    { id: 'operatividad', pantalla: 'pantallaOperatividad', selector: '[data-tour="operatividad-titulo"]', icono: '📊', titulo: 'El ranking', texto: 'El puntaje de cada unidad suma incidentes, horas de actividad y asistencia a domingos. Vea el ranking general o busque a una unidad puntual.' },
    { id: 'asistencia', pantalla: 'pantallaAsistencia', selector: '[data-tour="asistencia-titulo"]', icono: '📅', titulo: 'Asistencia de domingos', texto: 'Registre quién asistió a la guardia dominical, con fecha y tipo de reunión. La unidad firma con su propio PIN — queda anotado quién lo hizo, sin depender de su contraseña.' },
    { id: 'deudores', pantalla: 'pantallaDeudores', selector: '[data-tour="deudores-titulo"]', icono: '⚠️', titulo: 'Deudores de sanción', texto: 'Quién debe horas de sanción por inasistencia, y desde acá registra las horas que ya cumplió. El registro de la asistencia en sí se hace en 📅 Asistencia.' },
    { id: 'mapa', pantalla: 'pantallaMapa', selector: '[data-tour="mapa-titulo"]', icono: '🗺️', titulo: 'Mapa de emergencias', texto: 'Cada incidente con coordenadas aparece como un pin con el emoji de su tipo, y la leyenda filtra lo que ve.' },
    { id: 'zona-admin', pantalla: 'pantallaConfig', selector: '#zonaAdmin', icono: '⭐', titulo: 'Zona Administrador', texto: 'Defina el prefijo del consecutivo (por defecto "RE") — el servidor sigue asignando el número automático al enviar. Esta sección es solo para casos excepcionales.' },
    { id: 'cierre-admin', pantalla: 'pantallaHome', selector: '[data-tour="lema-home"]', icono: '🎖️', titulo: 'Listo para administrar', texto: 'Ya conoce el escudo, el relevo, las llaves, quién usa la app, la nómina, la flota, el ranking, asistencia, deudores y el mapa. Puede volver a ver este recorrido cuando quiera desde Acerca de.' }
  ],

  mostrarTour(rol) {
    if (this._tourActivo) return;
    const esAdminRol = rol === 'admin' || (rol == null && this.esAdmin());
    if (esAdminRol && !this.esAdmin()) { this.toast('Solo administradores pueden ver este recorrido', 'error'); return; }
    // Marca el flag también cuando se abre a mano desde Acerca de (no solo
    // cuando lo ofrece _ofrecerTour): si no, al volver a Inicio al cerrarlo
    // _ofrecerTour() lo volvería a ofrecer como si fuera la primera vez.
    try { localStorage.setItem(esAdminRol ? 'app_tour_visto_admin' : 'app_tour_visto_operativo', '1'); } catch (e) {}
    this._tourActivo = true;
    this._tourTransicionando = false;
    this._tourOrigen = this.pantallaActual;
    this._tourPasos = esAdminRol ? this._TOUR_ADMIN : this._TOUR_NO_ADMIN;
    this._construirCapasTour();
    this._pasoTour(0);
  },

  _construirCapasTour() {
    if (!document.getElementById('tourCatcher')) {
      const catcher = document.createElement('div');
      catcher.id = 'tourCatcher';
      catcher.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
      catcher.addEventListener('wheel', e => e.preventDefault(), { passive: false });
      document.body.appendChild(catcher);
    }
    if (!document.getElementById('tourAnillo')) {
      const anillo = document.createElement('div');
      anillo.id = 'tourAnillo';
      anillo.style.opacity = '0';
      document.body.appendChild(anillo);
    }
    if (!document.getElementById('tourPanel')) {
      document.body.appendChild(document.createElement('div')).id = 'tourPanel';
    }
  },

  async _pasoTour(i) {
    if (!this._tourActivo) return;
    // v6.31: mientras se arma un paso (navegar + posicionar el anillo) el botón
    // VIEJO de "Siguiente" sigue en pantalla y sigue respondiendo — un toque
    // impaciente ahí disparaba OTRO _pasoTour() encimado al que ya estaba en
    // curso. Mismo espíritu que _conBloqueo en el resto de la app.
    if (this._tourTransicionando) return;
    this._tourTransicionando = true;
    const pasos = this._tourPasos;
    if (!pasos || i < 0 || i >= pasos.length) { this._tourTransicionando = false; return; }
    this._tourIndice = i;
    const paso = pasos[i];
    const anillo = document.getElementById('tourAnillo');
    if (anillo) anillo.style.opacity = '0';
    try {
      if (paso.pantalla && this.pantallaActual !== paso.pantalla) {
        this.irA(paso.pantalla, true);
        await new Promise(r => setTimeout(r, 380));
      }
      if (!this._tourActivo) return; // se pudo cerrar mientras esperábamos
      await this._posicionarAnillo(paso.selector);
      if (!this._tourActivo) return;
      this._pintarPanelTour(paso, i, pasos.length);
    } catch (e) {
      // Red de seguridad: un fallo del tour nunca debe tapar la app real.
      this._cerrarTour();
    } finally {
      this._tourTransicionando = false;
    }
  },

  async _posicionarAnillo(selector) {
    const anillo = document.getElementById('tourAnillo');
    if (!anillo) return;
    if (!selector) { anillo.style.opacity = '0'; return; }
    let el = document.querySelector(selector);
    const vista = el && el.closest('.pa-vista');
    if (vista) this._vistaPanel(vista.dataset.vista);
    for (let intento = 0; intento < 10; intento++) {
      el = document.querySelector(selector);
      if (el && el.offsetParent !== null) break;
      await new Promise(r => requestAnimationFrame(r));
    }
    // Elemento no encontrado (p. ej. un atributo data-tour se borró en otra
    // sesión): el panel se sigue viendo, solo sin anillo. Nunca se cuelga.
    if (!el || el.offsetParent === null) { anillo.style.opacity = '0'; return; }
    const panel = document.getElementById('tourPanel');
    try { document.documentElement.style.scrollPaddingBottom = (panel ? panel.offsetHeight + 20 : 140) + 'px'; } catch (e) {}
    // v6.31: salto instantáneo ('auto'), NO 'smooth'. Un scroll animado no se
    // puede esperar de forma confiable con setTimeout/rAF (se probó en el
    // Producto y siguió midiendo la posición VIEJA de forma reproducible, con
    // el anillo sobre el elemento equivocado). El salto es menos vistoso, pero
    // SIEMPRE cae en el lugar correcto.
    try { el.scrollIntoView({ block: 'center', behavior: 'auto' }); } catch (e) {}
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    if (!this._tourActivo) return;
    const r2 = el.getBoundingClientRect();
    const PAD = 7;
    anillo.style.top = (r2.top - PAD) + 'px';
    anillo.style.left = (r2.left - PAD) + 'px';
    anillo.style.width = (r2.width + PAD * 2) + 'px';
    anillo.style.height = (r2.height + PAD * 2) + 'px';
    anillo.style.opacity = '1';
  },

  _pintarPanelTour(paso, i, total) {
    const panel = document.getElementById('tourPanel');
    if (!panel) return;
    const ultimo = i === total - 1;
    panel.innerHTML = '<div class="tour-franja"></div>'
      + '<div class="tour-cuerpo">'
      + '<div class="tour-sello"><span class="icono">' + paso.icono + '</span><span class="paso">Paso ' + (i + 1) + ' de ' + total + '</span></div>'
      + '<div class="tour-titulo">' + this._esc(paso.titulo) + '</div>'
      + '<div class="tour-texto">' + this._esc(paso.texto) + '</div>'
      + '<div class="tour-progreso-track"><div class="tour-progreso-fill" style="width:' + Math.round(((i + 1) / total) * 100) + '%;"></div></div>'
      + '<div class="tour-acciones">'
      + (i > 0 ? '<button class="tour-btn tour-btn-atras" id="_tAtras"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m15 5-7 7 7 7"/></svg> Atrás</button>' : '')
      + '<button class="tour-btn tour-btn-siguiente" id="_tSiguiente">' + (ultimo ? '¡Listo! ✔' : 'Siguiente <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m9 5 7 7-7 7"/></svg>') + '</button>'
      + '</div>'
      + '<div class="tour-fila-cierre">'
      + '<button class="tour-saltar" id="_tSaltar">Saltar recorrido</button>'
      + '<button class="tour-cerrar" id="_tCerrar" aria-label="Cerrar recorrido"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m6 6 12 12M18 6 6 18"/></svg></button>'
      + '</div>'
      + '</div>';
    const bAtras = document.getElementById('_tAtras');
    if (bAtras) bAtras.onclick = () => this._pasoTour(i - 1);
    document.getElementById('_tSiguiente').onclick = () => { if (ultimo) this._cerrarTour(); else this._pasoTour(i + 1); };
    document.getElementById('_tCerrar').onclick = () => this._cerrarTour();
    document.getElementById('_tSaltar').onclick = async () => {
      if (i === 0) { this._cerrarTour(); return; }
      // El catcher (z-index 9490) queda por encima del modal de confirmar
      // (.modal-fondo, z-index 200): sin bajarle pointer-events, se comería
      // el toque en "Sí/No" y el modal se vería pero no respondería a nada.
      const catcher = document.getElementById('tourCatcher');
      if (catcher) catcher.style.pointerEvents = 'none';
      const ok = await this.confirmar('Salir del recorrido', '¿Seguro? Puede volver a verlo cuando quiera desde ℹ️ Acerca de.');
      if (catcher) catcher.style.pointerEvents = 'auto';
      if (ok) this._cerrarTour();
    };
  },

  _cerrarTour() {
    if (!this._tourActivo) return;
    this._tourActivo = false;
    try { document.documentElement.style.scrollPaddingBottom = ''; } catch (e) {}
    ['tourPanel', 'tourAnillo', 'tourCatcher'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });
    const origen = this._tourOrigen || 'pantallaHome';
    this._tourOrigen = null;
    this._tourPasos = null;
    if (this.pantallaActual !== origen) this.irA(origen, true);
  },

  /* ═══════════════ IMPORTAR PERSONAL (pegar desde Excel) ═══════════════
     No se sube archivo: leer .xlsx pesa ~500KB y el .csv de Excel en LATAM viene
     en Windows-1252 y rompe tildes/ñ. Pegar entrega texto limpio, sin dependencias. */
  _COLUMNAS_IMPORT: {
    nombre:   ['nombre', 'nombres', 'nombre completo', 'apellidos y nombres', 'nombres y apellidos', 'unidad', 'bombero'],
    apellido: ['apellido', 'apellidos'],
    cedula:   ['cedula', 'cc', 'documento', 'identificacion', 'nit', 'numero de cedula', 'documento de identidad'],
    rango:    ['rango', 'grado', 'jerarquia'],
    telefono: ['telefono', 'celular', 'movil', 'tel'],
    email:    ['email', 'mail', 'correo', 'correo electronico']
  },

  /* Normaliza un título de columna: sin tildes, minúsculas, sin puntuación.
     Así "CÉDULA", "cedula" y "C.C." caen en la misma llave. */
  _normTitulo(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
  },

  /* Casa un título YA normalizado contra los alias de un campo. Alias de UNA
     palabra: casa si aparece como token; de VARIAS: como subcadena. Antes se exigía
     igualdad EXACTA del título completo, y por eso "Cédula (CC)" no casaba con
     "cedula" y la cédula se perdía. */
  _tituloCoincide(tituloNorm, alias) {
    const tokens = tituloNorm.split(' ').filter(Boolean);
    return alias.some((a) => a.indexOf(' ') !== -1
      ? tituloNorm.indexOf(a) !== -1
      : tokens.indexOf(a) !== -1);
  },

  _parsearPegado(texto) {
    const lineas = String(texto || '').split(/\r?\n/).filter((l) => l.trim());
    if (lineas.length < 2) return { error: 'Pegue al menos la fila de títulos y una persona.' };

    // Excel copia separando por TAB. El punto y coma o la coma son respaldo.
    const sep = lineas[0].indexOf('\t') !== -1 ? '\t' : (lineas[0].indexOf(';') !== -1 ? ';' : ',');
    const celdas = (l) => l.split(sep).map((c) => c.trim().replace(/^"|"$/g, ''));

    const titulos = celdas(lineas[0]).map((t) => this._normTitulo(t));
    const mapa = {};
    Object.keys(this._COLUMNAS_IMPORT).forEach((campo) => {
      const alias = this._COLUMNAS_IMPORT[campo];
      const i = titulos.findIndex((t) => t && this._tituloCoincide(t, alias));
      if (i !== -1) mapa[campo] = i;
    });

    // Si el roster trae "Apellidos" pero no "Nombres", esa columna ES el nombre.
    if (mapa.nombre === undefined && mapa.apellido !== undefined) { mapa.nombre = mapa.apellido; delete mapa.apellido; }

    if (mapa.nombre === undefined) {
      return { error: 'No se encontró una columna de nombres. Títulos detectados: ' +
                      (titulos.filter(Boolean).join(', ') || '(ninguno)') };
    }

    const filas = [];
    for (let i = 1; i < lineas.length; i++) {
      const c = celdas(lineas[i]);
      const p = {};
      Object.keys(mapa).forEach((campo) => { p[campo] = (c[mapa[campo]] || '').trim(); });
      // "Nombres" + "Apellidos" en columnas DISTINTAS → se unen en el nombre completo.
      if (p.apellido !== undefined) {
        if (mapa.apellido !== mapa.nombre) p.nombre = (p.nombre + ' ' + p.apellido).trim().replace(/\s+/g, ' ');
        delete p.apellido;
      }
      if (p.nombre) filas.push(p);
    }
    return { filas: filas, columnas: Object.keys(mapa) };
  },

  previsualizarImportacion() {
    const cont = document.getElementById('impResumen');
    const btn = document.getElementById('btnImportarConfirmar');
    const r = this._parsearPegado(document.getElementById('impPegar').value);
    this._filasImport = null;
    btn.style.display = 'none';

    if (r.error) {
      cont.innerHTML = '<div style="background:#fee2e2;color:#991b1b;padding:10px;border-radius:6px;font-size:13px;">'
                     + this._esc(r.error) + '</div>';
      return;
    }

    this._filasImport = r.filas;
    const sinCedula = r.filas.filter((p) => !String(p.cedula || '').replace(/\D/g, '')).length;

    let h = '<div style="background:#e8f5e9;padding:10px;border-radius:6px;font-size:13px;">'
          + '<b>' + r.filas.length + ' personas</b> detectadas.<br>'
          + 'Columnas reconocidas: <b>' + this._esc(r.columnas.join(', ')) + '</b></div>';

    if (sinCedula) {
      h += '<div style="background:#fff3e0;padding:10px;border-radius:6px;font-size:12px;margin-top:8px;">'
         + '⚠️ <b>' + sinCedula + '</b> sin cédula. Entran igual, pero se identifican solo por el nombre: '
         + 'si dos personas se llaman parecido, el sistema no las puede distinguir.</div>';
    }

    h += '<div style="margin-top:10px;font-size:12px;"><b>Primeras filas:</b><table style="width:100%;border-collapse:collapse;margin-top:4px;">';
    r.filas.slice(0, 5).forEach((p) => {
      h += '<tr><td style="border-bottom:1px solid #eee;padding:3px;">' + this._esc(p.nombre) + '</td>'
         + '<td style="border-bottom:1px solid #eee;padding:3px;color:#666;">' + this._esc(p.cedula || '—') + '</td>'
         + '<td style="border-bottom:1px solid #eee;padding:3px;color:#666;">' + this._esc(p.rango || 'BOMBERO') + '</td></tr>';
    });
    h += '</table></div>';
    h += '<p style="font-size:11px;color:#666;margin-top:8px;">No se borra ni se pisa nada: '
       + 'solo se agrega quien todavía no esté en el sistema.</p>';

    cont.innerHTML = h;
    btn.style.display = '';
  },

  async confirmarImportacion(btn) {
    if (!this._filasImport || !this._filasImport.length) return;
    await this._conBloqueo(btn, 'Importando...', async () => {
      try {
        const r = await fetch(URL_BACKEND, {
          method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ accion: 'importarPersonal', filas: this._filasImport, adminEmail: this.usuario.email, adminPassword: this._adminPwdSession || '' })
        });
        const d = await r.json();
        if (!d || !d.ok) return this.toast((d && d.error) || 'No se pudo importar', 'error');

        let msg = d.agregados + ' agregadas';
        if (d.duplicados.length) msg += ', ' + d.duplicados.length + ' ya estaban';
        if (d.rechazados.length) msg += ', ' + d.rechazados.length + ' rechazadas';
        this.toast(msg, 'exito');
        this.cerrarModalImportar();
        this._cargarRosterDesdeHoja().catch(() => {});
      this._cargarFlota().catch(() => {});   // v6.19: flota lista para el formulario
      } catch (e) {
        this.toast('Sin conexión: ' + e.message, 'error');
      }
    });
  },

  abrirModalImportar() {
    document.getElementById('impPegar').value = '';
    document.getElementById('impResumen').innerHTML = '';
    document.getElementById('btnImportarConfirmar').style.display = 'none';
    document.getElementById('modalImportar').classList.add('visible');
  },

  cerrarModalImportar() {
    document.getElementById('modalImportar').classList.remove('visible');
  },

  /* ═══════════════ FLOTA DEL CUERPO (vehículos editables) ═══════════════
     Los vehículos viven en la hoja del cuerpo (indicativo + clase). Se cargan una vez
     por sesión en this._flota; si NO cargan (sin señal), el formulario cae a la lista
     fija VEHICULOS_CBVI, así nadie queda bloqueado para reportar una emergencia. */
  async _cargarFlota(forzar) {
    if (this._flota && !forzar) return this._flota;
    try {
      const r = await fetch(URL_BACKEND, {
        method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ accion: 'listarVehiculos', adminEmail: (this.usuario && this.usuario.email) || '', adminPassword: this._adminPwdSession || '' })
      });
      const d = await r.json();
      if (d && d.ok && Array.isArray(d.vehiculos)) {
        this._flota = d.vehiculos;
        this._flotaError = false;
      } else {
        // v6.32: el servidor respondió pero no trajo la lista (ok:false, sin
        // red interna, etc.) — NO es lo mismo que "de verdad no hay vehículos".
        // Antes esto se confundía con la flota vacía y la tarjeta decía
        // "Todavía no hay vehículos" aunque sí los hubiera: parecía que se
        // habían borrado. Se distingue para avisar "no se pudo cargar" en vez
        // de mentir sobre el estado real.
        this._flotaError = true;
        this._flota = this._flota || [];
      }
      if (d && d.ok && Array.isArray(d.clases)) this._flotaClases = d.clases;
    } catch (e) {
      this._flotaError = true;   // sin red: tampoco es "vacío" (ver nota arriba)
      this._flota = this._flota || [];
    }
    return this._flota;
  },

  /* v6.46 (PLAN-20260915-01): el PDF saca CLASE y PLACA del catálogo (hoja Vehiculos) por indicativo —
     dato maestro, no se vuelve a digitar en cada reporte. Cruce exacto y, si no, por prefijo
     ("Móvil 3 — máquina extintora" → "Móvil 3"; NO confunde Móvil 1 con Móvil 10 porque exige espacio
     tras el indicativo). Sin flota cargada (sin señal) devuelve null: el PDF nunca se bloquea. */
  _vehiculoDeRecurso(nombre) {
    const n = String(nombre || '').trim().toUpperCase();
    if (!n) return null;
    const flota = this._flota || [];
    const exacto = flota.find(v => String(v.indicativo || '').trim().toUpperCase() === n);
    if (exacto) return exacto;
    return flota.find(v => { const ind = String(v.indicativo || '').trim().toUpperCase(); return ind && n.indexOf(ind + ' ') === 0; }) || null;
  },

  _flotaDisponible() {
    return (this._flota || []).filter((v) => v.estado !== 'DE BAJA' && v.estado !== 'FUERA DE SERVICIO');
  },

  /* Los indicativos elegibles hoy. Si la flota no cargó (o está vacía) cae a la lista
     fija de siempre — el registro de una emergencia NUNCA se bloquea por esto. */
  _flotaIndicativos() {
    const lista = this._flotaDisponible();
    return lista.length ? lista.map((v) => v.indicativo) : VEHICULOS_CBVI.slice();
  },

  /* <option> de la flota (value = indicativo; etiqueta = "indicativo — clase").
     Fallback a la lista fija. Se usa en el <select> de recursos del formulario. */
  _flotaOpciones() {
    const lista = this._flotaDisponible();
    if (!lista.length) return VEHICULOS_CBVI.map((v) => '<option>' + app._esc(v) + '</option>').join('');
    return lista.map((v) => {
      const et = v.indicativo + (v.clase ? ' — ' + v.clase.toLowerCase() : '');
      return '<option value="' + app._esc(v.indicativo) + '">' + app._esc(et) + '</option>';
    }).join('');
  },

  /* Modal para elegir UNA opción (I4: nada de prompt nativo). Devuelve el valor o null. */
  _pedirOpcion(titulo, ayuda, opciones, valorActual) {
    return new Promise((resolve) => {
      const modal = document.createElement('div');
      modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.55);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;';
      modal.className = 'cbvi-modal-js';
      const ops = (opciones || []).map((o) =>
        '<option value="' + app._esc(o) + '"' + (o === valorActual ? ' selected' : '') + '>' + app._esc(o) + '</option>'
      ).join('');
      modal.innerHTML = '<div style="background:#fff;border-radius:16px;padding:24px;max-width:340px;width:100%;box-shadow:0 8px 32px rgba(0,0,0,0.3);">'
        + '<div style="font-size:15px;font-weight:700;color:#333;margin-bottom:6px;text-align:center;">' + app._esc(titulo || '') + '</div>'
        + (ayuda ? '<div style="font-size:12px;color:#666;margin-bottom:12px;text-align:center;">' + app._esc(ayuda) + '</div>' : '')
        + '<select id="_opcSel" style="width:100%;box-sizing:border-box;padding:12px;border:1px solid #ddd;border-radius:8px;font-size:15px;margin-bottom:14px;">' + ops + '</select>'
        + '<div style="display:flex;gap:10px;">'
        + '<button id="_opcCancel" style="flex:1;padding:12px;background:#f5f5f5;color:#333;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:14px;">Cancelar</button>'
        + '<button id="_opcOk" style="flex:1;padding:12px;background:#1e8449;color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:14px;">Continuar</button>'
        + '</div></div>';
      document.body.appendChild(modal);
      const sel = modal.querySelector('#_opcSel');
      const fin = (v) => { try { app._cerrarModalJS(modal); } catch (e) {} resolve(v); };
      modal.querySelector('#_opcCancel').onclick = () => fin(null);
      modal.querySelector('#_opcOk').onclick = () => fin(sel.value || '');
    });
  },

  /* ── Administración de la flota (Panel de Admin) ── */
  async cargarFlotaAdmin(btn) {
    await this._conBloqueo(btn, 'Cargando...', async () => {
      await this._cargarFlota(true);
      this._renderFlotaAdmin();
    });
  },

  _renderFlotaAdmin() {
    const cont = document.getElementById('listaFlota');
    if (!cont) return;
    const lista = this._flota || [];
    if (!lista.length) {
      // v6.32: distingue "no se pudo cargar" de "de verdad no hay vehículos"
      // (ver _cargarFlota) — antes las dos se veían igual y una falla de red
      // silenciosa parecía que la flota se había borrado.
      cont.innerHTML = this._flotaError
        ? '<div class="empty-state empty-error" style="color:#c00;font-size:12px;text-align:center;padding:10px;"><svg class="empty-art" viewBox="0 0 128 96" aria-hidden="true" focusable="false"><use href="#empty-offline" xlink:href="#empty-offline" xmlns:xlink="http://www.w3.org/1999/xlink"></use></svg> No se pudo cargar la flota. Revise su conexión y toque "🔄 Actualizar".</div>'
        : '<div class="empty-state empty-ok" style="color:#166534;font-size:12px;text-align:center;padding:10px;"><svg class="empty-art" viewBox="0 0 128 96" aria-hidden="true" focusable="false"><use href="#empty-vehicle" xlink:href="#empty-vehicle" xmlns:xlink="http://www.w3.org/1999/xlink"></use></svg>Todavía no hay vehículos. Agregue el primero para que aparezca al reportar.</div>';
      return;
    }
    // I5: todo texto por _esc. I10: data-* en vez de meter el indicativo en el onclick.
    cont.innerHTML = lista.map((v) => {
      const fuera = v.estado === 'DE BAJA' || v.estado === 'FUERA DE SERVICIO';
      return '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;background:#fff;border-radius:8px;margin-bottom:6px;'
        + (fuera ? 'opacity:.55;' : '') + '">'
        + '<div style="min-width:0;">'
        +   '<strong style="font-size:14px;">' + app._esc(v.indicativo) + '</strong>'
        +   (fuera ? ' <span style="font-size:10px;background:#fee2e2;color:#991b1b;padding:1px 5px;border-radius:4px;">' + app._esc(v.estado) + '</span>' : '')
        +   '<div style="font-size:11px;color:#666;">' + app._esc(v.clase || 'sin clase')
        +     (v.capacidad ? ' · ' + app._esc(v.capacidad) : '')
        +     (v.placa ? ' · ' + app._esc(v.placa) : '') + '</div>'
        + '</div>'
        + '<div style="display:flex;gap:4px;flex-shrink:0;">'
        +   '<button data-v="' + app._esc(v.indicativo) + '" onclick="app.agregarVehiculo(this.dataset.v)" title="Editar" style="background:none;border:none;font-size:16px;cursor:pointer;">&#9998;</button>'
        +   '<button data-v="' + app._esc(v.indicativo) + '" onclick="app.quitarVehiculo(this.dataset.v)" title="Eliminar" style="background:none;border:none;color:#c00;font-size:16px;cursor:pointer;">&#x2715;</button>'
        + '</div></div>';
    }).join('');
  },

  /* Alta y edición: si llega un indicativo, se precargan sus datos. El backend decide
     por el indicativo si actualiza o agrega. */
  async agregarVehiculo(indicativoExistente) {
    const clases = (this._flotaClases && this._flotaClases.length) ? this._flotaClases : ['OTRO'];
    const previo = (this._flota || []).find((v) => v.indicativo === indicativoExistente) || {};

    const indicativo = await this._pedirTexto(
      '<div style="text-align:left;font-weight:400;font-size:13px;">Indicativo del vehículo<div style="font-size:11px;color:#666;margin-top:3px;">Como lo nombran en la radio: Móvil 1, M-3, Tanque 2…</div></div>',
      { placeholder: 'Móvil 1', maxlength: 40, boton: 'Siguiente', valor: previo.indicativo || '' });
    if (!indicativo || !indicativo.trim()) return;

    const clase = await this._pedirOpcion('Clase del vehículo',
      'Es lo que entiende el RUE. Si ninguna encaja, elija OTRO.', clases, previo.clase || '');
    if (clase === null) return;

    const capacidad = await this._pedirTexto(
      '<div style="text-align:left;font-weight:400;font-size:13px;">Capacidad (opcional)<div style="font-size:11px;color:#666;margin-top:3px;">Ej: 1.000 galones, 500 GPM.</div></div>',
      { placeholder: 'Opcional', maxlength: 60, boton: 'Guardar', valor: previo.capacidad || '' });
    if (capacidad === null) return;

    const pw = await this._obtenerPwdAdmin('🔐 Contraseña de administrador');
    if (!pw) return;
    try {
      const r = await fetch(URL_BACKEND, {
        method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ accion: 'guardarVehiculo', indicativo: indicativo.trim(),
          clase: clase, capacidad: capacidad, placa: previo.placa || '',
          estado: previo.estado || 'DISPONIBLE',
          adminEmail: this.usuario.email, adminPassword: this._adminPwdSession || '' })
      });
      const d = await r.json();
      if (!d.ok) throw new Error(d.error || 'No se pudo guardar');
      this.toast('🚒 ' + d.mensaje, 'exito');
      await this._cargarFlota(true);
      this._renderFlotaAdmin();
    } catch (e) { this.toast('Error: ' + e.message, 'error'); }
  },

  quitarVehiculo(indicativo) {
    this._confirmarAccion(
      '¿Eliminar ' + app._esc(indicativo) + '?<div style="font-weight:400;font-size:12px;color:#666;margin-top:8px;">Dejará de aparecer al reportar. Los reportes anteriores que lo nombran NO cambian.</div>',
      async () => {
        const pw = await this._obtenerPwdAdmin('🔐 Contraseña de administrador');
        if (!pw) return;
        try {
          const r = await fetch(URL_BACKEND, {
            method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({ accion: 'eliminarVehiculo', indicativo: indicativo,
              adminEmail: this.usuario.email, adminPassword: this._adminPwdSession || '' })
          });
          const d = await r.json();
          if (!d.ok) throw new Error(d.error || 'No se pudo eliminar');
          this.toast(d.mensaje, 'exito');
          await this._cargarFlota(true);
          this._renderFlotaAdmin();
        } catch (e) { this.toast('Error: ' + e.message, 'error'); }
      });
  },

  /* ═══════════════ VISTA RUE (ordena un reporte como el formulario oficial) ═══════════════
     No automatiza el envío al RUE (se llena a mano en su plataforma): solo acomoda los
     datos del reporte en el orden del formulario, con un botón Copiar por campo. */
  async verVistaRUE(btn) {
    // Mismas fuentes que el botón Imprimir de al lado.
    const r = this._reporteAdminViendo || this.reporteActual;
    if (!r || !r.id) return this.toast('Abra primero un reporte', 'error');
    await this._conBloqueo(btn, 'Preparando...', async () => {
      try {
        const resp = await fetch(URL_BACKEND, {
          method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ accion: 'vistaRUE', id: r.id, adminEmail: this.usuario.email, adminPassword: this._adminPwdSession || '' })
        });
        const d = await resp.json();
        if (!d || !d.ok) return this.toast((d && d.error) || 'No se pudo preparar la vista', 'error');
        this._pintarVistaRUE(d);
        document.getElementById('modalRUE').classList.add('visible');
      } catch (e) {
        this.toast('Sin conexión: ' + e.message, 'error');
      }
    });
  },

  _pintarVistaRUE(d) {
    const esc = (v) => this._esc(v == null ? '' : String(v));
    let h = '';
    if (d.faltantes && d.faltantes.length) {
      h += '<div style="background:#fee2e2;color:#991b1b;padding:10px;border-radius:6px;margin-bottom:12px;font-size:13px;">'
         + '<b><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/></svg> Faltan datos que el RUE exige:</b><ul style="margin:6px 0 0 18px;">'
         + d.faltantes.map((f) => '<li>' + esc(f) + '</li>').join('') + '</ul></div>';
    }
    h += '<div style="background:#fff3e0;border-left:4px solid #e65100;padding:8px 10px;border-radius:4px;font-size:12px;margin-bottom:14px;">' + esc(d.advertencia) + '</div>';
    const bloque = (titulo, campos) => {
      let s = '<div style="font-weight:700;margin:14px 0 6px;">' + esc(titulo) + '</div>';
      campos.forEach((c) => {
        const alerta = c.aproximado
          ? '<div style="color:#92400e;font-size:11px;margin-top:3px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/></svg> ' + esc(c.nota || 'Verifique este dato.') + '</div>'
          : (c.nota ? '<div style="color:#666;font-size:11px;margin-top:3px;">' + esc(c.nota) + '</div>' : '');
        s += '<div style="display:flex;gap:8px;align-items:flex-start;padding:7px 0;border-bottom:1px solid #eee;">'
           + '<div style="flex:0 0 40%;font-size:12px;color:#444;">' + esc(c.campo)
           + (c.obligatorio ? ' <span style="color:#c00;">*</span>' : '') + '</div>'
           + '<div style="flex:1;font-size:13px;"><b>' + (c.valor ? esc(c.valor) : '<span style="color:#999;">(vacío)</span>') + '</b>' + alerta + '</div>'
           /* data-* en vez de meter el valor en el onclick: un texto con comillas o
              caracteres raros no rompe el HTML (invariante I10). */
           + '<button class="btn btn-secundario" style="padding:3px 8px;font-size:11px;" '
           + 'data-copiar="' + esc(c.valor) + '" onclick="app._copiarCampoRUE(this)">Copiar</button>'
           + '</div>';
      });
      return s;
    };
    h += bloque('1 · Nueva Emergencia', d.emergencia);
    h += bloque('2 · Nuevo Detalle Emergencia', d.detalle);
    // v6.20: recursos desplegados con su clase del RUE (solo si el reporte trae vehículos).
    if (d.recursos && d.recursos.length) h += bloque('3 · Recursos desplegados (clase para el RUE)', d.recursos);
    document.getElementById('modalRUECuerpo').innerHTML = h;
  },

  _copiarCampoRUE(btn) {
    const txt = btn.getAttribute('data-copiar') || '';
    const listo = () => { const o = btn.textContent; btn.textContent = 'Copiado'; setTimeout(() => { btn.textContent = o; }, 1200); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(listo).catch(() => this.toast('No se pudo copiar', 'error'));
    } else {
      // Respaldo para WebView antiguo del APK, donde clipboard puede no existir.
      const ta = document.createElement('textarea');
      ta.value = txt; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); listo(); } catch (e) { this.toast('No se pudo copiar', 'error'); }
      document.body.removeChild(ta);
    }
  },

  cerrarModalRUE() {
    document.getElementById('modalRUE').classList.remove('visible');
  },

  /* El papel se imprime con los datos oficiales del servidor: así nunca contradice lo que muestra el QR. */
  async _prepararImpresionVerificable(r, opciones) {
    const sinQr = (motivo) => ({ reporte: r, verificacion: { motivo } });
    if (opciones && opciones.sinVerificar) return sinQr(opciones.sinVerificar);
    if (!r.id || !r.consecutivo) return sinQr('El reporte aún no tiene número oficial.');
    if (r.estado && r.estado !== 'enviado') return sinQr('El reporte aún no se ha enviado al servidor.');
    if (!navigator.onLine) return sinQr('Se imprimió sin conexión.');
    const control = new AbortController();
    const fotosLocales = Array.isArray(r.fotos) ? r.fotos.filter(Boolean) : [];
    const temporizador = setTimeout(() => control.abort(), 45000);
    try {
      const resp = await fetch(URL_BACKEND, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ accion: 'emitirVerificacionReporte', idReporte: r.id, pase: this._pase || '', conFotos: fotosLocales.length === 0 }),
        signal: control.signal
      });
      const d = await resp.json();
      if (!d || d.ok !== true || !d.reporte || !d.distintivo || !d.huella) return sinQr('No se pudo confirmar con el servidor.');
      return {
        reporte: Object.assign({}, r, d.reporte, {
          fotos: fotosLocales.length ? fotosLocales : (d.reporte.fotos || []), firmas: r.firmas,
          firmaAfectadoURL: r.firmaAfectadoURL || d.reporte.firmaAfectadoURL, firmaComandanteURL: r.firmaComandanteURL || d.reporte.firmaComandanteURL,
          comandanteIncidente: d.reporte.comandanteIncidente || r.comandanteIncidente || ''
        }),
        verificacion: { distintivo: d.distintivo, huella: d.huella }
      };
    } catch (e) {
      return sinQr('No se pudo confirmar con el servidor.');
    } finally {
      clearTimeout(temporizador);
    }
  },

  async _imprimirReporteEnVentanaNueva(r, opciones) {
    const o = opciones || {};
    // opener nulo, NO 'noopener': con 'noopener' window.open devuelve null y la pestaña sale en blanco.
    const ventana = o.ventana || window.open('', '_blank', 'width=900,height=1200');
    if (!ventana) {
      this.toast('El navegador bloqueó la ventana emergente. Permita pop-ups e intente de nuevo.', 'error');
      return;
    }
    try { ventana.opener = null; } catch (e) {}
    try {
      ventana.document.open();
      ventana.document.write('<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Preparando reporte</title></head><body style="font-family:Arial,sans-serif;padding:32px">Preparando el reporte…</body></html>');
      ventana.document.close();
      const { reporte, verificacion } = await this._prepararImpresionVerificable(r, o);
      if (ventana.closed) return;
      const html = this.generarHTMLImpresion(reporte, verificacion);
      ventana.document.open();
      ventana.document.write(html);
      ventana.document.close();
      this._imprimirCuandoCarguenImagenes(ventana, 10000);
    } catch (e) {
      this.toast('Error al generar PDF: ' + e.message, 'error');
      console.error(e);
      try { ventana.close(); } catch (x) {}
    }
  },

  async sincronizarPendientes(silencioso = false) {
    if (!navigator.onLine) {
      if (!silencioso) this.toast('Sin conexión a internet', 'error');
      return;
    }
    if (!this.config.urlBackend) {
      if (!silencioso) this.toast('Configure la URL del backend primero', 'error');
      return;
    }
    if (this._subiendoPendientes) {
      if (!silencioso) this.toast('Ya se están enviando. Espere un momento.', 'info');
      return this._subiendoPendientes;
    }
    this._subiendoPendientes = this._subirPendientes(silencioso);
    try { await this._subiendoPendientes; } finally { this._subiendoPendientes = null; }
  },

  async _subirPendientes(silencioso) {
    const pendientes = (await DB.listarReportes()).filter(r => r.estado === 'pendiente');
    if (pendientes.length === 0) {
      if (!silencioso) this.toast('No hay reportes pendientes', 'exito');
      return;
    }
    let exitos = 0;
    this._rechazoEnvio = '';
    for (const p of pendientes) {
      const r = await DB.obtenerReporte(p.id);   // mientras se subían los anteriores pudo cambiar
      if (r && r.estado === 'pendiente' && await this.sincronizarReporte(r, true)) exitos++;
    }
    const n = pendientes.length, todos = exitos === n;
    if (exitos || !silencioso) {
      this.toast(todos ? (n === 1 ? 'Se envió el reporte pendiente' : 'Se enviaron los ' + n + ' reportes pendientes')
        : (exitos ? 'Se enviaron ' + exitos + ' de ' + n + '. ' : 'No se pudo enviar. ') + (this._rechazoEnvio ? 'El servidor respondió: ' + this._rechazoEnvio + '. ' : '') + 'Lo que falta sigue guardado en este teléfono y se reintenta solo.', todos ? 'exito' : 'error');
    }
    this.actualizarHome();
  },

  /* Con señal débil el teléfono no avisa que "volvió" la red. Se reintenta al regresar a la app y cada tres minutos;
     si no hay nada pendiente, no se conecta. */
  _reintentarSolo() {
    if (!navigator.onLine || !this.usuario || document.hidden || Date.now() - (this._ultimoReintento || 0) < 60000) return;
    this._ultimoReintento = Date.now();
    this.sincronizarPendientes(true).catch(() => {});
    this.sincronizarEDANPendientes(true).catch(() => {});
  },

  async reintentarEnvio(btn) {
    if (!this.reporteActual) return;
    if (!navigator.onLine) { this.toast('Sin conexión', 'error'); return; }
    // v5.84: bloqueo anti doble-toque + spinner "Enviando..." — antes el botón
    // no daba señal de vida y cada toque extra disparaba OTRO envío paralelo
    // del mismo reporte (origen de los duplicados).
    await this._conBloqueo(btn, 'Enviando...', async () => {
      const ok = await this.sincronizarReporte(this.reporteActual);
      this.toast(ok ? '✅ Reporte enviado' : 'No se pudo enviar. Sigue pendiente y se reintentará al volver la señal.', ok ? 'exito' : 'error');
      if (ok) this.verDetalle(this.reporteActual.id);
    });
  },

  // ==================== DETALLE ====================
  async verDetalle(id, sinIr) {
    const r = await DB.obtenerReporte(id);
    if (!r) return;
    this.reporteActual = r;
    const cont = document.getElementById('detalleContenido');
    const fecha = this._fechaHora24(r.fechaCreacion);
    const tipos = (r.clasificacion || []).join(', ') || '—';
    const fotosHTML = (r.fotos || []).map(f =>
      `<img src="${app._esc(f)}" style="width:100%; max-width:200px; border-radius: 8px; margin: 4px;">`
    ).join('');

    const recursosHTML = (r.recursos || []).map(rec => {
      const personalStr = (rec.personal && rec.personal.length)
        ? `<br><small><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c.7-4 3-6 6-6s5.3 2 6 6M15 15c3 0 5 2 5.5 5"/></svg> ${app._esc(rec.personal.join(', '))}</small>` : '';
      const cantStr = rec.cantidad && String(rec.cantidad) !== '1' ? ` (x${app._esc(rec.cantidad)})` : '';
      return `<li><strong>${app._esc(rec.recurso)}</strong>${cantStr} ${rec.codigo ? '— ' + app._esc(rec.codigo) : ''} ${rec.responsable ? '— ' + app._esc(rec.responsable) : ''}${personalStr}</li>`;
    }).join('');

    cont.innerHTML = `
      <div class="config-card">
        <h3>${this._esc(r.consecutivo || 'Sin consecutivo')}</h3>
        <p style="font-size: 12px; color: var(--gris-texto); margin-bottom: 12px;">
          <span class="badge ${this._esc(r.estado)}">${this.etiquetaEstado(r.estado)}</span>
          ${fecha}
        </p>
        <p><strong>Tipo:</strong> ${app._pictoSvg(r.clasificacion)} ${app._esc(tipos)}</p>
        <p><strong>Dirección:</strong> ${app._esc(r.direccion || '—')}</p>
        <p><strong>Barrio:</strong> ${app._esc(r.barrio || '—')}</p>
        ${r.gps ? `<p><strong>GPS:</strong> ${r.gps.lat.toFixed(6)}, ${r.gps.lng.toFixed(6)} ${r.gpsManual ? '(manual)' : ''}</p>` : ''}
        <p><strong>Narrativa:</strong> ${app._esc(r.narrativa || '—')}</p>
        ${r.operador ? `<p style="font-size:12px; color: var(--gris-texto); margin-top:8px;"><strong>Reporte realizado por:</strong> ${app._esc(r.operador)} ${r.operadorGrado ? '(' + app._esc(r.operadorGrado) + ')' : ''}</p>` : ''}
      </div>
      ${recursosHTML ? `<div class="config-card"><h3>Recursos</h3><ul style="padding-left: 20px;">${recursosHTML}</ul></div>` : ''}
      <div class="config-card">
        <h3>Diagnóstico</h3>
        <p>Muertos: ${r.muertos||0} · Heridos: ${r.heridos||0} · Desaparecidos: ${r.desaparecidos||0}</p>
        <p>Personas afectadas: ${r.personasAfectadas||0} · Familias: ${r.familiasAfectadas||0}</p>
      </div>
      ${r.fotos && r.fotos.length ? `<div class="config-card"><h3>Fotografías (${r.fotos.length})</h3>${fotosHTML}</div>` : ''}
      <div class="config-card">
        <h3>${this._firmaLlena(r) ? 'Quien llenó el reporte' : 'Comandante'}</h3>
        <p>${app._esc(r.comandanteNombre || '—')} ${r.comandanteGrado ? `(${app._esc(r.comandanteGrado)})` : ''}</p>
        ${r.comandanteIncidente ? `<p><strong>Comandante de incidente:</strong> ${app._esc(r.comandanteIncidente)}</p>` : ''}
      </div>
    `;

    this._avisosDetalle(r, cont);
    document.getElementById('btnReintentarEnvio').style.display =
      r.estado === 'pendiente' ? 'inline-flex' : 'none';

    // === REGLA 24 HORAS ===
    // El bombero solo puede editar/eliminar su reporte durante las
    // primeras 24 horas después de creado. Pasado ese plazo, solo el
    // administrador (desde el Panel Admin) puede modificarlo.
    const btnEdit = document.getElementById('btnEditarDetalle');
    const btnDel  = document.getElementById('btnEliminarDetalle');
    const puede = r.estado === 'eliminado' ? { permitido: true } : this.puedeEditarReporte(r);

    if (btnEdit && btnDel) {
      if (puede.permitido) {
        btnEdit.style.display = r.estado === 'eliminado' ? 'none' : '';
        btnDel.style.display = '';
        btnEdit.disabled = false;
        btnDel.disabled = false;
        btnEdit.title = '';
        btnDel.title = '';
      } else {
        // Bombero NO-admin con reporte >24h: ocultar acciones destructivas
        btnEdit.style.display = 'none';
        btnDel.style.display = 'none';
        btnEdit.disabled = true;
        btnDel.disabled = true;
      }
    }

    // Banner amarillo visible cuando el reporte ya pasó las 24h y NO es admin
    // (también muestra ventana restante cuando aún se puede editar pero está cerca del límite).
    if (!puede.permitido) {
      const banner = document.createElement('div');
      banner.style.cssText = 'margin:0 0 12px 0;padding:12px 14px;background:#fff3cd;border:1px solid #f0b800;border-left:4px solid #f0b800;border-radius:6px;color:#5a4500;font-size:13px;line-height:1.5;';
      banner.innerHTML = `
        <strong><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg> Reporte protegido (más de 24 horas)</strong><br>
        Este reporte ya no puede ser modificado ni eliminado por usted.
        Si necesita corregir información, <strong>comuníquese con el administrador</strong>
        del Cuerpo de Bomberos para que realice el cambio desde el Panel Admin.
      `;
      cont.insertBefore(banner, cont.firstChild);
    } else if (puede.horas && puede.horas > 20 && !this.esAdmin()) {
      // Aviso amistoso cuando se acerca el límite (faltan menos de 4h)
      const horasRest = (24 - puede.horas).toFixed(1);
      const banner = document.createElement('div');
      banner.style.cssText = 'margin:0 0 12px 0;padding:10px 12px;background:#fef3c7;border-left:4px solid #f0b800;border-radius:6px;color:#5a4500;font-size:12px;';
      banner.innerHTML = `<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><path d="M12 7v6l4 2"/></svg> <strong>Quedan ~${horasRest} horas</strong> para editar este reporte. Después solo el administrador podrá modificarlo.`;
      cont.insertBefore(banner, cont.firstChild);
    }

    if (sinIr) return;
    this.irA('pantallaDetalle');
    this._refrescarAbierto(r).catch(() => {});
  },

  // Lo que la persona debe saber antes de tocar los botones del detalle.
  _avisosDetalle(r, cont) {
    const avisos = [], n = (r.numFotos || 0) - (r.fotos || []).length;
    if (r.estado === 'eliminado') avisos.push('El administrador eliminó este reporte del sistema. Aquí queda solo la copia de este teléfono: con Eliminar la quita.');
    else if (r._edicion && this.puedeEditarReporte(r).permitido) avisos.push('Tiene cambios sin enviar, del ' + this._punto(this._fechaHora(r._edicion.fecha)) + ' Toque Editar para seguir.');
    if (n > 0) avisos.push(n === 1 ? 'Hay una foto guardada en el servidor que no está en este teléfono.' : 'Hay ' + n + ' fotos guardadas en el servidor que no están en este teléfono.');
    if (avisos.length) cont.insertAdjacentHTML('afterbegin', avisos.map(t => '<div class="aviso-ambar">' + this._esc(t) + '</div>').join(''));
  },

  // Política de edición: admin SIEMPRE puede; bombero solo durante las
  // primeras 24h desde fechaCreacion. Devuelve { permitido, razon, horas }.
  puedeEditarReporte(r) {
    if (this.esAdmin()) return { permitido: true, razon: 'admin' };
    if (!r || !r.fechaCreacion) return { permitido: true, razon: 'sin fecha' };
    // Los borradores siempre son editables (la restricción aplica solo a reportes enviados)
    // (uno que lleva días sin señal para salir tampoco está enviado: se puede corregir antes de que suba)
    if (!r.consecutivo && r.estado !== 'enviado') return { permitido: true, razon: 'borrador' };
    const creado = new Date(r.fechaCreacion);
    if (isNaN(creado.getTime())) return { permitido: true, razon: 'fecha inválida' };
    const horas = (Date.now() - creado.getTime()) / 36e5;
    if (horas <= 24) return { permitido: true, razon: 'dentro de 24h', horas };
    return {
      permitido: false,
      razon: `Han pasado ${Math.floor(horas)} horas desde la creación. ` +
             `Solo el administrador puede modificar reportes con más de 24 horas. ` +
             `Si necesita corregir información, comuníquese con el administrador.`,
      horas
    };
  },

  async editarReporte(btn) {
    if (!this.reporteActual) return;
    const puede = this.puedeEditarReporte(this.reporteActual);
    if (!puede.permitido) {
      this.toast(puede.razon, 'error');
      return;
    }
    await this._conBloqueo(btn, 'Abriendo…', () => this._abrirParaCorregir(this.reporteActual));
  },

  /* Un reporte ya enviado se corrige sobre la versión del servidor: la copia del teléfono puede estar vieja o venir sin
     vehículos ni personal, y al guardarla se borraba lo que había allá. */
  async _abrirParaCorregir(abierto) {
    if (this._syncEnCurso && this._syncEnCurso.has(abierto.id)) { this.toast('Este reporte se está enviando. Espere un momento y vuelva a tocar.', 'info'); return; }
    let r = await DB.obtenerReporte(abierto.id) || abierto;
    if (r.estado === 'enviado') {
      const d = navigator.onLine ? await this._pedirMiReporte(r.id) : null;
      if (d && d.ok && !d.reporte) {
        await this._marcarEliminado(r);
        this.toast('El administrador eliminó este reporte: ya no se puede corregir.', 'error');
        await this.verDetalle(r.id, true);
        return;
      }
      if (d && d.reporte) { r = this._unirConServidor(r, d.reporte); await DB.guardarReporte(r); }
      if (r.recursos === undefined || (r._hidratadoServidor && !r.auxCompletos)) {
        this.toast('Este teléfono no tiene el reporte completo. Para corregirlo sin borrar datos se necesita internet: intente otra vez cuando tenga señal.', 'error');
        return;
      }
      if (!d) this.toast('Sin respuesta del servidor: se abre la copia de este teléfono.', 'info');
    }
    const numero = r.consecutivo || '', nuevas = r.fotosNuevas || [], fn = r.firmasNuevas || {}, f = r.firmas || {};
    const antes = numero ? { fotos: new Set((r.fotos || []).filter(x => !nuevas.includes(x))), firmas: { afectado: fn.afectado ? '' : f.afectado, comandante: fn.comandante ? '' : f.comandante } } : null;
    const pend = r._edicion;
    delete r._edicion;
    let seguir = false;
    if (pend && pend.datos) {
      seguir = await this._confirmarAsync('<b>Tiene cambios sin enviar de este reporte</b><br><br>Los escribió el ' + this._esc(this._punto(this._fechaHora(pend.fecha))) + ' ¿Seguir con esos cambios?', 'Seguir', 'Empezar de nuevo');
      if (seguir) r = Object.assign({}, r, pend.datos, { estado: r.estado, consecutivo: numero, numFotos: r.numFotos, auxCompletos: r.auxCompletos, _hidratadoServidor: r._hidratadoServidor });
      else await DB.guardarReporte(r);
      delete r._edicion;
    }
    this._dejarEdicionAdmin();
    this._soltarEdicion();
    this.reporteActual = r;
    // Marcar que esta sesión del formulario es una EDICIÓN de un reporte que ya está en el servidor, para que al pulsar
    // "Enviar" el cliente mande _actualizar:true. Un borrador que nunca se envió no lo es.
    this._esEdicionReporteExistente = !!numero;
    this._idReporteEditandoBombero = r.id;
    this._consecutivoOriginalBombero = numero;
    this._edicionAparte = r.estado === 'borrador' ? '' : r.id;
    this._mediosAntes = antes;
    this._fotosServidor = antes ? Math.max(0, (r.numFotos || 0) - antes.fotos.size) : 0;

    this.cargarEnFormulario(r);
    this.fotosTemp = [...(r.fotos || []), null, null, null, null, null, null].slice(0, 6);
    this._pintarFotosYa();
    this.irA('pantallaForm');
    this._edicionBase = seguir ? '' : this._textoEdicion(this.leerFormulario());
  },

  _soltarEdicion() {
    this._esEdicionReporteExistente = false;
    this._idReporteEditandoBombero = null;
    this._consecutivoOriginalBombero = '';
    this._edicionAparte = ''; this._edicionBase = '';
    this._mediosAntes = null; this._fotosServidor = 0;
    this._pintarFotosYa();
  },

  /* Apaga el editor de administrador. Al salir con Atrás quedaba encendido, y el siguiente incidente nuevo se guardaba
     encima del reporte viejo. */
  _dejarEdicionAdmin() {
    if (!this._modoEdicionAdmin) return;
    this._modoEdicionAdmin = false; this._reporteAdminEditando = null; this._reporteAdminOriginalId = null; this._adminMedios = null;
    this._aplicarUIEdicionAdmin(false);
  },

  _textoEdicion(r) {
    const c = Object.assign({}, r);
    ['fechaModificacion', '_pasos', '_edicion', 'operador', 'operadorEmail', 'operadorGrado', 'operadorCC', 'operadorTel', 'totalPersonal'].forEach(k => delete c[k]);
    c.fotos = (r.fotos || []).map(f => f.length + f.slice(-24));
    c.firmas = ['afectado', 'comandante'].map(k => String((r.firmas || {})[k] || '').length);
    return JSON.stringify(c);
  },

  // Corregir sin haber enviado: los cambios van aparte. El reporte sigue "Enviado" (antes pasaba a borrador y perdía el límite de 24 horas).
  async _guardarEdicion(r) {
    const base = await DB.obtenerReporte(r.id);
    if (!base) return;
    const datos = Object.assign({}, r);
    delete datos._edicion;
    base._edicion = { fecha: new Date().toISOString(), datos };
    await DB.guardarReporte(base);
  },

  _formVacio() {
    const v = id => String((document.getElementById(id) || {}).value || '').trim();
    return !['f_narrativa', 'f_direccion', 'f_barrio', 'f_condiciones', 'f_reporta_nombre', 'f_reporta_tel', 'f_acciones', 'f_afectado_nombre'].some(v)
      && !document.querySelector('[data-grupo="clasificacion"]:checked') && !this.fotosTemp.some(Boolean) && !this.leerRecursos().length;
  },

  // Fotos y firmas que se agregaron al corregir: son las únicas que se suben otra vez.
  _mediosNuevos(r, previo) {
    const a = this._mediosAntes || { fotos: new Set((previo || {}).fotos || []), firmas: (previo || {}).firmas || {} }, f = r.firmas || {};
    const nueva = k => (/^data:/.test(f[k] || '') && f[k] !== a.firmas[k]) ? f[k] : '';
    return { fotosNuevas: (r.fotos || []).filter(x => /^data:/.test(x) && !a.fotos.has(x)), firmasNuevas: { afectado: nueva('afectado'), comandante: nueva('comandante') } };
  },

  _pintarFotosYa() {
    const p = document.getElementById('fotosYa'), n = this._fotosServidor || 0;
    if (!p) return;
    p.hidden = !n;
    p.textContent = n ? 'Este reporte ya tiene ' + n + (n === 1 ? ' foto guardada' : ' fotos guardadas') + ' en el servidor. ' + (n < 6 ? 'Puede agregar hasta ' + (6 - n) + ' en total.' : 'No caben más.') : '';
  },

  _fechaHora(f) {
    const d = new Date(f);
    return isNaN(d) ? '' : this._fechaCorta(this.fechaLocalISO(d)) + ', ' + this._hora24(this.fechaLocalISO(d).slice(11, 16));
  },

  async confirmarEliminar(btn) {
    const r = this.reporteActual;
    if (!r) return;
    const soloAqui = r.estado === 'eliminado' || (r.estado === 'borrador' && !r.consecutivo);
    const puede = soloAqui ? { permitido: true } : this.puedeEditarReporte(r);
    if (!puede.permitido) {
      this.toast(puede.razon, 'error');
      return;
    }
    if (this._syncEnCurso && this._syncEnCurso.has(r.id)) { this.toast('Este reporte se está enviando. Espere un momento y vuelva a tocar.', 'info'); return; }
    if (!soloAqui && r.consecutivo && !navigator.onLine) { this.toast('Sin internet no se puede eliminar un reporte ya enviado. Intente cuando tenga señal.', 'error'); return; }
    const ok = await this.confirmar('Eliminar reporte', r.consecutivo && !soloAqui
      ? 'Se elimina el reporte ' + r.consecutivo + ' del sistema, con sus fotos y con la participación de los bomberos. No se puede deshacer. ¿Eliminar?'
      : '¿Seguro que desea eliminar este reporte de este teléfono? No se puede deshacer.');
    if (!ok) return;
    await this._conBloqueo(btn, 'Eliminando…', async () => {
      if (!soloAqui && navigator.onLine) {
        const datos = { accion: 'eliminarReporte', idReporte: r.id, email: this.usuario.email };
        if (this.esAdmin() && !((Date.now() - new Date(r.fechaCreacion).getTime()) / 36e5 <= 24)) {   // pasadas 24 horas, solo con contraseña
          const pwd = await this._obtenerPwdAdmin('Escriba la contraseña de administrador para eliminar este reporte');
          if (!pwd) return;
          datos.adminEmail = this.usuario.email; datos.adminPassword = pwd;
        }
        let d = null;
        try { d = await this._pedir(datos, 60000); } catch (e) {}
        const listo = d && (d.ok || /no encontrado|no hay reportes/i.test(d.error || ''));
        if (!listo && (d || r.consecutivo)) {
          this.toast(d ? 'No se eliminó: ' + (d.error || 'error desconocido') : 'No hubo respuesta del servidor. El reporte sigue ahí: intente otra vez.', 'error');
          return;
        }
      }
      await DB.eliminarReporte(r.id);
      this.toast(soloAqui ? 'Se quitó de este teléfono' : 'Reporte eliminado', 'exito');
      this.irA('pantallaHome');
    });
  },

  // ==================== IMPRESIÓN PDF ====================
  async imprimirReporte() {
    if (!this.reporteActual) return;
    await this._imprimirReporteEnVentanaNueva(this.reporteActual);
  },

  _docInst() {
    return {
      nombre: 'Cuerpo de Bomberos Voluntarios de Inírida',
      lugar: 'Guainía, Colombia · Abnegación y Disciplina',
      legal: ['Personería Jurídica N.º 3561 del 5 de agosto de 1976', 'NIT 843000056-0', 'Tel. ' + TELEFONO_ESTACION, 'Calle 15 N.º 5-07, Zona Indígena'],
      verificar: 'https://reporteemergenciascbvi-lang.github.io/bomberos-inirida-app/verificar.html',
      credito: 'App desarrollada por ' + CREDITO_AUTOR.nombre + ' · ' + CREDITO_AUTOR.cuerpo
    };
  },

  /* Las letras de la app (Barlow y Oswald) ya están incrustadas: se reusan para que el papel tenga la identidad de la app. */
  _docFuentes() {
    let css = '';
    try {
      Array.from(document.styleSheets || []).forEach(hoja => {
        let reglas = [];
        try { reglas = Array.from(hoja.cssRules || []); } catch (e) {}
        reglas.forEach(r => { if (r.type === 5) css += r.cssText; });
      });
    } catch (e) {}
    return css;
  },

  _docCss() {
    return this._docFuentes() + `
  @page { size: letter; margin: 0; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  html { background: #fff; }
  html, body { margin: 0; padding: 0; -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }
  body { font-family: 'Barlow', Arial, Helvetica, sans-serif; font-size: 9.6pt; line-height: 1.32; color: #1c2433; }
  svg.ui-icon { width: 1em; height: 1em; vertical-align: -.12em; stroke-width: 2; }
  .doc-flujo { width: 100%; border-collapse: collapse; }
  .doc-flujo > thead > tr > td, .doc-flujo > tfoot > tr > td, .doc-flujo > tbody > tr > td { padding: 0; border: 0; }
  .doc-esp-sup { height: 11.5mm; } .doc-esp-inf { height: 16mm; }
  .doc-contenido { padding: 0 12mm; }
  .doc-cinta { position: fixed; top: 6.5mm; left: 12mm; right: 12mm; height: 2.8mm; background: repeating-linear-gradient(135deg, #d81f27 0 7pt, #f2c21a 7pt 14pt); }
  .doc-pie { position: fixed; left: 12mm; right: 12mm; bottom: 6.5mm; padding-top: 2.5pt; border-top: 1.2pt solid #16223f; font-size: 6.8pt; line-height: 1.3; color: #566074; display: flex; justify-content: space-between; gap: 12pt; }
  .doc-pie b { color: #16223f; font-weight: 700; }
  .doc-pie span:last-child { text-align: right; white-space: nowrap; }
  .doc-mem { display: flex; align-items: center; gap: 10pt; background: #16223f; color: #fff; padding: 7pt 11pt; }
  .doc-mem .esc { flex: none; width: 46pt; height: 46pt; padding: 3pt; background: #fff; border-radius: 7pt; }
  .doc-mem .esc img { width: 100%; height: 100%; object-fit: contain; display: block; }
  .doc-mem .n { flex: 1; min-width: 0; }
  .doc-mem .i { font-family: 'Oswald', 'Arial Narrow', Arial, sans-serif; font-weight: 600; font-size: 14.5pt; line-height: 1.12; text-transform: uppercase; letter-spacing: .01em; }
  .doc-mem .l { font-size: 8.6pt; font-weight: 600; color: #f2c21a; margin-top: 1.5pt; }
  .doc-mem .le { font-size: 6.9pt; color: #c6cede; margin-top: 1.5pt; }
  .doc-mem .num { flex: none; max-width: 165pt; text-align: right; }
  .doc-mem .num small { display: block; font-size: 7pt; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: #f2c21a; }
  .doc-mem .num b { display: block; font-family: 'Oswald', 'Arial Narrow', Arial, sans-serif; font-weight: 600; font-size: 15pt; line-height: 1.15; }
  .doc-h1 { font-family: 'Oswald', 'Arial Narrow', Arial, sans-serif; font-weight: 600; font-size: 13pt; letter-spacing: .03em; text-transform: uppercase; color: #16223f; margin: 8pt 0 1pt; }
  .doc-intro { font-size: 8.8pt; color: #566074; margin: 0 0 5pt; }
  .doc-tarjeta { display: flex; gap: 11pt; align-items: stretch; margin: 6pt 0 2pt; break-inside: avoid; page-break-inside: avoid; }
  .doc-tarjeta .ev { flex: 1; min-width: 0; border-left: 4pt solid #d81f27; padding: 1pt 0 1pt 9pt; }
  .doc-tarjeta .rot { font-size: 7.2pt; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: #566074; }
  .doc-tarjeta .t { font-family: 'Oswald', 'Arial Narrow', Arial, sans-serif; font-weight: 600; font-size: 24pt; line-height: 1.08; text-transform: uppercase; color: #16223f; margin: 1pt 0 3pt; }
  .doc-tarjeta .t.largo { font-size: 16pt; }
  .doc-tarjeta .sub { font-size: 10pt; font-weight: 600; }
  .doc-verif { flex: none; width: 92pt; border: 1pt solid #16223f; text-align: center; padding: 3pt 3pt 4pt; }
  .doc-qr { width: 84pt; height: 84pt; display: block; margin: 0 auto; }
  .doc-verif small { display: block; font-size: 6.6pt; font-weight: 700; line-height: 1.2; color: #16223f; }
  .doc-verif.sin { border: 1.2pt dashed #a35a00; background: #fff8e8; padding: 7pt 6pt; display: flex; flex-direction: column; justify-content: center; }
  .doc-verif.sin b { font-family: 'Oswald', 'Arial Narrow', Arial, sans-serif; font-weight: 600; font-size: 11pt; line-height: 1.12; text-transform: uppercase; color: #8a4b00; }
  .doc-verif.sin small { color: #8a4b00; font-weight: 600; margin-top: 3pt; }
  .doc-linea { display: grid; grid-template-columns: repeat(4, 1fr); margin: 9pt 0 3pt; border-top: 2pt solid #16223f; break-inside: avoid; page-break-inside: avoid; }
  .doc-linea .p { position: relative; padding: 5pt 5pt 0 0; }
  .doc-linea .p::before { content: ""; position: absolute; left: 0; top: -5pt; width: 8pt; height: 8pt; border-radius: 50%; background: #d81f27; border: 1.5pt solid #fff; }
  .doc-linea small { display: block; font-size: 7pt; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: #566074; }
  .doc-linea b { display: block; font-weight: 700; font-size: 9pt; }
  .doc-linea em { display: block; font-style: normal; font-weight: 600; font-size: 7.6pt; color: #b0151c; }
  .doc-s { display: grid; grid-template-columns: 25mm minmax(0, 1fr); column-gap: 4.5mm; border-top: .8pt solid #16223f; padding: 4pt 0 5.5pt; break-inside: avoid; page-break-inside: avoid; }
  .doc-s.parte { break-inside: auto; page-break-inside: auto; }
  .doc-s > .r .n { display: block; font-family: 'Oswald', 'Arial Narrow', Arial, sans-serif; font-weight: 600; font-size: 13pt; line-height: 1; color: #d81f27; }
  .doc-s > .r h2 { font-size: 7.4pt; font-weight: 700; line-height: 1.18; letter-spacing: .04em; text-transform: uppercase; color: #16223f; margin: 2pt 0 0; }
  .doc-s > .c { min-width: 0; }
  .doc-kv { display: grid; grid-template-columns: 1fr 1fr; gap: 3.5pt 14pt; }
  .doc-f { min-width: 0; overflow-wrap: anywhere; }
  .doc-f.ancho { grid-column: 1 / -1; }
  .doc-f > b { display: block; font-size: 6.9pt; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; color: #566074; }
  .doc-rot { font-size: 6.9pt; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; color: #566074; margin-top: 3pt; }
  .doc-rot:first-child { margin-top: 0; }
  .doc-txt { white-space: pre-wrap; overflow-wrap: anywhere; }
  .doc-marcas { list-style: none; margin: 0 0 3pt; padding: 0; display: flex; flex-wrap: wrap; gap: 3pt; }
  .doc-marcas li { background: #16223f; color: #fff; font-size: 8.4pt; font-weight: 600; padding: 1.5pt 6pt; border-radius: 3pt; }
  .doc-nota { font-size: 7.6pt; color: #566074; margin: 3pt 0 0; }
  .doc-vacio { font-size: 8.6pt; color: #566074; margin: 2pt 0; }
  .doc-cifras { display: flex; flex-wrap: wrap; gap: 3pt 16pt; margin-bottom: 4pt; }
  .doc-cifra b { font-family: 'Oswald', 'Arial Narrow', Arial, sans-serif; font-weight: 600; font-size: 15pt; line-height: 1.1; color: #b0151c; margin-right: 3pt; }
  .doc-cifra span { font-size: 8.2pt; font-weight: 600; }
  .doc-contenido table { width: 100%; border-collapse: collapse; font-size: 8.8pt; margin: 0 0 4pt; }
  .doc-contenido th { text-align: left; font-size: 6.9pt; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; color: #fff; background: #16223f; padding: 2pt 5pt; vertical-align: bottom; }
  .doc-contenido td { padding: 2.5pt 5pt; border-bottom: .45pt solid #cbd2de; vertical-align: top; overflow-wrap: anywhere; }
  .doc-contenido tr { break-inside: avoid; page-break-inside: avoid; }
  .doc-contenido thead { display: table-header-group; }
  .doc-contenido img { max-width: 100%; }
  .doc-contenido section > h2, .doc-contenido h2.sec { font-family: 'Oswald', 'Arial Narrow', Arial, sans-serif; font-weight: 600; font-size: 11pt; letter-spacing: .02em; text-transform: uppercase; color: #16223f; margin: 9pt 0 3pt; padding-top: 3pt; border-top: .8pt solid #16223f; break-after: avoid; page-break-after: avoid; }
  .doc-sinnov { font-size: 8pt; color: #566074; border-top: .8pt solid #16223f; padding: 4pt 0 5pt; margin: 0; }
  .doc-sinnov b { color: #16223f; }
  .doc-firmas { display: grid; grid-template-columns: 1fr 1fr; column-gap: 16pt; break-inside: avoid; page-break-inside: avoid; }
  .doc-firmas.tres { grid-template-columns: 1fr 1fr 1fr; }
  .doc-firma .esp { height: 38pt; display: flex; align-items: flex-end; justify-content: center; }
  .doc-firma .esp img { max-height: 36pt; max-width: 100%; }
  .doc-firma .ln { border-top: .8pt solid #16223f; padding-top: 2.5pt; }
  .doc-firma .ln b { display: block; font-weight: 700; font-size: 9pt; }
  .doc-firma .ln span { font-size: 7.6pt; color: #566074; }
  .doc-cierre { font-size: 7.2pt; color: #566074; margin: 4pt 0 0; }
  .doc-autentica { margin-top: 5pt; padding: 5pt 8pt; background: #eef1f6; border-left: 4pt solid #f2c21a; font-size: 8pt; break-inside: avoid; page-break-inside: avoid; }
  .doc-autentica .codes { display: flex; flex-wrap: wrap; gap: 2pt 14pt; margin-bottom: 2pt; }
  .doc-autentica .codes span { font-size: 7pt; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; color: #566074; }
  .doc-autentica .codes b { font-family: 'Oswald', 'Arial Narrow', Arial, sans-serif; font-weight: 600; font-size: 10.5pt; color: #16223f; letter-spacing: .03em; text-transform: none; margin-left: 3pt; }
  .doc-autentica.sin { background: #fff8e8; border-left-color: #a35a00; color: #6b3a00; font-weight: 600; }
  .doc-anexo { break-before: page; page-break-before: always; }
  .doc-anexo .cab { display: flex; align-items: center; justify-content: space-between; gap: 8pt; background: #16223f; color: #fff; padding: 5pt 10pt; }
  .doc-anexo .cab div b { display: block; font-family: 'Oswald', 'Arial Narrow', Arial, sans-serif; font-weight: 600; font-size: 12pt; text-transform: uppercase; }
  .doc-anexo .cab div { font-size: 7.6pt; color: #c6cede; }
  .doc-anexo .cab > b { font-family: 'Oswald', 'Arial Narrow', Arial, sans-serif; font-weight: 600; font-size: 12pt; }
  .doc-fotos { display: grid; grid-template-columns: 1fr 1fr; gap: 6pt; margin-top: 7pt; }
  .doc-foto { margin: 0; height: 76mm; display: flex; flex-direction: column; background: #f4f6f9; break-inside: avoid; page-break-inside: avoid; }
  .doc-foto img { flex: 1; min-height: 0; width: 100%; object-fit: contain; display: block; }
  .doc-foto figcaption { flex: none; font-size: 7.4pt; font-weight: 700; color: #fff; background: #16223f; padding: 1.5pt 6pt; }
  .fotos { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7pt; margin: 4pt 0; }
  .fotos > div { break-inside: avoid; page-break-inside: avoid; }
  .fotos p { margin: 0 0 2pt; }
  .fotos img { display: block; width: 100%; height: 120pt; object-fit: contain; background: #f4f6f9; border: 0 !important; }
  .stats { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 5pt; margin: 6pt 0; }
  .stat { padding: 5pt 7pt; background: #eef1f6; border-left: 3pt solid #d81f27; }
  .stat .num { font-family: 'Oswald', 'Arial Narrow', Arial, sans-serif; font-weight: 600; font-size: 17pt; line-height: 1.1; color: #16223f; }
  .stat .lbl { font-size: 7.2pt; font-weight: 600; color: #566074; }
  .alerta { color: #b0151c; font-weight: 700; font-size: 8pt; }
  .ficha { padding: 6pt 0; border-top: .8pt solid #16223f; break-inside: avoid; page-break-inside: avoid; }
  .ficha-header { display: flex; justify-content: space-between; gap: 10pt; }
  .ficha .nombre { font-family: 'Oswald', 'Arial Narrow', Arial, sans-serif; font-weight: 600; font-size: 12pt; color: #16223f; }
  .ficha .pts { font-family: 'Oswald', 'Arial Narrow', Arial, sans-serif; font-weight: 600; font-size: 15pt; color: #b0151c; }
  .ficha .grid { display: flex; gap: 18pt; margin: 3pt 0; }
  .ficha .item { display: flex; align-items: baseline; gap: 4pt; }
  .ficha .item .num { font-family: 'Oswald', 'Arial Narrow', Arial, sans-serif; font-weight: 600; font-size: 13pt; color: #16223f !important; }
  .ficha .item .lbl { font-size: 8pt; font-weight: 600; color: #566074; }
  .persona { font-family: 'Oswald', 'Arial Narrow', Arial, sans-serif; font-weight: 600; font-size: 15pt; color: #16223f; margin: 2pt 0 1pt; }
  .datos { display: flex; gap: 16pt; flex-wrap: wrap; font-size: 9pt; }
  .resumen { display: flex; gap: 5pt; flex-wrap: wrap; margin: 7pt 0; }
  .total { flex: 1; min-width: 95pt; padding: 5pt 7pt; background: #eef1f6; border-left: 3pt solid #d81f27; font-size: 7.4pt; font-weight: 600; color: #566074; }
  .total strong { display: block; font-family: 'Oswald', 'Arial Narrow', Arial, sans-serif; font-weight: 600; font-size: 16pt; line-height: 1.15; color: #16223f; }
  .total.paga { border-left-color: #566074; }
  td.num { text-align: right; white-space: nowrap; }
  .vacio { font-size: 8.6pt; color: #566074; margin: 2pt 0; }
  .nota { font-size: 7.6pt; color: #566074; margin: 2pt 0; }
  @media screen {
    body { background: #e7eaf0; }
    .doc-flujo { display: block; max-width: 216mm; margin: 0 auto; background: #fff; }
    .doc-flujo > thead, .doc-flujo > tfoot { display: none; }
    .doc-flujo > tbody, .doc-flujo > tbody > tr, .doc-flujo > tbody > tr > td { display: block; }
    .doc-contenido { padding: 12px; }
    .doc-cinta, .doc-pie { display: none; }
    .doc-mem, .doc-tarjeta { flex-wrap: wrap; }
    .doc-kv { grid-template-columns: minmax(0, 1fr); }
    .doc-linea { grid-template-columns: 1fr 1fr; row-gap: 8px; }
    .doc-s { grid-template-columns: minmax(0, 1fr); row-gap: 4px; }
    .doc-firmas, .doc-firmas.tres, .doc-fotos { grid-template-columns: minmax(0, 1fr); row-gap: 8px; }
    .doc-contenido table { display: block; overflow-x: auto; }
    .stats { grid-auto-flow: row; grid-template-columns: 1fr 1fr; }
    .doc-foto { height: auto; } .doc-foto img { height: auto; }
  }`;
  },

  _docSeccion(n, titulo, html, clase) {
    return `<section class="doc-s ${clase || ''}"><div class="r">${n ? `<span class="n">${String(n).padStart(2, '0')}</span>` : ''}<h2>${app._esc(titulo)}</h2></div><div class="c">${html}</div></section>`;
  },

  _docVacio(valor) {
    return valor === null || valor === undefined || String(valor).trim() === '';
  },

  _docCampo(rotulo, valor, opciones) {
    if (this._docVacio(valor)) return '';
    return `<div class="doc-f${opciones && opciones.ancho ? ' ancho' : ''}"><b>${app._esc(rotulo)}</b><span>${app._esc(valor)}</span></div>`;
  },

  _docTexto(rotulo, valor) {
    if (this._docVacio(valor)) return '';
    return `<div class="doc-rot">${app._esc(rotulo)}</div><div class="doc-txt">${app._esc(valor)}</div>`;
  },

  _docEnvolver(o) {
    const I = this._docInst();
    const logo = app._esc(this._logoImpresion());
    const generado = this._fechaHora24(new Date(), 'corta');
    return `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${app._esc(o.titulo)}</title><style>${this._docCss()}${o.css || ''}</style></head><body>
<div class="doc-cinta" aria-hidden="true"></div>
<div class="doc-pie"><span><b>${app._esc(o.numero || '')}</b>${o.huella ? ' · Huella <b>' + app._esc(o.huella) + '</b>' : ''} · ${app._esc(o.pie || 'Documento bajo Ley 1575 de 2012 y Ley 1581 de 2012.')}<br>${app._esc(I.credito)}</span><span>Generado<br>${app._esc(generado)}</span></div>
<table class="doc-flujo"><thead><tr><td><div class="doc-esp-sup"></div></td></tr></thead><tfoot><tr><td><div class="doc-esp-inf"></div></td></tr></tfoot><tbody><tr><td><div class="doc-contenido">
<header class="doc-mem">${logo ? `<div class="esc"><img src="${logo}" alt=""></div>` : ''}<div class="n"><div class="i">${app._esc(I.nombre)}</div><div class="l">${app._esc(I.lugar)}</div>${I.legal.length ? `<div class="le">${app._esc(I.legal.join(' · '))}</div>` : ''}</div><div class="num"><small>${app._esc(o.rotulo || '')}</small><b>${app._esc(o.numero || '—')}</b></div></header>
<h1 class="doc-h1">${app._esc(o.documento)}</h1>
${o.intro ? `<p class="doc-intro">${app._esc(o.intro)}</p>` : ''}
${o.cuerpo}
</div></td></tr></tbody></table>
</body></html>`;
  },

  _docLapso(desde, hasta) {
    const a = new Date(desde).getTime(), b = new Date(hasta).getTime();
    if (!desde || !hasta || isNaN(a) || isNaN(b) || b < a) return '';
    const min = Math.round((b - a) / 60000);
    if (min < 60) return '+' + min + ' min';
    if (min < 1440) return '+' + Math.floor(min / 60) + ' h' + (min % 60 ? ' ' + (min % 60) + ' min' : '');
    return '+' + Math.floor(min / 1440) + ' d ' + Math.floor((min % 1440) / 60) + ' h';
  },

  generarHTMLImpresion(r, verificacion) {
    const I = this._docInst();
    const fecha = (s) => !s ? '' : this._fechaHora24(s, 'corta') || String(s);
    const lista = (v) => Array.isArray(v) ? v : (v ? [v] : []);
    const marcados = (catalogo, valor) => {
      const arr = lista(valor).map(String);
      const delCatalogo = catalogo.filter(t => arr.some(x => x === t || x.includes(t)));
      return delCatalogo.concat(Array.isArray(valor) ? arr.filter(x => x && !catalogo.includes(x)) : []);
    };
    const campo = (rotulo, valor, op) => this._docCampo(rotulo, valor, op);
    const numero = r.consecutivo || 'Sin radicado';
    const v = (verificacion && verificacion.distintivo && verificacion.huella) ? verificacion : null;
    const huella = v ? v.huella.slice(0, 4) + '-' + v.huella.slice(4) : '';

    const clasif = marcados(TIPOS_EVENTO, r.clasificacion);
    const causas = marcados(CAUSAS, r.causas);
    const tituloEvento = clasif.join(' · ') || r.clasificacionOtra || 'Sin clasificar';
    const lugarEvento = [r.direccion, r.barrio, r.municipio].filter(x => x && String(x).trim()).join(', ');

    const g = (r.gps && typeof r.gps === 'object') ? r.gps : null;
    const latNum = g ? Number(g.lat) : NaN;
    const lngNum = g ? Number(g.lng) : NaN;
    const coords = (isFinite(latNum) && isFinite(lngNum) && g.lat !== '' && g.lng !== '') ? latNum.toFixed(6) + ', ' + lngNum.toFixed(6) : '';

    const resumen = this.resumenPersonalDeReporte(r);
    const totalPersonal = (typeof r.totalPersonal === 'number' && r.totalPersonal > 0) ? r.totalPersonal : resumen.total;
    const llena = this._firmaLlena(r);   // antes de v6.94 firmaba el comandante: esos papeles salen como siempre
    const comandanteIncidente = r.comandanteIncidente || resumen.comandante || (llena ? '' : r.comandanteNombre) || '';
    const mismo = llena && !!comandanteIncidente && this._normFuerte(comandanteIncidente) === this._normFuerte(r.comandanteNombre || '');
    const cargoFirma = !llena ? 'Comandante del incidente' : mismo ? 'Llenó el reporte y fue comandante de incidente' : 'Llenó el reporte';
    const otroComandante = llena && !!comandanteIncidente && !mismo;

    const firmaDe = (clave, claveUrl) => {
      const src = (r.firmas && r.firmas[clave]) || r[claveUrl] || '';
      return src ? `<img src="${app._esc(this._imgDrive(src))}" alt="Firma">` : '';
    };

    const recursos = lista(r.recursos).map(rec => {
      const veh = app._vehiculoDeRecurso(rec.recurso);
      const tripulacion = lista(rec.personal).filter(Boolean);
      return `<tr><td>${app._esc(rec.recurso || '')}</td><td>${app._esc((veh && veh.clase) || '')}</td><td>${app._esc((veh && veh.placa) || rec.codigo || '')}</td><td>${app._esc(rec.responsable || '')}${tripulacion.length ? '<br><small>' + app._esc(tripulacion.join(', ')) + '</small>' : ''}</td></tr>`;
    }).join('');
    const victimas = lista(r.victimas).map(x => `<tr><td>${app._esc(x.nombre || '')}${x.edad ? ' / ' + app._esc(x.edad) : ''}</td><td>${app._esc(x.tipo || '')}</td><td>${app._esc(x.lesiones || '')}</td><td>${app._esc(x.atencion || '')}</td><td>${app._esc(x.traslado || '')}</td></tr>`).join('');
    const organizaciones = lista(r.organizaciones).map(o => `<tr><td>${app._esc(o.entidad || '')}</td><td>${app._esc(o.rol || '')}</td><td>${app._esc(o.contacto || '')}</td></tr>`).join('');

    const cifras = [['Muertos', r.muertos], ['Heridos', r.heridos], ['Desaparecidos', r.desaparecidos], ['Personas afectadas', r.personasAfectadas], ['Familias afectadas', r.familiasAfectadas], ['Viviendas destruidas', r.viviendasDestruidas], ['Viviendas averiadas', r.viviendasAveriadas], ['Hectáreas', r.hectareas], ['Vías afectadas', r.viasAfectadas], ['Puentes afectados', r.puentesAfectados]]
      .filter(([, n]) => Number(n)).map(([t, n]) => `<div class="doc-cifra"><b>${app._esc(Number(n))}</b><span>${app._esc(t)}</span></div>`).join('');
    const perdida = Number(r.perdidaEstimada) || 0;

    const fotos = lista(r.fotos).map(u => this._imgDrive(u)).filter(Boolean);
    const POR_HOJA = 6;
    const totalHojasFotos = Math.ceil(fotos.length / POR_HOJA);
    let anexo = '';
    for (let h = 0; h < totalHojasFotos; h++) {
      const figuras = fotos.slice(h * POR_HOJA, (h + 1) * POR_HOJA).map((f, i) =>
        `<figure class="doc-foto"><img src="${app._esc(f)}" alt="Fotografía ${h * POR_HOJA + i + 1}"><figcaption>Fotografía ${h * POR_HOJA + i + 1}</figcaption></figure>`).join('');
      anexo += `<section class="doc-anexo"><div class="cab"><div><b>Anexo fotográfico</b>Hoja ${h + 1} de ${totalHojasFotos}</div><b>${app._esc(numero)}</b></div><div class="doc-fotos">${figuras}</div></section>`;
    }

    const urlVerif = (v && I.verificar) ? `${I.verificar}?n=${encodeURIComponent(numero)}&d=${encodeURIComponent(v.distintivo)}&h=${encodeURIComponent(v.huella)}` : '';
    let cajaVerif = '', bloqueAutentica = '';
    if (urlVerif) {
      cajaVerif = `<div class="doc-verif">${this._qrSvg(urlVerif)}<small>Escanee para verificar</small></div>`;
      bloqueAutentica = `<div class="doc-autentica"><div class="codes"><span>N.º<b>${app._esc(numero)}</b></span><span>Distintivo<b>${app._esc(v.distintivo)}</b></span><span>Huella<b>${app._esc(huella)}</b></span></div>Autenticidad: escanee el QR. Debe mostrar este mismo número, esta huella y estos datos; los datos personales aparecen ocultos a propósito. Si no coincide, este papel no es válido.</div>`;
    } else if (I.verificar) {
      const motivo = (verificacion && verificacion.motivo) || 'No se pudo verificar al imprimir.';
      cajaVerif = `<div class="doc-verif sin"><b>Copia sin verificar</b><small>${app._esc(motivo)}</small></div>`;
      bloqueAutentica = `<div class="doc-autentica sin">Copia sin verificar: ${app._esc(motivo)} No tiene validez como documento verificable. Imprímala de nuevo con señal, cuando el reporte ya esté enviado, para obtener su código QR.</div>`;
    }

    const secciones = [
      [1, 'Datos generales', campo('Estación', r.estacion || NOMBRE_ESTACION) + campo('Quién reporta', r.reportaNombre) + campo('Teléfono', r.reportaTel) + campo('Relación con el evento', r.reportaRelacion), 'kv'],
      [2, 'Clasificación', (clasif.length ? `<ul class="doc-marcas">${clasif.map(t => `<li>${app._esc(t)}</li>`).join('')}</ul>` : '') + (r.clasificacionOtra ? `<p class="doc-nota">Otra: ${app._esc(r.clasificacionOtra)}</p>` : '')],
      [3, 'Ubicación', campo('Dirección', r.direccion) + campo('Barrio / sector', r.barrio) + campo('Municipio', r.municipio) + campo('Localidad / zona', r.localidad) + campo('Coordenadas', coords) + campo('Referencia', r.referencia), 'kv'],
      [4, 'Descripción', this._docTexto('Narrativa inicial', r.narrativa) + this._docTexto('Condiciones al llegar', r.condiciones) + (fotos.length ? `<p class="doc-nota">${fotos.length} fotografía(s) en el anexo al final del reporte.</p>` : ''), '', 'parte'],
      [5, 'Recursos', (recursos ? `<table><thead><tr><th style="width:27%">Recurso</th><th style="width:24%">Clase</th><th style="width:13%">Placa</th><th>Responsable / tripulación</th></tr></thead><tbody>${recursos}</tbody></table>` : '') + ((comandanteIncidente || totalPersonal || r.observacionesMando) ? `<div class="doc-kv">${campo('Comandante de incidente', comandanteIncidente)}${totalPersonal ? campo('Total de personal', totalPersonal) : ''}${campo('Observaciones de mando', r.observacionesMando, { ancho: true })}</div>` : ''), '', 'parte'],
      [6, 'Diagnóstico', (cifras ? `<div class="doc-cifras">${cifras}</div>` : '') + ((perdida || r.zonaOrigen || r.areasAfectadas) ? `<div class="doc-kv">${perdida ? campo('Pérdida estimada', '$ ' + perdida.toLocaleString('es-CO')) : ''}${campo('Zona / punto de origen', r.zonaOrigen)}${campo('Áreas afectadas', r.areasAfectadas, { ancho: true })}</div>` : '')],
      [7, 'Afectado / propietario', (r.afectadoNombre || r.afectadoCC || r.afectadoCel) ? `<div class="doc-kv">${campo('Nombre completo', r.afectadoNombre, { ancho: true })}${campo('N.º de cédula', r.afectadoCC)}${campo('Celular', r.afectadoCel)}</div><p class="doc-nota">Ley 1581 de 2012: datos tratados exclusivamente para la gestión y estadística de emergencias. Responsable: ${app._esc(I.nombre)}.</p>` : ''],
      [8, 'Acciones', this._docTexto('Estrategias y tácticas empleadas', r.acciones), '', 'parte'],
      [9, 'Víctimas', victimas ? `<table><thead><tr><th>Nombre / edad</th><th>Tipo</th><th>Lesiones</th><th>Atención</th><th>Traslado a</th></tr></thead><tbody>${victimas}</tbody></table>` : '', '', 'parte'],
      [10, 'Causas', (causas.length ? `<ul class="doc-marcas">${causas.map(c => `<li>${app._esc(c)}</li>`).join('')}</ul>` : '') + ((r.causaProbable || r.evidencias || r.causaConfirmada) ? `<div class="doc-kv">${campo('Causa probable', r.causaProbable, { ancho: true })}${campo('Evidencias / indicios', r.evidencias, { ancho: true })}${campo('Causa confirmada por comandante', r.causaConfirmada, { ancho: true })}</div>` : '')],
      [11, 'Otras organizaciones', organizaciones ? `<table><thead><tr><th style="width:38%">Entidad / persona</th><th style="width:34%">Rol / función</th><th>Contacto</th></tr></thead><tbody>${organizaciones}</tbody></table>` : '', '', 'parte'],
      [12, 'Observaciones', this._docTexto('Observaciones generales', r.observaciones) + this._docTexto('Recomendaciones de prevención', r.recomendaciones), '', 'parte']
    ];
    const conDatos = secciones.filter(s => String(s[2]).trim());
    const sinDatos = secciones.filter(s => !String(s[2]).trim()).map(s => s[1]);

    const cuerpo = `
<div class="doc-tarjeta"><div class="ev"><div class="rot">Evento atendido</div><div class="t${tituloEvento.length > 30 ? ' largo' : ''}">${app._esc(tituloEvento)}</div>${lugarEvento ? `<div class="sub">${app._esc(lugarEvento)}</div>` : ''}</div>${cajaVerif}</div>
<div class="doc-linea">
  <div class="p"><small>Llamada</small><b>${app._esc(fecha(r.fechaLlamada) || '—')}</b></div>
  <div class="p"><small>Salida</small><b>${app._esc(fecha(r.fechaSalida) || '—')}</b><em>${app._esc(this._docLapso(r.fechaLlamada, r.fechaSalida))}</em></div>
  <div class="p"><small>Llegada</small><b>${app._esc(fecha(r.fechaLlegada) || '—')}</b><em>${app._esc(this._docLapso(r.fechaSalida, r.fechaLlegada))}</em></div>
  <div class="p"><small>Cierre</small><b>${app._esc(fecha(r.fechaCierre) || '—')}</b><em>${app._esc(this._docLapso(r.fechaLlegada, r.fechaCierre))}</em></div>
</div>
${conDatos.map(s => this._docSeccion(s[0], s[1], s[3] === 'kv' ? `<div class="doc-kv">${s[2]}</div>` : s[2], s[4])).join('')}
${sinDatos.length ? `<p class="doc-sinnov"><b>Sin novedad registrada en:</b> ${app._esc(sinDatos.join(' · '))}.</p>` : ''}
${this._docSeccion(13, 'Firmas', `<div class="doc-firmas${otroComandante ? ' tres' : ''}">
  <div class="doc-firma"><div class="esp">${firmaDe('comandante', 'firmaComandanteURL')}</div><div class="ln"><b>${r.comandanteNombre ? app._esc(r.comandanteNombre) : '—'}</b><span>${cargoFirma}${r.comandanteGrado ? ' · ' + app._esc(r.comandanteGrado) : ''}${r.comandanteCC ? ' · CC ' + app._esc(r.comandanteCC) : ''}${r.comandanteEstacion ? ' · ' + app._esc(r.comandanteEstacion) : ''}</span></div></div>
  ${otroComandante ? `<div class="doc-firma"><div class="esp"></div><div class="ln"><b>${app._esc(comandanteIncidente)}</b><span>Comandante de incidente</span></div></div>` : ''}
  <div class="doc-firma"><div class="esp">${firmaDe('afectado', 'firmaAfectadoURL')}</div><div class="ln"><b>${r.afectadoNombre ? app._esc(r.afectadoNombre) : '—'}</b><span>Afectado / propietario</span></div></div>
</div>${r.operador ? `<p class="doc-cierre">Registrado en la app por: ${app._esc(r.operador)}${r.operadorGrado ? ' (' + app._esc(r.operadorGrado) + ')' : ''}${r.operadorTel ? ' · Tel. ' + app._esc(r.operadorTel) : ''}</p>` : ''}${bloqueAutentica}`)}
${anexo}`;

    return this._docEnvolver({
      titulo: numero,
      documento: 'Reporte oficial de emergencia',
      rotulo: 'Reporte N.º',
      numero,
      huella,
      cuerpo
    });
  },

  /* Código QR propio (modo byte, corrección M, versiones 1 a 12): la CSP no admite librerías externas y debe servir sin señal. */
  _qrMatriz(texto) {
    const datos = Array.from(new TextEncoder().encode(String(texto)));
    const ECC = [10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22], BLOQUES = [1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8];
    const modulosCrudos = v => { let r = (16 * v + 128) * v + 64; if (v >= 2) { const a = Math.floor(v / 7) + 2; r -= (25 * a - 10) * a - 55; if (v >= 7) r -= 36; } return r; };
    let ver = 1;
    while (ver <= 12 && 4 + (ver <= 9 ? 8 : 16) + datos.length * 8 > (Math.floor(modulosCrudos(ver) / 8) - ECC[ver - 1] * BLOQUES[ver - 1]) * 8) ver++;
    if (ver > 12) throw new Error('Texto demasiado largo para el QR');
    const eccLen = ECC[ver - 1], numBloques = BLOQUES[ver - 1], crudos = Math.floor(modulosCrudos(ver) / 8), capacidad = crudos - eccLen * numBloques;

    const bits = [];
    const poner = (val, n) => { for (let i = n - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    poner(4, 4); poner(datos.length, ver <= 9 ? 8 : 16); datos.forEach(b => poner(b, 8));
    poner(0, Math.min(4, capacidad * 8 - bits.length));
    poner(0, (8 - bits.length % 8) % 8);
    for (let p = 0xEC; bits.length < capacidad * 8; p ^= 0xEC ^ 0x11) poner(p, 8);
    const palabras = [];
    for (let i = 0; i < bits.length; i += 8) palabras.push(bits.slice(i, i + 8).reduce((a, b) => (a << 1) | b, 0));

    const mult = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z; };
    const divisor = new Array(eccLen).fill(0); divisor[eccLen - 1] = 1;
    for (let i = 0, raiz = 1; i < eccLen; i++) {
      for (let j = 0; j < eccLen; j++) { divisor[j] = mult(divisor[j], raiz); if (j + 1 < eccLen) divisor[j] ^= divisor[j + 1]; }
      raiz = mult(raiz, 2);
    }
    const residuo = (dat) => { const r = new Array(eccLen).fill(0); dat.forEach(b => { const f = b ^ r.shift(); r.push(0); divisor.forEach((c, i) => { r[i] ^= mult(c, f); }); }); return r; };
    const cortos = numBloques - crudos % numBloques, largoCorto = Math.floor(crudos / numBloques);
    const bloques = [];
    for (let i = 0, k = 0; i < numBloques; i++) {
      const dat = palabras.slice(k, k + largoCorto - eccLen + (i < cortos ? 0 : 1));
      k += dat.length;
      const e = residuo(dat);
      if (i < cortos) dat.push(0);
      bloques.push(dat.concat(e));
    }
    const finales = [];
    for (let i = 0; i < bloques[0].length; i++) bloques.forEach((b, j) => { if (i !== largoCorto - eccLen || j >= cortos) finales.push(b[i]); });

    const n = 17 + 4 * ver;
    const m = Array.from({ length: n }, () => new Array(n).fill(false));
    const fijo = Array.from({ length: n }, () => new Array(n).fill(false));
    const fijar = (x, y, v) => { m[y][x] = !!v; fijo[y][x] = true; };
    for (let i = 0; i < n; i++) { fijar(6, i, i % 2 === 0); fijar(i, 6, i % 2 === 0); }
    const buscador = (cx, cy) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)), x = cx + dx, y = cy + dy; if (x >= 0 && x < n && y >= 0 && y < n) fijar(x, y, d !== 2 && d !== 4); } };
    buscador(3, 3); buscador(n - 4, 3); buscador(3, n - 4);
    if (ver > 1) {
      const a = Math.floor(ver / 7) + 2, paso = Math.ceil((ver * 4 + 4) / (a * 2 - 2)) * 2, pos = [6];
      for (let p = n - 7; pos.length < a; p -= paso) pos.splice(1, 0, p);
      pos.forEach((cy, i) => pos.forEach((cx, j) => {
        if ((i === 0 && j === 0) || (i === 0 && j === a - 1) || (i === a - 1 && j === 0)) return;
        for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) fijar(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
      }));
    }
    const formato = (mascara) => {
      let r = mascara;
      for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      const b = ((mascara << 10) | r) ^ 0x5412, bit = i => (b >>> i) & 1;
      for (let i = 0; i <= 5; i++) fijar(8, i, bit(i));
      fijar(8, 7, bit(6)); fijar(8, 8, bit(7)); fijar(7, 8, bit(8));
      for (let i = 9; i < 15; i++) fijar(14 - i, 8, bit(i));
      for (let i = 0; i < 8; i++) fijar(n - 1 - i, 8, bit(i));
      for (let i = 8; i < 15; i++) fijar(8, n - 15 + i, bit(i));
      fijar(8, n - 8, true);
    };
    formato(0);
    if (ver >= 7) {
      let r = ver;
      for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25);
      const b = (ver << 12) | r;
      for (let i = 0; i < 18; i++) { const v = (b >>> i) & 1, a = n - 11 + i % 3, c = Math.floor(i / 3); fijar(a, c, v); fijar(c, a, v); }
    }
    let i = 0;
    for (let der = n - 1; der >= 1; der -= 2) {
      if (der === 6) der = 5;
      for (let v = 0; v < n; v++) for (let j = 0; j < 2; j++) {
        const x = der - j, y = ((der + 1) & 2) === 0 ? n - 1 - v : v;
        if (!fijo[y][x] && i < finales.length * 8) { m[y][x] = ((finales[i >>> 3] >>> (7 - (i & 7))) & 1) === 1; i++; }
      }
    }
    const invierte = (k, x, y) => [(x + y) % 2 === 0, y % 2 === 0, x % 3 === 0, (x + y) % 3 === 0, (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, x * y % 2 + x * y % 3 === 0, (x * y % 2 + x * y % 3) % 2 === 0, ((x + y) % 2 + x * y % 3) % 2 === 0][k];
    const aplicar = (k) => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!fijo[y][x] && invierte(k, x, y)) m[y][x] = !m[y][x]; };
    const penalizacion = () => {
      let p = 0, oscuros = 0;
      const lineas = [];
      for (let a = 0; a < n; a++) { lineas.push(m[a].map(Number).join('')); lineas.push(m.map(f => Number(f[a])).join('')); }
      lineas.forEach(l => {
        (l.match(/0{5,}|1{5,}/g) || []).forEach(t => { p += t.length - 2; });
        p += ((l.match(/(?=10111010000|00001011101)/g) || []).length) * 40;
      });
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        if (m[y][x]) oscuros++;
        if (x < n - 1 && y < n - 1 && m[y][x] === m[y][x + 1] && m[y][x] === m[y + 1][x] && m[y][x] === m[y + 1][x + 1]) p += 3;
      }
      return p + Math.floor(Math.abs(oscuros * 20 - n * n * 10) / (n * n)) * 10;
    };
    let mejor = 0, menor = Infinity;
    for (let k = 0; k < 8; k++) {
      aplicar(k); formato(k);
      const p = penalizacion();
      if (p < menor) { menor = p; mejor = k; }
      aplicar(k);
    }
    aplicar(mejor); formato(mejor);
    return m;
  },

  _qrSvg(texto) {
    const m = this._qrMatriz(texto), n = m.length;
    let d = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (m[y][x]) d += 'M' + (x + 4) + ' ' + (y + 4) + 'h1v1h-1z';
    return `<svg class="doc-qr" viewBox="0 0 ${n + 8} ${n + 8}" shape-rendering="crispEdges" role="img" aria-label="Código QR de verificación" focusable="false"><rect width="${n + 8}" height="${n + 8}" fill="#fff"/><path d="${d}" fill="#16223f"/></svg>`;
  },

  async exportarTodo() {
    const reportes = await DB.listarReportes();
    if (reportes.length === 0) { this.toast('No hay reportes', 'error'); return; }
    const blob = new Blob([JSON.stringify(reportes, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bomberos_inirida_${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    this.toast(`${reportes.length} reportes exportados`, 'exito');
  },

  // ==================== UTILIDADES ====================
  toast(mensaje, tipo = '') {
    const t = document.getElementById('toast'), texto = String(mensaje).replace(/<svg[\s\S]*?<\/svg>\s*/g, '');   // aquí va texto: un dibujo salía como código
    t.textContent = texto;
    t.className = 'toast visible ' + tipo;
    clearTimeout(this._tToast);   // el reloj del aviso anterior apagaba el nuevo
    this._tToast = setTimeout(() => t.classList.remove('visible'), Math.min(9000, Math.max(3000, texto.length * 65)));
  },

  // v5.64 (BUG 3): pill breve arriba de la pantalla con el verbo de la acción
  // (Abriendo/Cerrando...). No bloquea nada — es solo la señal visual de que
  // el botón respondió al toque. No pisa el toast (que es para éxito/error).
  // ── Escape HTML (anti-XSS) ─────────────────────────────────────────────────
  // Texto libre (tema, lugar, novedades, narrativa, descripción, observación…)
  // se inyecta con innerHTML en muchas vistas. Sin escapar, un texto con < > & "
  // rompe el HTML o podría ejecutar código. Este helper lo neutraliza.
  _esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  },

  // ── Decodificar el payload de un JWT de Google (APK-safe) ──────────────────
  // atob() solo entiende base64 estándar y devuelve bytes Latin1. Los JWT usan
  // base64url (- _) y los nombres traen tildes/Ñ (UTF-8). Sin esto, un nombre
  // como "MUÑOZ" salía con símbolos raros y, si el token traía - o _, el login
  // fallaba entero. Aquí convertimos base64url→base64 y decodificamos UTF-8.
  _decodificarJWT(token) {
    try {
      const parte = String(token).split('.')[1] || '';
      let b64 = parte.replace(/-/g, '+').replace(/_/g, '/');
      while (b64.length % 4) b64 += '=';
      const bin = atob(b64);
      let json;
      if (typeof TextDecoder !== 'undefined') {
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        json = new TextDecoder('utf-8').decode(bytes);
      } else {
        json = decodeURIComponent(bin.split('').map(function (c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
      }
      return JSON.parse(json);
    } catch (e) {
      // Último recurso: método anterior (no romper el login si algo raro pasa)
      return JSON.parse(atob(String(token).split('.')[1]));
    }
  },

  /* v6.05: silueta animada de carga, pintada DESDE EL JS.
     Bug reportado por Jeferson ("las animaciones de carga no funcionan en el
     panel de admin"). Hasta v6.04 las siluetas existían SOLO como HTML estático
     en index.html y para 3 listas; el propio JS las borraba al escribir
     "Cargando...", así que la animación se veía una sola vez —en el primer
     pintado— y nunca más. En el Panel de Administrador no existía en absoluto.
     Las clases .skeleton-* ya respetan "reducir movimiento" por CSS. */
  _skeleton(n, tipo) {
    const clase = (tipo === 'linea') ? 'skeleton-linea' : 'skeleton-tarjeta';
    const cuantas = Math.max(1, n || 3);
    let html = '<div aria-busy="true" aria-label="Cargando">';
    for (let i = 0; i < cuantas; i++) html += '<div class="' + clase + '"></div>';
    return html + '</div>';
  },

  /* v6.08: velo de cierre — la "animación de cerrando" que nunca existió.
     Se dispara SOLO al volver atrás (desde irA, junto a la píldora).

     El `void el.offsetWidth` NO es adorno: fuerza un reflow para reiniciar
     la animación CSS. Sin eso, dos "volver" seguidos no la re-disparan —
     el navegador ve que la clase ya estaba y no reproduce nada. Ese es
     justo el "a veces no funciona" que costaría diagnosticar después.

     Es puramente visual: si el elemento no existe, se sale sin romper nada
     (misma defensa que _flashAccion). */
  _veloCierre() {
    const el = document.getElementById('veloCierre');
    if (!el) return;
    clearTimeout(this._veloTimer);
    el.classList.remove('activo');
    void el.offsetWidth;
    el.classList.add('activo');
    this._veloTimer = setTimeout(() => el.classList.remove('activo'), 320);
  },

  /* v6.11: anima la entrada de CUALQUIER contenedor, sin depender de `.pantalla`.
     Es lo que faltaba para que el Panel de Admin animara: sus sub-vistas se
     conmutan con style.display dentro de una pantalla que YA está activa, así que
     cbviFadeIn (atada a `.pantalla.activa`) no se re-disparaba jamás.
     El `void offsetWidth` NO es adorno: fuerza el reflow que reinicia la
     animación. Sin él, entrar dos veces seguidas a la misma sub-vista no la
     vuelve a disparar, porque el navegador ve que la clase ya estaba. Es el mismo
     motivo —y el mismo patrón— que _veloCierre acá arriba. */
  _animarEntrada(el) {
    if (!el) return;
    el.classList.remove('cbvi-entra');
    void el.offsetWidth;
    el.classList.add('cbvi-entra');
  },

  _flashAccion(texto) {
    const el = document.getElementById('navFeedback');
    if (!el) return;
    clearTimeout(this._navFeedbackTimer);
    el.textContent = texto;
    el.classList.add('visible');
    // v6.07: era 500ms, pero 150 se van en el fade de entrada y 150 en el de
    // salida → quedaban ~200ms a opacidad plena. Jeferson reportó no verla nunca.
    // 900ms deja ~600ms legibles, que sigue siendo un parpadeo pero se percibe.
    this._navFeedbackTimer = setTimeout(() => el.classList.remove('visible'), 900);
  },

  confirmar(titulo, mensaje) {
    document.getElementById('modalTitulo').textContent = titulo;
    document.getElementById('modalMensaje').textContent = mensaje;
    const _mc = document.getElementById('modalConfirmar');
    // v6.34: si venía cerrándose (fade en curso), cancelarlo para que no se
    // oculte encima del modal nuevo que estamos abriendo.
    if (_mc._tCerrar) { clearTimeout(_mc._tCerrar); _mc._tCerrar = null; }
    _mc.classList.remove('cbvi-cerrando');
    _mc.classList.add('visible');
    const btnConfirmar = document.getElementById('modalConfirmarBtn');
    return new Promise(resolve => {
      // Función única que resuelve y cierra (sin doble llamada)
      this._modalResolve = (valor) => {
        const el = document.getElementById('modalConfirmar');
        this._animarCierre(el, () => el.classList.remove('visible'));   // v6.34: cierre animado
        const r = this._modalResolve;
        this._modalResolve = null;
        if (r) resolve(valor);
      };
      btnConfirmar.onclick = () => { if (this._modalResolve) this._modalResolve(true); };
    });
  },

  cerrarModal() {
    if (this._modalResolve) {
      this._modalResolve(false);
    } else {
      const el = document.getElementById('modalConfirmar');
      this._animarCierre(el, () => el.classList.remove('visible'));
    }
  },

  /* v6.34: cierre ANIMADO de un modal reutilizable. Agrega .cbvi-cerrando (fade +
     pop-out por CSS) y recién a los 160ms hace el cierre real (quitar .visible o
     removeChild). El timer se guarda en el propio elemento: si el modal se REABRE
     antes de terminar el fade, quien reabre lo cancela para no cerrarse encima del
     contenido nuevo. Respeta reduced-motion (ahí el CSS no anima; el cierre igual
     ocurre a los 160ms, imperceptible). La lógica NO espera este tiempo: quien
     llama resuelve/sigue de una; esto solo demora sacar el nodo del DOM. */
  _animarCierre(el, hacer) {
    if (!el) { if (hacer) hacer(); return; }
    if (el._tCerrar) return;   // ya está cerrando
    el.classList.add('cbvi-cerrando');
    el._tCerrar = setTimeout(() => {
      el._tCerrar = null;
      el.classList.remove('cbvi-cerrando');
      if (hacer) hacer();
    }, 160);
  },

  /* v6.35: cierre ANIMADO de los modales creados por JS (los que hacen removeChild).
     Cada uno es un elemento NUEVO (createElement), así que no hay reuso del nodo; el
     único riesgo es que el MISMO tipo de modal se reabra dentro de los 160ms del fade
     y el getElementById encuentre el que se está yendo por su id fijo. Por eso se le
     QUITAN los id al instante: queda inerte, mientras el CSS lo desvanece y se lo saca
     del DOM. La lógica que sigue (resolve/callback) NO espera: corre ya. */
  _cerrarModalJS(modal) {
    if (!modal || modal._cerrando) return;
    modal._cerrando = true;
    try {
      modal.removeAttribute('id');
      modal.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
    } catch (e) {}
    modal.classList.add('cbvi-cerrando');
    setTimeout(() => { try { if (modal.parentNode) modal.parentNode.removeChild(modal); } catch (e) {} }, 160);
  },

  /* v6.36: stagger de una lista UNA sola vez (al cargarse), no en cada tecla de un
     filtro. Se llama DESPUÉS de pintar el innerHTML: agrega .cbvi-stagger (los hijos
     entran escalonados por CSS) y quita la clase a los 700ms, así un re-render por
     filtro posterior NO vuelve a escalonar. Sirve para las listas del Panel Admin,
     Operatividad y Deudores, que se pintan por display/innerHTML dentro de una
     pantalla que ya está activa (por eso cbviFadeIn no se re-dispara y quedaban sin
     movimiento). */
  _animarEntradaLista(cont) {
    if (!cont) return;
    cont.classList.add('cbvi-stagger');
    clearTimeout(cont._tStagger);
    cont._tStagger = setTimeout(() => cont.classList.remove('cbvi-stagger'), 700);
  },

  /* v6.38: un número que SUBE desde 0 hasta su valor (count-up), con un pop al llegar.
     Dirige la mirada al dato. Respeta reducir movimiento (pone el valor directo). */
  _countUp(el, to) {
    if (!el) return;
    to = Number(to) || 0;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = to; return; }
    const dur = 650;
    let ini = null;
    const paso = (ts) => {
      if (ini === null) ini = ts;
      const p = Math.min((ts - ini) / dur, 1);
      el.textContent = Math.round(to * (0.5 - Math.cos(p * Math.PI) / 2));   // easing suave
      if (p < 1) requestAnimationFrame(paso);
      else { el.textContent = to; this._pop(el); }
    };
    requestAnimationFrame(paso);
  },

  /* v6.38: pop breve de un elemento (para resaltar un número o dato que cambió). */
  _pop(el) {
    if (!el) return;
    el.classList.remove('cbvi-pop'); void el.offsetWidth; el.classList.add('cbvi-pop');
  },

  /* v6.75: las cuatro horas del reporte deben ir en orden (llamada → salida → llegada →
     cierre). Devuelve las que quedaron ANTES de una hora previa; las vacías se saltan.
     Nunca bloquea: quien llama decide con una confirmación (puede haber un caso real). */
  _horasFueraDeOrden(r) {
    const pasos = [
      ['f_fecha_llamada', r && r.fechaLlamada, 'Llamada'],
      ['f_fecha_salida', r && r.fechaSalida, 'Salida'],
      ['f_fecha_llegada', r && r.fechaLlegada, 'Llegada'],
      ['f_fecha_cierre', r && r.fechaCierre, 'Cierre']
    ];
    const ms = v => { const t = new Date(String(v || '')).getTime(); return isNaN(t) ? null : t; };
    const malas = [];
    let previa = null;
    pasos.forEach(p => {
      const t = ms(p[1]);
      if (t === null) return;
      if (previa && t < previa.t) malas.push({ id: p[0], nombre: p[2], antesDe: previa.nombre });
      else previa = { t: t, nombre: p[2] };
    });
    return malas;
  },

  /* v6.75: avisa y deja corregir. true = seguir con el guardado. */
  async _confirmarOrdenDeHoras(r) {
    let malas = [];
    try { malas = this._horasFueraDeOrden(r); } catch (e) { return true; }
    if (!malas.length) return true;
    const seguir = await this._confirmarAsync(
      '⚠️ <b>Las horas del reporte no van en orden:</b><br><br>'
      + malas.map(m => '• <b>' + this._esc(m.nombre) + '</b> quedó antes que ' + this._esc(m.antesDe)).join('<br>')
      + '<br><br>Revise el día y la hora. Un error aquí daña los tiempos de respuesta del reporte.',
      'Guardar así', 'Corregir');
    if (seguir) return true;
    malas.forEach(m => this._marcarCampoFalta(m.id));
    const primero = this._campoVisible(malas[0].id);
    if (primero) {
      try { primero.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
      setTimeout(() => { try { primero.focus(); } catch (e) {} }, 300);
    }
    return false;
  },

  /* ══════════ v6.77: FUEGO EN VEGETACIÓN Y QUEMAS ══════════
     Las unidades confundían quema, quema controlada, incendio forestal y cobertura vegetal. Al marcar
     uno de esos tipos se despliega, dentro de la sección 2:
       1) una guía de 2 o 3 preguntas de campo que dice qué marcar y cómo va en el RUE, y
       2) el área afectada en la unidad que use quien reporta, convertida a hectáreas.
     Fuentes: IDEAM (incendio de la cobertura vegetal = fuego sin control sobre vegetación; conato
     < 5.000 m²), Res. 532/2005 y 0358/2024 del Minambiente (quemas abiertas controladas), y la lista
     de 48 eventos del RUE (QUEMA PROHIBIDA < 1 ha, OTRAS QUEMAS PROHIBIDAS, INCENDIO DE INTERFAZ).
     El área se guarda SOLO en hectáreas, en el campo f_hectareas de siempre: las dos rutas de
     guardado (envío y edición admin) y el esquema de la hoja no cambian. La guía no guarda nada. */
  _veg: { material: '', control: '', permiso: '', viviendas: '' },

  /* "1.500" = mil quinientos (punto de miles); "1,5" y "1.5" = uno y medio. Devuelve NaN si no es número. */
  _numeroCO(txt) {
    let s = String(txt == null ? '' : txt).trim().replace(/\s/g, '');
    if (!s) return NaN;
    if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, '').replace(',', '.');
    else if (/,/.test(s)) s = s.replace(/\./g, '').replace(',', '.');
    if (!/^\d*\.?\d+$/.test(s)) return NaN;
    return Number(s);
  },

  _fmtCO(n) {
    if (!isFinite(n)) return '—';
    const dec = n === 0 ? 0 : (Math.abs(n) < 1 ? 4 : (Math.abs(n) < 100 ? 2 : 0));
    return n.toLocaleString('es-CO', { maximumFractionDigits: dec });
  },

  _vegMarcados() {
    return Array.from(document.querySelectorAll('[data-grupo="clasificacion"]:checked'))
      .map(c => c.value).filter(t => TIPOS_FUEGO_VEGETAL.includes(t));
  },

  /* Resultado de la guía. Puro (sin DOM): lo prueba el guardián. null = faltan respuestas. */
  _vegVeredicto(estado, ha) {
    const e = estado || {};
    const notas = [];
    let tipo = null, porque = '';
    if (e.material === 'res') {
      tipo = 'Quema de basura o llantas';
      porque = 'Se quema basura, llantas u otros residuos, no vegetación.';
    } else if (e.material === 'veg' && e.control === 'si' && e.permiso) {
      if (e.permiso === 'si') {
        tipo = 'Quema controlada';
        porque = 'Quien la prendió la mantiene bajo control y mostró permiso de la autoridad ambiental.';
        notas.push('La Resolución 0358 de 2024 del Minambiente suspendió las quemas abiertas controladas en zonas rurales hasta que el IDEAM declare terminado El Niño. Confirme con la autoridad ambiental (CDA) que el permiso esté vigente: si no lo está, es quema prohibida.');
      } else {
        tipo = 'Quema prohibida';
        porque = 'Está bajo control de quien la prendió, pero no tiene permiso de la autoridad ambiental.';
      }
    } else if (e.material === 'veg' && e.control === 'no' && e.viviendas) {
      if (e.viviendas === 'si') {
        tipo = 'Incendio de interfaz';
        porque = 'El fuego se salió de control y alcanza o amenaza viviendas o construcciones.';
      } else {
        tipo = 'Incendio forestal';
        porque = 'El fuego se propaga sin control sobre la vegetación: bosque, rastrojo, pasto o sabana.';
      }
    }
    if (!tipo) return null;
    const h = Number(ha);
    if (tipo === 'Quema prohibida' && h >= HA_LIMITE_QUEMA) {
      tipo = 'Incendio forestal';
      porque = 'Era una quema sin permiso, pero ya afectó 1 ha o más de vegetación: el RUE la cuenta como incendio forestal.';
    }
    if ((tipo === 'Incendio forestal' || tipo === 'Incendio de interfaz') && h > 0 && h < HA_CONATO) {
      notas.push('Menos de 0,5 ha: el IDEAM lo llama conato. En el RUE se registra con este mismo evento.');
    }
    return { tipo: tipo, porque: porque, rue: RUE_FUEGO_VEGETAL[tipo], notas: notas };
  },

  /* Muestra u oculta el apartado según lo marcado y lo repinta. Se llama al marcar casillas, al
     cargar un reporte y al limpiar el formulario. */
  _actualizarSeccionVegetal() {
    const sec = document.getElementById('secVegetal');
    if (!sec) return;
    const marcados = this._vegMarcados();
    const visible = marcados.length > 0;
    sec.hidden = !visible;
    const conArea = marcados.some(t => TIPOS_CON_AREA.includes(t));
    const bloque = document.getElementById('vegArea');
    if (bloque) bloque.hidden = !conArea;
    // Con el área arriba, el campo de hectáreas de la sección 6 pasa a ser solo lectura (una sola fuente).
    const fHa = document.getElementById('f_hectareas');
    const ayuda = document.getElementById('ayudaHectareas');
    if (fHa) {
      fHa.readOnly = visible && conArea;
      if (ayuda) ayuda.textContent = (visible && conArea)
        ? 'Se calcula en Clasificación → Área afectada. Cámbiela allí.'
        : 'Solo si fue incendio forestal o similar.';
    }
    if (visible && conArea) {
      const inp = document.getElementById('f_veg_area');
      if (inp && !inp.value && fHa && Number(fHa.value) > 0) {
        this._vegUnidadSel = 'ha';
        inp.value = String(Number(fHa.value)).replace('.', ',');
      }
    }
    if (visible) { this._vegPintarGuia(); this._vegPintarArea(); }
  },

  _vegResponder(btn) {
    if (!btn) return;
    const q = btn.getAttribute('data-q'), v = btn.getAttribute('data-v');
    if (!['material', 'control', 'permiso', 'viviendas'].includes(q)) return;
    const e = this._veg;
    e[q] = v;
    // Cambiar una respuesta borra las que dependían de ella.
    if (q === 'material') { e.control = ''; e.permiso = ''; e.viviendas = ''; }
    if (q === 'control') { e.permiso = ''; e.viviendas = ''; }
    this._vegPintarGuia();
  },

  _vegPintarGuia() {
    const e = this._veg;
    const mostrar = (id, si) => { const el = document.getElementById(id); if (el) el.hidden = !si; };
    mostrar('vegQ2', e.material === 'veg');
    mostrar('vegQ3a', e.material === 'veg' && e.control === 'si');
    mostrar('vegQ3b', e.material === 'veg' && e.control === 'no');
    document.querySelectorAll('#secVegetal [data-q]').forEach(b => {
      b.setAttribute('aria-pressed', e[b.getAttribute('data-q')] === b.getAttribute('data-v') ? 'true' : 'false');
    });
    const caja = document.getElementById('vegVeredicto');
    if (!caja) return;
    const ha = Number((document.getElementById('f_hectareas') || {}).value) || 0;
    const v = this._vegVeredicto(e, ha);
    if (!v) { caja.hidden = true; caja.innerHTML = ''; return; }
    const marcados = this._vegMarcados();
    const coincide = marcados.length === 1 && marcados[0] === v.tipo;
    const otros = marcados.filter(t => t !== v.tipo);
    caja.hidden = false;
    caja.innerHTML =
      '<div class="veg-v-titulo">Corresponde a</div>'
      + '<div class="veg-v-tipo">' + this._esc(v.tipo) + '</div>'
      + '<p class="veg-v-porque">' + this._esc(v.porque) + '</p>'
      + '<p class="veg-v-rue">En el RUE: <b>' + this._esc(v.rue) + '</b></p>'
      + v.notas.map(n => '<p class="veg-v-nota">' + this._esc(n) + '</p>').join('')
      + (coincide
        ? '<p class="veg-v-ok">Coincide con lo que marcó.</p>'
        : (otros.length ? '<p class="veg-v-difiere">Usted marcó: ' + this._esc(otros.join(', ')) + '.</p>' : '')
          + '<button type="button" class="veg-v-btn" data-tipo="' + this._esc(v.tipo) + '" onclick="app._vegUsar(this)">Marcar «' + this._esc(v.tipo) + '»</button>');
  },

  /* Deja marcado solo el tipo sugerido entre los de fuego en vegetación (los demás tipos no se tocan). */
  _vegUsar(btn) {
    const tipo = btn && btn.getAttribute('data-tipo');
    if (!TIPOS_FUEGO_VEGETAL.includes(tipo)) return;
    document.querySelectorAll('[data-grupo="clasificacion"]').forEach(c => {
      if (TIPOS_FUEGO_VEGETAL.includes(c.value)) c.checked = (c.value === tipo);
    });
    this._actualizarSeccionVegetal();
    this._pintarTiposElegidos();
    try { this.actualizarProgreso(); } catch (e) {}
    this.toast('Clasificación: ' + tipo, 'exito');
  },

  _vegUnidadSel: '',

  _vegUnidadActual(lista) {
    const l = lista || UNIDADES_AREA;
    let id = this._vegUnidadSel;
    if (!id) { try { id = localStorage.getItem('cbvi_unidad_area') || 'ha'; } catch (e) { id = 'ha'; } }
    return l.find(u => u.id === id) || l[0];
  },

  _vegElegirUnidad(btn) {
    const id = btn && btn.getAttribute('data-u');
    const u = UNIDADES_AREA.find(x => x.id === id);
    if (!u) return;
    // Cambiar de unidad CONVIERTE el número escrito: el área real no cambia por tocar otro botón.
    const inp = document.getElementById('f_veg_area');
    const antes = this._vegUnidadActual();
    const n = this._numeroCO(inp && inp.value);
    if (inp && isFinite(n) && antes && antes.id !== u.id) {
      const conv = Math.round((n * antes.m2 / u.m2) * 10000) / 10000;
      inp.value = String(conv).replace('.', ',');
    }
    this._vegUnidadSel = u.id;
    try { localStorage.setItem('cbvi_unidad_area', u.id); } catch (e) {}
    this._vegPintarArea();
  },

  _vegAreaCambio() { this._vegPintarArea(true); },

  _vegPintarArea(desdeInput) {
    const cont = document.getElementById('vegUnidades');
    if (!cont) return;
    const lista = UNIDADES_AREA;
    const actual = this._vegUnidadActual(lista);
    cont.innerHTML = lista.map(u =>
      '<button type="button" class="veg-unidad" data-u="' + this._esc(u.id) + '" aria-pressed="' + (u.id === actual.id) + '" onclick="app._vegElegirUnidad(this)">' + this._esc(u.nombre) + '</button>'
    ).join('');
    const inp = document.getElementById('f_veg_area');
    const equiv = document.getElementById('vegEquiv');
    const err = document.getElementById('vegAreaError');
    const fHa = document.getElementById('f_hectareas');
    const txt = inp ? inp.value : '';
    const n = this._numeroCO(txt);
    const valido = txt.trim() === '' || (isFinite(n) && n >= 0);
    if (err) { err.hidden = valido; err.textContent = valido ? '' : 'Escriba solo el número, por ejemplo 2,5 o 1.500.'; }
    if (inp) inp.setAttribute('aria-invalid', valido ? 'false' : 'true');
    const m2 = (isFinite(n) && n > 0) ? n * actual.m2 : 0;
    const ha = Math.round((m2 / 10000) * 10000) / 10000;
    // Solo se escribe en f_hectareas cuando la persona escribió o cambió de unidad aquí: al cargar un
    // reporte viejo la cifra guardada no se toca.
    if (fHa && desdeInput !== undefined && valido) fHa.value = ha ? String(ha) : '0';
    if (fHa && desdeInput === undefined && valido && txt.trim() !== '') fHa.value = ha ? String(ha) : '0';
    if (equiv) {
      if (!(m2 > 0)) { equiv.innerHTML = '<p class="veg-eq-vacio">Escriba el área y elija la unidad. Se guarda en hectáreas.</p>'; }
      else {
        equiv.innerHTML = '<p class="veg-eq-guarda">Se guarda: <b>' + this._esc(this._fmtCO(ha)) + ' ha</b></p>'
          + '<dl class="veg-eq-lista">' + lista.filter(u => u.id !== 'ha').map(u =>
            '<div><dt>' + this._esc(u.nombre) + '</dt><dd>' + this._esc(this._fmtCO(m2 / u.m2)) + '</dd></div>').join('') + '</dl>'
          + (ha >= HA_LIMITE_QUEMA && this._vegMarcados().includes('Quema prohibida')
            ? '<p class="veg-eq-aviso">Con 1 ha o más de vegetación afectada, el RUE ya no lo cuenta como quema prohibida sino como incendio forestal.</p>' : '')
          + (ha > 0 && ha < HA_CONATO && this._vegMarcados().some(t => t === 'Incendio forestal' || t === 'Incendio de interfaz')
            ? '<p class="veg-eq-info">Menos de 0,5 ha: el IDEAM lo llama conato.</p>' : '');
      }
    }
    if (desdeInput !== undefined) this._vegPintarGuia();
  },

  /* Al cargar un reporte o limpiar el formulario: guía en blanco y área desde las hectáreas guardadas. */
  _vegCargar(r) {
    this._veg = { material: '', control: '', permiso: '', viviendas: '' };
    const inp = document.getElementById('f_veg_area');
    const ha = Number(r && r.hectareas) || 0;
    if (inp) inp.value = ha > 0 ? String(ha).replace('.', ',') : '';
    this._vegUnidadSel = ha > 0 ? 'ha' : '';
    this._actualizarSeccionVegetal();
    this._pintarTiposElegidos(true);
  },

  /* Avisos al guardar (no bloquean). Puro: lo prueba el guardián. */
  _avisosVegetacion(r) {
    const tipos = (r && Array.isArray(r.clasificacion) ? r.clasificacion : []).filter(t => TIPOS_FUEGO_VEGETAL.includes(t));
    const avisos = [];
    if (tipos.length > 1) avisos.push('Marcó ' + tipos.join(', ') + '. Es un solo evento: deje solo el que corresponde (use la guía de la sección 2).');
    const ha = Number(r && r.hectareas) || 0;
    if (tipos.some(t => TIPOS_CON_AREA.includes(t)) && !(ha > 0)) avisos.push('No anotó el área afectada. El RUE la pide en hectáreas.');
    if (tipos.includes('Quema prohibida') && ha >= HA_LIMITE_QUEMA) avisos.push('Afectó ' + this._fmtCO(ha) + ' ha: con 1 ha o más el RUE lo cuenta como incendio forestal, no como quema prohibida.');
    return avisos;
  },

  async _confirmarAvisosVegetacion(r) {
    let avisos = [];
    try { avisos = this._avisosVegetacion(r); } catch (e) { return true; }
    if (!avisos.length) return true;
    const seguir = await this._confirmarAsync(
      '⚠️ <b>Revise la clasificación del fuego:</b><br><br>'
      + avisos.map(a => '• ' + this._esc(a)).join('<br>'),
      'Guardar así', 'Corregir');
    if (seguir) return true;
    const sec = document.getElementById('secVegetal');
    const caja = sec && sec.closest('.seccion-form');
    if (caja && caja.classList.contains('colapsada')) caja.classList.remove('colapsada');
    if (sec && !sec.hidden) { try { sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }
    return false;
  },

  /* v6.38: marca un campo obligatorio vacío (rojo + sacudida) y limpia la marca en
     cuanto el usuario empieza a escribir en él. */
  _marcarCampoFalta(id) {
    const el = this._campoVisible(id);
    if (!el) return;
    const sec = el.closest('.seccion-form'); if (sec && sec.classList.contains('colapsada')) sec.classList.remove('colapsada');
    el.classList.remove('cbvi-campo-error'); void el.offsetWidth; el.classList.add('cbvi-campo-error');
    const limpiar = () => { el.classList.remove('cbvi-campo-error'); el.removeEventListener('input', limpiar); };
    el.addEventListener('input', limpiar);
  },

  /* v6.41: loader "con carácter" para el centro de una pantalla/sección que carga.
     Reparte SOLO entre sirena / despacho / sincronizando (rota en cada llamada si no
     se fija el tipo), así distintos puntos de carga muestran loaders distintos. Los
     skeletons (shimmer) siguen siendo el 4º tipo donde ya se usan. */
  _cargador(texto, tipo) {
    const tipos = ['sirena', 'despacho', 'sincro'];
    if (!tipo) { this._ldSeq = (this._ldSeq || 0) + 1; tipo = tipos[this._ldSeq % 3]; }
    const graf = tipo === 'sirena' ? '<div class="ld-sirena-g"></div>'
      : tipo === 'despacho' ? '<div class="ld-despacho-g"><i></i><i></i><i></i></div>'
      : '<div class="ld-sincro-g"></div>';
    return '<div class="ld-caja">' + graf + '<div>' + app._esc(texto || 'Cargando…') + '</div></div>';
  },

  escucharConexion() {
    const actualizar = () => {
      const header = document.getElementById('header');
      const texto = document.getElementById('estadoTexto');
      if (navigator.onLine) {
        header.classList.remove('offline');
        texto.textContent = 'En línea';
      } else {
        header.classList.add('offline');
        texto.textContent = 'Sin conexión';
      }
    };
    actualizar();
    window.addEventListener('online', actualizar);
    window.addEventListener('offline', actualizar);
    document.addEventListener('visibilitychange', () => this._revisarAccesoAlVolver());
  },

  registrarServiceWorker() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  },

  uuid() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  },

  fechaLocalISO(fecha) {
    const offset = fecha.getTimezoneOffset();
    const local = new Date(fecha.getTime() - offset * 60000);
    return local.toISOString().slice(0, 16);
  }
,
  // ═══════════════════════════════════════════════════════════════════════════
  // MÓDULO ACTIVIDADES
  // ═══════════════════════════════════════════════════════════════════════════

  async iniciarNuevaActividad() {
    let previa = null;
    try { previa = await DB.obtenerConfig(this._actClave()); } catch (e) {}
    if (previa && !(await this._confirmarAsync('<b>Tiene una actividad sin terminar:</b><br><br>' + this._esc([previa.campos.actTipo, previa.campos.actFecha, previa.campos.actDescripcion].filter(Boolean).join(' · ').slice(0, 160) || 'Sin descripción')
      + '<br><br>Si empieza otra, esa se borra.', 'Seguir con esa', 'Empezar otra'))) previa = null;
    this.irA('pantallaActividades');
    this._actLimpiar();
    if (previa) this._actCargar(previa);
    this._actOfrecerRepetir(!previa);
    const pantalla = document.getElementById('pantallaActividades');
    if (pantalla.dataset.escucha === '1') return;
    pantalla.dataset.escucha = '1';
    ['input', 'change'].forEach(ev => pantalla.addEventListener(ev, () => { this._actPintarDuracion(); this._actTocada(); }));
  },

  /* Quien registra casi siempre repite el mismo grupo: se ofrece la última, sin las horas (esas hay que ponerlas). */
  async _actOfrecerRepetir(si) {
    const caja = document.getElementById('actRepetir'); let u = null;
    if (!caja) return;
    if (si) try { u = await DB.obtenerConfig('actividadUltima:' + (this.usuario || {}).email); } catch (e) {}
    this._actUltima = u; caja.hidden = !u;
    caja.innerHTML = !u ? '' : '<button type="button" class="btn-linea" onclick="app._actRepetir()">Usar los datos de la última: ' + this._esc([u.tipo, u.lugar, u.personal.length + (u.personal.length === 1 ? ' persona' : ' personas')].filter(Boolean).join(', ')) + '</button>';
  },

  async _actRepetir() {
    const u = this._actUltima;
    if (!u || (this._actividadTieneDatos() && !(await this._confirmarAsync('Se cambiará lo que ya escribió por los datos de la última actividad.', 'Cambiar', 'Dejar lo mío')))) return;
    [['actTipo', u.tipo], ['actDescripcion', u.descripcion], ['actLugar', u.lugar]].forEach(x => { document.getElementById(x[0]).value = x[1] || ''; });
    const m = document.querySelector('input[name="actModalidad"][value="' + (u.modalidad === 'Paga' ? 'Paga' : 'Voluntaria') + '"]'); if (m) m.checked = true;
    this._actPersonal = u.personal.map(p => Object.assign({}, p)); this._actRecursos = (u.recursos || []).map(r => Object.assign({}, r));
    this._actPintar(); document.getElementById('actRepetir').hidden = true;
    this.toast('Listo. Ponga la fecha y las horas, y quite a quien no estuvo.', 'info');
  },

  _ACT_CAMPOS: ['actTipo', 'actDescripcion', 'actFecha', 'actLugar', 'actHoraInicio', 'actHoraFin', 'actNovedades'],
  _ACT_FOTOS: { inicio: 'prevFotoInicio', medio: 'prevFotoMedio', fin: 'prevFotoFin', f4: 'prevFotoF4', f5: 'prevFotoF5', f6: 'prevFotoF6' },

  _actLimpiar() {
    this._actPersonal = [];
    this._actHoras = { de: '', motivo: '' };
    this._actRecursos = [];
    this._actAtenciones = [];
    this._actIdCliente = null;   // actividad nueva = recibo de idempotencia nuevo
    this._actFotos = { inicio: null, medio: null, fin: null, f4: null, f5: null, f6: null };
    this._ACT_CAMPOS.concat('actRecursoTipo', 'actRecursoCodigo', 'actRecursoResponsable', 'actBuscarPersonal', 'actNuevoNombre', 'actNuevoCedula', 'actNuevoTel').forEach(id => {
      const el = document.getElementById(id); if (el) { el.value = ''; el.classList.remove('cbvi-campo-error'); }
    });
    document.getElementById('actFecha').value = this.fechaLocalISO(new Date()).slice(0, 10);
    ['actSugerencias', 'actRecursoSug', 'actFormNuevo'].forEach(id => { const el = document.getElementById(id); if (el) el.style.display = 'none'; });
    const rv = document.querySelector('input[name="actModalidad"][value="Voluntaria"]'); if (rv) rv.checked = true;
    this._actPintar();
  },

  _actPintar() {
    Object.keys(this._ACT_FOTOS).forEach(k => {
      const el = document.getElementById(this._ACT_FOTOS[k]), f = this._actFotos[k];
      if (el) el.innerHTML = f ? '<img src="' + this._esc(f) + '" alt="" style="width:100%;height:100%;object-fit:cover;">'
        : '<span style="font-size:20px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="14" r="4"/></svg></span>';
      if (!el) return;
      let quitar = el.parentNode.querySelector('.act-quitar-foto');
      if (!quitar) { quitar = document.createElement('button'); quitar.type = 'button'; quitar.className = 'act-quitar-foto'; quitar.textContent = 'Quitar'; quitar.onclick = () => { this._actFotos[k] = null; this._actPintar(); }; el.after(quitar); }
      quitar.hidden = !f; quitar.setAttribute('aria-label', 'Quitar la foto ' + (Object.keys(this._ACT_FOTOS).indexOf(k) + 1));
    });
    this._renderPersonalActividad();
    this._renderRecursosActividad();
    this._renderAtenciones();
    this._actPintarDuracion();
  },

  /* Borrador en este teléfono, con fotos: tomar una foto puede hacer que Android cierre la app. */
  _actTocada() {
    clearTimeout(this._actTimer);
    this._actTimer = setTimeout(() => this._actGuardarBorrador(), 800);
  },

  _actClave() { return 'actividadBorrador:' + ((this.usuario || {}).email || ''); },   // cada cuenta tiene el suyo

  async _actGuardarBorrador() {
    clearTimeout(this._actTimer);
    try {
      if (!this._actividadTieneDatos()) { await DB.guardarConfig(this._actClave(), null); return true; }
      const campos = {};
      this._ACT_CAMPOS.forEach(id => { campos[id] = document.getElementById(id).value; });
      await DB.guardarConfig(this._actClave(), { campos, idCliente: this._actIdCliente, horas: this._actHoras,
        modalidad: (document.querySelector('input[name="actModalidad"]:checked') || {}).value || 'Voluntaria',
        personal: this._actPersonal, recursos: this._actRecursos, atenciones: this._actAtenciones, fotos: this._actFotos });
      return true;
    } catch (e) { console.warn('Borrador de actividad:', e); return false; }
  },

  _actCargar(b) {
    this._ACT_CAMPOS.forEach(id => { document.getElementById(id).value = b.campos[id] || ''; });
    const m = document.querySelector('input[name="actModalidad"][value="' + (b.modalidad === 'Paga' ? 'Paga' : 'Voluntaria') + '"]'); if (m) m.checked = true;
    this._actPersonal = b.personal || [];
    this._actHoras = b.horas || { de: '', motivo: '' };
    this._actRecursos = b.recursos || [];
    this._actAtenciones = b.atenciones || [];
    this._actFotos = Object.assign(this._actFotos, b.fotos);
    this._actIdCliente = b.idCliente || null;
    this._actPintar();
  },

  /* Minutos que dura. Si la hora de fin es menor, el turno pasó la medianoche (igual que _calcularHoras en el servidor). */
  _minutosActividad(inicio, fin) {
    const min = h => { const x = /^(\d{1,2}):(\d{2})/.exec(h || ''); return x ? x[1] * 60 + +x[2] : NaN; };
    const d = min(fin) - min(inicio);
    return isNaN(d) ? 0 : (d + 1440) % 1440;
  },

  /* '9:05' → '09:05'. En toda la app la hora va en 24 horas. */
  _hora24(h) { const x = /^(\d{1,2}):(\d{2})/.exec(h || ''); return x ? x[1].padStart(2, '0') + ':' + x[2] : ''; },

  /* '26/12/2026, 17:00'. forma: 'corta' = año de dos cifras; 'dia' = sin año. */
  _fechaHora24(v, forma) {
    const f = this._isoADatetimeLocal(v);
    return f ? Number(f.slice(8, 10)) + '/' + f.slice(5, 7) + (forma === 'dia' ? '' : '/' + f.slice(forma === 'corta' ? 2 : 0, 4)) + ', ' + f.slice(11, 16) : '';
  },

  /* '17:00' → '5 de la tarde'. */
  _horaEnPalabras(h) {
    const x = /^(\d{1,2}):(\d{2})/.exec(h || ''); if (!x) return '';
    const n = +x[1], enPunto = x[2] === '00';
    return (n % 12 || 12) + (enPunto ? '' : ':' + x[2])
      + (!n && enPunto ? ' de la noche' : n < 6 ? ' de la madrugada' : n < 12 ? ' de la mañana' : n === 12 && enPunto ? ' del mediodía' : n < 19 ? ' de la tarde' : ' de la noche');
  },

  /* Lo escrito → 'HH:MM'. '' = vacío, null = esa hora no existe. */
  _leerHora24(t) {
    t = String(t || '').trim(); if (!t) return '';
    const x = /^(\d{1,2})$/.exec(t) || /^(\d{1,2})[:.](\d{2})$/.exec(t) || /^(\d{1,2})(\d{2})$/.exec(t);
    return !x || x[1] > 23 || (x[2] || 0) > 59 ? null : x[1].padStart(2, '0') + ':' + (x[2] || '00');
  },

  /* La casilla de hora del navegador sale en 12 o 24 horas según el teléfono. Se esconde y sigue guardando el valor
     (mismo id y formato: borradores y envío no cambian); encima va una casilla propia, siempre de 24 horas. */
  _h24Montar(raiz) {
    raiz.querySelectorAll('input[type="time"], input[type="datetime-local"]').forEach(el => {
      if (el.classList.contains('h24-dueno')) return;
      const lab = el.closest('label') || (el.parentElement && el.parentElement.querySelector('label')), conFecha = el.type !== 'time';
      const rotulo = this._esc((lab && lab.firstChild && lab.firstChild.textContent || 'Hora').trim());
      const caja = document.createElement('span');
      caja.className = 'h24';
      caja.innerHTML = (conFecha ? '<input type="date" data-h24="fecha" aria-label="' + rotulo + ': fecha" oninput="app._h24Escribe(this)">' : '')
        + '<input type="text" data-h24="hora" inputmode="numeric" maxlength="5" autocomplete="off" placeholder="--:--" aria-label="' + rotulo + ': hora de 24 horas" onfocus="this.select()" oninput="app._h24Escribe(this)" onblur="app._h24Sale(this)">'
        + '<small class="h24-dice" aria-live="polite"></small>';
      el.before(caja);
      el.classList.add('h24-dueno');
      // Cualquier parte de la app que ponga el valor (borrador, «hora de ahora», «2 h») se ve también en la casilla propia.
      const nat = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
      Object.defineProperty(el, 'value', { configurable: true, get() { return nat.get.call(this); }, set(v) { nat.set.call(this, v); app._h24Sincronizar(this); } });
      el._h24Pon = v => nat.set.call(el, v);
      this._h24Sincronizar(el);
    });
  },

  _h24Sincronizar(dueno) {
    const caja = dueno.previousElementSibling, v = dueno.value, f = caja.querySelector('[data-h24="fecha"]'), h = caja.querySelector('[data-h24="hora"]');
    if (f) f.value = v.slice(0, 10);
    h.value = f ? v.slice(11, 16) : v.slice(0, 5);
    h.classList.remove('cbvi-campo-error');
    this._h24Decir(caja, h.value);
  },

  _h24Decir(caja, h, error) {
    const d = caja.querySelector('.h24-dice');
    d.classList.toggle('mal', !!error);
    d.textContent = error || this._horaEnPalabras(h) || 'Ejemplo: 1700 = 5 de la tarde';
  },

  _h24Escribe(el) {
    const caja = el.closest('.h24'), dueno = caja.nextElementSibling, hora = caja.querySelector('[data-h24="hora"]'), fecha = caja.querySelector('[data-h24="fecha"]');
    const t = hora.value.trim(), completa = /^\d{4}$|^\d{1,2}[:.]\d{2}$/.test(t), h = this._leerHora24(t);
    if (completa && h && el === hora) hora.value = h;
    if (fecha && el === hora) {
      if (!t && dueno.id !== 'f_fecha_llamada' && fecha.value) { caja.dataset.fecha = fecha.value; fecha.value = ''; }   // borró la hora: el campo queda vacío
      else if (h && !fecha.value) fecha.value = caja.dataset.fecha || this._h24FechaProbable(dueno.id);
    }
    this._h24Decir(caja, h || '', (completa || t.length > 4) && !h ? 'Esa hora no existe. Va de 00:00 a 23:59.' : '');
    this._h24Guardar(dueno, completa && h ? h : '', fecha);
  },

  /* Al salir se completa lo que quedó corto: 9 → 09:00, 930 → 09:30. */
  _h24Sale(el) {
    const caja = el.closest('.h24'), fecha = caja.querySelector('[data-h24="fecha"]'), h = this._leerHora24(el.value);
    if (h) el.value = h;
    this._h24Decir(caja, h || '', h === null ? 'Esa hora no existe. Va de 00:00 a 23:59.' : !h && fecha && fecha.value ? 'Falta la hora.' : '');
    this._h24Guardar(caja.nextElementSibling, h || '', fecha);
  },

  _h24Guardar(dueno, h, fecha) {
    const v = !h ? '' : !fecha ? h : fecha.value ? fecha.value + 'T' + h : '';
    if (v === dueno.value) return;
    dueno._h24Pon(v);
    dueno.dispatchEvent(new Event('input', { bubbles: true }));
  },

  /* La del paso anterior que ya tenga fecha; si no hay, hoy. */
  _h24FechaProbable(id) {
    const orden = ['f_fecha_llamada', 'f_fecha_salida', 'f_fecha_llegada', 'f_fecha_cierre'], i = orden.indexOf(id);
    const antes = orden.slice(0, Math.max(i, 0)).map(x => ((document.getElementById(x) || {}).value || '').slice(0, 10)).filter(Boolean).pop();
    return antes || this.fechaLocalISO(new Date()).slice(0, 10);
  },

  /* Antes de seguir o guardar: una hora a medio escribir se completa y una que no existe se señala, no se pierde callada. */
  _h24Bien(raiz) {
    try {
      const horas = [...raiz.querySelectorAll('.h24 [data-h24="hora"]')];
      horas.forEach(h => { if (h.value.trim()) this._h24Sale(h); });
      const malas = horas.filter(h => { const c = h.closest('.h24'), f = c.querySelector('[data-h24="fecha"]'); return !c.nextElementSibling.value && (h.value.trim() || (f && f.value)); });
      if (!malas.length) return true;
      const dueno = malas[0].closest('.h24').nextElementSibling;
      if (this._pasosActivo && dueno.id.indexOf('f_fecha_') === 0 && this._paso !== 'cuando') this._pasosIr('cuando');
      malas.forEach(h => { this._h24Sale(h); h.classList.add('cbvi-campo-error'); h.addEventListener('input', () => h.classList.remove('cbvi-campo-error'), { once: true }); });
      malas[0].scrollIntoView({ block: 'center' });
      this.toast(!malas[0].value.trim() ? 'Hay una fecha sin su hora. Póngala o borre la fecha.' : this._leerHora24(malas[0].value) ? 'Hay una hora sin su fecha.' : 'La hora ' + malas[0].value.trim() + ' no existe. Va de 00:00 a 23:59.', 'error');
      return false;
    } catch (e) { return true; }
  },

  /* El que se ve: el campo escondido no se puede enfocar ni mostrar. */
  _campoVisible(id) {
    const el = document.getElementById(id);
    return el && el.classList && el.classList.contains('h24-dueno') ? el.previousElementSibling.querySelector('[data-h24="hora"]') : el;
  },

  _masMinutos(h, min) {
    const x = /^(\d{1,2}):(\d{2})/.exec(h || ''); if (!x) return '';
    const t = ((x[1] * 60 + +x[2] + min) % 1440 + 1440) % 1440;
    return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
  },

  /* Desde cuántos minutos hay que confirmar y decir por qué (el servidor usa el mismo límite: _horasLargas). */
  _duraMucho(tipo, m) { return m >= (/pernotar/i.test(tipo || '') ? 900 : 720); },

  _punto(t) { return /\.$/.test(t) ? t : t + '.'; },

  _rangoHoras(hi, hf) { return !hi ? 'Sin hora de inicio' : !hf ? 'Desde las ' + this._hora24(hi) + ', sin hora de fin' : 'De ' + this._hora24(hi) + ' a ' + this._hora24(hf) + (this._hora24(hf) < this._hora24(hi) ? ' del día siguiente' : ''); },

  _fechaCorta(iso) {
    const d = new Date(String(iso || '').slice(0, 10) + 'T12:00:00');
    return isNaN(d) ? '' : ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'][d.getDay()] + ' ' + d.getDate() + ' ' + ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'][d.getMonth()] + ' ' + d.getFullYear();
  },

  /* Horas de quien estuvo menos tiempo; '' = estuvo toda la actividad. */
  _horasPropiasDe(p, m) { const h = Number(p.horasPropias); return h > 0 && h * 60 < m ? h : ''; },

  _selTiempo(p, i, m, alCambiar) {
    if (m < 60) return '';
    const propia = this._horasPropiasDe(p, m), ops = [];
    for (let t = Math.ceil(m / 30) * 30 - 30; t >= 30; t -= 30) ops.push(t / 60);
    if (propia !== '' && !ops.includes(propia)) ops.push(propia);
    return '<select data-i="' + i + '" aria-label="Tiempo que estuvo ' + this._esc(p.nombre || '') + '" onchange="app.' + alCambiar + '(+this.dataset.i,this.value)"><option value="">Todo el tiempo</option>'
      + ops.sort((a, b) => b - a).map(h => '<option value="' + h + '"' + (h === propia ? ' selected' : '') + '>Solo ' + this._textoDuracion(Math.round(h * 60)) + '</option>').join('') + '</select>';
  },

  _textoDuracion(m) { return [Math.floor(m / 60) ? Math.floor(m / 60) + ' h' : '', m % 60 ? m % 60 + ' min' : ''].filter(Boolean).join(' '); },

  _actPintarDuracion() {
    const el = document.getElementById('actDuracion');
    if (!el) return;
    const v = id => document.getElementById(id).value, hi = v('actHoraInicio'), hf = v('actHoraFin'), m = this._minutosActividad(hi, hf);
    el.textContent = !hi ? '' : !hf ? 'Sin hora de fin no se cuentan horas a nadie.' : !m ? 'La hora de inicio y la de fin son iguales.'
      : 'Dura ' + this._textoDuracion(m) + '. ' + this._punto(this._rangoHoras(hi, hf));
    document.querySelectorAll('#actCuanto button').forEach(b => b.setAttribute('aria-pressed', String(!!hi && m === b.dataset.h * 60)));
    this._actPintarLargas(hi, hf, m, v('actTipo'));
    if (m !== this._actMin) { this._actMin = m; this._renderPersonalActividad(); }
  },

  /* Tantas horas casi siempre son un turno mal puesto (12 h de más): se ofrece la corrección de un toque y, si sí fueron, se pide el motivo. */
  _actPintarLargas(hi, hf, m, tipo) {
    const caja = document.getElementById('actLargas'), larga = this._duraMucho(tipo, m), si = larga && this._actHoras.de === hi + hf;
    const clave = larga ? [hi, hf, si].join() : '';
    if (!caja || caja.dataset.clave === clave) return;   // no se repinta mientras escribe el motivo
    caja.dataset.clave = clave; caja.hidden = !larga;
    const dur = this._textoDuracion(m);
    caja.innerHTML = !larga ? '' : '<p><b>¿Fueron ' + dur + '?</b> Es mucho tiempo. Revise las horas: las 5 de la tarde son las 17:00.</p>'
      + (m > 720 ? '<button type="button" class="btn-linea" data-fin="' + this._masMinutos(hf, 720) + '" onclick="app._actTermino(this.dataset.fin)">Terminó a las ' + this._hora24(this._masMinutos(hf, 720)) + ' (' + this._textoDuracion(m - 720) + ')</button>' : '')
      + '<button type="button" class="btn-linea" aria-pressed="' + si + '" onclick="app._actSiFueron()">Sí, fueron ' + dur + '</button>'
      + (si ? '<label for="actHorasMotivo">¿Por qué tantas horas? *</label><input type="text" id="actHorasMotivo" maxlength="200" placeholder="Ej: apoyo toda la noche en el puerto" value="' + this._esc(this._actHoras.motivo) + '" oninput="app._actHoras.motivo=this.value"><p style="margin:8px 0 0">Un administrador las revisa antes de sumarlas.</p>' : '');
  },

  _actTermino(fin) { document.getElementById('actHoraFin').value = fin; this._actPintarDuracion(); this._actTocada(); },

  _actSiFueron() {
    this._actHoras = { de: document.getElementById('actHoraInicio').value + document.getElementById('actHoraFin').value, motivo: this._actHoras.motivo };
    this._actPintarDuracion(); this._actTocada();
    const el = document.getElementById('actHorasMotivo'); if (el) el.focus();
  },

  _actDuro(horas) {
    const hi = document.getElementById('actHoraInicio');
    if (!hi.value) { this.toast('Ponga primero la hora de inicio', 'error'); this._campoVisible('actHoraInicio').focus(); return; }
    this._actTermino(this._masMinutos(hi.value, horas * 60));
  },

  /* Pura. Lo que conviene revisar antes de guardar; no impide guardar. */
  _avisosActividad(d) {
    const a = [], m = this._minutosActividad(d.hi, d.hf);
    if (!d.hf) a.push('No puso la hora de fin: quedará con 0 horas para todas las personas.');
    else if (!m) a.push('La hora de inicio y la de fin son iguales: quedará con 0 horas.');
    else if (this._duraMucho(d.tipo, m)) { if (!d.motivo) a.push('Serían ' + this._textoDuracion(m) + '. Revise las horas.'); }
    else if (d.hf < d.hi && d.tipo !== 'Pernotar') a.push('La hora de fin es menor que la de inicio: se contarán ' + this._textoDuracion(m) + ', hasta el día siguiente.');
    if (d.fecha > d.hoy) a.push('La fecha todavía no ha llegado.');
    if (!d.personal.some(p => p.esEncargado)) a.push('No marcó encargado: quedará ' + d.usuario + '.');
    d.atenciones.forEach((t, i) => {
      const falta = [!t.tipo && 'el tipo', !t.paciente && 'el nombre', !t.descripcion && 'qué se le hizo'].filter(Boolean);
      if (falta.length) a.push('A la atención ' + (i + 1) + ' le falta ' + falta.join(', ') + '.');
    });
    return a;
  },

  _actFotos: { inicio: null, medio: null, fin: null, f4: null, f5: null, f6: null },
  _actPersonal: [],
  _actHoras: { de: '', motivo: '' },
  _actRecursos: [],
  _actAtenciones: [],

  async cargarFotoActividad(tipo, input) {
    const file = input.files[0];
    if (!file) return;
    // v5.59 FIX: comprimir igual que los reportes (antes mandaba la foto CRUDA
    // de 3-12 MB → con internet lento el envío fallaba y la foto nunca se
    // guardaba en Drive → columna vacía → "foto fantasma"). Ahora ~200 KB.
    const prev = document.getElementById('prevFoto' + tipo.charAt(0).toUpperCase() + tipo.slice(1));
    if (prev) prev.innerHTML = '<span style="font-size:11px;color:#999;">Comprimiendo...</span>';
    try {
      const dataUrl = await this.comprimirImagen(file, 1280, 0.7);
      this._actFotos[tipo] = dataUrl;
      this._actTocada();
    } catch (e) { this.toast('No se pudo procesar la foto', 'error'); }
    input.value = '';   // para poder elegir otra vez la misma
    this._actPintar();
  },

  // ═══ v6.42: ATENCIONES MÚLTIPLES dentro de una actividad ═══
  // Cada atención lleva datos básicos + hasta 3 fotos propias (aparte de las 6 de la
  // actividad). Viven en this._actAtenciones y viajan como JSON al backend. Los inputs de
  // texto actualizan el modelo EN EL SITIO (sin re-render) para no perder el foco al escribir;
  // solo agregar/quitar atención o foto vuelve a pintar la lista.
  _actAtencionTipos: ['Primeros auxilios','Traslado a centro médico','Valoración','Otro'],

  agregarAtencion() {
    if (!Array.isArray(this._actAtenciones)) this._actAtenciones = [];
    if (this._actAtenciones.length >= 20) { this.toast('Máximo 20 atenciones por actividad', 'error'); return; }
    if (this._actAtenciones.length > this._atencionesParaEnviar().length) { this.toast('Llene primero la atención que está vacía', 'error'); return; }
    this._actAtenciones.push({ tipo: '', paciente: '', documento: '', hora: '', descripcion: '', fotos: [] });
    this._renderAtenciones();
  },

  quitarAtencion(i) {
    if (!this._actAtenciones) return;
    this._actAtenciones.splice(i, 1);
    this._renderAtenciones();
  },

  _setAtencionCampo(i, campo, valor) {
    if (this._actAtenciones && this._actAtenciones[i]) this._actAtenciones[i][campo] = valor;
  },

  async cargarFotoAtencion(i, input) {
    const file = input.files[0];
    if (!file) return;
    const at = this._actAtenciones && this._actAtenciones[i];
    if (!at) return;
    if (!Array.isArray(at.fotos)) at.fotos = [];
    if (at.fotos.length >= 3) { this.toast('Máximo 3 fotos por atención', 'error'); input.value = ''; return; }
    try {
      const dataUrl = await this.comprimirImagen(file, 1280, 0.7);
      at.fotos.push(dataUrl);
      this._renderAtenciones();
    } catch (e) { this.toast('No se pudo procesar la foto', 'error'); }
    input.value = '';
  },

  quitarFotoAtencion(i, j) {
    const at = this._actAtenciones && this._actAtenciones[i];
    if (!at || !Array.isArray(at.fotos)) return;
    at.fotos.splice(j, 1);
    this._renderAtenciones();
  },

  // Solo las atenciones con algún dato (evita mandar tarjetas vacías que el usuario abrió y no llenó).
  _atencionesParaEnviar() {
    return (this._actAtenciones || []).filter(a => a && (a.tipo || a.paciente || a.documento || a.hora || a.descripcion || (a.fotos && a.fotos.length)));
  },

  _renderAtenciones() {
    this._actTocada();
    const cont = document.getElementById('actAtencionesLista');
    if (!cont) return;
    const ats = this._actAtenciones || [];
    if (!ats.length) { cont.innerHTML = ''; return; }
    cont.innerHTML = ats.map((a, i) => {
      const ops = this._actAtencionTipos.map(t => `<option${a.tipo===t?' selected':''}>${app._esc(t)}</option>`).join('');
      const fotos = (a.fotos || []).map((f, j) =>
        `<div style="position:relative;width:60px;height:60px;">
           <img src="${f}" style="width:100%;height:100%;object-fit:cover;border-radius:6px;">
           <button type="button" onclick="app.quitarFotoAtencion(${i},${j})" style="position:absolute;top:-6px;right:-6px;background:#d81f27;color:#fff;border:none;border-radius:50%;width:20px;height:20px;line-height:1;cursor:pointer;font-size:12px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
         </div>`).join('');
      const btnFoto = (a.fotos || []).length < 3
        ? `<label style="width:60px;height:60px;background:#f5f5f5;border:2px dashed #ddd;border-radius:6px;display:flex;align-items:center;justify-content:center;cursor:pointer;">
             <span style="font-size:18px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="14" r="4"/></svg></span>
             <input type="file" accept="image/*" style="display:none" onchange="app.cargarFotoAtencion(${i},this)">
           </label>` : '';
      return `<div style="border:1px solid #eee;border-radius:10px;padding:12px;margin-bottom:10px;background:#fafafa;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <b style="font-size:13px;color:#1a5276;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/></svg> Atención ${i+1}</b>
          <button type="button" onclick="app.quitarAtencion(${i})" style="background:#fdecea;color:#c0392b;border:none;border-radius:6px;padding:4px 10px;cursor:pointer;font-size:12px;font-weight:700;">Quitar</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">
          <select onchange="app._setAtencionCampo(${i},'tipo',this.value)" style="padding:8px;border:1px solid #ddd;border-radius:6px;font-size:14px;"><option value="">Tipo de atención...</option>${ops}</select>
          <input type="time" value="${app._esc(a.hora||'')}" oninput="app._setAtencionCampo(${i},'hora',this.value)" style="padding:8px;border:1px solid #ddd;border-radius:6px;font-size:14px;">
          <input type="text" value="${app._esc(a.paciente||'')}" placeholder="Nombre del paciente" oninput="app._setAtencionCampo(${i},'paciente',this.value)" style="padding:8px;border:1px solid #ddd;border-radius:6px;font-size:14px;">
          <input type="text" value="${app._esc(a.documento||'')}" placeholder="Documento (opcional)" oninput="app._setAtencionCampo(${i},'documento',this.value)" style="padding:8px;border:1px solid #ddd;border-radius:6px;font-size:14px;">
        </div>
        <textarea rows="2" placeholder="Descripción de la atención" oninput="app._setAtencionCampo(${i},'descripcion',this.value)" style="width:100%;padding:8px;border:1px solid #ddd;border-radius:6px;font-size:14px;box-sizing:border-box;resize:none;margin-bottom:8px;">${app._esc(a.descripcion||'')}</textarea>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">${fotos}${btnFoto}</div>
      </div>`;
    }).join('');
    this._h24Montar(cont);
  },

  _buscarTimer: null,
  buscarPersonalActividad(q) {
    clearTimeout(this._buscarTimer);
    const sug = document.getElementById('actSugerencias');
    if (!q || q.trim().length < 1) { sug.style.display = 'none'; return; }
    sug.innerHTML = '<div style="padding:10px;color:#999;font-size:13px;">Buscando...</div>';
    sug.style.display = 'block';
    this._buscarTimer = setTimeout(() => this._ejecutarBusqueda(q.trim()), 400);
  },

  async _ejecutarBusqueda(q) {
    const sug = document.getElementById('actSugerencias');
    try {
      const resp = await fetch(URL_BACKEND, {
        method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ accion: 'buscarPersonalCBVI', q })
      });
      const data = await resp.json();
      if (!data.ok || !data.resultados.length) {
        sug.innerHTML = '<div class="empty-state empty-compact" style="padding:10px;color:#999;font-size:13px;"><svg class="empty-art" viewBox="0 0 128 96" aria-hidden="true" focusable="false"><use href="#empty-search" xlink:href="#empty-search" xmlns:xlink="http://www.w3.org/1999/xlink"></use></svg>Sin resultados — usa el botón de persona nueva</div>';
        return;
      }
      // v5.63 (BUG duplicados): red de seguridad — si el backend devuelve la
      // misma persona 2 veces (con y sin cédula, tilde/Ñ), mostrar solo una:
      // gana la que tiene cédula.
      const _vistosNorm = {};
      data.resultados.forEach(per => {
        const k = this._normFuerte(per.nombre);
        if (!_vistosNorm[k] || (per.cedula && !_vistosNorm[k].cedula)) _vistosNorm[k] = per;
      });
      data.resultados = Object.values(_vistosNorm);
      // v5.95 (I10): el objeto ya no viaja como JSON dentro del onclick (una
      // comilla/carácter raro en el nombre rompía el handler) — se guarda en
      // _busqPersonalRes y el div solo lleva el índice en data-i.
      this._busqPersonalRes = data.resultados;
      sug.innerHTML = data.resultados.map((per, i) => {
        return `<div data-i="${i}" onclick="app.seleccionarPersonalActividad(app._busqPersonalRes[this.dataset.i])"
          style="padding:10px 14px;cursor:pointer;border-bottom:1px solid #f0f0f0;font-size:14px;">
          <strong>${app._esc(per.nombre)}</strong><br>
          <span style="color:#666;font-size:12px;">CC: ${app._esc(per.cedula)} | ${app._esc(per.rango)}</span>
        </div>`;
      }).join('');
      sug.style.display = 'block';
    } catch(e) {
      sug.innerHTML = '<div style="padding:10px;color:#c00;font-size:13px;">Error de conexión</div>';
    }
  },

  _mismaPersona(a, b) {
    const ca = this._cedKey(a.cedula), cb = this._cedKey(b.cedula);
    return ca && cb ? ca === cb : this._normFuerte(a.nombre) === this._normFuerte(b.nombre);
  },

  seleccionarPersonalActividad(p) {
    document.getElementById('actSugerencias').style.display = 'none';
    document.getElementById('actBuscarPersonal').value = '';
    if (this._actPersonal.some(x => this._mismaPersona(x, p))) { this.toast(p.nombre + ' ya está en la lista', 'error'); return; }
    this._actPersonal.push(p);
    this._renderPersonalActividad();
    this.toast(p.nombre + ' agregado', 'exito');
  },

  /* Antes de crear una persona nueva mira si ya está en la base: escribirla otra vez la duplicaba. */
  async agregarPersonalNuevoActividad() {
    const v = id => (document.getElementById(id).value || '').trim();
    const nombre = v('actNuevoNombre').toUpperCase().replace(/\s+/g, ' '), cedula = v('actNuevoCedula').replace(/[.\s-]/g, '');
    if (!nombre || !cedula) { this.toast('Nombre y cédula son obligatorios', 'error'); return false; }
    if (nombre.split(' ').length < 2) { this.toast('Escriba el nombre y el apellido', 'error'); return false; }
    { const n = this._analizarNombre(nombre); if (n.estado === 'varias' && n.seguro) { this.toast('Agregue una sola persona a la vez', 'error'); return false; } }
    if (cedula.replace(/\D/g, '').length < 5 || cedula.length > 15 || (/^\d+$/.test(cedula) && cedula.length > 11)) { this.toast('Revise la cédula: debe tener entre 5 y 11 números', 'error'); return false; }
    const limpiar = () => { ['actNuevoNombre', 'actNuevoCedula', 'actNuevoTel'].forEach(id => { document.getElementById(id).value = ''; }); document.getElementById('actFormNuevo').style.display = 'none'; };
    const nueva = { nombre, cedula, rango: v('actNuevoRango') || 'BOMBERO', telefono: v('actNuevoTel'), email: '', esNuevo: true };
    if (this._actPersonal.some(x => this._mismaPersona(x, nueva))) { limpiar(); this.toast(nombre + ' ya está en la lista', 'error'); return true; }
    const igual = this._nombreDeBase(nombre), parecido = igual || this._sugerirNombres(nombre)[0];
    if (parecido && (igual || await this._confirmarAsync('En la base de personal ya está <b>' + this._esc(parecido) + '</b>.<br><br>¿Es la misma persona?', 'Sí, es la misma', 'No, es otra'))) {
      let deBase = null;
      try { deBase = ((await this._pedir({ accion: 'buscarPersonalCBVI', q: parecido }, 20000)).resultados || []).find(x => this._normFuerte(x.nombre) === this._normFuerte(parecido)); } catch (e) {}
      limpiar();
      this.seleccionarPersonalActividad(deBase || { nombre: parecido, cedula, rango: nueva.rango, telefono: nueva.telefono, email: '' });
      return true;
    }
    this._actPersonal.push(nueva);
    this._renderPersonalActividad();
    limpiar();
    this.toast(nombre + ' agregado', 'exito');
    return true;
  },

  _renderPersonalActividad() {
    this._actTocada();
    const cont = document.getElementById('actPersonalLista'), min = this._actMin || 0;
    if (!this._actPersonal.length) { cont.innerHTML = '<div class="empty-state empty-compact" style="color:#666;font-size:13px;text-align:center;padding:10px;"><svg class="empty-art" viewBox="0 0 128 96" aria-hidden="true" focusable="false"><use href="#empty-personnel" xlink:href="#empty-personnel" xmlns:xlink="http://www.w3.org/1999/xlink"></use></svg>Sin personal aún</div>'; return; }
    cont.innerHTML = '<p class="act-cuenta">' + this._actPersonal.length + (this._actPersonal.length === 1 ? ' persona' : ' personas') + '. Marque quién estuvo encargado' + (min < 60 ? '' : ' y, si alguien estuvo menos tiempo, cuánto') + '.</p>'
      + this._actPersonal.map((p, i) => this._filaPersona(p, i, min, '_toggleEncargado', '_actTiempo', '_quitarPersonalActividad')).join('');
  },

  _filaPersona(p, i, min, encargar, tiempo, quitar) {
    const enc = !!p.esEncargado, nombre = app._esc(p.nombre || '(sin nombre)');
    return '<div class="act-persona"><div><strong>' + nombre + '</strong>' + (p.esNuevo ? ' <small>Persona nueva</small>' : '')
      + '<small>CC: ' + app._esc(p.cedula || '-') + (p.rango ? ' | ' + app._esc(p.rango) : '') + '</small></div>'
      + '<button type="button" data-i="' + i + '" aria-pressed="' + enc + '" aria-label="' + nombre + ': encargado" onclick="app.' + encargar + '(+this.dataset.i)">' + (enc ? '★ Encargado' : 'Encargado') + '</button>' + this._selTiempo(p, i, min, tiempo)
      + '<button type="button" class="quitar" data-i="' + i + '" aria-label="Quitar a ' + nombre + '" onclick="app.' + quitar + '(+this.dataset.i)">Quitar</button></div>';
  },

  _actTiempo(i, v) { this._actPersonal[i].horasPropias = v === '' ? '' : +v; this._actTocada(); },

  /* Marcar varias personas de una vez. Devuelve las elegidas, o [] si cancela. */
  async _elegirPersonas(yaEstan) {
    let base = [];
    try { base = (await this._pedir({ accion: 'listarTodoPersonal' }, 15000)).personal || []; } catch (e) {}
    if (!base.length) base = this._rosterVigente().map(nombre => ({ nombre, cedula: '', rango: '', telefono: '' }));   // sin señal: el servidor completa la cédula
    return new Promise(listo => {
      const modal = document.createElement('div');
      modal.className = 'cbvi-modal-js elegir-varias';
      modal.innerHTML = '<div role="dialog" aria-modal="true" aria-label="Elegir personas"><h3>¿Quiénes estuvieron?</h3><input type="search" placeholder="Buscar por nombre" aria-label="Buscar por nombre"><div class="lista">'
        + base.map((p, i) => { const ya = yaEstan.some(x => this._mismaPersona(x, p)); return '<label data-n="' + this._esc(this._normFuerte(p.nombre)) + '"><input type="checkbox" value="' + i + '"' + (ya ? ' checked disabled' : '') + '> ' + this._esc(p.nombre) + (ya ? ' (ya está)' : '') + '</label>'; }).join('')
        + '</div><button type="button" class="btn-linea lleno" data-ok>Agregar</button><button type="button" class="btn-linea" data-no>Cancelar</button></div>';
      document.body.appendChild(modal);
      const marcadas = () => [...modal.querySelectorAll('.lista input:checked:not(:disabled)')], ok = modal.querySelector('[data-ok]');
      const fin = r => { this._cerrarModalJS(modal); listo(r); };
      modal.addEventListener('change', () => { const n = marcadas().length; ok.textContent = n ? 'Agregar ' + n : 'Agregar'; });
      modal.querySelector('[type=search]').oninput = e => { const q = this._normFuerte(e.target.value); modal.querySelectorAll('.lista label').forEach(l => { l.hidden = !!q && !l.dataset.n.includes(q); }); };
      ok.onclick = () => fin(marcadas().map(c => base[c.value]));
      modal.querySelector('[data-no]').onclick = () => fin([]);
    });
  },

  async _actElegirVarias(btn) {
    await this._conBloqueo(btn, 'Abriendo la lista...', async () => {
      const nuevas = await this._elegirPersonas(this._actPersonal);
      nuevas.forEach(p => { if (!this._actPersonal.some(x => this._mismaPersona(x, p))) this._actPersonal.push(Object.assign({}, p)); });
      if (nuevas.length) this._renderPersonalActividad();
    });
  },

  _toggleEncargado(idx) {
    this._actPersonal.forEach((p,i)=>p.esEncargado=(i===idx?!p.esEncargado:false));
    this._renderPersonalActividad();
  },

  _quitarPersonalActividad(idx) {
    this._actPersonal.splice(idx, 1);
    this._renderPersonalActividad();
  },

  /* ═══════ v6.09: RECURSOS / VEHÍCULOS DE UNA ACTIVIDAD ═══════
     Lo reportó Jeferson ("pongo Germán y no me aparece el autocompletado").
     Al buscar la causa apareció algo más grande: la sección entera era
     DECORADO. El HTML estaba completo (#actRecursoTipo, #actRecursoCodigo,
     #actRecursoResponsable, #actRecursoSug, #actRecursosLista) pero NINGUNO
     de esos cinco elementos se leía nunca desde app.js, y `_actRecursos` se
     declaraba, se reseteaba y se enviaba al backend sin recibir jamás un
     push. Encima el botón " Agregar vehículo" llamaba a `agregarRecurso()`,
     que pertenece al formulario de EMERGENCIA y escribe en #tablaRecursos:
     la fila se agregaba a otra pantalla, invisible desde acá.
     Consecuencia real: TODO vehículo y maquinista anotado en una actividad se
     descartó en silencio. El backend siempre estuvo listo (crearActividad ya
     escribía en Recursos_Actividad y obtenerActividad ya los leía de vuelta);
     el único lado roto era este. */
  agregarRecursoActividad() {
    const elTipo = document.getElementById('actRecursoTipo');
    const elCod  = document.getElementById('actRecursoCodigo');
    const elResp = document.getElementById('actRecursoResponsable');
    const tipo = (elTipo && elTipo.value || '').trim();
    if (!tipo) { this.toast('Elige el tipo de vehículo', 'error'); return; }
    const codigo = (elCod && elCod.value || '').trim();
    // La cédula sale del autocompletado (data-ced). Si el nombre se escribió a
    // mano queda vacía, igual que antes: es un dato mejor cuando está, nunca un
    // requisito (un maquinista de apoyo puede no estar en la base).
    const responsableCedula = (elResp && elResp.dataset && elResp.dataset.ced || '').trim();
    const responsable = this._nombreParaActividad((elResp && elResp.value || '').toUpperCase().trim(), this._actPersonal, responsableCedula);
    if (responsable === null) return;
    // Mismo vehículo dos veces en la misma actividad no aporta y ensucia el
    // conteo. Se compara por tipo+código: la misma máquina puede ir con otra
    // placa/código sólo si de verdad es otra unidad.
    const yaEsta = this._actRecursos.some(r =>
      String(r.tipo||'').toUpperCase() === tipo.toUpperCase() &&
      String(r.codigo||'').toUpperCase() === codigo.toUpperCase());
    if (yaEsta) { this.toast('Ese vehículo ya está en la lista', 'error'); return; }
    this._actRecursos.push({ tipo, codigo, responsable, responsableCedula });
    if (elTipo) elTipo.value = '';
    if (elCod)  elCod.value = '';
    if (elResp) { elResp.value = ''; elResp.dataset.ced = ''; }
    const sug = document.getElementById('actRecursoSug');
    if (sug) sug.style.display = 'none';
    this._renderRecursosActividad();
    this.toast('🚒 ' + tipo + ' agregado', 'exito');
  },

  _renderRecursosActividad() {
    this._actTocada();
    const cont = document.getElementById('actRecursosLista');
    if (!cont) return;
    if (!this._actRecursos.length) { cont.innerHTML = '<div class="empty-state empty-compact" style="color:#999;font-size:13px;text-align:center;padding:10px;"><svg class="empty-art" viewBox="0 0 128 96" aria-hidden="true" focusable="false"><use href="#empty-vehicle" xlink:href="#empty-vehicle" xmlns:xlink="http://www.w3.org/1999/xlink"></use></svg>Sin vehículos aún</div>'; return; }
    // I5: todo a innerHTML pasa por _esc. I10: data-* en vez de meter el índice
    // dentro de una cadena con comillas.
    cont.innerHTML = this._actRecursos.map((r,i) =>
      '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:#f8f8f8;border-radius:8px;margin-bottom:6px;">'
      +'<div><strong style="font-size:14px;">'+app._esc(r.tipo||'(sin tipo)')+'</strong>'+(r.codigo?' <span style="color:#666;font-size:12px;">('+app._esc(r.codigo)+')</span>':'')
      +'<div style="font-size:12px;color:#666;">'+(r.responsable ? '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/></svg> '+app._esc(r.responsable)+(r.responsableCedula?' · CC: '+app._esc(r.responsableCedula):'') : '<span style="color:#b98;">sin maquinista</span>')+'</div></div>'
      +'<button data-i="'+i+'" onclick="app._quitarRecursoActividad(+this.dataset.i)" style="background:none;border:none;color:#c00;font-size:18px;cursor:pointer;">&#x2715;</button>'
      +'</div>'
    ).join('');
  },

  _quitarRecursoActividad(idx) {
    this._actRecursos.splice(idx, 1);
    this._renderRecursosActividad();
  },

  /* Lo que se escribió y no se agregó con su botón se perdía en silencio. Lo agrega, o dice qué falta. */
  async _actRecogerSueltos() {
    const v = id => (document.getElementById(id).value || '').trim();
    const volver = (id, texto) => { const el = document.getElementById(id); this.toast(texto, 'error'); el.scrollIntoView({ block: 'center' }); el.focus(); return false; };
    if (v('actRecursoTipo')) { this.agregarRecursoActividad(); if (v('actRecursoTipo')) return false; }
    else if (v('actRecursoCodigo') || v('actRecursoResponsable')) return volver('actRecursoTipo', 'Escribió datos de un vehículo pero no eligió cuál. Elíjalo o borre lo escrito.');
    if ((v('actNuevoNombre') || v('actNuevoCedula')) && !(await this.agregarPersonalNuevoActividad())) {
      document.getElementById('actFormNuevo').style.display = 'block';
      document.getElementById('actFormNuevo').scrollIntoView({ block: 'center' });
      return false;
    }
    if (v('actBuscarPersonal')) return volver('actBuscarPersonal', 'Escribió "' + v('actBuscarPersonal') + '" pero no lo agregó. Toque el nombre en la lista o bórrelo.');
    return true;
  },

  _actEnviar(payload) {
    const sigue = 'Lo que escribió sigue aquí y quedó como borrador.';
    return this._ventanaEnvio({ titulo: 'Subiendo la actividad…', nota: 'Con fotos puede tardar.', tarea: async () => {
      if (!navigator.onLine) return { ok: false, titulo: 'Sin internet', texto: [sigue, 'Toque Registrar cuando tenga señal.'] };
      let d;
      try { d = await this._pedir(payload); }
      catch (e) { return { ok: false, titulo: 'No hubo respuesta', texto: [sigue, 'Toque Registrar otra vez con mejor señal. Si ya había llegado, no se repite.'] }; }
      if (d.parecida) return { sinAviso: true, parecida: d.parecida };
      if (d.cruces) return { sinAviso: true, cruces: d.cruces };
      if (!d.ok) return { ok: false, titulo: 'El servidor no la aceptó', texto: [d.error || 'Error desconocido', sigue] };
      const f = d._diagFotos || {}, perdidas = ['inicio', 'medio', 'fin', 'f4', 'f5', 'f6'].filter(k => f.recibidas && f.recibidas[k] && !(f.subidas || {})[k]).length + (Number(d.fotosAtencionFaltaron) || 0);
      const dura = this._textoDuracion(Math.round((Number(d.duracion) || 0) * 60));
      return { ok: true, titulo: 'Actividad registrada', texto: [d.horasPorRevisar ? 'Son ' + dura + ': un administrador las revisa antes de sumarlas.' : dura ? 'Quedó con ' + dura + '.' : '', perdidas ? '⚠️ ' + perdidas + (perdidas === 1 ? ' foto no se pudo' : ' fotos no se pudieron') + ' guardar. Avísele al administrador.' : ''] };
    } });
  },

  async guardarActividad(btn) {
    if (this._guardandoActividad) return;
    this._guardandoActividad = true;
    try { await this._conBloqueo(btn, 'Guardando actividad...', async () => {
      if (!this._h24Bien(document.getElementById('actHoraInicio').closest('.pantalla'))) return;
      const v = id => (document.getElementById(id).value || '').trim();
      const falta = [['actTipo', 'el tipo'], ['actDescripcion', 'la descripción'], ['actFecha', 'la fecha'], ['actHoraInicio', 'la hora de inicio']].filter(x => !v(x[0]));
      if (falta.length) {
        falta.forEach(x => this._marcarCampoFalta(x[0]));
        this._campoVisible(falta[0][0]).scrollIntoView({ block: 'center' });
        this.toast('Falta ' + falta.map(x => x[1]).join(', '), 'error');
        return;
      }
      const min = this._minutosActividad(v('actHoraInicio'), v('actHoraFin')), larga = this._duraMucho(v('actTipo'), min);
      const dijoSi = this._actHoras.de === v('actHoraInicio') + v('actHoraFin'), motivo = larga && dijoSi ? this._actHoras.motivo.trim() : '';
      if (larga && !motivo) {
        this._actPintarDuracion(); document.getElementById('actLargas').scrollIntoView({ block: 'center' });
        this.toast(dijoSi ? 'Escriba por qué fueron tantas horas' : 'Son ' + this._textoDuracion(min) + ': diga si está bien o corrija la hora', 'error');
        return;
      }
      if (!(await this._actRecogerSueltos())) return;
      if (!this._actPersonal.length) { document.getElementById('actBuscarPersonal').scrollIntoView({ block: 'center' }); this.toast('Agregue al menos una persona', 'error'); return; }
      const avisos = this._avisosActividad({ tipo: v('actTipo'), fecha: v('actFecha'), hoy: this.fechaLocalISO(new Date()).slice(0, 10), hi: v('actHoraInicio'), hf: v('actHoraFin'), motivo,
        personal: this._actPersonal, atenciones: this._atencionesParaEnviar(), usuario: this.usuario.nombreCompleto || this.usuario.nombre || 'usted' });
      if (avisos.length && !(await this._confirmarAsync('<b>Revise antes de guardar:</b><br><br>' + avisos.map(a => '• ' + this._esc(a)).join('<br>'), 'Guardar así', 'Corregir'))) return;
      // idCliente estable por intento: el servidor ignora los envíos repetidos del mismo formulario.
      if (!this._actIdCliente) this._actIdCliente = this.uuid();
      await this._actGuardarBorrador();
      const payload = {
        accion: 'crearActividad',
        idCliente: this._actIdCliente,
        revisarParecida: true, revisarCruces: true, horasMotivo: motivo,
        tipo: v('actTipo'), descripcion: v('actDescripcion'), fecha: v('actFecha'),
        horaInicio: v('actHoraInicio'),
        horaFin: v('actHoraFin'),
        lugar: v('actLugar'),
        novedades: v('actNovedades'),
        personal: this._actPersonal.map(p => Object.assign({}, p, { horasPropias: this._horasPropiasDe(p, min) })),
        recursos: this._actRecursos,
        registradoPor: this.usuario.nombre,
        emailRegistrador: this.usuario.email,
        comandante: (this._actPersonal.find(p=>p.esEncargado)||{}).nombre || this.usuario.nombre,
        modalidad: (document.querySelector('input[name="actModalidad"]:checked')||{}).value || 'Voluntaria',
        atenciones: this._atencionesParaEnviar(),
        fotoInicio: this._actFotos.inicio,
        fotoMedio: this._actFotos.medio,
        fotoFin: this._actFotos.fin,
        foto4: this._actFotos.f4,
        foto5: this._actFotos.f5,
        foto6: this._actFotos.f6
      };
      let r = await this._actEnviar(payload);
      if (r.parecida) {
        const p = r.parecida;
        const otra = await this._confirmarAsync('<b>Ya hay una actividad parecida ese día:</b><br><br>' + this._esc([p.tipo, p.horaInicio, p.lugar].filter(Boolean).join(' · ')) + '<br>' + this._esc(p.descripcion)
          + '<br>La registró ' + this._esc(p.registradoPor || 'otra persona') + '.<br><br>¿La suya es otra distinta?', 'Es otra, guardarla', 'Es la misma');
        if (!otra) { this.toast('No se guardó otra vez. Si no la necesita, salga y empiece otra.', 'info'); return; }
        payload.confirmada = true;
        r = await this._actEnviar(payload);
      }
      if (r.cruces) {
        const seguir = await this._confirmarAsync('<b>Ya están en otra actividad a esa hora:</b><br><br>' + r.cruces.map(c => '• ' + this._esc(c.persona + ': ' + c.con + ', ' + this._rangoHoras(c.horaInicio, c.horaFin).toLowerCase())).join('<br>')
          + '<br><br>Si estuvieron menos tiempo en una, póngalo en “Tiempo”. Así no se cuentan dos veces.', 'Guardar así', 'Corregir');
        if (!seguir) return;
        payload.crucesVistos = true;
        r = await this._actEnviar(payload);
      }
      if (!r.ok) return;
      DB.guardarConfig('actividadUltima:' + this.usuario.email, { tipo: payload.tipo, descripcion: payload.descripcion, lugar: payload.lugar, modalidad: payload.modalidad,
        personal: this._actPersonal.map(p => ({ nombre: p.nombre, cedula: p.cedula, rango: p.rango, telefono: p.telefono, esEncargado: !!p.esEncargado })), recursos: this._actRecursos }).catch(() => {});
      this._actLimpiar();
      this._actGuardarBorrador();
      this.irA('pantallaListaActividades');
    }); } finally { this._guardandoActividad = false; }
  },

  async cargarListaActividades() {
    const cont = document.getElementById('listaActividadesContenido');
    if (!cont) return;
    const turno = this._laTurno = (this._laTurno || 0) + 1, esAdm = this.esAdmin(), u = this.usuario || {};
    cont.innerHTML = this._skeleton(3);
    const pedir = datos => this._pedir(datos, 45000).then(d => d && d.ok ? d : null, () => null);
    const [act, dom] = await Promise.all([pedir(Object.assign({ accion: 'listarActividades', emailFiltro: esAdm ? null : u.email || '', miNombre: u.nombreCompleto || u.nombre || '', miCedula: u.cedula || '' }, esAdm ? {} : { soloMias: true })), pedir({ accion: 'listarDomingos' })]);
    if (turno !== this._laTurno) return;   // salió y volvió a entrar: ya hay otra carga en camino
    this._listaActividades = act ? act.actividades || [] : null;
    this._listaDomingos = dom ? dom.domingos || [] : null;
    this._laVer = 30; this._laBuscar = ''; this._laVerDom = 10;
    cont.innerHTML = '<div id="laRevisar"></div><div class="ops-section-label">Actividades</div>'
      + (this._listaActividades && this._listaActividades.length > 5 ? '<input type="search" id="laBuscar" class="act-buscar" placeholder="Buscar por tipo, lugar, fecha o persona" aria-label="Buscar actividades" oninput="app._laBuscar=this.value;app._laVer=30;app._pintarActividades()">' : '')
      + '<div id="laActs"></div>'
      + '<div class="ops-section-label ops-section-attendance">Asistencia de domingos</div><div id="laDoms"></div>';
    this._pintarActividades(); this._pintarDomingos();
    if (esAdm) this._cargarHorasRevisar();
  },

  _noCargo() { return '<div class="aviso-ambar" role="alert"><p><b>No se pudo cargar.</b> Revise la señal.</p><button type="button" class="btn-linea" onclick="app.cargarListaActividades()">Volver a intentar</button></div>'; },

  _pintarDomingos() {
    const caja = document.getElementById('laDoms'), todos = this._listaDomingos, e = x => app._esc(x);
    if (!caja) return;
    if (!todos) { caja.innerHTML = this._noCargo(); return; }
    const mio = { PRESENTE: 'Usted: presente', AUSENTE_EXCUSA: 'Usted: con excusa', AUSENTE_SIN_EXCUSA: 'Usted: faltó sin excusa' };
    caja.innerHTML = (todos.slice(0, this._laVerDom).map(d => '<div class="ops-log-item ops-log-attendance act-item"><button type="button" class="act-ver" data-f="' + e(d.fecha) + '" onclick="app.verAsistenciaDomingo(this.dataset.f)"><b>' + e(this._fechaCorta(d.fecha)) + (d.tipo ? ', ' + e(d.tipo) : '') + '</b>'
        + (d.tema ? '<span>' + e(d.tema) + '</span>' : '')
        + '<span>Presentes: ' + (d.presentes || 0) + '. Con excusa: ' + (d.excusados || 0) + '. Sin excusa: ' + (d.sinExcusa || 0) + '.</span>'
        + (mio[d.yo] ? '<strong>' + mio[d.yo] + '</strong>' : '') + '</button></div>').join('') || '<p class="act-cuenta">Todavía no hay domingos registrados.</p>')
      + (todos.length > this._laVerDom ? '<button type="button" class="btn-linea" onclick="app._laVerDom+=20;app._pintarDomingos()">Ver anteriores (' + (todos.length - this._laVerDom) + ')</button>' : '');
  },

  _pintarActividades() {
    const caja = document.getElementById('laActs'), todas = this._listaActividades;
    if (!caja) return;
    if (!todas) { caja.innerHTML = this._noCargo(); return; }
    const q = this._normFuerte(this._laBuscar), hay = !q ? todas : todas.filter(a => this._normFuerte([a.tipo, a.descripcion, a.lugar, a.registradoPor, a.comandante, this._fechaCorta(a.fecha), String(a.fecha || '').slice(0, 10)].join(' ')).includes(q));
    caja.innerHTML = (hay.slice(0, this._laVer).map(a => this._tarjetaActividad(a)).join('') || '<p class="act-cuenta">' + (q ? 'Ninguna actividad tiene esas palabras.' : 'Todavía no hay actividades. Regístrelas en “Nueva actividad”.') + '</p>')
      + (hay.length > this._laVer ? '<button type="button" class="btn-linea" onclick="app._laVer+=30;app._pintarActividades()">Ver anteriores (' + (hay.length - this._laVer) + ')</button>' : '');
  },

  _enHoras(h) { return this._textoDuracion(Math.round((Number(h) || 0) * 60)).replace(/ /g, '\u00a0'); },

  _tarjetaActividad(a) {
    const e = x => app._esc(x), id = e(a.id), n = Number(a.numUnidades) || 0;
    return '<div class="ops-log-item ops-log-activity act-item"><button type="button" class="act-ver" data-id="' + id + '" onclick="app.verDetalleActividad(this.dataset.id)"><b>' + e(a.tipo) + '</b>'
      + (a.descripcion ? '<span>' + e(a.descripcion) + '</span>' : '')
      + '<span>' + e(this._fechaCorta(a.fecha)) + '. ' + e(this._punto(this._rangoHoras(a.horaInicio, a.horaFin) + (Number(a.duracion) > 0 ? ' (' + this._enHoras(a.duracion) + ')' : ''))) + '</span>'
      + '<span>' + [n + (n === 1 ? ' persona' : ' personas'), a.lugar, a.registradoPor && 'registró ' + a.registradoPor].filter(Boolean).map(e).join(', ') + '.</span>'
      + (a.participe ? '<strong>Usted: ' + (Number(a.misHoras) > 0 ? this._enHoras(a.misHoras) : 'sin horas') + '</strong>' : '')
      + (a.horasEstado === 'PENDIENTE' ? '<strong class="act-marca">Horas por revisar: todavía no suman</strong>' : '') + '</button>'
      + (this.esAdmin() ? '<div class="act-botones"><button type="button" data-id="' + id + '" onclick="app.editarActividad(this.dataset.id)">Editar</button><button type="button" class="quitar" data-id="' + id + '" onclick="app.eliminarActividad(this.dataset.id)">Eliminar</button></div>' : '') + '</div>';
  },

  // ─── Horas por revisar (administrador) ───────────────────────────────────
  async _cargarHorasRevisar() {
    const caja = document.getElementById('laRevisar'), d = await this._pedir({ accion: 'listarHorasPorRevisar' }, 45000).catch(() => ({}));
    if (!caja || !caja.isConnected || !d.ok) return;
    this._horasRev = d.actividades || []; this._horasRevTotal = d.total || 0;
    this._pintarHorasRevisar(false);
  },

  _pintarHorasRevisar(abierta) {
    const caja = document.getElementById('laRevisar'), l = this._horasRev || [], e = x => app._esc(x), pend = l.filter(a => a.motivo === 'pendiente').length;
    if (!caja) return;
    this._horasRevAbierta = abierta;
    if (!l.length) { caja.innerHTML = ''; return; }
    const boton = (txt, mas) => '<button type="button" class="btn-linea" ' + mas + '>' + txt + '</button>';
    const tarjeta = a => {
      const min = this._minutosActividad(a.horaInicio, a.horaFin), menos = min > 720 ? this._masMinutos(a.horaFin, 720) : '';
      const porque = a.motivo === 'cero' ? 'No tiene horas, así que no le suma a nadie.'
        : a.motivo === 'cruce' ? a.cruces.map(c => e(c.persona) + ' también está en ' + e(c.con) + ' (' + e(this._rangoHoras(c.horaInicio, c.horaFin).toLowerCase()) + ').').join('<br>') + (a.masCruces ? '<br>Y ' + a.masCruces + ' más.' : '')
        : a.nota ? 'Quien la registró dice: “' + e(a.nota) + '”' : 'Es mucho tiempo. Mire si pusieron mañana en vez de tarde.';
      return '<div class="act-item hr-item" data-id="' + e(a.id) + '"><b>' + e(a.tipo) + (a.descripcion ? ': ' + e(a.descripcion) : '') + '</b><span>' + e(this._fechaCorta(a.fecha)) + '. ' + e(this._rangoHoras(a.horaInicio, a.horaFin)) + (min ? ' (<strong>' + this._enHoras(min / 60) + '</strong>)' : '') + '.</span><span>'
        + a.personas + (a.personas === 1 ? ' persona' : ' personas') + (a.registradoPor ? ', registró ' + e(a.registradoPor) : '') + '.</span><span>' + porque + '</span>'
        + (menos ? boton('Terminó a las ' + this._hora24(menos) + ' (' + this._textoDuracion(min - 720) + ')', 'data-fin="' + menos + '" onclick="app._decidirHoras(this,\'corregir\')"') : '')
        + boton(a.motivo === 'cero' ? 'Dejarla sin horas' : 'Están bien: ' + this._textoDuracion(min), 'onclick="app._decidirHoras(this,\'bien\')"')
        + boton('Poner otras horas', 'onclick="app._decidirHoras(this,\'otras\')"')
        + (a.motivo === 'cruce' ? boton('Cambiar el tiempo de cada persona', 'onclick="app.editarActividad(this.parentNode.dataset.id)"') : '') + '</div>';
    };
    caja.innerHTML = '<div class="aviso-ambar"><p><b>Horas por revisar: ' + this._horasRevTotal + '</b></p><p>' + (pend ? (pend === 1 ? 'Una no suma' : pend + ' no suman') + ' hasta que la' + (pend === 1 ? '' : 's') + ' revise. ' : '') + 'Son actividades muy largas, sin horas o con la misma persona en dos a la vez.</p>'
      + boton(abierta ? 'Cerrar' : 'Revisar', 'aria-expanded="' + abierta + '" onclick="app._pintarHorasRevisar(' + !abierta + ')"') + '</div>' + (abierta ? l.map(tarjeta).join('') + (this._horasRevTotal > l.length ? '<p class="act-cuenta">Y ' + (this._horasRevTotal - l.length) + ' más: salen al terminar estas.</p>' : '') : '');
  },

  async _decidirHoras(btn, que) {
    const id = btn.parentNode.dataset.id, a = (this._horasRev || []).find(x => String(x.id) === id);
    if (!a) return;
    await this._conBloqueo(btn, 'Guardando...', async () => {
      const h = que === 'otras' ? await this._ventanaHoras(a) : { horaInicio: a.horaInicio, horaFin: btn.dataset.fin || a.horaFin };
      if (!h || !(await this._obtenerPwdAdmin('Contraseña de administrador'))) return;
      const d = await this._guardarHoras(Object.assign({ id, decision: que === 'bien' ? 'bien' : 'corregir', adminEmail: this.usuario.email, adminPassword: this._adminPwdSession }, h));
      if (!d) return;
      this._horasRev = this._horasRev.filter(x => x !== a); this._horasRevTotal--;
      const f = (this._listaActividades || []).find(x => String(x.id) === id);
      if (f) { f.horasEstado = 'REVISADA'; if (que !== 'bien') { f.horaInicio = h.horaInicio; f.horaFin = h.horaFin; f.duracion = d.horas; } this._pintarActividades(); }
      this.toast('Guardado: quedó con ' + (d.horas ? this._enHoras(d.horas) : 'cero horas'), 'exito');
      if (!this._horasRev.length && this._horasRevTotal > 0) await this._cargarHorasRevisar();
      this._pintarHorasRevisar(true);
    });
  },

  async _guardarHoras(datos) {
    try {
      const d = await this._pedir(Object.assign({ accion: 'revisarHoras' }, datos), 45000);
      if (d.ok) return d;
      this.toast(d.error || 'No se guardó', 'error');
    } catch (e) { this.toast('No se guardó: revise la señal y toque otra vez', 'error'); }
    return null;
  },

  /* Cambiar solo las horas: el administrador al revisar, o quien la registró desde el detalle. */
  _ventanaHoras(a, conMotivo) {
    return new Promise(listo => {
      const modal = document.createElement('div');
      modal.className = 'cbvi-modal-js elegir-varias';
      modal.innerHTML = '<div role="dialog" aria-modal="true" aria-label="Corregir las horas"><h3>¿De qué hora a qué hora fue?</h3><p class="act-cuenta">' + app._esc([a.tipo, this._fechaCorta(a.fecha)].filter(Boolean).join(', ')) + '</p>'
        + '<label>Hora de inicio<input type="time" value="' + app._esc(a.horaInicio || '') + '"></label><label>Hora de fin<input type="time" value="' + app._esc(a.horaFin || '') + '"></label><p class="act-cuenta" role="status"></p>'
        + '<label data-motivo hidden>¿Por qué tantas horas? *<input type="text" maxlength="200"></label><button type="button" class="btn-linea lleno" data-ok>Guardar horas</button><button type="button" class="btn-linea" data-no>Cancelar</button></div>';
      document.body.appendChild(modal);
      this._h24Montar(modal);
      const q = s => modal.querySelector(s), [hi, hf] = modal.querySelectorAll('[type=time]'), caja = q('[data-motivo]'), motivo = q('[data-motivo] input');
      const pintar = () => { const m = this._minutosActividad(hi.value, hf.value); q('[role=status]').textContent = m ? 'Dura ' + this._textoDuracion(m) + '. ' + this._punto(this._rangoHoras(hi.value, hf.value)) : 'Ponga la hora de inicio y la de fin.'; q('[data-ok]').disabled = !m; caja.hidden = !conMotivo || !this._duraMucho(a.tipo, m); };
      const fin = r => { this._cerrarModalJS(modal); listo(r); };
      hi.oninput = hf.oninput = pintar; pintar();
      q('[data-ok]').onclick = () => { if (!caja.hidden && !motivo.value.trim()) { this.toast('Escriba por qué fueron tantas horas', 'error'); motivo.focus(); return; } fin({ horaInicio: hi.value, horaFin: hf.value, horasMotivo: caja.hidden ? '' : motivo.value.trim() }); };
      q('[data-no]').onclick = () => fin(null);
    });
  },

  async _corregirHorasDetalle(btn) {
    const a = this._detalleActividadData;
    if (!a) return;
    await this._conBloqueo(btn, 'Guardando...', async () => {
      const propia = a.puedeCorregirHoras === true, h = await this._ventanaHoras(a, propia);
      if (!h || (!propia && !(await this._obtenerPwdAdmin('Contraseña de administrador')))) return;
      const d = await this._guardarHoras(Object.assign({ id: a.id }, propia ? { propia: true } : { decision: 'corregir', adminEmail: this.usuario.email, adminPassword: this._adminPwdSession }, h));
      if (!d) return;
      this.toast('Quedó con ' + this._enHoras(d.horas) + (d.horasPorRevisar ? '. Un administrador las revisa antes de sumarlas' : ''), 'exito');
      if (this._actividadActual === a.id) this.verDetalleActividad(a.id);
    });
  },

  async verDetalleActividad(id) {
    this._actividadActual = id; this._detalleActividadData = null;
    if (this.pantallaActual !== 'pantallaDetalleActividad') this.irA('pantallaDetalleActividad');
    const cont = document.getElementById('detalleActividadContenido'), e = x => app._esc(x);
    cont.innerHTML = app._cargador('Cargando…');
    let r; try { r = await this._pedir({ accion: 'obtenerActividad', id }, 60000); } catch (err) { r = { error: 'Revise la señal.' }; }
    if (this._actividadActual !== id) return;   // ya abrió otra: esta respuesta llegó tarde
    if (!r.ok) {
      cont.innerHTML = '<div class="aviso-ambar" role="alert"><p><b>No se pudo abrir la actividad.</b> ' + e(r.error || '') + '</p><button type="button" class="btn-linea" onclick="app.verDetalleActividad(app._actividadActual)">Volver a intentar</button></div>';
      return;
    }
    const a = this._detalleActividadData = r.actividad, tarjeta = x => '<div class="ops-dossier-card act-ficha">' + x + '</div>';
    const fotos = [a.fotoInicio, a.fotoMedio, a.fotoFin, a.fotoF4, a.fotoF5, a.fotoF6].filter(Boolean), horas = Number(a.duracion) || 0;
    cont.innerHTML = tarjeta('<h3>' + e(a.tipo) + '</h3><p>' + (a.modalidad === 'Paga' ? 'Paga (contratada)' : 'Voluntaria') + '</p>' + (a.descripcion ? '<p>' + e(a.descripcion) + '</p>' : '')
        + '<p><b>' + e(this._fechaCorta(a.fecha)) + '</b>' + (a.lugar ? ', ' + e(a.lugar) : '') + '</p><p>' + e(this._punto(this._rangoHoras(a.horaInicio, a.horaFin))) + ' ' + (horas ? '<b>' + this._enHoras(horas) + '</b>.' : 'No suma horas.') + '</p>'
        + (a.horasEstado === 'PENDIENTE' ? '<p class="act-marca">Horas por revisar: un administrador las revisa antes de sumarlas.' + (a.horasNota ? ' Motivo: ' + e(a.horasNota) : '') + '</p>' : '')
        + (a.novedades ? '<p><b>Novedades:</b> ' + e(a.novedades) + '</p>' : '') + (a.registradoPor ? '<p>Registró: ' + e(a.registradoPor) + '</p>' : '')
        + (a.puedeCorregirHoras || this.esAdmin() ? '<button type="button" class="btn-linea" onclick="app._corregirHorasDetalle(this)">Corregir las horas</button>' : ''))
      + tarjeta('<h3>Personal (' + a.personal.length + ')</h3>' + a.personal.map(p => '<div class="act-fila"><b>' + e(p.nombre || '(sin nombre)') + '</b>' + (p.esEncargado ? ' (encargado)' : '') + '<span>' + [p.rango, p.cedula && 'CC ' + p.cedula, p.horasPropias && 'estuvo ' + this._enHoras(p.horasPropias)].filter(Boolean).map(e).join(', ') + '</span></div>').join(''))
      + ((a.recursos || []).length ? tarjeta('<h3>Vehículos (' + a.recursos.length + ')</h3>' + a.recursos.map(v => '<div class="act-fila"><b>' + e(v.tipo) + '</b>' + (v.codigo && v.codigo !== v.tipo ? ' ' + e(v.codigo) : '') + (v.responsable ? '<span>Maquinista: ' + e(v.responsable) + '</span>' : '') + '</div>').join('')) : '')
      + (fotos.length ? tarjeta('<h3>Fotos (' + fotos.length + ')</h3><div class="act-fotos">' + fotos.map((f, i) => '<img src="' + e(this._imgDrive(f)) + '" alt="Foto ' + (i + 1) + ' de la actividad" loading="lazy">').join('') + '</div>') : '')
      + this._atencionesDetalleHTML(a.atenciones);
  },

  // v6.42: tarjetas de atenciones para el detalle en pantalla (fotos como URL de Drive).
  _atencionesDetalleHTML(ats) {
    if (!Array.isArray(ats) || !ats.length) return '';
    const cards = ats.map((a, i) => {
      const fotos = (a.fotos || []).map(f => `<img src="${app._esc(this._imgDrive(f))}" style="width:80px;height:80px;object-fit:cover;border-radius:6px;">`).join('');
      const meta = [a.paciente ? '👤 ' + app._esc(a.paciente) : '', a.documento ? 'CC ' + app._esc(a.documento) : '', a.hora ? '🕐 ' + app._esc(a.hora) : ''].filter(Boolean).join(' · ');
      return `<div style="border:1px solid #eee;border-radius:8px;padding:10px;margin-bottom:8px;background:#fafafa;">
        <div style="font-weight:700;color:#1a5276;font-size:13px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/></svg> Atención ${i+1}${a.tipo ? ' — ' + app._esc(a.tipo) : ''}</div>
        ${meta ? `<div style="font-size:12px;color:#555;margin-top:2px;">${meta}</div>` : ''}
        ${a.descripcion ? `<div style="font-size:13px;color:#333;margin-top:4px;">${app._esc(a.descripcion)}</div>` : ''}
        ${fotos ? `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">${fotos}</div>` : ''}
      </div>`;
    }).join('');
    return `<div class="ops-dossier-card" style="background:#fff;border-radius:12px;padding:16px;margin-bottom:12px;">
      <div style="font-weight:700;margin-bottom:8px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/></svg> Atenciones (${ats.length})</div>${cards}</div>`;
  },

  // v6.42: mismas atenciones para el PDF (estilo de impresión).
  _atencionesPDFHTML(ats) {
    if (!Array.isArray(ats) || !ats.length) return '';
    const bloques = ats.map((a, i) => {
      const fotos = (a.fotos || []).map(f => `<img src="${app._esc(this._imgDrive(f))}" style="width:96px;height:96px;object-fit:cover;margin:2px;border:.6pt solid #9aa3ae;">`).join('');
      const meta = [a.paciente ? 'Paciente: ' + app._esc(a.paciente) : '', a.documento ? 'Doc: ' + app._esc(a.documento) : '', a.hora ? 'Hora: ' + app._esc(a.hora) : ''].filter(Boolean).join(' | ');
      return `<div style="margin-bottom:6pt;padding-bottom:6pt;border-bottom:.45pt solid #d9dde3;break-inside:avoid;">
        <p style="margin:0;font-weight:700;">Atención ${i+1}${a.tipo ? ' — ' + app._esc(a.tipo) : ''}</p>
        ${meta ? `<p style="margin:2px 0;font-size:10pt;">${meta}</p>` : ''}
        ${a.descripcion ? `<p style="margin:2px 0;font-size:10pt;">${app._esc(a.descripcion)}</p>` : ''}
        ${fotos ? `<div>${fotos}</div>` : ''}
      </div>`;
    }).join('');
    return `<h2 class="sec">Atenciones durante la actividad (${ats.length})</h2>${bloques}`;
  },

  imprimirActividad() {
    const a = this._detalleActividadData;
    if (!a) { this.toast('Espere a que cargue la actividad', 'error'); return; }
    // opener nulo, NO 'noopener' — ver nota en _imprimirReporteEnVentanaNueva.
    const w = window.open('', '_blank', 'width=900,height=1200');
    if (!w) { this.toast('El navegador bloqueó la ventana. Permita pop-ups e intente de nuevo.', 'error'); return; }
    try { w.opener = null; } catch (e) {}
    w.document.write(this._docEnvolver({
      titulo: 'Actividad ' + (a.id || ''),
      documento: 'Registro oficial de actividad',
      rotulo: 'Actividad N.º',
      numero: a.id || '',
      cuerpo: `<h2 class="sec">${app._esc(a.tipo)} <span style="font-size:10pt;font-weight:700;">· ${a.modalidad === 'Paga' ? 'PAGA (contratada)' : 'VOLUNTARIA'}</span></h2>
      <p><strong>Descripción:</strong> ${app._esc(a.descripcion)}</p>
      <table><tr><th>Fecha</th><th>Lugar</th><th>Hora inicio</th><th>Hora fin</th><th>Duración</th></tr>
      <tr><td>${app._esc(String(a.fecha||'').substring(0,10))}</td><td>${app._esc(a.lugar||'-')}</td><td>${this._hora24(a.horaInicio)||'-'}</td><td>${this._hora24(a.horaFin)||'-'}</td><td>${Number(a.duracion) > 0 ? this._enHoras(a.duracion) : '-'}</td></tr></table>
      ${a.novedades ? `<p><strong>Novedades:</strong> ${app._esc(a.novedades)}</p>` : ''}

      <h2 class="sec">Personal asistente (${a.personal.length})</h2>
      <table><tr><th>#</th><th>Nombre</th><th>Cédula</th><th>Rango</th><th>Horas</th></tr>
      ${a.personal.map((p,i) => `<tr><td>${i+1}</td><td>${app._esc(p.nombre)}${p.esEncargado ? ' (encargado)' : ''}</td><td>${app._esc(p.cedula)}</td><td>${app._esc(p.rango)}</td><td>${Number(p.horas) > 0 ? this._enHoras(p.horas) : '-'}</td></tr>`).join('')}
      </table>
      ${(a.recursos || []).length ? `<h2 class="sec">Vehículos</h2><table><tr><th>Vehículo</th><th>Maquinista</th></tr>${a.recursos.map(v => `<tr><td>${app._esc(v.tipo)}${v.codigo && v.codigo !== v.tipo ? ' ' + app._esc(v.codigo) : ''}</td><td>${app._esc(v.responsable || '-')}</td></tr>`).join('')}</table>` : ''}

      ${(a.fotoInicio||a.fotoMedio||a.fotoFin||a.fotoF4||a.fotoF5||a.fotoF6) ? `<h2 class="sec">Registro fotográfico</h2><div class="fotos">
        ${[a.fotoInicio,a.fotoMedio,a.fotoFin,a.fotoF4,a.fotoF5,a.fotoF6].map((f,idx) => f ? `<div><p style="text-align:center;font-weight:700;font-size:9pt;">Foto ${idx+1}</p><img src="${app._esc(this._imgDrive(f))}"></div>` : '').join('')}
      </div>` : ''}

      ${this._atencionesPDFHTML(a.atenciones)}

<p class="doc-cierre">Registrado por: ${app._esc(a.registradoPor || '-')}</p>`
    }));
    w.document.close();
    this._imprimirCuandoCarguenImagenes(w, 10000);
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // MÓDULO ASISTENCIA
  // ═══════════════════════════════════════════════════════════════════════════

  _asistRegistros: {},

  async cargarPantallaAsistencia() {
    const esAdmin = this.esAdmin(), panel = document.getElementById('asistenciaAdminPanel'), hist = document.getElementById('asistHistorial'), san = document.getElementById('asistSancionesPanel');
    if (panel) panel.style.display = esAdmin ? 'block' : 'none';
    if (!this._asistDoms) hist.innerHTML = app._cargador('Cargando los domingos…');
    const [d, s] = await Promise.all([
      this._pedir({ accion: 'listarDomingos' }, 45000).catch(() => null),
      esAdmin ? this._pedir({ accion: 'listarSanciones', adminEmail: this.usuario.email, adminPassword: this._adminPwdSession || '' }, 45000).catch(() => null) : null
    ]);
    this._asistDoms = d && d.ok ? d.domingos || [] : null;
    this._asistVer = this._asistVer || 10;
    this._pintarHistorialDomingos();
    // v5.64 (BUG 1): la lista editable de deudores vive en su propia pantalla; aquí solo el aviso. v6.89: sin contar a los retirados.
    const n = ((s && s.ok && s.sanciones) || []).filter(x => !x.retirado).length;
    san.style.display = n ? 'block' : 'none';
    if (n) document.getElementById('asistSanciones').innerHTML = '<button type="button" class="btn-linea" onclick="app.abrirDeudores()">' + (n === 1 ? 'Una unidad debe horas' : n + ' unidades deben horas') + '. Ver quiénes</button>';
  },

  _pintarHistorialDomingos() {
    const hist = document.getElementById('asistHistorial'), todos = this._asistDoms, e = x => app._esc(x);
    if (!hist) return;
    if (!todos) { hist.innerHTML = '<div class="aviso-ambar" role="alert"><p><b>No se pudieron cargar los domingos.</b> Revise la señal.</p><button type="button" class="btn-linea" onclick="app.cargarPantallaAsistencia()">Volver a intentar</button></div>'; return; }
    hist.innerHTML = (todos.slice(0, this._asistVer).map(d => '<div class="ops-history-row act-item"><button type="button" class="act-ver" data-f="' + e(d.fecha) + '" onclick="app.verAsistenciaDomingo(this.dataset.f)"><b>' + e(this._fechaCorta(d.fecha)) + (d.tipo ? ', ' + e(d.tipo) : '') + '</b>'
        + (d.tema ? '<span>' + e(d.tema) + '</span>' : '') + '<span>Presentes: ' + (d.presentes || 0) + '. Con excusa: ' + (d.excusados || 0) + '. Sin excusa: ' + (d.sinExcusa || 0) + '.</span></button>'
        + (this.esAdmin() ? '<div class="act-botones"><button type="button" data-f="' + e(d.fecha) + '" onclick="app.editarDomingo(this.dataset.f)">Corregir</button><button type="button" class="quitar" data-f="' + e(d.fecha) + '" onclick="app.eliminarDomingo(this.dataset.f)">Eliminar</button></div>' : '') + '</div>').join('')
      || '<p class="act-cuenta">Todavía no hay domingos registrados.</p>')
      + (todos.length > this._asistVer ? '<button type="button" class="btn-linea" onclick="app._asistVer+=20;app._pintarHistorialDomingos()">Ver anteriores (' + (todos.length - this._asistVer) + ')</button>' : '');
  },

  /* v6.89: una sola pantalla para registrar y para corregir un domingo. Lo marcado se guarda en el teléfono por fecha
     (se perdía todo si Android cerraba la app o no había señal) y solo se borra cuando el servidor confirma.
     otro = abrir otro domingo sin preguntar si las marcas eran de esa fecha. */
  async cargarListaAsistencia(otro) {
    const campo = document.getElementById('asistFecha'), cont = document.getElementById('asistListaPersonal'), antes = this._asistCargada;
    let fecha = campo.value;
    if (!fecha || this._asistPreguntando) return;   // el calendario puede avisar dos veces del mismo cambio
    if (this._asistDirty && antes === fecha) { this._renderAsistencia(); return; }
    const turno = this._asistTurno = (this._asistTurno || 0) + 1, vigente = () => turno === this._asistTurno;
    const botones = ver => ['btnGuardarAsistencia', 'btnMostrarNuevoBombero'].forEach(id => { const b = document.getElementById(id); if (b) b.style.display = ver ? 'block' : 'none'; });
    let llevar = null;
    if (this._asistPorGuardar() && antes) {
      await this._asistGuardarBorrador();
      this._asistPreguntando = otro !== true && this._asistDirty;
      if (this._asistPreguntando && await this._confirmarAsync('<b>Ya marcó la asistencia del ' + app._esc(this._fechaCorta(antes)) + '</b><br><br>¿Esas marcas son del ' + app._esc(this._fechaCorta(fecha)) + '?', 'Sí, corregir la fecha', 'No, abrir otro día')) llevar = this._asistCopia();
      this._asistPreguntando = false; fecha = campo.value || fecha;
      if (!vigente()) return;
    }
    botones(false);
    cont.innerHTML = app._cargador('Cargando el personal…');
    this._asistRegistros = {}; this._asistCargada = ''; this._asistMarca = ''; this._asistPrevios = 0; this._asistSinRed = false;
    this._asistEncargados = []; this._asistFotos = {}; this._asistFotosYa = {}; this._asistPintarFotos();
    this._asistRecibo = 'as' + Date.now() + Math.random().toString(36).slice(2, 8);
    this._asistDirty = false;   // v6.33: recién cargado desde el servidor, nada sin guardar
    let personal, guardado = { registros: [], marca: '' };
    try {
      const [d1, d2] = await Promise.all([this._pedir({ accion: 'listarTodoPersonal' }, 40000), this._pedir({ accion: 'listarAsistenciaDomingo', fecha, sinFotos: true, adminEmail: this.usuario.email }, 40000)]);
      if (!vigente()) return;
      // Si el servidor rechaza una de las dos, no se muestra la lista: antes salían todos presentes y al guardar se borraban las faltas.
      if (!d1.ok || !d2.ok) throw Object.assign(new Error((d1.ok ? d2 : d1).error || 'El servidor no respondió bien.'), { servidor: true });
      personal = d1.personal || []; guardado = d2;
      DB.guardarConfig('asistencia_personal', personal).catch(() => {});
    } catch (e) {
      if (!vigente()) return;
      if (!e.servidor) try { personal = await DB.obtenerConfig('asistencia_personal'); } catch (e2) {}
      if (!vigente()) return;
      if (!personal || !personal.length) {
        cont.innerHTML = '<div class="aviso-ambar" role="alert"><p><b>No se pudo cargar la lista.</b> ' + app._esc(e.servidor ? e.message : 'Revise la señal.') + '</p><button type="button" class="btn-linea" onclick="app.cargarListaAsistencia()">Volver a cargar</button></div>';
        return;
      }
      this._asistSinRed = true;
    }
    /* v6.00 (pérdida de datos): la cabecera guardada se vuelve a poner en pantalla, porque al guardar se reescribe el
       domingo entero. Se asigna siempre, también en blanco, para no arrastrar el tema del domingo anterior. */
    const previos = guardado.registros || [], _cab = previos[0] || {};
    this._asistCabecera({ tipoReunion: _cab.tipoReunion, tema: _cab.tema, lugarReunion: _cab.lugarReunion, comandanteGuardia: _cab.comandanteGuardia });
    this._asistEncargados = Array.isArray(_cab.encargados) ? _cab.encargados.slice(0, 8) : [];
    this._asistCargada = fecha; this._asistMarca = guardado.marca || ''; this._asistPrevios = previos.length;
    // Se cruza por cédula sin puntos o por nombre: con la cédula escrita distinto, una falta volvía a salir presente.
    const porCed = {}, porNom = {}, usados = new Set(), poner = (p, r, orden) => {
      this._asistRegistros[this._cedKey(p.cedula) || this._normNombre(p.nombre)] = { nombre: p.nombre, cedula: p.cedula || '', rango: p.rango || 'BOMBERO', orden, estado: r ? r.estado : '', observacion: r ? String(r.observacion || '') : '', guardado: !!r };
    };
    previos.forEach(r => { const c = this._cedKey(r.cedula), n = this._normNombre(r.nombre); if (c) porCed[c] = r; if (n) porNom[n] = r; });
    personal.forEach((p, ix) => {
      const r = porCed[this._cedKey(p.cedula)] || porNom[this._normNombre(p.nombre)];
      if (r) usados.add(r);
      poner(p, r, p.orden !== undefined && p.orden !== null ? Number(p.orden) : ix + 1);
    });
    // Quien ya no está activo sigue en los domingos a los que perteneció.
    previos.filter(r => !usados.has(r)).forEach((r, i) => poner(r, r, 90000 + i));
    const pend = (await this._asistBorradoresLeer())[fecha];
    if (!vigente()) return;
    if (llevar) { this._asistAplicar(llevar); await this._asistQuitarBorrador(antes); }
    else if (pend) {
      const n = pend.soloFotos ? 0 : pend.registros.filter(r => r.estado && !r.quitado).length, f = Object.values(pend.fotos || {}).filter(Boolean).length;
      const que = [n && (n === 1 ? 'una persona marcada' : n + ' personas marcadas'), f && (f === 1 ? 'una foto' : f + ' fotos')].filter(Boolean).join(' y ') || 'los datos de la reunión';
      if (await this._confirmarAsync('<b>Quedó algo sin guardar del ' + app._esc(this._fechaCorta(fecha)) + '</b><br><br>En este teléfono hay ' + que + '. ¿Seguir con eso?', 'Seguir', 'Empezar de nuevo')) { if (vigente()) this._asistAplicar(pend); }
      else await this._asistQuitarBorrador(fecha);
      if (!vigente()) return;
    }
    botones(true);
    this._renderEncargadosDomingo(); this._asistPintarFotos(); this._renderAsistencia();
    if (previos.length) this._pedir({ accion: 'listarAsistenciaDomingo', fecha, fotosV2: true, adminEmail: this.usuario.email }, 60000).then(d => {
      if (vigente() && d.ok) { this._asistFotosYa = d.fotosLabeled || {}; this._asistPintarFotos(); }
    }).catch(() => {});
  },

  _asistCabecera(c) {
    const campos = { tipoReunion: 'asistTipoReunion', tema: 'asistTema', lugarReunion: 'asistLugar', comandanteGuardia: 'asistComandanteGuardia' }, r = {};
    for (const k in campos) {
      const el = document.getElementById(campos[k]); if (!el) continue;
      if (c) {
        const val = String(c[k] || '');
        if (el.options && val && ![...el.options].some(o => o.value === val)) el.add(new Option(val, val));   // un tipo que ya no está en la lista no se borra
        el.value = val;
      }
      r[k] = el.value;
    }
    return r;
  },

  // ─── Lo marcado, guardado en el teléfono ───────────────────────────────────
  _asistPorGuardar() { return !!this._asistDirty || Object.values(this._asistFotos || {}).some(Boolean); },
  _asistCambio() { clearTimeout(this._tAsist); this._tAsist = setTimeout(() => this._asistGuardarBorrador(), 500); },
  _asistCopia() {
    return { ts: Date.now(), soloFotos: !this._asistDirty, registros: Object.values(this._asistRegistros).map(r => ({ ...r })), cab: this._asistCabecera(), encargados: this._asistEncargados.slice(), fotos: { ...this._asistFotos } };
  },
  async _asistBorradoresLeer() {
    if (!this._asistBorradores) { try { this._asistBorradores = await DB.obtenerConfig('asistencia_borrador') || {}; } catch (e) { return {}; } }
    return this._asistBorradores;
  },
  async _asistGuardarBorrador() {
    clearTimeout(this._tAsist);
    if (!this._asistCargada || !this._asistPorGuardar()) return true;
    try {
      const b = this._asistBorradores || await this._asistBorradoresLeer();
      b[this._asistCargada] = this._asistCopia();
      Object.keys(b).sort((x, y) => b[y].ts - b[x].ts).slice(3).forEach(k => delete b[k]);
      await DB.guardarConfig('asistencia_borrador', b);
      return true;
    } catch (e) { return false; }
  },
  async _asistQuitarBorrador(fecha) {
    clearTimeout(this._tAsist);
    const b = await this._asistBorradoresLeer();
    delete b[fecha];
    try { await DB.guardarConfig('asistencia_borrador', b); } catch (e) {}
  },
  _asistAplicar(b) {
    if (!b.soloFotos) {
      b.registros.forEach(r => {
        const ya = this._buscarAsistExistente(r.cedula, r.nombre);
        if (ya) Object.assign(ya.entry, { estado: r.estado, observacion: r.observacion, motivo: r.motivo, quitado: r.quitado });
        else if (r.estado) this._asistRegistros[this._cedKey(r.cedula) || this._normNombre(r.nombre)] = { ...r, guardado: false };
      });
      this._asistCabecera(b.cab || {}); this._asistEncargados = (b.encargados || []).slice(0, 8); this._asistDirty = true;
    }
    this._asistFotos = { ...(b.fotos || {}) };
  },

  // v5.81: categoría jerárquica para el llamado a lista.
  // 0=OFICIALES, 1=SUBOFICIALES, 2=BOMBEROS (y desconocidos), 3=ASPIRANTES.
  // SUBTENIENTE contiene "TENIENTE" → cae en Oficiales igual (correcto).
  _catRango(rango) {
    const r = this._normNombre(rango || '');
    if (r.indexOf('COMANDANTE') !== -1 || r.indexOf('CAPITAN') !== -1 || r.indexOf('TENIENTE') !== -1) return 0;
    if (r.indexOf('SARGENTO') !== -1 || r.indexOf('CABO') !== -1) return 1;
    if (r.indexOf('ASPIRANTE') !== -1) return 3;
    return 2;
  },

  _ROTULOS_CAT: ['Oficiales', 'Suboficiales', 'Bomberos', 'Aspirantes'],

  _renderAsistencia() {
    const cont = document.getElementById('asistListaPersonal');
    if (!cont) return;
    // v5.81: llamado a lista por rangos y, dentro de cada rango, por el orden de fila de la hoja Personal_CBVI.
    const lista = Object.entries(this._asistRegistros).sort(([, a], [, b]) => (this._catRango(a.rango) - this._catRango(b.rango)) || ((a.orden || 999999) - (b.orden || 999999)));
    const conteo = [0, 0, 0, 0]; let previa = -1;
    lista.forEach(([, p]) => { conteo[this._catRango(p.rango)]++; });
    const f = this._asistCargada, dia = this._fechaCorta(f), n = this._asistPrevios;
    const [ojo, estado] = this._asistSinRed ? [1, 'Sin señal. Esta es la última lista de personal guardada en el teléfono. Puede marcar; para guardar necesita señal.']
      : n ? [0, dia + ': ya está guardado con ' + (n === 1 ? 'una unidad' : n + ' unidades') + '. Lo que cambie aquí lo corrige.']
      : new Date(f + 'T12:00:00').getDay() ? [1, 'Ojo: ' + dia + ' no es domingo. Si lo guarda, cuenta como uno más y se duplican las horas de quienes deben.']
      : [0, dia + ': todavía no está registrado.'];
    cont.innerHTML = '<p class="' + (ojo ? 'aviso-ambar' : 'asi-estado') + '">' + app._esc(estado) + '</p><div id="asistCuenta" class="asi-cuenta"></div>'
      + (lista.length ? lista.map(([k, p]) => {
          const c = this._catRango(p.rango), titulo = c !== previa ? '<h4 class="ops-roster-heading asi-rango">' + this._ROTULOS_CAT[c] + ' (' + conteo[c] + ')</h4>' : '';
          previa = c;
          return titulo + this._asistFila(k);
        }).join('') : '<p class="act-cuenta">No hay personal activo en la base. Agréguelo con el buscador o con el botón de abajo.</p>')
      + '<div class="asi-buscar"><label for="asistBuscar">¿Falta alguien en la lista?</label><input type="text" id="asistBuscar" placeholder="Escriba el nombre" autocomplete="off" oninput="app.buscarPersonalAsistencia(this.value)"><div id="asistSugerencias" class="asi-sug" hidden></div></div>';
    this._asistContar();
  },

  _asistFila(key) {
    const p = this._asistRegistros[key], k = app._esc(key), nom = app._esc(p.nombre || '(sin nombre)');
    if (p.quitado) return '<div class="ops-attendance-row asi-fila asi-fuera" data-row="' + k + '"><span>' + nom + ' no queda en este domingo.</span><button type="button" class="btn-linea" data-k="' + k + '" onclick="app._quitarAsistencia(this.dataset.k,false)">Deshacer</button></div>';
    const b = (v, t) => '<button type="button" class="asi-' + t.toLowerCase() + '" aria-pressed="' + (p.estado === v) + '" data-k="' + k + '" data-e="' + v + '" onclick="app._setAsistencia(this.dataset.k,this.dataset.e)">' + t + '</button>';
    return '<div class="ops-attendance-row asi-fila" data-row="' + k + '"><div class="asi-nombre"><b>' + nom + '</b>' + (this._cedKey(p.cedula) ? '<span>CC ' + app._esc(p.cedula) + '</span>' : '<span class="asi-sin">Falta la cédula: no se le contará la sanción</span>') + '</div>'
      + '<div class="asi-botones" role="group" aria-label="Asistencia de ' + nom + '">' + b('PRESENTE', 'Presente') + b('AUSENTE_EXCUSA', 'Excusa') + b('AUSENTE_SIN_EXCUSA', 'Falta')
      + '<button type="button" class="asi-mas" aria-label="Nota de ' + nom + ' o quitar de la lista" data-k="' + k + '" onclick="app._editarObsExcusa(this.dataset.k)">⋯</button></div>'
      + (p.observacion || p.estado === 'AUSENTE_EXCUSA' ? '<button type="button" class="asi-nota" data-k="' + k + '" onclick="app._editarObsExcusa(this.dataset.k)">' + (p.observacion ? app._esc(p.observacion) : 'Sin motivo. Toque para escribirlo') + '</button>' : '') + '</div>';
  },

  _asistPintarFila(key, foco) {
    const fila = [...document.querySelectorAll('#asistListaPersonal [data-row]')].find(x => x.dataset.row === key);
    if (!fila) return;
    fila.outerHTML = this._asistFila(key);
    if (foco) { const b = [...document.querySelectorAll('#asistListaPersonal [data-row] button')].find(x => x.dataset.k === key && (foco === true || x.dataset.e === foco)); if (b) try { b.focus({ preventScroll: true }); } catch (e) {} }
    this._asistContar();
  },

  _asistContar() {
    const caja = document.getElementById('asistCuenta');
    if (!caja) return;
    const l = Object.values(this._asistRegistros).filter(r => !r.quitado), n = v => l.filter(r => (r.estado || '') === v).length, faltan = n(''), cab = document.getElementById('header');
    if (cab) caja.style.top = cab.offsetHeight + 'px';
    caja.innerHTML = '<div role="status"><span>Presentes <b>' + n('PRESENTE') + '</b></span><span>Excusa <b>' + n('AUSENTE_EXCUSA') + '</b></span><span>Faltas <b>' + n('AUSENTE_SIN_EXCUSA') + '</b></span></div>'
      + (faltan ? '<button type="button" class="btn-linea" onclick="app._asistLosDemas()">' + (faltan === l.length ? 'Marcar a todos como presentes' : 'Marcar presente' + (faltan === 1 ? ' a quien falta' : 's a los ' + faltan + ' que faltan')) + '</button>' : '');
  },

  _asistLosDemas() {
    Object.values(this._asistRegistros).forEach(r => { if (!r.quitado && !r.estado) r.estado = 'PRESENTE'; });
    this._asistDirty = true; this._asistCambio();
    const y = window.scrollY; this._renderAsistencia(); window.scrollTo(0, y);
  },

  // Se quita con la opción de deshacer en el mismo lugar: antes una X pequeña lo sacaba sin preguntar.
  _quitarAsistencia(key, quitar = true) {
    const r = this._asistRegistros[key];
    if (!r) return;
    r.quitado = quitar;
    this._asistDirty = true; this._asistCambio();
    this._asistPintarFila(key, true);
  },

  _buscarAsistTimer: null,
  buscarPersonalAsistencia(q) {
    clearTimeout(this._buscarAsistTimer);
    const sug = document.getElementById('asistSugerencias'), texto = String(q || '').trim();
    if (!sug) return;
    if (!texto) { sug.hidden = true; return; }
    const aviso = t => { sug.innerHTML = '<p>' + app._esc(t) + '</p>'; sug.hidden = false; };
    aviso('Buscando…');
    this._buscarAsistTimer = setTimeout(async () => {
      let data = null;
      try { data = await this._pedir({ accion: 'buscarPersonalCBVI', q: texto }, 20000); } catch (e) {}
      const campo = document.getElementById('asistBuscar');
      if (!campo || campo.value.trim() !== texto) return;   // ya escribió otra cosa
      if (!data || !data.ok) { aviso('No se pudo buscar. Revise la señal.'); return; }
      if (!data.resultados.length) { aviso('Nadie con ese nombre. Si es nuevo, use el botón de abajo para agregarlo.'); return; }
      // I10: los datos van en data-*, nunca dentro del onclick (un nombre preparado podía ejecutar código).
      sug.innerHTML = data.resultados.map(per => '<button type="button" data-n="' + app._esc(per.nombre || '') + '" data-c="' + app._esc(per.cedula || '') + '" data-r="' + app._esc(per.rango || '') + '" onclick="app.agregarAsistente({nombre:this.dataset.n,cedula:this.dataset.c,rango:this.dataset.r})"><b>' + app._esc(per.nombre || '') + '</b><span>' + (per.cedula ? 'CC ' + app._esc(per.cedula) : 'Sin cédula en la base') + '</span></button>').join('');
      sug.hidden = false;
    }, 400);
  },

  agregarAsistente(p) {
    const ced = String(p.cedula || '').trim();
    // v5.72/v5.73: se cruza por cédula O nombre, con aviso si la cédula ya pertenece a OTRA persona.
    const exist = this._buscarAsistExistente(ced, p.nombre);
    if (exist) {
      if (exist.entry.quitado) { exist.entry.quitado = false; this._asistDirty = true; this._asistCambio(); }
      this._renderAsistencia();
      this._avisarAsistExistente(exist, ced, p.nombre);
      this._flashAsistItem(exist.key);
      return;
    }
    const key = this._cedKey(ced) || this._normNombre(p.nombre);
    this._asistRegistros[key] = { nombre: p.nombre, cedula: ced, rango: p.rango || 'BOMBERO', orden: this._sigOrdenAsist(), estado: 'PRESENTE', observacion: '' };
    this._asistDirty = true;   // v6.33
    this._asistCambio();
    this._renderAsistencia();
    this._flashAsistItem(key);
    this.toast('Se agregó como presente a ' + p.nombre, 'exito');
  },

  // v5.81: orden incremental para los agregados a mano — quedan al final de su
  // categoría de rango, después del personal que viene de la hoja.
  _sigOrdenAsist() {
    this._asistSeqAdd = (this._asistSeqAdd || 0) + 1;
    return 100000 + this._asistSeqAdd;
  },

  // Busca en la lista actual a alguien que coincida por cédula O por nombre
  // normalizado. Devuelve {key, entry} o null.
  _buscarAsistExistente(cedula, nombre) {
    const ced = this._cedKey(cedula); // v5.95: solo dígitos — "1.234.567" == "1234567"
    const nn = this._normNombre(nombre);
    for (const k in this._asistRegistros) {
      const e = this._asistRegistros[k];
      if ((ced && this._cedKey(e.cedula) === ced) || (nn && this._normNombre(e.nombre) === nn)) {
        return { key: k, entry: e };
      }
    }
    return null;
  },

  // Mensaje al usuario cuando la persona "ya está". Si la CÉDULA coincide pero el
  // NOMBRE es distinto → es una cédula duplicada (dos personas, misma cédula):
  // se avisa con claridad para que corrija el dato.
  _avisarAsistExistente(exist, cedula, nombre) {
    const ced = this._cedKey(cedula); // v5.95: solo dígitos, igual que _buscarAsistExistente
    const mismoNombre = this._normNombre(exist.entry.nombre) === this._normNombre(nombre);
    if (ced && !mismoNombre) {
      this.toast('⚠️ La cédula ' + ced + ' ya está en la lista como "' + exist.entry.nombre
        + '". Dos personas NO pueden tener la misma cédula: corrige el dato en la base.', 'error');
    } else {
      this.toast(nombre + ' ya está en la lista (resaltado)', 'info');
    }
  },

  // Normaliza un nombre igual que el backend (_normFuerteBackend): mayúsculas,
  // espacios colapsados y sin tildes/Ñ → para comparar personas de forma fiable.
  _normNombre(s) {
    return String(s || '').trim().toUpperCase().replace(/\s+/g, ' ')
      .replace(/[ÁÀÄÂ]/g, 'A').replace(/[ÉÈËÊ]/g, 'E').replace(/[ÍÌÏÎ]/g, 'I')
      .replace(/[ÓÒÖÔ]/g, 'O').replace(/[ÚÙÜÛ]/g, 'U').replace(/Ñ/g, 'N');
  },

  // Equivalente front de _cedKey del backend: cédula a SOLO dígitos, para que
  // "1.234.567", "1 234 567" y "1234567" crucen como la misma persona.
  _cedKey(x) {
    return String(x == null ? '' : x).replace(/\D/g, '');
  },

  // Lleva la vista a una fila de asistencia y la resalta un momento.
  _flashAsistItem(key) {
    requestAnimationFrame(() => {
      const cont = document.getElementById('asistListaPersonal');
      if (!cont) return;
      let sel;
      try { sel = '[data-row="' + (window.CSS && CSS.escape ? CSS.escape(String(key)) : String(key)) + '"]'; } catch (e) { return; }
      let row; try { row = cont.querySelector(sel); } catch (e) { row = null; }
      if (!row) return;
      try { row.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { try { row.scrollIntoView(); } catch (e2) {} }
      const bgPrev = row.style.background;
      row.style.transition = 'background 0.3s';
      row.style.background = '#fff3cd';
      setTimeout(() => { row.style.background = bgPrev || ''; }, 1600);
    });
  },

  // v5.54 FIX: faltaba esta función (el botón "Agregar y registrar" no hacía nada).
  // Registra el bombero en la base de datos del personal Y lo suma a la lista del domingo.
  async agregarNuevoBomberoAsistencia(btn) {
    const nombre = (document.getElementById('asistNuevoNombre').value || '').toUpperCase().trim();
    const cedula = (document.getElementById('asistNuevoCedula').value || '').trim();
    const tel    = (document.getElementById('asistNuevoTel').value || '').trim();
    const correo = (document.getElementById('asistNuevoCorreo').value || '').trim();
    const rango  = (document.getElementById('asistNuevoRango').value || 'BOMBERO');
    if (!nombre || !cedula) { this.toast('Nombre y cédula son obligatorios', 'error'); return; }
    if (!this._asistCargada) { this.toast('Primero espere a que cargue la lista de ese domingo', 'error'); return; }
    const key = this._cedKey(cedula) || this._normNombre(nombre);
    // v5.73: dedup robusto + aviso claro si la cédula ya es de otra persona.
    const _yaAsist = this._buscarAsistExistente(cedula, nombre);
    if (_yaAsist) {
      this._renderAsistencia();
      this._avisarAsistExistente(_yaAsist, cedula, nombre);
      this._flashAsistItem(_yaAsist.key);
      return;
    }

    await this._conBloqueo(btn, 'Registrando...', async () => {
    try {
      const r = await fetch(URL_BACKEND, {
        method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          accion: 'agregarPersonalCBVI',
          nombre, cedula, telefono: tel, email: correo, rango,
          adminEmail: this.usuario?.email || ''
        })
      });
      const d = await r.json();
      if (!d.ok) { this.toast('Error: ' + (d.error || 'no se pudo registrar'), 'error'); return; }

      // Sumarlo a la lista del domingo actual (Presente)
      // v5.81: con rango y orden para que caiga en su grupo del llamado a lista
      this._asistRegistros[key] = { nombre, cedula, rango, orden: this._sigOrdenAsist(), estado: 'PRESENTE', observacion: '' };
      this._asistDirty = true; this._asistCambio();
      // Disponible en autocompletar de inmediato
      // v5.98: se agrega a la lista VIGENTE (la que viene de la hoja), no a la
      // semilla del código. En el próximo arranque llega ya desde Personal_CBVI.
      if (!this._rosterVigente().includes(nombre)) {
        if (!Array.isArray(this._rosterVivo)) this._rosterVivo = this._rosterVigente().slice();
        this._rosterVivo.push(nombre);
      }
      // Limpiar y ocultar el formulario
      ['asistNuevoNombre','asistNuevoCedula','asistNuevoTel','asistNuevoCorreo'].forEach(id => {
        const el = document.getElementById(id); if (el) el.value = '';
      });
      const form = document.getElementById('asistFormNuevoBombero');
      if (form) form.style.display = 'none';

      this._renderAsistencia();
      this._flashAsistItem(key);
      this.toast('✅ ' + nombre + (d.yaExiste ? ' (ya existía)' : ' registrado'), 'exito');
    } catch (e) {
      this.toast('Sin conexión. Intenta de nuevo con internet.', 'error');
      console.error(e);
    }
    });
  },

  _setAsistencia(key, estado) {
    const e = this._asistRegistros[key];
    if (!e) return;
    // El motivo es de la excusa: si se corrige el estado no se guarda, pero vuelve si fue un toque equivocado.
    if (e.estado === 'AUSENTE_EXCUSA' && estado !== e.estado) { e.motivo = e.observacion; e.observacion = ''; }
    const pedir = estado === 'AUSENTE_EXCUSA' && e.estado !== estado && !e.motivo;
    if (estado === 'AUSENTE_EXCUSA' && !e.observacion) e.observacion = e.motivo || '';
    e.estado = estado;
    this._asistDirty = true;   // v6.33: hay marcado sin guardar
    this._asistCambio();
    this._asistPintarFila(key, estado);
    if (pedir) this._editarObsExcusa(key, true);   // v5.81: el motivo se pide al instante
  },

  // Ventana de una persona: motivo de la excusa con un toque, nota libre o quitarla de este domingo.
  _editarObsExcusa(key, recien) {
    const r = this._asistRegistros[key];
    if (!r) return;
    const excusa = r.estado === 'AUSENTE_EXCUSA', modal = document.createElement('div');
    modal.className = 'cbvi-modal-js asi-ventana';
    modal.innerHTML = '<div role="dialog" aria-modal="true" aria-label="' + (excusa ? 'Motivo de la excusa' : 'Nota') + '"><h3>' + (excusa ? 'Excusa de ' : '') + app._esc(r.nombre || '') + '</h3>'
      + (excusa ? '<div class="asi-motivos">' + ['Trabajo', 'Incapacidad médica', 'Viaje', 'Calamidad familiar', 'Turno en la estación', 'Estudio'].map(m => '<button type="button" class="btn-linea" data-motivo="' + m + '">' + m + '</button>').join('') + '</div>' : '')
      + '<label>' + (excusa ? 'Otro motivo o más detalles' : 'Nota') + '<textarea rows="3" maxlength="300"></textarea></label>'
      + '<button type="button" class="btn-linea lleno" data-ok>Guardar</button><button type="button" class="btn-linea" data-no>Cancelar</button>'
      + (recien ? '' : '<button type="button" class="btn-linea rojo" data-quitar>Quitar de este domingo</button>') + '</div>';
    document.body.appendChild(modal);
    const txt = modal.querySelector('textarea'), cerrar = () => app._cerrarModalJS(modal);
    const guardar = t => { r.observacion = t.trim(); this._asistDirty = true; this._asistCambio(); cerrar(); this._asistPintarFila(key, true); };
    txt.value = r.observacion || '';
    modal.querySelectorAll('[data-motivo]').forEach(b => { b.onclick = () => guardar(b.dataset.motivo + (txt.value.trim() && txt.value.trim() !== r.observacion ? '. ' + txt.value.trim() : '')); });
    modal.querySelector('[data-ok]').onclick = () => guardar(txt.value);
    modal.querySelector('[data-no]').onclick = cerrar;
    const quitar = modal.querySelector('[data-quitar]');
    if (quitar) quitar.onclick = () => { cerrar(); this._quitarAsistencia(key); };
  },

  async guardarAsistencia(btn) {
    if (this._guardandoAsistencia) return;   // v5.63: doble toque
    const fecha = document.getElementById('asistFecha').value, F = f => app._esc(this._fechaCorta(f)), N = l => l.map(r => app._esc(r.nombre)).join(', ');
    if (!fecha) { this.toast('Elija la fecha del domingo', 'error'); return; }
    if (fecha !== this._asistCargada) { this.toast('Espere a que cargue la lista de esa fecha', 'error'); return; }
    const inst = document.getElementById('asistEncargadoBuscar');   // un nombre escrito y sin tocar de la lista se perdía
    if (inst && inst.value.trim()) { this._agregarEncargadoDomingo(inst.value); inst.value = ''; }
    const todos = Object.values(this._asistRegistros), registros = todos.filter(r => r.estado && !r.quitado), con = v => registros.filter(r => r.estado === v), sin = todos.filter(r => !r.estado && !r.quitado), fuera = todos.filter(r => r.quitado && r.guardado);
    if (!registros.length) { this.toast('Marque primero quién vino y quién faltó', 'error'); return; }
    if (!this._asistPorGuardar()) { this.toast('No hay cambios por guardar', 'info'); return; }
    this._guardandoAsistencia = true;
    try {
      await this._conBloqueo(btn, 'Guardando…', async () => {
        await this._asistGuardarBorrador();
        const cab = this._asistCabecera(), faltas = con('AUSENTE_SIN_EXCUSA'), linea = (t, l) => l.length ? '<br>' + t + ' (' + l.length + '): ' + N(l) + '.' : '';
        if (this._asistDirty && !(await this._confirmarAsync('<b>Asistencia del ' + F(fecha) + '</b><br><br>Presentes: ' + con('PRESENTE').length + '. Con excusa: ' + con('AUSENTE_EXCUSA').length + '.'
          + (faltas.length ? linea('<b>Faltaron sin excusa</b>', faltas) : '<br>Nadie faltó sin excusa.') + linea('<b>Sin marcar, no quedan en la lista</b>', sin) + linea('<b>Se quitan de este domingo</b>', fuera)
          + (this._asistEncargados.length ? '<br>Encargados: ' + this._asistEncargados.map(x => app._esc(x)).join(', ') + '.' : ''), 'Guardar', 'Volver a la lista'))) return;
        // v6.09: SOLO usuario + PIN, sin la contraseña de administrador: el celular lo comparten los turnos y así consta quién anotó.
        if (!(await this._exigirFirma())) return;
        const quien = { adminEmail: this.usuario.email, adminPassword: this._adminPwdSession || '' };
        const enviar = mas => this._ventanaEnvio({ titulo: this._asistDirty ? 'Guardando la asistencia…' : 'Subiendo las fotos…', tarea: async paso => {
          const notas = [];
          if (this._asistDirty) {
            let d;
            try {
              d = await this._pedir({ accion: 'registrarAsistencia', fecha, replaceAll: true, registros: registros.map(r => ({ nombre: r.nombre, cedula: r.cedula, estado: r.estado, observacion: r.observacion || '' })),
                ...cab, encargados: (this._asistEncargados || []).slice(0, 8), marca: this._asistMarca, idCliente: this._asistRecibo, ...quien, ...mas }, 90000);
            } catch (e) { return { ok: false, titulo: 'No hubo respuesta', texto: ['Lo que marcó sigue en este teléfono.', 'Cuando tenga señal, toque Guardar otra vez: no se repite.'] }; }
            if (d.noEsDomingo || d.cambio) return { sinAviso: true, pregunta: d };
            if (!d.ok) { if (/no autorizado/i.test(d.error || '')) this._borrarFirma(); return { ok: false, titulo: 'No se guardó', texto: [d.error, 'Lo que marcó sigue en este teléfono.'] }; }
            this._asistMarca = d.marca || ''; this._asistPrevios = registros.length;
            this._asistDirty = d.recalcOk === false;   // si no se recalcularon las sanciones, se deja guardar otra vez
            todos.forEach(r => { r.guardado = !!r.estado && !r.quitado; });
            if (d.recalcOk === false) notas.push('Las horas de sanción no se actualizaron. Toque Guardar otra vez para recalcularlas.');
            if ((d.sinCedula || []).length) notas.push('No se les cuenta la sanción porque no tienen cédula en la base: ' + d.sinCedula.join(', ') + '.');
          }
          const faltan = await this._asistSubirFotos(fecha, { ...cab, ...quien }, paso);
          if (faltan) notas.push((faltan === 1 ? 'Falta una foto' : 'Faltan ' + faltan + ' fotos') + ' por subir. Toque Guardar otra vez: lo demás ya quedó.');
          return { ok: !faltan && !this._asistDirty, titulo: 'Asistencia guardada', texto: [this._fechaCorta(fecha) + ': ' + registros.length + (registros.length === 1 ? ' unidad.' : ' unidades.'), ...notas], guardada: true };
        } });
        let r = await enviar({});
        if (r.pregunta && r.pregunta.noEsDomingo) {
          if (!(await this._confirmarAsync('<b>' + F(fecha) + ' no es domingo</b><br><br>Si lo guarda, cuenta como un domingo más y se duplican las horas de quienes deben. ¿Guardarlo así?', 'Sí, guardar', 'No, revisar la fecha'))) return;
          r = await enviar({ confirmarFecha: true });
        }
        if (r.pregunta && r.pregunta.cambio) {
          if (!(await this._confirmarAsync('<b>Este domingo ya lo guardó otra persona</b><br><br>Si lo reemplaza, queda solo lo que marcó en este teléfono.', 'Reemplazar', 'Ver lo que guardó'))) { this._asistDirty = false; this._asistFotos = {}; this._asistCargada = ''; await this.cargarListaAsistencia(true); return; }
          r = await enviar({ confirmado: true, confirmarFecha: true });
        }
        if (!r.guardada) return;
        if (this._asistPorGuardar()) await this._asistGuardarBorrador(); else await this._asistQuitarBorrador(fecha);
        this._asistPintarFotos(); this._renderAsistencia();
        this.cargarPantallaAsistencia();
      });
    } finally { this._guardandoAsistencia = false; }
  },

  // Las fotos van después de la lista y de a una: si la señal se corta, la asistencia ya quedó y solo se repite lo que faltó.
  async _asistSubirFotos(fecha, datos, paso) {
    const van = Object.keys(this._asistFotos).filter(k => this._asistFotos[k]);
    let faltan = 0;
    for (let i = 0; i < van.length; i++) {
      const k = van[i];
      paso('Subiendo la foto ' + (i + 1) + ' de ' + van.length + '…');
      try {
        const d = await this._pedir({ accion: 'registrarAsistencia', soloFotos: true, fecha, fotos: { [k]: this._asistFotos[k] }, ...datos }, 90000);
        if (d.ok && !(d.fotosFallidas || []).length) { this._asistFotosYa[k] = this._asistFotos[k]; this._asistFotos[k] = null; } else faltan++;
      } catch (e) { return faltan + van.length - i; }   // sin red no se insiste con las demás
    }
    return faltan;
  },

  async verAsistenciaDomingo(fecha) {
    // v5.57: modal que funciona desde CUALQUIER pantalla (antes escribía en
    // #asistHistorial, que solo existe en la pantalla de Asistencia → fallaba
    // silenciosamente desde "Mis Actividades").
    // v5.81 (punto 1): el modal aparece AL INSTANTE con "Abriendo asistencia..."
    // y animación — antes el toque no mostraba nada mientras respondía el
    // servidor (en Inírida eso pueden ser varios segundos).
    const _prevM = document.getElementById('_domModal');
    if (_prevM) _prevM.remove();
    const m = document.createElement('div');
    m.id = '_domModal';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:9999;overflow-y:auto;padding:14px;';
    m.innerHTML =
      '<div style="background:#fff;border-radius:16px;padding:26px 18px;max-width:460px;margin:auto;text-align:center;">'
      + '<div class="ld-sirena-g" style="margin:0 auto;"></div>'
      + '<div style="margin-top:12px;font-weight:700;color:var(--navy);font-size:14px;">Abriendo asistencia del ' + app._esc(this._fechaCorta(fecha)) + '…</div>'
      + '<div style="font-size:12px;color:#999;margin-top:4px;">Espera un momento</div>'
      + '</div>';
    document.body.appendChild(m);
    m.onclick = (e) => { if (e.target === m) m.remove(); };
    try {
      const data = await this._pedir({ accion: 'listarAsistenciaDomingo', fecha, sinFotos: true }, 45000);
      if (!m.isConnected) return;
      if (!data.ok) { m.remove(); this.toast('No se pudo cargar el domingo', 'error'); return; }
      const regs = data.registros || [];
      const pres = regs.filter(r => r.estado === 'PRESENTE');
      const exc  = regs.filter(r => r.estado === 'AUSENTE_EXCUSA');
      const sin  = regs.filter(r => r.estado === 'AUSENTE_SIN_EXCUSA');
      const _enc = regs[0] && Array.isArray(regs[0].encargados) ? regs[0].encargados : [];
      const _grd = regs[0] && regs[0].comandanteGuardia || '';
      const esAdm = this.esAdmin();

      const grupo = (titulo, arr, color, bg) =>
        '<div style="margin-top:10px;"><div style="font-weight:700;font-size:13px;color:'+color+';">'+titulo+' ('+arr.length+')</div>'
        + (arr.length ? arr.map(r => '<div style="display:flex;justify-content:space-between;padding:5px 8px;background:'+bg+';border-radius:6px;margin-top:4px;font-size:13px;"><span>'+app._esc(r.nombre)+'</span>'+(r.observacion?'<span style="color:#666;font-size:11px;">'+app._esc(r.observacion)+'</span>':'')+'</div>').join('')
                      : '<div style="color:#999;font-size:12px;padding:4px;">Ninguno</div>')
        + '</div>';

      const fotosHTML = fotos => fotos.length
        ? '<div style="margin-top:12px;"><div style="font-weight:700;font-size:13px;color:#1a5276;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="14" r="4"/></svg> Fotos del domingo</div><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:6px;">'
          + fotos.map(f => '<img alt="Foto del domingo" src="'+app._esc(f)+'" style="width:100%;border-radius:6px;border:1px solid #eee;">').join('') + '</div></div>'
        : '';

      // v5.58: notificación de sanciones de los inasistentes sin excusa
      const sanc = data.sanciones || [];
      const msgAlerta = (s) => {
        if (s.alerta === 'DESERCION' || s.alerta === 'RETIRO') return '🚨 ALERTA EXTREMA: DESERCIÓN — gestionar retiro de la institución';
        if (s.alerta === 'LLAMADO_ESCRITO') return '📄 Llamado de atención ESCRITO';
        if (s.alerta === 'LLAMADO_VERBAL')  return '🗣️ Llamado de atención VERBAL';
        return '';
      };
      const sancHTML = sanc.length
        ? '<div style="margin-top:14px;border-top:2px solid #ffcdd2;padding-top:10px;">'
          + '<div style="font-weight:700;font-size:13px;color:#c00;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/></svg> Estado de sanciones (inasistencias sin excusa)</div>'
          + sanc.map(s => {
              const al = msgAlerta(s);
              return '<div style="background:#fff5f5;border:1px solid #ffcdd2;border-radius:8px;padding:8px;margin-top:6px;font-size:13px;">'
                + '<strong>'+app._esc(s.nombre||'')+'</strong>'
                + '<div style="font-size:12px;color:#c00;margin-top:2px;">Debe <strong>'+s.horas+'h</strong> de sanción · '+s.inasist+' inasistencia(s)</div>'
                + (al ? '<div style="font-size:12px;font-weight:700;color:var(--rojo);margin-top:2px;">'+al+'</div>' : '')
                + '</div>';
            }).join('')
          + '</div>'
        : '';

      // v5.81: el modal ya está en pantalla (con la animación de carga) —
      // aquí solo se reemplaza su contenido por el detalle del domingo.
      m.innerHTML =
        '<div style="background:#fff;border-radius:16px;padding:18px;max-width:460px;margin:auto;">'
        + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">'
        +   '<div style="font-weight:700;font-size:16px;color:#1e8449;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M7 14h3M14 14h3M7 18h3"/></svg> '+app._esc(this._fechaCorta(fecha))+'</div>'
        +   '<button onclick="document.getElementById(\'_domModal\').remove()" aria-label="Cerrar" style="min-width:44px;min-height:44px;background:none;border:none;font-size:22px;cursor:pointer;color:#555;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m6 6 12 12M18 6 6 18"/></svg></button>'
        + '</div>'
        + (regs[0] && regs[0].tipoReunion ? '<div style="font-size:13px;color:#555;">'+app._esc(regs[0].tipoReunion)+(regs[0].tema?' — '+app._esc(regs[0].tema):'')+'</div>' : '')
        + (_enc.length ? '<div style="font-size:12px;color:#555;margin-top:4px;">Encargados: <strong>'+_enc.map(n=>app._esc(n)).join(', ')+'</strong></div>' : '')
        + (_grd ? '<div style="font-size:12px;color:#555;">Guardia: <strong>'+app._esc(_grd)+'</strong></div>' : '')
        + '<div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;">'
        +   '<span style="background:#e8f5e9;color:#1e8449;border-radius:6px;padding:3px 8px;font-size:12px;font-weight:700;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m5 12 4 4L19 6"/></svg> Presentes: '+pres.length+'</span>'
        +   '<span style="background:#fff8e1;color:#e65100;border-radius:6px;padding:3px 8px;font-size:12px;font-weight:700;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m4 20 4-1 11-11-3-3L5 16zM14 7l3 3"/></svg> Con excusa: '+exc.length+'</span>'
        +   '<span style="background:#ffebee;color:#c00;border-radius:6px;padding:3px 8px;font-size:12px;font-weight:700;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m6 6 12 12M18 6 6 18"/></svg> Sin excusa: '+sin.length+'</span>'
        + '</div>'
        + grupo('🔴 SIN EXCUSA (acumulan sanción)', sin, '#c00', '#ffebee')
        + grupo('🟡 CON EXCUSA', exc, '#e65100', '#fff8e1')
        + grupo('✅ PRESENTES', pres, '#1e8449', '#e8f5e9')
        + '<div id="_domFotos" role="status" style="font-size:14px;color:#3d4850;margin-top:12px;">Buscando las fotos…</div>'
        + sancHTML
        + (esAdm
            ? '<div style="display:flex;gap:8px;margin-top:14px;">'
              + '<button data-f="'+app._esc(fecha)+'" onclick="document.getElementById(\'_domModal\').remove();app.editarDomingo(this.dataset.f)" style="flex:1;background:#1a5276;color:#fff;border:none;border-radius:8px;padding:10px;font-weight:700;cursor:pointer;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m4 20 4-1 11-11-3-3L5 16zM14 7l3 3"/></svg> Corregir</button>'
              + '<button data-f="'+app._esc(fecha)+'" onclick="app.eliminarDomingo(this.dataset.f)" style="flex:1;background:#c00;color:#fff;border:none;border-radius:8px;padding:10px;font-weight:700;cursor:pointer;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6"/></svg> Eliminar</button>'
              + '</div>'
            : '')
        + '</div>';
      const caja = m.querySelector('#_domFotos');
      this._pedir({ accion: 'listarAsistenciaDomingo', fecha, fotosV2: true }, 60000).then(d => {
        if (!d.ok) throw new Error();
        const l = d.fotosLabeled || {};
        caja.innerHTML = fotosHTML(['inicio', 'medio', 'fin', 'f4', 'f5', 'f6'].map(k => l[k]).filter(Boolean));
      }).catch(() => { caja.textContent = 'Las fotos no cargaron. Ábralo otra vez cuando tenga señal.'; });
    } catch(e) { m.remove(); this.toast('No se pudo abrir el domingo. Revise la señal.', 'error'); }
  },

  // v5.90: modal propio (invariante I4 — nada de prompt() nativo, falla en el
  // APK) para registrar el cumplimiento de horas. Además de las horas pide la
  // ACTIVIDAD QUE REALIZÓ la unidad, que queda como constancia escrita en la
  // hoja Sanciones_Cumplidas. Devuelve Promise<{horas, actividad} | null>.
  _pedirCumplimientoSancion(nombre, horasPendientes) {
    return new Promise((resolve) => {
      const modal = document.createElement('div');
      modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.55);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;overflow-y:auto;';
      modal.className = 'cbvi-modal-js';   // v6.11: sin esto ninguna regla CSS lo alcanza
      const pend = Number(horasPendientes) || 0;
      modal.innerHTML = '<div style="background:#fff;border-radius:16px;padding:22px;max-width:360px;width:100%;box-shadow:0 8px 32px rgba(0,0,0,0.3);">'
        + '<div style="font-size:16px;font-weight:700;color:#333;margin-bottom:4px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m5 12 4 4L19 6"/></svg> Registrar horas cumplidas</div>'
        + '<div style="font-size:13px;color:#666;margin-bottom:16px;">' + this._esc(nombre || 'Unidad')
        + (pend > 0 ? ' — <strong style="color:#c00;">' + pend + 'h pendientes</strong>' : '') + '</div>'
        + '<label style="display:block;font-size:13px;font-weight:600;color:#444;margin-bottom:5px;">Horas a descontar</label>'
        + '<div style="display:flex;gap:8px;"><input id="_csHoras" type="number" min="1" ' + (pend > 0 ? 'max="' + pend + '"' : '')
        + ' inputmode="numeric" placeholder="Ej: 4" style="flex:1;min-width:0;box-sizing:border-box;padding:11px;border:1px solid #ddd;border-radius:8px;font-size:16px;">'
        + (pend > 0 ? '<button id="_csTodas" type="button" style="min-height:44px;padding:8px 12px;border:1.5px solid #1e6b38;border-radius:8px;background:#fff;color:#1e6b38;font-size:15px;font-weight:700;cursor:pointer;">Todas (' + pend + ' h)</button>' : '') + '</div>'
        + '<div id="_csQueda" role="status" style="min-height:22px;margin:6px 0 10px;font-size:15px;font-weight:700;color:#1a1a1a;"></div>'
        + '<label style="display:block;font-size:13px;font-weight:600;color:#444;margin-bottom:5px;">Actividad que realizó <span style="color:#c00;">*</span></label>'
        + '<textarea id="_csAct" rows="3" maxlength="300" placeholder="Ej: Aseo y mantenimiento de la máquina 01, apoyo logístico en simulacro..." style="width:100%;box-sizing:border-box;padding:11px;border:1px solid #ddd;border-radius:8px;font-size:15px;resize:vertical;margin-bottom:4px;"></textarea>'
        + '<div style="font-size:13px;color:#555;margin-bottom:14px;">Queda como constancia permanente de en qué cumplió la sanción.</div>'
        + '<div style="display:flex;gap:10px;">'
        + '<button id="_csCancel" style="flex:1;padding:12px;background:#f5f5f5;color:#333;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:14px;">Cancelar</button>'
        + '<button id="_csOk" style="flex:1;padding:12px;background:#1e8449;color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:14px;">Registrar</button>'
        + '</div></div>';
      document.body.appendChild(modal);
      const inpH = modal.querySelector('#_csHoras');
      const inpA = modal.querySelector('#_csAct');
      const queda = () => { const h = Number(inpH.value) || 0; modal.querySelector('#_csQueda').textContent = !h || !pend ? '' : h > pend ? 'Son más de las ' + pend + ' h que debe.' : h === pend ? 'Queda sin horas pendientes.' : 'Le quedarán ' + (pend - h) + ' h.'; };
      inpH.oninput = queda;
      const todas = modal.querySelector('#_csTodas');
      if (todas) todas.onclick = () => { inpH.value = pend; queda(); inpA.focus(); };
      setTimeout(() => { try { inpH.focus(); } catch (e) {} }, 50);
      const fin = (val) => { try { app._cerrarModalJS(modal); } catch (e) {} resolve(val); };
      modal.querySelector('#_csCancel').onclick = () => fin(null);
      modal.querySelector('#_csOk').onclick = () => {
        const horas = Number(inpH.value);
        const actividad = (inpA.value || '').trim();
        if (!horas || horas <= 0) { this.toast('Ingresa las horas cumplidas', 'error'); inpH.focus(); return; }
        if (pend > 0 && horas > pend) { this.toast('No puede descontar más de ' + pend + 'h pendientes', 'error'); inpH.focus(); return; }
        if (!actividad) { this.toast('Escribe qué actividad realizó', 'error'); inpA.focus(); return; }
        fin({ horas: horas, actividad: actividad });
      };
    });
  },

  async cumplirSancion(btn, cedula, nombre, horasPendientes) {
    // v5.70 FIX + v5.71 IDEMPOTENCIA + v5.90 CONSTANCIA:
    //  (1) Los datos y la firma se piden DENTRO de _conBloqueo (un doble-toque
    //      no abre dos modales ni descuenta dos veces).
    //  (2) idCliente = "recibo" único. Si la red falla tras descontar y reintentas
    //      el MISMO descuento, va el mismo recibo → el servidor NO resta de nuevo.
    //      Se genera recibo nuevo solo si cambian los datos o tras un éxito.
    //  (3) v5.90: se pide la actividad realizada ANTES de la firma.
    await this._conBloqueo(btn, 'Guardando...', async () => {
      const datos = await this._pedirCumplimientoSancion(nombre, horasPendientes);
      if (!datos) return; // canceló → no se hace nada
      const horas = datos.horas, actividad = datos.actividad;
      // v6.09: solo usuario + PIN (ver guardarAsistencia). Queda registrado quién
      // descontó, y si se descuenta horas a sí mismo el log lo marca aparte.
      const _firmaOk = await this._exigirFirma();
      if (!_firmaOk) return; // canceló o sin PIN → no se hace nada
      this._idCumplir = this._idCumplir || {};
      let reg = this._idCumplir[cedula];
      // El recibo se reusa SOLO si se reintenta exactamente lo mismo (horas Y
      // actividad). Si el admin corrige cualquiera de los dos, es otro registro.
      if (!reg || reg.horas !== horas || reg.actividad !== actividad) {
        reg = { id: 'cs_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8), horas: horas, actividad: actividad };
        this._idCumplir[cedula] = reg;
      }
      const enviar = confirmado => this._ventanaEnvio({ titulo: 'Registrando las horas…', tarea: async () => {
        let d;
        try {
          d = await this._pedir({ accion: 'cumplirSancion', cedula, horas, actividad, revisarRepetido: true, confirmado,
            idCliente: reg.id, adminEmail: this.usuario.email, adminPassword: this._adminPwdSession || '' });
        } catch (e) { return { ok: false, titulo: 'No hubo respuesta', texto: ['Repita el registro con las mismas horas y la misma actividad: si ya había llegado, no se descuenta dos veces.'] }; }
        if (d.repetido) return { sinAviso: true, repetido: d.repetido };
        return d.ok ? { ok: true, titulo: 'Horas registradas', texto: [nombre, d.mensaje] } : { ok: false, titulo: 'No se registraron', texto: [d.error] };
      } });
      let r = await enviar(false);
      if (r.repetido) {
        const p = r.repetido;
        const otra = await this._confirmarAsync('<b>A ' + this._esc(nombre || 'esta persona') + ' ya le registraron ' + this._esc(p.horas) + ' h hace ' + this._esc(p.hace) + ':</b><br><br>' + this._esc(p.actividad || 'Sin detalle')
          + '<br><br>¿Estas ' + horas + ' h son aparte?', 'Sí, son aparte', 'No, es lo mismo');
        if (!otra) { delete this._idCumplir[cedula]; this.toast('No se descontó nada más', 'info'); return; }
        r = await enviar(true);
      }
      if (!r.ok) return; // error → conserva el recibo para reintento seguro
      delete this._idCumplir[cedula]; // éxito → el próximo descuento usa recibo nuevo
      this.cargarPantallaDeudores();
    });
  },

  // ═══ v5.64 (BUG 1+2): pantalla dedicada "Ver Deudores" ═══
  // Antes vivía embebida (con edición) dentro de Asistencia. Ahora es su
  // propia pantalla con accordion: toca un nombre para ver EXACTAMENTE
  // qué domingos (fecha + tema) le generaron la deuda.
  abrirDeudores() {
    if (!this.esAdmin()) { this.toast('Solo administradores pueden ver esto', 'error'); return; }
    this.irA('pantallaDeudores');
  },

  async cargarPantallaDeudores() {
    const cont = document.getElementById('deudoresContenido');
    if (!cont) return;
    if (!this.esAdmin()) {
      cont.innerHTML = '<div style="text-align:center;padding:40px;"><div style="font-size:40px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></div><div style="color:#999;margin-top:10px;">Solo administradores pueden ver esto</div></div>';
      return;
    }
    cont.innerHTML = this._skeleton(3);
    try {
      const resp = await fetch(URL_BACKEND, {
        method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ accion: 'listarSanciones', adminEmail: this.usuario.email, adminPassword: this._adminPwdSession || '' })
      });
      const data = await resp.json();
      if (!data.ok) { cont.innerHTML = '<div style="color:#c00;padding:20px;">Error: ' + app._esc(data.error||'desconocido') + '</div>'; return; }
      const sanc = (data.sanciones || []).filter(s => Number(s.horasPendientes) > 0);
      if (!sanc.length) {
        cont.innerHTML = '<div style="text-align:center;padding:30px;color:#1e8449;background:#fff;border-radius:12px;"><div style="font-size:40px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m5 12 4 4L19 6"/></svg></div><div style="margin-top:10px;font-weight:700;">Sin deudores pendientes</div></div>';
        return;
      }
      sanc.sort((a,b) => Number(b.horasPendientes) - Number(a.horasPendientes));
      // v5.91: la regla a la vista, para no tener que explicarla cada vez que
      // alguien pregunta por qué le subieron las horas si sí asistió.
      const reglaHTML = '<div style="background:#fff8e1;border:1px solid #ffe082;border-left:4px solid #f4c430;border-radius:10px;padding:11px 13px;margin-bottom:12px;font-size:12px;line-height:1.55;color:#5d4037;">'
        + '<strong><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/></svg> Cómo crecen estas horas</strong><br>'
        + 'Cada domingo que pasa sin cumplirlas, la deuda se <strong>duplica</strong> (2h <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m9 5 7 7-7 7"/></svg> 4h <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m9 5 7 7-7 7"/></svg> 8h <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m9 5 7 7-7 7"/></svg> 16h…), con tope de <strong>32h</strong>.<br>'
        + 'Asistir <strong>no</strong> detiene la duplicación, y la excusa <strong>tampoco</strong>: justifica no haber venido, no haber dejado de cumplir. Solo cumplir las horas la detiene.'
        + '</div>';
      const badge = (s) => {
        if (s.tipoAlerta === 'DESERCION' || s.tipoAlerta === 'RETIRO')
          return '<span style="background:#c00;color:#fff;border-radius:4px;padding:1px 6px;font-size:10px;font-weight:700;margin-left:6px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M6 17h12l-1-8a5 5 0 0 0-10 0zM4 20h16M12 2v2M3 8l2 1M21 8l-2 1"/></svg> DESERCIÓN</span>';
        if (s.tipoAlerta === 'LLAMADO_ESCRITO')
          return '<span style="background:#e65100;color:#fff;border-radius:4px;padding:1px 6px;font-size:10px;font-weight:700;margin-left:6px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M6 3h8l4 4v14H6zM14 3v5h5M9 13h6M9 17h6"/></svg> ESCRITO</span>';
        if (s.tipoAlerta === 'LLAMADO_VERBAL')
          return '<span style="background:#ff9800;color:#fff;border-radius:4px;padding:1px 6px;font-size:10px;font-weight:700;margin-left:6px;">🗣️ VERBAL</span>';
        return '';
      };
      const tarjeta = s => {
        const uid = 'deu_' + sanc.indexOf(s);
        return '<div style="background:#fff;border-radius:12px;margin-bottom:10px;overflow:hidden;border-left:4px solid #c00;">'
          + '<div data-uid="'+uid+'" data-ced="'+app._esc(s.cedula||'')+'" data-nom="'+app._esc(s.nombre||'')+'" data-hp="'+app._esc(String(s.horasPendientes||''))+'" onclick="app._toggleDeudorAccordion(this.dataset.uid,this.dataset.ced,this.dataset.nom,this.dataset.hp)" style="padding:12px 14px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;">'
          + '<div><strong>'+app._esc(s.nombre||'')+'</strong>'+badge(s)+'<div style="font-size:12px;color:#666;margin-top:2px;">CC: '+app._esc(s.cedula||'-')+'</div></div>'
          + '<div style="text-align:right;"><div style="color:#c00;font-weight:700;">'+s.horasPendientes+'h</div><div style="font-size:13px;color:#555;"><span class="cbvi-caret" id="'+uid+'_car"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m5 9 7 7 7-7"/></svg></span> ver y registrar horas</div></div>'
          + '</div>'
          + '<div id="'+uid+'_det" style="display:none;padding:0 14px 14px;border-top:1px solid #f5f5f5;"></div>'
          + '</div>';
      };
      const activos = sanc.filter(s => !s.retirado), retirados = sanc.filter(s => s.retirado);
      cont.innerHTML = reglaHTML + activos.map(tarjeta).join('') + (retirados.length ? '<h3 style="margin:18px 0 4px;font-size:16px;">Retirados con horas pendientes (' + retirados.length + ')</h3><p style="margin:0 0 10px;font-size:14px;color:#3d4850;">Ya no están activos en la base de personal. No reciben avisos ni cuentan en el Inicio.</p>' + retirados.map(tarjeta).join('') : '');
      this._animarEntradaLista(cont);   // v6.36: las tarjetas de deudor entran escalonadas
    } catch(e) { cont.innerHTML = '<div style="color:#c00;padding:20px;">Error: ' + e.message + '</div>'; }
  },

  // v5.90: recibe también nombre (nom) y horas pendientes (hp) para poder
  // mostrarlos en el modal de registro de cumplimiento sin volver a consultar.
  async _toggleDeudorAccordion(uid, cedula, nom, hp) {
    const det = document.getElementById(uid + '_det');
    if (!det) return;
    const car = document.getElementById(uid + '_car');   // v6.36: caret que gira
    const abierto = det.style.display !== 'none';
    if (abierto) { det.style.display = 'none'; if (car) car.classList.remove('abierto'); return; }
    det.style.display = 'block';
    if (car) car.classList.add('abierto');
    // v6.36: el detalle aparece con un fade (reutiliza .cbvi-entra ya existente).
    det.classList.remove('cbvi-entra'); void det.offsetWidth; det.classList.add('cbvi-entra');
    if (det.dataset.cargado === '1') return;
    det.innerHTML = app._cargador('Cargando los domingos…');
    try {
      const resp = await fetch(URL_BACKEND, {
        method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ accion: 'obtenerFaltasDomingoPersona', cedula, adminEmail: this.usuario.email, adminPassword: this._adminPwdSession || '' })
      });
      const data = await resp.json();
      if (!data.ok) { det.innerHTML = '<div style="color:#c00;padding:10px 0;font-size:13px;">Error: '+app._esc(data.error)+'</div>'; return; }
      det.dataset.cargado = '1';
      const faltas = data.faltas || [];
      det.innerHTML = '<div style="padding-top:10px;">'
        + (faltas.length
          ? faltas.map(f => '<div style="padding:8px 0;border-bottom:1px solid #f5f5f5;font-size:13px;"><strong><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M7 14h3M14 14h3M7 18h3"/></svg> '+app._esc(f.fecha)+'</strong><div style="color:#666;margin-top:2px;">'+app._esc(f.tema)+'</div></div>').join('')
          : '<div style="padding:8px 0;color:#999;font-size:13px;">Sin domingos sin excusa registrados</div>')
        // v5.90: el input suelto de horas se reemplazó por un modal que además
        // pide la ACTIVIDAD REALIZADA. El botón pasa los datos por data-* en vez
        // de interpolar la cédula dentro del string del onclick (invariante I10:
        // una cédula con comilla o carácter raro rompía el handler entero).
        + '<div style="margin-top:12px;">'
        + '<button data-ced="'+app._esc(cedula||'')+'" data-nom="'+app._esc(nom||'')+'" data-hp="'+app._esc(String(hp||''))+'"'
        + ' onclick="app.cumplirSancion(this,this.dataset.ced,this.dataset.nom,this.dataset.hp)"'
        + ' style="background:#1e8449;color:#fff;border:none;border-radius:8px;padding:10px 14px;cursor:pointer;font-size:13px;font-weight:700;width:100%;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m5 12 4 4L19 6"/></svg> Registrar horas cumplidas</button>'
        + '</div></div>';
    } catch(e) { det.innerHTML = '<div style="color:#c00;padding:10px 0;font-size:13px;">Error: '+app._esc(e.message)+'</div>'; }
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // MÓDULO OPERATIVIDAD
  // ═══════════════════════════════════════════════════════════════════════════

  async cargarOperatividad() {
    const cont = document.getElementById('operatividadContenido');
    if (!cont) return;
    if (!this.esAdmin()) {
      cont.innerHTML = '<div style="text-align:center;padding:40px;"><div style="font-size:40px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></div><div style="color:#999;margin-top:10px;">Solo administradores pueden ver la operatividad</div></div>';
      return;
    }
    if (!this._operAnio) this._operAnio = String(new Date().getFullYear());   // sin año, "Todo el año" sumaba todos los años
    cont.innerHTML = this._skeleton(1) + this._skeleton(4, 'linea');
    try {
      const resp = await fetch(URL_BACKEND, {
        method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ accion: 'listarOperatividad', mes: this._operMes, anio: this._operAnio })
      });
      const data = await resp.json();
      if (!data.ok) {
        cont.innerHTML = '<div style="color:#c00;padding:20px;">Error: ' + app._esc(data.error||'desconocido') + '</div>'; return;
      }
      // Si no hay datos, _operData queda vacío y _renderOperatividad
      // muestra los filtros + métricas en 0 (sin loop)
      this._operData = data.operatividad || [];
      this._operStats = data.stats || null;
      this._renderOperatividad();
      this._animarEntradaLista(document.getElementById('operatividadContenido'));   // v6.36: entra escalonado
    } catch(e) { cont.innerHTML = `<div style="color:#c00;padding:20px;">Error: ${app._esc(e.message)}</div>`; }
  }

,
  _operData: [],
  _operVista: 'general', // 'general' | 'unidad'
  _operMes: '',
  _operAnio: '',

  _grafBarra(valor, maximo, color) {
    const valorSeguro = Math.max(0, Number(valor) || 0);
    const maxSeguro = Math.max(0, Number(maximo) || 0);
    const limitado = Math.min(valorSeguro, maxSeguro);
    const pct = maxSeguro > 0 ? Math.round(100 * limitado / maxSeguro) : 0;
    return '<div class="cbvi-graf-pista" aria-hidden="true"><div class="cbvi-graf-barra" data-valor="'+limitado+'" data-max="'+maxSeguro+'" style="width:'+pct+'%;background:'+color+';"></div></div>';
  },

  _grafAnillo(porcentaje, color) {
    const pct = Math.max(0, Math.min(100, Math.round(Number(porcentaje) || 0)));
    return '<svg class="cbvi-graf-anillo" data-pct="'+pct+'" viewBox="0 0 36 36" aria-hidden="true" focusable="false">'
      + '<circle class="cbvi-graf-fondo" cx="18" cy="18" r="15.8" fill="none" stroke-width="3.2"></circle>'
      + '<circle class="cbvi-graf-progreso" cx="18" cy="18" r="15.8" fill="none" stroke="'+color+'" stroke-width="3.2" pathLength="100" stroke-dasharray="'+pct+' 100" stroke-linecap="round" transform="rotate(-90 18 18)"></circle>'
      + '</svg>';
  },

  _renderOperatividad() {
    const cont = document.getElementById('operatividadContenido');
    if (!cont || !this._operData) return;
    const ahora = new Date();
    const anioActual = String(ahora.getFullYear());
    // NO resetear _operMes — '' significa "Todo el año"
    if (!this._operAnio) this._operAnio = anioActual;
    const meses = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
    const filtros = '<div class="ops-filterbar" style="background:#fff;border-radius:12px;padding:12px;margin-bottom:10px;">'
      + '<div style="display:flex;gap:8px;margin-bottom:10px;">'
      + '<button onclick="app._operVista=\'general\';app.cargarOperatividad()" style="flex:1;padding:8px;border:none;border-radius:8px;font-weight:700;cursor:pointer;background:'+(this._operVista!=='unidad'?'#d81f27':'#f0f0f0')+';color:'+(this._operVista!=='unidad'?'#fff':'#333')+';"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M4 20V9M10 20V4M16 20v-7M22 20H2"/></svg> General</button>'
      + '<button onclick="app._operVista=\'unidad\';app.cargarOperatividad()" style="flex:1;padding:8px;border:none;border-radius:8px;font-weight:700;cursor:pointer;background:'+(this._operVista==='unidad'?'#d81f27':'#f0f0f0')+';color:'+(this._operVista==='unidad'?'#fff':'#333')+';"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/></svg> Por Unidad</button>'
      + '</div>'
      + '<div style="display:flex;gap:8px;">'
      + '<select onchange="app._operMes=this.value;app.cargarOperatividad()" style="flex:1;padding:8px;border:1px solid #ddd;border-radius:6px;font-size:13px;">'
      + '<option value=""'+(!this._operMes?' selected':'')+'><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M7 14h3M14 14h3M7 18h3"/></svg> Todo el año</option>'
      + meses.map((m,i)=>{ const v=String(i+1).padStart(2,'0'); return '<option value="'+v+'"'+(this._operMes===v?' selected':'')+'>'+m+'</option>'; }).join('')
      + '</select>'
      + '<select onchange="app._operAnio=this.value;app.cargarOperatividad()" style="flex:1;padding:8px;border:1px solid #ddd;border-radius:6px;font-size:13px;">'
      + [anioActual, String(parseInt(anioActual)-1)].map(a=>'<option value="'+a+'"'+(this._operAnio===a?' selected':'')+'>'+a+'</option>').join('')
      + '</select>'
      + '</div></div>';

    if (!this._operData.length) {
      const mesesN = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
      const mesNom0 = this._operMes ? mesesN[parseInt(this._operMes)-1] : 'Todo el año';
      const card0 = (n,lbl,col) => '<div class="ops-metric" style="background:#fff;border-radius:10px;padding:14px;text-align:center;"><div style="font-size:28px;font-weight:700;color:'+col+';">'+n+'</div><div style="font-size:12px;color:#666;">'+lbl+'</div></div>';
      cont.innerHTML = filtros
        + '<div class="ops-period" style="background:#d81f27;color:#fff;border-radius:12px;padding:16px;margin-bottom:10px;">'
        + '<div style="font-size:13px;opacity:.8;">Período</div>'
        + '<div style="font-size:18px;font-weight:700;">'+mesNom0+' '+this._operAnio+'</div>'
        + '<div style="font-size:12px;opacity:.7;margin-top:2px;">Cuerpo de Bomberos Voluntarios — Inírida</div></div>'
        + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">'
        + card0(0,'Unidades con registros','#1a5276') + card0(0,'Emergencias únicas','#c0392b')
        + card0('0h','Horas en actividades','#1e8449') + card0(0,'Domingos realizados','#e67e22')
        + '</div>'
        + '<div class="empty-state" style="text-align:center;padding:20px;color:#999;background:#fff;border-radius:12px;"><svg class="empty-art" viewBox="0 0 128 96" aria-hidden="true" focusable="false"><use href="#empty-search" xlink:href="#empty-search" xmlns:xlink="http://www.w3.org/1999/xlink"></use></svg>Sin registros en este período</div>';
      return;
    }
    cont.innerHTML = filtros + '<div id="operContenidoFiltrado"></div>';
    if (this._operVista === 'unidad') this._renderPorUnidad();
    else this._renderGeneral();
  },

  _filtrarPorMes(lista, campoFecha) {
    const prefijo = this._operMes ? (this._operAnio + '-' + this._operMes) : '';
    return lista.filter(item => String(item[campoFecha]||'').startsWith(prefijo));
  },

  _renderGeneral() {
    const cont = document.getElementById('operContenidoFiltrado');
    if (!cont) return;
    const d = this._operData;
    const totalPersonas = d.length;
    const totalEmerg = d.reduce((s,p) => s + (p.emergencias||0), 0);
    const totalHoras = d.reduce((s,p) => s + (p.horasActividades||0), 0);
    const totalDomingos = (this._operStats && this._operStats.totalDomingos !== undefined) ? this._operStats.totalDomingos : d.reduce((s,p) => s + (p.domingosPresente||0), 0);
    const totalSancion = d.filter(p => p.horasSancion > 0).length;
    const unidadesBase = Math.max(0, Number(this._operStats && this._operStats.unidadesBase) || 0);
    const pctParticipacion = unidadesBase > 0 ? Math.round(100 * totalPersonas / unidadesBase) : 0;
    const presentesDom = d.reduce((s,p)=>s+(Number(p.domingosPresente)||0),0);
    const ausentesDom = d.reduce((s,p)=>s+(Number(p.domingosAusente)||0),0);
    const controlDom = presentesDom + ausentesDom;
    const pctAsistencia = controlDom > 0 ? Math.round(100 * presentesDom / controlDom) : 0;
    const top = [...d].sort((a,b) => {
      const pa = a.emergencias*2 + a.horasActividades + a.domingosPresente;
      const pb = b.emergencias*2 + b.horasActividades + b.domingosPresente;
      return pb - pa;
    });
    const mesNombre = this._operMes ? ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'][parseInt(this._operMes)-1] : 'Todo el año';

    const topEmerg = [...d].sort((a,b)=>b.emergencias-a.emergencias).filter(p=>p.emergencias>0);
    const topActiv = [...d].sort((a,b)=>b.horasActividades-a.horasActividades).filter(p=>p.horasActividades>0);
    const topDomin = [...d].sort((a,b)=>b.domingosPresente-a.domingosPresente).filter(p=>p.domingosPresente>0);
    const medallas = ['🥇','🥈','🥉'];
    const rankRow = (p,i,val,lbl,maximo,color) => '<div class="ops-graf-fila">'
      + '<div><div><span style="font-size:15px;">'+(medallas[i]||('<span style="font-size:11px;color:#999;">#'+(i+1)+'</span>'))+'</span>'
      + '<strong style="margin-left:6px;font-size:13px;">'+app._esc(p.nombre||'')+'</strong></div>'
      + '<span style="font-weight:700;color:'+color+';">'+val+' '+lbl+'</span></div>'
      + this._grafBarra(parseFloat(val)||0,maximo,color)+'</div>';
    const rankList = (lista, getId, getVal, lbl, color) => {
      if(!lista.length) return '<div class="empty-state" style="color:#999;font-size:13px;text-align:center;padding:8px;"><svg class="empty-art" viewBox="0 0 128 96" aria-hidden="true" focusable="false"><use href="#empty-search" xlink:href="#empty-search" xmlns:xlink="http://www.w3.org/1999/xlink"></use></svg>Sin datos en este período</div>';
      const maximo = lista.reduce((m,p)=>Math.max(m,parseFloat(getVal(p))||0),0);
      const top3 = lista.slice(0,3).map((p,i)=>rankRow(p,i,getVal(p),lbl,maximo,color)).join('');
      const resto = lista.slice(3);
      if(!resto.length) return top3;
      const masId = getId+'_mas';
      return top3
        + '<div id="'+masId+'" style="display:none;">'+resto.map((p,i)=>rankRow(p,i+3,getVal(p),lbl,maximo,color)).join('')+'</div>'
        + '<button data-id="'+masId+'" onclick="var e=document.getElementById(this.dataset.id);var v=e.style.display!==\'none\';e.style.display=v?\'none\':\'block\';this.textContent=v?\'▼ Ver más ('+resto.length+')\':\'▲ Ver menos\';" '
        + 'style="width:100%;padding:6px;margin-top:4px;background:#f5f5f5;border:none;border-radius:6px;cursor:pointer;font-size:12px;color:'+color+';"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m5 9 7 7 7-7"/></svg> Ver más ('+resto.length+')</button>';
    };

    cont.innerHTML = `
      <div class="ops-period" style="background:#d81f27;color:#fff;border-radius:12px;padding:16px;margin-bottom:10px;">
        <div style="font-size:13px;opacity:.8;">Período</div>
        <div style="font-size:18px;font-weight:700;">${mesNombre} ${this._operAnio}</div>
        <div style="font-size:12px;opacity:.7;margin-top:2px;">Cuerpo de Bomberos Voluntarios — Inírida</div>
      </div>

      <div class="ops-graf-resumen">
        ${unidadesBase > 0 ? `<div class="ops-graf-item">
          ${this._grafAnillo(pctParticipacion,'#d81f27')}
          <div class="ops-graf-copy"><div class="ops-graf-cifra">${pctParticipacion}%</div><div class="ops-graf-label">Participación</div><div class="ops-graf-meta">${totalPersonas} de ${unidadesBase} unidades activas</div></div>
        </div>` : ''}
        ${controlDom > 0 ? `<div class="ops-graf-item">
          ${this._grafAnillo(pctAsistencia,'#e67e22')}
          <div class="ops-graf-copy"><div class="ops-graf-cifra">${pctAsistencia}%</div><div class="ops-graf-label">Asistencia a domingos</div><div class="ops-graf-meta">${presentesDom} asistencias de ${controlDom} registros</div></div>
        </div>` : ''}
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">
        <div class="ops-metric" style="background:#fff;border-radius:10px;padding:14px;text-align:center;">
          <div class="cbvi-num" style="font-size:28px;font-weight:700;color:#1a5276;">${totalPersonas}</div>
          <div style="font-size:12px;color:#666;">Unidades con registros</div>
          ${this._operStats && this._operStats.unidadesBase !== undefined ? '<div style="font-size:11px;color:#999;margin-top:2px;">Base activa: '+this._operStats.unidadesBase+'</div>' : ''}
        </div>
        <div class="ops-metric" style="background:#fff;border-radius:10px;padding:14px;text-align:center;">
          <div class="cbvi-num" style="font-size:28px;font-weight:700;color:#c0392b;">${this._operStats ? this._operStats.totalEmergenciasUnicas : totalEmerg}</div>
          <div style="font-size:12px;color:#666;">Emergencias únicas</div>
        </div>
        <div class="ops-metric" style="background:#fff;border-radius:10px;padding:14px;text-align:center;">
          <div style="font-size:28px;font-weight:700;color:#1e8449;">${this._r1((this._operStats && this._operStats.totalHorasActividades !== undefined) ? this._operStats.totalHorasActividades : totalHoras)}h</div>
          <div style="font-size:12px;color:#666;">Horas en actividades</div>
        </div>
        <div class="ops-metric" style="background:#fff;border-radius:10px;padding:14px;text-align:center;">
          <div class="cbvi-num" style="font-size:28px;font-weight:700;color:#e67e22;">${totalDomingos}</div>
          <div style="font-size:12px;color:#666;">Domingos realizados</div>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr;gap:8px;margin-bottom:10px;">
        <div class="ops-metric" style="background:#fff;border-radius:10px;padding:12px;text-align:center;">
          <div class="cbvi-num" style="font-size:22px;font-weight:700;color:var(--navy-2);">${this._operStats && this._operStats.asistenciasTotales !== undefined ? this._operStats.asistenciasTotales : d.reduce((s,p)=>s+(p.domingosPresente||0),0)}</div>
          <div style="font-size:12px;color:#666;">Asistencias totales (suma individual)</div>
        </div>
      </div>

      ${this._operStats && this._operStats.sinCruce > 0 ? '<div style="background:#fff8e1;border-radius:10px;padding:12px;margin-bottom:10px;border-left:4px solid #f9a825;"><div style="font-weight:700;color:#8d6e00;font-size:13px;">⚠️ '+this._operStats.sinCruce+' registro(s) no cruzan con la base de personal</div><div style="font-size:12px;color:#8d6e00;margin-top:2px;">Son nombres o cédulas escritos distinto en los registros (por eso hay más tarjetas que unidades reales). Búscalos en "Por Unidad": están marcados en ámbar — corrige la escritura en la hoja para que se fusionen.</div></div>' : ''}

      ${totalSancion > 0 ? '<div style="background:#ffebee;border-radius:10px;padding:12px;margin-bottom:10px;border-left:4px solid #c00;"><div style="font-weight:700;color:#c00;">⚠️ '+totalSancion+' unidad(es) con sanciones pendientes</div></div>' : ''}

      ${this._operStats && this._operStats.actividadesPorRevisar > 0 ? '<div class="aviso-ambar"><p>' + (this._operStats.actividadesPorRevisar === 1 ? 'Hay una actividad con las horas por revisar.' : 'Hay ' + this._operStats.actividadesPorRevisar + ' actividades con las horas por revisar.') + '</p><button type="button" class="btn-linea" onclick="app.irA(this.dataset.ir)" data-ir="pantallaListaActividades">Revisar horas</button></div>' : ''}
      <div class="ops-rank ops-rank-emergency" style="background:#fff;border-radius:12px;padding:14px;margin-bottom:10px;">
        <div style="font-weight:700;color:#c0392b;margin-bottom:8px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M6 17h12l-1-8a5 5 0 0 0-10 0zM4 20h16M12 2v2M3 8l2 1M21 8l-2 1"/></svg> Ranking Emergencias</div>
        ${rankList(topEmerg,'rk_emerg',p=>p.emergencias,'emerg.','#c0392b')}
      </div>
      <div class="ops-rank ops-rank-activity" style="background:#fff;border-radius:12px;padding:14px;margin-bottom:10px;">
        <div style="font-weight:700;color:#1e8449;margin-bottom:8px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg> Ranking Actividades</div>
        ${rankList(topActiv,'rk_activ',p=>this._r1(p.horasActividades)+'h','activ.','#1e8449')}
      </div>
      <div class="ops-rank ops-rank-attendance" style="background:#fff;border-radius:12px;padding:14px;margin-bottom:10px;">
        <div style="font-weight:700;color:#e67e22;margin-bottom:8px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M7 14h3M14 14h3M7 18h3"/></svg> Ranking Asistencia Domingos</div>
        ${rankList(topDomin,'rk_domin',p=>p.domingosPresente,'dom.','#e67e22')}
      </div>
      <button onclick="app._imprimirReporteGeneral()" style="background:#d81f27;color:#fff;border:none;border-radius:12px;padding:14px;cursor:pointer;width:100%;font-weight:700;margin-bottom:8px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z"/></svg> Imprimir Informe General</button>`;
    // v6.39: las cifras de las tarjetas SUBEN desde 0 (el valor final ya está en el
    // textContent; _countUp lo toma como destino y anima desde 0).
    cont.querySelectorAll('.cbvi-num').forEach(el => this._countUp(el, el.textContent));
  },

  _renderPorUnidad() {
    const cont = document.getElementById('operContenidoFiltrado');
    if (!cont) return;
    // v5.87 (trampa §4.3): una fila sin nombre tronaba localeCompare y
    // rompía TODO el render de "Por Unidad" — String(...||'') lo blinda.
    const d = [...this._operData].sort((a,b) => String(a.nombre||'').localeCompare(String(b.nombre||'')));
    const mesNombre = this._operMes ? ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'][parseInt(this._operMes)-1] : 'Todo el año';

    cont.innerHTML = `
      <div style="background:#fff;border-radius:12px;padding:12px;margin-bottom:10px;">
        <input type="text" placeholder="Buscar bombero..." oninput="app._filtrarUnidades(this.value)"
          style="width:100%;padding:8px 10px;border:1px solid #ddd;border-radius:8px;font-size:14px;box-sizing:border-box;">
      </div>
      <div id="listaUnidades">
        ${d.map(p => this._cardUnidad(p, mesNombre)).join('')}
      </div>
      <button onclick="app._imprimirReportePorUnidad()" style="background:#d81f27;color:#fff;border:none;border-radius:12px;padding:14px;cursor:pointer;width:100%;font-weight:700;margin-top:8px;margin-bottom:4px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z"/></svg> Imprimir Informe por Unidad</button>
      <button onclick="app._operVista='general';app.cargarOperatividad()" style="background:#f0f0f0;color:#333;border:none;border-radius:12px;padding:12px;cursor:pointer;width:100%;font-weight:700;margin-bottom:8px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m15 5-7 7 7 7"/></svg> Ver Resumen General</button>`;
  },

  _filtrarUnidades(q) {
    const lista = document.getElementById('listaUnidades');
    if (!lista) return;
    const mesNombre = this._operMes ? ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'][parseInt(this._operMes)-1] : 'Todo el año';
    const filtrado = this._operData.filter(p => String(p.nombre||'').toUpperCase().includes(String(q||'').toUpperCase()));
    lista.innerHTML = filtrado.map(p => this._cardUnidad(p, mesNombre)).join('');
  },

  _cardUnidad(p, mesNombre) {
    const pts = this._r1(p.emergencias*2 + p.horasActividades + p.domingosPresente);
    const pctDom = p.domingosPresente + p.domingosAusente > 0
      ? Math.round(p.domingosPresente/(p.domingosPresente+p.domingosAusente)*100) : 0;
    const colorAlerta = (p.tipoAlerta==='RETIRO'||p.tipoAlerta==='DESERCION')?'#c00':p.tipoAlerta==='LLAMADO_ESCRITO'?'#e65100':p.tipoAlerta==='LLAMADO_VERBAL'?'#ff9800':null;
    const nom = String(p.nombre||'');
    const uid = 'u_'+this._operData.indexOf(p);   // por posición: dos nombres que empiezan igual compartían el detalle
    const maxEmerg = this._operData.reduce((m,x)=>Math.max(m,Number(x.emergencias)||0),0);
    const maxHoras = this._operData.reduce((m,x)=>Math.max(m,Number(x.horasActividades)||0),0);
    const maxDomingos = this._operData.reduce((m,x)=>Math.max(m,Number(x.domingosPresente)||0),0);
    return '<div class="ops-unit" style="background:#fff;border-radius:12px;padding:14px;margin-bottom:10px;border-left:4px solid #d81f27;">'
      +'<div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:10px;">'
      +'<div><div style="font-weight:700;font-size:15px;">'+app._esc(nom||'(sin nombre)')+'</div>'
      +'<div style="font-size:12px;color:#666;">CC: '+app._esc(p.cedula||'-')+'</div>'
      +(p.enBase===false?'<div style="font-size:11px;background:#fff8e1;color:#8d6e00;border:1px solid #f9a825;border-radius:6px;padding:2px 6px;margin-top:3px;display:inline-block;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/></svg> No cruza con la base (revisar escritura)</div>':'')
      +'</div>'
      +'<div style="text-align:right;"><div style="font-weight:700;color:#d81f27;font-size:16px;">'+pts+' pts</div>'
      +(colorAlerta?'<div style="font-size:11px;background:'+colorAlerta+';color:#fff;padding:2px 6px;border-radius:4px;margin-top:2px;">'+app._esc(String(p.tipoAlerta||'').replace('_',' '))+'</div>':'')
      +'</div></div>'
      +'<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:8px;">'
      +'<div class="ops-unit-metric" style="background:#fff5f5;border-radius:8px;padding:8px;text-align:center;cursor:pointer;" data-tipo="emerg" data-uid="'+uid+'" data-nom="'+encodeURIComponent(nom)+'" data-ced="'+encodeURIComponent(String(p.cedula||''))+'" onclick="app._expandirDetalle(this.dataset.tipo,this.dataset.uid,decodeURIComponent(this.dataset.nom),decodeURIComponent(this.dataset.ced))">'
      +'<div style="font-size:18px;font-weight:700;color:#c0392b;">'+p.emergencias+'</div>'
      +'<div style="font-size:10px;color:#c0392b;text-decoration:underline;">Ver emerg.</div>'+this._grafBarra(Number(p.emergencias)||0,maxEmerg,'#c0392b')+'</div>'
      +'<div class="ops-unit-metric" style="background:#f0f8f4;border-radius:8px;padding:8px;text-align:center;cursor:pointer;" data-tipo="activ" data-uid="'+uid+'" data-nom="'+encodeURIComponent(nom)+'" data-ced="'+encodeURIComponent(String(p.cedula||''))+'" onclick="app._expandirDetalle(this.dataset.tipo,this.dataset.uid,decodeURIComponent(this.dataset.nom),decodeURIComponent(this.dataset.ced))">'
      +'<div style="font-size:18px;font-weight:700;color:#1e8449;">'+this._r1(p.horasActividades)+'h</div>'
      +'<div style="font-size:10px;color:#1e8449;text-decoration:underline;">Ver activ.</div>'+(p.horasPorRevisar>0?'<div class="ops-por-revisar">'+this._r1(p.horasPorRevisar)+'h por revisar</div>':'')+this._grafBarra(Number(p.horasActividades)||0,maxHoras,'#1e8449')+'</div>'
      +'<div class="ops-unit-metric" style="background:#fef9f0;border-radius:8px;padding:8px;text-align:center;cursor:pointer;" data-tipo="domin" data-uid="'+uid+'" data-nom="'+encodeURIComponent(nom)+'" data-ced="'+encodeURIComponent(String(p.cedula||''))+'" onclick="app._expandirDetalle(this.dataset.tipo,this.dataset.uid,decodeURIComponent(this.dataset.nom),decodeURIComponent(this.dataset.ced))">'
      +'<div style="font-size:18px;font-weight:700;color:#e67e22;">'+p.domingosPresente+'</div>'
      +'<div style="font-size:10px;color:#e67e22;text-decoration:underline;">Ver dom.</div>'+this._grafBarra(Number(p.domingosPresente)||0,maxDomingos,'#e67e22')+'</div>'
      +'</div>'
      +'<div id="'+uid+'_det" style="display:none;margin-bottom:8px;"></div>'
      +'<button type="button" style="width:100%;border:1px solid #d81f27;border-radius:8px;background:#fff;color:#b51c25;padding:9px 12px;font-size:12px;font-weight:700;cursor:pointer;margin-bottom:8px;" data-nom="'+encodeURIComponent(nom)+'" data-ced="'+encodeURIComponent(String(p.cedula||''))+'" data-rango="'+encodeURIComponent(String(p.rango||''))+'" onclick="app._imprimirFichaPersona(decodeURIComponent(this.dataset.nom),decodeURIComponent(this.dataset.ced),decodeURIComponent(this.dataset.rango))">🖨️ Historial de horas</button>'
      +'<div class="ops-unit-asistencia">'+this._grafAnillo(pctDom,'#e67e22')
      +'<div class="ops-unit-asistencia-copy"><span>Asistencia domingos: <strong>'+pctDom+'%</strong></span>'
      +(p.horasSancion>0?'<span style="color:#c00;font-weight:700;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/></svg> '+p.horasSancion+'h sanción</span>':'<span style="color:#1e8449;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m5 12 4 4L19 6"/></svg> Sin sanciones</span>')
      +'</div></div></div>';
  },

  async _expandirDetalle(tipo, uid, nombre, cedula) {
    const cont = document.getElementById(uid+'_det');
    if (!cont) return;
    if (cont.style.display!=='none' && cont.dataset.tipo===tipo) { cont.style.display='none'; return; }
    cont.style.display='block'; cont.dataset.tipo=tipo;
    cont.innerHTML = app._cargador('Cargando…');
    const accion = tipo==='emerg'?'obtenerEmergenciasPersona':tipo==='activ'?'obtenerActividadesPersona':'obtenerDomingosPersona';
    try {
      const resp=await fetch(URL_BACKEND,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},
        body:JSON.stringify({accion,nombre,cedula:cedula||'',mes:this._operMes,anio:this._operAnio})});
      const data=await resp.json();
      if(!data.ok){cont.innerHTML='<div style="font-size:12px;color:#c00;padding:4px;">Error: '+app._esc(data.error)+'</div>';return;}
      const borderColor = tipo==='emerg'?'#c0392b':tipo==='activ'?'#1e8449':'#e67e22';
      let html='<div style="background:#fafafa;border-radius:8px;padding:8px;border-top:2px solid '+borderColor+'">';
      if(tipo==='emerg'){
        const lista=data.emergencias||[];
        if(!lista.length){html+='<div class="empty-state" style="font-size:12px;color:#999;text-align:center;padding:4px;"><svg class="empty-art" viewBox="0 0 128 96" aria-hidden="true" focusable="false"><use href="#empty-report" xlink:href="#empty-report" xmlns:xlink="http://www.w3.org/1999/xlink"></use></svg>Sin emergencias en este período</div>';}
        else lista.forEach(e=>{html+='<div style="padding:5px 0;border-bottom:1px solid #f0f0f0;font-size:12px;"><strong style="color:#c0392b;">'+app._esc(e.consecutivo)+'</strong><span style="float:right;font-size:11px;color:#666;">'+app._esc(e.fecha)+'</span><div style="color:#555;">'+app._esc(e.tipo)+'</div></div>';});
      }else if(tipo==='activ'){
        const lista=data.actividades||[];
        if(!lista.length){html+='<div class="empty-state" style="font-size:12px;color:#999;text-align:center;padding:4px;"><svg class="empty-art" viewBox="0 0 128 96" aria-hidden="true" focusable="false"><use href="#empty-activity" xlink:href="#empty-activity" xmlns:xlink="http://www.w3.org/1999/xlink"></use></svg>Sin actividades en este período</div>';}
        else lista.forEach(a=>{html+='<div style="padding:5px 0;border-bottom:1px solid #f0f0f0;font-size:12px;"><strong style="color:#1e8449;">'+app._esc(a.tipo||'Actividad')+'</strong><span style="float:right;font-weight:700;color:#1e8449;">'+app._esc(a.horas)+'h</span><div style="color:#555;">'+app._esc(String(a.descripcion||'').substring(0,50))+'</div><div style="font-size:11px;color:#999;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M7 14h3M14 14h3M7 18h3"/></svg> '+app._esc(a.fecha)+'</div></div>';});
      }else{
        const lista=data.domingos||[];
        if(!lista.length){html+='<div class="empty-state" style="font-size:12px;color:#999;text-align:center;padding:4px;"><svg class="empty-art" viewBox="0 0 128 96" aria-hidden="true" focusable="false"><use href="#empty-activity" xlink:href="#empty-activity" xmlns:xlink="http://www.w3.org/1999/xlink"></use></svg>Sin domingos en este período</div>';}
        else lista.forEach(d=>{html+='<div style="padding:5px 0;border-bottom:1px solid #f0f0f0;font-size:12px;"><strong style="color:#e67e22;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M7 14h3M14 14h3M7 18h3"/></svg> '+app._esc(d.fecha)+'</strong>'+(d.tipo?'<span style="float:right;font-size:11px;color:#666;">'+app._esc(d.tipo)+'</span>':'')+(d.tema?'<div style="color:#555;">'+app._esc(d.tema)+'</div>':'')+(d.lugar?'<div style="font-size:11px;color:#999;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/></svg> '+app._esc(d.lugar)+'</div>':'')+'</div>';});
      }
      html+='</div>'; cont.innerHTML=html;
    }catch(e){cont.innerHTML='<div style="font-size:12px;color:#c00;padding:4px;">Error de red</div>';}
  },


  // v5.63 (anti-fallas APK): window.prompt() NO funciona en el APK Android.
  // Modal propio para pedir la contraseña admin. Devuelve Promise<string|null>.
  _pedirPwdAdmin(mensaje) {
    return new Promise((resolve) => {
      const modal = document.createElement('div');
      modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.55);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;';
      modal.className = 'cbvi-modal-js';   // v6.11: sin esto ninguna regla CSS lo alcanza
      modal.innerHTML = '<div id="_pwdAdmCaja" style="background:#fff;border-radius:16px;padding:24px;max-width:320px;width:100%;box-shadow:0 8px 32px rgba(0,0,0,0.3);">'
        + '<div style="font-size:15px;font-weight:700;color:#333;margin-bottom:12px;text-align:center;">'+(mensaje||'<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg> Contraseña de administrador')+'</div>'
        + '<input id="_pwdAdmInput" type="password" autocomplete="current-password" style="width:100%;box-sizing:border-box;padding:12px;border:1px solid #ddd;border-radius:8px;font-size:16px;margin-bottom:8px;" placeholder="Contraseña">'
        // v6.09: acá se escribe el motivo exacto del rechazo. Nace oculto y su
        // texto se pone con textContent, nunca con innerHTML (I5).
        + '<div id="_pwdAdmErr" style="display:none;color:#c0392b;font-size:13px;font-weight:600;text-align:center;margin-bottom:10px;"></div>'
        + '<div style="display:flex;gap:10px;">'
        + '<button id="_pwdAdmCancel" style="flex:1;padding:12px;background:#f5f5f5;color:#333;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:14px;">Cancelar</button>'
        + '<button id="_pwdAdmOk" style="flex:1;padding:12px;background:var(--rojo);color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:14px;">Entrar</button>'
        + '</div></div>';
      document.body.appendChild(modal);
      const inp = modal.querySelector('#_pwdAdmInput');
      setTimeout(() => { try { inp.focus(); } catch(e){} }, 50);
      const fin = (val) => { try { app._cerrarModalJS(modal); } catch(e){} resolve(val); };
      modal.querySelector('#_pwdAdmCancel').onclick = () => fin(null);

      /* ═══ v6.09: LA CONTRASEÑA SE COMPRUEBA ACÁ, NO DESPUÉS ═══
         Lo reportó Jeferson: ponía una contraseña equivocada, no salía ningún
         aviso, la app seguía de largo hasta el PIN y recién al final tiraba un
         "No autorizado" seco. La causa: nadie validaba la contraseña en el
         momento; se guardaba y el error aparecía mucho más tarde, en la acción
         real y sin decir cuál de las tres cosas falló (contraseña, identidad o
         pase). Ahora se pregunta al servidor antes de dejar pasar, y si está
         mal el modal SE QUEDA ABIERTO para reintentar sin perder el camino. */
      const caja  = modal.querySelector('#_pwdAdmCaja');
      const err   = modal.querySelector('#_pwdAdmErr');
      const btnOk = modal.querySelector('#_pwdAdmOk');
      let ocupado = false;
      const mostrarError = (txt) => {
        err.textContent = txt;                 // textContent, no innerHTML (I5)
        err.style.display = 'block';
        inp.style.borderColor = '#c0392b';
        caja.classList.remove('cbvi-sacudir');
        void caja.offsetWidth;                 // reflow: sin esto, dos errores
        caja.classList.add('cbvi-sacudir');    // seguidos no re-disparan la animación
        try { inp.focus(); inp.select(); } catch(e) {}
      };
      const intentar = async () => {
        if (ocupado) return;                   // anti doble toque dentro del modal
        const val = inp.value || '';
        if (!val.trim()) { mostrarError('Escribe la contraseña.'); return; }
        ocupado = true;
        const htmlPrev = btnOk.innerHTML;
        btnOk.disabled = true; btnOk.style.opacity = '0.65';
        btnOk.innerHTML = '<span class="ld-sincro"></span> Verificando...';
        err.style.display = 'none';
        try {
          const r = await fetch(URL_BACKEND, { method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({ accion: 'verificarPwdAdmin',
              adminEmail: (this.usuario && this.usuario.email) || '', adminPassword: val }) });
          const d = await r.json();
          if (d && d.ok) { fin(val); return; }
          /* ANTI-BLOQUEO, mismo criterio que _pinSoportado (v6.03): si el backend
             desplegado es anterior a esta versión no conoce `verificarPwdAdmin`,
             y si acá se rechazara, NADIE podría entrar al Panel nunca. En ese
             caso se deja pasar y que valide la acción real, como hasta v6.08. */
          if (/no reconocid/i.test(String((d && d.error) || ''))) { fin(val); return; }
          mostrarError(String((d && d.error) || 'Contraseña incorrecta.'));
        } catch (e) {
          // Sin señal no se puede comprobar — y tampoco serviría de nada seguir,
          // porque la acción de admin también viaja al servidor.
          mostrarError('Sin conexión: no se pudo comprobar la contraseña.');
        } finally {
          ocupado = false;
          btnOk.disabled = false; btnOk.style.opacity = '';
          btnOk.innerHTML = htmlPrev;
        }
      };
      btnOk.onclick = intentar;
      inp.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') intentar(); });
      inp.addEventListener('input', () => { inp.style.borderColor = '#ddd'; err.style.display = 'none'; });
    });
  },

  /* v6.04: modal para pedir UN dato de texto. Lo reportó Jeferson: hasta v6.03 se
     reusaba _pedirPwdAdmin para pedir nombres, cédulas y correos, así que al
     agregar un operador salía un campo de CONTRASEÑA (con puntitos, sin poder leer
     lo escrito) y un botón que decía "Entrar". Un modal de contraseña no sirve
     para pedir un nombre; ahora cada cosa usa el suyo.
     opts: { tipo, placeholder, boton, maxlength, inputmode, centrado, valor } */
  _pedirTexto(titulo, opts) {
    const o = opts || {};
    return new Promise((resolve) => {
      const modal = document.createElement('div');
      modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.55);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;';
      modal.className = 'cbvi-modal-js';   // v6.11: sin esto ninguna regla CSS lo alcanza
      const attrs = (o.maxlength ? ' maxlength="' + o.maxlength + '"' : '')
                  + (o.inputmode ? ' inputmode="' + o.inputmode + '"' : '');
      // El título va como HTML a propósito (los llamadores le pasan un <div> con
      // la explicación), pero SIEMPRE es un literal del código, nunca texto de
      // usuario. El valor y el placeholder sí pasan por _esc (I5).
      modal.innerHTML = '<div style="background:#fff;border-radius:16px;padding:24px;max-width:340px;width:100%;box-shadow:0 8px 32px rgba(0,0,0,0.3);">'
        + '<div style="font-size:15px;font-weight:700;color:#333;margin-bottom:12px;text-align:center;">' + (titulo || '') + '</div>'
        + '<input id="_txtInput" type="' + (o.tipo || 'text') + '" autocomplete="off"' + attrs
        +   ' value="' + app._esc(o.valor || '') + '"'
        +   ' style="width:100%;box-sizing:border-box;padding:12px;border:1px solid #ddd;border-radius:8px;font-size:16px;margin-bottom:14px;'
        +   (o.centrado ? 'text-align:center;letter-spacing:6px;font-size:22px;' : '') + '"'
        +   ' placeholder="' + app._esc(o.placeholder || '') + '">'
        + '<div style="display:flex;gap:10px;">'
        + '<button id="_txtCancel" style="flex:1;padding:12px;background:#f5f5f5;color:#333;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:14px;">Cancelar</button>'
        + '<button id="_txtOk" style="flex:1;padding:12px;background:#1e8449;color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:14px;">' + app._esc(o.boton || 'Guardar') + '</button>'
        + '</div></div>';
      document.body.appendChild(modal);
      const inp = modal.querySelector('#_txtInput');
      setTimeout(() => { try { inp.focus(); } catch(e){} }, 50);
      const fin = (v) => { try { app._cerrarModalJS(modal); } catch(e){} resolve(v); };
      modal.querySelector('#_txtCancel').onclick = () => fin(null);
      modal.querySelector('#_txtOk').onclick = () => fin(inp.value || '');
      inp.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') fin(inp.value || ''); });
    });
  },

  // v5.63: obtiene la contraseña admin de la sesión o la pide con modal (APK-safe)
  async _obtenerPwdAdmin(mensaje, contexto) {
    /* v6.03: LA FIRMA ES OBLIGATORIA. Sin PIN no se ejerce como admin.
       Se controla desde acá porque es el único portón por el que pasan TODAS las
       acciones de administrador. Devolver null bloquea el flujo entero sin tener
       que tocar las ~15 pantallas que llaman a esta función: todas ya hacen
       `if (!pwd) return;`.
       Reportar emergencias NO pasa por acá, así que eso sigue funcionando sin PIN.
       v6.32: `contexto` es opcional — solo lo pasa abrirPanelAdmin() (ver
       _pedirOperador) para que el modal de firma pregunte "qué administrador
       entra" en vez de "quién está de guardia": entrar al Panel es cosa de
       administrador, no de guardia — ese lenguaje sí aplica en sanciones,
       asistencia, etc. (los ~14 llamadores restantes, sin cambios). */
    if (this._adminPwdSession) return (await this._exigirFirma(contexto)) ? this._adminPwdSession : null;
    try { const s = sessionStorage.getItem('cbvi_admin_pwd'); if (s) { this._adminPwdSession = s; return (await this._exigirFirma(contexto)) ? s : null; } } catch(e) {}
    // v6.09: _pedirPwdAdmin ya NO devuelve lo que se tecleó sin más: solo
    // devuelve una contraseña que el servidor confirmó. Por eso guardarla acá
    // pasó a ser seguro; antes se guardaba una contraseña sin comprobar y
    // quedaba pegada en el teléfono (ver _olvidarPwdAdmin).
    const pwd = await this._pedirPwdAdmin(mensaje);
    if (!pwd || !pwd.trim()) return null;
    this._adminPwdSession = pwd.trim();
    try { sessionStorage.setItem('cbvi_admin_pwd', this._adminPwdSession); } catch(e) {}
    return (await this._exigirFirma(contexto)) ? this._adminPwdSession : null;
  },

  /* v6.09: OLVIDAR LA CONTRASEÑA — las DOS copias.
     El bug que dejaba trancada la app: la contraseña vive en dos lados (memoria
     y sessionStorage) y al fallar solo se limpiaba la de memoria
     (`this._adminPwdSession = null`). En la siguiente vuelta se leía otra vez
     desde sessionStorage y NUNCA se volvía a preguntar: bucle infinito de
     "No autorizado" del que solo se salía cerrando la app.
     En todo app.js el único removeItem que existía era el de 'cbvi_oper'; el de
     la contraseña no estaba escrito en ninguna parte. */
  _olvidarPwdAdmin() {
    this._adminPwdSession = null;
    try { sessionStorage.removeItem('cbvi_admin_pwd'); } catch(e) {}
  },

  // Devuelve true solo si hay una firma verificada en esta sesión.
  async _exigirFirma(contexto) {
    const oper = await this._obtenerOperador(contexto);
    if (oper) {
      // Avisar una vez si se pasó sin firmar por backend antiguo, para que no
      // parezca que la firma está funcionando cuando en realidad no se aplicó.
      if (this._pinSoportado === false && !this._avisoPinBackend) {
        this._avisoPinBackend = true;
        this.toast('El servidor todavía no tiene la versión con PIN: se entró sin firmar. Actualiza el backend.', 'info');
      }
      return true;
    }
    this.toast('Sin PIN no puedes hacer acciones de administrador. Pídele tu PIN al administrador principal.', 'error');
    return false;
  },

  /* ═══════ v6.01: FIRMA DE QUIÉN ESTÁ OPERANDO ═══════
     El celular de la guardia tiene la sesión de admin y la guardia ROTA. La
     contraseña también es una sola para todos. O sea que ni el correo ni la
     contraseña dicen quién hizo qué. Esto pide el nombre UNA VEZ por sesión y el
     interceptor de fetch lo manda en cada llamada; el backend lo escribe en el
     log de auditoría.

     ES UNA FIRMA, NO UNA AUTENTICACIÓN: se puede poner otro nombre. Sirve para
     (a) dejar constancia explícita, (b) el freno de tener que escribir un nombre
     propio antes de tocar sanciones, y (c) cruzar contra el registro de guardia
     del domingo, que la app ya guarda. NO bloquea: si se cancela, la acción sigue
     y el log queda marcado como "operador NO declarado", que en sí es una señal. */
  /* ═══════ v6.09: LA FIRMA CADUCA ═══════
     Lo planteó Jeferson con el caso exacto: *"yo puedo estar de comandante de
     guardia, tengo el celular, inicié sesión con usuario y PIN, lo dejé en la
     mesa, y otra persona entró e hizo cambios a mi nombre."* Con la firma
     pegada, el log culpa al que firmó, no al que operó — o sea que la auditoría
     miente, que es peor que no tenerla.

     DOS CANDADOS:
     1. **Al cerrar la app.** La firma pasó a vivir SOLO EN MEMORIA. Antes se
        guardaba `{nombre, cédula, PIN}` en sessionStorage EN TEXTO PLANO y
        sobrevivía a recargas. El criterio correcto ya estaba escrito unas líneas
        más abajo para la llave de comandancia ("si se guardara, quedaría viva en
        el celular de la guardia después de una recarga") — solo que nunca se le
        había aplicado al PIN, que es justamente lo que identifica a la persona.
        De paso, el PIN deja de estar escrito en el teléfono.
     2. **30 minutos sin usarla.** Se refresca sola con cada llamada al servidor
        (ver el interceptor), así que a nadie trabajando se le vence en la mano;
        vence cuando el celular quedó solo, que es el caso que preocupa.

     Límite honesto: el reloj lo pone el teléfono y se puede cambiar a mano. Esto
     es un control de orden interno —que el log diga la verdad—, no una barrera
     contra alguien decidido. Ese ya es otro problema y no se resuelve acá. */
  _FIRMA_MS: 30 * 60 * 1000,

  _firmaVencida() {
    if (!this._operadorSesion) return false;
    if (!this._firmaTs) return false;
    return (Date.now() - this._firmaTs) > this._FIRMA_MS;
  },

  _tocarFirma() { if (this._operadorSesion) this._firmaTs = Date.now(); },

  _borrarFirma() {
    this._operadorSesion = null; this._operadorCedula = null;
    this._operadorPin = null; this._operadorLlave = null; this._firmaTs = 0;
    try { sessionStorage.removeItem('cbvi_oper'); } catch(e) {}
  },

  async _obtenerOperador(contexto) {
    if (this._firmaVencida()) {
      this._borrarFirma();
      this.toast('🔒 Pasaron 30 minutos sin actividad: vuelve a firmar con tu PIN.', 'info');
    }
    if (this._operadorSesion) { this._tocarFirma(); return this._operadorSesion; }
    /* v6.09: ya NO se lee de sessionStorage. Se limpia lo que hubiera quedado
       de una versión anterior, para que un PIN viejo guardado en texto plano no
       siga dando firma después de actualizar. */
    try { sessionStorage.removeItem('cbvi_oper'); } catch(e) {}
    /* v6.03 ANTI-BLOQUEO — comprobar que el backend sepa de PINes ANTES de exigirlos.
       Si el backend desplegado es anterior a v5.96 no conoce la acción
       `verificarOperador`, así que nadie podría firmar nunca... y como la firma es
       obligatoria, NADIE podría entrar al Panel — ni para asignar el primer PIN.
       Ese candado sin llave es peor que la falta de firma, así que en ese caso se
       deja pasar sin firmar y se avisa. Se comprueba una sola vez por sesión.
       Sin red NO se degrada: ahí el problema es la red, y el modal ya lo dice. */
    if (this._pinSoportado === undefined) {
      try {
        const r0 = await fetch(URL_BACKEND, { method:'POST',
          headers:{'Content-Type':'text/plain;charset=utf-8'},
          body: JSON.stringify({ accion:'verificarOperador' }) });
        const d0 = await r0.json();
        this._pinSoportado = !/no reconocid/i.test(String((d0 && d0.error) || ''));
      } catch (e) { this._pinSoportado = true; }
    }
    if (this._pinSoportado === false) {
      this._operadorSesion = '(sin verificar — backend sin PIN)';
      return this._operadorSesion;
    }
    const r = await this._pedirOperador(contexto);
    if (!r) return null;   // v6.03: ahora SÍ bloquea (ver _exigirFirma)
    this._operadorSesion = r.nombre; this._operadorCedula = r.cedula; this._operadorPin = r.pin;
    /* v6.03: la llave de comandancia vive SOLO en memoria, nunca en sessionStorage.
       Es la contraseña del administrador principal: si se guardara, quedaría viva
       en el celular de la guardia después de una recarga. Con esto, quien la usó
       tiene que volver a ponerla si la app se reinicia. */
    this._operadorLlave = r.llave || '';
    /* v6.09: la firma tampoco se guarda ya. Antes acá iba
       `sessionStorage.setItem('cbvi_oper', JSON.stringify(r))`, que dejaba el
       PIN escrito en texto plano en el teléfono de la guardia y hacía que la
       firma sobreviviera a cerrar la app. Ahora sigue exactamente el mismo
       criterio que la llave de comandancia de la línea de arriba: memoria y
       nada más. */
    this._firmaTs = Date.now();
    return r.nombre;
  },

  /* v6.02: el relevo de guardia firma de nuevo sin tener que cerrar la app.
     Si no existiera esto, el turno entrante quedaría operando bajo la firma del
     turno saliente — justo lo que el PIN vino a evitar. */
  async cambiarOperador() {
    this._borrarFirma();   // v6.09: una sola función limpia las 5 cosas
    // v6.32: vive solo dentro del Panel Admin (relevo de QUIÉN ADMINISTRA
    // este dispositivo, no de guardia) — mismo contexto que abrirPanelAdmin().
    const nom = await this._obtenerOperador('panelAdmin');
    if (nom) this.toast('🪪 Ahora opera: ' + nom, 'exito');
    const et = document.getElementById('operActualTxt');
    if (et) et.textContent = nom || 'sin firmar';
  },

  // Autocompletado del modal de firma. Guarda la cédula en el dataset del input:
  // el PIN se valida contra la CÉDULA, no contra el nombre escrito.
  _buscarOperadorSug(q) {
    const sug = document.getElementById('_operSug');
    if (!sug) return;
    if (!q || q.trim().length < 1) { sug.style.display = 'none'; return; }
    clearTimeout(this._t_operSug);
    this._t_operSug = setTimeout(async () => {
      try {
        const resp = await fetch(URL_BACKEND, { method:'POST',
          headers:{'Content-Type':'text/plain;charset=utf-8'},
          // v6.06: `incluirAdministrativos` trae también a la Secretaría y demás
          // operadores administrativos, que viven en otra hoja y no salían acá.
          // Solo lo pide ESTE modal: en el autocompletado de reportes y
          // actividades no deben aparecer (no son unidades bomberiles).
          body: JSON.stringify({ accion:'buscarPersonalCBVI', q: q.trim(), incluirAdministrativos: true }) });
        const data = await resp.json();
        if (!data.ok || !data.resultados.length) {
          // v6.06: antes se ocultaba la lista y quedaba una pantalla muda: la
          // persona escribía su nombre, no pasaba nada, y no había forma de saber
          // si estaba mal escrito, si no tenía PIN o si la app estaba rota.
          sug.innerHTML = '<div style="padding:10px 12px;font-size:12px;color:#92400e;line-height:1.45;">'
            + 'No encuentro ese nombre. Escríbelo como está registrado, o pídele al '
            + 'administrador principal que te dé de alta y te asigne un PIN.</div>';
          sug.style.display = 'block';
          return;
        }
        sug.innerHTML = data.resultados.map(per =>
          '<div data-n="'+app._esc(per.nombre||'')+'" data-c="'+app._esc(per.cedula||'')+'" '
          + 'onclick="var i=document.getElementById(\'_operInput\');i.value=this.dataset.n;i.dataset.ced=this.dataset.c;'
          + 'document.getElementById(\'_operSug\').style.display=\'none\';document.getElementById(\'_operPin\').focus();" '
          + 'style="padding:10px 12px;cursor:pointer;border-bottom:1px solid #f0f0f0;font-size:14px;">'+app._esc(per.nombre||'')
          + '<span style="color:#999;font-size:11px;margin-left:6px;">CC:'+app._esc(per.cedula||'-')+'</span></div>'
        ).join('');
        sug.style.display = 'block';
      } catch(e) { sug.style.display = 'none'; }
    }, 350);
  },

  _pedirOperador(contexto) {
    if (!this._firmando) this._firmando = this._ventanaOperador(contexto).finally(() => { this._firmando = null; });
    return this._firmando;
  },

  _ventanaOperador(contexto) {
    return new Promise((resolve) => {
      // v6.32: entrar al Panel de Administrador es cosa de administrador, no
      // de guardia — "¿quién está de guardia?" confundía porque los guardias
      // (unidades sin permisos admin) nunca llegan a este modal desde acá. En
      // sanciones, asistencia y demás SÍ es la guardia quien firma, así que
      // ese texto (el de siempre) se queda para todo lo que no pase `contexto`.
      const esPanel = contexto === 'panelAdmin';
      const titulo = esPanel ? '🪪 ¿Qué administrador entra?' : '🪪 ¿Quién está de guardia?';
      const cuerpo = esPanel
        ? 'Este celular puede compartirse entre varios administradores. Tu nombre queda registrado junto a lo que hagas en el Panel. Por eso hace falta <b>tu PIN</b> — así nadie firma en tu nombre.'
        : 'Este celular lo usa la guardia y el turno cambia. Tu nombre queda registrado junto a lo que hagas: sanciones, asistencias y ediciones. Por eso hace falta <b>tu PIN</b> — así nadie puede firmar en tu nombre.';
      const modal = document.createElement('div');
      modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.55);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;';
      modal.className = 'cbvi-modal-js';   // v6.11: sin esto ninguna regla CSS lo alcanza
      modal.innerHTML = '<div style="background:#fff;border-radius:16px;padding:22px;max-width:340px;width:100%;box-shadow:0 8px 32px rgba(0,0,0,0.3);">'
        + '<div style="font-size:15px;font-weight:700;color:#333;margin-bottom:6px;text-align:center;">' + titulo + '</div>'
        + '<div style="font-size:11px;color:#666;margin-bottom:12px;text-align:center;line-height:1.45;">' + cuerpo + '</div>'
        + '<div style="position:relative;">'
        + '<input id="_operInput" type="text" autocomplete="off" oninput="app._buscarOperadorSug(this.value)" style="width:100%;box-sizing:border-box;padding:12px;border:1px solid #ddd;border-radius:8px;font-size:16px;" placeholder="Escribe tu nombre y tócalo">'
        + '<div id="_operSug" style="display:none;position:absolute;top:100%;left:0;right:0;background:#fff;border:1px solid #ddd;border-radius:8px;z-index:100;box-shadow:0 4px 8px rgba(0,0,0,.15);max-height:150px;overflow-y:auto;"></div>'
        + '</div>'
        + '<input id="_operPin" type="password" inputmode="numeric" maxlength="4" autocomplete="off" style="width:100%;box-sizing:border-box;padding:12px;border:1px solid #ddd;border-radius:8px;font-size:20px;margin-top:10px;text-align:center;letter-spacing:8px;" placeholder="PIN">'
        + '<div id="_operErr" style="display:none;color:#c00;font-size:12px;margin-top:8px;text-align:center;font-weight:600;"></div>'
        + '<div style="display:flex;gap:10px;margin-top:14px;">'
        + '<button id="_operSkip" style="flex:1;padding:12px;background:#f5f5f5;color:#333;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:13px;">Cancelar</button>'
        + '<button id="_operOk" style="flex:1;padding:12px;background:#1e8449;color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:14px;">Firmar</button>'
        + '</div>'
        + '<div style="font-size:10px;color:#999;margin-top:12px;text-align:center;line-height:1.5;">Sin PIN no puedes hacer acciones de administrador.<br>¿No tienes PIN o lo olvidaste? Pídeselo al administrador principal.</div>'
        + '<div style="text-align:center;margin-top:10px;"><span id="_operLlave" style="font-size:11px;color:#92400e;text-decoration:underline;cursor:pointer;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><circle cx="12" cy="9" r="6"/><path d="m8 14-2 8 6-3 6 3-2-8"/></svg> Usar llave de comandancia</span></div>'
        + '</div>';
      document.body.appendChild(modal);
      const inp = modal.querySelector('#_operInput');
      const pin = modal.querySelector('#_operPin');
      const err = modal.querySelector('#_operErr');
      const btn = modal.querySelector('#_operOk');
      setTimeout(() => { try { inp.focus(); } catch(e){} }, 50);
      const fin = (val) => { try { app._cerrarModalJS(modal); } catch(e){} resolve(val); };
      /* v6.35: el error ahora SACUDE la caja (como el modal de contraseña) además de
         mostrar el texto — antes un PIN malo no daba ninguna señal de movimiento. */
      const mostrarErr = (t) => {
        err.textContent = t; err.style.display = 'block';
        const caja = modal.querySelector('div');
        if (caja) { caja.classList.remove('cbvi-sacudir'); void caja.offsetWidth; caja.classList.add('cbvi-sacudir'); }
      };
      const intentar = async () => {
        const ced = inp.dataset.ced || '';
        const p = (pin.value || '').trim();
        if (!ced) { mostrarErr('Toca tu nombre en la lista que aparece al escribir.'); return; }
        if (!/^\d{4}$/.test(p)) { mostrarErr('El PIN son 4 dígitos.'); return; }
        // v6.35: spinner girando en "Verificando..." (igual que _pedirPwdAdmin).
        btn.disabled = true; btn.style.opacity = '0.65'; btn.innerHTML = '<span class="ld-sincro"></span> Verificando...';
        try {
          // Se valida ANTES de aceptar la firma, para avisar en el momento y no
          // dejar que la guardia opere creyendo que quedó firmada cuando no.
          const resp = await fetch(URL_BACKEND, { method:'POST',
            headers:{'Content-Type':'text/plain;charset=utf-8'},
            body: JSON.stringify({ accion:'verificarOperador', cedula: ced, pin: p }) });
          const d = await resp.json();
          if (!d.ok) { mostrarErr(d.error || 'PIN incorrecto.'); btn.disabled = false; btn.style.opacity=''; btn.textContent='Firmar'; return; }
          fin({ nombre: d.nombre, cedula: ced, pin: p });
        } catch (e) {
          mostrarErr('Sin conexión para verificar el PIN. Intenta de nuevo.');
          btn.disabled = false; btn.style.opacity=''; btn.textContent='Firmar';
        }
      };
      modal.querySelector('#_operSkip').onclick = () => fin(null);
      btn.onclick = intentar;
      pin.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') intentar(); });
      /* v6.03 LLAVE DE COMANDANCIA — salida de emergencia para cuando una unidad
         de guardia todavía no tiene PIN y el administrador principal no está.
         Solo él tiene esta contraseña. Queda registrada como EXCEPCIÓN en el log,
         así que si se empieza a usar seguido se ve. */
      modal.querySelector('#_operLlave').onclick = async () => {
        const llave = await this._pedirTexto('🎖️ Llave de comandancia<div style="font-size:11px;font-weight:400;color:#666;margin-top:6px;">Solo para cuando no tienes PIN asignado y el administrador principal no está disponible. Queda registrado como excepción.</div>',
          { tipo:'password', placeholder:'Llave de comandancia', boton:'Desbloquear' });
        if (!llave || !llave.trim()) return;
        mostrarErr('');
        err.style.display = 'none';
        try {
          const resp = await fetch(URL_BACKEND, { method:'POST',
            headers:{'Content-Type':'text/plain;charset=utf-8'},
            body: JSON.stringify({ accion:'verificarOperador', llaveComandancia: llave.trim() }) });
          const d = await resp.json();
          if (!d.ok) { mostrarErr(d.error || 'Llave incorrecta.'); return; }
          fin({ nombre: d.nombre, cedula: '', pin: '', llave: llave.trim() });
        } catch (e) { mostrarErr('Sin conexión para verificar la llave.'); }
      };
    });
  },

  _confirmarAccion(mensaje, onConfirmar) {
    const modal = document.createElement('div');
    modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.55);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;';
    modal.className = 'cbvi-modal-js';   // v6.11: sin esto ninguna regla CSS lo alcanza
    modal.innerHTML = '<div style="background:#fff;border-radius:16px;padding:24px;max-width:320px;width:100%;box-shadow:0 8px 32px rgba(0,0,0,0.3);">'
      + '<div style="font-size:15px;font-weight:700;color:#333;margin-bottom:16px;text-align:center;">'+mensaje+'</div>'
      + '<div style="display:flex;gap:10px;">'
      + '<button id="_modCancel" style="flex:1;padding:12px;background:#f5f5f5;color:#333;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:14px;">Cancelar</button>'
      + '<button id="_modConfirm" style="flex:1;padding:12px;background:#c0392b;color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:14px;">Eliminar</button>'
      + '</div></div>';
    document.body.appendChild(modal);
    document.getElementById('_modCancel').onclick = () => app._cerrarModalJS(modal);
    document.getElementById('_modConfirm').onclick = () => { app._cerrarModalJS(modal); onConfirmar(); };
  },

  async eliminarActividad(id) {
    const a = (this._listaActividades || []).find(x => String(x.id) === String(id)) || {}, n = Number(a.numUnidades) || 0;
    this._confirmarAccion('¿Eliminar ' + app._esc([a.tipo || 'esta actividad', this._fechaCorta(a.fecha)].filter(Boolean).join(', ')) + '?' + (n ? ' Se borran las horas de ' + n + (n === 1 ? ' persona.' : ' personas.') : ''), async () => {
      if (!this._eliminandoIds) this._eliminandoIds = new Set();
      if (this._eliminandoIds.has(id)) return; // v5.64 (BUG 2): anti doble-click
      this._eliminandoIds.add(id);
      try {
        const _pwd = await this._obtenerPwdAdmin('🔐 Contraseña de administrador');
        if (!_pwd) return;
        this.toast('Eliminando...','info');
        const r=await fetch(URL_BACKEND,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},
          body:JSON.stringify({accion:'eliminarActividad',id,adminEmail:this.usuario.email,adminPassword:this._adminPwdSession})});
        const d=await r.json();
        if(!d.ok)throw new Error(d.error);
        this.toast('\u2705 Actividad eliminada','exito');
        setTimeout(()=>this.cargarListaActividades(),800);
      }catch(e){this.toast('Error: '+e.message,'error');}
      finally { this._eliminandoIds.delete(id); }
    });
  },

  async eliminarDomingo(fecha) {
    this._confirmarAccion('\u00BFEliminar la asistencia del ' + app._esc(this._fechaCorta(fecha)) + '?', async () => {
      if (!this._eliminandoFechas) this._eliminandoFechas = new Set();
      if (this._eliminandoFechas.has(fecha)) return; // v5.64 (BUG 2): anti doble-click
      this._eliminandoFechas.add(fecha);
      try {
        const _pwd = await this._obtenerPwdAdmin('🔐 Contraseña de administrador');
        if (!_pwd) return;
        /* v6.01: CANDADO DE COMANDANCIA. Borrar un domingo completo arrasa la
           asistencia de ~34 unidades y, al recalcular, altera las sanciones de
           todos. Es lo más destructivo de la app y casi nunca es lo que hace
           falta: para corregir un domingo se EDITA, y eso sigue libre.
           La contraseña de comandancia NO se guarda en la sesión a propósito: se
           pide cada vez. Si se cacheara, quedaría viva en el celular de la
           guardia y el candado no serviría para nada. */
        const _pwdCom = await this._pedirTexto('🎖️ Contraseña de COMANDANCIA<div style="font-size:11px;font-weight:400;color:#666;margin-top:6px;">Borrar un domingo completo borra la asistencia de todas las unidades de ese día y recalcula las sanciones. Para corregirlo sin borrarlo, use Corregir.</div>',
          { tipo:'password', placeholder:'Contraseña de comandancia', boton:'Borrar domingo' });
        if (!_pwdCom || !_pwdCom.trim()) { this.toast('Cancelado — borrar un domingo lo autoriza solo la comandancia','info'); return; }
        this.toast('Eliminando...','info');
        const r=await fetch(URL_BACKEND,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},
          body:JSON.stringify({accion:'eliminarDomingo',fecha,adminEmail:this.usuario.email,adminPassword:this._adminPwdSession,pwdComandancia:_pwdCom.trim()})});
        const d=await r.json();
        if(!d.ok)throw new Error(d.error);
        this.toast('\u2705 Domingo eliminado','exito');
        await this._asistQuitarBorrador(fecha);
        if (this._asistCargada === fecha) { this._asistDirty = false; this._asistFotos = {}; this._asistCargada = ''; if (this.pantallaActual === 'pantallaAsistencia') this.cargarListaAsistencia(true); }
        const ventana = document.getElementById('_domModal'); if (ventana) ventana.remove();
        if (this.pantallaActual === 'pantallaListaActividades') this.cargarListaActividades(); else this.cargarPantallaAsistencia();
      }catch(e){this.toast('Error: '+e.message,'error');}
      finally { this._eliminandoFechas.delete(fecha); }
    });
  },

  _imprimirReporteGeneral() {
    const d = this._operData;
    const mesNombre = this._operMes ? ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'][parseInt(this._operMes)-1] : 'Todo el año';
    const top = [...d].sort((a,b)=>(b.emergencias*2+b.horasActividades+b.domingosPresente)-(a.emergencias*2+a.horasActividades+a.domingosPresente));
    // opener nulo, NO 'noopener' — ver nota en _imprimirReporteEnVentanaNueva.
    const w = window.open('', '_blank', 'width=900,height=1200');
    if (!w) { this.toast('El navegador bloqueó la ventana. Permita pop-ups e intente de nuevo.', 'error'); return; }
    try { w.opener = null; } catch (e) {}
    w.document.write(this._docEnvolver({
      titulo: `Informe General Operatividad — ${mesNombre} ${this._operAnio}`,
      documento: 'Informe de operatividad institucional',
      rotulo: 'Período',
      numero: `${mesNombre} ${this._operAnio}`,
      cuerpo: `
      <div class="stats">
        <div class="stat"><div class="num">${d.length}</div><div class="lbl">Unidades con registros</div></div>
        <div class="stat"><div class="num">${this._operStats ? this._operStats.totalEmergenciasUnicas : d.reduce((s,p)=>s+p.emergencias,0)}</div><div class="lbl">Emergencias únicas</div></div>
        <div class="stat"><div class="num">${this._r1(this._operStats && this._operStats.totalHorasActividades !== undefined ? this._operStats.totalHorasActividades : d.reduce((s,p)=>s+p.horasActividades,0))}h</div><div class="lbl">Horas en actividades</div></div>
        <div class="stat"><div class="num">${this._operStats && this._operStats.totalDomingos !== undefined ? this._operStats.totalDomingos : '-'}</div><div class="lbl">Domingos realizados</div></div>
        <div class="stat"><div class="num">${this._operStats && this._operStats.asistenciasTotales !== undefined ? this._operStats.asistenciasTotales : d.reduce((s,p)=>s+p.domingosPresente,0)}</div><div class="lbl">Asistencias totales</div></div>
      </div>
      <h2 class="sec">Ranking general</h2>
      <table><tr><th>#</th><th>Nombre</th><th>Emergencias</th><th>Horas Act.</th><th>Domingos</th><th>Puntos</th><th>Sanciones</th></tr>
      ${top.map((p,i)=>{
        const pts=this._r1(p.emergencias*2+p.horasActividades+p.domingosPresente);
        return `<tr><td>${i+1}</td><td><strong>${app._esc(p.nombre)}</strong></td><td style="text-align:center;">${p.emergencias}</td><td style="text-align:center;">${this._r1(p.horasActividades)}h</td><td style="text-align:center;">${p.domingosPresente}</td><td style="text-align:center;font-weight:700;color:#d81f27;">${pts}</td><td style="text-align:center;">${p.horasSancion>0?`<span class="alerta">${p.horasSancion}h</span>`:'-'}</td></tr>`;
      }).join('')}
      </table>
`
    }));
    w.document.close();
    this._imprimirCuandoCarguenImagenes(w, 10000);
  },


  // v6.66: ficha imprimible individual desde Operatividad.
  async _imprimirFichaPersona(nombre, cedula, rango) {
    if (!this.esAdmin()) { this.toast('Solo el administrador puede imprimir esta ficha.', 'error'); return; }
    // La ventana se abre antes del primer await para conservar el gesto del usuario.
    const w = window.open('', '_blank', 'width=900,height=1200');
    if (!w) { this.toast('El navegador bloqueó la ventana. Permita pop-ups e intente de nuevo.', 'error'); return; }
    try { w.opener = null; } catch (e) {}
    w.document.write('<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Preparando ficha</title></head><body style="font-family:Arial,sans-serif;padding:32px">Generando historial de horas…</body></html>');
    w.document.close();
    const esc = v => app._esc(String(v == null ? '' : v));
    try {
      const acciones = ['obtenerActividadesPersona', 'obtenerEmergenciasPersona', 'obtenerDomingosPersona'];
      const [aData, eData, dData] = await Promise.all(acciones.map(async accion => {
        const resp = await fetch(URL_BACKEND, {method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'},
          body:JSON.stringify({accion, nombre, cedula:cedula||'', mes:this._operMes, anio:this._operAnio})});
        if (!resp.ok) throw new Error('No se pudo consultar el historial (' + resp.status + ').');
        const data = await resp.json();
        if (!data.ok) throw new Error(data.error || 'No se pudo consultar el historial.');
        return data;
      }));
      if (w.closed) return;
      const actividades = (aData.actividades || []).slice().sort((a,b) => String(a.fecha||'').localeCompare(String(b.fecha||'')));
      const voluntarias = actividades.filter(a => a.modalidad === 'Voluntaria');
      const pagas = actividades.filter(a => a.modalidad === 'Paga');
      const sumar = lista => this._r1(lista.reduce((n,a) => n + (Number(a.horas) || 0), 0));
      const emergencias = eData.emergencias || [];
      const domingos = dData.domingos || [];
      const meses = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
      const mes = this._operMes ? meses[Number(this._operMes)-1] || this._operMes : 'Todo el año';
      const periodo = mes + ' ' + (this._operAnio || '');
      const unidad = (this._operData || []).find(p => String(p.cedula||'') === String(cedula||'') && cedula)
        || (this._operData || []).find(p => String(p.nombre||'').toUpperCase() === String(nombre||'').toUpperCase());
      const presentes = Number(unidad && unidad.domingosPresente) || 0;
      const ausentes = Number(unidad && unidad.domingosAusente) || 0;
      const porcentaje = unidad && presentes + ausentes > 0 ? Math.round(presentes / (presentes + ausentes) * 100) + '%' : '—';
      const tabla = (lista, vacio) => lista.length
        ? '<table><thead><tr><th>Fecha</th><th>Tipo</th><th>Descripción</th><th>Horario</th><th>Horas</th></tr></thead><tbody>'
          + lista.map(a => '<tr><td>' + esc(a.fecha||'—') + '</td><td><strong>' + esc(a.tipo||'Actividad')
            + '</strong></td><td>' + esc(a.descripcion||'—') + '</td><td>' + esc(a.horaInicio||'—')
            + ' – ' + esc(a.horaFin||'—') + '</td><td class="num">' + esc(a.horas||0) + ' h</td></tr>').join('')
          + '</tbody></table>' : '<p class="vacio">' + vacio + '</p>';
      const listaEmerg = emergencias.length
        ? '<table><thead><tr><th>Fecha</th><th>Consecutivo</th><th>Tipo</th></tr></thead><tbody>'
          + emergencias.map(e => '<tr><td>' + esc(e.fecha||'—') + '</td><td>' + esc(e.consecutivo||'—')
            + '</td><td>' + esc(e.tipo||'Emergencia') + '</td></tr>').join('') + '</tbody></table>'
        : '<p class="vacio">Sin emergencias en este período.</p>';
      const listaDom = domingos.length
        ? '<table><thead><tr><th>Fecha</th><th>Tipo / tema</th><th>Lugar</th></tr></thead><tbody>'
          + domingos.map(d => '<tr><td>' + esc(d.fecha||'—') + '</td><td>' + esc(d.tipo||'Domingo')
            + '<br>' + esc(d.tema||'—') + '</td><td>' + esc(d.lugar||'—') + '</td></tr>').join('') + '</tbody></table>'
        : '<p class="vacio">Sin domingos registrados en este período.</p>';
      w.document.open();
      w.document.write(this._docEnvolver({
        titulo: 'Historial de horas — ' + (nombre || ''),
        documento: 'Historial individual de horas',
        rotulo: 'Período',
        numero: periodo,
        cuerpo: `
        <div class="persona">${esc(nombre||'Sin nombre')}</div>
        <div class="datos"><span>CC: <strong>${esc(cedula||'—')}</strong></span><span>Rango: <strong>${esc(rango||'—')}</strong></span></div>
        <div class="resumen"><div class="total"><span>Total horas voluntarias</span><strong>${esc(sumar(voluntarias))} h</strong></div>
        ${pagas.length ? `<div class="total paga"><span>Horas pagas (aparte)</span><strong>${esc(sumar(pagas))} h</strong></div>` : ''}
        <div class="total"><span>Emergencias</span><strong>${esc(emergencias.length)}</strong></div>
        <div class="total"><span>Domingos</span><strong>${esc(domingos.length)}</strong></div></div>
        <section><h2>Actividades voluntarias</h2>${tabla(voluntarias,'Sin actividades voluntarias en este período.')}</section>
        ${pagas.length ? `<section><h2>Actividades pagas</h2>${tabla(pagas,'')}</section>` : ''}
        <section><h2>Emergencias atendidas</h2><p class="nota">${esc(emergencias.length)} registro(s). No se suman como horas.</p>${listaEmerg}</section>
        <section><h2>Domingos</h2><p class="nota">${esc(domingos.length)} registro(s) · Asistencia: ${esc(porcentaje)}. No se suman como horas.</p>${listaDom}</section>
`
      }));
      w.document.close();
      this._imprimirCuandoCarguenImagenes(w, 10000);
    } catch (e) {
      if (!w.closed) {
        w.document.open();
        w.document.write('<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Error</title></head><body style="font-family:Arial,sans-serif;padding:32px"><h1>No se pudo generar la ficha</h1><p>' + esc(e.message||'Error de red') + '</p></body></html>');
        w.document.close();
      }
      this.toast('No se pudo generar la ficha: ' + (e.message||'Error de red'), 'error');
    }
  },

  _imprimirReportePorUnidad() {
    const d = [...this._operData].sort((a,b)=>String(a.nombre||'').localeCompare(String(b.nombre||'')));
    const mesNombre = this._operMes ? ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'][parseInt(this._operMes)-1] : 'Todo el año';
    // opener nulo, NO 'noopener' — ver nota en _imprimirReporteEnVentanaNueva.
    const w = window.open('', '_blank', 'width=900,height=1200');
    if (!w) { this.toast('El navegador bloqueó la ventana. Permita pop-ups e intente de nuevo.', 'error'); return; }
    try { w.opener = null; } catch (e) {}
    w.document.write(this._docEnvolver({
      titulo: `Informe por Unidad — ${mesNombre} ${this._operAnio}`,
      documento: 'Informe de operatividad por unidad',
      rotulo: 'Período',
      numero: `${mesNombre} ${this._operAnio}`,
      cuerpo: `
      ${d.map(p=>{
        const pts=this._r1(p.emergencias*2+p.horasActividades+p.domingosPresente);
        const pct=p.domingosPresente+p.domingosAusente>0?Math.round(p.domingosPresente/(p.domingosPresente+p.domingosAusente)*100):0;
        const colorAlerta=(p.tipoAlerta==='RETIRO'||p.tipoAlerta==='DESERCION')?'#c00':p.tipoAlerta==='LLAMADO_ESCRITO'?'#e65100':p.tipoAlerta==='LLAMADO_VERBAL'?'#e67e22':null;
        return `<div class="ficha">
          <div class="ficha-header">
            <div><div class="nombre">${app._esc(p.nombre)}</div><div style="font-size:10pt;color:#666;">CC: ${app._esc(p.cedula||'-')} ${p.rango?'| '+app._esc(p.rango):''}</div></div>
            <div style="text-align:right;"><div class="pts">${pts} pts</div>${colorAlerta?`<div class="alerta" style="background:${colorAlerta};color:#fff;">${(p.tipoAlerta||'').replace('_',' ')}</div>`:''}</div>
          </div>
          <div class="grid">
            <div class="item"><div class="num" style="color:#c0392b;">${p.emergencias}</div><div class="lbl">Emergencias</div></div>
            <div class="item"><div class="num" style="color:#1e8449;">${this._r1(p.horasActividades)}h</div><div class="lbl">En actividades</div></div>
            <div class="item"><div class="num" style="color:#e67e22;">${p.domingosPresente}</div><div class="lbl">Domingos pres.</div></div>
          </div>
          <div style="font-size:10pt;color:#555;">
            Asistencia domingos: <strong>${pct}%</strong> (${p.domingosPresente} de ${p.domingosPresente+p.domingosAusente}) |
            Ausencias sin excusa: <strong>${p.domingosAusente}</strong> |
            Sanciones: <strong style="color:${p.horasSancion>0?'#c00':'#1e8449'}">${p.horasSancion>0?p.horasSancion+'h pendientes':'Sin sanciones'}</strong>
          </div>
        </div>`;
      }).join('')}
`
    }));
    w.document.close();
    this._imprimirCuandoCarguenImagenes(w, 10000);
  },


  // ═══ v5.64 (BUG 4): pantalla "Mapa de Emergencias" (Leaflet + OSM, admin) ═══
  // Gratis, sin API key. Solo pinta reportes que SÍ tienen GPS guardado.
  abrirMapa() {
    if (!this.esAdmin()) { this.toast('Solo administradores pueden ver el mapa', 'error'); return; }
    this.irA('pantallaMapa');
  },

  _leafletMapa: null,

  // v5.65 (feature: banderas por color según tipo de emergencia).
  // v5.82: cada tipo lleva EMOJI dentro del pin (mucho más identificable que
  // el color solo) + paleta de colores con más contraste entre sí.
  // Un reporte puede tener varias clasificaciones marcadas — se usa la
  // PRIMERA que coincida en este orden de prioridad para pintar el pin.
  // v5.94: se suman los tipos nuevos con pin propio (incendio de interfaz,
  // búsqueda y rescate, traslado, abejas/avispas , árbol caído). El orden ES
  // la prioridad de color del pin cuando un reporte tiene varias casillas
  // marcadas — gana la primera que coincida.
  // JEF-04: pictograma por clasificación. El id del símbolo sale SOLO de esta tabla (nunca del texto del reporte).
  _PICTOS: {
    'Incendio estructural': 'clas-incendio-estructural',
    'Incendio forestal': 'clas-incendio-forestal',
    'Incendio de interfaz': 'clas-incendio-interfaz',
    'Incendio vehicular': 'clas-incendio-vehicular',
    'Incendio en red eléctrica': 'clas-red-electrica',
    'Quema prohibida': 'clas-quema',                       // v6.77
    'Quema controlada': 'clas-quema-controlada',           // v6.77
    'Quema de basura o llantas': 'clas-quema-residuos',    // v6.77
    'Rescate vehicular': 'clas-rescate-vehicular',
    'Rescate en altura': 'clas-rescate-altura',
    'Rescate acuático': 'clas-rescate-acuatico',
    'Búsqueda y rescate': 'clas-busqueda-rescate',
    'Primeros auxilios': 'clas-primeros-auxilios',
    'Traslado': 'clas-traslado',
    'Materiales peligrosos (MATPEL)': 'clas-matpel',
    'Atención de árbol caído': 'clas-arbol-caido',
    'Atención de abejas / avispas': 'clas-abejas',
    'Rescate animal': 'clas-rescate-animal',
    'Inundación / desastre natural': 'clas-inundacion',
    'Colapso estructural': 'clas-colapso',
    'Otra': 'clas-otra'
  },
  _pictoId(clasificacionArr) {
    const arr = Array.isArray(clasificacionArr) ? clasificacionArr : [];
    for (const t of arr) { if (typeof t === 'string' && Object.prototype.hasOwnProperty.call(this._PICTOS, t)) return this._PICTOS[t]; }
    return 'clas-sin';
  },
  _pictoSvg(clasificacionArr) {
    const id = this._pictoId(clasificacionArr);
    return '<svg class="clas-art" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#' + id + '" xlink:href="#' + id + '"></use></svg>';
  },

  _MAPA_COLORES: [
    { tipo: 'Incendio estructural',              color: '#e65100', emoji: '🔥', etiqueta: 'Incendio' },
    { tipo: 'Incendio forestal',                 color: '#e65100', emoji: '🔥', etiqueta: 'Incendio' },
    { tipo: 'Incendio de interfaz',              color: '#bf360c', emoji: '🔥', etiqueta: 'Incendio de interfaz' },
    { tipo: 'Incendio en red eléctrica',         color: '#f57f17', emoji: '⚡', etiqueta: 'Red eléctrica' },
    { tipo: 'Incendio vehicular',                color: '#e65100', emoji: '🔥', etiqueta: 'Incendio' },
    // v6.77: quemas con color propio — no son incendios y en el mapa no deben parecerlo.
    { tipo: 'Quema prohibida',                   color: '#8d4a1f', emoji: '🔥', etiqueta: 'Quema prohibida' },
    { tipo: 'Quema controlada',                  color: '#9e7a3a', emoji: '🔥', etiqueta: 'Quema controlada' },
    { tipo: 'Quema de basura o llantas',         color: '#5d4037', emoji: '🔥', etiqueta: 'Quema de basura o llantas' },
    { tipo: 'Búsqueda y rescate',                color: '#4527a0', emoji: '🔦', etiqueta: 'Búsqueda y rescate' },
    { tipo: 'Rescate vehicular',                 color: '#1565c0', emoji: '🚗', etiqueta: 'Rescate vehicular' },
    { tipo: 'Rescate en altura',                 color: '#6a1b9a', emoji: '🧗', etiqueta: 'Rescate en altura' },
    { tipo: 'Rescate acuático',                  color: '#00838f', emoji: '🌊', etiqueta: 'Rescate acuático' },
    { tipo: 'Primeros auxilios',                 color: '#c62828', emoji: '🚑', etiqueta: 'Primeros auxilios' },
    { tipo: 'Traslado',                          color: '#ad1457', emoji: '🚑', etiqueta: 'Traslado' },
    { tipo: 'Materiales peligrosos (MATPEL)',    color: '#f9a825', emoji: '☣️', etiqueta: 'MATPEL' },
    { tipo: 'Atención de abejas / avispas',      color: '#ff8f00', emoji: '🐝', etiqueta: 'Abejas / avispas' },
    { tipo: 'Atención de árbol caído',           color: '#33691e', emoji: '🌳', etiqueta: 'Árbol caído' },
    { tipo: 'Inundación / desastre natural',     color: '#2e7d32', emoji: '⛈️', etiqueta: 'Inundación / desastre natural' },
    { tipo: 'Colapso estructural',               color: '#37474f', emoji: '🏚️', etiqueta: 'Colapso estructural' },
    { tipo: 'Rescate animal',                    color: '#5d4037', emoji: '🐾', etiqueta: 'Rescate animal' },
    { tipo: 'Otra',                              color: '#757575', emoji: '❓', etiqueta: 'Otra' }
  ],

  _REGLA_SIN_CLASIFICAR: { color: '#757575', emoji: '❓', etiqueta: 'Sin clasificar' },

  // v5.82: devuelve la REGLA completa (color + emoji + etiqueta), no solo el color.
  _reglaPorClasificacion(clasificacionArr) {
    const arr = clasificacionArr || [];
    for (const regla of this._MAPA_COLORES) { if (arr.includes(regla.tipo)) return regla; }
    return this._REGLA_SIN_CLASIFICAR;
  },

  // v5.82: pin más grande, con sombra y el emoji del tipo adentro.
  _iconoMapa(regla) {
    const svg = '<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="30" height="40" viewBox="0 0 30 40">'
      + '<path d="M15 0C6.7 0 0 6.7 0 15c0 11.2 15 25 15 25s15-13.8 15-25C30 6.7 23.3 0 15 0z" fill="'+regla.color+'" stroke="#fff" stroke-width="2"/>'
      + '<circle cx="15" cy="15" r="10" fill="#fff"/>'
      + '</svg>';
    const html = '<div class="cbvi-pin-cae" style="position:relative;width:30px;height:40px;filter:drop-shadow(0 2px 2px rgba(0,0,0,.35));">' + svg
      + '<span style="position:absolute;top:7px;left:7px;width:16px;height:16px;color:' + regla.color + ';line-height:16px;">' + this._pictoSvg([regla.tipo]) + '</span></div>';
    return L.divIcon({ html: html, className: '', iconSize: [30,40], iconAnchor: [15,40], popupAnchor: [0,-36] });
  },

  async cargarPantallaMapa() {
    const estado = document.getElementById('mapaEstado');
    const cont = document.getElementById('leafletMapaContenedor');
    if (!estado || !cont) return;
    // v5.86: si el admin salió del mapa estando en pantalla completa, que no
    // quede "pegado" para la próxima vez que entre a esta pantalla.
    this._toggleMapaFullscreen(false);
    if (!this.esAdmin()) {
      estado.style.display = 'block'; estado.textContent = '🔒 Solo administradores'; cont.style.display = 'none';
      return;
    }
    if (typeof L === 'undefined') {
      estado.style.display = 'block';
      // v5.87: antes era texto muerto — en Inírida la señal va y viene, así
      // que el error ahora trae botón de reintento (recarga solo esta pantalla).
      estado.innerHTML = '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/></svg> No se pudo cargar el mapa (revisa tu conexión a internet).'
        + '<br><button onclick="app.cargarPantallaMapa()" style="margin-top:10px;padding:10px 18px;background:#1a7a5e;color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M20 7v5h-5M4 17v-5h5M6 8a7 7 0 0 1 12-2l2 2M18 16a7 7 0 0 1-12 2l-2-2"/></svg> Reintentar</button>';
      cont.style.display = 'none';
      return;
    }
    estado.style.display = 'block'; estado.textContent = 'Cargando reportes...'; cont.style.display = 'none';
    try {
      const resp = await fetch(URL_BACKEND, {
        method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ accion: 'listarReportesParaMapa', adminEmail: this.usuario.email, adminPassword: this._adminPwdSession || '', pase: this._pase || '' })
      });
      const data = await resp.json();
      if (!data.ok) { estado.textContent = 'Error: ' + (data.error||'desconocido'); return; }
      const reportes = data.reportes || [];
      const sinUbic = data.sinUbicacion || [];
      // Un signo menos olvidado mandaba el pin a otro continente.
      reportes.forEach(r => { const c = this._corregirCoords(Number(r.lat), Number(r.lng)); r.lat = c[0]; r.lng = c[1]; });
      if (!reportes.length) {
        estado.textContent = 'Todavía no hay emergencias con ubicación' + (sinUbic.length ? ': ' + sinUbic.length + ' reportes no la tienen.' : '.');
        return;
      }
      estado.style.display = 'none';
      cont.style.display = 'block';

      // Cachear localmente para que "Ver reporte completo" funcione aunque el
      // admin no haya visitado antes la lista de reportes en esta sesión.
      if (!this._reportesAdmin) this._reportesAdmin = [];
      reportes.forEach(r => { if (!this._reportesAdmin.some(x => x.id === r.id)) this._reportesAdmin.push(r); });

      const estCoord = this._estacionCoord();   // v6.26: estación configurada ([lat,lng]) o null
      // v5.82: filtros por año/mes (poblados con las fechas reales) + contador
      const filtros = document.getElementById('mapaFiltros');
      if (filtros) {
        const anios = new Set();
        reportes.forEach(r => { const a = String(r.fecha||'').substring(0,4); if (/^\d{4}$/.test(a)) anios.add(a); });
        const MESES = ['','Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
        const estiloSel = 'min-height:44px;padding:8px 10px;border:1px solid #8a949c;border-radius:8px;font-size:15px;background:#fff;color:#1a1a1a;';
        const estiloTog = 'min-height:44px;padding:8px 14px;border:1.5px solid #1a5276;border-radius:8px;background:#fff;color:#1a5276;font-size:15px;font-weight:700;cursor:pointer;';
        const estiloChip = 'min-height:44px;padding:8px 14px;border:1px solid #8a949c;border-radius:8px;background:#fff;color:#1a1a1a;font-size:14px;cursor:pointer;';
        // v6.25: barra compacta; lo demás vive en menús que se despliegan (/) para no
        // saturar la pantalla — antes eran ~6 botones + 16 chips siempre a la vista.
        filtros.innerHTML =
          '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">'
          + '<span id="mapaContador" style="font-size:14px;color:#3d4850;font-weight:700;margin-right:2px;"></span>'
          + '<button id="mapaBtnHerr" onclick="app._mapaTogglePanel(\'herr\')" style="'+estiloTog+'"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg> Herramientas ▾</button>'
          + '<button id="mapaBtnTipos" onclick="app._mapaTogglePanel(\'tipos\')" style="'+estiloTog+'"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M3 4h8l10 10-7 7L4 11z"/><circle cx="8" cy="8" r="1"/></svg> Tipos ▾</button>'
          + '</div>'
          + '<div id="mapaPanelHerr" style="display:none;margin-top:6px;background:#f7f9fa;border:1px solid #e6eaed;border-radius:10px;padding:9px;">'
          +   '<div style="font-size:14px;color:#3d4850;font-weight:700;margin-bottom:5px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M7 14h3M14 14h3M7 18h3"/></svg> Fechas</div>'
          +   '<div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;margin-bottom:10px;">'
          +     '<select id="mapaFiltroAnio" onchange="app._mapaSelectFecha()" style="'+estiloSel+'">'
          +       '<option value="">Todos los años</option>'
          +       Array.from(anios).sort().reverse().map(a => '<option value="'+a+'">'+a+'</option>').join('')
          +     '</select>'
          +     '<select id="mapaFiltroMes" onchange="app._mapaSelectFecha()" style="'+estiloSel+'">'
          +       '<option value="">Todos los meses</option>'
          +       MESES.map((mn,i) => i ? '<option value="'+String(i).padStart(2,'0')+'">'+mn+'</option>' : '').join('')
          +     '</select>'
          +     '<button onclick="app._mapaFechaRapida(\'30d\')" style="'+estiloChip+'">Últimos 30 días</button>'
          +     '<button onclick="app._mapaFechaRapida(\'mes\')" style="'+estiloChip+'">Este mes</button>'
          +     '<button onclick="app._mapaFechaRapida(\'anio\')" style="'+estiloChip+'">Este año</button>'
          +     '<button onclick="app._mapaFechaRapida(\'todo\')" style="'+estiloChip+'">Todo</button>'
          +   '</div>'
          +   '<div style="font-size:14px;color:#3d4850;font-weight:700;margin-bottom:5px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><path d="m15 9-2 4-4 2 2-4z"/></svg> Acciones</div>'
          +   '<div style="display:flex;gap:5px;flex-wrap:wrap;">'
          +     '<button onclick="app._centrarMapaTodos()" style="min-height:44px;padding:8px 14px;border:none;border-radius:8px;background:#1a7a5e;color:#fff;font-size:14px;font-weight:700;cursor:pointer;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg> Ver todas</button>'
          +     '<button onclick="app._mapaMiUbicacion()" style="min-height:44px;padding:8px 14px;border:none;border-radius:8px;background:#1565c0;color:#fff;font-size:14px;font-weight:700;cursor:pointer;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/></svg> Mi ubicación</button>'
          +     '<button id="mapaBtnFullscreen" onclick="app._toggleMapaFullscreen()" style="min-height:44px;padding:8px 14px;border:none;border-radius:8px;background:#1a5276;color:#fff;font-size:14px;font-weight:700;cursor:pointer;">⛶ Pantalla completa</button>'
          +   '</div>'
          +   '<div style="font-size:14px;color:#3d4850;font-weight:700;margin:9px 0 5px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><path d="M7 4h4M9 4v3"/></svg> Estación</div>'
          +   '<div style="display:flex;gap:5px;flex-wrap:wrap;">'
          +     (estCoord
                  ? '<button onclick="app._mapaFijarEstacion()" style="'+estiloChip+'"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><path d="M7 4h4M9 4v3"/></svg> Cambiar</button><button onclick="app._mapaQuitarEstacion()" style="'+estiloChip+'">Quitar</button>'
                  : '<button onclick="app._mapaFijarEstacion()" style="'+estiloChip+'"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><path d="M7 4h4M9 4v3"/></svg> Fijar estación</button>')
          +   '</div>'
          +   '<div style="font-size:14px;color:#3d4850;font-weight:700;margin:9px 0 5px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m12 2 2 7 7 3-7 2-2 8-2-8-7-2 7-3z"/></svg> Vistas</div>'
          +   '<div style="display:flex;gap:5px;flex-wrap:wrap;">'
          +     '<button id="mapaBtnCalor" onclick="app._mapaToggleCalor()" style="'+estiloChip+'"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M13 2c2 5-2 6 1 9 1-2 3-3 4-4 2 3 3 6 1 10-3 6-12 5-14 0-2-5 2-9 5-12 0 4 1 5 3 6 2-3 0-5 0-9z"/></svg> Mapa de calor</button>'
          +   '</div>'
          + '</div>'
          + (sinUbic.length ? '<details class="mapa-sin"><summary>' + sinUbic.length + (sinUbic.length === 1 ? ' reporte no tiene' : ' reportes no tienen') + ' ubicación y no salen aquí</summary><p>' + app._esc(sinUbic.join(', ')) + '</p><p>Para que salgan, ábralos con Editar y ponga la ubicación.</p></details>' : '');
      }

      if (this._leafletMapa) { this._leafletMapa.remove(); this._leafletMapa = null; this._mapaCapaPines = null; }
      this._leafletMapa = L.map(cont).setView([reportes[0].lat, reportes[0].lng], 12);
      this._ponerCapas(this._leafletMapa);

      // v6.28: los pines viven en un GRUPO DE CLUSTER — se agrupan cuando se amontonan
      // (círculo con el número) y se abren al acercar. Si la librería no cargó, cae al
      // mapa directo (misma interfaz addLayer/hasLayer/removeLayer). La estación y el
      // calor NO se agrupan: van directo sobre el mapa.
      this._mapaCapaPines = (typeof L.markerClusterGroup === 'function')
        ? L.markerClusterGroup({ maxClusterRadius: 45, showCoverageOnHover: false, spiderfyOnMaxZoom: true })
        : this._leafletMapa;
      if (this._mapaCapaPines !== this._leafletMapa) this._leafletMapa.addLayer(this._mapaCapaPines);

      // v5.82: cada marcador queda registrado con su etiqueta y fecha para
      // poder filtrar sin volver a pedir nada al servidor.
      this._mapaMarkers = [];
      this._mapaEtiquetasOff = new Set();
      this._mapaDesde = null;   // v6.25: corte para "últimos 30 días" (null = sin corte)
      this._mapaHeat = null;    // v6.27: capa de mapa de calor (null = apagada)
      reportes.forEach(r => {
        const regla = this._reglaPorClasificacion(r.clasificacion);
        const clas = (r.clasificacion || []).join(', ') || 'Sin clasificar';
        const f = String(r.fecha || '');
        // v5.82 (I5/I10): dirección, clasificación y consecutivo pasan por
        // _esc() y el id del reporte viaja en data-id (antes iba concatenado
        // dentro del onclick y sin escapar).
        const popupHtml = '<div style="font-size:14px;line-height:1.45;min-width:200px;">'
          + '<div style="font-weight:700;color:'+regla.color+';">'+this._pictoSvg([regla.tipo])+' ' + app._esc(String(r.consecutivo || r.id)) + '</div>'
          + '<div style="margin-top:4px;"><b>Fecha:</b> ' + app._esc(f.substring(0,10) || '-') + '</div>'
          + '<div><b>Dirección:</b> ' + app._esc(r.direccion || '-') + '</div>'
          + (estCoord && r.lat && r.lng ? '<div><b><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><path d="M7 4h4M9 4v3"/></svg> A la estación:</b> ~' + this._distanciaKm(estCoord[0], estCoord[1], r.lat, r.lng).toFixed(1) + ' km</div>' : '')
          + '<div><b>Clasificación:</b> ' + app._esc(clas) + '</div>'
          + '<button data-id="' + String(r.id||'').replace(/"/g,'&quot;') + '" onclick="app._verReporteDesdeMapa(this.dataset.id)" style="margin-top:8px;background:#d81f27;color:#fff;border:none;border-radius:8px;min-height:44px;padding:8px 10px;cursor:pointer;font-size:15px;font-weight:700;width:100%;">Ver reporte completo</button>'
          + '</div>';
        const marker = L.marker([r.lat, r.lng], { icon: this._iconoMapa(regla) }).bindPopup(popupHtml);
        // v6.28: NO se agrega al mapa acá; _aplicarFiltroMapa lo mete en la capa de pines
        // (cluster) según el filtro. Antes se agregaba directo y luego se filtraba.
        this._mapaMarkers.push({ marker: marker, etiqueta: regla.etiqueta, anio: f.substring(0,4), mes: f.substring(5,7), fecha: f.substring(0,10) });
      });
      // v6.26: marcador fijo de la estación (si está configurada).
      if (this._mapaMarcadorEstacion) { try { this._leafletMapa.removeLayer(this._mapaMarcadorEstacion); } catch (e) {} this._mapaMarcadorEstacion = null; }
      if (estCoord) {
        this._mapaMarcadorEstacion = L.marker(estCoord, { icon: L.divIcon({ html: '<div style="font-size:26px;line-height:26px;filter:drop-shadow(0 1px 2px rgba(0,0,0,.45));"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><path d="M7 4h4M9 4v3"/></svg></div>', className: '', iconSize: [26, 26], iconAnchor: [13, 13] }) })
          .bindPopup('🚒 Estación de bomberos').addTo(this._leafletMapa);
      }
      this._pintarLeyendaMapa();
      const _ley = document.getElementById('mapaLeyenda'); if (_ley) _ley.style.display = 'none';  // v6.25: cerrada por defecto
      this._aplicarFiltroMapa(true);
    } catch(e) {
      estado.style.display = 'block'; cont.style.display = 'none';
      // v5.87: error con reintento (red intermitente en Inírida) — e.message
      // pasa por _esc porque va a innerHTML.
      estado.innerHTML = 'Error: ' + app._esc(e.message)
        + '<br><button onclick="app.cargarPantallaMapa()" style="margin-top:10px;padding:10px 18px;background:#1a7a5e;color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M20 7v5h-5M4 17v-5h5M6 8a7 7 0 0 1 12-2l2 2M18 16a7 7 0 0 1-12 2l-2-2"/></svg> Reintentar</button>';
    }
  },

  // v5.82: leyenda interactiva — cada chip muestra el conteo y al tocarlo
  // oculta/muestra los pines de ese tipo (tachado = oculto).
  _pintarLeyendaMapa() {
    const leyenda = document.getElementById('mapaLeyenda');
    if (!leyenda || !this._mapaMarkers) return;
    const conteo = {};
    this._mapaMarkers.forEach(m => { conteo[m.etiqueta] = (conteo[m.etiqueta] || 0) + 1; });
    const vistas = new Set(); const reglas = [];
    // v5.96: la leyenda muestra TODAS las clasificaciones con su emoji, aunque
    // vayan en (0) — antes solo salían los tipos con al menos un reporte.
    this._MAPA_COLORES.forEach(r => { if (!vistas.has(r.etiqueta)) { vistas.add(r.etiqueta); reglas.push(r); } });
    if (conteo[this._REGLA_SIN_CLASIFICAR.etiqueta]) reglas.push(this._REGLA_SIN_CLASIFICAR);
    // v6.23: botonera de acciones rápidas. Antes, para ver un SOLO tipo había que
    // apagar todos los demás uno por uno. Ahora "Todos"/"Ninguno" y "solo" por chip.
    const botonera = '<div style="display:flex;gap:6px;margin-bottom:6px;">'
      + '<button onclick="app._mapaMostrarTodos()" style="flex:1;min-height:44px;padding:8px;border:1px solid #1a7a5e;background:#1a7a5e;color:#fff;border-radius:8px;font-size:14px;font-weight:700;cursor:pointer;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m5 12 4 4L19 6"/></svg> Todos</button>'
      + '<button onclick="app._mapaOcultarTodos()" style="flex:1;min-height:44px;padding:8px;border:1px solid #bbb;background:#fff;color:#555;border-radius:8px;font-size:14px;font-weight:700;cursor:pointer;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m6 6 12 12M18 6 6 18"/></svg> Ninguno</button>'
      + '</div>';
    leyenda.innerHTML = botonera
      + '<div style="font-size:14px;color:#3d4850;margin:4px 0 6px;">Toque un tipo para ocultarlo o mostrarlo. <b>Solo</b> deja únicamente ese.</div>'
      + reglas.map(r => {
        const off = this._mapaEtiquetasOff.has(r.etiqueta);
        const e = r.etiqueta.replace(/"/g,'&quot;');
        return '<span class="ley-tipo' + (off ? ' off' : '') + '" style="border-color:' + (off ? '#8a949c' : r.color) + '">'
          + '<button type="button" data-e="' + e + '" aria-pressed="' + !off + '" onclick="app._toggleFiltroMapa(this.dataset.e)"><i style="background:' + r.color + '"></i>' + this._pictoSvg([r.tipo]) + ' <span>' + r.etiqueta + ' (' + (conteo[r.etiqueta] || 0) + ')</span></button>'
          + '<button type="button" class="solo" data-e="' + e + '" onclick="app._mapaSoloEtiqueta(this.dataset.e)" aria-label="Ver solo ' + e + '">Solo</button></span>';
      }).join('');
  },

  _toggleFiltroMapa(etiqueta) {
    if (!this._mapaEtiquetasOff) this._mapaEtiquetasOff = new Set();
    if (this._mapaEtiquetasOff.has(etiqueta)) this._mapaEtiquetasOff.delete(etiqueta);
    else this._mapaEtiquetasOff.add(etiqueta);
    this._pintarLeyendaMapa();
    this._aplicarFiltroMapa();
  },

  // v6.23: todas las etiquetas posibles de la leyenda (para "Ninguno" y "solo").
  _mapaTodasEtiquetas() {
    const set = new Set();
    this._MAPA_COLORES.forEach(r => set.add(r.etiqueta));
    if (this._mapaMarkers && this._mapaMarkers.some(m => m.etiqueta === this._REGLA_SIN_CLASIFICAR.etiqueta)) {
      set.add(this._REGLA_SIN_CLASIFICAR.etiqueta);
    }
    return set;
  },
  _mapaMostrarTodos() {
    this._mapaEtiquetasOff = new Set();
    this._pintarLeyendaMapa(); this._aplicarFiltroMapa();
  },
  _mapaOcultarTodos() {
    this._mapaEtiquetasOff = this._mapaTodasEtiquetas();
    this._pintarLeyendaMapa(); this._aplicarFiltroMapa();
  },
  _mapaSoloEtiqueta(etiqueta) {
    const off = this._mapaTodasEtiquetas(); off.delete(etiqueta);
    this._mapaEtiquetasOff = off;
    this._pintarLeyendaMapa(); this._aplicarFiltroMapa();
  },

  // v6.23: centra el mapa en la ubicación GPS del dispositivo (útil en terreno).
  _mapaMiUbicacion() {
    if (!this._leafletMapa) return;
    if (!navigator.geolocation) { this.toast('Tu dispositivo no permite ubicación', 'error'); return; }
    this.toast('📍 Buscando tu ubicación…', 'info');
    navigator.geolocation.getCurrentPosition((pos) => {
      const lat = pos.coords.latitude, lng = pos.coords.longitude;
      const prec = Math.round(pos.coords.accuracy || 0);   // radio de precisión en metros
      // Limpiar la marca y el círculo anteriores (si tocó el botón otra vez).
      if (this._mapaMarcadorYo)  { try { this._leafletMapa.removeLayer(this._mapaMarcadorYo);  } catch (e) {} }
      if (this._mapaPrecisionYo) { try { this._leafletMapa.removeLayer(this._mapaPrecisionYo); } catch (e) {} }
      // Círculo de precisión REAL: en PC sin GPS sale grande (WiFi/IP); con el GPS del
      // teléfono sale chico. Deja claro qué tan aproximada es la ubicación.
      if (prec > 0) {
        this._mapaPrecisionYo = L.circle([lat, lng], { radius: prec, color: '#1565c0', weight: 1, fillColor: '#42a5f5', fillOpacity: 0.15 }).addTo(this._leafletMapa);
      }
      this._mapaMarcadorYo = L.circleMarker([lat, lng], { radius: 7, color: '#1565c0', fillColor: '#42a5f5', fillOpacity: 0.9, weight: 3 })
        .addTo(this._leafletMapa).bindPopup('📍 Estás aquí' + (prec ? '<br><small>Precisión: ±' + prec + ' m</small>' : ''));
      // Encuadrar para que se vea todo el círculo; maxZoom evita acercarse de más.
      if (this._mapaPrecisionYo) this._leafletMapa.fitBounds(this._mapaPrecisionYo.getBounds(), { padding: [40, 40], maxZoom: 16 });
      else this._leafletMapa.setView([lat, lng], 15);
      if (prec > 150) this.toast('<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/></svg> Ubicación aproximada (±' + prec + ' m). En el celular con GPS es más precisa.', 'info');
    }, () => { this.toast('No se pudo obtener tu ubicación (revisa el permiso)', 'error'); },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 });
  },

  // v6.25: menús desplegables del mapa (para no saturar la pantalla con botones).
  _mapaTogglePanel(cual) {
    const cfg = { herr:  ['mapaPanelHerr', 'mapaBtnHerr',  '⚙️ Herramientas'],
                  tipos: ['mapaLeyenda',   'mapaBtnTipos', '🏷️ Tipos'] }[cual];
    if (!cfg) return;
    const panel = document.getElementById(cfg[0]);
    if (!panel) return;
    const abrir = (panel.style.display === 'none' || !panel.style.display);
    panel.style.display = abrir ? 'block' : 'none';
    const boton = document.getElementById(cfg[1]);
    if (boton) boton.innerHTML = cfg[2] + ' ' + (abrir ? '▲' : '▾');
    // El layout de arriba cambió; Leaflet necesita remedir o queda en blanco.
    setTimeout(() => { if (this._leafletMapa) this._leafletMapa.invalidateSize(); }, 60);
  },

  // v6.25: filtros rápidos de fecha. Usan un CORTE inferior (_mapaDesde); como no hay
  // reportes futuros, "desde X" equivale al periodo pedido. '30d' es un rango rodante
  // que los desplegables año/mes no pueden hacer.
  _mapaFechaRapida(tipo) {
    const selA = document.getElementById('mapaFiltroAnio');
    const selM = document.getElementById('mapaFiltroMes');
    if (selA) selA.value = '';
    if (selM) selM.value = '';
    const hoy = new Date();
    const dosd = (n) => String(n).padStart(2, '0');
    if (tipo === '30d') { const d = new Date(hoy.getTime() - 30 * 864e5); this._mapaDesde = d.getFullYear() + '-' + dosd(d.getMonth() + 1) + '-' + dosd(d.getDate()); }
    else if (tipo === 'mes')  { this._mapaDesde = hoy.getFullYear() + '-' + dosd(hoy.getMonth() + 1) + '-01'; }
    else if (tipo === 'anio') { this._mapaDesde = hoy.getFullYear() + '-01-01'; }
    else { this._mapaDesde = null; }   // 'todo'
    this._aplicarFiltroMapa();
  },

  // v6.25: elegir año/mes a mano anula el rango rodante de "últimos 30 días".
  _mapaSelectFecha() { this._mapaDesde = null; this._aplicarFiltroMapa(); },

  // v6.27: mapa de calor (leaflet.heat, incrustado en index.html). Pinta dónde se
  // concentran los incidentes; respeta el filtro (solo cuentan los visibles).
  _mapaToggleCalor() {
    if (typeof L === 'undefined' || typeof L.heatLayer !== 'function') { this.toast('El mapa de calor no cargó', 'error'); return; }
    const btn = document.getElementById('mapaBtnCalor');
    if (this._mapaHeat) {
      try { this._leafletMapa.removeLayer(this._mapaHeat); } catch (e) {}
      this._mapaHeat = null;
      if (btn) { btn.style.background = '#fff'; btn.style.color = '#333'; }
    } else {
      this._mapaConstruirCalor();
      if (btn) { btn.style.background = '#c62828'; btn.style.color = '#fff'; }
    }
  },
  _mapaConstruirCalor() {
    if (!this._leafletMapa || typeof L.heatLayer !== 'function') return;
    const pts = [];
    this._mapaMarkers.forEach(m => { if (this._mapaMarcadorPasa(m)) { const ll = m.marker.getLatLng(); pts.push([ll.lat, ll.lng, 0.6]); } });
    if (this._mapaHeat) { try { this._leafletMapa.removeLayer(this._mapaHeat); } catch (e) {} }
    this._mapaHeat = L.heatLayer(pts, { radius: 25, blur: 18, maxZoom: 17 }).addTo(this._leafletMapa);
  },

  // v6.26: estación de bomberos en el mapa. Se fija con el GPS (parado EN la estación)
  // y se guarda en el dispositivo (localStorage). Con eso el mapa muestra un  y, en
  // cada reporte, a cuántos km está de la estación. Sirve igual para Inírida y para
  // cada cuerpo del producto (cada uno guarda la suya en su teléfono).
  _EST_KEY: 'mapa_estacion_coord',
  _estacionCoord() {
    try {
      const v = JSON.parse(localStorage.getItem(this._EST_KEY) || 'null');
      return (Array.isArray(v) && v.length === 2 && isFinite(v[0]) && isFinite(v[1])) ? v : null;
    } catch (e) { return null; }
  },
  // Distancia en km entre dos coordenadas (fórmula de Haversine).
  _distanciaKm(lat1, lng1, lat2, lng2) {
    const R = 6371, g = Math.PI / 180;
    const dLat = (lat2 - lat1) * g, dLng = (lng2 - lng1) * g;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * g) * Math.cos(lat2 * g) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  },
  _mapaFijarEstacion() {
    this._abrirMapaPin({ guia: 'Mueva el mapa hasta que la <b>punta del pin rojo</b> quede en la estación.', nombre: 'Marcar la estación en el mapa', inicio: this._estacionCoord(),
      usar: (lat, lng) => {
        try { localStorage.setItem(this._EST_KEY, JSON.stringify([lat, lng])); }
        catch (e) { this.toast('Este teléfono no pudo guardar la estación', 'error'); return; }
        this.toast('Estación fijada. Verá la distancia en cada reporte.', 'exito');
        this.cargarPantallaMapa();
      } });
  },
  async _mapaQuitarEstacion() {
    if (!await this.confirmar('¿Quitar la ubicación de la estación del mapa?')) return;
    try { localStorage.removeItem(this._EST_KEY); } catch (e) {}
    this.toast('Estación quitada del mapa', 'info');
    this.cargarPantallaMapa();
  },

  // v5.82: aplica leyenda + año + mes sobre los marcadores ya creados.
  // ajustarVista=true solo en la carga inicial (no le mueve el zoom al admin
  // cada vez que cambia un filtro).
  // v6.27: ¿este marcador pasa los filtros actuales? (tipo + año/mes + rango rodante).
  // Extraído para que el mapa de calor use EXACTAMENTE el mismo criterio que los pines.
  _mapaMarcadorPasa(m) {
    const selA = document.getElementById('mapaFiltroAnio');
    const selM = document.getElementById('mapaFiltroMes');
    const anio = selA ? selA.value : '';
    const mes = selM ? selM.value : '';
    return !this._mapaEtiquetasOff.has(m.etiqueta)
      && (!anio || m.anio === anio)
      && (!mes || m.mes === mes)
      && (!this._mapaDesde || (m.fecha && m.fecha >= this._mapaDesde));
  },

  _aplicarFiltroMapa(ajustarVista) {
    if (!this._leafletMapa || !this._mapaMarkers) return;
    const bounds = []; let visibles = 0;
    const capa = this._mapaCapaPines || this._leafletMapa;   // v6.28: cluster (o mapa si no cargó)
    this._mapaMarkers.forEach(m => {
      if (this._mapaMarcadorPasa(m)) {
        if (!capa.hasLayer(m.marker)) capa.addLayer(m.marker);
        const ll = m.marker.getLatLng(); bounds.push([ll.lat, ll.lng]); visibles++;
      } else if (capa.hasLayer(m.marker)) {
        capa.removeLayer(m.marker);
      }
    });
    this._mapaBoundsVisibles = bounds;
    const contador = document.getElementById('mapaContador');
    if (contador) contador.textContent = '📍 ' + visibles + ' de ' + this._mapaMarkers.length;
    if (ajustarVista === true && bounds.length > 1) this._leafletMapa.fitBounds(bounds, { padding: [30, 30] });
    if (this._mapaHeat) this._mapaConstruirCalor();   // v6.27: el calor sigue el filtro
  },

  // v5.82: reencuadra el mapa para ver todos los pines visibles.
  _centrarMapaTodos() {
    if (!this._leafletMapa) return;
    const b = this._mapaBoundsVisibles || [];
    if (b.length > 1) this._leafletMapa.fitBounds(b, { padding: [30, 30] });
    else if (b.length === 1) this._leafletMapa.setView(b[0], 15);
    else this.toast('No hay emergencias visibles con los filtros actuales', 'info');
  },

  // v5.86 (feature: mapa en pantalla completa). forzar=true/false fija el
  // estado; sin argumento, alterna. Se usa desde el botón ⛶, el botón ✕
  // flotante y el botón Atrás del celular (configurarBotonAtrasMovil).
  _toggleMapaFullscreen(forzar) {
    const wrap = document.getElementById('mapaWrap');
    if (!wrap) return;
    const activar = (typeof forzar === 'boolean') ? forzar : !wrap.classList.contains('mapa-fullscreen');
    wrap.classList.toggle('mapa-fullscreen', activar);
    const btn = document.getElementById('mapaBtnFullscreen');
    if (btn) btn.textContent = activar ? '↙️ Salir de pantalla completa' : '⛶ Pantalla completa';
    // Leaflet mide su contenedor al crearse; si el tamaño cambia después por
    // CSS (como aquí) hay que avisarle o el mapa queda con recuadros en
    // blanco / mal encuadrado. 320ms = duración holgada del cambio de layout.
    setTimeout(() => { if (this._leafletMapa) this._leafletMapa.invalidateSize(); }, 320);
  },

  // Abre el reporte completo (read-only) desde un pin del mapa, reutilizando
  // el visor del Panel Admin. Pide la contraseña admin si aún no está en
  // sesión (misma protección que el resto del Panel Admin).
  async _verReporteDesdeMapa(id) {
    const pw = await this._obtenerPwdAdmin('🔐 Contraseña de administrador para ver el reporte');
    if (!pw) return;
    this.irA('pantallaPanelAdmin');
    setTimeout(() => this.verReporteAdmin(id), 50);
  },

  // ── Autocomplete encargado/guardia en asistencia ─────────────────────────
  _buscarAsistCampo(inputId, sugId, q) {
    const sug = document.getElementById(sugId);
    /* v6.09: al elegir una sugerencia se guarda también la CÉDULA en el dataset del
       input (data-ced). Quien no la necesite simplemente la ignora —los dos usos que
       ya existían (asistEncargado, asistComandanteGuardia) no cambian en nada—, pero
       el maquinista de una actividad SÍ la necesita: la hoja Recursos_Actividad tiene
       columna Cedula_Responsable y hasta ahora siempre se guardaba vacía, así que ese
       responsable no cruzaba por cédula con nadie (roza I9 y la regla de _cedKey).
       Se limpia en CADA tecleo: si se elige "GERMÁN" y después se corrige el texto a
       mano, la cédula vieja no puede quedar pegada a otro nombre. */
    const _inpAC = document.getElementById(inputId);
    if (_inpAC) _inpAC.dataset.ced = '';
    if (!q || q.trim().length < 1) { if(sug) sug.style.display='none'; return; }
    clearTimeout(this['_t_'+sugId]);
    this['_t_'+sugId] = setTimeout(async () => {
      try {
        const resp = await fetch(URL_BACKEND, { method:'POST',
          headers:{'Content-Type':'text/plain;charset=utf-8'},
          body: JSON.stringify({ accion:'buscarPersonalCBVI', q:q.trim() }) });
        const data = await resp.json();
        const _esEnc = inputId === 'asistEncargadoBuscar', _hay = (data.ok && data.resultados) || [];
        if (!_inpAC || _inpAC.value !== q) return;   // ya escribió otra cosa o ya eligió
        if (!_hay.length && !_esEnc) { sug.style.display='none'; return; }
        // Un instructor de afuera no está en la base: se agrega tal como se escribió.
        const _afuera = _esEnc && !_hay.some(per => this._normNombre(per.nombre) === this._normNombre(q)) ? [{ nombre: q.trim().toUpperCase(), afuera: true }] : [];
        sug.innerHTML = _hay.concat(_afuera).map(per => {
          const _accion = _esEnc
            ? 'app._agregarEncargadoDomingo(this.dataset.n);document.getElementById(this.dataset.inp).value=\'\';document.getElementById(this.dataset.sug).style.display=\'none\';'
            : 'document.getElementById(this.dataset.inp).value=this.dataset.n;document.getElementById(this.dataset.inp).dataset.ced=this.dataset.c;document.getElementById(this.dataset.sug).style.display=\'none\';' + (inputId === 'asistComandanteGuardia' ? 'app._asistEscribio();' : '');
          return '<div data-n="'+app._esc(per.nombre||'')+'" data-c="'+app._esc(per.cedula||'')+'" data-inp="'+inputId+'" data-sug="'+sugId+'" '
            +'onclick="'+_accion+'" '
            +'style="padding:10px 12px;cursor:pointer;border-bottom:1px solid #f0f0f0;font-size:14px;">'+(per.afuera ? 'Agregar “'+app._esc(per.nombre)+'”, que no es de la estación' : app._esc(per.nombre||'')
            +'<span style="color:#555;font-size:12px;margin-left:6px;">CC '+app._esc(per.cedula||'-')+'</span>')+'</div>';
        }).join('');
        sug.style.display = 'block';
      } catch(e) { if(sug) sug.style.display='none'; }
    }, 350);
  },

  _renderEncargadosDomingo() {
    const lista = this._asistEncargados || [], cont = document.getElementById('asistEncargadosLista'), cuenta = document.getElementById('asistEncargadosCuenta');
    if (cuenta) cuenta.textContent = lista.length + '/8';
    if (cont) cont.innerHTML = lista.length ? lista.map((nombre, i) => '<span class="asi-enc"><span>' + app._esc(nombre) + '</span><button type="button" data-i="' + i + '" onclick="app._quitarEncargadoDomingo(Number(this.dataset.i))" aria-label="Quitar a ' + app._esc(nombre) + '">×</button></span>').join('')
      : '<span style="font-size:14px;color:#3d4850;">Todavía no hay encargados.</span>';
  },

  _agregarEncargadoDomingo(nombre) {
    const limpio = String(nombre || '').trim().toUpperCase().replace(/\s+/g, ' ').slice(0, 80), lista = this._asistEncargados;
    if (!limpio) return;
    if (lista.some(x => this._normNombre(x) === this._normNombre(limpio))) { this.toast('Ese encargado ya está agregado', 'info'); return; }
    if (lista.length >= 8) { this.toast('Máximo 8 encargados por domingo', 'error'); return; }
    lista.push(limpio);
    this._asistEscribio();
    this._renderEncargadosDomingo();
  },

  _quitarEncargadoDomingo(indice) {
    if (!(indice >= 0 && indice < this._asistEncargados.length)) return;
    this._asistEncargados.splice(indice, 1);
    this._asistEscribio();
    this._renderEncargadosDomingo();
  },

  // Tipo, tema, lugar, guardia o encargados: también es un cambio por guardar.
  _asistEscribio() { if (!this._asistCargada) return; this._asistDirty = true; this._asistCambio(); },

  // ── Editar actividad (admin) ──────────────────────────────────────────────
  // ══ EDITAR ACTIVIDAD COMPLETA (admin): texto + personal + fotos + recursos ══
  async editarActividad(id) {
    this.toast('Cargando actividad...','info');
    try {
      const resp = await fetch(URL_BACKEND,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},
        body:JSON.stringify({accion:'obtenerActividad',id})});
      const data = await resp.json();
      if (!data.ok) throw new Error(data.error||'Error al cargar');
      const a = data.actividad;
      // Estado de edición (separado del flujo de "crear" para no romperlo)
      this._eaId = id;
      this._eaPersonal = (a.personal||[]).map(p => ({ nombre:p.nombre, cedula:p.cedula||'', rango:p.rango||'BOMBERO', telefono:p.telefono||'', esEncargado:!!p.esEncargado, horasPropias:p.horasPropias }));
      this._eaMinAntes = Math.round((Number(a.duracion) || 0) * 60);
      this._eaRecursos = (a.recursos||[]).map(r => ({ tipo:r.tipo||'', codigo:r.codigo||'', responsable:r.responsable||'', responsableCedula:r.responsableCedula||'' }));
      this._eaFotosNuevas = { inicio:null, medio:null, fin:null, f4:null, f5:null, f6:null };  // null = no cambiada
      this._eaFotosActuales = { inicio:a.fotoInicio||'', medio:a.fotoMedio||'', fin:a.fotoFin||'', f4:a.fotoF4||'', f5:a.fotoF5||'', f6:a.fotoF6||'' };
      const tipos = ['Acompañamiento','Capacitación','Entrenamiento','Simulacro','Inspección','Jornada comunitaria','Pernotar','Bomberitos Junior','Arreglos / Reparaciones (institución)','Mantenimiento','Otra'];
      const esc = (s) => app._esc(s);
      const fotoSlot = (k, lbl, src) =>
        '<div style="text-align:center;">'
        + '<div style="font-size:10px;color:#666;">'+lbl+'</div>'
        + '<div id="_eaFotoPrev'+k+'" style="width:90px;height:90px;border-radius:8px;border:1px solid #ddd;background:#f5f5f5 center/cover no-repeat;display:flex;align-items:center;justify-content:center;overflow:hidden;">'
        + (src ? '<img src="'+esc(src)+'" style="width:100%;height:100%;object-fit:cover;">' : '<span style="font-size:22px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="14" r="4"/></svg></span>')
        + '</div>'
        + '<label style="display:block;margin-top:4px;font-size:11px;color:#1a5276;cursor:pointer;text-decoration:underline;">Cambiar'
        +   '<input type="file" accept="image/*" style="display:none;" onchange="app._eaCargarFoto(\''+k+'\',this)"></label>'
        + '</div>';

      const modal = document.createElement('div');
      modal.id = '_editActModal';
      modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.6);z-index:9999;overflow-y:auto;padding:16px;';
      modal.className = 'cbvi-modal-js';   // v6.11: sin esto ninguna regla CSS lo alcanza
      modal.innerHTML = '<div style="background:#fff;border-radius:16px;padding:20px;max-width:440px;margin:auto;">'
        +'<div style="font-weight:700;font-size:16px;color:#1a5276;margin-bottom:14px;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="m4 20 4-1 11-11-3-3L5 16zM14 7l3 3"/></svg> Editar Actividad</div>'
        +'<label style="font-size:12px;font-weight:700;">Tipo</label>'
        +'<select id="_eaT" style="width:100%;padding:9px;border:1px solid #ddd;border-radius:8px;font-size:14px;margin-bottom:10px;box-sizing:border-box;">'+[a.tipo].filter(t=>t&&!tipos.includes(t)).concat(tipos).map(t=>'<option value="'+esc(t)+'"'+(a.tipo===t?' selected':'')+'>'+esc(t)+'</option>').join('')+'</select>'
        +'<label style="font-size:12px;font-weight:700;">Descripción</label>'
        +'<input type="text" id="_eaD" value="'+esc(a.descripcion)+'" style="width:100%;padding:9px;border:1px solid #ddd;border-radius:8px;font-size:14px;margin-bottom:10px;box-sizing:border-box;">'
        +'<label style="font-size:12px;font-weight:700;">Fecha</label>'
        +'<input type="date" id="_eaF" value="'+String(a.fecha||"").substring(0,10)+'" style="width:100%;padding:9px;border:1px solid #ddd;border-radius:8px;font-size:14px;margin-bottom:10px;box-sizing:border-box;">'
        +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">'
        +'<div><label style="font-size:12px;font-weight:700;">Hora inicio</label><input type="time" id="_eaHI" oninput="app._eaPintarDuracion()" value="'+esc(a.horaInicio||"")+'" style="width:100%;padding:8px;border:1px solid #ddd;border-radius:8px;box-sizing:border-box;"></div>'
        +'<div><label style="font-size:12px;font-weight:700;">Hora fin</label><input type="time" id="_eaHF" oninput="app._eaPintarDuracion()" value="'+esc(a.horaFin||"")+'" style="width:100%;padding:8px;border:1px solid #ddd;border-radius:8px;box-sizing:border-box;"></div>'
        +'</div><p id="_eaDur" class="act-cuenta" role="status"></p>'
        +'<label style="font-size:12px;font-weight:700;">Lugar</label>'
        +'<input type="text" id="_eaL" value="'+esc(a.lugar)+'" style="width:100%;padding:9px;border:1px solid #ddd;border-radius:8px;font-size:14px;margin-bottom:10px;box-sizing:border-box;">'
        +'<label style="font-size:12px;font-weight:700;">Modalidad</label>'
        +'<select id="_eaMod" style="width:100%;padding:9px;border:1px solid #ddd;border-radius:8px;font-size:14px;margin-bottom:10px;box-sizing:border-box;">'
        +  '<option value="Voluntaria"'+(a.modalidad!=='Paga'?' selected':'')+'> Voluntaria</option>'
        +  '<option value="Paga"'+(a.modalidad==='Paga'?' selected':'')+'> Paga (contratada)</option>'
        +'</select>'
        +'<label style="font-size:12px;font-weight:700;">Novedades</label>'
        +'<textarea id="_eaN" rows="2" style="width:100%;padding:9px;border:1px solid #ddd;border-radius:8px;font-size:14px;margin-bottom:14px;box-sizing:border-box;">'+esc(a.novedades||"")+'</textarea>'
        // ── PERSONAL ──
        +'<div style="border-top:1px solid #eee;padding-top:10px;margin-bottom:6px;font-weight:700;font-size:13px;color:#1a5276;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c.7-4 3-6 6-6s5.3 2 6 6M15 15c3 0 5 2 5.5 5"/></svg> Personal asistente</div>'
        +'<div id="_eaPersonalLista" style="margin-bottom:6px;"></div>'
        +'<div style="position:relative;margin-bottom:14px;">'
        +'<input type="text" id="_eaBuscarPersonal" placeholder="Escribir nombre para agregar..." autocomplete="off" oninput="app._eaBuscarPersonal(this.value)" style="width:100%;padding:9px;border:1px solid #1e8449;border-radius:8px;font-size:14px;box-sizing:border-box;">'
        +'<div id="_eaSugerencias" style="display:none;position:absolute;top:100%;left:0;right:0;background:#fff;border:1px solid #ddd;border-radius:8px;z-index:100;box-shadow:0 4px 12px rgba(0,0,0,.15);max-height:180px;overflow-y:auto;"></div>'
        +'</div>'
        // ── FOTOS ──
        +'<div style="border-top:1px solid #eee;padding-top:10px;margin-bottom:6px;font-weight:700;font-size:13px;color:#1a5276;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="14" r="4"/></svg> Fotos (hasta 6)</div>'
        +'<div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap;justify-content:center;">'
        + fotoSlot('inicio','Foto 1',a.fotoInicio||'')
        + fotoSlot('medio','Foto 2',a.fotoMedio||'')
        + fotoSlot('fin','Foto 3',a.fotoFin||'')
        + fotoSlot('f4','Foto 4',a.fotoF4||'')
        + fotoSlot('f5','Foto 5',a.fotoF5||'')
        + fotoSlot('f6','Foto 6',a.fotoF6||'')
        +'</div>'
        // ── RECURSOS ──
        +'<div style="border-top:1px solid #eee;padding-top:10px;margin-bottom:6px;font-weight:700;font-size:13px;color:#1a5276;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><path d="M7 4h4M9 4v3"/></svg> Recursos / Vehículos</div>'
        +'<div id="_eaRecursosLista" style="margin-bottom:6px;"></div>'
        +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px;">'
        /* v6.09: era un campo de texto libre mientras que al CREAR la actividad
           es una lista desplegable. Editar daba un formulario peor que crear, y
           encima el tipo escrito a mano no cruzaba con el de la lista ("Ambulancia"
           vs "ambulancia" vs "AMBULANCIA" = tres vehículos distintos en la hoja).
           v6.10: la lista pasó a ser VEHICULOS_CBVI (única fuente, ver su
           definición) en vez de repetir acá una tercera copia de las opciones. */
        +'<select id="_eaRecTipo" style="padding:8px;border:1px solid #ddd;border-radius:8px;font-size:13px;box-sizing:border-box;">'
        +  '<option value="">Tipo de vehículo...</option>'
        +  app._flotaIndicativos().concat(['Otro'])
             .map(v => '<option value="'+app._esc(v)+'">'+app._esc(v)+'</option>').join('')
        +'</select>'
        +'<input type="text" id="_eaRecCodigo" placeholder="Código/Placa" style="padding:8px;border:1px solid #ddd;border-radius:8px;font-size:13px;box-sizing:border-box;">'
        +'</div>'
        /* v6.09: acá NO había autocompletado de ninguna clase (ni list= ni
           oninput=), así que el maquinista se escribía a mano y su cédula se
           guardaba siempre vacía. Mismo patrón que el resto: wrapper con
           position:relative + caja de sugerencias + _buscarAsistCampo. */
        +'<div style="position:relative;margin-bottom:6px;">'
        +'<input type="text" id="_eaRecResp" placeholder="Maquinista / Responsable (escriba la inicial)" autocomplete="off"'
        +' oninput="app._buscarAsistCampo(\'_eaRecResp\',\'_eaRecRespSug\',this.value)"'
        +' style="width:100%;padding:8px;border:1px solid #ddd;border-radius:8px;font-size:13px;box-sizing:border-box;">'
        +'<div id="_eaRecRespSug" style="display:none;position:absolute;top:100%;left:0;right:0;background:#fff;border:1px solid #ddd;border-radius:8px;z-index:100;box-shadow:0 4px 8px rgba(0,0,0,.1);max-height:150px;overflow-y:auto;"></div>'
        +'</div>'
        +'<button onclick="app._eaAgregarRecurso()" style="width:100%;padding:9px;background:#eef5fb;color:#1a5276;border:1px dashed #1a5276;border-radius:8px;font-weight:700;cursor:pointer;margin-bottom:14px;">+ Agregar vehículo</button>'
        // ── BOTONES ──
        +'<div style="display:flex;gap:10px;">'
        +'<button id="_eaCancel" style="flex:1;padding:12px;background:#f5f5f5;color:#333;border:none;border-radius:8px;font-weight:700;cursor:pointer;">Cancelar</button>'
        +'<button id="_eaGuard" style="flex:1;padding:12px;background:#1a5276;color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M4 3h13l3 3v15H4zM8 3v6h8V3M8 21v-7h8v7"/></svg> Guardar</button>'
        +'</div></div>';
      document.body.appendChild(modal);
      this._eaPintarDuracion();
      this._eaRenderRecursos();

      this._h24Montar(modal);
      modal.querySelector('#_eaCancel').onclick = () => { app._cerrarModalJS(modal); this._eaLimpiar(); };
      modal.querySelector('#_eaGuard').onclick = async () => {
        await this._conBloqueo(modal.querySelector('#_eaGuard'), 'Guardando...', async () => {
        if (!this._h24Bien(modal)) return;
        const _pwdEA = await this._obtenerPwdAdmin('🔐 Contraseña admin');
        if (!_pwdEA) return;
        this.toast('⏳ Guardando cambios...','info');
        try {
          const payload = { accion:'actualizarActividad', id,
            tipo:document.getElementById('_eaT').value,
            descripcion:document.getElementById('_eaD').value,
            fecha:document.getElementById('_eaF').value,
            horaInicio:document.getElementById('_eaHI').value,
            horaFin:document.getElementById('_eaHF').value,
            lugar:document.getElementById('_eaL').value,
            novedades:document.getElementById('_eaN').value,
            modalidad:document.getElementById('_eaMod').value,
            personal:this._eaPersonal.map(p => Object.assign({}, p, { horasPropias: this._horasPropiasDe(p, this._eaMin) })),
            recursos:this._eaRecursos,
            adminEmail:this.usuario.email, adminPassword:this._adminPwdSession };
          // solo enviar las fotos que cambiaron
          if (this._eaFotosNuevas.inicio) payload.fotoInicioNueva = this._eaFotosNuevas.inicio;
          if (this._eaFotosNuevas.medio)  payload.fotoMedioNueva  = this._eaFotosNuevas.medio;
          if (this._eaFotosNuevas.fin)    payload.fotoFinNueva    = this._eaFotosNuevas.fin;
          if (this._eaFotosNuevas.f4)     payload.fotoF4Nueva     = this._eaFotosNuevas.f4;
          if (this._eaFotosNuevas.f5)     payload.fotoF5Nueva     = this._eaFotosNuevas.f5;
          if (this._eaFotosNuevas.f6)     payload.fotoF6Nueva     = this._eaFotosNuevas.f6;
          const r=await fetch(URL_BACKEND,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload)});
          const d=await r.json();
          if(!d.ok)throw new Error(d.error);
          app._cerrarModalJS(modal);
          this._eaLimpiar();
          this.toast(d.fotosFaltaron ? 'Se guardó, pero faltaron ' + d.fotosFaltaron + ' fotos: súbalas otra vez' : 'Actividad actualizada', d.fotosFaltaron ? 'error' : 'exito');
          setTimeout(()=>this.cargarListaActividades(),800);
        }catch(e){this.toast('Error: '+e.message,'error');}
        });
      };
    }catch(e){this.toast('Error: '+e.message,'error');}
  },

  _eaLimpiar() {
    this._eaId=null; this._eaPersonal=null; this._eaRecursos=null;
    this._eaFotosNuevas=null; this._eaFotosActuales=null;
  },

  async _eaCargarFoto(tipo, input) {
    const file = input.files && input.files[0];
    if (!file) return;
    const prev = document.getElementById('_eaFotoPrev'+tipo);
    if (prev) prev.innerHTML = '<span style="font-size:11px;color:#999;">...</span>';
    try {
      const dataUrl = await this.comprimirImagen(file, 1280, 0.7);
      this._eaFotosNuevas[tipo] = dataUrl;
      if (prev) prev.innerHTML = '<img src="'+dataUrl+'" style="width:100%;height:100%;object-fit:cover;">';
    } catch(e) {
      if (prev) prev.innerHTML = '<span style="font-size:11px;color:#c00;">Error</span>';
    }
  },

  _eaRenderPersonal() {
    const cont = document.getElementById('_eaPersonalLista');
    if (cont) cont.innerHTML = this._eaPersonal.map((p, i) => this._filaPersona(p, i, this._eaMin, '_eaToggleEncargado', '_eaTiempo', '_eaQuitarPersonal')).join('') || '<p class="act-cuenta">Sin personal: agregue a alguien.</p>';
  },

  _eaTiempo(i, v) { this._eaPersonal[i].horasPropias = v === '' ? '' : +v; },

  _eaPintarDuracion() {
    const v = id => document.getElementById(id).value, m = this._eaMin = this._minutosActividad(v('_eaHI'), v('_eaHF')), antes = this._eaMinAntes;
    document.getElementById('_eaDur').textContent = (m ? 'Dura ' + this._textoDuracion(m) + '. ' : 'Sin horas no se cuentan a nadie. ') + this._punto(this._rangoHoras(v('_eaHI'), v('_eaHF'))) + (antes && antes !== m ? ' Antes eran ' + this._textoDuracion(antes) + '.' : '');
    this._eaRenderPersonal();
  },

  _eaToggleEncargado(i) {
    this._eaPersonal.forEach((p,k)=>p.esEncargado=(k===i?!p.esEncargado:false));
    this._eaRenderPersonal();
  },

  _eaQuitarPersonal(i) { this._eaPersonal.splice(i,1); this._eaRenderPersonal(); },

  _eaBuscarPersonal(q) {
    clearTimeout(this._eaBuscarTimer);
    const sug = document.getElementById('_eaSugerencias');
    if (!sug) return;
    if (!q || q.trim().length < 1) { sug.style.display='none'; return; }
    sug.innerHTML = '<div style="padding:8px 12px;color:#999;font-size:13px;">Buscando...</div>'; sug.style.display='block';
    this._eaBuscarTimer = setTimeout(async () => {
      try {
        const resp = await fetch(URL_BACKEND,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({accion:'buscarPersonalCBVI',q:q.trim()})});
        const data = await resp.json();
        if (!data.ok || !data.resultados.length) { sug.innerHTML='<div class="empty-state empty-compact" style="padding:8px 12px;color:#999;font-size:12px;"><svg class="empty-art" viewBox="0 0 128 96" aria-hidden="true" focusable="false"><use href="#empty-search" xlink:href="#empty-search" xmlns:xlink="http://www.w3.org/1999/xlink"></use></svg>Sin resultados</div>'; return; }
        this._eaHallados = data.resultados;
        sug.innerHTML = data.resultados.map((per, i) =>
          '<div role="button" tabindex="0" data-i="'+i+'" onclick="app._eaAddPersonal(app._eaHallados[+this.dataset.i])" style="min-height:44px;box-sizing:border-box;padding:11px 12px;cursor:pointer;border-bottom:1px solid #f0f0f0;font-size:13px;"><strong>'+app._esc(per.nombre||'')+'</strong> <span style="color:#666;font-size:12px;">CC: '+app._esc(per.cedula||'-')+'</span></div>'
        ).join('');
        sug.style.display='block';
      } catch(e) { sug.style.display='none'; }
    }, 400);
  },

  _eaAddPersonal(p) {
    document.getElementById('_eaSugerencias').style.display='none';
    document.getElementById('_eaBuscarPersonal').value='';
    if (this._eaPersonal.some(x => this._mismaPersona(x, p))) { this.toast(p.nombre+' ya está','error'); return; }
    this._eaPersonal.push({ nombre:p.nombre, cedula:p.cedula||'', rango:p.rango||'BOMBERO', telefono:p.telefono||'', esEncargado:false });
    this._eaRenderPersonal();
  },

  _eaRenderRecursos() {
    const cont = document.getElementById('_eaRecursosLista');
    if (!cont) return;
    if (!this._eaRecursos.length) { cont.innerHTML = '<div class="empty-state empty-compact" style="color:#999;font-size:12px;text-align:center;padding:6px;"><svg class="empty-art" viewBox="0 0 128 96" aria-hidden="true" focusable="false"><use href="#empty-vehicle" xlink:href="#empty-vehicle" xmlns:xlink="http://www.w3.org/1999/xlink"></use></svg>Sin vehículos</div>'; return; }
    cont.innerHTML = this._eaRecursos.map((r,i) =>
      '<div style="display:flex;align-items:center;justify-content:space-between;padding:6px 8px;background:#f8f8f8;border-radius:8px;margin-bottom:4px;">'
      +'<div style="font-size:13px;"><strong>'+app._esc(r.tipo||'-')+'</strong>'+(r.codigo?' ('+app._esc(r.codigo)+')':'')+(r.responsable?'<div style="font-size:11px;color:#666;">'+app._esc(r.responsable)+'</div>':'')+'</div>'
      +'<button data-i="'+i+'" onclick="app._eaQuitarRecurso(+this.dataset.i)" style="background:none;border:none;color:#c00;font-size:16px;cursor:pointer;">&#x2715;</button>'
      +'</div>'
    ).join('');
  },

  _eaAgregarRecurso() {
    const elT = document.getElementById('_eaRecTipo');
    const elC = document.getElementById('_eaRecCodigo');
    const elR = document.getElementById('_eaRecResp');
    const tipo = (elT && elT.value||'').trim();
    const codigo = (elC && elC.value||'').trim();
    const resp = (elR && elR.value||'').toUpperCase().trim();
    if (!tipo) { this.toast('Elige el tipo de vehículo','error'); return; }
    // v6.09: mismas dos mejoras que al crear — la cédula sale del autocompletado
    // (antes iba SIEMPRE vacía) y no se deja meter dos veces la misma unidad.
    const ced = (elR && elR.dataset && elR.dataset.ced || '').trim();
    const yaEsta = this._eaRecursos.some(r =>
      String(r.tipo||'').toUpperCase() === tipo.toUpperCase() &&
      String(r.codigo||'').toUpperCase() === codigo.toUpperCase());
    if (yaEsta) { this.toast('Ese vehículo ya está en la lista','error'); return; }
    const responsable = this._nombreParaActividad(resp, this._eaPersonal, ced);
    if (responsable === null) return;
    this._eaRecursos.push({ tipo, codigo, responsable, responsableCedula:ced });
    if (elT) elT.value='';
    if (elC) elC.value='';
    if (elR) { elR.value=''; elR.dataset.ced=''; }
    const sug = document.getElementById('_eaRecRespSug');
    if (sug) sug.style.display='none';
    this._eaRenderRecursos();
  },

  _eaQuitarRecurso(i) { this._eaRecursos.splice(i,1); this._eaRenderRecursos(); },

  // ── Editar domingo (admin) ────────────────────────────────────────────────
  // v6.89: corregir abre la misma pantalla del registro. Había dos editores: con dos toques se abría doble y se guardaba el de abajo.
  editarDomingo(fecha) { return this.abrirAsistencia(fecha); },

  // Cédula normalizada a solo dígitos — equivalente en el front de _cedKey del
  // backend. "1.121.720.941" y "1121720941" son la misma persona.
  _cedDigitos(x) { return String(x == null ? '' : x).replace(/\D/g, ''); },






  // ── Asistencia solo admin ─────────────────────────────────────────────────
  async abrirAsistencia(fecha) {
    if (!this.esAdmin()) {
      this.toast('Solo los administradores pueden registrar asistencia','error');
      return;
    }
    if (this.pantallaActual !== 'pantallaAsistencia') this.irA('pantallaAsistencia'); else window.scrollTo(0, 0);
    const campo = document.getElementById('asistFecha'), pend = await this._asistBorradoresLeer();
    campo.max = this._edanHoy().fecha;
    // Por defecto: lo que tenía a medias, o el domingo más reciente (el calendario vacío era la causa de las fechas equivocadas).
    const nueva = fecha || (this._asistPorGuardar() && this._asistCargada) || Object.keys(pend).sort((a, b) => pend[b].ts - pend[a].ts)[0] || this._domingoReciente();
    if (nueva === this._asistCargada && this._asistPorGuardar()) { campo.value = nueva; return; }
    campo.value = nueva;
    this._renderEncargadosDomingo();
    await this.cargarListaAsistencia(true);
  },

  _domingoReciente() {
    const d = new Date(), p = n => String(n).padStart(2, '0');
    d.setDate(d.getDate() - d.getDay());
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  },

  _asistRegistros: {},
  _asistEncargados: [],
  _asistFotos: {},
  _asistFotosYa: {},

  _asistPintarFotos() {
    const caja = document.getElementById('asistFotos');
    if (!caja) return;
    caja.innerHTML = Object.entries({ inicio: 'Inicio', medio: 'Intermedio', fin: 'Final', f4: 'Foto 4', f5: 'Foto 5', f6: 'Foto 6' }).map(([k, t]) => {
      const nueva = this._asistFotos[k], src = nueva || this._asistFotosYa[k];
      return '<label class="asi-foto' + (nueva ? ' nueva' : '') + '">' + (src ? '<img alt="" src="' + app._esc(src) + '">' : '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"><path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="14" r="4"/></svg>')
        + '<span>' + t + (nueva ? ': por subir' : src ? ': guardada' : '') + '</span><input type="file" accept="image/*" data-k="' + k + '" onchange="app._fotoAsistencia(this.dataset.k,this)"></label>';
    }).join('');
  },

  async _fotoAsistencia(tipo, input) {
    const file = input.files && input.files[0], fecha = this._asistCargada;
    if (!file) return;
    if (!fecha) { input.value = ''; this.toast('Espere a que cargue la lista de ese domingo', 'error'); return; }
    let foto;
    try { foto = await this.comprimirImagen(file, 1280, 0.7); } catch (e) { input.value = ''; this.toast('No se pudo leer esa foto. Intente con otra.', 'error'); return; }
    if (fecha !== this._asistCargada) return;   // cambió de domingo mientras se leía
    this._asistFotos[tipo] = foto;
    this._asistGuardarBorrador();
    this._asistPintarFotos();
  },


  // ═══════════════ v6.67: EDAN — Evaluación de Daños y Análisis de Necesidades ═══════════════
  /* PLAN-20261102-01. Sección APARTE del reporte de incidente (Jeferson: «no mezclar»): nada
     de esto toca las pantallas, el guardado ni el envío de reportes de incidente. Lo
     único que hace con los reportes es LEER DB.listarReportes() para "Copiar datos de un
     incidente" (copia de valores; el reporte no se modifica ni se vuelve a guardar).
     Sin señal: borrador (se guarda solo en el teléfono, nunca se envía solo) → pendiente
     (el bombero tocó "Guardar EDAN") → enviado (SOLO con data.ok === true del servidor).
     El ID lo crea el teléfono; el servidor ignora un rev igual o menor (reintento seguro). */
  _edan: null,
  _edanPaso: 1,
  _edanSucio: false,

  _edanNuevoId() {
    const abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const b = new Uint8Array(12);
    (window.crypto || crypto).getRandomValues(b);
    return 'EDAN-' + Array.from(b, x => abc[x % 36]).join('');
  },

  _edanHoy() {
    const d = new Date(); const p = n => String(n).padStart(2, '0');
    return { fecha: d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()), hora: p(d.getHours()) + ':' + p(d.getMinutes()) };
  },

  _edanVacio() {
    const u = this.usuario || {}; const h = this._edanHoy(); const ahora = new Date().toISOString();
    return {
      id: this._edanNuevoId(), rev: 0, base: 0, sellos: [], estado: 'borrador',
      fecha: h.fecha, hora: h.hora, tipoEvento: '', eventoOtro: '',
      departamento: 'Guainía', municipio: 'Inírida', sector: '', direccion: '', referencia: '', gps: '', consecutivoIncidente: '',
      descripcion: '', magnitud: '', heridos: 0, muertos: 0, desaparecidos: 0, familiasAfectadas: 0, personasAfectadas: 0,
      vivUrbAveriadas: 0, vivUrbDestruidas: 0, vivRurAveriadas: 0, vivRurDestruidas: 0,
      observaciones: '', elaboradoPor: u.nombreCompleto || u.nombre || '', cargo: u.grado || '',
      entidad: 'Cuerpo de Bomberos Voluntarios de Inírida',
      secciones: { fechaEvento: '', zonas: [], secundarios: [], salud: [], vias: [], edificaciones: {}, telecom: {}, servicios: {}, transporte: {}, agro: {}, comercio: {} },
      necesidades: [], personas: [], hogares: [], fotos: [],
      emailRegistrador: u.email || '', creadoLocal: ahora, actualizadoLocal: ahora
    };
  },

  // Completa un EDAN traído del servidor o de una versión vieja (nunca falta una sección).
  _edanNormalizar(e) {
    const base = this._edanVacio();
    const o = Object.assign({}, base, e || {});
    o.secciones = Object.assign({}, base.secciones, (e && e.secciones && typeof e.secciones === 'object') ? e.secciones : {});
    ['zonas', 'secundarios', 'salud', 'vias'].forEach(k => { if (!Array.isArray(o.secciones[k])) o.secciones[k] = []; });
    ['edificaciones', 'telecom', 'servicios', 'transporte', 'agro', 'comercio'].forEach(k => {
      if (!o.secciones[k] || typeof o.secciones[k] !== 'object' || Array.isArray(o.secciones[k])) o.secciones[k] = {};
    });
    if (!Array.isArray(o.necesidades)) o.necesidades = [];
    if (!Array.isArray(o.personas)) o.personas = [];
    o.personas = o.personas.map(p => this._edanNormalizarPersona(p));  // v6.68
    o.hogares = (Array.isArray(o.hogares) ? o.hogares : []).filter(x => x && typeof x === 'object').map(x => this._edanNormalizarHogar(x));
    this._edanAsegurarHogares(o);
    // v6.69: fotos. Del servidor llegan en secciones.fotos; en el teléfono viven en e.fotos.
    const fuente = Array.isArray(e && e.fotos) ? e.fotos : (Array.isArray(o.secciones.fotos) ? o.secciones.fotos : []);
    o.fotos = fuente.filter(x => x && (x.data || x.url)).slice(0, 12).map(x => {
      const r = { seccion: ['evento', 'vivienda', 'lineas'].indexOf(x.seccion) !== -1 ? x.seccion : 'evento', nota: String(x.nota || '') };
      if (x.data) r.data = x.data; else r.url = x.url;
      return r;
    });
    delete o.secciones.fotos;
    return o;
  },

  // Solo claves simples: bloquea __proto__/constructor (el backend filtra lo mismo).
  _edanRutaOk(ruta) {
    const p = String(ruta || '').split('.');
    return p.length > 0 && p.every(k => /^[A-Za-z0-9]+$/.test(k) && k !== 'constructor' && k !== 'prototype');
  },
  _edanGet(ruta) {
    if (!this._edan || !this._edanRutaOk(ruta)) return undefined;
    return String(ruta).split('.').reduce((o, k) => (o == null ? undefined : o[k]), this._edan);
  },
  _edanSet(ruta, valor) {
    if (!this._edan || !this._edanRutaOk(ruta)) return;
    const p = String(ruta).split('.');
    let o = this._edan;
    for (let i = 0; i < p.length - 1; i++) {
      if (o[p[i]] == null || typeof o[p[i]] !== 'object') o[p[i]] = /^\d+$/.test(p[i + 1]) ? [] : {};
      o = o[p[i]];
    }
    o[p[p.length - 1]] = valor;
  },
  // Tope 1.000.000 para conteos (personas, viviendas); los campos en pesos pasan max = 1e12.
  _edanNumero(v, max) { const n = Math.floor(Number(String(v == null ? '' : v).replace(/[^0-9]/g, ''))); return (isFinite(n) && n > 0) ? Math.min(n, max || 1000000) : 0; },
  // Con decimales (hectáreas): "2,5" y "2.5" son dos y medio; "1.500" son mil quinientas.
  _edanDecimal(v) {
    let s = String(v == null ? '' : v).replace(/[^0-9.,]/g, '');
    if (/^[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, '');
    const n = Math.round(Number(s.replace(',', '.')) * 100) / 100;
    return isFinite(n) && n > 0 ? Math.min(n, 1000000) : 0;
  },
  /* En un teléfono compartido cada cuenta ve solo lo suyo: el censo trae documentos y datos de salud de familias. El administrador ve todo. */
  _edanMio(e) { const de = String((e && e.emailRegistrador) || '').toLowerCase(); return !de || this.esAdmin() || de === String((this.usuario || {}).email || '').toLowerCase(); },

  // ── Lista ──
  // sinReintento = la llama el propio envío de pendientes (si no, se llamarían una a la otra sin parar).
  async cargarListaEDAN(sinReintento) {
    if (!document.getElementById('edanLista')) return;
    const locales = async () => { try { return await DB.listarEDAN(); } catch (e) { console.warn('EDAN local:', e); return []; } };
    const hay = navigator.onLine && !!this.usuario, antes = await locales();
    this._edanPintarLista(antes, this._edanServidor || [], hay ? 'buscando' : 'sinred');
    if (!hay) return;
    let d = null;
    try { d = await this._pedir({ accion: 'listarEDAN' }, 45000); } catch (e) { console.warn('listarEDAN:', e); }
    const ok = !!d && d.ok === true && Array.isArray(d.edan);
    if (ok) this._edanServidor = d.edan;
    if (this.pantallaActual === 'pantallaEDAN') this._edanPintarLista(await locales(), this._edanServidor || [], ok ? 'ok' : 'error');
    if (sinReintento !== true && antes.some(e => e.estado === 'pendiente')) this.sincronizarEDANPendientes(true).catch(() => {});
  },

  _edanTitulo(e) {
    if (!e) return 'EDAN';
    if (e.tipoEvento === 'Otro') return e.eventoOtro ? 'Otro: ' + e.eventoOtro : 'Otro evento';
    return e.tipoEvento || 'Sin tipo de evento';
  },

  // estado: 'buscando' | 'ok' | 'error' | 'sinred'. Decir "no hay" cuando no se pudo preguntar hacía empezar otro EDAN del mismo evento.
  _edanPintarLista(locales, servidor, estado) {
    const cont = document.getElementById('edanLista');
    if (!cont) return;
    const esc = v => this._esc(v), admin = this.esAdmin(), alla = {};
    (servidor || []).forEach(e => { if (e && e.id) alla[e.id] = e; });
    const mios = (locales || []).filter(e => this._edanMio(e)), ajenos = (locales || []).length - mios.length - (locales || []).filter(e => !this._edanMio(e) && e.estado === 'enviado').length;
    const filas = mios.map(l => {
      const s = alla[l.id]; delete alla[l.id];
      return { l, s, e: l.estado === 'enviado' && s && Number(s.rev) > Number(l.rev) ? s : l };   // de lo ya enviado se muestra lo más nuevo
    }).concat(Object.keys(alla).map(id => ({ l: null, s: alla[id], e: alla[id] })));
    const nota = estado === 'buscando' ? '<p class="edan-ayuda" role="status">Buscando en el servidor…</p>'
      : estado === 'error' ? '<div class="edan-aviso-lista"><p>No se pudo consultar el servidor. Puede haber evaluaciones que aquí no se ven.</p><button type="button" class="edan-btn-sec" onclick="app.cargarListaEDAN()">Volver a consultar</button></div>'
        : estado === 'sinred' ? '<div class="edan-aviso-lista"><p>Sin internet: solo se ven las que están en este teléfono.</p></div>' : '';
    const deOtros = ajenos ? '<p class="edan-ayuda">En este teléfono hay ' + ajenos + (ajenos === 1 ? ' EDAN' : ' EDAN') + ' sin enviar de otra cuenta. Se envía cuando esa persona o un administrador entre aquí.</p>' : '';
    if (!filas.length) {
      cont.innerHTML = nota + (nota ? '' : '<div class="edan-vacio">Aún no hay evaluaciones. Inicie una con "Nuevo EDAN".</div>') + deOtros;
      return;
    }
    const ETQ = { borrador: ['Borrador', 'edan-est-borrador'], pendiente: ['Pendiente de envío', 'edan-est-pendiente'], enviado: ['Enviado', 'edan-est-enviado'], servidor: ['En el servidor', 'edan-est-enviado'] };
    cont.innerHTML = nota + filas.map(({ l, s, e }) => {
      const est = ETQ[l ? l.estado || 'borrador' : 'servidor'] || ETQ.borrador, enviado = !l || l.estado === 'enviado', rev = l ? Number(l.rev) || 0 : 1, id = encodeURIComponent(e.id);
      const lugar = [e.municipio, e.sector].filter(Boolean).join(' · ') || 'Sin ubicación', nuncaEnviado = !!l && l.estado === 'borrador' && !rev;
      const nCenso = (Array.isArray(e.personas) && e.personas.length) || Number(e.numPersonas) || 0;  // v6.68
      const fotos = l && l.estado === 'enviado' ? (l.fotos || []).filter(f => f && f.data).length : 0;
      const seFue = !!l && (!!l.eliminado || (l.estado === 'enviado' && estado === 'ok' && !s)), decidir = !!l && !!l.conflicto && !seFue;
      const aviso = seFue ? 'Ya no aparece en el servidor. Puede que el administrador lo haya eliminado.'
        : decidir ? 'Otro teléfono guardó cambios en este EDAN. Falta decidir qué se deja.'
          : l && l.estado === 'pendiente' && l.rechazo ? 'El servidor no lo aceptó: ' + l.rechazo
            : l && l.estado === 'borrador' && rev ? (s && l.base != null && Number(s.rev) > Number(l.base) && !(l.sellos || []).length ? 'Otro teléfono ya guardó cambios. ' : '') + 'Tiene cambios sin enviar: ábralo y toque "Guardar EDAN".'
              : fotos ? fotos + (fotos === 1 ? ' foto sin subir.' : ' fotos sin subir.') : '';
      const boton = (texto, fn, clase) => '<button type="button" class="' + (clase || 'edan-btn-sec') + '" data-id="' + id + '" onclick="app.' + fn + '">' + texto + '</button>', ID = 'decodeURIComponent(this.dataset.id)';
      return '<div class="edan-fila">'
        + '<div class="edan-fila-cab"><strong>' + esc(this._edanTitulo(e)) + '</strong><span class="edan-est ' + est[1] + '">' + esc(est[0]) + '</span></div>'
        + '<div class="edan-fila-sub">' + esc(lugar) + '</div>'
        + '<div class="edan-fila-sub">' + esc(e.fecha || '') + (e.hora ? ' · ' + esc(e.hora) : '') + (admin && e.elaboradoPor ? ' · ' + esc(e.elaboradoPor) : '') + (nCenso ? ' · RUFE: ' + nCenso + ' persona(s)' : '') + '</div>'
        + (aviso ? '<div class="edan-fila-aviso">' + esc(aviso) + '</div>' : '')
        + '<div class="edan-fila-acc">'
        + (decidir ? boton('Decidir', '_edanResolver(' + ID + ',this)', 'edan-btn-pri') : l && !seFue && (l.estado === 'pendiente' || fotos) ? boton('Enviar ahora', '_edanEnviarAhora(' + ID + ',this)', 'edan-btn-pri') : '')
        + boton('Abrir', 'abrirEDAN(' + ID + ',this)', decidir || fotos || (l && l.estado === 'pendiente') ? '' : 'edan-btn-pri')
        + boton('Imprimir', '_imprimirEDAN(' + ID + ')') + (nCenso ? boton('RUFE', '_imprimirCensoEDAN(' + ID + ', true)') : '')
        + (nuncaEnviado ? boton('Descartar', '_edanDescartarBorrador(' + ID + ',this)') : seFue ? boton('Quitar de aquí', '_edanQuitar(' + ID + ')')
          : l && l.estado === 'borrador' ? boton('Descartar mis cambios', '_edanDescartarBorrador(' + ID + ',this)') : '')
        + (admin && !nuncaEnviado && !seFue ? boton('Eliminar', 'eliminarEDAN(' + ID + ', this)', 'edan-btn-peligro') : '')
        + '</div></div>';
    }).join('') + deOtros;
  },

  // ── Abrir / nuevo ──
  nuevoEDAN() { this._edanMostrar(this._edanVacio(), 1); },

  // Pone un EDAN en pantalla, siempre con las mismas cosas cerradas.
  _edanMostrar(e, paso) {
    clearTimeout(this._edanTimer);
    this._edan = e; this._edanPaso = paso || 1; this._edanSucio = false; this._edanPasosAbiertos = false;
    this._edanPersonaAbierta = -1; this._edanHogarAbierto = 0; this._edanFamAbierta = 0; this._edanBuscado = '';
    if (this.pantallaActual === 'pantallaEDANForm') { this._edanRender(); window.scrollTo(0, 0); } else this.irA('pantallaEDANForm');
  },

  // Un segundo toque bajaba otra copia y reemplazaba lo que ya se estaba escribiendo.
  async abrirEDAN(id, btn) {
    if (this._edanAbriendo) return;
    this._edanAbriendo = true;
    try { await this._conBloqueo(btn, 'Abriendo…', () => this._edanAbrir(id)); } finally { this._edanAbriendo = false; }
  },

  async _edanAbrir(id) {
    let e = null, d = null, error = '';
    try { e = await DB.obtenerEDAN(id); } catch (x) {}
    if (e && !this._edanMio(e)) { this.toast('Ese EDAN es de otra cuenta.', 'error'); return; }
    if (!e && !navigator.onLine) { this.toast('Sin señal: este EDAN está en el servidor. Ábralo cuando tenga conexión.', 'error'); return; }
    // De lo ya enviado manda el servidor: la copia del teléfono puede ser vieja y no trae el censo.
    if ((!e || e.estado === 'enviado' || e.censoFuera) && navigator.onLine) {
      try { d = await this._pedir({ accion: 'obtenerEDAN', id }, 60000); error = d && d.ok === true && d.edan ? '' : (d && d.error) || 'No se pudo abrir'; }
      catch (x) { error = 'No hubo respuesta del servidor'; }
    }
    const alla = error ? null : d && d.edan;
    if (e && d && (d.eliminado || d.error === 'No encontrado')) { await this._edanSeFue(e); return; }
    if (!e && !alla) { this.toast('No se pudo abrir: ' + error, 'error'); return; }
    if (alla && (!e || e.estado === 'enviado')) e = await this._edanAdoptar(alla, e);
    else if (alla) { Object.assign(e, this._edanCensoDe(alla)); e.censoFuera = false; }
    else if (error && e.censoFuera) this.toast('No se pudo bajar el censo: ' + error + '. Puede editar lo demás.', 'error');
    if (e.estado === 'enviado' && e.base == null) e.base = Number(e.rev) || 0;
    this._edanMostrar(this._edanNormalizar(e), e.estado === 'borrador' ? e.pasoLocal : 1);
  },

  /* Lo del servidor pasa a ser la copia de este teléfono, sin el censo (D4). Devuelve el EDAN completo para usarlo en memoria.
     Las fotos que aún no han subido se conservan. */
  async _edanAdoptar(alla, local) {
    const e = this._edanNormalizar(alla);
    e.estado = 'enviado'; e.base = Number(e.rev) || 0; e.sellos = []; e.censoFuera = false;
    e.conflicto = false; e.rechazo = ''; e.eliminado = false;
    e.fotos = e.fotos.concat(((local && local.fotos) || []).filter(f => f && f.data)).slice(0, 12);
    try { await DB.guardarEDAN(this._edanQuitarCensoLocal(JSON.parse(JSON.stringify(e)))); } catch (x) { console.warn('EDAN local:', x); }
    return e;
  },

  async _edanSeFue(e) {
    const quitar = await this._confirmarAsync('<b>Este EDAN ya no está en el servidor</b><br><br>' + this._esc([this._edanTitulo(e), e.fecha, e.sector].filter(Boolean).join(' · '))
      + '<br><br>Puede que el administrador lo haya eliminado. Desde este teléfono ya no se puede enviar.', 'Quitarlo de aquí', 'Ahora no');
    try {
      if (quitar) { await DB.eliminarEDANLocal(e.id); this.toast('Se quitó de este teléfono', 'info'); }
      else { e.eliminado = true; await DB.guardarEDAN(e); }
    } catch (x) { this.toast('Error: ' + x.message, 'error'); }
    this.cargarListaEDAN(true);
  },
  async _edanQuitar(id) { const e = await DB.obtenerEDAN(id).catch(() => null); if (e) await this._edanSeFue(e); },

  async _edanDescartarBorrador(id, btn) {
    const e = await DB.obtenerEDAN(id).catch(() => null);
    if (!e) return;
    if (!(Number(e.rev) > 0)) {
      if (!(await this.confirmar('Descartar borrador', 'Este EDAN nunca se envió. Se borrará solo de este teléfono.'))) return;
      try { await DB.eliminarEDANLocal(id); this.toast('Borrador descartado', 'exito'); } catch (x) { this.toast('Error: ' + x.message, 'error'); }
      this.cargarListaEDAN(true);
      return;
    }
    if (!navigator.onLine) { this.toast('Necesita señal: antes de borrar lo suyo hay que comprobar que el EDAN está en el servidor.', 'error'); return; }
    if (!(await this.confirmar('Descartar mis cambios', 'Se borra lo que cambió en este teléfono. El EDAN queda como está en el servidor.'))) return;
    await this._conBloqueo(btn, 'Descartando…', async () => {
      const d = await this._pedir({ accion: 'obtenerEDAN', id }, 60000).catch(() => null);
      if (d && d.ok === true && d.edan) { await this._edanAdoptar(d.edan); this.toast('Cambios descartados', 'exito'); }
      else if (d && d.eliminado) await this._edanSeFue(e);
      else this.toast('No se descartó nada: ' + ((d && d.error) || 'no hubo respuesta del servidor') + '. Lo suyo sigue en este teléfono.', 'error');
    });
    this.cargarListaEDAN(true);
  },

  // ── Guardado local ──
  _edanTocado() {
    if (!this._edan) return;
    this._edanSucio = true;
    this._edan.estado = 'borrador';
    clearTimeout(this._edanTimer);
    this._edanTimer = setTimeout(() => { this._edanGuardarBorrador(); }, 700);
  },

  // Devuelve false si el teléfono no pudo guardar (casi siempre, sin espacio).
  async _edanGuardarBorrador() {
    clearTimeout(this._edanTimer);
    if (!this._edan || !this._edanSucio) return true;
    this._edanSucio = false;
    this._edan.actualizadoLocal = new Date().toISOString();
    this._edan.pasoLocal = this._edanPaso;
    try { await DB.guardarEDAN(JSON.parse(JSON.stringify(this._edan))); this._edanSinEspacio = false; return true; }
    catch (e) {
      this._edanSucio = true; console.warn('EDAN borrador:', e);
      if (!this._edanSinEspacio) this.toast('Este teléfono no pudo guardar el EDAN. Puede que no tenga espacio: no salga sin enviarlo.', 'error');
      this._edanSinEspacio = true;
      return false;
    }
  },

  // Al salir del formulario no se pierde nada: lo escrito queda como borrador.
  // Devuelve false si hay que quedarse en el formulario.
  async _edanSalir() {
    if (!this._edan) return true;
    const habiaCambios = this._edanSucio;
    if (!(await this._edanGuardarBorrador())) return !(await this._confirmarAsync('<b>Este teléfono no pudo guardar el EDAN</b><br><br>Si sale, se pierde lo último que escribió. Libere espacio o envíelo ahora.', 'Seguir aquí', 'Salir y perderlo'));
    if (habiaCambios || this._edan.estado === 'borrador' && Number(this._edan.rev) > 0) {
      this.toast('El EDAN quedó como borrador en este teléfono. Toque "Guardar EDAN" para enviarlo.', 'info');
    }
    return true;
  },

  _edanVolverALista() {
    if (this.pilaPantallas[this.pilaPantallas.length - 1] === 'pantallaEDAN') this.pilaPantallas.pop();
    this._yendoAtras = true;
    this.irA('pantallaEDAN', true);
  },

  async guardarEDAN(btn) {
    if (!this._edan) return;
    const e = this._edan;
    const falta = [];
    if (!e.fecha) falta.push('fecha');
    if (!e.tipoEvento) falta.push('tipo de evento');
    if (e.tipoEvento === 'Otro' && !String(e.eventoOtro || '').trim()) falta.push('cuál evento');
    if (!String(e.municipio || '').trim()) falta.push('municipio');
    this._edanLimpiar(e);
    // v6.68: el orden por familia fija el Nº del formato.
    e.personas.sort((a, b) => (this._edanNumero(a.familia) || 1) - (this._edanNumero(b.familia) || 1));
    this._edanAsegurarHogares(e);
    if (e.personas.length && !(e.secciones && e.secciones.avisoDatos)) {
      this.toast('Falta marcar que se informó al jefe de hogar sobre el uso de los datos (paso 8).', 'error');
      this._edanPersonaAbierta = -1;
      this._edanIrPaso(8);
      return;
    }
    if (falta.length) {
      this.toast('Falta: ' + falta.join(', ') + '. Complete el paso 1.', 'error');
      this._edanIrPaso(1);
      return;
    }
    await this._conBloqueo(btn, 'Guardando…', async () => {
      const otro = await this._edanParecido(e);
      if (otro && !(await this._confirmarAsync('<b>Ya hay un EDAN de ese día y ese evento:</b><br><br>' + this._esc([this._edanTitulo(otro), otro.fecha, otro.sector].filter(Boolean).join(' · '))
        + (otro.elaboradoPor ? '<br>Lo hizo ' + this._esc(otro.elaboradoPor) + '.' : '') + '<br><br>Cada evento lleva un solo EDAN, que se abre y se actualiza.', 'Es otro evento, guardarlo', 'Es el mismo'))) {
        this._edanSucio = true;
        await this._edanGuardarBorrador();
        this.toast('No se envió. Quedó como borrador: abra el otro EDAN desde la lista.', 'info');
        return;
      }
      e.rev = (Number(e.rev) || 0) + 1;
      e.estado = 'pendiente';
      e.conflicto = false; e.rechazo = '';
      e.sello = this._edanNuevoId();
      e.sellos = (Array.isArray(e.sellos) ? e.sellos : []).concat(e.sello).slice(-20);
      e.actualizadoLocal = new Date().toISOString();
      clearTimeout(this._edanTimer);
      this._edanSucio = false;
      const copia = JSON.parse(JSON.stringify(e));
      try { await DB.guardarEDAN(copia); }
      catch (err) { this.toast('No se pudo guardar en el teléfono: ' + err.message, 'error'); return; }
      const guardado = 'Quedó guardado en este teléfono y se enviará solo cuando haya señal. No lo haga otra vez.';
      const nuevas = (e.fotos || []).filter(f => f.data).length;
      this._rechazoEDAN = '';
      await this._ventanaEnvio({ titulo: 'Subiendo el EDAN…', nota: nuevas ? 'Lleva ' + nuevas + (nuevas === 1 ? ' foto' : ' fotos') + ': puede tardar.' : '',
        alSeguir: r => this.toast(r.ok ? 'EDAN recibido' : 'El EDAN sigue pendiente. Se enviará al volver la señal.', r.ok ? 'exito' : 'error'),
        tarea: async () => {
          if (navigator.onLine && await this.sincronizarEDAN(copia)) return { ok: true, titulo: 'EDAN recibido', texto: [this._edanTitulo(e)] };
          if (this._rechazoEDAN) return { ok: false, titulo: 'El servidor no lo aceptó', texto: [this._rechazoEDAN, 'Quedó guardado en este teléfono. Avísele al administrador.'] };
          return { ok: false, titulo: navigator.onLine ? 'Todavía no se pudo enviar' : 'Sin internet', texto: [guardado] };
        } });
      this._edan = null;
      this._edanVolverALista();
    });
  },

  /* Quita las filas que se abrieron y nunca se llenaron. */
  _edanLimpiar(e) {
    const s = e.secciones || {}, conDatos = x => !!x && Object.keys(x).some(k => typeof x[k] === 'string' ? x[k].trim() : x[k]);
    ['zonas', 'secundarios', 'salud', 'vias'].forEach(k => { if (Array.isArray(s[k])) s[k] = s[k].filter(conDatos); });
    e.necesidades = (e.necesidades || []).filter(conDatos);
    (e.hogares || []).forEach(x => ['cultivos', 'animales'].forEach(k => { x[k] = x[k].filter(conDatos); }));
    e.personas = this._edanPersonasUtiles(e);
  },

  /* Sin las personas que nunca se llenaron. Si una familia ya tiene datos de su vivienda pero ningún nombre, se conserva
     un renglón: borrarlo borraría también la vivienda. Revisión avisa que falta el nombre. */
  _edanPersonasUtiles(e) {
    const con = p => !!p && ['nombres', 'apellidos', 'numDoc', 'edad', 'fechaNac', 'genero', 'telefono', 'tipoDoc', 'etnia', 'estadoSalud'].some(k => { const v = p[k]; return v !== '' && v != null && String(v).trim() !== ''; }), fam = p => this._edanNumero(p && p.familia) || 1;
    const listas = new Set((e.personas || []).filter(con).map(fam)), conVivienda = f => (e.hogares || []).some(x => x.familia === f && this._edanHogarConDatos(x));
    return (e.personas || []).filter(p => { if (con(p)) return true; if (!p || listas.has(fam(p)) || !conVivienda(fam(p))) return false; listas.add(fam(p)); return true; });
  },

  /* Otro EDAN del mismo día, evento y sector. Solo se busca al enviar uno nuevo; si algo falla, no detiene el envío. */
  async _edanParecido(e) {
    if (Number(e.rev) > 0) return null;
    let lista = this._edanServidor || [];
    try { lista = (await DB.listarEDAN()).concat(lista); } catch (x) {}
    const n = v => this._normFuerte(v || '');
    return lista.find(x => x && x.id !== e.id && x.fecha === e.fecha && x.tipoEvento === e.tipoEvento && n(x.eventoOtro) === n(e.eventoOtro) && n(x.municipio) === n(e.municipio)
      && (!n(x.sector) || !n(e.sector) || n(x.sector) === n(e.sector))) || null;
  },

  _edanLeerGPS(texto) {
    const p = String(texto || '').split(/[,;]\s*|\s+/).filter(Boolean).map(Number);
    if (p.length !== 2 || p.some(isNaN)) return null;
    const c = this._corregirCoords(p[0], p[1]);
    return Math.abs(c[0]) <= 90 && Math.abs(c[1]) <= 180 ? [c[0], c[1]] : null;
  },

  _edanSumaZonas(e, k) { return ((e.secciones || {}).zonas || []).reduce((t, z) => t + this._edanNumero(z && z[k]), 0); },

  /* Pura. Lo que falta o no cuadra. No impide guardar. campo + valor = se corrige con un toque. */
  _edanRevisar(e, hoy) {
    const n = v => this._edanNumero(v), hay = v => !!String(v || '').trim(), s = e.secciones || {}, lista = [];
    const a = (paso, t, campo, valor) => lista.push({ paso, t, campo, valor });
    const fEvento = (s.fechaEvento || e.fecha); if (fEvento && fEvento > hoy) a(1, 'La fecha del evento todavía no ha llegado.');
    if (!hay(e.sector) && !hay(e.direccion) && !hay(e.gps)) a(1, 'No dice en qué lugar fue: falta el sector, la dirección o el punto en el mapa.');
    if (hay(e.gps) && !this._edanLeerGPS(e.gps)) a(1, 'Las coordenadas están mal escritas. Márquelas en el mapa.');
    if (!hay(e.elaboradoPor)) a(1, 'Falta el nombre de quien lo diligencia.');
    if (!hay(e.descripcion)) a(2, 'Falta contar qué pasó.');
    const censo = e.personas || [], familias = new Set(censo.map(p => n(p.familia) || 1)).size;
    [['personasAfectadas', 'personas', censo.length], ['familiasAfectadas', 'familias', familias]].forEach(([campo, que, enCenso]) => {
      const zonas = this._edanSumaZonas(e, que), mayor = Math.max(zonas, enCenso);
      if (mayor > n(e[campo])) a(3, (zonas >= enCenso ? 'Las zonas suman ' : 'En el censo hay ') + mayor + ' ' + que + ' y aquí hay ' + n(e[campo]) + '.', campo, mayor);
    });
    if (n(e.familiasAfectadas) > n(e.personasAfectadas)) a(3, 'Hay más familias que personas afectadas.');
    const victimas = n(e.heridos) + n(e.muertos) + n(e.desaparecidos);
    if (victimas > n(e.personasAfectadas)) a(3, 'Heridos, muertos y desaparecidos suman ' + victimas + ', más que las personas afectadas.');
    const viv = this._edanSumaZonas(e, 'viviendas');
    if (viv && !(n(e.vivUrbAveriadas) + n(e.vivUrbDestruidas) + n(e.vivRurAveriadas) + n(e.vivRurDestruidas))) a(4, 'Las zonas suman ' + viv + ' viviendas y no anotó ninguna averiada ni destruida.');
    this._EDAN_CAT.servicios.forEach(([k, t]) => { const x = (s.servicios || {})[k]; if (x && x.estado === 'Sin daño' && (n(x.familiasSin) || n(x.personasSin))) a(5, t + ' dice "Sin daño" pero hay gente sin servicio.'); });
    const docs = {};
    censo.forEach(p => { const d = String((p && p.numDoc) || '').replace(/[^0-9A-Za-z]/g, '').toUpperCase(); if (d) docs[d] = (docs[d] || 0) + 1; });
    Object.keys(docs).filter(d => docs[d] > 1).forEach(d => a(8, 'El documento ' + d + ' está en ' + docs[d] + ' personas.'));
    if (censo.some(p => p && p.fechaNac && this._edanEdad(p.fechaNac, hoy) === '')) a(8, 'Hay una fecha de nacimiento que no puede ser.');
    const casas = {};
    (censo.length ? this._edanFamilias(censo) : []).forEach(f => {
      const gente = f.idx.map(i => censo[i]), jefes = gente.filter(p => p.parentesco === 'Jefe de hogar').length, x = (e.hogares || []).find(y => y.familia === f.familia) || {};
      const sinNombre = gente.filter(p => !hay(p.nombres) && !hay(p.apellidos)).length;
      if (!gente.some(p => hay(p.nombres) || hay(p.apellidos))) a(8, 'La familia ' + f.familia + ' no tiene el nombre de nadie.');
      else if (sinNombre) a(8, 'En la familia ' + f.familia + ' hay ' + sinNombre + ' persona(s) sin nombre.');
      else if (jefes !== 1) a(8, 'La familia ' + f.familia + (jefes ? ' tiene ' + jefes + ' jefes de hogar: debe ser uno.' : ' no tiene jefe de hogar.'));
      const falta = [['zona', 'si es urbano o rural'], ['tipoBien', 'el tipo de bien'], ['estado', 'el estado'], ['tenencia', 'la tenencia']].filter(c => !hay(x[c[0]])).map(c => c[1]);
      if (falta.length) a(8, 'Vivienda de la familia ' + f.familia + ': falta ' + falta.join(', ') + '.');
      const campo = x.tipoBien === 'Vivienda' && { 'URBANO Averiado': 'vivUrbAveriadas', 'URBANO Destruido': 'vivUrbDestruidas', 'RURAL Averiado': 'vivRurAveriadas', 'RURAL Destruido': 'vivRurDestruidas' }[x.zona + ' ' + x.estado];
      if (campo) (casas[campo] = casas[campo] || new Set()).add(hay(x.direccion) ? this._normFuerte(x.sector + ' ' + x.direccion) : f.familia);   // dos familias en la misma casa cuentan una vez
    });
    Object.keys(casas).forEach(c => { if (casas[c].size > n(e[c])) a(4, 'Viviendas ' + (c.indexOf('Urb') > 0 ? 'urbanas ' : 'rurales ') + (/Averiadas$/.test(c) ? 'averiadas' : 'destruidas') + ': en las familias hay ' + casas[c].size + ' y en el paso 4 hay ' + n(e[c]) + '.', c, casas[c].size); });
    (e.necesidades || []).forEach(x => {
      if (hay(x.necesidad) && !n(x.cantidad)) a(7, 'Falta la cantidad de: ' + x.necesidad + '.');
      if (!hay(x.necesidad) && (hay(x.sector) || n(x.cantidad))) a(7, 'Hay una necesidad sin decir qué se necesita.');
    });
    return lista;
  },

  /* paso = solo los de ese paso (con botón para corregir); sin paso = todos (con botón para ir). */
  _edanHtmlAvisos(paso) {
    const l = this._edanRevisar(this._edan, this._edanHoy().fecha).filter(x => !paso || x.paso === paso);
    if (!l.length) return paso ? '' : '<p class="edan-bien">No se encontraron datos que falten o no cuadren.</p>';
    return '<section class="edan-avisos"><h3>Revise ' + (l.length === 1 ? 'esto' : 'estas ' + l.length + ' cosas') + '</h3>' + l.map(x => '<div><p>' + this._esc(x.t) + '</p>'
      + (x.campo ? '<button type="button" data-edan-accion="usarValor" data-ruta="' + x.campo + '" data-valor="' + x.valor + '">Poner ' + x.valor + '</button>'
        : paso ? '' : '<button type="button" data-edan-accion="paso" data-paso="' + x.paso + '">Ir al paso ' + x.paso + '</button>') + '</div>').join('') + '</section>';
  },

  /* Botón "Nuevo EDAN": si hay uno empezado y nunca enviado, ofrece seguirlo. */
  async _edanNuevoOSeguir() {
    let b = null;
    try { b = (await DB.listarEDAN()).filter(x => x.estado === 'borrador' && !(Number(x.rev) > 0)).sort((x, y) => String(y.actualizadoLocal).localeCompare(String(x.actualizadoLocal)))[0]; } catch (e) {}
    if (b && await this._confirmarAsync('<b>Tiene un EDAN sin terminar:</b><br><br>' + this._esc([this._edanTitulo(b), b.fecha, b.sector].filter(Boolean).join(' · '))
      + '<br><br>Si empieza otro, este sigue en la lista.', 'Seguir con ese', 'Empezar otro')) { this.abrirEDAN(b.id); return; }
    this.nuevoEDAN();
  },

  // ── Envío ──
  _edanParaEnvio(e) {
    const CAMPOS = ['id', 'rev', 'fecha', 'hora', 'tipoEvento', 'eventoOtro', 'departamento', 'municipio', 'sector', 'direccion', 'referencia', 'gps',
      'consecutivoIncidente', 'descripcion', 'magnitud', 'heridos', 'muertos', 'desaparecidos', 'familiasAfectadas', 'personasAfectadas',
      'vivUrbAveriadas', 'vivUrbDestruidas', 'vivRurAveriadas', 'vivRurDestruidas', 'observaciones', 'elaboradoPor', 'cargo', 'entidad',
      'secciones', 'necesidades', 'personas', 'hogares', 'fotos', 'sello', 'base', 'sellos'];
    const o = {};
    CAMPOS.forEach(k => { if (e[k] !== undefined) o[k] = e[k]; });
    return JSON.parse(JSON.stringify(o));
  },

  async sincronizarEDAN(e) {
    if (!e || e.estado !== 'pendiente') return false;
    // Candado por id: toque repetido + envío automático a la vez = UNA sola petición.
    this._syncEDANEnCurso = this._syncEDANEnCurso || new Set();
    if (this._syncEDANEnCurso.has(e.id)) return false;
    this._syncEDANEnCurso.add(e.id);
    try {
      const edan = this._edanParaEnvio(e);
      // v6.68: guardarEDAN REEMPLAZA el censo. Si aquí no está (se borró tras un envío), se baja antes.
      if (e.censoFuera) {
        try { const c = await this._edanTraerCenso(e.id); edan.personas = c.personas; if (c.hogares) edan.hogares = c.hogares; else delete edan.hogares; }
        catch (x) { console.warn('censo:', x); return false; }  // sin censo confirmado no se envía
      }
      const resp = await fetch(URL_BACKEND, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ accion: 'guardarEDAN', edan, token: this.config.token || '' }), redirect: 'follow' });
      let data = null;
      try { data = await resp.json(); } catch (x) { return false; }  // sin confirmación → sigue pendiente
      if (!data || data.ok !== true) {
        this._rechazoEDAN = (data && data.error) || 'error desconocido';
        // Lo que respondió el servidor queda anotado en la ficha, para que la lista lo diga sin volver a preguntar.
        const ficha = await DB.obtenerEDAN(e.id).catch(() => null);
        if (ficha && ficha.estado === 'pendiente' && Number(ficha.rev) === Number(edan.rev)) {
          ficha.rechazo = this._rechazoEDAN;
          if (data && data.conflicto) { ficha.conflicto = true; ficha.estado = 'borrador'; }  // deja de reintentar solo: hay que decidir
          if (data && data.eliminado) { ficha.eliminado = true; ficha.estado = 'borrador'; }
          await DB.guardarEDAN(ficha);
        }
        if (!this._avisoEnvio && !(data && (data.conflicto || data.eliminado))) this.toast('El servidor no aceptó el EDAN: ' + this._rechazoEDAN + '. Queda pendiente.', 'error');
        return false;
      }
      // Solo se marca enviado si nadie lo cambió mientras viajaba (mismo rev, sigue pendiente).
      const actual = await DB.obtenerEDAN(e.id);
      if (actual && actual.estado === 'pendiente' && Number(actual.rev) === Number(edan.rev)) {
        // Servidor sin actualizar: guardó todo menos las viviendas. No se borra nada de aquí y se vuelve a mandar después.
        const sinRufe = (edan.hogares || []).length > 0 && data.rufe !== true;
        actual.estado = sinRufe ? 'pendiente' : 'enviado';
        actual.enviadoLocal = new Date().toISOString();
        actual.rechazo = ''; actual.conflicto = false;
        // v6.69: las fotos subidas pasan a ser URL de Drive (se libera el teléfono); las que fallaron siguen y se reintentan.
        if (Array.isArray(data.fotos) && Array.isArray(actual.fotos)) {
          actual.fotos = actual.fotos.map((ft, i) => (data.fotos[i] ? { seccion: ft.seccion, nota: ft.nota || '', url: data.fotos[i] } : ft));
        }
        if (Number(data.fotosFallidas) > 0) this.toast('⚠️ ' + data.fotosFallidas + ' foto(s) del EDAN no se pudieron guardar en Drive. Ábralo y toque "Enviar ahora" para reintentar.', 'error');
        if (sinRufe) {
          actual.rev = Number(actual.rev) + 1;
          await DB.guardarEDAN(actual);
          this._rechazoEDAN = 'Falta actualizar el servidor para recibir los datos de vivienda de las familias.';
          if (!this._avisoEnvio) this.toast(this._rechazoEDAN + ' El EDAN queda pendiente.', 'error');
          return false;
        }
        actual.numPersonas = (edan.personas || []).length;
        actual.censoFuera = actual.numPersonas > 0;
        actual.personas = []; actual.hogares = [];
        actual.base = Number(actual.rev) || 0; actual.sellos = [];   // desde aquí, otro cambio parte de esta revisión
        await DB.guardarEDAN(actual);
      }
      return true;
    } catch (err) {
      console.warn('sincronizarEDAN:', err);
      return false;
    } finally {
      this._syncEDANEnCurso.delete(e.id);
    }
  },

  async sincronizarEDANPendientes(silencioso = false) {
    if (!navigator.onLine || !this.usuario) return 0;
    let lista = [];
    try { lista = (await DB.listarEDAN()).filter(e => e.estado === 'pendiente'); } catch (e) { return 0; }
    let ok = 0;
    for (const e of lista) { if (await this.sincronizarEDAN(e)) ok++; }
    if (!silencioso && ok) this.toast('✅ ' + ok + ' EDAN enviado(s)', 'exito');
    if (ok && this.pantallaActual === 'pantallaEDAN') this.cargarListaEDAN(true);
    return ok;
  },

  // Botón "Enviar ahora": reintenta uno pendiente, o vuelve a subir uno con fotos que no entraron a Drive.
  async _edanEnviarAhora(id, btn) {
    if (!navigator.onLine) { this.toast('Sin señal: se enviará solo cuando haya conexión.', 'error'); return; }
    await this._conBloqueo(btn, 'Enviando…', async () => {
      let e = await DB.obtenerEDAN(id).catch(() => null);
      if (!e) return;
      if (e.estado === 'enviado' && (e.fotos || []).some(f => f && f.data)) { e.estado = 'pendiente'; e.rev = (Number(e.rev) || 0) + 1; e.sello = this._edanNuevoId(); e.sellos = (e.sellos || []).concat(e.sello).slice(-20); await DB.guardarEDAN(e); }
      const ok = await this.sincronizarEDAN(await DB.obtenerEDAN(id));
      this.toast(ok ? '✅ EDAN enviado' : 'No se pudo enviar ahora: ' + (this._rechazoEDAN || 'sin respuesta') + '. Sigue pendiente.', ok ? 'exito' : 'error');
    });
    this.cargarListaEDAN(true);
  },

  // Dos teléfonos cambiaron el mismo EDAN. El usuario decide: quedarse con el del servidor o volver a poner el suyo encima.
  async _edanResolver(id, btn) {
    const e = await DB.obtenerEDAN(id).catch(() => null);
    if (!e) return;
    if (!navigator.onLine) { this.toast('Necesita señal para ver lo que guardó el otro teléfono.', 'error'); return; }
    const mio = await this._confirmarAsync('<b>Otro teléfono cambió este EDAN</b><br><br>Puede quedarse con lo del servidor (pierde lo que cambió aquí) o volver a guardar lo suyo encima de lo del otro.',
      'Guardar lo mío encima', 'Usar lo del servidor');
    await this._conBloqueo(btn, mio ? 'Guardando…' : 'Trayendo…', async () => {
      const d = await this._pedir({ accion: 'obtenerEDAN', id }, 60000).catch(() => null);
      if (d && d.eliminado) { await this._edanSeFue(e); return; }
      if (!d || d.ok !== true || !d.edan) { this.toast('No hubo respuesta del servidor. Lo suyo sigue aquí.', 'error'); return; }
      if (!mio) { await this._edanAdoptar(d.edan); this.toast('Ahora tiene lo del servidor', 'exito'); return; }
      const rev = Number(d.edan.rev) || 0;
      e.base = rev; e.conflicto = false; e.rechazo = ''; e.estado = 'pendiente'; e.rev = rev + 1;
      e.sello = this._edanNuevoId(); e.sellos = (e.sellos || []).concat(e.sello).slice(-20);
      await DB.guardarEDAN(e);
      const ok = await this.sincronizarEDAN(await DB.obtenerEDAN(id));
      this.toast(ok ? '✅ Se guardó lo suyo' : 'No se pudo: ' + (this._rechazoEDAN || 'sin respuesta'), ok ? 'exito' : 'error');
    });
    this.cargarListaEDAN(true);
  },

  // ── Borrar (solo admin, con contraseña, dentro del bloqueo) ──
  async eliminarEDAN(id, btn) {
    if (!this.esAdmin()) { this.toast('Solo el administrador puede eliminar un EDAN.', 'error'); return; }
    let e = null;
    try { e = await DB.obtenerEDAN(id); } catch (x) {}
    if (!e) e = (this._edanServidor || []).find(x => x.id === id) || { id };
    this._confirmarAccion('¿Eliminar el EDAN "' + this._esc(this._edanTitulo(e)) + '"? Se borra del servidor y de este teléfono.', () => {
      this._conBloqueo(btn, 'Eliminando…', async () => {
        try {
          const pwd = await this._obtenerPwdAdmin('🔐 Contraseña de administrador');
          if (!pwd) return;
          const r = await fetch(URL_BACKEND, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({ accion: 'eliminarEDAN', id, adminEmail: this.usuario.email, adminPassword: this._adminPwdSession }) });
          const d = await r.json();
          if (!d || d.ok !== true) {
            if (d && /autoriz/i.test(String(d.error || ''))) this._olvidarPwdAdmin();
            throw new Error((d && d.error) || 'No se pudo eliminar');
          }
          try { await DB.eliminarEDANLocal(id); } catch (x) {}
          this._edanServidor = (this._edanServidor || []).filter(x => x.id !== id);
          this.toast('✅ EDAN eliminado', 'exito');
          this.cargarListaEDAN();
        } catch (err) { this.toast('Error: ' + err.message, 'error'); }
      });
    });
  },

  // ── Formulario por pasos ──
  _EDAN_PASOS: ['Datos generales', 'Evento', 'Afectación humana', 'Vivienda y edificaciones', 'Líneas vitales', 'Sector productivo', 'Necesidades', 'Familias (RUFE)', 'Revisión'],

  _edanIrPaso(n) {
    if (!this._edan) return;
    n = Math.max(1, Math.min(this._EDAN_PASOS.length, Number(n) || 1));
    this._edanPasosAbiertos = false;
    if (n === 2 && !this._edan.secciones.zonas.length) this._edan.secciones.zonas.push(this._EDAN_PLANTILLAS.zonas());
    if (n === 3) [['personasAfectadas', 'personas'], ['familiasAfectadas', 'familias']].forEach(([campo, que]) => {   // ya se contó por zonas: no se pide otra vez
      const suma = this._edanSumaZonas(this._edan, que);
      if (suma && !this._edanNumero(this._edan[campo])) { this._edan[campo] = suma; this._edanTocado(); }
    });
    if (n === this._EDAN_PASOS.length) this._edanLimpiar(this._edan);
    this._edanGuardarBorrador();
    this._edanPaso = n;
    this._edanRender();
    window.scrollTo(0, 0);
  },

  _edanSiguiente(btn) {
    if (this._edanPaso >= this._EDAN_PASOS.length) return this.guardarEDAN(btn);
    this._edanIrPaso(this._edanPaso + 1);
  },

  _edanInstalarEventos() {
    const c = document.getElementById('edanFormCuerpo');
    if (!c || c.dataset.listo === '1') return;
    c.dataset.listo = '1';
    const onCambio = (ev) => {
      const el = ev.target && ev.target.closest ? ev.target.closest('[data-edan]') : null;
      if (!el || !this._edan) return;
      let v;
      if (el.type === 'checkbox') v = !!el.checked;
      else if (el.dataset.tipo === 'num') v = this._edanNumero(el.value, Number(el.dataset.max) || 0);
      else if (el.dataset.tipo === 'dec') v = this._edanDecimal(el.value);
      else if (el.dataset.tipo === 'edad') { const s = String(el.value || '').replace(/[^0-9]/g, ''); v = s === '' ? '' : Math.min(120, Number(s)); }
      else v = el.value;
      this._edanSet(el.dataset.edan, v);
      this._edanTocado();
      const nac = /^personas\.(\d+)\.fechaNac$/.exec(el.dataset.edan);
      if (nac) {   // la edad sale de la fecha de nacimiento
        const edad = this._edanEdad(v, this._edan.fecha || this._edanHoy().fecha), casilla = c.querySelector('[data-edan="personas.' + nac[1] + '.edad"]');
        if (edad !== '') this._edanSet('personas.' + nac[1] + '.edad', edad);
        if (casilla) { if (edad !== '') casilla.value = edad; casilla.readOnly = edad !== ''; }
      }
      if (el.dataset.edan === 'tipoEvento') {
        const w = document.getElementById('edanEventoOtroWrap');
        if (w) w.style.display = v === 'Otro' ? '' : 'none';
      }
      if (el.dataset.recalc) this._edanPintarTotalesZonas();
      if (el.dataset.rerender && ev.type === 'change') this._edanRender();
    };
    const info = document.getElementById('edanPasoInfo');
    if (info && info.dataset.listo !== '1') { info.dataset.listo = '1'; info.addEventListener('click', (ev) => { const b = ev.target.closest && ev.target.closest('[data-edan-accion]'); if (b && this._edan) { ev.preventDefault(); this._edanAccion(b); } }); }
    c.addEventListener('input', onCambio);
    c.addEventListener('change', onCambio);
    c.addEventListener('change', (ev) => {  // v6.69: foto elegida o tomada con la cámara
      const inp = ev.target;
      if (!inp || !inp.dataset || !inp.dataset.edanFoto || !inp.files || !inp.files[0]) return;
      this._edanAgregarFoto(inp.dataset.edanFoto, inp.files[0]);
      inp.value = '';
    });
    c.addEventListener('click', (ev) => {
      const b = ev.target && ev.target.closest ? ev.target.closest('[data-edan-accion]') : null;
      if (!b || !this._edan) return;
      ev.preventDefault();
      this._edanAccion(b);
    });
  },

  _EDAN_PLANTILLAS: {
    zonas: () => ({ sector: '', viviendas: 0, familias: 0, personas: 0 }),
    secundarios: () => ({ evento: '', barrios: '', riesgo: '' }),
    salud: () => ({ nombre: '', servicio: '', destruido: false, averiado: false, zonaImpacto: false, sinAcceso: false, emergenciaInterna: false }),
    vias: () => ({ tramo: '', estado: '', pasoMaquina: '', comentario: '' }),
    necesidades: () => ({ sector: '', necesidad: '', cantidad: 0, unidad: '', equipos: '', costo: 0 })
  },

  _edanLista(nombre) {
    if (nombre === 'necesidades') return this._edan.necesidades;
    return this._edan.secciones[nombre];
  },

  _edanAccion(b) {
    const acc = b.dataset.edanAccion;
    const ruta = b.dataset.ruta;
    if (acc === 'mas' || acc === 'menos') {
      const n = Math.max(0, Math.min(1000000, (this._edanNumero(this._edanGet(ruta)) || 0) + (acc === 'mas' ? 1 : -1)));
      this._edanSet(ruta, n);
      const inp = b.parentNode && b.parentNode.querySelector('input');
      if (inp) inp.value = n;
      this._edanTocado();
      if (b.dataset.recalc) this._edanPintarTotalesZonas();
    } else if (acc === 'opcion') {
      const actual = this._edanGet(ruta) || '';
      const nuevo = actual === b.dataset.valor ? '' : b.dataset.valor;  // tocar el activo = "No evaluado"
      this._edanSet(ruta, nuevo);
      const grupo = b.closest('.edan-seg');
      if (grupo) grupo.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.valor === nuevo && nuevo !== '' ? 'true' : 'false'));
      const lbl = grupo && grupo.parentNode && grupo.parentNode.querySelector('.edan-seg-actual');
      if (lbl) lbl.textContent = nuevo || 'No evaluado';
      this._edanTocado();
    } else if (acc === 'agregar') {
      const nombre = b.dataset.lista; const lista = this._edanLista(nombre); const pl = this._EDAN_PLANTILLAS[nombre];
      if (!lista || !pl) return;
      if (lista.length >= 60) { this.toast('Máximo 60 filas.', 'error'); return; }
      lista.push(pl());
      this._edanTocado(); this._edanRender();
    } else if (acc === 'quitar') {
      const lista = this._edanLista(b.dataset.lista); const i = Number(b.dataset.i);
      if (!lista || !(i >= 0) || i >= lista.length) return;
      lista.splice(i, 1);
      this._edanTocado(); this._edanRender();
    } else if (acc === 'sugerencia') {
      const lista = this._edan.necesidades;
      if (lista.length >= 60) { this.toast('Máximo 60 necesidades.', 'error'); return; }
      const n = this._EDAN_PLANTILLAS.necesidades(); n.necesidad = b.dataset.texto || ''; n.sector = b.dataset.sector || '';
      lista.push(n);
      this._edanTocado(); this._edanRender();
    } else if (acc === 'gps') {
      this._edanCapturarGPS(b);
    } else if (acc === 'mapa') {
      this._abrirMapaPin({ guia: 'Mueva el mapa hasta que la <b>punta del pin rojo</b> quede en el lugar del evento.', nombre: 'Marcar el lugar del evento en el mapa', inicio: this._edanLeerGPS(this._edan.gps),
        usar: (lat, lng) => { this._edanSet('gps', lat.toFixed(6) + ',' + lng.toFixed(6)); this._edanTocado(); this._edanRender(); } });
    } else if (acc === 'usarValor') {
      this._edanSet(ruta, this._edanNumero(b.dataset.valor));
      this._edanTocado(); this._edanRender();
    } else if (acc === 'copiar') {
      this._edanElegirIncidente();
    } else if (acc === 'pasos') {
      this._edanPasosAbiertos = !this._edanPasosAbiertos;
      this._edanRender();
    } else if (acc === 'paso') {
      this._edanIrPaso(Number(b.dataset.paso));
    } else if (['familia', 'personaFam', 'persona', 'personaCerrar', 'quitarPersona', 'imprimirCenso', 'csvCenso', 'hogar', 'hogarCerrar', 'filaHogar', 'quitarFilaHogar', 'imprimirRufe'].indexOf(acc) !== -1) {
      this._edanAccionCenso(b, acc);
    } else if (acc === 'quitarFoto') {
      this._edanQuitarFoto(Number(b.dataset.i));
    } else if (acc === 'imprimir') {
      this._edanGuardarBorrador().then(() => {});
      this._imprimirEDAN(this._edan.id);
    }
  },

  _edanCapturarGPS(btn) {
    if (!navigator.geolocation) { this.toast('GPS no disponible en este teléfono. Escriba la ubicación a mano.', 'error'); return; }
    if (btn) { btn.disabled = true; btn.textContent = 'Buscando ubicación…'; }
    const fin = () => { if (btn) { btn.disabled = false; btn.textContent = 'Capturar GPS'; } };
    navigator.geolocation.getCurrentPosition((pos) => {
      fin();
      if (!this._edan) return;
      const txt = pos.coords.latitude.toFixed(6) + ',' + pos.coords.longitude.toFixed(6);
      this._edanSet('gps', txt);
      const inp = document.getElementById('edan_gps');
      if (inp) inp.value = txt;
      this._edanTocado();
      this.toast('Ubicación capturada (±' + Math.round(pos.coords.accuracy || 0) + ' m)', 'exito');
    }, () => {
      fin();
      this.toast('No se pudo obtener la ubicación. Intente al aire libre o escríbala a mano.', 'error');
    }, { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 });
  },

  // ── Copiar datos de un incidente (SOLO LECTURA del reporte) ──
  async _edanElegirIncidente() {
    let reps = [];
    try { reps = await DB.listarReportes(); } catch (e) {}
    if (!reps.length) { this.toast('No hay incidentes guardados en este teléfono.', 'info'); return; }
    reps = reps.slice(0, 40);
    this._edanIncidentesTmp = reps;
    const esc = v => this._esc(v);
    const modal = document.createElement('div');
    modal.className = 'cbvi-modal-js';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.55);z-index:9999;display:flex;align-items:flex-end;justify-content:center;padding:12px;';
    modal.innerHTML = '<div class="edan-modal"><h3>Copiar datos de un incidente</h3>'
      + '<p class="edan-ayuda">Se copian ubicación, tipo y cifras de personas y viviendas. El reporte no cambia. Revise y corrija todo.</p>'
      + '<div class="edan-modal-lista">' + reps.map((r, i) => {
        const tipos = (Array.isArray(r.clasificacion) ? r.clasificacion : []).slice(0, 2).join(', ') || 'Sin clasificar';
        const fecha = String(r.fechaCreacion || r.fecha || '').substring(0, 10);
        return '<button type="button" class="edan-modal-item" data-i="' + i + '"><strong>' + esc(r.consecutivo || 'Sin consecutivo') + ' · ' + esc(tipos) + '</strong>'
          + '<small>' + esc(fecha) + (r.barrio ? ' · ' + esc(r.barrio) : '') + '</small></button>';
      }).join('') + '</div>'
      + '<button type="button" class="edan-btn-sec edan-modal-cerrar">Cancelar</button></div>';
    document.body.appendChild(modal);
    const cerrar = () => { if (this._cerrarModalJS) this._cerrarModalJS(modal); else modal.remove(); };
    modal.querySelector('.edan-modal-cerrar').onclick = cerrar;
    modal.querySelectorAll('.edan-modal-item').forEach(b => {
      b.onclick = () => {
        const r = (this._edanIncidentesTmp || [])[Number(b.dataset.i)];
        cerrar();
        if (!r || !this._edan) return;
        this._edanCopiarDeIncidente(r);
        this._edanTocado();
        this._edanRender();
        this.toast('Datos copiados. Revíselos antes de guardar.', 'exito');
      };
    });
  },

  _EDAN_MAPA_TIPOS: {
    'Incendio estructural': 'Incendio urbano', 'Incendio vehicular': 'Incendio urbano', 'Incendio forestal': 'Incendio forestal',
    'Materiales peligrosos (MATPEL)': 'Incidente con materiales peligrosos', 'Inundación / desastre natural': 'Inundación'
  },

  // Copia valores del reporte al EDAN. NO escribe en el reporte (lo verifica el guardián).
  _edanCopiarDeIncidente(r) {
    const e = this._edan; if (!e || !r) return;
    const t = v => (v == null ? '' : String(v).trim());
    const n = v => this._edanNumero(v);
    if (t(r.municipio)) e.municipio = t(r.municipio);
    if (t(r.barrio)) e.sector = t(r.barrio);
    if (t(r.direccion)) e.direccion = t(r.direccion);
    if (t(r.referencia)) e.referencia = t(r.referencia);
    if (r.gps && r.gps.lat !== '' && r.gps.lat != null && isFinite(Number(r.gps.lat)) && isFinite(Number(r.gps.lng))) {
      e.gps = Number(r.gps.lat).toFixed(6) + ',' + Number(r.gps.lng).toFixed(6);
    }
    if (t(r.consecutivo)) e.consecutivoIncidente = t(r.consecutivo);
    { const f = String(r.fecha || r.fechaCreacion || '').slice(0, 10); if (/^\d{4}-\d{2}-\d{2}$/.test(f)) e.secciones.fechaEvento = f; }
    const clas = Array.isArray(r.clasificacion) ? r.clasificacion : [];
    const tipo = clas.map(c => this._EDAN_MAPA_TIPOS[c]).find(Boolean);
    if (tipo) { e.tipoEvento = tipo; e.eventoOtro = ''; }
    else if (clas.length || t(r.clasificacionOtra)) {
      e.tipoEvento = 'Otro';
      e.eventoOtro = clas.filter(c => c !== 'Otra').concat(t(r.clasificacionOtra) ? [t(r.clasificacionOtra)] : []).join(', ').substring(0, 120);
    }
    [['muertos', 'muertos'], ['heridos', 'heridos'], ['desaparecidos', 'desaparecidos'], ['personasAfectadas', 'personasAfectadas'],
     ['familiasAfectadas', 'familiasAfectadas'], ['viviendasAveriadas', 'vivUrbAveriadas'], ['viviendasDestruidas', 'vivUrbDestruidas']]
      .forEach(([de, a]) => { if (n(r[de]) > 0) e[a] = n(r[de]); });
  },

  // ── Piezas del formulario (todo texto pasa por _esc, I5) ──
  _eTxt(ruta, etiqueta, opt) {
    opt = opt || {};
    const v = this._edanGet(ruta);
    const id = opt.id ? ' id="' + opt.id + '"' : '';
    const tipo = opt.tipo || 'text';
    return '<div class="edan-campo"><label>' + this._esc(etiqueta) + '</label>'
      + '<input type="' + tipo + '"' + id + ' data-edan="' + ruta + '" value="' + this._esc(v == null ? '' : v) + '"'
      + (opt.max ? ' maxlength="' + opt.max + '"' : '') + (opt.ph ? ' placeholder="' + this._esc(opt.ph) + '"' : '') + ' autocomplete="off">'
      + (opt.ayuda ? '<p class="edan-ayuda">' + this._esc(opt.ayuda) + '</p>' : '') + '</div>';
  },
  _eArea(ruta, etiqueta, ayuda, max) {
    const v = this._edanGet(ruta);
    return '<div class="edan-campo"><label>' + this._esc(etiqueta) + '</label>'
      + '<textarea rows="3" data-edan="' + ruta + '" maxlength="' + (max || 2000) + '">' + this._esc(v == null ? '' : v) + '</textarea>'
      + (ayuda ? '<p class="edan-ayuda">' + this._esc(ayuda) + '</p>' : '') + '</div>';
  },
  _eNum(ruta, etiqueta, recalc, max) {
    const v = this._edanNumero(this._edanGet(ruta), max);
    return '<div class="edan-campo"><label>' + this._esc(etiqueta) + '</label>'
      + '<input type="text" inputmode="numeric" data-tipo="num" data-edan="' + ruta + '"' + (recalc ? ' data-recalc="1"' : '') + (max ? ' data-max="' + Number(max) + '"' : '') + ' value="' + (v || '') + '" placeholder="0"></div>';
  },
  _eDec(ruta, etiqueta, ayuda) {
    const v = this._edanGet(ruta);
    return '<div class="edan-campo"><label>' + this._esc(etiqueta) + '</label>'
      + '<input type="text" inputmode="decimal" data-tipo="dec" data-edan="' + ruta + '" value="' + this._esc(v == null ? '' : v) + '" placeholder="0">'
      + (ayuda ? '<p class="edan-ayuda">' + this._esc(ayuda) + '</p>' : '') + '</div>';
  },
  _eCont(ruta, etiqueta, ayuda, recalc) {
    const v = this._edanNumero(this._edanGet(ruta));
    const rc = recalc ? ' data-recalc="1"' : '';
    return '<div class="edan-campo"><label>' + this._esc(etiqueta) + '</label><div class="edan-cont">'
      + '<button type="button" data-edan-accion="menos" data-ruta="' + ruta + '"' + rc + ' aria-label="Restar uno">−</button>'
      + '<input type="text" inputmode="numeric" data-tipo="num" data-edan="' + ruta + '"' + rc + ' value="' + v + '" aria-label="' + this._esc(etiqueta) + '">'
      + '<button type="button" data-edan-accion="mas" data-ruta="' + ruta + '"' + rc + ' aria-label="Sumar uno">+</button></div>'
      + (ayuda ? '<p class="edan-ayuda">' + this._esc(ayuda) + '</p>' : '') + '</div>';
  },
  // Control segmentado. opciones = [[valor, marca, clase]]. Texto SIEMPRE visible + marca de forma.
  _eSeg(ruta, opciones, etiqueta, conActual) {
    const v = this._edanGet(ruta) || '';
    return '<div class="edan-campo">' + (etiqueta ? '<label' + (conActual ? ' class="edan-titulo-item"' : '') + '>' + this._esc(etiqueta)
      + (conActual ? ' <span class="edan-seg-actual">' + this._esc(v || 'No evaluado') + '</span>' : '') + '</label>' : '')
      + '<div class="edan-seg cols-' + opciones.length + '" role="group">'
      + opciones.map(([val, marca, cls, corto]) => '<button type="button" class="' + (cls || '') + '" data-edan-accion="opcion" data-ruta="' + ruta
        + '" data-valor="' + this._esc(val) + '" aria-pressed="' + (v === val ? 'true' : 'false') + '">'
        + (marca ? '<span class="m" aria-hidden="true">' + marca + '</span>' : '') + '<span>' + this._esc(corto || val) + '</span></button>').join('')
      + '</div></div>';
  },
  _EDAN_ESTADOS: [['Sin daño', '✓', 'e-ok'], ['Uso restringido', '!', 'e-res', 'Restringido'], ['Averiado', '▲', 'e-ave'], ['Fuera de servicio', '⊘', 'e-fds'], ['Destruido', '✕', 'e-des']],
  _eSemaforo(ruta, etiqueta) { return this._eSeg(ruta, this._EDAN_ESTADOS, etiqueta, true); },

  _EDAN_CAT: {
    edificaciones: [['alcaldia', 'Alcaldía / sede de gobierno'], ['educativos', 'Centros educativos'], ['icbf', 'Hogares ICBF / CDI'], ['cultura', 'Centros culturales'],
      ['iglesias', 'Iglesias y templos'], ['mercado', 'Plaza de mercado'], ['deportivos', 'Escenarios deportivos'], ['otros', 'Otras edificaciones públicas']],
    // v6.69: solo lo que existe en Inírida (antes 12 sistemas; los demás no aplican aquí).
    telecom: [['celular', 'Telefonía celular'], ['internet', 'Internet'], ['emisoras', 'Emisoras de radio'], ['television', 'Televisión'],
      ['radio', 'Radio de comunicaciones (VHF/HF)'], ['satelital', 'Telefonía satelital'], ['fija', 'Telefonía fija']],
    servicios: [['acueducto', 'Acueducto'], ['alcantarillado', 'Alcantarillado'], ['saneamiento', 'Saneamiento básico'], ['basuras', 'Recolección de basuras'], ['energia', 'Energía eléctrica'], ['gas', 'Gas']],
    // v6.69: sin férreo ni marítimo (no existen en Guainía).
    transporte: [['fluvial', 'Fluvial (muelle / puerto)'], ['aereo', 'Aéreo (aeropuerto / pista)'], ['terminal', 'Terminal terrestre']],
    agro: [['agricultura', 'Agricultura'], ['ganaderia', 'Ganadería'], ['piscicola', 'Piscícola'], ['porcicola', 'Porcícola'], ['avicola', 'Avícola']],
    agroCampos: [['hectareas', 'Hectáreas afectadas'], ['productores', 'Productores afectados'], ['perdidaProductos', 'Pérdida de productos ($)'], ['perdidaInfra', 'Pérdida de infraestructura ($)']],
    // v6.69: una cifra por tipo de negocio (antes una matriz de 24 casillas).
    comercio: [['micro', 'Microempresas'], ['pequenas', 'Pequeñas empresas'], ['medianas', 'Medianas empresas'], ['informal', 'Comercio informal']],
    saludFlags: [['destruido', 'Destruido'], ['averiado', 'Averiado'], ['zonaImpacto', 'En zona de impacto'], ['sinAcceso', 'Sin acceso'], ['emergenciaInterna', 'Emergencia interna']],
    sugerencias: [['Agua potable', 'Servicios'], ['Kits de alimentación', 'Alimentación'], ['Kits de aseo', 'Asistencia humanitaria'], ['Alojamiento temporal', 'Vivienda'],
      ['Motobomba', 'Equipos'], ['Maquinaria amarilla', 'Vías'], ['Atención en salud', 'Salud']]
  },
  // v6.69: en el selector van primero los eventos que ocurren en Guainía; la impresión usa el orden oficial.
  _EDAN_EVENTOS_UI: ['Inundación', 'Incendio forestal', 'Incendio urbano', 'Vendaval', 'Tormenta eléctrica', 'Deslizamiento', 'Incidente con materiales peligrosos',
    'Explosión', 'Avalancha', 'Granizada', 'Tornado', 'Sismo', 'Erupción volcánica', 'Tsunami', 'Voladura de poliducto', 'Atentado terrorista', 'Otro'],
  _EDAN_EVENTOS: ['Sismo', 'Inundación', 'Deslizamiento', 'Avalancha', 'Granizada', 'Tormenta eléctrica', 'Tornado', 'Vendaval', 'Erupción volcánica', 'Tsunami',
    'Incendio forestal', 'Incendio urbano', 'Incidente con materiales peligrosos', 'Explosión', 'Voladura de poliducto', 'Atentado terrorista', 'Otro'],

  _eRepetidor(nombre, titulo, fnFila, textoAgregar) {
    const lista = this._edanLista(nombre) || [];
    return '<div class="edan-rep">' + (lista.length ? lista.map((it, i) => '<div class="edan-item"><div class="edan-item-cab"><strong>'
      + this._esc(titulo) + ' ' + (i + 1) + '</strong><button type="button" class="edan-quitar" data-edan-accion="quitar" data-lista="' + nombre + '" data-i="' + i + '">Quitar</button></div>'
      + fnFila(i) + '</div>').join('') : '<p class="edan-ayuda">Sin filas todavía.</p>')
      + '<button type="button" class="edan-btn-agregar" data-edan-accion="agregar" data-lista="' + nombre + '">+ ' + this._esc(textoAgregar) + '</button></div>';
  },

  _edanPintarTotalesZonas() {
    const el = document.getElementById('edanTotZonas');
    if (!el || !this._edan) return;
    const z = this._edan.secciones.zonas || [];
    const s = k => z.reduce((a, x) => a + this._edanNumero(x && x[k]), 0);
    el.textContent = 'Totales: ' + s('viviendas') + ' viviendas · ' + s('familias') + ' familias · ' + s('personas') + ' personas';
  },

  _edanRender() {
    this._edanInstalarEventos();
    const cuerpo = document.getElementById('edanFormCuerpo');
    const info = document.getElementById('edanPasoInfo');
    if (!cuerpo || !info) return;
    if (!this._edan) { this._edan = this._edanVacio(); this._edanPaso = 1; }
    const p = this._edanPaso;
    const nPasos = this._EDAN_PASOS.length;
    info.innerHTML = '<button type="button" class="edan-paso-txt" data-edan-accion="pasos" aria-expanded="' + (this._edanPasosAbiertos ? 'true' : 'false') + '">Paso ' + p + ' de ' + nPasos + ' · <strong>' + this._esc(this._EDAN_PASOS[p - 1]) + '</strong><span class="edan-paso-chevron" aria-hidden="true">▾</span></button>'
      + '<div class="edan-progreso" aria-hidden="true" style="grid-template-columns:repeat(' + nPasos + ',1fr)">' + this._EDAN_PASOS.map((_, i) => '<i class="' + (i < p ? 'on' : '') + '"></i>').join('') + '</div>'
      + (this._edanPasosAbiertos ? '<div class="edan-pasos-lista">' + this._EDAN_PASOS.map((t, i) => '<button type="button" data-edan-accion="paso" data-paso="' + (i + 1) + '"' + (i + 1 === p ? ' aria-current="step"' : '') + '><b>' + (i + 1) + '</b> ' + this._esc(t) + '</button>').join('') + '</div>' : '');
    const C = this._EDAN_CAT;
    const card = (titulo, html, ayuda) => '<section class="edan-card"><h3>' + this._esc(titulo) + '</h3>' + (ayuda ? '<p class="edan-ayuda edan-ayuda-top">' + this._esc(ayuda) + '</p>' : '') + html + '</section>';
    let h = '';
    if (p === 1) {
      const e = this._edan;
      h += card('Evento', '<div class="edan-campo"><label>Tipo de evento</label><select data-edan="tipoEvento"><option value="">Seleccione…</option>'
        + this._EDAN_EVENTOS_UI.map(t => '<option' + (e.tipoEvento === t ? ' selected' : '') + '>' + this._esc(t) + '</option>').join('') + '</select></div>'
        + '<div id="edanEventoOtroWrap"' + (e.tipoEvento === 'Otro' ? '' : ' style="display:none"') + '>' + this._eTxt('eventoOtro', '¿Cuál evento?', { max: 120 }) + '</div>'
        + '<div class="edan-2col">' + this._eTxt('fecha', 'Fecha de la evaluación', { tipo: 'date' }) + this._eTxt('hora', 'Hora', { tipo: 'time' }) + '</div>'
        + this._eTxt('secciones.fechaEvento', 'Fecha del evento (si es distinta)', { tipo: 'date', ayuda: 'Cuándo ocurrió lo que se evalúa. Si la deja vacía, se usa la fecha de la evaluación.' })
        + '<button type="button" class="edan-btn-agregar" data-edan-accion="copiar">Copiar datos de un incidente</button>'
        + '<p class="edan-ayuda">Opcional. Toma los datos de un reporte guardado en este teléfono; el reporte no cambia.</p>');
      h += card('Ubicación', '<div class="edan-2col">' + this._eTxt('departamento', 'Departamento', { max: 80 }) + this._eTxt('municipio', 'Municipio', { max: 80 }) + '</div>'
        + this._eTxt('sector', 'Sector, barrio o vereda', { max: 200, ayuda: 'Escriba sector y un punto de referencia, no solo la vereda.' })
        + this._eTxt('direccion', 'Dirección', { max: 300 }) + this._eTxt('referencia', 'Punto de referencia', { max: 300 })
        + this._eTxt('gps', 'Coordenadas GPS (lat,lng)', { id: 'edan_gps', max: 60, ph: '3.865000,-67.923000' })
        + '<button type="button" class="edan-btn-agregar" data-edan-accion="mapa">Marcar en el mapa</button>'
        + '<button type="button" class="edan-btn-agregar" data-edan-accion="gps">Capturar GPS</button>'
        + this._eTxt('consecutivoIncidente', 'Consecutivo del incidente (si existe)', { max: 40 }));
      h += card('Quién diligencia', this._eTxt('elaboradoPor', 'Nombre', { max: 120 }) + this._eTxt('cargo', 'Cargo', { max: 120 }) + this._eTxt('entidad', 'Entidad', { max: 160 }));
    } else if (p === 2) {
      h += card('Descripción del evento', this._eArea('descripcion', 'Qué pasó', 'Hechos observados: qué, dónde, desde cuándo.', 4000)
        + this._eArea('magnitud', 'Magnitud', 'Área, altura del agua, extensión, intensidad…', 2000));
      h += card('Zonas afectadas', this._eRepetidor('zonas', 'Zona', i => this._eTxt('secciones.zonas.' + i + '.sector', 'Sector', { max: 200 })
        + '<div class="edan-3col">' + this._eNum('secciones.zonas.' + i + '.viviendas', 'Viviendas', true) + this._eNum('secciones.zonas.' + i + '.familias', 'Familias', true)
        + this._eNum('secciones.zonas.' + i + '.personas', 'Personas', true) + '</div>', 'Agregar zona')
        + '<p class="edan-total" id="edanTotZonas"></p>');
      h += card('Eventos secundarios', this._eRepetidor('secundarios', 'Evento', i => this._eTxt('secciones.secundarios.' + i + '.evento', 'Evento secundario', { max: 200 })
        + this._eTxt('secciones.secundarios.' + i + '.barrios', 'Barrios o veredas en riesgo', { max: 300 })
        + this._eTxt('secciones.secundarios.' + i + '.riesgo', 'Riesgo asociado', { max: 300 }), 'Agregar evento secundario'),
        'Lo que puede pasar después: deslizamiento, creciente, colapso.');
      h += this._eFotos('evento', 'Fotos del evento', 'Panorámica de la zona afectada, nivel del agua, frente del incendio.');
    } else if (p === 3) {
      h += card('Población afectada', this._eCont('heridos', 'Heridos') + this._eCont('muertos', 'Muertos') + this._eCont('desaparecidos', 'Desaparecidos')
        + this._eCont('familiasAfectadas', 'Familias afectadas') + this._eCont('personasAfectadas', 'Personas afectadas'),
        'Solo datos verificados. Afectado: sufrió daño o pérdida. Damnificado: perdió su vivienda o sus medios de vida.');
      h = this._edanHtmlAvisos(3) + h;
    } else if (p === 4) {
      h += card('Vivienda urbana', this._eCont('vivUrbAveriadas', 'Averiadas') + this._eCont('vivUrbDestruidas', 'Destruidas'));
      h += card('Vivienda rural', this._eCont('vivRurAveriadas', 'Averiadas') + this._eCont('vivRurDestruidas', 'Destruidas'));
      h += card('Edificaciones públicas', C.edificaciones.map(([k, t]) => '<div class="edan-bloque">' + this._eSemaforo('secciones.edificaciones.' + k + '.estado', t)
        + this._eTxt('secciones.edificaciones.' + k + '.nota', 'Nota (opcional)', { max: 300 }) + '</div>').join(''),
        'Toque el estado que vio. Tocar de nuevo el mismo lo deja como "No evaluado".');
      h += this._eFotos('vivienda', 'Fotos de viviendas y edificaciones', 'Fachadas y daños visibles. Evite fotos de personas: no hacen falta para el EDAN.');
    } else if (p === 5) {
      h += card('Servicios esenciales', C.servicios.map(([k, t]) => '<div class="edan-bloque">' + this._eSemaforo('secciones.servicios.' + k + '.estado', t)
        + '<div class="edan-2col">' + this._eNum('secciones.servicios.' + k + '.familiasSin', 'Familias sin servicio') + this._eNum('secciones.servicios.' + k + '.personasSin', 'Personas sin servicio') + '</div>'
        + this._eTxt('secciones.servicios.' + k + '.descripcion', 'Descripción del daño', { max: 500 })
        + this._eTxt('secciones.servicios.' + k + '.recuperacion', 'Tiempo estimado de recuperación', { max: 120 }) + '</div>').join(''));
      h += card('Vías', this._eRepetidor('vias', 'Tramo', i => this._eTxt('secciones.vias.' + i + '.tramo', 'Tramo o vía', { max: 200 })
        + this._eSeg('secciones.vias.' + i + '.estado', [['Habilitada', '✓', 'e-ok'], ['Paso restringido', '!', 'e-res'], ['Cerrada', '✕', 'e-des']], 'Estado')
        + this._eSeg('secciones.vias.' + i + '.pasoMaquina', [['SI', '', 'e-ok'], ['NO', '', 'e-des']], '¿Entra la máquina de bomberos?')
        + this._eTxt('secciones.vias.' + i + '.comentario', 'Comentario', { max: 300 }), 'Agregar tramo'));
      h += card('Transporte', C.transporte.map(([k, t]) => '<div class="edan-bloque">' + this._eSemaforo('secciones.transporte.' + k + '.estado', t)
        + this._eTxt('secciones.transporte.' + k + '.descripcion', 'Descripción', { max: 300 }) + '</div>').join(''),
        'En Inírida el fluvial y el aéreo son vitales.');
      h += card('Telecomunicaciones', C.telecom.map(([k, t]) => '<div class="edan-bloque">' + this._eSemaforo('secciones.telecom.' + k + '.estado', t) + '</div>').join(''));
      h += card('Instalaciones de salud', this._eRepetidor('salud', 'Instalación', i => this._eTxt('secciones.salud.' + i + '.nombre', 'Nombre', { max: 200 })
        + this._eSeg('secciones.salud.' + i + '.servicio', [['En servicio', '✓', 'e-ok'], ['Uso restringido', '!', 'e-res', 'Restringido'], ['Fuera de servicio', '⊘', 'e-fds']], 'Servicio')
        + '<div class="edan-checks">' + C.saludFlags.map(([k, t]) => '<label class="edan-check"><input type="checkbox" data-edan="secciones.salud.' + i + '.' + k + '"'
          + (this._edanGet('secciones.salud.' + i + '.' + k) ? ' checked' : '') + '><span>' + this._esc(t) + '</span></label>').join('') + '</div>', 'Agregar instalación'));
      h += this._eFotos('lineas', 'Fotos de vías y servicios', 'Vías cortadas, postes caídos, daños en acueducto o muelle.');
    } else if (p === 6) {
      h += '<details class="edan-card edan-plegable"><summary>Sector agropecuario (opcional)</summary>' + C.agro.map(([k, t]) => '<div class="edan-bloque"><h4>' + this._esc(t) + '</h4><div class="edan-2col">'
        + C.agroCampos.map(([c, ct]) => c === 'hectareas' ? this._eDec('secciones.agro.' + k + '.' + c, ct, 'Puede llevar coma: 2,5') : this._eNum('secciones.agro.' + k + '.' + c, ct, false, /^perdida/.test(c) ? 1e12 : 0)).join('') + '</div></div>').join('') + '</details>';
      h += '<details class="edan-card edan-plegable"><summary>Comercio y empresas (opcional)</summary><p class="edan-ayuda">Cuántos establecimientos resultaron afectados, por tipo.</p>'
        + '<div class="edan-2col">' + C.comercio.map(([k, t]) => this._eNum('secciones.comercio.' + k + '.afectados', t)).join('') + '</div></details>';
    } else if (p === 7) {
      h += card('Sugerencias', '<div class="edan-chips">' + C.sugerencias.map(([t, s]) => '<button type="button" class="edan-chip" data-edan-accion="sugerencia" data-texto="'
        + this._esc(t) + '" data-sector="' + this._esc(s) + '">+ ' + this._esc(t) + '</button>').join('') + '</div>', 'Un toque agrega la fila. Sea específico: 20 kits de alimentación, no "ayuda".');
      h += card('Necesidades', this._eRepetidor('necesidades', 'Necesidad', i => '<div class="edan-2col">' + this._eTxt('necesidades.' + i + '.sector', 'Sector', { max: 80 })
        + this._eTxt('necesidades.' + i + '.necesidad', 'Necesidad', { max: 200 }) + '</div>'
        + '<div class="edan-2col">' + this._eNum('necesidades.' + i + '.cantidad', 'Cantidad') + this._eTxt('necesidades.' + i + '.unidad', 'Unidad', { max: 40, ph: 'kits, litros…' }) + '</div>'
        + this._eTxt('necesidades.' + i + '.equipos', 'Equipos o elementos requeridos', { max: 300 })
        + this._eNum('necesidades.' + i + '.costo', 'Costo estimado ($)', false, 1e12), 'Agregar necesidad'));
    } else if (p === 8) {
      h += this._edanRenderCenso();
    } else {
      const e = this._edan;
      const evalCount = (obj) => Object.keys(obj || {}).filter(k => obj[k] && obj[k].estado).length;
      const lv = evalCount(e.secciones.servicios) + evalCount(e.secciones.telecom) + evalCount(e.secciones.transporte);
      const fila = (t, v, paso) => '<div class="edan-res-fila"><span>' + this._esc(t) + '</span><strong>' + this._esc(v) + '</strong>'
        + '<button type="button" class="edan-quitar" data-edan-accion="paso" data-paso="' + paso + '">Editar</button></div>';
      h += this._edanHtmlAvisos() + card('Resumen', fila('Evento', this._edanTitulo(e), 1) + fila('Lugar', [e.municipio, e.sector].filter(Boolean).join(' · ') || '—', 1)
        + fila('Zonas afectadas', String((e.secciones.zonas || []).length), 2)
        + fila('Personas afectadas', String(e.personasAfectadas || 0), 3) + fila('Heridos / muertos / desaparecidos', (e.heridos || 0) + ' / ' + (e.muertos || 0) + ' / ' + (e.desaparecidos || 0), 3)
        + fila('Viviendas averiadas / destruidas', ((e.vivUrbAveriadas || 0) + (e.vivRurAveriadas || 0)) + ' / ' + ((e.vivUrbDestruidas || 0) + (e.vivRurDestruidas || 0)), 4)
        + fila('Líneas vitales evaluadas', lv + ' de ' + (C.servicios.length + C.telecom.length + C.transporte.length), 5)
        + fila('Fotos', String((e.fotos || []).length) + ' de 12', 2)
        + fila('Necesidades', String((e.necesidades || []).length), 7)
        + fila('Familias (RUFE)', e.censoFuera ? (Number(e.numPersonas) || 0) + ' personas (en el servidor)' : this._edanFamilias(e.personas).length + ' familias · ' + (e.personas || []).length + ' personas', 8));
      h += card('Observaciones', this._eArea('observaciones', 'Observaciones', '', 4000));
      h += '<p class="edan-ayuda">Al guardar, el EDAN queda en el teléfono y se envía apenas haya señal. La app no reemplaza el visto bueno del CMGRD: imprímalo y entréguelo para firmas.</p>'
        + '<button type="button" class="edan-btn-agregar" data-edan-accion="imprimir">Imprimir consolidado</button>'
        + (((e.personas || []).length || (e.censoFuera && Number(e.numPersonas))) ? '<button type="button" class="edan-btn-agregar" data-edan-accion="imprimirRufe">Imprimir RUFE (una hoja por familia)</button>'
          + '<button type="button" class="edan-btn-agregar" data-edan-accion="imprimirCenso">Imprimir lista de personas (13 por hoja)</button>'
          + '<button type="button" class="edan-btn-agregar" data-edan-accion="csvCenso">Exportar censo a CSV</button>' : '');
    }
    cuerpo.innerHTML = h;
    this._h24Montar(cuerpo);
    if (p === 2) this._edanPintarTotalesZonas();
    if (p === 8 && this._edanBuscado) this._edanFiltrarFamilias(this._edanBuscado);
    const ant = document.getElementById('edanBtnAnterior');
    const sig = document.getElementById('edanBtnSiguiente');
    if (ant) { ant.disabled = p <= 1; ant.style.visibility = p <= 1 ? 'hidden' : 'visible'; }
    if (sig) sig.textContent = p >= nPasos ? 'Guardar EDAN' : 'Siguiente';
  },

  // ── v6.68: CENSO por persona (formato FR-1703-SMD-08) ──
  /* Datos sensibles de civiles (salud, etnia, menores; Ley 1581 de 2012). Reglas (D4):
     - En el servidor solo los ven el autor y el admin (obtenerEDAN ya lo exige).
     - En el teléfono el censo vive SOLO mientras el EDAN está en borrador/pendiente. Con el
       envío confirmado se borra local (censoFuera = true) y se vuelve a bajar al abrirlo con señal.
     - guardarEDAN del servidor REEMPLAZA el censo entero: un EDAN con censoFuera nunca se envía
       con la lista vacía; antes se baja el censo del servidor (_edanTraerCenso). */
  _edanPersonaAbierta: -1,

  _EDAN_CENSO: {
    // v6.88: listas y códigos del RUFE, FR-1703-SMD-69 versión 01. PPT y PEP se agregan por la frontera (en el RUFE son "10 · Otro").
    // Los valores de versiones anteriores se conservan: _eSel los muestra y _edanCodigoRufe los traduce.
    tiposDoc: [['RC', '1 · Registro civil'], ['TI', '2 · Tarjeta de identidad'], ['CC', '3 · Cédula de ciudadanía'], ['CE', '4 · Cédula de extranjería'], ['PA', '5 · Pasaporte'],
      ['MSI', '6 · Menor sin identificación'], ['ASI', '7 · Adulto sin identidad'], ['NI', '8 · No informa'], ['NIT', '9 · NIT'], ['OTRO', '10 · Otro'],
      ['PPT', '10 · PPT, permiso por protección temporal'], ['PEP', '10 · PEP, permiso especial de permanencia']],
    parentescos: [['Jefe de hogar', '1 · Jefe(a) o cabeza del hogar'], ['Pareja / Esposo(a)', '2 · Pareja, esposo(a)'], ['Hijo(a) / Hijastro(a)', '3 · Hijo(a), hijastro(a)'], ['Abuelo(a)', '4 · Abuelo(a)'],
      ['Sobrino(a)', '5 · Sobrino(a)'], ['Nieto(a)', '6 · Nieto(a)'], ['Tío(a)', '7 · Tío(a)'], ['Otro pariente', '8 · Otro pariente'], ['Padre / Madre / Suegro(a)', '9 · Padre, madre, suegro, suegra'],
      ['Hermano(a) / Hermanastro(a)', '10 · Hermano(a), hermanastro(a)'], ['Yerno / Nuera', '11 · Yerno, nuera'], ['Cuñado(a)', '12 · Cuñado, cuñada'], ['Otro no pariente', '13 · Otro no pariente'],
      ['Primo(a)', '14 · Primo(a)'], ['No informa', '15 · No informa']],
    etnias: [['Indígena', '1 · Indígena'], ['Gitano - Rom', '2 · Gitano, ROM'], ['Raizal', '3 · Raizal'], ['Palenquero(a)', '4 · Palenquero(a)'],
      ['Negro(a) / Afrocolombiano(a)', '5 · Negro(a), mulato(a), afrodescendiente, afrocolombiano(a)'], ['No aplica', '6 · No aplica']],
    tenencia: ['Arrendatario', 'Ocupante', 'Poseedor', 'Propietario', 'No informa'],
    estado: ['Habitable', 'No habitable', 'Destruido', 'No informa', 'Averiado'],
    bien: ['Vivienda', 'Finca', 'Local comercial', 'Fábrica', 'Bodega', 'Lote', 'Centro de bienestar', 'Centro educativo / Escuela', 'Centro de bienestar / Adulto mayor', 'Hospital', 'Estadio',
      'Iglesia / Institución religiosa', 'Alcaldía municipal', 'Estación de policía'],
    unidades: ['Hectáreas', 'Fanegadas', 'Metros cuadrados', 'Unidades'],
    salud: ['Requiere asistencia médica', 'No requiere asistencia médica'],
    regimen: ['Contributivo', 'Subsidiado', 'Sin afiliación'],
    necesidades: [['aheAlim', 'Ayuda humanitaria alimentaria'], ['aheNoAlim', 'Ayuda humanitaria no alimentaria'], ['matRehab', 'Materiales para rehabilitar vivienda'], ['subArriendo', 'Subsidio de arriendo']]
  },

  _edanPersonaVacia(familia) {
    return { familia: familia || 1, nombres: '', apellidos: '', tipoDoc: '', numDoc: '', parentesco: '', genero: '', edad: '', etnia: '', estadoSalud: '',
      regimenSalud: '', zona: '', propiedad: '', estadoInmueble: '', aheAlim: false, aheNoAlim: false, matRehab: false, subArriendo: false, fechaNac: '', telefono: '' };
  },

  // ── v6.88: datos del bien de cada familia (RUFE). Van en e.hogares, uno por familia, con las mismas reglas de privacidad del censo. ──
  _edanHogarAbierto: 0,
  _edanHogarVacio(familia) {
    return { familia: familia || 1, fechaRufe: '', zona: '', corregimiento: '', sector: '', direccion: '', alojamiento: '', tenencia: '', estado: '', tipoBien: '', cultivos: [], animales: [], observaciones: '' };
  },
  _edanNormalizarHogar(x) {
    const o = Object.assign(this._edanHogarVacio(1), x);
    o.familia = this._edanNumero(o.familia) || 1;
    ['cultivos', 'animales'].forEach(k => { o[k] = (Array.isArray(o[k]) ? o[k] : []).filter(f => f && typeof f === 'object').slice(0, 4); });
    return o;
  },
  // Algo propio de esa vivienda (zona, corregimiento, sector y fecha se copian de la familia anterior: no cuentan).
  _edanHogarConDatos(x) { return ['direccion', 'alojamiento', 'tenencia', 'estado', 'tipoBien', 'observaciones'].some(k => String(x[k] || '').trim()) || x.cultivos.length > 0 || x.animales.length > 0; },

  /* Una vivienda por familia: crea la que falte (con lo que ya decía el censo anterior), quita las de familias que ya no están y
     pasa ubicación, tenencia y estado a las personas, que es donde los leen la lista -08, el CSV y la hoja EDAN_Personas. */
  _edanAsegurarHogares(e) {
    const TEN = { PROPIA: 'Propietario', ARRIENDO: 'Arrendatario' };
    const EST = { HABITABLE: 'Habitable', 'SIN DAÑO': 'Habitable', 'NO HABITABLE': 'No habitable', DESTRUIDA: 'Destruido', DESTRUIDO: 'Destruido', AVERIADO: 'Averiado' };
    const previos = Array.isArray(e.hogares) ? e.hogares : [];
    e.hogares = this._edanFamilias(e.personas).map(f => {
      const gente = f.idx.map(i => e.personas[i]);
      let x = previos.find(y => y.familia === f.familia);
      if (!x) {
        const p = gente[0];
        x = Object.assign(this._edanHogarVacio(f.familia), { fechaRufe: e.fecha || '', zona: p.zona || '', sector: e.sector || '', tenencia: TEN[p.propiedad] || '', estado: EST[p.estadoInmueble] || '' });
      }
      gente.forEach(p => {
        if (x.zona) p.zona = x.zona;
        if (x.tenencia && TEN[p.propiedad] !== x.tenencia) p.propiedad = { Propietario: 'PROPIA', Arrendatario: 'ARRIENDO' }[x.tenencia] || '';
        if (x.estado && EST[p.estadoInmueble] !== x.estado) p.estadoInmueble = x.estado === 'No informa' ? '' : x.estado.toUpperCase();
      });
      return x;
    });
  },

  // Años cumplidos el día indicado; '' si la fecha no sirve.
  _edanEdad(nac, dia) {
    const a = /^(\d{4})-(\d{2})-(\d{2})$/.exec(nac || ''), b = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dia || '');
    if (!a || !b) return '';
    const n = b[1] - a[1] - (b[2] + b[3] < a[2] + a[3] ? 1 : 0);
    return n >= 0 && n <= 120 ? n : '';
  },

  // Código del formato para lo guardado, también con los nombres de versiones anteriores. '' = no tiene código: se imprime el texto.
  _edanCodigoRufe(lista, v, edad) {
    if (!v) return '';
    const viejo = { 'Esposo(a)': 2, 'Hijo(a)': 3, 'Suegro(a)': 9, Afrocolombiano: 5, NSNR: 8, IND: edad !== '' && edad < 18 ? 6 : 7, SD: edad !== '' && edad < 18 ? 6 : 7 };
    const o = this._EDAN_CENSO[lista].find(x => x[0] === v);
    return o ? o[1].split(' · ')[0] : String(viejo[v] || '');
  },

  // Lo que llega del servidor ('SI'/'NO', familia numérica) se pasa al modelo del formulario.
  _edanNormalizarPersona(p) {
    const o = Object.assign(this._edanPersonaVacia(1), (p && typeof p === 'object') ? p : {});
    o.familia = this._edanNumero(o.familia) || 1;
    ['aheAlim', 'aheNoAlim', 'matRehab', 'subArriendo'].forEach(k => { o[k] = (o[k] === true || o[k] === 'SI'); });
    o.edad = (o.edad === '' || o.edad == null || !isFinite(Number(o.edad))) ? '' : Math.max(0, Math.min(120, Math.floor(Number(o.edad))));
    o.fechaNac = String(o.fechaNac || ''); o.telefono = String(o.telefono || '');
    delete o.item;
    return o;
  },

  _edanQuitarCensoLocal(e) {
    const n = (e.personas || []).length;
    if (n) { e.numPersonas = n; e.censoFuera = true; }
    e.personas = []; e.hogares = [];
    return e;
  },

  // Personas y viviendas desde el servidor (sin hogares = servidor anterior al RUFE). "No encontrado" = el EDAN ya no existe allá → sin censo.
  async _edanTraerCenso(id) {
    const r = await fetch(URL_BACKEND, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ accion: 'obtenerEDAN', id }) });
    const d = await r.json();
    if (d && d.ok === true && d.edan) {
      const c = { personas: (Array.isArray(d.edan.personas) ? d.edan.personas : []).map(p => this._edanNormalizarPersona(p)) };
      if (Array.isArray(d.edan.hogares)) c.hogares = d.edan.hogares.map(x => this._edanNormalizarHogar(x));
      return c;
    }
    if (d && d.error === 'No encontrado') return { personas: [], hogares: [] };
    throw new Error((d && d.error) || 'No se pudo descargar el censo');
  },

  _edanFamilias(personas) {
    const orden = []; const grupos = {};
    (personas || []).forEach((p, i) => { const f = this._edanNumero(p && p.familia) || 1; if (!grupos[f]) { grupos[f] = []; orden.push(f); } grupos[f].push(i); });
    return orden.map(f => ({ familia: f, idx: grupos[f] }));
  },

  _eSel(ruta, etiqueta, opciones) {
    const v = this._edanGet(ruta) || '';
    const vals = opciones.map(o => Array.isArray(o) ? o[0] : o);
    return '<div class="edan-campo"><label>' + this._esc(etiqueta) + '</label><select data-edan="' + ruta + '"><option value="">—</option>'
      + opciones.map(o => { const val = Array.isArray(o) ? o[0] : o; const lbl = Array.isArray(o) ? o[1] : o;
        return '<option value="' + this._esc(val) + '"' + (v === val ? ' selected' : '') + '>' + this._esc(lbl) + '</option>'; }).join('')
      + (v && vals.indexOf(v) === -1 ? '<option value="' + this._esc(v) + '" selected>' + this._esc(v) + '</option>' : '')
      + '</select></div>';
  },

  _eEdad(ruta) {
    const v = this._edanGet(ruta), fija = !!this._edanGet(ruta.replace(/edad$/, 'fechaNac'));
    return '<div class="edan-campo"><label>Edad (años)</label><input type="text" inputmode="numeric" maxlength="3" data-tipo="edad" data-edan="' + ruta + '" value="'
      + this._esc(v === '' || v == null ? '' : v) + '"' + (fija ? ' readonly' : '') + ' placeholder="—"></div>';
  },

  _edanEditorPersona(i) {
    const r = 'personas.' + i + '.'; const C = this._EDAN_CENSO;
    return '<div class="edan-persona-editor" id="edanPersonaEditor">'
      + '<div class="edan-2col">' + this._eTxt(r + 'nombres', 'Nombres', { max: 80 }) + this._eTxt(r + 'apellidos', 'Apellidos', { max: 80 }) + '</div>'
      + '<div class="edan-2col">' + this._eSel(r + 'tipoDoc', 'Tipo de documento', C.tiposDoc) + this._eTxt(r + 'numDoc', 'N.º de documento', { max: 20 }) + '</div>'
      + this._eSel(r + 'parentesco', 'Parentesco con el jefe de hogar', C.parentescos)
      + this._eSeg(r + 'genero', [['F', '', '', 'Femenino'], ['M', '', '', 'Masculino'], ['T', '', '', 'Transgénero']], 'Identidad de género')
      + '<div class="edan-2col">' + this._eTxt(r + 'fechaNac', 'Fecha de nacimiento', { tipo: 'date' }) + this._eEdad(r + 'edad') + '</div>'
      + this._eTxt(r + 'telefono', 'Teléfono', { tipo: 'tel', max: 20 })
      + this._eSel(r + 'etnia', 'Pertenencia étnica (opcional)', C.etnias)
      + '<details class="edan-plegable"><summary>Salud y ayudas (opcional)</summary>'
      + '<div class="edan-2col">' + this._eSel(r + 'estadoSalud', 'Estado de salud', C.salud) + this._eSel(r + 'regimenSalud', 'Afiliación a salud', C.regimen) + '</div>'
      + '<div class="edan-campo"><label>Necesita</label><div class="edan-checks edan-checks-1">' + C.necesidades.map(([k, t]) => '<label class="edan-check"><input type="checkbox" data-edan="' + r + k + '"'
        + (this._edanGet(r + k) === true || this._edanGet(r + k) === 'SI' ? ' checked' : '') + '><span>' + this._esc(t) + '</span></label>').join('') + '</div></div></details>'
      + '<button type="button" class="edan-btn-pri edan-listo" data-edan-accion="personaCerrar">Listo</button></div>';
  },

  _edanEditorHogar(k) {
    const r = 'hogares.' + k + '.', C = this._EDAN_CENSO, x = this._edan.hogares[k];
    const filas = (lista, titulo, campos, mas) => x[lista].map((_, i) => '<div class="edan-item"><div class="edan-item-cab"><strong>' + titulo + ' ' + (i + 1) + '</strong><button type="button" class="edan-quitar" data-edan-accion="quitarFilaHogar" data-k="' + k
      + '" data-lista="' + lista + '" data-i="' + i + '">Quitar</button></div>' + campos(r + lista + '.' + i + '.') + '</div>').join('')
      + (x[lista].length < 4 ? '<button type="button" class="edan-btn-agregar" data-edan-accion="filaHogar" data-k="' + k + '" data-lista="' + lista + '">+ ' + mas + '</button>' : '');
    return '<div class="edan-persona-editor" id="edanHogarEditor">'
      + this._eSel(r + 'tipoBien', 'Tipo de bien', C.bien)
      + this._eSeg(r + 'estado', [['Habitable', '✓', 'e-ok'], ['Averiado', '▲', 'e-ave'], ['No habitable', '⊘', 'e-fds'], ['Destruido', '✕', 'e-des'], ['No informa', '?', '']], 'Estado del bien')
      + this._eSel(r + 'tenencia', 'Forma de tenencia', C.tenencia)
      + this._eSeg(r + 'zona', [['URBANO', '', '', 'Urbano'], ['RURAL', '', '', 'Rural']], 'Ubicación')
      + this._eTxt(r + 'corregimiento', 'Corregimiento (si aplica)', { max: 120 }) + this._eTxt(r + 'sector', 'Vereda, sector o barrio', { max: 200 }) + this._eTxt(r + 'direccion', 'Dirección', { max: 300 })
      + this._eSeg(r + 'alojamiento', [['HABITUAL', '', '', 'En su residencia'], ['EVACUADO', '', '', 'Evacuado fuera']], '¿Dónde se aloja ahora?')
      + this._eTxt(r + 'fechaRufe', 'Fecha del registro', { tipo: 'date' })
      + '<details class="edan-plegable"' + (x.cultivos.length || x.animales.length ? ' open' : '') + '><summary>Cultivos y animales perdidos (opcional)</summary>'
      + filas('cultivos', 'Cultivo', q => this._eTxt(q + 'cultivo', 'Tipo de cultivo', { max: 80 }) + '<div class="edan-2col">' + this._eDec(q + 'area', 'Área o cantidad', 'Solo el número, con coma si hace falta: 0,5') + this._eSel(q + 'unidad', 'Unidad', C.unidades) + '</div>', 'Agregar cultivo')
      + filas('animales', 'Animales', q => '<div class="edan-2col">' + this._eTxt(q + 'especie', 'Especie', { max: 80 }) + this._eNum(q + 'cantidad', 'Cantidad') + '</div>', 'Agregar animales') + '</details>'
      + this._eArea(r + 'observaciones', 'Observaciones de la familia', '', 450)
      + '<button type="button" class="edan-btn-pri edan-listo" data-edan-accion="hogarCerrar">Listo</button></div>';
  },

  _edanRenderCenso() {
    const e = this._edan; const esc = v => this._esc(v);
    const aviso = !!e.secciones.avisoDatos;
    let h = '<section class="edan-card"><h3>Tratamiento de datos</h3><p class="edan-ayuda edan-ayuda-top">Los datos del censo se usan solo para atender esta emergencia y se entregan al Consejo de Gestión del Riesgo y a la UNGRD. '
      + 'Los protege la Ley 1581 de 2012: en la app solo los ven quien hizo el EDAN y el administrador, y se borran de este teléfono después del envío. Pertenencia étnica y salud son opcionales.</p>'
      + '<label class="edan-check edan-check-ancho"><input type="checkbox" data-edan="secciones.avisoDatos" data-rerender="1"' + (aviso ? ' checked' : '')
      + '><span>Se informó al jefe de hogar para qué se usan los datos</span></label></section>';
    if (e.censoFuera) {
      return h + '<section class="edan-card"><h3>Censo en el servidor</h3><p>Este EDAN tiene ' + esc(Number(e.numPersonas) || 0) + ' persona(s) en el censo. '
        + 'Por seguridad no quedan guardadas en el teléfono. Ábralo con señal para verlas o editarlas. Puede cambiar los demás pasos sin perder el censo.</p></section>';
    }
    this._edanAsegurarHogares(e);
    const P = e.personas || [];
    const fams = this._edanFamilias(P);
    const edades = P.map(p => (p.edad === '' || p.edad == null) ? null : Number(p.edad)).filter(x => x !== null && isFinite(x));
    h += '<p class="edan-total">' + fams.length + ' familia(s) · ' + P.length + ' persona(s) · ' + edades.filter(x => x < 18).length + ' menor(es) de 18 · '
      + edades.filter(x => x >= 60).length + ' de 60 o más</p>';
    if (!aviso) h += '<p class="edan-ayuda">Marque la casilla de arriba para empezar.</p>';
    if (aviso && fams.length > 3) h += '<div class="edan-buscar-fam"><input type="search" id="edanBuscarFam" placeholder="Buscar por familia, nombre o documento" oninput="app._edanFiltrarFamilias(this.value)" value="' + esc(this._edanBuscado || '') + '"></div>';
    h += fams.map(f => '<section class="edan-card" data-fam-txt="' + esc(this._normFuerte('familia ' + f.familia + ' ' + f.idx.map(j => [P[j].nombres, P[j].apellidos, P[j].numDoc].join(' ')).join(' '))) + '"><h3>Familia ' + esc(f.familia) + '</h3>' + this._edanHtmlVivienda(e, f.familia) + f.idx.map(i => {
      if (i === this._edanPersonaAbierta) return this._edanEditorPersona(i);
      const p = P[i]; const nombre = [p.nombres, p.apellidos].filter(Boolean).join(' ');
      const det = [p.parentesco, (p.tipoDoc || p.numDoc) ? [p.tipoDoc, p.numDoc].filter(Boolean).join(' ') : '', (p.edad === '' || p.edad == null) ? '' : p.edad + ' años'].filter(Boolean).join(' · ');
      return '<div class="edan-persona"><button type="button" class="edan-persona-res" data-edan-accion="persona" data-i="' + i + '"><strong>' + esc(nombre || '(sin nombre)')
        + '</strong><small>' + esc(det || 'Toque para completar') + '</small></button>'
        + '<button type="button" class="edan-quitar" data-edan-accion="quitarPersona" data-i="' + i + '">Quitar</button></div>';
    }).join('') + '<button type="button" class="edan-btn-agregar" data-edan-accion="personaFam" data-fam="' + esc(f.familia) + '"' + (aviso ? '' : ' disabled') + '>+ Agregar persona a esta familia</button>'
      + '<button type="button" class="edan-btn-sec edan-listo" data-edan-accion="imprimirRufe" data-fam="' + esc(f.familia) + '">Imprimir RUFE de esta familia</button></section>').join('');
    h += '<button type="button" class="edan-btn-agregar" data-edan-accion="familia"' + (aviso ? '' : ' disabled') + '>+ Agregar familia</button>'
      + '<p class="edan-ayuda">Una familia = una hoja RUFE. La primera persona es el jefe de hogar.</p>';
    return h;
  },

  _edanFiltrarFamilias(q) {
    this._edanBuscado = q || '';
    const t = this._normFuerte(q || '');
    (document.querySelectorAll('#edanFormCuerpo [data-fam-txt]') || []).forEach(el => { el.style.display = !t || (el.dataset.famTxt || '').indexOf(t) !== -1 ? '' : 'none'; });
  },
  _edanHtmlVivienda(e, familia) {
    const k = e.hogares.findIndex(x => x.familia === familia), x = e.hogares[k];
    if (this._edanHogarAbierto === familia) return this._edanEditorHogar(k);
    const det = [x.tipoBien, x.estado, x.tenencia, { URBANO: 'Urbano', RURAL: 'Rural' }[x.zona], x.direccion || x.sector].filter(Boolean).join(' · ');
    return '<div class="edan-persona"><button type="button" class="edan-persona-res" data-edan-accion="hogar" data-fam="' + this._esc(familia) + '"><strong>Datos de la vivienda</strong><small>'
      + this._esc(this._edanHogarConDatos(x) ? det || 'Con datos' : 'Toque para completar') + '</small></button></div>';
  },

  _edanAccionCenso(b, acc) {
    const e = this._edan; const P = e.personas;
    const abrir = (i) => {
      this._edanPersonaAbierta = i; this._edanHogarAbierto = 0; this._edanRender();
      const ed = document.getElementById('edanPersonaEditor'); if (ed && ed.scrollIntoView) ed.scrollIntoView({ block: 'start' });
    };
    if (acc === 'familia' || acc === 'personaFam') {
      if (!e.secciones.avisoDatos) { this.toast('Primero marque que se informó al jefe de hogar.', 'error'); return; }
      if (e.censoFuera) { this.toast('Abra el EDAN con señal para editar el censo.', 'error'); return; }
      if (P.length >= 500) { this.toast('El censo admite hasta 500 personas por EDAN.', 'error'); return; }
      let p;
      if (acc === 'familia') {
        const fam = P.reduce((m, x) => Math.max(m, this._edanNumero(x && x.familia)), 0) + 1;
        p = this._edanPersonaVacia(fam); p.parentesco = 'Jefe de hogar';
        const antes = e.hogares[e.hogares.length - 1], x = this._edanHogarVacio(fam);
        x.fechaRufe = (antes && antes.fechaRufe) || this._edanHoy().fecha; x.sector = antes ? antes.sector : e.sector;
        if (antes) { x.zona = antes.zona; x.corregimiento = antes.corregimiento; }
        e.hogares.push(x);
      } else {
        const fam = this._edanNumero(b.dataset.fam) || 1;
        p = this._edanPersonaVacia(fam);
        const base = P.find(x => this._edanNumero(x.familia) === fam);
        if (base) ['zona', 'propiedad', 'estadoInmueble', 'aheAlim', 'aheNoAlim', 'matRehab', 'subArriendo'].forEach(k => { p[k] = base[k]; });
      }
      P.push(p);
      this._edanTocado();
      abrir(P.length - 1);
    } else if (acc === 'persona') {
      abrir(Number(b.dataset.i));
    } else if (acc === 'personaCerrar') {
      this._edanPersonaAbierta = -1; this._edanRender();
    } else if (acc === 'hogar') {
      this._edanPersonaAbierta = -1; this._edanHogarAbierto = Number(b.dataset.fam); this._edanRender();
      const ed = document.getElementById('edanHogarEditor'); if (ed && ed.scrollIntoView) ed.scrollIntoView({ block: 'start' });
    } else if (acc === 'hogarCerrar') {
      this._edanHogarAbierto = 0; this._edanRender();
    } else if (acc === 'filaHogar' || acc === 'quitarFilaHogar') {
      const lista = ((e.hogares[Number(b.dataset.k)] || {})[b.dataset.lista === 'animales' ? 'animales' : 'cultivos']);
      if (!lista) return;
      if (acc === 'quitarFilaHogar') lista.splice(Number(b.dataset.i), 1);
      else if (lista.length < 4) lista.push(b.dataset.lista === 'animales' ? { especie: '', cantidad: 0 } : { cultivo: '', unidad: '', area: '' });
      this._edanTocado(); this._edanRender();
    } else if (acc === 'quitarPersona') {
      const i = Number(b.dataset.i); const p = P[i]; if (!p) return;
      const nombre = [p.nombres, p.apellidos].filter(Boolean).join(' ') || 'esta persona';
      const ultima = P.filter(x => this._edanNumero(x.familia) === this._edanNumero(p.familia)).length === 1;
      this.confirmar('Quitar persona', '¿Quitar a ' + nombre + '?' + (ultima ? ' Es la única de la familia ' + p.familia + ': también se quitan los datos de su vivienda.' : '')).then(ok => {
        if (!ok || this._edan !== e) return;
        P.splice(i, 1);
        if (this._edanPersonaAbierta === i) this._edanPersonaAbierta = -1;
        else if (this._edanPersonaAbierta > i) this._edanPersonaAbierta--;
        this._edanTocado(); this._edanRender();
      });
    } else if (acc === 'imprimirRufe') {
      this._edanGuardarBorrador();
      this._imprimirCensoEDAN(e.id, true, Number(b.dataset.fam) || 0);
    } else if (acc === 'imprimirCenso') {
      this._edanGuardarBorrador();
      this._imprimirCensoEDAN(e.id);
    } else if (acc === 'csvCenso') {
      this._edanGuardarBorrador();
      this._exportarCensoCSV(e.id);
    }
  },

  // EDAN completo y con censo, para imprimir o exportar.
  async _edanConCenso(id) {
    let e = (this._edan && this._edan.id === id) ? JSON.parse(JSON.stringify(this._edan)) : null;
    if (!e) { try { e = await DB.obtenerEDAN(id); } catch (x) {} }
    if (!e) {
      if (!navigator.onLine) throw new Error('Sin señal: este EDAN está en el servidor.');
      const r = await fetch(URL_BACKEND, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ accion: 'obtenerEDAN', id }) });
      const d = await r.json();
      if (!d || d.ok !== true || !d.edan) throw new Error((d && d.error) || 'No se pudo consultar el EDAN.');
      e = d.edan;
    }
    e = this._edanNormalizar(e);
    if (e.censoFuera) {
      if (!navigator.onLine) throw new Error('Sin señal: el censo está en el servidor. Conéctese para imprimirlo o exportarlo.');
      Object.assign(e, await this._edanTraerCenso(id));
    }
    e.personas = this._edanPersonasUtiles(e);
    e.personas.sort((a, b) => a.familia - b.familia);
    this._edanAsegurarHogares(e);
    return e;
  },

  // rufe = una hoja por familia (FR-1703-SMD-69); sin rufe = la lista de personas (FR-1703-SMD-08). fam = solo esa familia.
  async _imprimirCensoEDAN(id, rufe, fam) {
    const w = window.open('', '_blank', 'width=1200,height=850');
    if (!w) { this.toast('El navegador bloqueó la ventana. Permita pop-ups e intente de nuevo.', 'error'); return; }
    try { w.opener = null; } catch (e) {}
    w.document.write('<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Preparando censo</title></head><body style="font-family:Arial,sans-serif;padding:32px">Generando censo EDAN…</body></html>');
    w.document.close();
    const escribir = (html) => { if (w.closed) return; w.document.open(); w.document.write(html); w.document.close(); };
    try {
      const e = await this._edanConCenso(id);
      if (!e.personas.length) { escribir('<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body style="font-family:Arial,sans-serif;padding:32px">Este EDAN no tiene personas en el censo.</body></html>'); return; }
      escribir(rufe ? this._edanRufeHtml(e, fam) : this._edanCensoHtml(e));
      if (!w.closed) this._imprimirCuandoCarguenImagenes(w, 10000);
    } catch (err) {
      escribir('<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body style="font-family:Arial,sans-serif;padding:32px">No se pudo generar el censo: ' + this._esc(err.message) + '</body></html>');
    }
  },

  /* RUFE: mismos campos, orden y códigos del FR-1703-SMD-69 versión 01, con el escudo del Cuerpo. Una hoja por familia;
     si tiene más de 10 personas sigue en otra hoja, como se hace en papel. */
  _edanRufeHtml(e, fam) {
    const esc = v => this._esc(String(v == null ? '' : v)), C = this._EDAN_CENSO;
    const escudo = this._escudoActual ? (this._escudoActual() || (typeof LOGO_SMALL !== 'undefined' ? LOGO_SMALL : '')) : '';
    const dia = f => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(f || ''); return m ? m[3] + '/' + m[2] + '/' + m[1] : ''; };
    const x = si => '<td class="x">' + (si ? 'X' : '') + '</td>';
    const cod = (lista, v, edad) => { const c = this._edanCodigoRufe(lista, v, edad); return c ? '<b>' + esc(c) + '</b>' : '<small>' + esc(v) + '</small>'; };
    const leyenda = (t, lista, cols) => '<div class="ley"><b>' + t + '</b><ol style="columns:' + cols + '">' + C[lista].slice(0, lista === 'tiposDoc' ? 10 : undefined).map(o => '<li>' + esc(o[1].replace(' · ', ' ')) + '</li>').join('') + '</ol></div>';
    const hojas = [];
    this._edanFamilias(e.personas).filter(f => !fam || f.familia === fam).forEach(f => {
      const h = e.hogares.find(y => y.familia === f.familia), P = f.idx.map(i => e.personas[i]), n = Math.ceil(P.length / 10);
      for (let i = 0; i < n; i++) hojas.push({ h, lista: P.slice(i * 10, i * 10 + 10), desde: i * 10, parte: n > 1 ? ' · Hoja ' + (i + 1) + ' de ' + n : '' });
    });
    const cuerpo = hojas.map(({ h, lista, desde, parte }) => {
      const personas = Array.from({ length: 10 }, (_, j) => {
        const p = lista[j] || {}, m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(p.fechaNac || ''), permiso = ['PPT', 'PEP'].indexOf(p.tipoDoc) !== -1 ? p.tipoDoc + ' ' : '';
        return '<tr><td class="c n">' + (desde + j + 1) + '</td><td>' + esc(p.nombres) + '</td><td>' + esc(p.apellidos) + '</td><td class="c">' + cod('tiposDoc', p.tipoDoc, p.edad) + '</td><td>' + esc(permiso + (p.numDoc || '')) + '</td><td class="c">' + cod('parentescos', p.parentesco) + '</td>'
          + ['M', 'F', 'T'].map(g => '<td class="c g">' + (p.genero === g ? '<b class="on">' + g + '</b>' : g) + '</td>').join('')
          + (m ? '<td class="c">' + m[3] + '</td><td class="c">' + m[2] + '</td><td class="c">' + m[1] + '</td>' : p.edad !== '' && p.edad != null ? '<td class="c" colspan="3">' + esc(p.edad) + ' años</td>' : '<td></td><td></td><td></td>')
          + '<td class="c">' + cod('etnias', p.etnia) + '</td><td>' + esc(p.telefono) + '</td></tr>';
      }).join('');
      const bienes = Array.from({ length: 7 }, (_, i) => '<tr><td>' + esc(C.bien[i]) + '</td>' + x(h.tipoBien === C.bien[i]) + '<td>' + esc(C.bien[i + 7]) + '</td>' + x(h.tipoBien === C.bien[i + 7]) + '</tr>').join('');
      const marcas = (t, l, v) => '<table><tr><th colspan="2">' + t + '</th></tr>' + l.map(o => '<tr><td>' + esc(o) + '</td>' + x(o === v) + '</tr>').join('') + '</table>';
      const agro = Array.from({ length: 4 }, (_, i) => { const c = h.cultivos[i] || {}, a = h.animales[i] || {}; return '<tr><td class="c n">' + (i + 1) + '</td><td>' + esc(c.cultivo) + '</td><td>' + esc(c.unidad) + '</td><td>' + esc(c.area) + '</td><td>' + esc(a.especie) + '</td><td>' + esc(a.cantidad || '') + '</td></tr>'; }).join('');
      return '<section class="hoja"><header>' + (escudo ? '<img src="' + esc(escudo) + '" alt="">' : '') + '<div><h1>Registro Unifamiliar de Emergencias (RUFE)</h1><div class="sub">Cuerpo de Bomberos Voluntarios de Inírida · Familia ' + esc(h.familia) + parte
        + '</div></div><div class="cod">Campos del formato<br><b>FR-1703-SMD-69</b> versión 01</div></header>'
        + '<table class="cab"><tr><th>Departamento</th><td>' + esc(e.departamento) + '</td><th>Evento</th><td>' + esc(this._edanTitulo(e)) + '</td><th rowspan="2">Fecha RUFE</th><td rowspan="2" class="c">' + dia(h.fechaRufe) + '</td></tr>'
        + '<tr><th>Municipio</th><td>' + esc(e.municipio) + '</td><th>Fecha evento</th><td>' + dia((e.secciones || {}).fechaEvento || e.fecha) + '</td></tr></table>'
        + '<div class="cuatro"><table><tr><th colspan="4">Ubicación del bien</th></tr><tr><td>Urbano</td>' + x(h.zona === 'URBANO') + '<td>Rural</td>' + x(h.zona === 'RURAL') + '</tr>'
        + [['Corregimiento', h.corregimiento], ['Vereda / sector / barrio', h.sector], ['Dirección', h.direccion]].map(r => '<tr><td>' + r[0] + '</td><td colspan="3"><b class="dato">' + esc(r[1]) + '</b></td></tr>').join('')
        + '<tr><th colspan="4">Alojamiento actual</th></tr><tr><td colspan="3">Lugar habitual de su residencia</td>' + x(h.alojamiento === 'HABITUAL') + '</tr><tr><td colspan="3">Evacuado fuera de su residencia</td>' + x(h.alojamiento === 'EVACUADO') + '</tr></table>'
        + marcas('Forma de tenencia', C.tenencia, h.tenencia) + marcas('Estado del bien', C.estado, h.estado) + '<table><tr><th colspan="4">Tipo de bien</th></tr>' + bienes + '</table></div>'
        + '<table class="gente"><thead><tr><th rowspan="2">N.º</th><th rowspan="2" style="width:17%">Nombre(s)</th><th rowspan="2" style="width:17%">Apellido(s)</th><th rowspan="2">Tipo de<br>documento</th><th rowspan="2" style="width:13%">Número de documento</th><th rowspan="2">Parentesco</th><th colspan="3" rowspan="2">Identidad<br>de género</th>'
        + '<th colspan="3">Fecha de nacimiento</th><th rowspan="2">Pertenencia<br>étnica</th><th rowspan="2" style="width:11%">N.º de teléfono</th></tr><tr><th>Día</th><th>Mes</th><th>Año</th></tr></thead><tbody>' + personas + '</tbody></table>'
        + '<div class="leyendas">' + leyenda('Tipo de documento', 'tiposDoc', 2) + leyenda('Parentesco', 'parentescos', 3) + leyenda('Pertenencia étnica', 'etnias', 1) + '</div>'
        + '<div class="abajo"><table class="agro"><tr><th colspan="6">Sector agropecuario</th></tr><tr><th>N.º</th><th style="width:28%">Tipo de cultivo</th><th style="width:19%">Unidad de medida</th><th>Área (cantidad)</th><th style="width:22%">Sector pecuario (especie)</th><th>Cantidad</th></tr>' + agro + '</table>'
        + '<div><div class="vobo"><div><b>Vo.Bo. CMGRD/CDGRD</b></div><div><b>Observaciones</b><p' + (String(h.observaciones || '').length > 260 ? ' class="largo"' : '') + '>' + esc(h.observaciones) + '</p></div></div>'
        + '<p class="nota">«Los datos personales solicitados serán tratados y almacenados de manera confidencial por la UNGRD con el fin de realizar análisis estadísticos y mejorar nuestros servicios; en ningún caso serán utilizados para otros propósitos, ni compartidos con terceros sin su consentimiento. '
        + 'Al proporcionar sus datos, usted manifiesta que ha leído y entendido la Política de Tratamiento de Datos de la entidad, disponible en: https://portal.gestiondelriesgo.gov.co/Documents/Ley_Transparencia/Politica-de-Tratamiento-de-Datos-Personales.pdf.»</p></div></div>'
        + '<p class="quien">Diligenció: <b>' + esc(e.elaboradoPor) + '</b>' + (e.cargo ? ', ' + esc(e.cargo) : '') + ' · ' + esc(e.entidad) + ' · ' + esc(e.id) + '</p></section>';
    }).join('');
    return '<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>RUFE — ' + esc(e.municipio) + ' — ' + esc(e.fecha) + '</title><style>'
      + this._docFuentes() + '@page{size:letter landscape;margin:0}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:Barlow,Arial,sans-serif;color:#16223f;margin:0;font-size:7.6pt}'
      + '.hoja{width:279mm;height:215mm;overflow:hidden;padding:7mm 9mm 5mm;break-after:page}.hoja:last-child{break-after:auto}'
      + 'header{display:flex;gap:10px;align-items:center;border-bottom:2.3pt solid #d81f27;padding-bottom:4px;margin-bottom:5px}header img{width:40px;height:40px;object-fit:contain}h1{font-family:Oswald,Arial,sans-serif;font-size:14pt;line-height:1.15;margin:0}.sub{color:#566074}.cod{margin-left:auto;text-align:right;font-size:7pt;color:#566074}.cod b{color:#16223f;font-size:8.6pt}'
      + 'table{width:100%;border-collapse:collapse}td,th{border:.5pt solid #9aa3ae;padding:1.2px 4px;vertical-align:middle;text-align:left;overflow-wrap:anywhere}th{background:#eceef1;font-weight:600;font-size:7pt;text-align:center;overflow-wrap:normal}.c{text-align:center}.x{width:16px;padding:0;text-align:center;font-weight:700;font-size:8.6pt}.dato{font-weight:600}small{font-size:6.4pt}'
      + '.cab{margin-bottom:5px}.cab th{width:11%;text-align:left}.cab td{font-weight:600;font-size:8.2pt}.cuatro{display:grid;grid-template-columns:34% 14% 14% 1fr;gap:8px;align-items:start;margin-bottom:5px}.cuatro td{height:4.3mm;padding:.6px 4px;font-size:7.2pt;line-height:1.1}'
      + '.gente tbody td{height:6.6mm;padding:0 4px;font-size:7.8pt;line-height:1.05}.g{width:17px;padding:0;color:#7d8696}.on{display:inline-block;min-width:13px;line-height:12px;border:1.3pt solid #16223f;border-radius:50%;color:#16223f}.n{color:#566074;width:18px}'
      + '.leyendas{display:grid;grid-template-columns:29% 45% 1fr;gap:10px;margin:4px 0}.ley{font-size:6.3pt;line-height:1.25}.ley ol{list-style:none;margin:0;padding:0;column-gap:8px}.ley li{break-inside:avoid}'
      + '.abajo{display:grid;grid-template-columns:47% 1fr;gap:10px}.agro td{height:5mm}.vobo{display:grid;grid-template-columns:42% 1fr;border:.5pt solid #9aa3ae}.vobo>div{height:23mm;padding:2px 4px;overflow:hidden;font-size:7pt}.vobo>div+div{border-left:.5pt solid #9aa3ae}.vobo p{margin:1px 0 0;overflow-wrap:anywhere}.vobo .largo{font-size:6.2pt;line-height:1.15}'
      + '.nota{font-size:5.9pt;line-height:1.25;font-style:italic;margin:3px 0 0}.quien{margin:4px 0 0;font-size:7pt}'
      + '</style></head><body>' + cuerpo + '</body></html>';
  },

  // 13 personas por hoja, 2 filas por persona (nombres / apellidos), como el FR-1703-SMD-08.
  _edanCensoHtml(e) {
    const esc = v => this._esc(String(v == null ? '' : v));
    const P = e.personas; const POR_HOJA = 13;
    const hojas = []; for (let i = 0; i < P.length; i += POR_HOJA) hojas.push(P.slice(i, i + POR_HOJA));
    const sino = v => (v === true || v === 'SI') ? 'SI' : 'NO';
    const ini = v => esc(String(v || '').charAt(0));
    const escudo = this._escudoActual ? (this._escudoActual() || (typeof LOGO_SMALL !== 'undefined' ? LOGO_SMALL : '')) : '';
    const total = hojas.length;
    const cuerpo = hojas.map((lista, h) => {
      const filas = lista.map((p, j) => {
        const n = h * POR_HOJA + j + 1;
        return '<tr><td rowspan="2" class="c">' + n + '</td><td rowspan="2" class="c">' + esc(p.familia) + '</td><td class="nom">' + esc(p.nombres) + '</td>'
          + '<td rowspan="2" class="c">' + esc(p.tipoDoc) + '</td><td rowspan="2">' + esc(p.numDoc) + '</td><td rowspan="2">' + esc(p.parentesco) + '</td>'
          + '<td rowspan="2" class="c">' + esc(p.genero) + '</td><td rowspan="2" class="c">' + esc(p.edad) + '</td><td rowspan="2">' + esc(p.etnia) + '</td>'
          + '<td rowspan="2">' + esc(p.estadoSalud) + '</td><td rowspan="2">' + esc(p.regimenSalud) + '</td>'
          + '<td rowspan="2" class="c">' + ini(p.zona) + '</td><td rowspan="2" class="c">' + ini(p.propiedad) + '</td><td rowspan="2">' + esc(p.estadoInmueble) + '</td>'
          + '<td rowspan="2" class="c">' + sino(p.aheAlim) + '</td><td rowspan="2" class="c">' + sino(p.aheNoAlim) + '</td><td rowspan="2" class="c">' + sino(p.matRehab) + '</td><td rowspan="2" class="c">' + sino(p.subArriendo) + '</td></tr>'
          + '<tr><td class="ape">' + esc(p.apellidos) + '</td></tr>';
      }).join('');
      return '<section class="hoja">'
        + '<header>' + (escudo ? '<img src="' + esc(escudo) + '" alt="">' : '') + '<div><h1>Censo de familias afectadas — EDAN</h1>'
        + '<div class="sub">Cuerpo de Bomberos Voluntarios de Inírida · Formato basado en FR-1703-SMD-08 (UNGRD) · Hoja ' + (h + 1) + ' de ' + total + '</div></div></header>'
        + '<table class="datos"><tr><td><b>Departamento</b> ' + esc(e.departamento) + '</td><td><b>Municipio</b> ' + esc(e.municipio) + '</td><td><b>Evento</b> ' + esc(this._edanTitulo(e))
        + '</td><td><b>Fecha</b> ' + esc(e.fecha) + '</td><td><b>Sector</b> ' + esc(e.sector) + '</td></tr></table>'
        + '<table class="censo"><thead><tr><th rowspan="2">Nº</th><th rowspan="2">Fam.</th><th rowspan="2">Nombres<br>Apellidos</th><th colspan="2">Documento</th><th rowspan="2">Parentesco con el jefe de hogar</th>'
        + '<th rowspan="2">Gén.</th><th rowspan="2">Edad</th><th rowspan="2">Etnia</th><th colspan="2">Salud</th><th colspan="3">Vivienda</th><th colspan="4">Necesidades</th></tr>'
        + '<tr><th>Tipo</th><th>Número</th><th>Estado</th><th>Régimen</th><th>U/R</th><th>P/A</th><th>Estado inmueble</th><th>AHE alim.</th><th>AHE no alim.</th><th>Mat. rehab.</th><th>Sub. arriendo</th></tr></thead>'
        + '<tbody>' + filas + '</tbody></table>'
        + '<table class="pie"><tr><td><b>Elaborado por</b> ' + esc(e.elaboradoPor) + (e.cargo ? ' — ' + esc(e.cargo) : '') + '</td><td><b>Entidad operativa</b> ' + esc(e.entidad)
        + '</td><td><b>Se informó al jefe de hogar sobre el uso de los datos</b> ' + (e.secciones && e.secciones.avisoDatos ? 'SI' : 'NO') + '</td></tr>'
        + '<tr><td colspan="3"><b>Observaciones</b> ' + esc(e.observaciones || '') + '</td></tr></table>'
        + '<div class="firmas"><div>Vo.Bo. CMGRD</div><div>Presidente CMGRD</div><div>Vo.Bo. CDGRD</div></div>'
        + '<p class="nota">U/R: urbano / rural · P/A: propia / arriendo · AHE: ayuda humanitaria de emergencia. Contiene datos personales (Ley 1581 de 2012): uso exclusivo de la gestión del riesgo.</p>'
        + '</section>';
    }).join('');
    return '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Censo EDAN — ' + esc(e.municipio) + ' — ' + esc(e.fecha) + '</title><style>'
      + this._docFuentes() + '@page{size:letter landscape;margin:0}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:Barlow,Arial,sans-serif;color:#16223f;margin:0;font-size:7.5pt}'
      + '.hoja{padding:9mm 10mm 7mm;break-after:page;page-break-after:always}.hoja:last-child{break-after:auto;page-break-after:auto}'
      + 'header{display:flex;gap:10px;align-items:center;border-bottom:2.3pt solid #d81f27;padding-bottom:5px;margin-bottom:5px}header img{width:42px;height:42px;object-fit:contain}'
      + 'h1{font-family:Oswald,Arial,sans-serif;font-size:12pt;margin:0;color:#16223f}.sub{font-size:7.5pt;color:#566074}'
      + 'table{width:100%;border-collapse:collapse;margin-bottom:4px}td,th{border:.5pt solid #9aa3ae;padding:2px 3px;vertical-align:middle}th{background:#eceef1;font-size:6.8pt}'
      + '.datos td,.pie td{font-size:7.5pt}.datos b,.pie b{display:block;font-size:6.3pt;color:#555;text-transform:uppercase}'
      + '.c{text-align:center}.nom{border-bottom:1px dotted #999}.ape{border-top:0}tbody tr{height:5.2mm}'
      + '.firmas{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:22px}.firmas div{border-top:.8pt solid #16223f;padding-top:3px;text-align:center}'
      + '.nota{font-size:6.5pt;color:#555;margin:4px 0 0}'
      + '</style></head><body>' + cuerpo + '</body></html>';
  },

  // CSV con las columnas del formato -08, para pegar en el Excel oficial si el CMGRD lo pide.
  _edanCsv(e) {
    const celda = v => { let s = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
    const sino = v => (v === true || v === 'SI') ? 'SI' : 'NO';
    const cab = ['Departamento', 'Municipio', 'Evento', 'Fecha evaluación', 'Sector', 'Familia', 'Nº', 'Nombres', 'Apellidos', 'Tipo documento', 'Número documento',
      'Parentesco con el jefe de hogar', 'Género', 'Edad', 'Etnia', 'Estado de salud', 'Afiliación régimen de salud', 'Ubicación', 'Propiedad', 'Estado del inmueble',
      'AHE alimentaria', 'AHE no alimentaria', 'Materiales rehabilitación vivienda', 'Subsidio de arriendo',
      'Fecha de nacimiento', 'Teléfono', 'Fecha RUFE', 'Corregimiento', 'Vereda, sector o barrio del bien', 'Dirección del bien', 'Alojamiento actual', 'Forma de tenencia', 'Estado del bien', 'Tipo de bien', 'Cultivos', 'Animales', 'Observaciones de la familia'];
    const deLaFamilia = p => { const x = e.hogares.find(y => y.familia === p.familia) || this._edanHogarVacio(0);
      return [x.fechaRufe, x.corregimiento, x.sector, x.direccion, { HABITUAL: 'Lugar habitual', EVACUADO: 'Evacuado' }[x.alojamiento], x.tenencia, x.estado, x.tipoBien,
        x.cultivos.map(c => [c.cultivo, c.area, c.unidad].filter(Boolean).join(' ')).join(', '), x.animales.map(c => [c.especie, c.cantidad].filter(Boolean).join(' ')).join(', '), x.observaciones]; };
    const filas = e.personas.map((p, i) => [e.departamento, e.municipio, this._edanTitulo(e), e.fecha, e.sector, p.familia, i + 1, p.nombres, p.apellidos, p.tipoDoc, p.numDoc,
      p.parentesco, p.genero, p.edad, p.etnia, p.estadoSalud, p.regimenSalud, p.zona, p.propiedad, p.estadoInmueble, sino(p.aheAlim), sino(p.aheNoAlim), sino(p.matRehab), sino(p.subArriendo), p.fechaNac, p.telefono].concat(deLaFamilia(p)));
    return '﻿' + [cab].concat(filas).map(r => r.map(celda).join(';')).join('\r\n') + '\r\n';
  },

  async _exportarCensoCSV(id) {
    try {
      const e = await this._edanConCenso(id);
      if (!e.personas.length) { this.toast('Este EDAN no tiene personas en el censo.', 'info'); return; }
      const blob = new Blob([this._edanCsv(e)], { type: 'text/csv;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'EDAN_censo_' + String(e.fecha || '').replace(/[^0-9-]/g, '') + '_' + String(e.id).replace(/[^A-Z0-9-]/g, '') + '.csv';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      this.toast('CSV exportado. Contiene datos personales: compártalo solo con el CMGRD.', 'exito');
    } catch (err) { this.toast('Error: ' + err.message, 'error'); }
  },

  // ── v6.69: registro fotográfico (hasta 4 por grupo, 12 por EDAN) ──
  /* La foto se comprime en el teléfono (1280 px, JPEG 0.7 ≈ 200 KB, igual que los reportes) y
     vive en el EDAN local hasta el envío; el servidor la sube a Drive y devuelve la URL, que
     reemplaza la foto local. Así el teléfono no se llena y nada se reenvía dos veces. */
  _EDAN_FOTO_SECC: { evento: 'Evento', vivienda: 'Viviendas y edificaciones', lineas: 'Vías y servicios' },

  _edanFotoSrc(ft, tam) {
    if (!ft) return '';
    if (ft.data && /^data:image\//.test(ft.data)) return ft.data;
    const m = String(ft.url || '').match(/\/d\/([A-Za-z0-9_-]{10,})|[?&]id=([A-Za-z0-9_-]{10,})/);
    return m ? 'https://drive.google.com/thumbnail?id=' + (m[1] || m[2]) + '&sz=' + (tam || 'w400') : '';
  },

  _eFotos(seccion, titulo, ayuda) {
    const todas = this._edan.fotos || [];
    const mias = todas.map((ft, i) => ({ ft, i })).filter(x => x.ft.seccion === seccion);
    const lleno = mias.length >= 4 || todas.length >= 12;
    return '<section class="edan-card"><h3>' + this._esc(titulo) + '</h3>' + (ayuda ? '<p class="edan-ayuda edan-ayuda-top">' + this._esc(ayuda) + '</p>' : '')
      + '<div class="edan-fotos">' + mias.map(({ ft, i }) => {
        const src = this._edanFotoSrc(ft);
        return '<div class="edan-foto"><div class="edan-foto-img">' + (src ? '<img src="' + this._esc(src) + '" alt="Foto ' + (i + 1) + '" loading="lazy">' : '') + '</div>'
          + (ft.url ? '<span class="edan-foto-ok">En Drive</span>' : '<span class="edan-foto-pend">Por enviar</span>')
          + '<input type="text" data-edan="fotos.' + i + '.nota" maxlength="200" placeholder="Nota (opcional)" value="' + this._esc(ft.nota || '') + '">'
          + '<button type="button" class="edan-quitar" data-edan-accion="quitarFoto" data-i="' + i + '">Quitar</button></div>';
      }).join('') + '</div>'
      + (lleno ? '<p class="edan-ayuda">' + (todas.length >= 12 ? 'Llegó al máximo de 12 fotos por EDAN.' : 'Máximo 4 fotos en este grupo.') + '</p>'
        : '<label class="edan-btn-agregar edan-foto-btn">+ Tomar o elegir foto<input type="file" accept="image/*" data-edan-foto="' + seccion + '" hidden></label>')
      + '</section>';
  },

  async _edanAgregarFoto(seccion, file) {
    if (!this._edan) return;
    const e = this._edan;
    if (['evento', 'vivienda', 'lineas'].indexOf(seccion) === -1) return;
    if ((e.fotos || []).length >= 12 || (e.fotos || []).filter(x => x.seccion === seccion).length >= 4) { this.toast('Máximo 4 fotos por grupo y 12 por EDAN.', 'error'); return; }
    try {
      const data = await this.comprimirImagen(file, 1280, 0.7);
      if (this._edan !== e) return;
      e.fotos = e.fotos || [];
      e.fotos.push({ seccion, nota: '', data });
      this._edanTocado();
      this._edanRender();
    } catch (err) { this.toast('No se pudo procesar la foto', 'error'); }
  },

  async _edanQuitarFoto(i) {
    const e = this._edan; if (!e || !e.fotos || !e.fotos[i]) return;
    const ok = await this.confirmar('Quitar foto', '¿Quitar esta foto del EDAN?');
    if (!ok || this._edan !== e) return;
    e.fotos.splice(i, 1);
    this._edanTocado();
    this._edanRender();
  },

  // ── Impresión del consolidado (orden del formato FR-1703-SMD-09) ──
  async _imprimirEDAN(id) {
    // La ventana se abre antes del primer await para conservar el gesto del usuario (sin noopener).
    const w = window.open('', '_blank', 'width=900,height=1200');
    if (!w) { this.toast('El navegador bloqueó la ventana. Permita pop-ups e intente de nuevo.', 'error'); return; }
    try { w.opener = null; } catch (e) {}
    w.document.write('<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Preparando EDAN</title></head><body style="font-family:Arial,sans-serif;padding:32px">Generando consolidado EDAN…</body></html>');
    w.document.close();
    try {
      let e = null;
      if (this._edan && this._edan.id === id) e = JSON.parse(JSON.stringify(this._edan));
      if (!e) { try { e = await DB.obtenerEDAN(id); } catch (x) {} }
      if (!e) {
        const r = await fetch(URL_BACKEND, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ accion: 'obtenerEDAN', id }) });
        const d = await r.json();
        if (!d || d.ok !== true || !d.edan) throw new Error((d && d.error) || 'No se pudo consultar el EDAN.');
        e = d.edan;
      }
      if (w.closed) return;
      w.document.open();
      w.document.write(this._edanHtmlImpresion(this._edanNormalizar(e)));
      w.document.close();
      this._imprimirCuandoCarguenImagenes(w, 10000);
    } catch (err) {
      try { w.document.open(); w.document.write('<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body style="font-family:Arial,sans-serif;padding:32px">No se pudo generar el EDAN: ' + this._esc(err.message) + '</body></html>'); w.document.close(); } catch (x) {}
    }
  },

  _edanHtmlImpresion(e) {
    const esc = v => this._esc(String(v == null ? '' : v));
    const C = this._EDAN_CAT; const S = e.secciones || {};
    const est = v => v ? esc(v) : '<span class="ne">No evaluado</span>';
    const num = v => esc(this._edanNumero(v));
    const pesos = v => { const n = this._edanNumero(v, 1e12); return n ? '$ ' + esc(n.toLocaleString('es-CO')) : '—'; };
    const vacio = '<p class="ne">No evaluado</p>';
    const tabla = (cab, filas) => filas.length ? '<table><thead><tr>' + cab.map(c => '<th>' + esc(c) + '</th>').join('') + '</tr></thead><tbody>' + filas.join('') + '</tbody></table>' : vacio;
    const tr = celdas => '<tr>' + celdas.map(c => '<td>' + c + '</td>').join('') + '</tr>';
    const escudo = this._escudoActual ? (this._escudoActual() || (typeof LOGO_SMALL !== 'undefined' ? LOGO_SMALL : '')) : '';
    const zonas = S.zonas || [];
    const sumZ = k => zonas.reduce((a, z) => a + this._edanNumero(z && z[k]), 0);
    const evento = this._EDAN_EVENTOS.map(t => '<span class="op">' + (e.tipoEvento === t ? '☒' : '☐') + ' ' + esc(t) + '</span>').join('')
      + (e.tipoEvento === 'Otro' ? '<div><strong>¿Cuál?</strong> ' + esc(e.eventoOtro || '—') + '</div>' : '');
    const conEstado = (obj, cat, extra) => tabla(['Elemento', 'Estado'].concat(extra ? extra.map(x => x[1]) : []),
      cat.map(([k, t]) => { const o = (obj || {})[k] || {}; return tr([esc(t), est(o.estado)].concat(extra ? extra.map(x => esc(o[x[0]] || '')) : [])); }));
    const sec = (n, t, html) => '<section><h2>' + n + '. ' + esc(t) + '</h2>' + html + '</section>';
    const salud = (S.salud || []).map(s => tr([esc(s.nombre || '—'), s.servicio ? esc(s.servicio) : '<span class="ne">No evaluado</span>',
      esc(C.saludFlags.filter(([k]) => s[k]).map(([, t]) => t).join(', ') || '—')]));
    const necesidades = (e.necesidades || []).map(x => tr([esc(x.sector || '—'), esc(x.necesidad || '—'), esc((this._edanNumero(x.cantidad) || '') + (x.unidad ? ' ' + x.unidad : '')), esc(x.equipos || '—'), pesos(x.costo)]));
    const agroFilas = C.agro.map(([k, t]) => { const o = (S.agro || {})[k] || {}; return C.agroCampos.some(([c]) => this._edanDecimal(o[c])) ? tr([esc(t)].concat(C.agroCampos.map(([c], i) => i >= 2 ? pesos(o[c]) : (c === 'hectareas' ? esc(String(this._edanDecimal(o[c]) || '0').replace('.', ',')) : num(o[c]))))) : ''; }).filter(Boolean);
    const comFilas = C.comercio.map(([k, t]) => { const o = (S.comercio || {})[k] || {}; return this._edanNumero(o.afectados) ? tr([esc(t), num(o.afectados)]) : ''; }).filter(Boolean);
    return this._docEnvolver({
      titulo: 'EDAN — ' + this._edanTitulo(e) + ' — ' + (e.municipio || ''),
      documento: 'Consolidado de evaluación de daños y análisis de necesidades — EDAN',
      rotulo: 'EDAN · versión ' + (e.rev || 0),
      numero: e.id || '',
      intro: 'Formato basado en FR-1703-SMD-09 (UNGRD); las familias van en el RUFE. Generado ' + this._fechaHora24(new Date()),
      pie: 'Documento de apoyo generado por la app. No reemplaza el visto bueno del CMGRD ni el reporte oficial a la UNGRD. Costos: estimación del evaluador.',
      css: ".doc-contenido section{break-inside:avoid}.doc-contenido h3{font-size:8.6pt;font-weight:600;margin:6pt 0 1pt}.kv{display:grid;grid-template-columns:1fr 1fr;column-gap:18pt}.kv div{border-bottom:.45pt solid #d9dde3;padding:3pt 0;overflow-wrap:anywhere}.kv b{display:block;font-size:7.3pt;font-weight:600;color:#566074}.op{display:inline-block;width:32%;font-size:8pt;margin:1px 0}.ne{color:#566074;font-style:italic}.firmas{display:grid;grid-template-columns:repeat(3,1fr);gap:18pt;margin-top:34pt;break-inside:avoid}.firmas div{border-top:.8pt solid #16223f;padding-top:4pt;font-size:8pt;text-align:center}.fotos{display:grid;grid-template-columns:repeat(3,1fr);gap:7pt}.fotos figure{margin:0;break-inside:avoid}.fotos img{width:100%;height:120pt;object-fit:cover;border:.6pt solid #9aa3ae;display:block}.fotos figcaption{font-size:7.2pt;color:#566074}@media print{.doc-contenido section{break-inside:auto}}",
      cuerpo: ''
      + sec(1, 'Datos generales', '<div class="kv">'
        + [['Departamento', e.departamento], ['Municipio', e.municipio], ['Fecha de la evaluación', e.fecha], ['Hora', e.hora], ['Sector / barrio / vereda', e.sector],
          ['Dirección', e.direccion], ['Punto de referencia', e.referencia], ['Coordenadas GPS', e.gps], ['Consecutivo del incidente', e.consecutivoIncidente],
          ['Quien diligencia', [e.elaboradoPor, e.cargo].filter(Boolean).join(' — ')], ['Entidad', e.entidad]]
          .map(([k, v]) => '<div><b>' + esc(k) + '</b>' + (v ? esc(v) : '—') + '</div>').join('') + '</div>')
      + sec(2, 'Tipo de evento', evento)
      + sec(3, 'Descripción del evento', '<p><strong>Descripción:</strong> ' + (e.descripcion ? esc(e.descripcion) : '<span class="ne">No evaluado</span>') + '</p>'
        + '<p><strong>Magnitud:</strong> ' + (e.magnitud ? esc(e.magnitud) : '<span class="ne">No evaluado</span>') + '</p>'
        + '<h3>Zonas afectadas</h3>' + tabla(['Sector', 'Viviendas', 'Familias', 'Personas'], zonas.map(z => tr([esc(z.sector || '—'), num(z.viviendas), num(z.familias), num(z.personas)]))
          .concat(zonas.length ? [tr(['<strong>Total</strong>', '<strong>' + sumZ('viviendas') + '</strong>', '<strong>' + sumZ('familias') + '</strong>', '<strong>' + sumZ('personas') + '</strong>'])] : []))
        + '<h3>Eventos secundarios</h3>' + tabla(['Evento', 'Barrios / veredas', 'Riesgo'], (S.secundarios || []).map(s => tr([esc(s.evento || '—'), esc(s.barrios || '—'), esc(s.riesgo || '—')]))))
      + sec(4, 'Población afectada', tabla(['Heridos', 'Muertos', 'Desaparecidos', 'Familias afectadas', 'Personas afectadas'],
        [tr([num(e.heridos), num(e.muertos), num(e.desaparecidos), num(e.familiasAfectadas), num(e.personasAfectadas)])]))
      + sec(5, 'Instalaciones de salud', tabla(['Instalación', 'Servicio', 'Condición'], salud))
      + sec(6, 'Vivienda', tabla(['Zona', 'Averiadas', 'Destruidas'], [tr(['Urbana', num(e.vivUrbAveriadas), num(e.vivUrbDestruidas)]), tr(['Rural', num(e.vivRurAveriadas), num(e.vivRurDestruidas)])]))
      + sec(7, 'Edificaciones públicas', conEstado(S.edificaciones, C.edificaciones, [['nota', 'Nota']]))
      + sec(8, 'Telecomunicaciones', conEstado(S.telecom, C.telecom))
      + sec(9, 'Vías', tabla(['Tramo', 'Estado', '¿Entra la máquina?', 'Comentario'], (S.vias || []).map(v => tr([esc(v.tramo || '—'), v.estado ? esc(v.estado) : '<span class="ne">No evaluado</span>', esc(v.pasoMaquina || '—'), esc(v.comentario || '—')]))))
      + sec(10, 'Infraestructura de transporte', conEstado(S.transporte, C.transporte, [['descripcion', 'Descripción']]))
      + sec(11, 'Servicios esenciales', tabla(['Servicio', 'Estado', 'Familias sin servicio', 'Personas sin servicio', 'Descripción', 'Recuperación'],
        C.servicios.map(([k, t]) => { const o = (S.servicios || {})[k] || {}; return tr([esc(t), est(o.estado), num(o.familiasSin), num(o.personasSin), esc(o.descripcion || '—'), esc(o.recuperacion || '—')]); })))
      + sec(12, 'Sector agropecuario', tabla(['Subsector'].concat(C.agroCampos.map(x => x[1])), agroFilas))
      + sec(13, 'Comercio y empresas', tabla(['Tipo', 'Establecimientos afectados'], comFilas))
      + sec(14, 'Análisis de necesidades', tabla(['Sector', 'Necesidad', 'Cantidad', 'Equipos o elementos requeridos', 'Costo estimado'], necesidades))
      + ((e.personas || []).length || Number(e.numPersonas) ? '<p><strong>Familias registradas (RUFE, FR-1703-SMD-69):</strong> ' + esc((e.personas || []).length || Number(e.numPersonas)) + ' persona(s), en documento aparte.</p>' : '')
      + ((e.fotos || []).length ? sec(15, 'Registro fotográfico', '<div class="fotos">' + e.fotos.map((ft, i) => { const src = this._edanFotoSrc(ft, 'w800'); return src ? '<figure><img src="' + esc(src) + '" alt=""><figcaption>Foto ' + (i + 1) + ' · ' + esc(this._EDAN_FOTO_SECC[ft.seccion] || '') + (ft.nota ? ' — ' + esc(ft.nota) : '') + '</figcaption></figure>' : ''; }).join('') + '</div>') : '')
      + sec((e.fotos || []).length ? 16 : 15, 'Observaciones', e.observaciones ? '<p>' + esc(e.observaciones) + '</p>' : '<p class="ne">Sin observaciones.</p>')
      + '<div class="firmas"><div>Quien diligencia<br><strong>' + esc(e.elaboradoPor || '') + '</strong>' + (e.cargo ? '<br>' + esc(e.cargo) : '') + '</div>'
      + '<div>Verifica<br><strong>Coordinador CMGRD</strong></div><div>Aprueba el envío<br><strong>Alcalde municipal</strong></div></div>'
    });
  }
};

// Cerrar menú usuario al tocar afuera
document.addEventListener('click', (e) => {
  const userMenu = document.getElementById('userMenu');
  const userAvatar = document.getElementById('userAvatar');
  if (userMenu && userMenu.classList.contains('visible')) {
    if (!userMenu.contains(e.target) && !userAvatar.contains(e.target)) {
      userMenu.classList.remove('visible');
    }
  }
});

window.addEventListener('DOMContentLoaded', () => app.init());

/* v6.38: RIPPLE global — una onda en el punto del toque sobre CUALQUIER botón.
   Delegado en captura (funciona aunque el botón corte la propagación). No toca la
   lógica: solo agrega/quita un <span> decorativo. Se respeta reduced-motion (el CSS
   lo oculta). */
document.addEventListener('pointerdown', (e) => {
  const b = e.target.closest && e.target.closest('button');
  if (!b || b.disabled) return;
  try {
    const r = b.getBoundingClientRect();
    const s = document.createElement('span');
    s.className = 'cbvi-ripple';
    const size = Math.max(r.width, r.height);
    s.style.width = s.style.height = size + 'px';
    s.style.left = (e.clientX - r.left - size / 2) + 'px';
    s.style.top = (e.clientY - r.top - size / 2) + 'px';
    b.appendChild(s);
    setTimeout(() => { try { s.remove(); } catch (er) {} }, 560);
  } catch (er) {}
}, true);

document.addEventListener('input', (e) => {
  if (e.target.closest('#pantallaForm')) { app.actualizarProgreso(); app._programarAutoguardado(); }
});
document.addEventListener('change', (e) => {
  if (e.target.closest('#pantallaForm')) { app.actualizarProgreso(); app._programarAutoguardado(); }
});

/* v6.33: red de seguridad extra del autoguardado — vaciar YA cuando la app pasa
   a segundo plano o se está por cerrar (el WebView de gama baja mata la app sin
   avisar). Mejor un guardado de más que perder un reporte a medio dictar. */
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') { app._autoguardarBorrador(); app._asistGuardarBorrador(); }
});
window.addEventListener('pagehide', () => { app._autoguardarBorrador(); app._asistGuardarBorrador(); });
// v6.67: el EDAN abierto también se guarda como borrador local al ocultar la app.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden' && app.pantallaActual === 'pantallaEDANForm') app._edanGuardarBorrador();
});
