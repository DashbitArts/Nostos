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
open(man,'w').write('// Lo genera herramientas/cortar.py. Tamaños disponibles de cada mapa (0 = mundo, 1 a 9 = regiones). v='+str(v)+'\nconst MOSAICO='+json.dumps(M)+';\nconst MOSAICO_V='+str(v)+';\n// Recuadros con más detalle dentro de una región: región, esquina (x,y) y lado en el lienzo de 1000 x 1000; de mayor a menor.\nconst DETALLES={"4a":{"region":4,"caja":[530.108,391.8181,16.302]},"4b":{"region":4,"caja":[535.1715,398.1475,4.94]}};\n')
