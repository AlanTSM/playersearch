# Portada web — plantillas para el foro de pruebas

Preparadas el 25/12/2026 desde `../index.html` (maqueta v7) y las plantillas
por defecto de TSM (index_body 204 líneas, index_box 117, overall_header 420,
todas «Valor por defecto», sin modificar; ver `../backups-plantillas/NOTA-COPIAS.md`).

## Archivos listos para pegar

- `index_body.txt` — pegar entero en Visualización → Plantillas → General →
  `index_body`. Añade: envoltorio `.tsm-portada`, cabecera con logo externo,
  accesos rápidos, botón Vista web/Vista foro y todo el CSS encapsulado bajo
  `.tsm-portada` (63 selectores, ninguno fuera). Todos los bloques y variables
  nativos se conservan (mensaje admin, login cabecera/pie, chatbox,
  `{BOARD_INDEX}`, quién está en línea/cifras, leyenda).
- `index_box.txt` — pegar entero en `index_box`. Bucles nativos intactos
  (catrow/tablehead/cathead/forumrow/catfoot/tablefoot, inc, ads, avatar,
  moderadores): solo se añaden clases `tsm-*`. El motor rellena categorías,
  foros, descripciones, temas/mensajes, último mensaje, indicador de nuevos
  (icono de carpeta) y oculta Área privada según permisos reales.
- `vista-previa-simulada.html` — simulación local con la estructura del foro de
  pruebas (INICIO/COMPETICIONES/COMUNIDAD/ÁREA PRIVADA, 12 foros) usando el
  mismo CSS y clases, para ver el aspecto sin tocar ningún foro.
- `overall_header` NO se toca en esta fase: sesión, MP, notificaciones y
  toolbar siguen nativos, como recomendó Relevito.

## Antes de pegar: logo externo

La plantilla carga `https://alantsm.github.io/playersearch/logo-tsm.webp`
(131.778 bytes, 1100×518; nunca base64). Ese archivo aún NO está subido:
hay que publicar `../logo-tsm.webp` en `AlanTSM/playersearch` main con ese
nombre. Si no carga, la cabecera muestra automáticamente el título de texto
«TSM · TuSoccerManager · Desde 2010», así que la prueba no se rompe.

## Orden de aplicación (solo foro de pruebas)

1. Entrar como Admin (fundador) en tsm-portada-prueba.foroactivo.com.
2. Pegar `index_box.txt`, guardar y **publicar** la plantilla.
3. Pegar `index_body.txt`, guardar y **publicar**.
4. Recargar el índice y comprobar: tarjetas por categoría, último mensaje
   real en cada foro, Área privada visible solo con permisos, sesión/MP
   nativos en la cabecera del foro, botón Vista foro ↔ Vista web, móvil.
5. Probar como invitado (desconectado): no debe verse Área privada y debe
   aparecer el formulario de acceso nativo.

## Vuelta atrás

Borrar la personalización de cada plantilla / restaurar «Valor por defecto»
en index_body e index_box. Como en TSM real ambas están sin modificar, no hay
nada que perder; en el foro de pruebas igual (32 plantillas por defecto).

## Pendiente para fases siguientes (no incluido a propósito)

- Iconos SVG ilustrativos por foro de la maqueta: requieren mapear cada foro
  (en producción, por nombre/ID); en esta fase el icono es el de carpeta
  nativo (que además marca mensajes nuevos).
- Menú lateral de categorías y bloque calendario/escudos: fijos de la
  maqueta, se añaden encima cuando la base nativa esté validada.
- Cabecera propia completa (desplegables/MP): solo si se toca
  overall_header, con copia previa y prueba aparte.
- Accesos rápidos apuntan a herramientas reales y a `/search` del propio
  foro; en producción se cambiarán por Quiniela/Revista del momento.

## Corrección 25/12/2026: Vista foro = original exacto

Gary detectó que Vista foro no era el diseño original. Causa: el CSS del
skin seguía aplicándose y solo se revertía parte; además el botón estaba
dentro del hero, que se ocultaba en Vista foro. Ahora todo el CSS del skin
va bajo `.tsm-portada.vista-web`: sin esa clase no se aplica ni una regla
del skin (solo queda la barrita del botón) y el diseño es el original.
El botón vive fuera del hero, visible en ambas vistas, y la elección se
guarda en `localStorage` (`tsm-vista`), así persiste al recargar.
Por defecto (primera visita): Vista web. Copias previas:
`*.bak-antes-vista-foro-exacta-20261225`.

## Corrección 25/12/2026 (2): toggle sin script inline

ForoActivo no ejecuta el `<script>` inline de la plantilla, así que el
botón no hacía nada. Ahora: clase `vista-web` por defecto en el HTML,
botón con `onclick` puro (alterna clase, texto y `localStorage`), y
`toggle-vista.js` para pegar en Módulos → Gestión de los códigos
Javascript (posición: En el índice), que reaplica la elección guardada
al cargar y engancha el clic si el onclick desapareciera. Orden nuevo:
pegar/publicar `index_body.txt` y crear el código JS con
`toggle-vista.js`. Copia previa: `index_body.txt.bak-antes-onclick-20261225`.

## Pulido 25/12/2026 (3): barra, escudos, iconos, calendario, menú lateral

