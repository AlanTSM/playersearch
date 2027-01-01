// TSM skin navegacion fase 1 (prueba): subforos, temas, mensajes,
// perfil y MP. Pegar en Panel -> Modulos -> Gestion de los codigos
// Javascript, posicion: En todas las paginas.
// Selector persistente compartido con la portada: localStorage
// "tsm-vista" (web/foro). Fondo de cesped de TSM (cesped10.jpg,
// repeat/scroll como en produccion) detras del marco en ambas
// vistas, para juzgar como combina con el skin; en Vista web el
// interior sigue azul noche (contraste intacto) y en Vista foro
// no se aplica ninguna otra regla del skin: diseno original sobre
// el mismo cesped que TSM real, solo el boton selector.
// No actua en el indice (ya tiene su skin), ni en paginas HTML de
// herramientas (/h...), ni en el panel de administracion.
// Antiparpadeo: la clase de vista va en <html> en cuanto corre el
// script y el CSS critico va tambien en css-panel.css (hoja CSS del
// panel, en el <head>), acotado a paginas con .bodyline y sin
// .tsm-portada; Vista foro lo apaga con html.tsm-nav-foro.
(function(){
  if(window.__tsmSkinNavegacion)return; window.__tsmSkinNavegacion=true;
  var path=location.pathname||'/';
  var esIndice=/^\/(forum)?$/.test(path)||/^\/index/.test(path);
  var esHerramienta=/^\/h\d+/.test(path)||/^\/admin/.test(path);
  var esNavegacion=/^\/(f\d+|c\d+|t\d+|u\d+|profile|privmsg|post|search|memberlist|groupcp|groups|calendar|login|register|faq|viewonline|discover)/.test(path);
  if(esIndice||esHerramienta||!esNavegacion){
    // Apaga el CSS critico del panel en indice/herramientas/admin.
    document.documentElement.classList.add('tsm-nav-foro');
    return;
  }
  var tipo=/^\/c\d+/.test(path)?'categoria':/^\/f\d+/.test(path)?'subforo':/^\/t\d+/.test(path)?'tema':/^\/(u\d+|profile)/.test(path)?'perfil':/^\/privmsg/.test(path)?'mp':/^\/discover/.test(path)?'actividad':'navegacion';
  var vistaInicial='web';try{vistaInicial=localStorage.getItem('tsm-vista')||'web';}catch(e){}
  document.documentElement.classList.toggle('tsm-nav-web',vistaInicial!=='foro');
  document.documentElement.classList.toggle('tsm-nav-foro',vistaInicial==='foro');
  document.documentElement.classList.add('tsm-nav-'+tipo);
  if(tipo==='categoria')document.documentElement.classList.add('tsm-nav-subforo');
  var CSS=[
  'html,body{background-color:#deebf7!important;background-image:url(https://i.servimg.com/u/f62/12/62/76/10/cesped10.jpg)!important;background-repeat:repeat!important;background-attachment:scroll!important}',
  'html.tsm-nav-web{background-color:#deebf7!important;background-image:url(https://i.servimg.com/u/f62/12/62/76/10/cesped10.jpg)!important;background-repeat:repeat!important;background-attachment:scroll!important}',
  'body.tsm-nav-web{background-color:#deebf7!important;background-image:url(https://i.servimg.com/u/f62/12/62/76/10/cesped10.jpg)!important;background-repeat:repeat!important;background-attachment:scroll!important;color:#e8f2ff!important;font-family:Verdana,Arial,sans-serif!important}',
  'body.tsm-nav-web #wrap,body.tsm-nav-web .bodylinewidth,body.tsm-nav-web .container_IE{background-color:transparent!important;background-image:none!important;color:#e8f2ff!important}',
  'body.tsm-nav-web .bodyline{background:#0d213f!important;background-image:none!important;border:1px solid #1e4a7a!important;border-radius:14px!important;box-shadow:0 14px 38px rgba(0,0,0,.55)!important;padding:14px!important}',
  'body.tsm-nav-web table.forumline{background:#0d213f!important;border:1px solid #1e4a7a!important;border-radius:12px!important;border-collapse:separate!important;border-spacing:0!important;overflow:hidden}',
  'body.tsm-nav-web table.forumline td,body.tsm-nav-web .module td,body.tsm-nav-web .panel td,body.tsm-nav-web #profile-advanced-layout td{background-color:#122c52!important;color:#e8f2ff!important;border-color:#1e4a7a!important}',
  'body.tsm-nav-web th,body.tsm-nav-web td.catHead,body.tsm-nav-web td.cat,body.tsm-nav-web td.catLeft,body.tsm-nav-web td.catRight,body.tsm-nav-web td.catBottom{background:linear-gradient(90deg,#0a1931,#16406e)!important;color:#fff!important;border-bottom:2px solid #22d3ee!important;padding:9px 10px!important}',
  'body.tsm-nav-web td.row1,body.tsm-nav-web td.row2,body.tsm-nav-web td.row3,body.tsm-nav-web td.row3Right{background:#122c52!important;color:#e8f2ff!important;border-color:#1e4a7a!important;padding:8px 10px!important}',
  'body.tsm-nav-web tr.tsm-row-new:has(>td a.topictitle)>td{background:linear-gradient(90deg,#14532d,#0c3524)!important;color:#dcfce7!important}',
  'body.tsm-nav-web a{color:#7dd3fc!important;text-decoration:none!important}',
  'body.tsm-nav-web a:hover{color:#22d3ee!important;text-decoration:underline!important}',
  'body.tsm-nav-web a.topictitle,body.tsm-nav-web a.forumlink{color:#f0f9ff!important;font-weight:bold!important;font-size:13px!important}',
  'body.tsm-nav-web h1,body.tsm-nav-web h2,body.tsm-nav-web h3,body.tsm-nav-web h4,body.tsm-nav-web h5,body.tsm-nav-web h6,body.tsm-nav-web .maintitle,body.tsm-nav-web .cattitle,body.tsm-nav-web .cattitle a,body.tsm-nav-web .forumtitle,body.tsm-nav-web .page-title,body.tsm-nav-web .module-title,body.tsm-nav-web .hierarchy,body.tsm-nav-web .hierarchy a{color:#fff!important;background:transparent!important}',
  'body.tsm-nav-web th *,body.tsm-nav-web td.catHead *,body.tsm-nav-web td.cat *,body.tsm-nav-web td.catLeft *,body.tsm-nav-web td.catRight *,body.tsm-nav-web td.catBottom *{color:#fff!important}',
  'body.tsm-nav-web .nav,body.tsm-nav-web .nav a,body.tsm-nav-web .breadcrumb,body.tsm-nav-web .breadcrumb a{color:#dbeafe!important}',
  'body.tsm-nav-web [style*="color:#000"],body.tsm-nav-web [style*="color: #000"],body.tsm-nav-web [style*="color:black"],body.tsm-nav-web [style*="color: black"]{color:#e8f2ff!important}',
  'body.tsm-nav-web .gensmall,body.tsm-nav-web .genmed,body.tsm-nav-web .gen,body.tsm-nav-web .postdetails,body.tsm-nav-web .postbody{color:#dbeafe!important}',
  'body.tsm-nav-web .postbody{font-size:13px!important;line-height:1.55!important}',
  'body.tsm-nav-web .name,body.tsm-nav-web .name a{color:#fff!important;font-weight:bold!important}',
  'body.tsm-nav-web .quote,body.tsm-nav-web .code{background:#0a1931!important;border:1px solid #1e4a7a!important;border-left:3px solid #22d3ee!important;border-radius:8px!important;color:#dbeafe!important;padding:10px!important}',
  'body.tsm-nav-web input,body.tsm-nav-web textarea,body.tsm-nav-web select{background:#0a1931!important;color:#e8f2ff!important;border:1px solid #2b5f94!important;border-radius:8px!important;padding:6px 8px!important}',
  'body.tsm-nav-web input.button,body.tsm-nav-web input.mainoption,body.tsm-nav-web input.liteoption,body.tsm-nav-web button{background:#16406e!important;color:#fff!important;border:1px solid #22d3ee!important;border-radius:999px!important;padding:6px 14px!important;cursor:pointer!important;font-weight:bold!important}',
  'body.tsm-nav-web input.button:hover,body.tsm-nav-web input.mainoption:hover,body.tsm-nav-web button:hover{background:#1d5a96!important}',
  'body.tsm-nav-web .module,body.tsm-nav-web .panel,body.tsm-nav-web #profile-advanced-layout,body.tsm-nav-web #profile-advanced-details,body.tsm-nav-web #profile-advanced-right,body.tsm-nav-web #profile-advanced-left{background:#0d213f!important;background-image:none!important;color:#e8f2ff!important;border-color:#1e4a7a!important}',
  'body.tsm-nav-web .module .h3,body.tsm-nav-web .module h3,body.tsm-nav-web .panel h3{color:#fff!important;border-bottom:2px solid #22d3ee!important;padding-bottom:6px!important}',
  'body.tsm-nav-web.tsm-nav-perfil dl dt,body.tsm-nav-web.tsm-nav-perfil label,body.tsm-nav-web.tsm-nav-perfil .field-label{color:#7dd3fc!important;font-weight:bold!important}',
  'body.tsm-nav-web.tsm-nav-perfil dl dd,body.tsm-nav-web.tsm-nav-perfil .field_uneditable,body.tsm-nav-web.tsm-nav-perfil .profile-field{color:#fff!important}',
  'body.tsm-nav-web.tsm-nav-perfil #tabs ul li a{background:#16406e!important;color:#fff!important;border:1px solid #1e4a7a!important;border-radius:8px 8px 0 0!important;padding:6px 12px!important}',
  'body.tsm-nav-web.tsm-nav-perfil #tabs ul li.activetab a{background:#22d3ee!important;color:#04202b!important;font-weight:bold!important}',
  // Auditoria de contraste 26/12/2026: todo texto comodo de leer
  // (ratios verificados >=7:1 sobre los fondos del skin). Solo
  // Vista web; en Vista foro no aplica ni una regla.
  'body.tsm-nav-web p,body.tsm-nav-web li,body.tsm-nav-web dt,body.tsm-nav-web dd,body.tsm-nav-web label,body.tsm-nav-web legend,body.tsm-nav-web small,body.tsm-nav-web .small,body.tsm-nav-web .tiny,body.tsm-nav-web .helpline,body.tsm-nav-web .copyright,body.tsm-nav-web .topicdetails,body.tsm-nav-web .poster-profile,body.tsm-nav-web .user-info,body.tsm-nav-web .signature,body.tsm-nav-web .edited-message,body.tsm-nav-web .pagination,body.tsm-nav-web .message,body.tsm-nav-web fieldset{color:#e8f2ff!important}',
  'body.tsm-nav-web span:not([style]),body.tsm-nav-web div:not([style]){color:inherit}',
  'body.tsm-nav-web a:visited{color:#93c5fd!important}',
  'body.tsm-nav-web a.topictitle:visited,body.tsm-nav-web a.forumlink:visited{color:#bfdbfe!important}',
  'body.tsm-nav-web th a,body.tsm-nav-web td.catHead a,body.tsm-nav-web td.cat a{color:#fff!important}',
  'body.tsm-nav-web .pagination strong,body.tsm-nav-web .pagination b{color:#22d3ee!important}',
  'body.tsm-nav-web ::placeholder{color:#a8c7e8!important;opacity:1!important}',
  'body.tsm-nav-web select option{background:#0a1931!important;color:#e8f2ff!important}',
  'body.tsm-nav-web input:disabled,body.tsm-nav-web textarea:disabled,body.tsm-nav-web select:disabled{color:#a8c7e8!important;opacity:1!important}',
  'body.tsm-nav-web .spoiler,body.tsm-nav-web .spoiler_content,body.tsm-nav-web .spoiler_closed,body.tsm-nav-web dl.codebox{background:#0a1931!important;color:#e8f2ff!important;border:1px solid #1e4a7a!important;border-radius:8px!important}',
  'body.tsm-nav-web .spoiler_title,body.tsm-nav-web dl.codebox dt{color:#7dd3fc!important;font-weight:bold!important}',
  'body.tsm-nav-web .quote cite,body.tsm-nav-web .code cite,body.tsm-nav-web blockquote cite{color:#7dd3fc!important}',
  'body.tsm-nav-web .attachbox,body.tsm-nav-web dl.file,body.tsm-nav-web .pollbar,body.tsm-nav-web .error,body.tsm-nav-web .success{background:#0d213f!important;color:#e8f2ff!important;border-color:#1e4a7a!important}',
  'body.tsm-nav-web hr{border-color:#1e4a7a!important;background:#1e4a7a!important}',
  'body.tsm-nav-web ::selection{background:#22d3ee!important;color:#04202b!important}',
  // Colores oscuros inline (tema, BBCode, grupos) ilegibles sobre
  // azul noche: se aclaran solo los tonos oscuros conocidos; los
  // colores claros de grupo/formato se respetan tal cual.
  'body.tsm-nav-web [style*="color:#000"],body.tsm-nav-web [style*="color: #000"],body.tsm-nav-web [style*="color:black"],body.tsm-nav-web [style*="color: black"],body.tsm-nav-web [style*="color:#111"],body.tsm-nav-web [style*="color: #111"],body.tsm-nav-web [style*="color:#222"],body.tsm-nav-web [style*="color: #222"],body.tsm-nav-web [style*="color:#333"],body.tsm-nav-web [style*="color: #333"],body.tsm-nav-web [style*="color:#444"],body.tsm-nav-web [style*="color: #444"],body.tsm-nav-web [style*="color:#555"],body.tsm-nav-web [style*="color: #555"],body.tsm-nav-web [style*="color:navy"],body.tsm-nav-web [style*="color: navy"],body.tsm-nav-web [style*="color:darkblue"],body.tsm-nav-web [style*="color: darkblue"],body.tsm-nav-web [style*="color:blue"],body.tsm-nav-web [style*="color: blue"],body.tsm-nav-web [style*="color:darkred"],body.tsm-nav-web [style*="color: darkred"],body.tsm-nav-web [style*="color:maroon"],body.tsm-nav-web [style*="color: maroon"],body.tsm-nav-web [style*="color:darkgreen"],body.tsm-nav-web [style*="color: darkgreen"],body.tsm-nav-web [style*="color:green"],body.tsm-nav-web [style*="color: green"],body.tsm-nav-web [style*="color:purple"],body.tsm-nav-web [style*="color: purple"],body.tsm-nav-web [style*="color:darkviolet"],body.tsm-nav-web [style*="color: darkviolet"],body.tsm-nav-web [style*="color:brown"],body.tsm-nav-web [style*="color: brown"],body.tsm-nav-web [style*="color:gray"],body.tsm-nav-web [style*="color: gray"],body.tsm-nav-web [style*="color:grey"],body.tsm-nav-web [style*="color: grey"],body.tsm-nav-web [style*="color:rgb(0"],body.tsm-nav-web [style*="color: rgb(0"]{color:#e8f2ff!important}',
  'body.tsm-nav-web font[color="#000000"],body.tsm-nav-web font[color="black"],body.tsm-nav-web font[color="navy"],body.tsm-nav-web font[color="darkblue"],body.tsm-nav-web font[color="blue"],body.tsm-nav-web font[color="darkred"],body.tsm-nav-web font[color="maroon"],body.tsm-nav-web font[color="darkgreen"],body.tsm-nav-web font[color="green"],body.tsm-nav-web font[color="purple"],body.tsm-nav-web font[color="brown"],body.tsm-nav-web font[color="gray"],body.tsm-nav-web font[color="grey"]{color:#e8f2ff!important}',
  'body.tsm-nav-web img{max-width:100%}',
  'body.tsm-nav-web .pagination a,body.tsm-nav-web .gensmall a{font-weight:bold}',
  // Pulidos Relevito + Gary 26/12/2026: cabecera nativa fuera en
  // Vista web, barra superior propia tambien en navegacion (no se
  // pierde al entrar en subforos/temas), iconos BBCode visibles,
  // sin desborde movil y paginas con estilo pagina web (tarjetas,
  // botones y estructura como la portada, no solo azul marino).
  'body.tsm-nav-web .tsm-native-header{display:none!important;visibility:hidden!important}',
  'body:not(.tsm-nav-web) #tsm-web-topbar{display:none!important}',
  'body.tsm-nav-web{font-family:system-ui,"Segoe UI",Roboto,Verdana,Arial,sans-serif!important;overflow-x:hidden!important}',
  'html.tsm-nav-web{overflow-x:hidden!important}',
  'body.tsm-nav-web .bodyline{max-width:1180px!important;margin:14px auto!important;box-sizing:border-box!important}',
  '#tsm-web-topbar{display:flex;gap:4px;align-items:center;flex-wrap:wrap;justify-content:center;background:linear-gradient(180deg,#0e2142,#0a1931);border:1px solid #1e3a5f;border-bottom:3px solid #22d3ee;border-radius:11px;padding:6px;margin:0 0 12px;position:relative;z-index:60;font-family:system-ui,"Segoe UI",Roboto,sans-serif}',
  '#tsm-web-topbar a,#tsm-web-topbar button{background:#16406e;color:#fff;border:1px solid #2b4a73;border-radius:7px;padding:5px 7px;text-decoration:none;font-weight:700;font-size:11.5px;line-height:1.2;white-space:nowrap;cursor:pointer;font-family:inherit}',
  '#tsm-web-topbar a:hover,#tsm-web-topbar button:hover{border-color:#22d3ee;color:#fff;text-decoration:none}',
  '#tsm-web-topbar .tsm-live{background:#dc2626;border-color:#f87171}',
  '#tsm-web-topbar .tsm-dd{position:relative;display:inline-block}',
  '#tsm-web-topbar .tsm-menu{display:none;position:absolute;top:100%;left:0;min-width:215px;background:#0a1931;border:1px solid #22d3ee;border-radius:0 12px 12px 12px;padding:6px;box-shadow:0 18px 40px rgba(0,0,0,.65);z-index:70;text-align:left}',
  '#tsm-web-topbar .tsm-dd:hover .tsm-menu,#tsm-web-topbar .tsm-dd.tsm-open .tsm-menu{display:block}',
  '#tsm-web-topbar .tsm-menu a{display:block;border:0;background:transparent;border-radius:8px;padding:7px 8px;font-weight:600}',
  '#tsm-web-topbar .tsm-menu a:hover{background:#16406e}',
  '#tsm-web-topbar .tsm-menu .tsm-sep{display:block;border-top:1px solid #1e3a5f;margin:8px 2px 2px}',
  '#tsm-web-topbar .tsm-menu .tsm-head{display:block;color:#22d3ee;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;padding:8px 8px 6px;font-weight:800}',
  '#tsm-web-topbar .tsm-menu.tsm-right{left:auto;right:0}',
  '#tsm-web-topbar .tsm-menu.tsm-menu-horizontal{min-width:0;width:max-content;max-width:min(92vw,560px)}',
  '#tsm-web-topbar .tsm-dd:hover .tsm-menu.tsm-menu-horizontal,#tsm-web-topbar .tsm-dd.tsm-open .tsm-menu.tsm-menu-horizontal{display:flex;flex-direction:row;flex-wrap:wrap;gap:4px}',
  '#tsm-web-topbar .tsm-menu.tsm-menu-horizontal a{white-space:nowrap}',
  '#tsm-web-topbar .tsm-login{background:#22c55e;border-color:#86efac;color:#052e16}',
  '#tsm-web-topbar .tsm-register{background:transparent;border-color:#22d3ee}',
  // Estilo pagina web: filas como tarjetas, cabeceras de seccion,
  // migas y paginacion en pastillas, mensajes como tarjetas.
  'body.tsm-nav-web table.forumline{border-spacing:0 5px!important;background:transparent!important;border:0!important;overflow:visible}',
  'body.tsm-nav-web table.forumline td{border-top:1px solid #1e3a5f!important;border-bottom:1px solid #1e3a5f!important}',
  'body.tsm-nav-web table.forumline td:first-child{border-left:1px solid #1e3a5f!important;border-radius:12px 0 0 12px!important}',
  'body.tsm-nav-web table.forumline td:last-child{border-right:1px solid #1e3a5f!important;border-radius:0 12px 12px 0!important}',
  'body.tsm-nav-web table.forumline tr:hover td{background-color:#16345e!important}',
  'body.tsm-nav-web .nav,body.tsm-nav-web .breadcrumb{display:inline-block;background:rgba(10,25,49,.85);border:1px solid #1e3a5f;border-radius:999px;padding:6px 12px;margin:4px 0}',
  'body.tsm-nav-web .pagination a,body.tsm-nav-web .pagination strong{display:inline-block;background:#16406e;border:1px solid #2b4a73;border-radius:999px;padding:3px 10px;margin:2px}',
  'body.tsm-nav-web .postbody{font-size:14px!important;line-height:1.65!important}',
  'body.tsm-nav-web .poster-profile,body.tsm-nav-web .postprofile{background:#0a1931!important;border:1px solid #1e3a5f!important;border-radius:12px!important;padding:10px!important}',
  'body.tsm-nav-web a img{border-radius:6px}',
  // Iconos BBCode de respuesta rapida visibles: barra clara y
  // botones con fondo claro (antes invisibles sobre azul noche).
  'body.tsm-nav-web .sceditor-toolbar,body.tsm-nav-web .sceditor-group{background-color:#eef4ff!important;border:1px solid #7dd3fc!important;border-radius:10px!important;padding:4px!important}',
  'body.tsm-nav-web .sceditor-button{background-color:#eef4ff!important;background-repeat:no-repeat!important;border:1px solid #bcd6f5!important;border-radius:8px!important;padding:4px!important;opacity:1!important;filter:none!important}',
  'body.tsm-nav-web .sceditor-button img,body.tsm-nav-web .button2 img,body.tsm-nav-web #quick_reply img,body.tsm-nav-web .quick-reply img{opacity:1!important;filter:none!important;visibility:visible!important}',
  'body.tsm-nav-web .sceditor-container,body.tsm-nav-web .sceditor-container iframe,body.tsm-nav-web textarea#text_editor_textarea{background:#fff!important;color:#0a1931!important;border-radius:12px!important}',
  '#tsm-nav-toggle{position:fixed;right:14px;bottom:14px;z-index:9999;background:#16406e;color:#fff;border:1px solid #22d3ee;border-radius:999px;padding:8px 16px;font:bold 12px Verdana,Arial,sans-serif;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.4)}',
  '#tsm-nav-toggle:hover{background:#1d5a96}',
  // Movil Relevito 27/12/2026, seis puntos: 1 barra y menus dentro
  // de pantalla con objetivos tactiles; 2 tablas de subforo/MP con
  // scroll propio contenido; 3 temas apilados sin scroll lateral;
  // 4 formularios, respuesta rapida, perfil y MP a ancho completo;
  // 5 migas, paginacion, titulos y botones que envuelven; 6 marco
  // y selector sin tapar el final ni salirse (safe-area). Solo
  // Vista web: sin .tsm-nav-web no aplica ni una regla del skin.
  '@media(max-width:760px){html.tsm-nav-web,body.tsm-nav-web{overflow-x:clip!important}body.tsm-nav-web{padding-bottom:78px!important}body.tsm-nav-web #wrap,body.tsm-nav-web .bodylinewidth,body.tsm-nav-web .container_IE{width:auto!important;max-width:100%!important;box-sizing:border-box!important}body.tsm-nav-web .bodyline{width:auto!important;max-width:100%!important;margin:8px 6px!important;padding:8px!important;border-radius:10px!important;box-sizing:border-box!important}body.tsm-nav-web *,body.tsm-nav-web *:before,body.tsm-nav-web *:after{box-sizing:border-box}body.tsm-nav-web img,body.tsm-nav-web video,body.tsm-nav-web iframe{max-width:100%!important}body.tsm-nav-web img,body.tsm-nav-web video{height:auto!important}body.tsm-nav-web td,body.tsm-nav-web th{overflow-wrap:break-word}body.tsm-nav-web td.row1,body.tsm-nav-web td.row2,body.tsm-nav-web td.row3,body.tsm-nav-web td.row3Right{padding:7px!important}}',
  '@media(max-width:760px){#tsm-web-topbar{justify-content:center;gap:5px;padding:7px}#tsm-web-topbar>a,#tsm-web-topbar>.tsm-dd{flex:1 1 30%;min-width:0}#tsm-web-topbar a,#tsm-web-topbar button{display:flex;align-items:center;justify-content:center;width:100%;min-height:42px;padding:7px 6px;font-size:12px;text-align:center;white-space:normal;overflow-wrap:break-word}#tsm-web-topbar .tsm-dd{position:static}#tsm-web-topbar .tsm-menu,#tsm-web-topbar .tsm-menu.tsm-right,#tsm-web-topbar .tsm-menu.tsm-menu-horizontal{left:6px;right:6px;width:auto;min-width:0;max-width:none;max-height:72vh;overflow-y:auto;border-radius:12px;transform:none}#tsm-web-topbar .tsm-menu a{min-height:42px;justify-content:flex-start;text-align:left;white-space:normal}#tsm-web-topbar .tsm-menu.tsm-menu-horizontal{justify-content:center}#tsm-web-topbar .tsm-menu.tsm-menu-horizontal a{width:auto;flex:1 1 42%;justify-content:center;text-align:center}}',
  '@media(hover:none) and (max-width:760px){#tsm-web-topbar .tsm-dd:hover .tsm-menu,#tsm-web-topbar .tsm-dd:hover .tsm-menu.tsm-menu-horizontal{display:none}#tsm-web-topbar .tsm-dd.tsm-open .tsm-menu{display:block}#tsm-web-topbar .tsm-dd.tsm-open .tsm-menu.tsm-menu-horizontal{display:flex}}',
  '@media(max-width:760px){body.tsm-nav-web.tsm-nav-subforo table.forumline,body.tsm-nav-web.tsm-nav-mp table.forumline,body.tsm-nav-web.tsm-nav-navegacion table.forumline,body.tsm-nav-web.tsm-nav-perfil table.forumline{display:block;width:100%;max-width:100%;overflow-x:auto!important;-webkit-overflow-scrolling:touch}body.tsm-nav-web.tsm-nav-subforo table.forumline>tbody,body.tsm-nav-web.tsm-nav-mp table.forumline>tbody,body.tsm-nav-web.tsm-nav-navegacion table.forumline>tbody,body.tsm-nav-web.tsm-nav-perfil table.forumline>tbody{display:table;width:100%;min-width:560px;border-collapse:separate;border-spacing:0 5px}body.tsm-nav-web table:not(.forumline){max-width:100%}}',
  '@media(max-width:760px){body.tsm-nav-web.tsm-nav-tema table.forumline{display:block;width:100%;max-width:100%;overflow:visible}body.tsm-nav-web.tsm-nav-tema table.forumline>tbody{display:block;width:100%;min-width:0}body.tsm-nav-web.tsm-nav-tema table.forumline>tbody>tr{display:block;width:100%;margin-bottom:8px}body.tsm-nav-web.tsm-nav-tema table.forumline>tbody>tr>td{display:block;width:auto!important;max-width:100%;border-left:1px solid #1e3a5f!important;border-right:1px solid #1e3a5f!important;border-radius:0!important}body.tsm-nav-web.tsm-nav-tema table.forumline>tbody>tr>td:first-child{border-radius:12px 12px 0 0!important}body.tsm-nav-web.tsm-nav-tema table.forumline>tbody>tr>td:last-child{border-radius:0 0 12px 12px!important}body.tsm-nav-web .postbody,body.tsm-nav-web .signature,body.tsm-nav-web .postdetails{overflow-wrap:anywhere}body.tsm-nav-web .quote,body.tsm-nav-web .code,body.tsm-nav-web .spoiler,body.tsm-nav-web dl.codebox{max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}body.tsm-nav-web pre,body.tsm-nav-web code{white-space:pre-wrap;overflow-wrap:anywhere}}',
  '@media(max-width:760px){body.tsm-nav-web input,body.tsm-nav-web select,body.tsm-nav-web textarea{max-width:100%!important;font-size:16px!important}body.tsm-nav-web input[type="text"],body.tsm-nav-web input[type="password"],body.tsm-nav-web input[type="email"],body.tsm-nav-web input[type="search"],body.tsm-nav-web input[type="url"],body.tsm-nav-web input:not([type]),body.tsm-nav-web select,body.tsm-nav-web textarea{width:100%!important}body.tsm-nav-web textarea{min-height:120px}body.tsm-nav-web input.button,body.tsm-nav-web input.mainoption,body.tsm-nav-web input.liteoption,body.tsm-nav-web button{min-height:42px;margin:3px 2px}body.tsm-nav-web .sceditor-container,body.tsm-nav-web .sceditor-toolbar,body.tsm-nav-web .sceditor-group{width:100%!important;max-width:100%!important;box-sizing:border-box!important}body.tsm-nav-web .sceditor-toolbar{display:flex!important;flex-wrap:wrap;gap:3px}body.tsm-nav-web .sceditor-button{min-width:38px;min-height:38px}body.tsm-nav-web .sceditor-container iframe{width:100%!important}body.tsm-nav-web.tsm-nav-perfil #tabs{overflow-x:auto;-webkit-overflow-scrolling:touch}body.tsm-nav-web.tsm-nav-perfil #tabs ul{display:flex;flex-wrap:nowrap;white-space:nowrap}body.tsm-nav-web.tsm-nav-perfil dl dt,body.tsm-nav-web.tsm-nav-perfil dl dd{float:none!important;width:auto!important;display:block}body.tsm-nav-web.tsm-nav-perfil #profile-advanced-left,body.tsm-nav-web.tsm-nav-perfil #profile-advanced-right{float:none!important;width:auto!important;max-width:100%}}',
  '@media(max-width:760px){body.tsm-nav-web .nav,body.tsm-nav-web .breadcrumb{display:block;max-width:100%;overflow-wrap:anywhere;line-height:1.6}body.tsm-nav-web .pagination{display:flex;flex-wrap:wrap;gap:4px;align-items:center}body.tsm-nav-web .pagination a,body.tsm-nav-web .pagination strong{min-height:36px;display:inline-flex;align-items:center}body.tsm-nav-web .maintitle,body.tsm-nav-web .hierarchy,body.tsm-nav-web h1,body.tsm-nav-web h2{font-size:clamp(17px,5.4vw,24px)!important;line-height:1.3;overflow-wrap:anywhere}body.tsm-nav-web a.topictitle,body.tsm-nav-web a.forumlink{overflow-wrap:anywhere}#tsm-nav-toggle{right:max(10px,env(safe-area-inset-right));bottom:max(10px,env(safe-area-inset-bottom));min-height:44px;padding:10px 16px}}',
  '@media(max-width:430px){#tsm-web-topbar>a,#tsm-web-topbar>.tsm-dd{flex-basis:45%}body.tsm-nav-web .bodyline{margin:6px 3px!important;padding:6px!important}body.tsm-nav-web .postbody{font-size:14px!important}body.tsm-nav-web.tsm-nav-subforo table.forumline>tbody,body.tsm-nav-web.tsm-nav-mp table.forumline>tbody,body.tsm-nav-web.tsm-nav-navegacion table.forumline>tbody,body.tsm-nav-web.tsm-nav-perfil table.forumline>tbody{min-width:520px}}',
  // Internos Relevito 27/12/2026, seis puntos concretos:
  // 1 bandas verdes: novedades solo acento lateral, cabecera/migas
  // y botones del editor azul noche con texto blanco;
  // 2 autor sin solapar el mensaje (apilado en movil);
  // 3 migas anidadas sin pastilla ni margenes dobles;
  // 4 botones de accion sin aplastar ni doble marco;
  // 5 iconos BBCode: background-color, nunca el atajo background,
  // que borraba el sprite de SCEditor y los dejaba en blanco;
  // 6 bandas laterales y accesos rapidos de portada sin verde
  // (la portada se corrige en index_body; aqui no hay indice).
  'body.tsm-nav-web tr.tsm-row-new:has(>td a.topictitle)>td{background:#102f4d!important;background-image:none!important;color:#e8f2ff!important}',
  'body.tsm-nav-web tr.tsm-row-new:has(>td a.topictitle)>td:first-child{box-shadow:inset 4px 0 0 #22c55e!important}',
  'body.tsm-nav-web tr.tsm-row-new a.topictitle{color:#fff!important}',
  'body.tsm-nav-web tr.tsm-row-new a.topictitle:hover{color:#7dd3fc!important}',
  'body.tsm-nav-web th,body.tsm-nav-web td.catHead,body.tsm-nav-web td.cat,body.tsm-nav-web td.catLeft,body.tsm-nav-web td.catRight,body.tsm-nav-web td.catBottom,body.tsm-nav-web .nav,body.tsm-nav-web .breadcrumb{background-color:#0a1931!important;background-image:none!important;color:#e8f2ff!important}',
  'body.tsm-nav-web input.mainoption,body.tsm-nav-web input.button,body.tsm-nav-web input.liteoption,body.tsm-nav-web button[type="submit"]{background-color:#16406e!important;background-image:none!important;color:#fff!important;border:1px solid #22d3ee!important}',
  'body.tsm-nav-web input.mainoption:hover,body.tsm-nav-web input.button:hover,body.tsm-nav-web button[type="submit"]:hover{background-color:#1d5a96!important;color:#fff!important}',
  'body.tsm-nav-web .poster-profile,body.tsm-nav-web .postprofile{float:none!important;width:auto!important;max-width:100%!important;box-sizing:border-box!important;overflow-wrap:anywhere}',
  'body.tsm-nav-web .poster-profile img,body.tsm-nav-web .postprofile img{max-width:96px!important;height:auto!important}',
  'body.tsm-nav-web .postbody{clear:both!important;min-width:0!important;overflow-wrap:anywhere}',
  '@media(max-width:760px){body.tsm-nav-web.tsm-nav-tema .poster-profile,body.tsm-nav-web.tsm-nav-tema .postprofile{display:block!important;width:100%!important;margin:0 0 8px!important;text-align:left!important}body.tsm-nav-web.tsm-nav-tema .poster-profile img,body.tsm-nav-web.tsm-nav-tema .postprofile img{max-width:64px!important;vertical-align:middle}body.tsm-nav-web.tsm-nav-tema .postbody{display:block!important;width:100%!important}}',
  'body.tsm-nav-web .nav .nav,body.tsm-nav-web .breadcrumb .breadcrumb,body.tsm-nav-web .nav .breadcrumb,body.tsm-nav-web .breadcrumb .nav{display:inline!important;background:transparent!important;background-image:none!important;border:0!important;border-radius:0!important;padding:0!important;margin:0!important;box-shadow:none!important}',
  'body.tsm-nav-web .buttons,body.tsm-nav-web .post-buttons,body.tsm-nav-web .topic-actions{background:transparent!important;background-image:none!important;border:0!important;box-shadow:none!important}',
  'body.tsm-nav-web .buttons a,body.tsm-nav-web .post-buttons a,body.tsm-nav-web a.button1,body.tsm-nav-web a.button2{display:inline-flex!important;align-items:center!important;justify-content:center!important;min-height:36px!important;width:auto!important;max-width:100%!important;box-sizing:border-box!important;white-space:normal!important;text-align:center!important}',
  'body.tsm-nav-web .buttons a img,body.tsm-nav-web .post-buttons a img,body.tsm-nav-web a[href*="mode=reply"] img,body.tsm-nav-web a[href*="mode=newtopic"] img{width:auto!important;height:auto!important;max-width:100%!important;border:0!important;box-shadow:none!important;flex:none!important}',
  'body.tsm-nav-web .sceditor-toolbar,body.tsm-nav-web .sceditor-group{background-color:#eef4ff!important;border:1px solid #7dd3fc!important}',
  'body.tsm-nav-web .sceditor-button{background-color:#eef4ff!important;background-repeat:no-repeat!important;border:1px solid #bcd6f5!important;min-width:30px!important;min-height:30px!important;opacity:1!important;filter:none!important}',
  'body.tsm-nav-web .sceditor-button-image,body.tsm-nav-web .sceditor-button-color,body.tsm-nav-web .sceditor-button-font,body.tsm-nav-web .sceditor-button-size{background-color:#eef4ff!important;background-repeat:no-repeat!important;opacity:1!important;visibility:visible!important}',
  'body.tsm-nav-web .sceditor-button div,body.tsm-nav-web .sceditor-button span{background-repeat:no-repeat!important;opacity:1!important;visibility:visible!important}',
  // Cinco arreglos Relevito 27/12/2026 13:34, solo Vista web:
  // 1 BBCode: ninguna regla usa ya el atajo background sobre
  // .sceditor-button (la antigua lo hacia y borraba el sprite
  // aunque la nueva pusiera background-color); sprite intacto,
  // solo color de fondo claro y no-repeat.
  // 2 Botones de accion (Responder/Publicar nuevo tema y
  // similares): contenedor que envuelve con hueco, enlace sin
  // ancho forzado y la imagen a tamano natural sin recorte.
  // 3 Autor del tema: columna sin recorte, avatar en bloque y
  // nombre/datos que parten; en movil apilado sobre el mensaje.
  // 4 Movil: la cabecera nativa marcada queda fuera tambien a
  // <=760px y la barra propia no la resucita al envolver.
  // 5 Autor en tarjeta (portada): en index_body, nombre del
  // ultimo autor legible y avatar sin deformar.
  'body.tsm-nav-web .sceditor-button,body.tsm-nav-web .sceditor-button div,body.tsm-nav-web .sceditor-button span{background-color:#eef4ff!important;background-repeat:no-repeat!important;opacity:1!important;visibility:visible!important}',
  'body.tsm-nav-web .buttons,body.tsm-nav-web .post-buttons,body.tsm-nav-web .topic-actions{display:flex!important;flex-wrap:wrap!important;gap:6px!important;align-items:center!important;overflow:visible!important}',
  'body.tsm-nav-web .buttons a,body.tsm-nav-web .post-buttons a,body.tsm-nav-web a.button1,body.tsm-nav-web a.button2,body.tsm-nav-web a[href*="mode=reply"],body.tsm-nav-web a[href*="mode=newtopic"]{flex:none!important;overflow:visible!important}',
  'body.tsm-nav-web .buttons a img,body.tsm-nav-web .post-buttons a img,body.tsm-nav-web a[href*="mode=reply"] img,body.tsm-nav-web a[href*="mode=newtopic"] img{display:block!important;width:auto!important;height:auto!important;max-width:none!important;object-fit:none!important}',
  'body.tsm-nav-web.tsm-nav-tema .poster-profile,body.tsm-nav-web.tsm-nav-tema .postprofile{overflow:visible!important;text-align:center!important}',
  'body.tsm-nav-web.tsm-nav-tema .poster-profile img,body.tsm-nav-web.tsm-nav-tema .postprofile img{display:block!important;margin:4px auto!important;object-fit:contain!important}',
  'body.tsm-nav-web.tsm-nav-tema .poster-profile a,body.tsm-nav-web.tsm-nav-tema .postprofile a,body.tsm-nav-web.tsm-nav-tema .postdetails{overflow-wrap:anywhere!important;word-break:break-word!important}',
  '@media(max-width:760px){body.tsm-nav-web .tsm-native-header{display:none!important;visibility:hidden!important}body.tsm-nav-web.tsm-nav-tema .poster-profile,body.tsm-nav-web.tsm-nav-tema .postprofile{text-align:left!important}body.tsm-nav-web.tsm-nav-tema .poster-profile img,body.tsm-nav-web.tsm-nav-tema .postprofile img{display:inline-block!important;margin:0 8px 4px 0!important;vertical-align:middle!important}body.tsm-nav-web .buttons a,body.tsm-nav-web .post-buttons a{min-height:42px!important}}',
  // Nueve reales Relevito 27/12/2026 14:01/14:06, solo Vista web:
  // 1 iconos de tema a tamano natural; 2 autor sin cajas;
  // 3 sin regla td global (acotada arriba a tablas de contenido);
  // 4 migas en td.nav sin pastilla de celda; 5 rutas login,
  // register, groups, calendar y categorias /c... incluidas;
  // 6 pestanas de perfil legibles; 7 texto inline oscuro
  // aclarado por luminancia (clase tsm-dark-inline, ver JS);
  // 8 spaceRow como separador fino; 9 checkbox/radio nativos.
  'body.tsm-nav-web .sceditor-button,body.tsm-nav-web .sceditor-button div,body.tsm-nav-web .sceditor-button span{background-color:transparent!important}',
  'body.tsm-nav-web .button2,body.tsm-nav-web input[type="image"]{background-color:transparent!important;background-image:none!important;border:0!important;box-shadow:none!important}',
  'body.tsm-nav-web a[href*="post?"]{white-space:nowrap!important}',
  'body.tsm-nav-web .buttons a img,body.tsm-nav-web .post-buttons a img,body.tsm-nav-web a[href*="mode=reply"] img,body.tsm-nav-web a[href*="mode=newtopic"] img,body.tsm-nav-web a[href*="post?"] img{max-width:none!important}',
  'body.tsm-nav-web .poster-profile,body.tsm-nav-web .postprofile{background:transparent!important;background-image:none!important;border:0!important;border-radius:0!important;padding:0!important;box-shadow:none!important}',
  'body.tsm-nav-web td.row1[width="150"],body.tsm-nav-web td.row2[width="150"]{min-width:165px!important;vertical-align:top!important}',
  'body.tsm-nav-web.tsm-nav-subforo table.forumline td:first-child{width:54px!important;min-width:54px!important;text-align:center!important;white-space:nowrap!important;vertical-align:middle!important}',
  'body.tsm-nav-web.tsm-nav-subforo table.forumline td:first-child img,body.tsm-nav-web .topic-icon img,body.tsm-nav-web .icon img,body.tsm-nav-web img[src*="folder"]{width:auto!important;height:auto!important;max-width:none!important;object-fit:none!important;background:transparent!important;background-image:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;flex:none!important;vertical-align:middle!important}',
  'body.tsm-nav-web .poster-profile,body.tsm-nav-web .postprofile,body.tsm-nav-web .poster-profile>div,body.tsm-nav-web .postprofile>div,body.tsm-nav-web .poster-profile .profile,body.tsm-nav-web .postprofile .profile,body.tsm-nav-web .user-info{background:transparent!important;background-image:none!important;border:0!important;border-radius:0!important;padding:0!important;box-shadow:none!important}',
  'body.tsm-nav-web .poster-profile img,body.tsm-nav-web .postprofile img{background:transparent!important;border:0!important;box-shadow:none!important}',
  'body.tsm-nav-web td.nav,body.tsm-nav-web td.breadcrumb{display:table-cell!important;background:transparent!important;background-image:none!important;border:0!important;border-radius:0!important;padding:6px 0!important;margin:0!important;box-shadow:none!important;color:#dbeafe!important}',
  'body.tsm-nav-web td.nav .nav,body.tsm-nav-web td.nav .breadcrumb,body.tsm-nav-web td.breadcrumb .nav,body.tsm-nav-web td.breadcrumb .breadcrumb{display:inline!important;background:transparent!important;background-image:none!important;border:0!important;border-radius:0!important;padding:0!important;margin:0!important;box-shadow:none!important}',
  'body.tsm-nav-web td.nav a,body.tsm-nav-web td.breadcrumb a{color:#7dd3fc!important}',
  'body.tsm-nav-web #tabs,body.tsm-nav-web .tabs,body.tsm-nav-web ul.tabs,body.tsm-nav-web .profile-tabs{background:transparent!important;background-image:none!important;border:0!important;border-bottom:2px solid #22d3ee!important;padding:0!important;margin:0 0 10px!important}',
  'body.tsm-nav-web #tabs ul,body.tsm-nav-web .tabs ul{background:transparent!important;background-image:none!important;border:0!important;margin:0!important;padding:0!important}',
  'body.tsm-nav-web #tabs li,body.tsm-nav-web .tabs li,body.tsm-nav-web ul.tabs li,body.tsm-nav-web .profile-tabs li{background:transparent!important;background-image:none!important;border:0!important;margin:0 4px 0 0!important;padding:0!important}',
  'body.tsm-nav-web #tabs li a,body.tsm-nav-web .tabs li a,body.tsm-nav-web ul.tabs li a,body.tsm-nav-web .profile-tabs li a,body.tsm-nav-web #tabs a,body.tsm-nav-web .tabs a{display:inline-block!important;background:#16406e!important;background-image:none!important;color:#fff!important;border:1px solid #2b5f94!important;border-bottom:0!important;border-radius:8px 8px 0 0!important;padding:7px 12px!important;text-decoration:none!important}',
  'body.tsm-nav-web #tabs li a:hover,body.tsm-nav-web .tabs li a:hover,body.tsm-nav-web ul.tabs li a:hover{background:#1d5a96!important;color:#fff!important}',
  'body.tsm-nav-web #tabs li.activetab a,body.tsm-nav-web #tabs li.active a,body.tsm-nav-web .tabs li.activetab a,body.tsm-nav-web .tabs li.active a,body.tsm-nav-web ul.tabs li.active a,body.tsm-nav-web #tabs a.active,body.tsm-nav-web .tabs a.active{background:#22d3ee!important;background-image:none!important;color:#04202b!important;font-weight:bold!important;border-color:#22d3ee!important}',
  'body.tsm-nav-web .tsm-dark-inline,body.tsm-nav-web .tsm-dark-inline *{color:#e8f2ff!important}',
  'body.tsm-nav-web tr.spaceRow,body.tsm-nav-web td.spaceRow{height:5px!important;max-height:5px!important;background:transparent!important;background-image:none!important;border:0!important;padding:0!important;margin:0!important;line-height:0!important;font-size:0!important;box-shadow:none!important}',
  'body.tsm-nav-web input[type="checkbox"],body.tsm-nav-web input[type="radio"]{appearance:auto!important;-webkit-appearance:auto!important;width:17px!important;height:17px!important;min-width:17px!important;min-height:17px!important;max-width:none!important;background:transparent!important;background-image:none!important;border:0!important;border-radius:0!important;padding:0!important;margin:0 6px 0 2px!important;accent-color:#22d3ee!important;vertical-align:middle!important;cursor:pointer!important;box-shadow:none!important}',
  '@media(max-width:760px){body.tsm-nav-web input[type="checkbox"],body.tsm-nav-web input[type="radio"]{width:20px!important;height:20px!important;min-width:20px!important;min-height:20px!important;font-size:16px!important}}',
  // Cuatro arreglos Relevito 27/12/2026, solo Vista web:
  // 1 barra duplicada: la cabecera nativa no convive con la
  // propia (ver marcarCabeceraNativa: fuera enlaces mainmenu y
  // su fila/contenedor, sin tocar #page-body) y nunca hay dos
  // barras propias aunque el JS se cargue dos veces.
  // 2 pestanas de perfil: los a.mainmenu de dentro de
  // #page-body son pestanas internas, no cabecera: no se marcan
  // ni se ocultan, y quedan visibles y pulsables.
  // 3 BBCode: el sprite SCEditor vive en el div interior; sin
  // padding ni color encima que lo desplace o lo tape, boton de
  // tamano fijo y div centrado a tamano natural.
  // 4 botones en catBottom: la celda inferior no pinta banda
  // degradada sobre los botones de accion; transparente, con
  // linea superior cian, y botones/imagen a tamano natural.
  'body.tsm-nav-web #tsm-web-topbar ~ #tsm-web-topbar,body.tsm-nav-web #tsm-web-topbar + #tsm-web-topbar{display:none!important}',
  'body.tsm-nav-web #page-body #tabs,body.tsm-nav-web #page-body .tabs,body.tsm-nav-web #page-body ul.tabs{display:block!important;visibility:visible!important}',
  'body.tsm-nav-web #page-body #tabs li,body.tsm-nav-web #page-body .tabs li{display:inline-block!important;visibility:visible!important}',
  'body.tsm-nav-web #page-body #tabs a.mainmenu,body.tsm-nav-web #page-body .tabs a.mainmenu{display:inline-block!important;visibility:visible!important}',
  'body.tsm-nav-web .sceditor-toolbar{background-color:#eef4ff!important;border:1px solid #7dd3fc!important;border-radius:10px!important;padding:4px!important}',
  'body.tsm-nav-web .sceditor-group{background-color:transparent!important;background-image:none!important;border:0!important;border-radius:0!important;padding:0!important;margin:0 6px 0 0!important}',
  'body.tsm-nav-web .sceditor-button{display:inline-block!important;width:30px!important;height:30px!important;min-width:30px!important;min-height:30px!important;padding:0!important;margin:1px!important;background-color:#fff!important;border:1px solid #bcd6f5!important;border-radius:7px!important;box-sizing:border-box!important;vertical-align:middle!important;opacity:1!important;filter:none!important;overflow:visible!important}',
  'body.tsm-nav-web .sceditor-button div,body.tsm-nav-web .sceditor-button span{display:block!important;width:20px!important;height:20px!important;margin:4px auto!important;padding:0!important;background-color:transparent!important;background-repeat:no-repeat!important;border:0!important;opacity:1!important;filter:none!important;visibility:visible!important}',
  'body.tsm-nav-web td.catBottom{background:transparent!important;background-image:none!important;border:0!important;border-top:2px solid #22d3ee!important;border-radius:0!important;padding:8px 6px!important;box-shadow:none!important;color:#e8f2ff!important}',
  'body.tsm-nav-web td.catBottom .buttons,body.tsm-nav-web td.catBottom .post-buttons{display:flex!important;flex-wrap:wrap!important;gap:6px!important;align-items:center!important;background:transparent!important;border:0!important;box-shadow:none!important}',
  'body.tsm-nav-web td.catBottom a,body.tsm-nav-web td.catBottom a.button1,body.tsm-nav-web td.catBottom a.button2,body.tsm-nav-web td.catBottom a[href*="post?"]{display:inline-flex!important;align-items:center!important;flex:none!important;width:auto!important;max-width:none!important;white-space:nowrap!important;overflow:visible!important;background:transparent!important;background-image:none!important;border:0!important;box-shadow:none!important;padding:0!important}',
  'body.tsm-nav-web td.catBottom a img,body.tsm-nav-web td.catBottom input[type="image"]{display:block!important;width:auto!important;height:auto!important;max-width:none!important;object-fit:none!important;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;flex:none!important}',
  // Parpadeo/categoria/perfil 27/12/2026, solo Vista web:
  // 1 CSS critico con clase en <html> (espejo en css-panel.css para
  // la hoja del panel): marco y celdas azul noche desde el primer
  // pintado, sin destello del diseno original. Exige .bodyline, asi
  // la plantilla movil nativa (sin .bodyline) queda limpia.
  // 2 barra de categoria: degradado azul noche/cian en catHead y
  // en la fila de categoria; en /c... no se inyecta otra barra si
  // la plantilla ya trae la de la portada (ver crearBarraWeb).
  // 3 dos puntos del perfil en la misma linea que la etiqueta.
  'html.tsm-nav-web body:has(.bodyline){background-color:#deebf7!important;background-image:url(https://i.servimg.com/u/f62/12/62/76/10/cesped10.jpg)!important;background-repeat:repeat!important;background-attachment:scroll!important;color:#e8f2ff!important}',
  'html.tsm-nav-web body:has(.bodyline) .bodyline{background:#0d213f!important;background-image:none!important;border:1px solid #1e4a7a!important;border-radius:14px!important;box-shadow:0 14px 38px rgba(0,0,0,.55)!important;color:#e8f2ff!important}',
  'html.tsm-nav-web body:has(.bodyline) table.forumline td,html.tsm-nav-web body:has(.bodyline) td.row1,html.tsm-nav-web body:has(.bodyline) td.row2,html.tsm-nav-web body:has(.bodyline) td.row3,html.tsm-nav-web body:has(.bodyline) td.row3Right{background-color:#122c52!important;color:#e8f2ff!important;border-color:#1e4a7a!important}',
  'html.tsm-nav-web body:has(.bodyline) a{color:#7dd3fc!important}',
  'html.tsm-nav-web body:has(.bodyline) #i_logo,html.tsm-nav-web body:has(.bodyline) .maintitle,html.tsm-nav-web body:has(.bodyline) a.mainmenu:not(#page-body a.mainmenu){display:none!important;visibility:hidden!important}',
  'body.tsm-nav-web th,body.tsm-nav-web td.catHead,body.tsm-nav-web td.cat,body.tsm-nav-web td.catLeft,body.tsm-nav-web td.catRight,html.tsm-nav-web body:has(.bodyline) th,html.tsm-nav-web body:has(.bodyline) td.catHead,html.tsm-nav-web body:has(.bodyline) td.cat,html.tsm-nav-web body:has(.bodyline) td.catLeft,html.tsm-nav-web body:has(.bodyline) td.catRight{background:linear-gradient(90deg,#0a1931,#16406e)!important;background-image:linear-gradient(90deg,#0a1931,#16406e)!important;color:#fff!important;border-bottom:2px solid #22d3ee!important}',
  'body.tsm-nav-web th *,body.tsm-nav-web td.catHead *,body.tsm-nav-web td.cat *,body.tsm-nav-web td.catLeft *,body.tsm-nav-web td.catRight *,body.tsm-nav-web .cattitle,body.tsm-nav-web .cattitle a{color:#fff!important}',
  'body.tsm-nav-web.tsm-nav-categoria tr.tsm-cathead>td,body.tsm-nav-web.tsm-nav-categoria .tsm-cat-title{background:linear-gradient(90deg,#0a1931,#16406e)!important;background-image:linear-gradient(90deg,#0a1931,#16406e)!important;color:#fff!important;border-bottom:2px solid #22d3ee!important;border-radius:10px!important;padding:9px 12px!important}',
  'body.tsm-nav-web.tsm-nav-categoria .tsm-cat-title .cattitle,body.tsm-nav-web.tsm-nav-categoria .tsm-cat-title a.cattitle{color:#fff!important}',
  'body.tsm-nav-web.tsm-nav-perfil #profile-advanced-details dt,body.tsm-nav-web.tsm-nav-perfil #profile-advanced-layout dt{min-width:175px!important;white-space:nowrap!important}',
  'body.tsm-nav-web.tsm-nav-perfil #profile-advanced-details dd,body.tsm-nav-web.tsm-nav-perfil #profile-advanced-layout dd{margin-left:185px!important}',
  '@media(max-width:760px){body.tsm-nav-web.tsm-nav-perfil #profile-advanced-details dt,body.tsm-nav-web.tsm-nav-perfil #profile-advanced-layout dt{min-width:0!important;white-space:normal!important}body.tsm-nav-web.tsm-nav-perfil #profile-advanced-details dd,body.tsm-nav-web.tsm-nav-perfil #profile-advanced-layout dd{margin-left:0!important}body.tsm-nav-web.tsm-nav-categoria table.forumline{display:block;width:100%;max-width:100%;overflow-x:auto!important;-webkit-overflow-scrolling:touch}body.tsm-nav-web.tsm-nav-categoria table.forumline>tbody{display:table;width:100%;min-width:520px;border-collapse:separate;border-spacing:0 5px}}',
  // Filas vacias (Relevito, 27/12/2026): catBottom/spaceRow sin
  // contenido util y cualquier fila de tabla sin texto, enlaces,
  // controles ni imagen significativa se ocultan solo en Vista
  // web (clase tsm-empty-row, ver marcarFilasVacias).
  'body.tsm-nav-web tr.tsm-empty-row{display:none!important;visibility:hidden!important}',
  // Feedback Relevito 28/12/2026: movil, filas vacias, contraste
  // y responsive. Solo Vista web; Vista foro original exacto.
  // Contraste: texto secundario/metadatos a #dbeafe (>=7:1 sobre
  // los fondos del skin), enlaces y foco visibles, placeholder
  // legible y seleccion con contraste. Nada de grises apagados.
  'body.tsm-nav-web .gensmall,body.tsm-nav-web .genmed,body.tsm-nav-web .topicdetails,body.tsm-nav-web .postdetails,body.tsm-nav-web .signature,body.tsm-nav-web .copyright,body.tsm-nav-web .helpline,body.tsm-nav-web .edited-message,body.tsm-nav-web .poster-profile .gensmall,body.tsm-nav-web .postprofile .gensmall{color:#dbeafe!important}',
  'body.tsm-nav-web .gensmall a,body.tsm-nav-web .genmed a,body.tsm-nav-web .topicdetails a,body.tsm-nav-web .postdetails a,body.tsm-nav-web .copyright a{color:#7dd3fc!important}',
  'body.tsm-nav-web a:focus-visible,body.tsm-nav-web button:focus-visible,body.tsm-nav-web input:focus-visible,body.tsm-nav-web select:focus-visible,body.tsm-nav-web textarea:focus-visible{outline:3px solid #22d3ee!important;outline-offset:2px!important}',
  'body.tsm-nav-web input[disabled],body.tsm-nav-web select[disabled],body.tsm-nav-web textarea[disabled],body.tsm-nav-web button[disabled]{color:#dbeafe!important;opacity:.75!important}',
  // Buscador de la toolbar de ForoActivo pequeno en Vista web
  // (Gary 27/12: era muy grande); en Vista foro, el original.
  'body.tsm-nav-web #fa_toolbar input[type="text"],body.tsm-nav-web #fa_toolbar input[type="search"],body.tsm-nav-web .fa_toolbar input[type="text"],body.tsm-nav-web .fa_toolbar input[type="search"]{width:130px!important;max-width:130px!important;height:22px!important;min-height:22px!important;padding:2px 8px!important;font-size:12px!important;border-radius:999px!important;box-sizing:border-box!important}',
  // Responsive intermedio: sin desborde entre 761 y 1024px.
  '@media(max-width:1024px){body.tsm-nav-web .bodyline{max-width:calc(100vw - 16px)!important;box-sizing:border-box!important}body.tsm-nav-web img,body.tsm-nav-web video,body.tsm-nav-web iframe{max-width:100%!important}body.tsm-nav-web .postbody,body.tsm-nav-web .signature{overflow-wrap:anywhere}body.tsm-nav-web table{max-width:100%}}',
  // Movil <=430px: tablas con scroll propio mas corto, barra y
  // menus tactiles, migas/paginacion que envuelven, autor y
  // botones sin solape y buscador de toolbar aun mas pequeno.
  '@media(max-width:430px){body.tsm-nav-web #fa_toolbar input[type="text"],body.tsm-nav-web #fa_toolbar input[type="search"],body.tsm-nav-web .fa_toolbar input[type="text"],body.tsm-nav-web .fa_toolbar input[type="search"]{width:96px!important;max-width:96px!important}body.tsm-nav-web.tsm-nav-subforo table.forumline>tbody,body.tsm-nav-web.tsm-nav-mp table.forumline>tbody,body.tsm-nav-web.tsm-nav-navegacion table.forumline>tbody,body.tsm-nav-web.tsm-nav-perfil table.forumline>tbody,body.tsm-nav-web.tsm-nav-categoria table.forumline>tbody{min-width:480px!important}body.tsm-nav-web .nav,body.tsm-nav-web .breadcrumb{border-radius:12px!important;padding:6px 9px!important}body.tsm-nav-web .pagination a,body.tsm-nav-web .pagination strong{min-height:40px!important;padding:6px 11px!important}body.tsm-nav-web .buttons,body.tsm-nav-web .post-buttons{width:100%!important}body.tsm-nav-web .poster-profile img,body.tsm-nav-web .postprofile img{max-width:56px!important}body.tsm-nav-web .quote,body.tsm-nav-web .code,body.tsm-nav-web dl.codebox{margin-left:0!important;margin-right:0!important}body.tsm-nav-web #tabs li a,body.tsm-nav-web .tabs li a{min-height:42px!important;display:inline-flex!important;align-items:center!important}}',
  '@media(max-width:360px){#tsm-web-topbar>a,#tsm-web-topbar>.tsm-dd{flex-basis:100%!important}body.tsm-nav-web .bodyline{margin:5px 2px!important;padding:5px!important}body.tsm-nav-web .postbody{font-size:13.5px!important}}',
  '@media(prefers-reduced-motion:reduce){body.tsm-nav-web *,body.tsm-nav-web *:before,body.tsm-nav-web *:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}',
  // Feedback Relevito 28/12/2026 noche + submenus.
  'body.tsm-nav-web{overflow-x:hidden}',
  'body.tsm-nav-web .bodyline,body.tsm-nav-web #wrap{max-width:calc(100vw - 12px);box-sizing:border-box}',
  'body.tsm-nav-web td.row1,body.tsm-nav-web td.row2,body.tsm-nav-web td.row3{background-color:#102a4c!important;color:#eef4ff!important}',
  'body.tsm-nav-web .copyright,body.tsm-nav-web #page-footer{color:#dbeafe!important}',
  '#tsm-web-topbar .tsm-menu{overflow:visible}',
  '#tsm-web-topbar .tsm-sub{position:relative;display:block}',
  '#tsm-web-topbar .tsm-subbtn{display:flex;justify-content:space-between;align-items:center;width:100%;min-height:38px;padding:8px 10px;background:transparent;border:0;border-radius:8px;color:#eef4ff;font:inherit;font-weight:700;text-align:left;cursor:pointer;box-sizing:border-box}',
  '#tsm-web-topbar .tsm-sub:hover .tsm-subbtn,#tsm-web-topbar .tsm-sub.tsm-sub-open .tsm-subbtn,#tsm-web-topbar .tsm-sub:focus-within .tsm-subbtn{background:#16406e;color:#fff}',
  '#tsm-web-topbar .tsm-submenu{display:none;position:absolute;left:100%;top:-9px;min-width:220px;padding:8px;background:#0a1931;border:1px solid #22d3ee;border-radius:0 12px 12px 12px;box-shadow:0 18px 40px rgba(0,0,0,.65);z-index:60}',
  '#tsm-web-topbar .tsm-sub:hover .tsm-submenu,#tsm-web-topbar .tsm-sub:focus-within .tsm-submenu,#tsm-web-topbar .tsm-sub.tsm-sub-open .tsm-submenu{display:block}',
  '@media(max-width:760px){#tsm-web-topbar .tsm-menu{overflow-y:auto;max-width:calc(100vw - 16px)}#tsm-web-topbar .tsm-submenu{position:static;min-width:0;margin:2px 0 6px 14px;border-radius:10px;box-shadow:none}#tsm-web-topbar .tsm-subbtn{min-height:44px}body.tsm-nav-web table.forumline{display:block;overflow-x:auto;-webkit-overflow-scrolling:touch}body.tsm-nav-web img{max-width:100%;height:auto}}',
  "/* Propuestas Relevito 28/12/2026 noche (2,5,6,7,8) */",
  "body.tsm-nav-web{background-image:radial-gradient(ellipse at center,rgba(4,24,14,0) 48%,rgba(3,20,10,.58) 100%),url(https://i.servimg.com/u/f62/12/62/76/10/cesped10.jpg)!important;background-repeat:no-repeat,repeat!important;background-size:100% 100%,auto!important;background-attachment:fixed,scroll!important}",
  "#tsm-web-topbar .tsm-brand{display:inline-flex!important;align-items:center;background:transparent!important;border:0!important;padding:4px 6px!important;font-size:15px!important;font-weight:900!important;color:#fff!important}",
  "#tsm-web-topbar .tsm-brand b{color:#22d3ee}",
  "#tsm-web-topbar .tsm-brand small{display:block;font-size:8px;letter-spacing:1.6px;color:#a9c2e2;text-transform:uppercase}",
  "#tsm-web-topbar .tsm-bar-icon{width:17px;height:17px;flex:0 0 17px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;vertical-align:-3px;margin-right:5px}",
  "#tsm-web-topbar .tsm-live{display:inline-flex;align-items:center}",
  "#tsm-web-topbar .tsm-menu.tsm-menu-horizontal{width:min(92vw,620px);max-width:min(92vw,620px)}",
  "#tsm-web-topbar .tsm-dd:hover .tsm-menu.tsm-menu-horizontal,#tsm-web-topbar .tsm-dd.tsm-open .tsm-menu.tsm-menu-horizontal{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}",
  "#tsm-web-topbar .tsm-menu.tsm-menu-horizontal a{display:flex;align-items:center;justify-content:center;text-align:center;white-space:normal;min-height:34px}",
  "@media(max-width:760px){#tsm-web-topbar .tsm-dd:hover .tsm-menu.tsm-menu-horizontal,#tsm-web-topbar .tsm-dd.tsm-open .tsm-menu.tsm-menu-horizontal{grid-template-columns:repeat(2,minmax(0,1fr));max-height:72vh;overflow-y:auto}}",
  "#tsm-web-topbar .tsm-nav-recent{background:#22d3ee!important;color:#04202b!important;border-color:#67e8f9!important}",
  "body.tsm-nav-web .bodyline{box-shadow:none!important}",
  "body.tsm-nav-web table.forumline{background:transparent!important;border:0!important;box-shadow:none!important}",
  "body.tsm-nav-web table.forumline table,body.tsm-nav-web table.forumline table td{background:transparent!important;background-image:none!important;border:0!important;box-shadow:none!important}",
  "body.tsm-nav-web.tsm-nav-tema table.forumline>tbody>tr>td{background:#0d213f!important}",
  "body.tsm-nav-web .quote,body.tsm-nav-web .code,body.tsm-nav-web .spoiler,body.tsm-nav-web dl.codebox{border:0!important;border-left:3px solid #22d3ee!important;border-radius:0 8px 8px 0!important;box-shadow:none!important}",
  "body.tsm-nav-web .tsm-permisos,body.tsm-nav-web .tsm-leyenda-simple{display:block!important;background:transparent!important;background-image:none!important;border:0!important;box-shadow:none!important;color:#a9c2e2!important;font-size:11px!important;line-height:1.5!important;padding:6px 2px!important;margin:8px 0!important}",
  "body.tsm-nav-web .tsm-permisos td,body.tsm-nav-web .tsm-leyenda-simple td{background:transparent!important;background-image:none!important;border:0!important;box-shadow:none!important;color:#a9c2e2!important;padding:2px 4px!important}",
  "body.tsm-nav-web .tsm-permisos img,body.tsm-nav-web .tsm-leyenda-simple img{max-height:16px!important;width:auto!important;vertical-align:middle}",
  "#tsm-web-topbar #tsm-nav-toggle{position:static!important;right:auto!important;bottom:auto!important;margin-left:auto!important;box-shadow:none!important;background:#16406e!important;color:#fff!important;border:1px solid #22d3ee!important;border-radius:999px!important;padding:7px 14px!important;font-weight:800!important;cursor:pointer!important}",
  "body:not(.tsm-nav-web) #tsm-web-topbar{display:flex!important;justify-content:flex-end;background:transparent!important;border:0!important;box-shadow:none!important;padding:4px 0!important;margin:0!important}",
  "body:not(.tsm-nav-web) #tsm-web-topbar>:not(#tsm-nav-toggle){display:none!important}",
  "body.tsm-nav-web a.tsm-accion-principal{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:7px;background:#22d3ee!important;background-image:none!important;color:#04202b!important;border:1px solid #67e8f9!important;border-radius:999px!important;padding:10px 18px!important;min-height:42px!important;font-size:14px!important;font-weight:900!important;text-decoration:none!important;box-shadow:none!important}",
  "body.tsm-nav-web a.tsm-accion-principal:hover{background:#67e8f9!important;color:#04202b!important;text-decoration:none!important}",
  "body.tsm-nav-web a.tsm-accion-principal img{display:none!important}",
  "body.tsm-nav-web tr.tsm-row-new:has(>td a.topictitle)>td:first-child{box-shadow:inset 4px 0 0 #22d3ee!important}",
  "@media(max-width:760px){#tsm-web-topbar #tsm-nav-toggle{margin-left:0!important;min-height:44px!important}body.tsm-nav-web a.tsm-accion-principal{min-height:46px!important;padding:11px 18px!important}}",
  "#tsm-web-topbar>.tsm-nav-recent,#tsm-web-topbar>.tsm-login,#tsm-web-topbar>.tsm-register{display:none!important}",
  "body:not(.tsm-nav-web) #tsm-web-topbar{display:none!important}",
  "body:not(.tsm-nav-web)>#tsm-nav-toggle{position:fixed!important;right:max(14px,env(safe-area-inset-right))!important;bottom:max(14px,env(safe-area-inset-bottom))!important;z-index:99999!important;display:inline-block!important;visibility:visible!important;opacity:1!important;min-height:44px!important;background:#16406e!important;color:#fff!important;border:1px solid #22d3ee!important;border-radius:999px!important;padding:10px 16px!important;font:bold 12px Verdana,Arial,sans-serif!important;cursor:pointer!important;box-shadow:0 6px 18px rgba(0,0,0,.45)!important}",
  "html.tsm-nav-web,body.tsm-nav-web{min-height:100%!important;background:#071224!important;background-image:none!important}",
  "body.tsm-nav-web{min-height:100vh!important}",
  "body.tsm-nav-web #wrap,body.tsm-nav-web .bodylinewidth,body.tsm-nav-web .container_IE,body.tsm-nav-web .bodyline{background:#071224!important;background-image:none!important;box-shadow:none!important}",
  '\n/* Pulidos Gary capturas 29/12/2026: Buscar neutro con lupa,\n   submenus y Presupuesto planos como TSM, sin recuadros redondos.\n   Fondo de cesped intacto. */\n.tsm-portada.vista-web .tsm-sidebar a.tsm-side-recent,.tsm-portada.vista-web .tsm-sidebar a.tsm-side-activity{background:#16406e!important;color:#fff!important;border:1px solid #1e4a7a!important;box-shadow:none!important}\n.tsm-portada.vista-web .tsm-sidebar a.tsm-side-recent:hover,.tsm-portada.vista-web .tsm-sidebar a.tsm-side-activity:hover{background:#1d5a96!important;color:#fff!important}\n.tsm-portada.vista-web .tsm-side-recent .tsm-search-icon{width:16px;height:16px;flex:0 0 16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;margin-right:7px;vertical-align:-3px}\n.tsm-portada.vista-web .tsm-submenu,#tsm-web-topbar .tsm-submenu{padding:4px!important;background:#0a1931!important;border:1px solid #1e4a7a!important;border-radius:0!important;box-shadow:none!important}\n.tsm-portada.vista-web .tsm-subbtn,#tsm-web-topbar .tsm-subbtn{border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important}\n.tsm-portada.vista-web .tsm-submenu a,#tsm-web-topbar .tsm-submenu a,.tsm-portada.vista-web .tsm-menu.tsm-menu-horizontal a,#tsm-web-topbar .tsm-menu.tsm-menu-horizontal a{border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important}\n.tsm-portada.vista-web .tsm-submenu a:hover,#tsm-web-topbar .tsm-submenu a:hover,.tsm-portada.vista-web .tsm-menu.tsm-menu-horizontal a:hover,#tsm-web-topbar .tsm-menu.tsm-menu-horizontal a:hover{background:#16406e!important}\n@media(max-width:760px){.tsm-portada.vista-web .tsm-submenu,#tsm-web-topbar .tsm-submenu{border-radius:0!important;box-shadow:none!important}}\n\n/* Pulidos Gary capturas 29/12/2026: fuera recuadros vacios,\n   titulo sin doble caja y contornos parciales internos. */\nbody.tsm-nav-web tr.tsm-empty-row,body.tsm-nav-web td.spaceRow{display:none!important}\nbody.tsm-nav-web table.forumline,body.tsm-nav-web table.forumline>tbody>tr>td,body.tsm-nav-web table.forumline table,body.tsm-nav-web table.forumline table td,body.tsm-nav-web .module,body.tsm-nav-web .panel{border-radius:0!important;box-shadow:none!important;outline:0!important}\nbody.tsm-nav-web table.forumline table,body.tsm-nav-web table.forumline table td{border:0!important;background:transparent!important;background-image:none!important}\nbody.tsm-nav-web td.catHead,body.tsm-nav-web td.cat,body.tsm-nav-web td.catLeft,body.tsm-nav-web td.catRight,body.tsm-nav-web td.catBottom{border:0!important;border-radius:0!important;box-shadow:none!important;background:transparent!important;background-image:none!important}\nbody.tsm-nav-web .cattitle,body.tsm-nav-web .maintitle,body.tsm-nav-web .page-title{border:0!important;border-radius:0!important;box-shadow:none!important;background:transparent!important;background-image:none!important;padding:0!important}\nbody.tsm-nav-web .tsm-permisos,body.tsm-nav-web .tsm-permisos *,body.tsm-nav-web .tsm-leyenda-simple,body.tsm-nav-web .tsm-leyenda-simple *{border:0!important;border-radius:0!important;box-shadow:none!important;outline:0!important;background:transparent!important;background-image:none!important}\nbody.tsm-nav-web.tsm-nav-actividad .bodyline,body.tsm-nav-web.tsm-nav-actividad .module,body.tsm-nav-web.tsm-nav-actividad .panel,body.tsm-nav-web.tsm-nav-actividad #page-body{background:#0d213f!important;color:#e8f2ff!important}\nbody.tsm-nav-web.tsm-nav-actividad a{color:#7dd3fc!important}\n',
  ].join('\n');
  // Inyeccion inmediata (no esperar a DOMContentLoaded): si el JS va
  // pegado en el panel y corre en el <head>, el CSS ya esta cuando
  // se pinta el cuerpo. El CSS critico del panel cubre el hueco si
  // el script llega por un cargador externo diferido.
  if(!document.getElementById('tsm-nav-css')){
    var st0=document.createElement('style');st0.id='tsm-nav-css';st0.textContent=CSS;
    (document.head||document.documentElement).appendChild(st0);
  }
  function vista(){try{return localStorage.getItem('tsm-vista')||'web';}catch(e){return 'web';}}
  function esNuevo(img){
    if(!img)return false;
    var t=((img.alt||'')+' '+(img.title||'')).toLowerCase();
    if(/no hay|sin mensajes|ningun|no new/.test(t))return false;
    if(/nuev|new post/.test(t))return true;
    return /folder[_-]?new|new[_-]?post/.test((img.getAttribute('src')||'').toLowerCase());
  }
  function marcarFilasVacias(){
    // Filas realmente vacias en cualquier tabla del marco (no solo
    // forumline): sin texto util, sin enlace con texto/titulo, sin
    // controles y sin imagen significativa. Una fila contenedor
    // con tabla/formulario anidados nunca se oculta, asi encuestas,
    // avisos y moderacion (con texto o controles) sobreviven.
    document.querySelectorAll('.bodyline table tr').forEach(function(row){
      if(row.querySelector('table,form')){row.classList.remove('tsm-empty-row');return;}
      var texto=row.textContent.replace(/\u00a0/g,' ').replace(/[|\u00b7\u2022:;,\.\-\u2013\u2014\/\\()\[\]{}<>]+/g,' ').trim();
      var util=false;
      row.querySelectorAll('input,select,textarea,button').forEach(function(el){
        if((el.getAttribute('type')||'').toLowerCase()!=='hidden')util=true;
      });
      row.querySelectorAll('a[href]').forEach(function(a){
        var at=a.textContent.replace(/\u00a0/g,' ').trim();
        var href=(a.getAttribute('href')||'').trim();if((at||(a.title||'').trim()||(a.getAttribute('aria-label')||'').trim())&&!/^(#|javascript:)/i.test(href))util=true;
      });
      row.querySelectorAll('img').forEach(function(img){
        var src=(img.getAttribute('src')||'').toLowerCase();
        if((img.alt||'').trim()||(img.title||'').trim())util=true;
        else if(false)util=true; // imagen decorativa sin alt/title no salva fila vacia
      });
      row.classList.toggle('tsm-empty-row',!texto&&!util);
    });
  }
  function marcarNuevos(){
    // Solo filas de tema: enlace de tema en una celda directa de la
    // fila e icono de novedades tambien en celda directa. Asi las
    // filas contenedor (bodyline/forumline/leyenda), que envuelven
    // la tabla de temas en tablas anidadas, nunca se marcan y el
    // contenedor no se tine de verde.
    document.querySelectorAll('tr').forEach(function(tr){
      tr.classList.remove('tsm-row-new');
      if(!tr.querySelector(':scope>td a.topictitle'))return;
      var imgs=tr.querySelectorAll(':scope>td img');
      for(var i=0;i<imgs.length;i++){if(esNuevo(imgs[i])){tr.classList.add('tsm-row-new');break;}}
    });
  }

  function aclararTextoInline(){
    var nombres={black:[0,0,0],navy:[0,0,128],darkblue:[0,0,139],blue:[0,0,255],darkred:[139,0,0],maroon:[128,0,0],darkgreen:[0,100,0],green:[0,128,0],purple:[128,0,128],darkviolet:[148,0,211],brown:[165,42,42],gray:[128,128,128],grey:[128,128,128],dimgray:[105,105,105],dimgrey:[105,105,105],slategray:[112,128,144],darkgray:[169,169,169],darkgrey:[169,169,169]};
    document.querySelectorAll('[style*="color"],font[color]').forEach(function(el){
      var c=((el.style&&el.style.color)||el.getAttribute('color')||'').toLowerCase().replace(/\s+/g,'');
      var rgb=null,m;
      if(nombres[c])rgb=nombres[c];
      else if((m=c.match(/^#([0-9a-f]{3})$/)))rgb=[parseInt(m[1][0]+m[1][0],16),parseInt(m[1][1]+m[1][1],16),parseInt(m[1][2]+m[1][2],16)];
      else if((m=c.match(/^#([0-9a-f]{6})$/)))rgb=[parseInt(m[1].slice(0,2),16),parseInt(m[1].slice(2,4),16),parseInt(m[1].slice(4,6),16)];
      else if((m=c.match(/^rgba?\((\d+),(\d+),(\d+)/)))rgb=[+m[1],+m[2],+m[3]];
      if(!rgb)return;
      var lum=(0.2126*rgb[0]+0.7152*rgb[1]+0.0722*rgb[2])/255;
      if(lum<0.38)el.classList.add('tsm-dark-inline');
    });
  }
  function marcarCabeceraNativa(){
    document.querySelectorAll('#i_logo,.maintitle,a.mainmenu,img[alt*="Foroactivo"],img[src*="foroactivo"]').forEach(function(el){
      if(el.closest&&el.closest('#tsm-web-topbar,.tsm-portada,.tsm-nav'))return;
      // Pestanas internas del perfil: viven en #page-body y no
      // son la cabecera nativa; nunca se marcan ni se ocultan.
      if(el.closest&&el.closest('#page-body'))return;
      el.classList.add('tsm-native-header');
      // Fila que contiene el enlace/logo: fuera entera, para que
      // no quede la barra nativa vacia junto a la propia. La
      // fila de pestanas esta en #page-body y ya se ha saltado.
      var fila=el.closest?el.closest('tr'):null;
      if(fila&&!(fila.querySelector&&fila.querySelector('.forumline,#tsm-web-topbar,#tabs,.tabs')))fila.classList.add('tsm-native-header');
      var nodo=el.parentElement;
      while(nodo&&nodo!==document.body){
        var tag=(nodo.tagName||'').toLowerCase();
        if((tag==='table'||tag==='div')&&!(nodo.querySelector&&nodo.querySelector('.forumline,#tsm-web-topbar,#page-body,#tabs,.tabs'))){
          nodo.classList.add('tsm-native-header');
          if(tag==='table')break;
        }
        nodo=nodo.parentElement;
      }
    });
  }
  function crearBarraWeb(){
    // Categoria (/c...) e indice usan la plantilla de portada, que
    // ya trae su barra .tsm-nav: no inyectar una segunda encima.
    if(document.querySelector('.tsm-portada,.tsm-nav,.tsm-topbar,#tsm-portada'))return;
    var existentes=document.querySelectorAll('#tsm-web-topbar');
    for(var i=1;i<existentes.length;i++)existentes[i].remove();
    if(existentes.length)return;
    var logueado=!!document.querySelector('a[href*="/privmsg"],a[href*="logout"]');
    var nav=document.createElement('nav');nav.id='tsm-web-topbar';nav.setAttribute('aria-label','Navegacion TSM');
    nav.innerHTML=
    '<a class="tsm-brand" href="/" aria-label="TuSoccerManager, inicio"><span><b>T</b>u<b>S</b>occer<b>M</b>anager<small>Desde 2010</small></span></a>'+
    '<a class="tsm-live" href="https://www.youtube.com/@KevinAnthony_TSM" target="_blank" rel="noopener"><svg class="tsm-bar-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="7" width="18" height="13" rx="2"></rect><path d="M8 3l4 4 4-4"></path></svg>TSM TV</a>'+
    '<span class="tsm-dd"><button type="button">P&#225;ginas &#9662;</button><span class="tsm-menu"><a href="https://alantsm.github.io/directory/" target="_blank" rel="noopener">Directorio de herramientas</a><a href="https://www.tusoccermanager.com/h56-minigames-html" target="_blank" rel="noopener">Minijuegos</a></span></span>'+
    '<a href="https://alantsm.github.io/playersearch/" target="_blank" rel="noopener">Buscar jugadores</a>'+
    '<span class="tsm-dd"><button type="button">Clasificaciones y datos &#9662;</button><span class="tsm-menu"><a href="https://www.tusoccermanager.com/h100-primeradivision-html" target="_blank" rel="noopener">Primera Divisi&#243;n</a><a href="https://www.tusoccermanager.com/h102-segundadivision-html" target="_blank" rel="noopener">Segunda Divisi&#243;n</a><a href="https://www.tusoccermanager.com/h182-superligaamericanacast38-html" target="_blank" rel="noopener">Superliga americana</a><span class="tsm-sub"><button type="button" class="tsm-subbtn" aria-haspopup="true" aria-expanded="false">Europa <span aria-hidden="true">&#8250;</span></button><span class="tsm-submenu"><a href="https://www.tusoccermanager.com/h180-championsleaguet38-html" target="_blank" rel="noopener">Champions League</a><a href="https://www.tusoccermanager.com/h181-europaleaguet38-html" target="_blank" rel="noopener">Europa League</a><a href="https://www.tusoccermanager.com/h214-conference-league-t38" target="_blank" rel="noopener">Conference League</a></span></span><span class="tsm-sub"><button type="button" class="tsm-subbtn" aria-haspopup="true" aria-expanded="false">Am&#233;rica <span aria-hidden="true">&#8250;</span></button><span class="tsm-submenu"><a href="https://www.tusoccermanager.com/h183-libertadorest38-html" target="_blank" rel="noopener">Copa Libertadores</a><a href="https://www.tusoccermanager.com/h216-copa-americana-t38" target="_blank" rel="noopener">Copa Americana</a></span></span><span class="tsm-sub"><button type="button" class="tsm-subbtn" aria-haspopup="true" aria-expanded="false">Copas <span aria-hidden="true">&#8250;</span></button><span class="tsm-submenu"><a href="https://www.tusoccermanager.com/h188-copatsmt38-html" target="_blank" rel="noopener">Copa TSM</a><a href="https://www.tusoccermanager.com/h215-copa-total-t38" target="_blank" rel="noopener">Copa Total</a></span></span><span class="tsm-sep"></span><span class="tsm-head">Datos e hist&#243;rico</span><a href="https://alantsm.github.io/datacentre/" target="_blank" rel="noopener">Central de datos</a><a href="https://alantsm.github.io/tsmhistoricalarchive/" target="_blank" rel="noopener">Archivo Hist&#243;rico</a></span></span>'+
    '<span class="tsm-dd"><button type="button">Tu Presupuesto &#9662;</button><span class="tsm-menu tsm-menu-horizontal"><a href="https://www.tusoccermanager.com/f105-experience#middle" target="_blank" rel="noopener">Ajax</a><a href="https://www.tusoccermanager.com/f391-experience#middle" target="_blank" rel="noopener">Arsenal</a><a href="https://www.tusoccermanager.com/f102-experience#middle" target="_blank" rel="noopener">Aston Villa</a><a href="https://www.tusoccermanager.com/f89-experience#middle" target="_blank" rel="noopener">Atalanta</a><a href="https://www.tusoccermanager.com/f265-experience#middle" target="_blank" rel="noopener">Atl&#233;tico</a><a href="https://www.tusoccermanager.com/f350-experience#middle" target="_blank" rel="noopener">Bayern</a><a href="https://www.tusoccermanager.com/f407-experience#middle" target="_blank" rel="noopener">Leverkusen</a><a href="https://www.tusoccermanager.com/f359-experience#middle" target="_blank" rel="noopener">Barcelona</a><a href="https://www.tusoccermanager.com/f408-experience#middle" target="_blank" rel="noopener">Dortmund</a><a href="https://www.tusoccermanager.com/f357-experience#middle" target="_blank" rel="noopener">Chelsea</a><a href="https://www.tusoccermanager.com/f409-experience#middle" target="_blank" rel="noopener">Inter</a><a href="https://www.tusoccermanager.com/f363-experience#middle" target="_blank" rel="noopener">Juventus</a><a href="https://www.tusoccermanager.com/f411-experience#middle" target="_blank" rel="noopener">Liverpool</a><a href="https://www.tusoccermanager.com/f384-experience#middle" target="_blank" rel="noopener">Man City</a><a href="https://www.tusoccermanager.com/f385-experience#middle" target="_blank" rel="noopener">Man United</a><a href="https://www.tusoccermanager.com/f412-experience#middle" target="_blank" rel="noopener">Milan</a><a href="https://www.tusoccermanager.com/f416-experience#middle" target="_blank" rel="noopener">Newcastle</a><a href="https://www.tusoccermanager.com/f387-experience#middle" target="_blank" rel="noopener">N&#225;poles</a><a href="https://www.tusoccermanager.com/f388-experience#middle" target="_blank" rel="noopener">PSG</a><a href="https://www.tusoccermanager.com/f24-experience#middle" target="_blank" rel="noopener">RB Leipzig</a><a href="https://www.tusoccermanager.com/f389-experience#middle" target="_blank" rel="noopener">Real Madrid</a><a href="https://www.tusoccermanager.com/f417-experience#middle" target="_blank" rel="noopener">Sevilla</a><a href="https://www.tusoccermanager.com/f390-experience#middle" target="_blank" rel="noopener">Tottenham</a><a href="https://www.tusoccermanager.com/f418-experience#middle" target="_blank" rel="noopener">Villarreal</a><a href="https://www.tusoccermanager.com/f169-experience#middle" target="_blank" rel="noopener">Boca</a><a href="https://www.tusoccermanager.com/f171-experience#middle" target="_blank" rel="noopener">Club Am&#233;rica</a><a href="https://www.tusoccermanager.com/f198-experience#middle" target="_blank" rel="noopener">Corinthians</a><a href="https://www.tusoccermanager.com/f231-experience#middle" target="_blank" rel="noopener">Flamengo</a><a href="https://www.tusoccermanager.com/f235-experience#middle" target="_blank" rel="noopener">Inter Miami</a><a href="https://www.tusoccermanager.com/f238-experience#middle" target="_blank" rel="noopener">LA Galaxy</a><a href="https://www.tusoccermanager.com/f243-experience#middle" target="_blank" rel="noopener">Nacional</a><a href="https://www.tusoccermanager.com/f245-experience#middle" target="_blank" rel="noopener">Palmeiras</a><a href="https://www.tusoccermanager.com/f247-experience#middle" target="_blank" rel="noopener">Pe&#241;arol</a><a href="https://www.tusoccermanager.com/f249-experience#middle" target="_blank" rel="noopener">Racing Club</a><a href="https://www.tusoccermanager.com/f252-experience#middle" target="_blank" rel="noopener">River Plate</a><a href="https://www.tusoccermanager.com/f254-experience#middle" target="_blank" rel="noopener">Universidad Cat&#243;lica</a></span></span>'+
    '<a href="https://www.tusoccermanager.com/h153-tsmtutorial-html" target="_blank" rel="noopener"><svg class="tsm-bar-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 4h13a1 1 0 0 1 1 1v15H6a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1z"></path><path d="M4 18a2 2 0 0 1 2-2h13"></path></svg>Tutorial</a>'+
    (logueado?
      '<a href="/privmsg?folder=inbox" title="Mensajes privados" target="_blank" rel="noopener">&#9993; MP</a><span class="tsm-dd"><button type="button">Mi cuenta &#9662;</button><span class="tsm-menu tsm-right"><a href="/profile?mode=editprofile" target="_blank" rel="noopener">Mi perfil</a><a href="/privmsg?folder=inbox" target="_blank" rel="noopener">Mensajes privados</a><a href="/search" target="_blank" rel="noopener">Mensajes recientes</a></span></span>'
      :'');
    var destino=document.querySelector('.bodyline')||document.body;
    if(destino===document.body)document.body.insertBefore(nav,document.body.firstChild);
    else destino.insertBefore(nav,destino.firstChild);
    nav.querySelectorAll('.tsm-dd > button').forEach(function(btn){
      btn.addEventListener('click',function(ev){
        ev.stopPropagation();
        var d=btn.parentElement,open=d.classList.contains('tsm-open');
        nav.querySelectorAll('.tsm-dd.tsm-open').forEach(function(x){x.classList.remove('tsm-open');});
        if(!open)d.classList.add('tsm-open');
      });
    });
    if(!document._tsmNavDdClose){document._tsmNavDdClose=true;
      document.addEventListener('click',function(){
        document.querySelectorAll('#tsm-web-topbar .tsm-dd.tsm-open').forEach(function(x){x.classList.remove('tsm-open');});
      });}
  }
  function aplicar(){
    if(!document.querySelector('.bodyline')&&tipo!=='actividad')return;
    if(!document.querySelector('meta[name="viewport"]')){var vm=document.createElement('meta');vm.name='viewport';vm.content='width=device-width, initial-scale=1';(document.head||document.documentElement).appendChild(vm);}
    if(!document.getElementById('tsm-nav-css')){
      var st=document.createElement('style');st.id='tsm-nav-css';st.textContent=CSS;
      (document.head||document.documentElement).appendChild(st);
    }
    var web=vista()!=='foro';
    document.body.classList.toggle('tsm-nav-web',web);
    document.documentElement.classList.toggle('tsm-nav-web',web);
    document.documentElement.classList.toggle('tsm-nav-foro',!web);
    document.body.classList.add('tsm-nav-'+tipo);
    if(tipo==='categoria')document.body.classList.add('tsm-nav-subforo');
    var b=document.getElementById('tsm-nav-toggle');
    if(!b){
      b=document.createElement('button');b.id='tsm-nav-toggle';b.type='button';
      b.addEventListener('click',function(){
        var w=!document.body.classList.contains('tsm-nav-web');
        document.body.classList.toggle('tsm-nav-web',w);
        document.documentElement.classList.toggle('tsm-nav-web',w);
        document.documentElement.classList.toggle('tsm-nav-foro',!w);
        var barraClick=document.getElementById('tsm-web-topbar');
        if(w&&barraClick)barraClick.appendChild(b);else document.body.appendChild(b);
        b.textContent=w?'Vista foro':'Vista web';
        try{localStorage.setItem('tsm-vista',w?'web':'foro');}catch(e){}
      });
      document.body.appendChild(b);
    }
    b.textContent=web?'Vista foro':'Vista web';
    aclararTextoInline();
    marcarCabeceraNativa();

    // Propuestas Relevito 28/12/2026 noche (5,6,8): selector en
    // barra, permisos/leyenda simplificados y accion principal.
    crearBarraWeb();
    var barra=document.getElementById('tsm-web-topbar');
    if(barra)barra.querySelectorAll(':scope > .tsm-nav-recent,:scope > .tsm-login,:scope > .tsm-register').forEach(function(el){el.remove();});
    if(web&&barra){if(b.parentElement!==barra)barra.appendChild(b);}
    else if(b.parentElement!==document.body)document.body.appendChild(b);
    b.hidden=false;b.removeAttribute('aria-hidden');
    document.querySelectorAll('a[href*="mode=newtopic"],a[href*="mode=reply"]').forEach(function(a){
      a.classList.add('tsm-accion-principal');
      if(!a.querySelector('.tsm-accion-icono')){
        var icono=document.createElement('span');icono.className='tsm-accion-icono';icono.setAttribute('aria-hidden','true');
        icono.textContent=/mode=newtopic/.test(a.href)?'+':'\u21a9';
        a.insertBefore(icono,a.firstChild);
      }
      var texto=a.textContent.replace(/\s+/g,' ').trim();
      if(!/nuevo tema|responder/i.test(texto)){
        var etiqueta=document.createElement('span');
        etiqueta.textContent=/mode=newtopic/.test(a.href)?'Nuevo tema':'Responder';
        a.appendChild(etiqueta);
      }
    });
    document.querySelectorAll('table,div,p').forEach(function(el){
      if(el.closest&&el.closest('#tsm-web-topbar'))return; if(el.tagName!=='TABLE'&&el.querySelector&&el.querySelector('table'))return;
      var t=(el.textContent||'').replace(/\s+/g,' ').trim();
      if(/^Permisos de este foro\b/i.test(t)&&t.length<900)el.classList.add('tsm-permisos');
      if(/Nuevos mensajes.*No hay nuevos mensajes.*Tema cerrado/i.test(t)&&t.length<500)el.classList.add('tsm-leyenda-simple');
    });

    marcarFilasVacias();
    if(!document._tsmSubMenu){document._tsmSubMenu=true;document.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('.tsm-subbtn'):null;if(!b)return;e.stopPropagation();var sub=b.parentNode,open=sub.classList.contains('tsm-sub-open');document.querySelectorAll('.tsm-sub.tsm-sub-open').forEach(function(x){x.classList.remove('tsm-sub-open');var bb=x.querySelector('.tsm-subbtn');if(bb)bb.setAttribute('aria-expanded','false');});if(!open){sub.classList.add('tsm-sub-open');b.setAttribute('aria-expanded','true');}});}
    marcarNuevos();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',aplicar);else aplicar();
})();

/* Feedback Relevito 30/12/2026 */
(function(){if(window.__tsmFeedback3012)return;window.__tsmFeedback3012=1;
var s=document.createElement('style');s.id='tsm-feedback-relevito-20261230';s.textContent=`
/* Feedback Relevito 30/12/2026 */
.tsm-portada.vista-web .tsm-dd:hover .tsm-menu.tsm-menu-horizontal,.tsm-portada.vista-web .tsm-dd.tsm-open .tsm-menu.tsm-menu-horizontal,#tsm-web-topbar .tsm-dd:hover .tsm-menu.tsm-menu-horizontal,#tsm-web-topbar .tsm-dd.tsm-open .tsm-menu.tsm-menu-horizontal{display:grid!important;grid-template-columns:repeat(8,minmax(0,1fr))!important;gap:4px!important;width:min(92vw,880px)!important;max-width:92vw!important}
body.tsm-nav-web.tsm-nav-viewonline table.forumline td,body.tsm-nav-web.tsm-nav-viewonline td.row1,body.tsm-nav-web.tsm-nav-viewonline td.row2,body.tsm-nav-web.tsm-nav-viewonline td.row3{background:#0d213f!important;background-image:none!important;color:#e8f2ff!important}
body.tsm-nav-web a[href*="/u1"],body.tsm-nav-web .admin,body.tsm-nav-web #page-footer,body.tsm-nav-web #page-footer *,body.tsm-nav-web .copyright,body.tsm-nav-web .copyright *,body.tsm-nav-web a[href^="/register"],body.tsm-nav-web .register{color:#cfe6ff!important}
body.tsm-nav-web .tsm-duplicate-title{display:none!important}
@media(max-width:1100px){.tsm-portada.vista-web .tsm-sidebar{display:none!important}.tsm-portada.vista-web .tsm-layout{grid-template-columns:minmax(0,1fr)!important}#tsm-web-topbar{flex-wrap:wrap!important;overflow:visible!important}#tsm-web-topbar>a,#tsm-web-topbar>.tsm-dd{flex:0 1 auto!important;min-width:0!important}#tsm-web-topbar a,#tsm-web-topbar button{white-space:nowrap!important}}
@media(max-width:760px){
 html.tsm-nav-web,body.tsm-nav-web{overflow-x:clip!important;max-width:100vw!important}
 body.tsm-nav-web .bodyline,body.tsm-nav-web #wrap,body.tsm-nav-web .bodylinewidth{max-width:100%!important;box-sizing:border-box!important}
 body.tsm-nav-web.tsm-nav-categoria table.forumline,body.tsm-nav-web.tsm-nav-subforo table.forumline,body.tsm-nav-web.tsm-nav-tema table.forumline,body.tsm-nav-web.tsm-nav-viewonline table.forumline,body.tsm-nav-web.tsm-nav-memberlist table.forumline{display:block!important;width:100%!important;max-width:100%!important;overflow-x:auto!important;-webkit-overflow-scrolling:touch!important}
 body.tsm-nav-web.tsm-nav-categoria table.forumline>tbody,body.tsm-nav-web.tsm-nav-subforo table.forumline>tbody,body.tsm-nav-web.tsm-nav-viewonline table.forumline>tbody,body.tsm-nav-web.tsm-nav-memberlist table.forumline>tbody{display:table!important;width:100%!important;min-width:520px!important}
 .tsm-portada.vista-web .tsm-dd:hover .tsm-menu.tsm-menu-horizontal,.tsm-portada.vista-web .tsm-dd.tsm-open .tsm-menu.tsm-menu-horizontal,#tsm-web-topbar .tsm-dd:hover .tsm-menu.tsm-menu-horizontal,#tsm-web-topbar .tsm-dd.tsm-open .tsm-menu.tsm-menu-horizontal{grid-template-columns:repeat(2,minmax(0,1fr))!important;width:auto!important;max-width:calc(100vw - 12px)!important}
}
`;(document.head||document.documentElement).appendChild(s);
function fix(){document.querySelectorAll('.tsm-menu.tsm-menu-horizontal').forEach(function(m){var a=[].slice.call(m.querySelectorAll(':scope > a'));a.sort(function(x,y){return x.textContent.trim().localeCompare(y.textContent.trim(),'es',{sensitivity:'base'})});a.forEach(function(x){m.appendChild(x)})});
document.querySelectorAll('.postbody,.post').forEach(function(p){var h=p.querySelector('h1,h2,h3,.post-title,.topic-title');if(h&&document.title&&h.textContent.trim()&&document.title.indexOf(h.textContent.trim())>-1)h.classList.add('tsm-duplicate-title')});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();setTimeout(fix,500);})();

;(function(){
  if(location.hostname!=='tsm-portada-prueba.foroactivo.com')return;
  if(document.getElementById('tsm-pulido-temas-20261231'))return;
  var s=document.createElement('style');
  s.id='tsm-pulido-temas-20261231';
  s.textContent=
`
/* Pulido de paginas de temas - 31/12/2026 */
@media screen {
  /* Mas espacio dentro de las barras del titulo superior e inferior */
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody > tr > td.catHead > table > tbody > tr:has(> td.t-title) > td,
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody > tr > td.catBottom > table > tbody > tr:has(> td.t-title) > td {
    padding-top: 8px !important;
    padding-bottom: 8px !important;
    height: auto !important;
    vertical-align: middle !important;
  }

  /* Cabecera Autor / Mensaje con fondo uniforme */
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline:has(> tbody > tr.post) > tbody > tr > th.thLeft,
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline:has(> tbody > tr.post) > tbody > tr > th.thRight {
    background: #102644 !important;
    color: #ffffff !important;
    border-left-color: #1e3a5f !important;
    border-right-color: #1e3a5f !important;
    border-bottom-color: #2a4b75 !important;
  }

  /* Sin contornos parciales dentro del mensaje */
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody > tr.post > td > table,
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody > tr.post > td > table > tbody,
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody > tr.post > td > table > tbody > tr,
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody > tr.post > td > table > tbody > tr > td,
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody > tr.post > td > table > tbody > tr > td > table,
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody > tr[class*="post--"] > td.messaging > table,
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody > tr[class*="post--"] > td.messaging > table > tbody > tr > td,
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.tsm-permisos #info_open,
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.tsm-permisos #info_open td,
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.tsm-permisos #info_close td {
    border-left: 0 !important;
    border-right: 0 !important;
    box-shadow: none !important;
    outline: 0 !important;
  }

  /* Ocultar solo la fila del panel de permisos que no esta visible */
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline.tsm-permisos > tbody > tr:has(> td > table#info_close[style*="display:none"]),
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline.tsm-permisos > tbody > tr:has(> td > table#info_close[style*="display: none"]),
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline.tsm-permisos > tbody > tr:has(> td > table#info_open[style*="display:none"]),
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline.tsm-permisos > tbody > tr:has(> td > table#info_open[style*="display: none"]) {
    display: none !important;
  }
  /* Movil: apilar mensajes sin alturas fijas ni desbordamiento */
  @media (max-width: 760px) {
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.three-col,
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.three-col > tbody,
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.three-col > tbody > tr,
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.three-col > tbody > tr > td {
    display: block !important;
    width: 100% !important;
    min-width: 0 !important;
    max-width: 100% !important;
    box-sizing: border-box !important;
  }
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline {
    display: block !important;
    width: 100% !important;
    min-width: 0 !important;
    max-width: 100% !important;
    height: auto !important;
    box-sizing: border-box !important;
  }
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody {
    display: block !important;
    width: 100% !important;
    min-width: 0 !important;
    max-width: 100% !important;
    height: auto !important;
    box-sizing: border-box !important;
  }
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody > tr:not(.tsm-empty-row) {
    display: block !important;
    width: 100% !important;
    min-width: 0 !important;
    max-width: 100% !important;
    height: auto !important;
    min-height: 0 !important;
    box-sizing: border-box !important;
  }
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody > tr > td {
    display: flow-root !important;
    width: 100% !important;
    min-width: 0 !important;
    max-width: 100% !important;
    height: auto !important;
    min-height: 0 !important;
    padding-top: 7px !important;
    padding-bottom: 7px !important;
    box-sizing: border-box !important;
  }
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody > tr:has(> th.thLeft) {
    display: flex !important;
    background: #102644 !important;
  }
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody > tr > th.thLeft,
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody > tr > th.thRight {
    display: block !important;
    flex: 1 1 0 !important;
    width: 50% !important;
    min-width: 0 !important;
    max-width: 50% !important;
    height: auto !important;
    margin: 0 !important;
    box-sizing: border-box !important;
    text-align: center !important;
  }
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody > tr.post > td > table,
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody > tr[class*="post--"] > td.messaging > table {
    width: 100% !important;
    max-width: 100% !important;
    table-layout: fixed !important;
  }
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline td .fa_like_div {
    display: flex !important;
    flex-wrap: wrap !important;
    align-items: flex-start !important;
    height: auto !important;
    gap: 4px !important;
  }
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body form > table.noprint {
    width: 100% !important;
    max-width: 100% !important;
    table-layout: fixed !important;
  }
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body form > table.noprint select {
    width: 100% !important;
    min-width: 0 !important;
    max-width: 100% !important;
    box-sizing: border-box !important;
  }
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody > tr.post > td > img[src*="/i/empty.gif"] {
    width: 1px !important;
    height: 1px !important;
  }
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body form[name="jumpbox"] > table.noprint,
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body form[name="jumpbox"] > table.noprint > tbody,
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body form[name="jumpbox"] > table.noprint > tbody > tr {
    display: block !important;
    width: 100% !important;
    box-sizing: border-box !important;
  }
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body form[name="jumpbox"] table.noprint > tbody > tr > td {
    display: block !important;
    width: 100% !important;
    min-width: 0 !important;
    max-width: 100% !important;
    white-space: normal !important;
    text-align: left !important;
    box-sizing: border-box !important;
    padding: 3px 0 !important;
  }
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body form[name="jumpbox"] span.gensmall {
    display: flex !important;
    flex-wrap: wrap !important;
    align-items: center !important;
    gap: 6px !important;
    width: 100% !important;
    max-width: 100% !important;
  }
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body form[name="jumpbox"] select[name="selected_id"] {
    flex: 0 0 100% !important;
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
  }
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.three-col[style*="display:none"],
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.three-col[style*="display: none"],
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.three-col > tbody > tr > td[style*="display:none"],
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.three-col > tbody > tr > td[style*="display: none"],
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline[style*="display:none"],
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline[style*="display: none"],
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody[style*="display:none"],
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody[style*="display: none"],
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody > tr[style*="display:none"],
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody > tr[style*="display: none"],
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody > tr > td[style*="display:none"],
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody > tr > td[style*="display: none"] {
    display: none !important;
  }
  html#min-width body.tsm-nav-web.tsm-nav-tema #page-body form[name="jumpbox"] table.noprint > tbody > tr > td[align="left"]:has(> span.nav:empty):not(:has(a, img, input, button, select)) {
    display: none !important;
  }
  }
}
`;
  (document.head||document.documentElement).appendChild(s);
})();

;(function(){
  if(location.hostname!=='tsm-portada-prueba.foroactivo.com')return;
  if(document.getElementById('tsm-pulido-ronda2-20261231'))return;
  var s=document.createElement('style');
  s.id='tsm-pulido-ronda2-20261231';
  s.textContent="\n/* Ronda 2 de pulido del foro de prueba - 31/12/2026 */\n@media screen {\n  /* Recuadros vacios de Nuevo tema / Responder, solo si no contienen botones */\n  html body span.nav:empty {\n    display: none !important;\n  }\n\n  /* Mas aire en el titulo Temas similares */\n  html body.tsm-nav-web #page-body #ptrafic_open > tbody > tr > td.catBottom > table > tbody > tr > td,\n  html body.tsm-nav-web #page-body #ptrafic_close > tbody > tr > td.catBottom > table > tbody > tr > td {\n    padding-top: 8px !important;\n    padding-bottom: 8px !important;\n    height: auto !important;\n    vertical-align: middle !important;\n  }\n\n  /* Fila vacia bajo la lista de temas, solo si no hay paginacion */\n  html body.tsm-nav-web.tsm-nav-subforo #page-body table.forumline > tbody > tr:has(> td.catBottom):not(:has(a[href*=\"start=\"])):not(:has(.gensmall a)):not(:has(.gensmall b)) {\n    display: none !important;\n  }\n\n  /* Contornos parciales a los lados de la ruta inferior del foro */\n  html body.tsm-nav-web.tsm-nav-subforo #page-body td.catBottom table td {\n    border-left: 0 !important;\n    border-right: 0 !important;\n  }\n\n  /* Separar la cabecera del mensaje y el texto */\n  html body.tsm-nav-web tr.post div.postbody {\n    margin-top: 8px !important;\n  }\n\n  /* Algo mas de aire encima de los enlaces del pie */\n  html body #page-footer {\n    padding-top: 12px !important;\n  }\n\n  /* Barras de cabecera como Autor / Mensaje */\n  html#min-width body.tsm-nav-web th,\n  html.tsm-nav-web body:has(.bodyline) th,\n  html#min-width body.tsm-portada.vista-web th,\n  html body.tsm-portada.vista-web th {\n    background: #102644 !important;\n    background-image: none !important;\n    color: #ffffff !important;\n    border-left-color: #1e3a5f !important;\n    border-right-color: #1e3a5f !important;\n    border-bottom: 2px solid #2a4b75 !important;\n  }\n\n  /* Europa, America y Copas como opciones normales, conservando la flecha */\n  #tsm-web-topbar .tsm-subbtn,\n  .tsm-portada .tsm-subbtn {\n    color: #7dd3fc !important;\n    font-size: 11.5px !important;\n    font-weight: 600 !important;\n    min-height: 28px !important;\n    padding: 7px 8px !important;\n    line-height: 1.2 !important;\n  }\n\n  /* Tu Presupuesto mas compacto y dentro de la pantalla */\n  #tsm-web-topbar,\n  .tsm-portada .tsm-topbar,\n  .tsm-portada nav {\n    position: relative !important;\n  }\n  #tsm-web-topbar .tsm-dd:has(> .tsm-menu-horizontal),\n  .tsm-portada .tsm-dd:has(> .tsm-menu-horizontal) {\n    position: static !important;\n  }\n  #tsm-web-topbar .tsm-dd:hover > .tsm-menu.tsm-menu-horizontal,\n  #tsm-web-topbar .tsm-dd.tsm-open > .tsm-menu.tsm-menu-horizontal,\n  .tsm-portada.vista-web .tsm-dd:hover > .tsm-menu.tsm-menu-horizontal,\n  .tsm-portada.vista-web .tsm-dd.tsm-open > .tsm-menu.tsm-menu-horizontal,\n  .tsm-portada .tsm-dd:hover > .tsm-menu.tsm-menu-horizontal,\n  .tsm-portada .tsm-dd.tsm-open > .tsm-menu.tsm-menu-horizontal {\n    width: min(880px, calc(100vw - 28px)) !important;\n    max-width: calc(100vw - 28px) !important;\n    left: auto !important;\n    right: 8px !important;\n    box-sizing: border-box !important;\n    overflow-x: hidden !important;\n  }\n  @media (max-width: 760px) {\n    #tsm-web-topbar .tsm-dd:hover > .tsm-menu.tsm-menu-horizontal,\n    #tsm-web-topbar .tsm-dd.tsm-open > .tsm-menu.tsm-menu-horizontal,\n    .tsm-portada.vista-web .tsm-dd:hover > .tsm-menu.tsm-menu-horizontal,\n    .tsm-portada.vista-web .tsm-dd.tsm-open > .tsm-menu.tsm-menu-horizontal,\n    .tsm-portada .tsm-dd:hover > .tsm-menu.tsm-menu-horizontal,\n    .tsm-portada .tsm-dd.tsm-open > .tsm-menu.tsm-menu-horizontal {\n      left: 8px !important;\n      right: 8px !important;\n      width: auto !important;\n      max-width: none !important;\n    }\n  }\n  #tsm-web-topbar .tsm-menu.tsm-menu-horizontal a,\n  .tsm-portada .tsm-menu.tsm-menu-horizontal a {\n    white-space: normal !important;\n  }\n  #tsm-web-topbar .tsm-menu.tsm-menu-horizontal a,\n  .tsm-portada .tsm-menu.tsm-menu-horizontal a {\n    padding: 4px 5px !important;\n    min-height: 26px !important;\n    font-size: 11px !important;\n    line-height: 1.15 !important;\n  }\n\n  /* Ocultar el titulo grande sobre los escudos; el logo pequeno de la barra se queda */\n  .tsm-portada .tsm-hero-title,\n  #tsm-hero-title {\n    display: none !important;\n  }\n  /* Ronda 3: botones Nuevo tema / Responder legibles */\n  html body.tsm-nav-web #page-body a.tsm-accion-principal,\n  html body.tsm-nav-web #page-body a.tsm-accion-principal * {\n    color: #04202b !important;\n    text-shadow: none !important;\n  }\n\n  /* Separar la ruta del boton de la izquierda */\n  html body.tsm-nav-web:is(.tsm-nav-tema, .tsm-nav-subforo) #page-body td:has(> a.tsm-accion-principal, > span.nav > a.tsm-accion-principal) + td.nav {\n    padding-left: 12px !important;\n  }\n\n}\n";
  if(location.pathname.startsWith("/search") || location.pathname.startsWith("/memberlist"))s.textContent+="\n/* Quitar linea blanca sobre cabeceras */\n@media screen { html body.tsm-nav-web #page-body th { border-top: 0 !important; } }\n";
  (document.head||document.documentElement).appendChild(s);
  var order=["Ajax","Arsenal","Aston Villa","Atalanta","Atlético","Bayern","Leverkusen","Barcelona","Dortmund","Chelsea","Inter","Juventus","Liverpool","Man City","Man United","Milan","Nápoles","Newcastle","PSG","RB Leipzig","Real Madrid","Sevilla","Tottenham","Villarreal","Boca","Club América","Corinthians","Flamengo","Inter Miami","LA Galaxy","Nacional","Palmeiras","Peñarol","Racing Club","River Plate","Universidad Católica"];
  function reorder(){
    document.querySelectorAll('.tsm-menu.tsm-menu-horizontal').forEach(function(m){
      var links=[].slice.call(m.querySelectorAll(':scope > a'));
      if(links.length<30)return;
      links.sort(function(a,b){return order.indexOf(a.textContent.trim())-order.indexOf(b.textContent.trim());});
      links.forEach(function(x){m.appendChild(x);});
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',reorder);else reorder();
  setTimeout(reorder,700);
  setTimeout(reorder,1600);
})();

;(function(){
  if(location.hostname!=='tsm-portada-prueba.foroactivo.com')return;
  var s=document.createElement('style');
  s.id='tsm-pulido-ronda4-20261231';
  s.textContent="\n/* Ronda 4 de pulido del foro de prueba: navegacion movil y tablas desplazables */\n@media screen and (max-width:760px) {\n  html#min-width body.tsm-nav-web.tsm-nav-subforo #page-body table.three-col,\n  html#min-width body.tsm-nav-web.tsm-nav-subforo #page-body table.three-col > tbody,\n  html#min-width body.tsm-nav-web.tsm-nav-subforo #page-body table.three-col > tbody > tr,\n  html#min-width body.tsm-nav-web.tsm-nav-subforo #page-body table.three-col > tbody > tr > td[width=\"100%\"] {\n    display:block!important;width:100%!important;min-width:0!important;max-width:100%!important;height:auto!important;box-sizing:border-box!important;\n  }\n  html#min-width body.tsm-nav-web:is(.tsm-nav-tema,.tsm-nav-subforo) #page-body {\n    /* Botones en su propia linea y ruta debajo a todo el ancho */\n    & table.three-col > tbody > tr > td > table:is(:has(> tbody > tr > td + td.nav),:has(> tbody > tr > td > form[name=\"jumpbox\"])),\n    & form[name=\"jumpbox\"] > table.noprint,\n    & table.three-col > tbody > tr > td > table:is(:has(> tbody > tr > td + td.nav),:has(> tbody > tr > td > form[name=\"jumpbox\"])) > tbody,\n    & form[name=\"jumpbox\"] > table.noprint > tbody,\n    & :is(table.three-col > tbody > tr > td > table > tbody > tr:has(> td + td.nav),table.three-col > tbody > tr > td > table > tbody > tr:has(> td > form[name=\"jumpbox\"]),form[name=\"jumpbox\"] > table.noprint > tbody > tr:has(> td[align=\"left\"] > span.nav)) { display:block!important;width:100%!important;min-width:0!important;max-width:100%!important;height:auto!important;box-sizing:border-box!important; }\n    & :is(table.three-col > tbody > tr > td > table > tbody > tr:has(> td + td.nav),table.three-col > tbody > tr > td > table > tbody > tr:has(> td > form[name=\"jumpbox\"]),form[name=\"jumpbox\"] > table.noprint > tbody > tr:has(> td[align=\"left\"] > span.nav)) > td { display:block!important;width:100%!important;min-width:0!important;max-width:100%!important;height:auto!important;box-sizing:border-box!important;float:none!important;white-space:normal!important; }\n    & :is(table.three-col > tbody > tr > td > table > tbody > tr:has(> td + td.nav),table.three-col > tbody > tr > td > table > tbody > tr:has(> td > form[name=\"jumpbox\"]),form[name=\"jumpbox\"] > table.noprint > tbody > tr:has(> td[align=\"left\"] > span.nav)) > td:is(:empty,:has(> span:only-child:empty)) { display:none!important; }\n    & :is(table.three-col > tbody > tr > td > table, form[name=\"jumpbox\"] > table.noprint) > tbody > tr > td[align=\"left\"]:has(> a.tsm-accion-principal, > span.nav > a.tsm-accion-principal) { text-align:left!important;margin-bottom:6px!important; }\n    & :is(table.three-col > tbody > tr > td > table, form[name=\"jumpbox\"] > table.noprint) > tbody > tr > td[align=\"left\"] > span.nav:has(> a.tsm-accion-principal) { display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:6px!important;white-space:normal!important;max-width:100%!important;box-sizing:border-box!important; }\n    & td.nav { padding-left:5px!important;padding-right:5px!important;text-align:left!important;white-space:normal!important;overflow-wrap:break-word!important; }\n    & td.nav .nav, & td.nav h1 { display:inline!important;white-space:normal!important;overflow-wrap:break-word!important; }\n    & :is(table.three-col > tbody > tr > td > table > tbody > tr > td[align=\"right\"]:has(> form[name=\"jumpbox\"]),form[name=\"jumpbox\"] > table.noprint > tbody > tr > td[align=\"right\"]:has(select)),\n    & table.three-col > tbody > tr > td > table > tbody > tr > td > :is(form[name=\"jumpbox\"],#sort-box,#sort-box form) { display:block!important;width:100%!important;min-width:0!important;max-width:100%!important;white-space:normal!important;text-align:left!important;box-sizing:border-box!important; }\n    /* Informacion y ruta inferior del foro dentro de la pantalla */\n    & > #emptyidcc div:is(#info_open,#info_close) > table.forumline > tbody,\n    & > #emptyidcc div:is(#info_open,#info_close) > table.forumline td,\n    & > #emptyidcc div:is(#info_open,#info_close) > table.forumline table,\n    & > #emptyidcc div:is(#info_open,#info_close) > table.forumline table tbody { min-width:0!important;width:100%!important;max-width:100%!important;white-space:normal!important;box-sizing:border-box!important; }\n    & > #emptyidcc div:is(#info_open,#info_close) > table.forumline td { text-align:left!important; }\n    & > #emptyidcc div:is(#info_open,#info_close) > table.forumline td.catBottom table td[align=\"right\"] { text-align:right!important; }\n    & > #emptyidcc div:is(#info_open,#info_close) > table.forumline > tbody > tr > td.row2:not([colspan]) { width:40%!important; }\n    & > #emptyidcc div:is(#info_open,#info_close) > table.forumline > tbody > tr > td.row1:not([colspan]) { width:60%!important; }\n    /* Tablas anchas con desplazamiento propio */\n    & table.forumline,\n    & :is(.postbody,.signature) table,\n    & table.three-col > tbody > tr > td > table > tbody > tr > td[colspan=\"2\"] > table[cellpadding=\"6\"] { display:block!important;width:100%!important;max-width:100%!important;overflow-x:auto!important;-webkit-overflow-scrolling:touch!important;box-sizing:border-box!important; }\n    & :is(.postbody,.signature) table > tbody,\n    & table.three-col > tbody > tr > td > table > tbody > tr > td[colspan=\"2\"] > table[cellpadding=\"6\"] > tbody { display:table!important;width:100%!important; }\n    & .postbody pre { max-width:100%!important;overflow-x:auto!important;box-sizing:border-box!important; }\n  }\n}\n";
  (document.head||document.documentElement).appendChild(s);
})();

/* Ronda 5 Relevito 31/12/2026 */
(function(){if(document.getElementById('tsm-pulido-ronda5-20261231'))return;var s=document.createElement('style');s.id='tsm-pulido-ronda5-20261231';s.textContent="\n/* Ronda 5 (31/12/2026): cesped oscurecido estable al hacer scroll, en capa fija */\nhtml body.tsm-nav-web,html body:has(.tsm-portada.vista-web),html:not(.tsm-nav-foro) body:has(.bodyline):not(:has(.tsm-portada)){background-image:url(https://i.servimg.com/u/f62/12/62/76/10/cesped10.jpg)!important;background-repeat:repeat!important;background-size:auto!important;background-attachment:scroll!important;isolation:isolate!important}\nhtml body.tsm-nav-web::before,html body:has(.tsm-portada.vista-web)::before,html:not(.tsm-nav-foro) body:has(.bodyline):not(:has(.tsm-portada))::before{content:\"\"!important;position:fixed!important;inset:0!important;z-index:-1!important;pointer-events:none!important;background:radial-gradient(ellipse at center,rgba(4,24,14,0) 48%,rgba(3,20,10,.58) 100%)!important}\n";(document.head||document.documentElement).appendChild(s);})();
/* Anadir al final de skin-navegacion.js y de toggle-vista.js: revelar cuando el skin ya esta aplicado */
(function(){var hecho=false;function listo(){if(hecho)return;hecho=true;requestAnimationFrame(function(){requestAnimationFrame(function(){if(window.__tsmRevelar)window.__tsmRevelar();else document.documentElement.classList.remove('tsm-antifouc');});});}
function comprobar(){var ok=document.getElementById('tsm-nav-css')||document.querySelector('.tsm-portada.vista-web,.tsm-portada.vista-foro')||document.documentElement.classList.contains('tsm-nav-foro');if(ok)listo();return ok;}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(comprobar,0);});else setTimeout(comprobar,0);
setTimeout(listo,1000);})();

/* Tu Presupuesto igual que Clasificaciones y datos (31/12/2026, tarde).
   Sustituye el margen de cierre de 1200 ms. El desplegable de Presupuesto se colocaba
   respecto a toda la barra (position:static) para que la rejilla ancha cupiera en pantalla,
   y por eso quedaba separado del boton. Ahora su .tsm-dd vuelve a position:relative, asi que
   el menu queda pegado debajo del boton (top:100%) y se abre y cierra igual que Clasificaciones.
   Para que siga dentro de la pantalla, se calcula su posicion horizontal: alineado a la derecha
   de la barra como antes y, si sobresaliera por la izquierda, desplazado hasta el margen. */
(function(){
  if(location.hostname!=='tsm-portada-prueba.foroactivo.com')return;
  if(document.getElementById('tsm-presupuesto-pegado-20261231'))return;
  var DD='#tsm-web-topbar .tsm-dd:has(> .tsm-menu-horizontal), .tsm-portada .tsm-dd:has(> .tsm-menu-horizontal)';
  var MENU='#tsm-web-topbar .tsm-dd > .tsm-menu.tsm-menu-horizontal, .tsm-portada .tsm-dd > .tsm-menu.tsm-menu-horizontal';
  var s=document.createElement('style');
  s.id='tsm-presupuesto-pegado-20261231';
  s.textContent='\n'+DD+' {\n  position: relative !important;\n}\n'+MENU+' {\n  top: 100% !important;\n  z-index: 10000 !important;\n}\n'+MENU.split(', ').map(function(x){return x.replace(' > .tsm-menu','.tsm-dd-mantener > .tsm-menu')}).join(',\n')+' {\n  display: grid !important;\n  grid-template-columns: repeat(8, minmax(0, 1fr)) !important;\n  width: min(880px, calc(100vw - 28px)) !important;\n  max-width: calc(100vw - 28px) !important;\n  right: auto !important;\n  box-sizing: border-box !important;\n  overflow-x: hidden !important;\n}\n'+'@media (max-width: 760px) {\n'+MENU.split(', ').map(function(x){return x.replace(' > .tsm-menu','.tsm-dd-mantener > .tsm-menu')}).join(',\n')+' {\n  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;\n}\n}\n';
  (document.head||document.documentElement).appendChild(s);
  var M=8;
  function colocar(d){
    var m=d.querySelector(':scope > .tsm-menu-horizontal');
    if(!m)return;
    var cs=getComputedStyle(m);
    if(cs.display==='none')return;
    m.style.setProperty('left','0px','important');
    m.style.setProperty('right','auto','important');
    var w=m.getBoundingClientRect().width;
    var dl=d.getBoundingClientRect().left;
    var nav=d.parentElement.getBoundingClientRect();
    var vw=document.documentElement.clientWidth;
    var limiteDer=Math.min(nav.right-M, vw-M);
    var left=limiteDer-w;
    if(left+w>vw-M)left=vw-M-w;
    if(left<M)left=M;
    m.style.setProperty('left',Math.round(left-dl)+'px','important');
  }
  function todos(){
    document.querySelectorAll(DD).forEach(colocar);
  }
  function preparar(){
    document.querySelectorAll(DD).forEach(function(d){
      if(d._tsmPegado)return;
      d._tsmPegado=true;
      d.addEventListener('mouseenter',function(){colocar(d);});
      d.addEventListener('click',function(){setTimeout(function(){colocar(d);},0);});
      d.addEventListener('focusin',function(){colocar(d);});
    });
  }

  /* Zona segura: si el cursor sale del boton hacia un lado para ir en diagonal a un club
     lejano, el menu sigue abierto mientras el cursor este dentro del area que forman el
     boton y el menu (entre la parte alta del boton y la parte baja del menu). En cuanto
     sale de esa area se cierra al momento, igual que Clasificaciones. */
  var hist=[];
  function rumboAbajo(){
    if(hist.length<2)return false;
    var a=hist[Math.max(0,hist.length-2)], z=hist[hist.length-1];
    var dx=Math.abs(z[0]-a[0]), dy=z[1]-a[1];
    return dy>=1&&dy>=0.03*dx;
  }
  function dentro(d,x,y){
    var m=d.querySelector(':scope > .tsm-menu-horizontal');
    var b=d.querySelector(':scope > button').getBoundingClientRect();
    var r=m.getBoundingClientRect();
    if(r.width>0&&(d.classList.contains('tsm-dd-mantener')||getComputedStyle(m).display!=='none')){
      d._tsmRect=[r.left,r.right,r.top,r.bottom];
    }
    var q=d._tsmRect; if(!q)return false;
    var L=Math.min(q[0],b.left)-2, R=Math.max(q[1],b.right)+2;
    return x>=L&&x<=R&&y>=b.top-2&&y<=q[3]+2;
  }
  document.addEventListener('mousemove',function(ev){
    hist.push([ev.clientX,ev.clientY]);
    if(hist.length>6)hist.shift();
    document.querySelectorAll(DD).forEach(function(d){
      if(d.matches(':hover')){d.classList.remove('tsm-dd-mantener');activo=null;return;}
      if(!d.classList.contains('tsm-dd-mantener'))return;
      if(!dentro(d,ev.clientX,ev.clientY)){d.classList.remove('tsm-dd-mantener');activo=null;}
    });
  },true);
  function armar(){
    document.querySelectorAll(DD).forEach(function(d){
      if(d._tsmZona)return;
      d._tsmZona=true;
      d.addEventListener('mouseenter',function(){
        var m=d.querySelector(':scope > .tsm-menu-horizontal');
        var r=m.getBoundingClientRect();
        if(r.width>0)d._tsmRect=[r.left,r.right,r.top,r.bottom];
      });
      d.addEventListener('mouseleave',function(ev){
        var m=d.querySelector(':scope > .tsm-menu-horizontal');
        var r=m.getBoundingClientRect();
        if(!d._tsmRect)return;
        if(dentro(d,ev.clientX,ev.clientY)&&(ev.clientY>d.querySelector(':scope > button').getBoundingClientRect().bottom-1||rumboAbajo())){d.classList.add('tsm-dd-mantener');colocar(d);}
      });
    });
  }
  function iniciar(){preparar();armar();todos();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar);else iniciar();
  setTimeout(iniciar,800);
  setTimeout(iniciar,2000);
  window.addEventListener('resize',function(){preparar();armar();todos();});
})();

/* Submenus Europa / America / Copas: si al abrirse hacia la derecha se salen de la pantalla
   (p. ej. a 900 px en temas), se abren hacia la izquierda. Solo foro de prueba. */
(function(){
  if(location.hostname!=='tsm-portada-prueba.foroactivo.com')return;
  if(window._tsmSubmenuDentro)return;
  window._tsmSubmenuDentro=true;
  function ajustar(sub){
    var m=sub.querySelector(':scope > .tsm-submenu');
    if(!m)return;
    m.style.removeProperty('left');
    m.style.removeProperty('right');
    if(getComputedStyle(m).display==='none'||getComputedStyle(m).position!=='absolute')return;
    var r=m.getBoundingClientRect();
    var vw=document.documentElement.clientWidth;
    if(r.right>vw-4){
      m.style.setProperty('left','auto','important');
      m.style.setProperty('right','100%','important');
      var r2=m.getBoundingClientRect();
      if(r2.left<4){
        m.style.removeProperty('left');
        m.style.removeProperty('right');
      }
    }
  }
  document.addEventListener('mouseover',function(ev){
    var t=ev.target&&ev.target.closest?ev.target.closest('.tsm-sub'):null;
    if(t)ajustar(t);
  });
  document.addEventListener('click',function(ev){
    var t=ev.target&&ev.target.closest?ev.target.closest('.tsm-sub'):null;
    if(t)setTimeout(function(){ajustar(t);},0);
  });
})();

/* Toolbar: quitar buscador y Comparte solo en el foro de prueba (31/12/2026) */
(function(){
  if(location.hostname!=='tsm-portada-prueba.foroactivo.com')return;
  if(document.getElementById('tsm-toolbar-limpia-20261231'))return;
  var s=document.createElement('style');
  s.id='tsm-toolbar-limpia-20261231';
  s.textContent='#fa_search,#fa_share{display:none!important}';
  (document.head||document.documentElement).appendChild(s);
})();

/* Tema: ocultar la barra inferior que repite el titulo (01/01/2027). Solo foro de prueba, Vista web.
   Es la fila td.catBottom que contiene a[name="bottomtitle"]. El titulo superior (h1.cattitle),
   "Temas similares", la paginacion y la ruta no se tocan. Los botones de nuevo tema / responder
   estan encima del tema y junto al jumpbox, no en esta fila. */
(function(){
  if(location.hostname!=='tsm-portada-prueba.foroactivo.com')return;
  if(document.getElementById('tsm-titulo-repetido-20270101'))return;
  var s=document.createElement('style');
  s.id='tsm-titulo-repetido-20270101';
  s.textContent='html#min-width:not(.tsm-nav-foro) body.tsm-nav-web.tsm-nav-tema #page-body table.forumline > tbody > tr:has(> td.catBottom a[name="bottomtitle"]){display:none!important}';
  (document.head||document.documentElement).appendChild(s);
})();

/* Anuncios de Foroactivo (#fa_ticker_block): franja bajo la barra de navegacion con los colores
   del nuevo diseno (01/01/2027). Solo foro de prueba, Vista web. Si el bloque no existe no hace nada.
   En la portada el bloque nativo queda antes de #page-body (encima de la barra de la portada),
   asi que se mueve justo detras de esa barra. */
(function(){
  if(location.hostname!=='tsm-portada-prueba.foroactivo.com')return;
  if(document.getElementById('tsm-anuncios-20270101'))return;
  var s=document.createElement('style');
  s.id='tsm-anuncios-20270101';
  s.textContent='\n:is(html:not(.tsm-nav-foro),html:has(.tsm-portada.vista-web)) body #fa_ticker_block{margin:8px 0 10px!important;padding:0!important;background:transparent!important;border:0!important}\n'+
    ':is(html:not(.tsm-nav-foro),html:has(.tsm-portada.vista-web)) body #fa_ticker_block table.forumline,:is(html:not(.tsm-nav-foro),html:has(.tsm-portada.vista-web)) body #fa_ticker_block td{background:#0a1931!important;background-image:linear-gradient(90deg,#0a1931,#16406e)!important;border:1px solid #1e4a7a!important;border-bottom:2px solid #22d3ee!important;border-radius:10px!important;box-shadow:none!important}\n'+
    ':is(html:not(.tsm-nav-foro),html:has(.tsm-portada.vista-web)) body #fa_ticker_block td{padding:6px 12px!important}\n'+
    ':is(html:not(.tsm-nav-foro),html:has(.tsm-portada.vista-web)) body #fa_ticker_container{background:transparent!important;border:0!important}\n'+
    ':is(html:not(.tsm-nav-foro),html:has(.tsm-portada.vista-web)) body #fa_ticker_block,:is(html:not(.tsm-nav-foro),html:has(.tsm-portada.vista-web)) body #fa_ticker_block td{color:#e8f2ff!important}\n'+
    ':is(html:not(.tsm-nav-foro),html:has(.tsm-portada.vista-web)) body #fa_ticker_block a,:is(html:not(.tsm-nav-foro),html:has(.tsm-portada.vista-web)) body #fa_ticker_block a span,:is(html:not(.tsm-nav-foro),html:has(.tsm-portada.vista-web)) body #fa_ticker_block a strong{color:#7dd3fc!important}\n'+
    ':is(html:not(.tsm-nav-foro),html:has(.tsm-portada.vista-web)) body #fa_ticker_block span,:is(html:not(.tsm-nav-foro),html:has(.tsm-portada.vista-web)) body #fa_ticker_block strong{font-size:15px!important;line-height:1.4!important}\n';
  (document.head||document.documentElement).appendChild(s);
  function colocar(){
    var t=document.getElementById('fa_ticker_block');
    if(!t)return;
    var nav=document.querySelector('.tsm-portada .tsm-nav');
    if(nav&&nav.parentNode&&t.nextSibling!==nav.nextSibling&&!(nav.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING)){
      nav.parentNode.insertBefore(t,nav.nextSibling);
    }
    /* El rojo (#ff0000) se marcaba como tono oscuro y se aclaraba a blanco: dentro del anuncio
       se quita esa marca para que se vea el color elegido. */
    t.querySelectorAll('.tsm-dark-inline').forEach(function(el){el.classList.remove('tsm-dark-inline')});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',colocar);else colocar();
  setTimeout(colocar,800);
  setTimeout(colocar,2000);
})();

/* Foro de prueba, 01/01/2027 (ronda 2):
   1) En temas, la tabla de la barra nativa (Indice, Calendario...) seguia ocupando alto aunque sus
      enlaces estan ocultos, porque contiene el desplegable de busqueda (table.forumline) y no se
      marcaba como cabecera nativa. Dejaba una franja vacia encima de los anuncios. Se oculta entera.
   2) Portada entre 901 y 928 px: la barra de navegacion no saltaba de linea (solo por debajo de
      901 px) y su ancho minimo ensanchaba la pagina. Ahi tambien se permite el salto de linea. */
(function(){
  if(location.hostname!=='tsm-portada-prueba.foroactivo.com')return;
  if(document.getElementById('tsm-retoques-20270101b'))return;
  var s=document.createElement('style');
  s.id='tsm-retoques-20270101b';
  s.textContent='html body.tsm-nav-web:not(.tsm-nav-foro) td.bodyline > table[align="center"]:has(> tbody > tr > td > a.mainmenu):not(:has(a.mainmenu:not(.tsm-native-header))){display:none!important}\n'+
    '@media (min-width:901px) and (max-width:928px){.tsm-portada.vista-web .tsm-nav{flex-wrap:wrap!important}}\n';
  (document.head||document.documentElement).appendChild(s);
})();

/* Foro de prueba, 01/01/2027 (ronda 3):
   1) Portada con sesion iniciada: la barra tiene mas botones (MP, Mi cuenta) y, como solo
      saltaba de linea por debajo de 901 px (y entre 901 y 928 px), a unos 1000 px era mas
      ancha que la ventana y ensanchaba toda la pagina. La barra sigue en una linea mientras
      quepa (la tabla se ensancha hasta el ancho de la ventana); solo si aun asi se sale de la
      ventana se le permite saltar de linea. Se mide al cargar, al cambiar el tamano y si
      cambian los botones, con o sin sesion iniciada.
   2) Portada a 390 px: las etiquetas del calendario (Mercado, Libertadores...) marcaban el
      ancho minimo de su columna (repeat(7,1fr) = minimo automatico) y la pagina media 425 px.
      En pantallas pequenas las columnas pueden encogerse y la etiqueta se parte dentro de su celda. */
(function(){
  if(location.hostname!=='tsm-portada-prueba.foroactivo.com')return;
  if(document.getElementById('tsm-retoques-20270101c'))return;
  var s=document.createElement('style');
  s.id='tsm-retoques-20270101c';
  s.textContent='html body .tsm-portada.vista-web .tsm-nav.tsm-nav-ajustar{flex-wrap:wrap!important;max-width:100%!important;min-width:0!important}\n'+
    '@media (max-width:512px){html body:has(.tsm-portada.vista-web) table.bodylinewidth{width:100%!important;max-width:100%!important}}\n'+
    '@media (max-width:512px){\n'+
    'html body .tsm-portada.vista-web .tsm-calgrid{grid-template-columns:repeat(7,minmax(0,1fr))!important}\n'+
    'html body .tsm-portada.vista-web .tsm-calgrid>div{min-width:0!important}\n'+
    'html body .tsm-portada.vista-web .tsm-ev{max-width:100%!important;min-width:0!important;box-sizing:border-box!important;overflow-wrap:anywhere!important;white-space:normal!important;padding-left:1px!important;padding-right:1px!important}\n'+
    '}\n';
  (document.head||document.documentElement).appendChild(s);
  function desborda(nav){
    var cw=document.documentElement.clientWidth;
    var t=document.querySelector('table.bodylinewidth');
    if(t&&t.getBoundingClientRect().right>cw+1)return true;
    var k=nav.children;
    for(var i=0;i<k.length;i++){
      var r=k[i].getBoundingClientRect();
      if(r.width>0&&(r.right>cw+1||r.left<-1))return true;
    }
    return false;
  }
  var pendiente=false;
  function ajustar(){
    pendiente=false;
    var nav=document.querySelector('.tsm-portada.vista-web .tsm-nav');
    if(!nav)return;
    nav.classList.remove('tsm-nav-ajustar');
    void nav.offsetWidth;
    if(desborda(nav))nav.classList.add('tsm-nav-ajustar');
  }
  function pedir(){if(pendiente)return;pendiente=true;setTimeout(ajustar,50);}
  function iniciar(){
    ajustar();
    setTimeout(ajustar,800);
    setTimeout(ajustar,2000);
    window.addEventListener('resize',pedir);
    window.addEventListener('load',pedir);
    var nav=document.querySelector('.tsm-portada .tsm-nav');
    if(nav&&window.MutationObserver)new MutationObserver(pedir).observe(nav,{childList:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar);else iniciar();
})();

/* Foro de prueba, 01/01/2027 (checklist): el mensaje deslizante.
   1) Vista foro: las reglas del anuncio usaban body:not(.tsm-nav-foro), pero la marca de
      Vista foro va en <html>, asi que el anuncio seguia oscuro en Vista foro. Ahora dependen
      de html:not(.tsm-nav-foro) y en Vista foro vuelve el aspecto original.
   2) En temas, subforos y categorias la tabla del anuncio heredaba border-spacing:0 5px de
      las tablas del skin: quedaban bandas vacias arriba y abajo dentro del marco, con doble
      borde. Se anula solo en la tabla del anuncio.
   3) 01/01/2027 tarde: el relleno que repetia el anuncio dentro de cada copia se solapaba
      con la copia siguiente, sobre todo al recolocar el ticker, y si se pasaba de Vista web
      a Vista foro las copias se quedaban y el texto grande se montaba. Se elimina ese relleno
      y se borran las copias que hubiera. En Vista foro no se toca el ticker.
      Ademas el borde se pintaba en la tabla y en sus celdas: se deja solo el de la tabla. */
(function(){
  if(location.hostname!=='tsm-portada-prueba.foroactivo.com')return;
  if(document.getElementById('tsm-checklist-20270101d'))return;
  var s=document.createElement('style');
  s.id='tsm-checklist-20270101d';
  s.textContent=':is(html:not(.tsm-nav-foro),html:has(.tsm-portada.vista-web)) body #fa_ticker_block table.forumline,body .tsm-portada.vista-web #fa_ticker_block table.forumline{border-spacing:0!important}\n'+
    ':is(html:not(.tsm-nav-foro),html:has(.tsm-portada.vista-web)) body #fa_ticker_block table.forumline td,body .tsm-portada.vista-web #fa_ticker_block table.forumline td{border:0!important;border-radius:9px!important}\n'+
    'html body.tsm-nav-web a.tsm-mp-nuevo,html body.tsm-nav-web td.catBottom a.tsm-mp-nuevo{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:auto!important;min-width:132px!important;max-width:none!important;min-height:34px!important;padding:7px 16px!important;margin:2px 0!important;box-sizing:border-box!important;background:#16406e!important;background-image:none!important;color:#ffffff!important;border:1px solid #22d3ee!important;border-radius:999px!important;font:700 13px Verdana,Arial,sans-serif!important;line-height:1.2!important;text-decoration:none!important;white-space:nowrap!important;overflow:visible!important;vertical-align:middle!important}\n'+
    'html body.tsm-nav-web a.tsm-mp-nuevo img,html body.tsm-nav-web td.catBottom a.tsm-mp-nuevo img{display:none!important}\n'+
    'html body.tsm-nav-web a.tsm-mp-nuevo,html body.tsm-nav-web a.tsm-mp-nuevo .tsm-mp-nuevo-txt,html body.tsm-nav-web td.catBottom a.tsm-mp-nuevo,html body.tsm-nav-web td.catBottom a.tsm-mp-nuevo .tsm-mp-nuevo-txt{color:#ffffff!important;font:700 13px Verdana,Arial,sans-serif!important}';
  (document.head||document.documentElement).appendChild(s);

  function esVistaForo(){
    var p=document.querySelector('.tsm-portada');
    if(p)return !p.classList.contains('vista-web');
    return document.documentElement.classList.contains('tsm-nav-foro') || !document.body.classList.contains('tsm-nav-web');
  }
  function quitarRelleno(){
    document.querySelectorAll('#fa_ticker .tsm-ticker-relleno').forEach(function(d){d.remove();});
  }
  function esNuevoMP(a){
    var h=(a.getAttribute('href')||'').replace(/&amp;/g,'&');
    if(!/privmsg/i.test(h)||!/[?&]mode=post(?:&|$)/i.test(h))return false;
    if(/[?&]u=\d+/i.test(h))return false;
    return true;
  }
  function botonesMP(){
    if(esVistaForo()){
      document.querySelectorAll('a.tsm-mp-nuevo').forEach(function(a){
        a.classList.remove('tsm-mp-nuevo');
        a.querySelectorAll('.tsm-mp-nuevo-txt').forEach(function(sp){sp.remove();});
      });
      return;
    }
    document.querySelectorAll('a[href*="privmsg"]').forEach(function(a){
      if(!esNuevoMP(a))return;
      a.classList.add('tsm-mp-nuevo');
      if(!a.querySelector('.tsm-mp-nuevo-txt')){
        var sp=document.createElement('span');
        sp.className='tsm-mp-nuevo-txt';
        sp.textContent='Nuevo mensaje';
        a.appendChild(sp);
      }
    });
  }
  function iniciar(){
    quitarRelleno();
    botonesMP();
    setTimeout(function(){quitarRelleno();botonesMP();},800);
    setTimeout(function(){quitarRelleno();botonesMP();},2000);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar);else iniciar();
  window.addEventListener('load',function(){quitarRelleno();botonesMP();});
  if(window.MutationObserver){
    var obs=new MutationObserver(function(){quitarRelleno();botonesMP();});
    function observar(){if(document.body)obs.observe(document.body,{childList:true,subtree:true});}
    if(document.body)observar();else document.addEventListener('DOMContentLoaded',observar);
  }
  document.addEventListener('click',function(ev){
    var t=ev.target&&ev.target.closest?ev.target.closest('#tsm-toggle,#tsm-nav-toggle'):null;
    if(t)setTimeout(function(){quitarRelleno();botonesMP();},0);
  });
})();
