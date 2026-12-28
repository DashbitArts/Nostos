{
// Un solo mapa continuo. Cada nivel es una imagen colocada en su sitio, que aparece sola al acercarse.
const $=s=>document.querySelector(s),ll=(x,y)=>L.latLng(-y,x),caja=(x,y,w,h)=>L.latLngBounds(ll(x,y+h),ll(x+w,y));
const cx=z=>z.x+z.w/2,cy=z=>z.y+z.h/2,lado=z=>Math.min(Math.max(9,z.w*.09),z.w*.4);
const cuadro=(x,y,l)=>[x-l/2,y-l/2,l,l];
for(const z of ZONAS){z.caja=caja(z.x,z.y,z.w,z.h);z.foto4=cuadro(cx(z),cy(z),Math.max(z.w,z.h)*1.3)} // cuadrado que cubre la imagen del continente
// La región de una misión es la que contiene su punto (la más pequeña), o la más cercana.
const zonaMas=(x,y)=>[...ZONAS].sort((a,b)=>{const f=z=>x>=z.x&&x<=z.x+z.w&&y>=z.y&&y<=z.y+z.h?z.w*z.h/1e9:Math.hypot(x-cx(z),y-cy(z));return f(a)-f(b)})[0];
function ubicar(m){m.z=zonaMas(m.x,m.y);m.caja=caja(...cuadro(m.x,m.y,lado(m.z)));m.foto4=cuadro(m.x,m.y,lado(m.z)*2.4)}
// --- Borrador del editor (solo con ?dm) ---
const esDM=new URLSearchParams(location.search).has('dm'),BORRADOR='nostos-borrador',SESION_MAX=60;
let inicial=SESION_INICIAL,editando=false,aviso='';
const toma=(o,c)=>Object.fromEntries(c.filter(k=>o[k]!==undefined&&o[k]!=='').map(k=>[k,o[k]]));
const estado=()=>({sesion:inicial,zonas:ZONAS.map(o=>toma(o,['id','nombre','x','y','w','h','foto'])),misiones:MISIONES.map(o=>toma(o,['id','nombre','desde','x','y','nota','foto'])),
 lugares:LUGARES.map(o=>toma(o,['id','tipo','nombre','x','y','desde','nota'])),rutas:RUTAS.map(o=>toma(o,['id','nombre','puntos','desde','nota']))});
const publicado=JSON.stringify(estado());
function aplicar(e){inicial=e.sesion;e.zonas.forEach(q=>{const z=ZONAS.find(z=>z.id===q.id);if(z)z.nombre=q.nombre});
 MISIONES.splice(0,MISIONES.length,...e.misiones);LUGARES.splice(0,LUGARES.length,...e.lugares);RUTAS.splice(0,RUTAS.length,...e.rutas);MISIONES.forEach(ubicar)}
if(esDM)try{const b=JSON.parse(localStorage.getItem(BORRADOR));if(b){if(JSON.stringify(b.datos)===publicado)localStorage.removeItem(BORRADOR);
 else{aplicar(b.datos);editando=true;if(b.base!==publicado)aviso='La página publicada cambió después de empezar este borrador. Si lo copias, reemplazará esos cambios.'}}}catch{}
MISIONES.forEach(ubicar);
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,MUNDO=caja(55,55,890,890);
const map=L.map('map',{crs:L.CRS.Simple,zoomSnap:0,zoomDelta:1,wheelPxPerZoomLevel:90,wheelDebounceTime:25,minZoom:-4,maxZoom:12,attributionControl:false,zoomControl:false,maxBoundsViscosity:.7});
L.control.zoom({position:'topright',zoomInTitle:'Acercar',zoomOutTitle:'Alejar'}).addTo(map);
const izq=()=>innerWidth>760&&document.body.classList.contains('abierto')?330:0;
const margen=()=>{const m=innerWidth<=760;return{paddingTopLeft:[12+izq(),m?70:20],paddingBottomRight:[12,m?$('#pie').offsetHeight+18:20]}};
const encuadre=b=>map._getBoundsCenterZoom(b,margen());
let fitM,sesion=inicial,donde={n:'mundo'},volando=false;
const medir=()=>{const tope=map.getMaxZoom();map.setMaxZoom(12);fitM=encuadre(MUNDO).zoom;for(const o of[...ZONAS,...MISIONES])o.fit=encuadre(o.caja).zoom;map.setMaxZoom(Math.max(tope,map.getZoom()))};
// Lo que cada jugador guarda en su navegador
const CLAVE='nostos-prueba';let mio={ocultas:[],hechas:[],marcadores:[]};
try{mio={...mio,...JSON.parse(localStorage.getItem(CLAVE)||'{}')}}catch{}
const guardar=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(mio))}catch{}};
const ve=c=>!mio.ocultas.includes(c),hecha=m=>mio.hechas.includes(m.id);
let colocando=false;
const aLaVista=o=>editando||!o.desde||o.desde<=sesion;
const abiertas=z=>MISIONES.filter(m=>m.z===z&&aLaVista(m));
// --- Imágenes por nivel ---
function difumina(c){const g=c.getContext('2d'),W=c.width,H=c.height,f=.1;g.globalCompositeOperation='destination-in';
 for(const[x,y]of[[W,0],[0,H]]){const q=g.createLinearGradient(0,0,x,y);q.addColorStop(0,'#0000');q.addColorStop(f,'#000');q.addColorStop(1-f,'#000');q.addColorStop(1,'#0000');g.fillStyle=q;g.fillRect(0,0,W,H)}
 g.globalCompositeOperation='source-over';return c}