Gary pidió ver las partes que faltaban tal como quedarían en TSM. Todo va
dentro de `.tsm-portada` y solo se muestra en Vista web (en Vista foro se
oculta y queda el diseño original exacto):

- Barra de navegación como la de TSM: TSM TV, Páginas ▾ (Directorio,
  Minijuegos), Buscar jugadores, Clasificaciones y datos ▾ (clasificaciones
  + Central de datos/Archivo Histórico/quinielas), Tu Presupuesto ▾ y
  Mi cuenta/MP solo con sesión (`switch_user_logged_in`), Tutorial e
  Iniciar sesión/Registrarse solo para invitados (`switch_user_logged_out`).
  Desplegables pegados al botón (`top:100%`, sin hueco): hover por CSS y
  clic por JS. Enlaces de contenido a TSM real para verlo exacto; MP/perfil
  relativos, para que usen la sesión del foro donde se pegue. Sin contadores
  de MP/notificaciones inventados: eso sigue en la cabecera nativa.
- Escudos Europa (24) / América (12) a 30 px, pestañas como la maqueta,
  enlaces de plantilla Dropbox exactos de la maqueta v7.
- Calendario de diciembre exacto de la maqueta (Libertadores/Copa TSM/
  Liga-SLA). OJO producción: es fijo; habrá que actualizarlo cada mes o
  alimentarlo del calendario oficial t45530, no dejarlo fosilizado.
- Iconos SVG ilustrativos propios por foro (28 de la maqueta + alias del
  foro de pruebas: Primera/Segunda/Superliga/Copas Europeas/Periódico),
  inyectados por `toggle-vista.js` según el nombre del foro, sustituyendo
  la carpeta nativa y conservando puntito verde si hay mensajes nuevos.
- Menú lateral fijo de secciones (solo ≥1280 px, solo Vista web) con
  anclas que el JS pone a cada categoría real y a cifras.
- `toggle-vista.js` corregido según lo verificado en el foro de pruebas:
  quita el `onclick` y engancha el clic siempre (antes solo si no había
  onclick, y ForoActivo lo conserva sin ejecutar el script inline).

Orden: re-pegar/publicar `index_body.txt` y sustituir el código JS
«toggle-vista» por el nuevo `toggle-vista.js` (En el índice).
`index_box.txt` sin cambios. Copias previas: `*.bak-antes-pulido-20261225`.

## Arreglo pulido 25/12/2026 (4): Vista foro, barra, título, calendario

- Vista foro en blanco: los iconos SVG inyectados solo tenían tamaño en
  Vista web y sustituían la carpeta nativa. Ahora el JS conserva la img
  nativa junto al icono; Vista web muestra icono y oculta img, Vista foro
  oculta icono y muestra la tabla original (con resets explícitos).
- Barra en dos líneas: `flex-wrap:nowrap`, botones más compactos
  (12,5 px, padding 7/9, gap 5) y centrada; en ≤900 px sí envuelve.
- Título cortado: hero/categoría/foro/calendario con line-height,
  overflow-wrap y letter-spacing reducido, sin recorte.
- `????` en calendario: ForoActivo manglaba emojis/acentos al pegar.
  `index_body.txt` va ahora en ASCII puro con entidades numéricas
  (trofeo/balón/acentos) y `toggle-vista.js` con escapes `\uXXXX`.
  Día marcado actualizado al 25.
- Orden: re-pegar/publicar `index_body.txt` y sustituir el JS
  «toggle-vista». `index_box.txt` sin cambios. Copias previas:
  `*.bak-antes-arreglo-pulido-20261225`.

## Pulido 25/12/2026 (noche, Gary)
- Icono «i» en esquina superior izquierda de cada tarjeta: descripción del
  subforo en tooltip al pasar el cursor (y con foco); descripción ya no
  ocupa sitio en la tarjeta. Solo Vista web.
- Barra lateral dentro del recuadro principal (absolute, no fixed fuera).
- «Clasificaciones y datos» exacto al TSM actual: 7 competiciones
  (h100/h102/h182/h180/h181/h183/h188) + DATOS E HISTÓRICO con Central
  de datos y Archivo Histórico. Sin h132 ni quinielas.
- Sin recuadro de login entre tarjetas y «¿Quién está en línea?»
  (solo Vista web; Vista foro original intacta).
- «¿Quién está en línea?» en 4 recuadros (mensajes, usuarios, en línea,
  récord) parseados de las variables nativas + último usuario y nombres
  en línea debajo. Tabla nativa oculta solo en Vista web.
- Copias previas *.bak-antes-pulido2-20261225. Publicado commit db3309e,
  verificado byte a byte lo servido. Pendiente: re-pegar en foro de pruebas.

## Arreglo parseo «¿Quién está en línea?» 25/12/2026 (noche)
- Frases reales de ForoActivo: «han publicado un total de X mensajes»,
  «Tenemos X miembros registrados» (singular: «1 miembro registrado»,
  «1 mensaje»), «En total hay 1 usuario en línea» y «El record de
  usuarios en línea fue de X» (record SIN tilde). El parseo anterior
  solo cubría plurales con «usuarios registrados» y «récord», así que
  en el foro de pruebas salían guiones.
