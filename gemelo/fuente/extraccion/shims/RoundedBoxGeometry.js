import * as THREE from 'three';
export class RoundedBoxGeometry extends THREE.BoxGeometry{
 constructor(width=1,height=1,depth=1,segments=2,radius=0.1){const s=Math.max(1,segments*2+1);super(width,height,depth,s,s,s);
  radius=Math.min(width/2,height/2,depth/2,radius);const b=new THREE.Vector3(width/2-radius,height/2-radius,depth/2-radius);
  const p=this.attributes.position,n=this.attributes.normal,v=new THREE.Vector3(),c=new THREE.Vector3(),d=new THREE.Vector3();
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);c.set(Math.max(-b.x,Math.min(b.x,v.x)),Math.max(-b.y,Math.min(b.y,v.y)),Math.max(-b.z,Math.min(b.z,v.z)));
   d.subVectors(v,c);if(d.lengthSq()<1e-12)continue;d.normalize();p.setXYZ(i,c.x+d.x*radius,c.y+d.y*radius,c.z+d.z*radius);n.setXYZ(i,d.x,d.y,d.z)}
  this.type='RoundedBoxGeometry'}}