function cuadricula(c){const g=c.getContext('2d'),W=c.width,a=W*(1-1/2.4)/2,s=W/2.4/20;g.strokeStyle='#0005';g.lineWidth=2;
 for(let i=0;i<=20;i++){const k=a+i*s,z=W-a;g.beginPath();g.moveTo(k,a);g.lineTo(k,z);g.moveTo(a,k);g.lineTo(z,k);g.stroke()}return c}
const hoja=(foto,c,b,pinta,z)=>foto?L.imageOverlay(foto,b,{zIndex:z,opacity:0}):L.svgOverlay(pinta(),b,{zIndex:z,opacity:0});
hoja(FOTO_MUNDO,0,caja(0,0,1000,1000),()=>Terreno.pintar(0,0,1000,1000,3000,3000),1).setOpacity(1).addTo(map);
const vivas=new Map();
function capa(o){let c=vivas.get(o);if(!c){const m=!!o.z;c=hoja(o.foto,0,caja(...o.foto4),()=>{const k=difumina(Terreno.pintar(...o.foto4,1600,1600));return m?cuadricula(k):k},m?3:2).addTo(map);c.getElement().getBoundingClientRect()}
 vivas.delete(o);vivas.set(o,c);return c}
const sube=(z,a,b)=>Math.min(1,Math.max(0,(z-a)/(b-a)));
function opacidades(zoom){for(const[o,c]of vivas)c.setOpacity(o.z&&!aLaVista(o)?0:o.z?sube(zoom,o.fit-1.5,o.fit-.6):sube(zoom,o.fit-1.3,o.fit-.4))}
function comparte(a,b){const w=Math.min(a.getEast(),b.getEast())-Math.max(a.getWest(),b.getWest()),h=Math.min(a.getNorth(),b.getNorth())-Math.max(a.getSouth(),b.getSouth());
 return w>0&&h>0?w*h:0}
const area=b=>(b.getEast()-b.getWest())*(b.getNorth()-b.getSouth());
function mirar(){const v=map.getBounds(),zoom=map.getZoom(),c=map.getCenter(),lejos=o=>c.distanceTo(o.caja.getCenter());
 const cerca=ZONAS.map(z=>({z,s:comparte(v,z.caja)/Math.min(area(v),area(z.caja))})).filter(q=>q.s>.3&&zoom>q.z.fit-1.8).sort((a,b)=>b.s-a.s||lejos(a.z)-lejos(b.z));
 const z=cerca.find(q=>zoom>=q.z.fit-.8)?.z;
 const ms=z?abiertas(z).filter(m=>v.contains(m.caja.getCenter())).sort((a,b)=>lejos(a)-lejos(b)):[];
 cerca.slice(0,2).forEach(q=>capa(q.z));ms.filter(m=>zoom>m.fit-2).slice(0,2).forEach(capa);
 while(vivas.size>5){const[o,q]=vivas.entries().next().value;q.remove();vivas.delete(o)}
 opacidades(zoom);
 const m=ms.find(m=>zoom>=m.fit-1),n=m?{n:'escena',z,m}:z?{n:'zona',z}:{n:'mundo'};
 if(n.n!==donde.n||n.z!==donde.z||n.m!==donde.m){donde=n;textos();marcas()}}
