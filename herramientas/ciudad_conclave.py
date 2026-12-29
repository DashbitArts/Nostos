import cv2,numpy as np,math,sys
sys.path.insert(0,'/home/claude/nostos/herramientas')
from detallar import ruido
rng=np.random.default_rng(12);N=6000;SH=4
img=cv2.imread('/tmp/ciu/base.png');reg=cv2.imread('/tmp/ciu/reg.png',0)
BGR=lambda h:np.array([int(h[i:i+2],16) for i in(4,2,0)],np.float32)
q=img.astype(np.int16);azul=((q[...,0]-q[...,2]>=26)).astype(np.uint8);del q
peq=cv2.resize(azul,(1500,1500),interpolation=cv2.INTER_AREA);mar=cv2.morphologyEx(peq,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(15,15)))
n,l,st,_=cv2.connectedComponentsWithStats(mar);mar=(l==(1+st[1:,4].argmax())).astype(np.uint8)
mar=cv2.resize(cv2.dilate(mar,np.ones((3,3),np.uint8)),(N,N),interpolation=cv2.INTER_NEAREST)&azul
rio=azul&(1-cv2.dilate(mar,np.ones((9,9),np.uint8)))
tierra=1-mar
n,l,st,_=cv2.connectedComponentsWithStats(rio);ok=st[:,4]>=7000;ok[0]=False;charco=((rio>0)&~ok[l]).astype(np.uint8);rio=(ok[l]).astype(np.uint8)
# muelles rectos: se rellenan las irregularidades de la orilla dentro de la bahía
bp=np.zeros((N,N),np.uint8);cv2.ellipse(bp,(2850,3620),(1000,720),0,0,360,1,-1)
quai=cv2.morphologyEx(cv2.resize(tierra,(1500,1500),interpolation=cv2.INTER_NEAREST),cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(41,41)))
quai=cv2.resize(cv2.GaussianBlur(quai*255,(0,0),4),(N,N),interpolation=cv2.INTER_CUBIC)>120
quai=((quai|(tierra>0))&(bp>0)&(reg>127)).astype(np.uint8);firme=((tierra>0)|(quai>0)).astype(np.uint8)
A=np.array([2830.,3270.]);RA=185
agua=(1-firme).astype(np.uint8)
bahia=(agua>0)&(reg>127);dist=cv2.distanceTransform((~bahia).astype(np.uint8),cv2.DIST_L2,5)
# pendiente: contraste local del relieve
g=cv2.GaussianBlur(cv2.cvtColor(cv2.resize(img,(1500,1500),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2GRAY).astype(np.float32),(0,0),4)
gd=cv2.GaussianBlur(np.hypot(cv2.Sobel(g,5,1,0),cv2.Sobel(g,5,0,1)),(0,0),9);t2=cv2.resize(tierra,(1500,1500),interpolation=cv2.INTER_AREA)
llano=cv2.resize(np.clip((19-gd)/8,0,1),(N,N));yy0,xx0=np.mgrid[0:N,0:N];cerro=(xx0<2330)&(yy0>3380);llano=np.where(cerro,llano,np.maximum(llano,np.clip((980-dist)/260,0,1).astype(np.float32)));llano[(cv2.distanceTransform(1-mar,cv2.DIST_L2,3)<130)&(dist<170)]=1;del yy0,xx0,cerro
rs=cv2.GaussianBlur(cv2.resize(reg,(1500,1500)),(0,0),12);rs=cv2.resize(rs,(N,N)).astype(np.float32)/255
nz=ruido(rng,N,260)*.6+ruido(rng,N,90)*.35
dreg=cv2.distanceTransform((reg>127).astype(np.uint8),cv2.DIST_L2,5);nz2=ruido(rng,N,210);dens=(nz2>-1.75)*(dreg>8)*np.clip((dreg-95+nz*115)/70,0,1)*np.clip(llano*1.3-.1,0,1)*np.clip(1.32-dist/1250+nz*.13,0,1.1)
libre=cv2.erode(firme,np.ones((9,9),np.uint8))&(1-cv2.dilate(rio,np.ones((27,27),np.uint8)))
libre[(tierra==0)&(quai>0)&(cv2.distanceTransform(firme,cv2.DIST_L2,3)<16)]=0
pt=lambda P:np.round(np.asarray(P,float)*16).astype(np.int32)
def poly(im,P,c):cv2.fillPoly(im,[pt(P)],[float(v) for v in np.atleast_1d(c)] if im.ndim==3 else int(c),cv2.LINE_AA,SH)
def linea(im,P,w,c,cer=False):cv2.polylines(im,[pt(P)],cer,[float(v) for v in np.atleast_1d(c)] if im.ndim==3 else int(c),int(w),cv2.LINE_AA,SH)
def circ(im,p,r,c,w=-1):cv2.circle(im,tuple(int(v) for v in pt(p)),int(r*16),[float(v) for v in np.atleast_1d(c)] if im.ndim==3 else int(c),w,cv2.LINE_AA,SH)
def curva(P,n=24):
    P=np.array(P,float);Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]);o=[]
    for i in range(1,len(Q)-2):
        for t in np.linspace(0,1,n,endpoint=False):o.append(.5*((2*Q[i])+(-Q[i-1]+Q[i+1])*t+(2*Q[i-1]-5*Q[i]+4*Q[i+1]-Q[i+2])*t*t+(-Q[i-1]+3*Q[i]-3*Q[i+1]+Q[i+2])*t**3))
    return np.array(o+[P[-1]])
