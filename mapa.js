// Mapa de Nostos. Dos vistas: el mundo y la región. La misión se abre como ficha.
{
const $=s=>document.querySelector(s),ll=(x,y)=>L.latLng(-y,x),caja=(x,y,w,h)=>L.latLngBounds(ll(x,y+h),ll(x+w,y));
const cx=z=>z.x+z.w/2,cy=z=>z.y+z.h/2;
const encajar=z=>{z.caja=caja(z.x,z.y,z.w,z.h)};ZONAS.forEach(encajar);
// La región de una misión es la que contiene su punto (la más pequeña), o la más cercana.
const zonaMas=(x,y)=>[...ZONAS].sort((a,b)=>{const f=z=>x>=z.x&&x<=z.x+z.w&&y>=z.y&&y<=z.y+z.h?z.w*z.h/1e9:Math.hypot(x-cx(z),y-cy(z));return f(a)-f(b)})[0];
function ubicar(m){m.z=zonaMas(m.x,m.y)}
// --- Borrador del editor (solo con ?dm) ---
const esDM=new URLSearchParams(location.search).has('dm'),BORRADOR='nostos-borrador',SESION_MAX=60;
const PASOS=3; // cuántas acciones se pueden deshacer o rehacer
let inicial=SESION_INICIAL,editando=false,zonasOn=false,aviso='';
const toma=(o,c)=>Object.fromEntries(c.filter(k=>o[k]!==undefined&&o[k]!=='').map(k=>[k,o[k]]));
const BARCO_BASE={x:553,y:413,rumbo:300,nivel:0,visible:false},CLAVES_BARCO=['x','y','rumbo','nivel','visible'],NAVE={...BARCO_BASE,...(typeof BARCO==='undefined'?{}:BARCO)};
const estadoDe=(inicial,ZONAS,MISIONES,LUGARES,RUTAS,CAPAS,ANOMALIAS,barco)=>({sesion:inicial,zonas:ZONAS.map(o=>toma(o,['id','nombre','lema','x','y','w','h','nx','ny'])),misiones:MISIONES.map(o=>toma(o,['id','nombre','principal','desde','x','y','nota','dificultad','recompensa','mapa','arte'])),
 lugares:LUGARES.map(o=>toma(o,['id','tipo','nombre','x','y','desde','nota','local','capa'])),rutas:RUTAS.map(o=>toma(o,['id','nombre','puntos','desde','nota','local','frontera'])),capas:[...CAPAS].sort(),anomalias:[...ANOMALIAS].sort(),barco:toma({...BARCO_BASE,...barco},CLAVES_BARCO)});
const estado=()=>estadoDe(inicial,ZONAS,MISIONES,LUGARES,RUTAS,CAPAS,ANOMALIAS,NAVE);
let publicado=JSON.stringify(estado());
// Borradores guardados antes de que existieran las capas o el barco
const alDia=d=>{d.capas??=[1];d.anomalias??=[];d.barco??={...JSON.parse(publicado).barco};return d};
function aplicar(e){inicial=e.sesion;e.zonas.forEach(q=>{const z=ZONAS.find(z=>z.id===q.id);if(z){for(const k of['nombre','lema','x','y','w','h'])if(q[k]!==undefined)z[k]=q[k];for(const k of['nx','ny'])if(q[k]===undefined)delete z[k];else z[k]=q[k];encajar(z)}});
 MISIONES.splice(0,MISIONES.length,...e.misiones);LUGARES.splice(0,LUGARES.length,...e.lugares);RUTAS.splice(0,RUTAS.length,...e.rutas);CAPAS.splice(0,9,...(e.capas||[1]));ANOMALIAS.splice(0,99,...(e.anomalias||[]));Object.assign(NAVE,e.barco);MISIONES.forEach(ubicar)}
if(esDM)try{const b=JSON.parse(localStorage.getItem(BORRADOR));if(b){alDia(b.datos);b.base=JSON.stringify(alDia(JSON.parse(b.base)));if(JSON.stringify(b.datos)===publicado)localStorage.removeItem(BORRADOR);
 else{aplicar(b.datos);editando=true;if(b.base!==publicado)aviso='La página publicada cambió después de empezar este borrador. Si lo publicas, reemplazará esos cambios.'}}}catch{}
MISIONES.forEach(ubicar);
const crea=(t,x,c)=>{const e=document.createElement(t);if(x!==undefined)e.textContent=x;if(c)e.className=c;return e};
function boton(t,f){const b=crea('button',t);b.onclick=f;return b}
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,MUNDO=caja(55,55,890,890);
const map=L.map('map',{crs:L.CRS.Simple,zoomSnap:0,zoomDelta:.6,wheelPxPerZoomLevel:110,minZoom:-4,maxZoom:12,attributionControl:false,zoomControl:false,maxBoundsViscosity:.8});
L.control.zoom({position:'topright',zoomInTitle:'Acercar',zoomOutTitle:'Alejar'}).addTo(map);
const movil=()=>innerWidth<=760,izq=()=>!movil()&&document.body.classList.contains('abierto')?330:0;
function encuadre(b,hueco=0){const o=map.options,a=o.minZoom,c=o.maxZoom;o.minZoom=-4;o.maxZoom=12;const m=movil(),r=map._getBoundsCenterZoom(b,{paddingTopLeft:[12+izq()+Math.max(0,hueco),m?(hueco===-1?120:70):24],paddingBottomRight:[12,m?$('#pie').offsetHeight+18:24]});o.minZoom=a;o.maxZoom=c;return r}
let base=0,enRep=null,sesion=inicial,donde={n:'mundo'},abierta=null,turno=0,colocando=false;
// Lo que cada jugador guarda en su navegador
const CLAVE='nostos-prueba';let mio={ocultas:[],hechas:[],marcadores:[]};
try{mio={...mio,...JSON.parse(localStorage.getItem(CLAVE)||'{}')}}catch{}
const guardar=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(mio))}catch{}};
const ve=c=>!mio.ocultas.includes(c),hecha=m=>mio.hechas.includes(m.id);
const aLaVista=o=>editando||!o.desde||o.desde<=sesion;
// Dos clases de misión: secundarias (en el orden que quieran) y la principal, que cierra la sesión.
const claseM=m=>m.principal?'principal':'mision',porOrden=(a,b)=>(a.desde||1)-(b.desde||1)||!!a.principal-!!b.principal;
const abiertas=z=>MISIONES.filter(m=>m.z===z&&aLaVista(m)).sort(porOrden);
const deSesion=m=>MISIONES.filter(q=>(q.desde||1)===(m.desde||1));
// --- El fondo: los mapas pintados, cortados en trozos. Solo se carga lo que se ve, al tamaño que pide la pantalla ---
let hoja=null;const puestas=new Map(),TROZO=512;
const cuadro=z=>{if(!z)return[0,0,1000];const[x,y,w,h]=MARCOS[z.id],l=Math.max(w,h)*1.3;return[x+w/2-l/2,y+h/2-l/2,l]};
let capaV=1;const deCapa=(n,c=capaV)=>c>1?'c'+c+'_'+n:''+n,capaDe=k=>+(k.match(/^c(\d)_/)||[0,1])[1];
const ruta=(n,a,c=capaV)=>'mapas/'+deCapa(n,c)+'/'+a+'.webp?v='+(c>1?CAPAS_V:MOSAICO_V);
// Cada capa tiene su panel. Al cambiar, la nueva se prepara invisible y se funde sobre la anterior cuando ya cargó.
const FUNDIDO=1100,panel_={};for(const c of[1,2,3]){const p=panel_[c]=map.createPane('capa'+c);p.className+=' fondo-capa';p.style.zIndex=201;p.style.opacity=c===1?1:0}
let encima=201,relojFundido=0,fundida=1;
function fundir(){if(fundida===capaV)return;const c=fundida=capaV,p=panel_[c];
 if(p.style.opacity==='1')for(const o of[1,2,3]){if(o!==c)panel_[o].style.opacity=0}
 else{p.style.zIndex=++encima;p.getBoundingClientRect();p.style.opacity=1}
 document.body.classList.remove('cambia');clearTimeout(relojFundido);
 relojFundido=setTimeout(()=>{for(const[k,o]of puestas)if(capaDe(k)!==c){o.remove();puestas.delete(k)}for(const[k,o]of anomPuestas)if(+k.split('/')[1]!==c){o.remove();anomPuestas.delete(k)}
  for(const o of[1,2,3])if(o!==c)panel_[o].style.opacity=0;for(const o of[1,2,3])panel_[o].style.zIndex=o===c?202:201;encima=202},FUNDIDO+80)}
const listas=new Map();
function precarga(n,capa=capaV){const c=deCapa(n,capa);if(!listas.has(c))listas.set(c,new Promise(f=>{const i=new Image();i.onload=()=>i.decode?i.decode().then(f,f):f();i.onerror=()=>{listas.delete(c);f()};i.src=ruta(n,'base',capa)}));return listas.get(c)}
// Trozos visibles de un mapa en el tamaño adecuado; vacío si basta con la imagen base
function trozos(n,q,v,tapa){const[x0,y0,l]=q,falta=Math.pow(2,map.getZoom())*l*Math.min(devicePixelRatio||1,2),r=[];if(falta<=1100)return r;
 const t=[...MOSAICO[n]].sort((a,b)=>a-b).find(t=>t>=falta*.8)||Math.max(...MOSAICO[n]),u=l*TROZO/t,k=Math.ceil(t/TROZO),lim=q=>Math.max(0,Math.min(k-1,Math.floor(q)));
 const a=v.getWest(),b=v.getEast(),c=-v.getNorth(),d=-v.getSouth();if(b<x0||a>x0+l||d<y0||c>y0+l)return r;
 for(let j=lim((c-y0)/u);j<=lim((d-y0)/u);j++)for(let i=lim((a-x0)/u);i<=lim((b-x0)/u);i++){const w=Math.min(u,l-i*u),h=Math.min(u,l-j*u),X=x0+i*u,Y=y0+j*u;
  if(tapa){const[p,q,m]=tapa;if(X>=p&&Y>=q&&X+w<=p+m&&Y+h<=q+m)continue}
  r.push([t+'_'+i+'_'+j,caja(X,Y,w,h)])}return r}
