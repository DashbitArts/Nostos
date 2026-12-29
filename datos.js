// Datos del mapa de Nostos. Este archivo lo genera el modo editor (dirección de la página + ?dm).
// Posiciones en un lienzo de 1000 x 1000. "desde" = sesión a partir de la que aparece.
const FOTO_MUNDO="";
const SESION_INICIAL=1;
const ZONAS=[
 {"id":1,"nombre":"Aurelia","x":226,"y":166,"w":254,"h":218},
 {"id":2,"nombre":"Cassia","x":573,"y":207,"w":125,"h":154},
 {"id":3,"nombre":"Arrecifes Libres","x":284,"y":382,"w":147,"h":101},
 {"id":4,"nombre":"Cónclave","x":520,"y":383,"w":38,"h":34},
 {"id":5,"nombre":"Xian-Tao","x":660,"y":382,"w":169,"h":232},
 {"id":6,"nombre":"Intiara","x":178,"y":545,"w":98,"h":115},
 {"id":7,"nombre":"Islas Disputadas","x":575.5,"y":637.5,"w":48,"h":44},
 {"id":8,"nombre":"Kemettar","x":346,"y":684,"w":170,"h":128},
 {"id":9,"nombre":"Salvareth","x":657,"y":820,"w":17,"h":18}
];
const MISIONES=[
 {"id":1,"nombre":"Misión de prueba 1","desde":1,"x":711.83,"y":472.13,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":1,"recompensa":"50 monedas de oro (de prueba)"},
 {"id":2,"nombre":"Misión de prueba 2","desde":1,"x":782.79,"y":531.84,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":2,"recompensa":"100 monedas de oro (de prueba)"},
 {"id":3,"nombre":"Misión de prueba 3","desde":1,"x":227.12,"y":593.62,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":3,"recompensa":"150 monedas de oro (de prueba)"},
 {"id":4,"nombre":"Misión de prueba 4","desde":2,"x":625.47,"y":291.69,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":4,"recompensa":"200 monedas de oro (de prueba)"},
 {"id":5,"nombre":"Misión de prueba 5","desde":2,"x":209.47,"y":615.38,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":1,"recompensa":"250 monedas de oro (de prueba)"},
 {"id":6,"nombre":"Misión de prueba 6","desde":3,"x":439.49,"y":741.57,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":2,"recompensa":"300 monedas de oro (de prueba)"},
 {"id":7,"nombre":"Misión de prueba 7","desde":4,"x":339.77,"y":427.08,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":3,"recompensa":"350 monedas de oro (de prueba)"},
 {"id":8,"nombre":"Misión de prueba 8","desde":4,"x":379.09,"y":449.56,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":4,"recompensa":"400 monedas de oro (de prueba)"},
 {"id":9,"nombre":"Misión de prueba 9","desde":5,"x":749.3,"y":460.07,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":1,"recompensa":"450 monedas de oro (de prueba)"},
 {"id":10,"nombre":"Misión de prueba 10","desde":6,"x":353.0,"y":275.0,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":2,"recompensa":"500 monedas de oro (de prueba)"},
 {"id":11,"nombre":"Misión de prueba 11","desde":7,"x":592.72,"y":665.51,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":3,"recompensa":"550 monedas de oro (de prueba)"},
 {"id":12,"nombre":"Misión de prueba 12","desde":8,"x":606.72,"y":654.32,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":4,"recompensa":"600 monedas de oro (de prueba)"},
 {"id":13,"nombre":"Misión de prueba 13","desde":9,"x":538.9,"y":401.28,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":1,"recompensa":"650 monedas de oro (de prueba)"},
 {"id":14,"nombre":"Misión de prueba 14","desde":10,"x":665.36,"y":829.78,"nota":"Resumen de prueba. Aquí irá, a grandes rasgos, qué pide la misión, quién la encarga y qué se sabe del lugar, sin revelar más de la cuenta.","dificultad":2,"recompensa":"700 monedas de oro (de prueba)"}
];
const LUGARES=[
 {"id":"conclave","tipo":"capital","nombre":"La Marina del Saldo","x":537.159,"y":400.051,"nota":"Sede neutral de las seis naciones: una Asamblea circular de piedra blanca y bronce, con muelles concéntricos y faros de cristal arcano."},
 {"id":"altos-amalfira","tipo":"pueblo","nombre":"Altos de Amalfira","x":539.46,"y":396.42},
 {"id":"valle-bancos","tipo":"pueblo","nombre":"Valle de los Bancos","x":537.722,"y":398.977},
 {"id":"bastion-arbitral","tipo":"fuerte","nombre":"Bastión Arbitral","x":543.681,"y":403.501},
 {"id":"faro-onda-larga","tipo":"faro","nombre":"Faro de Onda Larga","x":531.763,"y":405.514},
 {"id":"capital-1","tipo":"capital","nombre":"Capital de prueba 1","x":265.45,"y":295.25},
 {"id":"capital-2","tipo":"capital","nombre":"Capital de prueba 2","x":639.77,"y":315.01},
 {"id":"capital-3","tipo":"capital","nombre":"Capital de prueba 3","x":701.53,"y":446.48},
 {"id":"capital-4","tipo":"capital","nombre":"Capital de prueba 4","x":260.02,"y":586.02},
 {"id":"capital-5","tipo":"capital","nombre":"Capital de prueba 5","x":496.03,"y":755.29},
 {"id":"pueblo-1","tipo":"pueblo","nombre":"Pueblo de prueba 1","x":390.81,"y":251.29},
 {"id":"pueblo-2","tipo":"pueblo","nombre":"Pueblo de prueba 2","x":280.45,"y":345.76},
 {"id":"pueblo-3","tipo":"pueblo","nombre":"Pueblo de prueba 3","x":318.26,"y":250.0},
 {"id":"pueblo-4","tipo":"pueblo","nombre":"Pueblo de prueba 4","x":649.49,"y":234.03},
 {"id":"pueblo-5","tipo":"pueblo","nombre":"Pueblo de prueba 5","x":589.88,"y":302.42},
 {"id":"pueblo-6","tipo":"pueblo","nombre":"Pueblo de prueba 6","x":379.98,"y":421.59},
 {"id":"pueblo-7","tipo":"pueblo","nombre":"Pueblo de prueba 7","x":747.66,"y":462.99},
 {"id":"pueblo-8","tipo":"pueblo","nombre":"Pueblo de prueba 8","x":780.44,"y":550.22},
 {"id":"pueblo-9","tipo":"pueblo","nombre":"Pueblo de prueba 9","x":816.5,"y":488.4},
 {"id":"pueblo-10","tipo":"pueblo","nombre":"Pueblo de prueba 10","x":214.64,"y":577.83},
 {"id":"pueblo-11","tipo":"pueblo","nombre":"Pueblo de prueba 11","x":450.22,"y":741.74},
 {"id":"pueblo-12","tipo":"pueblo","nombre":"Pueblo de prueba 12","x":371.12,"y":745.68},
 {"id":"puerto-1","tipo":"puerto","nombre":"Puerto de prueba 1","x":447.21,"y":310.25},
 {"id":"puerto-2","tipo":"puerto","nombre":"Puerto de prueba 2","x":241.87,"y":217.96},
 {"id":"puerto-3","tipo":"puerto","nombre":"Puerto de prueba 3","x":686.02,"y":282.21},
 {"id":"puerto-4","tipo":"puerto","nombre":"Puerto de prueba 4","x":326.12,"y":461.21},
 {"id":"puerto-5","tipo":"puerto","nombre":"Puerto de la Balanza","x":536.775,"y":402.736,"nota":"Gran puerto de la Guardia Pelágica, donde atracan acorazados de vela, cruceros y sumergibles."},
 {"id":"puerto-6","tipo":"puerto","nombre":"Puerto de prueba 6","x":673.43,"y":587.68},
 {"id":"puerto-7","tipo":"puerto","nombre":"Puerto de prueba 7","x":757.38,"y":397.9},
 {"id":"puerto-8","tipo":"puerto","nombre":"Puerto de prueba 8","x":228.33,"y":636.22},
 {"id":"puerto-9","tipo":"puerto","nombre":"Puerto de prueba 9","x":591.24,"y":667.76},
 {"id":"puerto-10","tipo":"puerto","nombre":"Puerto de prueba 10","x":423.02,"y":795.79},
 {"id":"puerto-11","tipo":"puerto","nombre":"Puerto de prueba 11","x":665.5,"y":830.0},
 {"id":"tienda-1","tipo":"tienda","nombre":"Tienda de prueba 1","x":544.75,"y":400.5,"desde":4}
];
const RUTAS=[
 {"id":"ruta-1","nombre":"Ruta de prueba 1","puntos":[[447.21,310.25],[446,314],[458,324],[470,332.7],[478,337.3],[490,342.1],[502,344.7],[526,348.1],[538,350.9],[550,354.9],[578,366.3],[594,370.9],[606,372.8],[618,373.6],[634,373.5],[646,372.5],[653.9,371],[661.7,368.7],[673,363.1],[679.9,358],[686,351.9],[693.2,341.3],[697.6,329.8],[698.9,321.9],[699,314],[698,306],[696,298],[690,282],[686.02,282.21]]},
 {"id":"ruta-2","nombre":"Ruta de prueba 2","puntos":[[241.87,217.96],[242,214],[247.8,202.1],[252.4,194.3],[260.9,183],[267.5,176],[274.7,169.6],[282.3,164.1],[290.1,159.6],[302,154.7],[314,152],[330,150.5],[358,150.1],[378,150.7],[390,152.1],[398,154],[410,158.7],[418,163.3],[430,172.1],[442,182.7],[481.7,222],[493,234],[503,246],[508.7,254],[513.3,262],[518,274],[520.5,286],[521.7,302],[522.2,346],[522.9,362],[523.5,384],[522.5,400],[525.5,412],[532,415.5],[537.5,410],[536.775,402.736]]},
 {"id":"ruta-3","nombre":"Ruta de prueba 3","puntos":[[686.02,282.21],[690,282],[697.9,298],[700.9,306],[702.9,314],[703.8,322],[703.8,330],[701.8,342],[697.2,354],[690,366],[680.7,378],[660,402],[654,410],[648.9,418],[644.9,426],[641,438],[639.5,446],[638.5,458],[638,482],[638.5,510],[639.5,522],[642,534],[646.7,546],[651.3,554],[660.1,566],[674,582],[673.43,587.68]]},
 {"id":"ruta-4","nombre":"Ruta de prueba 4","puntos":[[326.12,461.21],[326,458],[319.8,468.3],[316.4,475.5],[313.8,482.8],[312.1,490.4],[310.3,510],[309.9,566],[309,586],[307.9,594],[306,602],[301.3,613.9],[294,625.5],[284.5,636.4],[273.6,645.6],[266,650.1],[262.2,651.8],[254.5,653.9],[250.8,654.2],[243.4,653.5],[236.3,651.2],[226,646],[228.33,636.22]]},
 {"id":"ruta-5","nombre":"Ruta de prueba 5","puntos":[[536.775,402.736],[537.8,410],[534,417],[529.5,422],[531.9,430],[535.9,438],[544.3,450],[554.7,462],[570.1,478],[674,582],[673.43,587.68]]},
 {"id":"ruta-6","nombre":"Ruta de prueba 6","puntos":[[757.38,397.9],[758,402],[726,394.5],[710,392.6],[702,393],[694,394.4],[682,398.8],[674,403.3],[666,409],[646,426.5],[619,454],[609,466],[603.3,474],[598.7,482],[594,494],[592.1,502],[590.7,514],[590,538],[590,662],[591.24,667.76]]},
 {"id":"ruta-7","nombre":"Ruta de prueba 7","puntos":[[591.24,667.76],[590,662],[580.7,672.3],[575.2,679.5],[570.7,686.8],[567.3,694.4],[564,706.1],[559.1,738],[555.1,750],[551.1,758],[543,769.9],[533,781.7],[521.7,793],[509.9,803],[498,811.1],[486,816.6],[474,819.4],[462.1,819.8],[450.4,817.8],[439.1,813.3],[428.3,806.4],[418,798],[423.02,795.79]]},
 {"id":"ruta-8","nombre":"Ruta de prueba 8","puntos":[[228.33,636.22],[226,646],[230.6,658],[236.7,670],[241.9,678],[251.5,690],[270.2,710],[310,749.9],[330,769],[342,779],[350,784.7],[358,789.3],[366,792.7],[374,795],[390,797.3],[418,798],[423.02,795.79]]},
 {"id":"ruta-9","nombre":"Ruta de prueba 9","puntos":[[423.02,795.79],[418,798],[431.9,811.9],[439.1,818],[446.6,823.1],[454.3,827.1],[462.1,830],[470,831.9],[478,833],[506,834],[622,833.6],[642,831.7],[654,829.3],[666,826],[665.5,830.0]]}
];
