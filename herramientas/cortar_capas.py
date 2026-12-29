# Corta las capas 2 y 3 y prepara las anomalías. Uso: python3 cortar_capas.py CARPETA_DEL_PROYECTO
# Entradas: CARPETA/submarina/Submarina_N_*.jpg, profundidades/Profundidades_N_*.jpg, anomalias/*.webp, entrega_anom/Aquelia_anomalias.json
import sys,os,json,glob,base64
from PIL import Image
from multiprocessing import Pool
Image.MAX_IMAGE_PIXELS=None
P=sys.argv[1];T=512
def corta(a):
    capa,n,f=a;im=Image.open(f).convert('RGB');assert im.size==(8000,8000);d=f'mapas/c{capa}_{n}';os.makedirs(d,exist_ok=True)
    im.resize((1024,1024),Image.LANCZOS).save(f'{d}/base.webp',quality=86,method=4)
    for t in(8000,4000,2000):
        q=im if t==8000 else im.resize((t,t),Image.LANCZOS)
        for y in range(0,t,T):
            for x in range(0,t,T):q.crop((x,y,min(x+T,t),min(y+T,t))).save(f'{d}/{t}_{x//T}_{y//T}.webp',quality=86,method=4)
    return d
if __name__=='__main__':
    tr=[(c,n,glob.glob(f'{P}/{b}_{n}_*.jpg')[0]) for c,b in((2,'submarina/Submarina'),(3,'profundidades/Profundidades')) for n in range(10)]
    with Pool(2) as p:
        for d in p.imap_unordered(corta,tr):print(d,flush=True)
    A=json.load(open(f'{P}/entrega_anom/Aquelia_anomalias.json'))['anomalias'];cat=[]
    for t in('g','m'):os.makedirs('anomalias/'+t,exist_ok=True)
    for i,e in enumerate(A,1):
        k=f'a{i:02d}';m=e['mundo'];cat.append([k,e['nombre'],e['descripcion'],{'mar':0,'ruina':1,'tierra':2}[e['tipo']],[round(m[q]/8,3) for q in('x','y','ancho','alto')],len(e['capas'])])
        for c,f in e['capas'].items():
            im=Image.open(f'{P}/anomalias/{f}');im.save(f'anomalias/g/{k}_{c}.webp',quality=86,method=4);s=720/max(im.size);r=im.resize((max(1,round(im.width*s)),max(1,round(im.height*s))),Image.LANCZOS) if s<1 else im;r.save(f'anomalias/m/{k}_{c}.webp',quality=82,method=4)
    Z=json.load(open(f'{P}/superficie/Aquelia_zonas.json'))['zonas'];R={str(i):[round(-z['tx']/z['escala']/8,3),round(-z['ty']/z['escala']/8,3),round(1000/z['escala'],3)] for i,z in enumerate(Z,1)}
    open('capas.js','w').write('// Lo genera herramientas/cortar_capas.py. Capas del mapa y catálogo de anomalías (codificado para no adelantar nombres a quien mire el código).\nconst CAPAS_V=1;\nconst NOMBRE_CAPA={1:"Superficie",2:"Submarina",3:"Profundidades"};\n// Cuadro real de cada región sobre el mundo (x,y,lado): sirve para colocar las anomalías dentro de cada región.\nconst REAL='+json.dumps(R)+';\nconst CATALOGO=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob("'+base64.b64encode(json.dumps(cat,ensure_ascii=False).encode()).decode()+'"),c=>c.charCodeAt(0)))).map(([id,nombre,nota,grupo,caja,capas])=>({id,nombre,nota,grupo,caja,capas}));\n')
    print(len(cat))
