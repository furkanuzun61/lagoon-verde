// Daire ici 3D gezinti. Duvar, kapi, pencere, merdiven ve kotlar mimari projeden (DWG), metre.
// Yerel eksen: x = plan sagi, z = koridordan cepheye, y = yukari. A aksi z = 0.
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// duvar: [x0,z0,x1,z1,yukseklik,[[bas,son,alt,ust,tur]]]  tur: k kapi, p pencere, d dus kapisi, b bosluk
const K1=[.25,1.25,0,2.2,'g'];
const TIP={
 '1+0':{ad:'1+0 bahçe dairesi',h:2.79,
  d:[[-.1,-.1,.15,10.35,0],[3.65,-.1,3.9,10.35,0],[.15,-.1,3.65,.15,0,[K1,[2.9,3.5,1.6,2.2,'o']]],[1.85,.15,1.95,2.65,0,[[.25,1.05,0,2.2,'k']]],[1.95,2.65,3.65,2.85,0],[1.25,2.75,1.95,2.85,0],[1.25,2.85,1.35,3.55,0],[.15,8.9,3.65,9.05,0,[[.4,3.4,0,2.2,'s']]]],
  zemin:[['mermer',.15,.15,3.65,8.9],['mermer',1.95,.15,3.65,2.65],['dis',.15,9.05,3.65,10.35]],tavan:[[.15,.15,3.65,10.35]],
  oda:[['Yaşam ve mutfak',25.76,[.4,3.7,3.4,8.6],[3.3,8.35,.42]],['Duş ve WC',4.25,[2.1,.4,3.4,2.4],[2.2,.5,Math.PI+.75]],['Teras',4.2,[.4,9.25,3.4,10.2],[1.9,9.5,Math.PI]]],son:10.35},
 '1+1':{ad:'1+1 loft penthouse',h:5.1,sende:1,
  d:[[-.1,-.1,.15,9.05,0],[3.65,-.1,3.9,9.05,0],[.15,-.1,3.65,.15,0,[K1,[2.9,3.5,1.6,2.2,'o']]],[1.85,.15,1.95,2.65,2.475,[[.25,1.05,0,2.2,'k']]],[1.95,2.65,3.65,2.85,2.475],[1.25,2.75,1.95,2.85,2.475],[1.25,2.85,1.35,3.55,2.475],[.15,7.9,3.65,8.05,0,[[.4,3.4,0,4.75,'S']]]],
  zemin:[['mermer',.15,.15,3.65,7.9],['mermer',1.95,.15,3.65,2.65],['dis',.15,8.05,3.65,9.05]],tavan:[[.15,.15,3.65,8.05]],
  oda:[['Yaşam ve mutfak',22.13,[.4,3.8,2.45,7.6],[.8,3.8,Math.PI+.42],0,'loft'],['Duş ve WC',4.25,[2.1,.4,3.4,2.4],[2.2,.5,Math.PI+.75],0,'loftb'],['Asma kat',13.36,[.4,.9,3.4,3.7],[3.35,3.6,.95],2.625,'asma'],['Balkon',3.5,[.4,8.25,3.4,8.9],[1.9,8.2,Math.PI]]],son:9.05,kork:9.02},
 '2+1':{ad:'2+1 penthouse',h:3.91,
  d:[[-.1,-.1,.15,9.15,0,[[1.2,2.35,1,2.2,'o'],[4.6,5.2,1.6,2.2,'o']]],[7.4,-.1,7.65,9.15,0],[.15,-.1,7.4,.15,0,[[6.3,7.3,0,2.2,'g']]],
   [2.45,2.75,2.55,3.4,0],[.15,3.4,3.65,3.5,0,[[2.65,3.55,0,2.2,'k']]],[2.45,3.5,2.55,6,0,[[4.42,5.22,0,2.2,'k']]],[.15,5.3,2.45,5.4,0],[2.55,5.3,3.65,5.4,0,[[2.65,3.55,0,2.2,'k']]],[3.65,.15,3.75,8.9,0,[[4.3,5.2,0,2.4,'b']]],[5.19,.15,5.27,.8,0],
   [.15,8.9,3.75,9.05,0,[[.4,3.4,0,2.2,'s']]],[3.75,7.9,7.4,8.05,0,[[4.15,7.15,0,2.2,'s']]]],
  zemin:[['mermer',.15,.15,7.4,8.9],['mermer',.15,3.5,2.45,5.3],['dis',3.75,8.05,7.4,9.15]],tavan:[[.15,.15,3.75,9.05],[3.75,.15,7.4,8.05]],
  oda:[['Mutfak',0,[4.5,.9,7.2,3.3],[7.1,.62,2.12],0,'mutfak'],['Salon ve mutfak',28.25,[4.4,4.3,7.2,7.6],[7.1,3.7,2.5],0,'salon'],['Yatak odası 1',11.22,[.4,.4,3.4,2.6],[.5,.6,3.88],0,'yatak'],['Yatak odası 2',12.27,[.6,6.2,3.4,8.6],[3.3,6.75,2.25],0,'yatak'],['Duş ve WC',4.15,[.4,3.7,2.3,5.1],[2.2,5.08,.86],0,'banyo'],['Balkon',3.5,[4,8.25,7.2,8.9],[5.6,8.3,Math.PI]]],son:9.15,kork:9.05}};
// Zemin 2+1'in ici ustteki 2+1 ile ayni (satis plani). Ortadaki dairelerde yan pencere yok, 1. yatak odasi koridora bakar (DWG).
{const U=TIP['2+1'],yan=U.d.map((w,i)=>i?w:[w[0],w[1],w[2],w[3],0]),kor=U.d[2],g=d=>d.map((w,i)=>i<2?[w[0],w[1],w[2],10.35,0,w[5]]:w),ek={ad:'2+1 bahçe dairesi',h:2.79,son:10.35,kork:0,zemin:[U.zemin[0],U.zemin[1],['dis',3.75,8.05,7.4,10.35],['dis',.15,9.05,3.75,10.35]],tavan:[[.15,.15,7.4,10.35]],oda:[...U.oda.slice(0,5),['Teras ve bahçe',3.5,[4,8.25,7.2,10.1],[5.6,8.3,Math.PI]]]};
 TIP['2+1zu']={...U,...ek,d:g(U.d)};yan[2]=[...kor.slice(0,5),[[.6,2.1,1,2.2,'o'],...kor[5]]];TIP['2+1z']={...U,...ek,d:g(yan),orta:1}}

