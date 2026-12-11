import * as THREE from 'three';
export class CSS2DObject extends THREE.Object3D{constructor(el=document.createElement('div')){super();this.isCSS2DObject=true;this.element=el;}}
export class CSS2DRenderer{constructor(){this.domElement=document.createElement('div')}setSize(){}getSize(){return {width:1,height:1}}render(){}}