function pintar(){const v=map.getBounds().pad(.15),quiero=new Map(),z=donde.z,base=(n,q,o)=>{const[x,y,l]=cuadro(q);quiero.set(deCapa(n)+'/base',[ruta(n,'base'),caja(x,y,l,l),o])};
 base(0,null,1);const det=z&&capaV===1?Object.entries(DETALLES).filter(([,d])=>d.region===z.id):[];
 for(const[a,b]of trozos(0,cuadro(),v,z&&cuadro(z)))quiero.set(deCapa(0)+'/'+a,[ruta(0,a),b,2]);
 if(z){base(z.id,z,3);for(const[a,b]of trozos(z.id,cuadro(z),v,det[0]&&det[0][1].caja))quiero.set(deCapa(z.id)+'/'+a,[ruta(z.id,a),b,4]);
  det.forEach(([n,{caja:c}],i)=>{quiero.set(z.id+'/'+n+'/base',[ruta(n,'base'),caja(c[0],c[1],c[2],c[2]),5+i*2]);for(const[a,b]of trozos(n,c,v,det[i+1]&&det[i+1][1].caja))quiero.set(z.id+'/'+n+'/'+a,[ruta(n,a),b,6+i*2])})}
 let faltan=0;const limpia=()=>{if(faltan>0||pintar.v!==quiero)return;for(const[k,c]of puestas)if(!quiero.has(k)&&capaDe(k)===capaV){c.remove();puestas.delete(k)}fundir()};pintar.v=quiero;
 // Al cambiar de vista se quita enseguida la región anterior; dentro de una vista se espera a que lo nuevo cargue.
 for(const[k,c]of puestas)if(!/^(c\d_)?0\//.test(k)&&!(z&&k.replace(/^c\d_/,'').startsWith(z.id+'/'))){c.remove();puestas.delete(k)}
 for(const[k,[u,b,o]]of quiero)if(!puestas.has(k)){faltan++;const c=L.imageOverlay(u,b,{pane:'capa'+capaV,zIndex:o}),ya=()=>{faltan--;limpia()};c.on('load',ya).on('error',()=>{puestas.delete(k);c.remove();ya()});puestas.set(k,c);c.addTo(map)}
 limpia();if(fundida!==capaV){const q=quiero;setTimeout(()=>{if(pintar.v===q)fundir()},5000)}hoja=true;pintarAnomalias();document.body.classList.toggle('en-zona',!!z)}
// --- Anomalías: piezas transparentes sobre el fondo, solo las que estén encendidas ---
const anomPuestas=new Map(),encendida=a=>ANOMALIAS.includes(a.id);
function rectAnomalia(a,z){let[x,y,w,h]=a.caja;if(z){const[p,q,m]=REAL[z.id],[X,Y,l]=cuadro(z),k=l/m;x=X+(x-p)*k;y=Y+(y-q)*k;w*=k;h*=k}return caja(x,y,w,h)}
function pintarAnomalias(){const v=map.getBounds().pad(.15),z=donde.z,quiero=new Map();
 for(const a of CATALOGO)if(encendida(a)&&capaV<=a.capas){const b=rectAnomalia(a,z);if(!v.intersects(b))continue;const an=Math.pow(2,map.getZoom())*Math.max(a.caja[2],a.caja[3])*Math.min(devicePixelRatio||1,2),t=an>620?'g':'m';quiero.set([a.id,capaV,z?z.id:0,t].join('/'),['anomalias/'+t+'/'+a.id+'_'+capaV+'.webp?v='+CAPAS_V,b])}
 for(const[k,c]of anomPuestas)if(+k.split('/')[1]===capaV)if(!quiero.has(k)){const g=k.slice(0,-1),otra=[...quiero.keys()].find(q=>q.startsWith(g));if(otra)c.sobra=otra;else{anomPuestas.delete(k);c.getElement()?.classList.remove('lista');setTimeout(()=>c.remove(),k.split('/')[2]===String(z?z.id:0)?600:0)}}else c.sobra=null;
 for(const[k,[u,b]]of quiero)if(!anomPuestas.has(k)){const c=L.imageOverlay(u,b,{pane:'capa'+capaV,zIndex:20,className:'anomalia'});anomPuestas.set(k,c);
  c.on('load',()=>{c.getElement()?.classList.add('lista');for(const[q,o]of anomPuestas)if(o.sobra===k){o.remove();anomPuestas.delete(q)}}).on('error',()=>{c.remove();anomPuestas.delete(k)});c.addTo(map)}}
const capasLibres=()=>editando?[1,2,3]:[1,...[2,3].filter(c=>CAPAS.includes(c))];
let relojMarcas=0;
function verCapa(c){if(!capasLibres().includes(c))c=1;if(c!==capaV){capaV=c;map.closePopup();clearTimeout(relojMarcas);
  if(hoja&&!turnoActivo){document.body.classList.add('cambia');relojMarcas=setTimeout(()=>{marcas();textos()},quieto?0:300);pintar()}else marcas()}botonesCapa()}
// Una anomalía encendida es un destino propio, igual que un continente. Las pequeñas usan de fondo la región donde están, que tiene más detalle.
function fondoDe(a){const[x,y,w,h]=a.caja,X=x+w/2,Y=y+h/2;if(Math.max(w,h)>=40)return;return ZONAS.filter(z=>{const[p,q,m]=REAL[z.id];return X>p&&X<p+m&&Y>q&&Y<q+m}).sort((a,b)=>REAL[a.id][2]-REAL[b.id][2])[0]}
const marcoDe=d=>d.a?rectAnomalia(d.a,d.z).pad(-.06):d.z?d.z.caja:MUNDO;
let origen=null;
function verAnomalia(a){origen=donde.a?origen:donde.z?donde.z.id:null;if(movil())abrir(false);if(capaV>a.capas)verCapa(1);ir('anomalia-'+a.id)}
function zonasAnomalia(){for(const a of CATALOGO.filter(a=>encendida(a)&&capaV<=a.capas&&a!==donde.a).sort((a,b)=>b.caja[2]*b.caja[3]-a.caja[2]*a.caja[3])){
 const b=rectAnomalia(a,donde.z),c=b.getCenter(),min=donde.z?0:7,W=Math.max(min,(b.getEast()-b.getWest())*.36),H=Math.max(min,(b.getNorth()-b.getSouth())*.36),p=[];for(let i=0;i<28;i++){const t=i/28*Math.PI*2;p.push(L.latLng(c.lat+Math.sin(t)*H,c.lng+Math.cos(t)*W))}
 const luz=si=>{for(const[k,o]of anomPuestas)if(k.startsWith(a.id+'/'))o.getElement()?.classList.toggle('brilla',si)};
 L.polygon(p,{stroke:false,fillOpacity:0,className:'zona-anomalia'}).bindTooltip(a.nombre,{sticky:true,direction:'top',className:'lbl'}).on('mouseover',()=>{if(!colocando)luz(true)}).on('mouseout remove',()=>luz(false)).on('click',()=>{if(!colocando)verAnomalia(a)}).addTo(marcasG)}}
function trasAnomalias(){if(donde.a&&!encendida(donde.a))return ir('mundo');marcas();if(hoja&&!turnoActivo)pintarAnomalias()}
function botonesCapa(){const q=capasLibres(),d=$('#capas');d.hidden=q.length<2;d.replaceChildren(...q.map(c=>{const b=boton(NOMBRE_CAPA[c],()=>{verCapa(c);$('#capas [aria-pressed=true]')?.focus()});b.setAttribute('aria-pressed',c===capaV);b.onpointerenter=()=>{if(c!==capaV)precarga(donde.z?donde.z.id:0,c)};return b}));document.body.classList.toggle('bajo-agua',capaV>1)}
// Ficha de una anomalía: apodo, cómo es y qué sucede
function fichaAnomalia(a){const q=(t,x)=>{const p=crea('p');p.append(crea('b',t+' '),x);return p};return[crea('p',a.apodo||a.nota,'apodo'),...(a.como?[q('Cómo es.',a.como),q('Qué sucede.',a.sucede)]:[])]}
function irAnomalia(a){if(encendida(a))return verAnomalia(a);if(movil())abrir(false);if(capaV>a.capas)verCapa(1);const[x,y,w,h]=a.caja,c=ll(x+w/2,y+h/2),z=[...ZONAS].filter(z=>{const[p,q,m]=REAL[z.id];return x+w/2>p&&x+w/2<p+m&&y+h/2>q&&y+h/2<q+m}).sort((a,b)=>REAL[a.id][2]-REAL[b.id][2])[0],
 fin=()=>{const p=rectAnomalia(a,donde.z).getCenter(),d=crea('div',undefined,'pop');d.append(crea('h3',a.nombre),...fichaAnomalia(a));map.setView(p,Math.max(map.getZoom(),Math.min(map.getMaxZoom(),Math.log2(Math.min(map.getSize().x,map.getSize().y)*.45/Math.max(w,h)))),{animate:!quieto});L.popup(abre).setLatLng(p).setContent(d).openOn(map)};
 if(donde.z===z&&!donde.a)return fin();history.pushState(null,'',z?'#zona-'+z.id:'#mundo');viajar(z?{n:'zona',z}:{n:'mundo'},fin)}
function listaAnomalias(){const d=$('#descubiertas'),q=CATALOGO.filter(encendida);$('#sec-descubiertas').hidden=!q.length||editando;d.replaceChildren(...q.map(a=>boton(a.nombre,()=>irAnomalia(a))));
 if(!esDM)return;$('#anom-cuenta').textContent=q.length+' de '+CATALOGO.length+' encendidas';
 const inter=(id,t,si,f)=>{const b=crea('button',undefined,'inter');b.id=id;b.setAttribute('role','switch');b.setAttribute('aria-checked',si);b.append(crea('span',t),crea('i'));b.onclick=()=>{f(!si);$('#'+id)?.focus()};return b},alterna=(l,v,si)=>{if(si)l.push(v);else l.splice(l.indexOf(v),1)};
 $('#capas-jugadores').replaceChildren(...[2,3].map(c=>inter('ver-capa-'+c,NOMBRE_CAPA[c],CAPAS.includes(c),si=>{alterna(CAPAS,c,si);cambio();listaAnomalias()})));
 for(const g of[0,1,2])$('#anom-'+g).replaceChildren(...CATALOGO.filter(a=>a.grupo===g).map(a=>{const f=crea('div',undefined,'fila-anom');const bt=boton(a.nombre,()=>irAnomalia(a));if(a.apodo)bt.append(crea('small',a.apodo));f.append(bt,inter('sw-'+a.id,'',encendida(a),si=>{alterna(ANOMALIAS,a.id,si);cambio();listaAnomalias();trasAnomalias()}));f.lastChild.setAttribute('aria-label',a.nombre);return f}))}
map.on('moveend',()=>{if(hoja&&!turnoActivo){pintar();tope();acomodar()}});
let turnoActivo=false;
// --- Viajes entre vistas ---
const clave=d=>d.a?'anomalia-'+d.a.id:d.z?'zona-'+d.z.id:'mundo';
function leer(){const an=location.hash.match(/^#anomalia-(a\d+)$/),a=an&&CATALOGO.find(a=>a.id===an[1]);if(a&&encendida(a))return{n:'anomalia',a,z:fondoDe(a)};
 const h=location.hash.match(/^#(zona|mision)-(\d+)$/);if(!h)return{n:'mundo'};
 if(h[1]==='zona'){const z=ZONAS.find(z=>z.id==h[2]);return z?{n:'zona',z}:{n:'mundo'}}
 const m=MISIONES.find(m=>m.id==h[2]);return m&&aLaVista(m)?{n:'zona',z:m.z,m}:{n:'mundo'}}
function ir(h){if(location.hash==='#'+h)seguir();else location.hash=h}
function seguir(){const d=leer();if(d.a&&capaV>d.a.capas)verCapa(1);if(!d.m)cerrarFicha();if(clave(d)===clave(donde)&&!turnoActivo){if(d.m)abrirFicha(d.m)}else viajar(d,()=>{if(d.m)abrirFicha(d.m)})}
function libre(){map.setMaxBounds(null);map.setMinZoom(-4);map.setMaxZoom(12)}
// Hasta dónde se puede acercar: justo lo que da la imagen. Sobre un recuadro de detalle (una ciudad), más.
function tope(){const z=donde.z,c=map.getCenter(),x=c.lng,y=-c.lat,max=n=>Math.max(...MOSAICO[n]),d=z&&Object.entries(DETALLES).reverse().find(([,d])=>d.region===z.id&&x>d.caja[0]&&y>d.caja[1]&&x<d.caja[0]+d.caja[2]&&y<d.caja[1]+d.caja[2]);
 const t=d?Math.log2(max(d[0])/d[1].caja[2])+.1:Math.log2(max(z?z.id:0)/cuadro(z)[2])-.2;map.options.maxZoom=Math.max(t,map.options.minZoom+1.2,map.getZoom());map.fire('zoomlevelschange')}
function limites(zoom){map.setMinZoom(zoom);tope();map.setMaxBounds(map.getBounds().pad(.22))}
function llegar(d){donde={n:d.a?'anomalia':d.z?'zona':'mundo',z:d.z,a:d.a};if(!d.a&&!d.z)origen=null;enRep=null;textos();const q=meta(d);base=q.zoom;return q}
// Encuadre de llegada; en una anomalía no se acerca más de lo que aguanta el fondo
function meta(d){const q=encuadre(marcoDe(d),d.a?(movil()?-1:innerWidth-izq()>900?400:0):0);if(d.a)q.zoom=Math.min(q.zoom,Math.log2(d.z?8000/cuadro(d.z)[2]*1.6:18));return q}
// Regiones con muchos lugares (Cassia): al entrar solo se nombran capitales y repúblicas; el resto, al acercarse.
const LLENA=15,repDe=z=>LUGARES.filter(l=>l.tipo==='republica'&&aLaVista(l)&&zonaDe(l)===z);
const resumida=()=>!!donde.z&&map.getZoom()<base+.6&&LUGARES.filter(l=>aLaVista(l)&&(l.capa||1)===capaV&&zonaDe(l)===donde.z).length>LLENA;
function acercar(l){enRep=l;map.closePopup();textos();const k=Math.min(base+1.05,map.getMaxZoom()),c=map.project(ll(l.x,l.y),k);map.setView(map.unproject(c.add([-izq()/2,movil()?$('#pie').offsetHeight/2-30:0]),k),k,{animate:!quieto})}
function alejar(){enRep=null;textos();const q=meta(donde);map.setView(q.center,q.zoom,{animate:!quieto})}
map.on('zoomend',()=>{if(enRep&&!turnoActivo&&map.getZoom()<base+.5){enRep=null;textos()}});
function viajar(d,fin){const yo=++turno;map._stop();map.closePopup();libre();turnoActivo=true;
 if(quieto||!hoja){const q=llegar(d);map.setView(q.center,q.zoom,{animate:false});turnoActivo=false;pintar();limites(q.zoom);marcas();return fin&&fin()}
 if((d.z?.id)===(donde.z?.id)){ // mismo fondo: se vuela sin velo
  $('#velo').classList.remove('si');const q=llegar(d);marcas();map.once('moveend',()=>{if(yo!==turno)return;turnoActivo=false;pintar();limites(map.getZoom()<q.zoom?map.getZoom():q.zoom);acomodar();if(fin)fin()});map.flyTo(q.center,q.zoom,{duration:1.2,easeLinearity:.22});return}
 const entra=!!d.z,llega=meta(d);$('#velo').classList.add('si');const lista=Promise.race([precarga(d.z?d.z.id:0),new Promise(f=>setTimeout(f,4000))]);
 map.setView(entra?llega.center:map.getCenter(),map.getZoom()+(entra?.9:-.5),{animate:true});
 setTimeout(async()=>{await lista;if(yo!==turno)return;map._stop();const q=llegar(d);map.setView(q.center,q.zoom+(entra?-.22:.22),{animate:false});pintar();marcas();$('#velo').classList.remove('si');
  setTimeout(()=>{if(yo!==turno)return;map.setView(q.center,q.zoom,{animate:true});
   setTimeout(()=>{if(yo!==turno)return;map.setView(q.center,q.zoom,{animate:false});turnoActivo=false;pintar();limites(q.zoom);acomodar();if(fin)fin()},300)},30)},300)}
function ajustar(){map.invalidateSize({animate:false});hoja=null;viajar(donde)}
addEventListener('hashchange',seguir);
// --- Símbolos: nombre, color, tamaño y dibujo (en un cuadro de 20 x 20) ---
const MEDALLA='<circle cx="10" cy="10" r="10" fill="#fff"/><circle cx="10" cy="10" r="8.900" fill="#b9821b" stroke="#142029" stroke-width="1"/><path d="M5 13.200L4.200 7.200l3.100 2.300L10 5.300l2.700 4.200 3.100-2.300-.8 6zM5 14.200h10v1.500H5z" fill="#fff"/>';
const TIPOS={
 capital:['Capital','Capitales','#fff3d6',24,'',MEDALLA],
 capitalrep:['Capital de república','Capitales de república','#ffdf85',21,'M10 1l2.700 5.900 6.300.8-4.600 4.400 1.200 6.400L10 15.300l-5.600 3.200 1.200-6.400L1 7.700l6.300-.8z'],
 republica:['República','Repúblicas','#fff3d6',18,'M3 1h2.500v18H3zM7 2h11l-3 4 3 4H7z'],
 ciudad:['Ciudad','Ciudades','#fff3d6',20,'M2 18v-8l4-3 4 3V4h3l2-2 2 2v14h-5v-3h-2v3z'],
 pueblo:['Pueblo','Pueblos','#fff3d6',19,'M3 18v-8H1l9-8 9 8h-2v8h-5v-5H8v5z'],
 puerto:['Puerto','Puertos','#c4161c',19,'M10 1a3 3 0 0 1 1.5 5.6V8H15v2.5h-3.5v5c2-.4 3.7-1.7 4.3-3.5l-1.3.5 1.5-4 3 3-1.200.3C17 16 14 18.5 10 19c-4-.5-7-3-7.800-7.2L1 11.5l3-3 1.5 4-1.3-.5c.6 1.800 2.3 3.100 4.3 3.5v-5H5V8h3.5V6.600A3 3 0 0 1 10 1z'],
 tienda:['Tienda','Tiendas','#b8790a',19,'M3 7h3a4 4 0 0 1 8 0h3l1 12H2zM8 7h4a2 2 0 0 0-4 0z'],
 fuerte:['Base militar','Bases militares','#a3182b',19,'M10 1c2.600 1.400 5 2 8 2v6c0 5-3.300 8.200-8 10.500C5.300 17.200 2 14 2 9V3c3 0 5.400-.6 8-2z'],
 faro:['Faro','Faros','#9a3412',19,'M7 19l1-10H6V7h2V4l2-3 2 3v3h2v2h-2l1 10zM1 4l4 1v1L1 7zM19 4l-4 1v1l4 1z'],
 ruinas:['Ruinas','Ruinas','#fff3d6',18,'M2 19v-2h1V7H2V5h5v2H6v10h2V11l3-2v8h2v-6l3 2v4h2v2z'],
 templo:['Templo','Templos','#31508a',19,'M10 1l9 6v2H1V7zM3 10h2v6H3zM7 10h2v6H7zM11 10h2v6h-2zM15 10h2v6h-2zM1 17h18v2H1z'],
 peligro:['Peligro','Peligros','#8f1239',19,'M10 1l9.5 17.5H.5zM9 7v6h2V7zM9 14.5v2h2v-2z']};
const simbolo=(t,k=1)=>{const[, ,c,n,d,m]=TIPOS[t];if(m)return'<svg class="sim" viewBox="-1.5 -1.5 23 23" width="'+n*k+'" height="'+n*k+'" aria-hidden="true">'+m+'</svg>';return'<svg class="sim" viewBox="-1.5 -1.5 23 23" width="'+n*k+'" height="'+n*k+'" aria-hidden="true"><path d="'+d+'" fill="'+c+'" fill-rule="evenodd" stroke="'+(c==='#fff3d6'||c==='#ffdf85'?'#142029':'#fff')+'" stroke-width="2.2" stroke-linejoin="round" paint-order="stroke"/></svg>'};
const CATS=()=>[['mision','Misiones secundarias'],['principal','Misiones principales'],...Object.entries(TIPOS).filter(([t])=>LUGARES.some(l=>l.tipo===t&&aLaVista(l))).map(([t,q])=>[t,q[1]]),...(RUTAS.some(q=>!q.frontera&&aLaVista(q))?[['ruta','Rutas marítimas']]:[]),['mio','Mis marcadores']];
const UNO={...Object.fromEntries(Object.entries(TIPOS).map(([t,q])=>[t,q[0]])),ruta:'Ruta marítima',frontera:'Frontera',mio:'Mi marcador',zona:'Región',mision:'Misión secundaria',principal:'Misión principal'};
const ESTRELLA='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.500l2.600 5.500 6 .8-4.400 4.200 1.100 6L10 15.100 4.700 18l1.100-6L1.400 7.800l6-.8z" fill="#fff"/></svg>';
const dibujo=t=>TIPOS[t]?simbolo(t,.9):'<i class="p p-'+t+'">'+(t==='principal'?ESTRELLA:'')+'</i>';
const zonaDe=l=>ZONAS.find(z=>z.caja.contains(ll(l.x,l.y)));
const icono=(t,c='')=>L.divIcon({className:'lugar'+c,html:dibujo(t),iconSize:[30,30]});
function ficha(l,t){const d=crea('div',undefined,'pop'),z=l.puntos?null:zonaDe(l);d.append(crea('h3',l.nombre),crea('p',UNO[t]+(z?' · '+z.nombre:'')));if(l.nota)d.append(crea('p',l.nota));if(z&&!donde.z)d.append(boton('Ir a '+z.nombre,()=>ir('zona-'+z.id)));return d}
const abre={minWidth:200,maxHeight:380,autoPanPaddingTopLeft:[movil()?10:340,70],autoPanPaddingBottomRight:[14,14]};
const futuro=o=>editando&&o.desde>sesion?' futuro':'';
// Redondea las esquinas de una ruta sin mover sus extremos
function curva(p){for(let k=0;k<2;k++){const q=[p[0]];for(let i=0;i<p.length-1;i++){const[a,b]=p[i],[c,d]=p[i+1];if(i)q.push([a*.75+c*.25,b*.75+d*.25]);if(i<p.length-2)q.push([a*.25+c*.75,b*.25+d*.75])}q.push(p[p.length-1]);p=q}return p}
const propios=new Map();
function pinMio(o){const mk=L.marker(ll(o.x,o.y),{icon:icono('mio'),title:o.nombre}).bindPopup(()=>{const d=crea('div',undefined,'pop'),e=crea('label','Nombre'),i=crea('input'),b=crea('button','Borrar marcador');
  i.id='nombre-mio';e.htmlFor=i.id;i.maxLength=60;i.value=o.nombre;i.oninput=()=>{o.nombre=i.value.trim()||'Sin nombre';guardar();panel()};
  b.onclick=()=>{mio.marcadores=mio.marcadores.filter(q=>q!==o);guardar();mk.remove();propios.delete(o);panel()};d.append(e,i,b);return d},abre);propios.set(o,mk);return mk}
mio.marcadores.forEach(pinMio);
let montados=[];
function montar(){montados.forEach(m=>m.remove());montados=[];
 for(const l of LUGARES){l.mk=L.marker(ll(l.x,l.y),{icon:l.tipo==='republica'?L.divIcon({className:'republica'+futuro(l),html:crea('b',l.nombre),iconSize:[0,0]}):icono(l.tipo,(l.tipo.startsWith('capital')?' lugar-capital':'')+futuro(l)),title:l.nombre,draggable:editando,zIndexOffset:l.tipo==='capital'?200:l.tipo==='republica'?-600:0});
  if(editando)editable(l.mk,l,l.tipo);else if(l.tipo==='republica')l.mk.on('click',()=>{if(!colocando)acercar(l)});else l.mk.bindPopup(()=>ficha(l,l.tipo),abre);montados.push(l.mk)}
 for(const q of RUTAS){const p=curva(q.puntos).map(([x,y])=>ll(x,y));q.mk=L.layerGroup([L.polyline(p,{color:q.frontera?'#ffe9b0':'#fff',weight:q.frontera?2.2:1.8,opacity:futuro(q)?.35:q.frontera?.9:q.local?.6:.75,dashArray:q.frontera?'8 6':'2 7',lineCap:'round',interactive:false,smoothFactor:.5}),
   L.polyline(p,{weight:16,opacity:0,interactive:!colocando}).bindPopup(()=>editando?formulario(q,'ruta'):ficha(q,q.frontera?'frontera':'ruta'),abre)]);montados.push(q.mk)}
 verLugares()}
function pon(mk,si){if(mk&&si!==map.hasLayer(mk))si?mk.addTo(map):mk.remove()}
// Desde el mundo se ven capitales, puertos y lo que esté en mar abierto; dentro de una región, todo.
const DESDE_FUERA=['capital','puerto'];
function verLugares(){pintarBarco();for(const l of LUGARES)pon(l.mk,(l.capa||1)===capaV&&ve(l.tipo)&&aLaVista(l)&&(!!donde.z||!l.local&&(DESDE_FUERA.includes(l.tipo)||!zonaDe(l))));for(const q of RUTAS)pon(q.mk,capaV===1&&ve(q.frontera?'republica':'ruta')&&aLaVista(q)&&(!!donde.z||!q.local&&!q.frontera));for(const mk of propios.values())pon(mk,ve('mio'))}
// --- Nombres: se colocan a un lado u otro del símbolo para que no se pisen ---
const regla=document.createElement('canvas').getContext('2d');
function acomodar(){const corto=resumida(),tam=map.getSize(),cajas=[],en=(x,y,w,h)=>({x,y,w,h}),choca=a=>cajas.reduce((n,b)=>n+Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x))*Math.max(0,Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y)),0);
 const P=o=>map.latLngToContainerPoint(o.mk.getLatLng()),hay=o=>o.mk&&map.hasLayer(o.mk),todos=LUGARES.filter(hay),lug=todos.filter(l=>l.tipo!=='republica'),mis=donde.z||editando?MISIONES.filter(hay):[],k=donde.z?1:.78;
 for(const l of lug){const p=P(l),n=TIPOS[l.tipo][3]*k;cajas.push(en(p.x-n/2,p.y-n/2,n,n))}for(const m of mis){const p=P(m);const g=m.principal?12:7;cajas.push(en(p.x-g,p.y-g,g*2,g*2))}
 if(map.hasLayer(barcoMk)){const p=map.latLngToContainerPoint(barcoMk.getLatLng());cajas.push(en(p.x-15,p.y-15,30,30));if(!deCerca())cajas.push(en(p.x-44,p.y+14,88,18))}
 // Nombres de continentes, solo desde fuera: debajo de sus tierras
 for(const l of todos)if(l.tipo==='republica'){const p=P(l);regla.font='700 17px Georgia,serif';const w=regla.measureText(l.nombre.toUpperCase()).width+l.nombre.length*3;cajas.push(en(p.x-w/2,p.y-10,w,20))}
 marcasG.eachLayer(m=>{if(!m.region)return;const p=map.latLngToContainerPoint(m.getLatLng());regla.font='italic 600 17px Georgia,serif';const w=regla.measureText(m.region).width+m.region.length*1.5,ex=m.alerta?16:0;let mejor=[1e9,0];
  for(const dy of m.fijo?[0]:[12,26,40,-2]){const c=choca(en(p.x-w/2,p.y+dy-10-ex,w+ex,20+ex));if(c<mejor[0])mejor=[c,dy];if(!c)break}
  cajas.push(en(p.x-w/2,p.y+mejor[1]-10-ex,w+ex,20+ex));m.dy=mejor[1];const e=m.getElement();if(e)e.firstChild.style.transform='translate(-50%,-50%) translateY('+mejor[1]+'px)'});
 const lista=[...lug.filter(l=>l.tipo==='capital'||donde.z&&l.tipo==='capitalrep').map(l=>[l,'lbl lbl-capital',16]),...mis.filter(()=>donde.z).map(m=>[m,'lbl lbl-mision',15]),...(donde.z&&!corto?lug.filter(l=>!l.tipo.startsWith('capital')).map(l=>[l,'lbl lbl-menor',14]):[])];
 const con=new Set(lista.map(q=>q[0]));for(const o of[...lug,...mis])if(!con.has(o)){o.mk.unbindTooltip();if(donde.z)o.mk.bindTooltip(crea('span',o.nombre),{direction:'top',offset:[0,-10],className:'lbl lbl-menor'})}
 document.body.classList.toggle('resumida',corto);
 for(const[o,clase,px]of lista){const p=P(o);if(p.x<-300||p.y<-100||p.x>tam.x+300||p.y>tam.y+100){o.mk.unbindTooltip();continue}
  regla.font='600 '+px+'px Georgia,serif';const w=regla.measureText(o.nombre).width+4,h=px+4,g=o.tipo?TIPOS[o.tipo][3]*k/2+3:o.principal?15:10,op=[['right',g,0,p.x+g,p.y-h/2],['left',-g,0,p.x-g-w,p.y-h/2],['bottom',0,g-2,p.x-w/2,p.y+g-2],['top',0,2-g,p.x-w/2,p.y-g+2-h]];
  let m=null;for(const q of op){const c=choca(en(q[3],q[4],w,h))+(q[3]<izq()||q[3]+w>tam.x?w*h:0);if(!m||c<m.c)m={c,q};if(!c)break}
  o.mk.unbindTooltip();if(m.c>w*h*.25&&clase==='lbl lbl-menor'){o.mk.bindTooltip(crea('span',o.nombre),{direction:'top',offset:[0,-10],className:clase});continue}
  cajas.push(en(m.q[3],m.q[4],w,h));o.mk.bindTooltip(crea('span',o.nombre),{permanent:true,direction:m.q[0],offset:[m.q[1],m.q[2]],className:clase})}}
