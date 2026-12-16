import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Olculer metre. Plan ve kusbakisi render ayni piksel sistemindedir (2576 x 1449), 1 px = .17247 m
const M=.17247,CX=1215,CY=790,TW=2576,TH=1449;
const px=(x,y)=>[(x-CX)*M,(y-CY)*M];
const KOT={zemin:2.94,loft:8.19,uc:7,pergola:10.6,kule:11.39};
const PB=[675,652,748,620,910,657,805,728,600,793,628,875,712,872,482,958,570,1055,675,1180,535,1222,635,1243,715,1260,835,1285,1030,595,1100,565,1215,535,1270,505,1330,430,1410,385,1570,305,1610,165,1765,190,1830,250,1925,185,1935,305,1885,435,1935,490,1810,530,1885,535,1897,600,1840,685,1897,680,1910,775,1290,660,1395,580,1515,525,1620,575,1714,575,1503,915,1503,1100,1603,1020,1592,1195,1650,910,1645,1130,1620,1280,1750,1315,1755,848,1530,835,1355,845,1385,1310,1490,1315,1510,1335,1940,925,1955,1110,1860,1075,2035,810,2115,875,2110,980,2130,1060,2135,1200,1950,1330,420,810,400,975];
const PS=[868,835,877,880,884,925,893,970,900,1025,780,835,790,890,935,920,945,940,960,1085,945,1020,935,1140,940,1178,957,1185,1015,1185,1095,1180,1095,1135,1180,1155,1245,1130,1185,1185,1260,1170,1310,1165,1285,1198,1320,1140,1310,915,1315,935,1245,1010,1240,785,1195,795,1220,812,1250,818,1150,735,1175,720,1200,712,1010,830,1055,812,895,823,850,795,780,800,960,1282,1025,1285,1130,1288,1200,1292,1270,1292,1340,1292,828,1165,838,1225,560,980,565,1010,570,1110,570,1135,570,1160,640,980,650,1010,655,1055,663,1125,685,1230,575,1238,745,1025,752,1070,762,1140,770,1195,720,935,1520,330,1540,322,1485,347,1440,362,1365,412,1265,465,1580,415,1570,390,1610,370,1640,360,1650,270,1655,295,1670,325,1620,277,1605,320,1630,310,1560,522,1445,565,1490,572,1505,632,1505,675,1520,713,1525,770,1630,640,1635,665,1640,720,1650,780,1655,840,1715,832,1675,842,1700,495,1722,635,1730,690,1735,740,1718,235,1733,290,1752,335,1772,400,1790,455,1710,170,1815,212,1848,310,1862,345,1867,375,1872,395,1825,590,1830,625,1390,800,1350,610,1310,617,1600,925,1600,990,1597,1135,1650,980,1645,1075,1645,1205,1745,915,1745,975,1745,1065,1742,1130,1742,1180,1740,1220,1738,1260,1505,1185,1503,970,1400,1080,1400,1120,1465,1285,1850,905,1870,940,1895,975,1865,1025,1840,1135,1860,1205,1840,1255,1965,815,1985,985,2010,1160,1970,1215,2050,1235,1360,990,1365,1155];
const ARABA=[[[867,552,904,537,1005,490,1072,453,1087,445,1225,365,1290,320,1305,312,1463,232,1483,218,1540,183],.38,.92],[[568,678,590,667],.2,.98],[[700,767,750,750,760,815,772,898,785,973,789,1000,803,1093,820,1202],.99,-.12],[[909,1294,949,1294,992,1294,1110,1302,1192,1305,1286,1307,1433,1315,1540,1315],0,1],[[1757,883,1757,951,1757,1017,1752,1110,1750,1232,1744,585,1753,705,1704,422],1,-.05]];
const SEMSIYE=[1083,800,985,850,964,953,1250,717,1238,985,1168,1118,1342,1033,1567,448,1480,555,1500,605,1515,738,1645,827];
const KULUBE=[1890,893,1888,945,1884,1157,1883,1205,1880,1255,1936,862,1935,952,1932,1018,1932,1066,1929,1130,1928,1176,1927,1228,1926,1281];
const HAVUZ=[[581,980,626,978,638,1224,592,1228],[1612,896,1637,896,1635,1266,1601,1266],[857,698,1192,530,1204,552,867,725],[1291,486,1586,323,1600,350,1303,500],[1568,466,1592,454,1646,818,1602,821],[1432,600,1478,574,1500,787,1484,789],[1850,180,1883,172,1940,428,1905,437]];
const LAGUN=[995,958,1000,1000,990,1050,1003,1085,1020,1106,1045,1110,1080,1108,1130,1090,1190,1081,1245,1086,1270,1112,1295,1120,1311,1108,1313,1080,1316,1050,1312,1020,1300,985,1285,950,1280,915,1283,880,1290,850,1300,815,1297,785,1280,768,1255,758,1220,756,1180,760,1145,772,1122,795,1100,820,1075,840,1045,858,1040,875,1043,895,1035,925,1015,948];
const ADA=[1135,805,1160,790,1190,780,1220,775,1250,785,1268,805,1275,830,1270,855,1260,880,1257,910,1262,950,1265,990,1255,1020,1235,1038,1205,1035,1188,1010,1180,985,1165,965,1130,945,1105,915,1100,880,1103,850,1115,825];
const COCUK=[955,890,975,880,1010,880,1030,885,1030,910,1015,930,990,942,975,935,965,915,953,900];
const ALAN=[400,690,700,612,1300,300,1650,95,1905,0,1965,500,1970,775,2130,765,2135,1200,2085,1340,1835,1345,1770,1395,1100,1372,800,1355,400,1290,400,1225,455,1235,455,955,690,915,655,690,410,745];
const icinde=(x,y)=>{let k=false;for(let i=0,j=ALAN.length-2;i<ALAN.length;j=i,i+=2){const a=ALAN[i],b=ALAN[i+1],c=ALAN[j],d=ALAN[j+1];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)k=!k}return k};

const km=d=>d<1000?d+' m':(d/1000).toLocaleString('tr-TR',{maximumFractionDigits:1})+' km';
let tohum=7;const rnd=()=>(tohum=(tohum*16807)%2147483647)/2147483647;
const tuval=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};

