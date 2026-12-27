import{r as wo,t as Tc}from"./device.js";var Ec=1e3,ul=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,D=1026,O=1027,k=1028,A=1029,j=1030,M=1031,N=1033,P=33776,ee=33777,F=33778,I=33779,L=35840,te=35841,R=35842,ne=35843,z=36196,re=37492,ie=37496,ae=37488,oe=37489,se=37490,ce=37491,le=37808,ue=37809,de=37810,fe=37811,pe=37812,me=37813,he=37814,ge=37815,_e=37816,ve=37817,ye=37818,be=37819,xe=37820,Se=37821,Ce=36492,we=36494,Te=36495,Ee=36283,et=36284,tt=36285,nt=36286,rt=2300,it=2301,B=2302,at=2303,ot=2400,st=2401,V=2402,ct=3200,lt=`srgb`,H=`srgb-linear`,U=`linear`,ut=`srgb`,dt=7680,ft=35044,pt=`300 es`,mt=2e3;function ht(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var gt={};function _t(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function vt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function W(...e){e=vt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function G(...e){e=vt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function yt(...e){let t=e.join(` `);t in gt||(gt[t]=!0,W(...e))}var bt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},xt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},St=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Ct=1234567,wt=Math.PI/180,Tt=180/Math.PI;function Et(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(St[e&255]+St[e>>8&255]+St[e>>16&255]+St[e>>24&255]+`-`+St[t&255]+St[t>>8&255]+`-`+St[t>>16&15|64]+St[t>>24&255]+`-`+St[n&63|128]+St[n>>8&255]+`-`+St[n>>16&255]+St[n>>24&255]+St[r&255]+St[r>>8&255]+St[r>>16&255]+St[r>>24&255]).toLowerCase()}function K(e,t,n){return Math.max(t,Math.min(n,e))}function en(e,t){return(e%t+t)%t}function tn(e,t,n){return(1-n)*e+n*t}function nn(e){return 2**Math.floor(Math.log2(e))}function rn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function an(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=rn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function on(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=rn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var sn={DEG2RAD:wt,RAD2DEG:Tt,generateUUID:Et,clamp:K,euclideanModulo:en,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:tn,damp:function(e,t,n,r){return tn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(en(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(Ct=e);let t=Ct+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*wt},radToDeg:function(e){return e*Tt},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:nn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:W(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:on,denormalize:an},q=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:W(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(K(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(un.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(un.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ln.copy(this).projectOnVector(e),this.sub(ln)}reflect(e){return this.sub(ln.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ln=new J,un=new cn,Y=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return yt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(dn.makeScale(e,t)),this}rotate(e){return yt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(dn.makeRotation(-e)),this}translate(e,t){return yt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(dn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dn=new Y,fn=new Y().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pn=new Y().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),mn=function(){let e={enabled:!0,workingColorSpace:H,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=hn(e.r),e.g=hn(e.g),e.b=hn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=gn(e.r),e.g=gn(e.g),e.b=gn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?U:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[H]:{primaries:t,whitePoint:r,transfer:U,toXYZ:fn,fromXYZ:pn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:lt},outputColorSpaceConfig:{drawingBufferColorSpace:lt}},[lt]:{primaries:t,whitePoint:r,transfer:ut,toXYZ:fn,fromXYZ:pn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:lt}}}),e}();function hn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function gn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var _n,vn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_n===void 0&&(_n=ht(`canvas`)),_n.width=e.width,_n.height=e.height;let t=_n.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=_n}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ht(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=hn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(hn(t[e]/255)*255):t[e]=hn(t[e]);return{data:t,width:e.width,height:e.height}}return W(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},yn=0,bn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yn++}),this.uuid=Et(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(xn(r[t].image)):e.push(xn(r[t]))}else e=xn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function xn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?vn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(W(`Texture: Unable to serialize Texture.`),{})}var Sn=0,Cn=new J,wn=class e extends xt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ul,i=ul,a=c,o=u,s=E,l=d,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sn++}),this.uuid=Et(),this.name=``,this.source=new bn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=s,this.internalFormat=null,this.type=l,this.offset=new q(0,0),this.repeat=new q(1,1),this.center=new q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Y,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cn).x}get height(){return this.source.getSize(Cn).y}get depth(){return this.source.getSize(Cn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){W(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ec:e.x-=Math.floor(e.x);break;case ul:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ec:e.y-=Math.floor(e.y);break;case ul:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null,wn.DEFAULT_MAPPING=300,wn.DEFAULT_ANISOTROPY=1;var Tn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=K(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this.w=K(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this.w=K(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},En=class extends xt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tn(0,0,e,t),this.scissorTest=!1,this.viewport=new Tn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new wn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new bn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},er=class extends En{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tr=class extends wn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=a,this.minFilter=a,this.wrapR=ul,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},nr=class extends er{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new tr(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},rr=class extends wn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=a,this.minFilter=a,this.wrapR=ul,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ir=class extends er{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new rr(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},X=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ar.setFromMatrixColumn(e,0).length(),i=1/ar.setFromMatrixColumn(e,1).length(),a=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sr,e,cr)}lookAt(e,t,n){let r=this.elements;return dr.subVectors(e,t),dr.lengthSq()===0&&(dr.z=1),dr.normalize(),lr.crossVectors(n,dr),lr.lengthSq()===0&&(Math.abs(n.z)===1?dr.x+=1e-4:dr.z+=1e-4,dr.normalize(),lr.crossVectors(n,dr)),lr.normalize(),ur.crossVectors(dr,lr),r[0]=lr.x,r[4]=ur.x,r[8]=dr.x,r[1]=lr.y,r[5]=ur.y,r[9]=dr.y,r[2]=lr.z,r[6]=ur.z,r[10]=dr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ar.set(r[0],r[1],r[2]).length(),o=ar.set(r[4],r[5],r[6]).length(),s=ar.set(r[8],r[9],r[10]).length();i<0&&(a=-a),or.copy(this);let c=1/a,l=1/o,u=1/s;return or.elements[0]*=c,or.elements[1]*=c,or.elements[2]*=c,or.elements[4]*=l,or.elements[5]*=l,or.elements[6]*=l,or.elements[8]*=u,or.elements[9]*=u,or.elements[10]*=u,t.setFromRotationMatrix(or),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=mt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=mt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ar=new J,or=new X,sr=new J(0,0,0),cr=new J(1,1,1),lr=new J,ur=new J,dr=new J,fr=new X,pr=new cn,mr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(K(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-K(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(K(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-K(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(K(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-K(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:W(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pr.setFromEuler(this),this.setFromQuaternion(pr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mr.DEFAULT_ORDER=`XYZ`;var hr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},gr=0,_r=new J,vr=new cn,yr=new X,br=new J,xr=new J,Sr=new J,Cr=new cn,wr=new J(1,0,0),Tr=new J(0,1,0),Er=new J(0,0,1),ei={type:`added`},ti={type:`removed`},ni={type:`childadded`,child:null},ri={type:`childremoved`,child:null},ii=!0,ai=!0,oi=class e extends xt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gr++}),this.uuid=Et(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new J,n=new mr,r=new cn,i=new J(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new X},normalMatrix:{value:new Y}}),this.matrix=new X,this.matrixWorld=new X,this.matrixAutoUpdate=ii,this.matrixWorldAutoUpdate=ai,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(wr,e)}rotateY(e){return this.rotateOnAxis(Tr,e)}rotateZ(e){return this.rotateOnAxis(Er,e)}translateOnAxis(e,t){return _r.copy(e).applyQuaternion(this.quaternion),this.position.add(_r.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wr,e)}translateY(e){return this.translateOnAxis(Tr,e)}translateZ(e){return this.translateOnAxis(Er,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?br.copy(e):br.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yr.lookAt(xr,br,this.up):yr.lookAt(br,xr,this.up),this.quaternion.setFromRotationMatrix(yr),r&&(yr.extractRotation(r.matrixWorld),vr.setFromRotationMatrix(yr),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?G(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ei),ni.child=e,this.dispatchEvent(ni),ni.child=null):G(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yr.multiply(e.parent.matrixWorld)),e.applyMatrix4(yr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ei),ni.child=e,this.dispatchEvent(ni),ni.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,Sr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Cr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ii}static set DEFAULT_MATRIX_AUTO_UPDATE(e){yt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ii=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ai}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){yt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ai=e}};oi.DEFAULT_UP=new J(0,1,0);var si=class extends oi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ci={type:`move`},li=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ci)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ui={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},di={h:0,s:0,l:0},fi={h:0,s:0,l:0};function pi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var mi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=mn.workingColorSpace){return this.r=e,this.g=t,this.b=n,mn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=mn.workingColorSpace){if(e=en(e,1),t=K(t,0,1),n=K(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=pi(i,r,e+1/3),this.g=pi(i,r,e),this.b=pi(i,r,e-1/3)}return mn.colorSpaceToWorking(this,r),this}setStyle(e,t=lt){function n(t){t!==void 0&&parseFloat(t)<1&&W(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:W(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);W(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=lt){let n=ui[e.toLowerCase()];return n===void 0?W(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hn(e.r),this.g=hn(e.g),this.b=hn(e.b),this}copyLinearToSRGB(e){return this.r=gn(e.r),this.g=gn(e.g),this.b=gn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=lt){return mn.workingToColorSpace(hi.copy(this),e),Math.round(K(hi.r*255,0,255))*65536+Math.round(K(hi.g*255,0,255))*256+Math.round(K(hi.b*255,0,255))}getHexString(e=lt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mn.workingColorSpace){mn.workingToColorSpace(hi.copy(this),t);let n=hi.r,r=hi.g,i=hi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=mn.workingColorSpace){return mn.workingToColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=lt){mn.workingToColorSpace(hi.copy(this),e);let t=hi.r,n=hi.g,r=hi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(fi),di.s===0&&(di.h=fi.h),fi.s===0&&(fi.h=di.h);let n=tn(di.h,fi.h,t),r=tn(di.s,fi.s,t),i=tn(di.l,fi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new mi;mi.NAMES=ui;var gi=class extends oi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mr,this.environmentIntensity=1,this.environmentRotation=new mr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new J,vi=new J,yi=new J,bi=new J,xi=new J,Si=new J,Ci=new J,wi=new J,Ti=new J,Ei=new J,ea=new Tn,ta=new Tn,na=new Tn,ra=class e{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_i.subVectors(e,t),r.cross(_i);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_i.subVectors(r,t),vi.subVectors(n,t),yi.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(vi),s=_i.dot(yi),c=vi.dot(vi),l=vi.dot(yi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bi)!==null&&bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bi.x),s.addScaledVector(a,bi.y),s.addScaledVector(o,bi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ea.setScalar(0),ta.setScalar(0),na.setScalar(0),ea.fromBufferAttribute(e,t),ta.fromBufferAttribute(e,n),na.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ea,i.x),a.addScaledVector(ta,i.y),a.addScaledVector(na,i.z),a}static isFrontFacing(e,t,n,r){return _i.subVectors(n,t),vi.subVectors(e,t),_i.cross(vi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),_i.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xi.subVectors(r,n),Si.subVectors(i,n),wi.subVectors(e,n);let s=xi.dot(wi),c=Si.dot(wi);if(s<=0&&c<=0)return t.copy(n);Ti.subVectors(e,r);let l=xi.dot(Ti),u=Si.dot(Ti);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(xi,a);Ei.subVectors(e,i);let f=xi.dot(Ei),p=Si.dot(Ei);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Si,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ci.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ci,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xi,a).addScaledVector(Si,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ia=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,oa):oa.fromBufferAttribute(r,t),oa.applyMatrix4(e.matrixWorld),this.expandByPoint(oa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,oa),oa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ma),ha.subVectors(this.max,ma),ca.subVectors(e.a,ma),la.subVectors(e.b,ma),ua.subVectors(e.c,ma),!ya(va,ca,la,ua,ha)))return!1;da.subVectors(la,ca),fa.subVectors(ua,la),pa.subVectors(ca,ua);let t=[0,-da.z,da.y,0,-fa.z,fa.y,0,-pa.z,pa.y,da.z,0,-da.x,fa.z,0,-fa.x,pa.z,0,-pa.x,-da.y,da.x,0,-fa.y,fa.x,0,-pa.y,pa.x,0];return ya(t,ca,la,ua,ha)?(ga.crossVectors(da,fa),t=[ga.x,ga.y,ga.z],ya(t,ca,la,ua,ha)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(aa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},aa=[new J,new J,new J,new J,new J,new J,new J,new J],oa=new J,sa=new ia,ca=new J,la=new J,ua=new J,da=new J,fa=new J,pa=new J,ma=new J,ha=new J,ga=new J,_a=new J,va=[1,0,0,0,1,0,0,0,1];function ya(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_a.fromArray(e,a);let o=i.x*Math.abs(_a.x)+i.y*Math.abs(_a.y)+i.z*Math.abs(_a.z),s=t.dot(_a),c=n.dot(_a),l=r.dot(_a);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ba=new J,xa=new q,Sa=0,Ca=class extends xt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ft,this.updateRanges=[],this.gpuType=_,this.version=0,this._normalizationScale=e===void 0?void 0:rn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix4(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyNormalMatrix(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.transformDirection(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?an(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?on(e,this.array):Math.round(e*t)}},wa=class extends Ca{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ta=class extends Ca{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Z=class extends Ca{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ea=new ia,eo=new J,to=new J,no=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ea.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eo.subVectors(e,this.center);let t=eo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(eo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(to.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eo.copy(e.center).add(to)),this.expandByPoint(eo.copy(e.center).sub(to)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ro=0,io=new X,ao=new oi,oo=new J,so=new ia,co=new ia,lo=new J,uo=new J,fo=new J,po=class e extends xt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ro++}),this.uuid=Et(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ta:wa)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Y().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return io.makeRotationFromQuaternion(e),this.applyMatrix4(io),this}rotateX(e){return io.makeRotationX(e),this.applyMatrix4(io),this}rotateY(e){return io.makeRotationY(e),this.applyMatrix4(io),this}rotateZ(e){return io.makeRotationZ(e),this.applyMatrix4(io),this}translate(e,t,n){return io.makeTranslation(e,t,n),this.applyMatrix4(io),this}scale(e,t,n){return io.makeScale(e,t,n),this.applyMatrix4(io),this}lookAt(e){return ao.lookAt(e),ao.updateMatrix(),this.applyMatrix4(ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Z(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&W(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ia);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];so.setFromBufferAttribute(n),this.morphTargetsRelative?(uo.addVectors(this.boundingBox.min,so.min),fo.addVectors(this.boundingBox.max,so.max),this.boundingBox.expandByPoint(uo),this.boundingBox.expandByPoint(fo)):(this.boundingBox.expandByPoint(so.min),this.boundingBox.expandByPoint(so.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&G(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new no);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new J,1/0);else if(e){let n=this.boundingSphere.center;if(so.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];co.setFromBufferAttribute(n),this.morphTargetsRelative?(uo.addVectors(so.min,co.min),fo.addVectors(so.max,co.max),so.expandByPoint(uo),so.expandByPoint(fo)):(so.expandByPoint(co.min),so.expandByPoint(co.max))}so.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)lo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(lo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)lo.fromBufferAttribute(a,t),o&&(oo.fromBufferAttribute(e,t),lo.add(oo)),r=Math.max(r,n.distanceToSquared(lo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&G(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){G(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ca(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new J,s[e]=new J;let l=new J,u=new J,d=new J,f=new q,p=new q,m=new q,h=new J,g=new J;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new J,b=new J,x=new J,S=new J;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ca(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new J,i=new J,a=new J,o=new J,s=new J,c=new J,l=new J,u=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)lo.fromBufferAttribute(e,t),lo.normalize(),e.setXYZ(t,lo.x,lo.y,lo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ca(a,r,i)}if(this.index===null)return W(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},mo=new J,ho=new J,go=new Y,_o=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=mo.subVectors(n,t).cross(ho.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(mo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||go.getNormalMatrix(e),r=this.coplanarPoint(mo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vo=0,yo=class extends xt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vo++}),this.uuid=Et(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dt,this.stencilZFail=dt,this.stencilZPass=dt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){W(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new mi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new _o().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new q().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},bo=new J,xo=new J,So=new J,Co=new J,e=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bo.copy(this.origin).addScaledVector(this.direction,t),bo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xo.copy(e).add(t).multiplyScalar(.5),So.copy(t).sub(e).normalize(),Co.copy(this.origin).sub(xo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(So),o=Co.dot(this.direction),s=-Co.dot(So),c=Co.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xo).addScaledVector(So,d),f}intersectSphere(e,t){if(e.radius<0)return null;bo.subVectors(e.center,this.origin);let n=bo.dot(this.direction),r=bo.dot(bo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,F=1/w,I=T-P*D,L=E-ee*D,te=O-P*A,R=k-ee*A,ne=j-P*N,z=M-ee*N,re=ne*R-z*te,ie=I*z-L*ne,ae=te*L-R*I;if(r){if(re<0||ie<0||ae<0)return null}else if((re<0||ie<0||ae<0)&&(re>0||ie>0||ae>0))return null;let oe=re+ie+ae;if(oe===0)return null;let se=F*(re*D+ie*A+ae*N);return(oe>0?se<0:se>0)?null:this.at(se/oe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},To=class extends yo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new mi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Eo=new X,es=new e,ts=new no,ns=new J,rs=new J,is=new J,as=new J,os=new J,ss=new J,cs=new J,ls=new q,us=new q,ds=new q,fs=new Tn,ps=new Tn,ms=new J,hs=new J,gs=class extends oi{constructor(e=new po,t=new To){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ps.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(fs.fromBufferAttribute(a[e],t),o?ps.addScaledVector(fs,r):ps.addScaledVector(fs.sub(n),r))}n.add(ps)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ts.copy(n.boundingSphere),ts.applyMatrix4(i),es.copy(e.ray).recast(e.near),ts.containsPoint(es.origin)===!1&&(es.intersectSphere(ts,ns)===null||es.origin.distanceToSquared(ns)>(e.far-e.near)**2)||(Eo.copy(i).invert(),es.copy(e.ray).applyMatrix4(Eo),(n.boundingBox===null||es.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=_s(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=_s(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=_s(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=_s(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function _s(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,rs),e.getVertexAttribute(`position`,c,is),e.getVertexAttribute(`position`,l,as);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;hs.copy(s),hs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(hs);return c<n.near||c>n.far?null:{distance:c,point:hs.clone(),object:e}}(e,t,n,r,rs,is,as,ms);if(u){let t=new J;ra.getBarycoord(ms,rs,is,as,t),i&&(e.getVertexAttribute(`uv`,s,ls),e.getVertexAttribute(`uv`,c,us),e.getVertexAttribute(`uv`,l,ds),u.uv=new q().addScaledVector(ls,t.x).addScaledVector(us,t.y).addScaledVector(ds,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ls),e.getVertexAttribute(`uv1`,c,us),e.getVertexAttribute(`uv1`,l,ds),u.uv1=new q().addScaledVector(ls,t.x).addScaledVector(us,t.y).addScaledVector(ds,t.z)),o&&(e.getVertexAttribute(`normal`,s,os),e.getVertexAttribute(`normal`,c,ss),e.getVertexAttribute(`normal`,l,cs),u.normal=new J().addScaledVector(os,t.x).addScaledVector(ss,t.y).addScaledVector(cs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new J,materialIndex:0};ra.getNormal(rs,is,as,n.normal),u.face=n,u.barycoord=t}return u}var vs=class extends wn{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ys=class extends Ca{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bs=new X,xs=new X,Ss=[],Cs=new ia,ws=new X,Ts=new gs,Es=new no,ec=class extends gs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ws)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ia),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),Cs.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(Cs)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new no),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),Es.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(Es)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(n),e.ray.intersectsSphere(Es)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,bs),xs.multiplyMatrices(n,bs),Ts.matrixWorld=xs,Ts.raycast(e,Ss);for(let e=0,n=Ss.length;e<n;e++){let n=Ss[e];n.instanceId=i,n.object=this,t.push(n)}Ss.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new vs(new Float32Array(r*this.count),r,this.count,k,_));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},tc=new no,nc=new q(.5,.5),rc=new J,ic=class{constructor(e=new _o,t=new _o,n=new _o,r=new _o,i=new _o,a=new _o){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tc)}intersectsSprite(e){return tc.center.set(0,0,0),tc.radius=.7071067811865476+nc.distanceTo(e.center),tc.applyMatrix4(e.matrixWorld),this.intersectsSphere(tc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(rc.x=r.normal.x>0?e.max.x:e.min.x,rc.y=r.normal.y>0?e.max.y:e.min.y,rc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ac=new X,oc=class e{constructor(){this.coordinateSystem=mt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ac.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ic),n[e].setFromProjectionMatrix(ac,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ic),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},sc=class extends yo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new mi(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cc=new X,lc=new e,uc=new no,dc=new J,fc=class extends oi{constructor(e=new po,t=new sc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(r),uc.radius+=i,e.ray.intersectsSphere(uc)===!1)return;cc.copy(r).invert(),lc.copy(e.ray).applyMatrix4(cc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);dc.fromBufferAttribute(l,n),pc(dc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)dc.fromBufferAttribute(l,a),pc(dc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function pc(e,t,n,r,i,a,o){let s=lc.distanceSqToPoint(e);if(s<n){let n=new J;lc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var mc=class extends wn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hc=class extends wn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},gc=class extends wn{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=D,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_c=class extends gc{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=D){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},vc=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yc=class e extends po{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Z(c,3)),this.setAttribute(`normal`,new Z(l,3)),this.setAttribute(`uv`,new Z(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new J;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},bc=class e extends po{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new J,g=new J;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new Z(o,3)),this.setAttribute(`normal`,new Z(s,3)),this.setAttribute(`uv`,new Z(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},xc=class e extends po{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new J,_=new J,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Z(u,3)),this.setAttribute(`normal`,new Z(d,3)),this.setAttribute(`uv`,new Z(f,2));function _(n){let i=p,a=new q,m=new J,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sc=class e extends po{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new J,r=new J,i=new J;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new J;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new J;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new J,t=new J,n=new J,r=new J,o=new q,s=new q,c=new q;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new Z(i,3)),this.setAttribute(`normal`,new Z(i.slice(),3)),this.setAttribute(`uv`,new Z(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Cc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){W(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new q:new J);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new J,r=[],i=[],a=[],o=new J,s=new X;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new J)}i[0]=new J,a[0]=new J;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(K(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(K(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},wc=class extends Cc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new q){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t=class extends wc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var el=new J,tl=new J,nl=new n,rl=new n,il=new n,al=class extends Cc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new J){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(tl.subVectors(n[0],n[1]).add(n[0]),s=tl);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(el.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=el),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),nl.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),rl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),il.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(nl.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),rl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),il.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(nl.calc(o),rl.calc(o),il.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new J().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ol(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function sl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function cl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var ll=class extends Cc{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(cl(e,n.x,r.x,i.x,a.x),cl(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},r=class extends Cc{constructor(e=new J,t=new J,n=new J,r=new J){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new J){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(cl(e,n.x,r.x,i.x,a.x),cl(e,n.y,r.y,i.y,a.y),cl(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dl=class extends Cc{constructor(e=new q,t=new q){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new q){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends Cc{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new J){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends Cc{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=this.v0,r=this.v1,i=this.v2;return t.set(sl(e,n.x,r.x,i.x),sl(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends Cc{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=this.v0,r=this.v1,i=this.v2;return t.set(sl(e,n.x,r.x,i.x),sl(e,n.y,r.y,i.y),sl(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Cc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new q){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(ol(a,o.x,s.x,c.x,l.x),ol(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this}},gl=Object.freeze({__proto__:null,ArcCurve:t,CatmullRomCurve3:al,CubicBezierCurve:ll,CubicBezierCurve3:r,EllipseCurve:wc,LineCurve:dl,LineCurve3:fl,QuadraticBezierCurve:pl,QuadraticBezierCurve3:ml,SplineCurve:hl}),_l=class extends Cc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new gl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new gl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},vl=class extends _l{constructor(e){super(),this.type=`Path`,this.currentPoint=new q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new dl(this.currentPoint.clone(),new q(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new pl(this.currentPoint.clone(),new q(e,t),new q(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ll(this.currentPoint.clone(),new q(e,t),new q(n,r),new q(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new hl([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new wc(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},yl=class extends vl{constructor(e){super(e),this.uuid=Et(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new vl().fromJSON(n))}return this}};function bl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=xl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=xl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(au(o))}i.sort(tu);for(let e=0;e<i.length;e++)n=nu(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Cl(a,o,n,s,c,l,0),o}function xl(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=gu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=gu(i/r|0,e[i],e[i+1],a);return a&&uu(a,a.next)&&(_u(a),a=a.next),a}function Sl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(uu(n,n.next)||lu(n.prev,n,n.next)===0)){if(_u(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Cl(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=iu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Tl(e,r,i,a):wl(e))t.push(c.i,e.i,l.i),_u(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=El(Sl(e),t),Cl(e,t,n,r,i,a,2)):o===2&&eu(e,t,n,r,i,a):Cl(Sl(e),t,n,r,i,a,1);break}}}function wl(e){let t=e.prev,n=e.next;if(lu(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&su(r,o,i,s,a,c,p.x,p.y)&&lu(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Tl(e,t,n,r){let i=e.prev,a=e.next;if(lu(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=iu(f,p,t,n,r),_=iu(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&su(o,l,s,u,c,d,v.x,v.y)&&lu(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&su(o,l,s,u,c,d,y.x,y.y)&&lu(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&su(o,l,s,u,c,d,v.x,v.y)&&lu(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&su(o,l,s,u,c,d,y.x,y.y)&&lu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function El(e,t){let n=e;do{let r=n.prev,i=n.next.next;!uu(r,i)&&du(r,n,n.next,i)&&mu(r,i)&&mu(i,r)&&(t.push(r.i,n.i,i.i),_u(n),_u(n.next),n=e=i),n=n.next}while(n!==e);return Sl(n)}function eu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&cu(o,e)){let s=hu(o,e);o=Sl(o,o.next),s=Sl(s,s.next),Cl(o,t,n,r,i,a,0),Cl(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function tu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function nu(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(uu(e,n))return n;do{if(uu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&ou(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);mu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ru(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=hu(n,e);return Sl(r,r.next),Sl(n,n.next)}function ru(e,t){return lu(e.prev,e,t.prev)<0&&lu(t.next,e,e.next)<0}function iu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function au(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ou(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function su(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&ou(e,t,n,r,i,a,o,s)}function cu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&du(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(mu(e,t)&&mu(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(lu(e.prev,e,t.prev)||lu(e,t.prev,t))||uu(e,t)&&lu(e.prev,e,e.next)>0&&lu(t.prev,t,t.next)>0)}function lu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function uu(e,t){return e.x===t.x&&e.y===t.y}function du(e,t,n,r){let i=pu(lu(e,t,n)),a=pu(lu(e,t,r)),o=pu(lu(n,r,e)),s=pu(lu(n,r,t));return!!(i!==a&&o!==s||i===0&&fu(e,n,t)||a===0&&fu(e,r,t)||o===0&&fu(n,e,r)||s===0&&fu(n,t,r))}function fu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function pu(e){return e>0?1:e<0?-1:0}function mu(e,t){return lu(e.prev,e,e.next)<0?lu(e,t,e.next)>=0&&lu(e,e.prev,t)>=0:lu(e,t,e.prev)<0||lu(e,e.next,t)<0}function hu(e,t){let n=vu(e.i,e.x,e.y),r=vu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function gu(e,t,n,r){let i=vu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function _u(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function vu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var yu=class{static triangulate(e,t,n=2){return bl(e,t,n)}},bu=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];xu(e),Su(n,e);let a=e.length;t.forEach(xu);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Su(n,t[e]);let o=yu.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function xu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Su(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Cu=class e extends po{constructor(e=new yl([new q(.5,.5),new q(-.5,.5),new q(-.5,-.5),new q(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Z(r,3)),this.setAttribute(`uv`,new Z(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?wu:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new J,b=new J,x=new J}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;bu.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];bu.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||G(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new q(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new q(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let ee;if(p===0)ee=bu.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);te(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);te(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ee=bu.triangulateShape(e,t)}let F=ee.length,I=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],I):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),te(x.x,x.y,x.z)):te(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],I):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),te(x.x,x.y,x.z)):te(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);te(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?te(i.x,i.y+g[s-1].y,g[s-1].x+n):te(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<F;e++){let n=ee[e];R(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<F;e++){let n=ee[e];R(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<F;e++){let t=ee[e];R(t[2],t[1],t[0])}for(let e=0;e<F;e++){let t=ee[e];R(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;L(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];L(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function L(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ne(t+r+n,t+i+n,t+i+a,t+r+a)}}}function te(e,t,n){a.push(e),a.push(t),a.push(n)}function R(e,t,i){z(e),z(t),z(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);re(o[0]),re(o[1]),re(o[2])}function ne(e,t,i,a){z(e),z(t),z(a),z(t),z(i),z(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);re(s[0]),re(s[1]),re(s[3]),re(s[1]),re(s[2]),re(s[3])}function z(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function re(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new gl[i.type]().fromJSON(i)),new e(r,t.options)}},wu={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new q(a,o),new q(s,c),new q(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new q(o,1-c),new q(l,1-d),new q(f,1-m),new q(h,1-_)]:[new q(s,1-c),new q(u,1-d),new q(p,1-m),new q(g,1-_)]}},Tu=class e extends Sc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Eu=class e extends po{constructor(e=[new q(0,-.5),new q(.5,0),new q(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=K(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new J,d=new q,f=new J,p=new J,m=new J,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new Z(a,3)),this.setAttribute(`uv`,new Z(o,2)),this.setAttribute(`normal`,new Z(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ed=class e extends po{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Z(p,3)),this.setAttribute(`normal`,new Z(m,3)),this.setAttribute(`uv`,new Z(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},td=class e extends po{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new J,d=new J,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Z(p,3)),this.setAttribute(`normal`,new Z(m,3)),this.setAttribute(`uv`,new Z(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},nd=class e extends po{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new J,f=new J,p=new J;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Z(c,3)),this.setAttribute(`normal`,new Z(l,3)),this.setAttribute(`uv`,new Z(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},rd=class e extends po{constructor(e=new ml(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new J,s=new J,c=new q,l=new J,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new Z(u,3)),this.setAttribute(`normal`,new Z(d,3)),this.setAttribute(`uv`,new Z(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new gl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function id(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(od(i))i.isRenderTargetTexture?(W(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(od(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ad(e){let t={};for(let n=0;n<e.length;n++){let r=id(e[n]);for(let e in r)t[e]=r[e]}return t}function od(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function sd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:mn.workingColorSpace}var cd={clone:id,merge:ad},ld=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dd=class extends yo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ld,this.fragmentShader=ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=id(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new mi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Tn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new X().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fd=class extends dd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},pd=class extends yo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ct,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},md=class extends yo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function gd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var _d=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},vd=class extends _d{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ot,endingEnd:ot}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case st:i=e,o=2*t-n;break;case V:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case st:a=e,s=2*n-t;break;case V:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},yd=class extends _d{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},bd=class extends _d{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xd=class extends _d{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=wd(n,t,g,y,r);i[p]=Sd(x,o,_,b,m)}return i}};function Sd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Cd(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function wd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Sd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Cd(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Td=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=hd(t,this.TimeBufferType),this.values=hd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hd(e.times,Array),values:hd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),gd(e.settings)&&(n.settings={inTangents:hd(e.settings.inTangents,Array),outTangents:hd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rt:t=this.InterpolantFactoryMethodDiscrete;break;case it:t=this.InterpolantFactoryMethodLinear;break;case B:t=this.InterpolantFactoryMethodSmooth;break;case at:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return W(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rt;case this.InterpolantFactoryMethodLinear:return it;case this.InterpolantFactoryMethodSmooth:return B;case this.InterpolantFactoryMethodBezier:return at}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;gd(this.settings)&&(Ed(this.settings.inTangents,e),Ed(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;gd(this.settings)&&(ef(this.settings.inTangents,e),ef(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(G(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(G(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){G(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){G(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){G(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===B,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,gd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ed(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ef(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Td.prototype.ValueTypeName=``,Td.prototype.TimeBufferType=Float32Array,Td.prototype.ValueBufferType=Float32Array,Td.prototype.DefaultInterpolation=it;var tf=class extends Td{constructor(e,t,n){super(e,t,n)}};tf.prototype.ValueTypeName=`bool`,tf.prototype.ValueBufferType=Array,tf.prototype.DefaultInterpolation=rt,tf.prototype.InterpolantFactoryMethodLinear=void 0,tf.prototype.InterpolantFactoryMethodSmooth=void 0;var nf=class extends Td{constructor(e,t,n,r){super(e,t,n,r)}};nf.prototype.ValueTypeName=`color`;var rf=class extends Td{constructor(e,t,n,r){super(e,t,n,r)}};rf.prototype.ValueTypeName=`number`;var af=class extends _d{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)cn.slerpFlat(i,0,a,c-o,a,c,s);return i}},of=class extends Td{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new af(this.times,this.values,this.getValueSize(),e)}};of.prototype.ValueTypeName=`quaternion`,of.prototype.InterpolantFactoryMethodSmooth=void 0;var sf=class extends Td{constructor(e,t,n){super(e,t,n)}};sf.prototype.ValueTypeName=`string`,sf.prototype.ValueBufferType=Array,sf.prototype.DefaultInterpolation=rt,sf.prototype.InterpolantFactoryMethodLinear=void 0,sf.prototype.InterpolantFactoryMethodSmooth=void 0;var cf=class extends Td{constructor(e,t,n,r){super(e,t,n,r)}};cf.prototype.ValueTypeName=`vector`;var lf=new J,uf=new cn,df=new J,ff=class extends oi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new X,this.projectionMatrix=new X,this.projectionMatrixInverse=new X,this.coordinateSystem=mt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(lf,uf,df),df.x===1&&df.y===1&&df.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lf,uf,df.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(lf,uf,df),df.x===1&&df.y===1&&df.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lf,uf,df.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},pf=new J,mf=new q,hf=new q,gf=class extends ff{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tt*2*Math.atan(Math.tan(wt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pf.x,pf.y).multiplyScalar(-e/pf.z),pf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pf.x,pf.y).multiplyScalar(-e/pf.z)}getViewSize(e,t){return this.getViewBounds(e,mf,hf),t.subVectors(hf,mf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_f=class extends ff{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vf=-90,yf=1,bf=class extends oi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gf(vf,yf,e,t);r.layers=this.layers,this.add(r);let i=new gf(vf,yf,e,t);i.layers=this.layers,this.add(i);let a=new gf(vf,yf,e,t);a.layers=this.layers,this.add(a);let o=new gf(vf,yf,e,t);o.layers=this.layers,this.add(o);let s=new gf(vf,yf,e,t);s.layers=this.layers,this.add(s);let c=new gf(vf,yf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xf=class extends gf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Sf=RegExp(`[\\[\\]\\.:\\/]`,`g`),Cf=`[^\\[\\]\\.:\\/]`,wf=`((?:WC+[\\/:])*)`.replace(`WC`,Cf),Tf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Cf),Ef=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Cf),ep=RegExp(`^`+wf+`([^\\[\\]:\\/]+)?`+Tf+Ef+`$`),tp=[`material`,`materials`,`bones`,`map`],np=[`__proto__`,`constructor`,`prototype`],rp=class{constructor(e,t,n){let r=n||ip.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ip=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Sf,``)}static parseTrackName(e){let t=ep.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);tp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){W(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(np.includes(r)||np.includes(n.objectIndex)||np.includes(i)||np.includes(a)){G(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){G(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){G(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){G(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){G(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){G(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){G(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){G(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ip.Composite=rp,ip.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ip.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ip.prototype.GetterByBindingType=[ip.prototype._getValue_direct,ip.prototype._getValue_array,ip.prototype._getValue_arrayElement,ip.prototype._getValue_toArray],ip.prototype.SetterByBindingTypeAndVersioning=[[ip.prototype._setValue_direct,ip.prototype._setValue_direct_setNeedsUpdate,ip.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ip.prototype._setValue_array,ip.prototype._setValue_array_setNeedsUpdate,ip.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ip.prototype._setValue_arrayElement,ip.prototype._setValue_arrayElement_setNeedsUpdate,ip.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ip.prototype._setValue_fromArray,ip.prototype._setValue_fromArray_setNeedsUpdate,ip.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var ap=new J,op=new J,sp=new J,cp=new J,lp=new J,up=new J,dp=new J,fp=class{constructor(e=new J,t=new J){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){ap.subVectors(e,this.start),op.subVectors(this.end,this.start);let n=op.dot(op);if(n===0)return 0;let r=op.dot(ap)/n;return t&&(r=K(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=up,n=dp){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;sp.subVectors(c,o),cp.subVectors(l,s),lp.subVectors(o,s);let u=sp.dot(sp),d=cp.dot(cp),f=cp.dot(lp);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=K(a,0,1);else{let e=sp.dot(lp);if(d<=r)a=0,i=K(-e/u,0,1);else{let t=sp.dot(cp),n=u*d-t*t;i=n===0?0:K((t*f-e*d)/n,0,1),(a=(t*i+f)/d)<0?(a=0,i=K(-e/u,0,1)):a>1&&(a=1,i=K((t-e)/u,0,1))}}return t.copy(o).addScaledVector(sp,i),n.copy(s).addScaledVector(cp,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function pp(e,t,n,r){let i=function(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case w:return e*t;case k:case A:return e*t/i.components*i.byteLength;case j:case M:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:case N:return e*t*4/i.components*i.byteLength;case P:case ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case F:case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case te:case ne:return Math.max(e,16)*Math.max(t,8)/4;case L:case R:return Math.max(e,8)*Math.max(t,8)/2;case z:case re:case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case se:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ce:case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*8;case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?W(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function mp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function hp(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var gp={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
	#include <morphinstance_vertex>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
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
	#include <morphinstance_vertex>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,meshlambert_vert:`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,meshmatcap_frag:`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,meshnormal_vert:`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
	#include <morphinstance_vertex>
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,points_vert:`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,points_frag:`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,sprite_frag:`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`},_p=class extends er{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new mc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yc(5,5,5),i=new dd({name:`CubemapFromEquirect`,uniforms:id(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new gs(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new bf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},vp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new bf(1,10,null),this._boxMesh=new gs(new yc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function yp(e,t,n){return new _p(e,{minFilter:u,generateMipmaps:t,type:v,colorSpace:H,depthBuffer:n})}function bp(e,t,n){return new dd({name:e,uniforms:t,vertexShader:gp.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function xp(e){return bp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Sp(e){return bp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Cp=256,wp=256,Tp=512,Ep=class{constructor(e){this._cubeMapGenerator=new vp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(nn(6/i),16),Cp),o=Math.min(2*a,wp),s=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-s*s/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=yp(a,!1,!1),n.texture.minFilter=c);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=bp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(nn(n),wp),Tp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Q={common:{diffuse:{value:new mi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y}},envmap:{envMap:{value:null},envMapRotation:{value:new Y},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mi(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new mi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0},uvTransform:{value:new Y}},sprite:{diffuse:{value:new mi(0xffffff)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}}},em={basic:{uniforms:ad([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:gp.meshbasic_vert,fragmentShader:gp.meshbasic_frag},lambert:{uniforms:ad([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new mi(0)},envMapIntensity:{value:1}}]),vertexShader:gp.meshlambert_vert,fragmentShader:gp.meshlambert_frag},phong:{uniforms:ad([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new mi(0)},specular:{value:new mi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gp.meshphong_vert,fragmentShader:gp.meshphong_frag},standard:{uniforms:ad([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new mi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gp.meshphysical_vert,fragmentShader:gp.meshphysical_frag},toon:{uniforms:ad([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new mi(0)}}]),vertexShader:gp.meshtoon_vert,fragmentShader:gp.meshtoon_frag},matcap:{uniforms:ad([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:gp.meshmatcap_vert,fragmentShader:gp.meshmatcap_frag},points:{uniforms:ad([Q.points,Q.fog]),vertexShader:gp.points_vert,fragmentShader:gp.points_frag},dashed:{uniforms:ad([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gp.linedashed_vert,fragmentShader:gp.linedashed_frag},depth:{uniforms:ad([Q.common,Q.displacementmap]),vertexShader:gp.depth_vert,fragmentShader:gp.depth_frag},normal:{uniforms:ad([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:gp.meshnormal_vert,fragmentShader:gp.meshnormal_frag},sprite:{uniforms:ad([Q.sprite,Q.fog]),vertexShader:gp.sprite_vert,fragmentShader:gp.sprite_frag},background:{uniforms:{uvTransform:{value:new Y},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gp.background_vert,fragmentShader:gp.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y}},vertexShader:gp.backgroundCube_vert,fragmentShader:gp.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gp.cube_vert,fragmentShader:gp.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gp.equirect_vert,fragmentShader:gp.equirect_frag},distance:{uniforms:ad([Q.common,Q.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gp.distance_vert,fragmentShader:gp.distance_frag},shadow:{uniforms:ad([Q.lights,Q.fog,{color:{value:new mi(0)},opacity:{value:1}}]),vertexShader:gp.shadow_vert,fragmentShader:gp.shadow_frag}};em.physical={uniforms:ad([em.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Y},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y},sheen:{value:0},sheenColor:{value:new mi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y},attenuationDistance:{value:0},attenuationColor:{value:new mi(0)},specularColor:{value:new mi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y}}]),vertexShader:gp.meshphysical_vert,fragmentShader:gp.meshphysical_frag};var tm={r:0,b:0,g:0},nm=new X,rm=new Y;rm.set(-1,0,0,0,1,0,0,0,1);function im(e,t,n,r,i,a){let o=new mi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Ep(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(tm,sd(e)),n.buffers.color.setClear(tm.r,tm.g,tm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new gs(new yc(1,1,1),new dd({name:`BackgroundCubeMaterial`,uniforms:id(em.backgroundCube.uniforms),vertexShader:em.backgroundCube.vertexShader,fragmentShader:em.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(nm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rm),l.material.toneMapped=mn.getTransfer(i.colorSpace)!==ut,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new gs(new ed(2,2),new dd({name:`BackgroundMaterial`,uniforms:id(em.background.uniforms),vertexShader:em.background.vertexShader,fragmentShader:em.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=mn.getTransfer(i.colorSpace)!==ut,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function am(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function om(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function sm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(W(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function cm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _o,s=new Y,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var lm=256,um=3,dm=20,fm=256,pm=16,mm=3,hm=new J,gm=new mi,_m=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=hm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(gm));let h=new bf(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lm,nn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?lm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=yp(e,!1,!1),n=Math.log2(e)-um;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yp(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=bp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/pm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-mm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(fm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function vm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new _m(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new _m(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new _p(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ym(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&yt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function bm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Ta:wa)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function xm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Sm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:G(`WebGLInfo: Unknown draw mode:`,r)}}}}function Cm(e,t,n){let r=new WeakMap,i=new Tn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new tr(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:g,size:new q(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function wm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Tm={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Em(e,t,n,r,i,a){let o=new er(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new po;u.setAttribute(`position`,new Z([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Z([0,2,0,0,2,0],2));let d=new fd({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new gs(u,d),p=new _f(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,S=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new er(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new er(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new gc(t,n),a===!0&&(l.format=O,l.type=x)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<b.length;t++){let a=b[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},mn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Tm[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var eh=new wn,th=new gc(1,1),nh=new _c(1),rh=new tr,ih=new rr,ah=new mc,oh=[],sh=[],ch=new Float32Array(16),lh=new Float32Array(9),uh=new Float32Array(4);function dh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=oh[i];if(a===void 0&&(a=new Float32Array(i),oh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function fh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ph(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function mh(e,t){let n=sh[t];n===void 0&&(n=new Int32Array(t),sh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function hh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function gh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fh(n,t))return;e.uniform2fv(this.addr,t),ph(n,t)}}function _h(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(fh(n,t))return;e.uniform3fv(this.addr,t),ph(n,t)}}function vh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fh(n,t))return;e.uniform4fv(this.addr,t),ph(n,t)}}function yh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ph(n,t)}else{if(fh(n,r))return;uh.set(r),e.uniformMatrix2fv(this.addr,!1,uh),ph(n,r)}}function bh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ph(n,t)}else{if(fh(n,r))return;lh.set(r),e.uniformMatrix3fv(this.addr,!1,lh),ph(n,r)}}function xh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ph(n,t)}else{if(fh(n,r))return;ch.set(r),e.uniformMatrix4fv(this.addr,!1,ch),ph(n,r)}}function Sh(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ch(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fh(n,t))return;e.uniform2iv(this.addr,t),ph(n,t)}}function wh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fh(n,t))return;e.uniform3iv(this.addr,t),ph(n,t)}}function Th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fh(n,t))return;e.uniform4iv(this.addr,t),ph(n,t)}}function Eh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fh(n,t))return;e.uniform2uiv(this.addr,t),ph(n,t)}}function tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fh(n,t))return;e.uniform3uiv(this.addr,t),ph(n,t)}}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fh(n,t))return;e.uniform4uiv(this.addr,t),ph(n,t)}}function rg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ig(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?rg(th):eh,n.setTexture2D(t||a,i)}function ag(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ih,i)}function og(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?rg(nh):ah,n.setTextureCube(t||a,i)}function sg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||rh,i)}function cg(e,t){e.uniform1fv(this.addr,t)}function lg(e,t){let n=dh(t,this.size,2);e.uniform2fv(this.addr,n)}function ug(e,t){let n=dh(t,this.size,3);e.uniform3fv(this.addr,n)}function dg(e,t){let n=dh(t,this.size,4);e.uniform4fv(this.addr,n)}function fg(e,t){let n=dh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function pg(e,t){let n=dh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function mg(e,t){let n=dh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function hg(e,t){e.uniform1iv(this.addr,t)}function gg(e,t){e.uniform2iv(this.addr,t)}function _g(e,t){e.uniform3iv(this.addr,t)}function vg(e,t){e.uniform4iv(this.addr,t)}function yg(e,t){e.uniform1uiv(this.addr,t)}function bg(e,t){e.uniform2uiv(this.addr,t)}function xg(e,t){e.uniform3uiv(this.addr,t)}function Sg(e,t){e.uniform4uiv(this.addr,t)}function Cg(e,t,n){let r=this.cache,i=t.length,a=mh(n,i),o;fh(r,a)||(e.uniform1iv(this.addr,a),ph(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?rg(th):eh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function wg(e,t,n){let r=this.cache,i=t.length,a=mh(n,i);fh(r,a)||(e.uniform1iv(this.addr,a),ph(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ih,a[e])}function Tg(e,t,n){let r=this.cache,i=t.length,a=mh(n,i),o;fh(r,a)||(e.uniform1iv(this.addr,a),ph(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?rg(nh):ah;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Eg(e,t,n){let r=this.cache,i=t.length,a=mh(n,i);fh(r,a)||(e.uniform1iv(this.addr,a),ph(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||rh,a[e])}var e_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return hh;case 35664:return gh;case 35665:return _h;case 35666:return vh;case 35674:return yh;case 35675:return bh;case 35676:return xh;case 5124:case 35670:return Sh;case 35667:case 35671:return Ch;case 35668:case 35672:return wh;case 35669:case 35673:return Th;case 5125:return Eh;case 36294:return eg;case 36295:return tg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return sg}}(t.type)}},t_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return cg;case 35664:return lg;case 35665:return ug;case 35666:return dg;case 35674:return fg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return hg;case 35667:case 35671:return gg;case 35668:case 35672:return _g;case 35669:case 35673:return vg;case 5125:return yg;case 36294:return bg;case 36295:return xg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Eg}}(t.type)}},n_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},r_=/(\w+)(\])?(\[|\.)?/g;function i_(e,t){e.seq.push(t),e.map[t.id]=t}function a_(e,t,n){let r=e.name,i=r.length;for(r_.lastIndex=0;;){let a=r_.exec(r),o=r_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){i_(n,l===void 0?new e_(s,e,t):new t_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new n_(s),i_(n,e)),n=e}}}var o_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);a_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function s_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var c_=37297,l_=0,u_=new Y;function d_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var f_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},p_=new J;function m_(e){return e!==``}function h_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function g_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var __=/^[ \t]*#include +<([\w\d./]+)>/gm;function v_(e){return e.replace(__,y_)}function y_(e,t){let n=gp[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return v_(n)}var b_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function x_(e){return e.replace(b_,S_)}function S_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function C_(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var w_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},T_={302:`ENVMAP_MODE_REFRACTION`},E_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function e1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return w_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:T_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:E_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(m_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(m_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(m_).join(`
`)).length>0&&(g+=`
`)):(h=[C_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(m_).join(`
`),g=[C_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:gp.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=f_[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,gp.colorspace_pars_fragment,function(e,t){let n=function(e){mn._getMatrix(u_,mn.workingColorSpace,e);let t=`mat3( ${u_.elements.map(e=>e.toFixed(4))} )`;switch(mn.getTransfer(e)){case U:return[t,`LinearTransferOETF`];case ut:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(mn.getLuminanceCoefficients(p_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${p_.x.toFixed(4)}, ${p_.y.toFixed(4)}, ${p_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(m_).join(`
`)),o=v_(o),o=h_(o,n),o=g_(o,n),s=v_(s),s=h_(s,n),s=g_(s,n),o=x_(o),s=x_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=s_(i,i.VERTEX_SHADER,v),x=s_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=d_(i,b,`vertex`),n=d_(i,x,`fragment`);G(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new o_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,c_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=l_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var t1=0,n1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new r1(e),t.set(e,n)),n}},r1=class{constructor(e){this.id=t1++,this.code=e,this.usedTimes=0}};function i1(e,t,n,r,i,a){let o=new hr,s=new n1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=em[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,F=!!i.matcap,I=!!x,L=I&&x.isPMREMTexture===!0,te=!!i.aoMap,R=!!i.lightMap,ne=!!i.bumpMap&&i.wireframe===!1,z=!!i.normalMap,re=!!i.displacementMap,ie=!!i.emissiveMap,ae=!!i.metalnessMap,oe=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=se&&!!i.anisotropyMap,ge=ce&&!!i.clearcoatMap,_e=ce&&!!i.clearcoatNormalMap,ve=ce&&!!i.clearcoatRoughnessMap,ye=le&&!!i.diffuseRoughnessMap,be=fe&&!!i.iridescenceMap,xe=fe&&!!i.iridescenceThicknessMap,Se=pe&&!!i.sheenColorMap,Ce=pe&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,et=me&&!!i.transmissionMap,tt=me&&!!i.thicknessMap,nt=!!i.gradientMap,rt=!!i.alphaMap,it=i.alphaTest>0,B=!!i.alphaHash,at=!!i.extensions,ot=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ot=e.toneMapping);let st=L?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,V={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:mn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:F,envMap:I,envMapMode:I&&x.mapping,envMapPMREM:L,envMapMaxLod:L?st.length-1:null,envMapSize:L?st[0].width:null,aoMap:te,lightMap:R,bumpMap:ne,normalMap:z,displacementMap:re,emissiveMap:ie,normalMapObjectSpace:z&&i.normalMapType===1,normalMapTangentSpace:z&&i.normalMapType===0,packedNormalMap:z&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ae,roughnessMap:oe,anisotropy:se,anisotropyMap:he,clearcoat:ce,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:le,diffuseRoughnessMap:ye,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:pe,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:me,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:B,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:R&&p(i.lightMap.channel),bumpMapUv:ne&&p(i.bumpMap.channel),normalMapUv:z&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:ie&&p(i.emissiveMap.channel),metalnessMapUv:ae&&p(i.metalnessMap.channel),roughnessMapUv:oe&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:et&&p(i.transmissionMap.channel),thicknessMapUv:tt&&p(i.thicknessMap.channel),alphaMapUv:rt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(z||se),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||rt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&z===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ot,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&mn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ie&&i.emissiveMap.isVideoTexture===!0&&mn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return V.vertexUv1s=c.has(1),V.vertexUv2s=c.has(2),V.vertexUv3s=c.has(3),c.clear(),V},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=em[t];n=cd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new e1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function a1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function o1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function s1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function c1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||o1),r.length>1&&r.sort(t||s1),i.length>1&&i.sort(t||s1)}}}function l1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new c1,e.set(t,[i])):n>=r.length?(i=new c1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function u1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new mi};break;case`SpotLight`:n={position:new J,direction:new J,color:new mi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new mi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new mi,groundColor:new mi};break;case`RectAreaLight`:n={color:new mi,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}var d1=0;function f1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function p1(e){let t=new u1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new J,a=new X,o=new X;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(f1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=d1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function m1(e){let t=new p1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function h1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new m1(e),t.set(n,[a])):r>=i.length?(a=new m1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var g1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,v1=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],y1=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],b1=new X,x1=new J,S1=new J;function C1(e,t,n){let r=new ic,i=new q,o=new q,s=new Tn,l=new pd,u=new md,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new dd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:g1,fragmentShader:_1}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new po;y.setAttribute(`position`,new Ca(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new gs(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){W(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new er(i.x,i.y,{format:j,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new gc(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=D,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new _p(i.x),p.map.depthTexture=new _c(i.x,g)):(p.map=new er(i.x,i.y),p.map.depthTexture=new gc(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=D,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),x1.setFromMatrixPosition(d.matrixWorld),e.position.copy(x1),S1.copy(e.position),S1.add(v1[t]),e.up.copy(y1[t]),e.lookAt(S1),e.updateMatrixWorld(),n.makeTranslation(-x1.x,-x1.y,-x1.z),b1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(b1,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new er(i.x,i.y,{format:j,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function w1(e,t){let n=new function(){let t=!1,n=new Tn,r=null,i=new Tn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ne(e.DEPTH_TEST):z(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=bt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ne(e.STENCIL_TEST):z(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new mi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),I=new Tn().fromArray(ee),L=new Tn().fromArray(F);function te(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let R={};R[e.TEXTURE_2D]=te(e.TEXTURE_2D,e.TEXTURE_2D,1),R[e.TEXTURE_CUBE_MAP]=te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[e.TEXTURE_2D_ARRAY]=te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),R[e.TEXTURE_3D]=te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ne(e.DEPTH_TEST),r.setFunc(3),oe(!1),se(1),ne(e.CULL_FACE),ae(0);function ne(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function z(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let re={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};re[103]=e.MIN,re[104]=e.MAX;let ie={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ae(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(z(e.BLEND),p=!1);else if(p===!1&&(ne(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:G(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:G(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:G(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:G(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(re[n],re[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ie[r],ie[i],ie[o],ie[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function oe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function se(t){t===0?z(e.CULL_FACE):(ne(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ce(t,n,i){t?(ne(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):z(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ne,disable:z,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ae,setMaterial:function(t,a){t.side===2?z(e.CULL_FACE):ne(e.CULL_FACE);let o=t.side===1;a&&(o=!o),oe(o),t.blending===1&&t.transparent===!1?ae(0):ae(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ce(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ne(e.SAMPLE_ALPHA_TO_COVERAGE):z(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:oe,setCullFace:se,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ce,setScissorTest:function(t){t?ne(e.SCISSOR_TEST):z(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||R[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},scissor:function(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))},viewport:function(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new mi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,I.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function T1(e,t,n,r,d,f,p){let m=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,h=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),g=new q,_=new WeakMap,v=new Set,y,b=new WeakMap,x=new Set,S=new FinalizationRegistry(e=>x.delete(e)),C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):ht(`canvas`)}function T(e,t,n){let r=1,i=ve(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);y===void 0&&(y=w(n,a));let o=t?w(n,a):y;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function D(t){e.generateMipmap(t)}function k(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?U:mn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function j(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);r.get(e).__ref=t,x.add(t),S.register(e,t,t)}function P(e){let t=r.get(e).__ref;t!==void 0&&(x.delete(t),S.unregister(t))}function ee(e){I(e.target)}function F(e){L(e.target)}function I(e){e.removeEventListener(`dispose`,ee),P(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=b.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&te(e),Object.keys(i).length===0&&b.delete(n)}r.remove(e)}(e),e.isVideoTexture&&_.delete(e),e.isHTMLTexture&&v.delete(e)}function L(t){t.removeEventListener(`dispose`,F),P(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&I(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),p.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function te(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=b.get(i);delete a[n.__cacheKey],p.memory.textures--}let R=0;function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=p.render.frame;_.get(e)!==t&&(_.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function z(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=se(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=mn.getPrimaries(mn.workingColorSpace),r=i.colorSpace===``?null:mn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!p?m[e]=T(i.image[e],!0,d.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=_e(i,m[e]);let h=m[0],g=f.convert(i.format,i.colorSpace),_=f.convert(i.type),v=A(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=M(i,h),C;if(oe(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=j(i.format===O,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=ve(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}E(i)&&i.mipmapsAutoUpdate===!0&&D(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let re={[Ec]:e.REPEAT,[ul]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},ie={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},ae={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function oe(n,i){let s=i.magFilter,c=i.minFilter;if(i.type===1015&&i.format!==1026&&i.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&yt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=a,c=c!==1003&&c!==1006&&i.mipmaps.length>0?o:a),e.texParameteri(n,e.TEXTURE_WRAP_S,re[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,re[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,re[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ie[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ie[c]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ae[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,d.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee),N(n));let i=n.source,a=b.get(i);a===void 0&&(a={},b.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},p.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&te(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function le(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=se(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=mn.getPrimaries(mn.workingColorSpace),r=i.colorSpace===``?null:mn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=T(i.image,!1,d.maxTextureSize);r=_e(i,r);let u=f.convert(i.format,i.colorSpace),p=f.convert(i.type),m=A(i.internalFormat,u,p,i.normalized,i.colorSpace,i.isVideoTexture);oe(o,i);let h,g=i.mipmaps,_=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=M(i,r);if(i.isDepthTexture)m=j(i.format===O,i.type),y&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,u,p,null));else if(i.isDataTexture){if(g.length>0){_&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,u,p,h.data);i.generateMipmaps=!1}else _?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ce(n.start,r.width,4),c=ce(t.start,r.width,4);n.start<=i+1&&a===c&&ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,u,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,u,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){_&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(u!==null){if(_){if(b){if(i.layerUpdates.size>0){let r=pp(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,u,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,u,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{_&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,u,p,h.data):u===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(_){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=pp(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,u,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,u,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,u,p,r.data)}else if(i.isData3DTexture)_?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,u,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,u,p,r.data);else if(i.isFramebufferTexture){if(y){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,u,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),v.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of v)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&y){let t=ve(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,u,p,h):n.texImage2D(e.TEXTURE_2D,t,m,u,p,h);i.generateMipmaps=!1}else if(_){if(y){let t=ve(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,u,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,u,p,r);E(i)&&i.mipmapsAutoUpdate===!0&&D(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ue(t,i,a,o,s,c){let l=f.convert(a.format,a.colorSpace),u=f.convert(a.type),d=A(a.internalFormat,l,u,a.normalized,a.colorSpace),p=r.get(i),h=r.get(a);if(h.__renderTarget=i,!p.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,he(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=j(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=f.convert(a.format,a.colorSpace),s=f.convert(a.type),c=A(a.internalFormat,o,s,a.normalized,a.colorSpace);ge(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?z(i.depthTexture,0):ne(i.depthTexture,0);let l=s.__webglTexture,u=he(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)ge(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(d.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(mn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):G(`WebGLTextures: Unsupported texture color space:`,n)),t}function ve(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(g.width=e.naturalWidth||e.width,g.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(g.width=e.displayWidth,g.height=e.displayHeight):(g.width=e.width,g.height=e.height),g}this.allocateTextureUnit=function(){let e=R;return e>=d.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+d.maxTextures),R+=1,e},this.resetTextureUnits=function(){R=0},this.getTextureUnits=function(){return R},this.setTextureUnits=function(e){R=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=z,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ue(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,F),N(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,p.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),p.memory.textures++)}if(t.samples>0&&ge(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=f.convert(r.format,r.colorSpace),o=f.convert(r.type),c=A(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),de(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),oe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ue(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ue(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);E(i)?D(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),oe(l,o),ue(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),E(o)&&D(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),oe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ue(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ue(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);E(i)?D(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(E(a)&&a.mipmapsAutoUpdate===!0){let t=k(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),D(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),h===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&h){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of x){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?L(t):I(t))}x.clear(),v.clear()}}function E1(e,t){return{convert:function(n,r=``){let i,a=mn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var e0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,n0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new vc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dd({vertexShader:e0,fragmentShader:t0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gs(new ed(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},r0=class extends xt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new n0,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new q,k=null,A=null,j=new gf;j.viewport=new Tn;let M=new gf;M.viewport=new Tn;let N=[j,M],P=new xf,ee=null,F=null;function I(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function L(){r.removeEventListener(`select`,I),r.removeEventListener(`selectstart`,I),r.removeEventListener(`selectend`,I),r.removeEventListener(`squeeze`,I),r.removeEventListener(`squeezestart`,I),r.removeEventListener(`squeezeend`,I),r.removeEventListener(`end`,L),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ee=null,F=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,z.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function R(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,I),r.addEventListener(`selectstart`,I),r.addEventListener(`selectend`,I),r.addEventListener(`squeeze`,I),r.addEventListener(`squeezestart`,I),r.addEventListener(`squeezeend`,I),r.addEventListener(`end`,L),r.addEventListener(`inputsourceschange`,te),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?O:D,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new er(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new gc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new er(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),z.setContext(r),z.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(ee!==P.near||F!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,F=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;R(P,i);for(let e=0;e<a.length;e++)R(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Tt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,P,i)},this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let ne=null,z=new mp;z.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new gf,o.layers.enable(n),o.viewport=new Tn,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new vc,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},i0=new X,a0=new Y;a0.set(-1,0,0,0,1,0,0,0,1);function o0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(i0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(a0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,sd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function s0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var c0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),l0=null,u0=class{constructor(e={}){let{canvas:t=function(){let e=ht(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:l=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:_=d}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=_,w=new Set([N,M,A]),T=new Set([d,g,m,x,y,b]),E=new Uint32Array(4),D=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,P=null,ee=[],F=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,te=!1,R=null,ne=null,z=null,re=null;this._outputColorSpace=lt;let ie=0,ae=0,oe=null,se=-1,ce=null,le=new Tn,ue=new Tn,de=null,fe=new mi(0),pe=0,me=t.width,he=t.height,ge=1,_e=null,ve=null,ye=new Tn(0,0,me,he),be=new Tn(0,0,me,he),xe=!1,Se=new ic,Ce=new oc,we=!1,Te=!1,Ee=new X,et=new J,tt=new Tn,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function it(){return oe===null?ge:1}let B=n;function at(e,n){return t.getContext(e,n)}let ot,st,V,ct,H,U,ut,dt,ft,pt,gt,vt,yt,bt,xt,St,Ct,wt,Tt,Et,K,en,tn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,an,!1),t.addEventListener(`webglcontextrestored`,on,!1),t.addEventListener(`webglcontextcreationerror`,sn,!1),B===null){let t=`webgl2`;if((B=at(t,e))===null)throw at(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}nn()}catch(e){throw t.removeEventListener(`webglcontextlost`,an,!1),t.removeEventListener(`webglcontextrestored`,on,!1),t.removeEventListener(`webglcontextcreationerror`,sn,!1),G(`WebGLRenderer: `+e.message),e}function nn(){ot=new ym(B),ot.init(),K=new E1(B,ot),st=new sm(B,ot,e,K),V=new w1(B,ot),st.reversedDepthBuffer&&h&&V.buffers.depth.setReversed(!0),ne=B.createFramebuffer(),z=B.createFramebuffer(),re=B.createFramebuffer(),ct=new Sm(B),H=new a1,U=new T1(B,ot,V,H,st,K,ct),ut=new vm(L),dt=new hp(B),en=new am(B,dt),ft=new bm(B,dt,ct,en),pt=new wm(B,ft,dt,en,ct),wt=new Cm(B,st,U),xt=new cm(H),gt=new i1(L,ut,ot,st,en,xt),vt=new o0(L,H),yt=new l1,bt=new h1(ot),Ct=new im(L,ut,V,pt,S,s),St=new C1(L,pt,st),tn=new s0(B,ct,st,V),Tt=new om(B,ot,ct),Et=new xm(B,ot,ct),ct.programs=gt.programs,L.capabilities=st,L.extensions=ot,L.properties=H,L.renderLists=yt,L.shadowMap=St,L.state=V,L.info=ct}C!==1009&&(I=new Em(C,t.width,t.height,o,r,i));let rn=new r0(L,B);function an(e){e.preventDefault(),_t(`WebGLRenderer: Context Lost.`),te=!0}function on(){_t(`WebGLRenderer: Context Restored.`),te=!1;let e=ct.autoReset,t=St.enabled,n=St.autoUpdate,r=St.needsUpdate,i=St.type;nn(),ct.autoReset=e,St.enabled=t,St.autoUpdate=n,St.needsUpdate=r,St.type=i}function sn(e){G(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function q(e){let t=e.target;t.removeEventListener(`dispose`,q),function(e){(function(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){gt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&gt.releaseShaderCache(e)})(e),H.remove(e)}(t)}function cn(e,t,n,r){R!==null&&e.isNodeMaterial&&R.setObject(r,e),we===!0&&xt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,yn(e,t,r),e.side=0,e.needsUpdate=!0,yn(e,t,r),e.side=2):yn(e,t,r)}this.xr=rn,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&e!==ge&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){rn.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)G(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}I.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(ye)},this.setViewport=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),V.viewport(le.copy(ye).multiplyScalar(it()).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),V.scissor(ue.copy(be).multiplyScalar(it()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){V.setScissorTest(xe=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(oe!==null){let t=oe.texture.format;e=w.has(t)}if(e){let e=oe.texture.type,t=T.has(e),n=Ct.getClearColor(),r=Ct.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,B.clearBufferuiv(B.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,B.clearBufferiv(B.COLOR,0,D))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),R=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,an,!1),t.removeEventListener(`webglcontextrestored`,on,!1),t.removeEventListener(`webglcontextcreationerror`,sn,!1),I!==null&&I.dispose(),Ct.dispose(),yt.dispose(),bt.dispose(),U.dispose(),H.dispose(),ut.dispose(),pt.dispose(),ft.dispose(),en.dispose(),tn.dispose(),gt.dispose(),rn.dispose(),rn.removeEventListener(`sessionstart`,un),rn.removeEventListener(`sessionend`,Y),dn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=nt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=nt),U.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=oe===null?L.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:mn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=ut.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(g=L.toneMapping);let _=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=_===void 0?0:_.length,b=H.get(r),x=P.state.lights;if(we===!0&&(Te===!0||e!==ce)){let t=e===ce&&r.id===se;xt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==xt.numPlanes||b.numIntersection!==xt.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===vn(P.state.lightProbeGridArray)?(b.outputColorSpace!==s||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=yn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,g):yn(r,t,i),R&&r.isNodeMaterial&&R.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,k=w.getUniforms(),A=b.uniforms;if(V.useProgram(w.program)&&(D=E=T=!0),r.id!==se&&(se=r.id,E=!0),T||ce!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(B,`projectionMatrix`,e.projectionMatrix),k.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(B,et.setFromMatrixPosition(e.matrixWorld)),st.logarithmicDepthBuffer&&k.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(B,`sunShadowMap`,x.state.sunShadowMap,U),x.state.directionalShadowMap.length>0&&k.setValue(B,`directionalShadowMap`,x.state.directionalShadowMap,U),x.state.spotShadowMap.length>0&&k.setValue(B,`spotShadowMap`,x.state.spotShadowMap,U),x.state.pointShadowMap.length>0&&k.setValue(B,`pointShadowMap`,x.state.pointShadowMap,U)),i.isSkinnedMesh){k.setOptional(B,i,`bindMatrix`),k.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(B,`boneTexture`,e.boneTexture,U))}i.isBatchedMesh&&(k.setOptional(B,i,`batchingTexture`),k.setValue(B,`batchingTexture`,i._matricesTexture,U),k.setOptional(B,i,`batchingIdTexture`),k.setValue(B,`batchingIdTexture`,i._indirectTexture,U),k.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(B,`batchingColorTexture`,i._colorsTexture,U));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&wt.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(l0===null&&(l0=new vs(c0,16,16,j,v),l0.name=`DFG_LUT`,l0.minFilter=c,l0.magFilter=c,l0.wrapS=ul,l0.wrapT=ul,l0.generateMipmaps=!1,l0.needsUpdate=!0),l0)),E){if(k.setValue(B,`toneMappingExposure`,L.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&vt.refreshFogUniforms(A,a),vt.refreshMaterialUniforms(A,r,ge,he,P.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=O,t=0;for(let n of P.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}o_.upload(B,bn(b),A,U)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(o_.upload(B,bn(b),A,U),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(B,`center`,i.center),k.setValue(B,`modelViewMatrix`,i.modelViewMatrix),k.setValue(B,`normalMatrix`,i.normalMatrix),k.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tn.update(n,w),tn.bind(n,w)}}return w}(e,t,n,r,i);V.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=ft.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;en.setup(i,r,s,n,l);let g,_=Tt;if(l!==null&&(g=dt.get(l),(_=Et).setIndex(g)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*it()),_.setMode(B.LINES)):_.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*it()),i.isLineSegments?_.setMode(B.LINES):i.isLineLoop?_.setMode(B.LINE_LOOP):_.setMode(B.LINE_STRIP)}else i.isPoints?_.setMode(B.POINTS):i.isSprite&&_.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(ot.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?dt.get(l).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)_.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(p,h,t)}else _.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),R!==null&&R.renderStart(e,t,n),P=bt.get(n),P.init(t),F.push(P),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),P.setupLights(),R!==null&&R.updateLights(P.state.lightsArray),Te=this.localClippingEnabled,(we=xt.init(this.clippingPlanes,Te))===!0&&xt.setGlobalState(this.clippingPlanes,t),R!==null&&St.render(P.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];cn(o,n,t,e),r.add(o)}else cn(i,n,t,e),r.add(i)}}),P=F.pop(),R!==null&&R.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ot.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ln=null;function un(){dn.stop()}function Y(){dn.start()}let dn=new mp;function fn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)P.pushLight(e),e.castShadow&&P.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&tt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=pt.update(e),a=e.material;a.visible&&k.push(e,i,a,n,tt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=pt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),tt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),tt.copy(e.boundingSphere.center)),tt.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,tt.z,s,t)}}else a.visible&&k.push(e,i,a,n,tt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)fn(i[e],t,n,r)}function pn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;P.setupLightsView(n),we===!0&&xt.setGlobalState(L.clippingPlanes,n),r&&V.viewport(le.copy(r)),i.length>0&&gn(i,t,n),a.length>0&&gn(a,t,n),o.length>0&&gn(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function hn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[r.id]===void 0){let e=ot.has(`EXT_color_buffer_half_float`)||ot.has(`EXT_color_buffer_float`);P.state.transmissionRenderTarget[r.id]=new er(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,st.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mn.workingColorSpace})}let a=P.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*L.transmissionResolutionScale,o.w*L.transmissionResolutionScale);let s=L.getRenderTarget(),c=L.getActiveCubeFace(),l=L.getActiveMipmapLevel();L.setRenderTarget(a),L.getClearColor(fe),(pe=L.getClearAlpha())<1&&L.setClearColor(0xffffff,.5),L.clear(),rt&&Ct.render(n);let f=L.toneMapping;L.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),P.setupLightsView(r),we===!0&&xt.setGlobalState(L.clippingPlanes,r),gn(e,n,r),U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a),ot.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_n(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a))}L.setRenderTarget(s,c,l),L.setClearColor(fe,pe),p!==void 0&&(r.viewport=p),L.toneMapping=f}function gn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_n(o,t,n,s,l,c)}}function _n(e,t,n,r,i,a){R!==null&&i.isNodeMaterial&&R.setObject(e,i),e.onBeforeRender(L,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(L,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,L.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,L.renderBufferDirect(n,t,r,i,e,a),i.side=2):L.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(L,t,n,r,i,a)}function vn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function yn(e,t,n){t.isScene!==!0&&(t=nt);let r=H.get(e),i=P.state.lights,a=P.state.shadowsArray,o=i.state.version,s=gt.getParameters(e,i.state,a,t,n,P.state.lightProbeGridArray),c=gt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ut.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,q),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return xn(e,s),d}else s.uniforms=gt.getUniforms(e),R!==null&&e.isNodeMaterial&&R.build(e,n,s),e.onBeforeCompile(s,L),d=gt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=xt.uniform),xn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=vn(P.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function bn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=o_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function xn(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Sn(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=st.textureFormatReadable(e.format),t.__typeReadable=st.textureTypeReadable(e.type)),t}dn.setAnimationLoop(function(e){ln&&ln(e)}),typeof self<`u`&&dn.setContext(self),this.setAnimationLoop=function(e){ln=e,rn.setAnimationLoop(e),e===null?dn.stop():dn.start()},rn.addEventListener(`sessionstart`,un),rn.addEventListener(`sessionend`,Y),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){G(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;R!==null&&R.renderStart(e,t);let n=rn.enabled===!0&&rn.isPresenting===!0,r=I!==null&&(oe===null||n)&&I.begin(L,oe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),rn.enabled===!0&&rn.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(rn.cameraAutoUpdate===!0&&rn.updateCamera(t),t=rn.getCamera()),e.isScene===!0&&e.onBeforeRender(L,e,t,oe),P=bt.get(e,F.length),P.init(t),P.state.textureUnits=U.getTextureUnits(),F.push(P),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ce.setFromArrayCamera(t):Se.setFromProjectionMatrix(Ee,mt,t.reversedDepth),Te=this.localClippingEnabled,we=xt.init(this.clippingPlanes,Te),k=yt.get(e,ee.length),k.init(),ee.push(k),this.info.render.frame++,rn.enabled===!0&&rn.isPresenting===!0){let e=L.xr.getDepthSensingMesh();e!==null&&fn(e,t,-1/0,L.sortObjects)}fn(e,t,0,L.sortObjects),k.finish(),R!==null&&R.updateLights(P.state.lightsArray),L.sortObjects===!0&&k.sort(_e,ve),(rt=rn.enabled===!1||rn.isPresenting===!1||rn.hasDepthSensing()===!1)&&Ct.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),we===!0&&xt.beginShadows();let i=P.state.shadowsArray;if(St.render(i,e,t),we===!0&&xt.endShadows(),(r&&I.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(P.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)hn(n,r,e,i[t]);rt&&Ct.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];pn(k,e,n,n.viewport)}}else r.length>0&&hn(n,r,e,t),rt&&Ct.render(e),pn(k,e,t)}oe!==null&&ae===0&&(U.updateMultisampleRenderTarget(oe),U.updateRenderTargetMipmap(oe)),r&&I.end(L),e.isScene===!0&&e.onAfterRender(L,e,t),en.resetDefaultState(),se=-1,ce=null,F.pop(),F.length>0?(P=F[F.length-1],U.setTextureUnits(P.state.textureUnits),we===!0&&xt.setGlobalState(L.clippingPlanes,P.state.camera)):P=null,ee.pop(),k=ee.length>0?ee[ee.length-1]:null,R!==null&&R.renderEnd()},this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){oe=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,V.viewport(le),V.scissor(ue),V.setScissorTest(de),se=-1;return}if(o.__webglFramebuffer===void 0)U.setupRenderTarget(e);else if(o.__hasExternalTextures)U.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);U.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&U.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(ye).multiplyScalar(ge).round(),ue.copy(be).multiplyScalar(ge).round(),de=xe;if(n!==0&&(r=ne),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(le),V.scissor(ue),V.setScissorTest(de),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=H.get(e.textures[r]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}se=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=Sn(o);if(u.__formatReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,K.convert(c),K.convert(l),a)}finally{V.bindFramebuffer(B.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let f=Sn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,K.convert(u),K.convert(d),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(B.READ_FRAMEBUFFER,o);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(p),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;U.setTexture2D(e,0),V.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=K.convert(t.format),_=K.convert(t.type),v;t.isData3DTexture?(U.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(U.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(U.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,z),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&U.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?U.setTextureCube(e,0):e.isData3DTexture?U.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?U.setTexture2DArray(e,0):U.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){ie=0,ae=0,oe=null,V.reset(),en.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return mt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mn._getDrawingBufferColorSpace(e),t.unpackColorSpace=mn._getUnpackColorSpace()}},d0=class{cost=7;queueLength=4;heavyQueueLength=3;skipped=0;uncapped=!1;measures=[];gl;tq;qs=[];fences=[];q=null;constructor(e){this.gl=e.getContext(),this.tq=this.gl.getExtension(`EXT_disjoint_timer_query_webgl2`)}collect(){let{gl:e,tq:t,qs:n}=this;for(;t&&n.length&&e.getQueryParameter(n[0],e.QUERY_RESULT_AVAILABLE);){let r=n.shift();if(!e.getParameter(t.GPU_DISJOINT_EXT)){let t=e.getQueryParameter(r,e.QUERY_RESULT)/1e6;this.measures.push(t),this.cost+=(Math.min(t,60)-this.cost)*(t>this.cost?.6:.15)}e.deleteQuery(r),this.measures.length>400&&this.measures.shift()}}get inFlight(){if(this.tq)return this.qs.length;let{gl:e,fences:t}=this;for(;t.length&&e.getSyncParameter(t[0],e.SYNC_STATUS)===e.SIGNALED;)e.deleteSync(t.shift());return t.length}ready(e){if(this.collect(),this.inFlight<(this.cost>10?this.heavyQueueLength:this.queueLength))return!0;if(e<250)return this.skipped++,!1;for(let e of this.qs.splice(0))this.gl.deleteQuery(e);for(let e of this.fences.splice(0))this.gl.deleteSync(e);return!0}begin(){this.q=null,!this.tq||this.uncapped||this.qs.length>=8||(this.q=this.gl.createQuery(),this.gl.beginQuery(this.tq.TIME_ELAPSED_EXT,this.q))}end(){let{gl:e,tq:t,q:n}=this;n?(e.endQuery(t.TIME_ELAPSED_EXT),this.qs.push(n)):t||this.fences.push(e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0))}},f0=56,p0=class{canvas;player;onStick;walk=null;view=null;constructor(e,t,n,r,i){this.canvas=e,this.player=t,this.onStick=r;let a={signal:i};e.addEventListener(`pointerdown`,t=>{if(t.pointerType!==`touch`||!n())return;e.setPointerCapture(t.pointerId);let{left:r,width:i}=e.getBoundingClientRect(),a={id:t.pointerId,x:t.clientX,y:t.clientY};t.clientX-r<i/2?this.walk??=a:this.view??=a},a),e.addEventListener(`pointermove`,n=>{let{walk:r,view:i}=this;if(n.pointerId===r?.id){let e=n.clientX-r.x,i=n.clientY-r.y,a=1/Math.max(f0,Math.hypot(e,i));t.stick.set(e*a,-i*a),this.onStick?.({x:r.x,y:r.y,dx:e*a*f0,dy:i*a*f0})}else if(n.pointerId===i?.id){let r=1500/e.clientWidth;t.look((n.clientX-i.x)*r,(n.clientY-i.y)*r),i.x=n.clientX,i.y=n.clientY}},a);for(let t of[`pointerup`,`pointercancel`])e.addEventListener(t,e=>{e.pointerId===this.walk?.id?this.release():e.pointerId===this.view?.id&&(this.view=null)},a)}release(){this.walk=null,this.player.stick.set(0,0),this.onStick?.(null)}hold(e){this.canvas.style.touchAction=e?`none`:``,e||this.release()}},m0=class{canvas;player;e;playing=!1;held=!1;slide=!1;listening=new AbortController;touch;constructor(e,t,n){this.canvas=e,this.player=t,this.e=n;let{signal:r}=this.listening,i={signal:r};this.touch=new p0(e,t,()=>this.playing,n.onStick,r),e.addEventListener(`click`,()=>{this.playing&&document.pointerLockElement!==e&&this.enter()},i),e.addEventListener(`pointerdown`,()=>this.slide=!0,i),window.addEventListener(`pointerup`,()=>this.slide=!1,i),document.addEventListener(`pointerlockchange`,()=>{!document.pointerLockElement&&this.held&&this.play(!1),this.held=document.pointerLockElement===e},i),document.addEventListener(`mousemove`,n=>{this.playing&&(document.pointerLockElement===e||this.slide)&&t.look(n.movementX,n.movementY)},i),window.addEventListener(`keydown`,e=>{this.playing&&([`Space`,`ArrowUp`,`ArrowDown`,`Tab`,`F3`].includes(e.code)&&e.preventDefault(),e.repeat||(e.code===`Escape`&&!document.pointerLockElement?this.play(!1):(t.keys.add(e.code),n.onKey(e.code))))},i),window.addEventListener(`keyup`,e=>t.keys.delete(e.code),i),window.addEventListener(`blur`,()=>t.keys.clear(),i)}dispose(){this.playing&&this.play(!1),this.listening.abort(),document.pointerLockElement===this.canvas&&document.exitPointerLock()}enter(){let e=e=>this.canvas.requestPointerLock(e);try{e({unadjustedMovement:!0})?.catch?.(()=>{try{e()?.catch?.(()=>{})}catch{}})}catch{}this.play(!0)}play(e){this.playing=e,e||this.player.keys.clear(),this.touch.hold(e),this.e.onPlayingChange(e)}};async function h0(e,t=`auto`){let n=await fetch(e,{priority:t});if(!n.ok)throw Error(`missing file: ${e}`);let r=await n.arrayBuffer(),[i,a]=new Uint8Array(r,0,Math.min(2,r.byteLength));return i!==31||a!==139?r:new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()}var g0=(e=0,t=0,n=0)=>new J(e,t,n),_0=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function v0(e,t){let n=e.clone().normalize(),r=t.clone().addScaledVector(n,-t.dot(n)).normalize(),i=new J().crossVectors(r,n);return new X().makeBasis(r,n,i)}var y0=(e,t)=>new cn().setFromRotationMatrix(e.clone().multiply(t.clone().transpose())),b0=g0(1),x0=g0(0,1),S0=e=>new cn().setFromAxisAngle(b0,e),C0=e=>new cn().setFromAxisAngle(x0,e),w0=class e{geo=[];parts=[];bones;mats;prev;H;k;lampPos=g0();lampDir=g0(0,0,-1);B={};yaw=0;first=!0;foot=[0,1].map(()=>({p:g0(),yaw:0,t:1,a:g0(),b:g0(),ya:0,yb:0}));torchK=0;runK=0;aim=g0(0,0,-1);pull=0;sway=new q;swayV=new q;lastYaw=0;lastPitch=0;air=0;static async load(t){return new e(await h0(t))}constructor(e){let t=new DataView(e).getUint32(0,!0),n=this.H=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r=4+t,i=n.nv,a=t=>{let n=new Float32Array(e,r,i*t);return r+=i*t*4,n},o=(t,n)=>{let a=new t(e,r,i*n);return r+=i*n,a},s=a(3),c=a(2),l=o(Int8Array,4),u=o(Uint8Array,4),d=o(Uint8Array,4),f=o(Uint8Array,4),p=new Uint32Array(e,r,n.ni),m=[[`position`,new Ca(s,3)],[`uv`,new Ca(c,2)],[`normal`,new Ca(l,4,!0)],[`skI`,new Ca(u,4)],[`skW`,new Ca(d,4,!0)],[`mt`,new Ca(f,4)]],h=new Ca(p,1),g=(e,t)=>{let n=new po;for(let[e,t]of m)n.setAttribute(e,t);return n.setIndex(h),n.setDrawRange(e,t),n.boundingSphere=new no(g0(),1e3),n};for(let[e,t]of n.groups)this.geo.push(g(e,t));for(let e of n.parts)this.parts.push({g:e.g,geo:g(e.s,e.c),b:e.b});n.bones.forEach((e,t)=>this.B[e]=t),this.bones=n.bones.map(()=>new X),this.mats=new Float32Array(16*n.bones.length),this.prev=new Float32Array(16*n.bones.length),this.k=1.66/n.eye[1]}sees(e,t){let n=this.mats;for(let{normal:r,constant:i}of t.planes){let t=!0;for(let[a,o,s,c,l]of e){let e=a*16,u=n[e]*o+n[e+4]*s+n[e+8]*c+n[e+12],d=n[e+1]*o+n[e+5]*s+n[e+9]*c+n[e+13],f=n[e+2]*o+n[e+6]*s+n[e+10]*c+n[e+14];if(r.x*u+r.y*d+r.z*f+i>-l*this.k){t=!1;break}}if(t)return!1}return!0}r(e){return g0(...this.H.rest[this.B[e]])}ik(e,t,n,r,i){let a=t.clone().sub(e),o=Math.min(Math.max(a.length(),Math.abs(n-r)+.02),(n+r)*.998);a.normalize();let s=(n*n+o*o-r*r)/(2*n*o),c=Math.sqrt(Math.max(0,1-s*s)),l=i.clone().addScaledVector(a,-i.dot(a)).normalize();return[e.clone().addScaledVector(a,s*n).addScaledVector(l,c*n),e.clone().addScaledVector(a,o)]}set(e,t,n){let r=this.B[e],i=this.H.rest[r];this.bones[r].compose(n,t,g0(1,1,1)).multiply(new X().makeTranslation(-i[0],-i[1],-i[2]))}update(e,t,n,r,i=!1){let a=this.k,o=Math.min(1.45,t.amp),s=Math.hypot(t.vel.x,t.vel.z),c=_0(2.6,4.2,s);this.runK+=(c-this.runK)*(1-Math.exp(-e*7)),this.torchK=Math.min(1,Math.max(0,this.torchK+(r?e:-e)/.42)),this.air+=((t.grounded||t.ladder?0:1)-this.air)*(1-Math.exp(-e*10)),i&&(this.torchK=+!!r,this.runK=c);let l=t.yaw,u=e=>Math.atan2(Math.sin(e),Math.cos(e));this.first&&(this.yaw=l,this.lastYaw=l,this.lastPitch=t.pitch);let d=u(l-this.yaw),f=.55*(1-Math.min(1,o*2));Math.abs(d)>f&&(this.yaw+=(d-Math.sign(d)*f)*(1-Math.exp(-e*12))),d=u(l-this.yaw);let p=u(l-this.lastYaw)/Math.max(e,.001),m=(t.pitch-this.lastPitch)/Math.max(e,.001);this.lastYaw=l,this.lastPitch=t.pitch,this.swayV.x+=((-sn.clamp(p,-4,4)*.035-this.sway.x)*130-this.swayV.x*17)*e,this.swayV.y+=((-sn.clamp(m,-4,4)*.03-this.sway.y)*130-this.swayV.y*17)*e,this.sway.x+=this.swayV.x*e,this.sway.y+=this.swayV.y*e;let h=new cn().setFromAxisAngle(x0,-(this.yaw+Math.PI)),g=g0(t.pos.x,t.pos.y,t.pos.z),_=n.position.clone().sub(g).applyQuaternion(h).divideScalar(a),v=-Math.min(0,t.pitch),y=t.crouch,b=.13*this.runK*Math.min(1,o)+.62*y+.05*o,x=C0(d),S=this.r(`neck`),C=g0(...this.H.eye),w=sn.clamp(-t.pitch,-.9,1.5),T=t.phase*Math.PI,E=Math.sin(T),D=E*.1*Math.min(1.2,o),O=C0(-D*.6).multiply(S0(b*.25)),k=C0(d*.35).multiply(S0(b*.6+v*.06)),A=C0(d*.7+D).multiply(S0(b+v*.12-.06*y)),j=x.clone().multiply(S0(w)),M=_.clone().sub(C.clone().sub(S).applyQuaternion(x.clone().multiply(S0(w*.62)))).add(g0(0,-.012,-.035-.03*v).applyQuaternion(x)),N=M.clone().sub(S.clone().sub(this.r(`chest`)).applyQuaternion(A)),P=N.clone().sub(this.r(`chest`).sub(this.r(`spine`)).applyQuaternion(k)),ee=P.clone().sub(this.r(`spine`).sub(this.r(`hips`)).applyQuaternion(O));ee.x+=Math.cos(T)*.012*o;let F={hips:[O,ee],spine:[k,P],chest:[A,N],neck:[A.clone().slerp(j,.5),M],head:[j,M.clone().add(this.r(`head`).sub(S).applyQuaternion(x.clone().multiply(S0(w*.62))))]},I=g0(t.vel.x,0,t.vel.z).applyQuaternion(h).divideScalar(a),L=s>.05?I.clone().normalize():g0(0,0,1),te=Math.min(1,o),R=t.pos.y,ne=new cn().setFromAxisAngle(x0,this.yaw+Math.PI);[`L`,`R`].forEach((r,s)=>{let c=s?-1:1,l=F.hips[1].clone().add(this.r(`thigh`+r).sub(this.r(`hips`)).applyQuaternion(O)),f=((t.phase/2+(s?.5:0))%1+1)%1,p=.6-.22*this.runK,m=(t.phase-t.phase+(this.runK*1.18+(1-this.runK)*.78))/a*2*p*(1-.25*this.runK),_,y=0,b=0;if(f<p){let e=f/p;_=m*(.5-e),b=.3*_0(.16,0,e)*te-.75*_0(.62,1,e)*te}else{let e=(f-p)/(1-p);_=m*(e*e*(3-2*e)-.5),y=Math.sin(Math.PI*Math.min(1,e*1.05))*(.055+.19*this.runK)*te+.1*this.runK*_0(0,.3,e)*_0(.75,.3,e),b=(-.75*_0(.5,0,e)-.5*this.runK*_0(0,.3,e)*_0(.8,.3,e)+.3*_0(.6,1,e))*te}let S=this.foot[s],C=g0(c*.105,0,s?.07:-.05),w=g0(c*(.085-.03*this.runK),0,0).addScaledVector(L,_-.02);S.yaw;let D=C.clone().add(g0(ee.x,0,ee.z*.5)).multiplyScalar(a).applyQuaternion(ne).add(g);(this.first||i)&&(S.p.copy(D),S.yaw=this.yaw,S.t=1),te>.12?(S.p.copy(w.clone().multiplyScalar(a).applyQuaternion(ne).add(g)),S.yaw=this.yaw,S.t=1):S.t>=1&&this.foot[1-s].t>=1&&(Math.hypot(S.p.x-D.x,S.p.z-D.z)>.13||Math.abs(u(S.yaw-this.yaw))>.42)&&(S.t=0,S.a.copy(S.p),S.b.copy(D),S.ya=S.yaw,S.yb=S.yaw+u(this.yaw-S.yaw)*1.12);let k=0;if(S.t<1){S.t=Math.min(1,S.t+e/.3);let t=_0(0,1,S.t);S.p.lerpVectors(S.a,S.b,t),S.yaw=S.ya+(S.yb-S.ya)*t,k=Math.sin(Math.PI*S.t)*.06}let j=S.p.clone(),M=t.ground(j.x,j.z,t.pos.y),P=M>R-.5&&M<R+.42?M:R;_0(0,.35,te);let I=j.sub(g).applyQuaternion(h).divideScalar(a),z=-b,re=g0(I.x,(P-R)/a+this.r(`foot`+r).y+y+k+Math.max(0,z)*.11+Math.max(0,-z)*.03,I.z+Math.max(0,z)*.03);this.air>.01&&re.lerp(g0(l.x+c*.02,l.y-.66+(s?.08:0),l.z+(s?.16:-.12)),this.air),t.wade>0&&(re.y=Math.min(re.y,l.y-.35));let ie=u(S.yaw-this.yaw),ae=this.r(`thigh`+r),oe=this.r(`shin`+r),se=this.r(`foot`+r),ce=g0(c*.16,0,1).applyQuaternion(C0(ie*.6)),[le,ue]=this.ik(l,re,ae.distanceTo(oe),oe.distanceTo(se),ce),de=b0.clone().applyQuaternion(C0(ie*.5)),fe=new J().crossVectors(ce,ue.clone().sub(l)).normalize().negate();fe.dot(de)<0&&fe.negate();let pe=y0(v0(le.clone().sub(l),fe),v0(oe.clone().sub(ae),b0)),me=y0(v0(ue.clone().sub(le),fe),v0(se.clone().sub(oe),b0)),he=C0(ie+c*.06).multiply(S0(z+this.air*.5));F[`thigh`+r]=[pe,l],F[`thigh2`+r]=[pe,l.clone().add(this.r(`thigh2`+r).sub(ae).applyQuaternion(pe))],F[`shin`+r]=[me,le],F[`foot`+r]=[he,ue],F[`toe`+r]=[he.clone().multiply(S0(-Math.max(0,z)*.75)),ue.clone().add(this.r(`toe`+r).sub(se).applyQuaternion(he))];let ge=-E*c,_e=this.r(`clav`+r),ve=this.r(`uarm`+r),ye=this.r(`farm`+r),be=this.r(`hand`+r),xe=this.runK*te,Se=A.clone().multiply(new cn().setFromAxisAngle(x0,-c*ge*.12*te*(1+xe))).multiply(new cn().setFromAxisAngle(g0(0,0,1),c*-.03)),Ce=N.clone().add(_e.clone().sub(this.r(`chest`)).applyQuaternion(A)),we=Ce.clone().add(ve.clone().sub(_e).applyQuaternion(Se)),Te=g0(c*.1,-.465,.05+.17*ge*te+.02),Ee=(ge+1)/2,et=g0(-c*(.01+.055*Ee),-.2+(.25-.3*_0(.45,1.1,v))*_0(.25,1,Ee),.02+.35*_0(0,.85,Ee)),tt=g0(c*.07,-.27,-.1).clone().lerp(et,_0(0,.8,Ee)),nt=Te.lerp(tt,xe).applyQuaternion(C0(d*.85));nt.add(we),this.air>.01&&nt.lerp(we.clone().add(g0(c*.22,-.3,.2)),this.air*.8),t.ladder&&(nt=we.clone().add(g0(0,.12+.16*ge,.36)));let rt=g0(c*(.55+.2*xe),-.5,-.75).applyQuaternion(x),it=null,[B,at,ot]=this.H.main[r].map(e=>g0(...e));if(s&&this.torchK>.001){let r=g0(0,0,-1).applyQuaternion(n.quaternion);this.aim.copy(r);let i=this.probe(t,n.position,r);this.pull+=(i-this.pull)*(1-Math.exp(-e*14));let s=n.quaternion.clone(),l=g0(.185+.06*_0(.55,1.3,-t.pitch)+this.sway.x*.5+Math.cos(T)*.008*o,-.215+.36*_0(.55,1.3,-t.pitch)+this.sway.y*.5-Math.abs(Math.sin(T))*.012*o-.03*this.runK,-.36+.02*_0(.55,1.3,-t.pitch)+this.pull*.3+this.runK*.03),u=Math.min(7,(n.position.y-t.pos.y)/Math.max(.05,-r.y)),d=g0(-l.x,-l.y,-u-l.z).normalize(),f=we.clone().add(g0(c*.05,-.47,-.1).applyQuaternion(x)),p=l.applyQuaternion(s).add(n.position).sub(g).applyQuaternion(h).divideScalar(a);this.torchK<.42?nt.lerp(f,_0(0,.42,this.torchK)):nt.copy(f).lerp(p,_0(.42,1,this.torchK));let m=g0(d.x/-d.z-this.sway.x*.55,d.y/-d.z+this.sway.y*.55,-1).normalize().applyQuaternion(n.quaternion).applyQuaternion(h),_=g0(...this.H.flashlight[1]);it=y0(v0(m,g0(-1,.32,0).normalize().applyQuaternion(n.quaternion).applyQuaternion(h)),v0(_,ot))}let[st,V]=this.ik(we,nt,ve.distanceTo(ye),ye.distanceTo(be),rt),ct=new J().crossVectors(st.clone().sub(we),V.clone().sub(st));ct.length()<1e-5&&ct.copy(b0),ct.normalize();let lt=new J().crossVectors(ye.clone().sub(ve),be.clone().sub(ye)).normalize(),H=y0(v0(st.clone().sub(we),ct),v0(ye.clone().sub(ve),lt)),U=V.clone().sub(st).normalize(),ut=y0(v0(U,ct),v0(be.clone().sub(ye),lt)),dt=g0(-c*.35,.9,.25).applyQuaternion(x),ft=y0(v0(U.clone().add(g0(-c*.08,-.05,0)),dt),v0(B,at)),pt=it?ft.clone().slerp(it,_0(.42,.85,this.torchK)):ft,mt=pt.clone().multiply(ut.clone().invert()),ht=2*Math.atan2(mt.x*U.x+mt.y*U.y+mt.z*U.z,mt.w),gt=e=>new cn().setFromAxisAngle(U,u(ht)*e).multiply(ut);F[`clav`+r]=[Se,Ce],F[`uarm`+r]=[H,we],F[`uarm2`+r]=[H,we.clone().add(this.r(`uarm2`+r).sub(ve).applyQuaternion(H))];let _t=gt(.18),vt=gt(.62);F[`farm`+r]=[_t,st],F[`farm2`+r]=[vt,st.clone().addScaledVector(U,this.r(`farm2`+r).distanceTo(ye))],F[`hand`+r]=[pt,V]});let z=new X().compose(g,ne,g0(a,a,a));for(let[e,[t,n]]of Object.entries(F))this.set(e,t,n),this.bones[this.B[e]].premultiply(z);this.prev.set(this.mats),this.bones.forEach((e,t)=>e.toArray(this.mats,t*16)),this.first&&this.prev.set(this.mats),this.first=!1;let re=this.bones[this.B.handR];this.lampPos.set(...this.H.flashlight[0]).applyMatrix4(re),this.lampDir.set(...this.H.flashlight[1]).transformDirection(re)}reset(){this.first=!0}get held(){return this.torchK>=.42}get up(){return this.torchK>.7}probe(e,t,n){for(let r=.3;r<.95;r+=.08){let i=t.x+n.x*r,a=t.y+n.y*r,o=t.z+n.z*r;for(let t of e.near(i,o,.01))if(i>t.min[0]&&i<t.max[0]&&a>t.min[1]&&a<t.max[1]&&o>t.min[2]&&o<t.max[2])return Math.min(1,(.95-r)/.6)}return 0}},T0=class{terrain;pos=new J;vel=new J;yaw=0;pitch=0;ty=0;tp=0;mob=[];eye=1.66;crouch=0;grounded=!0;phase=0;amp=0;keys=new Set;stick=new q;sensitivity=1;body=1;onStep=()=>{};wade=0;land=0;landV=0;roll=0;t=0;grid=new Map;stepY=0;lookLag=new q;locked=!1;autoMove=null;ladder=!1;constructor(e,t){this.terrain=t;for(let t of e)for(let e=Math.floor(t.min[0]/2);e<=Math.floor(t.max[0]/2);e++)for(let n=Math.floor(t.min[2]/2);n<=Math.floor(t.max[2]/2);n++){let r=(e+500)*1e3+n+500,i=this.grid.get(r);i||this.grid.set(r,i=[]),i.push(t)}}near(e,t,n){let r=new Set;for(let i=Math.floor((e-n)/2);i<=Math.floor((e+n)/2);i++)for(let e=Math.floor((t-n)/2);e<=Math.floor((t+n)/2);e++)for(let t of this.grid.get((i+500)*1e3+e+500)??[])r.add(t);for(let i of this.mob)t>i.min[2]-n&&t<i.max[2]+n&&e>i.min[0]-n&&e<i.max[0]+n&&r.add(i);return r}look(e,t){let n=.0021*this.sensitivity;this.ty-=e*n,this.tp=Math.max(-1.5,Math.min(1.5,this.tp-t*n))}setLook(e,t){this.yaw=this.ty=e,this.pitch=this.tp=t}ground(e,t,n){let r=this.terrain.floor(e,t,n);for(let i of this.near(e,t,.2))e+.2<i.min[0]||e-.2>i.max[0]||t+.2<i.min[2]||t-.2>i.max[2]||i.max[1]<=n+.42&&i.max[1]>r&&(r=i.max[1]);return r}push(e){let t=this.pos,n=this.eye+.12;for(let r=0;r<3;r++)for(let r of this.near(t.x,t.z,e+.1)){if(r.max[1]<=t.y+.42||r.min[1]>=t.y+n)continue;let i=Math.max(r.min[0],Math.min(r.max[0],t.x)),a=Math.max(r.min[2],Math.min(r.max[2],t.z)),o=t.x-i,s=t.z-a,c=Math.hypot(o,s);if(!(c>=e)){if(c>1e-5)t.x+=o/c*(e-c),t.z+=s/c*(e-c);else{let n=[t.x-r.min[0],r.max[0]-t.x,t.z-r.min[2],r.max[2]-t.z],i=n.indexOf(Math.min(...n));i===0?t.x=r.min[0]-e:i===1?t.x=r.max[0]+e:t.z=i===2?r.min[2]-e:r.max[2]+e}}}}climb(e,t,n){let r=this.pos;this.ladder=!1;for(let{position:i,facing:a,top:o}of this.terrain.ladders??[]){let s=r.x-i[0],c=r.z-i[1];if(!(r.y>o-.02||t*a[0]+n*a[1]<.35)&&!(Math.abs(s*a[0]+c*a[1])>.75||Math.abs(s*a[1]-c*a[0])>.45)){this.ladder=!0,r.y+=1.5*e,this.vel.y=0,r.y>o-.06&&(r.y=o+.02,r.x+=a[0]*(.42-s*a[0]-c*a[1]),r.z+=a[1]*(.42-s*a[0]-c*a[1]),this.vel.x+=a[0]*1.2,this.vel.z+=a[1]*1.2);return}}}update(e,t){e=Math.min(e,.05),this.t+=e;let n=this.keys,r=(...e)=>e.some(e=>n.has(e));r(`ArrowLeft`)&&(this.ty+=1.9*e),r(`ArrowRight`)&&(this.ty-=1.9*e),r(`ArrowUp`)&&(this.tp=Math.min(1.5,this.tp+1.4*e)),r(`ArrowDown`)&&(this.tp=Math.max(-1.5,this.tp-1.4*e));let i=1-Math.exp(-e*48),a=this.yaw,o=this.pitch;this.yaw+=(this.ty-this.yaw)*i,this.pitch+=(this.tp-this.pitch)*i;let s=(this.yaw-a)/e,c=(this.pitch-o)/e,l=+!!r(`KeyW`,`KeyZ`)-!!r(`KeyS`),u=+!!r(`KeyD`)-!!r(`KeyA`,`KeyQ`),d=Math.hypot(l,u)||1;l/=d,u/=d;let{stick:f}=this,p=f.length()>.12;p&&(l=f.y,u=f.x);let m=l>0&&(p?f.length()>.97&&l>.8:r(`ShiftLeft`,`ShiftRight`)),h=r(`KeyC`,`ControlLeft`);this.crouch+=(+!!h-this.crouch)*(1-Math.exp(-e*9)),this.wade=this.terrain.wadeDepth?.(this.pos.x,this.pos.z,this.pos.y)??0;let g=(m?4.5:2.15)*(1-.5*this.crouch)*(1-.5*Math.min(1,this.wade)),_=Math.sin(this.yaw),v=Math.cos(this.yaw),y=(-_*l+v*u)*g,b=(-v*l-_*u)*g,x=1-Math.exp(-e*(this.grounded?l||u?9:11:1.6));this.vel.x+=(y-this.vel.x)*x,this.vel.z+=(b-this.vel.z)*x;let S=this.pos.x,C=this.pos.z;this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,this.push(.27),this.climb(e,-_*l+v*u,-v*l-_*u);let w=this.ground(this.pos.x,this.pos.z,this.pos.y);if(!this.ladder){if(this.vel.y-=14*e,this.pos.y+=this.vel.y*e,this.pos.y<=w+.001||this.grounded&&this.vel.y<=0&&this.pos.y-w<.42){let e=w-this.pos.y;!this.grounded&&this.vel.y<-2&&(this.landV-=Math.min(2.6,-this.vel.y*.34),this.onStep({x:this.pos.x,y:w,z:this.pos.z,run:!0,land:-this.vel.y})),this.stepY+=Math.abs(e)<.5?-e:0,this.pos.y=w,this.vel.y=0,this.grounded=!0}else this.grounded=!1;this.grounded&&r(`Space`)&&(this.vel.y=4.6,this.grounded=!1,this.landV+=.35)}this.stepY*=Math.exp(-e*11);let T=Math.hypot(this.pos.x-S,this.pos.z-C)/e,E=Math.min(1,T/2.15);this.amp+=((this.grounded?E*(m?1.45:1):0)-this.amp)*(1-Math.exp(-e*7));let D=this.phase;(this.grounded||this.ladder)&&(this.phase+=T*e/(m?1.18:.78)+(this.ladder?e*1.8:0)),Math.floor(D)!==Math.floor(this.phase)&&(E>.15||this.ladder)&&this.onStep({x:this.pos.x+v*.1*(Math.floor(this.phase)%2?1:-1),y:this.pos.y,z:this.pos.z-_*.1,run:m,land:0}),this.landV+=(-this.land*130-this.landV*15)*e,this.land+=this.landV*e;let O=this.body,k=this.phase*Math.PI,A=this.amp*O,j=Math.sin(this.t*1.9),M=Math.sin(this.t*1.13+1.3),N=(Math.abs(Math.sin(k))**1.3-.55)*-.034*A,P=Math.cos(k)*.021*A;this.eye=Math.max(1.66-.72*this.crouch,Math.min(1.66,this.wade+.17)),this.roll+=((-u*.011*E-s*.0042)*O-this.roll)*(1-Math.exp(-e*6)),this.lookLag.x+=(Math.max(-3,Math.min(3,s))-this.lookLag.x)*(1-Math.exp(-e*8)),this.lookLag.y+=(Math.max(-3,Math.min(3,c))-this.lookLag.y)*(1-Math.exp(-e*8)),t.position.set(this.pos.x+v*P,this.pos.y+this.eye+N+this.stepY+this.land*O+j*.0035*O,this.pos.z-_*P),t.rotation.set(this.pitch+(Math.sin(k*2+.6)*.0042*A+j*.0021*O+this.land*.16*O),this.yaw+(Math.cos(k)*.0036*A+M*.0015*O),this.roll+Math.sin(k+.4)*.0052*A+M*.0011*O,`YXZ`),t.updateMatrixWorld(!0)}caps(e){let t=this.pos,n=t.y,r=Math.cos(this.yaw),i=Math.sin(this.yaw),a=this.phase*Math.PI,o=Math.sin(a)*.3*Math.min(1,this.amp),s=1-.42*this.crouch,c=(e,a,o)=>[t.x+r*e-i*o,n+a,t.z-i*e-r*o],l=0,u=(t,n,r,i)=>{e[l++].set(t[0],t[1],t[2],n),e[l++].set(r[0],r[1],r[2],i)},d=-.12;u(c(0,1.655*s,-.09),.092,c(0,1.75*s,-.105),.1),u(c(0,1.5*s,d),.075,c(0,1.62*s,-.09999999999999999),.06),u(c(-.175,1.42*s,d),.082,c(.175,1.42*s,d),.082),u(c(-.075,1.36*s,d),.135,c(-.055,.98*s,d),.13),u(c(.075,1.36*s,d),.135,c(.055,.98*s,d),.13),u(c(-.06,1.38*s,-.29000000000000004),.13,c(.05,1.08*s,-.3),.15);for(let e of[-1,1]){let t=o*e,n=c(e*.1,.52*s,d+t*.62+.03+.25*this.crouch),r=c(e*.115,.08+Math.max(0,-t)*.25,d+t);u(c(e*.08,.95*s,d),.105,n,.078),u(n,.075,r,.056);let i=c(e*.265,1.12*s,d-t*.35);u(c(e*.2,1.4*s,d),.07,i,.056),u(i,.054,c(e*.245,.9*s,d-t*.7+.12),.046)}return l}},E0=class{G;player;wall;lit=!1;k=0;dir=new J(0,0,-1);target=new J;normal=new J;pending=0;constructor(e,t,n){this.G=e,this.player=t,this.wall=n}force(e){this.lit=e,this.k=+!!e}image(e,t,n,r){let{G:i}=this;this.k+=((this.lit&&t.up?1:0)-this.k)*(1-Math.exp(-e*38));let a=t.lampPos,o=this.dir.copy(t.lampDir),s=this.k<.01?0:this.k;if(i.uTorchPos.value.copy(a),i.uTorchDir.value.copy(o),i.uTorchCol.value.set(25*s,24.6*s,23.4*s),!s)i.uBounceCol.value.set(0,0,0);else{if(n.flashlight(r,a,o),(this.pending-=e)<0){this.pending=.03,this.target.copy(a).addScaledVector(o,Math.max(.25,this.hit(a,o)-.05));let e=.75*s;i.uBounceCol.value.set(e*.95,e*.88,e*.74),i.uBounceN.value.lerp(this.normal,.5).normalize()}i.uBouncePos.value.lerp(this.target,1-Math.exp(-e*16))}}hit(e,t){let n=this.normal.set(0,1,0),r=this.player,i=.3;for(;i<22;i+=.08){let a=e.x+t.x*i,o=e.y+t.y*i,s=e.z+t.z*i;if(o<r.ground(a,s,o-.4)||this.wall?.(a,o,s,n))break;let c=[...r.near(a,s,.01)].find(({min:e,max:t})=>a>e[0]&&a<t[0]&&o>e[1]&&o<t[1]&&s>e[2]&&s<t[2]);if(!c)continue;let l=1e9;[a,o,s].forEach((e,r)=>{let i=t.getComponent(r);if(Math.abs(i)<1e-4)return;let a=Math.abs((e-(i>0?c.min[r]:c.max[r]))/i);a<l&&(l=a,n.set(0,0,0).setComponent(r,i>0?-1:1))});break}return i}},ev=e=>{let t=String(+e.toFixed(5));return/[.e]/.test(t)?t:t+`.`},tv=e=>`vec3(${ev(e[0])}, ${ev(e[1])}, ${ev(e[2])})`,nv=[.3,.06,.3],rv=e=>e.map((e,t)=>({s:e,i:t})).reverse().map(({s:e,i:t})=>`if (all(greaterThan(p, ${tv(e.min.map((e,t)=>e-nv[t]))})) && all(lessThan(p, ${tv(e.max.map((e,t)=>e+nv[t]))}))) return ${t+1};`).join(`
  `)+`
  return 0;`,iv=e=>`a = vec3(-1e3);
  b = vec3(1e3);
  `+e.map((e,t)=>`if (z == ${t+1}) {
    a = ${tv(e.min)};
    b = ${tv(e.max)};
  }`).join(`
  `);function av(e,t={}){let n=t.rooms??[];return`
const float HORIZON = ${ev(t.horizon??1)};
const float MIRROR0 = ${ev(t.mirrors?.[0]??0)}, MIRROR1 = ${ev(t.mirrors?.[1]??-999)};
const vec3 WATER_SUN = ${tv(t.water?.absorption??[.56,.3,.34])}, WATER_POOL = ${tv(t.water?.pool??[.038,.075,.07])}, WATER_OPEN = ${tv(t.water?.uncapped??[.032,.054,.044])};
${e.header??``}
int zone(vec3 p) {
  ${e.zone??rv(n)}
}
float opening(vec3 p) {
  ${e.opening??`return 0.;`}
}
float nook(vec3 p) {
  ${e.nook??`return 0.;`}
}
void box(int z, out vec3 a, out vec3 b) {
  ${e.box??iv(n)}
}
int water(vec3 p) {
  ${e.water??`return 1;`}
}
vec3 sunFilter(vec3 p, float blur) {
  ${e.sunFilter??`return vec3(1.);`}
}
vec3 sunFilterFine(vec3 p, vec2 px) {
  ${e.sunFilterFine??`return sunFilter(p, .004);`}
}
// an edge (pool, low wall) stops the light of fires placed on the other side
float barrier(vec3 p, vec3 l) {
  ${e.barrier??`return 1.;`}
}
`}var ov=e=>`
vec3 dome(float y) {
  float u = 1. - max(y, 0.);
  return uSkyZen + (uSkyHor - uSkyZen) * u * u * u;
}
vec3 skyRay(vec3 d) {
  ${e.skyRay??`return dome(d.y) * (d.y < 0. ? .18 : 1.);`}
}
bool rayStop(vec3 O, vec3 d, float t, out vec3 L) {
  L = vec3(0.);
  ${e.rayStop??`return false;`}
}
vec3 transmit(vec3 O, vec3 d, float t) {
  ${e.transmit??`return vec3(1.);`}
}
`,sv=[`float`,`int`].concat([``,`i`,`u`].flatMap(e=>[`2D`,`3D`,`Cube`,`2DArray`].map(t=>`${e}sampler${t}`))).map(e=>`precision highp ${e};
`).join(``),cv=`
#ifdef COPIES
#ifndef DRAW_LOOP
#extension GL_ANGLE_multi_draw : require
#endif
#endif
${sv}
#define attribute in
#define varying out
uniform mat4 modelMatrix, modelViewMatrix, projectionMatrix, viewMatrix;
uniform vec3 cameraPosition;
attribute vec3 position, normal;
attribute vec2 uv;
#ifdef USE_INSTANCING
attribute mat4 instanceMatrix;
#endif
`,lv=`
${sv}
#define varying in
#define texture2D texture
#define textureCube texture
uniform mat4 viewMatrix;
uniform vec3 cameraPosition;
`,uv=(e=`return 1.;`)=>`
precision highp float;
attribute vec3 color;
#ifdef SKIN
attribute vec4 skI, skW, mt;
uniform mat4 uBones[27];
mat4 bone() {
  return uBones[int(skI.x + .5)] * skW.x + uBones[int(skI.y + .5)] * skW.y + uBones[int(skI.z + .5)] * skW.z
    +uBones[int(skI.w + .5)] * skW.w;
}
#endif
varying vec3 vW, vN, vC;
varying vec2 vUv;
varying float vH;
#ifdef MOVER
varying vec3 vL; // place within the moving part, which does not change when it moves
#endif
uniform float uTime, uSway;
uniform float uTint; // 1: the vertices carry a colour
uniform vec2 uBend; // 1 or 0: scanned plant, whose top moves and foot holds; card or blade, uv.y is 1 at the tip
invariant gl_Position;
#ifdef COPIES
// thousands of copies in one call: their placements and tints, and which of them each piece shows
uniform highp sampler2D tCopies;
uniform highp usampler2D tPicks;
#ifdef DRAW_LOOP
uniform int uDraw;
#else
#define uDraw gl_DrawID
#endif
int pick(int i) {
  return int(texelFetch(tPicks, ivec2(i & 1023, i >> 10), 0).r);
}
#endif
float wind(vec3 p) {
  ${e}
}
void main() {
  vec4 p = vec4(position, 1.);
  vec3 n = normal;
  vC = mix(vec3(1.), color, uTint);
  vH = 0.;
#ifdef MOVER
  vL = position;
#endif
#ifdef COPIES
  int copy = pick(pick(uDraw) + gl_InstanceID);
  ivec2 at = ivec2((copy & 255) << 2, copy >> 8);
  vec4 r0 = texelFetch(tCopies, at, 0), r1 = texelFetch(tCopies, at + ivec2(1, 0), 0),
    r2 = texelFetch(tCopies, at + ivec2(2, 0), 0);
  mat4 place = transpose(mat4(r0, r1, r2, vec4(0., 0., 0., 1.)));
  vC *= texelFetch(tCopies, at + ivec2(3, 0), 0).rgb;
#endif
#ifdef USE_INSTANCING
  mat4 place = instanceMatrix;
#endif
#if defined(COPIES) || defined(USE_INSTANCING)
  p = place * p;
  mat3 im = mat3(place);
  n = im * (n / vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2])));
  vec3 o = place[3].xyz;
#ifndef MOVER
  vH = fract(sin(dot(o, vec3(12.98, 78.23, 37.7))) * 43758.5);
#endif
  if (uBend.x > .5) {
    float w = sin(uTime * 1.3 + o.x * .9 + o.z * .7) + .5 * sin(uTime * 3.1 + o.z * 2. + vH * 6.);
    p.xyz += vec3(.6, 0., 1.) * w * max(p.y - o.y, 0.) * uSway * .8;
  }
  if (uBend.y > .5) {
    float w = sin(uTime * 1.1 + o.x * .7 + o.z * .5) + .5 * sin(uTime * 2.7 + o.z * 2. + vH * 6.);
    p.xyz += vec3(.6, .2, 1.) * w * uv.y * uSway * wind(o);
  }
#endif
#ifdef SKIN
  mat4 bm = bone();
  p = bm * p;
  n = mat3(bm) * n;
  vC = mt.xyz;
#endif
  vW = p.xyz;
  vN = n;
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * p;
}
`,dv=`
#ifdef CELLS
vec3 leafUv(vec2 u, vec3 c) {
  return c.x < -.5 ? vec3(u * .5, LEAVES)
    : vec3((vec2(mod(floor(c.x + .5), 8.), 7. - floor(floor(c.x + .5) / 8.)) + u) / 8., LEAVES);
}
#else
vec3 leafUv(vec2 u, vec3 c) {
  return vec3(u, floor(c.x + .5));
}
#endif
float leafCut(vec2 u) {
  vec2 d = fwidth(u) * 2048.;
  return .46 / (1. + .16 * max(0., log2(max(d.x, d.y) * .5)));
}
`,fv=`
out highp vec4 oCol;
varying vec2 vUv;
varying vec3 vW;
uniform float uClipY, uRefl;
#ifdef ALPHA
uniform highp sampler2DArray uSetA;
varying vec3 vC;
${dv}
#endif
#ifdef HOLE
uniform vec3 uHoleA, uHoleB;
#endif
void main() {
#ifdef HOLE
  if (all(greaterThan(vW, uHoleA)) && all(lessThan(vW, uHoleB))) discard;
#endif
#ifdef ALPHA
  vec3 lu = leafUv(vUv, vC);
  if (texture(uSetA, lu, -.6).a < leafCut(lu.xy)) discard;
#endif
  oCol = vec4(1.);
}
`,pv=`
precision highp float;
attribute vec4 skI, skW;
uniform mat4 uBones[27], uBones0[27];
uniform mat4 uVP, uVP0;
varying vec4 vA, vB;
invariant gl_Position;
void main() {
  ivec4 i = ivec4(skI + .5);
  vec4 p = vec4(position, 1.);
  vec4 a = (uBones[i.x] * skW.x + uBones[i.y] * skW.y + uBones[i.z] * skW.z + uBones[i.w] * skW.w) * p,
    b = (uBones0[i.x] * skW.x + uBones0[i.y] * skW.y + uBones0[i.z] * skW.z + uBones0[i.w] * skW.w) * p;
  vA = uVP * a;
  vB = uVP0 * b;
  gl_Position = projectionMatrix * viewMatrix * a;
}
`,mv=`
precision highp float;
uniform mat4 uNow, uBefore, uVP, uVP0;
varying vec4 vA, vB;
invariant gl_Position;
void main() {
  vec4 p = vec4(position, 1.), a = uNow * p;
  vA = uVP * a;
  vB = uVP0 * (uBefore * p);
  gl_Position = projectionMatrix * viewMatrix * a;
}
`,hv=`
precision highp float;
uniform sampler2D tDep;
varying vec4 vA, vB;
void main() {
  if (gl_FragCoord.z > texelFetch(tDep, ivec2(gl_FragCoord.xy), 0).r + 3e-6) discard;
  gl_FragColor = vec4((vA.xy / vA.w - vB.xy / vB.w) * .5, 1., 1.);
}
`,gv=`
varying vec3 vW;
void main() {
  vW = position;
  vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.);
  gl_Position = p.xyww;
}
`,_v=`
// S_<name>: layer of the scan <name>, replaced with its number when the material is built
const float LB = -.75;
void setTex0(float l, vec2 uv, out vec4 a, out vec4 b) {
  a = texture(uSetA, vec3(uv, l));
  b = texture(uSetB, vec3(uv, l));
  b.xy = b.xy * 2. - 1.;
}
void setTex(float l, vec2 uv, out vec4 a, out vec4 b) {
  a = texture(uSetA, vec3(uv, l), LB);
  b = texture(uSetB, vec3(uv, l), LB);
  b.xy = b.xy * 2. - 1.;
}
vec4 nz(vec2 p) {
  return texture(uNoise, p);
}
vec2 gOf; // offset of the dominant draw of setVar. Same scan without visible repetition: two shifted draws, joined where they look alike
void setVar(float l, vec2 uv, out vec4 a, out vec4 b) {
  float k = textureLod(uNoise, uv * .17 + l * .37, 1.).r * 9.;
  float i = floor(k), f = k - i;
  vec2 oa = sin(vec2(3.1, 7.3) * i), ob = sin(vec2(3.1, 7.3) * (i + 1.));
  vec2 dx = dFdx(uv) * .6, dy = dFdy(uv) * .6;
  vec4 a0 = textureGrad(uSetA, vec3(uv + oa, l), dx, dy), a1 = textureGrad(uSetA, vec3(uv + ob, l), dx, dy);
  float w = smoothstep(.25, .75, f + .35 * (a1.a - a0.a));
  gOf = w > .5 ? ob : oa;
  vec4 b0 = textureGrad(uSetB, vec3(uv + oa, l), dx, dy), b1 = textureGrad(uSetB, vec3(uv + ob, l), dx, dy);
  a = mix(a0, a1, w);
  b = mix(b0, b1, w);
  b.xy = b.xy * 2. - 1.;
}
// blend of two materials by height: the higher one stands out
float hb(float m, float ha, float hb_, float s) {
  return smoothstep(-s, s, (m * 2. - 1.) * (.5 + s) + (hb_ - ha) * .5);
}
// blend with a crisp edge (broken plaster, fallen crust): ragged by the smoothed relief, without speckles
float hl(float l, vec2 uv) {
  return textureLod(uSetA, vec3(uv, l), max(log2(max(length(dFdx(uv)), length(dFdy(uv))) * 2048.), 4.2)).a;
}
float netw(float m, float ha, float hb_, float k) {
  float e = (m - .5) + (hb_ - ha) * .35, w = max(clamp(fwidth(e) * .7, .012, .4), k);
  return smoothstep(-w, w, e);
}
float net(float m, float ha, float hb_) {
  return netw(m, ha, hb_, 0.);
}
vec2 plx(vec2 uv, float l, float sc, float depth) {
  vec3 v = cameraPosition - vW;
  float d = length(v);
  if (d > 7.) return uv;
  v /= d;
  vec3 t = vec3(dot(v, gT), dot(v, gB), max(dot(v, gN), .0));
  float h = texture(uSetA, vec3(uv * sc, l), .5).a;
  return uv + t.xy / (t.z + .45) * (h - .75) * depth * (1. - d / 7.);
}
float ov(float a, float b) {
  return a < .5 ? 2. * a * b : 1. - 2. * (1. - a) * (1. - b);
}
vec3 des(vec3 c, float k) {
  return mix(c, vec3(lum(c)), k);
}

// ---- fine shadows: the relief of the scan shades itself under grazing light (three steps towards the sun) ----
float micro(float l, vec2 u, float sc, float h0, float H) {
  float ds = length(cameraPosition - vW), z = dot(uSunDir, gN);
  if (ds > 9. || z < .02 || uRefl > .5) return 1.;
  vec2 t = vec2(dot(uSunDir, gT), dot(uSunDir, gB)) / z;
  float L = max(length(t), 1e-3), m = min(H * L, .07), o = 0.,
    lod = max(log2(max(length(dFdx(vW)), length(dFdy(vW))) * sc * 2048.) - .7, 0.);
  t *= m / L;
  for (int i = 1; i < 4; i++) {
    float k = float(i) * (.12 + .07 * float(i));
    o = max(o, textureLod(uSetA, vec3(u + t * k * sc, l), lod).a - h0 - k * m / (H * L));
  }
  return 1. - smoothstep(.015, .15, o) * (1. - smoothstep(5., 9., ds));
}
// ---- small flat chips (plaster, paint, tile, brick): at most one per cell, three sizes, each with its shadow ----
struct Ecl {
  vec4 c, s, r;
  float e;
};
Ecl size(vec4 k, vec4 h) {
  vec4 f = fract(vec4(h.x, h.y, h.z, k.w) * vec4(7.13, 11.7, 5.31, 17.9));
  vec4 a = 1.5708 * (vec4(0., 1., 2., 3.) + .78 * (f - .5)) + k.x * 6.2832;
  Ecl o;
  o.c = cos(a);
  o.s = sin(a);
  o.r = .24 + .62 * f.wxyz * f.wxyz + .1 * k.y;
  o.e = 1. + 1.1 * k.w;
  return o;
}
float edgeDist(vec2 q, Ecl o) {
  vec4 d = q.x * o.c + q.y * o.e * o.s - o.r;
  return max(max(max(d.x, d.y), max(d.z, d.w)), length(q) - 1.);
}
void chips(inout S s, vec2 p, float dens) {
  float fw = max(length(dFdx(p)), length(dFdy(p)));
  if (dens <= .01 || uRefl > .5) return;
  vec2 L = uSunDir.xz / max(uSunDir.y, .1);
  for (int i = 0; i < 4; i++) {
    float c = i == 0 ? .115 : i == 1 ? .058 : i == 2 ? .031 : .016, fd = smoothstep(.16, .06, fw / c);
    if (fd <= 0.) continue;
    float an = float(i) * 1.1 + .4;
    mat2 R = mat2(cos(an), sin(an), -sin(an), cos(an));
    vec2 g = R * p / c + float(i) * 7.7, id = floor(g);
    vec4 h = h42(id + float(i) * 31. + 3.);
    if (h.w > dens * (i == 0 ? .34 : i == 1 ? .6 : .85)) continue;
    vec4 k = h42(id + 91. + float(i) * 13.);
    Ecl o = size(k, h);
    float r = .44 * (.3 + .7 * k.z * k.z);
    vec2 ce = .5 + (h.xy - .5) * (1. - 2. * r), q = (g - id - ce) / r;
    float hh = (.0010 + .0020 * k.y) * (i == 0 ? 1.7 : 1.), e = fw / c / r, di = edgeDist(q, o),
      m = (1. - smoothstep(-e, e, di)) * fd,
      sh = (1. - smoothstep(-e - .12, e + .12, edgeDist(q + R * L * hh / c / r, o))) * fd,
      t = fract(h.w * 57.3 + k.x * 3.1);
    vec3 col = t < .44 ? vec3(.35, .30, .225) : t < .56 ? vec3(.13, .19, .15) : t < .62 ? vec3(.09, .21, .19)
      : t < .71 ? vec3(.50, .475, .40) : t < .84 ? vec3(.235, .115, .07) : vec3(.075, .062, .05);
    col = mix(col * (.6 + .5 * h.z), s.alb, .12 + .3 * fract(k.y * 9.7));
    s.ao *= 1. - .45 * (1. - m) * smoothstep(.5, 0., di) * fd;
    gMic = mix(gMic * (1. - sh), 1., m);
    s.alb = mix(s.alb, col, m);
    s.ro = mix(s.ro, t > .62 && t < .71 ? .4 : .88, m);
    s.ao = mix(s.ao, 1., m);
    s.n = normalize(mix(s.n, gN + vec3(k.w - .5, 0., h.z - .5) * .45, m));
  }
}

// ---- puddles: where the level puts them, plus the current dampness ----
float puddle(vec3 p, float relief, out float damp) {
  vec2 q = p.xz;
  float n = .55 * nz(q * .047).r + .3 * nz(q * .17 + .3).g + .15 * nz(q * .71).g;
  float b = puddles(p);
  float v = n + b + uWet * .12 + relief * .05;
  damp = smoothstep(.43, .59, v);
  return smoothstep(.586, .6, v);
}

float dustUp(float amt) {
  float n = nz(vW.xz * .31).g * .6 + nz(vW.xz * 1.7).a * .4;
  return sat((gN.y - .55) * 2.5) * sat(n * 1.6 - .25) * amt;
}
void addDust(inout S s, float amt) {
  float d = dustUp(amt);
  if (d < .02) return;
  vec4 a = texture(uSetA, vec3(vW.xz * .9, S_fine_rubble), LB);
  s.alb = mix(s.alb, a.rgb * vec3(.72, .66, .55), d * .75);
  s.ro = mix(s.ro, .95, d);
  s.me *= 1. - d;
}
`,vv=`
layout(location = 0) out highp vec4 oCol;
in vec3 vW, vN, vC;
in vec2 vUv;
in float vH;
uniform sampler2DArray uSetA, uSetB;
uniform float uRough, uMetal, uLayer, uTone; // settings of the material
uniform sampler2D uTex;
uniform sampler2D uPlan0, uPlan1;
uniform mat4 uPlanM0, uPlanM1;
uniform vec3 uKind; // 1 or 0: seen from both sides, bulb lit by uBulb, only lets light through
#ifdef MOVER
in vec3 vL;
#define PW vL
#else
#define PW vW
#endif
struct S {
  vec3 alb;
  vec3 n;
  float ro;
  float me;
  float ao;
  float wet;
  vec3 tr;
  float spec;
};
float gAl = 1.; // cover of a paint layer over its support
float gMic = 1.; // share of the sun that passes between reliefs finer than the shadow map
vec3 gN, gT, gB;
void frame(vec2 uv) {
  vec3 p1 = dFdx(vW), p2 = dFdy(vW);
  vec2 u1 = dFdx(uv), u2 = dFdy(uv);
  vec3 a = cross(p2, gN), b = cross(gN, p1);
  gT = a * u1.x + b * u2.x;
  gB = a * u1.y + b * u2.y;
  float m = inversesqrt(max(max(dot(gT, gT), dot(gB, gB)), 1e-20));
  gT *= m;
  gB *= m;
}
vec3 tn(vec2 xy) {
  return normalize(gN + gT * xy.x + gB * xy.y);
}
`,yv=(e,t,n=``)=>`
${dv}
${e}
${_v}
${n}
S surface() {
  gMic = 1.;
  S s;
  s.n = gN;
  s.ro = .8;
  s.me = 0.;
  s.ao = 1.;
  s.wet = 0.;
  s.tr = vec3(0.);
  s.spec = 1.;
  s.alb = vC;
  vec4 a, b;
${t}
  s.alb = clamp(s.alb, 0., .9);
  return s;
}
`,bv=`
#ifdef HOLE
uniform vec3 uHoleA, uHoleB;
#endif
void main() {
#ifdef HOLE
  if (all(greaterThan(vW, uHoleA)) && all(lessThan(vW, uHoleB))) discard;
#endif
#ifdef FLAME
  // white-hot heart, deeper edge: hue and flicker come from the light it surrounds
  float fk = abs(dot(normalize(vN), normalize(cameraPosition - vW)));
  vec3 hot = vec3(0.);
  for (int i = 0; i < 8; i++) if (distance(vW, uPtP[i].xyz) < .12) hot = max(hot, uPtC[i]);
  oCol = vec4(hot * mix(vec3(8., 5.6, 4.), vec3(44.), fk * fk) + vec3(.012, .01, .008), 0.);
  return;
#endif
  gN = normalize(vN);
  if (uKind.x > .5 && !gl_FrontFacing) gN = -gN;
  S s = surface();
  vec3 V = normalize(cameraPosition - vW), N = s.n;
  if (dot(N, V) < 0.) N = normalize(N - V * dot(N, V) * 1.02);
  int zv = zone(vW + gN * .05);
  bool out_ = zv == 0;
  float nv = max(dot(N, V), 1e-3);
  float dep = uWaterY - vW.y;
  int wk_ = dep > 0. ? water(vW) : 0;
  bool under = wk_ > 0;
  {
    vec3 nx = dFdx(s.n), ny = dFdy(s.n);
    s.ro = sqrt(min(s.ro * s.ro + min((dot(nx, nx) + dot(ny, ny)) * .35, .16) * (1. - s.wet), 1.));
  } // relief too fine for the pixel: wider highlight, no shimmer. Ripples of the puddles
  if (s.wet > .01) {
    vec3 w = waterN(vW.xz, .0009, .02);
    N = normalize(mix(N, w, s.wet));
    nv = max(dot(N, V), 1e-3);
  }
  vec3 F0 = mix(vec3(.04), s.alb, s.me);
  if (under) {
    F0 *= .1;
    s.spec *= .3;
  } // under water, a wet surface hardly shines any more
  vec3 dif = s.alb * (1. - s.me);
#ifdef ALB
  oCol = vec4(dif, 1.);
  return;
#endif
  vec3 direct = vec3(0.), ind = vec3(0.);
  // sun or moon
  float nl = dot(N, uSunDir), gl = dot(gN, uSunDir);
  float any_ = max(max(s.tr.r, s.tr.g), s.tr.b);
  if (uKind.z > .5) any_ = 0.;
  if ((nl > 0. && gl > -.05) || any_ > 0.) {
    float sh = sunShadow(vW, gN * sign(gl + 1e-4), gl_FragCoord.xy);
    if (sh > 0. && uRefl < .5) sh *= bodySun(vW, gN, gl_FragCoord.xy) * gMic;
    vec3 sc = uSunCol * sh * sunFilterFine(vW + gN * .01, gl_FragCoord.xy);
    if (under) {
      vec3 T = exp(-WATER_SUN * dep / max(uSunDir.y, .35));
      sc *= T * (.45 + 2.4 * caustic(vW.xz - uSunDir.xz * dep, uTime));
    }
    float ne = max(nl, 0.);
    direct += sc * (dif / PI * ne * (1.9 - .9 * ne) * sat(gl * 8. + .5) + brdfSpec(N, V, uSunDir, F0, max(s.ro, .045))
      * max(nl, 0.) * s.spec * sat(gl * 8. + .5));
    if (any_ > 0.) direct += sc * s.tr / PI * (max(-nl, 0.) * .75 + .25 * pow(sat(dot(V, -uSunDir)), 3.));
  }
  // flashlight
  if (uTorchCol.r > 0.) {
    vec3 l = uTorchPos - vW;
    float d2 = dot(l, l);
    l *= inversesqrt(d2);
    float cn = torchCone(dot(-l, uTorchDir), l);
    if (cn > .001) {
      float t = sat(dot(N, l));
      if (t > 0. || any_ > 0.) {
        float sh = torchShadow(vW + gN * .01, gl_FragCoord.xy);
        vec3 tc = uTorchCol * cn * sh / (d2 + .5);
        direct += tc * (dif / PI * t + brdfSpec(N, V, l, F0, max(s.ro, .09)) * t + (any_ > 0. ? s.tr : vec3(0.)) / PI
          * max(-dot(N, l), 0.) * .5);
      }
    }
    vec3 b = uBouncePos - vW;
    float bd = dot(b, b);
    b *= inversesqrt(bd + 1e-4);
    ind += dif * uBounceCol * sat(dot(N, b) * .8 + .2) * sat(dot(uBounceN, -b) + .04) / (bd + .35);
  }
  // fires and lanterns
  for (int i = 0; i < 8; i++) {
    vec3 pc = uPtC[i];
    if (pc.r <= 0.) continue;
    vec3 l = uPtP[i].xyz - vW;
    float d2 = dot(l, l);
    if (d2 > uPtP[i].w * uPtP[i].w) continue;
    float dl = sqrt(d2);
    l /= dl;
    float at = ptFall(d2, uPtP[i].w) * barrier(vW, uPtP[i].xyz);
    if (at <= 0.) continue;
    // light skimming a floor: the grain hides behind itself, its relief must not look embossed
    float gz = dot(gN, l);
    vec3 Nl = normalize(mix(gN, N, mix(.38, 1., smoothstep(0., .45, abs(gz)))));
    float t = sat(dot(Nl, l)), bs = 1.;
    if (t > 0. || any_ > 0.) bs = lampVis(i, l, dl, gN, gl_FragCoord.xy);
#ifndef BODY
    if (bs > 0. && t > 0. && uCapN > .5 && uPtP[i].w > 0.) bs *= bodyShadowT(vW, l, dl - .05);
#endif

    direct += pc * at * bs * (dif / PI * t + brdfSpec(Nl, V, l, F0, max(s.ro, mix(.12, .05, s.wet))) * t
      +(any_ > 0. ? s.tr : vec3(0.)) / PI * max(-dot(N, l), 0.) * .6);
    ind += dif * pc * at * .05;
  }
  // diffuse indirect
  Gi gi_ = giGet(vW, gN);
  vec3 E = giEval(gi_, N) * uGIK;
  if (under) E *= exp(-vec3(.75, .38, .44) * dep * 1.1);
  ind += dif * E * s.ao;
  if (any_ > 0.) ind += s.tr * .45 * uGIK * giEval(gi_, -N);
  // specular indirect: probe fitted to the box of the room, weighted by the local light
  vec3 R = reflect(-V, N);
  vec3 sp;
  float k = s.ro;
  if (out_) {
    sp = mix(sky(R) * .6, uSkyHor * .4 * mix(1., .3, uNight), k);
  }
  else {
    vec3 bm, bM;
    box(zv, bm, bM);
    vec3 f = max((bM - vW) / R, (bm - vW) / R);
    float t = max(min(min(f.x, f.y), f.z), 0.);
    vec3 dr = vW + R * t - uEnvPos;
    float lod = sqrt(k) * 6.;
    vec3 e = textureLod(uEnv, dr, lod).rgb, el = textureLod(uEnv, R, 6.).rgb;
    vec3 g = giEval(gi_, R);
    float rt = min((lum(g) + 1e-4) / (lum(el) + 1e-4), 2.);
    // a sun patch or an opening far brighter than its surroundings: a rough surface spreads it, no sharp glint
    e *= min(1., mix(200., 2.5, smoothstep(.25, .65, k)) * (lum(el) + 1e-4) / (lum(e) + 1e-4));
    sp = mix(e * mix(min(rt, 1.3), rt, k), g, smoothstep(.55, .95, k));
  }
  if (s.wet > .02 && uRefl < .5) {
    bool m1 = abs(vW.y - MIRROR1) < abs(vW.y - MIRROR0);
    vec4 q = m1 ? uPlanM1 * vec4(vW, 1.) : uPlanM0 * vec4(vW, 1.);
    vec2 uv = q.xy / q.w + N.xz * vec2(.55, .35);
    vec3 pl = m1 ? textureLod(uPlan1, uv, 0.).rgb : textureLod(uPlan0, uv, 0.).rgb;
    sp = mix(sp, pl, smoothstep(.02, .6, s.wet));
  }
  vec3 Fs = envBRDF(mix(F0, vec3(.085), s.wet), s.ro, nv);
  float so = sat(pow(nv + s.ao, exp2(-16. * s.ro - 1.)) - 1. + s.ao);
  vec3 is = sp * Fs * so;
  vec3 col = direct + ind + is;
  if (uKind.z > .5) col += s.tr;
  if (uKind.y > .5) {
    float f = sat(dot(gN, V));
    col += vC * uBulb * (.3 + .7 * f * f);
  }
  if (under && uRefl < .5) {
    float path = dep / max(V.y, .12);
    vec3 T = exp(-vec3(.72, .36, .42) * min(path, 6.) * .75);
    vec3 scat = (wk_ == 2 ? WATER_OPEN : WATER_POOL) * giRaw(vec3(vW.x, uWaterY + .4, vW.z),
      vec3(0., 1., 0.), 1.);
    col = col * T + scat * (1. - T) * 1.4;
  }
  float il = lum(ind) + lum(is) * (1. - s.wet) * .6;
#ifdef BODY
  if (vC.z > .5) col += uTorchCol * vec3(1.6, 1.45, 1.15) * (.25 + 3. * pow(sat(dot(gN, V)), 6.));
#endif
  if (zv == 0) {
    col = mist(col, vW);
    col *= uOutdoorExposure;
  }
  oCol = vec4(max(col, 0.), sat(il / (lum(col) + 1e-5)));
#ifdef DECAL
  oCol.a = gAl;
#endif
}
`,xv=e=>e.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g,``),Sv=e=>xv(e).replace(/\s*\n\s*/g,`
`),Cv=/^[ \t]*#define[ \t]+(\w+)/gm,wv=/^[ \t]*#(?:[^\n\\]|\\[^\n]|\\\n)*/gm;function Tv(e){let t=xv(e),n={names:new Set,members:new Set,uniforms:new Map,functions:new Map};for(let[,e]of t.matchAll(Cv))n.names.add(e);let r=(e,t)=>{let r=/^uniform\s+((?:highp|mediump|lowp)\s+)?(\w+)\s+([\s\S]+)$/.exec(e);if(r){let[,e=``,t,i]=r;for(let r of i.split(`,`)){let i=/\w+/.exec(r)[0];n.uniforms.set(i,`uniform ${e}${t} ${r.trim()};`)}return}let i=/^struct\s+(\w+)/.exec(e);if(i){n.names.add(i[1]);for(let[,e]of t.matchAll(/(\w+)\s*(?:\[[^\]]*\])?\s*[;,]/g))n.members.add(e);return}let a=/^[\w\s]*?\b(\w+)\s*\(/.exec(e);if(a&&!/=/.test(e.slice(0,a[0].length))){n.names.add(a[1]),t&&n.functions.set(a[1],(n.functions.get(a[1])??``)+t);return}let o=/^(?:const\s+)?(?:(?:highp|mediump|lowp)\s+)?\w+\s+([\s\S]+)$/.exec(e),s=0,c=``;for(let e of o?o[1]+`,`:``)e===`,`&&!s?(n.names.add(/\w+/.exec(c)[0]),c=``):(/[([{]/.test(e)&&s++,/[)\]}]/.test(e)&&s--,c+=e)},i=0,a=``,o=``,s=!1;for(let e of t.replace(wv,``))e===`{`&&!i++&&(s=!/=/.test(a)),i?o+=e:e===`;`?(a.trim()&&r(a.trim(),``),a=``):a+=e,e===`}`&&!--i&&(s&&(r(a.trim(),o),a=``),o=``);return n}var Ev=(e,t=`g`)=>RegExp(`(?<![.\\w])(?:${[...e].join(`|`)||`(?!)`})(?!\\w)`,t),ey=({code:e})=>{let{names:t,members:n}=Tv(e);return![...n].some(e=>t.has(e))},ty=(e,t)=>{let n=Tv(e.code).uniforms;return[...Tv(t.code).uniforms].every(([e,t])=>!n.has(e)||n.get(e)===t)},ny=`
// fallen plaster: crisp ragged edge, the same for the wall and for the paint layers on top of it. l: level of detail
// of the noise at scale 1
float peelMask(vec2 uv, float y, float l) {
#define NL(f,o) textureLod(uNoise,uv*f+o,max(l+log2(f),0.))
  float end_ = textureLod(uSetA, vec3(uv * .667, S_limewashed_brick), max(l + .6, 2.6)).a;
  l = max(l, 2.7);
  float n = .42 * NL(.06, 0.).r + .3 * NL(.23, .4).g + .2 * NL(.9, 0.).g + .1 * NL(3.7, 0.).a,
    lv = .09 * smoothstep(1.5, .1, y) + .03 * smoothstep(5., 9., y) - .015;
  return n + lv + .05 * (textureLod(uSetA, vec3(uv * .667, S_limewashed_brick), max(l + 2.1, 5.)).a - .5) + .006 * (end_ - .5);
}
float peelLod(vec2 uv) {
  return log2(max(length(dFdx(uv)), length(dFdy(uv))) * 1024. + 1e-6);
}
`,ry={peeling_wall:{functions:ny,surface:`
  // walls: flaking limewash over old brick, streaks under the roof and the windows, moss at the base and near the
  // water
  vec2 uv = vUv;
  float y = vW.y;
  frame(uv);
  uv = plx(uv, S_limewashed_brick, .667, .012);
  vec4 a0, b0, a2, b2;
  setVar(S_limewashed_brick, uv * .667, a0, b0);
  vec2 o0 = gOf;
  setVar(S_brick, uv * .4, a2, b2);
  vec2 o2 = gOf;
  float pl = peelLod(uv), p0 = peelMask(uv, y, pl), pw = max(fwidth(p0) * .7, .0016),
    k = smoothstep(.535 - pw, .535 + pw, p0);
  float ch = nz(uv * .11 + .31).g;
  vec3 c = des(a0.rgb, .3) * mix(vec3(1.18, 1.12, .99), vec3(.92, .89, .81), smoothstep(.35, .7, ch));
  float h0 = a0.a;
  vec3 br = a2.rgb * mix(vec3(1.42, 1.18, 1.0), vec3(1.05, .96, .88), smoothstep(.4, .72, nz(uv * .17 + .8).r));
  float rim_ = smoothstep(.47, .53, p0) * (1. - k);
  c = mix(c, des(a0.rgb, .15) * .95, rim_ * .6);
  vec2 nn = mix(b0.xy, b2.xy, k);
  float lift = (1. - smoothstep(.0, .013, abs(p0 - .531))) * smoothstep(3.2, 1.2, pl);
  if (lift > .01) {
    vec2 e = vec2(.007, 0.);
    vec2 g = vec2(peelMask(uv + e.xy, y, pl) - peelMask(uv - e.xy, y, pl), peelMask(uv + e.yx, y + e.x, pl)
      -peelMask(uv - e.yx, y - e.x, pl));
    nn += g / (length(g) + .004) * lift * .6;
  }
  s.alb = mix(c, br, k);
  s.ro = mix(b0.z, b2.z, k);
  s.ao = mix(b0.w, b2.w, k);
  s.ao *= 1. - .5 * k * smoothstep(.02, .0, p0 - .535);
  float dr = nz(vec2(uv.x * .62, uv.y * .035)).g, dr2 = nz(vec2(uv.x * 2.3 + .2, uv.y * .06)).a;
  float st = smoothstep(.5, .74, dr) * .7 + smoothstep(.56, .8, dr2) * .5;
  st *= .25 + .75 * smoothstep(.3, .75, nz(uv * .052 + .5).r);
  s.alb *= mix(vec3(1.), vec3(.36, .33, .29), sat(st) * .8);
  float soot = smoothstep(.45, .8, nz(uv * .09 + .2).r);
  s.alb *= 1. - .2 * soot;
  float leak = smoothstep(.55, .8, nz(vec2(uv.x * .13, .4)).r) * smoothstep(2.6, 6.4, y);
  s.alb = mix(s.alb, s.alb * vec3(.42, .36, .26), leak);
  float hu = dampness(vW), damp = smoothstep(.85 + .9 * hu, .0, y + .35 * nz(uv * .4).g)
    * step(-.1, y);
  s.alb *= 1. - .45 * damp;
  s.ro = mix(s.ro, .5, damp * .5);
  s.alb = mix(s.alb, vec3(.045, .062, .022) * (.6 + a0.a), damp * smoothstep(.46, .72, nz(uv * .6).g + .1 * hu)
    * .8);
  s.n = tn(nn * 1.2);
  gMic = k > .5 ? micro(S_brick, uv * .4 + o2, .4, a2.a, .016) : micro(S_limewashed_brick, uv * .667 + o0, .667, h0, .012);
`},stone:{surface:`
  vec2 uv = vUv;
  frame(uv);
  setVar(S_grey_plaster, uv * .7, a, b);
  gMic = micro(S_grey_plaster, uv * .7 + gOf, .7, a.a, .006);
  float g = nz(uv * .35).g, g2 = nz(uv * 1.9).a;
  vec4 a3, b3;
  setTex(S_cracked_plaster, uv * .75, a3, b3);
  float pk = net(smoothstep(.46, .66, nz(uv * .21 + .1).g * .62 + nz(uv * .9 + .3).g * .38), hl(S_grey_plaster, uv * .7),
    hl(S_cracked_plaster, uv * .75));
  vec3 base = mix(des(a.rgb, .2) * vec3(1.25, 1.13, .98), des(a3.rgb, .35) * .88, pk) * vC;
  b = mix(b, b3, pk);
  s.ro = b.z;
  float dirt = smoothstep(.42, .78, g * .65 + g2 * .35);
  float dr = nz(vec2((vW.x + vW.z) * .8, vW.y * .07)).g;
  dirt = max(dirt, smoothstep(.52, .78, dr) * .85);
  s.alb = mix(base, base * vec3(.3, .25, .19), dirt * .8);
  s.ro = mix(s.ro, .9, dirt * .7);
  float mo = smoothstep(.55, .75, nz(vW.xz * .28 + vW.y * .2).g + .12 * dampness(vW))
    * sat(gN.y + .35);
  s.alb = mix(s.alb, vec3(.045, .07, .02) * (.5 + a.a), mo * .6);
  s.n = tn(b.xy * 1.1);
  s.ao = b.w;
  addDust(s, .5);
`},painted_iron:{surface:`
  vec2 uv = vUv;
  frame(uv);
  setTex(S_rusted_sheet, uv * .9, a, b);
  float r = smoothstep(.4, .62, nz(uv * .55 + vW.zy * .03).g * .6 + (1. - a.b * 3.) * .4);
  s.alb = mix(vC * vec3(.07, .082, .076) * (.6 + a.a), a.rgb * vec3(.95, .8, .68), r);
  s.ro = mix(.45, .9, r);
  s.n = tn(b.xy * mix(.5, 1., r));
  s.ao = b.w;
  addDust(s, .8);
`},rusty_pipe:{surface:`
  vec2 uv = vUv;
  frame(uv);
  vec4 a2, b2;
  setTex(S_rusty_painted_metal, uv * 1.05 + vH, a, b);
  setTex(S_rusted_sheet, uv * 1.3, a2, b2);
  float rs = sat((a.r - a.b) * 2.6 - .12);
  float r = sat(rs * .8 + smoothstep(.47, .56, nz(uv * .9 + vW.y * .11).g * .55 + (1. - a.a) * .45));
  s.alb = mix(vC * des(a.rgb, .45) * vec3(1.05, 1.02, .96),
    mix(a.rgb * vec3(.5, .36, .3), a2.rgb * vec3(1.35, .85, .6), .55), r);
  s.ro = mix(.32, .88, r);
  s.n = tn(mix(b.xy * .6, b2.xy * 1.3, r));
  s.ao = mix(1., b2.w, r);
  addDust(s, .3);
`},worn_wood:{surface:`
  vec2 uv = vUv;
  frame(uv);
  setTex(S_brown_planks, uv * vec2(.55, .55) + vH * 3.7, a, b);
  s.alb = a.rgb * vC * 2.15;
  s.alb = mix(s.alb, des(s.alb, .7) * 1.15, .5 * nz(uv * .2).g);
  s.ro = max(b.z, .6);
  s.n = tn(b.xy * 1.35);
  s.ao = b.w;
  s.alb *= 1. - .3 * smoothstep(.5, .8, nz(uv * .4 + .7).r);
  addDust(s, .5);
`},painted_wood:{surface:`
  vec2 uv = vUv;
  if (vUv.x < 48. && abs(gN.y) < .5) uv = uv.yx; // vertical wood grain on doors and frames
  frame(uv);
  setTex(S_peeling_painted_wood, uv * 1.3, a, b);
  vec4 a2, b2;
  setTex(S_brown_planks, uv * .6, a2, b2);
  float wd = smoothstep(.0, .05, a.r - a.b) * .8 + .35 * smoothstep(1.1, .0, vW.y);
  float m = nz(uv * vec2(.13, .75)).g * .6 + nz(uv * vec2(.7, 3.1) + .4).a * .4;
  float c = sat(wd * smoothstep(.3, .55, m) + smoothstep(.6, .68, m));
  s.alb = mix(vC * (.55 + .9 * a.a) * (1. - .45 * smoothstep(.5, .8, nz(vec2(uv.x * .4, uv.y * .09)).g)),
    mix(a.rgb * vec3(1.2, 1., .85), a2.rgb * 1.4, .5), c);
  s.ro = mix(.42, .88, c);
  s.n = tn(b.xy * 1.1);
  s.ao = b.w;
  s.alb *= 1. - .3 * smoothstep(.5, .8, nz(uv * .4 + .7).r);
  addDust(s, .5);
`},concrete_floor:{surface:`
  // floors: aggregate concrete, fine embedded rubble, soil, expansion joints; then ochre dust, moss, stains and small
  // chips
  vec2 uv = vUv;
  frame(uv);
  uv = plx(uv, S_aggregate_concrete, .62, .012);
  setVar(S_aggregate_concrete, uv * .62, a, b);
  vec2 o4 = gOf;
  vec4 a2, b2, a3, b3;
  setVar(S_fine_rubble, uv * .75 + .3, a2, b2);
  vec2 o5 = gOf;
  setTex(S_soil, uv * .7, a3, b3);
  float n0 = nz(uv * .047 + .13).r, n1 = nz(uv * .15 + .4).g, n2 = nz(uv * .52 + .1).g, n3 = nz(uv * 1.9).a,
    n4 = nz(uv * .13 + .6).g;
  float d = hb(smoothstep(.47, .62, nz(uv * .085).r * .5 + nz(uv * .36).g * .35 + n3 * .15), a.a, a2.a, .14);
  float e = hb(smoothstep(.46, .66, n4 * .6 + nz(uv * .7).a * .4), mix(a.a, a2.a, d), a3.a * .5 + .35, .2) * .9;
  vec2 j = abs(fract(uv / vec2(2.4, 2.17) + .31) - .5);
  float jw = max(fwidth(uv.x), fwidth(uv.y)) * .3;
  float jt = (1. - smoothstep(.0015, .0032 + jw, .5 - max(j.x, j.y))) * (.35 + .65 * nz(uv * .6 + .2).g);
  vec3 m4 = textureLod(uSetA, vec3(uv, S_aggregate_concrete), 9.).rgb;
  vec3 c = des(mix(m4, a.rgb, .46), .25) * vec3(1.27, 1.17, 1.);
  c = mix(c, des(a2.rgb, .15) * vec3(1.05, .95, .82), d);
  c = mix(c, des(a3.rgb, .3) * vec3(.62, .49, .35), e);
  float hh_ = mix(mix(a.a, a2.a, d), a3.a, e), cr = 1. - hh_;
  // ochre dust in the hollows, moss near the windows and the damp, old stains with crisp edges
  float oc = smoothstep(.46, .72, nz(uv * .21 + .77).g * .78 + n3 * .12 + cr * .1);
  c = mix(c, (c * .6 + .055) * vec3(1.2, .91, .6), oc * .62);
  float mo = smoothstep(.55, .7, nz(uv * .11 + .35).r * .45 + n2 * .25 + n3 * .12 + cr * .2
    +moss(vW));
  c = mix(c, vec3(.085, .09, .03) * (.45 + 1.3 * hh_), mo * .85);
  s.alb = c * mix(vec3(.9, .8, .68), vec3(1.), smoothstep(.35, .7, nz(uv * .11 + .3).r))
    * (.58 + .55 * nz(uv * .19).g) * (1. - .35 * dampness(vW));
  s.alb *= 1. - .6 * jt;
  s.ro = mix(mix(b.z, b2.z, d), .95, max(e, oc));
  s.n = tn(mix(mix(b.xy * .92, b2.xy * 1.45, d), b3.xy, e));
  s.ao = mix(mix(b.w, b2.w, d), 1., e) * (1. - .5 * jt);
  float st = smoothstep(.545, .6, n4 * .55 + n2 * .25 + n3 * .2);
  s.alb *= 1. - .5 * st;
  s.ro = mix(s.ro, .62, st * .6);
  gMic = d > .5 ? micro(S_fine_rubble, uv * .75 + .3 + o5, .75, a2.a, .016) : micro(S_aggregate_concrete, uv * .62 + o4, .62, a.a, .0075);
  gMic = mix(gMic, 1., e);
  float dm;
  float w = puddle(vW, .5 - hh_ + jt * .8, dm);
  s.alb *= mix(1., .4, dm);
  s.ro = mix(s.ro, .25, dm * .85);
  s.n = normalize(mix(s.n, gN, dm * .65));
  chips(s, vUv, (.05 + sat((n0 * .3 + n1 * .45 + n2 * .25 - .5) * 5.)) * (1. - w));
  s.alb *= mix(1., .6, w);
  s.ro = mix(s.ro, .02, w);
  s.wet = w;
  s.n = normalize(mix(s.n, vec3(0., 1., 0.), w));
  s.ao = mix(s.ao, 1., w);
  gMic = mix(gMic, 1., w);
`},concrete:{surface:`
  vec2 uv = vUv;
  frame(uv);
  setVar(S_formed_concrete, uv * .5, a, b);
  gMic = micro(S_formed_concrete, uv * .5 + gOf, .5, a.a, .006);
  float g = nz(uv * .16).g, dr = nz(vec2((vW.x + vW.z * .8) * .9, vW.y * .08)).g;
  s.alb = a.rgb * vC * vec3(1.75, 1.6, 1.4);
  s.alb *= 1. - .6 * smoothstep(.48, .78, dr) * sat(1. - abs(gN.y));
  vec4 a2, b2;
  setTex(S_cracked_plaster, uv * .7, a2, b2);
  float pk = net(smoothstep(.52, .7, nz(uv * .2 + .4).g * .62 + nz(uv * .9).g * .38), hl(S_formed_concrete, uv * .5),
    hl(S_cracked_plaster, uv * .7));
  s.alb = mix(s.alb, des(a2.rgb, .4) * .7 * vC, pk);
  s.alb = mix(s.alb, vec3(.2, .085, .035), smoothstep(.68, .84, nz(uv * .5).g) * .5);
  s.alb *= .7 + .6 * g;
  s.ro = b.z;
  s.n = tn(mix(b.xy, b2.xy, pk) * 1.2);
  s.ao = mix(b.w, b2.w, pk);
  addDust(s, .7);
`},roof_battens:{surface:`
  vec2 uv = vUv;
  frame(uv);
  vec4 a2, b2;
  setTex(S_brown_planks, uv.yx * vec2(.5, .5), a, b);
  setTex(S_peeling_painted_wood, uv.yx * vec2(.8, .8), a2, b2);
  float bd = abs(fract(uv.x * 5.) - .5);
  float jn = smoothstep(.47, .495, bd) * (1. - smoothstep(.05, .3, fwidth(uv.x * 5.)));
  vec4 h = h42(vec2(floor(uv.x * 5.), floor(uv.y / 2.17)));
  float pl = smoothstep(.45, .6, nz(uv * .12 + .1).r * .5 + nz(uv * .63).g * .3 + (1. - a2.a) * .2);
  s.alb = vC * mix(vec3(.3, .25, .18) * (.5 + a2.a), a.rgb * vec3(1.6, 1.25, 1.), pl) * (.75 + .5 * h.x);
  s.alb *= 1. - .7 * jn;
  float lk = smoothstep(.52, .72, nz(uv * .055 + .7).r);
  s.alb = mix(s.alb, vec3(.045, .034, .024) * (.5 + a.a), lk * .75);
  s.ro = .85;
  s.n = tn(mix(b2.xy, b.xy, pl).yx);
  s.ao = b.w * (1. - .4 * jn);
`},submerged_stone:{surface:`
  vec2 uv = vUv;
  frame(uv);
  uv = plx(uv, S_cut_stone, .5, .012);
  setVar(S_cut_stone, uv * .5, a, b);
  gMic = micro(S_cut_stone, uv * .5 + gOf, .5, a.a, .008);
  float g = nz(uv * .31).g, g2 = nz(uv * 1.7).a, h = vW.y - uWaterY;
  s.alb = a.rgb * vec3(1.55, 1.42, 1.26) * (.75 + .5 * g);
  float al = smoothstep(.34, .0, h + .22 * (g - .5) + .1 * (g2 - .5)), no = smoothstep(.5, .12, h + .16 * (g2 - .5))
    * smoothstep(-.12, .06, h);
  s.alb = mix(s.alb, mix(vec3(.058, .050, .032), vec3(.046, .056, .026), smoothstep(-.25, .15, h)) * (.5 + 1.2 * a.a),
    al * .8);
  s.alb *= 1. - .6 * no;
  s.ro = mix(b.z, .42, sat(al + no) * .75);
  s.n = tn(b.xy * 1.25);
  s.ao = b.w;
  s.alb *= 1. - .4 * smoothstep(.5, .78, nz(vec2((vW.x + vW.z) * .9, vW.y * .12)).g);
`},wood:{surface:`
  // scanned wood, plank by plank: uLayer carries the scan, uTone its brightness. Grain, knots and roughness from the
  // scan; dust on top, damp near the water and under the holes
  vec2 uv = vUv;
  frame(uv);
  float l = uLayer;
  a = texture(uSetA, vec3(uv, l), LB);
  b = texture(uSetB, vec3(uv, l), LB);
  b.xy = b.xy * 2. - 1.;
  vec3 w3 = PW;
  vec2 q = abs(gN.y) > .6 ? w3.xz : abs(gN.x) > .6 ? w3.zy : w3.xy;
  float g = nz(q * .37 + vC.g * 3.).g, g2 = nz(q * 2.3).a, dr = nz(vec2((w3.x + w3.z) * 1.3, w3.y * .11)).g;
  s.alb = a.rgb * vC * uTone;
  s.alb = mix(s.alb, des(s.alb, .55) * 1.12, smoothstep(.4, .7, g) * .6);
  s.alb *= 1. - .34 * smoothstep(.52, .78, dr) * sat(1. - abs(gN.y) * 1.4) * smoothstep(.44, .66,
    nz(vec2((w3.x + w3.z) * .17 + vC.g, .3)).r);
  s.ro = max(b.z, .55);
  float hu = smoothstep(1.1, -.3, vW.y + .5 * g) * dampness(vW);
  s.alb *= 1. - .45 * hu;
  s.ro = mix(s.ro, .42, hu * .6);
  s.alb = mix(s.alb, vec3(.05, .066, .024) * (.6 + a.a), hu * smoothstep(.45, .7, g * .6 + g2 * .4) * .7);
  s.n = tn(b.xy * 1.35);
  s.ao = b.w;
  addDust(s, .55 * dust(vW));
`},silt:{surface:`
  vec2 uv = vUv;
  frame(uv);
  vec4 a2, b2;
  setVar(S_pebbles, uv * .5, a, b);
  setTex(S_soil, uv * .6, a2, b2);
  float g = nz(uv * .21).g;
  float k = net(smoothstep(.40, .62, g * .7 + .3 * nz(uv * .9).g), a.a, a2.a);
  s.alb = mix(a.rgb * vec3(.62, .62, .52), des(a2.rgb, .3) * vec3(.55, .52, .40), k);
  s.alb = mix(s.alb, vec3(.040, .052, .022), .35);
  s.ro = .8;
  s.n = tn(mix(b.xy * 1.2, b2.xy, k));
  s.ao = mix(b.w, 1., k);
`},cobbles:{surface:`
  vec2 uv = vUv;
  frame(uv);
  uv = plx(uv, S_mossy_pavers, .5, .02);
  setVar(S_mossy_pavers, uv * .5, a, b);
  gMic = micro(S_mossy_pavers, uv * .5 + gOf, .5, a.a, .012);
  vec4 a2, b2;
  setTex(S_soil, uv * .7, a2, b2);
  float g = nz(uv * .27).g, g2 = nz(uv * 1.5).a, h = vW.y - uWaterY;
  float green = smoothstep(.02, .12, a.g - a.r);
  vec3 c = mix(a.rgb * vec3(1., .96, .9),
    mix(vec3(.10, .078, .05), a.rgb * vec3(.8, .72, .55), smoothstep(.9, .1, h + .4 * (g - .5))), green);
  float va = netw(smoothstep(.62, .42, g * .6 + g2 * .2 + .55 * smoothstep(-.55, .55, h) + .2 * a.a), a.a, a2.a, .04);
  c = mix(c, des(a2.rgb, .25) * vec3(.48, .42, .33), va);
  s.ro = mix(b.z, .9, va);
  s.n = tn(mix(b.xy * 1.3, b2.xy, va));
  s.ao = mix(b.w, 1., va);
  float mo = smoothstep(.22, -.06, h + .16 * (g - .5) + .12 * (1. - a.a)),
    us = wear(vW);
  c = mix(c, vec3(.036, .052, .018) * (.5 + a.a), smoothstep(.0, -.35, h) * .7);
  s.alb = c * (1. - .5 * mo) * (1. - .35 * us);
  s.ro = mix(s.ro, .16, mo * .8);
  s.wet = 0.;
  s.n = normalize(mix(s.n, gN, mo * .4));
`},plain:{surface:`
  vec2 uv = vUv;
  frame(uv);
  setTex(S_grey_plaster, uv * 2.2, a, b);
  float g = nz(uv * 1.7 + vH).g;
  s.alb = vC * (.55 + .5 * g + .35 * a.a);
  s.ro = uRough;
#ifdef FABRIC
  vec2 wv = sin(uv * 900.);
  float fw = smoothstep(.6, .1, fwidth(uv.x) * 140.);
  s.n = tn(b.xy * .35 + wv * .12 * fw);
  s.alb *= 1. - .35 * smoothstep(.5, .75, nz(uv * .8 + .2).r);
  s.tr = vC * .35;
#else
  s.n = tn(b.xy * mix(.15, .8, uRough));
  float sc = smoothstep(.62, .8, nz(uv * 3.1).a);
  s.alb = mix(s.alb, s.alb * 1.5 + .04, sc * .4);
  s.ro = mix(s.ro, .7, sc * .5);
#endif
  s.alb = mix(s.alb, vec3(.15, .115, .08), .35 * smoothstep(.45, .75, nz(uv * .6 + vW.xz * .1).g));
  addDust(s, .6);
`},masonry_chip:{flags:{BREAK:1},surface:`
  // chips: original skin on one side, fresh break on the other. BREAK 0 brick, 1 concrete, 2 tile, 3 plaster
  bool fr = vUv.x > 4.;
  vec2 uv = vUv - (fr ? vec2(8., 0.) : vec2(0.)) + vec2(vH * 7., fract(vH * 13.) * 5.);
  frame(uv);
  float g = nz(uv * 1.3 + .4).g, g2 = nz(uv * 6.).a;
#define REL(l,u) (a.rgb/max(lum(textureLod(uSetA,vec3(u,l),8.).rgb),.03))
#if BREAK == 0
  if (fr) {
    setTex(S_aggregate_concrete, uv * 1.7, a, b);
    s.alb = des(vC, .05) * vec3(1.18, 1.05, .95) * mix(vec3(1.), des(REL(S_aggregate_concrete, uv * 1.7), .8), .8);
    s.n = tn(b.xy * 1.5);
  }
  else {
    setTex(S_grey_plaster, uv * 1.5, a, b);
    s.alb = vC * mix(vec3(1.), REL(S_grey_plaster, uv * 1.5), .9);
    vec4 a2, b2;
    setTex(S_formed_concrete, uv * 1.3, a2, b2);
    float mo = hb(smoothstep(.5, .66, nz(uv * 2.3 + vH).g * .6 + g2 * .4), a.a, a2.a, .12);
    s.alb = mix(s.alb, a2.rgb * vec3(1.25, 1.15, 1.), mo);
    b = mix(b, b2, mo);
    s.n = tn(b.xy * 1.4);
  }
  s.ro = max(b.z, .75);
#elif BREAK == 1
  if (fr) {
    setTex(S_aggregate_concrete, uv * 1.05, a, b);
    s.alb = vC * mix(vec3(1.), REL(S_aggregate_concrete, uv * 1.05), .95);
    s.n = tn(b.xy * 1.7);
  }
  else {
    float l = vH < .5 ? S_formed_concrete : S_grey_plaster;
    setTex(l, uv * 1.1, a, b);
    s.alb = vC * 1.1 * mix(vec3(1.), REL(l, uv * 1.1), .9);
    s.n = tn(b.xy * 1.3);
  }
  s.ro = max(b.z, .7);
#elif BREAK == 2
  setTex(S_grey_plaster, uv * (fr ? 2.2 : 1.4), a, b);
  if (fr) {
    s.alb = mix(vec3(.50, .43, .33), vec3(.42, .27, .19), step(.6, fract(vH * 5.))) * (.55 + .9 * a.a);
    s.ro = .9;
    s.n = tn(b.xy * 1.4);
  }
  else {
    float d = smoothstep(.42, .72, g * .6 + g2 * .4);
    float cr = smoothstep(.02, .0, abs(nz(uv * 2.2).g - .5)) * .35;
    s.alb = vC * (.9 + .2 * g2) * (1. - cr * .5);
    s.alb = mix(s.alb, vec3(.13, .105, .075), d * .7);
    s.ro = mix(.14, .7, d);
    s.n = tn(b.xy * .35);
  }
#else
  if (fr) {
    setTex(S_cracked_plaster, uv * 1.1, a, b);
    s.alb = des(REL(S_cracked_plaster, uv * 1.1), .4) * vec3(.40, .35, .28);
    s.n = tn(b.xy * 1.6);
    s.ro = .93;
  }
  else {
    float l = vC.g > vC.r ? S_green_paint : S_moldy_plaster;
    vec2 u2 = uv * (l == S_green_paint ? .9 : .8);
    setTex(l, u2, a, b);
    s.alb = vC * mix(vec3(1.), REL(l, u2), .95);
    s.n = tn(b.xy * 1.2);
    s.ro = l == S_green_paint ? .45 : .85;
    s.alb *= 1. - .45 * smoothstep(.45, .75, g);
  }
#endif
  s.ao = b.w;
  s.alb *= .72 + .4 * g;
  addDust(s, .45);
`},rubble:{surface:`
  // heap of rubble: fine rubble, soil and broken slabs, mixed by height and slope
  vec2 uv = vW.xz;
  if (abs(gN.y) < .62) uv = abs(gN.x) > abs(gN.z) ? vW.zy : vW.xy;
  frame(uv);
  vec4 a2, b2, a3, b3;
  setVar(S_fine_rubble, uv * .95, a, b);
  setTex(S_soil, uv * .8, a2, b2);
  setTex(S_cut_stone, uv * .7, a3, b3);
  float k = hb(smoothstep(.42, .62, nz(uv * .5).g) * .8, a.a, a2.a, .2),
    k3 = hb(smoothstep(.52, .64, nz(uv * .33 + .6).g), a.a, a3.a, .12);
  s.alb = mix(des(a.rgb, .2) * vec3(.95, .86, .74), des(a2.rgb, .25) * vec3(.62, .54, .44), k);
  s.alb = mix(s.alb, des(a3.rgb, .25) * vec3(.9, .82, .7), k3);
  s.alb *= .6 + .7 * nz(uv * .8 + .3).g;
  s.ro = .95;
  s.n = tn(mix(mix(b.xy * 1.8, b2.xy * 1.3, k), b3.xy * 1.6, k3));
  s.ao = mix(mix(b.w, 1., k), b3.w, k3);
`},grass:{doubleSided:!0,flags:{SWAY:1},surface:`
  s.alb = vC * (.5 + .8 * vUv.y);
  s.ro = .6;
  s.tr = vC * 1.1;
  s.ao = .35 + .65 * vUv.y;
`},bark:{surface:`
  vec2 uv = vUv;
  frame(uv);
  setTex(S_brown_planks, uv * vec2(.8, 1.7), a, b);
  s.alb = a.rgb * vec3(1., .9, .75) * vC;
  s.ro = .9;
  s.n = tn(b.xy * 1.6);
`},shore:{surface:`
  vec2 uv = vW.xz;
  frame(uv);
  vec4 a2, b2, a3, b3;
  setVar(S_dead_leaves, uv * .6, a, b);
  setTex(S_soil, uv * .5, a2, b2);
  setVar(S_pebbles, uv * .5, a3, b3);
  float g = nz(uv * .1).g, h = vW.y - uWaterY;
  float k = smoothstep(.35, .6, g), gl = net(smoothstep(.62, .16, h + .35 * (nz(uv * .33).g - .5)), max(a.a, .4),
    a3.a);
  s.alb = mix(mix(a.rgb, vec3(.085, .105, .032) * (.5 + a.a * 1.1), smoothstep(.42, .62, nz(uv * .23 + .4).g)),
    a2.rgb * vec3(.42, .40, .26), k * .6);
  s.alb = mix(s.alb, a3.rgb * vec3(1.15, 1.08, .98), gl);
  s.ro = .95;
  s.n = tn(mix(b.xy * 1.2, b3.xy * 1.4, gl));
  s.ao = mix(b.w, b3.w, gl);
  float mo = smoothstep(.12, -.02, h);
  s.alb *= 1. - .5 * mo;
  s.ro = mix(s.ro, .25, mo * .7);
  s.alb = mix(s.alb, vec3(.045, .055, .024), smoothstep(.0, -.8, h) * .6);
`},slate:{surface:`
  vec2 uv = vUv;
  frame(uv);
  setTex(S_grey_plaster, uv * 1.3 + vC.rg * 7., a, b);
  s.alb = vec3(.115, .122, .135) * vC * (.55 + .9 * a.a);
  float mo = smoothstep(.56, .74, nz(vW.xz * .31).g * .7 + nz(vW.xz * 2.1).a * .3);
  s.alb = mix(s.alb, vec3(.10, .11, .05), mo * .5 * step(0., gN.y));
  s.ro = .55;
  s.n = tn(b.xy * .8);
  s.ao = b.w;
`},decal:{functions:ny+`
struct Tile {
  float m;
  vec2 nb;
  vec2 id;
  vec4 h;
  float w;
};
Tile tile(vec2 uv, float s) {
  Tile t;
  vec2 g = uv / s;
  t.id = floor(g);
  vec2 f = g - t.id - .5, a = abs(f);
  vec2 fw = fwidth(g);
  t.w = max(fw.x, fw.y);
  vec2 e = .5 - a;
  float d = min(e.x, e.y);
  float cr = length(max(a - .44, 0.));
  d = min(d, .06 - cr);
  t.m = mix(smoothstep(.012 - t.w * .5, .026 + t.w * .5, d), .93, smoothstep(.25, .7, t.w));
  t.nb = sign(f) * smoothstep(vec2(.085), vec2(.012), e) * (1. - smoothstep(.08, .35, t.w));
  t.h = h42(t.id + 17.);
  return t;
}
`,flags:{DECAL:1},surface:`
  vec4 tx = texture(uTex, vUv, -.5);
  float al = tx.a;
  vec2 mq = abs(gN.x) > .5 ? vW.zy : vW.xy;
  frame(mq);
  setVar(S_grey_plaster, mq * .5, a, b);
  tx.rgb *= .7 + .6 * a.a;
  if (vC.r < .1) {
    vec2 q = mq;
    float p0 = peelMask(q, vW.y, peelLod(q)), pw = max(fwidth(p0) * .7, .0016);
    al *= 1. - smoothstep(.531 - pw, .531 + pw, p0);
    al *= 1. - .55 * smoothstep(.49, .53, p0) * smoothstep(.45, .6, nz(q * 2.7).g);
    al *= .62 + .38 * nz(q * .9).g;
    al *= 1. - .45 * smoothstep(.5, .78, nz(vec2(q.x * .62, q.y * .035)).g);
    s.n = tn(b.xy * 1.2);
  }
  else if (vC.r < .6) {
    vec2 q = vW.xy;
    float p0 = .5 * nz(q * .1 + .2).g + .35 * nz(q * .42).g + .15 * nz(q * 2.1).a;
    al *= 1. - smoothstep(.565, .575, p0);
    tx.rgb *= .75 + .5 * nz(q * .5).g;
    Tile t = tile(q, .1);
    tx.rgb *= mix(.55, 1., t.m);
    tx.rgb *= .86 + .28 * t.h.x;
    s.ro = .4;
    s.n = tn(t.nb * .3 + (t.h.zw - .5) * .05 + b.xy * .3);
  }
  else {
    float w = nz(vUv * 3. + vW.xz).g;
    al *= 1. - smoothstep(.68, .72, w);
    tx.rgb *= .7 + .45 * w;
    s.ro = .42;
    s.n = tn(b.xy * .25);
  }
  if (al < .012) discard;
  gAl = al;
  s.alb = tx.rgb;
  if (vC.r < .1) s.ro = .6;
`},painted_metal:{surface:`
  vec2 uv = vUv;
  frame(uv);
  vec4 a2, b2;
  setTex(S_rusty_painted_metal, uv * 1.1, a, b);
  setTex(S_rusted_sheet, uv * 1.2, a2, b2);
  float m = nz(uv * .31 + .3).g * .5 + nz(uv * 1.7).a * .2 + (1. - a.a) * .3;
  float r = sat(smoothstep(.52, .6, m) + sat((a.r - a.b) * 2.4 - .3) * .7);
  s.alb = mix(vC * (.5 + .7 * des(a.rgb, .9).r * 1.6), a2.rgb * vec3(1.5, 1., .75), r);
  s.ro = mix(.36, .88, r);
  s.n = tn(mix(b.xy * .5, b2.xy * 1.2, r));
  s.ao = mix(1., b2.w, r);
  addDust(s, .5);
`},flame:{flags:{FLAME:1},surface:`
  s.alb = vec3(0.);
`},body:{doubleSided:!0,flags:{BODY:1},surface:`
  // character: 0 oilcloth, 1 jersey, 2 denim, 3 shoes, 4 gloves, 5 flashlight, 6 skin, 7 hat. Reads with explicit
  // gradients: otherwise the Windows compiler unrolls the four branches and takes twenty more seconds on first launch
  int m = int(vC.x + .5);
  frame(vUv);
  float ao = vC.y / 255.;
  vec2 gx = dFdx(vUv), gy = dFdy(vUv);
  float l0 = log2(max(length(gx), length(gy)) * 1024. + 1e-6), kb = exp2(LB);
#define NZ(k) textureLod(uNoise,vUv*k,max(l0+log2(k),0.))
#define TX(l,k,o,g,A,B) A=textureGrad(uSetA,vec3(vUv*(k)+o,l),gx*(k)*(g),gy*(k)*(g));B=textureGrad(uSetB,vec3(vUv*(k)+o,l),gx*(k)*(g),gy*(k)*(g));B.xy=B.xy*2.-1.;
  if (m < 3) {
    TX(0., 1., 0., kb, a, b) vec4 c, d;
    float kc = 2.3968 / (m == 0 ? .22 : m == 1 ? .27 : .2), lc = m == 0 ? 2. : m == 1 ? 5. : 3.;
    TX(lc, kc, 0., 1., c, d) s.alb = a.rgb * mix(vec3(1.), c.rgb * 2., m == 0 ? .55 : .8);
    s.ro = sat(mix(b.z, b.z * .6 + d.z * .45, .6));
    vec2 pf = vUv * vec2(4.2, 6.1);
    float lf = max(l0 + 2.35, 0.), f0 = textureLod(uNoise, pf, lf).g;
    vec2 fo = vec2(textureLod(uNoise, pf + vec2(.0063, 0.), lf).g - f0, textureLod(uNoise, pf + vec2(0., .0092), lf).g
      -f0) * (m == 0 ? 4.6 : 3.);
    s.n = tn(b.xy * (m == 0 ? 1.5 : 1.35) + d.xy * (m == 0 ? .38 : m == 1 ? .8 : .6) - fo);
    s.ao = ao * mix(1., d.w, .5);
    if (m == 0) {
      s.spec = 1.1;
      s.alb *= .74;
    }
    if (m == 2) s.alb *= .52;
    float gr = NZ(3.1).g * .6 + NZ(11.).a * .4;
    s.alb *= .78 + .44 * gr;
  }
  else if (m == 4) {
    TX(4., 2.38095, .07, 1., a, b) float g = NZ(5.).g * .55 + NZ(17.).a * .45, la = lum(a.rgb * 2.);
    s.alb = vec3(.086, .055, .034) * pow(la, .8) * (.7 + .5 * g);
    float dt = smoothstep(.5, .72, g);
    s.alb = mix(s.alb, vec3(.042, .034, .027), dt * .5);
    // worked leather: deep creases, worn edges lighter
#define PLI(p) (abs(textureLod(uNoise,(p)*8.,max(l0+3.,0.)).g-.5)*1.7+abs(textureLod(uNoise,(p)*21.+.3,max(l0+4.39,0.)).a-.5)*.7)
    float h0 = PLI(vUv);
    vec2 gr = vec2(PLI(vUv + vec2(.0016, 0.)), PLI(vUv + vec2(0., .0016))) - h0;
    float us = smoothstep(.34, .62, h0) * smoothstep(.35, .6, g);
    s.alb = mix(s.alb, vec3(.15, .10, .064) * pow(la, .6), us * .3);
    s.ro = mix(mix(b.z * .95, .88, dt * .5), .5, us * .3);
    s.n = tn(b.xy * .95 - gr * 1.15);
    s.ao = ao * b.w * mix(.86, 1., smoothstep(0., .13, h0));
  }
  else if (m == 6) {
    s.alb = vec3(.30, .165, .105);
    s.ro = .55;
    s.ao = ao;
  }
  else {
    TX(1., 1., 0., kb, a, b) s.alb = a.rgb;
    s.ro = b.z;
    s.n = tn(b.xy);
    s.ao = ao * b.w;
    if (m == 5) {
      s.me = a.a > .5 ? a.a : 0.;
      float g = NZ(4.).g * .6 + NZ(19.).a * .4, k = smoothstep(.47, .7, g);
      s.alb = mix(s.alb * vec3(.80, .74, .66), vec3(.07, .055, .035), k * .6);
      s.ro = mix(s.ro, .85, k * .7);
    }
  }
`},prop:{props:!0,flags:{CLOTH:0},surface:`
  vec4 a0 = texture(uSetA, vec3(vUv, floor(vC.x + .5)), -.6);
  b = texture(uSetB, vec3(vUv, floor(vC.x + .5)), -.6);
  b.xy = b.xy * 2. - 1.;
  frame(vUv);
  s.alb = a0.rgb * (vC.z < 0. ? -vC.z * vec3(1., .64, .52) : vec3(vC.z));
  s.me = a0.a;
  s.ro = b.z;
  s.n = tn(b.xy);
  s.ao = b.w;
  vec2 q = abs(gN.y) > .6 ? vW.xz : abs(gN.x) > .6 ? vW.zy : vW.xy;
  float g = nz(q * .9 + vH).g * .6 + nz(q * 5.).a * .4, dr = nz(vec2((vW.x + vW.z) * 2.1 + vH, vW.y * .25)).g;
  float gr = sat(smoothstep(.46, .72, g) * .75 + smoothstep(.55, .75, dr) * .5 * sat(1. - abs(gN.y) * 1.5))
    * (.35 + .6 * vC.y);
  s.alb = mix(s.alb, s.alb * vec3(.42, .34, .25) + vec3(.012, .009, .006), gr);
  s.ro = mix(s.ro, .85, gr * .7);
  s.me *= 1. - gr * .6;
  if (CLOTH > 0. && vC.x > CLOTH - .5 && vC.x < CLOTH + .5) {
    vec2 m = vUv * (vUv.y < .25 ? vec2(2.93, 6.) : vec2(3.7)) * 3.7, dx = dFdx(m) * .25, dy = dFdy(m) * .25,
      t = clamp(fract(m), .004, .996) * .25;
    float fw = smoothstep(.02, .004, max(length(dx), length(dy)));
    vec3 lu = vec3(.75 + t.x, t.y, CLOTH);
    s.alb *= mix(vec3(1.), textureGrad(uSetA, lu, dx, dy).rgb * 4.66, fw * .75);
    s.n = normalize(s.n + tn((textureGrad(uSetB, lu, dx, dy).xy * 2. - 1.) * .8) * fw * .6);
    if (vUv.y < .25) {
      vec2 t2 = vUv * vec2(3.7, 11.);
      float dirt = smoothstep(.45, .68, nz(t2 * vec2(.23, .9)).g * .55 + nz(t2 * vec2(2.1, .5) + .3).a * .45),
        ec = smoothstep(.5, .64, nz(t2 * .6 + .7).g) * .6;
      s.alb = des(s.alb, .66) * vec3(1.13, 1.05, .93);
      s.alb = mix(s.alb, vec3(.055, .05, .038), dirt * .6);
      s.alb = mix(s.alb, vec3(.23, .2, .155), ec * .35);
      s.tr = s.alb * vec3(.13, .12, .1);
    } else s.tr = s.alb * vec3(.62, .56, .45);
  }
  float du = sat((s.n.y - .35) * 1.8) * sat(nz(q * 1.7).g * 1.5 - .35 + .4 * nz(q * 11.).a) * vC.y;
  s.alb = mix(s.alb, vec3(.21, .18, .14), du * .8);
  s.ro = mix(s.ro, .96, du);
  s.me *= 1. - du;
`},foliage:{props:!0,cutout:!0,doubleSided:!0,surface:`
  vec3 lu = leafUv(vUv, vC);
  vec4 a0 = texture(uSetA, lu, -.6);
  if (a0.a < leafCut(lu.xy)) discard;
  b = texture(uSetB, lu, -.6);
  b.xy = b.xy * 2. - 1.;
  frame(vUv);
  vec3 c = a0.rgb;
#ifdef CELLS
  float k = vC.y;
  if (vC.x < -.5) c *= mix(vec3(.62, .72, .46), vec3(.82, .8, .44), vC.z * vC.z);
  else if (vC.x > 23.5 && vC.x < 29.5) c *= mix(vec3(.30, .44, .20), vec3(.46, .55, .22), vC.z * vC.z);
  else c = mix(c, c * vec3(.6, .5, .42), vC.z);
#else
  float k = vC.z;
  c = mix(c, des(c, .35) * vec3(1.12, .98, .8), vC.y);
#endif
  s.alb = c * k;
  s.ro = max(b.z, .45);
  s.tr = s.alb * vec3(2.1, 1.9, .7) * uMetal;
  s.n = tn(b.xy * 1.1);
  s.ao = mix(1., b.w, .7);
`},bulb:{flags:{BULB:1},surface:`
  // string light bulbs: tinted glass by day, light at night (added in the shared material)
  s.alb = vC * .22 + .01;
  s.ro = .12;
  s.tr = vC * .8;
`}},iy={side:2,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:.5,polygonOffsetUnits:2},ay=/\bS_([a-z0-9_]+)\b/g,oy=`(decals)`,sy=(e,t)=>{let n=t===`(decals)`?{recipe:`decal`,uniforms:{uTex:{value:e.world.decals?.texture}}}:e.materials[t];if(!n)throw Error(`unknown material: ${t}`);let r=e.recipes?.[n.recipe]??ry[n.recipe];if(!r)throw Error(`unknown recipe: ${n.recipe} (material ${t})`);return[n,r]},cy=6,ly=class{level;common;base;props;scans;globalFlags;units;multiDraw;cache=new Map;vertex;wear;shared;samplers;programs=new Map;constructor(e,t,n,r,i,a={},o=16,s=!0){this.level=e,this.common=t,this.base=n,this.props=r,this.scans=i,this.globalFlags=a,this.units=o,this.multiDraw=s,this.vertex=Sv(cv+uv(e.glsl?.wind)),this.wear=(e=>`
float puddles(vec3 p) {
  ${e.puddles??`return -1.;`}
}
float dampness(vec3 p) {
  ${e.dampness??`return 0.;`}
}
float moss(vec3 p) {
  ${e.moss??`return 0.;`}
}
float dust(vec3 p) {
  ${e.dust??`return 1.;`}
}
float wear(vec3 p) {
  ${e.wear??`return 0.;`}
}
`)(e.glsl??{}),this.shared=t+vv+bv+this.vertex,this.samplers=function(e){let t=Tv(e),n=[...t.uniforms].filter(([,e])=>/\w*sampler\w*/.test(e)).map(([e])=>e),r=new Map,i=e=>{let a=new Set;for(let t of n)Ev([t],``).test(e)&&a.add(t);for(let[n]of e.matchAll(Ev(t.functions.keys()))){let e=r.get(n);e||(r.set(n,new Set),r.set(n,e=i(t.functions.get(n))));for(let t of e)a.add(t)}return a};return e=>{let t=i(xv(e));for(let[n,r]of Tv(e).uniforms)/sampler/.test(r)&&t.add(n);return t}}(t+vv),this.plan()}shape=new dd({name:`shape`,vertexShader:`invariant gl_Position;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`void main(){gl_FragColor=vec4(1.);}`,...iy});resolveScans=(e,t={})=>e.replace(ay,(e,n)=>{let r=this.scans.indexOf(t[n]??n);if(r<0)throw Error(`missing scan: ${n}`);return r+`.`});describe(e,{instanced:t,mover:n}){let[r,i]=sy(this.level,e),a={...i.flags,...r.flags,[`MAT_${r.recipe}`]:1};i.props&&(a.CLOTH=ev(this.level.props?.cloth??0),a.CELLS&&(a.LEAVES=ev(this.level.props?.leaves??0))),(r.doubleSided??i.doubleSided)&&(a.TWO_SIDED=1);let o={...this.globalFlags},s=[];n&&(o.MOVER=o.USE_INSTANCING=1),t&&(o.COPIES=1),t&&!this.multiDraw&&(o.DRAW_LOOP=1);for(let[e,t]of Object.entries(a).sort(([e],[t])=>e<t?-1:1))RegExp(`\\b${e}\\b`).test(this.shared)?o[e]=t:s.push([e,t]);let c=this.resolveScans(yv(this.wear,i.surface,i.functions),r.scans),l=s.filter(([e])=>RegExp(`\\b${e}\\b`).test(c));return{def:r,recipe:i,flags:a,defines:o,one:{key:JSON.stringify(l)+c,code:c,flags:l}}}wanted(){let{world:e}=this.level,t=[...e.geos.keys(),...e.far?.keys()??[]],n=(e.movers??[]).flatMap(e=>[...e.geos.keys()]);return[...t.map(e=>[e,{colors:!0}]),...(e.instances??[]).flatMap(({mat:e,lod:t,shadow:n})=>[[e,{instanced:!0}],...t&&n?[[e,{}]]:[]]),...n.map(e=>[e,{mover:!0}])]}*programsAhead(){for(let[e,t]of this.wanted()){let{m:n,d:r}=this.get(e,t);yield n,yield r}yield*Object.values(this.body({}))}plan(){let e=new Map;for(let[t,n]of this.wanted()){let{defines:r,one:i}=this.describe(t,n);if(!ey(i))continue;let a=JSON.stringify([r,/\bdiscard\b/.test(i.code)]),o=e.get(a);o?o.cases.set(i.key,i):e.set(a,{defines:r,cases:new Map([[i.key,i]])})}let t=this.samplers(vv+bv);for(let{defines:n,cases:r}of e.values()){let e=Array.from({length:Math.ceil(r.size/cy)},()=>({cases:[],weight:0,samplers:new Set(t)}));for(let n of[...r.values()].sort((e,t)=>t.code.length-e.code.length)){let r=this.samplers(n.code),i=e.filter(e=>!e.cases.length||e.cases.length<cy&&new Set([...e.samplers,...r]).size<=this.units&&e.cases.every(e=>ty(e,n))).sort((e,t)=>e.weight-t.weight)[0];i||e.push(i={cases:[],weight:0,samplers:new Set(t)}),i.cases.push(n),i.weight+=n.code.length;for(let e of r)i.samplers.add(e)}for(let t of e)this.program(n,t.cases)}}program(e,t){let n={defines:e,fragmentShader:Sv(lv+this.common+vv+function(e){if(e.length===1)return e[0].flags.map(([e,t])=>`#define ${e} ${t}
`).join(``)+e[0].code;let t=new Map,n=e.map(({code:e,flags:n},r)=>{let i=Tv(e);for(let[e,n]of i.uniforms)t.set(e,n);return[...n.map(([e,t])=>`#define ${e} ${t}`),xv(e).replace(/^\s*uniform\s[^;]+;/gm,``).replace(Ev(i.names),e=>`${e}C${r}`),...n.map(([e])=>`#undef ${e}`)].join(`
`)}),r=e.map((t,n)=>`${n?`else `:``}${n<e.length-1?`if (uCase == ${n}) `:``}s = surfaceC${n}();`);return`${[...t.values()].join(`
`)}
${n.join(`
`)}
uniform int uCase;
S surface() {
  S s;
  ${r.join(`
  `)}
  return s;
}
`}(t)+bv),cases:new Map(t.map((e,t)=>[e.key,t]))};for(let r of t)this.programs.set(JSON.stringify(e)+r.key,n);return n}get(e,{colors:t=!1,instanced:n=!1,mover:r=!1}={}){let i=e+(t?`#`:``)+(n?`*`:``)+(r?`@`:``),a=this.cache.get(i);if(a)return a;let{def:o,recipe:s,flags:c,defines:l,one:u}=this.describe(e,{instanced:n,mover:r}),d=this.programs.get(JSON.stringify(l)+u.key)??this.program(l,[u]),f=`CELLS`in c,p=e=>+(e in c),m={...this.base,...o.uniforms,uRough:{value:o.roughness??.8},uMetal:{value:o.metal??0},uLayer:{value:o.layer?this.scans.indexOf(o.layer):0},uTone:{value:o.tone??1.75},uCase:{value:d.cases.get(u.key)},uKind:{value:new J(p(`TWO_SIDED`),p(`BULB`),p(`TRANSMISSION_ONLY`))},uBend:{value:new q(p(`SWAY_STEM`),p(`SWAY`))},uTint:{value:t||r||s.props&&!f?1:0}};s.props&&this.props&&(m.uSetA={value:this.props.A},m.uSetB={value:this.props.B});let h=new fd({name:i,glslVersion:pt,vertexShader:this.vertex,fragmentShader:d.fragmentShader,uniforms:m,defines:d.defines,side:c.TWO_SIDED?2:0,depthFunc:3}),g=s.cutout?{ALPHA:1}:{};s.cutout&&f&&Object.assign(g,{CELLS:1,LEAVES:c.LEAVES});let _={m:h,d:this.depth(i,m,{...l,...g}),recipe:s,def:o,cells:f};return this.cache.set(i,_),_}depth(e,t,n){let r=cv+this.vertex+fv;return new fd({name:`d-`+e,glslVersion:pt,vertexShader:this.vertex,fragmentShader:Sv(lv+fv),uniforms:t,defines:Object.fromEntries(Object.entries(n).filter(([e])=>r.includes(e))),...iy})}body(e){let{surface:t,functions:n,flags:r}=ry.body,i={...this.base,uRough:{value:.8},uMetal:{value:0},...e},a={...r,SKIN:1};return{m:new fd({name:`body`,glslVersion:pt,vertexShader:this.vertex,fragmentShader:Sv(lv+this.common+vv+yv(this.wear,t,n).replace(ay,`0.`)+bv),uniforms:{...i,uKind:{value:new J(1,0,0)}},defines:a,side:2,depthFunc:3}),d:this.depth(`body`,i,a)}}},uy=4,dy=class{m;stops;end;k=0;t=0;durations=[];lines=[];before;constructor(e,t,n){this.m=e,this.stops=t,this.end=n;let{player:r,flashlight:i}=e;this.before={hour:e.hour,timeScale:e.timeScale,flashlight:i.lit,p:r.pos.toArray(),yaw:r.yaw,head:r.pitch},e.timeScale=0}image(e){let{m:t}=this,n=this.stops[this.k],{player:r}=t;this.t===0&&(n.hour!=null&&(t.hour=n.hour),t.flashlight.lit=!!n.flashlight,this.durations=[],t.pacer.measures=[]),this.t+=e;let i=Math.min(1,this.t/uy),a=i*i*(3-2*i),o=(e,t)=>e+(t-e)*a;if(r.pos.set(o(n.from[0],n.to[0]),n.from[1],o(n.from[2],n.to[2])),r.setLook(o(...n.yaw),n.pitch),this.t>.8&&this.durations.push(e),this.t<uy)return!0;let s=this.durations.sort((e,t)=>t-e),c=s.reduce((e,t)=>e+t,0)/s.length,l=[...t.pacer.measures].sort((e,t)=>e-t)[t.pacer.measures.length>>1],u=String(Math.round(1/c)).padStart(4),d=(s[Math.floor(s.length*.01)]*1e3).toFixed(1);if(this.lines.push(`${n.name.padEnd(30)} ${u} fps   99% under ${d} ms${l?`   GPU ${l.toFixed(1)} ms`:``}`),this.t=0,++this.k<this.stops.length)return!0;let f=this.before;return t.flashlight.lit=f.flashlight,t.hour=f.hour,t.timeScale=f.timeScale,r.pos.set(...f.p),r.setLook(f.yaw,f.head),this.end([`${t.level.name}: ${t.image.w}×${t.image.h}`,t.gpuName,``,...this.lines].join(`
`)),!1}},fy=[[1,1,!0,!0],[.86,1,!0,!0],[.75,.8,!0,!0],[.66,.7,!0,!0],[.58,.6,!0,!0],[.5,.5,!0,!0],[.5,.4,!1,!0],[.42,.3,!1,!1]],py=700,my=12,hy=e=>e.sort((e,t)=>e-t)[e.length>>1],gy=class{settings;pacer;auto=!1;light=1;latest=null;_step=0;wanted;intervals=[];elapsed=0;skip=my;windows=0;slow=0;easy=0;failed=-1;constructor(e,t){this.settings=e,this.pacer=t;let{scale:n,reflections:r,air:i}=e;this.wanted={scale:n,reflections:r,air:i}}get step(){return this._step}set step(e){this._step=Math.max(0,Math.min(fy.length-1,e));let[t,n,r,i]=fy[this._step],{settings:a,wanted:o}=this;a.scale=o.scale*t,a.reflections=o.reflections&&r,a.air=o.air&&i,this.light=n,this.skip=my,this.slow=this.easy=0,this.clear()}clear(){this.intervals=[],this.elapsed=0,this.pacer.measures.length=0}tick(e){if(this.skip>0){--this.skip===0&&this.clear();return}if(this.intervals.push(e),this.elapsed+=e,this.elapsed<py||this.intervals.length<8)return;let{measures:t}=this.pacer,n=1e3*this.intervals.length/this.elapsed,r=hy(this.intervals),i=t.length>3?hy([...t]):null;this.latest={fps:n,gpu:i,scale:this.settings.scale,smooth:n>=45},this.clear(),this.auto&&this.adjust(r,i)}adjust(e,t){let n=this.windows++<6,r=e>19&&(t===null||t>11)||(t??0)>15.5,i=Math.max(e,t??0)/15;if(r){if(this.easy=0,++this.slow<(n?1:2))return;this.failed=this._step,this.step+=i>2.6?3:i>1.7?2:1;return}if(this.slow=0,t===null||this._step===0||this._step-1<=this.failed)return;let a=(fy[this._step-1][0]/fy[this._step][0])**2;this.easy=t*a<11?this.easy+1:0,this.easy>(n?0:5)&&this.step--}},_y=Math.PI/180,vy=(e,t)=>[-Math.sin(e)*Math.cos(t),Math.sin(t),Math.cos(e)*Math.cos(t)],yy=class{bearing;phi;dec;rise;constructor({bearing:e=0,latitude:t=48,declination:n=20,moon:r=e+29.5}={}){this.bearing=e,this.phi=t*_y,this.dec=n*_y,this.rise=r*_y}sun(e){let{phi:t,dec:n}=this,r=(e-13)*15*_y,i=Math.sin(t)*Math.sin(n)+Math.cos(t)*Math.cos(n)*Math.cos(r),a=Math.asin(i),o=(i*Math.sin(t)-Math.sin(n))/(Math.cos(a)*Math.cos(t)),s=Math.cos(n)*Math.sin(r)/Math.cos(a);return vy(Math.atan2(s,o)+this.bearing*_y,a)}elevation(e){return Math.asin(this.sun(e)[1])/_y}moon(e){let t=e<12?e+24:e,n=Math.min(1,Math.max(0,(t-21)/8)),r=vy(this.rise,40*_y),i=vy(this.rise+34*_y,24*_y),a=[0,1,2].map(e=>r[e]+(i[e]-r[e])*n),o=Math.hypot(a[0],a[1],a[2]);return a.map(e=>e/o)}};function by(e){let t=e.map(e=>e.attributes.position.count),n=t.reduce((e,t)=>e+t,0),r=e.map((e,n)=>e.index?.count??t[n]),i=new po,a=[];for(let[r,a,o]of[[`position`,3,0],[`normal`,3,0],[`uv`,2,0],[`color`,3,1]]){let s=e.map(e=>e.attributes[r]),c=s.find(e=>e);if(!c)continue;let l=s.every(e=>e&&e.array.constructor===c.array.constructor&&e.itemSize===c.itemSize&&e.normalized===c.normalized),u=0;if(l){let e=new c.array.constructor(n*c.itemSize);for(let t of s)e.set(t.array,u),u+=t.array.length;i.setAttribute(r,new Ca(e,c.itemSize,c.normalized));continue}let d=r===`normal`,f=d?4:a,p=d?new Int16Array(n*4):new Float32Array(n*a);s.forEach((e,n)=>{for(let r=0;r<t[n];r++,u+=f)for(let t=0;t<a;t++){let n=e?e.getComponent(r,t):o;p[u+t]=d?Math.round(Math.max(-1,Math.min(1,n))*32767):n}}),i.setAttribute(r,new Ca(p,f,d))}let o=new(n<65536?Uint16Array:Uint32Array)(r.reduce((e,t)=>e+t,0)),s=0,c=0;return e.forEach((e,n)=>{let i=e.index?.array;for(let e=0;e<r[n];e++)o[s+e]=c+(i?i[e]:e);a.push({start:s,count:r[n]}),s+=r[n],c+=t[n]}),i.setIndex(new Ca(o,1)),{geometry:i,ranges:a}}function xy(e,t,n,r,i=!1){let a=new Map,o=[];for(let{geo:r,it:i,min:s=0,max:c=1e9}of e){let e=r.attributes.position,l=r.index,u=l?l.count:e.count,{radius:d,center:f}=i.geo.boundingSphere,p=new Int32Array(e.count).fill(-1),m={it:i,geo:r,pts:[],tri:new Uint32Array(u),kept:[],zones:[]};for(let e=0;e<u;e++){let t=l?l.getX(e):e;p[t]<0&&(p[t]=m.pts.length,m.pts.push(t)),m.tri[e]=p[t]}let{m:h}=i;for(let e=0;e<h.length;e+=16){let r=Math.sqrt(h[e]**2+h[e+1]**2+h[e+2]**2)*d;if(r<s||r>=c)continue;let i=h[e]*f.x+h[e+4]*f.y+h[e+8]*f.z+h[e+12],o=h[e+2]*f.x+h[e+6]*f.y+h[e+10]*f.z+h[e+14],l=Math.floor(i/t)+`,`+Math.floor(o/n),p=a.get(l);p||a.set(l,p={points:0,corners:0}),p.points+=m.pts.length,p.corners+=u,m.kept.push(e),m.zones.push(p)}o.push(m)}for(let e of a.values()){let t=t=>new Float32Array(r?e.points*t:0);Object.assign(e,{p:new Float32Array(e.points*3),n:t(3),u:t(2),c:t(3),i:new Uint32Array(e.corners)}),e.points=e.corners=0}for(let{it:e,geo:t,pts:n,tri:a,kept:s,zones:c}of o){let o=(e,r)=>{let i=t.attributes[e],a=new Float64Array(n.length*r);for(let e=0;e<n.length;e++)for(let t=0;t<r;t++)a[e*r+t]=i.getComponent(n[e],t);return a},l=o(`position`,3),u=r?o(`normal`,3):null,d=r?o(`uv`,2):null,f=r&&i&&t.attributes.color?o(`color`,3):null,{m:p,c:m}=e;s.forEach((e,t)=>{let r=c[t],{points:i,corners:o}=r,s=p[e]**2+p[e+1]**2+p[e+2]**2,h=p[e+4]**2+p[e+5]**2+p[e+6]**2,g=p[e+8]**2+p[e+9]**2+p[e+10]**2,_=e/16*3;for(let e=0;e<a.length;e++)r.i[o+e]=i+a[e];for(let t=0;t<n.length;t++){let n=(i+t)*3,a=l[t*3],o=l[t*3+1],c=l[t*3+2];if(r.p[n]=p[e]*a+p[e+4]*o+p[e+8]*c+p[e+12],r.p[n+1]=p[e+1]*a+p[e+5]*o+p[e+9]*c+p[e+13],r.p[n+2]=p[e+2]*a+p[e+6]*o+p[e+10]*c+p[e+14],!u||!d)continue;let v=u[t*3]/s,y=u[t*3+1]/h,b=u[t*3+2]/g,x=p[e]*v+p[e+4]*y+p[e+8]*b,S=p[e+1]*v+p[e+5]*y+p[e+9]*b,C=p[e+2]*v+p[e+6]*y+p[e+10]*b,w=1/(Math.sqrt(x*x+S*S+C*C)||1);r.n[n]=x*w,r.n[n+1]=S*w,r.n[n+2]=C*w,r.u[(i+t)*2]=d[t*2],r.u[(i+t)*2+1]=d[t*2+1];for(let e=0;e<3;e++)r.c[n+e]=(f?f[t*3+e]:1)*m[_+e]}r.points+=n.length,r.corners+=a.length})}return[...a.values()].map(e=>{let t=new po,n=(e,n,r)=>t.setAttribute(e,new Ca(n,r));return n(`position`,e.p,3),r&&(n(`normal`,e.n,3),n(`uv`,e.u,2),n(`color`,e.c,3)),t.setIndex(new Ca(e.i,1)),t.computeBoundingSphere(),t})}function Sy(e){let t=e.attributes.position,n=e.attributes.uv,r=e.attributes.color,i=e.index,a=e.boundingSphere,o=a.center,s=[[0,1,0],[1,-.35,0],[-.5,-.35,.87],[-.5,-.35,-.87]].map(([e,n,r])=>{let a=0,s=-1e9;for(let c=0;c<i.count;c++){let l=i.getX(c),u=(t.getX(l)-o.x)*e+(t.getY(l)-o.y)*n+(t.getZ(l)-o.z)*r;u>s&&(s=u,a=l)}return a}),c=[],l=[],u=[],d=[],f=new J;for(let e of s){f.fromBufferAttribute(t,e).sub(o).multiplyScalar(1.18),c.push(f.x+o.x,f.y+o.y,f.z+o.z),f.y+=a.radius*.25*Math.sign(f.y||1),f.normalize(),l.push(f.x,f.y,f.z),u.push(n.getX(e),n.getY(e));for(let t=0;t<3;t++)d.push(r?r.getComponent(e,t):1)}let p=new po;return p.setAttribute(`position`,new Z(c,3)),p.setAttribute(`normal`,new Z(l,3)),p.setAttribute(`uv`,new Z(u,2)),p.setAttribute(`color`,new Z(d,3)),p.setIndex([0,2,1,0,3,2,0,1,3,1,2,3]),p.boundingSphere=a.clone(),p}function Cy(e,t,n,r=3e3){let i=e.attributes.position.array,a=i.length/9;if(e.index||a<r)return[e];let o=Object.keys(e.attributes).map(t=>{let n=e.attributes[t];return{k:t,s:n.itemSize,a:n.array,norm:n.normalized,b:new Uint32Array(n.array.buffer,n.array.byteOffset,n.array instanceof Float32Array?n.array.length:0)}});if(o.some(e=>!(e.a instanceof Float32Array)))return[e];let s=new Map;for(let e=0;e<a;e++){let r=e*9,a=Math.floor((i[r]+i[r+3]+i[r+6])/3/t+512)*1024+Math.floor((i[r+2]+i[r+5]+i[r+8])/3/n+512),o=s.get(a);o||s.set(a,o=[]),o.push(e)}return s.size===1?[e]:[...s.values()].map(e=>{let t=e.length*3,n=1<<Math.ceil(Math.log2(t*1.6)),r=new Int32Array(n).fill(-1),i=new Uint32Array(t),a=new Uint32Array(t),s=0,c=0;for(let t of e)for(let e=0;e<3;e++){let l=t*3+e,u=0x811c9dc5;for(let e of o)for(let t=0;t<e.s;t++)u=Math.imul(u^e.b[l*e.s+t],16777619)^u>>>13;let d=u>>>0&n-1;for(;;d=d+1&n-1){let e=r[d];if(e<0){r[d]=s,i[s]=l,a[c++]=s++;break}let t=i[e],n=!0;for(let e of o){for(let r=0;r<e.s;r++)if(e.b[t*e.s+r]!==e.b[l*e.s+r]){n=!1;break}if(!n)break}if(n){a[c++]=e;break}}}let l=new po;for(let e of o){let t=new Float32Array(s*e.s);for(let n=0;n<s;n++)for(let r=0;r<e.s;r++)t[n*e.s+r]=e.a[i[n]*e.s+r];l.setAttribute(e.k,new Ca(t,e.s,e.norm))}return l.setIndex(new Ca(s<65536?new Uint16Array(a):a,1)),l.computeBoundingSphere(),l})}var wy={glslVersion:pt,transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,side:2},Ty=17,Ey=18,e2=1024,t2=e=>{e.boundingSphere||e.computeBoundingSphere();let t=e.boundingSphere.clone();return t.radius+=.02,t},n2=class{r;reach=null;gl;ext;view=new ic;eye=new J;toView=new X;known=new WeakMap;constructor(e,t){this.r=e,this.gl=e.getContext(),this.ext=e.extensions.get(`WEBGL_multi_draw`),t.onBeforeRender=(e,t,n)=>{this.view.setFromProjectionMatrix(this.toView.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),this.eye.setFromMatrixPosition(n.matrixWorld)}}sees({sphere:e},t,n=0){return!(t&&this.reach&&e.center.distanceTo(this.reach.p)>=this.reach.r)&&!(n&&e.center.distanceTo(this.eye)>=n)&&this.view.intersectsSphere(e)}type(e){return e.index.array.BYTES_PER_ELEMENT===2?this.gl.UNSIGNED_SHORT:this.gl.UNSIGNED_INT}zones(e,t,n=!1){let r=e.map(e=>({sphere:t2(e)})),{geometry:i,ranges:a}=by(e),o=this.type(i),s=i.index.array.BYTES_PER_ELEMENT,c=new Int32Array(a.length),l=new Int32Array(a.length),u=new gs(i,t);i.boundingSphere=r.reduce((e,t)=>e.union(t.sphere),r[0].sphere.clone());let d=0;return u.onBeforeRender=()=>{d=0;let e=-1;a.forEach((t,i)=>{this.sees(r[i],n)&&(t.start===e?c[d-1]+=t.count:(l[d]=t.start*s,c[d++]=t.count),e=t.start+t.count)}),i.setDrawRange(d?l[0]/s:0,d?c[0]:0)},u.onAfterRender=()=>{let{gl:e,ext:t,r:n}=this;if(!(d<2)){if(t)t.multiDrawElementsWEBGL(e.TRIANGLES,c,1,o,l,1,d-1);else for(let t=1;t<d;t++)e.drawElements(e.TRIANGLES,c[t],o,l[t]);for(let e=1;e<d;e++)n.info.render.triangles+=c[e]/3}},u}prepare(e){if(this.known.has(e))return;let{gl:t}=this,n=t.getParameter(t.CURRENT_PROGRAM);t.useProgram(e),t.uniform1i(t.getUniformLocation(e,`tCopies`),Ty),t.uniform1i(t.getUniformLocation(e,`tPicks`),Ey),t.useProgram(n),this.known.set(e,t.getUniformLocation(e,`uDraw`))}number(e,t){this.gl.uniform1i(this.known.get(e),t)}bind(e,t){let{gl:n,r}=this,i=e=>r.properties.get(e).__webglTexture;r.state.bindTexture(n.TEXTURE_2D,i(e),n.TEXTURE0+Ty),r.state.bindTexture(n.TEXTURE_2D,i(t),n.TEXTURE0+Ey)}},r2=class{batching;mesh;ranges;counts;starts;shown;n=0;picks;lists;choose=null;copies;picked;constructor(e,t,n,r,i,a){this.batching=e;let{geometry:o,ranges:s}=by(t),{r:c,gl:l,ext:u}=e,d=r.length/16,f=Math.max(1,Math.ceil(d*4/e2)),p=new Float32Array(e2*f*4);for(let e=0;e<d;e++){let t=e*16;for(let n=0;n<3;n++)for(let i=0;i<4;i++)p[t+n*4+i]=r[e*16+i*4+n];for(let n=0;n<3;n++)p[t+12+n]=i[e*3+n]}this.ranges=s,this.counts=new Int32Array(a),this.starts=new Int32Array(a),this.shown=new Int32Array(a),this.lists=a,this.picks=new Uint32Array(e2*Math.ceil((a+d)/e2)),this.copies=new vs(p,e2,f,E,_),this.picked=new vs(this.picks,e2,this.picks.length/e2,A,g),this.picked.internalFormat=`R32UI`,this.copies.needsUpdate=!0,c.initTexture(this.copies),this.send(),o.setDrawRange(0,0),o.boundingSphere=new no(new J,1e4),this.mesh=new gs(o,n),this.mesh.frustumCulled=!1;let m=e.type(o);this.mesh.onBeforeRender=(t,n,r,i,a)=>{this.choose?.();let o=c.properties.get(a).currentProgram;o&&e.prepare(o.program),e.bind(this.copies,this.picked)},this.mesh.onAfterRender=()=>{let{counts:t,starts:n,shown:r,n:i}=this,a=l.getParameter(l.CURRENT_PROGRAM);if(i){if(e.prepare(a),u)u.multiDrawElementsInstancedWEBGL(l.TRIANGLES,t,0,m,n,0,r,0,i);else for(let o=0;o<i;o++)r[o]&&(e.number(a,o),l.drawElementsInstanced(l.TRIANGLES,t[o],m,n[o],r[o]));for(let e=0;e<i;e++)c.info.render.triangles+=t[e]/3*r[e]}}}piece(e,t,n,r){let{start:i,count:a}=this.ranges[t];this.picks[e]=n,this.counts[e]=a,this.starts[e]=i*this.mesh.geometry.index.array.BYTES_PER_ELEMENT,this.shown[e]=r}send(){this.picked.needsUpdate=!0,this.batching.r.initTexture(this.picked)}};function i2(e,t,n,r,i){let a=[],o=n.reduce((e,t)=>e+t.m.length/16,0),s=new Float32Array(o*16),c=new Float32Array(o*3),l=new X,u=new no,d=0;n.forEach((e,t)=>{let n=new Map;for(let t=0;t<e.m.length/16;t++){let i=Math.floor(e.m[t*16+12]/r[0])+`,`+Math.floor(e.m[t*16+14]/r[1]),a=n.get(i);a||n.set(i,a=[]),a.push(t)}e.geo.boundingSphere||e.geo.computeBoundingSphere();for(let r of n.values()){let n=new no().makeEmpty();a.push({shape:t,first:d,ids:r,sphere:n});for(let t of r){for(let n=0;n<16;n++)s[d*16+n]=e.m[t*16+n];for(let n=0;n<3;n++)c[d*3+n]=e.c[t*3+n];n.union(u.copy(e.geo.boundingSphere).applyMatrix4(l.fromArray(e.m,t*16))),d++}}});let f=new r2(e,n.map(e=>e.geo),t,s,c,a.length);a.forEach((e,t)=>f.piece(t,e.shape,f.lists+e.first,e.ids.length));for(let e=0;e<o;e++)f.picks[f.lists+e]=e;return f.n=a.length,f.send(),f.choose=()=>a.forEach((t,n)=>f.shown[n]=e.sees(t,!0,i)?t.ids.length:0),f}var a2=1.5,o2=[20,5.5,.55],s2=[24,6.5,2.1,.55],c2=940,l2=class{batches=[];p=new J(1e9,0,0);f=new J;n=0;constructor(e,t,n,r,i){let a=new Map;for(let e of t)a.set(e.mat,[...a.get(e.mat)??[],e]);for(let[t,o]of a){let a=o.reduce((e,t)=>e+t.m.length/16,0),s=new Float32Array(a*16),c=new Float32Array(a*3),l=[],u=[],d=0;for(let e of o){let n=e.m.length/16,i=e.geo.boundingSphere,a=i.radius,o=new Map,f=t=>Math.hypot(e.m[t*16],e.m[t*16+1],e.m[t*16+2])*a,p=new Float32Array(n*3),m=i.center.toArray();for(let t=0;t<n;t++)for(let n=0;n<3;n++)p[t*3+n]=e.m[t*16+n]*m[0]+e.m[t*16+4+n]*m[1]+e.m[t*16+8+n]*m[2]+e.m[t*16+12+n];for(let e=0;e<n;e++){let t=Math.floor(p[e*3]/a2)+`,`+Math.floor(p[e*3+2]/a2),n=o.get(t);n||o.set(t,n=[]),n.push(e)}let h=e.threshold??(r(t)?o2:s2),g=d,_={first:g,shape:u.length,r:new Float32Array(n),cells:[],threshold:h,kept:[]};for(let t of o.values()){t.sort((e,t)=>f(t)-f(e));let n={x:0,y:0,z:0,r:0,a:d-g,n:t.length};for(let r of t){for(let t=0;t<16;t++)s[d*16+t]=e.m[r*16+t];for(let t=0;t<3;t++)c[d*3+t]=e.c[r*3+t];_.r[d-g]=f(r),n.x+=p[r*3]/t.length,n.y+=p[r*3+1]/t.length,n.z+=p[r*3+2]/t.length,d++}for(let e of t)n.r=Math.max(n.r,f(e)+Math.hypot(p[e*3]-n.x,p[e*3+1]-n.y,p[e*3+2]-n.z));_.cells.push(n)}let v=[e.geo,...e.lod,...h===s2?[Sy(e.lod[1])]:[]];u.push(...v),_.kept=v.map(()=>[]),l.push(_)}let f=new r2(e,u,n(t),s,c,u.length);this.batches.push({copies:f,kinds:l}),i(f,t)}}update(e,t,n=!1){let r=new J(0,0,-1).applyQuaternion(e.quaternion);if(!n&&this.p.distanceToSquared(e.position)<.09&&r.dot(this.f)>.9925)return;this.p.copy(e.position),this.f.copy(r);let i=t+.2;this.n=0;for(let{copies:e,kinds:t}of this.batches){let{picks:n}=e,a=0,o=e.lists;for(let s of t){for(let e of s.kept)e.length=0;for(let e of s.cells){let t=e.x-this.p.x,n=e.y-this.p.y,a=e.z-this.p.z,o=Math.hypot(t,n,a),c=e.r+.1;if(o>c*1.6&&Math.acos(Math.min(1,(t*r.x+n*r.y+a*r.z)/o))>i+Math.asin(Math.min(1,c/o)))continue;let l=Math.max(.05,o-c)/c2,u=e.a,d=e.a+e.n;for(let e=0;e<s.kept.length&&u<d;e++){let t=s.threshold[e]*l,n=u,r=d;for(;n<r;){let e=n+r>>1;s.r[e]>t?n=e+1:r=e}n>u&&(s.kept[e].push(u,n),u=n)}}s.kept.forEach((t,r)=>{if(!t.length)return;let i=o;for(let e=0;e<t.length;e+=2)for(let r=t[e];r<t[e+1];r++)n[o++]=s.first+r;e.piece(a++,s.shape+r,i,o-i)})}e.n=a,this.n+=o-e.lists,a&&e.send()}}},u2=`
float grime(vec2 p, vec2 l, float k) {
  float g = texture(uNoise, p * .35).g * .5 + texture(uNoise, p * 1.3 + k * 3.).g * .3
    +texture(uNoise, p * vec2(2.7, .25)).a * .2;
  vec2 e = min(l, 1. - l) * vec2(.73, .53);
  float b = exp(-max(min(e.x, e.y), 0.) / .03) * .5 + exp(-max(l.y, 0.) * .53 / .08) * .4;
  return clamp(smoothstep(.55 - k * .4, .86 - k * .3, g + b * .25) * .72 + k * .24 + b * .5 * (.4 + g) + .14, 0.,
    .96);
}

layout(location = 0) out highp vec4 oCol;
in vec3 vW, vN, vC;
in vec2 vUv;
in float vH;
void main() {
  if (uRefl > .5 && vW.y < uClipY) discard;
  vec3 V = normalize(cameraPosition - vW), N = normalize(vN);
  float s = sign(dot(N, V));
  N *= s;
  vec3 I = normalize(vN); // pointing indoors
  vec2 p = abs(I.x) > .6 ? vW.zy : abs(I.z) > .6 ? vW.xy : vW.xz;
  float a = grime(p, vUv, vC.r);
  bool in_ = zone(cameraPosition) > 0;
  float sh = sunVis1(vW + uSunDir * .1);
  vec3 lit = uSunCol * sh * (.16 * pow(sat(dot(-V, uSunDir)), 7.) + .014) + giRaw(vW - I * .7, -N, 1.)
    * .55 + giRaw(vW + I * .45, N, 1.) * .25;
  vec3 R = reflect(-V, N);
  float F = .04 + .96 * pow(1. - max(dot(N, V), 0.), 5.);
  vec3 rf = (in_ ? textureLod(uEnv, R, 2.4).rgb : sky(R)) * F;
  vec3 dc = mix(vec3(.30, .25, .16), vec3(.15, .165, .10), texture(uNoise, p * .21).r)
    * mix(1., .34, smoothstep(.34, .86, a));
  oCol = vec4(lit * dc * a * (in_ ? uOutdoorExposure : 1.) + rf * (1. - a * .6), a);
}
`,d2=(e={})=>`
layout(location = 0) out highp vec4 oCol;
in vec3 vW, vN, vC;
in vec2 vUv;
in float vH;
uniform sampler2D uPlan1;
uniform mat4 uPlanM1;
uniform sampler2DArray uSetA;
uniform vec4 uGlint; // glare of the bulbs, the fires, the sun, reach of the mirror. Round source seen in the wave: d = gap between the reflected ray and the centre, r = radius of the source, w = blur of one pixel. Crisp edge, same total light when the source becomes smaller than the pixel
float glint(float d, float r, float w) {
  return smoothstep(r + w, max(r - w, 0.), d) * min(1., r * r / (.3 * (r + w) * (r + w)));
}
float ball(vec3 R, vec3 c, float r, float w) {
  float t = dot(c, R);
  return t <= 0. ? 0. : glint(length(c - R * t), r, w * t);
}

float shore(vec3 p) {
  ${e.shore??`return 1.;`}
}
float deep(vec3 p) {
  ${e.deep??`return 0.;`}
}
vec3 waterGlints(vec3 R, float wR) {
  ${e.waterGlints??`return vec3(0.);`}
}

void main() {
  if (uRefl > .5) discard;
  vec3 dv = cameraPosition - vW;
  float dist = length(dv);
  vec3 V = dv / dist;
  bool below = V.y < 0.;
  float fp = dist * .0009 / max(abs(V.y), .1);
  bool lake = water(vW) == 2;
  vec3 N = waterN(vW.xz, lake ? .024 : .0135, fp);
  N = normalize(mix(N, vec3(0., 1., 0.), smoothstep(4., lake ? 160. : 40., dist) * (lake ? .85 : .6)));
  float nv = max(dot(N, abs(V.y) < .001 ? vec3(0., 1., 0.) : vec3(V.x, abs(V.y), V.z)), 1e-3);
  float F = .02 + .98 * pow(1. - nv, 5.);
  vec3 R = reflect(-V, N);
  float wR = length(fwidth(R)) * .6 + .0004;
  // mirror: the ray reflected by the wave is followed for a few metres then read back in the flipped image
  vec4 q = uPlanM1 * vec4(vW + vec3(R.x, max(R.y, .02), R.z) * uGlint.w, 1.);
  vec3 r = textureLod(uPlan1, clamp(q.xy / q.w, vec2(.002), vec2(.998)), 0.).rgb;
  vec3 sh = sunShadow(vW, vec3(0., 1., 0.), gl_FragCoord.xy) * bodySun(vW, vec3(0., 1., 0.), gl_FragCoord.xy)
    * sunFilterFine(vW, gl_FragCoord.xy);
  vec3 sp = uSunCol * sh * uGlint.z * glint(length(R - uSunDir), .0105, wR);
  if (uTorchCol.r > 0.) {
    vec3 l = uTorchPos - vW;
    float d2 = dot(l, l);
    sp += uTorchCol * torchCone(dot(-l * inversesqrt(d2), uTorchDir), l * inversesqrt(d2)) * 40. * ball(R, l, .022,
      wR);
  }
  for (int i = 0; i < 8; i++) {
    vec3 pc = uPtC[i];
    if (pc.r <= 0. || uPtP[i].w < 0. || uPtP[i].y < uWaterY) continue;
    float k = ball(R, uPtP[i].xyz - vW, .05, wR);
    if (k > 0.) {
      vec3 l = uPtP[i].xyz - vW;
      float dl = length(l);
      sp += pc * k * uGlint.y * barrier(vW, uPtP[i].xyz) * lampVis1(i, l / dl, dl);
    }
  }
  sp += waterGlints(R, wR);
  sp *= F;
  // film of dust and leaves on the surface
  float f = texture(uNoise, vW.xz * .11 + uTime * .0006).r * .5 + texture(uNoise, vW.xz * .55 + uTime * .001).g * .35
    +texture(uNoise, vW.xz * 2.3).a * .15;
  float film = smoothstep(.53, .74, f) * .34 * (.35 + .65 * smoothstep(.42, .62, texture(uNoise, vW.xz * 7.3).a));
  float sd = lake ? 1. : shore(vW);
  film *= lake ? .25 : 1.;
  vec3 E = giE(vW, vec3(0., 1., 0.), vec3(0., 1., 0.)) + uSunCol * sh * max(uSunDir.y, 0.) / PI;
  vec3 fc = vec3(.13, .115, .07) * E;
  float a = mix(F, 1., film);
  vec3 c = r * F * (1. - film) + (fc * film + sp * (1. - film)) * (lake ? uOutdoorExposure : 1.);
  // the deep lake: offshore, the bottom is no longer visible, only the colour of the water lit by the sky
  if (lake) {
    float pr = deep(vW);
    vec3 base_ = WATER_OPEN * giRaw(vec3(vW.x, uWaterY + .4, vW.z), vec3(0., 1., 0.), 1.) * 1.4 * (1. - F) * uOutdoorExposure;
    c += base_ * pr * (1. - a);
    a = mix(a, 1., pr);
    vec4 bm = vec4(mist(c / uOutdoorExposure / max(a, .02), vW), 1.);
    c = mix(c, bm.rgb * uOutdoorExposure * a, step(.02, a));
  }
  if (below) {
    a = .55;
    c = giE(vW, vec3(0., 1., 0.), vec3(0., 1., 0.)) * .25;
  }
  oCol = vec4(c * sd, a * sd);
}
`,f2=`
layout(location = 0) out highp vec4 oCol;
in vec3 vW;
uniform sampler2D uClouds;
uniform vec3 uNua;
uniform vec4 uNu;
void main() {
  vec3 d = normalize(vW);
  vec3 c = clearSky(d);
  float el = asin(clamp(d.y, 0., 1.)) * 57.29578;
  if (el > .8) {
    vec2 u = vec2(atan(d.z, d.x) * .15915494 - uNu.x + .5 + uTime * uNu.y, sqrt(el / 90.));
    vec2 gx = dFdx(u), gy = dFdy(u);
    gx.x -= round(gx.x);
    gy.x -= round(gy.x);
    vec4 n = textureGrad(uClouds, u, gx, gy);
    float a = n.r * smoothstep(1.2, 6., el) * uNu.z, k = clamp(n.g / max(1. - n.g, .12), 0., 3.) * .62,
      m = max(dot(d, uSunDir), 0.);
    // cloud: ambient sky below, sun above, thin edges that catch fire near the sun
    vec3 am = mix(uSkyHor, uSkyZen, .45) * (.42 + .36 * k) * mix(1., .75, uNight),
      so = uNua * k * (.055 + .05 * pow(m, 3.) + .30 * pow(m, 18.) * (1. - .72 * a) + .9 * pow(m, 160.) * (1. - a));
    c = mix(c, am + so, a);
  }
  oCol = vec4(c * uOutdoorExposure, 0.);
}
`;function p2(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}function m2(e,t,n,r=0){let i=(e,t,n)=>{let i=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,873357470)+Math.imul(r,0x41c64e6d);return(((i=Math.imul(i^i>>>13,0x4bf19f61))^i>>>16)>>>0)/4294967296},a=Math.floor(e),o=Math.floor(t),s=Math.floor(n),c=e=>e*e*(3-2*e),l=c(e-a),u=c(t-o),d=c(n-s),f=(e,t,n)=>e+(t-e)*n;return f(f(f(i(a,o,s),i(a+1,o,s),l),f(i(a,o+1,s),i(a+1,o+1,s),l),u),f(f(i(a,o,s+1),i(a+1,o,s+1),l),f(i(a,o+1,s+1),i(a+1,o+1,s+1),l),u),d)*2-1}var h2=`
varying vec3 vL;
varying float vA;
void main() {
  vec3 b = vec3(13., 6., 13.);
  vec3 s = position * b + vec3(uTime * .05 + sin(uTime * .31 + position.y * 40.) * .12,
    -uTime * .022 + sin(uTime * .23 + position.x * 50.) * .1, uTime * .03);
  vec3 p = cameraPosition + mod(s - cameraPosition, b) - b * .5;
  vec4 v = viewMatrix * vec4(p, 1.);
  float d = -v.z;
  vL = uSunCol * sunFilter(p, .02) * sunVis1(p) * .055
    * (.3 + pow(max(dot(normalize(p - cameraPosition), uSunDir), 0.), 3.) * 2.2);
  if (uTorchCol.r > 0.) {
    vec3 l = uTorchPos - p;
    float d2 = dot(l, l);
    l *= inversesqrt(d2);
    vL += uTorchCol * torchCone(dot(-l, uTorchDir), l) / (d2 + .5) * .05;
  }
  vL += giRaw(p, vec3(0., 1., 0.), 1.) * .03;
  gl_Position = projectionMatrix * v;
  float sz = uRes.y * (.0011 + .0019 * fract(position.x * 91.)) / max(d, .25);
  gl_PointSize = clamp(sz, 1., 9.);
  vA = clamp(sz, 0., 1.) * smoothstep(.2, .6, d) * (zone(p) == 0 ? .25 : 1.);
  if (d < .05) gl_Position = vec4(9., 9., 9., 1.);
}
`,g2=`
precision highp float;
layout(location = 0) out highp vec4 oCol;
in vec3 vL;
in float vA;
uniform float uRefl;
void main() {
  if (uRefl > .5) discard;
  float a = smoothstep(.5, .1, length(gl_PointCoord - .5)) * vA;
  oCol = vec4(vL * a, 0.);
}
`;function _2(e,t,n=2600){let r=new po;r.setAttribute(`position`,new Ca(Float32Array.from({length:n*3},p2(7)),3));let i=new fc(r,new dd({...wy,name:`dust`,uniforms:e,vertexShader:t+h2,fragmentShader:g2}));return i.frustumCulled=!1,i.renderOrder=12,i}var v2=class{piece;batches;middle;notify;matrix=new X;constructor(e,t,n,r){this.piece=e,this.batches=t,this.middle=n,this.notify=r}get center(){return this.middle.clone().applyMatrix4(this.matrix)}place(e){this.matrix.copy(e);for(let{o:t,e:n}of this.batches)t.setMatrixAt(0,e),t.instanceMatrix.needsUpdate=!0,n.center.copy(this.center);this.notify(this)}get box(){let{box:e}=this.piece;if(!e)return null;let t=new ia(new J().fromArray(e.min),new J().fromArray(e.max));return t.applyMatrix4(this.matrix),{min:t.min.toArray(),max:t.max.toArray()}}},y2=(e,t,n,r)=>e.setAttribute(t,new Z(n,r)),b2=12,x2=6.5,S2=class{compiler;scene=new gi;draws=[];movers=new Map;crowd;batching;panes=null;transparents=[];dome;cutouts;constructor(e,t,n,r,i,a,o,s){this.compiler=e,this.scene.matrixWorldAutoUpdate=!1,this.batching=new n2(s,this.scene);let c=(e,t)=>{this.scene.add(e);let n={o:e,nearest:0,shadow:!1,center:new J,...t};return this.draws.push(n),n},l=(t,n)=>{for(let[r,i]of t){let{m:t,d:a,def:o}=e.get(r,{colors:!0});n?c(new gs(i,t),{m:t,d:a,far:n}):c(this.batching.zones(Cy(i,12,9.75),t),{m:t,d:a,shadow:o.shadow!==!1})}};l(n.geos,!1),this.crowd=this.repeat(n.instances??[],c);for(let t of n.movers??[]){let n=new ia,r=[...t.geos].map(([r,i])=>{let{m:a,d:o}=e.get(r,{mover:!0}),s=new ec(i,a,1);return s.setMatrixAt(0,new X),s.frustumCulled=!1,i.boundingBox||i.computeBoundingBox(),n.union(i.boundingBox),{o:s,e:c(s,{m:a,d:o,shadow:t.shadow!==!1})}});this.movers.set(t.name,new v2(t,r,n.getCenter(new J),o));for(let{e}of r)n.getCenter(e.center)}n.decals?.items.length&&this.stick(n.decals.items,c),n.panes?.length&&(this.panes=this.glaze(n.panes,r,i)),t.water&&this.addWater(t,r,i);for(let{o:e,m:t,d:a}of n.meshes?.({uniforms:r,common:i})??[])c(e,{m:t,d:a,far:!0});n.far&&l(n.far,!0);let u=_2(r,i);this.scene.add(u),this.transparents.push(u),this.dome=new gs(new Tu(50,4),new dd({name:`sky`,glslVersion:pt,vertexShader:gv,fragmentShader:i+f2,uniforms:{...r,...a},side:1,depthWrite:!1,depthFunc:3})),this.dome.frustumCulled=!1,this.dome.renderOrder=6,this.scene.add(this.dome),this.cutouts=[...e.cache.values()].filter(e=>e.recipe.cutout).map(e=>e.m)}repeat(e,t){let{compiler:n,batching:r}=this,i=[],a={},o={},s=(e,n,i,a)=>{if(!e.length)return;let o=a===`shadow`;t(r.zones(e,n,o),{m:n,d:i,nearest:1e9,shadow:o,role:a})};for(let t of e){if(!t.lod||!t.shadow||n.get(t.mat).def.reflection===!1)continue;let{recipe:e}=n.get(t.mat),[r,s]=t.lod;e.cutout?(a[t.mat]??=[]).push({geo:t.geo,it:t}):t.threshold?i.push({geo:r,it:t}):i.push({geo:r,it:t,min:.05},{geo:s,it:t,min:.014,max:.05});let c=t.threshold?.25:.11;(o[t.mat]??=[]).push({geo:r,it:t,min:c},{geo:s,it:t,min:.05,max:c})}s(xy(i,b2,x2,!1),n.shape,n.shape,`shadow`);for(let[e,t]of Object.entries(a)){let{m:r,d:i}=n.get(e);s(xy(t,b2,x2,!0,!0),r,i,`shadow`)}for(let[e,t]of Object.entries(o)){let r=!!n.get(e).recipe.props,{m:i,d:a}=n.get(e,{colors:!r});s(xy(t,b2/2,x2,!0,r),i,a,`reflection`)}let c=new l2(r,e.filter(e=>e.lod),e=>n.get(e,{instanced:!0}).m,e=>n.get(e,{instanced:!0}).cells,(e,r)=>{let{m:i,d:a}=n.get(r,{instanced:!0});t(e.mesh,{m:i,d:a,nearest:1e9,empty:()=>!e.n})}),l=new Map;for(let t of e){if(t.lod)continue;let e=[t.mat,t.shadow,t.near??0].join();l.set(e,[...l.get(e)??[],t])}for(let e of l.values()){let{mat:i,shadow:a,near:o=0}=e[0],{m:s,d:c}=n.get(i,{instanced:!0});t(i2(r,s,e,[b2,x2],o&&o+7).mesh,{m:s,d:c,nearest:o,shadow:a})}return c}stick(e,t){let n=[],r=[],i=[],a=[],o=new J;for(let{position:t,rotation:s=[0,0,0],size:c,rect:l=[0,0,1,1],on:u=`plaster`}of e){let e=new mr(...s),d=new J(0,0,1).applyEuler(e),f={plaster:0,tiles:.3,panel:1}[u];for(let[s,u]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])o.set((s-.5)*c[0],(u-.5)*c[1],0).applyEuler(e),n.push(o.x+t[0]+d.x*.003,o.y+t[1]+d.y*.003,o.z+t[2]+d.z*.003),r.push(d.x,d.y,d.z),i.push(l[0]+s*l[2],l[1]+u*l[3]),a.push(f,f,f)}let s=new po;y2(s,`position`,n,3),y2(s,`normal`,r,3),y2(s,`uv`,i,2),y2(s,`color`,a,3);let{m:c}=this.compiler.get(oy,{colors:!0});Object.assign(c,{...wy,side:0,blendSrc:204,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});let l=new gs(s,c);l.frustumCulled=!1,l.renderOrder=5,t(l,{m:c,d:null})}glaze(e,t,n){let r=[],i=[],a=[];for(let t of e)for(let e=0;e<t.v.length;e+=3)r.push(t.v[e],t.v[e+1],t.v[e+2]),i.push(...t.n??[1,0,0]),a.push(t.k,t.k,t.k);let o=new po;return y2(o,`position`,r,3),y2(o,`color`,a,3),y2(o,`normal`,i,3),y2(o,`uv`,e.flatMap(e=>e.uv),2),this.transparent(o,`pane`,n+u2,{...t,uTint:{value:1}},{},10)}addWater({water:e,glsl:t},n,r){let i=e.sheets.flatMap(([t,n,r,i])=>[t,i,r,i,r,n,t,i,r,n,t,n].flatMap((t,n,r)=>n%2?[]:[t,e.y,r[n+1]])),a=new po;y2(a,`position`,i,3),y2(a,`normal`,i.map((e,t)=>+(t%3==1)),3),y2(a,`uv`,new Float32Array(i.length/3*2),2),this.transparent(a,`water`,r+d2(t),n,{WATER_SHEET:1},11)}transparent(e,t,n,r,i,a){let o=new gs(e,new dd({...wy,name:t,vertexShader:uv(),fragmentShader:n,uniforms:r,defines:i}));return o.frustumCulled=!1,o.renderOrder=a,this.scene.add(o),this.transparents.push(o),o}addBody(e,t,n,r){e.frustumCulled=!1,this.scene.add(e),this.draws.push({o:e,m:t,d:n,nearest:0,shadow:!1,center:new J,...r})}depth(e){for(let t of this.draws)t.o.material=e?t.d??t.m:t.m}show(e,t,n){for(let t of this.draws)t.o.visible=!t.empty?.()&&e(t);for(let e of this.transparents)e.visible=t===!0;t===`panes`&&this.panes&&(this.panes.visible=!0),this.dome.visible=n}paint(e,t){for(let e of this.cutouts)e.depthWrite=!1;e.render(this.scene,t);for(let e of this.cutouts)e.depthWrite=!0}},C2=new gs(new ed(2,2));C2.frustumCulled=!1;var w2=new _f(-1,1,1,-1,0,1),T2=new gi;T2.add(C2);function E2(e,t,n,r=0,i=0){C2.material=t,e.setRenderTarget(n,r,i),e.render(T2,w2)}var e4=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0., 1.);
}
`,t4=`
precision highp float;
varying vec2 vUv;
vec2 hh(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1. + 2. * fract(sin(p) * 43758.5453);
}
float h1(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}
float gn(vec2 p, float per, float s) {
  vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6. - 15.) + 10.);
#define G(o) dot(hh(mod(i+o,per)+s),f-o)
  return mix(mix(G(vec2(0.)), G(vec2(1., 0.)), u.x), mix(G(vec2(0., 1.)), G(vec2(1.)), u.x), u.y);
}
float fbm(vec2 p, float per, float s, int o) {
  float a = .5, r = 0.;
  p *= per;
  for (int i = 0; i < 8; i++) {
    if (i >= o) break;
    r += a * gn(p, per, s + float(i) * 3.1);
    p *= 2.;
    per *= 2.;
    a *= .52;
  }
  return r;
}
vec3 vor(vec2 p, float per, float s) {
  p *= per;
  vec2 i = floor(p), f = fract(p);
  float a = 9., b = 9., id = 0.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(x, y), c = mod(i + g, per) + s, o = .5 + .45 * hh(c);
    float d = length(g + o - f);
    if (d < a) {
      b = a;
      a = d;
      id = h1(c);
    } else if (d < b) b = d;
  }
  return vec3(a, b - a, id);
}
float sat(float x) {
  return clamp(x, 0., 1.);
}

void main() {
  vec2 u = vUv;
  float a = fbm(u, 4., 101., 7), b = fbm(u, 8., 113., 7), c = fbm(u, 6., 127., 6), d = fbm(u, 40., 131., 3);
  gl_FragColor = clamp(.5 + vec4(a * 1.45, b * 1.5, c * 1.5, d * 1.7), 0., 1.);
}
`,n4=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tC, tN, tH;
uniform float uPass;
uniform vec3 uFill; // share of the side of each texture that its image covers
uniform float uTexel;
// images come first row on top, and may be smaller than the layer: turning and scaling them here costs nothing,
// whereas the browser does it on the main thread
vec2 at(float k) {
  return min(vec2(vUv.x, 1. - vUv.y) * k, k - .5 * uTexel);
}
void main() {
  vec3 h = texture2D(tH, at(uFill.z)).rgb;
  gl_FragColor = uPass < .5 ? vec4(texture2D(tC, at(uFill.x)).rgb, h.r) : vec4(texture2D(tN, at(uFill.y)).rgb, h.g);
}
`,r4=async(e,t)=>{let n=await h0(e,t),r=new DataView(n).getUint32(0,!0);return{d:n,o:4+r,h:JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,r)))}},i4={colorSpaceConversion:`none`,premultiplyAlpha:`none`},a4=({d:e,o:t,h:n},r)=>{let[i,a]=n[r];return createImageBitmap(new Blob([new Uint8Array(e,t+i,a)],{type:`image/avif`}),i4)},o4=async(e,t,n)=>{let r=new wn(await a4(e,t));return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=r.magFilter=c,n&&(r.colorSpace=lt),r.needsUpdate=!0,r},s4=512,c4=()=>new Promise(e=>setTimeout(e,16));function l4(e,t,n,r,i){let a={type:d,minFilter:u,magFilter:c,generateMipmaps:!1,depthBuffer:!1,wrapS:Ec,wrapT:Ec,anisotropy:Math.min(16,e.capabilities.getMaxAnisotropy())},o=new nr(t,t,n,{...a,colorSpace:lt}),s=new nr(t,t,n,a),l=new dd({vertexShader:e4,fragmentShader:n4,uniforms:{tC:{value:null},tN:{value:null},tH:{value:null},uPass:{value:0},uFill:{value:new J(1,1,1)},uTexel:{value:1/t}},depthTest:!1,depthWrite:!1}),f=0,p=async t=>{let[n,i]=await r(t),a=await Promise.all([o4(n,i+`c`,!0),o4(n,i+`n`,!1),o4(n,i+`h`,!1)]);[`tC`,`tN`,`tH`].forEach((e,t)=>l.uniforms[e].value=a[t]);for(let[n,r]of[o,s].entries())l.uniforms.uPass.value=n,E2(e,l,r,t);for(let e of a)e.dispose(),e.image.close()},m=t=>{let n=e.getContext();e.state.bindTexture(n.TEXTURE_2D_ARRAY,e.properties.get(t).__webglTexture),n.generateMipmap(n.TEXTURE_2D_ARRAY),e.state.reset(),e.setRenderTarget(null)},h=async()=>{for(let e=f++;e<n;e=f++)await p(e)};return{A:o.texture,B:s.texture,ready:Promise.all([h(),h(),h(),h()]).then(()=>{m(o.texture),m(s.texture)}),refine:i&&(t=>u4(e,[o,s],l,i,t))}}async function u4(e,t,n,r,i){let a=e.getContext(),{width:o,depth:s}=t[0],c=t=>e.properties.get(t).__webglTexture,l=t=>{let n=new er(o,o,{type:d,depthBuffer:!1,...t});return e.initRenderTarget(n),n},f=[lt,``,``].map(e=>l({colorSpace:e})),p=t.map(e=>l({colorSpace:e.texture.colorSpace,generateMipmaps:!0,minFilter:u})),m=a.createFramebuffer(),h=Math.log2(o)+1,g=async e=>{let[t,n]=await r(e);return Promise.all([`c`,`n`,`h`].map(async e=>{let r=await a4(t,n+e);return r.width>o?createImageBitmap(r,{...i4,resizeWidth:o,resizeHeight:o}):r}))},_=async(t,n)=>{for(let r=0;r<t.height&&i();r+=s4){let o=await createImageBitmap(t,0,r,t.width,Math.min(s4,t.height-r),i4);if(await c4(),!i())return;e.state.activeTexture(a.TEXTURE0),e.state.bindTexture(a.TEXTURE_2D,c(n));for(let e of[a.UNPACK_FLIP_Y_WEBGL,a.UNPACK_PREMULTIPLY_ALPHA_WEBGL])a.pixelStorei(e,!1);a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.NONE),a.texSubImage2D(a.TEXTURE_2D,0,0,r,a.RGBA,a.UNSIGNED_BYTE,o),o.close()}t.close()},v=g(0);for(let r=0;r<s&&i();r++){let l=await v;r+1<s&&(v=g(r+1)).catch(()=>{});let u=l.map(e=>e.width/o);for(let[e,t]of l.entries())await _(t,f[e].texture);for(let[s,l]of t.entries()){if(await c4(),!i())return;[`tC`,`tN`,`tH`].forEach((e,t)=>n.uniforms[e].value=f[t].texture),n.uniforms.uPass.value=s,n.uniforms.uFill.value.fromArray(u),E2(e,n,p[s]),e.setRenderTarget(null),e.state.activeTexture(a.TEXTURE0),e.state.bindTexture(a.TEXTURE_2D_ARRAY,c(l.texture)),a.bindFramebuffer(a.READ_FRAMEBUFFER,m);for(let e=0;e<h;e++){let t=o>>e;a.framebufferTexture2D(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,c(p[s].texture),e),a.copyTexSubImage3D(a.TEXTURE_2D_ARRAY,e,0,0,r,0,0,t,t)}a.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.state.reset()}}if(i()){a.deleteFramebuffer(m);for(let e of[...f,...p])e.dispose()}}var d4=(e,t,n,r)=>l4(e,t,n.length,async e=>[await r4(n[e]),``],r&&(async e=>[await r4(r[e],`low`),``]));function f4(e,t,n,r,i){let a=e=>String(e).padStart(2,`0`),o=Array.from({length:Math.ceil(n/6)},(e,t)=>r4(r(t))),s=null;return l4(e,t,n,async e=>[await o[Math.floor(e/6)],a(e)],i&&(async e=>{let t=Math.floor(e/6);return s?.[0]!==t&&(s=[t,r4(i(t),`low`)]),[await s[1],a(e)]}))}var p4=`
vec2 octUv(vec3 d) {
  d /= abs(d.x) + abs(d.y) + abs(d.z);
  vec2 o = d.y >= 0. ? d.xz : (1. - abs(d.zx)) * vec2(d.x >= 0. ? 1. : -1., d.z >= 0. ? 1. : -1.);
  return o * .5 + .5;
}
vec3 octDir(vec2 u) {
  u = u * 2. - 1.;
  vec3 d = vec3(u.x, 1. - abs(u.x) - abs(u.y), u.y);
  if (d.y < 0.) d.xz = (1. - abs(d.zx)) * vec2(d.x >= 0. ? 1. : -1., d.z >= 0. ? 1. : -1.);
  return normalize(d);
}
`,m4=`
${p4}
vec4 lampSquare(int i) {
  return i < 2 ? vec4(.5 + .25 * float(i), .5, .25, .5)
    : vec4(.5 + .125 * float((i - 2) & 3), .25 * float((i - 2) >> 2), .125, .25);
}
// distance to the first obstacle in direction d. e: exact direction of the texel read
float lampHit(int i, vec3 d, out vec3 e) {
  vec4 q = lampSquare(i);
  float n = float(textureSize(uTorchSh, 0).y) * q.w;
  vec2 u = (min(floor(octUv(d) * n), n - 1.) + .5) / n;
  e = octDir(u);
  return textureLod(uTorchSh, u * q.zw + q.xy, 0.).r * uPtP[i].w;
}
// share of light i that reaches a surface. l: towards the light, dl: its distance, n: normal of the surface.
// the surface is a plane: the distance where each ray meets it is known, so it never shades itself, even in raking light
float lampVis(int i, vec3 l, float dl, vec3 n, vec2 px) {
  if (uPtP[i].w < 0.) return 1.;
  vec3 d = -l, t = normalize(abs(d.y) < .9 ? cross(d, vec3(0., 1., 0.)) : cross(d, vec3(1., 0., 0.))), u = cross(d, t), e;
  float h = dot(n, d) * dl, a = ign(px + 53.) * 6.2831853, b = 0., c = 0.;
#define PLANE min(dl, h * dot(n, e) > 1e-6 ? h / dot(n, e) : dl) * .992 - .01
  for (int k = 0; k < 4; k++) {
    float f = a + float(k) * 2.399963, r = sqrt((float(k) + .5) / 4.) * .035;
    float s = lampHit(i, d + (t * cos(f) + u * sin(f)) * r, e);
    if (s < PLANE) {
      b += s;
      c += 1.;
    }
  }
  if (c < .5) return 1.;
  b /= c;
  // a flame or a bulb about 1 cm in radius: sharp at contact, softer with distance
  float w = clamp(.011 * (dl - b) / max(dl * b, .01), i < 2 ? .0025 : .005, .05), v = 0.;
  for (int k = 0; k < 8; k++) {
    float f = a + 1.1 + float(k) * 2.399963, r = sqrt((float(k) + .5) / 8.) * w;
    float s = lampHit(i, d + (t * cos(f) + u * sin(f)) * r, e);
    v += step(PLANE, s);
  }
#undef PLANE
  return v / 8.;
}
// one reading, for the indirect light and the glints
float lampVis1(int i, vec3 l, float dl) {
  vec3 e;
  return uPtP[i].w < 0. ? 1. : step(dl * .985 - .04, lampHit(i, -l, e));
}
`,h4=`
precision highp float;
precision highp sampler2D;
varying vec2 vUv;
uniform sampler2D tFaces;
uniform mat4 uFaces[6];
uniform vec4 uP; // near, far, side of a face in texels
${p4}
float at(ivec2 o, ivec2 c) {
  return texelFetch(tFaces, o + clamp(c, ivec2(0), ivec2(int(uP.z) - 1)), 0).r;
}
void main() {
  vec3 d = octDir(vUv), a = abs(d);
  int f = a.x >= a.y && a.x >= a.z ? (d.x > 0. ? 0 : 1) : a.y >= a.z ? (d.y > 0. ? 2 : 3) : (d.z > 0. ? 4 : 5);
  vec4 q = uFaces[f] * vec4(d, 1.);
  vec2 s = (q.xy / q.w * .5 + .5) * uP.z - .5, w = fract(s);
  ivec2 o = ivec2(f % 3, f / 3) * int(uP.z), c = ivec2(floor(s));
  // depth is linear across a plane on screen: blending four texels gives its exact distance
  float z = mix(mix(at(o, c), at(o, c + ivec2(1, 0)), w.x), mix(at(o, c + ivec2(0, 1)), at(o, c + 1), w.x), w.y);
  float t = uP.x * uP.y / (uP.y - z * (uP.y - uP.x)) / max(a.x, max(a.y, a.z));
  gl_FragDepth = z >= 1. ? 1. : min(t / uP.y, 1.);
  gl_FragColor = vec4(0.);
}
`,g4=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(e=>new J(...e)),_4=class{r;map;G;side;clearance=new Float32Array(8).fill(.03);done=Array(8).fill(null);faces;cam=new gf(90,1,.03,10);resolve;constructor(e,t,n,r){this.r=e,this.map=t,this.G=n,this.side=r;let i=r*3,o=r*2;this.faces=new er(i,o,{format:k,type:d,minFilter:a,magFilter:a}),this.faces.depthTexture=new gc(i,o,_),this.resolve=new dd({name:`lamp shadows`,vertexShader:e4,fragmentShader:h4,uniforms:{tFaces:{value:this.faces.depthTexture},uFaces:{value:g4.map(()=>new X)},uP:{value:new Tn}},depthFunc:1,colorWrite:!1})}invalidate(e){this.done=this.done.map(t=>t&&e&&t.at.distanceTo(e)>t.range+2?t:null)}update(e,t=!1){let n=this.G.uPtP.value,r=this.G.uPtC.value;for(let i=0;i<8;i++){let{x:a,y:o,z:s,w:c}=n[i],l=this.done[i],u=this.clearance[i];if(r[i].x<=0||c<=0)continue;let d=new J(a,o,s);if(!(l&&l.range===c&&l.clearance===u&&l.at.distanceTo(d)<.02)&&(this.render(e,i,this.done[i]={at:d,range:c,clearance:u}),!t))return}}render(e,t,{at:n,range:r,clearance:i}){let{r:a,cam:o,faces:s,map:c,resolve:l,G:u}=this,d=t<2?this.side:this.side/2,f=(e,t,n,r,i)=>{e.scissorTest=!0,e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i),a.setRenderTarget(e)};o.near=i,o.far=r,o.updateProjectionMatrix(),u.uRefl.value=0,e.depth(!0),e.show(e=>e.shadow&&!!e.d&&!e.far,!1,!1),g4.forEach((t,r)=>{o.position.copy(n),o.up.set(0,+!t.y,+!!t.y),o.lookAt(t.clone().add(n)),o.updateMatrixWorld(!0),l.uniforms.uFaces.value[r].copy(o.matrixWorldInverse).setPosition(0,0,0).premultiply(o.projectionMatrix),f(s,r%3*d,Math.floor(r/3)*d,d,d),a.clear(),a.render(e.scene,o)}),e.depth(!1),l.uniforms.uP.value.set(i,r,d,0);let p=c.width/8,{viewport:m,scissor:h}=c,g=[m.clone(),h.clone()];t<2?f(c,(4+2*t)*p,c.height/2,2*p,c.height/2):f(c,(4+(t-2&3))*p,(t-2>>2)*(c.height/4),p,c.height/4),E2(a,l,c),m.copy(g[0]),h.copy(g[1])}};function v4(e={},t={}){return`
precision highp float;
precision highp sampler3D;
precision highp sampler2DArray;
#define PI 3.14159265
uniform float uTime, uFrame, uRefl, uClipY, uWaterY, uWet;
uniform vec2 uRes;
uniform vec3 uSunDir, uSunCol, uSkyZen, uSkyHor, uMoonDir;
uniform float uNight;
uniform sampler2D uShadow, uShadowS;
uniform mat4 uShadowM;
uniform vec3 uShadowInfo; // size m, depth m, texel
uniform sampler3D uGI0, uGI1, uGI2;
uniform vec3 uGIMin, uGISpan, uGIScale;
uniform samplerCube uEnv;
uniform vec3 uEnvPos;
uniform vec3 uTorchPos, uTorchDir, uTorchCol, uBouncePos, uBounceCol, uBounceN;
uniform sampler2D uTorchSh;
uniform mat4 uTorchM;
uniform vec4 uCaps[32];
uniform float uCapN;
uniform vec4 uRip[8];
uniform sampler2D uNoise;
uniform vec4 uPtP[8];
uniform vec3 uPtC[8];
uniform float uBulb;
// fires and lanterns: position + range (negative: no halo in the air and no body shadow), colour; glare of the bulbs
float sat(float x) {
  return clamp(x, 0., 1.);
}
vec3 sat(vec3 x) {
  return clamp(x, 0., 1.);
}
float lum(vec3 c) {
  return dot(c, vec3(.2126, .7152, .0722));
}
float ign(vec2 p) {
  p += 5.588238 * mod(uFrame, 64.);
  return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715))));
}
vec4 h42(vec2 p) {
  vec4 q = fract(p.xyxy * vec4(.1031, .1030, .0973, .1099));
  q += dot(q, q.wzxy + 33.33);
  return fract((q.xxyz + q.yzzw) * q.zywx);
}
float h12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * .1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

// ---- SH1 probes: returns E/pi ----
vec3 giRaw(vec3 p, vec3 n, float sharp) {
  vec3 q = clamp((p - uGIMin) * uGIScale + uGISpan, uGISpan, 1. - uGISpan);
  vec4 a[3];
  a[0] = textureLod(uGI0, q, 0.);
  a[1] = textureLod(uGI1, q, 0.);
  a[2] = textureLod(uGI2, q, 0.);
  vec3 r;
  for (int i = 0; i < 3; i++) {
    float c0 = max(a[i].x, 1e-6);
    vec3 c1 = a[i].yzw;
    float l = length(c1);
    float k = min(l / c0 * sharp, .98);
    vec3 d = c1 / max(l, 1e-6);
    float u = max(.5 + .5 * dot(d, n), 1e-5), pw = 1. + 2. * k, aa = (1. - k) / (1. + k);
    r[i] = c0 * (aa + (1. - aa) * (pw + 1.) * pow(u, pw));
  }
  return r;
}
// ---- level: what the game says about the place (see Hooks in level.ts) ----
uniform float uOutdoorExposure; // exposure of the outdoors seen from inside, like a photographer recovering the windows (1: no correction)
${av(e,t)}
// careful read for surfaces: only clear probes count, and above all those in front of the surface
uniform highp usampler3D uGIP;
uniform float uGIK;
struct Gi {
  vec3 a;
  mat3 b;
};
vec4 gi8(uint v) {
  return (vec4(uvec4(v) >> uvec4(0u, 8u, 16u, 24u) & 255u) - 128.) / 127.;
}
Gi giGet(vec3 p, vec3 n) {
  {
    vec3 q = (p - uGIMin) * uGIScale, e = max(-q, q - 1.) / uGIScale;
    float far = max(max(e.x, e.y), e.z);
    if (far > .6 && nook(p) <= 0.) {
      Gi s;
      vec3 h = mix(uSkyZen, uSkyHor, .45), u = h * .72, b = h * .12 + uSunCol * max(uSunDir.y, 0.) * .016;
      s.a = (u + b) * .5;
      vec3 w = (u - b) * .25;
      s.b = mat3(vec3(0., w.r, 0.), vec3(0., w.g, 0.), vec3(0., w.b, 0.));
      return s;
    }
  }
  ivec3 sz = textureSize(uGIP, 0);
  vec3 P = p + n * .3;
  float cell = 1. / (uGIScale.x * float(sz.x));
  vec3 g = clamp((P - uGIMin) / cell, vec3(0.), vec3(sz) - 1.001), b = floor(g), f = g - b, o = p + n * .05;
  Gi r;
  r.a = vec3(0.);
  r.b = mat3(0.);
  float sw = 0., ps = opening(o);
  int zo = zone(o);
  for (int c = 0; c < 8; c++) {
    vec3 e = vec3(float(c & 1), float(c >> 1 & 1), float(c >> 2 & 1)), k = mix(1. - f, f, e);
    float w = k.x * k.y * k.z;
    if (w < .001) continue;
    uvec4 t = texelFetch(uGIP, ivec3(b + e), 0);
    if ((t.w >> 8 & 1u) == 0u) continue;
    vec3 d = uGIMin + (b + e) * cell - o;
    if (zone(d + o) != zo) {
      w *= ps;
      if (w < .001) continue;
    }
    float s = dot(d, n) * inversesqrt(dot(d, d) + 1e-6) * .5 + .5;
    w *= s * s + .02;
    vec3 a = vec3(uvec3(t.x) >> uvec3(0u, 9u, 18u) & 511u) * exp2(float(t.x >> 27u) - 24.);
    vec4 y = gi8(t.y), z = gi8(t.z);
    r.a += a * w;
    r.b += mat3(y.xyz * a.r, vec3(y.w, z.xy) * a.g, vec3(z.zw, (float(t.w & 255u) - 128.) / 127.) * a.b) * w;
    sw += w;
  }
  if (sw > 1e-6) {
    r.a /= sw;
    r.b *= 1. / sw;
  } else {
    vec3 q = clamp((P - uGIMin) * uGIScale + uGISpan, uGISpan, 1. - uGISpan);
    vec4 A = textureLod(uGI0, q, 0.), B = textureLod(uGI1, q, 0.), C = textureLod(uGI2, q, 0.);
    r.a = vec3(A.x, B.x, C.x);
    r.b = mat3(A.yzw, B.yzw, C.yzw);
  }
  float ql = nook(p);
  if (ql > 0.) {
    ql = exp2(-1.1 * ql);
    r.a *= ql;
    r.b *= ql;
  }
  return r;
}
// light received in direction n: linear and exact for wide light, tightened for concentrated light
vec3 giEval(Gi g, vec3 n) {
  vec3 r;
  for (int i = 0; i < 3; i++) {
    float c0 = max(g.a[i], 1e-6);
    vec3 c1 = g.b[i];
    float l = length(c1), k = min(l / c0, .98), dt = dot(c1, n), u = max(.5 + .5 * dt / max(l, 1e-6), 1e-5),
      pw = 1. + 2. * k, aa = (1. - k) / (1. + k);
    r[i] = mix(max(c0 + 2. * dt, 0.), c0 * (aa + (1. - aa) * (pw + 1.) * pow(u, pw)), sat((k - .5) * 3.8));
  }
  return r;
}
vec3 giE(vec3 p, vec3 ng, vec3 n) {
  return giEval(giGet(p, ng), n) * uGIK;
}

// ---- sky ----
vec3 clearSky(vec3 d) {
  float u = max(d.y, 0.);
  vec3 c = mix(uSkyZen, uSkyHor, pow(1. - u, 4.)) * mix(1., .2, uNight);
  float s = max(dot(d, uSunDir), 0.);
  c += uSunCol * (pow(s, 6.) * .02 + pow(s, 48.) * .07) * (1. - uNight * .8);
  if (uNight < .5) c += uSunCol * smoothstep(.99985, .99996, s) * 60.;
  if (uNight > .01) {
    float m = max(dot(d, uMoonDir), 0.);
    vec2 g = vec2(atan(d.z, d.x) * 180., asin(clamp(d.y, -1., 1.)) * 180.);
    vec2 id = floor(g);
    float st = step(.9965, h12(id)) * smoothstep(.45, .1, length(fract(g) - .5));
    c += uNight * (vec3(.75, .85, 1.) * (smoothstep(.99988, .99992, m) * 5. + pow(m, 700.) * .16 + pow(m, 40.) * .012)
      +st * .12 * h12(id + 7.) * step(0., d.y));
  }
  return c;
}
// the same, with the treeline and the hills: for reflections, which do not see the valley
vec3 sky(vec3 d) {
  vec3 c = clearSky(d);
  float a = atan(d.z, d.x);
  float hz = HORIZON * (.045 + .05 * texture(uNoise, vec2(a * .35, .3)).r + .03 * texture(uNoise, vec2(a * 2.1, .6)).g);
  vec3 far = mix(uSkyHor * .42 + uSunCol * .012, uSkyHor * .16, .45) * vec3(.72, .85, .72) * mix(1., .3, uNight);
  c = mix(c, far, smoothstep(hz + .006, hz - .006, d.y));
  c = mix(c, far * .7, smoothstep(.02, -.06, d.y));
  return c;
}

// evening mist: the air turns blue and lighter with distance, golden on the sun side
uniform vec4 uMist;
vec3 mist(vec3 c, vec3 p) {
  vec3 v = p - cameraPosition;
  float d = length(v);
  v /= d;
  vec3 t = exp(-d * uMist.x * vec3(.80, 1., 1.30));
  float m = max(dot(v, uSunDir), 0.), k = uMist.y;
  vec3 h = mix(uSkyHor, uSkyZen, .30) * .74 + uSunCol * (pow(m, 6.) * .026 + pow(m, 40.) * .05) * (1. - uNight * .8);
  float bas = exp(-max(p.y - uWaterY, 0.) * .045) * smoothstep(60., 420., d);
  t *= 1. - uMist.z * bas;
  return c * t + h * k * (1. - t);
}

// ---- sun shadow, variable penumbra ----
float shadowTap(vec2 uv, float z) {
  return step(z, textureLod(uShadow, uv, 0.).r);
}
float sunVis1(vec3 p) {
  vec3 q = (uShadowM * vec4(p, 1.)).xyz * .5 + .5;
  if (any(lessThan(q.xy, vec2(0.))) || any(greaterThan(q.xy, vec2(1.)))) return 1.;
  return step(q.z - .0008, textureLod(uShadowS, q.xy, 0.).r);
}
// in the air: the disc of the sun softens the shadow of the bars (radius in metres)
float sunVisJ(vec3 p, vec2 o) {
  vec3 q = (uShadowM * vec4(p, 1.)).xyz * .5 + .5;
  q.xy += o / uShadowInfo.x;
  if (any(lessThan(q.xy, vec2(0.))) || any(greaterThan(q.xy, vec2(1.)))) return 1.;
  return step(q.z - .0008, textureLod(uShadowS, q.xy, 0.).r);
}
float sunShadow(vec3 p, vec3 n, vec2 px) {
  vec3 q = (uShadowM * vec4(p + n * .022 + uSunDir * .012, 1.)).xyz * .5 + .5;
  if (any(lessThan(q.xy, vec2(.002))) || any(greaterThan(q.xy, vec2(.998)))) return 1.;
  float z = q.z - .00022;
  if (uRefl > .5) {
    float a = ign(px) * 6.2831853, s = 0.;
    for (int i = 0; i < 8; i++) {
      float t = a + float(i) * 2.399963;
      s += shadowTap(q.xy + vec2(cos(t), sin(t)) * sqrt((float(i) + .5) / 8.) * .045 / uShadowInfo.x, z);
    }
    return s / 8.;
  }
  float a = ign(px) * 6.2831853;
  float b = 0., c = 0.;
  float R = .3 / uShadowInfo.x;
  for (int i = 0; i < 8; i++) {
    float f = (float(i) + .5) / 8.;
    float t = a + float(i) * 2.399963;
    vec2 o = vec2(cos(t), sin(t)) * sqrt(f) * R;
    float d = textureLod(uShadow, q.xy + o, 0.).r;
    if (d < z) {
      b += d;
      c += 1.;
    }
  }
  if (c < .5) return 1.;
  if (c > 7.5) return 0.;
  b /= c;
  float pen = clamp((z - b) * uShadowInfo.y * .0052, .004, .2) / uShadowInfo.x;
  pen = max(pen, 1.1 * uShadowInfo.z);
  float s = 0.;
  for (int i = 0; i < 28; i++) {
    float f = (float(i) + .5) / 28.;
    float t = a + 1.3 + float(i) * 2.399963;
    s += shadowTap(q.xy + vec2(cos(t), sin(t)) * sqrt(f) * pen, z);
  }
  return s / 28.;
}
// shadow of the players' bodies: computed capsules
float bodyShadowT(vec3 p, vec3 l, float tm) {
  float s = 1.;
  int n = int(uCapN);
  for (int i = 0; i < n; i += 2) {
    vec4 A = uCaps[i], B = uCaps[i + 1];
    vec3 ba = B.xyz - A.xyz, oa = p - A.xyz;
    float bl = dot(ba, l), bb = dot(ba, ba), oad = dot(oa, l), oab = dot(oa, ba);
    float dn = bb - bl * bl;
    float u = clamp((oab - oad * bl) / max(dn, 1e-4), 0., 1.);
    float t = max(u * bl - oad, 0.);
    u = clamp((oab + t * bl) / bb, 0., 1.);
    vec3 c = A.xyz + ba * u;
    t = dot(c - p, l);
    if (t < .02 || t > tm) continue;
    float d = length(p + l * t - c);
    float w = .012 + t * .02;
    s *= smoothstep(-w, w, d - mix(A.w, B.w, u));
    if (s < .01) return 0.;
  }
  return s;
}

// shadow of the character: its own map, tight around them along the sun
uniform sampler2D uBodySh;
uniform mat4 uBodyM;
uniform float uBodyOn;
const float BSZ = 2.9, BSD = 60.;
float bodySun(vec3 p, vec3 n, vec2 px) {
  if (uBodyOn < .5) return 1.;
  vec3 q = (uBodyM * vec4(p + n * .006, 1.)).xyz * .5 + .5;
  if (any(lessThan(q.xy, vec2(.004))) || any(greaterThan(q.xy, vec2(.996)))) return 1.;
  float z = q.z - .003 / BSD, a = ign(px + 31.) * 6.2831853, b = 0., c = 0.;
  for (int i = 0; i < 8; i++) {
    float f = (float(i) + .5) / 8., t = a + float(i) * 2.399963;
    float d = textureLod(uBodySh, q.xy + vec2(cos(t), sin(t)) * sqrt(f) * .035, 0.).r;
    if (d < z) {
      b += d;
      c += 1.;
    }
  }
  if (c < .5) return 1.;
  b /= c;
  float pen = clamp((z - b) * BSD * .0052, .0025, .16) / BSZ, s = 0.;
  for (int i = 0; i < 12; i++) {
    float f = (float(i) + .5) / 12., t = a + 1.3 + float(i) * 2.399963;
    s += step(z, textureLod(uBodySh, q.xy + vec2(cos(t), sin(t)) * sqrt(f) * pen, 0.).r);
  }
  return s / 12.;
}
float ptFall(float d2, float r) {
  float q = d2 / (r * r);
  q = sat(1. - q * q);
  return q * q / (d2 + .045);
}
${m4}
float ggx(float nh, float a) {
  float a2 = a * a, d = nh * nh * (a2 - 1.) + 1.;
  return a2 / (PI * d * d);
}
float vis(float nl, float nv, float a) {
  float k = a * .5 + .0001;
  return .25 / ((nl * (1. - k) + k) * (nv * (1. - k) + k));
}
vec3 brdfSpec(vec3 N, vec3 V, vec3 L, vec3 F0, float ro) {
  vec3 H = normalize(L + V);
  float a = max(ro * ro, .0025);
  float nl = sat(dot(N, L)), nv = max(dot(N, V), 1e-3), nh = sat(dot(N, H)), lh = sat(dot(L, H));
  vec3 F = F0 + (1. - F0) * pow(1. - lh, 5.);
  return F * min(ggx(nh, a), 400.) * vis(nl, nv, a);
}
vec3 envBRDF(vec3 F0, float ro, float nv) {
  vec4 c0 = vec4(-1., -.0275, -.572, .022), c1 = vec4(1., .0425, 1.04, -.04);
  vec4 r = ro * c0 + c1;
  float a = min(r.x * r.x, exp2(-9.28 * nv)) * r.x + r.y;
  vec2 ab = vec2(-1.04, 1.04) * a + r.zw;
  return F0 * ab.x + ab.y;
}

// ---- flashlight ----
float torchDepth(vec2 u) {
  return textureLod(uTorchSh, vec2(min(u.x, .9995) * .5, u.y), 0.).r;
}
float torchShadow(vec3 p, vec2 px) {
  vec4 q = uTorchM * vec4(p, 1.);
  if (q.w <= 0.) return 0.;
  vec3 s = q.xyz / q.w * .5 + .5;
  if (any(lessThan(s.xy, vec2(0.))) || any(greaterThan(s.xy, vec2(1.)))) return 0.;
  float z = s.z - .00006 - .0012 / max(q.w, .4) * .12;
  float a = ign(px + 17.) * 6.283, v = 0.;
  for (int i = 0; i < 6; i++) {
    float f = (float(i) + .5) / 6.;
    float t = a + float(i) * 2.399963;
    v += step(z, torchDepth(s.xy + vec2(cos(t), sin(t)) * sqrt(f) * .0025));
  }
  return v / 6.;
}
// profile of a real reflector lamp: oval off-centre hot spot, soft corona, filament rings, crisp cut at the edge
const float TORCH = .64; // tangent of the half-angle of the beam
float torchCone(float c, vec3 l) {
  if (c < .81) return 0.;
  vec3 R = normalize(cross(uTorchDir, vec3(0., 1., .0007))), U = cross(R, uTorchDir);
  vec2 p = -vec2(dot(l, R), dot(l, U)) / (c * TORCH);
  float x = length(p);
  if (x > 1.12) return 0.;
  vec2 h = mat2(.94, .34, -.34, .94) * (p - vec2(.06, -.08));
  float hot = exp(-dot(h, h * vec2(22., 38.))), body = .8 * exp(-pow(x / .37, 2.6))
    +.28 * (1. - .5 * smoothstep(.7, .88, x)), a = atan(p.y, p.x);
  float ring = 1. + .06 * sin(x * 34. + .8) * smoothstep(.12, .4, x) + .045 * sin(a * 3. + x * 7.) * smoothstep(.1,
    .5, x) + .03 * sin(a * 7. - x * 19.) * smoothstep(.3, .7, x);
  return (body + hot * .12) * ring * smoothstep(1.03, .9, x);
}

// ---- water ---- water of an indoor pool: eleven smooth swells from 2.4 m to 30 cm (wave vector, pulsation, slope),
// some areas calmer than others. Returns the slope, standard deviation 1
uniform vec4 uWaves;
const vec4 OND[11] = vec4[11](vec4(2.344, 1.166, 2.534, 0.423), vec4(-3.154, 0.708, 2.815, 0.423),
  vec4(2.367, -3.212, 3.128, 0.423), vec4(0.162, 4.924, 3.476, 0.486), vec4(-4.671, -3.895, 3.862, 0.486),
  vec4(7.501, 0.335, 4.291, 0.486), vec4(-3.840, 8.437, 4.768, 0.486), vec4(-1.100, -11.391, 5.298, 0.360),
  vec4(7.966, 11.669, 5.886, 0.360), vec4(-17.382, -1.446, 6.540, 0.360), vec4(18.550, -10.936, 7.267, 0.360));
vec2 swell(vec2 p, float t) {
  vec2 g = vec2(0.), q = p + (textureLod(uNoise, p * .037 + t * .0005, 5.).rg - .5) * uWaves.x;
  for (int i = 0; i < 11; i++) {
    vec4 o = OND[i];
    g += o.xy * inversesqrt(dot(o.xy, o.xy)) * o.w * cos(dot(o.xy, q) - o.z * uWaves.y * t + float(i) * 1.7);
  }
  return g * mix(1., .4 + 1.2 * textureLod(uNoise, p * .031 + t * .0011, 4.).r, uWaves.w);
}
vec2 ripples(vec2 p) {
  vec2 n = vec2(0.);
  for (int i = 0; i < 8; i++) {
    vec4 r = uRip[i];
    float age = uTime - r.z;
    if (age < 0. || age > 3. || r.w <= 0.) continue;
    vec2 d = p - r.xy;
    float l = length(d);
    float x = l - age * .62;
    n += d / max(l, .03) * cos(x * 38.) * exp(-x * x * 46.) * exp(-age * 1.7) * r.w / (1. + l * 1.4);
  }
  return n;
}
// chop: seven ripples from 27 to 6 cm, where the draught from broken panes touches the water. They are what cuts the
// reflections of lights into crisp glints. fp: size of the pixel on the water, finer ripples fade out
uniform vec2 uFri;
const vec4 FRI[7] = vec4[7](vec4(21.87, 7.96, 7.57, 0.682), vec4(-27.64, 11.45, 8.59, 0.682),
  vec4(16.09, -34.51, 9.72, 0.629), vec4(14.53, 46.10, 10.98, 0.551), vec4(-54.41, -31.42, 12.59, 0.446),
  vec4(78.64, -17.44, 14.39, 0.341), vec4(-60.06, 85.78, 16.67, 0.236));
vec2 chop(vec2 p, float t, float fp) {
  vec2 g = vec2(0.), q = p + (textureLod(uNoise, p * .11 + t * .0017, 4.).rg - .5) * .6;
  float f2 = fp * fp * .6;
  for (int i = 0; i < 7; i++) {
    vec4 o = FRI[i];
    float k2 = dot(o.xy, o.xy);
    g += o.xy * inversesqrt(k2) * o.w * exp2(-k2 * f2) * cos(dot(o.xy, q) - o.z * t + float(i) * 2.1);
  }
  return g * mix(1., .2 + 1.7 * smoothstep(.36, .66, textureLod(uNoise, p * .043 - t * .0021, 4.).g), uFri.y);
}
vec3 waterN(vec2 p, float amp, float fp) {
  vec2 g = (swell(p, uTime) * uWaves.z + chop(p, uTime, fp) * uFri.x) * amp + ripples(p) * .32;
  return normalize(vec3(g.x, 1., g.y));
}
float caustic(vec2 p, float t) {
  float a = texture(uNoise, p * .21 + vec2(t * .012, t * .007)).g,
    b = texture(uNoise, p * .24 - vec2(t * .009, -t * .011)).g;
  float c = 1. - abs(a - b) * 7.;
  return pow(sat(c), 5.);
}
`}var y4=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},b4=21,x4=[.07,.128,.255],S4=(e,t)=>1/(Math.max(e,.01)+.15*(Math.max(t,0)+3.885)**-1.253),C4=({hour:e,elevation:t})=>{let n=y4(16.6,18.6,e);return{tint:.2+.13*n,exposure:.78-.12*n,highlights:(1-.9*n)*y4(-2,6,t)}},w4=1.6,T4=(e,t,n)=>e+(t-e)*n;function E4(e,t,n,{elevation:r,night:i},a=1){let o=(1-y4(-2.5,2,r))*a,[s,c]=n?.eyeAdaptation??[.9,1],[l,u,d,f]=n?.fusion??[5.2,.8,.6,25],p=t.m.end.uniforms;t.ad.value.set(T4(s,.8,o),T4(c,.05,o)),t.fu.value.set(T4(l,3.2,o),u,d&&T4(d,.66,o),f),p.uGr.value.y=T4(.4,.16,o),p.uG3.value.set(1.1*o,T4(1,.35,o),.45*o,o),e.uGIK.value=w4*(1+1.1*o*(1-i))}function e3(e,t,n,r=1,i){let a=(n%24+24)%24,o=t.sun(a),s=Math.asin(o[1])*57.2958,c=S4(o[1],s),l=y4(-.5,4,s),u=x4.map(e=>b4*Math.exp(-e*Math.min(c,14))*l),d=t.moon(a),f=1-y4(-9,-3,s),p=f*y4(-4,-9,s),m=[.225*p,.275*p,.34*p],h=y4(-8,18,s),g=Math.exp(-(((s-6)/13)**2)),_=(1-y4(-2.5,2,s))*(1-f);e.uSkyZen.value.set(.024+.463*h+.05*g,.043+.603*h+.035*g,.07+.812*h+.04*g),e.uSkyHor.value.set(.036+.89*h+.3*g*l,.062+.946*h+.2*g*l,.09+.995*h+.05*g*l);let v=(e,t,n,r)=>e.set(e.x*(1+(t-1)*_),e.y*(1+(n-1)*_),e.z*(1+(r-1)*_));v(e.uSkyZen.value,.36,.7,1.12),v(e.uSkyHor.value,.46,.76,1.1);let y=u[0]>m[0]*.6&&s>-.4;if(e.uNight.value=f,e.uSunDir.value.set(...y?o:d),e.uMoonDir.value.set(...d),e.uSunCol.value.set(...y?u:m),i){let e=s+2.6,t=S4(Math.sin(e/57.2958),e),n=y4(-1.5,3,e),r=x4.map((e,r)=>b4*Math.exp(-e*Math.min(t,16))*n+m[r]*.5);i.set(r[0],r[1],r[2])}let b=y4(16,19.5,a)*(1-f),x=y4(9,6,a)*(1-f);return e.uMist.value.set(3e-4+(26e-5*b+5e-4*x)*r,1,(.16*b+.4*x)*r,0),{hour:a,elevation:s,night:f}}var t3=(e,t=e)=>{let n=new er(t,e,{format:k,type:d,minFilter:a,magFilter:a});return n.depthTexture=new gc(t,e,_),n},n3=class{r;G;zone;sunRT;small;bodyRT;torchRT;copy;sunCam=new _f;bodyCam=new _f(-1.45,1.45,1.45,-1.45,0,60);lamps;torchCam=new gf(74,1,.06,40);last=new J(9,9,9);size;constructor(e,t,n,r=!1){this.r=e,this.G=t,this.zone=n,this.size=r?2048:4096,this.sunRT=t3(this.size),this.bodyRT=t3(r?512:1536);let i=r?1024:2048;this.torchRT=t3(i,i*2),this.torchRT.scissorTest=!0,this.torchRT.viewport.set(0,0,i,i),this.torchRT.scissor.set(0,0,i,i),this.lamps=new _4(e,this.torchRT,t,i/2),this.small=new er(1024,1024,{format:k,type:_,depthBuffer:!1,minFilter:a,magFilter:a}),this.copy=new dd({vertexShader:e4,fragmentShader:`precision highp float;uniform highp sampler2D t;varying vec2 vUv;void main(){gl_FragColor=vec4(textureLod(t,vUv,0.).r,0.,0.,1.);}`,uniforms:{t:{value:this.sunRT.depthTexture}},depthTest:!1,depthWrite:!1}),Object.assign(t,{uShadow:{value:this.sunRT.depthTexture},uShadowS:{value:this.small.texture},uShadowM:{value:new X},uShadowInfo:{value:new J(60,100,1/this.size)},uTorchSh:{value:this.torchRT.depthTexture},uTorchM:{value:new X},uBodySh:{value:this.bodyRT.depthTexture},uBodyM:{value:new X},uBodyOn:{value:0}})}get passes(){return[this.copy,this.lamps.resolve]}invalidate(e){this.last.set(9,9,9),this.lamps.invalidate(e)}fill(e,t,n,r){e.depth(!0),e.show(r,!1,!1),this.r.setRenderTarget(t),this.r.clear(),this.r.render(e.scene,n),e.depth(!1)}sun(e){let{G:t,zone:n,sunCam:r}=this,i=t.uSunDir.value;if(i.distanceTo(this.last)<4e-4)return;this.last.copy(i);let a=new J(...n.center??[0,1,2].map(e=>(n.min[e]+n.max[e])/2));r.position.copy(a).addScaledVector(i,90),i.y>.98?r.up.set(0,0,1):r.up.set(0,1,0),r.lookAt(a),r.updateMatrixWorld(!0);let o=r.matrixWorld.clone().invert(),s=new ia,c=new J;for(let e of[n.min[0],n.max[0]])for(let t of[n.min[1],n.max[1]])for(let r of[n.min[2],n.max[2]])s.expandByPoint(c.set(e,t,r).applyMatrix4(o));let l=Math.max(s.max.x-s.min.x,s.max.y-s.min.y)/2+.3,u=(s.min.x+s.max.x)/2,d=(s.min.y+s.max.y)/2;r.left=u-l,r.right=u+l,r.bottom=d-l,r.top=d+l,r.near=-s.max.z-(n.standoff??55),r.far=-s.min.z+1,r.updateProjectionMatrix(),t.uShadowM.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),t.uShadowInfo.value.set(2*l,r.far-r.near,1/this.size),t.uRefl.value=0,this.fill(e,this.sunRT,r,e=>e.shadow&&!!e.d),E2(this.r,this.copy,this.small)}body(e,t,n){let{G:r,bodyCam:i}=this,a=r.uSunDir.value,o=new J(t.x,t.y+.92,t.z);i.position.copy(o).addScaledVector(a,1.6),a.y>.98?i.up.set(0,0,1):i.up.set(0,1,0),i.lookAt(o),i.updateMatrixWorld(!0),r.uBodyM.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),r.uBodyOn.value=1,r.uRefl.value=0,this.fill(e,this.bodyRT,i,n)}flashlight(e,t,n){let r=this.torchCam;r.position.copy(t),r.up.set(0,1,0),r.lookAt(t.clone().add(n)),r.updateMatrixWorld(!0),this.G.uTorchM.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),e.batching.reach={p:t,r:16},this.fill(e,this.torchRT,r,e=>e.body?!!e.light&&e.body===1:!!e.d&&!e.far&&(!e.nearest||e.role===`shadow`)&&(!e.o.isInstancedMesh||e.center.distanceTo(t)<16)),e.batching.reach=null}},r3=class{body;frustum=new ic;seen=new Set;motion;scene=new gi;arm;constructor(e,t,n,r){this.body=e;let i={value:e.mats},{m:a,d:o}=n.body({uBones:i,uSetA:{value:r.A},uSetB:{value:r.B}});e.geo.forEach((e,n)=>t.addBody(new gs(e,a),a,o,{body:n+1,light:!0})),e.parts.forEach(e=>t.addBody(new gs(e.geo,a),a,o,{body:e.g+1,os:e.b})),this.motion={uBones:i,uBones0:{value:e.prev},uVP:{value:new X},uVP0:{value:new X},tDep:{value:null}},this.scene.matrixWorldAutoUpdate=!1;let s=new dd({name:`velocity`,vertexShader:pv,fragmentShader:hv,uniforms:this.motion,side:2});this.arm=e.parts.filter(e=>e.g!==1).map(e=>{let t=new gs(e.geo,s);return t.frustumCulled=!1,this.scene.add(t),{o:t,g:e.g+1,b:e.b}})}inView(e,t){let{held:n}=this.body;return e===1||e===2&&t||e===3&&n||e===4&&!n}light=e=>!!e.light&&this.inView(e.body,!0);aimAt(e){this.frustum.setFromProjectionMatrix(new X().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),this.seen=new Set(this.body.parts.filter(e=>this.body.sees(e.b,this.frustum)).map(e=>e.b))}visible=(e,t)=>!e.light&&this.inView(e.body,t)&&this.seen.has(e.os);velocities(e,t,n,r,i){let a=this.motion;a.tDep.value=n,a.uVP0.value.copy(r),a.uVP.value.copy(i);for(let{o:e,g:t,b:n}of this.arm)e.visible=this.inView(t,!1)&&this.seen.has(n);e.render(this.scene,t)}},i3={type:v,format:E,minFilter:c,magFilter:c,depthBuffer:!1},a3=(e,t,n={})=>new er(Math.max(1,e),Math.max(1,t),{...i3,...n}),o3=`
varying vec2 vUv;
uniform sampler2D tCol, tDep;
uniform mat4 uIVP, uPVP, uP, uIP;
uniform vec3 uCam;
uniform vec2 uPix;
float dep(vec2 u) {
  return textureLod(tDep, u, 0.).r;
}
vec3 wpos(vec2 u, float d) {
  vec4 q = uIVP * vec4(vec3(u, d) * 2. - 1., 1.);
  return q.xyz / q.w;
}
vec3 vpos(vec2 u, float d) {
  vec4 q = uIP * vec4(vec3(u, d) * 2. - 1., 1.);
  return q.xyz / q.w;
}
// half-resolution passes: the centre of their pixel falls exactly between four pixels of the image. Integers always pick
// the same one; rounding would alternate and draw stripes
ivec2 pixelAt(vec2 u) {
  return ivec2(u * vec2(textureSize(tDep, 0)) + .01);
}
vec2 centreOf(ivec2 c) {
  return (vec2(c) + .5) / vec2(textureSize(tDep, 0));
}
float depthAt(ivec2 c) {
  return texelFetch(tDep, clamp(c, ivec2(0), textureSize(tDep, 0) - 1), 0).r;
}
`,s3=`
uniform sampler2D tZ1;
uniform float uFirst;
void main() {
  float z;
  if (uFirst > .5) {
    ivec2 c = pixelAt(vUv);
    float d = depthAt(c);
    z = d >= 1. ? 500. : -vpos(centreOf(c), d).z;
  } else z = texelFetch(tZ1, ivec2(vUv * vec2(textureSize(tZ1, 0)) + .01), 0).r;
  gl_FragColor = vec4(z, 0., 0., 1.);
}
`,c3=`
uniform sampler2D tZ1, tZ2;
// normal of the visible surface, in view space. Depth is linear across a plane on screen: on each axis, the side that extends best is the one that belongs to the same surface
vec3 normalAt(ivec2 c, float d, vec3 p) {
  const ivec2 x = ivec2(1, 0), y = ivec2(0, 1);
  vec4 h = vec4(depthAt(c - x), depthAt(c + x), depthAt(c - 2 * x), depthAt(c + 2 * x)),
    v = vec4(depthAt(c - y), depthAt(c + y), depthAt(c - 2 * y), depthAt(c + 2 * y));
  vec2 a = abs(2. * h.xy - h.zw - d), b = abs(2. * v.xy - v.zw - d);
  vec3 dx = a.x < a.y ? p - vpos(centreOf(c - x), h.x) : vpos(centreOf(c + x), h.y) - p,
    dy = b.x < b.y ? p - vpos(centreOf(c - y), v.x) : vpos(centreOf(c + y), v.y) - p;
  return normalize(cross(dx, dy));
}
vec3 vp(vec2 u, float z) {
  return vec3((u * 2. - 1. + vec2(uP[2][0], uP[2][1])) / vec2(uP[0][0], uP[1][1]), -1.) * z;
}
void main() {
  ivec2 c = pixelAt(vUv);
  float d = depthAt(c);
  if (d >= 1.) {
    gl_FragColor = vec4(1., 1., 0., 0.);
    return;
  }
  vec2 uv = centreOf(c);
  vec3 P = vpos(uv, d), V = normalize(-P), N = normalAt(c, d, P);
  float R = 1.15, pr = clamp(R * uP[1][1] * .5 / max(-P.z, .05), .006, .28);
  float n0 = ign(gl_FragCoord.xy), n1 = fract(n0 * 7.13 + .37);
  float asp = uPix.y / uPix.x;
  float vis = 0.;
  vec2 lim = uPix * 2.;
  for (int s = 0; s < 3; s++) {
    float ph = (float(s) + n0) * PI / 3.;
    vec2 o = vec2(cos(ph), sin(ph));
    vec3 D = vec3(o, 0.), oD = D - dot(D, V) * V, ax = normalize(cross(D, V));
    vec3 pN = N - ax * dot(N, ax);
    float pl = length(pN) + 1e-5;
    float cn = clamp(dot(pN, V) / pl, -1., 1.), n = sign(dot(oD, pN)) * acos(cn);
    float h0 = -1., h1 = -1.;
    for (int i = 0; i < 6; i++) {
      float t = (float(i) + n1) / 6.;
      t = t * t + .012;
      vec2 w = o * vec2(asp, 1.) * t * pr, u0 = uv - w, u1 = uv + w;
      float z0, z1;
      if (t * pr > .03) {
        z0 = textureLod(tZ2, u0, 0.).r;
        z1 = textureLod(tZ2, u1, 0.).r;
      } else {
        z0 = textureLod(tZ1, u0, 0.).r;
        z1 = textureLod(tZ1, u1, 0.).r;
      }
      vec3 A = vp(u0, z0) - P, B = vp(u1, z1) - P;
      float la = max(length(A), 1e-4), lb = max(length(B), 1e-4);
      if (all(greaterThan(u0, vec2(0.))) && all(lessThan(u0, vec2(1.)))) h0 =
        max(h0, mix(-1., dot(A / la, V), sat(1.35 - la / R * 1.35)));
      if (all(greaterThan(u1, vec2(0.))) && all(lessThan(u1, vec2(1.)))) h1 =
        max(h1, mix(-1., dot(B / lb, V), sat(1.35 - lb / R * 1.35)));
    }
    h0 = acos(clamp(h0, -1., 1.));
    h1 = acos(clamp(h1, -1., 1.));
    h0 = n + max(-h0 - n, -PI * .5);
    h1 = n + min(h1 - n, PI * .5);
    vis += pl * .25 * ((cn + 2. * h0 * sin(n) - cos(2. * h0 - n)) + (cn + 2. * h1 * sin(n) - cos(2. * h1 - n)));
  }
  vis = clamp(vis / 3., .03, 1.);
  gl_FragColor = vec4(vis, -P.z, 0., 1.);
}
`,l3=`
uniform float uFog, uAir;
uniform vec4 uBr, uBn;
uniform vec2 uBg;
void main() {
  ivec2 c = pixelAt(vUv);
  float d = depthAt(c);
  vec3 W = wpos(centreOf(c), min(d, .99999));
  vec3 D = W - uCam;
  float L = length(D);
  D /= L;
  L = min(L, 58.);
  float j = ign(gl_FragCoord.xy);
  float mu = dot(D, uSunDir);
  bool dh = zone(W) == 0 && zone(uCam) != 0;
  vec4 br = mix(uBr, uBn, uNight);
  float g = br.x, ph = (1. - g * g) / (4. * PI * pow(1. + g * g - 2. * g * mu, 1.5)) * br.y + br.z / (4. * PI);
  vec3 S = vec3(0.);
  float T = 1.;
  const int N = 22;
  vec3 gi = vec3(0.);
  for (int i = 0; i < N; i++) {
    float f = (float(i) + j) / float(N);
    float t = L * f * (.35 + .65 * f);
    float dt = (L / float(N)) * (.35 + 1.3 * f);
    vec3 p = uCam + D * t;
    int zo = zone(p);
    bool o = zo == 0;
    float n = textureLod(uNoise, p.xz * .045 + vec2(uTime * .004, p.y * .05), 2.).g;
    float den = uFog * (o ? uAir : (.0015) * (.86 + .3 * smoothstep(.3, .75, n)) * (1.15 - .045 * p.y)
      * air(p));
    float ja = 6.2832 * fract(j * 5.37 + float(i) * .618), jr = sqrt(fract(j * 9.73 + float(i) * .755));
    vec3 li = uSunCol * (o ? 1. - .8 * uNight : 1. + 6. * uNight)
      * (sunVisJ(p, vec2(cos(ja), sin(ja)) * jr * br.w) * ph) * sunFilter(p, .02);
    if (!o) {
      if (i % 4 == 0) gi = giRaw(p + D * dt * 1.5, D, .3) * mix(uBg.x, uBg.y, uNight);
      li += gi;
    } else li = (li + uSkyHor * .16 * mix(1., .3, uNight)) * uOutdoorExposure;
    if (dh && !o) li *= mix(.52, 1., uOutdoorExposure); // in front of the outdoors, the dust gets the same exposure as the outdoors

    if (uTorchCol.r > 0.) {
      vec3 l = uTorchPos - p;
      float d2 = dot(l, l);
      l *= inversesqrt(d2);
      float c = torchCone(dot(-l, uTorchDir), l);
      if (c > .002) {
        vec4 q = uTorchM * vec4(p, 1.);
        vec3 s = q.xyz / q.w * .5 + .5;
        float v = step(s.z - .0001, torchDepth(s.xy));
        li += uTorchCol * c * v / (d2 + .6) * .055;
      }
    }
    float a = den * dt;
    S += T * li * a;
    T *= exp(-a);
  }
  // halo of the fires: exact integral along the ray
  for (int i = 0; i < 8; i++) {
    if (uPtC[i].r <= 0. || uPtP[i].w < 0.) continue;
    vec3 q = uPtP[i].xyz - uCam;
    float b = dot(q, D), h = sqrt(max(dot(q, q) - b * b, .0025));
    S += uPtC[i] * (atan((L - b) / h) + atan(b / h)) / h * .0011 * uFog;
  }
  gl_FragColor = vec4(S, T);
}
`,u3=`
uniform sampler2D tAO, tVol;
uniform vec2 uHalf;
uniform float uAO, uDbg;
void main() {
  float d = dep(vUv);
  vec4 c = textureLod(tCol, vUv, 0.);
  float z = -vpos(vUv, d).z;
  vec2 h = vUv / uHalf - .5, b = floor(h), f = h - b;
  vec4 v = vec4(0.);
  float ao = 0., w = 0.;
  for (int y = -1; y <= 2; y++) for (int x = -1; x <= 2; x++) {
    vec2 o = vec2(x, y), u = (b + o + .5) * uHalf;
    vec2 a = textureLod(tAO, u, 0.).rg;
    vec2 q = abs(o - f);
    float k = max(0., 1. - q.x * .5) * max(0., 1. - q.y * .5) * (1. / (.02 + abs(a.g - z) / max(z, .1) * 6.) + 1e-3);
    if (d >= 1.) k = 1.;
    ao += a.r * k;
    v += textureLod(tVol, u, 0.) * k;
    w += k;
  }
  ao /= w;
  v /= w;
  ao = mix(1., ao, uAO);
  vec3 mb = vec3(ao);
  if (d < 1.) c.rgb *= mix(vec3(1.), mb, c.a);
  vec3 r = c.rgb * v.a + v.rgb;
  if (uDbg > .5 && uDbg < 1.5) r = vec3(ao);
  if (uDbg > 1.5) r = v.rgb * 3.;
  gl_FragColor = vec4(r, 1.);
}
`,d3=`
uniform sampler2D tHist, tVel;
uniform float uReset, uStill;
vec3 yc(vec3 c) {
  return vec3(dot(c, vec3(.25, .5, .25)), dot(c, vec3(.5, 0., -.5)), dot(c, vec3(-.25, .5, -.25)));
}
vec3 cy(vec3 c) {
  return vec3(c.x + c.y - c.z, c.x + c.z, c.x - c.y - c.z);
}
vec3 tm(vec3 c) {
  return c / (1. + max(c.r, max(c.g, c.b)));
}
vec3 it(vec3 c) {
  return c / max(1. - max(c.r, max(c.g, c.b)), 1e-4);
}
vec3 hist(vec2 uv) {
  vec2 s = uv / uPix, c = floor(s - .5) + .5, f = s - c, w0 = f * (-.5 + f * (1. - .5 * f)),
    w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f),
    w12 = w1 + w2, o = w2 / w12;
  vec2 a = (c - 1.) * uPix, b = (c + o) * uPix, e = (c + 2.) * uPix;
  vec3 r = textureLod(tHist, vec2(b.x, a.y), 0.).rgb * w12.x * w0.y + textureLod(tHist, vec2(a.x, b.y), 0.).rgb * w0.x
    * w12.y + textureLod(tHist, b, 0.).rgb * w12.x * w12.y + textureLod(tHist, vec2(e.x, b.y), 0.).rgb * w3.x * w12.y
    +textureLod(tHist, vec2(b.x, e.y), 0.).rgb * w12.x * w3.y;
  float w = w12.x * w0.y + w0.x * w12.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y;
  return max(r / w, 0.);
}
void main() {
  // long exposure: exact average, nothing moves
  if (uStill > 0.) {
    gl_FragColor = vec4(it(mix(tm(textureLod(tHist, vUv, 0.).rgb), tm(textureLod(tCol, vUv, 0.).rgb), uStill)), 1.);
    return;
  }
  vec3 m = vec3(0.), m2 = vec3(0.), c0 = vec3(0.);
  float dm = 1.;
  vec2 dv = vec2(0.);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(x, y) * uPix;
    vec3 c = yc(tm(textureLod(tCol, vUv + o, 0.).rgb));
    if (x == 0 && y == 0) c0 = c;
    m += c;
    m2 += c * c;
    float d = dep(vUv + o);
    if (d < dm) {
      dm = d;
      dv = o;
    }
  }
  m /= 9.;
  vec3 sd = sqrt(max(m2 / 9. - m * m, 0.));
  vec4 q = uPVP * vec4(wpos(vUv + dv, dm), 1.);
  vec2 pu = q.xy / q.w * .5 + .5 - dv;
  vec4 bv = textureLod(tVel, vUv + dv, 0.);
  bool body = bv.b > .5;
  if (body) pu = vUv - bv.rg;
  vec2 vel = (vUv - pu) / uPix;
  float sp = length(vel);
  if (uReset > .5 || q.w <= 0. || pu.x < 0. || pu.y < 0. || pu.x > 1. || pu.y > 1.) {
    gl_FragColor = vec4(it(cy(c0)), 1.);
    return;
  }
  vec3 h = yc(tm(hist(pu)));
  float g = mix(1.6, 1.05, sat(sp * .15));
  vec3 e = sd * g + .0015, dl = h - m;
  float t = max(max(abs(dl.x / e.x), abs(dl.y / e.y)), abs(dl.z / e.z));
  if (t > 1.) h = m + dl / t;
  float a = mix(.055, body ? .2 : .13, sat(sp * .06));
  gl_FragColor = vec4(it(cy(mix(h, c0, a))), 1.);
}
`,f3=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tCol;
uniform vec2 uPix;
uniform float uK;
vec3 s(vec2 o) {
  vec3 c = textureLod(tCol, vUv + o * uPix, 0.).rgb;
  c = min(c, vec3(180.));
  return uK > .5 ? c / (1. + dot(c, vec3(.2126, .7152, .0722)) * .25) : c;
}
void main() {
  vec3 a = s(vec2(-1., -1.)) + s(vec2(1., -1.)) + s(vec2(-1., 1.)) + s(vec2(1., 1.)), b = s(vec2(-2., -2.))
    +s(vec2(2., -2.)) + s(vec2(-2., 2.)) + s(vec2(2., 2.)), c = s(vec2(-2., 0.)) + s(vec2(2., 0.)) + s(vec2(0., 2.))
    +s(vec2(0., -2.)), d = s(vec2(0.));
  vec3 r = a * .125 + b * .03125 + c * .0625 + d * .125;
  if (uK > .5) r = r / max(1. - dot(r, vec3(.2126, .7152, .0722)) * .25, .02);
  gl_FragColor = vec4(r, 1.);
}
`,p3=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tCol, tLow;
uniform vec2 uPix;
uniform float uMix;
void main() {
  vec3 c = vec3(0.);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    float w = (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.);
    c += textureLod(tLow, vUv + vec2(x, y) * uPix, 0.).rgb * w;
  }
  gl_FragColor = vec4(mix(textureLod(tCol, vUv, 0.).rgb, c / 16., uMix), 1.);
}
`,m3=`
uniform sampler2D tLow, tPrev;
uniform vec2 uSunUv;
uniform float uDt, uBias, uReset;
uniform vec2 uAd;
void main() {
  float s = 0., w = 0., h1 = 0., h2 = 0.;
  for (int y = 0; y < 9; y++) for (int x = 0; x < 16; x++) {
    vec2 u = (vec2(x, y) + .5) / vec2(16., 9.);
    float l = lum(textureLod(tLow, u, 0.).rgb);
    vec2 c = u - vec2(.5, .45);
    float k = exp(-dot(c, c) * 3.5);
    l = min(l, 2.2);
    h1 += l * k;
    h2 += l * l * k;
    s += log2(max(l, 1e-4)) * k;
    w += k;
  }
  float a = s / w;
  float ev = clamp(-a * mix(uAd.x, .6, uNight) - mix(uAd.y, uTorchCol.r > 1. ? 0. : .3, uNight), -3.2,
    mix(4.4, 5.2, uNight));
  if (uTorchCol.r > 1.) ev = min(ev, mix(9., log2(.46 * h1 / max(h2, 1e-5)), uNight));
  float f = 0.;
  if (uSunUv.x > -.1 && uSunUv.x < 1.1 && uSunUv.y > -.1 && uSunUv.y < 1.1) {
    for (int i = 0; i < 24; i++) {
      float r = sqrt((float(i) + .5) / 24.) * .011, t = float(i) * 2.4;
      vec2 u = uSunUv + vec2(cos(t) * uPix.x / uPix.y, sin(t)) * r;
      f += (dep(u) >= 1. ? 1. : 0.) * step(0., u.x) * step(u.x, 1.) * step(0., u.y) * step(u.y, 1.);
    }
    f /= 24.;
  }
  vec4 p = textureLod(tPrev, vec2(.5), 0.);
  if (uReset > .5) {
    gl_FragColor = vec4(ev, f, 0., 1.);
    return;
  }
  float k = 1. - exp(-uDt * (ev < p.r ? 2.6 : 1.1));
  gl_FragColor = vec4(mix(p.r, ev, k), mix(p.g, f, 1. - exp(-uDt * 14.)), 0., 1.);
}
`,h3=`
vec3 dsp3(vec3 l) {
  vec3 x = l * .62;
  return pow(clamp((x * (2.62 * x + .018)) / (x * (2.43 * x + .60) + .125), 0., 1.), vec3(1. / 2.18));
}
float dsp(float l) {
  return dsp3(vec3(l)).x;
}
float inv(float y) {
  float f = pow(y, 2.18), a = 2.62 - 2.43 * f, b = .6 * f - .018;
  return (b + sqrt(max(b * b + .5 * a * f, 0.))) / (2. * a) / .62;
}
`,g3=h3+`
uniform sampler2D tExpo;
uniform vec4 uFu, uG2;
uniform float uBias;
void main() {
  float l = lum(textureLod(tCol, vUv, 0.).rgb) * exp2(textureLod(tExpo, vec2(.5), 0.).r + uBias) * mix(uG2.z, 1.,
    uNight);
  gl_FragColor = vec4(dsp3(l * vec3(exp2(-uFu.x), 1., exp2(uFu.y))), 1.);
}
`,_3=`
uniform vec4 uFu;
void main() {
  vec3 d = textureLod(tCol, vUv, 0.).rgb - vec3(.5);
  vec3 w = exp(-.5 * d * d * uFu.w);
  gl_FragColor = vec4(w / (w.x + w.y + w.z + 1e-5), 1.);
}
`,v3=`
uniform sampler2D tW, tA;
uniform float uMip, uBase;
void main() {
  vec3 e = textureLod(tCol, vUv, uMip).rgb, w = textureLod(tW, vUv, uMip).rgb;
  float a;
  if (uBase > .5) a = dot(e, w) / (w.x + w.y + w.z + 1e-5);
  else {
    vec3 l = e - textureLod(tCol, vUv, uMip + 1.).rgb;
    w *= abs(l) + 1e-5;
    a = textureLod(tA, vUv, 0.).g + dot(l, w) / (w.x + w.y + w.z + 1e-9);
  }
  gl_FragColor = vec4(e.y, a, 0., 1.);
}
`,y3=h3+`
uniform sampler2D tFus;
uniform vec4 uFu;
uniform vec2 uFp;
uniform float uHu;
// guided upsampling: the ratio between the image and its fused version is fitted over nine points, then applied to
// each pixel
float fus(vec2 uv, float l, float k_) {
  float y0 = dsp(l), mx = 0., my = 0., m2 = 0., mc = 0., ws = 0.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(x, y), t = textureLod(tFus, uv + o * uFp, 0.).rg;
    float w = exp(-1.02 * dot(o, o));
    mx += t.x * w;
    my += t.y * w;
    m2 += t.x * t.x * w;
    mc += t.x * t.y * w;
    ws += w;
  }
  mx /= ws;
  my /= ws;
  m2 /= ws;
  mc /= ws;
  float e = 2e-4, k = my / max(mx, .004), A = clamp((mc - mx * my + e * k) / (max(m2 - mx * mx, 0.) + e), .25 * k, k);
  float y = clamp(A * (y0 - mx) + my, .35 * k * y0, .985);
  y = max(y, y0 * mix(.95, .45, smoothstep(.10, .36, y0))); // the shadows keep their depth
  y = mix(y0, y, min(1., k_ * (1. + .45 * smoothstep(.0, .08, y0 - y))) * smoothstep(0., .03, y0));
  return inv(y) / max(l, 1e-5);
}
uniform sampler2D tBloom, tExpo, tLow, tVel;
uniform vec2 uSunUv, uOut, uOs;
uniform float uBias, uLens, uBlur, uFade;
uniform vec4 uGr, uG2;
// after sunset: shoulder of the highlights, black point, sleepiness of the cones, how far the sun is down
uniform vec4 uG3;
vec3 film(vec3 x) {
  x *= .62;
  return sat((x * (2.62 * x + .018)) / (x * (2.43 * x + .60) + .125));
}
vec3 tm(vec3 c) {
  return c / (1. + max(c.r, max(c.g, c.b)));
}
vec3 it(vec3 c) {
  return c / max(1. - max(c.r, max(c.g, c.b)), 1e-4);
}
vec3 sm(vec2 u) {
  return tm(textureLod(tCol, u, 0.).rgb);
}
// bicubic resampling: the centre stays pixel for pixel, the edges keep their bite
vec3 cub(vec2 uv) {
  vec2 s = uv / uPix, c = floor(s - .5) + .5, f = s - c, w0 = f * (-.5 + f * (1. - .5 * f)),
    w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f),
    w12 = w1 + w2, o = w2 / w12;
  vec2 a = (c - 1.) * uPix, b = (c + o) * uPix, e = (c + 2.) * uPix;
  vec3 m = sm(b), r = sm(vec2(b.x, a.y)) * w12.x * w0.y + sm(vec2(a.x, b.y)) * w0.x * w12.y + m * w12.x * w12.y
    +sm(vec2(e.x, b.y)) * w3.x * w12.y + sm(vec2(b.x, e.y)) * w12.x * w3.y;
  float w = w12.x * w0.y + w0.x * w12.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y;
  return clamp(r / w, 0., .99995);
}
void main() {
  vec2 p = vUv - .5;
  float asp = uOut.x / uOut.y;
  vec2 q = vec2(p.x * asp, p.y);
  float r2 = dot(q, q), rm = .25 * (asp * asp + 1.);
  vec2 uv = p * (1. + uLens * r2) / uOs + .5;
  float dp = dep(uv);
  vec4 h = uPVP * vec4(wpos(uv, dp), 1.);
  vec4 bv = textureLod(tVel, uv, 0.);
  vec2 vel = (bv.b > .5 ? bv.rg : uv - (h.xy / h.w * .5 + .5)) * uBlur;
  float vl = length(vel);
  if (vl > .03) vel *= .03 / vl;
  vec2 ca = p * (r2 / rm) * 2.2 / uOut;
  vec3 c;
  if (vl * uOut.x > 3.) {
    float j = ign(gl_FragCoord.xy) - .5;
    c = vec3(0.);
    for (int i = 0; i < 8; i++) c += sm(uv + vel * ((float(i) + .5 + j) / 8. - .5));
    c = it(c / 8.);
  }
  else {
    c = cub(uv);
    vec3 k = sm(uv);
    c.r += sm(uv + ca).r - k.r;
    c.b += sm(uv - ca).b - k.b;
    c = it(clamp(c, 0., .99995));
  }
  vec4 ex = textureLod(tExpo, vec2(.5), 0.);
  float ev = exp2(ex.r + uBias);
  vec3 bl = textureLod(tBloom, uv, 0.).rgb;
  c = mix(c, bl, .045);
  // sun star and internal lens reflections
  if (ex.g > .002) {
    vec2 d = (uv - uSunUv) * uOs * vec2(asp, 1.);
    float l = length(d), a = atan(d.y, d.x);
    float st = 0.;
    for (int i = 0; i < 7; i++) {
      float b = a - .21 - float(i) * PI / 7.;
      float w = abs(sin(b)) * l;
      float len = .16 + .09 * fract(float(i) * .618 + .2);
      st += exp(-w * w * 90000.) * exp(-l / len * 2.1) + .3 * exp(-w * w * 7200.) * exp(-l / len * 3.);
    }
    vec3 sc = uSunCol / max(lum(uSunCol), 1e-3);
    vec3 fl = sc * (st * mix(1.4, .12, uNight) + .8 * exp(-l * l * mix(900., 2600., uNight)) + .09 * exp(-l * 8.));
    c += fl * sqrt(ex.g) * mix(2.2, .55, uNight) / ev * .55;
  }
  // night vision: below the threshold of the cones, the eye loses colour and drifts towards blue
  float rod = uTorchCol.r < 1. ? max(uNight * .6, uG3.z) : 0.;
  if (rod > .01) {
    float l0 = lum(c);
    c = mix(c, l0 * vec3(.66, 1., 1.42), rod * (1. - smoothstep(.03, .3, l0))
      * (1. - smoothstep(.85, 1.5, c.r / max(c.b, 1e-5)) * smoothstep(.04, .22, l0 * ev)));
  }
  c *= ev;
  // grading: cool shadows, warm lights
  c *= mix(uG2.z, 1., uNight);
  {
    float k = uFu.z * mix(1., uTorchCol.r > 1. ? 0. : .7, uNight);
    if (k > 0.) c *= fus(uv, lum(c), k);
  }
  float L = lum(c);
  c = mix(c * mix(mix(mix(vec3(1.), vec3(.76, .97, 1.72), uGr.x), vec3(.85, 1., 1.22), uG3.w),
    mix(vec3(.72, .98, 1.42), vec3(.9, 1., 1.14), step(1., uTorchCol.r)), uNight)
    +mix(vec3(0., .00025, .0009), vec3(.0010, .0024, .0050), uTorchCol.r > 1. ? uNight * .25 : uNight),
    c * mix(vec3(1.08, .985, .92), vec3(.88, 1., 1.12), uNight), smoothstep(.02, mix(.8, .5, uNight), L));
  c = mix(vec3(lum(c)), c, mix(uGr.w, .92, uNight));
  c *= mix(1., .5, smoothstep(.4, 1.1, r2 / rm) * .7);
  // at night, a source too bright for the sensor whitens instead of turning pure yellow
  {
    float m = max(c.r, max(c.g, c.b));
    c = mix(c, vec3(m), uNight * .4 * smoothstep(2.5, 14., m));
  }
  {
    float l = lum(c);
    c *= mix(vec3(1.), vec3(1.02, .965, .83),
      max(uG2.w * smoothstep(.35, 1.6, l), .85 * smoothstep(.9, 2.6, l) * (1. - uNight)));
    c /= 1. + uG2.w * max(0., l - .8) * .42;
    c /= 1. + uG3.x * max(0., l - .4) * (1. - uNight);
    l = lum(c);
    c /= 1. + max(0., l - mix(1.9, .6, uNight)) * mix(.4, .8, uNight);
  } // a sun patch seen from the shade keeps its texture and colour. Display curve: per colour (soft) mixed with the luminance curve, which keeps the golden tint of sun patches
  {
    float l = lum(c), f = film(vec3(l)).x;
    vec3 b = c * (f / max(l, 1e-5));
    float m = max(b.r, max(b.g, b.b));
    if (m > 1.) b = mix(vec3(f), b, (1. - f) / max(m - f, 1e-4));
    c = mix(film(c), b, uHu * smoothstep(.12, .7, f) * mix(1., .85, uNight));
  }
  c = pow(c, vec3(1. / mix(uGr.z, 2.2, uNight)));
  c = mix(c, c * c * (3. - 2. * c), mix(uGr.y, .34, uNight));
  {
    float l = lum(c);
    c += (uG2.x * vec3(-.026, -.013, .002) * smoothstep(0., .07, l) * (1. - smoothstep(.26, .42, l))
      +uG2.y * vec3(.06, .022, -.055) * smoothstep(.28, .48, l) * (1. - smoothstep(.62, .88, l))) * (1. - uNight);
  }
  c = max(c - mix(vec3(.012, .008, 0.) * uG3.y, vec3(.006, .004, 0.), uNight), 0.);
  if (uLens > 0.) {
    vec2 o = abs(uv - .5);
    c *= smoothstep(.5, .494, max(o.x, o.y));
  }
  gl_FragColor = vec4(c * uFade, 1.);
}
`,b3=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tCol;
uniform vec2 uOut;
uniform float uSharp, uGrain, uLens, uFr;
float h12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * .1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
void main() {
  ivec2 i = ivec2(gl_FragCoord.xy), m = ivec2(uOut) - 1;
#define F(x,y) texelFetch(tCol,clamp(i+ivec2(x,y),ivec2(0),m),0).rgb
  vec3 e = F(0, 0), b = F(0, -1), d = F(-1, 0), f = F(1, 0), h = F(0, 1);
  vec3 mn = min(min(b, d), min(f, h)), mx = max(max(b, d), max(f, h));
  vec3 lo = mn / max(4. * mx, vec3(1e-4)), hi = (1. - mx) / min(4. * mn - 4., vec3(-1e-4));
  vec3 lr = max(-lo, hi);
  float lobe = max(-.1875, min(max(lr.r, max(lr.g, lr.b)), 0.)) * uSharp;
  vec3 c = (lobe * (b + d + f + h) + e) / (4. * lobe + 1.);
  vec2 g = gl_FragCoord.xy + mod(uFr, 61.) * vec2(37.3, 17.9);
  float gr = h12(g) + h12(g + 91.7) - 1.;
  c += gr * (uGrain * .024 * (1. - smoothstep(.15, 1., dot(c, vec3(.3, .6, .1))) * .75) + .002);
  float asp = uOut.x / uOut.y;
  vec2 q = abs(vUv - .5) * vec2(asp, 1.) - vec2(asp * .5, .5) + .052;
  float ed = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .04;
  c *= mix(1., smoothstep(.006, -.012, ed), step(.001, uLens));
  gl_FragColor = vec4(c, 1.);
}
`,x3=new Set([f3,p3]),S3=.085,C3=(e,t)=>[1+S3*t*e*e*.25,1+S3*t*.25],w3={scale:1,occlusion:!0,air:!0,reflections:!0,lens:0,blur:1,sharpness:.75,grain:1,exposure:0,mist:1},T3=class{r;G;settings;vel;ldr;main;depth;ao;z1;z2;vol;comp;hist;bloom;up;fuE;fuW;fuA;hu={value:.8};ad={value:new q(.9,1)};fu={value:new Tn(5.2,.8,.6,25)};expo=[0,1].map(()=>a3(1,1,{minFilter:a,magFilter:a,type:_}));refl;g2={value:new Tn(1.2,1,1,0)};w=0;h=0;frame=0;reset=2;still=0;m={};pvp=new X;hi=0;constructor(e,t,n,r,i=`return 1.;`,a={}){this.r=e,this.G=t,this.settings=n;let o=(e,n={})=>new dd({vertexShader:e4,fragmentShader:x3.has(e)?e:r+o3+e,uniforms:{...t,...this.u,...n},depthTest:!1,depthWrite:!1});a.eyeAdaptation&&this.ad.value.set(...a.eyeAdaptation),a.fusion&&this.fu.value.set(...a.fusion);let s=()=>({value:null});this.m={linz:o(s3,{tZ1:s(),uFirst:{value:1}}),ao:o(c3,{tZ1:s(),tZ2:s()}),vol:o(`float air(vec3 p) {
  ${i}
}
`+l3,{uFog:{value:1},uAir:{value:a.outdoorAir??9e-4},uBr:{value:new Tn(.66,.9,2,.03)},uBn:{value:new Tn(.55,2,.12,.015)},uBg:{value:new q(.05,.18)}}),comp:o(u3,{tAO:s(),tVol:s(),uHalf:{value:new q},uAO:{value:1},uDbg:{value:0}}),taa:o(d3,{tHist:s(),tVel:s(),uReset:{value:1},uStill:{value:0}}),down:o(f3,{uK:{value:0}}),up:o(p3,{tLow:s(),uMix:{value:.5}}),expo:o(m3,{tLow:s(),tPrev:s(),uDt:{value:0},uReset:{value:1},uAd:this.ad}),fu1:o(g3,{tExpo:s(),uFu:this.fu,uG2:this.g2}),fu2:o(_3,{uFu:this.fu}),fu3:o(v3,{tW:s(),tA:s(),uMip:{value:0},uBase:{value:0}}),end:o(y3,{uHu:this.hu,tFus:s(),uFu:this.fu,uFp:{value:new q},tVel:s(),tBloom:s(),tExpo:s(),tLow:s(),uOut:{value:new q},uOs:{value:new q(1,1)},uLens:{value:1},uBlur:{value:0},uFade:{value:1},uGr:{value:new Tn(.6,.4,2.18,.995)},uG2:this.g2,uG3:{value:new Tn(0,1,0,0)}})},this.m.outp=new dd({vertexShader:e4,fragmentShader:b3,uniforms:{tCol:s(),uOut:{value:new q},uSharp:{value:1},uGrain:{value:1},uLens:{value:1},uFr:{value:0}},depthTest:!1,depthWrite:!1});for(let e of[`down`,`up`])this.m[e].uniforms.tCol=s(),this.m[e].uniforms.uPix={value:new q};for(let e of[`taa`,`end`,`fu1`,`fu2`,`fu3`])this.m[e].uniforms.tCol=s()}u={tCol:{value:null},tDep:{value:null},uIVP:{value:new X},uPVP:{value:new X},uP:{value:new X},uIP:{value:new X},uCam:{value:new J},uPix:{value:new q},uSunUv:{value:new q},uBias:{value:0}};get mats(){return this.m}resize(e,t){let n=C3(e/t,this.settings.lens),r=Math.round(e*this.settings.scale*n[0]),i=Math.round(t*this.settings.scale*n[1]);if(this.ldr&&this.ldr.width===e&&this.ldr.height===t||(this.ldr?.dispose(),this.ldr=new er(e,t,{type:v,format:E,minFilter:a,magFilter:a,depthBuffer:!1})),r===this.w&&i===this.h)return;for(let e of[this.vel,this.main,this.ao,this.z1,this.z2,this.vol,this.comp,...this.hist??[],...this.bloom??[],...this.up??[],...this.refl??[],this.fuE,this.fuW,...this.fuA??[]])e?.dispose();this.w=r,this.h=i,this.main=a3(r,i,{depthBuffer:!0,minFilter:a,magFilter:a}),this.vel=a3(r,i,{minFilter:a,magFilter:a}),this.depth=new gc(r,i,_),this.main.depthTexture=this.depth;let o=r>>1,s=i>>1;this.ao=a3(o,s,{minFilter:a,magFilter:a});let c={format:k,type:_,minFilter:a,magFilter:a};this.z1=a3(o,s,c),this.z2=a3(r>>3,i>>3,c),this.vol=a3(o,s),this.comp=a3(r,i),this.hist=[a3(r,i),a3(r,i)],this.bloom=[],this.up=[];for(let e=0,t=o,n=s;e<7;e++,t>>=1,n>>=1)this.bloom.push(a3(t,n)),this.up.push(a3(t,n));this.refl=[0,1].map(()=>a3(o,s,{depthBuffer:!0}));let l=o>>1,d=s>>1,f={generateMipmaps:!0,minFilter:u};this.fuE=a3(l,d,f),this.fuW=a3(l,d,f),this.fuA=[];for(let e=0;e<7&&d>>e>2;e++)this.fuA.push(a3(l>>e,d>>e));this.reset=2}pass(e,t){E2(this.r,this.m[e],t)}post(e,t,n,r,i,a=null){let o=this.u,s=this.m,c=this.settings,l=new X().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u=new X().multiplyMatrices(t,e.matrixWorldInverse);o.tCol.value=this.main.texture,o.tDep.value=this.depth,o.uIVP.value.copy(u).invert(),o.uP.value.copy(t),o.uIP.value.copy(t).invert(),o.uCam.value.copy(e.position),o.uPix.value.set(1/this.w,1/this.h),o.uBias.value=c.exposure,this.reset&&this.pvp.copy(l),o.uPVP.value.copy(this.pvp);let d=this.G.uSunDir.value,f=new Tn(d.x,d.y,d.z,0).applyMatrix4(l);f.w>0?o.uSunUv.value.set(f.x/f.w*.5+.5,f.y/f.w*.5+.5):o.uSunUv.value.set(-9,-9),s.comp.uniforms.uAO.value=+!!c.occlusion,(c.occlusion||this.frame===0)&&(s.linz.uniforms.uFirst.value=1,s.linz.uniforms.tZ1.value=null,this.pass(`linz`,this.z1),s.linz.uniforms.uFirst.value=0,s.linz.uniforms.tZ1.value=this.z1.texture,this.pass(`linz`,this.z2),s.ao.uniforms.tZ1.value=this.z1.texture,s.ao.uniforms.tZ2.value=this.z2.texture,this.pass(`ao`,this.ao)),s.vol.uniforms.uFog.value=c.air?c.mist:0,this.pass(`vol`,this.vol),s.comp.uniforms.tAO.value=this.ao.texture,s.comp.uniforms.tVol.value=this.vol.texture,s.comp.uniforms.uHalf.value.set(1/this.ao.width,1/this.ao.height),this.pass(`comp`,this.comp);let p=this.hist[this.hi],m=this.hist[1-this.hi];s.taa.uniforms.tCol.value=this.comp.texture,s.taa.uniforms.tHist.value=p.texture,s.taa.uniforms.tVel.value=s.end.uniforms.tVel.value=this.vel.texture,s.taa.uniforms.uReset.value=+!!this.reset,s.taa.uniforms.uStill.value=this.still?1/this.still++:0,this.pass(`taa`,m),this.hi=1-this.hi;let h=m;for(let e=0;e<7;e++)s.down.uniforms.tCol.value=h.texture,s.down.uniforms.uPix.value.set(1/h.width,1/h.height),s.down.uniforms.uK.value=+(e===0),this.pass(`down`,this.bloom[e]),h=this.bloom[e];for(let e=5;e>=0;e--)s.up.uniforms.tCol.value=this.bloom[e].texture,s.up.uniforms.tLow.value=h.texture,s.up.uniforms.uPix.value.set(1/h.width,1/h.height),s.up.uniforms.uMix.value=.62,this.pass(`up`,this.up[e]),h=this.up[e];let g=this.frame%2;if(s.expo.uniforms.tLow.value=this.bloom[4].texture,s.expo.uniforms.tPrev.value=this.expo[1-g].texture,s.expo.uniforms.uDt.value=n,s.expo.uniforms.uReset.value=+!!this.reset,this.pass(`expo`,this.expo[g]),this.fu.value.z>0){s.fu1.uniforms.tCol.value=this.bloom[1].texture,s.fu1.uniforms.tExpo.value=this.expo[g].texture,this.pass(`fu1`,this.fuE),s.fu2.uniforms.tCol.value=this.fuE.texture,this.pass(`fu2`,this.fuW);let e=s.fu3.uniforms;e.tCol.value=this.fuE.texture,e.tW.value=this.fuW.texture;for(let t=this.fuA.length-1;t>=0;t--)e.uMip.value=t,e.uBase.value=+(t===this.fuA.length-1),e.tA.value=this.fuA[t+1]?.texture??null,this.pass(`fu3`,this.fuA[t])}let _=s.end.uniforms;_.tFus.value=this.fuA[0].texture,_.uFp.value.set(1/this.fuA[0].width,1/this.fuA[0].height),_.tCol.value=m.texture,_.tBloom.value=this.up[0].texture,_.tExpo.value=this.expo[g].texture,_.uOut.value.set(r,i),_.uOs.value.set(...C3(r/i,c.lens)),_.uLens.value=c.lens*S3,_.uBlur.value=c.blur*.3*Math.min(1.5,1/60/Math.max(n,.002)),this.pass(`end`,this.ldr);let v=s.outp.uniforms;v.tCol.value=this.ldr.texture,v.uOut.value.set(r,i),v.uSharp.value=c.sharpness,v.uGrain.value=c.grain,v.uLens.value=c.lens,v.uFr.value=this.frame,this.pass(`outp`,a),this.pvp.copy(l),this.reset&&this.reset--,this.frame++}},E3=(e,t)=>{let n=1,r=0;for(;e>0;)n/=t,r+=e%t*n,e=Math.floor(e/t);return r};function e6(e,t,n,r){let i=t%16+1;return e.elements[8]+=(E3(i,2)-.5)*2/n,e.elements[9]+=(E3(i,3)-.5)*2/r,e}var t6=class{scene=new gi;shared={uVP:{value:new X},uVP0:{value:new X},tDep:{value:null}};parts;constructor(e){this.scene.matrixWorldAutoUpdate=!1,this.parts=[...e].map(e=>{let t=e.matrix.clone(),n=new dd({name:`part velocity`,vertexShader:mv,fragmentShader:hv,uniforms:{...this.shared,uNow:{value:e.matrix},uBefore:{value:t}},side:2}),r=[...e.piece.geos.values()].map(e=>new gs(e,n));for(let e of r)e.frustumCulled=!1,this.scene.add(e);return{mover:e,before:t,meshes:r}})}render(e,t,n,r,i,a){let o=!1;for(let{mover:e,before:t,meshes:n}of this.parts){let r=!a&&!e.matrix.equals(t);o||=r;for(let e of n)e.visible=r}o&&(this.shared.tDep.value=n,this.shared.uVP0.value.copy(r),this.shared.uVP.value.copy(i),e.render(this.scene,t));for(let{mover:e,before:t}of this.parts)t.copy(e.matrix)}},n6=()=>{let e=new mc(Array.from({length:6},()=>{let e=new vs(new Uint8Array([0,0,0,255]),1,1);return e.needsUpdate=!0,e}));return e.needsUpdate=!0,e},r6=new X().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i6=new J(0,1,0),a6=[.03,.11],o6=class{r;G;plans=[0,1].map(()=>({t:{value:null},m:{value:new X}}));mirrors;cube;camCube;black=n6();cam=new gf;pl=new _o;c=new Tn;q=new Tn;cd=[1,1,0,0];phase=0;count=[0,0];constructor(e,t,n,r=!1){this.r=e,this.G=t,this.cube=new _p(r?128:256,{type:v,generateMipmaps:!0,minFilter:u}),this.camCube=new bf(.1,200,this.cube),t.uEnv={value:this.cube.texture},t.uEnvPos={value:new J(...n.reflectionProbe)};let{water:i,mirrors:a}=n;this.mirrors=[a?.puddles??null,a?.water??(i?{y:i.y,cells:i.sheets.map(e=>[...e,9])}:null)]}get uniforms(){let[e,t]=this.plans;return{uPlan0:e.t,uPlan1:t.t,uPlanM0:e.m,uPlanM1:t.m}}ambience(e,t=-1){let{G:n,r,camCube:i,cube:a}=this,o={outdoorExposure:n.uOutdoorExposure.value,n:n.uCapN.value,env:n.uEnv.value},s=n.uTorchCol.value.clone();i.position.copy(n.uEnvPos.value),i.updateMatrixWorld(!0),n.uOutdoorExposure.value=1,n.uTorchCol.value.set(0,0,0),n.uCapN.value=0,n.uRefl.value=1,n.uClipY.value=-99,n.uEnv.value=this.black,e.show(e=>e.role===`reflection`||!e.nearest&&!e.body,`panes`,!0),t<0?i.update(r,e.scene):(r.setRenderTarget(a,t),r.clear(),r.render(e.scene,i.children[t])),n.uEnv.value=o.env,n.uRefl.value=0,n.uTorchCol.value.copy(s),n.uCapN.value=o.n,n.uOutdoorExposure.value=o.outdoorExposure}oblique(e){let{cam:t,pl:n,c:r,q:i}=this;n.set(i6,-e).applyMatrix4(t.matrixWorldInverse),r.set(n.normal.x,n.normal.y,n.normal.z,n.constant);let a=t.projectionMatrix.elements;i.set((Math.sign(r.x)+a[8])/a[0],(Math.sign(r.y)+a[9])/a[5],-1,(1+a[10])/a[14]),r.multiplyScalar(2/r.dot(i)),a[2]=r.x,a[6]=r.y,a[10]=r.z+1,a[14]=r.w,t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}bounds(e,t){let{cd:n}=this,{y:r,cells:i,open:a}=this.mirrors[e],o=this.plans[e].m.value.elements,s=.55-this.G.uWet.value*.12,c=a6[e],l=a?!a(t):!1;n[0]=n[1]=1,n[2]=n[3]=0;for(let e of i){if(e[4]<s||e[5]&&l)continue;let t=1e9,i=1e9,a=-1e9,u=-1e9,d=0,f=0,p=0,m=(e,n)=>{t=Math.min(t,e),a=Math.max(a,e),i=Math.min(i,n),u=Math.max(u,n)};for(let t=0;t<5;t++){let n=e[t===1||t===2?2:0],i=e[t===2||t===3?3:1],a=o[0]*n+o[4]*r+o[8]*i+o[12],s=o[1]*n+o[5]*r+o[9]*i+o[13],c=o[3]*n+o[7]*r+o[11]*i+o[15];if(t&&c>.05!=p>.05){let e=(.05-p)/(c-p);m((d+(a-d)*e)/.05,(f+(s-f)*e)/.05)}c>.05&&m(a/c,s/c),d=a,f=s,p=c}a<-c||t>1+c||u<-c||i>1+c||(n[0]=Math.min(n[0],t-c),n[1]=Math.min(n[1],i-c),n[2]=Math.max(n[2],a+c),n[3]=Math.max(n[3],u+c))}for(let e=0;e<4;e++)n[e]=Math.min(1,Math.max(0,n[e]));return n[2]>n[0]&&n[3]>n[1]}mirror(e,t,n,r,i){let{cam:a,G:o,r:s,plans:c,cd:l}=this,{y:u,cells:d}=this.mirrors[e],f=n.position.clone(),p=new J(0,0,-1).applyQuaternion(n.quaternion),m=new J(0,1,0).applyQuaternion(n.quaternion);if(f.y=2*u-f.y,p.y*=-1,m.y*=-1,a.position.copy(f),a.up.copy(m),a.lookAt(f.clone().add(p)),e6(a.projectionMatrix.copy(n.projectionMatrix),this.count[e]++,r.width,r.height),a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a.updateMatrixWorld(!0),c[e].m.value.multiplyMatrices(r6,a.projectionMatrix).multiply(a.matrixWorldInverse),d.length&&!this.bounds(e,n.position))return!1;if(r.scissorTest=!!d.length,r.scissorTest){let e=Math.floor(l[0]*r.width),t=Math.floor(l[1]*r.height);r.scissor.set(e,t,Math.ceil(l[2]*r.width)-e,Math.ceil(l[3]*r.height)-t)}this.oblique(u-.01);let h=c.map(e=>e.t.value);for(let e of c)e.t.value=null;return o.uRefl.value=1,o.uClipY.value=u-.01,t.show(e=>e.body?i(e):e.role===`reflection`||!e.nearest,`panes`,!0),s.setRenderTarget(r),s.clear(),s.render(t.scene,a),o.uRefl.value=0,o.uClipY.value=-99,c.forEach((e,t)=>e.t.value=h[t]),c[e].t.value=r.texture,!0}render(e,t,n,r,i){let a=[0,1].filter(e=>{let n=this.mirrors[e];return n&&(n.active?n.active(t.position):t.position.y>n.y)}),o=r=>this.mirror(r,e,t,n[r],i);r?a.forEach(o):a.length===2?(this.phase^=1,o(this.phase)||o(this.phase^=1)):a.length&&o(a[0])}},s6=1.25,c6=65535,l6=2**-24,u6=Symbol(`SKIP_GENERATION`),d6={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[u6]:!1};function f6(e,t,n){return n.min.x=t[e],n.min.y=t[e+1],n.min.z=t[e+2],n.max.x=t[e+3],n.max.y=t[e+4],n.max.z=t[e+5],n}function p6(e){let t=-1,n=-1/0;for(let r=0;r<3;r++){let i=e[r+3]-e[r];i>n&&(n=i,t=r)}return t}function m6(e,t,n){for(let r=0;r<3;r++){let i=t[e+2*r],a=t[e+2*r+1],o=i-a,s=i+a;o<n[r]&&(n[r]=o),s>n[r+3]&&(n[r+3]=s)}}function h6(e){let t=e[3]-e[0],n=e[4]-e[1],r=e[5]-e[2];return 2*(t*n+n*r+r*t)}function g6(e,t){return t[e+15]===c6}function _6(e,t){return t[e+6]}function v6(e,t){return t[e+14]}function y6(e){return e+8}function b6(e,t){return e+t[e+6]*8}function x6(e,t){return t[e+7]}function S6(e){return e}function C6(e,t,n,r,i){let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0,d=1/0,f=1/0,p=1/0,m=-1/0,h=-1/0,g=-1/0,_=e.offset||0;for(let r=(t-_)*6,i=(t+n-_)*6;r<i;r+=6){let t=e[r+0],n=e[r+1],i=t-n,_=t+n;i<a&&(a=i),_>c&&(c=_),t<d&&(d=t),t>m&&(m=t);let v=e[r+2],y=e[r+3],b=v-y,x=v+y;b<o&&(o=b),x>l&&(l=x),v<f&&(f=v),v>h&&(h=v);let S=e[r+4],C=e[r+5],w=S-C,T=S+C;w<s&&(s=w),T>u&&(u=T),S<p&&(p=S),S>g&&(g=S)}r[0]=a,r[1]=o,r[2]=s,r[3]=c,r[4]=l,r[5]=u,i[0]=d,i[1]=f,i[2]=p,i[3]=m,i[4]=h,i[5]=g}var w6=8,T6=8,E6=new Int32Array(w6),eb=new Float32Array(48),tb=new Float32Array(48),nb=new Float32Array(6),rb=new Float32Array(6),ib=new Int32Array(T6),ab=new Float32Array(48);function ob(e,t,n,r){for(let i=0;i<3;i++){let a=t[e+2*i],o=t[e+2*i+1],s=a-o,c=a+o;s<n[r+i]&&(n[r+i]=s),c>n[r+i+3]&&(n[r+i+3]=c)}}function sb(e,t){let n=e[t+3]-e[t],r=e[t+4]-e[t+1],i=e[t+5]-e[t+2];return 2*(n*r+r*i+i*n)}var cb=2**32,lb=new Float32Array(6),ub=new Float32Array(6),db=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}},fb=new class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},pb,mb,hb=[],gb=new db(()=>new ia);function _b(e,t,n,r,i,a){pb=gb.getPrimitive(),mb=gb.getPrimitive(),hb.push(pb,mb),fb.setBuffer(e._roots[t]);let o=vb(0,e.geometry,n,r,i,a);fb.clearBuffer(),gb.releasePrimitive(pb),gb.releasePrimitive(mb),hb.pop(),hb.pop();let s=hb.length;return s>0&&(mb=hb[s-1],pb=hb[s-2]),o}function vb(e,t,n,r,i=null,a=0,o=0){let{float32Array:s,uint16Array:c,uint32Array:l}=fb,u=e*2;if(g6(u,c)){let t=_6(e,l),n=v6(u,c);return f6(S6(e),s,pb),r(t,n,!1,o,a+e/8,pb)}{let u=y6(e),d=b6(e,l),f=u,p=d,m,h,g,_;if(i&&(g=pb,_=mb,f6(S6(f),s,g),f6(S6(p),s,_),m=i(g),(h=i(_))<m)){f=d,p=u;let e=m;m=h,h=e,g=_}g||(g=pb,f6(S6(f),s,g));let v=g6(f*2,c),y=n(g,v,m,o+1,a+f/8),b;if(y===2){let e=w(f);b=r(e,T(f)-e,!0,o+1,a+f/8,g)}else b=y&&vb(f,t,n,r,i,a,o+1);if(b)return!0;_=mb,f6(S6(p),s,_);let x=g6(p*2,c),S=n(_,x,h,o+1,a+p/8),C;if(S===2){let e=w(p);C=r(e,T(p)-e,!0,o+1,a+p/8,_)}else C=S&&vb(p,t,n,r,i,a,o+1);return!!C;function w(e){let{uint16Array:t,uint32Array:n}=fb,r=e*2;for(;!g6(r,t);)e=y6(e),r=e*2;return _6(e,n)}function T(e){let{uint16Array:t,uint32Array:n}=fb,r=e*2;for(;!g6(r,t);)e=b6(e,n),r=e*2;return _6(e,n)+v6(r,t)}}}var yb=new fb.constructor,bb=new fb.constructor,xb=new db(()=>new ia),Sb=new ia,Cb=new ia,wb=new ia,Tb=new ia,Eb=!1;function e8(e,t,n,r,i,a=0,o=0,s=0,c=0,l=null,u=!1){let d,f;u?(d=bb,f=yb):(d=yb,f=bb);let p=d.float32Array,m=d.uint32Array,h=d.uint16Array,g=f.float32Array,_=f.uint32Array,v=f.uint16Array,y=e*2,b=t*2,x=g6(y,h),S=g6(b,v),C=!1;if(S&&x)C=u?i(_6(t,_),v6(t*2,v),_6(e,m),v6(e*2,h),c,o+t/8,s,a+e/8):i(_6(e,m),v6(e*2,h),_6(t,_),v6(t*2,v),s,a+e/8,c,o+t/8);else if(S){let l=xb.getPrimitive();f6(S6(t),g,l),l.applyMatrix4(n);let d=y6(e),f=b6(e,m);f6(S6(d),p,Sb),f6(S6(f),p,Cb);let h=l.intersectsBox(Sb),_=l.intersectsBox(Cb);C=h&&e8(t,d,r,n,i,o,a,c,s+1,l,!u)||_&&e8(t,f,r,n,i,o,a,c,s+1,l,!u),xb.releasePrimitive(l)}else{let d=y6(t),f=b6(t,_);f6(S6(d),g,wb),f6(S6(f),g,Tb);let h=l.intersectsBox(wb),v=l.intersectsBox(Tb);if(h&&v)C=e8(e,d,n,r,i,a,o,s,c+1,l,u)||e8(e,f,n,r,i,a,o,s,c+1,l,u);else if(h){if(x)C=e8(e,d,n,r,i,a,o,s,c+1,l,u);else{let t=xb.getPrimitive();t.copy(wb).applyMatrix4(n);let l=y6(e),f=b6(e,m);f6(S6(l),p,Sb),f6(S6(f),p,Cb);let h=t.intersectsBox(Sb),g=t.intersectsBox(Cb);C=h&&e8(d,l,r,n,i,o,a,c,s+1,t,!u)||g&&e8(d,f,r,n,i,o,a,c,s+1,t,!u),xb.releasePrimitive(t)}}else if(v){if(x)C=e8(e,f,n,r,i,a,o,s,c+1,l,u);else{let t=xb.getPrimitive();t.copy(Tb).applyMatrix4(n);let l=y6(e),d=b6(e,m);f6(S6(l),p,Sb),f6(S6(d),p,Cb);let h=t.intersectsBox(Sb),g=t.intersectsBox(Cb);C=h&&e8(f,l,r,n,i,o,a,c,s+1,t,!u)||g&&e8(f,d,r,n,i,o,a,c,s+1,t,!u),xb.releasePrimitive(t)}}}return C}var t8=new class{constructor(){let e=null,t=null,n=null,r=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(i,a)=>{if(r)throw Error(`BVHTraversalHelper: cannot call setBVH during an active traversal.`);this.root=a,this.buffer=e=i._roots[a],this.uint16Array=n=new Uint16Array(e),this.uint32Array=t=new Uint32Array(e)},this.reset=()=>{this.root=null,this.buffer=e=null,this.uint16Array=n=null,this.uint32Array=t=null},this.getRangeStart=e=>{let r=e*2;for(;!g6(r,n);)e=y6(e),r=e*2;return _6(e,t)},this.getRangeEnd=e=>{let r=e*2;for(;!g6(r,n);)e=b6(e,t),r=e*2;return _6(e,t)+v6(r,n)};let i=(e,r,a)=>{let o=g6(r*2,n);if(!e(a,o,r)&&!o){let n=y6(r),o=b6(r,t);i(e,n,a+1),i(e,o,a+1)}};this.traverseBuffer=e=>{if(r)throw Error(`BVHTraversalHelper: cannot start a traversal during an active traversal.`);r=!0;try{i(e,0,0)}finally{r=!1}},this.traverse=r=>{this.traverseBuffer((i,a,o)=>{if(a){let s=o*2,c=t[o+6],l=n[s+14];return r(i,a,new Float32Array(e,o*4,6),c,l)}{let n=x6(o,t);return r(i,a,new Float32Array(e,o*4,6),n)}})}}},n8=new ia,r8=new Float32Array(6);typeof window<`u`&&(window.__THREE_MESH_BVH__?console.warn(`three-mesh-bvh: Multiple instances of three-mesh-bvh being imported.`):window.__THREE_MESH_BVH__=`0.10.1`);var i8=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...d6,...e},function(e,t){let n=e.getRootRanges(t.range),r=n[0],i=n[n.length-1],a={offset:r.offset,count:i.offset+i.count-r.offset},o=new Float32Array(6*a.count);o.offset=a.offset,e.computePrimitiveBounds(a.offset,a.count,o),e._roots=n.map(n=>function(e,t,n,r,i,a){let{maxDepth:o,verbose:s,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:u,onProgress:d,useSharedArrayBuffer:f=!1}=i,p=e.primitiveBuffer,m=e.primitiveBufferStride,h=new(f?SharedArrayBuffer:ArrayBuffer)(32*Math.max(1,2*Math.ceil(r)-1)),g=new Float32Array(h),_=new Uint32Array(h),v=new Uint16Array(h),y=0,b=!1;return C6(t,n,r,lb,ub),S(n,r,0),h.slice(0,y*32);function x(e,t,n){let r=e*2;_[e+6]=t,v[r+14]=n,v[r+15]=c6,function(e){d&&d((e-a.offset)/a.count)}(t+n)}function S(e,n,r){let i=y++,a=i*8;g.set(lb,a),!b&&r>=o&&(b=!0,s&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let d=n>l;if(n<=c&&!d||r>=o){x(a,e,n);return}let f=function(e,t,n,r,i,a){let o=-1,s=0;if(a===0)(o=p6(t))!==-1&&(s=(t[o]+t[o+3])/2);else if(a===1)(o=p6(e))!==-1&&(s=function(e,t,n,r){let i=0,a=e.offset;for(let o=t,s=t+n;o<s;o++)i+=e[(o-a)*6+r*2];return i/n}(n,r,i,o));else if(a===2){let a=h6(e),c=s6*i,l=n.offset||0,u=(r-l)*6,d=(r+i-l)*6;for(let e=0;e<3;e++){let r=t[e],l=(t[e+3]-r)/w6;if(i<T6){for(let t=0;t<i;t++){let r=u+t*6,i=n[r+2*e],a=t;for(;a>0&&n[ib[a-1]+2*e]>i;)ib[a]=ib[a-1],a--;ib[a]=r}for(let e=0;e<3;e++)nb[e]=1/0,nb[e+3]=-1/0,rb[e]=1/0,rb[e+3]=-1/0;for(let e=i-1;e>=0;e--)m6(ib[e],n,rb),ab.set(rb,e*6);for(let t=0;t<i-1;t++){m6(ib[t],n,nb);let r=n[ib[t+1]+2*e];if(n[ib[t]+2*e]===r)continue;let l=t+1,u=i-l,d=h6(nb)/a,f=sb(ab,l*6)/a,p=1+s6*(d*l+f*u);p<c&&(o=e,c=p,s=r)}}else{for(let e=0;e<w6;e++){E6[e]=0;for(let t=0;t<3;t++)eb[e*6+t]=1/0,eb[e*6+t+3]=-1/0}for(let t=u;t<d;t+=6){let i=~~((n[t+2*e]-r)/l);i>=w6&&(i=7),E6[i]++,ob(t,n,eb,i*6)}for(let e=0;e<6;e++)tb[42+e]=eb[42+e];for(let e=6;e>=0;e--){let t=e*6,n=t+6;for(let e=0;e<3;e++)tb[t+e]=Math.min(eb[t+e],tb[n+e]),tb[t+e+3]=Math.max(eb[t+e+3],tb[n+e+3])}let t=0;for(let n=0;n<7;n++){let u=n*6,d=E6[n];if(d!==0)for(let e=0;e<3;e++)t===0?(nb[e]=eb[u+e],nb[e+3]=eb[u+e+3]):(nb[e]=Math.min(nb[e],eb[u+e]),nb[e+3]=Math.max(nb[e+3],eb[u+e+3]));t+=d;let f=0,p=0;t!==0&&(f=h6(nb)/a);let m=i-t;m!==0&&(p=sb(tb,u+6)/a);let h=1+s6*(f*t+p*m);h<c&&(o=e,c=h,s=r+l+n*l)}}}}else typeof a==`function`?{axis:o,pos:s}=a(e,t,n,r,i,n.offset):console.warn(`BVH: Invalid build strategy value ${a} used.`);return{axis:o,pos:s}}(lb,ub,t,e,n,u),h=f.axis===-1?-1:function(e,t,n,r,i,a){let o=r,s=r+i-1,c=a.pos,l=a.axis*2,u=n.offset||0;for(;;){for(;o<=s&&n[(o-u)*6+l]<c;)o++;for(;o<=s&&n[(s-u)*6+l]>=c;)s--;if(o<s){for(let n=0;n<t;n++){let r=e[o*t+n];e[o*t+n]=e[s*t+n],e[s*t+n]=r}for(let e=0;e<6;e++){let t=o-u,r=s-u,i=n[t*6+e];n[t*6+e]=n[r*6+e],n[r*6+e]=i}o++,s--}else return o}}(p,m,t,e,n,f);if(f.axis===-1||h===e||h===e+n){if(!d){x(a,e,n);return}f.axis=Math.max(0,p6(lb)),h=e+Math.max(1,Math.floor(n/2))}_[a+7]=f.axis;let v=h-e;C6(t,e,v,lb,ub),S(e,v,r+1);let C=y-i;if(C>cb)throw Error(`MeshBVH: Cannot store relative child node offset greater than 32 bits.`);_[a+6]=C;let w=n-v;C6(t,h,w,lb,ub),S(h,w,r+1)}}(e,o,n.offset,n.count,t,a))}(this,e)}getRootRanges(){throw Error(`BVH: getRootRanges() not implemented`)}writePrimitiveBounds(){throw Error(`BVH: writePrimitiveBounds() not implemented`)}writePrimitiveRangeBounds(e,t,n,r){let i=1/0,a=1/0,o=1/0,s=-1/0,c=-1/0,l=-1/0;for(let n=e,r=e+t;n<r;n++){this.writePrimitiveBounds(n,r8,0);let[e,t,r,u,d,f]=r8;e<i&&(i=e),u>s&&(s=u),t<a&&(a=t),d>c&&(c=d),r<o&&(o=r),f>l&&(l=f)}return n[r+0]=i,n[r+1]=a,n[r+2]=o,n[r+3]=s,n[r+4]=c,n[r+5]=l,n}computePrimitiveBounds(e,t,n){let r=n.offset||0;for(let i=e,a=e+t;i<a;i++){this.writePrimitiveBounds(i,r8,0);let[e,t,a,o,s,c]=r8,l=(e+o)/2,u=(t+s)/2,d=(a+c)/2,f=(o-e)/2,p=(s-t)/2,m=(c-a)/2,h=(i-r)*6;n[h+0]=l,n[h+1]=f+(Math.abs(l)+f)*l6,n[h+2]=u,n[h+3]=p+(Math.abs(u)+p)*l6,n[h+4]=d,n[h+5]=m+(Math.abs(d)+m)*l6}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(t=>t+e>=2**16)){let e=t.buffer.constructor;(t=new Uint32Array(new e(4*t.length))).set(this._indirectBuffer),this._indirectBuffer=t}for(let n=0,r=t.length;n<r;n++)t[n]+=e}else{let t=this._roots;for(let n=0;n<t.length;n++){let r=t[n],i=new Uint32Array(r),a=new Uint16Array(r),o=r.byteLength/32;for(let t=0;t<o;t++){let n=8*t;g6(2*n,a)&&(i[n+6]+=e)}}}}traverse(e,t=0){t8.setBVH(this,t),t8.traverse(e),t8.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n),a=new Float32Array(n),o=n.byteLength/32;for(let e=o-1;e>=0;e--){let t=e*8,n=t*2;if(g6(n,i)){let e=_6(t,r),o=v6(n,i);this.writePrimitiveRangeBounds(e,o,r8,0),a.set(r8,t)}else{let e=y6(t),n=b6(t,r);for(let r=0;r<3;r++){let i=a[e+r],o=a[e+r+3],s=a[n+r],c=a[n+r+3];a[t+r]=i<s?i:s,a[t+r+3]=o>c?o:c}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(t=>{f6(0,new Float32Array(t),n8),e.union(n8)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:r,intersectsPrimitive:i,scratchPrimitive:a,iterate:o}=e;if(r&&i){let e=r;r=(t,n,r,s,c)=>e(t,n,r,s,c)?!0:o(t,n,this,i,r,s,a)}else r||=i?(e,t,n,r)=>o(e,t,this,i,n,r,a):(e,t,n)=>n;let s=!1,c=0,l=this._roots;for(let e=0,i=l.length;e<i;e++){let i=l[e];if(s=_b(this,e,n,r,t,c))break;c+=i.byteLength/32}return s}bvhcast(e,t,n){let{intersectsRanges:r}=n;return function(e,t,n,r){if(Eb)throw Error(`MeshBVH: Recursive calls to bvhcast not supported.`);Eb=!0;let i=e._roots,a=t._roots,o,s=0,c=0,l=new X().copy(n).invert();for(let e=0,t=i.length;e<t;e++){yb.setBuffer(i[e]),c=0;let t=xb.getPrimitive();f6(S6(0),yb.float32Array,t),t.applyMatrix4(l);for(let e=0,i=a.length;e<i&&(bb.setBuffer(a[e]),o=e8(0,0,n,l,r,s,c,0,0,t),bb.clearBuffer(),c+=a[e].byteLength/32,!o);e++);if(xb.releasePrimitive(t),yb.clearBuffer(),s+=i[e].byteLength/32,o)break}return Eb=!1,o}(this,e,t,r)}};function a8(e){return e.index?e.index.count:e.attributes.position.count}function o8(e){return a8(e)/3}function s8(e,t=ArrayBuffer){return e>65535?new Uint32Array(new t(4*e)):new Uint16Array(new t(2*e))}function c8(e,t,n){let r=function(e,t,n){let r=a8(e)/n,i=t||e.drawRange,a=i.start/n,o=(i.start+i.count)/n,s=Math.max(0,a),c=Math.min(r,o)-s;return{offset:Math.floor(s),count:Math.floor(c)}}(e,t,n),i=function(e,t){return e.groups.map(e=>({offset:e.start/t,count:e.count/t}))}(e,n);if(!i.length)return[r];let a=[],o=r.offset,s=r.offset+r.count,c=a8(e)/n,l=[];for(let e of i){let{offset:t,count:n}=e,r=t,i=t+(isFinite(n)?n:c-t);r<s&&i>o&&(l.push({pos:Math.max(o,r),isStart:!0}),l.push({pos:Math.min(s,i),isStart:!1}))}l.sort((e,t)=>e.pos===t.pos?e.type===`end`?-1:1:e.pos-t.pos);let u=0,d=null;for(let e of l){let t=e.pos;u!==0&&t!==d&&a.push({offset:d,count:t-d}),u+=e.isStart?1:-1,d=t}return a}var l8=class extends i8{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(!e.isBufferGeometry)throw Error(`BVH: Only BufferGeometries are supported.`);if(e.index&&e.index.isInterleavedBufferAttribute)throw Error(`BVH: InterleavedBufferAttribute is not supported for the index attribute.`);if(t.useSharedArrayBuffer&&typeof SharedArrayBuffer>`u`)throw Error(`BVH: SharedArrayBuffer is not available.`);super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?e=>this._indirectBuffer[e]:e=>e,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,(t={...d6,...t})[u6]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let r=function(e,t){let n=e[e.length-1],r=n.offset+n.count>2**16,i=e.reduce((e,t)=>e+t.count,0),a=r?4:2,o=t?new SharedArrayBuffer(i*a):new ArrayBuffer(i*a),s=r?new Uint32Array(o):new Uint16Array(o),c=0;for(let t=0;t<e.length;t++){let{offset:n,count:r}=e[t];for(let e=0;e<r;e++)s[c+e]=n+e;c+=r}return s}(c8(t,e.range,n),e.useSharedArrayBuffer);this._indirectBuffer=r}else{let n=t;if(!n.index){let t=n.attributes.position.count,r=s8(t,e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer);n.setIndex(new Ca(r,1));for(let e=0;e<t;e++)r[e]=e}}super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new ia))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:c8(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw Error(`BVH: raycastObject3D() not implemented`)}},u8=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,r=-1/0;for(let i=0,a=e.length;i<a;i++){let a=e[i][t];n=a<n?a:n,r=a>r?a:r}this.min=n,this.max=r}setFromPoints(e,t){let n=1/0,r=-1/0;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=e.dot(a);n=o<n?o:n,r=o>r?o:r}this.min=n,this.max=r}isSeparated(e){return this.min>e.max||e.min>this.max}};u8.prototype.setFromBox=(function(){let e=new J;return function(t,n){let r=n.min,i=n.max,a=1/0,o=-1/0;for(let n=0;n<=1;n++)for(let s=0;s<=1;s++)for(let c=0;c<=1;c++){e.x=r.x*n+i.x*(1-n),e.y=r.y*s+i.y*(1-s),e.z=r.z*c+i.z*(1-c);let l=t.dot(e);a=Math.min(l,a),o=Math.max(l,o)}this.min=a,this.max=o}})();var d8=(function(){let e=new J,t=new J,n=new J;return function(r,i,a){let o=r.start,s=e,c=i.start,l=t;n.subVectors(o,c),e.subVectors(r.end,r.start),t.subVectors(i.end,i.start);let u=n.dot(l),d=l.dot(s),f=l.dot(l),p=n.dot(s),m=s.dot(s)*f-d*d,h,g;h=m===0?0:(u*d-p*f)/m,g=(u+h*d)/f,a.x=h,a.y=g}})(),f8=(function(){let e=new q,t=new J,n=new J;return function(r,i,a,o){d8(r,i,e);let s=e.x,c=e.y;if(s>=0&&s<=1&&c>=0&&c<=1)r.at(s,a),i.at(c,o);else if(s>=0&&s<=1)c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);else if(c>=0&&c<=1)s<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);else{let e,l;e=s<0?r.start:r.end,l=c<0?i.start:i.end;let u=t,d=n;if(r.closestPointToPoint(l,!0,t),i.closestPointToPoint(e,!0,n),u.distanceToSquared(l)<=d.distanceToSquared(e)){a.copy(u),o.copy(l);return}a.copy(e),o.copy(d)}}})(),p8=(function(){let e=new J,t=new J,n=new _o,r=new fp;return function(i,a){let{radius:o,center:s}=i,{a:c,b:l,c:u}=a;if(r.start=c,r.end=l,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o||(r.start=c,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o)||(r.start=l,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o))return!0;let d=a.getPlane(n);if(Math.abs(d.distanceToPoint(s))<=o){let e=d.projectPoint(s,t);if(a.containsPoint(e))return!0}return!1}})(),m8=[`x`,`y`,`z`],h8=1e-15,g8=h8*h8;function _8(e){return Math.abs(e)<h8}var v8=class extends ra{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=[,,,,].fill().map(()=>new J),this.satBounds=[,,,,].fill().map(()=>new u8),this.points=[this.a,this.b,this.c],this.plane=new _o,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new fp,this.needsUpdate=!0}intersectsSphere(e){return p8(e,this)}update(){let e=this.a,t=this.b,n=this.c,r=this.points,i=this.satAxes,a=this.satBounds,o=i[0],s=a[0];this.getNormal(o),s.setFromPoints(o,r);let c=i[1],l=a[1];c.subVectors(e,t),l.setFromPoints(c,r);let u=i[2],d=a[2];u.subVectors(t,n),d.setFromPoints(u,r);let f=i[3],p=a[3];f.subVectors(n,e),p.setFromPoints(f,r);let m=c.length(),h=u.length(),g=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,m<h8?h<h8||g<h8?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):h<h8?g<h8?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):g<h8&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}};v8.prototype.closestPointToSegment=(function(){let e=new J,t=new J,n=new fp;return function(r,i=null,a=null){this.needsUpdate&&this.update();let{start:o,end:s}=r,c=this.points,l,u=1/0;if(this.plane.distanceToPoint(o)*this.plane.distanceToPoint(s)<0&&this.plane.intersectLine(r,e)!==null&&this.containsPoint(e))return i&&i.copy(e),a&&a.copy(e),0;for(let o=0;o<3;o++){let s=(o+1)%3;n.start.copy(c[o]),n.end.copy(c[s]),f8(n,r,e,t),(l=e.distanceToSquared(t))<u&&(u=l,i&&i.copy(e),a&&a.copy(t))}return this.closestPointToPoint(o,e),(l=o.distanceToSquared(e))<u&&(u=l,i&&i.copy(e),a&&a.copy(o)),this.closestPointToPoint(s,e),(l=s.distanceToSquared(e))<u&&(u=l,i&&i.copy(e),a&&a.copy(s)),Math.sqrt(u)}})(),v8.prototype.intersectsTriangle=(function(){let e=new v8,t=new u8,n=new u8,r=new J,i=new J,a=new J,o=new J,s=new fp,c=new fp,l=new J,u=new q,d=new q;function f(e,i,a,s){let c=r;!e.isDegenerateIntoPoint&&!e.isDegenerateIntoSegment?c.copy(e.plane.normal):c.copy(i.plane.normal);let l=e.satBounds,u=e.satAxes;for(let r=1;r<4;r++){let a=l[r],s=u[r];if(t.setFromPoints(s,i.points),a.isSeparated(t)||(o.copy(c).cross(s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}let d=i.satBounds,f=i.satAxes;for(let r=1;r<4;r++){let a=d[r],s=f[r];if(t.setFromPoints(s,e.points),a.isSeparated(t)||(o.crossVectors(c,s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}return a&&(s||console.warn(`ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0.`),a.start.set(0,0,0),a.end.set(0,0,0)),!0}function p(e,t,n,r,i,a,o,s,c,l,u){let d=o/(o-s);l.x=r+(i-r)*d,u.start.subVectors(t,e).multiplyScalar(d).add(e),d=o/(o-c),l.y=r+(a-r)*d,u.end.subVectors(n,e).multiplyScalar(d).add(e)}function m(e,t,n,r,i,a,o,s,c,l,u){if(i>0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else if(a>0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(s*c>0||o!=0)p(e.a,e.b,e.c,t,n,r,o,s,c,l,u);else if(s!=0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(c!=0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else return!0;return!1}function h(e,t,n,i){let a=t.degenerateSegment,o=e.plane.distanceToPoint(a.start),s=e.plane.distanceToPoint(a.end);return _8(o)?_8(s)?f(e,t,n,i):(n&&(n.start.copy(a.start),n.end.copy(a.start)),e.containsPoint(a.start)):_8(s)?(n&&(n.start.copy(a.end),n.end.copy(a.end)),e.containsPoint(a.end)):e.plane.intersectLine(a,r)!=null&&(n&&(n.start.copy(r),n.end.copy(r)),e.containsPoint(r))}function g(e,t,n){let r=t.a;return _8(e.plane.distanceToPoint(r))&&e.containsPoint(r)?(n&&(n.start.copy(r),n.end.copy(r)),!0):!1}function _(e,t,n){let i=e.degenerateSegment,a=t.a;return i.closestPointToPoint(a,!0,r),a.distanceToSquared(r)<g8&&(n&&(n.start.copy(a),n.end.copy(a)),!0)}return function(t,n=null,o=!1){this.needsUpdate&&this.update(),t.isExtendedTriangle?t.needsUpdate&&t.update():(e.copy(t),e.update(),t=e);let p=function(e,t,n,o){if(e.isDegenerateIntoSegment){if(t.isDegenerateIntoSegment){let o=e.degenerateSegment,s=t.degenerateSegment,c=i,l=a;o.delta(c),s.delta(l);let u=r.subVectors(s.start,o.start),d=c.x*l.y-c.y*l.x;if(_8(d))return!1;let f=(u.x*l.y-u.y*l.x)/d,p=-(c.x*u.y-c.y*u.x)/d;return f<0||f>1||p<0||p>1?!1:_8(o.start.z+c.z*f-(s.start.z+l.z*p))?(n&&(n.start.copy(o.start).addScaledVector(c,f),n.end.copy(o.start).addScaledVector(c,f)),!0):!1}return t.isDegenerateIntoPoint?_(e,t,n):h(t,e,n,o)}if(e.isDegenerateIntoPoint)return t.isDegenerateIntoPoint?t.a.distanceToSquared(e.a)<g8&&(n&&(n.start.copy(e.a),n.end.copy(e.a)),!0):t.isDegenerateIntoSegment?_(t,e,n):g(t,e,n);if(t.isDegenerateIntoPoint)return g(e,t,n);if(t.isDegenerateIntoSegment)return h(e,t,n,o)}(this,t,n,o);if(p!==void 0)return p;let v=this.plane,y=t.plane,b=y.distanceToPoint(this.a),x=y.distanceToPoint(this.b),S=y.distanceToPoint(this.c);_8(b)&&(b=0),_8(x)&&(x=0),_8(S)&&(S=0);let C=b*x,w=b*S;if(C>0&&w>0)return!1;let T=v.distanceToPoint(t.a),E=v.distanceToPoint(t.b),D=v.distanceToPoint(t.c);_8(T)&&(T=0),_8(E)&&(E=0),_8(D)&&(D=0);let O=T*E,k=T*D;if(O>0&&k>0)return!1;i.copy(v.normal),a.copy(y.normal);let A=i.cross(a),j=0,M=Math.abs(A.x),N=Math.abs(A.y);N>M&&(M=N,j=1),Math.abs(A.z)>M&&(j=2);let P=m8[j],ee=this.a[P],F=this.b[P],I=this.c[P],L=t.a[P],te=t.b[P],R=t.c[P];if(m(this,ee,F,I,C,w,b,x,S,u,s)||m(t,L,te,R,O,k,T,E,D,d,c))return f(this,t,n,o);if(u.y<u.x){let e=u.y;u.y=u.x,u.x=e,l.copy(s.start),s.start.copy(s.end),s.end.copy(l)}if(d.y<d.x){let e=d.y;d.y=d.x,d.x=e,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<d.x||d.y<u.x?!1:(n&&(d.x>u.x?n.start.copy(c.start):n.start.copy(s.start),d.y<u.y?n.end.copy(c.end):n.end.copy(s.end)),!0)}})(),v8.prototype.distanceToPoint=(function(){let e=new J;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),v8.prototype.distanceToTriangle=(function(){let e=new J,t=new J,n=[`a`,`b`,`c`],r=new fp,i=new fp;return function(a,o=null,s=null){let c=o||s?r:null;if(this.intersectsTriangle(a,c,!0))return(o||s)&&(o&&c.getCenter(o),s&&c.getCenter(s)),0;let l=1/0;for(let t=0;t<3;t++){let r,i=n[t],c=a[i];this.closestPointToPoint(c,e),(r=c.distanceToSquared(e))<l&&(l=r,o&&o.copy(e),s&&s.copy(c));let u=this[i];a.closestPointToPoint(u,e),(r=u.distanceToSquared(e))<l&&(l=r,o&&o.copy(u),s&&s.copy(e))}for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];r.set(this[u],this[d]);for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];i.set(a[u],a[d]),f8(r,i,e,t);let f=e.distanceToSquared(t);f<l&&(l=f,o&&o.copy(e),s&&s.copy(t))}}return Math.sqrt(l)}})();var y8=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new J,this.max=new J,this.matrix=new X,this.invMatrix=new X,this.points=Array(8).fill().map(()=>new J),this.satAxes=[,,,].fill().map(()=>new J),this.satBounds=[,,,].fill().map(()=>new u8),this.alignedSatBounds=[,,,].fill().map(()=>new u8),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};y8.prototype.update=function(){let e=this.matrix,t=this.min,n=this.max,r=this.points;for(let i=0;i<=1;i++)for(let a=0;a<=1;a++)for(let o=0;o<=1;o++){let s=r[+i|2*a|4*o];s.x=i?n.x:t.x,s.y=a?n.y:t.y,s.z=o?n.z:t.z,s.applyMatrix4(e)}let i=this.satBounds,a=this.satAxes,o=r[0];for(let e=0;e<3;e++){let t=a[e],n=i[e],s=r[1<<e];t.subVectors(o,s),n.setFromPoints(t,r)}let s=this.alignedSatBounds;s[0].setFromPointsField(r,`x`),s[1].setFromPointsField(r,`y`),s[2].setFromPointsField(r,`z`),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1},y8.prototype.intersectsBox=(function(){let e=new u8;return function(t){this.needsUpdate&&this.update();let n=t.min,r=t.max,i=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(e.min=n.x,e.max=r.x,o[0].isSeparated(e)||(e.min=n.y,e.max=r.y,o[1].isSeparated(e))||(e.min=n.z,e.max=r.z,o[2].isSeparated(e)))return!1;for(let n=0;n<3;n++){let r=a[n],o=i[n];if(e.setFromBox(r,t),o.isSeparated(e))return!1}return!0}})(),y8.prototype.intersectsTriangle=(function(){let e=new v8,t=[,,,],n=new u8,r=new u8,i=new J;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(e.copy(a),e.update(),a=e);let o=this.satBounds,s=this.satAxes;t[0]=a.a,t[1]=a.b,t[2]=a.c;for(let e=0;e<3;e++){let r=o[e],i=s[e];if(n.setFromPoints(i,t),r.isSeparated(n))return!1}let c=a.satBounds,l=a.satAxes,u=this.points;for(let e=0;e<3;e++){let t=c[e],r=l[e];if(n.setFromPoints(r,u),t.isSeparated(n))return!1}for(let e=0;e<3;e++){let a=s[e];for(let e=0;e<4;e++){let o=l[e];if(i.crossVectors(a,o),n.setFromPoints(i,t),r.setFromPoints(i,u),n.isSeparated(r))return!1}}return!0}})(),y8.prototype.closestPointToPoint=function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t},y8.prototype.distanceToPoint=(function(){let e=new J;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),y8.prototype.distanceToBox=(function(){let e=[`x`,`y`,`z`],t=Array(12).fill().map(()=>new fp),n=Array(12).fill().map(()=>new fp),r=new J,i=new J;return function(a,o=0,s=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(s||c)&&(a.getCenter(i),this.closestPointToPoint(i,r),a.clampPoint(r,i),s&&s.copy(r),c&&c.copy(i)),0;let l=o*o,u=a.min,d=a.max,f=this.points,p=1/0;for(let e=0;e<8;e++){let t=f[e];i.copy(t).clamp(u,d);let n=t.distanceToSquared(i);if(n<p&&(p=n,s&&s.copy(t),c&&c.copy(i),n<l))return Math.sqrt(n)}let m=0;for(let r=0;r<3;r++)for(let i=0;i<=1;i++)for(let a=0;a<=1;a++){let o=(r+1)%3,s=(r+2)%3,c=i<<o|a<<s,l=1<<r|i<<o|a<<s,p=f[c],h=f[l];t[m].set(p,h);let g=e[r],_=e[o],v=e[s],y=n[m],b=y.start,x=y.end;b[g]=u[g],b[_]=i?u[_]:d[_],b[v]=a?u[v]:d[v],x[g]=d[g],x[_]=i?u[_]:d[_],x[v]=a?u[v]:d[v],m++}for(let e=0;e<=1;e++)for(let t=0;t<=1;t++)for(let n=0;n<=1;n++){i.x=e?d.x:u.x,i.y=t?d.y:u.y,i.z=n?d.z:u.z,this.closestPointToPoint(i,r);let a=i.distanceToSquared(r);if(a<p&&(p=a,s&&s.copy(r),c&&c.copy(i),a<l))return Math.sqrt(a)}for(let e=0;e<12;e++){let a=t[e];for(let e=0;e<12;e++){f8(a,n[e],r,i);let t=r.distanceToSquared(i);if(t<p&&(p=t,s&&s.copy(r),c&&c.copy(i),t<l))return Math.sqrt(t)}}return Math.sqrt(p)}})();var b8=new class extends db{constructor(){super(()=>new v8)}},x8=new J,S8=new J;function C8(e,t,n={},r=0,i=1/0){let a=r*r,o=i*i,s=1/0,c=null;if(e.shapecast({boundsTraverseOrder:e=>(x8.copy(t).clamp(e.min,e.max),x8.distanceToSquared(t)),intersectsBounds:(e,t,n)=>n<s&&n<o,intersectsTriangle:(e,n)=>{e.closestPointToPoint(t,x8);let r=t.distanceToSquared(x8);return r<s&&(S8.copy(x8),s=r,c=n),r<a}}),s===1/0)return null;let l=Math.sqrt(s);return n.point?n.point.copy(S8):n.point=S8.clone(),n.distance=l,n.faceIndex=c,n}var w8=!0,T8=new J,E8=new J,ex=new J,tx=new q,nx=new q,rx=new q,ix=new J,ax=new J,ox=new J,sx=new J;function cx(e,t,n,r,i,a,o,s,c,l,u){T8.fromBufferAttribute(t,a),E8.fromBufferAttribute(t,o),ex.fromBufferAttribute(t,s);let d=function(e,t,n,r,i,a,o,s){if((a===1?e.intersectTriangle(r,n,t,!0,i):e.intersectTriangle(t,n,r,a!==2,i))===null)return null;let c=e.origin.distanceTo(i);return c<o||c>s?null:{distance:c,point:i.clone()}}(e,T8,E8,ex,sx,c,l,u);if(d){if(r){tx.fromBufferAttribute(r,a),nx.fromBufferAttribute(r,o),rx.fromBufferAttribute(r,s),d.uv=new q;let e=ra.getInterpolation(sx,T8,E8,ex,tx,nx,rx,d.uv);w8||(d.uv=e)}if(i){tx.fromBufferAttribute(i,a),nx.fromBufferAttribute(i,o),rx.fromBufferAttribute(i,s),d.uv1=new q;let e=ra.getInterpolation(sx,T8,E8,ex,tx,nx,rx,d.uv1);w8||(d.uv1=e)}if(n){ix.fromBufferAttribute(n,a),ax.fromBufferAttribute(n,o),ox.fromBufferAttribute(n,s),d.normal=new J;let t=ra.getInterpolation(sx,T8,E8,ex,ix,ax,ox,d.normal);d.normal.dot(e.direction)>0&&d.normal.multiplyScalar(-1),w8||(d.normal=t)}let t={a,b:o,c:s,normal:new J,materialIndex:0};if(ra.getNormal(T8,E8,ex,t.normal),d.face=t,d.faceIndex=a,w8){let e=new J;ra.getBarycoord(sx,T8,E8,ex,e),d.barycoord=e}}return d}function lx(e){return e&&e.isMaterial?e.side:e}function ux(e,t,n,r,i,a,o){let s=r*3,c=s+0,l=s+1,u=s+2,{index:d,groups:f}=e;e.index&&(c=d.getX(c),l=d.getX(l),u=d.getX(u));let{position:p,normal:m,uv:h,uv1:g}=e.attributes;if(Array.isArray(t)){let e=r*3;for(let s=0,d=f.length;s<d;s++){let{start:d,count:_,materialIndex:v}=f[s];if(e>=d&&e<d+_){let e=lx(t[v]),s=cx(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=v,i)i.push(s);else return s}}}}else{let e=lx(t),s=cx(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=0,i)i.push(s);else return s}}return null}function dx(e,t,n,r){let i=e.a,a=e.b,o=e.c,s=t,c=t+1,l=t+2;n&&(s=n.getX(s),c=n.getX(c),l=n.getX(l)),i.x=r.getX(s),i.y=r.getY(s),i.z=r.getZ(s),a.x=r.getX(c),a.y=r.getY(c),a.z=r.getZ(c),o.x=r.getX(l),o.y=r.getY(l),o.z=r.getZ(l)}function fx(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let n=e,s=t+e;n<s;n++){let e;if(e=n,dx(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function px(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(e,n,a=!1){let l=e*2;if(g6(l,s)){let t=_6(e,o),n=v6(l,s),a=1/0,u=1/0,d=1/0,f=-1/0,p=-1/0,m=-1/0;for(let e=3*t,o=3*(t+n);e<o;e++){let t=r[e],n=i.getX(t),o=i.getY(t),s=i.getZ(t);n<a&&(a=n),n>f&&(f=n),o<u&&(u=o),o>p&&(p=o),s<d&&(d=s),s>m&&(m=s)}return c[e+0]!==a||c[e+1]!==u||c[e+2]!==d||c[e+3]!==f||c[e+4]!==p||c[e+5]!==m?(c[e+0]=a,c[e+1]=u,c[e+2]=d,c[e+3]=f,c[e+4]=p,c[e+5]=m,!0):!1}{let r=y6(e),i=b6(e,o),s=a,l=!1,u=!1;if(t){if(!s){let e=r/8+n/32,a=i/8+n/32;l=t.has(e),u=t.has(a),s=!l&&!u}}else l=!0,u=!0;let f=s||l,p=s||u,m=!1;f&&(m=d(r,n,s));let h=!1;p&&(h=d(i,n,s));let g=m||h;if(g)for(let t=0;t<3;t++){let n=r+t,a=i+t,o=c[n],s=c[n+3],l=c[a],u=c[a+3];c[e+t]=o<l?o:l,c[e+t+3]=s>u?s:u}return g}}}function mx(e,t,n,r,i){let a,o,s,c,l,u,d=1/n.direction.x,f=1/n.direction.y,p=1/n.direction.z,m=n.origin.x,h=n.origin.y,g=n.origin.z,_=t[e],v=t[e+3],y=t[e+1],b=t[e+3+1],x=t[e+2],S=t[e+3+2];return d>=0?(a=(_-m)*d,o=(v-m)*d):(a=(v-m)*d,o=(_-m)*d),f>=0?(s=(y-h)*f,c=(b-h)*f):(s=(b-h)*f,c=(y-h)*f),a>c||s>o||((s>a||isNaN(a))&&(a=s),(c<o||isNaN(o))&&(o=c),p>=0?(l=(x-g)*p,u=(S-g)*p):(l=(S-g)*p,u=(x-g)*p),a>u||l>o)?!1:((l>a||a!==a)&&(a=l),(u<o||o!==o)&&(o=u),a<=i&&o>=r)}function hx(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let s=e,u=t+e;s<u;s++){let e;if(e=n.resolveTriangleIndex(s),dx(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function gx(e,t,n,r,i,a,o){fb.setBuffer(e._roots[t]),mx(0,fb.float32Array,r,a,o)&&_x(0,e,n,r,i,a,o),fb.clearBuffer()}function _x(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=fb,u=e*2;if(g6(u,c)){let s=_6(e,l),d=v6(u,c),{geometry:f,_indirectBuffer:p}=t;for(let e=s,t=s+d;e<t;e++)ux(f,n,r,e,i,a,o)}else{let c=y6(e);mx(c,s,r,a,o)&&_x(c,t,n,r,i,a,o);let u=b6(e,l);mx(u,s,r,a,o)&&_x(u,t,n,r,i,a,o)}}var vx=[`x`,`y`,`z`];function yx(e,t,n,r,i,a){fb.setBuffer(e._roots[t]);let o=null;return mx(0,fb.float32Array,r,i,a)&&(o=bx(0,e,n,r,i,a)),fb.clearBuffer(),o}function bx(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=fb,l=e*2;if(g6(l,s))return function(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,c=r+i;e<c;e++){let r;(r=ux(s,t,n,e,null,a,o))&&r.distance<l&&(u=r,l=r.distance)}return u}(t,n,r,_6(e,c),v6(l,s),i,a);{let s=x6(e,c),l=vx[s],u=r.direction[l]>=0,d,f;u?(d=y6(e),f=b6(e,c)):(d=b6(e,c),f=y6(e));let p=mx(d,o,r,i,a)?bx(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=mx(f,o,r,i,a)?bx(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var xx=new ia,Sx=new v8,Cx=new v8,wx=new X,Tx=new y8,Ex=new y8;function e5(e,t,n,r){fb.setBuffer(e._roots[t]);let i=t5(0,e,n,r);return fb.clearBuffer(),i}function t5(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=fb,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),Tx.set(n.boundingBox.min,n.boundingBox.max,r),i=Tx),g6(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=_6(e,s),m=v6(c,o);if(wx.copy(r).invert(),n.boundsTree)return f6(S6(e),a,Ex),Ex.matrix.copy(wx),Ex.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>Ex.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let t=p*3,n=(m+p)*3;t<n;t+=3)if(dx(Cx,t,l,u),Cx.needsUpdate=!0,e.intersectsTriangle(Cx))return!0;return!1}});{let e=o8(n);for(let t=p*3,n=(m+p)*3;t<n;t+=3){dx(Sx,t,l,u),Sx.a.applyMatrix4(wx),Sx.b.applyMatrix4(wx),Sx.c.applyMatrix4(wx),Sx.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(dx(Cx,t,d,f),Cx.needsUpdate=!0,Sx.intersectsTriangle(Cx))return!0}}}else{let o=y6(e),c=b6(e,s);return f6(S6(o),a,xx),!!(i.intersectsBox(xx)&&t5(o,t,n,r,i)||(f6(S6(c),a,xx),i.intersectsBox(xx)&&t5(c,t,n,r,i)))}}var n5=new X,r5=new y8,i5=new y8,a5=new J,o5=new J,s5=new J,c5=new J;function l5(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),r5.set(t.boundingBox.min,t.boundingBox.max,n),r5.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=b8.getPrimitive(),p=b8.getPrimitive(),m=a5,h=o5,g=null,_=null;i&&(g=s5,_=c5);let v=1/0,y=null,b=null;return n5.copy(n).invert(),i5.matrix.copy(n5),e.shapecast({boundsTraverseOrder:e=>r5.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(i5.min.copy(e.min),i5.max.copy(e.max),i5.needsUpdate=!0),!0),intersectsRange:(e,r)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:e=>i5.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,i)=>{for(let o=t,s=t+i;o<s;o++){dx(p,3*o,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){dx(f,3*t,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=t,b=o),e<a)return!0}}}});{let i=o8(t);for(let t=0,o=i;t<o;t++){dx(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=e,i=e+r;n<i;n++){dx(f,3*n,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=n,b=t),e<a)return!0}}}}}),b8.releasePrimitive(f),b8.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(n5),h.applyMatrix4(n5),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function u5(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(n,a,l=!1){let u=n*2;if(g6(u,s)){let t=_6(n,o),a=v6(u,s),l=1/0,d=1/0,f=1/0,p=-1/0,m=-1/0,h=-1/0;for(let n=t,o=t+a;n<o;n++){let t=3*e.resolveTriangleIndex(n);for(let e=0;e<3;e++){let n=t+e;n=r?r[n]:n;let a=i.getX(n),o=i.getY(n),s=i.getZ(n);a<l&&(l=a),a>p&&(p=a),o<d&&(d=o),o>m&&(m=o),s<f&&(f=s),s>h&&(h=s)}}return c[n+0]!==l||c[n+1]!==d||c[n+2]!==f||c[n+3]!==p||c[n+4]!==m||c[n+5]!==h?(c[n+0]=l,c[n+1]=d,c[n+2]=f,c[n+3]=p,c[n+4]=m,c[n+5]=h,!0):!1}{let e=y6(n),r=b6(n,o),i=l,s=!1,u=!1;if(t){if(!i){let n=e/8+a/32,o=r/8+a/32;s=t.has(n),u=t.has(o),i=!s&&!u}}else s=!0,u=!0;let f=i||s,p=i||u,m=!1;f&&(m=d(e,a,i));let h=!1;p&&(h=d(r,a,i));let g=m||h;if(g)for(let t=0;t<3;t++){let i=e+t,a=r+t,o=c[i],s=c[i+3],l=c[a],u=c[a+3];c[n+t]=o<l?o:l,c[n+t+3]=s>u?s:u}return g}}}function d5(e,t,n,r,i,a,o){fb.setBuffer(e._roots[t]),mx(0,fb.float32Array,r,a,o)&&f5(0,e,n,r,i,a,o),fb.clearBuffer()}function f5(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=fb,u=e*2;if(g6(u,c)){let s=_6(e,l),d=v6(u,c),{geometry:f,_indirectBuffer:p}=t;for(let e=s,t=s+d;e<t;e++)ux(f,n,r,p?p[e]:e,i,a,o)}else{let c=y6(e);mx(c,s,r,a,o)&&f5(c,t,n,r,i,a,o);let u=b6(e,l);mx(u,s,r,a,o)&&f5(u,t,n,r,i,a,o)}}var p5=[`x`,`y`,`z`];function m5(e,t,n,r,i,a){fb.setBuffer(e._roots[t]);let o=null;return mx(0,fb.float32Array,r,i,a)&&(o=h5(0,e,n,r,i,a)),fb.clearBuffer(),o}function h5(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=fb,l=e*2;if(g6(l,s))return function(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,d=r+i;e<d;e++){let r;(r=ux(s,t,n,c?c[e]:e,null,a,o))&&r.distance<l&&(u=r,l=r.distance)}return u}(t,n,r,_6(e,c),v6(l,s),i,a);{let s=x6(e,c),l=p5[s],u=r.direction[l]>=0,d,f;u?(d=y6(e),f=b6(e,c)):(d=b6(e,c),f=y6(e));let p=mx(d,o,r,i,a)?h5(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=mx(f,o,r,i,a)?h5(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var g5=new ia,_5=new v8,v5=new v8,y5=new X,b5=new y8,x5=new y8;function S5(e,t,n,r){fb.setBuffer(e._roots[t]);let i=C5(0,e,n,r);return fb.clearBuffer(),i}function C5(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=fb,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),b5.set(n.boundingBox.min,n.boundingBox.max,r),i=b5),g6(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=_6(e,s),m=v6(c,o);if(y5.copy(r).invert(),n.boundsTree)return f6(S6(e),a,x5),x5.matrix.copy(y5),x5.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>x5.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let n=p,r=m+p;n<r;n++)if(dx(v5,3*t.resolveTriangleIndex(n),l,u),v5.needsUpdate=!0,e.intersectsTriangle(v5))return!0;return!1}});{let e=o8(n);for(let n=p,r=m+p;n<r;n++){dx(_5,3*t.resolveTriangleIndex(n),l,u),_5.a.applyMatrix4(y5),_5.b.applyMatrix4(y5),_5.c.applyMatrix4(y5),_5.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(dx(v5,t,d,f),v5.needsUpdate=!0,_5.intersectsTriangle(v5))return!0}}}else{let o=y6(e),c=b6(e,s);return f6(S6(o),a,g5),!!(i.intersectsBox(g5)&&C5(o,t,n,r,i)||(f6(S6(c),a,g5),i.intersectsBox(g5)&&C5(c,t,n,r,i)))}}var w5=new X,T5=new y8,E5=new y8,e7=new J,t7=new J,n7=new J,r7=new J;function i7(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),T5.set(t.boundingBox.min,t.boundingBox.max,n),T5.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=b8.getPrimitive(),p=b8.getPrimitive(),m=e7,h=t7,g=null,_=null;i&&(g=n7,_=r7);let v=1/0,y=null,b=null;return w5.copy(n).invert(),E5.matrix.copy(w5),e.shapecast({boundsTraverseOrder:e=>T5.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(E5.min.copy(e.min),E5.max.copy(e.max),E5.needsUpdate=!0),!0),intersectsRange:(r,i)=>{if(t.boundsTree){let s=t.boundsTree;return s.shapecast({boundsTraverseOrder:e=>E5.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,o)=>{for(let x=t,S=t+o;x<S;x++){let t=s.resolveTriangleIndex(x);dx(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=r,n=r+i;t<n;t++){let n=e.resolveTriangleIndex(t);dx(f,3*n,l,c),f.needsUpdate=!0;let r=f.distanceToTriangle(p,m,g);if(r<v&&(h.copy(m),_&&_.copy(g),v=r,y=t,b=x),r<a)return!0}}}})}{let o=o8(t);for(let t=0,s=o;t<s;t++){dx(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=r,o=r+i;n<o;n++){let r=e.resolveTriangleIndex(n);dx(f,3*r,l,c),f.needsUpdate=!0;let i=f.distanceToTriangle(p,m,g);if(i<v&&(h.copy(m),_&&_.copy(g),v=i,y=n,b=t),i<a)return!0}}}}}),b8.releasePrimitive(f),b8.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(w5),h.applyMatrix4(w5),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function a7(e,t,n){return e===null?null:(e.point.applyMatrix4(t.matrixWorld),e.distance=e.point.distanceTo(n.ray.origin),e.object=t,e)}var o7=new y8,s7=new e,c7=new J,l7=new X,u7=new J,d7=[`getX`,`getY`,`getZ`],f7=class e extends l8{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,r=e._roots,i=e._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(o.roots=r.map(e=>e.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=i?i.slice():null):(o.roots=r,o.index=a?a.array:null,o.indirectBuffer=i),o}static deserialize(t,n,r={}){r={setIndex:!0,indirect:!!t.indirectBuffer,...r};let{index:i,roots:a,indirectBuffer:o}=t;t.version||(console.warn(`MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data.`),function(e){for(let t=0;t<e.length;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n);for(let e=0,t=n.byteLength/32;e<t;e++){let t=8*e;g6(2*t,i)||(r[t+6]=r[t+6]/8-e)}}}(a));let s=new e(n,{...r,[u6]:!0});if(s._roots=a,s._indirectBuffer=o||null,r.setIndex){let e=n.getIndex();if(e===null){let e=new Ca(t.index,1,!1);n.setIndex(e)}else e.array!==i&&(e.array.set(i),e.needsUpdate=!0)}return s}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=(i?i[e]:e)*3,c=s+0,l=s+1,u=s+2;o&&(c=o[c],l=o[l],u=o[u]);for(let e=0;e<3;e++){let r=a[d7[e]](c),i=a[d7[e]](l),o=a[d7[e]](u),s=r;i<s&&(s=i),o<s&&(s=o);let d=r;i>d&&(d=i),o>d&&(d=o),t[n+e]=s,t[n+e+3]=d}return t}computePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=a.normalized;if(e<0||t+e-n.offset>n.length/6)throw Error(`MeshBVH: compute triangle bounds range is invalid.`);let c=a.array,l=a.offset||0,u=3;a.isInterleavedBufferAttribute&&(u=a.data.stride);let d=[`getX`,`getY`,`getZ`],f=n.offset;for(let r=e,p=e+t;r<p;r++){let e=(i?i[r]:r)*3,t=(r-f)*6,p=e+0,m=e+1,h=e+2;o&&(p=o[p],m=o[m],h=o[h]),s||(p=p*u+l,m=m*u+l,h=h*u+l);for(let e=0;e<3;e++){let r,i,o;s?(r=a[d[e]](p),i=a[d[e]](m),o=a[d[e]](h)):(r=c[p+e],i=c[m+e],o=c[h+e]);let l=r;i<l&&(l=i),o<l&&(l=o);let u=r;i>u&&(u=i),o>u&&(u=o);let f=(u-l)/2,g=e*2;n[t+g+0]=l+f,n[t+g+1]=f+(Math.abs(l)+f)*l6}}return n}raycastObject3D(e,t,n=[]){let{material:r}=e;if(r===void 0)return;l7.copy(e.matrixWorld).invert(),s7.copy(t.ray).applyMatrix4(l7),u7.setFromMatrixScale(e.matrixWorld),c7.copy(s7.direction).multiply(u7);let i=c7.length(),a=t.near/i,o=t.far/i;if(t.firstHitOnly===!0){let i=this.raycastFirst(s7,r,a,o);(i=a7(i,e,t))&&n.push(i)}else{let i=this.raycast(s7,r,a,o);for(let r=0,a=i.length;r<a;r++){let a=a7(i[r],e,t);a&&n.push(a)}}return n}refit(e=null){return(this.indirect?u5:px)(this,e)}raycast(e,t=0,n=0,r=1/0){let i=this._roots,a=[],o=this.indirect?d5:gx;for(let s=0,c=i.length;s<c;s++)o(this,s,t,e,a,n,r);return a}raycastFirst(e,t=0,n=0,r=1/0){let i=this._roots,a=null,o=this.indirect?m5:yx;for(let s=0,c=i.length;s<c;s++){let i=o(this,s,t,e,n,r);i!=null&&(a==null||i.distance<a.distance)&&(a=i)}return a}intersectsGeometry(e,t){let n=!1,r=this._roots,i=this.indirect?S5:e5;for(let a=0,o=r.length;a<o&&!(n=i(this,a,e,t));a++);return n}shapecast(e){let t=b8.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?hx:fx});return b8.releasePrimitive(t),n}bvhcast(t,n,r){let{intersectsRanges:i,intersectsTriangles:a}=r,o=b8.getPrimitive(),s=this.geometry.index,c=this.geometry.attributes.position,l=b8.getPrimitive(),u=t.geometry.index,d=t.geometry.attributes.position;if(a){if(!(t instanceof e))throw Error(`MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.`);let r=(e,r,i,f,p,m,h,g)=>{for(let _=i,v=i+f;_<v;_++){let i=t.resolveTriangleIndex(_);dx(l,i*3,u,d),l.a.applyMatrix4(n),l.b.applyMatrix4(n),l.c.applyMatrix4(n),l.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){let e=this.resolveTriangleIndex(t);if(dx(o,e*3,s,c),o.needsUpdate=!0,a(o,l,e,i,p,m,h,g))return!0}}return!1};if(i){let e=i;i=function(t,n,i,a,o,s,c,l){return e(t,n,i,a,o,s,c,l)?!0:r(t,n,i,a,o,s,c,l)}}else i=r}return super.bvhcast(t,n,{intersectsRanges:i})}intersectsBox(e,t){return o7.set(e.min,e.max,t),o7.needsUpdate=!0,this.shapecast({intersectsBounds:e=>o7.intersectsBox(e),intersectsTriangle:e=>o7.intersectsTriangle(e)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},r={},i=0,a=1/0){return(this.indirect?i7:l5)(this,e,t,n,r,i,a)}closestPointToPoint(e,t={},n=0,r=1/0){return C8(this,e,t,n,r)}},p7=12,m7=16,h7=96,g7=`
uniform ivec3 uN;
uniform int uRays;
uniform int uSeeds[96];
uniform vec3 uMin;
uniform float uCell;
uint pcg(uint v) {
  uint s = v * 747796405u + 2891336453u;
  uint w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
  return (w >> 22u) ^ w;
}
// random draw of a probe: random starting point, then a sequence that fills the gaps from one pass to the next
vec2 rnd2(ivec3 p) {
  uint h = pcg(uint(p.x) + pcg(uint(p.y) + pcg(uint(p.z)))), g = pcg(h), k = uint(uSeeds[p.z]);
  return vec2((h + k * 3242174889u) >> 16u, (g + k * 2447445414u) >> 16u) / 65536.;
}
vec3 rayDir(int q, vec2 j) {
  if (q >= uRays) {
    int a = q - uRays;
    vec3 d = vec3(0.);
    d[a >> 1] = (a & 1) == 0 ? 1. : -1.;
    return d;
  }
  float n = float(uRays), z = clamp(1. - 2. * (float(q) + .5) / n + (j.y - .5) * 2. / n, -1., 1.),
    f = 6.2831853 * fract(float(q) * .61803398875 + j.x);
  return vec3(sqrt(max(0., 1. - z * z)) * vec2(cos(f), sin(f)), z).xzy;
}
vec2 octE(vec3 n) {
  n /= abs(n.x) + abs(n.y) + abs(n.z);
  return n.z >= 0. ? n.xy : (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.);
}
vec3 octD(vec2 e) {
  vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y));
  float t = max(-n.z, 0.);
  n.x += n.x >= 0. ? -t : t;
  n.y += n.y >= 0. ? -t : t;
  return normalize(n);
}
#define FAR 120.
`,_7=`precision highp float;precision highp int;precision highp sampler2D;precision highp usampler2D;precision highp sampler3D;
`,v7=class{r;g;rays;rt3;hits;small;y0={value:0};atlas;state;donor;mTrace;mState;mDonor;mLight;mOut;row=0;traced=0;order=[];W;rows;seed={value:0};seeds={value:new Int32Array(96)};quiet=0;zq=0;part=0;calm=0;tune={value:new Tn(.28,1,1,1)};outside={value:.55};sunBit={value:0};settled;mixMin=.012;ker={value:new J(2,1,.5)};cut=[];add=[];constructor(e,t,n,r,i,o,s){this.r=e,this.g=t,this.rays=i;let[l,u,d]=t.n;this.order=Array.from({length:d},(e,t)=>t),this.W=l*u,this.rows=i+6;let f=new po;f.setAttribute(`position`,new Ca(n.pos,3));let p=function(e,t,n){let r=e._roots[0],i=new Uint16Array(r),a=new Uint32Array(r),o=new Map,s=[],c=0,l=e=>i[e*8*2+15]===65535,u=e=>e+a[e*8+6],d=[[0,1]];for(;d.length;){let[e,t]=d.pop();c=Math.max(c,t),l(e)||(o.set(e,s.length),s.push(e),d.push([u(e),t+1],[e+1,t+1]))}let f=Math.ceil(s.length/512),p=new Uint32Array(2048*f*4);if(l(0))throw Error(`empty world`);s.forEach((e,t)=>{let n=t*16;[e+1,u(e)].forEach((e,t)=>{for(let r=0;r<3;r++)p[n+t*8+r]=a[e*8+r],p[n+t*8+4+r]=a[e*8+3+r];p[n+t*4+3]=l(e)?(0x80000000|i[e*8*2+14]<<24|a[e*8+6])>>>0:o.get(e)})});let m=new vs(p,2048,f,N,g);m.internalFormat=`RGBA32UI`,m.needsUpdate=!0;let h=t.index.array,v=Math.ceil(n.n/682),y=new Float32Array(2046*v*4),b=Math.ceil(n.n/2048),x=new Uint8Array(2048*b*4);for(let e=0;e<n.n;e++){let t=h[e*3]/3,r=t*9,i=(Math.floor(e/682)*2046+e%682*3)*4,a=n.pos;for(let e=0;e<3;e++)y[i+e]=a[r+e],y[i+4+e]=a[r+3+e]-a[r+e],y[i+8+e]=a[r+6+e]-a[r+e];y[i+3]=n.col[t*4+3]/255;for(let r=0;r<4;r++)x[e*4+r]=n.col[t*4+r]}let S=new vs(y,2046,v,E,_);S.needsUpdate=!0;let C=new vs(x,2048,b);return C.needsUpdate=!0,{no:m,tri:S,col:C,depth:c}}(new f7(f,{strategy:2,maxLeafTris:4}),f,n);this.settled=!!e.getContext().getExtension(`EXT_float_blend`)&&!!e.getContext().getExtension(`EXT_color_buffer_float`);let m={minFilter:a,magFilter:a,depthBuffer:!1,generateMipmaps:!1};this.hits=new er(this.W,d*this.rows,{...m,format:M,type:g,internalFormat:`RG32UI`}),this.small=new er(this.W,this.rows,{...m,format:M,type:g,internalFormat:`RG32UI`}),this.atlas=new er(this.W,d,{...m,count:3,type:this.settled?_:v}),this.state=new er(this.W,d,{...m}),this.donor=new er(this.W,d,{...m}),this.rt3=new ir(l,u,d,{count:4,type:v,format:E,depthBuffer:!1,minFilter:c,magFilter:c,generateMipmaps:!1});for(let e=1;e<3;e++){let t=new rr(null,l,u,d);t.format=E,t.generateMipmaps=!1,t.isRenderTargetTexture=!0,t.renderTarget=this.rt3,this.rt3.textures[e]=t}{let e=new rr(null,l,u,d);e.format=N,e.type=g,e.internalFormat=`RGBA32UI`,e.minFilter=e.magFilter=a,e.generateMipmaps=!1,e.isRenderTargetTexture=!0,e.renderTarget=this.rt3,this.rt3.textures[3]=e}for(let e of this.rt3.textures.slice(0,3))e.wrapS=e.wrapT=ul,e.wrapR=ul,e.minFilter=e.magFilter=c,e.type=v;let h={uN:{value:new J(l,u,d)},uRays:{value:i},uSeeds:this.seeds,uMin:{value:new J(...t.min)},uCell:{value:t.cell}},y=()=>({value:Array.from({length:p7},()=>new Tn)}),b=(e,t,n={})=>new dd({glslVersion:pt,vertexShader:`void main(){gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:e,uniforms:{...h,...t},depthTest:!1,depthWrite:!1,blending:0,...n});this.mTrace=b(_7+`#define PILE ${p.depth+2}
`+g7+`
uniform usampler2D uNo;
uniform sampler2D uTri, uCol;
uniform vec4 uCutA[${p7}], uCutB[${p7}], uAddA[${p7}], uAddB[${p7}], uAddC[${p7}];
uniform int uNCut, uNAdd, uSunBit, uY0;
uniform vec3 uSunDir;
layout(location = 0) out uvec2 o;
// Descent into the triangle tree, both children tested at once. Foliage lets rays through at random according to its
// density, without casting the ray again. shade: stop at the first obstacle, whatever it is
bool castRay(vec3 O, vec3 d, uint seed, bool shade, out float best, out vec3 bn, out vec3 ba, out bool leaf,
  out bool back) {
  d = mix(d, vec3(1e-7), lessThan(abs(d), vec3(1e-7)));
  vec3 iv = 1. / d, oi = O * iv;
  uint pile[PILE];
  float far[PILE];
  int sp = 0;
  uint cur = 0u;
  int id = -1;
  best = 1e20;
  bn = ba = vec3(0.);
  leaf = back = false;
  for (int it = 0; it < 4096; it++) {
    if ((cur & 0x80000000u) == 0u) {
      ivec2 c = ivec2(int(cur & 511u) << 2, int(cur >> 9));
      uvec4 a = texelFetch(uNo, c, 0), b = texelFetch(uNo, c + ivec2(1, 0), 0);
      vec3 l0 = uintBitsToFloat(a.xyz) * iv - oi, l1 = uintBitsToFloat(b.xyz) * iv - oi,
        r0 = uintBitsToFloat(texelFetch(uNo, c + ivec2(2, 0), 0).xyz) * iv - oi,
        r1 = uintBitsToFloat(texelFetch(uNo, c + ivec2(3, 0), 0).xyz) * iv - oi, ln = min(l0, l1), lx = max(l0, l1),
        rn = min(r0, r1), rx = max(r0, r1);
      float g0 = max(max(ln.x, ln.y), max(ln.z, 0.)), d0 = max(max(rn.x, rn.y), max(rn.z, 0.));
      bool g = g0 <= min(min(lx.x, lx.y), min(lx.z, best)), e = d0 <= min(min(rx.x, rx.y), min(rx.z, best));
      if (g && e) {
        bool k = g0 <= d0;
        pile[sp] = k ? b.w : a.w;
        far[sp++] = k ? d0 : g0;
        cur = k ? a.w : b.w;
        continue;
      }
      if (g) {
        cur = a.w;
        continue;
      }
      if (e) {
        cur = b.w;
        continue;
      }
    }
    else {
      int i = int(cur & 0xffffffu), n = i + int(cur >> 24 & 127u);
      for (; i < n; i++) {
        ivec2 c = ivec2((i % 682) * 3, i / 682);
        vec4 v = texelFetch(uTri, c, 0);
        vec3 e1 = texelFetch(uTri, c + ivec2(1, 0), 0).xyz, e2 = texelFetch(uTri, c + ivec2(2, 0), 0).xyz,
          pv = cross(d, e2);
        float det = dot(e1, pv);
        if (det == 0.) continue;
        float k = 1. / det;
        vec3 s = O - v.xyz;
        float u = dot(s, pv) * k;
        if (u < -1e-5 || u > 1.00001) continue;
        vec3 q = cross(s, e1);
        float w = dot(d, q) * k;
        if (w < -1e-5 || u + w > 1.00001) continue;
        float t = dot(e2, q) * k;
        if (t <= 0. || t >= best) continue;
        if (v.w > 0. && float(pcg(seed ^ uint(i) * 2654435769u) & 0xffffu) / 65536. < v.w) continue;
        if (uNCut > 0) {
          vec3 h = O + d * t;
          bool hollow = false;
          for (int m = 0; m < uNCut;
            m++) if (all(greaterThan(h, uCutA[m].xyz)) && all(lessThan(h, uCutB[m].xyz))) hollow = true;
          if (hollow) continue;
        }
        best = t;
        id = i;
        back = det < 0.;
        if (shade) return true;
      }
    }
    bool end_ = true;
    while (sp > 0) {
      sp--;
      if (far[sp] < best) {
        cur = pile[sp];
        end_ = false;
        break;
      }
    }
    if (end_) break;
  }
  if (id >= 0) {
    ivec2 c = ivec2((id % 682) * 3, id / 682);
    vec3 n = normalize(cross(texelFetch(uTri, c + ivec2(1, 0), 0).xyz, texelFetch(uTri, c + ivec2(2, 0), 0).xyz));
    bn = back ? -n : n;
    vec4 k = texelFetch(uCol, ivec2(id & 2047, id >> 11), 0);
    ba = k.rgb;
    leaf = k.a > 0.;
  }
  for (int i = 0; i < uNAdd; i++) {
    vec3 a = (uAddA[i].xyz - O) / d, b = (uAddB[i].xyz - O) / d, lo = min(a, b), hi = max(a, b);
    float t0 = max(max(lo.x, lo.y), lo.z), t1 = min(min(hi.x, hi.y), hi.z);
    if (t1 < max(t0, 0.)) continue;
    bool in_ = t0 < 0.;
    float t = in_ ? t1 : t0;
    if (t < best) {
      best = t;
      ba = uAddC[i].rgb;
      leaf = false;
      back = in_;
      vec3 s = in_ ? step(hi, vec3(t1 + 1e-6)) : step(vec3(t0 - 1e-6), lo);
      bn = normalize(-sign(d) * s);
    }
  }
  return best < FAR;
}
void main() {
  ivec2 f = ivec2(gl_FragCoord.xy) + ivec2(0, uY0);
  int R = uRays + 6;
  ivec3 p = ivec3(f.x % uN.x, f.x / uN.x, f.y / R);
  int q = f.y % R;
  vec3 O = uMin + vec3(p) * uCell, d = rayDir(q, rnd2(p));
  o = uvec2(65535u, 0u);
  uint seed = pcg(uint(f.x) + pcg(uint(f.y) + uint(uSeeds[p.z]) * 7919u));
  float best;
  vec3 bn, ba;
  bool leaf, back;
  if (!castRay(O, d, seed, false, best, bn, ba, leaf, back)) return;
  // light at rest: does this point see the sun? a true ray, more accurate than the shadow map
  bool sun = false;
  if (uSunBit == 1 && q < uRays && (leaf || dot(bn, uSunDir) > 0.)) {
    seed = pcg(seed);
    uint s2 = pcg(seed);
    seed = pcg(s2);
    vec3 jt = (vec3(s2 & 1023u, s2 >> 10 & 1023u, s2 >> 20 & 1023u) / 1023. - .5) * .012;
    float t;
    vec3 a, b;
    bool l, k;
    sun = !castRay(O + d * best + bn * .003, normalize(uSunDir + jt), seed, true, t, a, b, l, k);
  }
  uvec2 e = uvec2(round((octE(bn) * .5 + .5) * 255.));
  uvec3 a = uvec3(round(ba * 255.));
  o = uvec2(min(uint(best / FAR * 65535.), 65534u) | e.x << 16 | e.y << 24,
    a.r | a.g << 8 | a.b << 16 | (leaf ? 1u << 24 : 0u) | (back ? 1u << 25 : 0u) | (sun ? 1u << 26 : 0u));
}
`,{uNo:{value:p.no},uTri:{value:p.tri},uCol:{value:p.col},uCutA:y(),uCutB:y(),uAddA:y(),uAddB:y(),uAddC:y(),uNCut:{value:0},uNAdd:{value:0},uSunBit:this.sunBit,uY0:this.y0,uSunDir:r.uSunDir}),this.mState=b(_7+g7+`
uniform usampler2D uHits;
layout(location = 0) out vec4 o;
void main() {
  ivec2 f = ivec2(gl_FragCoord.xy);
  int R = uRays + 6, b = 0;
  for (int q = 0; q < uRays; q++) {
    uvec2 h = texelFetch(uHits, ivec2(f.x, f.y * R + q), 0).xy;
    if ((h.x & 0xffffu) != 65535u && (h.y >> 24 & 3u) == 2u) b++;
  }
  int m = 0;
  for (int a = 0; a < 6; a++) {
    uint d = texelFetch(uHits, ivec2(f.x, f.y * R + uRays + a), 0).x & 0xffffu;
    if (d == 65535u || float(d) / 65535. * FAR > uCell * 1.05) m |= 1 << a;
  }
  o = vec4(float(b) > float(uRays) * .12 ? 1. : 0., float(m) / 255., 0., 1.);
}
`,{uHits:{value:this.hits.texture}}),this.mDonor=b(_7+g7+`
uniform sampler2D uState;
layout(location = 0) out vec4 o;
void main() {
  ivec2 f = ivec2(gl_FragCoord.xy);
  ivec3 p = ivec3(f.x % uN.x, f.x / uN.x, f.y);
  float bd = 1e9;
  ivec3 b = ivec3(0);
  if (texelFetch(uState, f, 0).r > .5) {
    for (int z = -5; z <= 5; z++) for (int y = -5; y <= 5; y++) for (int x = -5; x <= 5; x++) {
      ivec3 c = p + ivec3(x, y, z);
      if (any(lessThan(c, ivec3(0))) || any(greaterThanEqual(c, uN))) continue;
      float d = float(x * x + y * y + z * z);
      if (d < bd && texelFetch(uState, ivec2(c.x + uN.x * c.y, c.z), 0).r < .5) {
        bd = d;
        b = ivec3(x, y, z);
      }
    }
  }
  o = vec4(vec3(b + 8) / 255., 1.);
}
`,{uState:{value:this.state.texture}}),this.mLight=b(o+`precision highp int;precision highp usampler2D;
`+g7+`
uniform usampler2D uHits;
uniform vec4 uT;
uniform int uSunBit, uY0;
uniform float uT2;
layout(location = 0) out highp vec4 o0;
layout(location = 1) out highp vec4 o1;
layout(location = 2) out highp vec4 o2;
${s}
void main() {
  ivec2 f = ivec2(gl_FragCoord.xy);
  int R = uRays + 6;
  ivec3 p = ivec3(f.x % uN.x, f.x / uN.x, f.y);
  vec3 O = uMin + vec3(p) * uCell;
  vec2 j = rnd2(p);
  float foot = 1.9 * uT.y / sqrt(float(uRays));
  vec4 A = vec4(0.), B = vec4(0.), C = vec4(0.);
  for (int q = 0; q < uRays; q++) {
    uvec2 h = texelFetch(uHits, ivec2(f.x, f.y * R + q - uY0), 0).xy;
    vec3 d = rayDir(q, j), L;
    uint hd = h.x & 0xffffu;
    float tq = hd == 65535u ? 1e4 : float(hd) / 65535. * FAR;
    if (rayStop(O, d, tq, L)) {
    } else if (hd == 65535u) L = skyRay(d);
    else {
      vec3 n = octD(vec2(h.x >> 16 & 255u, h.x >> 24) / 255. * 2. - 1.),
        al = vec3(h.y & 255u, h.y >> 8 & 255u, h.y >> 16 & 255u) / 255.;
      bool leaf = (h.y >> 24 & 1u) == 1u;
      vec3 P = O + d * (float(hd) / 65535. * FAR), Q = P + n * .03;
      float cs = dot(n, uSunDir);
      cs = leaf ? abs(cs) * .6 + .1 : cs;
      vec3 E;
      // outside, off the grid: the ground and the trees see the sky, not the probes at the edge
      if ((any(lessThan(P, uMin - .3)) || any(greaterThan(P, uMin + vec3(uN - 1) * uCell + .3)))) E =
        mix(uSkyZen, uSkyHor, .1 + .25 * (1. - abs(n.y))) * (.5 + .5 * n.y) * uT2;
      else E = giEval(giGet(P, n), n) * uT.w;
      if (uSunBit == 1) {
        if ((h.y >> 26 & 1u) == 1u) E += uSunCol * sunFilter(P + n * .02, .06) * (max(cs, 0.) / PI);
      } else if (cs > 0. && uSunCol.g > 0.) {
        vec3 T = normalize(abs(n.y) < .9 ? cross(n, vec3(0., 1., 0.)) : cross(n, vec3(1., 0., 0.))), U = cross(n, T);
        int in_ = zone(Q);
        float rr = min(foot * float(hd) / 65535. * FAR, 1.6), v = 0., w = 0.,
          a0 = fract(float(q) * .754877) * 6.2831853;
        Q += uSunDir * .03;
        for (int i = 0; i < SUNT; i++) {
          float a = a0 + float(i) * 2.3999632, g = rr * sqrt((float(i) + .5) / float(SUNT));
          vec3 S = Q + T * (cos(a) * g) + U * (sin(a) * g);
          if (zone(S) != in_) continue;
          v += sunVis1(S);
          w += 1.;
        }
        E += uSunCol * sunFilter(P + n * .02, rr * 1.3 + .03) * (cs * v / max(w, 1.) / PI);
      }
      for (int i = 0; i < 8; i++) {
        vec3 pc = uPtC[i];
        if (pc.r <= 0.) continue;
        vec3 l = uPtP[i].xyz - P;
        float d2 = dot(l, l);
        float dl = sqrt(d2), nl = dot(n, l) / dl;
        if (dl > abs(uPtP[i].w) || nl <= 0.) continue;
        E += pc * (ptFall(d2, uPtP[i].w) * barrier(P, uPtP[i].xyz) * lampVis1(i, l / dl, dl) * nl / PI);
      }
      if (uBounceCol.r > 0.) {
        vec3 b = uBouncePos - P;
        float bd = dot(b, b);
        b *= inversesqrt(bd + 1e-4);
        E += uBounceCol * sat(dot(n, b)) * sat(dot(uBounceN, -b)) / (bd + .35);
      }
      L = al * E;
    }
    L *= transmit(O, d, tq);
    A += L.r * vec4(1., d);
    B += L.g * vec4(1., d);
    C += L.b * vec4(1., d);
  }
  float k = 1. / float(uRays), t = dot(A + B + C, vec4(1.));
  if (isnan(t) || isinf(t)) k = 0.;
  o0 = k > 0. ? A * k : vec4(0.);
  o1 = k > 0. ? B * k : vec4(0.);
  o2 = k > 0. ? C * k : vec4(0.);
}
`,{...r,uHits:{value:this.hits.texture},uT:this.tune,uT2:this.outside,uSunBit:this.sunBit,uY0:this.y0},{defines:{SUNT:7},blending:5,blendEquation:100,blendSrc:213,blendDst:214,blendSrcAlpha:213,blendDstAlpha:214}),this.mOut=b(_7+g7+`
uniform sampler2D uA, uB, uC, uState, uDonor;
uniform int uZ;
uniform vec3 uKer;
layout(location = 0) out highp vec4 o0;
layout(location = 1) out highp vec4 o1;
layout(location = 2) out highp vec4 o2;
layout(location = 3) out highp uvec4 o3;
uint p8(float v) {
  return uint(int(round(clamp(v, -1., 1.) * 127.)) + 128);
}
ivec2 at(ivec3 p) {
  return ivec2(p.x + uN.x * p.y, p.z);
}
ivec2 st(ivec3 p) {
  vec4 s = texelFetch(uState, at(p), 0);
  return ivec2(s.r > .5 ? 1 : 0, int(round(s.g * 255.)));
}
void main() {
  ivec3 p = ivec3(ivec2(gl_FragCoord.xy), uZ);
  ivec2 f = ivec2(p.x + uN.x * p.y, p.z);
  bool clear = texelFetch(uState, f, 0).r < .5;
  p += ivec3(round(texelFetch(uDonor, f, 0).xyz * 255.)) - 8;
  f = ivec2(p.x + uN.x * p.y, p.z);
  float w = 4.;
  vec4 A = texelFetch(uA, f, 0) * 4., B = texelFetch(uB, f, 0) * 4., C = texelFetch(uC, f, 0) * 4.;
  // average with the neighbours that can be reached axis by axis without crossing a wall
  for (int i = 0; i < 27; i++) {
    ivec3 e = ivec3(i % 3, (i / 3) % 3, i / 9) - 1;
    int n = abs(e.x) + abs(e.y) + abs(e.z);
    if (n == 0) continue;
    ivec3 c = p;
    bool ok = true;
    for (int a = 0; a < 3 && ok; a++) {
      if (e[a] == 0) continue;
      if ((st(c).y >> (a * 2 + (e[a] > 0 ? 0 : 1)) & 1) == 0) {
        ok = false;
        break;
      }
      c[a] += e[a];
      if (c[a] < 0 || c[a] >= uN[a] || st(c).x == 1) ok = false;
    }
    if (!ok) continue;
    float k = uKer[n - 1];
    if (k <= 0.) continue;
    ivec2 g = at(c);
    A += texelFetch(uA, g, 0) * k;
    B += texelFetch(uB, g, 0) * k;
    C += texelFetch(uC, g, 0) * k;
    w += k;
  }
  o0 = A / w;
  o1 = B / w;
  o2 = C / w;
  // compact version: intensity on 32 bits, direction on 72, probe clear or not
  vec3 c = max(vec3(o0.x, o1.x, o2.x), 1e-9);
  float m = max(c.r, max(c.g, c.b));
  int e = clamp(int(floor(log2(m))) + 1, -15, 16);
  uvec3 q = uvec3(min(floor(c * exp2(float(9 - e)) + .5), 511.));
  vec3 u = o0.yzw / c.r, v = o1.yzw / c.g, t = o2.yzw / c.b;
  o3 = uvec4(q.r | q.g << 9 | q.b << 18 | uint(e + 15) << 27, p8(u.x) | p8(u.y) << 8 | p8(u.z) << 16 | p8(v.x) << 24,
    p8(v.y) | p8(v.z) << 8 | p8(t.x) << 16 | p8(t.y) << 24, p8(t.z) | (clear ? 256u : 0u));
}
`,{uA:{value:this.atlas.textures[0]},uB:{value:this.atlas.textures[1]},uC:{value:this.atlas.textures[2]},uState:{value:this.state.texture},uDonor:{value:this.donor.texture},uZ:{value:0},uKer:this.ker});for(let t of[this.atlas,this.state,this.donor])e.setRenderTarget(t),e.clear(!0,!1,!1);let x=e.getContext();for(let t=0;t<d;t++){e.setRenderTarget(this.rt3,t);for(let e=0;e<3;e++)x.clearBufferfv(x.COLOR,e,[0,0,0,0]);x.clearBufferuiv(x.COLOR,3,[0,0,0,0])}e.setRenderTarget(null)}band(e,t,n,r,i=0,a=e.width){e.scissorTest=!0,e.scissor.set(i,n,a,r),e.viewport.set(0,0,e.width,e.height);let o=this.r.autoClear;this.r.autoClear=!1,E2(this.r,t,e),this.r.autoClear=o,e.scissorTest=!1}retrace(){this.traced=0;let e=[...this.cut,...this.add].map(e=>((e.min[2]+e.max[2])/2-this.g.min[2])/this.g.cell),t=t=>e.reduce((e,n)=>Math.min(e,Math.abs(t-n)),1e9);this.order.sort((e,n)=>t(e)-t(n)||e-n);let n=this.mTrace.uniforms,r=(e,t,r)=>n[e].value[r].set(t[0],t[1],t[2],0);this.cut.slice(0,p7).forEach((e,t)=>{r(`uCutA`,e.min,t),r(`uCutB`,e.max,t)}),this.add.slice(0,p7).forEach((e,t)=>{r(`uAddA`,e.min,t),r(`uAddB`,e.max,t),r(`uAddC`,e.col??[.4,.4,.4],t)}),n.uNCut.value=Math.min(p7,this.cut.length),n.uNAdd.value=Math.min(p7,this.add.length)}trace(e){let t=this.g.n[2];if(this.traced>=t)return 1;let n=Math.min(t,this.traced+e);for(let e=this.traced;e<n;e++){let t=this.order[e];this.seeds.value[t]=this.seed.value,this.band(this.hits,this.mTrace,t*this.rows,this.rows),this.band(this.state,this.mState,t,1)}return this.traced=n,n>=t&&this.band(this.donor,this.mDonor,0,t),n/t}settle(e=1,t=this.settled?this.mixMin:.1){let n=this.g.n[2],r=Math.ceil(this.W/m7),i=this.mLight;if(!(this.traced<n))for(;e>0&&this.quiet<h7;e--){let e=this.zq,a=this.part*r,o=Math.min(r,this.W-a);if(this.part||(this.seeds.value[e]=1+this.quiet),this.sunBit.value=1,this.y0.value=e*this.rows,this.band(this.small,this.mTrace,0,this.rows,a,o),i.blendAlpha=Math.max(t,1/(this.quiet+2)),i.uniforms.uHits.value=this.small.texture,this.band(this.atlas,i,e,1,a,o),i.uniforms.uHits.value=this.hits.texture,this.sunBit.value=this.y0.value=0,!(++this.part<m7)){this.part=0;for(let t of[e-1,e,e+1])t>=0&&t<n&&(this.mOut.uniforms.uZ.value=t,E2(this.r,this.mOut,this.rt3,t));if(++this.zq>=n){this.zq=0,this.quiet++;let e=Math.min(1,this.quiet/8);this.ker.value.set(2-1.5*e,1-.75*e,.5-.375*e)}this.calm=this.quiet}}}live(){(this.zq||this.quiet||this.part)&&this.seeds.value.fill(this.seed.value),this.part=0,this.quiet=0,this.zq=0,this.calm=0,this.ker.value.set(2,1,.5)}nearby=0;update(e,t=.6,n){let r=this.g.n[2],i=this.mLight;if(i.blendAlpha=t,n!==void 0){let t=Math.round((n-this.g.min[2])/this.g.cell),a=Math.min(r-1,Math.max(0,t-9)),o=Math.max(a+1,Math.min(r,t+10));(this.nearby<a||this.nearby>=o)&&(this.nearby=a);let s=Math.min(e-1,o-this.nearby);this.band(this.atlas,i,this.nearby,s);for(let e=this.nearby;e<this.nearby+s;e++)this.mOut.uniforms.uZ.value=e,E2(this.r,this.mOut,this.rt3,e);this.nearby+=s,e=1}for(;e>0;){let t=this.row,n=Math.min(e,r-t);this.band(this.atlas,i,t,n);for(let e=t;e<t+n;e++)this.mOut.uniforms.uZ.value=e,E2(this.r,this.mOut,this.rt3,e);this.row=(t+n)%r,e-=n}}get passes(){return[this.mTrace,this.mState,this.mDonor,this.mLight,this.mOut]}full(e=5){this.live(),this.row=0;for(let t=0;t<e;t++)this.update(this.g.n[2],1)}},y7=class{ctx=null;out;wet;nz;wind;wg;ng;vol=.8;next=0;nextC=6;night=0;a;constructor(e={}){this.a={wind:1,echo:1,drips:0,creaks:0,crickets:1,...e}}drop=null;start(){if(this.ctx){this.ctx.resume();return}let e=this.ctx=new AudioContext;this.out=e.createGain(),this.out.gain.value=this.vol;let t=e.createDynamicsCompressor();this.out.connect(t).connect(e.destination);let n=e.sampleRate*3.4,r=e.createBuffer(2,n,e.sampleRate);for(let t=0;t<2;t++){let i=r.getChannelData(t),a=0;for(let t=0;t<n;t++){let r=t/e.sampleRate,o=.12+.75*Math.min(1,r/1.8);a+=(Math.random()*2-1-a)*(1-o),i[t]=a*(1-t/n)**2.2*Math.exp(-r*1.5)}for(let[n,r]of[[.021,.5],[.037,.4],[.058,.34],[.091,.25]])i[Math.floor((n+t*.003)*e.sampleRate)]+=r}let i=e.createConvolver();i.buffer=r,this.wet=e.createGain(),this.wet.gain.value=.55*this.a.echo,this.wet.connect(i).connect(this.out),this.nz=e.createBuffer(1,e.sampleRate*4,e.sampleRate);let a=this.nz.getChannelData(0);for(let e=0;e<a.length;e++)a[e]=Math.random()*2-1;let o=e.createBufferSource();o.buffer=this.nz,o.loop=!0,this.wind=e.createBiquadFilter(),this.wind.type=`bandpass`,this.wind.frequency.value=260,this.wind.Q.value=.5,this.wg=e.createGain(),this.wg.gain.value=.03,o.connect(this.wind).connect(this.wg).connect(this.out),o.start();let s=e.createBufferSource();s.buffer=this.nz,s.loop=!0,s.playbackRate.value=.5;let c=e.createBiquadFilter();c.type=`lowpass`,c.frequency.value=95;let l=e.createGain();l.gain.value=.07,s.connect(c).connect(l).connect(this.out),s.start();let u=e.createOscillator();u.frequency.value=4200;let d=e.createOscillator();d.type=`square`,d.frequency.value=23;let f=e.createGain();f.gain.value=.5;let p=e.createGain();p.gain.value=0,d.connect(f).connect(p.gain),this.ng=e.createGain(),this.ng.gain.value=0,u.connect(p).connect(this.ng).connect(this.wet),u.start(),d.start()}burst(e,t,n,r,i,a,o,s=0,c=.5,l=t){let u=this.ctx,d=u.createBufferSource();d.buffer=this.nz;let f=u.createBiquadFilter();f.type=r,f.frequency.setValueAtTime(t,e),f.frequency.exponentialRampToValueAtTime(Math.max(40,l),e+a+o),f.Q.value=n;let p=u.createGain();p.gain.setValueAtTime(0,e),p.gain.linearRampToValueAtTime(i,e+a),p.gain.exponentialRampToValueAtTime(1e-4,e+a+o);let m=u.createStereoPanner();m.pan.value=s,d.connect(f).connect(p).connect(m),m.connect(this.out);let h=u.createGain();h.gain.value=c,m.connect(h).connect(this.wet),d.start(e,Math.random()*3),d.stop(e+a+o+.05)}tone(e,t,n,r,i,a,o,s=`sine`){let c=this.ctx,l=c.createOscillator();l.type=s,l.frequency.setValueAtTime(t,e),l.frequency.exponentialRampToValueAtTime(n,e+i);let u=c.createGain();u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(r,e+.004),u.gain.exponentialRampToValueAtTime(1e-4,e+i);let d=c.createStereoPanner();d.pan.value=a,l.connect(u).connect(d),d.connect(this.out);let f=c.createGain();f.gain.value=o,d.connect(f).connect(this.wet),l.start(e),l.stop(e+i+.05)}step(e,t,n=0){if(!this.ctx)return;let r=this.ctx.currentTime,i=(t?.3:.17)*(1+Math.min(1.2,n*.18)),a=Math.random,o=(a()-.5)*.25;if(this.burst(r,130+a()*40,.9,`lowpass`,i*1.5,.004,.07,o,.35),e!==`water`){this.burst(r+.006,1500+a()*700,.8,`bandpass`,i*.42,.003,.04,o,.5);let t=e===`gravel`?9:4;for(let e=0;e<t;e++)this.burst(r+.01+a()*.11,2400+a()*3800,3,`bandpass`,i*(.1+a()*.22),.001,.008+a()*.018,o+(a()-.5)*.2,.4)}if(e===`metal`&&this.tone(r,310+a()*60,280,i*.3,.5,o,.8,`triangle`),e===`puddle`||e===`water`){this.burst(r,900,.6,`bandpass`,i*1.1,.012,.16,o,.55,2600);for(let e=0;e<6;e++)this.tone(r+.03+a()*.2,500+a()*900,1100+a()*900,i*.13,.035+a()*.03,o+(a()-.5)*.5,.6)}}click(){if(!this.ctx)return;let e=this.ctx.currentTime;this.burst(e,3200,2,`bandpass`,.16,.001,.012,.1,.2),this.burst(e+.045,2300,2,`bandpass`,.11,.001,.014,.1,.2)}tick(e){if(!this.ctx)return;let t=this.ctx.currentTime;if(this.wind.frequency.setTargetAtTime(230+90*Math.sin(t*.23)+60*Math.sin(t*.61),t,.5),this.wg.gain.setTargetAtTime((.022+.014*Math.sin(t*.17)*Math.sin(t*.41))*this.a.wind,t,.6),this.ng.gain.setTargetAtTime(this.night*this.a.crickets*.0045*(Math.sin(t*1.7)>-.2),t,.05),this.out.gain.setTargetAtTime(this.vol,t,.05),this.a.drips&&(this.next-=e)<0){this.next=(.5+Math.random()*2.6)/this.a.drips;let e=700+Math.random()*1300,[n,r]=this.drop?.()??[Math.random()*1.6-.8,1];this.tone(t,e,e*1.9,(.03+Math.random()*.03)*r,.05,n,1.6),this.burst(t,3e3,1,`highpass`,.007*r,.001,.02,n,1)}if(this.a.creaks&&(this.nextC-=e)<0){this.nextC=(9+Math.random()*20)/this.a.creaks;let e=Math.random()*1.4-.7,n=90+Math.random()*120;for(let r=0;r<5;r++)this.tone(t+r*.09+Math.random()*.05,n*(1+r*.05),n*(1.1+r*.07),.012,.16,e,1.8,`sawtooth`)}}},b7=e=>({value:e}),x7=(e=0,t=0,n=0)=>({value:new J(e,t,n)}),S7=(e=0,t=0,n=0,r=0)=>({value:new Tn(e,t,n,r)}),C7=(e,t)=>({value:Array.from({length:e},t)}),w7=e=>{let{width:t,height:n}=e,r=e.clientWidth;e.width=t+64;let i=e.clientWidth===r;return e.width=t,e.height=n,i},T7=32,E7=()=>new Promise(e=>setTimeout(e,0)),e9=class{o;r;level;uniforms;clouds;shadows;reflections;probes;stage;image;player;flashlight;character;settings;camera=new gf(62,16/9,.05,9e3);pacer;quality;controls;sound;gpuName;timeScale=0;resolution=`screen`;freeView=null;reaction={slices:5,factor:2,blend:.8,images:36};slices=10;_hour;time=0;grade={tint:.6,exposure:1,highlights:0};live=120;fresh=0;face=-1;age=99;ripple=0;leak=0;retracePending=!1;benchmark=null;celestial;motion;sized=null;last=0;busy=!1;waiting=!1;seen=!0;closed=!1;measuring=0;watch=null;refine=[];constructor(e,t,n,r,i,a,o,s,c,l,u,d,f){this.o=e,this.r=t,this.level=n,this.uniforms=r,this.clouds=i,this.shadows=a,this.reflections=o,this.probes=s,this.stage=c,this.image=l,this.player=u,this.flashlight=d,this.character=f,this.settings=l.settings,e.canvas.addEventListener(`webglcontextlost`,()=>{this.closed||(this.r.setAnimationLoop(null),e.onLost?.())}),this.camera.far=n.look?.viewDistance??9e3,this.celestial=new yy(n.sun),this.motion=new t6(c.movers.values()),this._hour=n.hour,this.pacer=new d0(t),this.sound=new y7(n.ambience),this.sound.drop=n.leaks?.length?()=>this.drip():null,this.controls=new m0(e.canvas,u,{onPlayingChange:t=>{t&&this.sound.start(),e.onPlayingChange?.(t)},onKey:t=>{t===`KeyF`&&(d.lit=!d.lit,this.sound.click()),e.onKey?.(t)},onStick:e.onStick}),u.onStep=e=>{let t=n.footstep?.(e.x,e.z,e.y)??`gravel`;this.sound.step(t,e.run,e.land),(t===`water`||t===`puddle`)&&this.addRipple(e.x,e.z,t===`water`?1:.55)},this.gpuName=Tc(t.getContext()),this.quality=new gy(this.settings,this.pacer),e.quality===`auto`&&(this.quality.auto=!0,wo(this.gpuName)&&(this.quality.step=3)),this.updateSky()}get hour(){return this._hour}set hour(e){e!==this._hour&&(this._hour=e,this.updateSky(),this.relight(),this.cutCamera())}updateSky(){let{level:e}=this,t=e3(this.uniforms,this.celestial,this._hour,e.look?.mist??1,this.clouds);this.grade=(e.grading??C4)(t),E4(this.uniforms,this.image,e.look,t,this.grade.evening),this.sound.night=t.night,this.live=120}relight(){this.probes&&(this.shadows.sun(this.stage),this.shadows.lamps.update(this.stage,!0),this.probes.full(5))}cutCamera(){this.image.reset=2,this.age=99}refresh(e=!0){this.live=120,this.fresh=this.reaction.images,e&&(this.age=99)}editWorld(e,t=this.pieces()){let n=this.probes;this.shadows.invalidate(),n&&(n.cut=e,n.add=t,n.retrace())}pieces(){return[...this.stage.movers.values()].flatMap(e=>e.box??[])}moverChanged(e){e.piece.shadow!==!1&&this.shadows.invalidate(e.center),e.piece.box&&(this.player.mob=this.pieces(),this.retracePending=!0),this.refresh(!1)}get movers(){return this.stage.movers}setLight(e,t,n,r,i=.03){this.shadows.lamps.clearance[e]=i,this.uniforms.uPtP.value[e].set(...t,r),this.uniforms.uPtC.value[e].set(...n)}addRipple(e,t,n=1){this.uniforms.uRip.value[this.ripple++%8].set(e,t,this.time,n)}drip(){let e=this.level.leaks,[t,n]=e[Math.random()<.5?0:this.leak++%e.length],r=new J(t,this.level.water?.y??0,n).sub(this.camera.position),i=r.length();this.addRipple(t+(Math.random()-.5)*.05,n,.5);let a=r.dot(new J().setFromMatrixColumn(this.camera.matrixWorld,0))/i;return[Math.max(-.9,Math.min(.9,a)),1.5/(1+i/9)]}indirect(){let e=this.probes;if(!e)return;let t=this.flashlight.k>.01,n=this.timeScale!==0,r=Math.max(1,Math.round(this.slices*this.quality.light)),{reaction:i}=this;if(this.retracePending&&e.trace(0)>=1&&(this.retracePending=!1,e.add=this.pieces(),e.retrace()),e.trace(i.slices)<1?(this.live=120,this.fresh=i.images):this.fresh>0&&this.fresh--,t&&(this.live=Math.max(this.live,40)),(this.live===120||t&&e.calm>0)&&e.live(),this.live--<=0){let{cost:t}=this.pacer;e.settle(t<5.4?3:t<6.6?2:1)}else this.fresh>0?e.update(r*i.factor,i.blend):t&&this.live<40?e.update(6,.5,this.uniforms.uBouncePos.value.z):n&&!t?e.update(4,.35):e.update(r,.5)}ambience(e){let{reflections:t,stage:n,image:r}=this,i=this.timeScale!==0&&r.frame>4;if(this.age+=e,this.face<0&&this.age>(i?1.5:90)){if(this.age=0,!i&&(r.reset||r.frame<9)){t.ambience(n);return}if(this.face=0,!i)return}this.face<0||(t.ambience(n,this.face),++this.face>5&&(this.face=-1))}outside(e){let{level:t}=this;if(t.outside)return t.outside(e);let n=0;for(let{min:r,max:i}of t.rooms??[])n=Math.max(n,Math.min(e.x-r[0],i[0]-e.x,e.z-r[2],i[2]-e.z));return 1-y4(0,4,n)}render(e,t,n,r=null){let{uniforms:i,image:a,camera:o,settings:s,r:c,stage:l,player:u,flashlight:d,character:f,o:p}=this,m=f?.body;this.time+=e,i.uTime.value=this.time,i.uFrame.value=a.frame%1024,a.resize(t,n),i.uRes.value.set(a.w,a.h),this.timeScale&&(this._hour=(this._hour+e*this.timeScale/3600+24)%24,a.frame%6==0&&this.updateSky()),this.shadows.sun(l),this.shadows.lamps.update(l,a.reset>0),this.indirect(),this.ambience(e),o.aspect=t/n,o.updateProjectionMatrix();let[h,g]=C3(t/n,s.lens),_=o.projectionMatrix.elements;_[0]/=h,_[5]/=g,o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.updateMatrixWorld(!0);let v=e6(o.projectionMatrix.clone(),a.frame,a.w,a.h);this.level.onFrame?.(e,this);let y=this.level.look?.outdoorExposure??.14;i.uOutdoorExposure.value=y+(1-y)*Math.max(this.outside(o.position),i.uNight.value),m?.update(e,u,o,d.lit,a.reset>0||!!p.test),this.freeView&&(o.position.set(...this.freeView.from),o.lookAt(...this.freeView.to),o.updateMatrixWorld(!0)),d.image(e,m??this.cameraCarrier(),this.shadows,l),f&&(i.uCapN.value=u.caps(i.uCaps.value),this.shadows.body(l,u.pos,f.light));let b=f?.light??(()=>!1);s.reflections&&this.reflections.render(l,o,a.refl,a.frame<3||!!p.test,b);let x=o.projectionMatrix.clone();o.projectionMatrix.copy(v),o.projectionMatrixInverse.copy(v).invert();let S=a.m.end.uniforms;S.uGr.value.x=this.grade.tint,S.uG2.value.z=this.grade.exposure,S.uG2.value.w=this.grade.highlights;let C=Math.atan(Math.hypot(1/v.elements[0],1/v.elements[5]));l.crowd.update(o,C,a.frame<3),f?.aimAt(o);let w=e=>e.body?f.visible(e,!!this.freeView):!e.role;c.setRenderTarget(a.main),c.clear(),l.depth(!0),l.show(e=>!!e.d&&w(e),!1,!1),c.render(l.scene,o),l.depth(!1),l.show(w,!0,!0),l.paint(c,o),c.setRenderTarget(a.vel),c.setClearColor(0,0),c.clear();let T=new X().multiplyMatrices(x,o.matrixWorldInverse),E=a.reset?T:a.pvp;f?.velocities(c,o,a.depth,E,T),this.motion.render(c,o,a.depth,E,T,a.reset>0),o.projectionMatrix.copy(x),o.projectionMatrixInverse.copy(x).invert(),a.post(o,v,e,t,n,r)}cameraCarrier(){let{camera:e}=this;return{lampPos:new J(.18,-.2,-.1).applyMatrix4(e.matrixWorld),lampDir:new J(0,0,-1).transformDirection(e.matrixWorld),up:!0}}size(){let{clientWidth:e,clientHeight:t}=this.o.canvas,[n,r]=e&&t&&(this.sized??=w7(this.o.canvas))?[e,t]:[innerWidth,innerHeight],i=this.o.test?1:this.resolution===`screen`?Math.min(devicePixelRatio,2):this.resolution/n,a=Math.round(n*i),o=Math.round(r*i);return this.r.setPixelRatio(1),this.r.setSize(a,o,!1),[a,o]}async prepare(e){let{probes:t,camera:n,player:r,flashlight:i}=this,a=this.pieces();a.length&&(r.mob=a,this.editWorld([]));for(let n=+!t;n<1;)n=t.trace(5),await e(`indirect light`,.75+n*.05);if(this.relight(),r.update(.001,n),r.setLook(r.yaw,r.pitch),this.o.test)return;i.force(!0);let[o,s]=this.size();for(let t=0;t<4;t++)this.render(1/60,o,s),await e(`lighting`,.85+t*.04);i.force(!1),this.cutCamera()}async gather(){let e=this.probes;if(e){if(this.retracePending&&this.editWorld(e.cut),this.retracePending=!1,this.live>0){for(;e.trace(8)<1;)await E7();this.relight()}for(this.live=this.fresh=0;e.calm<T7;)e.settle(64),await E7()}}async photograph(e,t,n=64){let{r,image:i,timeScale:a}=this,o=r.domElement;this.busy=!0,this.timeScale=0;try{r.setPixelRatio(1),r.setSize(e,t,!1),await this.gather(),this.cutCamera();for(let r=-8;r<n-1;r++)r||(i.still=1),this.render(1e-5,e,t),await E7();return this.render(1e-5,e,t),await new Promise((e,t)=>o.toBlob(n=>n?e(n):t(Error(`the canvas could not be read`)),`image/png`))}finally{i.still=0,this.size(),this.busy=!1,this.timeScale=a}}get paused(){return this.waiting}set paused(e){this.waiting=e,this.hush()}get resting(){return this.waiting||!this.seen}hush(){this.resting?this.sound.ctx?.suspend():this.sound.ctx?.resume()}dispose(){this.closed||(this.closed=!0,this.watch?.disconnect(),this.r.setAnimationLoop(null),this.controls.dispose(),this.sound.ctx?.close(),this.r.dispose(),this.r.forceContextLoss())}start(){let{r:e,player:t,pacer:n,controls:r,sound:i}=this;this.last=performance.now(),this.watch??=new IntersectionObserver(e=>{this.seen=e[e.length-1].isIntersecting,this.hush()}),this.watch.observe(this.o.canvas),this.sharpen(),e.setAnimationLoop(a=>{if(this.busy)return;if(this.resting){this.last=a;return}let o=a-this.last;if(!r.playing&&!this.benchmark&&!this.measuring&&o<32||!n.ready(o))return;this.last=a;let s=Math.min(.1,Math.max(5e-4,o/1e3)),[c,l]=this.size();(!r.playing||this.benchmark)&&t.keys.clear(),this.benchmark&&!this.benchmark.image(s)&&(this.benchmark=null),t.update(s,this.camera),i.tick(s),e.info.reset(),n.begin(),this.render(s,c,l),n.end(),(r.playing||this.measuring)&&!this.benchmark&&this.quality.tick(o),this.o.onFrame?.(s,o/1e3)})}async measure(e=3){let{quality:t}=this,n=performance.now()+e*1e3;for(this.measuring++,t.latest=null;!this.closed&&performance.now()<n+(t.latest?0:5e3);)await new Promise(e=>setTimeout(e,50));return this.measuring--,t.latest??{fps:0,gpu:null,scale:this.settings.scale,smooth:!1}}async sharpen(){let e=()=>!this.closed;for(let t of this.refine.splice(0))await t?.(e).catch(t=>e()&&console.warn(t))}runBenchmark(e=this.level.tour??[]){return e.length?new Promise(t=>this.benchmark=new dy(this,e,t)):Promise.reject(Error(`this level has no benchmark tour`))}},t9=()=>[[.09,.012,.02,.004],[.1,.012,.022,.004],[.125,.013,.028,.005]].map(e=>{let t=new rr(new Float32Array(e),1,1,1);return t.type=_,t.format=E,t.needsUpdate=!0,t}),n9=()=>{let e=new rr(new Uint32Array(4),1,1,1);return e.format=N,e.type=g,e.internalFormat=`RGBA32UI`,e.needsUpdate=!0,e},r9=()=>{let e=new vs(new Uint8Array(4),1,1);return e.needsUpdate=!0,e},i9=class{r;jobs=[];camera=new gf;quad=new ed(2,2);constructor(e){this.r=e}stage(e){for(let t of[!0,!1])e.depth(t),this.start(e.scene)}passes(e){let t=new gi;for(let n of e)t.add(new gs(this.quad,n));this.start(t)}start(e){this.jobs.push(this.r.compileAsync(e,this.camera)),this.r.getContext().flush()}async done(e){let{r:t}=this,n=setInterval(()=>{t.getContext().flush();let n=t.info.programs;e(n.filter(e=>e.isReady()).length/n.length)},50);await Promise.all(this.jobs).finally(()=>clearInterval(n)),this.quad.dispose()}};async function a9(e,t){let n=!!t.test,r=async(e,n)=>{t.onProgress?.(e,n),await E7()},i=(t.assets??`./photoreal/`).replace(/\/?$/,`/`),a=e=>i+e;await r(`starting`,.05);let o=new u0({canvas:t.canvas,antialias:!1,powerPreference:`high-performance`,alpha:!1,stencil:!1,depth:!1,preserveDrawingBuffer:n});o.outputColorSpace=H,o.toneMapping=0,o.autoClear=!1,o.info.autoReset=!1,o.debug.checkShaderErrors=n||!!t.checkShaders;for(let e of[`OES_texture_float_linear`,`EXT_color_buffer_float`])o.getContext().getExtension(e);await r(`building the level`,.12);let s=function(e){let t=1024,n=new er(t,t,{type:d,minFilter:u,magFilter:c,depthBuffer:!1,wrapS:Ec,wrapT:Ec,anisotropy:8,generateMipmaps:!0});E2(e,new dd({vertexShader:e4,fragmentShader:t4,depthTest:!1}),n);let r=new Uint8Array(t*t*4);e.readRenderTargetPixels(n,0,0,t,t,r),e.setRenderTarget(null);let i=e=>(e%1+1)%1*t|0;return{texture:n.texture,read:(e,n,a)=>r[(i(n)*t+i(e))*4+a]/255}}(o),l=typeof e==`function`?await e({r:o,noise:s,test:n,asset:a}):e,{world:f,probes:p,glsl:m={},look:h={}}=l;if(p.n[2]>96)throw Error(`at most 96 probes along z (probes.n[2])`);let g=t.textures??`full`,_=t.scans??(n||g===`light`?1024:2048),v=(e,t)=>g===`full`||!t?[e]:[t,g===`progressive`?e:void 0],y=function(e){let t=new Set(e.scans??[]),n=(e,n={})=>{for(let[,r]of e.matchAll(ay))t.add(n[r]??r)};n(_v),n(Object.values(e.glsl??{}).join(`
`));for(let r of[...Object.keys(e.materials),...e.world.decals?[oy]:[]]){let[i,{surface:a,functions:o=``}]=sy(e,r);n(o+a,i.scans),i.layer&&t.add(i.layer)}return[...t]}(l),b=l.character===!1?null:l.character??{model:a(`character/body.bin`),scans:a(`character/scans.bin`),light:a(`light/character.bin`)},[x,S]=v(y.map(e=>a(`scans/${e}.bin`)),y.map(e=>a(`light/${e}.bin`))),C=d4(o,_,x,S),w=b&&f4(o,_,6,...v(()=>b.scans,b.light?()=>b.light:void 0)),T=l.props&&f4(o,_,l.props.layers,...v(l.props.pack,l.props.light)),E=b&&w0.load(b.model),D=Promise.all([C.ready,w?.ready,T?.ready]);for(let e of[D,E])e?.catch(()=>{});await r(`building the scene`,.2);let[O,k,A]=p.n,[j,M,N]=t9(),P={uMist:S7(4e-4,1,.1,0),uTime:b7(0),uFrame:b7(0),uRefl:b7(0),uClipY:b7(-99),uWaterY:b7(l.water?.y??-999),uWet:b7(l.look?.dampness??0),uRes:{value:new q},uSunDir:x7(0,1,0),uSunCol:x7(),uSkyZen:x7(),uSkyHor:x7(),uMoonDir:x7(0,1,0),uNight:b7(0),uGI0:{value:j},uGI1:{value:M},uGI2:{value:N},uGIP:{value:n9()},uGIK:b7(1.6),uGIMin:x7(...p.min),uGIScale:x7(1/(p.cell*O),1/(p.cell*k),1/(p.cell*A)),uGISpan:x7(.5/O,.5/k,.5/A),uTorchPos:x7(),uTorchDir:x7(0,0,-1),uTorchCol:x7(),uBouncePos:x7(),uBounceCol:x7(),uBounceN:x7(0,1,0),uCaps:C7(32,()=>new Tn),uCapN:b7(0),uRip:C7(8,()=>new Tn(0,0,-99,0)),uNoise:{value:s.texture},uPtP:C7(8,()=>new Tn(0,-50,0,1)),uPtC:C7(8,()=>new J),uBulb:b7(0),uWaves:S7(1.6,1,.6,1),uFri:{value:new q(1.5,1)},uGlint:S7(110,14,500,5),uSway:b7(.02),uOutdoorExposure:b7(1),uHoleA:x7(0,-99,0),uHoleB:x7(0,-99,0)},ee=new n3(o,P,l.shadow,n),F=new o6(o,P,l,n);Object.assign(P,l.uniforms);let I=v4(m,{rooms:l.rooms,water:l.water,mirrors:[F.mirrors[0]?.y??0,F.mirrors[1]?.y??-999],horizon:h.horizon}),L={...P,uSetA:{value:C.A},uSetB:{value:C.B},...F.uniforms},te=new ly(l,I,L,T??null,y,t.flags,o.capabilities.maxTextures,o.extensions.has(`WEBGL_multi_draw`)),R=new J,{sky:ne}=l,z=new T3(o,P,{...w3,...t.settings},I,m.air,h),re=n?null:new i9(o);re?.passes([...te.programsAhead(),...Object.values(z.m),...ee.passes]),await r(`building the scene`,.25);let ie=null,ae=new S2(te,l,f,L,I,{uClouds:{value:ne?.clouds??r9()},uNua:{value:R},uNu:S7(ne?.offset??0,ne?.drift??35e-7,ne?ne.density??1:0,0)},e=>ie?.moverChanged(e),o);re?.stage(ae),await r(`indirect light`,.35);let oe=null;(t.lighting??(n?`flat`:`realtime`))===`realtime`&&(oe=new v7(o,{min:p.min,cell:p.cell,n:p.n},function(e,t){let n=0,r=(e.instances??[]).filter(e=>e.bake).map(e=>({...e,geo:e.geo.index?e.geo.toNonIndexed():e.geo}));for(let[r,i]of e.geos)t[r]?.albedo&&(n+=i.attributes.position.count/3);for(let e of r)n+=e.geo.attributes.position.count/3*(e.m.length/16);let i=new Float32Array(n*9),a=new Uint8Array(n*4),o=0;for(let[n,r]of e.geos){let e=t[n]?.albedo;if(!e)continue;let s=r.attributes.position.array,c=r.attributes.color.array,l=s.length/9;i.set(s,o*9);for(let t=0;t<l;t++)for(let n=0;n<3;n++)a[(o+t)*4+n]=Math.min(.85,e[n]*c[t*9+n])*255+.5;o+=l}for(let e of r){let n=e.geo.attributes.position.array,r=n.length/9,s=Math.round((t[e.mat]?.transmission??0)*255);for(let c=0;c<e.m.length/16;c++){let l=e.m,u=c*16,d=o*9;for(let e=0;e<n.length;e+=3){let t=n[e],r=n[e+1],a=n[e+2];i[d+e]=l[u]*t+l[u+4]*r+l[u+8]*a+l[u+12],i[d+e+1]=l[u+1]*t+l[u+5]*r+l[u+9]*a+l[u+13],i[d+e+2]=l[u+2]*t+l[u+6]*r+l[u+10]*a+l[u+14]}let f=[0,1,2].map(n=>Math.min(.6,e.mean?e.mean[n]*(t[e.mat]?.recipe===`prop`?Math.abs(e.c[c*3+2]):1):e.c[c*3+n]*1.6)*255+.5);for(let e=0;e<r;e++){let t=(o+e)*4;a[t]=f[0],a[t+1]=f[1],a[t+2]=f[2],a[t+3]=s}o+=r}}return{n,pos:i,col:a}}(f,l.materials),P,Math.min(t.rays??192,Math.floor(o.capabilities.maxTextureSize/p.n[2])-6),I,ov(m))).rt3.textures.forEach((e,t)=>P[[`uGI0`,`uGI1`,`uGI2`,`uGIP`][t]].value=e),oe&&re?.passes(oe.passes);let se=await E,{position:ce,yaw:le,pitch:ue=0}=l.spawn,de=new T0(f.collisions,l);return de.pos.set(...ce),de.setLook(le,ue),ie=new e9(t,o,l,P,R,ee,F,oe,ae,z,de,new E0(P,de,l.wall?.bind(l)),se&&w?new r3(se,ae,te,w):null),ie.refine=[C.refine,T?.refine,w?.refine],re&&(ie.character&&(re.stage(ae),re.start(ie.character.scene)),re.start(ie.motion.scene)),await Promise.all([D,re?.done(e=>t.onProgress?.(`compiling materials`,.4+e*.35))]),await ie.prepare(r),await r(`ready`,1),ie}new Int32Array(new Float64Array(1).buffer);function o9(e,t=Math.PI/3,n=1e-4){n=Math.max(n,2**-52);let r=e.index?e.toNonIndexed():e,i=r.attributes.position,a=i.count,o;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)o=i.array;else{o=new Float64Array(a*3);for(let e=0;e<a;e++)o[3*e+0]=i.getX(e),o[3*e+1]=i.getY(e),o[3*e+2]=i.getZ(e)}let s=Math.cos(t),c=(1+1e-10)/n,l=a/3,u=new Float64Array(l*3);for(let e=0;e<l;e++){let t=9*e,n=o[t+0],r=o[t+1],i=o[t+2],a=o[t+3],s=o[t+4],c=o[t+5],l=o[t+6],d=o[t+7],f=o[t+8],p=l-a,m=d-s,h=f-c,g=n-a,_=r-s,v=i-c,y=m*v-h*_,b=h*g-p*v,x=p*_-m*g,S=1/(Math.sqrt(y*y+b*b+x*x)||1);u[3*e+0]=y*S,u[3*e+1]=b*S,u[3*e+2]=x*S}let d=new Int32Array(a),f=new Float64Array(a*3),p=1;for(;p<a*2;)p<<=1;let m=p-1,h=new Int32Array(p),g=0;for(let e=0;e<a;e++){let t=3*e,n=Math.trunc(o[t+0]*c),r=Math.trunc(o[t+1]*c),i=Math.trunc(o[t+2]*c),a=(Math.imul(n,73856093)^Math.imul(r,19349663)^Math.imul(i,83492791))&m;for(;;){let t=h[a];if(t===0){let t=3*g;f[t+0]=n,f[t+1]=r,f[t+2]=i,h[a]=g+1,d[e]=g++;break}let o=3*(t-1);if(f[o+0]===n&&f[o+1]===r&&f[o+2]===i){d[e]=t-1;break}a=a+1&m}}let _=new Int32Array(g+1);for(let e=0;e<a;e++)_[d[e]+1]++;for(let e=0;e<g;e++)_[e+1]+=_[e];let v=new Int32Array(a),y=_.slice(0,g);for(let e=0;e<l;e++){let t=3*e;v[y[d[t+0]]++]=e,v[y[d[t+1]]++]=e,v[y[d[t+2]]++]=e}let b=new Float32Array(a*3);for(let e=0;e<l;e++){let t=3*e,n=u[t+0],r=u[t+1],i=u[t+2];for(let e=0;e<3;e++){let a=t+e,o=d[a],c=0,l=0,f=0;for(let e=_[o],t=_[o+1];e<t;e++){let t=3*v[e],a=u[t+0],o=u[t+1],d=u[t+2];n*a+r*o+i*d>s&&(c+=a,l+=o,f+=d)}let p=1/(Math.sqrt(c*c+l*l+f*f)||1);b[3*a+0]=c*p,b[3*a+1]=l*p,b[3*a+2]=f*p}}return r.setAttribute(`normal`,new Ca(b,3,!1)),r}var s9=(e,t=26)=>o9(e,t*Math.PI/180);function c9(e,t=[0,0,0],n=1){let r=typeof n==`number`?new J(n,n,n):new J(...n);return new X().compose(new J(...e),new cn().setFromEuler(new mr(t[0],t[1],t[2],`YXZ`)),r)}var l9=e=>e.map(e=>1-e).reverse(),u9={grey_wood:{s:1.5,b:[0,.1992,.3984,.5996,.7998,1]},old_wood:{s:2,b:[.0205,.1631,.3135,.4561,.5967,.7393,.8779,1.0205]},brown_planks:{s:1.8,layer:!0,b:l9(((e,t,n)=>Array.from({length:14},(n,r)=>e+t*r))(.0391,.07692,13))},mixed_planks:{s:1.4,b:[-.0127,.118,.226,.339,.4326,.5146,.603,.684,.7495,.836,.9121,.9873]},blue_clapboard:{s:1,layer:!0,b:l9([.1104,.2793,.4473,.6123,.7754,.9404,1.1104])},painted_planks:{s:1.1,b:[0,.25,.5,.75,1]}},d9=new J,f9=new J,p9=new J,m9=new J,h9=class{buckets=new Map;colliders=[];bucket(e){let t=this.buckets.get(e);return t||this.buckets.set(e,t={pos:[],nor:[],uv:[],col:[]}),t}add(e,t,n={}){let r=t.index?t.toNonIndexed():t;r.attributes.normal||r.computeVertexNormals();let i=this.bucket(e),a=r.attributes.position,o=r.attributes.normal,s=r.attributes.uv,c=r.attributes.color,l=n.m?new Y().getNormalMatrix(n.m):null,u=n.m?n.m.determinant()<0:!1,d=n.c??[1,1,1],f=n.uv??`box`,p=n.us??1,m=n.uo??[0,0],h=(e===`wood`||e===`paintwood`)&&f!==`keep`,g=0,_=0,v=0;if(h){r.computeBoundingBox();let e=r.boundingBox.getSize(new J).toArray();if(g=e.indexOf(Math.max(...e)),e[g]<4){let e=i.pos.length*.0137;_=64+e%7,v=e*1.7%5}}for(let e=0;e<a.count;e+=3){let t=u?[e,e+2,e+1]:[e,e+1,e+2],r=[d9,f9,p9];for(let e=0;e<3;e++)r[e].fromBufferAttribute(a,t[e]);let h=r.map(e=>[e.x,e.y,e.z]);m9.copy(f9).sub(d9).cross(p9.clone().sub(d9));let y=[Math.abs(m9.x),Math.abs(m9.y),Math.abs(m9.z)];if(n.m)for(let e of r)e.applyMatrix4(n.m);m9.copy(f9).sub(d9).cross(p9.clone().sub(d9));let b=[Math.abs(m9.x),Math.abs(m9.y),Math.abs(m9.z)],x=f===`local`?y:b,S=x[0]>x[1]&&x[0]>x[2]?0:x[1]>x[2]?1:2;for(let e=0;e<3;e++){let n=r[e],a=f===`local`?h[e]:[n.x,n.y,n.z];if(i.pos.push(n.x,n.y,n.z),m9.fromBufferAttribute(o,t[e]),l&&m9.applyMatrix3(l).normalize(),i.nor.push(m9.x,m9.y,m9.z),f===`keep`&&s)i.uv.push(s.getX(t[e])*p+m[0],s.getY(t[e])*p+m[1]);else if(_){let t=y[0]>y[1]&&y[0]>y[2]?0:y[1]>y[2]?1:2,n=t===g?(t+1)%3:g,r=3-t-n;i.uv.push(h[e][n]+_,h[e][r]+v+t*.37)}else{let e=S===0?a[2]:a[0],t=S===1?a[2]:a[1];i.uv.push(e*p+m[0],t*p+m[1])}c?i.col.push(d[0]*c.getX(t[e]),d[1]*c.getY(t[e]),d[2]*c.getZ(t[e])):i.col.push(d[0],d[1],d[2])}}}box(e,t,n,r={}){let i=n[0]-t[0],a=n[1]-t[1],o=n[2]-t[2],s=r.bevel?g9(i,a,o,r.bevel):new yc(i,a,o);s.translate((t[0]+n[0])/2,(t[1]+n[1])/2,(t[2]+n[2])/2),this.add(e,s,r),r.solid&&this.collide(t,n)}collide(e,t){this.colliders.push({min:e,max:t})}beam(e,t,n,r,i,a={}){let o=new J(...t),s=new J(...n),c=s.clone().sub(o),l=c.length();c.normalize();let u=Math.abs(c.y)>.98?new J(1,0,0):new J(0,1,0),d=c.clone().cross(u).normalize(),f=d.clone().cross(c).normalize(),p=new X().makeBasis(c,f,d).setPosition(o.add(s).multiplyScalar(.5));a.roll&&p.multiply(new X().makeRotationX(a.roll));let m=a.bevel?g9(l,i,r,a.bevel):new yc(l,i,r);this.add(e,m,{uv:`local`,...a,m:p})}wood(e,t,n,r,i,a={}){let o=u9[e],s=this.bucket(e),c=new J(...t),l=new J(...n),u=l.clone().sub(c),d=u.length();u.normalize();let f=a.up?new J(...a.up):Math.abs(u.y)>.98?new J(1,0,0):new J(0,1,0),p=u.clone().cross(f).normalize(),m=p.clone().cross(u).normalize(),h=new X().makeBasis(u,m,p).setPosition(c.add(l).multiplyScalar(.5)),g=a.bevel?g9(d,i,r,a.bevel):new yc(d,i,r).toNonIndexed(),_=g.attributes.position.array,v=g.attributes.normal.array,y=a.R??Math.random,b=o.b.length-1,x=[y(),y(),y(),y()],S=a.c??[1,1,1],C=.86+.28*y(),w=h.elements;for(let e=0;e<_.length;e+=9){let t=_.length?Math.abs(v[e]+v[e+3]+v[e+6]):0,n=Math.abs(v[e+1]+v[e+4]+v[e+7]),c=Math.abs(v[e+2]+v[e+5]+v[e+8]),l=t>n&&t>c?0:n>=c?1:2,u=+((l===1?v[e+1]:v[e+2])<0),d=Math.floor(((a.k??x[0]*b)+l*1.7+u*2.3)%b),f=o.b[d],p=o.b[d+1]-f,m=Math.min(1,(l===2?i:r)/(p*o.s*.94)),h=(1-m)*x[1];for(let t=0;t<9;t+=3){let n=_[e+t],a=_[e+t+1],c=_[e+t+2],d=(l===2?a/i:c/r)+.5,g=(l===0?a:n)/o.s+x[2]*7+l*.31+u*.47,y=f+p*(.03+.94*(h+m*d));s.pos.push(w[0]*n+w[4]*a+w[8]*c+w[12],w[1]*n+w[5]*a+w[9]*c+w[13],w[2]*n+w[6]*a+w[10]*c+w[14]);let b=v[e+t],T=v[e+t+1],E=v[e+t+2];s.nor.push(w[0]*b+w[4]*T+w[8]*E,w[1]*b+w[5]*T+w[9]*E,w[2]*b+w[6]*T+w[10]*E),o.layer?s.uv.push(g,y):s.uv.push(y,g),s.col.push(S[0]*C,S[1]*C,S[2]*C)}}}lath(e,t,n,r,i,a={}){let o=u9[e],s=this.bucket(e),c=a.R??Math.random,l=o.b.length-1,u=Math.floor(c()*l)%l,d=o.b[u],f=o.b[u+1]-d,p=[c(),c()],m=a.c??[1,1,1],h=.86+.28*c(),g=Math.min(a.bevel??.004,r*.4,i*.4),_=t.length-1,v=t.map(e=>new J(...e)),y=[[-1,1,1],[1,1,1],[1,1,0],[1,-1,0],[1,-1,1],[-1,-1,1],[-1,-1,0],[-1,1,0]],b=0,x=[],S=[];for(let e=0;e<=_;e++){let t=v[Math.min(_,e+1)].clone().sub(v[Math.max(0,e-1)]).normalize(),o=new J(...Array.isArray(n[0])?n[e]:n),s=t.clone().cross(o).normalize(),c=s.clone().cross(t).normalize(),l=a.taper?a.taper(e/_):1;e&&(b+=v[e].distanceTo(v[e-1])),x.push({s:b,v:y.map(([t,n,a])=>v[e].clone().addScaledVector(s,t*(r*l/2-(a?g:0))).addScaledVector(c,n*(i/2-(a?0:g))))}),S.push(v[e])}let C=[0,.92,1,.9,.85,.1,.05,.02],w=(e,t)=>{let n=d+f*(.05+.9*Math.min(1,r/(f*o.s))*C[e]+.9*Math.max(0,1-r/(f*o.s))*p[1]),i=t/o.s+p[0]*7;return o.layer?[i,n]:[n,i]},T=(e,t,n,r,i,a,o)=>{let c=t.clone().sub(e).cross(n.clone().sub(e));if(c.lengthSq()<1e-16)return;c.normalize();let l=[[e,r],[t,i],[n,a]];c.dot(e.clone().add(t).add(n).divideScalar(3).sub(o))<0&&(l=[l[0],l[2],l[1]],c.negate());for(let[e,t]of l)s.pos.push(e.x,e.y,e.z),s.nor.push(c.x,c.y,c.z),s.uv.push(...t),s.col.push(m[0]*h,m[1]*h,m[2]*h)};for(let e=0;e<_;e++){let t=S[e].clone().add(S[e+1]).multiplyScalar(.5);for(let n=0;n<8;n++){let r=(n+1)%8,i=x[e].v[n],a=x[e].v[r],o=x[e+1].v[r],s=x[e+1].v[n],c=w(n,x[e].s),l=w(r||7,x[e].s),u=w(r||7,x[e+1].s),d=w(n,x[e+1].s);T(i,a,o,c,l,u,t),T(i,o,s,c,u,d,t)}}for(let[e,t]of[[0,-1],[_,1]]){let n=v[Math.min(_,e+1)].clone().sub(v[Math.max(0,e-1)]).normalize(),r=v[e].clone().addScaledVector(n,-t*.5);for(let t=1;t<7;t++)T(x[e].v[0],x[e].v[t],x[e].v[t+1],w(0,x[e].s),w(t,x[e].s+.02),w(t+1,x[e].s+.04),r)}}rope(e,t,n,r={}){let i=new al(t.map(e=>new J(...e)),!!r.closed,`centripetal`,r.tension??.5),a=i.getLength(),o=Math.max(4,Math.round(a/(n*(r.twist??2.2)))),s=i.computeFrenetFrames(o,!!r.closed),c=this.bucket(e),l=r.c??[.4,.32,.205],u=[],d=[],f=[];i.arcLengthDivisions=Math.max(200,o),i.updateArcLengths();for(let e=0;e<=o;e++){let t=i.getPointAt(e/o),r=e/o*a/(n*7.5)*6.2832,c=[],l=[],p=[];for(let i=0;i<=12;i++){let a=i/12*6.2832,o=Math.abs(Math.cos(1.5*(a-r))),u=n*(.7+.34*Math.sqrt(o)),d=s.normals[e].clone().multiplyScalar(Math.cos(a)).addScaledVector(s.binormals[e],Math.sin(a));c.push(t.clone().addScaledVector(d,u)),p.push(.45+.6*o),l.push(d)}u.push(c),d.push(l),f.push(p)}for(let e=0;e<o;e++)for(let t=0;t<12;t++)for(let[r,i]of[[0,0],[1,1],[1,0],[0,0],[0,1],[1,1]]){let s=u[e+r][t+i],p=u[e+r][Math.max(0,t+i-1)],m=u[e+r][Math.min(12,t+i+1)].clone().sub(p).normalize(),h=u[Math.min(o,e+r+1)][t+i].clone().sub(u[Math.max(0,e+r-1)][t+i]).normalize().cross(m).normalize(),g=f[e+r][t+i];h.dot(d[e+r][t+i])<0&&h.negate(),c.pos.push(s.x,s.y,s.z),c.nor.push(h.x,h.y,h.z),c.uv.push((t+i)/12*n*6.28,(e+r)/o*a),c.col.push(l[0]*g,l[1]*g,l[2]*g)}}tube(e,t,n,r=24,i=10,a={}){let o=new al(t.map(e=>new J(...e)),!!a.closed,`centripetal`,a.tension??.5),s=new rd(o,r,n,Math.max(i,n>.035?18:n>.014?14:8),!!a.closed),c=o.getLength(),l=s.attributes.uv;for(let e=0;e<l.count;e++)l.setXY(e,l.getX(e)*c,l.getY(e)*n*6.283);this.add(e,s,{uv:`keep`,...a})}lathe(e,t,n,r={}){let i=new Eu(t.map(e=>new q(e[0],e[1])),n),a=i.attributes.uv,o=0,s=0,c=[0];for(let e=1;e<t.length;e++)o+=Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]),c.push(o);for(let e of t)s=Math.max(s,e[0]);for(let e=0;e<a.count;e++)a.setXY(e,a.getX(e)*s*6.283,c[Math.round(a.getY(e)*(t.length-1))]);this.add(e,i,{uv:`keep`,...r})}build(){let e=new Map;for(let[t,n]of this.buckets){let r=new po;r.setAttribute(`position`,new Ca(new Float32Array(n.pos),3)),r.setAttribute(`normal`,new Ca(new Float32Array(n.nor),3)),r.setAttribute(`uv`,new Ca(new Float32Array(n.uv),2)),r.setAttribute(`color`,new Ca(new Float32Array(n.col),3)),r.computeBoundingSphere(),r.computeBoundingBox(),e.set(t,r)}return e}};function g9(e,t,n,r=.01){r=Math.min(r,e*.45,t*.45,n*.45);let i=[e/2,t/2,n/2],a=(e,t)=>new J(...[0,1,2].map(n=>e[n]*(n===t?i[n]:i[n]-r))),o=[],s=[],c=(e,t,n)=>{let r=t.clone().sub(e).cross(n.clone().sub(e)).normalize(),i=e.clone().add(t).add(n);if(r.dot(i)<0){let e=t;t=n,n=e,r.negate()}for(let i of[e,t,n])o.push(i.x,i.y,i.z),s.push(r.x,r.y,r.z)},l=(e,t,n,r)=>{c(e,t,n),c(e,n,r)};for(let e=0;e<3;e++)for(let t of[-1,1]){let n=(e+1)%3,r=(e+2)%3,i=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,o])=>{let s=[0,0,0];return s[e]=t,s[n]=i,s[r]=o,a(s,e)});l(i[0],i[1],i[2],i[3]);for(let i of[-1,1]){let o=[0,0,0],s=[0,0,0];o[e]=s[e]=t,o[n]=s[n]=i,o[r]=-1,s[r]=1,l(a(o,e),a(s,e),a(s,n),a(o,n))}}for(let e of[-1,1])for(let t of[-1,1])for(let n of[-1,1])c(a([e,t,n],0),a([e,t,n],1),a([e,t,n],2));let u=new po;return u.setAttribute(`position`,new Z(o,3)),u.setAttribute(`normal`,new Z(s,3)),u}function _9(e,t,n,r=0,i=!1){let a=e.attributes.position,o=new J;for(let e=0;e<a.count;e++){o.fromBufferAttribute(a,e);let i=[0,1,2].map(e=>m2(o.x*n+e*17.3,o.y*n,o.z*n,r+e)+.5*m2(o.x*n*2.1+e*7.3,o.y*n*2.1,o.z*n*2.1,r+e+9));a.setXYZ(e,o.x+i[0]*t,o.y+i[1]*t,o.z+i[2]*t)}let s=i&&e.index?e.toNonIndexed():e;return s.computeVertexNormals(),s}async function v9(e,t=new Map){let n=await h0(e),r=new DataView(n).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,r))),a=4+r;for(let e of i.obj){let r=e.n.includes(`~`)?i.obj.find(t=>t.n===e.n.split(`~`)[0]):null;if(r&&r.p[0]===e.p[0]){let i=t.get(r.n),o=new po;for(let e in i.geo.attributes)o.setAttribute(e,i.geo.attributes[e]);o.setIndex(new Ca(new Uint32Array(n,a+e.i[0],e.i[1]),1)),o.boundingSphere=i.geo.boundingSphere,t.set(e.n,{...i,n:e.n,geo:o});continue}let o=new po,s=new Int16Array(n,a+e.m[0],e.m[1]),c=new Uint16Array(n,a+e.u[0],e.u[1]),l=new Uint8Array(n,a+e.l[0],e.l[1]),u=l.length;if(o.setAttribute(`position`,new Ca(new Float32Array(n,a+e.p[0],e.p[1]),3)),o.setAttribute(`normal`,new Ca(s,4,!0)),e.mask===2){let e=new Float32Array(u*2);for(let t=0;t<u;t++)e[t*2]=c[t*2]/65535-.5+(l[t]?8:0),e[t*2+1]=c[t*2+1]/65535-.5;o.setAttribute(`uv`,new Ca(e,2))}else{o.setAttribute(`uv`,new Ca(c,2,!0));let e=new Float32Array(u*3).fill(1);for(let t=0;t<u;t++)e[t*3]=l[t];o.setAttribute(`color`,new Ca(e,3))}o.setIndex(new Ca(new Uint32Array(n,a+e.i[0],e.i[1]),1)),o.computeBoundingSphere(),t.set(e.n,{n:e.n,mask:e.mask,mean:e.mean,size:e.size,geo:o})}return t}var y9=class{P;collide;R;m=new Map;constructor(e,t,n){this.P=e,this.collide=t,this.R=n}put(e,t,n,r,i=0,a={}){let o=this.P.get(e);if(!o)throw Error(`unknown piece: `+e);let s=c9([0,0,0],[a.rx??0,i,a.rz??0],a.s??1).elements,c=o.geo.attributes.position.array,l=[1e9,1e9,1e9],u=[-1e9,-1e9,-1e9];for(let e=0;e<c.length;e+=3)for(let t=0;t<3;t++){let n=s[t]*c[e]+s[4+t]*c[e+1]+s[8+t]*c[e+2];n<l[t]&&(l[t]=n),n>u[t]&&(u[t]=n)}let d=a.raw?n:n-l[1]-(a.sink??.004);s[12]=t,s[13]=d,s[14]=r;let f=this.m.get(e);return f||this.m.set(e,f={m:[],c:[]}),f.m.push(...s),f.c.push(1,a.d??.5,a.k??1),(a.hit??(u[1]-l[1]>.24&&!o.mask))&&this.collide([t+l[0],d+l[1],r+l[2]],[t+u[0],d+u[1],r+u[2]]),d+u[1]}world(e,t=.35){if(!this.P.has(e))throw Error(`unknown piece: `+e);this.m.set(e,{m:[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],c:[1,t,1]})}build(){return[...this.m].map(([e,t])=>{let n=this.P.get(e),r=Math.max(...n.size),i=[1,2].map(t=>this.P.get(`${e}~${t}`)?.geo??n.geo);return{geo:n.geo,mat:n.mask?`plant`:`prop`,m:t.m,c:t.c,shadow:r>.06,bake:!1,mean:n.mean,lod:i,threshold:[85,30,1.4]}})}},b9=new URL(`lettres.woff2`,import.meta.url).href,x9=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`,{willReadFrequently:!1})]},S9=[`#141416`,`#1b2a5e`,`#8c1712`,`#c9c4b6`,`#1a5a52`,`#6b2a66`,`#b86a18`];function C9(e,t,n,r,i,a){e.fillStyle=a;for(let a=0;a<t;a++)e.globalAlpha=i()*.35,e.beginPath(),e.arc(i()*n,i()*r,i()*2.2,0,7),e.fill();e.globalAlpha=1}var w9={D:[[[.1,0],[.12,1],[.62,.98],[.98,.62],[.94,.3],[.6,0],[.1,0]]],U:[[[.06,0],[.1,.72],[.38,1],[.72,.96],[.92,.66],[.96,-.05]]],S:[[[1,.14],[.62,-.04],[.14,.1],[.16,.42],[.86,.56],[.94,.9],[.42,1.02],[-.04,.84]]],K:[[[.1,-.06],[.12,1.04]],[[1,-.02],[.18,.52],[1.06,1.02]]],N:[[[.06,1.04],[.06,0],[.9,1],[.94,-.05]]],O:[[[.5,0],[.12,.22],[.06,.7],[.42,1],[.86,.8],[.94,.3],[.5,0]]],T:[[[-.04,.1],[1.06,0]],[[.52,.02],[.46,1.06]]],E:[[[1,0],[.12,.06],[.08,.96],[1.02,.94]],[[.1,.5],[.82,.46]]],Z:[[[0,.06],[.96,0],[.06,.95],[1.04,1]]],A:[[[-.02,1.04],[.48,-.04],[1.02,1.02]],[[.18,.66],[.9,.58]]],R:[[[.1,1.04],[.1,0],[.72,.02],[.94,.26],[.7,.5],[.14,.52]],[[.46,.5],[1.04,1.02]]],Y:[[[-.02,-.02],[.5,.5],[1.02,-.04]],[[.5,.48],[.44,1.06]]],M:[[[0,1.04],[.08,0],[.5,.62],[.92,-.02],[1,1.04]]]};function T9(e,t,n){let[r,i,a,o,s]=t;return(t,c,l)=>{let u=p2(n),d=e.length,f=c*.8/d,p=l*.56,m=l*.19,h=f*.3;t.lineJoin=`miter`,t.miterLimit=3,t.lineCap=`butt`;let g=[];[...e].forEach((e,t)=>{let n=(u()-.5)*.34,r=1.02+u()*.22,i=.92+u()*.24,a=c*.1+f*t,o=m+(u()-.5)*l*.09,s=(u()-.5)*.2;for(let t of w9[e])g.push({p:t.map(([e,t])=>{let c=(e-.5)*r+(t-.5)*n,l=(t-.5)*i;return[a+f*(.5+c*Math.cos(s))-p*l*Math.sin(s)*.4,o+p*(.5+l)+f*c*Math.sin(s)]}),tip:u()<.55})});let _=[[c*.07,m+p*.74],[c*.5,m+p*.86],[c*.95,m+p*.62]];g.unshift({p:_,tip:!0});let v=(e,n)=>{t.beginPath();for(let{p:r}of g)r.forEach(([r,i],a)=>a?t.lineTo(r+e,i+n):t.moveTo(r+e,i+n))},y=(e,n,r)=>{for(let{p:i,tip:a}of g)if(a){let a=i[i.length-1],o=i[i.length-2],s=Math.hypot(a[0]-o[0],a[1]-o[1])||1,c=(a[0]-o[0])/s,l=(a[1]-o[1])/s,u=h*e;t.beginPath(),t.moveTo(a[0]+n+c*u*1.25,a[1]+r+l*u*1.25),t.lineTo(a[0]+n-l*u,a[1]+r+c*u),t.lineTo(a[0]+n+l*u,a[1]+r-c*u),t.closePath(),t.fill()}};t.filter=`blur(${l*.035}px)`,t.globalAlpha=.6,t.strokeStyle=t.fillStyle=o,t.lineWidth=h*2.3,v(0,0),t.stroke(),t.filter=`none`,t.globalAlpha=1,t.strokeStyle=t.fillStyle=s,t.lineWidth=h*1.62,v(0,0),t.stroke(),y(1.5,0,0),t.strokeStyle=t.fillStyle=a;for(let e=11;e>=0;e--)t.lineWidth=h*1.36,v(-e*l*.006,e*l*.0075),t.stroke(),y(1.28,-e*l*.006,e*l*.0075);let b=t.createLinearGradient(0,m,0,m+p);b.addColorStop(0,r),b.addColorStop(.46,i),b.addColorStop(.52,r),b.addColorStop(1,i);for(let e of g)t.beginPath(),e.p.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t.strokeStyle=a,t.lineWidth=h*1.3,t.stroke(),t.strokeStyle=b,t.lineWidth=h*.96,t.stroke();t.fillStyle=b,y(.95,0,0),t.save(),t.globalCompositeOperation=`source-atop`,t.strokeStyle=`rgba(255,255,255,.75)`,t.lineWidth=h*.07,v(-h*.27,-h*.3),t.setLineDash([h*1.7,h*.5,h*.25,h*.6]),t.stroke(),t.setLineDash([]),t.fillStyle=o;for(let e=0;e<26;e++){let e=g[1+Math.floor(u()*(g.length-1))].p,n=Math.floor(u()*(e.length-1)),r=u();t.globalAlpha=.5,t.beginPath(),t.arc(e[n][0]+(e[n+1][0]-e[n][0])*r,e[n][1]+(e[n+1][1]-e[n][1])*r,h*(.06+u()*.16),0,7),t.fill()}t.restore();for(let e=0;e<30;e++){let e=c*(.1+u()*.8),n=m+p*(.7+u()*.4),r=l*(.04+u()*.2);t.strokeStyle=u()<.6?a:i,t.globalAlpha=.8,t.lineWidth=1.5+u()*3.5,t.beginPath(),t.moveTo(e,n),t.lineTo(e+u()*2,n+r),t.stroke()}t.globalAlpha=1,C9(t,1400,c,l,u,a),C9(t,500,c,l,u,o)}}var E9=(e,t,n)=>{let r=p2(71),i=t*.5,a=n*.36,o=n*.26,s=`#101113`,c=`#c9c4b4`,l=`#5e7f7c`;e.lineCap=`round`,e.lineJoin=`round`,e.filter=`blur(${n*.04}px)`,e.globalAlpha=.55,e.fillStyle=`#173a3c`,e.beginPath(),e.ellipse(i,n*.5,t*.4,n*.36,0,0,7),e.fill(),e.filter=`none`,e.globalAlpha=1;let u=[];for(let e=0;e<8;e++){let r=e<4?-1:1,s=e%4,c=[],l=t*(.16+.1*s),d=n*(.52-.1*s);for(let t=0;t<=1.001;t+=.02){let s=Math.max(0,t-.55)/.45,u=s*s*9*r;c.push([i+r*(o*.35+l*Math.sin(t*1.6)*(1-s*.15))+Math.sin(u)*n*.075*s+Math.sin(t*9+e)*n*.018,a+o*.5+d*t*(1.15-.4*s)-Math.cos(u)*n*.06*s])}u.push(c)}let d=(t,r,i,a=0)=>{e.strokeStyle=i;for(let i=1;i<t.length;i++)e.lineWidth=Math.max(3,n*.1*r*(1-i/t.length*.82)),e.beginPath(),e.moveTo(t[i-1][0]+a,t[i-1][1]),e.lineTo(t[i][0]+a,t[i][1]),e.stroke()};for(let t of u){d(t,1.35,s),d(t,.98,l),d(t,.5,c,-n*.012);for(let r=5;r<t.length-4;r+=3)e.fillStyle=s,e.beginPath(),e.arc(t[r][0]+n*.02,t[r][1]+n*.012,n*.014*(1.2-r/t.length),0,7),e.fill(),e.fillStyle=c,e.beginPath(),e.arc(t[r][0]+n*.02,t[r][1]+n*.012,n*.006*(1.2-r/t.length),0,7),e.fill()}let f=(t,n)=>{e.fillStyle=n,e.beginPath(),e.moveTo(i-o*.72*t,a+o*.8),e.bezierCurveTo(i-o*1.5*t,a-o*.2,i-o*.95*t,a-o*1.3*t,i,a-o*1.28*t),e.bezierCurveTo(i+o*.95*t,a-o*1.3*t,i+o*1.5*t,a-o*.2,i+o*.72*t,a+o*.8),e.closePath(),e.fill()};f(1.09,s);let p=e.createRadialGradient(i-o*.4,a-o*.7,0,i,a,o*1.7);p.addColorStop(0,`#d8d3c4`),p.addColorStop(.45,l),p.addColorStop(1,`#16282b`),f(1,p);for(let t of[-1,1])e.fillStyle=s,e.beginPath(),e.ellipse(i+t*o*.46,a+o*.28,o*.32,o*.27,t*.3,0,7),e.fill(),e.fillStyle=`#d9a63c`,e.beginPath(),e.ellipse(i+t*o*.46,a+o*.28,o*.24,o*.2,t*.3,0,7),e.fill(),e.fillStyle=s,e.beginPath(),e.ellipse(i+t*o*.46,a+o*.28,o*.2,o*.055,t*.15,0,7),e.fill(),e.fillStyle=`#efe9d8`,e.beginPath(),e.arc(i+t*o*.46-o*.09,a+o*.19,o*.035,0,7),e.fill();e.strokeStyle=s;for(let t=0;t<26;t++){let t=r()*6.28,n=r()*o*.8;e.lineWidth=2+r()*3,e.beginPath(),e.arc(i+Math.cos(t)*n*.8,a-o*.5+Math.sin(t)*n*.55,o*(.03+r()*.07),0,7),e.stroke()}for(let i=0;i<26;i++){let i=t*(.15+r()*.7),a=n*(.55+r()*.3);e.strokeStyle=r()<.5?s:c,e.globalAlpha=.7,e.lineWidth=2+r()*4,e.beginPath(),e.moveTo(i,a),e.lineTo(i,a+n*(.04+r()*.12)),e.stroke()}e.globalAlpha=1,C9(e,1800,t,n,r,s)};function eS(e,t,n=!1,r=1){return(i,a,o)=>{let s=p2(t);i.strokeStyle=e,i.lineCap=`round`,i.lineJoin=`round`;let c=5+Math.floor(s()*3),l=(e,t,n)=>{let a=[e-n*.4,t+(s()-.5)*n];i.beginPath(),i.moveTo(a[0],a[1]);let o=3+Math.floor(s()*3);for(let r=0;r<o;r++){let r=[e+(s()-.5)*n,t+(s()-.5)*n*1.7];i.bezierCurveTo(a[0]+(s()-.3)*n,a[1]+(s()-.5)*n*1.4,r[0]-(s()-.3)*n,r[1]+(s()-.5)*n,r[0],r[1]),a=r}i.lineWidth=n*(.09+s()*.05)*r,i.stroke()};for(let e=0;e<c;e++){let t=(e+.5)/c;n?l(a*.5,o*(.08+.84*t),a*.62):l(a*(.06+.88*t),o*.46,o*.4)}i.lineWidth=(n?a*.05:o*.045)*r,i.beginPath(),n?(i.moveTo(a*.12,o*.1),i.quadraticCurveTo(a*.05,o*.6,a*.4,o*.97)):(i.moveTo(a*.05,o*.88),i.quadraticCurveTo(a*.5,o*.72,a*.96,o*.9)),i.stroke();for(let e=0;e<7;e++){let e=a*s(),t=o*(.3+s()*.4);i.lineWidth=2+s()*2,i.globalAlpha=.75,i.beginPath(),i.moveTo(e,t),i.lineTo(e,t+o*(.05+s()*.16)),i.stroke()}i.globalAlpha=1,C9(i,300,a,o,s,e)}}function tS(e,t,n,r=!0,i=1){return(a,o,s,c)=>{a.fillStyle=t,a.fillRect(0,0,o,s),r&&(a.strokeStyle=n,a.lineWidth=s*.03,a.strokeRect(s*.05,s*.05,o-s*.1,s-s*.1)),a.fillStyle=n,a.textAlign=`center`,a.textBaseline=`middle`;let l=s/(e.length+.5);e.forEach((e,t)=>{let n=l*.72*i;a.font=`700 ${n}px "Arial Narrow", "Liberation Sans Narrow", Arial, sans-serif`;let r=a.measureText(e).width;r>o*.86&&(n*=o*.86/r,a.font=`700 ${n}px "Arial Narrow", "Liberation Sans Narrow", Arial, sans-serif`),a.fillText(e,o/2,l*(t+.78))});for(let e=0;e<24;e++){a.fillStyle=`rgba(${90+c()*40},${40+c()*25},15,${.1+c()*.4})`;let e=c()<.7?c()<.5?c()*o*.08:o-c()*o*.08:c()*o,t=c()*s;a.beginPath(),a.ellipse(e,t,2+c()*s*.05,2+c()*s*.1,0,0,7),a.fill()}}}var nS=(e,t,n,r)=>{let i=e.createLinearGradient(0,0,0,n);i.addColorStop(0,`#8c8468`),i.addColorStop(.6,`#a88c5e`),i.addColorStop(1,`#8b7a58`),e.fillStyle=i,e.fillRect(0,0,t,n);let a=t/2,o=n*.66;for(let n=0;n<36;n++){let r=Math.PI+n/36*Math.PI,i=r+Math.PI/36;e.fillStyle=n%2?`#b9863a`:`#a09370`,e.beginPath(),e.moveTo(a,o),e.lineTo(a+Math.cos(r)*t,o+Math.sin(r)*t),e.lineTo(a+Math.cos(i)*t,o+Math.sin(i)*t),e.fill()}for(let[t,r]of[[.4,`#7c4a24`],[.375,`#c08a34`],[.3,`#8f5a26`],[.285,`#d0a044`],[.2,`#dcb85e`]])e.fillStyle=r,e.beginPath(),e.arc(a,o,n*t,Math.PI,0),e.fill();let s=(t,n,r)=>{for(let i=0;i<4;i++){e.fillStyle=[`#5f7a74`,`#86988a`,`#a9ad96`,`#c3bd9f`][i],e.beginPath();for(let[a,o]of[[-.8,.5],[0,.75],[.85,.48]])e.arc(t+a*r,n,r*o*(1-i*.17),Math.PI,0);e.fill()}};s(t*.13,n*.27,n*.11),s(t*.87,n*.22,n*.1),s(t*.3,n*.15,n*.06);let c=r=>{e.save(),e.translate(a+r*t*.3,n*.43),e.scale(r,1),e.rotate(-.5);let i=n*.36;e.fillStyle=`#28474a`,e.beginPath(),e.moveTo(-i*.95,i*.1),e.bezierCurveTo(-i*.5,-i*.5,i*.35,-i*.42,i*.72,0),e.bezierCurveTo(i*.4,i*.3,-i*.35,i*.22,-i*.95,i*.1),e.fill(),e.fillStyle=`#a24a24`,e.beginPath(),e.moveTo(-i*.85,i*.1),e.quadraticCurveTo(-i*1.35,-i*.28,-i*1.42,-i*.4),e.quadraticCurveTo(-i*1.12,0,-i*1.4,i*.42),e.quadraticCurveTo(-i*1.1,i*.25,-i*.85,i*.1),e.fill(),e.beginPath(),e.moveTo(-i*.3,-i*.28),e.quadraticCurveTo(0,-i*.72,i*.3,-i*.3),e.fill(),e.beginPath(),e.moveTo(i*.1,i*.15),e.quadraticCurveTo(-i*.05,i*.5,-i*.35,i*.45),e.quadraticCurveTo(-i*.2,i*.3,-i*.15,i*.18),e.fill(),e.strokeStyle=`#7b9486`,e.lineWidth=i*.014;for(let t=0;t<7;t++)for(let n=-2;n<3;n++)e.beginPath(),e.arc(-i*.55+t*i*.15,n*i*.085-i*.05+t%2*i*.042,i*.07,-1.2,1.2),e.stroke();e.fillStyle=`#cfc39b`,e.beginPath(),e.arc(i*.5,-i*.08,i*.045,0,7),e.fill(),e.fillStyle=`#1b2422`,e.beginPath(),e.arc(i*.51,-i*.08,i*.022,0,7),e.fill(),e.restore()};c(-1),c(1);for(let r=0;r<7;r++){let i=n*(.7+r*.052),a=n*.085;for(let n=-1;n<t/(a*1.7)+1;n++){let t=n*a*1.7+r%2*a*.85;[`#1d4a4c`,`#8fa08c`,`#2b6660`,`#a3ab90`,`#1f5452`].forEach((n,r)=>{e.fillStyle=n,e.beginPath(),e.arc(t,i+a*.5,a*(1-r*.2),Math.PI,0),e.fill()})}}e.strokeStyle=`#3c3a2c`,e.lineWidth=n*.012,e.strokeRect(n*.012,n*.012,t-n*.024,n-n*.024),e.strokeStyle=`#b89b5c`,e.lineWidth=n*.03,e.strokeRect(n*.04,n*.04,t-n*.08,n-n*.08),e.strokeStyle=`#26443f`,e.lineWidth=n*.008;let l=n*.05;for(let r of[n*.04,n-n*.04])for(let n=1;n<t/l-1;n++){let t=n*l;e.beginPath(),e.moveTo(t,r+l*.2),e.lineTo(t,r-l*.2),e.lineTo(t+l*.7,r-l*.2),e.lineTo(t+l*.7,r+l*.12),e.lineTo(t+l*.3,r+l*.12),e.stroke()}for(let i=0;i<3e3;i++)e.fillStyle=`rgba(${r()<.5?40:200},${r()<.5?34:180},${r()<.5?24:140},${r()*.13})`,e.beginPath(),e.arc(r()*t,r()*n,r()*12,0,7),e.fill()},rS={w:14,h:4.2,r:10.3,long:12.9},iS=async()=>{let e=new FontFace(`Lettres peintes`,`url(${b9})`,{weight:`700`});document.fonts.add(await e.load())},aS={nom:[2800,840,(e,t,n,r)=>{let i=t/rS.w,a=rS.r*i,o=`PHOTOREAL ENGINE`,s=t=>e.font=`700 ${t}px "Lettres peintes"`;s(100);let c=100*rS.long*i/[...o].reduce((t,n)=>t+e.measureText(n).width+9,0);s(c),e.textAlign=`center`,e.textBaseline=`alphabetic`;let l=[...o].map(t=>e.measureText(t).width+9*c/100),u=l.reduce((e,t)=>e+t,0),d=(n,r,s)=>{let c=-u/2/a;[...o].forEach((o,u)=>{e.save(),e.translate(t/2+n,1.48*i+a+r),e.rotate(c+l[u]/2/a),e.translate(0,-a),s(o),e.restore(),c+=l[u]/a})},f=u/2/a+.055,p=(n,r,o,s)=>{e.fillStyle=s,e.beginPath(),e.arc(t/2,1.48*i+a,a+r*i,-Math.PI/2-o,-Math.PI/2+o),e.arc(t/2,1.48*i+a,a+n*i,-Math.PI/2+o,-Math.PI/2-o,!0),e.fill()};p(-.46,1.4,f,`#123742`),p(-.36,-.28,f-.012,`#b98a3c`),p(1.22,1.3,f-.012,`#b98a3c`),e.fillStyle=`#05161b`,d(.035*i,.045*i,t=>e.fillText(t,0,0)),e.fillStyle=`#ecd59c`,d(0,0,t=>e.fillText(t,0,0)),e.globalCompositeOperation=`source-atop`;for(let i=0;i<2600;i++)e.fillStyle=`rgba(${r()<.5?`6,20,24`:`120,170,170`},${r()*.1})`,e.fillRect(r()*t,r()*n,20+r()*90,1+r()*5);e.globalCompositeOperation=`source-over`}],mural:[2560,1252,nS],graf0:[1024,400,T9(`ORMU`,[`#c9c5b9`,`#77797c`,`#0e0e10`,`#7c1a16`,`#b9b3a2`],3)],graf1:[1024,400,T9(`KESO`,[`#8fa3b8`,`#27426e`,`#0d0f14`,`#15224a`,`#c4bfae`],8)],graf2:[1280,640,T9(`NOKTE`,[`#b0382a`,`#511410`,`#0d0c0e`,`#b8b2a2`,`#c98f3a`],12)],graf3:[1024,560,T9(`ZARY`,[`#c2c6bc`,`#3f6d70`,`#0c1012`,`#123f3c`,`#a8a28f`],21)],graf4:[1536,744,T9(`DUSK`,[`#cfcabd`,`#5b5f68`,`#0b0b0e`,`#4c2a58`,`#8d8778`],33)],poulpe:[1536,1024,E9],tag0:[256,512,eS(S9[0],4,!0)],tag1:[256,512,eS(S9[2],9,!0)],tag2:[256,512,eS(S9[1],14,!0)],tag3:[256,512,eS(S9[0],23,!0)],tagw0:[512,256,eS(`#c9c4b6`,31,!1)],tagw1:[512,256,eS(`#26302f`,37,!1)],d100:[512,208,tS([`1 m 00`],`#cfc6a8`,`#16181a`)],d120:[512,208,tS([`1 m 30`],`#cfc6a8`,`#16181a`)],d260:[512,208,tS([`2 m 60`],`#cfc6a8`,`#16181a`)],petitbain:[512,216,tS([`PETIT BAIN`],`#d2ccb8`,`#1c2f4a`)],grandbain:[512,188,tS([`GRAND BAIN`],`#d2ccb8`,`#1c2f4a`)],douches:[512,130,tS([`DOUCHES`],`#22365c`,`#d9d3c0`)],vestiaires:[512,120,tS([`VESTIAIRES`],`#22365c`,`#d9d3c0`)],infirmerie:[512,120,tS([`INFIRMERIE`],`#d2ccb8`,`#8c1712`)],courir:[384,262,tS([`DÉFENSE`,`DE COURIR`],`#d2c9a8`,`#8c1712`)],plonger:[512,454,(e,t,n,r)=>{tS([``,``,`PLONGEON INTERDIT`],`#d8d2c0`,`#1b1c1e`,!1)(e,t,n,r),e.strokeStyle=`#a3261a`,e.lineWidth=n*.055,e.beginPath(),e.arc(t/2,n*.37,n*.27,0,7),e.moveTo(t/2-n*.19,n*.18),e.lineTo(t/2+n*.19,n*.56),e.stroke(),e.strokeStyle=`#1b1c1e`,e.lineWidth=n*.04,e.lineCap=`round`,e.beginPath(),e.moveTo(t/2-n*.12,n*.24),e.lineTo(t/2+n*.02,n*.36),e.lineTo(t/2+n*.12,n*.33),e.stroke()}],avis:[512,724,tS([`AVIS`,`Bonnet de bain`,`obligatoire`,`Douche avant`,`l'accès au bassin`,`Il est interdit`,`de courir`,`La Direction`],`#cfc6ac`,`#2a2620`,!0,.72)],affiche0:[360,510,(e,t,n,r)=>{e.fillStyle=`#c9bd9b`,e.fillRect(0,0,t,n),e.fillStyle=`#9b2b1e`,e.fillRect(0,0,t,n*.24),e.fillStyle=`#e2d7b8`,e.textAlign=`center`,e.font=`900 ${n*.085}px Impact, "Arial Black", sans-serif`,e.fillText(`GALA`,t/2,n*.105),e.fillText(`NAUTIQUE`,t/2,n*.2);for(let r=0;r<6;r++){if(e.fillStyle=[`#e0a23c`,`#1f4f63`,`#2f7385`,`#5f9aa0`,`#1f4f63`,`#173b4c`][r],e.beginPath(),!r)e.arc(t*.68,n*.4,n*.09,0,7);else{e.moveTo(0,n);for(let i=0;i<=24;i++)e.lineTo(i/24*t,n*(.44+r*.075)+Math.sin(i*.62+r*1.7)*n*.028);e.lineTo(t,n)}e.fill()}e.fillStyle=`#17191c`,e.beginPath(),e.ellipse(t*.4,n*.47,t*.2,n*.022,-.62,0,7),e.fill(),e.beginPath(),e.arc(t*.25,n*.56,n*.024,0,7),e.fill(),e.fillStyle=`#e2d7b8`,e.font=`700 ${n*.042}px Arial, sans-serif`,e.fillText(`Samedi 14 juin, 20 h`,t/2,n*.93);for(let i=0;i<300;i++)e.fillStyle=`rgba(60,45,25,${r()*.16})`,e.beginPath(),e.arc(r()*t,r()*n,r()*14,0,7),e.fill()}],affiche1:[300,424,tS([`TARIFS`,`Entrée . . . . 3 F`,`Enfant . . . . 2 F`,`Carnet . . . 25 F`,`Vestiaire . . 1 F`,`Douche . . . 1 F`],`#c4b994`,`#2b2620`,!0,.5)],affiche2:[300,424,tS([`HORAIRES`,`Lundi : fermé`,`Mardi 12 h à 19 h`,`Mercredi 9 h à 19 h`,`Samedi 9 h à 20 h`,`Dimanche 9 h à 13 h`],`#cfc6a8`,`#1f3a52`,!1,.46)],cross:[128,128,e=>{e.fillStyle=`#a3261a`,e.fillRect(46,14,36,100),e.fillRect(14,46,100,36)}],clock:[512,512,e=>{e.fillStyle=`#cfc8b4`,e.beginPath(),e.arc(256,256,250,0,7),e.fill(),e.fillStyle=`#1c1b19`;for(let t=0;t<60;t++)e.save(),e.translate(256,256),e.rotate(t/60*6.2832),e.fillRect(t%5?-2:-6,-238,t%5?4:12,t%5?14:34),e.restore();e.save(),e.translate(256,256);for(let[t,n,r]of[[3.45,130,13],[5,195,8]])e.save(),e.rotate(t),e.fillRect(-r/2,-n,r,n+30),e.restore();e.restore()}]};for(let e=1;e<5;e++)aS[`num`+e]=[256,256,t=>{t.fillStyle=`#17191a`,t.font=`900 230px Impact, "Arial Black", sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(``+e,128,140)}];var $={xW:-9,xC:9.2,xE:13.4,zN:5,zF:-34,wall:.7,poolX:5,poolZ0:-3,poolZ1:-28,shallowY:-1.3,deepY:-2.6,slopeA:-17,slopeB:-21.5,waterY:-1.325,spring:7.6,rise:3.9,bays:9,pitch:39/9,winW:3.5,sill:1.35,winSpring:5.1,balY:4.55,balT:.28,colW:.62,stairZ0:-9.2,stairZ1:-16.4,stairX:12},oS=e=>$.zN-(e+.5)*$.pitch,sS=e=>$.zN-e*$.pitch,cS=(($.xC-$.xW)**2/4+$.rise**2)/(2*$.rise),lS=($.xC+$.xW)/2,uS=$.spring+$.rise-cS,dS=Math.asin(($.xC-$.xW)/2/cS);function fS(e){return e>$.slopeA?$.shallowY:e<$.slopeB?$.deepY:$.shallowY+($.deepY-$.shallowY)*($.slopeA-e)/($.slopeA-$.slopeB)}function pS(e){let t=Math.min(1,Math.max(0,(-20.4-e)/2.6)),n=Math.min(1,Math.max(0,(e+34.2)/1.3));return 2.15*t*t*(3-2*t)*n*(.86+.16*Math.sin(e*1.7+.6)+.12*Math.sin(e*4.3))}var mS=(e,t,n)=>((e-t)/n)**2,hS=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function gS({read:e}){let t=(t,n)=>.55*e(t*.047,n*.047,0)+.3*e(t*.17+.3,n*.17+.3,1)+.15*e(t*.71,n*.71,1),n=(e,n)=>Math.abs(e)>$.poolX||n>$.poolZ0||n<-17.05?0:t(e,n)+.225*Math.exp(-mS(e,-1.9,2.8)-mS(n,-11.2,6))+.09*Math.exp(-mS(n,-16,2.2))-.09*hS(1.8,3.6,e)-.02,r=(e,n)=>Math.abs(e)<5.62&&n<-2.38&&n>-28.62?0:t(e,n)-.075+.15*Math.exp(-mS(e,-3.1,2.7)-mS(n,.3,1.8))+.08*Math.exp(-mS(e,-7,1.4)-mS(n,-11,5))+.075*Math.exp(-mS(e,7.4,1.4)-mS(n,-17,4))+.06*Math.exp(-mS(e,-2,5)-mS(n,-31,1.6))+.17*Math.exp(-mS(e,7.1,1.3)-mS(n,-22,1.5)),i=e=>{let t=[];for(let n=$.xW;n<$.xE;n++)for(let r=$.zF;r<$.zN;r++){let i=0;for(let t=0;t<=8;t++)for(let a=0;a<=8;a++)i=Math.max(i,e(n+t/8,r+a/8));i>.43&&t.push([n,r,n+1,r+1,i])}return t};return{plage:i(r),fond:i(n),mouille:(e,t,i)=>(i<-1.2||i>-.2&&i<.1)&&(i<-1.2?n:r)(e,t)>.57}}var _S=e=>e.toFixed(3),vS=[`moldy_plaster`,`green_paint`,`plaster_over_brick`,`cracked_plaster`,`aggregate_concrete`,`fine_rubble`,`broken_slabs`,`grey_plaster`,`brown_planks`,`peeling_painted_wood`,`rusty_painted_metal`,`rusted_sheet`,`dead_leaves`,`soil`,`dirty_tiles`,`broken_tiles`,`torn_tiles`,`formed_concrete`],yS=(e,t={})=>({recipe:`plain`,roughness:e,...t}),bS=e=>({recipe:`masonry_chip`,flags:{BREAK:e}}),xS=(e,t)=>({recipe:`carrelage`,flags:{FACE:e},albedo:t}),SS={plaster:{recipe:`mur_piscine`,albedo:[.266,.234,.185]},stone:{recipe:`stone`,albedo:[.333,.288,.211]},iron:{recipe:`painted_iron`,albedo:[.171,.086,.051]},rust:{recipe:`rusty_pipe`,albedo:[.28,.194,.122]},wood:{recipe:`worn_wood`,albedo:[.238,.174,.134]},paintwood:{recipe:`painted_wood`,albedo:[.661,.559,.52]},deck:{recipe:`concrete_floor`,albedo:[.151,.121,.086]},concrete:{recipe:`concrete`,albedo:[.34,.301,.23]},roof:{recipe:`concrete`,albedo:[.2,.12,.1]},ceiling:{recipe:`roof_battens`,albedo:[.218,.158,.105]},coping:{recipe:`margelle`,albedo:[.489,.425,.298]},tilewall:xS(0,[.198,.23,.168]),tilefloor:xS(1,[.195,.198,.155]),steps:xS(2,[.381,.418,.321]),fabric:yS(.92,{flags:{FABRIC:1},doubleSided:!0,albedo:[.861,.857,.86]}),leather:yS(.42,{albedo:[.8,.8,.8]}),plastic:yS(.34,{albedo:[.856,.866,.879]}),cardboard:yS(.9,{doubleSided:!0,albedo:[.8,.8,.8]}),glassy:yS(.07),bag:yS(.26,{doubleSided:!0,albedo:[.7,.7,.7]}),rubber:yS(.7,{albedo:[.1,.1,.1]}),paper:yS(.85,{doubleSided:!0,shadow:!1}),verre:yS(.1,{shadow:!1}),fil:yS(.55,{shadow:!1}),flame:{recipe:`flame`,shadow:!1},ampoule:{recipe:`bulb`,shadow:!1},paintmetal:{recipe:`painted_metal`,doubleSided:!0,albedo:[.749,.652,.624]},brique:bS(0),beton:bS(1),carreau:bS(2),plaque:bS(3),prop:{recipe:`prop`,doubleSided:!0},plant:{recipe:`foliage`,metal:.8,flags:{SWAY_STEM:1}},dirt:{recipe:`rubble`,scans:{cut_stone:`broken_slabs`},albedo:[.14,.11,.08]},bark:{recipe:`bark`,albedo:[.16,.12,.09]},ground:{recipe:`sous_bois`,albedo:[.13,.13,.06],shadow:!1},brickfar:{recipe:`immeuble`,albedo:[.4,.33,.26]},ivy:{recipe:`foliage`,metal:.75,flags:{CELLS:1,SWAY:1},transmission:.45},leafdry:{recipe:`foliage`,metal:.5,flags:{CELLS:1},reflection:!1},leafcard:{recipe:`foliage`,metal:.42,flags:{CELLS:1,SWAY:1},transmission:.68,albedo:[1,1,1]},grass:{recipe:`grass`,reflection:!1}},CS=(e,t,n,r)=>{let i=new yl;return i.moveTo(e,t),i.lineTo(n,t),i.lineTo(n,r),i.lineTo(e,r),i.closePath(),i};function wS(e,t,n,r=28){let i=new Cu(e,{depth:n-t,bevelEnabled:!1,curveSegments:r});i.applyMatrix4(new X().set(0,0,1,t,0,1,0,0,1,0,0,0,0,0,0,1));let a=i.index?i.toNonIndexed():i,o=a.attributes.position.array;for(let e=0;e<o.length;e+=9)for(let t=0;t<3;t++){let n=o[e+3+t];o[e+3+t]=o[e+6+t],o[e+6+t]=n}return a.deleteAttribute(`normal`),s9(a)}var TS=(e,t,n,r=28)=>{let i=new Cu(e,{depth:n-t,bevelEnabled:!1,curveSegments:r});return i.translate(0,0,t),s9(i.index?i.toNonIndexed():i)};function ES(e,t,n,r,i,a,o,s,c=36){let l=[];s>0&&l.push({z:n+i,y:r-s,nz:1,ny:0});for(let e=0;e<=c;e++){let t=e/c*Math.PI;l.push({z:n+Math.cos(t)*i,y:r+Math.sin(t)*i,nz:Math.cos(t),ny:Math.sin(t)})}s>0&&l.push({z:n-i,y:r-s,nz:-1,ny:0});let u=[],d=(e,t)=>[o+a[t][1],l[e].y+l[e].ny*a[t][0],l[e].z+l[e].nz*a[t][0]];for(let e=0;e<l.length-1;e++)for(let t=0;t<a.length-1;t++){let n=d(e,t),r=d(e+1,t),i=d(e+1,t+1),a=d(e,t+1);u.push(...n,...r,...i,...n,...i,...a)}let f=new po;f.setAttribute(`position`,new Z(u,3)),f.computeVertexNormals(),e.add(t,s9(f,18))}function eC(e,t,n,r,i,a=!1){let o=[],s=Math.max(1,Math.round(Math.abs(r-n)/2));for(let e=0;e<s;e++){let t=n+(r-n)*e/s,c=n+(r-n)*(e+1)/s;for(let e=0;e<i.length-1;e++){let n=[i[e][1],i[e][0],t],r=[i[e][1],i[e][0],c],s=[i[e+1][1],i[e+1][0],c],l=[i[e+1][1],i[e+1][0],t];a?o.push(...n,...r,...s,...n,...s,...l):o.push(...n,...s,...r,...n,...l,...s)}}let c=new po;c.setAttribute(`position`,new Z(o,3)),c.computeVertexNormals(),e.add(t,c)}function tC(e,t,n,r,i){let a=$.winW/2,o=$.xW-.34,s=$.sill,c=$.winSpring,l=[.5,.55,.5],u=(t,n,r=.032,i=.05)=>e.beam(`iron`,t,n,r,i,{c:l});u([o,s+.03,i-a],[o,s+.03,i+a],.07,.07);for(let e of[-1,1])u([o,s,i+e*(a-.02)],[o,c,i+e*(a-.02)],.06,.05);let d=e=>n()<.07?(n()-.5)*.18:0;for(let e=1;e<6;e++){let t=i-a+$.winW*e/6,r=e===3;if(!r&&n()<.05)continue;let l=d(e),f=s+(c-s)*.45;u([o,s,t],[o+l,f,t+l*.6],r?.055:.028,r?.07:.045),u([o+l,f,t+l*.6],[o,c,t],r?.055:.028,r?.07:.045)}for(let e=1;e<=7;e++){let t=s+(c-s)*e/7,r=e===7||e===4;!r&&n()<.05||u([o,t,i-a],[o,t,i+a],r?.055:.028,r?.065:.045)}let f=(e,t)=>{for(let n=0;n<20;n++){let r=n/20*Math.PI,a=(n+1)/20*Math.PI;u([o,c+Math.sin(r)*e,i+Math.cos(r)*e],[o,c+Math.sin(a)*e,i+Math.cos(a)*e],t,.045)}};f(a-.025,.06),f(.42,.04),f(1.02,.028);for(let e=1;e<10;e++){let t=e/10*Math.PI;u([o,c+Math.sin(t)*.42,i+Math.cos(t)*.42],[o,c+Math.sin(t)*a,i+Math.cos(t)*a],.028,.04)}let p=e=>{if(n()<.34+.22*Math.max(0,m2(r*1.7,e[0][0]*.6,e[0][1]*.6))){if(n()<.6){let r=Math.floor(n()*e.length),i=e[r],a=e[(r+1)%e.length],s=e[(r+e.length-1)%e.length],c=.2+n()*.6,l=.2+n()*.6,u=[i[0]+(a[0]-i[0])*c,i[1]+(a[1]-i[1])*c],d=[i[0]+(s[0]-i[0])*l,i[1]+(s[1]-i[1])*l],f=[(u[0]+d[0]+i[0])/3+(n()-.5)*.08,(u[1]+d[1]+i[1])/3+(n()-.5)*.08];t.push({v:[o,i[0],i[1],o,u[0],u[1],o,f[0],f[1],o,i[0],i[1],o,f[0],f[1],o,d[0],d[1]],k:.35+n()*.5})}return}let i=[],a=(n()-.5)*.02;for(let t=1;t<e.length-1;t++)i.push(o,e[0][0],e[0][1],o+a,e[t][0],e[t][1],o,e[t+1][0],e[t+1][1]);t.push({v:i,k:n()<.12?.9:.15+n()*n()*.6})};for(let e=0;e<6;e++)for(let t=0;t<7;t++){let n=i-a+$.winW*e/6,r=n+$.winW/6,o=s+(c-s)*t/7,l=o+(c-s)/7;p([[o,n],[o,r],[l,r],[l,n]])}for(let[e,t]of[[.42,1.02],[1.02,a-.03]])for(let n=0;n<10;n++){let r=n/10*Math.PI,a=(n+1)/10*Math.PI,o=(e,t)=>[c+Math.sin(t)*e,i+Math.cos(t)*e];p([o(e,r),o(t,r),o(t,(r+a)/2),o(t,a),o(e,a)])}if(r===0||r===1)for(let t=0;t<(r===0?9:3);t++){let r=s+.25+t*.27+n()*.08,c=(n()-.5)*.12,l=i-a*(.5+n()*.55),u=i+a*(.5+n()*.55);n()<.18||e.beam(`wood`,[o+.07,r-c,l],[o+.07,r+c,u],.025,.17,{c:[.35,.3,.26],uo:[n()*9,n()*9]})}}function nC(e,t,n){let r=$.colW/2;e.box(`plaster`,[t-r,.5,n-r],[t+r,2.62,n+r],{bevel:.035}),e.box(`stone`,[t-r-.09,0,n-r-.09],[t+r+.09,.36,n+r+.09],{bevel:.03}),e.box(`stone`,[t-r-.05,.36,n-r-.05],[t+r+.05,.5,n+r+.05],{bevel:.04}),e.box(`stone`,[t-r-.03,2.5,n-r-.03],[t+r+.03,2.57,n+r+.03],{bevel:.02}),e.box(`stone`,[t-r-.04,2.66,n-r-.04],[t+r+.04,2.76,n+r+.04],{bevel:.02}),e.box(`stone`,[t-r-.1,2.76,n-r-.1],[t+r+.1,2.86,n+r+.1],{bevel:.03}),e.box(`stone`,[t-r-.15,2.86,n-r-.15],[t+r+.15,3.02,n+r+.15],{bevel:.03}),e.collide([t-r-.06,0,n-r-.06],[t+r+.06,3,n+r+.06]);let i=$.balY,a=$.spring;e.box(`plaster`,[t-.2,i,n-.2],[t+.2,a,n+.2],{bevel:.03}),e.box(`stone`,[t-.2-.06,i,n-.2-.06],[t+.2+.06,i+.22,n+.2+.06],{bevel:.03}),e.box(`stone`,[t-.2-.05,a-.42,n-.2-.05],[t+.2+.05,a-.34,n+.2+.05],{bevel:.02}),e.box(`stone`,[t-.2-.12,a-.2,n-.2-.12],[t+.2+.12,a,n+.2+.12],{bevel:.03}),e.collide([t-.2,i,n-.2],[t+.2,a,n+.2])}function rC(e,t,n,r,i,a,o){let s=new J().subVectors(new J(...r),new J(...n)).cross(new J().subVectors(new J(...a),new J(...n))).normalize().multiplyScalar(.05),c=s.y>0?s:s.negate(),l=e=>[e[0]+c.x,e[1]+c.y,e[2]+c.z],u=[],d=(e,t,n,r)=>{new J(...t).sub(new J(...e)).cross(new J(...n).sub(new J(...e))).dot(r)<0?u.push(...e,...n,...t):u.push(...e,...t,...n)},f=c.clone().negate();d(n,r,i,f),d(n,i,a,f);let p=l(n),m=l(r),h=l(i),g=l(a);d(p,m,h,c),d(p,h,g,c);let _=new po;_.setAttribute(`position`,new Z(u,3)),_.computeVertexNormals(),e.add(t,_,{c:o})}var iC=[],aC=(e,t,n,r)=>1-Math.abs(m2(e,t,n,r));function oC(e,t,n){let r=Math.hypot(t,n);if(r>=1)return 0;let i=e[4],a=e[5],o=e[0]+t*e[2],s=e[1]+n*e[3],c=Math.min(1,i*2.5),l=(1-r)**.6;return(1-r*r)**1.6*i*(1+.5*m2(t*3,n*3,0,a))+l*c*(.1*(aC(o*1.6,0,s*1.6,a)-.6)+.075*(aC(o*4.3,2,s*4.3,a+1)-.65)+.03*m2(o*11,4,s*11,a+2))}function sC(e,t){let n=0;for(let r of iC){if(!r[6]&&(Math.abs(e)>$.poolX||t>$.poolZ0||t<$.poolZ1)||r[6]&&Math.abs(e)<$.poolX)continue;let i=(e-r[0])/r[2],a=(t-r[1])/r[3];i*i+a*a<1&&(n=Math.max(n,oC(r,i,a)-.02))}return n}var cC=(e,t)=>e[6]?0:fS(t),lC=(e,t)=>e.clone().multiply(t),uC=class{B;m;R;constructor(e,t,n){this.B=e,this.m=t,this.R=n}box(e,t,n,r=[1,1,1],i=[0,0,0],a=.006){this.B.add(e,g9(n[0],n[1],n[2],a),{m:lC(this.m,c9(t,i)),uv:`local`,c:r,uo:[this.R()*20,this.R()*20]})}beam(e,t,n,r,i,a=[1,1,1]){let o=e=>{let t=new J(...e).applyMatrix4(this.m);return[t.x,t.y,t.z]};this.B.beam(e,o(t),o(n),r,i,{c:a,bevel:Math.min(r,i)*.18,uo:[this.R()*20,this.R()*20]})}tube(e,t,n,r=20,i=8,a=[1,1,1],o=.5){this.B.tube(e,t,n,r,i,{m:this.m,c:a,tension:o,uo:[this.R()*9,this.R()*9]})}geo(e,t,n=[0,0,0],r=[0,0,0],i=[1,1,1],a=1,o=`local`,s=1){this.B.add(e,t,{m:lC(this.m,c9(n,r,a)),uv:o,c:i,us:s,uo:[this.R()*9,this.R()*9]})}lathe(e,t,n=20,r=[0,0,0],i=[0,0,0],a=[1,1,1]){this.B.lathe(e,t,n,{m:lC(this.m,c9(r,i)),c:a,uo:[this.R()*9,0]})}},dC=[],fC=[[-1,-1.3,-10.2],[-5.5,0,-18.1],[2.35,0,-30.4]],pC=[.1,9.4,-29.6],mC=.12,hC=[],gC=[],_C=class{m=[];c=[];push(e,t){e.toArray(this.m,this.m.length),this.c.push(...t)}},vC=new X,yC=new cn,bC=new mr,xC=new J,SC=new J,CC=(e,t,n,r,i,a,o,s=o,c=o)=>vC.compose(xC.set(e,t,n),yC.setFromEuler(bC.set(r,i,a)),SC.set(o,s,c));function wC(e,t=4,n=5){let r=new ed(1,1,t,n),i=r.attributes.position,a=[.35,.8,1.35][e];for(let t=0;t<i.count;t++){let n=i.getX(t),r=i.getY(t);i.setXYZ(t,n*(1-.18*a*Math.abs(n)),r*(1-.1*a*Math.abs(r)),a*(n*n*.55+r*r*.22+(e===1?.16*n*r:0))+.02*Math.sin(r*9+e*2))}return r.computeVertexNormals(),r}var TC=new X,EC=[[12.8,-.2,.5,1.1,26],[12.3,4.3,.9,.5,26],[9.9,.2,.9,.7,18],[8.4,4.4,.8,.4,12],[12.9,-8.6,.4,1.6,26],[12.9,-13,.4,1.6,20],[12.8,-23,.5,1.8,30],[12.8,-29.4,.5,1.8,24],[9.3,-12.7,.9,.8,16],[9.3,-21.3,.9,.8,16],[-8.3,3.6,.5,1.1,18],[-8.4,-22.8,.5,1.6,22],[-3,4.6,2.6,.35,22],[3.6,4.6,1.4,.3,14],[.5,-33.4,6,.5,40],[-2.9,-8.6,1.4,2.2,14,$.shallowY],[2.6,-14.4,1.6,1.8,14,$.shallowY]],ew=`
// enduit tombé : bord net et dentelé, le même pour le mur et pour les peintures posées dessus. l : niveau de détail du bruit à l'échelle 1
float peelMask(vec2 uv, float y, float l) {
#define NL(f,o) textureLod(uNoise,uv*f+o,max(l+log2(f),0.))
  float fin = textureLod(uSetA, vec3(uv * .54, S_plaster_over_brick), max(l + .6, 2.6)).a;
  l = max(l, 2.7);
  float n = .42 * NL(.06, 0.).r + .3 * NL(.23, .4).g + .2 * NL(.9, 0.).g + .1 * NL(3.7, 0.).a,
    lv = .05 * smoothstep(1.2, .1, y) + .05 * smoothstep(5., 7.5, y) - .02;
  return n + lv + .05 * (textureLod(uSetA, vec3(uv * .54, S_plaster_over_brick), max(l + 2.1, 5.)).a - .5) + .006 * (fin - .5);
}
float peelLod(vec2 uv) {
  return log2(max(length(dFdx(uv)), length(dFdy(uv))) * 1024. + 1e-6);
}
`,tw={mur_piscine:{functions:ew,surface:`
  // murs : badigeon moisi en haut, peinture verte en bas, enduit tombé jusqu'à la brique
  vec2 uv = vUv;
  float y = vW.y;
  frame(uv);
  uv = plx(uv, S_moldy_plaster, .5, .018);
  float line = y - 1.92 + .012 * (nz(uv * .7).g - .5);
  float low = smoothstep(.004, -.004, line) * step(-.01, y);
  vec4 a0, b0, a2, b2;
  if (low > .5) setVar(S_green_paint, uv * .5, a0, b0);
  else setVar(S_moldy_plaster, uv * .5, a0, b0);
  vec2 o0 = gOf;
  vec3 c = low > .5 ? des(a0.rgb, .24) * vec3(.94, 1.01, 1.08) : des(a0.rgb, .42) * .8;
  if (low <= .5) c *= 1. + .95 * smoothstep(.12, .02, lum(c));
  float h0 = a0.a, ro = low > .5 ? mix(b0.z, .42, .35) : b0.z;
  float band = smoothstep(.05, .042, abs(line - .045));
  c = mix(c, vec3(.022, .05, .045) * (.6 + 1.2 * a0.a),
    band * step(.0, line + .1) * smoothstep(.35, .42, a0.a + .25));
  setVar(S_plaster_over_brick, uv * .54, a2, b2);
  vec2 o2 = gOf;
  float pl = peelLod(uv), p0 = peelMask(uv, y, pl), pw = max(fwidth(p0) * .7, .0016),
    k = smoothstep(.54 - pw, .54 + pw, p0);
  // croûte soulevée au bord des manques : la tranche de l'enduit prend la lumière, la brique dessous reste dans son ombre
  vec4 a3, b3;
  setTex(S_cracked_plaster, uv * .8, a3, b3);
  float rim_ = smoothstep(.485, .545, p0) * (1. - k);
  c = mix(c, des(a3.rgb, .35) * (low > .5 ? vec3(.45, .62, .52) : vec3(.86)), rim_ * .75);
  vec2 nn = mix(mix(b0.xy, b3.xy, rim_), b2.xy, k);
  float lev = (1. - smoothstep(.0, .014, abs(p0 - .536))) * smoothstep(3.2, 1.2, pl);
  if (lev > .01) {
    vec2 e = vec2(.007, 0.);
    vec2 g = vec2(peelMask(uv + e.xy, y, pl) - peelMask(uv - e.xy, y, pl), peelMask(uv + e.yx, y + e.x, pl)
      -peelMask(uv - e.yx, y - e.x, pl));
    nn += g / (length(g) + .004) * lev * .75;
    c = mix(c, des(a2.rgb, .4) * 1.35, lev * (1. - k) * smoothstep(.531, .539, p0) * .4
      * sat(.35 + .8 * g.y / (length(g) + .004)));
  }
  vec3 raw = des(a2.rgb, .42) * vec3(.95, .965, .87);
  s.alb = mix(c, raw, k);
  s.ro = mix(mix(ro, b3.z, rim_), b2.z, k);
  s.ao = mix(mix(b0.w, b3.w, rim_), b2.w, k);
  float dE = p0 - .54;
  s.ao *= 1. - .62 * k * smoothstep(.022, .0, dE);
  // coulures et suie, posées par le bâtiment : sous les fenêtres, sous la corniche, au pied du mur
  float dr = nz(vec2(uv.x * .62, uv.y * .035)).g, dr2 = nz(vec2(uv.x * 2.3 + .2, uv.y * .06)).a;
  float st = smoothstep(.5, .74, dr) * .7 + smoothstep(.56, .8, dr2) * .5;
  st *= .3 + .7 * smoothstep(.3, .75, nz(uv * .052 + .5).r);
  s.alb *= mix(vec3(1.), vec3(.34, .31, .27), sat(st) * .85);
  float soot = smoothstep(.45, .8, nz(uv * .09 + .2).r);
  s.alb *= 1. - .4 * soot;
  float leak = smoothstep(.55, .8, nz(vec2(uv.x * .13, .4)).r) * smoothstep(3., 7.3, y);
  s.alb = mix(s.alb, s.alb * vec3(.42, .36, .26), leak);
  float damp = smoothstep(.75, .0, y + .35 * nz(uv * .4).g) * step(-.1, y);
  s.alb *= 1. - .45 * damp;
  s.ro = mix(s.ro, .5, damp * .5);
  s.alb = mix(s.alb, vec3(.035, .05, .018) * (.6 + a0.a), damp * smoothstep(.5, .75, nz(uv * .6).g) * .75);
  s.n = tn(nn * 1.25);
  gMic = k > .5 ? micro(S_plaster_over_brick, uv * .54 + o2, .54, a2.a, .017) : micro(low > .5 ? S_green_paint : S_moldy_plaster, uv * .5 + o0, .5, h0, low > .5
    ? .0022 : .0055);
`},margelle:{surface:`
  vec2 uv = vUv;
  frame(uv);
  setVar(S_grey_plaster, uv * .7, a, b);
  gMic = micro(S_grey_plaster, uv * .7 + gOf, .7, a.a, .006);
  float g = nz(uv * .35).g, g2 = nz(uv * 1.9).a;
  vec3 base = vC * a.rgb * vec3(2.15, 2., 1.85);
  s.ro = mix(.3, .78, smoothstep(.4, .72, g * .6 + a.a * .4));
  vec4 a3, b3;
  setTex(S_cracked_plaster, uv * 1.1, a3, b3);
  float ch = net(smoothstep(.6, .76, nz(uv * 1.3 + .2).g * .7 + nz(uv * 4.).g * .3), .5, hl(S_cracked_plaster, uv * 1.1));
  base = mix(base, des(a3.rgb, .3) * .75, ch);
  b = mix(b, b3, ch);
  s.ro = mix(s.ro, .9, ch);
  float dirt = smoothstep(.42, .75, g * .5 + g2 * .3 + (1. - a.a) * .2);
  s.alb = mix(base, base * vec3(.3, .25, .19), dirt * .8);
  s.ro = mix(s.ro, .9, dirt * .7);
  float mo = smoothstep(.55, .75, nz(vW.xz * .28 + vW.y * .2).g) * sat(gN.y + .2);
  s.alb = mix(s.alb, vec3(.045, .07, .02) * (.5 + a.a), mo * .6);
  s.n = tn(b.xy * 1.1);
  s.ao = b.w;
  addDust(s, .5);
`},carrelage:{flags:{FACE:1},surface:`
  // carrelage : trois états scannés (sale, cassé, arraché) sur la même trame, carreau par carreau
#if FACE == 0
  const float TS = .15;
#else
  const float TS = .17;
#endif
  vec2 uv = vUv;
#if FACE == 0
  uv.y += .085;
#endif
#if FACE == 2
  uv.y = gN.y > .5 ? uv.y + 3. : uv.y;
#endif
  frame(uv);
  float dep = uWaterY - vW.y;
  bool under = dep > .0 && abs(vW.x) < 5.1 && vW.z < -3. && uRefl < .5; // réfraction du fond sous l'eau
  if (under) {
    vec3 wn = waterN(vW.xz, .012, length(cameraPosition - vW) * .0014);
    uv += wn.xz * min(dep, 1.2) * .55;
  }
  vec2 g = uv / TS, id = floor(g), dx = dFdx(uv) / (TS * 12.) * .6, dy = dFdy(uv) / (TS * 12.) * .6;
  vec4 h = h42(id + 17.);
  float lo = nz(uv * .055).r, md = nz(uv * .21 + .17).g, hi = nz(uv * 1.1).g, fi = nz(uv * 4.1).a;
  vec2 ci = (id + .5) * TS;
  float dmg = textureLod(uNoise, ci * .085 + .5, 0.).g * .55 + textureLod(uNoise, ci * .31 + .2, 0.).g * .3
    +textureLod(uNoise, ci * 1.1, 0.).a * .15 + (h.z - .5) * .05;
#if FACE == 0
  dmg += .05 * smoothstep(-.6, -1.6, vW.y);
#endif
  bool arrache = dmg > .6;
  float L = arrache ? S_torn_tiles : dmg > .52 ? S_broken_tiles : S_dirty_tiles;
  vec2 tu = arrache ? uv / (TS * 12.) : (g - id + floor(h.xy * 12.)) / 12.;
  a = textureGrad(uSetA, vec3(tu, L), dx, dy);
  b = textureGrad(uSetB, vec3(tu, L), dx, dy);
  b.xy = b.xy * 2. - 1.;
  gMic = under ? 1. : micro(L, tu, 1. / (TS * 12.), a.a, dmg <= .52 ? .0035 : .007);
  float tm = smoothstep(.13, .3, lum(a.rgb));
  vec3 rel = a.rgb / .62;
  vec4 hc = h42(id + 17.);
  vec3 cream = mix(vec3(.66, .63, .5), vec3(.52, .55, .43), hc.x),
    green = mix(vec3(.05, .18, .165), vec3(.12, .31, .28), hc.y);
  cream *= .84 + .26 * hc.w;
  float dirt;
  vec3 c;
#if FACE == 0
  float r = id.y;
  float gr = 0.;
  if (r > -1.5) gr = 1.;
  if (r < -4.5 && r > -6.5) gr = 1.;
  gr = max(gr, step(.98 - smoothstep(.52, .72, md) * .12, hc.x));
  gr *= 1. - step(.95, hc.w);
  cream = mix(cream, vec3(.36, .5, .43) * (.8 + .35 * hc.w), smoothstep(.42, .66, lo * .6 + hi * .4) * .6);
  c = mix(cream, green, gr);
  if (vW.z < -27.9 || vW.z > -3.05) {
    float ln = abs(abs(abs(vW.x) - 2.5) - 1.25);
    if (ln < .16 && vW.y > -2.3) c = vec3(.02, .05, .06);
  }
  float dr = nz(vec2(uv.x * .6 + .02 * sin(uv.y * 3.), uv.y * .09)).g, dr2 = nz(vec2(uv.x * 2.3, uv.y * .21)).a;
  dirt = smoothstep(.48, .74, dr) * .7 + smoothstep(.54, .8, dr2) * .4 + .05;
  float rust = smoothstep(.54, .7, nz(vec2(uv.x * .7 + .4, uv.y * .09)).g) * smoothstep(.34, .56, hi);
  float btm = smoothstep(.75, .0, vW.y - (vW.z > -17. ? -1.3 : max(-2.6, -1.3 - (-17. - vW.z) * .289))
    +.45 * (md - .5));
#else
  c = mix(vec3(.62, .6, .52), vec3(.47, .48, .42), hc.x) * (.8 + .3 * hc.w);
#if FACE == 1
  float ln = abs(abs(abs(ci.x) - 2.5) - 1.25);
  bool lane = ln < .17 && ci.y < -5.95;
  float tb = step(abs(ci.y + 6.05), .17) * step(ln, .45);
  if (lane || tb > .5) c = mix(vec3(.018, .022, .026), vec3(.045, .042, .038), hc.x);
  c = mix(c, mix(cream, green, step(.5, hc.y)) * .9, step(.975, hc.z));
#else
  if (gN.y < .5) c = mix(cream, green, step(.8, hc.x));
#endif
  dirt = smoothstep(.44, .74, lo * .45 + md * .35 + hi * .2) * .8;
  float rust = smoothstep(.6, .76, md) * smoothstep(.4, .62, hi) * .8;
  float btm = 0.;
#endif
  c *= rel;
  c = mix(c, c * vec3(.42, .34, .22), sat(dirt));
  float gl = mix(max(b.z * .55, .07) + .1 * hc.y, .7, sat(dirt) * .75);
  c = mix(c, vec3(.25, .1, .034) * rel, rust * .65);
  gl = mix(gl, .82, rust * .7);
  s.alb = mix(a.rgb * vec3(1.05, .95, .8), c, tm);
  s.ro = mix(.92, gl, tm);
  vec2 tilt = (hc.zw - .5) * .04;
  s.n = tn(b.xy * 1.5 + tilt * tm);
  s.ao = b.w;
  s.alb = mix(s.alb, vec3(.032, .042, .018) * (.6 + fi), btm * .85);
  s.ro = mix(s.ro, .85, btm);
#if FACE != 0
  // limon, gravats fins et feuilles accumulés
  if (gN.y > .5) {
    vec4 a2, b2, a3, b3;
    setTex(S_fine_rubble, uv * .75, a2, b2);
    setTex(S_soil, uv * .6, a3, b3);
    float m0 = nz(vW.xz * .07 + .11).r * .52 + nz(vW.xz * .31).g * .34 + nz(vW.xz * 1.3).g * .14;
    float mud = netw(smoothstep(.485, .67, m0), .5, .5 + (mix(a3.a, a2.a, .75) - .5) * 1.5, .05);
    float gm = smoothstep(.55, .7, m0 + .1 * (nz(vW.xz * .9).g - .5));
    vec3 mc = mix(des(a3.rgb, .35) * vec3(.36, .31, .25), des(a2.rgb, .2) * vec3(.8, .72, .62), gm);
    s.alb = mix(s.alb, mc, mud);
    s.ro = mix(s.ro, .94, mud);
    s.n = normalize(mix(s.n, tn(mix(b3.xy, b2.xy * 1.5, gm)), mud));
    s.ao = mix(s.ao, mix(1., b2.w, gm), mud);
    if (mud > .5) gMic = gm > .4 ? micro(S_fine_rubble, uv * .75, .75, a2.a, .014) : 1.;
    float dm;
    float w = puddle(vW, (.55 - mix(a.a, a2.a + .15, mud)) * 1.2, dm);
    if (vW.z < -17.05) w = 0.;
#if FACE == 2
    w = 0.;
    dm *= .4;
#endif
    s.alb *= mix(1., .55, dm);
    s.ro = mix(s.ro, min(s.ro, .16), dm * .8);
    s.alb *= mix(1., .72, w);
    s.ro = mix(s.ro, .02, w);
    s.wet = w;
    s.n = normalize(mix(s.n, vec3(0., 1., 0.), w));
    gMic = mix(gMic, 1., w);
  }
#endif
  if (under) {
    float sh = smoothstep(.0, .25, dep);
    s.alb = mix(s.alb, vec3(.05, .055, .025), .45 * sh);
    s.ro = .6;
  }
`},sous_bois:{surface:`
  vec2 uv = vUv;
  frame(uv);
  vec4 a2, b2;
  setVar(S_dead_leaves, uv * .6, a, b);
  setTex(S_soil, uv * .5, a2, b2);
  float k = smoothstep(.35, .6, nz(uv * .1).g);
  s.alb = mix(a.rgb, a2.rgb * vec3(.3, .3, .18), k * .6);
  s.ro = .95;
  s.n = tn(b.xy * 1.2);
  s.ao = b.w;
`},immeuble:{surface:`
  vec2 q = vec2(vUv.x / 2.6, vW.y / 2.9);
  vec2 f = fract(q);
  float wn = step(.3, f.x) * step(f.x, .7) * step(.25, f.y) * step(f.y, .8) * step(abs(gN.y), .5);
  frame(vUv);
  setVar(S_plaster_over_brick, vUv * .4, a, b);
  float sil = step(.27, f.x) * step(f.x, .73) * step(.2, f.y) * step(f.y, .83) * step(abs(gN.y), .5) - wn,
    cr = wn * step(min(abs(f.x - .5), abs(f.y - .58)), .012);
  s.alb = mix(a.rgb * vec3(.62, .56, .5), vec3(.03, .035, .04), wn);
  s.alb = mix(s.alb, vec3(.3, .28, .24), max(sil, cr));
  s.ro = mix(b.z, .5, wn);
  s.n = mix(tn(b.xy), gN, wn);
`},decal:{functions:ew+`
struct Tile {
  float m;
  vec2 nb;
  vec2 id;
  vec4 h;
  float w;
};
Tile tile(vec2 uv, float s) {
  Tile t;
  vec2 g = uv / s;
  t.id = floor(g);
  vec2 f = g - t.id - .5, a = abs(f);
  vec2 fw = fwidth(g);
  t.w = max(fw.x, fw.y);
  vec2 e = .5 - a;
  float d = min(e.x, e.y);
  float cr = length(max(a - .44, 0.));
  d = min(d, .06 - cr);
  t.m = mix(smoothstep(.012 - t.w * .5, .026 + t.w * .5, d), .93, smoothstep(.25, .7, t.w));
  t.nb = sign(f) * smoothstep(vec2(.085), vec2(.012), e) * (1. - smoothstep(.08, .35, t.w));
  t.h = h42(t.id + 17.);
  return t;
}
`,flags:{DECAL:1},surface:`
  // peintures murales et panneaux : mêlés au support selon leur usure, sans pointillés
  vec4 tx = texture(uTex, vUv, -.5);
  float al = tx.a;
  vec2 mq = abs(gN.x) > .5 ? vW.zy : vW.xy;
  frame(mq);
  setVar(vW.y > 1.92 ? S_moldy_plaster : S_green_paint, mq * .5, a, b);
  tx.rgb *= .7 + .6 * a.a;
  if (vC.r < .1) {
    vec2 q = mq;
    // le nom, au-dessus de la fresque, repeint plus tard : il a moins souffert que le mur
    float neuf = step(5.5, vW.y) * step(.5, gN.z);
    float p0 = peelMask(q, vW.y, peelLod(q)) - .19 * neuf, pw = max(fwidth(p0) * .7, .0016);
    al *= 1. - smoothstep(.531 - pw, .531 + pw, p0);
    al *= 1. - .55 * smoothstep(.49, .53, p0) * smoothstep(.45, .6, nz(q * 2.7).g);
    al *= mix(.62 + .38 * nz(q * .9).g, 1., .6 * neuf);
    al *= 1. - .45 * smoothstep(.5, .78, nz(vec2(q.x * .62, q.y * .035)).g);
    s.n = tn(b.xy * 1.2);
  }
  else if (vC.r < .6) {
    vec2 q = vW.xy;
    float p0 = .5 * nz(q * .1 + .2).g + .35 * nz(q * .42).g + .15 * nz(q * 2.1).a;
    al *= 1. - smoothstep(.565, .575, p0);
    tx.rgb *= .75 + .5 * nz(q * .5).g;
    Tile t = tile(q, .1);
    tx.rgb *= mix(.55, 1., t.m);
    tx.rgb *= .86 + .28 * t.h.x;
    s.ro = .4;
    s.n = tn(t.nb * .3 + (t.h.zw - .5) * .05 + b.xy * .3);
  }
  else {
    float w = nz(vUv * 3. + vW.xz).g;
    al *= 1. - smoothstep(.68, .72, w);
    tx.rgb *= .7 + .45 * w;
    s.ro = .42;
    s.n = tn(b.xy * .25);
  }
  if (al < .012) discard;
  gAl = al;
  s.alb = tx.rgb;
  if (vC.r < .1) s.ro = .6;
`}},nw=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},rw=13,iw={verre:.1,sol:.15,eau:.28},aw=(e,t)=>Math.abs(e)<$.poolX&&t<$.poolZ0&&t>$.poolZ1;function ow({v:e,k:t}){let n=e.filter((e,t)=>t%3==1),r=e.filter((e,t)=>t%3==2),[i,a,o,s]=[Math.min(...n),Math.max(...n),Math.min(...r),Math.max(...r)];return{v:e,k:t,uv:n.flatMap((e,t)=>[(r[t]-o)/(s-o||1),(n[t]-i)/(a-i||1)])}}var sw=(e=`./piscine/`)=>async({noise:t})=>{let n=new Map;await iS(),await Promise.all([`objets.bin`,`debris.bin`,`toiles.bin`].map(t=>v9(e+t,n)));let r=new h9,{panes:i}=function(e){let t=p2(11),n=[],{xW:r,xC:i,xE:a,zN:o,zF:s,poolX:c,poolZ0:l,poolZ1:u}=$;{let t=CS(s-.7,-.6,o+.7,8.4);for(let e=0;e<$.bays;e++){let n=oS(e),r=$.winW/2,i=new vl;i.moveTo(n-r,$.sill),i.lineTo(n-r,$.winSpring),i.absarc(n,$.winSpring,r,Math.PI,0,!0),i.lineTo(n+r,$.sill),i.closePath(),t.holes.push(i)}e.add(`plaster`,wS(t,r-$.wall,r,28))}let d=[1,.97,.9];for(let i=0;i<$.bays;i++){let a=oS(i),o=$.winW/2;ES(e,`stone`,a,$.winSpring,o,[[0,0],[0,.05],[.05,.09],[.12,.09],[.15,.06],[.21,.06],[.25,.11],[.3,.11],[.33,0]],r,$.winSpring-$.sill),e.box(`stone`,[r-.62,$.sill-.1,a-o-.18],[r+.17,$.sill+.02,a+o+.18],{bevel:.025,c:d}),e.box(`stone`,[r,$.sill-.2,a-o-.08],[r+.09,$.sill-.1,a+o+.08],{bevel:.02,c:d}),e.box(`stone`,[r,$.winSpring+o-.03,a-.13],[r+.17,$.winSpring+o+.46,a+.13],{bevel:.025}),tC(e,n,t,i,a)}for(let t=0;t<=$.bays;t++){let n=Math.max(s+.32,Math.min(o-.32,sS(t))),i=r;e.box(`plaster`,[i,0,n-.31],[i+.26,7.05,n+.31],{bevel:.02});for(let t of[-.17,0,.17])e.box(`plaster`,[i+.26,1.55,n+t-.055],[i+.295,6.55,n+t+.055],{bevel:.014});e.box(`stone`,[i,0,n-.4],[i+.36,.34,n+.4],{bevel:.03,solid:!0}),e.box(`stone`,[i,.34,n-.36],[i+.32,.44,n+.36],{bevel:.03}),e.box(`stone`,[i,6.62,n-.35],[i+.31,6.72,n+.35],{bevel:.02}),e.box(`stone`,[i,7,n-.38],[i+.36,7.12,n+.38],{bevel:.02}),e.box(`stone`,[i,7.12,n-.44],[i+.46,7.26,n+.44],{bevel:.03}),e.collide([i,0,n-.31],[i+.26,7,n+.31])}eC(e,`stone`,s,o,[[7.2,r],[7.24,r+.12],[7.32,r+.14],[7.38,r+.24],[7.46,r+.36],[7.56,r+.4],[7.6,r+.4],[7.62,r]]),eC(e,`stone`,s,o,[[0,r+.05],[.16,r+.05],[.19,r+.03],[.2,r]]),e.collide([r-1,-1,s-1],[r,12,o+1]);let f=()=>{let e=new yl;e.moveTo(r-.7,-.6),e.lineTo(a+.4,-.6),e.lineTo(a+.4,$.spring+.4),e.lineTo(i,$.spring+.4);for(let t=0;t<=32;t++){let n=dS-2*dS*t/32;e.lineTo(lS+Math.sin(n)*(cS+.2),uS+Math.cos(n)*(cS+.2))}return e.closePath(),e},p=(e,t,n,r,i=0)=>{let a=new vl;a.moveTo(t-n/2,i),a.lineTo(t-n/2,i+r),a.lineTo(t+n/2,i+r),a.lineTo(t+n/2,i),a.closePath(),e.holes.push(a)},m=f();p(m,6.6,1.5,2.35),p(m,-6.9,1.3,2.35),e.add(`plaster`,TS(m,s-.4,s));let h=f();p(h,7.3,1.9,2.5),e.add(`plaster`,TS(h,o,o+.4));for(let[t,n,r,i,a]of[[6.6,1.5,2.35,s,1],[-6.9,1.3,2.35,s,1],[7.3,1.9,2.5,o,-1]]){let o=a*.07;for(let a of[-1,1])e.box(`paintwood`,[t+a*(n/2+.06)-.08,0,Math.min(i,i+o)],[t+a*(n/2+.06)+.08,r+.12,Math.max(i,i+o)],{bevel:.015,c:[.3,.42,.37]});e.box(`paintwood`,[t-n/2-.18,r+.02,Math.min(i,i+o*1.4)],[t+n/2+.18,r+.2,Math.max(i,i+o*1.4)],{bevel:.015,c:[.3,.42,.37]});let s=i-a*.4,c=i-a*3.6;e.box(`plaster`,[t-n/2-.5,0,Math.min(s,c)],[t-n/2-.3,2.8,Math.max(s,c)]),e.box(`plaster`,[t+n/2+.3,0,Math.min(s,c)],[t+n/2+.5,2.8,Math.max(s,c)]),e.box(`plaster`,[t-n/2-.5,0,Math.min(c,c-a*.2)],[t+n/2+.5,2.8,Math.max(c,c-a*.2)]),e.box(`plaster`,[t-n/2-.5,2.8,Math.min(s,c)],[t+n/2+.5,3,Math.max(s,c)]),e.box(`deck`,[t-n/2-.5,-.3,Math.min(i,c)],[t+n/2+.5,0,Math.max(i,c)]);let l=n/2,u=(t,n,o,s=0)=>{let c=c9([t,.01,i-a*.12],[0,o,s]),u=g9(l,r-.03,.045,.008);u.translate(n*l/2,r/2,0),e.add(`paintwood`,u,{m:c,uv:`local`,c:[.26,.42,.4]});for(let[t,i]of[[.15,.95],[1.1,r-.2]])for(let r of[-1,1]){let a=g9(l-.24,i-t,.02,.008);a.translate(n*l/2,(t+i)/2,r*.03),e.add(`paintwood`,a,{m:c,uv:`local`,c:[.2,.34,.33]})}e.add(`rust`,new td(.03,10,8),{m:c.clone().multiply(c9([n*(l-.09),1.05,a*.06]))})};u(t-n/2,1,a*.9),u(t+n/2,-1,-a*.35,.02),e.collide([t-n/2-.5,0,Math.min(i,c)],[t+n/2+.5,3,Math.max(i-a*.9,c)])}e.collide([r-1,-1,s-1],[a+1,12,s]),e.collide([r-1,-1,o],[a+1,12,o+1]);{let t=CS(s-.4,-.6,o+.4,8),n=[[-1.5,1.3],[-5.6,1.3],[-20.5,1.3],[-27.5,1.5]];for(let[e,r]of n){let n=new vl;n.moveTo(e-r/2,0),n.lineTo(e-r/2,2.3),n.lineTo(e+r/2,2.3),n.lineTo(e+r/2,0),n.closePath(),t.holes.push(n)}e.add(`plaster`,wS(t,a,a+.4)),n.forEach(([t,n],r)=>{for(let r of[-1,1])e.box(`paintwood`,[a-.06,0,t+r*(n/2+.06)-.08],[a+.02,2.42,t+r*(n/2+.06)+.08],{bevel:.015,c:[.28,.4,.36]});e.box(`paintwood`,[a-.09,2.32,t-n/2-.18],[a+.02,2.5,t+n/2+.18],{bevel:.015,c:[.28,.4,.36]}),e.box(`plaster`,[a+.4,0,t-n/2-.6],[a+2.8,2.7,t-n/2-.4]),e.box(`plaster`,[a+.4,0,t+n/2+.4],[a+2.8,2.7,t+n/2+.6]),e.box(`plaster`,[a+2.8,0,t-n/2-.6],[a+3,2.7,t+n/2+.6]),e.box(`plaster`,[a+.4,2.7,t-n/2-.6],[a+3,2.9,t+n/2+.6]),e.box(`deck`,[a,-.3,t-n/2-.6],[a+3,0,t+n/2+.6]);let i=c9([a+.05,.01,t-n/2],[0,-Math.PI/2-[.5,.06,1.2,.3][r],0]),o=g9(n,2.27,.045,.008);o.translate(n/2,1.14,0),e.add(`paintwood`,o,{m:i,uv:`local`,c:[[.24,.36,.42],[.36,.2,.15],[.24,.42,.38],[.3,.33,.3]][r]});for(let[t,r]of[[.2,.95],[1.12,2.08]])for(let a of[-1,1]){let o=g9(n-.3,r-t,.02,.008);o.translate(n/2,(t+r)/2,a*.03),e.add(`paintwood`,o,{m:i,uv:`local`,c:[.22,.32,.33]})}}),e.collide([a,-1,s-1],[a+1,12,o+1])}for(let t=0;t<=$.bays;t++)nC(e,i,Math.max(s+.31,Math.min(o-.31,sS(t))));{let t=$.balY-$.balT,n=new yl;n.moveTo(o,t),n.lineTo(s,t),n.lineTo(s,3);for(let t=$.bays-1;t>=0;t--){let r=oS(t),a=$.pitch/2-.33;for(let e=0;e<=28;e++){let t=Math.PI-e/28*Math.PI;n.lineTo(r+Math.cos(t)*a,3+Math.sin(t)*.98)}for(let[t,n]of[[i-.26,-1],[i+.26,1]]){let i=[],o=[[0,0],[0,.05],[.07,.07],[.12,.04],[.17,.05],[.19,0]],s=(e,i)=>{let s=e/28*Math.PI,c=o[i][0];return[t+n*o[i][1],3+Math.sin(s)*(.98+c),r+Math.cos(s)*(a+c*.6)]};for(let e=0;e<28;e++)for(let t=0;t<5;t++){let r=s(e,t),a=s(e+1,t),o=s(e+1,t+1),c=s(e,t+1);n<0?i.push(...r,...o,...a,...r,...c,...o):i.push(...r,...a,...o,...r,...o,...c)}let c=new po;c.setAttribute(`position`,new Z(i,3)),c.computeVertexNormals(),e.add(`stone`,c)}}n.lineTo(o,3),n.closePath(),e.add(`plaster`,wS(n,i-.26,i+.26,28))}return function(e,t){let{xC:n,xE:r,zN:i,zF:a,balY:o,balT:s}=$,c=n-.55,l=(t,n,r,i)=>{e.box(`concrete`,[t,o-s,r],[n,o-.04,i]),e.box(`deck`,[t,o-.04,r],[n,o,i]),e.collide([t,o-s,r],[n,o,i])};l(c,$.stairX,a,i),l($.stairX,r,a,$.stairZ1),l($.stairX,r,$.stairZ0+1.9,i);for(let t=0;t<=$.bays;t++){let c=Math.max(a+.2,Math.min(i-.2,$.zN-t*$.pitch));e.box(`concrete`,[n+.2,o-s-.24,c-.14],[r,o-s,c+.14],{bevel:.02})}e.box(`concrete`,[n+2,o-s-.12,a],[n+2.16,o-s,i],{bevel:.02}),eC(e,`stone`,a,i,[[o-s-.55,n-.26],[o-s-.53,n-.32],[o-s-.47,n-.33],[o-s-.45,n-.27]],!0),eC(e,`stone`,a,i,[[o-s-.06,n-.26],[o-s-.03,n-.36],[o-s+.01,c+.06],[o-s+.03,c-.02],[o-s+.11,c-.02],[o-s+.13,c+.02],[o-.05,c+.02],[o-.03,c-.05],[o+.03,c-.05],[o+.03,c+.2]],!0);let u=o-s-.42,d=n-.262,f=[];for(let e=0;e<=26;e++){let t=e/26*Math.PI*2.6,n=.125*(1-e/32);f.push([Math.cos(t+2.6)*n,Math.sin(t+2.6)*n,.034*(1-e/45)])}let p=Math.floor((i-a)/.62);for(let n=0;n<p;n++){if(t()<.05)continue;let r=a+(n+.5)*.62,i=[],o=(e,t,n)=>{let i=f[e],a=f[Math.min(25,e)+1],o=f[Math.min(25,e)],s=a[0]-o[0],c=a[1]-o[1],l=Math.hypot(s,c);return[d-n,u+.19+i[1]+t*i[2]*s/l,r+i[0]-t*i[2]*c/l]},s=(e,t,n,r)=>i.push(...e,...n,...t,...e,...r,...n);for(let e=0;e<26;e++)s(o(e,-1,.03),o(e,1,.03),o(e+1,1,.03),o(e+1,-1,.03)),s(o(e,1,.03),o(e,1,0),o(e+1,1,0),o(e+1,1,.03)),s(o(e,-1,0),o(e,-1,.03),o(e+1,-1,.03),o(e+1,-1,0));let c=o(0,0,0),l=new po,p=[];for(let e=0;e<=8;e++){let t=e/8;p.push([d-.03,u+.02+t**2.2*(c[1]-u-.02),r-.62*.75+t*(c[2]-r+.62*.75)])}for(let e=0;e<8;e++)s([d-.03,u,p[e][2]],p[e],p[e+1],[d-.03,u,p[e+1][2]]);l.setAttribute(`position`,new Z(i,3)),l.computeVertexNormals(),e.add(`stone`,l,{c:[.72,.95,.88]})}let m=c+.12,h=[.42,.4,.36];for(let n=0;n<$.bays;n++){let r=Math.min(i,$.zN-n*$.pitch),s=Math.max(a,r-$.pitch),c=n===3;c?(e.beam(`rust`,[m,o+1.02,r],[m-.35,o+.55,r-1.7],.06,.035,{c:h}),e.beam(`rust`,[m,o+1.02,s],[m-.1,o+.95,s+1.1],.06,.035,{c:h})):(e.beam(`rust`,[m,o+1.02,s],[m,o+1.02,r],.06,.035,{c:h}),e.beam(`iron`,[m,o+.86,s],[m,o+.86,r],.02,.02)),e.beam(`iron`,[m,o+.12,s],[m,o+.12,r],.025,.025);for(let n=0;n<=24;n++){let i=s+(r-s)*n/24;if(c&&n>5&&n<17)t()<.5&&e.beam(`iron`,[m,o+.1,i],[m-t()*.3,o+.3+t()*.5,i+(t()-.5)*.5],.014,.014);else{if(n%6==0?e.beam(`iron`,[m,o,i],[m,o+1.02,i],.035,.035):e.beam(`iron`,[m,o+.12,i],[m,o+.86,i],.014,.014),n%6==3)for(let[t,n]of[[.49,.15],[.3,.07],[.68,.07]]){let r=new nd(n,.008,5,20);r.rotateY(Math.PI/2),r.translate(m,o+t,i),e.add(`iron`,r)}if(n%2==1){let t=new nd(.05,.007,4,12);t.rotateY(Math.PI/2),t.translate(m,o+.94,i),e.add(`iron`,t)}}}}e.collide([m-.05,o,a],[m+.05,o+1.05,i]),e.box(`ceiling`,[n-.2,$.spring,a],[r,$.spring+.1,i]),e.box(`plaster`,[n-.25,$.spring-.02,a],[n+.25,$.spring+.5,i]),eC(e,`stone`,a,i,[[$.spring-.02,n-.25],[$.spring+.05,n-.36],[$.spring+.16,n-.38],[$.spring+.2,n-.3],[$.spring+.4,n-.27],[$.spring+.5,n-.25]],!0);for(let t=0;t<26;t++){let i=a+.7+t*1.5;e.box(`wood`,[n,$.spring-.12,i-.06],[r,$.spring,i+.06],{c:[.4,.32,.24]})}let g=o/26,_=($.stairZ0-$.stairZ1)/26;for(let t=0;t<26;t++){let n=$.stairZ0-t*_,i=n-_,a=(t+1)*g;e.box(`stone`,[$.stairX+.04,a-.05,i-.03],[r,a,n],{bevel:.012,c:[.85,.82,.76]}),e.box(`concrete`,[$.stairX+.08,a-g,i],[r,a-.05,n-.03]),e.collide([$.stairX,a-g-.02,i],[r,a,n])}{let t=new yl;t.moveTo($.stairZ0,0),t.lineTo($.stairZ0,.22),t.lineTo($.stairZ1,o+.05),t.lineTo($.stairZ1,o-.42),t.lineTo($.stairZ0-.55,0),t.closePath(),e.add(`plaster`,wS(t,$.stairX-.06,$.stairX+.08))}let v=(e,t)=>[$.stairX,e*o+t,$.stairZ0+($.stairZ1-$.stairZ0)*e];e.beam(`rust`,v(.02,1.05),v(1,1.05),.05,.04,{c:h});for(let t=0;t<=26;t++)e.beam(`iron`,v(.02+t/26*.98,.12),v(.02+t/26*.98,1.05),.016,.016);e.collide([$.stairX-.06,0,$.stairZ1],[$.stairX+.04,o+1,$.stairZ0-1.2]);for(let[t,n]of[[[$.stairX,o,$.stairZ1+1.2],[$.stairX,o,$.stairZ0+1.9]],[[$.stairX,o,$.stairZ0+1.9],[r,o,$.stairZ0+1.9]]]){e.beam(`rust`,[t[0],o+1,t[2]],[n[0],o+1,n[2]],.05,.035,{c:h});for(let r=0;r<=30;r++){let i=r/30;e.beam(`iron`,[t[0]+(n[0]-t[0])*i,o,t[2]+(n[2]-t[2])*i],[t[0]+(n[0]-t[0])*i,o+1,t[2]+(n[2]-t[2])*i],.016,.016)}}e.collide([$.stairX-.04,o,$.stairZ1+1.2],[$.stairX+.04,o+1,$.stairZ0+1.9]),e.collide([$.stairX,o,$.stairZ0+1.86],[r,o+1,$.stairZ0+1.94])}(e,t),function(e,t){let{zN:n,zF:r}=$,i=(e,t,n)=>[lS+Math.sin(e)*t,uS+Math.cos(e)*t,n],a=[.34,.37,.36];for(let t=0;t<=$.bays;t++){let o=Math.max(r+.18,Math.min(n-.18,sS(t))),s=cS-.16,c=cS-.78;for(let t=0;t<30;t++){let n=-dS+2*dS*t/30,r=-dS+2*dS*(t+1)/30,l=e=>{let t=Math.abs(e)/dS;return c-.28*t*t*t};for(let t of[-.09,.09])e.beam(`iron`,i(n,s,o+t),i(r,s,o+t),.07,.05,{c:a}),e.beam(`iron`,i(n,l(n),o+t),i(r,l(r),o+t),.07,.05,{c:a});e.beam(`iron`,i(n,s,o),i(r,l(r),o),.045,.045,{c:a}),e.beam(`iron`,i(n,l(n),o),i(r,s,o),.045,.045,{c:a}),e.beam(`iron`,i(n,s,o),i(n,l(n),o),.05,.05,{c:a})}}for(let t=0;t<=14;t++){let o=-dS+2*dS*t/14;e.beam(`iron`,i(o,cS-.09,r),i(o,cS-.09,n),.07,.14,{c:a,roll:0})}for(let n=0;n<$.bays;n++)for(let r=0;r<14;r++){let o=sS(n),s=sS(n+1),c=-dS+2*dS*r/14,l=c+2*dS/14,u=r===3||r===4||r===10&&n%2==1,d=!u&&t()<.045;if(u){for(let t=0;t<=6;t++){let n=s+(o-s)*t/6;e.beam(`iron`,i(c,cS,n),i(l,cS,n),.03,.05,{c:a})}for(let t=1;t<3;t++){let n=c+(l-c)*t/3;e.beam(`iron`,i(n,cS,s),i(n,cS,o),.03,.04,{c:a})}for(let r=0;r<6;r++)for(let a=0;a<3;a++)if(t()<(n%3==0?.28:.62)){let t=c+(l-c)*a/3,n=c+(l-c)*(a+1)/3,u=s+(o-s)*r/6,d=s+(o-s)*(r+1)/6;rC(e,`ceiling`,i(t,cS+.03,u),i(n,cS+.03,u),i(n,cS+.03,d),i(t,cS+.03,d),[.35,.37,.33])}}else if(n>=5&&r<=2){if(d)for(let e=0;e<15;e++)t();let a=p2(700+n*16+r);for(let t=0;t<8;t++)for(let n=0;n<3;n++){let u=c+(l-c)*n/3,d=c+(l-c)*(n+1)/3,f=s+(o-s)*t/8,p=s+(o-s)*(t+1)/8,m=pS((f+p)/2)-(r+(n+.5)/3),h=a(),g=a(),_=a();if(m>.45?h>.07:m>0?h>.3:m>-.3&&h>.86)continue;let v=m>-.3?.05+.3*g:0,y=e=>cS-v*e;rC(e,`ceiling`,i(u,y(_),f),i(d,y(_*.3),f),i(d,y((1-_)*.3),p),i(u,y(1-_),p),[1,1,1])}}else if(d){for(let n=0;n<5;n++)for(let r=0;r<3;r++)if(t()<.6){let t=c+(l-c)*r/3,a=c+(l-c)*(r+1)/3,u=s+(o-s)*n/5,d=s+(o-s)*(n+1)/5;rC(e,`ceiling`,i(t,cS,u),i(a,cS,u),i(a,cS,d),i(t,cS,d),[1,1,1])}}else rC(e,`ceiling`,i(c,cS,s),i(l,cS,s),i(l,cS,o),i(c,cS,o),[1,1,1])}{let t=p2(733),n=2*dS/14,a=[.55,.47,.4];for(let o=-19.6;o>r+.4;o-=.72){let r=pS(o)+.8,s=t()<.2?.5+t()*1.1:9,c=(t()-.5)*.06;for(let t=0;t<4;t++){let l=r*t/4,u=r*(t+1)/4;l>s&&l<s+1||e.beam(`wood`,i(-dS+n*l,cS-.03,o+c*t),i(-dS+n*u,cS-.03,o+c*(t+1)),.055,.085,{c:a})}}}e.box(`concrete`,[$.xC,$.spring+.1,r],[$.xE+.4,$.spring+.3,n])}(e,t),function(e,t){let{xW:n,xE:r,zN:i,zF:a,poolX:o,poolZ0:s,poolZ1:c}=$,l=(t,n)=>{e.box(`deck`,t,n),e.collide(t,n)};l([n,-.3,s+.62],[r,0,i]),l([n,-.3,a],[r,0,c-.62]),l([n,-.3,c-.62],[-o-.62,0,s+.62]),l([o+.62,-.3,c-.62],[r,0,s+.62]);let u=(n,r,i,a)=>{let o=t(),s=.592;if(o<.06){let t=_9(new yc(...i===`z`?[.36,.05,s]:[s,.05,.36],6,1,6),.012,9,Math.floor(o*999));e.add(`concrete`,t,{m:c9([n,-.03,r])});return}let c=o<.2,l=g9(i===`z`?.4:s,.13,i===`z`?s:.4,.022);if(c){let e=l.attributes.position,n=(t()<.5?-1:1)*.5*(i===`z`?.4:s),r=(t()<.5?-1:1)*.5*(i===`z`?s:.4);for(let t=0;t<e.count;t++)Math.hypot(e.getX(t)-n,e.getZ(t)-r)<.05&&e.getY(t)>0&&e.setXYZ(t,e.getX(t)*.72,e.getY(t)-.05,e.getZ(t)*.8);l.computeVertexNormals()}let u=.86+t()*.2;e.add(`coping`,l,{m:c9([n+(t()-.5)*.008,-.02+(t()-.5)*.008,r],[(t()-.5)*.012,(t()-.5)*.014,(t()-.5)*.012]),c:[u,u*(.97+t()*.04),u*(.9+t()*.08)],uv:`local`,uo:[t()*20,t()*20]})},d=Math.round((s-c)/.6),f=Math.round(2*o/.6);for(let e=0;e<d;e++)for(let t of[-1,1])u(t*(o+.16),s-(e+.5)*((s-c)/d),`z`,t);for(let e=0;e<f;e++){let t=-o+(e+.5)*(2*o/f);u(t,s+.16,`x`,1),u(t,c-.16,`x`,-1)}for(let e of[-1,1])for(let[t,n]of[[s,1],[c,-1]])u(e*(o+.16),t+n*.16,`x`,1);let p=(t,n)=>{e.box(`concrete`,t,n)};p([-o-.62,-.3,c-.62],[-o-.02,-.09,s+.62]),p([o+.02,-.3,c-.62],[o+.62,-.09,s+.62]),p([-o,-.3,s+.02],[o,-.09,s+.62]),p([-o,-.3,c-.62],[o,-.09,c-.02]),e.collide([-o-.62,-.3,c-.62],[-o,0,s+.62]),e.collide([o,-.3,c-.62],[o+.62,0,s+.62]),e.collide([-o,-.3,s],[o,0,s+.62]),e.collide([-o,-.3,c-.62],[o,0,c]);for(let[t,l]of[[[n-.6,-2.9,c-.05],[-o-.12,-.28,s+.05]],[[o+.12,-2.9,c-.05],[r,-.28,s+.05]],[[n-.6,-2.9,a],[r,-.28,c-.12]],[[n-.6,-2.9,s+.12],[r,-.28,i]]])e.box(`concrete`,t,l);let m=(n,r,i)=>{if(t()<.07)return;let a=.55+t()*.5,o=g9(i===`z`?.19:.028,.03,i===`z`?.028:.19,.005);e.add(`coping`,o,{m:c9([n,-.02+(t()-.5)*.006,r],[0,(t()-.5)*.06,0]),c:[a,a*.95,a*.85],uv:`local`,uo:[t()*9,t()*9]})};for(let t of[-1,1]){let n=t*(o+.485);for(let e=c-.5;e<s+.5;e+=.052)m(n,e,`z`);for(let t of[-.115,.115])e.box(`coping`,[n+t-.014,-.05,c-.6],[n+t+.014,.004,s+.6],{c:[.7,.68,.62]})}for(let[t,n]of[[s,1],[c,-1]]){let r=t+n*.485;for(let e=-o-.35;e<o+.35;e+=.052)m(e,r,`x`);for(let t of[-.115,.115])e.box(`coping`,[-o-.4,-.05,r+t-.014],[o+.4,.004,r+t+.014],{c:[.7,.68,.62]})}}(e,t),function(e,t){let{poolX:n,poolZ0:r,poolZ1:i,slopeA:a,slopeB:o,shallowY:s,deepY:c}=$,l=-.085,u=(t,n,r=[1,1,1])=>{let i=new po;i.setAttribute(`position`,new Z([...n[0],...n[1],...n[2],...n[0],...n[2],...n[3]],3)),i.computeVertexNormals(),e.add(t,i,{c:r})};u(`tilefloor`,[[-n,s,r],[n,s,r],[n,s,a],[-n,s,a]]),u(`tilefloor`,[[-n,s,a],[n,s,a],[n,c,o],[-n,c,o]]),u(`tilefloor`,[[-n,c,o],[n,c,o],[n,c,i],[-n,c,i]]);for(let e of[-1,1])for(let[t,d,f,p]of[[r,a,s,s],[a,o,s,c],[o,i,c,c]]){let r=[[e*n,f,t],[e*n,p,d],[e*n,l,d],[e*n,l,t]];u(`tilewall`,e<0?r:[r[0],r[3],r[2],r[1]])}u(`tilewall`,[[-n,c,i],[n,c,i],[n,l,i],[-n,l,i]]),u(`tilewall`,[[n,s,r],[-n,s,r],[-n,l,r],[n,l,r]]);for(let t of[-1,1])e.box(`tilewall`,[t>0?n-.05:-n,s,a],[t>0?n:-n+.05,s+.05,r]);let d=-n,f=-s/7;for(let n=1;n<7;n++){let i=-n*f,a=r-n*.36;e.box(`steps`,[d,s,a],[-1.1,i,a+.36],{}),e.box(`coping`,[d,i-.045,a-.018],[-1.088,i+.006,a+.035],{bevel:.008,c:[.2,.36,.28],uo:[t()*9,0]}),e.collide([d,s,a],[-1.1,i,a+.36])}}(e,t),{panes:n}}(r),a=function(e){dC.length=0,hC.length=0,gC.length=0;let t=p2(77),n=[],r=(n,r=0,i=0,a=0)=>new uC(e,c9(n,[i,r,a]),t),{xW:i,xC:a,xE:o,zN:s,zF:c,poolX:l,poolZ0:u,poolZ1:d}=$;for(let t of fC)e.lathe(`flame`,[[.001,-.016],[.0045,-.013],[.0062,-.006],[.0058,.001],[.0036,.011],[4e-4,.02]],10,{m:c9([t[0],t[1]+mC,t[2]])});let f=(t,n,r,i)=>{e.tube(`rust`,[[t,0,n+.32],[t,.7,n+.32],[t,.9,n+.18],[t,.93,n-.05],[t,.93+i*.45,n+r*.5],[t,.93+i,n+r],[t,.84+i,n+r-.13],[t,.7+i,n+r-.16],[t,i,n+r-.16]],.024,90,12,{tension:.25}),e.tube(`rust`,[[t,.93+i*.45,n+r*.5],[t,i*.5-.1,n+r*.5]],.018,4,8);for(let[a,o]of[[n+.32,0],[n+r-.16,i]])e.lathe(`rust`,[[.024,.03],[.05,.022],[.062,.008],[.064,0]],18,{m:c9([t,o,a])})};f(-4.65,u,-2.65,$.shallowY),f(-1,u,-2.65,$.shallowY);let p=(t,n,r,i)=>{for(let a of[-.24,.24])e.tube(`rust`,[[t+r*.62,0,n+a],[t+r*.62,.62,n+a],[t+r*.5,.86,n+a],[t+r*.24,.93,n+a],[t-r*.02,.84,n+a],[t-r*.1,.6,n+a],[t-r*.1,0,n+a],[t-r*.1,Math.max(i+.28,-1.5),n+a],[t-r*.05,Math.max(i+.2,-1.58),n+a]],.022,70,12,{tension:.3}),e.lathe(`rust`,[[.022,.03],[.05,.02],[.06,.006],[.062,0]],16,{m:c9([t+r*.62,0,n+a])});for(let a=-.28;a>Math.max(i+.25,-1.5);a-=.29)e.box(`rust`,[t-r*.1-.035,a-.012,n-.24],[t-r*.1+.035,a+.012,n+.24],{bevel:.006})};for(let[e,t,n]of[[l,-6.2,1],[l,-23.5,1],[-l,-13,-1],[-l,-24.5,-1]])p(e,t,n,fS(t));{let t=r([0,0,-30.9]),n=(e,n,r,i,a)=>{let o=new yl,s=e/2;o.moveTo(-s,0),o.lineTo(-s,n-s),o.absarc(0,n-s,s,Math.PI,0,!0),o.lineTo(s,0),o.closePath();let c=new Cu(o,{depth:i,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:22});c.rotateX(-Math.PI/2),t.B.add(`concrete`,c,{m:c9([0,r,a-30.9+0],[0,Math.PI,0]),c:[1.12,1.08,1]})};n(2.3,3.9,2.55,.2,-1.1),n(1.7,3.3,4.5,.18,-1);let i=new al([[1.05,0,.62],[.82,.5,.5],[.66,1.4,.42],[.7,2.1,.46],[1,2.56,.7]].map(e=>new J(...e))),a=[],o=[],s=[];for(let e=0;e<=44;e++){let t=i.getPoint(e/44),n=0,r=0,c=0;for(let i=0;i<=88;i++){let l=-Math.PI/2+i/88*6.28318530718,u=Math.cos(l),d=Math.sin(l),f=Math.sign(u)*Math.abs(u)**.45*t.x,p=Math.sign(d)*Math.abs(d)**.45*t.z;if(i&&(n+=Math.hypot(f-r,p-c)),r=f,c=p,a.push(f,t.y,p),o.push(n,t.y),e<44&&i<88){let t=e*89+i;s.push(t,t+88+1,t+1,t+1,t+88+1,t+88+2)}}}let c=new po;c.setAttribute(`position`,new Z(a,3)),c.setAttribute(`uv`,new Z(o,2)),c.setIndex(s),c.computeVertexNormals();{let e=c.attributes.normal;for(let t=0;t<=44;t++){let n=t*89,r=n+88,i=e.getX(n)+e.getX(r),a=e.getY(n)+e.getY(r),o=e.getZ(n)+e.getZ(r),s=Math.hypot(i,a,o)||1;for(let t of[n,r])e.setXYZ(t,i/s,a/s,o/s)}}t.B.add(`concrete`,c,{m:lC(t.m,c9([0,0,-.3])),uv:`keep`,c:[1.12,1.08,1]}),t.box(`concrete`,[0,3.6,-.85],[.95,1.9,.5],[1.12,1.08,1],[0,0,0],.05),t.box(`concrete`,[0,.1,-.3],[2.6,.2,1.7],[1,1,1],[0,0,0],.03);for(let[e,n,r]of[[2.78,2.2,1.9],[4.71,1.6,1.8]]){for(let i of[-1,1])t.tube(`rust`,[[i*n/2,e,-1],[i*n/2,e+.95,-1],[i*n/2,e+.98,-.9],[i*n/2,e+.98,r-1.2],[i*n/2,e+.9,r-1.1],[i*n/2,e,r-1.1]],.02,50,8,[1,1,1],.2),t.tube(`rust`,[[i*n/2,e+.5,-1],[i*n/2,e+.5,r-1.1]],.015,6,8);t.tube(`rust`,[[-n/2,e+.97,-1],[n/2,e+.97,-1]],.02,4,8)}for(let e of[-.26,.26])t.tube(`rust`,[[e,0,-1.75],[e,5.6,-1.3]],.02,8,8);for(let e=1;e<18;e++)t.tube(`rust`,[[-.26,e*.28,-1.75+e*.0225],[.26,e*.28,-1.75+e*.0225]],.013,2,6);e.collide([-1.05,0,-31.7],[1.05,2.5,-30.6])}for(let i=0;i<4;i++){let a=-3.75+i*2.5;if(Math.abs(a)<1)continue;let o=r([a,0,d-.95],(t()-.5)*.05);o.box(`concrete`,[0,.24,0],[.5,.48,.5],[1.05,1,.92],[0,0,0],.02),o.box(`coping`,[0,.53,.03],[.6,.09,.62],[.95,.92,.82],[.1,0,0],.02),e.collide([a-.3,0,d-1.25],[a+.3,.55,d-.65]),n.push({tex:`num`+(i+1),p:[a,.25,d-.693],r:[0,0,0],w:.34,h:.34})}{let t=[.42,.34,.22],n=(n,r=.0055)=>e.tube(`fabric`,n,r,n.length*8,7,{c:t});e.beam(`wood`,[-5.93,0,-4.31],[-5.94,2.24,-4.29],.062,.055,{c:[.75,.68,.6],bevel:.006}),e.collide([-6,0,-4.36],[-5.88,2.2,-4.24]),n([[-8.72,2.6,-4.06],[-8.6,2.55,-4.1],[-7.95,2.39,-4.15],[-7.3,2.275,-4.19],[-6.6,2.155,-4.22],[-5.95,2.085,-4.25],[-5.9,2.1,-4.27]]),n([[-5.94,2.1,-4.27],[-5.6,1.1,-3.92],[-5.24,.03,-3.56]]),n([[-8.72,2.33,-7.62],[-8.62,2.3,-7.58]]),n([[-8.72,2.42,-5.86],[-8.6,2.4,-5.85]]);let r=[];for(let e=0;e<=12;e++){let t=-8.7+2.77*e/12;r.push([t,1.93-.06*Math.sin(Math.PI*(t+8.6)/2.45),-4.12-.06*(t+8.6)])}n(r);for(let[n,r]of[[2.1,-4.27],[1.93,-4.29]])for(let i=0;i<3;i++){let a=new nd(.042,.0055,6,18);a.rotateX(Math.PI/2),a.translate(-5.94,n+i*.011,r),e.add(`fabric`,a,{c:t})}e.tube(`rust`,[[-5.24,0,-3.56],[-5.2,.1,-3.52]],.007,2,7),e.collide([-7.95,.4,-4.26],[-6.7,1.95,-4.1])}let m=(e,t,n=16)=>{let i=r(e,t);for(let e=0;e<n;e++){let t=(e-n/2)*.062,r=new bc(.026,.56,3,8);i.geo(`rust`,r,[t,.42,.045],[0,0,0],[1.05,1,.9],[1,1,1.1]),i.geo(`rust`,r,[t,.42,-.045],[0,0,0],[1.05,1,.9],[1,1,1.1]),i.geo(`rust`,new td(.034,8,6),[t,.7,0],[0,0,0],[1,1,1],[.9,1,2.1]),i.geo(`rust`,new td(.034,8,6),[t,.15,0],[0,0,0],[1,1,1],[.9,1,2.1])}i.tube(`rust`,[[n*.031,.15,0],[n*.031+.12,.15,0],[n*.031+.15,.1,0],[n*.031+.15,0,0]],.014,14,8)};m([-8.72,.05,2.7],Math.PI/2,20),m([-8.72,.05,-14.5],Math.PI/2,18),m([13.2,.05,-24.2],-Math.PI/2,14);for(let t=-2;t<=2;t++)e.tube(`iron`,[[-2.15+t*.075,.868,3.33],[-2.15+t*.075,.868,2.67]],.006,2,7,{c:[1,.9,.8]});let h=(n,r,i=[.5,.36,.24],a=.12,o=.028)=>e.beam(`wood`,n,r,a,o,{c:i,bevel:.004,uo:[t()*20,t()*20]});h([1,.02,-1],[1.85,.03,.4],[.6,.46,.3],.1),h([1.2,.05,-1.3],[2.5,.02,-.5],[.45,.34,.24],.07);let g=(n,i,a,o,s,c,l=0)=>{let u=r([n,i,a],o,0,l);u.box(`paintmetal`,[0,.95,-.44],[.4,1.8,.012],s),u.box(`paintmetal`,[-.2,.95,-.22],[.012,1.8,.44],s),u.box(`paintmetal`,[.2,.95,-.22],[.012,1.8,.44],s),u.box(`paintmetal`,[0,1.85,-.22],[.41,.012,.45],s),u.box(`paintmetal`,[0,.06,-.22],[.41,.012,.45],s),u.box(`paintmetal`,[0,1.45,-.22],[.39,.012,.42],s);let d=new uC(e,lC(u.m,c9([-.2,0,0],[0,-c,0])),t);d.box(`paintmetal`,[.2,.95,.008],[.39,1.76,.014],s);for(let e=0;e<4;e++)d.box(`iron`,[.2,1.62-e*.045,.018],[.18,.012,.008]);d.box(`rust`,[.34,.98,.022],[.025,.09,.02])},_=[[.2,.36,.33],[.46,.42,.3],[.22,.33,.38]];for(let e=0;e<4;e++)g(-7.9+e*.42,0,4.95,Math.PI,_[e%3],[.05,1.3,0,.5][e]);for(let e=0;e<5;e++)g(13.38,0,-11.2-e*.42-6.2,-Math.PI/2,_[e*2%3],[0,.9,.1,0,1.7][e]);e.collide([-8.2,0,4.5],[-6.4,1.9,5]),e.collide([12.9,0,-19.3],[13.4,1.9,-17.2]);let v=(t,n,r,i=1)=>e.lathe(`glassy`,[[0,0],[.034,.002],[.036,.012],[.036,.16],[.03,.19],[.014,.225],[.013,.27],[.016,.272],[.016,.285],[0,.285]].map(e=>[e[0]*i,e[1]*i]),18,{m:c9(t,n),c:r});for(let e=0;e<34;e++){let e=t()<.35,n=e?-4.6+t()*9:5.9+t()*7,r=e?-6-t()*10:3.5-t()*36,i=e?$.shallowY:0;if(!e&&r<-4&&r>-7)continue;let a=t()<.7,o=[[.1,.2,.09],[.24,.13,.05],[.5,.55,.52],[.12,.22,.2]][Math.floor(t()*4)];t()<.55&&v([n,i+(a?.036:0),r],a?[Math.PI/2,t()*6,0]:[0,t()*6,0],o,.85+t()*.3)}{let e=r([10.98,1.62,s-.03],Math.PI),t=[.34,.42,.36];e.box(`cardboard`,[0,0,0],[1.72,.98,.02],[.42,.29,.17]);for(let n of[-1,1])e.box(`paintwood`,[0,n*.51,.012],[1.86,.07,.05],t),e.box(`paintwood`,[n*.89,0,.012],[.07,.96,.05],t);for(let[e,t,r,i,a,o]of[[`affiche0`,.52,.02,.46,.65,.03],[`affiche1`,-.08,-.03,.4,.565,-.05],[`affiche2`,-.58,.05,.4,.565,.04]])n.push({tex:e,p:[10.98+t,1.62+r,s-.046],r:[0,Math.PI,o],w:i,h:a,k:2})}let y=n=>{let r=new uC(e,n,t),i=[.5,.38,.26];for(let e of[-.36,0,.36])r.box(`wood`,[0,.05,e],[1.15,.07,.09],i);for(let e=0;e<7;e++)e!==4&&r.box(`wood`,[-.52+e*.173,.097,0],[.115,.02,.82],i,[0,(t()-.5)*.04,0]);for(let e of[-.5,0,.5])r.box(`wood`,[e,.006,0],[.1,.018,.82],i)};y(c9([9.95,0,4.42],[0,.12,0]).multiply(c9([0,.44,0],[Math.PI/2-.3,0,0]))),y(c9([10.9,0,-15],[0,.4,0])),y(c9([12.4,0,-33.2],[0,.2,0]).multiply(c9([0,.44,0],[-Math.PI/2+.3,0,0])));let b=(t,n)=>{let r=c9(t,n);e.lathe(`paintmetal`,[[0,0],[.066,0],[.074,.012],[.074,.42],[.06,.47],[.026,.495],[.022,.53],[0,.53]],26,{m:r,c:[.5,.055,.03]}),e.tube(`iron`,[[0,.52,0],[.02,.56,0],[.12,.575,0]],.01,10,7,{m:r}),e.tube(`rubber`,[[-.02,.53,0],[-.09,.5,.02],[-.1,.3,.04],[-.095,.1,.05]],.011,20,8,{m:r,c:[.05,.05,.05]})};b([13.27,.75,-3.6],[0,0,0]),b([9.35,.075,1.25],[0,.7,Math.PI/2]),b([13.27,.75,-21.4],[0,0,0]);for(let[t,n]of[[[7.4,3.4],3],[[11.8,-10.6],9],[[-6.5,-29],15]]){let r=p2(n),i=[],a=t[0],o=t[1],s=r()*6;for(let e=0;e<16;e++)i.push([a,.012+(r()<.2?.02:0),o]),s+=(r()-.5)*1.9,a+=Math.cos(s)*.24,o+=Math.sin(s)*.24,a>13&&(s=Math.PI),o>4.8&&(s=-1.5);e.tube(`rubber`,i,.0075,120,6,{c:n===3?[.32,.05,.04]:[.05,.05,.05]})}for(let[e,n]of[[[9.4,.03,-.9],[11.5,.05,-1.5]],[[7,.03,2.6],[8.2,.04,3.1]],[[12.9,.02,.9],[13.3,1.9,.75]],[[12.75,.02,4.65],[12.35,2.05,4.93]],[[10,.03,-14.2],[11.7,.13,-15.6]],[[9.9,.03,-27.3],[11.9,.04,-28.2]]])h(e,n,[.45+t()*.15,.33+t()*.1,.22],.09+t()*.06,.03);{let t=c9([9.75,0,-3.95],[0,.35,0]).multiply(c9([0,0,0],[-.22,0,0])),n=g9(.82,2.05,.045);n.translate(0,1.03,0),e.add(`paintwood`,n,{m:t,uv:`local`,c:[.72,.68,.56]});for(let n of[.55,1.45]){let r=g9(.56,.7,.02);r.translate(0,n,.026),e.add(`paintwood`,r,{m:t,uv:`local`,c:[.66,.62,.5]})}}e.tube(`rust`,[[12.9,0,.6],[12.9,3.9,.6],[12.9,4.1,.4],[12.9,4.12,-7.2]],.05,40,12,{c:[.9,.6,.45],tension:.1}),e.tube(`rust`,[[13.2,3.75,4.8],[13.2,3.75,-33.8]],.045,6,12),e.tube(`iron`,[[13.25,3.5,4.8],[13.25,3.5,-33.8]],.03,6,10);for(let t=0;t<9;t++){let n=4-t*4.4;e.box(`iron`,[13.12,3.42,n-.02],[13.4,3.46,n+.02]),e.box(`iron`,[13.12,3.42,n-.02],[13.15,3.84,n+.02])}let x=(t,n,r,i=.008)=>e.tube(`rubber`,Array.from({length:9},(e,i)=>{let a=i/8;return[t[0]+(n[0]-t[0])*a,t[1]+(n[1]-t[1])*a-r*4*a*(1-a),t[2]+(n[2]-t[2])*a]}),i,26,6,{c:[.05,.05,.05]});for(let e=0;e<7;e++){let n=-2-e*4.6;if(x([-3+t()*6,10.4,n],[-1+t()*5,10.3,n-3-t()*3],.9+t()),e%2==0){let e=Math.abs(n-pC[2])<.1,r=.4+(t()-.5)*3,i=e?pC[0]:r,a=e?pC[1]:8.2;x([i,e?11.4:10.5,n],[i,a+1.3,n],0,.007),dC.push([i,a+1.36,n])}}x([8.6,4.3,-3.6],[8.6,4.25,-8],.5),x([8.62,4.2,-8],[8.6,4.3,-12.2],.75),x([8.6,4.3,-12.2],[8.58,4.3,-16.6],.4);{let t=p2(1231),n=[[1,.56,.16],[1,.1,.05],[.07,.86,.6],[1,.74,.4]],r=[[0,-.092],[.013,-.09],[.025,-.079],[.031,-.062],[.027,-.044],[.016,-.028],[.013,-.016]],i=0,a=(a,o,s)=>{e.tube(`fil`,a,.0052,a.length*7,6,{c:[.035,.05,.035]});let c=new al(a.map(e=>new J(...e)),!1,`centripetal`,.5),l=Math.floor(c.getLength()/o),u=[];a[a.length-1][1]>0&&gC.push({a:a[0],b:a[a.length-1],amp:u});for(let a=1;a<l;a++){let o=c.getPointAt(a/l),d=o.y<.2,f=d&&o.y>-.1,p=[d?(t()-.5)*2.6:(t()-.5)*.3,t()*6.28,d?(t()-.5)*2.6:(t()-.5)*.3],m=c9([o.x,o.y,o.z],p),h=i++%4,g=n[h],_=t()<s&&!f;u.push([o.x,o.y-.056,o.z,_?-1:h]),d&&!_&&hC.push([[o.x,o.y+.03,o.z],g]),e.add(`fil`,new xc(.0155,.017,.042,9),{m:lC(m,c9([0,-.008,0])),c:[.03,.035,.03]}),e.lathe(_?`verre`:`ampoule`,r,12,{m,c:_?[g[0]*.5,g[1]*.5,g[2]*.5]:g})}},o=(e,t,n)=>Array.from({length:11},(r,i)=>{let a=i/10;return[e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a-n*4*a*(1-a),e[2]+(t[2]-e[2])*a]});a(o([-8.86,4.75,-16.67],[-.82,5.68,-30.25],1.35),.43,.16),a(o([.82,5.68,-30.25],[8.86,4.2,-21],1.15),.43,.2),a([[8.86,4.18,-21.02],[8.5,2.1,-21.2],[7.6,.5,-21.5],[6.6,.03,-21.9],[5.65,.05,-22.15],[5.02,.02,-22.4],[4.86,-.6,-22.5],[4.7,-1.5,-22.7],[4.1,-2.3,-23.1],[3.2,-2.57,-23.5],[2.2,-2.57,-23.3],[1.5,-2.57,-24.1],[.6,-2.57,-24.3]],.66,.18);{let e=hC.find(([e,t])=>e[1]<-2&&t[1]>t[0])??hC[hC.length-1],t=hC.slice(0,5);hC.length=0,hC.push(e,...t)}e.add(`paintmetal`,new yc(.34,.018,.24),{m:c9([-8.93,$.sill+.12,-17.6],[0,.2,.75]),c:[.03,.045,.1]}),e.tube(`fil`,[[-8.86,4.75,-16.67],[-8.8,3.2,-16.9],[-8.84,1.9,-17.3],[-8.92,$.sill+.11,-17.55]],.0052,22,6,{c:[.035,.05,.035]})}iC.length=0,iC.push([-3.6,-18.6,1.8,2.7,1.25,3],[-4.6,-7.2,.9,2.4,.22,4],[4.55,-13,.7,2.6,.24,6],[-8.4,-16.9,.9,1.6,.6,7,!0],[12.9,-31,.9,1.6,.35,9,!0],[-8.1,-27.2,.95,4.2,.42,13,!0]);{let t=p2(741),n=[.55,.47,.4];for(let n=0;n<26;n++){let n=$.xW+.55+t()**1.3*2.7,r=-21.4-t()*11.4,i=.3+t()*.5,a=.25+t()*.45,o=t()*6.28,s=sC(n,r)+.03+t()*.05,c=(t()-.5)*.34,l=(t()-.5)*.34,u=(e,t)=>[n+Math.cos(o)*e-Math.sin(o)*t,s+e*c+t*l+Math.abs(e*c)+Math.abs(t*l),r+Math.sin(o)*e+Math.cos(o)*t];rC(e,`ceiling`,u(-i,-a),u(i,-a*(.6+t()*.4)),u(i*(.6+t()*.4),a),u(-i,a),[1,1,1])}for(let r=0;r<9;r++){let r=$.xW+.6+t()*2.6,i=-21.6-t()*11,a=t()*3.14,o=.5+t()*.8,s=sC(r,i)+.05,c=(t()-.3)*.35;e.beam(`wood`,[r-Math.cos(a)*o,s,i-Math.sin(a)*o],[r+Math.cos(a)*o,s+Math.abs(c)*o,i+Math.sin(a)*o],.055,.085,{c:n,roll:t()})}}for(let t of iC){let n=Math.ceil(t[2]*2/.035),r=Math.ceil(t[3]*2/.035),i=new Float32Array((n+1)*(r+1)*3),a=new Float32Array(i.length),o=[],s=(e,n)=>cC(t,t[1]+n*t[3])+oC(t,e,n)-.02,c=.012;for(let e=0;e<=r;e++)for(let l=0;l<=n;l++){let u=l/n*2-1,d=e/r*2-1,f=(e*(n+1)+l)*3,p=(s(u+c/t[2],d)-s(u-c/t[2],d))/(2*c),m=(s(u,d+c/t[3])-s(u,d-c/t[3]))/(2*c),h=1/Math.hypot(p,1,m);if(i.set([t[0]+u*t[2],s(u,d),t[1]+d*t[3]],f),a.set([-p*h,h,-m*h],f),l<n&&e<r&&Math.hypot(u+1/n,d+1/r)<1.02){let t=e*(n+1)+l;o.push(t,t+n+1,t+n+2,t,t+n+2,t+1)}}let l=new po;l.setAttribute(`position`,new Ca(i,3)),l.setAttribute(`normal`,new Ca(a,3)),l.setIndex(o),e.add(`dirt`,l)}e.collide([-4.9,-2.7,-19.6],[-2.9,-.9,-17.4]);for(let e=0;e<20;e++){let e=t()*6.28,n=t()*1.2,r=[-3.6+Math.cos(e)*n,fS(-18.6)+.5+t()*.8,-18.6+Math.sin(e)*n*1.5],i=t()*6.28,a=.7+t()*1.4,o=(t()-.5)*.8,s=[Math.cos(i)*a,o,Math.sin(i)*a];h([Math.max(-4.9,r[0]-s[0]),r[1]-s[1],r[2]-s[2]],[Math.max(-4.9,r[0]+s[0]),r[1]+s[1],r[2]+s[2]],t()<.3?[.3,.16,.1]:[.4,.3,.22],.07+t()*.09,.03+t()*.05)}for(let[e,n]of[[[-2.6,$.shallowY+.04,-5.9],[-.7,$.shallowY+.06,-6.6]],[[.4,$.shallowY+.03,-9.8],[2,$.shallowY+.03,-9.2]],[[-.2,$.shallowY+.03,-12],[1.7,$.shallowY+.03,-12.7]],[[3,$.shallowY+.03,-9.8],[4.6,$.shallowY+.18,-10.6]],[[6.2,.03,-8.2],[8.1,.03,-9.2]],[[6.6,.03,-15],[8.4,.03,-14.2]],[[-8.6,.05,-18.6],[-6.4,.9,-16.4]],[[-7.9,.02,-15.4],[-6.1,.05,-17.6]],[[10.2,.03,.8],[11.8,.03,1.9]]])h(e,n,[.45,.32,.22],.09+t()*.07,.035);{let n=new uC(e,c9([-3.2,-.55,-18.2],[.55,.4,.35]),t);for(let e=0;e<=4;e++)n.beam(`iron`,[-1+e*.5,0,-.8],[-1+e*.5,0,.8],.03,.045,[.6,.6,.55]),e<4&&n.beam(`iron`,[-1,0,-.8+e*.533],[1,0,-.8+e*.533],.03,.045,[.6,.6,.55])}for(let n=0;n<46;n++){let n=t()<.4,r=n?-4.5+t()*9:t()<.75?5.8+t()*7.2:-8.6+t()*3,i=n?-5.6-t()*11:4.5-t()*38,a=new ed(.21,.29,4,5),o=a.attributes.position,s=Math.floor(t()*99);for(let e=0;e<o.count;e++)o.setZ(e,Math.max(.002,.008+m2(o.getX(e)*9,o.getY(e)*9,0,s)*.03));a.rotateX(-Math.PI/2),a.computeVertexNormals(),e.add(`paper`,a,{m:c9([r,(n?$.shallowY:0)+.004,i],[0,t()*6,0],.8+t()*.5),uv:`local`,c:[[.62,.58,.48],[.66,.6,.5],[.5,.42,.3],[.45,.5,.5]][Math.floor(t()*4)]})}n.push({tex:`mural`,p:[.1,5.35,c+.012],r:[0,0,0],w:9.2,h:4.5,k:1}),n.push({tex:`nom`,p:[.1,8.7,c+.013],r:[0,0,0],w:rS.w,h:rS.h});let S=o-.012,C=i+.012;n.push({tex:`graf0`,p:[C+0,.78,-5.9],r:[0,Math.PI/2,0],w:2.9,h:1.05},{tex:`graf1`,p:[C,.72,-1.5],r:[0,Math.PI/2,0],w:2.6,h:1},{tex:`graf2`,p:[S,1.7,-23.9],r:[0,-Math.PI/2,0],w:4.4,h:2.4},{tex:`graf3`,p:[S,1.72,1.75],r:[0,-Math.PI/2,0],w:4.7,h:2.62},{tex:`tag2`,p:[S,1.7,4.45],r:[0,-Math.PI/2,0],w:.6,h:1.25},{tex:`tagw1`,p:[12.5,.75,s-.012],r:[0,Math.PI,0],w:1.5,h:.7},{tex:`graf1`,p:[S,1.4,-9.4],r:[0,-Math.PI/2,0],w:3.4,h:1.5},{tex:`graf0`,p:[S,1.45,-30.6],r:[0,-Math.PI/2,0],w:3.4,h:1.5},{tex:`graf4`,p:[2.9,1.75,s-.012],r:[0,Math.PI,0],w:5.9,h:2.86},{tex:`poulpe`,p:[-3.9,2.35,s-.012],r:[0,Math.PI,0],w:6.2,h:4.13},{tex:`graf0`,p:[10.6,1.4,c+.012],r:[0,0,0],w:3.6,h:1.7},{tex:`graf2`,p:[-3.6,1.2,c+.012],r:[0,0,0],w:3.2,h:1.6});for(let e=1;e<9;e++){let t=sS(e);e%2?n.push({tex:`tag`+e%4,p:[a-$.colW/2-.004,1.45,t],r:[0,-Math.PI/2,0],w:.55,h:1.3}):n.push({tex:`tag`+(e+1)%4,p:[a,1.5,t+$.colW/2+.004],r:[0,0,0],w:.55,h:1.2})}n.push({tex:`graf1`,p:[l-.004,-.72,-9.3],r:[0,-Math.PI/2,0],w:1.9,h:.75},{tex:`graf3`,p:[-l+.004,-.75,-11.3],r:[0,Math.PI/2,0],w:2.4,h:.85},{tex:`tagw0`,p:[-1.6,-1.25,d+.004],r:[0,0,0],w:1.7,h:.8},{tex:`tagw1`,p:[2.4,-1.35,d+.004],r:[0,0,0],w:1.6,h:.7});let w=(t,r,i,a,o)=>{let s=new J(0,0,1).applyEuler(new mr(...i));e.add(`paintmetal`,g9(a,o,.014,.004),{m:c9([r[0]+s.x*.008,r[1],r[2]+s.z*.008],i),uv:`local`,c:[.72,.68,.56]}),n.push({tex:t,p:[r[0]+s.x*.0175,r[1],r[2]+s.z*.0175],r:i,w:a*.97,h:o*.95,k:2})},T=[0,-Math.PI/2,0],E=[0,Math.PI/2,0];w(`d100`,[l,-.36,-4.6],T,.42,.17),w(`d120`,[l,-.36,-11.5],T,.42,.17),w(`d260`,[l,-.36,-22.2],T,.42,.17),w(`d100`,[-l,-.36,-6.6],E,.42,.17),w(`d120`,[-l,-.36,-15.8],E,.42,.17),w(`d260`,[-l,-.36,-22.6],E,.42,.17),w(`petitbain`,[-6,2.6,s],[0,Math.PI,0],.95,.4),w(`plonger`,[12.72,2.25,s],[0,Math.PI,0],.78,.69),w(`douches`,[o,2.74,-1.5],T,.95,.24),w(`vestiaires`,[o,2.74,-5.6],T,1.05,.24),w(`infirmerie`,[o,2.74,-20.5],T,1.05,.24),w(`courir`,[i+.3,1.9,sS(3)],E,.44,.3),w(`grandbain`,[6.6,2.75,c],[0,0,0],1.1,.4),w(`avis`,[5.55,2.7,s],[0,Math.PI,0],.6,.85);{let t=c9([0,3.9,s-.02],[0,Math.PI,0]);e.lathe(`paintmetal`,[[.5,0],[.52,.02],[.52,.07],[.48,.08],[.46,.05]],48,{m:t.clone().multiply(c9([0,0,0],[Math.PI/2,0,0])),c:[.25,.22,.18]}),n.push({tex:`clock`,p:[0,3.9,s-.06],r:[0,Math.PI,0],w:.96,h:.96,k:2})}return n}(r),o=[...function(e,t){let n=p2(4242),r=[],{xW:i,xC:a,xE:o,zN:s,zF:c,poolX:l,poolZ0:u,poolZ1:d}=$,f=(e,t,n,i=!0,a=!1,o=0,s)=>{n.m.length&&r.push({geo:e,mat:t,m:n.m,c:n.c,shadow:i,bake:a,near:o,mean:s})},p=(e,t)=>Math.abs(e)<l&&t<u&&t>d,m=(e,t)=>e>-l&&e<-1.1&&t<u&&t>u-2.6,h=(e,t)=>p(e,t)?m(e,t)?-Math.min(7,Math.floor((u-t)/.36)+1)*(-$.shallowY/7):fS(t):0,g=(e,t)=>h(e,t)+sC(e,t),_=(e,t)=>{let n=.16+.55*Math.max(0,m2(e*.45,0,t*.45,3))+.4*Math.max(0,m2(e*1.3,1,t*1.3,4));if(p(e,t)){let r=Math.min(l-Math.abs(e),t-d);n+=+Math.exp(-r/.55)+.35*Math.exp(-Math.abs(e-3.4)/1.1),t<$.slopeA&&(n*=.8),n+=.22+.5*Math.exp(-(((e-1.8)/2.2)**2)-((t+7.5)/2.4)**2),n*=1-.45*Math.exp(-((e+.3)**2)/2.2),m(e,t)&&(n*=.5)}else e<-l?n+=.9*Math.exp(-(e-i)/.55):n+=e>l?.6*Math.exp(-(o-e)/.5)+.4*Math.exp(-Math.abs(e-a)/.5)+.42:.5;return n+=1.4*Math.exp(-(((e+3.6)/1.9)**2)-((t+18.6)/2.7)**2)+1.2*Math.exp(-(((e+8.2)/1.1)**2)-((t+16.9)/1.8)**2),Math.abs(e)<l+.62&&!p(e,t)&&t<u+.62&&t>d-.62&&(n*=.3),n},v=(e,t)=>{let n=Math.max(0,m2(e*.75+3.1,5,t*.75,11)*.9+.15),r=Math.max(0,m2(e*2.1,6,t*2.1,12)+.35);return Math.min(1.7,n*n*2+n*r*.9)},y=(e,t)=>{let n=_(e,t),r=Math.min(1,Math.max(0,n-1.05)/.5);return n*(r+(1-r)*(.1+v(e,t)))},b=(e,n)=>Array.from({length:n},(n,r)=>({g:t?.get(e+r)?.geo,lod:t?.get(e+r+`~1`)?[t.get(e+r+`~1`).geo,t.get(e+r+`~2`).geo]:void 0,p:new _C})),x={brique:b(`brique`,8),beton:b(`beton`,7),carreau:b(`carreau`,8),plaque:b(`plaque`,6),miette:b(`miette`,5)},S=(e,t,r=0)=>e[r+Math.floor(n()*(e.length-r))].p.push(vC,t),C=(e,t)=>{for(let r=0;r<e;r++){let e=i+.05+n()*(o-i-.1),r=c+.05+n()*(s-c-.1);n()*1.5<y(e,r)&&t(e,r)}},w=()=>{let e=n(),t=.7+n()*.45;return e<.66?[.24*t,.21*t,.165*t]:e<.78?[.42*t,.375*t,.3*t]:[.15*t,.125*t,.1*t]},T=()=>{let e=.7+n()*.5;return n()<.8?[.3*e,.135*e,.085*e]:[.36*e,.2*e,.13*e]},E=()=>{let e=n(),t=.75+n()*.3;return e<.66?[.6*t,.57*t,.46*t]:e<.84?[.08*t,.24*t,.22*t]:[.36*t,.5*t,.43*t]},D=()=>{let e=n(),t=.75+n()*.4;return e<.45?[.56*t,.51*t,.41*t]:e<.72?[.17*t,.29*t,.24*t]:[.36*t,.32*t,.26*t]};C(17e4,(e,t)=>{let r=(.005+n()**5*.03)/.022;CC(e,g(e,t)-.002*r,t,(n()-.5)*.8,n()*6.3,(n()-.5)*.8,r*(.8+n()*.6),r*(.7+n()*.5),r),S(x.miette,n()<.16?T():w())}),C(17e3,(e,t)=>{let r=(.014+n()**4.6*(.04+.13*Math.min(1,Math.max(0,y(e,t)-.75)/.8)))/.13,i=g(e,t),a=n()<.4;CC(e,i-.006*r,t,a?Math.PI+(n()-.5)*.5:(n()-.5)*.7,n()*6.3,(n()-.5)*.7,r*(.85+n()*.5),r*(.42+n()*.45),r),a&&(vC.elements[13]+=.045*r),S(x.beton,w())}),C(6e4,(e,t)=>{let r=p(e,t);if(m2(e*.9,2,t*.9,8)<n()*1.1-(r?.9:.6))return;let i=(.02+n()**2.6*.12)/.11,a=g(e,t),o=n()<.3;CC(e,a+(o?.008*i:-.001),t,(o?Math.PI:0)+(n()-.5)*.24,n()*6.3,(n()-.5)*.24,i,Math.max(.6,Math.min(1,i*1.2)),i),S(x.carreau,E())}),C(2600,(e,t)=>{if(y(e,t)<.95)return;let r=g(e,t),i=n(),a=i<.6?0:i<.85?Math.PI/2:n()*6;CC(e,r+(a?.045:-.004),t,a,n()*6.28,(n()-.5)*.25,1),S(x.brique,T(),n()<.3?0:2)});let O=(e,t,r,a,l,u=0)=>{for(let d=0;d<l;d++){let l=n()*6.28,d=Math.sqrt(n()),f=Math.max(i+.1,Math.min(o-.1,e+Math.cos(l)*d*r)),p=Math.max(c+.1,Math.min(s-.1,t+Math.sin(l)*d*a)),m=.3+n()*n()*.95,h=n()<.4?.02+n()*.03:0,g=n()<.35?.45:.08;CC(f,u+h-.004,p,(n()<.35?Math.PI:0)+(n()-.5)*g,n()*6.28,(n()-.5)*g,m,.7+m*.4,m),(Math.abs(vC.elements[5])<0||vC.elements[5]<0)&&(vC.elements[13]+=.024),S(x.plaque,D())}};C(9e3,(e,t)=>{let r=.07+n()**2.4*.26;CC(e,g(e,t)-.002,t,(n()<.4?Math.PI:0)+(n()-.5)*.14,n()*6.28,(n()-.5)*.14,r,.42+r*.6,r),vC.elements[5]<0&&(vC.elements[13]+=.024*(.42+r*.6)),S(x.plaque,D())}),EC.forEach(e=>O(...e));let k=(e,t,r,a,s,c,u)=>{for(let d=0;d<c;d++){let c=n()*6.2832,d=n()**.6,f=e+Math.cos(c)*d*r,m=t+Math.sin(c)*d*a;if(p(e,t)&&Math.abs(f)>l-.05||!p(e,t)&&(f<i+.05||f>o-.05))continue;let h=sC(f,m),g=u(m)+(h>0?h-.015:(1-d*d)**1.6*s),_=n();if(_<.36)CC(f,g,m,(n()-.5)*2,n()*6,(n()-.5)*2,.95+n()*.1),S(x.brique,T(),n()<.3?0:2);else if(_<.8){let e=(.05+n()*n()*.26)/.13;CC(f,g-.02,m,(n()-.5)*2,n()*6,(n()-.5)*2,e,e*.85,e),S(x.beton,w())}else _<.9?(CC(f,g+.02,m,(n()-.5)*1.2,n()*6,(n()-.5)*1.2,.5+n()*.5),S(x.plaque,D())):(CC(f,g+.02,m,(n()-.5)*1.6,n()*6,(n()-.5)*1.6,.8+n()*.7,1),S(x.carreau,E()))}};k(-3.6,-18.6,1.7,2.6,1.2,1e3,fS),k(-8.3,-16.9,.9,1.5,.55,420,()=>0),k(4.5,-13,.6,2.5,.2,300,fS),k(-4.6,-7.2,.7,2.3,.18,240,fS),k(12.9,-31,.8,1.5,.3,160,()=>0),k(7.2,-9.3,1.2,1.5,.08,90,()=>0);for(let e of iC){let t=3.14*e[2]*e[3];for(let r=0;r<t*1500;r++){let t=n()*6.2832,r=Math.sqrt(n())*1.02,a=e[0]+Math.cos(t)*r*e[2],s=e[1]+Math.sin(t)*r*e[3];if(!e[6]&&Math.abs(a)>l-.02||e[6]&&(a<i+.03||a>o-.03))continue;let c=g(a,s),u=n()<.09,d=u?(.035+n()*n()*.12)/.13:(.008+n()**3*.035)/.022;CC(a,c-(u?.02:.003)*d,s,(n()-.5)*1.6,n()*6.3,(n()-.5)*1.6,d,d*(.7+n()*.4),d),S(u?x.beton:x.miette,n()<.3?T():w())}}for(let e=0;e<70;e++){let t=Math.floor(e/9),r=-17.9+e%9*.23+t%2*.11;CC(i+.18,t*.072,r,0,Math.PI/2+(n()-.5)*.12,0,1),x.brique[Math.floor(n()*2)].p.push(vC,T())}for(let[e,t,n,i]of[[`brique`,x.brique,!0,0],[`beton`,x.beton,!0,0],[`carreau`,x.carreau,!1,24],[`plaque`,x.plaque,!0,0],[`beton`,x.miette,!1,13]])for(let{g:a,p:o,lod:s}of t)a&&(f(a,e,o,n,!1,i),s&&o.m.length&&(r[r.length-1].lod=s));let A=[0,1,2].map(e=>wC(e)),j=A.map(()=>new _C),M=function(){let e=[-.5,0,0,0,0,.1,0,1,.06,-.5,1,-.08,0,0,.1,.5,0,0,.5,1,-.08,0,1,.06],t=[0,0,.5,0,.5,1,0,1,.5,0,1,0,1,1,.5,1],n=new po;return n.setAttribute(`position`,new Z(e,3)),n.setAttribute(`uv`,new Z(t,2)),n.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]),n.computeVertexNormals(),n}(),N=(e,t,r)=>{let i=g(e,t),a=.42+n()*.6,o=Math.floor(n()*3);CC(e,i+.004+n()*.012,t,-Math.PI/2+(n()-.5)*.5,0,0,r),yC.setFromEuler(bC.set(0,n()*6.28,0)),vC.premultiply(TC.makeRotationFromQuaternion(yC)),vC.elements[12]=e,vC.elements[14]=t,j[o].push(vC,[Math.floor(n()*24),a,n()])};C(11e3,(e,t)=>N(e,t,.06+n()*.07));for(let e=0;e<2600;e++)N(i+.08+n()**2.6*3.2,c+n()*(s-c),.06+n()*.07);for(let e=0;e<1500;e++){let e=n()<.6;N(e?-l+.05+n()**2.4*1.6:-l+n()*10,e?-6-n()*13:-5.7-n()*n()*1.2,.06+n()*.07)}A.forEach((e,t)=>{e.computeBoundingSphere(),f(e,`leafdry`,j[t],!1,!1,30),j[t].m.length&&(r[r.length-1].lod=[wC(t,2,3),wC(t,1,2)])});let P=new _C,ee=[],F=(e,t,r,i=0)=>{let a=new J(...t).add(new J((n()-.5)*.9,(n()-.5)*.7+.25,(n()-.5)*.9)).normalize(),o=new J((n()-.5)*.9,-1,(n()-.5)*.9).clone().cross(a).normalize(),s=a.clone().cross(o);vC.makeBasis(o,s,a).scale(SC.set(r,r,r)).setPosition(e[0]+t[0]*(.015+n()*.07),e[1]-i,e[2]+t[2]*(.015+n()*.07)+0);let c=n();P.push(vC,[c<.05?30+Math.floor(n()*2):24+Math.floor(n()*6),.6+n()*.6,n()])},I=(e,t,r,i,a,o,s)=>{let c=[[...e]],l=new J(...t).normalize(),u=.055;for(let d=0;d<i/u;d++)d*.12,l.x+=(n()-.5)*.5,l.y+=(n()-.5)*.5,l.z+=(n()-.5)*.5,l.addScaledVector(new J(...t),.35).normalize(),e[0]+=l.x*u,e[1]+=l.y*u,e[2]+=l.z*u,s(e),d%5==0&&c.push([...e]),n()<a&&F(e,r,o*(.6+n()*.7)*(1-d*u*.35/i)),n()<a*.45&&F([e[0]+(r[0]?0:(n()-.5)*.16),e[1]+(n()-.5)*.12,e[2]+(r[2]?0:(n()-.5)*.16)],r,o*(.5+n()*.6));c.length>2&&ee.push(c)},L=[0,.15,1,.45,1,.55,.25,.7,.3,.2];for(let e=1;e<9;e++){let t=sS(e),r=L[e],a=Math.floor(46*r);for(let e=0;e<a;e++){let e=n()<.55,r=t+(n()-.5)*.66,a=Math.abs(r-t)<.31?i+.3:i+.02;e?I([a,.05,r],[0,1,0],[1,0,0],2+n()*4.6,.95,.105,e=>{e[0]=Math.abs(e[2]-t)<.31?i+.3:i+.02,e[2]=Math.max(t-.6,Math.min(t+.6,e[2]))}):I([i+.42,7.4-n()*.6,r],[.01,-1,0],[1,0,0],1+n()*3.6,.8,.1,e=>{e[0]=Math.max(i+.3,Math.min(i+.5,e[0]))})}}for(let e=0;e<9;e++){let t=oS(e),r=[.2,1,.8,.5,1,.4,.8,.5,.3][e];for(let e=0;e<14*r;e++){let e=n()*Math.PI,r=$.winW/2+.05;I([i+.1,$.winSpring+Math.sin(e)*r,t+Math.cos(e)*r],[.02,-1,0],[1,0,0],.3+n()*1.7,.75,.095,e=>{e[0]=Math.max(i+.06,Math.min(i+.2,e[0]))})}for(let e=0;e<26*r;e++)I([i-.1+n()*.2,$.sill+.04,t+(n()-.5)*2.9],[.6,n()<.5?.5:-.4,(n()-.5)*2],[.4,.8,0],.25+n()*.7,.9,.085,e=>{e[0]<i+.17&&(e[1]=Math.max($.sill+.03,e[1]))})}for(let[e,t,r]of[[-8.6,.9,22],[-20,1.4,14]])for(let i=0;i<r;i++)I([-l-.1,.06,e+(n()-.5)*t],[0,-1,0],[1,0,0],.4+n()*.75,.95,.09,e=>{e[0]=e[1]<-.02?-l+.02:-l-.1+(.06-e[1])});for(let e of[-3.7,-8,-12.4,-16.7,-25])for(let t=0;t<16;t++)I([a-.62,$.balY+.05,e+(n()-.5)*1.1],[-.05,-1,0],[-1,0,0],.4+n()*1.7,.8,.1,e=>{e[0]=Math.min(a-.34,e[0])});for(let e of[1,2,4,6]){let t=oS(e);for(let e=0;e<20;e++){let e=-dS+2*dS*(3+n()*1.7)/14;I([lS+Math.sin(e)*(cS-.1),uS+Math.cos(e)*(cS-.1),t+(n()-.5)*3],[0,-1,0],[.4,0,.6],.5+n()*2.3,.75,.115,()=>{})}}{let e=n;n=p2(907);for(let e=0;e<95;e++){let e=-21.2-n()*12,t=pS(e);if(t<.5)continue;let r=n(),a=r<.6?n()*.25:r<.8?t*n():t+.05,o=-dS+2*dS*a/14;I([lS+Math.sin(o)*(cS-.06),uS+Math.cos(o)*(cS-.06),e],[.03,-1,0],[.7,.1,.4],.35+n()*n()*2.6,.8,.105,e=>{e[1]<7.5&&(e[0]=Math.max(i+.3,e[0]))})}n=e}for(let t of ee)n()<.5&&e.tube(`bark`,t,.004+n()*.004,Math.max(3,t.length),4,{c:[.6,.5,.4]});f(M,`ivy`,P,!0,!1,0);let te=new _C,R=(e,t,n,r)=>{let i=p2(e),a=[],o=[];for(let e=0;e<t;e++){let e=i()*6.28,t=.5+i()*.5,s=.15+i()*.45,c=.03*r,l=(i()-.5)*.2,u=(i()-.5)*.2,d=Math.cos(e),f=Math.sin(e),p=(e,n)=>[l+d*s*e*e*t+-f*n*c*(1-e),t*e*(1-.25*s*e),u+f*s*e*e*t+d*n*c*(1-e)];for(let e=0;e<n;e++){let t=e/n,r=(e+1)/n;a.push(...p(t,-1),...p(t,1),...p(r,1),...p(t,-1),...p(r,1),...p(r,-1)),o.push(0,t,1,t,1,r,0,t,1,r,0,r)}}let s=new po;return s.setAttribute(`position`,new Z(a,3)),s.setAttribute(`uv`,new Z(o,2)),s.computeVertexNormals(),s.computeBoundingSphere(),s},ne=R(41,7,2,1),z=(e,t,r,i)=>te.push(CC(e,t,r,(n()-.5)*.3,n()*6.28,(n()-.5)*.3,i),[.14+n()*.12,.2+n()*.09,.05]);for(let e=0;e<9e3;e++)z(i-1-n()**1.4*22,-.42,c-8+n()*(s-c+16),.35+n()*.6);f(ne,`grass`,te,!1),Object.assign(r[r.length-1],{lod:[R(41,5,1,1.35),R(41,3,1,2)],threshold:[75,26,5]});{let t=new ed(90,110,30,30);t.rotateX(-Math.PI/2);let n=t.attributes.position;for(let e=0;e<n.count;e++)n.setY(e,m2(n.getX(e)*.2,0,n.getZ(e)*.2)*.25);t.computeVertexNormals(),e.add(`ground`,t,{m:c9([-54.8,-.45,-15])})}let re=new _C,ie=new _C,ae=function(){let e=new ed(1,1,2,2),t=e.attributes.position;for(let e=0;e<t.count;e++)t.setZ(e,-(t.getX(e)**2+t.getY(e)**2)*.55);return e.computeVertexNormals(),e}(),oe=(t,n,r,i)=>{let a=t<-20?ie:re,o=p2(i),s=[],c=(t,n,r,i,a)=>{let l=[[...t]],u=[...t];for(let e=0;e<4;e++)n.x+=(o()-.5)*.35,n.z+=(o()-.5)*.35,n.y+=a>0?.06:0,n.normalize(),u[0]+=n.x*r/4,u[1]+=n.y*r/4,u[2]+=n.z*r/4,l.push([...u]),a>=2&&e>0&&s.push([...u]);let d=new al(l.map(e=>new J(...e))),f=new rd(d,4*(a?1:2),i,a===0?10:a===1?6:4,!1),p=f.attributes.position,m=f.attributes.uv;for(let e=0;e<p.count;e++){let t=m.getX(e),n=d.getPoint(t),a=1-t*.55;p.setXYZ(e,n.x+(p.getX(e)-n.x)*a,n.y+(p.getY(e)-n.y)*a,n.z+(p.getZ(e)-n.z)*a),m.setXY(e,t*r,m.getY(e)*i*6.28)}if(e.add(`bark`,f,{uv:`keep`}),a<3){let e=a===0?7:4;for(let t=0;t<e;t++){let n=a===0?.42+.58*t/e:.35+.65*t/e,s=d.getPoint(n),l=o()*6.28,u=a===0?.55:.25;c([s.x,s.y,s.z],new J(Math.cos(l),u+o()*.4,Math.sin(l)).normalize(),r*(a===0?.42:.55)*(.75+o()*.5),i*.42,a+1)}}};c([t,-.6,n],new J((o()-.5)*.12,1,(o()-.5)*.12),r*.8,.02*r,0);let l=[0,0,0];for(let e of s)for(let t=0;t<3;t++)l[t]+=e[t]/s.length;let u=0;for(let e of s)u=Math.max(u,Math.hypot(e[0]-l[0],e[1]-l[1],e[2]-l[2]));for(let e of s)for(let t=0;t<2;t++){if(o()<.16)continue;let t=.34+o()*.4,n=[e[0]+(o()-.5)*.85,e[1]+(o()-.5)*.75,e[2]+(o()-.5)*.85],r=Math.min(1,Math.hypot(n[0]-l[0],n[1]-l[1],n[2]-l[2])/u),i=Math.max(0,Math.min(1,(n[1]-l[1])/u*.5+.55)),s=(.6+o()*.6)*(.3+.7*r*(.45+.55*i));a.push(CC(...n,(o()-.5)*1.8,o()*6.28,(o()-.5)*1.8,t),[-1,s,o()])}};[[-14.6,4.6,7],[-13.8,-13.6,3.9],[-15.2,-24,4.7],[-14.5,-34.5,5.2],[-21,1,9.5],[-21.5,-6,8.5],[-22,-13,10],[-21,-19.5,9],[-23.5,-31.5,8.2],[-21.5,-34,9],[-26,-2.5,12],[-27,-16,12],[-29,-38,11],[-28,8,12],[-21,-44,11],[-13.1,-2.4,2.7],[-12.7,-18.4,3],[-12.5,-29,2.6]].forEach(([e,t,n],r)=>oe(e,t,n,100+r));for(let e=0;e<4600;e++){let e=-44+n()*56,t=-18.5+Math.sin(e*.4)*.5+(n()-.5)*1.5,r=n()*1.7-.4,i=(.5+n()*.6)*(.35+.5*Math.min(1,(r+.4)/1.4));re.push(CC(t,r,e,(n()-.5)*2,n()*6.28,(n()-.5)*2,.3+n()*.3),[-1,i,n()])}f(ae,`leafcard`,re,!0,!0,0,[.2,.28,.07]),f(ae,`leafcard`,ie,!1,!1);for(let[t,n,r,i,a]of[[-46,-8,9,16,9],[-50,-30,9,18,12],[-44,14,9,14,8]]){e.box(`brickfar`,[t-r/2,-1,n-i/2],[t+r/2,a,n+i/2]);let o=new xc(.01,Math.hypot(r,r)/2+.6,3.2,4,1);o.rotateY(Math.PI/4),e.add(`roof`,o,{m:c9([t,a+1.6,n],[0,0,0],[1,1,i/r])})}return r}(r,n),...function(e,t){let n=p2(907),r=new y9(e,t,n),i=Math.PI/2,a=$.shallowY,o=fS,s=(e,t,n,i,a=0,o={})=>r.put(e,t,n,i,a,e===`carton`?{k:-.72,...o}:o);s(`lit`,-4.75,0,3.75,Math.PI+.05,{d:.55,k:.62}),s(`poele`,-2.15,0,3,.7,{d:.25}),s(`marmite`,-2.13,.876,3,.9,{d:.2,k:.8}),s(`hache`,-1.52,0,2.62,1.1,{rx:i*.97,d:.2});for(let[e,t,r,a]of[[`branche1`,-1.45,3.35,.3],[`branche2`,-1.38,3.2,.42],[`branche3`,-1.5,3.48,.18],[`branche2`,-1.3,3.36,.3],[`branche3`,-1.42,3.05,.55]])s(e,t,n()*.06,r,a+i,{d:.2,s:.8});let c=s(`table`,-3.25,0,4.35,Math.PI,{d:.6});s(`radio`,-3.3,c,4.36,Math.PI-.12,{d:.45,hit:!1}),s(`micro`,-2.93,c,4.22,2.2,{rx:i,d:.3}),s(`morse`,-3.66,c,4.2,3.4,{d:.3}),s(`tabouret`,-3.1,0,3.35,.35,{d:.35}),c=s(`caisse_mil`,-3.55,0,1.35,.22,{d:.4}),s(`secours`,-3.64,c-.02,1.36,.5,{d:.25,k:.8,hit:!1}),s(`conserve1`,-3.24,c-.01,1.22,1,{d:.2,k:.75,s:1.7}),s(`conserve2`,-3.2,c-.01,1.42,2,{d:.2,k:.75,s:1.7}),s(`caisse_ouv`,-5.15,0,.55,.12,{d:.5}),s(`jerrycan`,-2.55,0,1.18,-.5,{d:.45}),s(`jerrycan`,-2.2,0,1.42,.25,{d:.5,k:.8}),s(`bidon`,-2.42,0,1.72,1.9,{d:.4,k:.8}),s(`masque`,-4,.36,.62,.4,{rx:-1.35,d:.3,s:.92,hit:!1}),s(`boite`,-2.75,0,2.62,.8,{d:.3}),s(`boite`,-2.95,0,2.5,2.8,{rx:i,d:.5}),s(`sel`,-3.42,.32,1.16,.6,{s:1.7,d:.2,k:.8}),fC.forEach(([e,t,n],r)=>s(`lanterne`,e,t,n,.5+r*1.9,{s:1.12,d:.15})),s(`pneu`,1.62,0,-.72,.3,{rx:i,d:.8}),s(`pneu`,1.78,.15,-.6,1.3,{rx:i-.12,d:.7,hit:!1});for(let e of[`bache`,`couverture`])r.world(e);s(`jerrycan`,-6.3,0,-4.72,.4,{d:.4,k:.85}),s(`coffre`,-7,0,-4.78,.12,{d:.4}),s(`marmite`,-6.95,.43,-4.8,.4,{d:.4,hit:!1}),s(`fut`,-6.35,0,-1.35,.4,{d:.4,k:.75}),s(`baquet`,-5.62,0,-1.75,1,{d:.4}),s(`bidon`,-5.95,0,-.72,2.6,{d:.5,k:.8}),s(`sac`,-7.35,0,1.2,1,{d:.35,s:1.25}),s(`sac`,-6.75,0,.75,2.4,{d:.35,s:1.05}),s(`sac`,-7.05,0,.25,4.4,{d:.45,rx:.5,s:.95}),s(`chaise`,-6.1,0,2.55,2.1,{d:.4,k:.7}),s(`fauteuil`,-7.45,0,3.35,1.95,{d:.5,k:.8}),s(`buffet`,4.1,0,4.62,Math.PI,{d:.6}),s(`marmite`,3.75,1.18,4.6,2,{d:.6}),s(`boite`,4.35,1.18,4.62,1,{d:.5}),s(`escabeau`,1.65,0,4.25,2.7,{d:.4}),s(`coffre`,6.1,0,4.3,i+.25,{d:.5}),c=s(`carton`,6,.44,4.32,.5,{d:.5,hit:!1}),s(`carton`,8.45,0,4.3,.3,{d:.6,s:1.15}),s(`carton`,5.95,0,1.35,.4,{d:.5,s:1.1}),s(`carton`,9.5,0,3.35,.7,{d:.6}),s(`carton`,9.62,.33,3.3,1.1,{d:.5,s:.85,hit:!1}),s(`plastique`,8.25,0,2.55,2.75,{d:.5,k:.7}),s(`plastique`,9.95,0,2.35,.7,{rx:i,d:.6,k:.66}),s(`sac`,6.75,0,1.95,3,{d:.45,s:1.1}),s(`sac`,7.4,0,1.5,.3,{d:.4}),s(`sac`,12.75,0,3.75,5,{d:.5,s:1.15}),s(`sac`,8.4,0,3.6,2,{d:.4}),s(`chaise`,10.6,0,2.95,2.6,{d:.6,k:.66}),s(`coffre_ouv`,11,0,4.25,i-.2,{d:.5}),s(`coffre_couv`,11.35,.02,3.72,1.1,{rz:-.9,d:.5}),s(`poubelle`,12.85,0,1.55,.5,{d:.4}),s(`poubelle_couv`,12.5,0,1.05,.8,{rz:i-.05,d:.5}),s(`poubelle_r`,12.65,0,2.55,1.1,{rx:-i,d:.5}),s(`baquet`,6.4,0,3.15,0,{d:.6,s:.8}),s(`etagere`,13.05,0,-5.6,-i,{d:.7});for(let[e,t,r,i]of[[.47,-5.45,`boite`,1.2],[.47,-5.75,`boite`,1],[.93,-5.7,`carton`,.7],[1.4,-5.4,`boite`,1.2],[.93,-5.32,`bidon`,.8]])s(r,13.05,e,t,n()*6,{d:.7,s:i,hit:!1});s(`tableau`,13.33,1.25,-9.4,-i,{d:.3,hit:!1}),c=s(`coffre`,11.2,0,-3.2,.5,{d:.5}),s(`coffre`,11.22,c-.01,-3.15,.72,{d:.5,s:.82,hit:!1});for(let[e,t,n,r]of[[10.85,.11,-14.85,.45],[10.9,.28,-14.9,.3],[11.35,.11,-15.2,.5],[10.35,0,-15.75,1.4]])s(`ciment`,e,t,n,r,{d:.55,k:.85,hit:t<.2});s(`carton`,10.9,0,-8.2,1.1,{d:.6}),s(`carton`,12.7,0,-11.4,.3,{d:.6,s:1.1}),s(`carton`,10.6,0,-20.8,.2,{d:.6,s:1.1}),s(`carton`,12.6,0,-18.75,.1,{d:.6}),s(`chaise`,9.9,0,-11.6,.6,{rx:-i,d:.6,k:.66}),s(`chaise`,11.2,0,-26.5,1.2,{d:.6,k:.66}),s(`plastique`,10.5,0,-30.3,2.2,{rx:i,d:.6,k:.66}),s(`banc`,11.4,0,-23.5,-i-.2,{d:.6}),s(`tuyau_s`,8.2,0,-10.6,.1,{rz:i,d:.4}),s(`tuyau_s`,8.1,0,-10.88,.18,{rz:i,d:.4}),s(`tuyau_droit`,7.55,0,-11.3,2,{rz:i,d:.4}),s(`tuyau_coude`,8.75,0,-11.75,1.1,{rz:i,d:.4}),s(`tuyau_4`,7,0,-10.75,.6,{rx:i,d:.4}),s(`tuyau_vanne`,9.35,0,-10.6,2,{rx:.3,d:.3}),s(`tuyau_7`,7.6,0,-11.95,.9,{rx:i,d:.4}),s(`poubelle_r`,12.95,0,-13.3,.4,{d:.4}),s(`poubelle_r_couv`,12.6,0,-12.8,.2,{rz:.25,d:.5}),s(`fauteuil`,7.6,0,-6.1,-.6,{d:.45,k:.8}),s(`escabeau`,12.9,0,-28.7,-1.4,{d:.5}),s(`buffet`,13.05,0,-31.2,-i,{d:.7}),s(`fut`,12.95,0,-16.35,1,{d:.5,k:.7}),s(`fut`,11.65,0,-23.2,.55,{rx:i,d:.5,k:.7}),s(`pneu`,11.9,0,-7.5,.3,{rx:i,d:.7}),s(`pneu`,12.02,.15,-7.45,.9,{rx:i,d:.7,hit:!1}),s(`pneu`,13.1,0,-7.9,1.2,{rz:.3,d:.6}),s(`sac`,12.6,0,-21.95,1,{d:.5,s:1.1}),s(`carton`,12.4,0,-25.8,1.5,{d:.6,s:1.2}),s(`table`,12.1,0,-26.3,.3,{rx:i,d:.6}),s(`bouee`,$.xW+.33,1.62,sS(2),i,{rz:.12,d:.35,k:.95,hit:!1}),s(`bouee`,$.xC-.36,1.5,sS(2),-i,{rz:-.2,d:.45,k:.9,hit:!1}),s(`banc`,-8.45,0,-9.2,i,{d:.5}),s(`banc`,-8.4,0,-11.8,i+.08,{d:.5}),s(`banc`,-8.45,0,-26,i,{d:.6}),s(`chaise`,-6.2,0,-30.5,.5,{d:.5,k:.66}),s(`coffre`,-6.3,0,-20.4,.3,{d:.5}),s(`poubelle`,-8.2,0,-30.2,1,{d:.5}),s(`fauteuil`,-1.9,a,-13.4,.5,{rz:i-.05,d:.5,k:.8}),s(`bouee`,2.2,a,-9.4,.4,{rx:i-.05,d:.5,k:.8}),s(`sac`,-4.3,a,-8.3,2,{d:.4,s:1.15}),s(`sac`,-3.85,a,-8.95,4,{d:.4}),s(`pneu`,3.35,a,-13.7,.5,{rx:i,d:.7}),s(`pneu`,3.62,a,-13,.5,{rx:i-.35,d:.6}),s(`carton`,-3.4,a,-11.5,.6,{d:.6,s:1.15}),s(`baquet`,2.05,a,-6.3,0,{d:.4,s:.8}),s(`baquet`,3.7,a,-8.4,.4,{rx:1.35,d:.4,s:.8}),s(`chaise`,.9,a,-7.6,1.1,{rx:-i+.06,d:.5,k:.66}),s(`poubelle_couv`,3.3,a,-5.7,.3,{rz:i-.08,d:.6}),s(`fut`,4.1,o(-19.5),-19.5,.3,{rx:i,d:.5,k:.7});for(let[e,t,r]of dC)s(`lampe`,e,t-1.36,r,n()*6,{rx:.03,d:.5,hit:!1});for(let e=0;e<40;e++){let e=n()<.35,t=e?-4.6+n()*9:n()<.7?5.9+n()*7:-8.5+n()*3,r=e?-6-n()*10:3.5-n()*36;s(n()<.55?`boite`:n()<.5?`conserve1`:`conserve2`,t,e?a:0,r,n()*6.3,{rx:n()<.7?i:0,d:.3+n()*.5,k:.6+n()*.3,s:n()<.5?1.3:1.7})}let l=(e,t)=>Math.abs(e)>$.poolX+.45||t>$.poolZ0+.5||t<$.poolZ1-.5,u=(e,t)=>Math.abs(e)<$.poolX-.1&&t<$.poolZ0-2.8&&t>$.poolZ1+.1?o(t):l(e,t)?0:NaN;for(let e=0;e<150;e++){let e=n()<.62?$.xW+.2+n()**1.6*6:$.xW+n()*22,t=$.zF+.5+n()*38.5,r=u(e,t);if(r!==r)continue;let i=n();s(i<.2?`branche1`:i<.5?`branche2`:i<.75?`branche3`:`ecorce`+(1+Math.floor(n()*3)),e,r,t,n()*6.3,{s:.35+n()*.65,d:.1+n()*.5,rx:(n()-.5)*.2,hit:!1})}let d=(e,t,r,i,a,o=1)=>s(e,t,r,i,n()*6.3,{s:a,k:o*(.75+n()*.5),d:n(),rx:(n()-.5)*.16,sink:.015*a}),f=()=>`fougere`+(1+Math.floor(n()*3)),p=()=>`herbe`+(1+Math.floor(n()*3)),m=()=>`ortie`+(1+Math.floor(n()*2)),h=()=>`gazon`+(1+Math.floor(n()*4));for(let e=0;e<9;e++)for(let t of[sS(e),oS(e)]){let e=t>1?1:2+Math.floor(n()*3);for(let r=0;r<e;r++){let e=t+(n()-.5)*1.6,r=$.xW+.22+n()*n()*.8;e>1.5&&e<4||d(f(),r,0,e,.45+n()*.6)}}for(let e=0;e<210;e++){let e=$.xW+.1+n()**2.4*2.6,t=$.zF+.4+n()*37,r=n();l(e,t)&&(r<.42?d(m(),e,0,t,2+n()*2.6,.9):r<.7?d(p(),e,0,t,.8+n()*.8):d(h(),e,0,t,.7+n()*.8))}for(let e=0;e<130;e++){let e=(n()<.5?-1:1)*($.poolX+.4+n()*.3),t=$.poolZ1+n()*25;n()<.5?d(h(),e,-.01,t,.4+n()*.5):d(p(),e,-.01,t,.5+n()*.5)}for(let e=0;e<90;e++){let e=-$.poolX+.06+n()**2*3,t=-6-n()*13,r=n();r<.25?d(f(),e,o(t),t,.35+n()*.45):r<.65?d(p(),e,o(t),t,.7+n()*.8):d(h(),e,o(t),t,.6+n()*.7)}for(let e=0;e<60;e++){let e=-3.6+(n()-.5)*4,t=-18.4+(n()-.5)*5;Math.abs(e)>4.9||d(n()<.5?p():h(),e,o(t)+sC(e,t),t,.6+n()*.6)}return r.build()}(n,(e,t)=>r.collide(e,t))],s=gS(t),c=gC.flatMap(e=>e.amp.map(e=>new Tn(...e))),l=fC.map(e=>({position:e,allumee:null,k:0})),u={allume:null,k:0},d=[];for(let e=-5;e<5;e+=2.5)for(let t=-28.1;t<-17.1;t+=2.2)d.push([e,t,e+2.5,t+2.2,9]);for(let[e,t,n,i]of[[-$.poolX-.5,$.poolZ1,-$.poolX,$.poolZ0],[$.poolX,$.poolZ1,$.poolX+.5,$.poolZ0],[-$.poolX,$.poolZ0,$.poolX,$.poolZ0+.5],[-$.poolX,$.poolZ1-.5,$.poolX,$.poolZ1]])r.collide([e,-3,t],[n,-.03,i]);return{name:`La piscine`,lanternes:l,projecteur:u,spawn:{position:[1.05,0,1.75],yaw:.075,pitch:-.1},hour:19.4,sun:{bearing:32,latitude:48,declination:20,moon:78},world:{geos:r.build(),instances:o,collisions:r.colliders,panes:i.map(ow),decals:function(e){let{tex:t,rect:n}=function(){let e=4096,[t,n]=x9(e,4096),r={},i=0,a=0,o=0,s=p2(2);for(let[t,[c,l,u]]of Object.entries(aS).sort((e,t)=>t[1][1]-e[1][1]))i+c+16>e&&(i=0,a+=o+16,o=0),n.save(),n.beginPath(),n.rect(i,a,c,l),n.clip(),n.translate(i,a),u(n,c,l,s),n.restore(),r[t]=[i/e,1-(a+l)/4096,c/e,l/4096],i+=c+16,o=Math.max(o,l);let c=new hc(t);return c.colorSpace=``,c.anisotropy=8,c.premultiplyAlpha=!1,{tex:c,rect:r}}();return{texture:t,items:e.filter(e=>n[e.tex]).map(e=>({position:e.p,rotation:e.r,size:[e.w,e.h],rect:n[e.tex],on:e.k===2?`panel`:e.k===1?`tiles`:`plaster`}))}}(a)},materials:SS,recipes:tw,scans:vS,props:{layers:16,pack:t=>`${e}obj${t}.bin`,light:t=>`${e}leger${t}.bin`,cloth:15,leaves:6},probes:{min:[-9.95,-2.75,-34.4],cell:.5,n:[48,30,80]},shadow:{min:[-10,-2.7,-34.5],max:[13.9,11.8,5.5],center:[2.2,4,-14.5],standoff:42},rooms:[{min:[-9.35,-1.3,-34],max:[13.4,10.8,5]}],reflectionProbe:[1.5,2.2,-11],water:{y:$.waterY,sheets:[[-$.poolX,-28.1,$.poolX,-16.7]],absorption:[.56,.28,.322]},mirrors:{puddles:{y:0,cells:s.plage,active:e=>e.y>.05},water:{y:$.waterY,cells:[...s.fond,...d]}},floor:(e,t)=>aw(e,t)?fS(t):-99,wadeDepth:(e,t,n)=>aw(e,t)&&t<$.slopeA?Math.max(0,$.waterY-n):0,ladders:[{position:[5,-6.2],facing:[1,0],top:0},{position:[5,-23.5],facing:[1,0],top:0},{position:[-5,-13],facing:[-1,0],top:0},{position:[-5,-24.5],facing:[-1,0],top:0}],footstep:(e,t,n)=>{let r=Math.abs(e)<$.poolX&&t<$.poolZ0;return r&&n<$.waterY-.02?`water`:s.mouille(e,t,n)?`puddle`:r?`tile`:`gravel`},wall:(e,t,n,r)=>{if(t>10.8)r.set(0,-1,0);else if(e<$.xW||e>$.xE)r.set(e<0?1:-1,0,0);else if(n>$.zN||n<$.zF)r.set(0,0,n>0?-1:1);else return!1;return!0},glsl:(e=>({header:`
uniform vec4 uAmp[${e}], uBrin[2]; // ampoules (centre, teinte), brins (origine, corde)
uniform vec2 uBrinI[2]; // première ampoule du brin, nombre de pas
const vec3 TEINTE[4] = vec3[4](vec3(1., .5, .13), vec3(1., .075, .035), vec3(.05, .86, .58), vec3(1., .7, .36));
`,zone:`
  if (p.x < -9.75) return 0;
  if (p.y < 3.2 && max(max(p.x - 13.75, -34.35 - p.z), p.z - 5.35) > 0.) return 1;
  if (p.x > 13.75 || p.z < -34.35 || p.z > 5.35) return 0;
  return p.y < ${_S($.spring)} || p.x < ${_S($.xC+.35)} && length(p.xy - vec2(${_S(lS)}, ${_S(uS)})) < ${_S(cS+.35)} ? 1 : 0;
`,nook:`return p.y > 3.2 || p.x < -9. ? 0. : max(max(p.x - ${_S($.xE+.4)}, ${_S($.zF-.4)} - p.z), max(p.z - ${_S($.zN+.4)}, 0.));`,barrier:`
  float a = p.y + .06, b = l.y + .06;
  if (a * b >= 0.) return 1.;
  vec2 c = mix(p.xz, l.xz, a / (a - b));
  return smoothstep(-.02, .05, 5. - abs(c.x)) * smoothstep(-.02, .05, -3. - c.y) * smoothstep(-.02, .05, c.y + 28.);
`,water:`
#ifdef WATER_SHEET
  return 1;
#else
  return abs(p.x) < 5.1 && p.z < -3. && p.z > -28.1 ? 1 : 0;
#endif
`,puddles:`
  vec2 q = p.xz;
  if (p.y < -1.2) return .225 * exp(-pow((q.x + 1.9) / 2.8, 2.) - pow((q.y + 11.2) / 6., 2.))
    +.09 * exp(-pow((q.y + 16.) / 2.2, 2.)) - .09 * smoothstep(1.8, 3.6, q.x) - .02;
  if (p.y >= .1 || p.y <= -.2) return -1.;
  float b = -.075 + .15 * exp(-pow((q.x + 3.1) / 2.7, 2.) - pow((q.y - .3) / 1.8, 2.))
    +.08 * exp(-pow((q.x + 7.) / 1.4, 2.) - pow((q.y + 11.) / 5., 2.))
    +.075 * exp(-pow((q.x - 7.4) / 1.4, 2.) - pow((q.y + 17.) / 4., 2.))
    +.06 * exp(-pow((q.x + 2.) / 5., 2.) - pow((q.y + 31.) / 1.6, 2.))
    +.17 * exp(-pow((q.x - 7.1) / 1.3, 2.) - pow((q.y + 22.) / 1.5, 2.));
  if (abs(q.x) < 5.62 && q.y < -2.38 && q.y > -28.62) b -= .3;
  return b;
`,dampness:`
#ifdef MAT_concrete_floor
  return 1.;
#else
  return 0.;
#endif
`,moss:`return .12 * smoothstep(-5.5, -9., p.x);`,shore:`return smoothstep(-17.02, -17.5, p.z + (texture(uNoise, p.xz * .4).g - .5) * .5);`,waterGlints:`
  vec3 sp = vec3(0.);
  if (uBulb > 0.) for (int b = 0; b < 2; b++) {
    vec2 o = uBrin[b].xy - vW.xz, cd = uBrin[b].zw, np = vec2(-cd.y, cd.x);
    float dn = dot(R.xz, np), t = dot(o, np) / (abs(dn) < 1e-5 ? 1e-5 : dn);
    float s = dot(R.xz * t - o, cd) / dot(cd, cd);
    if (t <= 0. || s < -.03 || s > 1.03) continue;
    int i0 = int(floor(s * uBrinI[b].y + .5));
    for (int k = -1; k < 2; k++) {
      int i = clamp(i0 + k, 1, int(uBrinI[b].y) - 1);
      if (i != i0 + k) continue;
      vec4 am = uAmp[int(uBrinI[b].x) + i - 1];
      if (am.w >= 0.) sp += TEINTE[int(am.w)] * uBulb * uGlint.x * ball(R, am.xyz - vW, .036, wR);
    }
  }
  return sp;
`}))(c.length),uniforms:{uAmp:{value:c},uBrin:{value:gC.map(e=>new Tn(e.a[0],e.a[2],e.b[0]-e.a[0],e.b[2]-e.a[2]))},uBrinI:{value:gC.map((e,t)=>new q(gC.slice(0,t).reduce((e,t)=>e+t.amp.length,0),e.amp.length+1))}},ambience:{drips:1,creaks:1},look:{outdoorExposure:1,eyeAdaptation:[.76,1.35],fusion:[2.4,.42,.5,25],outdoorAir:.005,mist:0,dampness:.8,viewDistance:420},grading:({hour:e,elevation:t})=>{let n=nw(16.6,18.6,e);return{tint:.35+.55*n,exposure:1.2-.2*n,highlights:(1-.9*n)*nw(-2,6,t)}},leaks:[[-2.3,-22.9],[1.8,-25.2],[-1.6,-11.6],[3.1,-20.6],[-.4,-13.4]],onFrame:(e,t)=>{let{uTime:n,uBulb:r}=t.uniforms,i=n.value,a=nw(2,-2.5,t.celestial.elevation(t.hour));l.forEach((n,r)=>{let o=n.allumee===null?a:+n.allumee;n.k=n.allumee===null?o:n.k+(o-n.k)*(1-Math.exp(-e*7)),n.k<.002&&(n.k=0);let[s,c,l]=n.position,u=i+r*17.3,d=n.k*(1+.09*Math.sin(u*9.1)*Math.sin(u*3.7+1)+.05*Math.sin(u*23.3)+.04*Math.sin(u*41.7));t.setLight(r,[s+.004*Math.sin(u*7),c+mC,l],[d,.53*d,.21*d],9)});let o=u.allume===null?a:+u.allume;u.k=u.allume===null?o:u.k+(o-u.k)*(1-Math.exp(-e*1.4));let s=pC,c=u.k*rw;t.setLight(7,[s[0],s[1]-.05,s[2]],[c,.66*c,.34*c],14,.45),r.value=iw.verre*a,t.setLight(3,[.2,4.4,-26.5],[.9*a,.52*a,.25*a],-13),hC.slice(0,3).forEach(([e,n],r)=>{let i=a*(r?iw.sol:iw.eau);t.setLight(4+r,[e[0],e[1]+.02,e[2]],n.map(e=>e*i),r?-3:-4.5)})},tour:[{name:`Entrée, plein soleil`,hour:19.4,from:[1,0,1.75],to:[-1,0,.6],yaw:[.5,-.5],pitch:-.08},{name:`Arcades`,from:[2,0,-1.6],to:[6.6,0,-2],yaw:[-.7,-1.6],pitch:-.04},{name:`Fond du bassin, flaques`,from:[-1.2,-1.3,-6],to:[-1,-1.3,-11],yaw:[.8,-.3],pitch:-.35},{name:`Eau du grand bain`,from:[6.4,0,-30],to:[-6,0,-30.4],yaw:[2.7,3.8],pitch:-.22},{name:`Nuit, lune et lanterne`,hour:23,from:[1.6,0,2.4],to:[-3,0,1.2],yaw:[.1,-.4],pitch:-.12},{name:`Nuit, lampe torche`,flashlight:!0,from:[11.3,0,-22],to:[11,0,-30],yaw:[-.6,.5],pitch:-.08}]}},cw={de:[.3,1.7,-6],vers:[.1,4.7,-34],champ:38},lw={position:[.2,0,-1.55],champ:62},uw=2.1,dw=3.2,fw=22.4,pw=45,mw=520,hw=3500,gw=[[5,.8],[8,1],[16.5,1],[17.5,.68],[19,.68],[19.7,1],[20.7,1],[21.6,.5],[24,.5]],_w=[[5,0],[20.5,0],[21.6,-.45],[24,-.45]],vw=(e,t)=>{let n=Math.max(1,e.findIndex(([e])=>e>=t)),[r,i]=e[n-1],[a,o]=e[n];return i+(o-i)*Math.max(0,Math.min(1,(t-r)/(a-r)))},yw=e=>e*e*e*(e*(6*e-15)+10);async function bw(e){let t=e=>new URL(e,import.meta.url).href,n=new J,r=new J,i=new J,a=new J,o,s=-1,c=!1,l=!1,u=null,d=0,f=!1,p=!1,m=``,h=()=>2*Math.atan(Math.tan(cw.champ*Math.PI/360)*Math.min(1,16/9/o.camera.aspect))*180/Math.PI,g=()=>{let{pos:e,yaw:t}=o.player,n=1/0,r=0;for(let{position:[i,,a],allumee:s}of o.level.lanternes){let o=Math.hypot(i-e.x,a-e.z);s||o>n||(n=o,r=(t-Math.atan2(e.x-i,e.z-a))*180/Math.PI)}return n<1/0?{angle:Math.round((r%360+540)%360)-180,distance:Math.round(n)}:null},_=()=>{let{pos:e,yaw:t}=o.player,n=-1,r=uw;return o.level.lanternes.forEach(({position:[i,a,o]},s)=>{let c=i-e.x,l=o-e.z,u=Math.hypot(c,l,(a-e.y)*1.4),d=u<.7||(-Math.sin(t)*c-Math.cos(t)*l)/Math.max(u,.01)>.15;u<r&&d&&(r=u,n=s)}),n},v=()=>{let e=_();if(e<0)return;let t=o.level.lanternes[e];t.allumee=!t.allumee,o.sound.click(),o.refresh()},y=(t=!1)=>{let{lanternes:n}=o.level,r=_(),i={allumees:n.filter(e=>e.allumee).length,total:n.length,proche:r<0?null:{allumee:!!n[r].allumee},heure:o.hour,lampe:o.flashlight.lit,cap:g(),fini:d>0},a=JSON.stringify({...i,heure:Math.round(i.heure*60)});(a!==m||t)&&(m=a,e.etat?.(i))},b=async()=>{if(p)return;p=!0,e.photo?.({etape:`pose`});let{settings:t,quality:n}=o,r={...t},i=n.auto,{clientWidth:a,clientHeight:s}=e.canvas,c=Math.max(3840/a,2160/s),l=o.probes,u=l?.settle,d=performance.now()+hw;n.auto=!1,Object.assign(t,{scale:1,reflections:!0,air:!0,grain:0}),l&&u&&(l.settle=(...e)=>{u.apply(l,e),performance.now()>d&&(l.calm=1e3)});try{e.photo?.({etape:`prete`,image:await o.photograph(Math.round(a*c),Math.round(s*c),24)})}finally{l&&(delete l.settle,l.calm=l.quiet),Object.assign(t,r),n.auto=i,p=!1}},x=e=>{if(s>=0){s=Math.min(1,s+e/dw);let t=yw(s),{player:c,camera:l}=o;c.keys.clear(),c.pos.set(...lw.position),c.setLook(0,.02),i.set(c.pos.x,c.pos.y+c.eye,c.pos.z),n.set(...cw.de).lerp(i,t),a.set(i.x,i.y+.6,i.z-30),r.set(...cw.vers).lerp(a,t),o.freeView={from:n.toArray(),to:r.toArray()},l.fov=h()+(lw.champ-h())*t,s===1&&(s=-1,o.freeView=null)}l||(o.camera.fov=h());let t=o.hour;if(o.settings.mist=vw(gw,t),o.settings.exposure=vw(_w,t),u!==null){let e=u-t;Math.abs(e)<.004?(u=null,o.timeScale=0):o.timeScale=Math.sign(e)*Math.max(Math.abs(e)/.3,.12)*3600}else c&&t>=18.5&&t<fw?o.timeScale=f?mw:pw:o.timeScale=0;let{lanternes:p,projecteur:m}=o.level;c&&!d&&p.every(e=>e.allumee&&e.k>.9)&&(d=.001),d>0&&d<1.4&&(d+=e)>=1.4&&(m.allume=!0,f=!0,o.refresh()),c&&y()};return o=await a9(e=>sw(t(`piscine/`))(e),{canvas:e.canvas,assets:t(`photoreal/`),textures:e.modeste?`light`:`progressive`,quality:`auto`,rays:e.essai?48:e.modeste?96:void 0,test:e.essai,settings:{lens:0,blur:.6},onProgress:e.progres,onLost:e.perdu,onFrame:x,onKey:e=>{s>=0||(e===`KeyE`&&v(),e===`KeyP`&&b())},onPlayingChange:t=>{if(c=t,t&&!l){l=!0,s=0;for(let e of o.level.lanternes)e.allumee=!1;o.level.projecteur.allume=!1,o.refresh()}t||(o.timeScale=0),y(!0),e.jeu?.(t)}}),o.image.m.vol.uniforms.uBr.value.w=.14,o.hour=e.heure,o.player.pos.set(...lw.position),o.player.setLook(0,.02),o.freeView={from:cw.de,to:cw.vers},o.camera.fov=h(),e.canvas.addEventListener(`pointerdown`,e=>{c&&s<0&&e.button===0&&v()}),e.canvas.addEventListener(`wheel`,e=>{if(!c)return;e.preventDefault();let t=(u??o.hour)+Math.max(-1,Math.min(1,e.deltaY/100))*.25;f=!1,u=Math.max(5,Math.min(23.2,t))},{passive:!1}),e.essai||o.start(),{engine:o,mesurer:()=>o.measure(),entrer:()=>o.controls.enter(),soleil:e=>{f=!1,u=e},get heure(){return o.hour},pause:e=>o.paused=e,photographier:b,fermer:()=>o.dispose(),suivre:x,agir:v}}export{cw as CADRE,bw as ouvrir,vw as suivant};