// --- La Peregrina: de lejos, una flecha; de cerca, el barco ---
const LARGO=k=>Math.min(340,90*Math.sqrt(k/5)),deCerca=()=>Math.pow(2,map.getZoom())>=5,nivelB=(n=NAVE.nivel)=>BARCO_NIVELES[n],seVeBarco=()=>editando||NAVE.visible;
const imagenB=(n=NAVE.nivel)=>{while(n>0&&!BARCO_NIVELES[n].imagen)n--;return BARCO_NIVELES[n].imagen+'?v=1'};
const barcoMk=L.marker(ll(NAVE.x,NAVE.y),{icon:L.divIcon({className:'barco',html:'<div class="nave"><img alt="" draggable="false"></div><div class="flecha"><svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0-10L8 9 0 4.500-8 9z" fill="#ffd66b" stroke="#142029" stroke-width="2" stroke-linejoin="round" paint-order="stroke"/></svg></div><b>La Peregrina</b>',iconSize:[44,44]}),title:'La Peregrina',zIndexOffset:700,draggable:true}).bindPopup(()=>editando?formBarco():fichaBarco(),abre);
barcoMk.on('click',()=>{if(colocando)map.closePopup()}).on('dragend',()=>{const p=barcoMk.getLatLng(),dx=p.lng-NAVE.x,dy=-p.lat-NAVE.y;if(Math.hypot(dx,dy)>.05)NAVE.rumbo=(Math.round(Math.atan2(dx,-dy)*180/Math.PI)+360)%360;NAVE.x=red(p.lng);NAVE.y=red(-p.lat);cambio();rehacer()});
function pintarBarco(){pon(barcoMk,seVeBarco());if(!map.hasLayer(barcoMk))return;barcoMk.setLatLng(ll(NAVE.x,NAVE.y));barcoMk.dragging[editando&&!colocando?'enable':'disable']();
 const e=barcoMk.getElement(),i=e.querySelector('img'),l=Math.round(LARGO(Math.pow(2,map.getZoom()))),src=imagenB();if(i.getAttribute('src')!==src)i.src=src;
 e.classList.toggle('cerca',deCerca());e.classList.toggle('viva',NAVE.nivel>0);e.classList.toggle('oculta',!NAVE.visible);i.style.width=l+'px';
 e.querySelector('.nave').style.transform='rotate('+(NAVE.rumbo+90)+'deg)';e.querySelector('svg').style.transform='rotate('+NAVE.rumbo+'deg)';
 const a=NAVE.rumbo*Math.PI/180;e.querySelector('b').style.top=(22+(deCerca()?Math.abs(Math.cos(a))*l/2+Math.abs(Math.sin(a))*l*.08+4:15))+'px'}