def mezcla(m,c,a=1.):
    """pinta color c donde la máscara m (0-255) por tramos"""
    ys=np.where(m.any(1))[0]
    for y in range(ys[0],ys[-1]+1,500):
        s=slice(y,min(y+500,N));w=(m[s].astype(np.float32)/255*a)[...,None];img[s]=(img[s]*(1-w)+(c[s] if isinstance(c,np.ndarray) and c.ndim==3 else c)*w+.5).astype(np.uint8)
def sombrea(m,a=.5,bl=1.6):
    m=cv2.GaussianBlur(m,(0,0),bl);ys=np.where(m.any(1))[0]
    for y in range(ys[0],ys[-1]+1,500):
        s=slice(y,min(y+500,N));w=m[s].astype(np.float32)/255*a;img[s]=(img[s]*(1-w[...,None]*np.float32([.72,.88,1]))).astype(np.uint8)
LUZ=np.array([-.7071,-.7071])
piedra=BGR('d8cfba')
# ---- campos de cultivo en el valle ----
sem=np.ones((N,N),np.uint8);xs=[(x+rng.uniform(-45,45),y+rng.uniform(-45,45)) for x in range(60,N,150) for y in range(60,N,125)]
for x,y in xs:
    if 0<=x<N and 0<=y<N:sem[int(y),int(x)]=0
