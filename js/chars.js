"use strict";
/* ---------- painterly face textures ---------- */
const FACE={
 m:{skin:"#F4D6C1",cx:120,cy:144,rx:68,ry:72,eyes:[[95,138],[145,138]],eyeR:[14,10],mouth:[120,185],nose:[120,164]},
 n:{skin:"#D49E75",cx:120,cy:144,rx:60,ry:74,eyes:[[95,135],[145,135]],eyeR:[13,9],mouth:[120,193],nose:[120,167]}
};
function paintFaceCanvas(key){
 const W=720,H=960,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
 const S=3; // map 240x320 coordinates into 720x960
 const F=FACE[key];
 x.fillStyle=F.skin;x.fillRect(0,0,W,H);
 x.save();x.scale(S,S);

 // Soft volumetric facial shading (forehead, cheeks, jawline, chin)
 const gBase=x.createRadialGradient(120,128,12,120,148,96);
 if(key==="m"){
  gBase.addColorStop(0,"rgba(255,244,236,0.52)");
  gBase.addColorStop(0.55,"rgba(244,214,193,0.08)");
  gBase.addColorStop(1,"rgba(176,120,104,0.34)");
 }else{
  gBase.addColorStop(0,"rgba(238,196,162,0.42)");
  gBase.addColorStop(0.55,"rgba(212,158,117,0.06)");
  gBase.addColorStop(1,"rgba(122,74,48,0.40)");
 }
 x.fillStyle=gBase;x.fillRect(0,0,240,320);

 // Cheekbone blush & warm contour
 for(const sx of [-1,1]){
  const cx=120+sx*38,cy=164;
  const bl=x.createRadialGradient(cx,cy,2,cx,cy,22);
  bl.addColorStop(0,key==="m"?"rgba(226,128,136,0.28)":"rgba(198,122,94,0.16)");
  bl.addColorStop(1,"rgba(226,128,136,0)");
  x.fillStyle=bl;x.beginPath();x.arc(cx,cy,22,0,Math.PI*2);x.fill();
  // Eye socket soft depth
  const es=x.createRadialGradient(120+sx*25,137,4,120+sx*25,137,22);
  es.addColorStop(0,key==="m"?"rgba(154,102,94,0.18)":"rgba(96,58,38,0.26)");
  es.addColorStop(1,"rgba(154,102,94,0)");
  x.fillStyle=es;x.beginPath();x.arc(120+sx*25,137,22,0,Math.PI*2);x.fill();
 }

 // Soft nose bridge highlight & sides
 const nh=x.createLinearGradient(115,130,125,130);
 nh.addColorStop(0,"rgba(120,76,56,0.18)");
 nh.addColorStop(0.5,"rgba(255,244,234,0.34)");
 nh.addColorStop(1,"rgba(120,76,56,0.18)");
 x.fillStyle=nh;x.beginPath();x.roundRect(115,126,10,38,5);x.fill();
 // Nostril soft shadow
 for(const sx of [-1,1]){
  x.fillStyle=key==="m"?"rgba(138,88,74,0.36)":"rgba(98,56,36,0.44)";
  x.beginPath();x.ellipse(120+sx*6,166,3.4,2.0,sx*0.2,0,Math.PI*2);x.fill();
 }
 x.fillStyle=key==="m"?"rgba(168,112,98,0.24)":"rgba(116,70,48,0.30)";
 x.beginPath();x.ellipse(120,169,8,2.6,0,0,Math.PI*2);x.fill();

 // Expressive almond eyes
 for(const [ex,ey] of F.eyes){
  const rx=key==="m"?14:12.5,ry=key==="m"?9.5:8.2;
  const side=ex<120?-1:1;
  // Sclera with top shadow
  x.save();
  x.beginPath();
  x.moveTo(ex-rx,ey);
  x.quadraticCurveTo(ex,ey-ry*1.45,ex+rx,ey);
  x.quadraticCurveTo(ex,ey+ry*1.1,ex-rx,ey);
  x.closePath();
  const gs=x.createLinearGradient(ex,ey-ry,ex,ey+ry);
  gs.addColorStop(0,"#CFC6C2");gs.addColorStop(0.28,"#FAF7F5");gs.addColorStop(1,"#ECE4E0");
  x.fillStyle=gs;x.fill();x.clip();
  // Iris with radial gradient & limbal ring
  const ir=key==="m"?7.4:6.6;
  const gi=x.createRadialGradient(ex,ey+1,1,ex,ey,ir);
  if(key==="m"){gi.addColorStop(0,"#1A0E0A");gi.addColorStop(0.32,"#4D2A1D");gi.addColorStop(0.78,"#321A12");gi.addColorStop(1,"#160B08");}
  else{gi.addColorStop(0,"#120A07");gi.addColorStop(0.35,"#48281A");gi.addColorStop(0.82,"#2B160E");gi.addColorStop(1,"#140A06");}
  x.fillStyle=gi;x.beginPath();x.arc(ex,ey,ir,0,Math.PI*2);x.fill();
  // Pupil
  x.fillStyle="#090606";x.beginPath();x.arc(ex,ey,ir*0.44,0,Math.PI*2);x.fill();
  // Specular catchlights
  x.fillStyle="rgba(255,255,255,0.92)";x.beginPath();x.arc(ex+2.1,ey-2.1,1.7,0,Math.PI*2);x.fill();
  x.fillStyle="rgba(255,244,226,0.55)";x.beginPath();x.arc(ex-2.2,ey+1.8,0.85,0,Math.PI*2);x.fill();
  x.restore();
  // Upper lash line & crease
  x.strokeStyle=key==="m"?"#1E1012":"#140E0D";x.lineWidth=key==="m"?2.8:2.4;x.lineCap="round";
  x.beginPath();x.moveTo(ex-rx-1,ey+0.5);x.quadraticCurveTo(ex,ey-ry*1.45,ex+rx+1,ey+0.5);x.stroke();
  x.strokeStyle=key==="m"?"rgba(128,76,68,0.42)":"rgba(92,56,38,0.45)";x.lineWidth=1.1;
  x.beginPath();x.moveTo(ex-rx*0.8,ey-ry*1.05);x.quadraticCurveTo(ex,ey-ry*1.85,ex+rx*0.85,ey-ry*1.0);x.stroke();
  // Natural eyebrow
  x.strokeStyle=key==="m"?"#231317":"#150F0E";x.lineWidth=key==="m"?3.4:5.6;x.lineCap="round";
  x.beginPath();
  if(key==="m"){x.moveTo(ex-rx*1.05,ey-15+(side<0?1:-2));x.quadraticCurveTo(ex+side*2,ey-22,ex+rx*1.05,ey-15+(side<0?-2:1));}
  else{x.moveTo(ex-rx*1.08,ey-16);x.quadraticCurveTo(ex,ey-22,ex+rx*1.08,ey-16);}
  x.stroke();
 }

 // Nadab: subtle jawline stubble + natural neatly trimmed moustache
 if(key==="n"){
  const jg=x.createRadialGradient(120,202,16,120,206,52);
  jg.addColorStop(0,"rgba(28,18,16,0.16)");jg.addColorStop(0.75,"rgba(28,18,16,0.08)");jg.addColorStop(1,"rgba(28,18,16,0)");
  x.fillStyle=jg;x.beginPath();x.ellipse(120,202,42,32,0,0,Math.PI*2);x.fill();
  x.fillStyle="#181110";
  x.beginPath();
  x.moveTo(95,180);x.bezierCurveTo(106,172,116,176,120,178);
  x.bezierCurveTo(124,176,134,172,145,180);
  x.bezierCurveTo(137,187,127,184,120,183);
  x.bezierCurveTo(113,184,103,187,95,180);
  x.closePath();x.fill();
 }

 // Soft shaded lips
 if(key==="m"){
  const lg=x.createLinearGradient(120,179,120,196);
  lg.addColorStop(0,"#D4656A");lg.addColorStop(0.45,"#B84B52");lg.addColorStop(1,"#DF7E80");
  x.fillStyle=lg;
  x.beginPath();
  x.moveTo(103,185);x.quadraticCurveTo(112,178,120,182);x.quadraticCurveTo(128,178,137,185);
  x.quadraticCurveTo(120,197,103,185);x.closePath();x.fill();
  x.strokeStyle="rgba(116,38,44,0.45)";x.lineWidth=1.0;
  x.beginPath();x.moveTo(104,185);x.quadraticCurveTo(120,188,136,185);x.stroke();
  // subtle lip sheen
  x.fillStyle="rgba(255,232,232,0.42)";x.beginPath();x.ellipse(120,189,6,1.6,0,0,Math.PI*2);x.fill();
 }else{
  const lg=x.createLinearGradient(120,188,120,201);
  lg.addColorStop(0,"#A65E52");lg.addColorStop(0.5,"#8B493F");lg.addColorStop(1,"#B36B5E");
  x.fillStyle=lg;
  x.beginPath();
  x.moveTo(104,193);x.quadraticCurveTo(120,188,136,193);
  x.quadraticCurveTo(120,202,104,193);x.closePath();x.fill();
  x.strokeStyle="rgba(70,32,28,0.45)";x.lineWidth=0.9;
  x.beginPath();x.moveTo(105,193);x.quadraticCurveTo(120,195,135,193);x.stroke();
 }
 x.restore();
 return c;
}
function faceTex(key,cb){
 const F=FACE[key],srcC=paintFaceCanvas(key),W=srcC.width,H=srcC.height;
 const src=srcC.getContext("2d").getImageData(0,0,W,H).data;
 const TW=1024,TH=512,t=document.createElement("canvas");t.width=TW;t.height=TH;const tx=t.getContext("2d");const out=tx.createImageData(TW,TH);const sk=hex(F.skin).map(v=>v*255);
 for(let j=0;j<TH;j++){const lat=Math.PI/2-j/TH*Math.PI;for(let i=0;i<TW;i++){const lon=(i/TW-.5)*Math.PI*2;let r=sk[0],g=sk[1],b=sk[2];
  if(Math.abs(lon)<Math.PI/2){const sx=F.cx+F.rx*Math.cos(lat)*Math.sin(lon),sy=F.cy-F.ry*Math.sin(lat);const px=Math.min(W-1,Math.max(0,Math.round(sx*3))),py=Math.min(H-1,Math.max(0,Math.round(sy*3)));const k=(py*W+px)*4;r=src[k];g=src[k+1];b=src[k+2]}
  const o=(j*TW+i)*4;out.data[o]=r;out.data[o+1]=g;out.data[o+2]=b;out.data[o+3]=255}}
 tx.putImageData(out,0,0);
 const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,t);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 cb(tex);
}
/* ---------- refined characters ---------- */
function limb(parent,name,pos,len,rt,rb,col,end){const j=joint(parent,name,pos);part(j,name+"_m",CY(rt,rb),col,[0,-len/2,0],[1,len,1]);return j}
function build(kind){
 const who=kind==="n"?{skin:"#D49E75",hairC:"#120D0D"}:{skin:"#F4D6C1",hairC:"#231518"};
 const root=new Node("root"),C={root,j:{}},j=C.j;
 const sc=kind==="n"?1.20:1.12;root.s=[sc,sc,sc];
 const hips=joint(root,"hips",[0,.95,0]);j.hips=hips;
 const torso=joint(hips,"torso",[0,0,0]);j.torso=torso;
 const SK=who.skin;
 if(kind==="n"){
  part(hips,"pelvis",SPH,"#F2EAE0",[0,0,0],[.17,.12,.12],{sp:.25});
  part(torso,"chest",CY(.21,.15),"#110E15",[0,.3,0],[1,.61,.73],{sp:.24});
  part(torso,"coatHem",CY(.16,.21),"#110E15",[0,-.16,0],[1,.34,.78],{sp:.22});
  part(torso,"coatGold",CY(.212,.215),"#D5B46B",[0,-.32,0],[1,.02,.79],{em:.16,sp:.82});
  part(torso,"shoulders",SPH,"#110E15",[0,.54,0],[.285,.095,.155],{sp:.24});
  part(torso,"shirt",SPH,"#F2EAE0",[0,.41,.132],[.064,.175,.045],{sp:.32});
  part(torso,"collar",CY(.088,.094),"#110E15",[0,.575,.02],[1,.062,.94],{sp:.3});
  part(torso,"collarG",CY(.092,.097),"#D5B46B",[0,.592,.02],[1,.018,.96],{em:.2,sp:.85});
  part(torso,"trimL",SPH,"#D5B46B",[-.056,.38,.156],[.022,.21,.022],{em:.16,sp:.82,r:[0,0,-.08]});
  part(torso,"trimR",SPH,"#D5B46B",[.056,.38,.156],[.022,.21,.022],{em:.16,sp:.82,r:[0,0,.08]});
  for(let b=0;b<5;b++)part(torso,"btn",SPH,"#E9D3A0",[0,.49-b*.072,.166],[.012,.012,.008],{em:.3,sp:.9});
  part(torso,"brooch",SPH,"#E9D3A0",[.145,.485,.16],[.028,.028,.012],{em:.5,sp:.92});
  part(torso,"chain",TOR,"#D5B46B",[.082,.425,.156],[.072,.042,.02],{em:.28,sp:.88,r:[0,0,.4]});
  part(torso,"chain2",TOR,"#E9D3A0",[.092,.405,.154],[.092,.052,.018],{em:.22,sp:.85,r:[0,0,.35]});
  part(torso,"cape",CY(.16,.36),"#0F0C13",[-.08,.1,-.16],[1.22,1.02,.32],{sp:.2,r:[.09,0,.08]});
  part(torso,"capeTrim",BOX,"#D5B46B",[-.08,-.39,-.16],[.42,.026,.08],{em:.18,sp:.82});
  part(torso,"belt",CY(.156,.156),"#110E15",[0,.03,0],[1,.055,.75],{sp:.45});
  part(torso,"buckle",BOX,"#E9D3A0",[0,.03,.142],[.062,.042,.02],{em:.3,sp:.9});
 }else{
  part(hips,"skirt",CY(.23,.76),"#F7F3EC",[0,-.49,0],[1,1.1,1.1],{sp:.34});j.skirt=hips.kids[hips.kids.length-1];
  part(hips,"skirtOverlay",CY(.29,.70),"#EDE4D3",[0,-.42,0],[1,.76,1.08],{sp:.36,alpha:.85});
  part(hips,"skirtGold",CY(.48,.72),"#E9D3A0",[0,-.66,0],[1,.16,1.08],{em:.14,sp:.7});
  part(hips,"hem",CY(.74,.77),"#D5B46B",[0,-1.03,0],[1,.042,1.1],{em:.25,sp:.85});
  for(let g=0;g<8;g++){const a=g/8*6.283;part(hips,"motif",SPH,"#E9D3A0",[Math.sin(a)*.52,-.74,Math.cos(a)*.52],[.04,.07,.025],{em:.2,sp:.8,r:[0,a,0]});}
  part(torso,"bodice",CY(.19,.128),"#F7F3EC",[0,.3,0],[1,.6,.62],{sp:.36});
  part(torso,"bodiceEmb",SPH,"#E9D3A0",[0,.33,.128],[.11,.18,.038],{em:.18,sp:.78});
  part(torso,"shoulders",SPH,"#F7F3EC",[0,.53,0],[.245,.082,.135],{sp:.32});
  part(torso,"belt",CY(.135,.135),"#D5B46B",[0,.02,0],[1,.055,.64],{em:.22,sp:.86});
  part(torso,"beltGem",SPH,"#FFF4D6",[0,.02,.105],[.025,.02,.015],{em:.55,sp:.95});
  part(torso,"neckline",SPH,"#E9D3A0",[0,.52,.1],[.125,.03,.065],{em:.24,sp:.85});
  part(torso,"brooch",SPH,"#FFF4D6",[0,.5,.165],[.022,.022,.012],{em:.6,sp:.95});
  part(torso,"cape",CY(.17,.45),"#FCF9F4",[0,.12,-.16],[1.24,1.02,.26],{sp:.26,alpha:.9});
  part(torso,"dr1",SPH,"#FCF9F4",[-.21,.5,.02],[.085,.065,.135],{sp:.26});
  part(torso,"dr2",SPH,"#FCF9F4",[.21,.5,.02],[.085,.065,.135],{sp:.26});
 }
 const neck=joint(torso,"neck",[0,.57,0]);part(neck,"neck_m",CY(.052,.06),SK,[0,.04,0],[1,.15,1]);
 const head=joint(neck,"head",[0,.06,0]);j.head=head;
 // Refined head proportions (less oversized/cartoonish)
 const HR=[.195,.225,.185],HC=[0,.205,0];
 const hm=part(head,"head_m",SPH,"#fff",HC,HR);hm.sp=.14;C.headMesh=hm;
 const F=FACE[kind];
 function surf(u,v,off=.0){const lx=(u-F.cx)/F.rx,ly=(F.cy-v)/F.ry;const lz=Math.sqrt(Math.max(0,1-lx*lx-ly*ly));const nx=lx/HR[0]/HR[0],ny=ly/HR[1]/HR[1],nz=lz/HR[2]/HR[2];const nl=Math.hypot(nx,ny,nz);
  return{p:[HC[0]+lx*HR[0]+nx/nl*off,HC[1]+ly*HR[1]+ny/nl*off,HC[2]+lz*HR[2]+nz/nl*off],r:[-Math.asin(ny/nl),Math.atan2(nx,nz),0]}}
 C.lids=F.eyes.map((e)=>{const s=surf(e[0],e[1],.003);const n=part(head,"lid",SPH,SK,s.p,[F.eyeR[0]/F.rx*HR[0]*1.05,F.eyeR[1]/F.ry*HR[1]*1.1,.005],{r:s.r});n.s[1]=.001;n.vis=false;n.sp=0;return n});
 {const s=surf(F.nose[0],F.nose[1],.014);part(head,"nose",SPH,SK,s.p,[.021,.026,.024]);}
 {const s=surf(F.mouth[0],F.mouth[1],.004);const mo=part(head,"mouth",SPH,"#5A1F25",s.p,[.034,.001,.008],{r:s.r});mo.sp=0;mo.vis=false;C.mouth=mo;C.mouthBase=s.p.slice()}
 part(head,"earL",SPH,SK,[-.175,.19,-.01],[.025,.044,.025]);part(head,"earR",SPH,SK,[.175,.19,-.01],[.025,.044,.025]);
 const hair=who.hairC;
 if(kind==="n"){
  // Thick side-swept dark hair with natural layered volume
  part(head,"hair",SPH,hair,[0,.355,-.02],[.185,.115,.19],{sp:.32});
  part(head,"hairBack",SPH,hair,[0,.21,-.09],[.176,.15,.115],{sp:.32});
  part(head,"quiff",SPH,hair,[-.02,.415,.035],[.155,.08,.12],{r:[.28,0,.08],sp:.4});
  part(head,"quiff2",SPH,hair,[.045,.435,.03],[.125,.055,.11],{r:[.22,0,-.22],sp:.45});
  part(head,"quiff3",SPH,hair,[-.07,.395,.05],[.09,.05,.09],{r:[.15,0,.35],sp:.38});
  part(head,"sideL",SPH,hair,[-.168,.27,-.025],[.03,.068,.08]);
  part(head,"sideR",SPH,hair,[.168,.27,-.025],[.03,.068,.08]);
 }else{
  // Long dark wavy hair framing face and flowing over shoulders
  part(head,"hair",SPH,hair,[0,.35,-.02],[.188,.115,.19],{sp:.32});
  part(head,"hairCrown",SPH,hair,[0,.39,-.015],[.17,.07,.16],{sp:.35});
  part(head,"hairB",SPH,hair,[0,-.02,-.115],[.19,.44,.115],{sp:.32});
  part(head,"waveL",SPH,hair,[-.145,.04,-.06],[.07,.24,.085],{r:[0,0,.08],sp:.35});
  part(head,"waveR",SPH,hair,[.145,.04,-.06],[.07,.24,.085],{r:[0,0,-.08],sp:.35});
  part(head,"hairL",SPH,hair,[-.172,.17,-.02],[.032,.145,.095],{sp:.32});
  part(head,"hairR",SPH,hair,[.172,.17,-.02],[.032,.145,.095],{sp:.32});
  // Delicate silver-gold filigree tiara
  for(let i=0;i<9;i++){const a=(i-4)/4*1.05;const x=Math.sin(a)*.145,z=Math.cos(a)*.145*.92;const big=i===4;const mid=i===3||i===5;part(head,"tiara",SPH,"#EBD79E",[x,.375+(big?.042:mid?.022:0)-Math.abs(a)*.024,z+.015],[big?.024:.016,big?.038:mid?.028:.02,.016],{em:.5,sp:.92,r:[0,a,0]});}
  part(head,"jewel",SPH,"#FFF4D6",[0,.405,.152],[.016,.016,.01],{em:.85,sp:.95});
  part(head,"earrL",SPH,"#E9D3A0",[-.182,.125,0],[.013,.028,.013],{em:.45,sp:.9});
  part(head,"earrR",SPH,"#E9D3A0",[.182,.125,0],[.013,.028,.013],{em:.45,sp:.9});
 }
 faceTex(kind,t=>{hm.tex=t});
 const sleeveC=kind==="n"?"#110E15":"#F7F3EC",cuffC=kind==="n"?"#D5B46B":"#E9D3A0";
 const sx=kind==="n"?.265:.235;
 function arm(side){const s=side==="L"?-1:1;const sh=joint(torso,"sh"+side,[s*sx,.52,0]);part(sh,"up",CY(.052,.047),sleeveC,[0,-.15,0],[1,.3,1],{sp:.2});const el=joint(sh,"el"+side,[0,-.3,0]);part(el,"fo",CY(.046,.04),sleeveC,[0,-.14,0],[1,.28,1],{sp:.2});part(el,"cuff",CY(.05,.05),cuffC,[0,-.27,0],[1,.036,1],{em:.18,sp:.82});part(el,"hand",SPH,SK,[0,-.325,0],[.046,.058,.036]);part(sh,"jt",SPH,sleeveC,[0,0,0],[.058,.058,.058]);j["sh"+side]=sh;j["el"+side]=el}
 arm("L");arm("R");
 function leg(side){const s=side==="L"?-1:1;const hp=joint(hips,"hp"+side,[s*.09,-.02,0]);const col=kind==="n"?"#F2EAE0":"#F7F3EC";
  if(kind==="n"){part(hp,"th",CY(.085,.068),col,[0,-.22,0],[1,.45,1],{sp:.22});const kn=joint(hp,"kn"+side,[0,-.45,0]);part(kn,"sn",CY(.065,.05),col,[0,-.2,0],[1,.42,1],{sp:.22});part(kn,"shoe",SPH,"#1A151B",[0,-.43,.05],[.07,.045,.13],{sp:.6});part(kn,"shoeG",SPH,"#D5B46B",[0,-.41,.07],[.045,.02,.04],{sp:.85,em:.18});j["kn"+side]=kn}
  else{const kn=joint(hp,"kn"+side,[0,-.45,0]);part(kn,"shoe",SPH,"#E9D3A0",[0,-.43,.05],[.058,.038,.11],{sp:.7});j["kn"+side]=kn}
  j["hp"+side]=hp}
 leg("L");leg("R");
 C.kind=kind;C.anim="idle";C.t0=0;C.cur={};C.blink=2+Math.random()*3;C.blinkT=-1;C.talk=false;C.base=[0,0,0];return C}
