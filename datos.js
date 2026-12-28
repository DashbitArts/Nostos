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
// LUGARES de relleno: posición (x,y) en el lienzo de 1000 x 1000. Con "desde", aparece a partir de esa sesión.
const LUGARES=[
 {id:"capital-1",tipo:"capital",nombre:"Capital de prueba 1",x:265.5,y:295.25},
 {id:"capital-2",tipo:"capital",nombre:"Capital de prueba 2",x:639.75,y:315.0},
 {id:"capital-3",tipo:"capital",nombre:"Capital de prueba 3",x:701.5,y:446.5},
 {id:"capital-4",tipo:"capital",nombre:"Capital de prueba 4",x:260.0,y:586.0},
 {id:"capital-5",tipo:"capital",nombre:"Capital de prueba 5",x:496.0,y:755.25},
 {id:"pueblo-1",tipo:"pueblo",nombre:"Pueblo de prueba 1",x:390.75,y:251.25},
 {id:"pueblo-2",tipo:"pueblo",nombre:"Pueblo de prueba 2",x:280.5,y:345.75},
 {id:"pueblo-3",tipo:"pueblo",nombre:"Pueblo de prueba 3",x:318.25,y:250.0},
 {id:"pueblo-4",tipo:"pueblo",nombre:"Pueblo de prueba 4",x:649.5,y:234.0},
 {id:"pueblo-5",tipo:"pueblo",nombre:"Pueblo de prueba 5",x:589.25,y:301.25},
 {id:"pueblo-6",tipo:"pueblo",nombre:"Pueblo de prueba 6",x:380.25,y:422.75},
 {id:"pueblo-7",tipo:"pueblo",nombre:"Pueblo de prueba 7",x:747.5,y:463.0},
 {id:"pueblo-8",tipo:"pueblo",nombre:"Pueblo de prueba 8",x:780.5,y:550.25},
 {id:"pueblo-9",tipo:"pueblo",nombre:"Pueblo de prueba 9",x:816.75,y:487.75},
 {id:"pueblo-10",tipo:"pueblo",nombre:"Pueblo de prueba 10",x:215.0,y:578.5},
 {id:"pueblo-11",tipo:"pueblo",nombre:"Pueblo de prueba 11",x:450.25,y:741.75},
 {id:"pueblo-12",tipo:"pueblo",nombre:"Pueblo de prueba 12",x:366.75,y:749.25},
 {id:"puerto-1",tipo:"puerto",nombre:"Puerto de prueba 1",x:446.75,y:310.75},
 {id:"puerto-2",tipo:"puerto",nombre:"Puerto de prueba 2",x:242.25,y:218.25},
 {id:"puerto-3",tipo:"puerto",nombre:"Puerto de prueba 3",x:686.25,y:282.75},
 {id:"puerto-4",tipo:"puerto",nombre:"Puerto de prueba 4",x:326.0,y:462.5},
 {id:"puerto-5",tipo:"puerto",nombre:"Puerto de prueba 5",x:533.5,y:401.25},
 {id:"puerto-6",tipo:"puerto",nombre:"Puerto de prueba 6",x:673.75,y:587.0},
 {id:"puerto-7",tipo:"puerto",nombre:"Puerto de prueba 7",x:757.25,y:397.75},
 {id:"puerto-8",tipo:"puerto",nombre:"Puerto de prueba 8",x:227.5,y:637.5},
 {id:"puerto-9",tipo:"puerto",nombre:"Puerto de prueba 9",x:591.25,y:667.75},
 {id:"puerto-10",tipo:"puerto",nombre:"Puerto de prueba 10",x:423.0,y:795.75},
 {id:"puerto-11",tipo:"puerto",nombre:"Puerto de prueba 11",x:665.5,y:830.0},
 {id:"tienda-1",tipo:"tienda",nombre:"Tienda de prueba 1",x:544.75,y:400.5,desde:4}];
