# Skin navegacion fase 1 - plantillas para foro de pruebas

Preparado 26/12/2026. Objetivo Gary: skin durante toda la navegacion
(subforos, temas, mensajes, perfil y MP), siempre pudiendo elegir
Vista foro (original exacto) o Vista web, eleccion persistente.

## Enfoque (sin tocar plantillas delicadas en fase 1)

- `skin-navegacion.js` - pegar en Modulos -> Gestion de los codigos
  Javascript, posicion **En todas las paginas**, entrada nueva
  «skin-navegacion» (sin duplicar; no sustituir «toggle-vista» del
  indice).
- Actua solo en paginas de navegacion: `/f...` subforo, `/t...` tema/
  mensajes, `/u...` y `/profile` perfil, `/privmsg` MP, ademas
  `/post`, `/search`, `/memberlist`, `/groupcp`, `/faq`, `/viewonline`.
- NO actua en el indice (ya tiene su skin de portada), ni en paginas
  HTML de herramientas (`/h...`: clasificaciones, bases de datos,
  quinielas h184/h185/h186), ni en el panel de administracion.
- Selector: mismo `localStorage` `tsm-vista` que la portada, asi la
  eleccion se comparte entre indice y navegacion y persiste al
  recargar y al moverse por el foro. Boton fijo abajo a la derecha
  «Vista foro» / «Vista web», visible en ambas vistas.
- Vista foro: sin la clase `tsm-nav-web` no se aplica ni una regla
  del skin; diseno original exacto salvo el boton selector.
- Vista web: azul noche/cian como la portada, tablas `forumline`
  redondeadas, cabeceras con linea cian, filas/temas con mensajes
  nuevos en tonalidad verdosa legible (misma guarda anti-falso-
  positivo «No hay nuevos mensajes»), citas/codigo, formularios y
  botones redondeados. Toolbar de ForoActivo intacta. Sesion, MP,
  permisos y enlaces nativos intactos: solo CSS sobre el DOM real,
  sin scraping ni cifras inventadas.
- ASCII puro, guarda anti-duplicado `window.__tsmSkinNavegacion`.

## Orden de aplicacion (solo foro de pruebas)

1. Crear codigo JS «skin-navegacion», posicion En todas las paginas,
   pegar `skin-navegacion.js`, guardar.
2. Comprobar en un subforo, un tema, un perfil y MP: skin en Vista
   web, original exacto en Vista foro, eleccion persistente al
   navegar y al recargar, y que el indice sigue como estaba.
3. Comprobar que una pagina HTML de herramienta no cambia.

## Vuelta atras

Desactivar o borrar la entrada JS «skin-navegacion». No se toca
ninguna plantilla en esta fase, asi que no hay nada mas que restaurar.
En produccion, solo con OK explicito de Gary y copia previa.

## Fases siguientes posibles

- Si Gary aprueba el aspecto, valorar plantillas propias por pagina
  (viewforum/viewtopic/perfil/MP) con copias previas, o quedarse con
  esta capa JS/CSS si basta.
- Barra superior propia tambien fuera del indice, si la pide.

## Contenedor verde / titulos oscuros / perfil, 26/12/2026
- Contenedor verde: el cesped del tema seguia en html/#wrap/
  .bodylinewidth/.container_IE (solo se pintaba body/.bodyline).
  Ahora la clase tsm-nav-web va tambien en <html> y esos
  contenedores van en azul noche sin imagen de fondo; .bodyline
  solido y celdas genericas td en azul (antes solo row1/2/3).
