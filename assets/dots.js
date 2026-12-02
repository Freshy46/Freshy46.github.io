(function(){
const c=document.getElementById("dots");if(!c)return;const x=c.getContext("2d");
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const cols=["#3a3449","#4b4560","#2e3f6b","#4a6cb0","#6a5a8c","#8d86a0"];
let W,H,cell=12,cells=[];
function size(){W=c.width=innerWidth*devicePixelRatio;H=c.height=innerHeight*devicePixelRatio;x.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
 const cw=Math.ceil(innerWidth/cell),ch=Math.ceil(innerHeight/cell);cells=[];
 for(let i=0;i<cw*ch;i++)cells.push({x:(i%cw)*cell,y:Math.floor(i/cw)*cell,c:cols[Math.random()*cols.length|0],p:Math.random()*6.28,s:.2+Math.random()*.6,on:Math.random()<.35});}
function draw(t){x.clearRect(0,0,innerWidth,innerHeight);
 for(const d of cells){const a=d.on?(.25+.35*(.5+.5*Math.sin(t*d.s*.0006+d.p))):.12;
  x.globalAlpha=a;x.fillStyle=d.c;x.fillRect(d.x+4,d.y+4,3,3);}
 x.globalAlpha=1;if(!reduce)requestAnimationFrame(draw);}
size();addEventListener("resize",size);requestAnimationFrame(draw);
if(reduce)draw(0);
})();