map.on('zoomend',()=>pintarBarco());
const numeros=n=>[['Puntos de golpe',n.pg],['Umbral de daño',n.umbral],['Clase de armadura',n.ca]];
function datosB(){const d=crea('dl',undefined,'datos-barco');for(const[t,v]of numeros(nivelB())){const q=crea('div');q.append(crea('dt',t),crea('dd',v));d.append(q)}return d}
const tituloB=()=>'Nivel '+NAVE.nivel+' · '+nivelB().nombre;
function fichaBarco(){const d=crea('div',undefined,'pop');d.append(crea('h3','La Peregrina'),crea('p',tituloB()),boton('Ver el barco',()=>{map.closePopup();abrirBarco()}));if(!deCerca()){const b=boton('Acercarme',irBarco);b.style.marginLeft='8px';d.append(b)}return d}
function irBarco(){map.closePopup();if(movil())abrir(false);const z=zonaDe(NAVE),fin=()=>{const k=Math.min(map.getMaxZoom(),Math.max(map.getZoom(),Math.log2(12))),c=map.project(ll(NAVE.x,NAVE.y),k);map.setView(map.unproject(c.add([-izq()/2,0]),k),k,{animate:!quieto})};
 if(donde.z===z&&!donde.a)return fin();history.pushState(null,'',z?'#zona-'+z.id:'#mundo');viajar(z?{n:'zona',z}:{n:'mundo'},fin)}