export default function ic({T,M,ay,uc,env},tip,kat){
 const D=TIP[tip==='2+1'&&!kat?(uc?'2+1zu':'2+1z'):tip],S=new T.Scene(),kok=new T.Group();kok.matrixAutoUpdate=false;kok.matrix.copy(M);S.add(kok);
 const loft=!!D.sende,ustK=2.625,cop=[];
 const tuval=(w,h,f,rx=1,ry=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;cop.push(t);return t};
 let th=11;const rn=()=>(th=th*16807%2147483647)/2147483647;
 const res=(u,rx=1,ry=1,ro=0)=>{const t=new T.TextureLoader().load(u,()=>{kirli=true});t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.rotation=ro;t.anisotropy=8;cop.push(t);return t};
 const tas=tuval(512,512,(g,w,h)=>{g.fillStyle='#131314';g.fillRect(0,0,w,h);for(let i=0;i<2600;i++){g.fillStyle=`rgba(${rn()>.5?'225,220,210':'140,135,130'},${.15+rn()*.6})`;const r=.4+rn()*1.1;g.fillRect(rn()*w,rn()*h,r,r)}});
 const metro=tuval(512,512,(g,w,h)=>{for(let i=0;i<8;i++)for(let j=-1;j<3;j++){const x=j*256+(i%2)*128,y=i*64,q=g.createLinearGradient(0,y,0,y+64);q.addColorStop(0,'#a59a8d');q.addColorStop(.12,'#8b8176');q.addColorStop(.86,'#7d746a');q.addColorStop(1,'#5f584f');g.fillStyle=q;g.fillRect(x,y,256,64);g.fillStyle='rgba(255,250,240,.16)';g.fillRect(x+3,y+3,4,58);g.fillStyle='#4a443d';g.fillRect(x,y,256,2);g.fillRect(x,y,2,64)}});
 const kumasD=tuval(128,128,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);for(let i=0;i<w;i+=4){g.fillStyle='rgba(0,0,0,.07)';g.fillRect(i,0,2,h);g.fillRect(0,i,w,2)}},4,4);
 const yesilD=tuval(256,256,(g,w,h)=>{g.fillStyle='#dcd6c4';g.fillRect(0,0,w,h);g.strokeStyle='#2f5a26';g.lineWidth=11;for(let i=-8;i<16;i++)for(const[a,b]of[[0,256],[256,0]]){g.setLineDash(i%2?[26,20]:[]);g.beginPath();g.moveTo(i*32+a,0);g.lineTo(i*32+b,256);g.stroke()}});
 const N=(c,r=.8,o)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:0,envMap:env,envMapIntensity:.3,...o});
 const m={duvar:N('#d3cfca',.95),tavan:N('#eae7e3',1),vurgu:N('#b59a8b',.9),parke:N('#fff',.5,{map:res('ic-parke.jpg',1,1,Math.PI/2)}),mermer:N('#fff',.2,{map:res('ic-zemin.jpg'),envMapIntensity:.4}),karo:N('#fff',.55,{map:res('ic-karo.jpg')}),dis:N('#ece8e1',.8),
  ahsap:N('#c99a63',.55),koyuah:N('#8a6238',.6),dolap:N('#5d5b5f',.5),tasS:N('#fff',.22,{map:tas}),metro:N('#fff',.18,{map:metro,envMapIntensity:.6}),siyah:N('#1b1b1d',.45),buz:N('#3a3838',.35,{metalness:.35}),krom:N('#b4b4b4',.3,{metalness:.35,envMapIntensity:.5}),altin:N('#a98d63',.35,{metalness:.4,envMapIntensity:.5}),seramik:N('#f7f6f4',.15),beyaz:N('#f4f3f1',.3),
  kremy:N('#d3cbc1',.9,{side:T.DoubleSide}),koltuk:N('#b8aea5',.95,{map:kumasD}),krem:N('#cbbfb2',.9),kremk:N('#d9d4cc',.9),gri:N('#55565a',.95,{map:kumasD}),yesilk:N('#fff',.95,{map:yesilD}),kahve:N('#9a7a54',.95,{map:kumasD}),
  perde:N('#fbfaf8',1,{side:T.DoubleSide,transparent:true,opacity:.42,depthWrite:false}),fon:N('#4d4a4a',1,{side:T.DoubleSide}),banyod:N('#716a68',.5),
  cam:N('#cfe3ea',.05,{transparent:true,opacity:.13,envMapIntensity:1.2,depthWrite:false,side:T.DoubleSide}),buzlu:new T.MeshBasicMaterial({color:'#eef4f6'}),ayna:N('#b9c0c4',.06,{metalness:.5,envMapIntensity:.55}),isik:new T.MeshBasicMaterial({color:'#fff4dc'}),ekran:N('#1a1a1c',.15,{envMapIntensity:.7}),yesil:N('#44662f',.9,{side:T.DoubleSide}),saksi:N('#6f6a66',.9),kapi:N('#efedea',.5),kapib:N('#efedea',.5)};
 const kat1=new T.Group(),sende=new T.Group(),tavan=new T.Group();kok.add(kat1,sende,tavan);
 const par=new Map([[kat1,{}],[sende,{}],[tavan,{}]]);let hg=kat1,Y0=0;
 const at=(ml,g)=>{const q=g.index?g.toNonIndexed():g;(par.get(hg)[ml]??=[]).push(q)};
 // kutu: dunya olcekli uv
 const kutu=(ml,x0,x1,z0,z1,y0,y1,o=1.2)=>{const a=x1-x0,b=y1-y0,c=z1-z0,g=new T.BoxGeometry(a,b,c),U=g.attributes.uv,n=g.attributes.normal,p=g.attributes.position;for(let i=0;i<U.count;i++){const X=p.getX(i)+(x0+x1)/2,Y=p.getY(i)+(y0+y1)/2,Z=p.getZ(i)+(z0+z1)/2;if(Math.abs(n.getY(i))>.5)U.setXY(i,Z/o,X/o);else if(Math.abs(n.getX(i))>.5)U.setXY(i,Z/o,Y/o);else U.setXY(i,X/o,Y/o)}g.translate((x0+x1)/2,(y0+y1)/2+Y0,(z0+z1)/2);at(ml,g)};
 // mobilya yerel koordinati
 const yer=(x,z,r=0)=>{const M4=new T.Matrix4().makeRotationY(r).setPosition(x,Y0,z);const put=(ml,g)=>{g.applyMatrix4(M4);at(ml,g)};
  return{k:(ml,x,y,z,w,h,d,r=.02)=>{const s=Math.min(w,h,d)/2-.001,g=r>0&&s>.012?new RoundedBoxGeometry(w,h,d,2,Math.min(r,s)):new T.BoxGeometry(w,h,d);g.translate(x,y+h/2,z);put(ml,g)},s:(ml,x,y,z,r1,r2,h,n=20)=>{const g=new T.CylinderGeometry(r1,r2,h,n);g.translate(x,y+h/2,z);put(ml,g)},g:(ml,g)=>put(ml,g)}};
 const K=(q,ml,x,y,z,w,h,d,r)=>q.k(ml,x,y,z,w,h,d,r);
 const dolap=(x0,x1,z0,z1,h,yon)=>{kutu('dolap',x0,x1,z0,z1,.06,h);kutu('siyah',x0+.02,x1-.02,z0+.02,z1-.02,0,.06);const uz=yon==='x'?z1-z0:x1-x0,n=Math.max(1,Math.round(uz/.5));return{cep:f=>{for(let i=0;i<=n;i++){const a=(yon==='x'?z0:x0)+uz*i/n;if(i&&i<n)yon==='x'?kutu('siyah',f-.003,f+.003,a-.004,a+.004,.08,h-.01):kutu('siyah',a-.004,a+.004,f-.003,f+.003,.08,h-.01)}const y=Math.min(2.15,h-.45);yon==='x'?kutu('siyah',f-.003,f+.003,z0,z1,y-.003,y+.003):kutu('siyah',x0,x1,f-.003,f+.003,y-.003,y+.003)}}};
 const tezgah=(x0,x1,z0,z1)=>{kutu('dolap',x0,x1,z0,z1,.1,.86);kutu('siyah',x0+.04,x1-.04,z0+.04,z1-.04,0,.1);kutu('tasS',x0-.01,x1+.01,z0-.01,z1+.01,.86,.9,.7)};
 const cizgi=(yon,f,l,y0,y1)=>{for(const a of l)yon==='x'?kutu('siyah',f-.003,f+.003,a-.004,a+.004,y0,y1):kutu('siyah',a-.004,a+.004,f-.003,f+.003,y0,y1)};
 const ocak=(x,z)=>{kutu('siyah',x-.26,x+.26,z-.3,z+.3,.9,.907);for(const[a,b,r]of[[-.12,-.14,.1],[.11,-.14,.075],[-.12,.13,.075],[.11,.13,.1]]){const g=new T.TorusGeometry(r,.0025,4,32);g.rotateX(Math.PI/2);g.translate(x+a,.908+Y0,z+b);at('krom',g)}};
 const firin=(x,z,r)=>{const q=yer(x,z,r);K(q,'siyah',0,.2,0,.58,.58,.02,0);K(q,'krom',0,.66,.02,.46,.025,.025,0);K(q,'ekran',0,.27,.006,.48,.33,.02,0);K(q,'krom',0,.72,.005,.58,.012,.02,0)};
 const bulasik=(x,z,r)=>{const q=yer(x,z,r);K(q,'krom',0,.74,0,.58,.1,.02,0)};
 const buzdolabi=(x0,x1,z0,z1,h)=>{kutu('dolap',x0,x0+.025,z0,z1-.03,0,h);kutu('dolap',x1-.025,x1,z0,z1-.03,0,h);kutu('dolap',x0,x1,z0,z1-.03,1.95,h);cizgi('z',z1-.03,[(x0+x1)/2],1.96,h-.01)};
 const evye=(x,z,w=.44,d=.8)=>{kutu('krom',x-w/2,x+w/2,z-d/2,z+d/2,.897,.906);const b=w>d;kutu('buz',b?x+.02:x-w/2+.05,x+w/2-(b?.05:.05),z-d/2+.05,b?z+d/2-.05:z-.02,.9,.909)};
 const musluk=(x,z,r)=>{const q=yer(x,z,r);q.s('krom',0,.9,0,.015,.018,.28);K(q,'krom',0,1.16,.09,.025,.02,.22,0)};
 const klozet=(x,z,r)=>{const q=yer(x,z,r);K(q,'seramik',0,.1,.02,.36,.3,.52,.13);K(q,'seramik',0,.4,.02,.37,.04,.52,.018);K(q,'beyaz',0,1.0,-.235,.24,.16,.012,.004)};
 const lavabo=(x,z,r,w=.8)=>{const q=yer(x,z,r);K(q,'banyod',0,.36,.23,w,.46,.46,.01);K(q,'siyah',0,.64,.461,w-.02,.006,.004,0);K(q,'seramik',0,.83,.23,w*.72,.13,.36,.05);K(q,'buz',0,.955,.24,w*.6,.006,.26,0);q.s('krom',0,.83,.05,.02,.022,.25);K(q,'krom',0,1.06,.11,.03,.02,.14,0);K(q,'siyah',0,1.2,.008,w*.74,.85,.015,0);K(q,'ayna',0,1.215,.016,w*.71,.82,.012,0)};
 const panel=(x,z,y)=>{const q=yer(x,z);K(q,'siyah',0,y-.05,0,.4,.05,.4,0);K(q,'isik',0,y-.054,0,.34,.006,.34,0)};
 const dus=(x0,x1,z0,z1,bx,bz,r,camlar)=>{kutu('ahsap',x0,x1,z0,z1,0,.03);const uz=x1-x0;for(let i=1;i<uz/.11;i++)kutu('koyuah',x0+i*.11-.002,x0+i*.11+.002,z0,z1,.03,.031);const q=yer(bx,bz,r);q.s('krom',0,.95,.04,.013,.013,1.15);K(q,'krom',0,2.07,.2,.03,.025,.34,0);K(q,'krom',0,2.04,.34,.24,.025,.24,.005);K(q,'krom',0,1,.06,.26,.05,.05,0);for(const[a,b,c,d]of camlar){kutu('cam',a,b,c,d,.04,2);const xb=b-a>d-c;kutu('siyah',a-.008,b+.008,c-.008,d+.008,2,2.03);kutu('siyah',a-.008,b+.008,c-.008,d+.008,.03,.055);for(const t of[0,.55,1]){const X=xb?a+(b-a)*t:(a+b)/2,Z=xb?(c+d)/2:c+(d-c)*t;kutu('siyah',X-.012,X+.012,Z-.012,Z+.012,.04,2.02)}}};
 const kapla=(l,h)=>{for(const[a,b,c,d]of l)kutu('karo',a,b,c,d,0,h,1.2)};
 // n: 0-1 acik kabartma, 2-3 koyu kabartma
 const spot=(x,z,y)=>{const g=new T.CylinderGeometry(.045,.045,.012,20);g.translate(x,y-.006+Y0,z);at('isik',g)};

 // duvarlar
 const engel=[];
 for(const[x0,z0,x1,z1,hh,ac=[]]of D.d){const h=hh||D.h,boy=z1-z0>x1-x0,a0=boy?z0:x0,a1=boy?z1:x1;
  const p=(a,b,y0,y1,ml='duvar')=>{if(b-a<.005||y1-y0<.005)return;boy?kutu(ml,x0,x1,a,b,y0,y1):kutu(ml,a,b,z0,z1,y0,y1);if(y0<1&&y1>.3)engel.push(boy?[x0,a,x1,b]:[a,z0,b,z1])};
  let c=a0;for(const[b,s,y0,y1,t]of[...ac].sort((p,q)=>p[0]-q[0])){p(c,b,0,h);p(b,s,0,y0);p(b,s,y1,h);c=s;
   const o=(boy?x0+x1:z0+z1)/2,kk=(ml,a,e,q0,q1,d=.03,kay=0)=>boy?kutu(ml,o+kay-d,o+kay+d,a,e,q0,q1):kutu(ml,a,e,o+kay-d,o+kay+d,q0,q1),dis=(boy?x1-x0:z1-z0)/2+.008;
   if('gk'.includes(t)){for(const[a,e,q0,q1]of[[b,b+.05,0,y1],[s-.05,s,0,y1],[b,s,y1-.05,y1]])kk('kapib',a,e,q0,q1,dis)}
   if(t==='g'){kk('kapi',b+.05,s-.05,.01,y1-.05,.025);const kl=b>3?s-.16:s-.16;kk('siyah',kl-.1,kl+.02,1,1.025,.07);kk('siyah',kl-.005,kl+.02,.96,1.06,.035);engel.push(boy?[x0,b,x1,s]:[b,z0,s,z1])}
   if(t==='k'){const L=s-b-.1,q=yer(boy?o:b+.06,boy?b+.06:o,0);const ic=boy?(x0>1.8&&x0<2?1:-1):(z0<3.45&&z0>3.3?-1:1);if(boy&&x0===2.45){kutu('kapib',x1+.01,x1+.05,b-L,b,.01,y1-.06);kutu('siyah',x1+.05,x1+.08,b-L+.06,b-L+.1,1,1.03)}else if(boy){kutu('kapib',ic>0?x1:x0-L,ic>0?x1+L:x0,b+.06,b+.1,.01,y1-.06);kutu('siyah',ic>0?x1+L-.1:x0-L+.06,ic>0?x1+L-.06:x0-L+.1,b+.03,b+.13,1,1.03)}else{const X=s-.1;kutu('kapib',X,X+.04,ic>0?z1:z0-L,ic>0?z1+L:z0,.01,y1-.06);kutu('siyah',X-.03,X+.07,ic>0?z1+L-.1:z0-L+.06,ic>0?z1+L-.06:z0-L+.1,1,1.03)}}
   if('oSs'.includes(t)){const f=.035,n=t==='o'?(s-b>1?2:1):2;for(const[a,e,q0,q1]of[[b,s,y0,y0+.05],[b,s,y1-.06,y1],[b,b+.05,y0,y1],[s-.05,s,y0,y1]])kk('siyah',a,e,q0,q1,f);for(let i=1;i<n;i++)kk('siyah',b+(s-b)*i/n-.03,b+(s-b)*i/n+.03,y0,y1,f);if(t==='S'){kk('siyah',b,s,2.2,2.28,f);kk('siyah',b,s,y1-.06,y1,f)}
    kk(t==='o'?'buzlu':'cam',b+.04,s-.04,y0+.04,y1-.05,.004);if(t!=='o')engel.push(boy?[x0,b,x1,s]:[b,z0,s,z1])}}
  p(c,a1,0,h)}
 // supurgelik ve zemin
 const basilan=[];
 for(const[ml,x0,z0,x1,z1]of D.zemin){kutu(ml,x0,x1,z0,z1,-.12,ml==='dis'?-.02:0,ml==='mermer'?2.5:1.2)}
 for(const[x0,z0,x1,z1,,ac=[]]of D.d){const boy=z1-z0>x1-x0;let c=boy?z0:x0;const u=boy?z1:x1,L=[];for(const[b,e,y0]of[...ac].sort((p,q)=>p[0]-q[0]))if(y0<.1){L.push([c,b]);c=e}L.push([c,u]);for(let[a,b]of L){b=Math.min(b,boy?(x0<.2||x0>7?D.zemin[0][4]:9):99);a=Math.max(a,.15);if(b-a>.05)boy?kutu('mermer',x0-.012,x1+.012,a,b,0,.08,2.5):kutu('mermer',a,b,z0<0?z1:z0-.012,z0<0||z1<7.9?z1+.012:z0,0,.08,2.5)}}
 hg=tavan;for(const[x0,z0,x1,z1]of D.tavan)kutu('tavan',x0-.1,x1+.1,z0-.1,z1,D.h,D.h+.15);hg=kat1;
 // teras
 const T0=D.kork;if(T0){const a=tip==='2+1'?3.77:.15,b=tip==='2+1'?7.4:3.65;kutu('cam',a,b,T0-.01,T0+.01,0,1);kutu('krom',a,b,T0-.025,T0+.025,1,1.04);
  for(let i=0;i<Math.round((b-a)/.65);i++){const x=a+.2+i*.65;kutu('vurgu',x,x+.22,8.1,9,D.h-.1+(loft?.25:0),D.h+.06+(loft?.25:0))}}
 const kucukBanyo=h=>{dus(1.95,3.65,1.75,2.65,3.63,2.2,-Math.PI/2,[[1.97,2.8,1.74,1.75]]);kapla([[1.951,3.649,2.63,2.649],[3.63,3.649,.16,2.65],[1.951,1.965,1.06,2.65],[1.951,2.88,.151,.165],[3.52,3.649,.151,.165]],h);kutu('karo',2.88,3.52,.151,.165,0,1.6,1.2);klozet(3.38,1.35,-Math.PI/2);lavabo(3.628,.66,-Math.PI/2,.8);panel(2.7,1.1,h);const d=dolap(1.25,1.85,1.06,2.74,h-.02,'x');d.cep(1.25);};
 const kucukMutfak=(h,sag)=>{tezgah(2.16,3.64,2.86,3.45);buzdolabi(1.37,2.15,2.86,3.47,h);evye(2.72,3.14,.78,.44);musluk(2.72,2.94,0);bulasik(2.6,3.45,0);kutu('metro',2.16,3.65,2.851,2.862,.9,1.45,1.0);kutu('dolap',2.16,3.64,2.86,3.2,1.45,h);cizgi('z',3.2,[2.65,3.14],1.46,h-.01);kutu('isik',2.18,3.6,2.9,2.92,1.44,1.449);
  if(sag){tezgah(3.05,3.64,3.45,5);ocak(3.35,4.3);firin(3.05,4.3,-Math.PI/2);kutu('metro',3.638,3.649,2.86,5,.9,1.45,1.0);kutu('dolap',3.3,3.64,3.2,3.75,1.45,2.05);kutu('dolap',3.3,3.64,3.75,4.62,1.45,1.82);cizgi('x',3.3,[3.75,4.2],1.46,1.81);kutu('isik',3.6,3.62,2.9,4.6,1.44,1.449);}else ocak(3.3,3.15)};
 if(tip==='1+0'){kucukBanyo(D.h);kucukMutfak(D.h-.02,0);panel(1.9,5.2,D.h);panel(1.9,7.6,D.h);spot(.7,1.3,D.h);}
 if(loft){const h=2.475;kucukBanyo(h);kucukMutfak(h-.02,1);spot(.7,1.3,h);spot(.7,2.6,h);spot(2,3.65,h);panel(1.5,6.2,D.h);
  // merdiven M3: 15 x 17.5 / 28, donel baslangic; mese basamak, tek kirisli, cam korkuluk
  const Rk=.175,bas=(y,pts)=>{const o=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z))),g=new T.ExtrudeGeometry(o,{depth:.09,bevelEnabled:false});g.rotateX(-Math.PI/2);g.translate(0,y-.09,0);at('ahsap',g)};
  bas(Rk,[[2.65,6.88],[2.65,7.6],[3.1,7.6]]);bas(2*Rk,[[2.65,6.88],[3.12,7.62],[3.65,7.62]]);bas(3*Rk,[[2.65,6.88],[3.65,7.62],[3.65,7.26]]);bas(4*Rk,[[2.65,6.88],[3.65,7.24],[3.65,6.87]]);
  for(const[a,b,c]of[[2.95,7.35,1],[3.3,7.4,2],[3.35,7.15,3]])kutu('buz',a-.04,a+.04,b-.04,b+.04,0,c*Rk-.09);
  for(let n=5;n<15;n++){const z=6.85-.285*(n-5);kutu('ahsap',2.72,3.65,z-.3,z,n*Rk-.09,n*Rk);kutu('buz',3.08,3.22,z-.2,z-.1,n*Rk-.24,n*Rk-.09);for(const t of[.08,.22])kutu('krom',2.712,2.72,z-t-.01,z-t+.01,n*Rk-.055,n*Rk-.035)}
  {const L=Math.hypot(2.95,10.35*Rk),a=Math.atan2(10.35*Rk,2.95),g=new T.BoxGeometry(.12,.16,L);g.rotateX(a);g.translate(3.15,10*Rk-.36,5.42);at('buz',g);kutu('buz',3.09,3.21,6.82,6.94,0,.55);
   const c=new T.Shape([[-6.85,.72],[-4,2.625],[-4,3.62],[-6.85,1.72]].map(([x,y])=>new T.Vector2(x,y))),q=new T.ExtrudeGeometry(c,{depth:.012,bevelEnabled:false});q.rotateY(Math.PI/2);q.translate(2.69,0,0);at('cam',q)}
  // asma kat
  hg=sende;kutu('tavan',.15,3.65,.15,4,2.475,2.6);kutu('parke',.15,3.65,.15,3.98,2.6,ustK,1.9);Y0=ustK;kutu('cam',.15,2.68,3.93,3.945,.03,1);for(const a of[.5,1.2,1.9,2.5])kutu('siyah',a-.015,a+.015,3.9,3.97,0,.14);
  const e=D.h-ustK;dolap(.16,2.65,.16,.76,e-.01,'z').cep(.76);panel(1.9,2.4,e);Y0=0;hg=kat1;
  }
 if(tip==='2+1'){const h=D.h,bh=Math.min(h,2.79);
  tezgah(3.76,4.36,.16,3.5);kutu('dolap',3.76,4.1,.16,3.5,1.45,2.5);cizgi('x',4.1,[.85,1.52,2.18,2.85],1.46,2.49);cizgi('x',4.36,[.85,1.2,1.75,2.4,3.05],.11,.85);kutu('metro',3.751,3.762,.16,3.5,.9,1.45,1);kutu('isik',3.79,3.81,.2,3.45,1.44,1.449);evye(4.05,1.4,.44,.8);musluk(3.85,1.4,Math.PI/2);ocak(4.06,2.75);firin(4.36,2.75,Math.PI/2);bulasik(4.36,1.5,Math.PI/2);tezgah(4.36,4.5,.16,.76);buzdolabi(4.5,5.18,.16,.8,2.5);dolap(5.28,5.72,.16,.8,bh-.02,'z').cep(.8);
  
  panel(5.7,2.1,h);panel(5.6,5.9,h);
  dolap(.16,2.44,2.78,3.39,bh-.02,'z').cep(2.78);panel(1.9,1.8,h);
  dolap(.16,2.44,5.41,6,bh-.02,'z').cep(6);panel(1.9,7.2,h);
  dus(.15,1.12,3.5,4.42,.16,3.96,Math.PI/2,[[.17,1.12,4.42,4.43],[1.12,1.13,3.52,4.42]]);kapla([[.16,2.44,3.501,3.515],[.16,2.44,5.285,5.299],[2.435,2.449,3.5,4.4]],bh);if(D.orta)kapla([[.151,.165,3.5,5.3]],bh);else{kapla([[.151,.165,3.5,4.6],[.151,.165,5.2,5.3]],bh);kutu('karo',.151,.165,4.6,5.2,0,1.6,1.2)}klozet(.43,4.85,Math.PI/2);lavabo(1.75,3.516,0,.85);panel(1.4,4.6,h);
  }
 for(const[g,o]of par)for(const[ml,l]of Object.entries(o)){for(const q of l)for(const a of Object.keys(q.attributes))if(!['position','normal','uv'].includes(a))q.deleteAttribute(a);const me=new T.Mesh(mergeGeometries(l),m[ml]);l.forEach(q=>q.dispose());me.castShadow=!['cam','buzlu','isik','perde','tablo'].includes(ml);me.receiveShadow=ml!=='isik'&&ml!=='buzlu';me.renderOrder=ml==='cam'?5:ml==='perde'?4:0;g.add(me)}
 // basilabilir zemin
 const zm=new T.MeshBasicMaterial({visible:false}),yuz=(x0,z0,x1,z1,y)=>{const g=new T.PlaneGeometry(x1-x0,z1-z0);g.rotateX(-Math.PI/2);const q=new T.Mesh(g,zm);q.position.set((x0+x1)/2,y,(z0+z1)/2);q.userData.y=y;kok.add(q);basilan.push(q)};
 {const a=D.zemin[0];yuz(a[1],a[2],a[3],a[4],0);for(const b of D.zemin.slice(2))yuz(b[1],b[2],b[3],b[4],0);if(loft)yuz(.15,.15,3.65,4,ustK)}
 // isik
 S.add(new T.HemisphereLight('#ffffff','#a39c94',1.12));
 {const s=new T.DirectionalLight('#fff0da',2.3),w=tip==='2+1'?7.5:3.75,a=new T.Vector3(w*.5+2.2,D.h+5.2,D.son+6).applyMatrix4(M),b=new T.Vector3(w*.5-.4,.4,D.son-3.4).applyMatrix4(M);s.position.copy(a);s.target.position.copy(b);s.castShadow=true;s.shadow.mapSize.set(2048,2048);const r=7;Object.assign(s.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:24});s.shadow.bias=-.0004;s.shadow.normalBias=.025;s.shadow.radius=5;S.add(s,s.target)}
 for(const o of D.oda)if(!/^Teras|Balkon/.test(o[0])){const p=new T.PointLight('#ffe6c8',o[0].startsWith('Duş')?2.6:3.4,7.5,1.5),r=o[2];p.position.set((r[0]+r[2])/2,(o[4]||0)+2.15,(r[1]+r[3])/2).applyMatrix4(M);S.add(p)}

 // kamera ve hareket
 const kam=new T.PerspectiveCamera(66,1,.04,80),ek=ay?-1:1,v=new T.Vector3,v2=new T.Vector3;let en=1,x,y,z,yaw,pit=0,oda=0,ust=false,uy=.6,up=.95,ud=13,yol=null,kirli=true,az=matchMedia('(prefers-reduced-motion:reduce)').matches;const tus=new Set();
 const GOZ=1.58;
 const dur=(a)=>{const p=D.oda[a][3];x=p[0];z=p[1];y=D.oda[a][4]||0;yaw=p[2];pit=ust?0:-.15;oda=a;kirli=true};
 const bolge=()=>{const s=y>1.2;let b=-1;D.oda.forEach((o,i)=>{if(!!o[4]!==s)return;const r=o[2],e=.35;if(x>r[0]-e&&x<r[2]+e&&z>r[1]-e&&z<r[3]+e&&b<0)b=i});return b};
 const cakis=(X,Z,e=.2)=>y<.5&&engel.some(q=>X>q[0]-e&&X<q[2]+e&&Z>q[1]-e&&Z<q[3]+e);
 const acikMi=(X,Z)=>{const n=Math.ceil(Math.hypot(X-x,Z-z)/.08);for(let i=1;i<=n;i++)if(cakis(x+(X-x)*i/n,z+(Z-z)*i/n,.08))return false;return true};
 const git=(P,yw,s)=>{const L=[[x,y,z],...P];let t=0;const K=[0];for(let i=1;i<L.length;i++){t+=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1],L[i][2]-L[i-1][2]);K.push(t)}if(yw!=null){yw=yaw+Math.atan2(Math.sin(yw-yaw),Math.cos(yw-yaw))}yol={L,K,t,y0:yaw,y1:yw,p0:pit,s:Math.max(450,s||t*620),b:performance.now(),bak:P.length>1};kirli=true};
 const C=document.createElement('div');C.className='icK';
 const sec=i=>{const o=D.oda[i],p=o[3];oda=i;if(ust){if(loft){sende.visible=i===2;kes()}yaz();kirli=true;return}
  const su=y>1.2,hs=!!o[4];if(az){dur(i);yaz();return}
  if(loft&&hs&&!su&&acikMi(2.2,7.35))git([[2.3,0,7.35],[2.75,.175,7.35],[3.15,.7,6.85],[3.15,ustK-.17,4.25],[3.15,ustK,3.5]],p[2],7200);
  else if(loft&&su&&!hs&&i===0)git([[3.15,ustK,3.9],[3.15,.7,6.85],[2.75,.175,7.4],[2,0,7.2]],Math.PI*.15,6500);
  else if(!su&&!hs&&acikMi(p[0],p[1]))git([[p[0],0,p[1]]],p[2]);
  else{kap.classList.add('icgec');setTimeout(()=>{dur(i);yaz();setTimeout(()=>kap.classList.remove('icgec'),60)},230)}yaz()};
 const kes_=new T.Plane(new T.Vector3(0,-1,0),0);const kes=()=>{kes_.constant=v.set(0,loft&&sende.visible?ustK+1.5:2.3,0).applyMatrix4(M).y};
 let kap,odaK,ustB,rB;const et=[];
 const yaz=()=>{if(rB)rB.hidden=ust||!D.oda[oda][5];odaK?.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===oda));et.forEach((e,i)=>e.hidden=!ust||(loft&&!!D.oda[i][4]!==sende.visible))};
 const ustMod=b=>{ust=b;tavan.visible=!b;sende.visible=b?oda===2:true;api.disari=!b;api.kesik=b?[kes_]:null;kes();S.background=b?new T.Color('#dfe9ea'):null;if(b){uy=.55;up=.95;ud=(tip==='2+1'?11.2:9.6)*(en<1?1.45:.95)}ustB.setAttribute('aria-pressed',b);ustB.textContent=b?'İçeri dön':'Üstten bak';if(!b){dur(oda)}yaz();kirli=true};
 const R2=new T.Raycaster,P=new Map();let top=0,d0=0,f0=0,bt=0;
 const bas=e=>{if(e.target!==kap&&e.target.tagName!=='CANVAS')return;P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===1){top=0;bt=performance.now()}else top=99;if(P.size===2){const[a,b]=[...P.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1]);f0=ust?ud:kam.fov}try{e.target.setPointerCapture(e.pointerId)}catch{}};
 const sur=e=>{const o=P.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===1){top+=Math.abs(dx)+Math.abs(dy);if(yol&&top>8)yol=null;const k=.0042*Math.min(1.4,900/kap.clientWidth);if(ust){uy-=dx*.006;up=Math.min(1.5,Math.max(.35,up+dy*.005))}else{yaw+=dx*k*ek;pit=Math.max(-1.2,Math.min(1.2,pit+dy*k))}}
  else{const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);zum(f0*d0/d)}kirli=true};
 const zum=f=>{if(ust)ud=Math.min(26,Math.max(5,f));else kam.fov=Math.min(86,Math.max(34,f));kirli=true};
 const bira=e=>{if(!P.delete(e.pointerId)||P.size||top>8||performance.now()-bt>600||ust)return;const r=kap.getBoundingClientRect();R2.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),kam);const h=R2.intersectObjects(basilan,false).filter(q=>Math.abs(q.object.userData.y-y)<.5||q.object.userData.y>y)[0],on=R2.intersectObjects([kat1,sende,tavan],true).find(q=>![m.cam,m.perde].includes(q.object.material));
  if(!h&&!on)return;const en=on&&(!h||on.distance<h.distance-.2)?on:null;const q=v.copy((en||h).point).applyMatrix4(v2.M4),Y=en?(y>1.2?ustK:0):h.object.userData.y;
  if(en&&q.y>y+2.2)return;if(en){const l=Math.hypot(q.x-x,q.z-z)||1,f=Math.max(0,l-.55)/l;q.x=x+(q.x-x)*f;q.z=z+(q.z-z)*f}
  if(Math.abs(Y-y)>.5)return sec(Y>1?2:0);let X=q.x,Z=q.z;if(Y<1){for(let i=0;i<30&&cakis(X,Z,.28);i++){X+=(x-X)*.08;Z+=(z-Z)*.08}}else{X=Math.max(.4,Math.min(3.4,X));Z=Math.max(.4,Math.min(3.7,Z))}if(acikMi(X,Z))git([[X,Y,Z]]);else if(!en){const o=oda;x=X;z=Z;y=Y;const b=bolge();kap.classList.add('icgec');setTimeout(()=>kap.classList.remove('icgec'),200);oda=b<0?o:b;yaz();kirli=true}};
 const tb=e=>{const k=e.key.toLowerCase();if('wasd'.includes(k)||k.startsWith('arrow')){if(ust)return;tus.add(k);e.preventDefault();yol=null}};const tk=e=>tus.delete(e.key.toLowerCase()),tek=e=>{e.preventDefault();zum((ust?ud:kam.fov)*(1+e.deltaY*.0012))};
 v2.M4=M.clone().invert();
 const api={sahne:S,kam,disari:true,kesik:null,
  boyut(w,h){kam.aspect=en=w/h;kam.fov=w<h?78:64;kirli=true;kap=kap||api.kap},
  baslat(k){kap=k;odaK=document.createElement('div');odaK.className='icO';D.oda.forEach((o,i)=>{const b=document.createElement('button');b.innerHTML=o[0];b.onclick=()=>sec(i);odaK.append(b);const e=document.createElement('em');e.className='icE';e.innerHTML=o[0];k.append(e);et.push(e)});
   rB=document.createElement('button');rB.className='icR';rB.textContent='Projenin render’ı';rB.onclick=()=>{const g=document.createElement('button');g.className='icF';g.setAttribute('aria-label','Render’ı kapat');const i=new Image;i.alt=D.oda[oda][0]+' render';i.src='r-'+D.oda[oda][5]+'.jpg';g.append(i);g.onclick=()=>{g.remove();rB.focus()};k.append(g);g.focus()};k.append(rB);ustB=document.createElement('button');ustB.className='icU';ustB.textContent='Üstten bak';ustB.onclick=()=>ustMod(!ust);k.append(odaK,ustB);
   k.addEventListener('pointerdown',bas);k.addEventListener('pointermove',sur);k.addEventListener('pointerup',bira);k.addEventListener('pointercancel',bira);k.addEventListener('wheel',tek,{passive:false});addEventListener('keydown',tb);addEventListener('keyup',tk);dur(0);yaz()},
  adim(t){
   if(yol){const k=Math.min(1,(t-yol.b)/yol.s),e=k<.5?2*k*k:1-(2-2*k)**2/2,a=Math.max(0,e)*yol.t;let i=1;while(i<yol.K.length-1&&yol.K[i]<a)i++;const f=(a-yol.K[i-1])/(yol.K[i]-yol.K[i-1]||1),p=yol.L[i-1],q=yol.L[i];x=p[0]+(q[0]-p[0])*f;y=p[1]+(q[1]-p[1])*f;z=p[2]+(q[2]-p[2])*f;
    if(yol.bak&&k<.8){const h=Math.atan2(-(q[0]-p[0]),-(q[2]-p[2])),d=Math.atan2(Math.sin(h-yaw),Math.cos(h-yaw));yaw+=d*.045;pit+=((q[1]>p[1]+.05?.12:q[1]<p[1]-.05?-.3:0)-pit)*.04}else if(yol.y1!=null){const u=yol.bak?(k-.8)/.2:Math.max(0,e);if(yol.bak&&!yol.yb){yol.yb=1;yol.y0=yaw;yol.y1=yaw+Math.atan2(Math.sin(yol.y1-yaw),Math.cos(yol.y1-yaw))}yaw=yol.y0+(yol.y1-yol.y0)*u;pit+=(-.15-pit)*.1}
    if(k>=1){yol=null;const b=bolge();if(b>=0){oda=b;yaz()}}kirli=true}
   if(tus.size&&!ust){const s=.045,i=(tus.has('w')||tus.has('arrowup'))-(tus.has('s')||tus.has('arrowdown')),j=(tus.has('d'))-(tus.has('a')),d=tus.has('arrowleft')-tus.has('arrowright');yaw+=d*.03*ek;const X=x+(-Math.sin(yaw)*i+Math.cos(yaw)*j*ek)*s,Z=z+(-Math.cos(yaw)*i-Math.sin(yaw)*j*ek)*s,ok=(X,Z)=>y>1?X>.35&&X<3.45&&Z>.35&&Z<3.8:!cakis(X,Z,.2);if(ok(X,z))x=X;if(ok(x,Z))z=Z;const b=bolge();if(b>=0&&b!==oda){oda=b;yaz()}kirli=true}
   if(!kirli)return false;kirli=false;
   if(ust){const w=(tip==='2+1'?7.5:3.75)/2,c=D.son/2,by=sende.visible&&loft?ustK:0;v2.set(w,by,c).applyMatrix4(M);v.set(w+Math.sin(uy*ek)*Math.cos(up)*ud,by+Math.sin(up)*ud,c+Math.cos(uy)*Math.cos(up)*ud).applyMatrix4(M)}
   else{v.set(x,y+GOZ,z).applyMatrix4(M);v2.set(x-Math.sin(yaw)*Math.cos(pit),y+GOZ+Math.sin(pit),z-Math.cos(yaw)*Math.cos(pit)).applyMatrix4(M)}
   kam.position.copy(v);kam.up.set(0,1,0);kam.lookAt(v2);kam.updateMatrixWorld();
   if(ust){const w=kap.clientWidth,h=kap.clientHeight;kam.updateProjectionMatrix();D.oda.forEach((o,i)=>{const r=o[2];v.set((r[0]+r[2])/2,(o[4]||0)+.4,(r[1]+r[3])/2).applyMatrix4(M).project(kam);et[i].style.transform=`translate(${(v.x+1)/2*w}px,${(1-v.y)/2*h}px) translate(-50%,-50%)`})}
   return true},
  bitir(){removeEventListener('keydown',tb);removeEventListener('keyup',tk);for(const[a,f]of[['pointerdown',bas],['pointermove',sur],['pointerup',bira],['pointercancel',bira],['wheel',tek]])kap.removeEventListener(a,f);S.traverse(q=>{q.geometry?.dispose();q.shadow?.map?.dispose()});Object.values(m).forEach(q=>q.dispose());cop.forEach(q=>q.dispose())},
  ad:D.ad,durum:()=>({x,y,z,yaw,oda,ust,yol:!!yol}),sec,ustMod,bak:(a,b,c,d,e=0)=>{x=a;y=b;z=c;yaw=d;pit=e;yol=null;kirli=true},oda:D.oda};
 return api}
