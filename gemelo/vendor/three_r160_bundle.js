/* three.js r160 (MIT License, © 2010-2023 three.js authors) + OrbitControls, extraído del bundle de GEMELO_DIGITAL_3D_PBO500_R05 */
(()=>{var g3=Object.defineProperty;var A3=(a,e)=>{for(var t in e)g3(a,t,{get:e[t],enumerable:!0})};var Ce={};A3(Ce,{ACESFilmicToneMapping:()=>x1,AddEquation:()=>Yn,AddOperation:()=>t5,AdditiveAnimationBlendMode:()=>E2,AdditiveBlending:()=>Em,AgXToneMapping:()=>r5,AlphaFormat:()=>d5,AlwaysCompare:()=>R5,AlwaysDepth:()=>Yh,AlwaysStencilFunc:()=>Km,AmbientLight:()=>g1,AnimationAction:()=>P1,AnimationClip:()=>qi,AnimationLoader:()=>Pp,AnimationMixer:()=>Up,AnimationObjectGroup:()=>Gp,AnimationUtils:()=>Fy,ArcCurve:()=>Xd,ArrayCamera:()=>Hd,ArrowHelper:()=>s2,AttachedBindMode:()=>vm,Audio:()=>v1,AudioAnalyser:()=>zp,AudioContext:()=>el,AudioListener:()=>Hp,AudioLoader:()=>Bp,AxesHelper:()=>c2,BackSide:()=>Po,BasicDepthPacking:()=>y5,BasicShadowMap:()=>T3,BatchedMesh:()=>Wd,Bone:()=>Hc,BooleanKeyframeTrack:()=>Dn,Box2:()=>Kp,Box3:()=>Ia,Box3Helper:()=>tl,BoxGeometry:()=>Ua,BoxHelper:()=>i2,BufferAttribute:()=>ha,BufferGeometry:()=>ra,BufferGeometryLoader:()=>_1,ByteType:()=>c5,Cache:()=>_n,Camera:()=>bs,CameraHelper:()=>n2,CanvasTexture:()=>ja,CapsuleGeometry:()=>Kd,CatmullRomCurve3:()=>$d,CineonToneMapping:()=>n5,CircleGeometry:()=>Jd,ClampToEdgeWrapping:()=>Fo,Clock:()=>Is,Color:()=>Bt,ColorKeyframeTrack:()=>Kc,ColorManagement:()=>Pa,CompressedArrayTexture:()=>Tp,CompressedCubeTexture:()=>Cp,CompressedTexture:()=>ys,CompressedTextureLoader:()=>Lp,ConeGeometry:()=>no,ConstantAlphaFactor:()=>jh,ConstantColorFactor:()=>Uh,CubeCamera:()=>Bd,CubeReflectionMapping:()=>xn,CubeRefractionMapping:()=>qn,CubeTexture:()=>Ui,CubeTextureLoader:()=>Mp,CubeUVReflectionMapping:()=>ws,CubicBezierCurve:()=>Nc,CubicBezierCurve3:()=>Yd,CubicInterpolant:()=>m1,CullFaceBack:()=>Am,CullFaceFront:()=>Ih,CullFaceFrontBack:()=>E3,CullFaceNone:()=>xh,Curve:()=>p0,CurvePath:()=>q0,CustomBlending:()=>Rh,CustomToneMapping:()=>i5,CylinderGeometry:()=>ba,Cylindrical:()=>Zp,Data3DTexture:()=>Rc,DataArrayTexture:()=>ps,DataTexture:()=>Ln,DataTextureLoader:()=>xp,DataUtils:()=>_4,DecrementStencilOp:()=>x3,DecrementWrapStencilOp:()=>R3,DefaultLoadingManager:()=>K5,DepthFormat:()=>Kn,DepthStencilFormat:()=>Gi,DepthTexture:()=>Oc,DetachedBindMode:()=>s5,DirectionalLight:()=>xs,DirectionalLightHelper:()=>o2,DiscreteInterpolant:()=>p1,DisplayP3ColorSpace:()=>w1,DodecahedronGeometry:()=>vs,DoubleSide:()=>Eo,DstAlphaFactor:()=>Hh,DstColorFactor:()=>zh,DynamicCopyUsage:()=>X3,DynamicDrawUsage:()=>z3,DynamicReadUsage:()=>U3,EdgesGeometry:()=>Ss,EllipseCurve:()=>_s,EqualCompare:()=>L5,EqualDepth:()=>Kh,EqualStencilFunc:()=>O3,EquirectangularReflectionMapping:()=>Ec,EquirectangularRefractionMapping:()=>Tc,Euler:()=>uo,EventDispatcher:()=>u0,ExtrudeGeometry:()=>Ps,FileLoader:()=>F0,Float16BufferAttribute:()=>sp,Float32BufferAttribute:()=>Ut,Float64BufferAttribute:()=>cp,FloatType:()=>V0,Fog:()=>Es,FogExp2:()=>zd,FramebufferTexture:()=>Ep,FrontSide:()=>Mn,Frustum:()=>Wi,GLBufferAttribute:()=>$p,GLSL1:()=>Y3,GLSL3:()=>Jm,GreaterCompare:()=>M5,GreaterDepth:()=>qh,GreaterEqualCompare:()=>I5,GreaterEqualDepth:()=>Jh,GreaterEqualStencilFunc:()=>N3,GreaterStencilFunc:()=>F3,GridHelper:()=>t2,Group:()=>Ct,HalfFloatType:()=>ds,HemisphereLight:()=>Ms,HemisphereLightHelper:()=>e2,IcosahedronGeometry:()=>Ls,ImageBitmapLoader:()=>Op,ImageLoader:()=>Qi,ImageUtils:()=>Ic,IncrementStencilOp:()=>M3,IncrementWrapStencilOp:()=>I3,InstancedBufferAttribute:()=>In,InstancedBufferGeometry:()=>y1,InstancedInterleavedBuffer:()=>Xp,InstancedMesh:()=>oo,Int16BufferAttribute:()=>ip,Int32BufferAttribute:()=>rp,Int8BufferAttribute:()=>ap,IntType:()=>m2,InterleavedBuffer:()=>ji,InterleavedBufferAttribute:()=>ei,Interpolant:()=>Zi,InterpolateDiscrete:()=>yc,InterpolateLinear:()=>_c,InterpolateSmooth:()=>xd,InvertStencilOp:()=>D3,KeepStencilOp:()=>Vi,KeyframeTrack:()=>f0,LOD:()=>kd,LatheGeometry:()=>Wc,Layers:()=>fs,LessCompare:()=>P5,LessDepth:()=>Zh,LessEqualCompare:()=>C2,LessEqualDepth:()=>Ac,LessEqualStencilFunc:()=>B3,LessStencilFunc:()=>V3,Light:()=>en,LightProbe:()=>T1,Line:()=>y0,Line3:()=>er,LineBasicMaterial:()=>Wa,LineCurve:()=>zc,LineCurve3:()=>J0,LineDashedMaterial:()=>u1,LineLoop:()=>jd,LineSegments:()=>Qo,LinearDisplayP3ColorSpace:()=>ol,LinearEncoding:()=>T2,LinearFilter:()=>to,LinearInterpolant:()=>Zc,LinearMipMapLinearFilter:()=>S3,LinearMipMapNearestFilter:()=>v3,LinearMipmapLinearFilter:()=>Qn,LinearMipmapNearestFilter:()=>u2,LinearSRGBColorSpace:()=>Z0,LinearToneMapping:()=>a5,LinearTransfer:()=>Sc,Loader:()=>No,LoaderUtils:()=>Qc,LoadingManager:()=>Jc,LoopOnce:()=>b5,LoopPingPong:()=>A5,LoopRepeat:()=>g5,LuminanceAlphaFormat:()=>m5,LuminanceFormat:()=>u5,MOUSE:()=>ni,Material:()=>Co,MaterialLoader:()=>C1,MathUtils:()=>_2,Matrix3:()=>ma,Matrix4:()=>Gt,MaxEquation:()=>_m,Mesh:()=>Jt,MeshBasicMaterial:()=>Za,MeshDepthMaterial:()=>Bc,MeshDistanceMaterial:()=>Fc,MeshLambertMaterial:()=>l1,MeshMatcapMaterial:()=>d1,MeshNormalMaterial:()=>c1,MeshPhongMaterial:()=>r1,MeshPhysicalMaterial:()=>i1,MeshStandardMaterial:()=>ia,MeshToonMaterial:()=>s1,MinEquation:()=>ym,MirroredRepeatWrapping:()=>Cc,MixOperation:()=>e5,MultiplyBlending:()=>Cm,MultiplyOperation:()=>al,NearestFilter:()=>eo,NearestMipMapLinearFilter:()=>_3,NearestMipMapNearestFilter:()=>y3,NearestMipmapLinearFilter:()=>mc,NearestMipmapNearestFilter:()=>Dd,NeverCompare:()=>S5,NeverDepth:()=>$h,NeverStencilFunc:()=>w3,NoBlending:()=>vn,NoColorSpace:()=>c0,NoToneMapping:()=>Sn,NormalAnimationBlendMode:()=>D1,NormalBlending:()=>zi,NotEqualCompare:()=>x5,NotEqualDepth:()=>Qh,NotEqualStencilFunc:()=>H3,NumberKeyframeTrack:()=>Ki,Object3D:()=>ya,ObjectLoader:()=>Vp,ObjectSpaceNormalMap:()=>v5,OctahedronGeometry:()=>Yc,OneFactor:()=>Oh,OneMinusConstantAlphaFactor:()=>Xh,OneMinusConstantColorFactor:()=>Wh,OneMinusDstAlphaFactor:()=>Nh,OneMinusDstColorFactor:()=>kh,OneMinusSrcAlphaFactor:()=>Rd,OneMinusSrcColorFactor:()=>Fh,OrthographicCamera:()=>gs,P3Primaries:()=>Lc,PCFShadowMap:()=>d2,PCFSoftShadowMap:()=>M1,PMREMGenerator:()=>Vc,Path:()=>$i,PerspectiveCamera:()=>ao,Plane:()=>C0,PlaneGeometry:()=>Ho,PlaneHelper:()=>r2,PointLight:()=>b1,PointLightHelper:()=>Qp,Points:()=>Cs,PointsMaterial:()=>Xi,PolarGridHelper:()=>a2,PolyhedronGeometry:()=>ti,PositionalAudio:()=>Np,PropertyBinding:()=>Sa,PropertyMixer:()=>S1,QuadraticBezierCurve:()=>kc,QuadraticBezierCurve3:()=>Gc,Quaternion:()=>qt,QuaternionKeyframeTrack:()=>oi,QuaternionLinearInterpolant:()=>f1,RED_GREEN_RGTC2_Format:()=>Ym,RED_RGTC1_Format:()=>h5,REVISION:()=>L1,RGBADepthPacking:()=>_5,RGBAFormat:()=>Ko,RGBAIntegerFormat:()=>g2,RGBA_ASTC_10x10_Format:()=>Gm,RGBA_ASTC_10x5_Format:()=>Nm,RGBA_ASTC_10x6_Format:()=>zm,RGBA_ASTC_10x8_Format:()=>km,RGBA_ASTC_12x10_Format:()=>Um,RGBA_ASTC_12x12_Format:()=>Wm,RGBA_ASTC_4x4_Format:()=>Rm,RGBA_ASTC_5x4_Format:()=>Dm,RGBA_ASTC_5x5_Format:()=>wm,RGBA_ASTC_6x5_Format:()=>Vm,RGBA_ASTC_6x6_Format:()=>Om,RGBA_ASTC_8x5_Format:()=>Bm,RGBA_ASTC_8x6_Format:()=>Fm,RGBA_ASTC_8x8_Format:()=>Hm,RGBA_BPTC_Format:()=>Md,RGBA_ETC2_EAC_Format:()=>Im,RGBA_PVRTC_2BPPV1_Format:()=>Mm,RGBA_PVRTC_4BPPV1_Format:()=>Lm,RGBA_S3TC_DXT1_Format:()=>Sd,RGBA_S3TC_DXT3_Format:()=>Pd,RGBA_S3TC_DXT5_Format:()=>Ld,RGB_BPTC_SIGNED_Format:()=>jm,RGB_BPTC_UNSIGNED_Format:()=>Xm,RGB_ETC1_Format:()=>A2,RGB_ETC2_Format:()=>xm,RGB_PVRTC_2BPPV1_Format:()=>Pm,RGB_PVRTC_4BPPV1_Format:()=>Sm,RGB_S3TC_DXT1_Format:()=>vd,RGFormat:()=>f5,RGIntegerFormat:()=>b2,RawShaderMaterial:()=>n1,Ray:()=>K0,Raycaster:()=>Rs,Rec709Primaries:()=>Pc,RectAreaLight:()=>A1,RedFormat:()=>p5,RedIntegerFormat:()=>h2,ReinhardToneMapping:()=>o5,RenderTarget:()=>Od,RepeatWrapping:()=>d0,ReplaceStencilOp:()=>L3,ReverseSubtractEquation:()=>wh,RingGeometry:()=>qd,SIGNED_RED_GREEN_RGTC2_Format:()=>Zm,SIGNED_RED_RGTC1_Format:()=>$m,SRGBColorSpace:()=>fa,SRGBTransfer:()=>Ba,Scene:()=>Ts,ShaderChunk:()=>la,ShaderLib:()=>w0,ShaderMaterial:()=>qo,ShadowMaterial:()=>o1,Shape:()=>B0,ShapeGeometry:()=>Qd,ShapePath:()=>l2,ShapeUtils:()=>Y0,ShortType:()=>l5,Skeleton:()=>Ud,SkeletonHelper:()=>qp,SkinnedMesh:()=>Gd,Source:()=>Cn,Sphere:()=>To,SphereGeometry:()=>Rn,Spherical:()=>Ds,SphericalHarmonics3:()=>E1,SplineCurve:()=>Uc,SpotLight:()=>h1,SpotLightHelper:()=>Jp,Sprite:()=>yo,SpriteMaterial:()=>fo,SrcAlphaFactor:()=>Id,SrcAlphaSaturateFactor:()=>Gh,SrcColorFactor:()=>Bh,StaticCopyUsage:()=>j3,StaticDrawUsage:()=>Mc,StaticReadUsage:()=>G3,StereoCamera:()=>Fp,StreamCopyUsage:()=>$3,StreamDrawUsage:()=>k3,StreamReadUsage:()=>W3,StringKeyframeTrack:()=>wn,SubtractEquation:()=>Dh,SubtractiveBlending:()=>Tm,TOUCH:()=>ii,TangentSpaceNormalMap:()=>ri,TetrahedronGeometry:()=>e1,Texture:()=>lo,TextureLoader:()=>Ip,TorusGeometry:()=>ai,TorusKnotGeometry:()=>t1,Triangle:()=>yn,TriangleFanDrawMode:()=>C5,TriangleStripDrawMode:()=>T5,TrianglesDrawMode:()=>E5,TubeGeometry:()=>Q0,TwoPassDoubleSide:()=>C3,UVMapping:()=>I1,Uint16BufferAttribute:()=>Dc,Uint32BufferAttribute:()=>wc,Uint8BufferAttribute:()=>op,Uint8ClampedBufferAttribute:()=>np,Uniform:()=>Wp,UniformsGroup:()=>jp,UniformsLib:()=>Ot,UniformsUtils:()=>B5,UnsignedByteType:()=>Pn,UnsignedInt248Type:()=>Zn,UnsignedIntType:()=>Tn,UnsignedShort4444Type:()=>p2,UnsignedShort5551Type:()=>f2,UnsignedShortType:()=>R1,VSMShadowMap:()=>$0,Vector2:()=>ht,Vector3:()=>k,Vector4:()=>La,VectorKeyframeTrack:()=>Ji,VideoTexture:()=>Ap,WebGL1Renderer:()=>Nd,WebGL3DRenderTarget:()=>ep,WebGLArrayRenderTarget:()=>Qm,WebGLCoordinateSystem:()=>O0,WebGLCubeRenderTarget:()=>Fd,WebGLMultipleRenderTargets:()=>tp,WebGLRenderTarget:()=>m0,WebGLRenderer:()=>As,WebGLUtils:()=>U5,WebGPUCoordinateSystem:()=>us,WireframeGeometry:()=>a1,WrapAroundEnding:()=>vc,ZeroCurvatureEnding:()=>Fi,ZeroFactor:()=>Vh,ZeroSlopeEnding:()=>Hi,ZeroStencilOp:()=>P3,_SRGBAFormat:()=>wd,createCanvasElement:()=>w5,sRGBEncoding:()=>Jn});var L1="160",ni={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ii={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xh=0,Am=1,Ih=2,E3=3,T3=0,d2=1,M1=2,$0=3,Mn=0,Po=1,Eo=2,C3=2,vn=0,zi=1,Em=2,Tm=3,Cm=4,Rh=5,Yn=100,Dh=101,wh=102,ym=103,_m=104,Vh=200,Oh=201,Bh=202,Fh=203,Id=204,Rd=205,Hh=206,Nh=207,zh=208,kh=209,Gh=210,Uh=211,Wh=212,jh=213,Xh=214,$h=0,Yh=1,Zh=2,Ac=3,Kh=4,Jh=5,qh=6,Qh=7,al=0,e5=1,t5=2,Sn=0,a5=1,o5=2,n5=3,x1=4,i5=5,r5=6,vm="attached",s5="detached",I1=300,xn=301,qn=302,Ec=303,Tc=304,ws=306,d0=1e3,Fo=1001,Cc=1002,eo=1003,Dd=1004,y3=1004,mc=1005,_3=1005,to=1006,u2=1007,v3=1007,Qn=1008,S3=1008,Pn=1009,c5=1010,l5=1011,R1=1012,m2=1013,Tn=1014,V0=1015,ds=1016,p2=1017,f2=1018,Zn=1020,d5=1021,Ko=1023,u5=1024,m5=1025,Kn=1026,Gi=1027,p5=1028,h2=1029,f5=1030,b2=1031,g2=1033,vd=33776,Sd=33777,Pd=33778,Ld=33779,Sm=35840,Pm=35841,Lm=35842,Mm=35843,A2=36196,xm=37492,Im=37496,Rm=37808,Dm=37809,wm=37810,Vm=37811,Om=37812,Bm=37813,Fm=37814,Hm=37815,Nm=37816,zm=37817,km=37818,Gm=37819,Um=37820,Wm=37821,Md=36492,jm=36494,Xm=36495,h5=36283,$m=36284,Ym=36285,Zm=36286,b5=2200,g5=2201,A5=2202,yc=2300,_c=2301,xd=2302,Fi=2400,Hi=2401,vc=2402,D1=2500,E2=2501,E5=0,T5=1,C5=2,T2=3e3,Jn=3001,y5=3200,_5=3201,ri=0,v5=1,c0="",fa="srgb",Z0="srgb-linear",w1="display-p3",ol="display-p3-linear",Sc="linear",Ba="srgb",Pc="rec709",Lc="p3",P3=0,Vi=7680,L3=7681,M3=7682,x3=7683,I3=34055,R3=34056,D3=5386,w3=512,V3=513,O3=514,B3=515,F3=516,H3=517,N3=518,Km=519,S5=512,P5=513,L5=514,C2=515,M5=516,x5=517,I5=518,R5=519,Mc=35044,z3=35048,k3=35040,G3=35045,U3=35049,W3=35041,j3=35046,X3=35050,$3=35042,Y3="100",Jm="300 es",wd=1035,O0=2e3,us=2001,u0=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let o=this._listeners;o[e]===void 0&&(o[e]=[]),o[e].indexOf(t)===-1&&o[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let o=this._listeners;return o[e]!==void 0&&o[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let o=this._listeners[e.type];if(o!==void 0){e.target=this;let n=o.slice(0);for(let i=0,r=n.length;i<r;i++)n[i].call(this,e);e.target=null}}},Vo=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Q2=1234567,ki=Math.PI/180,ms=180/Math.PI;function l0(){let a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,o=Math.random()*4294967295|0;return(Vo[a&255]+Vo[a>>8&255]+Vo[a>>16&255]+Vo[a>>24&255]+"-"+Vo[e&255]+Vo[e>>8&255]+"-"+Vo[e>>16&15|64]+Vo[e>>24&255]+"-"+Vo[t&63|128]+Vo[t>>8&255]+"-"+Vo[t>>16&255]+Vo[t>>24&255]+Vo[o&255]+Vo[o>>8&255]+Vo[o>>16&255]+Vo[o>>24&255]).toLowerCase()}function Ya(a,e,t){return Math.max(e,Math.min(t,a))}function y2(a,e){return(a%e+e)%e}function Z3(a,e,t,o,n){return o+(a-e)*(n-o)/(t-e)}function K3(a,e,t){return a!==e?(t-a)/(e-a):0}function pc(a,e,t){return(1-t)*a+t*e}function J3(a,e,t,o){return pc(a,e,1-Math.exp(-t*o))}function q3(a,e=1){return e-Math.abs(y2(a,e*2)-e)}function Q3(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*(3-2*a))}function e4(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*a*(a*(a*6-15)+10))}function t4(a,e){return a+Math.floor(Math.random()*(e-a+1))}function a4(a,e){return a+Math.random()*(e-a)}function o4(a){return a*(.5-Math.random())}function n4(a){a!==void 0&&(Q2=a);let e=Q2+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function i4(a){return a*ki}function r4(a){return a*ms}function qm(a){return(a&a-1)===0&&a!==0}function s4(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function Vd(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function c4(a,e,t,o,n){let i=Math.cos,r=Math.sin,s=i(t/2),c=r(t/2),u=i((e+o)/2),l=r((e+o)/2),T=i((e-o)/2),h=r((e-o)/2),C=i((o-e)/2),b=r((o-e)/2);switch(n){case"XYX":a.set(s*l,c*T,c*h,s*u);break;case"YZY":a.set(c*h,s*l,c*T,s*u);break;case"ZXZ":a.set(c*T,c*h,s*l,s*u);break;case"XZX":a.set(s*l,c*b,c*C,s*u);break;case"YXY":a.set(c*C,s*l,c*b,s*u);break;case"ZYZ":a.set(c*b,c*C,s*l,s*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Jo(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function da(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}var _2={DEG2RAD:ki,RAD2DEG:ms,generateUUID:l0,clamp:Ya,euclideanModulo:y2,mapLinear:Z3,inverseLerp:K3,lerp:pc,damp:J3,pingpong:q3,smoothstep:Q3,smootherstep:e4,randInt:t4,randFloat:a4,randFloatSpread:o4,seededRandom:n4,degToRad:i4,radToDeg:r4,isPowerOfTwo:qm,ceilPowerOfTwo:s4,floorPowerOfTwo:Vd,setQuaternionFromProperEuler:c4,normalize:da,denormalize:Jo},ht=class a{constructor(e=0,t=0){a.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,o=this.y,n=e.elements;return this.x=n[0]*t+n[3]*o+n[6],this.y=n[1]*t+n[4]*o+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let o=this.length();return this.divideScalar(o||1).multiplyScalar(Math.max(e,Math.min(t,o)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let o=this.dot(e)/t;return Math.acos(Ya(o,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,o=this.y-e.y;return t*t+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,o){return this.x=e.x+(t.x-e.x)*o,this.y=e.y+(t.y-e.y)*o,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let o=Math.cos(t),n=Math.sin(t),i=this.x-e.x,r=this.y-e.y;return this.x=i*o-r*n+e.x,this.y=i*n+r*o+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ma=class a{constructor(e,t,o,n,i,r,s,c,u){a.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,o,n,i,r,s,c,u)}set(e,t,o,n,i,r,s,c,u){let l=this.elements;return l[0]=e,l[1]=n,l[2]=s,l[3]=t,l[4]=i,l[5]=c,l[6]=o,l[7]=r,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,o=e.elements;return t[0]=o[0],t[1]=o[1],t[2]=o[2],t[3]=o[3],t[4]=o[4],t[5]=o[5],t[6]=o[6],t[7]=o[7],t[8]=o[8],this}extractBasis(e,t,o){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),o.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let o=e.elements,n=t.elements,i=this.elements,r=o[0],s=o[3],c=o[6],u=o[1],l=o[4],T=o[7],h=o[2],C=o[5],b=o[8],E=n[0],g=n[3],p=n[6],A=n[1],m=n[4],f=n[7],_=n[2],v=n[5],y=n[8];return i[0]=r*E+s*A+c*_,i[3]=r*g+s*m+c*v,i[6]=r*p+s*f+c*y,i[1]=u*E+l*A+T*_,i[4]=u*g+l*m+T*v,i[7]=u*p+l*f+T*y,i[2]=h*E+C*A+b*_,i[5]=h*g+C*m+b*v,i[8]=h*p+C*f+b*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],o=e[1],n=e[2],i=e[3],r=e[4],s=e[5],c=e[6],u=e[7],l=e[8];return t*r*l-t*s*u-o*i*l+o*s*c+n*i*u-n*r*c}invert(){let e=this.elements,t=e[0],o=e[1],n=e[2],i=e[3],r=e[4],s=e[5],c=e[6],u=e[7],l=e[8],T=l*r-s*u,h=s*c-l*i,C=u*i-r*c,b=t*T+o*h+n*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/b;return e[0]=T*E,e[1]=(n*u-l*o)*E,e[2]=(s*o-n*r)*E,e[3]=h*E,e[4]=(l*t-n*c)*E,e[5]=(n*i-s*t)*E,e[6]=C*E,e[7]=(o*c-u*t)*E,e[8]=(r*t-o*i)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,o,n,i,r,s){let c=Math.cos(i),u=Math.sin(i);return this.set(o*c,o*u,-o*(c*r+u*s)+r+e,-n*u,n*c,-n*(-u*r+c*s)+s+t,0,0,1),this}scale(e,t){return this.premultiply(Bu.makeScale(e,t)),this}rotate(e){return this.premultiply(Bu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),o=Math.sin(e);return this.set(t,-o,0,o,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,o=e.elements;for(let n=0;n<9;n++)if(t[n]!==o[n])return!1;return!0}fromArray(e,t=0){for(let o=0;o<9;o++)this.elements[o]=e[o+t];return this}toArray(e=[],t=0){let o=this.elements;return e[t]=o[0],e[t+1]=o[1],e[t+2]=o[2],e[t+3]=o[3],e[t+4]=o[4],e[t+5]=o[5],e[t+6]=o[6],e[t+7]=o[7],e[t+8]=o[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bu=new ma;function D5(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}var l4={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function ns(a,e){return new l4[a](e)}function xc(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function w5(){let a=xc("canvas");return a.style.display="block",a}var ef={};function fc(a){a in ef||(ef[a]=!0,console.warn(a))}var tf=new ma().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),af=new ma().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Dl={[Z0]:{transfer:Sc,primaries:Pc,toReference:a=>a,fromReference:a=>a},[fa]:{transfer:Ba,primaries:Pc,toReference:a=>a.convertSRGBToLinear(),fromReference:a=>a.convertLinearToSRGB()},[ol]:{transfer:Sc,primaries:Lc,toReference:a=>a.applyMatrix3(af),fromReference:a=>a.applyMatrix3(tf)},[w1]:{transfer:Ba,primaries:Lc,toReference:a=>a.convertSRGBToLinear().applyMatrix3(af),fromReference:a=>a.applyMatrix3(tf).convertLinearToSRGB()}},d4=new Set([Z0,ol]),Pa={enabled:!0,_workingColorSpace:Z0,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(a){if(!d4.has(a))throw new Error(`Unsupported working color space, "${a}".`);this._workingColorSpace=a},convert:function(a,e,t){if(this.enabled===!1||e===t||!e||!t)return a;let o=Dl[e].toReference,n=Dl[t].fromReference;return n(o(a))},fromWorkingColorSpace:function(a,e){return this.convert(a,this._workingColorSpace,e)},toWorkingColorSpace:function(a,e){return this.convert(a,e,this._workingColorSpace)},getPrimaries:function(a){return Dl[a].primaries},getTransfer:function(a){return a===c0?Sc:Dl[a].transfer}};function cs(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Fu(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var Fr,Ic=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fr===void 0&&(Fr=xc("canvas")),Fr.width=e.width,Fr.height=e.height;let o=Fr.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),t=Fr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xc("canvas");t.width=e.width,t.height=e.height;let o=t.getContext("2d");o.drawImage(e,0,0,e.width,e.height);let n=o.getImageData(0,0,e.width,e.height),i=n.data;for(let r=0;r<i.length;r++)i[r]=cs(i[r]/255)*255;return o.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let o=0;o<t.length;o++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[o]=Math.floor(cs(t[o]/255)*255):t[o]=cs(t[o]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},u4=0,Cn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:u4++}),this.uuid=l0(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let o={uuid:this.uuid,url:""},n=this.data;if(n!==null){let i;if(Array.isArray(n)){i=[];for(let r=0,s=n.length;r<s;r++)n[r].isDataTexture?i.push(Hu(n[r].image)):i.push(Hu(n[r]))}else i=Hu(n);o.url=i}return t||(e.images[this.uuid]=o),o}};function Hu(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Ic.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var m4=0,lo=class a extends u0{constructor(e=a.DEFAULT_IMAGE,t=a.DEFAULT_MAPPING,o=Fo,n=Fo,i=to,r=Qn,s=Ko,c=Pn,u=a.DEFAULT_ANISOTROPY,l=c0){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m4++}),this.uuid=l0(),this.name="",this.source=new Cn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=o,this.wrapT=n,this.magFilter=i,this.minFilter=r,this.anisotropy=u,this.format=s,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ma,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof l=="string"?this.colorSpace=l:(fc("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=l===Jn?fa:c0),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let o={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(o.userData=this.userData),t||(e.textures[this.uuid]=o),o}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==I1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case d0:e.x=e.x-Math.floor(e.x);break;case Fo:e.x=e.x<0?0:1;break;case Cc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case d0:e.y=e.y-Math.floor(e.y);break;case Fo:e.y=e.y<0?0:1;break;case Cc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return fc("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===fa?Jn:T2}set encoding(e){fc("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Jn?fa:c0}};lo.DEFAULT_IMAGE=null;lo.DEFAULT_MAPPING=I1;lo.DEFAULT_ANISOTROPY=1;var La=class a{constructor(e=0,t=0,o=0,n=1){a.prototype.isVector4=!0,this.x=e,this.y=t,this.z=o,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,o,n){return this.x=e,this.y=t,this.z=o,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,o=this.y,n=this.z,i=this.w,r=e.elements;return this.x=r[0]*t+r[4]*o+r[8]*n+r[12]*i,this.y=r[1]*t+r[5]*o+r[9]*n+r[13]*i,this.z=r[2]*t+r[6]*o+r[10]*n+r[14]*i,this.w=r[3]*t+r[7]*o+r[11]*n+r[15]*i,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,o,n,i,c=e.elements,u=c[0],l=c[4],T=c[8],h=c[1],C=c[5],b=c[9],E=c[2],g=c[6],p=c[10];if(Math.abs(l-h)<.01&&Math.abs(T-E)<.01&&Math.abs(b-g)<.01){if(Math.abs(l+h)<.1&&Math.abs(T+E)<.1&&Math.abs(b+g)<.1&&Math.abs(u+C+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let m=(u+1)/2,f=(C+1)/2,_=(p+1)/2,v=(l+h)/4,y=(T+E)/4,S=(b+g)/4;return m>f&&m>_?m<.01?(o=0,n=.707106781,i=.707106781):(o=Math.sqrt(m),n=v/o,i=y/o):f>_?f<.01?(o=.707106781,n=0,i=.707106781):(n=Math.sqrt(f),o=v/n,i=S/n):_<.01?(o=.707106781,n=.707106781,i=0):(i=Math.sqrt(_),o=y/i,n=S/i),this.set(o,n,i,t),this}let A=Math.sqrt((g-b)*(g-b)+(T-E)*(T-E)+(h-l)*(h-l));return Math.abs(A)<.001&&(A=1),this.x=(g-b)/A,this.y=(T-E)/A,this.z=(h-l)/A,this.w=Math.acos((u+C+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let o=this.length();return this.divideScalar(o||1).multiplyScalar(Math.max(e,Math.min(t,o)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,o){return this.x=e.x+(t.x-e.x)*o,this.y=e.y+(t.y-e.y)*o,this.z=e.z+(t.z-e.z)*o,this.w=e.w+(t.w-e.w)*o,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Od=class extends u0{constructor(e=1,t=1,o={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new La(0,0,e,t),this.scissorTest=!1,this.viewport=new La(0,0,e,t);let n={width:e,height:t,depth:1};o.encoding!==void 0&&(fc("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),o.colorSpace=o.encoding===Jn?fa:c0),o=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:to,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},o),this.texture=new lo(n,o.mapping,o.wrapS,o.wrapT,o.magFilter,o.minFilter,o.format,o.type,o.anisotropy,o.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=o.generateMipmaps,this.texture.internalFormat=o.internalFormat,this.depthBuffer=o.depthBuffer,this.stencilBuffer=o.stencilBuffer,this.depthTexture=o.depthTexture,this.samples=o.samples}setSize(e,t,o=1){(this.width!==e||this.height!==t||this.depth!==o)&&(this.width=e,this.height=t,this.depth=o,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=o,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Cn(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},m0=class extends Od{constructor(e=1,t=1,o={}){super(e,t,o),this.isWebGLRenderTarget=!0}},ps=class extends lo{constructor(e=null,t=1,o=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:o,depth:n},this.magFilter=eo,this.minFilter=eo,this.wrapR=Fo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qm=class extends m0{constructor(e=1,t=1,o=1,n={}){super(e,t,n),this.isWebGLArrayRenderTarget=!0,this.depth=o,this.texture=new ps(null,e,t,o),this.texture.isRenderTargetTexture=!0}},Rc=class extends lo{constructor(e=null,t=1,o=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:o,depth:n},this.magFilter=eo,this.minFilter=eo,this.wrapR=Fo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ep=class extends m0{constructor(e=1,t=1,o=1,n={}){super(e,t,n),this.isWebGL3DRenderTarget=!0,this.depth=o,this.texture=new Rc(null,e,t,o),this.texture.isRenderTargetTexture=!0}},tp=class extends m0{constructor(e=1,t=1,o=1,n={}){super(e,t,n),this.isWebGLMultipleRenderTargets=!0;let i=this.texture;this.texture=[];for(let r=0;r<o;r++)this.texture[r]=i.clone(),this.texture[r].isRenderTargetTexture=!0}setSize(e,t,o=1){if(this.width!==e||this.height!==t||this.depth!==o){this.width=e,this.height=t,this.depth=o;for(let n=0,i=this.texture.length;n<i;n++)this.texture[n].image.width=e,this.texture[n].image.height=t,this.texture[n].image.depth=o;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}copy(e){this.dispose(),this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.texture.length=0;for(let t=0,o=e.texture.length;t<o;t++)this.texture[t]=e.texture[t].clone(),this.texture[t].isRenderTargetTexture=!0;return this}},qt=class{constructor(e=0,t=0,o=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=o,this._w=n}static slerpFlat(e,t,o,n,i,r,s){let c=o[n+0],u=o[n+1],l=o[n+2],T=o[n+3],h=i[r+0],C=i[r+1],b=i[r+2],E=i[r+3];if(s===0){e[t+0]=c,e[t+1]=u,e[t+2]=l,e[t+3]=T;return}if(s===1){e[t+0]=h,e[t+1]=C,e[t+2]=b,e[t+3]=E;return}if(T!==E||c!==h||u!==C||l!==b){let g=1-s,p=c*h+u*C+l*b+T*E,A=p>=0?1:-1,m=1-p*p;if(m>Number.EPSILON){let _=Math.sqrt(m),v=Math.atan2(_,p*A);g=Math.sin(g*v)/_,s=Math.sin(s*v)/_}let f=s*A;if(c=c*g+h*f,u=u*g+C*f,l=l*g+b*f,T=T*g+E*f,g===1-s){let _=1/Math.sqrt(c*c+u*u+l*l+T*T);c*=_,u*=_,l*=_,T*=_}}e[t]=c,e[t+1]=u,e[t+2]=l,e[t+3]=T}static multiplyQuaternionsFlat(e,t,o,n,i,r){let s=o[n],c=o[n+1],u=o[n+2],l=o[n+3],T=i[r],h=i[r+1],C=i[r+2],b=i[r+3];return e[t]=s*b+l*T+c*C-u*h,e[t+1]=c*b+l*h+u*T-s*C,e[t+2]=u*b+l*C+s*h-c*T,e[t+3]=l*b-s*T-c*h-u*C,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,o,n){return this._x=e,this._y=t,this._z=o,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let o=e._x,n=e._y,i=e._z,r=e._order,s=Math.cos,c=Math.sin,u=s(o/2),l=s(n/2),T=s(i/2),h=c(o/2),C=c(n/2),b=c(i/2);switch(r){case"XYZ":this._x=h*l*T+u*C*b,this._y=u*C*T-h*l*b,this._z=u*l*b+h*C*T,this._w=u*l*T-h*C*b;break;case"YXZ":this._x=h*l*T+u*C*b,this._y=u*C*T-h*l*b,this._z=u*l*b-h*C*T,this._w=u*l*T+h*C*b;break;case"ZXY":this._x=h*l*T-u*C*b,this._y=u*C*T+h*l*b,this._z=u*l*b+h*C*T,this._w=u*l*T-h*C*b;break;case"ZYX":this._x=h*l*T-u*C*b,this._y=u*C*T+h*l*b,this._z=u*l*b-h*C*T,this._w=u*l*T+h*C*b;break;case"YZX":this._x=h*l*T+u*C*b,this._y=u*C*T+h*l*b,this._z=u*l*b-h*C*T,this._w=u*l*T-h*C*b;break;case"XZY":this._x=h*l*T-u*C*b,this._y=u*C*T-h*l*b,this._z=u*l*b+h*C*T,this._w=u*l*T+h*C*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let o=t/2,n=Math.sin(o);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(o),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,o=t[0],n=t[4],i=t[8],r=t[1],s=t[5],c=t[9],u=t[2],l=t[6],T=t[10],h=o+s+T;if(h>0){let C=.5/Math.sqrt(h+1);this._w=.25/C,this._x=(l-c)*C,this._y=(i-u)*C,this._z=(r-n)*C}else if(o>s&&o>T){let C=2*Math.sqrt(1+o-s-T);this._w=(l-c)/C,this._x=.25*C,this._y=(n+r)/C,this._z=(i+u)/C}else if(s>T){let C=2*Math.sqrt(1+s-o-T);this._w=(i-u)/C,this._x=(n+r)/C,this._y=.25*C,this._z=(c+l)/C}else{let C=2*Math.sqrt(1+T-o-s);this._w=(r-n)/C,this._x=(i+u)/C,this._y=(c+l)/C,this._z=.25*C}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let o=e.dot(t)+1;return o<Number.EPSILON?(o=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=o):(this._x=0,this._y=-e.z,this._z=e.y,this._w=o)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=o),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ya(this.dot(e),-1,1)))}rotateTowards(e,t){let o=this.angleTo(e);if(o===0)return this;let n=Math.min(1,t/o);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let o=e._x,n=e._y,i=e._z,r=e._w,s=t._x,c=t._y,u=t._z,l=t._w;return this._x=o*l+r*s+n*u-i*c,this._y=n*l+r*c+i*s-o*u,this._z=i*l+r*u+o*c-n*s,this._w=r*l-o*s-n*c-i*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let o=this._x,n=this._y,i=this._z,r=this._w,s=r*e._w+o*e._x+n*e._y+i*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=r,this._x=o,this._y=n,this._z=i,this;let c=1-s*s;if(c<=Number.EPSILON){let C=1-t;return this._w=C*r+t*this._w,this._x=C*o+t*this._x,this._y=C*n+t*this._y,this._z=C*i+t*this._z,this.normalize(),this}let u=Math.sqrt(c),l=Math.atan2(u,s),T=Math.sin((1-t)*l)/u,h=Math.sin(t*l)/u;return this._w=r*T+this._w*h,this._x=o*T+this._x*h,this._y=n*T+this._y*h,this._z=i*T+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,o){return this.copy(e).slerp(t,o)}random(){let e=Math.random(),t=Math.sqrt(1-e),o=Math.sqrt(e),n=2*Math.PI*Math.random(),i=2*Math.PI*Math.random();return this.set(t*Math.cos(n),o*Math.sin(i),o*Math.cos(i),t*Math.sin(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class a{constructor(e=0,t=0,o=0){a.prototype.isVector3=!0,this.x=e,this.y=t,this.z=o}set(e,t,o){return o===void 0&&(o=this.z),this.x=e,this.y=t,this.z=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(of.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(of.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,o=this.y,n=this.z,i=e.elements;return this.x=i[0]*t+i[3]*o+i[6]*n,this.y=i[1]*t+i[4]*o+i[7]*n,this.z=i[2]*t+i[5]*o+i[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,o=this.y,n=this.z,i=e.elements,r=1/(i[3]*t+i[7]*o+i[11]*n+i[15]);return this.x=(i[0]*t+i[4]*o+i[8]*n+i[12])*r,this.y=(i[1]*t+i[5]*o+i[9]*n+i[13])*r,this.z=(i[2]*t+i[6]*o+i[10]*n+i[14])*r,this}applyQuaternion(e){let t=this.x,o=this.y,n=this.z,i=e.x,r=e.y,s=e.z,c=e.w,u=2*(r*n-s*o),l=2*(s*t-i*n),T=2*(i*o-r*t);return this.x=t+c*u+r*T-s*l,this.y=o+c*l+s*u-i*T,this.z=n+c*T+i*l-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,o=this.y,n=this.z,i=e.elements;return this.x=i[0]*t+i[4]*o+i[8]*n,this.y=i[1]*t+i[5]*o+i[9]*n,this.z=i[2]*t+i[6]*o+i[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let o=this.length();return this.divideScalar(o||1).multiplyScalar(Math.max(e,Math.min(t,o)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,o){return this.x=e.x+(t.x-e.x)*o,this.y=e.y+(t.y-e.y)*o,this.z=e.z+(t.z-e.z)*o,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let o=e.x,n=e.y,i=e.z,r=t.x,s=t.y,c=t.z;return this.x=n*c-i*s,this.y=i*r-o*c,this.z=o*s-n*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let o=e.dot(this)/t;return this.copy(e).multiplyScalar(o)}projectOnPlane(e){return Nu.copy(this).projectOnVector(e),this.sub(Nu)}reflect(e){return this.sub(Nu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let o=this.dot(e)/t;return Math.acos(Ya(o,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,o=this.y-e.y,n=this.z-e.z;return t*t+o*o+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,o){let n=Math.sin(t)*e;return this.x=n*Math.sin(o),this.y=Math.cos(t)*e,this.z=n*Math.cos(o),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,o){return this.x=e*Math.sin(t),this.y=o,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),o=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=o,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,o=Math.sqrt(1-e**2);return this.x=o*Math.cos(t),this.y=o*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nu=new k,of=new qt,Ia=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,o=e.length;t<o;t+=3)this.expandByPoint(I0.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,o=e.count;t<o;t++)this.expandByPoint(I0.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,o=e.length;t<o;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let o=I0.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(o),this.max.copy(e).add(o),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let o=e.geometry;if(o!==void 0){let i=o.getAttribute("position");if(t===!0&&i!==void 0&&e.isInstancedMesh!==!0)for(let r=0,s=i.count;r<s;r++)e.isMesh===!0?e.getVertexPosition(r,I0):I0.fromBufferAttribute(i,r),I0.applyMatrix4(e.matrixWorld),this.expandByPoint(I0);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wl.copy(e.boundingBox)):(o.boundingBox===null&&o.computeBoundingBox(),wl.copy(o.boundingBox)),wl.applyMatrix4(e.matrixWorld),this.union(wl)}let n=e.children;for(let i=0,r=n.length;i<r;i++)this.expandByObject(n[i],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,I0),I0.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,o;return e.normal.x>0?(t=e.normal.x*this.min.x,o=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,o=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,o+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,o+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,o+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,o+=e.normal.z*this.min.z),t<=-e.constant&&o>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ec),Vl.subVectors(this.max,ec),Hr.subVectors(e.a,ec),Nr.subVectors(e.b,ec),zr.subVectors(e.c,ec),kn.subVectors(Nr,Hr),Gn.subVectors(zr,Nr),vi.subVectors(Hr,zr);let t=[0,-kn.z,kn.y,0,-Gn.z,Gn.y,0,-vi.z,vi.y,kn.z,0,-kn.x,Gn.z,0,-Gn.x,vi.z,0,-vi.x,-kn.y,kn.x,0,-Gn.y,Gn.x,0,-vi.y,vi.x,0];return!zu(t,Hr,Nr,zr,Vl)||(t=[1,0,0,0,1,0,0,0,1],!zu(t,Hr,Nr,zr,Vl))?!1:(Ol.crossVectors(kn,Gn),t=[Ol.x,Ol.y,Ol.z],zu(t,Hr,Nr,zr,Vl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,I0).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(I0).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},pn=[new k,new k,new k,new k,new k,new k,new k,new k],I0=new k,wl=new Ia,Hr=new k,Nr=new k,zr=new k,kn=new k,Gn=new k,vi=new k,ec=new k,Vl=new k,Ol=new k,Si=new k;function zu(a,e,t,o,n){for(let i=0,r=a.length-3;i<=r;i+=3){Si.fromArray(a,i);let s=n.x*Math.abs(Si.x)+n.y*Math.abs(Si.y)+n.z*Math.abs(Si.z),c=e.dot(Si),u=t.dot(Si),l=o.dot(Si);if(Math.max(-Math.max(c,u,l),Math.min(c,u,l))>s)return!1}return!0}var p4=new Ia,tc=new k,ku=new k,To=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let o=this.center;t!==void 0?o.copy(t):p4.setFromPoints(e).getCenter(o);let n=0;for(let i=0,r=e.length;i<r;i++)n=Math.max(n,o.distanceToSquared(e[i]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let o=this.center.distanceToSquared(e);return t.copy(e),o>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tc.subVectors(e,this.center);let t=tc.lengthSq();if(t>this.radius*this.radius){let o=Math.sqrt(t),n=(o-this.radius)*.5;this.center.addScaledVector(tc,n/o),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ku.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tc.copy(e.center).add(ku)),this.expandByPoint(tc.copy(e.center).sub(ku))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},fn=new k,Gu=new k,Bl=new k,Un=new k,Uu=new k,Fl=new k,Wu=new k,K0=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let o=t.dot(this.direction);return o<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,o)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fn.copy(this.origin).addScaledVector(this.direction,t),fn.distanceToSquared(e))}distanceSqToSegment(e,t,o,n){Gu.copy(e).add(t).multiplyScalar(.5),Bl.copy(t).sub(e).normalize(),Un.copy(this.origin).sub(Gu);let i=e.distanceTo(t)*.5,r=-this.direction.dot(Bl),s=Un.dot(this.direction),c=-Un.dot(Bl),u=Un.lengthSq(),l=Math.abs(1-r*r),T,h,C,b;if(l>0)if(T=r*c-s,h=r*s-c,b=i*l,T>=0)if(h>=-b)if(h<=b){let E=1/l;T*=E,h*=E,C=T*(T+r*h+2*s)+h*(r*T+h+2*c)+u}else h=i,T=Math.max(0,-(r*h+s)),C=-T*T+h*(h+2*c)+u;else h=-i,T=Math.max(0,-(r*h+s)),C=-T*T+h*(h+2*c)+u;else h<=-b?(T=Math.max(0,-(-r*i+s)),h=T>0?-i:Math.min(Math.max(-i,-c),i),C=-T*T+h*(h+2*c)+u):h<=b?(T=0,h=Math.min(Math.max(-i,-c),i),C=h*(h+2*c)+u):(T=Math.max(0,-(r*i+s)),h=T>0?i:Math.min(Math.max(-i,-c),i),C=-T*T+h*(h+2*c)+u);else h=r>0?-i:i,T=Math.max(0,-(r*h+s)),C=-T*T+h*(h+2*c)+u;return o&&o.copy(this.origin).addScaledVector(this.direction,T),n&&n.copy(Gu).addScaledVector(Bl,h),C}intersectSphere(e,t){fn.subVectors(e.center,this.origin);let o=fn.dot(this.direction),n=fn.dot(fn)-o*o,i=e.radius*e.radius;if(n>i)return null;let r=Math.sqrt(i-n),s=o-r,c=o+r;return c<0?null:s<0?this.at(c,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let o=-(this.origin.dot(e.normal)+e.constant)/t;return o>=0?o:null}intersectPlane(e,t){let o=this.distanceToPlane(e);return o===null?null:this.at(o,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let o,n,i,r,s,c,u=1/this.direction.x,l=1/this.direction.y,T=1/this.direction.z,h=this.origin;return u>=0?(o=(e.min.x-h.x)*u,n=(e.max.x-h.x)*u):(o=(e.max.x-h.x)*u,n=(e.min.x-h.x)*u),l>=0?(i=(e.min.y-h.y)*l,r=(e.max.y-h.y)*l):(i=(e.max.y-h.y)*l,r=(e.min.y-h.y)*l),o>r||i>n||((i>o||isNaN(o))&&(o=i),(r<n||isNaN(n))&&(n=r),T>=0?(s=(e.min.z-h.z)*T,c=(e.max.z-h.z)*T):(s=(e.max.z-h.z)*T,c=(e.min.z-h.z)*T),o>c||s>n)||((s>o||o!==o)&&(o=s),(c<n||n!==n)&&(n=c),n<0)?null:this.at(o>=0?o:n,t)}intersectsBox(e){return this.intersectBox(e,fn)!==null}intersectTriangle(e,t,o,n,i){Uu.subVectors(t,e),Fl.subVectors(o,e),Wu.crossVectors(Uu,Fl);let r=this.direction.dot(Wu),s;if(r>0){if(n)return null;s=1}else if(r<0)s=-1,r=-r;else return null;Un.subVectors(this.origin,e);let c=s*this.direction.dot(Fl.crossVectors(Un,Fl));if(c<0)return null;let u=s*this.direction.dot(Uu.cross(Un));if(u<0||c+u>r)return null;let l=-s*Un.dot(Wu);return l<0?null:this.at(l/r,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class a{constructor(e,t,o,n,i,r,s,c,u,l,T,h,C,b,E,g){a.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,o,n,i,r,s,c,u,l,T,h,C,b,E,g)}set(e,t,o,n,i,r,s,c,u,l,T,h,C,b,E,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=o,p[12]=n,p[1]=i,p[5]=r,p[9]=s,p[13]=c,p[2]=u,p[6]=l,p[10]=T,p[14]=h,p[3]=C,p[7]=b,p[11]=E,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(e){let t=this.elements,o=e.elements;return t[0]=o[0],t[1]=o[1],t[2]=o[2],t[3]=o[3],t[4]=o[4],t[5]=o[5],t[6]=o[6],t[7]=o[7],t[8]=o[8],t[9]=o[9],t[10]=o[10],t[11]=o[11],t[12]=o[12],t[13]=o[13],t[14]=o[14],t[15]=o[15],this}copyPosition(e){let t=this.elements,o=e.elements;return t[12]=o[12],t[13]=o[13],t[14]=o[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,o){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),o.setFromMatrixColumn(this,2),this}makeBasis(e,t,o){return this.set(e.x,t.x,o.x,0,e.y,t.y,o.y,0,e.z,t.z,o.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,o=e.elements,n=1/kr.setFromMatrixColumn(e,0).length(),i=1/kr.setFromMatrixColumn(e,1).length(),r=1/kr.setFromMatrixColumn(e,2).length();return t[0]=o[0]*n,t[1]=o[1]*n,t[2]=o[2]*n,t[3]=0,t[4]=o[4]*i,t[5]=o[5]*i,t[6]=o[6]*i,t[7]=0,t[8]=o[8]*r,t[9]=o[9]*r,t[10]=o[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,o=e.x,n=e.y,i=e.z,r=Math.cos(o),s=Math.sin(o),c=Math.cos(n),u=Math.sin(n),l=Math.cos(i),T=Math.sin(i);if(e.order==="XYZ"){let h=r*l,C=r*T,b=s*l,E=s*T;t[0]=c*l,t[4]=-c*T,t[8]=u,t[1]=C+b*u,t[5]=h-E*u,t[9]=-s*c,t[2]=E-h*u,t[6]=b+C*u,t[10]=r*c}else if(e.order==="YXZ"){let h=c*l,C=c*T,b=u*l,E=u*T;t[0]=h+E*s,t[4]=b*s-C,t[8]=r*u,t[1]=r*T,t[5]=r*l,t[9]=-s,t[2]=C*s-b,t[6]=E+h*s,t[10]=r*c}else if(e.order==="ZXY"){let h=c*l,C=c*T,b=u*l,E=u*T;t[0]=h-E*s,t[4]=-r*T,t[8]=b+C*s,t[1]=C+b*s,t[5]=r*l,t[9]=E-h*s,t[2]=-r*u,t[6]=s,t[10]=r*c}else if(e.order==="ZYX"){let h=r*l,C=r*T,b=s*l,E=s*T;t[0]=c*l,t[4]=b*u-C,t[8]=h*u+E,t[1]=c*T,t[5]=E*u+h,t[9]=C*u-b,t[2]=-u,t[6]=s*c,t[10]=r*c}else if(e.order==="YZX"){let h=r*c,C=r*u,b=s*c,E=s*u;t[0]=c*l,t[4]=E-h*T,t[8]=b*T+C,t[1]=T,t[5]=r*l,t[9]=-s*l,t[2]=-u*l,t[6]=C*T+b,t[10]=h-E*T}else if(e.order==="XZY"){let h=r*c,C=r*u,b=s*c,E=s*u;t[0]=c*l,t[4]=-T,t[8]=u*l,t[1]=h*T+E,t[5]=r*l,t[9]=C*T-b,t[2]=b*T-C,t[6]=s*l,t[10]=E*T+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(f4,e,h4)}lookAt(e,t,o){let n=this.elements;return r0.subVectors(e,t),r0.lengthSq()===0&&(r0.z=1),r0.normalize(),Wn.crossVectors(o,r0),Wn.lengthSq()===0&&(Math.abs(o.z)===1?r0.x+=1e-4:r0.z+=1e-4,r0.normalize(),Wn.crossVectors(o,r0)),Wn.normalize(),Hl.crossVectors(r0,Wn),n[0]=Wn.x,n[4]=Hl.x,n[8]=r0.x,n[1]=Wn.y,n[5]=Hl.y,n[9]=r0.y,n[2]=Wn.z,n[6]=Hl.z,n[10]=r0.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let o=e.elements,n=t.elements,i=this.elements,r=o[0],s=o[4],c=o[8],u=o[12],l=o[1],T=o[5],h=o[9],C=o[13],b=o[2],E=o[6],g=o[10],p=o[14],A=o[3],m=o[7],f=o[11],_=o[15],v=n[0],y=n[4],S=n[8],L=n[12],P=n[1],R=n[5],M=n[9],V=n[13],x=n[2],D=n[6],W=n[10],ee=n[14],j=n[3],ie=n[7],B=n[11],U=n[15];return i[0]=r*v+s*P+c*x+u*j,i[4]=r*y+s*R+c*D+u*ie,i[8]=r*S+s*M+c*W+u*B,i[12]=r*L+s*V+c*ee+u*U,i[1]=l*v+T*P+h*x+C*j,i[5]=l*y+T*R+h*D+C*ie,i[9]=l*S+T*M+h*W+C*B,i[13]=l*L+T*V+h*ee+C*U,i[2]=b*v+E*P+g*x+p*j,i[6]=b*y+E*R+g*D+p*ie,i[10]=b*S+E*M+g*W+p*B,i[14]=b*L+E*V+g*ee+p*U,i[3]=A*v+m*P+f*x+_*j,i[7]=A*y+m*R+f*D+_*ie,i[11]=A*S+m*M+f*W+_*B,i[15]=A*L+m*V+f*ee+_*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],o=e[4],n=e[8],i=e[12],r=e[1],s=e[5],c=e[9],u=e[13],l=e[2],T=e[6],h=e[10],C=e[14],b=e[3],E=e[7],g=e[11],p=e[15];return b*(+i*c*T-n*u*T-i*s*h+o*u*h+n*s*C-o*c*C)+E*(+t*c*C-t*u*h+i*r*h-n*r*C+n*u*l-i*c*l)+g*(+t*u*T-t*s*C-i*r*T+o*r*C+i*s*l-o*u*l)+p*(-n*s*l-t*c*T+t*s*h+n*r*T-o*r*h+o*c*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,o){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=o),this}invert(){let e=this.elements,t=e[0],o=e[1],n=e[2],i=e[3],r=e[4],s=e[5],c=e[6],u=e[7],l=e[8],T=e[9],h=e[10],C=e[11],b=e[12],E=e[13],g=e[14],p=e[15],A=T*g*u-E*h*u+E*c*C-s*g*C-T*c*p+s*h*p,m=b*h*u-l*g*u-b*c*C+r*g*C+l*c*p-r*h*p,f=l*E*u-b*T*u+b*s*C-r*E*C-l*s*p+r*T*p,_=b*T*c-l*E*c-b*s*h+r*E*h+l*s*g-r*T*g,v=t*A+o*m+n*f+i*_;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/v;return e[0]=A*y,e[1]=(E*h*i-T*g*i-E*n*C+o*g*C+T*n*p-o*h*p)*y,e[2]=(s*g*i-E*c*i+E*n*u-o*g*u-s*n*p+o*c*p)*y,e[3]=(T*c*i-s*h*i-T*n*u+o*h*u+s*n*C-o*c*C)*y,e[4]=m*y,e[5]=(l*g*i-b*h*i+b*n*C-t*g*C-l*n*p+t*h*p)*y,e[6]=(b*c*i-r*g*i-b*n*u+t*g*u+r*n*p-t*c*p)*y,e[7]=(r*h*i-l*c*i+l*n*u-t*h*u-r*n*C+t*c*C)*y,e[8]=f*y,e[9]=(b*T*i-l*E*i-b*o*C+t*E*C+l*o*p-t*T*p)*y,e[10]=(r*E*i-b*s*i+b*o*u-t*E*u-r*o*p+t*s*p)*y,e[11]=(l*s*i-r*T*i-l*o*u+t*T*u+r*o*C-t*s*C)*y,e[12]=_*y,e[13]=(l*E*n-b*T*n+b*o*h-t*E*h-l*o*g+t*T*g)*y,e[14]=(b*s*n-r*E*n-b*o*c+t*E*c+r*o*g-t*s*g)*y,e[15]=(r*T*n-l*s*n+l*o*c-t*T*c-r*o*h+t*s*h)*y,this}scale(e){let t=this.elements,o=e.x,n=e.y,i=e.z;return t[0]*=o,t[4]*=n,t[8]*=i,t[1]*=o,t[5]*=n,t[9]*=i,t[2]*=o,t[6]*=n,t[10]*=i,t[3]*=o,t[7]*=n,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],o=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,o,n))}makeTranslation(e,t,o){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,o,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),o=Math.sin(e);return this.set(1,0,0,0,0,t,-o,0,0,o,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),o=Math.sin(e);return this.set(t,0,o,0,0,1,0,0,-o,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),o=Math.sin(e);return this.set(t,-o,0,0,o,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let o=Math.cos(t),n=Math.sin(t),i=1-o,r=e.x,s=e.y,c=e.z,u=i*r,l=i*s;return this.set(u*r+o,u*s-n*c,u*c+n*s,0,u*s+n*c,l*s+o,l*c-n*r,0,u*c-n*s,l*c+n*r,i*c*c+o,0,0,0,0,1),this}makeScale(e,t,o){return this.set(e,0,0,0,0,t,0,0,0,0,o,0,0,0,0,1),this}makeShear(e,t,o,n,i,r){return this.set(1,o,i,0,e,1,r,0,t,n,1,0,0,0,0,1),this}compose(e,t,o){let n=this.elements,i=t._x,r=t._y,s=t._z,c=t._w,u=i+i,l=r+r,T=s+s,h=i*u,C=i*l,b=i*T,E=r*l,g=r*T,p=s*T,A=c*u,m=c*l,f=c*T,_=o.x,v=o.y,y=o.z;return n[0]=(1-(E+p))*_,n[1]=(C+f)*_,n[2]=(b-m)*_,n[3]=0,n[4]=(C-f)*v,n[5]=(1-(h+p))*v,n[6]=(g+A)*v,n[7]=0,n[8]=(b+m)*y,n[9]=(g-A)*y,n[10]=(1-(h+E))*y,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,o){let n=this.elements,i=kr.set(n[0],n[1],n[2]).length(),r=kr.set(n[4],n[5],n[6]).length(),s=kr.set(n[8],n[9],n[10]).length();this.determinant()<0&&(i=-i),e.x=n[12],e.y=n[13],e.z=n[14],R0.copy(this);let u=1/i,l=1/r,T=1/s;return R0.elements[0]*=u,R0.elements[1]*=u,R0.elements[2]*=u,R0.elements[4]*=l,R0.elements[5]*=l,R0.elements[6]*=l,R0.elements[8]*=T,R0.elements[9]*=T,R0.elements[10]*=T,t.setFromRotationMatrix(R0),o.x=i,o.y=r,o.z=s,this}makePerspective(e,t,o,n,i,r,s=O0){let c=this.elements,u=2*i/(t-e),l=2*i/(o-n),T=(t+e)/(t-e),h=(o+n)/(o-n),C,b;if(s===O0)C=-(r+i)/(r-i),b=-2*r*i/(r-i);else if(s===us)C=-r/(r-i),b=-r*i/(r-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return c[0]=u,c[4]=0,c[8]=T,c[12]=0,c[1]=0,c[5]=l,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=C,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,o,n,i,r,s=O0){let c=this.elements,u=1/(t-e),l=1/(o-n),T=1/(r-i),h=(t+e)*u,C=(o+n)*l,b,E;if(s===O0)b=(r+i)*T,E=-2*T;else if(s===us)b=i*T,E=-1*T;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-C,c[2]=0,c[6]=0,c[10]=E,c[14]=-b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,o=e.elements;for(let n=0;n<16;n++)if(t[n]!==o[n])return!1;return!0}fromArray(e,t=0){for(let o=0;o<16;o++)this.elements[o]=e[o+t];return this}toArray(e=[],t=0){let o=this.elements;return e[t]=o[0],e[t+1]=o[1],e[t+2]=o[2],e[t+3]=o[3],e[t+4]=o[4],e[t+5]=o[5],e[t+6]=o[6],e[t+7]=o[7],e[t+8]=o[8],e[t+9]=o[9],e[t+10]=o[10],e[t+11]=o[11],e[t+12]=o[12],e[t+13]=o[13],e[t+14]=o[14],e[t+15]=o[15],e}},kr=new k,R0=new Gt,f4=new k(0,0,0),h4=new k(1,1,1),Wn=new k,Hl=new k,r0=new k,nf=new Gt,rf=new qt,uo=class a{constructor(e=0,t=0,o=0,n=a.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=o,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,o,n=this._order){return this._x=e,this._y=t,this._z=o,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,o=!0){let n=e.elements,i=n[0],r=n[4],s=n[8],c=n[1],u=n[5],l=n[9],T=n[2],h=n[6],C=n[10];switch(t){case"XYZ":this._y=Math.asin(Ya(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,C),this._z=Math.atan2(-r,i)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ya(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(s,C),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-T,i),this._z=0);break;case"ZXY":this._x=Math.asin(Ya(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-T,C),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(c,i));break;case"ZYX":this._y=Math.asin(-Ya(T,-1,1)),Math.abs(T)<.9999999?(this._x=Math.atan2(h,C),this._z=Math.atan2(c,i)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(Ya(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-T,i)):(this._x=0,this._y=Math.atan2(s,C));break;case"XZY":this._z=Math.asin(-Ya(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(s,i)):(this._x=Math.atan2(-l,C),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,o===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,o){return nf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nf,t,o)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rf.setFromEuler(this),this.setFromQuaternion(rf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};uo.DEFAULT_ORDER="XYZ";var fs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},b4=0,sf=new k,Gr=new qt,hn=new Gt,Nl=new k,ac=new k,g4=new k,A4=new qt,cf=new k(1,0,0),lf=new k(0,1,0),df=new k(0,0,1),E4={type:"added"},T4={type:"removed"},ya=class a extends u0{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:b4++}),this.uuid=l0(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let e=new k,t=new uo,o=new qt,n=new k(1,1,1);function i(){o.setFromEuler(t,!1)}function r(){t.setFromQuaternion(o,void 0,!1)}t._onChange(i),o._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:o},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Gt},normalMatrix:{value:new ma}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.multiply(Gr),this}rotateOnWorldAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.premultiply(Gr),this}rotateX(e){return this.rotateOnAxis(cf,e)}rotateY(e){return this.rotateOnAxis(lf,e)}rotateZ(e){return this.rotateOnAxis(df,e)}translateOnAxis(e,t){return sf.copy(e).applyQuaternion(this.quaternion),this.position.add(sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cf,e)}translateY(e){return this.translateOnAxis(lf,e)}translateZ(e){return this.translateOnAxis(df,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(e,t,o){e.isVector3?Nl.copy(e):Nl.set(e,t,o);let n=this.parent;this.updateWorldMatrix(!0,!1),ac.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(ac,Nl,this.up):hn.lookAt(Nl,ac,this.up),this.quaternion.setFromRotationMatrix(hn),n&&(hn.extractRotation(n.matrixWorld),Gr.setFromRotationMatrix(hn),this.quaternion.premultiply(Gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(E4)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let o=0;o<arguments.length;o++)this.remove(arguments[o]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(T4)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(hn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let o=0,n=this.children.length;o<n;o++){let r=this.children[o].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,o=[]){this[e]===t&&o.push(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].getObjectsByProperty(e,t,o);return o}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ac,e,g4),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ac,A4,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let o=0,n=t.length;o<n;o++)t[o].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let o=0,n=t.length;o<n;o++)t[o].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let o=0,n=t.length;o<n;o++){let i=t[o];(i.matrixWorldAutoUpdate===!0||e===!0)&&i.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let o=this.parent;if(e===!0&&o!==null&&o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let n=this.children;for(let i=0,r=n.length;i<r;i++){let s=n[i];s.matrixWorldAutoUpdate===!0&&s.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",o={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},o.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(s=>({boxInitialized:s.boxInitialized,boxMin:s.box.min.toArray(),boxMax:s.box.max.toArray(),sphereInitialized:s.sphereInitialized,sphereRadius:s.sphere.radius,sphereCenter:s.sphere.center.toArray()})),n.maxGeometryCount=this._maxGeometryCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function i(s,c){return s[c.uuid]===void 0&&(s[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=i(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let c=s.shapes;if(Array.isArray(c))for(let u=0,l=c.length;u<l;u++){let T=c[u];i(e.shapes,T)}else i(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let c=0,u=this.material.length;c<u;c++)s.push(i(e.materials,this.material[c]));n.material=s}else n.material=i(e.materials,this.material);if(this.children.length>0){n.children=[];for(let s=0;s<this.children.length;s++)n.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let s=0;s<this.animations.length;s++){let c=this.animations[s];n.animations.push(i(e.animations,c))}}if(t){let s=r(e.geometries),c=r(e.materials),u=r(e.textures),l=r(e.images),T=r(e.shapes),h=r(e.skeletons),C=r(e.animations),b=r(e.nodes);s.length>0&&(o.geometries=s),c.length>0&&(o.materials=c),u.length>0&&(o.textures=u),l.length>0&&(o.images=l),T.length>0&&(o.shapes=T),h.length>0&&(o.skeletons=h),C.length>0&&(o.animations=C),b.length>0&&(o.nodes=b)}return o.object=n,o;function r(s){let c=[];for(let u in s){let l=s[u];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let o=0;o<e.children.length;o++){let n=e.children[o];this.add(n.clone())}return this}};ya.DEFAULT_UP=new k(0,1,0);ya.DEFAULT_MATRIX_AUTO_UPDATE=!0;ya.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var D0=new k,bn=new k,ju=new k,gn=new k,Ur=new k,Wr=new k,uf=new k,Xu=new k,$u=new k,Yu=new k,zl=!1,yn=class a{constructor(e=new k,t=new k,o=new k){this.a=e,this.b=t,this.c=o}static getNormal(e,t,o,n){n.subVectors(o,t),D0.subVectors(e,t),n.cross(D0);let i=n.lengthSq();return i>0?n.multiplyScalar(1/Math.sqrt(i)):n.set(0,0,0)}static getBarycoord(e,t,o,n,i){D0.subVectors(n,t),bn.subVectors(o,t),ju.subVectors(e,t);let r=D0.dot(D0),s=D0.dot(bn),c=D0.dot(ju),u=bn.dot(bn),l=bn.dot(ju),T=r*u-s*s;if(T===0)return i.set(0,0,0),null;let h=1/T,C=(u*c-s*l)*h,b=(r*l-s*c)*h;return i.set(1-C-b,b,C)}static containsPoint(e,t,o,n){return this.getBarycoord(e,t,o,n,gn)===null?!1:gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getUV(e,t,o,n,i,r,s,c){return zl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),zl=!0),this.getInterpolation(e,t,o,n,i,r,s,c)}static getInterpolation(e,t,o,n,i,r,s,c){return this.getBarycoord(e,t,o,n,gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(i,gn.x),c.addScaledVector(r,gn.y),c.addScaledVector(s,gn.z),c)}static isFrontFacing(e,t,o,n){return D0.subVectors(o,t),bn.subVectors(e,t),D0.cross(bn).dot(n)<0}set(e,t,o){return this.a.copy(e),this.b.copy(t),this.c.copy(o),this}setFromPointsAndIndices(e,t,o,n){return this.a.copy(e[t]),this.b.copy(e[o]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,o,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,o),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return D0.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),D0.cross(bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return a.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return a.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,o,n,i){return zl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),zl=!0),a.getInterpolation(e,this.a,this.b,this.c,t,o,n,i)}getInterpolation(e,t,o,n,i){return a.getInterpolation(e,this.a,this.b,this.c,t,o,n,i)}containsPoint(e){return a.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return a.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let o=this.a,n=this.b,i=this.c,r,s;Ur.subVectors(n,o),Wr.subVectors(i,o),Xu.subVectors(e,o);let c=Ur.dot(Xu),u=Wr.dot(Xu);if(c<=0&&u<=0)return t.copy(o);$u.subVectors(e,n);let l=Ur.dot($u),T=Wr.dot($u);if(l>=0&&T<=l)return t.copy(n);let h=c*T-l*u;if(h<=0&&c>=0&&l<=0)return r=c/(c-l),t.copy(o).addScaledVector(Ur,r);Yu.subVectors(e,i);let C=Ur.dot(Yu),b=Wr.dot(Yu);if(b>=0&&C<=b)return t.copy(i);let E=C*u-c*b;if(E<=0&&u>=0&&b<=0)return s=u/(u-b),t.copy(o).addScaledVector(Wr,s);let g=l*b-C*T;if(g<=0&&T-l>=0&&C-b>=0)return uf.subVectors(i,n),s=(T-l)/(T-l+(C-b)),t.copy(n).addScaledVector(uf,s);let p=1/(g+E+h);return r=E*p,s=h*p,t.copy(o).addScaledVector(Ur,r).addScaledVector(Wr,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},V5={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},kl={h:0,s:0,l:0};function Zu(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}var Bt=class{constructor(e,t,o){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,o)}set(e,t,o){if(t===void 0&&o===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,o);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fa){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pa.toWorkingColorSpace(this,t),this}setRGB(e,t,o,n=Pa.workingColorSpace){return this.r=e,this.g=t,this.b=o,Pa.toWorkingColorSpace(this,n),this}setHSL(e,t,o,n=Pa.workingColorSpace){if(e=y2(e,1),t=Ya(t,0,1),o=Ya(o,0,1),t===0)this.r=this.g=this.b=o;else{let i=o<=.5?o*(1+t):o+t-o*t,r=2*o-i;this.r=Zu(r,i,e+1/3),this.g=Zu(r,i,e),this.b=Zu(r,i,e-1/3)}return Pa.toWorkingColorSpace(this,n),this}setStyle(e,t=fa){function o(i){i!==void 0&&parseFloat(i)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,r=n[1],s=n[2];switch(r){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return o(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return o(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return o(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let i=n[1],r=i.length;if(r===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(i,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fa){let o=V5[e.toLowerCase()];return o!==void 0?this.setHex(o,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=Fu(e.r),this.g=Fu(e.g),this.b=Fu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fa){return Pa.fromWorkingColorSpace(Oo.copy(this),e),Math.round(Ya(Oo.r*255,0,255))*65536+Math.round(Ya(Oo.g*255,0,255))*256+Math.round(Ya(Oo.b*255,0,255))}getHexString(e=fa){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pa.workingColorSpace){Pa.fromWorkingColorSpace(Oo.copy(this),t);let o=Oo.r,n=Oo.g,i=Oo.b,r=Math.max(o,n,i),s=Math.min(o,n,i),c,u,l=(s+r)/2;if(s===r)c=0,u=0;else{let T=r-s;switch(u=l<=.5?T/(r+s):T/(2-r-s),r){case o:c=(n-i)/T+(n<i?6:0);break;case n:c=(i-o)/T+2;break;case i:c=(o-n)/T+4;break}c/=6}return e.h=c,e.s=u,e.l=l,e}getRGB(e,t=Pa.workingColorSpace){return Pa.fromWorkingColorSpace(Oo.copy(this),t),e.r=Oo.r,e.g=Oo.g,e.b=Oo.b,e}getStyle(e=fa){Pa.fromWorkingColorSpace(Oo.copy(this),e);let t=Oo.r,o=Oo.g,n=Oo.b;return e!==fa?`color(${e} ${t.toFixed(3)} ${o.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(o*255)},${Math.round(n*255)})`}offsetHSL(e,t,o){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+o)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,o){return this.r=e.r+(t.r-e.r)*o,this.g=e.g+(t.g-e.g)*o,this.b=e.b+(t.b-e.b)*o,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(kl);let o=pc(jn.h,kl.h,t),n=pc(jn.s,kl.s,t),i=pc(jn.l,kl.l,t);return this.setHSL(o,n,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,o=this.g,n=this.b,i=e.elements;return this.r=i[0]*t+i[3]*o+i[6]*n,this.g=i[1]*t+i[4]*o+i[7]*n,this.b=i[2]*t+i[5]*o+i[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oo=new Bt;Bt.NAMES=V5;var C4=0,Co=class extends u0{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C4++}),this.uuid=l0(),this.name="",this.type="Material",this.blending=zi,this.side=Mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Id,this.blendDst=Rd,this.blendEquation=Yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Ac,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Km,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let o=e[t];if(o===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(o):n&&n.isVector3&&o&&o.isVector3?n.copy(o):this[t]=o}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let o={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.color&&this.color.isColor&&(o.color=this.color.getHex()),this.roughness!==void 0&&(o.roughness=this.roughness),this.metalness!==void 0&&(o.metalness=this.metalness),this.sheen!==void 0&&(o.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(o.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(o.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(o.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(o.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(o.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(o.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(o.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(o.shininess=this.shininess),this.clearcoat!==void 0&&(o.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(o.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(o.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(o.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(o.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,o.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(o.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(o.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(o.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(o.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(o.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(o.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(o.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(o.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(o.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(o.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(o.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(o.lightMap=this.lightMap.toJSON(e).uuid,o.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(o.aoMap=this.aoMap.toJSON(e).uuid,o.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(o.bumpMap=this.bumpMap.toJSON(e).uuid,o.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(o.normalMap=this.normalMap.toJSON(e).uuid,o.normalMapType=this.normalMapType,o.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(o.displacementMap=this.displacementMap.toJSON(e).uuid,o.displacementScale=this.displacementScale,o.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(o.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(o.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(o.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(o.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(o.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(o.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(o.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(o.combine=this.combine)),this.envMapIntensity!==void 0&&(o.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(o.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(o.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(o.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(o.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(o.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(o.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(o.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(o.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(o.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(o.size=this.size),this.shadowSide!==null&&(o.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(o.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(o.blending=this.blending),this.side!==Mn&&(o.side=this.side),this.vertexColors===!0&&(o.vertexColors=!0),this.opacity<1&&(o.opacity=this.opacity),this.transparent===!0&&(o.transparent=!0),this.blendSrc!==Id&&(o.blendSrc=this.blendSrc),this.blendDst!==Rd&&(o.blendDst=this.blendDst),this.blendEquation!==Yn&&(o.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(o.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(o.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(o.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(o.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(o.blendAlpha=this.blendAlpha),this.depthFunc!==Ac&&(o.depthFunc=this.depthFunc),this.depthTest===!1&&(o.depthTest=this.depthTest),this.depthWrite===!1&&(o.depthWrite=this.depthWrite),this.colorWrite===!1&&(o.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(o.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Km&&(o.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(o.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(o.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(o.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(o.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(o.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(o.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(o.rotation=this.rotation),this.polygonOffset===!0&&(o.polygonOffset=!0),this.polygonOffsetFactor!==0&&(o.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(o.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(o.linewidth=this.linewidth),this.dashSize!==void 0&&(o.dashSize=this.dashSize),this.gapSize!==void 0&&(o.gapSize=this.gapSize),this.scale!==void 0&&(o.scale=this.scale),this.dithering===!0&&(o.dithering=!0),this.alphaTest>0&&(o.alphaTest=this.alphaTest),this.alphaHash===!0&&(o.alphaHash=!0),this.alphaToCoverage===!0&&(o.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(o.premultipliedAlpha=!0),this.forceSinglePass===!0&&(o.forceSinglePass=!0),this.wireframe===!0&&(o.wireframe=!0),this.wireframeLinewidth>1&&(o.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(o.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(o.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(o.flatShading=!0),this.visible===!1&&(o.visible=!1),this.toneMapped===!1&&(o.toneMapped=!1),this.fog===!1&&(o.fog=!1),Object.keys(this.userData).length>0&&(o.userData=this.userData);function n(i){let r=[];for(let s in i){let c=i[s];delete c.metadata,r.push(c)}return r}if(t){let i=n(e.textures),r=n(e.images);i.length>0&&(o.textures=i),r.length>0&&(o.images=r)}return o}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,o=null;if(t!==null){let n=t.length;o=new Array(n);for(let i=0;i!==n;++i)o[i]=t[i].clone()}return this.clippingPlanes=o,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Za=class extends Co{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},En=y4();function y4(){let a=new ArrayBuffer(4),e=new Float32Array(a),t=new Uint32Array(a),o=new Uint32Array(512),n=new Uint32Array(512);for(let c=0;c<256;++c){let u=c-127;u<-27?(o[c]=0,o[c|256]=32768,n[c]=24,n[c|256]=24):u<-14?(o[c]=1024>>-u-14,o[c|256]=1024>>-u-14|32768,n[c]=-u-1,n[c|256]=-u-1):u<=15?(o[c]=u+15<<10,o[c|256]=u+15<<10|32768,n[c]=13,n[c|256]=13):u<128?(o[c]=31744,o[c|256]=64512,n[c]=24,n[c|256]=24):(o[c]=31744,o[c|256]=64512,n[c]=13,n[c|256]=13)}let i=new Uint32Array(2048),r=new Uint32Array(64),s=new Uint32Array(64);for(let c=1;c<1024;++c){let u=c<<13,l=0;for(;!(u&8388608);)u<<=1,l-=8388608;u&=-8388609,l+=947912704,i[c]=u|l}for(let c=1024;c<2048;++c)i[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(s[c]=1024);return{floatView:e,uint32View:t,baseTable:o,shiftTable:n,mantissaTable:i,exponentTable:r,offsetTable:s}}function Zo(a){Math.abs(a)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),a=Ya(a,-65504,65504),En.floatView[0]=a;let e=En.uint32View[0],t=e>>23&511;return En.baseTable[t]+((e&8388607)>>En.shiftTable[t])}function uc(a){let e=a>>10;return En.uint32View[0]=En.mantissaTable[En.offsetTable[e]+(a&1023)]+En.exponentTable[e],En.floatView[0]}var _4={toHalfFloat:Zo,fromHalfFloat:uc},so=new k,Gl=new ht,ha=class{constructor(e,t,o=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=o,this.usage=Mc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=V0,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,o){e*=this.itemSize,o*=t.itemSize;for(let n=0,i=this.itemSize;n<i;n++)this.array[e+n]=t.array[o+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,o=this.count;t<o;t++)Gl.fromBufferAttribute(this,t),Gl.applyMatrix3(e),this.setXY(t,Gl.x,Gl.y);else if(this.itemSize===3)for(let t=0,o=this.count;t<o;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXYZ(t,so.x,so.y,so.z);return this}applyMatrix4(e){for(let t=0,o=this.count;t<o;t++)so.fromBufferAttribute(this,t),so.applyMatrix4(e),this.setXYZ(t,so.x,so.y,so.z);return this}applyNormalMatrix(e){for(let t=0,o=this.count;t<o;t++)so.fromBufferAttribute(this,t),so.applyNormalMatrix(e),this.setXYZ(t,so.x,so.y,so.z);return this}transformDirection(e){for(let t=0,o=this.count;t<o;t++)so.fromBufferAttribute(this,t),so.transformDirection(e),this.setXYZ(t,so.x,so.y,so.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let o=this.array[e*this.itemSize+t];return this.normalized&&(o=Jo(o,this.array)),o}setComponent(e,t,o){return this.normalized&&(o=da(o,this.array)),this.array[e*this.itemSize+t]=o,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jo(t,this.array)),t}setX(e,t){return this.normalized&&(t=da(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jo(t,this.array)),t}setY(e,t){return this.normalized&&(t=da(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=da(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jo(t,this.array)),t}setW(e,t){return this.normalized&&(t=da(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,o){return e*=this.itemSize,this.normalized&&(t=da(t,this.array),o=da(o,this.array)),this.array[e+0]=t,this.array[e+1]=o,this}setXYZ(e,t,o,n){return e*=this.itemSize,this.normalized&&(t=da(t,this.array),o=da(o,this.array),n=da(n,this.array)),this.array[e+0]=t,this.array[e+1]=o,this.array[e+2]=n,this}setXYZW(e,t,o,n,i){return e*=this.itemSize,this.normalized&&(t=da(t,this.array),o=da(o,this.array),n=da(n,this.array),i=da(i,this.array)),this.array[e+0]=t,this.array[e+1]=o,this.array[e+2]=n,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Mc&&(e.usage=this.usage),e}},ap=class extends ha{constructor(e,t,o){super(new Int8Array(e),t,o)}},op=class extends ha{constructor(e,t,o){super(new Uint8Array(e),t,o)}},np=class extends ha{constructor(e,t,o){super(new Uint8ClampedArray(e),t,o)}},ip=class extends ha{constructor(e,t,o){super(new Int16Array(e),t,o)}},Dc=class extends ha{constructor(e,t,o){super(new Uint16Array(e),t,o)}},rp=class extends ha{constructor(e,t,o){super(new Int32Array(e),t,o)}},wc=class extends ha{constructor(e,t,o){super(new Uint32Array(e),t,o)}},sp=class extends ha{constructor(e,t,o){super(new Uint16Array(e),t,o),this.isFloat16BufferAttribute=!0}getX(e){let t=uc(this.array[e*this.itemSize]);return this.normalized&&(t=Jo(t,this.array)),t}setX(e,t){return this.normalized&&(t=da(t,this.array)),this.array[e*this.itemSize]=Zo(t),this}getY(e){let t=uc(this.array[e*this.itemSize+1]);return this.normalized&&(t=Jo(t,this.array)),t}setY(e,t){return this.normalized&&(t=da(t,this.array)),this.array[e*this.itemSize+1]=Zo(t),this}getZ(e){let t=uc(this.array[e*this.itemSize+2]);return this.normalized&&(t=Jo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=da(t,this.array)),this.array[e*this.itemSize+2]=Zo(t),this}getW(e){let t=uc(this.array[e*this.itemSize+3]);return this.normalized&&(t=Jo(t,this.array)),t}setW(e,t){return this.normalized&&(t=da(t,this.array)),this.array[e*this.itemSize+3]=Zo(t),this}setXY(e,t,o){return e*=this.itemSize,this.normalized&&(t=da(t,this.array),o=da(o,this.array)),this.array[e+0]=Zo(t),this.array[e+1]=Zo(o),this}setXYZ(e,t,o,n){return e*=this.itemSize,this.normalized&&(t=da(t,this.array),o=da(o,this.array),n=da(n,this.array)),this.array[e+0]=Zo(t),this.array[e+1]=Zo(o),this.array[e+2]=Zo(n),this}setXYZW(e,t,o,n,i){return e*=this.itemSize,this.normalized&&(t=da(t,this.array),o=da(o,this.array),n=da(n,this.array),i=da(i,this.array)),this.array[e+0]=Zo(t),this.array[e+1]=Zo(o),this.array[e+2]=Zo(n),this.array[e+3]=Zo(i),this}},Ut=class extends ha{constructor(e,t,o){super(new Float32Array(e),t,o)}},cp=class extends ha{constructor(e,t,o){super(new Float64Array(e),t,o)}},v4=0,T0=new Gt,Ku=new ya,jr=new k,s0=new Ia,oc=new Ia,Ao=new k,ra=class a extends u0{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:v4++}),this.uuid=l0(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(D5(e)?wc:Dc)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,o=0){this.groups.push({start:e,count:t,materialIndex:o})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let o=this.attributes.normal;if(o!==void 0){let i=new ma().getNormalMatrix(e);o.applyNormalMatrix(i),o.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return T0.makeRotationFromQuaternion(e),this.applyMatrix4(T0),this}rotateX(e){return T0.makeRotationX(e),this.applyMatrix4(T0),this}rotateY(e){return T0.makeRotationY(e),this.applyMatrix4(T0),this}rotateZ(e){return T0.makeRotationZ(e),this.applyMatrix4(T0),this}translate(e,t,o){return T0.makeTranslation(e,t,o),this.applyMatrix4(T0),this}scale(e,t,o){return T0.makeScale(e,t,o),this.applyMatrix4(T0),this}lookAt(e){return Ku.lookAt(e),Ku.updateMatrix(),this.applyMatrix4(Ku.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){let t=[];for(let o=0,n=e.length;o<n;o++){let i=e[o];t.push(i.x,i.y,i.z||0)}return this.setAttribute("position",new Ut(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ia);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let o=0,n=t.length;o<n;o++){let i=t[o];s0.setFromBufferAttribute(i),this.morphTargetsRelative?(Ao.addVectors(this.boundingBox.min,s0.min),this.boundingBox.expandByPoint(Ao),Ao.addVectors(this.boundingBox.max,s0.max),this.boundingBox.expandByPoint(Ao)):(this.boundingBox.expandByPoint(s0.min),this.boundingBox.expandByPoint(s0.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new To);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new k,1/0);return}if(e){let o=this.boundingSphere.center;if(s0.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];oc.setFromBufferAttribute(s),this.morphTargetsRelative?(Ao.addVectors(s0.min,oc.min),s0.expandByPoint(Ao),Ao.addVectors(s0.max,oc.max),s0.expandByPoint(Ao)):(s0.expandByPoint(oc.min),s0.expandByPoint(oc.max))}s0.getCenter(o);let n=0;for(let i=0,r=e.count;i<r;i++)Ao.fromBufferAttribute(e,i),n=Math.max(n,o.distanceToSquared(Ao));if(t)for(let i=0,r=t.length;i<r;i++){let s=t[i],c=this.morphTargetsRelative;for(let u=0,l=s.count;u<l;u++)Ao.fromBufferAttribute(s,u),c&&(jr.fromBufferAttribute(e,u),Ao.add(jr)),n=Math.max(n,o.distanceToSquared(Ao))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let o=e.array,n=t.position.array,i=t.normal.array,r=t.uv.array,s=n.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ha(new Float32Array(4*s),4));let c=this.getAttribute("tangent").array,u=[],l=[];for(let P=0;P<s;P++)u[P]=new k,l[P]=new k;let T=new k,h=new k,C=new k,b=new ht,E=new ht,g=new ht,p=new k,A=new k;function m(P,R,M){T.fromArray(n,P*3),h.fromArray(n,R*3),C.fromArray(n,M*3),b.fromArray(r,P*2),E.fromArray(r,R*2),g.fromArray(r,M*2),h.sub(T),C.sub(T),E.sub(b),g.sub(b);let V=1/(E.x*g.y-g.x*E.y);isFinite(V)&&(p.copy(h).multiplyScalar(g.y).addScaledVector(C,-E.y).multiplyScalar(V),A.copy(C).multiplyScalar(E.x).addScaledVector(h,-g.x).multiplyScalar(V),u[P].add(p),u[R].add(p),u[M].add(p),l[P].add(A),l[R].add(A),l[M].add(A))}let f=this.groups;f.length===0&&(f=[{start:0,count:o.length}]);for(let P=0,R=f.length;P<R;++P){let M=f[P],V=M.start,x=M.count;for(let D=V,W=V+x;D<W;D+=3)m(o[D+0],o[D+1],o[D+2])}let _=new k,v=new k,y=new k,S=new k;function L(P){y.fromArray(i,P*3),S.copy(y);let R=u[P];_.copy(R),_.sub(y.multiplyScalar(y.dot(R))).normalize(),v.crossVectors(S,R);let V=v.dot(l[P])<0?-1:1;c[P*4]=_.x,c[P*4+1]=_.y,c[P*4+2]=_.z,c[P*4+3]=V}for(let P=0,R=f.length;P<R;++P){let M=f[P],V=M.start,x=M.count;for(let D=V,W=V+x;D<W;D+=3)L(o[D+0]),L(o[D+1]),L(o[D+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let o=this.getAttribute("normal");if(o===void 0)o=new ha(new Float32Array(t.count*3),3),this.setAttribute("normal",o);else for(let h=0,C=o.count;h<C;h++)o.setXYZ(h,0,0,0);let n=new k,i=new k,r=new k,s=new k,c=new k,u=new k,l=new k,T=new k;if(e)for(let h=0,C=e.count;h<C;h+=3){let b=e.getX(h+0),E=e.getX(h+1),g=e.getX(h+2);n.fromBufferAttribute(t,b),i.fromBufferAttribute(t,E),r.fromBufferAttribute(t,g),l.subVectors(r,i),T.subVectors(n,i),l.cross(T),s.fromBufferAttribute(o,b),c.fromBufferAttribute(o,E),u.fromBufferAttribute(o,g),s.add(l),c.add(l),u.add(l),o.setXYZ(b,s.x,s.y,s.z),o.setXYZ(E,c.x,c.y,c.z),o.setXYZ(g,u.x,u.y,u.z)}else for(let h=0,C=t.count;h<C;h+=3)n.fromBufferAttribute(t,h+0),i.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),l.subVectors(r,i),T.subVectors(n,i),l.cross(T),o.setXYZ(h+0,l.x,l.y,l.z),o.setXYZ(h+1,l.x,l.y,l.z),o.setXYZ(h+2,l.x,l.y,l.z);this.normalizeNormals(),o.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,o=e.count;t<o;t++)Ao.fromBufferAttribute(e,t),Ao.normalize(),e.setXYZ(t,Ao.x,Ao.y,Ao.z)}toNonIndexed(){function e(s,c){let u=s.array,l=s.itemSize,T=s.normalized,h=new u.constructor(c.length*l),C=0,b=0;for(let E=0,g=c.length;E<g;E++){s.isInterleavedBufferAttribute?C=c[E]*s.data.stride+s.offset:C=c[E]*l;for(let p=0;p<l;p++)h[b++]=u[C++]}return new ha(h,l,T)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new a,o=this.index.array,n=this.attributes;for(let s in n){let c=n[s],u=e(c,o);t.setAttribute(s,u)}let i=this.morphAttributes;for(let s in i){let c=[],u=i[s];for(let l=0,T=u.length;l<T;l++){let h=u[l],C=e(h,o);c.push(C)}t.morphAttributes[s]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let s=0,c=r.length;s<c;s++){let u=r[s];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let o=this.attributes;for(let c in o){let u=o[c];e.data.attributes[c]=u.toJSON(e.data)}let n={},i=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],l=[];for(let T=0,h=u.length;T<h;T++){let C=u[T];l.push(C.toJSON(e.data))}l.length>0&&(n[c]=l,i=!0)}i&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere={center:s.center.toArray(),radius:s.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let o=e.index;o!==null&&this.setIndex(o.clone(t));let n=e.attributes;for(let u in n){let l=n[u];this.setAttribute(u,l.clone(t))}let i=e.morphAttributes;for(let u in i){let l=[],T=i[u];for(let h=0,C=T.length;h<C;h++)l.push(T[h].clone(t));this.morphAttributes[u]=l}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let u=0,l=r.length;u<l;u++){let T=r[u];this.addGroup(T.start,T.count,T.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mf=new Gt,Pi=new K0,Ul=new To,pf=new k,Xr=new k,$r=new k,Yr=new k,Ju=new k,Wl=new k,jl=new ht,Xl=new ht,$l=new ht,ff=new k,hf=new k,bf=new k,Yl=new k,Zl=new k,Jt=class extends ya{constructor(e=new ra,t=new Za){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,o=Object.keys(t);if(o.length>0){let n=t[o[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let s=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}getVertexPosition(e,t){let o=this.geometry,n=o.attributes.position,i=o.morphAttributes.position,r=o.morphTargetsRelative;t.fromBufferAttribute(n,e);let s=this.morphTargetInfluences;if(i&&s){Wl.set(0,0,0);for(let c=0,u=i.length;c<u;c++){let l=s[c],T=i[c];l!==0&&(Ju.fromBufferAttribute(T,e),r?Wl.addScaledVector(Ju,l):Wl.addScaledVector(Ju.sub(t),l))}t.add(Wl)}return t}raycast(e,t){let o=this.geometry,n=this.material,i=this.matrixWorld;n!==void 0&&(o.boundingSphere===null&&o.computeBoundingSphere(),Ul.copy(o.boundingSphere),Ul.applyMatrix4(i),Pi.copy(e.ray).recast(e.near),!(Ul.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Ul,pf)===null||Pi.origin.distanceToSquared(pf)>(e.far-e.near)**2))&&(mf.copy(i).invert(),Pi.copy(e.ray).applyMatrix4(mf),!(o.boundingBox!==null&&Pi.intersectsBox(o.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,o){let n,i=this.geometry,r=this.material,s=i.index,c=i.attributes.position,u=i.attributes.uv,l=i.attributes.uv1,T=i.attributes.normal,h=i.groups,C=i.drawRange;if(s!==null)if(Array.isArray(r))for(let b=0,E=h.length;b<E;b++){let g=h[b],p=r[g.materialIndex],A=Math.max(g.start,C.start),m=Math.min(s.count,Math.min(g.start+g.count,C.start+C.count));for(let f=A,_=m;f<_;f+=3){let v=s.getX(f),y=s.getX(f+1),S=s.getX(f+2);n=Kl(this,p,e,o,u,l,T,v,y,S),n&&(n.faceIndex=Math.floor(f/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{let b=Math.max(0,C.start),E=Math.min(s.count,C.start+C.count);for(let g=b,p=E;g<p;g+=3){let A=s.getX(g),m=s.getX(g+1),f=s.getX(g+2);n=Kl(this,r,e,o,u,l,T,A,m,f),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}else if(c!==void 0)if(Array.isArray(r))for(let b=0,E=h.length;b<E;b++){let g=h[b],p=r[g.materialIndex],A=Math.max(g.start,C.start),m=Math.min(c.count,Math.min(g.start+g.count,C.start+C.count));for(let f=A,_=m;f<_;f+=3){let v=f,y=f+1,S=f+2;n=Kl(this,p,e,o,u,l,T,v,y,S),n&&(n.faceIndex=Math.floor(f/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{let b=Math.max(0,C.start),E=Math.min(c.count,C.start+C.count);for(let g=b,p=E;g<p;g+=3){let A=g,m=g+1,f=g+2;n=Kl(this,r,e,o,u,l,T,A,m,f),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}}};function S4(a,e,t,o,n,i,r,s){let c;if(e.side===Po?c=o.intersectTriangle(r,i,n,!0,s):c=o.intersectTriangle(n,i,r,e.side===Mn,s),c===null)return null;Zl.copy(s),Zl.applyMatrix4(a.matrixWorld);let u=t.ray.origin.distanceTo(Zl);return u<t.near||u>t.far?null:{distance:u,point:Zl.clone(),object:a}}function Kl(a,e,t,o,n,i,r,s,c,u){a.getVertexPosition(s,Xr),a.getVertexPosition(c,$r),a.getVertexPosition(u,Yr);let l=S4(a,e,t,o,Xr,$r,Yr,Yl);if(l){n&&(jl.fromBufferAttribute(n,s),Xl.fromBufferAttribute(n,c),$l.fromBufferAttribute(n,u),l.uv=yn.getInterpolation(Yl,Xr,$r,Yr,jl,Xl,$l,new ht)),i&&(jl.fromBufferAttribute(i,s),Xl.fromBufferAttribute(i,c),$l.fromBufferAttribute(i,u),l.uv1=yn.getInterpolation(Yl,Xr,$r,Yr,jl,Xl,$l,new ht),l.uv2=l.uv1),r&&(ff.fromBufferAttribute(r,s),hf.fromBufferAttribute(r,c),bf.fromBufferAttribute(r,u),l.normal=yn.getInterpolation(Yl,Xr,$r,Yr,ff,hf,bf,new k),l.normal.dot(o.direction)>0&&l.normal.multiplyScalar(-1));let T={a:s,b:c,c:u,normal:new k,materialIndex:0};yn.getNormal(Xr,$r,Yr,T.normal),l.face=T}return l}var Ua=class a extends ra{constructor(e=1,t=1,o=1,n=1,i=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:o,widthSegments:n,heightSegments:i,depthSegments:r};let s=this;n=Math.floor(n),i=Math.floor(i),r=Math.floor(r);let c=[],u=[],l=[],T=[],h=0,C=0;b("z","y","x",-1,-1,o,t,e,r,i,0),b("z","y","x",1,-1,o,t,-e,r,i,1),b("x","z","y",1,1,e,o,t,n,r,2),b("x","z","y",1,-1,e,o,-t,n,r,3),b("x","y","z",1,-1,e,t,o,n,i,4),b("x","y","z",-1,-1,e,t,-o,n,i,5),this.setIndex(c),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(T,2));function b(E,g,p,A,m,f,_,v,y,S,L){let P=f/y,R=_/S,M=f/2,V=_/2,x=v/2,D=y+1,W=S+1,ee=0,j=0,ie=new k;for(let B=0;B<W;B++){let U=B*R-V;for(let Q=0;Q<D;Q++){let J=Q*P-M;ie[E]=J*A,ie[g]=U*m,ie[p]=x,u.push(ie.x,ie.y,ie.z),ie[E]=0,ie[g]=0,ie[p]=v>0?1:-1,l.push(ie.x,ie.y,ie.z),T.push(Q/y),T.push(1-B/S),ee+=1}}for(let B=0;B<S;B++)for(let U=0;U<y;U++){let Q=h+U+D*B,J=h+U+D*(B+1),oe=h+(U+1)+D*(B+1),le=h+(U+1)+D*B;c.push(Q,J,le),c.push(J,oe,le),j+=6}s.addGroup(C,j,L),C+=j,h+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function hs(a){let e={};for(let t in a){e[t]={};for(let o in a[t]){let n=a[t][o];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][o]=null):e[t][o]=n.clone():Array.isArray(n)?e[t][o]=n.slice():e[t][o]=n}}return e}function jo(a){let e={};for(let t=0;t<a.length;t++){let o=hs(a[t]);for(let n in o)e[n]=o[n]}return e}function P4(a){let e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function O5(a){return a.getRenderTarget()===null?a.outputColorSpace:Pa.workingColorSpace}var B5={clone:hs,merge:jo},L4=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M4=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qo=class extends Co{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=L4,this.fragmentShader=M4,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hs(e.uniforms),this.uniformsGroups=P4(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:"m4",value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let o={};for(let n in this.extensions)this.extensions[n]===!0&&(o[n]=!0);return Object.keys(o).length>0&&(t.extensions=o),t}},bs=class extends ya{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=O0}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ao=class extends bs{constructor(e=50,t=1,o=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=o,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ki*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(ki*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,o,n,i,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=o,this.view.offsetY=n,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ki*.5*this.fov)/this.zoom,o=2*t,n=this.aspect*o,i=-.5*n,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,u=r.fullHeight;i+=r.offsetX*n/c,t-=r.offsetY*o/u,n*=r.width/c,o*=r.height/u}let s=this.filmOffset;s!==0&&(i+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+n,t,t-o,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zr=-90,Kr=1,Bd=class extends ya{constructor(e,t,o){super(),this.type="CubeCamera",this.renderTarget=o,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ao(Zr,Kr,e,t);n.layers=this.layers,this.add(n);let i=new ao(Zr,Kr,e,t);i.layers=this.layers,this.add(i);let r=new ao(Zr,Kr,e,t);r.layers=this.layers,this.add(r);let s=new ao(Zr,Kr,e,t);s.layers=this.layers,this.add(s);let c=new ao(Zr,Kr,e,t);c.layers=this.layers,this.add(c);let u=new ao(Zr,Kr,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[o,n,i,r,s,c]=t;for(let u of t)this.remove(u);if(e===O0)o.up.set(0,1,0),o.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===us)o.up.set(0,-1,0),o.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:o,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,r,s,c,u,l]=this.children,T=e.getRenderTarget(),h=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let E=o.texture.generateMipmaps;o.texture.generateMipmaps=!1,e.setRenderTarget(o,0,n),e.render(t,i),e.setRenderTarget(o,1,n),e.render(t,r),e.setRenderTarget(o,2,n),e.render(t,s),e.setRenderTarget(o,3,n),e.render(t,c),e.setRenderTarget(o,4,n),e.render(t,u),o.texture.generateMipmaps=E,e.setRenderTarget(o,5,n),e.render(t,l),e.setRenderTarget(T,h,C),e.xr.enabled=b,o.texture.needsPMREMUpdate=!0}},Ui=class extends lo{constructor(e,t,o,n,i,r,s,c,u,l){e=e!==void 0?e:[],t=t!==void 0?t:xn,super(e,t,o,n,i,r,s,c,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fd=class extends m0{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let o={width:e,height:e,depth:1},n=[o,o,o,o,o,o];t.encoding!==void 0&&(fc("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Jn?fa:c0),this.texture=new Ui(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:to}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let o={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new Ua(5,5,5),i=new qo({name:"CubemapFromEquirect",uniforms:hs(o.uniforms),vertexShader:o.vertexShader,fragmentShader:o.fragmentShader,side:Po,blending:vn});i.uniforms.tEquirect.value=t;let r=new Jt(n,i),s=t.minFilter;return t.minFilter===Qn&&(t.minFilter=to),new Bd(1,10,this).update(e,r),t.minFilter=s,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,o,n){let i=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,o,n);e.setRenderTarget(i)}},qu=new k,x4=new k,I4=new ma,C0=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,o,n){return this.normal.set(e,t,o),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,o){let n=qu.subVectors(o,t).cross(x4.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let o=e.delta(qu),n=this.normal.dot(o);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/n;return i<0||i>1?null:t.copy(e.start).addScaledVector(o,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),o=this.distanceToPoint(e.end);return t<0&&o>0||o<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let o=t||I4.getNormalMatrix(e),n=this.coplanarPoint(qu).applyMatrix4(e),i=this.normal.applyMatrix3(o).normalize();return this.constant=-n.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Li=new To,Jl=new k,Wi=class{constructor(e=new C0,t=new C0,o=new C0,n=new C0,i=new C0,r=new C0){this.planes=[e,t,o,n,i,r]}set(e,t,o,n,i,r){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(o),s[3].copy(n),s[4].copy(i),s[5].copy(r),this}copy(e){let t=this.planes;for(let o=0;o<6;o++)t[o].copy(e.planes[o]);return this}setFromProjectionMatrix(e,t=O0){let o=this.planes,n=e.elements,i=n[0],r=n[1],s=n[2],c=n[3],u=n[4],l=n[5],T=n[6],h=n[7],C=n[8],b=n[9],E=n[10],g=n[11],p=n[12],A=n[13],m=n[14],f=n[15];if(o[0].setComponents(c-i,h-u,g-C,f-p).normalize(),o[1].setComponents(c+i,h+u,g+C,f+p).normalize(),o[2].setComponents(c+r,h+l,g+b,f+A).normalize(),o[3].setComponents(c-r,h-l,g-b,f-A).normalize(),o[4].setComponents(c-s,h-T,g-E,f-m).normalize(),t===O0)o[5].setComponents(c+s,h+T,g+E,f+m).normalize();else if(t===us)o[5].setComponents(s,T,E,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){return Li.center.set(0,0,0),Li.radius=.7071067811865476,Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){let t=this.planes,o=e.center,n=-e.radius;for(let i=0;i<6;i++)if(t[i].distanceToPoint(o)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let o=0;o<6;o++){let n=t[o];if(Jl.x=n.normal.x>0?e.max.x:e.min.x,Jl.y=n.normal.y>0?e.max.y:e.min.y,Jl.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Jl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let o=0;o<6;o++)if(t[o].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function F5(){let a=null,e=!1,t=null,o=null;function n(i,r){t(i,r),o=a.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(o=a.requestAnimationFrame(n),e=!0)},stop:function(){a.cancelAnimationFrame(o),e=!1},setAnimationLoop:function(i){t=i},setContext:function(i){a=i}}}function R4(a,e){let t=e.isWebGL2,o=new WeakMap;function n(u,l){let T=u.array,h=u.usage,C=T.byteLength,b=a.createBuffer();a.bindBuffer(l,b),a.bufferData(l,T,h),u.onUploadCallback();let E;if(T instanceof Float32Array)E=a.FLOAT;else if(T instanceof Uint16Array)if(u.isFloat16BufferAttribute)if(t)E=a.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else E=a.UNSIGNED_SHORT;else if(T instanceof Int16Array)E=a.SHORT;else if(T instanceof Uint32Array)E=a.UNSIGNED_INT;else if(T instanceof Int32Array)E=a.INT;else if(T instanceof Int8Array)E=a.BYTE;else if(T instanceof Uint8Array)E=a.UNSIGNED_BYTE;else if(T instanceof Uint8ClampedArray)E=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+T);return{buffer:b,type:E,bytesPerElement:T.BYTES_PER_ELEMENT,version:u.version,size:C}}function i(u,l,T){let h=l.array,C=l._updateRange,b=l.updateRanges;if(a.bindBuffer(T,u),C.count===-1&&b.length===0&&a.bufferSubData(T,0,h),b.length!==0){for(let E=0,g=b.length;E<g;E++){let p=b[E];t?a.bufferSubData(T,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count):a.bufferSubData(T,p.start*h.BYTES_PER_ELEMENT,h.subarray(p.start,p.start+p.count))}l.clearUpdateRanges()}C.count!==-1&&(t?a.bufferSubData(T,C.offset*h.BYTES_PER_ELEMENT,h,C.offset,C.count):a.bufferSubData(T,C.offset*h.BYTES_PER_ELEMENT,h.subarray(C.offset,C.offset+C.count)),C.count=-1),l.onUploadCallback()}function r(u){return u.isInterleavedBufferAttribute&&(u=u.data),o.get(u)}function s(u){u.isInterleavedBufferAttribute&&(u=u.data);let l=o.get(u);l&&(a.deleteBuffer(l.buffer),o.delete(u))}function c(u,l){if(u.isGLBufferAttribute){let h=o.get(u);(!h||h.version<u.version)&&o.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}u.isInterleavedBufferAttribute&&(u=u.data);let T=o.get(u);if(T===void 0)o.set(u,n(u,l));else if(T.version<u.version){if(T.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(T.buffer,u,l),T.version=u.version}}return{get:r,remove:s,update:c}}var Ho=class a extends ra{constructor(e=1,t=1,o=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:o,heightSegments:n};let i=e/2,r=t/2,s=Math.floor(o),c=Math.floor(n),u=s+1,l=c+1,T=e/s,h=t/c,C=[],b=[],E=[],g=[];for(let p=0;p<l;p++){let A=p*h-r;for(let m=0;m<u;m++){let f=m*T-i;b.push(f,-A,0),E.push(0,0,1),g.push(m/s),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let A=0;A<s;A++){let m=A+u*p,f=A+u*(p+1),_=A+1+u*(p+1),v=A+1+u*p;C.push(m,f,v),C.push(f,_,v)}this.setIndex(C),this.setAttribute("position",new Ut(b,3)),this.setAttribute("normal",new Ut(E,3)),this.setAttribute("uv",new Ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.widthSegments,e.heightSegments)}},D4=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w4=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,V4=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O4=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B4=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,F4=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H4=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,N4=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z4=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,k4=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,G4=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U4=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W4=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,j4=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,X4=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,$4=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,Y4=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z4=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K4=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J4=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,q4=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Q4=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,eA=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,tA=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,aA=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,oA=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,nA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cA="gl_FragColor = linearToOutputTexel( gl_FragColor );",lA=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,dA=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,uA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mA=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,pA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fA=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,hA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,AA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,EA=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,TA=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,CA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_A=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vA=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,SA=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,PA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,LA=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,MA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xA=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,IA=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,RA=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,DA=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,wA=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,VA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,OA=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,BA=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FA=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,HA=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,NA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,GA=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,UA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,WA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jA=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,XA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,$A=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,YA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,ZA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,KA=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,JA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,eE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,tE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,aE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,sE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,fE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,hE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,bE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,gE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,AE=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,EE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,TE=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,CE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_E=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vE=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,SE=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,PE=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,LE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ME=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,IE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,RE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,DE=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,VE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,HE=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,NE=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,zE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,kE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,GE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UE=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,WE=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,XE=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$E=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,YE=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ZE=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,KE=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,JE=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qE=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,QE=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tT=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,aT=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oT=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nT=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iT=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,rT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cT=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,lT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,la={alphahash_fragment:D4,alphahash_pars_fragment:w4,alphamap_fragment:V4,alphamap_pars_fragment:O4,alphatest_fragment:B4,alphatest_pars_fragment:F4,aomap_fragment:H4,aomap_pars_fragment:N4,batching_pars_vertex:z4,batching_vertex:k4,begin_vertex:G4,beginnormal_vertex:U4,bsdfs:W4,iridescence_fragment:j4,bumpmap_pars_fragment:X4,clipping_planes_fragment:$4,clipping_planes_pars_fragment:Y4,clipping_planes_pars_vertex:Z4,clipping_planes_vertex:K4,color_fragment:J4,color_pars_fragment:q4,color_pars_vertex:Q4,color_vertex:eA,common:tA,cube_uv_reflection_fragment:aA,defaultnormal_vertex:oA,displacementmap_pars_vertex:nA,displacementmap_vertex:iA,emissivemap_fragment:rA,emissivemap_pars_fragment:sA,colorspace_fragment:cA,colorspace_pars_fragment:lA,envmap_fragment:dA,envmap_common_pars_fragment:uA,envmap_pars_fragment:mA,envmap_pars_vertex:pA,envmap_physical_pars_fragment:SA,envmap_vertex:fA,fog_vertex:hA,fog_pars_vertex:bA,fog_fragment:gA,fog_pars_fragment:AA,gradientmap_pars_fragment:EA,lightmap_fragment:TA,lightmap_pars_fragment:CA,lights_lambert_fragment:yA,lights_lambert_pars_fragment:_A,lights_pars_begin:vA,lights_toon_fragment:PA,lights_toon_pars_fragment:LA,lights_phong_fragment:MA,lights_phong_pars_fragment:xA,lights_physical_fragment:IA,lights_physical_pars_fragment:RA,lights_fragment_begin:DA,lights_fragment_maps:wA,lights_fragment_end:VA,logdepthbuf_fragment:OA,logdepthbuf_pars_fragment:BA,logdepthbuf_pars_vertex:FA,logdepthbuf_vertex:HA,map_fragment:NA,map_pars_fragment:zA,map_particle_fragment:kA,map_particle_pars_fragment:GA,metalnessmap_fragment:UA,metalnessmap_pars_fragment:WA,morphcolor_vertex:jA,morphnormal_vertex:XA,morphtarget_pars_vertex:$A,morphtarget_vertex:YA,normal_fragment_begin:ZA,normal_fragment_maps:KA,normal_pars_fragment:JA,normal_pars_vertex:qA,normal_vertex:QA,normalmap_pars_fragment:eE,clearcoat_normal_fragment_begin:tE,clearcoat_normal_fragment_maps:aE,clearcoat_pars_fragment:oE,iridescence_pars_fragment:nE,opaque_fragment:iE,packing:rE,premultiplied_alpha_fragment:sE,project_vertex:cE,dithering_fragment:lE,dithering_pars_fragment:dE,roughnessmap_fragment:uE,roughnessmap_pars_fragment:mE,shadowmap_pars_fragment:pE,shadowmap_pars_vertex:fE,shadowmap_vertex:hE,shadowmask_pars_fragment:bE,skinbase_vertex:gE,skinning_pars_vertex:AE,skinning_vertex:EE,skinnormal_vertex:TE,specularmap_fragment:CE,specularmap_pars_fragment:yE,tonemapping_fragment:_E,tonemapping_pars_fragment:vE,transmission_fragment:SE,transmission_pars_fragment:PE,uv_pars_fragment:LE,uv_pars_vertex:ME,uv_vertex:xE,worldpos_vertex:IE,background_vert:RE,background_frag:DE,backgroundCube_vert:wE,backgroundCube_frag:VE,cube_vert:OE,cube_frag:BE,depth_vert:FE,depth_frag:HE,distanceRGBA_vert:NE,distanceRGBA_frag:zE,equirect_vert:kE,equirect_frag:GE,linedashed_vert:UE,linedashed_frag:WE,meshbasic_vert:jE,meshbasic_frag:XE,meshlambert_vert:$E,meshlambert_frag:YE,meshmatcap_vert:ZE,meshmatcap_frag:KE,meshnormal_vert:JE,meshnormal_frag:qE,meshphong_vert:QE,meshphong_frag:eT,meshphysical_vert:tT,meshphysical_frag:aT,meshtoon_vert:oT,meshtoon_frag:nT,points_vert:iT,points_frag:rT,shadow_vert:sT,shadow_frag:cT,sprite_vert:lT,sprite_frag:dT},Ot={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ma},alphaMap:{value:null},alphaMapTransform:{value:new ma},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ma}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ma}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ma}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ma},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ma},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ma},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ma}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ma}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ma}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ma},alphaTest:{value:0},uvTransform:{value:new ma}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ma},alphaMap:{value:null},alphaMapTransform:{value:new ma},alphaTest:{value:0}}},w0={basic:{uniforms:jo([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:la.meshbasic_vert,fragmentShader:la.meshbasic_frag},lambert:{uniforms:jo([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Bt(0)}}]),vertexShader:la.meshlambert_vert,fragmentShader:la.meshlambert_frag},phong:{uniforms:jo([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:la.meshphong_vert,fragmentShader:la.meshphong_frag},standard:{uniforms:jo([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:la.meshphysical_vert,fragmentShader:la.meshphysical_frag},toon:{uniforms:jo([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Bt(0)}}]),vertexShader:la.meshtoon_vert,fragmentShader:la.meshtoon_frag},matcap:{uniforms:jo([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:la.meshmatcap_vert,fragmentShader:la.meshmatcap_frag},points:{uniforms:jo([Ot.points,Ot.fog]),vertexShader:la.points_vert,fragmentShader:la.points_frag},dashed:{uniforms:jo([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:la.linedashed_vert,fragmentShader:la.linedashed_frag},depth:{uniforms:jo([Ot.common,Ot.displacementmap]),vertexShader:la.depth_vert,fragmentShader:la.depth_frag},normal:{uniforms:jo([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:la.meshnormal_vert,fragmentShader:la.meshnormal_frag},sprite:{uniforms:jo([Ot.sprite,Ot.fog]),vertexShader:la.sprite_vert,fragmentShader:la.sprite_frag},background:{uniforms:{uvTransform:{value:new ma},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:la.background_vert,fragmentShader:la.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:la.backgroundCube_vert,fragmentShader:la.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:la.cube_vert,fragmentShader:la.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:la.equirect_vert,fragmentShader:la.equirect_frag},distanceRGBA:{uniforms:jo([Ot.common,Ot.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:la.distanceRGBA_vert,fragmentShader:la.distanceRGBA_frag},shadow:{uniforms:jo([Ot.lights,Ot.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:la.shadow_vert,fragmentShader:la.shadow_frag}};w0.physical={uniforms:jo([w0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ma},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ma},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ma},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ma},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ma},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ma},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ma},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ma},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ma},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ma},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ma},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ma}}]),vertexShader:la.meshphysical_vert,fragmentShader:la.meshphysical_frag};var ql={r:0,b:0,g:0};function uT(a,e,t,o,n,i,r){let s=new Bt(0),c=i===!0?0:1,u,l,T=null,h=0,C=null;function b(g,p){let A=!1,m=p.isScene===!0?p.background:null;m&&m.isTexture&&(m=(p.backgroundBlurriness>0?t:e).get(m)),m===null?E(s,c):m&&m.isColor&&(E(m,1),A=!0);let f=a.xr.getEnvironmentBlendMode();f==="additive"?o.buffers.color.setClear(0,0,0,1,r):f==="alpha-blend"&&o.buffers.color.setClear(0,0,0,0,r),(a.autoClear||A)&&a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil),m&&(m.isCubeTexture||m.mapping===ws)?(l===void 0&&(l=new Jt(new Ua(1,1,1),new qo({name:"BackgroundCubeMaterial",uniforms:hs(w0.backgroundCube.uniforms),vertexShader:w0.backgroundCube.vertexShader,fragmentShader:w0.backgroundCube.fragmentShader,side:Po,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,v,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=Pa.getTransfer(m.colorSpace)!==Ba,(T!==m||h!==m.version||C!==a.toneMapping)&&(l.material.needsUpdate=!0,T=m,h=m.version,C=a.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(u===void 0&&(u=new Jt(new Ho(2,2),new qo({name:"BackgroundMaterial",uniforms:hs(w0.background.uniforms),vertexShader:w0.background.vertexShader,fragmentShader:w0.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=m,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.toneMapped=Pa.getTransfer(m.colorSpace)!==Ba,m.matrixAutoUpdate===!0&&m.updateMatrix(),u.material.uniforms.uvTransform.value.copy(m.matrix),(T!==m||h!==m.version||C!==a.toneMapping)&&(u.material.needsUpdate=!0,T=m,h=m.version,C=a.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null))}function E(g,p){g.getRGB(ql,O5(a)),o.buffers.color.setClear(ql.r,ql.g,ql.b,p,r)}return{getClearColor:function(){return s},setClearColor:function(g,p=1){s.set(g),c=p,E(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,E(s,c)},render:b}}function mT(a,e,t,o){let n=a.getParameter(a.MAX_VERTEX_ATTRIBS),i=o.isWebGL2?null:e.get("OES_vertex_array_object"),r=o.isWebGL2||i!==null,s={},c=g(null),u=c,l=!1;function T(x,D,W,ee,j){let ie=!1;if(r){let B=E(ee,W,D);u!==B&&(u=B,C(u.object)),ie=p(x,ee,W,j),ie&&A(x,ee,W,j)}else{let B=D.wireframe===!0;(u.geometry!==ee.id||u.program!==W.id||u.wireframe!==B)&&(u.geometry=ee.id,u.program=W.id,u.wireframe=B,ie=!0)}j!==null&&t.update(j,a.ELEMENT_ARRAY_BUFFER),(ie||l)&&(l=!1,S(x,D,W,ee),j!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function h(){return o.isWebGL2?a.createVertexArray():i.createVertexArrayOES()}function C(x){return o.isWebGL2?a.bindVertexArray(x):i.bindVertexArrayOES(x)}function b(x){return o.isWebGL2?a.deleteVertexArray(x):i.deleteVertexArrayOES(x)}function E(x,D,W){let ee=W.wireframe===!0,j=s[x.id];j===void 0&&(j={},s[x.id]=j);let ie=j[D.id];ie===void 0&&(ie={},j[D.id]=ie);let B=ie[ee];return B===void 0&&(B=g(h()),ie[ee]=B),B}function g(x){let D=[],W=[],ee=[];for(let j=0;j<n;j++)D[j]=0,W[j]=0,ee[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:W,attributeDivisors:ee,object:x,attributes:{},index:null}}function p(x,D,W,ee){let j=u.attributes,ie=D.attributes,B=0,U=W.getAttributes();for(let Q in U)if(U[Q].location>=0){let oe=j[Q],le=ie[Q];if(le===void 0&&(Q==="instanceMatrix"&&x.instanceMatrix&&(le=x.instanceMatrix),Q==="instanceColor"&&x.instanceColor&&(le=x.instanceColor)),oe===void 0||oe.attribute!==le||le&&oe.data!==le.data)return!0;B++}return u.attributesNum!==B||u.index!==ee}function A(x,D,W,ee){let j={},ie=D.attributes,B=0,U=W.getAttributes();for(let Q in U)if(U[Q].location>=0){let oe=ie[Q];oe===void 0&&(Q==="instanceMatrix"&&x.instanceMatrix&&(oe=x.instanceMatrix),Q==="instanceColor"&&x.instanceColor&&(oe=x.instanceColor));let le={};le.attribute=oe,oe&&oe.data&&(le.data=oe.data),j[Q]=le,B++}u.attributes=j,u.attributesNum=B,u.index=ee}function m(){let x=u.newAttributes;for(let D=0,W=x.length;D<W;D++)x[D]=0}function f(x){_(x,0)}function _(x,D){let W=u.newAttributes,ee=u.enabledAttributes,j=u.attributeDivisors;W[x]=1,ee[x]===0&&(a.enableVertexAttribArray(x),ee[x]=1),j[x]!==D&&((o.isWebGL2?a:e.get("ANGLE_instanced_arrays"))[o.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](x,D),j[x]=D)}function v(){let x=u.newAttributes,D=u.enabledAttributes;for(let W=0,ee=D.length;W<ee;W++)D[W]!==x[W]&&(a.disableVertexAttribArray(W),D[W]=0)}function y(x,D,W,ee,j,ie,B){B===!0?a.vertexAttribIPointer(x,D,W,j,ie):a.vertexAttribPointer(x,D,W,ee,j,ie)}function S(x,D,W,ee){if(o.isWebGL2===!1&&(x.isInstancedMesh||ee.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;m();let j=ee.attributes,ie=W.getAttributes(),B=D.defaultAttributeValues;for(let U in ie){let Q=ie[U];if(Q.location>=0){let J=j[U];if(J===void 0&&(U==="instanceMatrix"&&x.instanceMatrix&&(J=x.instanceMatrix),U==="instanceColor"&&x.instanceColor&&(J=x.instanceColor)),J!==void 0){let oe=J.normalized,le=J.itemSize,Le=t.get(J);if(Le===void 0)continue;let Ae=Le.buffer,ge=Le.type,De=Le.bytesPerElement,we=o.isWebGL2===!0&&(ge===a.INT||ge===a.UNSIGNED_INT||J.gpuType===m2);if(J.isInterleavedBufferAttribute){let Fe=J.data,ue=Fe.stride,Ie=J.offset;if(Fe.isInstancedInterleavedBuffer){for(let Be=0;Be<Q.locationSize;Be++)_(Q.location+Be,Fe.meshPerAttribute);x.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=Fe.meshPerAttribute*Fe.count)}else for(let Be=0;Be<Q.locationSize;Be++)f(Q.location+Be);a.bindBuffer(a.ARRAY_BUFFER,Ae);for(let Be=0;Be<Q.locationSize;Be++)y(Q.location+Be,le/Q.locationSize,ge,oe,ue*De,(Ie+le/Q.locationSize*Be)*De,we)}else{if(J.isInstancedBufferAttribute){for(let Fe=0;Fe<Q.locationSize;Fe++)_(Q.location+Fe,J.meshPerAttribute);x.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Fe=0;Fe<Q.locationSize;Fe++)f(Q.location+Fe);a.bindBuffer(a.ARRAY_BUFFER,Ae);for(let Fe=0;Fe<Q.locationSize;Fe++)y(Q.location+Fe,le/Q.locationSize,ge,oe,le*De,le/Q.locationSize*Fe*De,we)}}else if(B!==void 0){let oe=B[U];if(oe!==void 0)switch(oe.length){case 2:a.vertexAttrib2fv(Q.location,oe);break;case 3:a.vertexAttrib3fv(Q.location,oe);break;case 4:a.vertexAttrib4fv(Q.location,oe);break;default:a.vertexAttrib1fv(Q.location,oe)}}}}v()}function L(){M();for(let x in s){let D=s[x];for(let W in D){let ee=D[W];for(let j in ee)b(ee[j].object),delete ee[j];delete D[W]}delete s[x]}}function P(x){if(s[x.id]===void 0)return;let D=s[x.id];for(let W in D){let ee=D[W];for(let j in ee)b(ee[j].object),delete ee[j];delete D[W]}delete s[x.id]}function R(x){for(let D in s){let W=s[D];if(W[x.id]===void 0)continue;let ee=W[x.id];for(let j in ee)b(ee[j].object),delete ee[j];delete W[x.id]}}function M(){V(),l=!0,u!==c&&(u=c,C(u.object))}function V(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:T,reset:M,resetDefaultState:V,dispose:L,releaseStatesOfGeometry:P,releaseStatesOfProgram:R,initAttributes:m,enableAttribute:f,disableUnusedAttributes:v}}function pT(a,e,t,o){let n=o.isWebGL2,i;function r(l){i=l}function s(l,T){a.drawArrays(i,l,T),t.update(T,i,1)}function c(l,T,h){if(h===0)return;let C,b;if(n)C=a,b="drawArraysInstanced";else if(C=e.get("ANGLE_instanced_arrays"),b="drawArraysInstancedANGLE",C===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}C[b](i,l,T,h),t.update(T,i,h)}function u(l,T,h){if(h===0)return;let C=e.get("WEBGL_multi_draw");if(C===null)for(let b=0;b<h;b++)this.render(l[b],T[b]);else{C.multiDrawArraysWEBGL(i,l,0,T,0,h);let b=0;for(let E=0;E<h;E++)b+=T[E];t.update(b,i,1)}}this.setMode=r,this.render=s,this.renderInstances=c,this.renderMultiDraw=u}function fT(a,e,t){let o;function n(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");o=a.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function i(y){if(y==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let r=typeof WebGL2RenderingContext<"u"&&a.constructor.name==="WebGL2RenderingContext",s=t.precision!==void 0?t.precision:"highp",c=i(s);c!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",c,"instead."),s=c);let u=r||e.has("WEBGL_draw_buffers"),l=t.logarithmicDepthBuffer===!0,T=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),h=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=a.getParameter(a.MAX_TEXTURE_SIZE),b=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),E=a.getParameter(a.MAX_VERTEX_ATTRIBS),g=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),p=a.getParameter(a.MAX_VARYING_VECTORS),A=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),m=h>0,f=r||e.has("OES_texture_float"),_=m&&f,v=r?a.getParameter(a.MAX_SAMPLES):0;return{isWebGL2:r,drawBuffers:u,getMaxAnisotropy:n,getMaxPrecision:i,precision:s,logarithmicDepthBuffer:l,maxTextures:T,maxVertexTextures:h,maxTextureSize:C,maxCubemapSize:b,maxAttributes:E,maxVertexUniforms:g,maxVaryings:p,maxFragmentUniforms:A,vertexTextures:m,floatFragmentTextures:f,floatVertexTextures:_,maxSamples:v}}function hT(a){let e=this,t=null,o=0,n=!1,i=!1,r=new C0,s=new ma,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(T,h){let C=T.length!==0||h||o!==0||n;return n=h,o=T.length,C},this.beginShadows=function(){i=!0,l(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(T,h){t=l(T,h,0)},this.setState=function(T,h,C){let b=T.clippingPlanes,E=T.clipIntersection,g=T.clipShadows,p=a.get(T);if(!n||b===null||b.length===0||i&&!g)i?l(null):u();else{let A=i?0:o,m=A*4,f=p.clippingState||null;c.value=f,f=l(b,h,m,C);for(let _=0;_!==m;++_)f[_]=t[_];p.clippingState=f,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=A}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=o>0),e.numPlanes=o,e.numIntersection=0}function l(T,h,C,b){let E=T!==null?T.length:0,g=null;if(E!==0){if(g=c.value,b!==!0||g===null){let p=C+E*4,A=h.matrixWorldInverse;s.getNormalMatrix(A),(g===null||g.length<p)&&(g=new Float32Array(p));for(let m=0,f=C;m!==E;++m,f+=4)r.copy(T[m]).applyMatrix4(A,s),r.normal.toArray(g,f),g[f+3]=r.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,g}}function bT(a){let e=new WeakMap;function t(r,s){return s===Ec?r.mapping=xn:s===Tc&&(r.mapping=qn),r}function o(r){if(r&&r.isTexture){let s=r.mapping;if(s===Ec||s===Tc)if(e.has(r)){let c=e.get(r).texture;return t(c,r.mapping)}else{let c=r.image;if(c&&c.height>0){let u=new Fd(c.height/2);return u.fromEquirectangularTexture(a,r),e.set(r,u),r.addEventListener("dispose",n),t(u.texture,r.mapping)}else return null}}return r}function n(r){let s=r.target;s.removeEventListener("dispose",n);let c=e.get(s);c!==void 0&&(e.delete(s),c.dispose())}function i(){e=new WeakMap}return{get:o,dispose:i}}var gs=class extends bs{constructor(e=-1,t=1,o=1,n=-1,i=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=o,this.bottom=n,this.near=i,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,o,n,i,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=o,this.view.offsetY=n,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),o=(this.right+this.left)/2,n=(this.top+this.bottom)/2,i=o-e,r=o+e,s=n+t,c=n-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=u*this.view.offsetX,r=i+u*this.view.width,s-=l*this.view.offsetY,c=s-l*this.view.height}this.projectionMatrix.makeOrthographic(i,r,s,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},is=4,gf=[.125,.215,.35,.446,.526,.582],Bi=20,Qu=new gs,Af=new Bt,em=null,tm=0,am=0,Oi=(1+Math.sqrt(5))/2,Jr=1/Oi,Ef=[new k(1,1,1),new k(-1,1,1),new k(1,1,-1),new k(-1,1,-1),new k(0,Oi,Jr),new k(0,Oi,-Jr),new k(Jr,0,Oi),new k(-Jr,0,Oi),new k(Oi,Jr,0),new k(-Oi,Jr,0)],Vc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,o=.1,n=100){em=this._renderer.getRenderTarget(),tm=this._renderer.getActiveCubeFace(),am=this._renderer.getActiveMipmapLevel(),this._setSize(256);let i=this._allocateTargets();return i.depthBuffer=!0,this._sceneToCubeUV(e,o,n,i),t>0&&this._blur(i,0,0,t),this._applyPMREM(i),this._cleanup(i),i}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(em,tm,am),e.scissorTest=!1,Ql(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xn||e.mapping===qn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),em=this._renderer.getRenderTarget(),tm=this._renderer.getActiveCubeFace(),am=this._renderer.getActiveMipmapLevel();let o=t||this._allocateTargets();return this._textureToCubeUV(e,o),this._applyPMREM(o),this._cleanup(o),o}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,o={magFilter:to,minFilter:to,generateMipmaps:!1,type:ds,format:Ko,colorSpace:Z0,depthBuffer:!1},n=Tf(e,t,o);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tf(e,t,o);let{_lodMax:i}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gT(i)),this._blurMaterial=AT(i,e,t)}return n}_compileMaterial(e){let t=new Jt(this._lodPlanes[0],e);this._renderer.compile(t,Qu)}_sceneToCubeUV(e,t,o,n){let s=new ao(90,1,t,o),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],l=this._renderer,T=l.autoClear,h=l.toneMapping;l.getClearColor(Af),l.toneMapping=Sn,l.autoClear=!1;let C=new Za({name:"PMREM.Background",side:Po,depthWrite:!1,depthTest:!1}),b=new Jt(new Ua,C),E=!1,g=e.background;g?g.isColor&&(C.color.copy(g),e.background=null,E=!0):(C.color.copy(Af),E=!0);for(let p=0;p<6;p++){let A=p%3;A===0?(s.up.set(0,c[p],0),s.lookAt(u[p],0,0)):A===1?(s.up.set(0,0,c[p]),s.lookAt(0,u[p],0)):(s.up.set(0,c[p],0),s.lookAt(0,0,u[p]));let m=this._cubeSize;Ql(n,A*m,p>2?m:0,m,m),l.setRenderTarget(n),E&&l.render(b,s),l.render(e,s)}b.geometry.dispose(),b.material.dispose(),l.toneMapping=h,l.autoClear=T,e.background=g}_textureToCubeUV(e,t){let o=this._renderer,n=e.mapping===xn||e.mapping===qn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cf());let i=n?this._cubemapMaterial:this._equirectMaterial,r=new Jt(this._lodPlanes[0],i),s=i.uniforms;s.envMap.value=e;let c=this._cubeSize;Ql(t,0,0,3*c,2*c),o.setRenderTarget(t),o.render(r,Qu)}_applyPMREM(e){let t=this._renderer,o=t.autoClear;t.autoClear=!1;for(let n=1;n<this._lodPlanes.length;n++){let i=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),r=Ef[(n-1)%Ef.length];this._blur(e,n-1,n,i,r)}t.autoClear=o}_blur(e,t,o,n,i){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,o,n,"latitudinal",i),this._halfBlur(r,e,o,o,n,"longitudinal",i)}_halfBlur(e,t,o,n,i,r,s){let c=this._renderer,u=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,T=new Jt(this._lodPlanes[n],u),h=u.uniforms,C=this._sizeLods[o]-1,b=isFinite(i)?Math.PI/(2*C):2*Math.PI/(2*Bi-1),E=i/b,g=isFinite(i)?1+Math.floor(l*E):Bi;g>Bi&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Bi}`);let p=[],A=0;for(let y=0;y<Bi;++y){let S=y/E,L=Math.exp(-S*S/2);p.push(L),y===0?A+=L:y<g&&(A+=2*L)}for(let y=0;y<p.length;y++)p[y]=p[y]/A;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=r==="latitudinal",s&&(h.poleAxis.value=s);let{_lodMax:m}=this;h.dTheta.value=b,h.mipInt.value=m-o;let f=this._sizeLods[n],_=3*f*(n>m-is?n-m+is:0),v=4*(this._cubeSize-f);Ql(t,_,v,3*f,2*f),c.setRenderTarget(t),c.render(T,Qu)}};function gT(a){let e=[],t=[],o=[],n=a,i=a-is+1+gf.length;for(let r=0;r<i;r++){let s=Math.pow(2,n);t.push(s);let c=1/s;r>a-is?c=gf[r-a+is-1]:r===0&&(c=0),o.push(c);let u=1/(s-2),l=-u,T=1+u,h=[l,l,T,l,T,T,l,l,T,T,l,T],C=6,b=6,E=3,g=2,p=1,A=new Float32Array(E*b*C),m=new Float32Array(g*b*C),f=new Float32Array(p*b*C);for(let v=0;v<C;v++){let y=v%3*2/3-1,S=v>2?0:-1,L=[y,S,0,y+2/3,S,0,y+2/3,S+1,0,y,S,0,y+2/3,S+1,0,y,S+1,0];A.set(L,E*b*v),m.set(h,g*b*v);let P=[v,v,v,v,v,v];f.set(P,p*b*v)}let _=new ra;_.setAttribute("position",new ha(A,E)),_.setAttribute("uv",new ha(m,g)),_.setAttribute("faceIndex",new ha(f,p)),e.push(_),n>is&&n--}return{lodPlanes:e,sizeLods:t,sigmas:o}}function Tf(a,e,t){let o=new m0(a,e,t);return o.texture.mapping=ws,o.texture.name="PMREM.cubeUv",o.scissorTest=!0,o}function Ql(a,e,t,o,n){a.viewport.set(e,t,o,n),a.scissor.set(e,t,o,n)}function AT(a,e,t){let o=new Float32Array(Bi),n=new k(0,1,0);return new qo({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:o},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:v2(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:vn,depthTest:!1,depthWrite:!1})}function Cf(){return new qo({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:v2(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:vn,depthTest:!1,depthWrite:!1})}function yf(){return new qo({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:v2(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vn,depthTest:!1,depthWrite:!1})}function v2(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ET(a){let e=new WeakMap,t=null;function o(s){if(s&&s.isTexture){let c=s.mapping,u=c===Ec||c===Tc,l=c===xn||c===qn;if(u||l)if(s.isRenderTargetTexture&&s.needsPMREMUpdate===!0){s.needsPMREMUpdate=!1;let T=e.get(s);return t===null&&(t=new Vc(a)),T=u?t.fromEquirectangular(s,T):t.fromCubemap(s,T),e.set(s,T),T.texture}else{if(e.has(s))return e.get(s).texture;{let T=s.image;if(u&&T&&T.height>0||l&&T&&n(T)){t===null&&(t=new Vc(a));let h=u?t.fromEquirectangular(s):t.fromCubemap(s);return e.set(s,h),s.addEventListener("dispose",i),h.texture}else return null}}}return s}function n(s){let c=0,u=6;for(let l=0;l<u;l++)s[l]!==void 0&&c++;return c===u}function i(s){let c=s.target;c.removeEventListener("dispose",i);let u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:o,dispose:r}}function TT(a){let e={};function t(o){if(e[o]!==void 0)return e[o];let n;switch(o){case"WEBGL_depth_texture":n=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=a.getExtension(o)}return e[o]=n,n}return{has:function(o){return t(o)!==null},init:function(o){o.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(o){let n=t(o);return n===null&&console.warn("THREE.WebGLRenderer: "+o+" extension not supported."),n}}}function CT(a,e,t,o){let n={},i=new WeakMap;function r(T){let h=T.target;h.index!==null&&e.remove(h.index);for(let b in h.attributes)e.remove(h.attributes[b]);for(let b in h.morphAttributes){let E=h.morphAttributes[b];for(let g=0,p=E.length;g<p;g++)e.remove(E[g])}h.removeEventListener("dispose",r),delete n[h.id];let C=i.get(h);C&&(e.remove(C),i.delete(h)),o.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function s(T,h){return n[h.id]===!0||(h.addEventListener("dispose",r),n[h.id]=!0,t.memory.geometries++),h}function c(T){let h=T.attributes;for(let b in h)e.update(h[b],a.ARRAY_BUFFER);let C=T.morphAttributes;for(let b in C){let E=C[b];for(let g=0,p=E.length;g<p;g++)e.update(E[g],a.ARRAY_BUFFER)}}function u(T){let h=[],C=T.index,b=T.attributes.position,E=0;if(C!==null){let A=C.array;E=C.version;for(let m=0,f=A.length;m<f;m+=3){let _=A[m+0],v=A[m+1],y=A[m+2];h.push(_,v,v,y,y,_)}}else if(b!==void 0){let A=b.array;E=b.version;for(let m=0,f=A.length/3-1;m<f;m+=3){let _=m+0,v=m+1,y=m+2;h.push(_,v,v,y,y,_)}}else return;let g=new(D5(h)?wc:Dc)(h,1);g.version=E;let p=i.get(T);p&&e.remove(p),i.set(T,g)}function l(T){let h=i.get(T);if(h){let C=T.index;C!==null&&h.version<C.version&&u(T)}else u(T);return i.get(T)}return{get:s,update:c,getWireframeAttribute:l}}function yT(a,e,t,o){let n=o.isWebGL2,i;function r(C){i=C}let s,c;function u(C){s=C.type,c=C.bytesPerElement}function l(C,b){a.drawElements(i,b,s,C*c),t.update(b,i,1)}function T(C,b,E){if(E===0)return;let g,p;if(n)g=a,p="drawElementsInstanced";else if(g=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[p](i,b,s,C*c,E),t.update(b,i,E)}function h(C,b,E){if(E===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<E;p++)this.render(C[p]/c,b[p]);else{g.multiDrawElementsWEBGL(i,b,0,s,C,0,E);let p=0;for(let A=0;A<E;A++)p+=b[A];t.update(p,i,1)}}this.setMode=r,this.setIndex=u,this.render=l,this.renderInstances=T,this.renderMultiDraw=h}function _T(a){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function o(i,r,s){switch(t.calls++,r){case a.TRIANGLES:t.triangles+=s*(i/3);break;case a.LINES:t.lines+=s*(i/2);break;case a.LINE_STRIP:t.lines+=s*(i-1);break;case a.LINE_LOOP:t.lines+=s*i;break;case a.POINTS:t.points+=s*i;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:o}}function vT(a,e){return a[0]-e[0]}function ST(a,e){return Math.abs(e[1])-Math.abs(a[1])}function PT(a,e,t){let o={},n=new Float32Array(8),i=new WeakMap,r=new La,s=[];for(let u=0;u<8;u++)s[u]=[u,0];function c(u,l,T){let h=u.morphTargetInfluences;if(e.isWebGL2===!0){let C=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,b=C!==void 0?C.length:0,E=i.get(l);if(E===void 0||E.count!==b){let x=function(){M.dispose(),i.delete(l),l.removeEventListener("dispose",x)};E!==void 0&&E.texture.dispose();let A=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,f=l.morphAttributes.color!==void 0,_=l.morphAttributes.position||[],v=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],S=0;A===!0&&(S=1),m===!0&&(S=2),f===!0&&(S=3);let L=l.attributes.position.count*S,P=1;L>e.maxTextureSize&&(P=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);let R=new Float32Array(L*P*4*b),M=new ps(R,L,P,b);M.type=V0,M.needsUpdate=!0;let V=S*4;for(let D=0;D<b;D++){let W=_[D],ee=v[D],j=y[D],ie=L*P*4*D;for(let B=0;B<W.count;B++){let U=B*V;A===!0&&(r.fromBufferAttribute(W,B),R[ie+U+0]=r.x,R[ie+U+1]=r.y,R[ie+U+2]=r.z,R[ie+U+3]=0),m===!0&&(r.fromBufferAttribute(ee,B),R[ie+U+4]=r.x,R[ie+U+5]=r.y,R[ie+U+6]=r.z,R[ie+U+7]=0),f===!0&&(r.fromBufferAttribute(j,B),R[ie+U+8]=r.x,R[ie+U+9]=r.y,R[ie+U+10]=r.z,R[ie+U+11]=j.itemSize===4?r.w:1)}}E={count:b,texture:M,size:new ht(L,P)},i.set(l,E),l.addEventListener("dispose",x)}let g=0;for(let A=0;A<h.length;A++)g+=h[A];let p=l.morphTargetsRelative?1:1-g;T.getUniforms().setValue(a,"morphTargetBaseInfluence",p),T.getUniforms().setValue(a,"morphTargetInfluences",h),T.getUniforms().setValue(a,"morphTargetsTexture",E.texture,t),T.getUniforms().setValue(a,"morphTargetsTextureSize",E.size)}else{let C=h===void 0?0:h.length,b=o[l.id];if(b===void 0||b.length!==C){b=[];for(let m=0;m<C;m++)b[m]=[m,0];o[l.id]=b}for(let m=0;m<C;m++){let f=b[m];f[0]=m,f[1]=h[m]}b.sort(ST);for(let m=0;m<8;m++)m<C&&b[m][1]?(s[m][0]=b[m][0],s[m][1]=b[m][1]):(s[m][0]=Number.MAX_SAFE_INTEGER,s[m][1]=0);s.sort(vT);let E=l.morphAttributes.position,g=l.morphAttributes.normal,p=0;for(let m=0;m<8;m++){let f=s[m],_=f[0],v=f[1];_!==Number.MAX_SAFE_INTEGER&&v?(E&&l.getAttribute("morphTarget"+m)!==E[_]&&l.setAttribute("morphTarget"+m,E[_]),g&&l.getAttribute("morphNormal"+m)!==g[_]&&l.setAttribute("morphNormal"+m,g[_]),n[m]=v,p+=v):(E&&l.hasAttribute("morphTarget"+m)===!0&&l.deleteAttribute("morphTarget"+m),g&&l.hasAttribute("morphNormal"+m)===!0&&l.deleteAttribute("morphNormal"+m),n[m]=0)}let A=l.morphTargetsRelative?1:1-p;T.getUniforms().setValue(a,"morphTargetBaseInfluence",A),T.getUniforms().setValue(a,"morphTargetInfluences",n)}}return{update:c}}function LT(a,e,t,o){let n=new WeakMap;function i(c){let u=o.render.frame,l=c.geometry,T=e.get(c,l);if(n.get(T)!==u&&(e.update(T),n.set(T,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",s)===!1&&c.addEventListener("dispose",s),n.get(c)!==u&&(t.update(c.instanceMatrix,a.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,a.ARRAY_BUFFER),n.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;n.get(h)!==u&&(h.update(),n.set(h,u))}return T}function r(){n=new WeakMap}function s(c){let u=c.target;u.removeEventListener("dispose",s),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:i,dispose:r}}var Oc=class extends lo{constructor(e,t,o,n,i,r,s,c,u,l){if(l=l!==void 0?l:Kn,l!==Kn&&l!==Gi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");o===void 0&&l===Kn&&(o=Tn),o===void 0&&l===Gi&&(o=Zn),super(null,n,i,r,s,c,l,o,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:eo,this.minFilter=c!==void 0?c:eo,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},H5=new lo,N5=new Oc(1,1);N5.compareFunction=C2;var z5=new ps,k5=new Rc,G5=new Ui,_f=[],vf=[],Sf=new Float32Array(16),Pf=new Float32Array(9),Lf=new Float32Array(4);function Vs(a,e,t){let o=a[0];if(o<=0||o>0)return a;let n=e*t,i=_f[n];if(i===void 0&&(i=new Float32Array(n),_f[n]=i),e!==0){o.toArray(i,0);for(let r=1,s=0;r!==e;++r)s+=t,a[r].toArray(i,s)}return i}function mo(a,e){if(a.length!==e.length)return!1;for(let t=0,o=a.length;t<o;t++)if(a[t]!==e[t])return!1;return!0}function po(a,e){for(let t=0,o=e.length;t<o;t++)a[t]=e[t]}function V1(a,e){let t=vf[e];t===void 0&&(t=new Int32Array(e),vf[e]=t);for(let o=0;o!==e;++o)t[o]=a.allocateTextureUnit();return t}function MT(a,e){let t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function xT(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mo(t,e))return;a.uniform2fv(this.addr,e),po(t,e)}}function IT(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mo(t,e))return;a.uniform3fv(this.addr,e),po(t,e)}}function RT(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mo(t,e))return;a.uniform4fv(this.addr,e),po(t,e)}}function DT(a,e){let t=this.cache,o=e.elements;if(o===void 0){if(mo(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),po(t,e)}else{if(mo(t,o))return;Lf.set(o),a.uniformMatrix2fv(this.addr,!1,Lf),po(t,o)}}function wT(a,e){let t=this.cache,o=e.elements;if(o===void 0){if(mo(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),po(t,e)}else{if(mo(t,o))return;Pf.set(o),a.uniformMatrix3fv(this.addr,!1,Pf),po(t,o)}}function VT(a,e){let t=this.cache,o=e.elements;if(o===void 0){if(mo(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),po(t,e)}else{if(mo(t,o))return;Sf.set(o),a.uniformMatrix4fv(this.addr,!1,Sf),po(t,o)}}function OT(a,e){let t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function BT(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mo(t,e))return;a.uniform2iv(this.addr,e),po(t,e)}}function FT(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mo(t,e))return;a.uniform3iv(this.addr,e),po(t,e)}}function HT(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mo(t,e))return;a.uniform4iv(this.addr,e),po(t,e)}}function NT(a,e){let t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function zT(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mo(t,e))return;a.uniform2uiv(this.addr,e),po(t,e)}}function kT(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mo(t,e))return;a.uniform3uiv(this.addr,e),po(t,e)}}function GT(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mo(t,e))return;a.uniform4uiv(this.addr,e),po(t,e)}}function UT(a,e,t){let o=this.cache,n=t.allocateTextureUnit();o[0]!==n&&(a.uniform1i(this.addr,n),o[0]=n);let i=this.type===a.SAMPLER_2D_SHADOW?N5:H5;t.setTexture2D(e||i,n)}function WT(a,e,t){let o=this.cache,n=t.allocateTextureUnit();o[0]!==n&&(a.uniform1i(this.addr,n),o[0]=n),t.setTexture3D(e||k5,n)}function jT(a,e,t){let o=this.cache,n=t.allocateTextureUnit();o[0]!==n&&(a.uniform1i(this.addr,n),o[0]=n),t.setTextureCube(e||G5,n)}function XT(a,e,t){let o=this.cache,n=t.allocateTextureUnit();o[0]!==n&&(a.uniform1i(this.addr,n),o[0]=n),t.setTexture2DArray(e||z5,n)}function $T(a){switch(a){case 5126:return MT;case 35664:return xT;case 35665:return IT;case 35666:return RT;case 35674:return DT;case 35675:return wT;case 35676:return VT;case 5124:case 35670:return OT;case 35667:case 35671:return BT;case 35668:case 35672:return FT;case 35669:case 35673:return HT;case 5125:return NT;case 36294:return zT;case 36295:return kT;case 36296:return GT;case 35678:case 36198:case 36298:case 36306:case 35682:return UT;case 35679:case 36299:case 36307:return WT;case 35680:case 36300:case 36308:case 36293:return jT;case 36289:case 36303:case 36311:case 36292:return XT}}function YT(a,e){a.uniform1fv(this.addr,e)}function ZT(a,e){let t=Vs(e,this.size,2);a.uniform2fv(this.addr,t)}function KT(a,e){let t=Vs(e,this.size,3);a.uniform3fv(this.addr,t)}function JT(a,e){let t=Vs(e,this.size,4);a.uniform4fv(this.addr,t)}function qT(a,e){let t=Vs(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function QT(a,e){let t=Vs(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function eC(a,e){let t=Vs(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function tC(a,e){a.uniform1iv(this.addr,e)}function aC(a,e){a.uniform2iv(this.addr,e)}function oC(a,e){a.uniform3iv(this.addr,e)}function nC(a,e){a.uniform4iv(this.addr,e)}function iC(a,e){a.uniform1uiv(this.addr,e)}function rC(a,e){a.uniform2uiv(this.addr,e)}function sC(a,e){a.uniform3uiv(this.addr,e)}function cC(a,e){a.uniform4uiv(this.addr,e)}function lC(a,e,t){let o=this.cache,n=e.length,i=V1(t,n);mo(o,i)||(a.uniform1iv(this.addr,i),po(o,i));for(let r=0;r!==n;++r)t.setTexture2D(e[r]||H5,i[r])}function dC(a,e,t){let o=this.cache,n=e.length,i=V1(t,n);mo(o,i)||(a.uniform1iv(this.addr,i),po(o,i));for(let r=0;r!==n;++r)t.setTexture3D(e[r]||k5,i[r])}function uC(a,e,t){let o=this.cache,n=e.length,i=V1(t,n);mo(o,i)||(a.uniform1iv(this.addr,i),po(o,i));for(let r=0;r!==n;++r)t.setTextureCube(e[r]||G5,i[r])}function mC(a,e,t){let o=this.cache,n=e.length,i=V1(t,n);mo(o,i)||(a.uniform1iv(this.addr,i),po(o,i));for(let r=0;r!==n;++r)t.setTexture2DArray(e[r]||z5,i[r])}function pC(a){switch(a){case 5126:return YT;case 35664:return ZT;case 35665:return KT;case 35666:return JT;case 35674:return qT;case 35675:return QT;case 35676:return eC;case 5124:case 35670:return tC;case 35667:case 35671:return aC;case 35668:case 35672:return oC;case 35669:case 35673:return nC;case 5125:return iC;case 36294:return rC;case 36295:return sC;case 36296:return cC;case 35678:case 36198:case 36298:case 36306:case 35682:return lC;case 35679:case 36299:case 36307:return dC;case 35680:case 36300:case 36308:case 36293:return uC;case 36289:case 36303:case 36311:case 36292:return mC}}var lp=class{constructor(e,t,o){this.id=e,this.addr=o,this.cache=[],this.type=t.type,this.setValue=$T(t.type)}},dp=class{constructor(e,t,o){this.id=e,this.addr=o,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pC(t.type)}},up=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,o){let n=this.seq;for(let i=0,r=n.length;i!==r;++i){let s=n[i];s.setValue(e,t[s.id],o)}}},om=/(\w+)(\])?(\[|\.)?/g;function Mf(a,e){a.seq.push(e),a.map[e.id]=e}function fC(a,e,t){let o=a.name,n=o.length;for(om.lastIndex=0;;){let i=om.exec(o),r=om.lastIndex,s=i[1],c=i[2]==="]",u=i[3];if(c&&(s=s|0),u===void 0||u==="["&&r+2===n){Mf(t,u===void 0?new lp(s,a,e):new dp(s,a,e));break}else{let T=t.map[s];T===void 0&&(T=new up(s),Mf(t,T)),t=T}}}var ls=class{constructor(e,t){this.seq=[],this.map={};let o=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<o;++n){let i=e.getActiveUniform(t,n),r=e.getUniformLocation(t,i.name);fC(i,r,this)}}setValue(e,t,o,n){let i=this.map[t];i!==void 0&&i.setValue(e,o,n)}setOptional(e,t,o){let n=t[o];n!==void 0&&this.setValue(e,o,n)}static upload(e,t,o,n){for(let i=0,r=t.length;i!==r;++i){let s=t[i],c=o[s.id];c.needsUpdate!==!1&&s.setValue(e,c.value,n)}}static seqWithValue(e,t){let o=[];for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.id in t&&o.push(r)}return o}};function xf(a,e,t){let o=a.createShader(e);return a.shaderSource(o,t),a.compileShader(o),o}var hC=37297,bC=0;function gC(a,e){let t=a.split(`
`),o=[],n=Math.max(e-6,0),i=Math.min(e+6,t.length);for(let r=n;r<i;r++){let s=r+1;o.push(`${s===e?">":" "} ${s}: ${t[r]}`)}return o.join(`
`)}function AC(a){let e=Pa.getPrimaries(Pa.workingColorSpace),t=Pa.getPrimaries(a),o;switch(e===t?o="":e===Lc&&t===Pc?o="LinearDisplayP3ToLinearSRGB":e===Pc&&t===Lc&&(o="LinearSRGBToLinearDisplayP3"),a){case Z0:case ol:return[o,"LinearTransferOETF"];case fa:case w1:return[o,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",a),[o,"LinearTransferOETF"]}}function If(a,e,t){let o=a.getShaderParameter(e,a.COMPILE_STATUS),n=a.getShaderInfoLog(e).trim();if(o&&n==="")return"";let i=/ERROR: 0:(\d+)/.exec(n);if(i){let r=parseInt(i[1]);return t.toUpperCase()+`

`+n+`

`+gC(a.getShaderSource(e),r)}else return n}function EC(a,e){let t=AC(e);return`vec4 ${a}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function TC(a,e){let t;switch(e){case a5:t="Linear";break;case o5:t="Reinhard";break;case n5:t="OptimizedCineon";break;case x1:t="ACESFilmic";break;case r5:t="AgX";break;case i5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function CC(a){return[a.extensionDerivatives||a.envMapCubeUVHeight||a.bumpMap||a.normalMapTangentSpace||a.clearcoatNormalMap||a.flatShading||a.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(a.extensionFragDepth||a.logarithmicDepthBuffer)&&a.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",a.extensionDrawBuffers&&a.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(a.extensionShaderTextureLOD||a.envMap||a.transmission)&&a.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(rs).join(`
`)}function yC(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(rs).join(`
`)}function _C(a){let e=[];for(let t in a){let o=a[t];o!==!1&&e.push("#define "+t+" "+o)}return e.join(`
`)}function vC(a,e){let t={},o=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let n=0;n<o;n++){let i=a.getActiveAttrib(e,n),r=i.name,s=1;i.type===a.FLOAT_MAT2&&(s=2),i.type===a.FLOAT_MAT3&&(s=3),i.type===a.FLOAT_MAT4&&(s=4),t[r]={type:i.type,location:a.getAttribLocation(e,r),locationSize:s}}return t}function rs(a){return a!==""}function Rf(a,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Df(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var SC=/^[ \t]*#include +<([\w\d./]+)>/gm;function mp(a){return a.replace(SC,LC)}var PC=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function LC(a,e){let t=la[e];if(t===void 0){let o=PC.get(e);if(o!==void 0)t=la[o],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,o);else throw new Error("Can not resolve #include <"+e+">")}return mp(t)}var MC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wf(a){return a.replace(MC,xC)}function xC(a,e,t,o){let n="";for(let i=parseInt(e);i<parseInt(t);i++)n+=o.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return n}function Vf(a){let e="precision "+a.precision+` float;
precision `+a.precision+" int;";return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function IC(a){let e="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===d2?e="SHADOWMAP_TYPE_PCF":a.shadowMapType===M1?e="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===$0&&(e="SHADOWMAP_TYPE_VSM"),e}function RC(a){let e="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case xn:case qn:e="ENVMAP_TYPE_CUBE";break;case ws:e="ENVMAP_TYPE_CUBE_UV";break}return e}function DC(a){let e="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case qn:e="ENVMAP_MODE_REFRACTION";break}return e}function wC(a){let e="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case al:e="ENVMAP_BLENDING_MULTIPLY";break;case e5:e="ENVMAP_BLENDING_MIX";break;case t5:e="ENVMAP_BLENDING_ADD";break}return e}function VC(a){let e=a.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,o=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:o,maxMip:t}}function OC(a,e,t,o){let n=a.getContext(),i=t.defines,r=t.vertexShader,s=t.fragmentShader,c=IC(t),u=RC(t),l=DC(t),T=wC(t),h=VC(t),C=t.isWebGL2?"":CC(t),b=yC(t),E=_C(i),g=n.createProgram(),p,A,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(rs).join(`
`),p.length>0&&(p+=`
`),A=[C,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(rs).join(`
`),A.length>0&&(A+=`
`)):(p=[Vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rs).join(`
`),A=[C,Vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+l:"",t.envMap?"#define "+T:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Sn?"#define TONE_MAPPING":"",t.toneMapping!==Sn?la.tonemapping_pars_fragment:"",t.toneMapping!==Sn?TC("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",la.colorspace_pars_fragment,EC("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rs).join(`
`)),r=mp(r),r=Rf(r,t),r=Df(r,t),s=mp(s),s=Rf(s,t),s=Df(s,t),r=wf(r),s=wf(s),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,p=[b,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,A=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Jm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let f=m+p+r,_=m+A+s,v=xf(n,n.VERTEX_SHADER,f),y=xf(n,n.FRAGMENT_SHADER,_);n.attachShader(g,v),n.attachShader(g,y),t.index0AttributeName!==void 0?n.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function S(M){if(a.debug.checkShaderErrors){let V=n.getProgramInfoLog(g).trim(),x=n.getShaderInfoLog(v).trim(),D=n.getShaderInfoLog(y).trim(),W=!0,ee=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(W=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,g,v,y);else{let j=If(n,v,"vertex"),ie=If(n,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Program Info Log: `+V+`
`+j+`
`+ie)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(x===""||D==="")&&(ee=!1);ee&&(M.diagnostics={runnable:W,programLog:V,vertexShader:{log:x,prefix:p},fragmentShader:{log:D,prefix:A}})}n.deleteShader(v),n.deleteShader(y),L=new ls(n,g),P=vC(n,g)}let L;this.getUniforms=function(){return L===void 0&&S(this),L};let P;this.getAttributes=function(){return P===void 0&&S(this),P};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(g,hC)),R},this.destroy=function(){o.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bC++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=y,this}var BC=0,pp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,o=e.fragmentShader,n=this._getShaderStage(t),i=this._getShaderStage(o),r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let o of t)o.usedTimes--,o.usedTimes===0&&this.shaderCache.delete(o.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,o=t.get(e);return o===void 0&&(o=new Set,t.set(e,o)),o}_getShaderStage(e){let t=this.shaderCache,o=t.get(e);return o===void 0&&(o=new fp(e),t.set(e,o)),o}},fp=class{constructor(e){this.id=BC++,this.code=e,this.usedTimes=0}};function FC(a,e,t,o,n,i,r){let s=new fs,c=new pp,u=[],l=n.isWebGL2,T=n.logarithmicDepthBuffer,h=n.vertexTextures,C=n.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(L){return L===0?"uv":`uv${L}`}function g(L,P,R,M,V){let x=M.fog,D=V.geometry,W=L.isMeshStandardMaterial?M.environment:null,ee=(L.isMeshStandardMaterial?t:e).get(L.envMap||W),j=ee&&ee.mapping===ws?ee.image.height:null,ie=b[L.type];L.precision!==null&&(C=n.getMaxPrecision(L.precision),C!==L.precision&&console.warn("THREE.WebGLProgram.getParameters:",L.precision,"not supported, using",C,"instead."));let B=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,U=B!==void 0?B.length:0,Q=0;D.morphAttributes.position!==void 0&&(Q=1),D.morphAttributes.normal!==void 0&&(Q=2),D.morphAttributes.color!==void 0&&(Q=3);let J,oe,le,Le;if(ie){let Ke=w0[ie];J=Ke.vertexShader,oe=Ke.fragmentShader}else J=L.vertexShader,oe=L.fragmentShader,c.update(L),le=c.getVertexShaderID(L),Le=c.getFragmentShaderID(L);let Ae=a.getRenderTarget(),ge=V.isInstancedMesh===!0,De=V.isBatchedMesh===!0,we=!!L.map,Fe=!!L.matcap,ue=!!ee,Ie=!!L.aoMap,Be=!!L.lightMap,Ve=!!L.bumpMap,te=!!L.normalMap,O=!!L.displacementMap,Y=!!L.emissiveMap,w=!!L.metalnessMap,I=!!L.roughnessMap,N=L.anisotropy>0,ae=L.clearcoat>0,fe=L.iridescence>0,Z=L.sheen>0,be=L.transmission>0,Se=N&&!!L.anisotropyMap,Te=ae&&!!L.clearcoatMap,$=ae&&!!L.clearcoatNormalMap,ve=ae&&!!L.clearcoatRoughnessMap,se=fe&&!!L.iridescenceMap,pe=fe&&!!L.iridescenceThicknessMap,F=Z&&!!L.sheenColorMap,re=Z&&!!L.sheenRoughnessMap,G=!!L.specularMap,X=!!L.specularColorMap,ne=!!L.specularIntensityMap,de=be&&!!L.transmissionMap,xe=be&&!!L.thicknessMap,He=!!L.gradientMap,ze=!!L.alphaMap,me=L.alphaTest>0,q=!!L.alphaHash,he=!!L.extensions,Me=!!D.attributes.uv1,ke=!!D.attributes.uv2,ye=!!D.attributes.uv3,K=Sn;return L.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(K=a.toneMapping),{isWebGL2:l,shaderID:ie,shaderType:L.type,shaderName:L.name,vertexShader:J,fragmentShader:oe,defines:L.defines,customVertexShaderID:le,customFragmentShaderID:Le,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:C,batching:De,instancing:ge,instancingColor:ge&&V.instanceColor!==null,supportsVertexTextures:h,outputColorSpace:Ae===null?a.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:Z0,map:we,matcap:Fe,envMap:ue,envMapMode:ue&&ee.mapping,envMapCubeUVHeight:j,aoMap:Ie,lightMap:Be,bumpMap:Ve,normalMap:te,displacementMap:h&&O,emissiveMap:Y,normalMapObjectSpace:te&&L.normalMapType===v5,normalMapTangentSpace:te&&L.normalMapType===ri,metalnessMap:w,roughnessMap:I,anisotropy:N,anisotropyMap:Se,clearcoat:ae,clearcoatMap:Te,clearcoatNormalMap:$,clearcoatRoughnessMap:ve,iridescence:fe,iridescenceMap:se,iridescenceThicknessMap:pe,sheen:Z,sheenColorMap:F,sheenRoughnessMap:re,specularMap:G,specularColorMap:X,specularIntensityMap:ne,transmission:be,transmissionMap:de,thicknessMap:xe,gradientMap:He,opaque:L.transparent===!1&&L.blending===zi,alphaMap:ze,alphaTest:me,alphaHash:q,combine:L.combine,mapUv:we&&E(L.map.channel),aoMapUv:Ie&&E(L.aoMap.channel),lightMapUv:Be&&E(L.lightMap.channel),bumpMapUv:Ve&&E(L.bumpMap.channel),normalMapUv:te&&E(L.normalMap.channel),displacementMapUv:O&&E(L.displacementMap.channel),emissiveMapUv:Y&&E(L.emissiveMap.channel),metalnessMapUv:w&&E(L.metalnessMap.channel),roughnessMapUv:I&&E(L.roughnessMap.channel),anisotropyMapUv:Se&&E(L.anisotropyMap.channel),clearcoatMapUv:Te&&E(L.clearcoatMap.channel),clearcoatNormalMapUv:$&&E(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&E(L.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&E(L.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&E(L.iridescenceThicknessMap.channel),sheenColorMapUv:F&&E(L.sheenColorMap.channel),sheenRoughnessMapUv:re&&E(L.sheenRoughnessMap.channel),specularMapUv:G&&E(L.specularMap.channel),specularColorMapUv:X&&E(L.specularColorMap.channel),specularIntensityMapUv:ne&&E(L.specularIntensityMap.channel),transmissionMapUv:de&&E(L.transmissionMap.channel),thicknessMapUv:xe&&E(L.thicknessMap.channel),alphaMapUv:ze&&E(L.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(te||N),vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,vertexUv1s:Me,vertexUv2s:ke,vertexUv3s:ye,pointsUvs:V.isPoints===!0&&!!D.attributes.uv&&(we||ze),fog:!!x,useFog:L.fog===!0,fogExp2:x&&x.isFogExp2,flatShading:L.flatShading===!0,sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:T,skinning:V.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:Q,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:L.dithering,shadowMapEnabled:a.shadowMap.enabled&&R.length>0,shadowMapType:a.shadowMap.type,toneMapping:K,useLegacyLights:a._useLegacyLights,decodeVideoTexture:we&&L.map.isVideoTexture===!0&&Pa.getTransfer(L.map.colorSpace)===Ba,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===Eo,flipSided:L.side===Po,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionDerivatives:he&&L.extensions.derivatives===!0,extensionFragDepth:he&&L.extensions.fragDepth===!0,extensionDrawBuffers:he&&L.extensions.drawBuffers===!0,extensionShaderTextureLOD:he&&L.extensions.shaderTextureLOD===!0,extensionClipCullDistance:he&&L.extensions.clipCullDistance&&o.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:l||o.has("EXT_frag_depth"),rendererExtensionDrawBuffers:l||o.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:l||o.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:o.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()}}function p(L){let P=[];if(L.shaderID?P.push(L.shaderID):(P.push(L.customVertexShaderID),P.push(L.customFragmentShaderID)),L.defines!==void 0)for(let R in L.defines)P.push(R),P.push(L.defines[R]);return L.isRawShaderMaterial===!1&&(A(P,L),m(P,L),P.push(a.outputColorSpace)),P.push(L.customProgramCacheKey),P.join()}function A(L,P){L.push(P.precision),L.push(P.outputColorSpace),L.push(P.envMapMode),L.push(P.envMapCubeUVHeight),L.push(P.mapUv),L.push(P.alphaMapUv),L.push(P.lightMapUv),L.push(P.aoMapUv),L.push(P.bumpMapUv),L.push(P.normalMapUv),L.push(P.displacementMapUv),L.push(P.emissiveMapUv),L.push(P.metalnessMapUv),L.push(P.roughnessMapUv),L.push(P.anisotropyMapUv),L.push(P.clearcoatMapUv),L.push(P.clearcoatNormalMapUv),L.push(P.clearcoatRoughnessMapUv),L.push(P.iridescenceMapUv),L.push(P.iridescenceThicknessMapUv),L.push(P.sheenColorMapUv),L.push(P.sheenRoughnessMapUv),L.push(P.specularMapUv),L.push(P.specularColorMapUv),L.push(P.specularIntensityMapUv),L.push(P.transmissionMapUv),L.push(P.thicknessMapUv),L.push(P.combine),L.push(P.fogExp2),L.push(P.sizeAttenuation),L.push(P.morphTargetsCount),L.push(P.morphAttributeCount),L.push(P.numDirLights),L.push(P.numPointLights),L.push(P.numSpotLights),L.push(P.numSpotLightMaps),L.push(P.numHemiLights),L.push(P.numRectAreaLights),L.push(P.numDirLightShadows),L.push(P.numPointLightShadows),L.push(P.numSpotLightShadows),L.push(P.numSpotLightShadowsWithMaps),L.push(P.numLightProbes),L.push(P.shadowMapType),L.push(P.toneMapping),L.push(P.numClippingPlanes),L.push(P.numClipIntersection),L.push(P.depthPacking)}function m(L,P){s.disableAll(),P.isWebGL2&&s.enable(0),P.supportsVertexTextures&&s.enable(1),P.instancing&&s.enable(2),P.instancingColor&&s.enable(3),P.matcap&&s.enable(4),P.envMap&&s.enable(5),P.normalMapObjectSpace&&s.enable(6),P.normalMapTangentSpace&&s.enable(7),P.clearcoat&&s.enable(8),P.iridescence&&s.enable(9),P.alphaTest&&s.enable(10),P.vertexColors&&s.enable(11),P.vertexAlphas&&s.enable(12),P.vertexUv1s&&s.enable(13),P.vertexUv2s&&s.enable(14),P.vertexUv3s&&s.enable(15),P.vertexTangents&&s.enable(16),P.anisotropy&&s.enable(17),P.alphaHash&&s.enable(18),P.batching&&s.enable(19),L.push(s.mask),s.disableAll(),P.fog&&s.enable(0),P.useFog&&s.enable(1),P.flatShading&&s.enable(2),P.logarithmicDepthBuffer&&s.enable(3),P.skinning&&s.enable(4),P.morphTargets&&s.enable(5),P.morphNormals&&s.enable(6),P.morphColors&&s.enable(7),P.premultipliedAlpha&&s.enable(8),P.shadowMapEnabled&&s.enable(9),P.useLegacyLights&&s.enable(10),P.doubleSided&&s.enable(11),P.flipSided&&s.enable(12),P.useDepthPacking&&s.enable(13),P.dithering&&s.enable(14),P.transmission&&s.enable(15),P.sheen&&s.enable(16),P.opaque&&s.enable(17),P.pointsUvs&&s.enable(18),P.decodeVideoTexture&&s.enable(19),L.push(s.mask)}function f(L){let P=b[L.type],R;if(P){let M=w0[P];R=B5.clone(M.uniforms)}else R=L.uniforms;return R}function _(L,P){let R;for(let M=0,V=u.length;M<V;M++){let x=u[M];if(x.cacheKey===P){R=x,++R.usedTimes;break}}return R===void 0&&(R=new OC(a,P,L,i),u.push(R)),R}function v(L){if(--L.usedTimes===0){let P=u.indexOf(L);u[P]=u[u.length-1],u.pop(),L.destroy()}}function y(L){c.remove(L)}function S(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:f,acquireProgram:_,releaseProgram:v,releaseShaderCache:y,programs:u,dispose:S}}function HC(){let a=new WeakMap;function e(i){let r=a.get(i);return r===void 0&&(r={},a.set(i,r)),r}function t(i){a.delete(i)}function o(i,r,s){a.get(i)[r]=s}function n(){a=new WeakMap}return{get:e,remove:t,update:o,dispose:n}}function NC(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.z!==e.z?a.z-e.z:a.id-e.id}function Of(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function Bf(){let a=[],e=0,t=[],o=[],n=[];function i(){e=0,t.length=0,o.length=0,n.length=0}function r(T,h,C,b,E,g){let p=a[e];return p===void 0?(p={id:T.id,object:T,geometry:h,material:C,groupOrder:b,renderOrder:T.renderOrder,z:E,group:g},a[e]=p):(p.id=T.id,p.object=T,p.geometry=h,p.material=C,p.groupOrder=b,p.renderOrder=T.renderOrder,p.z=E,p.group=g),e++,p}function s(T,h,C,b,E,g){let p=r(T,h,C,b,E,g);C.transmission>0?o.push(p):C.transparent===!0?n.push(p):t.push(p)}function c(T,h,C,b,E,g){let p=r(T,h,C,b,E,g);C.transmission>0?o.unshift(p):C.transparent===!0?n.unshift(p):t.unshift(p)}function u(T,h){t.length>1&&t.sort(T||NC),o.length>1&&o.sort(h||Of),n.length>1&&n.sort(h||Of)}function l(){for(let T=e,h=a.length;T<h;T++){let C=a[T];if(C.id===null)break;C.id=null,C.object=null,C.geometry=null,C.material=null,C.group=null}}return{opaque:t,transmissive:o,transparent:n,init:i,push:s,unshift:c,finish:l,sort:u}}function zC(){let a=new WeakMap;function e(o,n){let i=a.get(o),r;return i===void 0?(r=new Bf,a.set(o,[r])):n>=i.length?(r=new Bf,i.push(r)):r=i[n],r}function t(){a=new WeakMap}return{get:e,dispose:t}}function kC(){let a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Bt};break;case"SpotLight":t={position:new k,direction:new k,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":t={color:new Bt,position:new k,halfWidth:new k,halfHeight:new k};break}return a[e.id]=t,t}}}function GC(){let a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}var UC=0;function WC(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function jC(a,e){let t=new kC,o=GC(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let i=new k,r=new Gt,s=new Gt;function c(l,T){let h=0,C=0,b=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let E=0,g=0,p=0,A=0,m=0,f=0,_=0,v=0,y=0,S=0,L=0;l.sort(WC);let P=T===!0?Math.PI:1;for(let M=0,V=l.length;M<V;M++){let x=l[M],D=x.color,W=x.intensity,ee=x.distance,j=x.shadow&&x.shadow.map?x.shadow.map.texture:null;if(x.isAmbientLight)h+=D.r*W*P,C+=D.g*W*P,b+=D.b*W*P;else if(x.isLightProbe){for(let ie=0;ie<9;ie++)n.probe[ie].addScaledVector(x.sh.coefficients[ie],W);L++}else if(x.isDirectionalLight){let ie=t.get(x);if(ie.color.copy(x.color).multiplyScalar(x.intensity*P),x.castShadow){let B=x.shadow,U=o.get(x);U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,n.directionalShadow[E]=U,n.directionalShadowMap[E]=j,n.directionalShadowMatrix[E]=x.shadow.matrix,f++}n.directional[E]=ie,E++}else if(x.isSpotLight){let ie=t.get(x);ie.position.setFromMatrixPosition(x.matrixWorld),ie.color.copy(D).multiplyScalar(W*P),ie.distance=ee,ie.coneCos=Math.cos(x.angle),ie.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),ie.decay=x.decay,n.spot[p]=ie;let B=x.shadow;if(x.map&&(n.spotLightMap[y]=x.map,y++,B.updateMatrices(x),x.castShadow&&S++),n.spotLightMatrix[p]=B.matrix,x.castShadow){let U=o.get(x);U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,n.spotShadow[p]=U,n.spotShadowMap[p]=j,v++}p++}else if(x.isRectAreaLight){let ie=t.get(x);ie.color.copy(D).multiplyScalar(W),ie.halfWidth.set(x.width*.5,0,0),ie.halfHeight.set(0,x.height*.5,0),n.rectArea[A]=ie,A++}else if(x.isPointLight){let ie=t.get(x);if(ie.color.copy(x.color).multiplyScalar(x.intensity*P),ie.distance=x.distance,ie.decay=x.decay,x.castShadow){let B=x.shadow,U=o.get(x);U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,U.shadowCameraNear=B.camera.near,U.shadowCameraFar=B.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=x.shadow.matrix,_++}n.point[g]=ie,g++}else if(x.isHemisphereLight){let ie=t.get(x);ie.skyColor.copy(x.color).multiplyScalar(W*P),ie.groundColor.copy(x.groundColor).multiplyScalar(W*P),n.hemi[m]=ie,m++}}A>0&&(e.isWebGL2?a.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2):a.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):a.has("OES_texture_half_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),n.ambient[0]=h,n.ambient[1]=C,n.ambient[2]=b;let R=n.hash;(R.directionalLength!==E||R.pointLength!==g||R.spotLength!==p||R.rectAreaLength!==A||R.hemiLength!==m||R.numDirectionalShadows!==f||R.numPointShadows!==_||R.numSpotShadows!==v||R.numSpotMaps!==y||R.numLightProbes!==L)&&(n.directional.length=E,n.spot.length=p,n.rectArea.length=A,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=f,n.directionalShadowMap.length=f,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=f,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+y-S,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=L,R.directionalLength=E,R.pointLength=g,R.spotLength=p,R.rectAreaLength=A,R.hemiLength=m,R.numDirectionalShadows=f,R.numPointShadows=_,R.numSpotShadows=v,R.numSpotMaps=y,R.numLightProbes=L,n.version=UC++)}function u(l,T){let h=0,C=0,b=0,E=0,g=0,p=T.matrixWorldInverse;for(let A=0,m=l.length;A<m;A++){let f=l[A];if(f.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),h++}else if(f.isSpotLight){let _=n.spot[b];_.position.setFromMatrixPosition(f.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),b++}else if(f.isRectAreaLight){let _=n.rectArea[E];_.position.setFromMatrixPosition(f.matrixWorld),_.position.applyMatrix4(p),s.identity(),r.copy(f.matrixWorld),r.premultiply(p),s.extractRotation(r),_.halfWidth.set(f.width*.5,0,0),_.halfHeight.set(0,f.height*.5,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),E++}else if(f.isPointLight){let _=n.point[C];_.position.setFromMatrixPosition(f.matrixWorld),_.position.applyMatrix4(p),C++}else if(f.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(f.matrixWorld),_.direction.transformDirection(p),g++}}}return{setup:c,setupView:u,state:n}}function Ff(a,e){let t=new jC(a,e),o=[],n=[];function i(){o.length=0,n.length=0}function r(T){o.push(T)}function s(T){n.push(T)}function c(T){t.setup(o,T)}function u(T){t.setupView(o,T)}return{init:i,state:{lightsArray:o,shadowsArray:n,lights:t},setupLights:c,setupLightsView:u,pushLight:r,pushShadow:s}}function XC(a,e){let t=new WeakMap;function o(i,r=0){let s=t.get(i),c;return s===void 0?(c=new Ff(a,e),t.set(i,[c])):r>=s.length?(c=new Ff(a,e),s.push(c)):c=s[r],c}function n(){t=new WeakMap}return{get:o,dispose:n}}var Bc=class extends Co{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=y5,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fc=class extends Co{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},$C=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,YC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ZC(a,e,t){let o=new Wi,n=new ht,i=new ht,r=new La,s=new Bc({depthPacking:_5}),c=new Fc,u={},l=t.maxTextureSize,T={[Mn]:Po,[Po]:Mn,[Eo]:Eo},h=new qo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:$C,fragmentShader:YC}),C=h.clone();C.defines.HORIZONTAL_PASS=1;let b=new ra;b.setAttribute("position",new ha(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new Jt(b,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=d2;let p=this.type;this.render=function(v,y,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;let L=a.getRenderTarget(),P=a.getActiveCubeFace(),R=a.getActiveMipmapLevel(),M=a.state;M.setBlending(vn),M.buffers.color.setClear(1,1,1,1),M.buffers.depth.setTest(!0),M.setScissorTest(!1);let V=p!==$0&&this.type===$0,x=p===$0&&this.type!==$0;for(let D=0,W=v.length;D<W;D++){let ee=v[D],j=ee.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;n.copy(j.mapSize);let ie=j.getFrameExtents();if(n.multiply(ie),i.copy(j.mapSize),(n.x>l||n.y>l)&&(n.x>l&&(i.x=Math.floor(l/ie.x),n.x=i.x*ie.x,j.mapSize.x=i.x),n.y>l&&(i.y=Math.floor(l/ie.y),n.y=i.y*ie.y,j.mapSize.y=i.y)),j.map===null||V===!0||x===!0){let U=this.type!==$0?{minFilter:eo,magFilter:eo}:{};j.map!==null&&j.map.dispose(),j.map=new m0(n.x,n.y,U),j.map.texture.name=ee.name+".shadowMap",j.camera.updateProjectionMatrix()}a.setRenderTarget(j.map),a.clear();let B=j.getViewportCount();for(let U=0;U<B;U++){let Q=j.getViewport(U);r.set(i.x*Q.x,i.y*Q.y,i.x*Q.z,i.y*Q.w),M.viewport(r),j.updateMatrices(ee,U),o=j.getFrustum(),f(y,S,j.camera,ee,this.type)}j.isPointLightShadow!==!0&&this.type===$0&&A(j,S),j.needsUpdate=!1}p=this.type,g.needsUpdate=!1,a.setRenderTarget(L,P,R)};function A(v,y){let S=e.update(E);h.defines.VSM_SAMPLES!==v.blurSamples&&(h.defines.VSM_SAMPLES=v.blurSamples,C.defines.VSM_SAMPLES=v.blurSamples,h.needsUpdate=!0,C.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new m0(n.x,n.y)),h.uniforms.shadow_pass.value=v.map.texture,h.uniforms.resolution.value=v.mapSize,h.uniforms.radius.value=v.radius,a.setRenderTarget(v.mapPass),a.clear(),a.renderBufferDirect(y,null,S,h,E,null),C.uniforms.shadow_pass.value=v.mapPass.texture,C.uniforms.resolution.value=v.mapSize,C.uniforms.radius.value=v.radius,a.setRenderTarget(v.map),a.clear(),a.renderBufferDirect(y,null,S,C,E,null)}function m(v,y,S,L){let P=null,R=S.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(R!==void 0)P=R;else if(P=S.isPointLight===!0?c:s,a.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0){let M=P.uuid,V=y.uuid,x=u[M];x===void 0&&(x={},u[M]=x);let D=x[V];D===void 0&&(D=P.clone(),x[V]=D,y.addEventListener("dispose",_)),P=D}if(P.visible=y.visible,P.wireframe=y.wireframe,L===$0?P.side=y.shadowSide!==null?y.shadowSide:y.side:P.side=y.shadowSide!==null?y.shadowSide:T[y.side],P.alphaMap=y.alphaMap,P.alphaTest=y.alphaTest,P.map=y.map,P.clipShadows=y.clipShadows,P.clippingPlanes=y.clippingPlanes,P.clipIntersection=y.clipIntersection,P.displacementMap=y.displacementMap,P.displacementScale=y.displacementScale,P.displacementBias=y.displacementBias,P.wireframeLinewidth=y.wireframeLinewidth,P.linewidth=y.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let M=a.properties.get(P);M.light=S}return P}function f(v,y,S,L,P){if(v.visible===!1)return;if(v.layers.test(y.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&P===$0)&&(!v.frustumCulled||o.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,v.matrixWorld);let V=e.update(v),x=v.material;if(Array.isArray(x)){let D=V.groups;for(let W=0,ee=D.length;W<ee;W++){let j=D[W],ie=x[j.materialIndex];if(ie&&ie.visible){let B=m(v,ie,L,P);v.onBeforeShadow(a,v,y,S,V,B,j),a.renderBufferDirect(S,null,V,B,v,j),v.onAfterShadow(a,v,y,S,V,B,j)}}}else if(x.visible){let D=m(v,x,L,P);v.onBeforeShadow(a,v,y,S,V,D,null),a.renderBufferDirect(S,null,V,D,v,null),v.onAfterShadow(a,v,y,S,V,D,null)}}let M=v.children;for(let V=0,x=M.length;V<x;V++)f(M[V],y,S,L,P)}function _(v){v.target.removeEventListener("dispose",_);for(let S in u){let L=u[S],P=v.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}function KC(a,e,t){let o=t.isWebGL2;function n(){let me=!1,q=new La,he=null,Me=new La(0,0,0,0);return{setMask:function(ke){he!==ke&&!me&&(a.colorMask(ke,ke,ke,ke),he=ke)},setLocked:function(ke){me=ke},setClear:function(ke,ye,K,Pe,Ke){Ke===!0&&(ke*=Pe,ye*=Pe,K*=Pe),q.set(ke,ye,K,Pe),Me.equals(q)===!1&&(a.clearColor(ke,ye,K,Pe),Me.copy(q))},reset:function(){me=!1,he=null,Me.set(-1,0,0,0)}}}function i(){let me=!1,q=null,he=null,Me=null;return{setTest:function(ke){ke?De(a.DEPTH_TEST):we(a.DEPTH_TEST)},setMask:function(ke){q!==ke&&!me&&(a.depthMask(ke),q=ke)},setFunc:function(ke){if(he!==ke){switch(ke){case $h:a.depthFunc(a.NEVER);break;case Yh:a.depthFunc(a.ALWAYS);break;case Zh:a.depthFunc(a.LESS);break;case Ac:a.depthFunc(a.LEQUAL);break;case Kh:a.depthFunc(a.EQUAL);break;case Jh:a.depthFunc(a.GEQUAL);break;case qh:a.depthFunc(a.GREATER);break;case Qh:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}he=ke}},setLocked:function(ke){me=ke},setClear:function(ke){Me!==ke&&(a.clearDepth(ke),Me=ke)},reset:function(){me=!1,q=null,he=null,Me=null}}}function r(){let me=!1,q=null,he=null,Me=null,ke=null,ye=null,K=null,Pe=null,Ke=null;return{setTest:function(Xe){me||(Xe?De(a.STENCIL_TEST):we(a.STENCIL_TEST))},setMask:function(Xe){q!==Xe&&!me&&(a.stencilMask(Xe),q=Xe)},setFunc:function(Xe,$e,Je){(he!==Xe||Me!==$e||ke!==Je)&&(a.stencilFunc(Xe,$e,Je),he=Xe,Me=$e,ke=Je)},setOp:function(Xe,$e,Je){(ye!==Xe||K!==$e||Pe!==Je)&&(a.stencilOp(Xe,$e,Je),ye=Xe,K=$e,Pe=Je)},setLocked:function(Xe){me=Xe},setClear:function(Xe){Ke!==Xe&&(a.clearStencil(Xe),Ke=Xe)},reset:function(){me=!1,q=null,he=null,Me=null,ke=null,ye=null,K=null,Pe=null,Ke=null}}}let s=new n,c=new i,u=new r,l=new WeakMap,T=new WeakMap,h={},C={},b=new WeakMap,E=[],g=null,p=!1,A=null,m=null,f=null,_=null,v=null,y=null,S=null,L=new Bt(0,0,0),P=0,R=!1,M=null,V=null,x=null,D=null,W=null,ee=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ie=0,B=a.getParameter(a.VERSION);B.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(B)[1]),j=ie>=1):B.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),j=ie>=2);let U=null,Q={},J=a.getParameter(a.SCISSOR_BOX),oe=a.getParameter(a.VIEWPORT),le=new La().fromArray(J),Le=new La().fromArray(oe);function Ae(me,q,he,Me){let ke=new Uint8Array(4),ye=a.createTexture();a.bindTexture(me,ye),a.texParameteri(me,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(me,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let K=0;K<he;K++)o&&(me===a.TEXTURE_3D||me===a.TEXTURE_2D_ARRAY)?a.texImage3D(q,0,a.RGBA,1,1,Me,0,a.RGBA,a.UNSIGNED_BYTE,ke):a.texImage2D(q+K,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,ke);return ye}let ge={};ge[a.TEXTURE_2D]=Ae(a.TEXTURE_2D,a.TEXTURE_2D,1),ge[a.TEXTURE_CUBE_MAP]=Ae(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),o&&(ge[a.TEXTURE_2D_ARRAY]=Ae(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),ge[a.TEXTURE_3D]=Ae(a.TEXTURE_3D,a.TEXTURE_3D,1,1)),s.setClear(0,0,0,1),c.setClear(1),u.setClear(0),De(a.DEPTH_TEST),c.setFunc(Ac),Y(!1),w(Am),De(a.CULL_FACE),te(vn);function De(me){h[me]!==!0&&(a.enable(me),h[me]=!0)}function we(me){h[me]!==!1&&(a.disable(me),h[me]=!1)}function Fe(me,q){return C[me]!==q?(a.bindFramebuffer(me,q),C[me]=q,o&&(me===a.DRAW_FRAMEBUFFER&&(C[a.FRAMEBUFFER]=q),me===a.FRAMEBUFFER&&(C[a.DRAW_FRAMEBUFFER]=q)),!0):!1}function ue(me,q){let he=E,Me=!1;if(me)if(he=b.get(q),he===void 0&&(he=[],b.set(q,he)),me.isWebGLMultipleRenderTargets){let ke=me.texture;if(he.length!==ke.length||he[0]!==a.COLOR_ATTACHMENT0){for(let ye=0,K=ke.length;ye<K;ye++)he[ye]=a.COLOR_ATTACHMENT0+ye;he.length=ke.length,Me=!0}}else he[0]!==a.COLOR_ATTACHMENT0&&(he[0]=a.COLOR_ATTACHMENT0,Me=!0);else he[0]!==a.BACK&&(he[0]=a.BACK,Me=!0);Me&&(t.isWebGL2?a.drawBuffers(he):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(he))}function Ie(me){return g!==me?(a.useProgram(me),g=me,!0):!1}let Be={[Yn]:a.FUNC_ADD,[Dh]:a.FUNC_SUBTRACT,[wh]:a.FUNC_REVERSE_SUBTRACT};if(o)Be[ym]=a.MIN,Be[_m]=a.MAX;else{let me=e.get("EXT_blend_minmax");me!==null&&(Be[ym]=me.MIN_EXT,Be[_m]=me.MAX_EXT)}let Ve={[Vh]:a.ZERO,[Oh]:a.ONE,[Bh]:a.SRC_COLOR,[Id]:a.SRC_ALPHA,[Gh]:a.SRC_ALPHA_SATURATE,[zh]:a.DST_COLOR,[Hh]:a.DST_ALPHA,[Fh]:a.ONE_MINUS_SRC_COLOR,[Rd]:a.ONE_MINUS_SRC_ALPHA,[kh]:a.ONE_MINUS_DST_COLOR,[Nh]:a.ONE_MINUS_DST_ALPHA,[Uh]:a.CONSTANT_COLOR,[Wh]:a.ONE_MINUS_CONSTANT_COLOR,[jh]:a.CONSTANT_ALPHA,[Xh]:a.ONE_MINUS_CONSTANT_ALPHA};function te(me,q,he,Me,ke,ye,K,Pe,Ke,Xe){if(me===vn){p===!0&&(we(a.BLEND),p=!1);return}if(p===!1&&(De(a.BLEND),p=!0),me!==Rh){if(me!==A||Xe!==R){if((m!==Yn||v!==Yn)&&(a.blendEquation(a.FUNC_ADD),m=Yn,v=Yn),Xe)switch(me){case zi:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Em:a.blendFunc(a.ONE,a.ONE);break;case Tm:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Cm:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",me);break}else switch(me){case zi:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Em:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case Tm:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Cm:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",me);break}f=null,_=null,y=null,S=null,L.set(0,0,0),P=0,A=me,R=Xe}return}ke=ke||q,ye=ye||he,K=K||Me,(q!==m||ke!==v)&&(a.blendEquationSeparate(Be[q],Be[ke]),m=q,v=ke),(he!==f||Me!==_||ye!==y||K!==S)&&(a.blendFuncSeparate(Ve[he],Ve[Me],Ve[ye],Ve[K]),f=he,_=Me,y=ye,S=K),(Pe.equals(L)===!1||Ke!==P)&&(a.blendColor(Pe.r,Pe.g,Pe.b,Ke),L.copy(Pe),P=Ke),A=me,R=!1}function O(me,q){me.side===Eo?we(a.CULL_FACE):De(a.CULL_FACE);let he=me.side===Po;q&&(he=!he),Y(he),me.blending===zi&&me.transparent===!1?te(vn):te(me.blending,me.blendEquation,me.blendSrc,me.blendDst,me.blendEquationAlpha,me.blendSrcAlpha,me.blendDstAlpha,me.blendColor,me.blendAlpha,me.premultipliedAlpha),c.setFunc(me.depthFunc),c.setTest(me.depthTest),c.setMask(me.depthWrite),s.setMask(me.colorWrite);let Me=me.stencilWrite;u.setTest(Me),Me&&(u.setMask(me.stencilWriteMask),u.setFunc(me.stencilFunc,me.stencilRef,me.stencilFuncMask),u.setOp(me.stencilFail,me.stencilZFail,me.stencilZPass)),N(me.polygonOffset,me.polygonOffsetFactor,me.polygonOffsetUnits),me.alphaToCoverage===!0?De(a.SAMPLE_ALPHA_TO_COVERAGE):we(a.SAMPLE_ALPHA_TO_COVERAGE)}function Y(me){M!==me&&(me?a.frontFace(a.CW):a.frontFace(a.CCW),M=me)}function w(me){me!==xh?(De(a.CULL_FACE),me!==V&&(me===Am?a.cullFace(a.BACK):me===Ih?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):we(a.CULL_FACE),V=me}function I(me){me!==x&&(j&&a.lineWidth(me),x=me)}function N(me,q,he){me?(De(a.POLYGON_OFFSET_FILL),(D!==q||W!==he)&&(a.polygonOffset(q,he),D=q,W=he)):we(a.POLYGON_OFFSET_FILL)}function ae(me){me?De(a.SCISSOR_TEST):we(a.SCISSOR_TEST)}function fe(me){me===void 0&&(me=a.TEXTURE0+ee-1),U!==me&&(a.activeTexture(me),U=me)}function Z(me,q,he){he===void 0&&(U===null?he=a.TEXTURE0+ee-1:he=U);let Me=Q[he];Me===void 0&&(Me={type:void 0,texture:void 0},Q[he]=Me),(Me.type!==me||Me.texture!==q)&&(U!==he&&(a.activeTexture(he),U=he),a.bindTexture(me,q||ge[me]),Me.type=me,Me.texture=q)}function be(){let me=Q[U];me!==void 0&&me.type!==void 0&&(a.bindTexture(me.type,null),me.type=void 0,me.texture=void 0)}function Se(){try{a.compressedTexImage2D.apply(a,arguments)}catch(me){console.error("THREE.WebGLState:",me)}}function Te(){try{a.compressedTexImage3D.apply(a,arguments)}catch(me){console.error("THREE.WebGLState:",me)}}function $(){try{a.texSubImage2D.apply(a,arguments)}catch(me){console.error("THREE.WebGLState:",me)}}function ve(){try{a.texSubImage3D.apply(a,arguments)}catch(me){console.error("THREE.WebGLState:",me)}}function se(){try{a.compressedTexSubImage2D.apply(a,arguments)}catch(me){console.error("THREE.WebGLState:",me)}}function pe(){try{a.compressedTexSubImage3D.apply(a,arguments)}catch(me){console.error("THREE.WebGLState:",me)}}function F(){try{a.texStorage2D.apply(a,arguments)}catch(me){console.error("THREE.WebGLState:",me)}}function re(){try{a.texStorage3D.apply(a,arguments)}catch(me){console.error("THREE.WebGLState:",me)}}function G(){try{a.texImage2D.apply(a,arguments)}catch(me){console.error("THREE.WebGLState:",me)}}function X(){try{a.texImage3D.apply(a,arguments)}catch(me){console.error("THREE.WebGLState:",me)}}function ne(me){le.equals(me)===!1&&(a.scissor(me.x,me.y,me.z,me.w),le.copy(me))}function de(me){Le.equals(me)===!1&&(a.viewport(me.x,me.y,me.z,me.w),Le.copy(me))}function xe(me,q){let he=T.get(q);he===void 0&&(he=new WeakMap,T.set(q,he));let Me=he.get(me);Me===void 0&&(Me=a.getUniformBlockIndex(q,me.name),he.set(me,Me))}function He(me,q){let Me=T.get(q).get(me);l.get(q)!==Me&&(a.uniformBlockBinding(q,Me,me.__bindingPointIndex),l.set(q,Me))}function ze(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),o===!0&&(a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null)),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),h={},U=null,Q={},C={},b=new WeakMap,E=[],g=null,p=!1,A=null,m=null,f=null,_=null,v=null,y=null,S=null,L=new Bt(0,0,0),P=0,R=!1,M=null,V=null,x=null,D=null,W=null,le.set(0,0,a.canvas.width,a.canvas.height),Le.set(0,0,a.canvas.width,a.canvas.height),s.reset(),c.reset(),u.reset()}return{buffers:{color:s,depth:c,stencil:u},enable:De,disable:we,bindFramebuffer:Fe,drawBuffers:ue,useProgram:Ie,setBlending:te,setMaterial:O,setFlipSided:Y,setCullFace:w,setLineWidth:I,setPolygonOffset:N,setScissorTest:ae,activeTexture:fe,bindTexture:Z,unbindTexture:be,compressedTexImage2D:Se,compressedTexImage3D:Te,texImage2D:G,texImage3D:X,updateUBOMapping:xe,uniformBlockBinding:He,texStorage2D:F,texStorage3D:re,texSubImage2D:$,texSubImage3D:ve,compressedTexSubImage2D:se,compressedTexSubImage3D:pe,scissor:ne,viewport:de,reset:ze}}function JC(a,e,t,o,n,i,r){let s=n.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new WeakMap,T,h=new WeakMap,C=!1;try{C=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(w,I){return C?new OffscreenCanvas(w,I):xc("canvas")}function E(w,I,N,ae){let fe=1;if((w.width>ae||w.height>ae)&&(fe=ae/Math.max(w.width,w.height)),fe<1||I===!0)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let Z=I?Vd:Math.floor,be=Z(fe*w.width),Se=Z(fe*w.height);T===void 0&&(T=b(be,Se));let Te=N?b(be,Se):T;return Te.width=be,Te.height=Se,Te.getContext("2d").drawImage(w,0,0,be,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+be+"x"+Se+")."),Te}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w;return w}function g(w){return qm(w.width)&&qm(w.height)}function p(w){return s?!1:w.wrapS!==Fo||w.wrapT!==Fo||w.minFilter!==eo&&w.minFilter!==to}function A(w,I){return w.generateMipmaps&&I&&w.minFilter!==eo&&w.minFilter!==to}function m(w){a.generateMipmap(w)}function f(w,I,N,ae,fe=!1){if(s===!1)return I;if(w!==null){if(a[w]!==void 0)return a[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Z=I;if(I===a.RED&&(N===a.FLOAT&&(Z=a.R32F),N===a.HALF_FLOAT&&(Z=a.R16F),N===a.UNSIGNED_BYTE&&(Z=a.R8)),I===a.RED_INTEGER&&(N===a.UNSIGNED_BYTE&&(Z=a.R8UI),N===a.UNSIGNED_SHORT&&(Z=a.R16UI),N===a.UNSIGNED_INT&&(Z=a.R32UI),N===a.BYTE&&(Z=a.R8I),N===a.SHORT&&(Z=a.R16I),N===a.INT&&(Z=a.R32I)),I===a.RG&&(N===a.FLOAT&&(Z=a.RG32F),N===a.HALF_FLOAT&&(Z=a.RG16F),N===a.UNSIGNED_BYTE&&(Z=a.RG8)),I===a.RGBA){let be=fe?Sc:Pa.getTransfer(ae);N===a.FLOAT&&(Z=a.RGBA32F),N===a.HALF_FLOAT&&(Z=a.RGBA16F),N===a.UNSIGNED_BYTE&&(Z=be===Ba?a.SRGB8_ALPHA8:a.RGBA8),N===a.UNSIGNED_SHORT_4_4_4_4&&(Z=a.RGBA4),N===a.UNSIGNED_SHORT_5_5_5_1&&(Z=a.RGB5_A1)}return(Z===a.R16F||Z===a.R32F||Z===a.RG16F||Z===a.RG32F||Z===a.RGBA16F||Z===a.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(w,I,N){return A(w,N)===!0||w.isFramebufferTexture&&w.minFilter!==eo&&w.minFilter!==to?Math.log2(Math.max(I.width,I.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?I.mipmaps.length:1}function v(w){return w===eo||w===Dd||w===mc?a.NEAREST:a.LINEAR}function y(w){let I=w.target;I.removeEventListener("dispose",y),L(I),I.isVideoTexture&&l.delete(I)}function S(w){let I=w.target;I.removeEventListener("dispose",S),R(I)}function L(w){let I=o.get(w);if(I.__webglInit===void 0)return;let N=w.source,ae=h.get(N);if(ae){let fe=ae[I.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&P(w),Object.keys(ae).length===0&&h.delete(N)}o.remove(w)}function P(w){let I=o.get(w);a.deleteTexture(I.__webglTexture);let N=w.source,ae=h.get(N);delete ae[I.__cacheKey],r.memory.textures--}function R(w){let I=w.texture,N=o.get(w),ae=o.get(I);if(ae.__webglTexture!==void 0&&(a.deleteTexture(ae.__webglTexture),r.memory.textures--),w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(N.__webglFramebuffer[fe]))for(let Z=0;Z<N.__webglFramebuffer[fe].length;Z++)a.deleteFramebuffer(N.__webglFramebuffer[fe][Z]);else a.deleteFramebuffer(N.__webglFramebuffer[fe]);N.__webglDepthbuffer&&a.deleteRenderbuffer(N.__webglDepthbuffer[fe])}else{if(Array.isArray(N.__webglFramebuffer))for(let fe=0;fe<N.__webglFramebuffer.length;fe++)a.deleteFramebuffer(N.__webglFramebuffer[fe]);else a.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&a.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&a.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let fe=0;fe<N.__webglColorRenderbuffer.length;fe++)N.__webglColorRenderbuffer[fe]&&a.deleteRenderbuffer(N.__webglColorRenderbuffer[fe]);N.__webglDepthRenderbuffer&&a.deleteRenderbuffer(N.__webglDepthRenderbuffer)}if(w.isWebGLMultipleRenderTargets)for(let fe=0,Z=I.length;fe<Z;fe++){let be=o.get(I[fe]);be.__webglTexture&&(a.deleteTexture(be.__webglTexture),r.memory.textures--),o.remove(I[fe])}o.remove(I),o.remove(w)}let M=0;function V(){M=0}function x(){let w=M;return w>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+n.maxTextures),M+=1,w}function D(w){let I=[];return I.push(w.wrapS),I.push(w.wrapT),I.push(w.wrapR||0),I.push(w.magFilter),I.push(w.minFilter),I.push(w.anisotropy),I.push(w.internalFormat),I.push(w.format),I.push(w.type),I.push(w.generateMipmaps),I.push(w.premultiplyAlpha),I.push(w.flipY),I.push(w.unpackAlignment),I.push(w.colorSpace),I.join()}function W(w,I){let N=o.get(w);if(w.isVideoTexture&&O(w),w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version){let ae=w.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(N,w,I);return}}t.bindTexture(a.TEXTURE_2D,N.__webglTexture,a.TEXTURE0+I)}function ee(w,I){let N=o.get(w);if(w.version>0&&N.__version!==w.version){le(N,w,I);return}t.bindTexture(a.TEXTURE_2D_ARRAY,N.__webglTexture,a.TEXTURE0+I)}function j(w,I){let N=o.get(w);if(w.version>0&&N.__version!==w.version){le(N,w,I);return}t.bindTexture(a.TEXTURE_3D,N.__webglTexture,a.TEXTURE0+I)}function ie(w,I){let N=o.get(w);if(w.version>0&&N.__version!==w.version){Le(N,w,I);return}t.bindTexture(a.TEXTURE_CUBE_MAP,N.__webglTexture,a.TEXTURE0+I)}let B={[d0]:a.REPEAT,[Fo]:a.CLAMP_TO_EDGE,[Cc]:a.MIRRORED_REPEAT},U={[eo]:a.NEAREST,[Dd]:a.NEAREST_MIPMAP_NEAREST,[mc]:a.NEAREST_MIPMAP_LINEAR,[to]:a.LINEAR,[u2]:a.LINEAR_MIPMAP_NEAREST,[Qn]:a.LINEAR_MIPMAP_LINEAR},Q={[S5]:a.NEVER,[R5]:a.ALWAYS,[P5]:a.LESS,[C2]:a.LEQUAL,[L5]:a.EQUAL,[I5]:a.GEQUAL,[M5]:a.GREATER,[x5]:a.NOTEQUAL};function J(w,I,N){if(N?(a.texParameteri(w,a.TEXTURE_WRAP_S,B[I.wrapS]),a.texParameteri(w,a.TEXTURE_WRAP_T,B[I.wrapT]),(w===a.TEXTURE_3D||w===a.TEXTURE_2D_ARRAY)&&a.texParameteri(w,a.TEXTURE_WRAP_R,B[I.wrapR]),a.texParameteri(w,a.TEXTURE_MAG_FILTER,U[I.magFilter]),a.texParameteri(w,a.TEXTURE_MIN_FILTER,U[I.minFilter])):(a.texParameteri(w,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(w,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),(w===a.TEXTURE_3D||w===a.TEXTURE_2D_ARRAY)&&a.texParameteri(w,a.TEXTURE_WRAP_R,a.CLAMP_TO_EDGE),(I.wrapS!==Fo||I.wrapT!==Fo)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),a.texParameteri(w,a.TEXTURE_MAG_FILTER,v(I.magFilter)),a.texParameteri(w,a.TEXTURE_MIN_FILTER,v(I.minFilter)),I.minFilter!==eo&&I.minFilter!==to&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),I.compareFunction&&(a.texParameteri(w,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(w,a.TEXTURE_COMPARE_FUNC,Q[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ae=e.get("EXT_texture_filter_anisotropic");if(I.magFilter===eo||I.minFilter!==mc&&I.minFilter!==Qn||I.type===V0&&e.has("OES_texture_float_linear")===!1||s===!1&&I.type===ds&&e.has("OES_texture_half_float_linear")===!1)return;(I.anisotropy>1||o.get(I).__currentAnisotropy)&&(a.texParameterf(w,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,n.getMaxAnisotropy())),o.get(I).__currentAnisotropy=I.anisotropy)}}function oe(w,I){let N=!1;w.__webglInit===void 0&&(w.__webglInit=!0,I.addEventListener("dispose",y));let ae=I.source,fe=h.get(ae);fe===void 0&&(fe={},h.set(ae,fe));let Z=D(I);if(Z!==w.__cacheKey){fe[Z]===void 0&&(fe[Z]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,N=!0),fe[Z].usedTimes++;let be=fe[w.__cacheKey];be!==void 0&&(fe[w.__cacheKey].usedTimes--,be.usedTimes===0&&P(I)),w.__cacheKey=Z,w.__webglTexture=fe[Z].texture}return N}function le(w,I,N){let ae=a.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(ae=a.TEXTURE_2D_ARRAY),I.isData3DTexture&&(ae=a.TEXTURE_3D);let fe=oe(w,I),Z=I.source;t.bindTexture(ae,w.__webglTexture,a.TEXTURE0+N);let be=o.get(Z);if(Z.version!==be.__version||fe===!0){t.activeTexture(a.TEXTURE0+N);let Se=Pa.getPrimaries(Pa.workingColorSpace),Te=I.colorSpace===c0?null:Pa.getPrimaries(I.colorSpace),$=I.colorSpace===c0||Se===Te?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,I.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,I.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ve=p(I)&&g(I.image)===!1,se=E(I.image,ve,!1,n.maxTextureSize);se=Y(I,se);let pe=g(se)||s,F=i.convert(I.format,I.colorSpace),re=i.convert(I.type),G=f(I.internalFormat,F,re,I.colorSpace,I.isVideoTexture);J(ae,I,pe);let X,ne=I.mipmaps,de=s&&I.isVideoTexture!==!0&&G!==A2,xe=be.__version===void 0||fe===!0,He=_(I,se,pe);if(I.isDepthTexture)G=a.DEPTH_COMPONENT,s?I.type===V0?G=a.DEPTH_COMPONENT32F:I.type===Tn?G=a.DEPTH_COMPONENT24:I.type===Zn?G=a.DEPTH24_STENCIL8:G=a.DEPTH_COMPONENT16:I.type===V0&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),I.format===Kn&&G===a.DEPTH_COMPONENT&&I.type!==R1&&I.type!==Tn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),I.type=Tn,re=i.convert(I.type)),I.format===Gi&&G===a.DEPTH_COMPONENT&&(G=a.DEPTH_STENCIL,I.type!==Zn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),I.type=Zn,re=i.convert(I.type))),xe&&(de?t.texStorage2D(a.TEXTURE_2D,1,G,se.width,se.height):t.texImage2D(a.TEXTURE_2D,0,G,se.width,se.height,0,F,re,null));else if(I.isDataTexture)if(ne.length>0&&pe){de&&xe&&t.texStorage2D(a.TEXTURE_2D,He,G,ne[0].width,ne[0].height);for(let ze=0,me=ne.length;ze<me;ze++)X=ne[ze],de?t.texSubImage2D(a.TEXTURE_2D,ze,0,0,X.width,X.height,F,re,X.data):t.texImage2D(a.TEXTURE_2D,ze,G,X.width,X.height,0,F,re,X.data);I.generateMipmaps=!1}else de?(xe&&t.texStorage2D(a.TEXTURE_2D,He,G,se.width,se.height),t.texSubImage2D(a.TEXTURE_2D,0,0,0,se.width,se.height,F,re,se.data)):t.texImage2D(a.TEXTURE_2D,0,G,se.width,se.height,0,F,re,se.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){de&&xe&&t.texStorage3D(a.TEXTURE_2D_ARRAY,He,G,ne[0].width,ne[0].height,se.depth);for(let ze=0,me=ne.length;ze<me;ze++)X=ne[ze],I.format!==Ko?F!==null?de?t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,ze,0,0,0,X.width,X.height,se.depth,F,X.data,0,0):t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,ze,G,X.width,X.height,se.depth,0,X.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?t.texSubImage3D(a.TEXTURE_2D_ARRAY,ze,0,0,0,X.width,X.height,se.depth,F,re,X.data):t.texImage3D(a.TEXTURE_2D_ARRAY,ze,G,X.width,X.height,se.depth,0,F,re,X.data)}else{de&&xe&&t.texStorage2D(a.TEXTURE_2D,He,G,ne[0].width,ne[0].height);for(let ze=0,me=ne.length;ze<me;ze++)X=ne[ze],I.format!==Ko?F!==null?de?t.compressedTexSubImage2D(a.TEXTURE_2D,ze,0,0,X.width,X.height,F,X.data):t.compressedTexImage2D(a.TEXTURE_2D,ze,G,X.width,X.height,0,X.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?t.texSubImage2D(a.TEXTURE_2D,ze,0,0,X.width,X.height,F,re,X.data):t.texImage2D(a.TEXTURE_2D,ze,G,X.width,X.height,0,F,re,X.data)}else if(I.isDataArrayTexture)de?(xe&&t.texStorage3D(a.TEXTURE_2D_ARRAY,He,G,se.width,se.height,se.depth),t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,F,re,se.data)):t.texImage3D(a.TEXTURE_2D_ARRAY,0,G,se.width,se.height,se.depth,0,F,re,se.data);else if(I.isData3DTexture)de?(xe&&t.texStorage3D(a.TEXTURE_3D,He,G,se.width,se.height,se.depth),t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,F,re,se.data)):t.texImage3D(a.TEXTURE_3D,0,G,se.width,se.height,se.depth,0,F,re,se.data);else if(I.isFramebufferTexture){if(xe)if(de)t.texStorage2D(a.TEXTURE_2D,He,G,se.width,se.height);else{let ze=se.width,me=se.height;for(let q=0;q<He;q++)t.texImage2D(a.TEXTURE_2D,q,G,ze,me,0,F,re,null),ze>>=1,me>>=1}}else if(ne.length>0&&pe){de&&xe&&t.texStorage2D(a.TEXTURE_2D,He,G,ne[0].width,ne[0].height);for(let ze=0,me=ne.length;ze<me;ze++)X=ne[ze],de?t.texSubImage2D(a.TEXTURE_2D,ze,0,0,F,re,X):t.texImage2D(a.TEXTURE_2D,ze,G,F,re,X);I.generateMipmaps=!1}else de?(xe&&t.texStorage2D(a.TEXTURE_2D,He,G,se.width,se.height),t.texSubImage2D(a.TEXTURE_2D,0,0,0,F,re,se)):t.texImage2D(a.TEXTURE_2D,0,G,F,re,se);A(I,pe)&&m(ae),be.__version=Z.version,I.onUpdate&&I.onUpdate(I)}w.__version=I.version}function Le(w,I,N){if(I.image.length!==6)return;let ae=oe(w,I),fe=I.source;t.bindTexture(a.TEXTURE_CUBE_MAP,w.__webglTexture,a.TEXTURE0+N);let Z=o.get(fe);if(fe.version!==Z.__version||ae===!0){t.activeTexture(a.TEXTURE0+N);let be=Pa.getPrimaries(Pa.workingColorSpace),Se=I.colorSpace===c0?null:Pa.getPrimaries(I.colorSpace),Te=I.colorSpace===c0||be===Se?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,I.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,I.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let $=I.isCompressedTexture||I.image[0].isCompressedTexture,ve=I.image[0]&&I.image[0].isDataTexture,se=[];for(let ze=0;ze<6;ze++)!$&&!ve?se[ze]=E(I.image[ze],!1,!0,n.maxCubemapSize):se[ze]=ve?I.image[ze].image:I.image[ze],se[ze]=Y(I,se[ze]);let pe=se[0],F=g(pe)||s,re=i.convert(I.format,I.colorSpace),G=i.convert(I.type),X=f(I.internalFormat,re,G,I.colorSpace),ne=s&&I.isVideoTexture!==!0,de=Z.__version===void 0||ae===!0,xe=_(I,pe,F);J(a.TEXTURE_CUBE_MAP,I,F);let He;if($){ne&&de&&t.texStorage2D(a.TEXTURE_CUBE_MAP,xe,X,pe.width,pe.height);for(let ze=0;ze<6;ze++){He=se[ze].mipmaps;for(let me=0;me<He.length;me++){let q=He[me];I.format!==Ko?re!==null?ne?t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,me,0,0,q.width,q.height,re,q.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,me,X,q.width,q.height,0,q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,me,0,0,q.width,q.height,re,G,q.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,me,X,q.width,q.height,0,re,G,q.data)}}}else{He=I.mipmaps,ne&&de&&(He.length>0&&xe++,t.texStorage2D(a.TEXTURE_CUBE_MAP,xe,X,se[0].width,se[0].height));for(let ze=0;ze<6;ze++)if(ve){ne?t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,se[ze].width,se[ze].height,re,G,se[ze].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,X,se[ze].width,se[ze].height,0,re,G,se[ze].data);for(let me=0;me<He.length;me++){let he=He[me].image[ze].image;ne?t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,me+1,0,0,he.width,he.height,re,G,he.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,me+1,X,he.width,he.height,0,re,G,he.data)}}else{ne?t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,re,G,se[ze]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,X,re,G,se[ze]);for(let me=0;me<He.length;me++){let q=He[me];ne?t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,me+1,0,0,re,G,q.image[ze]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,me+1,X,re,G,q.image[ze])}}}A(I,F)&&m(a.TEXTURE_CUBE_MAP),Z.__version=fe.version,I.onUpdate&&I.onUpdate(I)}w.__version=I.version}function Ae(w,I,N,ae,fe,Z){let be=i.convert(N.format,N.colorSpace),Se=i.convert(N.type),Te=f(N.internalFormat,be,Se,N.colorSpace);if(!o.get(I).__hasExternalTextures){let ve=Math.max(1,I.width>>Z),se=Math.max(1,I.height>>Z);fe===a.TEXTURE_3D||fe===a.TEXTURE_2D_ARRAY?t.texImage3D(fe,Z,Te,ve,se,I.depth,0,be,Se,null):t.texImage2D(fe,Z,Te,ve,se,0,be,Se,null)}t.bindFramebuffer(a.FRAMEBUFFER,w),te(I)?c.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,ae,fe,o.get(N).__webglTexture,0,Ve(I)):(fe===a.TEXTURE_2D||fe>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,ae,fe,o.get(N).__webglTexture,Z),t.bindFramebuffer(a.FRAMEBUFFER,null)}function ge(w,I,N){if(a.bindRenderbuffer(a.RENDERBUFFER,w),I.depthBuffer&&!I.stencilBuffer){let ae=s===!0?a.DEPTH_COMPONENT24:a.DEPTH_COMPONENT16;if(N||te(I)){let fe=I.depthTexture;fe&&fe.isDepthTexture&&(fe.type===V0?ae=a.DEPTH_COMPONENT32F:fe.type===Tn&&(ae=a.DEPTH_COMPONENT24));let Z=Ve(I);te(I)?c.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Z,ae,I.width,I.height):a.renderbufferStorageMultisample(a.RENDERBUFFER,Z,ae,I.width,I.height)}else a.renderbufferStorage(a.RENDERBUFFER,ae,I.width,I.height);a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,w)}else if(I.depthBuffer&&I.stencilBuffer){let ae=Ve(I);N&&te(I)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,ae,a.DEPTH24_STENCIL8,I.width,I.height):te(I)?c.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,ae,a.DEPTH24_STENCIL8,I.width,I.height):a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_STENCIL,I.width,I.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.RENDERBUFFER,w)}else{let ae=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let fe=0;fe<ae.length;fe++){let Z=ae[fe],be=i.convert(Z.format,Z.colorSpace),Se=i.convert(Z.type),Te=f(Z.internalFormat,be,Se,Z.colorSpace),$=Ve(I);N&&te(I)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,$,Te,I.width,I.height):te(I)?c.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,$,Te,I.width,I.height):a.renderbufferStorage(a.RENDERBUFFER,Te,I.width,I.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function De(w,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(a.FRAMEBUFFER,w),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!o.get(I.depthTexture).__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),W(I.depthTexture,0);let ae=o.get(I.depthTexture).__webglTexture,fe=Ve(I);if(I.depthTexture.format===Kn)te(I)?c.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ae,0,fe):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ae,0);else if(I.depthTexture.format===Gi)te(I)?c.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ae,0,fe):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function we(w){let I=o.get(w),N=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!I.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");De(I.__webglFramebuffer,w)}else if(N){I.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)t.bindFramebuffer(a.FRAMEBUFFER,I.__webglFramebuffer[ae]),I.__webglDepthbuffer[ae]=a.createRenderbuffer(),ge(I.__webglDepthbuffer[ae],w,!1)}else t.bindFramebuffer(a.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer=a.createRenderbuffer(),ge(I.__webglDepthbuffer,w,!1);t.bindFramebuffer(a.FRAMEBUFFER,null)}function Fe(w,I,N){let ae=o.get(w);I!==void 0&&Ae(ae.__webglFramebuffer,w,w.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),N!==void 0&&we(w)}function ue(w){let I=w.texture,N=o.get(w),ae=o.get(I);w.addEventListener("dispose",S),w.isWebGLMultipleRenderTargets!==!0&&(ae.__webglTexture===void 0&&(ae.__webglTexture=a.createTexture()),ae.__version=I.version,r.memory.textures++);let fe=w.isWebGLCubeRenderTarget===!0,Z=w.isWebGLMultipleRenderTargets===!0,be=g(w)||s;if(fe){N.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(s&&I.mipmaps&&I.mipmaps.length>0){N.__webglFramebuffer[Se]=[];for(let Te=0;Te<I.mipmaps.length;Te++)N.__webglFramebuffer[Se][Te]=a.createFramebuffer()}else N.__webglFramebuffer[Se]=a.createFramebuffer()}else{if(s&&I.mipmaps&&I.mipmaps.length>0){N.__webglFramebuffer=[];for(let Se=0;Se<I.mipmaps.length;Se++)N.__webglFramebuffer[Se]=a.createFramebuffer()}else N.__webglFramebuffer=a.createFramebuffer();if(Z)if(n.drawBuffers){let Se=w.texture;for(let Te=0,$=Se.length;Te<$;Te++){let ve=o.get(Se[Te]);ve.__webglTexture===void 0&&(ve.__webglTexture=a.createTexture(),r.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(s&&w.samples>0&&te(w)===!1){let Se=Z?I:[I];N.__webglMultisampledFramebuffer=a.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let Te=0;Te<Se.length;Te++){let $=Se[Te];N.__webglColorRenderbuffer[Te]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,N.__webglColorRenderbuffer[Te]);let ve=i.convert($.format,$.colorSpace),se=i.convert($.type),pe=f($.internalFormat,ve,se,$.colorSpace,w.isXRRenderTarget===!0),F=Ve(w);a.renderbufferStorageMultisample(a.RENDERBUFFER,F,pe,w.width,w.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Te,a.RENDERBUFFER,N.__webglColorRenderbuffer[Te])}a.bindRenderbuffer(a.RENDERBUFFER,null),w.depthBuffer&&(N.__webglDepthRenderbuffer=a.createRenderbuffer(),ge(N.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(fe){t.bindTexture(a.TEXTURE_CUBE_MAP,ae.__webglTexture),J(a.TEXTURE_CUBE_MAP,I,be);for(let Se=0;Se<6;Se++)if(s&&I.mipmaps&&I.mipmaps.length>0)for(let Te=0;Te<I.mipmaps.length;Te++)Ae(N.__webglFramebuffer[Se][Te],w,I,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Te);else Ae(N.__webglFramebuffer[Se],w,I,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);A(I,be)&&m(a.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Z){let Se=w.texture;for(let Te=0,$=Se.length;Te<$;Te++){let ve=Se[Te],se=o.get(ve);t.bindTexture(a.TEXTURE_2D,se.__webglTexture),J(a.TEXTURE_2D,ve,be),Ae(N.__webglFramebuffer,w,ve,a.COLOR_ATTACHMENT0+Te,a.TEXTURE_2D,0),A(ve,be)&&m(a.TEXTURE_2D)}t.unbindTexture()}else{let Se=a.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(s?Se=w.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Se,ae.__webglTexture),J(Se,I,be),s&&I.mipmaps&&I.mipmaps.length>0)for(let Te=0;Te<I.mipmaps.length;Te++)Ae(N.__webglFramebuffer[Te],w,I,a.COLOR_ATTACHMENT0,Se,Te);else Ae(N.__webglFramebuffer,w,I,a.COLOR_ATTACHMENT0,Se,0);A(I,be)&&m(Se),t.unbindTexture()}w.depthBuffer&&we(w)}function Ie(w){let I=g(w)||s,N=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let ae=0,fe=N.length;ae<fe;ae++){let Z=N[ae];if(A(Z,I)){let be=w.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:a.TEXTURE_2D,Se=o.get(Z).__webglTexture;t.bindTexture(be,Se),m(be),t.unbindTexture()}}}function Be(w){if(s&&w.samples>0&&te(w)===!1){let I=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],N=w.width,ae=w.height,fe=a.COLOR_BUFFER_BIT,Z=[],be=w.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Se=o.get(w),Te=w.isWebGLMultipleRenderTargets===!0;if(Te)for(let $=0;$<I.length;$++)t.bindFramebuffer(a.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+$,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,Se.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+$,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let $=0;$<I.length;$++){Z.push(a.COLOR_ATTACHMENT0+$),w.depthBuffer&&Z.push(be);let ve=Se.__ignoreDepthValues!==void 0?Se.__ignoreDepthValues:!1;if(ve===!1&&(w.depthBuffer&&(fe|=a.DEPTH_BUFFER_BIT),w.stencilBuffer&&(fe|=a.STENCIL_BUFFER_BIT)),Te&&a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Se.__webglColorRenderbuffer[$]),ve===!0&&(a.invalidateFramebuffer(a.READ_FRAMEBUFFER,[be]),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[be])),Te){let se=o.get(I[$]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,se,0)}a.blitFramebuffer(0,0,N,ae,0,0,N,ae,fe,a.NEAREST),u&&a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Z)}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),Te)for(let $=0;$<I.length;$++){t.bindFramebuffer(a.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+$,a.RENDERBUFFER,Se.__webglColorRenderbuffer[$]);let ve=o.get(I[$]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,Se.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+$,a.TEXTURE_2D,ve,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}}function Ve(w){return Math.min(n.maxSamples,w.samples)}function te(w){let I=o.get(w);return s&&w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function O(w){let I=r.render.frame;l.get(w)!==I&&(l.set(w,I),w.update())}function Y(w,I){let N=w.colorSpace,ae=w.format,fe=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===wd||N!==Z0&&N!==c0&&(Pa.getTransfer(N)===Ba?s===!1?e.has("EXT_sRGB")===!0&&ae===Ko?(w.format=wd,w.minFilter=to,w.generateMipmaps=!1):I=Ic.sRGBToLinear(I):(ae!==Ko||fe!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),I}this.allocateTextureUnit=x,this.resetTextureUnits=V,this.setTexture2D=W,this.setTexture2DArray=ee,this.setTexture3D=j,this.setTextureCube=ie,this.rebindTextures=Fe,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=te}function U5(a,e,t){let o=t.isWebGL2;function n(i,r=c0){let s,c=Pa.getTransfer(r);if(i===Pn)return a.UNSIGNED_BYTE;if(i===p2)return a.UNSIGNED_SHORT_4_4_4_4;if(i===f2)return a.UNSIGNED_SHORT_5_5_5_1;if(i===c5)return a.BYTE;if(i===l5)return a.SHORT;if(i===R1)return a.UNSIGNED_SHORT;if(i===m2)return a.INT;if(i===Tn)return a.UNSIGNED_INT;if(i===V0)return a.FLOAT;if(i===ds)return o?a.HALF_FLOAT:(s=e.get("OES_texture_half_float"),s!==null?s.HALF_FLOAT_OES:null);if(i===d5)return a.ALPHA;if(i===Ko)return a.RGBA;if(i===u5)return a.LUMINANCE;if(i===m5)return a.LUMINANCE_ALPHA;if(i===Kn)return a.DEPTH_COMPONENT;if(i===Gi)return a.DEPTH_STENCIL;if(i===wd)return s=e.get("EXT_sRGB"),s!==null?s.SRGB_ALPHA_EXT:null;if(i===p5)return a.RED;if(i===h2)return a.RED_INTEGER;if(i===f5)return a.RG;if(i===b2)return a.RG_INTEGER;if(i===g2)return a.RGBA_INTEGER;if(i===vd||i===Sd||i===Pd||i===Ld)if(c===Ba)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===vd)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sd)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pd)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ld)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===vd)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sd)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pd)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ld)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sm||i===Pm||i===Lm||i===Mm)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Sm)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pm)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lm)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mm)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===A2)return s=e.get("WEBGL_compressed_texture_etc1"),s!==null?s.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===xm||i===Im)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===xm)return c===Ba?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Im)return c===Ba?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Rm||i===Dm||i===wm||i===Vm||i===Om||i===Bm||i===Fm||i===Hm||i===Nm||i===zm||i===km||i===Gm||i===Um||i===Wm)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Rm)return c===Ba?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dm)return c===Ba?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wm)return c===Ba?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vm)return c===Ba?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Om)return c===Ba?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bm)return c===Ba?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fm)return c===Ba?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hm)return c===Ba?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nm)return c===Ba?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zm)return c===Ba?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===km)return c===Ba?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gm)return c===Ba?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Um)return c===Ba?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wm)return c===Ba?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Md||i===jm||i===Xm)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Md)return c===Ba?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jm)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xm)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===h5||i===$m||i===Ym||i===Zm)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Md)return s.COMPRESSED_RED_RGTC1_EXT;if(i===$m)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ym)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zm)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zn?o?a.UNSIGNED_INT_24_8:(s=e.get("WEBGL_depth_texture"),s!==null?s.UNSIGNED_INT_24_8_WEBGL:null):a[i]!==void 0?a[i]:null}return{convert:n}}var Hd=class extends ao{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ct=class extends ya{constructor(){super(),this.isGroup=!0,this.type="Group"}},qC={type:"move"},hc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let o of e.hand.values())this._getHandJoint(t,o)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,o){let n=null,i=null,r=null,s=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(let E of e.hand.values()){let g=t.getJointPose(E,o),p=this._getHandJoint(u,E);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let l=u.joints["index-finger-tip"],T=u.joints["thumb-tip"],h=l.position.distanceTo(T.position),C=.02,b=.005;u.inputState.pinching&&h>C+b?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=C-b&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,o),i!==null&&(c.matrix.fromArray(i.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,i.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(i.linearVelocity)):c.hasLinearVelocity=!1,i.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(i.angularVelocity)):c.hasAngularVelocity=!1));s!==null&&(n=t.getPose(e.targetRaySpace,o),n===null&&i!==null&&(n=i),n!==null&&(s.matrix.fromArray(n.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,n.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(n.linearVelocity)):s.hasLinearVelocity=!1,n.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(n.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(qC)))}return s!==null&&(s.visible=n!==null),c!==null&&(c.visible=i!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let o=new Ct;o.matrixAutoUpdate=!1,o.visible=!1,e.joints[t.jointName]=o,e.add(o)}return e.joints[t.jointName]}},hp=class extends u0{constructor(e,t){super();let o=this,n=null,i=1,r=null,s="local-floor",c=1,u=null,l=null,T=null,h=null,C=null,b=null,E=t.getContextAttributes(),g=null,p=null,A=[],m=[],f=new ht,_=null,v=new ao;v.layers.enable(1),v.viewport=new La;let y=new ao;y.layers.enable(2),y.viewport=new La;let S=[v,y],L=new Hd;L.layers.enable(1),L.layers.enable(2);let P=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let oe=A[J];return oe===void 0&&(oe=new hc,A[J]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(J){let oe=A[J];return oe===void 0&&(oe=new hc,A[J]=oe),oe.getGripSpace()},this.getHand=function(J){let oe=A[J];return oe===void 0&&(oe=new hc,A[J]=oe),oe.getHandSpace()};function M(J){let oe=m.indexOf(J.inputSource);if(oe===-1)return;let le=A[oe];le!==void 0&&(le.update(J.inputSource,J.frame,u||r),le.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){n.removeEventListener("select",M),n.removeEventListener("selectstart",M),n.removeEventListener("selectend",M),n.removeEventListener("squeeze",M),n.removeEventListener("squeezestart",M),n.removeEventListener("squeezeend",M),n.removeEventListener("end",V),n.removeEventListener("inputsourceschange",x);for(let J=0;J<A.length;J++){let oe=m[J];oe!==null&&(m[J]=null,A[J].disconnect(oe))}P=null,R=null,e.setRenderTarget(g),C=null,h=null,T=null,n=null,p=null,Q.stop(),o.isPresenting=!1,e.setPixelRatio(_),e.setSize(f.width,f.height,!1),o.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){i=J,o.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){s=J,o.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return h!==null?h:C},this.getBinding=function(){return T},this.getFrame=function(){return b},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(g=e.getRenderTarget(),n.addEventListener("select",M),n.addEventListener("selectstart",M),n.addEventListener("selectend",M),n.addEventListener("squeeze",M),n.addEventListener("squeezestart",M),n.addEventListener("squeezeend",M),n.addEventListener("end",V),n.addEventListener("inputsourceschange",x),E.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(f),n.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let oe={antialias:n.renderState.layers===void 0?E.antialias:!0,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:i};C=new XRWebGLLayer(n,t,oe),n.updateRenderState({baseLayer:C}),e.setPixelRatio(1),e.setSize(C.framebufferWidth,C.framebufferHeight,!1),p=new m0(C.framebufferWidth,C.framebufferHeight,{format:Ko,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil})}else{let oe=null,le=null,Le=null;E.depth&&(Le=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=E.stencil?Gi:Kn,le=E.stencil?Zn:Tn);let Ae={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:i};T=new XRWebGLBinding(n,t),h=T.createProjectionLayer(Ae),n.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),p=new m0(h.textureWidth,h.textureHeight,{format:Ko,type:Pn,depthTexture:new Oc(h.textureWidth,h.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0});let ge=e.properties.get(p);ge.__ignoreDepthValues=h.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),u=null,r=await n.requestReferenceSpace(s),Q.setContext(n),Q.start(),o.isPresenting=!0,o.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode};function x(J){for(let oe=0;oe<J.removed.length;oe++){let le=J.removed[oe],Le=m.indexOf(le);Le>=0&&(m[Le]=null,A[Le].disconnect(le))}for(let oe=0;oe<J.added.length;oe++){let le=J.added[oe],Le=m.indexOf(le);if(Le===-1){for(let ge=0;ge<A.length;ge++)if(ge>=m.length){m.push(le),Le=ge;break}else if(m[ge]===null){m[ge]=le,Le=ge;break}if(Le===-1)break}let Ae=A[Le];Ae&&Ae.connect(le)}}let D=new k,W=new k;function ee(J,oe,le){D.setFromMatrixPosition(oe.matrixWorld),W.setFromMatrixPosition(le.matrixWorld);let Le=D.distanceTo(W),Ae=oe.projectionMatrix.elements,ge=le.projectionMatrix.elements,De=Ae[14]/(Ae[10]-1),we=Ae[14]/(Ae[10]+1),Fe=(Ae[9]+1)/Ae[5],ue=(Ae[9]-1)/Ae[5],Ie=(Ae[8]-1)/Ae[0],Be=(ge[8]+1)/ge[0],Ve=De*Ie,te=De*Be,O=Le/(-Ie+Be),Y=O*-Ie;oe.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Y),J.translateZ(O),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();let w=De+O,I=we+O,N=Ve-Y,ae=te+(Le-Y),fe=Fe*we/I*w,Z=ue*we/I*w;J.projectionMatrix.makePerspective(N,ae,fe,Z,w,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function j(J,oe){oe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(oe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;L.near=y.near=v.near=J.near,L.far=y.far=v.far=J.far,(P!==L.near||R!==L.far)&&(n.updateRenderState({depthNear:L.near,depthFar:L.far}),P=L.near,R=L.far);let oe=J.parent,le=L.cameras;j(L,oe);for(let Le=0;Le<le.length;Le++)j(le[Le],oe);le.length===2?ee(L,v,y):L.projectionMatrix.copy(v.projectionMatrix),ie(J,L,oe)};function ie(J,oe,le){le===null?J.matrix.copy(oe.matrixWorld):(J.matrix.copy(le.matrixWorld),J.matrix.invert(),J.matrix.multiply(oe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(oe.projectionMatrix),J.projectionMatrixInverse.copy(oe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ms*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&C===null))return c},this.setFoveation=function(J){c=J,h!==null&&(h.fixedFoveation=J),C!==null&&C.fixedFoveation!==void 0&&(C.fixedFoveation=J)};let B=null;function U(J,oe){if(l=oe.getViewerPose(u||r),b=oe,l!==null){let le=l.views;C!==null&&(e.setRenderTargetFramebuffer(p,C.framebuffer),e.setRenderTarget(p));let Le=!1;le.length!==L.cameras.length&&(L.cameras.length=0,Le=!0);for(let Ae=0;Ae<le.length;Ae++){let ge=le[Ae],De=null;if(C!==null)De=C.getViewport(ge);else{let Fe=T.getViewSubImage(h,ge);De=Fe.viewport,Ae===0&&(e.setRenderTargetTextures(p,Fe.colorTexture,h.ignoreDepthValues?void 0:Fe.depthStencilTexture),e.setRenderTarget(p))}let we=S[Ae];we===void 0&&(we=new ao,we.layers.enable(Ae),we.viewport=new La,S[Ae]=we),we.matrix.fromArray(ge.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(ge.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(De.x,De.y,De.width,De.height),Ae===0&&(L.matrix.copy(we.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Le===!0&&L.cameras.push(we)}}for(let le=0;le<A.length;le++){let Le=m[le],Ae=A[le];Le!==null&&Ae!==void 0&&Ae.update(Le,oe,u||r)}B&&B(J,oe),oe.detectedPlanes&&o.dispatchEvent({type:"planesdetected",data:oe}),b=null}let Q=new F5;Q.setAnimationLoop(U),this.setAnimationLoop=function(J){B=J},this.dispose=function(){}}};function QC(a,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function o(g,p){p.color.getRGB(g.fogColor.value,O5(a)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,A,m,f){p.isMeshBasicMaterial||p.isMeshLambertMaterial?i(g,p):p.isMeshToonMaterial?(i(g,p),T(g,p)):p.isMeshPhongMaterial?(i(g,p),l(g,p)):p.isMeshStandardMaterial?(i(g,p),h(g,p),p.isMeshPhysicalMaterial&&C(g,p,f)):p.isMeshMatcapMaterial?(i(g,p),b(g,p)):p.isMeshDepthMaterial?i(g,p):p.isMeshDistanceMaterial?(i(g,p),E(g,p)):p.isMeshNormalMaterial?i(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&s(g,p)):p.isPointsMaterial?c(g,p,A,m):p.isSpriteMaterial?u(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function i(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Po&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Po&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let A=e.get(p).envMap;if(A&&(g.envMap.value=A,g.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap){g.lightMap.value=p.lightMap;let m=a._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=p.lightMapIntensity*m,t(p.lightMap,g.lightMapTransform)}p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function s(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,A,m){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*A,g.scale.value=m*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function T(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),e.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function C(g,p,A){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Po&&g.clearcoatNormalScale.value.negate())),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function b(g,p){p.matcap&&(g.matcap.value=p.matcap)}function E(g,p){let A=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:o,refreshMaterialUniforms:n}}function ey(a,e,t,o){let n={},i={},r=[],s=t.isWebGL2?a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(A,m){let f=m.program;o.uniformBlockBinding(A,f)}function u(A,m){let f=n[A.id];f===void 0&&(b(A),f=l(A),n[A.id]=f,A.addEventListener("dispose",g));let _=m.program;o.updateUBOMapping(A,_);let v=e.render.frame;i[A.id]!==v&&(h(A),i[A.id]=v)}function l(A){let m=T();A.__bindingPointIndex=m;let f=a.createBuffer(),_=A.__size,v=A.usage;return a.bindBuffer(a.UNIFORM_BUFFER,f),a.bufferData(a.UNIFORM_BUFFER,_,v),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,m,f),f}function T(){for(let A=0;A<s;A++)if(r.indexOf(A)===-1)return r.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(A){let m=n[A.id],f=A.uniforms,_=A.__cache;a.bindBuffer(a.UNIFORM_BUFFER,m);for(let v=0,y=f.length;v<y;v++){let S=Array.isArray(f[v])?f[v]:[f[v]];for(let L=0,P=S.length;L<P;L++){let R=S[L];if(C(R,v,L,_)===!0){let M=R.__offset,V=Array.isArray(R.value)?R.value:[R.value],x=0;for(let D=0;D<V.length;D++){let W=V[D],ee=E(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,a.bufferSubData(a.UNIFORM_BUFFER,M+x,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,x),x+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,M,R.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function C(A,m,f,_){let v=A.value,y=m+"_"+f;if(_[y]===void 0)return typeof v=="number"||typeof v=="boolean"?_[y]=v:_[y]=v.clone(),!0;{let S=_[y];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return _[y]=v,!0}else if(S.equals(v)===!1)return S.copy(v),!0}return!1}function b(A){let m=A.uniforms,f=0,_=16;for(let y=0,S=m.length;y<S;y++){let L=Array.isArray(m[y])?m[y]:[m[y]];for(let P=0,R=L.length;P<R;P++){let M=L[P],V=Array.isArray(M.value)?M.value:[M.value];for(let x=0,D=V.length;x<D;x++){let W=V[x],ee=E(W),j=f%_;j!==0&&_-j<ee.boundary&&(f+=_-j),M.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),M.__offset=f,f+=ee.storage}}}let v=f%_;return v>0&&(f+=_-v),A.__size=f,A.__cache={},this}function E(A){let m={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(m.boundary=4,m.storage=4):A.isVector2?(m.boundary=8,m.storage=8):A.isVector3||A.isColor?(m.boundary=16,m.storage=12):A.isVector4?(m.boundary=16,m.storage=16):A.isMatrix3?(m.boundary=48,m.storage=48):A.isMatrix4?(m.boundary=64,m.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),m}function g(A){let m=A.target;m.removeEventListener("dispose",g);let f=r.indexOf(m.__bindingPointIndex);r.splice(f,1),a.deleteBuffer(n[m.id]),delete n[m.id],delete i[m.id]}function p(){for(let A in n)a.deleteBuffer(n[A]);r=[],n={},i={}}return{bind:c,update:u,dispose:p}}var As=class{constructor(e={}){let{canvas:t=w5(),context:o=null,depth:n=!0,stencil:i=!0,alpha:r=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:T=!1}=e;this.isWebGLRenderer=!0;let h;o!==null?h=o.getContextAttributes().alpha:h=r;let C=new Uint32Array(4),b=new Int32Array(4),E=null,g=null,p=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fa,this._useLegacyLights=!1,this.toneMapping=Sn,this.toneMappingExposure=1;let m=this,f=!1,_=0,v=0,y=null,S=-1,L=null,P=new La,R=new La,M=null,V=new Bt(0),x=0,D=t.width,W=t.height,ee=1,j=null,ie=null,B=new La(0,0,D,W),U=new La(0,0,D,W),Q=!1,J=new Wi,oe=!1,le=!1,Le=null,Ae=new Gt,ge=new ht,De=new k,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Fe(){return y===null?ee:1}let ue=o;function Ie(Ee,je){for(let Qe=0;Qe<Ee.length;Qe++){let ot=Ee[Qe],at=t.getContext(ot,je);if(at!==null)return at}return null}try{let Ee={alpha:!0,depth:n,stencil:i,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:T};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${L1}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",q,!1),ue===null){let je=["webgl2","webgl","experimental-webgl"];if(m.isWebGL1Renderer===!0&&je.shift(),ue=Ie(je,Ee),ue===null)throw Ie(je)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ue instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ue.getShaderPrecisionFormat===void 0&&(ue.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(Ee){throw console.error("THREE.WebGLRenderer: "+Ee.message),Ee}let Be,Ve,te,O,Y,w,I,N,ae,fe,Z,be,Se,Te,$,ve,se,pe,F,re,G,X,ne,de;function xe(){Be=new TT(ue),Ve=new fT(ue,Be,e),Be.init(Ve),X=new U5(ue,Be,Ve),te=new KC(ue,Be,Ve),O=new _T(ue),Y=new HC,w=new JC(ue,Be,te,Y,Ve,X,O),I=new bT(m),N=new ET(m),ae=new R4(ue,Ve),ne=new mT(ue,Be,ae,Ve),fe=new CT(ue,ae,O,ne),Z=new LT(ue,fe,ae,O),F=new PT(ue,Ve,w),ve=new hT(Y),be=new FC(m,I,N,Be,Ve,ne,ve),Se=new QC(m,Y),Te=new zC,$=new XC(Be,Ve),pe=new uT(m,I,N,te,Z,h,c),se=new ZC(m,Z,Ve),de=new ey(ue,O,Ve,te),re=new pT(ue,Be,O,Ve),G=new yT(ue,Be,O,Ve),O.programs=be.programs,m.capabilities=Ve,m.extensions=Be,m.properties=Y,m.renderLists=Te,m.shadowMap=se,m.state=te,m.info=O}xe();let He=new hp(m,ue);this.xr=He,this.getContext=function(){return ue},this.getContextAttributes=function(){return ue.getContextAttributes()},this.forceContextLoss=function(){let Ee=Be.get("WEBGL_lose_context");Ee&&Ee.loseContext()},this.forceContextRestore=function(){let Ee=Be.get("WEBGL_lose_context");Ee&&Ee.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(Ee){Ee!==void 0&&(ee=Ee,this.setSize(D,W,!1))},this.getSize=function(Ee){return Ee.set(D,W)},this.setSize=function(Ee,je,Qe=!0){if(He.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=Ee,W=je,t.width=Math.floor(Ee*ee),t.height=Math.floor(je*ee),Qe===!0&&(t.style.width=Ee+"px",t.style.height=je+"px"),this.setViewport(0,0,Ee,je)},this.getDrawingBufferSize=function(Ee){return Ee.set(D*ee,W*ee).floor()},this.setDrawingBufferSize=function(Ee,je,Qe){D=Ee,W=je,ee=Qe,t.width=Math.floor(Ee*Qe),t.height=Math.floor(je*Qe),this.setViewport(0,0,Ee,je)},this.getCurrentViewport=function(Ee){return Ee.copy(P)},this.getViewport=function(Ee){return Ee.copy(B)},this.setViewport=function(Ee,je,Qe,ot){Ee.isVector4?B.set(Ee.x,Ee.y,Ee.z,Ee.w):B.set(Ee,je,Qe,ot),te.viewport(P.copy(B).multiplyScalar(ee).floor())},this.getScissor=function(Ee){return Ee.copy(U)},this.setScissor=function(Ee,je,Qe,ot){Ee.isVector4?U.set(Ee.x,Ee.y,Ee.z,Ee.w):U.set(Ee,je,Qe,ot),te.scissor(R.copy(U).multiplyScalar(ee).floor())},this.getScissorTest=function(){return Q},this.setScissorTest=function(Ee){te.setScissorTest(Q=Ee)},this.setOpaqueSort=function(Ee){j=Ee},this.setTransparentSort=function(Ee){ie=Ee},this.getClearColor=function(Ee){return Ee.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor.apply(pe,arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha.apply(pe,arguments)},this.clear=function(Ee=!0,je=!0,Qe=!0){let ot=0;if(Ee){let at=!1;if(y!==null){let Vt=y.texture.format;at=Vt===g2||Vt===b2||Vt===h2}if(at){let Vt=y.texture.type,mt=Vt===Pn||Vt===Tn||Vt===R1||Vt===Zn||Vt===p2||Vt===f2,bt=pe.getClearColor(),St=pe.getClearAlpha(),Pt=bt.r,Re=bt.g,Ge=bt.b;mt?(C[0]=Pt,C[1]=Re,C[2]=Ge,C[3]=St,ue.clearBufferuiv(ue.COLOR,0,C)):(b[0]=Pt,b[1]=Re,b[2]=Ge,b[3]=St,ue.clearBufferiv(ue.COLOR,0,b))}else ot|=ue.COLOR_BUFFER_BIT}je&&(ot|=ue.DEPTH_BUFFER_BIT),Qe&&(ot|=ue.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ue.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",q,!1),Te.dispose(),$.dispose(),Y.dispose(),I.dispose(),N.dispose(),Z.dispose(),ne.dispose(),de.dispose(),be.dispose(),He.dispose(),He.removeEventListener("sessionstart",Ke),He.removeEventListener("sessionend",Xe),Le&&(Le.dispose(),Le=null),$e.stop()};function ze(Ee){Ee.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),f=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),f=!1;let Ee=O.autoReset,je=se.enabled,Qe=se.autoUpdate,ot=se.needsUpdate,at=se.type;xe(),O.autoReset=Ee,se.enabled=je,se.autoUpdate=Qe,se.needsUpdate=ot,se.type=at}function q(Ee){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",Ee.statusMessage)}function he(Ee){let je=Ee.target;je.removeEventListener("dispose",he),Me(je)}function Me(Ee){ke(Ee),Y.remove(Ee)}function ke(Ee){let je=Y.get(Ee).programs;je!==void 0&&(je.forEach(function(Qe){be.releaseProgram(Qe)}),Ee.isShaderMaterial&&be.releaseShaderCache(Ee))}this.renderBufferDirect=function(Ee,je,Qe,ot,at,Vt){je===null&&(je=we);let mt=at.isMesh&&at.matrixWorld.determinant()<0,bt=dt(Ee,je,Qe,ot,at);te.setMaterial(ot,mt);let St=Qe.index,Pt=1;if(ot.wireframe===!0){if(St=fe.getWireframeAttribute(Qe),St===void 0)return;Pt=2}let Re=Qe.drawRange,Ge=Qe.attributes.position,Ye=Re.start*Pt,gt=(Re.start+Re.count)*Pt;Vt!==null&&(Ye=Math.max(Ye,Vt.start*Pt),gt=Math.min(gt,(Vt.start+Vt.count)*Pt)),St!==null?(Ye=Math.max(Ye,0),gt=Math.min(gt,St.count)):Ge!=null&&(Ye=Math.max(Ye,0),gt=Math.min(gt,Ge.count));let Ht=gt-Ye;if(Ht<0||Ht===1/0)return;ne.setup(at,ot,bt,Qe,St);let ft,tt=re;if(St!==null&&(ft=ae.get(St),tt=G,tt.setIndex(ft)),at.isMesh)ot.wireframe===!0?(te.setLineWidth(ot.wireframeLinewidth*Fe()),tt.setMode(ue.LINES)):tt.setMode(ue.TRIANGLES);else if(at.isLine){let et=ot.linewidth;et===void 0&&(et=1),te.setLineWidth(et*Fe()),at.isLineSegments?tt.setMode(ue.LINES):at.isLineLoop?tt.setMode(ue.LINE_LOOP):tt.setMode(ue.LINE_STRIP)}else at.isPoints?tt.setMode(ue.POINTS):at.isSprite&&tt.setMode(ue.TRIANGLES);if(at.isBatchedMesh)tt.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else if(at.isInstancedMesh)tt.renderInstances(Ye,Ht,at.count);else if(Qe.isInstancedBufferGeometry){let et=Qe._maxInstanceCount!==void 0?Qe._maxInstanceCount:1/0,vt=Math.min(Qe.instanceCount,et);tt.renderInstances(Ye,Ht,vt)}else tt.render(Ye,Ht)};function ye(Ee,je,Qe){Ee.transparent===!0&&Ee.side===Eo&&Ee.forceSinglePass===!1?(Ee.side=Po,Ee.needsUpdate=!0,it(Ee,je,Qe),Ee.side=Mn,Ee.needsUpdate=!0,it(Ee,je,Qe),Ee.side=Eo):it(Ee,je,Qe)}this.compile=function(Ee,je,Qe=null){Qe===null&&(Qe=Ee),g=$.get(Qe),g.init(),A.push(g),Qe.traverseVisible(function(at){at.isLight&&at.layers.test(je.layers)&&(g.pushLight(at),at.castShadow&&g.pushShadow(at))}),Ee!==Qe&&Ee.traverseVisible(function(at){at.isLight&&at.layers.test(je.layers)&&(g.pushLight(at),at.castShadow&&g.pushShadow(at))}),g.setupLights(m._useLegacyLights);let ot=new Set;return Ee.traverse(function(at){let Vt=at.material;if(Vt)if(Array.isArray(Vt))for(let mt=0;mt<Vt.length;mt++){let bt=Vt[mt];ye(bt,Qe,at),ot.add(bt)}else ye(Vt,Qe,at),ot.add(Vt)}),A.pop(),g=null,ot},this.compileAsync=function(Ee,je,Qe=null){let ot=this.compile(Ee,je,Qe);return new Promise(at=>{function Vt(){if(ot.forEach(function(mt){Y.get(mt).currentProgram.isReady()&&ot.delete(mt)}),ot.size===0){at(Ee);return}setTimeout(Vt,10)}Be.get("KHR_parallel_shader_compile")!==null?Vt():setTimeout(Vt,10)})};let K=null;function Pe(Ee){K&&K(Ee)}function Ke(){$e.stop()}function Xe(){$e.start()}let $e=new F5;$e.setAnimationLoop(Pe),typeof self<"u"&&$e.setContext(self),this.setAnimationLoop=function(Ee){K=Ee,He.setAnimationLoop(Ee),Ee===null?$e.stop():$e.start()},He.addEventListener("sessionstart",Ke),He.addEventListener("sessionend",Xe),this.render=function(Ee,je){if(je!==void 0&&je.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(f===!0)return;Ee.matrixWorldAutoUpdate===!0&&Ee.updateMatrixWorld(),je.parent===null&&je.matrixWorldAutoUpdate===!0&&je.updateMatrixWorld(),He.enabled===!0&&He.isPresenting===!0&&(He.cameraAutoUpdate===!0&&He.updateCamera(je),je=He.getCamera()),Ee.isScene===!0&&Ee.onBeforeRender(m,Ee,je,y),g=$.get(Ee,A.length),g.init(),A.push(g),Ae.multiplyMatrices(je.projectionMatrix,je.matrixWorldInverse),J.setFromProjectionMatrix(Ae),le=this.localClippingEnabled,oe=ve.init(this.clippingPlanes,le),E=Te.get(Ee,p.length),E.init(),p.push(E),Je(Ee,je,0,m.sortObjects),E.finish(),m.sortObjects===!0&&E.sort(j,ie),this.info.render.frame++,oe===!0&&ve.beginShadows();let Qe=g.state.shadowsArray;if(se.render(Qe,Ee,je),oe===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset(),pe.render(E,Ee),g.setupLights(m._useLegacyLights),je.isArrayCamera){let ot=je.cameras;for(let at=0,Vt=ot.length;at<Vt;at++){let mt=ot[at];lt(E,Ee,mt,mt.viewport)}}else lt(E,Ee,je);y!==null&&(w.updateMultisampleRenderTarget(y),w.updateRenderTargetMipmap(y)),Ee.isScene===!0&&Ee.onAfterRender(m,Ee,je),ne.resetDefaultState(),S=-1,L=null,A.pop(),A.length>0?g=A[A.length-1]:g=null,p.pop(),p.length>0?E=p[p.length-1]:E=null};function Je(Ee,je,Qe,ot){if(Ee.visible===!1)return;if(Ee.layers.test(je.layers)){if(Ee.isGroup)Qe=Ee.renderOrder;else if(Ee.isLOD)Ee.autoUpdate===!0&&Ee.update(je);else if(Ee.isLight)g.pushLight(Ee),Ee.castShadow&&g.pushShadow(Ee);else if(Ee.isSprite){if(!Ee.frustumCulled||J.intersectsSprite(Ee)){ot&&De.setFromMatrixPosition(Ee.matrixWorld).applyMatrix4(Ae);let mt=Z.update(Ee),bt=Ee.material;bt.visible&&E.push(Ee,mt,bt,Qe,De.z,null)}}else if((Ee.isMesh||Ee.isLine||Ee.isPoints)&&(!Ee.frustumCulled||J.intersectsObject(Ee))){let mt=Z.update(Ee),bt=Ee.material;if(ot&&(Ee.boundingSphere!==void 0?(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),De.copy(Ee.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),De.copy(mt.boundingSphere.center)),De.applyMatrix4(Ee.matrixWorld).applyMatrix4(Ae)),Array.isArray(bt)){let St=mt.groups;for(let Pt=0,Re=St.length;Pt<Re;Pt++){let Ge=St[Pt],Ye=bt[Ge.materialIndex];Ye&&Ye.visible&&E.push(Ee,mt,Ye,Qe,De.z,Ge)}}else bt.visible&&E.push(Ee,mt,bt,Qe,De.z,null)}}let Vt=Ee.children;for(let mt=0,bt=Vt.length;mt<bt;mt++)Je(Vt[mt],je,Qe,ot)}function lt(Ee,je,Qe,ot){let at=Ee.opaque,Vt=Ee.transmissive,mt=Ee.transparent;g.setupLightsView(Qe),oe===!0&&ve.setGlobalState(m.clippingPlanes,Qe),Vt.length>0&&ct(at,Vt,je,Qe),ot&&te.viewport(P.copy(ot)),at.length>0&&Rt(at,je,Qe),Vt.length>0&&Rt(Vt,je,Qe),mt.length>0&&Rt(mt,je,Qe),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function ct(Ee,je,Qe,ot){if((Qe.isScene===!0?Qe.overrideMaterial:null)!==null)return;let Vt=Ve.isWebGL2;Le===null&&(Le=new m0(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")?ds:Pn,minFilter:Qn,samples:Vt?4:0})),m.getDrawingBufferSize(ge),Vt?Le.setSize(ge.x,ge.y):Le.setSize(Vd(ge.x),Vd(ge.y));let mt=m.getRenderTarget();m.setRenderTarget(Le),m.getClearColor(V),x=m.getClearAlpha(),x<1&&m.setClearColor(16777215,.5),m.clear();let bt=m.toneMapping;m.toneMapping=Sn,Rt(Ee,Qe,ot),w.updateMultisampleRenderTarget(Le),w.updateRenderTargetMipmap(Le);let St=!1;for(let Pt=0,Re=je.length;Pt<Re;Pt++){let Ge=je[Pt],Ye=Ge.object,gt=Ge.geometry,Ht=Ge.material,ft=Ge.group;if(Ht.side===Eo&&Ye.layers.test(ot.layers)){let tt=Ht.side;Ht.side=Po,Ht.needsUpdate=!0,Mt(Ye,Qe,ot,gt,Ht,ft),Ht.side=tt,Ht.needsUpdate=!0,St=!0}}St===!0&&(w.updateMultisampleRenderTarget(Le),w.updateRenderTargetMipmap(Le)),m.setRenderTarget(mt),m.setClearColor(V,x),m.toneMapping=bt}function Rt(Ee,je,Qe){let ot=je.isScene===!0?je.overrideMaterial:null;for(let at=0,Vt=Ee.length;at<Vt;at++){let mt=Ee[at],bt=mt.object,St=mt.geometry,Pt=ot===null?mt.material:ot,Re=mt.group;bt.layers.test(Qe.layers)&&Mt(bt,je,Qe,St,Pt,Re)}}function Mt(Ee,je,Qe,ot,at,Vt){Ee.onBeforeRender(m,je,Qe,ot,at,Vt),Ee.modelViewMatrix.multiplyMatrices(Qe.matrixWorldInverse,Ee.matrixWorld),Ee.normalMatrix.getNormalMatrix(Ee.modelViewMatrix),at.onBeforeRender(m,je,Qe,ot,Ee,Vt),at.transparent===!0&&at.side===Eo&&at.forceSinglePass===!1?(at.side=Po,at.needsUpdate=!0,m.renderBufferDirect(Qe,je,ot,at,Ee,Vt),at.side=Mn,at.needsUpdate=!0,m.renderBufferDirect(Qe,je,ot,at,Ee,Vt),at.side=Eo):m.renderBufferDirect(Qe,je,ot,at,Ee,Vt),Ee.onAfterRender(m,je,Qe,ot,at,Vt)}function it(Ee,je,Qe){je.isScene!==!0&&(je=we);let ot=Y.get(Ee),at=g.state.lights,Vt=g.state.shadowsArray,mt=at.state.version,bt=be.getParameters(Ee,at.state,Vt,je,Qe),St=be.getProgramCacheKey(bt),Pt=ot.programs;ot.environment=Ee.isMeshStandardMaterial?je.environment:null,ot.fog=je.fog,ot.envMap=(Ee.isMeshStandardMaterial?N:I).get(Ee.envMap||ot.environment),Pt===void 0&&(Ee.addEventListener("dispose",he),Pt=new Map,ot.programs=Pt);let Re=Pt.get(St);if(Re!==void 0){if(ot.currentProgram===Re&&ot.lightsStateVersion===mt)return xt(Ee,bt),Re}else bt.uniforms=be.getUniforms(Ee),Ee.onBuild(Qe,bt,m),Ee.onBeforeCompile(bt,m),Re=be.acquireProgram(bt,St),Pt.set(St,Re),ot.uniforms=bt.uniforms;let Ge=ot.uniforms;return(!Ee.isShaderMaterial&&!Ee.isRawShaderMaterial||Ee.clipping===!0)&&(Ge.clippingPlanes=ve.uniform),xt(Ee,bt),ot.needsLights=na(Ee),ot.lightsStateVersion=mt,ot.needsLights&&(Ge.ambientLightColor.value=at.state.ambient,Ge.lightProbe.value=at.state.probe,Ge.directionalLights.value=at.state.directional,Ge.directionalLightShadows.value=at.state.directionalShadow,Ge.spotLights.value=at.state.spot,Ge.spotLightShadows.value=at.state.spotShadow,Ge.rectAreaLights.value=at.state.rectArea,Ge.ltc_1.value=at.state.rectAreaLTC1,Ge.ltc_2.value=at.state.rectAreaLTC2,Ge.pointLights.value=at.state.point,Ge.pointLightShadows.value=at.state.pointShadow,Ge.hemisphereLights.value=at.state.hemi,Ge.directionalShadowMap.value=at.state.directionalShadowMap,Ge.directionalShadowMatrix.value=at.state.directionalShadowMatrix,Ge.spotShadowMap.value=at.state.spotShadowMap,Ge.spotLightMatrix.value=at.state.spotLightMatrix,Ge.spotLightMap.value=at.state.spotLightMap,Ge.pointShadowMap.value=at.state.pointShadowMap,Ge.pointShadowMatrix.value=at.state.pointShadowMatrix),ot.currentProgram=Re,ot.uniformsList=null,Re}function Tt(Ee){if(Ee.uniformsList===null){let je=Ee.currentProgram.getUniforms();Ee.uniformsList=ls.seqWithValue(je.seq,Ee.uniforms)}return Ee.uniformsList}function xt(Ee,je){let Qe=Y.get(Ee);Qe.outputColorSpace=je.outputColorSpace,Qe.batching=je.batching,Qe.instancing=je.instancing,Qe.instancingColor=je.instancingColor,Qe.skinning=je.skinning,Qe.morphTargets=je.morphTargets,Qe.morphNormals=je.morphNormals,Qe.morphColors=je.morphColors,Qe.morphTargetsCount=je.morphTargetsCount,Qe.numClippingPlanes=je.numClippingPlanes,Qe.numIntersection=je.numClipIntersection,Qe.vertexAlphas=je.vertexAlphas,Qe.vertexTangents=je.vertexTangents,Qe.toneMapping=je.toneMapping}function dt(Ee,je,Qe,ot,at){je.isScene!==!0&&(je=we),w.resetTextureUnits();let Vt=je.fog,mt=ot.isMeshStandardMaterial?je.environment:null,bt=y===null?m.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:Z0,St=(ot.isMeshStandardMaterial?N:I).get(ot.envMap||mt),Pt=ot.vertexColors===!0&&!!Qe.attributes.color&&Qe.attributes.color.itemSize===4,Re=!!Qe.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Ge=!!Qe.morphAttributes.position,Ye=!!Qe.morphAttributes.normal,gt=!!Qe.morphAttributes.color,Ht=Sn;ot.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(Ht=m.toneMapping);let ft=Qe.morphAttributes.position||Qe.morphAttributes.normal||Qe.morphAttributes.color,tt=ft!==void 0?ft.length:0,et=Y.get(ot),vt=g.state.lights;if(oe===!0&&(le===!0||Ee!==L)){let Na=Ee===L&&ot.id===S;ve.setState(ot,Ee,Na)}let _t=!1;ot.version===et.__version?(et.needsLights&&et.lightsStateVersion!==vt.state.version||et.outputColorSpace!==bt||at.isBatchedMesh&&et.batching===!1||!at.isBatchedMesh&&et.batching===!0||at.isInstancedMesh&&et.instancing===!1||!at.isInstancedMesh&&et.instancing===!0||at.isSkinnedMesh&&et.skinning===!1||!at.isSkinnedMesh&&et.skinning===!0||at.isInstancedMesh&&et.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&et.instancingColor===!1&&at.instanceColor!==null||et.envMap!==St||ot.fog===!0&&et.fog!==Vt||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==ve.numPlanes||et.numIntersection!==ve.numIntersection)||et.vertexAlphas!==Pt||et.vertexTangents!==Re||et.morphTargets!==Ge||et.morphNormals!==Ye||et.morphColors!==gt||et.toneMapping!==Ht||Ve.isWebGL2===!0&&et.morphTargetsCount!==tt)&&(_t=!0):(_t=!0,et.__version=ot.version);let Dt=et.currentProgram;_t===!0&&(Dt=it(ot,je,at));let jt=!1,wt=!1,Zt=!1,Qt=Dt.getUniforms(),ga=et.uniforms;if(te.useProgram(Dt.program)&&(jt=!0,wt=!0,Zt=!0),ot.id!==S&&(S=ot.id,wt=!0),jt||L!==Ee){Qt.setValue(ue,"projectionMatrix",Ee.projectionMatrix),Qt.setValue(ue,"viewMatrix",Ee.matrixWorldInverse);let Na=Qt.map.cameraPosition;Na!==void 0&&Na.setValue(ue,De.setFromMatrixPosition(Ee.matrixWorld)),Ve.logarithmicDepthBuffer&&Qt.setValue(ue,"logDepthBufFC",2/(Math.log(Ee.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Qt.setValue(ue,"isOrthographic",Ee.isOrthographicCamera===!0),L!==Ee&&(L=Ee,wt=!0,Zt=!0)}if(at.isSkinnedMesh){Qt.setOptional(ue,at,"bindMatrix"),Qt.setOptional(ue,at,"bindMatrixInverse");let Na=at.skeleton;Na&&(Ve.floatVertexTextures?(Na.boneTexture===null&&Na.computeBoneTexture(),Qt.setValue(ue,"boneTexture",Na.boneTexture,w)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}at.isBatchedMesh&&(Qt.setOptional(ue,at,"batchingTexture"),Qt.setValue(ue,"batchingTexture",at._matricesTexture,w));let pa=Qe.morphAttributes;if((pa.position!==void 0||pa.normal!==void 0||pa.color!==void 0&&Ve.isWebGL2===!0)&&F.update(at,Qe,Dt),(wt||et.receiveShadow!==at.receiveShadow)&&(et.receiveShadow=at.receiveShadow,Qt.setValue(ue,"receiveShadow",at.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(ga.envMap.value=St,ga.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),wt&&(Qt.setValue(ue,"toneMappingExposure",m.toneMappingExposure),et.needsLights&&It(ga,Zt),Vt&&ot.fog===!0&&Se.refreshFogUniforms(ga,Vt),Se.refreshMaterialUniforms(ga,ot,ee,W,Le),ls.upload(ue,Tt(et),ga,w)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(ls.upload(ue,Tt(et),ga,w),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Qt.setValue(ue,"center",at.center),Qt.setValue(ue,"modelViewMatrix",at.modelViewMatrix),Qt.setValue(ue,"normalMatrix",at.normalMatrix),Qt.setValue(ue,"modelMatrix",at.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){let Na=ot.uniformsGroups;for(let n0=0,j0=Na.length;n0<j0;n0++)if(Ve.isWebGL2){let Hn=Na[n0];de.update(Hn,Dt),de.bind(Hn,Dt)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Dt}function It(Ee,je){Ee.ambientLightColor.needsUpdate=je,Ee.lightProbe.needsUpdate=je,Ee.directionalLights.needsUpdate=je,Ee.directionalLightShadows.needsUpdate=je,Ee.pointLights.needsUpdate=je,Ee.pointLightShadows.needsUpdate=je,Ee.spotLights.needsUpdate=je,Ee.spotLightShadows.needsUpdate=je,Ee.rectAreaLights.needsUpdate=je,Ee.hemisphereLights.needsUpdate=je}function na(Ee){return Ee.isMeshLambertMaterial||Ee.isMeshToonMaterial||Ee.isMeshPhongMaterial||Ee.isMeshStandardMaterial||Ee.isShadowMaterial||Ee.isShaderMaterial&&Ee.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(Ee,je,Qe){Y.get(Ee.texture).__webglTexture=je,Y.get(Ee.depthTexture).__webglTexture=Qe;let ot=Y.get(Ee);ot.__hasExternalTextures=!0,ot.__hasExternalTextures&&(ot.__autoAllocateDepthBuffer=Qe===void 0,ot.__autoAllocateDepthBuffer||Be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(Ee,je){let Qe=Y.get(Ee);Qe.__webglFramebuffer=je,Qe.__useDefaultFramebuffer=je===void 0},this.setRenderTarget=function(Ee,je=0,Qe=0){y=Ee,_=je,v=Qe;let ot=!0,at=null,Vt=!1,mt=!1;if(Ee){let St=Y.get(Ee);St.__useDefaultFramebuffer!==void 0?(te.bindFramebuffer(ue.FRAMEBUFFER,null),ot=!1):St.__webglFramebuffer===void 0?w.setupRenderTarget(Ee):St.__hasExternalTextures&&w.rebindTextures(Ee,Y.get(Ee.texture).__webglTexture,Y.get(Ee.depthTexture).__webglTexture);let Pt=Ee.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(mt=!0);let Re=Y.get(Ee).__webglFramebuffer;Ee.isWebGLCubeRenderTarget?(Array.isArray(Re[je])?at=Re[je][Qe]:at=Re[je],Vt=!0):Ve.isWebGL2&&Ee.samples>0&&w.useMultisampledRTT(Ee)===!1?at=Y.get(Ee).__webglMultisampledFramebuffer:Array.isArray(Re)?at=Re[Qe]:at=Re,P.copy(Ee.viewport),R.copy(Ee.scissor),M=Ee.scissorTest}else P.copy(B).multiplyScalar(ee).floor(),R.copy(U).multiplyScalar(ee).floor(),M=Q;if(te.bindFramebuffer(ue.FRAMEBUFFER,at)&&Ve.drawBuffers&&ot&&te.drawBuffers(Ee,at),te.viewport(P),te.scissor(R),te.setScissorTest(M),Vt){let St=Y.get(Ee.texture);ue.framebufferTexture2D(ue.FRAMEBUFFER,ue.COLOR_ATTACHMENT0,ue.TEXTURE_CUBE_MAP_POSITIVE_X+je,St.__webglTexture,Qe)}else if(mt){let St=Y.get(Ee.texture),Pt=je||0;ue.framebufferTextureLayer(ue.FRAMEBUFFER,ue.COLOR_ATTACHMENT0,St.__webglTexture,Qe||0,Pt)}S=-1},this.readRenderTargetPixels=function(Ee,je,Qe,ot,at,Vt,mt){if(!(Ee&&Ee.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Y.get(Ee).__webglFramebuffer;if(Ee.isWebGLCubeRenderTarget&&mt!==void 0&&(bt=bt[mt]),bt){te.bindFramebuffer(ue.FRAMEBUFFER,bt);try{let St=Ee.texture,Pt=St.format,Re=St.type;if(Pt!==Ko&&X.convert(Pt)!==ue.getParameter(ue.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ge=Re===ds&&(Be.has("EXT_color_buffer_half_float")||Ve.isWebGL2&&Be.has("EXT_color_buffer_float"));if(Re!==Pn&&X.convert(Re)!==ue.getParameter(ue.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Re===V0&&(Ve.isWebGL2||Be.has("OES_texture_float")||Be.has("WEBGL_color_buffer_float")))&&!Ge){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}je>=0&&je<=Ee.width-ot&&Qe>=0&&Qe<=Ee.height-at&&ue.readPixels(je,Qe,ot,at,X.convert(Pt),X.convert(Re),Vt)}finally{let St=y!==null?Y.get(y).__webglFramebuffer:null;te.bindFramebuffer(ue.FRAMEBUFFER,St)}}},this.copyFramebufferToTexture=function(Ee,je,Qe=0){let ot=Math.pow(2,-Qe),at=Math.floor(je.image.width*ot),Vt=Math.floor(je.image.height*ot);w.setTexture2D(je,0),ue.copyTexSubImage2D(ue.TEXTURE_2D,Qe,0,0,Ee.x,Ee.y,at,Vt),te.unbindTexture()},this.copyTextureToTexture=function(Ee,je,Qe,ot=0){let at=je.image.width,Vt=je.image.height,mt=X.convert(Qe.format),bt=X.convert(Qe.type);w.setTexture2D(Qe,0),ue.pixelStorei(ue.UNPACK_FLIP_Y_WEBGL,Qe.flipY),ue.pixelStorei(ue.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Qe.premultiplyAlpha),ue.pixelStorei(ue.UNPACK_ALIGNMENT,Qe.unpackAlignment),je.isDataTexture?ue.texSubImage2D(ue.TEXTURE_2D,ot,Ee.x,Ee.y,at,Vt,mt,bt,je.image.data):je.isCompressedTexture?ue.compressedTexSubImage2D(ue.TEXTURE_2D,ot,Ee.x,Ee.y,je.mipmaps[0].width,je.mipmaps[0].height,mt,je.mipmaps[0].data):ue.texSubImage2D(ue.TEXTURE_2D,ot,Ee.x,Ee.y,mt,bt,je.image),ot===0&&Qe.generateMipmaps&&ue.generateMipmap(ue.TEXTURE_2D),te.unbindTexture()},this.copyTextureToTexture3D=function(Ee,je,Qe,ot,at=0){if(m.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Vt=Ee.max.x-Ee.min.x+1,mt=Ee.max.y-Ee.min.y+1,bt=Ee.max.z-Ee.min.z+1,St=X.convert(ot.format),Pt=X.convert(ot.type),Re;if(ot.isData3DTexture)w.setTexture3D(ot,0),Re=ue.TEXTURE_3D;else if(ot.isDataArrayTexture||ot.isCompressedArrayTexture)w.setTexture2DArray(ot,0),Re=ue.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}ue.pixelStorei(ue.UNPACK_FLIP_Y_WEBGL,ot.flipY),ue.pixelStorei(ue.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ot.premultiplyAlpha),ue.pixelStorei(ue.UNPACK_ALIGNMENT,ot.unpackAlignment);let Ge=ue.getParameter(ue.UNPACK_ROW_LENGTH),Ye=ue.getParameter(ue.UNPACK_IMAGE_HEIGHT),gt=ue.getParameter(ue.UNPACK_SKIP_PIXELS),Ht=ue.getParameter(ue.UNPACK_SKIP_ROWS),ft=ue.getParameter(ue.UNPACK_SKIP_IMAGES),tt=Qe.isCompressedTexture?Qe.mipmaps[at]:Qe.image;ue.pixelStorei(ue.UNPACK_ROW_LENGTH,tt.width),ue.pixelStorei(ue.UNPACK_IMAGE_HEIGHT,tt.height),ue.pixelStorei(ue.UNPACK_SKIP_PIXELS,Ee.min.x),ue.pixelStorei(ue.UNPACK_SKIP_ROWS,Ee.min.y),ue.pixelStorei(ue.UNPACK_SKIP_IMAGES,Ee.min.z),Qe.isDataTexture||Qe.isData3DTexture?ue.texSubImage3D(Re,at,je.x,je.y,je.z,Vt,mt,bt,St,Pt,tt.data):Qe.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ue.compressedTexSubImage3D(Re,at,je.x,je.y,je.z,Vt,mt,bt,St,tt.data)):ue.texSubImage3D(Re,at,je.x,je.y,je.z,Vt,mt,bt,St,Pt,tt),ue.pixelStorei(ue.UNPACK_ROW_LENGTH,Ge),ue.pixelStorei(ue.UNPACK_IMAGE_HEIGHT,Ye),ue.pixelStorei(ue.UNPACK_SKIP_PIXELS,gt),ue.pixelStorei(ue.UNPACK_SKIP_ROWS,Ht),ue.pixelStorei(ue.UNPACK_SKIP_IMAGES,ft),at===0&&ot.generateMipmaps&&ue.generateMipmap(Re),te.unbindTexture()},this.initTexture=function(Ee){Ee.isCubeTexture?w.setTextureCube(Ee,0):Ee.isData3DTexture?w.setTexture3D(Ee,0):Ee.isDataArrayTexture||Ee.isCompressedArrayTexture?w.setTexture2DArray(Ee,0):w.setTexture2D(Ee,0),te.unbindTexture()},this.resetState=function(){_=0,v=0,y=null,te.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return O0}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===w1?"display-p3":"srgb",t.unpackColorSpace=Pa.workingColorSpace===ol?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===fa?Jn:T2}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Jn?fa:Z0}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Nd=class extends As{};Nd.prototype.isWebGL1Renderer=!0;var zd=class a{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(e),this.density=t}clone(){return new a(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Es=class a{constructor(e,t=1,o=1e3){this.isFog=!0,this.name="",this.color=new Bt(e),this.near=t,this.far=o}clone(){return new a(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ts=class extends ya{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},ji=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Mc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=l0()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,o){e*=this.stride,o*=t.stride;for(let n=0,i=this.stride;n<i;n++)this.array[e+n]=t.array[o+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=l0()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),o=new this.constructor(t,this.stride);return o.setUsage(this.usage),o}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=l0()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Wo=new k,ei=class a{constructor(e,t,o,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=o,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,o=this.data.count;t<o;t++)Wo.fromBufferAttribute(this,t),Wo.applyMatrix4(e),this.setXYZ(t,Wo.x,Wo.y,Wo.z);return this}applyNormalMatrix(e){for(let t=0,o=this.count;t<o;t++)Wo.fromBufferAttribute(this,t),Wo.applyNormalMatrix(e),this.setXYZ(t,Wo.x,Wo.y,Wo.z);return this}transformDirection(e){for(let t=0,o=this.count;t<o;t++)Wo.fromBufferAttribute(this,t),Wo.transformDirection(e),this.setXYZ(t,Wo.x,Wo.y,Wo.z);return this}setX(e,t){return this.normalized&&(t=da(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=da(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=da(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=da(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Jo(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Jo(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Jo(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Jo(t,this.array)),t}setXY(e,t,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=da(t,this.array),o=da(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=o,this}setXYZ(e,t,o,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=da(t,this.array),o=da(o,this.array),n=da(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=o,this.data.array[e+2]=n,this}setXYZW(e,t,o,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=da(t,this.array),o=da(o,this.array),n=da(n,this.array),i=da(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=o,this.data.array[e+2]=n,this.data.array[e+3]=i,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let o=0;o<this.count;o++){let n=o*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)t.push(this.data.array[n+i])}return new ha(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new a(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let o=0;o<this.count;o++){let n=o*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)t.push(this.data.array[n+i])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},fo=class extends Co{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qr,nc=new k,Qr=new k,es=new k,ts=new ht,ic=new ht,W5=new Gt,ed=new k,rc=new k,td=new k,Hf=new ht,nm=new ht,Nf=new ht,yo=class extends ya{constructor(e=new fo){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new ra;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),o=new ji(t,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new ei(o,3,0,!1)),qr.setAttribute("uv",new ei(o,2,3,!1))}this.geometry=qr,this.material=e,this.center=new ht(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qr.setFromMatrixScale(this.matrixWorld),W5.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),es.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qr.multiplyScalar(-es.z);let o=this.material.rotation,n,i;o!==0&&(i=Math.cos(o),n=Math.sin(o));let r=this.center;ad(ed.set(-.5,-.5,0),es,r,Qr,n,i),ad(rc.set(.5,-.5,0),es,r,Qr,n,i),ad(td.set(.5,.5,0),es,r,Qr,n,i),Hf.set(0,0),nm.set(1,0),Nf.set(1,1);let s=e.ray.intersectTriangle(ed,rc,td,!1,nc);if(s===null&&(ad(rc.set(-.5,.5,0),es,r,Qr,n,i),nm.set(0,1),s=e.ray.intersectTriangle(ed,td,rc,!1,nc),s===null))return;let c=e.ray.origin.distanceTo(nc);c<e.near||c>e.far||t.push({distance:c,point:nc.clone(),uv:yn.getInterpolation(nc,ed,rc,td,Hf,nm,Nf,new ht),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ad(a,e,t,o,n,i){ts.subVectors(a,t).addScalar(.5).multiply(o),n!==void 0?(ic.x=i*ts.x-n*ts.y,ic.y=n*ts.x+i*ts.y):ic.copy(ts),a.copy(e),a.x+=ic.x,a.y+=ic.y,a.applyMatrix4(W5)}var od=new k,zf=new k,kd=class extends ya{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let o=0,n=t.length;o<n;o++){let i=t[o];this.addLevel(i.object.clone(),i.distance,i.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,o=0){t=Math.abs(t);let n=this.levels,i;for(i=0;i<n.length&&!(t<n[i].distance);i++);return n.splice(i,0,{distance:t,hysteresis:o,object:e}),this.add(e),this}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let o,n;for(o=1,n=t.length;o<n;o++){let i=t[o].distance;if(t[o].object.visible&&(i-=i*t[o].hysteresis),e<i)break}return t[o-1].object}return null}raycast(e,t){if(this.levels.length>0){od.setFromMatrixPosition(this.matrixWorld);let n=e.ray.origin.distanceTo(od);this.getObjectForDistance(n).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){od.setFromMatrixPosition(e.matrixWorld),zf.setFromMatrixPosition(this.matrixWorld);let o=od.distanceTo(zf)/e.zoom;t[0].object.visible=!0;let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),o>=r)t[n-1].object.visible=!1,t[n].object.visible=!0;else break}for(this._currentLevel=n-1;n<i;n++)t[n].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let o=this.levels;for(let n=0,i=o.length;n<i;n++){let r=o[n];t.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return t}},kf=new k,Gf=new La,Uf=new La,ty=new k,Wf=new Gt,nd=new k,im=new To,jf=new Gt,rm=new K0,Gd=class extends Jt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vm,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ia),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let o=0;o<t.count;o++)this.getVertexPosition(o,nd),this.boundingBox.expandByPoint(nd)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new To),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let o=0;o<t.count;o++)this.getVertexPosition(o,nd),this.boundingSphere.expandByPoint(nd)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let o=this.material,n=this.matrixWorld;o!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),im.copy(this.boundingSphere),im.applyMatrix4(n),e.ray.intersectsSphere(im)!==!1&&(jf.copy(n).invert(),rm.copy(e.ray).applyMatrix4(jf),!(this.boundingBox!==null&&rm.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,rm)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new La,t=this.geometry.attributes.skinWeight;for(let o=0,n=t.count;o<n;o++){e.fromBufferAttribute(t,o);let i=1/e.manhattanLength();i!==1/0?e.multiplyScalar(i):e.set(1,0,0,0),t.setXYZW(o,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vm?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===s5?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let o=this.skeleton,n=this.geometry;Gf.fromBufferAttribute(n.attributes.skinIndex,e),Uf.fromBufferAttribute(n.attributes.skinWeight,e),kf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let i=0;i<4;i++){let r=Uf.getComponent(i);if(r!==0){let s=Gf.getComponent(i);Wf.multiplyMatrices(o.bones[s].matrixWorld,o.boneInverses[s]),t.addScaledVector(ty.copy(kf).applyMatrix4(Wf),r)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Hc=class extends ya{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ln=class extends lo{constructor(e=null,t=1,o=1,n,i,r,s,c,u=eo,l=eo,T,h){super(null,r,s,c,u,l,n,i,T,h),this.isDataTexture=!0,this.image={data:e,width:t,height:o},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xf=new Gt,ay=new Gt,Ud=class a{constructor(e=[],t=[]){this.uuid=l0(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let o=0,n=this.bones.length;o<n;o++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let o=new Gt;this.bones[e]&&o.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(o)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let o=this.bones[e];o&&o.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let o=this.bones[e];o&&(o.parent&&o.parent.isBone?(o.matrix.copy(o.parent.matrixWorld).invert(),o.matrix.multiply(o.matrixWorld)):o.matrix.copy(o.matrixWorld),o.matrix.decompose(o.position,o.quaternion,o.scale))}}update(){let e=this.bones,t=this.boneInverses,o=this.boneMatrices,n=this.boneTexture;for(let i=0,r=e.length;i<r;i++){let s=e[i]?e[i].matrixWorld:ay;Xf.multiplyMatrices(s,t[i]),Xf.toArray(o,i*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new a(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let o=new Ln(t,e,e,Ko,V0);return o.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=o,this}getBoneByName(e){for(let t=0,o=this.bones.length;t<o;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let o=0,n=e.bones.length;o<n;o++){let i=e.bones[o],r=t[i];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",i),r=new Hc),this.bones.push(r),this.boneInverses.push(new Gt().fromArray(e.boneInverses[o]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,o=this.boneInverses;for(let n=0,i=t.length;n<i;n++){let r=t[n];e.bones.push(r.uuid);let s=o[n];e.boneInverses.push(s.toArray())}return e}},In=class extends ha{constructor(e,t,o,n=1){super(e,t,o),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},as=new Gt,$f=new Gt,id=[],Yf=new Ia,oy=new Gt,sc=new Jt,cc=new To,oo=class extends Jt{constructor(e,t,o){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new In(new Float32Array(o*16),16),this.instanceColor=null,this.count=o,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<o;n++)this.setMatrixAt(n,oy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ia),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let o=0;o<t;o++)this.getMatrixAt(o,as),Yf.copy(e.boundingBox).applyMatrix4(as),this.boundingBox.union(Yf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new To),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let o=0;o<t;o++)this.getMatrixAt(o,as),cc.copy(e.boundingSphere).applyMatrix4(as),this.boundingSphere.union(cc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let o=this.matrixWorld,n=this.count;if(sc.geometry=this.geometry,sc.material=this.material,sc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cc.copy(this.boundingSphere),cc.applyMatrix4(o),e.ray.intersectsSphere(cc)!==!1))for(let i=0;i<n;i++){this.getMatrixAt(i,as),$f.multiplyMatrices(o,as),sc.matrixWorld=$f,sc.raycast(e,id);for(let r=0,s=id.length;r<s;r++){let c=id[r];c.instanceId=i,c.object=this,t.push(c)}id.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new In(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};function ny(a,e){return a.z-e.z}function iy(a,e){return e.z-a.z}var bp=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let o=this.pool,n=this.list;this.index>=o.length&&o.push({start:-1,count:-1,z:-1});let i=o[this.index];n.push(i),this.index++,i.start=e.start,i.count=e.count,i.z=t}reset(){this.list.length=0,this.index=0}},os="batchId",Xn=new Gt,Zf=new Gt,ry=new Gt,Kf=new Gt,sm=new Wi,rd=new Ia,Mi=new To,lc=new k,cm=new bp,Bo=new Jt,sd=[];function sy(a,e,t=0){let o=e.itemSize;if(a.isInterleavedBufferAttribute||a.array.constructor!==e.array.constructor){let n=a.count;for(let i=0;i<n;i++)for(let r=0;r<o;r++)e.setComponent(i+t,r,a.getComponent(i,r))}else e.array.set(a.array,t*o);e.needsUpdate=!0}var Wd=class extends Jt{get maxGeometryCount(){return this._maxGeometryCount}constructor(e,t,o=t*2,n){super(new ra,n),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._drawRanges=[],this._reservedRanges=[],this._visibility=[],this._active=[],this._bounds=[],this._maxGeometryCount=e,this._maxVertexCount=t,this._maxIndexCount=o,this._geometryInitialized=!1,this._geometryCount=0,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._visibilityChanged=!0,this._matricesTexture=null,this._initMatricesTexture()}_initMatricesTexture(){let e=Math.sqrt(this._maxGeometryCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),o=new Ln(t,e,e,Ko,V0);this._matricesTexture=o}_initializeGeometry(e){let t=this.geometry,o=this._maxVertexCount,n=this._maxGeometryCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let c=e.getAttribute(s),{array:u,itemSize:l,normalized:T}=c,h=new u.constructor(o*l),C=new c.constructor(h,l,T);C.setUsage(c.usage),t.setAttribute(s,C)}if(e.getIndex()!==null){let s=o>65536?new Uint32Array(i):new Uint16Array(i);t.setIndex(new ha(s,1))}let r=n>65536?new Uint32Array(o):new Uint16Array(o);t.setAttribute(os,new ha(r,1)),this._geometryInitialized=!0}}_validateGeometry(e){if(e.getAttribute(os))throw new Error(`BatchedMesh: Geometry cannot use attribute "${os}"`);let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(let o in t.attributes){if(o===os)continue;if(!e.hasAttribute(o))throw new Error(`BatchedMesh: Added geometry missing "${o}". All geometries must have consistent attributes.`);let n=e.getAttribute(o),i=t.getAttribute(o);if(n.itemSize!==i.itemSize||n.normalized!==i.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ia);let e=this._geometryCount,t=this.boundingBox,o=this._active;t.makeEmpty();for(let n=0;n<e;n++)o[n]!==!1&&(this.getMatrixAt(n,Xn),this.getBoundingBoxAt(n,rd).applyMatrix4(Xn),t.union(rd))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new To);let e=this._geometryCount,t=this.boundingSphere,o=this._active;t.makeEmpty();for(let n=0;n<e;n++)o[n]!==!1&&(this.getMatrixAt(n,Xn),this.getBoundingSphereAt(n,Mi).applyMatrix4(Xn),t.union(Mi))}addGeometry(e,t=-1,o=-1){if(this._initializeGeometry(e),this._validateGeometry(e),this._geometryCount>=this._maxGeometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");let n={vertexStart:-1,vertexCount:-1,indexStart:-1,indexCount:-1},i=null,r=this._reservedRanges,s=this._drawRanges,c=this._bounds;this._geometryCount!==0&&(i=r[r.length-1]),t===-1?n.vertexCount=e.getAttribute("position").count:n.vertexCount=t,i===null?n.vertexStart=0:n.vertexStart=i.vertexStart+i.vertexCount;let u=e.getIndex(),l=u!==null;if(l&&(o===-1?n.indexCount=u.count:n.indexCount=o,i===null?n.indexStart=0:n.indexStart=i.indexStart+i.indexCount),n.indexStart!==-1&&n.indexStart+n.indexCount>this._maxIndexCount||n.vertexStart+n.vertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let T=this._visibility,h=this._active,C=this._matricesTexture,b=this._matricesTexture.image.data;T.push(!0),h.push(!0);let E=this._geometryCount;this._geometryCount++,ry.toArray(b,E*16),C.needsUpdate=!0,r.push(n),s.push({start:l?n.indexStart:n.vertexStart,count:-1}),c.push({boxInitialized:!1,box:new Ia,sphereInitialized:!1,sphere:new To});let g=this.geometry.getAttribute(os);for(let p=0;p<n.vertexCount;p++)g.setX(n.vertexStart+p,E);return g.needsUpdate=!0,this.setGeometryAt(E,e),E}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let o=this.geometry,n=o.getIndex()!==null,i=o.getIndex(),r=t.getIndex(),s=this._reservedRanges[e];if(n&&r.count>s.indexCount||t.attributes.position.count>s.vertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");let c=s.vertexStart,u=s.vertexCount;for(let C in o.attributes){if(C===os)continue;let b=t.getAttribute(C),E=o.getAttribute(C);sy(b,E,c);let g=b.itemSize;for(let p=b.count,A=u;p<A;p++){let m=c+p;for(let f=0;f<g;f++)E.setComponent(m,f,0)}E.needsUpdate=!0}if(n){let C=s.indexStart;for(let b=0;b<r.count;b++)i.setX(C+b,c+r.getX(b));for(let b=r.count,E=s.indexCount;b<E;b++)i.setX(C+b,c);i.needsUpdate=!0}let l=this._bounds[e];t.boundingBox!==null?(l.box.copy(t.boundingBox),l.boxInitialized=!0):l.boxInitialized=!1,t.boundingSphere!==null?(l.sphere.copy(t.boundingSphere),l.sphereInitialized=!0):l.sphereInitialized=!1;let T=this._drawRanges[e],h=t.getAttribute("position");return T.count=n?r.count:h.count,this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._active;return e>=t.length||t[e]===!1?this:(t[e]=!1,this._visibilityChanged=!0,this)}getBoundingBoxAt(e,t){if(this._active[e]===!1)return this;let n=this._bounds[e],i=n.box,r=this.geometry;if(n.boxInitialized===!1){i.makeEmpty();let s=r.index,c=r.attributes.position,u=this._drawRanges[e];for(let l=u.start,T=u.start+u.count;l<T;l++){let h=l;s&&(h=s.getX(h)),i.expandByPoint(lc.fromBufferAttribute(c,h))}n.boxInitialized=!0}return t.copy(i),t}getBoundingSphereAt(e,t){if(this._active[e]===!1)return this;let n=this._bounds[e],i=n.sphere,r=this.geometry;if(n.sphereInitialized===!1){i.makeEmpty(),this.getBoundingBoxAt(e,rd),rd.getCenter(i.center);let s=r.index,c=r.attributes.position,u=this._drawRanges[e],l=0;for(let T=u.start,h=u.start+u.count;T<h;T++){let C=T;s&&(C=s.getX(C)),lc.fromBufferAttribute(c,C),l=Math.max(l,i.center.distanceToSquared(lc))}i.radius=Math.sqrt(l),n.sphereInitialized=!0}return t.copy(i),t}setMatrixAt(e,t){let o=this._active,n=this._matricesTexture,i=this._matricesTexture.image.data,r=this._geometryCount;return e>=r||o[e]===!1?this:(t.toArray(i,e*16),n.needsUpdate=!0,this)}getMatrixAt(e,t){let o=this._active,n=this._matricesTexture.image.data,i=this._geometryCount;return e>=i||o[e]===!1?null:t.fromArray(n,e*16)}setVisibleAt(e,t){let o=this._visibility,n=this._active,i=this._geometryCount;return e>=i||n[e]===!1||o[e]===t?this:(o[e]=t,this._visibilityChanged=!0,this)}getVisibleAt(e){let t=this._visibility,o=this._active,n=this._geometryCount;return e>=n||o[e]===!1?!1:t[e]}raycast(e,t){let o=this._visibility,n=this._active,i=this._drawRanges,r=this._geometryCount,s=this.matrixWorld,c=this.geometry;Bo.material=this.material,Bo.geometry.index=c.index,Bo.geometry.attributes=c.attributes,Bo.geometry.boundingBox===null&&(Bo.geometry.boundingBox=new Ia),Bo.geometry.boundingSphere===null&&(Bo.geometry.boundingSphere=new To);for(let u=0;u<r;u++){if(!o[u]||!n[u])continue;let l=i[u];Bo.geometry.setDrawRange(l.start,l.count),this.getMatrixAt(u,Bo.matrixWorld).premultiply(s),this.getBoundingBoxAt(u,Bo.geometry.boundingBox),this.getBoundingSphereAt(u,Bo.geometry.boundingSphere),Bo.raycast(e,sd);for(let T=0,h=sd.length;T<h;T++){let C=sd[T];C.object=this,C.batchId=u,t.push(C)}sd.length=0}Bo.material=null,Bo.geometry.index=null,Bo.geometry.attributes={},Bo.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._drawRanges=e._drawRanges.map(t=>({...t})),this._reservedRanges=e._reservedRanges.map(t=>({...t})),this._visibility=e._visibility.slice(),this._active=e._active.slice(),this._bounds=e._bounds.map(t=>({boxInitialized:t.boxInitialized,box:t.box.clone(),sphereInitialized:t.sphereInitialized,sphere:t.sphere.clone()})),this._maxGeometryCount=e._maxGeometryCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._geometryCount=e._geometryCount,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.slice(),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this}onBeforeRender(e,t,o,n,i){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let r=n.getIndex(),s=r===null?1:r.array.BYTES_PER_ELEMENT,c=this._visibility,u=this._multiDrawStarts,l=this._multiDrawCounts,T=this._drawRanges,h=this.perObjectFrustumCulled;h&&(Kf.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse).multiply(this.matrixWorld),sm.setFromProjectionMatrix(Kf,e.isWebGPURenderer?us:O0));let C=0;if(this.sortObjects){Zf.copy(this.matrixWorld).invert(),lc.setFromMatrixPosition(o.matrixWorld).applyMatrix4(Zf);for(let g=0,p=c.length;g<p;g++)if(c[g]){this.getMatrixAt(g,Xn),this.getBoundingSphereAt(g,Mi).applyMatrix4(Xn);let A=!1;if(h&&(A=!sm.intersectsSphere(Mi)),!A){let m=lc.distanceTo(Mi.center);cm.push(T[g],m)}}let b=cm.list,E=this.customSort;E===null?b.sort(i.transparent?iy:ny):E.call(this,b,o);for(let g=0,p=b.length;g<p;g++){let A=b[g];u[C]=A.start*s,l[C]=A.count,C++}cm.reset()}else for(let b=0,E=c.length;b<E;b++)if(c[b]){let g=!1;if(h&&(this.getMatrixAt(b,Xn),this.getBoundingSphereAt(b,Mi).applyMatrix4(Xn),g=!sm.intersectsSphere(Mi)),!g){let p=T[b];u[C]=p.start*s,l[C]=p.count,C++}}this._multiDrawCount=C,this._visibilityChanged=!1}onBeforeShadow(e,t,o,n,i,r){this.onBeforeRender(e,null,n,i,r)}},Wa=class extends Co{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jf=new k,qf=new k,Qf=new Gt,lm=new K0,cd=new To,y0=class extends ya{constructor(e=new ra,t=new Wa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,o=[0];for(let n=1,i=t.count;n<i;n++)Jf.fromBufferAttribute(t,n-1),qf.fromBufferAttribute(t,n),o[n]=o[n-1],o[n]+=Jf.distanceTo(qf);e.setAttribute("lineDistance",new Ut(o,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let o=this.geometry,n=this.matrixWorld,i=e.params.Line.threshold,r=o.drawRange;if(o.boundingSphere===null&&o.computeBoundingSphere(),cd.copy(o.boundingSphere),cd.applyMatrix4(n),cd.radius+=i,e.ray.intersectsSphere(cd)===!1)return;Qf.copy(n).invert(),lm.copy(e.ray).applyMatrix4(Qf);let s=i/((this.scale.x+this.scale.y+this.scale.z)/3),c=s*s,u=new k,l=new k,T=new k,h=new k,C=this.isLineSegments?2:1,b=o.index,g=o.attributes.position;if(b!==null){let p=Math.max(0,r.start),A=Math.min(b.count,r.start+r.count);for(let m=p,f=A-1;m<f;m+=C){let _=b.getX(m),v=b.getX(m+1);if(u.fromBufferAttribute(g,_),l.fromBufferAttribute(g,v),lm.distanceSqToSegment(u,l,h,T)>c)continue;h.applyMatrix4(this.matrixWorld);let S=e.ray.origin.distanceTo(h);S<e.near||S>e.far||t.push({distance:S,point:T.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,r.start),A=Math.min(g.count,r.start+r.count);for(let m=p,f=A-1;m<f;m+=C){if(u.fromBufferAttribute(g,m),l.fromBufferAttribute(g,m+1),lm.distanceSqToSegment(u,l,h,T)>c)continue;h.applyMatrix4(this.matrixWorld);let v=e.ray.origin.distanceTo(h);v<e.near||v>e.far||t.push({distance:v,point:T.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,o=Object.keys(t);if(o.length>0){let n=t[o[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let s=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}},eh=new k,th=new k,Qo=class extends y0{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,o=[];for(let n=0,i=t.count;n<i;n+=2)eh.fromBufferAttribute(t,n),th.fromBufferAttribute(t,n+1),o[n]=n===0?0:o[n-1],o[n+1]=o[n]+eh.distanceTo(th);e.setAttribute("lineDistance",new Ut(o,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},jd=class extends y0{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Xi=class extends Co{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ah=new Gt,gp=new K0,ld=new To,dd=new k,Cs=class extends ya{constructor(e=new ra,t=new Xi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let o=this.geometry,n=this.matrixWorld,i=e.params.Points.threshold,r=o.drawRange;if(o.boundingSphere===null&&o.computeBoundingSphere(),ld.copy(o.boundingSphere),ld.applyMatrix4(n),ld.radius+=i,e.ray.intersectsSphere(ld)===!1)return;ah.copy(n).invert(),gp.copy(e.ray).applyMatrix4(ah);let s=i/((this.scale.x+this.scale.y+this.scale.z)/3),c=s*s,u=o.index,T=o.attributes.position;if(u!==null){let h=Math.max(0,r.start),C=Math.min(u.count,r.start+r.count);for(let b=h,E=C;b<E;b++){let g=u.getX(b);dd.fromBufferAttribute(T,g),oh(dd,g,c,n,e,t,this)}}else{let h=Math.max(0,r.start),C=Math.min(T.count,r.start+r.count);for(let b=h,E=C;b<E;b++)dd.fromBufferAttribute(T,b),oh(dd,b,c,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,o=Object.keys(t);if(o.length>0){let n=t[o[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let s=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}};function oh(a,e,t,o,n,i,r){let s=gp.distanceSqToPoint(a);if(s<t){let c=new k;gp.closestPointToPoint(a,c),c.applyMatrix4(o);let u=n.ray.origin.distanceTo(c);if(u<n.near||u>n.far)return;i.push({distance:u,distanceToRay:Math.sqrt(s),point:c,index:e,face:null,object:r})}}var Ap=class extends lo{constructor(e,t,o,n,i,r,s,c,u){super(e,t,o,n,i,r,s,c,u),this.isVideoTexture=!0,this.minFilter=r!==void 0?r:to,this.magFilter=i!==void 0?i:to,this.generateMipmaps=!1;let l=this;function T(){l.needsUpdate=!0,e.requestVideoFrameCallback(T)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(T)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}},Ep=class extends lo{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=eo,this.minFilter=eo,this.generateMipmaps=!1,this.needsUpdate=!0}},ys=class extends lo{constructor(e,t,o,n,i,r,s,c,u,l,T,h){super(null,r,s,c,u,l,n,i,T,h),this.isCompressedTexture=!0,this.image={width:t,height:o},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Tp=class extends ys{constructor(e,t,o,n,i,r){super(e,t,o,i,r),this.isCompressedArrayTexture=!0,this.image.depth=n,this.wrapR=Fo}},Cp=class extends ys{constructor(e,t,o){super(void 0,e[0].width,e[0].height,t,o,xn),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},ja=class extends lo{constructor(e,t,o,n,i,r,s,c,u){super(e,t,o,n,i,r,s,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},p0=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let o=this.getUtoTmapping(e);return this.getPoint(o,t)}getPoints(e=5){let t=[];for(let o=0;o<=e;o++)t.push(this.getPoint(o/e));return t}getSpacedPoints(e=5){let t=[];for(let o=0;o<=e;o++)t.push(this.getPointAt(o/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],o,n=this.getPoint(0),i=0;t.push(0);for(let r=1;r<=e;r++)o=this.getPoint(r/e),i+=o.distanceTo(n),t.push(i),n=o;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let o=this.getLengths(),n=0,i=o.length,r;t?r=t:r=e*o[i-1];let s=0,c=i-1,u;for(;s<=c;)if(n=Math.floor(s+(c-s)/2),u=o[n]-r,u<0)s=n+1;else if(u>0)c=n-1;else{c=n;break}if(n=c,o[n]===r)return n/(i-1);let l=o[n],h=o[n+1]-l,C=(r-l)/h;return(n+C)/(i-1)}getTangent(e,t){let n=e-1e-4,i=e+1e-4;n<0&&(n=0),i>1&&(i=1);let r=this.getPoint(n),s=this.getPoint(i),c=t||(r.isVector2?new ht:new k);return c.copy(s).sub(r).normalize(),c}getTangentAt(e,t){let o=this.getUtoTmapping(e);return this.getTangent(o,t)}computeFrenetFrames(e,t){let o=new k,n=[],i=[],r=[],s=new k,c=new Gt;for(let C=0;C<=e;C++){let b=C/e;n[C]=this.getTangentAt(b,new k)}i[0]=new k,r[0]=new k;let u=Number.MAX_VALUE,l=Math.abs(n[0].x),T=Math.abs(n[0].y),h=Math.abs(n[0].z);l<=u&&(u=l,o.set(1,0,0)),T<=u&&(u=T,o.set(0,1,0)),h<=u&&o.set(0,0,1),s.crossVectors(n[0],o).normalize(),i[0].crossVectors(n[0],s),r[0].crossVectors(n[0],i[0]);for(let C=1;C<=e;C++){if(i[C]=i[C-1].clone(),r[C]=r[C-1].clone(),s.crossVectors(n[C-1],n[C]),s.length()>Number.EPSILON){s.normalize();let b=Math.acos(Ya(n[C-1].dot(n[C]),-1,1));i[C].applyMatrix4(c.makeRotationAxis(s,b))}r[C].crossVectors(n[C],i[C])}if(t===!0){let C=Math.acos(Ya(i[0].dot(i[e]),-1,1));C/=e,n[0].dot(s.crossVectors(i[0],i[e]))>0&&(C=-C);for(let b=1;b<=e;b++)i[b].applyMatrix4(c.makeRotationAxis(n[b],C*b)),r[b].crossVectors(n[b],i[b])}return{tangents:n,normals:i,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},_s=class extends p0{constructor(e=0,t=0,o=1,n=1,i=0,r=Math.PI*2,s=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=o,this.yRadius=n,this.aStartAngle=i,this.aEndAngle=r,this.aClockwise=s,this.aRotation=c}getPoint(e,t){let o=t||new ht,n=Math.PI*2,i=this.aEndAngle-this.aStartAngle,r=Math.abs(i)<Number.EPSILON;for(;i<0;)i+=n;for(;i>n;)i-=n;i<Number.EPSILON&&(r?i=0:i=n),this.aClockwise===!0&&!r&&(i===n?i=-n:i=i-n);let s=this.aStartAngle+e*i,c=this.aX+this.xRadius*Math.cos(s),u=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let l=Math.cos(this.aRotation),T=Math.sin(this.aRotation),h=c-this.aX,C=u-this.aY;c=h*l-C*T+this.aX,u=h*T+C*l+this.aY}return o.set(c,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xd=class extends _s{constructor(e,t,o,n,i,r){super(e,t,o,o,n,i,r),this.isArcCurve=!0,this.type="ArcCurve"}};function S2(){let a=0,e=0,t=0,o=0;function n(i,r,s,c){a=i,e=s,t=-3*i+3*r-2*s-c,o=2*i-2*r+s+c}return{initCatmullRom:function(i,r,s,c,u){n(r,s,u*(s-i),u*(c-r))},initNonuniformCatmullRom:function(i,r,s,c,u,l,T){let h=(r-i)/u-(s-i)/(u+l)+(s-r)/l,C=(s-r)/l-(c-r)/(l+T)+(c-s)/T;h*=l,C*=l,n(r,s,h,C)},calc:function(i){let r=i*i,s=r*i;return a+e*i+t*r+o*s}}}var ud=new k,dm=new S2,um=new S2,mm=new S2,$d=class extends p0{constructor(e=[],t=!1,o="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=o,this.tension=n}getPoint(e,t=new k){let o=t,n=this.points,i=n.length,r=(i-(this.closed?0:1))*e,s=Math.floor(r),c=r-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/i)+1)*i:c===0&&s===i-1&&(s=i-2,c=1);let u,l;this.closed||s>0?u=n[(s-1)%i]:(ud.subVectors(n[0],n[1]).add(n[0]),u=ud);let T=n[s%i],h=n[(s+1)%i];if(this.closed||s+2<i?l=n[(s+2)%i]:(ud.subVectors(n[i-1],n[i-2]).add(n[i-1]),l=ud),this.curveType==="centripetal"||this.curveType==="chordal"){let C=this.curveType==="chordal"?.5:.25,b=Math.pow(u.distanceToSquared(T),C),E=Math.pow(T.distanceToSquared(h),C),g=Math.pow(h.distanceToSquared(l),C);E<1e-4&&(E=1),b<1e-4&&(b=E),g<1e-4&&(g=E),dm.initNonuniformCatmullRom(u.x,T.x,h.x,l.x,b,E,g),um.initNonuniformCatmullRom(u.y,T.y,h.y,l.y,b,E,g),mm.initNonuniformCatmullRom(u.z,T.z,h.z,l.z,b,E,g)}else this.curveType==="catmullrom"&&(dm.initCatmullRom(u.x,T.x,h.x,l.x,this.tension),um.initCatmullRom(u.y,T.y,h.y,l.y,this.tension),mm.initCatmullRom(u.z,T.z,h.z,l.z,this.tension));return o.set(dm.calc(c),um.calc(c),mm.calc(c)),o}copy(e){super.copy(e),this.points=[];for(let t=0,o=e.points.length;t<o;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,o=this.points.length;t<o;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,o=e.points.length;t<o;t++){let n=e.points[t];this.points.push(new k().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nh(a,e,t,o,n){let i=(o-e)*.5,r=(n-t)*.5,s=a*a,c=a*s;return(2*t-2*o+i+r)*c+(-3*t+3*o-2*i-r)*s+i*a+t}function cy(a,e){let t=1-a;return t*t*e}function ly(a,e){return 2*(1-a)*a*e}function dy(a,e){return a*a*e}function bc(a,e,t,o){return cy(a,e)+ly(a,t)+dy(a,o)}function uy(a,e){let t=1-a;return t*t*t*e}function my(a,e){let t=1-a;return 3*t*t*a*e}function py(a,e){return 3*(1-a)*a*a*e}function fy(a,e){return a*a*a*e}function gc(a,e,t,o,n){return uy(a,e)+my(a,t)+py(a,o)+fy(a,n)}var Nc=class extends p0{constructor(e=new ht,t=new ht,o=new ht,n=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=o,this.v3=n}getPoint(e,t=new ht){let o=t,n=this.v0,i=this.v1,r=this.v2,s=this.v3;return o.set(gc(e,n.x,i.x,r.x,s.x),gc(e,n.y,i.y,r.y,s.y)),o}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yd=class extends p0{constructor(e=new k,t=new k,o=new k,n=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=o,this.v3=n}getPoint(e,t=new k){let o=t,n=this.v0,i=this.v1,r=this.v2,s=this.v3;return o.set(gc(e,n.x,i.x,r.x,s.x),gc(e,n.y,i.y,r.y,s.y),gc(e,n.z,i.z,r.z,s.z)),o}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zc=class extends p0{constructor(e=new ht,t=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ht){let o=t;return e===1?o.copy(this.v2):(o.copy(this.v2).sub(this.v1),o.multiplyScalar(e).add(this.v1)),o}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ht){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},J0=class extends p0{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let o=t;return e===1?o.copy(this.v2):(o.copy(this.v2).sub(this.v1),o.multiplyScalar(e).add(this.v1)),o}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kc=class extends p0{constructor(e=new ht,t=new ht,o=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=o}getPoint(e,t=new ht){let o=t,n=this.v0,i=this.v1,r=this.v2;return o.set(bc(e,n.x,i.x,r.x),bc(e,n.y,i.y,r.y)),o}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gc=class extends p0{constructor(e=new k,t=new k,o=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=o}getPoint(e,t=new k){let o=t,n=this.v0,i=this.v1,r=this.v2;return o.set(bc(e,n.x,i.x,r.x),bc(e,n.y,i.y,r.y),bc(e,n.z,i.z,r.z)),o}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uc=class extends p0{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ht){let o=t,n=this.points,i=(n.length-1)*e,r=Math.floor(i),s=i-r,c=n[r===0?r:r-1],u=n[r],l=n[r>n.length-2?n.length-1:r+1],T=n[r>n.length-3?n.length-1:r+2];return o.set(nh(s,c.x,u.x,l.x,T.x),nh(s,c.y,u.y,l.y,T.y)),o}copy(e){super.copy(e),this.points=[];for(let t=0,o=e.points.length;t<o;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,o=this.points.length;t<o;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,o=e.points.length;t<o;t++){let n=e.points[t];this.points.push(new ht().fromArray(n))}return this}},Zd=Object.freeze({__proto__:null,ArcCurve:Xd,CatmullRomCurve3:$d,CubicBezierCurve:Nc,CubicBezierCurve3:Yd,EllipseCurve:_s,LineCurve:zc,LineCurve3:J0,QuadraticBezierCurve:kc,QuadraticBezierCurve3:Gc,SplineCurve:Uc}),q0=class extends p0{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let o=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zd[o](t,e))}return this}getPoint(e,t){let o=e*this.getLength(),n=this.getCurveLengths(),i=0;for(;i<n.length;){if(n[i]>=o){let r=n[i]-o,s=this.curves[i],c=s.getLength(),u=c===0?0:1-r/c;return s.getPointAt(u,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let o=0,n=this.curves.length;o<n;o++)t+=this.curves[o].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let o=0;o<=e;o++)t.push(this.getPoint(o/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],o;for(let n=0,i=this.curves;n<i.length;n++){let r=i[n],s=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(s);for(let u=0;u<c.length;u++){let l=c[u];o&&o.equals(l)||(t.push(l),o=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,o=e.curves.length;t<o;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,o=this.curves.length;t<o;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,o=e.curves.length;t<o;t++){let n=e.curves[t];this.curves.push(new Zd[n.type]().fromJSON(n))}return this}},$i=class extends q0{constructor(e){super(),this.type="Path",this.currentPoint=new ht,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,o=e.length;t<o;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let o=new zc(this.currentPoint.clone(),new ht(e,t));return this.curves.push(o),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,o,n){let i=new kc(this.currentPoint.clone(),new ht(e,t),new ht(o,n));return this.curves.push(i),this.currentPoint.set(o,n),this}bezierCurveTo(e,t,o,n,i,r){let s=new Nc(this.currentPoint.clone(),new ht(e,t),new ht(o,n),new ht(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),o=new Uc(t);return this.curves.push(o),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,o,n,i,r){let s=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+s,t+c,o,n,i,r),this}absarc(e,t,o,n,i,r){return this.absellipse(e,t,o,o,n,i,r),this}ellipse(e,t,o,n,i,r,s,c){let u=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+u,t+l,o,n,i,r,s,c),this}absellipse(e,t,o,n,i,r,s,c){let u=new _s(e,t,o,n,i,r,s,c);if(this.curves.length>0){let T=u.getPoint(0);T.equals(this.currentPoint)||this.lineTo(T.x,T.y)}this.curves.push(u);let l=u.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Wc=class a extends ra{constructor(e=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],t=12,o=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:o,phiLength:n},t=Math.floor(t),n=Ya(n,0,Math.PI*2);let i=[],r=[],s=[],c=[],u=[],l=1/t,T=new k,h=new ht,C=new k,b=new k,E=new k,g=0,p=0;for(let A=0;A<=e.length-1;A++)switch(A){case 0:g=e[A+1].x-e[A].x,p=e[A+1].y-e[A].y,C.x=p*1,C.y=-g,C.z=p*0,E.copy(C),C.normalize(),c.push(C.x,C.y,C.z);break;case e.length-1:c.push(E.x,E.y,E.z);break;default:g=e[A+1].x-e[A].x,p=e[A+1].y-e[A].y,C.x=p*1,C.y=-g,C.z=p*0,b.copy(C),C.x+=E.x,C.y+=E.y,C.z+=E.z,C.normalize(),c.push(C.x,C.y,C.z),E.copy(b)}for(let A=0;A<=t;A++){let m=o+A*l*n,f=Math.sin(m),_=Math.cos(m);for(let v=0;v<=e.length-1;v++){T.x=e[v].x*f,T.y=e[v].y,T.z=e[v].x*_,r.push(T.x,T.y,T.z),h.x=A/t,h.y=v/(e.length-1),s.push(h.x,h.y);let y=c[3*v+0]*f,S=c[3*v+1],L=c[3*v+0]*_;u.push(y,S,L)}}for(let A=0;A<t;A++)for(let m=0;m<e.length-1;m++){let f=m+A*e.length,_=f,v=f+e.length,y=f+e.length+1,S=f+1;i.push(_,v,S),i.push(y,S,v)}this.setIndex(i),this.setAttribute("position",new Ut(r,3)),this.setAttribute("uv",new Ut(s,2)),this.setAttribute("normal",new Ut(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.points,e.segments,e.phiStart,e.phiLength)}},Kd=class a extends Wc{constructor(e=1,t=1,o=4,n=8){let i=new $i;i.absarc(0,-t/2,e,Math.PI*1.5,0),i.absarc(0,t/2,e,0,Math.PI*.5),super(i.getPoints(o),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:o,radialSegments:n}}static fromJSON(e){return new a(e.radius,e.length,e.capSegments,e.radialSegments)}},Jd=class a extends ra{constructor(e=1,t=32,o=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:o,thetaLength:n},t=Math.max(3,t);let i=[],r=[],s=[],c=[],u=new k,l=new ht;r.push(0,0,0),s.push(0,0,1),c.push(.5,.5);for(let T=0,h=3;T<=t;T++,h+=3){let C=o+T/t*n;u.x=e*Math.cos(C),u.y=e*Math.sin(C),r.push(u.x,u.y,u.z),s.push(0,0,1),l.x=(r[h]/e+1)/2,l.y=(r[h+1]/e+1)/2,c.push(l.x,l.y)}for(let T=1;T<=t;T++)i.push(T,T+1,0);this.setIndex(i),this.setAttribute("position",new Ut(r,3)),this.setAttribute("normal",new Ut(s,3)),this.setAttribute("uv",new Ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ba=class a extends ra{constructor(e=1,t=1,o=1,n=32,i=1,r=!1,s=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:o,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:s,thetaLength:c};let u=this;n=Math.floor(n),i=Math.floor(i);let l=[],T=[],h=[],C=[],b=0,E=[],g=o/2,p=0;A(),r===!1&&(e>0&&m(!0),t>0&&m(!1)),this.setIndex(l),this.setAttribute("position",new Ut(T,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(C,2));function A(){let f=new k,_=new k,v=0,y=(t-e)/o;for(let S=0;S<=i;S++){let L=[],P=S/i,R=P*(t-e)+e;for(let M=0;M<=n;M++){let V=M/n,x=V*c+s,D=Math.sin(x),W=Math.cos(x);_.x=R*D,_.y=-P*o+g,_.z=R*W,T.push(_.x,_.y,_.z),f.set(D,y,W).normalize(),h.push(f.x,f.y,f.z),C.push(V,1-P),L.push(b++)}E.push(L)}for(let S=0;S<n;S++)for(let L=0;L<i;L++){let P=E[L][S],R=E[L+1][S],M=E[L+1][S+1],V=E[L][S+1];l.push(P,R,V),l.push(R,M,V),v+=6}u.addGroup(p,v,0),p+=v}function m(f){let _=b,v=new ht,y=new k,S=0,L=f===!0?e:t,P=f===!0?1:-1;for(let M=1;M<=n;M++)T.push(0,g*P,0),h.push(0,P,0),C.push(.5,.5),b++;let R=b;for(let M=0;M<=n;M++){let x=M/n*c+s,D=Math.cos(x),W=Math.sin(x);y.x=L*W,y.y=g*P,y.z=L*D,T.push(y.x,y.y,y.z),h.push(0,P,0),v.x=D*.5+.5,v.y=W*.5*P+.5,C.push(v.x,v.y),b++}for(let M=0;M<n;M++){let V=_+M,x=R+M;f===!0?l.push(x,x+1,V):l.push(x+1,x,V),S+=3}u.addGroup(p,S,f===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},no=class a extends ba{constructor(e=1,t=1,o=32,n=1,i=!1,r=0,s=Math.PI*2){super(0,e,t,o,n,i,r,s),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:o,heightSegments:n,openEnded:i,thetaStart:r,thetaLength:s}}static fromJSON(e){return new a(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ti=class a extends ra{constructor(e=[],t=[],o=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:o,detail:n};let i=[],r=[];s(n),u(o),l(),this.setAttribute("position",new Ut(i,3)),this.setAttribute("normal",new Ut(i.slice(),3)),this.setAttribute("uv",new Ut(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function s(A){let m=new k,f=new k,_=new k;for(let v=0;v<t.length;v+=3)C(t[v+0],m),C(t[v+1],f),C(t[v+2],_),c(m,f,_,A)}function c(A,m,f,_){let v=_+1,y=[];for(let S=0;S<=v;S++){y[S]=[];let L=A.clone().lerp(f,S/v),P=m.clone().lerp(f,S/v),R=v-S;for(let M=0;M<=R;M++)M===0&&S===v?y[S][M]=L:y[S][M]=L.clone().lerp(P,M/R)}for(let S=0;S<v;S++)for(let L=0;L<2*(v-S)-1;L++){let P=Math.floor(L/2);L%2===0?(h(y[S][P+1]),h(y[S+1][P]),h(y[S][P])):(h(y[S][P+1]),h(y[S+1][P+1]),h(y[S+1][P]))}}function u(A){let m=new k;for(let f=0;f<i.length;f+=3)m.x=i[f+0],m.y=i[f+1],m.z=i[f+2],m.normalize().multiplyScalar(A),i[f+0]=m.x,i[f+1]=m.y,i[f+2]=m.z}function l(){let A=new k;for(let m=0;m<i.length;m+=3){A.x=i[m+0],A.y=i[m+1],A.z=i[m+2];let f=g(A)/2/Math.PI+.5,_=p(A)/Math.PI+.5;r.push(f,1-_)}b(),T()}function T(){for(let A=0;A<r.length;A+=6){let m=r[A+0],f=r[A+2],_=r[A+4],v=Math.max(m,f,_),y=Math.min(m,f,_);v>.9&&y<.1&&(m<.2&&(r[A+0]+=1),f<.2&&(r[A+2]+=1),_<.2&&(r[A+4]+=1))}}function h(A){i.push(A.x,A.y,A.z)}function C(A,m){let f=A*3;m.x=e[f+0],m.y=e[f+1],m.z=e[f+2]}function b(){let A=new k,m=new k,f=new k,_=new k,v=new ht,y=new ht,S=new ht;for(let L=0,P=0;L<i.length;L+=9,P+=6){A.set(i[L+0],i[L+1],i[L+2]),m.set(i[L+3],i[L+4],i[L+5]),f.set(i[L+6],i[L+7],i[L+8]),v.set(r[P+0],r[P+1]),y.set(r[P+2],r[P+3]),S.set(r[P+4],r[P+5]),_.copy(A).add(m).add(f).divideScalar(3);let R=g(_);E(v,P+0,A,R),E(y,P+2,m,R),E(S,P+4,f,R)}}function E(A,m,f,_){_<0&&A.x===1&&(r[m]=A.x-1),f.x===0&&f.z===0&&(r[m]=_/2/Math.PI+.5)}function g(A){return Math.atan2(A.z,-A.x)}function p(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.vertices,e.indices,e.radius,e.details)}},vs=class a extends ti{constructor(e=1,t=0){let o=(1+Math.sqrt(5))/2,n=1/o,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-o,0,-n,o,0,n,-o,0,n,o,-n,-o,0,-n,o,0,n,-o,0,n,o,0,-o,0,-n,o,0,-n,-o,0,n,o,0,n],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(i,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new a(e.radius,e.detail)}},md=new k,pd=new k,pm=new k,fd=new yn,Ss=class extends ra{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),i=Math.cos(ki*t),r=e.getIndex(),s=e.getAttribute("position"),c=r?r.count:s.count,u=[0,0,0],l=["a","b","c"],T=new Array(3),h={},C=[];for(let b=0;b<c;b+=3){r?(u[0]=r.getX(b),u[1]=r.getX(b+1),u[2]=r.getX(b+2)):(u[0]=b,u[1]=b+1,u[2]=b+2);let{a:E,b:g,c:p}=fd;if(E.fromBufferAttribute(s,u[0]),g.fromBufferAttribute(s,u[1]),p.fromBufferAttribute(s,u[2]),fd.getNormal(pm),T[0]=`${Math.round(E.x*n)},${Math.round(E.y*n)},${Math.round(E.z*n)}`,T[1]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,T[2]=`${Math.round(p.x*n)},${Math.round(p.y*n)},${Math.round(p.z*n)}`,!(T[0]===T[1]||T[1]===T[2]||T[2]===T[0]))for(let A=0;A<3;A++){let m=(A+1)%3,f=T[A],_=T[m],v=fd[l[A]],y=fd[l[m]],S=`${f}_${_}`,L=`${_}_${f}`;L in h&&h[L]?(pm.dot(h[L].normal)<=i&&(C.push(v.x,v.y,v.z),C.push(y.x,y.y,y.z)),h[L]=null):S in h||(h[S]={index0:u[A],index1:u[m],normal:pm.clone()})}}for(let b in h)if(h[b]){let{index0:E,index1:g}=h[b];md.fromBufferAttribute(s,E),pd.fromBufferAttribute(s,g),C.push(md.x,md.y,md.z),C.push(pd.x,pd.y,pd.z)}this.setAttribute("position",new Ut(C,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},B0=class extends $i{constructor(e){super(e),this.uuid=l0(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let o=0,n=this.holes.length;o<n;o++)t[o]=this.holes[o].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,o=e.holes.length;t<o;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,o=this.holes.length;t<o;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,o=e.holes.length;t<o;t++){let n=e.holes[t];this.holes.push(new $i().fromJSON(n))}return this}},hy={triangulate:function(a,e,t=2){let o=e&&e.length,n=o?e[0]*t:a.length,i=j5(a,0,n,t,!0),r=[];if(!i||i.next===i.prev)return r;let s,c,u,l,T,h,C;if(o&&(i=Ty(a,e,i,t)),a.length>80*t){s=u=a[0],c=l=a[1];for(let b=t;b<n;b+=t)T=a[b],h=a[b+1],T<s&&(s=T),h<c&&(c=h),T>u&&(u=T),h>l&&(l=h);C=Math.max(u-s,l-c),C=C!==0?32767/C:0}return jc(i,r,t,s,c,C,0),r}};function j5(a,e,t,o,n){let i,r;if(n===Ry(a,e,t,o)>0)for(i=e;i<t;i+=o)r=ih(i,a[i],a[i+1],r);else for(i=t-o;i>=e;i-=o)r=ih(i,a[i],a[i+1],r);return r&&O1(r,r.next)&&($c(r),r=r.next),r}function Yi(a,e){if(!a)return a;e||(e=a);let t=a,o;do if(o=!1,!t.steiner&&(O1(t,t.next)||Ga(t.prev,t,t.next)===0)){if($c(t),t=e=t.prev,t===t.next)break;o=!0}else t=t.next;while(o||t!==e);return e}function jc(a,e,t,o,n,i,r){if(!a)return;!r&&i&&Sy(a,o,n,i);let s=a,c,u;for(;a.prev!==a.next;){if(c=a.prev,u=a.next,i?gy(a,o,n,i):by(a)){e.push(c.i/t|0),e.push(a.i/t|0),e.push(u.i/t|0),$c(a),a=u.next,s=u.next;continue}if(a=u,a===s){r?r===1?(a=Ay(Yi(a),e,t),jc(a,e,t,o,n,i,2)):r===2&&Ey(a,e,t,o,n,i):jc(Yi(a),e,t,o,n,i,1);break}}}function by(a){let e=a.prev,t=a,o=a.next;if(Ga(e,t,o)>=0)return!1;let n=e.x,i=t.x,r=o.x,s=e.y,c=t.y,u=o.y,l=n<i?n<r?n:r:i<r?i:r,T=s<c?s<u?s:u:c<u?c:u,h=n>i?n>r?n:r:i>r?i:r,C=s>c?s>u?s:u:c>u?c:u,b=o.next;for(;b!==e;){if(b.x>=l&&b.x<=h&&b.y>=T&&b.y<=C&&ss(n,s,i,c,r,u,b.x,b.y)&&Ga(b.prev,b,b.next)>=0)return!1;b=b.next}return!0}function gy(a,e,t,o){let n=a.prev,i=a,r=a.next;if(Ga(n,i,r)>=0)return!1;let s=n.x,c=i.x,u=r.x,l=n.y,T=i.y,h=r.y,C=s<c?s<u?s:u:c<u?c:u,b=l<T?l<h?l:h:T<h?T:h,E=s>c?s>u?s:u:c>u?c:u,g=l>T?l>h?l:h:T>h?T:h,p=yp(C,b,e,t,o),A=yp(E,g,e,t,o),m=a.prevZ,f=a.nextZ;for(;m&&m.z>=p&&f&&f.z<=A;){if(m.x>=C&&m.x<=E&&m.y>=b&&m.y<=g&&m!==n&&m!==r&&ss(s,l,c,T,u,h,m.x,m.y)&&Ga(m.prev,m,m.next)>=0||(m=m.prevZ,f.x>=C&&f.x<=E&&f.y>=b&&f.y<=g&&f!==n&&f!==r&&ss(s,l,c,T,u,h,f.x,f.y)&&Ga(f.prev,f,f.next)>=0))return!1;f=f.nextZ}for(;m&&m.z>=p;){if(m.x>=C&&m.x<=E&&m.y>=b&&m.y<=g&&m!==n&&m!==r&&ss(s,l,c,T,u,h,m.x,m.y)&&Ga(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;f&&f.z<=A;){if(f.x>=C&&f.x<=E&&f.y>=b&&f.y<=g&&f!==n&&f!==r&&ss(s,l,c,T,u,h,f.x,f.y)&&Ga(f.prev,f,f.next)>=0)return!1;f=f.nextZ}return!0}function Ay(a,e,t){let o=a;do{let n=o.prev,i=o.next.next;!O1(n,i)&&X5(n,o,o.next,i)&&Xc(n,i)&&Xc(i,n)&&(e.push(n.i/t|0),e.push(o.i/t|0),e.push(i.i/t|0),$c(o),$c(o.next),o=a=i),o=o.next}while(o!==a);return Yi(o)}function Ey(a,e,t,o,n,i){let r=a;do{let s=r.next.next;for(;s!==r.prev;){if(r.i!==s.i&&My(r,s)){let c=$5(r,s);r=Yi(r,r.next),c=Yi(c,c.next),jc(r,e,t,o,n,i,0),jc(c,e,t,o,n,i,0);return}s=s.next}r=r.next}while(r!==a)}function Ty(a,e,t,o){let n=[],i,r,s,c,u;for(i=0,r=e.length;i<r;i++)s=e[i]*o,c=i<r-1?e[i+1]*o:a.length,u=j5(a,s,c,o,!1),u===u.next&&(u.steiner=!0),n.push(Ly(u));for(n.sort(Cy),i=0;i<n.length;i++)t=yy(n[i],t);return t}function Cy(a,e){return a.x-e.x}function yy(a,e){let t=_y(a,e);if(!t)return e;let o=$5(t,a);return Yi(o,o.next),Yi(t,t.next)}function _y(a,e){let t=e,o=-1/0,n,i=a.x,r=a.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>o&&(o=h,n=t.x<t.next.x?t:t.next,h===i))return n}t=t.next}while(t!==e);if(!n)return null;let s=n,c=n.x,u=n.y,l=1/0,T;t=n;do i>=t.x&&t.x>=c&&i!==t.x&&ss(r<u?i:o,r,c,u,r<u?o:i,r,t.x,t.y)&&(T=Math.abs(r-t.y)/(i-t.x),Xc(t,a)&&(T<l||T===l&&(t.x>n.x||t.x===n.x&&vy(n,t)))&&(n=t,l=T)),t=t.next;while(t!==s);return n}function vy(a,e){return Ga(a.prev,a,e.prev)<0&&Ga(e.next,a,a.next)<0}function Sy(a,e,t,o){let n=a;do n.z===0&&(n.z=yp(n.x,n.y,e,t,o)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==a);n.prevZ.nextZ=null,n.prevZ=null,Py(n)}function Py(a){let e,t,o,n,i,r,s,c,u=1;do{for(t=a,a=null,i=null,r=0;t;){for(r++,o=t,s=0,e=0;e<u&&(s++,o=o.nextZ,!!o);e++);for(c=u;s>0||c>0&&o;)s!==0&&(c===0||!o||t.z<=o.z)?(n=t,t=t.nextZ,s--):(n=o,o=o.nextZ,c--),i?i.nextZ=n:a=n,n.prevZ=i,i=n;t=o}i.nextZ=null,u*=2}while(r>1);return a}function yp(a,e,t,o,n){return a=(a-t)*n|0,e=(e-o)*n|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,a|e<<1}function Ly(a){let e=a,t=a;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==a);return t}function ss(a,e,t,o,n,i,r,s){return(n-r)*(e-s)>=(a-r)*(i-s)&&(a-r)*(o-s)>=(t-r)*(e-s)&&(t-r)*(i-s)>=(n-r)*(o-s)}function My(a,e){return a.next.i!==e.i&&a.prev.i!==e.i&&!xy(a,e)&&(Xc(a,e)&&Xc(e,a)&&Iy(a,e)&&(Ga(a.prev,a,e.prev)||Ga(a,e.prev,e))||O1(a,e)&&Ga(a.prev,a,a.next)>0&&Ga(e.prev,e,e.next)>0)}function Ga(a,e,t){return(e.y-a.y)*(t.x-e.x)-(e.x-a.x)*(t.y-e.y)}function O1(a,e){return a.x===e.x&&a.y===e.y}function X5(a,e,t,o){let n=bd(Ga(a,e,t)),i=bd(Ga(a,e,o)),r=bd(Ga(t,o,a)),s=bd(Ga(t,o,e));return!!(n!==i&&r!==s||n===0&&hd(a,t,e)||i===0&&hd(a,o,e)||r===0&&hd(t,a,o)||s===0&&hd(t,e,o))}function hd(a,e,t){return e.x<=Math.max(a.x,t.x)&&e.x>=Math.min(a.x,t.x)&&e.y<=Math.max(a.y,t.y)&&e.y>=Math.min(a.y,t.y)}function bd(a){return a>0?1:a<0?-1:0}function xy(a,e){let t=a;do{if(t.i!==a.i&&t.next.i!==a.i&&t.i!==e.i&&t.next.i!==e.i&&X5(t,t.next,a,e))return!0;t=t.next}while(t!==a);return!1}function Xc(a,e){return Ga(a.prev,a,a.next)<0?Ga(a,e,a.next)>=0&&Ga(a,a.prev,e)>=0:Ga(a,e,a.prev)<0||Ga(a,a.next,e)<0}function Iy(a,e){let t=a,o=!1,n=(a.x+e.x)/2,i=(a.y+e.y)/2;do t.y>i!=t.next.y>i&&t.next.y!==t.y&&n<(t.next.x-t.x)*(i-t.y)/(t.next.y-t.y)+t.x&&(o=!o),t=t.next;while(t!==a);return o}function $5(a,e){let t=new _p(a.i,a.x,a.y),o=new _p(e.i,e.x,e.y),n=a.next,i=e.prev;return a.next=e,e.prev=a,t.next=n,n.prev=t,o.next=t,t.prev=o,i.next=o,o.prev=i,o}function ih(a,e,t,o){let n=new _p(a,e,t);return o?(n.next=o.next,n.prev=o,o.next.prev=n,o.next=n):(n.prev=n,n.next=n),n}function $c(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function _p(a,e,t){this.i=a,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ry(a,e,t,o){let n=0;for(let i=e,r=t-o;i<t;i+=o)n+=(a[r]-a[i])*(a[i+1]+a[r+1]),r=i;return n}var Y0=class a{static area(e){let t=e.length,o=0;for(let n=t-1,i=0;i<t;n=i++)o+=e[n].x*e[i].y-e[i].x*e[n].y;return o*.5}static isClockWise(e){return a.area(e)<0}static triangulateShape(e,t){let o=[],n=[],i=[];rh(e),sh(o,e);let r=e.length;t.forEach(rh);for(let c=0;c<t.length;c++)n.push(r),r+=t[c].length,sh(o,t[c]);let s=hy.triangulate(o,n);for(let c=0;c<s.length;c+=3)i.push(s.slice(c,c+3));return i}};function rh(a){let e=a.length;e>2&&a[e-1].equals(a[0])&&a.pop()}function sh(a,e){for(let t=0;t<e.length;t++)a.push(e[t].x),a.push(e[t].y)}var Ps=class a extends ra{constructor(e=new B0([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let o=this,n=[],i=[];for(let s=0,c=e.length;s<c;s++){let u=e[s];r(u)}this.setAttribute("position",new Ut(n,3)),this.setAttribute("uv",new Ut(i,2)),this.computeVertexNormals();function r(s){let c=[],u=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,T=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,C=t.bevelThickness!==void 0?t.bevelThickness:.2,b=t.bevelSize!==void 0?t.bevelSize:C-.1,E=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,A=t.UVGenerator!==void 0?t.UVGenerator:Dy,m,f=!1,_,v,y,S;p&&(m=p.getSpacedPoints(l),f=!0,h=!1,_=p.computeFrenetFrames(l,!1),v=new k,y=new k,S=new k),h||(g=0,C=0,b=0,E=0);let L=s.extractPoints(u),P=L.shape,R=L.holes;if(!Y0.isClockWise(P)){P=P.reverse();for(let ue=0,Ie=R.length;ue<Ie;ue++){let Be=R[ue];Y0.isClockWise(Be)&&(R[ue]=Be.reverse())}}let V=Y0.triangulateShape(P,R),x=P;for(let ue=0,Ie=R.length;ue<Ie;ue++){let Be=R[ue];P=P.concat(Be)}function D(ue,Ie,Be){return Ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),ue.clone().addScaledVector(Ie,Be)}let W=P.length,ee=V.length;function j(ue,Ie,Be){let Ve,te,O,Y=ue.x-Ie.x,w=ue.y-Ie.y,I=Be.x-ue.x,N=Be.y-ue.y,ae=Y*Y+w*w,fe=Y*N-w*I;if(Math.abs(fe)>Number.EPSILON){let Z=Math.sqrt(ae),be=Math.sqrt(I*I+N*N),Se=Ie.x-w/Z,Te=Ie.y+Y/Z,$=Be.x-N/be,ve=Be.y+I/be,se=(($-Se)*N-(ve-Te)*I)/(Y*N-w*I);Ve=Se+Y*se-ue.x,te=Te+w*se-ue.y;let pe=Ve*Ve+te*te;if(pe<=2)return new ht(Ve,te);O=Math.sqrt(pe/2)}else{let Z=!1;Y>Number.EPSILON?I>Number.EPSILON&&(Z=!0):Y<-Number.EPSILON?I<-Number.EPSILON&&(Z=!0):Math.sign(w)===Math.sign(N)&&(Z=!0),Z?(Ve=-w,te=Y,O=Math.sqrt(ae)):(Ve=Y,te=w,O=Math.sqrt(ae/2))}return new ht(Ve/O,te/O)}let ie=[];for(let ue=0,Ie=x.length,Be=Ie-1,Ve=ue+1;ue<Ie;ue++,Be++,Ve++)Be===Ie&&(Be=0),Ve===Ie&&(Ve=0),ie[ue]=j(x[ue],x[Be],x[Ve]);let B=[],U,Q=ie.concat();for(let ue=0,Ie=R.length;ue<Ie;ue++){let Be=R[ue];U=[];for(let Ve=0,te=Be.length,O=te-1,Y=Ve+1;Ve<te;Ve++,O++,Y++)O===te&&(O=0),Y===te&&(Y=0),U[Ve]=j(Be[Ve],Be[O],Be[Y]);B.push(U),Q=Q.concat(U)}for(let ue=0;ue<g;ue++){let Ie=ue/g,Be=C*Math.cos(Ie*Math.PI/2),Ve=b*Math.sin(Ie*Math.PI/2)+E;for(let te=0,O=x.length;te<O;te++){let Y=D(x[te],ie[te],Ve);Ae(Y.x,Y.y,-Be)}for(let te=0,O=R.length;te<O;te++){let Y=R[te];U=B[te];for(let w=0,I=Y.length;w<I;w++){let N=D(Y[w],U[w],Ve);Ae(N.x,N.y,-Be)}}}let J=b+E;for(let ue=0;ue<W;ue++){let Ie=h?D(P[ue],Q[ue],J):P[ue];f?(y.copy(_.normals[0]).multiplyScalar(Ie.x),v.copy(_.binormals[0]).multiplyScalar(Ie.y),S.copy(m[0]).add(y).add(v),Ae(S.x,S.y,S.z)):Ae(Ie.x,Ie.y,0)}for(let ue=1;ue<=l;ue++)for(let Ie=0;Ie<W;Ie++){let Be=h?D(P[Ie],Q[Ie],J):P[Ie];f?(y.copy(_.normals[ue]).multiplyScalar(Be.x),v.copy(_.binormals[ue]).multiplyScalar(Be.y),S.copy(m[ue]).add(y).add(v),Ae(S.x,S.y,S.z)):Ae(Be.x,Be.y,T/l*ue)}for(let ue=g-1;ue>=0;ue--){let Ie=ue/g,Be=C*Math.cos(Ie*Math.PI/2),Ve=b*Math.sin(Ie*Math.PI/2)+E;for(let te=0,O=x.length;te<O;te++){let Y=D(x[te],ie[te],Ve);Ae(Y.x,Y.y,T+Be)}for(let te=0,O=R.length;te<O;te++){let Y=R[te];U=B[te];for(let w=0,I=Y.length;w<I;w++){let N=D(Y[w],U[w],Ve);f?Ae(N.x,N.y+m[l-1].y,m[l-1].x+Be):Ae(N.x,N.y,T+Be)}}}oe(),le();function oe(){let ue=n.length/3;if(h){let Ie=0,Be=W*Ie;for(let Ve=0;Ve<ee;Ve++){let te=V[Ve];ge(te[2]+Be,te[1]+Be,te[0]+Be)}Ie=l+g*2,Be=W*Ie;for(let Ve=0;Ve<ee;Ve++){let te=V[Ve];ge(te[0]+Be,te[1]+Be,te[2]+Be)}}else{for(let Ie=0;Ie<ee;Ie++){let Be=V[Ie];ge(Be[2],Be[1],Be[0])}for(let Ie=0;Ie<ee;Ie++){let Be=V[Ie];ge(Be[0]+W*l,Be[1]+W*l,Be[2]+W*l)}}o.addGroup(ue,n.length/3-ue,0)}function le(){let ue=n.length/3,Ie=0;Le(x,Ie),Ie+=x.length;for(let Be=0,Ve=R.length;Be<Ve;Be++){let te=R[Be];Le(te,Ie),Ie+=te.length}o.addGroup(ue,n.length/3-ue,1)}function Le(ue,Ie){let Be=ue.length;for(;--Be>=0;){let Ve=Be,te=Be-1;te<0&&(te=ue.length-1);for(let O=0,Y=l+g*2;O<Y;O++){let w=W*O,I=W*(O+1),N=Ie+Ve+w,ae=Ie+te+w,fe=Ie+te+I,Z=Ie+Ve+I;De(N,ae,fe,Z)}}}function Ae(ue,Ie,Be){c.push(ue),c.push(Ie),c.push(Be)}function ge(ue,Ie,Be){we(ue),we(Ie),we(Be);let Ve=n.length/3,te=A.generateTopUV(o,n,Ve-3,Ve-2,Ve-1);Fe(te[0]),Fe(te[1]),Fe(te[2])}function De(ue,Ie,Be,Ve){we(ue),we(Ie),we(Ve),we(Ie),we(Be),we(Ve);let te=n.length/3,O=A.generateSideWallUV(o,n,te-6,te-3,te-2,te-1);Fe(O[0]),Fe(O[1]),Fe(O[3]),Fe(O[1]),Fe(O[2]),Fe(O[3])}function we(ue){n.push(c[ue*3+0]),n.push(c[ue*3+1]),n.push(c[ue*3+2])}function Fe(ue){i.push(ue.x),i.push(ue.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,o=this.parameters.options;return wy(t,o,e)}static fromJSON(e,t){let o=[];for(let i=0,r=e.shapes.length;i<r;i++){let s=t[e.shapes[i]];o.push(s)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Zd[n.type]().fromJSON(n)),new a(o,e.options)}},Dy={generateTopUV:function(a,e,t,o,n){let i=e[t*3],r=e[t*3+1],s=e[o*3],c=e[o*3+1],u=e[n*3],l=e[n*3+1];return[new ht(i,r),new ht(s,c),new ht(u,l)]},generateSideWallUV:function(a,e,t,o,n,i){let r=e[t*3],s=e[t*3+1],c=e[t*3+2],u=e[o*3],l=e[o*3+1],T=e[o*3+2],h=e[n*3],C=e[n*3+1],b=e[n*3+2],E=e[i*3],g=e[i*3+1],p=e[i*3+2];return Math.abs(s-l)<Math.abs(r-u)?[new ht(r,1-c),new ht(u,1-T),new ht(h,1-b),new ht(E,1-p)]:[new ht(s,1-c),new ht(l,1-T),new ht(C,1-b),new ht(g,1-p)]}};function wy(a,e,t){if(t.shapes=[],Array.isArray(a))for(let o=0,n=a.length;o<n;o++){let i=a[o];t.shapes.push(i.uuid)}else t.shapes.push(a.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ls=class a extends ti{constructor(e=1,t=0){let o=(1+Math.sqrt(5))/2,n=[-1,o,0,1,o,0,-1,-o,0,1,-o,0,0,-1,o,0,1,o,0,-1,-o,0,1,-o,o,0,-1,o,0,1,-o,0,-1,-o,0,1],i=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,i,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new a(e.radius,e.detail)}},Yc=class a extends ti{constructor(e=1,t=0){let o=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(o,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new a(e.radius,e.detail)}},qd=class a extends ra{constructor(e=.5,t=1,o=32,n=1,i=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:o,phiSegments:n,thetaStart:i,thetaLength:r},o=Math.max(3,o),n=Math.max(1,n);let s=[],c=[],u=[],l=[],T=e,h=(t-e)/n,C=new k,b=new ht;for(let E=0;E<=n;E++){for(let g=0;g<=o;g++){let p=i+g/o*r;C.x=T*Math.cos(p),C.y=T*Math.sin(p),c.push(C.x,C.y,C.z),u.push(0,0,1),b.x=(C.x/t+1)/2,b.y=(C.y/t+1)/2,l.push(b.x,b.y)}T+=h}for(let E=0;E<n;E++){let g=E*(o+1);for(let p=0;p<o;p++){let A=p+g,m=A,f=A+o+1,_=A+o+2,v=A+1;s.push(m,f,v),s.push(f,_,v)}}this.setIndex(s),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Qd=class a extends ra{constructor(e=new B0([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let o=[],n=[],i=[],r=[],s=0,c=0;if(Array.isArray(e)===!1)u(e);else for(let l=0;l<e.length;l++)u(e[l]),this.addGroup(s,c,l),s+=c,c=0;this.setIndex(o),this.setAttribute("position",new Ut(n,3)),this.setAttribute("normal",new Ut(i,3)),this.setAttribute("uv",new Ut(r,2));function u(l){let T=n.length/3,h=l.extractPoints(t),C=h.shape,b=h.holes;Y0.isClockWise(C)===!1&&(C=C.reverse());for(let g=0,p=b.length;g<p;g++){let A=b[g];Y0.isClockWise(A)===!0&&(b[g]=A.reverse())}let E=Y0.triangulateShape(C,b);for(let g=0,p=b.length;g<p;g++){let A=b[g];C=C.concat(A)}for(let g=0,p=C.length;g<p;g++){let A=C[g];n.push(A.x,A.y,0),i.push(0,0,1),r.push(A.x,A.y)}for(let g=0,p=E.length;g<p;g++){let A=E[g],m=A[0]+T,f=A[1]+T,_=A[2]+T;o.push(m,f,_),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Vy(t,e)}static fromJSON(e,t){let o=[];for(let n=0,i=e.shapes.length;n<i;n++){let r=t[e.shapes[n]];o.push(r)}return new a(o,e.curveSegments)}};function Vy(a,e){if(e.shapes=[],Array.isArray(a))for(let t=0,o=a.length;t<o;t++){let n=a[t];e.shapes.push(n.uuid)}else e.shapes.push(a.uuid);return e}var Rn=class a extends ra{constructor(e=1,t=32,o=16,n=0,i=Math.PI*2,r=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:o,phiStart:n,phiLength:i,thetaStart:r,thetaLength:s},t=Math.max(3,Math.floor(t)),o=Math.max(2,Math.floor(o));let c=Math.min(r+s,Math.PI),u=0,l=[],T=new k,h=new k,C=[],b=[],E=[],g=[];for(let p=0;p<=o;p++){let A=[],m=p/o,f=0;p===0&&r===0?f=.5/t:p===o&&c===Math.PI&&(f=-.5/t);for(let _=0;_<=t;_++){let v=_/t;T.x=-e*Math.cos(n+v*i)*Math.sin(r+m*s),T.y=e*Math.cos(r+m*s),T.z=e*Math.sin(n+v*i)*Math.sin(r+m*s),b.push(T.x,T.y,T.z),h.copy(T).normalize(),E.push(h.x,h.y,h.z),g.push(v+f,1-m),A.push(u++)}l.push(A)}for(let p=0;p<o;p++)for(let A=0;A<t;A++){let m=l[p][A+1],f=l[p][A],_=l[p+1][A],v=l[p+1][A+1];(p!==0||r>0)&&C.push(m,f,v),(p!==o-1||c<Math.PI)&&C.push(f,_,v)}this.setIndex(C),this.setAttribute("position",new Ut(b,3)),this.setAttribute("normal",new Ut(E,3)),this.setAttribute("uv",new Ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},e1=class a extends ti{constructor(e=1,t=0){let o=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(o,n,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new a(e.radius,e.detail)}},ai=class a extends ra{constructor(e=1,t=.4,o=12,n=48,i=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:o,tubularSegments:n,arc:i},o=Math.floor(o),n=Math.floor(n);let r=[],s=[],c=[],u=[],l=new k,T=new k,h=new k;for(let C=0;C<=o;C++)for(let b=0;b<=n;b++){let E=b/n*i,g=C/o*Math.PI*2;T.x=(e+t*Math.cos(g))*Math.cos(E),T.y=(e+t*Math.cos(g))*Math.sin(E),T.z=t*Math.sin(g),s.push(T.x,T.y,T.z),l.x=e*Math.cos(E),l.y=e*Math.sin(E),h.subVectors(T,l).normalize(),c.push(h.x,h.y,h.z),u.push(b/n),u.push(C/o)}for(let C=1;C<=o;C++)for(let b=1;b<=n;b++){let E=(n+1)*C+b-1,g=(n+1)*(C-1)+b-1,p=(n+1)*(C-1)+b,A=(n+1)*C+b;r.push(E,g,A),r.push(g,p,A)}this.setIndex(r),this.setAttribute("position",new Ut(s,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},t1=class a extends ra{constructor(e=1,t=.4,o=64,n=8,i=2,r=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:o,radialSegments:n,p:i,q:r},o=Math.floor(o),n=Math.floor(n);let s=[],c=[],u=[],l=[],T=new k,h=new k,C=new k,b=new k,E=new k,g=new k,p=new k;for(let m=0;m<=o;++m){let f=m/o*i*Math.PI*2;A(f,i,r,e,C),A(f+.01,i,r,e,b),g.subVectors(b,C),p.addVectors(b,C),E.crossVectors(g,p),p.crossVectors(E,g),E.normalize(),p.normalize();for(let _=0;_<=n;++_){let v=_/n*Math.PI*2,y=-t*Math.cos(v),S=t*Math.sin(v);T.x=C.x+(y*p.x+S*E.x),T.y=C.y+(y*p.y+S*E.y),T.z=C.z+(y*p.z+S*E.z),c.push(T.x,T.y,T.z),h.subVectors(T,C).normalize(),u.push(h.x,h.y,h.z),l.push(m/o),l.push(_/n)}}for(let m=1;m<=o;m++)for(let f=1;f<=n;f++){let _=(n+1)*(m-1)+(f-1),v=(n+1)*m+(f-1),y=(n+1)*m+f,S=(n+1)*(m-1)+f;s.push(_,v,S),s.push(v,y,S)}this.setIndex(s),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(l,2));function A(m,f,_,v,y){let S=Math.cos(m),L=Math.sin(m),P=_/f*m,R=Math.cos(P);y.x=v*(2+R)*.5*S,y.y=v*(2+R)*L*.5,y.z=v*Math.sin(P)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Q0=class a extends ra{constructor(e=new Gc(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,o=1,n=8,i=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:o,radialSegments:n,closed:i};let r=e.computeFrenetFrames(t,i);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let s=new k,c=new k,u=new ht,l=new k,T=[],h=[],C=[],b=[];E(),this.setIndex(b),this.setAttribute("position",new Ut(T,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(C,2));function E(){for(let m=0;m<t;m++)g(m);g(i===!1?t:0),A(),p()}function g(m){l=e.getPointAt(m/t,l);let f=r.normals[m],_=r.binormals[m];for(let v=0;v<=n;v++){let y=v/n*Math.PI*2,S=Math.sin(y),L=-Math.cos(y);c.x=L*f.x+S*_.x,c.y=L*f.y+S*_.y,c.z=L*f.z+S*_.z,c.normalize(),h.push(c.x,c.y,c.z),s.x=l.x+o*c.x,s.y=l.y+o*c.y,s.z=l.z+o*c.z,T.push(s.x,s.y,s.z)}}function p(){for(let m=1;m<=t;m++)for(let f=1;f<=n;f++){let _=(n+1)*(m-1)+(f-1),v=(n+1)*m+(f-1),y=(n+1)*m+f,S=(n+1)*(m-1)+f;b.push(_,v,S),b.push(v,y,S)}}function A(){for(let m=0;m<=t;m++)for(let f=0;f<=n;f++)u.x=m/t,u.y=f/n,C.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new a(new Zd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},a1=class extends ra{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],o=new Set,n=new k,i=new k;if(e.index!==null){let r=e.attributes.position,s=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:s.count,materialIndex:0}]);for(let u=0,l=c.length;u<l;++u){let T=c[u],h=T.start,C=T.count;for(let b=h,E=h+C;b<E;b+=3)for(let g=0;g<3;g++){let p=s.getX(b+g),A=s.getX(b+(g+1)%3);n.fromBufferAttribute(r,p),i.fromBufferAttribute(r,A),ch(n,i,o)===!0&&(t.push(n.x,n.y,n.z),t.push(i.x,i.y,i.z))}}}else{let r=e.attributes.position;for(let s=0,c=r.count/3;s<c;s++)for(let u=0;u<3;u++){let l=3*s+u,T=3*s+(u+1)%3;n.fromBufferAttribute(r,l),i.fromBufferAttribute(r,T),ch(n,i,o)===!0&&(t.push(n.x,n.y,n.z),t.push(i.x,i.y,i.z))}}this.setAttribute("position",new Ut(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function ch(a,e,t){let o=`${a.x},${a.y},${a.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${a.x},${a.y},${a.z}`;return t.has(o)===!0||t.has(n)===!0?!1:(t.add(o),t.add(n),!0)}var lh=Object.freeze({__proto__:null,BoxGeometry:Ua,CapsuleGeometry:Kd,CircleGeometry:Jd,ConeGeometry:no,CylinderGeometry:ba,DodecahedronGeometry:vs,EdgesGeometry:Ss,ExtrudeGeometry:Ps,IcosahedronGeometry:Ls,LatheGeometry:Wc,OctahedronGeometry:Yc,PlaneGeometry:Ho,PolyhedronGeometry:ti,RingGeometry:qd,ShapeGeometry:Qd,SphereGeometry:Rn,TetrahedronGeometry:e1,TorusGeometry:ai,TorusKnotGeometry:t1,TubeGeometry:Q0,WireframeGeometry:a1}),o1=class extends Co{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Bt(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},n1=class extends qo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ia=class extends Co{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ri,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},i1=class extends ia{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ya(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},r1=class extends Co{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Bt(16777215),this.specular=new Bt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ri,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},s1=class extends Co{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Bt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ri,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},c1=class extends Co{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ri,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},l1=class extends Co{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ri,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},d1=class extends Co{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Bt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ri,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},u1=class extends Wa{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Ni(a,e,t){return!a||!t&&a.constructor===e?a:typeof e.BYTES_PER_ELEMENT=="number"?new e(a):Array.prototype.slice.call(a)}function Y5(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}function Z5(a){function e(n,i){return a[n]-a[i]}let t=a.length,o=new Array(t);for(let n=0;n!==t;++n)o[n]=n;return o.sort(e),o}function vp(a,e,t){let o=a.length,n=new a.constructor(o);for(let i=0,r=0;r!==o;++i){let s=t[i]*e;for(let c=0;c!==e;++c)n[r++]=a[s+c]}return n}function P2(a,e,t,o){let n=1,i=a[0];for(;i!==void 0&&i[o]===void 0;)i=a[n++];if(i===void 0)return;let r=i[o];if(r!==void 0)if(Array.isArray(r))do r=i[o],r!==void 0&&(e.push(i.time),t.push.apply(t,r)),i=a[n++];while(i!==void 0);else if(r.toArray!==void 0)do r=i[o],r!==void 0&&(e.push(i.time),r.toArray(t,t.length)),i=a[n++];while(i!==void 0);else do r=i[o],r!==void 0&&(e.push(i.time),t.push(r)),i=a[n++];while(i!==void 0)}function Oy(a,e,t,o,n=30){let i=a.clone();i.name=e;let r=[];for(let c=0;c<i.tracks.length;++c){let u=i.tracks[c],l=u.getValueSize(),T=[],h=[];for(let C=0;C<u.times.length;++C){let b=u.times[C]*n;if(!(b<t||b>=o)){T.push(u.times[C]);for(let E=0;E<l;++E)h.push(u.values[C*l+E])}}T.length!==0&&(u.times=Ni(T,u.times.constructor),u.values=Ni(h,u.values.constructor),r.push(u))}i.tracks=r;let s=1/0;for(let c=0;c<i.tracks.length;++c)s>i.tracks[c].times[0]&&(s=i.tracks[c].times[0]);for(let c=0;c<i.tracks.length;++c)i.tracks[c].shift(-1*s);return i.resetDuration(),i}function By(a,e=0,t=a,o=30){o<=0&&(o=30);let n=t.tracks.length,i=e/o;for(let r=0;r<n;++r){let s=t.tracks[r],c=s.ValueTypeName;if(c==="bool"||c==="string")continue;let u=a.tracks.find(function(p){return p.name===s.name&&p.ValueTypeName===c});if(u===void 0)continue;let l=0,T=s.getValueSize();s.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(l=T/3);let h=0,C=u.getValueSize();u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=C/3);let b=s.times.length-1,E;if(i<=s.times[0]){let p=l,A=T-l;E=s.values.slice(p,A)}else if(i>=s.times[b]){let p=b*T+l,A=p+T-l;E=s.values.slice(p,A)}else{let p=s.createInterpolant(),A=l,m=T-l;p.evaluate(i),E=p.resultBuffer.slice(A,m)}c==="quaternion"&&new qt().fromArray(E).normalize().conjugate().toArray(E);let g=u.times.length;for(let p=0;p<g;++p){let A=p*C+h;if(c==="quaternion")qt.multiplyQuaternionsFlat(u.values,A,E,0,u.values,A);else{let m=C-h*2;for(let f=0;f<m;++f)u.values[A+f]-=E[f]}}}return a.blendMode=E2,a}var Fy={convertArray:Ni,isTypedArray:Y5,getKeyframeOrder:Z5,sortedArray:vp,flattenJSON:P2,subclip:Oy,makeClipAdditive:By},Zi=class{constructor(e,t,o,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(o),this.sampleValues=t,this.valueSize=o,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,o=this._cachedIndex,n=t[o],i=t[o-1];e:{t:{let r;a:{o:if(!(e<n)){for(let s=o+2;;){if(n===void 0){if(e<i)break o;return o=t.length,this._cachedIndex=o,this.copySampleValue_(o-1)}if(o===s)break;if(i=n,n=t[++o],e<n)break t}r=t.length;break a}if(!(e>=i)){let s=t[1];e<s&&(o=2,i=s);for(let c=o-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===c)break;if(n=i,i=t[--o-1],e>=i)break t}r=o,o=0;break a}break e}for(;o<r;){let s=o+r>>>1;e<t[s]?r=s:o=s+1}if(n=t[o],i=t[o-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return o=t.length,this._cachedIndex=o,this.copySampleValue_(o-1)}this._cachedIndex=o,this.intervalChanged_(o,i,n)}return this.interpolate_(o,i,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,o=this.sampleValues,n=this.valueSize,i=e*n;for(let r=0;r!==n;++r)t[r]=o[i+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},m1=class extends Zi{constructor(e,t,o,n){super(e,t,o,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fi,endingEnd:Fi}}intervalChanged_(e,t,o){let n=this.parameterPositions,i=e-2,r=e+1,s=n[i],c=n[r];if(s===void 0)switch(this.getSettings_().endingStart){case Hi:i=e,s=2*t-o;break;case vc:i=n.length-2,s=t+n[i]-n[i+1];break;default:i=e,s=o}if(c===void 0)switch(this.getSettings_().endingEnd){case Hi:r=e,c=2*o-t;break;case vc:r=1,c=o+n[1]-n[0];break;default:r=e-1,c=t}let u=(o-t)*.5,l=this.valueSize;this._weightPrev=u/(t-s),this._weightNext=u/(c-o),this._offsetPrev=i*l,this._offsetNext=r*l}interpolate_(e,t,o,n){let i=this.resultBuffer,r=this.sampleValues,s=this.valueSize,c=e*s,u=c-s,l=this._offsetPrev,T=this._offsetNext,h=this._weightPrev,C=this._weightNext,b=(o-t)/(n-t),E=b*b,g=E*b,p=-h*g+2*h*E-h*b,A=(1+h)*g+(-1.5-2*h)*E+(-.5+h)*b+1,m=(-1-C)*g+(1.5+C)*E+.5*b,f=C*g-C*E;for(let _=0;_!==s;++_)i[_]=p*r[l+_]+A*r[u+_]+m*r[c+_]+f*r[T+_];return i}},Zc=class extends Zi{constructor(e,t,o,n){super(e,t,o,n)}interpolate_(e,t,o,n){let i=this.resultBuffer,r=this.sampleValues,s=this.valueSize,c=e*s,u=c-s,l=(o-t)/(n-t),T=1-l;for(let h=0;h!==s;++h)i[h]=r[u+h]*T+r[c+h]*l;return i}},p1=class extends Zi{constructor(e,t,o,n){super(e,t,o,n)}interpolate_(e){return this.copySampleValue_(e-1)}},f0=class{constructor(e,t,o,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ni(t,this.TimeBufferType),this.values=Ni(o,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,o;if(t.toJSON!==this.toJSON)o=t.toJSON(e);else{o={name:e.name,times:Ni(e.times,Array),values:Ni(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(o.interpolation=n)}return o.type=e.ValueTypeName,o}InterpolantFactoryMethodDiscrete(e){return new p1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new m1(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case yc:t=this.InterpolantFactoryMethodDiscrete;break;case _c:t=this.InterpolantFactoryMethodLinear;break;case xd:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let o="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(o);return console.warn("THREE.KeyframeTrack:",o),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yc;case this.InterpolantFactoryMethodLinear:return _c;case this.InterpolantFactoryMethodSmooth:return xd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let o=0,n=t.length;o!==n;++o)t[o]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let o=0,n=t.length;o!==n;++o)t[o]*=e}return this}trim(e,t){let o=this.times,n=o.length,i=0,r=n-1;for(;i!==n&&o[i]<e;)++i;for(;r!==-1&&o[r]>t;)--r;if(++r,i!==0||r!==n){i>=r&&(r=Math.max(r,1),i=r-1);let s=this.getValueSize();this.times=o.slice(i,r),this.values=this.values.slice(i*s,r*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let o=this.times,n=this.values,i=o.length;i===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let s=0;s!==i;s++){let c=o[s];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,c),e=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,c,r),e=!1;break}r=c}if(n!==void 0&&Y5(n))for(let s=0,c=n.length;s!==c;++s){let u=n[s];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),o=this.getValueSize(),n=this.getInterpolation()===xd,i=e.length-1,r=1;for(let s=1;s<i;++s){let c=!1,u=e[s],l=e[s+1];if(u!==l&&(s!==1||u!==e[0]))if(n)c=!0;else{let T=s*o,h=T-o,C=T+o;for(let b=0;b!==o;++b){let E=t[T+b];if(E!==t[h+b]||E!==t[C+b]){c=!0;break}}}if(c){if(s!==r){e[r]=e[s];let T=s*o,h=r*o;for(let C=0;C!==o;++C)t[h+C]=t[T+C]}++r}}if(i>0){e[r]=e[i];for(let s=i*o,c=r*o,u=0;u!==o;++u)t[c+u]=t[s+u];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*o)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),o=this.constructor,n=new o(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};f0.prototype.TimeBufferType=Float32Array;f0.prototype.ValueBufferType=Float32Array;f0.prototype.DefaultInterpolation=_c;var Dn=class extends f0{};Dn.prototype.ValueTypeName="bool";Dn.prototype.ValueBufferType=Array;Dn.prototype.DefaultInterpolation=yc;Dn.prototype.InterpolantFactoryMethodLinear=void 0;Dn.prototype.InterpolantFactoryMethodSmooth=void 0;var Kc=class extends f0{};Kc.prototype.ValueTypeName="color";var Ki=class extends f0{};Ki.prototype.ValueTypeName="number";var f1=class extends Zi{constructor(e,t,o,n){super(e,t,o,n)}interpolate_(e,t,o,n){let i=this.resultBuffer,r=this.sampleValues,s=this.valueSize,c=(o-t)/(n-t),u=e*s;for(let l=u+s;u!==l;u+=4)qt.slerpFlat(i,0,r,u-s,r,u,c);return i}},oi=class extends f0{InterpolantFactoryMethodLinear(e){return new f1(this.times,this.values,this.getValueSize(),e)}};oi.prototype.ValueTypeName="quaternion";oi.prototype.DefaultInterpolation=_c;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var wn=class extends f0{};wn.prototype.ValueTypeName="string";wn.prototype.ValueBufferType=Array;wn.prototype.DefaultInterpolation=yc;wn.prototype.InterpolantFactoryMethodLinear=void 0;wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends f0{};Ji.prototype.ValueTypeName="vector";var qi=class{constructor(e,t=-1,o,n=D1){this.name=e,this.tracks=o,this.duration=t,this.blendMode=n,this.uuid=l0(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],o=e.tracks,n=1/(e.fps||1);for(let r=0,s=o.length;r!==s;++r)t.push(Ny(o[r]).scale(n));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i}static toJSON(e){let t=[],o=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let i=0,r=o.length;i!==r;++i)t.push(f0.toJSON(o[i]));return n}static CreateFromMorphTargetSequence(e,t,o,n){let i=t.length,r=[];for(let s=0;s<i;s++){let c=[],u=[];c.push((s+i-1)%i,s,(s+1)%i),u.push(0,1,0);let l=Z5(c);c=vp(c,1,l),u=vp(u,1,l),!n&&c[0]===0&&(c.push(i),u.push(u[0])),r.push(new Ki(".morphTargetInfluences["+t[s].name+"]",c,u).scale(1/o))}return new this(e,-1,r)}static findByName(e,t){let o=e;if(!Array.isArray(e)){let n=e;o=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<o.length;n++)if(o[n].name===t)return o[n];return null}static CreateClipsFromMorphTargetSequences(e,t,o){let n={},i=/^([\w-]*?)([\d]+)$/;for(let s=0,c=e.length;s<c;s++){let u=e[s],l=u.name.match(i);if(l&&l.length>1){let T=l[1],h=n[T];h||(n[T]=h=[]),h.push(u)}}let r=[];for(let s in n)r.push(this.CreateFromMorphTargetSequence(s,n[s],t,o));return r}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let o=function(T,h,C,b,E){if(C.length!==0){let g=[],p=[];P2(C,g,p,b),g.length!==0&&E.push(new T(h,g,p))}},n=[],i=e.name||"default",r=e.fps||30,s=e.blendMode,c=e.length||-1,u=e.hierarchy||[];for(let T=0;T<u.length;T++){let h=u[T].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let C={},b;for(b=0;b<h.length;b++)if(h[b].morphTargets)for(let E=0;E<h[b].morphTargets.length;E++)C[h[b].morphTargets[E]]=-1;for(let E in C){let g=[],p=[];for(let A=0;A!==h[b].morphTargets.length;++A){let m=h[b];g.push(m.time),p.push(m.morphTarget===E?1:0)}n.push(new Ki(".morphTargetInfluence["+E+"]",g,p))}c=C.length*r}else{let C=".bones["+t[T].name+"]";o(Ji,C+".position",h,"pos",n),o(oi,C+".quaternion",h,"rot",n),o(Ji,C+".scale",h,"scl",n)}}return n.length===0?null:new this(i,c,n,s)}resetDuration(){let e=this.tracks,t=0;for(let o=0,n=e.length;o!==n;++o){let i=this.tracks[o];t=Math.max(t,i.times[i.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Hy(a){switch(a.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ki;case"vector":case"vector2":case"vector3":case"vector4":return Ji;case"color":return Kc;case"quaternion":return oi;case"bool":case"boolean":return Dn;case"string":return wn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+a)}function Ny(a){if(a.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Hy(a.type);if(a.times===void 0){let t=[],o=[];P2(a.keys,t,o,"value"),a.times=t,a.values=o}return e.parse!==void 0?e.parse(a):new e(a.name,a.times,a.values,a.interpolation)}var _n={enabled:!1,files:{},add:function(a,e){this.enabled!==!1&&(this.files[a]=e)},get:function(a){if(this.enabled!==!1)return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}},Jc=class{constructor(e,t,o){let n=this,i=!1,r=0,s=0,c,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=o,this.itemStart=function(l){s++,i===!1&&n.onStart!==void 0&&n.onStart(l,r,s),i=!0},this.itemEnd=function(l){r++,n.onProgress!==void 0&&n.onProgress(l,r,s),r===s&&(i=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(l){n.onError!==void 0&&n.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,T){return u.push(l,T),this},this.removeHandler=function(l){let T=u.indexOf(l);return T!==-1&&u.splice(T,2),this},this.getHandler=function(l){for(let T=0,h=u.length;T<h;T+=2){let C=u[T],b=u[T+1];if(C.global&&(C.lastIndex=0),C.test(l))return b}return null}}},K5=new Jc,No=class{constructor(e){this.manager=e!==void 0?e:K5,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let o=this;return new Promise(function(n,i){o.load(e,n,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};No.DEFAULT_MATERIAL_NAME="__DEFAULT";var An={},Sp=class extends Error{constructor(e,t){super(e),this.response=t}},F0=class extends No{constructor(e){super(e)}load(e,t,o,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=_n.get(e);if(i!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0),i;if(An[e]!==void 0){An[e].push({onLoad:t,onProgress:o,onError:n});return}An[e]=[],An[e].push({onLoad:t,onProgress:o,onError:n});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),s=this.mimeType,c=this.responseType;fetch(r).then(u=>{if(u.status===200||u.status===0){if(u.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;let l=An[e],T=u.body.getReader(),h=u.headers.get("Content-Length")||u.headers.get("X-File-Size"),C=h?parseInt(h):0,b=C!==0,E=0,g=new ReadableStream({start(p){A();function A(){T.read().then(({done:m,value:f})=>{if(m)p.close();else{E+=f.byteLength;let _=new ProgressEvent("progress",{lengthComputable:b,loaded:E,total:C});for(let v=0,y=l.length;v<y;v++){let S=l[v];S.onProgress&&S.onProgress(_)}p.enqueue(f),A()}})}}});return new Response(g)}else throw new Sp(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then(u=>{switch(c){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then(l=>new DOMParser().parseFromString(l,s));case"json":return u.json();default:if(s===void 0)return u.text();{let T=/charset="?([^;"\s]*)"?/i.exec(s),h=T&&T[1]?T[1].toLowerCase():void 0,C=new TextDecoder(h);return u.arrayBuffer().then(b=>C.decode(b))}}}).then(u=>{_n.add(e,u);let l=An[e];delete An[e];for(let T=0,h=l.length;T<h;T++){let C=l[T];C.onLoad&&C.onLoad(u)}}).catch(u=>{let l=An[e];if(l===void 0)throw this.manager.itemError(e),u;delete An[e];for(let T=0,h=l.length;T<h;T++){let C=l[T];C.onError&&C.onError(u)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},Pp=class extends No{constructor(e){super(e)}load(e,t,o,n){let i=this,r=new F0(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,function(s){try{t(i.parse(JSON.parse(s)))}catch(c){n?n(c):console.error(c),i.manager.itemError(e)}},o,n)}parse(e){let t=[];for(let o=0;o<e.length;o++){let n=qi.parse(e[o]);t.push(n)}return t}},Lp=class extends No{constructor(e){super(e)}load(e,t,o,n){let i=this,r=[],s=new ys,c=new F0(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(i.withCredentials);let u=0;function l(T){c.load(e[T],function(h){let C=i.parse(h,!0);r[T]={width:C.width,height:C.height,format:C.format,mipmaps:C.mipmaps},u+=1,u===6&&(C.mipmapCount===1&&(s.minFilter=to),s.image=r,s.format=C.format,s.needsUpdate=!0,t&&t(s))},o,n)}if(Array.isArray(e))for(let T=0,h=e.length;T<h;++T)l(T);else c.load(e,function(T){let h=i.parse(T,!0);if(h.isCubemap){let C=h.mipmaps.length/h.mipmapCount;for(let b=0;b<C;b++){r[b]={mipmaps:[]};for(let E=0;E<h.mipmapCount;E++)r[b].mipmaps.push(h.mipmaps[b*h.mipmapCount+E]),r[b].format=h.format,r[b].width=h.width,r[b].height=h.height}s.image=r}else s.image.width=h.width,s.image.height=h.height,s.mipmaps=h.mipmaps;h.mipmapCount===1&&(s.minFilter=to),s.format=h.format,s.needsUpdate=!0,t&&t(s)},o,n);return s}},Qi=class extends No{constructor(e){super(e)}load(e,t,o,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,r=_n.get(e);if(r!==void 0)return i.manager.itemStart(e),setTimeout(function(){t&&t(r),i.manager.itemEnd(e)},0),r;let s=xc("img");function c(){l(),_n.add(e,this),t&&t(this),i.manager.itemEnd(e)}function u(T){l(),n&&n(T),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){s.removeEventListener("load",c,!1),s.removeEventListener("error",u,!1)}return s.addEventListener("load",c,!1),s.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),i.manager.itemStart(e),s.src=e,s}},Mp=class extends No{constructor(e){super(e)}load(e,t,o,n){let i=new Ui;i.colorSpace=fa;let r=new Qi(this.manager);r.setCrossOrigin(this.crossOrigin),r.setPath(this.path);let s=0;function c(u){r.load(e[u],function(l){i.images[u]=l,s++,s===6&&(i.needsUpdate=!0,t&&t(i))},void 0,n)}for(let u=0;u<e.length;++u)c(u);return i}},xp=class extends No{constructor(e){super(e)}load(e,t,o,n){let i=this,r=new Ln,s=new F0(this.manager);return s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setPath(this.path),s.setWithCredentials(i.withCredentials),s.load(e,function(c){let u;try{u=i.parse(c)}catch(l){if(n!==void 0)n(l);else{console.error(l);return}}u.image!==void 0?r.image=u.image:u.data!==void 0&&(r.image.width=u.width,r.image.height=u.height,r.image.data=u.data),r.wrapS=u.wrapS!==void 0?u.wrapS:Fo,r.wrapT=u.wrapT!==void 0?u.wrapT:Fo,r.magFilter=u.magFilter!==void 0?u.magFilter:to,r.minFilter=u.minFilter!==void 0?u.minFilter:to,r.anisotropy=u.anisotropy!==void 0?u.anisotropy:1,u.colorSpace!==void 0?r.colorSpace=u.colorSpace:u.encoding!==void 0&&(r.encoding=u.encoding),u.flipY!==void 0&&(r.flipY=u.flipY),u.format!==void 0&&(r.format=u.format),u.type!==void 0&&(r.type=u.type),u.mipmaps!==void 0&&(r.mipmaps=u.mipmaps,r.minFilter=Qn),u.mipmapCount===1&&(r.minFilter=to),u.generateMipmaps!==void 0&&(r.generateMipmaps=u.generateMipmaps),r.needsUpdate=!0,t&&t(r,u)},o,n),r}},Ip=class extends No{constructor(e){super(e)}load(e,t,o,n){let i=new lo,r=new Qi(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(s){i.image=s,i.needsUpdate=!0,t!==void 0&&t(i)},o,n),i}},en=class extends ya{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Ms=class extends en{constructor(e,t,o){super(e,o),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ya.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},fm=new Gt,dh=new k,uh=new k,qc=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new La(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,o=this.matrix;dh.setFromMatrixPosition(e.matrixWorld),t.position.copy(dh),uh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uh),t.updateMatrixWorld(),fm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fm),o.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),o.multiply(fm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Rp=class extends qc{constructor(){super(new ao(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,o=ms*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height,i=e.distance||t.far;(o!==t.fov||n!==t.aspect||i!==t.far)&&(t.fov=o,t.aspect=n,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},h1=class extends en{constructor(e,t,o=0,n=Math.PI/3,i=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ya.DEFAULT_UP),this.updateMatrix(),this.target=new ya,this.distance=o,this.angle=n,this.penumbra=i,this.decay=r,this.map=null,this.shadow=new Rp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},mh=new Gt,dc=new k,hm=new k,Dp=class extends qc{constructor(){super(new ao(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new La(2,1,1,1),new La(0,1,1,1),new La(3,1,1,1),new La(1,1,1,1),new La(3,0,1,1),new La(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let o=this.camera,n=this.matrix,i=e.distance||o.far;i!==o.far&&(o.far=i,o.updateProjectionMatrix()),dc.setFromMatrixPosition(e.matrixWorld),o.position.copy(dc),hm.copy(o.position),hm.add(this._cubeDirections[t]),o.up.copy(this._cubeUps[t]),o.lookAt(hm),o.updateMatrixWorld(),n.makeTranslation(-dc.x,-dc.y,-dc.z),mh.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mh)}},b1=class extends en{constructor(e,t,o=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=o,this.decay=n,this.shadow=new Dp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},wp=class extends qc{constructor(){super(new gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xs=class extends en{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ya.DEFAULT_UP),this.updateMatrix(),this.target=new ya,this.shadow=new wp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},g1=class extends en{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},A1=class extends en{constructor(e,t,o=10,n=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=o,this.height=n}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},E1=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new k)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let o=e.x,n=e.y,i=e.z,r=this.coefficients;return t.copy(r[0]).multiplyScalar(.282095),t.addScaledVector(r[1],.488603*n),t.addScaledVector(r[2],.488603*i),t.addScaledVector(r[3],.488603*o),t.addScaledVector(r[4],1.092548*(o*n)),t.addScaledVector(r[5],1.092548*(n*i)),t.addScaledVector(r[6],.315392*(3*i*i-1)),t.addScaledVector(r[7],1.092548*(o*i)),t.addScaledVector(r[8],.546274*(o*o-n*n)),t}getIrradianceAt(e,t){let o=e.x,n=e.y,i=e.z,r=this.coefficients;return t.copy(r[0]).multiplyScalar(.886227),t.addScaledVector(r[1],2*.511664*n),t.addScaledVector(r[2],2*.511664*i),t.addScaledVector(r[3],2*.511664*o),t.addScaledVector(r[4],2*.429043*o*n),t.addScaledVector(r[5],2*.429043*n*i),t.addScaledVector(r[6],.743125*i*i-.247708),t.addScaledVector(r[7],2*.429043*o*i),t.addScaledVector(r[8],.429043*(o*o-n*n)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let o=0;o<9;o++)this.coefficients[o].addScaledVector(e.coefficients[o],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let o=0;o<9;o++)this.coefficients[o].lerp(e.coefficients[o],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let o=this.coefficients;for(let n=0;n<9;n++)o[n].fromArray(e,t+n*3);return this}toArray(e=[],t=0){let o=this.coefficients;for(let n=0;n<9;n++)o[n].toArray(e,t+n*3);return e}static getBasisAt(e,t){let o=e.x,n=e.y,i=e.z;t[0]=.282095,t[1]=.488603*n,t[2]=.488603*i,t[3]=.488603*o,t[4]=1.092548*o*n,t[5]=1.092548*n*i,t[6]=.315392*(3*i*i-1),t[7]=1.092548*o*i,t[8]=.546274*(o*o-n*n)}},T1=class extends en{constructor(e=new E1,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},C1=class a extends No{constructor(e){super(e),this.textures={}}load(e,t,o,n){let i=this,r=new F0(i.manager);r.setPath(i.path),r.setRequestHeader(i.requestHeader),r.setWithCredentials(i.withCredentials),r.load(e,function(s){try{t(i.parse(JSON.parse(s)))}catch(c){n?n(c):console.error(c),i.manager.itemError(e)}},o,n)}parse(e){let t=this.textures;function o(i){return t[i]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",i),t[i]}let n=a.createMaterialFromType(e.type);if(e.uuid!==void 0&&(n.uuid=e.uuid),e.name!==void 0&&(n.name=e.name),e.color!==void 0&&n.color!==void 0&&n.color.setHex(e.color),e.roughness!==void 0&&(n.roughness=e.roughness),e.metalness!==void 0&&(n.metalness=e.metalness),e.sheen!==void 0&&(n.sheen=e.sheen),e.sheenColor!==void 0&&(n.sheenColor=new Bt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(n.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&n.emissive!==void 0&&n.emissive.setHex(e.emissive),e.specular!==void 0&&n.specular!==void 0&&n.specular.setHex(e.specular),e.specularIntensity!==void 0&&(n.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&n.specularColor!==void 0&&n.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(n.shininess=e.shininess),e.clearcoat!==void 0&&(n.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=e.clearcoatRoughness),e.iridescence!==void 0&&(n.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(n.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(n.transmission=e.transmission),e.thickness!==void 0&&(n.thickness=e.thickness),e.attenuationDistance!==void 0&&(n.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&n.attenuationColor!==void 0&&n.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(n.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(n.fog=e.fog),e.flatShading!==void 0&&(n.flatShading=e.flatShading),e.blending!==void 0&&(n.blending=e.blending),e.combine!==void 0&&(n.combine=e.combine),e.side!==void 0&&(n.side=e.side),e.shadowSide!==void 0&&(n.shadowSide=e.shadowSide),e.opacity!==void 0&&(n.opacity=e.opacity),e.transparent!==void 0&&(n.transparent=e.transparent),e.alphaTest!==void 0&&(n.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(n.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(n.depthFunc=e.depthFunc),e.depthTest!==void 0&&(n.depthTest=e.depthTest),e.depthWrite!==void 0&&(n.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(n.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(n.blendSrc=e.blendSrc),e.blendDst!==void 0&&(n.blendDst=e.blendDst),e.blendEquation!==void 0&&(n.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(n.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(n.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(n.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&n.blendColor!==void 0&&n.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(n.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(n.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(n.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(n.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(n.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(n.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(n.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(n.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(n.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(n.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(n.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(n.rotation=e.rotation),e.linewidth!==void 0&&(n.linewidth=e.linewidth),e.dashSize!==void 0&&(n.dashSize=e.dashSize),e.gapSize!==void 0&&(n.gapSize=e.gapSize),e.scale!==void 0&&(n.scale=e.scale),e.polygonOffset!==void 0&&(n.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(n.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(n.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(n.dithering=e.dithering),e.alphaToCoverage!==void 0&&(n.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(n.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(n.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(n.visible=e.visible),e.toneMapped!==void 0&&(n.toneMapped=e.toneMapped),e.userData!==void 0&&(n.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?n.vertexColors=e.vertexColors>0:n.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(n.uniforms[i]={},r.type){case"t":n.uniforms[i].value=o(r.value);break;case"c":n.uniforms[i].value=new Bt().setHex(r.value);break;case"v2":n.uniforms[i].value=new ht().fromArray(r.value);break;case"v3":n.uniforms[i].value=new k().fromArray(r.value);break;case"v4":n.uniforms[i].value=new La().fromArray(r.value);break;case"m3":n.uniforms[i].value=new ma().fromArray(r.value);break;case"m4":n.uniforms[i].value=new Gt().fromArray(r.value);break;default:n.uniforms[i].value=r.value}}if(e.defines!==void 0&&(n.defines=e.defines),e.vertexShader!==void 0&&(n.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(n.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(n.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)n.extensions[i]=e.extensions[i];if(e.lights!==void 0&&(n.lights=e.lights),e.clipping!==void 0&&(n.clipping=e.clipping),e.size!==void 0&&(n.size=e.size),e.sizeAttenuation!==void 0&&(n.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(n.map=o(e.map)),e.matcap!==void 0&&(n.matcap=o(e.matcap)),e.alphaMap!==void 0&&(n.alphaMap=o(e.alphaMap)),e.bumpMap!==void 0&&(n.bumpMap=o(e.bumpMap)),e.bumpScale!==void 0&&(n.bumpScale=e.bumpScale),e.normalMap!==void 0&&(n.normalMap=o(e.normalMap)),e.normalMapType!==void 0&&(n.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),n.normalScale=new ht().fromArray(i)}return e.displacementMap!==void 0&&(n.displacementMap=o(e.displacementMap)),e.displacementScale!==void 0&&(n.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(n.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(n.roughnessMap=o(e.roughnessMap)),e.metalnessMap!==void 0&&(n.metalnessMap=o(e.metalnessMap)),e.emissiveMap!==void 0&&(n.emissiveMap=o(e.emissiveMap)),e.emissiveIntensity!==void 0&&(n.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(n.specularMap=o(e.specularMap)),e.specularIntensityMap!==void 0&&(n.specularIntensityMap=o(e.specularIntensityMap)),e.specularColorMap!==void 0&&(n.specularColorMap=o(e.specularColorMap)),e.envMap!==void 0&&(n.envMap=o(e.envMap)),e.envMapIntensity!==void 0&&(n.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(n.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(n.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(n.lightMap=o(e.lightMap)),e.lightMapIntensity!==void 0&&(n.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(n.aoMap=o(e.aoMap)),e.aoMapIntensity!==void 0&&(n.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(n.gradientMap=o(e.gradientMap)),e.clearcoatMap!==void 0&&(n.clearcoatMap=o(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(n.clearcoatRoughnessMap=o(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(n.clearcoatNormalMap=o(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(n.clearcoatNormalScale=new ht().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(n.iridescenceMap=o(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(n.iridescenceThicknessMap=o(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(n.transmissionMap=o(e.transmissionMap)),e.thicknessMap!==void 0&&(n.thicknessMap=o(e.thicknessMap)),e.anisotropyMap!==void 0&&(n.anisotropyMap=o(e.anisotropyMap)),e.sheenColorMap!==void 0&&(n.sheenColorMap=o(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(n.sheenRoughnessMap=o(e.sheenRoughnessMap)),n}setTextures(e){return this.textures=e,this}static createMaterialFromType(e){let t={ShadowMaterial:o1,SpriteMaterial:fo,RawShaderMaterial:n1,ShaderMaterial:qo,PointsMaterial:Xi,MeshPhysicalMaterial:i1,MeshStandardMaterial:ia,MeshPhongMaterial:r1,MeshToonMaterial:s1,MeshNormalMaterial:c1,MeshLambertMaterial:l1,MeshDepthMaterial:Bc,MeshDistanceMaterial:Fc,MeshBasicMaterial:Za,MeshMatcapMaterial:d1,LineDashedMaterial:u1,LineBasicMaterial:Wa,Material:Co};return new t[e]}},Qc=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let o=0,n=e.length;o<n;o++)t+=String.fromCharCode(e[o]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},y1=class extends ra{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},_1=class extends No{constructor(e){super(e)}load(e,t,o,n){let i=this,r=new F0(i.manager);r.setPath(i.path),r.setRequestHeader(i.requestHeader),r.setWithCredentials(i.withCredentials),r.load(e,function(s){try{t(i.parse(JSON.parse(s)))}catch(c){n?n(c):console.error(c),i.manager.itemError(e)}},o,n)}parse(e){let t={},o={};function n(C,b){if(t[b]!==void 0)return t[b];let g=C.interleavedBuffers[b],p=i(C,g.buffer),A=ns(g.type,p),m=new ji(A,g.stride);return m.uuid=g.uuid,t[b]=m,m}function i(C,b){if(o[b]!==void 0)return o[b];let g=C.arrayBuffers[b],p=new Uint32Array(g).buffer;return o[b]=p,p}let r=e.isInstancedBufferGeometry?new y1:new ra,s=e.data.index;if(s!==void 0){let C=ns(s.type,s.array);r.setIndex(new ha(C,1))}let c=e.data.attributes;for(let C in c){let b=c[C],E;if(b.isInterleavedBufferAttribute){let g=n(e.data,b.data);E=new ei(g,b.itemSize,b.offset,b.normalized)}else{let g=ns(b.type,b.array),p=b.isInstancedBufferAttribute?In:ha;E=new p(g,b.itemSize,b.normalized)}b.name!==void 0&&(E.name=b.name),b.usage!==void 0&&E.setUsage(b.usage),r.setAttribute(C,E)}let u=e.data.morphAttributes;if(u)for(let C in u){let b=u[C],E=[];for(let g=0,p=b.length;g<p;g++){let A=b[g],m;if(A.isInterleavedBufferAttribute){let f=n(e.data,A.data);m=new ei(f,A.itemSize,A.offset,A.normalized)}else{let f=ns(A.type,A.array);m=new ha(f,A.itemSize,A.normalized)}A.name!==void 0&&(m.name=A.name),E.push(m)}r.morphAttributes[C]=E}e.data.morphTargetsRelative&&(r.morphTargetsRelative=!0);let T=e.data.groups||e.data.drawcalls||e.data.offsets;if(T!==void 0)for(let C=0,b=T.length;C!==b;++C){let E=T[C];r.addGroup(E.start,E.count,E.materialIndex)}let h=e.data.boundingSphere;if(h!==void 0){let C=new k;h.center!==void 0&&C.fromArray(h.center),r.boundingSphere=new To(C,h.radius)}return e.name&&(r.name=e.name),e.userData&&(r.userData=e.userData),r}},Vp=class extends No{constructor(e){super(e)}load(e,t,o,n){let i=this,r=this.path===""?Qc.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||r;let s=new F0(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(c){let u=null;try{u=JSON.parse(c)}catch(T){n!==void 0&&n(T),console.error("THREE:ObjectLoader: Can't parse "+e+".",T.message);return}let l=u.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry"){n!==void 0&&n(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}i.parse(u,t)},o,n)}async loadAsync(e,t){let o=this,n=this.path===""?Qc.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||n;let i=new F0(this.manager);i.setPath(this.path),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials);let r=await i.loadAsync(e,t),s=JSON.parse(r),c=s.metadata;if(c===void 0||c.type===void 0||c.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await o.parseAsync(s)}parse(e,t){let o=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=this.parseImages(e.images,function(){t!==void 0&&t(u)}),s=this.parseTextures(e.textures,r),c=this.parseMaterials(e.materials,s),u=this.parseObject(e.object,i,c,s,o),l=this.parseSkeletons(e.skeletons,u);if(this.bindSkeletons(u,l),t!==void 0){let T=!1;for(let h in r)if(r[h].data instanceof HTMLImageElement){T=!0;break}T===!1&&t(u)}return u}async parseAsync(e){let t=this.parseAnimations(e.animations),o=this.parseShapes(e.shapes),n=this.parseGeometries(e.geometries,o),i=await this.parseImagesAsync(e.images),r=this.parseTextures(e.textures,i),s=this.parseMaterials(e.materials,r),c=this.parseObject(e.object,n,s,r,t),u=this.parseSkeletons(e.skeletons,c);return this.bindSkeletons(c,u),c}parseShapes(e){let t={};if(e!==void 0)for(let o=0,n=e.length;o<n;o++){let i=new B0().fromJSON(e[o]);t[i.uuid]=i}return t}parseSkeletons(e,t){let o={},n={};if(t.traverse(function(i){i.isBone&&(n[i.uuid]=i)}),e!==void 0)for(let i=0,r=e.length;i<r;i++){let s=new Ud().fromJSON(e[i],n);o[s.uuid]=s}return o}parseGeometries(e,t){let o={};if(e!==void 0){let n=new _1;for(let i=0,r=e.length;i<r;i++){let s,c=e[i];switch(c.type){case"BufferGeometry":case"InstancedBufferGeometry":s=n.parse(c);break;default:c.type in lh?s=lh[c.type].fromJSON(c,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${c.type}"`)}s.uuid=c.uuid,c.name!==void 0&&(s.name=c.name),c.userData!==void 0&&(s.userData=c.userData),o[c.uuid]=s}}return o}parseMaterials(e,t){let o={},n={};if(e!==void 0){let i=new C1;i.setTextures(t);for(let r=0,s=e.length;r<s;r++){let c=e[r];o[c.uuid]===void 0&&(o[c.uuid]=i.parse(c)),n[c.uuid]=o[c.uuid]}}return n}parseAnimations(e){let t={};if(e!==void 0)for(let o=0;o<e.length;o++){let n=e[o],i=qi.parse(n);t[i.uuid]=i}return t}parseImages(e,t){let o=this,n={},i;function r(c){return o.manager.itemStart(c),i.load(c,function(){o.manager.itemEnd(c)},void 0,function(){o.manager.itemError(c),o.manager.itemEnd(c)})}function s(c){if(typeof c=="string"){let u=c,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(u)?u:o.resourcePath+u;return r(l)}else return c.data?{data:ns(c.type,c.data),width:c.width,height:c.height}:null}if(e!==void 0&&e.length>0){let c=new Jc(t);i=new Qi(c),i.setCrossOrigin(this.crossOrigin);for(let u=0,l=e.length;u<l;u++){let T=e[u],h=T.url;if(Array.isArray(h)){let C=[];for(let b=0,E=h.length;b<E;b++){let g=h[b],p=s(g);p!==null&&(p instanceof HTMLImageElement?C.push(p):C.push(new Ln(p.data,p.width,p.height)))}n[T.uuid]=new Cn(C)}else{let C=s(T.url);n[T.uuid]=new Cn(C)}}}return n}async parseImagesAsync(e){let t=this,o={},n;async function i(r){if(typeof r=="string"){let s=r,c=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(s)?s:t.resourcePath+s;return await n.loadAsync(c)}else return r.data?{data:ns(r.type,r.data),width:r.width,height:r.height}:null}if(e!==void 0&&e.length>0){n=new Qi(this.manager),n.setCrossOrigin(this.crossOrigin);for(let r=0,s=e.length;r<s;r++){let c=e[r],u=c.url;if(Array.isArray(u)){let l=[];for(let T=0,h=u.length;T<h;T++){let C=u[T],b=await i(C);b!==null&&(b instanceof HTMLImageElement?l.push(b):l.push(new Ln(b.data,b.width,b.height)))}o[c.uuid]=new Cn(l)}else{let l=await i(c.url);o[c.uuid]=new Cn(l)}}}return o}parseTextures(e,t){function o(i,r){return typeof i=="number"?i:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",i),r[i])}let n={};if(e!==void 0)for(let i=0,r=e.length;i<r;i++){let s=e[i];s.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',s.uuid),t[s.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",s.image);let c=t[s.image],u=c.data,l;Array.isArray(u)?(l=new Ui,u.length===6&&(l.needsUpdate=!0)):(u&&u.data?l=new Ln:l=new lo,u&&(l.needsUpdate=!0)),l.source=c,l.uuid=s.uuid,s.name!==void 0&&(l.name=s.name),s.mapping!==void 0&&(l.mapping=o(s.mapping,zy)),s.channel!==void 0&&(l.channel=s.channel),s.offset!==void 0&&l.offset.fromArray(s.offset),s.repeat!==void 0&&l.repeat.fromArray(s.repeat),s.center!==void 0&&l.center.fromArray(s.center),s.rotation!==void 0&&(l.rotation=s.rotation),s.wrap!==void 0&&(l.wrapS=o(s.wrap[0],ph),l.wrapT=o(s.wrap[1],ph)),s.format!==void 0&&(l.format=s.format),s.internalFormat!==void 0&&(l.internalFormat=s.internalFormat),s.type!==void 0&&(l.type=s.type),s.colorSpace!==void 0&&(l.colorSpace=s.colorSpace),s.encoding!==void 0&&(l.encoding=s.encoding),s.minFilter!==void 0&&(l.minFilter=o(s.minFilter,fh)),s.magFilter!==void 0&&(l.magFilter=o(s.magFilter,fh)),s.anisotropy!==void 0&&(l.anisotropy=s.anisotropy),s.flipY!==void 0&&(l.flipY=s.flipY),s.generateMipmaps!==void 0&&(l.generateMipmaps=s.generateMipmaps),s.premultiplyAlpha!==void 0&&(l.premultiplyAlpha=s.premultiplyAlpha),s.unpackAlignment!==void 0&&(l.unpackAlignment=s.unpackAlignment),s.compareFunction!==void 0&&(l.compareFunction=s.compareFunction),s.userData!==void 0&&(l.userData=s.userData),n[s.uuid]=l}return n}parseObject(e,t,o,n,i){let r;function s(h){return t[h]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",h),t[h]}function c(h){if(h!==void 0){if(Array.isArray(h)){let C=[];for(let b=0,E=h.length;b<E;b++){let g=h[b];o[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),C.push(o[g])}return C}return o[h]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",h),o[h]}}function u(h){return n[h]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",h),n[h]}let l,T;switch(e.type){case"Scene":r=new Ts,e.background!==void 0&&(Number.isInteger(e.background)?r.background=new Bt(e.background):r.background=u(e.background)),e.environment!==void 0&&(r.environment=u(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?r.fog=new Es(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(r.fog=new zd(e.fog.color,e.fog.density)),e.fog.name!==""&&(r.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(r.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(r.backgroundIntensity=e.backgroundIntensity);break;case"PerspectiveCamera":r=new ao(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(r.focus=e.focus),e.zoom!==void 0&&(r.zoom=e.zoom),e.filmGauge!==void 0&&(r.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(r.filmOffset=e.filmOffset),e.view!==void 0&&(r.view=Object.assign({},e.view));break;case"OrthographicCamera":r=new gs(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(r.zoom=e.zoom),e.view!==void 0&&(r.view=Object.assign({},e.view));break;case"AmbientLight":r=new g1(e.color,e.intensity);break;case"DirectionalLight":r=new xs(e.color,e.intensity);break;case"PointLight":r=new b1(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":r=new A1(e.color,e.intensity,e.width,e.height);break;case"SpotLight":r=new h1(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay);break;case"HemisphereLight":r=new Ms(e.color,e.groundColor,e.intensity);break;case"LightProbe":r=new T1().fromJSON(e);break;case"SkinnedMesh":l=s(e.geometry),T=c(e.material),r=new Gd(l,T),e.bindMode!==void 0&&(r.bindMode=e.bindMode),e.bindMatrix!==void 0&&r.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(r.skeleton=e.skeleton);break;case"Mesh":l=s(e.geometry),T=c(e.material),r=new Jt(l,T);break;case"InstancedMesh":l=s(e.geometry),T=c(e.material);let h=e.count,C=e.instanceMatrix,b=e.instanceColor;r=new oo(l,T,h),r.instanceMatrix=new In(new Float32Array(C.array),16),b!==void 0&&(r.instanceColor=new In(new Float32Array(b.array),b.itemSize));break;case"BatchedMesh":l=s(e.geometry),T=c(e.material),r=new Wd(e.maxGeometryCount,e.maxVertexCount,e.maxIndexCount,T),r.geometry=l,r.perObjectFrustumCulled=e.perObjectFrustumCulled,r.sortObjects=e.sortObjects,r._drawRanges=e.drawRanges,r._reservedRanges=e.reservedRanges,r._visibility=e.visibility,r._active=e.active,r._bounds=e.bounds.map(E=>{let g=new Ia;g.min.fromArray(E.boxMin),g.max.fromArray(E.boxMax);let p=new To;return p.radius=E.sphereRadius,p.center.fromArray(E.sphereCenter),{boxInitialized:E.boxInitialized,box:g,sphereInitialized:E.sphereInitialized,sphere:p}}),r._maxGeometryCount=e.maxGeometryCount,r._maxVertexCount=e.maxVertexCount,r._maxIndexCount=e.maxIndexCount,r._geometryInitialized=e.geometryInitialized,r._geometryCount=e.geometryCount,r._matricesTexture=u(e.matricesTexture.uuid);break;case"LOD":r=new kd;break;case"Line":r=new y0(s(e.geometry),c(e.material));break;case"LineLoop":r=new jd(s(e.geometry),c(e.material));break;case"LineSegments":r=new Qo(s(e.geometry),c(e.material));break;case"PointCloud":case"Points":r=new Cs(s(e.geometry),c(e.material));break;case"Sprite":r=new yo(c(e.material));break;case"Group":r=new Ct;break;case"Bone":r=new Hc;break;default:r=new ya}if(r.uuid=e.uuid,e.name!==void 0&&(r.name=e.name),e.matrix!==void 0?(r.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(r.matrixAutoUpdate=e.matrixAutoUpdate),r.matrixAutoUpdate&&r.matrix.decompose(r.position,r.quaternion,r.scale)):(e.position!==void 0&&r.position.fromArray(e.position),e.rotation!==void 0&&r.rotation.fromArray(e.rotation),e.quaternion!==void 0&&r.quaternion.fromArray(e.quaternion),e.scale!==void 0&&r.scale.fromArray(e.scale)),e.up!==void 0&&r.up.fromArray(e.up),e.castShadow!==void 0&&(r.castShadow=e.castShadow),e.receiveShadow!==void 0&&(r.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.bias!==void 0&&(r.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(r.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(r.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&r.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(r.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(r.visible=e.visible),e.frustumCulled!==void 0&&(r.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(r.renderOrder=e.renderOrder),e.userData!==void 0&&(r.userData=e.userData),e.layers!==void 0&&(r.layers.mask=e.layers),e.children!==void 0){let h=e.children;for(let C=0;C<h.length;C++)r.add(this.parseObject(h[C],t,o,n,i))}if(e.animations!==void 0){let h=e.animations;for(let C=0;C<h.length;C++){let b=h[C];r.animations.push(i[b])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(r.autoUpdate=e.autoUpdate);let h=e.levels;for(let C=0;C<h.length;C++){let b=h[C],E=r.getObjectByProperty("uuid",b.object);E!==void 0&&r.addLevel(E,b.distance,b.hysteresis)}}return r}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(o){if(o.isSkinnedMesh===!0&&o.skeleton!==void 0){let n=t[o.skeleton];n===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",o.skeleton):o.bind(n,o.bindMatrix)}})}},zy={UVMapping:I1,CubeReflectionMapping:xn,CubeRefractionMapping:qn,EquirectangularReflectionMapping:Ec,EquirectangularRefractionMapping:Tc,CubeUVReflectionMapping:ws},ph={RepeatWrapping:d0,ClampToEdgeWrapping:Fo,MirroredRepeatWrapping:Cc},fh={NearestFilter:eo,NearestMipmapNearestFilter:Dd,NearestMipmapLinearFilter:mc,LinearFilter:to,LinearMipmapNearestFilter:u2,LinearMipmapLinearFilter:Qn},Op=class extends No{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,o,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,r=_n.get(e);if(r!==void 0){if(i.manager.itemStart(e),r.then){r.then(u=>{t&&t(u),i.manager.itemEnd(e)}).catch(u=>{n&&n(u)});return}return setTimeout(function(){t&&t(r),i.manager.itemEnd(e)},0),r}let s={};s.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",s.headers=this.requestHeader;let c=fetch(e,s).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign(i.options,{colorSpaceConversion:"none"}))}).then(function(u){return _n.add(e,u),t&&t(u),i.manager.itemEnd(e),u}).catch(function(u){n&&n(u),_n.remove(e),i.manager.itemError(e),i.manager.itemEnd(e)});_n.add(e,c),i.manager.itemStart(e)}},gd,el=class{static getContext(){return gd===void 0&&(gd=new(window.AudioContext||window.webkitAudioContext)),gd}static setContext(e){gd=e}},Bp=class extends No{constructor(e){super(e)}load(e,t,o,n){let i=this,r=new F0(this.manager);r.setResponseType("arraybuffer"),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,function(c){try{let u=c.slice(0);el.getContext().decodeAudioData(u,function(T){t(T)}).catch(s)}catch(u){s(u)}},o,n);function s(c){n?n(c):console.error(c),i.manager.itemError(e)}}},hh=new Gt,bh=new Gt,xi=new Gt,Fp=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new ao,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new ao,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,xi.copy(e.projectionMatrix);let n=t.eyeSep/2,i=n*t.near/t.focus,r=t.near*Math.tan(ki*t.fov*.5)/t.zoom,s,c;bh.elements[12]=-n,hh.elements[12]=n,s=-r*t.aspect+i,c=r*t.aspect+i,xi.elements[0]=2*t.near/(c-s),xi.elements[8]=(c+s)/(c-s),this.cameraL.projectionMatrix.copy(xi),s=-r*t.aspect-i,c=r*t.aspect-i,xi.elements[0]=2*t.near/(c-s),xi.elements[8]=(c+s)/(c-s),this.cameraR.projectionMatrix.copy(xi)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(bh),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(hh)}},Is=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=gh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=gh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function gh(){return(typeof performance>"u"?Date:performance).now()}var Ii=new k,Ah=new qt,ky=new k,Ri=new k,Hp=class extends ya{constructor(){super(),this.type="AudioListener",this.context=el.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Is}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener,o=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(Ii,Ah,ky),Ri.set(0,0,-1).applyQuaternion(Ah),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Ii.x,n),t.positionY.linearRampToValueAtTime(Ii.y,n),t.positionZ.linearRampToValueAtTime(Ii.z,n),t.forwardX.linearRampToValueAtTime(Ri.x,n),t.forwardY.linearRampToValueAtTime(Ri.y,n),t.forwardZ.linearRampToValueAtTime(Ri.z,n),t.upX.linearRampToValueAtTime(o.x,n),t.upY.linearRampToValueAtTime(o.y,n),t.upZ.linearRampToValueAtTime(o.z,n)}else t.setPosition(Ii.x,Ii.y,Ii.z),t.setOrientation(Ri.x,Ri.y,Ri.z,o.x,o.y,o.z)}},v1=class extends ya{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){if(this.detune=e,this.source.detune!==void 0)return this.isPlaying===!0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}},Di=new k,Eh=new qt,Gy=new k,wi=new k,Np=class extends v1{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,o){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=o,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Di,Eh,Gy),wi.set(0,0,1).applyQuaternion(Eh);let t=this.panner;if(t.positionX){let o=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Di.x,o),t.positionY.linearRampToValueAtTime(Di.y,o),t.positionZ.linearRampToValueAtTime(Di.z,o),t.orientationX.linearRampToValueAtTime(wi.x,o),t.orientationY.linearRampToValueAtTime(wi.y,o),t.orientationZ.linearRampToValueAtTime(wi.z,o)}else t.setPosition(Di.x,Di.y,Di.z),t.setOrientation(wi.x,wi.y,wi.z)}},zp=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let o=0;o<t.length;o++)e+=t[o];return e/t.length}},S1=class{constructor(e,t,o){this.binding=e,this.valueSize=o;let n,i,r;switch(t){case"quaternion":n=this._slerp,i=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(o*6),this._workIndex=5;break;case"string":case"bool":n=this._select,i=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(o*5);break;default:n=this._lerp,i=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(o*5)}this._mixBufferRegion=n,this._mixBufferRegionAdditive=i,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let o=this.buffer,n=this.valueSize,i=e*n+n,r=this.cumulativeWeight;if(r===0){for(let s=0;s!==n;++s)o[i+s]=o[s];r=t}else{r+=t;let s=t/r;this._mixBufferRegion(o,i,0,s,n)}this.cumulativeWeight=r}accumulateAdditive(e){let t=this.buffer,o=this.valueSize,n=o*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,n,0,e,o),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,o=this.buffer,n=e*t+t,i=this.cumulativeWeight,r=this.cumulativeWeightAdditive,s=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let c=t*this._origIndex;this._mixBufferRegion(o,n,c,1-i,t)}r>0&&this._mixBufferRegionAdditive(o,n,this._addIndex*t,1,t);for(let c=t,u=t+t;c!==u;++c)if(o[c]!==o[c+t]){s.setValue(o,n);break}}saveOriginalState(){let e=this.binding,t=this.buffer,o=this.valueSize,n=o*this._origIndex;e.getValue(t,n);for(let i=o,r=n;i!==r;++i)t[i]=t[n+i%o];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let o=e;o<t;o++)this.buffer[o]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let o=0;o<this.valueSize;o++)this.buffer[t+o]=this.buffer[e+o]}_select(e,t,o,n,i){if(n>=.5)for(let r=0;r!==i;++r)e[t+r]=e[o+r]}_slerp(e,t,o,n){qt.slerpFlat(e,t,e,t,e,o,n)}_slerpAdditive(e,t,o,n,i){let r=this._workIndex*i;qt.multiplyQuaternionsFlat(e,r,e,t,e,o),qt.slerpFlat(e,t,e,t,e,r,n)}_lerp(e,t,o,n,i){let r=1-n;for(let s=0;s!==i;++s){let c=t+s;e[c]=e[c]*r+e[o+s]*n}}_lerpAdditive(e,t,o,n,i){for(let r=0;r!==i;++r){let s=t+r;e[s]=e[s]+e[o+r]*n}}},L2="\\[\\]\\.:\\/",Uy=new RegExp("["+L2+"]","g"),M2="[^"+L2+"]",Wy="[^"+L2.replace("\\.","")+"]",jy=/((?:WC+[\/:])*)/.source.replace("WC",M2),Xy=/(WCOD+)?/.source.replace("WCOD",Wy),$y=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",M2),Yy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",M2),Zy=new RegExp("^"+jy+Xy+$y+Yy+"$"),Ky=["material","materials","bones","map"],kp=class{constructor(e,t,o){let n=o||Sa.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let o=this._targetGroup.nCachedObjects_,n=this._bindings[o];n!==void 0&&n.getValue(e,t)}setValue(e,t){let o=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=o.length;n!==i;++n)o[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,o=e.length;t!==o;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,o=e.length;t!==o;++t)e[t].unbind()}},Sa=class a{constructor(e,t,o){this.path=t,this.parsedPath=o||a.parseTrackName(t),this.node=a.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,o){return e&&e.isAnimationObjectGroup?new a.Composite(e,t,o):new a(e,t,o)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Uy,"")}static parseTrackName(e){let t=Zy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let o={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=o.nodeName&&o.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let i=o.nodeName.substring(n+1);Ky.indexOf(i)!==-1&&(o.nodeName=o.nodeName.substring(0,n),o.objectName=i)}if(o.propertyName===null||o.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return o}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let o=e.skeleton.getBoneByName(t);if(o!==void 0)return o}if(e.children){let o=function(i){for(let r=0;r<i.length;r++){let s=i[r];if(s.name===t||s.uuid===t)return s;let c=o(s.children);if(c)return c}return null},n=o(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let o=this.resolvedProperty;for(let n=0,i=o.length;n!==i;++n)e[t++]=o[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let o=this.resolvedProperty;for(let n=0,i=o.length;n!==i;++n)o[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let o=this.resolvedProperty;for(let n=0,i=o.length;n!==i;++n)o[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let o=this.resolvedProperty;for(let n=0,i=o.length;n!==i;++n)o[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,o=t.objectName,n=t.propertyName,i=t.propertyIndex;if(e||(e=a.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(o){let u=t.objectIndex;switch(o){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===u){u=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[o]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[o]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let r=e[n];if(r===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+n+" but it wasn't found.",e);return}let s=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?s=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(i!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[i]!==void 0&&(i=e.morphTargetDictionary[i])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=i}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Sa.Composite=kp;Sa.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Sa.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Sa.prototype.GetterByBindingType=[Sa.prototype._getValue_direct,Sa.prototype._getValue_array,Sa.prototype._getValue_arrayElement,Sa.prototype._getValue_toArray];Sa.prototype.SetterByBindingTypeAndVersioning=[[Sa.prototype._setValue_direct,Sa.prototype._setValue_direct_setNeedsUpdate,Sa.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Sa.prototype._setValue_array,Sa.prototype._setValue_array_setNeedsUpdate,Sa.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Sa.prototype._setValue_arrayElement,Sa.prototype._setValue_arrayElement_setNeedsUpdate,Sa.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Sa.prototype._setValue_fromArray,Sa.prototype._setValue_fromArray_setNeedsUpdate,Sa.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gp=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=l0(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let o=0,n=arguments.length;o!==n;++o)e[arguments[o].uuid]=o;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,o=this._paths,n=this._parsedPaths,i=this._bindings,r=i.length,s,c=e.length,u=this.nCachedObjects_;for(let l=0,T=arguments.length;l!==T;++l){let h=arguments[l],C=h.uuid,b=t[C];if(b===void 0){b=c++,t[C]=b,e.push(h);for(let E=0,g=r;E!==g;++E)i[E].push(new Sa(h,o[E],n[E]))}else if(b<u){s=e[b];let E=--u,g=e[E];t[g.uuid]=b,e[b]=g,t[C]=E,e[E]=h;for(let p=0,A=r;p!==A;++p){let m=i[p],f=m[E],_=m[b];m[b]=f,_===void 0&&(_=new Sa(h,o[p],n[p])),m[E]=_}}else e[b]!==s&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=u}remove(){let e=this._objects,t=this._indicesByUUID,o=this._bindings,n=o.length,i=this.nCachedObjects_;for(let r=0,s=arguments.length;r!==s;++r){let c=arguments[r],u=c.uuid,l=t[u];if(l!==void 0&&l>=i){let T=i++,h=e[T];t[h.uuid]=l,e[l]=h,t[u]=T,e[T]=c;for(let C=0,b=n;C!==b;++C){let E=o[C],g=E[T],p=E[l];E[l]=g,E[T]=p}}}this.nCachedObjects_=i}uncache(){let e=this._objects,t=this._indicesByUUID,o=this._bindings,n=o.length,i=this.nCachedObjects_,r=e.length;for(let s=0,c=arguments.length;s!==c;++s){let u=arguments[s],l=u.uuid,T=t[l];if(T!==void 0)if(delete t[l],T<i){let h=--i,C=e[h],b=--r,E=e[b];t[C.uuid]=T,e[T]=C,t[E.uuid]=h,e[h]=E,e.pop();for(let g=0,p=n;g!==p;++g){let A=o[g],m=A[h],f=A[b];A[T]=m,A[h]=f,A.pop()}}else{let h=--r,C=e[h];h>0&&(t[C.uuid]=T),e[T]=C,e.pop();for(let b=0,E=n;b!==E;++b){let g=o[b];g[T]=g[h],g.pop()}}}this.nCachedObjects_=i}subscribe_(e,t){let o=this._bindingsIndicesByPath,n=o[e],i=this._bindings;if(n!==void 0)return i[n];let r=this._paths,s=this._parsedPaths,c=this._objects,u=c.length,l=this.nCachedObjects_,T=new Array(u);n=i.length,o[e]=n,r.push(e),s.push(t),i.push(T);for(let h=l,C=c.length;h!==C;++h){let b=c[h];T[h]=new Sa(b,e,t)}return T}unsubscribe_(e){let t=this._bindingsIndicesByPath,o=t[e];if(o!==void 0){let n=this._paths,i=this._parsedPaths,r=this._bindings,s=r.length-1,c=r[s],u=e[s];t[u]=o,r[o]=c,r.pop(),i[o]=i[s],i.pop(),n[o]=n[s],n.pop()}}},P1=class{constructor(e,t,o=null,n=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=o,this.blendMode=n;let i=t.tracks,r=i.length,s=new Array(r),c={endingStart:Fi,endingEnd:Fi};for(let u=0;u!==r;++u){let l=i[u].createInterpolant(null);s[u]=l,l.settings=c}this._interpolantSettings=c,this._interpolants=s,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=g5,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,o){if(e.fadeOut(t),this.fadeIn(t),o){let n=this._clip.duration,i=e._clip.duration,r=i/n,s=n/i;e.warp(1,r,t),this.warp(s,1,t)}return this}crossFadeTo(e,t,o){return e.crossFadeFrom(this,t,o)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,o){let n=this._mixer,i=n.time,r=this.timeScale,s=this._timeScaleInterpolant;s===null&&(s=n._lendControlInterpolant(),this._timeScaleInterpolant=s);let c=s.parameterPositions,u=s.sampleValues;return c[0]=i,c[1]=i+o,u[0]=e/r,u[1]=t/r,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,o,n){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let c=(e-i)*o;c<0||o===0?t=0:(this._startTime=null,t=o*c)}t*=this._updateTimeScale(e);let r=this._updateTime(t),s=this._updateWeight(e);if(s>0){let c=this._interpolants,u=this._propertyBindings;switch(this.blendMode){case E2:for(let l=0,T=c.length;l!==T;++l)c[l].evaluate(r),u[l].accumulateAdditive(s);break;case D1:default:for(let l=0,T=c.length;l!==T;++l)c[l].evaluate(r),u[l].accumulate(n,s)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let o=this._weightInterpolant;if(o!==null){let n=o.evaluate(e)[0];t*=n,e>o.parameterPositions[1]&&(this.stopFading(),n===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let o=this._timeScaleInterpolant;if(o!==null){let n=o.evaluate(e)[0];t*=n,e>o.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,o=this.loop,n=this.time+e,i=this._loopCount,r=o===A5;if(e===0)return i===-1?n:r&&(i&1)===1?t-n:n;if(o===b5){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(n>=t)n=t;else if(n<0)n=0;else{this.time=n;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),n>=t||n<0){let s=Math.floor(n/t);n-=t*s,i+=Math.abs(s);let c=this.repetitions-i;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,n=e>0?t:0,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let u=e<0;this._setEndings(u,!u,r)}else this._setEndings(!1,!1,r);this._loopCount=i,this.time=n,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:s})}}else this.time=n;if(r&&(i&1)===1)return t-n}return n}_setEndings(e,t,o){let n=this._interpolantSettings;o?(n.endingStart=Hi,n.endingEnd=Hi):(e?n.endingStart=this.zeroSlopeAtStart?Hi:Fi:n.endingStart=vc,t?n.endingEnd=this.zeroSlopeAtEnd?Hi:Fi:n.endingEnd=vc)}_scheduleFading(e,t,o){let n=this._mixer,i=n.time,r=this._weightInterpolant;r===null&&(r=n._lendControlInterpolant(),this._weightInterpolant=r);let s=r.parameterPositions,c=r.sampleValues;return s[0]=i,c[0]=t,s[1]=i+e,c[1]=o,this}},Jy=new Float32Array(1),Up=class extends u0{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let o=e._localRoot||this._root,n=e._clip.tracks,i=n.length,r=e._propertyBindings,s=e._interpolants,c=o.uuid,u=this._bindingsByRootAndName,l=u[c];l===void 0&&(l={},u[c]=l);for(let T=0;T!==i;++T){let h=n[T],C=h.name,b=l[C];if(b!==void 0)++b.referenceCount,r[T]=b;else{if(b=r[T],b!==void 0){b._cacheIndex===null&&(++b.referenceCount,this._addInactiveBinding(b,c,C));continue}let E=t&&t._propertyBindings[T].binding.parsedPath;b=new S1(Sa.create(o,C,E),h.ValueTypeName,h.getValueSize()),++b.referenceCount,this._addInactiveBinding(b,c,C),r[T]=b}s[T].resultBuffer=b.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let o=(e._localRoot||this._root).uuid,n=e._clip.uuid,i=this._actionsByClip[n];this._bindAction(e,i&&i.knownActions[0]),this._addInactiveAction(e,n,o)}let t=e._propertyBindings;for(let o=0,n=t.length;o!==n;++o){let i=t[o];i.useCount++===0&&(this._lendBinding(i),i.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let o=0,n=t.length;o!==n;++o){let i=t[o];--i.useCount===0&&(i.restoreOriginalState(),this._takeBackBinding(i))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,o){let n=this._actions,i=this._actionsByClip,r=i[t];if(r===void 0)r={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,i[t]=r;else{let s=r.knownActions;e._byClipCacheIndex=s.length,s.push(e)}e._cacheIndex=n.length,n.push(e),r.actionByRoot[o]=e}_removeInactiveAction(e){let t=this._actions,o=t[t.length-1],n=e._cacheIndex;o._cacheIndex=n,t[n]=o,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,r=this._actionsByClip,s=r[i],c=s.knownActions,u=c[c.length-1],l=e._byClipCacheIndex;u._byClipCacheIndex=l,c[l]=u,c.pop(),e._byClipCacheIndex=null;let T=s.actionByRoot,h=(e._localRoot||this._root).uuid;delete T[h],c.length===0&&delete r[i],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let o=0,n=t.length;o!==n;++o){let i=t[o];--i.referenceCount===0&&this._removeInactiveBinding(i)}}_lendAction(e){let t=this._actions,o=e._cacheIndex,n=this._nActiveActions++,i=t[n];e._cacheIndex=n,t[n]=e,i._cacheIndex=o,t[o]=i}_takeBackAction(e){let t=this._actions,o=e._cacheIndex,n=--this._nActiveActions,i=t[n];e._cacheIndex=n,t[n]=e,i._cacheIndex=o,t[o]=i}_addInactiveBinding(e,t,o){let n=this._bindingsByRootAndName,i=this._bindings,r=n[t];r===void 0&&(r={},n[t]=r),r[o]=e,e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,o=e.binding,n=o.rootNode.uuid,i=o.path,r=this._bindingsByRootAndName,s=r[n],c=t[t.length-1],u=e._cacheIndex;c._cacheIndex=u,t[u]=c,t.pop(),delete s[i],Object.keys(s).length===0&&delete r[n]}_lendBinding(e){let t=this._bindings,o=e._cacheIndex,n=this._nActiveBindings++,i=t[n];e._cacheIndex=n,t[n]=e,i._cacheIndex=o,t[o]=i}_takeBackBinding(e){let t=this._bindings,o=e._cacheIndex,n=--this._nActiveBindings,i=t[n];e._cacheIndex=n,t[n]=e,i._cacheIndex=o,t[o]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,o=e[t];return o===void 0&&(o=new Zc(new Float32Array(2),new Float32Array(2),1,Jy),o.__cacheIndex=t,e[t]=o),o}_takeBackControlInterpolant(e){let t=this._controlInterpolants,o=e.__cacheIndex,n=--this._nActiveControlInterpolants,i=t[n];e.__cacheIndex=n,t[n]=e,i.__cacheIndex=o,t[o]=i}clipAction(e,t,o){let n=t||this._root,i=n.uuid,r=typeof e=="string"?qi.findByName(n,e):e,s=r!==null?r.uuid:e,c=this._actionsByClip[s],u=null;if(o===void 0&&(r!==null?o=r.blendMode:o=D1),c!==void 0){let T=c.actionByRoot[i];if(T!==void 0&&T.blendMode===o)return T;u=c.knownActions[0],r===null&&(r=u._clip)}if(r===null)return null;let l=new P1(this,r,t,o);return this._bindAction(l,u),this._addInactiveAction(l,s,i),l}existingAction(e,t){let o=t||this._root,n=o.uuid,i=typeof e=="string"?qi.findByName(o,e):e,r=i?i.uuid:e,s=this._actionsByClip[r];return s!==void 0&&s.actionByRoot[n]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let o=t-1;o>=0;--o)e[o].stop();return this}update(e){e*=this.timeScale;let t=this._actions,o=this._nActiveActions,n=this.time+=e,i=Math.sign(e),r=this._accuIndex^=1;for(let u=0;u!==o;++u)t[u]._update(n,e,i,r);let s=this._bindings,c=this._nActiveBindings;for(let u=0;u!==c;++u)s[u].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,o=e.uuid,n=this._actionsByClip,i=n[o];if(i!==void 0){let r=i.knownActions;for(let s=0,c=r.length;s!==c;++s){let u=r[s];this._deactivateAction(u);let l=u._cacheIndex,T=t[t.length-1];u._cacheIndex=null,u._byClipCacheIndex=null,T._cacheIndex=l,t[l]=T,t.pop(),this._removeInactiveBindingsForAction(u)}delete n[o]}}uncacheRoot(e){let t=e.uuid,o=this._actionsByClip;for(let r in o){let s=o[r].actionByRoot,c=s[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let n=this._bindingsByRootAndName,i=n[t];if(i!==void 0)for(let r in i){let s=i[r];s.restoreOriginalState(),this._removeInactiveBinding(s)}}uncacheAction(e,t){let o=this.existingAction(e,t);o!==null&&(this._deactivateAction(o),this._removeInactiveAction(o))}},Wp=class a{constructor(e){this.value=e}clone(){return new a(this.value.clone===void 0?this.value:this.value.clone())}},qy=0,jp=class extends u0{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:qy++}),this.name="",this.usage=Mc,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let o=0,n=t.length;o<n;o++){let i=Array.isArray(t[o])?t[o]:[t[o]];for(let r=0;r<i.length;r++)this.uniforms.push(i[r].clone())}return this}clone(){return new this.constructor().copy(this)}},Xp=class extends ji{constructor(e,t,o=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=o}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},$p=class{constructor(e,t,o,n,i){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=o,this.elementSize=n,this.count=i,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Rs=class{constructor(e,t,o=0,n=1/0){this.ray=new K0(e,t),this.near=o,this.far=n,this.camera=null,this.layers=new fs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,o=[]){return Yp(e,this,o,t),o.sort(Th),o}intersectObjects(e,t=!0,o=[]){for(let n=0,i=e.length;n<i;n++)Yp(e[n],this,o,t);return o.sort(Th),o}};function Th(a,e){return a.distance-e.distance}function Yp(a,e,t,o){if(a.layers.test(e.layers)&&a.raycast(e,t),o===!0){let n=a.children;for(let i=0,r=n.length;i<r;i++)Yp(n[i],e,t,!0)}}var Ds=class{constructor(e=1,t=0,o=0){return this.radius=e,this.phi=t,this.theta=o,this}set(e,t,o){return this.radius=e,this.phi=t,this.theta=o,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,o){return this.radius=Math.sqrt(e*e+t*t+o*o),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,o),this.phi=Math.acos(Ya(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Zp=class{constructor(e=1,t=0,o=0){return this.radius=e,this.theta=t,this.y=o,this}set(e,t,o){return this.radius=e,this.theta=t,this.y=o,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,o){return this.radius=Math.sqrt(e*e+o*o),this.theta=Math.atan2(e,o),this.y=t,this}clone(){return new this.constructor().copy(this)}},Ch=new ht,Kp=class{constructor(e=new ht(1/0,1/0),t=new ht(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,o=e.length;t<o;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let o=Ch.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(o),this.max.copy(e).add(o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ch).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},yh=new k,Ad=new k,er=class{constructor(e=new k,t=new k){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){yh.subVectors(e,this.start),Ad.subVectors(this.end,this.start);let o=Ad.dot(Ad),i=Ad.dot(yh)/o;return t&&(i=Ya(i,0,1)),i}closestPointToPoint(e,t,o){let n=this.closestPointToPointParameter(e,t);return this.delta(o).multiplyScalar(n).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},_h=new k,Jp=class extends ya{constructor(e,t){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let o=new ra,n=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let r=0,s=1,c=32;r<c;r++,s++){let u=r/c*Math.PI*2,l=s/c*Math.PI*2;n.push(Math.cos(u),Math.sin(u),1,Math.cos(l),Math.sin(l),1)}o.setAttribute("position",new Ut(n,3));let i=new Wa({fog:!1,toneMapped:!1});this.cone=new Qo(o,i),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),_h.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(_h),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},$n=new k,Ed=new Gt,bm=new Gt,qp=class extends Qo{constructor(e){let t=J5(e),o=new ra,n=[],i=[],r=new Bt(0,0,1),s=new Bt(0,1,0);for(let u=0;u<t.length;u++){let l=t[u];l.parent&&l.parent.isBone&&(n.push(0,0,0),n.push(0,0,0),i.push(r.r,r.g,r.b),i.push(s.r,s.g,s.b))}o.setAttribute("position",new Ut(n,3)),o.setAttribute("color",new Ut(i,3));let c=new Wa({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(o,c),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){let t=this.bones,o=this.geometry,n=o.getAttribute("position");bm.copy(this.root.matrixWorld).invert();for(let i=0,r=0;i<t.length;i++){let s=t[i];s.parent&&s.parent.isBone&&(Ed.multiplyMatrices(bm,s.matrixWorld),$n.setFromMatrixPosition(Ed),n.setXYZ(r,$n.x,$n.y,$n.z),Ed.multiplyMatrices(bm,s.parent.matrixWorld),$n.setFromMatrixPosition(Ed),n.setXYZ(r+1,$n.x,$n.y,$n.z),r+=2)}o.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose()}};function J5(a){let e=[];a.isBone===!0&&e.push(a);for(let t=0;t<a.children.length;t++)e.push.apply(e,J5(a.children[t]));return e}var Qp=class extends Jt{constructor(e,t,o){let n=new Rn(t,4,2),i=new Za({wireframe:!0,fog:!1,toneMapped:!1});super(n,i),this.light=e,this.color=o,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Qy=new k,vh=new Bt,Sh=new Bt,e2=class extends ya{constructor(e,t,o){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=o,this.type="HemisphereLightHelper";let n=new Yc(t);n.rotateY(Math.PI*.5),this.material=new Za({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let i=n.getAttribute("position"),r=new Float32Array(i.count*3);n.setAttribute("color",new ha(r,3)),this.add(new Jt(n,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");vh.copy(this.light.color),Sh.copy(this.light.groundColor);for(let o=0,n=t.count;o<n;o++){let i=o<n/2?vh:Sh;t.setXYZ(o,i.r,i.g,i.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(Qy.setFromMatrixPosition(this.light.matrixWorld).negate())}},t2=class extends Qo{constructor(e=10,t=10,o=4473924,n=8947848){o=new Bt(o),n=new Bt(n);let i=t/2,r=e/t,s=e/2,c=[],u=[];for(let h=0,C=0,b=-s;h<=t;h++,b+=r){c.push(-s,0,b,s,0,b),c.push(b,0,-s,b,0,s);let E=h===i?o:n;E.toArray(u,C),C+=3,E.toArray(u,C),C+=3,E.toArray(u,C),C+=3,E.toArray(u,C),C+=3}let l=new ra;l.setAttribute("position",new Ut(c,3)),l.setAttribute("color",new Ut(u,3));let T=new Wa({vertexColors:!0,toneMapped:!1});super(l,T),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},a2=class extends Qo{constructor(e=10,t=16,o=8,n=64,i=4473924,r=8947848){i=new Bt(i),r=new Bt(r);let s=[],c=[];if(t>1)for(let T=0;T<t;T++){let h=T/t*(Math.PI*2),C=Math.sin(h)*e,b=Math.cos(h)*e;s.push(0,0,0),s.push(C,0,b);let E=T&1?i:r;c.push(E.r,E.g,E.b),c.push(E.r,E.g,E.b)}for(let T=0;T<o;T++){let h=T&1?i:r,C=e-e/o*T;for(let b=0;b<n;b++){let E=b/n*(Math.PI*2),g=Math.sin(E)*C,p=Math.cos(E)*C;s.push(g,0,p),c.push(h.r,h.g,h.b),E=(b+1)/n*(Math.PI*2),g=Math.sin(E)*C,p=Math.cos(E)*C,s.push(g,0,p),c.push(h.r,h.g,h.b)}}let u=new ra;u.setAttribute("position",new Ut(s,3)),u.setAttribute("color",new Ut(c,3));let l=new Wa({vertexColors:!0,toneMapped:!1});super(u,l),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Ph=new k,Td=new k,Lh=new k,o2=class extends ya{constructor(e,t,o){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=o,this.type="DirectionalLightHelper",t===void 0&&(t=1);let n=new ra;n.setAttribute("position",new Ut([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let i=new Wa({fog:!1,toneMapped:!1});this.lightPlane=new y0(n,i),this.add(this.lightPlane),n=new ra,n.setAttribute("position",new Ut([0,0,0,0,0,1],3)),this.targetLine=new y0(n,i),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Ph.setFromMatrixPosition(this.light.matrixWorld),Td.setFromMatrixPosition(this.light.target.matrixWorld),Lh.subVectors(Td,Ph),this.lightPlane.lookAt(Td),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Td),this.targetLine.scale.z=Lh.length()}},Cd=new k,$a=new bs,n2=class extends Qo{constructor(e){let t=new ra,o=new Wa({color:16777215,vertexColors:!0,toneMapped:!1}),n=[],i=[],r={};s("n1","n2"),s("n2","n4"),s("n4","n3"),s("n3","n1"),s("f1","f2"),s("f2","f4"),s("f4","f3"),s("f3","f1"),s("n1","f1"),s("n2","f2"),s("n3","f3"),s("n4","f4"),s("p","n1"),s("p","n2"),s("p","n3"),s("p","n4"),s("u1","u2"),s("u2","u3"),s("u3","u1"),s("c","t"),s("p","c"),s("cn1","cn2"),s("cn3","cn4"),s("cf1","cf2"),s("cf3","cf4");function s(b,E){c(b),c(E)}function c(b){n.push(0,0,0),i.push(0,0,0),r[b]===void 0&&(r[b]=[]),r[b].push(n.length/3-1)}t.setAttribute("position",new Ut(n,3)),t.setAttribute("color",new Ut(i,3)),super(t,o),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=r,this.update();let u=new Bt(16755200),l=new Bt(16711680),T=new Bt(43775),h=new Bt(16777215),C=new Bt(3355443);this.setColors(u,l,T,h,C)}setColors(e,t,o,n,i){let s=this.geometry.getAttribute("color");s.setXYZ(0,e.r,e.g,e.b),s.setXYZ(1,e.r,e.g,e.b),s.setXYZ(2,e.r,e.g,e.b),s.setXYZ(3,e.r,e.g,e.b),s.setXYZ(4,e.r,e.g,e.b),s.setXYZ(5,e.r,e.g,e.b),s.setXYZ(6,e.r,e.g,e.b),s.setXYZ(7,e.r,e.g,e.b),s.setXYZ(8,e.r,e.g,e.b),s.setXYZ(9,e.r,e.g,e.b),s.setXYZ(10,e.r,e.g,e.b),s.setXYZ(11,e.r,e.g,e.b),s.setXYZ(12,e.r,e.g,e.b),s.setXYZ(13,e.r,e.g,e.b),s.setXYZ(14,e.r,e.g,e.b),s.setXYZ(15,e.r,e.g,e.b),s.setXYZ(16,e.r,e.g,e.b),s.setXYZ(17,e.r,e.g,e.b),s.setXYZ(18,e.r,e.g,e.b),s.setXYZ(19,e.r,e.g,e.b),s.setXYZ(20,e.r,e.g,e.b),s.setXYZ(21,e.r,e.g,e.b),s.setXYZ(22,e.r,e.g,e.b),s.setXYZ(23,e.r,e.g,e.b),s.setXYZ(24,t.r,t.g,t.b),s.setXYZ(25,t.r,t.g,t.b),s.setXYZ(26,t.r,t.g,t.b),s.setXYZ(27,t.r,t.g,t.b),s.setXYZ(28,t.r,t.g,t.b),s.setXYZ(29,t.r,t.g,t.b),s.setXYZ(30,t.r,t.g,t.b),s.setXYZ(31,t.r,t.g,t.b),s.setXYZ(32,o.r,o.g,o.b),s.setXYZ(33,o.r,o.g,o.b),s.setXYZ(34,o.r,o.g,o.b),s.setXYZ(35,o.r,o.g,o.b),s.setXYZ(36,o.r,o.g,o.b),s.setXYZ(37,o.r,o.g,o.b),s.setXYZ(38,n.r,n.g,n.b),s.setXYZ(39,n.r,n.g,n.b),s.setXYZ(40,i.r,i.g,i.b),s.setXYZ(41,i.r,i.g,i.b),s.setXYZ(42,i.r,i.g,i.b),s.setXYZ(43,i.r,i.g,i.b),s.setXYZ(44,i.r,i.g,i.b),s.setXYZ(45,i.r,i.g,i.b),s.setXYZ(46,i.r,i.g,i.b),s.setXYZ(47,i.r,i.g,i.b),s.setXYZ(48,i.r,i.g,i.b),s.setXYZ(49,i.r,i.g,i.b),s.needsUpdate=!0}update(){let e=this.geometry,t=this.pointMap,o=1,n=1;$a.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),Qa("c",t,e,$a,0,0,-1),Qa("t",t,e,$a,0,0,1),Qa("n1",t,e,$a,-o,-n,-1),Qa("n2",t,e,$a,o,-n,-1),Qa("n3",t,e,$a,-o,n,-1),Qa("n4",t,e,$a,o,n,-1),Qa("f1",t,e,$a,-o,-n,1),Qa("f2",t,e,$a,o,-n,1),Qa("f3",t,e,$a,-o,n,1),Qa("f4",t,e,$a,o,n,1),Qa("u1",t,e,$a,o*.7,n*1.1,-1),Qa("u2",t,e,$a,-o*.7,n*1.1,-1),Qa("u3",t,e,$a,0,n*2,-1),Qa("cf1",t,e,$a,-o,0,1),Qa("cf2",t,e,$a,o,0,1),Qa("cf3",t,e,$a,0,-n,1),Qa("cf4",t,e,$a,0,n,1),Qa("cn1",t,e,$a,-o,0,-1),Qa("cn2",t,e,$a,o,0,-1),Qa("cn3",t,e,$a,0,-n,-1),Qa("cn4",t,e,$a,0,n,-1),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function Qa(a,e,t,o,n,i,r){Cd.set(n,i,r).unproject(o);let s=e[a];if(s!==void 0){let c=t.getAttribute("position");for(let u=0,l=s.length;u<l;u++)c.setXYZ(s[u],Cd.x,Cd.y,Cd.z)}}var yd=new Ia,i2=class extends Qo{constructor(e,t=16776960){let o=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),n=new Float32Array(8*3),i=new ra;i.setIndex(new ha(o,1)),i.setAttribute("position",new ha(n,3)),super(i,new Wa({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&yd.setFromObject(this.object),yd.isEmpty())return;let t=yd.min,o=yd.max,n=this.geometry.attributes.position,i=n.array;i[0]=o.x,i[1]=o.y,i[2]=o.z,i[3]=t.x,i[4]=o.y,i[5]=o.z,i[6]=t.x,i[7]=t.y,i[8]=o.z,i[9]=o.x,i[10]=t.y,i[11]=o.z,i[12]=o.x,i[13]=o.y,i[14]=t.z,i[15]=t.x,i[16]=o.y,i[17]=t.z,i[18]=t.x,i[19]=t.y,i[20]=t.z,i[21]=o.x,i[22]=t.y,i[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},tl=class extends Qo{constructor(e,t=16776960){let o=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),n=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],i=new ra;i.setIndex(new ha(o,1)),i.setAttribute("position",new Ut(n,3)),super(i,new Wa({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},r2=class extends y0{constructor(e,t=1,o=16776960){let n=o,i=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],r=new ra;r.setAttribute("position",new Ut(i,3)),r.computeBoundingSphere(),super(r,new Wa({color:n,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let s=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],c=new ra;c.setAttribute("position",new Ut(s,3)),c.computeBoundingSphere(),this.add(new Jt(c,new Za({color:n,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Mh=new k,_d,gm,s2=class extends ya{constructor(e=new k(0,0,1),t=new k(0,0,0),o=1,n=16776960,i=o*.2,r=i*.2){super(),this.type="ArrowHelper",_d===void 0&&(_d=new ra,_d.setAttribute("position",new Ut([0,0,0,0,1,0],3)),gm=new ba(0,.5,1,5,1),gm.translate(0,-.5,0)),this.position.copy(t),this.line=new y0(_d,new Wa({color:n,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Jt(gm,new Za({color:n,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(o,i,r)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Mh.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Mh,t)}}setLength(e,t=e*.2,o=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(o,t,o),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},c2=class extends Qo{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],o=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],n=new ra;n.setAttribute("position",new Ut(t,3)),n.setAttribute("color",new Ut(o,3));let i=new Wa({vertexColors:!0,toneMapped:!1});super(n,i),this.type="AxesHelper"}setColors(e,t,o){let n=new Bt,i=this.geometry.attributes.color.array;return n.set(e),n.toArray(i,0),n.toArray(i,3),n.set(t),n.toArray(i,6),n.toArray(i,9),n.set(o),n.toArray(i,12),n.toArray(i,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},l2=class{constructor(){this.type="ShapePath",this.color=new Bt,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new $i,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,o,n){return this.currentPath.quadraticCurveTo(e,t,o,n),this}bezierCurveTo(e,t,o,n,i,r){return this.currentPath.bezierCurveTo(e,t,o,n,i,r),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){let A=[];for(let m=0,f=p.length;m<f;m++){let _=p[m],v=new B0;v.curves=_.curves,A.push(v)}return A}function o(p,A){let m=A.length,f=!1;for(let _=m-1,v=0;v<m;_=v++){let y=A[_],S=A[v],L=S.x-y.x,P=S.y-y.y;if(Math.abs(P)>Number.EPSILON){if(P<0&&(y=A[v],L=-L,S=A[_],P=-P),p.y<y.y||p.y>S.y)continue;if(p.y===y.y){if(p.x===y.x)return!0}else{let R=P*(p.x-y.x)-L*(p.y-y.y);if(R===0)return!0;if(R<0)continue;f=!f}}else{if(p.y!==y.y)continue;if(S.x<=p.x&&p.x<=y.x||y.x<=p.x&&p.x<=S.x)return!0}}return f}let n=Y0.isClockWise,i=this.subPaths;if(i.length===0)return[];let r,s,c,u=[];if(i.length===1)return s=i[0],c=new B0,c.curves=s.curves,u.push(c),u;let l=!n(i[0].getPoints());l=e?!l:l;let T=[],h=[],C=[],b=0,E;h[b]=void 0,C[b]=[];for(let p=0,A=i.length;p<A;p++)s=i[p],E=s.getPoints(),r=n(E),r=e?!r:r,r?(!l&&h[b]&&b++,h[b]={s:new B0,p:E},h[b].s.curves=s.curves,l&&b++,C[b]=[]):C[b].push({h:s,p:E[0]});if(!h[0])return t(i);if(h.length>1){let p=!1,A=0;for(let m=0,f=h.length;m<f;m++)T[m]=[];for(let m=0,f=h.length;m<f;m++){let _=C[m];for(let v=0;v<_.length;v++){let y=_[v],S=!0;for(let L=0;L<h.length;L++)o(y.p,h[L].p)&&(m!==L&&A++,S?(S=!1,T[L].push(y)):p=!0);S&&T[m].push(y)}}A>0&&p===!1&&(C=T)}let g;for(let p=0,A=h.length;p<A;p++){c=h[p].s,u.push(c),g=C[p];for(let m=0,f=g.length;m<f;m++)c.holes.push(g[m].h)}return u}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:L1}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=L1);var q5={type:"change"},x2={type:"start"},Q5={type:"end"},B1=new K0,eb=new C0,e_=Math.cos(70*_2.DEG2RAD),F1=class extends u0{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ni.ROTATE,MIDDLE:ni.DOLLY,RIGHT:ni.PAN},this.touches={ONE:ii.ROTATE,TWO:ii.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return s.phi},this.getAzimuthalAngle=function(){return s.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(F){F.addEventListener("keydown",Z),this._domElementKeyEvents=F},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Z),this._domElementKeyEvents=null},this.saveState=function(){o.target0.copy(o.target),o.position0.copy(o.object.position),o.zoom0=o.object.zoom},this.reset=function(){o.target.copy(o.target0),o.object.position.copy(o.position0),o.object.zoom=o.zoom0,o.object.updateProjectionMatrix(),o.dispatchEvent(q5),o.update(),i=n.NONE},this.update=function(){let F=new k,re=new qt().setFromUnitVectors(e.up,new k(0,1,0)),G=re.clone().invert(),X=new k,ne=new qt,de=new k,xe=2*Math.PI;return function(ze=null){let me=o.object.position;F.copy(me).sub(o.target),F.applyQuaternion(re),s.setFromVector3(F),o.autoRotate&&i===n.NONE&&R(L(ze)),o.enableDamping?(s.theta+=c.theta*o.dampingFactor,s.phi+=c.phi*o.dampingFactor):(s.theta+=c.theta,s.phi+=c.phi);let q=o.minAzimuthAngle,he=o.maxAzimuthAngle;isFinite(q)&&isFinite(he)&&(q<-Math.PI?q+=xe:q>Math.PI&&(q-=xe),he<-Math.PI?he+=xe:he>Math.PI&&(he-=xe),q<=he?s.theta=Math.max(q,Math.min(he,s.theta)):s.theta=s.theta>(q+he)/2?Math.max(q,s.theta):Math.min(he,s.theta)),s.phi=Math.max(o.minPolarAngle,Math.min(o.maxPolarAngle,s.phi)),s.makeSafe(),o.enableDamping===!0?o.target.addScaledVector(l,o.dampingFactor):o.target.add(l),o.target.sub(o.cursor),o.target.clampLength(o.minTargetRadius,o.maxTargetRadius),o.target.add(o.cursor),o.zoomToCursor&&v||o.object.isOrthographicCamera?s.radius=ie(s.radius):s.radius=ie(s.radius*u),F.setFromSpherical(s),F.applyQuaternion(G),me.copy(o.target).add(F),o.object.lookAt(o.target),o.enableDamping===!0?(c.theta*=1-o.dampingFactor,c.phi*=1-o.dampingFactor,l.multiplyScalar(1-o.dampingFactor)):(c.set(0,0,0),l.set(0,0,0));let Me=!1;if(o.zoomToCursor&&v){let ke=null;if(o.object.isPerspectiveCamera){let ye=F.length();ke=ie(ye*u);let K=ye-ke;o.object.position.addScaledVector(f,K),o.object.updateMatrixWorld()}else if(o.object.isOrthographicCamera){let ye=new k(_.x,_.y,0);ye.unproject(o.object),o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),o.object.updateProjectionMatrix(),Me=!0;let K=new k(_.x,_.y,0);K.unproject(o.object),o.object.position.sub(K).add(ye),o.object.updateMatrixWorld(),ke=F.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),o.zoomToCursor=!1;ke!==null&&(this.screenSpacePanning?o.target.set(0,0,-1).transformDirection(o.object.matrix).multiplyScalar(ke).add(o.object.position):(B1.origin.copy(o.object.position),B1.direction.set(0,0,-1).transformDirection(o.object.matrix),Math.abs(o.object.up.dot(B1.direction))<e_?e.lookAt(o.target):(eb.setFromNormalAndCoplanarPoint(o.object.up,o.target),B1.intersectPlane(eb,o.target))))}else o.object.isOrthographicCamera&&(o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),o.object.updateProjectionMatrix(),Me=!0);return u=1,v=!1,Me||X.distanceToSquared(o.object.position)>r||8*(1-ne.dot(o.object.quaternion))>r||de.distanceToSquared(o.target)>0?(o.dispatchEvent(q5),X.copy(o.object.position),ne.copy(o.object.quaternion),de.copy(o.target),!0):!1}}(),this.dispose=function(){o.domElement.removeEventListener("contextmenu",Te),o.domElement.removeEventListener("pointerdown",Y),o.domElement.removeEventListener("pointercancel",I),o.domElement.removeEventListener("wheel",fe),o.domElement.removeEventListener("pointermove",w),o.domElement.removeEventListener("pointerup",I),o._domElementKeyEvents!==null&&(o._domElementKeyEvents.removeEventListener("keydown",Z),o._domElementKeyEvents=null)};let o=this,n={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},i=n.NONE,r=1e-6,s=new Ds,c=new Ds,u=1,l=new k,T=new ht,h=new ht,C=new ht,b=new ht,E=new ht,g=new ht,p=new ht,A=new ht,m=new ht,f=new k,_=new ht,v=!1,y=[],S={};function L(F){return F!==null?2*Math.PI/60*o.autoRotateSpeed*F:2*Math.PI/60/60*o.autoRotateSpeed}function P(F){let re=Math.abs(F)/(100*(window.devicePixelRatio|0));return Math.pow(.95,o.zoomSpeed*re)}function R(F){c.theta-=F}function M(F){c.phi-=F}let V=function(){let F=new k;return function(G,X){F.setFromMatrixColumn(X,0),F.multiplyScalar(-G),l.add(F)}}(),x=function(){let F=new k;return function(G,X){o.screenSpacePanning===!0?F.setFromMatrixColumn(X,1):(F.setFromMatrixColumn(X,0),F.crossVectors(o.object.up,F)),F.multiplyScalar(G),l.add(F)}}(),D=function(){let F=new k;return function(G,X){let ne=o.domElement;if(o.object.isPerspectiveCamera){let de=o.object.position;F.copy(de).sub(o.target);let xe=F.length();xe*=Math.tan(o.object.fov/2*Math.PI/180),V(2*G*xe/ne.clientHeight,o.object.matrix),x(2*X*xe/ne.clientHeight,o.object.matrix)}else o.object.isOrthographicCamera?(V(G*(o.object.right-o.object.left)/o.object.zoom/ne.clientWidth,o.object.matrix),x(X*(o.object.top-o.object.bottom)/o.object.zoom/ne.clientHeight,o.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),o.enablePan=!1)}}();function W(F){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u/=F:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function ee(F){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u*=F:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function j(F,re){if(!o.zoomToCursor)return;v=!0;let G=o.domElement.getBoundingClientRect(),X=F-G.left,ne=re-G.top,de=G.width,xe=G.height;_.x=X/de*2-1,_.y=-(ne/xe)*2+1,f.set(_.x,_.y,1).unproject(o.object).sub(o.object.position).normalize()}function ie(F){return Math.max(o.minDistance,Math.min(o.maxDistance,F))}function B(F){T.set(F.clientX,F.clientY)}function U(F){j(F.clientX,F.clientX),p.set(F.clientX,F.clientY)}function Q(F){b.set(F.clientX,F.clientY)}function J(F){h.set(F.clientX,F.clientY),C.subVectors(h,T).multiplyScalar(o.rotateSpeed);let re=o.domElement;R(2*Math.PI*C.x/re.clientHeight),M(2*Math.PI*C.y/re.clientHeight),T.copy(h),o.update()}function oe(F){A.set(F.clientX,F.clientY),m.subVectors(A,p),m.y>0?W(P(m.y)):m.y<0&&ee(P(m.y)),p.copy(A),o.update()}function le(F){E.set(F.clientX,F.clientY),g.subVectors(E,b).multiplyScalar(o.panSpeed),D(g.x,g.y),b.copy(E),o.update()}function Le(F){j(F.clientX,F.clientY),F.deltaY<0?ee(P(F.deltaY)):F.deltaY>0&&W(P(F.deltaY)),o.update()}function Ae(F){let re=!1;switch(F.code){case o.keys.UP:F.ctrlKey||F.metaKey||F.shiftKey?M(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):D(0,o.keyPanSpeed),re=!0;break;case o.keys.BOTTOM:F.ctrlKey||F.metaKey||F.shiftKey?M(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):D(0,-o.keyPanSpeed),re=!0;break;case o.keys.LEFT:F.ctrlKey||F.metaKey||F.shiftKey?R(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):D(o.keyPanSpeed,0),re=!0;break;case o.keys.RIGHT:F.ctrlKey||F.metaKey||F.shiftKey?R(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):D(-o.keyPanSpeed,0),re=!0;break}re&&(F.preventDefault(),o.update())}function ge(F){if(y.length===1)T.set(F.pageX,F.pageY);else{let re=pe(F),G=.5*(F.pageX+re.x),X=.5*(F.pageY+re.y);T.set(G,X)}}function De(F){if(y.length===1)b.set(F.pageX,F.pageY);else{let re=pe(F),G=.5*(F.pageX+re.x),X=.5*(F.pageY+re.y);b.set(G,X)}}function we(F){let re=pe(F),G=F.pageX-re.x,X=F.pageY-re.y,ne=Math.sqrt(G*G+X*X);p.set(0,ne)}function Fe(F){o.enableZoom&&we(F),o.enablePan&&De(F)}function ue(F){o.enableZoom&&we(F),o.enableRotate&&ge(F)}function Ie(F){if(y.length==1)h.set(F.pageX,F.pageY);else{let G=pe(F),X=.5*(F.pageX+G.x),ne=.5*(F.pageY+G.y);h.set(X,ne)}C.subVectors(h,T).multiplyScalar(o.rotateSpeed);let re=o.domElement;R(2*Math.PI*C.x/re.clientHeight),M(2*Math.PI*C.y/re.clientHeight),T.copy(h)}function Be(F){if(y.length===1)E.set(F.pageX,F.pageY);else{let re=pe(F),G=.5*(F.pageX+re.x),X=.5*(F.pageY+re.y);E.set(G,X)}g.subVectors(E,b).multiplyScalar(o.panSpeed),D(g.x,g.y),b.copy(E)}function Ve(F){let re=pe(F),G=F.pageX-re.x,X=F.pageY-re.y,ne=Math.sqrt(G*G+X*X);A.set(0,ne),m.set(0,Math.pow(A.y/p.y,o.zoomSpeed)),W(m.y),p.copy(A);let de=(F.pageX+re.x)*.5,xe=(F.pageY+re.y)*.5;j(de,xe)}function te(F){o.enableZoom&&Ve(F),o.enablePan&&Be(F)}function O(F){o.enableZoom&&Ve(F),o.enableRotate&&Ie(F)}function Y(F){o.enabled!==!1&&(y.length===0&&(o.domElement.setPointerCapture(F.pointerId),o.domElement.addEventListener("pointermove",w),o.domElement.addEventListener("pointerup",I)),$(F),F.pointerType==="touch"?be(F):N(F))}function w(F){o.enabled!==!1&&(F.pointerType==="touch"?Se(F):ae(F))}function I(F){ve(F),y.length===0&&(o.domElement.releasePointerCapture(F.pointerId),o.domElement.removeEventListener("pointermove",w),o.domElement.removeEventListener("pointerup",I)),o.dispatchEvent(Q5),i=n.NONE}function N(F){let re;switch(F.button){case 0:re=o.mouseButtons.LEFT;break;case 1:re=o.mouseButtons.MIDDLE;break;case 2:re=o.mouseButtons.RIGHT;break;default:re=-1}switch(re){case ni.DOLLY:if(o.enableZoom===!1)return;U(F),i=n.DOLLY;break;case ni.ROTATE:if(F.ctrlKey||F.metaKey||F.shiftKey){if(o.enablePan===!1)return;Q(F),i=n.PAN}else{if(o.enableRotate===!1)return;B(F),i=n.ROTATE}break;case ni.PAN:if(F.ctrlKey||F.metaKey||F.shiftKey){if(o.enableRotate===!1)return;B(F),i=n.ROTATE}else{if(o.enablePan===!1)return;Q(F),i=n.PAN}break;default:i=n.NONE}i!==n.NONE&&o.dispatchEvent(x2)}function ae(F){switch(i){case n.ROTATE:if(o.enableRotate===!1)return;J(F);break;case n.DOLLY:if(o.enableZoom===!1)return;oe(F);break;case n.PAN:if(o.enablePan===!1)return;le(F);break}}function fe(F){o.enabled===!1||o.enableZoom===!1||i!==n.NONE||(F.preventDefault(),o.dispatchEvent(x2),Le(F),o.dispatchEvent(Q5))}function Z(F){o.enabled===!1||o.enablePan===!1||Ae(F)}function be(F){switch(se(F),y.length){case 1:switch(o.touches.ONE){case ii.ROTATE:if(o.enableRotate===!1)return;ge(F),i=n.TOUCH_ROTATE;break;case ii.PAN:if(o.enablePan===!1)return;De(F),i=n.TOUCH_PAN;break;default:i=n.NONE}break;case 2:switch(o.touches.TWO){case ii.DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;Fe(F),i=n.TOUCH_DOLLY_PAN;break;case ii.DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;ue(F),i=n.TOUCH_DOLLY_ROTATE;break;default:i=n.NONE}break;default:i=n.NONE}i!==n.NONE&&o.dispatchEvent(x2)}function Se(F){switch(se(F),i){case n.TOUCH_ROTATE:if(o.enableRotate===!1)return;Ie(F),o.update();break;case n.TOUCH_PAN:if(o.enablePan===!1)return;Be(F),o.update();break;case n.TOUCH_DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;te(F),o.update();break;case n.TOUCH_DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;O(F),o.update();break;default:i=n.NONE}}function Te(F){o.enabled!==!1&&F.preventDefault()}function $(F){y.push(F.pointerId)}function ve(F){delete S[F.pointerId];for(let re=0;re<y.length;re++)if(y[re]==F.pointerId){y.splice(re,1);return}}function se(F){let re=S[F.pointerId];re===void 0&&(re=new ht,S[F.pointerId]=re),re.set(F.pageX,F.pageY)}function pe(F){let re=F.pointerId===y[0]?y[1]:y[0];return S[re]}o.domElement.addEventListener("contextmenu",Te),o.domElement.addEventListener("pointerdown",Y),o.domElement.addEventListener("pointercancel",I),o.domElement.addEventListener("wheel",fe,{passive:!1}),this.update()}};window.THREE=Ce;window.THREE_OrbitControls=F1;})();