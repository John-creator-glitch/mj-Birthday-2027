"use strict";
/* ---------- face textures ---------- */
const FACE={
 m:{skin:"#F6DCC8",cx:120,cy:144,rx:68,ry:72,svg:`<ellipse cx="94" cy="138" rx="16" ry="11.5" fill="#fff"/><ellipse cx="146" cy="138" rx="16" ry="11.5" fill="#fff"/><circle cx="94" cy="138" r="8.6" fill="#3B2219"/><circle cx="146" cy="138" r="8.6" fill="#3B2219"/><circle cx="94" cy="138" r="4.2" fill="#120B09"/><circle cx="146" cy="138" r="4.2" fill="#120B09"/><circle cx="98" cy="134" r="2.5" fill="#fff"/><circle cx="150" cy="134" r="2.5" fill="#fff"/><path d="M75 130 Q94 120 113 130" fill="none" stroke="#241317" stroke-width="2.6" stroke-linecap="round"/><path d="M127 130 Q146 120 165 130" fill="none" stroke="#241317" stroke-width="2.6" stroke-linecap="round"/><path d="M76 117 Q93 105 111 114" fill="none" stroke="#2A171B" stroke-width="3.2" stroke-linecap="round"/><path d="M129 114 Q147 105 164 117" fill="none" stroke="#2A171B" stroke-width="3.2" stroke-linecap="round"/><path d="M118 154 Q115 167 120 170 Q125 170 123 164" fill="none" stroke="#D7A186" stroke-width="2.2" stroke-linecap="round"/><path d="M101 186 Q120 201 139 186 Q120 193 101 186Z" fill="#D46668" stroke="#C8585B" stroke-width="2.8" stroke-linejoin="round"/><circle cx="80" cy="172" r="11" fill="#F2A9A0" opacity=".28"/><circle cx="160" cy="172" r="11" fill="#F2A9A0" opacity=".28"/>`,
  eyes:[[94,138],[146,138]],eyeR:[16,12],mouth:[120,188],nose:[120,165]},
 n:{skin:"#D49E75",cx:120,cy:144,rx:60,ry:74,svg:`<ellipse cx="84" cy="166" rx="14" ry="9" fill="#E6B892" opacity=".35"/><ellipse cx="156" cy="166" rx="14" ry="9" fill="#E6B892" opacity=".35"/><ellipse cx="94" cy="134" rx="14" ry="9.5" fill="#fff"/><ellipse cx="146" cy="134" rx="14" ry="9.5" fill="#fff"/><circle cx="94" cy="135" r="7.4" fill="#3D2216"/><circle cx="146" cy="135" r="7.4" fill="#3D2216"/><circle cx="94" cy="135" r="3.6" fill="#0F0A09"/><circle cx="146" cy="135" r="3.6" fill="#0F0A09"/><circle cx="97" cy="132" r="2.2" fill="#fff"/><circle cx="149" cy="132" r="2.2" fill="#fff"/><path d="M78 128 Q94 121 110 128" fill="none" stroke="#150F0E" stroke-width="2.8"/><path d="M130 128 Q146 121 162 128" fill="none" stroke="#150F0E" stroke-width="2.8"/><path d="M78 119 Q92 107 112 113" fill="none" stroke="#150F0E" stroke-width="6" stroke-linecap="round"/><path d="M128 113 Q148 107 162 119" fill="none" stroke="#150F0E" stroke-width="6" stroke-linecap="round"/><path d="M118 141 Q112 167 120 172 Q129 172 124 160" fill="none" stroke="#A8704C" stroke-width="2.4" stroke-linecap="round"/><path d="M84 198 Q120 242 156 198 Q144 230 120 236 Q96 230 84 198Z" fill="#150F0E" opacity=".16"/><path d="M93 181 C105 173 116 177 120 179 C124 177 135 173 147 181 C138 188 128 185 120 185 C112 185 102 188 93 181Z" fill="#16100F"/><path d="M102 195 Q120 209 138 195 Q120 199 102 195Z" fill="#B86B5E" stroke="#8C4B3D" stroke-width="2" stroke-linejoin="round"/>`,
  eyes:[[94,135],[146,135]],eyeR:[14,10],mouth:[120,197],nose:[120,169]}
};
function faceTex(key,cb){const F=FACE[key];const W=720,H=960;const img=new Image();
 img.onload=()=>{const c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");x.fillStyle=F.skin;x.fillRect(0,0,W,H);x.drawImage(img,0,0,W,H);const src=x.getImageData(0,0,W,H).data;
  const TW=1024,TH=512,t=document.createElement("canvas");t.width=TW;t.height=TH;const tx=t.getContext("2d");const out=tx.createImageData(TW,TH);const sk=hex(F.skin).map(v=>v*255);
  for(let j=0;j<TH;j++){const lat=Math.PI/2-j/TH*Math.PI;for(let i=0;i<TW;i++){const lon=(i/TW-.5)*Math.PI*2;let r=sk[0],g=sk[1],b=sk[2];
    if(Math.abs(lon)<Math.PI/2){const sx=F.cx+F.rx*Math.cos(lat)*Math.sin(lon),sy=F.cy-F.ry*Math.sin(lat);const px=Math.min(W-1,Math.max(0,Math.round(sx*3))),py=Math.min(H-1,Math.max(0,Math.round(sy*3)));const k=(py*W+px)*4;r=src[k];g=src[k+1];b=src[k+2]}
    const o=(j*TW+i)*4;out.data[o]=r;out.data[o+1]=g;out.data[o+2]=b;out.data[o+3]=255}}
  tx.putImageData(out,0,0);const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);cb(tex)};
 img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 320" width="${W}" height="${H}">${F.svg}</svg>`)}
