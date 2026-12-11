async (cfg)=>{const T=window.THREE||window.__CE;const S=[...window.__SCENES].find(s=>{let n=0;s.traverse(()=>n++);return n>100});
S.updateMatrixWorld(true);
const roots={};if(cfg.site){for(const i of cfg.site)roots['SITE-'+i]=[S.children[i]];cfg.tags=Object.keys(roots)}else{
S.traverse(o=>{let tag=null;
 if(cfg.src==='pbo'){const a=o.userData&&o.userData.asset;if(a&&!(o.parent&&o.parent.userData&&o.parent.userData.asset))tag=a.tag}
 else{ if(o.userData&&o.userData.tag&&!(o.parent&&o.parent.userData&&o.parent.userData.tag===o.userData.tag)&&o.name===o.userData.tag)tag=o.userData.tag}
 if(tag&&cfg.tags.includes(tag))(roots[tag]??=[]).push(o)});}
const b64=u8=>{let s='';for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s)};
const out={},stat={};const v=new T.Vector3(),n=new T.Vector3(),nm=new T.Matrix3(),im=new T.Matrix4(),wm=new T.Matrix4();
for(const tag of Object.keys(roots)){
 const chunks=new Map();let vin=0;
 const addMesh=(o,mat)=>{const g=o.geometry;const P=g.attributes.position;if(!P)return;const N=g.attributes.normal;
  const mats=Array.isArray(o.material)?o.material:[o.material];const m0=mats[0];if(!m0||m0.visible===false)return;
  if(m0.opacity!==undefined&&m0.transparent&&m0.opacity<0.15)return;
  const col=(()=>{const c=m0.color?m0.color.clone():new T.Color(0x888888);const tx=m0.map;if(tx&&tx.image){window.__TXA??={};let av=window.__TXA[tx.uuid];
    if(!av){try{const cv=document.createElement('canvas');cv.width=cv.height=16;const g2=cv.getContext('2d');g2.drawImage(tx.image,0,0,16,16);const d=g2.getImageData(0,0,16,16).data;let r=0,gg=0,b=0;for(let q=0;q<d.length;q+=4){r+=d[q];gg+=d[q+1];b+=d[q+2]}const nn=d.length/4;av=new T.Color().setRGB(r/nn/255,gg/nn/255,b/nn/255,T.SRGBColorSpace);}catch(e){av=new T.Color(1,1,1)}window.__TXA[tx.uuid]=av}c.multiply(av)}
    if(m0.vertexColors&&g.attributes.color){const C=g.attributes.color;let r=0,gg=0,b=0;const nn=Math.min(C.count,2000);for(let q=0;q<nn;q++){r+=C.getX(q);gg+=C.getY(q);b+=C.getZ(q)}c.multiply(new T.Color(r/nn,gg/nn,b/nn))}
    return c.getHexString()})();const key=col+'|'+(m0.metalness??0).toFixed(1)+'|'+(m0.roughness??.5).toFixed(1)+'|'+(m0.transparent?(m0.opacity??1).toFixed(2):'1');
  let c=chunks.get(key);if(!c){c={p:[],n:[],i:[],cap:[]};chunks.set(key,c)}
  if(!g.boundingBox)g.computeBoundingBox();const bs=g.boundingBox.getSize(new T.Vector3());const sc=new T.Vector3().setFromMatrixScale(mat);const md=Math.min(bs.x*Math.abs(sc.x)||1e9,bs.y*Math.abs(sc.y)||1e9,bs.z*Math.abs(sc.z)||1e9);const cap=Math.max(0.004,0.22*(isFinite(md)?md:1));
  nm.getNormalMatrix(mat);const base=c.p.length/3;
  for(let k=0;k<P.count;k++){v.fromBufferAttribute(P,k).applyMatrix4(mat);c.p.push(v.x,v.y,v.z);c.cap.push(cap);
   if(N){n.fromBufferAttribute(N,k).applyMatrix3(nm).normalize()}else n.set(0,1,0);c.n.push(n.x,n.y,n.z)}
  if(g.index){const I=g.index.array;for(let k=0;k<I.length;k++)c.i.push(base+I[k])}else for(let k=0;k<P.count;k++)c.i.push(base+k);
  vin+=P.count};
 for(const r of roots[tag])r.traverse(o=>{if(!o.isMesh||o.visible===false)return;if(cfg.site){let q=o;while(q){if(q.userData&&q.userData.asset)return;q=q.parent}}let vis=true,p=o;while(p){if(p.visible===false){vis=false;break}p=p.parent}if(!vis)return;
  if(o.isInstancedMesh){for(let k=0;k<Math.min(o.count,400);k++){o.getMatrixAt(k,im);wm.multiplyMatrices(o.matrixWorld,im);addMesh(o,wm)}}else addMesh(o,o.matrixWorld)});
 if(!chunks.size)continue;
 // caja y origen: centro en x/z, base en y
 let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];for(const c of chunks.values())for(let k=0;k<c.p.length;k+=3)for(let a=0;a<3;a++){mn[a]=Math.min(mn[a],c.p[k+a]);mx[a]=Math.max(mx[a],c.p[k+a])}
 const org=[(mn[0]+mx[0])/2,mn[1],(mn[2]+mx[2])/2],sz=[mx[0]-mn[0],mx[1]-mn[1],mx[2]-mn[2]];
 // simplificación por agrupamiento de vértices con clave de normal (conserva caras planas)
 const budget=(cfg.bud&&cfg.bud[tag])||cfg.budget;const diag=Math.hypot(...sz)||1;
 const cluster=(c,cell)=>{const map=new Map(),P=[],N=[],cnt=[],rem=new Int32Array(c.p.length/3);
  for(let k=0;k<c.p.length/3;k++){const x=c.p[3*k],y=c.p[3*k+1],z=c.p[3*k+2],nx=c.n[3*k],ny=c.n[3*k+1],nz=c.n[3*k+2];
   const cl=cell?Math.min(cell,c.cap[k]):0;const key=cl?cl.toFixed(4)+':'+Math.floor(x/cl)+','+Math.floor(y/cl)+','+Math.floor(z/cl)+'|'+Math.round(nx*1.2)+Math.round(ny*1.2)+Math.round(nz*1.2):k;
   let id=map.get(key);if(id===undefined){id=cnt.length;map.set(key,id);P.push(0,0,0);N.push(0,0,0);cnt.push(0)}
   P[3*id]+=x;P[3*id+1]+=y;P[3*id+2]+=z;N[3*id]+=nx;N[3*id+1]+=ny;N[3*id+2]+=nz;cnt[id]++;rem[k]=id}
  for(let id=0;id<cnt.length;id++){for(let a=0;a<3;a++)P[3*id+a]/=cnt[id];const l=Math.hypot(N[3*id],N[3*id+1],N[3*id+2])||1;for(let a=0;a<3;a++)N[3*id+a]/=l}
  const I=[];for(let k=0;k<c.i.length;k+=3){const a=rem[c.i[k]],b=rem[c.i[k+1]],d=rem[c.i[k+2]];if(a!==b&&b!==d&&a!==d)I.push(a,b,d)}
  return {P,N,I}};
 const tot=[...chunks.values()].reduce((s,c)=>s+c.p.length/3,0);
 let cell=0;if(tot>budget){let lo=diag/3000,hi=diag/8;for(let it=0;it<10;it++){const mid=Math.sqrt(lo*hi);let cntv=0;for(const c of chunks.values()){const r=cluster(c,mid);cntv+=r.P.length/3}if(cntv>budget)lo=mid;else hi=mid}cell=hi}
 const res={sz:sz.map(x=>+x.toFixed(3)),org:org.map(x=>+x.toFixed(3)),m:[]};let vout=0;
 for(const [key,c] of chunks){const r=cluster(c,cell);const nv=r.P.length/3;if(!r.I.length)continue;vout+=nv;
  const q=new Uint16Array(r.P.length),qn=new Int8Array(r.N.length);
  for(let k=0;k<nv;k++)for(let a=0;a<3;a++){q[3*k+a]=Math.round((r.P[3*k+a]-(a===1?mn[1]:mn[a]))/(sz[a]||1)*65535);qn[3*k+a]=Math.round(r.N[3*k+a]*127)}
  const idx=nv<65536?new Uint16Array(r.I):new Uint32Array(r.I);
  const [col,met,rou,op]=key.split('|');
  res.m.push({c:col,mt:+met,r:+rou,o:+op,p:b64(new Uint8Array(q.buffer)),n:b64(new Uint8Array(qn.buffer)),i:b64(new Uint8Array(idx.buffer)),w:idx.BYTES_PER_ELEMENT})}
 out[tag]=res;stat[tag]=[vin,vout]}
return {out,stat,missing:cfg.tags.filter(t=>!roots[t])}}
