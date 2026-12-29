# Dibuja el Cónclave habitado. Unidad "c": 8 por píxel del mapa original de 8000. Origen en (X0,Y0).
import cv2,numpy as np,math,sys
sys.path.insert(0,'/home/claude/nostos/herramientas')
from detallar import ruido,detallar
X0,Y0,SO=2560,2675,2640;C=SO*8;G=4;NG=C//G
rng=np.random.default_rng(21);ori=cv2.imread('/home/claude/nostos/originales/Superficie_4_Conclave.jpg')
m2c=lambda P:(np.array(P,float)*4.14079-[X0,Y0])*8
BGR=lambda h:np.array([int(h[i:i+2],16) for i in(4,2,0)],np.float32)
gi=lambda p:(min(max(int(p[1]/G),0),NG-1),min(max(int(p[0]/G),0),NG-1))
# ---------- análisis del terreno en rejilla ----------
b=cv2.resize(ori[Y0:Y0+SO,X0:X0+SO],(NG,NG),interpolation=cv2.INTER_CUBIC);q=b.astype(np.int16)
azul=((q[...,0]-q[...,2]>=26)).astype(np.uint8)
n,l,st,_=cv2.connectedComponentsWithStats(cv2.morphologyEx(azul,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(17,17))));mar=(l==1+st[1:,4].argmax()).astype(np.uint8);mar=cv2.dilate(mar,np.ones((5,5),np.uint8))&azul
rio=azul&(1-cv2.dilate(mar,np.ones((7,7),np.uint8)));n,l,st,_=cv2.connectedComponentsWithStats(rio);ok=st[:,4]>900;ok[0]=False;rio=ok[l].astype(np.uint8);tierra=1-mar
bah=np.zeros((NG,NG),np.uint8);cv2.fillPoly(bah,[np.int32(m2c([(842,965),(1000,935),(1100,930),(1172,985),(1165,1100),(1120,1125),(990,1080),(895,1110),(845,1108)])/G)],1)
sua=cv2.GaussianBlur(cv2.morphologyEx(cv2.resize(tierra,(NG//2,NG//2),interpolation=cv2.INTER_AREA),cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(31,31)))*255,(0,0),4)
quai=((cv2.resize(sua,(NG,NG))>125)&(cv2.GaussianBlur(bah*255,(0,0),3)>127)&(np.mgrid[0:NG,0:NG][1]*G<m2c([(932,0)])[0,0])&(cv2.dilate(bah,np.ones((3,3)))>0)).astype(np.uint8)
char=(azul>0)&(mar==0)&(rio==0)&(cv2.dilate(bah,np.ones((25,25),np.uint8))>0);quai[char]=1;tierra[char]=0
firme=((tierra>0)|(quai>0)).astype(np.uint8);agua=1-firme
dmar=cv2.distanceTransform(firme,cv2.DIST_L2,5)*G;dtier=cv2.distanceTransform(agua,cv2.DIST_L2,5)*G
dbah=cv2.distanceTransform(1-(agua&bah),cv2.DIST_L2,5)*G
lum=cv2.GaussianBlur(cv2.cvtColor(b,cv2.COLOR_BGR2GRAY).astype(np.float32),(0,0),7);gd=cv2.GaussianBlur(np.hypot(cv2.Sobel(lum,5,1,0),cv2.Sobel(lum,5,0,1)),(0,0),14)
llano=np.clip((11-gd)/6,0,1);verde=cv2.GaussianBlur(np.clip((q[...,1]-np.maximum(q[...,0],0)-20)/30,0,1).astype(np.float32),(0,0),4)*(q[...,1]>q[...,2]*.86);del q,l
nz=ruido(rng,NG,90)*.6+ruido(rng,NG,30)*.4
FN=2;occ=np.zeros((C//FN,C//FN),np.uint8)
def curva(P,n=20):
    P=np.array(P,float);Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]);o=[]
    for i in range(1,len(Q)-2):
        for t in np.linspace(0,1,n,endpoint=False):o.append(.5*((2*Q[i])+(-Q[i-1]+Q[i+1])*t+(2*Q[i-1]-5*Q[i]+4*Q[i+1]-Q[i+2])*t*t+(-Q[i-1]+3*Q[i]-3*Q[i+1]+Q[i+2])*t**3))
    return np.array(o+[P[-1]])
def paso(P,d):
    s=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];t=np.arange(0,s[-1],d);return np.c_[np.interp(t,s,P[:,0]),np.interp(t,s,P[:,1])]
A=np.array([(3702-X0)*8,(4112-Y0)*8],float)
VIAS=[curva(m2c(p)) for p in(
 [(897,981),(880,983),(858,993),(846,1015),(847,1045),(858,1070),(848,1105),(836,1140),(806,1158),(775,1152),(745,1140),(722,1134),(704,1143),(698,1163),(686,1181)],
 [(897,978),(905,955),(912,930),(935,908),(958,893),(940,872),(962,858),(992,850),(975,828),(984,812),(976,790),(990,762)],
 [(903,975),(925,968),(950,968),(975,990),(1003,983),(1035,960),(1070,942),(1105,950),(1140,968),(1172,990),(1185,1020),(1172,1050),(1160,1075),(1152,1096)],
 [(905,955),(870,950),(838,962),(803,980),(775,1005),(778,1040),(768,1075),(778,1112),(806,1158)],
 [(992,850),(1025,868),(1062,880),(1100,888),(1140,915),(1178,948),(1205,985),(1212,1030),(1203,1075),(1190,1105),(1168,1108),(1153,1102)],
 [(838,962),(850,925),(882,905),(912,930)],[(1062,880),(1055,910),(1070,942)])]
VIAS=[v+np.c_[np.sin(np.arange(len(v))*.31+i)*22,np.cos(np.arange(len(v))*.27+i*2)*22]*np.clip(np.minimum(np.arange(len(v)),np.arange(len(v))[::-1])/12,0,1)[:,None] for i,v in enumerate(VIAS)]
def omarca(P,v=1):cv2.fillPoly(occ,[np.int32(np.round(np.array(P)/FN))],v)
def ocirc(p,r):cv2.circle(occ,tuple(int(v/FN) for v in p),int(r/FN),1,-1)
for v in VIAS:cv2.polylines(occ,[np.int32(v/FN)],False,1,int(20/FN))
occ|=cv2.dilate(cv2.resize(((rio>0)|(agua>0)).astype(np.uint8),(C//FN,C//FN),interpolation=cv2.INTER_NEAREST),np.ones((9,9),np.uint8))
RA=185;QA=.62;ocirc(A,318*QA);emb=[]
for t in ():p=A+np.array([math.cos(t),math.sin(t)])*455;emb.append((p,t));ocirc(p,76)
BAST=m2c([(1149,1103)])[0];FARO=m2c([(683,1184)])[0];BAL=m2c([(866,1074)])[0]
def cercatierra(p,d):
    ys,xs=np.where(dmar>d);i=((xs*G-p[0])**2+(ys*G-p[1])**2).argmin();return np.array([xs[i]*G,ys[i]*G],float)
BAST=cercatierra(BAST,190);FARO=cercatierra(FARO,90);ocirc(BAST,300);ocirc(FARO,110)
casas=[]
def casa(p,e,w,d,k):
    """intenta poner una casa; k: 0 centro, 1 pueblo, 2 rural"""
    f=np.array([-e[1],e[0]]);Q=[p+e*w/2*a+f*d/2*b for a,b in((-1,-1),(1,-1),(1,1),(-1,1))]
    if min(p)<30 or max(p)>C-30 or any(occ[int(x[1]/FN),int(x[0]/FN)] for x in Q+[p]+[p+e*w/4,p-e*w/4]):return False
    omarca([p+e*(w/2+.5)*a+f*(d/2+1)*b for a,b in((-1,-1),(1,-1),(1,1),(-1,1))]);casas.append((p,e,f,w,d,rng.uniform(5,9)*(1.3 if k==0 else 1),k));return True
def fila(P,d,pr,k,salto=0):
    """casas a un lado y otro de una línea, a distancia d"""
    for sd in((-1,1) if d else(1,)):
        i=0;s=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];t=rng.uniform(0,20)
        while t<s[-1]-6:
            w=rng.uniform(13,21) if rng.random()<.88 else rng.uniform(24,34);a=np.array([np.interp(t+z,s,P[:,j]) for z in(0,w) for j in(0,1)]).reshape(2,2);v=a[1]-a[0];nn=np.hypot(*v);t+=w+1.3
            if nn<4:continue
            e=v/nn;f=np.array([-e[1],e[0]]);p=a.mean(0)+f*sd*d;j=gi(p)
            if salto and (t//salto)%2==1 and rng.random()<.5:continue
            if rng.random()<pr(p,j):casa(p,e,w,rng.uniform(14,18),k)
def acum(p,q,r):return math.exp(-((p[0]-q[0])**2+(p[1]-q[1])**2)/(2*r*r))
MAR=A;ALT=m2c([(984,826)])[0];VAL=m2c([(916,926)])[0];ESTE=m2c([(1075,945)])[0];SO1=m2c([(806,1150)])[0];OES=m2c([(785,1000)])[0];SE=m2c([(1190,1050)])[0];NE=m2c([(1130,908)])[0]
def urb(p):return max(1.15*acum(p,MAR+[0,-170],400),1.05*acum(p,BAL+[-20,-90],290),.62*acum(p,m2c([(851,1022)])[0],230),.5*acum(p,ESTE,170))
# 1) hileras paralelas a la orilla de la bahía
ds=cv2.GaussianBlur(dbah,(0,0),9);ds[firme==0]=0
for nivel in list(range(46,560,1)):
    if (nivel-46)%62 not in(0,21):continue
    cn,_=cv2.findContours((ds>nivel).astype(np.uint8),cv2.RETR_LIST,cv2.CHAIN_APPROX_NONE)
    for c in cn:
        if len(c)<60:continue
        P=cv2.GaussianBlur(c[:,0].astype(np.float32),(1,31),7)*G;fila(P.astype(float),0,lambda p,j:0 if not(bah[j] or dbah[j]<900) else min(.96,1.85*urb(p)-.2-nivel/2600+nz[j]*.10)*(llano[j]*.6+.4),0 if nivel<330 else 1)
# 2) a lo largo de los caminos
def prc(p,j):return (.018+.6*max(acum(p,ALT,190),acum(p,VAL,210),.8*acum(p,ESTE,170),.7*acum(p,SO1,130),.45*acum(p,OES,120),.7*acum(p,MAR,420)))*(1 if gd[j]<13 else .45)
for d in(21,42):
    for v in VIAS:fila(v,d,lambda p,j:prc(p,j)*(1 if d<30 else .75),1)
# 3) barrios con callejas
for c0,R,pr in((ALT,225,.72),(VAL,240,.7),(ESTE,140,.6),(SO1,110,.6)):
    r=40;w1=rng.uniform(0,6)
    while r<R:
        a=np.linspace(0,2*np.pi,90);P=c0+np.c_[np.cos(a)*(1+.18*np.sin(2*a+w1)),np.sin(a)*(.72+.12*np.cos(3*a+w1))]*r;fila(P,0,lambda p,j:pr*(1.15-r/R)*(1 if gd[j]<14 else .5)+nz[j]*.08,1);r+=21 if rng.random()<.5 else 36
# 4) casas de campo
for _ in range(140):
    p=rng.uniform(600,C-600,2);j=gi(p)
    if firme[j] and dmar[j]>120 and verde[j]>.4 and rng.random()<llano[j]*.5:a=rng.uniform(0,3.14);casa(p,np.array([math.cos(a),math.sin(a)]),rng.uniform(14,22),15,2)
print('casas',len(casas))
P0=np.array([c[0] for c in casas]);den=np.zeros((NG,NG),np.float32);np.add.at(den,((P0[:,1]/G).astype(int),(P0[:,0]/G).astype(int)),1);den=cv2.GaussianBlur(den,(0,0),14)*14*14*6.28/12
# ---------- terrazas: curvas de nivel de una altura aproximada ----------
alt=cv2.GaussianBlur(dmar,(0,0),16)+cv2.resize(ruido(rng,NG,190),(NG,NG))*120+cv2.GaussianBlur(lum,(0,0),10)*3
zt=np.clip(verde*1.6-.35,0,1)*np.clip((dmar-110)/80,0,1)*np.clip((nz+ruido(rng,NG,130)*.8+.55)*1.6,0,1)*np.clip((17-gd)/6,0,1)*(1-np.clip(den*1.6,0,1));zt=cv2.GaussianBlur(zt.astype(np.float32),(0,0),5)
rz=ruido(rng,NG,26);tono=ruido(rng,NG,60)
arboles=[]
for _ in range(34000):
    p=rng.uniform(300,C-300,2);j=gi(p)
    if firme[j] and dmar[j]>26 and not occ[int(p[1]/FN),int(p[0]/FN)] and rng.random()<(.10+.5*np.clip(verde[j],0,1)*(nz[j]>-.1)+.35*min(1,den[j]))*(.35 if zt[j]>.4 else 1):arboles.append((p,rng.uniform(4,8.5)))
arr=[]
# arrecifes en aguas bajas
ar=np.exp(-((dtier-150)/75)**2)*np.clip((ruido(rng,NG,60)+ruido(rng,NG,14)*.8+ruido(rng,NG,5)*.5-.75)*1.3,0,1)*(1-cv2.GaussianBlur(cv2.dilate(bah,np.ones((61,61),np.uint8)).astype(np.float32),(0,0),30))*agua
# ---------- muelles ----------
orilla=lambda p,a:next((p+np.array([math.cos(a),math.sin(a)])*s for s in range(0,2600,4) if not firme[gi(p+np.array([math.cos(a),math.sin(a)])*s)]),p)
MUE=[];BAR=[]
def pol(a,r):return A+np.array([math.cos(math.radians(a)),math.sin(math.radians(a))])*r*QA
for a,R in((28,430),(66,570),(114,570),(152,430)):MUE.append(([pol(a,280),pol(a,R)],14))
for R,sg in((430,((14,42),(52,82),(98,128),(138,166))),(570,((55,79),(101,125)))):
    for a0,a1 in sg:
        MUE.append(([pol(a,R) for a in np.linspace(a0,a1,40)],15))
        for a in np.arange(a0+4,a1-3,118/R*57.3):
            if rng.random()<.5:BAR.append((pol(a,R+36),math.radians(a+90),rng.uniform(46,64),'vela'))
def muelle(p,ang,L,w,tipos):
    e=np.array([math.cos(ang),math.sin(ang)]);f=np.array([-e[1],e[0]]);p=orilla(np.array(p,float),ang);MUE.append(([p-e*40,p+e*L],w));s=45
    while s<L-20:
        for sd in(-1,1):
            if rng.random()<.7:k=tipos[rng.integers(len(tipos))];ln={'vela':60,'crucero':94,'sub':66,'bote':22}[k]*rng.uniform(.88,1.12);BAR.append((p+e*(s+ln*.2)+f*sd*(w/2+13),ang+(math.pi if rng.random()<.5 else 0),ln,k))
        s+=90
for y,t in((1034,('vela','vela')),(1064,('vela','crucero')),(1075,('crucero','sub')),(1086,('crucero','vela'))):muelle(m2c([(846,y)])[0],math.radians(4),190,18,t)
for x in(921,931):muelle(m2c([(x,985)])[0],math.radians(95),130,14,('vela','bote'))
ROM=[];o=orilla(m2c([(850,1092)])[0],0.05);ROM.append(curva([o-[30,0],o+[190,60],o+[400,40],o+[560,-70],o+[620,-220]]))
for x,y,a,L0,k in((905,1035,-80,80,'vela'),(912,1085,-95,96,'vela'),(893,1060,200,96,'crucero'),(1050,1050,170,100,'vela'),(980,1150,-60,108,'crucero'),(1040,1130,200,84,'vela'),(880,1160,-50,78,'sub'),(925,1050,20,26,'bote'),(700,1050,30,96,'vela'),(1240,870,120,96,'vela'),(850,820,-60,100,'vela'),(1080,740,150,96,'vela'),(720,1230,10,96,'vela')):BAR.append((m2c([(x,y)])[0],math.radians(a),L0,k,1))
teja=[BGR(h) for h in('b5623e','c0714a','a9573a','c98258','b96a45')];claro=[BGR(h) for h in('ece4d3','e2d8c3','f3ecdd','d9ceb6')];otro=[BGR(h) for h in('6f8794','7d6a57','8b9aa0')]
col=[]
for c in casas:
    u=rng.random();bl=(.5,.28,.2)[c[6]];col.append((claro[rng.integers(4)]*rng.uniform(.94,1.03),rng.random()<.5) if u<bl else (teja[rng.integers(5)]*rng.uniform(.88,1.1),False) if u<.94 else (otro[rng.integers(3)]*1.,False))
rocas=[(p+rng.normal(0,13,2),rng.uniform(3,7),rng.uniform(.75,1.2)) for r in ROM for p in r for _ in range(2)]
LUZ=np.array([-.7071,-.7071])
# ---------- dibujo de un recuadro ----------
def dibuja(ox,oy,S,N,sal):
    """(ox,oy) esquina y S lado, en píxeles del mapa original; N tamaño de salida"""
    s=N/(S*8);off=np.array([(ox-X0)*8,(oy-Y0)*8],float);L=S*8
    img=detallar(cv2.resize(ori[oy:oy+S,ox:ox+S],(N,N),interpolation=cv2.INTER_CUBIC),44);base=img.copy()
    dentro=lambda p,r=150:-r<p[0]-off[0]<L+r and -r<p[1]-off[1]<L+r
    ZA=[1.];pt=lambda P:np.round(((np.asarray(P,float) if ZA[0]==1 else A+(np.asarray(P,float)-A)*ZA[0])-off)*s*16).astype(np.int32)
    def poly(im,P,c):cv2.fillPoly(im,[pt(P)],[float(v) for v in np.atleast_1d(np.clip(c,0,255))] if im.ndim==3 else int(c),cv2.LINE_AA,4)
    def linea(im,P,w,c):
        cv2.polylines(im,[pt(P)],False,[float(v) for v in np.atleast_1d(np.clip(c,0,255))] if im.ndim==3 else int(c),max(1,int(round(w*s*ZA[0]))),cv2.LINE_AA,4)
    def circ(im,p,r,c,w=-1):
        if dentro(p,r):cv2.circle(im,tuple(int(v) for v in pt(p)),max(24,int(r*s*ZA[0]*16)),[float(v) for v in np.atleast_1d(np.clip(c,0,255))] if im.ndim==3 else int(c),w if w<0 else max(1,int(round(w*s*ZA[0]))),cv2.LINE_AA,4)
    M=np.float32([[1/(G*s),0,off[0]/G],[0,1/(G*s),off[1]/G]]);sube=lambda g:cv2.warpAffine(g.astype(np.float32),M,(N,N),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REPLICATE)
    def mezcla(m,c,a=1.,img=img):
        for y in range(0,N,400):
            t=slice(y,y+400)
            if m[t].any():w=(m[t].astype(np.float32)/255*a)[...,None];img[t]=(img[t]*(1-w)+(c[t] if getattr(c,'ndim',1)==3 else c)*w+.5).astype(np.uint8)
    gb=lambda m,k:cv2.GaussianBlur(m,(0,0),max(.35,k*s))
    def sombrea(m,a=.5,bl=1.6):m=gb(m,bl);mezcla(m,BGR('0e0d10'),a)
    K=lambda k:np.ones((max(1,int(round(k*s)))|1,)*2,np.uint8);nuevo=lambda:np.zeros((N,N),np.uint8)
    fi=sube(firme*255.);tie=(fi>127)
    # arrecifes
    mezcla((np.clip(sube(ar),0,1)*255).astype(np.uint8),BGR('d98d80'),.62)
    # terrazas
    h=sube(alt+rz*5)
    paso_t=30;fr=(h/paso_t)%1;t=np.clip(sube(zt),0,1)*(cv2.erode(tie.astype(np.uint8),K(9))>0);franja=np.floor(h/paso_t).astype(np.int32)%7;del h
    pal=np.stack([BGR(x) for x in('9aa653','b1ab58','8b9c49','bfae62','a3ab5a','84964a','aca050')]);tn=np.clip(1+sube(tono)*.05,.85,1.15)
    # se conserva la luz del relieve original
    lz=cv2.GaussianBlur(cv2.cvtColor(img,cv2.COLOR_BGR2GRAY),(0,0),max(1,14*s)).astype(np.float32)/118
    for y in range(0,N,400):
        z=slice(y,y+400);c=pal[franja[z]]*(np.clip(lz[z],.45,1.35)*tn[z]*(1-.38*np.clip((fr[z]-.80)/.08,0,1)+.13*np.clip((.14-fr[z])/.1,0,1)))[...,None];w=(t[z]*.62)[...,None];img[z]=np.clip(img[z]*(1-w)+c*w,0,255).astype(np.uint8)
    del fr,franja,lz,tn,t
    # caminos
    m=nuevo()
    for v in VIAS:linea(m,v,17,255)
    m[~tie]=0;mezcla(m,BGR('6b5b3c'),.8);m[:]=0
    for v in VIAS:linea(m,v,11.5,255)
    m[~tie]=0;mezcla(m,BGR('dccba4'),.95)
    # suelo urbano
    pav=nuevo()
    for c in casas:
        if dentro(c[0]) and c[6]<2:p,e,f,w,d=c[:5];poly(pav,[p+e*(w/2+5)*a+f*(d/2+7)*b for a,b in((-1,-1),(1,-1),(1,1),(-1,1))],255)
    pav=cv2.morphologyEx(pav,cv2.MORPH_CLOSE,K(19))
    for p,_ in emb:circ(pav,p,86,255)
    circ(pav,A,325*QA,255);pav[(sube(quai*(1-tierra)*255.)>120)]=255;pav[~tie]=0;pav[sube(rio*255.)>90]=0
    gr=np.clip(1+ruido(np.random.default_rng(3),N,max(4,int(5*s)))*.03,.9,1.1)[...,None]*BGR('c9bb9d');mezcla(gb(pav,2.2),gr,.92);del gr
    # borde de muelle en la bahía
    mu=cv2.morphologyEx(tie.astype(np.uint8)*255,cv2.MORPH_GRADIENT,K(10));zona=cv2.dilate(pav,K(46));cd=np.zeros((NG,NG),np.uint8);[cd.__setitem__(gi(c[0]),1) for c in casas if c[6]<2];cd=cv2.GaussianBlur(cd.astype(np.float32),(0,0),22)*3000;mu[(zona==0)|(sube(bah*255.)<127)|(sube(cd)<2.2)]=0;so=nuevo();k=int(7*s);so[k:,k:]=mu[:N-k or None,:N-k or None];so[tie]=0;sombrea(so,.45,3);mezcla(gb(mu,.8),BGR('efe6d2'));del zona,mu
    # muelles y rompeolas
    ob=nuevo()
    for P,w in MUE:linea(ob,P,w,255)
    circ(ob,A,300*QA,255)
    for a,R in((28,(430,)),(66,(430,570)),(114,(430,570)),(152,(430,))):
        for r in R:circ(ob,pol(a,r),16,255)
    for r in ROM:linea(ob,r,28,255)
    ob[tie]=0;so=np.zeros_like(ob);k=int(9*s);so[k:,k:]=ob[:N-k or None,:N-k or None];so[tie|(ob>0)]=0;sombrea(so,.5,2.5);mezcla(ob,BGR('ded5c0'));mezcla(cv2.morphologyEx(ob,cv2.MORPH_GRADIENT,K(5)),BGR('a89c84'),.6)
    for p,r,k in rocas:
        if dentro(p) and not firme[gi(p)]:circ(img,p,r,BGR('9c917e')*k)
    # árboles
    sb=nuevo()
    for p,r in arboles:circ(sb,p+r*.6,r,255)
    sombrea(sb,.4,1.3);r2=np.random.default_rng(5)
    for p,r in arboles:
        c=BGR(('3f5a2c','4c6a33','5a7539','36502c')[r2.integers(4)])
        if dentro(p):circ(img,p,r,c*.82);circ(img,p-r*.22,r*.66,c*1.12)
    # casas
    sb[:]=0
    for p,e,f,w,d,hh,k in casas:
        if dentro(p):Q=np.array([p+e*w/2*a+f*d/2*b for a,b in((-1,-1),(1,-1),(1,1),(-1,1))]);poly(sb,cv2.convexHull(np.vstack([Q,Q+hh]).astype(np.float32))[:,0],255)
    sombrea(sb,.5,1.1)
    def tejado(p,e,f,w,d,c,plano):
        if plano:
            for z,g in((1,.86),(.8,1)):poly(img,[p+(e*w/2*a+f*d/2*b)*z for a,b in((-1,-1),(1,-1),(1,1),(-1,1))],c*g)
            return
        if w<d:e,f,w,d=f,e,d,w
        a,b=p-e*w/2,p+e*w/2
        for z in(-1,1):poly(img,[a,b,b+f*z*d/2,a+f*z*d/2],c*(1+.24*float(np.dot(f*z,LUZ))))
        if s>.6:linea(img,[a,b],1,c*1.12)
    for(p,e,f,w,d,hh,k),(c,pl) in zip(casas,col):
        if dentro(p):tejado(p,e,f,w,d,c,pl)
    def bloque(p,e,w,d,hh,c,plano=False):
        if not dentro(p,300):return
        f=np.array([-e[1],e[0]]);sb[:]=0;Q=np.array([p+e*w/2*a+f*d/2*b for a,b in((-1,-1),(1,-1),(1,1),(-1,1))]);poly(sb,cv2.convexHull(np.vstack([Q,Q+hh]).astype(np.float32))[:,0],255);y=int((p[1]-off[1])*s);r=int((max(w,d)+60)*s)+8;z=slice(max(0,y-r),max(0,y+r));g=gb(sb[z],1.6).astype(np.float32)/255*.5;img[z]=(img[z]*(1-g[...,None])).astype(np.uint8);tejado(p,e,f,w,d,c,plano)
    for (p,t),h5 in zip(emb,('9a3c3a','2f6f73','c69a3f','4d5a94','8a5a9a','5d7f46')):
        circ(img,p,70,BGR('6f8a4a'));circ(img,p,70,BGR('e8dfca'),3);u=np.array([math.cos(t),math.sin(t)]);v=np.array([-u[1],u[0]])
        for q3,ee,w,d in((p+u*26,v,92,26),(p-v*36-u*8,u,50,22),(p+v*36-u*8,u,50,22)):bloque(q3,ee,w,d,11,BGR('f1eadb'),True)
        bloque(p+u*26,v,34,34,18,BGR(h5),True);circ(img,p-u*18,9,BGR('6fb6c4'));circ(img,p-u*18,9,BGR('efe6d2'),2)
    # Bastión Arbitral: estrella de cinco puntas con patio, cuarteles y muralla
    def est(p,R,r,n=5,g=.3):return [p+np.array([math.cos(g+i*math.pi/n),math.sin(g+i*math.pi/n)])*(R if i%2==0 else r) for i in range(2*n)]
    if dentro(BAST,400):
        sb[:]=0;poly(sb,np.array(est(BAST,262,172))+16,255);sombrea(sb,.5,4)
        for R,r,c in((262,172,'a89d86'),(246,162,'d2c7af'),(222,148,'b5aa93'),(206,138,'8f9a5c'),(150,112,'cfc4ab')):poly(img,est(BAST,R,r),BGR(c))
        for i in range(5):
            a=.3+i*2*math.pi/5;u=np.array([math.cos(a),math.sin(a)]);circ(img,BAST+u*214,17,BGR('efe6d2'));circ(img,BAST+u*214,11,BGR('8d3b33'))
            a+=math.pi/5;u=np.array([math.cos(a),math.sin(a)]);bloque(BAST+u*88,np.array([-u[1],u[0]]),74,24,12,teja[i])
        bloque(BAST,np.array([math.cos(.3),math.sin(.3)]),62,62,22,BGR('e6dcc6'),True);circ(img,BAST,17,BGR('8d3b33'))
    # la Asamblea
    if dentro(A,400):
        ZA[0]=QA
        def anillo(R1,R2,cf,n=240):
            for i in range(n):
                a,b=i*2*math.pi/n,(i+1.05)*2*math.pi/n;d1=np.array([math.cos(a),math.sin(a)]);d2=np.array([math.cos(b),math.sin(b)]);poly(img,[A+d1*R1,A+d2*R1,A+d2*R2,A+d1*R2],cf((a+b)/2,i))
        luz=lambda m:float(np.dot([math.cos(m),math.sin(m)],LUZ));bl=BGR('f6f1e4');br=BGR('b9823a')
        circ(img,A,300,BGR('e9e1cf'))
        for R in(292,262,232):circ(img,A,R,BGR('c3b698'),3)
        for i in range(48):a=i*math.pi/24;u=np.array([math.cos(a),math.sin(a)]);linea(img,[A+u*205,A+u*298],2,BGR('cfc3a8'))
        for i in range(24):a=(i+.5)*math.pi/12;u=A+np.array([math.cos(a),math.sin(a)])*277;circ(img,u,8,BGR('4c6a33'));circ(img,u-1.5,5,BGR('66853f'))
        sb[:]=0
        for h1 in range(0,30,3):circ(sb,A+h1,RA,255)
        sombrea(sb,.5,4)
        anillo(168,RA,lambda m,i:bl*(1+.13*luz(m))*(.90 if i%4==0 else 1));anillo(128,168,lambda m,i:br*(1.05+.42*luz(m))*(.84 if i%10==0 else 1));circ(img,A,168,BGR('8a5d25'),2);circ(img,A,RA,BGR('cbbfa6'),2);anillo(122,129,lambda m,i:bl*(1-.1*luz(m)))
        for j,R in enumerate(range(122,62,-10)):anillo(R-10,R,lambda m,i:BGR('ddd2ba')*(.98-.20*luz(m)-.02*j)*(.86 if i%20==0 else 1));circ(img,A,R-10,BGR('b7aa8c'),1)
        circ(img,A,62,BGR('eee6d3'));circ(img,A,52,BGR('2f7f92'));circ(img,A,52,br,4);poly(img,[A+np.array([math.cos(i*math.pi/6-math.pi/2),math.sin(i*math.pi/6-math.pi/2)])*(46 if i%2==0 else 17) for i in range(12)],BGR('f1e2b4'));circ(img,A,13,br*1.15)
        for i in range(6):a=math.radians(i*60+30);o=A+np.array([math.cos(a),math.sin(a)])*178;circ(img,o,16,bl);circ(img,o,11,br*1.05);circ(img,o-3,5,br*1.45)
    ZA[0]=1.
    # faros
    fa=[(ROM[0][-1],1),(pol(66,570),.75),(pol(114,570),.75),(FARO,2.3)];hal=nuevo()
    for p,k in fa:circ(hal,p,40*k,150)
    mezcla(gb(hal,16),BGR('9ff2f5'),.75)
    for p,k in fa:
        if not dentro(p,300):continue
        if k>2:
            for i in range(3):a=2.4+i*1.1;bloque(p+np.array([math.cos(a),math.sin(a)])*92,np.array([-math.sin(a),math.cos(a)]),44,18,9,teja[i])
        sb[:]=0;linea(sb,[p,p+34*k],15*k,255);sombrea(sb,.5,2)
        for r,c in((24,'d5cab3'),(15,'fbf7ec'),(9.5,'b9823a'),(6.5,'b8fbff'),(3,'ffffff')):circ(img,p,r*k,BGR(c))
        circ(img,p,24*k,BGR('a3967c'),2)
    # barcos
    sb[:]=0
    for bb in BAR:
        p,a,L0,k=bb[:4]
        if not dentro(p,200) or firme[gi(p)]:continue
        e=np.array([math.cos(a),math.sin(a)]);f=np.array([-e[1],e[0]]);an={'vela':.27,'crucero':.2,'sub':.15,'bote':.34}[k]*L0;cs=[(-.5,-.32),(-.38,-.5),(.12,-.5),(.36,-.3),(.5,0),(.36,.3),(.12,.5),(-.38,.5),(-.5,.32)];P=lambda z:np.array([p+e*x*L0*z+f*y*an*z for x,y in cs])
        if len(bb)>4:
            for z in(-1,1):linea(img,[p-e*L0*.4+f*z*an*.3,p-e*L0*1.7+f*z*an*1.5],2,BGR('a9dfe0'))
            for z in np.linspace(.5,1.5,7):circ(img,p-e*L0*z,an*.28*(1.7-z*.7),BGR('8fd3d6'))
        poly(img,P(1)+4,BGR('2b6f7c'))
        if k=='vela':
            poly(img,P(1),BGR('5b3d25'));poly(img,P(.8),BGR('b48a58'))
            for z,w in((-.27,1.7),(0,2.2),(.24,1.8)):c=p+e*z*L0;poly(img,[c+f*an*w*.5*u+e*L0*(.06*(1-u*u)) for u in np.linspace(-1,1,9)]+[c+f*an*w*.5*u-e*L0*.035 for u in np.linspace(1,-1,9)],BGR('f7f2e4'))
        elif k=='crucero':
            poly(img,P(1),BGR('8d9aa3'));poly(img,P(.84),BGR('e6eaeb'));poly(img,[p+e*x*L0+f*y*an for x,y in((-.25,-.27),(.16,-.27),(.22,0),(.16,.27),(-.25,.27))],BGR('b9c4ca'));circ(img,p-e*L0*.05,an*.2,BGR('b9823a'))
        elif k=='sub':poly(img,P(1),BGR('26343c'));poly(img,P(.62),BGR('435660'));circ(img,p+e*L0*.08,an*.3,BGR('18242b'))
        else:poly(img,P(1),BGR('7a5532'));poly(img,P(.65),BGR('d9b984'))
    cv2.imwrite(sal+'.png',img,[cv2.IMWRITE_PNG_COMPRESSION,1]);d=(cv2.absdiff(img,base).max(2)>3).astype(np.uint8)*255;cv2.imwrite(sal+'_m.png',d,[cv2.IMWRITE_PNG_COMPRESSION,1]);print(sal,N,round(s,3),flush=True)
if __name__=='__main__':
    print('bastión',BAST,'faro',FARO,'balanza',BAL)
    if 'rapido' in sys.argv:dibuja(X0,Y0,SO,3000,'/tmp/ciu/e/r')
    else:
        dibuja(X0,Y0,SO,6336,'/tmp/ciu/e/4a');dibuja(3380,3700,800,6400,'/tmp/ciu/e/4b')