d,lab=cv2.distanceTransformWithLabels(sem,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL);K=lab.max()+1
bor=cv2.dilate((cv2.morphologyEx(lab.astype(np.float32),cv2.MORPH_GRADIENT,np.ones((3,3)))>0).astype(np.uint8),np.ones((4,4),np.uint8))
pal=np.stack([BGR(h) for h in('8fa04a','a9a64f','c2ad5c','7b9247','b59a55','97a356','6f8a42')]);co=pal[rng.integers(0,7,K)]*rng.uniform(.9,1.08,(K,1)).astype(np.float32)
ang=rng.uniform(0,np.pi,K).astype(np.float32);yy,xx=np.mgrid[0:N,0:N].astype(np.float32);su=np.sin((xx*np.cos(ang)[lab]+yy*np.sin(ang)[lab])*2*np.pi/9)
cam=co[lab]*(1+su*.055)[...,None];cam[bor>0]=BGR('5d6f3a')
verde=np.clip((img[...,1].astype(np.float32)-img[...,0]-22)/25,0,1)
mc=np.clip((llano*1.5-.2),0,1)*np.clip(rs*1.7-.6,0,1)*verde*np.clip((dist-420)/250,0,1)*np.clip((2300-dist)/350,0,1);celda=np.bincount(lab.ravel(),mc.ravel())/np.maximum(np.bincount(lab.ravel()),1)
mc=mc*((celda+rng.uniform(-.2,.2,K))>.36)[lab]*(1-cv2.dilate(rio,np.ones((15,15),np.uint8)));mezcla((np.clip(mc,0,1)*255).astype(np.uint8),cam,.72);campos=mc>.3
del cam,su,lab,d,bor,xx,yy,verde
# ---- caminos ----
cams=[[(2900,3000),(3060,2760),(3240,2500),(3270,2100),(3300,1700),(3420,1330)],[(2600,3060),(2250,2920),(1950,2650),(1800,2480)],[(3150,3080),(3560,3010),(3900,3020),(4200,2850),(4430,2800)],[(3750,3050),(3830,3350),(3900,3650),(4020,3930)],[(3270,2300),(3560,2130),(3800,1960)],[(2250,2960),(2030,3150),(1990,3420),(2130,3680),(2330,3900)],[(3060,2760),(2760,2500),(2560,2280)]]
cm=np.zeros((N,N),np.uint8)
for c in cams:linea(cm,curva(c),17,255)
cm[firme==0]=0;mezcla(cm,BGR('8d7b57'),.8);cm[:]=0
for c in cams:linea(cm,curva(c),12,255)
cm[firme==0]=0;mezcla(cm,BGR('d9c79d'));camino=cv2.dilate(cm,np.ones((21,21),np.uint8))>0
# ---- casas en anillos alrededor de la Asamblea ----
wx=ruido(rng,N,420)*34+ruido(rng,N,150)*7;wy=ruido(rng,N,420)*34+ruido(rng,N,150)*7
def W(r,t):
    p=A+np.array([math.cos(t),math.sin(t)])*r;k=min(1,max(0,(r-330)/500));x,y=int(min(max(p[0],0),N-1)),int(min(max(p[1],0),N-1));return p+k*np.array([wx[y,x],wy[y,x]])
RES=np.zeros((N,N),np.uint8);circ(RES,A,322,1)
emb=[]
for i,t in enumerate(np.radians([-160,-134,-108,-72,-46,-20])):
    p=A+np.array([math.cos(t),math.sin(t)])*462
    emb.append((p,t));circ(RES,p,74,1)
plazas=[(np.array([3730.,2890.]),52),(np.array([2190.,2820.]),44),(np.array([3790.,3280.]),46),(np.array([2130.,3330.]),36),(np.array([3130.,2560.]),38)]
for p,r in plazas:circ(RES,p,r+10,1)
fuerte=np.array([3935.,3800.]);circ(RES,fuerte,128,1)
# almacenes de la Guardia en la orilla oeste
alm=[(int(np.where(firme[3450+dy*40,1900:2830]==0)[0][0])+1900-62-dx*76,3450+dy*40-dx*8) for dx in(0,1) for dy in range(9)]
for x,y in alm:circ(RES,(x,y),46,1)
pav=np.zeros((N,N),np.uint8);casas=[];av=[math.radians(a) for a in range(0,360,18)]
r=336;k=0
while r<2250:
    paso=2 if r<900 else 1
    for fila in(0,1):
        rr=r+fila*21+10;t=rng.uniform(0,.05)
        nb=max(6,round(2*math.pi*rr/ (138 if r<1100 else 170)));fase=rng.uniform(0,1) if r>700 else 0
        while t<2*math.pi:
            w=rng.uniform(13,21) if rng.random()<.86 else rng.uniform(24,36);dt=w/rr;tm=t+dt/2
            u=(tm*nb/(2*math.pi)+fase)%1*(2*math.pi*rr/nb);t+=dt+1.2/rr
            if u<9 or min(abs((tm-a+math.pi)%(2*math.pi)-math.pi) for a in av[::paso])*rr<11:continue
            p=W(rr,tm);x,y=int(p[0]),int(p[1])
            if not(20<x<N-20 and 20<y<N-20) or RES[y,x] or camino[y,x]:continue
            de=dens[y,x]
            if de<.12 or rng.random()>min(.97,de*1.7):continue
            q2=W(rr,tm+.004)-W(rr,tm-.004);e=q2/np.hypot(*q2);f=np.array([-e[1],e[0]]);dd=rng.uniform(15,19)
            C=[p+e*w/2*a+f*dd/2*b for a,b in((-1,-1),(1,-1),(1,1),(-1,1))]
            if any(not libre[int(min(max(c[1],0),N-1)),int(min(max(c[0],0),N-1))] for c in C):continue
            casas.append((p,e,f,w,dd,rr,de))
    r+=2*21+(11 if k%4 else 17);k+=1