// Qué cambia en un nivel respecto del anterior
function cambiosB(n){const a=BARCO_NIVELES[n-1],b=BARCO_NIVELES[n];if(!a)return[];const r=numeros(b).filter(([t,v],i)=>numeros(a)[i][1]!==v).map(([t,v])=>[t,v]);for(const[t,v]of Object.entries(b.sistemas))if(a.sistemas[t]!==v)r.push([t,v]);if(b.capa)r.push(['Mapa','Se abre la capa '+NOMBRE_CAPA[b.capa]]);return r}
function listaB(q){const u=crea('ul',undefined,'cambios-barco');for(const[t,v]of q){const l=crea('li');l.append(crea('b',t+': '),String(v));u.append(l)}return u}
function abrirBarco(){abierta=null;const f=$('#ficha'),n=nivelB(),i=crea('img'),g=crea('dl',undefined,'sistemas'),nuevos=new Set(cambiosB(NAVE.nivel).map(q=>q[0]));$('#cerrar span').textContent='Volver al mapa';i.src=imagenB();i.alt='La Peregrina vista desde arriba';i.className='foto-barco'+(NAVE.nivel?' viva':'');
 for(const[t,v]of Object.entries(n.sistemas)){const d=crea('div'),dt=crea('dt',t);if(nuevos.has(t))dt.append(crea('em','Nuevo'));d.append(dt,crea('dd',v));g.append(d)}
 const pr=crea('ol',undefined,'escala');BARCO_NIVELES.forEach((q,k)=>{const l=crea('li',undefined,k===NAVE.nivel?'es':k<NAVE.nivel?'ya':'');l.append(crea('b','Nivel '+k),crea('span',k<=NAVE.nivel||editando?q.nombre:'Por descubrir'));pr.append(l)});
 $('#contenido').replaceChildren(crea('h1','La Peregrina'),i,pr,crea('p',n.resumen,'resumen'),datosB(),crea('h2','Sistemas'),g);if(!f.open)f.showModal();f.scrollTop=0;$('#cerrar').focus()}
// Subir o bajar de nivel aplica solo lo que ese nivel trae: ficha, brillo de las venas y capas del mapa
function ponNivel(n){const a=NAVE.nivel;NAVE.nivel=n;BARCO_NIVELES.forEach((q,k)=>{if(q.capa&&(a>=k)!==(n>=k)){const i=CAPAS.indexOf(q.capa);if(n>=k&&i<0)CAPAS.push(q.capa);else if(n<k&&i>=0)CAPAS.splice(i,1)}});cambio();rehacer()}
function controlRumbo(id){const i=crea('input');i.type='range';i.min=0;i.max=359;i.value=NAVE.rumbo;i.oninput=()=>{NAVE.rumbo=+i.value;cambio('rumbo');pintarBarco()};return campo('Hacia dónde apunta la proa',i,id)}
function formBarco(){const d=crea('div',undefined,'pop');d.onkeydown=e=>e.stopPropagation();d.append(crea('h3','La Peregrina'),crea('p',tituloB()),controlRumbo('rumbo-ficha'),boton('Ver el barco',()=>{map.closePopup();abrirBarco()}));return d}
function panelBarco(){const s=$('#sec-barco');s.hidden=!seVeBarco()||editando;const dos=crea('div',undefined,'dos');dos.append(boton('Ir al barco',irBarco),boton('Ver ficha',abrirBarco));$('#resumen-barco').replaceChildren(crea('p',tituloB()),dos);
 if(!esDM)return;const g=$('#niveles-barco');g.replaceChildren(...BARCO_NIVELES.map((q,k)=>{const b=boton(k,()=>{if(k!==NAVE.nivel){ponNivel(k);$('#niveles-barco').children[k].focus()}});b.setAttribute('aria-pressed',k===NAVE.nivel);b.setAttribute('aria-label','Nivel '+k+', '+q.nombre);return b}));
 const v=NAVE.nivel,det=crea('div');det.append(crea('p',tituloB()));if(v)det.append(crea('p','Este nivel trajo:'),listaB(cambiosB(v)));if(BARCO_NIVELES[v+1]){const x=crea('details');x.append(crea('summary','Qué hará el nivel '+(v+1)),listaB(cambiosB(v+1)));det.append(x)}$('#detalle-barco').replaceChildren(det);
 const w=$('#ver-barco');w.setAttribute('aria-checked',NAVE.visible)}
// --- Regiones y misiones ---
const pts=ZONAS.map(()=>[]);for(const q of COSTAS){let X=0,Y=0;const p=[];for(let i=0;i<q.length;i+=2){X+=q[i];Y+=q[i+1];p.push(ll(q[i],q[i+1]))}
 const k=q.length/2,i=ZONAS.findIndex(z=>{const[a,b,c,d]=MARCOS[z.id];return X/k>=a&&X/k<=a+c&&Y/k>=b&&Y/k<=b+d});if(i>=0)pts[i].push(p)}
const marcasG=L.layerGroup().addTo(map);
function marcas(){marcasG.clearLayers();
 if(!donde.z&&!donde.a)ZONAS.forEach((z,i)=>{const ez=editando&&zonasOn,n=editando?0:abiertas(z).filter(m=>!hecha(m)&&ve(claseM(m))).length,fue=()=>{if(!colocando)ir('zona-'+z.id)},M=Math.max(56,z.w),N=Math.max(50,z.h);
  const t=L.polygon(pts[i],{className:'tierra',interactive:false,color:'#fff',weight:1.5,opacity:0,fillColor:'#fff',fillOpacity:0,fillRule:'evenodd'}).addTo(marcasG),luz=m=>m.on('mouseover',()=>t.setStyle({opacity:1,fillOpacity:.4})).on('mouseout',()=>t.setStyle({opacity:0,fillOpacity:0}));
  luz(L.rectangle(caja(cx(z)-M/2,cy(z)-N/2,M,N),{stroke:false,fillOpacity:0}).on('click',fue)).addTo(marcasG);
  // El nombre de la región; si tiene misiones pendientes lleva un rombo con el número en la esquina
  const fijo=z.nx!==undefined,rg=L.marker(fijo?ll(z.nx,z.ny):ll(cx(z),z.y+z.h-6),{icon:L.divIcon({className:'region',html:'<b></b>',iconSize:[0,0]}),draggable:ez,keyboard:false,zIndexOffset:ez?950:-500});rg.region=z.nombre;rg.fijo=fijo;rg.alerta=n;rg.addTo(marcasG);
  const e=rg.getElement().firstChild;e.textContent=z.nombre;if(n){const a=crea('em',undefined,'alerta');a.append(crea('span',n));a.title=n===1?'1 misión pendiente':n+' misiones pendientes';e.append(a)}
  if(ez){moverZona(rg,z);marco(z)}else luz(rg.on('click',fue))});
 if((donde.z||editando&&!zonasOn))for(const m of donde.z?abiertas(donde.z):MISIONES){if(!ve(claseM(m)))continue;
  const mk=m.mk=L.marker(ll(m.x,m.y),{icon:L.divIcon({className:'pin'+(m.principal?' pin-principal':'')+(hecha(m)?' hecha':'')+futuro(m),html:'<i>'+(m.principal?ESTRELLA:'')+'</i>',iconSize:[44,44]}),title:m.nombre+' ('+(m.principal?'principal':'secundaria')+')',draggable:editando,zIndexOffset:m.principal?850:800});
  if(editando)editable(mk,m,'mision');else mk.on('click',()=>{if(!colocando)ir('mision-'+m.id)});mk.addTo(marcasG)}
 if(!zonasOn||!editando)zonasAnomalia();verLugares();acomodar()}