// --- Marcas y tierras que se iluminan ---
const pts=ZONAS.map(()=>[]);for(const q of COSTAS){let X=0,Y=0;const p=[];for(let i=0;i<q.length;i+=2){X+=q[i];Y+=q[i+1];p.push(ll(q[i],q[i+1]))}
 const k=q.length/2,i=ZONAS.findIndex(z=>z.caja.contains(ll(X/k,Y/k)));if(i>=0)pts[i].push(p)}
const marcasG=L.layerGroup().addTo(map);
// Lugares, rutas y marcadores propios
const CATS=[['mision','Misiones'],['capital','Capitales'],['pueblo','Pueblos'],['puerto','Puertos'],['tienda','Tiendas'],['ruta','Rutas marítimas'],['mio','Mis marcadores']];
const UNO={capital:'Capital',pueblo:'Pueblo',puerto:'Puerto',tienda:'Tienda',ruta:'Ruta marítima',mio:'Mi marcador',zona:'Región',mision:'Misión'};
const crea=(t,x,c)=>{const e=document.createElement(t);if(x!==undefined)e.textContent=x;if(c)e.className=c;return e};
const zonaDe=l=>ZONAS.find(z=>z.caja.contains(ll(l.x,l.y)));
const icono=t=>L.divIcon({className:'lugar',html:'<i class="p p-'+t+'"></i>',iconSize:[30,30]});
function ficha(l,t){const d=crea('div',undefined,'pop'),z=l.puntos?null:zonaDe(l);d.append(crea('h3',l.nombre),crea('p',UNO[t]+(z?' · '+z.nombre:'')));if(l.nota)d.append(crea('p',l.nota));return d}
const abre={minWidth:180,autoPanPaddingTopLeft:[innerWidth>760?340:10,64],autoPanPaddingBottomRight:[20,20]};
const futuro=o=>editando&&o.desde>sesion?' futuro':'';
// Redondea las esquinas de una ruta sin mover sus extremos
function curva(p){for(let k=0;k<2;k++){const q=[p[0]];for(let i=0;i<p.length-1;i++){const[a,b]=p[i],[c,d]=p[i+1];if(i)q.push([a*.75+c*.25,b*.75+d*.25]);if(i<p.length-2)q.push([a*.25+c*.75,b*.25+d*.75])}q.push(p[p.length-1]);p=q}return p}
let montados=[];
function montar(){montados.forEach(m=>m.remove());montados=[];
 for(const l of LUGARES){l.mk=L.marker(ll(l.x,l.y),{icon:L.divIcon({className:'lugar'+futuro(l),html:'<i class="p p-'+l.tipo+'"></i>',iconSize:[30,30]}),title:l.nombre,draggable:editando});
  if(editando)editable(l.mk,l,l.tipo);else l.mk.bindPopup(()=>ficha(l,l.tipo),abre);montados.push(l.mk)}
 for(const q of RUTAS){const p=curva(q.puntos).map(([x,y])=>ll(x,y));q.mk=L.layerGroup([L.polyline(p,{color:'#fff',weight:1.8,opacity:futuro(q)?.35:.75,dashArray:'2 7',lineCap:'round',interactive:false,smoothFactor:.5}),
   L.polyline(p,{weight:16,opacity:0,interactive:!colocando}).bindPopup(()=>editando?formulario(q,'ruta'):ficha(q,'ruta'),abre)]);montados.push(q.mk)}
 verLugares()}
const propios=new Map();
function pinMio(o){const mk=L.marker(ll(o.x,o.y),{icon:icono('mio'),title:o.nombre}).bindPopup(()=>{const d=crea('div',undefined,'pop'),e=crea('label','Nombre'),i=crea('input'),b=crea('button','Borrar marcador');
  i.id='nombre-mio';e.htmlFor=i.id;i.maxLength=60;i.value=o.nombre;i.oninput=()=>{o.nombre=i.value.trim()||'Sin nombre';guardar();panel()};
  b.onclick=()=>{mio.marcadores=mio.marcadores.filter(q=>q!==o);guardar();mk.remove();propios.delete(o);panel()};d.append(e,i,b);return d},abre);propios.set(o,mk);return mk}