print('casas',len(casas))
for p,e,f,w,dd,rr,de in casas:
    C=[p+e*(w/2+6)*a+f*(dd/2+8)*b for a,b in((-1,-1),(1,-1),(1,1),(-1,1))];poly(pav,C,255)
pav=cv2.morphologyEx(pav,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(25,25)))
for p,t in emb:circ(pav,p,86,255)
circ(pav,A,335,255)
for p,r0 in plazas:circ(pav,p,r0+14,255)
for x,y in alm:circ(pav,(x,y),52,255)
pav[(quai>0)&(tierra==0)]=255;pav[(cv2.dilate(charco,np.ones((13,13),np.uint8))>0)&(dist<260)]=255;pav[firme==0]=0;pav[cv2.dilate(rio,np.ones((9,9),np.uint8))>0]=0
gr=np.clip(1+(ruido(rng,N,5)*.03+ruido(rng,N,60)*.035),.85,1.12)[...,None]*BGR('c9bb9d')
mezcla(cv2.GaussianBlur(pav,(0,0),2.2),gr,.93);del gr
# borde de muelle
mu=np.zeros((N,N),np.uint8);cn,_=cv2.findContours(((firme>0)&((quai>0)|(tierra>0))).astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);cv2.drawContours(mu,cn,-1,255,9)
mu[(cv2.dilate(pav,np.ones((41,41),np.uint8))==0)|(bp==0)|(reg<127)]=0;sm=np.roll(mu,(7,7),(0,1));sm[firme>0]=0;sombrea(sm,.45,3);mezcla(cv2.GaussianBlur(mu,(0,0),.8),BGR('efe6d2'))
# ---- obras en el agua ----
obra=np.zeros((N,N),np.uint8);barcos=[]
def arco(R,a0,a1,w):
    P=[A+np.array([math.cos(t),math.sin(t)])*R for t in np.radians(np.linspace(a0,a1,80))];linea(obra,P,w,255);return P
seg=[(8,40),(52,82),(98,128),(140,172)]
for R,w in((430,24),(570,22),(710,20)):
    for a0,a1 in seg:
        if a0 in(8,140) and R==710:continue
        if a0==8 and R==570:a0,a1=12,38
        if a0==140 and R==570:continue
        if R==710:a0,a1=a0+3,a1-3
        arco(R,a0,a1,w)
        for t in np.arange(a0+4,a1-3,1450/R/1.0*3.2*.95):
            if rng.random()<.72:barcos.append((A+np.array([math.cos(math.radians(t)),math.sin(math.radians(t))])*(R+27),math.radians(t+90),rng.uniform(46,66),'vela'))
for a in(24,67,113,156):linea(obra,[A+np.array([math.cos(math.radians(a)),math.sin(math.radians(a))])*s for s in(280,712 if a in(67,113) else (440 if a==156 else 572))],20,255)
circ(obra,A,300,255)
for a in(24,67,113,156):
    for R in((430,570,710) if a in(67,113) else ((430,) if a==156 else (430,570))):circ(obra,A+np.array([math.cos(math.radians(a)),math.sin(math.radians(a))])*R,24,255)
