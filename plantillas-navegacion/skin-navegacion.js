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
(function(){
  if(window.__tsmSkinNavegacion)return; window.__tsmSkinNavegacion=true;
  var path=location.pathname||'/';
  var esIndice=/^\/(forum)?$/.test(path)||/^\/index/.test(path);
  var esHerramienta=/^\/h\d+/.test(path)||/^\/admin/.test(path);
  var esNavegacion=/^\/(f\d+|t\d+|u\d+|profile|privmsg|post|search|memberlist|groupcp|faq|viewonline)/.test(path);
  if(esIndice||esHerramienta||!esNavegacion)return;
  var tipo=/^\/f\d+/.test(path)?'subforo':/^\/t\d+/.test(path)?'tema':/^\/(u\d+|profile)/.test(path)?'perfil':/^\/privmsg/.test(path)?'mp':'navegacion';
  var CSS=[
  'html,body{background-color:#deebf7!important;background-image:url(https://i.servimg.com/u/f62/12/62/76/10/cesped10.jpg)!important;background-repeat:repeat!important;background-attachment:scroll!important}',
  'html.tsm-nav-web{background-color:#deebf7!important;background-image:url(https://i.servimg.com/u/f62/12/62/76/10/cesped10.jpg)!important;background-repeat:repeat!important;background-attachment:scroll!important}',
  'body.tsm-nav-web{background-color:#deebf7!important;background-image:url(https://i.servimg.com/u/f62/12/62/76/10/cesped10.jpg)!important;background-repeat:repeat!important;background-attachment:scroll!important;color:#e8f2ff!important;font-family:Verdana,Arial,sans-serif!important}',
  'body.tsm-nav-web #wrap,body.tsm-nav-web .bodylinewidth,body.tsm-nav-web .container_IE{background-color:transparent!important;background-image:none!important;color:#e8f2ff!important}',
  'body.tsm-nav-web .bodyline{background:#0d213f!important;background-image:none!important;border:1px solid #1e4a7a!important;border-radius:14px!important;box-shadow:0 14px 38px rgba(0,0,0,.55)!important;padding:14px!important}',
  'body.tsm-nav-web table.forumline{background:#0d213f!important;border:1px solid #1e4a7a!important;border-radius:12px!important;border-collapse:separate!important;border-spacing:0!important;overflow:hidden}',
  'body.tsm-nav-web td{background-color:#122c52!important;color:#e8f2ff!important;border-color:#1e4a7a!important}',
  'body.tsm-nav-web th,body.tsm-nav-web td.catHead,body.tsm-nav-web td.cat,body.tsm-nav-web td.catLeft,body.tsm-nav-web td.catRight,body.tsm-nav-web td.catBottom{background:linear-gradient(90deg,#0a1931,#16406e)!important;color:#fff!important;border-bottom:2px solid #22d3ee!important;padding:9px 10px!important}',
  'body.tsm-nav-web td.row1,body.tsm-nav-web td.row2,body.tsm-nav-web td.row3,body.tsm-nav-web td.row3Right,body.tsm-nav-web td.spaceRow{background:#122c52!important;color:#e8f2ff!important;border-color:#1e4a7a!important;padding:8px 10px!important}',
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
  '#tsm-nav-toggle{position:fixed;right:14px;bottom:14px;z-index:9999;background:#16406e;color:#fff;border:1px solid #22d3ee;border-radius:999px;padding:8px 16px;font:bold 12px Verdana,Arial,sans-serif;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.4)}',
  '#tsm-nav-toggle:hover{background:#1d5a96}',
  '@media(max-width:760px){body.tsm-nav-web .bodyline{padding:8px!important;border-radius:8px!important}body.tsm-nav-web td.row1,body.tsm-nav-web td.row2,body.tsm-nav-web td.row3{padding:6px!important}}'
  ].join('\n');
  function vista(){try{return localStorage.getItem('tsm-vista')||'web';}catch(e){return 'web';}}
  function esNuevo(img){
    if(!img)return false;
    var t=((img.alt||'')+' '+(img.title||'')).toLowerCase();
    if(/no hay|sin mensajes|ningun|no new/.test(t))return false;
    if(/nuev|new post/.test(t))return true;
    return /folder[_-]?new|new[_-]?post/.test((img.getAttribute('src')||'').toLowerCase());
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
  function aplicar(){
    if(!document.getElementById('tsm-nav-css')){
      var st=document.createElement('style');st.id='tsm-nav-css';st.textContent=CSS;
      (document.head||document.documentElement).appendChild(st);
    }
    var web=vista()!=='foro';
    document.body.classList.toggle('tsm-nav-web',web);
    document.documentElement.classList.toggle('tsm-nav-web',web);
    document.body.classList.add('tsm-nav-'+tipo);
    var b=document.getElementById('tsm-nav-toggle');
    if(!b){
      b=document.createElement('button');b.id='tsm-nav-toggle';b.type='button';
      b.addEventListener('click',function(){
        var w=!document.body.classList.contains('tsm-nav-web');
        document.body.classList.toggle('tsm-nav-web',w);
        document.documentElement.classList.toggle('tsm-nav-web',w);
        b.textContent=w?'Vista foro':'Vista web';
        try{localStorage.setItem('tsm-vista',w?'web':'foro');}catch(e){}
      });
      document.body.appendChild(b);
    }
    b.textContent=web?'Vista foro':'Vista web';
    marcarNuevos();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',aplicar);else aplicar();
})();
