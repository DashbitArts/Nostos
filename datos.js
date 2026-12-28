// Datos del mapa de Nostos. Este archivo lo genera el modo editor (dirección de la página + ?dm).
// Posiciones en un lienzo de 1000 x 1000. "desde" = sesión a partir de la que aparece.
const FOTO_MUNDO="";
const SESION_INICIAL=1;
const ZONAS=[
 {"id":1,"nombre":"Zona 1","x":226,"y":166,"w":254,"h":218},
 {"id":2,"nombre":"Zona 2","x":573,"y":207,"w":125,"h":154},
 {"id":3,"nombre":"Zona 3","x":284,"y":382,"w":147,"h":101},
 {"id":4,"nombre":"Zona 4","x":520,"y":383,"w":38,"h":34},
 {"id":5,"nombre":"Zona 5","x":660,"y":382,"w":169,"h":232},
 {"id":6,"nombre":"Zona 6","x":178,"y":545,"w":98,"h":115},
 {"id":7,"nombre":"Zona 7","x":575.5,"y":637.5,"w":48,"h":44},
 {"id":8,"nombre":"Zona 8","x":346,"y":684,"w":170,"h":128},
 {"id":9,"nombre":"Zona 9","x":657,"y":820,"w":17,"h":18}
];
const MISIONES=[
 {"id":1,"nombre":"Misión de prueba 1","desde":1,"x":712.08,"y":472.99,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":1,"recompensa":"50 monedas de oro (de prueba)"},
 {"id":2,"nombre":"Misión de prueba 2","desde":1,"x":782.74,"y":531.78,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":2,"recompensa":"100 monedas de oro (de prueba)"},
 {"id":3,"nombre":"Misión de prueba 3","desde":1,"x":227.13,"y":594.07,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":3,"recompensa":"150 monedas de oro (de prueba)"},
 {"id":4,"nombre":"Misión de prueba 4","desde":2,"x":625.5,"y":291.7,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":4,"recompensa":"200 monedas de oro (de prueba)"},
 {"id":5,"nombre":"Misión de prueba 5","desde":2,"x":209.36,"y":616.3,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":1,"recompensa":"250 monedas de oro (de prueba)"},
 {"id":6,"nombre":"Misión de prueba 6","desde":3,"x":439.5,"y":741.6,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":2,"recompensa":"300 monedas de oro (de prueba)"},
 {"id":7,"nombre":"Misión de prueba 7","desde":4,"x":339.28,"y":427.4,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":3,"recompensa":"350 monedas de oro (de prueba)"},
 {"id":8,"nombre":"Misión de prueba 8","desde":4,"x":379.11,"y":449.55,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":4,"recompensa":"400 monedas de oro (de prueba)"},
 {"id":9,"nombre":"Misión de prueba 9","desde":5,"x":749.07,"y":459.59,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":1,"recompensa":"450 monedas de oro (de prueba)"},
 {"id":10,"nombre":"Misión de prueba 10","desde":6,"x":353,"y":275,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":2,"recompensa":"500 monedas de oro (de prueba)"},
 {"id":11,"nombre":"Misión de prueba 11","desde":7,"x":594.12,"y":663.7,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":3,"recompensa":"550 monedas de oro (de prueba)"},
 {"id":12,"nombre":"Misión de prueba 12","desde":8,"x":606.53,"y":654.73,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":4,"recompensa":"600 monedas de oro (de prueba)"},
 {"id":13,"nombre":"Misión de prueba 13","desde":9,"x":538.29,"y":401.45,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":1,"recompensa":"650 monedas de oro (de prueba)"},
 {"id":14,"nombre":"Misión de prueba 14","desde":10,"x":665.62,"y":829.51,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":2,"recompensa":"700 monedas de oro (de prueba)"}
];
const LUGARES=[
 {"id":"capital-1","tipo":"capital","nombre":"Capital de prueba 1","x":265.5,"y":295.25,"desde":null},
 {"id":"capital-2","tipo":"capital","nombre":"Capital de prueba 2","x":639.75,"y":315,"desde":null},
 {"id":"capital-3","tipo":"capital","nombre":"Capital de prueba 3","x":701.5,"y":446.5,"desde":null},
 {"id":"capital-4","tipo":"capital","nombre":"Capital de prueba 4","x":260,"y":586,"desde":null},
 {"id":"capital-5","tipo":"capital","nombre":"Capital de prueba 5","x":496,"y":755.25,"desde":null},
 {"id":"pueblo-1","tipo":"pueblo","nombre":"Pueblo de prueba 1","x":390.75,"y":251.25,"desde":null},
 {"id":"pueblo-2","tipo":"pueblo","nombre":"Pueblo de prueba 2","x":280.5,"y":345.75,"desde":null},
 {"id":"pueblo-3","tipo":"pueblo","nombre":"Pueblo de prueba 3","x":318.25,"y":250,"desde":null},
 {"id":"pueblo-4","tipo":"pueblo","nombre":"Pueblo de prueba 4","x":649.5,"y":234,"desde":null},
 {"id":"pueblo-5","tipo":"pueblo","nombre":"Pueblo de prueba 5","x":589.25,"y":301.25,"desde":null},
 {"id":"pueblo-6","tipo":"pueblo","nombre":"Pueblo de prueba 6","x":380.25,"y":422.75,"desde":null},
 {"id":"pueblo-7","tipo":"pueblo","nombre":"Pueblo de prueba 7","x":747.5,"y":463,"desde":null},
 {"id":"pueblo-8","tipo":"pueblo","nombre":"Pueblo de prueba 8","x":780.5,"y":550.25,"desde":null},
 {"id":"pueblo-9","tipo":"pueblo","nombre":"Pueblo de prueba 9","x":816.75,"y":487.75,"desde":null},
 {"id":"pueblo-10","tipo":"pueblo","nombre":"Pueblo de prueba 10","x":215,"y":578.5,"desde":null},
 {"id":"pueblo-11","tipo":"pueblo","nombre":"Pueblo de prueba 11","x":450.25,"y":741.75,"desde":null},
 {"id":"pueblo-12","tipo":"pueblo","nombre":"Pueblo de prueba 12","x":366.75,"y":749.25,"desde":null},
 {"id":"puerto-1","tipo":"puerto","nombre":"Puerto de prueba 1","x":446.75,"y":310.75,"desde":null},
 {"id":"puerto-2","tipo":"puerto","nombre":"Puerto de prueba 2","x":242.25,"y":218.25,"desde":null},
 {"id":"puerto-3","tipo":"puerto","nombre":"Puerto de prueba 3","x":686.25,"y":282.75,"desde":null},
 {"id":"puerto-4","tipo":"puerto","nombre":"Puerto de prueba 4","x":326,"y":462.5,"desde":null},
 {"id":"puerto-5","tipo":"puerto","nombre":"Puerto de prueba 5","x":533.5,"y":401.25,"desde":null},
 {"id":"puerto-6","tipo":"puerto","nombre":"Puerto de prueba 6","x":673.75,"y":587,"desde":null},
 {"id":"puerto-7","tipo":"puerto","nombre":"Puerto de prueba 7","x":757.25,"y":397.75,"desde":null},
 {"id":"puerto-8","tipo":"puerto","nombre":"Puerto de prueba 8","x":227.5,"y":637.5,"desde":null},
 {"id":"puerto-9","tipo":"puerto","nombre":"Puerto de prueba 9","x":591.25,"y":667.75,"desde":null},
 {"id":"puerto-10","tipo":"puerto","nombre":"Puerto de prueba 10","x":423,"y":795.75,"desde":null},
 {"id":"puerto-11","tipo":"puerto","nombre":"Puerto de prueba 11","x":665.5,"y":830,"desde":null},
 {"id":"tienda-1","tipo":"tienda","nombre":"Tienda de prueba 1","x":544.75,"y":400.5,"desde":4}
];
const RUTAS=[
 {"id":"ruta-1","nombre":"Ruta de prueba 1","puntos":[[446.75,310.75],[446,314],[458,324],[470,332.7],[478,337.3],[490,342.1],[502,344.7],[526,348.1],[538,350.9],[550,354.9],[578,366.3],[594,370.9],[606,372.8],[618,373.6],[634,373.5],[646,372.5],[653.9,371],[661.7,368.7],[673,363.1],[679.9,358],[686,351.9],[693.2,341.3],[697.6,329.8],[698.9,321.9],[699,314],[698,306],[696,298],[690,282],[686.25,282.75]]},
 {"id":"ruta-2","nombre":"Ruta de prueba 2","puntos":[[242.25,218.25],[242,214],[247.8,202.1],[252.4,194.3],[260.9,183],[267.5,176],[274.7,169.6],[282.3,164.1],[290.1,159.6],[302,154.7],[314,152],[330,150.5],[358,150.1],[378,150.7],[390,152.1],[398,154],[410,158.7],[418,163.3],[430,172.1],[442,182.7],[481.7,222],[493,234],[503,246],[508.7,254],[513.3,262],[518,274],[520.5,286],[521.7,302],[522.2,346],[522.9,362],[525,378],[530,398],[533.5,401.25]]},
 {"id":"ruta-3","nombre":"Ruta de prueba 3","puntos":[[686.25,282.75],[690,282],[697.9,298],[700.9,306],[702.9,314],[703.8,322],[703.8,330],[701.8,342],[697.2,354],[690,366],[680.7,378],[660,402],[654,410],[648.9,418],[644.9,426],[641,438],[639.5,446],[638.5,458],[638,482],[638.5,510],[639.5,522],[642,534],[646.7,546],[651.3,554],[660.1,566],[674,582],[673.75,587]]},
 {"id":"ruta-4","nombre":"Ruta de prueba 4","puntos":[[326,462.5],[326,458],[319.8,468.3],[316.4,475.5],[313.8,482.8],[312.1,490.4],[310.3,510],[309.9,566],[309,586],[307.9,594],[306,602],[301.3,613.9],[294,625.5],[284.5,636.4],[273.6,645.6],[266,650.1],[262.2,651.8],[254.5,653.9],[250.8,654.2],[243.4,653.5],[236.3,651.2],[226,646],[227.5,637.5]]},
 {"id":"ruta-5","nombre":"Ruta de prueba 5","puntos":[[533.5,401.25],[530,398],[528.6,414],[529.5,422],[531.9,430],[535.9,438],[544.3,450],[554.7,462],[570.1,478],[674,582],[673.75,587]]},
 {"id":"ruta-6","nombre":"Ruta de prueba 6","puntos":[[757.25,397.75],[758,402],[726,394.5],[710,392.6],[702,393],[694,394.4],[682,398.8],[674,403.3],[666,409],[646,426.5],[619,454],[609,466],[603.3,474],[598.7,482],[594,494],[592.1,502],[590.7,514],[590,538],[590,662],[591.25,667.75]]},
 {"id":"ruta-7","nombre":"Ruta de prueba 7","puntos":[[591.25,667.75],[590,662],[580.7,672.3],[575.2,679.5],[570.7,686.8],[567.3,694.4],[564,706.1],[559.1,738],[555.1,750],[551.1,758],[543,769.9],[533,781.7],[521.7,793],[509.9,803],[498,811.1],[486,816.6],[474,819.4],[462.1,819.8],[450.4,817.8],[439.1,813.3],[428.3,806.4],[418,798],[423,795.75]]},
 {"id":"ruta-8","nombre":"Ruta de prueba 8","puntos":[[227.5,637.5],[226,646],[230.6,658],[236.7,670],[241.9,678],[251.5,690],[270.2,710],[310,749.9],[330,769],[342,779],[350,784.7],[358,789.3],[366,792.7],[374,795],[390,797.3],[418,798],[423,795.75]]},
 {"id":"ruta-9","nombre":"Ruta de prueba 9","puntos":[[423,795.75],[418,798],[431.9,811.9],[439.1,818],[446.6,823.1],[454.3,827.1],[462.1,830],[470,831.9],[478,833],[506,834],[622,833.6],[642,831.7],[654,829.3],[666,826],[665.5,830]]}
];