// --- Mover zonas (solo en el editor, viendo el mundo) ---
const red=v=>+v.toFixed(2);
function moverZona(mk,z){mk.bindPopup(()=>fichaZona(z),abre).on('click',()=>{if(colocando)map.closePopup()})
 .on('dragend',()=>{let p=mk.getLatLng();if(mk.dy)p=map.containerPointToLatLng(map.latLngToContainerPoint(p).add([0,mk.dy]));z.nx=red(p.lng);z.ny=red(-p.lat);cambio();setTimeout(rehacer,0)})}
function marco(z){const q=L.rectangle(z.caja,{color:'#ffd66b',weight:1.5,dashArray:'5 5',fill:false,interactive:false}).addTo(marcasG);
 const asa=(t,x,y,d)=>L.marker(ll(x,y),{icon:L.divIcon({className:'asa',html:'<b>'+d+'</b>',iconSize:[30,30]}),draggable:true,zIndexOffset:1000,title:t+' '+z.nombre}).addTo(marcasG),fin=()=>{for(const k of['x','y','w','h'])z[k]=red(z[k]);encajar(z);MISIONES.forEach(ubicar);cambio();setTimeout(rehacer,0)};
 const a=asa('Mover la zona',z.x,z.y,'✥'),b=asa('Cambiar el tamaño de la zona',z.x+z.w,z.y+z.h,'⤡');
 a.on('drag',()=>{const p=a.getLatLng();z.x=p.lng;z.y=-p.lat;q.setBounds(caja(z.x,z.y,z.w,z.h));b.setLatLng(ll(z.x+z.w,z.y+z.h))}).on('dragend',fin);
 b.on('drag',()=>{const p=b.getLatLng();z.w=Math.max(16,p.lng-z.x);z.h=Math.max(16,-p.lat-z.y);q.setBounds(caja(z.x,z.y,z.w,z.h))}).on('dragend',fin)}
function fichaZona(z){const d=crea('div',undefined,'pop'),n=crea('input'),f=crea('div',undefined,'dos');d.onkeydown=e=>e.stopPropagation();n.value=z.nombre;n.maxLength=60;n.oninput=()=>{z.nombre=n.value.trim()||'Zona '+z.id;cambio('z'+z.id);nombresZonas()};
 f.append(boton('Entrar',()=>ir('zona-'+z.id)),boton('Restablecer',()=>{for(const k of['nx','ny'])delete z[k];[z.x,z.y,z.w,z.h]=MARCOS[z.id];encajar(z);MISIONES.forEach(ubicar);map.closePopup();cambio();rehacer()}));d.append(campo('Nombre de la zona',n,'ed-zona'),f);return d}
// --- Ficha de misión ---
const NIVEL=['Sin definir','Fácil','Media','Difícil','Mortal'];
function figura(src,t,n){const f=crea('figure');if(src){const a=crea('a'),i=crea('img');a.href=i.src=src;a.target='_blank';a.rel='noopener';a.title='Ver más grande';i.alt=t+' de '+n;i.loading='lazy';a.append(i);f.append(a)}else f.append(crea('div','Imagen pendiente','hueco'));f.append(crea('figcaption',t));return f}
function abrirFicha(m){abierta=m;map.closePopup();const f=$('#ficha'),c=$('#contenido'),n=+m.dificultad||0;$('#cerrar span').textContent='Volver a '+m.z.nombre;
 const dl=crea('dl'),d1=crea('div'),d2=crea('div'),dd=crea('dd'),pu=crea('span',undefined,'puntos');for(let i=1;i<=4;i++)pu.append(crea('i',undefined,i<=n?'si':''));pu.setAttribute('aria-hidden','true');dd.append(NIVEL[n],pu);
 d1.append(crea('dt','Dificultad'),dd);d2.append(crea('dt','Recompensa'),crea('dd',m.recompensa||'Sin definir'));dl.append(d1,d2);
 const g=crea('div',undefined,'imagenes');g.append(figura(m.arte,'Arte',m.nombre),figura(m.mapa,'Mapa',m.nombre));
 const b=boton('',()=>{mio.hechas=hecha(m)?mio.hechas.filter(i=>i!==m.id):[...mio.hechas,m.id];guardar();rotula();marcas();panel()}),rotula=()=>{b.textContent=hecha(m)?'Quitar de completadas':'Marcar como completada'};rotula();
 const cl=crea('p',undefined,'clase');cl.innerHTML=dibujo(claseM(m));cl.append(UNO[claseM(m)]);
 const faltan=m.principal?deSesion(m).filter(q=>!q.principal&&!hecha(q)).length:0,orden=crea('p',!m.principal?'Las secundarias se pueden hacer en cualquier orden.':faltan?'Se juega al final. Antes '+(faltan===1?'queda 1 misión secundaria':'quedan '+faltan+' misiones secundarias')+'.':'Se juega al final de la sesión.','orden');
 c.replaceChildren(cl,crea('h1',m.nombre),orden,dl,crea('p',m.nota||'Todavía no hay resumen para esta misión.','resumen'),g,b);if(!f.open)f.showModal();f.scrollTop=0;$('#cerrar').focus()}
function cerrarFicha(){abierta=null;const f=$('#ficha');if(f.open)f.close()}
const salir=()=>{const m=abierta;cerrarFicha();if(m)ir('zona-'+m.z.id)};
$('#cerrar').onclick=salir;$('#ficha').addEventListener('cancel',e=>{e.preventDefault();salir()});$('#ficha').onclick=e=>{if(e.target===$('#ficha'))salir()};
// --- Textos ---
function textos(){const z=donde.z,l=$('#lista');l.replaceChildren();$('#volver').hidden=!z&&!donde.a;const oz=donde.a&&ZONAS.find(q=>q.id===origen);$('#volver span').textContent=enRep?'Volver a '+z.nombre:oz?'Volver a '+oz.nombre:'Volver al mundo';let t,p;
 if(donde.a){t=donde.a.nombre;p=''}
 else if(!z){t='Elige una región';p=MISIONES.some(aLaVista)?'El rombo amarillo indica cuántas misiones hay.':'Toca una región para entrar.';l.append(...ZONAS.filter(z=>abiertas(z).length).map(z=>boton(z.nombre,()=>ir('zona-'+z.id))))}
 else{const q=abiertas(z);t=z.nombre;p=q.length?'Toca una misión para ver su ficha.':'No hay misiones disponibles aquí por ahora.';const rep=capaV===1?repDe(z):[];if(rep.length){if(!q.length)p='Toca una república para acercarte.';l.append(...rep.map(r=>{const b=boton(r.nombre,()=>acercar(r));if(r===enRep)b.className='actual';return b}))}if(z.lema)p=z.lema+'. '+p;l.append(...q.map(m=>{const b=boton('',()=>ir('mision-'+m.id));b.className='con-ico';b.innerHTML=dibujo(claseM(m));b.append(m.nombre);return b}))}
 $('#pie h1').textContent=t;$('#pie p').textContent=p;$('#pie').classList.toggle('con-ficha',!!donde.a);$('#texto-anom').replaceChildren(...(donde.a?[...fichaAnomalia(donde.a),...(capaV>donde.a.capas?[crea('p','En esta capa no se ve.')]:[])]:[]));$('#pie').scrollTop=0;$('#ses output').textContent='Sesión '+sesion;$('#menos').disabled=sesion<=1;$('#mas').disabled=sesion>=SESION_MAX}
const atras=()=>enRep?alejar():ir(donde.a&&origen?'zona-'+origen:'mundo');$('#volver').onclick=atras;
addEventListener('keydown',e=>{if(e.key!=='Escape'||e.target.matches('input,textarea,select')||$('#ficha').open)return;if(colocando)return colocar(false);if(donde.z||donde.a)atras()});
const cambiar=d=>{sesion=Math.min(SESION_MAX,Math.max(1,sesion+d));textos();montar();marcas();panel();hallar()};
$('#menos').onclick=()=>cambiar(-1);$('#mas').onclick=()=>cambiar(1);
// --- Panel lateral ---
function panel(){const v=MISIONES.filter(aLaVista),n={mision:v.filter(m=>!m.principal).length,principal:v.filter(m=>m.principal).length,ruta:RUTAS.filter(q=>!q.frontera&&aLaVista(q)).length,mio:mio.marcadores.length};
 for(const l of LUGARES)if(aLaVista(l))n[l.tipo]=(n[l.tipo]||0)+1;
 $('#cats').replaceChildren(...CATS().map(([c,t])=>{const b=crea('button',undefined,'cat'),i=crea('i',undefined,'ico');b.id='cat-'+c;i.innerHTML=dibujo(c);b.append(i,crea('span',t),crea('em',n[c]||0));b.setAttribute('aria-pressed',ve(c));
  b.onclick=()=>{filtrar(ve(c)?[...mio.ocultas,c]:mio.ocultas.filter(x=>x!==c));$('#cat-'+c).focus()};return b}));
 const h=v.filter(hecha).length,b=crea('div',undefined,'barra'),i=crea('i');i.style.width=(v.length?h/v.length*100:0)+'%';b.append(i);
 $('#avance').replaceChildren(crea('div',h+' de '+v.length+' disponibles'),b);
 $('#mios').replaceChildren(...(mio.marcadores.length?mio.marcadores.map(o=>fila(o,'mio')):[crea('p','Todavía no tienes ninguno.')]))}
function filtrar(o){mio.ocultas=o;guardar();marcas();panel()}
$('#todo').onclick=()=>filtrar([]);$('#nada').onclick=()=>filtrar(['mision','principal','ruta','mio',...Object.keys(TIPOS)]);
function fila(o,t){const b=crea('button'),i=crea('i',undefined,'ico');if(t!=='zona')i.innerHTML=dibujo(t);b.append(i,crea('span',o.nombre));if(t!=='mio')b.append(crea('small',UNO[t]));b.onclick=()=>visitar(o,t);return b}
function visitar(o,t){if(TIPOS[t])verCapa(o.capa||1);if(movil())abrir(false);if(t==='zona')return ir('zona-'+o.id);if(t==='mision'||t==='principal')return ir('mision-'+o.id);
 muestra(t);const z=zonaDe(o),mk=()=>t==='mio'?propios.get(o):o.mk,fin=()=>{const m=mk();if(m&&map.hasLayer(m))m.openPopup()};
 if(donde.z===z&&!donde.a)return fin();history.pushState(null,'',z?'#zona-'+z.id:'#mundo');viajar(z?{n:'zona',z}:{n:'mundo'},fin)}
