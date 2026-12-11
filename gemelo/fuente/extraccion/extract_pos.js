async (cfg)=>{const T=window.THREE||window.__CE;const S=[...window.__SCENES].find(s=>{let n=0;s.traverse(()=>n++);return n>100});
S.updateMatrixWorld(true);
const roots={};
S.traverse(o=>{let tag=null;
 if(cfg.src==='pbo'){const a=o.userData&&o.userData.asset;if(a&&!(o.parent&&o.parent.userData&&o.parent.userData.asset))tag=a.tag}
 else{ if(o.userData&&o.userData.tag&&!(o.parent&&o.parent.userData&&o.parent.userData.tag===o.userData.tag)&&o.name===o.userData.tag)tag=o.userData.tag}
 if(tag&&cfg.tags.includes(tag))(roots[tag]??=[]).push(o)});
const b64=u8=>{let s='';for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s)};
const out={},stat={};const v=new T.Vector3(),n=new T.Vector3(),nm=new T.Matrix3(),im=new T.Matrix4(),wm=new T.Matrix4();
for(const tag of Object.keys(roots)){
 const chunks=new Map();let vin=0;
 const addMesh=(o,mat)=>{const g=o.geometry;const P=g.attributes.position;if(!P)return;const N=g.attributes.normal;
  const mats=Array.isArray(o.material)?o.material:[o.material];const m0=mats[0];if(!m0||m0.visible===false)return;
  if(m0.opacity!==undefined&&m0.transparent&&m0.opacity<0.15)return;
  const col=m0.color?m0.color.getHexString():'888888';const key=col+'|'+(m0.metalness??0).toFixed(1)+'|'+(m0.roughness??.5).toFixed(1)+'|'+(m0.transparent?(m0.opacity??1).toFixed(2):'1');
  let c=chunks.get(key);if(!c){c={p:[],n:[],i:[]};chunks.set(key,c)}
  nm.getNormalMatrix(mat);const base=c.p.length/3;
  for(let k=0;k<P.count;k++){v.fromBufferAttribute(P,k).applyMatrix4(mat);c.p.push(v.x,v.y,v.z);
   if(N){n.fromBufferAttribute(N,k).applyMatrix3(nm).normalize()}else n.set(0,1,0);c.n.push(n.x,n.y,n.z)}
  if(g.index){const I=g.index.array;for(let k=0;k<I.length;k++)c.i.push(base+I[k])}else for(let k=0;k<P.count;k++)c.i.push(base+k);
  vin+=P.count};
 for(const r of roots[tag])r.traverse(o=>{if(!o.isMesh||o.visible===false)return;let vis=true,p=o;while(p){if(p.visible===false){vis=false;break}p=p.parent}if(!vis)return;
  if(o.isInstancedMesh){for(let k=0;k<Math.min(o.count,400);k++){o.getMatrixAt(k,im);wm.multiplyMatrices(o.matrixWorld,im);addMesh(o,wm)}}else addMesh(o,o.matrixWorld)});
 if(!chunks.size)continue;
 let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];for(const c of chunks.values())for(let k=0;k<c.p.length;k+=3)for(let a=0;a<3;a++){mn[a]=Math.min(mn[a],c.p[k+a]);mx[a]=Math.max(mx[a],c.p[k+a])}
 out[tag]=[(mn[0]+mx[0])/2,mn[1],(mn[2]+mx[2])/2,mx[0]-mn[0],mx[1]-mn[1],mx[2]-mn[2]];stat[tag]=[vin,0]}

return {out,stat,missing:cfg.tags.filter(t=>!roots[t])}}