function dokular(){
 const perde=(g,x,y,w,h)=>{const q=g.createLinearGradient(x,y,x,y+h);q.addColorStop(0,'#77716f');q.addColorStop(.5,'#8d8583');q.addColorStop(1,'#a0968f');g.fillStyle=q;g.fillRect(x,y,w,h);for(let i=0;i<w;i+=5){g.fillStyle=`rgba(${i%10?'30,28,34':'235,225,220'},.16)`;g.fillRect(x+i,y,2.4,h)}const r=g.createLinearGradient(x,y,x+w,y+h);r.addColorStop(0,'rgba(120,150,180,.45)');r.addColorStop(.45,'rgba(40,50,66,.28)');r.addColorStop(1,'rgba(20,24,32,.35)');g.fillStyle=r;g.fillRect(x,y,w,h)};
 const pencere=(w,h,yatay)=>tuval(w,h,g=>{perde(g,0,0,w,h);g.fillStyle='#111315';const k=w*.035;g.fillRect(0,0,w,k);g.fillRect(0,h-k,w,k);g.fillRect(0,0,k,h);g.fillRect(w-k,0,k,h);g.fillRect(w/2-k/2,0,k,h);yatay.forEach(y=>g.fillRect(0,h*y-k/2,w,k))});
 return{
  loft:pencere(128,192,[.5]),yer:pencere(128,112,[]),
  kafes:tuval(64,192,(g,w,h)=>{g.fillStyle='#cfcac8';g.fillRect(0,0,w,h);g.strokeStyle='#0d0e0f';g.lineWidth=5;for(let i=0;i<26;i++){const a=rnd()*6.3,x=rnd()*w,y=rnd()*h;g.beginPath();g.moveTo(x-Math.cos(a)*60,y-Math.sin(a)*60);g.lineTo(x+Math.cos(a)*60,y+Math.sin(a)*60);g.stroke()}g.strokeRect(2,2,w-4,h-4);for(let i=0;i<420;i++){const y=h-Math.pow(rnd(),1.7)*h*.75;g.fillStyle=`hsl(${85+rnd()*30},${40+rnd()*25}%,${16+rnd()*20}%)`;g.fillRect(rnd()*w,y,5,5)}}),
  sarmasik:tuval(64,96,(g,w,h)=>{g.fillStyle='#2c4a1c';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){g.fillStyle=`hsl(${80+rnd()*40},${40+rnd()*30}%,${15+rnd()*25}%)`;g.fillRect(rnd()*w,rnd()*h,4,4)}}),
  kapi:tuval(96,112,(g,w,h)=>{g.fillStyle='#f3f1f0';g.fillRect(0,0,w,h);g.fillStyle='#17130f';g.fillRect(34,12,38,h-12);g.fillStyle='#3a332c';for(let y=30;y<h;y+=20)g.fillRect(34,y,38,1.5);g.fillStyle='#fff6dc';g.fillRect(12,26,14,56);g.fillStyle='#17130f';g.fillRect(14,28,10,52)}),
  cam:tuval(64,256,(g,w,h)=>{const q=g.createLinearGradient(0,0,w,h);q.addColorStop(0,'#5f7386');q.addColorStop(.5,'#2e3a46');q.addColorStop(1,'#6b6762');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='#0f1113';for(let i=0;i<=6;i++)g.fillRect(0,i*h/6-2,w,4);for(const x of[0,w/3,w*2/3,w-4])g.fillRect(x,0,4,h)}),
  lama:(()=>{const t=tuval(32,32,g=>{g.fillStyle='#8f8c90';g.fillRect(0,0,32,32);g.fillStyle='#d5d2d3';g.fillRect(0,0,20,32)});t.wrapS=t.wrapT=T.RepeatWrapping;return t})(),
  seramik:(()=>{const t=tuval(128,128,g=>{g.fillStyle='#b9b6b8';g.fillRect(0,0,128,128);for(let i=0;i<500;i++){g.fillStyle=`rgba(${rnd()>.5?'255,255,255':'90,88,94'},.06)`;g.fillRect(rnd()*128,rnd()*128,rnd()*24,3)}g.fillStyle='rgba(120,116,120,.5)';for(const i of[0,64]){g.fillRect(i,0,1.5,128);g.fillRect(0,i,128,1.5)}});t.wrapS=t.wrapT=T.RepeatWrapping;return t})(),
  yaprak:tuval(64,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.lineCap='round';g.strokeStyle='#7c7a32';g.lineWidth=3;g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.stroke();for(let i=0;i<34;i++){const y=22+i*6.4,b=Math.sin(Math.min(1,(i+5)/39)*3.05)*w*.48+2;for(const s of[-1,1]){g.strokeStyle=`hsl(${68+rnd()*28},${42+rnd()*22}%,${19+rnd()*19}%)`;g.lineWidth=3.1;g.beginPath();g.moveTo(w/2,y);g.lineTo(w/2+s*b,y+17);g.stroke()}}}),
  kenar:tuval(1024,576,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);g.fillStyle=g.strokeStyle='#fff';g.beginPath();for(let i=0;i<ALAN.length;i+=2)g.lineTo(ALAN[i]/TW*w,ALAN[i+1]/TH*h);g.closePath();g.fill();for(let i=1;i<9;i++){g.globalAlpha=.16;g.lineWidth=i*1.6;g.stroke()}})
 };
}

