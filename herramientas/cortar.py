# Corta los mapas en trozos para la web. Uso: python3 cortar.py CARPETA_SALIDA 0=mundo.jpg 1=region1.jpg ...
import sys,os,json,re,shutil
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
sal=sys.argv[1];man=os.path.join(sal,'mosaico.js');M={}
if os.path.exists(man):M=json.loads(re.search(r'=(\{.*\});',open(man).read())[1])
T=512
def corta(a):
    n,f=a.split('=',1);im=Image.open(f).convert('RGB');assert im.width==im.height,'debe ser cuadrada';N=im.width
    d=os.path.join(sal,'mapas',n);shutil.rmtree(d,ignore_errors=True);os.makedirs(d)
    im.resize((1024,1024),Image.LANCZOS).save(f'{d}/base.webp',quality=86,method=4)
    niv=[];t=N
    while t>1100:niv.append(t);t=t//2
    for t in niv:
        q=im if t==N else im.resize((t,t),Image.LANCZOS)
        for y in range(0,t,T):
            for x in range(0,t,T):q.crop((x,y,min(x+T,t),min(y+T,t))).save(f'{d}/{t}_{x//T}_{y//T}.webp',quality=86,method=4)
    print(n,N,niv,flush=True);return n,niv
from multiprocessing import Pool
with Pool(2) as p:
    for n,niv in p.imap_unordered(corta,sys.argv[2:]):M[n]=niv
M=dict(sorted(M.items()))
v=int(re.search(r'v=(\d+)',open(man).read())[1])+1 if os.path.exists(man) else 1
open(man,'w').write('// Lo genera herramientas/cortar.py. Tamaños disponibles de cada mapa (0 = mundo, 1 a 9 = regiones). v='+str(v)+'\nconst MOSAICO='+json.dumps(M)+';\nconst MOSAICO_V='+str(v)+';\n// Recuadros con más detalle dentro de una región: región, esquina (x,y) y lado en el lienzo de 1000 x 1000; de mayor a menor.\nconst DETALLES={};\n'+'// Marco de cada mapa pintado (x,y,ancho,alto). No cambiar: aunque se muevan las zonas en el editor, los mapas quedan en su sitio.\nconst MARCOS={"1": [226, 166, 254, 218], "2": [573, 207, 125, 154], "3": [284, 382, 147, 101], "4": [520, 383, 38, 34], "5": [660, 382, 169, 232], "6": [178, 545, 98, 115], "7": [575.5, 637.5, 48, 44], "8": [346, 684, 170, 128], "9": [657, 820, 17, 18]};\n')
