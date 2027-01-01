// TSM portada web (prueba): Vista web/foro + desplegables, escudos,
// iconos SVG por foro, anclas de categoria y menu lateral.
// Pegar en Panel -> Modulos -> Gestion de los codigos Javascript,
// posicion: En el indice. ForoActivo elimina el <script> inline de la
// plantilla pero conserva el onclick del boton: por eso aqui se quita
// el onclick y se engancha el clic siempre (si no, boton muerto).
(function () {
  if(window.__tsmPortadaWeb)return; window.__tsmPortadaWeb=true;
  if(!document.querySelector('meta[name="viewport"]')){var vm=document.createElement('meta');vm.name='viewport';vm.content='width=device-width, initial-scale=1';(document.head||document.documentElement).appendChild(vm);}
  var ICONOS = {"Comunicados": ["#16406e", "<svg viewBox='0 0 64 64' role='img' aria-label='Comunicados'><path d=\"M10 38V26l34-14v40L10 38z\" fill=\"#f59e0b\"/><path d=\"M44 12v40l6-4V16z\" fill=\"#fbbf24\"/><rect x=\"14\" y=\"38\" width=\"8\" height=\"14\" rx=\"3\" fill=\"#38bdf8\"/><path d=\"M54 24c3 3 3 13 0 16\" stroke=\"#fff\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/></svg>"], "Normas": ["#0b3b4a", "<svg viewBox='0 0 64 64' role='img' aria-label='Normas'><path d=\"M14 10h36v44H14z\" fill=\"#38bdf8\"/><path d=\"M20 10v44\" stroke=\"#0a1931\" stroke-width=\"4\"/><path d=\"M27 22h16M27 30h16M27 38h10\" stroke=\"#fff\" stroke-width=\"4\" stroke-linecap=\"round\"/></svg>"], "Elecci\u00f3n de equipos": ["#14532d", "<svg viewBox='0 0 64 64' role='img' aria-label='Elecci\u00f3n de equipos'><path d=\"M22 10l10 6 10-6 12 12-10 6v26H20V28L10 22z\" fill=\"#22c55e\"/><circle cx=\"32\" cy=\"38\" r=\"8\" fill=\"#fff\"/><path d=\"M32 32l4 4-2 6h-4l-2-6z\" fill=\"#0a1931\"/></svg>"], "Presentaciones": ["#312e81", "<svg viewBox='0 0 64 64' role='img' aria-label='Presentaciones'><rect x=\"8\" y=\"14\" width=\"48\" height=\"36\" rx=\"6\" fill=\"#f8fafc\"/><circle cx=\"22\" cy=\"30\" r=\"7\" fill=\"#38bdf8\"/><path d=\"M12 46c3-7 17-7 20 0\" fill=\"#16406e\"/><path d=\"M38 26h12M38 34h12M38 42h8\" stroke=\"#94a3b8\" stroke-width=\"4\" stroke-linecap=\"round\"/></svg>"], "Debates": ["#4a2c0a", "<svg viewBox='0 0 64 64' role='img' aria-label='Debates'><rect x=\"8\" y=\"12\" width=\"34\" height=\"24\" rx=\"8\" fill=\"#38bdf8\"/><path d=\"M16 36l-2 12 14-12\" fill=\"#38bdf8\"/><rect x=\"26\" y=\"30\" width=\"30\" height=\"20\" rx=\"7\" fill=\"#f59e0b\"/><circle cx=\"35\" cy=\"40\" r=\"2.5\" fill=\"#fff\"/><circle cx=\"42\" cy=\"40\" r=\"2.5\" fill=\"#fff\"/><circle cx=\"49\" cy=\"40\" r=\"2.5\" fill=\"#fff\"/></svg>"], "Primera Divisi\u00f3n": ["#4a3503", "<svg viewBox='0 0 64 64' role='img' aria-label='Primera Divisi\u00f3n'><path d=\"M10 44l-4-26 16 12L32 12l10 18 16-12-4 26z\" fill=\"#fbbf24\"/><rect x=\"10\" y=\"46\" width=\"44\" height=\"7\" rx=\"3\" fill=\"#f59e0b\"/><circle cx=\"32\" cy=\"36\" r=\"5\" fill=\"#ef4444\"/></svg>"], "Segunda Divisi\u00f3n": ["#1e3a5f", "<svg viewBox='0 0 64 64' role='img' aria-label='Segunda Divisi\u00f3n'><path d=\"M22 6l10 18L42 6h10L38 32H26L12 6z\" fill=\"#38bdf8\"/><circle cx=\"32\" cy=\"42\" r=\"15\" fill=\"#cbd5e1\"/><circle cx=\"32\" cy=\"42\" r=\"10\" fill=\"#e2e8f0\"/><path d=\"M32 35l2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z\" fill=\"#64748b\"/></svg>"], "Superliga de las Am\u00e9ricas": ["#083344", "<svg viewBox='0 0 64 64' role='img' aria-label='Superliga de las Am\u00e9ricas'><circle cx=\"32\" cy=\"32\" r=\"24\" fill=\"#0ea5e9\"/><path d=\"M18 20c8-4 14 2 12 8-2 5-10 3-13 9-2 5 3 9 8 12-9-3-15-10-15-17 0-5 3-9 8-12z\" fill=\"#22c55e\"/><path d=\"M38 16c7 1 12 6 14 12-6 2-10-1-13-5-2-3-2-6-1-7zM36 42c5-2 11 1 12 6-5 4-11 5-16 3 0-4 1-7 4-9z\" fill=\"#16a34a\"/></svg>"], "Copas": ["#4a3503", "<svg viewBox='0 0 64 64' role='img' aria-label='Copas'><path d=\"M18 8h28v14c0 10-6 16-14 16S18 32 18 22z\" fill=\"#fbbf24\"/><path d=\"M18 14H8c0 12 6 18 14 18M46 14h10c0 12-6 18-14 18\" stroke=\"#f59e0b\" stroke-width=\"6\" fill=\"none\"/><rect x=\"28\" y=\"38\" width=\"8\" height=\"10\" fill=\"#f59e0b\"/><rect x=\"18\" y=\"50\" width=\"28\" height=\"6\" rx=\"3\" fill=\"#92400e\"/><path d=\"M32 15l2 4.5 5 .7-3.6 3.4.9 5-4.3-2.4-4.3 2.4.9-5L25 20.2l5-.7z\" fill=\"#fff\"/></svg>"], "Competiciones Europeas": ["#172554", "<svg viewBox='0 0 64 64' role='img' aria-label='Competiciones Europeas'><circle cx=\"32\" cy=\"32\" r=\"24\" fill=\"#1e3a8a\"/><g fill=\"#fbbf24\"><path d=\"M32 12l2 4 4.5.6-3.2 3.1.8 4.4-4.1-2.2-4.1 2.2.8-4.4-3.2-3.1L30 16z\"/><path d=\"M14 30l1.6 3.2 3.6.5-2.6 2.5.6 3.5-3.2-1.7-3.2 1.7.6-3.5-2.6-2.5 3.6-.5z\"/><path d=\"M50 30l1.6 3.2 3.6.5-2.6 2.5.6 3.5-3.2-1.7-3.2 1.7.6-3.5-2.6-2.5 3.6-.5z\"/><path d=\"M22 46l1.6 3.2 3.6.5-2.6 2.5.6 3.5-3.2-1.7-3.2 1.7.6-3.5-2.6-2.5 3.6-.5z\"/><path d=\"M42 46l1.6 3.2 3.6.5-2.6 2.5.6 3.5-3.2-1.7-3.2 1.7.6-3.5-2.6-2.5 3.6-.5z\"/></g></svg>"], "Copas Continentales Americanas": ["#431407", "<svg viewBox='0 0 64 64' role='img' aria-label='Copas Continentales Americanas'><circle cx=\"32\" cy=\"32\" r=\"13\" fill=\"#fbbf24\"/><g stroke=\"#f59e0b\" stroke-width=\"5\" stroke-linecap=\"round\"><path d=\"M32 6v8M32 50v8M6 32h8M50 32h8M13 13l6 6M45 45l6 6M51 13l-6 6M19 45l-6 6\"/></g><circle cx=\"27\" cy=\"30\" r=\"2\" fill=\"#92400e\"/><circle cx=\"37\" cy=\"30\" r=\"2\" fill=\"#92400e\"/><path d=\"M26 37c4 3 8 3 12 0\" stroke=\"#92400e\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/></svg>"], "Amistosos": ["#3b1032", "<svg viewBox='0 0 64 64' role='img' aria-label='Amistosos'><path d=\"M16 14l7 4 7-4 8 8-7 4v24H16V26L9 22z\" fill=\"#38bdf8\"/><path d=\"M38 14l7 4 7-4 8 8-7 4v24H38V26l-7-4z\" fill=\"#f472b6\" opacity=\".92\"/></svg>"], "Torneos de Selecciones": ["#450a0a", "<svg viewBox='0 0 64 64' role='img' aria-label='Torneos de Selecciones'><rect x=\"14\" y=\"6\" width=\"5\" height=\"52\" rx=\"2\" fill=\"#cbd5e1\"/><path d=\"M19 8c10-5 18 5 30 0v22c-12 5-20-5-30 0z\" fill=\"#ef4444\"/><circle cx=\"34\" cy=\"19\" r=\"6\" fill=\"#fff\"/><path d=\"M34 15l1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4z\" fill=\"#f59e0b\"/></svg>"], "Mercado de Fichajes": ["#14532d", "<svg viewBox='0 0 64 64' role='img' aria-label='Mercado de Fichajes'><path d=\"M10 10h24l20 20-24 24L10 34z\" fill=\"#22c55e\"/><circle cx=\"21\" cy=\"21\" r=\"5\" fill=\"#fff\"/><path d=\"M28 42l14-14M42 28v10M42 28H32\" stroke=\"#fff\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"], "Confirmaciones Oficiales": ["#052e16", "<svg viewBox='0 0 64 64' role='img' aria-label='Confirmaciones Oficiales'><circle cx=\"32\" cy=\"28\" r=\"20\" fill=\"#22c55e\"/><path d=\"M21 28l8 8 15-16\" stroke=\"#fff\" stroke-width=\"6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M22 44l-5 14 15-7 15 7-5-14\" fill=\"#f59e0b\"/></svg>"], "Gestiones": ["#1e293b", "<svg viewBox='0 0 64 64' role='img' aria-label='Gestiones'><g stroke=\"#e2e8f0\" stroke-width=\"5\" stroke-linecap=\"round\"><path d=\"M12 18h40M12 32h40M12 46h40\"/></g><circle cx=\"24\" cy=\"18\" r=\"7\" fill=\"#38bdf8\"/><circle cx=\"42\" cy=\"32\" r=\"7\" fill=\"#f59e0b\"/><circle cx=\"20\" cy=\"46\" r=\"7\" fill=\"#22c55e\"/></svg>"], "Econom\u00eda": ["#422006", "<svg viewBox='0 0 64 64' role='img' aria-label='Econom\u00eda'><circle cx=\"24\" cy=\"40\" r=\"15\" fill=\"#fbbf24\"/><circle cx=\"42\" cy=\"28\" r=\"15\" fill=\"#f59e0b\"/><text x=\"42\" y=\"35\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"900\" fill=\"#fff\">\u20ac</text><path d=\"M10 56l14-10 10 6 20-16\" stroke=\"#22c55e\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/></svg>"], "Zona Club": ["#0c2d48", "<svg viewBox='0 0 64 64' role='img' aria-label='Zona Club'><path d=\"M8 30L32 10l24 20v24H40V40H24v14H8z\" fill=\"#38bdf8\"/><path d=\"M32 22l8 3v8c0 6-4 9-8 11-4-2-8-5-8-11v-8z\" fill=\"#fff\"/></svg>"], "Quinielas": ["#164e2e", "<svg viewBox='0 0 64 64' role='img' aria-label='Quinielas'><path d=\"M8 18h48v10a6 6 0 000 12v10H8V40a6 6 0 000-12z\" fill=\"#f8fafc\"/><path d=\"M40 18v32\" stroke=\"#cbd5e1\" stroke-width=\"3\" stroke-dasharray=\"4 4\"/><text x=\"24\" y=\"40\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"900\" fill=\"#16406e\">1X2</text><circle cx=\"48\" cy=\"34\" r=\"6\" fill=\"#22c55e\"/></svg>"], "Peri\u00f3dico de TSM": ["#334155", "<svg viewBox='0 0 64 64' role='img' aria-label='Peri\u00f3dico de TSM'><rect x=\"10\" y=\"12\" width=\"38\" height=\"42\" rx=\"4\" fill=\"#f8fafc\"/><path d=\"M48 20h6v30a6 6 0 01-6 6\" fill=\"#cbd5e1\"/><rect x=\"16\" y=\"18\" width=\"26\" height=\"8\" fill=\"#16406e\"/><path d=\"M16 34h26M16 42h26M16 50h16\" stroke=\"#94a3b8\" stroke-width=\"4\" stroke-linecap=\"round\"/></svg>"], "F\u00fatbol": ["#14532d", "<svg viewBox='0 0 64 64' role='img' aria-label='F\u00fatbol'><circle cx=\"32\" cy=\"32\" r=\"24\" fill=\"#fff\"/><path d=\"M32 20l9 7-3.5 11h-11L23 27z\" fill=\"#0a1931\"/><path d=\"M32 20V8M41 27l11-4M37.5 38l7 9M26.5 38l-7 9M23 27L12 23\" stroke=\"#0a1931\" stroke-width=\"3\"/></svg>"], "Off-Topic": ["#431407", "<svg viewBox='0 0 64 64' role='img' aria-label='Off-Topic'><path d=\"M12 24h34v18a12 12 0 01-12 12h-10A12 12 0 0112 42z\" fill=\"#f59e0b\"/><path d=\"M46 28h4a8 8 0 010 16h-5\" stroke=\"#f59e0b\" stroke-width=\"6\" fill=\"none\"/><path d=\"M22 8c-3 4 3 6 0 10M34 8c-3 4 3 6 0 10\" stroke=\"#bae6fd\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/></svg>"], "Juegos": ["#450a0a", "<svg viewBox='0 0 64 64' role='img' aria-label='Juegos'><rect x=\"10\" y=\"10\" width=\"44\" height=\"44\" rx=\"10\" fill=\"#ef4444\"/><g fill=\"#fff\"><circle cx=\"22\" cy=\"22\" r=\"5\"/><circle cx=\"42\" cy=\"22\" r=\"5\"/><circle cx=\"32\" cy=\"32\" r=\"5\"/><circle cx=\"22\" cy=\"42\" r=\"5\"/><circle cx=\"42\" cy=\"42\" r=\"5\"/></g></svg>"], "Webs Amigas": ["#0a1931", "<svg viewBox='0 0 64 64' role='img' aria-label='Webs Amigas'><circle cx=\"32\" cy=\"32\" r=\"24\" fill=\"#16406e\"/><ellipse cx=\"32\" cy=\"32\" rx=\"11\" ry=\"24\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\"/><path d=\"M8 32h48M13 18h38M13 46h38\" stroke=\"#38bdf8\" stroke-width=\"4\"/></svg>"], "Papelera": ["#422006", "<svg viewBox='0 0 64 64' role='img' aria-label='Papelera'><rect x=\"10\" y=\"16\" width=\"44\" height=\"12\" rx=\"3\" fill=\"#f59e0b\"/><path d=\"M14 28h36v26H14z\" fill=\"#fbbf24\"/><rect x=\"25\" y=\"36\" width=\"14\" height=\"6\" rx=\"3\" fill=\"#92400e\"/></svg>"], "Staff": ["#1e293b", "<svg viewBox='0 0 64 64' role='img' aria-label='Staff'><path d=\"M32 8l4 8 9-3 2 9 9 2-3 9 7 6-7 6 3 9-9 2-2 9-9-3-4 8-4-8-9 3-2-9-9-2 3-9-7-6 7-6-3-9 9-2 2-9 9 3z\" fill=\"#94a3b8\" transform=\"scale(.92) translate(3 3)\"/><circle cx=\"32\" cy=\"32\" r=\"11\" fill=\"#0a1931\"/><circle cx=\"32\" cy=\"32\" r=\"6\" fill=\"#38bdf8\"/></svg>"], "TSM TV": ["#111827", "<svg viewBox='0 0 64 64' role='img' aria-label='TSM TV'><rect x=\"8\" y=\"16\" width=\"48\" height=\"34\" rx=\"6\" fill=\"#0f172a\" stroke=\"#38bdf8\" stroke-width=\"4\"/><path d=\"M27 25l14 8-14 8z\" fill=\"#ef4444\"/><path d=\"M22 8l10 8 10-8\" stroke=\"#cbd5e1\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M22 56h20\" stroke=\"#cbd5e1\" stroke-width=\"5\" stroke-linecap=\"round\"/></svg>"], "\u00c1rea 51": ["#052e2b", "<svg viewBox='0 0 64 64' role='img' aria-label='\u00c1rea 51'><ellipse cx=\"32\" cy=\"38\" rx=\"26\" ry=\"10\" fill=\"#94a3b8\"/><path d=\"M18 36a14 12 0 0128 0z\" fill=\"#38bdf8\"/><circle cx=\"32\" cy=\"26\" r=\"5\" fill=\"#22c55e\"/><g fill=\"#fbbf24\"><circle cx=\"18\" cy=\"40\" r=\"3\"/><circle cx=\"32\" cy=\"43\" r=\"3\"/><circle cx=\"46\" cy=\"40\" r=\"3\"/></g><path d=\"M24 50l-4 8M40 50l4 8\" stroke=\"#22d3ee\" stroke-width=\"4\" stroke-linecap=\"round\"/></svg>"], "Primera": ["#4a3503", "<svg viewBox='0 0 64 64' role='img' aria-label='Primera Divisi\u00f3n'><path d=\"M10 44l-4-26 16 12L32 12l10 18 16-12-4 26z\" fill=\"#fbbf24\"/><rect x=\"10\" y=\"46\" width=\"44\" height=\"7\" rx=\"3\" fill=\"#f59e0b\"/><circle cx=\"32\" cy=\"36\" r=\"5\" fill=\"#ef4444\"/></svg>"], "Segunda": ["#1e3a5f", "<svg viewBox='0 0 64 64' role='img' aria-label='Segunda Divisi\u00f3n'><path d=\"M22 6l10 18L42 6h10L38 32H26L12 6z\" fill=\"#38bdf8\"/><circle cx=\"32\" cy=\"42\" r=\"15\" fill=\"#cbd5e1\"/><circle cx=\"32\" cy=\"42\" r=\"10\" fill=\"#e2e8f0\"/><path d=\"M32 35l2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z\" fill=\"#64748b\"/></svg>"], "Superliga": ["#083344", "<svg viewBox='0 0 64 64' role='img' aria-label='Superliga de las Am\u00e9ricas'><circle cx=\"32\" cy=\"32\" r=\"24\" fill=\"#0ea5e9\"/><path d=\"M18 20c8-4 14 2 12 8-2 5-10 3-13 9-2 5 3 9 8 12-9-3-15-10-15-17 0-5 3-9 8-12z\" fill=\"#22c55e\"/><path d=\"M38 16c7 1 12 6 14 12-6 2-10-1-13-5-2-3-2-6-1-7zM36 42c5-2 11 1 12 6-5 4-11 5-16 3 0-4 1-7 4-9z\" fill=\"#16a34a\"/></svg>"], "Copas Europeas": ["#172554", "<svg viewBox='0 0 64 64' role='img' aria-label='Competiciones Europeas'><circle cx=\"32\" cy=\"32\" r=\"24\" fill=\"#1e3a8a\"/><g fill=\"#fbbf24\"><path d=\"M32 12l2 4 4.5.6-3.2 3.1.8 4.4-4.1-2.2-4.1 2.2.8-4.4-3.2-3.1L30 16z\"/><path d=\"M14 30l1.6 3.2 3.6.5-2.6 2.5.6 3.5-3.2-1.7-3.2 1.7.6-3.5-2.6-2.5 3.6-.5z\"/><path d=\"M50 30l1.6 3.2 3.6.5-2.6 2.5.6 3.5-3.2-1.7-3.2 1.7.6-3.5-2.6-2.5 3.6-.5z\"/><path d=\"M22 46l1.6 3.2 3.6.5-2.6 2.5.6 3.5-3.2-1.7-3.2 1.7.6-3.5-2.6-2.5 3.6-.5z\"/><path d=\"M42 46l1.6 3.2 3.6.5-2.6 2.5.6 3.5-3.2-1.7-3.2 1.7.6-3.5-2.6-2.5 3.6-.5z\"/></g></svg>"], "Peri\u00f3dico": ["#334155", "<svg viewBox='0 0 64 64' role='img' aria-label='Peri\u00f3dico de TSM'><rect x=\"10\" y=\"12\" width=\"38\" height=\"42\" rx=\"4\" fill=\"#f8fafc\"/><path d=\"M48 20h6v30a6 6 0 01-6 6\" fill=\"#cbd5e1\"/><rect x=\"16\" y=\"18\" width=\"26\" height=\"8\" fill=\"#16406e\"/><path d=\"M16 34h26M16 42h26M16 50h16\" stroke=\"#94a3b8\" stroke-width=\"4\" stroke-linecap=\"round\"/></svg>"]};
  function slug(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');}
  // Iconos: busqueda por nombre normalizado (sin acentos/mayusculas ni
  // espacios de mas), alias de nombres reales/variantes y, si aun asi
  // no hay icono propio, uno generico de balon: nunca una tarjeta sin
  // icono (la carpeta nativa esta oculta en Vista web).
  var ICONOS_SLUG={}; Object.keys(ICONOS).forEach(function(k){ICONOS_SLUG[slug(k)]=ICONOS[k];});
  var ALIAS_ICONO={'superliga-americana':'Superliga de las Am\u00e9ricas','superliga-de-america':'Superliga de las Am\u00e9ricas','copa-tsm':'Copas','copa-total':'Copas','champions-league':'Competiciones Europeas','uefa-champions-league':'Competiciones Europeas','europa-league':'Competiciones Europeas','uefa-europa-league':'Competiciones Europeas','conference-league':'Competiciones Europeas','libertadores':'Copas Continentales Americanas','copa-libertadores':'Copas Continentales Americanas','copa-americana':'Copas Continentales Americanas','diseno-grafico':'Off-Topic','mundial-2014':'Torneos de Selecciones','amistosos-selecciones':'Amistosos','copa-mundial-tsm':'Torneos de Selecciones','revista':'Peri\u00f3dico de TSM','revista-de-tsm':'Peri\u00f3dico de TSM','la-revista-de-tsm':'Peri\u00f3dico de TSM','mercado':'Mercado de Fichajes','confirmaciones':'Confirmaciones Oficiales','area-privada':'Staff'};
  function iconoDe(nombre){
    var k=slug(nombre||'');
    if(ICONOS_SLUG[k])return ICONOS_SLUG[k];
    if(ALIAS_ICONO[k]&&ICONOS[ALIAS_ICONO[k]])return ICONOS[ALIAS_ICONO[k]];
    return ICONOS['F\u00fatbol'];
  }
  // Mensajes nuevos segun la carpeta nativa. OJO: el alt de "sin
  // novedades" tambien contiene "nuevos" ("No hay nuevos mensajes"),
  // asi que la negacion se descarta antes de buscar el positivo.
  function esNuevo(img){
    if(!img)return false;
    var t=((img.alt||'')+' '+(img.title||'')).toLowerCase();
    if(/no hay|sin mensajes|ning[u\u00fa]n|no new/.test(t))return false;
    if(/nuev|new post/.test(t))return true;
    var src=(img.getAttribute('src')||'').toLowerCase();
    return /folder[_-]?new|new[_-]?post/.test(src);
  }
  window.tsmSwitchShields = function (region) {
    var e=document.querySelector('.tsm-shields-europa'),a=document.querySelector('.tsm-shields-america');
    var te=document.getElementById('tsm-tab-europa'),ta=document.getElementById('tsm-tab-america');
    if(!e||!a)return;
    e.hidden = region!=='europa'; a.hidden = region!=='america';
    if(te)te.classList.toggle('tsm-on',region==='europa');
    if(ta)ta.classList.toggle('tsm-on',region==='america');
  };

  // Cabecera nativa de Foroactivo (logo Foroactivo.com, titulo del
  // foro de pruebas, descripcion y enlaces clasicos Indice/
  // Calendario/FAQ/Buscar/... de la captura de Gary): se marca para
  // ocultarla SOLO en Vista web. En Vista foro vuelve tal cual,
  // original exacto. No se borra nada del DOM: sesion, MP y
  // permisos nativos siguen intactos.
  function marcarCabeceraNativa(){
    var candidatos=document.querySelectorAll('#i_logo,.maintitle,a.mainmenu,img[alt*="Foroactivo"],img[src*="foroactivo"]');
    candidatos.forEach(function(el){
      if(el.closest&&el.closest('.tsm-portada'))return;
      var nodo=el;
      // Subir a la tabla/tr de cabecera mas cercana que no contenga
      // la portada ni la tabla de foros.
      while(nodo&&nodo!==document.body){
        var tag=(nodo.tagName||'').toLowerCase();
        if((tag==='table'||tag==='tr'||tag==='div')&&!(nodo.querySelector&&nodo.querySelector('.tsm-portada,table.tsm-index,.forumline'))){
          nodo.classList.add('tsm-native-header');
          if(tag==='table')break;
        }
        nodo=nodo.parentElement;
      }
      el.classList.add('tsm-native-header');
    });
  }
  function sincronizarCabeceraNativa(web){
    marcarCabeceraNativa();
    if(document.body)document.body.classList.toggle('tsm-ocultar-cabecera-nativa',!!web);
  }
  function sincronizarSelector(web){
    var p=document.getElementById('tsm-portada'),b=document.getElementById('tsm-toggle');
    if(!p||!b||!b.parentElement)return;
    var nav=p.querySelector('.tsm-nav');
    if(web&&nav){if(b.parentElement.parentElement!==nav)nav.appendChild(b.parentElement);}
    else if(b.parentElement.parentElement!==p){p.insertBefore(b.parentElement,p.firstChild);}
    b.hidden=false;b.removeAttribute('aria-hidden');
    b.parentElement.hidden=false;b.parentElement.removeAttribute('aria-hidden');
  }
  // Clic delegado en captura: funciona aunque el boton se mueva
  // entre barra/portada o la plantilla instalada lo reemplace.
  if(!document._tsmVistaDelegada){document._tsmVistaDelegada=true;
    document.addEventListener('click',function(ev){
      var b=ev.target.closest?ev.target.closest('#tsm-toggle'):null;
      if(!b)return;
      var p=document.getElementById('tsm-portada');if(!p)return;
      ev.preventDefault();ev.stopPropagation();
      var w=p.classList.toggle('vista-web');
      sincronizarCabeceraNativa(w);
      p.querySelectorAll(':scope > .tsm-stats, :scope > .tsm-legend, .tsm-index-top, :scope > .tsm-admin-msg, .tsm-login-header, .tsm-login-footer, :scope > .tsm-native-links, .tsm-forum-images').forEach(function(el){
        if(w){el.hidden=true;el.setAttribute('aria-hidden','true');el.style.setProperty('display','none','important');el.style.setProperty('visibility','hidden','important');}
        else{el.hidden=false;el.removeAttribute('aria-hidden');el.style.removeProperty('display');el.style.removeProperty('visibility');}
      });
      if(!w){var tip=p.querySelector(':scope > .tsm-tooltip');if(tip)tip.classList.remove('tsm-show');}
      sincronizarSelector(w);
      b.textContent=w?'Vista foro':'Vista web';
      try{localStorage.setItem('tsm-vista',w?'web':'foro');}catch(e){}
    },true);}
  function aplicar() {
    var p=document.getElementById('tsm-portada'),b=document.getElementById('tsm-toggle');
    if(!p||!b)return false;
    var v='web'; try{v=localStorage.getItem('tsm-vista')||'web';}catch(e){}
    document.documentElement.classList.add('tsm-cesped');
    if(document.body)document.body.classList.add('tsm-cesped');
    p.classList.toggle('vista-web',v!=='foro');
    sincronizarCabeceraNativa(v!=='foro');
    b.textContent = v==='foro' ? 'Vista web' : 'Vista foro';
    sincronizarSelector(v!=='foro');
    // El selector nunca debe quedar oculto en la portada: se limpia
    // cualquier hidden/estilo inline que lo tape (el CSS de la
    // plantilla ya lo fija abajo a la derecha con z-index alto).
    b.hidden=false; b.removeAttribute('aria-hidden');
    b.style.removeProperty('display'); b.style.removeProperty('visibility'); b.style.removeProperty('opacity');
    if(b.parentElement){b.parentElement.hidden=false;b.parentElement.removeAttribute('aria-hidden');b.parentElement.style.removeProperty('display');b.parentElement.style.removeProperty('visibility');b.parentElement.style.removeProperty('opacity');}
    // Segunda barrera (ademas del CSS): el texto nativo de cifras y la
    // leyenda no deben verse dentro/junto a los 4 recuadros en Vista
    // web. Se ocultan con estilo inline !important y se restauran tal
    // cual en Vista foro; el DOM se conserva para leer las cifras.
    function sincronizarNativo(){
      var web=p.classList.contains('vista-web');
      p.querySelectorAll(':scope > .tsm-stats, :scope > .tsm-legend, .tsm-index-top, :scope > .tsm-admin-msg, .tsm-login-header, .tsm-login-footer, :scope > .tsm-native-links, .tsm-forum-images').forEach(function(el){
        if(web){
          el.hidden=true;
          el.setAttribute('aria-hidden','true');
          el.style.setProperty('display','none','important');
          el.style.setProperty('visibility','hidden','important');
        }else{
          el.hidden=false;
          el.removeAttribute('aria-hidden');
          el.style.removeProperty('display');
          el.style.removeProperty('visibility');
        }
      });
    }
    sincronizarNativo();

    if(!document.getElementById('tsm-pulidos-gary-20261229')){var gst=document.createElement('style');gst.id='tsm-pulidos-gary-20261229';gst.textContent='\n/* Pulidos Gary capturas 29/12/2026: Buscar neutro con lupa,\n   submenus y Presupuesto planos como TSM, sin recuadros redondos.\n   Fondo de cesped intacto. */\n.tsm-portada.vista-web .tsm-sidebar a.tsm-side-recent,.tsm-portada.vista-web .tsm-sidebar a.tsm-side-activity{background:#16406e!important;color:#fff!important;border:1px solid #1e4a7a!important;box-shadow:none!important}\n.tsm-portada.vista-web .tsm-sidebar a.tsm-side-recent:hover,.tsm-portada.vista-web .tsm-sidebar a.tsm-side-activity:hover{background:#1d5a96!important;color:#fff!important}\n.tsm-portada.vista-web .tsm-side-recent .tsm-search-icon{width:16px;height:16px;flex:0 0 16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;margin-right:7px;vertical-align:-3px}\n.tsm-portada.vista-web .tsm-submenu,#tsm-web-topbar .tsm-submenu{padding:4px!important;background:#0a1931!important;border:1px solid #1e4a7a!important;border-radius:0!important;box-shadow:none!important}\n.tsm-portada.vista-web .tsm-subbtn,#tsm-web-topbar .tsm-subbtn{border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important}\n.tsm-portada.vista-web .tsm-submenu a,#tsm-web-topbar .tsm-submenu a,.tsm-portada.vista-web .tsm-menu.tsm-menu-horizontal a,#tsm-web-topbar .tsm-menu.tsm-menu-horizontal a{border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important}\n.tsm-portada.vista-web .tsm-submenu a:hover,#tsm-web-topbar .tsm-submenu a:hover,.tsm-portada.vista-web .tsm-menu.tsm-menu-horizontal a:hover,#tsm-web-topbar .tsm-menu.tsm-menu-horizontal a:hover{background:#16406e!important}\n@media(max-width:760px){.tsm-portada.vista-web .tsm-submenu,#tsm-web-topbar .tsm-submenu{border-radius:0!important;box-shadow:none!important}}\n';(document.head||document.documentElement).appendChild(gst);}
    var recBuscar=p.querySelector('.tsm-side-recent');if(recBuscar&&recBuscar.textContent.indexOf('Buscar')<0)recBuscar.innerHTML='<svg class="tsm-search-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.8-3.8"></path></svg>Buscar';
    if(!document._tsmDomReady){document._tsmDomReady=true;document.addEventListener('DOMContentLoaded',function(){aplicar();});}
    b.removeAttribute('onclick');
    // Desplegables de la barra (clic; el hover ya va por CSS)
    document.querySelectorAll('.tsm-nav .tsm-dd > button').forEach(function(btn){
      if(btn._tsmDd)return; btn._tsmDd=true;
      btn.addEventListener('click',function(ev){
        ev.stopPropagation();
        var d=btn.parentElement,open=d.classList.contains('tsm-open');
        document.querySelectorAll('.tsm-dd.tsm-open').forEach(function(x){x.classList.remove('tsm-open');});
        if(!open)d.classList.add('tsm-open');
      });
    });
    if(!document._tsmDdClose){document._tsmDdClose=true;
      document.addEventListener('click',function(){
        document.querySelectorAll('.tsm-dd.tsm-open').forEach(function(x){x.classList.remove('tsm-open');});
      });}
    // Filas vacias + subforos internos (Relevito, 27/12/2026):
    // un subforo interno no es una tarjeta propia en Vista web:
    // su fila se oculta y queda como texto discreto dentro de la
    // tarjeta padre. Se detecta porque el padre ya lo enlaza en
    // .tsm-sublinks o, si ForoActivo no pinta esos enlaces, por
    // mayor profundidad (nivel de titulo/celdas de sangria) que
    // las filas principales de su misma tabla. Si el enlace no
    // existe en el padre, se inyecta marcado y Vista foro lo
    // oculta: el original queda exacto. Las filas sin contenido
    // util (catfoot/spaceRow, cabeceras sin titulo, forumrow sin
    // enlace) se marcan para ocultarlas solo en Vista web.
    function rutaForo(a){
      if(!a)return '';
      try{return new URL(a.href,window.location.href).pathname.replace(/\/$/,'');}
      catch(e){return (a.getAttribute('href')||'').split(/[?#]/)[0].replace(/\/$/,'');}
    }
    function clasificarFilasIndice(){
      var filas=Array.prototype.slice.call(document.querySelectorAll('table.tsm-index tr.tsm-forumrow'));
      var porEnlacePadre={}, datos={};
      filas.forEach(function(row){
        var link=row.querySelector('a.forumlink');
        var titulo=row.querySelector('td.tsm-main h2,td.tsm-main h3,td.tsm-main h4,td.tsm-main h5,td.tsm-main h6');
        var nivel=titulo?parseInt(titulo.tagName.slice(1),10):0;
        var sangria=0;
        Array.prototype.forEach.call(row.children,function(td){
          if(td.tagName==='TD'&&!td.classList.contains('tsm-folder')&&!td.classList.contains('tsm-main')&&!td.classList.contains('tsm-topics')&&!td.classList.contains('tsm-posts')&&!td.classList.contains('tsm-last'))sangria++;
        });
        datos[rutaForo(link)]={row:row,link:link,nivel:nivel,sangria:sangria,tabla:row.closest?row.closest('table.tsm-index'):null,padre:null,interno:false};
        row.querySelectorAll('.tsm-sublinks a').forEach(function(a){
          var ruta=rutaForo(a);
          if(ruta&&ruta!==rutaForo(link)&&!porEnlacePadre[ruta])porEnlacePadre[ruta]=row;
        });
      });
      filas.forEach(function(row,idx){
        var link=row.querySelector('a.forumlink'), ruta=rutaForo(link), d=datos[ruta];
        if(!d)return;
        var tabla=d.tabla;
        var hermanas=filas.filter(function(x){return (x.closest?x.closest('table.tsm-index'):null)===tabla;});
        var minNivel=Math.min.apply(null,hermanas.map(function(x){var y=datos[rutaForo(x.querySelector('a.forumlink'))];return y&&y.nivel?y.nivel:99;}));
        var minSangria=Math.min.apply(null,hermanas.map(function(x){var y=datos[rutaForo(x.querySelector('a.forumlink'))];return y?y.sangria:99;}));
        var padre=porEnlacePadre[ruta]||null;
        if(!padre&&(d.nivel>minNivel||d.sangria>minSangria)){
          for(var i=idx-1;i>=0;i--){
            var cand=filas[i], cd=datos[rutaForo(cand.querySelector('a.forumlink'))];
            if(!cd||cd.tabla!==tabla)continue;
            if((d.nivel&&cd.nivel&&cd.nivel<d.nivel)||cd.sangria<d.sangria){padre=cand;break;}
          }
        }
        d.padre=padre; d.interno=!!padre;
        row.classList.toggle('tsm-internal-row',d.interno);
      });
      function padreVisible(row){
        var visto={}, actual=row;
        while(actual){
          var d=datos[rutaForo(actual.querySelector('a.forumlink'))];
          if(!d||!d.interno||!d.padre)return actual===row?null:actual;
          if(visto[rutaForo(actual.querySelector('a.forumlink'))])return null;
          visto[rutaForo(actual.querySelector('a.forumlink'))]=true;
          actual=d.padre;
        }
        return null;
      }
      filas.forEach(function(row){
        var d=datos[rutaForo(row.querySelector('a.forumlink'))];
        if(!d||!d.interno)return;
        var padre=padreVisible(row);
        if(!padre){row.classList.remove('tsm-internal-row');d.interno=false;return;}
        padre.classList.add('tsm-has-internal');
        var ruta=rutaForo(d.link), caja=padre.querySelector('.tsm-sublinks');
        var enlace=null;
        if(caja)caja.querySelectorAll('a').forEach(function(a){if(rutaForo(a)===ruta)enlace=a;});
        if(!enlace){
          var creada=false;
          if(!caja){
            caja=document.createElement('span');
            caja.className='tsm-sublinks tsm-sublinks-injected-container';
            caja.appendChild(document.createTextNode('Subforos: '));
            (padre.querySelector('td.tsm-main')||padre).appendChild(caja);
            creada=true;
          }
          enlace=document.createElement('a');
          enlace.className='tsm-sublinks-injected'+(creada||!caja.querySelector('a')?' tsm-sublinks-injected-first':'');
          enlace.href=d.link.href;
          enlace.textContent=d.link.textContent.replace(/\s+/g,' ').trim();
          caja.appendChild(enlace);
        }
        var img=row.querySelector('td.tsm-folder img');
        if(esNuevo(img)){
          padre.classList.add('tsm-new');
          enlace.classList.add('tsm-sublink-new');
          enlace.title='Mensajes nuevos';
        }
      });
      document.querySelectorAll('table.tsm-index tr').forEach(function(row){
        var vacia=false;
        if(row.classList.contains('tsm-forumrow')){
          var link=row.querySelector('a.forumlink');
          vacia=!link||!link.textContent.replace(/\u00a0/g,' ').trim();
        }else if(row.classList.contains('tsm-cathead')){
          var cat=row.querySelector('a.cattitle,.cattitle');
          vacia=!cat||!cat.textContent.replace(/\u00a0/g,' ').trim();
        }else if(!row.classList.contains('tsm-tablehead')){
          var texto=row.textContent.replace(/\u00a0/g,' ').replace(/[|\u00b7\u2022:;,\.\-\u2013\u2014\/\\()\[\]{}<>]+/g,' ').trim();
          var util=row.querySelector('input,select,textarea,button');
          if(!util)row.querySelectorAll('a[href]').forEach(function(a){
            if(a.textContent.replace(/\u00a0/g,' ').trim()||(a.title||'').trim()||(a.getAttribute('aria-label')||'').trim())util=a;
          });
          var imgUtil=false;
          row.querySelectorAll('img').forEach(function(img){
            var src=(img.getAttribute('src')||'').toLowerCase();
            if(src&&!/spacer|empty\.gif|blank\.gif/.test(src)&&((img.alt||'').trim()||(img.title||'').trim()))imgUtil=true;
          });
          vacia=!texto&&!util&&!imgUtil;
        }
        row.classList.toggle('tsm-empty-row',vacia);
      });
    }
    clasificarFilasIndice();
    // Iconos SVG ilustrativos por foro (sustituyen la carpeta nativa;
    // el puntito verde conserva el aviso de mensajes nuevos)
    document.querySelectorAll('tr.tsm-forumrow').forEach(function(row){
      if(row._tsmIcon||row.querySelector('.tsm-icon')){row._tsmIcon=true;return;}
      var link=row.querySelector('a.forumlink'),cell=row.querySelector('td.tsm-folder');
      if(!link||!cell)return;
      var nombre=link.textContent.replace(/\s+/g,' ').trim(),icono=iconoDe(nombre);
      row._tsmIcon=true;
      var img=cell.querySelector('img');
      var nuevo=esNuevo(img);
      if(nuevo)row.classList.add('tsm-new');
      var span=document.createElement('span');
      span.className='tsm-icon';
      span.setAttribute('role','img'); span.setAttribute('aria-label',nombre);
      /* Foto ilustrativa TSM 140x50 de la descripcion nativa (Gary,
         26/12/2026): sustituye al SVG en la tarjeta, escalada por
         CSS a 126x45 (misma proporcion 2,8:1, sin deformar y sin
         agrandar la tarjeta). Si el subforo no tiene foto en su
         descripcion, se conserva el SVG como respaldo. La foto
         nativa sigue en el DOM: Vista foro la muestra original. */
      var desc=row.querySelector('.tsm-desc');
      var foto=desc?desc.querySelector('img'):null;
      if(foto&&(foto.getAttribute('src')||'')){
        span.classList.add('tsm-icon-photo');
        var clon=document.createElement('img');
        clon.className='tsm-photo'; clon.src=foto.getAttribute('src');
        clon.alt=''; clon.loading='lazy';
        span.appendChild(clon);
        if(nuevo){var punto=document.createElement('span');punto.className='tsm-dot';punto.title='Mensajes nuevos';span.appendChild(punto);}
      }else{
        span.style.background=icono[0];
        span.innerHTML=icono[1]+(nuevo?'<span class="tsm-dot" title="Mensajes nuevos"></span>':'');
      }
      cell.appendChild(span); /* la img nativa se conserva: Vista foro la muestra y oculta el icono */
    });
    // Anclas de categoria para el menu lateral + cifras
    document.querySelectorAll('tr.tsm-cathead').forEach(function(row){
      var a=row.querySelector('a.cattitle');
      if(a&&!row.id)row.id='tsm-'+slug(a.textContent.trim());
    });
    // Enlaces de la barra superior en ventana nueva, salvo Iniciar
    // sesion y Registrarse (Gary). Refuerzo JS por si la plantilla
    // pierde algun target al pegarse.
    document.querySelectorAll('.tsm-nav a').forEach(function(a){
      if(a.classList.contains('tsm-login')||a.classList.contains('tsm-register'))return;
      a.target='_blank';
      if((' '+(a.rel||'')+' ').indexOf(' noopener ')<0)a.rel=((a.rel||'')+' noopener').trim();
    });
    // Scroll del lateral: el titulo de la seccion debe quedar visible
    // entero bajo la toolbar de ForoActivo, sin quitarla. Con 72px
    // aun quedaba ligeramente cortado, asi que se mide la altura real
    // de la toolbar fija (#fa_toolbar) y se deja un margen amplio:
    // como minimo 110px, o el borde inferior de la toolbar + 28px.
    function margenToolbar(){
      var margen=110;
      document.querySelectorAll('#fa_toolbar,.fa_toolbar').forEach(function(el){
        var r=el.getBoundingClientRect(),pos='';
        try{pos=getComputedStyle(el).position;}catch(e){}
        if((pos==='fixed'||pos==='sticky')&&r.height>0&&r.top<=2){
          margen=Math.max(margen,Math.ceil(r.bottom)+28);
        }
      });
      return margen;
    }
    document.querySelectorAll('.tsm-sidebar a[href^="#tsm-"]').forEach(function(a){
      if(a._tsmScroll)return; a._tsmScroll=true;
      a.addEventListener('click',function(ev){
        var destino=document.getElementById(a.getAttribute('href').slice(1));
        if(!destino)return;
        ev.preventDefault();
        var y=destino.getBoundingClientRect().top+window.pageYOffset-margenToolbar();
        window.scrollTo({top:Math.max(0,y),behavior:'smooth'});
        try{history.replaceState(null,'',a.getAttribute('href'));}catch(e){}
      });
    });
    // Puntito verde en el lateral: si algun subforo de la seccion tiene
    // mensajes nuevos, punto junto al nombre con title "Mensajes
    // nuevos" (tooltip al pasar el cursor). Se recorre en orden del
    // documento: cada foro cuenta para la ultima seccion conocida del
    // lateral, asi las subcategorias suman a su seccion principal.
    var enlaces={};
    document.querySelectorAll('.tsm-sidebar a[href^="#tsm-"]').forEach(function(a){
      enlaces[a.getAttribute('href').slice(1)]=a;
      var viejo=a.querySelector('.tsm-side-dot');
      if(viejo)viejo.parentNode.removeChild(viejo);
      a.classList.remove('tsm-has-new');
    });
    var seccion=null;
    document.querySelectorAll('tr.tsm-cathead,tr.tsm-forumrow').forEach(function(row){
      if(row.classList.contains('tsm-cathead')){
        if(enlaces[row.id])seccion=row.id;
        return;
      }
      var img=row.querySelector('td.tsm-folder img');
      var hayNuevo=esNuevo(img)||!!row.querySelector('.tsm-icon .tsm-dot,.tsm-sublink-new')||(row.classList.contains('tsm-has-internal')&&row.classList.contains('tsm-new'));
      row.classList.toggle('tsm-new',hayNuevo);
      if(!seccion||!hayNuevo)return;
      var enlace=enlaces[seccion];
      if(!enlace||enlace.querySelector('.tsm-side-dot'))return;
      var punto=document.createElement('span');
      punto.className='tsm-side-dot';
      punto.title='Mensajes nuevos';
      punto.setAttribute('role','img');
      punto.setAttribute('aria-label','Mensajes nuevos');
      enlace.appendChild(punto);
      enlace.classList.add('tsm-has-new');
    });

    // Subforos internos de la tarjeta: la etiqueta nativa y las
    // comas separadoras se envuelven en spans para que el CSS de
    // Vista web las trate (titulo pequeno + pastillas, sin comas).
    // El DOM conserva todo el texto: Vista foro lo muestra original.
    document.querySelectorAll('.tsm-sublinks').forEach(function(caja){
      if(caja._tsmSublinks)return; caja._tsmSublinks=true;
      Array.prototype.slice.call(caja.childNodes).forEach(function(nodo){
        if(nodo.nodeType!==3||!nodo.textContent.trim())return;
        var span=document.createElement('span');
        var esEtiqueta=!caja.querySelector('a')||nodo===caja.firstChild;
        span.className=esEtiqueta?'tsm-sublinks-label':'tsm-sublinks-sep';
        span.textContent=nodo.textContent;
        caja.replaceChild(span,nodo);
      });
    });
    // Info (i) en la esquina de cada tarjeta: descripcion en tooltip.
    document.querySelectorAll('tr.tsm-forumrow').forEach(function(row){
      if(row._tsmInfo||row.querySelector('.tsm-info')){row._tsmInfo=true;row.classList.add('tsm-has-info');return;}
      row._tsmInfo=true;
      var desc=row.querySelector('.tsm-desc');
      var texto=desc?desc.textContent.replace(/\s+/g,' ').trim():'';
      if(!texto&&desc){var dimg=desc.querySelector('img');if(dimg)texto=(dimg.alt||dimg.title||'').trim();}
      if(!texto)return;
      row.classList.add('tsm-has-info');
      var wrap=document.createElement('span'); wrap.className='tsm-info';
      var btn=document.createElement('button'); btn.type='button'; btn.className='tsm-info-btn';
      btn.textContent='i'; btn.setAttribute('aria-label',texto);
      wrap.appendChild(btn); (row.querySelector('td.tsm-main')||row).appendChild(wrap);
      function mostrar(){
        var tips=p.querySelectorAll(':scope > .tsm-tooltip'),tip=tips[0];
        for(var i=1;i<tips.length;i++)tips[i].parentNode.removeChild(tips[i]);
        if(!tip){tip=document.createElement('div');tip.className='tsm-tooltip';p.appendChild(tip);}
        tip.textContent=texto;
        var r=btn.getBoundingClientRect(),pr=p.getBoundingClientRect();
        var ancho=Math.min(220,Math.max(120,pr.width-16));
        tip.style.width=ancho+'px';
        var left=Math.max(8,Math.min(r.left-pr.left,pr.width-ancho-8));
        tip.style.left=left+'px'; tip.style.top=(r.bottom-pr.top+6)+'px';
        tip.classList.add('tsm-show');
        /* Si no cabe bajo el boton en pantalla, se abre hacia arriba. */
        if(r.bottom+6+tip.offsetHeight>window.innerHeight&&r.top-tip.offsetHeight-6>=0){
          tip.style.top=(r.top-pr.top-tip.offsetHeight-6)+'px';
        }
      }
      function ocultar(){var tip=p.querySelector(':scope > .tsm-tooltip');if(tip)tip.classList.remove('tsm-show');}
      if(!document._tsmTipClose){document._tsmTipClose=true;
        var cerrarTip=function(){var t=p.querySelector(':scope > .tsm-tooltip');if(t)t.classList.remove('tsm-show');};
        window.addEventListener('scroll',cerrarTip,true);
        window.addEventListener('resize',cerrarTip);
        document.addEventListener('keydown',function(ev){if(ev.key==='Escape')cerrarTip();});
      }
      btn.addEventListener('mouseenter',mostrar);
      btn.addEventListener('mouseleave',ocultar);
      wrap.addEventListener('mouseleave',ocultar);
      btn.addEventListener('focus',mostrar);
      btn.addEventListener('blur',ocultar);
      btn.addEventListener('click',function(ev){ev.stopPropagation();mostrar();});
    });
    // Quien esta en linea: 4 recuadros con cifras nativas (sin inventar).
    var statsEl=document.querySelector('.tsm-stats');
    if(statsEl&&!document.querySelector('.tsm-statboxes')){
      var txt=statsEl.textContent.replace(/\s+/g,' ');
      function num(res){for(var i=0;i<res.length;i++){var m=txt.match(res[i]);if(m)return m[1].replace(/[\u00a0 ]/g,'.');}return '\u2014';}
      var N='(\\d{1,3}(?:[.,\\u00a0 ]\\d{3})+|\\d+)',L='l[i\u00ed]nea';
      var mensajes=num([new RegExp('publicad[oa]s?\\b[^0-9]{0,40}?'+N+'\\s+mensajes?','i'),
        new RegExp('total de\\s+'+N+'\\s+mensajes?','i'),
        new RegExp(N+'\\s+mensajes?\\s+publicados?','i'),
        new RegExp('mensajes?\\s+publicados?\\s*[:\\-]?\\s*'+N+'\\b','i')]);
      var usuarios=num([new RegExp('Tenemos\\s+'+N+'\\s+(?:miembros?|usuarios?)\\s+registrados?\\b','i'),
        new RegExp('(?:total de\\s+)?(?:miembros?|usuarios?)\\s+registrados?\\s*[:\\-]?\\s*'+N+'\\b','i'),
        new RegExp(N+'\\s+(?:miembros?|usuarios?)\\s+registrados?\\b','i')]);
      var enlinea=num([new RegExp('(?:En total\\s+)?hay\\s+'+N+'\\s+usuarios?\\s+en '+L+'\\b','i')]);
      var record=num([new RegExp('r[e\u00e9]cord\\b[^0-9]{0,80}?fue de\\s+'+N+'\\b','i'),
        new RegExp('r[e\u00e9]cord\\s+de\\s+usuarios?\\s+en '+L+'\\s+fue de\\s+'+N+'\\b','i'),
        new RegExp('r[e\u00e9]cord[^0-9]{0,60}?'+N+'\\s+usuarios?\\b','i')]);
      var titulo='Cifras'; /* Gary: la seccion se llama Cifras, no "Quien esta en linea" */
      var sec=document.createElement('section'); sec.className='tsm-statboxes'; sec.id='tsm-cifras';
      var h=document.createElement('h2'); h.textContent=titulo; sec.appendChild(h);
      var grid=document.createElement('div'); grid.className='tsm-statgrid';
      [[mensajes,mensajes==='1'?'Mensaje publicado':'Mensajes publicados'],[usuarios,usuarios==='1'?'Usuario registrado':'Usuarios registrados'],['\u25cf '+enlinea,enlinea==='1'?'Usuario en l\u00ednea':'Usuarios en l\u00ednea'],[record,'R\u00e9cord en l\u00ednea']].forEach(function(x){
        var box=document.createElement('div'); box.className='tsm-statbox';
        var n=document.createElement('div'); n.className='tsm-statnum'; n.textContent=x[0];
        var l=document.createElement('div'); l.className='tsm-statlab'; l.textContent=x[1];
        box.appendChild(n); box.appendChild(l); grid.appendChild(box);
      });
      sec.appendChild(grid);
      var extra=document.createElement('div'); extra.className='tsm-statextra';
      var nuevo=txt.match(/El [u\u00fa]ltimo (?:usuario|miembro) registrado es\s+(.+?)(?:En total hay\s+\d|Hay\s+\d|El r[e\u00e9]cord|Usuarios conectados|$)/i);
      var nuevoNombre=nuevo?nuevo[1].trim():'';
      if(nuevoNombre)extra.textContent='\u00daltimo usuario registrado: '+nuevoNombre;
      var nombres=[]; statsEl.querySelectorAll('a[href*="/u"]').forEach(function(a){
        var t=a.textContent.trim(); if(t&&t!==nuevoNombre&&nombres.indexOf(t)<0)nombres.push(t);
      });
      if(nombres.length)extra.textContent+=(extra.textContent?' \u00b7 ':'')+'En l\u00ednea: '+nombres.join(', ');
      if(extra.textContent)sec.appendChild(extra);
      statsEl.parentNode.insertBefore(sec,statsEl);
    }

    // Propuestas Relevito 28/12/2026 noche (2,3,6): mini logo y
    // Mini logo en barra; Mensajes recientes solo en lateral,
    // selector integrado en barra y tarjeta entera clicable.
    var nav=p.querySelector('.tsm-nav');
    // Barra igualada a TSM 29/12/2026 y sin bloques duplicados:
    // una sola barra, Clasificaciones con subopciones Europa/America/
    // Copas, Paginas y Tutorial exactos, Presupuesto con 36 clubes
    // e iconos propios. Normaliza tambien una plantilla instalada
    // anterior sin depender de pegar index_body entero.
    if(nav&&!nav._tsmBarraTsm){nav._tsmBarraTsm=true;
      document.querySelectorAll('#tsm-web-topbar,.tsm-nav').forEach(function(otra){if(otra!==nav)otra.remove();});
      var vistos={};
      nav.querySelectorAll(':scope > a,:scope > .tsm-dd').forEach(function(el){
        var clave=el.textContent.replace(/\s+/g,' ').trim()+'|'+(el.getAttribute('href')||'');
        if(vistos[clave])el.remove();else vistos[clave]=1;
      });
      nav.querySelectorAll('a').forEach(function(a){
        var t=a.textContent.replace(/\s+/g,' ').trim(),h=a.getAttribute('href')||'';
        if(t==='Directorio'||h.indexOf('h37-directory')>=0){a.href='https://alantsm.github.io/directory/';a.textContent='Directorio de herramientas';}
        if(t==='Minijuegos')a.href='https://www.tusoccermanager.com/h56-minigames-html';
        if(t==='Tutorial')a.href='https://www.tusoccermanager.com/h153-tsmtutorial-html';
        if(/Directorio|Minijuegos|Tutorial|Champions League|Europa League|Conference League|Copa Libertadores|Copa Americana|Copa TSM|Copa Total/.test(t)){a.target='_blank';a.rel='noopener';}
      });
      nav.querySelectorAll('.tsm-dd').forEach(function(dd){
        var b=dd.querySelector(':scope > button'),menu=dd.querySelector(':scope > .tsm-menu');if(!b||!menu)return;
        var bt=b.textContent.replace(/\s+/g,' ').trim();
        if(bt.indexOf('Clasificaciones y datos')===0)menu.innerHTML='<a href="https://www.tusoccermanager.com/h100-primeradivision-html" target="_blank" rel="noopener">Primera Divisi&#243;n</a><a href="https://www.tusoccermanager.com/h102-segundadivision-html" target="_blank" rel="noopener">Segunda Divisi&#243;n</a><a href="https://www.tusoccermanager.com/h182-superligaamericanacast38-html" target="_blank" rel="noopener">Superliga americana</a><span class="tsm-sub"><button type="button" class="tsm-subbtn" aria-haspopup="true" aria-expanded="false">Europa <span aria-hidden="true">&#8250;</span></button><span class="tsm-submenu"><a href="https://www.tusoccermanager.com/h180-championsleaguet38-html" target="_blank" rel="noopener">Champions League</a><a href="https://www.tusoccermanager.com/h181-europaleaguet38-html" target="_blank" rel="noopener">Europa League</a><a href="https://www.tusoccermanager.com/h214-conference-league-t38" target="_blank" rel="noopener">Conference League</a></span></span><span class="tsm-sub"><button type="button" class="tsm-subbtn" aria-haspopup="true" aria-expanded="false">Am&#233;rica <span aria-hidden="true">&#8250;</span></button><span class="tsm-submenu"><a href="https://www.tusoccermanager.com/h183-libertadorest38-html" target="_blank" rel="noopener">Copa Libertadores</a><a href="https://www.tusoccermanager.com/h216-copa-americana-t38" target="_blank" rel="noopener">Copa Americana</a></span></span><span class="tsm-sub"><button type="button" class="tsm-subbtn" aria-haspopup="true" aria-expanded="false">Copas <span aria-hidden="true">&#8250;</span></button><span class="tsm-submenu"><a href="https://www.tusoccermanager.com/h188-copatsmt38-html" target="_blank" rel="noopener">Copa TSM</a><a href="https://www.tusoccermanager.com/h215-copa-total-t38" target="_blank" rel="noopener">Copa Total</a></span></span><span class="tsm-sep"></span><span class="tsm-head">Datos e hist&#243;rico</span><a href="https://alantsm.github.io/datacentre/" target="_blank" rel="noopener">Central de datos</a><a href="https://alantsm.github.io/tsmhistoricalarchive/" target="_blank" rel="noopener">Archivo Hist&#243;rico</a>';
        if(bt.indexOf('Tu Presupuesto')===0){menu.className='tsm-menu tsm-menu-horizontal';menu.innerHTML='<a href="https://www.tusoccermanager.com/f105-experience#middle" target="_blank" rel="noopener">Ajax</a><a href="https://www.tusoccermanager.com/f391-experience#middle" target="_blank" rel="noopener">Arsenal</a><a href="https://www.tusoccermanager.com/f102-experience#middle" target="_blank" rel="noopener">Aston Villa</a><a href="https://www.tusoccermanager.com/f89-experience#middle" target="_blank" rel="noopener">Atalanta</a><a href="https://www.tusoccermanager.com/f265-experience#middle" target="_blank" rel="noopener">Atl&#233;tico</a><a href="https://www.tusoccermanager.com/f350-experience#middle" target="_blank" rel="noopener">Bayern</a><a href="https://www.tusoccermanager.com/f407-experience#middle" target="_blank" rel="noopener">Leverkusen</a><a href="https://www.tusoccermanager.com/f359-experience#middle" target="_blank" rel="noopener">Barcelona</a><a href="https://www.tusoccermanager.com/f408-experience#middle" target="_blank" rel="noopener">Dortmund</a><a href="https://www.tusoccermanager.com/f357-experience#middle" target="_blank" rel="noopener">Chelsea</a><a href="https://www.tusoccermanager.com/f409-experience#middle" target="_blank" rel="noopener">Inter</a><a href="https://www.tusoccermanager.com/f363-experience#middle" target="_blank" rel="noopener">Juventus</a><a href="https://www.tusoccermanager.com/f411-experience#middle" target="_blank" rel="noopener">Liverpool</a><a href="https://www.tusoccermanager.com/f384-experience#middle" target="_blank" rel="noopener">Man City</a><a href="https://www.tusoccermanager.com/f385-experience#middle" target="_blank" rel="noopener">Man United</a><a href="https://www.tusoccermanager.com/f412-experience#middle" target="_blank" rel="noopener">Milan</a><a href="https://www.tusoccermanager.com/f416-experience#middle" target="_blank" rel="noopener">Newcastle</a><a href="https://www.tusoccermanager.com/f387-experience#middle" target="_blank" rel="noopener">N&#225;poles</a><a href="https://www.tusoccermanager.com/f388-experience#middle" target="_blank" rel="noopener">PSG</a><a href="https://www.tusoccermanager.com/f24-experience#middle" target="_blank" rel="noopener">RB Leipzig</a><a href="https://www.tusoccermanager.com/f389-experience#middle" target="_blank" rel="noopener">Real Madrid</a><a href="https://www.tusoccermanager.com/f417-experience#middle" target="_blank" rel="noopener">Sevilla</a><a href="https://www.tusoccermanager.com/f390-experience#middle" target="_blank" rel="noopener">Tottenham</a><a href="https://www.tusoccermanager.com/f418-experience#middle" target="_blank" rel="noopener">Villarreal</a><a href="https://www.tusoccermanager.com/f169-experience#middle" target="_blank" rel="noopener">Boca</a><a href="https://www.tusoccermanager.com/f171-experience#middle" target="_blank" rel="noopener">Club Am&#233;rica</a><a href="https://www.tusoccermanager.com/f198-experience#middle" target="_blank" rel="noopener">Corinthians</a><a href="https://www.tusoccermanager.com/f231-experience#middle" target="_blank" rel="noopener">Flamengo</a><a href="https://www.tusoccermanager.com/f235-experience#middle" target="_blank" rel="noopener">Inter Miami</a><a href="https://www.tusoccermanager.com/f238-experience#middle" target="_blank" rel="noopener">LA Galaxy</a><a href="https://www.tusoccermanager.com/f243-experience#middle" target="_blank" rel="noopener">Nacional</a><a href="https://www.tusoccermanager.com/f245-experience#middle" target="_blank" rel="noopener">Palmeiras</a><a href="https://www.tusoccermanager.com/f247-experience#middle" target="_blank" rel="noopener">Pe&#241;arol</a><a href="https://www.tusoccermanager.com/f249-experience#middle" target="_blank" rel="noopener">Racing Club</a><a href="https://www.tusoccermanager.com/f252-experience#middle" target="_blank" rel="noopener">River Plate</a><a href="https://www.tusoccermanager.com/f254-experience#middle" target="_blank" rel="noopener">Universidad Cat&#243;lica</a>';}
      });
      var tv=nav.querySelector('a.tsm-live');
      if(tv&&!tv.querySelector('.tsm-bar-icon'))tv.innerHTML='<svg class="tsm-bar-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="7" width="18" height="13" rx="2"></rect><path d="M8 3l4 4 4-4"></path></svg>TSM TV';
      nav.querySelectorAll('a').forEach(function(a){
        if(a.textContent.replace(/\s+/g,' ').trim()==='Tutorial'&&!a.querySelector('.tsm-bar-icon'))
          a.innerHTML='<svg class="tsm-bar-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 4h13a1 1 0 0 1 1 1v15H6a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1z"></path><path d="M4 18a2 2 0 0 1 2-2h13"></path></svg>Tutorial';
      });
    }
    if(nav&&!nav.querySelector('.tsm-brand')){
      var brand=document.createElement('a');brand.className='tsm-brand';brand.href='/';brand.setAttribute('aria-label','TuSoccerManager, inicio');
      brand.innerHTML='<span><b>T</b>u<b>S</b>occer<b>M</b>anager<small>Desde 2010</small></span>';
      nav.insertBefore(brand,nav.firstChild);
    }
    // Gary 28/12 noche: fuera Mensajes recientes/Conectarse/
    // Registrarse de la barra horizontal; lateral y toolbar mandan.
    if(nav)nav.querySelectorAll(':scope > .tsm-nav-recent,:scope > .tsm-login,:scope > .tsm-register').forEach(function(el){el.remove();});
    var side=p.querySelector('.tsm-sidebar');
    if(side&&!side.querySelector('.tsm-side-activity')){
      var act=document.createElement('a');act.className='tsm-side-activity';act.href='/discover';act.textContent='Toda la actividad';
      var recSide=side.querySelector('.tsm-side-recent');
      if(recSide&&recSide.nextSibling)side.insertBefore(act,recSide.nextSibling);else side.appendChild(act);
    }
    sincronizarSelector(p.classList.contains('vista-web'));
    document.querySelectorAll('tr.tsm-forumrow').forEach(function(row){
      var link=row.querySelector('a.forumlink');if(!link)return;
      row.setAttribute('tabindex','0');row.setAttribute('role','link');
      row.setAttribute('aria-label',link.textContent.replace(/\s+/g,' ').trim());
      if(row._tsmCardClick)return;row._tsmCardClick=true;
      function abrir(ev){
        if(!p.classList.contains('vista-web'))return;
        if(ev.target.closest&&ev.target.closest('a,button,input,select,textarea,label,.tsm-info,.tsm-sublinks'))return;
        window.location.href=link.href;
      }
      row.addEventListener('click',abrir);
      row.addEventListener('keydown',function(ev){
        if((ev.key==='Enter'||ev.key===' ')&&ev.target===row){ev.preventDefault();abrir(ev);}
      });
    });
    var stats=document.querySelector('.tsm-stats');
    if(stats&&!stats.id&&!document.querySelector('.tsm-statboxes'))stats.id='tsm-cifras';
    return true;
  }
  if(!aplicar()){
    document.addEventListener('DOMContentLoaded',aplicar);
    var n=0,t=setInterval(function(){if(aplicar()||++n>20)clearInterval(t);},250);
  }
if(!document._tsmSubMenuPortada){document._tsmSubMenuPortada=true;document.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('.tsm-portada .tsm-subbtn'):null;if(!b)return;e.stopPropagation();var sub=b.parentNode,open=sub.classList.contains('tsm-sub-open');document.querySelectorAll('.tsm-portada .tsm-sub.tsm-sub-open').forEach(function(x){x.classList.remove('tsm-sub-open');var bb=x.querySelector('.tsm-subbtn');if(bb)bb.setAttribute('aria-expanded','false');});if(!open){sub.classList.add('tsm-sub-open');b.setAttribute('aria-expanded','true');}});}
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
  if(document.getElementById('tsm-pulido-ronda2-20261231'))return;
  var s=document.createElement('style');
  s.id='tsm-pulido-ronda2-20261231';
  s.textContent="\n/* Ronda 2 de pulido del foro de prueba - 31/12/2026 */\n@media screen {\n  /* Recuadros vacios de Nuevo tema / Responder, solo si no contienen botones */\n  html body span.nav:empty {\n    display: none !important;\n  }\n\n  /* Mas aire en el titulo Temas similares */\n  html body.tsm-nav-web #page-body #ptrafic_open > tbody > tr > td.catBottom > table > tbody > tr > td,\n  html body.tsm-nav-web #page-body #ptrafic_close > tbody > tr > td.catBottom > table > tbody > tr > td {\n    padding-top: 8px !important;\n    padding-bottom: 8px !important;\n    height: auto !important;\n    vertical-align: middle !important;\n  }\n\n  /* Fila vacia bajo la lista de temas, solo si no hay paginacion */\n  html body.tsm-nav-web.tsm-nav-subforo #page-body table.forumline > tbody > tr:has(> td.catBottom):not(:has(a[href*=\"start=\"])):not(:has(.gensmall a)):not(:has(.gensmall b)) {\n    display: none !important;\n  }\n\n  /* Contornos parciales a los lados de la ruta inferior del foro */\n  html body.tsm-nav-web.tsm-nav-subforo #page-body td.catBottom table td {\n    border-left: 0 !important;\n    border-right: 0 !important;\n  }\n\n  /* Separar la cabecera del mensaje y el texto */\n  html body.tsm-nav-web tr.post div.postbody {\n    margin-top: 8px !important;\n  }\n\n  /* Algo mas de aire encima de los enlaces del pie */\n  html body #page-footer {\n    padding-top: 12px !important;\n  }\n\n  /* Barras de cabecera como Autor / Mensaje */\n  html#min-width body.tsm-nav-web th,\n  html.tsm-nav-web body:has(.bodyline) th,\n  html#min-width body.tsm-portada.vista-web th,\n  html body.tsm-portada.vista-web th {\n    background: #102644 !important;\n    background-image: none !important;\n    color: #ffffff !important;\n    border-left-color: #1e3a5f !important;\n    border-right-color: #1e3a5f !important;\n    border-bottom: 2px solid #2a4b75 !important;\n  }\n\n  /* Europa, America y Copas como opciones normales, conservando la flecha */\n  #tsm-web-topbar .tsm-subbtn,\n  .tsm-portada .tsm-subbtn {\n    color: #7dd3fc !important;\n    font-size: 11.5px !important;\n    font-weight: 600 !important;\n    min-height: 28px !important;\n    padding: 7px 8px !important;\n    line-height: 1.2 !important;\n  }\n\n  /* Tu Presupuesto mas compacto y dentro de la pantalla */\n  #tsm-web-topbar,\n  .tsm-portada .tsm-topbar,\n  .tsm-portada nav {\n    position: relative !important;\n  }\n  #tsm-web-topbar .tsm-dd:has(> .tsm-menu-horizontal),\n  .tsm-portada .tsm-dd:has(> .tsm-menu-horizontal) {\n    position: static !important;\n  }\n  #tsm-web-topbar .tsm-dd:hover > .tsm-menu.tsm-menu-horizontal,\n  #tsm-web-topbar .tsm-dd.tsm-open > .tsm-menu.tsm-menu-horizontal,\n  .tsm-portada.vista-web .tsm-dd:hover > .tsm-menu.tsm-menu-horizontal,\n  .tsm-portada.vista-web .tsm-dd.tsm-open > .tsm-menu.tsm-menu-horizontal,\n  .tsm-portada .tsm-dd:hover > .tsm-menu.tsm-menu-horizontal,\n  .tsm-portada .tsm-dd.tsm-open > .tsm-menu.tsm-menu-horizontal {\n    width: min(880px, calc(100vw - 28px)) !important;\n    max-width: calc(100vw - 28px) !important;\n    left: auto !important;\n    right: 8px !important;\n    box-sizing: border-box !important;\n    overflow-x: hidden !important;\n  }\n  @media (max-width: 760px) {\n    #tsm-web-topbar .tsm-dd:hover > .tsm-menu.tsm-menu-horizontal,\n    #tsm-web-topbar .tsm-dd.tsm-open > .tsm-menu.tsm-menu-horizontal,\n    .tsm-portada.vista-web .tsm-dd:hover > .tsm-menu.tsm-menu-horizontal,\n    .tsm-portada.vista-web .tsm-dd.tsm-open > .tsm-menu.tsm-menu-horizontal,\n    .tsm-portada .tsm-dd:hover > .tsm-menu.tsm-menu-horizontal,\n    .tsm-portada .tsm-dd.tsm-open > .tsm-menu.tsm-menu-horizontal {\n      left: 8px !important;\n      right: 8px !important;\n      width: auto !important;\n      max-width: none !important;\n    }\n  }\n  #tsm-web-topbar .tsm-menu.tsm-menu-horizontal a,\n  .tsm-portada .tsm-menu.tsm-menu-horizontal a {\n    white-space: normal !important;\n  }\n  #tsm-web-topbar .tsm-menu.tsm-menu-horizontal a,\n  .tsm-portada .tsm-menu.tsm-menu-horizontal a {\n    padding: 4px 5px !important;\n    min-height: 26px !important;\n    font-size: 11px !important;\n    line-height: 1.15 !important;\n  }\n\n  /* Ocultar el titulo grande sobre los escudos; el logo pequeno de la barra se queda */\n  .tsm-portada .tsm-hero-title,\n  #tsm-hero-title {\n    display: none !important;\n  }\n}\n";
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
/* Anadir al final de skin-navegacion.js y de toggle-vista.js: revelar cuando el skin ya esta aplicado */
(function(){var hecho=false;function listo(){if(hecho)return;hecho=true;requestAnimationFrame(function(){requestAnimationFrame(function(){if(window.__tsmRevelar)window.__tsmRevelar();else document.documentElement.classList.remove('tsm-antifouc');});});}
function comprobar(){var ok=document.getElementById('tsm-nav-css')||document.querySelector('.tsm-portada.vista-web,.tsm-portada.vista-foro')||document.documentElement.classList.contains('tsm-nav-foro');if(ok)listo();return ok;}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(comprobar,0);});else setTimeout(comprobar,0);
setTimeout(listo,1000);})();


/* Calendario automatico de la portada del foro de prueba (31/12/2026).
   El calendario estaba escrito a mano para diciembre de 2026, con el dia 25 marcado.
   Ahora se dibuja con la fecha de hoy: mes actual, dia de hoy marcado y los eventos
   del calendario oficial T38 (t45530) desde diciembre de 2026 hasta el final de la
   temporada (17/04/2027). Mismo formato y mismas clases que antes. */
(function(){
  if(location.hostname!=='tsm-portada-prueba.foroactivo.com')return;
  var MESES=['ENERO','FEBRERO','MARZO','ABRIL','MAYO','JUNIO','JULIO','AGOSTO','SEPTIEMBRE','OCTUBRE','NOVIEMBRE','DICIEMBRE'];
  var DOW=['LUN','MAR','MI\u00C9','JUE','VIE','S\u00C1B','DOM'];
  var LIB=['lib','\uD83C\uDFC6 Libertadores'];
  var TSM=['copa','\uD83C\uDFC6 Copa TSM'];
  var TOTAL=['copa','\uD83C\uDFC6 Copa Total'];
  var LIGA=['liga','\u26BD Liga / SLA'];
  var MERCADO=['liga','\uD83D\uDD01 Mercado'];
  var PLAYOFF=['copa','\u26BD Play-off'];
  var EV={
    '2026-12':{1:[LIB],3:[TSM],6:[LIGA],8:[LIB],10:[TSM],13:[LIGA],15:[LIB],17:[TSM],20:[LIGA],24:[TSM],27:[LIGA],31:[TOTAL]},
    '2027-01':{3:[LIGA],7:[TOTAL],10:[LIGA],14:[TOTAL],17:[LIGA],18:[MERCADO],19:[MERCADO],20:[MERCADO],21:[MERCADO],22:[MERCADO],23:[MERCADO],24:[MERCADO],26:[LIB],28:[TOTAL],31:[LIGA]},
    '2027-02':{2:[LIB],4:[TOTAL],7:[LIGA],9:[LIB],14:[LIGA],16:[LIB],21:[LIGA],28:[LIGA]},
    '2027-03':{2:[LIB],7:[LIGA],9:[LIB],14:[LIGA],21:[LIGA],28:[LIGA]},
    '2027-04':{4:[LIGA],11:[LIGA],14:[PLAYOFF],17:[PLAYOFF]}
  };
  function pintar(){
    var cal=document.querySelector('.tsm-cal');
    if(!cal||cal.getAttribute('data-tsm-cal-auto'))return;
    var grid=cal.querySelector('.tsm-calgrid');
    var h3=cal.querySelector('h3');
    if(!grid||!h3)return;
    var hoy=new Date();
    var y=hoy.getFullYear(), m=hoy.getMonth(), d=hoy.getDate();
    var clave=y+'-'+(m+1<10?'0':'')+(m+1);
    var eventos=EV[clave]||{};
    var primero=(new Date(y,m,1).getDay()+6)%7;
    var dias=new Date(y,m+1,0).getDate();
    var html='';
    for(var i=0;i<7;i++)html+='<div class="tsm-dow">'+DOW[i]+'</div>';
    for(var b=0;b<primero;b++)html+='<div></div>';
    for(var n=1;n<=dias;n++){
      var evs=eventos[n]||[];
      var cls=(n===d)?'tsm-today':'';
      html+='<div class="'+cls+'">'+n;
      for(var k=0;k<evs.length;k++)html+='<span class="tsm-ev tsm-ev-'+evs[k][0]+'">'+evs[k][1]+'</span>';
      html+='</div>';
    }
    var total=primero+dias;
    while(total%7!==0){html+='<div></div>';total++;}
    h3.textContent=MESES[m];
    grid.innerHTML=html;
    cal.setAttribute('data-tsm-cal-auto',clave+'-'+d);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',pintar);else pintar();
  setTimeout(pintar,600);
  setTimeout(pintar,1800);
})();

/* Portada: secciones de 3 tarjetas (Inicio, Comunidad) en una sola fila a lo ancho cuando la
   rejilla pasa a 2 columnas (561-1024 px), para que no quede la tercera sola a la izquierda.
   Movil (<=560 px, una columna) y escritorio (>=1025 px, tres columnas) no cambian.
   Solo foro de prueba, Vista web (01/01/2027). */
(function(){
  if(location.hostname!=='tsm-portada-prueba.foroactivo.com')return;
  if(document.getElementById('tsm-tres-tarjetas-20270101'))return;
  var s=document.createElement('style');
  s.id='tsm-tres-tarjetas-20270101';
  s.textContent='@media (min-width:561px) and (max-width:1024px){'+
    '.tsm-portada.vista-web table.tsm-index>tbody{grid-template-columns:repeat(6,minmax(0,1fr))!important}'+
    '.tsm-portada.vista-web table.tsm-index>tbody>tr.tsm-forumrow{grid-column:span 3}'+
    '.tsm-portada.vista-web table.tsm-index>tbody>tr.tsm-forumrow.tsm-tres{grid-column:span 2}'+
    '}';
  (document.head||document.documentElement).appendChild(s);
  function marcar(){
    var tb=document.querySelector('table.tsm-index > tbody');
    if(!tb)return;
    var grupo=[];
    function cerrar(){
      for(var i=0;i<grupo.length;i++)grupo[i].classList.toggle('tsm-tres',grupo.length===3);
      grupo=[];
    }
    for(var j=0;j<tb.children.length;j++){
      var r=tb.children[j];
      if(r.classList.contains('tsm-forumrow'))grupo.push(r);else cerrar();
    }
    cerrar();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',marcar);else marcar();
  setTimeout(marcar,800);
  setTimeout(marcar,2000);
})();
