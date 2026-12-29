// Lo genera herramientas/cortar.py. Tamaños disponibles de cada mapa (0 = mundo, 1 a 9 = regiones). v=4
const MOSAICO={"0": [8000, 4000, 2000], "1": [8000, 4000, 2000], "2": [8000, 4000, 2000], "3": [8000, 4000, 2000], "4": [8000, 4000, 2000], "4a": [6000, 3000, 1500], "5": [8000, 4000, 2000], "6": [8000, 4000, 2000], "7": [8000, 4000, 2000], "8": [8000, 4000, 2000], "9": [8000, 4000, 2000]};
const MOSAICO_V=4;
// Recuadros con más detalle dentro de una región: región, esquina (x,y) y lado en el lienzo de 1000 x 1000.
const DETALLES={"4a":{"region":4,"caja":[532.7941,395.7454,9.2625]}};