- Regex ahora singular/plural (mensaje(s), miembro(s)/usuario(s)
  registrado(s), usuario(s) en línea), «un total de» opcional,
  record/récord y miles con punto/coma. Probado en Node con casos
  singular, plural TSM (564.904 / 2.524) y variante con tilde.
- Solo cambia `toggle-vista.js`; `index_body.txt`/`index_box.txt`
  sin cambios. Copias previas *.bak-antes-parseo-quien-linea-20261225.

## Feedback Relevito #571385, 26/12/2026
- JS duplicado/anidado: guarda global `window.__tsmPortadaWeb` (la segunda
  copia del script no hace nada) y guardas por DOM en iconos/info, ademas
  de los expandos, por si `aplicar()` entra por DOMContentLoaded y por el
  intervalo. Re-pegar el JS sustituyendo la entrada existente, sin crear
  otra entrada en Gestion de codigos Javascript.
- Regex «¿Quién está en línea?»: acentos opcionales (linea/ultimo/record),
  miles agrupados con punto/coma, singular/plural y variantes de frase;
  fuera el fallback que podia agarrar la fecha del record. El ultimo
  usuario ya no se repite en la lista de nombres en linea. Probado en
  Node: TSM (564.904/2.524/12/382), foro de pruebas (13/1/1/2), singular
  extremo y sin acentos.
- Tooltip «i»: ya no vive dentro del td de la tarjeta. Un unico tooltip
  compartido cuelga de `.tsm-portada` y el JS lo posiciona junto al boton
  al pasar el cursor, con foco o clic; se oculta al salir y al pasar a
  Vista foro. Asi no lo recorta ni lo tapa la celda/tabla.
- TSM TV: enlace real de la barra actual,
  https://www.youtube.com/@KevinAnthony_TSM (pestana nueva), en vez de
  la portada del foro.
- Copias previas *.bak-antes-feedback-relevito-20261226. `index_box.txt`
  sin cambios. Orden: re-pegar/publicar `index_body.txt` y sustituir el
  JS «toggle-vista» (En el indice), solo foro de pruebas.

## Sincronizacion con arreglos instalados, 26/12/2026
- Tooltip «i»: un unico tooltip compartido (se eliminan duplicados),
  ancho acotado al marco, se abre hacia arriba si no cabe bajo el boton
  en pantalla y se cierra al hacer scroll, redimensionar o pulsar Escape.
- Mensajes/record: regex mas flexibles ante variantes de frase de
  ForoActivo («publicado ... N mensajes», «record ... fue de N» sin
  agarrar la fecha) y miles con punto, coma, espacio o espacio duro
  (se muestran con punto). Probado en Node: foro de pruebas
  (13/1/1/3), TSM (564.904/2524/12/382), miles con espacio y singular.
- Solo cambia `toggle-vista.js`. Copias previas
  *.bak-antes-sync-instalados-20261226.

## Compacto + lateral sticky, 26/12/2026 (Gary)
- Gary descarto la variante Discord: se restaura el diseno anterior
  (plantillas-prueba, azul noche/cian) con todo un poco mas pequeno
  (~10-15%): logo 720px, hero/nav/quick mas bajos, tarjetas min 198px,
  icono 50px/SVG 38px, escudos 26px, calendario 42px por celda,
  cifras 24px y lateral 148px.
- Barra lateral dentro del marco y sticky: en >=1280px flota dentro del
  padding izquierdo (176px) con `position:sticky;top:12px`, altura
  ajustada al contenido y max-height de ventana; sigue el scroll arriba
  y abajo sin salirse del recuadro principal. Solo Vista web.
- Arreglo "# #": era el prefijo "# " de la variante Discord (sidebar y
  forumlink). El diseno anterior no lo lleva y ademas se anade
  `content:none!important` en esos ::before como guarda.
- Solo cambia `index_body.txt`; `index_box.txt` y `toggle-vista.js`
  sin cambios. Copias previas *.bak-antes-compacto-sticky-20261226.
  Orden: re-pegar/publicar `index_body.txt` en el foro de pruebas
  (sustituye a la variante Discord instalada) y comprobar sticky,
  tamano general y titulos sin "#".

## Ocultar texto nativo y leyenda en Vista web, 26/12/2026 (Gary)
- Gary enseno capturas: bajo los 4 recuadros seguia viendose el texto
  nativo de "Quien esta en linea" y debajo la leyenda de iconos
  (Nuevos mensajes / No hay nuevos mensajes / Foro cerrado).
- La tabla nativa .tsm-stats ya tenia display:none, pero en vivo se
  veia: se anade regla final con !important para .tsm-stats y clase
  nueva .tsm-legend en la tabla de switch_legend, ambas solo bajo
  .vista-web. En Vista foro vuelven tal cual, originales.
- El JS sigue leyendo el texto nativo (display:none no borra el DOM),
  asi que los 4 recuadros se siguen alimentando igual.
- Solo cambia index_body.txt; index_box.txt y toggle-vista.js sin
  cambios. Copias previas *.bak-antes-ocultar-nativo-20261226.
  Orden: re-pegar/publicar index_body.txt en el foro de pruebas.

