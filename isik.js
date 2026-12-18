// Onceden hesaplanmis isik. Gunes yonu: 35.2K 33.9D, 21 Eylul, NOAA formulu (10:00 ve 16:30).
// lm-b: bina yuzeyleri, lm-z: zemin. Kirmizi = 10:00 gunesi, yesil = 16:30 gunesi, mavi = gok isigi (karekok kodlu).
export const GUN=[{ad:'10:00',y:[.7013,.6374,-.4016],c:[1.5,1.39,1.2]},{ad:'16:30',y:[-.1035,.4368,.9378],c:[1.56,1.3,1.02]}];
export default async function isik({T,R,M,CX,CY,mobil}){
 const yuk=(u,o={})=>new T.TextureLoader().loadAsync(u).then(t=>{t.colorSpace=o.s?T.SRGBColorSpace:T.NoColorSpace;if(o.r){t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=mobil?4:8}if(o.m===0){t.generateMipmaps=false;t.minFilter=T.LinearFilter}return t});
 const ek=mobil?'-k':'',D=(u)=>yuk('d-'+u+'.jpg',{s:1,r:1});
 const[lB,lZ,kum,asf,tas,kal,arn,cim,cit,dal,isi,gok,yap,m1,m2,su,ES,IV]=await Promise.all([yuk(`lm-b${ek}.jpg`,{m:0}),yuk(`lm-z${ek}.jpg`),D('kum'),D('asf'),D('tas'),D('kal'),D('arn'),D('cim'),D('cit'),yuk('d-dal.jpg',{r:1}),yuk('d-isi.jpg',{r:1}),yuk('gok.jpg',{s:1}),yuk('yaprak.png',{s:1}),yuk('m1.png'),yuk('m2.png'),yuk('su.jpg'),
  ...['esya.json','isik.json'].map(u=>fetch(u,{cache:'no-cache'}).then(r=>{if(!r.ok)throw r;return r.json()}))]);
 const IJ=IV.parca,IB=Uint8Array.from(atob(IV.veri),c=>c.charCodeAt(0)).buffer;
 gok.mapping=T.EquirectangularReflectionMapping;
 const kup=new T.WebGLCubeRenderTarget(mobil?256:512,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),KM=new T.Vector3((1150-CX)*M,2.2,(985-CY)*M),kk=new T.CubeCamera(.5,3000,kup);kk.position.copy(KM);
 const bosK=new T.WebGLCubeRenderTarget(1).texture;
 const U={lB:{value:lB},lZ:{value:lZ},gS:{value:new T.Vector2(1,0)},gC:{value:new T.Color()},kC:{value:new T.Color(.47,.54,.64)},gY:{value:new T.Vector3()},kb:{value:kup.texture},kM:{value:KM},zt:{value:0},kz:{value:0},tKu:{value:kum},tAs:{value:asf},tTa:{value:tas},tKa:{value:kal},tAr:{value:arn},tCi:{value:cim},tCt:{value:cit},tDa:{value:dal},tIs:{value:isi},m1:{value:m1},m2:{value:m2},rs:{value:su}};
 const bas=`
 uniform sampler2D lB,lZ,tDa;uniform vec2 gS;uniform float kz;uniform vec3 gC,kC,gY,kM;uniform samplerCube kb;varying vec3 vW,vN3;
 #ifdef T_LB
 varying vec2 vL;
 #endif
 #ifdef T_GV
 varying vec3 vG;
 #endif
 vec2 iz(vec2 p){return vec2((p.x/${M.toFixed(6)}+${CX-395}.)/1745.,1.-(p.y/${M.toFixed(6)}+${CY}.)/1400.);}
 vec3 oku(vec3 t){return t*t*vec3(1.,1.,1.5);}
 vec3 zem(vec2 p){vec2 u=iz(p);vec2 d=min(u,1.-u);float i=smoothstep(0.,.004,min(d.x,d.y));return mix(vec3(.637,.437,.95),oku(texture2D(lZ,u).rgb),i);}
 vec3 isi(vec3 k){return gC*dot(k.xy,gS)+kC*k.z;}
 vec3 yan(vec3 p,vec3 r,float l){vec3 d=p-kM;float b=dot(d,r),c=dot(d,d)-3600.;if(c<0.)d+=r*(sqrt(b*b-c)-b);else d=r;return textureLod(kb,d,l).rgb;}`;
 const ver=`
 varying vec3 vW,vN3;
 #ifdef T_LB
 attribute vec2 lu;varying vec2 vL;
 #endif
 #ifdef T_GV
 varying vec3 vG;
 #ifdef USE_INSTANCING
 attribute vec3 gv;
 #endif
 #endif`;
 // tur: LB bina, ZM zemin ustu duz parca, GV esya ve bitki. ek: govde GLSL parcasi (c: renk, L: isik)
 const mal=(o,tur,{on='',ic='',son='',tan={}}={})=>{const m=new T.MeshBasicMaterial(o);m.defines={['T_'+tur]:'',...tan};m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>'+ver).replace('#include <project_vertex>',`#include <project_vertex>
  {vec4 w=vec4(transformed,1.);vec3 n=normal;
  #ifdef USE_INSTANCING
  w=instanceMatrix*w;n=mat3(instanceMatrix)*n;
  #endif
  vW=(modelMatrix*w).xyz;vN3=mat3(modelMatrix)*n;}
  #ifdef T_LB
  vL=lu;
  #endif
  #ifdef T_GV
  #ifdef USE_INSTANCING
  vG=gv;
  #else
  vG=vec3(1.,1.,.9);
  #endif
  #endif`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>'+bas+on).replace('vec3 outgoingLight = reflectedLight.indirectDiffuse;',`vec3 c=diffuseColor.rgb;vec3 N=normalize(vN3);if(!gl_FrontFacing)N=-N;vec3 G=normalize(vW-cameraPosition);vec3 k;
  #if defined(T_LB)
  k=oku(texture2D(lB,vL).rgb);
  if(kz>.5&&N.y>.7&&vW.y>2.7&&vW.y<3.3)k=max(k,vec3(.637,.437,.95));
  #elif defined(T_ZM)
  k=zem(vW.xz);
  #else
  float nl=dot(N,gY);
  #ifdef YAPRAK
  nl=max(nl,0.)*.75+max(-nl,0.)*.4+.14;
  #else
  nl=max(nl,0.);
  #endif
  k=vec3(nl*vG.xy,vG.z*(.62+.38*N.y));
  #endif
  ${ic}
  vec3 outgoingLight=c*isi(k);
  ${son}`)};m.customProgramCacheKey=()=>tur+ic+son+on+JSON.stringify(tan);return m};
 const CAM=(f,r=.5)=>`{vec3 r=reflect(G,N);r.y=abs(r.y);float q=${f}+(1.-${f})*pow(1.-max(dot(-G,N),0.),5.);outgoingLight=mix(outgoingLight,yan(vW,r,${r.toFixed(1)}),q);diffuseColor.a=max(diffuseColor.a,q);}`;
 // dogrudan guvenli ornekleme: dal icinde turev
 const zeOn=`uniform sampler2D m1,m2,tKu,tAs,tTa,tKa,tAr,tCi;`;
 const zeIc=`{vec2 u=vec2((vW.x/${M.toFixed(6)}+${CX}.)/2576.,1.-(vW.z/${M.toFixed(6)}+${CY}.)/1449.),p=vW.xz,dx=dFdx(p),dy=dFdy(p);float g1=texture2D(tDa,p*.021).r-.5,g2=texture2D(tDa,p*.11).g-.5,o=g2*.16;
  vec3 a=smoothstep(.38,.62,texture2D(m1,u).rgb+o);vec3 b=texture2D(m2,u).rgb;vec2 e=smoothstep(.38,.62,b.rg+o*.4);
  #define KT(t,s) textureGrad(t,p*s,dx*s,dy*s).rgb
  float ust=max(a.r,max(a.g,a.b));vec3 q=vec3(0.);if(ust<.99){q=KT(tTa,.4167);if(e.x>.01)q=mix(q,KT(tKa,.4167),e.x);if(e.y>.01)q=mix(q,KT(tAr,.345),e.y);}
  if(a.r>.01)q=mix(q,KT(tCi,.5)*(1.12+g1*.9)*vec3(1.05+g2*.5,1.,.95),a.r);if(a.b>.01)q=mix(q,mix(vec3(.60,.47,.33),KT(tKu,.23),.62)*(1.1+g2*.2),a.b);if(a.g>.01)q=mix(q,KT(tAs,.4)*(1.+g1*.5),a.g);
  c=q*(1.+g1*.22);diffuseColor.a*=b.b;}`;
 const suOn=`uniform float zt;uniform sampler2D rs,tIs;vec3 dn(vec2 p,float s){vec3 a=texture2D(tDa,p*.19+vec2(zt*.012,zt*.017)).xyz+texture2D(tDa,p.yx*.071-vec2(zt*.009,-zt*.006)).xyz*1.2+texture2D(tDa,p*.63+vec2(-zt*.03,zt*.022)).xyz*.5-vec3(1.35);return normalize(vec3(a.x*s,1.,a.y*s));}`;
 const suSon=`{float uz=length(vW-cameraPosition);vec3 n=dn(vW.xz,.13/(1.+uz*.035));vec3 r=reflect(G,n);r.y=abs(r.y)+.004;float q=.02+.98*pow(1.-max(dot(-G,n),0.),5.);float go=dot(k.xy,gS)/max(gY.y,.1);outgoingLight=mix(outgoingLight,yan(vW,r,1.6),min(q,.82))+gC*go*pow(max(dot(normalize(r),gY),0.),700.)*3.;diffuseColor.a=max(diffuseColor.a,min(1.,q+.3));}`;
 const suIc=`{vec2 u=vec2((vW.x/${M.toFixed(6)}+${CX}.)/2576.,1.-(vW.z/${M.toFixed(6)}+${CY}.)/1449.);float d=texture2D(rs,u).r;vec2 p=vW.xz;d+=(texture2D(tDa,p*.05).r-.5)*.3*d;
  vec3 s=mix(vec3(.60,.47,.32),vec3(.50,.55,.38),smoothstep(0.,.03,d));s=mix(s,vec3(.25,.62,.52),smoothstep(.02,.1,d));s=mix(s,vec3(.045,.41,.39),smoothstep(.08,.26,d));s=mix(s,vec3(.006,.205,.26),smoothstep(.22,.55,d));s=mix(s,vec3(.004,.10,.16),smoothstep(.5,.95,d));
  vec2 w=(texture2D(tDa,p*.13+zt*.01).xy-.5)*.5;float i=min(texture2D(tIs,p*.16+w+zt*.008).r,texture2D(tIs,p*.21-w.yx-zt*.011+.37).r);c=s*(1.+i*5.*(1.-smoothstep(.15,.9,d)));}`;
 const api={U,gok,yap,ES,kup,mal,CAM,
  zemin:()=>mal({transparent:true,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1},'ZM',{on:zeOn,ic:zeIc}),
  lagun:()=>mal({},'ZM',{on:suOn,ic:suIc,son:suSon}),
  havuz:()=>mal({color:'#7fd3e2',transparent:true,opacity:.22,depthWrite:false},'ZM',{on:suOn,son:suSon}),
  cit:tur=>mal({},tur,{on:'uniform sampler2D tCt;',ic:`{vec3 b=abs(N);vec2 p=b.y>.6?vW.xz:(b.x>b.z?vW.zy:vW.xy);c=texture2D(tCt,p*.95).rgb*1.15;}`}),
  govde:()=>mal({},'GV',{ic:`{float y=vW.y*7.5,f=fract(y+(texture2D(tDa,vW.xz*.7+vW.y*.2).r-.5)*.6);c=mix(vec3(.33,.265,.195),vec3(.115,.085,.06),smoothstep(.72,1.,f))*(.8+.8*texture2D(tDa,vec2(atan(N.x,N.z)*.5,vW.y*.6)).g);}`}),
  yaprak:()=>{const m=mal({map:yap,alphaTest:.34,side:T.DoubleSide},'GV',{tan:{YAPRAK:''},ic:`c*=mix(vec3(.42,.5,.4),vec3(.86,.92,.8),smoothstep(.0,.55,vMapUv.x))*vec3(.68,.76,.62)*(1.-.38*smoothstep(.12,.45,abs(vMapUv.y-.5)));`});m.alphaToCoverage=true;return m},
  rattan:()=>mal({vertexColors:true},'GV',{ic:`if(vColor.r<.6&&vColor.b<.2){float s=abs(fract((vColor.r>0.?1.:0.)*dot(vW.xz,normalize(vec2(N.z,-N.x)+1e-4))*24.)-.5)*2.;c*=1.5*mix(.42,1.12,smoothstep(.08,.5,mix(s,.55,smoothstep(9.,26.,length(vW-cameraPosition)))));}`}),
  // bina gruplarina isik koordinati ve gorunen ucgenler
  bagla(g,sabit){const n=IJ.reduce((a,b)=>a+b[1],0),uv=new Uint16Array(IB,0,n*2),fl=new Uint8Array(IB,n*4,n/3);let b=0;for(const[ad,s]of IJ){const[k,mt]=ad.split(':'),q=ad==='sabit'?sabit:g[k].children.find(o=>o.isMesh&&o.material.name===mt);if(!q||q.geometry.attributes.position.count!==s)throw new Error('isik '+ad);
    q.geometry.setAttribute('lu',new T.BufferAttribute(uv.subarray(b*2,(b+s)*2),2,true));const ix=[];for(let i=0;i<s/3;i++)if(fl[b/3+i])ix.push(i*3,i*3+1,i*3+2);q.geometry.setIndex(ix);b+=s}},
  gun(i){const a=GUN[i];U.gS.value.set(i?0:1,i?1:0);U.gC.value.setRGB(...a.c);U.gY.value.set(...a.y).normalize();api.i=i},
  yansima(S,gizle=[]){U.kb.value=bosK;const g=gizle.map(o=>o.visible);gizle.forEach(o=>o.visible=false);const t=R.toneMapping;R.toneMapping=T.NoToneMapping;kk.update(R,S);R.toneMapping=t;U.kb.value=kup.texture;gizle.forEach((o,i)=>o.visible=g[i])}};
 api.gun(1);return api}
