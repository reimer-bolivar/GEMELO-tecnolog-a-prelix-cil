import * as THREE from 'three';
export class RoomEnvironment extends THREE.Scene{constructor(){super();const l=new THREE.AmbientLight(0xffffff,1);this.add(l)}dispose(){}}
