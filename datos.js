// ZONAS sacadas del mapa del DM (nombres pendientes). MISIONES de relleno.
// Para usar una imagen dibujada: FOTO_MUNDO="mundo.webp", o foto:"zona1.webp" dentro de una zona o misión.
const FOTO_MUNDO="";
// Zona: esquina superior izquierda (x,y), ancho y alto, en el lienzo de 1000 x 1000.
const ZONAS=[
 {id:1,nombre:"Zona 1",x:226,y:166,w:254,h:218},
 {id:2,nombre:"Zona 2",x:573,y:207,w:125,h:154},
 {id:3,nombre:"Zona 3",x:284,y:382,w:147,h:101},
 {id:4,nombre:"Zona 4",x:520,y:383,w:38,h:34},
 {id:5,nombre:"Zona 5",x:660,y:382,w:169,h:232},
 {id:6,nombre:"Zona 6",x:178,y:545,w:98,h:115},
 {id:7,nombre:"Zona 7",x:575.5,y:637.5,w:48,h:44},
 {id:8,nombre:"Zona 8",x:346,y:684,w:170,h:128},
 {id:9,nombre:"Zona 9",x:657,y:820,w:17,h:18}];
// Misión: id, zona, sesión desde la que aparece, posición dentro de la zona (0 a 1).
const MISIONES=[
 {id:1,zona:5,desde:1,x:.34,y:.42},{id:2,zona:5,desde:1,x:.64,y:.58},{id:3,zona:6,desde:1,x:.5,y:.44},
 {id:4,zona:2,desde:2,x:.42,y:.55},{id:5,zona:6,desde:2,x:.32,y:.62},{id:6,zona:8,desde:3,x:.55,y:.45},
 {id:7,zona:3,desde:4,x:.4,y:.4},{id:8,zona:3,desde:4,x:.62,y:.6},{id:9,zona:5,desde:5,x:.5,y:.3},
 {id:10,zona:1,desde:6,x:.5,y:.5},{id:11,zona:7,desde:7,x:.36,y:.52},{id:12,zona:7,desde:8,x:.66,y:.42},
 {id:13,zona:4,desde:9,x:.48,y:.56},{id:14,zona:9,desde:10,x:.55,y:.5}]
 .map(m=>({...m,nombre:"Misión de prueba "+m.id}));
const SESION_INICIAL=1, SESION_MAX=10;