/* ---------- animation ---------- */
const NAMES=["hips","torso","head","shL","shR","elL","elR","hpL","hpR","knL","knR","skirt"];
function setT(C,tg,name,rx=0,ry=0,rz=0){tg[name]=[rx,ry,rz]}
function animate(C,t,dt){
 const a=C.anim,tg={};const ph=t*6.2+(C.kind==="m"?0:Math.PI);let y=0;
 const brth=Math.sin(t*2)*.012;
 setT(C,tg,"torso",brth,0,0);setT(C,tg,"head",0,Math.sin(t*.6)*.16,Math.sin(t*.45)*.025);setT(C,tg,"shL",0,0,.1);setT(C,tg,"shR",0,0,-.1);setT(C,tg,"elL",-.1,0,0);setT(C,tg,"elR",-.1,0,0);
 let talking=C.talk;
 if(a==="wave"){setT(C,tg,"shR",0,0,-2.0);setT(C,tg,"elR",0,0,-.5-Math.sin(t*9)*.4);setT(C,tg,"head",0,.1,-.08);talking=C.talk}
 if(a==="walk"){y=Math.abs(Math.sin(ph))*.025;const s=Math.sin(ph);setT(C,tg,"hpL",-s*.52,0,0);setT(C,tg,"hpR",s*.52,0,0);setT(C,tg,"knL",Math.max(0,s)*.72,0,0);setT(C,tg,"knR",Math.max(0,-s)*.72,0,0);setT(C,tg,"shL",s*.42,0,.08);setT(C,tg,"shR",-s*.42,0,-.08);setT(C,tg,"elL",-.3,0,0);setT(C,tg,"elR",-.3,0,0);setT(C,tg,"torso",.04,s*.08,0);if(C.j.skirt)setT(C,tg,"skirt",s*.12,0,Math.sin(ph*.5)*.045)}
 if(a==="talk"){talking=true;setT(C,tg,"shR",-.6,0,-.45+Math.sin(t*3)*.1);setT(C,tg,"elR",-.9,0,0);setT(C,tg,"shL",-.2,0,.2);setT(C,tg,"head",Math.sin(t*3.3)*.04,Math.sin(t*.9)*.12,0)}
 if(a==="blow"){setT(C,tg,"torso",.12,0,0);setT(C,tg,"head",.12,0,0);setT(C,tg,"shR",-.65,0,-.55);setT(C,tg,"elR",-.35,0,.7);setT(C,tg,"shL",-.1,0,.15)}
 if(a==="cut"){setT(C,tg,"torso",.14,0,0);setT(C,tg,"head",.16,0,0);setT(C,tg,"shR",-.2,0,-.75);setT(C,tg,"elR",-.3,0,.45);setT(C,tg,"shL",-.15,0,.2)}
 if(a==="lookUp"){setT(C,tg,"shL",-.12,0,.55);setT(C,tg,"shR",-.12,0,-.55);setT(C,tg,"elL",-.45,0,.12);setT(C,tg,"elR",-.45,0,-.12);setT(C,tg,"head",-.55,0,0)}
 if(a==="present"){setT(C,tg,"shR",-1.2,0,-.35);setT(C,tg,"elR",-.4,0,0);setT(C,tg,"shL",-.3,0,.15);setT(C,tg,"torso",.04,-.12,0);setT(C,tg,"head",0,-.15,0)}
 if(a==="celebrate"){const c=Math.sin(t*4),bounce=Math.max(0,Math.sin(t*5));y=bounce*.04;setT(C,tg,"shL",0,0,2.35+c*.16);setT(C,tg,"shR",0,0,-2.35-c*.16);setT(C,tg,"elL",0,0,.25);setT(C,tg,"elR",0,0,-.25);setT(C,tg,"hpL",-.16,0,0);setT(C,tg,"hpR",.16,0,0);setT(C,tg,"torso",-.04,0,c*.025);setT(C,tg,"head",-.06,Math.sin(t*2)*.08,0);talking=true}
 if(a==="surprise"){setT(C,tg,"shL",-.3,0,.35);setT(C,tg,"shR",-1.2,.5,-.2);setT(C,tg,"elR",-1.9,0,0);setT(C,tg,"head",-.12,0,.04);setT(C,tg,"torso",-.05,0,0);C.surp=1}else C.surp=0;
 if(a==="curtsy"){const c=(Math.sin(t*2.2-1.57)+1)/2;y=-c*.2;setT(C,tg,"hpL",-c*.5,0,0);setT(C,tg,"hpR",c*.1,0,0);setT(C,tg,"knL",c*1.0,0,0);setT(C,tg,"knR",c*.9,0,0);setT(C,tg,"torso",c*.14,0,0);setT(C,tg,"head",c*.18,0,0);setT(C,tg,"shL",0,0,.35);setT(C,tg,"shR",0,0,-.35)}
 if(a==="idle"&&C.kind==="m"){setT(C,tg,"shR",-.15,0,-.12)}
 for(const n of NAMES){const jn=C.j[n];if(!jn)continue;const g=tg[n]||[0,0,0];const fz=(n==='shL'||n==='shR'||n==='elL'||n==='elR')?-1:1;for(let i=0;i<3;i++){const gv=i===2?g[i]*fz:g[i];jn.r[i]+=(gv-jn.r[i])*Math.min(1,dt*9)}}
 C.j.hips.p[1]=.95+y;
 C.blink-=dt;if(C.blink<=0&&C.blinkT<0){C.blinkT=0;C.blink=2+Math.random()*3.5}
 let lid=0;if(C.blinkT>=0){C.blinkT+=dt;const k=C.blinkT/.18;lid=k<.5?k*2:(k<1?(1-k)*2:0);if(k>=1)C.blinkT=-1}
 if(C.surp)lid=-.2;
 for(const l of C.lids){l.vis=lid>.02;l.s[1]=Math.max(.001,lid)*(l.full||.025);}
 const mo=C.mouth;if(talking){const o=Math.max(0,Math.sin(t*14)*.5+Math.sin(t*9.3)*.4+.1);mo.vis=o>.12;mo.s[1]=.004+o*.024;mo.s[0]=.026+o*.01}else{mo.vis=C.surp>0;mo.s[1]=.018;mo.s[0]=.018}
}
function initLids(C){const F=FACE[C.kind];const HR=[.195,.225,.185];for(const l of C.lids){l.full=F.eyeR[1]/F.ry*HR[1]*1.1}}
const _anim=animate;