// RUTAS marítimas de relleno: lista de puntos (x,y).
const RUTAS=[
 {id:"ruta-1",nombre:"Ruta de prueba 1",puntos:[[446.75,310.75],[446.0,314.0],[458.0,324.0],[470.0,332.7],[478.0,337.3],[490.0,342.1],[502.0,344.7],[526.0,348.1],[538.0,350.9],[550.0,354.9],[578.0,366.3],[594.0,370.9],[606.0,372.8],[618.0,373.6],[634.0,373.5],[646.0,372.5],[653.9,371.0],[661.7,368.7],[673.0,363.1],[679.9,358.0],[686.0,351.9],[693.2,341.3],[697.6,329.8],[698.9,321.9],[699.0,314.0],[698.0,306.0],[696.0,298.0],[690.0,282.0],[686.25,282.75]]},
 {id:"ruta-2",nombre:"Ruta de prueba 2",puntos:[[242.25,218.25],[242.0,214.0],[247.8,202.1],[252.4,194.3],[260.9,183.0],[267.5,176.0],[274.7,169.6],[282.3,164.1],[290.1,159.6],[302.0,154.7],[314.0,152.0],[330.0,150.5],[358.0,150.1],[378.0,150.7],[390.0,152.1],[398.0,154.0],[410.0,158.7],[418.0,163.3],[430.0,172.1],[442.0,182.7],[481.7,222.0],[493.0,234.0],[503.0,246.0],[508.7,254.0],[513.3,262.0],[518.0,274.0],[520.5,286.0],[521.7,302.0],[522.2,346.0],[522.9,362.0],[525.0,378.0],[530.0,398.0],[533.5,401.25]]},
 {id:"ruta-3",nombre:"Ruta de prueba 3",puntos:[[686.25,282.75],[690.0,282.0],[697.9,298.0],[700.9,306.0],[702.9,314.0],[703.8,322.0],[703.8,330.0],[701.8,342.0],[697.2,354.0],[690.0,366.0],[680.7,378.0],[660.0,402.0],[654.0,410.0],[648.9,418.0],[644.9,426.0],[641.0,438.0],[639.5,446.0],[638.5,458.0],[638.0,482.0],[638.5,510.0],[639.5,522.0],[642.0,534.0],[646.7,546.0],[651.3,554.0],[660.1,566.0],[674.0,582.0],[673.75,587.0]]},
 {id:"ruta-4",nombre:"Ruta de prueba 4",puntos:[[326.0,462.5],[326.0,458.0],[319.8,468.3],[316.4,475.5],[313.8,482.8],[312.1,490.4],[310.3,510.0],[309.9,566.0],[309.0,586.0],[307.9,594.0],[306.0,602.0],[301.3,613.9],[294.0,625.5],[284.5,636.4],[273.6,645.6],[266.0,650.1],[262.2,651.8],[254.5,653.9],[250.8,654.2],[243.4,653.5],[236.3,651.2],[226.0,646.0],[227.5,637.5]]},
 {id:"ruta-5",nombre:"Ruta de prueba 5",puntos:[[533.5,401.25],[530.0,398.0],[528.6,414.0],[529.5,422.0],[531.9,430.0],[535.9,438.0],[544.3,450.0],[554.7,462.0],[570.1,478.0],[674.0,582.0],[673.75,587.0]]},
 {id:"ruta-6",nombre:"Ruta de prueba 6",puntos:[[757.25,397.75],[758.0,402.0],[726.0,394.5],[710.0,392.6],[702.0,393.0],[694.0,394.4],[682.0,398.8],[674.0,403.3],[666.0,409.0],[646.0,426.5],[619.0,454.0],[609.0,466.0],[603.3,474.0],[598.7,482.0],[594.0,494.0],[592.1,502.0],[590.7,514.0],[590.0,538.0],[590.0,662.0],[591.25,667.75]]},
 {id:"ruta-7",nombre:"Ruta de prueba 7",puntos:[[591.25,667.75],[590.0,662.0],[580.7,672.3],[575.2,679.5],[570.7,686.8],[567.3,694.4],[564.0,706.1],[559.1,738.0],[555.1,750.0],[551.1,758.0],[543.0,769.9],[533.0,781.7],[521.7,793.0],[509.9,803.0],[498.0,811.1],[486.0,816.6],[474.0,819.4],[462.1,819.8],[450.4,817.8],[439.1,813.3],[428.3,806.4],[418.0,798.0],[423.0,795.75]]},
 {id:"ruta-8",nombre:"Ruta de prueba 8",puntos:[[227.5,637.5],[226.0,646.0],[230.6,658.0],[236.7,670.0],[241.9,678.0],[251.5,690.0],[270.2,710.0],[310.0,749.9],[330.0,769.0],[342.0,779.0],[350.0,784.7],[358.0,789.3],[366.0,792.7],[374.0,795.0],[390.0,797.3],[418.0,798.0],[423.0,795.75]]},
 {id:"ruta-9",nombre:"Ruta de prueba 9",puntos:[[423.0,795.75],[418.0,798.0],[431.9,811.9],[439.1,818.0],[446.6,823.1],[454.3,827.1],[462.1,830.0],[470.0,831.9],[478.0,833.0],[506.0,834.0],[622.0,833.6],[642.0,831.7],[654.0,829.3],[666.0,826.0],[665.5,830.0]]}];
// Sesión que ven los jugadores al abrir la página.
const SESION_INICIAL=1, SESION_MAX=10;