## Secciones mas abajo + puntito rojo, 26/12/2026 (Gary)
- El recuadro SECCIONES arranca un poco mas abajo (margin-top 34->50px)
  y su sticky se pega a top:50px (antes 12px), con max-height
  calc(100vh - 62px), para que el titulo no quede cortado bajo la
  barra superior de ForoActivo al hacer scroll. Solo Vista web y
  >=1280px, como el resto del lateral.
- Puntito rojo junto al nombre de la seccion en el lateral si algun
  subforo suyo tiene mensajes nuevos, con title "Mensajes nuevos"
  (tooltip al pasar el cursor sobre el punto) y aria-label igual.
  Lo pone toggle-vista.js recorriendo categorias/foros en orden del
  documento; las subcategorias sin enlace propio suman a la ultima
  seccion conocida del lateral. Cifras nunca lleva punto.
- Deteccion de novedades con guarda anti-falso-positivo: el alt
  nativo "No hay nuevos mensajes" contiene "nuevos", asi que la
  negacion se descarta antes que el positivo; el mismo helper
  esNuevo() alimenta ahora tambien el puntito verde del icono.
- Probado en Node con DOM simulado: sin punto con "No hay nuevos
  mensajes", punto con "Mensajes nuevos" y con folder_new.gif,
  subcategoria sumando a su seccion y title exacto.
- Cambian index_body.txt y toggle-vista.js; index_box.txt sin
  cambios. Copias previas *.bak-antes-secciones-puntito-20261226.
  Orden: re-pegar/publicar index_body.txt y sustituir el JS
  "toggle-vista" (En el indice, sin duplicar la entrada) en el
  foro de pruebas; comprobar sticky sin corte y puntitos.

## Texto nativo dentro de cifras, 26/12/2026 (refuerzo)
- El texto nativo de "Quien esta en linea" seguia visible junto a los
  4 recuadros en la captura de Gary, pese a la regla CSS display:none.
