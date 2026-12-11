import * as THREE from 'three';
export function mergeGeometries(geos,useGroups=false){
 const g0=geos[0];const attrs=Object.keys(g0.attributes);const out=new THREE.BufferGeometry();const indexed=g0.index!==null;
 let vo=0;const idx=[];const data={};for(const a of attrs)data[a]=[];let start=0;
 geos.forEach((g,i)=>{for(const a of attrs){if(!g.attributes[a])return null;data[a].push(g.attributes[a].array)}
   const n=g.attributes.position.count;if(indexed&&g.index){for(const v of g.index.array)idx.push(v+vo)}
   if(useGroups){const c=indexed&&g.index?g.index.count:n;out.addGroup(start,c,i);start+=c}vo+=n});
 for(const a of attrs){const arrs=data[a];const len=arrs.reduce((s,x)=>s+x.length,0);const C=arrs[0].constructor;const m=new C(len);let o=0;for(const x of arrs){m.set(x,o);o+=x.length}
   out.setAttribute(a,new THREE.BufferAttribute(m,g0.attributes[a].itemSize,g0.attributes[a].normalized))}
 if(indexed)out.setIndex(idx);return out}
export function mergeVertices(g){return g}
export function toCreasedNormals(g){return g}
