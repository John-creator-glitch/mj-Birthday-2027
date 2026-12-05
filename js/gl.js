"use strict";
/* ---------- tiny math ---------- */
const M={
 id(){return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])},
 mul(a,b){const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o},
 T(x,y,z){const m=M.id();m[12]=x;m[13]=y;m[14]=z;return m},
 S(x,y,z){const m=M.id();m[0]=x;m[5]=y;m[10]=z;return m},
 RX(a){const c=Math.cos(a),s=Math.sin(a),m=M.id();m[5]=c;m[6]=s;m[9]=-s;m[10]=c;return m},
 RY(a){const c=Math.cos(a),s=Math.sin(a),m=M.id();m[0]=c;m[2]=-s;m[8]=s;m[10]=c;return m},
 RZ(a){const c=Math.cos(a),s=Math.sin(a),m=M.id();m[0]=c;m[1]=s;m[4]=-s;m[5]=c;return m},
 persp(f,a,n,r){const t=1/Math.tan(f/2),m=new Float32Array(16);m[0]=t/a;m[5]=t;m[10]=(r+n)/(n-r);m[11]=-1;m[14]=2*r*n/(n-r);return m},
 look(e,c,u){let z=[e[0]-c[0],e[1]-c[1],e[2]-c[2]];let l=Math.hypot(...z);z=z.map(v=>v/l);let x=[u[1]*z[2]-u[2]*z[1],u[2]*z[0]-u[0]*z[2],u[0]*z[1]-u[1]*z[0]];l=Math.hypot(...x);x=x.map(v=>v/l);const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];
  return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-(x[0]*e[0]+x[1]*e[1]+x[2]*e[2]),-(y[0]*e[0]+y[1]*e[1]+y[2]*e[2]),-(z[0]*e[0]+z[1]*e[1]+z[2]*e[2]),1])},
 nm(m){const a=m[0],b=m[1],c=m[2],d=m[4],e=m[5],f=m[6],g=m[8],h=m[9],i=m[10];const A=e*i-f*h,B=f*g-d*i,C=d*h-e*g;const det=a*A+b*B+c*C||1;
  return new Float32Array([A/det,(c*h-b*i)/det,(b*f-c*e)/det,B/det,(a*i-c*g)/det,(c*d-a*f)/det,C/det,(b*g-a*h)/det,(a*e-b*d)/det])}
};
/* ---------- GL ---------- */
const cv=document.getElementById("gl");
const gl=cv.getContext("webgl",{alpha:false,antialias:true,powerPreference:"high-performance"});
const GLOK=!!gl;
const vs=`attribute vec3 aP;attribute vec3 aN;attribute vec2 aUV;uniform mat4 uM,uVP;uniform mat3 uNM;varying vec3 vN,vW;varying vec2 vUV;void main(){vec4 w=uM*vec4(aP,1.);vW=w.xyz;vN=normalize(uNM*aN);vUV=aUV;gl_Position=uVP*w;}`;
const fs=`precision mediump float;varying vec3 vN,vW;varying vec2 vUV;uniform vec3 uC,uEye,uFogC;uniform sampler2D uT;uniform float uUseT,uEm,uSp,uAlpha,uLit,uFogD,uTime;
void main(){vec3 n=normalize(vN);vec3 base=uUseT>.5?texture2D(uT,vUV).rgb:uC;vec3 k=normalize(vec3(-.45,.75,.6));float d=max(dot(n,k),0.);vec3 v=normalize(uEye-vW);float hm=n.y*.5+.5;
vec3 hemi=mix(vec3(.36,.29,.52),vec3(.88,.82,.97),hm);float rim=pow(1.-max(dot(n,v),0.),3.);float sp=pow(max(dot(reflect(-k,n),v),0.),28.)*uSp;
vec3 lit=base*(hemi*.78+d*vec3(1.,.94,.86)*.72)+rim*vec3(.8,.65,1.)*.22+sp+base*uEm;
vec3 col=mix(base*(1.+uEm),lit,max(uLit,0.));float dist=length(uEye-vW);float f=1.-exp(-uFogD*dist*dist);col=mix(col,uFogC,clamp(f,0.,.92));float soft=uLit<-.5?pow(max(dot(n,v),0.),2.2):1.;gl_FragColor=vec4(col,uAlpha*soft);}`;
function sh(t,s){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o}
const L={};
if(GLOK){
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
["aP","aN","aUV"].forEach(n=>L[n]=gl.getAttribLocation(pr,n));["uM","uVP","uNM","uC","uEye","uT","uUseT","uEm","uSp","uAlpha","uLit","uFogC","uFogD"].forEach(n=>L[n]=gl.getUniformLocation(pr,n));
gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.enableVertexAttribArray(L.aP);gl.enableVertexAttribArray(L.aN);gl.enableVertexAttribArray(L.aUV);
gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
}
function mesh(P,N,U,I){const b=(d,t)=>{const o=gl.createBuffer();gl.bindBuffer(t,o);gl.bufferData(t,d,gl.STATIC_DRAW);return o};return{p:b(new Float32Array(P),gl.ARRAY_BUFFER),n:b(new Float32Array(N),gl.ARRAY_BUFFER),u:b(new Float32Array(U),gl.ARRAY_BUFFER),i:b(new Uint16Array(I),gl.ELEMENT_ARRAY_BUFFER),c:I.length}}
function sphere(a=20,b=28,inside=false){const P=[],N=[],U=[],I=[];for(let i=0;i<=a;i++){const la=Math.PI/2-i*Math.PI/a;for(let j=0;j<=b;j++){const lo=(j/b-.5)*Math.PI*2;const x=Math.cos(la)*Math.sin(lo),y=Math.sin(la),z=Math.cos(la)*Math.cos(lo);P.push(x,y,z);N.push(x,y,z);U.push(j/b,i/a)}}
 for(let i=0;i<a;i++)for(let j=0;j<b;j++){const p=i*(b+1)+j,q=p+b+1;if(inside)I.push(p,p+1,q,p+1,q+1,q);else I.push(p,q,p+1,p+1,q,q+1)}return mesh(P,N,U,I)}