export default async function kur(el,{blok,renk,sec,cevre,yerSec}){
 const R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
 const mobil=matchMedia('(pointer:coarse)').matches;
 R.setPixelRatio(Math.min(devicePixelRatio,mobil?1.75:2));R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.02;
 R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
 R.domElement.className='cv';el.append(R.domElement);
 const eti=document.createElement('div');eti.className='et';el.append(eti);
 const S=new T.Scene(),gok=new T.Color('#c6dcea');S.background=gok;S.fog=new T.Fog(gok,700,3000);
 const K=new T.PerspectiveCamera(38,1,1,14000),O=new OrbitControls(K,R.domElement);
 Object.assign(O,{enableDamping:true,dampingFactor:.09,maxPolarAngle:1.42,minDistance:16,maxDistance:10500,zoomToCursor:false,rotateSpeed:.7,screenSpacePanning:false});
 S.add(new T.HemisphereLight('#e4f0ff','#8c8468',1.75));
 const gun=new T.DirectionalLight('#fff0d8',3.1);gun.position.set(-120,170,130);gun.castShadow=true;gun.shadow.mapSize.set(mobil?2048:4096,mobil?2048:4096);
 Object.assign(gun.shadow.camera,{left:-175,right:175,top:135,bottom:-150,near:20,far:480});gun.shadow.bias=-.0006;gun.shadow.normalBias=.12;S.add(gun);

 const dk=dokular(),L=(c,o)=>new T.MeshLambertMaterial({color:c,...o});
 const mat={beyaz:L('#f4f2f1'),toprak:L('#b59a8b'),koyu:L('#16181a'),isik:new T.MeshBasicMaterial({color:'#fffaf0'}),cim:L('#466b22'),cit:L('#3f6427'),ahsap:L('#8a5a36'),cati:L('#70452a'),kumas:L('#f0ece6'),seramik:L('#fff',{map:dk.seramik}),lama:L('#fff',{map:dk.lama}),loft:L('#fff',{map:dk.loft}),yer:L('#fff',{map:dk.yer}),kafes:L('#fff',{map:dk.kafes}),sarmasik:L('#fff',{map:dk.sarmasik}),kapi:L('#fff',{map:dk.kapi}),cam:L('#fff',{map:dk.cam}),korkuluk:L('#9fb4bd',{transparent:true,opacity:.35})};
 let iste=true;
 const ust=new T.Group(),alt=new T.Group(),kesit=new T.Group();S.add(alt,ust,kesit);
 const hav=new Map([[ust,{}],[alt,{}],[kesit,{}]]);
 const ekle=(g,m,geo)=>(hav.get(g)[m]??=[]).push(geo);
 const bitir=()=>hav.forEach((o,g)=>{for(const[m,l]of Object.entries(o)){const me=new T.Mesh(mergeGeometries(l),mat[m]);me.castShadow=m!=='isik'&&m!=='korkuluk';me.receiveShadow=true;me.matrixAutoUpdate=false;g.add(me)}});

 const birim={},B={};
 for(const[ad,b]of Object.entries(blok)){
  let a=b.a,f=1;const n=b.n;if(a[0]*n[1]-a[1]*n[0]<0){a=[-a[0],-a[1]];f=-1}
  const ox=b.o[0]-CX*M,oz=b.o[1]-CY*M,mt=new T.Matrix4().set(a[0],0,n[0],ox, 0,1,0,0, a[1],0,n[1],oz, 0,0,0,1);
  const U=b.u.map(([u,k,t,s0,s1,t0,t1])=>({u,k,t,s0:f>0?s0:-s1,s1:f>0?s1:-s0})).sort((p,q)=>p.k-q.k||p.s0-q.s0);
  const kutu=(g,m,s0,s1,t0,t1,y0,y1,uv)=>{const q=new T.BoxGeometry(s1-s0,y1-y0,t1-t0);if(uv){const A=q.attributes.uv,N=q.attributes.normal;for(let i=0;i<A.count;i++)if(Math.abs(N.getY(i))>.5)A.setXY(i,A.getX(i)*(s1-s0)/uv,uv===.5?0:A.getY(i)*(t1-t0)/uv)}q.translate((s0+s1)/2,(y0+y1)/2,(t0+t1)/2);q.applyMatrix4(mt);ekle(g,m,q)};
  // yon: -1 bahce cephesi, 1 koridor cephesi
  const levha=(g,m,s0,s1,t,y0,y1,yon)=>{const q=new T.PlaneGeometry(s1-s0,y1-y0);if(yon<0)q.rotateY(Math.PI);q.translate((s0+s1)/2,(y0+y1)/2,t);q.applyMatrix4(mt);ekle(g,m,q)};
  const dunya=(s,y,t)=>new T.Vector3(s,y,t).applyMatrix4(mt);
  const BF=-4.4,KF=4.9,up=U.filter(q=>q.k),dn=U.filter(q=>!q.k),S0=up[0].s0,S1=up.at(-1).s1,kule=[];
  const grup=[[up[0]]];for(let i=1;i<up.length;i++){if(up[i].s0-up[i-1].s1>.8){kule.push([up[i-1].s1,up[i].s0]);grup.push([])}grup.at(-1).push(up[i])}

  // zemin kat
  kutu(alt,'beyaz',S0,S1,BF,KF,0,KOT.zemin-.25);
  kutu(alt,'beyaz',S0,S1,BF-.45,KF+1.25,KOT.zemin-.35,KOT.zemin+.08);
  for(const q of dn){const w=q.s1-q.s0,ik=q.t==='2+1'?[[q.s0,(q.s0+q.s1)/2],[(q.s0+q.s1)/2,q.s1]]:[[q.s0,q.s1]];
   for(const[p,r]of ik){levha(alt,'yer',p+.4,r-.4,BF-.03,.2,2.7,-1);levha(alt,'kapi',p+.9,r-.9,KF+.03,.12,2.6,1)}
   kutu(alt,'cit',q.s0-.18,q.s0+.18,BF-4.2,BF-1.3,0,.85);
   kutu(kesit,'seramik',q.s0+.1,q.s1-.1,BF+.1,KF-.1,KOT.zemin,KOT.zemin+.1,3);kutu(kesit,'beyaz',q.s0-.1,q.s0+.1,BF,KF,KOT.zemin,KOT.zemin+.35)}
  kutu(kesit,'beyaz',S1-.1,S1+.1,BF,KF,KOT.zemin,KOT.zemin+.35);kutu(kesit,'beyaz',S0,S1,BF-.1,BF+.1,KOT.zemin,KOT.zemin+.35);kutu(kesit,'beyaz',S0,S1,KF-.1,KF+.1,KOT.zemin,KOT.zemin+.35);
  for(const[p,r]of kule){kutu(alt,'toprak',p-.12,r+.12,BF-1.5,KF+1.4,0,KOT.zemin+.1);levha(alt,'cam',p+.35,r-.35,BF-1.53,.1,3,-1);levha(alt,'cam',p+.35,r-.35,KF+1.43,.1,3,1)}

  // cerceve: zeminden cati hizasina kadar cikan toprak rengi portal
  const ayak=(s,h,d=1.2)=>{for(const[g,y0,y1]of[[alt,0,KOT.zemin],[ust,KOT.zemin,h]]){kutu(g,'toprak',s-.17,s+.17,BF-d,BF,y0,y1);kutu(g,'isik',s-.035,s+.035,BF-d-.03,BF-d,y0,g===ust?h-.14:y1)}};
  const portal=(p,r,h)=>{ayak(p+.1,h);ayak(r-.1,h);kutu(ust,'toprak',p-.07,r+.07,BF-1.2,BF,h-.35,h);kutu(ust,'isik',p+.1,r-.1,BF-1.23,BF-1.2,h-.17,h-.1)};

  grup.forEach((g,gi)=>{
   const lf=g.filter(q=>q.t==='1+1'),uc=g.filter(q=>q.t==='2+1'),l0=lf[0].s0,l1=lf.at(-1).s1,h=KOT.loft,tersi=uc.length&&uc[0].s0>l0;
   // loft bolumu
   kutu(ust,'beyaz',l0,l1,BF,KF,KOT.zemin,h-.1);kutu(ust,'seramik',l0,l1,BF,KF,h-.1,h,3);
   kutu(ust,'beyaz',l0,l1,BF-.5,BF+.05,h-.35,h+.55);kutu(ust,'korkuluk',l0,l1,BF-.1,BF-.04,h+.55,h+1.1);
   kutu(ust,'beyaz',l0,l1,KF-.1,KF+.75,h-.15,h+1.05);
   kutu(ust,'korkuluk',l0,l1,BF-.42,BF-.36,KOT.zemin+.08,KOT.zemin+1.05);
   for(const q of lf){const o=(q.s0+q.s1)/2;levha(ust,'loft',q.s0+.42,q.s1-.42,BF-.03,KOT.zemin+.12,h-.75,-1);
    levha(ust,'kapi',q.s0+1,q.s1-.6,KF+.03,KOT.zemin+.1,KOT.zemin+2.4,1);
    kutu(ust,'kumas',o-1.1,o+1.1,BF+1,BF+1.8,h,h+.55);kutu(ust,'kumas',o-1.1,o-.4,BF+2.5,BF+3.2,h,h+.5);kutu(ust,'ahsap',o-.1,o+1,BF+2.5,BF+3.1,h,h+.35)}
   lf.forEach((q,i)=>{if(i%2===0){levha(ust,'kafes',q.s0-.6,q.s0+.6,KF+.06,KOT.zemin+.1,h-.3,1);levha(alt,'sarmasik',q.s0-.6,q.s0+.6,KF+.06,.1,2.9,1)}else{kutu(ust,'beyaz',q.s0-1,q.s0+1.4,KF+1.1,KF+1.25,KOT.zemin+.08,KOT.zemin+.95);kutu(ust,'cit',q.s0-.9,q.s0+1.3,KF+1,KF+1.35,KOT.zemin+.9,KOT.zemin+1.2)}});
   kutu(ust,'korkuluk',l0,l1,KF+1.17,KF+1.2,KOT.zemin+.08,KOT.zemin+1.05);
   // pergola (koridor tarafinda)
   const y=KOT.pergola,pt=.5;kutu(ust,'lama',l0,l1,pt+.2,KF+.2,y-.12,y,.5);
   for(const[t0,t1]of[[pt,pt+.25],[KF+.1,KF+.35]]){kutu(ust,'toprak',l0,l1,t0,t1,y-.32,y+.06)}
   kutu(ust,'isik',l0,l1,pt-.03,pt,y-.12,y-.05);
   kutu(ust,'toprak',l0,l0+.25,pt,KF+.35,y-.32,y+.06);kutu(ust,'toprak',l1-.25,l1,pt,KF+.35,y-.32,y+.06);
   const ad2=Math.max(2,Math.round((l1-l0)/3.7));for(let i=0;i<=ad2;i++){const s=l0+.15+(l1-l0-.3)*i/ad2;for(const d of i%2?[-.25,0,.25]:[0])for(const t of[pt+.12,KF+.2])kutu(ust,'toprak',s+d-.06,s+d+.06,t-.06,t+.06,h,y-.3)}
   // cerceve duzeni: 1 duz, 2'li portal, 1 duz (render'daki ritim)
   const pr=(i,j)=>portal(lf[i].s0,lf[j].s1,h+.05),fn=i=>ayak(lf[i].s0,h-.1,.9);
   if(lf.length===6){fn(1);pr(2,3);fn(5)}else if(lf.length===4)pr(1,2);else if(lf.length===3)pr(0,1);else if(lf.length===2)pr(0,1);
   // 2+1 uc daireler: bir kademe alcak
   for(const q of uc){const e=KOT.uc,dis=q.s0<l0?-1:1,o=(q.s0+q.s1)/2,ic=dis<0?[o,q.s1]:[q.s0,o],ds=dis<0?[q.s0,o]:[o,q.s1];
    kutu(ust,'beyaz',q.s0,q.s1,BF,KF,KOT.zemin,e-.1);kutu(ust,'seramik',q.s0,q.s1,BF,KF,e-.1,e,3);
    kutu(ust,'beyaz',q.s0,q.s1,BF-.45,BF+.05,e-.35,e+.8);kutu(ust,'beyaz',q.s0,q.s1,KF-.1,KF+.6,e-.15,e+.9);
    const gs=dis<0?[q.s0-.05,q.s0+.2]:[q.s1-.2,q.s1+.05];kutu(ust,'beyaz',...gs,BF,KF,e-.1,e+.9);
    const ys=dis<0?q.s1:q.s0;kutu(ust,'beyaz',ys-.12,ys+.12,BF,KF,e,h+1);for(let i=0;i<4;i++){const c=ys+dis*(.5+i*.7);kutu(ust,'beyaz',c-.36,c+.36,.6,1.7,e,h-.2-i*.36)}
    for(const z of[ic,ds]){levha(ust,'yer',z[0]+.5,z[1]-.5,BF-.03,KOT.zemin+.12,KOT.zemin+2.55,-1);levha(ust,'kapi',z[0]+.9,z[1]-.6,KF+.03,KOT.zemin+.1,KOT.zemin+2.4,1)}
    portal(ds[0],ds[1],e+.35);ayak(ys,e+.2,1);
    kutu(ust,'kumas',o-1.2,o+1.2,-2.6,-1.8,e,e+.55);kutu(ust,'ahsap',o-1,o+1,-.4,.6,e,e+.75);
    const su=dis<0?S0-.04:S1+.04,pl=(g,m,y0,y1)=>{const w=new T.PlaneGeometry(1.5,y1-y0);w.rotateY(dis*Math.PI/2);w.translate(su,(y0+y1)/2,1.2);w.applyMatrix4(mt);ekle(g,m,w)};pl(ust,'kafes',KOT.zemin+.1,e-.2);pl(alt,'sarmasik',.1,3)}
  });
  for(const[p,r]of kule){kutu(ust,'toprak',p-.12,r+.12,BF-1.5,KF+1.4,KOT.zemin+.1,KOT.kule);
   for(const[t,y]of[[BF-1.53,-1],[KF+1.43,1]]){levha(ust,'cam',p+.45,r-.45,t,KOT.zemin+.5,KOT.kule-1,y);const q=y<0?[t-.02,t]:[t,t+.02];kutu(ust,'isik',p+.16,p+.24,...q,0.1+KOT.zemin,KOT.kule-.35);kutu(ust,'isik',r-.24,r-.16,...q,.1+KOT.zemin,KOT.kule-.35);kutu(ust,'isik',p+.16,r-.16,...q,KOT.kule-.43,KOT.kule-.35)}}
  for(const q of U){const y1=q.k?(q.t==='2+1'?KOT.uc:KOT.loft)+.06:KOT.zemin+.14,y0=q.k?KOT.zemin+.1:.05,g=new T.BoxGeometry(q.s1-q.s0-.16,y1-y0,KF-BF+.24);g.translate((q.s0+q.s1)/2,(y0+y1)/2,(BF+KF)/2);g.applyMatrix4(mt);let gg=g;if(q.k&&q.t==='1+1'){const c=new T.BoxGeometry(q.s1-q.s0-.16,.1,KF+.2-.5);c.translate((q.s0+q.s1)/2,KOT.pergola+.14,(KF+.7)/2);c.applyMatrix4(mt);gg=mergeGeometries([g,c])}
   birim[q.u]={g:gg,k:q.k,blok:ad,ust:dunya((q.s0+q.s1)/2,y1+.6,(BF+KF)/2-(q.k?1.6:0)),bak:new T.Vector3(-b.n[0],0,-b.n[1])}}
  B[ad]={c:dunya((S0+S1)/2,9,0),boy:S1-S0,bak:new T.Vector3(-b.n[0],0,-b.n[1])};
 }

 // zemin: projenin kendi kusbakisi render'i
 const doku=await new T.TextureLoader().loadAsync('zemin.jpg');doku.colorSpace=T.SRGBColorSpace;doku.anisotropy=R.capabilities.getMaxAnisotropy();
 const kn=dk.kenar;kn.colorSpace=T.NoColorSpace;
 
 const ze=new T.Mesh(new T.PlaneGeometry(TW*M,TH*M),L('#fff',{map:doku,alphaMap:kn,transparent:true}));ze.rotation.x=-Math.PI/2;ze.position.set((TW/2-CX)*M,0,(TH/2-CY)*M);ze.receiveShadow=true;ze.renderOrder=-1;S.add(ze);

 // su
 const egri=(d)=>{const p=[];for(let i=0;i<d.length;i+=2){const[x,z]=px(d[i],d[i+1]);p.push(new T.Vector3(x,0,z))}return new T.CatmullRomCurve3(p,true).getPoints(d.length*2).slice(0,-1).map(v=>new T.Vector2(v.x,-v.z))};
 const su=(sh,m,y)=>{const q=new T.Mesh(new T.ShapeGeometry(sh),m);q.rotation.x=-Math.PI/2;q.position.y=y;q.receiveShadow=true;S.add(q)};
 const gs=new T.Scene();gs.background=tuval(16,64,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#3f7fc0');q.addColorStop(.48,'#cfe6f4');q.addColorStop(.52,'#b9c6a8');q.addColorStop(1,'#5d7040');g.fillStyle=q;g.fillRect(0,0,w,h)});gs.background.mapping=T.EquirectangularReflectionMapping;
 const pm=new T.PMREMGenerator(R),env=pm.fromScene(gs).texture;pm.dispose();
 const dalga=tuval(256,256,(g,w,h)=>{const im=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const f=(a,b,c)=>Math.sin((x*a+y*b)/w*6.2832+c),dx=.5*f(3,2,0)+.4*f(5,-4,1)+.3*f(-7,9,2),dy=.5*f(2,-3,.5)+.4*f(6,5,2)+.3*f(9,7,1),i=(y*w+x)*4;im.data[i]=128+dx*50;im.data[i+1]=128+dy*50;im.data[i+2]=235;im.data[i+3]=255}g.putImageData(im,0,0)});dalga.colorSpace=T.NoColorSpace;dalga.wrapS=dalga.wrapT=T.RepeatWrapping;dalga.repeat.set(.11,.11);
 const sm=c=>new T.MeshStandardMaterial({color:c,roughness:.12,metalness:0,envMap:env,envMapIntensity:.9,normalMap:dalga,normalScale:new T.Vector2(.35,.35),transparent:true,opacity:.62});
 const lg=new T.Shape(egri(LAGUN));lg.holes.push(new T.Path(egri(ADA)));const turk=sm('#38bfc0');su(lg,turk,.06);su(new T.Shape(egri(COCUK)),turk,.06);
 const mavi=sm('#1c86b4');for(const h of HAVUZ){const p=[];for(let i=0;i<8;i+=2){const[x,z]=px(h[i],h[i+1]);p.push(new T.Vector2(x,-z))}su(new T.Shape(p),mavi,.06)}

 // sosyal alan: lagun bari, kopruler, semsiyeler, kulubeler, kubbe, koprulu gecisler
 const serbest=(m,geo,x,y,z,ry=0)=>{geo.rotateY(ry);geo.translate(x,y,z);ekle(alt,m,geo)};
 {const[x,z]=px(1188,862);serbest('cam',new T.CylinderGeometry(7.4,7.4,3.2,12),x,1.6,z);serbest('beyaz',new T.CylinderGeometry(9,8.7,.8,12),x,3.6,z,.26);
  const[x2,z2]=px(1186,905);for(let i=-7;i<=7;i++)serbest('beyaz',new T.BoxGeometry(.28,.35,3.4),x2+i*.95,3.55,z2-1-Math.abs(i)*.16-(i*i)*.03);
  for(const[a,b,r]of[[1134,803,-.75],[1279,857,-.18]]){const[p,q]=px(a,b);serbest('ahsap',new T.BoxGeometry(9.6,.3,3.6),p,.7,q,r);for(const t of[-1.75,1.75])serbest('ahsap',new T.BoxGeometry(9.6,.8,.14),p+Math.sin(r)*t,1.2,q+Math.cos(r)*t,r)}
  for(let i=0;i<SEMSIYE.length;i+=2){const[p,q]=px(SEMSIYE[i],SEMSIYE[i+1]);serbest('kumas',new T.ConeGeometry(2.9,.9,16),p,3.2,q);serbest('ahsap',new T.CylinderGeometry(.07,.07,3,6),p,1.5,q)}
  for(let i=0;i<KULUBE.length;i+=2){const[p,q]=px(KULUBE[i],KULUBE[i+1]);serbest('ahsap',new T.BoxGeometry(2.5,2.4,3.8),p,1.2,q);const c=new T.CylinderGeometry(2.1,2.1,4.4,3);c.rotateX(Math.PI/2);c.rotateZ(Math.PI);c.scale(1,.55,1);serbest('cati',c,p,3,q)}
  const[p,q]=px(1990,1042),d=new T.SphereGeometry(7,24,8,0,6.2832,0,1.5708);d.scale(1,.42,1);serbest('beyaz',d,p,.1,q);
  const[kx,kz]=px(1018,1088);class V extends T.Curve{getPoint(t){const a=t*7;return new T.Vector3(kx+3.4*Math.cos(a+1),5-4.6*t,kz+2.6*Math.sin(a+1))}}mat.kaydirak=L('#c9a273');serbest('kaydirak',new T.TubeGeometry(new V,50,.7,7),0,0,0);serbest('beyaz',new T.BoxGeometry(2,4.6,2),kx+1.4,2.3,kz+3.4)}
 for(const c of[[1165,405,1190,395,1218,392,1250,452,1250,470,1238,484,1200,488,1190,470],[1230,547,1255,542,1280,541,1309,598,1306,612,1294,620,1262,622,1252,602]]){
  const p=[];for(let i=0;i<c.length;i+=2)p.push(px(c[i],c[i+1]));const mx=p.reduce((t,v)=>t+v[0],0)/p.length,mz=p.reduce((t,v)=>t+v[1],0)/p.length,sh=new T.Shape(p.map(v=>new T.Vector2(v[0],-v[1])));sh.holes.push(new T.Path(p.map(v=>new T.Vector2(mx+(v[0]-mx)*.74,-(mz+(v[1]-mz)*.74)))));
  const q=new T.ExtrudeGeometry(sh,{depth:1,bevelEnabled:false});q.rotateX(-Math.PI/2);q.translate(0,6.4,0);ekle(ust,'beyaz',q);
  for(let i=-6;i<=6;i++){const s=new T.BoxGeometry(.28,.5,0.01+6.6-Math.abs(i)*.22);s.rotateY(1.35);s.translate(mx+i*.48,6.9,mz+i*.95);ekle(ust,'beyaz',s)}}
 // karisik (indeksli/indekssiz) geometriler
 for(const[,o]of hav)for(const k in o)o[k]=o[k].map(g=>{const q=g.index?g.toNonIndexed():g;for(const a of Object.keys(q.attributes))if(!['position','normal','uv'].includes(a))q.deleteAttribute(a);return q});
 bitir();

 // palmiye, araba, orman
 const m4=new T.Matrix4,qq=new T.Quaternion,vy=new T.Vector3(0,1,0);
 const palm=(()=>{const y=[],gv=new T.CylinderGeometry(.1,.2,1,6,1).toNonIndexed();gv.translate(0,.5,0);
  for(let i=0;i<20;i++){const p=new T.PlaneGeometry(.2,1,2,6),P=p.attributes.position,e=[1.15,.62,.2,.85][i%4];for(let j=0;j<P.count;j++){const t=.5-P.getY(j),x=P.getX(j);P.setXYZ(j,x,e*t*.55-t*t*(.62+e*.12)-Math.abs(x)*.7,t*(.5+(i%3)*.03))}
   const A=p.attributes.uv;for(let j=0;j<A.count;j++)A.setY(j,A.getY(j));p.rotateY(i*2.4);{const N=p.attributes.normal,Q=p.attributes.position;for(let j=0;j<N.count;j++){const n=new T.Vector3(Q.getX(j),.55,Q.getZ(j)).normalize();N.setXYZ(j,n.x,n.y,n.z)}}y.push(p)}return[gv,mergeGeometries(y)]})();
 const ym=new T.MeshLambertMaterial({map:dk.yaprak,alphaTest:.3,alphaToCoverage:true,side:T.DoubleSide}),liste=[];
 for(let i=0;i<PB.length;i+=2)if(icinde(PB[i],PB[i+1]))liste.push([PB[i],PB[i+1],8.6+rnd()*2,8.4]);for(let i=0;i<PS.length;i+=2)liste.push([PS[i],PS[i+1],4.2+rnd()*1.6,4.4]);
 const gi=new T.InstancedMesh(palm[0],L('#a3937c'),liste.length),yi=new T.InstancedMesh(palm[1],ym,liste.length);
 liste.forEach(([a,b,h,r],i)=>{const[x,z]=px(a,b);gi.setMatrixAt(i,m4.compose(new T.Vector3(x,0,z),qq.identity(),new T.Vector3(r/6,h,r/6)));yi.setMatrixAt(i,m4.compose(new T.Vector3(x,h,z),qq.setFromAxisAngle(vy,rnd()*6.28),new T.Vector3(r,r*.8,r)));yi.setColorAt(i,new T.Color().setHSL(.2+rnd()*.04,.1,.78+rnd()*.16))});
 ym.customDepthMaterial=null;yi.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:dk.yaprak,alphaTest:.35});gi.castShadow=yi.castShadow=true;S.add(gi,yi);
 {const ka=new T.BoxGeometry(1.85,.75,4.5).toNonIndexed(),ks=new T.BoxGeometry(1.55,.6,2.2).toNonIndexed();ka.translate(0,.7,0);ks.translate(0,1.35,-.2);const pos=[];for(const[l,dx,dy]of ARABA)for(let i=0;i<l.length;i+=2)pos.push([l[i],l[i+1],Math.atan2(dx,dy)]);
  const g1=new T.InstancedMesh(ka,new T.MeshStandardMaterial({roughness:.3,metalness:.3,envMap:env}),pos.length),g2=new T.InstancedMesh(ks,new T.MeshStandardMaterial({color:'#15191d',roughness:.15,envMap:env}),pos.length);
  pos.forEach(([a,b,r],i)=>{const[x,z]=px(a,b);m4.compose(new T.Vector3(x,0,z),qq.setFromAxisAngle(vy,r),new T.Vector3(1,1,1));g1.setMatrixAt(i,m4);g2.setMatrixAt(i,m4);g1.setColorAt(i,new T.Color(['#f4f4f4','#22262a','#6f7c86'][i%3]))});g1.castShadow=true;S.add(g1,g2)}

 // cevre: 3 km yaricap. Yerel eksen: x=dogu, z=guney (metre); proje koordinatina cevrilir
 const CV=new T.Group(),halka=new T.Group(),Y=[];let cvMod=false,seciliY=null;
 const yerel=(e,n,y=0)=>new T.Vector3(cevre.o[0]+cevre.e[0]*e+cevre.n[0]*n,y,cevre.o[1]+cevre.e[1]*e+cevre.n[1]*n);
 {CV.matrixAutoUpdate=false;CV.matrix.set(cevre.e[0],0,-cevre.n[0],cevre.o[0], 0,1,0,0, cevre.e[1],0,-cevre.n[1],cevre.o[1], 0,0,0,1);S.add(CV);
  const uzak=(x0,x1,c)=>{const q=new T.Mesh(new T.PlaneGeometry(x1-x0,24000),new T.MeshBasicMaterial({color:c}));q.rotation.x=-Math.PI/2;q.position.set((x0+x1)/2,-3,0);CV.add(q)};uzak(-12000,2150,'#8d7760');uzak(2150,12000,'#2c5c74');
  const kn2=tuval(512,512,(g,w)=>{const q=g.createRadialGradient(w/2,w/2,w*.41,w/2,w/2,w*.455);q.addColorStop(0,'#fff');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(0,0,w,w)});kn2.colorSpace=T.NoColorSpace;
  const kn3=tuval(512,512,(g,w)=>{const q=g.createRadialGradient(w/2,w/2,w*.36,w/2,w/2,w*.495);q.addColorStop(0,'#fff');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(0,0,w,w)});kn3.colorSpace=T.NoColorSpace;
  new T.TextureLoader().loadAsync('cevre.jpg').then(t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=R.capabilities.getMaxAnisotropy();const q=new T.Mesh(new T.PlaneGeometry(cevre.R*2,cevre.R*2),new T.MeshBasicMaterial({map:t,alphaMap:kn2,transparent:true,color:'#f3efe8'}));q.rotation.x=-Math.PI/2;q.position.y=-.5;q.renderOrder=-3;CV.add(q);iste=true}).catch(()=>{});
  new T.TextureLoader().loadAsync('yakin.jpg').then(t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=R.capabilities.getMaxAnisotropy();const q=new T.Mesh(new T.PlaneGeometry(cevre.r2*2,cevre.r2*2),new T.MeshBasicMaterial({map:t,alphaMap:kn3,transparent:true,color:'#f3efe8',depthWrite:false}));q.rotation.x=-Math.PI/2;q.position.y=-.4;q.renderOrder=-2;CV.add(q);iste=true}).catch(()=>{});
  {const g=new T.IcosahedronGeometry(1,1);g.translate(0,.75,0);const a=new T.InstancedMesh(g,L('#fff'),cevre.agac.length),o=new T.Object3D;cevre.agac.forEach(([e,n,r],i)=>{o.position.set(e,-.5,-n);o.scale.set(r,r*(.8+(i%5)*.12),r);o.rotation.y=i;o.updateMatrix();a.setMatrixAt(i,o.matrix);a.setColorAt(i,new T.Color().setHSL(.24+(i%7)*.008,.3,.13+(i%5)*.018))});CV.add(a)}
  const kb=new T.BoxGeometry(1,1,1);kb.translate(0,.5,0);const bi=new T.InstancedMesh(kb,L('#fff'),cevre.bina.length),o=new T.Object3D;
  cevre.bina.forEach(([e,n,w,l,a,h,k],i)=>{o.position.set(e,-.5,-n);o.rotation.y=a*Math.PI/180;o.scale.set(w,h,l);o.updateMatrix();bi.setMatrixAt(i,o.matrix);bi.setColorAt(i,new T.Color(k?'#c98f78':['#f1ede6','#e6e0d6','#ddd6cb'][i%3]))});CV.add(bi);
  for(const r of[1000,2000,3000]){const q=new T.Mesh(new T.RingGeometry(r-7,r+7,128),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.75,depthWrite:false,fog:false}));q.rotation.x=-Math.PI/2;q.position.y=1;halka.add(q)}halka.visible=false;CV.add(halka);
  const dn=new T.CylinderGeometry(3,3,1,8);dn.translate(0,.5,0);
  for(const[ad,tur,e,n,d]of cevre.yer)if(d<=3100){const m=new T.Mesh(dn,new T.MeshBasicMaterial({color:'#fff',fog:false}));m.position.set(e,0,-n);m.scale.y=110;m.visible=false;CV.add(m);const q=document.createElement('em');q.className=tur;q.innerHTML='<s></s>';q.append(ad.replace(/ (Resort|Conti|Royal Garden|Hotel|Halk)?( )?&? ?Casino$/,'').replace(' Resort','').replace(' Halk','')+' ');const z=document.createElement('u');z.textContent=km(d);q.append(z);eti.append(q);Y.push({ad,m,d:q,p:yerel(e,n,118),e,n,uz:d})}
  for(const r of[1,2,3]){const q=document.createElement('em');q.className='hl';q.textContent=r+' km';eti.append(q);Y.push({hl:1,d:q,p:yerel(-r*1000*.5,-r*1000*.866,2)})}
  const pr=document.createElement('em');pr.className='proje';pr.textContent='Lagoon Verde';eti.append(pr);Y.unshift({pr:1,d:pr,p:yerel(-75,-25,30)});
 }

 // musait daireler
 const boya=new T.MeshLambertMaterial({color:renk[1],transparent:true,opacity:.82,emissive:renk[1],emissiveIntensity:.22}),secm=new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.55,depthWrite:false}),cizgi=new T.LineBasicMaterial({color:'#ffffff'});
 const gM=new T.Group;S.add(gM);let mes=null,hit=[],secG=null,etk=[],kat=1,liveList=[],seciliU=null,uc=null,kirli=true;
 const ciz=()=>{iste=true};
 function boyut(){const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;R.setSize(w,h);K.aspect=w/h;K.fov=w<h*1.1?46:38;K.updateProjectionMatrix();ciz()}
 function ayarla(k,l,s){
  const degisti=k!==kat||l.join()!==liveList.join()||kirli;
  if(degisti){kat=k;liveList=l;ust.visible=k===1;kesit.visible=k===0;boya.color.set(renk[k]);boya.emissive.set(renk[k]);
   gM.traverse(q=>{if(q.isMesh||q.isLineSegments)if(q!==secG)q.geometry.dispose()});gM.clear();hit=[];etk.forEach(q=>q.d.remove());etk=[];
   const var_=l.filter(u=>birim[u]);if(var_.length){const gs=var_.map(u=>birim[u].g.clone());mes=new T.Mesh(mergeGeometries(gs),boya);gM.add(mes);
    const ln=gs.map(g=>new T.EdgesGeometry(g));gM.add(new T.LineSegments(mergeGeometries(ln),cizgi))}
   const say={};for(const u of var_){const b=birim[u];say[b.blok]=(say[b.blok]||0)+1;const h=new T.Mesh(b.g);h.name=u;h.visible=true;h.updateMatrixWorld();hit.push(h);const d=document.createElement('i');d.textContent=u;eti.append(d);etk.push({d,p:b.ust,u})}
   for(const[b,n]of Object.entries(say)){const d=document.createElement('b');d.innerHTML=`${b}<u>${n}</u>`;eti.append(d);etk.push({d,p:B[b].c.clone().setY(k?12:5),b})}
   kirli=false;R.shadowMap.needsUpdate=true}
  if(secG){gM.remove(secG);secG=null}seciliU=s;if(s&&birim[s]){secG=new T.Mesh(birim[s].g,secm);secG.scale.setScalar(1.0005);secG.renderOrder=3;gM.add(secG)}
  ciz();
 }
 const v=new T.Vector3;
 function etiketle(){const w=el.clientWidth,h=el.clientHeight,uz=K.position.distanceTo(O.target),yakin=uz<(w<600?95:135),gen=cvMod||uz>900,kutular=[];
  const koy=(e,g,x,y,gw,gh)=>{if(g){g=false;const y0=y;for(const[kx,ky]of e.m?[[0,0],[0,28],[-80,0],[-80,28],[0,-28],[-80,56]]:[[0,0]]){const X=T.MathUtils.clamp(x+kx,gw+2,w-gw-2),r=[X-gw,y0+ky-gh,X+gw,y0+ky+gh];if(!kutular.some(q=>r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1])){kutular.push(r);g=true;x=X;y=y0+ky;break}}}e.d.style.display=g?'':'none';if(g)e.d.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`;e.x=g?x:-999;e.y=y;e.gw=gw;return g};
  kutular.push([0,0,w<600?178:186,66],[w-66,0,w,176]);
  for(const e of[...Y].sort((a,b)=>(b.ad===seciliY&&!!seciliY)-(a.ad===seciliY&&!!seciliY))){v.copy(e.p).project(K);let x=(v.x+1)/2*w;const y=(1-v.y)/2*h,ic=x>4&&x<w-4;if(!e.gw0){e.d.style.display='';e.gw0=e.d.offsetWidth/2+3}
   if(!e.hl)x=T.MathUtils.clamp(x,e.gw0+2,w-e.gw0-2);const g=koy(e,gen&&ic&&v.z<1&&y>14&&y<h-14&&(!e.hl||cvMod),x,y,e.gw0,14);if(e.m){e.m.visible=g;e.d.classList.toggle('s',e.ad===seciliY)}}
  for(const e of[...etk].sort((a,b)=>(b.u===seciliU)-(a.u===seciliU))){v.copy(e.p).project(K);let x=(v.x+1)/2*w;const y=(1-v.y)/2*h,on=!gen&&v.z<1&&x>8&&x<w-8&&y>8&&y<h-8;let g=on&&(e.u?yakin||e.u===seciliU:!yakin);
   if(g){g=false;const a=e.u?21:30,b=e.u?12:15,x0=T.MathUtils.clamp(x,a+2,w-a-2);for(const kx of e.u?[0]:[0,-34,34,-68]){const X=T.MathUtils.clamp(x0+kx,a+2,w-a-2),r=[X-a,y-b,X+a,y+b];if(!kutular.some(q=>r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1])){kutular.push(r);g=true;x=X;break}}}
   e.d.style.display=g?'':'none';if(g){e.d.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`;e.d.className=e.u===seciliU?'s':'';e.x=x;e.y=y}else e.x=-99}}
 const git=(poz,hed,sure=900)=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches||document.hidden)sure=0;uc={a:K.position.clone(),b:poz,c:O.target.clone(),d:hed,t:performance.now(),s:sure};ciz()};
 function ev(sure=900){const dar=K.aspect<1.1,hed=dar?new T.Vector3(-14,0,-8):new T.Vector3(-18,0,-8),y=dar?new T.Vector3(62,205,150):new T.Vector3(70,135,140);git(hed.clone().add(y.multiplyScalar(dar?Math.min(1.5,1/Math.max(.66,K.aspect))*1.02:Math.max(1.12,1.72/K.aspect))),hed,sure)}
 function ucus(u){const b=birim[u];if(!b)return;const h=b.ust.clone(),d=b.k?1:.72;h.y*=.6;git(h.clone().addScaledVector(b.bak,44*d).add(new T.Vector3(b.bak.z*14,34+(b.k?0:8),-b.bak.x*14)),h)}
 function blokUcus(a){const b=B[a],h=b.c.clone().setY(3),m=Math.max(52,b.boy*(K.aspect<1.1?1.12:.85));git(h.clone().addScaledVector(b.bak,m*.8).add(new T.Vector3(b.bak.z*m*.25,m*.72,-b.bak.x*m*.25)),h)}
 function cevreMod(b,ucus=true){cvMod=b;seciliY=null;halka.visible=b;kirli=false;if(ucus){if(b){const dar=K.aspect<1.1,h=yerel(dar?420:350,dar?650:-50),k=dar?1.27:1;git(h.clone().add(new T.Vector3(cevre.n[0],0,cevre.n[1]).multiplyScalar(-3500*k)).add(new T.Vector3(0,5200*k,0)),h,1400)}else ev(1200)}ciz()}
 function yerUc(ad){const q=Y.find(q=>q.ad===ad);seciliY=ad;if(!q)return ciz();const l=Math.hypot(q.e,q.n),ex=q.e/l,nx=q.n/l,u=Math.max(520,l*.42);git(yerel(q.e+ex*u,q.n+nx*u,u*.75+120),yerel(q.e*.8,q.n*.8,0),1400)}
 const ray=new T.Raycaster;let bas=null;
 R.domElement.addEventListener('pointerdown',e=>{uc=null;bas=bas&&e.isPrimary===false?null:[e.clientX,e.clientY,performance.now()];ciz()});
 R.domElement.addEventListener('pointerup',e=>{if(!bas||Math.hypot(e.clientX-bas[0],e.clientY-bas[1])>8||performance.now()-bas[2]>600)return;
  const r=R.domElement.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  const yt=Y.find(q=>q.ad&&q.x>-900&&Math.abs(q.x-x)<q.gw&&Math.abs(q.y-y)<18);if(yt)return yerSec(yt.ad);if(cvMod||K.position.distanceTo(O.target)>900){const p=Y[0];if(Math.abs(p.x-x)<60&&Math.abs(p.y-y)<22)yerSec(null,true);return}
  const et=etk.filter(q=>q.x>-99&&Math.hypot(q.x-x,q.y-y)<24).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];
  if(et)return et.u?sec(et.u):blokUcus(et.b);
  ray.setFromCamera(new T.Vector2(x/r.width*2-1,1-y/r.height*2),K);const h=ray.intersectObjects(hit,false)[0];if(h){const o=ray.intersectObjects([alt,kat?ust:kesit],true)[0];if(o&&o.distance<h.distance-6)return sec(null)}sec(h?h.object.name:null)});
 O.addEventListener('change',ciz);R.domElement.addEventListener('webglcontextrestored',()=>{R.shadowMap.needsUpdate=true;ciz()});
 let dur=false,sonD=0;
 function dongu(t){requestAnimationFrame(dongu);if(dur)return;
  if(uc){const k=uc.s?Math.min(1,(t-uc.t)/uc.s):1,e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;K.position.lerpVectors(uc.a,uc.b,Math.max(0,e));O.target.lerpVectors(uc.c,uc.d,Math.max(0,e));if(k>=1)uc=null;iste=true}
  O.update();{const l=Math.hypot(O.target.x,O.target.z),mx=K.position.distanceTo(O.target)>450||cvMod?3300:190;if(l>mx){const f=mx/l;O.target.x*=f;O.target.z*=f}O.target.y=T.MathUtils.clamp(O.target.y,0,40)}
  {const d=K.position.distanceTo(O.target);if(Math.abs(d-sonD)>d*.02){sonD=d;K.near=Math.max(1,d/300);K.far=d*4+12000;K.updateProjectionMatrix();S.fog.near=900+d*1.3;S.fog.far=3600+d*3.2}}
  if(iste){iste=false;R.render(S,K);etiketle()}}
 boyut();ev(0);const ro=new ResizeObserver(boyut);ro.observe(el);requestAnimationFrame(dongu);
 return{ayarla,ucus,ev,cevreMod,yerUc,yakin:f=>{const d=K.position.clone().sub(O.target);d.setLength(T.MathUtils.clamp(d.length()*f,16,10500));git(O.target.clone().add(d),O.target.clone(),300)},durdur:b=>{dur=b;ciz()},bilgi:()=>R.info.render,konum:()=>({d:K.position.distanceTo(O.target),cv:cvMod}),kamera:(p,h)=>{K.position.set(...p);O.target.set(...h);uc=null;ciz()}};
}