mio.marcadores.forEach(pinMio);
function pon(mk,si){if(si!==map.hasLayer(mk))si?mk.addTo(map):mk.remove()}
function verLugares(){if(fitM===undefined)return;const z=map.getZoom(),libre=donde.n!=='escena';
 for(const l of LUGARES)pon(l.mk,libre&&ve(l.tipo)&&aLaVista(l)&&(editando||l.tipo==='capital'||l.tipo==='tienda'||z>fitM+.9));
 for(const q of RUTAS)pon(q.mk,libre&&ve('ruta')&&aLaVista(q));
 for(const mk of propios.values())pon(mk,libre&&ve('mio'))}
function marcas(){marcasG.clearLayers();
 if(donde.n==='mundo')ZONAS.forEach((z,i)=>{const n=ve('mision')&&!editando?abiertas(z).filter(m=>!hecha(m)).length:0,fue=()=>{if(!colocando)ir('zona-'+z.id)},M=Math.max(56,z.w),N=Math.max(50,z.h);
  const t=L.polygon(pts[i],{className:'tierra',interactive:false,color:'#fff',weight:1.5,opacity:n?.75:0,fillColor:'#fff',fillOpacity:n?.18:0,fillRule:'evenodd'}).addTo(marcasG);
  L.rectangle(caja(cx(z)-M/2,cy(z)-N/2,M,N),{stroke:false,fillOpacity:0}).bindTooltip(z.nombre,{sticky:true,direction:'top',className:'lbl'}).on('click',fue)
   .on('mouseover',()=>t.setStyle({opacity:1,fillOpacity:.45})).on('mouseout',()=>t.setStyle({opacity:n?.75:0,fillOpacity:n?.18:0})).addTo(marcasG);
  if(n)L.marker(ll(cx(z),cy(z)),{icon:L.divIcon({className:'num',html:'<b>'+n+'</b>',iconSize:[44,44]}),title:z.nombre+': misiones disponibles, '+n}).on('click',fue).addTo(marcasG)});
 if((donde.n==='zona'||editando&&donde.n==='mundo')&&ve('mision'))for(const m of donde.z?abiertas(donde.z):MISIONES){const cerca=!!donde.z,izq=cerca&&m.x>cx(donde.z),t=crea('span',m.nombre);
  const mk=m.mk=L.marker(ll(m.x,m.y),{icon:L.divIcon({className:'pin'+(hecha(m)?' hecha':'')+futuro(m),html:'<i></i>',iconSize:[44,44]}),title:m.nombre,draggable:editando}).bindTooltip(t,{permanent:cerca,direction:izq?'left':'right',offset:[izq?-10:10,0],className:'lbl'});
  if(editando)editable(mk,m,'mision');else mk.on('click',()=>{if(!colocando)ir('mision-'+m.id)});mk.addTo(marcasG)}
 verLugares()}
// --- Textos ---
function boton(t,f){const b=document.createElement('button');b.textContent=t;b.onclick=f;return b}
function textos(){const{n,z,m}=donde,ruta=$('#ruta'),l=$('#lista');ruta.replaceChildren();l.replaceChildren();
 [['Mundo','mundo'],z&&[z.nombre,'zona-'+z.id],m&&[m.nombre,'mision-'+m.id]].filter(Boolean).forEach(([t,h],i,a)=>{if(i)ruta.append('›');const b=boton(t,()=>ir(h));if(i===a.length-1)b.setAttribute('aria-current','page');ruta.append(b)});
 let t,p;if(n==='mundo'){t='Acércate a una región';p='Toca una tierra iluminada o usa el zoom.';l.append(...ZONAS.filter(z=>abiertas(z).length).map(z=>boton(z.nombre,()=>ir('zona-'+z.id))))}
 else if(n==='zona'){const q=abiertas(z);t=z.nombre;p=q.length?'Acércate a una misión para ver su mapa.':'No hay misiones disponibles aquí por ahora.';l.append(...q.map(m=>boton(m.nombre,()=>ir('mision-'+m.id))))}
 else{t=m.nombre;p=m.nota||'Aquí irá el mapa donde se juega. Aléjate para volver.';
  l.append(boton(hecha(m)?'Quitar de completadas':'Marcar como completada',()=>{mio.hechas=hecha(m)?mio.hechas.filter(i=>i!==m.id):[...mio.hechas,m.id];guardar();textos();panel()}))}
 $('#pie h1').textContent=t;$('#pie p').textContent=p;
 $('#ses output').textContent='Sesión '+sesion;$('#menos').disabled=sesion<=1;$('#mas').disabled=sesion>=SESION_MAX}
