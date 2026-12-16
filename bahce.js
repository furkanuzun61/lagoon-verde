// Ortak alanlar: zemin, havuzlar, otopark, bar, kaydirak, spor alani, bitkiler.
// Yerlesim kusbakisi render'dan, havuz kotlari (-1.20 / +0.20) mimari projeden.
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export default async function bahce({T,S,M,CX,CY,TW,TH,px,tuval,env,dalga,mobil,aniso,LAGUN,ADA,COCUK,HAVUZ,SEMSIYE,KULUBE,ARABA,blok,ciz}){
 let th=77;const rn=()=>(th=th*16807%2147483647)/2147483647;
 const G=new T.Group();S.add(G);
 const [O,r1,r2,rs]=await Promise.all([fetch('ortak.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw r;return r.json()}),...['m1.png','m2.png','su.jpg'].map(u=>new T.TextureLoader().loadAsync(u))]);
 for(const t of[r1,r2,rs]){t.colorSpace=T.NoColorSpace;t.generateMipmaps=true;t.anisotropy=aniso}
 const L=(c,o)=>new T.MeshLambertMaterial({color:c,...o}),P=(c,r,o)=>new T.MeshStandardMaterial({color:c,roughness:r,envMap:env,envMapIntensity:.6,...o});
 const tek=(f,n=512)=>{const t=tuval(n,n,f);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=aniso;return t};
 const leke=(g,w,n,r0,r1,f)=>{for(let i=0;i<n;i++){const x=rn()*w,y=rn()*w,r=r0+rn()*(r1-r0);g.fillStyle=f();for(const a of[-w,0,w])for(const b of[-w,0,w])if(x+a>-r&&x+a<w+r&&y+b>-r&&y+b<w+r){g.beginPath();g.arc(x+a,y+b,r,0,7);g.fill()}}};
 const tCim=tek((g,w)=>{g.fillStyle='#4b7a26';g.fillRect(0,0,w,w);leke(g,w,60,20,60,()=>`hsla(${84+rn()*16},50%,${22+rn()*14}%,.12)`);for(let i=0;i<15000;i++){const x=rn()*w,y=rn()*w,a=rn()*6.3,l=4+rn()*8;g.strokeStyle=`hsla(${76+rn()*26},${42+rn()*22}%,${18+rn()*26}%,.6)`;g.lineWidth=1.1;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}});
 const tAsf=tek((g,w)=>{g.fillStyle='#4a4a4d';g.fillRect(0,0,w,w);for(let i=0;i<26000;i++){const v=40+rn()*75;g.fillStyle=`rgba(${v},${v},${v+3},.5)`;g.fillRect(rn()*w,rn()*w,1+rn()*1.6,1+rn()*1.6)}leke(g,w,14,30,80,()=>'rgba(20,20,24,.05)')});
 const tTas=tek((g,w)=>{g.fillStyle='#a89c91';g.fillRect(0,0,w,w);for(let j=0;j<8;j++)for(let i=-1;i<5;i++){const x=i*128+(j%2)*64,y=j*64,v=rn()*12-6;g.fillStyle=`rgb(${176+v},${164+v},${153+v})`;g.fillRect(x+1.5,y+1.5,125,61);for(let k=0;k<26;k++){g.fillStyle=`rgba(${rn()>.5?'255,250,245':'90,80,72'},.06)`;g.fillRect(x+2+rn()*110,y+2+rn()*56,4+rn()*18,1+rn()*3)}}});
 const tArn=tek((g,w)=>{g.fillStyle='#5f5954';g.fillRect(0,0,w,w);const n=9,d=w/n,R=(i,j,k)=>{const q=Math.sin(((i+n)%n)*12.9+((j+n)%n)*78.2+k*37.7)*43758.5;return q-Math.floor(q)};for(let j=-1;j<=n;j++)for(let i=-1;i<=n;i++){const x=(i+.5+(j%2?.5:0))*d+(R(i,j,1)-.5)*d*.22,y=(j+.5)*d+(R(i,j,2)-.5)*d*.2,v=R(i,j,3)*34;g.fillStyle=`rgb(${126+v},${119+v},${112+v*.9})`;g.beginPath();for(let k=0;k<9;k++){const a=k/9*6.283,r=d*(.43+R(i+k,j,4)*.1);g.lineTo(x+Math.cos(a)*r*1.06,y+Math.sin(a)*r*.96)}g.closePath();g.fill();g.fillStyle='rgba(255,250,240,.08)';g.beginPath();g.arc(x-d*.1,y-d*.1,d*.22,0,7);g.fill()}});
 const tKum=tek((g,w)=>{g.fillStyle='#cbb193';g.fillRect(0,0,w,w);leke(g,w,90,14,70,()=>`rgba(${rn()>.5?'236,214,184':'168,140,110'},.07)`);for(let i=0;i<12000;i++){g.fillStyle=`rgba(${rn()>.5?'240,222,196':'140,112,84'},.16)`;g.fillRect(rn()*w,rn()*w,1+rn()*2,1+rn()*1.5)}});
 const tKal=tek((g,w)=>{g.fillStyle='#b5b2ad';g.fillRect(0,0,w,w);for(let j=0;j<4;j++)for(let i=0;i<4;i++){const v=rn()*10-5;g.fillStyle=`rgb(${200+v},${197+v},${192+v})`;g.fillRect(i*128+1.5,j*128+1.5,125,125)}for(let i=0;i<5000;i++){g.fillStyle=`rgba(${rn()>.5?'255,255,255':'110,105,100'},.1)`;g.fillRect(rn()*w,rn()*w,2,1)}});
 // zemin: katman maskeleriyle karisim
 const ze=L('#fff',{transparent:true,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1});ze.defines={USE_UV:''};
 const U={m1:r1,m2:r2,tC:tCim,tA:tAsf,tT:tTas,tR:tArn,tK:tKum,tS:tKal};
 ze.onBeforeCompile=s=>{for(const k in U)s.uniforms[k]={value:U[k]};s.uniforms.ol={value:new T.Vector2(TW*M,TH*M)};
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
   uniform sampler2D m1,m2,tC,tA,tT,tR,tK,tS;uniform vec2 ol;
   vec3 dk(sampler2D s,vec2 p,float f,float g){vec3 a=texture2D(s,p*f).rgb,b=texture2D(s,p*f*.173+.37).rgb,o=texture2D(s,p*f,9.).rgb;return a*mix(vec3(1.),b/o,g);}`)
  .replace('#include <map_fragment>',`{vec2 p=vUv*ol;vec3 a=smoothstep(.36,.64,texture2D(m1,vUv).rgb);vec3 b=texture2D(m2,vUv).rgb;vec2 c=smoothstep(.36,.64,b.gr);c=smoothstep(.36,.64,vec2(b.r,b.g));
   vec3 k=dk(tT,p,.42,.3);k=mix(k,dk(tS,p,.4,.25),c.x);k=mix(k,dk(tR,p,.34,.3),c.y);k=mix(k,dk(tC,p,.45,.75),a.r);k=mix(k,dk(tK,p,.22,.6),a.b);k=mix(k,dk(tA,p,.4,.5),a.g);
   diffuseColor.rgb*=k;diffuseColor.a*=b.b;}`)};
 const V2=(x,y)=>{const[a,b]=px(x,y);return new T.Vector2(a,-b)};
 const egri=d=>{const p=[];for(let i=0;i<d.length;i+=2){const[x,z]=px(d[i],d[i+1]);p.push(new T.Vector3(x,0,z))}return new T.CatmullRomCurve3(p,true).getPoints(d.length*3).slice(0,-1).map(v=>new T.Vector2(v.x,-v.z))};
 const cok=h=>{const p=[];for(let i=0;i<h.length;i+=2)p.push(V2(h[i],h[i+1]));return p};
 const uvle=g=>{const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,(p.getX(i)/M+CX)/TW,1-(-p.getY(i)/M+CY)/TH);return g};
 const yat=(g,y=0)=>{g.rotateX(-Math.PI/2);g.translate(0,y,0);return g};
 const lagP=egri(LAGUN),adaP=egri(ADA),cocP=egri(COCUK),ds=new T.Shape([V2(0,0),V2(TW,0),V2(TW,TH),V2(0,TH)]);ds.holes=[lagP,cocP,...HAVUZ.map(cok)].map(q=>new T.Path(q));
 for(const sh of[ds,new T.Shape(adaP)]){const q=new T.Mesh(yat(uvle(new T.ShapeGeometry(sh))),ze);q.receiveShadow=true;q.renderOrder=-1;G.add(q)}
 // renkli parcalar: tek malzeme, kose rengi
 const boy=(g,c,f)=>{const q=g.index?g.toNonIndexed():g;for(const a of Object.keys(q.attributes))if(a!=='position'&&a!=='normal')q.deleteAttribute(a);const n=q.attributes.position.count,A=new Float32Array(n*3),k=new T.Color(c),h={};k.getHSL(h);for(let i=0;i<n;i++){if(f)k.setHSL(h.h,h.s,Math.max(0,Math.min(1,h.l*f(q.attributes.position,i))));A.set([k.r,k.g,k.b],i*3)}q.setAttribute('color',new T.BufferAttribute(A,3));return q};
 const vm=L('#fff',{vertexColors:true}),vd=L('#fff',{vertexColors:true,side:T.DoubleSide}),vp=P('#fff',.3,{vertexColors:true,metalness:.1});
 const kt=(c,w,h,d,x=0,y=0,z=0,ry=0,rx=0,rz=0)=>{const g=new T.BoxGeometry(w,h,d);g.rotateX(rx);g.rotateZ(rz);g.rotateY(ry);g.translate(x,y+h/2,z);return boy(g,c)};
 const yv=(c,w,h,d,x,y,z,r=.06,rx=0)=>{const g=mobil?new T.BoxGeometry(w,h,d):new RoundedBoxGeometry(w,h,d,mobil?1:2,Math.min(r,w/2.01,h/2.01,d/2.01));if(rx)g.rotateX(rx);g.translate(x,y+h/2,z);return boy(g,c)};
 const si=(c,a,b,h,x=0,y=0,z=0,n=10)=>{const g=new T.CylinderGeometry(a,b,h,n);g.translate(x,y+h/2,z);return boy(g,c)};
 const m4=new T.Matrix4,qt=new T.Quaternion,vy=new T.Vector3(0,1,0);
 const cogalt=(g,m,l,golge=true)=>{if(!l.length)return;const q=new T.InstancedMesh(Array.isArray(g)?mergeGeometries(g):g,m,l.length);l.forEach(([x,z,r=0,s=1,y=0,sy=s],i)=>q.setMatrixAt(i,m4.compose(new T.Vector3(x,y,z),qt.setFromAxisAngle(vy,r),new T.Vector3(s,sy,s))));q.castShadow=golge;q.receiveShadow=true;q.computeBoundingSphere();G.add(q);return q};
 const sabit=[],sabitD=[];const koy=(g,x,z,r=0,y=0,d=0)=>{for(const q of[].concat(g)){const k=q.clone();k.rotateY(r);k.translate(x,y,z);(d?sabitD:sabit).push(k)}};
 const W=(x,y)=>px(x,y);

 // su yuzeyleri
 const suM=[];
 const lagun=P('#fff',.07,{envMapIntensity:.75,normalMap:dalga,normalScale:new T.Vector2(.22,.22)});lagun.defines={...lagun.defines,USE_UV:''};
 const duz={value:0};lagun.onBeforeCompile=s=>{s.uniforms.rs={value:rs};s.uniforms.zt=duz;s.uniforms.ol={value:new T.Vector2(TW*M,TH*M)};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vD;').replace('#include <begin_vertex>',`#include <begin_vertex>\nvD=vec2((position.x/${M.toFixed(5)}+${CX}.)/${TW}.,1.-(position.z/${M.toFixed(5)}+${CY}.)/${TH}.);`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nuniform sampler2D rs;uniform vec2 ol;uniform float zt;varying vec2 vD;
   float ag(vec2 p){vec2 q=p;float c=0.;for(int i=0;i<3;i++){float t=zt*.6+float(i)*1.7;q=p+vec2(sin(q.y*1.3+t),cos(q.x*1.2-t));c+=1./length(vec2(sin(q.x*1.7+t)*2.2,cos(q.y*1.6-t)*2.2)+.35);}return c/3.;}`)
  .replace('#include <map_fragment>',`float d=texture2D(rs,vD).r;vec3 k=mix(vec3(.56,.80,.74),vec3(.10,.52,.50),smoothstep(.0,.22,d));k=mix(k,vec3(.015,.24,.31),smoothstep(.2,.85,d));k+=vec3(.5,.62,.55)*pow(clamp(ag(vD*ol*1.15)*.62,0.,1.),5.)*(1.-smoothstep(.1,.75,d))*.55;diffuseColor.rgb*=k;`)};
 const suY=(sh,m,y)=>{const g=yat(new T.ShapeGeometry(sh),y),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i),p.getZ(i));const q=new T.Mesh(g,m);q.receiveShadow=true;G.add(q);return q};
 {const s=new T.Shape(lagP);s.holes.push(new T.Path(adaP));suY(s,lagun,-.05);suY(new T.Shape(cocP),lagun,-.05)}
 const moz=tek((g,w)=>{g.fillStyle='#8fc4d6';g.fillRect(0,0,w,w);for(let i=0;i<16;i++)for(let j=0;j<16;j++){g.fillStyle=`hsl(${196+rn()*12},${42+rn()*18}%,${40+rn()*20}%)`;g.fillRect(i*32+1,j*32+1,30,30)}});
 const mozM=L('#fff',{map:moz,emissive:'#3fb4cf',emissiveMap:moz,emissiveIntensity:.5}),havM=P('#2fa3c6',.08,{transparent:true,opacity:.42,normalMap:dalga,normalScale:new T.Vector2(.16,.16),envMapIntensity:.55,depthWrite:false});suM.push(lagun,havM);
 const tasK='#ded8cf',hg=[];
 for(const h of HAVUZ){const p=cok(h),g=yat(new T.ShapeGeometry(new T.Shape(p)),-1.2),q=g.attributes.position,u=g.attributes.uv;for(let i=0;i<q.count;i++)u.setXY(i,q.getX(i)/4,q.getZ(i)/4);hg.push(g.index?g.toNonIndexed():g);
  const w=p.map(v=>[v.x,-v.y]),mz=w.reduce((a,b)=>[a[0]+b[0]/4,a[1]+b[1]/4],[0,0]);
  for(let i=0;i<4;i++){const[a,b]=[w[i],w[(i+1)%4]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),r=-Math.atan2(b[1]-a[1],b[0]-a[0]),x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;let nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l;if((mz[0]-x)*nx+(mz[1]-z)*nz<0){nx=-nx;nz=-nz}
   const d=new T.PlaneGeometry(l,1.26),D=d.attributes.uv;for(let k=0;k<4;k++)D.setXY(k,D.getX(k)*l/4,D.getY(k)*.31);d.rotateY(Math.atan2(nx,nz));d.translate(x,-.57,z);hg.push(d.index?d.toNonIndexed():d);
   sabit.push(kt(tasK,l+.45,.1,.45,x-nx*.2,-.04,z-nz*.2,r));
   if(l<14&&i%2===(Math.hypot(w[1][0]-w[0][0],w[1][1]-w[0][1])<14?0:1)&&(i<2))for(let s=0;s<4;s++)sabit.push(kt('#a9cfdb',Math.min(l-.4,3.4),.28,.32,x+nx*(.16+s*.32),-.48-s*.27,z+nz*(.16+s*.32),r))}
  suY(new T.Shape(p),havM,-.14).renderOrder=2}
 {const q=new T.Mesh(mergeGeometries(hg),mozM);q.receiveShadow=true;G.add(q)}

 // bordur ve yol cizgileri
 for(const c of O.bor)for(let i=0;i<c.length;i+=2){const[a,b]=W(c[i],c[i+1]),[d,e]=W(c[(i+2)%c.length],c[(i+3)%c.length]),l=Math.hypot(d-a,e-b);if(l>.05)sabit.push(kt('#cfcbc4',l+.12,.15,.2,(a+d)/2,0,(b+e)/2,-Math.atan2(e-b,d-a)))}
 const cg=[];for(const[x,y,t,l]of O.cz){const[a,b]=W(x,y);cg.push(kt('#f2f0ea',l*M,.004,.13,a,.012,b,-t))}
 {const q=new T.Mesh(mergeGeometries(cg),L('#fff',{vertexColors:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));q.receiveShadow=true;G.add(q)}

 // arabalar
 {const yn=(p,w,b)=>{const s=new T.Shape();s.moveTo(p[0][0],p[0][1]);for(const q of p.slice(1))q.length>2?s.quadraticCurveTo(...q):s.lineTo(...q);const g=new T.ExtrudeGeometry(s,{depth:w-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:6});g.translate(0,0,-(w-2*b)/2);g.rotateY(Math.PI/2);return g};
  const tek_=yn([[-2.2,.42],[-2.24,.72,-2.14,.88],[-1.95,.98,-1.3,1],[.9,.98],[1.75,.92,2.12,.72],[2.24,.6,2.2,.4],[2.1,.28],[-2.1,.28],[-2.2,.3,-2.2,.42]],1.84,.07),cam=yn([[-1.75,.98],[-1.2,1.36,-.75,1.41],[-.1,1.45,.35,1.38],[.75,1.2,1.18,.98]],1.5,.1),tav=yn([[-1.0,1.41],[-.5,1.47],[-.05,1.475],[.28,1.42],[-.05,1.44],[-.5,1.44]],1.3,.05);
  const teker=[];for(const x of[-.84,.84])for(const z of[-1.35,1.38]){const a=new T.CylinderGeometry(.33,.33,.22,20);a.rotateZ(Math.PI/2);a.translate(x,.33,z);teker.push(boy(a,'#17181a'));const b=new T.CylinderGeometry(.21,.21,.235,12);b.rotateZ(Math.PI/2);b.translate(x,.33,z);teker.push(boy(b,'#a7adb2'))}
  const ek=[...teker,boy(cam,'#1a2228'),kt('#fdfcf2',.4,.1,.04,-.62,.66,2.18),kt('#fdfcf2',.4,.1,.04,.62,.66,2.18),kt('#a31818',.42,.09,.04,-.62,.76,-2.19),kt('#a31818',.42,.09,.04,.62,.76,-2.19),kt('#1a1c1e',1.1,.16,.04,0,.36,2.2)];
  const po=[];for(const[l,dx,dy]of ARABA)for(let i=0;i<l.length;i+=2)po.push([l[i],l[i+1],Math.atan2(dx,dy)]);
  const pk=O.cz.filter(q=>q[3]>20);for(let i=0;i<pk.length;i++)for(let j=i+1;j<Math.min(pk.length,i+6);j++){const[a,b]=[pk[i],pk[j]],d=Math.hypot(a[0]-b[0],a[1]-b[1]);let f=Math.abs(a[2]-b[2])%Math.PI;f=Math.min(f,Math.PI-f);if(d>11&&d<18&&f<.12&&rn()<.34){const x=(a[0]+b[0])/2,y=(a[1]+b[1])/2,ux=Math.cos(a[2]),uy=Math.sin(a[2]);if(Math.abs((a[0]-b[0])*ux+(a[1]-b[1])*uy)<7&&po.every(p=>Math.hypot(p[0]-x,p[1]-y)>13))po.push([x,y,Math.atan2(ux,uy)+(rn()>.5?Math.PI:0)])}}
  const l=po.map(([x,y,r])=>[...W(x,y),r]),q=cogalt([tek_,tav],P('#fff',.22,{metalness:.25,envMapIntensity:1.1}),l);const rk=['#f3f3f1','#1d2023','#7c8a96','#b9bec2','#4a5560','#f3f3f1','#8d1f1f','#2f4a66'];l.forEach((_,i)=>q.setColorAt(i,new T.Color(rk[(i*5+(i>>2))%8])));cogalt(ek,vp,l)}

 // sezlong, semsiye, masa
 const sez=[kt('#b08a5c',.74,.2,1.95,0,.06,0),kt('#8e6c45',.7,.06,1.9,0,0,0),yv('#f5f2ec',.7,.13,1.3,0,.26,.32,.05),yv('#f5f2ec',.7,.13,.78,0,.43,-.6,.06,.72),(()=>{const g=new T.CylinderGeometry(.07,.07,.4,10);g.rotateZ(Math.PI/2);g.translate(0,.46,-.2);return boy(g,'#dfe6e6')})()];
 cogalt(sez,vm,O.sz.map(([x,y,t])=>[...W(x,y),Math.atan2(-Math.cos(t),-Math.sin(t)),1]));
 {const g=new T.SphereGeometry(3.4,28,6,0,6.2832,0,.78),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),a=Math.atan2(z,x);p.setY(i,p.getY(i)-3.4+Math.cos(a*14)*.035*Math.hypot(x,z)/2.4)}g.computeVertexNormals();g.rotateX(.14);g.translate(0,3.4,0);
  const u=[];for(let i=0;i<SEMSIYE.length;i+=2)u.push([...W(SEMSIYE[i],SEMSIYE[i+1]),rn()*6.3]);cogalt(g,L('#f3f4f2',{side:T.DoubleSide,transparent:true,opacity:.86}),u);const d=si('#8a6640',.06,.08,3.3,0,0,0);const k=[];for(let i=0;i<7;i++){const a=i/7*6.283,q=new T.CylinderGeometry(.015,.015,2.3,4);q.rotateZ(Math.PI/2-.36);q.translate(1.08,3,0);q.rotateY(a);q.rotateX(.14);k.push(boy(q,'#6d6f70'))}cogalt([d,...k],vm,u)}
 const masa=[si('#e9e6e0',.42,.42,.04,0,.7,0,24),si('#55504a',.04,.04,.7),si('#55504a',.24,.24,.03)];for(let i=0;i<4;i++){const a=i*1.571,x=Math.sin(a)*.82,z=Math.cos(a)*.82;for(const q of[yv('#c9b79c',.5,.1,.48,0,.38,0,.04),yv('#c9b79c',.5,.42,.08,0,.46,.22,.04),...[-.2,.2].flatMap(u=>[-.18,.2].map(w=>si('#3a3a3a',.015,.015,.4,u,0,w,5)))]){q.rotateY(a);q.translate(x,0,z);masa.push(q)}}
 cogalt(masa,vm,[[1188,935],[1215,935],[1235,921],[1232,946],[1210,956],[1218,978],[1228,1016],[1141,838],[1240,897]].map(([x,y])=>[...W(x,y),rn()*1.5]));

 // lagun bari
 {const[x,z]=W(1192,862),Rc=8.1;const dk=(rt,rb,h,y)=>{const g=new T.CylinderGeometry(rt,rb,h,10);g.rotateY(.15);g.translate(x,y+h/2,z);return g};
  sabit.push(boy(dk(Rc+.5,Rc+.5,.16,0),'#8a6040'),boy(dk(Rc,Rc,.75,3.1),'#efece7'),boy(dk(Rc-.5,Rc-.5,.06,3.85),'#bdbbb8'));
  const cam=new T.Mesh(new T.CylinderGeometry(6.6,6.6,2.95,10,1,true),P('#26333a',.08,{transparent:true,opacity:.62,envMapIntensity:1.1,side:T.DoubleSide}));cam.position.set(x,1.63,z);cam.rotation.y=.15;G.add(cam);
  for(let i=0;i<10;i++){const a=.15+i*.6283;sabit.push(kt('#1c1e20',.14,2.95,.14,x+Math.sin(a)*6.6,.16,z+Math.cos(a)*6.6,a))}
  sabit.push(si('#6b4a30',2.6,2.6,1.05,x,.16,z,24),si('#e8e4dc',2.75,2.75,.06,x,1.21,z,24));for(let i=0;i<10;i++){const a=i*.628;sabit.push(si('#3d3d3f',.02,.02,.7,x+Math.sin(a)*3.5,.16,z+Math.cos(a)*3.5,5),si('#c9b79c',.2,.2,.08,x+Math.sin(a)*3.5,.86,z+Math.cos(a)*3.5,12))}
  const sc=new T.CatmullRomCurve3([[1150,836],[1138,858],[1133,884],[1141,905],[1160,914],[1182,913],[1200,923],[1217,921],[1228,905],[1229,884],[1238,862]].map(q=>{const[a,b]=W(...q);return new T.Vector3(a,0,b)})),pt=sc.getSpacedPoints(44);
  for(let i=0;i<44;i++){const a=pt[i],b=pt[i+1],l=a.distanceTo(b);sabit.push(kt('#f3f1ed',l+.06,.85,.34,(a.x+b.x)/2,3.05,(a.z+b.z)/2,-Math.atan2(b.z-a.z,b.x-a.x)));
   if(i%1===0&&i>1&&i<42){const dx=x-a.x,dz=z-a.z,d=Math.hypot(dx,dz),u=d-Rc+.5;if(u>.5)sabit.push(kt('#f3f1ed',u,.3,.12,a.x+dx/d*u/2,3.25,a.z+dz/d*u/2,-Math.atan2(dz,dx)))}}
  for(const i of[3,12,20,28,36,42])sabit.push(si('#efece7',.1,.1,3.1,pt[i].x,0,pt[i].z,12));
  for(let i=0;i<26;i++){const p=pt[5+Math.floor(i/26*15)],h=1.7+rn()*1.1,a=rn()*.5;sabit.push(si(['#b98a55','#a67845','#c79a64'][i%3],.07,.08,h,p.x+(x-p.x)*.12+a-.2,0,p.z+(z-p.z)*.12+rn()*.5,8))}
  const ky=new T.IcosahedronGeometry(1,2),kp=ky.attributes.position;for(let i=0;i<kp.count;i++){const s=1+.16*Math.sin(kp.getX(i)*5+kp.getY(i)*3)+.1*Math.sin(kp.getZ(i)*7);kp.setXYZ(i,kp.getX(i)*s,Math.max(-.2,kp.getY(i))*s,kp.getZ(i)*s)}ky.computeVertexNormals();const kr=boy(ky,'#8d8d8e',(p,i)=>.85+.3*Math.abs(Math.sin(p.getX(i)*9+p.getZ(i)*6)));
  {const k=kr.clone();k.scale(2,.8,.75);koy(k,...W(1141,919),-.6,.15)}
  cogalt(kr,vm,[[1863,865],[1873,876],[1868,925],[1871,960],[1855,980],[1864,1012],[1866,1034],[1857,1108],[1866,1133],[1852,1154],[1868,1180],[1861,1218],[1866,1250],[1853,1266],[1990,1132],[1986,1141],[2024,1210],[2019,1217],[2030,1216],[1972,1231]].map(([a,b])=>[...W(a,b),rn()*6,.45+rn()*.45,.1]))}
 // kopru
 for(const[a,b,r]of[[1134,803,-.75],[1279,857,-.18]]){const[p,q]=W(a,b),g=[];for(let i=-19;i<=19;i++)g.push(kt(i%2?'#8c4f35':'#97573b',.24,.08,3.5,i*.25,.52-Math.abs(i/19)**2*.34,0));for(const t of[-1.7,1.7]){for(let i=-4;i<=4;i++)g.push(kt('#7a4530',.1,1,.1,i*1.15,.46-Math.abs(i/4)**2*.34,t));for(const y of[.75,1.02])for(const s of[-1,1])g.push(kt('#8c4f35',4.9,.09,.07,s*2.4,y+.1,t,0,0,s*-.07))}koy(g,p,q,r)}
 // kaydirak: kule, sarmal ve iki duz oluk
 {const[x,z]=W(1003,1103),d=.98,g=[kt('#f4f2ee',3,.14,2.6,0,4.2,0),...[[-1.3,-1.1],[1.3,-1.1],[-1.3,1.1],[1.3,1.1]].map(([a,b])=>kt('#f4f2ee',.34,4.2,.34,a,0,b)),kt('#f4f2ee',3,1.1,.1,0,4.34,1.25),kt('#f4f2ee',.1,1.1,2.5,-1.45,4.34,0)];
  for(let i=0;i<15;i++)for(const u of[-.8,.8])g.push(kt('#26282a',.9,.06,.3,u,.1+i*.28,4.6-i*.23));for(const u of[-1.28,-.32,.32,1.28])g.push(kt('#26282a',.05,.05,5.2,u,2.75,3,0,.885));
  const oluk=(u,c)=>{const a=-.62;g.push(kt(c,.95,.1,6.6,u,1.95,-3.75,0,a));for(const s of[-.48,.48])g.push(kt(c,.08,.5,6.6,u+s,2.05,-3.75,0,a))};oluk(-.95,'#7d5b44');oluk(.2,'#e6dccd');koy(g,x,z,-.06);
  const[kx,kz]=W(1029,1087);class V extends T.Curve{getPoint(t){if(t<.12){const u=t/.12,a0=2.6;return new T.Vector3(x+(kx+2.5*Math.cos(a0)-x)*u,4.6-.2*u,z+(kz+2.5*Math.sin(a0)-z)*u)}const u=(t-.12)/.88,a=2.6+u*7.6;return new T.Vector3(kx+2.5*Math.cos(a),4.4-4.1*u,kz+2.5*Math.sin(a))}}
  const tb=new T.TubeGeometry(new V,90,.72,12);const q=new T.Mesh(tb,P('#c39a6b',.4,{side:T.DoubleSide}));q.castShadow=true;G.add(q);sabit.push(si('#b48b5d',.16,.16,4,kx,0,kz))}

 // sosyal alan
 const kare=(x0,y0,x1,y1,f,y=.02,n=1024)=>{const[a,b]=W(x0,y0),[c,d]=W(x1,y1),w=c-a,h=d-b,t=tuval(n,Math.round(n*h/w),g=>f(g,n/w,w,h));t.anisotropy=aniso;const q=new T.Mesh(new T.PlaneGeometry(w,h),L('#fff',{map:t,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));q.rotation.x=-Math.PI/2;q.position.set((a+c)/2,y,(b+d)/2);q.receiveShadow=true;G.add(q);return[(a+c)/2,(b+d)/2,w,h]};
 const cim2=(x0,y0,x1,y1,c)=>kare(x0,y0,x1,y1,(g,k,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w*k,h*k);for(let i=0;i<9000;i++){g.fillStyle=`rgba(${rn()>.5?'190,205,140':'60,80,40'},.22)`;g.fillRect(rn()*w*k,rn()*h*k,2,2)}},.012,512);
 cim2(1945,832,2062,984,'#7f9453');cim2(1947,1120,2050,1302,'#83985a');
 const bs=kare(1949,838,2061,890,(g,k,w,h)=>{g.fillStyle='#cdb06f';g.fillRect(0,0,w*k,h*k);g.strokeStyle='#fff';g.lineWidth=.09*k;const r=(a,b,c,d)=>g.strokeRect(a*k,b*k,c*k,d*k);r(.4,.4,w-.8,h-.8);g.beginPath();g.moveTo(w/2*k,.4*k);g.lineTo(w/2*k,(h-.4)*k);g.stroke();g.beginPath();g.arc(w/2*k,h/2*k,1.3*k,0,7);g.stroke();for(const s of[0,1]){const X=u=>(s?w-u:u)*k;g.strokeRect(Math.min(X(.4),X(4.4)),(h/2-1.6)*k,4*k,3.2*k);g.beginPath();g.arc(X(4.4),h/2*k,1.3*k,0,7);g.stroke();g.beginPath();g.ellipse(X(1),h/2*k,5*k,3.6*k,0,s?1.571:-1.571,s?4.712:1.571);g.stroke()}});
 for(const s of[-1,1])koy([si('#3b3f43',.09,.1,3.2),kt('#3b3f43',1,.09,.09,.45,3,0),kt('#f7f7f5',.05,.95,1.5,.95,2.75,0),(()=>{const g=new T.TorusGeometry(.23,.02,6,20);g.rotateX(Math.PI/2);g.translate(1.22,3.02,0);return boy(g,'#d8521e')})()],bs[0]+s*(bs[2]/2-.3),bs[1],s>0?Math.PI:0);
 const tn=kare(1951,918,2052,970,(g,k,w,h)=>{g.fillStyle='#b5563c';g.fillRect(0,0,w*k,h*k);g.fillStyle='#c96d50';g.fillRect(1.6*k,1.1*k,(w-3.2)*k,(h-2.2)*k);g.strokeStyle='#fff';g.lineWidth=.08*k;const r=(a,b,c,d)=>g.strokeRect(a*k,b*k,c*k,d*k);r(1.6,1.1,w-3.2,h-2.2);r(1.6,1.9,w-3.2,h-3.8);r(w*.26,1.9,w*.48,h-3.8);g.beginPath();g.moveTo(w*.26*k,h/2*k);g.lineTo(w*.74*k,h/2*k);g.stroke()});
 const ag=tuval(128,64,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#e8e8e8';g.lineWidth=2;for(let i=0;i<=w;i+=10){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke()}for(let i=0;i<=h;i+=10){g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke()}g.fillStyle='#fff';g.fillRect(0,0,w,6)});ag.wrapS=T.RepeatWrapping;
 {const t=ag.clone();t.repeat.set(5,1);t.needsUpdate=true;const q=new T.Mesh(new T.PlaneGeometry(tn[3]-.6,.95),new T.MeshBasicMaterial({map:t,transparent:true,side:T.DoubleSide,opacity:.9}));q.rotation.y=Math.PI/2;q.position.set(tn[0],.5,tn[1]);G.add(q);for(const s of[-1,1])koy(si('#3b3f43',.05,.05,1.05),tn[0],tn[1]+s*(tn[3]/2-.3))}
 {const tel=tuval(64,64,(g,w)=>{g.clearRect(0,0,w,w);g.strokeStyle='rgba(60,72,64,.9)';g.lineWidth=1.6;for(let i=-64;i<128;i+=16){g.beginPath();g.moveTo(i,0);g.lineTo(i+64,64);g.moveTo(i+64,0);g.lineTo(i,64);g.stroke()}});tel.wrapS=tel.wrapT=T.RepeatWrapping;for(const[c,e,w,h]of[bs,tn])for(const[dx,dz,l,r]of[[0,-h/2-.5,w+1,0],[0,h/2+.5,w+1,0],[-w/2-.5,0,h+1,1],[w/2+.5,0,h+1,1]]){const t=tel.clone();t.repeat.set(l/1.2,2.5);t.needsUpdate=true;const q=new T.Mesh(new T.PlaneGeometry(l,3),new T.MeshBasicMaterial({map:t,transparent:true,side:T.DoubleSide,opacity:.75,depthWrite:false}));q.rotation.y=r*Math.PI/2;q.position.set(c+dx,1.5,e+dz);G.add(q);const n=Math.round(l/3);for(let i=0;i<=n;i++)koy(si('#35423a',.035,.035,3.05,0,0,0,6),c+dx+(r?0:-l/2+l*i/n),e+dz+(r?-l/2+l*i/n:0))}}
 // gosteri alani
 {const[x,z]=W(1990,1045);sabit.push(si('#cbc6bf',7.4,7.5,.3,x,0,z,48),si('#b7b1a9',4.6,4.6,.12,x,.3,z,40));const g=new T.SphereGeometry(5.6,20,12,0,1.9,.05,1.5);g.scale(1,.85,1);g.rotateY(-.35);const q=new T.Mesh(g,L('#f6f5f2',{side:T.DoubleSide}));q.position.set(x+1.4,.3,z+1.2);q.castShadow=true;G.add(q)}
 // sus havuzu ve fiskiyeler
 {const[a,b]=W(1891,1008),[c,d]=W(1910,1113),x=(a+c)/2,z=(b+d)/2,w=c-a,h=d-b;for(const s of[-1,1])sabit.push(kt('#e4dfd6',.4,.45,h+.4,x+s*w/2,0,z),kt('#e4dfd6',w+.4,.45,.4,x,0,z+s*h/2));const q=new T.Mesh(new T.PlaneGeometry(w,h),P('#63b7cf',.06,{normalMap:dalga,normalScale:new T.Vector2(.2,.2)}));q.rotation.x=-Math.PI/2;q.position.set(x,.33,z);G.add(q);suM.push(q.material);
  const f=[];for(const y of[1027,1063,1096]){const[u,v]=W(1900,y);for(let i=0;i<9;i++){const a=i*.698,g=new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(0,0,0),new T.Vector3(Math.sin(a)*.5,2.3,Math.cos(a)*.5),new T.Vector3(Math.sin(a)*1.15,0,Math.cos(a)*1.15)),10,.035,5);g.translate(u,.33,v);f.push(g)}const g=new T.ConeGeometry(.12,1.8,8);g.translate(u,1.2,v);f.push(g.toNonIndexed())}q.renderOrder=1;const k=new T.Mesh(mergeGeometries(f.map(g=>g.index?g.toNonIndexed():g)),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.62}));G.add(k);
  const ba=[...[-.18,0,.18].map(u=>kt('#a87a4c',1.6,.05,.14,0,.43,u)),...[.55,.72].map(y=>kt('#a87a4c',1.6,.12,.04,0,y,.27,0,-.15)),...[-.7,.7].flatMap(u=>[kt('#222',.06,.43,.5,u,0,0),kt('#222',.06,.5,.05,u,.42,.28)])];cogalt(ba,vm,[[1887,1035,-1.571],[1887,1096,-1.571],[1914,1018,1.571],[1914,1078,1.571],[1866,852,0],[1845,1049,-1.571],[1384,900,1.571],[1384,1060,1.571],[1150,1186,0],[1040,1182,0]].map(([a,b,r])=>[...W(a,b),r]))}
 // harf citler
 {const c=(x0,y0,x1,y1)=>{const[a,b]=W(x0,y0),[p,q]=W(x1,y1);sabit.push(kt('#e9e6df',p-a+.2,.18,q-b+.2,(a+p)/2,0,(b+q)/2),kt('#4f7a2c',p-a,.75,q-b,(a+p)/2,.05,(b+q)/2))};c(1955,1145,1973,1151);c(1960,1151,1968,1200);c(1986,1164,2012,1170);c(1986,1180,2012,1186);c(2012,1166,2022,1184);c(2018,1148,2047,1155);c(2039,1155,2047,1196)}
 for(const[a,b,r,s]of[[1992,1135,3,.8],[1966,1225,2.9,.7],[2022,1216,3.3,.9]]){const g=new T.SphereGeometry(r,24,8,0,6.2832,0,1.5708);g.scale(1,s/r,.72);koy(boy(g,'#8c8a4c',(p,i)=>.85+.25*Math.abs(Math.sin(p.getX(i)*3+p.getZ(i)*4))),...W(a,b),-.5,0)}
 // cocuk parki
 {cim2(1950,1243,2042,1292,'#5d7a6d');const[x,z]=W(1985,1264),w='#b9824a',k=[];for(const[a,h]of[[0,1.5],[3.4,1.1]]){for(const u of[-.8,.8])for(const v of[-.8,.8])k.push(kt(w,.14,h+2,.14,a+u,0,v));k.push(kt('#9a6a3a',1.8,.1,1.8,a,h,0));for(const s of[-1,1])k.push(kt(w,1.8,.08,.06,a,h+.75,s*.85),kt('#c2452d',1.95,.06,1.3,a,h+2.15,s*.48,0,s*.6))}
  for(let i=0;i<7;i++)k.push(kt('#9a6a3a',.2,.06,1.1,.95+i*.26,1.45-i*.06,0));k.push(kt('#e3a82b',.8,.08,3.4,0,.72,-2.3,0,-.47),kt('#e3a82b',.06,.3,3.4,.4,.78,-2.3,0,-.47),kt('#e3a82b',.06,.3,3.4,-.4,.78,-2.3,0,-.47));for(let i=0;i<6;i++)k.push(kt('#9a6a3a',.9,.05,.22,3.4,.1+i*.19,1.9-i*.2));
  for(const s of[-1,1])k.push(kt(w,.1,2.4,.1,-4+s*1.4,0,-.5,0,.2),kt(w,.1,2.4,.1,-4+s*1.4,0,.5,0,-.2));k.push(kt(w,2.9,.12,.12,-4,2.28,0));for(const s of[-.6,.6])k.push(kt('#222',.5,.05,.22,-4+s,.5,0),kt('#777',.02,1.75,.02,-4+s-.22,.53,0),kt('#777',.02,1.75,.02,-4+s+.22,.53,0));koy(k,x,z,.5);
  const[p,q]=W(2022,1270),e=[];const H=3.4,B=2.6;for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){e.push([0,H,0,a*B,0,b*B])}for(let i=1;i<6;i++){const u=i/6*B,y=H*(1-i/6);e.push([-u,y,-u,u,y,-u],[u,y,-u,u,y,u],[u,y,u,-u,y,u],[-u,y,u,-u,y,-u]);}for(let i=-2;i<3;i++){const t=i/3*B;for(const s of[-1,1])e.push([0,H,0,t,0,s*B],[0,H,0,s*B,0,t])}const a=new Float32Array(e.flat());const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(a,3));const l=new T.LineSegments(g,new T.LineBasicMaterial({color:'#b02a1e'}));l.position.set(p,0,q);G.add(l);koy(si('#8d9296',.06,.08,3.6),p,q)}
 // kulubeler
 {const k=[kt('#a39a90',3.1,.1,4.4),kt('#8a5a36',2.7,.12,3.9,0,.1,0)];for(const a of[-1.15,1.15])for(const b of[-1.7,0,1.7])k.push(kt('#6e4527',.13,2.2,.13,a,.2,b));for(const b of[-1.7,1.7])k.push(kt('#7a4d2c',2.3,.08,.08,0,1,b));k.push(kt('#7a4d2c',.45,.08,3.2,-.95,.62,0),kt('#e9e4da',.42,.1,3.1,-.95,.7,0),kt('#7a4d2c',.07,.5,3.2,-1.17,.7,0));for(const s of[-1,1])for(let i=0;i<7;i++)k.push(kt(i%2?'#70452a':'#7c4e30',.27,.05,4.5,s*(.12+i*.235),3.05-i*.125,0,0,0,-s*.49));cogalt(k,vm,(()=>{const l=[];for(let i=0;i<KULUBE.length;i+=2){const[p,q]=W(KULUBE[i],KULUBE[i+1]);l.push([p,q,KULUBE[i]>1910?Math.PI:0])}return l})())}

 // bitkiler
 const yap=(w,h,e,c,n=4)=>{const g=new T.PlaneGeometry(w,h,2,n),p=g.attributes.position;for(let i=0;i<p.count;i++){const t=p.getY(i)/h+.5,x=p.getX(i)*Math.sin(Math.min(1,t*.95+.08)*3.05);p.setXYZ(i,x,t*h*(1-e*.45*t),t*t*h*e+Math.abs(x)*.25)}g.computeVertexNormals();return boy(g,c,(p,i)=>.72+.55*p.getY(i)/h)};
 const don=(g,r,a=0)=>{if(a)g.rotateX(a);g.rotateY(r);return g};
 const T0=[],T1=[],T2=[],T3=[];
 for(let i=0;i<46;i++){const a=rn()*6.3,b=Math.acos(rn()),r=.42+rn()*.14,g=new T.IcosahedronGeometry(.11+rn()*.09,0);g.translate(Math.sin(b)*Math.cos(a)*r,.12+Math.cos(b)*r*1.15,Math.sin(b)*Math.sin(a)*r);T0.push(boy(g,i%5<3?['#c04f9a','#d66bb0','#a83c86'][i%3]:'#3f6b2c'))}
 for(let i=0;i<70;i++){const g=new T.PlaneGeometry(.035,.75+rn()*.35,1,3),p=g.attributes.position,e=.25+rn()*.45;for(let j=0;j<p.count;j++){const t=p.getY(j)/.95+.5;p.setXYZ(j,p.getX(j)*(1.1-t),t*.8-t*t*e*.5,.04+t*t*e)}g.computeVertexNormals();T1.push(don(boy(g,['#8fb03c','#a3bf4e','#7a9c33'][i%3],(p,k)=>.7+.6*p.getY(k)),i*2.4))}
 for(let i=0;i<11;i++)T2.push(don(yap(.62,1.7+rn()*.9,.35+rn()*.35,['#3f7a33','#4c8a3a','#356b2c'][i%3],5),i*2.4));
 for(let i=0;i<34;i++)T3.push(don(yap(.16,.6+rn()*.4,.3+rn()*.5,['#4d7a31','#5d8b38','#3f6a2a'][i%3],3),i*2.4));
 const BT=[[],[],[],[]];for(const[x,y,t]of O.bit){const[a,b]=W(x,y);BT[t].push([a,b,rn()*6.3,t===2?.9+rn()*.5:.8+rn()*.55])}
 [T0,T1,T2,T3].forEach((g,i)=>cogalt(g,i?vd:vm,BT[i]));
 // aydinlatma direkleri
 {const l=[[900,915],[946,1075],[1017,1166],[1150,1163],[1287,1173],[1353,1116],[1354,976],[1347,856],[1191,705],[1114,757],[958,838],[1390,900],[1390,1010],[1390,1110],[1200,1188],[1060,1186],[1920,870],[1920,960],[1920,1150],[1915,1260],[2075,850],[2075,980],[2075,1110],[2070,1240],[1960,1330],[1980,792]];cogalt([si('#26282b',.11,.14,.25),si('#26282b',.035,.05,2.9,0,.2,0),si('#fff6dc',.12,.09,.3,0,3.12,0,6),si('#26282b',.03,.17,.14,0,3.42,0,6),si('#26282b',.14,.14,.04,0,3.08,0,6)],vm,l.map(([a,b])=>W(a,b)))}

 for(const[l,m]of[[sabit,vm],[sabitD,vd]])if(l.length){const q=new T.Mesh(mergeGeometries(l),m);q.castShadow=q.receiveShadow=true;G.add(q)}
 // blok tabelalari
 const ad=Object.keys(blok).sort(),yz=tuval(1024,1024,(g,w)=>{g.clearRect(0,0,w,w);g.fillStyle='#17191b';g.textAlign='center';g.textBaseline='middle';g.font='600 64px Georgia,serif';ad.forEach((a,i)=>g.fillText('BLOK '+a,(i%4+.5)*256,(Math.floor(i/4)+.5)*256,240))});const tg=[];
 const tabela=(a,mt,c,t,y,yon)=>{const i=ad.indexOf(a),g=new T.PlaneGeometry(2.5,2.5),u=g.attributes.uv;for(let k=0;k<4;k++)u.setXY(k,(i%4+u.getX(k))/4,1-(Math.floor(i/4)+1-u.getY(k))/4);if(yon<0)g.rotateY(Math.PI);g.translate(c,y,t);g.applyMatrix4(mt);tg.push(g)};
 const tabelaBitir=h=>{if(tg.length)h.add(new T.Mesh(mergeGeometries(tg),new T.MeshBasicMaterial({map:yz,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3})))};
 // yurunebilirlik: bina ve su engel
 const iç=(p,x,y)=>{let k=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)k=!k}return k};
 const hp=HAVUZ.map(cok),kp=[[1134,803,-.75],[1279,857,-.18]].map(([a,b,r])=>[...W(a,b),r]),bn=Object.values(blok).map(b=>({o:[b.o[0]-CX*M,b.o[1]-CY*M],a:b.a,n:b.n,s0:Math.min(...b.u.map(q=>q[3])),s1:Math.max(...b.u.map(q=>q[4]))}));
 const bar=W(1192,862);
 const engel=(x,z)=>{for(const[a,b,r]of kp){const dx=x-a,dz=z-b,u=dx*Math.cos(r)-dz*Math.sin(r),v=dx*Math.sin(r)+dz*Math.cos(r);if(Math.abs(u)<5.2&&Math.abs(v)<1.5)return 0}
  for(const b of bn){const dx=x-b.o[0],dz=z-b.o[1],s=dx*b.a[0]+dz*b.a[1],t=dx*b.n[0]+dz*b.n[1];if(s>b.s0-.4&&s<b.s1+.4&&t>-5.2&&t<5.4)return 1}
  if(Math.hypot(x-bar[0],z-bar[1])<7.2)return 1;if(iç(lagP,x,-z)&&!iç(adaP,x,-z)||iç(cocP,x,-z))return 1;for(const p of hp)if(iç(p,x,-z))return 1;return Math.abs(x)>205||Math.abs(z)>132?1:0};
 const kot=(x,z)=>{for(const[a,b,r]of kp){const dx=x-a,dz=z-b,u=dx*Math.cos(r)-dz*Math.sin(r),v=dx*Math.sin(r)+dz*Math.cos(r);if(Math.abs(u)<5&&Math.abs(v)<1.7)return .6-Math.min(1,Math.abs(u)/4.9)**2*.5}return 0};
 const dalgala=t=>{duz.value=t;for(const m of suM)if(m.normalMap)m.normalMap.offset.set(t*.012,t*.008)};
 return{G,engel,kot,dalgala,tabela,tabelaBitir,bn}}
