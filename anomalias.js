// Textos de las anomalías. Se pueden cambiar aquí con libertad.
// plano: título · apodo: cómo la llaman los marineros · como: cómo es · sucede: qué ocurre allí
const ANOMALIA_TEXTO={
 a01:{
  plano:"Yggdrasil, el Árbol del Mundo",
  apodo:"Bosque petrificado",
  como:"Una raíz de 4 km de alto, convertida en piedra, que cruza el fondo del mar hasta la Fosa de Xian-Tao. Por fuera parece una cordillera. Al romperla aparecen anillos y vetas de madera.",
  sucede:"Es lo que queda del árbol que unía todos los planos y cayó con el Cataclismo. Algunas vetas aún laten con luz ámbar, y quien duerme sobre ellas sueña con lugares que no son de este mundo. Cuanto más cerca de la fosa, más clara es la sensación de que algo sigue tirando de la raíz hacia abajo."},
 a02:{
  plano:"Caos Elemental",
  apodo:"Mar Revuelto",
  como:"Un pedazo de mundo sin decidir, encajado en el fondo: placas de hielo pegadas a roca fundida, con costuras violetas donde un elemento se convierte en otro. Desde arriba, el mar cambia de color sobre él.",
  sucede:"Una misma ola puede hervir por un lado y congelarse por el otro. La magia elemental cambia de tipo sin aviso, los metales se ablandan y las rutas trazadas dejan de servir en minutos. Nada conserva aquí la misma forma por mucho tiempo."},
 a03:{
  plano:"Plano Elemental del Fuego",
  apodo:"Mar de Brasas",
  como:"Una tierra de ceniza y basalto hundida en el mar, con lagos de lava que el agua no apaga. En el centro, junto al lago mayor, brillan las torres de latón de una ciudad. De noche su resplandor se ve a muchas millas.",
  sucede:"El fuego arde bajo el agua y no necesita aire. El calor abre las juntas de los cascos, la pesca sale cocida y el vapor quema los pulmones. Entre las llamas se mueven figuras que miran los barcos con curiosidad y con hambre."},
 a04:{
  plano:"Plano Elemental del Aire",
  apodo:"El Ojo",
  como:"Un ciclón blanco que nunca se mueve, con un ojo de calma perfecta. Debajo no hay fondo, sino cielo: una bolsa de aire azul bajo el mar, llena de nubes y de pequeñas islas de roca que flotan.",
  sucede:"El agua lleva tanto aire que ya no sostiene los barcos: se hunden de pronto, sin ola ni choque que lo explique. Dentro del viento se oyen voces que se llaman unas a otras. En el ojo no sopla nada, y lo que se suelta en el aire tarda demasiado en caer."},
 a05:{
  plano:"Plano Elemental del Agua",
  apodo:"Domo Dulce",
  como:"Un mar dentro del mar: aguas dulces y azulísimas sujetas por una película transparente, con bancos de arena, corales y una ciudad blanca de nácar. Es tan clara que parece no tener fondo.",
  sucede:"El agua se puede beber y no se mezcla con la sal. Respirarla no ahoga al principio, y ese es el peligro: quien baja demasiado se olvida de subir. Las corrientes del interior se mueven a voluntad, como si el domo decidiera a quién deja pasar."},
 a06:{
  plano:"Plano Elemental de la Tierra",
  apodo:"Jardines de Cristal",
  como:"Una cordillera entera incrustada en el lecho marino, con crestas, valles y racimos de cristal ámbar, turquesa y amatista que asoman de la roca. Desde arriba solo se ven destellos.",
  sucede:"Los cristales crecen cada año y algunos ya rozan las quillas. Zumban cuando se acerca metal. Lo que se queda quieto demasiado tiempo entre ellos se cubre de mineral: hay anclas, peces y buzos enteros convertidos en joya."},
 a07:{
  plano:"Páramos Feéricos",
  apodo:"Praderas Luminosas",
  como:"Un bosque hundido que no sabe que está bajo el agua: praderas, copas verdes y rosadas y un río de plata que lo cruza, todo dentro de su propio aire. Florece fuera de estación y brilla de noche.",
  sucede:"Las emociones se vuelven enormes: una risa contagia a toda la tripulación y un enfado acaba en duelo. El tiempo engaña, y una noche de fiesta puede ser un mes en tierra. Quien acepta un regalo aquí ha cerrado un trato, aunque no lo sepa."},
 a08:{
  plano:"Páramo Sombrío",
  apodo:"Aguas Muertas",
  como:"Una tierra de ceniza negra, sin peces, sin olor y sin eco, con ciudades en ruinas que se parecen demasiado a las de la costa. La corriente le arranca hebras oscuras hacia el oeste.",
  sucede:"Las luces alumbran la mitad y los colores se apagan. La gente deja de hablar, luego de comer y al final de querer irse. Los ahogados del lugar no siempre se quedan en el fondo, y en el reflejo del agua se ve la costa, pero en ruinas y vacía."},
 a09:{
  plano:"El Abismo",
  apodo:"Marea Negra del Sureste",
  como:"Una meseta de roca que parece carne, abierta en pozos que bajan capa tras capa y no terminan. Una marea negra y violeta sale de ellos y se mueve contra la corriente.",
  sucede:"Es la misma fuerza ante la que cayeron los dioses en el Cataclismo. Lo vivo que la toca cambia: crece, se deforma y ataca. Susurra a cada uno lo que desea, y cuanto más se la combate, más se extiende. De aquí salen muchas de las aberraciones que llegan a las rutas."},
 a10:{
  plano:"Plano Etéreo · Xian-Tao",
  apodo:"Mar de Niebla de Xian-Tao",
  como:"Una niebla blanca que nunca se levanta, pegada al anillo exterior de Xian-Tao. Amortigua el sonido y borra el horizonte.",
  sucede:"La frontera del mundo es tan delgada que hay barcos que se atraviesan sin tocarse. Manos, cabos y paredes se vuelven niebla por un instante. Se cruzan naves hundidas hace siglos, y algunas devuelven el saludo."},
 a11:{
  plano:"Plano Etéreo · Islas Disputadas",
  apodo:"Mar de Niebla de las Disputadas",
  como:"Bancos de niebla que cubren las rocas de las Islas Disputadas y cambian de sitio con cada marea.",
  sucede:"Los islotes aparecen y desaparecen, y con ellos quien estuviera encima. Un vigía puede ver al enemigo a diez metros sin poder herirlo, hasta que la niebla decide que ambos están en el mismo lugar. Por eso ninguna frontera dura aquí."},
 a12:{
  plano:"Plano Astral · Norte",
  apodo:"Aguas Suspendidas del Norte",
  como:"Entre los hielos, un hueco de cielo plateado: nubes, rocas que flotan y estrellas donde debería haber agua. Miles de gotas cuelgan quietas en el aire, y pequeños portales de color dan a otros lugares.",
  sucede:"El tiempo casi no pasa: nadie siente hambre ni envejece, y los relojes pierden días. Al salir, todo lo que no se vivió llega de golpe. Los pensamientos se oyen si se está muy cerca de otra persona."},
 a13:{
  plano:"Plano Astral · Oeste",
  apodo:"Aguas Suspendidas del Oeste",
  como:"Un trozo de noche violeta abierto en el mar, en el borde del mundo. Dentro flotan nubes, rocas a la deriva y portales de color, y las estrellas brillan bajo el agua.",
  sucede:"Las cosas se mueven con la voluntad más que con la fuerza: un barco avanza si su timonel está seguro de adónde va, y queda detenido si duda. Los que se quedaron parados siguen ahí, intactos, a mitad de un gesto."},
 a14:{
  plano:"Plano Astral · Este",
  apodo:"Aguas Suspendidas del Este",
  como:"Un trozo de noche púrpura al este de Xian-Tao, donde rocas enormes y restos de naufragios flotan en silencio entre estrellas, como si la caída se hubiera detenido.",
  sucede:"Aquí acaba lo que se perdió: cartas nunca enviadas, nombres, recuerdos. Se puede recuperar uno propio, pero el lugar se queda con otro a cambio. A lo lejos se ven formas enormes e inmóviles. Hay quien cree que son los dioses que murieron en el Cataclismo."},
 a15:{
  plano:"Elíseo",
  apodo:"Mar en Calma",
  como:"Colinas doradas, arboledas y un río tranquilo en el fondo del mar, bajo su propio cielo de atardecer que no termina. Arriba el agua es tibia y sin olas. Huele a hierba y a pan recién hecho.",
  sucede:"Las heridas cierran, los rencores se olvidan y nadie levanta la voz. Pero la paz atrapa: cada día cuesta más querer marcharse, y hay barcos llenos de gente feliz que lleva décadas a punto de zarpar."},
 a16:{
  plano:"Acheron",
  apodo:"Campos de Hierro",
  como:"Una llanura de hierro y óxido clavada en el fondo, llena de cráteres, trincheras y cubos de metal del tamaño de fortalezas.",
  sucede:"Los cubos se desplazan y chocan con un estruendo que se oye en la superficie. Las brújulas giran sin parar. En sus caras siguen peleando ejércitos que ya no recuerdan por qué, y quien pisa el hierro siente que debe elegir un bando."},
 a17:{
  plano:"Los Nueve Infiernos",
  apodo:"Los Nueve Escalones",
  como:"Nueve terrazas irregulares que descienden una dentro de otra hasta un pozo rojo. Cada una es una tierra distinta: yermo, ciudad, pantano, fuego, hielo.",
  sucede:"Cada escalón tiene su ley y se nota al cruzarlo. En el agua se oyen ofertas razonables, siempre con la voz adecuada, y lo prometido aquí se cumple con exactitud. Bajar es fácil. Para subir hay que haber leído bien lo que se firmó."},
 a18:{
  plano:"Gehenna",
  apodo:"Ladera Ardiente",
  como:"Cuatro volcanes en una sola ladera hundida, sin un tramo llano, surcada por ríos de lava. En la superficie se ven el resplandor y la columna de humo del mayor.",
  sucede:"No hay dónde anclar ni descansar: todo lo que se suelta rueda hacia el fuego. El lugar premia la codicia y castiga la ayuda, porque quien tiende la mano a otro suele ser quien cae. Sus habitantes se venden como mercenarios y cambian de bando por una moneda."},
 a19:{
  plano:"Hades",
  apodo:"Mar Gris",
  como:"Una llanura de ceniza en el fondo, sin color, cruzada de lado a lado por un río negro. Arriba no hay oleaje, y las velas, la ropa y los ojos se destiñen al entrar.",
  sucede:"Quita primero el color, después las ganas y al final los recuerdos queridos. Nadie sufre, y eso es lo peor. Las tripulaciones que se quedan se sientan en cubierta, y con el tiempo cuesta distinguirlas de sus sombras."},
 a20:{
  plano:"Carceri",
  apodo:"Remolinos Cautivos",
  como:"Una tierra de pantanos y roca verdosa agujereada por remolinos. En el centro de cada uno se ve, muy abajo, otro más pequeño.",
  sucede:"Es una prisión. Entrar no cuesta nada, pero ni remos ni velas sirven para salir, porque la corriente siempre devuelve al mismo punto. Los que están dentro ofrecen planes de fuga, y todos los planes incluyen una traición."},
 a21:{
  plano:"Pandemonium",
  apodo:"Cañones Aullantes",
  como:"Una masa de roca violeta partida por cañones retorcidos y llena de bocas de cueva, por donde el agua corre como un vendaval.",
  sucede:"Un aullido grave atraviesa el casco y los huesos. No deja dormir, ni oír las órdenes, ni pensar. A los tres días la gente empieza a contestarle. En lo más hondo hay cámaras donde el sonido se detiene de pronto, y ese silencio es peor."},
 a22:{
  plano:"Monte Celestia",
  apodo:"Las Siete Terrazas",
  como:"Una montaña de Aurelia donde el glaciar se retira y quedan siete niveles: roca, bosque, prados y, arriba, una ciudad de piedra clara. Cada uno es más luminoso que el anterior.",
  sucede:"Cada terraza exige algo para dejar subir: verdad, templanza, perdón. A quien no lo cumple, el camino lo devuelve abajo sin violencia y sin explicaciones. En el séptimo nivel hay una luz. Nadie que haya entrado en ella ha bajado a contarlo."},
 a23:{
  plano:"Bytopia",
  apodo:"Islotes Gemelos",
  como:"Un islote solitario de los Arrecifes Libres y su gemela. La de arriba es de campos labrados y setos. La otra es su reflejo hundido, igual de contorno pero salvaje, con bosque y picos nevados, y cuelga boca abajo bajo el agua.",
  sucede:"Lo que se construye en una aparece a medio hacer en la otra. El trabajo honrado rinde el doble y las herramientas no se desgastan, pero la pereza y el engaño dan mala suerte inmediata. Si se camina lo bastante, se llega a la otra isla sin notar cuándo se dio la vuelta."},
 a24:{
  plano:"Arcadia",
  apodo:"Bosque en Hileras",
  como:"Un pequeño rincón de Aurelia con arboledas en cuadros perfectos, separadas por caminos rectos. Cada cuadro vive su propia estación: verde, dorada, cobriza o plateada. No hay una rama torcida.",
  sucede:"Todo tiende al orden. Las pisadas se acompasan, las discusiones se resuelven y los enfermos mejoran a la misma hora. Quien desobedece una norma, aunque no la conozca, siente que el bosque entero lo mira. Las ramas cortadas amanecen de nuevo en su sitio."},
 a25:{
  plano:"Tierras de las Bestias",
  apodo:"Bosque de los Gigantes",
  como:"Una selva de Cassia de copas enormes, con claros y un río, donde los árboles tapan el cielo y hay ciervos y lobos del tamaño de un carro. Según el claro, es mañana, mediodía o noche.",
  sucede:"Los animales entienden lo que se les dice, y algunos responden. Quien caza por necesidad encuentra rastro; quien caza por gusto pasa a ser la presa. Tras unos días, los visitantes ven, huelen y sueñan como el animal que más se les parece."},
 a26:{
  plano:"Arbórea",
  apodo:"Olivar Colosal",
  como:"En plena pradera de Intiara, al pie de la cordillera, crecen olivos de copas enormes y viñas entre templos de mármol rotos, junto a un río. Nadie recuerda haberlos levantado. La luz es siempre de verano.",
  sucede:"Todo se vive con intensidad: el vino, el amor, la ira y el duelo. Aquí nacen grandes canciones y grandes venganzas, a menudo la misma noche. El lugar favorece a los héroes, pero también les prepara la tragedia que los hará famosos."},
 a27:{
  plano:"Ruinas Ningen de Cassia",
  apodo:"Ciudad hundida del viejo mundo",
  como:"Una ciudad circular de los Ningen, anterior al Cataclismo, con avenidas en anillo y una torre rota en el centro. Duerme al este de la laguna, medio cubierta de sedimento.",
  sucede:"Sus luces aún se encienden al anochecer, por barrios y en el mismo orden, como si alguien volviera a casa. Las puertas reconocen la voz humana, pero no siempre obedecen."},
 a28:{
  plano:"Ruinas Ningen de Aurelia",
  apodo:"Ciudad hundida del viejo mundo",
  como:"Una ciudad circular de los Ningen, anterior al Cataclismo, con avenidas en anillo y una torre rota en el centro. Está al sur de la costa de Aurelia, y sus calles siguen casi enteras.",
  sucede:"Las defensas todavía funcionan y no distinguen un buzo de un enemigo. De noche sus luces dibujan un mapa del cielo que ya no coincide con las estrellas de hoy."},
 a29:{
  plano:"Ruinas Ningen de Xian-Tao, norte",
  apodo:"Ciudad hundida del viejo mundo",
  como:"Una ciudad circular de los Ningen, anterior al Cataclismo, con avenidas en anillo y una torre rota en el centro. Cuelga de un saliente en el borde norte de la Fosa de Xian-Tao.",
  sucede:"Todas sus ventanas miran hacia la fosa. Las luces se apagan a la vez cuando algo se mueve abajo y tardan horas en volver. Los instrumentos bajan mejor de lo que suben."},
 a30:{
  plano:"Ruinas Ningen de los Arrecifes",
  apodo:"Ciudad hundida del viejo mundo",
  como:"Una ciudad circular de los Ningen, anterior al Cataclismo, con avenidas en anillo y una torre rota en el centro. Está al sur del archipiélago, y el coral ha ocupado sus plazas.",
  sucede:"Es la más saqueada, y aun así aparecen salas nuevas donde ayer había roca. Algunas reliquias, una vez en cubierta, siguen encendiéndose al mismo tiempo que las luces de la ciudad."},
 a31:{
  plano:"Ruinas Ningen de Xian-Tao, sureste",
  apodo:"Ciudad hundida del viejo mundo",
  como:"Una ciudad circular de los Ningen, anterior al Cataclismo, con avenidas en anillo y una torre rota en el centro. Se sostiene en un saliente del borde sureste de la fosa, y media ciudad ya cayó.",
  sucede:"Repite un aviso en lengua Ningen que cambia una palabra cada cierto tiempo. Quien lo ha traducido dice que es una cuenta atrás, y no se pone de acuerdo sobre hacia qué."},
 a32:{
  plano:"Ruinas Ningen de Intiara",
  apodo:"Ciudad hundida del viejo mundo",
  como:"Una ciudad circular de los Ningen, anterior al Cataclismo, con avenidas en anillo y una torre rota en el centro. Queda al este de Intiara, bajo una capa de limo fértil.",
  sucede:"Alrededor crecen algas y peces que no existen en ningún otro lugar. Sus luces siguen el ritmo de las cosechas de tierra, como si la ciudad aún cuidara de alguien."},
 a33:{
  plano:"Ruinas Ningen de Kemettar",
  apodo:"Ciudad hundida del viejo mundo",
  como:"Una ciudad circular de los Ningen, anterior al Cataclismo, con avenidas en anillo y una torre rota en el centro. Está frente al delta, y el río la entierra y la destapa cada temporada.",
  sucede:"Cuando el agua baja turbia, sus luces se ven desde la orilla y los pescadores no salen. Dentro hay registros de todos los pueblos que los Ningen crearon, con espacios en blanco al final."}
};
for(const a of CATALOGO){const t=ANOMALIA_TEXTO[a.id];if(t){Object.assign(a,t);a.nombre=t.plano}}