/* ---------- characters ---------- */
function limb(parent,name,pos,len,rt,rb,col,end){const j=joint(parent,name,pos);part(j,name+"_m",CY(rt,rb),col,[0,-len/2,0],[1,len,1]);return j}
function build(kind){
 const who=kind==="n"?{skin:"#D49E75",hairC:"#120D0D"}:{skin:"#F6DCC8",hairC:"#231518"};
 const root=new Node("root"),C={root,j:{}},j=C.j;
 const sc=kind==="n"?1.18:1.12;root.s=[sc,sc,sc];
 const hips=joint(root,"hips",[0,.95,0]);j.hips=hips;
 const torso=joint(hips,"torso",[0,0,0]);j.torso=torso;
 const SK=who.skin;
 if(kind==="n"){
  part(hips,"pelvis",SPH,"#F2EAE0",[0,0,0],[.17,.12,.12],{sp:.25});
  part(torso,"chest",CY(.205,.155),"#120F16",[0,.3,0],[1,.6,.74],{sp:.22});
  part(torso,"shoulders",SPH,"#120F16",[0,.53,0],[.275,.095,.155],{sp:.22});
  part(torso,"shirt",SPH,"#F2EAE0",[0,.41,.13],[.065,.17,.045],{sp:.3});
  part(torso,"collar",CY(.09,.095),"#120F16",[0,.57,.02],[1,.06,.95],{sp:.3});
  part(torso,"collarG",CY(.093,.098),"#D5B46B",[0,.585,.02],[1,.018,.97],{em:.16,sp:.8});
  part(torso,"trimL",SPH,"#D5B46B",[-.058,.38,.155],[.022,.2,.022],{em:.15,sp:.8,r:[0,0,-.08]});
  part(torso,"trimR",SPH,"#D5B46B",[.058,.38,.155],[.022,.2,.022],{em:.15,sp:.8,r:[0,0,.08]});
  for(let b=0;b<4;b++)part(torso,"btn",SPH,"#E9D3A0",[0,.47-b*.08,.165],[.013,.013,.008],{em:.25,sp:.85});
  part(torso,"brooch",SPH,"#E9D3A0",[.14,.48,.16],[.026,.026,.012],{em:.45,sp:.9});
  part(torso,"chain",TOR,"#D5B46B",[.08,.42,.155],[.07,.04,.02],{em:.25,sp:.85,r:[0,0,.4]});
  part(torso,"cape",CY(.16,.32),"#100D14",[-.08,.12,-.16],[1.15,.95,.32],{sp:.2,r:[.08,0,.08]});
  part(torso,"capeTrim",BOX,"#D5B46B",[-.08,-.34,-.16],[.38,.025,.08],{em:.15,sp:.8});
  part(torso,"belt",CY(.162,.162),"#120F16",[0,.03,0],[1,.055,.76],{sp:.4});
  part(torso,"buckle",BOX,"#E9D3A0",[0,.03,.145],[.065,.045,.02],{em:.25,sp:.85});
 }else{
  part(hips,"skirt",CY(.26,.72),"#F6F2EA",[0,-.48,0],[1,1.08,1.08],{sp:.32});j.skirt=hips.kids[hips.kids.length-1];
  part(hips,"skirtGold",CY(.46,.70),"#E9D3A0",[0,-.62,0],[1,.18,1.06],{em:.12,sp:.65});
  part(hips,"hem",CY(.71,.74),"#D5B46B",[0,-1.02,0],[1,.04,1.09],{em:.22,sp:.8});
  part(torso,"bodice",CY(.2,.135),"#F6F2EA",[0,.3,0],[1,.6,.62],{sp:.34});
  part(torso,"bodiceEmb",SPH,"#E9D3A0",[0,.33,.13],[.12,.18,.04],{em:.15,sp:.7});
  part(torso,"shoulders",SPH,"#F6F2EA",[0,.53,0],[.25,.085,.14],{sp:.3});
  part(torso,"belt",CY(.14,.14),"#D5B46B",[0,.02,0],[1,.055,.64],{em:.18,sp:.8});
  part(torso,"neckline",SPH,"#E9D3A0",[0,.52,.1],[.13,.032,.07],{em:.2,sp:.8});
  part(torso,"brooch",SPH,"#FFF4D6",[0,.5,.17],[.024,.024,.012],{em:.55,sp:.9});
  part(torso,"cape",CY(.18,.42),"#FBF8F2",[0,.14,-.16],[1.2,.98,.26],{sp:.25,alpha:.92});
  part(torso,"dr1",SPH,"#FBF8F2",[-.22,.5,.02],[.09,.07,.14],{sp:.25});
  part(torso,"dr2",SPH,"#FBF8F2",[.22,.5,.02],[.09,.07,.14],{sp:.25});
 }
 const neck=joint(torso,"neck",[0,.57,0]);part(neck,"neck_m",CY(.058,.066),SK,[0,.04,0],[1,.14,1]);
 const head=joint(neck,"head",[0,.06,0]);j.head=head;
 const hm=part(head,"head_m",SPH,"#fff",[0,.22,0],[.23,.255,.215]);hm.sp=.18;C.headMesh=hm;
 const F=FACE[kind];const HR=[.23,.255,.215],HC=[0,.22,0];
 function surf(u,v,off=.0){const lx=(u-F.cx)/F.rx,ly=(F.cy-v)/F.ry;const lz=Math.sqrt(Math.max(0,1-lx*lx-ly*ly));const nx=lx/HR[0]/HR[0],ny=ly/HR[1]/HR[1],nz=lz/HR[2]/HR[2];const nl=Math.hypot(nx,ny,nz);
  return{p:[HC[0]+lx*HR[0]+nx/nl*off,HC[1]+ly*HR[1]+ny/nl*off,HC[2]+lz*HR[2]+nz/nl*off],r:[-Math.asin(ny/nl),Math.atan2(nx,nz),0]}}
 C.lids=F.eyes.map((e,i)=>{const s=surf(e[0],e[1],.003);const n=part(head,"lid",SPH,SK,s.p,[F.eyeR[0]/F.rx*HR[0]*1.05,F.eyeR[1]/F.ry*HR[1]*1.1,.006],{r:s.r});n.s[1]=.001;n.vis=false;n.sp=0;return n});
 {const s=surf(F.nose[0],F.nose[1],.012);part(head,"nose",SPH,SK,s.p,[.026,.03,.03]);}
 {const s=surf(F.mouth[0],F.mouth[1],.004);const mo=part(head,"mouth",SPH,"#5A1F25",s.p,[.04,.001,.01],{r:s.r});mo.sp=0;mo.vis=false;C.mouth=mo;C.mouthBase=s.p.slice()}
 part(head,"earL",SPH,SK,[-.2,.2,-.01],[.03,.05,.03]);part(head,"earR",SPH,SK,[.2,.2,-.01],[.03,.05,.03]);
 const hair=who.hairC;
 if(kind==="n"){
  part(head,"hair",SPH,hair,[0,.385,-.025],[.212,.13,.215],{sp:.35});part(head,"hairBack",SPH,hair,[0,.22,-.1],[.2,.17,.13],{sp:.35});part(head,"quiff",SPH,hair,[0,.46,.04],[.17,.09,.13],{r:[.3,0,0],sp:.45});part(head,"quiff2",SPH,hair,[.03,.49,.03],[.12,.05,.12],{r:[.2,0,-.2],sp:.5});
  part(head,"sideL",SPH,hair,[-.19,.3,-.03],[.035,.07,.09]);part(head,"sideR",SPH,hair,[.19,.3,-.03],[.035,.07,.09]);
 }else{
  part(head,"hair",SPH,hair,[0,.385,-.025],[.212,.13,.215],{sp:.3});
  part(head,"hairB",SPH,hair,[0,.0,-.12],[.2,.42,.12],{sp:.3});
  part(head,"hairL",SPH,hair,[-.2,.17,-.03],[.035,.14,.11],{sp:.3});part(head,"hairR",SPH,hair,[.2,.17,-.03],[.035,.14,.11],{sp:.3});
  for(let i=0;i<7;i++){const a=(i-3)/3*1.0;const x=Math.sin(a)*.17,z=Math.cos(a)*.17*.9+.0;const big=i===3;part(head,"tiara",SPH,"#E9D3A0",[x,.405+(big?.045:.0)-Math.abs(a)*.03,z*.9+.01],[big?.032:.022,big?.045:.03,.022],{em:.45,sp:.8,r:[0,a,0]});}
  part(head,"jewel",SPH,"#F3C9D6",[0,.435,.18],[.018,.018,.012],{em:.8,sp:.9});
  part(head,"earrL",SPH,"#E9D3A0",[-.205,.12,.0],[.016,.03,.016],{em:.4,sp:.8});part(head,"earrR",SPH,"#E9D3A0",[.205,.12,.0],[.016,.03,.016],{em:.4,sp:.8});
 }
 faceTex(kind,t=>{hm.tex=t});
 const sleeveC=kind==="n"?"#120F16":"#F6F2EA",cuffC=kind==="n"?"#D5B46B":"#E9D3A0";
 const sx=kind==="n"?.26:.24;
 function arm(side){const s=side==="L"?-1:1;const sh=joint(torso,"sh"+side,[s*sx,.52,0]);const up=part(sh,"up",CY(.055,.05),sleeveC,[0,-.15,0],[1,.3,1],{sp:.18});const el=joint(sh,"el"+side,[0,-.3,0]);part(el,"fo",CY(.048,.042),sleeveC,[0,-.14,0],[1,.28,1],{sp:.18});part(el,"cuff",CY(.052,.052),cuffC,[0,-.27,0],[1,.035,1],{em:.15,sp:.75});part(el,"hand",SPH,SK,[0,-.325,0],[.05,.062,.04]);part(sh,"jt",SPH,sleeveC,[0,0,0],[.062,.062,.062]);j["sh"+side]=sh;j["el"+side]=el}
 arm("L");arm("R");
 function leg(side){const s=side==="L"?-1:1;const hp=joint(hips,"hp"+side,[s*.09,-.02,0]);const col=kind==="n"?"#F2EAE0":"#F6F2EA";
  if(kind==="n"){part(hp,"th",CY(.085,.068),col,[0,-.22,0],[1,.45,1],{sp:.2});const kn=joint(hp,"kn"+side,[0,-.45,0]);part(kn,"sn",CY(.065,.05),col,[0,-.2,0],[1,.42,1],{sp:.2});part(kn,"shoe",SPH,"#1A151B",[0,-.43,.05],[.07,.045,.13],{sp:.55});part(kn,"shoeG",SPH,"#D5B46B",[0,-.41,.07],[.045,.02,.04],{sp:.8,em:.15});j["kn"+side]=kn}
  else{const kn=joint(hp,"kn"+side,[0,-.45,0]);part(kn,"shoe",SPH,"#E9D3A0",[0,-.43,.05],[.06,.04,.11],{sp:.65});j["kn"+side]=kn}
  j["hp"+side]=hp}
 leg("L");leg("R");
 C.kind=kind;C.anim="idle";C.t0=0;C.cur={};C.blink=2+Math.random()*3;C.blinkT=-1;C.talk=false;C.base=[0,0,0];return C}