# muelles rectos: Guardia (oeste) y mercantes (este)
def muelle(p,ang,L,w=18,tipos=('vela',)):
    e=np.array([math.cos(ang),math.sin(ang)]);f=np.array([-e[1],e[0]]);p=np.array(p,float);linea(obra,[p-e*40,p+e*L],w,255);s=50
    while s<L-20:
        for sd in(-1,1):
            if rng.random()<.62:
                k=tipos[rng.integers(len(tipos))];ln={'vela':rng.uniform(48,72),'crucero':rng.uniform(84,104),'sub':rng.uniform(60,74),'bote':22}[k];barcos.append((p+e*(s+ln*.2)+f*sd*(w/2+13),ang+(math.pi if rng.random()<.5 else 0),ln,k))
        s+=88
orO=lambda y:np.where(firme[y,1900:2830]==0)[0][0]+1900
orE=lambda y:np.where(firme[y,2900:4100]>0)[0][0]+2900
for y in(3700,3830,3960):muelle((orO(y),y),math.radians(6),215 if y<3900 else 180,20,('crucero','sub','vela','crucero'))
for y in(3480,3570,3660,3750):muelle((orE(y),y),math.radians(178),150,14,('vela','vela','bote'))
rompe=[curva([(orO(4180),4180),(2760,4260),(2930,4330),(3040,4330)]),curva([(orE(3900)+10,3900),(3480,4030),(3380,4170),(3300,4260)])]
for c in rompe:linea(obra,c,30,255)
tierra_obra=obra.copy();obra[(firme>0)]=0
so=np.roll(cv2.dilate(obra,np.ones((3,3),np.uint8)),(9,9),(0,1));so[(firme>0)|(obra>0)]=0;sombrea(so,.5,2.5)
mezcla(obra,BGR('ded5c0'));bd=cv2.morphologyEx(obra,cv2.MORPH_GRADIENT,np.ones((5,5),np.uint8));mezcla(bd,BGR('a89c84'),.6)
# rocas de los rompeolas
for c in rompe:
    for p in c[::1]:
        for _ in range(2):
            o=p+rng.normal(0,13,2);x,y=int(o[0]),int(o[1])
            if firme[y,x]==0:circ(img,o,rng.uniform(3,6.5),BGR('9c917e')*rng.uniform(.75,1.2))
# ---- árboles ----
def arbol(p,r):
    circ(arS,p+np.array([r*.6,r*.6]),r,255);arb.append((p,r))
arS=np.zeros((N,N),np.uint8);arb=[];oc=np.zeros((N,N),np.uint8)
for p,e,f,w,dd,_,_ in casas:poly(oc,[p+e*(w/2+2)*a+f*(dd/2+2)*b for a,b in((-1,-1),(1,-1),(1,1),(-1,1))],255)
for _ in range(42000):
    x,y=rng.integers(1200,4600),rng.integers(1000,4400)
    if not libre[y,x] or oc[y,x] or RES[y,x] or cm[y,x] or reg[y,x]<127:continue
    if pav[y,x]>0:pr=.05 if dens[y,x]>.5 else .22
    else:pr=.30*min(1,dens[y,x]*3+.12) if not campos[y,x] else .02
    if rng.random()<pr:arbol(np.array([x,y],float),rng.uniform(3.5,7))
sombrea(arS,.42,1.3)
for p,r0 in arb:
    c=BGR(('3f5a2c','4c6a33','5a7539','36502c')[rng.integers(4)]);circ(img,p,r0,c*.82);circ(img,p-r0*.22,r0*.66,c*1.12)
# ---- dibujo de casas ----
sb=np.zeros((N,N),np.uint8)
def cubo(p,e,f,w,dd,h):
    C=np.array([p+e*w/2*a+f*dd/2*b for a,b in((-1,-1),(1,-1),(1,1),(-1,1))]);H=cv2.convexHull(np.vstack([C,C+h]).astype(np.float32))[:,0];poly(sb,H,255);return C
Hs=[]
for c in casas:Hs.append((cubo(*c[:5],rng.uniform(5,9)*(1.35 if c[5]<800 else 1)),c))
def tono(c,k):return np.clip(c*k,0,255)
def tejado(C,p,e,f,w,dd,c,plano=False):
    if plano:poly(img,C,tono(c,.86));poly(img,p+(C-p)*.8,c);return
    if w<dd:e,f,w,dd=f,e,dd,w
    a,b=p-e*w/2,p+e*w/2
    for s in(-1,1):poly(img,[a,b,b+f*s*dd/2,a+f*s*dd/2],tono(c,1+.24*float(np.dot(f*s,LUZ))))
    linea(img,[a,b],1,tono(c,1.12))
