import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export const V=(x,y,z)=>new THREE.Vector3(x,y,z);
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
export const ease=t=>{t=cl(t);return t*t*(3-2*t)},out=t=>1-Math.pow(1-cl(t),3);
export const back=t=>{t=cl(t);const c=2.2;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const mc={},gc={};
export const mat=(c,o={})=>{const k=c+JSON.stringify(o);return mc[k]||(mc[k]=new THREE.MeshStandardMaterial({color:c,roughness:.75,...o}))};
export function box(w,h,d,c,x=0,y=0,z=0,p,r=.08,o){const rr=Math.min(r,w/2.1,h/2.1,d/2.1);const k=[w,h,d,rr].join();const g=gc[k]||(gc[k]=rr>0.001?new RoundedBoxGeometry(w,h,d,2,rr):new THREE.BoxGeometry(w,h,d));const m=new THREE.Mesh(g,typeof c==='object'?c:mat(c,o));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p&&p.add(m);return m}
export function cyl(a,b,h,c,x,y,z,p,n=24,o){const m=new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,n),typeof c==='object'?c:mat(c,o));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p&&p.add(m);return m}
export function ball(r,c,x,y,z,p,o,n=16){const m=new THREE.Mesh(new THREE.SphereGeometry(r,n,n*.75|0),typeof c==='object'?c:mat(c,o));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p&&p.add(m);return m}
export function ctex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
export function sign(txt,w,h,bg,fg,x,y,z,p,ry=0){const lines=txt.split('\n');const t=ctex(1024,1024*h/w|0,(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';let s=H/lines.length*.72;g.font=`900 ${s}px Poppins`;const mw=Math.max(...lines.map(l=>g.measureText(l).width));if(mw>W*.88){s*=W*.88/mw;g.font=`900 ${s}px Poppins`}lines.forEach((l,i)=>g.fillText(l,W/2,H*(i+.54)/lines.length))});const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,roughness:.8}));m.position.set(x,y,z);m.rotation.y=ry;m.receiveShadow=true;p.add(m);return m}
const FACES={};
function face(e,old){const k=e+old;if(FACES[k])return FACES[k];
 const t=ctex(512,512,(g)=>{g.lineCap='round';g.lineJoin='round';const D='#1d1512';g.strokeStyle=D;g.fillStyle=D;
 const eye=(x,y,rx,ry)=>{g.fillStyle=D;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.ellipse(x+rx*.3,y-ry*.38,rx*.36,ry*.3,0,0,7);g.fill()};
 const ln=(w,...p)=>{g.lineWidth=w;g.beginPath();g.moveTo(p[0],p[1]);if(p.length==6)g.quadraticCurveTo(p[2],p[3],p[4],p[5]);else g.lineTo(p[2],p[3]);g.stroke()};
 const blush=()=>{g.fillStyle='rgba(255,90,90,.33)';for(const x of[92,420]){g.beginPath();g.ellipse(x,305,44,26,0,0,7);g.fill()}};
 const mouth=(y,w,h)=>{g.fillStyle='#6d1f24';g.strokeStyle=D;g.lineWidth=12;g.beginPath();g.moveTo(256-w,y);g.quadraticCurveTo(256,y+h*2,256+w,y);g.closePath();g.fill();g.stroke();g.fillStyle='#ff8f95';g.beginPath();g.ellipse(256,y+h*.72,w*.42,h*.24,0,0,7);g.fill()};
 if(e=='happy'){blush();eye(160,215,30,48);eye(352,215,30,48);mouth(320,74,44);ln(13,120,135,160,112,200,130);ln(13,312,130,352,112,392,135)}
 if(e=='laugh'){blush();ln(18,115,225,160,165,205,225);ln(18,307,225,352,165,397,225);mouth(300,90,60)}
 if(e=='calm'){eye(160,220,28,44);eye(352,220,28,44);ln(15,195,345,256,378,317,345);ln(12,125,145,160,130,200,145);ln(12,312,145,352,130,387,145)}
 if(e=='sad'){eye(160,235,30,46);eye(352,235,30,46);ln(16,195,372,256,325,317,372);ln(15,115,170,205,125);ln(15,307,125,397,170)}
 if(e=='tear'){blush();eye(160,235,34,52);eye(352,235,34,52);ln(16,200,345,256,385,312,345);ln(15,115,165,205,125);ln(15,307,125,397,165);g.fillStyle='#74cfff';for(const x of[135,378]){g.beginPath();g.moveTo(x,290);g.quadraticCurveTo(x-30,360,x,368);g.quadraticCurveTo(x+30,360,x,290);g.fill()}}
 if(e=='scared'){for(const x of[155,357]){g.fillStyle='#fff';g.strokeStyle=D;g.lineWidth=10;g.beginPath();g.ellipse(x,215,58,68,0,0,7);g.fill();g.stroke();g.fillStyle=D;g.beginPath();g.ellipse(x,220,17,22,0,0,7);g.fill()}g.fillStyle='#6d1f24';g.beginPath();g.ellipse(256,375,52,60,0,0,7);g.fill();g.lineWidth=12;g.stroke();ln(14,95,125,205,95);ln(14,307,95,417,125)}
 if(e=='oh'){eye(160,215,30,48);eye(352,215,30,48);g.fillStyle='#6d1f24';g.beginPath();g.ellipse(256,355,30,38,0,0,7);g.fill();g.lineWidth=11;g.stroke();ln(12,120,125,160,102,200,120);ln(12,312,120,352,102,392,125)}
 if(e=='cool'){g.fillStyle='#111';g.beginPath();g.roundRect(65,150,170,115,30);g.roundRect(277,150,170,115,30);g.fill();ln(20,220,175,292,175);g.strokeStyle='#7ad';ln(12,95,235,150,170);ln(12,307,235,362,170);g.strokeStyle=D;mouth(325,70,36)}
 if(old){g.strokeStyle='#c79a3a';g.lineWidth=13;for(const x of[160,352]){g.beginPath();g.ellipse(x,222,72,70,0,0,7);g.stroke()}ln(13,232,215,280,215);g.fillStyle='#f2f0ea';g.beginPath();g.moveTo(256,300);g.bezierCurveTo(350,265,410,320,425,360);g.bezierCurveTo(350,365,300,360,256,330);g.bezierCurveTo(212,360,162,365,87,360);g.bezierCurveTo(102,320,162,265,256,300);g.fill()}
 });return FACES[k]=new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.7,polygonOffset:true,polygonOffsetFactor:-2})}
const SK=['#f2c39b','#c98d62','#8a5a3c','#ffd9b8','#e0a878'];
export function avatar(o={}){const {skin=SK[0],shirt='#e23b3b',pants='#2b3f6b',shoes='#f4f4f4',hair='messy',hairC='#4a2a18',old=false,face:f='calm',stripe,hood,vest,hat,tie}=o;
 const g=new THREE.Group(),b=new THREE.Group();g.add(b);const P={};
 const limb=(x,y,w,h,c,c2,ch)=>{const p=new THREE.Group();p.position.set(x,y,0);b.add(p);box(w,h-ch,.94,c,0,-(h-ch)/2,0,p,.12);box(w*(ch>.42?.98:1.06),ch,ch>.42?.92:1.12,c2,0,-(h-ch)-ch/2+.02,ch>.42?0:.07,p,.12);return p};
 P.lL=limb(-.52,2,.96,2,pants,shoes,.4);P.lR=limb(.52,2,.96,2,pants,shoes,.4);
 P.torso=box(2,2,1,shirt,0,3,0,b,.14);
 P.aL=limb(-1.5,3.9,.92,2.05,shirt,skin,.55);P.aR=limb(1.5,3.9,.92,2.05,shirt,skin,.55);
 if(stripe){box(2.03,.34,1.03,stripe,0,3.35,0,b,.05);box(2.03,.34,1.03,stripe,0,2.6,0,b,.05);for(const a of[P.aL,P.aR]){box(.95,.3,.97,stripe,0,-.55,0,a,.05)}}
 if(hood){box(1.5,.55,.6,shirt,0,4,-.5,b,.2);box(.95,.62,.12,hood,0,2.55,.5,b,.1);for(const x of[-.22,.22])box(.07,.6,.06,'#fff',x,3.55,.52,b,.02)}
 if(vest){box(.66,2.02,1.05,vest,-.69,3,0,b,.12);box(.66,2.02,1.05,vest,.69,3,0,b,.12)}
 if(tie)box(.26,1.2,.06,tie,0,3.3,.52,b,.04);
 const h=new THREE.Group();h.position.set(0,4,0);b.add(h);P.head=h;
 box(1.42,1.36,1.36,skin,0,.7,0,h,.34);
 const fp=new THREE.Mesh(new THREE.PlaneGeometry(1.22,1.22),face(f,old));fp.position.set(0,.66,.692);h.add(fp);P.face=e=>{fp.material=face(e,old)};
 const H=(w,hh,d,x,y,z,rx=0,rz=0)=>{const m=box(w,hh,d,hairC,x,y,z,h,.12);m.rotation.set(rx,0,rz);return m};
 if(hair=='messy'){H(1.58,.5,1.52,0,1.36,-.04);H(1.56,.95,.4,0,.95,-.62);H(.5,.5,.5,-.5,1.5,.5,.4,.4);H(.55,.5,.5,0,1.56,.52,.5,-.2);H(.5,.5,.5,.5,1.5,.48,.4,-.5);H(.42,.75,.4,.2,1.8,-.1,-.3,-.5);H(.4,.6,.4,-.3,1.76,-.15,-.2,.5);H(.2,.6,.6,-.74,1.05,-.05);H(.2,.6,.6,.74,1.05,-.05)}
 if(hair=='long'){H(1.6,.45,1.55,0,1.38,-.03);H(1.6,2,.42,0,.4,-.68);H(.26,1.6,.9,-.8,.6,-.15);H(.26,1.6,.9,.8,.6,-.15);H(.85,.3,.3,-.3,1.25,.66,0,.15);H(.7,.3,.3,.42,1.27,.66,0,-.2)}
 if(hair=='short'){H(1.56,.42,1.5,0,1.36,-.04);H(1.52,.8,.36,0,1,-.6);H(1.2,.26,.25,0,1.32,.66)}
 if(hair=='bun'){H(1.56,.42,1.5,0,1.36,-.04);H(1.52,.9,.36,0,.95,-.6);ball(.42,hairC,0,1.85,-.3,h)}
 if(hair=='afro')ball(1.02,hairC,0,1.15,-.22,h);
 if(hair=='old'){H(.24,.6,.9,-.74,.8,-.15);H(.24,.6,.9,.74,.8,-.15);H(1.4,.6,.3,0,.8,-.62)}
 if(hat=='hard'){ball(.86,'#ffc21a',0,1.22,-.02,h,{roughness:.35}).scale.set(1,.72,1);cyl(1.02,1.02,.1,'#ffc21a',0,1.2,.08,h,28,{roughness:.35});box(.26,.2,1.5,'#ffd75a',0,1.78,0,h,.08)}
 if(hat=='top'){cyl(1.05,1.05,.1,'#181820',0,1.42,0,h);cyl(.7,.68,1.3,'#181820',0,2.05,0,h);cyl(.71,.71,.22,'#c0302f',0,1.55,0,h)}
 if(hat=='net')ball(.88,'#ffffff',0,1.1,-.05,h).scale.set(1,.75,1);
 g.P=P;g.b=b;
 g.pose=(q={})=>{const s=(p,r)=>p.rotation.set(...(r||[0,0,0]));s(P.aL,q.aL);s(P.aR,q.aR);s(P.lL,q.lL);s(P.lR,q.lR);s(P.head,q.head);b.position.set(0,q.y||0,0);b.rotation.set(...(q.rot||[0,0,0]));if(q.face)P.face(q.face);return g};
 g.walk=(t,a=.7)=>g.pose({lL:[Math.sin(t)*a,0,0],lR:[-Math.sin(t)*a,0,0],aL:[-Math.sin(t)*a,0,0],aR:[Math.sin(t)*a,0,0],y:Math.abs(Math.cos(t))*.12});
 g.sit=(q={})=>g.pose({lL:[-1.5,.1,0],lR:[-1.5,-.1,0],aL:[-.5,0,0],aR:[-.5,0,0],y:-1.55,...q});
 g.at=(x,y,z,ry=0,s=1)=>{g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(s);g.visible=true;return g};
 return g}
export const mkKid=()=>avatar({shirt:'#e8413c',hood:'#c22f2b',pants:'#2d4a86',hairC:'#5a3218',hair:'messy',face:'calm'});
export const mkWalter=()=>avatar({shirt:'#f3e7cf',vest:'#8a5a34',pants:'#5b6470',shoes:'#5a3a22',hair:'old',hairC:'#f2f0ea',hat:'hard',old:true,skin:'#eebf98',face:'calm'});
const SH=['#4aa3ff','#ffb52e','#48c774','#a56bff','#ff7fb0','#27c4c4','#f06a3a','#5b6ee1','#fff'],HC=['#2a1a12','#6b3d1e','#e2b04a','#8d2d1c','#15151c'],HS=['messy','short','long','bun','afro'];
export function rand(r){return avatar({skin:SK[r()*5|0],shirt:SH[r()*9|0],pants:['#30343f','#3f5c94','#6b5a48'][r()*3|0],hair:HS[r()*5|0],hairC:HC[r()*5|0],stripe:r()<.3?SH[r()*9|0]:null,face:'calm'})}
export function hand(c='#eebf98',sl='#f3e7cf'){const g=new THREE.Group();box(4,1.1,4.2,c,0,0,0,g,.45);for(let i=0;i<4;i++)box(.86,.86,2.4,c,-1.5+i,.05,3,g,.38);const th=box(.95,.9,2.4,c,2.35,.1,.6,g,.4);th.rotation.y=.7;box(4.3,1.6,5,sl,0,0,-4.4,g,.4);return g}
export function lights(sc,{sky='#bfe3ff',gr='#7d9a6a',hi=1.5,sun='#fff1d6',si=3.2,pos=[30,50,25],r=40,far=200,tgt=[0,0,0]}={}){const h=new THREE.HemisphereLight(sky,gr,hi);sc.add(h);const s=new THREE.DirectionalLight(sun,si);s.position.set(...pos);s.target.position.set(...tgt);sc.add(s,s.target);s.castShadow=true;s.shadow.mapSize.set(2048,2048);const c=s.shadow.camera;c.left=c.bottom=-r;c.right=c.top=r;c.near=.5;c.far=far;s.shadow.bias=-.0006;s.shadow.normalBias=r/900;s.shadow.radius=4;return{h,s,range(R,p,t){s.position.set(...p);s.target.position.set(...t);s.target.updateMatrixWorld();c.left=c.bottom=-R;c.right=c.top=R;c.far=R*6+400;c.updateProjectionMatrix();s.shadow.normalBias=R/900}}}