function cyl(rt,rb,s=24){const P=[],N=[],U=[],I=[];const sl=(rb-rt);for(let j=0;j<=s;j++){const a=j/s*Math.PI*2,c=Math.cos(a),n=Math.sin(a);const nl=Math.hypot(1,sl);P.push(c*rt,.5,n*rt,c*rb,-.5,n*rb);N.push(c/nl,-sl/nl,n/nl,c/nl,-sl/nl,n/nl);U.push(j/s,0,j/s,1)}
 for(let j=0;j<s;j++){const p=j*2;I.push(p,p+2,p+1,p+1,p+2,p+3)}
 let o=P.length/3;P.push(0,.5,0);N.push(0,1,0);U.push(0,0);for(let j=0;j<=s;j++){const a=j/s*Math.PI*2;P.push(Math.cos(a)*rt,.5,Math.sin(a)*rt);N.push(0,1,0);U.push(0,0)}for(let j=0;j<s;j++)I.push(o,o+2+j,o+1+j);
 o=P.length/3;P.push(0,-.5,0);N.push(0,-1,0);U.push(0,0);for(let j=0;j<=s;j++){const a=j/s*Math.PI*2;P.push(Math.cos(a)*rb,-.5,Math.sin(a)*rb);N.push(0,-1,0);U.push(0,0)}for(let j=0;j<s;j++)I.push(o,o+1+j,o+2+j);return mesh(P,N,U,I)}
