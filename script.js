(()=>{
'use strict';
const $=s=>document.querySelector(s),cv=$('#world'),c=cv.getContext('2d'),PI=Math.PI;
const R=(a,b)=>a+Math.random()*(b-a),P=a=>a[Math.random()*a.length|0];
let W,H,U,gT,gB,env=0,envT=0,T=0,DT=.016,animals=[],ripples=[],pond,clouds,trees,flowers,grass,leaves,stars,sb,ff,gk='home';

/* ---------- helpers ---------- */
const hx=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const mx=(a,b)=>{const x=hx(a),y=hx(b);return`rgb(${x.map((v,i)=>v+(y[i]-v)*env|0)})`};
const ell=(x,y,rx,ry,r=0)=>{c.beginPath();c.ellipse(x,y,Math.max(.1,Math.abs(rx)),Math.max(.1,Math.abs(ry)),r,0,PI*2)};
const e=(x,y,rx,ry,f,r=0)=>{c.fillStyle=f;ell(x,y,rx,ry,r);c.fill()};

/* ---------- animal definitions (all original, drawn in code) ---------- */
const B=(sp,rs,rst,run,jmp,jh=1)=>({sp,rs,rst,run,jmp,jh});
const BH=(sp,hr,hh,rst)=>({sp,rs:sp*1.4,hr,hh,rst,run:.3,jmp:0,jh:1});
const K={
dog:{d:dQ,bw:34,bh:17,leg:11,hr:9,ears:'floppy',tl:[-9,-11],tw:4,sz:1,b:B(50,150,.2,.4,.3),cols:[['#d9a066','#f4e4c6','#8a5a2b'],['#7a5a3c','#e7d2b0','#3f2a1a'],['#f0e6d6','#fff','#c9a27a'],['#666','#ddd','#222']]},
goat:{d:dQ,bw:30,bh:17,leg:12,hr:8,ears:'side',tail:'short',horns:1,beard:1,hoof:1,sz:1,b:B(45,130,.2,.35,.6,1.15),cols:[['#f6f1e7','#e0d5c2','#cfc3b0'],['#c9a77a','#eadcc0','#a07c52'],['#6b5a4a','#cbbba3','#4a3b2e']]},
cat:{d:dQ,bw:26,bh:12,leg:9,hr:8,ears:'point',tl:[-12,-22],tw:3.5,whisk:1,sz:.9,b:B(40,120,.25,.3,.35,1.3),cols:[['#e8914a','#fff0dd','#c56d28'],['#9aa0a8','#eee','#6b7078'],['#3a3a44','#777','#222'],['#f5efe6','#fff','#e0a1a1']]},
cow:{d:dQ,bw:52,bh:27,leg:18,hr:12,ears:'side',tl:[-3,20],tw:2.5,horns:1,spots:1,hoof:1,graze:1,sz:1.1,b:B(22,60,.25,.1,0),cols:[['#fff','#f5b7b1','#2b2b2b'],['#b87a4a','#f5d9bd','#6b4125']]},
sheep:{d:dQ,bw:38,bh:23,leg:14,hr:9,ears:'side',tail:'short',wool:1,hoof:1,graze:1,sz:1,b:B(26,80,.25,.15,.08),cols:[['#4a4036','#6b5d4f','#faf6ee'],['#5a4a40','#7a6a5c','#f3ede0']]},
horse:{d:dQ,bw:58,bh:24,leg:28,hr:11,ears:'point',tl:[-8,24],tw:5,tc:1,mane:1,neck:16,snout:1,hoof:1,graze:1,sz:1.1,b:B(45,190,.2,.5,.1),cols:[['#8b5a2b','#a9763f','#3b2412'],['#2a2a2e','#4a4a50','#111'],['#f0ece4','#fff','#c8bfae'],['#c98a4a','#e0ad70','#f3e2b8']]},
deer:{d:dQ,bw:40,bh:18,leg:26,hr:8,ears:'point',tail:'short',antlers:1,neck:12,snout:1,spots:1,sps:.35,hoof:1,sz:1.1,b:B(38,150,.2,.35,.25,1.4),cols:[['#b9814a','#f3e2c8','#fff']]},
fox:{d:dQ,bw:32,bh:14,leg:11,hr:8,ears:'point',tail:'bush',snout:1,sz:1,b:B(45,140,.2,.4,.3,1.2),cols:[['#e8661f','#fff3e6','#2b2b2b']]},
rabbit:{d:dQ,hop:1,bw:20,bh:14,leg:6,hr:8,ears:'long',tail:'pom',sz:1,b:BH(190,2.2,14,.2),cols:[['#f3ece4','#ffd9e0','#e0b7c0'],['#b8926a','#f1e0c8','#8a6a48'],['#8f8f96','#e8e8ee','#6a6a72']]},
squirrel:{d:dQ,hop:1,bw:18,bh:12,leg:7,hr:6.5,ears:'point',tail:'sq',sz:1,b:BH(240,2.8,12,.15),cols:[['#b06a3a','#f3dcc0','#7a4524'],['#8c8c8c','#eee','#555']]},
chicken:{d:dB,bw:22,bh:16,hr:6.5,comb:1,peck:1,lc:'#e0a030',bk:'#f5a623',sz:1,b:B(35,95,.1,.2,.05),cols:[['#fff','#eee','#e0d6c4'],['#c4713b','#e0a060','#8a4a1f'],['#f1d9a8','#fff0cc','#cfa86a']]},
duck:{d:dB,bw:26,bh:15,hr:6.5,duck:1,lc:'#ff9a1f',bk:'#ff9a1f',sz:1,b:B(28,70,.12,.1,.05),cols:[['#f7d94c','#ffe98a','#e8bf2a'],['#8b6a4a','#c6a27c','#5e4630'],['#fff','#f2f2f2','#d8d8d8']]},
bird:{d:dB,hop:1,bw:16,bh:11,hr:5,lc:'#8a5a3a',bk:'#f5a623',sz:1,b:BH(130,3,7,.2),cols:[['#4aa3e6','#fff','#2f7fc0'],['#e85a5a','#ffd5d5','#b83a3a'],['#f2c94c','#fff6cc','#cf9f1f']]},
frog:{d:dF,hop:1,bw:18,sz:1,b:BH(170,1.6,16,.1),cols:[['#5cc84a','#d9f2a0','#3a9a35'],['#8bd24a','#f2f7b5','#5a9a2a'],['#4ab59a','#d4f5e8','#2f8a72']]},
turtle:{d:dT,bw:30,pm:.4,sz:1,b:B(10,18,.3,.05,0),cols:[['#4f9a5a','#e6d29a','#3b7a46'],['#6aa84f','#efe0aa','#4a8a3a']]},
bfly:{d:dBF,bw:14,sz:1,b:{},cols:[['#ff8fb1','#ffd1e0'],['#ffb347','#ffe2a8'],['#7fb8ff','#d3e8ff'],['#c79bff','#eadcff']]}
};
const G={
dogs:{k:'dog',n:6,sz:[.7,1],name:'Puppy Meadow'},goats:{k:'goat',n:8,sz:[.6,.85],name:'Kid Goat Hill'},cats:{k:'cat',n:5,sz:[.8,1.05],name:'Cat Corner'},
chickens:{k:'chicken',n:9,sz:[.8,1.05],name:'Chicken Yard'},ducks:{k:'duck',n:8,sz:[.85,1.1],pond:1,sw:5,name:'Duck Pond'},deer:{k:'deer',n:4,sz:[.9,1.15],name:'Deer Glade'},
squirrels:{k:'squirrel',n:7,sz:[.85,1.15],name:'Squirrel Grove'},frogs:{k:'frog',n:9,sz:[.9,1.3],pond:1,name:'Frog Pond'},rabbits:{k:'rabbit',n:9,sz:[.8,1.1],name:'Rabbit Warren'},
cows:{k:'cow',n:4,sz:[.9,1.1],name:'Cow Pasture'},sheep:{k:'sheep',n:8,sz:[.8,1.05],name:'Sheep Hills'},horses:{k:'horse',n:4,sz:[.9,1.1],name:'Horse Paddock'},
birds:{k:'bird',n:5,sz:[1,1.3],fl:7,fs:[1,1.25],name:'Bird Meadow'},butterflies:{k:'bfly',n:0,fl:16,fs:[1.3,1.9],name:'Butterfly Field'},
turtles:{k:'turtle',n:6,sz:[.9,1.3],name:'Turtle Bank'},foxes:{k:'fox',n:4,sz:[.9,1.1],name:'Fox Den'}
};
const LIST=[['dogs','🐕','Dogs'],['goats','🐐','Goats'],['cats','🐈','Cats'],['chickens','🐓','Chickens'],['ducks','🦆','Ducks'],['deer','🦌','Deer'],['squirrels','🐿️','Squirrels'],['frogs','🐸','Frogs'],['rabbits','🐰','Rabbits'],['cows','🐄','Cows'],['sheep','🐑','Sheep'],['horses','🐎','Horses'],['birds','🐦','Birds'],['butterflies','🦋','Butterflies'],['turtles','🐢','Turtles'],['foxes','🦊','Foxes']];

/* ---------- animal drawing (walk / run / jump / rest frames) ---------- */
function dQ(o,a){
 const[c1,c2,c3]=a.c,bw=o.bw,bh=o.bh,lg=o.leg,hr=o.hr,rest=a.st==='rest',air=a.jy>1,mv=a.sp>0&&!rest,w=Math.sin(T*(mv?10:4)+a.p);
 const y0=-(rest?lg*.25:lg)-bh/2-a.jy+(rest?Math.sin(T*2+a.p)*.6:mv&&!o.hop?Math.sin(a.ph*2)*1.2:0),amp=a.run?.95:.5;
 c.lineCap='round';
 if(!rest)for(let i=0;i<4;i++){
  const fr=i<2,far=i%2===0,ang=air?(fr?-.7:.8):mv&&!o.hop?Math.sin(a.ph+(i%2?PI:0)+(fr?0:PI*.6))*amp:0,L=lg+bh*.15;
  c.save();c.translate((fr?1:-1)*bw*.3+(far?-3:3),y0+bh*.3);c.rotate(ang);c.lineWidth=Math.max(3,bw*.1);
  c.strokeStyle=c1;c.beginPath();c.moveTo(0,0);c.lineTo(0,L);c.stroke();
  if(far){c.strokeStyle='rgba(0,0,0,.2)';c.stroke()}
  o.hoof?e(0,L,c.lineWidth*.55,2,'#3a2a1e'):e(1,L,c.lineWidth*.7,2,c2);
  c.restore()}
 const tx=-bw/2+2,ty=y0-bh*.1;
 if(o.tl){c.strokeStyle=o.tc?c3:c1;c.lineWidth=o.tw;c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo(tx+o.tl[0]*.4-2,ty+o.tl[1]*.2+w*2,tx+o.tl[0]+w*2,ty+o.tl[1]);c.stroke()}
 if(o.tail==='bush'){e(tx-7,ty-1+w,12,5.5,c1,.25+w*.15);e(tx-16,ty-3+w,4.5,4,'#fff')}
 if(o.tail==='sq'){e(tx-3,ty-13,7.5,14,c1,-.35+w*.1);e(tx-4,ty-15,3.5,9,c2,-.35+w*.1)}
 if(o.tail==='short')e(tx,ty,3.4,3.4,c2);
 if(o.tail==='pom')e(tx,ty,4.2,4.2,'#fff');
 if(o.wool){for(let i=0;i<9;i++)e(Math.cos(i*.7)*bw*.36,y0+Math.sin(i*1.9)*bh*.2,bh*.38,bh*.38,c3);e(0,y0,bw*.42,bh*.46,c3)}
 else{e(0,y0,bw/2,bh/2,c1);e(0,y0+bh*.2,bw*.36,bh*.24,c2)}
 if(o.spots){c.save();ell(0,y0,bw/2,bh/2);c.clip();const k=o.sps||1;[[-.2,-.2,.2],[.15,.1,.17],[-.05,.25,.12],[.3,-.25,.12],[-.35,.1,.1]].forEach(q=>e(q[0]*bw,y0+q[1]*bh,q[2]*bw*.8*k,q[2]*bh*1.2*k,c3));c.restore()}
 const nk=o.neck||0,gz=a.st==='pause'&&o.graze,hx0=bw*.5+hr*.2,hy=y0-bh*.2-nk+(gz?nk*1.1+8:0)+(rest?bh*.2:0);
 if(nk){c.strokeStyle=c1;c.lineWidth=hr*1.1;c.beginPath();c.moveTo(bw*.33,y0);c.lineTo(hx0-2,hy+2);c.stroke()}
 if(o.mane){c.strokeStyle=c3;c.lineWidth=4;c.beginPath();c.moveTo(bw*.3,y0-bh*.4);c.lineTo(hx0-4,hy-hr*.7);c.stroke()}
 if(o.antlers){c.strokeStyle='#6b4a2b';c.lineWidth=1.8;[0,1].forEach(i=>{const bx=hx0-hr*.4+i*4,by=hy-hr*.8;c.beginPath();c.moveTo(bx,by);c.lineTo(bx-3+i*3,by-11);c.moveTo(bx-1,by-5);c.lineTo(bx+4,by-9);c.moveTo(bx-2,by-9);c.lineTo(bx-6,by-13);c.stroke()})}
 if(o.horns){c.strokeStyle='#efe2c0';c.lineWidth=2.5;c.beginPath();c.moveTo(hx0-2,hy-hr*.8);c.quadraticCurveTo(hx0-5,hy-hr*1.6,hx0-1,hy-hr*1.7);c.stroke()}
 e(hx0,hy,hr*(o.snout?1.15:1),hr,c1);
 e(hx0+hr*(o.snout?.7:.45),hy+hr*(o.snout?.25:.3),hr*(o.snout?.7:.5),hr*(o.snout?.55:.4),c2);
 e(hx0+hr*(o.snout?1.25:.85),hy+hr*.2,1.6,1.4,'#222');
 if(o.wool)e(hx0-2,hy-hr*.9,hr*.75,hr*.42,c3);
 if(o.beard)e(hx0+hr*.5,hy+hr*1.1,2,4,c2);
 const ex=hx0-hr*.3,ec=o.wool?c1:c3;
 if(o.ears==='floppy')e(hx0-hr*.5,hy-hr*.1,hr*.35,hr*.7,c3,.3+w*.1);
 else if(o.ears==='side')e(hx0-hr*.9,hy-hr*.15,hr*.7,hr*.28,ec,-.2);
 else if(o.ears==='point')[0,1].forEach(i=>{const bx=hx0-hr*.6+i*hr*.65,by=hy-hr*.6;c.fillStyle=c1;c.beginPath();c.moveTo(bx-3.5,by);c.lineTo(bx+3.5,by);c.lineTo(bx+i,by-hr*.95);c.fill();c.fillStyle=c3;c.beginPath();c.moveTo(bx-1.5,by);c.lineTo(bx+1.5,by);c.lineTo(bx+i*.5,by-hr*.5);c.fill()});
 else if(o.ears==='long')[0,1].forEach(i=>{const r=rest?1.3+i*.3:-.2+i*.35+w*.03;e(ex+i*5-3,hy-hr*(rest?.9:1.6),hr*.27,hr*1.05,c1,r);e(ex+i*5-3,hy-hr*(rest?.9:1.6),hr*.13,hr*.7,c2,r)});
 if(rest)e(hx0+hr*.25,hy-hr*.15,2.2,.7,'#222');else{e(hx0+hr*.25,hy-hr*.2,1.8,2.2,'#222');e(hx0+hr*.3,hy-hr*.3,.6,.6,'#fff')}
 if(o.whisk){c.strokeStyle='rgba(60,40,30,.6)';c.lineWidth=.7;c.beginPath();[-1,1].forEach(s=>{c.moveTo(hx0+hr*.6,hy+hr*.3);c.lineTo(hx0+hr*1.5,hy+hr*.3+s*3)});c.stroke()}
}
function dB(o,a){
 const[c1,c2,c3]=a.c,fl=a.fly,sw=a.swim,mv=a.sp>0,rest=a.st==='rest',bw=o.bw,bh=o.bh,hr=o.hr;
 const y0=-(sw?5:fl?0:11)-a.jy-(sw?Math.sin(T*2+a.p)*.8:0)+(rest?4:0);
 c.lineCap='round';
 if(!fl&&!sw&&!rest)for(let i=0;i<2;i++){const ang=mv&&!o.hop?Math.sin(a.ph*1.2+i*PI)*.7:a.jy>1?.5*(i?1:-1):0;c.save();c.strokeStyle=o.lc;c.lineWidth=2;c.translate(-1+i*4,y0+bh*.35);c.rotate(ang);c.beginPath();c.moveTo(0,0);c.lineTo(0,10-bh*.3);c.lineTo(3,10-bh*.3);c.stroke();c.restore()}
 if(o.comb)e(-bw*.5,y0-5,5,9,c3,-.5);else if(o.duck)e(-bw*.5,y0-1,5,3,c1,-.3);else e(-bw*.55,y0+1,8,2.6,c3,.15);
 e(0,y0,bw/2,bh/2,c1);e(2,y0+bh*.2,bw*.32,bh*.26,c2);
 const fw=fl?Math.sin(T*14+a.p)*9:0;e(-2,y0-2+fw*.4,bw*.28,bh*.27+Math.abs(fw)*.35,c3,fl?fw*.05:-.2);
 const peck=a.st==='pause'&&o.peck?Math.abs(Math.sin(T*7+a.p))*7:0,hx0=bw*.38+peck*.5,hy=y0-bh*.5-(o.duck?3:5)+peck;
 if(o.duck)e(hx0-2,hy+5,3.5,5,c1);
 e(hx0,hy,hr,hr,c1);
 e(hx0+hr*.95,hy+hr*.25,hr*(o.duck?.85:.5),hr*.28,o.bk);
 if(o.comb){[-1,0,1].forEach(i=>e(hx0+i*2.6,hy-hr*1.05+Math.abs(i),2.5,2.7,'#e53935'));e(hx0+hr*.6,hy+hr*.9,1.8,3,'#e53935')}
 if(rest)e(hx0+hr*.3,hy-hr*.15,1.8,.6,'#222');else{e(hx0+hr*.3,hy-hr*.2,1.5,1.7,'#222');e(hx0+hr*.35,hy-hr*.3,.5,.5,'#fff')}
 if(sw){c.fillStyle='rgba(110,200,235,.9)';ell(0,y0+bh*.5-1,bw*.62,4);c.fill();c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1;c.stroke()}
}
function dF(o,a){
 const[c1,c2,c3]=a.c,air=a.jy>1,y0=-(air?6:5)-a.jy,br=air?0:Math.sin(T*3+a.p)*.6;
 c.lineCap='round';
 if(air){c.strokeStyle=c3;c.lineWidth=3.5;c.beginPath();c.moveTo(-6,y0+3);c.lineTo(-17,y0+6);c.moveTo(5,y0+4);c.lineTo(12,y0+8);c.stroke()}
 else{e(-6,y0+3.5,6,3.5,c3);e(6,y0+4.5,2.6,2,c3)}
 e(0,y0,9,6.5+br,c1);e(2,y0+2.5,6,3.5+br*.6,c2);
 e(-1,y0-6.2,3.2,3.2,c1);e(5,y0-6.2,3.4,3.4,c1);e(5.8,y0-6.4,1.7,1.7,'#fff');e(6.2,y0-6.4,.9,.9,'#111');e(-.2,y0-6.4,1.5,1.5,'#fff');e(.2,y0-6.4,.8,.8,'#111');
 c.strokeStyle=c3;c.lineWidth=.9;c.beginPath();c.moveTo(3,y0-.5);c.quadraticCurveTo(8,y0+1.2,10,y0-1);c.stroke();
}
function dT(o,a){
 const[c1,c2,c3]=a.c,rest=a.st==='rest',mv=a.sp>0,hxp=rest?8:15+(mv?Math.sin(a.ph)*1.5:0);
 [-9,-3,5,10].forEach((x,i)=>e(x+(mv?Math.sin(a.ph+i*PI/2)*2.5:0),-2.5,3,3,c2));
 e(hxp-3,-7,rest?2:4,3,c2);e(hxp,-8,rest?3:5,4.2,c2);if(!rest)e(hxp+2,-9,.9,.9,'#111');
 c.fillStyle=c1;c.beginPath();c.ellipse(0,-5,15,10,0,PI,0);c.fill();e(0,-5,15,2.4,c2);
 c.strokeStyle=c3;c.lineWidth=1.4;c.beginPath();[-8,0,8].forEach(x=>{c.moveTo(x,-5);c.lineTo(x*.85,-13)});c.stroke();e(0,-11,4.5,2.8,c3);
}
function dBF(o,a){
 const[c1,c2]=a.c,ws=.2+.8*Math.abs(Math.sin(T*11+a.p));
 c.save();c.scale(ws,1);e(-6,-3,6.5,5,c1,-.4);e(6,-3,6.5,5,c1,.4);e(-4.5,3.5,4.5,4,c2,.3);e(4.5,3.5,4.5,4,c2,-.3);e(-6,-3,2,1.5,'#fff',-.4);e(6,-3,2,1.5,'#fff',.4);c.restore();
 e(0,0,1.3,5.5,'#4a3a3a');c.strokeStyle='#4a3a3a';c.lineWidth=.8;c.beginPath();c.moveTo(0,-5);c.lineTo(-2.5,-9);c.moveTo(0,-5);c.lineTo(2.5,-9);c.stroke();
}

/* ---------- behaviour ---------- */
function mk(k,sz,x){const o=K[k];return Object.assign({k,o,c:P(o.cols),x:R(0,W),y:R(gT,gB),dir:P([-1,1]),st:'pause',tm:R(0,3),sp:0,ph:R(0,6),p:R(0,6),jy:0,jv:0,hp:R(0,1),z:R(sz[0],sz[1]),ty:gT,vf:R(.75,1.3),run:0,ang:R(0,6)},x||{})}
const yr=a=>a.yl||[gT,gB];
function pick(a){
 const b=a.o.b,r=Math.random();a.tgt=null;
 if(r<b.rst){a.st='rest';a.tm=R(4,9)}
 else if(r<b.rst+.18){a.st='pause';a.tm=R(1,3)}
 else{a.st='walk';a.run=Math.random()<b.run?1:0;a.tm=R(2,6);a.dir=a.x<W*.15?1:a.x>W*.85?-1:P([-1,1]);a.ty=R(yr(a)[0],yr(a)[1]);
  if(Math.random()<.3&&animals.length>1){const q=P(animals);if(q!==a&&!q.fly&&!q.swim){a.tgt=q;a.run=1;a.tm=8}}}
}
function land(a){const p=pond;if(((a.x-p.x)/p.rx)**2+((a.y-p.y)/p.ry)**2<1)ripples.push({x:a.x,y:a.y,r:3,l:1})}
function upd(a,dt){
 if(a.fly)return flyU(a,dt);
 if(a.swim)return swimU(a,dt);
 const o=a.o,b=o.b;a.tm-=dt;if(a.tm<=0)pick(a);
 let v=0;
 if(a.st==='walk'){
  v=(a.run?b.rs:b.sp)*a.vf;
  if(a.tgt){a.dir=a.tgt.x>a.x?1:-1;if(Math.abs(a.tgt.x-a.x)<38*U&&Math.abs(a.tgt.y-a.y)<26*U){if(!o.hop){a.jv=100;if(a.tgt.st!=='rest')a.tgt.jv=90}a.tgt=null;a.st='pause';a.tm=1.6}}
  if(o.hop){a.hp+=dt*b.hr*(a.run?1.4:1);const f=a.hp%1;if(f<.6){a.jy=Math.sin(f/.6*PI)*b.hh;a.air=1}else{if(a.air&&o.d===dF)land(a);a.air=0;a.jy=0;v=0}}
  else if(!a.jy&&!a.jv&&b.jmp&&Math.random()<b.jmp*dt)a.jv=R(90,125)*b.jh;
 }else if(o.hop)a.jy=0;
 if(!o.hop&&(a.jv||a.jy>0)){a.jy+=a.jv*dt;a.jv-=230*dt;if(a.jy<=0){a.jy=0;a.jv=0}}
 a.sp=v;
 if(v){a.x+=a.dir*v*dt*U;if(!o.hop)a.ph+=v*dt*(o.pm||(a.run?.07:.11));a.y+=(a.ty-a.y)*dt*.4}
 a.y=Math.min(yr(a)[1],Math.max(yr(a)[0],a.y));
 if(a.x<-15){a.x=-15;a.dir=1}if(a.x>W+15){a.x=W+15;a.dir=-1}
}
function swimU(a,dt){
 a.tm-=dt;if(a.tm<=0){a.sx=pond.x+R(-.8,.8)*pond.rx;a.sy=pond.y+R(-.6,.6)*pond.ry;a.tm=R(4,9)}
 const dx=a.sx-a.x,dy=a.sy-a.y,d=Math.hypot(dx,dy);
 if(d>6){a.sp=22*a.vf;a.x+=dx/d*a.sp*dt*U;a.y+=dy/d*a.sp*dt*U*.6;a.dir=dx>0?1:-1}else a.sp=0;
 a.rt=(a.rt||0)-dt;if(a.sp&&a.rt<0){a.rt=.7;ripples.push({x:a.x,y:a.y+2,r:4,l:1})}
}
function flyU(a,dt){
 if(a.o.d===dBF){a.sp=a.vf*38;a.ang+=Math.sin(T*.9+a.p)*dt*3+R(-1,1)*dt*2;a.x+=Math.cos(a.ang)*a.sp*dt*U;a.y+=Math.sin(a.ang)*a.sp*dt*U*.8+Math.sin(T*6+a.p)*.3;
  if(a.x<10||a.x>W-10||a.y<H*.2||a.y>H*.93)a.ang=Math.atan2(H*.6-a.y,W/2-a.x)+R(-.6,.6);a.dir=Math.cos(a.ang)>=0?1:-1}
 else{a.sp=a.vf*70;a.x+=a.dir*a.sp*dt*U;a.y=a.by+Math.sin(T*1.3+a.p)*22*U;if(a.x>W+30)a.x=-30;if(a.x<-30)a.x=W+30}
}
function draw(a){
 const o=a.o,fy=a.fly||a.swim;let s=U*a.z*o.sz*(a.fly?1:.75+.5*(a.y-gT)/(gB-gT));
 c.save();c.translate(a.x,a.y);
 if(!fy){c.fillStyle='rgba(0,0,0,.18)';ell(0,0,o.bw*s*.5*Math.max(.4,1-a.jy/90),4*s);c.fill()}
 c.scale(a.dir*s,s);o.d(o,a);c.restore();
}

/* ---------- scenery ---------- */
function seed(){
 W=innerWidth;H=innerHeight;const d=Math.min(devicePixelRatio||1,2);cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);
 U=Math.max(.6,Math.min(W/900,H/560));gT=H*.77;gB=H*.96;
 clouds=[...Array(6)].map(()=>({x:R(0,W),y:R(.05,.3)*H,s:R(.7,1.5),v:R(6,16)}));
 trees=[...Array(9)].map((_,i)=>({x:(i+R(.2,.8))/9,s:R(.8,1.3),p:R(0,6),c:P(['#2f9e4f','#3fae5a','#278a46'])}));
 flowers=[...Array(70)].map(()=>({x:R(0,W),y:R(H*.73,gB+6),c:P(['#ff8fb1','#ffd95e','#fff','#b79bff','#ff9e6b','#7fd6ff']),p:R(0,6),s:R(.7,1.2)}));
 grass=[...Array(260)].map(()=>({x:R(0,W),y:R(H*.71,H),h:R(10,26),p:R(0,6),c:Math.random()<.5}));
 leaves=[...Array(10)].map(()=>({x:R(0,W),y:R(0,H),p:R(0,6),v:R(14,30)}));
 stars=[...Array(60)].map(()=>({x:Math.random(),y:Math.random(),p:R(0,6)}));
 sb=[...Array(4)].map(()=>({x:R(0,W),y:R(.08,.3)*H,v:R(30,55),p:R(0,6)}));
 ff=[...Array(16)].map(()=>({x:R(0,W),y:R(.6,.95)*H,p:R(0,6)}));
 animals.forEach(a=>{a.y=Math.min(gB,Math.max(gT,a.y))});
}
const hill=(y,a,f,ph,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W+20;x+=20)c.lineTo(x,y+Math.sin(x*f+ph)*a);c.lineTo(W,H);c.fill()};
function scenery(){
 let g=c.createLinearGradient(0,0,0,H*.75);g.addColorStop(0,mx('#5db9ff','#232a6b'));g.addColorStop(1,mx('#e3f6ff','#ff9a76'));c.fillStyle=g;c.fillRect(0,0,W,H);
 if(env>.02){c.fillStyle='#fffbe0';stars.forEach(s=>{c.globalAlpha=env*(.4+.5*Math.sin(T*2+s.p));c.fillRect(s.x*W,s.y*H*.45,2,2)});c.globalAlpha=1}
 const sx=W*.8,sy=H*.15+env*H*.02;[3.4,2.2,1.4].forEach(m=>{c.globalAlpha=.16;e(sx,sy,30*U*m,30*U*m,mx('#fff6b0','#dfe6ff'))});c.globalAlpha=1;e(sx,sy,30*U,30*U,mx('#fff3a0','#f4f1e0'));
 c.strokeStyle=mx('#3a4a5a','#10122a');c.lineWidth=1.8;
 sb.forEach(b=>{b.x+=b.v*DT*U;if(b.x>W+30)b.x=-30;const y=b.y+Math.sin(T+b.p)*8,f=Math.sin(T*8+b.p)*4;c.beginPath();c.moveTo(b.x-9,y-f);c.quadraticCurveTo(b.x-4,y-3,b.x,y);c.quadraticCurveTo(b.x+4,y-3,b.x+9,y-f);c.stroke()});
 c.globalAlpha=.93;clouds.forEach(k=>{k.x+=k.v*DT*U;if(k.x>W+150*U)k.x=-150*U;const f=mx('#ffffff','#ffd0c4');[[0,0,26],[26,-9,24],[52,0,26],[26,8,22],[-22,6,19]].forEach(q=>e(k.x+q[0]*k.s*U,k.y+q[1]*k.s*U,q[2]*k.s*U,q[2]*k.s*U*.8,f))});c.globalAlpha=1;
 hill(H*.52,30*U,.004,1,mx('#9fd9a8','#4a6a8a'));
 hill(H*.6,28*U,.006,3,mx('#6cc36f','#2f6a55'));
 trees.forEach(t=>{const x=t.x*W,y=H*.6+Math.sin(x*.006+3)*28*U+6,s=t.s*U,sw=Math.sin(T*1.2+t.p)*3*s;
  e(x,y-18*s,4*s,22*s,mx('#7a5230','#4a3322'));
  [[0,-62,26],[-18,-46,20],[18,-46,20],[0,-80,18]].forEach(q=>e(x+q[0]*s+sw*(-q[1]/60),y+q[1]*s,q[2]*s,q[2]*s,mx(t.c,'#1d5a3a')))});
 hill(H*.7,14*U,.005,5,mx('#4fb04a','#25693a'));
 g=c.createLinearGradient(0,H*.72,0,H);g.addColorStop(0,mx('#5cbf4f','#2d7a46'));g.addColorStop(1,mx('#3a9a3f','#1d5a35'));c.fillStyle=g;c.fillRect(0,H*.75,W,H*.25);
 const p=pond;e(p.x,p.y,p.rx+7*U,p.ry+4*U,mx('#8bd36a','#3f8a4a'));e(p.x,p.y,p.rx,p.ry,mx('#7fd0ee','#3b5e9c'));
 c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=1.5;
 for(let k=0;k<3;k++){const f=(T*.25+k/3)%1;c.globalAlpha=1-f;ell(p.x+(k-1)*p.rx*.35,p.y+(k%2?.2:-.15)*p.ry,p.rx*.22*f,p.ry*.22*f);c.stroke()}c.globalAlpha=1;
 if(p.lily)[[-.5,.1],[.1,-.3],[.45,.25],[-.1,.4]].forEach((q,i)=>{const lx=p.x+q[0]*p.rx,ly=p.y+q[1]*p.ry+Math.sin(T+i)*1.2;e(lx,ly,13*U,5*U,mx('#4faa4f','#2a6a3a'));if(i%2)e(lx,ly-2,3*U,2.4*U,'#ff9ac2')});
 ripples=ripples.filter(r=>(r.r+=14*DT*U,r.l-=DT*.8)>0);
 ripples.forEach(r=>{c.globalAlpha=Math.max(0,r.l);ell(r.x,r.y,r.r,r.r*.35);c.stroke()});c.globalAlpha=1;
 flowers.forEach(f=>{const s=U*f.s,sw=Math.sin(T*1.6+f.p)*3*s,tx=f.x+sw,ty=f.y-15*s;c.strokeStyle=mx('#3e9a3e','#245a30');c.lineWidth=1.6;c.beginPath();c.moveTo(f.x,f.y);c.quadraticCurveTo(f.x,f.y-8*s,tx,ty);c.stroke();
  for(let i=0;i<5;i++)e(tx+Math.cos(i*1.257)*3.2*s,ty+Math.sin(i*1.257)*3.2*s,2.6*s,2.6*s,mx(f.c,'#9a8ab0'));e(tx,ty,2*s,2*s,'#ffcf3a')});
}
function blades(front){
 [true,false].forEach(k=>{c.strokeStyle=k?mx('#4ea84a','#25693a'):mx('#6cc85a','#2f7a40');c.lineWidth=1.8;c.beginPath();
  grass.forEach(b=>{if(b.c!==k||(b.y>=H*.9)!==front)return;const sw=Math.sin(T*1.8+b.p+b.x*.01)*5*U;c.moveTo(b.x,b.y);c.quadraticCurveTo(b.x+sw*.5,b.y-b.h*U*.6,b.x+sw,b.y-b.h*U)});c.stroke()})
}
function overlay(){
 leaves.forEach(l=>{l.y+=l.v*DT;l.x+=(Math.sin(T+l.p)*20+10)*DT;if(l.y>H)l.y=-10;if(l.x>W)l.x=0;e(l.x,l.y,4,2,mx(l.p>3?'#9bd65a':'#e8c04a','#4a7a3a'),T*2+l.p)});
 if(env>.3)ff.forEach(f=>{const x=f.x+Math.sin(T*.6+f.p)*30,y=f.y+Math.cos(T*.8+f.p)*18,a=env*(.3+.7*Math.sin(T*3+f.p)**2);c.globalAlpha=a*.3;e(x,y,8,8,'#fff7a0');c.globalAlpha=a;e(x,y,2.2,2.2,'#fffbc0')});
 c.globalAlpha=1;if(env>.01){c.fillStyle=`rgba(255,120,60,${env*.09})`;c.fillRect(0,0,W,H);c.fillStyle=`rgba(10,15,60,${env*.2})`;c.fillRect(0,0,W,H)}
}