- Titulos oscuros: h1-h6, .maintitle, .cattitle, .forumtitle,
  .hierarchy, descendientes de th/catHead y .nav en blanco/azul
  claro; colores inline negros (#000/black) a azul muy claro.
- Perfil contraste (solo Vista web, body.tsm-nav-web.tsm-nav-perfil):
  modulos/paneles y #profile-advanced-* en azul noche con texto
  claro, titulos de modulo blancos con linea cian, etiquetas dt/
  label en cian claro, valores dd en blanco y pestanas #tabs
  legibles (activa en cian con texto oscuro).
- Vista foro intacta: sin .tsm-nav-web no aplica ninguna regla.
  Copias previas *.bak-antes-contenedor-titulos-perfil-20261226.
  Orden: sustituir el JS «skin-navegacion» (En todas las paginas,
  sin duplicar) en el foro de pruebas y comprobar subforo, tema
  y perfil en ambas vistas.

## Auditoria de contraste, 26/12/2026
- Gary: textos que no contrastaban al navegar con el skin.
- Ratios verificados (WCAG) sobre fondos del skin, todos >=7:1:
  texto principal #e8f2ff 12,3:1, secundario #dbeafe 11,4:1,
  enlaces #7dd3fc 8,4:1, hover cian 7,7:1, visitados #93c5fd
  7,7:1, fila nuevos #dcfce7 8,3-12,3:1, placeholder #a8c7e8
  10:1, botones 10,5:1, pestana activa 9,3:1.
- Cobertura nueva solo Vista web: p/li/dt/dd/label/legend/small,
  helpline, copyright, topicdetails, firma, paginacion (actual
  en cian), enlaces visitados, placeholder, opciones select,
  campos desactivados, spoiler/codebox oscuros (antes claros),
  citas con autor cian, adjuntos/encuestas/errores, seleccion.
- Colores oscuros inline (tema/BBCode/grupos: negro, grises,
  navy, darkblue, blue, darkred, maroon, darkgreen, green,
  purple, brown, rgb(0...) y <font color> oscuros) se aclaran a
  #e8f2ff; colores claros de grupo/formato se respetan.
- Vista foro intacta. Copias previas
  *.bak-antes-contraste-20261226. Orden: sustituir el JS
  «skin-navegacion» (En todas las paginas, sin duplicar) en el
  foro de pruebas y comprobar subforo, tema, perfil y MP.

## Contenedor verde por marcarNuevos, 26/12/2026
- Causa: marcarNuevos() recorria TODAS las filas y buscaba el
  icono de novedades en cualquier descendiente; las filas
  contenedor (bodyline/forumline) envuelven la tabla de temas en
  tablas anidadas, asi que heredaban el icono de un tema nuevo,
  se marcaban tsm-row-new y su celda directa (todo el contenedor)
  se tinia de verde. Igual la leyenda.
- Arreglo: solo filas de tema. Se exige enlace a.topictitle en
  una celda directa (:scope>td) y el icono tambien en celda
  directa (:scope>td img); antes de marcar se quita la clase.
  Guarda CSS extra: la regla verde solo aplica a
  tr.tsm-row-new:has(>td a.topictitle).
- Probado en Node con DOM simulado: contenedor, leyenda, tema
  leido y tema con icono solo anidado sin marcar; solo el tema
  nuevo marcado. Vista foro intacta.
- Copias previas *.bak-antes-marcar-nuevos-20261226. Orden:
  sustituir el JS «skin-navegacion» (En todas las paginas, sin
  duplicar) en el foro de pruebas y comprobar subforo/MP sin
  contenedor verde y tema nuevo en verdoso.

## Fondo de cesped de TSM, 26/12/2026 (Gary)
- Cesped exacto de TSM detras del marco en subforos, temas,
  perfil y MP: https://i.servimg.com/u/f62/12/62/76/10/cesped10.jpg
  repeat/scroll, color #deebf7 (como produccion). Antes el skin
  pintaba html/body/contenedores en azul noche y lo tapaba; ahora
  #wrap/.bodylinewidth/.container_IE van transparentes y el marco
  .bodyline sigue azul noche con sombra mas marcada. Interior y
  contraste sin cambios.
- Vista foro: cesped detras (como TSM real) y ninguna otra regla
  del skin; interior original exacto, solo el boton selector.
- Copias previas *.bak-antes-cesped-20261226. Orden: sustituir el
  JS "skin-navegacion" (En todas las paginas, sin duplicar) en el
  foro de pruebas y comprobar subforo/tema/perfil/MP en ambas
  vistas. OJO: en el foro de pruebas el JS instalado era un loader
  externo + override anti-verde; al sustituirlo por este archivo
  completo, ese override ya no hace falta (el contenedor verde
  era el cesped del tema asomando; ahora asoma a proposito fuera
  del marco, nunca dentro).

## Pulidos Relevito + Gary, 26/12/2026 (noche)
- Barra superior propia #tsm-web-topbar inyectada en subforos,
  temas, perfil y MP (TSM TV, Paginas, Buscar jugadores,
  Clasificaciones y datos, Tu Presupuesto horizontal entre
  Clasificaciones y Tutorial, Tutorial, MP/Mi cuenta o Iniciar
  sesion/Registrarse segun sesion nativa detectada). Cabecera
  nativa Foroactivo/enlaces clasicos oculta solo en Vista web;
  Vista foro original exacto y sin barra propia.
- Estilo pagina web, no solo azul marino: filas forumline como
  tarjetas separadas con esquinas redondeadas y hover, migas y
  paginacion en pastillas, perfil del autor como tarjeta,
  postbody mas grande/legible, fuente system-ui como la portada.
- Iconos BBCode respuesta rapida visibles: barra SCEditor clara
  (#eef4ff) y botones con fondo claro, sin filtro/opacidad.
- Movil ~400px: overflow-x oculto, marco con margenes pequenos,
  tablas con scroll horizontal propio, menus acotados a 92vw y
  desplegable horizontal centrado.
- Copias previas *.bak-antes-pulidos-relevito-20261226. Orden:
  sustituir JS skin-navegacion (En todas las paginas, sin
  duplicar) en el foro de pruebas y comprobar subforo, tema
  (respuesta rapida), perfil y MP en ambas vistas y en movil.

## Movil Relevito, 27/12/2026 (seis puntos)
- 1 Barra/menus: botones tactiles >=42px que envuelven; menus
  anclados a la barra completa (left/right 6px), altura maxima
  72vh con scroll propio; en tactil manda el clic, no el hover.
- 2 Tablas de subforo/MP/buscar/perfil: scroll horizontal propio
  contenido (tbody min-width 560px, 520px a <=430px), sin empujar
  la pagina.
- 3 Temas: autor y mensaje apilados a ancho completo, sin scroll
  lateral; citas/codigo/spoiler contenidos y URLs largas parten.
- 4 Formularios/respuesta rapida/perfil/MP: campos a ancho
  completo, fuente 16px (sin zoom iOS), SCEditor envuelve,
  pestanas de perfil con scroll y dt/dd apilados.
- 5 Migas/paginacion/titulos/botones envuelven con objetivos
  tactiles; titulos con clamp y overflow-wrap.
- 6 Marco con margenes pequenos, overflow-x clip, hueco inferior
  para el selector fijo y safe-area en el boton Vista foro/web.
- Portada espejo en plantillas-prueba/index_body.txt: barra/menus
  iguales, tarjetas 2 columnas, foto fluida, contadores que
  envuelven, calendario/escudos/cifras compactos a <=430px.
- Vista foro intacta: todo cuelga de .tsm-nav-web / .vista-web,
  salvo el boton selector. Copias previas
  *.bak-antes-movil-relevito-20261227. Orden: sustituir JS
  skin-navegacion (En todas las paginas) y aplicar index_body con
  edicion dirigida preservando bloques vivos, sin duplicar
  entradas; comprobar a ~400px indice, subforo, tema, perfil,
  MP y respuesta rapida en ambas vistas.

## Internos Relevito, 27/12/2026 (seis puntos)
- 1 Bandas verdes: fila con novedades sin degradado verde (azul
  #102f4d, acento lateral verde 4px, titulo blanco); cabecera,
  migas y botones Previsualizacion/Enviar en azul noche.
- 2 Autor: perfil sin float ni ancho fijo, avatar <=96px (64px
  en movil), apilado sobre el mensaje a <=760px, sin solape.
- 3 Migas anidadas: la interior sin pastilla, borde, padding ni
  margen (sin doble marco).
- 4 Botones de accion: inline-flex >=36px, imagen a tamano
  natural sin marco, contenedor sin borde ni fondo.
- 5 BBCode: causa de los iconos en blanco era el atajo
  background, que borraba el sprite SCEditor; ahora solo
  background-color + no-repeat, tambien imagen/color/fuente.
- 6 Portada: bandas laterales transparentes (solo cesped) y
  #tsm-home .tsm-quick a en cian, en index_body.txt.
- Vista foro intacta. Copias previas
  *.bak-antes-internos-relevito-20261227. Orden: sustituir JS
  skin-navegacion y aplicar index_body dirigido; comprobar
  subforo con novedades, tema, migas, botones, editor y portada.

## Cinco arreglos Relevito, 27/12/2026 13:34
- 1 BBCode: la regla antigua .sceditor-button usaba el atajo
  background y borraba el sprite SCEditor aunque la nueva pusiera
  background-color; ahora ninguna regla lo usa sobre el editor,
  solo background-color claro + no-repeat. .button2 sale de la
  regla BBCode (es boton de accion).
- 2 Botones de accion: contenedor flex que envuelve con hueco,
  enlace flex:none sin recorte e imagen a tamano natural
  (max-width:none, object-fit:none), >=42px en movil.
- 3 Autor del tema: sin recorte, avatar en bloque centrado
  (en linea a <=760px, apilado sobre el mensaje) y nombre/datos
  que parten sin solapar.
- 4 Movil: cabecera nativa marcada fuera tambien a <=760px.
- 5 Autor en tarjeta de portada: en index_body (punto 5).
- Vista foro intacta. Copias previas
  *.bak-antes-cinco-relevito-1334-20261227. Orden: sustituir JS
  skin-navegacion (En todas las paginas, sin duplicar) y aplicar
  el bloque de portada dirigido/hoja CSS (index_body fuente
  supera el limite 65535 de Foroactivo: no pegar entero);
  comprobar editor BBCode, botones, tema, movil y tarjeta.

## Revision Relevito 27/12/2026 14:01/14:06
- Sprite BBCode sin background-color encima; button2/input image sin marco blanco.
- Botones post? nowrap e imagen max-width none.
- Autor sin caja/borde/padding; celda width=150 min-width 165px.
- Si no hay .bodyline (plantilla movil nativa Foroactivo), el skin no se aplica.
- Copias *.bak-antes-nueve-relevito-1401-1406-20261227. Instalar solo en pruebas y avisar a Relevito en castellano.

## Nueve reales Relevito, 27/12/2026 14:01/14:06
- 1 Iconos de tema: celda de icono en subforo/categoria con
  ancho fijo y centrado; imagen a tamano natural, sin recorte,
  fondo, borde ni esquinas redondeadas.
- 2 Autor sin cajas: poster-profile/postprofile y sus bloques
  interiores transparentes, sin borde, padding ni sombra.
- 3 Fuera la regla td global: el fondo azul solo se aplica a
  celdas de forumline, modulos, paneles y perfil avanzado, no a
  celdas de maquetacion.
- 4 Migas td.nav/td.breadcrumb como celda normal transparente,
  sin pastilla ni doble marco; enlaces en cian legible.
- 5 Rutas incluidas en el skin: /login, /register, /groups,
  /calendar y categorias /c... (ademas de las anteriores).
- 6 Pestanas de perfil (#tabs/.tabs y variantes) en azul noche,
  activa en cian con texto oscuro, sin fondos blancos.
- 7 Texto inline oscuro: el JS calcula la luminancia del color
  inline (hex, rgb o nombre) y marca tsm-dark-inline si es
  oscuro; solo Vista web lo aclara, Vista foro intacta.
- 8 spaceRow como separador fino de 5px transparente, sin
  padding ni banda.
- 9 Checkbox/radio nativos con accent-color cian, tamano fijo
  y sin el estilo de campo de texto.
- Copias previas *.bak-antes-nueve-reales-20261227. Instalar
  solo en el foro de pruebas (JS skin-navegacion, En todas las
  paginas, sin duplicar) y avisar a Relevito en castellano.

## Cuatro arreglos Relevito, 27/12/2026
- 1 Barra duplicada: marcarCabeceraNativa oculta tambien la
  fila de los enlaces mainmenu/logo (no queda barra nativa
  vacia junto a la propia) y crearBarraWeb elimina barras
  propias duplicadas si el JS se carga dos veces.
- 2 Pestanas de perfil: los a.mainmenu dentro de #page-body
  son pestanas internas y ya no se marcan ni se ocultan;
  #tabs/.tabs visibles y pulsables en Vista web.
- 3 BBCode: boton SCEditor fijo 30x30 sin padding, div del
  sprite 20x20 centrado sin color encima; grupo transparente.
- 4 Botones catBottom: celda inferior transparente con linea
  superior cian, sin banda degradada; botones e imagenes de
  accion a tamano natural, sin marco ni recorte.
- Vista foro intacta. Copias previas
  *.bak-antes-cuatro-relevito-20261227. Instalar solo en el
  foro de pruebas (JS skin-navegacion, En todas las paginas,
  sin duplicar) y avisar a Relevito en castellano.

## Parpadeo, categoria y perfil, 27/12/2026
- Antiparpadeo: clase de vista en <html> en cuanto corre el JS,
  inyeccion inmediata del CSS (sin esperar a DOMContentLoaded) y
  CSS critico nuevo css-panel.css para la hoja CSS del panel
  (Visualizacion -> Colores -> CSS), que se carga en el <head>:
  marco/celdas azul noche desde el primer pintado. Acotado a
  paginas con .bodyline y sin .tsm-portada; Vista foro lo apaga
  con html.tsm-nav-foro (tambien en indice/herramientas/admin).
  Ojo: quien tenga Vista foro guardada puede ver un destello web
  hasta que el JS pone la clase; Vista web (defecto) ya no destella.
- Barra de categoria: en /c... no se inyecta #tsm-web-topbar si la
  plantilla ya trae la barra de la portada (.tsm-portada/.tsm-nav);
  catHead/fila de categoria con degradado azul noche y linea cian.
- Dos puntos del perfil: dt min-width 175px y nowrap (dd con
  margen 185px); en movil vuelve a apilarse sin desborde.
- Subforos internos en tarjeta: ver plantillas-prueba.
- Copias previas *.bak-antes-parpadeo-categoria-perfil-subforos-20261227.
  Orden (solo pruebas): copia previa de la hoja CSS del panel,
  anadir css-panel.css al final sin borrar lo existente, sustituir
  JS skin-navegacion (En todas las paginas, sin duplicar) y aplicar
  el bloque de subforos de index_body dirigido/hoja CSS (la fuente
  supera 65535: no pegar entera) + toggle-vista (En el indice).
  Comprobar recarga sin destello en subforo/tema/perfil, categoria
  con una sola barra, perfil con dos puntos en linea, tarjeta con
  pastillas de subforo y Vista foro original en todo.

## Filas vacias, 27/12/2026
- skin-navegacion.js marca tsm-empty-row en filas de
  table.forumline sin texto, enlaces, controles ni imagen
  significativa (catBottom vacia, spaceRow y similares) y el
  CSS las oculta solo en Vista web; Vista foro intacta.
- css-panel.css oculta ademas el separador spaceRow desde el
  primer pintado, sin esperar al JS.
- Copias previas *.bak-antes-filas-vacias-subforos-discretos-20261227.
  Orden (solo pruebas): copia previa de la hoja CSS del panel,
  anadir el bloque nuevo de css-panel.css al final sin borrar
  lo existente, sustituir JS skin-navegacion (En todas las
  paginas, sin duplicar) y comprobar subforo/tema sin filas
  vacias en Vista web y original en Vista foro.

## Feedback Relevito 28/12/2026: movil, filas vacias, contraste
- Filas vacias: marcarFilasVacias recorre todas las tablas del
  marco (no solo forumline); oculta solo filas sin texto util
  (nbsp/separadores no cuentan), sin enlace con texto/titulo,
  sin controles y sin imagen significativa. Filas contenedor
  con tabla/formulario anidados nunca se ocultan: encuestas,
  avisos y moderacion sobreviven. Solo Vista web.
- Contraste: metadatos/secundario a #dbeafe (11,4:1 sobre
  #122c52, 8,6:1 sobre #16406e), enlaces #7dd3fc, foco visible
  cian, seleccion y desactivados legibles.
- Buscador toolbar ForoActivo 130x22 en Vista web (96px en
  movil), sincronizado en fuente y en css-panel.css; Vista
  foro conserva el original.
- Responsive: <=1024 sin desborde; <=430 tablas min-width
  480px con scroll propio, migas/paginacion tactiles, autor
  56px; <=360 barra a una columna; reduced-motion respetado.
- Copias *.bak-antes-feedback-relevito-movil-20261228. Orden
  (solo pruebas): copia previa hoja CSS panel, anadir bloque
  nuevo de css-panel.css al final, sustituir JS
  skin-navegacion (En todas las paginas, sin duplicar) y
  comprobar ~400px subforo/tema/perfil/MP, filas vacias y
  Vista foro original. Avisar a Relevito en castellano.

- 28/12/2026 noche: feedback Relevito (viewport, viewonline, barras, contraste, responsive) y menu Clasificaciones con subopciones Europa/America/Copas como en TSM real.

## Propuestas Relevito 28/12/2026 noche (navegacion)
- 2 mini logo TSM y Mensajes recientes siempre en barra; 5 una tarjeta por mensaje, tablas anidadas transparentes, permisos/leyenda simplificados; 6 selector Vista integrado en barra, no flotante, visible en Vista foro como unica pieza; 7 vineta sobre cesped; 8 Nuevo tema/Responder como boton principal cian con icono y texto. Indicador de novedades cian.
- Copias *.bak-antes-propuestas-relevito-20261228-noche. Sustituir skin-navegacion sin duplicar y anadir bloque nuevo de css-panel.css con copia previa; comprobar subforo/tema, selector ida/vuelta y movil.

## Pulido Gary 28/12/2026 noche (navegacion)
- Vista foro: el selector sale de la barra oculta y queda fijo abajo a la derecha (Vista web) para volver siempre; en Vista web sigue integrado en la barra.
- Barra horizontal sin Mensajes recientes, Conectarse/Iniciar sesion ni Registrarse; el JS retira esos botones si una barra instalada aun los trae.
- Copias *.bak-antes-vista-foro-actividad-barra-20261228. Sustituir skin-navegacion sin duplicar, anadir bloque nuevo de css-panel.css con copia previa y comprobar selector ida/vuelta tras recarga en subforo/tema.

- Fondo oscuro uniforme #071224 hasta abajo del todo en Vista web (html/body/wrap/bodyline, sin cesped ni corte claro); Vista foro intacta. Copias *.bak-antes-fondo-oscuro-uniforme-20261228.

- Arreglo Vista web en portada: clic delegado en captura y selector fijo/clicable en Vista foro aunque siga dentro de la barra oculta (display:contents). Copias *.bak-antes-vista-web-portada-20261228.

## Barra igualada a TSM (29/12/2026)
- Misma barra que portada/TSM: subopciones Europa/America/Copas,
  Directorio de herramientas GitHub, Minijuegos h56-minigames-html,
  Tutorial h153-tsmtutorial-html, Presupuesto con 36 clubes en
  rejilla, iconos propios TV/libro y viewport. CSS critico de
  iconos/rejilla en css-panel.css; bloques duplicados/superados
  retirados de la fuente (instalar sustituyendo, no anadiendo otra vez).

- Pulidos Gary capturas 29/12/2026: lateral Buscar con lupa SVG neutro; recuadros vacios/titulo doble/contornos parciales fuera; Toda la actividad (/discover) con skin; submenus Europa/America/Copas y Tu Presupuesto planos sin recuadros redondos en portada y navegacion; fondo de cesped intacto. Al avisar a Relevito, mencionar que estos cambios los pidio Gary por chat.

## Feedback Relevito 30/12/2026
- Presupuesto ordenado alfabeticamente, rejilla 8 columnas escritorio/2 movil; overflow movil categorias/subforos/temas/viewonline/memberlist contenido; viewonline sin franjas grises; contraste Admin/footer/registro; titulo repetido bajo mensaje oculto; a 1024 sidebar oculta y barra con wrap para Tutorial completo.
