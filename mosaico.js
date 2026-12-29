// Lo genera herramientas/cortar.py. Tamaños disponibles de cada mapa (0 = mundo, 1 a 9 = regiones). v=5
const MOSAICO={"0": [8000, 4000, 2000], "1": [8000, 4000, 2000], "2": [8000, 4000, 2000], "3": [8000, 4000, 2000], "4": [8000, 4000, 2000], "4a": [6336, 3168, 1584], "4b": [6400, 3200, 1600], "5": [8000, 4000, 2000], "6": [8000, 4000, 2000], "7": [8000, 4000, 2000], "8": [8000, 4000, 2000], "9": [8000, 4000, 2000]};
const MOSAICO_V=5;
// Recuadros con más detalle dentro de una región: región, esquina (x,y) y lado en el lienzo de 1000 x 1000; de mayor a menor.
const DETALLES={"4a":{"region":4,"caja":[530.108,391.8181,16.302]},"4b":{"region":4,"caja":[535.1715,398.1475,4.94]}};