/* ---------- world setup ---------- */
function setG(key){
 gk=key;animals=[];ripples=[];const g=G[key];
 pond=g&&g.pond?{x:W*.5,y:H*.85,rx:W*.3,ry:H*.085,lily:g.k==='frog'}:{x:W*(Math.random()<.5?.2:.8),y:H*.745,rx:W*.1,ry:H*.02};
 if(!g)['dog','goat','sheep','rabbit','cat','chicken'].forEach(k=>animals.push(mk(k,[.85,1])));
 else{
  for(let i=0;i<g.n;i++){const a=mk(g.k,g.sz);
   if(g.sw&&i<g.sw){a.swim=1;a.x=pond.x+R(-.7,.7)*pond.rx;a.y=pond.y+R(-.5,.5)*pond.ry;a.tm=0;a.sx=a.x;a.sy=a.y}
   else if(g.pond&&g.k==='duck')a.yl=[pond.y+pond.ry+4,gB];
   animals.push(a)}
  for(let i=0;i<(g.fl||0);i++)animals.push(mk(g.k,g.fs,{fly:1,by:R(.1,.45)*H,y:R(.3,.9)*H,tm:0}));
 }
 if(key!=='butterflies')for(let i=0;i<4;i++)animals.push(mk('bfly',[.9,1.2],{fly:1,y:R(.3,.9)*H}));
}

