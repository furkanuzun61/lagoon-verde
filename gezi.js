// Sitede yuruyerek gezinti
export default function gezi({T,M,CX,CY,px,engel,kot,dalgala}){
 const N=[['Lagün',1225,1020,1120,960],['Havuz barı',1112,905,1190,880],['Kaydırak',1075,1128,1020,1085],['Uzun havuz',1275,512,1450,405],['Bahçeler',1392,1000,1385,700],['Otopark',1800,1140,1742,900],['Spor alanı',1925,815,2010,905],['Çocuk parkı',1940,1240,2010,1262]];
 const kam=new T.PerspectiveCamera(66,1,.1,14000),tus=new Set(),P=new Map(),v=new T.Vector3,v2=new T.Vector3,az=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let x,y=0,z,yaw,pit,i=0,yol=null,kirli=true,kap,od,top=0,bt=0,d0=0,f0=0,son=0,ot=0;
 const bak=k=>{const n=N[k],[a,b]=px(n[1],n[2]),[c,d]=px(n[3],n[4]);x=a;z=b;yaw=Math.atan2(-(c-a),-(d-b));pit=-.04;i=k;kirli=true};
 const yaz=()=>od.querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
 const sec=k=>{yol=null;kap.classList.add('icgec');setTimeout(()=>{bak(k);yaz();setTimeout(()=>kap.classList.remove('icgec'),60)},az?0:230)};
 const git=(X,Z)=>{const l=Math.hypot(X-x,Z-z),n=Math.ceil(l/.15);let a=x,b=z;for(let k=1;k<=n;k++){const c=x+(X-x)*k/n,d=z+(Z-z)*k/n;if(engel(c,d))break;a=c;b=d}const m=Math.hypot(a-x,b-z);if(m<.3)return;yol={x0:x,z0:z,x1:a,z1:b,b:performance.now(),s:az?1:Math.max(500,m*240)}};
 const bas=e=>{if(e.target!==kap&&e.target.tagName!=='CANVAS')return;P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===1){top=0;bt=performance.now()}else{top=99;const[a,b]=[...P.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1]);f0=kam.fov}try{e.target.setPointerCapture(e.pointerId)}catch{}};
 const sur=e=>{const o=P.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===1){top+=Math.abs(dx)+Math.abs(dy);const k=.0042*Math.min(1.4,900/kap.clientWidth);yaw+=dx*k;pit=Math.max(-1.1,Math.min(1.1,pit+dy*k))}else{const[a,b]=[...P.values()];zum(f0*d0/Math.hypot(a[0]-b[0],a[1]-b[1]))}kirli=true};
 const zum=f=>{kam.fov=Math.min(86,Math.max(28,f));kirli=true};
 const bira=e=>{if(!P.delete(e.pointerId)||P.size||top>8||performance.now()-bt>600)return;const r=kap.getBoundingClientRect();v.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2,.5).unproject(kam).sub(kam.position).normalize();let l=v.y<-.02?kam.position.y/-v.y:24;l=Math.min(l,45);git(x+v.x*l,z+v.z*l)};
 const tb=e=>{const k=e.key.toLowerCase();if('wasd'.includes(k)||k.startsWith('arrow')){tus.add(k);e.preventDefault();yol=null}},tk=e=>tus.delete(e.key.toLowerCase()),tek=e=>{e.preventDefault();zum(kam.fov*(1+e.deltaY*.0012))};
 return{tekSahne:true,kam,ad:'Sitede gezinti',baslat(k){kap=k;od=document.createElement('div');od.className='icO';N.forEach((n,j)=>{const b=document.createElement('button');b.textContent=n[0];b.onclick=()=>sec(j);od.append(b)});k.append(od);
   k.addEventListener('pointerdown',bas);k.addEventListener('pointermove',sur);k.addEventListener('pointerup',bira);k.addEventListener('pointercancel',bira);k.addEventListener('wheel',tek,{passive:false});addEventListener('keydown',tb);addEventListener('keyup',tk);bak(0);yaz()},
  boyut(w,h){kam.aspect=w/h;kam.fov=w<h?76:60;kirli=true},
  adim(t){if(yol){const k=Math.max(0,Math.min(1,(t-yol.b)/yol.s)),e=k<.5?2*k*k:1-(2-2*k)**2/2;x=yol.x0+(yol.x1-yol.x0)*Math.max(0,e);z=yol.z0+(yol.z1-yol.z0)*Math.max(0,e);if(k>=1)yol=null;kirli=true}
   if(tus.size){const dt=Math.min(.1,(t-ot)/1000),s=(tus.has('shift')?7:3)*dt,a=(tus.has('w')||tus.has('arrowup'))-(tus.has('s')||tus.has('arrowdown')),b=tus.has('d')-tus.has('a');yaw+=(tus.has('arrowleft')-tus.has('arrowright'))*1.6*dt;const X=x+(-Math.sin(yaw)*a+Math.cos(yaw)*b)*s,Z=z+(-Math.cos(yaw)*a-Math.sin(yaw)*b)*s;if(!engel(X,z))x=X;if(!engel(x,Z))z=Z;kirli=true}ot=t;
   if(!kirli&&(az||t-son<40))return false;kirli=false;son=t;if(!az)dalgala(t*.001);y+=(kot(x,z)-y)*(az?1:.35);
   kam.position.set(x,y+1.66,z);v2.set(x-Math.sin(yaw)*Math.cos(pit),y+1.66+Math.sin(pit),z-Math.cos(yaw)*Math.cos(pit));kam.lookAt(v2);kam.updateMatrixWorld();return true},
  bitir(){removeEventListener('keydown',tb);removeEventListener('keyup',tk);for(const[a,f]of[['pointerdown',bas],['pointermove',sur],['pointerup',bira],['pointercancel',bira],['wheel',tek]])kap.removeEventListener(a,f)},
  durum:()=>({x,z,yaw,pit,i,yol:!!yol,e:engel(x,z)}),sec,koy:(a,b,c,d=0)=>{[x,z]=px(a,b);yaw=c;pit=d;yol=null;kirli=true},yer:N}}