// --- Viajes ---
const clave=d=>d.n==='mundo'?'mundo':d.n==='zona'?'zona-'+d.z.id:'mision-'+d.m.id;
function leer(){const h=location.hash.match(/^#(zona|mision)-(\d+)$/);if(!h)return{n:'mundo'};
 if(h[1]==='zona'){const z=ZONAS.find(z=>z.id==h[2]);return z?{n:'zona',z}:{n:'mundo'}}
 const m=MISIONES.find(m=>m.id==h[2]);return m&&aLaVista(m)?{n:'escena',m,z:m.z}:{n:'mundo'}}
function ir(h){if(location.hash==='#'+h)viajar(leer());else location.hash=h}
function viajar(d,directo){map._stop();map.setMaxZoom(12);const q=encuadre(d.n==='mundo'?MUNDO:(d.m||d.z).caja);
 if(d.z)capa(d.z);if(d.m)capa(d.m);opacidades(map.getZoom());
 if(directo||quieto)return map.setView(q.center,q.zoom,{animate:false});
 if((d.n==='escena')!==(donde.n==='escena')){const n=$('#nubes');n.classList.remove('va');n.offsetWidth;n.classList.add('va')}
 volando=true;map.flyTo(q.center,q.zoom,{duration:1.5,easeLinearity:.2})}
map.on('zoom move',()=>{if(fitM!==undefined)mirar()});
map.on('zoomanim',e=>opacidades(e.zoom));
map.on('moveend',()=>{if(fitM===undefined)return;volando=false;mirar();verLugares();
 map.setMaxZoom(donde.m?donde.m.fit+1.5:donde.z?donde.z.fit+4:fitM+5);
 if('#'+clave(donde)!==(location.hash||'#mundo'))location.replace('#'+clave(donde))});
addEventListener('hashchange',()=>{const d=leer();if(clave(d)!==clave(donde)||volando)viajar(d)});
addEventListener('keydown',e=>{if(e.key!=='Escape'||e.target.matches('input'))return;if(colocando)return colocar(false);if(donde.n!=='mundo')ir(donde.n==='escena'?'zona-'+donde.z.id:'mundo')});
const cambiar=d=>{sesion=Math.min(SESION_MAX,Math.max(1,sesion+d));if(donde.m&&!aLaVista(donde.m))ir('zona-'+donde.z.id);textos();montar();marcas();mirar();panel();hallar()};
$('#menos').onclick=()=>cambiar(-1);$('#mas').onclick=()=>cambiar(1);
// --- Panel lateral ---
function panel(){const n={mision:MISIONES.filter(aLaVista).length,ruta:RUTAS.filter(aLaVista).length,mio:mio.marcadores.length};
 for(const l of LUGARES)if(aLaVista(l))n[l.tipo]=(n[l.tipo]||0)+1;
 CATS.forEach(([c])=>{const b=$('#cat-'+c);b.setAttribute('aria-pressed',ve(c));b.lastChild.textContent=n[c]||0});
 const v=MISIONES.filter(aLaVista),h=v.filter(hecha).length,b=crea('div',undefined,'barra'),i=crea('i');i.style.width=(v.length?h/v.length*100:0)+'%';b.append(i);
 $('#avance').replaceChildren(crea('div',h+' de '+v.length+' disponibles'),b);
 $('#mios').replaceChildren(...(mio.marcadores.length?mio.marcadores.map(o=>fila(o,'mio')):[crea('p','Todavía no tienes ninguno.')]))}
function filtrar(o){mio.ocultas=o;guardar();marcas();panel()}
$('#cats').append(...CATS.map(([c,t])=>{const b=crea('button',undefined,'cat'),i=crea('i',undefined,'ico');b.id='cat-'+c;i.append(crea('b',undefined,'p p-'+c));b.append(i,crea('span',t),crea('em'));
 b.onclick=()=>filtrar(ve(c)?[...mio.ocultas,c]:mio.ocultas.filter(x=>x!==c));return b}));
$('#todo').onclick=()=>filtrar([]);$('#nada').onclick=()=>filtrar(CATS.map(c=>c[0]));
function fila(o,t){const b=crea('button'),i=crea('i',undefined,'ico');if(t!=='zona')i.append(crea('b',undefined,'p p-'+t));b.append(i,crea('span',o.nombre));if(t!=='mio')b.append(crea('small',UNO[t]));b.onclick=()=>visitar(o,t);return b}
function visitar(o,t){if(innerWidth<=760)abrir(false);if(t==='zona')return ir('zona-'+o.id);if(t==='mision')return ir('mision-'+o.id);
 if(!ve(t))filtrar(mio.ocultas.filter(x=>x!==t));const z=zonaDe(o),mk=t==='mio'?propios.get(o):o.mk;map._stop();map.closePopup();map.setMaxZoom(12);
 const zoom=z?Math.max(z.fit+.3,fitM+1.2):fitM+2,c=map.unproject(map.project(ll(o.x,o.y),zoom).subtract([izq()/2,40]),zoom);if(z)capa(z);
 const fin=()=>{verLugares();if(map.hasLayer(mk))mk.openPopup()};
 if(quieto){map.setView(c,zoom,{animate:false});return fin()}volando=true;map.once('moveend',()=>setTimeout(fin,30));map.flyTo(c,zoom,{duration:1.4,easeLinearity:.2})}
const llano=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function hallar(){const q=llano($('#buscar').value.trim()),h=$('#hallados');if(!q)return h.replaceChildren();
 // Las misiones solo se encuentran estando dentro de su región, para no adelantar nada (el DM las encuentra siempre).
 const t=[...ZONAS.map(o=>[o,'zona']),...LUGARES.filter(aLaVista).map(o=>[o,o.tipo]),...(editando?MISIONES:donde.z?abiertas(donde.z):[]).map(o=>[o,'mision']),...mio.marcadores.map(o=>[o,'mio'])].filter(([o])=>llano(o.nombre).includes(q));
 h.replaceChildren(...(t.length?t.slice(0,8).map(a=>fila(...a)):[crea('p','No hay lugares con ese nombre.')]));if(t.length>8)h.append(crea('p','Y '+(t.length-8)+' más. Escribe algo más preciso.'))}
$('#buscar').oninput=hallar;
function abrir(si){document.body.classList.toggle('abierto',si);$('#menu').setAttribute('aria-expanded',si)}
$('#menu').onclick=()=>{abrir(!document.body.classList.contains('abierto'));medir();if(donde.n==='mundo'&&innerWidth>760)viajar(donde)};
map.on('click',e=>{if(!colocando){if(innerWidth<=760)abrir(false);return}const x=+e.latlng.lng.toFixed(2),y=+(-e.latlng.lat).toFixed(2),t=colocando;
 if(t==='ruta')return punto(x,y);colocar(false);
 if(t==='mio'){const o={nombre:'Mi marcador '+(mio.marcadores.length+1),x,y};mio.marcadores.push(o);guardar();const mk=pinMio(o);muestra('mio');panel();mk.addTo(map).openPopup();return}
 muestra(t);let o;if(t==='mision'){o={id:Math.max(0,...MISIONES.map(m=>m.id))+1,nombre:'Misión nueva',desde:inicial,x,y};ubicar(o);MISIONES.push(o);medir()}
 else{o={id:nuevoId(),tipo:t,nombre:UNO[t]+(t==='tienda'||t==='capital'?' nueva':' nuevo'),x,y};LUGARES.push(o)}
 cambio();rehacer();if(!map.hasLayer(o.mk))o.mk.addTo(map);o.mk.openPopup()});
const nuevoId=()=>'n'+Date.now().toString(36);
function muestra(t){if(!ve(t))filtrar(mio.ocultas.filter(x=>x!==t))}
function colocar(t){colocando=t;document.body.classList.toggle('colocar',!!t);$('#aviso').hidden=!t;$('#terminar').hidden=t!=='ruta';
 $('#aviso span').textContent=t==='ruta'?'Toca el mapa punto por punto. Puedes tocar puertos.':'Toca el mapa para colocar: '+(UNO[t]||'').toLowerCase()+'.';
 if(!t){trazo=null;linea.setLatLngs([])}if(t){map.closePopup();if(innerWidth<=760)abrir(false)}montar()}
// --- Modo editor ---
let trazo=null,rehace=null,previo=JSON.stringify(estado()),ultima=null;const historia=[],linea=L.polyline([],{color:'#e3a82b',weight:3,interactive:false}).addTo(map);
function punto(x,y){(trazo??=[]).push([x,y]);linea.setLatLngs(trazo.map(p=>ll(...p)))}
function terminar(){if(!trazo||trazo.length<2)return colocar(false);let q=rehace;if(q)q.puntos=trazo;else RUTAS.push(q={id:nuevoId(),nombre:'Ruta nueva',puntos:trazo});rehace=null;muestra('ruta');cambio();colocar(false);rehacer()}
function cambio(clave){const a=JSON.stringify(estado());if(a===previo)return;if(!clave||clave!==ultima)historia.push(previo);ultima=clave||null;previo=a;
 try{localStorage.setItem(BORRADOR,JSON.stringify({base:publicado,datos:estado()}))}catch{}panel();textos();editor()}
function rehacer(){montar();marcas();panel();textos();editor()}
function volver(json){map.closePopup();for(const[o,c]of vivas)if(!ZONAS.includes(o)){c.remove();vivas.delete(o)}aplicar(JSON.parse(json));sesion=Math.max(1,inicial);medir();previo=json;ultima=null;
 try{if(json===publicado)localStorage.removeItem(BORRADOR);else localStorage.setItem(BORRADOR,JSON.stringify({base:publicado,datos:estado()}))}catch{}
 donde={n:'mundo'};montar();mirar();nombresZonas();rehacer()}
function editable(mk,o,t){mk.bindPopup(()=>formulario(o,t),abre).on('click',()=>{if(colocando==='ruta'){map.closePopup();punto(o.x,o.y)}else if(colocando)map.closePopup()})
 .on('dragend',()=>{const p=mk.getLatLng();o.x=+p.lng.toFixed(2);o.y=+(-p.lat).toFixed(2);if(t==='mision'){const c=vivas.get(o);if(c){c.remove();vivas.delete(o)}ubicar(o);medir()}cambio();setTimeout(rehacer,0)})}
function campo(t,e,id){const d=crea('div',undefined,'campo'),l=crea('label',t);e.id=id;l.htmlFor=id;d.append(l,e);return d}
function formulario(o,t){const d=crea('div',undefined,'pop');d.onkeydown=e=>e.stopPropagation();
 const n=crea('input');n.value=o.nombre;n.maxLength=80;n.oninput=()=>{o.nombre=n.value.trim()||'Sin nombre';cambio('n'+t+o.id)};d.append(campo('Nombre',n,'ed-nombre'));
 if(!['mision','ruta'].includes(t)){const q=crea('select');for(const c of['capital','pueblo','puerto','tienda']){const p=crea('option',UNO[c]);p.value=c;q.append(p)}q.value=o.tipo;q.onchange=()=>{o.tipo=q.value;muestra(o.tipo);cambio();rehacer();o.mk.addTo(map).openPopup()};d.append(campo('Tipo',q,'ed-tipo'))}
 const s=crea('input');s.type='number';s.min=1;s.max=SESION_MAX;s.value=o.desde||1;s.oninput=()=>{const v=Math.min(SESION_MAX,Math.max(1,parseInt(s.value)||1));if(v>1||t==='mision')o.desde=v;else delete o.desde;cambio('s'+t+o.id)};d.append(campo('Aparece desde la sesión',s,'ed-sesion'));
 const a=crea('textarea');a.rows=2;a.maxLength=600;a.value=o.nota||'';a.oninput=()=>{o.nota=a.value.trim()||undefined;cambio('a'+t+o.id)};d.append(campo('Descripción',a,'ed-nota'));
 const f=crea('div',undefined,'dos'),b=boton('Borrar',()=>{const g=t==='mision'?MISIONES:t==='ruta'?RUTAS:LUGARES;g.splice(g.indexOf(o),1);const c=vivas.get(o);if(c){c.remove();vivas.delete(o)}map.closePopup();cambio();rehacer()});
 if(t==='mision')f.append(boton('Ver escena',()=>{map.closePopup();ir('mision-'+o.id)}));if(t==='ruta')f.append(boton('Redibujar',()=>{rehace=o;colocar('ruta')}));f.append(b);d.append(f);return d}
function archivo(){const e=estado(),j=a=>'[\n '+a.map(o=>JSON.stringify(o)).join(',\n ')+'\n]';
 return'// Datos del mapa de Nostos. Este archivo lo genera el modo editor (dirección de la página + ?dm).\n// Posiciones en un lienzo de 1000 x 1000. "desde" = sesión a partir de la que aparece.\nconst FOTO_MUNDO='+JSON.stringify(FOTO_MUNDO)+';\nconst SESION_INICIAL='+inicial+';\nconst ZONAS='+j(e.zonas)+';\nconst MISIONES='+j(e.misiones)+';\nconst LUGARES='+j(e.lugares)+';\nconst RUTAS='+j(e.rutas)+';\n'}
function editor(){const hay=previo!==publicado;$('#dm').hidden=!esDM;$('#editar').textContent=editando?'Ver como jugador':'Editar el mapa';$('#editar').setAttribute('aria-pressed',editando);$('#herramientas').hidden=!editando;$('#ses').hidden=editando;
 $('#deshacer').disabled=!historia.length;$('#descartar').disabled=$('#copiar').disabled=$('#bajar').disabled=!hay;$('#estado').textContent=aviso||(hay?'Tienes cambios sin publicar, guardados en este navegador.':'No hay cambios pendientes.');$('#sesion-jugadores').value=inicial;document.body.classList.toggle('editando',editando)}
function nombresZonas(){$('#regiones').replaceChildren(...ZONAS.map(z=>{const i=crea('input');i.value=z.nombre;i.maxLength=60;i.oninput=()=>{z.nombre=i.value.trim()||'Zona '+z.id;cambio('z'+z.id)};return campo('Región '+z.id,i,'region-'+z.id)}))}
$('#editar').onclick=()=>{editando=!editando;if(colocando)colocar(false);map.closePopup();if(!editando)sesion=inicial;if(donde.m&&!aLaVista(donde.m))ir('zona-'+donde.z.id);mirar();rehacer();hallar()};
for(const b of document.querySelectorAll('[data-pon]'))b.onclick=()=>{rehace=null;colocar(b.dataset.pon)};
$('#terminar').onclick=terminar;$('#deshacer').onclick=()=>{if(historia.length)volver(historia.pop())};
$('#descartar').onclick=()=>{historia.push(previo);aviso='';volver(publicado)};
$('#vaciar').onclick=()=>{map.closePopup();for(const m of MISIONES){const c=vivas.get(m);if(c){c.remove();vivas.delete(m)}}MISIONES.length=LUGARES.length=RUTAS.length=0;cambio();if(donde.m)ir('mundo');rehacer()};
$('#sesion-jugadores').oninput=e=>{inicial=Math.min(SESION_MAX,Math.max(1,parseInt(e.target.value)||1));sesion=inicial;const v=e.target.value;cambio('ses');montar();marcas();e.target.value=v};
$('#copiar').onclick=async()=>{const t=archivo(),a=$('#texto');a.value=t;try{await navigator.clipboard.writeText(t);$('#estado').textContent='Copiado. Pégaselo a Claude en el chat para publicarlo.'}catch{a.hidden=false;a.focus();a.select();$('#estado').textContent='Copia el texto del recuadro y pégaselo a Claude en el chat.'}};
$('#bajar').onclick=()=>{const u=URL.createObjectURL(new Blob([archivo()],{type:'text/javascript'})),a=crea('a');a.href=u;a.download='datos.js';a.click();setTimeout(()=>URL.revokeObjectURL(u),5000)};
$('#nuevo').onclick=()=>colocar('mio');$('#cancelar').onclick=()=>{rehace=null;colocar(false)};
nombresZonas();editor();montar();
abrir(innerWidth>760);panel();textos();const inicio=leer();map.setView(ll(500,500),-1,{animate:false});
function ajustar(d){map.invalidateSize({animate:false});map.setMinZoom(-4);medir();viajar(d,true);map.setMinZoom(fitM-.2);map.setMaxBounds(MUNDO.pad(1.2))}
ajustar(inicio);marcas();
let tam=innerWidth+'x'+innerHeight;addEventListener('resize',()=>{const t=innerWidth+'x'+innerHeight;if(t!==tam){tam=t;ajustar(donde)}});
}