const llano=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function hallar(){const q=llano($('#buscar').value.trim()),h=$('#hallados');if(!q)return h.replaceChildren();
 // Las misiones solo se encuentran estando dentro de su región, para no adelantar nada (el DM las encuentra siempre).
 const t=[...ZONAS.map(o=>[o,'zona']),...LUGARES.filter(l=>aLaVista(l)&&capasLibres().includes(l.capa||1)).map(o=>[o,o.tipo]),...(editando?MISIONES:donde.z?abiertas(donde.z):[]).map(o=>[o,claseM(o)]),...mio.marcadores.map(o=>[o,'mio'])].filter(([o])=>llano(o.nombre).includes(q));
 h.replaceChildren(...(t.length?t.slice(0,8).map(a=>fila(...a)):[crea('p','No hay lugares con ese nombre.')]));if(t.length>8)h.append(crea('p','Y '+(t.length-8)+' más. Escribe algo más preciso.'))}
$('#buscar').oninput=hallar;
function abrir(si){document.body.classList.toggle('abierto',si);$('#menu').setAttribute('aria-expanded',si)}
$('#menu').onclick=()=>{abrir(!document.body.classList.contains('abierto'));if(!movil())ajustar()};
map.on('click',e=>{if(!colocando){if(movil())abrir(false);return}const x=+e.latlng.lng.toFixed(2),y=+(-e.latlng.lat).toFixed(2),t=colocando;
 if(t==='ruta')return punto(x,y);colocar(false);
 if(t==='barco'){NAVE.x=x;NAVE.y=y;cambio();return rehacer()}
 if(t==='mio'){const o={nombre:'Mi marcador '+(mio.marcadores.length+1),x,y};mio.marcadores.push(o);guardar();const mk=pinMio(o);muestra('mio');panel();mk.addTo(map).openPopup();return}
 muestra(t);let o;if(t==='mision'||t==='principal'){o={id:Math.max(0,...MISIONES.map(m=>m.id))+1,nombre:t==='principal'?'Misión principal nueva':'Misión secundaria nueva',desde:inicial,x,y};if(t==='principal')o.principal=true;ubicar(o);MISIONES.push(o)}
 else{o={id:nuevoId(),tipo:t,nombre:UNO[t]+(['tienda','capital','capitalrep','republica','ciudad','fuerte'].includes(t)?' nueva':t==='ruinas'?' nuevas':' nuevo'),x,y};if(capaV>1)o.capa=capaV;LUGARES.push(o)}
 cambio();rehacer();if(!map.hasLayer(o.mk))o.mk.addTo(map);o.mk.openPopup()});
const nuevoId=()=>'n'+Date.now().toString(36);
function muestra(t){if(!ve(t))filtrar(mio.ocultas.filter(x=>x!==t))}
function colocar(t){colocando=t;document.body.classList.toggle('colocar',!!t);$('#aviso').hidden=!t;$('#terminar').hidden=t!=='ruta';
 $('#aviso span').textContent=t==='ruta'?'Toca el mapa punto por punto. Puedes tocar puertos.':'Toca el mapa para colocar: '+(t==='barco'?'La Peregrina':UNO[t]||'').replace(/^./,c=>t==='barco'?c:c.toLowerCase())+'.';
 if(!t){trazo=null;linea.setLatLngs([])}if(t){map.closePopup();if(movil())abrir(false)}montar()}
// --- Modo editor ---
let trazo=null,rehace=null,subiendo=false,previo=JSON.stringify(estado()),ultima=null;const historia=[],rehechas=[],apila=(l,v)=>{l.push(v);if(l.length>PASOS)l.shift()},linea=L.polyline([],{color:'#e3a82b',weight:3,interactive:false}).addTo(map);
function punto(x,y){(trazo??=[]).push([x,y]);linea.setLatLngs(trazo.map(p=>ll(...p)))}
function terminar(){if(!trazo||trazo.length<2)return colocar(false);let q=rehace;if(q)q.puntos=trazo;else RUTAS.push(q={id:nuevoId(),nombre:'Ruta nueva',puntos:trazo});rehace=null;muestra('ruta');cambio();colocar(false);rehacer()}
function cambio(clave){const a=JSON.stringify(estado());if(a===previo)return;if(!clave||clave!==ultima||!historia.length)apila(historia,previo);rehechas.length=0;ultima=clave||null;previo=a;
 try{localStorage.setItem(BORRADOR,JSON.stringify({base:publicado,datos:estado()}))}catch{}panel();textos();editor()}
function rehacer(){panelBarco();montar();marcas();panel();textos();editor();listaAnomalias();verCapa(capaV);trasAnomalias.pide?.()}
trasAnomalias.pide=()=>{if(donde.a&&!encendida(donde.a))ir('mundo');else if(hoja&&!turnoActivo)pintarAnomalias()};
function volver(json){map.closePopup();aplicar(JSON.parse(json));sesion=Math.max(1,inicial);previo=json;ultima=null;
 try{if(json===publicado)localStorage.removeItem(BORRADOR);else localStorage.setItem(BORRADOR,JSON.stringify({base:publicado,datos:estado()}))}catch{}
 cerrarFicha();nombresZonas();rehacer()}
function editable(mk,o,t){mk.bindPopup(()=>formulario(o,t),abre).on('click',()=>{if(colocando==='ruta'){map.closePopup();punto(o.x,o.y)}else if(colocando)map.closePopup()})
 .on('dragend',()=>{const p=mk.getLatLng();o.x=+p.lng.toFixed(2);o.y=+(-p.lat).toFixed(2);if(t==='mision')ubicar(o);cambio();setTimeout(rehacer,0)})}
function campo(t,e,id){const d=crea('div',undefined,'campo'),l=crea('label',t);e.id=id;l.htmlFor=id;d.append(l,e);return d}
function formulario(o,t){const d=crea('div',undefined,'pop');d.onkeydown=e=>e.stopPropagation();
 const n=crea('input');n.value=o.nombre;n.maxLength=80;n.oninput=()=>{o.nombre=n.value.trim()||'Sin nombre';cambio('n'+t+o.id)};d.append(campo('Nombre',n,'ed-nombre'));
 if(!['mision','ruta'].includes(t)){const q=crea('select');for(const c of Object.keys(TIPOS)){const p=crea('option',UNO[c]);p.value=c;q.append(p)}q.value=o.tipo;q.onchange=()=>{o.tipo=q.value;muestra(o.tipo);cambio();rehacer();o.mk.addTo(map).openPopup()};d.append(campo('Tipo',q,'ed-tipo'));const k=crea('select');for(const c of[1,2,3]){const p=crea('option',NOMBRE_CAPA[c]);p.value=c;k.append(p)}k.value=o.capa||1;k.onchange=()=>{const c=+k.value;if(c>1)o.capa=c;else delete o.capa;cambio();verCapa(c);rehacer();o.mk.addTo(map).openPopup()};d.append(campo('Capa',k,'ed-capa'))}
 const cuenta=crea('p',undefined,'cuenta'),cuentaM=()=>{const q=deSesion(o),p=q.filter(m=>m.principal).length,c=q.length-p;cuenta.textContent='Sesión '+(o.desde||1)+': '+c+(c===1?' secundaria y ':' secundarias y ')+p+(p===1?' principal.':' principales.')};
 if(t==='mision'){const q=crea('select');for(const[v,x]of[['','Secundaria'],['1','Principal (va al final)']]){const p=crea('option',x);p.value=v;q.append(p)}q.value=o.principal?'1':'';q.onchange=()=>{if(q.value)o.principal=true;else delete o.principal;muestra(claseM(o));cambio();rehacer();o.mk.openPopup()};d.append(campo('Clase de misión',q,'ed-clase'))}
 const s=crea('input');s.type='number';s.min=1;s.max=SESION_MAX;s.value=o.desde||1;s.oninput=()=>{const v=Math.min(SESION_MAX,Math.max(1,parseInt(s.value)||1));if(v>1||t==='mision')o.desde=v;else delete o.desde;cambio('s'+t+o.id);if(t==='mision')cuentaM()};d.append(campo('Aparece desde la sesión',s,'ed-sesion'));if(t==='mision'){cuentaM();d.append(cuenta)}
 const a=crea('textarea');a.rows=2;a.maxLength=1500;a.value=o.nota||'';a.oninput=()=>{o.nota=a.value.trim()||undefined;cambio('a'+t+o.id)};d.append(campo(t==='mision'?'Resumen':'Descripción',a,'ed-nota'));
 if(t==='mision'){const k=crea('select');NIVEL.forEach((q,i)=>{const p=crea('option',q);p.value=i;k.append(p)});k.value=o.dificultad||0;k.onchange=()=>{o.dificultad=+k.value||undefined;cambio()};d.append(campo('Dificultad',k,'ed-dificultad'));
  for(const[c,q,h]of[['recompensa','Recompensa',''],['arte','Imagen de arte','imagenes/arte-1.jpg'],['mapa','Imagen del mapa','imagenes/mapa-1.jpg']]){const i=crea('input');i.value=o[c]||'';i.placeholder=h;i.maxLength=200;i.oninput=()=>{o[c]=i.value.trim()||undefined;cambio(c+o.id)};d.append(campo(q,i,'ed-'+c))}}
 if(DESDE_FUERA.includes(t)){const q=crea('select');for(const[v,x]of[['','Sí'],['1','No, solo dentro de la región']]){const p=crea('option',x);p.value=v;q.append(p)}q.value=o.local?'1':'';q.onchange=()=>{if(q.value)o.local=true;else delete o.local;cambio()};d.append(campo('Se ve desde el mundo',q,'ed-local'))}
 const f=crea('div',undefined,'dos'),b=boton('Borrar',()=>{const g=t==='mision'?MISIONES:t==='ruta'?RUTAS:LUGARES;g.splice(g.indexOf(o),1);map.closePopup();cambio();rehacer()});
 if(t==='mision')f.append(boton('Ver ficha',()=>{map.closePopup();ir('mision-'+o.id)}));if(t==='ruta')f.append(boton('Redibujar',()=>{rehace=o;colocar('ruta')}));f.append(b);d.append(f);return d}
