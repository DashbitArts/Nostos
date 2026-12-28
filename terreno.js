// Pinta cualquier trozo del mundo (lienzo de 1000 x 1000) a partir de las costas del DM, siempre nítido.
const Terreno=(()=>{
 const C={fuera:'#0a1a24',mar:'#236678',medio:'#2f7888',bajo:'#4794a1',tierra:'#b9c08a',linea:'#24382f'};
 function camino(listas){const p=new Path2D();for(const q of listas){const n=q.length/2,X=i=>q[(i%n)*2],Y=i=>q[(i%n)*2+1];
  p.moveTo((X(0)+X(1))/2,(Y(0)+Y(1))/2);for(let i=1;i<=n;i++)p.quadraticCurveTo(X(i),Y(i),(X(i)+X(i+1))/2,(Y(i)+Y(i+1))/2);p.closePath()}return p}
 const tierra=camino(COSTAS),borde=camino([BORDE]),lapiz=document.createElement('canvas').getContext('2d');
 function pintar(x,y,an,al,W,H,orilla){const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),e=W/an;
  g.fillStyle=C.fuera;g.fillRect(0,0,W,H);g.setTransform(e,0,0,H/al,-x*e,-y*H/al);g.lineJoin='round';
  g.fillStyle=C.mar;g.fill(borde);
  for(const[k,w]of[['medio',orilla],['bajo',orilla*.45]]){g.strokeStyle=C[k];g.lineWidth=w;g.stroke(tierra)}
  g.fillStyle=C.tierra;g.fill(tierra,'evenodd');g.strokeStyle=C.linea;g.lineWidth=(orilla===5?1:2.2)/e;g.stroke(tierra);
  g.lineWidth=3/e;g.strokeStyle='#d9e6df';g.stroke(borde);g.setTransform(1,0,0,1,0,0);return c}
 return{pintar,esTierra:(x,y)=>lapiz.isPointInPath(tierra,x,y,'evenodd')}
})();
