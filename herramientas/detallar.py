# Afila bordes y añade textura fina a un mapa ampliado, sin cambiar sus formas ni colores.
# Uso: python3 detallar.py entrada.jpg salida.png [semilla]
import sys,cv2,numpy as np
def ruido(rng,N,ond,filas=None):
    """Ruido suave de longitud de onda 'ond' px, media 0 y desviación 1"""
    n=N//ond+4;p=rng.standard_normal((n,n)).astype(np.float32);k=cv2.resize(p,(n*ond,n*ond),interpolation=cv2.INTER_CUBIC)[ond:ond+N,ond:ond+N];return k/k.std()
def sombra(h):
    """Luz desde el noroeste sobre un relieve"""
    s=cv2.Sobel(h,cv2.CV_32F,1,0,ksize=3)+cv2.Sobel(h,cv2.CV_32F,0,1,ksize=3);s=-s;return np.clip(s/s.std(),-2.6,2.6)
def detallar(a,semilla=1):
    N=a.shape[0];rng=np.random.default_rng(semilla)
    # 1. bordes menos lisos: se desplazan unos pocos píxeles con ruido
    dx=ruido(rng,N,22)*1.5+ruido(rng,N,9)*.9;dy=ruido(rng,N,22)*1.5+ruido(rng,N,9)*.9
    x=np.arange(N,dtype=np.float32);b=np.empty_like(a)
    for y in range(0,N,1000):
        s=slice(y,min(y+1000,N));b[s]=cv2.remap(a,dx[s]+x[None],dy[s]+x[s,None],cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    del dx,dy
    # 2. afilado sin halos: nunca pasa del mínimo y máximo de su entorno
    k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5))
    liso=b
    for sg,am in((3,1.25),(1.6,.8)):
        g=cv2.GaussianBlur(b,(0,0),sg);c=cv2.addWeighted(b,1+am,g,-am,0);b=np.minimum(np.maximum(c,cv2.erode(b,k)),cv2.dilate(b,k))
    b=cv2.GaussianBlur(b,(0,0),.55)
    # 3. textura según el terreno
    m=cv2.GaussianBlur(b,(0,0),4).astype(np.int16);B,G,R=m[...,0],m[...,1],m[...,2];q=b.astype(np.int16)
    mar=(q[...,0]-q[...,2]>=26)|((q.max(2)<42)&(q[...,0]>=q[...,2]+4)&(q[...,0]>q[...,1]))
    # en mar abierto se deja la imagen original, sin afilar
    cerca=cv2.GaussianBlur(cv2.dilate((~mar).astype(np.uint8)*255,np.ones((13,13),np.uint8)),(0,0),3)
    for y in range(0,N,1000):
        s=slice(y,min(y+1000,N));w=(cerca[s].astype(np.float32)/255)[...,None];b[s]=(b[s]*w+liso[s]*(1-w)+.5).astype(np.uint8)
    del liso,cerca
    tierra=cv2.GaussianBlur((~mar).astype(np.float32),(0,0),1.2);tierra=np.clip(tierra*1.6-.6,0,1);del q,mar
    f=lambda v,lo,hi:np.clip((v.astype(np.float32)-lo)/(hi-lo),0,1)
    nieve=f(np.minimum(np.minimum(B,G),R),150,190);verde=f(G-np.maximum(R,B),4,22)*(1-nieve);arena=f(R-B,45,80)*f(R,140,185)*(1-nieve)*(1-verde);roca=np.clip(1-nieve-verde-arena,0,1);del m,B,G,R
    copas=sombra(ruido(rng,N,4)*.7+ruido(rng,N,7)+ruido(rng,N,15)*1.2);manchas=ruido(rng,N,40)*.6+ruido(rng,N,14)*.5
    r=sum(-np.abs(ruido(rng,N,o))*o*.5 for o in(56,28,14))+ruido(rng,N,6)*1.0;grietas=sombra(cv2.GaussianBlur(r,(0,0),.7));del r
    t=(verde*(copas*.085+manchas*.045)+roca*(grietas*.085+copas*.025)+arena*(grietas*.026+copas*.02+manchas*.015)+nieve*grietas*.022)*tierra
    del verde,roca,arena,nieve,copas,manchas,grietas,tierra
    for y in range(0,N,1000):
        s=slice(y,min(y+1000,N));b[s]=np.clip(b[s]*(1+t[s])[...,None],0,255).astype(np.uint8)
    return b
if __name__=='__main__':
    cv2.imwrite(sys.argv[2],detallar(cv2.imread(sys.argv[1]),int(sys.argv[3]) if len(sys.argv)>3 else 1),[cv2.IMWRITE_PNG_COMPRESSION,1])