teja=[BGR(h) for h in('b5623e','c0714a','a9573a','c98258','b96a45')];claro=[BGR(h) for h in('ece4d3','e2d8c3','f3ecdd','d9ceb6')];otro=[BGR(h) for h in('6f8794','7d6a57','8b9aa0')]
sombrea(sb,.5,1.1)
for C,(p,e,f,w,dd,rr,de) in Hs:
    u=rng.random();bl=.6 if rr<720 else .3
    if u<bl:tejado(C,p,e,f,w,dd,claro[rng.integers(4)]*rng.uniform(.94,1.03),rng.random()<.55)
    elif u<.93:tejado(C,p,e,f,w,dd,teja[rng.integers(5)]*rng.uniform(.9,1.1))
    else:tejado(C,p,e,f,w,dd,otro[rng.integers(3)]*rng.uniform(.95,1.1))
# ---- edificios singulares ----
def bloque(p,e,w,dd,h,c,plano=False):
    f=np.array([-e[1],e[0]]);sb[:]=0;C=cubo(p,e,f,w,dd,h);y0,y1=max(int(p[1]-200),0),int(p[1]+200);m=cv2.GaussianBlur(sb[y0:y1],(0,0),1.6).astype(np.float32)/255*.5;img[y0:y1]=(img[y0:y1]*(1-m[...,None])).astype(np.uint8);tejado(C,p,e,f,w,dd,c,plano)
for x,y in alm:bloque(np.array([x,y],float),np.array([math.cos(.12),math.sin(.12)]),66,25,12,BGR(('8f9ba3','9aa5ab','7f8d96')[int(rng.integers(3))]))
for (p,t),h in zip(emb,('9a3c3a','2f6f73','c69a3f','4d5a94','8a5a9a','5d7f46')):
    circ(img,p,70,BGR('6f8a4a'));circ(img,p,70,BGR('e8dfca'),3)
    u=np.array([math.cos(t),math.sin(t)]);v=np.array([-u[1],u[0]])
    for q3,ee,w,dd in((p+u*26,v,92,26),(p-v*36-u*8,u,50,22),(p+v*36-u*8,u,50,22)):bloque(q3,ee,w,dd,11,BGR('f1eadb'),True)
    bloque(p+u*26,v,34,34,18,BGR(h),True);circ(img,p-u*18,9,BGR('6fb6c4'));circ(img,p-u*18,9,BGR('efe6d2'),2)
for p,r0 in plazas:
    circ(img,p,r0,BGR('e4dac4'));circ(img,p,r0*.72,BGR('d2c6ab'),2);circ(img,p,8,BGR('5fa9ba'));circ(img,p,9,BGR('f6f0e2'),2)
    for a in np.linspace(0,6.283,14)[:-1]:o=p+np.array([math.cos(a),math.sin(a)])*r0*.88;circ(img,o,5,BGR('4c6a33'))
# fuerte estrellado
def estrella(p,R,r1,n=5,g=.3):return [p+np.array([math.cos(g+i*math.pi/n),math.sin(g+i*math.pi/n)])*(R if i%2==0 else r1) for i in range(2*n)]
sb[:]=0;poly(sb,np.array(estrella(fuerte,122,80))+12,255);sombrea(sb,.5,3)
poly(img,estrella(fuerte,122,80),BGR('b7ab93'));poly(img,estrella(fuerte,108,70),BGR('cfc3aa'));poly(img,estrella(fuerte,88,58),BGR('8f9a5c'));circ(img,fuerte,46,BGR('d8cdb6'))
for a in range(4):t=a*math.pi/2+.3;bloque(fuerte+np.array([math.cos(t),math.sin(t)])*31,np.array([-math.sin(t),math.cos(t)]),40,14,9,teja[a])
# ---- la Asamblea ----
def anillo(R1,R2,cf,n=240):
    for i in range(n):
        a,b=i*2*math.pi/n,(i+1.05)*2*math.pi/n;m=(a+b)/2;d1=np.array([math.cos(a),math.sin(a)]);d2=np.array([math.cos(b),math.sin(b)]);poly(img,[A+d1*R1,A+d2*R1,A+d2*R2,A+d1*R2],np.clip(cf(m,i),0,255))
