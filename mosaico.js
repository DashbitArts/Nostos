// Lo genera herramientas/cortar.py. Tamaños disponibles de cada mapa (0 = mundo, 1 a 9 = regiones). v=6
const MOSAICO={"0": [8000, 4000, 2000], "1": [8000, 4000, 2000], "2": [8000, 4000, 2000], "3": [8000, 4000, 2000], "4": [8000, 4000, 2000], "5": [8000, 4000, 2000], "6": [8000, 4000, 2000], "7": [8000, 4000, 2000], "8": [8000, 4000, 2000], "9": [8000, 4000, 2000]};
const MOSAICO_V=6;
// Recuadros con más detalle dentro de una región: región, esquina (x,y) y lado en el lienzo de 1000 x 1000; de mayor a menor.
const DETALLES={};
// Marco de cada mapa pintado (x,y,ancho,alto). No cambiar: aunque se muevan las zonas en el editor, los mapas quedan en su sitio.
const MARCOS={"1": [226, 166, 254, 218], "2": [573, 207, 125, 154], "3": [284, 382, 147, 101], "4": [520, 383, 38, 34], "5": [660, 382, 169, 232], "6": [178, 545, 98, 115], "7": [575.5, 637.5, 48, 44], "8": [346, 684, 170, 128], "9": [657, 820, 17, 18]};