function box(){const P=[],N=[],U=[],I=[];const F=[[0,0,1,1,0,0,0,1,0],[0,0,-1,-1,0,0,0,1,0],[1,0,0,0,0,-1,0,1,0],[-1,0,0,0,0,1,0,1,0],[0,1,0,1,0,0,0,0,-1],[0,-1,0,1,0,0,0,0,1]];
 F.forEach(([nx,ny,nz,ux,uy,uz,vx,vy,vz],f)=>{const o=f*4;for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){P.push((nx+ux*a+vx*b)*.5,(ny+uy*a+vy*b)*.5,(nz+uz*a+vz*b)*.5);N.push(nx,ny,nz);U.push((a+1)/2,1-(b+1)/2)}I.push(o,o+1,o+2,o+1,o+3,o+2)});return mesh(P,N,U,I)}
function plane(){return mesh([-.5,.5,0,.5,.5,0,-.5,-.5,0,.5,-.5,0],[0,0,1,0,0,1,0,0,1,0,0,1],[0,0,1,0,0,1,1,1],[0,2,1,1,2,3])}
function torus(R=.5,r=.06,a=40,b=10){const P=[],N=[],U=[],I=[];for(let i=0;i<=a;i++){const u=i/a*Math.PI*2;for(let j=0;j<=b;j++){const v=j/b*Math.PI*2;const cx=Math.cos(u),sx=Math.sin(u);const x=(R+r*Math.cos(v))*cx,y=(R+r*Math.cos(v))*sx,z=r*Math.sin(v);P.push(x,y,z);N.push(Math.cos(v)*cx,Math.cos(v)*sx,Math.sin(v));U.push(i/a,j/b)}}
 for(let i=0;i<a;i++)for(let j=0;j<b;j++){const p=i*(b+1)+j,q=p+b+1;I.push(p,q,p+1,p+1,q,q+1)}return mesh(P,N,U,I)}
const SPH=sphere(),SKY=sphere(24,40,true),BOX=box(),PLN=plane(),TOR=torus();const cylCache={};const CY=(rt,rb)=>{const k=rt+"_"+rb;return cylCache[k]||(cylCache[k]=cyl(rt,rb))};
/* ---------- textures ---------- */
function texFromCanvas(c,mip=true){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
 if(mip){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}else gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
const TEXCACHE={};
/* load an image as a power-of-two texture; resolves {tex,w,h} (aspect restored by the quad). Missing files resolve null. */
function loadTex(src,size=512){if(TEXCACHE[src])return TEXCACHE[src];return TEXCACHE[src]=new Promise(res=>{const im=new Image();const src2=(window.IMGDATA&&window.IMGDATA[src])||src;
 im.onload=()=>{try{const c=document.createElement("canvas");const ar=im.naturalWidth/im.naturalHeight;c.width=ar>1.4?size*2:size;c.height=ar<.7?size*2:size;const x=c.getContext("2d");x.imageSmoothingQuality="high";x.drawImage(im,0,0,c.width,c.height);res({tex:texFromCanvas(c),w:im.naturalWidth,h:im.naturalHeight})}catch(e){console.warn("texture failed",src,e);res(null)}};im.onerror=()=>res(null);im.src=src2})}

/* ---------- scene graph ---------- */
class Node{constructor(n){this.name=n;this.p=[0,0,0];this.r=[0,0,0];this.s=[1,1,1];this.kids=[];this.mesh=null;this.col=[1,1,1];this.em=0;this.sp=0.08;this.tex=null;this.vis=true;this.par=null;this.alpha=1;this.lit=1;this.rad=0;this.tr=false;this.addv=false;this.dbl=false;this.nofog=false;this._k=null;this._m=null;this.wpos=[0,0,0]}
 add(k){k.par=this;this.kids.push(k);return k}
 local(){const k=this._k,p=this.p,r=this.r,s=this.s;if(k&&k[0]===p[0]&&k[1]===p[1]&&k[2]===p[2]&&k[3]===r[0]&&k[4]===r[1]&&k[5]===r[2]&&k[6]===s[0]&&k[7]===s[1]&&k[8]===s[2])return this._m;
  this._k=[p[0],p[1],p[2],r[0],r[1],r[2],s[0],s[1],s[2]];return this._m=M.mul(M.mul(M.T(p[0],p[1],p[2]),M.mul(M.RZ(r[2]),M.mul(M.RY(r[1]),M.RX(r[0])))),M.S(s[0],s[1],s[2]))}
 draw(pm,pass){if(!this.vis)return;const wm=M.mul(pm,this.local());this.wpos=[wm[12],wm[13],wm[14]];
  if(this.rad&&!FRU.test(wm[12],wm[13],wm[14],this.rad))return;
  if(this.mesh&&(!!this.tr)===(pass===1)){gl.uniformMatrix4fv(L.uM,false,wm);gl.uniformMatrix3fv(L.uNM,false,M.nm(wm));gl.uniform3fv(L.uC,this.col);gl.uniform1f(L.uEm,this.em);gl.uniform1f(L.uSp,this.sp);gl.uniform1f(L.uAlpha,this.alpha);gl.uniform1f(L.uLit,this.lit);gl.uniform1f(L.uFogD,this.nofog?0:FOG.d);
   if(this.tex){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.tex);gl.uniform1i(L.uT,0);gl.uniform1f(L.uUseT,1)}else gl.uniform1f(L.uUseT,0);
   if(this.dbl!==Node._dbl){Node._dbl=this.dbl;this.dbl?gl.disable(gl.CULL_FACE):gl.enable(gl.CULL_FACE)}
   if(pass===1){const a=this.addv?1:0;if(a!==Node._add){Node._add=a;gl.blendFunc(gl.SRC_ALPHA,a?gl.ONE:gl.ONE_MINUS_SRC_ALPHA)}}
   const m=this.mesh;if(m!==Node._mesh){Node._mesh=m;gl.bindBuffer(gl.ARRAY_BUFFER,m.p);gl.vertexAttribPointer(L.aP,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,m.n);gl.vertexAttribPointer(L.aN,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,m.u);gl.vertexAttribPointer(L.aUV,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.i)}
   gl.drawElements(gl.TRIANGLES,m.c,gl.UNSIGNED_SHORT,0)}
  for(const k of this.kids)k.draw(wm,pass)}}