/* ---------- animation ---------- */
const NAMES=["hips","torso","head","shL","shR","elL","elR","hpL","hpR","knL","knR","skirt"];
function setT(C,tg,name,rx=0,ry=0,rz=0){tg[name]=[rx,ry,rz]}
function animate(C,t,dt){
 const a=C.anim,tg={};const ph=t*6.2+(C.kind==="m"?0:Math.PI);let y=0;
 const brth=Math.sin(t*2)*.012;
 setT(C,tg,"torso",brth,0,0);setT(C,tg,"head",0,Math.sin(t*.6)*.18,Math.sin(t*.45)*.03);setT(C,tg,"shL",0,0,.1);setT(C,tg,"shR",0,0,-.1);setT(C,tg,"elL",-.1,0,0);setT(C,tg,"elR",-.1,0,0);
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
 C.j.hips.p[1]=.95+(C.j.hips.p[1]-.95)*.7+y*.3;C.j.hips.p[1]=.95+y+(a==="curtsy"?0:0);
 // blink
 C.blink-=dt;if(C.blink<=0&&C.blinkT<0){C.blinkT=0;C.blink=2+Math.random()*3.5}
 let lid=0;if(C.blinkT>=0){C.blinkT+=dt;const k=C.blinkT/.18;lid=k<.5?k*2:(k<1?(1-k)*2:0);if(k>=1)C.blinkT=-1}
 if(C.surp)lid=-.2;
 for(const l of C.lids){l.vis=lid>.02;l.s[1]=Math.max(.001,lid)*(l.full||.03);}
 // mouth
 const mo=C.mouth;if(talking){const o=Math.max(0,Math.sin(t*14)*.5+Math.sin(t*9.3)*.4+.1);mo.vis=o>.12;mo.s[1]=.004+o*.03;mo.s[0]=.03+o*.012}else{mo.vis=C.surp>0;mo.s[1]=.022;mo.s[0]=.022}
}
/* lid fix: store full height once */
function initLids(C){const F=FACE[C.kind];const HR=[.23,.255,.215];for(const l of C.lids){l.full=F.eyeR[1]/F.ry*HR[1]*1.1}}
const _anim=animate;