function archivo(){const e=estado(),j=a=>'[\n '+a.map(o=>JSON.stringify(o)).join(',\n ')+'\n]';
 return'// Datos del mapa de Nostos. Este archivo lo genera el modo editor (dirección de la página + ?dm).\n// Posiciones en un lienzo de 1000 x 1000. "desde" = sesión a partir de la que aparece.\nconst FOTO_MUNDO='+JSON.stringify(FOTO_MUNDO)+';\nconst SESION_INICIAL='+inicial+';\nconst ZONAS='+j(e.zonas)+';\nconst MISIONES='+j(e.misiones)+';\nconst LUGARES='+j(e.lugares)+';\nconst RUTAS='+j(e.rutas)+';\n// Capas que ven los jugadores y anomalías ya descubiertas.\nconst CAPAS='+JSON.stringify(e.capas)+';\nconst ANOMALIAS='+JSON.stringify(e.anomalias)+';\n// La Peregrina: posición, rumbo en grados (0 = norte), nivel (0 a 3) y si la ven los jugadores.\nconst BARCO='+JSON.stringify(e.barco)+';\n'}
function editor(){const hay=previo!==publicado;$('#dm').hidden=!esDM;$('#editar').textContent=editando?'Ver como jugador':'Editar el mapa';$('#editar').setAttribute('aria-pressed',editando);$('#herramientas').hidden=!editando;$('#ses').hidden=editando;
 for(const[q,l]of[['deshacer',historia],['rehacer',rehechas]])for(const b of document.querySelectorAll('.'+q)){b.disabled=!l.length;b.title=(q==='deshacer'?'Deshacer (Ctrl+Z)':'Rehacer (Ctrl+Y)')+': '+l.length+' de '+PASOS}
 $('#pasos').hidden=!editando;$('#publicar').disabled=subiendo||!hay;$('#descartar').disabled=$('#copiar').disabled=$('#bajar').disabled=!hay;$('#estado').textContent=aviso||(hay?'Tienes cambios sin publicar, guardados en este navegador.':'No hay cambios pendientes.');$('#sesion-jugadores').value=inicial;document.body.classList.toggle('editando',editando);document.body.classList.toggle('con-zonas',editando&&zonasOn);const sw=$('#mover-zonas');sw.setAttribute('aria-checked',zonasOn);$('#ayuda-zonas').hidden=!zonasOn}
function nombresZonas(){$('#regiones').replaceChildren(...ZONAS.map(z=>{const i=crea('input');i.value=z.nombre;i.maxLength=60;i.oninput=()=>{z.nombre=i.value.trim()||'Zona '+z.id;cambio('z'+z.id)};return campo('Región '+z.id,i,'region-'+z.id)}))}
$('#editar').onclick=()=>{editando=!editando;if(colocando)colocar(false);map.closePopup();if(!editando)sesion=inicial;rehacer();hallar()};
$('#anadir').append(...['mision','principal',...Object.keys(TIPOS),'ruta'].map(t=>{const b=crea('button');b.dataset.pon=t;b.innerHTML='<i class="ico">'+dibujo(t)+'</i>';b.append({ruta:'Ruta',mision:'Secundaria',principal:'Principal'}[t]||UNO[t]);return b}));
for(const b of document.querySelectorAll('[data-pon]'))b.onclick=()=>{rehace=null;colocar(b.dataset.pon)};
$('#mover-zonas').onclick=()=>{zonasOn=!zonasOn;map.closePopup();if(zonasOn&&donde.z)ir('mundo');rehacer()};
$('#zonas-reset').onclick=()=>{for(const z of ZONAS){for(const k of['nx','ny'])delete z[k];[z.x,z.y,z.w,z.h]=MARCOS[z.id];encajar(z)}MISIONES.forEach(ubicar);map.closePopup();cambio();rehacer()};
$('#terminar').onclick=terminar;
const deshacer=()=>{if(!historia.length)return;const q=historia.pop();apila(rehechas,previo);volver(q)},rehaz=()=>{if(!rehechas.length)return;const q=rehechas.pop();apila(historia,previo);volver(q)};
for(const b of document.querySelectorAll('.deshacer'))b.onclick=deshacer;for(const b of document.querySelectorAll('.rehacer'))b.onclick=rehaz;
addEventListener('keydown',e=>{if(!editando||colocando||!(e.ctrlKey||e.metaKey)||e.altKey||$('#ficha').open||e.target.matches('input:not([type=range]),textarea,select'))return;const k=e.key.toLowerCase();if(k==='z'&&!e.shiftKey){e.preventDefault();deshacer()}else if(k==='y'||k==='z'){e.preventDefault();rehaz()}});
$('#ver-barco').onclick=()=>{NAVE.visible=!NAVE.visible;cambio();rehacer();$('#ver-barco').focus()};$('#ir-barco').onclick=irBarco;$('#traer-barco').onclick=()=>colocar('barco');
$('#descartar').onclick=()=>{apila(historia,previo);rehechas.length=0;aviso='';volver(publicado)};
$('#vaciar').onclick=()=>{map.closePopup();MISIONES.length=LUGARES.length=RUTAS.length=0;cambio();rehacer()};
$('#sesion-jugadores').oninput=e=>{inicial=Math.min(SESION_MAX,Math.max(1,parseInt(e.target.value)||1));sesion=inicial;const v=e.target.value;cambio('ses');montar();marcas();e.target.value=v};
$('#copiar').onclick=async()=>{const t=archivo(),a=$('#texto');a.value=t;try{await navigator.clipboard.writeText(t);$('#estado').textContent='Copiado. Sirve de respaldo, o para pegárselo a Claude.'}catch{a.hidden=false;a.focus();a.select();$('#estado').textContent='Copia el texto del recuadro.'}};
$('#bajar').onclick=()=>{const u=URL.createObjectURL(new Blob([archivo()],{type:'text/javascript'})),a=crea('a');a.href=u;a.download='datos.js';a.click();setTimeout(()=>URL.revokeObjectURL(u),5000)};
// --- Publicar en GitHub desde el editor. La clave la crea el DM, vale solo para este proyecto y no sale de su navegador ---
const API='https://api.github.com/repos/bituc2006-web/Nostos/contents/datos.js',CLAVE_GH='nostos-clave-github';let forzar=false;
const claveGH=()=>{try{return localStorage.getItem(CLAVE_GH)||''}catch{return''}},di=t=>{$('#estado').textContent=t},b64=t=>{let s='';for(const c of new TextEncoder().encode(t))s+=String.fromCharCode(c);return btoa(s)},deB64=t=>new TextDecoder().decode(Uint8Array.from(atob(t.replace(/\s/g,'')),c=>c.charCodeAt(0)));
const leerDatos=t=>JSON.stringify(estadoDe(...new Function(t+"\nreturn[SESION_INICIAL,ZONAS,MISIONES,LUGARES,RUTAS,typeof CAPAS==='undefined'?[1]:CAPAS,typeof ANOMALIAS==='undefined'?[]:ANOMALIAS,typeof BARCO==='undefined'?{}:BARCO]")()));
function verClave(){const si=!!claveGH();$('#con-clave').hidden=!si;$('#sin-clave').hidden=si}
async function gh(metodo,cuerpo){const r=await fetch(API+(cuerpo?'':'?ref=main'),{method:metodo,cache:'no-store',headers:{Authorization:'Bearer '+claveGH(),Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'},body:cuerpo&&JSON.stringify(cuerpo)});
 if(!r.ok)throw Object.assign(new Error(r.status),{estado:r.status});return r.json()}
async function publicar(){if(subiendo||previo===publicado)return;if(!claveGH()){$('#clave-gh').open=true;$('#clave').focus();return di('Falta conectar con GitHub. Es una sola vez: sigue los pasos de abajo.')}
 subiendo=true;editor();di('Publicando…');const json=previo,texto=archivo();let msg;
 try{const a=await gh('GET'),remoto=leerDatos(deB64(a.content));
  if(remoto!==publicado&&remoto!==json&&!forzar){forzar=true;$('#publicar').textContent='Publicar de todas formas';msg='El mapa publicado cambió desde que abriste esta página, así que no publiqué nada. Recarga para verlo, o pulsa otra vez para reemplazarlo con lo tuyo.'}
  else{if(remoto!==json)await gh('PUT',{message:'Mapa actualizado desde el editor',content:b64(texto),sha:a.sha,branch:'main'});
   publicado=json;aviso='';forzar=false;$('#publicar').textContent='Publicar';try{if(previo===publicado)localStorage.removeItem(BORRADOR);else localStorage.setItem(BORRADOR,JSON.stringify({base:publicado,datos:estado()}))}catch{}
   msg='Publicado. Los jugadores lo verán en uno o dos minutos, al recargar.';esperar(json)}}
 catch(e){msg={401:'GitHub no aceptó la clave. Puede haber vencido: crea otra y guárdala de nuevo.',403:'La clave no tiene permiso para escribir en Nostos. Revisa que Contents esté en Read and write.',404:'La clave no llega al proyecto Nostos. Revisa que lo hayas elegido al crearla.',409:'Alguien publicó justo ahora. Vuelve a intentarlo.'}[e.estado]||'No se pudo publicar'+(e.estado?' (error '+e.estado+')':': revisa tu conexión')+'. Tus cambios siguen guardados aquí.';if([401,403,404].includes(e.estado))$('#clave-gh').open=true}
 subiendo=false;editor();di(msg)}
// Avisa cuando la página pública ya entrega lo nuevo
async function esperar(json){for(let i=0;i<30;i++){await new Promise(f=>setTimeout(f,10000));if(publicado!==json)return;try{if(leerDatos(await(await fetch('datos.js?t='+Date.now(),{cache:'no-store'})).text())===json){if(previo===publicado)di('Listo: los jugadores ya ven los cambios al recargar.');return}}catch{}}}
$('#publicar').onclick=publicar;$('#guardar-clave').onclick=()=>{const v=$('#clave').value.trim();if(!v)return $('#clave').focus();try{localStorage.setItem(CLAVE_GH,v)}catch{return di('Este navegador no deja guardar la clave.')}$('#clave').value='';$('#clave-gh').open=false;verClave();di('Clave guardada en este navegador. Ya puedes publicar.')};
$('#olvidar-clave').onclick=()=>{try{localStorage.removeItem(CLAVE_GH)}catch{}verClave();di('Clave borrada de este navegador.')};if(esDM)verClave();
$('#nuevo').onclick=()=>colocar('mio');$('#cancelar').onclick=()=>{rehace=null;colocar(false)};
nombresZonas();editor();listaAnomalias();panelBarco();botonesCapa();abrir(!movil());panel();textos();map.setView(ll(500,500),-1,{animate:false});montar();
{const d=leer();viajar(d,()=>{if(d.m)abrirFicha(d.m)})}
let tam=innerWidth+'x'+innerHeight;addEventListener('resize',()=>{const t=innerWidth+'x'+innerHeight;if(t!==tam){tam=t;ajustar()}});
}