Node._dbl=false;Node._add=0;Node._mesh=null;
const FOG={d:0.0,c:[.36,.27,.62]};
const FRU={p:new Float32Array(24),set(v){const r=(i)=>[v[i],v[4+i],v[8+i],v[12+i]];const r0=r(0),r1=r(1),r2=r(2),r3=r(3);const pl=[r3.map((x,i)=>x+r0[i]),r3.map((x,i)=>x-r0[i]),r3.map((x,i)=>x+r1[i]),r3.map((x,i)=>x-r1[i]),r3.map((x,i)=>x+r2[i]),r3.map((x,i)=>x-r2[i])];pl.forEach((q,k)=>{const l=Math.hypot(q[0],q[1],q[2])||1;for(let i=0;i<4;i++)this.p[k*4+i]=q[i]/l})},
 test(x,y,z,r){for(let k=0;k<6;k++){const o=k*4;if(this.p[o]*x+this.p[o+1]*y+this.p[o+2]*z+this.p[o+3]<-r)return false}return true}};
const hex=h=>[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];
function part(parent,name,m,col,p,s,o={}){const n=new Node(name);n.mesh=m;n.col=hex(col);n.p=p;n.s=s;if(o.r)n.r=o.r;if(o.em)n.em=o.em;if(o.sp!==undefined)n.sp=o.sp;if(o.alpha!==undefined){n.alpha=o.alpha;n.tr=true}if(o.add){n.addv=true;n.tr=true;if(o.lit===undefined)n.lit=-1}if(o.lit!==undefined)n.lit=o.lit;if(o.dbl)n.dbl=true;parent.add(n);return n}
function joint(parent,name,p){const n=new Node(name);n.p=p;parent.add(n);return n}