luz=lambda m:float(np.dot([math.cos(m),math.sin(m)],LUZ))
circ(img,A,300,BGR('e9e1cf'));
for R in(292,262,232):circ(img,A,R,BGR('c3b698'),3)
for i in range(48):a=i*math.pi/24;u=np.array([math.cos(a),math.sin(a)]);linea(img,[A+u*205,A+u*298],2,BGR('cfc3a8'))
for i in range(24):a=(i+.5)*math.pi/12;circ(img,A+np.array([math.cos(a),math.sin(a)])*277,8,BGR('4c6a33'));circ(img,A+np.array([math.cos(a)-.007,math.sin(a)-.007])*277,5,BGR('66853f'))
sb[:]=0
for h in range(0,30,3):circ(sb,A+h,RA,255)
sombrea(sb,.52,4)
bl=BGR('f6f1e4');br=BGR('b9823a')
anillo(168,RA,lambda m,i:bl*(1+.13*luz(m))*(.90 if i%4==0 else 1))
anillo(128,168,lambda m,i:br*(1.05+.42*luz(m))*(.84 if i%10==0 else 1))
circ(img,A,168,BGR('8a5d25'),2);circ(img,A,RA,BGR('cbbfa6'),2)
anillo(122,129,lambda m,i:bl*(1-.1*luz(m)))
for j,R in enumerate(range(122,62,-10)):anillo(R-10,R,lambda m,i:BGR('ddd2ba')*(.98-.20*luz(m)-.02*j)*(.86 if i%20==0 else 1));circ(img,A,R-10,BGR('b7aa8c'),1)
circ(img,A,62,BGR('eee6d3'));circ(img,A,52,BGR('2f7f92'));circ(img,A,52,br,4)
P=[A+np.array([math.cos(i*math.pi/6-math.pi/2),math.sin(i*math.pi/6-math.pi/2)])*(46 if i%2==0 else 17) for i in range(12)];poly(img,P,BGR('f1e2b4'));circ(img,A,13,br*1.15)
for i in range(6):
    a=math.radians(i*60+30);o=A+np.array([math.cos(a),math.sin(a)])*178;sb[:]=0;circ(sb,o+8,15,255);circ(img,o,16,bl);circ(img,o,11,br*1.05);circ(img,o-3,5,br*1.45)
# ---- faros ----
faros=[rompe[0][-1],rompe[1][-1],A+np.array([math.cos(math.radians(67)),math.sin(math.radians(67))])*710,A+np.array([math.cos(math.radians(113)),math.sin(math.radians(113))])*710,np.array([4080.,4035.])]
hal=np.zeros((N,N),np.uint8)
for f0 in faros:circ(hal,f0,40,150)
mezcla(cv2.GaussianBlur(hal,(0,0),16),BGR('9ff2f5'),.75)
for f0 in faros:
    sb[:]=0;linea(sb,[f0,f0+34],15,255);sombrea(sb,.5,2)
    circ(img,f0,24,BGR('d5cab3'));circ(img,f0,24,BGR('a3967c'),2);circ(img,f0,15,BGR('fbf7ec'));circ(img,f0,9.5,BGR('b9823a'));circ(img,f0,6.5,BGR('b8fbff'));circ(img,f0,3,BGR('ffffff'))
