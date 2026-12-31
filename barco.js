// La Peregrina: qué tiene en cada nivel. Se puede cambiar aquí con libertad.
// El mapa compara cada nivel con el anterior y marca solo lo que cambia.
// "capa": capa del mapa que se abre a los jugadores al alcanzar el nivel (2 = submarina, 3 = profundidades).
// "imagen": vista desde arriba con la proa a la izquierda. Si un nivel no tiene, usa la del nivel anterior.
const BARCO_NIVELES=[
 {nombre:"Dormida",imagen:"barco/nv0.webp",pg:200,umbral:12,ca:15,
  resumen:"El barco solo suena cuando el mar lo golpea. Oscuridad y lámparas de mano.",
  sistemas:{
   "Motores":"Auxiliares, lentos",
   "Venas de Bismuto":"Apagadas",
   "Torretas 1 y 2":"Manuales, 3d10",
   "Torreta 3":"Sellada y oxidada",
   "Espejo de Navegación":"Muerto",
   "Descenso":"Piscina Lunar bloqueada",
   "Bahía S.E.L.L.O.":"Grúas y compuerta manuales",
   "Bifrost":"Inerte"}},
 {nombre:"Despierta",pg:250,umbral:15,ca:16,
  resumen:"Las venas se encienden en cian y los pasillos ya no están del todo quietos.",
  sistemas:{
   "Motores":"Principales, plena potencia",
   "Venas de Bismuto":"Encendidas en cian",
   "Torretas 1 y 2":"Motorizadas, 4d10",
   "Torreta 3":"Sellada y oxidada",
   "Espejo de Navegación":"Nivel 1: relieve del mar y las costas en 6 millas",
   "Descenso":"Piscina Lunar abierta y 5 trajes básicos (100 m)",
   "Bahía S.E.L.L.O.":"Grúas y compuerta manuales",
   "Bifrost":"Carga en 3 asaltos, con desviación"}},
 {nombre:"Consolidación",pg:320,umbral:20,ca:17,capa:2,
  resumen:"El sonido se ordena. Las bombas llevan un ritmo doble y las compuertas pesadas se mueven solas.",
  sistemas:{
   "Motores":"Principales, plena potencia",
   "Venas de Bismuto":"Encendidas en cian",
   "Torretas 1 y 2":"Munición de Bismuto, 5d10 de fuerza",
   "Torreta 3":"Restaurada, 4d10",
   "Espejo de Navegación":"Nivel 2: muestra el fondo y las siluetas sumergidas",
   "Descenso":"Trajes Abisales (1.000 m)",
   "Bahía S.E.L.L.O.":"Motorizada; Snock se despliega con 1 acción",
   "Bifrost":"Carga en 2 asaltos; la desviación se tira dos veces y se elige"}},
 {nombre:"Reliquia Despierta",pg:400,umbral:25,ca:18,capa:3,
  resumen:"El barco se adelanta. La luz llega a una sala antes que la persona que iba hacia ella.",
  sistemas:{
   "Motores":"Principales, plena potencia",
   "Venas de Bismuto":"Encendidas en cian",
   "Torretas 1 y 2":"Bismuto, 6d10 de fuerza, con Sobrecarga Sincronizada",
   "Torreta 3":"Bismuto, 6d10 de fuerza, activa durante el Bifrost",
   "Espejo de Navegación":"Nivel 3: predice Brechas y rastrea anomalías",
   "Descenso":"Cápsula de Descenso Profundo (sin límite práctico)",
   "Bahía S.E.L.L.O.":"Motorizada; Snock se despliega con 1 acción",
   "Bifrost":"Carga en 2 asaltos, llegada precisa",
   "Pulso EMP":"Descarga por el casco, una vez por descanso largo"}}
];