- Refuerzo doble solo en Vista web: selector CSS por ID e hijo directo
  (#tsm-portada.vista-web>table.tsm-stats/.tsm-legend) con display y
  visibility !important, y toggle-vista.js oculta ambas tablas con
  estilo inline !important + hidden/aria-hidden al cargar, al completar
  el DOM y al alternar vista. En Vista foro se retiran esos estilos y
  las tablas nativas vuelven originales. El DOM se conserva, asi que
  las cifras se siguen leyendo de las variables nativas.
- Cambian index_body.txt y toggle-vista.js; index_box.txt sin cambios.
  Copias previas *.bak-antes-nativo-cifras-20261226. Orden: re-pegar/
  publicar index_body.txt y sustituir el JS "toggle-vista" (En el
  indice, sin duplicar la entrada) en el foro de pruebas.

## Moderador/iconos/restos nativos, 26/12/2026 (Gary)
- "Moderador: ..." fuera en Vista web (.tsm-mods en index_box, oculto
  solo bajo .vista-web; en Vista foro vuelve, original exacto). Los
  enlaces a subforos (.tsm-sublinks) quedan bajo el titulo de la
  tarjeta, en pequeno, como respuesta a donde ponerlos.
- Puntito rojo lateral alineado a la derecha del nombre de seccion
  (flex + margin-left:auto), con borde y sombra; title/aria
  "Mensajes nuevos" como antes.
- Regex de usuarios registrados ampliado: "Tenemos N miembros
  registrados", etiqueta primero ("Usuarios registrados: N", "Total
  de usuarios registrados: N") y singular/plural; etiquetas de los
  recuadros en singular si la cifra es 1. Probado en Node.
- Iconos faltantes: busqueda por nombre normalizado (acentos,
  mayusculas, espacios), alias (Superliga Americana, Copa TSM,
  Champions/Europa League, Libertadores, Diseno grafico, Mundial
  2014, etc.) e icono generico de balon de reserva: ninguna tarjeta
  queda sin icono en Vista web.
- Restos nativos ocultos solo en Vista web (CSS + barrera inline del
  JS, restaurados en Vista foro): texto/leyenda de cifras, cabecera
  de busqueda/ultima visita, mensaje del admin, login cabecera y pie,
  enlaces marcar leidos/activos y lista de imagenes de foro. La
  descripcion del subforo ya no ocupa tarjeta (vive en el tooltip i;
  si es solo imagen, se usa su alt/title).
- Vista foro original exacto reforzado: bloque final :not(.vista-web)
  oculta hero/nav/lateral/calendario/iconos/info/tooltip/recuadros/
  puntito y restaura tablas nativas, moderador, subforos y
  descripcion. El onclick del boton tambien restaura el nativo
  inline por si el JS aun no engancho el clic.
- Cambian index_body.txt, index_box.txt y toggle-vista.js. Copias
  previas *.bak-antes-moderador-iconos-20261226. Orden: re-pegar/
  publicar index_body e index_box y sustituir el JS "toggle-vista"
  (En el indice, sin duplicar) en el foro de pruebas.

## Cifras + scroll lateral, 26/12/2026 (Gary)
- "Mensajes publicados" salia con guion: el textContent nativo pega
  los <br> sin espacio ("13 mensajesTenemos 1 miembro...") y el regex
  exigia limite de palabra tras "mensajes". Quitado ese limite y
  anadido fallback "Mensajes publicados: N". Probado en Node con las
  frases reales: pruebas 13, TSM 564.904, singular 1, etiqueta 1.234.
- La seccion de los 4 recuadros se llama ahora "Cifras" (antes tomaba
  el titulo nativo "Quien esta en linea?"). Id tsm-cifras sin duplicar
  con la tabla nativa.
- Scroll desde SECCIONES: clic interceptado en toggle-vista.js que
  desplaza con margen de 72px sobre el titulo de la seccion (barra
  superior de ForoActivo), suave y actualizando el hash; CSS
  scroll-margin-top:72px en cathead y statboxes como refuerzo.
- Cambian index_body.txt y toggle-vista.js; index_box.txt sin cambios.
  Copias previas *.bak-antes-cifras-scroll-20261226. Orden: re-pegar/
  publicar index_body.txt y sustituir el JS "toggle-vista" (En el
  indice, sin duplicar) en el foro de pruebas.

## Toolbar / enlaces ventana nueva / recientes lateral, 26/12/2026 (Gary)
- Scroll SECCIONES: el titulo aun quedaba ligeramente cortado por la
  toolbar de ForoActivo con 72px. Sin quitar la toolbar: el JS mide
  su altura real (#fa_toolbar/.fa_toolbar fija o sticky) y desplaza
  con margen max(110px, borde inferior de la toolbar + 28px). CSS
  scroll-margin-top sube tambien a 110px como refuerzo.
- Todos los enlaces de la barra superior (TSM TV, Paginas, Buscar
  jugadores, Clasificaciones y datos, Tu Presupuesto, Tutorial, MP,
  Mi cuenta y sus desplegables) abren en ventana nueva
  (target=_blank rel=noopener), salvo Iniciar sesion y Registrarse.
  Refuerzo en el JS por si la plantilla pierde algun target al pegar.
- Fuera los botones bajo "Desde 2010" (.tsm-quick: Mensajes
  recientes / Buscador / Central de datos / Archivo Historico).
  "Mensajes recientes" pasa a la barra lateral como boton destacado
  bajo el titulo SECCIONES (enlace /search, misma ventana; el lateral
  solo se ve en >=1280px, como hasta ahora).
- Cambian index_body.txt y toggle-vista.js; index_box.txt sin
  cambios. Copias previas *.bak-antes-toolbar-enlaces-20261226.
  Orden: re-pegar/publicar index_body.txt y sustituir el JS
  "toggle-vista" (En el indice, sin duplicar la entrada) en el foro
  de pruebas; comprobar titulo entero bajo la toolbar, enlaces en
  ventana nueva salvo login/registro y recientes en el lateral.

## Datos e historico + titulo, 26/12/2026 (Gary)
- El encabezado "Datos e historico" del desplegable "Clasificaciones
  y datos" respira un poco mas: separador y titulo en bloque, con
  mas aire respecto a Copa TSM (encima) y Central de datos (debajo).
- El titulo del hero pasa de "TSM - TuSoccerManager" a
  "TuSoccerManager", con la T, la S y la M en cian (.tsm-accent) y
  "Desde 2010" debajo, como hasta ahora. Alt del logo actualizado.
  Ojo: el titulo de texto solo se ve si el logo externo no carga
  (respaldo); si el logo carga, manda la imagen.
- Solo cambia index_body.txt; index_box.txt y toggle-vista.js sin
  cambios. Copias previas *.bak-antes-datos-titulo-20261226.
  Orden: re-pegar/publicar index_body.txt en el foro de pruebas.
  El skin global (toda la navegacion) NO se ha tocado: pendiente de
  la respuesta a Gary y de su OK por fases.

## Tarjeta con mensajes nuevos + puntito verde, 26/12/2026 (Gary)
- La tarjeta del subforo con mensajes nuevos toma una tonalidad
  verdosa distinta (degradado #14532d -> #0c3524, borde verde
  #22c55e), con titulo casi blanco y textos secundarios verde claro
  (#bbf7d0/#dcfce7) para que todo se siga leyendo comodamente.
  toggle-vista.js marca la fila con la clase tsm-new (al inyectar el
  icono y en el recorrido del lateral, asi tambien en re-ejecuciones);
  sin .vista-web la clase no pinta nada y Vista foro sigue original.
- El puntito del lateral pasa de rojo a verde (#22c55e), a juego con
  el puntito del icono de la tarjeta. Title "Mensajes nuevos" igual.
- Cambian index_body.txt y toggle-vista.js; index_box.txt sin
  cambios. Copias previas *.bak-antes-tarjeta-nuevos-20261226.
  Orden: re-pegar/publicar index_body.txt y sustituir el JS
  "toggle-vista" (En el indice, sin duplicar) en el foro de pruebas;
  comprobar tarjeta verdosa legible, puntito lateral verde y Vista
  foro original.

## Fondo de cesped de TSM, 26/12/2026 (Gary)
- Gary quiere el foro de pruebas con el fondo de cesped de TSM para
  ver como combina con el skin. URL exacta de produccion:
  https://i.servimg.com/u/f62/12/62/76/10/cesped10.jpg
  (repeat en ambas direcciones, attachment scroll, color #deebf7,
  como consta en backups/fondo-cesped-actual-20261222.md).
- Indice: index_body.txt pone el cesped en html/body (via :has y
  clase tsm-cesped que anade toggle-vista.js), contenedores
  exteriores transparentes y, solo en Vista web, .bodyline
  transparente para que el cesped rodee directamente el marco
  azul noche (ahora con borde y sombra para separarlo del cesped).
  El interior del skin no cambia: contraste intacto.
- Vista foro: mismo cesped detras, como en TSM real; ninguna otra
  regla del skin se aplica y el interior nativo queda original.
- No hace falta tocar "Imagen del fondo de la pagina" del panel:
  el CSS/JS de prueba ya lo pone; si se pusiera la misma URL alli,
  no habria conflicto. Vuelta atras: restaurar copias
  *.bak-antes-cesped-20261226 y re-pegar.
- Orden (solo foro de pruebas): re-pegar/publicar index_body.txt,
  sustituir JS "toggle-vista" (En el indice, sin duplicar) y
  sustituir JS "skin-navegacion" (En todas las paginas, sin
  duplicar; ver plantillas-navegacion). Comprobar indice, subforo,
  tema, perfil y MP en ambas vistas: cesped fuera, marco legible.

## Foto ilustrativa en tarjeta en vez de SVG, 26/12/2026 (Gary)
- En Vista web, la imagen ilustrativa 140x50 que cada subforo ya
  tiene en su descripcion en TSM sustituye al icono SVG de la
  tarjeta. toggle-vista.js clona esa foto nativa (sigue en el DOM;
  Vista foro la muestra original en la descripcion) y el CSS la
  escala a 126x45 (proporcion 2,8:1 exacta, sin deformar, esquinas
  redondeadas), 112x40 en movil: adaptada a la tarjeta compacta,
  no grande. Puntito verde de mensajes nuevos igual, en la esquina.
- Si un subforo no tiene foto en su descripcion (foro de pruebas
  aun sin descripciones copiadas), se conserva el SVG de respaldo:
  para verlo en pruebas hay que copiar a cada subforo de pruebas
  la descripcion de TSM (foto + texto) tal cual.
- Cambian index_body.txt y toggle-vista.js; copias previas
  *.bak-antes-foto-tarjeta-20261226. Orden (solo pruebas): copiar
  descripciones, re-pegar/publicar index_body y sustituir el JS
  "toggle-vista" (En el indice, sin duplicar); comprobar foto
  126x45 sin deformar, tarjeta no mas alta de lo debido, tooltip
  "i" con el texto y Vista foro original.

## Vista foro visible en portada, 26/12/2026
- Diagnostico: el boton "Vista foro" vivia en una barra estatica
  arriba del todo, sin posicion ni z-index, asi que la cabecera
  nativa, la toolbar de ForoActivo o el lateral sticky podian
  taparlo. Ademas el onclick de respaldo solo restauraba cifras y
  leyenda, no el resto de bloques nativos ocultos en Vista web.
- Arreglo en fuente: la barra del selector va fija abajo a la
  derecha (como en navegacion), z-index 9999 y visible forzada en
  ambas vistas; toggle-vista.js limpia cualquier hidden/estilo
  inline del boton al aplicar; el onclick restaura todos los
  bloques nativos; en Vista foro la carpeta nativa se fuerza
  visible. Vista foro sigue siendo el original exacto, solo queda
  el boton selector.
- Cambian index_body.txt y toggle-vista.js; copias previas
  *.bak-antes-vista-foro-visible-20261226. Orden (solo pruebas):
  re-pegar/publicar index_body y sustituir el JS "toggle-vista"
  (En el indice, sin duplicar); comprobar boton visible abajo a la
  derecha en ambas vistas, clic ida y vuelta y recarga en cada una.

## Pulidos Relevito + Gary, 26/12/2026 (noche)
- Gary pregunto si los seis pulidos de Relevito estaban hechos: NO,
  quedaban pendientes. Esta pasada los aborda en fuente:
  1 cabecera nativa blanca/enlaces clasicos (captura de Gary:
  Foroactivo.com, tsm-portada-prueba, descripcion e Indice/
  Calendario/Ultimas imagenes/Toda la Actividad/FAQ/Buscar/
  Miembros/Grupos/Registrarse/Conectarse) fuera SOLO en Vista web
  (toggle-vista.js marca .tsm-native-header; Vista foro original);
  2 autor del ultimo mensaje en tarjeta con contraste comodo
  (#dbeafe texto, #7dd3fc autor en negrita);
  3 iconos BBCode respuesta rapida: en skin-navegacion (barra clara);
  4 barra superior propia tambien en subforos/temas/perfil/MP
  (skin-navegacion inyecta #tsm-web-topbar, sin duplicar la nativa,
  que se oculta en Vista web);
  5 desborde movil ~400px: rejilla minmax(0,1fr), overflow-x
  oculto, menus acotados a 92vw, calendario minmax(0,1fr);
  6 limpieza: fuera el logo externo que devolvia 404 (manda el
  titulo de texto TuSoccerManager). El /10713.js huerfano y las
  imagenes de ejemplo 404 son del foro de pruebas instalado, no de
  esta fuente: borrar esa entrada JS huerfana en el panel si sigue.
- Contadores de tarjeta uno al lado del otro: "X temas · X
  mensajes" en la misma linea (antes uno encima del otro).
- Tu Presupuesto entre Clasificaciones y datos y Tutorial, visible
  tambien sin sesion para previsualizar como quedara en TSM (antes
  solo con sesion, por eso Gary no lo veia), con Ver mi
  presupuesto / Movimientos / Objetivos y marketing y desplegable
  HORIZONTAL (flex fila) como en TSM.
- Copias previas *.bak-antes-pulidos-relevito-20261226. Orden
  (solo pruebas): aplicar index_body (edicion dirigida si la viva
  conserva bloques que la fuente no tenga), sustituir JS
  toggle-vista (En el indice) y skin-navegacion (En todas las
  paginas), sin duplicar entradas; comprobar cabecera nativa
  fuera en Vista web y de vuelta en Vista foro, contadores en
  linea, Tu Presupuesto horizontal, barra en subforo/tema, BBCode
  visible y movil ~400px sin desborde.

## Movil Relevito, 27/12/2026
- Espejo movil de plantillas-navegacion: barra con botones
  tactiles que envuelven, menus anclados a la barra (left/right
  4px, max-height 72vh con scroll, clic manda en tactil),
  tarjetas 2 columnas con foto fluida y contadores que
  envuelven, calendario/escudos/cifras compactos a <=430px,
  tooltip acotado a pantalla y selector con safe-area.
- Vista foro intacta salvo el boton selector. Copias previas
  *.bak-antes-movil-relevito-20261227. Orden: aplicar index_body
  con edicion dirigida preservando bloques vivos y comprobar a
  ~400px indice y menus en ambas vistas.

## Internos Relevito, 27/12/2026 (punto 6, portada)
- Bandas laterales: #wrap/.bodylinewidth/.container_IE/.bodyline
  transparentes en Vista web, sin verde del tema; solo el cesped
  detras del marco. Accesos rapidos #tsm-home .tsm-quick a en
  cian #22d3ee (hover #67e8f9), nunca verde.
- Resto de puntos en plantillas-navegacion/skin-navegacion.js.
  Copias previas *.bak-antes-internos-relevito-20261227.

## Cinco arreglos Relevito, 27/12/2026 13:34 (puntos 4-5, portada)
- Autor del ultimo mensaje en tarjeta: color #dbeafe, enlace
  #7dd3fc en negrita que parte sin salirse, avatar 28px (22px
  en movil) redondo con object-fit:cover, sin deformar.
- Cabecera nativa fuera tambien a <=760px.
- OJO: index_body fuente supera el limite 65535 de Foroactivo;
  aplicar este bloque dirigido o en la hoja CSS del foro de
  pruebas, nunca pegar la plantilla entera. Vista foro intacta.
- Copias previas *.bak-antes-cinco-relevito-1334-20261227.

## Revision Relevito 27/12/2026 14:01/14:06
- Autor tarjeta: a, a span y a strong en #7dd3fc !important.
- Copias *.bak-antes-nueve-relevito-1401-1406-20261227. Aplicar dirigido/hoja CSS, no pegar index_body entero si supera 65535.

## Subforos internos en tarjeta, 27/12/2026
- Enlaces de subforo dentro de la tarjeta como pastillas
  (flex que envuelve, borde cian al pasar/foco, verdosas si hay
  mensajes nuevos), etiqueta nativa como titulo pequeno y comas
  separadoras ocultas solo en Vista web. toggle-vista.js envuelve
  etiqueta/separadores en spans sin borrar texto: Vista foro
  conserva el original. En movil pastillas tactiles >=32px.
- Antiparpadeo de navegacion y barra de categoria: ver
  plantillas-navegacion (css-panel.css + skin-navegacion.js).
- Copias previas *.bak-antes-parpadeo-categoria-perfil-subforos-20261227.
  Orden (solo pruebas): aplicar el bloque CSS de subforos dirigido
  o en la hoja CSS del panel (index_body fuente supera 65535: no
  pegar entera), sustituir toggle-vista (En el indice, sin
  duplicar) y comprobar tarjeta con subforos en ambas vistas.

## Filas vacias + subforos discretos, 27/12/2026
- Relevito: el subforo interno no debe salir como tarjeta propia
  tras la del padre. toggle-vista.js lo detecta porque el padre
  ya lo enlaza en .tsm-sublinks o por mayor profundidad (nivel
  de titulo/celdas de sangria) en su misma tabla, marca su fila
  tsm-internal-row y el CSS la oculta solo en Vista web.
- Dentro de la tarjeta padre, los subforos quedan como texto
  pequeno y discreto (11px, sin pastillas ni fondo/borde), con
  la etiqueta nativa en linea y comas separadoras. Si el padre
  no traia enlaces, el JS inyecta el enlace marcado
  tsm-sublinks-injected; Vista foro lo oculta y conserva el
  original exacto. Si el interno tiene mensajes nuevos, el
  enlace lleva puntito verde y la tarjeta padre hereda tsm-new.
- Filas vacias de la tabla indice (forumrow sin enlace, cathead
  sin titulo, catfoot/spaceRow y filas genericas sin texto,
  enlaces, controles ni imagen significativa) marcadas
  tsm-empty-row y ocultas solo en Vista web.
- Copias previas *.bak-antes-filas-vacias-subforos-discretos-20261227.
  Orden (solo pruebas): aplicar el bloque CSS final de
  index_body dirigido o en la hoja CSS del panel (la fuente
  supera 65535: no pegarla entera), sustituir toggle-vista
  (En el indice, sin duplicar) y comprobar Primera con su
  subforo interno dentro de la tarjeta, sin tarjeta propia ni
  filas vacias, y Vista foro original.

## Feedback Relevito 28/12/2026: contraste y responsive portada
- Texto secundario de tarjeta (contadores, ultimo mensaje,
  subforos y separadores) de #7d97b8/#5f7fa3 (<7:1) a
  #dbeafe/#a9c2e2 (>=7:1 sobre el azul noche de la tarjeta).
- Foco visible cian, seleccion legible y buscador de la
  toolbar 130x22 en Vista web (96px en movil).
- Responsive <=1024 sin desborde, <=430 marco/titulo/cifras
  compactos y <=360 barra y tarjetas a una columna;
  reduced-motion respetado. Filas vacias: un enlace vacio o
  solo separadores ya no salva la fila (toggle-vista.js).
- Copias *.bak-antes-feedback-relevito-movil-20261228. Orden
  (solo pruebas): aplicar bloque final de index_body dirigido
  o en hoja CSS del panel (fuente >65535, no pegar entera),
  sustituir toggle-vista (En el indice, sin duplicar) y
  comprobar ~400px indice y Vista foro original.

- 28/12/2026 noche: feedback Relevito (viewport, viewonline, barras, contraste, responsive) y menu Clasificaciones con subopciones Europa/America/Copas como en TSM real.

## Propuestas Relevito 28/12/2026 noche (portada)
- 1 escudos/calendario oscuros; 2 mini logo TSM y Mensajes recientes siempre en barra; 3 tarjeta entera clicable (enlaces internos/info intactos) e indicador cian; 4 rejilla simetrica 3/2/1; 5 menos cajas anidadas; 6 selector Vista integrado en barra, no flotante, visible tambien en Vista foro como unica pieza de la barra; 7 vineta sobre cesped. Menu Clasificaciones con subopciones ya en fuente.
- Copias *.bak-antes-propuestas-relevito-20261228-noche. Aplicar bloque final de index_body dirigido/hoja CSS (fuente >65535) y sustituir toggle-vista sin duplicar; comprobar tarjeta, selector ida/vuelta y movil.

## Pulido Gary 28/12/2026 noche (portada)
- Vista foro: el selector sale de la barra oculta y queda fijo abajo a la derecha (Vista web) para volver siempre; en Vista web sigue integrado en la barra.
- Lateral: Mensajes recientes y debajo Toda la actividad (/discover).
- Barra horizontal sin Mensajes recientes, Conectarse/Iniciar sesion ni Registrarse (lateral y toolbar ya los traen); el JS retira esos botones si la plantilla instalada aun los trae e inyecta Toda la actividad si falta.
- Copias *.bak-antes-vista-foro-actividad-barra-20261228. Aplicar bloque final de index_body dirigido/hoja CSS (fuente >65535), sustituir toggle-vista sin duplicar y comprobar selector ida/vuelta tras recarga en ambas vistas.

- Fondo oscuro uniforme #071224 hasta abajo del todo en Vista web (html/body/wrap/bodyline, sin cesped ni corte claro); Vista foro intacta. Copias *.bak-antes-fondo-oscuro-uniforme-20261228.

- Arreglo Vista web en portada: clic delegado en captura y selector fijo/clicable en Vista foro aunque siga dentro de la barra oculta (display:contents). Copias *.bak-antes-vista-web-portada-20261228.

## Barra igualada a TSM (29/12/2026)
- Clasificaciones y datos con subopciones Europa (Champions League,
  Europa League, Conference League h214), America (Copa Libertadores,
  Copa Americana h216) y Copas (Copa TSM, Copa Total h215), ventana nueva.
- Paginas: Directorio de herramientas en alantsm.github.io/directory/
  y Minijuegos h56-minigames-html. Tutorial h153-tsmtutorial-html.
- Tu Presupuesto con los 36 clubes de TSM en rejilla 4 columnas
  (2 en movil), iconos propios TV/libro y viewport inyectado por
  toggle-vista.js. Una sola barra: toggle normaliza una plantilla
  instalada anterior y retira barras/botones duplicados.

- Pulidos Gary capturas 29/12/2026: lateral Buscar con lupa SVG neutro; recuadros vacios/titulo doble/contornos parciales fuera; Toda la actividad (/discover) con skin; submenus Europa/America/Copas y Tu Presupuesto planos sin recuadros redondos en portada y navegacion; fondo de cesped intacto. Al avisar a Relevito, mencionar que estos cambios los pidio Gary por chat.

## Feedback Relevito 30/12/2026
- Presupuesto ordenado alfabeticamente, rejilla 8 columnas escritorio/2 movil; overflow movil categorias/subforos/temas/viewonline/memberlist contenido; viewonline sin franjas grises; contraste Admin/footer/registro; titulo repetido bajo mensaje oculto; a 1024 sidebar oculta y barra con wrap para Tutorial completo.