# ---- barcos ----
def barco(p,a,L0,k,estela=False):
    e=np.array([math.cos(a),math.sin(a)]);f=np.array([-e[1],e[0]]);an={'vela':.27,'crucero':.2,'sub':.15,'bote':.34}[k]*L0
    casco=[(-.5,-.32),(-.38,-.5),(.12,-.5),(.36,-.3),(.5,0),(.36,.3),(.12,.5),(-.38,.5),(-.5,.32)];P=lambda s:np.array([p+e*x*L0*s+f*y*an*s for x,y in casco])
    x,y=int(p[0]),int(p[1])
    if firme[y,x] or obra[y,x]:return
    if estela:
        for s in(-1,1):linea(img,[p-e*L0*.4+f*s*an*.3,p-e*L0*1.7+f*s*an*1.5],2,BGR('a9dfe0'))
        for z in np.linspace(.5,1.5,7):circ(img,p-e*L0*z,an*.28*(1.7-z*.7),BGR('8fd3d6'))
    poly(sS,P(1)+6,255)
    y0,y1=int(p[1]-L0),int(p[1]+L0);m=cv2.GaussianBlur(sS[y0:y1],(0,0),2).astype(np.float32)/255*.45;img[y0:y1]=(img[y0:y1]*(1-m[...,None])).astype(np.uint8);sS[y0:y1]=0
    if k=='vela':
        poly(img,P(1),BGR('5b3d25'));poly(img,P(.8),BGR('b48a58'))
        for z,w in((-.27,1.7),(0,2.2),(.24,1.8)):
            c=p+e*z*L0;Q=[c+f*an*w*.5*u+e*L0*(.06*(1-u*u)) for u in np.linspace(-1,1,9)]+[c+f*an*w*.5*u-e*L0*.035 for u in np.linspace(1,-1,9)];poly(img,Q,BGR('f7f2e4'));linea(img,Q[9:],1,BGR('b9ad93'))
    elif k=='crucero':
        poly(img,P(1),BGR('8d9aa3'));poly(img,P(.84),BGR('e6eaeb'))
        poly(img,[p+e*x*L0+f*y*an for x,y in((-.25,-.27),(.16,-.27),(.22,0),(.16,.27),(-.25,.27))],BGR('b9c4ca'));circ(img,p-e*L0*.05,an*.2,BGR('b9823a'));circ(img,p+e*L0*.3,an*.14,BGR('6c7880'))
    elif k=='sub':poly(img,P(1),BGR('26343c'));poly(img,P(.62),BGR('435660'));circ(img,p+e*L0*.08,an*.3,BGR('18242b'));circ(img,p+e*L0*.08,2,BGR('9ff2f5'))
    else:poly(img,P(1),BGR('7a5532'));poly(img,P(.65),BGR('d9b984'))
sS=np.zeros((N,N),np.uint8)
for b in barcos:barco(*b)
for x,y,a,L0,k in((3180,4560,-105,84,'vela'),(3420,4760,-120,100,'vela'),(2840,4640,70,108,'crucero'),(3090,4120,-95,70,'vela'),(2640,4000,160,96,'crucero'),(3360,3830,35,64,'vela'),(3950,4600,-150,92,'vela'),(2560,3760,20,26,'bote'),(3260,3960,-60,26,'bote'),(2950,4180,100,24,'bote'),(3440,3420,200,24,'bote'),(2400,4900,-60,78,'sub'),(4500,4300,170,96,'vela')):barco(np.array([x,y],float),math.radians(a),L0,k,True)
# integrar el color con el resto del mapa
ori=cv2.imread('/tmp/ciu/base.png');dif=(np.abs(img.astype(np.int16)-ori).max(2)>3).astype(np.uint8)*255;dif=cv2.GaussianBlur(dif,(0,0),1.5)
gris=img.mean(2,keepdims=True);w=(dif.astype(np.float32)/255)[...,None];img=np.clip(img*(1-w)+((img*.88+gris*.12)*.95)*w,0,255).astype(np.uint8)
cv2.imwrite('/tmp/ciu/ciudad.png',img,[cv2.IMWRITE_PNG_COMPRESSION,1])
cv2.imwrite('/tmp/ciu/v1.png',cv2.resize(img[900:4900,1200:5200],(1600,1600),interpolation=cv2.INTER_AREA));cv2.imwrite('/tmp/ciu/v2.png',img[2560:3960,2150:3750])