/* ---------- main loop ---------- */
let last=0;
function frame(ts){
 DT=Math.min(.05,(ts-last)/1000||.016);last=ts;T+=DT;env+=(envT-env)*Math.min(1,DT*1.5);
 scenery();blades(false);
 animals.forEach(a=>upd(a,DT));
 animals.filter(a=>!a.fly).sort((a,b)=>a.y-b.y).forEach(draw);
 blades(true);
 animals.filter(a=>a.fly).forEach(draw);
 overlay();requestAnimationFrame(frame);
}

/* ---------- audio (synthesised, no files; muted by default) ---------- */
let ac,ng,mg,nOn=false,mOn=false;const PN=[261.6,293.7,329.6,392,440,523.3,587.3];
function note(f,d,v){const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(mg);o.start(t);o.stop(t+d+.1)}
function chirp(){
 const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='sine';g.gain.setValueAtTime(0,t);
 if(env<.5){const f=R(2200,3600);o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.35,t+.08);o.frequency.exponentialRampToValueAtTime(f*.9,t+.18);g.gain.linearRampToValueAtTime(.05,t+.03);g.gain.linearRampToValueAtTime(0,t+.2)}
 else{o.frequency.value=4300;for(let i=0;i<4;i++){g.gain.setValueAtTime(.02,t+i*.09);g.gain.setValueAtTime(0,t+i*.09+.05)}}
 o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.5);
}
function audio(){
 if(ac){ac.resume();return}
 ac=new(window.AudioContext||window.webkitAudioContext)();
 const n=ac.sampleRate*2,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3}
 const s=ac.createBufferSource(),f=ac.createBiquadFilter();s.buffer=b;s.loop=true;f.type='lowpass';f.frequency.value=600;
 ng=ac.createGain();ng.gain.value=0;mg=ac.createGain();mg.gain.value=0;s.connect(f);f.connect(ng);ng.connect(ac.destination);mg.connect(ac.destination);s.start();
 (function ch(){if(nOn)chirp();setTimeout(ch,R(1200,3500))})();
 let i=2;setInterval(()=>{if(!mOn)return;i=Math.max(0,Math.min(6,i+P([-2,-1,1,2])));note(PN[i],1.8,.5);if(Math.random()<.3)note(PN[i]/2,2.6,.35)},1100);
}
$('#bN').onclick=e=>{audio();nOn=!nOn;ng.gain.setTargetAtTime(nOn?.5:0,ac.currentTime,.3);e.currentTarget.classList.toggle('on',nOn);e.currentTarget.title='Nature sounds ('+(nOn?'on':'off')+')'};
$('#bM').onclick=e=>{audio();mOn=!mOn;mg.gain.setTargetAtTime(mOn?.25:0,ac.currentTime,.3);e.currentTarget.classList.toggle('on',mOn);e.currentTarget.title='Peaceful music ('+(mOn?'on':'off')+')'};

/* ---------- interface ---------- */
const show=id=>{['welcome','select'].forEach(x=>$('#'+x).classList.toggle('hide',x!==id));const n=$('#gname');n.classList.toggle('hide',id!=='garden');if(id==='garden')n.textContent=G[gk].name};
$('#cards').innerHTML=LIST.map((q,i)=>`<button class="card" data-k="${q[0]}" style="--h:${(i*47+90)%360};--d:${(i%5)*.35}s"><i>${q[1]}</i>${q[2]}</button>`).join('');
$('#cards').onclick=e=>{const b=e.target.closest('.card');if(!b)return;setG(b.dataset.k);show('garden')};
$('#enter').onclick=()=>show('select');
$('#bH').onclick=()=>{setG('home');show('welcome')};
$('#bG').onclick=()=>show('select');
$('#bT').onclick=e=>{envT=envT?0:1;e.currentTarget.textContent=envT?'☀️':'🌙'};
const fsb=$('#bF');if(!document.fullscreenEnabled)fsb.style.display='none';
fsb.onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();

addEventListener('resize',seed);
seed();setG('home');requestAnimationFrame(frame);
})();