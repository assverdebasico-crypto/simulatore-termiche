var Eu=0,bc=1,Au=2;var Yn=1,Ru=2,Ds=3,Cn=0,Qe=1,li=2,Zn=0,Ns=1,Sc=2,wc=3,Tc=4,Cu=5;var Kn=100,Pu=101,Lu=102,Iu=103,Du=104,Nu=200,Fu=201,Uu=202,Ou=203,Ec=204,Ac=205,Bu=206,ku=207,zu=208,Hu=209,Vu=210,Gu=211,Wu=212,Xu=213,qu=214,Ua=0,Oa=1,Ba=2,bs=3,ka=4,za=5,Ha=6,Va=7,Rc=0,$u=1,Yu=2,qi=0,Cc=1,Pc=2,Lc=3,Or=4,Ic=5,Dc=6,Nc=7;var Fc=300,Jn=301,Fs=302,mo=303,go=304,_n=1e3,di=1001,Ga=1002,Ye=1003,Zu=1004;var Br=1005;var xe=1006,xo=1007;var Ze=1008;var Ue=1009,Uc=1010,Oc=1011,Us=1012,vo=1013,Ui=1014,Ai=1015,Oi=1016,yo=1017,_o=1018,jn=1020,Bc=35902,kc=35899,zc=1021,Hc=1022,ke=1023,nn=1026,hn=1027,Pn=1028,Mo=1029,Ln=1030,bo=1031;var So=1033,kr=33776,zr=33777,Hr=33778,Vr=33779,wo=35840,To=35841,Eo=35842,Ao=35843,Ro=36196,Co=37492,Po=37496,Lo=37488,Io=37489,Gr=37490,Do=37491,No=37808,Fo=37809,Uo=37810,Oo=37811,Bo=37812,ko=37813,zo=37814,Ho=37815,Vo=37816,Go=37817,Wo=37818,Xo=37819,qo=37820,$o=37821,Yo=36492,Zo=36494,Ko=36495,Jo=36283,jo=36284,Wr=36285,Qo=36286;var lr=2300,Wa=2301,Da=2302,dc=2303,fc=2400,pc=2401,mc=2402;var Ku=3200;var tl=0,Ju=1,un="",Je="srgb",cr="srgb-linear",hr="linear",he="srgb";var Na=7680;var ju=519,Qu=512,td=513,ed=514,Vc=515,id=516,nd=517,Gc=518,Wc=519,sd=35044,el=35048;var Xc="300 es",Ti=2e3,Ss=2001;function $f(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Yf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ws(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function rd(){let s=ws("canvas");return s.style.display="block",s}var $h={},Ts=null;function qc(...s){let t="THREE."+s.shift();Ts?Ts("log",t,...s):console.log(t,...s)}function ad(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ot(...s){s=ad(s);let t="THREE."+s.shift();if(Ts)Ts("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Gt(...s){s=ad(s);let t="THREE."+s.shift();if(Ts)Ts("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function or(...s){let t=s.join(" ");t in $h||($h[t]=!0,Ot(...s))}function od(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var ld={[Ua]:Ua,[Ba]:Ha,[ka]:ka,[bs]:za,[Oa]:Oa,[Ha]:Ba,[Va]:Va,[za]:bs},Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gl=Math.PI/180,Xa=180/Math.PI;function Xr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(si[s&255]+si[s>>8&255]+si[s>>16&255]+si[s>>24&255]+"-"+si[t&255]+si[t>>8&255]+"-"+si[t>>16&15|64]+si[t>>24&255]+"-"+si[e&63|128]+si[e>>8&255]+"-"+si[e>>16&255]+si[e>>24&255]+si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]).toLowerCase()}function ie(s,t,e){return Math.max(t,Math.min(e,s))}function Zf(s,t){return(s%t+t)%t}function Wl(s,t,e){return(1-e)*s+e*t}function cd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function $c(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kf(s,t){if(t.constructor===Float32Array)return s;let e=$c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Jf(s,t){if(t.constructor===Float32Array)return s;let e=$c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var jc=class jc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};jc.prototype.isVector2=!0;var qt=jc,pi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],p=r[a+1],f=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==p||h!==f){let m=l*d+c*p+h*f+u*v;m<0&&(d=-d,p=-p,f=-f,v=-v,m=-m);let g=1-o;if(m<.9995){let x=Math.acos(m),M=Math.sin(x);g=Math.sin(g*x)/M,o=Math.sin(o*x)/M,l=l*g+d*o,c=c*g+p*o,h=h*g+f*o,u=u*g+v*o}else{l=l*g+d*o,c=c*g+p*o,h=h*g+f*o,u=u*g+v*o;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],p=r[a+2],f=r[a+3];return t[e]=o*f+h*u+l*p-c*d,t[e+1]=l*f+h*d+c*u-o*p,t[e+2]=c*f+h*p+o*d-l*u,t[e+3]=h*f-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),p=l(n/2),f=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Qc=class Qc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Xl.copy(this).projectOnVector(t),this.sub(Xl)}reflect(t){return this.sub(Xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Qc.prototype.isVector3=!0;var O=Qc,Xl=new O,Yh=new pi,th=class th{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],f=i[8],v=n[0],m=n[3],g=n[6],x=n[1],M=n[4],_=n[7],b=n[2],w=n[5],y=n[8];return r[0]=a*v+o*x+l*b,r[3]=a*m+o*M+l*w,r[6]=a*g+o*_+l*y,r[1]=c*v+h*x+u*b,r[4]=c*m+h*M+u*w,r[7]=c*g+h*_+u*y,r[2]=d*v+p*x+f*b,r[5]=d*m+p*M+f*w,r[8]=d*g+p*_+f*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,f=e*u+i*d+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return t[0]=u*v,t[1]=(n*c-h*i)*v,t[2]=(o*i-n*a)*v,t[3]=d*v,t[4]=(h*e-n*l)*v,t[5]=(n*r-o*e)*v,t[6]=p*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ql.makeScale(t,e)),this}rotate(t){return or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ql.makeRotation(-t)),this}translate(t,e){return or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};th.prototype.isMatrix3=!0;var Wt=th,ql=new Wt,Zh=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kh=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jf(){let s={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===he&&(n.r=en(n.r),n.g=en(n.g),n.b=en(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===he&&(n.r=Ms(n.r),n.g=Ms(n.g),n.b=Ms(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===un?hr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[cr]:{primaries:t,whitePoint:i,transfer:hr,toXYZ:Zh,fromXYZ:Kh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:i,transfer:he,toXYZ:Zh,fromXYZ:Kh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),s}var ee=jf();function en(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ms(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var as,qa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{as===void 0&&(as=ws("canvas")),as.width=t.width,as.height=t.height;let n=as.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=as}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ws("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=en(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(en(e[i]/255)*255):e[i]=en(e[i]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qf=0,Es=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Xr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push($l(n[a].image)):r.push($l(n[a]))}else r=$l(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function $l(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?qa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var tp=0,Yl=new O,ai=class s extends Gi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=di,n=di,r=xe,a=Ze,o=ke,l=Ue,c=s.DEFAULT_ANISOTROPY,h=un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Xr(),this.name="",this.source=new Es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yl).x}get height(){return this.source.getSize(Yl).y}get depth(){return this.source.getSize(Yl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _n:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _n:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=Fc;ai.DEFAULT_ANISOTROPY=1;var eh=class eh{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(p+1)/2,b=(g+1)/2,w=(h+d)/4,y=(u+v)/4,T=(f+m)/4;return M>_&&M>b?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=w/i,r=y/i):_>b?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=w/n,r=T/n):b<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(b),i=y/r,n=T/r),this.set(i,n,r,e),this}let x=Math.sqrt((m-f)*(m-f)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};eh.prototype.isVector4=!0;var ve=eh,$a=class extends Gi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new ai({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Es(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends $a{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ur=class extends ai{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ya=class extends ai{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var po=class po{constructor(t,e,i,n,r,a,o,l,c,h,u,d,p,f,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,p,f,v,m)}set(t,e,i,n,r,a,o,l,c,h,u,d,p,f,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new po().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),a=1/os.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,f=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+f*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=f+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,f=c*h,v=c*u;e[0]=d+v*o,e[4]=f*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-f,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,f=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,f=o*h,v=o*u;e[0]=l*h,e[4]=f*c-p,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=p*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,f=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=f*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+f,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,p=a*c,f=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=p*u-f,e[2]=f*u-p,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ep,t,ip)}lookAt(t,e,i){let n=this.elements;return gi.subVectors(t,e),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),pn.crossVectors(i,gi),pn.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),pn.crossVectors(i,gi)),pn.normalize(),la.crossVectors(gi,pn),n[0]=pn.x,n[4]=la.x,n[8]=gi.x,n[1]=pn.y,n[5]=la.y,n[9]=gi.y,n[2]=pn.z,n[6]=la.z,n[10]=gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],f=i[2],v=i[6],m=i[10],g=i[14],x=i[3],M=i[7],_=i[11],b=i[15],w=n[0],y=n[4],T=n[8],P=n[12],R=n[1],N=n[5],F=n[9],k=n[13],C=n[2],z=n[6],V=n[10],G=n[14],Z=n[3],H=n[7],q=n[11],et=n[15];return r[0]=a*w+o*R+l*C+c*Z,r[4]=a*y+o*N+l*z+c*H,r[8]=a*T+o*F+l*V+c*q,r[12]=a*P+o*k+l*G+c*et,r[1]=h*w+u*R+d*C+p*Z,r[5]=h*y+u*N+d*z+p*H,r[9]=h*T+u*F+d*V+p*q,r[13]=h*P+u*k+d*G+p*et,r[2]=f*w+v*R+m*C+g*Z,r[6]=f*y+v*N+m*z+g*H,r[10]=f*T+v*F+m*V+g*q,r[14]=f*P+v*k+m*G+g*et,r[3]=x*w+M*R+_*C+b*Z,r[7]=x*y+M*N+_*z+b*H,r[11]=x*T+M*F+_*V+b*q,r[15]=x*P+M*k+_*G+b*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],f=t[3],v=t[7],m=t[11],g=t[15],x=l*p-c*d,M=o*p-c*u,_=o*d-l*u,b=a*p-c*h,w=a*d-l*h,y=a*u-o*h;return e*(v*x-m*M+g*_)-i*(f*x-m*b+g*w)+n*(f*M-v*b+g*y)-r*(f*_-v*w+m*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],f=t[12],v=t[13],m=t[14],g=t[15],x=e*o-i*a,M=e*l-n*a,_=e*c-r*a,b=i*l-n*o,w=i*c-r*o,y=n*c-r*l,T=h*v-u*f,P=h*m-d*f,R=h*g-p*f,N=u*m-d*v,F=u*g-p*v,k=d*g-p*m,C=x*k-M*F+_*N+b*R-w*P+y*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/C;return t[0]=(o*k-l*F+c*N)*z,t[1]=(n*F-i*k-r*N)*z,t[2]=(v*y-m*w+g*b)*z,t[3]=(d*w-u*y-p*b)*z,t[4]=(l*R-a*k-c*P)*z,t[5]=(e*k-n*R+r*P)*z,t[6]=(m*_-f*y-g*M)*z,t[7]=(h*y-d*_+p*M)*z,t[8]=(a*F-o*R+c*T)*z,t[9]=(i*R-e*F-r*T)*z,t[10]=(f*w-v*_+g*x)*z,t[11]=(u*_-h*w-p*x)*z,t[12]=(o*P-a*N-l*T)*z,t[13]=(e*N-i*P+n*T)*z,t[14]=(v*M-f*b-m*x)*z,t[15]=(h*b-u*M+d*x)*z,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,f=r*u,v=a*h,m=a*u,g=o*u,x=l*c,M=l*h,_=l*u,b=i.x,w=i.y,y=i.z;return n[0]=(1-(v+g))*b,n[1]=(p+_)*b,n[2]=(f-M)*b,n[3]=0,n[4]=(p-_)*w,n[5]=(1-(d+g))*w,n[6]=(m+x)*w,n[7]=0,n[8]=(f+M)*y,n[9]=(m-x)*y,n[10]=(1-(d+v))*y,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=os.set(n[0],n[1],n[2]).length(),o=os.set(n[4],n[5],n[6]).length(),l=os.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Ii.copy(this);let c=1/a,h=1/o,u=1/l;return Ii.elements[0]*=c,Ii.elements[1]*=c,Ii.elements[2]*=c,Ii.elements[4]*=h,Ii.elements[5]*=h,Ii.elements[6]*=h,Ii.elements[8]*=u,Ii.elements[9]*=u,Ii.elements[10]*=u,e.setFromRotationMatrix(Ii),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Ti,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),p=(i+n)/(i-n),f,v;if(l)f=r/(a-r),v=a*r/(a-r);else if(o===Ti)f=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ss)f=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Ti,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),p=-(i+n)/(i-n),f,v;if(l)f=1/(a-r),v=a/(a-r);else if(o===Ti)f=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ss)f=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};po.prototype.isMatrix4=!0;var ue=po,os=new O,Ii=new ue,ep=new O(0,0,0),ip=new O(1,1,1),pn=new O,la=new O,gi=new O,Jh=new ue,jh=new pi,sn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jh.setFromEuler(this),this.setFromQuaternion(jh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},np=0,Qh=new O,ls=new pi,Ki=new ue,ca=new O,Qs=new O,sp=new O,rp=new pi,tu=new O(1,0,0),eu=new O(0,1,0),iu=new O(0,0,1),nu={type:"added"},ap={type:"removed"},cs={type:"childadded",child:null},Zl={type:"childremoved",child:null},je=class s extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new O,e=new sn,i=new pi,n=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ue},normalMatrix:{value:new Wt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(tu,t)}rotateY(t){return this.rotateOnAxis(eu,t)}rotateZ(t){return this.rotateOnAxis(iu,t)}translateOnAxis(t,e){return Qh.copy(t).applyQuaternion(this.quaternion),this.position.add(Qh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tu,t)}translateY(t){return this.translateOnAxis(eu,t)}translateZ(t){return this.translateOnAxis(iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ca.copy(t):ca.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Qs,ca,this.up):Ki.lookAt(ca,Qs,this.up),this.quaternion.setFromRotationMatrix(Ki),n&&(Ki.extractRotation(n.matrixWorld),ls.setFromRotationMatrix(Ki),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nu),cs.child=t,this.dispatchEvent(cs),cs.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ap),Zl.child=t,this.dispatchEvent(Zl),Zl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nu),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};je.DEFAULT_UP=new O(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Re=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},op={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(op)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},ha={h:0,s:0,l:0};function Kl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ee.workingColorSpace){if(t=Zf(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Kl(a,r,t+1/3),this.g=Kl(a,r,t),this.b=Kl(a,r,t-1/3)}return ee.colorSpaceToWorking(this,n),this}setStyle(t,e=Je){function i(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let i=hd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=en(t.r),this.g=en(t.g),this.b=en(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return ee.workingToColorSpace(ri.copy(this),t),Math.round(ie(ri.r*255,0,255))*65536+Math.round(ie(ri.g*255,0,255))*256+Math.round(ie(ri.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(ri.copy(this),e);let i=ri.r,n=ri.g,r=ri.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(ri.copy(this),e),t.r=ri.r,t.g=ri.g,t.b=ri.b,t}getStyle(t=Je){ee.workingToColorSpace(ri.copy(this),t);let e=ri.r,i=ri.g,n=ri.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(mn),this.setHSL(mn.h+t,mn.s+e,mn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(mn),t.getHSL(ha);let i=Wl(mn.h,ha.h,e),n=Wl(mn.s,ha.s,e),r=Wl(mn.l,ha.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ri=new Bt;Bt.NAMES=hd;var fr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qn=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Di=new O,Ji=new O,Jl=new O,ji=new O,hs=new O,us=new O,su=new O,jl=new O,Ql=new O,tc=new O,ec=new ve,ic=new ve,nc=new ve,yn=class s{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Di.subVectors(t,e),n.cross(Di);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Di.subVectors(n,e),Ji.subVectors(i,e),Jl.subVectors(t,e);let a=Di.dot(Di),o=Di.dot(Ji),l=Di.dot(Jl),c=Ji.dot(Ji),h=Ji.dot(Jl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return r.set(1-p-f,f,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(a,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return ec.setScalar(0),ic.setScalar(0),nc.setScalar(0),ec.fromBufferAttribute(t,e),ic.fromBufferAttribute(t,i),nc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(ec,r.x),a.addScaledVector(ic,r.y),a.addScaledVector(nc,r.z),a}static isFrontFacing(t,e,i,n){return Di.subVectors(i,e),Ji.subVectors(t,e),Di.cross(Ji).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),Di.cross(Ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;hs.subVectors(n,i),us.subVectors(r,i),jl.subVectors(t,i);let l=hs.dot(jl),c=us.dot(jl);if(l<=0&&c<=0)return e.copy(i);Ql.subVectors(t,n);let h=hs.dot(Ql),u=us.dot(Ql);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(hs,a);tc.subVectors(t,r);let p=hs.dot(tc),f=us.dot(tc);if(f>=0&&p<=f)return e.copy(r);let v=p*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(us,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return su.subVectors(r,n),o=(u-h)/(u-h+(p-f)),e.copy(n).addScaledVector(su,o);let g=1/(m+v+d);return a=v*g,o=d*g,e.copy(i).addScaledVector(hs,a).addScaledVector(us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wi=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ni):Ni.fromBufferAttribute(r,a),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ua.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ua.copy(i.boundingBox)),ua.applyMatrix4(t.matrixWorld),this.union(ua)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tr),da.subVectors(this.max,tr),ds.subVectors(t.a,tr),fs.subVectors(t.b,tr),ps.subVectors(t.c,tr),gn.subVectors(fs,ds),xn.subVectors(ps,fs),Vn.subVectors(ds,ps);let e=[0,-gn.z,gn.y,0,-xn.z,xn.y,0,-Vn.z,Vn.y,gn.z,0,-gn.x,xn.z,0,-xn.x,Vn.z,0,-Vn.x,-gn.y,gn.x,0,-xn.y,xn.x,0,-Vn.y,Vn.x,0];return!sc(e,ds,fs,ps,da)||(e=[1,0,0,0,1,0,0,0,1],!sc(e,ds,fs,ps,da))?!1:(fa.crossVectors(gn,xn),e=[fa.x,fa.y,fa.z],sc(e,ds,fs,ps,da))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qi=[new O,new O,new O,new O,new O,new O,new O,new O],Ni=new O,ua=new Wi,ds=new O,fs=new O,ps=new O,gn=new O,xn=new O,Vn=new O,tr=new O,da=new O,fa=new O,Gn=new O;function sc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Gn.fromArray(s,r);let o=n.x*Math.abs(Gn.x)+n.y*Math.abs(Gn.y)+n.z*Math.abs(Gn.z),l=t.dot(Gn),c=e.dot(Gn),h=i.dot(Gn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Fe=new O,pa=new qt,lp=0,ge=class extends Gi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=sd,this.updateRanges=[],this.gpuType=Ai,this.version=0,this._normalizationScale=t!==void 0?$c(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jf(t,this.array)}};var pr=class extends ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var mr=class extends ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var $t=class extends ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},cp=new Wi,er=new O,rc=new O,rn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):cp.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;er.subVectors(t,this.center);let e=er.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(er,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(er.copy(t.center).add(rc)),this.expandByPoint(er.copy(t.center).sub(rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hp=0,wi=new ue,ac=new je,ms=new O,xi=new Wi,ir=new Wi,$e=new O,ce=class s extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($f(t)?mr:pr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Wt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wi.makeRotationFromQuaternion(t),this.applyMatrix4(wi),this}rotateX(t){return wi.makeRotationX(t),this.applyMatrix4(wi),this}rotateY(t){return wi.makeRotationY(t),this.applyMatrix4(wi),this}rotateZ(t){return wi.makeRotationZ(t),this.applyMatrix4(wi),this}translate(t,e,i){return wi.makeTranslation(t,e,i),this.applyMatrix4(wi),this}scale(t,e,i){return wi.makeScale(t,e,i),this.applyMatrix4(wi),this}lookAt(t){return ac.lookAt(t),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];xi.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(xi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ir.setFromBufferAttribute(o),this.morphTargetsRelative?($e.addVectors(xi.min,ir.min),xi.expandByPoint($e),$e.addVectors(xi.max,ir.max),xi.expandByPoint($e)):(xi.expandByPoint(ir.min),xi.expandByPoint(ir.max))}xi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)$e.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared($e));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)$e.fromBufferAttribute(o,c),l&&(ms.fromBufferAttribute(t,c),$e.add(ms)),n=Math.max(n,i.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ge(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new O,l[P]=new O;let h=new O,u=new O,d=new O,p=new qt,f=new qt,v=new qt,m=new O,g=new O;function x(P,R,N){c[P]=c[R]=c[N]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,N),p.fromBufferAttribute(r,P),f.fromBufferAttribute(r,R),v.fromBufferAttribute(r,N),u.sub(h),d.sub(h),f.sub(p),v.sub(p);let F=1/(f.x*v.y-v.x*f.y);isFinite(F)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-f.y).multiplyScalar(F),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-v.x).multiplyScalar(F),o[P].add(m),o[R].add(m),o[N].add(m),l[P].add(g),l[R].add(g),l[N].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,R=M.length;P<R;++P){let N=M[P],F=N.start,k=N.count;for(let C=F,z=F+k;C<z;C+=3)x(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let _=new O,b=new O,w=new O,y=new O;function T(P){w.fromBufferAttribute(n,P),y.copy(w);let R=o[P];_.copy(R),_.sub(w.multiplyScalar(w.dot(R))).normalize(),b.crossVectors(y,R);let F=b.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,F)}for(let P=0,R=i.count;P<R;++P)c[P]&&T(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,f),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let g=0;g<h;g++)d[f++]=c[p++]}return new ge(d,h,u)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oc=new O,up=new O,dp=new Wt,Fi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=oc.subVectors(i,e).cross(up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(oc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||dp.getNormalMatrix(t),n=this.coplanarPoint(oc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},fp=0,an=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Xr(),this.name="",this.type="Material",this.blending=Ns,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ec,this.blendDst=Ac,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Na,this.stencilZFail=Na,this.stencilZPass=Na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Fi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var tn=new O,lc=new O,ma=new O,ga=new O,gr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(tn.copy(this.origin).addScaledVector(this.direction,e),tn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){lc.copy(t).add(e).multiplyScalar(.5),ma.copy(e).sub(t).normalize(),ga.copy(this.origin).sub(lc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ma),o=ga.dot(this.direction),l=-ga.dot(ma),c=ga.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=r*h,u>=0)if(d>=-f)if(d<=f){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(lc).addScaledVector(ma,d),p}intersectSphere(t,e){if(t.radius<0)return null;tn.subVectors(t.center,this.origin);let i=tn.dot(this.direction),n=tn.dot(tn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,tn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,f=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=i.x-a.x,x=i.y-a.y,M=i.z-a.z,_=Math.abs(l),b=Math.abs(c),w=Math.abs(h),y,T,P,R,N,F,k,C,z,V,G,Z;if(_>=b&&_>=w?(P=l,F=u,z=f,Z=g,l>=0?(y=c,T=h,R=d,N=p,k=v,C=m,V=x,G=M):(y=h,T=c,R=p,N=d,k=m,C=v,V=M,G=x)):b>=w?(P=c,F=d,z=v,Z=x,c>=0?(y=h,T=l,R=p,N=u,k=m,C=f,V=M,G=g):(y=l,T=h,R=u,N=p,k=f,C=m,V=g,G=M)):(P=h,F=p,z=m,Z=M,h>=0?(y=l,T=c,R=u,N=d,k=f,C=v,V=g,G=x):(y=c,T=l,R=d,N=u,k=v,C=f,V=x,G=g)),P===0)return null;let H=y/P,q=T/P,et=1/P,lt=R-H*F,It=N-q*F,W=k-H*z,L=C-q*z,vt=V-H*Z,Tt=G-q*Z,ct=vt*L-Tt*W,K=lt*Tt-It*vt,St=W*It-L*lt;if(n){if(ct<0||K<0||St<0)return null}else if((ct<0||K<0||St<0)&&(ct>0||K>0||St>0))return null;let At=ct+K+St;if(At===0)return null;let kt=et*(ct*F+K*z+St*Z);return(At>0?kt<0:kt>0)?null:this.at(kt/At,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mn=class extends an{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ru=new ue,Wn=new gr,xa=new rn,au=new O,va=new O,ya=new O,_a=new O,cc=new O,Ma=new O,ou=new O,ba=new O,Zt=class extends je{constructor(t=new ce,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){Ma.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(cc.fromBufferAttribute(u,t),a?Ma.addScaledVector(cc,h):Ma.addScaledVector(cc.sub(e),h))}e.add(Ma)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(r),Wn.copy(t.ray).recast(t.near),!(xa.containsPoint(Wn.origin)===!1&&(Wn.intersectSphere(xa,au)===null||Wn.origin.distanceToSquared(au)>(t.far-t.near)**2))&&(ru.copy(r).invert(),Wn.copy(t.ray).applyMatrix4(ru),!(i.boundingBox!==null&&Wn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Wn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let m=d[f],g=a[m.materialIndex],x=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=x,b=M;_<b;_+=3){let w=o.getX(_),y=o.getX(_+1),T=o.getX(_+2);n=Sa(this,g,t,i,c,h,u,w,y,T),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let f=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=f,g=v;m<g;m+=3){let x=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);n=Sa(this,a,t,i,c,h,u,x,M,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let m=d[f],g=a[m.materialIndex],x=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=x,b=M;_<b;_+=3){let w=_,y=_+1,T=_+2;n=Sa(this,g,t,i,c,h,u,w,y,T),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let f=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=f,g=v;m<g;m+=3){let x=m,M=m+1,_=m+2;n=Sa(this,a,t,i,c,h,u,x,M,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function pp(s,t,e,i,n,r,a,o){let l;if(t.side===Qe?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Cn,o),l===null)return null;ba.copy(o),ba.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ba);return c<e.near||c>e.far?null:{distance:c,point:ba.clone(),object:s}}function Sa(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,va),s.getVertexPosition(l,ya),s.getVertexPosition(c,_a);let h=pp(s,t,e,i,va,ya,_a,ou);if(h){let u=new O;yn.getBarycoord(ou,va,ya,_a,u),n&&(h.uv=yn.getInterpolatedAttribute(n,o,l,c,u,new qt)),r&&(h.uv1=yn.getInterpolatedAttribute(r,o,l,c,u,new qt)),a&&(h.normal=yn.getInterpolatedAttribute(a,o,l,c,u,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new O,materialIndex:0};yn.getNormal(va,ya,_a,d.normal),h.face=d,h.barycoord=u}return h}var oi=class extends ai{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Ye,h=Ye,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class extends ge{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gs=new ue,lu=new ue,wa=[],cu=new Wi,mp=new ue,nr=new Zt,sr=new rn,xr=class extends Zt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,mp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,gs),cu.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(cu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,gs),sr.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sr.copy(this.boundingSphere),sr.applyMatrix4(i),t.ray.intersectsSphere(sr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,gs),lu.multiplyMatrices(i,gs),nr.matrixWorld=lu,nr.raycast(t,wa);for(let a=0,o=wa.length;a<o;a++){let l=wa[a];l.instanceId=r,l.object=this,e.push(l)}wa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new oi(new Float32Array(n*this.count),n,this.count,Pn,Ai));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xn=new rn,gp=new qt(.5,.5),Ta=new O,Sn=class{constructor(t=new Fi,e=new Fi,i=new Fi,n=new Fi,r=new Fi,a=new Fi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ti,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],f=r[8],v=r[9],m=r[10],g=r[11],x=r[12],M=r[13],_=r[14],b=r[15];if(n[0].setComponents(c-a,p-h,g-f,b-x).normalize(),n[1].setComponents(c+a,p+h,g+f,b+x).normalize(),n[2].setComponents(c+o,p+u,g+v,b+M).normalize(),n[3].setComponents(c-o,p-u,g-v,b-M).normalize(),i)n[4].setComponents(l,d,m,_).normalize(),n[5].setComponents(c-l,p-d,g-m,b-_).normalize();else if(n[4].setComponents(c-l,p-d,g-m,b-_).normalize(),e===Ti)n[5].setComponents(c+l,p+d,g+m,b+_).normalize();else if(e===Ss)n[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xn)}intersectsSprite(t){Xn.center.set(0,0,0);let e=gp.distanceTo(t.center);return Xn.radius=.7071067811865476+e,Xn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ta.x=n.normal.x>0?t.max.x:t.min.x,Ta.y=n.normal.y>0?t.max.y:t.min.y,Ta.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hu=new ue,Za=class s{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];hu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Sn),i[n].setFromProjectionMatrix(hu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Sn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ei=class extends an{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ka=new O,Ja=new O,uu=new ue,rr=new gr,Ea=new rn,hc=new O,du=new O,Rs=class extends je{constructor(t=new ce,e=new Ei){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Ka.fromBufferAttribute(e,n-1),Ja.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Ka.distanceTo(Ja);t.setAttribute("lineDistance",new $t(i,1))}else Ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(n),Ea.radius+=r,t.ray.intersectsSphere(Ea)===!1)return;uu.copy(n).invert(),rr.copy(t.ray).applyMatrix4(uu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let v=p,m=f-1;v<m;v+=c){let g=h.getX(v),x=h.getX(v+1),M=Aa(this,t,rr,l,g,x,v);M&&e.push(M)}if(this.isLineLoop){let v=h.getX(f-1),m=h.getX(p),g=Aa(this,t,rr,l,v,m,f-1);g&&e.push(g)}}else{let p=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let v=p,m=f-1;v<m;v+=c){let g=Aa(this,t,rr,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=Aa(this,t,rr,l,f-1,p,f-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Aa(s,t,e,i,n,r,a){let o=s.geometry.attributes.position;if(Ka.fromBufferAttribute(o,n),Ja.fromBufferAttribute(o,r),e.distanceSqToSegment(Ka,Ja,hc,du)>i)return;hc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(hc);if(!(c<t.near||c>t.far))return{distance:c,point:du.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var fu=new O,pu=new O,on=class extends Rs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)fu.fromBufferAttribute(e,n),pu.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+fu.distanceTo(pu);t.setAttribute("lineDistance",new $t(i,1))}else Ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var vr=class extends ai{constructor(t=[],e=Jn,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yr=class extends ai{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ln=class extends ai{constructor(t,e,i=Ui,n,r,a,o=Ye,l=Ye,c,h=nn,u=1){if(h!==nn&&h!==hn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Es(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_r=class extends ln{constructor(t,e=Ui,i=Jn,n,r,a=Ye,o=Ye,l,c=nn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Mr=class extends ai{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xi=class s extends ce{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,i,e,t,a,r,0),f("z","y","x",1,-1,i,e,-t,a,r,1),f("x","z","y",1,1,t,i,e,n,a,2),f("x","z","y",1,-1,t,i,-e,n,a,3),f("x","y","z",1,-1,t,e,i,n,r,4),f("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function f(v,m,g,x,M,_,b,w,y,T,P){let R=_/y,N=b/T,F=_/2,k=b/2,C=w/2,z=y+1,V=T+1,G=0,Z=0,H=new O;for(let q=0;q<V;q++){let et=q*N-k;for(let lt=0;lt<z;lt++){let It=lt*R-F;H[v]=It*x,H[m]=et*M,H[g]=C,c.push(H.x,H.y,H.z),H[v]=0,H[m]=0,H[g]=w>0?1:-1,h.push(H.x,H.y,H.z),u.push(lt/y),u.push(1-q/T),G+=1}}for(let q=0;q<T;q++)for(let et=0;et<y;et++){let lt=d+et+z*q,It=d+et+z*(q+1),W=d+(et+1)+z*(q+1),L=d+(et+1)+z*q;l.push(lt,It,L),l.push(It,W,L),Z+=6}o.addGroup(p,Z,P),p+=Z,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Cs=class s extends ce{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,p=2*u+d,f=i*2+r,v=n+1,m=new O,g=new O;for(let x=0;x<=f;x++){let M=0,_=0,b=0,w=0;if(x<=i){let P=x/i,R=P*Math.PI/2;_=-h-t*Math.cos(R),b=t*Math.sin(R),w=-t*Math.cos(R),M=P*u}else if(x<=i+r){let P=(x-i)/r;_=-h+P*e,b=t,w=0,M=u+P*d}else{let P=(x-i-r)/i,R=P*Math.PI/2;_=h+t*Math.sin(R),b=t*Math.cos(R),w=t*Math.sin(R),M=u+d+P*u}let y=Math.max(0,Math.min(1,M/p)),T=0;x===0?T=.5/n:x===f&&(T=-.5/n);for(let P=0;P<=n;P++){let R=P/n,N=R*Math.PI*2,F=Math.sin(N),k=Math.cos(N);g.x=-b*k,g.y=_,g.z=b*F,o.push(g.x,g.y,g.z),m.set(-b*k,w,b*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+T,y)}if(x>0){let P=(x-1)*v;for(let R=0;R<n;R++){let N=P+R,F=P+R+1,k=x*v+R,C=x*v+R+1;a.push(N,F,k),a.push(F,C,k)}}}this.setIndex(a),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},br=class s extends ce{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,h=new qt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=i+u/e*n;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wn=class s extends ce{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,v=[],m=i/2,g=0;x(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(p,2));function x(){let _=new O,b=new O,w=0,y=(e-t)/i;for(let T=0;T<=r;T++){let P=[],R=T/r,N=R*(e-t)+t;for(let F=0;F<=n;F++){let k=F/n,C=k*l+o,z=Math.sin(C),V=Math.cos(C);b.x=N*z,b.y=-R*i+m,b.z=N*V,u.push(b.x,b.y,b.z),_.set(z,y,V).normalize(),d.push(_.x,_.y,_.z),p.push(k,1-R),P.push(f++)}v.push(P)}for(let T=0;T<n;T++)for(let P=0;P<r;P++){let R=v[P][T],N=v[P+1][T],F=v[P+1][T+1],k=v[P][T+1];(t>0||P!==0)&&(h.push(R,N,k),w+=3),(e>0||P!==r-1)&&(h.push(N,F,k),w+=3)}c.addGroup(g,w,0),g+=w}function M(_){let b=f,w=new qt,y=new O,T=0,P=_===!0?t:e,R=_===!0?1:-1;for(let F=1;F<=n;F++)u.push(0,m*R,0),d.push(0,R,0),p.push(.5,.5),f++;let N=f;for(let F=0;F<=n;F++){let C=F/n*l+o,z=Math.cos(C),V=Math.sin(C);y.x=P*V,y.y=m*R,y.z=P*z,u.push(y.x,y.y,y.z),d.push(0,R,0),w.x=z*.5+.5,w.y=V*.5*R+.5,p.push(w.x,w.y),f++}for(let F=0;F<n;F++){let k=b+F,C=N+F;_===!0?h.push(C,C+1,k):h.push(C+1,C,k),T+=3}c.addGroup(g,T,_===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function xp(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=ud(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=bp(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let d=e;d<n;d+=e){let p=s[d],f=s[d+1];p<o&&(o=p),f<l&&(l=f),p>h&&(h=p),f>u&&(u=f)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Sr(r,a,e,o,l,c,0),a}function ud(s,t,e,i,n){let r;if(n===Dp(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=mu(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=mu(a/i|0,s[a],s[a+1],r);return r&&Ps(r,r.next)&&(Tr(r),r=r.next),r}function $n(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Ps(e,e.next)||Ae(e.prev,e,e.next)===0)){if(Tr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Sr(s,t,e,i,n,r,a){if(!s)return;!a&&r&&Ap(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?yp(s,i,n,r):vp(s)){t.push(l.i,s.i,c.i),Tr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=_p($n(s),t),Sr(s,t,e,i,n,r,2)):a===2&&Mp(s,t,e,i,n,r):Sr($n(s),t,e,i,n,r,1);break}}}function vp(s){let t=s.prev,e=s,i=s.next;if(Ae(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(n,r,a),u=Math.min(o,l,c),d=Math.max(n,r,a),p=Math.max(o,l,c),f=i.next;for(;f!==t;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&ar(n,o,r,l,a,c,f.x,f.y)&&Ae(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function yp(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Ae(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,h=n.y,u=r.y,d=a.y,p=Math.min(o,l,c),f=Math.min(h,u,d),v=Math.max(o,l,c),m=Math.max(h,u,d),g=gc(p,f,t,e,i),x=gc(v,m,t,e,i),M=s.prevZ,_=s.nextZ;for(;M&&M.z>=g&&_&&_.z<=x;){if(M.x>=p&&M.x<=v&&M.y>=f&&M.y<=m&&M!==n&&M!==a&&ar(o,h,l,u,c,d,M.x,M.y)&&Ae(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=p&&_.x<=v&&_.y>=f&&_.y<=m&&_!==n&&_!==a&&ar(o,h,l,u,c,d,_.x,_.y)&&Ae(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=p&&M.x<=v&&M.y>=f&&M.y<=m&&M!==n&&M!==a&&ar(o,h,l,u,c,d,M.x,M.y)&&Ae(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=x;){if(_.x>=p&&_.x<=v&&_.y>=f&&_.y<=m&&_!==n&&_!==a&&ar(o,h,l,u,c,d,_.x,_.y)&&Ae(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function _p(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Ps(i,n)&&fd(i,e,e.next,n)&&wr(i,n)&&wr(n,i)&&(t.push(i.i,e.i,n.i),Tr(e),Tr(e.next),e=s=n),e=e.next}while(e!==s);return $n(e)}function Mp(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Pp(a,o)){let l=pd(a,o);a=$n(a,a.next),l=$n(l,l.next),Sr(a,t,e,i,n,r,0),Sr(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function bp(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=ud(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(Cp(c))}n.sort(Sp);for(let r=0;r<n.length;r++)e=wp(n[r],e);return e}function Sp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function wp(s,t){let e=Tp(s,t);if(!e)return t;let i=pd(e,s);return $n(i,i.next),$n(e,e.next)}function Tp(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(Ps(s,e))return e;do{if(Ps(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&dd(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);wr(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Ep(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Ep(s,t){return Ae(s.prev,s,t.prev)<0&&Ae(t.next,s,s.next)<0}function Ap(s,t,e,i){let n=s;do n.z===0&&(n.z=gc(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,Rp(n)}function Rp(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function gc(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Cp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function dd(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function ar(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&dd(s,t,e,i,n,r,a,o)}function Pp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Lp(s,t)&&(wr(s,t)&&wr(t,s)&&Ip(s,t)&&(Ae(s.prev,s,t.prev)||Ae(s,t.prev,t))||Ps(s,t)&&Ae(s.prev,s,s.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ps(s,t){return s.x===t.x&&s.y===t.y}function fd(s,t,e,i){let n=Ca(Ae(s,t,e)),r=Ca(Ae(s,t,i)),a=Ca(Ae(e,i,s)),o=Ca(Ae(e,i,t));return!!(n!==r&&a!==o||n===0&&Ra(s,e,t)||r===0&&Ra(s,i,t)||a===0&&Ra(e,s,i)||o===0&&Ra(e,t,i))}function Ra(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ca(s){return s>0?1:s<0?-1:0}function Lp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&fd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function wr(s,t){return Ae(s.prev,s,s.next)<0?Ae(s,t,s.next)>=0&&Ae(s,s.prev,t)>=0:Ae(s,t,s.prev)<0||Ae(s,s.next,t)<0}function Ip(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function pd(s,t){let e=xc(s.i,s.x,s.y),i=xc(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function mu(s,t,e,i){let n=xc(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Tr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function xc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dp(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var vc=class{static triangulate(t,e,i=2){return xp(t,e,i)}},Er=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];gu(t),xu(i,t);let a=t.length;e.forEach(gu);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,xu(i,e[l]);let o=vc.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function gu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function xu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var cn=class s extends ce{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,p=[],f=[],v=[],m=[];for(let g=0;g<h;g++){let x=g*d-a;for(let M=0;M<c;M++){let _=M*u-r;f.push(_,-x,0),v.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let M=x+c*g,_=x+c*(g+1),b=x+1+c*(g+1),w=x+1+c*g;p.push(M,_,w),p.push(_,b,w)}this.setIndex(p),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Ar=class s extends ce{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/n,p=new O,f=new qt;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){let g=r+m/i*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/e+1)/2,f.y=(p.y/e+1)/2,h.push(f.x,f.y)}u+=d}for(let v=0;v<n;v++){let m=v*(i+1);for(let g=0;g<i;g++){let x=g+m,M=x,_=x+i+1,b=x+i+2,w=x+1;o.push(M,_,w),o.push(_,b,w)}}this.setIndex(o),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Tn=class s extends ce{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new O,d=new O,p=[],f=[],v=[],m=[];for(let g=0;g<=i;g++){let x=[],M=g/i,_=a+M*o,b=t*Math.cos(_),w=Math.sqrt(t*t-b*b),y=0;g===0&&a===0?y=.5/e:g===i&&l===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let P=T/e,R=n+P*r;u.x=-w*Math.cos(R),u.y=b,u.z=w*Math.sin(R),f.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(P+y,1-M),x.push(c++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<e;x++){let M=h[g][x+1],_=h[g][x],b=h[g+1][x],w=h[g+1][x+1];(g!==0||a>0)&&p.push(M,_,w),(g!==i-1||l<Math.PI)&&p.push(_,b,w)}this.setIndex(p),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Rr=class s extends ce{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new O,p=new O,f=new O;for(let v=0;v<=i;v++){let m=a+v/i*o;for(let g=0;g<=n;g++){let x=g/n*r;p.x=(t+e*Math.cos(m))*Math.cos(x),p.y=(t+e*Math.cos(m))*Math.sin(x),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),f.subVectors(p,d).normalize(),h.push(f.x,f.y,f.z),u.push(g/n),u.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=n;m++){let g=(n+1)*v+m-1,x=(n+1)*(v-1)+m-1,M=(n+1)*(v-1)+m,_=(n+1)*v+m;l.push(g,x,_),l.push(x,M,_)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Qn(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(vu(n))n.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(vu(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ci(s){let t={};for(let e=0;e<s.length;e++){let i=Qn(s[e]);for(let n in i)t[n]=i[n]}return t}function vu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Np(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Yc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var il={clone:Qn,merge:ci},Fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends an{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fp,this.fragmentShader=Up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qn(t.uniforms),this.uniformsGroups=Np(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Bt().setHex(n.value);break;case"v2":this.uniforms[i].value=new qt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new O().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ve().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Wt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ue().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ja=class extends mi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ce=class extends an{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tl,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Qa=class extends an{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},to=class extends an{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Pa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var En=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},eo=class extends En{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fc,endingEnd:fc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case pc:r=t,o=2*e-i;break;case mc:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case pc:a=t,l=2*i-e;break;case mc:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-e)/(n-e),v=f*f,m=v*f,g=-d*m+2*d*v-d*f,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*f+1,M=(-1-p)*m+(1.5+p)*v+.5*f,_=p*m-p*v;for(let b=0;b!==o;++b)r[b]=g*a[h+b]+x*a[c+b]+M*a[l+b]+_*a[u+b];return r}},io=class extends En{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},no=class extends En{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},so=class extends En{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(i-e)/(n-e),v=1-f;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*f;return r}let d=o*2,p=t-1;for(let f=0;f!==o;++f){let v=a[c+f],m=a[l+f],g=p*d+f*2,x=u[g],M=u[g+1],_=t*d+f*2,b=h[_],w=h[_+1],y=Bp(i,e,x,b,n);r[f]=md(y,v,M,w,m)}return r}};function md(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Op(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Bp(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=md(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Op(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var vi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xs(e,this.TimeBufferType),this.values=xs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:xs(t.times,Array),values:xs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Pa(t.settings)&&(i.settings={inTangents:xs(t.settings.inTangents,Array),outTangents:xs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new no(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new so(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case lr:e=this.InterpolantFactoryMethodDiscrete;break;case Wa:e=this.InterpolantFactoryMethodLinear;break;case Da:e=this.InterpolantFactoryMethodSmooth;break;case dc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ot("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Da;case this.InterpolantFactoryMethodBezier:return dc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Pa(this.settings)&&(yu(this.settings.inTangents,t),yu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Pa(this.settings)&&(_u(this.settings.inTangents,t),_u(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Yf(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Da,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let f=0;f!==i;++f){let v=e[u+f];if(v!==e[d+f]||v!==e[p+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Pa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function yu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function _u(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}vi.prototype.ValueTypeName="";vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=Wa;var An=class extends vi{constructor(t,e,i){super(t,e,i)}};An.prototype.ValueTypeName="bool";An.prototype.ValueBufferType=Array;An.prototype.DefaultInterpolation=lr;An.prototype.InterpolantFactoryMethodLinear=void 0;An.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends vi{constructor(t,e,i,n){super(t,e,i,n)}};ro.prototype.ValueTypeName="color";var ao=class extends vi{constructor(t,e,i,n){super(t,e,i,n)}};ao.prototype.ValueTypeName="number";var oo=class extends En{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)pi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Cr=class extends vi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new oo(this.times,this.values,this.getValueSize(),t)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rn=class extends vi{constructor(t,e,i){super(t,e,i)}};Rn.prototype.ValueTypeName="string";Rn.prototype.ValueBufferType=Array;Rn.prototype.DefaultInterpolation=lr;Rn.prototype.InterpolantFactoryMethodLinear=void 0;Rn.prototype.InterpolantFactoryMethodSmooth=void 0;var lo=class extends vi{constructor(t,e,i,n){super(t,e,i,n)}};lo.prototype.ValueTypeName="vector";var Fa={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Mu(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Mu(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Mu(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var co=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gd=new co,Ls=class{constructor(t){this.manager=t!==void 0?t:gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ls.DEFAULT_MATERIAL_NAME="__DEFAULT";var vs=new WeakMap,ho=class extends Ls{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Fa.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=vs.get(a);u===void 0&&(u=[],vs.set(a,u)),u.push({onLoad:e,onError:n})}return a}let o=ws("img");function l(){h(),e&&e(this);let u=vs.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}vs.delete(this),r.manager.itemEnd(t)}function c(u){h(),n&&n(u),Fa.remove(`image:${t}`);let d=vs.get(this)||[];for(let p=0;p<d.length;p++){let f=d[p];f.onError&&f.onError(u)}vs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Fa.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Pr=class extends Ls{constructor(t){super(t)}load(t,e,i,n){let r=new ai,a=new ho(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},Lr=class extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ir=class extends Lr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},uc=new ue,bu=new O,Su=new O,uo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=Ue,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sn,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;bu.setFromMatrixPosition(t.matrixWorld),e.position.copy(bu),Su.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Su),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){uc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(uc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===Ss||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(uc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},La=new O,Ia=new pi,Vi=new O,Dr=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(La,Ia,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Ia,Vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(La,Ia,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Ia,Vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vn=new O,wu=new qt,Tu=new qt,Be=class extends Dr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xa*2*Math.atan(Math.tan(Gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vn.x,vn.y).multiplyScalar(-t/vn.z),vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vn.x,vn.y).multiplyScalar(-t/vn.z)}getViewSize(t,e){return this.getViewBounds(t,wu,Tu),e.subVectors(Tu,wu)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Nr=class extends Dr{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yc=class extends uo{constructor(){super(new Nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fr=class extends Lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new yc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ur=class extends ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ys=-90,_s=1,Is=class extends je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Be(ys,_s,t,e);n.layers=this.layers,this.add(n);let r=new Be(ys,_s,t,e);r.layers=this.layers,this.add(r);let a=new Be(ys,_s,t,e);a.layers=this.layers,this.add(a);let o=new Be(ys,_s,t,e);o.layers=this.layers,this.add(o);let l=new Be(ys,_s,t,e);l.layers=this.layers,this.add(l);let c=new Be(ys,_s,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ss)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},fo=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Zc="\\[\\]\\.:\\/",kp=new RegExp("["+Zc+"]","g"),Kc="[^"+Zc+"]",zp="[^"+Zc.replace("\\.","")+"]",Hp=/((?:WC+[\/:])*)/.source.replace("WC",Kc),Vp=/(WCOD+)?/.source.replace("WCOD",zp),Gp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kc),Wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kc),Xp=new RegExp("^"+Hp+Vp+Gp+Wp+"$"),qp=["material","materials","bones","map"],_c=class{constructor(t,e,i){let n=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(kp,"")}static parseTrackName(t){let e=Xp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);qp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=_c;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ty=new Float32Array(1);var ih=class ih{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};ih.prototype.isMatrix2=!0;var Mc=ih;function Jc(s,t,e,i){let n=$p(i);switch(e){case zc:return s*t;case Pn:return s*t/n.components*n.byteLength;case Mo:return s*t/n.components*n.byteLength;case Ln:return s*t*2/n.components*n.byteLength;case bo:return s*t*2/n.components*n.byteLength;case Hc:return s*t*3/n.components*n.byteLength;case ke:return s*t*4/n.components*n.byteLength;case So:return s*t*4/n.components*n.byteLength;case kr:case zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Hr:case Vr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case To:case Ao:return Math.max(s,16)*Math.max(t,8)/4;case wo:case Eo:return Math.max(s,8)*Math.max(t,8)/2;case Ro:case Co:case Lo:case Io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Po:case Gr:case Do:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ko:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case zo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Vo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Go:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case qo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case $o:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Yo:case Zo:case Ko:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Jo:case jo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Wr:case Qo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $p(s){switch(s){case Ue:case Uc:return{byteLength:1,components:1};case Us:case Oc:case Oi:return{byteLength:2,components:1};case yo:case _o:return{byteLength:2,components:4};case Ui:case vo:case Ai:return{byteLength:4,components:1};case Bc:case kc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Bd(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Zp(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((p,f)=>p.start-f.start);let d=0;for(let p=1;p<u.length;p++){let f=u[d],v=u[p];v.start<=f.start+f.count+1?f.count=Math.max(f.count,v.start+v.count-f.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,f=u.length;p<f;p++){let v=u[p];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var Kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jp=`#ifdef USE_ALPHAHASH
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
#endif`,jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,im=`#ifdef USE_AOMAP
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
#endif`,nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sm=`#ifdef USE_BATCHING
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
#endif`,rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cm=`#ifdef USE_IRIDESCENCE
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
#endif`,hm=`#ifdef USE_BUMPMAP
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ym=`#define PI 3.141592653589793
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
} // validated`,_m=`vec3 transformedNormal = objectNormal;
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
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Am=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Um=`#ifdef USE_GRADIENTMAP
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
}`,Om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zm=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Hm=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qm=`PhysicalMaterial material;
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
#endif`,$m=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ym=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r0=`#if defined( USE_POINTS_UV )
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
#endif`,a0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c0=`#if defined( USE_MORPHCOLORS )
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
#endif`,h0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`#ifdef USE_MORPHTARGETS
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
#endif`,d0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,v0=`#ifdef USE_NORMALMAP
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
#endif`,y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N0=`float getShadowMask() {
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
}`,F0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U0=`#ifdef USE_SKINNING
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
#endif`,O0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,k0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K0=`uniform sampler2D t2D;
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`#include <common>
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
}`,ig=`#if DEPTH_PACKING == 3200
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
}`,ng=`#define DISTANCE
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
}`,sg=`#define DISTANCE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`uniform float scale;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#define LAMBERT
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
}`,dg=`#define LAMBERT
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
}`,fg=`#define MATCAP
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
}`,pg=`#define MATCAP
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
}`,mg=`#define NORMAL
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
}`,gg=`#define NORMAL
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
}`,xg=`#define PHONG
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
}`,vg=`#define PHONG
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
}`,yg=`#define STANDARD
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
}`,_g=`#define STANDARD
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
}`,Mg=`#define TOON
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
}`,bg=`#define TOON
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
}`,Sg=`uniform float size;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,Eg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Kp,alphahash_pars_fragment:Jp,alphamap_fragment:jp,alphamap_pars_fragment:Qp,alphatest_fragment:tm,alphatest_pars_fragment:em,aomap_fragment:im,aomap_pars_fragment:nm,batching_pars_vertex:sm,batching_vertex:rm,begin_vertex:am,beginnormal_vertex:om,bsdfs:lm,iridescence_fragment:cm,bumpmap_pars_fragment:hm,clipping_planes_fragment:um,clipping_planes_pars_fragment:dm,clipping_planes_pars_vertex:fm,clipping_planes_vertex:pm,color_fragment:mm,color_pars_fragment:gm,color_pars_vertex:xm,color_vertex:vm,common:ym,defaultnormal_vertex:_m,displacementmap_pars_vertex:Mm,displacementmap_vertex:bm,emissivemap_fragment:Sm,emissivemap_pars_fragment:wm,colorspace_fragment:Tm,colorspace_pars_fragment:Em,envmap_fragment:Am,envmap_common_pars_fragment:Rm,envmap_pars_fragment:Cm,envmap_pars_vertex:Pm,envmap_physical_pars_fragment:Hm,envmap_vertex:Lm,fog_vertex:Im,fog_pars_vertex:Dm,fog_fragment:Nm,fog_pars_fragment:Fm,gradientmap_pars_fragment:Um,lightmap_pars_fragment:Om,lights_lambert_fragment:Bm,lights_lambert_pars_fragment:km,lights_pars_begin:zm,lights_toon_fragment:Vm,lights_toon_pars_fragment:Gm,lights_phong_fragment:Wm,lights_phong_pars_fragment:Xm,lights_physical_fragment:qm,lights_physical_pars_fragment:$m,lights_fragment_begin:Ym,lights_fragment_maps:Zm,lights_fragment_end:Km,lightprobes_pars_fragment:Jm,logdepthbuf_fragment:jm,logdepthbuf_pars_fragment:Qm,logdepthbuf_pars_vertex:t0,logdepthbuf_vertex:e0,map_fragment:i0,map_pars_fragment:n0,map_particle_fragment:s0,map_particle_pars_fragment:r0,metalnessmap_fragment:a0,metalnessmap_pars_fragment:o0,morphinstance_vertex:l0,morphcolor_vertex:c0,morphnormal_vertex:h0,morphtarget_pars_vertex:u0,morphtarget_vertex:d0,normal_fragment_begin:f0,normal_fragment_maps:p0,normal_pars_fragment:m0,normal_pars_vertex:g0,normal_vertex:x0,normalmap_pars_fragment:v0,clearcoat_normal_fragment_begin:y0,clearcoat_normal_fragment_maps:_0,clearcoat_pars_fragment:M0,iridescence_pars_fragment:b0,opaque_fragment:S0,packing:w0,premultiplied_alpha_fragment:T0,project_vertex:E0,dithering_fragment:A0,dithering_pars_fragment:R0,roughnessmap_fragment:C0,roughnessmap_pars_fragment:P0,shadowmap_pars_fragment:L0,shadowmap_pars_vertex:I0,shadowmap_vertex:D0,shadowmask_pars_fragment:N0,skinbase_vertex:F0,skinning_pars_vertex:U0,skinning_vertex:O0,skinnormal_vertex:B0,specularmap_fragment:k0,specularmap_pars_fragment:z0,tonemapping_fragment:H0,tonemapping_pars_fragment:V0,transmission_fragment:G0,transmission_pars_fragment:W0,uv_pars_fragment:X0,uv_pars_vertex:q0,uv_vertex:$0,worldpos_vertex:Y0,background_vert:Z0,background_frag:K0,backgroundCube_vert:J0,backgroundCube_frag:j0,cube_vert:Q0,cube_frag:tg,depth_vert:eg,depth_frag:ig,distance_vert:ng,distance_frag:sg,equirect_vert:rg,equirect_frag:ag,linedashed_vert:og,linedashed_frag:lg,meshbasic_vert:cg,meshbasic_frag:hg,meshlambert_vert:ug,meshlambert_frag:dg,meshmatcap_vert:fg,meshmatcap_frag:pg,meshnormal_vert:mg,meshnormal_frag:gg,meshphong_vert:xg,meshphong_frag:vg,meshphysical_vert:yg,meshphysical_frag:_g,meshtoon_vert:Mg,meshtoon_frag:bg,points_vert:Sg,points_frag:wg,shadow_vert:Tg,shadow_frag:Eg,sprite_vert:Ag,sprite_frag:Rg},bt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Yi={basic:{uniforms:ci([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:ci([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:ci([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:ci([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:ci([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:ci([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:ci([bt.points,bt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:ci([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:ci([bt.common,bt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:ci([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:ci([bt.sprite,bt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:ci([bt.common,bt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:ci([bt.lights,bt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Yi.physical={uniforms:ci([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var nl={r:0,b:0,g:0},Cg=new ue,kd=new Wt;kd.set(-1,0,0,0,1,0,0,0,1);function Pg(s,t,e,i,n,r){let a=new Bt(0),o=n===!0?0:1,l,c,h=null,u=0,d=null;function p(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let _=x.backgroundBlurriness>0;M=t.get(M,_)}return M}function f(x){let M=!1,_=p(x);_===null?m(a,o):_&&_.isColor&&(m(_,1),M=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(x,M){let _=p(M);_&&_.isCubeTexture?(c===void 0&&(c=new Zt(new Xi(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:Qn(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kd),c.material.toneMapped=ee.getTransfer(_.colorSpace)!==he,(h!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Zt(new cn(2,2),new mi({name:"BackgroundMaterial",uniforms:Qn(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ee.getTransfer(_.colorSpace)!==he,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,M){x.getRGB(nl,Yc(s)),e.buffers.color.setClear(nl.r,nl.g,nl.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:f,addToRenderList:v,dispose:g}}function Lg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(N,F,k,C,z){let V=!1,G=u(N,C,k,F);r!==G&&(r=G,c(r.object)),V=p(N,C,k,z),V&&f(N,C,k,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,_(N,F,k,C),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function h(N){return s.deleteVertexArray(N)}function u(N,F,k,C){let z=C.wireframe===!0,V=i[F.id];V===void 0&&(V={},i[F.id]=V);let G=N.isInstancedMesh===!0?N.id:0,Z=V[G];Z===void 0&&(Z={},V[G]=Z);let H=Z[k.id];H===void 0&&(H={},Z[k.id]=H);let q=H[z];return q===void 0&&(q=d(l()),H[z]=q),q}function d(N){let F=[],k=[],C=[];for(let z=0;z<e;z++)F[z]=0,k[z]=0,C[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:C,object:N,attributes:{},index:null}}function p(N,F,k,C){let z=r.attributes,V=F.attributes,G=0,Z=k.getAttributes();for(let H in Z)if(Z[H].location>=0){let et=z[H],lt=V[H];if(lt===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(lt=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(lt=N.instanceColor)),et===void 0||et.attribute!==lt||lt&&et.data!==lt.data)return!0;G++}return r.attributesNum!==G||r.index!==C}function f(N,F,k,C){let z={},V=F.attributes,G=0,Z=k.getAttributes();for(let H in Z)if(Z[H].location>=0){let et=V[H];et===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(et=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(et=N.instanceColor));let lt={};lt.attribute=et,et&&et.data&&(lt.data=et.data),z[H]=lt,G++}r.attributes=z,r.attributesNum=G,r.index=C}function v(){let N=r.newAttributes;for(let F=0,k=N.length;F<k;F++)N[F]=0}function m(N){g(N,0)}function g(N,F){let k=r.newAttributes,C=r.enabledAttributes,z=r.attributeDivisors;k[N]=1,C[N]===0&&(s.enableVertexAttribArray(N),C[N]=1),z[N]!==F&&(s.vertexAttribDivisor(N,F),z[N]=F)}function x(){let N=r.newAttributes,F=r.enabledAttributes;for(let k=0,C=F.length;k<C;k++)F[k]!==N[k]&&(s.disableVertexAttribArray(k),F[k]=0)}function M(N,F,k,C,z,V,G){G===!0?s.vertexAttribIPointer(N,F,k,z,V):s.vertexAttribPointer(N,F,k,C,z,V)}function _(N,F,k,C){v();let z=C.attributes,V=k.getAttributes(),G=F.defaultAttributeValues;for(let Z in V){let H=V[Z];if(H.location>=0){let q=z[Z];if(q===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(q=N.instanceColor)),q!==void 0){let et=q.normalized,lt=q.itemSize,It=t.get(q);if(It===void 0)continue;let W=It.buffer,L=It.type,vt=It.bytesPerElement,Tt=L===s.INT||L===s.UNSIGNED_INT||q.gpuType===vo;if(q.isInterleavedBufferAttribute){let ct=q.data,K=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,St=q.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let At=0;At<H.locationSize;At++)g(H.location+At,ct.meshPerAttribute);N.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let At=0;At<H.locationSize;At++)m(H.location+At);s.bindBuffer(s.ARRAY_BUFFER,W);for(let At=0;At<H.locationSize;At++)M(H.location+At,lt/H.locationSize,L,et,K*vt,(St+lt/H.locationSize*At)*vt,Tt)}else{if(q.isInstancedBufferAttribute){for(let ct=0;ct<H.locationSize;ct++)g(H.location+ct,q.meshPerAttribute);N.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ct=0;ct<H.locationSize;ct++)m(H.location+ct);s.bindBuffer(s.ARRAY_BUFFER,W);for(let ct=0;ct<H.locationSize;ct++)M(H.location+ct,lt/H.locationSize,L,et,lt*vt,lt/H.locationSize*ct*vt,Tt)}}else if(G!==void 0){let et=G[Z];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(H.location,et);break;case 3:s.vertexAttrib3fv(H.location,et);break;case 4:s.vertexAttrib4fv(H.location,et);break;default:s.vertexAttrib1fv(H.location,et)}}}}x()}function b(){P();for(let N in i){let F=i[N];for(let k in F){let C=F[k];for(let z in C){let V=C[z];for(let G in V)h(V[G].object),delete V[G];delete C[z]}}delete i[N]}}function w(N){if(i[N.id]===void 0)return;let F=i[N.id];for(let k in F){let C=F[k];for(let z in C){let V=C[z];for(let G in V)h(V[G].object),delete V[G];delete C[z]}}delete i[N.id]}function y(N){for(let F in i){let k=i[F];for(let C in k){let z=k[C];if(z[N.id]===void 0)continue;let V=z[N.id];for(let G in V)h(V[G].object),delete V[G];delete z[N.id]}}}function T(N){for(let F in i){let k=i[F],C=N.isInstancedMesh===!0?N.id:0,z=k[C];if(z!==void 0){for(let V in z){let G=z[V];for(let Z in G)h(G[Z].object),delete G[Z];delete z[V]}delete k[C],Object.keys(k).length===0&&delete i[F]}}}function P(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Ig(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Dg(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(y){return!(y!==ke&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let T=y===Oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Ue&&y!==Ai&&!T&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:_,maxSamples:b,samples:w}}function Ng(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Fi,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||n;return n=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!n||f===null||f.length===0||r&&!m)r?h(null):c();else{let x=r?0:i,M=x*4,_=g.clippingState||null;l.value=_,_=h(f,d,M,p);for(let b=0;b!==M;++b)_[b]=e[b];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,f){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,f!==!0||m===null){let g=p+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=p;M!==v;++M,_+=4)a.copy(u[M]).applyMatrix4(x,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Yr=class extends fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new vr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Xi(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:Qn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qe,blending:Zn});r.uniforms.tEquirect.value=e;let a=new Zt(n,r),o=e.minFilter;return e.minFilter===Ze&&(e.minFilter=xe),new Is(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},xd=256,Fg=3,Ug=20,zd=256,Hd=16,Og=3,Bg=new O,kg=new Bt,Bs=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Is(1,10,null),this._boxMesh=new Zt(new Xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Bg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(kg));let m=new Is(i,n,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=f,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(xd,cd(t))}_fromTexture(t,e){t.mapping===Jn||t.mapping===Fs?this._setSize(t.image.length===0?xd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=vd(t,!1,!1),i=Math.log2(t)-Fg;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=vd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Jn||t.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=_d()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zg(),this._integrationMaterial=Hg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hd);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Og)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(zd*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Vg());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function vd(s,t,e){return new Yr(s,{minFilter:Ze,generateMipmaps:t,type:Oi,colorSpace:cr,depthBuffer:e})}function Zr(s,t,e){return new mi({name:s,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:Qe,blending:Zn,depthTest:!1,depthWrite:!1})}function zg(){return Zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zd}u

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
	`)}function Hg(){return Zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hd}},`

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
	`)}function Vg(){return Zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ug}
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
	`)}function yd(){return Zr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _d(){return Zr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Gg(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===mo||p===go)if(t.has(d)){let f=t.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let v=new Yr(f.height);return v.fromEquirectangularTexture(s,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===mo||p===go,v=p===Jn||p===Fs;if(f||v){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Bs(s)),m=f?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let x=d.image;return f&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new Bs(s)),m=f?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,p){return p===mo?d.mapping=Jn:p===go&&(d.mapping=Fs),d}function l(d){let p=0,f=6;for(let v=0;v<f;v++)d[v]!==void 0&&p++;return p===f}function c(d){let p=d.target;p.removeEventListener("dispose",c);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Wg(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&or("WebGLRenderer: "+i+" extension not supported."),n}}}function Xg(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(f=>delete n[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete n[f.id],a.unregister(f);let v=r.get(f);v&&(t.remove(v),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(f){let v=f.attributes;for(let m in v)t.update(v[m],s.ARRAY_BUFFER)}function u(f){let v=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let x=v!==null?v.array.length:m.array.length/3-1,M=m.count>=65535?mr:pr,_=new M(Math.ceil(x/3)*6,1),b=_.array;if(v!==null){let y=v.array;g=v.version;for(let T=0,P=0;T<x;T+=3){let R=y[T+0],N=y[T+1],F=y[T+2];b[P++]=R,b[P++]=N,b[P++]=N,b[P++]=F,b[P++]=F,b[P++]=R}}else{g=m.version;for(let y=0,T=0;y<x;y+=3){let P=y+0,R=y+1,N=y+2;b[T++]=P,b[T++]=R,b[T++]=R,b[T++]=N,b[T++]=N,b[T++]=P}}_.version=g;let w=r.get(f);w&&t.remove(w),r.set(f,_)}function d(f){let v=r.get(f);if(v){let m=f.index;m!==null&&v.version<m.version&&u(f)}else u(f);return r.get(f)}function p(){for(let f in n){let v=n[f].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function qg(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,p){p!==0&&(s.drawElementsInstanced(i,d,r,u*a,p),e.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let v=0;for(let m=0;m<p;m++)v+=d[m];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $g(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Yg(s,t,e){let i=new WeakMap,n=new ve;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let P=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],M=0;p===!0&&(M=1),f===!0&&(M=2),v===!0&&(M=3);let _=o.attributes.position.count*M,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*b*4*u),y=new ur(w,_,b,u);y.type=Ai,y.needsUpdate=!0;let T=M*4;for(let R=0;R<u;R++){let N=m[R],F=g[R],k=x[R],C=_*b*4*R;for(let z=0;z<N.count;z++){let V=z*T;p===!0&&(n.fromBufferAttribute(N,z),w[C+V+0]=n.x,w[C+V+1]=n.y,w[C+V+2]=n.z,w[C+V+3]=0),f===!0&&(n.fromBufferAttribute(F,z),w[C+V+4]=n.x,w[C+V+5]=n.y,w[C+V+6]=n.z,w[C+V+7]=0),v===!0&&(n.fromBufferAttribute(k,z),w[C+V+8]=n.x,w[C+V+9]=n.y,w[C+V+10]=n.z,w[C+V+11]=k.itemSize===4?n.w:1)}}d={count:u,texture:y,size:new qt(_,b)},i.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",f),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Zg(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Kg={[Cc]:"LINEAR_TONE_MAPPING",[Pc]:"REINHARD_TONE_MAPPING",[Lc]:"CINEON_TONE_MAPPING",[Or]:"ACES_FILMIC_TONE_MAPPING",[Dc]:"AGX_TONE_MAPPING",[Nc]:"NEUTRAL_TONE_MAPPING",[Ic]:"CUSTOM_TONE_MAPPING"};function Jg(s,t,e,i,n,r){let a=new fi(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ce;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));let u=new ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Zt(h,u),p=new Nr(-1,1,1,-1,0,1),f=null,v=null,m=!1,g,x=null,M=[],_=!1;this.setSize=function(b,w){a.setSize(b,w),o!==null&&o.setSize(b,w),l!==null&&l.setSize(b,w);for(let y=0;y<M.length;y++){let T=M[y];T.setSize&&T.setSize(b,w)}},this.setEffects=function(b){M=b,_=M.length>0&&M[0].isRenderPass===!0;let w=a.width,y=a.height;M.length>0&&o===null&&(o=new fi(w,y,{type:Oi,depthBuffer:!1,stencilBuffer:!1}),l=new fi(w,y,{type:Oi,depthBuffer:!1,stencilBuffer:!1}));let T=n===!0&&M.some(P=>P.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new ln(w,y),r===!0&&(c.format=hn,c.type=jn)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let P=0;P<M.length;P++){let R=M[P];R.setSize&&R.setSize(w,y),T&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,w){if(m||b.toneMapping===qi&&M.length===0)return!1;if(x=w,w!==null){let y=w.width,T=w.height;(a.width!==y||a.height!==T)&&this.setSize(y,T)}return _===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=qi,!0},this.hasRenderPass=function(){return _},this.end=function(b,w){b.toneMapping=g,m=!0;let y=a,T=o;for(let P=0;P<M.length;P++){let R=M[P];R.enabled!==!1&&(R.render(b,T,y,w),R.needsSwap!==!1&&(y=T,T=T===o?l:o))}if(f!==b.outputColorSpace||v!==b.toneMapping){f=b.outputColorSpace,v=b.toneMapping,u.defines={},ee.getTransfer(f)===he&&(u.defines.SRGB_TRANSFER="");let P=Kg[v];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,b.setRenderTarget(x),b.render(d,p),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Vd=new ai,Gd=new ln(1,1),Wd=new _r(1),Xd=new ur,qd=new Ya,$d=new vr,Md=[],bd=[],Sd=new Float32Array(16),wd=new Float32Array(9),Td=new Float32Array(4);function ks(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Md[n];if(r===void 0&&(r=new Float32Array(n),Md[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ze(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function He(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function al(s,t){let e=bd[t];e===void 0&&(e=new Int32Array(t),bd[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function jg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Qg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2fv(this.addr,t),He(e,t)}}function tx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;s.uniform3fv(this.addr,t),He(e,t)}}function ex(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4fv(this.addr,t),He(e,t)}}function ix(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;Td.set(i),s.uniformMatrix2fv(this.addr,!1,Td),He(e,i)}}function nx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;wd.set(i),s.uniformMatrix3fv(this.addr,!1,wd),He(e,i)}}function sx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;Sd.set(i),s.uniformMatrix4fv(this.addr,!1,Sd),He(e,i)}}function rx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function ax(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2iv(this.addr,t),He(e,t)}}function ox(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3iv(this.addr,t),He(e,t)}}function lx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4iv(this.addr,t),He(e,t)}}function cx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function hx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2uiv(this.addr,t),He(e,t)}}function ux(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3uiv(this.addr,t),He(e,t)}}function dx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4uiv(this.addr,t),He(e,t)}}function ol(s){return s.version===0&&(s.compareFunction=Wc,s.needsUpdate=!0),s}function fx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=ol(Gd):r=Vd,e.setTexture2D(t||r,n)}function px(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||qd,n)}function mx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ol(Wd):r=$d,e.setTextureCube(t||r,n)}function gx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Xd,n)}function xx(s){switch(s){case 5126:return jg;case 35664:return Qg;case 35665:return tx;case 35666:return ex;case 35674:return ix;case 35675:return nx;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ax;case 35668:case 35672:return ox;case 35669:case 35673:return lx;case 5125:return cx;case 36294:return hx;case 36295:return ux;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}function vx(s,t){s.uniform1fv(this.addr,t)}function yx(s,t){let e=ks(t,this.size,2);s.uniform2fv(this.addr,e)}function _x(s,t){let e=ks(t,this.size,3);s.uniform3fv(this.addr,e)}function Mx(s,t){let e=ks(t,this.size,4);s.uniform4fv(this.addr,e)}function bx(s,t){let e=ks(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Sx(s,t){let e=ks(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function wx(s,t){let e=ks(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Tx(s,t){s.uniform1iv(this.addr,t)}function Ex(s,t){s.uniform2iv(this.addr,t)}function Ax(s,t){s.uniform3iv(this.addr,t)}function Rx(s,t){s.uniform4iv(this.addr,t)}function Cx(s,t){s.uniform1uiv(this.addr,t)}function Px(s,t){s.uniform2uiv(this.addr,t)}function Lx(s,t){s.uniform3uiv(this.addr,t)}function Ix(s,t){s.uniform4uiv(this.addr,t)}function Dx(s,t,e){let i=this.cache,n=t.length,r=al(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),He(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=ol(Gd):a=Vd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Nx(s,t,e){let i=this.cache,n=t.length,r=al(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||qd,r[a])}function Fx(s,t,e){let i=this.cache,n=t.length,r=al(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),He(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=ol(Wd):a=$d;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Ux(s,t,e){let i=this.cache,n=t.length,r=al(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Xd,r[a])}function Ox(s){switch(s){case 5126:return vx;case 35664:return yx;case 35665:return _x;case 35666:return Mx;case 35674:return bx;case 35675:return Sx;case 35676:return wx;case 5124:case 35670:return Tx;case 35667:case 35671:return Ex;case 35668:case 35672:return Ax;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Px;case 36295:return Lx;case 36296:return Ix;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Ux}}var rh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=xx(e.type)}},ah=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ox(e.type)}},oh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},nh=/(\w+)(\])?(\[|\.)?/g;function Ed(s,t){s.seq.push(t),s.map[t.id]=t}function Bx(s,t,e){let i=s.name,n=i.length;for(nh.lastIndex=0;;){let r=nh.exec(i),a=nh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Ed(e,c===void 0?new rh(o,s,t):new ah(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new oh(o),Ed(e,u)),e=u}}}var Os=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Bx(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Ad(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var kx=37297,zx=0;function Hx(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Rd=new Wt;function Vx(s){ee._getMatrix(Rd,ee.workingColorSpace,s);let t=`mat3( ${Rd.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(s)){case hr:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Cd(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Hx(s.getShaderSource(t),o)}else return r}function Gx(s,t){let e=Vx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wx={[Cc]:"Linear",[Pc]:"Reinhard",[Lc]:"Cineon",[Or]:"ACESFilmic",[Dc]:"AgX",[Nc]:"Neutral",[Ic]:"Custom"};function Xx(s,t){let e=Wx[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sl=new O;function qx(){ee.getLuminanceCoefficients(sl);let s=sl.x.toFixed(4),t=sl.y.toFixed(4),e=sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $x(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function Yx(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Zx(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function $r(s){return s!==""}function Pd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ld(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Kx=/^[ \t]*#include +<([\w\d./]+)>/gm;function lh(s){return s.replace(Kx,Jx)}function Jx(s,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return lh(e)}var jx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Id(s){return s.replace(jx,Qx)}function Qx(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Dd(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var tv={[Yn]:"SHADOWMAP_TYPE_PCF",[Ds]:"SHADOWMAP_TYPE_VSM"};function ev(s){return tv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iv={[Fs]:"ENVMAP_MODE_REFRACTION"};function nv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":iv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sv={[Rc]:"ENVMAP_BLENDING_MULTIPLY",[$u]:"ENVMAP_BLENDING_MIX",[Yu]:"ENVMAP_BLENDING_ADD"};function rv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":sv[s.combine]||"ENVMAP_BLENDING_NONE"}function av(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ev(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nv(e),u=rv(e),d=$x(e),p=Yx(r),f=n.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter($r).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter($r).join(`
`),m.length>0&&(m+=`
`)):(v=[Dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),m=[Dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==qi?Xx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Gx("linearToOutputTexel",e.outputColorSpace),qx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($r).join(`
`)),a=lh(a),a=Pd(a,e),a=Ld(a,e),o=lh(o),o=Pd(o,e),o=Ld(o,e),a=Id(a),o=Id(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+v+a,M=g+m+o,_=Ad(n,n.VERTEX_SHADER,x),b=Ad(n,n.FRAGMENT_SHADER,M);n.attachShader(f,_),n.attachShader(f,b),e.index0AttributeName!==void 0?n.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(f,0,"position"),n.linkProgram(f);function w(R){if(s.debug.checkShaderErrors){let N=n.getProgramInfoLog(f)||"",F=n.getShaderInfoLog(_)||"",k=n.getShaderInfoLog(b)||"",C=N.trim(),z=F.trim(),V=k.trim(),G=!0,Z=!0;if(n.getProgramParameter(f,n.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,f,_,b);else{let H=Cd(n,_,"vertex"),q=Cd(n,b,"fragment");Gt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(f,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+H+`
`+q)}else C!==""?Ot("WebGLProgram: Program Info Log:",C):(z===""||V==="")&&(Z=!1);Z&&(R.diagnostics={runnable:G,programLog:C,vertexShader:{log:z,prefix:v},fragmentShader:{log:V,prefix:m}})}n.deleteShader(_),n.deleteShader(b),y=new Os(n,f),T=Zx(n,f)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(f,kx)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zx++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=_,this.fragmentShader=b,this}var ov=0,ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new hh(t),e.set(t,i)),i}},hh=class{constructor(t){this.id=ov++,this.code=t,this.usedTimes=0}};function lv(s){return s===Ln||s===Gr||s===Wr}function cv(s,t,e,i,n,r){let a=new dr,o=new ch,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function f(y,T,P,R,N,F){let k=R.fog,C=N.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=t.get(y.envMap||z,V),Z=d[y.type],H=i.precision;y.precision!==null&&(H=i.getMaxPrecision(y.precision),H!==y.precision&&Ot("WebGLProgram.getParameters:",y.precision,"not supported, using",H,"instead."));let q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,et=q!==void 0?q.length:0,lt=0;C.morphAttributes.position!==void 0&&(lt=1),C.morphAttributes.normal!==void 0&&(lt=2),C.morphAttributes.color!==void 0&&(lt=3);let It,W,L,vt;if(Z){let gt=Yi[Z];It=gt.vertexShader,W=gt.fragmentShader}else{It=y.vertexShader,W=y.fragmentShader;let gt=o.getVertexShaderStage(y),Kt=o.getFragmentShaderStage(y);o.update(y,gt,Kt),L=gt.id,vt=Kt.id}let Tt=s.getRenderTarget(),ct=s.state.buffers.depth.getReversed(),K=N.isInstancedMesh===!0,St=N.isBatchedMesh===!0,At=!!y.map,kt=!!y.matcap,jt=!!G,zt=jt&&G.isPMREMTexture===!0,Te=!!y.aoMap,fe=!!y.lightMap,Xe=!!y.bumpMap&&y.wireframe===!1,_e=!!y.normalMap,pe=!!y.displacementMap,ne=!!y.emissiveMap,Ie=!!y.metalnessMap,ti=!!y.roughnessMap,ei=y.anisotropy>0,B=y.clearcoat>0,De=y.diffuseRoughness>0,se=y.dispersion>0,re=y.retroreflectivity>0,mt=y.iridescence>0,me=y.sheen>0,Nt=y.transmission>0,Lt=ei&&!!y.anisotropyMap,A=B&&!!y.clearcoatMap,S=B&&!!y.clearcoatNormalMap,X=B&&!!y.clearcoatRoughnessMap,ut=De&&!!y.diffuseRoughnessMap,rt=mt&&!!y.iridescenceMap,dt=mt&&!!y.iridescenceThicknessMap,xt=me&&!!y.sheenColorMap,tt=me&&!!y.sheenRoughnessMap,it=!!y.specularMap,ft=!!y.specularColorMap,I=!!y.specularIntensityMap,nt=Nt&&!!y.transmissionMap,D=Nt&&!!y.thicknessMap,j=!!y.gradientMap,st=!!y.alphaMap,Q=y.alphaTest>0,ht=!!y.alphaHash,Et=!!y.extensions,at=qi;y.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(at=s.toneMapping);let yt=zt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ut={shaderID:Z,shaderType:y.type,shaderName:y.name,vertexShader:It,fragmentShader:W,defines:y.defines,customVertexShaderID:L,customFragmentShaderID:vt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:H,batching:St,batchingColor:St&&N._colorsTexture!==null,instancing:K,instancingColor:K&&N.instanceColor!==null,instancingMorph:K&&N.morphTexture!==null,outputColorSpace:Tt===null?s.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:At,matcap:kt,envMap:jt,envMapMode:jt&&G.mapping,envMapPMREM:zt,envMapMaxLod:zt?yt.length-1:null,envMapSize:zt?yt[0].width:null,aoMap:Te,lightMap:fe,bumpMap:Xe,normalMap:_e,displacementMap:pe,emissiveMap:ne,normalMapObjectSpace:_e&&y.normalMapType===Ju,normalMapTangentSpace:_e&&y.normalMapType===tl,packedNormalMap:_e&&y.normalMapType===tl&&lv(y.normalMap.format),metalnessMap:Ie,roughnessMap:ti,anisotropy:ei,anisotropyMap:Lt,clearcoat:B,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:X,diffuseRoughness:De,diffuseRoughnessMap:ut,dispersion:se,retroreflection:re,iridescence:mt,iridescenceMap:rt,iridescenceThicknessMap:dt,sheen:me,sheenColorMap:xt,sheenRoughnessMap:tt,specularMap:it,specularColorMap:ft,specularIntensityMap:I,transmission:Nt,transmissionMap:nt,thicknessMap:D,gradientMap:j,opaque:y.transparent===!1&&y.blending===Ns&&y.alphaToCoverage===!1,alphaMap:st,alphaTest:Q,alphaHash:ht,combine:y.combine,mapUv:At&&p(y.map.channel),aoMapUv:Te&&p(y.aoMap.channel),lightMapUv:fe&&p(y.lightMap.channel),bumpMapUv:Xe&&p(y.bumpMap.channel),normalMapUv:_e&&p(y.normalMap.channel),displacementMapUv:pe&&p(y.displacementMap.channel),emissiveMapUv:ne&&p(y.emissiveMap.channel),metalnessMapUv:Ie&&p(y.metalnessMap.channel),roughnessMapUv:ti&&p(y.roughnessMap.channel),anisotropyMapUv:Lt&&p(y.anisotropyMap.channel),clearcoatMapUv:A&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(y.sheenRoughnessMap.channel),specularMapUv:it&&p(y.specularMap.channel),specularColorMapUv:ft&&p(y.specularColorMap.channel),specularIntensityMapUv:I&&p(y.specularIntensityMap.channel),transmissionMapUv:nt&&p(y.transmissionMap.channel),thicknessMapUv:D&&p(y.thicknessMap.channel),alphaMapUv:st&&p(y.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(_e||ei),vertexNormals:!!C.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!C.attributes.uv&&(At||st),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||C.attributes.normal===void 0&&_e===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ct,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:lt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:F.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:at,decodeVideoTexture:At&&y.map.isVideoTexture===!0&&ee.getTransfer(y.map.colorSpace)===he,decodeVideoTextureEmissive:ne&&y.emissiveMap.isVideoTexture===!0&&ee.getTransfer(y.emissiveMap.colorSpace)===he,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===li,flipSided:y.side===Qe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Et&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&y.extensions.multiDraw===!0||St)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function v(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)T.push(P),T.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(m(T,y),g(T,y),T.push(s.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function m(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function g(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function x(y){let T=d[y.type],P;if(T){let R=Yi[T];P=il.clone(R.uniforms)}else P=y.uniforms;return P}function M(y,T){let P=h.get(T);return P!==void 0?++P.usedTimes:(P=new av(s,T,y,n),c.push(P),h.set(T,P)),P}function _(y){if(--y.usedTimes===0){let T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function b(y){o.remove(y)}function w(){o.dispose()}return{getParameters:f,getProgramCacheKey:v,getUniforms:x,acquireProgram:M,releaseProgram:_,releaseShaderCache:b,programs:c,dispose:w}}function hv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function uv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Nd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Fd(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,f,v,m,g){let x=s[t];return x===void 0?(x={id:d.id,object:d,geometry:p,material:f,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},s[t]=x):(x.id=d.id,x.object=d,x.geometry=p,x.material=f,x.materialVariant=a(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=m,x.group=g),t++,x}function l(d,p,f,v,m,g,x){x.reversedDepth===!0&&(m=-m);let M=o(d,p,f,v,m,g);f.transmission>0?i.push(M):f.transparent===!0?n.push(M):e.push(M)}function c(d,p,f,v,m,g){let x=o(d,p,f,v,m,g);f.transmission>0?i.unshift(x):f.transparent===!0?n.unshift(x):e.unshift(x)}function h(d,p){e.length>1&&e.sort(d||uv),i.length>1&&i.sort(p||Nd),n.length>1&&n.sort(p||Nd)}function u(){for(let d=t,p=s.length;d<p;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function dv(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Fd,s.set(i,[a])):n>=r.length?(a=new Fd,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function fv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Bt};break;case"SpotLight":e={position:new O,direction:new O,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new O,halfWidth:new O,halfHeight:new O};break}return s[t.id]=e,e}}}function pv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var mv=0;function gv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function xv(s){let t=new fv,e=pv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let n=new O,r=new ue,a=new ue;function o(c){let h=0,u=0,d=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let p=0,f=0,v=0,m=0,g=0,x=0,M=0,_=0,b=0,w=0,y=0,T=0,P=0,R=0;c.sort(gv);for(let F=0,k=c.length;F<k;F++){let C=c[F],z=C.color,V=C.intensity,G=C.distance,Z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ln?Z=C.shadow.map.texture:Z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=z.r*V,u+=z.g*V,d+=z.b*V;else if(C.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(C.sh.coefficients[H],V);R++}else if(C.isSunLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,et=e.get(C);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[f]=et,i.sunShadowMap[f]=Z;let lt=q.getViewportCount();for(let It=0;It<lt;It++)i.sunShadowMatrix[v+It]=q.getMatrix(It),i.sunShadowCascade[v+It]=q._cascadeData[It];v+=lt,f++}i.sun[p]=H,p++}else if(C.isDirectionalLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,et=e.get(C);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,i.directionalShadow[m]=et,i.directionalShadowMap[m]=Z,i.directionalShadowMatrix[m]=C.shadow.matrix,b++}i.directional[m]=H,m++}else if(C.isSpotLight){let H=t.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(z).multiplyScalar(V),H.distance=G,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,i.spot[x]=H;let q=C.shadow;if(C.map&&(i.spotLightMap[T]=C.map,T++,q.updateMatrices(C),C.castShadow&&P++),i.spotLightMatrix[x]=q.matrix,C.castShadow){let et=e.get(C);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,i.spotShadow[x]=et,i.spotShadowMap[x]=Z,y++}x++}else if(C.isRectAreaLight){let H=t.get(C);H.color.copy(z).multiplyScalar(V),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),i.rectArea[M]=H,M++}else if(C.isPointLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let q=C.shadow,et=e.get(C);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,et.shadowCameraNear=q.camera.near,et.shadowCameraFar=q.camera.far,i.pointShadow[g]=et,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=C.shadow.matrix,w++}i.point[g]=H,g++}else if(C.isHemisphereLight){let H=t.get(C);H.skyColor.copy(C.color).multiplyScalar(V),H.groundColor.copy(C.groundColor).multiplyScalar(V),i.hemi[_]=H,_++}}M>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let N=i.hash;(N.sunLength!==p||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==x||N.rectAreaLength!==M||N.hemiLength!==_||N.numSunShadows!==f||N.numDirectionalShadows!==b||N.numPointShadows!==w||N.numSpotShadows!==y||N.numSpotMaps!==T||N.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=m,i.spot.length=x,i.rectArea.length=M,i.point.length=g,i.hemi.length=_,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+T-P,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,N.sunLength=p,N.directionalLength=m,N.pointLength=g,N.spotLength=x,N.rectAreaLength=M,N.hemiLength=_,N.numSunShadows=f,N.numDirectionalShadows=b,N.numPointShadows=w,N.numSpotShadows=y,N.numSpotMaps=T,N.numLightProbes=R,i.version=mv++)}function l(c,h){let u=0,d=0,p=0,f=0,v=0,m=0,g=h.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){let _=c[x];if(_.isSunLight){let b=i.sun[u];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(g),d++}else if(_.isSpotLight){let b=i.spot[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let b=i.rectArea[v];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let b=i.point[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),p++}else if(_.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Ud(s){let t=new xv(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function vv(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Ud(s),t.set(n,[o])):r>=a.length?(o=new Ud(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_v=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Mv=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],bv=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Od=new ue,qr=new O,sh=new O;function Sv(s,t,e){let i=new Sn,n=new qt,r=new qt,a=new ve,o=new Qa,l=new to,c={},h=e.maxTextureSize,u={[Cn]:Qe,[Qe]:Cn,[li]:li},d=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:yv,fragmentShader:_v}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new ce;f.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Zt(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yn;let g=this.type;this.render=function(w,y,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Ru&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yn);let P=s.getRenderTarget(),R=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Zn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=g!==this.type;k&&y.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(z=>z.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,z=w.length;C<z;C++){let V=w[C],G=V.shadow;if(G===void 0){Ot("WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let Z=G.getFrameExtents();n.multiply(Z),r.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/Z.x),n.x=r.x*Z.x,G.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/Z.y),n.y=r.y*Z.y,G.mapSize.y=r.y));let H=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=H,G.map===null||k===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ds){if(V.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new fi(n.x,n.y,{format:Ln,type:Oi,minFilter:xe,magFilter:xe,generateMipmaps:!1}),G.map.texture.name=V.name+".shadowMap",G.map.depthTexture=new ln(n.x,n.y,Ai),G.map.depthTexture.name=V.name+".shadowMapDepth",G.map.depthTexture.format=nn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ye,G.map.depthTexture.magFilter=Ye}else V.isPointLight?(G.map=new Yr(n.x),G.map.depthTexture=new _r(n.x,Ui)):(G.map=new fi(n.x,n.y),G.map.depthTexture=new ln(n.x,n.y,Ui)),G.map.depthTexture.name=V.name+".shadowMap",G.map.depthTexture.format=nn,this.type===Yn?(G.map.depthTexture.compareFunction=H?Gc:Vc,G.map.depthTexture.minFilter=xe,G.map.depthTexture.magFilter=xe):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ye,G.map.depthTexture.magFilter=Ye);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);let q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();V.isPointLight!==!0&&G.updateMatrices(V,T);let et=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:T.layers;for(let lt=0;lt<q;lt++){let It=G.getCamera(lt);if(V.isPointLight){let W=G.camera,L=G.matrix,vt=V.distance||W.far;vt!==W.far&&(W.far=vt,W.updateProjectionMatrix()),qr.setFromMatrixPosition(V.matrixWorld),W.position.copy(qr),sh.copy(W.position),sh.add(Mv[lt]),W.up.copy(bv[lt]),W.lookAt(sh),W.updateMatrixWorld(),L.makeTranslation(-qr.x,-qr.y,-qr.z),Od.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Od,W.coordinateSystem,W.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,lt),s.clear();else{lt===0&&(s.setRenderTarget(G.map),s.clear());let W=G.getViewport(lt);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),F.viewport(a)}i=G.getFrustum(lt),_(y,T,It,V,et,this.type)}G.isPointLightShadow!==!0&&this.type===Ds&&x(G,T),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(P,R,N)};function x(w,y){let T=t.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new fi(n.x,n.y,{format:Ln,type:Oi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(y,null,T,d,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(y,null,T,p,v,null)}function M(w,y,T,P){let R=null,N=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)R=N;else if(R=T.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let F=R.uuid,k=y.uuid,C=c[F];C===void 0&&(C={},c[F]=C);let z=C[k];z===void 0&&(z=R.clone(),C[k]=z,y.addEventListener("dispose",b)),R=z}if(R.visible=y.visible,R.wireframe=y.wireframe,P===Ds?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:u[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=s.properties.get(R);F.light=T}return R}function _(w,y,T,P,R,N){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===Ds)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let C=t.update(w),z=w.material;if(Array.isArray(z)){let V=C.groups;for(let G=0,Z=V.length;G<Z;G++){let H=V[G],q=z[H.materialIndex];if(q&&q.visible){let et=M(w,q,P,N);w.onBeforeShadow(s,w,y,T,C,et,H),s.renderBufferDirect(T,null,C,et,w,H),w.onAfterShadow(s,w,y,T,C,et,H)}}}else if(z.visible){let V=M(w,z,P,N);w.onBeforeShadow(s,w,y,T,C,V,null),s.renderBufferDirect(T,null,C,V,w,null),w.onAfterShadow(s,w,y,T,C,V,null)}}let k=w.children;for(let C=0,z=k.length;C<z;C++)_(k[C],y,T,P,R,N)}function b(w){w.target.removeEventListener("dispose",b);for(let T in c){let P=c[T],R=w.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function wv(s,t){function e(){let I=!1,nt=new ve,D=null,j=new ve(0,0,0,0);return{setMask:function(st){D!==st&&!I&&(s.colorMask(st,st,st,st),D=st)},setLocked:function(st){I=st},setClear:function(st,Q,ht,Et,at){at===!0&&(st*=Et,Q*=Et,ht*=Et),nt.set(st,Q,ht,Et),j.equals(nt)===!1&&(s.clearColor(st,Q,ht,Et),j.copy(nt))},reset:function(){I=!1,D=null,j.set(-1,0,0,0)}}}function i(){let I=!1,nt=!1,D=null,j=null,st=null;return{setReversed:function(Q){if(nt!==Q){let ht=t.get("EXT_clip_control");Q?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT),nt=Q;let Et=st;st=null,this.setClear(Et)}},getReversed:function(){return nt},setTest:function(Q){Q?ct(s.DEPTH_TEST):K(s.DEPTH_TEST)},setMask:function(Q){D!==Q&&!I&&(s.depthMask(Q),D=Q)},setFunc:function(Q){if(nt&&(Q=ld[Q]),j!==Q){switch(Q){case Ua:s.depthFunc(s.NEVER);break;case Oa:s.depthFunc(s.ALWAYS);break;case Ba:s.depthFunc(s.LESS);break;case bs:s.depthFunc(s.LEQUAL);break;case ka:s.depthFunc(s.EQUAL);break;case za:s.depthFunc(s.GEQUAL);break;case Ha:s.depthFunc(s.GREATER);break;case Va:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}j=Q}},setLocked:function(Q){I=Q},setClear:function(Q){st!==Q&&(st=Q,nt&&(Q=1-Q),s.clearDepth(Q))},reset:function(){I=!1,D=null,j=null,st=null,nt=!1}}}function n(){let I=!1,nt=null,D=null,j=null,st=null,Q=null,ht=null,Et=null,at=null;return{setTest:function(yt){I||(yt?ct(s.STENCIL_TEST):K(s.STENCIL_TEST))},setMask:function(yt){nt!==yt&&!I&&(s.stencilMask(yt),nt=yt)},setFunc:function(yt,Ut,gt){(D!==yt||j!==Ut||st!==gt)&&(s.stencilFunc(yt,Ut,gt),D=yt,j=Ut,st=gt)},setOp:function(yt,Ut,gt){(Q!==yt||ht!==Ut||Et!==gt)&&(s.stencilOp(yt,Ut,gt),Q=yt,ht=Ut,Et=gt)},setLocked:function(yt){I=yt},setClear:function(yt){at!==yt&&(s.clearStencil(yt),at=yt)},reset:function(){I=!1,nt=null,D=null,j=null,st=null,Q=null,ht=null,Et=null,at=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,f=[],v=null,m=!1,g=null,x=null,M=null,_=null,b=null,w=null,y=null,T=new Bt(0,0,0),P=0,R=!1,N=null,F=null,k=null,C=null,z=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Z=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=Z>=2);let q=null,et={},lt=s.getParameter(s.SCISSOR_BOX),It=s.getParameter(s.VIEWPORT),W=new ve().fromArray(lt),L=new ve().fromArray(It);function vt(I,nt,D,j){let st=new Uint8Array(4),Q=s.createTexture();s.bindTexture(I,Q),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ht=0;ht<D;ht++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(nt,0,s.RGBA,1,1,j,0,s.RGBA,s.UNSIGNED_BYTE,st):s.texImage2D(nt+ht,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,st);return Q}let Tt={};Tt[s.TEXTURE_2D]=vt(s.TEXTURE_2D,s.TEXTURE_2D,1),Tt[s.TEXTURE_CUBE_MAP]=vt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[s.TEXTURE_2D_ARRAY]=vt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Tt[s.TEXTURE_3D]=vt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(s.DEPTH_TEST),a.setFunc(bs),Xe(!1),_e(bc),ct(s.CULL_FACE),Te(Zn);function ct(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function K(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function St(I,nt){return d[I]!==nt?(s.bindFramebuffer(I,nt),d[I]=nt,I===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=nt),I===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=nt),!0):!1}function At(I,nt){let D=f,j=!1;if(I){D=p.get(nt),D===void 0&&(D=[],p.set(nt,D));let st=I.textures;if(D.length!==st.length||D[0]!==s.COLOR_ATTACHMENT0){for(let Q=0,ht=st.length;Q<ht;Q++)D[Q]=s.COLOR_ATTACHMENT0+Q;D.length=st.length,j=!0}}else D[0]!==s.BACK&&(D[0]=s.BACK,j=!0);j&&s.drawBuffers(D)}function kt(I){return v!==I?(s.useProgram(I),v=I,!0):!1}let jt={[Kn]:s.FUNC_ADD,[Pu]:s.FUNC_SUBTRACT,[Lu]:s.FUNC_REVERSE_SUBTRACT};jt[Iu]=s.MIN,jt[Du]=s.MAX;let zt={[Nu]:s.ZERO,[Fu]:s.ONE,[Uu]:s.SRC_COLOR,[Ec]:s.SRC_ALPHA,[Vu]:s.SRC_ALPHA_SATURATE,[zu]:s.DST_COLOR,[Bu]:s.DST_ALPHA,[Ou]:s.ONE_MINUS_SRC_COLOR,[Ac]:s.ONE_MINUS_SRC_ALPHA,[Hu]:s.ONE_MINUS_DST_COLOR,[ku]:s.ONE_MINUS_DST_ALPHA,[Gu]:s.CONSTANT_COLOR,[Wu]:s.ONE_MINUS_CONSTANT_COLOR,[Xu]:s.CONSTANT_ALPHA,[qu]:s.ONE_MINUS_CONSTANT_ALPHA};function Te(I,nt,D,j,st,Q,ht,Et,at,yt){if(I===Zn){m===!0&&(K(s.BLEND),m=!1);return}if(m===!1&&(ct(s.BLEND),m=!0),I!==Cu){if(I!==g||yt!==R){if((x!==Kn||b!==Kn)&&(s.blendEquation(s.FUNC_ADD),x=Kn,b=Kn),yt)switch(I){case Ns:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sc:s.blendFunc(s.ONE,s.ONE);break;case wc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Tc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Gt("WebGLState: Invalid blending: ",I);break}else switch(I){case Ns:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case wc:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tc:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",I);break}M=null,_=null,w=null,y=null,T.set(0,0,0),P=0,g=I,R=yt}return}st=st||nt,Q=Q||D,ht=ht||j,(nt!==x||st!==b)&&(s.blendEquationSeparate(jt[nt],jt[st]),x=nt,b=st),(D!==M||j!==_||Q!==w||ht!==y)&&(s.blendFuncSeparate(zt[D],zt[j],zt[Q],zt[ht]),M=D,_=j,w=Q,y=ht),(Et.equals(T)===!1||at!==P)&&(s.blendColor(Et.r,Et.g,Et.b,at),T.copy(Et),P=at),g=I,R=!1}function fe(I,nt){I.side===li?K(s.CULL_FACE):ct(s.CULL_FACE);let D=I.side===Qe;nt&&(D=!D),Xe(D),I.blending===Ns&&I.transparent===!1?Te(Zn):Te(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let j=I.stencilWrite;o.setTest(j),j&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ne(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):K(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(I){N!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),N=I)}function _e(I){I!==Eu?(ct(s.CULL_FACE),I!==F&&(I===bc?s.cullFace(s.BACK):I===Au?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):K(s.CULL_FACE),F=I}function pe(I){I!==k&&(G&&s.lineWidth(I),k=I)}function ne(I,nt,D){I?(ct(s.POLYGON_OFFSET_FILL),(C!==nt||z!==D)&&(C=nt,z=D,a.getReversed()&&(nt=-nt,D=-D),s.polygonOffset(nt,D))):K(s.POLYGON_OFFSET_FILL)}function Ie(I){I?ct(s.SCISSOR_TEST):K(s.SCISSOR_TEST)}function ti(I){I===void 0&&(I=s.TEXTURE0+V-1),q!==I&&(s.activeTexture(I),q=I)}function ei(I,nt,D){D===void 0&&(q===null?D=s.TEXTURE0+V-1:D=q);let j=et[D];j===void 0&&(j={type:void 0,texture:void 0},et[D]=j),(j.type!==I||j.texture!==nt)&&(q!==D&&(s.activeTexture(D),q=D),s.bindTexture(I,nt||Tt[I]),j.type=I,j.texture=nt)}function B(){let I=et[q];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function De(){try{s.compressedTexImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function se(){try{s.compressedTexImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function re(){try{s.texSubImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function mt(){try{s.texSubImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function me(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function Nt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function Lt(){try{s.texStorage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function A(){try{s.texStorage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function S(){try{s.texImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function X(){try{s.texImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function ut(I){return u[I]!==void 0?u[I]:s.getParameter(I)}function rt(I,nt){u[I]!==nt&&(s.pixelStorei(I,nt),u[I]=nt)}function dt(I){W.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),W.copy(I))}function xt(I){L.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),L.copy(I))}function tt(I,nt){let D=c.get(nt);D===void 0&&(D=new WeakMap,c.set(nt,D));let j=D.get(I);j===void 0&&(j=s.getUniformBlockIndex(nt,I.name),s.uniformBlockBinding(nt,j,j),D.set(I,j))}function it(I,nt,D){let st=c.get(nt).get(I);l[st]!==D&&(s.bindBufferBase(s.UNIFORM_BUFFER,st,D),l[st]=D)}function ft(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,et={},d={},l={},p=new WeakMap,f=[],v=null,m=!1,g=null,x=null,M=null,_=null,b=null,w=null,y=null,T=new Bt(0,0,0),P=0,R=!1,N=null,F=null,k=null,C=null,z=null,W.set(0,0,s.canvas.width,s.canvas.height),L.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:K,bindFramebuffer:St,drawBuffers:At,useProgram:kt,setBlending:Te,setMaterial:fe,setFlipSided:Xe,setCullFace:_e,setLineWidth:pe,setPolygonOffset:ne,setScissorTest:Ie,activeTexture:ti,bindTexture:ei,unbindTexture:B,compressedTexImage2D:De,compressedTexImage3D:se,texImage2D:S,texImage3D:X,pixelStorei:rt,getParameter:ut,updateUBOMapping:tt,uniformBlockBinding:it,texStorage2D:Lt,texStorage3D:A,texSubImage2D:re,texSubImage3D:mt,compressedTexSubImage2D:me,compressedTexSubImage3D:Nt,scissor:dt,viewport:xt,reset:ft}}function Tv(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,h=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,v=new FinalizationRegistry(A=>f.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return m?new OffscreenCanvas(A,S):ws("canvas")}function x(A,S,X){let ut=1,rt=Lt(A);if((rt.width>X||rt.height>X)&&(ut=X/Math.max(rt.width,rt.height)),ut<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let dt=Math.floor(ut*rt.width),xt=Math.floor(ut*rt.height);d===void 0&&(d=g(dt,xt));let tt=S?g(dt,xt):d;return tt.width=dt,tt.height=xt,tt.getContext("2d").drawImage(A,0,0,dt,xt),Ot("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+dt+"x"+xt+")."),tt}else return"data"in A&&Ot("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),A;return A}function M(A){return A.generateMipmaps}function _(A){s.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(A,S,X,ut,rt,dt=!1){if(A!==null){if(s[A]!==void 0)return s[A];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let xt;ut&&(xt=t.get("EXT_texture_norm16"),xt||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=S;if(S===s.RED&&(X===s.FLOAT&&(tt=s.R32F),X===s.HALF_FLOAT&&(tt=s.R16F),X===s.UNSIGNED_BYTE&&(tt=s.R8),X===s.UNSIGNED_SHORT&&xt&&(tt=xt.R16_EXT),X===s.SHORT&&xt&&(tt=xt.R16_SNORM_EXT)),S===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(tt=s.R8UI),X===s.UNSIGNED_SHORT&&(tt=s.R16UI),X===s.UNSIGNED_INT&&(tt=s.R32UI),X===s.BYTE&&(tt=s.R8I),X===s.SHORT&&(tt=s.R16I),X===s.INT&&(tt=s.R32I)),S===s.RG&&(X===s.FLOAT&&(tt=s.RG32F),X===s.HALF_FLOAT&&(tt=s.RG16F),X===s.UNSIGNED_BYTE&&(tt=s.RG8),X===s.UNSIGNED_SHORT&&xt&&(tt=xt.RG16_EXT),X===s.SHORT&&xt&&(tt=xt.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(tt=s.RG8UI),X===s.UNSIGNED_SHORT&&(tt=s.RG16UI),X===s.UNSIGNED_INT&&(tt=s.RG32UI),X===s.BYTE&&(tt=s.RG8I),X===s.SHORT&&(tt=s.RG16I),X===s.INT&&(tt=s.RG32I)),S===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(tt=s.RGB8UI),X===s.UNSIGNED_SHORT&&(tt=s.RGB16UI),X===s.UNSIGNED_INT&&(tt=s.RGB32UI),X===s.BYTE&&(tt=s.RGB8I),X===s.SHORT&&(tt=s.RGB16I),X===s.INT&&(tt=s.RGB32I)),S===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(tt=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(tt=s.RGBA16UI),X===s.UNSIGNED_INT&&(tt=s.RGBA32UI),X===s.BYTE&&(tt=s.RGBA8I),X===s.SHORT&&(tt=s.RGBA16I),X===s.INT&&(tt=s.RGBA32I)),S===s.RGB&&(X===s.UNSIGNED_SHORT&&xt&&(tt=xt.RGB16_EXT),X===s.SHORT&&xt&&(tt=xt.RGB16_SNORM_EXT),X===s.UNSIGNED_INT_5_9_9_9_REV&&(tt=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(tt=s.R11F_G11F_B10F)),S===s.RGBA){let it=dt?hr:ee.getTransfer(rt);X===s.FLOAT&&(tt=s.RGBA32F),X===s.HALF_FLOAT&&(tt=s.RGBA16F),X===s.UNSIGNED_BYTE&&(tt=it===he?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT&&xt&&(tt=xt.RGBA16_EXT),X===s.SHORT&&xt&&(tt=xt.RGBA16_SNORM_EXT),X===s.UNSIGNED_SHORT_4_4_4_4&&(tt=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(tt=s.RGB5_A1)}return(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function y(A,S){let X;return A?S===null||S===Ui||S===jn?X=s.DEPTH24_STENCIL8:S===Ai?X=s.DEPTH32F_STENCIL8:S===Us&&(X=s.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ui||S===jn?X=s.DEPTH_COMPONENT24:S===Ai?X=s.DEPTH_COMPONENT32F:S===Us&&(X=s.DEPTH_COMPONENT16),X}function T(A,S){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ye&&A.minFilter!==xe?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function P(A){let S=new WeakRef(A);i.get(A).__ref=S,f.add(S),v.register(A,S,S)}function R(A){let S=i.get(A).__ref;S!==void 0&&(f.delete(S),v.unregister(S))}function N(A){k(A.target)}function F(A){C(A.target)}function k(A){A.removeEventListener("dispose",N),R(A),V(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function C(A){A.removeEventListener("dispose",F),R(A),Z(A)}function z(){for(let A of f){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?C(S):k(S))}f.clear(),u.clear()}function V(A){let S=i.get(A);if(S.__webglInit===void 0)return;let X=A.source,ut=p.get(X);if(ut){let rt=ut[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&G(A),Object.keys(ut).length===0&&p.delete(X)}i.remove(A)}function G(A){let S=i.get(A);s.deleteTexture(S.__webglTexture);let X=A.source,ut=p.get(X);delete ut[S.__cacheKey],a.memory.textures--}function Z(A){let S=i.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let X=A.depthTexture;if(X&&X.renderTarget===A&&k(X),A.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(S.__webglFramebuffer[rt]))for(let dt=0;dt<S.__webglFramebuffer[rt].length;dt++)s.deleteFramebuffer(S.__webglFramebuffer[rt][dt]);else s.deleteFramebuffer(S.__webglFramebuffer[rt]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[rt])}else{if(Array.isArray(S.__webglFramebuffer))for(let rt=0;rt<S.__webglFramebuffer.length;rt++)s.deleteFramebuffer(S.__webglFramebuffer[rt]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let rt=0;rt<S.__webglColorRenderbuffer.length;rt++)S.__webglColorRenderbuffer[rt]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[rt]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ut=A.textures;for(let rt=0,dt=ut.length;rt<dt;rt++){let xt=i.get(ut[rt]);xt.__webglTexture&&(s.deleteTexture(xt.__webglTexture),a.memory.textures--),i.remove(ut[rt])}i.remove(A)}let H=0;function q(){H=0}function et(){return H}function lt(A){H=A}function It(){let A=H;return A>=n.maxTextures&&Ot("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),H+=1,A}function W(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function L(A,S){let X=i.get(A);if(A.isVideoTexture&&me(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&X.__version!==A.version){let ut=A.image;if(ut===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(X,A,S);return}}else A.isExternalTexture&&(X.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+S)}function vt(A,S){let X=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){fe(X,A,S);return}else A.isExternalTexture&&(X.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+S)}function Tt(A,S){let X=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){fe(X,A,S);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+S)}function ct(A,S){let X=i.get(A);if(A.version>0&&X.__version!==A.version){Xe(X,A,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+S)}let K={[_n]:s.REPEAT,[di]:s.CLAMP_TO_EDGE,[Ga]:s.MIRRORED_REPEAT},St={[Ye]:s.NEAREST,[Zu]:s.NEAREST_MIPMAP_NEAREST,[Br]:s.NEAREST_MIPMAP_LINEAR,[xe]:s.LINEAR,[xo]:s.LINEAR_MIPMAP_NEAREST,[Ze]:s.LINEAR_MIPMAP_LINEAR},At={[Qu]:s.NEVER,[Wc]:s.ALWAYS,[td]:s.LESS,[Vc]:s.LEQUAL,[ed]:s.EQUAL,[Gc]:s.GEQUAL,[id]:s.GREATER,[nd]:s.NOTEQUAL};function kt(A,S){if(S.type===Ai&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===xe||S.magFilter===xo||S.magFilter===Br||S.magFilter===Ze||S.minFilter===xe||S.minFilter===xo||S.minFilter===Br||S.minFilter===Ze)&&Ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,K[S.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,K[S.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,K[S.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,St[S.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,St[S.minFilter]),S.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,At[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ye||S.minFilter!==Br&&S.minFilter!==Ze||S.type===Ai&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function jt(A,S){let X=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",N),P(S));let ut=S.source,rt=p.get(ut);rt===void 0&&(rt={},p.set(ut,rt));let dt=W(S);if(dt!==A.__cacheKey){rt[dt]===void 0&&(rt[dt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),rt[dt].usedTimes++;let xt=rt[A.__cacheKey];xt!==void 0&&(rt[A.__cacheKey].usedTimes--,xt.usedTimes===0&&G(S)),A.__cacheKey=dt,A.__webglTexture=rt[dt].texture}return X}function zt(A,S,X){return Math.floor(Math.floor(A/X)/S)}function Te(A,S,X,ut){let dt=A.updateRanges;if(dt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,X,ut,S.data);else{dt.sort((I,nt)=>I.start-nt.start);let xt=0;for(let I=1;I<dt.length;I++){let nt=dt[xt],D=dt[I],j=nt.start+nt.count,st=zt(D.start,S.width,4),Q=zt(nt.start,S.width,4);D.start<=j+1&&st===Q&&zt(D.start+D.count-1,S.width,4)===st?nt.count=Math.max(nt.count,D.start+D.count-nt.start):(++xt,dt[xt]=D)}dt.length=xt+1;let tt=e.getParameter(s.UNPACK_ROW_LENGTH),it=e.getParameter(s.UNPACK_SKIP_PIXELS),ft=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let I=0,nt=dt.length;I<nt;I++){let D=dt[I],j=Math.floor(D.start/4),st=Math.ceil(D.count/4),Q=j%S.width,ht=Math.floor(j/S.width),Et=st,at=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(s.UNPACK_SKIP_ROWS,ht),e.texSubImage2D(s.TEXTURE_2D,0,Q,ht,Et,at,X,ut,S.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,tt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,it),e.pixelStorei(s.UNPACK_SKIP_ROWS,ft)}}function fe(A,S,X){let ut=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ut=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ut=s.TEXTURE_3D);let rt=jt(A,S),dt=S.source;e.bindTexture(ut,A.__webglTexture,s.TEXTURE0+X);let xt=i.get(dt);if(dt.version!==xt.__version||rt===!0){if(e.activeTexture(s.TEXTURE0+X),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let at=ee.getPrimaries(ee.workingColorSpace),yt=S.colorSpace===un?null:ee.getPrimaries(S.colorSpace),Ut=S.colorSpace===un||at===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let it=x(S.image,!1,n.maxTextureSize);it=Nt(S,it);let ft=r.convert(S.format,S.colorSpace),I=r.convert(S.type),nt=w(S.internalFormat,ft,I,S.normalized,S.colorSpace,S.isVideoTexture);kt(ut,S);let D,j=S.mipmaps,st=S.isVideoTexture!==!0,Q=xt.__version===void 0||rt===!0,ht=dt.dataReady,Et=T(S,it);if(S.isDepthTexture)nt=y(S.format===hn,S.type),Q&&(st?e.texStorage2D(s.TEXTURE_2D,1,nt,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,nt,it.width,it.height,0,ft,I,null));else if(S.isDataTexture)if(j.length>0){st&&Q&&e.texStorage2D(s.TEXTURE_2D,Et,nt,j[0].width,j[0].height);for(let at=0,yt=j.length;at<yt;at++)D=j[at],st?ht&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,D.width,D.height,ft,I,D.data):e.texImage2D(s.TEXTURE_2D,at,nt,D.width,D.height,0,ft,I,D.data);S.generateMipmaps=!1}else st?(Q&&e.texStorage2D(s.TEXTURE_2D,Et,nt,it.width,it.height),ht&&Te(S,it,ft,I)):e.texImage2D(s.TEXTURE_2D,0,nt,it.width,it.height,0,ft,I,it.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){st&&Q&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Et,nt,j[0].width,j[0].height,it.depth);for(let at=0,yt=j.length;at<yt;at++)if(D=j[at],S.format!==ke)if(ft!==null)if(st){if(ht)if(S.layerUpdates.size>0){let Ut=Jc(D.width,D.height,S.format,S.type);for(let gt of S.layerUpdates){let Kt=D.data.subarray(gt*Ut/D.data.BYTES_PER_ELEMENT,(gt+1)*Ut/D.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,gt,D.width,D.height,1,ft,Kt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,D.width,D.height,it.depth,ft,D.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,nt,D.width,D.height,it.depth,0,D.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?ht&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,D.width,D.height,it.depth,ft,I,D.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,nt,D.width,D.height,it.depth,0,ft,I,D.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{st&&Q&&e.texStorage2D(s.TEXTURE_2D,Et,nt,j[0].width,j[0].height);for(let at=0,yt=j.length;at<yt;at++)D=j[at],S.format!==ke?ft!==null?st?ht&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,D.width,D.height,ft,D.data):e.compressedTexImage2D(s.TEXTURE_2D,at,nt,D.width,D.height,0,D.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?ht&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,D.width,D.height,ft,I,D.data):e.texImage2D(s.TEXTURE_2D,at,nt,D.width,D.height,0,ft,I,D.data)}else if(S.isDataArrayTexture)if(st){if(Q&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Et,nt,it.width,it.height,it.depth),ht)if(S.layerUpdates.size>0){let at=Jc(it.width,it.height,S.format,S.type);for(let yt of S.layerUpdates){let Ut=it.data.subarray(yt*at/it.data.BYTES_PER_ELEMENT,(yt+1)*at/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,yt,it.width,it.height,1,ft,I,Ut)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ft,I,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,nt,it.width,it.height,it.depth,0,ft,I,it.data);else if(S.isData3DTexture)st?(Q&&e.texStorage3D(s.TEXTURE_3D,Et,nt,it.width,it.height,it.depth),ht&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ft,I,it.data)):e.texImage3D(s.TEXTURE_3D,0,nt,it.width,it.height,it.depth,0,ft,I,it.data);else if(S.isFramebufferTexture){if(Q)if(st)e.texStorage2D(s.TEXTURE_2D,Et,nt,it.width,it.height);else{let at=it.width,yt=it.height;for(let Ut=0;Ut<Et;Ut++)e.texImage2D(s.TEXTURE_2D,Ut,nt,at,yt,0,ft,I,null),at>>=1,yt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in s){let at=s.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),it.parentNode!==at){at.appendChild(it),u.add(S),at.onpaint=yt=>{let Ut=yt.changedElements;for(let gt of u)Ut.includes(gt.image)&&(gt.needsUpdate=!0)},at.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,it);else{let Ut=s.RGBA,gt=s.RGBA,Kt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ut,gt,Kt,it)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(j.length>0){if(st&&Q){let at=Lt(j[0]);e.texStorage2D(s.TEXTURE_2D,Et,nt,at.width,at.height)}for(let at=0,yt=j.length;at<yt;at++)D=j[at],st?ht&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,ft,I,D):e.texImage2D(s.TEXTURE_2D,at,nt,ft,I,D);S.generateMipmaps=!1}else if(st){if(Q){let at=Lt(it);e.texStorage2D(s.TEXTURE_2D,Et,nt,at.width,at.height)}ht&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,I,it)}else e.texImage2D(s.TEXTURE_2D,0,nt,ft,I,it);M(S)&&S.mipmapsAutoUpdate===!0&&_(ut),xt.__version=dt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Xe(A,S,X){if(S.image.length!==6)return;let ut=jt(A,S),rt=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+X);let dt=i.get(rt);if(rt.version!==dt.__version||ut===!0){e.activeTexture(s.TEXTURE0+X);let xt=ee.getPrimaries(ee.workingColorSpace),tt=S.colorSpace===un?null:ee.getPrimaries(S.colorSpace),it=S.colorSpace===un||xt===tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let ft=S.isCompressedTexture||S.image[0].isCompressedTexture,I=S.image[0]&&S.image[0].isDataTexture,nt=[];for(let gt=0;gt<6;gt++)!ft&&!I?nt[gt]=x(S.image[gt],!0,n.maxCubemapSize):nt[gt]=I?S.image[gt].image:S.image[gt],nt[gt]=Nt(S,nt[gt]);let D=nt[0],j=r.convert(S.format,S.colorSpace),st=r.convert(S.type),Q=w(S.internalFormat,j,st,S.normalized,S.colorSpace),ht=S.isVideoTexture!==!0,Et=dt.__version===void 0||ut===!0,at=rt.dataReady,yt=T(S,D);kt(s.TEXTURE_CUBE_MAP,S);let Ut;if(S.isDepthTexture){if(Q=y(S.format===hn,S.type),Et)if(ht)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Q,D.width,D.height);else for(let gt=0;gt<6;gt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Q,D.width,D.height,0,j,st,null)}else if(ft){ht&&Et&&e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Q,D.width,D.height);for(let gt=0;gt<6;gt++){Ut=nt[gt].mipmaps;for(let Kt=0;Kt<Ut.length;Kt++){let de=Ut[Kt];S.format!==ke?j!==null?ht?at&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Kt,0,0,de.width,de.height,j,de.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Kt,Q,de.width,de.height,0,de.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Kt,0,0,de.width,de.height,j,st,de.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Kt,Q,de.width,de.height,0,j,st,de.data)}}}else{if(Ut=S.mipmaps,ht&&Et){Ut.length>0&&yt++;let gt=Lt(nt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Q,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(I){ht?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,nt[gt].width,nt[gt].height,j,st,nt[gt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Q,nt[gt].width,nt[gt].height,0,j,st,nt[gt].data);for(let Kt=0;Kt<Ut.length;Kt++){let Si=Ut[Kt].image[gt].image;ht?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Kt+1,0,0,Si.width,Si.height,j,st,Si.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Kt+1,Q,Si.width,Si.height,0,j,st,Si.data)}}else{ht?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,j,st,nt[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Q,j,st,nt[gt]);for(let Kt=0;Kt<Ut.length;Kt++){let de=Ut[Kt];ht?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Kt+1,0,0,j,st,de.image[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Kt+1,Q,j,st,de.image[gt])}}}M(S)&&S.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),dt.__version=rt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function _e(A,S,X,ut,rt,dt){let xt=r.convert(X.format,X.colorSpace),tt=r.convert(X.type),it=w(X.internalFormat,xt,tt,X.normalized,X.colorSpace),ft=i.get(S),I=i.get(X);if(I.__renderTarget=S,!ft.__hasExternalTextures){let nt=Math.max(1,S.width>>dt),D=Math.max(1,S.height>>dt);rt===s.TEXTURE_3D||rt===s.TEXTURE_2D_ARRAY?e.texImage3D(rt,dt,it,nt,D,S.depth,0,xt,tt,null):e.texImage2D(rt,dt,it,nt,D,0,xt,tt,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),mt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,rt,I.__webglTexture,0,re(S)):(rt===s.TEXTURE_2D||rt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ut,rt,I.__webglTexture,dt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function pe(A,S,X){if(s.bindRenderbuffer(s.RENDERBUFFER,A),S.depthBuffer){let ut=S.depthTexture,rt=ut&&ut.isDepthTexture?ut.type:null,dt=y(S.stencilBuffer,rt),xt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;mt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,re(S),dt,S.width,S.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,re(S),dt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,dt,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,A)}else{let ut=S.textures;for(let rt=0;rt<ut.length;rt++){let dt=ut[rt],xt=r.convert(dt.format,dt.colorSpace),tt=r.convert(dt.type),it=w(dt.internalFormat,xt,tt,dt.normalized,dt.colorSpace);mt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,re(S),it,S.width,S.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,re(S),it,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,it,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ne(A,S,X){let ut=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=i.get(S.depthTexture);rt.__renderTarget=S;let dt=ut?S.depthTexture.image[0]:S.depthTexture.image;(!rt.__webglTexture||dt.width!==S.width||dt.height!==S.height)&&(dt.width=S.width,dt.height=S.height,S.depthTexture.needsUpdate=!0),ut?ct(S.depthTexture,0):L(S.depthTexture,0);let xt=rt.__webglTexture,tt=re(S),it=ut?s.TEXTURE_CUBE_MAP_POSITIVE_X+X:s.TEXTURE_2D,ft=S.depthTexture.format===hn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===nn)mt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,it,xt,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,ft,it,xt,0);else if(S.depthTexture.format===hn)mt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,it,xt,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,ft,it,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ie(A){let S=i.get(A),X=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let ut=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ut){let rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ut.removeEventListener("dispose",rt)};ut.addEventListener("dispose",rt),S.__depthDisposeCallback=rt}S.__boundDepthTexture=ut}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(X)for(let ut=0;ut<6;ut++)ne(S.__webglFramebuffer[ut],A,ut);else A.texture.mipmaps.length>0?ne(S.__webglFramebuffer[0],A,0):ne(S.__webglFramebuffer,A,0);else if(X){S.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[ut]),S.__webglDepthbuffer[ut]===void 0)S.__webglDepthbuffer[ut]=s.createRenderbuffer(),pe(S.__webglDepthbuffer[ut],A,!1);else{let rt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer[ut];s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,dt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),pe(S.__webglDepthbuffer,A,!1);else{let rt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ti(A,S,X){let ut=i.get(A);S!==void 0&&_e(ut.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Ie(A)}function ei(A){let S=A.texture,X=i.get(A),ut=i.get(S);A.addEventListener("dispose",F),P(A);let rt=A.textures,dt=A.isWebGLCubeRenderTarget===!0,xt=rt.length>1;if(xt||(ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture()),ut.__version=S.version,a.memory.textures++),dt){X.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(S.mipmaps.length>0){X.__webglFramebuffer[tt]=[];for(let it=0;it<S.mipmaps.length;it++)X.__webglFramebuffer[tt][it]=s.createFramebuffer()}else X.__webglFramebuffer[tt]=s.createFramebuffer()}else{if(S.mipmaps.length>0){X.__webglFramebuffer=[];for(let tt=0;tt<S.mipmaps.length;tt++)X.__webglFramebuffer[tt]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(xt)for(let tt=0,it=rt.length;tt<it;tt++){let ft=i.get(rt[tt]);ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&mt(A)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let tt=0;tt<rt.length;tt++){let it=rt[tt];X.__webglColorRenderbuffer[tt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[tt]);let ft=r.convert(it.format,it.colorSpace),I=r.convert(it.type),nt=w(it.internalFormat,ft,I,it.normalized,it.colorSpace,A.isXRRenderTarget===!0),D=re(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,D,nt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.RENDERBUFFER,X.__webglColorRenderbuffer[tt])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),pe(X.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(dt){e.bindTexture(s.TEXTURE_CUBE_MAP,ut.__webglTexture),kt(s.TEXTURE_CUBE_MAP,S);for(let tt=0;tt<6;tt++)if(S.mipmaps.length>0)for(let it=0;it<S.mipmaps.length;it++)_e(X.__webglFramebuffer[tt][it],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,it);else _e(X.__webglFramebuffer[tt],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);M(S)?_(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let tt=0,it=rt.length;tt<it;tt++){let ft=rt[tt],I=i.get(ft),nt=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(nt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(nt,I.__webglTexture),kt(nt,ft),_e(X.__webglFramebuffer,A,ft,s.COLOR_ATTACHMENT0+tt,nt,0),M(ft)&&_(nt)}e.unbindTexture()}else{let tt=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(tt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,ut.__webglTexture),kt(tt,S),S.mipmaps.length>0)for(let it=0;it<S.mipmaps.length;it++)_e(X.__webglFramebuffer[it],A,S,s.COLOR_ATTACHMENT0,tt,it);else _e(X.__webglFramebuffer,A,S,s.COLOR_ATTACHMENT0,tt,0);M(S)?_(tt):S.mipmaps.length>0&&s.texParameteri(tt,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Ie(A)}function B(A){let S=A.textures;for(let X=0,ut=S.length;X<ut;X++){let rt=S[X];if(M(rt)&&rt.mipmapsAutoUpdate===!0){let dt=b(A),xt=i.get(rt).__webglTexture;e.bindTexture(dt,xt),_(dt),e.unbindTexture()}}}let De=[];function se(A){if(A.samples>0){if(mt(A)===!1){let S=A.textures,X=A.width,ut=A.height,rt=s.COLOR_BUFFER_BIT,dt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=i.get(A),tt=S.length>1;if(tt)for(let ft=0;ft<S.length;ft++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let ft=0;ft<S.length;ft++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(rt|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(rt|=s.STENCIL_BUFFER_BIT)),tt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[ft]);let I=i.get(S[ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,I,0)}s.blitFramebuffer(0,0,X,ut,0,0,X,ut,rt,s.NEAREST),l===!0&&(De.length=0,De.push(s.COLOR_ATTACHMENT0+ft),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&De.push(dt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,De))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),tt)for(let ft=0;ft<S.length;ft++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,xt.__webglColorRenderbuffer[ft]);let I=i.get(S[ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,I,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let S=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function re(A){return Math.min(n.maxSamples,A.samples)}function mt(A){let S=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function me(A){let S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Nt(A,S){let X=A.colorSpace,ut=A.format,rt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||X!==cr&&X!==un&&(ee.getTransfer(X)===he?(ut!==ke||rt!==Ue)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",X)),S}function Lt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=It,this.resetTextureUnits=q,this.getTextureUnits=et,this.setTextureUnits=lt,this.setTexture2D=L,this.setTexture2DArray=vt,this.setTexture3D=Tt,this.setTextureCube=ct,this.rebindTextures=ti,this.setupRenderTarget=ei,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=mt,this.dispose=z}function Ev(s,t){function e(i,n=un){let r,a=ee.getTransfer(n);if(i===Ue)return s.UNSIGNED_BYTE;if(i===yo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===_o)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Bc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===kc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Uc)return s.BYTE;if(i===Oc)return s.SHORT;if(i===Us)return s.UNSIGNED_SHORT;if(i===vo)return s.INT;if(i===Ui)return s.UNSIGNED_INT;if(i===Ai)return s.FLOAT;if(i===Oi)return s.HALF_FLOAT;if(i===zc)return s.ALPHA;if(i===Hc)return s.RGB;if(i===ke)return s.RGBA;if(i===nn)return s.DEPTH_COMPONENT;if(i===hn)return s.DEPTH_STENCIL;if(i===Pn)return s.RED;if(i===Mo)return s.RED_INTEGER;if(i===Ln)return s.RG;if(i===bo)return s.RG_INTEGER;if(i===So)return s.RGBA_INTEGER;if(i===kr||i===zr||i===Hr||i===Vr)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wo||i===To||i===Eo||i===Ao)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===To)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ro||i===Co||i===Po||i===Lo||i===Io||i===Gr||i===Do)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ro||i===Co)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Po)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Lo)return r.COMPRESSED_R11_EAC;if(i===Io)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Gr)return r.COMPRESSED_RG11_EAC;if(i===Do)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===No||i===Fo||i===Uo||i===Oo||i===Bo||i===ko||i===zo||i===Ho||i===Vo||i===Go||i===Wo||i===Xo||i===qo||i===$o)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===No)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ko)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ho)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Go)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$o)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yo||i===Zo||i===Ko)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Yo)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ko)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jo||i===jo||i===Wr||i===Qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Jo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===jn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Av=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rv=`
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

}`,uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new mi({vertexShader:Av,fragmentShader:Rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dh=class extends Gi{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,v=typeof XRWebGLBinding<"u",m=new uh,g={},x=e.getContextAttributes(),M=null,_=null,b=[],w=[],y=new qt,T=null,P=null,R=new Be;R.viewport=new ve;let N=new Be;N.viewport=new ve;let F=[R,N],k=new fo,C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let L=b[W];return L===void 0&&(L=new As,b[W]=L),L.getTargetRaySpace()},this.getControllerGrip=function(W){let L=b[W];return L===void 0&&(L=new As,b[W]=L),L.getGripSpace()},this.getHand=function(W){let L=b[W];return L===void 0&&(L=new As,b[W]=L),L.getHandSpace()};function V(W){let L=w.indexOf(W.inputSource);if(L===-1)return;let vt=b[L];vt!==void 0&&(vt.update(W.inputSource,W.frame,c||a),vt.dispatchEvent({type:W.type,data:W.inputSource}))}function G(){n.removeEventListener("select",V),n.removeEventListener("selectstart",V),n.removeEventListener("selectend",V),n.removeEventListener("squeeze",V),n.removeEventListener("squeezestart",V),n.removeEventListener("squeezeend",V),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",Z);for(let W=0;W<b.length;W++){let L=w[W];L!==null&&(w[W]=null,b[W].disconnect(L))}C=null,z=null,m.reset();for(let W in g)delete g[W];if(t.setRenderTarget(M),p=null,d=null,u=null,n=null,_=null,It.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(y.width,y.height,!1),P!==null){let W=P.camera;W.fov=P.fov,W.zoom=P.zoom,W.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(W){if(n=W,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",V),n.addEventListener("selectstart",V),n.addEventListener("selectend",V),n.addEventListener("squeeze",V),n.addEventListener("squeezestart",V),n.addEventListener("squeezeend",V),n.addEventListener("end",G),n.addEventListener("inputsourceschange",Z),x.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Tt=null,ct=null;x.depth&&(ct=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=x.stencil?hn:nn,Tt=x.stencil?jn:Ui);let K={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(K),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new fi(d.textureWidth,d.textureHeight,{format:ke,type:Ue,depthTexture:new ln(d.textureWidth,d.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let vt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,e,vt),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new fi(p.framebufferWidth,p.framebufferHeight,{format:ke,type:Ue,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),It.setContext(n),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(W){for(let L=0;L<W.removed.length;L++){let vt=W.removed[L],Tt=w.indexOf(vt);Tt>=0&&(w[Tt]=null,b[Tt].disconnect(vt))}for(let L=0;L<W.added.length;L++){let vt=W.added[L],Tt=w.indexOf(vt);if(Tt===-1){for(let K=0;K<b.length;K++)if(K>=w.length){w.push(vt),Tt=K;break}else if(w[K]===null){w[K]=vt,Tt=K;break}if(Tt===-1)break}let ct=b[Tt];ct&&ct.connect(vt)}}function H(W,L){L===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(L.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(n===null)return;let L=W.near,vt=W.far;m.texture!==null&&(m.depthNear>0&&(L=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),k.near=N.near=R.near=L,k.far=N.far=R.far=vt,(C!==k.near||z!==k.far)&&(n.updateRenderState({depthNear:k.near,depthFar:k.far}),C=k.near,z=k.far),k.layers.mask=W.layers.mask|6,R.layers.mask=k.layers.mask&-5,N.layers.mask=k.layers.mask&-3;let Tt=W.parent,ct=k.cameras;H(k,Tt);for(let K=0;K<ct.length;K++)H(ct[K],Tt);k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&W.isPerspectiveCamera&&(P={camera:W,fov:W.fov,zoom:W.zoom}),q(W,k,Tt)};function q(W,L,vt){vt===null?W.matrix.copy(L.matrixWorld):(W.matrix.copy(vt.matrixWorld),W.matrix.invert(),W.matrix.multiply(L.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(L.projectionMatrix),W.projectionMatrixInverse.copy(L.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Xa*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(W){return g[W]};let et=null;function lt(W,L){if(h=L.getViewerPose(c||a),f=L,h!==null){let vt=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Tt=!1;vt.length!==k.cameras.length&&(k.cameras.length=0,Tt=!0);for(let At=0;At<vt.length;At++){let kt=vt[At],jt=null;if(p!==null)jt=p.getViewport(kt);else{let Te=u.getViewSubImage(d,kt);jt=Te.viewport,At===0&&(t.setRenderTargetTextures(_,Te.colorTexture,Te.depthStencilTexture),t.setRenderTarget(_))}let zt=F[At];zt===void 0&&(zt=new Be,zt.layers.enable(At),zt.viewport=new ve,F[At]=zt),zt.matrix.fromArray(kt.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(kt.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(jt.x,jt.y,jt.width,jt.height),At===0&&(k.matrix.copy(zt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Tt===!0&&k.cameras.push(zt)}let ct=n.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let At=u.getDepthInformation(vt[0]);At&&At.isValid&&At.texture&&m.init(At,n.renderState)}if(ct&&ct.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let At=0;At<vt.length;At++){let kt=vt[At].camera;if(kt){let jt=g[kt];jt||(jt=new Mr,g[kt]=jt);let zt=u.getCameraImage(kt);jt.sourceTexture=zt}}}}for(let vt=0;vt<b.length;vt++){let Tt=w[vt],ct=b[vt];Tt!==null&&ct!==void 0&&ct.update(Tt,L,c||a)}et&&et(W,L),L.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:L}),f=null}let It=new Bd;It.setAnimationLoop(lt),this.setAnimationLoop=function(W){et=W},this.dispose=function(){}}},Cv=new ue,Yd=new Wt;Yd.set(-1,0,0,0,1,0,0,0,1);function Pv(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Yc(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,x,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,x,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Qe&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Qe&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=t.get(g),M=x.envMap,_=x.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Yd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qe&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Lv(s,t,e,i){let n={},r={};function a(x,M){let _=M.program;i.uniformBlockBinding(x,_,n[x.id])}function o(x,M){let _=n[x.id];_===void 0&&(f(x),_=l(x),n[x.id]=_,x.addEventListener("dispose",m));let b=M.program;i.updateUBOMapping(x,b);let w=t.render.frame;r[x.id]!==w&&(c(x),r[x.id]=w)}function l(x){let M=s.createBuffer(),_=x.__size,b=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,_,b),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(x){let M=n[x.id],_=x.uniforms,b=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let w=0,y=_.length;w<y;w++){let T=_[w];if(Array.isArray(T))for(let P=0,R=T.length;P<R;P++)h(T[P],w,P,b);else h(T,w,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,M,_,b){if(d(x,M,_,b)===!0){let w=x.__offset,y=x.value;if(Array.isArray(y)){let T=0;for(let P=0;P<y.length;P++){let R=y[P],N=v(R,!0);u(R,x.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,x.__data)}}function u(x,M,_){typeof x=="number"||typeof x=="boolean"?M[_]=x:x.isMatrix3?(M[_]=x.elements[0],M[_+1]=x.elements[1],M[_+2]=x.elements[2],M[_+3]=0,M[_+4]=x.elements[3],M[_+5]=x.elements[4],M[_+6]=x.elements[5],M[_+7]=0,M[_+8]=x.elements[6],M[_+9]=x.elements[7],M[_+10]=x.elements[8],M[_+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-_),_):x.toArray(M,_)}function d(x,M,_,b){let w=x.value,y=M+"_"+_;if(Array.isArray(w)){b[y]===void 0&&(b[y]=[]);let T=b[y],P=!1;for(let R=0;R<w.length;R++)p(w[R],T,R)===!0&&(P=!0);return P}return p(w,b,y)}function p(x,M,_){if(M[_]===void 0)return typeof x=="number"||typeof x=="boolean"?M[_]=x:ArrayBuffer.isView(x)?M[_]=x.slice():M[_]=x.clone(),!0;{let b=M[_];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return M[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function f(x){let M=x.uniforms,_=0,b=16;for(let y=0,T=M.length;y<T;y++){let P=Array.isArray(M[y])?M[y]:[M[y]];for(let R=0,N=P.length;R<N;R++){let F=P[R],k=Array.isArray(F.value)?F.value:[F.value],C=Array.isArray(M[y])||Array.isArray(F.value),z=_;for(let G=0,Z=k.length;G<Z;G++){let H=k[G],q=v(H,C),et=_%b,lt=et%q.boundary,It=et+lt;_+=lt,It!==0&&b-It<q.storage&&(_+=b-It),G===0&&(z=_),_+=q.storage}let V=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new V((_-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}let w=_%b;return w>0&&(_+=b-w),x.__size=_,x.__cache={},this}function v(x,M){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(x){let M=x.target;M.removeEventListener("dispose",m),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function g(){for(let x in n)s.deleteBuffer(n[x]);n={},r={}}return{bind:a,update:o,dispose:g}}var Iv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function Dv(){return $i===null&&($i=new oi(Iv,16,16,Ln,Oi),$i.name="DFG_LUT",$i.minFilter=xe,$i.magFilter=xe,$i.wrapS=di,$i.wrapT=di,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var rl=class{constructor(t={}){let{canvas:e=rd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Ue}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let v=p,m=new Set([So,bo,Mo]),g=new Set([Ue,Ui,Us,jn,yo,_o]),x=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},b=null,w=null,y=[],T=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,F=null,k=null,C=null,z=null;this._outputColorSpace=Je;let V=0,G=0,Z=null,H=-1,q=null,et=new ve,lt=new ve,It=null,W=new Bt(0),L=0,vt=e.width,Tt=e.height,ct=1,K=null,St=null,At=new ve(0,0,vt,Tt),kt=new ve(0,0,vt,Tt),jt=!1,zt=new Sn,Te=new Za,fe=!1,Xe=!1,_e=new ue,pe=new O,ne=new ve,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ti=!1;function ei(){return Z===null?ct:1}let B=i;function De(E,U){return e.getContext(E,U)}let se,re,mt,me,Nt,Lt,A,S,X,ut,rt,dt,xt,tt,it,ft,I,nt,D,j,st,Q,ht;try{let E={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",gt,!1),B===null){let U="webgl2";if(B=De(U,E),B===null)throw De(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Et()}catch(E){throw e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Gt("WebGLRenderer: "+E.message),E}function Et(){se=new Wg(B),se.init(),st=new Ev(B,se),re=new Dg(B,se,t,st),mt=new wv(B,se),re.reversedDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),k=B.createFramebuffer(),C=B.createFramebuffer(),z=B.createFramebuffer(),me=new $g(B),Nt=new hv,Lt=new Tv(B,se,mt,Nt,re,st,me),A=new Gg(R),S=new Zp(B),Q=new Lg(B,S),X=new Xg(B,S,me,Q),ut=new Zg(B,X,S,Q,me),nt=new Yg(B,re,Lt),it=new Ng(Nt),rt=new cv(R,A,se,re,Q,it),dt=new Pv(R,Nt),xt=new dv,tt=new vv(se),I=new Pg(R,A,mt,ut,f,l),ft=new Sv(R,ut,re),ht=new Lv(B,me,re,mt),D=new Ig(B,se,me),j=new qg(B,se,me),me.programs=rt.programs,R.capabilities=re,R.extensions=se,R.properties=Nt,R.renderLists=xt,R.shadowMap=ft,R.state=mt,R.info=me}v!==Ue&&(P=new Jg(v,e.width,e.height,o,n,r));let at=new dh(R,B);this.xr=at,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=se.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=se.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(E){E!==void 0&&(ct=E,this.setSize(vt,Tt,!1))},this.getSize=function(E){return E.set(vt,Tt)},this.setSize=function(E,U,J=!0){if(at.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=E,Tt=U,e.width=Math.floor(E*ct),e.height=Math.floor(U*ct),J===!0&&(e.style.width=E+"px",e.style.height=U+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(vt*ct,Tt*ct).floor()},this.setDrawingBufferSize=function(E,U,J){vt=E,Tt=U,ct=J,e.width=Math.floor(E*J),e.height=Math.floor(U*J),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(v===Ue){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(et)},this.getViewport=function(E){return E.copy(At)},this.setViewport=function(E,U,J,$){E.isVector4?At.set(E.x,E.y,E.z,E.w):At.set(E,U,J,$),mt.viewport(et.copy(At).multiplyScalar(ei()).round())},this.getScissor=function(E){return E.copy(kt)},this.setScissor=function(E,U,J,$){E.isVector4?kt.set(E.x,E.y,E.z,E.w):kt.set(E,U,J,$),mt.scissor(lt.copy(kt).multiplyScalar(ei()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(E){mt.setScissorTest(jt=E)},this.setOpaqueSort=function(E){K=E},this.setTransparentSort=function(E){St=E},this.getClearColor=function(E){return E.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,J=!0){let $=0;if(E){let Y=!1;if(Z!==null){let Mt=Z.texture.format;Y=m.has(Mt)}if(Y){let Mt=Z.texture.type,Rt=g.has(Mt),_t=I.getClearColor(),wt=I.getClearAlpha(),Ft=_t.r,Xt=_t.g,Qt=_t.b;Rt?(x[0]=Ft,x[1]=Xt,x[2]=Qt,x[3]=wt,B.clearBufferuiv(B.COLOR,0,x)):(M[0]=Ft,M[1]=Xt,M[2]=Qt,M[3]=wt,B.clearBufferiv(B.COLOR,0,M))}else $|=B.COLOR_BUFFER_BIT}U&&($|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),I.dispose(),xt.dispose(),tt.dispose(),Lt.dispose(),Nt.dispose(),A.dispose(),ut.dispose(),X.dispose(),Q.dispose(),ht.dispose(),rt.dispose(),at.dispose(),at.removeEventListener("sessionstart",aa),at.removeEventListener("sessionend",Bn),zi.stop()};function yt(E){E.preventDefault(),qc("WebGLRenderer: Context Lost."),N=!0}function Ut(){qc("WebGLRenderer: Context Restored."),N=!1;let E=me.autoReset,U=ft.enabled,J=ft.autoUpdate,$=ft.needsUpdate,Y=ft.type;Et(),me.autoReset=E,ft.enabled=U,ft.autoUpdate=J,ft.needsUpdate=$,ft.type=Y}function gt(E){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Kt(E){let U=E.target;U.removeEventListener("dispose",Kt),de(U)}function de(E){Si(E),Nt.remove(E)}function Si(E){let U=Nt.get(E).programs;U!==void 0&&(U.forEach(function(J){rt.releaseProgram(J)}),E.isShaderMaterial&&rt.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,J,$,Y,Mt){U===null&&(U=Ie);let Rt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,_t=Wf(E,U,J,$,Y);mt.setMaterial($,Rt);let wt=J.index,Ft=1;if($.wireframe===!0){if(wt=X.getWireframeAttribute(J),wt===void 0)return;Ft=2}let Xt=J.drawRange,Qt=J.attributes.position,Ct=Xt.start*Ft,te=(Xt.start+Xt.count)*Ft;Mt!==null&&(Ct=Math.max(Ct,Mt.start*Ft),te=Math.min(te,(Mt.start+Mt.count)*Ft)),wt!==null?(Ct=Math.max(Ct,0),te=Math.min(te,wt.count)):Qt!=null&&(Ct=Math.max(Ct,0),te=Math.min(te,Qt.count));let Ne=te-Ct;if(Ne<0||Ne===1/0)return;Q.setup(Y,$,_t,J,wt);let be,Me=D;if(wt!==null&&(be=S.get(wt),Me=j,Me.setIndex(be)),Y.isMesh)$.wireframe===!0?(mt.setLineWidth($.wireframeLinewidth*ei()),Me.setMode(B.LINES)):Me.setMode(B.TRIANGLES);else if(Y.isLine){let ii=$.linewidth;ii===void 0&&(ii=1),mt.setLineWidth(ii*ei()),Y.isLineSegments?Me.setMode(B.LINES):Y.isLineLoop?Me.setMode(B.LINE_LOOP):Me.setMode(B.LINE_STRIP)}else Y.isPoints?Me.setMode(B.POINTS):Y.isSprite&&Me.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Me.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ii=Y._multiDrawStarts,Pt=Y._multiDrawCounts,ui=Y._multiDrawCount,le=wt?S.get(wt).bytesPerElement:1,zn=Nt.get($).currentProgram.getUniforms();for(let ni=0;ni<ui;ni++)zn.setValue(B,"_gl_DrawID",ni),Me.render(ii[ni]/le,Pt[ni])}else if(Y.isInstancedMesh)Me.renderInstances(Ct,Ne,Y.count);else if(J.isInstancedBufferGeometry){let ii=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Pt=Math.min(J.instanceCount,ii);Me.renderInstances(Ct,Ne,Pt)}else Me.render(Ct,Ne)};function Zs(E,U,J,$){F!==null&&E.isNodeMaterial&&F.setObject($,E),fe===!0&&it.setState(E,J,!1),E.transparent===!0&&E.side===li&&E.forceSinglePass===!1?(E.side=Qe,E.needsUpdate=!0,Hi(E,U,$),E.side=Cn,E.needsUpdate=!0,Hi(E,U,$),E.side=li):Hi(E,U,$)}this.compile=function(E,U,J=null){J===null&&(J=E),F!==null&&F.renderStart(E,U,J),w=tt.get(J),w.init(U),T.push(w),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),E!==J&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),Xe=this.localClippingEnabled,fe=it.init(this.clippingPlanes,Xe),fe===!0&&it.setGlobalState(this.clippingPlanes,U),F!==null&&ft.render(w.state.shadowsArray,J,U);let $=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Mt=Y.material;if(Mt)if(Array.isArray(Mt))for(let Rt=0;Rt<Mt.length;Rt++){let _t=Mt[Rt];Zs(_t,J,U,Y),$.add(_t)}else Zs(Mt,J,U,Y),$.add(Mt)}),w=T.pop(),F!==null&&F.renderEnd(),$},this.compileAsync=function(E,U,J=null){let $=this.compile(E,U,J);return new Promise(Y=>{function Mt(){if($.forEach(function(Rt){let wt=Nt.get(Rt).currentProgram;(wt===void 0||wt.isReady())&&$.delete(Rt)}),$.size===0){Y(E);return}setTimeout(Mt,10)}se.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let On=null;function Ks(E){On&&On(E)}function aa(){zi.stop()}function Bn(){zi.start()}let zi=new Bd;zi.setAnimationLoop(Ks),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(E){On=E,at.setAnimationLoop(E),E===null?zi.stop():zi.start()},at.addEventListener("sessionstart",aa),at.addEventListener("sessionend",Bn),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(E,U);let J=at.enabled===!0&&at.isPresenting===!0,$=P!==null&&(Z===null||J)&&P.begin(R,Z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(U),U=at.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,U,Z),w=tt.get(E,T.length),w.init(U),w.state.textureUnits=Lt.getTextureUnits(),T.push(w),_e.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Te.setFromArrayCamera(U):zt.setFromProjectionMatrix(_e,Ti,U.reversedDepth),Xe=this.localClippingEnabled,fe=it.init(this.clippingPlanes,Xe),b=xt.get(E,y.length),b.init(),y.push(b),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Rt=R.xr.getDepthSensingMesh();Rt!==null&&dn(Rt,U,-1/0,R.sortObjects)}dn(E,U,0,R.sortObjects),b.finish(),F!==null&&F.updateLights(w.state.lightsArray),R.sortObjects===!0&&b.sort(K,St),ti=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ti&&I.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),fe===!0&&it.beginShadows();let Y=w.state.shadowsArray;if(ft.render(Y,E,U),fe===!0&&it.endShadows(),($&&P.hasRenderPass())===!1){let Rt=b.opaque,_t=b.transmissive;if(w.setupLights(),U.isArrayCamera){let wt=U.cameras;if(_t.length>0)for(let Ft=0,Xt=wt.length;Ft<Xt;Ft++){let Qt=wt[Ft];Js(Rt,_t,E,Qt)}ti&&I.render(E);for(let Ft=0,Xt=wt.length;Ft<Xt;Ft++){let Qt=wt[Ft];kn(b,E,Qt,Qt.viewport)}}else _t.length>0&&Js(Rt,_t,E,U),ti&&I.render(E),kn(b,E,U)}Z!==null&&G===0&&(Lt.updateMultisampleRenderTarget(Z),Lt.updateRenderTargetMipmap(Z)),$&&P.end(R),E.isScene===!0&&E.onAfterRender(R,E,U),Q.resetDefaultState(),H=-1,q=null,T.pop(),T.length>0?(w=T[T.length-1],Lt.setTextureUnits(w.state.textureUnits),fe===!0&&it.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?b=y[y.length-1]:b=null,F!==null&&F.renderEnd()};function dn(E,U,J,$){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let Rt=U.isArrayCamera?Te:zt;if(!E.frustumCulled||E.intersectsFrustum(Rt)){$&&ne.setFromMatrixPosition(E.matrixWorld).applyMatrix4(_e);let _t=ut.update(E),wt=E.material;wt.visible&&b.push(E,_t,wt,J,ne.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){let Rt=U.isArrayCamera?Te:zt;if(!E.frustumCulled||E.intersectsFrustum(Rt)){let _t=ut.update(E),wt=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ne.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),ne.copy(_t.boundingSphere.center)),ne.applyMatrix4(E.matrixWorld).applyMatrix4(_e)),Array.isArray(wt)){let Ft=_t.groups;for(let Xt=0,Qt=Ft.length;Xt<Qt;Xt++){let Ct=Ft[Xt],te=wt[Ct.materialIndex];te&&te.visible&&b.push(E,_t,te,J,ne.z,Ct,U)}}else wt.visible&&b.push(E,_t,wt,J,ne.z,null,U)}}}let Mt=E.children;for(let Rt=0,_t=Mt.length;Rt<_t;Rt++)dn(Mt[Rt],U,J,$)}function kn(E,U,J,$){let{opaque:Y,transmissive:Mt,transparent:Rt}=E;w.setupLightsView(J),fe===!0&&it.setGlobalState(R.clippingPlanes,J),$&&mt.viewport(et.copy($)),Y.length>0&&Pi(Y,U,J),Mt.length>0&&Pi(Mt,U,J),Rt.length>0&&Pi(Rt,U,J),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Js(E,U,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[$.id]===void 0){let Ct=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[$.id]=new fi(1,1,{generateMipmaps:!0,type:Ct?Oi:Ue,minFilter:Ze,samples:Math.max(4,re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let Mt=w.state.transmissionRenderTarget[$.id],Rt=$.viewport||et;Mt.setSize(Rt.z*R.transmissionResolutionScale,Rt.w*R.transmissionResolutionScale);let _t=R.getRenderTarget(),wt=R.getActiveCubeFace(),Ft=R.getActiveMipmapLevel();R.setRenderTarget(Mt),R.getClearColor(W),L=R.getClearAlpha(),L<1&&R.setClearColor(16777215,.5),R.clear(),ti&&I.render(J);let Xt=R.toneMapping;R.toneMapping=qi;let Qt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),w.setupLightsView($),fe===!0&&it.setGlobalState(R.clippingPlanes,$),Pi(E,J,$),Lt.updateMultisampleRenderTarget(Mt),Lt.updateRenderTargetMipmap(Mt),se.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let te=0,Ne=U.length;te<Ne;te++){let be=U[te],{object:Me,geometry:ii,material:Pt,group:ui}=be;if(Pt.side===li&&Me.layers.test($.layers)){let le=Pt.side;Pt.side=Qe,Pt.needsUpdate=!0,js(Me,J,$,ii,Pt,ui),Pt.side=le,Pt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Lt.updateMultisampleRenderTarget(Mt),Lt.updateRenderTargetMipmap(Mt))}R.setRenderTarget(_t,wt,Ft),R.setClearColor(W,L),Qt!==void 0&&($.viewport=Qt),R.toneMapping=Xt}function Pi(E,U,J){let $=U.isScene===!0?U.overrideMaterial:null;for(let Y=0,Mt=E.length;Y<Mt;Y++){let Rt=E[Y],{object:_t,geometry:wt,group:Ft}=Rt,Xt=Rt.material;Xt.allowOverride===!0&&$!==null&&(Xt=$),_t.layers.test(J.layers)&&js(_t,U,J,wt,Xt,Ft)}}function js(E,U,J,$,Y,Mt){F!==null&&Y.isNodeMaterial&&F.setObject(E,Y),E.onBeforeRender(R,U,J,$,Y,Mt),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(R,U,J,$,E,Mt),Y.transparent===!0&&Y.side===li&&Y.forceSinglePass===!1?(Y.side=Qe,Y.needsUpdate=!0,R.renderBufferDirect(J,U,$,Y,E,Mt),Y.side=Cn,Y.needsUpdate=!0,R.renderBufferDirect(J,U,$,Y,E,Mt),Y.side=li):R.renderBufferDirect(J,U,$,Y,E,Mt),E.onAfterRender(R,U,J,$,Y,Mt)}function Vl(E){let U=0;for(let J of E)J.texture!==null&&U++;return U}function Hi(E,U,J){U.isScene!==!0&&(U=Ie);let $=Nt.get(E),Y=w.state.lights,Mt=w.state.shadowsArray,Rt=Y.state.version,_t=rt.getParameters(E,Y.state,Mt,U,J,w.state.lightProbeGridArray),wt=rt.getProgramCacheKey(_t),Ft=$.programs;$.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,$.fog=U.fog;let Xt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;$.envMap=A.get(E.envMap||$.environment,Xt),$.envMapRotation=$.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Ft===void 0&&(E.addEventListener("dispose",Kt),Ft=new Map,$.programs=Ft,$.programVariants=new Map);let Qt=Ft.get(wt);if(Qt!==void 0){if($.currentProgram===Qt&&$.lightsStateVersion===Rt)return Wh(E,_t),Qt}else _t.uniforms=rt.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,J,_t),E.onBeforeCompile(_t,R),Qt=rt.acquireProgram(_t,wt),Ft.set(wt,Qt),$.uniforms=_t.uniforms;let Ct=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ct.clippingPlanes=it.uniform),Wh(E,_t),$.needsLights=qf(E),$.lightsStateVersion=Rt,$.needsLights&&(Ct.ambientLightColor.value=Y.state.ambient,Ct.lightProbe.value=Y.state.probe,Ct.sunLights.value=Y.state.sun,Ct.sunLightShadows.value=Y.state.sunShadow,Ct.directionalLights.value=Y.state.directional,Ct.directionalLightShadows.value=Y.state.directionalShadow,Ct.spotLights.value=Y.state.spot,Ct.spotLightShadows.value=Y.state.spotShadow,Ct.rectAreaLights.value=Y.state.rectArea,Ct.ltc_1.value=Y.state.rectAreaLTC1,Ct.ltc_2.value=Y.state.rectAreaLTC2,Ct.pointLights.value=Y.state.point,Ct.pointLightShadows.value=Y.state.pointShadow,Ct.hemisphereLights.value=Y.state.hemi,Ct.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ct.sunShadowCascade.value=Y.state.sunShadowCascade,Ct.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ct.spotLightMatrix.value=Y.state.spotLightMatrix,Ct.spotLightMap.value=Y.state.spotLightMap,Ct.pointShadowMatrix.value=Y.state.pointShadowMatrix),$.numLightProbeGrids=Vl(w.state.lightProbeGridArray),$.currentProgram=Qt,$.uniformsList=null,Qt}function Gf(E,U,J,$,Y){let Mt=Nt.get(E),Rt=Mt.currentProgram.id+","+$+","+Y,_t=Mt.programVariants.get(Rt);return _t===void 0?(_t=Hi(E,U,J),Mt.programVariants.set(Rt,_t)):(Mt.currentProgram=_t,Mt.uniformsList=null,Mt.outputColorSpace=$,Mt.toneMapping=Y),_t}function Gh(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=Os.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Wh(E,U){let J=Nt.get(E);J.outputColorSpace=U.outputColorSpace,J.batching=U.batching,J.batchingColor=U.batchingColor,J.instancing=U.instancing,J.instancingColor=U.instancingColor,J.instancingMorph=U.instancingMorph,J.skinning=U.skinning,J.morphTargets=U.morphTargets,J.morphNormals=U.morphNormals,J.morphColors=U.morphColors,J.morphTargetsCount=U.morphTargetsCount,J.numClippingPlanes=U.numClippingPlanes,J.numIntersection=U.numClipIntersection,J.vertexAlphas=U.vertexAlphas,J.vertexTangents=U.vertexTangents,J.toneMapping=U.toneMapping}function Wf(E,U,J,$,Y){U.isScene!==!0&&(U=Ie),Lt.resetTextureUnits();let Mt=U.fog,Rt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?U.environment:null,_t=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ee.workingColorSpace,wt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ft=A.get($.envMap||Rt,wt),Xt=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Qt=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ct=!!J.morphAttributes.position,te=!!J.morphAttributes.normal,Ne=!!J.morphAttributes.color,be=qi;$.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(be=R.toneMapping);let Me=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ii=Me!==void 0?Me.length:0,Pt=Nt.get($),ui=w.state.lights;if(fe===!0&&(Xe===!0||E!==q)){let Ee=E===q&&$.id===H;it.setState($,E,Ee)}let le=!1,zn=!1;$.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==ui.state.version||Y.isBatchedMesh&&Pt.batching===!1||!Y.isBatchedMesh&&Pt.batching===!0||Y.isBatchedMesh&&Pt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Pt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Pt.instancing===!1||!Y.isInstancedMesh&&Pt.instancing===!0||Y.isSkinnedMesh&&Pt.skinning===!1||!Y.isSkinnedMesh&&Pt.skinning===!0||Y.isInstancedMesh&&Pt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Pt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Pt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Pt.instancingMorph===!1&&Y.morphTexture!==null||Pt.envMap!==Ft||$.fog===!0&&Pt.fog!==Mt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==it.numPlanes||Pt.numIntersection!==it.numIntersection)||Pt.vertexAlphas!==Xt||Pt.vertexTangents!==Qt||Pt.morphTargets!==Ct||Pt.morphNormals!==te||Pt.morphColors!==Ne||Pt.morphTargetsCount!==ii||Pt.numLightProbeGrids!==Vl(w.state.lightProbeGridArray)?le=!0:(Pt.outputColorSpace!==_t||Pt.toneMapping!==be)&&(zn=!0):(le=!0,Pt.__version=$.version);let ni=Pt.currentProgram;(le===!0||zn===!0)&&(ni=zn===!0?Gf($,U,Y,_t,be):Hi($,U,Y),F&&$.isNodeMaterial&&F.onUpdateProgram($,ni,Pt));let oa=!1,fn=!1,Hn=!1,ae=ni.getUniforms(),Ke=Pt.uniforms;if(mt.useProgram(ni.program)&&(oa=!0,fn=!0,Hn=!0),$.id!==H&&(H=$.id,fn=!0),oa||q!==E){mt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ae.setValue(B,"projectionMatrix",E.projectionMatrix),ae.setValue(B,"viewMatrix",E.matrixWorldInverse);let qe=ae.map.cameraPosition;qe!==void 0&&qe.setValue(B,pe.setFromMatrixPosition(E.matrixWorld)),re.logarithmicDepthBuffer&&ae.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ae.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,fn=!0,Hn=!0)}if(Pt.needsLights&&(ui.state.sunShadowMap.length>0&&ae.setValue(B,"sunShadowMap",ui.state.sunShadowMap,Lt),ui.state.directionalShadowMap.length>0&&ae.setValue(B,"directionalShadowMap",ui.state.directionalShadowMap,Lt),ui.state.spotShadowMap.length>0&&ae.setValue(B,"spotShadowMap",ui.state.spotShadowMap,Lt),ui.state.pointShadowMap.length>0&&ae.setValue(B,"pointShadowMap",ui.state.pointShadowMap,Lt)),Y.isSkinnedMesh){ae.setOptional(B,Y,"bindMatrix"),ae.setOptional(B,Y,"bindMatrixInverse");let Ee=Y.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),ae.setValue(B,"boneTexture",Ee.boneTexture,Lt))}Y.isBatchedMesh&&(ae.setOptional(B,Y,"batchingTexture"),ae.setValue(B,"batchingTexture",Y._matricesTexture,Lt),ae.setOptional(B,Y,"batchingIdTexture"),ae.setValue(B,"batchingIdTexture",Y._indirectTexture,Lt),ae.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ae.setValue(B,"batchingColorTexture",Y._colorsTexture,Lt));let Li=J.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&nt.update(Y,J,ni),(fn||Pt.receiveShadow!==Y.receiveShadow)&&(Pt.receiveShadow=Y.receiveShadow,ae.setValue(B,"receiveShadow",Y.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&U.environment!==null&&(Ke.envMapIntensity.value=U.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=Dv()),fn){if(ae.setValue(B,"toneMappingExposure",R.toneMappingExposure),Pt.needsLights&&Xf(Ke,Hn),Mt&&$.fog===!0&&dt.refreshFogUniforms(Ke,Mt),dt.refreshMaterialUniforms(Ke,$,ct,Tt,w.state.transmissionRenderTarget[E.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Ee=_,qe=0;for(let Zi of w.state.lightProbeGridArray)Zi.texture!==null&&(Ee.textures[qe]=Zi.texture,Ee.min[qe]=Zi.boundingBox.min,Ee.max[qe]=Zi.boundingBox.max,Ee.resolution[qe]=Zi.resolution,qe++);for(let Zi in Ee)Ee[Zi].length=qe;Ke.probesSH.value=Ee.textures,Ke.probesMin.value=Ee.min,Ke.probesMax.value=Ee.max,Ke.probesResolution.value=Ee.resolution}Os.upload(B,Gh(Pt),Ke,Lt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Os.upload(B,Gh(Pt),Ke,Lt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ae.setValue(B,"center",Y.center),ae.setValue(B,"modelViewMatrix",Y.modelViewMatrix),ae.setValue(B,"normalMatrix",Y.normalMatrix),ae.setValue(B,"modelMatrix",Y.matrixWorld),$.uniformsGroups!==void 0){let Ee=$.uniformsGroups;for(let qe=0,Zi=Ee.length;qe<Zi;qe++){let qh=Ee[qe];ht.update(qh,ni),ht.bind(qh,ni)}}return ni}function Xf(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function qf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(E,U,J){let $=Nt.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Nt.get(E.texture).__webglTexture=U,Nt.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:J,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let J=Nt.get(E);J.__webglFramebuffer=U,J.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,J=0){Z=E,V=U,G=J;let $=null,Y=!1,Mt=!1;if(E){let _t=Nt.get(E);if(_t.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(B.FRAMEBUFFER,_t.__webglFramebuffer),et.copy(E.viewport),lt.copy(E.scissor),It=E.scissorTest,mt.viewport(et),mt.scissor(lt),mt.setScissorTest(It),H=-1;return}else if(_t.__webglFramebuffer===void 0)Lt.setupRenderTarget(E);else if(_t.__hasExternalTextures)Lt.rebindTextures(E,Nt.get(E.texture).__webglTexture,Nt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Xt=E.depthTexture;if(_t.__boundDepthTexture!==Xt){if(Xt!==null&&Nt.has(Xt)&&(E.width!==Xt.image.width||E.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Lt.setupDepthRenderbuffer(E)}}let wt=E.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(Mt=!0);let Ft=Nt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ft[U])?$=Ft[U][J]:$=Ft[U],Y=!0):E.samples>0&&Lt.useMultisampledRTT(E)===!1?$=Nt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ft)?$=Ft[J]:$=Ft,et.copy(E.viewport),lt.copy(E.scissor),It=E.scissorTest}else et.copy(At).multiplyScalar(ct).floor(),lt.copy(kt).multiplyScalar(ct).floor(),It=jt;if(J!==0&&($=k),mt.bindFramebuffer(B.FRAMEBUFFER,$)&&mt.drawBuffers(E,$),mt.viewport(et),mt.scissor(lt),mt.setScissorTest(It),Y){let _t=Nt.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,_t.__webglTexture,J)}else if(Mt){let _t=U;for(let wt=0;wt<E.textures.length;wt++){let Ft=Nt.get(E.textures[wt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+wt,Ft.__webglTexture,J,_t)}}else if(E!==null&&J!==0){let _t=Nt.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_t.__webglTexture,J)}H=-1};function Xh(E){let U=Nt.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=re.textureFormatReadable(E.format),U.__typeReadable=re.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,J,$,Y,Mt,Rt,_t=0){if(!(E&&E.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt],Array.isArray(wt)&&(wt=wt[0])),wt){mt.bindFramebuffer(B.FRAMEBUFFER,wt);try{let Ft=E.textures[_t],Xt=Ft.format,Qt=Ft.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_t);let Ct=Xh(Ft);if(Ct.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-$&&J>=0&&J<=E.height-Y&&B.readPixels(U,J,$,Y,st.convert(Xt),st.convert(Qt),Mt)}finally{let Ft=Z!==null?Nt.get(Z).__webglFramebuffer:null;mt.bindFramebuffer(B.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(E,U,J,$,Y,Mt,Rt,_t=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt],Array.isArray(wt)&&(wt=wt[0])),wt)if(U>=0&&U<=E.width-$&&J>=0&&J<=E.height-Y){mt.bindFramebuffer(B.FRAMEBUFFER,wt);let Ft=E.textures[_t],Xt=Ft.format,Qt=Ft.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_t);let Ct=Xh(Ft);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,te),B.bufferData(B.PIXEL_PACK_BUFFER,Mt.byteLength,B.STREAM_READ),B.readPixels(U,J,$,Y,st.convert(Xt),st.convert(Qt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ne=Z!==null?Nt.get(Z).__webglFramebuffer:null;mt.bindFramebuffer(B.FRAMEBUFFER,Ne);let be=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await od(B,be,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,te),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Mt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(te),B.deleteSync(be),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,J=0){let $=Math.pow(2,-J),Y=Math.floor(E.image.width*$),Mt=Math.floor(E.image.height*$),Rt=U!==null?U.x:0,_t=U!==null?U.y:0;Lt.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,Rt,_t,Y,Mt),mt.unbindTexture()},this.copyTextureToTexture=function(E,U,J=null,$=null,Y=0,Mt=0){let Rt,_t,wt,Ft,Xt,Qt,Ct,te,Ne,be=E.isCompressedTexture?E.mipmaps[Mt]:E.image;if(J!==null)Rt=J.max.x-J.min.x,_t=J.max.y-J.min.y,wt=J.isBox3?J.max.z-J.min.z:1,Ft=J.min.x,Xt=J.min.y,Qt=J.isBox3?J.min.z:0;else{let ae=Math.pow(2,-Y);Rt=Math.floor(be.width*ae),_t=Math.floor(be.height*ae),E.isDataArrayTexture?wt=be.depth:E.isData3DTexture?wt=Math.floor(be.depth*ae):wt=1,Ft=0,Xt=0,Qt=0}$!==null?(Ct=$.x,te=$.y,Ne=$.z):(Ct=0,te=0,Ne=0);let Me=st.convert(U.format),ii=st.convert(U.type),Pt;U.isData3DTexture?(Lt.setTexture3D(U,0),Pt=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Lt.setTexture2DArray(U,0),Pt=B.TEXTURE_2D_ARRAY):(Lt.setTexture2D(U,0),Pt=B.TEXTURE_2D),mt.activeTexture(B.TEXTURE0),mt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),mt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),mt.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let ui=mt.getParameter(B.UNPACK_ROW_LENGTH),le=mt.getParameter(B.UNPACK_IMAGE_HEIGHT),zn=mt.getParameter(B.UNPACK_SKIP_PIXELS),ni=mt.getParameter(B.UNPACK_SKIP_ROWS),oa=mt.getParameter(B.UNPACK_SKIP_IMAGES);mt.pixelStorei(B.UNPACK_ROW_LENGTH,be.width),mt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,be.height),mt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ft),mt.pixelStorei(B.UNPACK_SKIP_ROWS,Xt),mt.pixelStorei(B.UNPACK_SKIP_IMAGES,Qt);let fn=E.isDataArrayTexture||E.isData3DTexture,Hn=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let ae=Nt.get(E),Ke=Nt.get(U),Li=Nt.get(ae.__renderTarget),Ee=Nt.get(Ke.__renderTarget);mt.bindFramebuffer(B.READ_FRAMEBUFFER,Li.__webglFramebuffer),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let qe=0;qe<wt;qe++)fn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.get(E).__webglTexture,Y,Qt+qe),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.get(U).__webglTexture,Mt,Ne+qe)),B.blitFramebuffer(Ft,Xt,Ft+Rt,Xt+_t,Ct,te,Ct+Rt,te+_t,B.DEPTH_BUFFER_BIT,B.NEAREST);mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Nt.has(E)){let ae=Nt.get(E),Ke=Nt.get(U);mt.bindFramebuffer(B.READ_FRAMEBUFFER,C),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,z);for(let Li=0;Li<wt;Li++)fn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ae.__webglTexture,Y,Qt+Li):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ae.__webglTexture,Y),Hn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ke.__webglTexture,Mt,Ne+Li):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ke.__webglTexture,Mt),Y!==0?B.blitFramebuffer(Ft,Xt,Ft+Rt,Xt+_t,Ct,te,Ct+Rt,te+_t,B.COLOR_BUFFER_BIT,B.NEAREST):Hn?B.copyTexSubImage3D(Pt,Mt,Ct,te,Ne+Li,Ft,Xt,Rt,_t):B.copyTexSubImage2D(Pt,Mt,Ct,te,Ft,Xt,Rt,_t);mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Hn?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Pt,Mt,Ct,te,Ne,Rt,_t,wt,Me,ii,be.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(Pt,Mt,Ct,te,Ne,Rt,_t,wt,Me,be.data):B.texSubImage3D(Pt,Mt,Ct,te,Ne,Rt,_t,wt,Me,ii,be):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Mt,Ct,te,Rt,_t,Me,ii,be.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Mt,Ct,te,be.width,be.height,Me,be.data):B.texSubImage2D(B.TEXTURE_2D,Mt,Ct,te,Rt,_t,Me,ii,be);mt.pixelStorei(B.UNPACK_ROW_LENGTH,ui),mt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,le),mt.pixelStorei(B.UNPACK_SKIP_PIXELS,zn),mt.pixelStorei(B.UNPACK_SKIP_ROWS,ni),mt.pixelStorei(B.UNPACK_SKIP_IMAGES,oa),Mt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(Pt),mt.unbindTexture()},this.initRenderTarget=function(E){Nt.get(E).__webglFramebuffer===void 0&&Lt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Lt.setTextureCube(E,0):E.isData3DTexture?Lt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Lt.setTexture2DArray(E,0):Lt.setTexture2D(E,0),mt.unbindTexture()},this.resetState=function(){V=0,G=0,Z=null,mt.reset(),Q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var pt=Math.PI/180,ts=9.81,ot=(s,t,e)=>s<t?t:s>e?e:s,zs=(s,t,e)=>s+(t-s)*e,Ht=(s,t,e)=>{let i=ot((e-s)/(t-s),0,1);return i*i*(3-2*i)},Nv=s=>(s%360+360)%360,_i=s=>(s=(s+Math.PI)%(2*Math.PI),s<0&&(s+=2*Math.PI),s-Math.PI),Pe=(s,t,e,i)=>s+(t-s)*(1-Math.exp(-i/Math.max(e,1e-4))),Fv=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],Bi=s=>Fv[Math.round(Nv(s)/22.5)%16];function fh(s,t,e){let i=!1;for(let n=0,r=e.length-1;n<e.length;r=n++){let a=e[n][0],o=e[n][1],l=e[r][0],c=e[r][1];o>t!=c>t&&s<(l-a)*(t-o)/(c-o+1e-12)+a&&(i=!i)}return i}function Zd(s,t,e){let i=1/0;for(let n=0,r=e.length-1;n<e.length;r=n++)i=Math.min(i,Uv(s,t,e[r][0],e[r][1],e[n][0],e[n][1]));return fh(s,t,e)?0:i}function Uv(s,t,e,i,n,r){let a=n-e,o=r-i,l=a*a+o*o,c=l>0?((s-e)*a+(t-i)*o)/l:0;return c=ot(c,0,1),Math.hypot(s-(e+c*a),t-(i+c*o))}function Ov(s,t,e){let i=e>>>0||1,n=()=>(i=i*1664525+1013904223>>>0)/4294967296,r=new Float32Array(t*t);for(let o=0;o<r.length;o++)r[o]=n();let a=new Float32Array(s*s);for(let o=0;o<s;o++){let l=o/s*t,c=Math.floor(l),h=l-c,u=h*h*(3-2*h);for(let d=0;d<s;d++){let p=d/s*t,f=Math.floor(p),v=p-f,m=v*v*(3-2*v),g=f%t,x=(f+1)%t,M=c%t,_=(c+1)%t,b=r[M*t+g],w=r[M*t+x],y=r[_*t+g],T=r[_*t+x];a[o*s+d]=(b*(1-m)+w*m)*(1-u)+(y*(1-m)+T*m)*u}}return a}function In(s,t,e,i){let n=new Float32Array(s*s),r=1,a=0,o=t;for(let l=0;l<e;l++){let c=Ov(s,o,i+l*101);for(let h=0;h<n.length;h++)n[h]+=c[h]*r;a+=r,r*=.5,o*=2}for(let l=0;l<n.length;l++)n[l]/=a;return n}function we(s,t=0){return Number.isFinite(s)?s.toFixed(t):"\u2013"}function ll(s,t=1){if(!Number.isFinite(s))return"\u2013";let e=s.toFixed(t);return s>0?"+"+e:e.replace("-0.0","0.0")}function ki(s){let t=(Math.round(s)%1440+1440)%1440;return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")}var Bv=[(s,t,e)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${s}/${e}/${t}`,(s,t,e)=>`https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${s}/${e}/${t}`];var Mi={x0:-5600,x1:2600,y0:-3900,y1:4900},cl=(s,t)=>(s+180)/360*2**t,ph=(s,t)=>{let e=s*Math.PI/180;return(1-Math.log(Math.tan(e)+1/Math.cos(e))/Math.PI)/2*2**t};function kv(){let s=new oi(new Uint8Array([0,0,0,0]),1,1,ke);return s.needsUpdate=!0,s}function zv(){return{tex:{value:kv()},u:{value:new qt(0,0)},v:{value:new O(0,0,0)},on:{value:0}}}var hl=class{constructor(t,e){this.renderer=t,this.o=e,this.mix={value:0},this.layers={},this.status="idle",this.loaded=0,this.total=0,this.failed=0}layer(t){var e;return(e=this.layers)[t]||(e[t]=zv())}plan(t,e){let i=this.o,n=i.lon+t.x0/i.kx,r=i.lon+t.x1/i.kx,a=i.lat+t.y0/i.ky,o=i.lat+t.y1/i.ky,l=Math.floor(cl(n,e)),c=Math.floor(cl(r,e)),h=Math.floor(ph(o,e)),u=Math.floor(ph(a,e)),d=c-l+1,p=u-h+1,f=cl(i.lon,e),v=cl(i.lon+1/i.kx,e)-f,m=(f-l)/d,g=v/d,x=z=>1-(ph(i.lat+z/i.ky,e)-h)/p,M=t.y0,_=(t.y0+t.y1)/2,b=t.y1,w=x(M),y=x(_),T=x(b),P=(M-_)*(M-b),R=(_-M)*(_-b),N=(b-M)*(b-_),F=w/P+y/R+T/N,k=-(w*(_+b))/P-y*(M+b)/R-T*(M+_)/N,C=w*_*b/P+y*M*b/R+T*M*_/N;return{z:e,tx0:l,ty0:h,nx:d,ny:p,uA:m,uB:g,c0:C,c1:k,c2:F}}async loadLayer(t,e,i,n,r){let a=this.plan(e,i),o=this.layer(t),l=1,c=Math.max(a.nx,a.ny)*256;c>n&&(l=n/c);let h=Math.floor(256*l),u=document.createElement("canvas");u.width=a.nx*h,u.height=a.ny*h;let d=u.getContext("2d"),p=[];for(let M=0;M<a.ny;M++)for(let _=0;_<a.nx;_++)p.push([_,M]);this.total+=p.length;let f=0,v=async([M,_])=>{for(let b of Bv)try{let w=await Hv(b(i,a.tx0+M,a.ty0+_));d.drawImage(w,M*h,_*h,h,h),f++;break}catch{}this.loaded++,r&&r(this.loaded,this.total)},m=0,g=async()=>{for(;m<p.length;)await v(p[m++])};if(await Promise.all(Array.from({length:8},g)),this.failed+=p.length-f,f===0)return!1;let x=new yr(u);return x.colorSpace=Je,x.generateMipmaps=!0,x.minFilter=Ze,x.magFilter=xe,x.wrapS=x.wrapT=di,x.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),x.needsUpdate=!0,o.tex.value=x,o.u.value.set(a.uA,a.uB),o.v.value.set(a.c0,a.c1,a.c2),o.on.value=1,o.canvas=u,!0}async load(t,e,i){if(this.status==="loading"||this.status==="ready")return this.status==="ready";this.status="loading";let n=t.near,r=t.far,a=Math.min(this.renderer.capabilities.maxTextureSize,8192),o={x0:n.x0,x1:n.x1,y0:n.y0,y1:n.y1},l={x0:r.x0,x1:r.x1,y0:r.y0,y1:r.y1},c=e==="alta"?16:e==="media"?15:0;return(await Promise.all([this.loadLayer("near",o,14,a,i),this.loadLayer("far",l,e==="alta"?12:11,a,i)]))[0]?(c&&await this.loadLayer("core",Mi,c,a,i),this.status="ready",!0):(this.status="failed",!1)}};function Hv(s){return new Promise((t,e)=>{let i=new Image;i.crossOrigin="anonymous",i.decoding="async";let n=setTimeout(()=>e(new Error("timeout")),15e3);i.onload=()=>{clearTimeout(n),t(i)},i.onerror=()=>{clearTimeout(n),e(new Error("tile"))},i.src=s})}var ul=s=>s.map(t=>`
  uniform sampler2D uSat_${t}; uniform vec2 uSatU_${t}; uniform vec3 uSatV_${t}; uniform float uSatOn_${t};
  vec4 sat_${t}(vec2 p) {
    vec2 uv = vec2(uSatU_${t}.x + uSatU_${t}.y * p.x, uSatV_${t}.x + p.y * (uSatV_${t}.y + uSatV_${t}.z * p.y));
    vec2 e = smoothstep(vec2(0.0), vec2(0.012), uv) * smoothstep(vec2(1.0), vec2(0.988), uv);
    vec4 c = texture2D(uSat_${t}, clamp(uv, 0.0, 1.0));
    c.a *= e.x * e.y * uSatOn_${t};
    return c;
  }`).join(`
`);function dl(s,t,e){for(let i of e){let n=t.layer(i);s.uniforms["uSat_"+i]=n.tex,s.uniforms["uSatU_"+i]=n.u,s.uniforms["uSatV_"+i]=n.v,s.uniforms["uSatOn_"+i]=n.on}s.uniforms.uSatMix=t.mix}var ye={SEA:0,BEACH:1,TOWN:2,CROP:3,GRASS:4,SCRUB:5,WOOD:6,ROCK:7,GRAVEL:8,ROAD:9,RAIL:10,PITCH:11},Kd=["mare","spiaggia","paese","coltivi","prato","macchia","bosco","roccia","greto","strada","ferrovia","decollo"],fl=class{constructor(t,e){this.nx=t.nx,this.ny=t.ny,this.dx=t.dx,this.x0=t.x0,this.y0=t.y0,this.x1=t.x0+(t.nx-1)*t.dx,this.y1=t.y0+(t.ny-1)*t.dx;let i=new Float32Array(e.length);for(let a=0;a<e.length;a++)i[a]=e[a]*.1-500;this.h=i;let n=1/0,r=-1/0;for(let a=0;a<i.length;a++)i[a]<n&&(n=i[a]),i[a]>r&&(r=i[a]);this.min=n,this.max=r}inside(t,e,i=0){return t>=this.x0+i&&t<=this.x1-i&&e>=this.y0+i&&e<=this.y1-i}at(t,e){return t=ot(t,0,this.nx-1),e=ot(e,0,this.ny-1),this.h[e*this.nx+t]}height(t,e){let i=(t-this.x0)/this.dx,n=(e-this.y0)/this.dx;i=ot(i,0,this.nx-1.0001),n=ot(n,0,this.ny-1.0001);let r=i|0,a=n|0,o=i-r,l=n-a,c=a*this.nx+r,h=this.h,u=this.nx;return(h[c]*(1-o)+h[c+1]*o)*(1-l)+(h[c+u]*(1-o)+h[c+u+1]*o)*l}},gh=class{constructor(t,e,i,n){this.meta=t,this.near=e,this.far=i,this.landcover=n}height(t,e){return this.near.inside(t,e)?this.near.height(t,e):this.far.height(t,e)}grad(t,e,i=15){let n=(this.height(t+i,e)-this.height(t-i,e))/(2*i),r=(this.height(t,e+i)-this.height(t,e-i))/(2*i);return[n,r]}slopeDeg(t,e){let[i,n]=this.grad(t,e);return Math.atan(Math.hypot(i,n))*57.2958}normal(t,e,i){let[n,r]=this.grad(t,e);return i.set(-n,1,r).normalize(),i}landClass(t,e){let i=this.near;if(!i.inside(t,e))return this.height(t,e)<0?ye.SEA:-1;let n=Math.round((t-i.x0)/i.dx),r=Math.round((e-i.y0)/i.dx);return this.landcover[r*i.nx+n]}isSea(t,e){return this.height(t,e)<.05}raycast(t,e,i,n,r,a,o=6e3,l=6){let c=0,h=t,u=e,d=i,p=this.height(t,e);if(i<p)return null;for(;c<o;){let f=Math.max(l,(d-p)*.4);c+=f;let v=t+n*c,m=e+r*c,g=i+a*c,x=Math.max(this.height(v,m),0);if(g<=x){let M=c-f,_=c;for(let b=0;b<8;b++){let w=(M+_)/2,y=i+a*w,T=Math.max(this.height(t+n*w,e+r*w),0);y<=T?_=w:M=w}return{t:_,x:t+n*_,y:e+r*_,z:i+a*_}}h=v,u=m,d=g,p=x}return null}};async function mh(s,t){let e=await fetch(s);if(!e.ok)throw new Error("Impossibile caricare "+s);let i=(await e.text()).trim(),n=atob(i),r=new Uint8Array(n.length);for(let a=0;a<n.length;a++)r[a]=n.charCodeAt(a);return t&&t(),r.buffer}async function Jd(s,t){let e=await(await fetch(s+"terrain.json")).json(),[i,n,r]=await Promise.all([mh(s+e.near.file,t),mh(s+e.far.file,t),mh(s+e.near.landcover,t)]),a=new fl(e.near,new Uint16Array(i)),o=new fl(e.far,new Uint16Array(n));return new gh(e,a,o,new Uint8Array(r))}function jd(s){let e=In(256,8,3,11),i=In(256,16,3,23),n=In(256,32,2,37),r=new Uint8Array(256*256*4);for(let o=0;o<256*256;o++)r[o*4]=e[o]*255,r[o*4+1]=i[o]*255,r[o*4+2]=n[o]*255,r[o*4+3]=255;let a=new oi(r,256,256,ke);return a.wrapS=a.wrapT=_n,a.magFilter=xe,a.minFilter=Ze,a.generateMipmaps=!0,a.anisotropy=s.capabilities.getMaxAnisotropy(),a.needsUpdate=!0,a}function Qd(s,t,e,i){s.onBeforeCompile=n=>{n.uniforms.uDetail=t.uDetail,n.uniforms.uDryness=t.uDryness,n.uniforms.uSnowLine=t.uSnowLine,n.uniforms.uWake=t.uWake,n.uniforms.uWakeBox=t.uWakeBox,e?dl(n,e,i):n.uniforms.uSatMix={value:0};let r=e?i.map((a,o)=>o===0?`vec4 sc = sat_${a}(sp);`:`{ vec4 s2 = sat_${a}(sp); sc.rgb = mix(sc.rgb, s2.rgb, s2.a); sc.a = max(sc.a, s2.a); }`).join(`
`):"vec4 sc = vec4(0.0);";n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;
varying float vNUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vNUp = normalize(mat3(modelMatrix) * objectNormal).y;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vWPos; varying float vNUp;
        uniform sampler2D uDetail; uniform float uDryness; uniform float uSnowLine; uniform float uSatMix;
        uniform sampler2D uWake; uniform vec4 uWakeBox;
        ${e?ul(i):""}`).replace("#include <map_fragment>",`#include <map_fragment>
        {
          vec2 sp = vec2(vWPos.x, -vWPos.z);
          ${r}
          float sm = uSatMix * sc.a;
          float dist = length(vWPos - cameraPosition);
          vec3 n1 = texture2D(uDetail, vWPos.xz / 41.0).rgb;
          vec3 n2 = texture2D(uDetail, vWPos.xz / 9.7).rgb;
          float fine = 1.0 - smoothstep(150.0, 1800.0, dist);
          float d = (n1.r - 0.5) * 0.22 + ((n2.g - 0.5) * 0.24 + (n2.b - 0.5) * 0.16) * fine;
          vec3 c = diffuseColor.rgb;
          // le foto hanno gia' le loro ombre: le schiarisco un poco e tolgo il dettaglio procedurale
          vec3 satc = sc.rgb * 1.12;
          c = mix(c, satc, sm);
          c *= 1.0 + d * (1.0 - 0.75 * sm);
          float veg = smoothstep(0.004, 0.03, c.g - max(c.r * 0.93, c.b * 1.05));
          float lum = dot(c, vec3(0.40, 0.48, 0.12));
          vec3 dry = vec3(lum * 1.32, lum * 1.08, lum * 0.62);
          c = mix(c, dry, uDryness * veg * (0.55 + 0.45 * n1.g) * (1.0 - sm));
          float snow = smoothstep(uSnowLine - 120.0, uSnowLine + 180.0, vWPos.y + (n1.b - 0.5) * 420.0)
                     * smoothstep(0.55, 0.85, vNUp);
          c = mix(c, vec3(0.80, 0.82, 0.86), snow);
          if (uWakeBox.w > 0.5) {
            vec2 wu = (sp - uWakeBox.xy) / uWakeBox.z;
            if (wu.x > 0.0 && wu.y > 0.0 && wu.x < 1.0 && wu.y < 1.0) {
              float wv = texture2D(uWake, wu).r * 2.5;   // m/s
              vec2 eb = smoothstep(vec2(0.0), vec2(0.08), wu) * smoothstep(vec2(1.0), vec2(0.92), wu);
              float a = smoothstep(0.35, 1.6, wv) * eb.x * eb.y;
              vec3 tint = mix(vec3(1.0, 0.85, 0.15), vec3(1.0, 0.12, 0.08), smoothstep(0.8, 1.8, wv));
              c = mix(c, tint * 0.9, a * 0.7);
            }
          }
          diffuseColor.rgb = c;
        }`)},s.customProgramCacheKey=()=>"terrain-v3-"+(e?i.join("-"):"nosat")}function tf(s,t,e,i=1,n=96,r=null){let a=s.near,o=Math.floor((a.nx-1)/i)+1,l=Math.floor((a.ny-1)/i)+1,c=a.x1-a.x0,h=a.y1-a.y0,u=new Ce({map:t,roughness:.97,metalness:0});Qd(u,e,r,["near","core"]);let d=new Re;d.name="terreno-vicino";let p=120;for(let f=0;f<l-1;f+=n)for(let v=0;v<o-1;v+=n){let m=Math.min(n,o-1-v)+1,g=Math.min(n,l-1-f)+1,x={s:f===0,n:f+g-1===l-1,w:v===0,e:v+m-1===o-1},M=0;x.s&&(M+=m),x.n&&(M+=m),x.w&&(M+=g),x.e&&(M+=g);let _=m*g+M*2,b=new Float32Array(_*3),w=new Float32Array(_*3),y=new Float32Array(_*2),T=[],P=i,R=0,N=(z,V,G)=>{let Z=Math.min(z*i,a.nx-1),H=Math.min(V*i,a.ny-1),q=a.x0+Z*a.dx,et=a.y0+H*a.dx,lt=a.h[H*a.nx+Z];b[R*3]=q,b[R*3+1]=lt-G,b[R*3+2]=-et;let It=(a.at(Z+P,H)-a.at(Z-P,H))/(2*P*a.dx),W=(a.at(Z,H+P)-a.at(Z,H-P))/(2*P*a.dx),L=Math.hypot(It,1,W);return w[R*3]=-It/L,w[R*3+1]=1/L,w[R*3+2]=W/L,y[R*2]=(q-a.x0)/c,y[R*2+1]=(et-a.y0)/h,R++};for(let z=0;z<g;z++)for(let V=0;V<m;V++)N(v+V,f+z,0);for(let z=0;z<g-1;z++)for(let V=0;V<m-1;V++){let G=z*m+V,Z=G+1,H=G+m,q=H+1;V+z+v+f&1?T.push(G,Z,q,G,q,H):T.push(G,Z,H,Z,q,H)}let F=z=>{let V=[],G=[];for(let[Z,H]of z)V.push(H*m+Z),G.push(N(v+Z,f+H,p));for(let Z=0;Z<V.length-1;Z++)T.push(V[Z],G[Z],V[Z+1],V[Z+1],G[Z],G[Z+1]),T.push(V[Z],V[Z+1],G[Z],V[Z+1],G[Z+1],G[Z])};x.s&&F([...Array(m).keys()].map(z=>[z,0])),x.n&&F([...Array(m).keys()].map(z=>[z,g-1])),x.w&&F([...Array(g).keys()].map(z=>[0,z])),x.e&&F([...Array(g).keys()].map(z=>[m-1,z]));let k=new ce;k.setAttribute("position",new ge(b.subarray(0,R*3),3)),k.setAttribute("normal",new ge(w.subarray(0,R*3),3)),k.setAttribute("uv",new ge(y.subarray(0,R*2),2)),k.setIndex(T),k.computeBoundingSphere(),k.computeBoundingBox();let C=new Zt(k,u);C.castShadow=!0,C.receiveShadow=!0,d.add(C)}return{group:d,material:u}}function ef(s,t,e,i=null){let n=s.far,r=s.near,a=n.x1-n.x0,o=n.y1-n.y0,l=n.nx*n.ny,c=new Float32Array(l*3),h=new Float32Array(l*3),u=new Float32Array(l*2),d=(g,x,M)=>r.inside(g,x,M);for(let g=0;g<n.ny;g++)for(let x=0;x<n.nx;x++){let M=g*n.nx+x,_=n.x0+x*n.dx,b=n.y0+g*n.dx,w=n.h[M];d(_,b,-1)&&(w-=45),c[M*3]=_,c[M*3+1]=w,c[M*3+2]=-b;let y=(n.at(x+1,g)-n.at(x-1,g))/(2*n.dx),T=(n.at(x,g+1)-n.at(x,g-1))/(2*n.dx),P=Math.hypot(y,1,T);h[M*3]=-y/P,h[M*3+1]=1/P,h[M*3+2]=T/P,u[M*2]=(_-n.x0)/a,u[M*2+1]=(b-n.y0)/o}let p=[];for(let g=0;g<n.ny-1;g++)for(let x=0;x<n.nx-1;x++){let M=n.x0+x*n.dx,_=n.y0+g*n.dx;if(d(M,_,300)&&d(M+n.dx,_+n.dx,300))continue;let b=g*n.nx+x,w=b+1,y=b+n.nx,T=y+1;p.push(b,w,y,w,T,y)}let f=new ce;f.setAttribute("position",new ge(c,3)),f.setAttribute("normal",new ge(h,3)),f.setAttribute("uv",new ge(u,2)),f.setIndex(p),f.computeBoundingSphere();let v=new Ce({map:t,roughness:1,metalness:0});Qd(v,e,i,["far"]);let m=new Zt(f,v);return m.name="terreno-lontano",m.receiveShadow=!1,m.castShadow=!1,{mesh:m,material:v}}function nf(s){let t=s.near,e=new Uint8Array(t.nx*t.ny);for(let n=0;n<e.length;n++){let r=-t.h[n];e[n]=r<=0?0:Math.min(255,Math.round(r/60*255))}let i=new oi(e,t.nx,t.ny,Pn,Ue);return i.magFilter=xe,i.minFilter=xe,i.wrapS=i.wrapT=di,i.needsUpdate=!0,i}function xh(s,t,e=!0){return new Promise((i,n)=>{new Pr().load(s,r=>{e&&(r.colorSpace=Je),r.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),r.generateMipmaps=!0,r.minFilter=Ze,r.wrapS=r.wrapT=di,i(r)},void 0,n)})}var Hs=class s extends Zt{constructor(){let t=s.SkyShader,e=new mi({name:t.name,uniforms:il.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:Qe,depthWrite:!1});super(new Xi(1,1,1),e),this.isSky=!0}};Hs.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new O},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function sf(s,t){let e=new Date(Date.UTC(s,t+1,0,1,0,0));return e.setUTCDate(e.getUTCDate()-e.getUTCDay()),e}function rf(s){let t=s.getUTCFullYear(),e=sf(t,2),i=sf(t,9);return s>=e&&s<i?2:1}function es(s,t){let[e,i,n]=s.split("-").map(Number),r=Date.UTC(e,i-1,n,0,0,0),a=new Date(r+(t-60)*6e4),o=rf(a);return a=new Date(r+(t-o*60)*6e4),a}function Vs(s){let[t,e,i]=s.split("-").map(Number);return Math.round((Date.UTC(t,e-1,i)-Date.UTC(t,0,1))/864e5)+1}function is(s,t,e){let n=(s.getTime()/864e5+24405875e-1-2451545)/36525,r=((280.46646+n*(36000.76983+3032e-7*n))%360+360)%360,a=357.52911+n*(35999.05029-1537e-7*n),o=.016708634-n*(42037e-9+1267e-10*n),l=a*pt,c=Math.sin(l)*(1.914602-n*(.004817+14e-6*n))+Math.sin(2*l)*(.019993-101e-6*n)+Math.sin(3*l)*289e-6,h=r+c,u=125.04-1934.136*n,d=h-.00569-.00478*Math.sin(u*pt),f=23+(26+(21.448-n*(46.815+n*(59e-5-n*.001813)))/60)/60+.00256*Math.cos(u*pt),v=Math.asin(Math.sin(f*pt)*Math.sin(d*pt)),m=Math.tan(f*pt/2)**2,g=r*pt,x=4/pt*(m*Math.sin(2*g)-2*o*Math.sin(l)+4*o*m*Math.sin(l)*Math.cos(2*g)-.5*m*m*Math.sin(4*g)-1.25*o*o*Math.sin(2*l)),_=(s.getUTCHours()*60+s.getUTCMinutes()+s.getUTCSeconds()/60+s.getUTCMilliseconds()/6e4+x+4*e)%1440;_<0&&(_+=1440);let b=_/4-180,w=t*pt,y=b*pt,T=ot(Math.sin(w)*Math.sin(v)+Math.cos(w)*Math.cos(v)*Math.cos(y),-1,1),R=90-Math.acos(T)/pt,N=0;if(R<85&&R>-.575){let k=Math.tan(R*pt);R>5?N=58.1/k-.07/k**3+86e-6/k**5:N=1735+R*(-518.2+R*(103.4+R*(-12.79+R*.711)))}else R<=-.575&&(N=-20.774/Math.tan(R*pt));R+=N/3600;let F=(Math.atan2(Math.sin(y),Math.cos(y)*Math.sin(w)-Math.tan(v)*Math.cos(w))/pt+180+360)%360;return{elevation:R,azimuth:F,declination:v/pt}}function af(s,t,e){let i=null,n=null,r=null;for(let a=0;a<=1440;a+=2){let o=is(es(s,a),t,e).elevation;r!==null&&(r<-.833&&o>=-.833&&i===null&&(i=a),r>=-.833&&o<-.833&&(n=a)),r=o}return{rise:i,set:n}}function of(s,t,e){let i=s*pt,n=t*pt;return e.set(Math.sin(n)*Math.cos(i),Math.sin(i),-Math.cos(n)*Math.cos(i)),e}function lf(s){let t=[[1,1700],[45,1650],[80,1900],[110,2300],[140,2800],[165,3600],[290,3600],[315,2500],[340,1900],[366,1700]],e=[[1,.05],[60,0],[110,.1],[150,.45],[190,.85],[235,.95],[270,.75],[300,.4],[330,.15],[366,.05]],i=n=>{for(let r=1;r<n.length;r++)if(s<=n[r][0]){let a=(s-n[r-1][0])/(n[r][0]-n[r-1][0]);return n[r-1][1]+(n[r][1]-n[r-1][1])*a}return n[n.length-1][1]};return{snowLine:i(t),dryness:i(e)}}var pl=class{constructor(t,e,i){this.renderer=t,this.scene=e,this.lat=i.lat,this.lon=i.lon,this.center=i.center,this.shadowRadius=i.shadowRadius,this.sky=new Hs,this.sky.scale.setScalar(3e5),this.sky.renderOrder=-10,this.sky.frustumCulled=!1;let n=this.sky.material.uniforms;n.turbidity.value=3.2,n.rayleigh.value=1.25,n.mieCoefficient.value=.0045,n.mieDirectionalG.value=.86,n.cloudCoverage.value=0,e.add(this.sky),this.envScene=new qn,this.envSky=new Hs,this.envSky.scale.setScalar(3e5);let r=this.envSky.material.uniforms;for(let l of["turbidity","rayleigh","mieCoefficient","mieDirectionalG"])r[l].value=n[l].value;r.cloudCoverage.value=0,r.showSunDisc.value=0,this.envScene.add(this.envSky),this.pmrem=new Bs(t),this.envRT=null,this.sun=new Fr(16777215,4),this.sun.castShadow=!0;let a=this.sun.shadow;a.mapSize.set(i.shadowSize,i.shadowSize);let o=this.shadowRadius;a.camera.left=-o,a.camera.right=o,a.camera.top=o,a.camera.bottom=-o,a.camera.near=100,a.camera.far=8e4,a.bias=-4e-4,a.normalBias=6,a.radius=2,this.sun.target.position.copy(this.center),e.add(this.sun),e.add(this.sun.target),this.hemi=new Ir(12572415,7037264,.25),e.add(this.hemi),e.fog=new fr(11189196,22e-6),this.visibility=6e4,this.sunDir=new O(0,1,0),this.lastEnvDir=new O(0,-1,0),this.elevation=45,this.azimuth=180,this.veil=0,this.fogRT=new fi(32,16,{type:Ue}),this.fogCam=new Be(70,2,1,1e6),this.fogBuf=new Uint8Array(512*4),this.fogTimer=0,this.fogColor=new Bt(11189196)}setVisibility(t){this.visibility=t,this.scene.fog.density=Math.sqrt(-Math.log(.03))/t}setTime(t){let e=is(t,this.lat,this.lon);this.elevation=e.elevation,this.azimuth=e.azimuth,of(e.elevation,e.azimuth,this.sunDir),this.sky.material.uniforms.sunPosition.value.copy(this.sunDir),this.envSky.material.uniforms.sunPosition.value.copy(this.sunDir);let i=Math.max(e.elevation,-2),n=1/(Math.sin(Math.max(i,.5)*pt)+.50572*Math.pow(Math.max(i,.5)+6.07995,-1.6364)),a=[.045,.085,.19].map(c=>Math.exp(-c*n)),o=Math.max(...a);this.sun.color.setRGB(a[0]/o,a[1]/o,a[2]/o);let l=Ht(-1.5,4,e.elevation);this.sun.intensity=7.2*l*(.3+.7*a[1])*(1-.55*this.veil),this.hemi.intensity=.04+.1*Ht(-6,25,e.elevation),this.scene.environmentIntensity=.15+.45*Ht(-6,18,e.elevation),this.sun.position.copy(this.center).addScaledVector(this.sunDir,4e4),this.sun.target.position.copy(this.center),this.sun.target.updateMatrixWorld(),this.sun.shadow.needsUpdate=!0,this.renderer.shadowMap.needsUpdate=!0,(this.sunDir.angleTo(this.lastEnvDir)>.6*pt||!this.envRT)&&this.updateEnv()}setVeil(t,e){let i=Math.abs(t-this.veil)>.02;this.veil=t;for(let n of[this.sky,this.envSky]){let r=n.material.uniforms;r.cloudCoverage.value=t>.02?.25+.6*t:0,r.cloudDensity.value=.18+.45*t,r.cloudElevation.value=.15,r.cloudScale.value=12e-5,r.time.value=e}return i}updateEnv(){this.envRT&&this.envRT.dispose(),this.envRT=this.pmrem.fromScene(this.envScene,0,1,1e6),this.scene.environment=this.envRT.texture,this.lastEnvDir.copy(this.sunDir)}update(t,e){if(this.sky.position.copy(e.position),this.fogTimer-=t,this.fogTimer>0)return;this.fogTimer=.4;let i=new O;e.getWorldDirection(i),i.y=0,i.lengthSq()<1e-6&&i.set(0,0,-1),i.normalize(),this.fogCam.position.set(0,0,0),this.fogCam.lookAt(i.x,.05,i.z);let n=this.renderer.getRenderTarget(),r=this.renderer.shadowMap.autoUpdate;this.renderer.shadowMap.autoUpdate=!1,this.renderer.setRenderTarget(this.fogRT),this.renderer.render(this.envScene,this.fogCam),this.renderer.setRenderTarget(n),this.renderer.shadowMap.autoUpdate=r,!this.fogPending&&(this.fogPending=!0,this.renderer.readRenderTargetPixelsAsync(this.fogRT,0,0,32,16,this.fogBuf).then(()=>{this.fogPending=!1,this.applyFog()}).catch(()=>{this.fogPending=!1}))}applyFog(){let t=0,e=0,i=0,n=0;for(let a=7;a<=9;a++)for(let o=4;o<28;o++){let l=(a*32+o)*4;t+=this.fogBuf[l]/255,e+=this.fogBuf[l+1]/255,i+=this.fogBuf[l+2]/255,n++}if(t/=n,e/=n,i/=n,!Number.isFinite(t+e+i))return;let r=.82;this.fogColor.setRGB(ot(t*r,0,4),ot(e*r,0,4),ot(i*r,0,4)),this.scene.fog.color.lerp(this.fogColor,.6)}dispose(){this.envRT&&this.envRT.dispose(),this.pmrem.dispose(),this.fogRT.dispose()}};function Vv(s){let e=In(256,8,4,5),i=new Uint8Array(256*256*4);for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=e[r*256+(a+1)%256]-e[r*256+(a-1+256)%256],l=e[(r+1)%256*256+a]-e[(r-1+256)%256*256+a],c=-o*6,h=-l*6,u=1,d=Math.hypot(c,h,u),p=(r*256+a)*4;i[p]=(c/d*.5+.5)*255,i[p+1]=(h/d*.5+.5)*255,i[p+2]=(u/d*.5+.5)*255,i[p+3]=255}let n=new oi(i,256,256,ke);return n.wrapS=n.wrapT=_n,n.minFilter=Ze,n.magFilter=xe,n.generateMipmaps=!0,n.anisotropy=s.capabilities.getMaxAnisotropy(),n.needsUpdate=!0,n}function cf(s,t,e){let i=t.near,n=new cn(4e5,4e5,1,1);n.rotateX(-Math.PI/2);let r={uTime:{value:0},uWaves:{value:Vv(s)},uDepth:{value:e},uDepthRect:{value:new ve(i.x0,i.y0,i.x1-i.x0,i.y1-i.y0)},uWaveAmp:{value:.55}},a=new Ce({color:406090,roughness:.055,metalness:0,transparent:!0,envMapIntensity:1});a.onBeforeCompile=l=>{Object.assign(l.uniforms,r),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSeaPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSeaPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vSeaPos;
        uniform float uTime; uniform float uWaveAmp;
        uniform sampler2D uWaves; uniform sampler2D uDepth; uniform vec4 uDepthRect;
        float seaDepth(vec2 xz) {
          vec2 uv = vec2((xz.x - uDepthRect.x) / uDepthRect.z, (-xz.y - uDepthRect.y) / uDepthRect.w);
          if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return 80.0;
          return texture2D(uDepth, uv).r * 60.0;
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        float dep = seaDepth(vSeaPos.xz);
        float shallow = exp(-dep / 4.0);
        vec3 deepC = vec3(0.006, 0.040, 0.085);
        vec3 midC = vec3(0.012, 0.120, 0.180);
        vec3 turq = vec3(0.050, 0.330, 0.360);
        vec3 wc = mix(deepC, midC, exp(-dep / 22.0));
        wc = mix(wc, turq, shallow);
        float foamN = texture2D(uWaves, vSeaPos.xz / 23.0 + vec2(uTime * 0.02, 0.0)).r;
        float foam = smoothstep(1.4, 0.15, dep) * smoothstep(0.35, 0.75, foamN + 0.25 * sin(uTime * 1.2 + vSeaPos.x * 0.07 + vSeaPos.z * 0.05));
        diffuseColor.rgb = mix(wc, vec3(0.85, 0.88, 0.90), foam * 0.75);
        diffuseColor.a = mix(0.985, 0.30, shallow);
        diffuseColor.a = max(diffuseColor.a, foam * 0.9);`).replace("#include <normal_fragment_maps>",`
        {
          float dist = length(vSeaPos - cameraPosition);
          float amp = uWaveAmp / (1.0 + dist / 1800.0);
          vec2 p = vSeaPos.xz;
          vec3 n1 = texture2D(uWaves, p / 41.0 + uTime * vec2(0.011, 0.006)).xyz * 2.0 - 1.0;
          vec3 n2 = texture2D(uWaves, p / 13.0 - uTime * vec2(0.015, -0.010)).xyz * 2.0 - 1.0;
          vec3 n3 = texture2D(uWaves, p / 170.0 + uTime * vec2(0.003, 0.0021)).xyz * 2.0 - 1.0;
          vec2 slope = (n1.xy * 0.55 + n2.xy * 0.35 + n3.xy * 0.6) * amp;
          vec3 nW = normalize(vec3(slope.x, 1.0, slope.y));
          normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz);
        }`).replace("#include <opaque_fragment>",`
        {
          float ndv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float f2 = pow(1.0 - ndv, 5.0);
          diffuseColor.a = mix(diffuseColor.a, 1.0, clamp(f2 * 1.2, 0.0, 1.0));
        }
        #include <opaque_fragment>`)},a.customProgramCacheKey=()=>"sea-v1";let o=new Zt(n,a);return o.name="mare",o.receiveShadow=!0,o.renderOrder=2,o.frustumCulled=!1,{mesh:o,uniforms:r}}function vh(s,t,e,i){let n=[t[0]-s[0],t[1]-s[1],t[2]-s[2]],r=[i[0]-e[0],i[1]-e[1],i[2]-e[2]],a=[s[0]-e[0],s[1]-e[1],s[2]-e[2]],o=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],l=r[0]*r[0]+r[1]*r[1]+r[2]*r[2],c=r[0]*a[0]+r[1]*a[1]+r[2]*a[2],h,u;if(o<=1e-9&&l<=1e-9)h=u=0;else if(o<=1e-9)h=0,u=ot(c/l,0,1);else{let v=n[0]*a[0]+n[1]*a[1]+n[2]*a[2];if(l<=1e-9)u=0,h=ot(-v/o,0,1);else{let m=n[0]*r[0]+n[1]*r[1]+n[2]*r[2],g=o*l-m*m;h=g!==0?ot((m*c-v*l)/g,0,1):0,u=(m*h+c)/l,u<0?(u=0,h=ot(-v/o,0,1)):u>1&&(u=1,h=ot((m-v)/o,0,1))}}let d=s[0]+n[0]*h-(e[0]+r[0]*u),p=s[1]+n[1]*h-(e[1]+r[1]*u),f=s[2]+n[2]*h-(e[2]+r[2]*u);return Math.sqrt(d*d+p*p+f*f)}var Dn=200,ml=class{constructor(t,e){this.terrain=t,this.lines=e.lines||[],this.grid=new Map,this.towers=[],this.group=new Re,this.group.name="linee-elettriche",this.build()}addSeg(t,e,i){let n={a:t,b:e,kind:i},r=Math.floor(Math.min(t[0],e[0])/Dn),a=Math.floor(Math.max(t[0],e[0])/Dn),o=Math.floor(Math.min(t[1],e[1])/Dn),l=Math.floor(Math.max(t[1],e[1])/Dn);for(let c=r;c<=a;c++)for(let h=o;h<=l;h++){let u=c+","+h,d=this.grid.get(u);d||this.grid.set(u,d=[]),d.push(n)}}build(){let t=[],e=[],i=this.terrain;for(let o of this.lines){let l=o.pts.map(v=>[v[0],v[1],Math.max(i.height(v[0],v[1]),0)]);if(l.length<2)continue;let c=o.kind==="hv",h=o.tower,u=c?[[-4.6,.7*h],[4.6,.7*h],[3.4,.86*h],[0,h]]:[[-.75,h],[0,h+.35],[.75,h]],d=[];for(let v=0;v<l.length;v++){let m=l[Math.max(0,v-1)],g=l[Math.min(l.length-1,v+1)],x=g[0]-m[0],M=g[1]-m[1],_=Math.hypot(x,M)||1;d.push([x/_,M/_])}let p=l.map((v,m)=>{let[g,x]=d[m],M=x,_=-g;return u.map(([b,w])=>[v[0]+M*b,v[1]+_*b,v[2]+w])});l.forEach((v,m)=>{this.towers.push({x:v[0],y:v[1],z0:v[2],z1:v[2]+h+1,r:c?4.5:1});let[g,x]=d[m],M=x,_=-g,b=(y,T,P)=>[v[0]+M*y+g*T,v[1]+_*y+x*T,v[2]+P],w=(y,T)=>{e.push(y,T)};if(c){let P=(F,k)=>[b(-F,-F,k),b(F,-F,k),b(F,F,k),b(-F,F,k)],N=[0,.22,.42,.58,.7,.86,1].map(F=>F*h).map(F=>P(3.2+(.8-3.2)*(F/h),F));for(let F=0;F<N.length;F++)for(let k=0;k<4;k++)w(N[F][k],N[F][(k+1)%4]),F+1<N.length&&(w(N[F][k],N[F+1][k]),w(N[F][k],N[F+1][(k+1)%4]));for(let[F,k]of u.slice(0,3))w(b(0,0,k),b(F,0,k)),w(b(F*.2,0,k+1.6),b(F,0,k)),w(b(F,0,k),b(F,0,k-1.6))}else w(b(0,0,0),b(0,0,h+.6)),w(b(-.9,0,h),b(.9,0,h))});let f=c?.03:.02;for(let v=0;v<l.length-1;v++){let m=Math.hypot(l[v+1][0]-l[v][0],l[v+1][1]-l[v][1]),g=ot(m*f,1,c?22:8),x=Math.max(4,Math.min(16,Math.round(m/30)));for(let M=0;M<u.length;M++){let _=p[v][M],b=p[v+1][M],w=_;for(let y=1;y<=x;y++){let T=y/x,P=_[0]+(b[0]-_[0])*T,R=_[1]+(b[1]-_[1])*T,N=_[2]+(b[2]-_[2])*T-4*g*T*(1-T);N=Math.max(N,Math.max(i.height(P,R),0)+(c?8:5));let F=[P,R,N];t.push(w,F),this.addSeg(w,F,o.kind),w=F}}}}let n=o=>{let l=new Float32Array(o.length*3);return o.forEach((c,h)=>{l[h*3]=c[0],l[h*3+1]=c[2],l[h*3+2]=-c[1]}),l},r=new ce;r.setAttribute("position",new ge(n(t),3)),this.cables=new on(r,new Ei({color:2829616,transparent:!0,opacity:.9}));let a=new ce;a.setAttribute("position",new ge(n(e),3)),this.towerMesh=new on(a,new Ei({color:6119782})),this.cables.frustumCulled=!1,this.towerMesh.frustumCulled=!1,this.group.add(this.cables,this.towerMesh)}collide(t,e,i,n,r){let a=Math.sin(n),l=Math.cos(n),c=-a,h=[t,e,i+.9],u=[t,e,i+1+r.lines],d=r.span*.4,p=[u[0]-l*d,u[1]-c*d,u[2]-r.lines*.22],f=[u[0]+l*d,u[1]+c*d,u[2]-r.lines*.22],v=new Set;for(let m of[h,u,p,f])v.add(Math.floor(m[0]/Dn)+","+Math.floor(m[1]/Dn));for(let m of v){let g=this.grid.get(m);if(g){for(let x of g)if(!(Math.abs(x.a[2]-i)>60&&Math.abs(x.b[2]-i)>60)&&(vh(h,u,x.a,x.b)<.8||vh(p,f,x.a,x.b)<.8))return{what:x.kind==="hv"?"cavi dell'alta tensione":"cavi della media tensione"}}}for(let m of this.towers)if(Math.abs(m.x-t)<8&&Math.abs(m.y-e)<8&&i<m.z1&&Math.hypot(m.x-t,m.y-e)<m.r)return{what:"un traliccio"};return null}nearestDistance(t,e,i){let n=1/0,r=Math.floor(t/Dn),a=Math.floor(e/Dn);for(let o=r-1;o<=r+1;o++)for(let l=a-1;l<=a+1;l++){let c=this.grid.get(o+","+l);if(c)for(let h of c)n=Math.min(n,vh([t,e,i],[t,e,i],h.a,h.b))}return n}};var Gs=.98;var yh=.2,Gv=1.5;function Wv(s){return ot(.58+.0075*(20-s),.45,.92)}var Ws={tmax:22,amp:9,td:10,t1500:8,lapse:.75,lapseUp:.62,invBase:1900,invThick:200,invDT:3,w0dir:90,w0kmh:5,w1dir:270,w1kmh:10,w2dir:270,w2kmh:20,veilAm:0,veilPm:.1,tsea:17,breeze:1,dTd:.2,dT1500:0},_h={blu:{label:"Blu stabile",p:{tmax:21,amp:9,td:2,t1500:10,lapse:.62,lapseUp:.55,invBase:1300,invThick:250,invDT:4,w0kmh:4,w1kmh:8,w2kmh:15,veilAm:0,veilPm:0,dTd:0,dT1500:.1}},piatti:{label:"Cumuli piatti",p:{tmax:22,amp:9,td:12,t1500:8.5,lapse:.74,lapseUp:.6,invBase:1800,invThick:250,invDT:4,w0kmh:5,w1kmh:10,w2kmh:18,veilAm:0,veilPm:.05,dTd:.1,dT1500:0}},buona:{label:"Bella termica",p:{tmax:24,amp:11,td:8,t1500:7,lapse:.82,lapseUp:.62,invBase:2600,invThick:200,invDT:2.5,w0kmh:6,w1kmh:10,w2kmh:18,veilAm:0,veilPm:.05,dTd:.1,dT1500:-.1}},sovra:{label:"Sovrasviluppo",p:{tmax:26,amp:10,td:14,t1500:9,lapse:.88,lapseUp:.78,invBase:4200,invThick:150,invDT:.5,w0kmh:5,w1kmh:8,w2kmh:12,veilAm:0,veilPm:.15,dTd:.4,dT1500:-.3}},velata:{label:"Velata",p:{tmax:20,amp:6,td:9,t1500:8,lapse:.72,lapseUp:.6,invBase:2e3,invThick:200,invDT:2,w0kmh:6,w1kmh:12,w2kmh:25,veilAm:.35,veilPm:.8,dTd:.2,dT1500:0}},ventosa:{label:"Ventosa",p:{tmax:21,amp:7,td:6,t1500:8,lapse:.75,lapseUp:.62,invBase:2200,invThick:200,invDT:2,w0dir:300,w0kmh:18,w1dir:300,w1kmh:30,w2dir:290,w2kmh:45,veilAm:0,veilPm:.1,dTd:0,dT1500:0}}};function Xs(s){return 19.5-5*Math.cos(2*Math.PI*(s-45)/365)}function gl(s,t){let e=(s+180)*pt,i=t/3.6;return[i*Math.sin(e),i*Math.cos(e)]}var xl=class{constructor(t){this.p={...Ws,...t||{}},this.minutes=750,this.sunElev=45,this.cache=null}set(t){Object.assign(this.p,t),this.cache=null}hour(){return this.minutes/60}surfaceT(t=this.minutes){let e=this.p,i=t/60,n=this.veilAt(t),r=e.tmax-3.5*n,a=r-e.amp*(1-.4*n),o;return i<6.5?o=0:i<14.5?o=.5-.5*Math.cos(Math.PI*(i-6.5)/8):o=1-.45*Ht(14.5,21,i),a+(r-a)*o}tdAt(t=this.minutes){return this.p.td+this.p.dTd*(t/60-12)}t1500At(t=this.minutes){return this.p.t1500+this.p.dT1500*(t/60-12)}veilAt(t=this.minutes){let e=t/60;return ot(zs(this.p.veilAm,this.p.veilPm,Ht(9,17,e)),0,1)}envT(t,e=this.minutes){let i=this.p,n=i.invBase+i.invThick,r=o=>i.invDT*ot((o-i.invBase)/Math.max(10,i.invThick),0,1),a=o=>i.lapse*Math.min(o,n)+(i.lapseUp??i.lapse)*Math.max(0,o-n);return this.t1500At(e)-(a(t)-a(1500))/100+r(t)-r(1500)}parcel(t,e,i=0,n=this.minutes){let r=Math.max(0,(t-e)/(Gs-yh)*100),a=i,o=null,l=null,c=20,h=650,u=new Float32Array(h+2),d=t;for(let x=0;x<=h+1;x++){u[x]=d;let M=x*c;d-=(M<r?Gs:Wv(d))*c/100}let p=x=>{let M=ot(x/c,0,h-.001),_=M|0;return u[_]+(u[_+1]-u[_])*(M-_)},f=p(i)-this.envT(i,n);if(f<=0)return{lcl:r,top:i,cloudTop:null,startEx:f,cu:!1,depth:0,Tp:p};let v=20,m=f;for(a=i+v;a<13e3;a+=v){let x=p(a)-this.envT(a,n);if(x<=0){let M=a-v*(x/(x-m));if(M<=r){o=M;break}l=M,o=r;break}m=x}o===null&&(o=r,l=13e3);let g=l!==null&&l>r+30;return{lcl:r,top:g?r:o,dryTop:g?r:o,cloudTop:g?l:null,startEx:f,cu:g,depth:g?l-r:0,Tp:p}}diag(t=this.minutes,e=this.sunElev){let i=this.surfaceT(t),n=Math.min(this.tdAt(t),i),r=i+Gv,a=this.parcel(r,n,0,t),o=this.veilAt(t),c=.3*(Math.pow(Math.max(0,Math.sin(e*pt)),1.25)*(1-.75*o)),h=a.top,u=h>50?Math.cbrt(.034*c*h):0,d=a.cu?1-Ht(0,500,this.p.invBase-a.lcl):0,p=a.cu?ot(d*Ht(.5,3.5,this.p.invDT)*(.6+.4*Ht(400,0,a.depth)),0,1):0,f;return h<150||u<.4?f="stabile, termica assente o debolissima":a.cu?a.depth<350?f=p>.5?"cumuli piatti che si allargano":"cumuli piatti":a.depth<1500?f=p>.5?"cumuli che si allargano e coprono":"cumuli":a.depth<3500?f="cumuli sviluppati (congestus)":f="sovrasviluppo: rischio temporale":f="termiche blu, senza cumuli",{minutes:t,Ts:i,Td:n,T0:r,lcl:a.lcl,zi:h,cu:a.cu,cloudTop:a.cloudTop,depth:a.depth,wstar:u,flux:c,veil:o,spread:p,sky:f,startEx:a.startEx,Tp:a.Tp}}freeWind(t){let e=this.p,i=gl(e.w0dir,e.w0kmh*1.45),n=gl(e.w1dir,e.w1kmh),r=gl(e.w2dir,e.w2kmh);if(t<=1e3){let o=ot(t/1e3,0,1);return[zs(i[0],n[0],o),zs(i[1],n[1],o)]}let a=ot((t-1e3)/1500,0,1);return[zs(n[0],r[0],a),zs(n[1],r[1],a)]}surfaceWind(){return gl(this.p.w0dir,this.p.w0kmh)}breeze(t=this.minutes,e=120){if(!this.p.breeze)return{k:0,max:0};let n=this.surfaceT(t)-(this.p.tsea??Xs(e)),r=t/60,a=Ht(1.5,8,n)*Ht(9,12,r)*(1-Ht(17.5,20,r)),[o]=this.surfaceWind();return a*=ot(1-Math.max(0,o)/6,.15,1),{k:a,max:1.5+3*a,dT:n}}forecast(t,e=8,i=18){let n=[];for(let r=e;r<=i;r+=.5){let a=r*60,o=this.diag(a,t(a));n.push({h:r,...o,br:this.breeze(a).max*this.breeze(a).k})}return n}};function vl(s,t,e){let i=[],n=t.p.w1kmh,r=t.p.w0kmh,a=0;s.wstar>.4&&(a+=ot((s.wstar-.4)/2,0,1)*2),s.zi>600&&(a+=ot((s.zi-600)/1200,0,1)),n>25||r>20?(i.push("vento forte in quota: termiche spezzate, attenzione al sottovento"),a-=1.5):n>18&&i.push("vento sostenuto in quota"),s.depth>3500?(i.push("sviluppo verticale: rischio temporale e risucchio"),a-=2):s.depth>1500&&i.push("cumuli alti: occhio al risucchio sotto la base"),s.spread>.5&&i.push("i cumuli tendono a coprire il sole"),s.veil>.5&&i.push("velature: riscaldamento ridotto"),e>16&&i.push(`brezza forte in atterraggio (${Math.round(e)} km/h)`);let o=s.wstar*1.15,l=s.zi<150||s.wstar<.4?"nessuna termica sfruttabile":o<1?"termica debole":o<2?"termica moderata":o<3?"termica buona":"termica forte",c=a>2?"giornata buona":a>1?"giornata volabile":a>0?"volabile, ma povera":"poco volabile";return a<-.5&&(c="sconsigliata"),{verdict:c,term:l,climb:o,notes:i}}var Le=90,uf={[ye.SEA]:0,[ye.BEACH]:.6,[ye.TOWN]:.9,[ye.CROP]:.62,[ye.GRASS]:.75,[ye.SCRUB]:.7,[ye.WOOD]:.42,[ye.ROCK]:1,[ye.GRAVEL]:.88,[ye.ROAD]:.95,[ye.RAIL]:.9,[ye.PITCH]:.8},Xv=new Set([ye.CROP,ye.GRASS,ye.SCRUB]);function df(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Mh(s,t,e,i){let n=Math.ceil(i*2.5),r=[],a=0;for(let c=-n;c<=n;c++){let h=Math.exp(-(c*c)/(2*i*i));r.push(h),a+=h}for(let c=0;c<r.length;c++)r[c]/=a;let o=new Float32Array(s.length),l=new Float32Array(s.length);for(let c=0;c<e;c++)for(let h=0;h<t;h++){let u=0;for(let d=-n;d<=n;d++)u+=s[c*t+ot(h+d,0,t-1)]*r[d+n];o[c*t+h]=u}for(let c=0;c<e;c++)for(let h=0;h<t;h++){let u=0;for(let d=-n;d<=n;d++)u+=o[ot(c+d,0,e-1)*t+h]*r[d+n];l[c*t+h]=u}return l}function hf(s,t,e){let n=new Float32Array(t*e);for(let o=0;o<n.length;o++)n[o]=s[o]?0:1e9;let r=Le,a=Le*1.4142;for(let o=0;o<e;o++)for(let l=0;l<t;l++){let c=o*t+l;l>0&&(n[c]=Math.min(n[c],n[c-1]+r)),o>0&&(n[c]=Math.min(n[c],n[c-t]+r)),l>0&&o>0&&(n[c]=Math.min(n[c],n[c-t-1]+a)),l<t-1&&o>0&&(n[c]=Math.min(n[c],n[c-t+1]+a))}for(let o=e-1;o>=0;o--)for(let l=t-1;l>=0;l--){let c=o*t+l;l<t-1&&(n[c]=Math.min(n[c],n[c+1]+r)),o<e-1&&(n[c]=Math.min(n[c],n[c+t]+r)),l<t-1&&o<e-1&&(n[c]=Math.min(n[c],n[c+t+1]+a)),l>0&&o<e-1&&(n[c]=Math.min(n[c],n[c+t-1]+a))}return n}var bh=class{constructor(t){let e=t.near;this.x0=e.x0,this.y0=e.y0,this.nx=Math.floor((e.x1-e.x0)/Le)+1,this.ny=Math.floor((e.y1-e.y0)/Le)+1;let i=this.nx*this.ny;this.h=new Float32Array(i),this.cls=new Uint8Array(i);for(let c=0;c<this.ny;c++)for(let h=0;h<this.nx;h++){let u=this.x0+h*Le,d=this.y0+c*Le,p=0;for(let f=-1;f<=1;f++)for(let v=-1;v<=1;v++)p+=e.height(u+f*30,d+v*30);this.h[c*this.nx+h]=p/9,this.cls[c*this.nx+h]=t.landClass(u,d)}this.hs=Mh(this.h,this.nx,this.ny,2),this.hs1=Mh(this.h,this.nx,this.ny,1),this.gx=new Float32Array(i),this.gy=new Float32Array(i),this.nrm=new Float32Array(i*3),this.lap=new Float32Array(i);for(let c=0;c<this.ny;c++)for(let h=0;h<this.nx;h++){let u=c*this.nx+h,d=(m,g,x)=>m[ot(x,0,this.ny-1)*this.nx+ot(g,0,this.nx-1)];this.gx[u]=(d(this.hs,h+1,c)-d(this.hs,h-1,c))/(2*Le),this.gy[u]=(d(this.hs,h,c+1)-d(this.hs,h,c-1))/(2*Le);let p=(d(this.h,h+1,c)-d(this.h,h-1,c))/(2*Le),f=(d(this.h,h,c+1)-d(this.h,h,c-1))/(2*Le),v=Math.hypot(p,f,1);this.nrm[u*3]=-p/v,this.nrm[u*3+1]=-f/v,this.nrm[u*3+2]=1/v,this.lap[u]=(d(this.hs1,h+1,c)+d(this.hs1,h-1,c)+d(this.hs1,h,c+1)+d(this.hs1,h,c-1)-4*d(this.hs1,h,c))/(Le*Le)}let n=new Uint8Array(i),r=new Uint8Array(i);for(let c=0;c<i;c++)n[c]=this.cls[c]===ye.SEA||this.h[c]<.05?1:0,r[c]=1-n[c];let a=hf(r,this.nx,this.ny),o=hf(n,this.nx,this.ny);this.sd=new Float32Array(i);for(let c=0;c<i;c++)this.sd[c]=n[c]?-a[c]:o[c];let l=Mh(this.sd,this.nx,this.ny,3);this.cx=new Float32Array(i),this.cy=new Float32Array(i);for(let c=0;c<this.ny;c++)for(let h=0;h<this.nx;h++){let u=c*this.nx+h,d=(m,g)=>l[ot(g,0,this.ny-1)*this.nx+ot(m,0,this.nx-1)],p=d(h+1,c)-d(h-1,c),f=d(h,c+1)-d(h,c-1),v=Math.hypot(p,f)||1;this.cx[u]=p/v,this.cy[u]=f/v}this.sea=n}inside(t,e){return t>=this.x0&&e>=this.y0&&t<=this.x0+(this.nx-1)*Le&&e<=this.y0+(this.ny-1)*Le}sample(t,e,i){let n=(e-this.x0)/Le,r=(i-this.y0)/Le;n=ot(n,0,this.nx-1.001),r=ot(r,0,this.ny-1.001);let a=n|0,o=r|0,l=n-a,c=r-o,h=o*this.nx+a,u=this.nx;return(t[h]*(1-l)+t[h+1]*l)*(1-c)+(t[h+u]*(1-l)+t[h+u+1]*l)*c}shadowed(t,e,i,n){if(n<=.01)return!0;let r=t%this.nx,a=t/this.nx|0,o=this.h[t]+5,l=Math.hypot(e,i)||1e-6,c=e/l,h=i/l,u=n/l;for(let d=Le;d<6e3;d+=Le){let p=Math.round(r+c*d/Le),f=Math.round(a+h*d/Le);if(p<0||f<0||p>=this.nx||f>=this.ny)return!1;if(this.h[f*this.nx+p]>o+u*d)return!0}return!1}pickSources(t=240,e=420,i=7){let n=df(i),r=[];for(let o=2;o<this.ny-2;o++)for(let l=2;l<this.nx-2;l++){let c=o*this.nx+l;if(this.sea[c]||this.sd[c]<120)continue;let h=0,u=0;for(let v=-1;v<=1;v++)for(let m=-1;m<=1;m++)h+=uf[this.cls[c+v*this.nx+m]]??.6,u++;h/=u;let d=ot(-this.lap[c]*900,0,1.5),p=Math.hypot(this.gx[c],this.gy[c]),f=h*(.3+d)*(.65+.35*Ht(.08,.45,p))*(.85+.3*n());r.push({k:c,i:l,j:o,score:f,e:h})}r.sort((o,l)=>l.score-o.score);let a=[];for(let o of r){if(a.length>=t)break;let l=this.x0+o.i*Le,c=this.y0+o.j*Le;if(a.some(u=>(u.x-l)**2+(u.y-c)**2<e*e))continue;let h=[];for(let u=-3;u<=3;u++)for(let d=-3;d<=3;d++){if(u*u+d*d>10)continue;let p=o.i+d,f=o.j+u;p<0||f<0||p>=this.nx||f>=this.ny||h.push(f*this.nx+p)}a.push({x:l,y:c,h:this.h[o.k],eff:o.e,cells:h,k:o.k,score:o.score})}return a}},Sh=class{constructor(t,e,i,n){this.src=t,this.x=t.x+(n()-.5)*60,this.y=t.y+(n()-.5)*60,this.z0=t.h,this.born=e,this.cutoff=null,this.flux=i,this.phase=n()*10,this.rmul=.85+.35*n(),this.cloud=null,this.id=Math.floor(n()*1e9)}},yl=class{constructor(t,e,i=11){this.terrain=t,this.day=e,this.ta=new bh(t),this.sources=this.ta.pickSources(),this.rnd=df(i);for(let n of this.sources)n.E=this.rnd()*.5,n.thr=1,n.insol=0,n.active=null,n.flux=0,n.top=0;this.thermals=[],this.clouds=[],this.t=0,this.insolTimer=0,this.lastSun=[0,0,0],this.diag=null,this.windShear=1,this.dryness=0,this.breeze={k:0,max:0}}updateInsolation(t){let[e,i,n]=t,r=this.ta;for(let a of this.sources){let o=0;for(let l of a.cells){let c=r.nrm[l*3]*e+r.nrm[l*3+1]*i+r.nrm[l*3+2]*n;c<=0||r.shadowed(l,e,i,n)||(o+=c*(uf[r.cls[l]]??.6)*(Xv.has(r.cls[l])?.8+.35*this.dryness:1))}a.insol=o/a.cells.length}this.lastSun=[e,i,n]}meanWind(t,e){let i=(t+e)/2;return this.day.freeWind(i)}columnCenter(t,e,i){let n=t.rise||1.5,r=Math.max(0,e-t.z0),a=this.meanWind(t.z0,e);return i[0]=t.x+a[0]*r/n,i[1]=t.y+a[1]*r/n,i}update(t,e,i){this.t+=t;let n=this.day,r=this.diag;if(!r)return;this.insolTimer-=t;let a=Math.abs(e[0]-this.lastSun[0])+Math.abs(e[1]-this.lastSun[1])+Math.abs(e[2]-this.lastSun[2]);(this.insolTimer<=0||a>.02)&&(this.updateInsolation(e),this.insolTimer=90);let o=n.freeWind(1e3),l=Math.hypot(o[0],o[1]);this.windShear=1-.65*Ht(6,12,l);let c=1-.75*r.veil,h=Ht(1,15,Math.asin(ot(e[2],-1,1))/pt),u=this.breeze;for(let f of this.sources){let v=i?i(f.x,f.y):0,m=this.ta.sd[f.k],g=u.k*(1-Ht(600,1500+3500*u.k,m))*.75,x=.34*f.insol*c*h*(1-.85*v)*(1-g);f.flux=x;let M=ot((f.insol-.45)*2.2,-.6,1),b=r.T0+M-Gs*f.h/100-n.envT(f.h);if(f.active){f.E-=t/f.activeDur,(f.E<=0||b<.2)&&(f.active.cutoff=this.t,f.active=null,f.E=0);continue}if(b<.25||r.zi-f.h<180){f.E=Math.max(0,f.E-t/1200);continue}if(f.E+=x*t/(.34*.55*720),f.E>=f.thr){let w=new Sh(f,this.t,x,this.rnd),y=Math.min(r.zi+M*60,r.zi+120);w.top=y,w.lcl=r.lcl,w.cu=r.cu,w.cloudTop=r.cloudTop,w.wstar=Math.cbrt(.034*Math.max(x,.02)*Math.max(80,y-f.h))*this.windShear,w.rise=Math.max(.9,.62*w.wstar),f.active=w,f.activeDur=360+420*this.rnd(),f.E=1,f.thr=.75+.6*this.rnd(),this.thermals.push(w)}}let d=[];for(let f of this.thermals){f.top=Math.max(f.z0+100,r.zi),f.lcl=r.lcl,f.cu=r.cu,f.cloudTop=r.cloudTop;let v=f.z0+f.rise*(this.t-f.born),m=f.cutoff===null?f.z0:f.z0+f.rise*(this.t-f.cutoff);if(f.front=v,f.base=m,f.cu&&!f.cloud&&!f.noCloud&&v>=f.lcl-20){let g=[0,0];this.columnCenter(f,f.lcl,g);let x=ot(.25+f.flux*2.2+.4*r.spread+.25*Ht(300,1500,r.depth),.2,.95),M=this.clouds.find(_=>_.fed&&_.a>.2&&Math.hypot(_.x-g[0],_.y-g[1])<_.R*1.1);M?f.cloud=M:this.rnd()<x?(f.cloud={x:g[0],y:g[1],base:f.lcl,born:this.t,g:0,a:0,R:0,H:0,fed:!0,seed:f.id,Rmax:ot(90+.16*Math.min(r.depth,2500)+320*f.flux,80,480)*(1+1.5*r.spread),depth:r.depth},this.clouds.push(f.cloud)):f.noCloud=!0}if(f.cloud){let g=f.cloud;if(g.depth=r.depth,g.base=r.lcl,f.cutoff===null||m<f.lcl){let x=[0,0];this.columnCenter(f,f.lcl,x),g.x+=(x[0]-g.x)*Math.min(1,t/20),g.y+=(x[1]-g.y)*Math.min(1,t/20),g.fed=!0}else g.fed=!1}if(m>f.top+50){f.cloud&&(f.cloud.fed=!1);continue}d.push(f)}this.thermals=d;let p=[];for(let f of this.clouds){let v=n.freeWind(f.base+f.H*.4);f.fed||(f.x+=v[0]*t,f.y+=v[1]*t),f.fed?(f.g=Math.min(1,f.g+t/240),f.a=Math.min(1,f.a+t/120),f.dying=0):(f.dying=(f.dying||0)+t,f.dying>120&&(f.a-=t/(240+260*r.spread)),f.g=Math.min(1.25,f.g+t/(900/(.3+r.spread)))),f.R=f.Rmax*(.25+.75*f.g),f.H=Math.max(40,Math.min(f.depth,3500)*Math.pow(Math.min(f.g,1),.7)),(f.a>0||f.fed)&&p.push(f)}this.clouds=p}vertical(t,e,i,n){let r=0,a=[0,0],o=this.t,l=0;for(let c of this.thermals){if(Math.abs(c.x-t)>4500||Math.abs(c.y-e)>4500)continue;let h=Math.max(c.z0,c.base),u=c.cu?Math.max(c.front,0):Math.min(c.front,c.top);if(i<h-30||i>u+60)continue;let d=c.cu?c.lcl:c.top,p=Math.max(60,d-c.z0),f=ot((i-c.z0)/p,0,1.4);this.columnCenter(c,Math.min(i,d+200),a);let v=Math.hypot(t-a[0],e-a[1]),m=.102*Math.cbrt(Math.min(f,1))*(1-.25*Math.min(f,1))*p,g=ot(1*m+25,30,180)*c.rmul;if(v>g*3.4)continue;let x,M=c.cloud?ot(c.cloud.g*1.4,0,1)*c.cloud.a:0;if(f<=1){if(x=1.6*Math.cbrt(Math.max(f,.004))*(1-.88*f*f),c.cu&&c.cloud){let P=M*ot(c.cloud.depth/1400,.25,1.2)*Ht(.72,1,f);x+=.75*P,l=Math.max(l,P)}}else if(c.cu&&c.cloud&&i<c.lcl+c.cloud.H){let P=(i-c.lcl)/Math.max(50,c.cloud.H);x=(.6+.5*ot(c.cloud.depth/1500,0,1))*(1-P)*M+.1}else x=.19*Math.max(0,1-(f-1)*6);let _=Ht(h-30,h+40,i)*(1-Ht(u-40,u+60,i)),b=o-c.born,w=.88+.12*Math.sin(o*.21+c.phase)*Math.sin(o*.053+c.phase*2),y=1.8*c.wstar*x*_*w*Ht(0,60,b),T=v/g;r+=y*(Math.exp(-T*T)-.15*Math.exp(-((T-2.1)**2)/.8)),T<2&&(r+=.22*y*Math.sin(o*1.9+t*.05+c.phase)*Math.sin(o*1.3-e*.04)*Ht(.3,1.2,T))}return n&&(n.v=l),r}cloudDensity(t,e,i){let n=0;for(let r of this.clouds){if(i<r.base-5||i>r.base+r.H+20)continue;let a=(i-r.base)/Math.max(r.H,1),o=r.R*Math.pow(Math.max(.05,1-a*a),.5),l=Math.hypot(t-r.x,e-r.y);l<o&&(n=Math.max(n,r.a*Ht(o,o*.6,l)))}return n}shadeAt(t,e,i){let[n,r,a]=i;if(a<.05)return 1;let o=0,l=Math.max(this.terrain.height(t,e),0);for(let c of this.clouds){let h=c.base+c.H*.3-l;if(h<=0)continue;let u=t+n/a*h,d=e+r/a*h,p=Math.hypot(u-c.x,d-c.y);p<c.R&&(o=Math.max(o,c.a*Ht(c.R,c.R*.55,p)*ot(.5+c.H/600,.5,1)))}return o}};var Ri={NONE:0,TREE:1,BUILDING:2,URBAN:3},_l=new Uint8Array(512);{let s=1234567,t=Array.from({length:256},(e,i)=>i);for(let e=255;e>0;e--){s=s*16807%2147483647;let i=s%(e+1);[t[e],t[i]]=[t[i],t[e]]}for(let e=0;e<512;e++)_l[e]=t[e&255]}var wh=s=>s*s*(3-2*s);function ff(s,t,e){let i=Math.floor(s),n=Math.floor(t),r=Math.floor(e),a=wh(s-i),o=wh(t-n),l=wh(e-r),c=i&255,h=n&255,u=r&255,d=(w,y,T)=>_l[_l[_l[w]+y]+T]/127.5-1,p=c+1&255,f=h+1&255,v=u+1&255,m=d(c,h,u)+(d(p,h,u)-d(c,h,u))*a,g=d(c,f,u)+(d(p,f,u)-d(c,f,u))*a,x=d(c,h,v)+(d(p,h,v)-d(c,h,v))*a,M=d(c,f,v)+(d(p,f,v)-d(c,f,v))*a,_=m+(g-m)*o,b=x+(M-x)*o;return _+(b-_)*l}function Ci(s,t,e){return(ff(s,t,e)+.5*ff(s*2.03+17.1,t*2.03-9.3,e*2.03+4.7))*2.41}var Ml=class{constructor(t){this.terrain=t;let e=5;this.d=e,this.x0=Mi.x0,this.y0=Mi.y0,this.nx=Math.ceil((Mi.x1-Mi.x0)/e),this.ny=Math.ceil((Mi.y1-Mi.y0)/e),this.h=new Uint8Array(this.nx*this.ny),this.k=new Uint8Array(this.nx*this.ny),this.buildings=0,this.fillFromLandcover()}inside(t,e){return t>=this.x0&&e>=this.y0&&t<this.x0+this.nx*this.d&&e<this.y0+this.ny*this.d}fillFromLandcover(){let t=this.terrain,e=t.near;for(let i=0;i<this.ny;i++){let n=this.y0+(i+.5)*this.d,r=Math.round((n-e.y0)/e.dx);for(let a=0;a<this.nx;a++){let o=this.x0+(a+.5)*this.d,l=Math.round((o-e.x0)/e.dx),c=t.landcover[r*e.nx+l],h=i*this.nx+a,u=(a*73856093^i*19349663)&1023;c===ye.WOOD?(this.h[h]=7+u%6,this.k[h]=Ri.TREE):c===ye.TOWN?(this.h[h]=6,this.k[h]=Ri.URBAN):(this.h[h]=0,this.k[h]=0)}}}setBuildings(t){for(let i=0;i<this.k.length;i++)this.k[i]===Ri.URBAN&&(this.k[i]=0,this.h[i]=0);let e=this.d;for(let i of t){let n=i.ring,r=1/0,a=-1/0,o=1/0,l=-1/0;for(let v=0;v<n.length;v+=2)r=Math.min(r,n[v]),a=Math.max(a,n[v]),o=Math.min(o,n[v+1]),l=Math.max(l,n[v+1]);let c=Math.max(0,Math.floor((r-this.x0)/e)),h=Math.min(this.nx-1,Math.floor((a-this.x0)/e)),u=Math.max(0,Math.floor((o-this.y0)/e)),d=Math.min(this.ny-1,Math.floor((l-this.y0)/e)),p=Math.min(255,Math.round(i.h)),f=0;for(let v=u;v<=d;v++){let m=this.y0+(v+.5)*e;for(let g=c;g<=h;g++){let x=this.x0+(g+.5)*e;if(qv(x,m,n)){let M=v*this.nx+g;(this.k[M]!==Ri.BUILDING||this.h[M]<p)&&(this.h[M]=p,this.k[M]=Ri.BUILDING),f++}}}if(!f&&c<=h&&u<=d){let v=(u+d>>1)*this.nx+(c+h>>1);this.h[v]=Math.max(this.h[v],p),this.k[v]=Ri.BUILDING}}this.buildings=t.length}at(t,e,i){if(this.inside(t,e)){let r=Math.floor((e-this.y0)/this.d)*this.nx+Math.floor((t-this.x0)/this.d);return i.h=this.h[r],i.k=this.k[r],i}let n=this.terrain.landClass(t,e);return n===ye.WOOD?(i.h=9,i.k=Ri.TREE):n===ye.TOWN?(i.h=6,i.k=Ri.URBAN):(i.h=0,i.k=0),i}buildingHeight(t,e){if(!this.inside(t,e))return 0;let i=Math.floor((e-this.y0)/this.d)*this.nx+Math.floor((t-this.x0)/this.d);return this.k[i]===Ri.BUILDING?this.h[i]:0}};function qv(s,t,e){let i=!1;for(let n=0,r=e.length-2;n<e.length;r=n,n+=2){let a=e[n],o=e[n+1],l=e[r],c=e[r+1];o>t!=c>t&&s<(l-a)*(t-o)/(c-o+1e-12)+a&&(i=!i)}return i}var Kr=[];for(let s=3;s<60;s+=4)Kr.push(s);for(let s=62;s<160;s+=8)Kr.push(s);for(let s=165;s<=320;s+=15)Kr.push(s);var pf=[4,9,14,20,27,35];function Th(s,t,e,i,n,r,a,o,l){l.sig=0,l.def=0,l.wm=0,l.H=0,l.kind=0,l.L=10;let c=Math.hypot(r,a);if(c<.8)return l;let h=r/c,u=a/c,d={h:0,k:0},p=7*o;for(let f=0;f<Kr.length;f++){let v=Kr[f],m=e-h*v,g=i-u*v;s.at(m,g,d);let x=d.h;if(x<2.5||v>26*x)continue;let M=n-Math.max(t.height(m,g),0),_=x*(1.15+.85*Ht(0,5,v/x)-.35*Ht(8,25,v/x));if(M>_||M<-2)continue;let b=v/x,w=d.k===Ri.BUILDING?1:d.k===Ri.URBAN?.75:.6,y=1-Ht(.55*_,_,M),T=.42*c*Math.exp(-b/p)*y*w;T>l.sig&&(l.sig=T,l.H=x,l.kind=d.k,l.L=ot(.7*x,4,22)),l.def=Math.max(l.def,.75*Math.exp(-b/(3.5*o))*y*w),l.wm=Math.min(l.wm,-.2*c*Math.exp(-(((b-2.2)/1.4)**2))*y*w)}for(let f=0;f<pf.length;f++){let v=pf[f],m=e+h*v,g=i+u*v;s.at(m,g,d);let x=d.h;if(x<4||d.k===Ri.TREE||v>2*x)continue;let M=n-Math.max(t.height(m,g),0);M>1.4*x||M<0||(l.wm=Math.max(l.wm,.25*c*(1-v/(2*x))*(1-Ht(.8*x,1.4*x,M))))}return l}var bl=class{constructor(t,e,i=256,n=10){this.atmo=t,this.N=i,this.cell=n,this.data=new Uint8Array(i*i),this.tex=new oi(this.data,i,i,Pn,Ue),this.tex.magFilter=xe,this.tex.minFilter=xe,this.tex.needsUpdate=!0,this.u=e,this.u.uWake.value=this.tex,this.on=!1,this.row=0,this.cx=0,this.cy=0,this.wk={sig:0,def:0,wm:0,H:0,kind:0,L:10},this.w={u:0,v:0}}toggle(t=!this.on){return this.on=t,this.u.uWakeBox.value.w=t?1:0,this.row=0,this.fresh=!1,t}update(t,e){if(!this.on)return;let i=this.N,n=this.cell,r=this.atmo,a=r.terrain;this.row===0&&(this.cx=Math.round(t/50)*50,this.cy=Math.round(e/50)*50,this.x0=this.cx-i*n/2,this.y0=this.cy-i*n/2);let o=6;for(let l=0;l<o&&this.row<i;l++,this.row++){let c=this.y0+(this.row+.5)*n;for(let h=0;h<i;h++){let u=this.x0+(h+.5)*n,d=Math.max(a.height(u,c),0);r.windAt(u,c,d+10,this.w);let p=0;r.obstacles&&(p=Th(r.obstacles,a,u,c,d+8,this.w.u,this.w.v,r.stab,this.wk).sig);let f=r.dynamic(u,c,d+15,this.w),v=.32*(f.U||0)*f.lee*r.stabRotor*(.35+.65*f.sep);p=Math.sqrt(p*p+v*v)*r.turbScale,this.data[this.row*i+h]=Math.min(255,Math.round(p/2.5*255))}}this.row>=i&&(this.tex.needsUpdate=!0,this.u.uWakeBox.value.set(this.x0,this.y0,i*n,1),this.row=0,this.fresh=!0)}};var Sl=class{constructor(t,e){this.terrain=t,this.day=e,this.field=new yl(t,e),this.ta=this.field.ta,this.sun=[0,0,1],this.sunElev=45,this.doy=120,this.acc=0,this.diagTimer=0,this.diag=e.diag(),this.field.diag=this.diag,this.br={k:0,max:0},this.tmp={u:0,v:0},this.tmpLow={u:0,v:0},this.obstacles=null,this.turbScale=1,this.stab=1,this.stabRotor=1,this.adv=[0,0],this.wake={sig:0,def:0,wm:0,H:0,kind:0,L:10},this.turb={sO:0,LO:10,sR:0,sM:0}}setTime(t,e,i,n,r){this.day.minutes=t,this.day.sunElev=i,this.sun=e,this.sunElev=i,this.doy=n,this.field.dryness=r}refreshDiag(){this.diag=this.day.diag(this.day.minutes,this.sunElev),this.field.diag=this.diag,this.br=this.day.breeze(this.day.minutes,this.doy),this.field.breeze=this.br;let t=this.diag.wstar||0;this.stab=ot(1.3-.22*t+.3*this.br.k,.7,1.6),this.stabRotor=ot(1.35-.18*t,.8,1.5)}stepField(t){this.diagTimer-=t,this.diagTimer<=0&&(this.refreshDiag(),this.diagTimer=8),this.field.update(t,this.sun,(e,i)=>this.field.shadeAt(e,i,this.sun))}update(t){let e=this.day.surfaceWind();this.adv[0]+=e[0]*t,this.adv[1]+=e[1]*t,this.acc+=t;let i=0;for(;this.acc>=.5&&i<8;)this.acc-=.5,this.stepField(.5),i++}prewarm(t,e,i=30){this.field.thermals=[],this.field.clouds=[];for(let r of this.field.sources)r.active=null,r.E=Math.random()*.8;let n=5;for(let r=-i*60;r<=0;r+=n){let a=t+r/60,o=e(a);this.setTime(a,o.sun,o.elev,this.doy,this.field.dryness),r===-i*60&&this.refreshDiag(),this.stepField(n)}this.refreshDiag()}breezeAt(t,e,i,n){n.u=0,n.v=0,n.w=0;let r=this.br.k;if(r<.02||!this.ta.inside(t,e))return n;let a=this.ta,o=a.sample(a.sd,t,e),l=1500+4500*r,c=o<0?Ht(-6e3,-300,o):1-Ht(.3*l,l,o),h=250+450*r,u;i<.6*h?u=1:i<h?u=1-(i-.6*h)/(.4*h):i<2.2*h?u=-.25*Math.sin(Math.PI*(i-h)/(1.2*h)):u=0;let d=this.terrain.height(t,e)+i,p=this.br.max*c*u*(1-.7*Ht(350,1e3,d));return n.u=p*a.sample(a.cx,t,e),n.v=p*a.sample(a.cy,t,e),i<1e3&&(n.w=.9*r*Math.exp(-(((o-l)/450)**2))),n}windAt(t,e,i,n){let r=this.day,a=this.terrain.height(t,e),o=a<.05,l=Math.max(i-Math.max(a,0),.5),c=o?5e-4:.25,h=Math.min(1.6,Math.log(l/c+1)/Math.log(10/c+1)),u=r.surfaceWind(),d=r.freeWind(i),p=Ht(120,450,l);n.u=u[0]*h*(1-p)+d[0]*p,n.v=u[1]*h*(1-p)+d[1]*p;let f=this.breezeAt(t,e,l,this.tmp);return n.u+=f.u,n.v+=f.v,n.front=f.w,n.agl=l,n}dynamic(t,e,i,n){let r=this.ta;if(!r.inside(t,e))return{w:0,lee:0};let a=r.sample(r.gx,t,e),o=r.sample(r.gy,t,e),l=Math.max(r.sample(r.hs,t,e),0),c=Math.max(i-l,0),h=this.windAt(t,e,l+80,{u:0,v:0}),u=h.u*a+h.v*o,d=Math.hypot(h.u,h.v),p=u>0?.55*u*Math.exp(-c/170):.7*u*Math.exp(-c/260);p=ot(p,-3.5,4);let f=d>1?ot(-u/(.22*d),0,1)*Math.exp(-c/320):0,v=Ht(.2,.55,Math.hypot(a,o));return{w:p,lee:f,U:d,sep:v}}vertical(t,e,i){let n=this.diag,r=this.field.vertical(t,e,i);return i<n.zi&&n.wstar>.3&&(r-=.12*n.wstar*(1-Ht(n.zi-150,n.zi,i))),r}airAt(t,e,i,n,r){this.windAt(t,e,i,r);let a=this.dynamic(t,e,i,r),o={v:0},l=this.field.vertical(t,e,i,o),c=this.diag;i<c.zi&&c.wstar>.3&&(l-=.12*c.wstar*(1-Ht(c.zi-150,c.zi,i))),l+=a.w+r.front;let h=this.turbScale,u=Math.hypot(r.u,r.v),d=this.turb,p=this.wake;if(p.sig=0,p.def=0,p.wm=0,p.kind=0,h>0&&this.obstacles&&r.agl<85){let g=this.windAt(t,e,Math.max(this.terrain.height(t,e),0)+10,this.tmpLow);Th(this.obstacles,this.terrain,t,e,i,g.u,g.v,this.stab,p),r.u*=1-.9*p.def*Math.min(1,h),r.v*=1-.9*p.def*Math.min(1,h),l+=p.wm*h}d.sO=p.sig*h,d.LO=p.L,d.sR=h*.32*(a.U||u)*a.lee*this.stabRotor*(.35+.65*a.sep);let f=i<c.zi?Ht(25,160,r.agl):0;d.sM=h*(.08*u*Math.exp(-r.agl/70)+.2*(c.wstar||0)*f);let v=this.adv[0],m=this.adv[1];if(d.sO>.01){let g=d.LO,x=(t-v)/g,M=(e-m)/g,_=i/g*1.3+n*.35;l+=d.sO*.8*Ci(x,M,_),r.u+=d.sO*Ci(x+31.7,M,_),r.v+=d.sO*Ci(x,M-23.1,_)}if(d.sR>.01){let g=(t-v)/38,x=(e-m)/38,M=i/30+n*.12;l+=d.sR*Ci(g+101,x,M),r.u+=d.sR*.8*Ci(g,x+57,M),r.v+=d.sR*.8*Ci(g-77,x,M)}if(d.sM>.01){let g=(t-v)/24,x=(e-m)/24,M=i/20+n*.2;l+=d.sM*.7*Ci(g-200,x,M),r.u+=d.sM*.6*Ci(g,x+300,M)}return r.turb=Math.sqrt(d.sO*d.sO+d.sR*d.sR+d.sM*d.sM),r.wakeKind=d.sO>.4?p.kind:0,r.rotor=d.sR,r.w=l,r.suck=o.v,r.lee=a.lee,r}gustTip(t,e,i,n){let r=this.turb,a=this.adv[0],o=this.adv[1],l=0;if(r.sO>.01){let c=r.LO;l+=r.sO*.8*Ci((t-a)/c,(e-o)/c,i/c*1.3+n*.35)}return r.sR>.01&&(l+=r.sR*Ci((t-a)/38+101,(e-o)/38,i/30+n*.12)),r.sM>.01&&(l+=r.sM*.7*Ci((t-a)/24-200,(e-o)/24,i/20+n*.2)),l}cloudDensity(t,e,i){return this.field.cloudDensity(t,e,i)}surfaceWind(t,e){let i={u:0,v:0};return this.windAt(t,e,Math.max(this.terrain.height(t,e),0)+6,i),i}};var Nn=.2777777777777778,Ve={ena:{id:"ena",label:"EN-A",name:"EN-A scuola/intermedia",vmin:24*Nn,vms:31*Nn,vtrim:37*Nn,vmax:48*Nn,wbrake:1.8,wmin:1.1,wmax:2.05,bankMax:48,tauBank:1.2,tauSpeed:1.8,flatYaw:.2,stallTime:2,pitchDamp:1.6,span:11,rootChord:2.85,tipChord:.95,arcDeg:50,lines:7.2,cells:38,dyn:{m:95,mw:12,S:26,a:3.4,alpha0:-.03,alphaTrim:8.5,barDeg:6,brakeDeg:4,SCdp:.45,CD0:.03,Ki:.07,bStall:.85,brakeExp:1.25,Cq:1300,Ix:1.25,rollW:1.55,rollZ:.32,wsBank:10,sepT:.55,kd:.5,surgeCol:.35,marginA:11.2,marginF:10.8,colYaw:1.3,colBank:60,hold:.7,tauOpen:.9,tauFront:.6,cravP:0,frontToAsym:.15,bSpinTrim:.97,bSpinSlowDrop:.27,spinT:.65,spinRate:1.9,spinExit:.6,spiralLock:0,surge:1,recover:.9,earsTau:1,rollTau:2.6,rollEnMax:1.45,spiralIn:.45,spiralTau:2.6,spiralOut:2.2,unloadDeg:16,bstSlow:.6,SCb:27,bstOpen:.55},colors:[15922423,2060233,15922423,15909424],pilotColor:2896960},enc:{id:"enc",label:"EN-C",name:"EN-C sportiva",vmin:25*Nn,vms:33*Nn,vtrim:39*Nn,vmax:57*Nn,wbrake:1.85,wmin:1,wmax:2.35,bankMax:56,tauBank:.75,tauSpeed:1.4,flatYaw:.1,stallTime:1.2,pitchDamp:1.1,span:12.2,rootChord:2.45,tipChord:.65,arcDeg:44,lines:7.5,cells:52,dyn:{m:95,mw:10,S:22.5,a:3.6,alpha0:-.03,alphaTrim:8,barDeg:7.5,brakeDeg:4,SCdp:.36,CD0:.026,Ki:.06,bStall:.78,brakeExp:1.25,Cq:650,Ix:1.2,rollW:1.8,rollZ:.26,wsBank:14,sepT:.32,kd:.32,surgeCol:.8,marginA:10,marginF:9.5,colYaw:2.3,colBank:85,hold:1.6,tauOpen:2,tauFront:1,cravP:.3,frontToAsym:.4,bSpinTrim:.9,bSpinSlowDrop:.3,spinT:.35,spinRate:2.7,spinExit:.9,spiralLock:.97,surge:1.6,recover:1.3,earsTau:1.6,rollTau:2.4,rollEnMax:1.5,spiralIn:.5,spiralTau:2,spiralOut:2.4,unloadDeg:16,bstSlow:.5,SCb:23,bstOpen:.45},colors:[14036783,16119285,1908001,14036783],pilotColor:2237996}};for(let s of Object.values(Ve))s.kL=(s.wbrake-s.wmin)/(s.vms-s.vmin)**2,s.kR=(s.wmax-s.wmin)/(s.vmax-s.vms)**2;var qs=1.225;function Eh(s){return qs*Math.pow(Math.max(.2,1-22558e-9*s),4.2559)}function $v(s,t){let e=s.dyn;return t<=e.bStall?s.vtrim-(s.vtrim-s.vmin)*Math.pow(t/e.bStall,e.brakeExp):s.vmin}function Yv(s){let t=s.dyn,e=9.81;t.hp=t.mw/t.m*s.lines,t.hw=s.lines-t.hp,t.I=((t.m-t.mw)*t.hp*t.hp+t.mw*t.hw*t.hw)*t.Ix,t.chord=t.S/s.span,t.halfSpan=s.span/2,t.swingL=t.swingL??.3*s.lines,t.appTau=t.appTau??.4;let i=41,n={c:[],V:[],gam:[],th:[],thR:[],alpha:[],dCL:[],dCD:[]},r=t.m*e,a=c=>{let h;c<0?h=s.vtrim+-c*(s.vmax-s.vtrim):h=$v(s,Math.min(c,t.bStall));let u=Jr(s,h),d=-Math.asin(Math.min(.9,u/h)),p=.5*qs*h*h,f=p*t.SCdp,v=r*Math.cos(d),m=Math.max(.004*p*t.S,r*Math.sin(-d)-f),g=[Math.cos(d),Math.sin(d)],x=[-Math.sin(d),Math.cos(d)],M=[v*x[0]-m*g[0],v*x[1]-m*g[1]],_=[-f*g[0],-f*g[1]],b=[t.hw*M[0]-t.hp*_[0],t.hw*M[1]-t.hp*_[1]],w=Math.atan2(-b[0],b[1]);return{V:h,gam:d,th:w,CLreq:v/(p*t.S),CDreq:m/(p*t.S)}},o=a(0);t.thRig0=t.alphaTrim*Math.PI/180-o.th+o.gam;let l=Math.PI/180;for(let c=0;c<i;c++){let h=-1+2*c/(i-1),u=a(h),d=h>t.bStall?(h-t.bStall)/(1-t.bStall):0,p=t.thRig0+(h<0?h*t.barDeg:Math.min(h,1)*t.brakeDeg+d*4)*l,f=u.th+p-u.gam,v=u.CLreq-t.a*(f-t.alpha0),m=u.CDreq-(t.CD0+t.Ki*u.CLreq*u.CLreq);if(h>t.bStall){let g=n.c.findIndex(M=>M>=t.bStall-1e-9),x=g>=0?g:n.c.length-1;v=n.dCL[x],m=n.dCD[x]+d*.12}n.c.push(h),n.V.push(u.V),n.gam.push(u.gam),n.th.push(u.th),n.thR.push(p),n.alpha.push(f),n.dCL.push(v),n.dCD.push(m)}t.tab=n,t.CLmax=2*r/(qs*t.S*(.965*s.vmin)**2),t.alphaEq0=n.alpha[(i-1)/2],t.alphaColA=t.alphaEq0-t.marginA*l,t.alphaColF=t.alphaEq0-t.marginF*l}function hi(s,t,e){let i=s.tab,n=i.c.length,r=(Math.max(-1,Math.min(1,e))+1)/2*(n-1),a=Math.min(n-2,Math.floor(r)),o=r-a;return i[t][a]*(1-o)+i[t][a+1]*o}function Jr(s,t){if(t>=s.vms)return s.wmin+s.kR*(t-s.vms)**2;let e=s.vms-t,i=s.wmin+s.kL*e*e;return t<s.vmin&&(i+=(s.vmin-t)*1.6),i}function mf(s){return Jr(s,s.vtrim)}function Ah(s){let t={v:s.vtrim,ld:0};for(let e=s.vmin;e<=s.vmax;e+=.02){let i=e/Jr(s,e);i>t.ld&&(t={v:e,ld:i})}return t}function gf(s,t){let e=s.getContext("2d"),i=window.devicePixelRatio||1,n=s.clientWidth||260,r=s.clientHeight||120;s.width=n*i,s.height=r*i,e.setTransform(i,0,0,i,0,0),e.clearRect(0,0,n,r);let a=20,o=60,l=2.6,c={l:28,r:8,t:8,b:20},h=f=>c.l+(f-a)/(o-a)*(n-c.l-c.r),u=f=>c.t+f/l*(r-c.t-c.b);e.strokeStyle="rgba(255,255,255,0.15)",e.lineWidth=1,e.font="10px system-ui, sans-serif",e.fillStyle="rgba(255,255,255,0.55)";for(let f=20;f<=60;f+=10)e.beginPath(),e.moveTo(h(f),c.t),e.lineTo(h(f),r-c.b),e.stroke(),e.fillText(String(f),h(f)-6,r-6);for(let f=0;f<=2.5;f+=.5)e.beginPath(),e.moveTo(c.l,u(f)),e.lineTo(n-c.r,u(f)),e.stroke(),e.fillText(f.toFixed(1),2,u(f)+3);let d=Ah(t);e.strokeStyle="rgba(120,200,255,0.5)",e.setLineDash([4,3]),e.beginPath(),e.moveTo(h(a),u(a/3.6/d.ld)),e.lineTo(h(o),u(o/3.6/d.ld)),e.stroke(),e.setLineDash([]),e.strokeStyle="#ffd25a",e.lineWidth=2,e.beginPath();for(let f=t.vmin;f<=t.vmax+1e-6;f+=.05){let v=h(f*3.6),m=u(Jr(t,f));f===t.vmin?e.moveTo(v,m):e.lineTo(v,m)}e.stroke();let p=(f,v)=>{let m=h(f*3.6),g=u(Jr(t,f));e.fillStyle="#fff",e.beginPath(),e.arc(m,g,3,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255,255,255,0.8)",e.fillText(v,m+4,g-4)};p(t.vms,"min"),p(t.vtrim,"trim"),p(t.vmax,"max")}for(let s of Object.values(Ve))Yv(s);var Zv=1/120,Kv=new Set(["terrain","atmo","sites","powerlines","obstacles","listeners","wing","takeoff","track","hist","input","air","stats","events","result","pumps","openEv"]),jr=(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2],Rh=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],$s=class{constructor(t,e,i,n){this.terrain=t,this.atmo=e,this.sites=i,this.powerlines=n,this.obstacles=null,this.listeners={},this.air={u:0,v:0,w:0},this.state="idle",this.incidents=1,this.seed=12345}on(t,e){var i;((i=this.listeners)[t]||(i[t]=[])).push(e)}emit(t,e){(this.listeners[t]||[]).forEach(i=>i(e))}rand(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}reset(t,e,i){this.wing=t,this.takeoff=e;let n=t.dyn,r=i*pt,a=Math.sin(r),o=Math.cos(r),l=22;this.x=e.x+a*l,this.y=e.y+o*l,this.z=Math.max(e.h+2.5,this.terrain.height(this.x,this.y)+4.5),this.psi=r,this.phi=0,this.p=0,this.pitch=hi(n,"th",0),this.q=0;let c=t.vtrim*Math.sqrt(qs/Eh(this.z)),h=hi(n,"gam",0);this.atmo.airAt(this.x,this.y,this.z,0,this.air),this.vx=c*Math.cos(h)*a+this.air.u,this.vy=c*Math.cos(h)*o+this.air.v,this.vz=c*Math.sin(h),this.V=c,this.alpha=hi(n,"alpha",0),this.alphaS=.4,this.n=1,this.sink=-this.vz,this.yawRate=0,this.t=0,this.state="flying",this.trackTimer=0,this.track=[{x:this.x,y:this.y,z:this.z,t:0,vz:0}],this.stats={maxZ:this.z,minZ:this.z,dist:0,startZ:this.z,climbGain:0,maxVario:0,minVario:0,maxG:1},this.result=null,this.vario=0,this.inCloud=0,this.input={bL:0,bR:0,bar:0,ws:0},this.hist=[],this.histTimer=0,this.sep=!1,this.sepK=0,this.stallT=0,this.recT=0,this.deepT=0,this.grace=0,this.spin=0,this.spinTL=0,this.spinTR=0,this.spinExitT=0,this.kL=0,this.kR=0,this.kF=0,this.kLt=0,this.kRt=0,this.kFt=0,this.phL="",this.phR="",this.phF="",this.cravL=!1,this.cravR=!1,this.colTL=0,this.colTR=0,this.colTF=0,this.openMul=1,this.ears=0,this.earsOn=!1,this.reserve=0,this.reserveT=0,this.extraBank=0,this.ws=0,this.nL=0,this.nR=0,this.nC=0,this.surgeT=0,this.bPrevL=0,this.bPrevR=0,this.bRateL=0,this.bRateR=0,this.mode="normale",this.pumps={L:{down:!1,last:-9,count:0},R:{down:!1,last:-9,count:0}},this.events=[],this.openEv={},this.aL=0,this.aR=0,this.aTL=0,this.aTR=0,this.bB=0,this.bst=!1,this.bstT=0,this.bstRel=0,this.kB=0,this.deepLock=!1,this.Vroll=c,this.unload=0,this.unloadSide=0,this.bankT=0}snapshot(){let t={};for(let e of Object.keys(this)){if(Kv.has(e))continue;let i=this[e];(i===null||typeof i!="object")&&(t[e]=i)}return t.trackLen=this.track.length,t.evLen=this.events.length,t.stats={...this.stats},t.pumps=JSON.parse(JSON.stringify(this.pumps)),t.openEv={...this.openEv},t}restore(t){for(let e of Object.keys(t))e==="trackLen"||e==="evLen"||e==="stats"||e==="pumps"||e==="openEv"||(this[e]=t[e]);this.track.length=Math.min(this.track.length,t.trackLen),this.events.length=Math.min(this.events.length,t.evLen),this.stats={...t.stats},this.pumps=JSON.parse(JSON.stringify(t.pumps)),this.openEv={...t.openEv},this.state="flying",this.result=null,this.hist=this.hist.filter(e=>e.t<=t.t)}rewind(t=10){if(!this.hist.length)return null;let e=this.t-t,i=this.hist[0];for(let n of this.hist)n.t<=e&&(i=n);return this.restore(i),i}toggleEars(){return this.reserve||this.state!=="flying"?!1:(this.earsOn=!this.earsOn,this.emit("ears",this.earsOn),this.earsOn)}throwReserve(){return this.reserve||this.state!=="flying"?!1:(this.reserve=1,this.reserveT=0,this.event("emergenza"),this.emit("reserve",1),!0)}step(t,e){if(this.state!=="flying")return;this.input=e;let i=Math.min(t,.7);for(;i>1e-6;){let n=Math.min(Zv,i);if(this.integrate(n,e),i-=n,this.state!=="flying")break}}event(t,e=0,i={}){let n={t:this.t,type:t,side:e,z:this.z,psi:this.psi,...i};return this.events.push(n),n}pump(t,e){let i=this.pumps[t];!i.down&&e>.45?i.down=!0:i.down&&e<.2&&(i.down=!1,i.last=this.t,i.count++)}pumping(t){return this.t-this.pumps[t].last<1.6}integrate(t,e){let i=this.wing,n=i.dyn,r=this.incidents,a=e.bL||0,o=e.bR||0;this.pump("L",a),this.pump("R",o),this.bRateL=Pe(this.bRateL,(a-this.bPrevL)/t,.12,t),this.bRateR=Pe(this.bRateR,(o-this.bPrevR)/t,.12,t),this.bPrevL=a,this.bPrevR=o;let l=ot(1-1.3*this.kL,.12,1),c=ot(1-1.3*this.kR,.12,1),h=this.reserve===2?0:a*l,u=this.reserve===2?0:o*c,d=(h+u)/2,p=u-h,v=(this.reserve?0:e.bar||0)*(1-ot(d*3,0,1)),m=ot(d-v,-1,1);this.ws=Pe(this.ws,e.ws||0,.35,t);let g=this.reserve?0:e.aL||0,x=this.reserve?0:e.aR||0,M=this.reserve?0:e.bB||0;this.aL=g,this.aR=x,this.bB=M,e.ears!==void 0&&!!e.ears!==this.earsOn&&!this.reserve&&this.toggleEars(),this.ears=Pe(this.ears,this.earsOn?1:0,this.earsOn?.6:n.earsTau,t),this.reserve===1&&(this.reserveT+=t,this.reserveT>2.4&&(this.reserve=2,this.emit("reserve",2))),this.atmo.airAt(this.x,this.y,this.z,this.t,this.air);let _=this.air,b=Eh(this.z),w=Math.sin(this.psi),y=Math.cos(this.psi),T=[w,y,0],P=[y,-w,0],R=Math.cos(this.phi),N=Math.sin(this.phi),F=Math.cos(this.pitch),k=Math.sin(this.pitch),C=[N*P[0],N*P[1],R],z=[R*P[0],R*P[1],-N],V=[F*C[0]-k*T[0],F*C[1]-k*T[1],F*C[2]],G=[F*T[0]+k*C[0],F*T[1]+k*C[1],k*C[2]],Z=[this.vx-_.u,this.vy-_.v,this.vz-_.w],H=[Z[0]-n.hw*this.q*G[0],Z[1]-n.hw*this.q*G[1],Z[2]-n.hw*this.q*G[2]],q=[Z[0]+n.hp*this.q*G[0],Z[1]+n.hp*this.q*G[1],Z[2]+n.hp*this.q*G[2]],et=jr(H,G),lt=jr(H,V),It=jr(H,z),W=Math.max(.5,Math.hypot(et,lt)),L=hi(n,"thR",m),vt=Math.atan2(-lt,et)+L,Tt=hi(n,"dCL",m),ct=hi(n,"dCD",m),K=n.alpha0+(n.CLmax-Tt)/n.a-this.ears*4*pt;if(this.alpha=vt,this.alphaS=K,this.V=W,this.slip=ot(Math.atan2(It,Math.max(2,et)),-1.1,1.1),!this.bst)M>.55&&!this.spin&&!this.sep&&this.reserve===0?(this.bstT+=t,this.bstT>.3&&(this.bst=!0,this.bstT=0,this.bstRel=0,this.kL=this.kR=this.kF=0,this.phL=this.phR=this.phF="",this.openEv.bst=this.event("stalloB"),this.emit("bstall"))):this.bstT=Math.max(0,this.bstT-t);else if(M<.5?this.bstRel+=t:this.bstRel=0,M<.15){let Q=this.bstRel>n.bstSlow;this.bst=!1,this.closeEv("bst"),Q?(this.sep=!0,this.sepK=Math.max(this.sepK,.85),this.deepLock=!0,this.recT=0,this.deepT=3,this.deepSaid=!0,this.openEv.stall=this.event("paracadutale"),this.emit("deepstall",{lock:!0})):(this.grace=1.4,this.q-=.08*n.surge,this.emit("bstallExit"))}if(this.kB=Pe(this.kB,this.bst?1:0,this.bst?.45:n.bstOpen,t),this.bst||this.kB>.4||this.kF>.2?this.stallT=0:!this.sep&&!this.spin&&this.reserve<2?(this.grace>0?(this.grace-=t,this.stallT=0):vt>K?this.stallT+=t:this.stallT=Math.max(0,this.stallT-2*t),this.stallT>n.sepT&&(this.sep=!0,this.stallT=0,this.recT=0,this.deepT=0,this.deepSaid=!1,this.openEv.stall=this.event("stallo"),this.emit("stall"))):this.sep&&(!this.deepLock&&r>0&&Math.abs(a-o)>.45&&Math.min(a,o)<.35&&this.sepK>.6?(this.asymT=(this.asymT||0)+t,this.asymT>.35&&(this.asymT=0,this.sep=!1,this.closeEv("stall"),this.spin=a>o?-1:1,this.spinExitT=0,this.openEv.spin=this.event("vite",this.spin),this.emit("spin",this.spin))):this.asymT=0),this.sep&&((this.deepLock?v>.3&&d<.15:m<.22)?(this.recT+=t,this.deepLock||(this.deepT=0),this.recT>n.recover*(this.deepLock?1.6:1)&&(this.sep=!1,this.grace=1.6,this.recT=0,this.deepLock=!1,this.deepT=0,this.q-=.35*n.surge,this.closeEv("stall"),this.emit("stallExit"))):(this.recT=0,m<.6&&(this.deepT+=t,this.deepT>2.5&&!this.deepSaid&&(this.deepSaid=!0,this.event("paracadutale"),this.emit("deepstall"))))),this.sepK=Pe(this.sepK,this.sep||this.reserve===2?1:0,this.sep?.3:.35,t),r>0&&!this.spin&&!this.sep&&!this.bst&&this.reserve===0){let Q=W/(i.vtrim*Math.sqrt(qs/b)),ht=n.bSpinTrim-(1-ot((Q-.68)/.32,0,1))*n.bSpinSlowDrop-(r>1?.04:0),Et=(at,yt,Ut,gt)=>{let Kt=ht-(Ut>2.5?.08:0)-.36*gt;return at>Kt&&at-yt>.25};this.spinTL=Et(a,o,this.bRateL,this.kR)?this.spinTL+t:Math.max(0,this.spinTL-2*t),this.spinTR=Et(o,a,this.bRateR,this.kL)?this.spinTR+t:Math.max(0,this.spinTR-2*t),(this.spinTL>n.spinT||this.spinTR>n.spinT)&&(this.spin=this.spinTL>n.spinT?-1:1,this.spinTL=this.spinTR=0,this.spinExitT=0,this.kL=this.kR=this.kF=0,this.phL=this.phR=this.phF="",this.openEv.spin=this.event("vite",this.spin),this.emit("spin",this.spin))}else if(this.spin){let Q=this.spin<0?a:o;if(a>.8&&o>.8)this.spin=0,this.sep=!0,this.sepK=.8,this.closeEv("spin"),this.openEv.stall=this.event("stallo"),this.emit("stall");else if(Q<.35){if(this.spinExitT+=t,this.spinExitT>n.spinExit){let ht=this.spin;this.spin=0,this.grace=1.3,this.q-=.5*n.surge,this.p+=ht*.6,this.closeEv("spin"),this.emit("spinExit",ht)}}else this.spinExitT=0}let St=!this.sep&&!this.spin&&!this.bst&&this.reserve===0&&W>4;this.aTL=St&&g>.35?this.aTL+t:0,this.aTR=St&&x>.35?this.aTR+t:0,St&&(g>.35&&x>.35&&!this.phF&&this.aTL>.04&&this.aTR>.04?this.collapseFrontal(0,.35+.55*Math.min(g,x)):this.aTL>.14&&x<.2&&!this.phL&&!this.phF?this.collapseSide("L",0,.25+.5*g):this.aTR>.14&&g<.2&&!this.phR&&!this.phF&&this.collapseSide("R",0,.25+.5*x));{let Q=Math.abs(this.phi),ht=Math.min(1.2,Ht(68*pt,96*pt,Q)*Ht(1.6,.95,this.n)*(1+.4*Ht(.9,.4,this.n)))*(this.sep||this.spin||this.bst?0:1),Et=this.phi>0?h:u;this.unloadSide=this.phi>0?-1:1,this.unload=ht*(1-Ht(.08,.42,Et))}if(r>0&&!this.sep&&!this.spin&&!this.bst&&this.reserve===0&&W>4){let Q=i.span*.42,ht=this.z+i.lines*.9,Et=this.x-P[0]*Q,at=this.y-P[1]*Q,yt=this.x+P[0]*Q,Ut=this.y+P[1]*Q,gt=this.atmo.vertical(this.x,this.y,ht)+this.atmo.gustTip(this.x,this.y,this.z,this.t),Kt=this.atmo.vertical(Et,at,ht)+this.atmo.gustTip(Et,at,this.z,this.t),de=this.atmo.vertical(yt,Ut,ht)+this.atmo.gustTip(yt,Ut,this.z,this.t);this.wTipL=Kt,this.wTipR=de,this.wTipC=gt;let Si=ot(.15*this.p*Q/W,-4*pt,4*pt),Zs=Hi=>(hi(n,"thR",ot(Hi-v,-1,1))-L)*.5,On=Hi=>Hi+-Hi/.25*t+Math.sqrt(2*t/.25)*(this.rand()*2-1)*1.73;this.nL=On(this.nL),this.nR=On(this.nR),this.nC=On(this.nC);let Ks=.4*(_.turb||0)+.35*Math.abs(Kt-de)*(this.atmo.turbScale??1),aa=3*pt*Ht(.05,.25,d)*(1-Ht(.5,.7,d)),Bn=vt+Ks*.6*this.nC/W+aa,zi=this.unload*n.unloadDeg*pt,dn=Bn+(Kt-gt)/W-Si+Zs(h)+Ks*this.nL/W-(this.unloadSide<0?zi:0),kn=Bn+(de-gt)/W+Si+Zs(u)+Ks*this.nR/W-(this.unloadSide>0?zi:0),Js=r>1?1.5*pt:0,Pi=n.alphaColA+Js,js=n.alphaColF+Js;this.aTipL=dn,this.aTipR=kn,this.colTL=dn<Pi&&this.kL<.05?this.colTL+t:0,this.colTR=kn<Pi&&this.kR<.05?this.colTR+t:0,this.colTF=Bn<js&&this.kF<.05?this.colTF+t:0,this.pitch<hi(n,"th",0)-25*pt&&this.q<-.25&&d<.15&&this.kF<.05?this.surgeT+=t:this.surgeT=Math.max(0,this.surgeT-t),this.surgeT>.25&&(this.surgeT=0,this.rand()<n.surgeCol*(this.incidents>1?1.3:1)&&this.collapseFrontal(.04)),this.colTF>.03&&dn<Pi+2*pt&&kn<Pi+2*pt?this.collapseFrontal(js-Bn):this.colTL>.05?this.collapseSide("L",Pi-dn):this.colTR>.05&&this.collapseSide("R",Pi-kn)}this.updateCollapse("L",t),this.updateCollapse("R",t),this.updateFrontal(t);let At=Math.min(n.CLmax,n.a*(vt-n.alpha0)+Tt);At=Math.max(At,-.4);let kt=this.agl??50,jt=(Math.max(0,kt)+i.lines)/i.span,zt=16*jt*jt/(1+16*jt*jt),Te=n.CD0+n.Ki*zt*At*At+ct+(vt>K?(vt-K)*.8:0),fe=ot(vt,-.3,Math.PI/2),Xe=.9*Math.sin(2*fe),_e=.15+1.1*Math.sin(fe)**2,pe=Math.max(this.sepK,this.kB),ne=(1-pe)*At+pe*Xe,Ie=(1-pe)*Te+pe*_e,ti=.5*(this.kL+this.kR)*.8,ei=n.S*(1-ti-.18*this.ears-.22*this.kB);ne*=1-.8*this.kF,Ie+=.05*(this.kL+this.kR)+.25*this.kF+.11*this.ears+(this.cravL||this.cravR?.03:0),this.spin&&(ne*=.45,Ie+=.35),this.reserve===2&&(ne*=.15,Ie=.3);let B=.5*b*W*W,De=[(et*G[0]+lt*V[0])/W,(et*G[1]+lt*V[1])/W,(et*G[2]+lt*V[2])/W],se=[(-lt*G[0]+et*V[0])/W,(-lt*G[1]+et*V[1])/W,(-lt*G[2]+et*V[2])/W],re=-.5*b*Math.abs(It)*It*3,mt=[0,0,0];for(let Q=0;Q<3;Q++)mt[Q]=B*ei*(ne*se[Q]-Ie*De[Q])+re*z[Q];if(this.kB>.01){let Q=Math.max(.5,Math.hypot(Z[0],Z[1],Z[2])),ht=.5*b*Q*Q*n.SCb,Et=this.kB;for(let at=0;at<3;at++)mt[at]=(1-Et)*mt[at]+Et*(-ht*Z[at]/Q+.22*ht*se[at]+re*z[at])}let me=Math.hypot(q[0],q[1],q[2]),Nt=[-.5*b*me*q[0]*n.SCdp,-.5*b*me*q[1]*n.SCdp,-.5*b*me*q[2]*n.SCdp],Lt=[mt[0]+Nt[0],mt[1]+Nt[1],mt[2]+Nt[2]];if(this.reserve===2){let Q=Math.hypot(Z[0],Z[1],Z[2]);for(let ht=0;ht<3;ht++)Lt[ht]+=-.5*b*Q*Z[ht]*50}if(this.Vref=this.Vref===void 0?W:Pe(this.Vref,W,4,t),this.sepK<.5&&this.kB<.5&&!this.spin&&this.reserve===0){let Q=n.kd*n.m*(W-this.Vref)*(1-this.sepK*2);for(let ht=0;ht<3;ht++)Lt[ht]-=Q*De[ht]}else this.Vref=W;{let Q=Math.hypot(Lt[0],Lt[1],Lt[2])/(n.m*ts);this.phiApp=Pe(this.phiApp??this.phi,this.phi,n.appTau,t);let ht=0;if(!this.sep&&!this.spin&&this.kB<.3&&this.reserve===0){let Et=this.phi-this.phiApp,at=this.p-Et/n.appTau;ht=ot(Q*(Math.cos(Et)-1)+n.swingL*at*at/ts,-.95*Q,1.6)}this.swingN=ht;for(let Et=0;Et<3;Et++)Lt[Et]+=n.m*ts*ht*V[Et]}this.n=Math.hypot(Lt[0],Lt[1],Lt[2])/(n.m*ts),Lt[2]-=n.m*ts,this.vx+=Lt[0]/n.m*t,this.vy+=Lt[1]/n.m*t,this.vz+=Lt[2]/n.m*t;let A=[n.hw*V[0],n.hw*V[1],n.hw*V[2]],S=[-n.hp*V[0],-n.hp*V[1],-n.hp*V[2]],X=Rh(A,mt),ut=Rh(S,Nt),rt=Rh(G,V),dt=jr(X,rt)+jr(ut,rt)-n.Cq*this.q*(1+3*d*(1-this.sepK));this.spin&&(dt+=(.25-this.pitch)*2500),this.kB>.05&&(dt+=this.kB*(-(this.pitch-(hi(n,"th",0)+.12))*2600-this.q*1600)),this.reserve===2&&(dt+=-this.pitch*3e3-this.q*2e3),this.q+=dt/n.I*t,this.q=ot(this.q,-4,4),this.pitch=ot(this.pitch+this.q*t,-1.5,1.6),this.Vroll=Pe(this.Vroll??W,W,n.rollTau,t);let xt=ot(W/Math.max(3,this.Vroll),.7,n.rollEnMax)**2,tt;if(this.reserve===2)tt=.08*Math.sin(this.t*.9);else if(this.spin)tt=this.spin*.12+.1*Math.sin(this.t*3.1);else if(this.sep)tt=.12*Math.sin(this.t*1.7);else if(this.kB>.5)tt=.05*Math.sin(this.t*1.3)+this.ws*2*pt;else{let Q=Math.abs(p),ht=Q+.12*Math.max(0,this.ws*Math.sign(p)),Et=Math.abs(this.phi)>28*pt?Math.sign(p)*.65*ot((ht-n.spiralIn)/.25,0,1):0;n.spiralLock>0&&this.n>2&&Math.abs(this.phi)>50*pt&&Math.sign(this.extraBank)===Math.sign(this.phi)&&!(Math.sign(p)===-Math.sign(this.phi)&&Q>.15)&&Math.abs(Et)<Math.abs(this.extraBank)?this.extraBank=Pe(this.extraBank,0,12,t):this.extraBank=Pe(this.extraBank,Et,Math.abs(Et)>Math.abs(this.extraBank)?n.spiralTau:n.spiralOut,t),tt=(Math.sign(p)*i.bankMax*pt*Math.pow(Q,1.15)*(1-.6*this.ears)+this.ws*n.wsBank*pt)*xt+(this.kR-this.kL)*n.colBank*pt+this.extraBank,n.spiralLock>0&&Math.abs(this.extraBank)>.05&&this.n>2&&(tt=Math.sign(this.phi)*Math.max(Math.abs(tt),n.spiralLock*Math.abs(this.phi)))}let it=n.rollW*n.rollW*(tt-this.phi)-2*n.rollZ*n.rollW*this.p,ft=Math.abs(this.phi);ft>75*pt&&!this.sep&&!this.spin&&(it-=Math.sign(this.phi)*(ts/i.lines)*Math.sin(ft)*ot(1.2-this.n,0,1)*Ht(75*pt,100*pt,ft)*1.5),this.wTipL!==void 0&&!this.sep&&!this.spin&&(it+=ot((this.wTipL-this.wTipR)*.35,-1.5,1.5)),this.p+=it*t,this.phi=ot(this.phi+this.p*t,-2.1,2.1),Math.abs(this.phi)>=2.1&&(this.p=0),this.bankT=Math.abs(this.phi)>55*pt?this.bankT+t:Math.max(0,this.bankT-2*t),this.stats.maxBank=Math.max(this.stats.maxBank||0,Math.abs(this.phi));let I=Math.hypot(Z[0],Z[1]);if(this.spin)this.yawRate=Pe(this.yawRate,this.spin*n.spinRate,.5,t);else if(this.reserve===2)this.yawRate=Pe(this.yawRate,.15,2,t);else{let Q=Math.atan2(Z[0],Z[1]),ht=I>2?3.5*_i(Q-this.psi):0;this.yawRate=ht+i.flatYaw*p+n.colYaw*(this.kR-this.kL)}this.psi=_i(this.psi+this.yawRate*t);let nt=this.x,D=this.y;if(this.x+=this.vx*t,this.y+=this.vy*t,this.z+=this.vz*t,this.t+=t,this.sink=-this.vz,this.histTimer-=t,this.histTimer<=0&&(this.histTimer=.25,this.hist.push(this.snapshot()),this.hist.length>360&&this.hist.shift()),this.stats.dist+=Math.hypot(this.x-nt,this.y-D),this.stats.maxZ=Math.max(this.stats.maxZ,this.z),this.stats.minZ=Math.min(this.stats.minZ,this.z),this.stats.maxG=Math.max(this.stats.maxG,this.n),this.vario=Pe(this.vario,this.vz,.6,t),this.stats.maxVario=Math.max(this.stats.maxVario,this.vario),this.stats.minVario=Math.min(this.stats.minVario,this.vario),this.trackTimer+=t,this.trackTimer>=1&&(this.trackTimer=0,this.track.push({x:this.x,y:this.y,z:this.z,t:this.t,vz:this.vario,m:this.modeCode()})),this.cloudTimer=(this.cloudTimer||0)-t,this.cloudTimer<=0&&(this.cloudTimer=.25,this.inCloud=this.atmo.cloudDensity?this.atmo.cloudDensity(this.x,this.y,this.z+4):0),this.stats.maxClimb=Math.max(this.stats.maxClimb||0,this.vario),this.updateMode(d,p),this.powerlines){let Q=this.powerlines.collide(this.x,this.y,this.z,this.psi,this.wing);if(Q)return this.finish("powerline",Q)}let j=this.terrain.height(this.x,this.y),st=Math.max(j,0);if(this.agl=this.z-st,this.obstacles){let Q=this.obstacles.buildingHeight(this.x,this.y);if(Q>0&&this.agl<Q)return this.finish("building")}this.z<=st&&(this.z=st,this.finish(j<.05?"sea":"ground"))}collapseSide(t,e,i=0){let n=this.wing.dyn,r=this.wing.id==="enc"?1.1:.9,a=t==="L"?-1:1,o=i>0?ot(i,.2,.78):ot((.3+e*4)*r*(this.incidents>1?1.15:1),.22,.75),l=i>0?"indotta":this.unload>.25&&this.unloadSide===a?"scarico":"";this["k"+t+"t"]=o,this["ph"+t]="fold",this["colT"+t]=0,this.openMul=i>0?1:.75+.6*this.rand(),(i>0&&this.input&&this.input.crav||n.cravP>0&&o>.55&&this.rand()<n.cravP)&&(this["crav"+t]=!0,this.pumps[t].count=0),this.p+=a*.7*o,this.openEv["col"+t]=this.event("chiusura",a,{k:o,why:l}),this.emit("collapse",{side:a,k:o,cravat:this["crav"+t],why:l})}collapseFrontal(t,e=0){let i=e>0?ot(e,.35,1):ot(.5+t*5,.4,1);this.kFt=i,this.phF="fold",this.colTF=0,this.openMul=e>0?1:.75+.6*this.rand(),this.openEv.front=this.event("frontale",0,{k:i,why:e>0?"indotta":""}),this.emit("frontal",i)}updateCollapse(t,e){let i=this.wing.dyn,n="k"+t,r="ph"+t;if(!this[r])return;if(this[r]==="fold"){this[n]=Pe(this[n],this[n+"t"],.1,e),this[n]>.92*this[n+"t"]&&(this[r]="hold",this["hold"+t]=i.hold*this.openMul);return}let a=this.pumping(t);if((t==="L"?this.aL:this.aR)>.3){this[r]="hold",this["hold"+t]=Math.max(this["hold"+t]||0,.25),this[n]=Pe(this[n],this[n+"t"],.2,e);return}if(this[r]==="hold"){this["hold"+t]-=e*(a?2.5:1),this["hold"+t]<=0&&(this[r]="open");return}let o=i.tauOpen*this.openMul*(a?.4:1);this[n]-=this[n]/o*e+.02*e,this["crav"+t]&&(this.pumps[t].count>=2&&a?(this["crav"+t]=!1,this.emit("cravatOpen",t)):this[n]=Math.max(this[n],.2)),this[n]<=.02&&(this[n]=0,this[r]="",this.closeEv("col"+t),this.emit("reopen",t==="L"?-1:1))}updateFrontal(t){let e=this.wing.dyn;if(!this.phF)return;if(this.phF==="fold"){this.kF=Pe(this.kF,this.kFt,.08,t),this.kF>.92*this.kFt&&(this.phF="open");return}if(this.aL>.3&&this.aR>.3){this.kF=Pe(this.kF,this.kFt,.2,t);return}let i=(this.input.bL+this.input.bR)/2,n=i>.12&&i<.55;this.kF-=this.kF/(e.tauFront*this.openMul*(n?.6:1))*t+.03*t,this.kF<=.03&&(this.kF=0,this.phF="",this.closeEv("front"),this.emit("reopen",0),this.incidents>0&&this.rand()<e.frontToAsym&&this.collapseSide(this.rand()<.5?"L":"R",.02))}closeEv(t){let e=this.openEv[t];e&&(e.dur=this.t-e.t,e.dz=this.z-e.z,e.dpsi=_i(this.psi-e.psi),e.ended=!0,delete this.openEv[t])}updateMode(t,e){let i="normale";this.reserve?i="emergenza":this.spin?i="vite":this.sep?i=this.deepT>2.5?"paracadutale":"stallo":this.kF>.05?i="frontale":this.kL>.05||this.kR>.05?i=this.cravL||this.cravR?"cravatta":"chiusura":this.bst||this.kB>.3?i="stalloB":this.bankT>2.5||this.sink>7&&Math.abs(this.phi)>40*pt&&this.bankT>.8?i="spirale":this.ears>.3?i="orecchie":this.alpha>this.alphaS-3*pt&&t>.4&&(i="prestallo"),this.mode=i}modeCode(){return{normale:0,prestallo:1,orecchie:2,spirale:3,chiusura:4,cravatta:5,frontale:6,stallo:7,paracadutale:8,vite:9,emergenza:10,stalloB:11}[this.mode]||0}finish(t,e){this.state="landed";let i=-this.vz,n=Math.hypot(this.vx,this.vy),r=this.sites.landings,a=null,o=null,l=1/0;for(let v of r){v.polygon&&fh(this.x,this.y,v.polygon)&&(a=v);let m=v.polygon?Zd(this.x,this.y,v.polygon):Math.hypot(this.x-v.x,this.y-v.y);m<l&&(l=m,o=v)}for(let v of Object.keys(this.openEv))this.closeEv(v);let c=r[0],h=Math.hypot(this.x-c.x,this.y-c.y),u=this.terrain.landClass(this.x,this.y),d=this.terrain.slopeDeg(this.x,this.y),p,f;t==="powerline"?(p="Collisione con una linea elettrica",f="bad"):t==="building"?(p="Collisione con un edificio",f="bad"):t==="sea"?(p=this.reserve===2?"Ammaraggio sotto l'emergenza":"Ammaraggio",f="bad"):this.reserve===2&&i<7?(p="Atterraggio sotto l'emergenza: rotolata e tanta fortuna",f="warn"):i>4.5||n>15||d>32&&i>2.5?(p=this.mode==="normale"||this.mode==="prestallo"?"Impatto duro":`Impatto duro (vela in ${this.mode})`,f="bad"):a?i<1.4&&n<9?(p="Atterraggio perfetto in campo",f="top"):(p="Atterraggio in campo, un po' duro",f="ok"):u===ye.WOOD?(p="Fuori campo: sugli alberi",f="warn"):u===ye.TOWN||u===ye.ROAD||u===ye.RAIL?(p="Fuori campo: in paese o su strada",f="bad"):d>25?(p="Fuori campo su pendio ripido",f="warn"):(p="Fuori campo",f="warn"),this.result={kind:t,verdict:p,grade:f,vzImpact:i,vg:n,inLZ:a?a.name:null,nearest:o?o.name:null,nearestD:l,dTarget:h,slope:d,cls:u,time:this.t,info:e,events:this.events.slice()},this.track.push({x:this.x,y:this.y,z:this.z,t:this.t,vz:this.vario,m:this.modeCode()}),this.emit("landed",this.result)}navInfo(){let t=this.sites.landings[0],e=t.x-this.x,i=t.y-this.y,n=Math.hypot(e,i),r=this.z-t.h,a=Math.hypot(this.vx,this.vy),o=this.vz<-.05?a/-this.vz:1/0,l=(Math.atan2(e,i)/pt+360)%360;return{d:n,h:r,need:r>1?n/r:1/0,glideNow:o,bearing:l}}};var Qr=13;function Jv(s,t){let e=5*t*(.2969*Math.sqrt(s)-.126*s-.3516*s*s+.2843*s**3-.1015*s**4),i=.045,n=.32,r=s<n?i/(n*n)*(2*n*s-s*s):i/(1-n)**2*(1-2*n+2*n*s-s*s);return[r+e,r-e*.55]}var jv=new O(0,1,0),Ys=class{constructor(t,e={}){this.wing=t,this.ghost=!!e.ghost,this.root=new Re,this.att=new Re,this.att.position.y=1,this.att.rotation.order="YZX",this._qs=new pi,this.root.add(this.att),this.buildCanopy(),this.buildLines(),this.buildPilot(),this.buildReserve(),this.brakes={l:0,r:0},this.shape={kL:0,kR:0,kF:0,ears:0,sep:0,kB:0,t:0},this.shapeKey="",this.risers={a:0,b:0},this.ghost&&(this.root.traverse(i=>{i.material&&(i.material.transparent=!0,i.material.opacity=i.isLineSegments?.18:.3,i.material.depthWrite=!1,i.renderOrder=9)}),this.reserveG.visible=!1)}buildReserve(){let t=new Re,e=new Zt(new Tn(3.6,28,10,0,Math.PI*2,0,Math.PI*.42),new Ce({color:16052714,roughness:.7,side:li}));e.position.y=12.5;let i=new Zt(new Rr(3.6*Math.sin(Math.PI*.42),.12,6,28),new Ce({color:14702634}));i.rotation.x=Math.PI/2,i.position.y=12.5+3.6*Math.cos(Math.PI*.42);let n=[],r=3.6*Math.sin(Math.PI*.42),a=12.5+3.6*Math.cos(Math.PI*.42);for(let c=0;c<14;c++){let h=c/14*Math.PI*2;n.push(Math.cos(h)*r,a,Math.sin(h)*r,0,1.4,0)}let o=new ce;o.setAttribute("position",new $t(n,3));let l=new on(o,new Ei({color:8946808,transparent:!0,opacity:.6}));t.add(e,i,l),t.visible=!1,this.reserveG=t,this.root.add(t)}buildCanopy(){let t=this.wing,e=t.cells,i=t.arcDeg*pt,n=t.span/2/i,r=t.lines;this.ribs=[];for(let m=0;m<=e;m++){let g=-1+2*m/e,x=g*i,M=Math.sqrt(Math.max(0,1-g*g)),_=t.tipChord+(t.rootChord-t.tipChord)*Math.pow(M,.85),b=-.28*_+.16*t.rootChord*(1-M),w=n*Math.sin(x),y=r-n*(1-Math.cos(x)),T=[Math.sin(x),Math.cos(x)],P=.155-.04*Math.abs(g);this.ribs.push({s:g,a:x,c:_,zle:b,cx:w,cy:y,up:T,t:P})}let a=2*Qr-1,o=e*2*a;this.canopyPos=new Float32Array(o*3);let l=new Float32Array(o*3);this.vertInfo=[];let c=[],h=t.colors.map(m=>new Bt(m)),u=new Bt(1842206),d=m=>{let g=Math.abs((m+.5)/e-.5)*2;return g>.78?h[1]:g>.62?h[3]:g>.18?h[0]:h[2]},p=0;for(let m=0;m<e;m++){let g=d(m),x=p;for(let M of[m,m+1])for(let _=0;_<a;_++){let b,w;_<Qr?(b=1-_/(Qr-1),w=1):(b=(_-Qr+1)/(Qr-1),w=-1),b=(w>0,b);let y=b===0?0:.5-.5*Math.cos(Math.PI*b);this.vertInfo.push([M,y,w]);let T=w<0,R=T&&y<.06?u:T?g.clone().multiplyScalar(.82):g;l[p*3]=R.r,l[p*3+1]=R.g,l[p*3+2]=R.b,p++}for(let M=0;M<a-1;M++){let _=x+M,b=x+M+1,w=x+a+M,y=x+a+M+1;c.push(_,w,b,b,w,y)}}let f=new ce;f.setAttribute("position",new ge(this.canopyPos,3)),f.setAttribute("color",new ge(l,3)),f.setIndex(c),this.canopyGeo=f,this.updateCanopy(0,0),f.computeVertexNormals();let v=new Ce({vertexColors:!0,roughness:.55,metalness:0,side:li});this.canopy=new Zt(f,v),this.canopy.castShadow=!1,this.att.add(this.canopy)}ribPoint(t,e,i,n,r,a){let o=this.ribs[t],[l,c]=Jv(Math.max(e,1e-4),o.t),h=(i>0?l:c)*o.c,u=o.zle+e*o.c,d=ot((-o.s+.05)/.75,0,1),p=ot((o.s+.05)/.75,0,1),f=(n*d+r*p)*34*pt;if(e>.55&&f>0){let x=(e-.55)/.45,M=f*x,_=(e-.55)*o.c;u=o.zle+.55*o.c+_*Math.cos(M),h-=_*Math.sin(M)}let v=o.cx+o.up[0]*h,m=o.cy+o.up[1]*h,g=this.shape;if(g){let x=Math.abs(o.s),M=o.s<0?-1:1;if(g.sep>.02){let b=Math.sin(g.t*7+o.s*5)*.12*g.sep;v*=1-.2*g.sep,m-=g.sep*(.5*x*x+.35*e)+b,u+=g.sep*.25*Math.sin(g.t*5+o.s*3)}if(g.kF>.02&&(v*=1-.08*g.kF,m-=g.kF*(.35+.5*(1-x))),g.kF>.02&&e<.62){let b=g.kF*1.9*(1-.35*x)*Math.min(1,(.62-e)/.25),w=o.zle+.62*o.c,y=m,T=u-w,P=0;u=w+T*Math.cos(b)-P*Math.sin(b),m=y+T*Math.sin(b)+P*Math.cos(b)}if(g.kB>.02&&(v*=1-.1*g.kB,m-=g.kB*(.35*x*x+.1),e>.3)){let b=g.kB*(1.25+.12*Math.sin(g.t*6+o.s*4))*Math.min(1,(e-.3)/.12),w=o.zle+.3*o.c,y=u-w;u=w+y*Math.cos(b),m-=y*Math.sin(b)}let _=Math.max(M<0?g.kL:g.kR,g.ears*.2);if(_>.02){let b=1-Math.min(.92,_*(g.ears*.2>=(M<0?g.kL:g.kR)?1:1.15));if(x>b){let w=this.ribs[Math.round((M*b+1)/2*(this.ribs.length-1))],y=Math.min(1,(x-b)/.08),T=(g.ears*.2>=(M<0?g.kL:g.kR)?2.7:2.5)*y*(1-.35*e)+Math.sin(g.t*9+x*6)*.08*y,P=-M*T,R=v-w.cx,N=m-w.cy;v=w.cx+R*Math.cos(P)-N*Math.sin(P),m=w.cy+R*Math.sin(P)+N*Math.cos(P)}}}return a[0]=v,a[1]=m,a[2]=u,a}updateCanopy(t,e){let i=this.canopyPos,n=[0,0,0];for(let r=0;r<this.vertInfo.length;r++){let[a,o,l]=this.vertInfo[r];this.ribPoint(a,o,l,t,e,n),i[r*3]=n[0],i[r*3+1]=n[1],i[r*3+2]=n[2]}this.canopyGeo.attributes.position.needsUpdate=!0}buildLines(){let t=this.wing.cells;this.lineDefs=[];let e=Math.max(2,Math.round(t/9));for(let n=0;n<=t;n+=e){let r=this.ribs[n].s<0?-1:1;for(let a of[.12,.62])this.lineDefs.push({r:n,xs:a,side:r,brake:!1});Math.abs(this.ribs[n].s)>.25&&this.lineDefs.push({r:n,xs:1,side:r,brake:!0})}this.linePos=new Float32Array(this.lineDefs.length*6);let i=new ce;i.setAttribute("position",new ge(this.linePos,3)),this.lineGeo=i,this.lines=new on(i,new Ei({color:7828074,transparent:!0,opacity:.5})),this.lines.frustumCulled=!1,this.att.add(this.lines),this.updateLines(0,0)}updateLines(t,e){let i=[0,0,0];this.lineDefs.forEach((n,r)=>{this.ribPoint(n.r,n.xs,-1,t,e,i);let a=n.side<0?t:e,o=n.brake?[n.side*.3,.55-a*.55,.12]:[n.side*.21,.62,-.04];this.linePos.set(i,r*6),this.linePos.set(o,r*6+3)}),this.lineGeo.attributes.position.needsUpdate=!0}buildPilot(){let t=new Re,e=new Ce({color:this.wing.pilotColor,roughness:.8}),i=new Ce({color:3818064,roughness:.7}),n=new Ce({color:15790320,roughness:.35}),r=new Zt(new Cs(.19,.38,4,10),e);r.position.set(0,.32,.05),r.rotation.x=-.35,t.add(r);let a=new Zt(new Tn(.14,14,10),n);a.position.set(0,.72,-.08),t.add(a),this.head=a,this.torso=r;let o=new Zt(new Cs(.21,.85,4,10),i);o.rotation.x=Math.PI/2-.12,o.position.set(0,.02,-.55),t.add(o);let l=new Zt(new Xi(.42,.12,.5),i);l.position.set(0,-.06,.02),t.add(l),this.armL=new Zt(new wn(.045,.045,1,6),e),this.armR=this.armL.clone(),t.add(this.armL,this.armR),this.pilot=t,this.att.add(t),this.updateArms(0,0)}updateArms(t,e){let i=this.risers||{a:0,b:0},n=(r,a,o)=>{let l=new O(a*.2,.52,.02),c=new O(a*.3,.55-o*.55+.03,.12-o*.08),h=Math.max(i.b,a<0?i.aL||0:i.aR||0);h>.02&&c.lerp(new O(a*.24,1-.32*h,a<0&&i.aL?-.06:.02),Math.min(1,h*4));let u=l.clone().add(c).multiplyScalar(.5),d=c.clone().sub(l);r.position.copy(u),r.scale.set(1,Math.max(d.length(),.05),1),r.quaternion.setFromUnitVectors(new O(0,1,0),d.normalize())};n(this.armL,-1,t),n(this.armR,1,e)}setBrakes(t,e,i=!1){!i&&Math.abs(t-this.brakes.l)<.01&&Math.abs(e-this.brakes.r)<.01||(this.brakes.l=t,this.brakes.r=e,this.updateCanopy(t,e),this.canopyGeo.computeVertexNormals(),this.updateLines(t,e),this.updateArms(t,e))}setPov(t){this.head.visible=!t,this.torso.visible=!t,this.armL.visible=!t,this.armR.visible=!t}update(t){this.root.position.set(t.x,t.z,-t.y),this.att.rotation.set(t.pitch||0,-t.psi,-t.phi,"YZX"),t.slip&&(this._qs.setFromAxisAngle(jv,-t.slip*.85),this.att.quaternion.multiply(this._qs));let e=this.shape;e.kL=t.kL||0,e.kR=t.kR||0,e.kF=t.kF||0,e.ears=t.ears||0,e.kB=t.kB||0,e.sep=Math.max(t.sepK||0,t.spin?.6:0,t.reserve===2?1:0),e.t=t.t||0;let i=t.input||{},n=this.risers,r=`${Math.round((i.bB||0)*20)}_${Math.round((i.aL||0)*20)}_${Math.round((i.aR||0)*20)}`;n.b=i.bB||0,n.aL=i.aL||0,n.aR=i.aR||0;let a=e.kL+e.kR+e.kF+e.ears+e.sep+e.kB>.02,o=(a?`m${Math.round(e.t*30)}_${Math.round(e.kL*60)}_${Math.round(e.kR*60)}_${Math.round(e.kF*60)}_${Math.round(e.ears*60)}_${Math.round(e.sep*60)}_${Math.round(e.kB*60)}`:"still")+r,l=o!==this.shapeKey&&(a||this.shapeKey!=="still");this.shapeKey=o,this.setBrakes(t.input.bL,t.input.bR,l);let c=this.reserveG;if(c.visible=!!t.reserve&&!this.ghost,t.reserve){let h=t.reserve===2?1:Math.min(1,(t.reserveT||0)/2.4)**2;c.scale.set(.2+.8*h,h,.2+.8*h),c.rotation.y=-t.psi}}dispose(){this.root.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()})}},wl=class{constructor(t){let e=[];for(let l=0;l<=24;l++){let c=-1+2*l/24,h=Math.sqrt(Math.max(0,1-c*c));e.push([c*t.span*.42,-(t.tipChord+(t.rootChord-t.tipChord)*h)*.3])}for(let l=24;l>=0;l--){let c=-1+2*l/24,h=Math.sqrt(Math.max(0,1-c*c));e.push([c*t.span*.42,(t.tipChord+(t.rootChord-t.tipChord)*h)*.7])}this.local=e,this.wing=t;let n=e.length;this.pos=new Float32Array((n+1)*3+12);let r=[];for(let l=1;l<n;l++)r.push(0,l,l+1);let a=n+1;r.push(a,a+1,a+2,a,a+2,a+3);let o=new ce;o.setAttribute("position",new ge(this.pos,3)),o.setIndex(r),this.geo=o,this.mat=new Mn({color:0,transparent:!0,opacity:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:li,fog:!0}),this.mesh=new Zt(o,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3}update(t,e,i){let n=i.x,r=-i.z,a=i.y;if(a<.05){this.mesh.visible=!1;return}let o=e.raycast(t.x,t.y,t.z+1+this.wing.lines*.9,-n,-r,-a,5e3,4);if(!o){this.mesh.visible=!1;return}let l=o.t*a,c=o.z<.2?[0,0]:e.grad(o.x,o.y),h=Math.sin(t.psi),u=Math.cos(t.psi),d=u,p=-h,f=Math.cos(t.phi),v=Math.sin(t.phi),m=(y,T,P,R,N)=>{let F=c[0],k=c[1],C=-a+F*n+k*r,V=(o.z+F*(y-o.x)+k*(T-o.y)-P)/(C||-1e-6);R[N]=y-n*V,R[N+1]=P-a*V+.15,R[N+2]=-(T-r*V)},g=this.wing.lines,x=t.z+1+g*f,M=g*v,_=this.local.length;m(t.x+d*M,t.y+p*M,x,this.pos,0);for(let y=0;y<_;y++){let[T,P]=this.local[y],R=M+T*f,N=t.x+d*R+h*-P,F=t.y+p*R+u*-P,k=x-T*v-Math.abs(T)*.22;m(N,F,k,this.pos,(y+1)*3)}let b=t.z+1;[[-.35,-.6],[.35,-.6],[.35,.5],[-.35,.5]].forEach(([y,T],P)=>{m(t.x+d*y+h*T,t.y+p*y+u*T,b,this.pos,(_+1+P)*3)}),this.geo.attributes.position.needsUpdate=!0,this.mat.opacity=.42*ot(1-l/450,0,1),this.mesh.visible=this.mat.opacity>.01}};var Ch=["dietro","pilota","libera"],El={dietro:"vista da dietro",pilota:"vista pilota",libera:"vista libera"},Tl=class{constructor(t,e,i){this.camera=t,this.terrain=i,this.mode="dietro",this.yawOff=0,this.pitchOff=0,this.dist=24,this.heading=0,this.pos=new O,this.look=new O,this.inited=!1,this.dragging=!1,this.idle=0,this.hfov=100,this.dragId=null,e.addEventListener("pointerdown",a=>{this.dragging||(this.dragging=!0,this.dragId=a.pointerId,this.lx=a.clientX,this.ly=a.clientY,e.setPointerCapture(a.pointerId))}),e.addEventListener("pointermove",a=>{if(!this.dragging||a.pointerId!==this.dragId)return;let o=a.clientX-this.lx,l=a.clientY-this.ly;this.lx=a.clientX,this.ly=a.clientY,this.yawOff-=o*.005,this.pitchOff=ot(this.pitchOff+l*.004,-.6,1.2),this.idle=0});let n=0,r=a=>{if(a.pointerId===this.dragId&&(this.dragging=!1,this.dragId=null,a.pointerType==="touch")){let o=performance.now();o-n<300&&this.resetLook(),n=o}};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("wheel",a=>{a.preventDefault(),this.dist=ot(this.dist*(a.deltaY>0?1.12:1/1.12),8,400)},{passive:!1}),e.addEventListener("dblclick",()=>this.resetLook())}resetLook(){this.yawOff=0,this.pitchOff=this.mode==="libera"?.25:0,this.mode!=="libera"&&(this.dist=24)}setHFov(t){this.hfov=t;let e=this.camera,i=e.aspect||1.6;e.fov=ot(2*Math.atan(Math.tan(t*Math.PI/360)/i)*180/Math.PI,30,120),e.updateProjectionMatrix()}applyLook(t,e){!t.yaw&&!t.pitch||(this.yawOff=_i(this.yawOff+t.yaw*e),this.pitchOff=ot(this.pitchOff+t.pitch*e,-.6,1.2),this.idle=0)}cycle(){return this.mode=Ch[(Ch.indexOf(this.mode)+1)%Ch.length],this.mode==="libera"?(this.yawOff=0,this.pitchOff=.25,this.dist=Math.max(this.dist,40)):(this.yawOff=0,this.pitchOff=0),this.mode}snap(){this.inited=!1}keepAboveGround(t){let e=t.x,i=-t.z,n=Math.max(this.terrain.height(e,i),0)+2;t.y<n&&(t.y=n)}follow(t,e,i){this.heading=this.inited?this.heading+_i(t.psi-this.heading)*(1-Math.exp(-i/.55)):t.psi,this.idle+=i,!this.dragging&&this.mode==="dietro"&&this.idle>2.5&&(this.yawOff=Pe(this.yawOff,0,.8,i),this.pitchOff=Pe(this.pitchOff,0,.8,i));let n=new O(t.x,t.z+1,-t.y),r=this.camera;if(e.setPov(this.mode==="pilota"),this.mode==="pilota"){e.att.updateMatrixWorld(!0);let f=new O(0,.74,-.2).applyMatrix4(e.att.matrixWorld),v=t.psi+this.yawOff,m=-.12-this.pitchOff,g=new O(Math.sin(v)*Math.cos(m),Math.sin(m),-Math.cos(v)*Math.cos(m));r.position.copy(f),r.up.set(Math.sin(t.phi*.5)*Math.cos(v),Math.cos(t.phi*.5),Math.sin(t.phi*.5)*Math.sin(v)),r.lookAt(f.clone().add(g)),r.up.set(0,1,0),this.inited=!0;return}let a=t.wing?t.wing.lines:7,o=n.clone().add(new O(0,a*.42+(t.reserve===2?5:0),0)),l,c;this.mode==="libera"?(l=this.heading+this.yawOff,c=.2+this.pitchOff):(l=this.heading+this.yawOff,c=.13+this.pitchOff);let h=new O(Math.sin(l),0,-Math.cos(l)),u=this.dist*(t.reserve===2?1.5:1),d=o.clone().addScaledVector(h,-u*Math.cos(c)).add(new O(0,u*Math.sin(c),0));this.keepAboveGround(d),this.inited?this.pos.lerp(d,1-Math.exp(-i/.12)):(this.pos.copy(d),this.inited=!0),this.keepAboveGround(this.pos),r.position.copy(this.pos);let p=o.clone().addScaledVector(h,this.mode==="dietro"?7:0);r.lookAt(p)}preview(t,e,i){let n=e*.05,r=520,a=170,o=new O(t.x+Math.sin(n)*r,t.z+a,-t.y+Math.cos(n)*r);this.keepAboveGround(o),this.inited?this.pos.lerp(o,1-Math.exp(-i/.8)):(this.pos.copy(o),this.inited=!0),this.camera.position.copy(this.pos),this.camera.lookAt(t.x,t.z-40,-t.y)}orbitLanded(t,e,i,n){n&&n.setPov(!1);let r=e*.12,a=38,o=14,l=new O(t.x+Math.sin(r)*a,t.z+o,-t.y+Math.cos(r)*a);this.keepAboveGround(l),this.pos.lerp(l,1-Math.exp(-i/.6)),this.camera.position.copy(this.pos),this.camera.lookAt(t.x,t.z+2,-t.y)}};var Ph=["ArrowLeft","KeyA"],Lh=["ArrowRight","KeyD"],xf=["ArrowDown","KeyS"],vf=["ArrowUp","KeyW","Space"],Qv=["Comma"],ty=["Period"],ey=["KeyZ"],iy=["KeyQ"],ny=["KeyE"],yf={KeyC:"camera",KeyV:"camera",KeyM:"map",KeyP:"pause",Escape:"pause",KeyR:"restart",KeyK:"sound",KeyL:"labels",KeyG:"day",KeyT:"timeFwd",KeyY:"timeBack",KeyN:"minimap",KeyH:"help",KeyB:"rewind",Backspace:"rewind",Equal:"faster",NumpadAdd:"faster",BracketRight:"faster",Minus:"slower",NumpadSubtract:"slower",BracketLeft:"slower",Digit1:"speed1",Numpad1:"speed1",KeyF:"fov",KeyX:"lookReset",KeyU:"wakes",KeyO:"ears",KeyJ:"reserve"},_f={1:"rewind",2:"ears",3:"camera",8:"map",9:"pause",12:"faster",13:"slower",10:"lookReset"},Al=class{constructor(){this.down=new Set,this.analog={bL:0,bR:0,bar:0,aL:0,aR:0,bB:0},this.pad={bL:0,bR:0,bar:0,lookX:0,lookY:0,ws:0,active:!1},this.wsKb=0,this.padPrev=[],this.state={bL:0,bR:0,bar:0,ws:0,aL:0,aR:0,bB:0},this.look={yaw:0,pitch:0},this.handlers={},this.enabled=!0,window.addEventListener("keydown",t=>{if(t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="SELECT"||t.target.tagName==="TEXTAREA"))return;let e=t.code;[...Ph,...Lh,...xf,...vf,"Backspace"].includes(e)&&t.preventDefault(),!t.repeat&&yf[e]&&this.fire(yf[e],t),this.down.add(e)}),window.addEventListener("keyup",t=>this.down.delete(t.code)),window.addEventListener("blur",()=>{this.down.clear();for(let t of Object.keys(this.analog))this.analog[t]=0})}on(t,e){var i;((i=this.handlers)[t]||(i[t]=[])).push(e)}fire(t,e){(this.handlers[t]||[]).forEach(i=>i(e))}bindBar(t,e,i="down"){let n=t.querySelector(".track")||t,r=l=>{let c=n.getBoundingClientRect(),h=i==="down"?(l.clientY-c.top)/c.height:(c.bottom-l.clientY)/c.height;return Math.min(1,Math.max(0,h))},a=null;t.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),a=l.pointerId,t.setPointerCapture(a),this.analog[e]=Math.max(.05,r(l)),t.classList.add("active")}),t.addEventListener("pointermove",l=>{l.pointerId===a&&(this.analog[e]=r(l))});let o=l=>{l.pointerId===a&&(a=null,this.analog[e]=0,t.classList.remove("active"))};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("lostpointercapture",o),t.addEventListener("contextmenu",l=>l.preventDefault())}isDown(t){return t.some(e=>this.down.has(e))}pollPad(){let e=[...navigator.getGamepads?navigator.getGamepads():[]].find(a=>a&&a.connected),i=this.pad;if(!e){i.active=!1,i.bL=i.bR=i.bar=i.lookX=i.lookY=i.ws=0;return}let n=a=>e.buttons[a]?e.buttons[a].value:0,r=a=>Math.abs(a)<.12?0:a;i.bL=n(6),i.bR=n(7),i.bar=Math.max(n(0),n(5),Math.max(0,-r(e.axes[1]||0))),i.lookX=r(e.axes[2]||0),i.lookY=r(e.axes[3]||0),i.ws=r(e.axes[0]||0),n(4)>.5&&(i.bL=Math.max(i.bL,.5)),i.active=i.bL+i.bR+i.bar>.02||i.active,e.buttons.forEach((a,o)=>{let l=a.pressed;l&&!this.padPrev[o]&&_f[o]&&this.fire(_f[o]),this.padPrev[o]=l})}update(t){t=Math.max(0,Math.min(t,.1));let e=this.state;this.pollPad();let i=this.look;if(i.yaw=(this.isDown(ny)?1.6:0)-(this.isDown(iy)?1.6:0)+this.pad.lookX*2.2,i.pitch=this.pad.lookY*1.4,!this.enabled){for(let v of["bL","bR","bar","aL","aR","bB"])e[v]=Math.max(0,e[v]-t*3);return e.ws=0,e}let n=this.down.has("ShiftLeft")||this.down.has("ShiftRight"),r=this.isDown(xf),a=r||!n&&this.isDown(Ph),o=r||!n&&this.isDown(Lh),l=n?(this.isDown(Lh)?1:0)-(this.isDown(Ph)?1:0):0;this.wsKb+=Math.max(-t*2.5,Math.min(t*2.5,l-this.wsKb)),e.ws=Math.abs(this.pad.ws)>Math.abs(this.wsKb)?this.pad.ws:this.wsKb;let c=this.isDown(vf),h=(v,m,g=.8,x=2.4)=>m?Math.min(1,(v<.16?.16:v)+g*t):Math.max(0,v-x*t);this.kb=this.kb||{bL:0,bR:0,bar:0};let u=this.kb;u.bL=h(u.bL,a),u.bR=h(u.bR,o),u.bar=h(u.bar,c,1.1,2.5);let d=this.analog,p=this.pad,f=(v,m)=>Math.min(1,Math.max(0,v+(m-v)*(1-Math.exp(-t/.08))));return e.bL=f(e.bL,Math.max(u.bL,d.bL,p.bL)),e.bR=f(e.bR,Math.max(u.bR,d.bR,p.bR)),e.bar=f(e.bar,Math.max(u.bar,d.bar,p.bar)),u.aL=h(u.aL||0,this.isDown(Qv),3,4),u.aR=h(u.aR||0,this.isDown(ty),3,4),u.bB=h(u.bB||0,this.isDown(ey),1.2,3),e.aL=f(e.aL,Math.max(Math.min(u.aL,.65),d.aL)),e.aR=f(e.aR,Math.max(Math.min(u.aR,.65),d.aR)),e.bB=f(e.bB,Math.max(u.bB,d.bB)),e}};var Rl=class{constructor(){this.enabled=!0,this.ctx=null,this.rate=0,this.lift=.12,this.sinkAlarm=-2.5,this.mode="off",this.nextBeep=0,this.paused=!1}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t;this.ctx=e,this.osc=e.createOscillator(),this.osc.type="square",this.filter=e.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=2400,this.gain=e.createGain(),this.gain.gain.value=0,this.osc.connect(this.filter).connect(this.gain).connect(e.destination),this.osc.start();let i=e.sampleRate*2,n=e.createBuffer(1,i,e.sampleRate),r=n.getChannelData(0),a=0;for(let o=0;o<i;o++)a=.97*a+.03*(Math.random()*2-1),r[o]=a*6;this.noise=e.createBufferSource(),this.noise.buffer=n,this.noise.loop=!0,this.windF=e.createBiquadFilter(),this.windF.type="bandpass",this.windF.frequency.value=500,this.windF.Q.value=.6,this.windG=e.createGain(),this.windG.gain.value=0,this.noise.connect(this.windF).connect(this.windG).connect(e.destination),this.noise.start(),this.aOsc=e.createOscillator(),this.aOsc.type="triangle",this.aG=e.createGain(),this.aG.gain.value=0,this.aOsc.connect(this.aG).connect(e.destination),this.aOsc.start(),this.alarm="none",this.nextAlarm=0,this.timer=setInterval(()=>this.tick(),25)}setFlight(t,e,i){if(!this.ctx)return;let n=this.ctx.currentTime,r=this.enabled&&!this.paused&&this.windOn!==!1,a=Math.max(0,(t-4)/Math.max(4,e));this.windG.gain.setTargetAtTime(r?Math.min(.11,.045*a*a):0,n,.15),this.windF.frequency.setTargetAtTime(300+55*t,n,.2);let o=i==="stallo"||i==="paracadutale"||i==="prestallo"||i==="vite"?"stall":i==="spirale"?"spiral":"none";o!==this.alarm&&(this.alarm=o,this.nextAlarm=n,o==="none"&&(this.aG.gain.cancelScheduledValues(n),this.aG.gain.setTargetAtTime(0,n,.02)))}flap(){if(!this.ctx||!this.enabled)return;let t=this.ctx,e=t.currentTime,i=t.createBufferSource();i.buffer=this.noise.buffer;let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=900;let r=t.createGain();r.gain.setValueAtTime(0,e);for(let a=0;a<4;a++)r.gain.linearRampToValueAtTime(.25,e+a*.09+.02),r.gain.linearRampToValueAtTime(.03,e+a*.09+.08);r.gain.linearRampToValueAtTime(0,e+.45),i.connect(n).connect(r).connect(t.destination),i.start(e,Math.random()),i.stop(e+.5)}tickAlarm(t){if(this.alarm==="none"||!this.enabled||this.paused)return;let e=this.aG.gain,i=this.aOsc.frequency;for(;this.nextAlarm<t+.15;){let n=this.nextAlarm;this.alarm==="stall"?(i.setValueAtTime(330,n),e.setValueAtTime(.06,n),e.setValueAtTime(0,n+.14),i.setValueAtTime(262,n+.2),e.setValueAtTime(.06,n+.2),e.setValueAtTime(0,n+.34),this.nextAlarm+=.75):([880,660,494].forEach((r,a)=>{i.setValueAtTime(r,n+a*.16),e.setValueAtTime(.06,n+a*.16),e.setValueAtTime(0,n+a*.16+.12)}),this.nextAlarm+=1)}}setRate(t){this.rate=t}setEnabled(t){this.enabled=t,t||this.silence()}setPaused(t){this.paused=t,t&&this.silence()}silence(){if(!this.ctx)return;let t=this.ctx.currentTime;this.gain.gain.cancelScheduledValues(t),this.gain.gain.setTargetAtTime(0,t,.01),this.windG&&(this.windG.gain.setTargetAtTime(0,t,.05),this.aG.gain.cancelScheduledValues(t),this.aG.gain.setTargetAtTime(0,t,.02),this.alarm="none"),this.mode="off"}tick(){if(!this.ctx||!this.enabled||this.paused)return;let t=this.ctx.currentTime;this.tickAlarm(t);let e=this.rate,i=this.gain.gain,n=this.osc.frequency;if(e>this.lift){this.mode!=="lift"&&(i.cancelScheduledValues(t),i.setValueAtTime(0,t),this.nextBeep=t+.02,this.mode="lift");let r=Math.min(1750,640+175*e),a=Math.max(.1,Math.min(.42,.44-.065*e));for(;this.nextBeep<t+.12;){let o=this.nextBeep;n.setValueAtTime(r,o),i.setValueAtTime(.11,o),i.setValueAtTime(0,o+a*.52),this.nextBeep+=a}}else e<this.sinkAlarm?(this.mode!=="sink"&&(i.cancelScheduledValues(t),this.mode="sink"),n.setTargetAtTime(Math.max(180,430+38*(e-this.sinkAlarm)),t,.05),i.setTargetAtTime(.07,t,.03)):this.mode!=="off"&&this.silence()}};var Oe=s=>document.getElementById(s),Cl=class{constructor(){this.el=Oe("hud"),this.alt=Oe("h-alt"),this.agl=Oe("h-agl"),this.vario=Oe("h-vario"),this.vbar=Oe("h-vbar"),this.vbox=Oe("h-vbox"),this.time=Oe("h-time"),this.sun=Oe("h-sun"),this.cam=Oe("h-cam"),this.ctrls=Oe("ctrls"),this.lf=Oe("c-lf"),this.rf=Oe("c-rf"),this.af=Oe("c-af"),this.lp=Oe("c-lp"),this.rp=Oe("c-rp"),this.ap=Oe("c-ap"),this.speedEl=Oe("h-speed"),this.retH=Oe("ret-head"),this.retT=Oe("ret-track"),this.toastEl=Oe("toast"),this.toastTimer=0}show(t){this.el.classList.toggle("hidden",!t),this.ctrls.classList.toggle("hidden",!t)}controls(t){this.lf.style.height=t.bL*100+"%",this.rf.style.height=t.bR*100+"%",this.af.style.height=t.bar*100+"%",this.lp.textContent=Math.round(t.bL*100)+"%",this.rp.textContent=Math.round(t.bR*100)+"%",this.ap.textContent=Math.round(t.bar*100)+"%"}setSpeed(t){this.speedEl.textContent="\xD7"+t,this.speedEl.classList.toggle("fast",t>1)}reticles(t,e){let i=(n,r)=>{if(!r){n.style.display="none";return}n.style.display="block",n.style.transform=`translate(${r[0].toFixed(1)}px, ${r[1].toFixed(1)}px)`+(n===this.retT?" rotate(45deg)":"")};i(this.retH,t),i(this.retT,e)}update(t,e,i,n,r){this.alt.textContent=we(t.z,0),this.agl.textContent=we(Math.max(0,t.agl??0),0);let a=t.vario;this.vario.textContent=ll(a,1),this.vbox.classList.toggle("up",a>.15),this.vbox.classList.toggle("down",a<-1.6);let o=ot(Math.abs(a)/5,0,1)*50;this.vbar.style.height=o+"%",this.vbar.style.bottom=a>=0?"50%":50-o+"%",this.vbar.classList.toggle("neg",a<0),this.time.textContent=ki(i),this.sun.textContent=n,this.cam.textContent=r}toast(t,e="info",i=2600){this.toastEl.textContent=t,this.toastEl.className="toast show "+e,clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toastEl.className="toast"},i)}};var Ge=s=>document.getElementById(s),Pl=class{constructor(){this.el=Ge("cockpit"),this.rose=Ge("ck-rose"),this.hist=[],this.gainStart=null}show(t){this.el.classList.toggle("hidden",!t)}reset(){this.hist=[],this.gainStart=null}update(t,e,i,n,r,a){for(this.hist.push([a,t.z]);this.hist.length&&a-this.hist[0][0]>20;)this.hist.shift();let o=this.hist[0],l=this.hist.length>5?(t.z-o[1])/Math.max(1,a-o[0]):0;Math.abs(l)>15&&(this.hist=[[a,t.z]],l=0),l>.25&&this.gainStart===null&&(this.gainStart=t.z),l<-.4&&(this.gainStart=null);let c=this.gainStart===null?0:t.z-this.gainStart,h=Math.hypot(e.u,e.v)*3.6,u=(Math.atan2(-e.u,-e.v)*180/Math.PI+360)%360,d=Math.hypot(i.u,i.v)*3.6,p=(Math.atan2(-i.u,-i.v)*180/Math.PI+360)%360;Ge("ck-wind").textContent=h<1?"calma":we(h,0)+" km/h",Ge("ck-wfrom").textContent=h<1?"":"da "+Bi(u)+" \xB7 "+we(u,0)+"\xB0",Ge("ck-gwind").textContent="al campo "+(d<1?"calma":we(d,0)+" da "+Bi(p));let f=Ge("ck-avg");f.textContent=ll(l,1),f.className=l>.2?"up":l<-1.8?"down":"",Ge("ck-gain").textContent=c>5?"guadagno +"+we(c,0)+" m":"m/s su 20 s",n.cu?(Ge("ck-basek").textContent="base cumuli",Ge("ck-base").textContent=we(n.lcl,0)+" m"):(Ge("ck-basek").textContent="plafond termico",Ge("ck-base").textContent=n.zi>150?we(n.zi,0)+" m":"\u2013");let v=n.cu?n.lcl:n.zi;Ge("ck-dbase").textContent=v>150?t.z>v?"sopra di "+we(t.z-v,0)+" m":"mancano "+we(v-t.z,0)+" m":"nessuna termica";let m=Math.hypot(t.vx,t.vy)*3.6;Ge("ck-gs").textContent=we(m,0)+" km/h";let g=t.vz<-.05?m/3.6/-t.vz:1/0;Ge("ck-as").textContent="aria "+we(t.V*3.6,0)+" \xB7 eff "+(Number.isFinite(g)&&g<99?g.toFixed(1):"\u221E"),Ge("ck-lz").textContent=r.d>=1e3?(r.d/1e3).toFixed(1)+" km":we(r.d,0)+" m";let x=Ge("ck-need");x.textContent="serve "+(Number.isFinite(r.need)&&r.need<99?r.need.toFixed(1):"\u2013"),x.className=r.need>Math.max(4,(Number.isFinite(g)?g:9)*.85)?"warn":"";let M=(t.psi*180/Math.PI+360)%360;Ge("ck-lzarrow").style.transform=`rotate(${r.bearing-M}deg)`,this.drawRose(M,e,h,i,d);let _=t.air.turb||0;this.turbAvg=(this.turbAvg||0)+(_-(this.turbAvg||0))*.12;let b=this.turbAvg,w=b<.35?0:b<.8?1:b<1.5?2:3,y=Ge("ck-turb");y.textContent=["calma","leggera","turbolenta","molto turbol."][w],y.className=w?"t"+w:"";let T=t.air.wakeKind===2?"scia di edifici":t.air.wakeKind===1?"scia di alberi":t.air.wakeKind===3?"scia del paese":(t.air.rotor||0)>.5?"rotore sottovento":w?"raffiche":"aria liscia";Ge("ck-turbw").textContent=T}drawRose(t,e,i,n,r){let a=this.rose,o=window.devicePixelRatio||1,l=a.clientWidth||88;a.width!==Math.round(l*o)&&(a.width=Math.round(l*o),a.height=Math.round(l*o));let c=a.getContext("2d");c.setTransform(o,0,0,o,0,0),c.clearRect(0,0,l,l);let h=l/2-4,u=l/2,d=l/2;c.strokeStyle="rgba(255,255,255,0.35)",c.lineWidth=1,c.beginPath(),c.arc(u,d,h,0,Math.PI*2),c.stroke();let p=-t*Math.PI/180;c.font="700 10px system-ui",c.textAlign="center",c.textBaseline="middle",[["N",0],["E",90],["S",180],["O",270]].forEach(([v,m])=>{let g=m*Math.PI/180+p;c.fillStyle=v==="N"?"#ffd25a":"rgba(255,255,255,0.7)",c.fillText(v,u+Math.sin(g)*(h-9),d-Math.cos(g)*(h-9))});for(let v=0;v<360;v+=30){let m=v*Math.PI/180+p;c.beginPath(),c.moveTo(u+Math.sin(m)*h,d-Math.cos(m)*h),c.lineTo(u+Math.sin(m)*(h-4),d-Math.cos(m)*(h-4)),c.stroke()}let f=(v,m,g,x)=>{if(m<1)return;let M=Math.atan2(v.u,v.v)+p,_=Math.min(h-12,8+m*.9),b=Math.sin(M),w=-Math.cos(M);c.strokeStyle=g,c.fillStyle=g,c.lineWidth=x,c.beginPath(),c.moveTo(u-b*_,d-w*_),c.lineTo(u+b*_,d+w*_),c.stroke(),c.beginPath(),c.moveTo(u+b*(_+5),d+w*(_+5)),c.lineTo(u+b*_-w*5,d+w*_+b*5),c.lineTo(u+b*_+w*5,d+w*_-b*5),c.closePath(),c.fill()};f(n,r,"rgba(120,220,255,0.8)",2),f(e,i,"#ffffff",3),c.fillStyle="#ffd25a",c.beginPath(),c.moveTo(u,d-6),c.lineTo(u+5,d+5),c.lineTo(u,d+2),c.lineTo(u-5,d+5),c.closePath(),c.fill()}};var Ll=class{constructor(t,e,i,n){this.img=t,this.hf=e.near,this.sites=i,this.features=n,this.mini=document.getElementById("minimap"),this.fullWrap=document.getElementById("map-full"),this.full=document.getElementById("map-canvas"),this.fullOn=!1,this.miniOn=!0,this.miniRadius=3200;let r=a=>this.hf.inside(a.x,a.y,200);this.places=(n.places||[]).filter(r),this.peaks=(n.peaks||[]).filter(a=>r(a)&&a.ele&&a.ele>500).sort((a,o)=>o.ele-a.ele).slice(0,14)}toggleFull(t=!this.fullOn){return this.fullOn=t,this.fullWrap.classList.toggle("hidden",!t),t}toggleMini(t=!this.miniOn){this.miniOn=t,this.mini.classList.toggle("hidden",!t)}imgXY(t,e){let i=this.hf,n=this.img.width,r=this.img.height;return[(t-i.x0)/(i.x1-i.x0)*n,(i.y1-e)/(i.y1-i.y0)*r]}drawClouds(t,e,i,n){if(i)for(let r of i){if(r.a<.08)continue;let[a,o]=e(r.x,r.y);t.fillStyle=`rgba(255,255,255,${.22*r.a})`,t.beginPath(),t.arc(a,o,Math.max(2,r.R*n),0,Math.PI*2),t.fill()}}drawOverlays(t,e,i,n,r={}){t.lineWidth=Math.max(1,1.4*n);for(let a of this.features.lines||[])t.strokeStyle=a.kind==="hv"?"rgba(255,70,60,0.9)":"rgba(255,140,60,0.8)",t.setLineDash(a.kind==="hv"?[]:[4,3]),t.beginPath(),a.pts.forEach((o,l)=>{let[c,h]=e(o[0],o[1]);l?t.lineTo(c,h):t.moveTo(c,h)}),t.stroke();t.setLineDash([]);for(let a of this.sites.landings)a.polygon&&(t.fillStyle="rgba(80,255,140,0.35)",t.strokeStyle="rgba(80,255,140,0.95)",t.lineWidth=1.5,t.beginPath(),a.polygon.forEach((o,l)=>{let[c,h]=e(o[0],o[1]);l?t.lineTo(c,h):t.moveTo(c,h)}),t.closePath(),t.fill(),t.stroke());for(let a of this.sites.takeoffs){let[o,l]=e(a.x,a.y);t.fillStyle="#ffd25a",t.strokeStyle="#000",t.lineWidth=1,t.beginPath(),t.moveTo(o,l-7),t.lineTo(o+6,l+5),t.lineTo(o-6,l+5),t.closePath(),t.fill(),t.stroke(),r.labels&&this.label(t,o+8,l+4,a.name+" "+Math.round(a.h)+" m","#ffd25a")}if(i&&i.track&&i.track.length>1){t.lineWidth=2.2;for(let h=1;h<i.track.length;h++){let u=i.track[h-1],d=i.track[h],p=d.vz;t.strokeStyle=p>.2?"rgba(90,255,120,0.95)":p<-2?"rgba(255,90,90,0.9)":"rgba(255,255,255,0.85)";let[f,v]=e(u.x,u.y),[m,g]=e(d.x,d.y);t.beginPath(),t.moveTo(f,v),t.lineTo(m,g),t.stroke()}let[a,o]=e(i.track[i.track.length-1].x,i.track[i.track.length-1].y),[l,c]=e(i.x,i.y);t.strokeStyle="rgba(255,255,255,0.85)",t.beginPath(),t.moveTo(a,o),t.lineTo(l,c),t.stroke()}if(i&&i.state!=="idle"){let[a,o]=e(i.x,i.y);t.save(),t.translate(a,o),t.rotate(i.psi),t.fillStyle="#fff",t.strokeStyle="#000",t.lineWidth=1.5,t.beginPath(),t.moveTo(0,-10),t.lineTo(7,8),t.lineTo(0,4),t.lineTo(-7,8),t.closePath(),t.fill(),t.stroke(),t.restore()}}label(t,e,i,n,r="#fff"){t.font="600 12px system-ui, sans-serif",t.lineWidth=3,t.strokeStyle="rgba(0,0,0,0.75)",t.strokeText(n,e,i),t.fillStyle=r,t.fillText(n,e,i)}windArrow(t,e,i,n){if(!n||n.kmh<.5){this.label(t,e-16,i+4,"calma","#cfe");return}let r=(n.from+180)*Math.PI/180;t.save(),t.translate(e,i),t.rotate(r),t.strokeStyle="#cfe",t.fillStyle="#cfe",t.lineWidth=2.5,t.beginPath(),t.moveTo(0,12),t.lineTo(0,-10),t.stroke(),t.beginPath(),t.moveTo(0,-14),t.lineTo(5,-6),t.lineTo(-5,-6),t.closePath(),t.fill(),t.restore(),this.label(t,e+12,i+4,Math.round(n.kmh)+" km/h","#cfe")}drawMini(t,e,i){if(!this.miniOn||!this.img)return;let n=this.mini,r=window.devicePixelRatio||1,a=n.clientWidth,o=n.clientHeight;n.width!==a*r&&(n.width=a*r,n.height=o*r);let l=n.getContext("2d");l.setTransform(r,0,0,r,0,0),l.clearRect(0,0,a,o);let c=this.miniRadius,h=t.x,u=t.y,d=a/(2*c),p=(x,M)=>[a/2+(x-h)*d,o/2-(M-u)*d],[f,v]=this.imgXY(h-c,u+c),[m,g]=this.imgXY(h+c,u-c);l.fillStyle="#123",l.fillRect(0,0,a,o),l.drawImage(this.img,f,v,m-f,g-v,0,0,a,o),this.drawClouds(l,p,i,d),this.drawOverlays(l,p,t,1),this.windArrow(l,22,22,e),l.fillStyle="#fff",l.font="700 11px system-ui",l.fillText("N",a-14,15)}drawFull(t,e,i){if(!this.fullOn||!this.img)return;let n=this.full,r=window.devicePixelRatio||1,a=n.clientWidth,o=n.clientHeight;(n.width!==Math.round(a*r)||n.height!==Math.round(o*r))&&(n.width=Math.round(a*r),n.height=Math.round(o*r));let l=n.getContext("2d");l.setTransform(r,0,0,r,0,0),l.fillStyle="#0b1622",l.fillRect(0,0,a,o);let c=this.img.width,h=this.img.height,u=Math.min(a/c,o/h),d=(a-c*u)/2,p=(o-h*u)/2;l.drawImage(this.img,d,p,c*u,h*u);let f=(x,M)=>{let[_,b]=this.imgXY(x,M);return[d+_*u,p+b*u]};l.save(),l.beginPath(),l.rect(d,p,c*u,h*u),l.clip();for(let x of this.places){let[M,_]=f(x.x,x.y);l.fillStyle="#fff",l.beginPath(),l.arc(M,_,2.5,0,6.3),l.fill(),this.label(l,M+5,_-4,x.name)}for(let x of this.peaks){let[M,_]=f(x.x,x.y);l.fillStyle="#ffe9b0",l.beginPath(),l.moveTo(M,_-4),l.lineTo(M+4,_+3),l.lineTo(M-4,_+3),l.fill(),this.label(l,M+6,_+4,x.name+" "+Math.round(x.ele),"#ffe9b0")}this.drawClouds(l,f,i,c*u/(this.hf.x1-this.hf.x0)),this.drawOverlays(l,f,t,1.3,{labels:!0}),l.restore();let[v]=f(0,0),[m]=f(2e3,0),g=m-v;l.fillStyle="rgba(0,0,0,0.55)",l.fillRect(16,o-40,g+20,26),l.strokeStyle="#fff",l.lineWidth=2,l.beginPath(),l.moveTo(26,o-22),l.lineTo(26+g,o-22),l.stroke(),this.label(l,26,o-27,"2 km"),this.windArrow(l,a-60,40,e),this.label(l,a-64,76,"N \u2191")}};var Ih=5e3,Mf=160;function sy(){let t=In(128,4,4,91),e=new Uint8Array(16384*4);for(let n=0;n<128;n++)for(let r=0;r<128;r++){let a=(r+.5)/128*2-1,o=(n+.5)/128*2-1,l=Math.sqrt(a*a+o*o),c=t[n*128+r],h=ot(1-l*(.85+.45*(1-c)),0,1);h=Math.pow(h,.8)*(.55+.6*c);let u=(n*128+r)*4;e[u]=e[u+1]=e[u+2]=255,e[u+3]=ot(h,0,1)*255}let i=new oi(e,128,128,ke);return i.minFilter=Ze,i.magFilter=xe,i.generateMipmaps=!0,i.needsUpdate=!0,i}function ry(s){let t=s>>>0||1;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var Il=class{constructor(t){let e=new cn(1,1),i=new Ur;i.index=e.index,i.setAttribute("position",e.attributes.position),i.setAttribute("uv",e.attributes.uv),this.aCenter=new bn(new Float32Array(Ih*3),3),this.aInfo=new bn(new Float32Array(Ih*4),4),this.aCenter.setUsage(el),this.aInfo.setUsage(el),i.setAttribute("aCenter",this.aCenter),i.setAttribute("aInfo",this.aInfo),i.instanceCount=0,this.geo=i,this.uniforms={uTex:{value:sy()},uSunDir:{value:new O(0,1,0)},uSunCol:{value:new Bt(1,1,1)},uSunI:{value:5},uAmb:{value:new Bt(.55,.62,.72)},uFogCol:{value:new Bt(.7,.75,.8)},uFogD:{value:2e-5}};let n=new mi({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:`
        attribute vec3 aCenter; attribute vec4 aInfo;
        varying vec2 vUv; varying float vShade; varying float vAlpha; varying float vBase; varying vec3 vW; varying float vLit; varying float vDist;
        uniform vec3 uSunDir;
        #include <common>
        #include <logdepthbuf_pars_vertex>
        void main() {
          vUv = uv; vShade = aInfo.y; vAlpha = aInfo.z; vBase = aInfo.w;
          vec4 mv = viewMatrix * vec4(aCenter, 1.0);
          mv.xy += position.xy * aInfo.x;
          vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
          vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
          vW = aCenter + (right * position.x + up * position.y) * aInfo.x;
          vLit = 0.5 + 0.5 * dot(normalize(vec3(position.x, position.y, 0.35) * mat3(viewMatrix)), uSunDir);
          vDist = length(mv.xyz);
          gl_Position = projectionMatrix * mv;
          #include <logdepthbuf_vertex>
        }`,fragmentShader:`
        uniform sampler2D uTex; uniform vec3 uSunCol; uniform float uSunI; uniform vec3 uAmb; uniform vec3 uFogCol; uniform float uFogD;
        varying vec2 vUv; varying float vShade; varying float vAlpha; varying float vBase; varying vec3 vW; varying float vLit; varying float vDist;
        #include <common>
        #include <logdepthbuf_pars_fragment>
        void main() {
          #include <logdepthbuf_fragment>
          float a = texture2D(uTex, vUv).a * vAlpha;
          a *= smoothstep(vBase - 12.0, vBase + 30.0, vW.y);
          if (a < 0.01) discard;
          float h = clamp(vShade, 0.0, 1.0);
          float alb = mix(0.55, 0.97, smoothstep(0.0, 0.6, h));
          vec3 col = alb * (uSunCol * uSunI * (0.42 + 0.78 * vLit) / 3.14159 + uAmb * 0.6);
          float fog = 1.0 - exp(-pow(uFogD * vDist, 2.0));
          col = mix(col, uFogCol, fog * 0.92);
          gl_FragColor = vec4(col, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.mesh=new Zt(i,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,t.add(this.mesh);let r=new Tn(1,14,8),a=new Mn({colorWrite:!1,depthWrite:!1});this.proxy=new xr(r,a,Mf),this.proxy.castShadow=!0,this.proxy.receiveShadow=!1,this.proxy.frustumCulled=!1,this.proxy.count=0,t.add(this.proxy),this.m4=new ue,this.q=new pi,this.sc=new O,this.ps=new O,this.layouts=new Map,this.order=[],this.tmp=new O,this.frame=0}layout(t){let e=this.layouts.get(t.seed);if(e)return e;let i=ry(t.seed),n=Math.round(22+26*i());e=[];for(let r=0;r<n;r++){let a=i()*Math.PI*2,o=Math.sqrt(i())*.95,l=Math.pow(Math.max(0,1-o*o),.65);e.push({x:Math.cos(a)*o,z:Math.sin(a)*o,y:i()*l,s:.32+.3*i(),base:o})}for(let r=0;r<10;r++){let a=r/10*Math.PI*2+i(),o=.25+.55*i();e.push({x:Math.cos(a)*o,z:Math.sin(a)*o,y:.02,s:.38+.2*i(),base:o})}return this.layouts.set(t.seed,e),e}update(t,e,i,n){let r=this.uniforms;r.uSunDir.value.copy(i.sunDir),r.uSunCol.value.copy(i.sun.color),r.uSunI.value=i.sun.intensity,r.uFogCol.value.copy(n.fog.color),r.uFogD.value=n.fog.density,r.uAmb.value.setRGB(.5,.58,.7).multiplyScalar(.4+n.environmentIntensity);let a=[],o=e.position;for(let u of t){if(u.a<=.01)continue;let d=this.layout(u),p=u.R,f=u.H,v=u.x,m=-u.y,g=ot(u.a,0,1)*(.55+.45*Math.min(1,u.g*2)),x=Math.max(.35,Math.min(1,u.g*2.2))*(u.a<.6?.6+.4*u.a:1),M=Math.ceil(d.length*x);for(let _=0;_<M&&a.length<Ih;_++){let b=d[_],w=(b.s*p*.95+40)*(.6+.4*Math.min(1,u.g*1.5)),y=u.base+w*.32+b.y*Math.max(0,f-w*.4);a.push([v+b.x*p,y,m+b.z*p,w*1.9,(y-u.base)/Math.max(f,60),g*(.75+.25*b.base),u.base])}}for(let u of a)u[7]=(u[0]-o.x)**2+(u[1]-o.y)**2+(u[2]-o.z)**2;a.sort((u,d)=>d[7]-u[7]);let l=this.aCenter.array,c=this.aInfo.array;for(let u=0;u<a.length;u++){let d=a[u];l[u*3]=d[0],l[u*3+1]=d[1],l[u*3+2]=d[2],c[u*4]=d[3],c[u*4+1]=d[4],c[u*4+2]=d[5],c[u*4+3]=d[6]}this.geo.instanceCount=a.length,this.aCenter.needsUpdate=!0,this.aInfo.needsUpdate=!0;let h=0;for(let u of t){if(h>=Mf)break;if(u.a<.15)continue;let d=Math.max(.2,u.a);this.ps.set(u.x,u.base+u.H*.35,-u.y),this.sc.set(u.R*.82*d,Math.max(30,u.H*.45),u.R*.82*d),this.m4.compose(this.ps,this.q,this.sc),this.proxy.setMatrixAt(h++,this.m4)}this.proxy.count=h,this.proxy.instanceMatrix.needsUpdate=!0,this.layouts.size>600&&this.layouts.clear()}};var bi=s=>document.getElementById(s),bf=[["Temperature",[["tmax","T massima al suolo",0,40,.5,"\xB0C"],["amp","Escursione giorno-notte",2,16,.5,"\xB0C"],["td","Rugiada al suolo (Td)",-12,24,.5,"\xB0C"],["t1500","T a 1500 m",-12,26,.5,"\xB0C"],["lapse","Gradiente fino all'inversione",.4,1,.01,"\xB0C/100 m"],["lapseUp","Gradiente sopra l'inversione",.4,1,.01,"\xB0C/100 m"]]],["Inversione",[["invBase","Quota della base",300,5500,50,"m"],["invThick","Spessore",0,800,25,"m"],["invDT","Intensit\xE0",0,8,.5,"\xB0C"]]],["Vento",[["w0kmh","Al suolo",0,50,1,"km/h","w0dir"],["w1kmh","A 1000 m",0,60,1,"km/h","w1dir"],["w2kmh","A 2500 m",0,80,1,"km/h","w2dir"]]],["Cielo e mare",[["veilAm","Velature al mattino",0,1,.05,"%"],["veilPm","Velature al pomeriggio",0,1,.05,"%"],["tsea","T del mare",10,30,.5,"\xB0C"]]],["Evoluzione nella giornata",[["dTd","Umidit\xE0 (Td) per ora",-1,1,.05,"\xB0C/h"],["dT1500","T in quota per ora",-1,1,.05,"\xB0C/h"]]]];function ay(s,t){return t==="%"?Math.round(s*100)+" %":t==="\xB0C/100 m"?s.toFixed(2)+" "+t:t==="\xB0C/h"?(s>0?"+":"")+s.toFixed(2)+" "+t:(Math.abs(s)<10&&s%1?s.toFixed(1):String(Math.round(s)))+" "+t}var Dl=class{constructor(t,e){this.day=t,this.ctx=e,this.el=bi("daypanel"),this.inputs={},this.minutesView=750,this.dirty=!1,this.build()}build(){let t=bi("dp-presets");t.innerHTML=Object.entries(_h).map(([i,n])=>`<button class="chip" data-p="${i}">${n.label}</button>`).join(""),t.querySelectorAll("button").forEach(i=>i.onclick=()=>{let n=_h[i.dataset.p].p;this.day.set({...Ws,tsea:this.day.p.tsea,...n}),this.sync(),this.changed()});let e=bi("dp-form");e.innerHTML=bf.map(([i,n])=>`<fieldset><legend>${i}</legend>${n.map(([r,a,o,l,c,h,u])=>`
      <label class="dp-row"><span>${a}</span>
        ${u?`<select data-dir="${u}">${[...Array(16).keys()].map(d=>`<option value="${d*22.5}">${Bi(d*22.5)}</option>`).join("")}</select>`:""}
        <input type="range" data-k="${r}" min="${o}" max="${l}" step="${c}">
        <b data-v="${r}"></b></label>`).join("")}</fieldset>`).join("")+'<fieldset><legend>Brezza di mare</legend><label class="dp-row"><span>Brezza attiva</span><input type="checkbox" id="dp-breeze"><b></b></label></fieldset>',e.querySelectorAll("input[type=range]").forEach(i=>{this.inputs[i.dataset.k]=i,i.oninput=()=>{this.day.set({[i.dataset.k]:Number(i.value)}),this.showVal(i.dataset.k),this.changed()}}),e.querySelectorAll("select[data-dir]").forEach(i=>{this.inputs[i.dataset.dir]=i,i.onchange=()=>{this.day.set({[i.dataset.dir]:Number(i.value)}),this.changed()}}),bi("dp-breeze").onchange=i=>{this.day.set({breeze:i.target.checked?1:0}),this.changed()},bi("dp-hour").oninput=i=>{this.minutesView=Number(i.target.value),this.draw()},bi("dp-close").onclick=()=>this.close(),bi("dp-reset").onclick=()=>{this.day.set({...Ws,tsea:Xs(this.ctx.doy())}),this.sync(),this.changed()},window.addEventListener("resize",()=>{this.isOpen()&&this.draw()})}units(t){for(let[,e]of bf)for(let i of e)if(i[0]===t)return i[5];return""}showVal(t){let e=this.el.querySelector(`[data-v="${t}"]`);e&&(e.textContent=ay(this.day.p[t],this.units(t)))}sync(){for(let[t,e]of Object.entries(this.inputs))if(e.tagName==="SELECT"){let i=Math.round((this.day.p[t]%360+360)%360/22.5)*22.5%360;e.value=String(i)}else e.value=String(this.day.p[t]),this.showVal(t);bi("dp-breeze").checked=!!this.day.p.breeze}changed(){this.dirty=!0,this.draw(),this.ctx.onApply(!1)}isOpen(){return!this.el.classList.contains("hidden")}open(){this.minutesView=Math.round(this.ctx.minutes());let t=bi("dp-hour");t.value=String(ot(this.minutesView,480,1140)),this.dirty=!1,this.sync(),this.el.classList.remove("hidden"),requestAnimationFrame(()=>this.draw())}close(){this.el.classList.add("hidden"),this.ctx.onClose(this.dirty)}draw(){let t=this.minutesView,e=this.day.diag(t,this.ctx.sunElev(t)),i=this.day.breeze(t,this.ctx.doy()),n=i.k*i.max*3.6,r=vl(e,this.day,n);bi("dp-hourlbl").textContent=ki(t);let a=e.cu?`base cumuli <b>${we(e.lcl,0)} m</b> \xB7 spessore nube <b>${we(e.depth,0)} m</b>`:`plafond <b>${e.zi>150?we(e.zi,0)+" m":"\u2013"}</b> \xB7 cumuli non si formano (base teorica ${we(e.lcl,0)} m)`;bi("dp-sum").innerHTML=`<div class="dp-verdict">${r.verdict}: ${r.term}${r.climb>.3?` (~${r.climb.toFixed(1)} m/s nei nuclei)`:""}</div>
      <div>${e.sky}</div>
      <div>al suolo ${e.Ts.toFixed(1)} \xB0C, bolla ${e.T0.toFixed(1)} \xB0C, rugiada ${e.Td.toFixed(1)} \xB0C \xB7 ${a}</div>
      <div>vento a 1000 m ${Math.round(this.day.p.w1kmh)} km/h da ${Bi(this.day.p.w1dir)} \xB7 brezza al campo ${Math.round(n)} km/h</div>
      ${r.notes.length?`<div class="dp-notes">${r.notes.join(" \xB7 ")}</div>`:""}`,this.drawEmagram(e,t),this.drawDay()}drawEmagram(t,e){let i=bi("dp-emagram"),n=window.devicePixelRatio||1,r=i.clientWidth,a=i.clientHeight;i.width=r*n,i.height=a*n;let o=i.getContext("2d");o.setTransform(n,0,0,n,0,0),o.clearRect(0,0,r,a);let l=ot(Math.max(4e3,(t.cloudTop||0)+600),4e3,1e4),c=this.day,h=Math.ceil((t.T0+4)/5)*5,u=Math.floor((c.envT(l,e)-4)/5)*5,d={l:38,r:10,t:10,b:22},p=x=>d.l+(x-u)/(h-u)*(r-d.l-d.r),f=x=>a-d.b-x/l*(a-d.t-d.b);o.font="10px system-ui",o.lineWidth=1,o.strokeStyle="rgba(255,255,255,0.08)",o.fillStyle="rgba(255,255,255,0.5)";for(let x=u;x<=h;x+=5)o.beginPath(),o.moveTo(p(x),f(0)),o.lineTo(p(x),f(l)),o.stroke(),o.fillText(x+"\xB0",p(x)-7,a-7);let v=l>6e3?1e3:500;for(let x=0;x<=l;x+=v)o.beginPath(),o.moveTo(d.l,f(x)),o.lineTo(r-d.r,f(x)),o.stroke(),o.fillText(String(x),2,f(x)+3);o.strokeStyle="rgba(255,190,120,0.12)";for(let x=u;x<=h+40;x+=5)o.beginPath(),o.moveTo(p(x),f(0)),o.lineTo(p(x-Gs*l/100),f(l)),o.stroke();o.setLineDash([2,4]),o.strokeStyle="rgba(255,210,90,0.45)",o.fillStyle="rgba(255,210,90,0.8)";for(let x of this.ctx.sites.takeoffs)o.beginPath(),o.moveTo(d.l,f(x.h)),o.lineTo(r-d.r,f(x.h)),o.stroke(),o.fillText(x.name,r-d.r-92,f(x.h)-3);o.setLineDash([]),c.p.invDT>0&&c.p.invThick>0&&(o.fillStyle="rgba(255,120,60,0.12)",o.fillRect(d.l,f(c.p.invBase+c.p.invThick),r-d.l-d.r,f(c.p.invBase)-f(c.p.invBase+c.p.invThick))),t.cu&&(o.fillStyle="rgba(255,255,255,0.16)",o.fillRect(d.l,f(t.cloudTop),r-d.l-d.r,f(t.lcl)-f(t.cloudTop))),o.strokeStyle="#ff6b5f",o.lineWidth=2.2,o.beginPath();for(let x=0;x<=l;x+=25){let M=p(c.envT(x,e)),_=f(x);x?o.lineTo(M,_):o.moveTo(M,_)}o.stroke(),o.strokeStyle="#6fb6ff",o.setLineDash([5,4]),o.lineWidth=1.6,o.beginPath(),o.moveTo(p(t.Td),f(0)),o.lineTo(p(t.Td-yh*t.lcl/100),f(t.lcl)),o.stroke(),o.setLineDash([]),o.strokeStyle="#ffd25a",o.lineWidth=2,o.beginPath();let m=t.cu?t.cloudTop:t.zi;for(let x=0;x<=Math.min(l,m+1);x+=25){let M=p(t.Tp(x)),_=f(x);x?o.lineTo(M,_):o.moveTo(M,_)}o.stroke();let g=(x,M,_)=>{o.strokeStyle=_,o.fillStyle=_,o.lineWidth=1.4,o.beginPath(),o.moveTo(d.l,f(x)),o.lineTo(r-d.r,f(x)),o.stroke(),o.font="600 11px system-ui",o.fillText(M,d.l+4,f(x)-4),o.font="10px system-ui"};t.cu?(g(t.lcl,"base "+Math.round(t.lcl)+" m","#ffffff"),g(t.cloudTop,"cima "+Math.round(t.cloudTop)+" m","rgba(255,255,255,0.6)")):t.zi>150&&g(t.zi,"plafond "+Math.round(t.zi)+" m","#9fe7ff"),o.fillStyle="rgba(255,255,255,0.6)",o.fillText("\u2014 curva di stato   \u2014 bolla (+1,5 \xB0C)   - - rugiada",d.l+4,d.t+10)}drawDay(){let t=bi("dp-daychart"),e=window.devicePixelRatio||1,i=t.clientWidth,n=t.clientHeight;t.width=i*e,t.height=n*e;let r=t.getContext("2d");r.setTransform(e,0,0,e,0,0),r.clearRect(0,0,i,n);let a=this.day.forecast(this.ctx.sunElev,8,18),o=ot(Math.max(2500,...a.map(p=>(p.cu?Math.min(p.cloudTop,6e3):p.zi)+300)),2500,6500),l={l:38,r:10,t:14,b:20},c=p=>l.l+(p-8)/10*(i-l.l-l.r),h=p=>n-l.b-p/o*(n-l.t-l.b);r.font="10px system-ui",r.fillStyle="rgba(255,255,255,0.5)",r.strokeStyle="rgba(255,255,255,0.08)";for(let p=0;p<=o;p+=1e3)r.beginPath(),r.moveTo(l.l,h(p)),r.lineTo(i-l.r,h(p)),r.stroke(),r.fillText(String(p),2,h(p)+3);for(let p=8;p<=18;p+=2)r.fillText(p+"h",c(p)-6,n-6);let u=(i-l.l-l.r)/a.length*.8;for(let p of a){let f=c(p.h)-u/2,v=ot(p.wstar*1.15/3.2,0,1);p.zi>150&&p.wstar>.35&&(r.fillStyle=`rgba(${Math.round(60+195*v)}, ${Math.round(170+40*(1-v))}, ${Math.round(255-180*v)}, 0.55)`,r.fillRect(f,h(p.zi),u,h(0)-h(p.zi))),p.cu&&(r.fillStyle=p.depth>3500?"rgba(180,180,200,0.9)":"rgba(255,255,255,0.75)",r.fillRect(f,h(Math.min(p.cloudTop,o)),u,h(p.lcl)-h(Math.min(p.cloudTop,o))))}r.strokeStyle="#7cf2c8",r.lineWidth=1.6,r.beginPath(),a.forEach((p,f)=>{let v=n-l.b-p.br*3.6/30*(n-l.t-l.b)*.35;f?r.lineTo(c(p.h),v):r.moveTo(c(p.h),v)}),r.stroke();let d=c(this.minutesView/60);r.strokeStyle="#ffd25a",r.lineWidth=1.5,r.beginPath(),r.moveTo(d,l.t),r.lineTo(d,n-l.b),r.stroke(),r.fillStyle="rgba(255,255,255,0.65)",r.fillText("plafond e forza della termica (colore) \xB7 nubi in bianco \xB7 brezza in verde",l.l+4,l.t-3)}};var ta=class{constructor(t,e,i){this.x=t,this.y=e;let n=Math.max(i.height(t,e),0);this.group=new Re,this.group.position.set(t,n,-e);let r=new Zt(new wn(.05,.07,6,6),new Ce({color:12567495,roughness:.5,metalness:.4}));r.position.y=3,this.group.add(r);let a=new wn(.42,.22,2.4,14,5,!0);a.translate(0,-1.2,0);let o=[],l=a.attributes.position;for(let c=0;c<l.count;c++){let u=Math.floor(-l.getY(c)/2.4*5-.001)%2===0?new Bt(16734751):new Bt(16119285);o.push(u.r,u.g,u.b)}a.setAttribute("color",new $t(o,3)),this.sock=new Zt(a,new Ce({vertexColors:!0,side:li,roughness:.8})),this.pivot=new Re,this.pivot.position.y=5.9,this.pivot.add(this.sock),this.group.add(this.pivot),this.t=Math.random()*10}update(t,e){this.t+=t;let i=Math.hypot(e.u,e.v)*3.6,n=ot(i/26,0,1),r=Math.atan2(e.u,e.v),a=Math.sin(this.t*(3+i*.2))*(.05+.08*n);this.pivot.rotation.order="YXZ",this.pivot.rotation.y=-r+a*.6,this.pivot.rotation.x=n*86*pt+4*pt+a}};function Sf(s,t,e){let i=Math.max(e.height(s,t),0)+.08,n=new Re,r=new Zt(new br(6,40),new Ce({color:16738842,roughness:.9}));r.rotation.x=-Math.PI/2;let a=new Zt(new Ar(2.2,3.4,40),new Ce({color:16777215,roughness:.9}));return a.rotation.x=-Math.PI/2,a.position.y=.02,n.add(r,a),n.position.set(s,i,-t),n.traverse(o=>{o.material&&(o.material.polygonOffset=!0,o.material.polygonOffsetFactor=-2)}),n}var Nl=class{constructor(t,e,i){this.container=t,this.items=e.map(n=>{let r=document.createElement("div");r.className="plabel",r.textContent=n.name,t.appendChild(r);let a=Math.max(i.height(n.x,n.y),0);return{el:r,v:new O(n.x,a+40,-n.y),shown:!1}}),this.on=!0,this.tmp=new O}toggle(t=!this.on){return this.on=t,t||this.items.forEach(e=>{e.el.style.display="none",e.shown=!1}),t}update(t,e,i){if(!this.on)return;let n=[],r=[];for(let a of this.items){let o=a.v.distanceTo(t.position),l=this.tmp.copy(a.v).applyMatrix4(t.matrixWorldInverse).z<-1;this.tmp.copy(a.v).project(t);let c=l&&o<9e3&&Math.abs(this.tmp.x)<1.05&&Math.abs(this.tmp.y)<1.05;a.d=o,a.sx=(this.tmp.x+1)/2*e,a.sy=(1-this.tmp.y)/2*i,c?r.push(a):a.shown&&(a.el.style.display="none",a.shown=!1)}r.sort((a,o)=>a.d-o.d);for(let a of r){let l=!n.some(c=>Math.abs(c.sx-a.sx)<90&&Math.abs(c.sy-a.sy)<22);l!==a.shown&&(a.el.style.display=l?"block":"none",a.shown=l),l&&(n.push(a),a.el.style.transform=`translate(${a.sx}px, ${a.sy}px) translate(-50%, -100%)`,a.el.style.opacity=String(ot(1.25-a.d/9e3,.3,1)))}}};var oe=s=>document.getElementById(s),wf={gallodoro:[{label:"E",hd:100},{label:"NE",hd:70},{label:"SE",hd:130}],veneretta:[{label:"E",hd:85},{label:"NE",hd:62},{label:"SO",hd:220}]};function Fn(s,t,e,i){s.innerHTML="";for(let n of t){let r=document.createElement("button");r.className="chip"+(n.value===e?" on":""),r.innerHTML=n.html,r.onclick=()=>{[...s.children].forEach(a=>a.classList.remove("on")),r.classList.add("on"),i(n.value)},s.appendChild(r)}}function oy(){try{return new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Rome"}).format(new Date)}catch{return new Date().toISOString().slice(0,10)}}var Fl=class{constructor(t,e,i,n,r,a){this.sites=t,this.origin=e,this.onChange=n,this.cfg={takeoff:t.takeoffs[0].id,launch:0,wing:"ena",date:oy(),minutes:750,windFrom:90,windKmh:0,quality:i,terrain:"sat",turb:"real",fov:100,incidents:"real",coach:"voce"};try{let l=JSON.parse(localStorage.getItem("termiche.cfg")||"null");l&&Object.assign(this.cfg,l,{quality:i})}catch{}this.buildTakeoffs(),this.buildWing(),this.buildTime(),Fn(oe("m-q"),["alta","media","bassa"].map(l=>({value:l,html:l})),i,l=>a(l)),Fn(oe("m-terrain"),[{value:"sat",html:"satellite"},{value:"draw",html:"disegnato"}],this.cfg.terrain,l=>{this.cfg.terrain=l,this.save(),n("terrain")}),Fn(oe("m-turb"),[{value:"off",html:"spenta"},{value:"real",html:"realistica"},{value:"forte",html:"forte"}],this.cfg.turb,l=>{this.cfg.turb=l,this.save(),n("turb")}),Fn(oe("m-inc"),[{value:"off",html:"no"},{value:"real",html:"realistici"},{value:"severi",html:"severi"}],this.cfg.incidents,l=>{this.cfg.incidents=l,this.save(),n("incidents")}),Fn(oe("m-coach"),[{value:"voce",html:"a voce"},{value:"testo",html:"solo testo"},{value:"off",html:"spento"}],this.cfg.coach,l=>{this.cfg.coach=l,this.save(),n("coach")});let o=oe("m-fov");o.value=this.cfg.fov,oe("m-fovlbl").textContent=this.cfg.fov+"\xB0",o.oninput=()=>{this.cfg.fov=+o.value,oe("m-fovlbl").textContent=o.value+"\xB0",n("fov")},o.onchange=()=>this.save(),oe("m-go").onclick=()=>{this.save(),r(this.cfg)}}save(){let{takeoff:t,launch:e,wing:i,minutes:n,date:r,terrain:a,turb:o,fov:l,incidents:c,coach:h}=this.cfg;localStorage.setItem("termiche.cfg",JSON.stringify({takeoff:t,launch:e,wing:i,minutes:n,date:r,terrain:a,turb:o,fov:l,incidents:c,coach:h}))}setWorldNote(t){oe("m-world").innerHTML=t}get takeoff(){return this.sites.takeoffs.find(t=>t.id===this.cfg.takeoff)}get heading(){return wf[this.cfg.takeoff][this.cfg.launch]?.hd??this.takeoff.heading}buildTakeoffs(){Fn(oe("m-to"),this.sites.takeoffs.map(t=>({value:t.id,html:`${t.name}<small>${Math.round(t.h)} m</small>`})),this.cfg.takeoff,t=>{this.cfg.takeoff=t,this.cfg.launch=0,this.buildLaunch(),this.onChange("takeoff")}),this.buildLaunch()}buildLaunch(){let t=wf[this.cfg.takeoff];this.cfg.launch>=t.length&&(this.cfg.launch=0),Fn(oe("m-dir"),t.map((e,i)=>({value:i,html:"decollo "+e.label})),this.cfg.launch,e=>{this.cfg.launch=e,this.onChange("launch")})}buildWing(){let t=()=>{let e=Ve[this.cfg.wing];gf(oe("m-polar"),e);let i=Ah(e);oe("m-wingnote").textContent=`trim ${Math.round(e.vtrim*3.6)} km/h \xB7 caduta min ${e.wmin.toFixed(2)} m/s \xB7 max ${Math.round(e.vmax*3.6)} km/h \xB7 efficienza ${i.ld.toFixed(1)} (trim ${(e.vtrim/mf(e)).toFixed(1)})`};Fn(oe("m-wing"),Object.values(Ve).map(e=>({value:e.id,html:`${e.label}<small>${e.name.replace(e.label,"").trim()}</small>`})),this.cfg.wing,e=>{this.cfg.wing=e,t(),this.onChange("wing")}),requestAnimationFrame(t)}buildTime(){let t=oe("m-date"),e=oe("m-time");t.value=this.cfg.date;let i=n=>{let r=af(this.cfg.date,this.origin.lat,this.origin.lon),a=Math.max(0,(r.rise??360)-30),o=Math.min(1439,(r.set??1200)+30);e.min=String(a),e.max=String(o),n&&(this.cfg.minutes=Math.min(Math.max(this.cfg.minutes,a),o)),e.value=String(this.cfg.minutes),oe("m-timelbl").textContent=ki(this.cfg.minutes);let l=is(es(this.cfg.date,this.cfg.minutes),this.origin.lat,this.origin.lon);oe("m-sun").textContent=`alba ${ki(r.rise??0)} \xB7 tramonto ${ki(r.set??0)} \xB7 sole ${l.elevation.toFixed(0)}\xB0 alto, da ${Bi(l.azimuth)} (${l.azimuth.toFixed(0)}\xB0)`};t.onchange=()=>{t.value&&(this.cfg.date=t.value,i(!0),this.onChange("time"))},e.oninput=()=>{this.cfg.minutes=Number(e.value),i(!1),this.onChange("time")},i(!0),this.refreshTime=i}setDaySummary(t){oe("m-daysum").innerHTML=t}show(t){oe("menu").classList.toggle("hidden",!t)}};function ea(s){oe("pause").classList.toggle("hidden",!s)}function Tf(s,t,e,i,n){let r=s.result,a=oe("debrief");oe("d-verdict").textContent=r.verdict,oe("d-verdict").className="verdict "+r.grade;let o=Math.floor(r.time/60),l=Math.round(r.time%60),c=r.inLZ?r.inLZ:(r.cls>=0?Kd[r.cls]:"fuori area")+` \xB7 ${we(r.nearestD,0)} m dal campo`,h=[["Durata",`${o}:${String(l).padStart(2,"0")}`],["Distanza percorsa",(s.stats.dist/1e3).toFixed(2)+" km"],["Quota massima",we(s.stats.maxZ,0)+" m"],["Dislivello",we(s.stats.startZ-s.z,0)+" m"],["Contatto",`${r.vzImpact.toFixed(1)} m/s vert \xB7 ${(r.vg*3.6).toFixed(0)} km/h suolo`],["Dove",c],["Dal bersaglio",we(r.dTarget,0)+" m"],["Vela",Ve[e.wing].label]];oe("d-stats").innerHTML=h.map(([m,g])=>`<div><span>${m}</span><b>${g}</b></div>`).join("");let u=(r.events||[]).filter(m=>m.type!=="emergenza"||!0),d=m=>`${Math.floor(m/60)}:${String(Math.round(m%60)).padStart(2,"0")}`,p=m=>m<0?" a sinistra":m>0?" a destra":"",f=u.map(m=>{let g=m.dz!==void 0?`, ${Math.max(0,-m.dz).toFixed(0)} m persi`:"",x=m.dpsi!==void 0?Math.abs(m.dpsi)*180/Math.PI:0,M="",_="";if(m.type==="chiusura")M=`Chiusura${p(m.side)} del ${Math.round(m.k*100)}%`+(m.why==="indotta"?" (con la A)":m.why==="scarico"?" (ala esterna scarica)":"")+(m.dur?`, riaperta in ${m.dur.toFixed(1)} s`:"")+g+(m.dpsi!==void 0?`, rotta cambiata di ${x.toFixed(0)}\xB0`:""),_=x<45?"ok":"ko",M+=x<45?" \u2014 direzione tenuta bene":" \u2014 contrasta prima e di pi\xF9 col freno del lato aperto";else if(m.type==="frontale")M="Frontale"+(m.dur?`, riaperta in ${m.dur.toFixed(1)} s`:"")+g,_="ko";else if(m.type==="stallo")M="Stallo"+(m.dur?`, durato ${m.dur.toFixed(1)} s`:"")+g+" \u2014 troppo freno o termica presa coi freni gi\xF9",_="ko";else if(m.type==="vite")M=`Vite negativa${p(m.side)}`+(m.dur?`, durata ${m.dur.toFixed(1)} s`:"")+g+" \u2014 un freno solo troppo gi\xF9 o troppo in fretta",_="ko";else if(m.type==="paracadutale")M="Stallo paracadutale \u2014 uscita lasciando del tutto i freni e con l'acceleratore",_="ko";else if(m.type==="stalloB")M="Stallo in B"+(m.dur?`, tenuto ${m.dur.toFixed(0)} s`:"")+g,_="ok";else if(m.type==="emergenza")M="Emergenza lanciata",_="ko";else return"";return`<div class="${_}"><b>${d(m.t)}</b>${M}</div>`}).filter(Boolean);oe("d-events").innerHTML=f.length?f.join(""):'<div class="ok">Nessun inconveniente: vela sempre in controllo.</div>';let v=[];s.stats.maxG>1.8&&v.push(["G massimi",s.stats.maxG.toFixed(1)+" g"]),v.length&&(oe("d-stats").innerHTML+=v.map(([m,g])=>`<div><span>${m}</span><b>${g}</b></div>`).join("")),a.classList.remove("hidden"),ly(oe("d-profile"),s,t),oe("d-again").onclick=i,oe("d-menu").onclick=n}function ia(){oe("debrief").classList.add("hidden")}function ly(s,t,e){let i=s.getContext("2d"),n=window.devicePixelRatio||1,r=s.clientWidth||420,a=s.clientHeight||130;s.width=r*n,s.height=a*n,i.setTransform(n,0,0,n,0,0),i.clearRect(0,0,r,a);let o=t.track;if(o.length<2)return;let l=o[o.length-1].t||1,c=0,h=o.map(p=>Math.max(e.height(p.x,p.y),0));o.forEach(p=>{c=Math.max(c,p.z)}),c=Math.ceil((c+50)/100)*100;let u=p=>30+p/l*(r-40),d=p=>a-18-p/c*(a-30);i.strokeStyle="rgba(255,255,255,0.12)",i.fillStyle="rgba(255,255,255,0.5)",i.font="10px system-ui";for(let p=0;p<=c;p+=c>600?200:100)i.beginPath(),i.moveTo(30,d(p)),i.lineTo(r-10,d(p)),i.stroke(),i.fillText(String(p),2,d(p)+3);i.fillStyle="rgba(150,120,80,0.6)",i.beginPath(),i.moveTo(u(0),d(0)),o.forEach((p,f)=>i.lineTo(u(p.t),d(h[f]))),i.lineTo(u(l),d(0)),i.closePath(),i.fill(),i.strokeStyle="#ffd25a",i.lineWidth=2,i.beginPath(),o.forEach((p,f)=>f?i.lineTo(u(p.t),d(p.z)):i.moveTo(u(p.t),d(p.z))),i.stroke(),i.fillStyle="rgba(255,255,255,0.6)",i.fillText("quota e terreno sotto la traccia",34,12)}var cy=["https://overpass-api.de/api/interpreter","https://overpass.private.coffee/api/interpreter","https://maps.mail.ru/osm/tools/overpass/api/interpreter","https://overpass.kumi.systems/api/interpreter"],Ef="termiche-osm-v1",Af="osm-buildings-v1.json",hy=45*864e5;function Dh(s){return s=s^61^s>>>16,s=s+(s<<3)|0,s^=s>>>4,s=Math.imul(s,668265261),s^=s>>>15,(s>>>0)/4294967296}function uy(s,t){let e=n=>{let r=parseFloat(String(n).replace(",","."));return Number.isFinite(r)?r:null};if(s.height){let n=e(s.height);if(n&&n>1.5&&n<120)return n}if(s["building:levels"]){let n=e(s["building:levels"]);if(n&&n>0&&n<40)return n*3.1+1}let i=Dh(t);switch(s.building){case"garage":case"garages":case"shed":case"roof":case"hut":case"carport":case"kiosk":case"cabin":return 2.6+i;case"apartments":return(3+Math.floor(i*3))*3.1+1;case"hotel":return(3+Math.floor(i*4))*3.2+1;case"church":case"cathedral":case"chapel":return 11+i*8;case"commercial":case"retail":case"office":return(2+Math.floor(i*2))*3.2+1;case"industrial":case"warehouse":case"farm_auxiliary":case"barn":return 6+i*4;case"school":case"public":case"civic":return 8+i*4;case"ruins":return 3+i*2;default:return(1+Math.floor(i*2.6))*3.1+.8}}function dy(s,t){let e=[];for(let i of t)e.push(+((i.lon-s.lon)*s.kx).toFixed(1),+((i.lat-s.lat)*s.ky).toFixed(1));return e.length>=4&&e[0]===e[e.length-2]&&e[1]===e[e.length-1]&&(e.length-=2),e}function Pf(s){let t=0;for(let e=0,i=s.length-2;e<s.length;i=e,e+=2)t+=(s[i]+s[e])*(s[i+1]-s[e+1]);return t/2}function fy(s,t){let e=[];for(let i of s.elements||[]){let n=i.tags||{};if(!n.building||n.building==="no")continue;let r=[];if(i.type==="way"&&i.geometry)r.push(i.geometry);else if(i.type==="relation"&&i.members)for(let a of i.members)a.role==="outer"&&a.geometry&&r.push(a.geometry);for(let a of r){let o=dy(t,a);o.length<6||Math.abs(Pf(o))<12||e.push({h:+uy(n,i.id).toFixed(1),id:i.id,ring:o})}}return e}async function Lf(s,t){try{let c=await(await caches.open(Ef)).match(Af);if(c){let h=await c.json();if(Date.now()-h.t<hy&&h.list&&h.list.length)return{list:h.list,from:"cache"}}}catch{}let e=s.lat+Mi.y0/s.ky,i=s.lat+Mi.y1/s.ky,n=s.lon+Mi.x0/s.kx,r=s.lon+Mi.x1/s.kx,a=`${e.toFixed(5)},${n.toFixed(5)},${i.toFixed(5)},${r.toFixed(5)}`,o=`[out:json][timeout:90];(way["building"](${a});relation["building"](${a}););out geom qt;`;for(let l of cy)try{t&&t("scarico gli edifici da OpenStreetMap\u2026");let c=new AbortController,h=setTimeout(()=>c.abort(),7e4),u=await fetch(l,{method:"POST",body:"data="+encodeURIComponent(o),headers:{"Content-Type":"application/x-www-form-urlencoded"},signal:c.signal});if(clearTimeout(h),!u.ok)continue;let d=await u.json(),p=fy(d,s);if(!p.length)continue;try{await(await caches.open(Ef)).put(Af,new Response(JSON.stringify({t:Date.now(),list:p}),{headers:{"Content-Type":"application/json"}}))}catch{}return{list:p,from:l}}catch{}return{list:[],from:null}}var Rf=[[.86,.8,.68],[.9,.86,.78],[.8,.7,.55],[.93,.91,.86],[.78,.64,.5],[.84,.76,.62]].map(s=>s.map(t=>t*.6)),Cf=[[.6,.35,.25],[.64,.62,.58],[.55,.52,.48],[.66,.42,.3]].map(s=>s.map(t=>t*.7));function If(s,t,e){let i=new Re;i.name="edifici";let n=new Ce({vertexColors:!0,roughness:.92,metalness:0}),r=["near","core"];n.onBeforeCompile=c=>{dl(c,e,r),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute float aRoof;
varying float vRoof;
varying vec3 vWPos2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRoof = aRoof;
vWPos2 = (modelMatrix * vec4(transformed, 1.0)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying float vRoof; varying vec3 vWPos2; uniform float uSatMix;
${ul(r)}`).replace("#include <color_fragment>",`#include <color_fragment>
        {
          vec2 sp = vec2(vWPos2.x, -vWPos2.z);
          vec4 sc = sat_near(sp);
          vec4 s2 = sat_core(sp); sc.rgb = mix(sc.rgb, s2.rgb, s2.a); sc.a = max(sc.a, s2.a);
          float m = uSatMix * sc.a;
          // tetto: colore dalla foto; muri: intonaco appena tinto dal colore della zona
          vec3 roof = sc.rgb * 1.15;
          vec3 wall = diffuseColor.rgb * mix(vec3(1.0), 0.75 + 0.5 * sc.rgb / max(0.2, dot(sc.rgb, vec3(0.333))), 0.35);
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(wall, roof, vRoof), m);
        }`)},n.customProgramCacheKey=()=>"buildings-v1";let a=new Map,o=(c,h)=>`${Math.floor(c/1e3)},${Math.floor(h/1e3)}`;for(let c of s){let h=o(c.ring[0],c.ring[1]);a.has(h)||a.set(h,[]),a.get(h).push(c)}let l=0;for(let[,c]of a){let h=[],u=[],d=[],p=[],f=[];for(let g of c){let x=g.ring;if(Pf(x)>0){let C=[];for(let z=x.length-2;z>=0;z-=2)C.push(x[z],x[z+1]);x=C}let M=x.length/2,_=1/0,b=0;for(let C=0;C<M;C++){let z=Math.max(t.height(x[C*2],x[C*2+1]),0);_=Math.min(_,z),b+=z}let w=_-1.2,y=b/M+g.h,T=Dh(g.id*7+3),P=Rf[Math.floor(T*Rf.length)],R=Cf[Math.floor(Dh(g.id*13+1)*Cf.length)];for(let C=0;C<M;C++){let z=x[C*2],V=x[C*2+1],G=x[(C+1)%M*2],Z=x[(C+1)%M*2+1],H=G-z,q=Z-V,et=Math.hypot(H,q)||1,lt=q/et,It=-H/et,W=h.length/3,L=.92+.08*lt;h.push(z,w,-V,G,w,-Z,G,y,-Z,z,y,-V);for(let vt=0;vt<4;vt++)u.push(lt,0,-It);for(let vt=0;vt<4;vt++){let Tt=(vt<2?.78:1)*L;d.push(P[0]*Tt,P[1]*Tt,P[2]*Tt),p.push(0)}f.push(W,W+1,W+2,W,W+2,W+3)}let N=[];for(let C=0;C<M;C++)N.push(new qt(x[C*2],x[C*2+1]));let F=Er.triangulateShape(N,[]),k=h.length/3;for(let C=0;C<M;C++)h.push(x[C*2],y,-x[C*2+1]),u.push(0,1,0),d.push(R[0],R[1],R[2]),p.push(1);for(let C of F){let z=N[C[0]],V=N[C[1]],G=N[C[2]];(V.x-z.x)*(G.y-z.y)-(V.y-z.y)*(G.x-z.x)>0?f.push(k+C[0],k+C[1],k+C[2]):f.push(k+C[0],k+C[2],k+C[1])}}let v=new ce;v.setAttribute("position",new $t(h,3)),v.setAttribute("normal",new $t(u,3)),v.setAttribute("color",new $t(d,3)),v.setAttribute("aRoof",new $t(p,1)),v.setIndex(f),v.computeBoundingSphere(),l+=f.length/3;let m=new Zt(v,n);m.castShadow=!0,m.receiveShadow=!0,i.add(m)}return i.userData.tris=l,i}var Ul=s=>s<0?"sinistra":"destra",ns=s=>s<0?"sinistro":"destro",Ol=class{constructor(t){this.el=t,this.mode="voce",this.callouts=!0,this.last={},this.cur=null,this.timer=0,this.voice=null,this.colStart=null,this.flags={},this.school=null;let e=()=>{if(!("speechSynthesis"in window))return;let i=speechSynthesis.getVoices();this.voice=i.find(n=>/^it/i.test(n.lang)&&/google|natural|online/i.test(n.name))||i.find(n=>/^it/i.test(n.lang))||null};"speechSynthesis"in window&&(e(),speechSynthesis.onvoiceschanged=e)}setMode(t){this.mode=t,t!=="voce"&&"speechSynthesis"in window&&speechSynthesis.cancel(),t==="off"&&this.hide()}reset(){this.last={},this.cur=null,this.flags={},this.colStart=null,this.hide(),"speechSynthesis"in window&&speechSynthesis.cancel()}hide(){this.el.classList.remove("show")}say(t,e,i=5,n=6,r="warn"){if(this.mode==="off"||this.school&&this.school.mute.has(t))return;let a=performance.now()/1e3;if(!(this.last[t]&&a-this.last[t]<n)&&!(this.cur&&this.cur.until>a&&this.cur.prio>i)&&(this.last[t]=a,this.cur={key:t,prio:i,until:a+Math.max(2.2,e.length*.065)},this.el.textContent=e,this.el.className="coach show "+r,clearTimeout(this.timer),this.timer=setTimeout(()=>this.hide(),(this.cur.until-a)*1e3+600),this.mode==="voce"&&"speechSynthesis"in window)){i>=7&&speechSynthesis.cancel();let o=new SpeechSynthesisUtterance(e.replace(/[!:]/g,",").replace(/—/g,","));o.lang="it-IT",this.voice&&(o.voice=this.voice),o.rate=i>=8?1.15:1.05,o.pitch=1,speechSynthesis.speak(o)}}attach(t){t.on("stall",()=>this.say("stall","Stallo! Alza le mani, piano e insieme. Poi frena l'abbattuta.",9,4,"bad")),t.on("stallExit",()=>this.say("stallExit","La vela riparte: frena per fermare l'abbattuta!",8,3,"warn")),t.on("deepstall",e=>this.say("deep",e&&e.lock?"Stallo paracadutale: la vela non riparte da sola. Mani alte e spingi l'acceleratore!":"Stallo paracadutale: alza del tutto le mani, spingi l'acceleratore.",9,5,"bad")),t.on("spin",e=>this.say("spin",`Vite! Rilascia il freno ${ns(e)}!`,10,2.5,"bad")),t.on("spinExit",()=>this.say("spinExit","Fuori dalla vite: un colpo di freni per fermare l'abbattuta.",8,3,"warn")),t.on("collapse",e=>{this.colStart={t:t.t,psi:t.psi,side:e.side};let i=e.k>.45?` poi pompa il ${ns(e.side)}`:"",n=e.cravat?`Cravatta a ${Ul(e.side)}! Tieni la direzione e pompa a fondo il freno ${ns(e.side)}.`:e.why==="scarico"?`Ala esterna scarica, chiusa a ${Ul(e.side)}! Tieni la direzione; in cima frena l'esterno.`:`Chiusura a ${Ul(e.side)}! Tieni la direzione col freno ${ns(-e.side)} e sposta il peso a ${Ul(-e.side)},${i}.`;this.say("collapse",n.replace(",.","."),9,2,"bad")}),t.on("bstall",()=>this.say("bstall","Stallo in B: tieni le B ferme e simmetriche. Per uscire rilasciale insieme, decise.",7,6,"info")),t.on("bstallExit",()=>this.say("bstallExit","Vela ripartita: un colpo di freno se abbatte.",6,4,"ok")),t.on("frontal",()=>this.say("frontal","Frontale! Non frenare a fondo: un colpo deciso e simmetrico la aiuta a riaprirsi.",9,3,"bad")),t.on("reopen",e=>{e&&this.say("reopen","Riaperta. Riprendi la rotta con dolcezza.",4,4,"ok"),this.colStart=null}),t.on("cravatOpen",()=>this.say("cravOpen","Cravatta liberata.",5,4,"ok")),t.on("ears",e=>this.say("ears",e?"Orecchie dentro: scendi di pi\xF9, dirigi col peso.":"Orecchie fuori: lasciale riaprire, poi un colpo di freno se serve.",5,2,"info")),t.on("reserve",e=>this.say("reserve"+e,e===1?"Emergenza lanciata!":"Emergenza aperta: gambe unite, preparati a rotolare.",10,1,"bad"))}update(t,e){if(this.mode==="off"||t.state!=="flying")return;let i=t.input,n=t.wing.dyn,r=(i.bL+i.bR)/2,a=hi(n,"th",0),o=this.flags,l=t.mode;if(this.school){let u=l==="vite"||l==="cravatta"||l==="paracadutale"||l==="stallo"&&t.agl<200;o.badT=u?(o.badT||0)+.25:0,o.badT>9&&t.agl<450&&!t.reserve&&this.say("throw","Non ne stai uscendo e sei basso: lancia l'emergenza! Tasto J.",10,8,"bad");return}let c=l==="vite"||l==="cravatta"||l==="paracadutale"||l==="stallo"&&t.agl<200;if(o.badT=c?(o.badT||0)+.25:0,o.badT>7&&t.agl<450&&!t.reserve&&this.say("throw","Non ne stai uscendo e sei basso: lancia l'emergenza! Tasto J.",10,8,"bad"),l==="vite"&&(t.spin<0?i.bL:i.bR)>.35&&this.say("spin2",`Molla il freno ${ns(t.spin)}!`,10,2.5,"bad"),l==="stallo"||l==="vite"||l==="emergenza"||l==="paracadutale")return;if(l==="chiusura"||l==="cravatta"){let u=t.kL>t.kR?-1:1;(u<0?i.bR:i.bL)>.72?this.say("overbrake",`Non frenare troppo il ${ns(-u)}: rischi la vite!`,9,3,"bad"):this.colStart&&Math.abs((t.psi-this.colStart.psi+3*Math.PI)%(2*Math.PI)-Math.PI)>70*pt&&this.say("counter",`Stai girando: contrasta di pi\xF9 col ${ns(-u)}.`,8,3,"warn");return}if(l==="spirale"){this.say("spiral",`Spirale a ${t.n.toFixed(1)} g: rilascia piano il freno interno${t.wing.dyn.spiralLock?", e se non esce contrasta":""}.`,8,6,"bad");return}t.pitch<a-15*pt&&t.q<-.35&&r<.2?this.say("surge","La vela ti passa davanti: frena!",8,4,"warn"):t.pitch>a+12*pt&&r>.3&&this.say("back","Vela dietro: alza le mani, lasciala ripartire.",6,7,"warn"),l==="prestallo"?(o.preT=(o.preT||0)+.25,o.preT>.6&&this.say("prestall","Troppo freno: la vela rallenta, alza un po' le mani.",7,6,"warn")):o.preT=0;let h=e.turb||0;if(i.bar>.3&&h>.9&&this.say("bar","Aria turbolenta: togli l'acceleratore.",6,15,"warn"),o.handsT=h>.9&&r<.06?(o.handsT||0)+.25:0,o.handsT>4&&this.say("active","Turbolenza: tieni un filo di pressione sui freni, pilotaggio attivo.",4,25,"info"),t.agl<40&&Math.abs(t.phi)>30*pt&&this.say("low","Troppo basso per virare cos\xEC: livella!",8,6,"bad"),this.callouts){let u=t.agl,d=o.prevAgl??u;o.prevAgl=u;let p=Math.abs(t.phi)<20*pt&&t.vz<-.3;p&&d>10&&u<=10&&this.say("c10","Dieci metri: mani su, prendi velocit\xE0.",6,20,"info"),p&&d>3&&u<=3&&this.say("c3","Tre metri: frena progressivamente.",7,20,"info"),p&&d>1.3&&u<=1.3&&this.say("c1","A fondo!",8,20,"info")}}};var Jt=(s,t,e,i,n)=>s<=t?i:s>=e?n:i+(n-i)*(s-t)/(e-t),Df=s=>hi(s.wing.dyn,"th",0),Un=(s,t=.4)=>s.pitch<Df(s)-7*pt&&s.q<-.12?t:0,Nh=s=>Math.round(s),Nf=[{id:"manovre",label:"Manovre"},{id:"inconvenienti",label:"Inconvenienti"}],Fh=[{id:"bL",label:"freno sx",kind:"brake"},{id:"bR",label:"freno dx",kind:"brake"},{id:"ws",label:"peso",kind:"center"},{id:"bar",label:"acceleratore",kind:"bar"},{id:"aL",label:"A sx",kind:"riser"},{id:"aR",label:"A dx",kind:"riser"},{id:"bB",label:"B",kind:"riser"},{id:"ears",label:"orecchie",kind:"toggle"}],Uh=[{id:"spirale",group:"manovre",title:"Spirale picchiata",wing:"ena",dur:44,view:"dietro",short:"Ingresso progressivo, tenuta col freno esterno, uscita in due giri e risalita.",keys:["bL","bR","ws"],mute:["spiral","surge","back","stallExit"],variants:[{id:"colpo",title:"rilasci di colpo",opt:{abrupt:!0}},{id:"esterno",title:"tieni pi\xF9 freno esterno",opt:{outer:.22}},{id:"enc",title:"con una EN-C",wing:"enc",opt:{enc:!0}}],pilot(s,t,e,i){let n={bL:.08,bR:.08,ws:0},r=.7,a=i.outer??.12;if(t<3)e.phase("preparazione"),e.say("p0","Spirale picchiata. Prima di entrare guarda sotto e intorno: perderai centinaia di metri in pochi secondi.","Guarda sotto, poi entra.");else if(t<7)e.phase("ingresso"),e.say("p1","Peso a destra e freno destro progressivo: entra in una virata stretta.","Peso a destra, freno destro progressivo."),n.ws=Jt(t,3,4.5,0,1),n.bR=Jt(t,3,7,.15,.45);else if(t<10)e.phase("ingaggio"),e.say("p2","Continua a tirare: la vela accelera, il muso va gi\xF9 e il pilota viene spinto fuori. Ecco l'ingaggio.","Tira ancora: la vela ingaggia."),n.ws=1,n.bR=Jt(t,7,10,.45,r),n.bL=Jt(t,7,10,.08,a);else if(t<20)e.phase("tenuta"),n.ws=1,n.bR=r,n.bL=a,i.enc?e.say("p3c","Con la EN-C la spirale \xE8 pi\xF9 rapida e pi\xF9 ripida.","Tieni."):i.outer?t>14&&e.say("p3o",()=>`Con pi\xF9 freno esterno la spirale resta dolce: ${Math.round(-s.vz)} metri al secondo invece di quindici. Il freno esterno \xE8 il regolatore.`,"Pi\xF9 esterno: meno spirale."):e.say("p3","Spirale piena. Il freno esterno \xE8 il regolatore: un filo di esterno tiene la vela gonfia e ti permette di dosare la discesa.","Tieni, un filo di esterno."),t>15&&!i.outer&&e.say("p3b",()=>`Stai scendendo a ${Math.round(-s.vz)} metri al secondo con ${s.n.toFixed(1)} g: \xE8 il modo pi\xF9 rapido per perdere quota.`,"");else if(i.enc&&t<30&&!e.v.flat)e.phase(t<25?"mani su":"contrasta"),t<25?(e.say("p4c","Ora alzo le mani del tutto... ma la EN-C resta in spirale da sola: \xE8 la spirale stabile.","Mani su: resta in spirale."),n.bR=Jt(t,20,21,r,.08),n.bL=Jt(t,20,21,a,.08),n.ws=Jt(t,20,21.5,1,0)):(e.say("p5c","Per uscire devi contrastare: peso fuori e freno esterno, progressivo, finch\xE9 la vela si raddrizza.","Contrasta: freno esterno."),n.ws=-.6,n.bR=.08,n.bL=Jt(t,25,27,.08,.45),Math.abs(s.phi)<30*pt&&(e.v.flat=!0));else{let o=e.v;o.gmax=Math.max(o.gmax||0,s.n);let l=i.abrupt?20.5:28;!i.enc&&t<l?i.abrupt?(n.bR=Jt(t,20,20.5,r,.08),n.bL=.08,n.ws=Jt(t,20,20.5,1,0)):(n.bR=Jt(t,20,28,r,.08),n.bL=Jt(t,20,28,a,.08),n.ws=Jt(t,20,26,1,0)):n.bL=n.bR=.08+(i.abrupt?0:Un(s)),!o.rise&&s.vz>.8&&(o.rise=t),o.rise&&!o.surge&&s.pitch<Df(s)-2*pt&&s.q<0&&(o.surge=t),o.surge&&!o.level&&t>o.surge+3.5&&(o.level=t),!o.rise&&t>31&&(o.level=o.level||t),e.phase(o.level?"volo dritto":o.surge?"abbattuta":o.rise?"risalita":"uscita"),o.rise?o.surge?o.level?e.say("p6",()=>`Fatto: ${Nh(e.z0-s.z)} metri persi in ${Math.round(t-3)} secondi.`,""):e.say("p5b",i.abrupt?"Abbattuta non frenata.":"Ora: un colpo di freni per fermare l'abbattuta.","Frena l'abbattuta."):i.abrupt?e.say("p5a",()=>`Tutta l'energia della spirale diventa risalita, dopo un picco di ${o.gmax.toFixed(1)} g: la vela resta indietro, poi ti passa davanti con forza.`,""):e.say("p5","La vela risale e resta indietro: \xE8 l'energia della spirale. Aspetta; quando ti passa davanti, fermala con i freni.","Aspetta, poi frena l'abbattuta."):i.abrupt?e.say("p4a","Rilascio tutto di colpo...","Rilascia."):i.enc||e.say("p4","Uscita: rilascia piano il freno interno e il peso, in un giro o due. Mai di colpo.","Rilascia piano, in due giri.")}return n},goal(s){return[{ok:s.maxSink>8,text:s.maxSink>8?`Spirale ingaggiata: ${s.maxSink.toFixed(0)} m/s di discesa`:"La spirale non \xE8 ingaggiata: pi\xF9 freno interno e peso dentro"},{ok:s.maxG<3.6,text:s.maxG<3.6?`Carico sopportabile: ${s.maxG.toFixed(1)} g al massimo`:`${s.maxG.toFixed(1)} g: hai stretto o rilasciato troppo di colpo`},{ok:!s.bad.length,text:s.bad.length?`Inconvenienti: ${s.bad.join(", ")}`:"Nessuna chiusura n\xE9 abbattuta pericolosa"}]}},{id:"wingover",group:"manovre",title:"Wingover",wing:"ena",dur:34,view:"dietro",short:"Virate alterne a ritmo di pendolo, freno esterno in cima, fino a 80\xB0 e oltre.",keys:["bL","bR","ws"],mute:["spiral","surge","back","low"],variants:[{id:"presto",title:"inverti troppo presto",opt:{early:!0}},{id:"esterno",title:"in cima non freni l'esterno",opt:{noOuter:!0}},{id:"enc",title:"con una EN-C, oltre i 90\xB0",wing:"enc",opt:{enc:!0}}],pilot(s,t,e,i){let n={bL:.08,bR:.08,ws:0},r=e.v;r.k===void 0&&(r.k=0,r.side=1,r.lastP=0,r.peak=0,r.peaks=[]);let a=(i.enc,9),o=i.enc?[.32,.4,.46,.5,.53,.55,.55,.55]:i.noOuter?[.4,.5,.6,.68,.72,.72,.72]:[.4,.5,.6,.66,.7,.7,.7,.7,.7];if(t<3)return e.phase("preparazione"),e.say("w0","Wingover: virate alterne sempre pi\xF9 ampie, a ritmo del pendolo. Come spingere un'altalena.","Virate alterne, a ritmo."),n;if(r.k>=a){e.phase("uscita"),e.say("w9","Per uscire smetti di spingere: quando la vela torna in basso, un po' di freno su entrambi i lati e il pendolo si spegne.","Smetti di spingere, frena un po'.");let p=Math.abs(s.phi);return n.bL=n.bR=p>15*pt?.3:.12+Un(s,.3),p>55*pt&&!i.noOuter&&(s.phi>0?(n.bL=.45,n.bR=.12):(n.bR=.45,n.bL=.12)),r.mb=Math.max(r.mb||0,Math.abs(s.phi)/pt),t>r.tExit+7&&e.say("w10",()=>i.early?`Senza ritmo l'energia non entra: al massimo ${Math.round(r.mb)} gradi, contro i novanta del ritmo giusto.`:`Inclinazione massima ${Math.round(r.mb)} gradi.`,""),n}let l=Math.abs(s.phi);r.mb=Math.max(r.mb||0,l/pt);let c=Math.sign(s.p)!==Math.sign(r.lastP)&&Math.sign(s.phi)===r.side&&l>12*pt,h=i.early&&Math.sign(s.phi)===r.side&&l>Math.max(20*pt,.55*r.peak)&&Math.abs(s.p)>.4;if(r.peak=Math.max(r.peak,Math.sign(s.phi)===r.side?l:0),(r.k===0||c||h)&&(r.k>0&&r.peaks.push(r.peak/pt),r.peak=0,r.side=r.k===0?1:-r.side,r.k++,r.k>=a))return r.tExit=t,n;r.lastP=s.p;let u=o[Math.min(r.k-1,o.length-1)],d=!i.noOuter&&Math.sign(s.phi)===r.side&&l>58*pt?i.enc?.45:.35:.05;return r.side>0?(n.bR=u,n.bL=d,n.ws=1):(n.bL=u,n.bR=d,n.ws=-1),r.k<=2?(e.phase("primi pendoli"),e.say("w1","Prima virata a destra, poi a sinistra: piccole, per sentire il pendolo.","Destra, poi sinistra.")):r.k<=4?(e.phase("costruisci"),i.early?e.say("w2e","Qui inverto prima che il pendolo arrivi in cima: spingo contro l'oscillazione.",""):e.say("w2","Inverti sempre in cima, quando il pendolo si ferma. Ogni spinta aggiunge energia: l'inclinazione cresce.","Inverti in cima.")):(e.phase("wingover pieno"),i.noOuter?e.say("w3n","Ora in cima non freno l'esterno...",""):i.early?e.say("w3e","Spingo forte, ma sempre nel momento sbagliato.",""):i.enc?e.say("w3c","Con la EN-C, pi\xF9 reattiva, si va oltre i novanta gradi: il pilota sale sopra la vela. Qui la precisione del freno esterno \xE8 tutto.","Esterno in cima."):e.say("w3","Oltre i settanta gradi, in cima l'ala esterna si scarica: un po' di freno esterno la tiene in pressione.","Frena l'esterno in cima.")),n},goal(s){return[{ok:s.maxBank>60,text:s.maxBank>60?`Inclinazione massima ${s.maxBank.toFixed(0)}\xB0`:`Solo ${s.maxBank.toFixed(0)}\xB0: inverti in cima, a ritmo`},{ok:!s.bad.length,text:s.bad.length?`Inconvenienti: ${s.bad.join(", ")}`:"Ala esterna sempre in pressione"}]}},{id:"orecchie",group:"manovre",title:"Orecchie",wing:"ena",dur:32,view:"dietro",short:"Punte chiuse per scendere: con l'acceleratore, dirigere col peso, uscire.",keys:["ears","bar","ws"],mute:["ears","surge"],variants:[{id:"freni",title:"freni con le orecchie dentro",opt:{brakes:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05,ws:0,bar:0,ears:!1};return t<3?(e.phase("preparazione"),e.say("e0","Orecchie: servono a scendere senza perdere la vela. Le bretelle A esterne si tirano gi\xF9, le punte si chiudono.","Prendi le A esterne.")):t<10?(e.phase("orecchie dentro"),n.ears=!0,e.say("e1","Orecchie dentro. Scendi di pi\xF9, la vela vola ancora ma pi\xF9 lenta: la si dirige solo col peso.","Orecchie dentro.")):t<16&&!i.brakes?(e.phase("acceleratore"),n.ears=!0,n.bar=Jt(t,10,11,0,.7),e.say("e2","Aggiungi l'acceleratore: la vela riprende velocit\xE0, scendi ancora di pi\xF9 e sei lontano dallo stallo.","Acceleratore.")):t<16&&i.brakes?(e.phase(s.sep?"stallo":"freni"),n.ears=!0,n.bL=n.bR=Jt(t,10,12.5,.05,.55),e.say("e2b","Ora freno con le orecchie dentro: la vela, gi\xE0 lenta e pi\xF9 piccola, si avvicina allo stallo.",""),s.sep&&e.say("e2c","Stallo: con le orecchie dentro la vela stalla molto prima. Non si frena mai con le orecchie: mani su.","")):t<22?(e.phase("direzione"),n.ears=!0,n.bar=i.brakes?0:.7,n.ws=t<19?Jt(t,16,17,0,1):Jt(t,19,20,1,-1),e.say("e3","Per girare sposta il peso: prima a destra, poi a sinistra. Niente freni.","Dirigi col peso.")):t<27?(e.phase("uscita"),n.bar=Jt(t,22,22.6,.7,0),n.ears=t<23.5,e.say("e4","Per uscire: prima togli l'acceleratore, poi lascia le orecchie. Si riaprono da sole; se restano chiuse, un colpo di freno.","Via l'acceleratore, poi lascia le orecchie.")):(e.phase("volo dritto"),e.say("e5",()=>`Con le orecchie hai perso ${Nh(e.z0-s.z)} metri restando sempre in volo.`,"")),n},goal(s){return[{ok:s.earsT>8,text:s.earsT>8?`Orecchie dentro per ${s.earsT.toFixed(0)} s`:"Tieni le orecchie dentro pi\xF9 a lungo"},{ok:!s.bad.length,text:s.bad.length?`Inconvenienti: ${s.bad.join(", ")}`:"Nessuno stallo: bene"}]}},{id:"stalloB",group:"manovre",title:"Stallo in B",wing:"ena",dur:30,view:"lato",short:"Bretelle B gi\xF9 insieme: discesa verticale a 8 m/s, rilascio deciso.",keys:["bB","bL","bR"],mute:["bstall","bstallExit","surge","stallExit"],variants:[{id:"lento",title:"rilasci le B piano",opt:{slow:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05,ws:0,bB:0,bar:0},r=i.slow?2.6:.4;return t<3?(e.phase("preparazione"),e.say("b0","Stallo in B. Prendi le bretelle B sotto i maillon, con i freni in mano.","Prendi le B.")):t<5.5?(e.phase("ingresso"),n.bB=Jt(t,3,4.3,0,1),e.say("b1","Tirale gi\xF9 insieme, decise, fino al petto. Il profilo si spezza: la vela va un po' indietro e si ferma.","Gi\xF9 insieme, decise.")):t<14?(e.phase("tenuta"),n.bB=1,e.say("b2","Tieni le B ferme e simmetriche. La vela \xE8 sopra la testa, scendi quasi dritto a otto metri al secondo.","Tieni ferme e simmetriche.")):t<14+r+.2?(e.phase("rilascio"),n.bB=Jt(t,14,14+r,1,0),i.slow?e.say("b3s","Ora le rilascio piano, esitando...",""):e.say("b3","Per uscire rilasciale insieme, in un colpo solo, senza esitare.","Rilascia insieme, deciso.")):s.deepLock||s.sep?(e.phase("paracadutale"),e.say("b4s","La vela \xE8 aperta ma non riparte: stallo paracadutale. Niente fruscio, si scende dritti a cinque metri al secondo.",""),t>22&&(n.bar=1,e.say("b5s","Spingi l'acceleratore: la vela riprende velocit\xE0 e riparte.",""))):(e.v.tr=e.v.tr??t,e.phase(t<e.v.tr+6?"ripartenza":"volo dritto"),n.bL=n.bR=.05+Un(s),e.say("b4","La vela riparte con una piccola abbattuta: un colpo di freno e via.","Frena l'abbattuta."),t>e.v.tr+6&&e.say("b5",()=>`Stallo in B: ${Nh(e.z0-s.z)} metri persi.`,"")),n},goal(s){return[{ok:s.bstT>5,text:s.bstT>5?`Stallo in B tenuto ${s.bstT.toFixed(0)} s`:"Tieni le B gi\xF9 pi\xF9 a lungo, ferme"},{ok:!s.ev.includes("paracadutale"),text:s.ev.includes("paracadutale")?"Rilascio troppo lento: stallo paracadutale":"Rilascio deciso, la vela \xE8 ripartita"}]}},{id:"chiusura",group:"inconvenienti",title:"Chiusura asimmetrica",wing:"ena",dur:22,view:"dietro",short:"Met\xE0 ala chiusa con la A: tieni la direzione con peso e freno dosato.",keys:["aL","bR","ws","bL"],mute:["collapse","reopen","counter","overbrake"],variants:[{id:"niente",title:"non reagisci",opt:{none:!0}},{id:"troppo",title:"freni troppo il lato aperto",opt:{over:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05,ws:0,aL:0};return t<3?(e.phase("preparazione"),e.say("c0","Chiusura asimmetrica. In un corso SIV la si provoca tirando gi\xF9 di colpo la bretella A: qui la sinistra.","Prendi la A sinistra.")):t<5.6&&(e.phase("chiusura"),n.aL=.6,e.say("c1","Met\xE0 ala si chiude: la vela gira verso il lato chiuso e si inclina.","")),t>=3.15&&t<12?(!i.none&&(s.kL>.05||t<6)?(e.phase(t<5.6?"chiusura":"riapertura"),n.ws=.9,n.bR=i.over?Jt(t,3.2,3.8,.05,.85):.4,i.over?e.say("c2o","Ora freno a fondo il lato aperto...",""):e.say("c2","Tieni la direzione: peso a destra e freno destro dosato, quanto basta per non girare. Non a fondo.","Peso a destra, freno destro dosato."),t>5.8&&!i.over&&(e.say("c3","Lascia la A. Una pompata lunga sul lato chiuso aiuta la riapertura.","Pompa a sinistra."),n.bL=t>6&&t<7?Jt(t,6,6.5,.05,.6):.05,t>6.5&&(n.bL=Jt(t,6.5,7,.6,.05)))):i.none&&t>5.6?e.phase("riapertura"):i.none||e.phase("volo dritto"),i.none&&e.say("c2n","Senza reazione la vela gira forte verso il lato chiuso.",""),s.spin&&e.say("c4o","Il lato aperto \xE8 andato in vite: con mezza ala chiusa il freno dell'altro lato va dosato.","")):t>=12&&(e.phase("volo dritto"),e.say("c5",()=>`Rotta cambiata al massimo di ${Math.round(e.maxTurn()/pt)} gradi.`,"")),s.spin&&(n.bR=.05,n.bL=.05),n},goal(s){return[{ok:s.maxTurn<70,text:s.maxTurn<70?`Direzione tenuta: rotta cambiata di ${s.maxTurn.toFixed(0)}\xB0`:`Rotta cambiata di ${s.maxTurn.toFixed(0)}\xB0: contrasta prima con peso e freno`},{ok:!s.ev.includes("vite"),text:s.ev.includes("vite")?"Vite: troppo freno sul lato aperto":"Nessuna vite"}]}},{id:"frontale",group:"inconvenienti",title:"Frontale",wing:"ena",dur:20,view:"lato",short:"Bordo d'entrata chiuso: mani alte, un colpo simmetrico, abbattuta frenata.",keys:["aL","aR","bL","bR"],mute:["frontal","reopen","surge","stall","stallExit"],variants:[{id:"freni",title:"freni a fondo durante la frontale",opt:{brakes:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05,aL:0,aR:0};return t<3?(e.phase("preparazione"),e.say("f0","Frontale. La si provoca tirando gi\xF9 insieme le due bretelle A.","Prendi le due A.")):t<4.4?(e.phase("frontale"),n.aL=n.aR=.8,e.say("f1","Il bordo d'entrata si chiude, la vela perde portanza e cade indietro; tu vai avanti.","")):s.kF>.05||t<5?(e.phase("riapertura"),i.brakes?(n.bL=n.bR=Jt(t,4.4,5,.05,.95),e.say("f2b",'Ora freno a fondo, per "aiutarla"...',"")):(n.bL=n.bR=.3,e.say("f2","Lascia le A, mani quasi alte: un colpo simmetrico e leggero di freno aiuta la riapertura.","Lascia le A, colpo leggero."))):i.brakes&&t<10?(e.phase(s.sep?"stallo":"riapertura"),n.bL=n.bR=t<8?.95:Jt(t,8,9,.95,.05),s.sep&&e.say("f3b","Vela riaperta ma ferma: frenandola a fondo l'hai mandata in stallo. Ora devo alzare le mani e gestire l'abbattuta.","")):(e.phase(t<12?"abbattuta":"volo dritto"),n.bL=n.bR=.05+Un(s),e.say("f3","Riaperta: la vela torna sopra e ti passa davanti. Frena l'abbattuta, poi mani su.","Frena l'abbattuta.")),n},goal(s){return[{ok:!s.ev.includes("stallo"),text:s.ev.includes("stallo")?"Stallo: troppo freno durante la frontale":"Riaperta senza stallo"},{ok:s.minPitch>-32,text:s.minPitch>-32?"Abbattuta contenuta":`Abbattuta di ${(-s.minPitch).toFixed(0)}\xB0: frenala`}]}},{id:"stallo",group:"inconvenienti",title:"Stallo",wing:"ena",dur:26,view:"lato",short:"Freni a fondo, stallo tenuto, uscita lenta e simmetrica, abbattuta frenata.",keys:["bL","bR"],mute:["stall","stallExit","prestall","surge","back","frontal"],variants:[{id:"colpo",title:"alzi le mani di colpo",opt:{abrupt:!0}},{id:"asimm",title:"rilasci un lato prima",opt:{asym:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05},r=e.v;if(t<3)return e.phase("preparazione"),e.say("s0","Stallo completo. Avvolgi i freni una volta, e preparati a tenerli gi\xF9 a lungo.","Avvolgi i freni."),n;if(r.tStall===void 0&&!s.sep)return e.phase("frenata"),n.bL=n.bR=Jt(t,3,7.5,.1,1),e.say("s1","Freni gi\xF9 progressivi, fino ai fianchi e oltre. La vela rallenta, il fruscio si spegne...","Freni gi\xF9, progressivi."),n;r.tStall===void 0&&(r.tStall=t);let a=t-r.tStall;return a<5?(e.phase("stallo"),n.bL=n.bR=1,e.say("s2","Stallo: la vela va indietro di colpo. Tieni i freni gi\xF9 a fondo, mani bloccate, e aspetta che si stabilizzi sopra di te.","Tieni gi\xF9, fermo.")):a<(i.abrupt?5.3:7)?(e.phase("uscita"),i.abrupt?(n.bL=n.bR=.05,e.say("s3a","Alzo le mani di colpo...","")):i.asym?(n.bL=Jt(a,5,5.6,1,.05),n.bR=Jt(a,5,7,1,.05),e.say("s3s","Rilascio prima il sinistro, il destro resta gi\xF9...","")):(n.bL=n.bR=a<6?Jt(a,5,6,1,.5):Jt(a,6,7,.5,.05),e.say("s3","Per uscire alza le mani insieme e lentamente: fino a met\xE0, poi del tutto.","Su insieme, lentamente."))):(e.phase(a<12?"abbattuta":"volo dritto"),i.asym&&a<9&&(n.bR=.05),n.bL=n.bR=.05+(i.abrupt?0:Un(s,.45)),i.abrupt?e.say("s4a","La vela riparte e ti passa davanti con forza: senza frenare l'abbattuta il bordo d'entrata pu\xF2 chiudersi.",""):i.asym?e.say("s4s","Rilasciando asimmetrico una met\xE0 riparte prima dell'altra: la vela gira e pu\xF2 entrare in vite.",""):e.say("s4","La vela riparte e ti passa davanti: un colpo deciso di freni per fermarla, poi rilascia.","Frena l'abbattuta.")),n},goal(s){return[{ok:s.stallT>2.5,text:s.stallT>2.5?`Stallo tenuto ${s.stallT.toFixed(0)} s`:"Tieni lo stallo finch\xE9 la vela \xE8 sopra di te"},{ok:!s.bad.length,text:s.bad.length?`Inconvenienti: ${s.bad.join(", ")}`:"Uscita pulita"},{ok:s.minPitch>-35,text:s.minPitch>-35?"Abbattuta frenata":`Abbattuta di ${(-s.minPitch).toFixed(0)}\xB0: frenala`}]}},{id:"paracadutale",group:"inconvenienti",title:"Stallo paracadutale",wing:"ena",dur:30,view:"lato",short:"Vela aperta ma ferma: riconoscerlo e uscire con l'acceleratore.",keys:["bB","bar","bL","bR"],mute:["bstall","deep","stallExit","surge"],variants:[{id:"freni",title:"tiri i freni per aiutarla",opt:{brakes:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05,bB:0,bar:0};return t<3?(e.phase("preparazione"),e.say("d0","Stallo paracadutale: la vela \xE8 aperta ma senza velocit\xE0. Succede con vele vecchie o bagnate, o rilasciando piano uno stallo in B. Qui lo provoco cos\xEC.","")):t<12?(e.phase("stallo in B"),n.bB=t<9?Jt(t,3,4.3,0,1):Jt(t,9,11.6,1,0),t>9&&e.say("d1","Rilascio le B lentamente...","")):t<18?(e.phase("paracadutale"),e.say("d2","Eccolo: la vela sopra la testa, gonfia, ma niente fruscio e niente velocit\xE0. Il vario segna cinque metri al secondo in gi\xF9.","Riconoscilo: niente fruscio."),i.brakes&&t>14&&(n.bL=n.bR=.5,e.say("d3b",'Se freni per "aiutarla" non fai che tenerla ferma: \xE8 ancora pi\xF9 stallata.',""))):s.sep?(e.phase("uscita"),n.bar=1,i.brakes&&t<22?(n.bL=n.bR=.5,e.say("d4b","Spingo l'acceleratore ma tengo i freni: la vela resta ferma. Con i freni tirati l'acceleratore non serve.","")):e.say("d4","Mani alte e spingi l'acceleratore: la vela riprende velocit\xE0 e riparte. In alternativa, spingi in avanti le A.","Mani su, acceleratore.")):(e.phase(t<24?"abbattuta":"volo dritto"),n.bL=n.bR=.05+Un(s),e.say("d5","Ripartita: frena l'abbattuta. E se ti succede sotto i cento metri, non fare niente: resta in posizione di atterraggio.","Frena l'abbattuta.")),n},goal(s){return[{ok:s.ev.includes("paracadutale"),text:s.ev.includes("paracadutale")?"Stallo paracadutale riconosciuto":"Non sei entrato in paracadutale: rilascia le B pi\xF9 piano"},{ok:s.endOk,text:s.endOk?"Ne sei uscito con l'acceleratore":"Sei rimasto in stallo: spingi l'acceleratore a mani alte"}]}},{id:"vite",group:"inconvenienti",title:"Vite negativa",wing:"ena",dur:22,view:"dietro",short:"Un freno solo, lento e a fondo: la vela ruota all'indietro. Mani su subito.",keys:["bL","bR"],mute:["spin","spin2","spinExit","surge","prestall"],variants:[{id:"tieni",title:"tieni gi\xF9 il freno",opt:{hold:!0}},{id:"due",title:"tiri anche l'altro freno",opt:{both:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05},r=e.v;if(t<3)return e.phase("preparazione"),e.say("v0","Vite negativa. Nasce a velocit\xE0 bassa, quando un freno solo viene tirato troppo e troppo in fretta.",""),n;if(r.tSpin===void 0&&!s.spin)return e.phase("rallenta"),n.bL=n.bR=Jt(t,3,5,.05,.45),t>5.5&&(n.bR=Jt(t,5.5,6,.45,1)),e.say("v1","Rallento con tutti e due i freni, poi tiro di colpo il destro a fondo.",""),n;r.tSpin===void 0&&(r.tSpin=t);let a=t-r.tSpin,o=i.hold?3.5:i.both?1.2:.6;return a<o?(e.phase("vite"),n.bL=i.both&&a>.6?1:.45,n.bR=1,e.say("v2","Vite: l'ala destra va indietro e la vela ruota su se stessa, il pilota resta sotto.",""),i.hold&&a>1.5&&e.say("v2h","Tenendo il freno la vela continua a girare: ogni giro decine di metri.",""),i.both&&a>.6&&e.say("v2b","Tirando anche l'altro freno la vite diventa uno stallo completo.","")):s.spin||s.sep||a<o+1.2?(e.phase("uscita"),n.bL=n.bR=s.sep&&a<o+3?1:.05,s.sep&&a>o+3&&(n.bL=n.bR=Jt(a,o+3,o+5,1,.05)),e.say("v3","Rilascia subito: mani su. La vela smette di girare e riparte in avanti.","Mani su, subito.")):(e.phase(a<o+6?"abbattuta":"volo dritto"),n.bL=n.bR=.05+Un(s),e.say("v4","Ora frena l'abbattuta, poi riprendi la rotta.","Frena l'abbattuta.")),n},goal(s){return[{ok:s.spinT<1.8,text:s.spinT<1.8?`Vite fermata in ${s.spinT.toFixed(1)} s`:`${s.spinT.toFixed(1)} s in vite: mani su subito`},{ok:s.minPitch>-40,text:s.minPitch>-40?"Abbattuta controllata":"Abbattuta forte: frenala"}]}},{id:"cravatta",group:"inconvenienti",title:"Cravatta",wing:"enc",dur:24,view:"dietro",short:"Punta incastrata nei cordini (EN-C): direzione, pompate lunghe, e se gira, emergenza.",keys:["aL","bL","bR","ws"],mute:["collapse","cravOpen","reopen","counter","overbrake"],trialInput:{crav:!0},variants:[{id:"niente",title:"non pompi",opt:{noPump:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05,ws:0,aL:0,crav:!0};if(t<3)return e.phase("preparazione"),e.say("k0","Cravatta: dopo una grande chiusura la punta resta incastrata nei cordini. Capita di pi\xF9 sulle vele sportive come questa EN-C.",""),n;if(t<4.2&&(n.aL=.75,e.phase("chiusura")),s.cravL||s.kL>.05){if(t>3.15&&(e.phase(s.cravL?"cravatta":"riapertura"),n.ws=1,n.bR=.32,e.say("k1","La punta \xE8 nei cordini: la vela gira verso sinistra. Peso a destra e freno destro, deciso ma senza esagerare: rischi la vite.","Peso a destra, freno destro.")),t>5.5&&s.cravL&&!i.noPump){let r=(t-5.5)%1.5;n.bL=r<.6?Jt(r,0,.5,.05,.95):Jt(r,.6,1,.95,.05),e.say("k2","Pompa il freno sinistro: lungo, a fondo, e rilascia del tutto. Pi\xF9 volte.","Pompa a sinistra, lungo.")}i.noPump&&t>9&&e.say("k2n","Senza pompare la cravatta resta: la vela continua a girare. Se non si libera e sei basso, emergenza.","")}else t>4.5&&(e.phase("volo dritto"),n.bL=n.bR=.05+Un(s),e.say("k3","Liberata. Riprendi la rotta con dolcezza. Se non si fosse liberata: tira il cordino dello stabilo, e se gira e sei basso, emergenza.","Liberata."));return s.spin&&(n.bR=.05),n},goal(s){return[{ok:s.ev.includes("cravatta liberata"),text:s.ev.includes("cravatta liberata")?"Cravatta liberata pompando":"Cravatta non liberata: pompe lunghe e a fondo"},{ok:!s.ev.includes("vite"),text:s.ev.includes("vite")?"Vite: troppo freno sul lato aperto":"Nessuna vite"}]}}],Ff=s=>Uh.find(t=>t.id===s);var na={x:1500,y:-500,z:1250,heading:20},ss=60,Oh={turbScale:0,field:{clouds:[]},diag:{},airAt(s,t,e,i,n){return n.u=0,n.v=0,n.w=0,n.turb=0,n.suck=0,n.rotor=0,n.wakeKind=0,n},vertical:()=>0,gustTip:()=>0,cloudDensity:()=>0},Uf={chiusura:"chiusura",frontale:"frontale",stallo:"stallo",vite:"vite",paracadutale:"stallo paracadutale",stalloB:"stallo in B",emergenza:"emergenza"},py={spirale:[],wingover:[],orecchie:[],stalloB:["stalloB"],chiusura:["chiusura"],frontale:["frontale"],stallo:["stallo"],paracadutale:["stalloB","paracadutale"],vite:["vite"],cravatta:["chiusura"]},my=["t","x","y","z","psi","phi","pitch","slip","kL","kR","kF","ears","sepK","kB","spin","reserve","reserveT","V","vz","n","unload","bL","bR","bar","ws","aL","aR","bB","earsOn","cravL","cravR","mode"];function gy(s){let t=7;for(let e of s)t=(t*31+e.charCodeAt(0))%100003;return t}function Bl(s,t){return{t:s.t,x:s.x,y:s.y,z:s.z,psi:s.psi,phi:s.phi,pitch:s.pitch,slip:s.slip||0,kL:s.kL,kR:s.kR,kF:s.kF,ears:s.ears,sepK:s.sepK,kB:s.kB,spin:s.spin,reserve:s.reserve,reserveT:s.reserveT,V:s.V,vz:s.vz,n:s.n,unload:s.unload||0,bL:t.bL||0,bR:t.bR||0,bar:t.bar||0,ws:t.ws||0,aL:t.aL||0,aR:t.aR||0,bB:t.bB||0,earsOn:s.earsOn?1:0,cravL:s.cravL?1:0,cravR:s.cravR?1:0,mode:s.mode}}function xy(s,t){let e={v:{},phaseNow:"",z0:t.z,psi0:t.psi,maxTurnV:0,phase(i){e.pending=i},commit(){!e.pending||e.pending===e.phaseNow||(s.phases.length&&t.t-s.phases[s.phases.length-1].t<.35?s.phases[s.phases.length-1].label=e.pending:s.phases.push({t:t.t,label:e.pending}),e.phaseNow=e.pending)},say(i,n,r=""){if(e.said[i])return;e.said[i]=!0;let a=typeof n=="function"?n():n;a&&s.says.push({t:t.t,key:i,text:a,cue:r})},maxTurn:()=>e.maxTurnV,said:{}};return e}function vy(s,t,e){let i=Ve[e&&e.wing||t.wing],n=new $s(s.terrain,Oh,s.sites,null);n.incidents=1,n.seed=4242+gy(t.id+(e?e.id:""));let r=s.spot||na;return n.reset(i,{x:r.x,y:r.y,h:r.z},r.heading),n.x=r.x,n.y=r.y,n.z=r.z,n}function Of(s,t,e){let i=vy(e,s,t),n={lesson:s.id,variant:t?t.id:"",wing:i.wing.id,frames:[],phases:[],says:[],marks:[],dur:s.dur},r=xy(n,i),a=h=>u=>n.marks.push({t:i.t,type:h,side:typeof u=="number"?u:u&&u.side?u.side:0,why:u&&u.why});["collapse","frontal","reopen","stall","stallExit","spin","spinExit","cravatOpen","bstall","bstallExit","deepstall","ears"].forEach(h=>i.on(h,a(h)));let o=t&&t.opt||{},l=Math.round(s.dur*120),c={bL:0,bR:0,bar:0,ws:0};for(let h=0;h<=l&&i.state==="flying";h++){if(h%2===0){let u=s.pilot(i,i.t,r,o);r.commit(),c={bL:u.bL||0,bR:u.bR||0,bar:u.bar||0,ws:u.ws||0,aL:u.aL||0,aR:u.aR||0,bB:u.bB||0,ears:u.ears,crav:u.crav},n.frames.push(Bl(i,c))}i.step(1/120,c),r.maxTurnV=Math.max(r.maxTurnV,Math.abs(_i(i.psi-r.psi0)))}return n.frames.push(Bl(i,c)),n.events=i.events.map(h=>({t:h.t,type:h.type,side:h.side,k:h.k,why:h.why})),n.result=i.result,n.stats=Bh(n,s),n}function Bh(s,t){let e=s.frames,i=Ve[s.wing],n=hi(i.dyn,"th",0),r=0,a=0,o=9,l=0,c=99,h=-99,u=0,d=0,p=0,f=0,v=0,m=1/ss;for(let b of e)r=Math.max(r,-b.vz),a=Math.max(a,b.n),o=Math.min(o,b.n),l=Math.max(l,Math.abs(b.phi)/pt),c=Math.min(c,(b.pitch-n)/pt),h=Math.max(h,(b.pitch-n)/pt),b.ears>.6&&(u+=m),b.kB>.6&&(d+=m),b.sepK>.6&&!b.kB&&(p+=m),b.spin&&(f+=m),v=Math.max(v,Math.abs(_i(b.psi-e[0].psi))/pt);let g=[];for(let b of s.events||[])g.push(b.type);for(let b of s.marks||[])b.type==="cravatOpen"&&g.push("cravatta liberata");let x=py[t.id]||[],M=[...new Set((s.events||[]).filter(b=>!x.includes(b.type)&&Uf[b.type]).map(b=>Uf[b.type]+(b.why==="scarico"?" (ala esterna scarica)":"")))],_=e[e.length-1]||{};return{maxSink:r,maxG:a,minG:o,maxBank:l,minPitch:c,maxPitch:h,earsT:u,bstT:d,stallT:p,spinT:f,maxTurn:v,ev:g,bad:M,zLost:e.length?e[0].z-_.z:0,endOk:_.mode!=="paracadutale"&&_.mode!=="stallo"&&!_.spin}}function sa(s,t,e={}){let i=s.frames;if(!i.length)return e;let n=Math.max(0,Math.min(i.length-2,Math.floor(t*ss))),r=i[n],a=i[n+1]||r,o=Math.max(0,Math.min(1,t*ss-n));for(let l of my){let c=r[l],h=a[l];if(typeof c!="number"){e[l]=o<.5?c:h;continue}l==="psi"?e[l]=c+_i(h-c)*o:l==="spin"||l==="reserve"||l==="earsOn"||l==="cravL"||l==="cravR"?e[l]=o<.5?c:h:e[l]=c+(h-c)*o}return e}var Dt=s=>document.getElementById(s),rs=["dietro","lato","alto"],Bf={dietro:"da dietro",lato:"di lato",alto:"dall'alto"},yy={collapse:"chiusura",frontal:"frontale",stall:"stallo",spin:"vite",bstall:"stallo B",deepstall:"paracadutale",cravatOpen:"liberata"},kh=class{constructor(t,e){this.el=t,this.voice=e,this.on=!0,this.until=0,this.minUntil=0,this.speaking=!1}setOn(t){this.on=t,t||this.cancel(!0)}cancel(t){"speechSynthesis"in window&&speechSynthesis.cancel(),this.speaking=!1,this.until=0,this.minUntil=0,t||(this.el.textContent="",this.el.classList.remove("show"))}say(t,e=!0){let i=performance.now()/1e3;this.el.textContent=t,this.el.classList.add("show");let n=.8+t.length/15;if(this.minUntil=e?i+Math.min(n,.6+t.length/24):0,this.until=e?i+n*1.5:0,this.on&&"speechSynthesis"in window){speechSynthesis.cancel();let r=new SpeechSynthesisUtterance(t.replace(/[:;]/g,","));r.lang="it-IT";let a=this.voice();a&&(r.voice=a),r.rate=1.06,this.speaking=!0,r.onend=r.onerror=()=>{this.speaking=!1},speechSynthesis.speak(r)}else this.speaking=!1}busy(){let t=performance.now()/1e3;return t<this.minUntil||this.speaking&&t<this.until}},We={brake:"#7cc4ff",bar:"#ffd25a",riser:"#ff9f5a",B:"#c49bff",ears:"#7be3a6",ws:"#5fd6d0",phi:"#ffe7a0",n:"#ff8fb0",grid:"rgba(255,255,255,0.10)",txt:"rgba(238,243,248,0.7)"},zh=class{constructor(t,e){this.cv=t,this.ctx=t.getContext("2d"),this.rec=null,this.user=null,this.trial=!1,this.static=document.createElement("canvas");let i=!1,n=a=>{let o=this.cv.getBoundingClientRect();return ot((a.clientX-o.left-this.X0)/(o.width-this.X0-8),0,1)*this.dur};t.addEventListener("pointerdown",a=>{!this.rec||this.trial||(a.preventDefault(),a.stopPropagation(),i=!0,t.setPointerCapture(a.pointerId),e(n(a),"start"))}),t.addEventListener("pointermove",a=>{i&&e(n(a),"move")});let r=a=>{i&&(i=!1,e(n(a),"end"))};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r)}set(t,e,i=!1){this.rec=t,this.lesson=e,this.trial=i,this.user=null,this.dur=Math.max(1,t.frames[t.frames.length-1].t);let n=new Set(e.keys||[]);for(let r of t.frames)for(let a of Fh){let o=a.id==="ears"?r.earsOn:r[a.id];Math.abs(o||0)>.03&&n.add(a.id)}this.lanes=Fh.filter(r=>n.has(r.id)),this.layout()}layout(){let t=this.cv.getBoundingClientRect(),e=Math.min(2,window.devicePixelRatio||1),i=window.innerHeight<560;this.LH=i?11:21,this.RH=i?16:32,this.TOP=i?13:17,this.X0=i?60:76;let n=this.TOP+this.lanes.length*this.LH+2*this.RH+6;this.cv.style.height=n+"px",this.W=Math.max(200,t.width||this.cv.parentElement.clientWidth||800),this.H=n;for(let r of[this.cv,this.static])r.width=Math.round(this.W*e),r.height=Math.round(n*e);this.dpr=e,this.drawStatic()}X(t){return this.X0+t/this.dur*(this.W-this.X0-8)}laneY(t){return this.TOP+t*this.LH}curve(t,e,i,n,r,a,o,l,c=1/0){if(!e.length)return;let h=this.W,u=Math.max(1,Math.floor(e.length/(h-this.X0))),d=m=>i==="ears"?m.earsOn:i==="phi"?m.phi/pt:m[i]||0,p=m=>a==="center"?n+r/2-ot(m,-1,1)*(r/2-1.5):a==="phi"?n+r/2-ot(m/110,-1,1)*(r/2-1.5):a==="n"?n+r-1-ot(m/4,0,1)*(r-3):n+r-1-ot(m,0,1)*(r-3);t.globalAlpha=l,t.strokeStyle=o,t.fillStyle=o,t.beginPath();let f=!0,v=0;for(let m=0;m<e.length;m+=u){let g=e[m];if(g.t>c)break;let x=this.X(g.t),M=p(d(g));f?(t.moveTo(x,M),f=!1):t.lineTo(x,M),v=x}(a==="brake"||a==="bar"||a==="riser"||a==="toggle")&&(t.lineTo(v,n+r-1),t.lineTo(this.X(e[0].t),n+r-1),t.closePath(),t.globalAlpha=l*.5,t.fill(),t.globalAlpha=l),t.lineWidth=1.8,t.stroke(),t.globalAlpha=1}drawStatic(){let t=this.static.getContext("2d");if(t.setTransform(this.dpr,0,0,this.dpr,0,0),t.clearRect(0,0,this.W,this.H),!this.rec)return;let e=this.rec,i=e.frames;t.font=`${this.LH<14?9:11}px system-ui`,t.textBaseline="middle";let n=e.phases;for(let h=0;h<n.length;h++){let u=n[h].t,d=h+1<n.length?n[h+1].t:this.dur,p=this.X(u),f=this.X(d);t.fillStyle=h%2?"rgba(255,255,255,0.05)":"rgba(255,255,255,0.11)",t.fillRect(p,1,f-p,this.TOP-3),t.save(),t.beginPath(),t.rect(p,0,f-p-2,this.TOP),t.clip(),t.fillStyle=We.txt,t.fillText(n[h].label,p+3,this.TOP/2),t.restore()}t.fillStyle="#ffd25a";for(let h of e.says)t.beginPath(),t.arc(this.X(h.t),this.TOP-2,2.2,0,Math.PI*2),t.fill();let r=this.trial?.32:1;this.lanes.forEach((h,u)=>{let d=this.laneY(u);t.fillStyle="rgba(0,0,0,0.18)",t.fillRect(this.X0,d,this.W-this.X0-8,this.LH-1),t.fillStyle=We.txt,t.fillText(h.label,4,d+this.LH/2);let p=h.id==="bB"?We.B:h.id==="ears"?We.ears:h.id==="ws"?We.ws:We[h.kind]||We.brake;h.kind==="center"&&(t.strokeStyle=We.grid,t.beginPath(),t.moveTo(this.X0,d+this.LH/2),t.lineTo(this.W-8,d+this.LH/2),t.stroke()),this.curve(t,i,h.id,d,this.LH-1,h.kind,p,r)});let a=this.TOP+this.lanes.length*this.LH+2,o=a+this.RH;t.fillStyle="rgba(0,0,0,0.25)",t.fillRect(this.X0,a,this.W-this.X0-8,this.RH-2),t.fillRect(this.X0,o,this.W-this.X0-8,this.RH-2),t.fillStyle=We.txt,t.fillText("inclinazione",4,a+this.RH/2),t.fillText("carico (g)",4,o+this.RH/2),t.strokeStyle=We.grid;let l=this.RH-2;for(let h of[-90,0,90]){let u=a+l/2-h/110*(l/2-1.5);t.setLineDash(h?[3,3]:[]),t.beginPath(),t.moveTo(this.X0,u),t.lineTo(this.W-8,u),t.stroke()}t.setLineDash([]);let c=o+l-1-1/4*(l-3);t.beginPath(),t.moveTo(this.X0,c),t.lineTo(this.W-8,c),t.stroke(),this.curve(t,i,"phi",a,l,"phi",We.phi,this.trial?.3:1),this.curve(t,i,"n",o,l,"n",We.n,this.trial?.3:1),t.fillStyle="#ff6b62";for(let h of e.marks){let u=yy[h.type];if(!u)continue;let d=this.X(h.t);t.beginPath(),t.moveTo(d,a+1),t.lineTo(d-4,a-5),t.lineTo(d+4,a-5),t.closePath(),t.fill(),this.trial||t.fillText(u,d+5,a+6)}this.yP=a,this.yN=o}draw(t,e){let i=this.ctx;if(i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,this.cv.width,this.cv.height),!this.rec)return;i.drawImage(this.static,0,0),i.setTransform(this.dpr,0,0,this.dpr,0,0),e&&e.length&&(this.lanes.forEach((r,a)=>{let o=r.id==="bB"?We.B:r.id==="ears"?We.ears:r.id==="ws"?We.ws:We[r.kind]||We.brake;this.curve(i,e,r.id,this.laneY(a),this.LH-1,r.kind,o,1,t)}),this.curve(i,e,"phi",this.yP,this.RH-2,"phi",We.phi,1,t),this.curve(i,e,"n",this.yN,this.RH-2,"n",We.n,1,t));let n=this.X(Math.min(t,this.dur));i.strokeStyle="#ffffff",i.lineWidth=1.5,i.beginPath(),i.moveTo(n,0),i.lineTo(n,this.H),i.stroke(),i.fillStyle="rgba(255,255,255,0.95)",i.font="600 10px system-ui",i.textBaseline="top",i.fillText(t.toFixed(1)+" s",Math.min(n+3,this.W-34),this.H-11)}},kl=class{constructor(t){this.cam=t,this.tlp=null,this.yaw=null}reset(){this.tlp=null,this.yaw=null}place(t,e,i,n,r,a={yaw:0,pitch:0,k:1},o){let l=this.cam;this.tlp||(this.tlp=e.clone(),this.yaw=i),this.tlp.lerp(e,1-Math.exp(-r/(t==="alto"?.7:.3))),this.yaw+=_i(i-this.yaw)*(1-Math.exp(-r/.22));let c=new O(0,1,0);if(l.up.copy(c),t==="dietro"){let h=this.yaw+a.yaw,u=.12+a.pitch,d=25*a.k,p=new O(Math.sin(h),0,-Math.cos(h));l.position.copy(e).addScaledVector(p,-d*Math.cos(u)).add(new O(0,d*Math.sin(u),0)),kf(l.position,o),l.lookAt(e.clone().addScaledVector(p,4))}else if(t==="lato"){let h=n+Math.PI/2+a.yaw,u=.06+a.pitch,d=34*a.k,p=new O(Math.sin(h),0,-Math.cos(h));l.position.copy(this.tlp).addScaledVector(p,d*Math.cos(u)).add(new O(0,d*Math.sin(u),0)),kf(l.position,o),l.lookAt(this.tlp)}else{let h=65*a.k;l.position.copy(this.tlp).add(new O(0,h,0)),l.up.set(Math.sin(n+a.yaw),0,-Math.cos(n+a.yaw)),l.lookAt(this.tlp),l.up.copy(c)}}};function kf(s,t){let e=Math.max(t.height(s.x,-s.z),0)+3;s.y<e&&(s.y=e)}var ra=class{constructor(t,e,i=4e3){this.max=i,this.pos=new Float32Array(i*3),this.geo=new ce,this.geo.setAttribute("position",new ge(this.pos,3)),this.geo.setDrawRange(0,0),this.line=new Rs(this.geo,new Ei({color:t,transparent:!0,opacity:e,depthWrite:!1})),this.line.frustumCulled=!1,this.line.renderOrder=8,this.n=0}setFrames(t,e=1){let i=Math.max(1,Math.ceil(t.length/this.max)),n=0;for(let r=0;r<t.length&&n<this.max;r+=i){let a=t[r];this.pos[n*3]=a.x,this.pos[n*3+1]=a.z+e,this.pos[n*3+2]=-a.y,n++}this.n=n,this.step=i,this.frames=t,this.geo.attributes.position.needsUpdate=!0,this.geo.setDrawRange(0,n),this.geo.computeBoundingSphere()}upTo(t,e=0){if(!this.frames)return;let i=Math.min(this.n,Math.ceil(t*ss/this.step)+1),n=e>0?Math.max(0,Math.floor((t-e)*ss/this.step)):0;this.geo.setDrawRange(n,Math.max(0,i-n))}push(t,e,i){this.n>=this.max||(this.pos[this.n*3]=t,this.pos[this.n*3+1]=i+1,this.pos[this.n*3+2]=-e,this.n++,this.geo.attributes.position.needsUpdate=!0,this.geo.setDrawRange(0,this.n))}clear(){this.n=0,this.frames=null,this.geo.setDrawRange(0,0)}},zl=class{constructor(t){this.ctx=t,this.lesson=null,this.variant=null,this.rec=null,this.base=null,this.cache=new Map,this.t=0,this.speed=.5,this.playing=!1,this.view="dietro",this.pip=!t.isTouch,this.sayIdx=0,this.markIdx=0,this.trial=null,this.pose={input:{}},this.narr=new kh(Dt("sc-say"),()=>t.coach.voice),this.narr.setOn(t.coach.mode==="voce"),this.score=new zh(Dt("sc-canvas"),(e,i)=>this.onSeek(e,i)),this.cams={main:new kl(t.camera)},this.pipCams=rs.map(()=>new Be(55,16/9,.3,2e5)),this.pipRigs=this.pipCams.map(e=>new kl(e)),this.trailAll=new ra(16777215,.22),this.trailNow=new ra(16762949,.95),this.trailUser=new ra(8176895,.95),t.scene.add(this.trailAll.line,this.trailNow.line,this.trailUser.line),this.showTrails(!1),this.ghost=null,this.buildUI(),window.addEventListener("resize",()=>{this.rec&&this.score.layout()})}buildUI(){let t=Dt("sc-groups");t.innerHTML="";for(let n of Nf){let r=document.createElement("section");r.innerHTML=`<label>${n.label}</label>`;let a=document.createElement("div");a.className="sc-cards";for(let o of Uh.filter(l=>l.group===n.id)){let l=document.createElement("button");l.className="sc-card",l.innerHTML=`<b>${o.title}</b><small>${o.short}</small>${o.wing==="enc"?"<i>EN-C</i>":""}`,l.onclick=()=>this.begin(o.id),a.appendChild(l)}r.appendChild(a),t.appendChild(r)}Dt("sc-list-close").onclick=()=>this.closeList();let e=(n,r,a,o)=>{let l=Dt(n);l.innerHTML="";for(let[c,h]of r){let u=document.createElement("button");u.textContent=h,u.dataset.v=c,u.className=String(c)===String(a)?"on":"",u.onclick=()=>{[...l.children].forEach(d=>d.classList.toggle("on",d===u)),o(c)},l.appendChild(u)}};e("sc-views",rs.map(n=>[n,Bf[n]]),this.view,n=>this.setView(n)),e("sc-speeds",[[.25,"\xD7\xBC"],[.5,"\xD7\xBD"],[1,"\xD71"]],this.speed,n=>this.setSpeed(+n)),Dt("sc-pip").onclick=()=>{this.pip=!this.pip,this.syncButtons()},Dt("sc-voice").onclick=()=>{this.narr.setOn(!this.narr.on),this.syncButtons()},Dt("sc-play").onclick=()=>this.togglePlay(),Dt("sc-restart").onclick=()=>{this.seek(0),this.playing=!0,this.syncButtons()},Dt("sc-exit").onclick=()=>this.trial?this.endTrial("stop"):this.exit(),Dt("sc-try").onclick=()=>this.trial?this.endTrial("stop"):this.startTrial(),Dt("sc-other").onclick=()=>{this.exit(!0),this.openList()},Dt("sr-again").onclick=()=>{Dt("sc-result").classList.add("hidden"),this.startTrial()},Dt("sr-demo").onclick=()=>{Dt("sc-result").classList.add("hidden"),this.backToDemo()},Dt("sr-list").onclick=()=>{Dt("sc-result").classList.add("hidden"),this.exit(!0),this.openList()},window.addEventListener("keydown",n=>this.onKey(n));let i=(n,r,a)=>{let o=Dt(n),l=h=>{h.preventDefault(),h.stopPropagation(),this.ctx.input.analog[r]=a,o.classList.add("active")},c=()=>{this.ctx.input.analog[r]=0,o.classList.remove("active")};o.addEventListener("pointerdown",l),o.addEventListener("pointerup",c),o.addEventListener("pointercancel",c),o.addEventListener("pointerleave",c)};i("sc-tal","aL",.7),i("sc-tar","aR",.7),i("sc-tb","bB",1),Dt("sc-tears").onclick=()=>this.ctx.flight().toggleEars()}onKey(t){if(!this.active||this.trial||t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="SELECT"))return;let e=t.code;e==="Space"?(t.preventDefault(),this.togglePlay()):e==="ArrowLeft"?(t.preventDefault(),this.seek(this.t-2)):e==="ArrowRight"?(t.preventDefault(),this.seek(this.t+2)):e==="Digit1"||e==="Digit2"||e==="Digit3"?this.setView(rs[+e.slice(-1)-1]):e==="KeyC"||e==="KeyV"?this.setView(rs[(rs.indexOf(this.view)+1)%rs.length]):e==="Escape"&&this.exit()}syncButtons(){Dt("sc-play").textContent=this.playing?"\u275A\u275A":"\u25B6",Dt("sc-pip").classList.toggle("on",this.pip),Dt("sc-voice").classList.toggle("on",this.narr.on),Dt("sc-voice").textContent=this.narr.on?"voce":"testo",[...Dt("sc-views").children].forEach(t=>t.classList.toggle("on",t.dataset.v===this.view)),[...Dt("sc-speeds").children].forEach(t=>t.classList.toggle("on",+t.dataset.v===this.speed)),Dt("sc-pips").classList.toggle("hidden",!this.pip),Dt("sc-try").textContent=this.trial?"Fine prova":"Prova tu",Dt("school").classList.toggle("trial",!!this.trial),document.body.classList.toggle("sctrial",!!this.trial),requestAnimationFrame(()=>{let t=document.querySelector(".sc-bottom");t&&document.documentElement.style.setProperty("--scb",Math.round(t.getBoundingClientRect().height+16)+"px")}),Dt("sc-exit").textContent=this.trial?"Interrompi":"Esci"}openList(){this.ctx.onOpenList(),Dt("sc-list").classList.remove("hidden")}closeList(){Dt("sc-list").classList.add("hidden"),this.ctx.onCloseList()}record(t){let e=this.lesson.id+"/"+(t?t.id:"");if(!this.cache.has(e)){let i=Of(this.lesson,t,{terrain:this.ctx.terrain,sites:this.ctx.sites,spot:na});this.cache.set(e,i)}return this.cache.get(e)}begin(t,e=""){Dt("sc-list").classList.add("hidden"),this.lesson=Ff(t),this.view=this.lesson.view||"dietro",this.base=this.record(null),this.active=!0,this.ctx.onEnter(),Dt("school").classList.remove("hidden"),Dt("sc-name").textContent=this.lesson.title,this.buildVariants(),this.setVariant(e)}buildVariants(){let t=Dt("sc-vars");t.innerHTML="";let e=[{id:"",title:"la dimostrazione"},...this.lesson.variants||[]];for(let i of e){let n=document.createElement("button");n.className="chip",n.dataset.v=i.id,n.textContent=i.id?"\u2026"+i.title:i.title,n.onclick=()=>this.setVariant(i.id),t.appendChild(n)}}setVariant(t){let e=(this.lesson.variants||[]).find(n=>n.id===t)||null;this.variant=e,this.rec=e?this.record(e):this.base,[...Dt("sc-vars").children].forEach(n=>n.classList.toggle("on",n.dataset.v===(t||""))),Dt("sc-variant").textContent=e?"cosa succede se "+e.title:"",this.ctx.ensureWing(Ve[this.rec.wing]),this.score.set(this.rec,this.lesson),this.trailAll.setFrames(this.rec.frames),this.trailNow.setFrames(this.rec.frames),this.trailUser.clear(),this.showTrails(!0),this.trailUser.line.visible=!1,this.cams.main.reset(),this.pipRigs.forEach(n=>n.reset()),this.ctx.rig.yawOff=0,this.ctx.rig.pitchOff=0,this.ctx.rig.dist=24;let i=0;if(e&&this.rec.wing===this.base.wing){let n=this.base.frames,r=this.rec.frames;for(let a=0;a<Math.min(n.length,r.length);a++){let o=n[a],l=r[a];if(Math.abs(o.bL-l.bL)+Math.abs(o.bR-l.bR)+Math.abs(o.ws-l.ws)+Math.abs(o.bB-l.bB)+Math.abs(o.bar-l.bar)+Math.abs(o.aL-l.aL)>.02){i=Math.max(0,o.t-4);break}}}this.seek(i),this.playing=!0,this.syncButtons()}setView(t){this.view=t,this.cams.main.reset(),this.ctx.rig.yawOff=0,this.ctx.rig.pitchOff=0,this.ctx.rig.dist=24,this.syncButtons()}setSpeed(t){this.speed=t,this.trial&&this.ctx.setTrialSpeed(t),this.syncButtons()}togglePlay(){this.rec&&(!this.playing&&this.t>=this.score.dur-.05&&this.seek(0),this.playing=!this.playing,this.playing||this.narr.cancel(!0),this.syncButtons())}onSeek(t,e){e==="start"&&(this.wasPlaying=this.playing,this.playing=!1),this.seek(t),e==="end"&&(this.playing=this.wasPlaying,this.syncButtons())}seek(t){let e=Math.abs(t-this.t)>.5;this.t=ot(t,0,this.score.dur),e&&(this.cams.main.reset(),this.pipRigs.forEach(n=>n.reset())),this.narr.cancel(!0),this.sayIdx=this.rec.says.findIndex(n=>n.t>=this.t-1e-6),this.sayIdx<0&&(this.sayIdx=this.rec.says.length);let i=this.rec.says.filter(n=>n.t<this.t-1e-6).pop();Dt("sc-say").textContent=i?i.text:"",this.markIdx=this.rec.marks.findIndex(n=>n.t>=this.t),this.markIdx<0&&(this.markIdx=this.rec.marks.length),this.syncButtons()}showTrails(t){this.trailsOn=t,this.trailAll.line.visible=t,this.trailNow.line.visible=t}trailsFor(t){if(!this.trailsOn)return;let e=!!this.trial;this.trailAll.line.visible=t==="alto",this.trailNow.line.visible=!e,e||this.trailNow.upTo(this.tNow||0,t==="alto"?0:t==="lato"?10:.01),e&&(this.trailUser.line.visible=t!=="dietro")}poseFrom(t){let e=this.pose;return Object.assign(e,t),e.input={bL:t.bL,bR:t.bR,bar:t.bar,bB:t.bB,aL:t.aL,aR:t.aR},e.wing=Ve[this.rec.wing],e}canopyCenter(t){return t.att.updateMatrixWorld(!0),t.att.localToWorld(new O(0,(this.ctx.glider().wing.lines||7)*.5,0))}updateDemo(t){if(!this.rec)return;let e=this.ctx;if(this.playing){let c=this.rec.says[this.sayIdx],h=c&&this.t+t*this.speed>=c.t&&this.narr.busy();for(h||(this.t+=t*this.speed),Dt("school").classList.toggle("waiting",!!h);this.sayIdx<this.rec.says.length&&this.rec.says[this.sayIdx].t<=this.t;){let u=this.rec.says[this.sayIdx++];if(!this.narr.busy())this.narr.say(u.text);else{this.sayIdx--;break}}for(;this.markIdx<this.rec.marks.length&&this.rec.marks[this.markIdx].t<=this.t;){let u=this.rec.marks[this.markIdx++];(u.type==="collapse"||u.type==="frontal")&&e.vario.flap()}this.t>=this.score.dur&&(this.t=this.score.dur,this.playing=!1,this.syncButtons())}this.fov(!0),this.viewOffset(!0);let i=sa(this.rec,this.t),n=this.poseFrom(i),r=e.glider();r.update(n),e.shadow().update(n,e.terrain,e.sky.sunDir);let a=this.canopyCenter(r),o=e.rig;this.cams.main.place(this.view,a,n.psi,this.rec.frames[0].psi,t,{yaw:o.yawOff,pitch:o.pitchOff,k:o.dist/24},e.terrain),this.pip&&this.placePips(a,n.psi,this.rec.frames[0].psi,t),this.tNow=this.t,this.trailsFor(this.view),this.score.draw(this.t),this.readout(n);let l=this.rec.phases.filter(c=>c.t<=this.t+1e-6).pop();Dt("sc-phase").textContent=l?l.label:"",e.vario.setRate(0),e.vario.setFlight(i.V,Ve[this.rec.wing].vtrim,"normale")}placePips(t,e,i,n,r){let a=r&&this.view==="dietro"?["lato","alto"]:rs.filter(l=>l!==this.view);a.forEach((l,c)=>{let h=this.pipRigs[c];h.view!==l&&(h.reset(),h.view=l),h.place(l,t,e,i,n,{yaw:0,pitch:0,k:1},this.ctx.terrain)});let o=Dt("sc-pips").children;a.forEach((l,c)=>{o[c].textContent=Bf[l]})}renderPips(t,e){if(!this.pip||!this.active)return;let i=[...Dt("sc-pips").children],n=window.innerHeight;t.setScissorTest(!0),i.forEach((r,a)=>{let o=r.getBoundingClientRect();if(o.width<10)return;let l=this.pipCams[a];this.trailsFor(this.pipRigs[a].view),l.aspect=o.width/o.height,l.updateProjectionMatrix(),t.setViewport(o.left,n-o.bottom,o.width,o.height),t.setScissor(o.left,n-o.bottom,o.width,o.height),t.render(e,l)}),t.setScissorTest(!1),t.setViewport(0,0,window.innerWidth,n),this.trailsFor(this.trial&&this.view==="dietro"?"dietro":this.view)}readout(t){let e=t.vz;Dt("sc-read").innerHTML=`<span><b>${Math.round(Math.abs(t.phi)/pt)}\xB0</b> inclinazione</span><span><b>${t.n.toFixed(1)}</b> g</span><span><b class="${e<-4?"dn":e>.3?"up":""}">${(e>0?"+":"")+e.toFixed(1)}</b> m/s</span><span><b>${Math.round(t.V*3.6)}</b> km/h</span><span><b>${Math.round(t.z)}</b> m</span>`+(t.mode&&t.mode!=="normale"?`<span class="mode">${t.mode==="stalloB"?"stallo in B":t.mode}</span>`:"")}exit(t){this.narr.cancel(),this.active=!1,this.playing=!1,this.rec=null,this.trial&&this.stopTrialFlight(),this.showTrails(!1),this.trailUser.line.visible=!1,Dt("school").classList.add("hidden"),Dt("sc-result").classList.add("hidden"),this.fov(!1),this.viewOffset(!1),this.ctx.onExit(t)}backToDemo(){this.trial&&this.stopTrialFlight(),this.ctx.onEnter(),Dt("school").classList.remove("hidden"),this.setVariant(this.variant?this.variant.id:"")}startTrial(){let t=this.lesson;this.narr.cancel(),this.rec=this.base,this.variant=null,[...Dt("sc-vars").children].forEach(n=>n.classList.toggle("on",n.dataset.v==="")),Dt("sc-variant").textContent="prova guidata: segui i comandi fantasma",this.score.set(this.rec,t,!0);let e=Ve[t.wing],i=this.ctx.startTrialFlight(t,e,na,this.speed);this.trial={frames:[],marks:[],t0:i.t,nextRec:0,sayIdx:0,lastT:0,crav:!1},this.trailUser.clear(),this.trailUser.line.visible=!0,this.trailAll.setFrames(this.rec.frames),this.showTrails(!0),this.trailNow.line.visible=!1,this.ghost&&(this.ctx.scene.remove(this.ghost.root),this.ghost.dispose()),this.ghost=new Ys(e,{ghost:!0}),this.ctx.scene.add(this.ghost.root),this.ctx.coach.school={mute:new Set(t.mute||[])},document.querySelectorAll(".cbar .ghost").forEach(n=>n.classList.remove("hidden")),this.cams.main.reset(),this.syncButtons()}viewOffset(t){let e=this.ctx.camera;if(!t){e.view&&e.view.enabled&&e.clearViewOffset();return}let i=window.innerWidth,n=window.innerHeight,r=document.querySelector(".sc-bottom"),a=r?r.getBoundingClientRect().top:n,o=Math.round(Math.max(0,n/2-(50+a)/2));(!e.view||!e.view.enabled||e.view.offsetY!==o||e.view.fullWidth!==i||e.view.fullHeight!==n)&&e.setViewOffset(i,n,0,o,i,n)}fov(t){let e=t?window.innerHeight<560?86:62:this.ctx.userFov();this.fovNow!==e&&(this.fovNow=e,this.ctx.rig.setHFov(e))}trialCamera(t,e,i){if(!this.trial)return!1;this.fov(this.view!=="dietro"),this.viewOffset(!0);let n=this.canopyCenter(e);return this.pip&&this.placePips(n,t.psi,this.rec.frames[0].psi,i,!0),this.view==="dietro"?!1:(this.cams.main.place(this.view,n,t.psi,this.rec.frames[0].psi,i,{yaw:this.ctx.rig.yawOff,pitch:this.ctx.rig.pitchOff,k:this.ctx.rig.dist/24},this.ctx.terrain),!0)}updateTrial(t){let e=this.trial;if(!e)return;let i=t.t-e.t0;i<e.lastT-.01&&(e.frames=e.frames.filter(u=>u.t<=i),e.nextRec=i,this.trailUser.n=Math.min(this.trailUser.n,e.frames.length)),e.lastT=i;let n=!!(t.cravL||t.cravR);for(e.crav&&!n&&e.marks.push({type:"cravatOpen",t:i}),e.crav=n;e.nextRec<=i;){let u=Bl(t,t.input||{});u.t=e.nextRec,e.frames.push(u),e.frames.length%6===0&&this.trailUser.push(t.x,t.y,t.z),e.nextRec+=1/ss}let r=sa(this.rec,Math.min(i,this.score.dur));this.ghost.update(this.poseFrom(r)),this.ghost.root.visible=i<=this.score.dur;let a=sa(this.rec,Math.min(i+.25,this.score.dur)),o=(u,d,p)=>{let f=Dt(u);f.style.top=`calc(${(d*100).toFixed(1)}% - 3px)`,f.classList.toggle("hidden",!p)},l=t.input||{};o("g-l",a.bL,!0),o("g-r",a.bR,!0),Dt("g-a").style.bottom=`calc(${(a.bar*100).toFixed(1)}% - 3px)`,Dt("g-l").classList.toggle("ok",Math.abs(l.bL-a.bL)<.12),Dt("g-r").classList.toggle("ok",Math.abs(l.bR-a.bR)<.12),Dt("g-a").classList.toggle("ok",Math.abs((l.bar||0)-a.bar)<.15);let c=[];for(Math.abs(a.ws)>.3&&c.push(`peso ${a.ws>0?"a destra":"a sinistra"}${Math.abs((l.ws||0)-a.ws)<.35?" \u2713":""}`),a.aL>.3&&c.push("A sinistra gi\xF9"+((l.aL||0)>.3?" \u2713":"")),a.aR>.3&&c.push("A destra gi\xF9"+((l.aR||0)>.3?" \u2713":"")),a.bB>.3&&c.push("B gi\xF9"+((l.bB||0)>.5?" \u2713":"")),a.earsOn!==(t.earsOn?1:0)&&c.push(a.earsOn?"orecchie dentro (O)":"orecchie fuori (O)"),Dt("sc-todo").textContent=c.join(" \xB7 ");e.sayIdx<this.rec.says.length&&this.rec.says[e.sayIdx].t<=i;){let u=this.rec.says[e.sayIdx++];u.cue&&this.narr.say(u.cue,!1)}let h=this.rec.phases.filter(u=>u.t<=i+1e-6).pop();Dt("sc-phase").textContent=h?h.label:"",this.score.draw(i,e.frames),this.readout(t),this.trailsFor(this.view),i>this.score.dur+1.5?this.endTrial("end"):t.z<na.z-900&&this.endTrial("low")}endTrial(t){let e=this.trial;if(!e)return;let i=this.lesson,n=this.ctx.flight(),r={lesson:i.id,wing:n.wing.id,frames:e.frames,events:n.events.slice(),marks:e.marks,phases:[],says:[]},a=Bh(r,i),o=i.goal(a),l=i.keys||["bL","bR"],c=l.map(()=>({e:0,n:0}));for(let f of e.frames){if(f.t>this.score.dur)break;let v=sa(this.rec,f.t);l.forEach((m,g)=>{let x=m==="ears"?f.earsOn:f[m]||0,M=m==="ears"?v.earsOn:v[m]||0;Math.max(Math.abs(x),Math.abs(M))<.06||(c[g].e+=Math.min(1,Math.abs(x-M)/(m==="ws"?2:1)),c[g].n++)})}let h=c.filter(f=>f.n>0),u=h.length?Math.round(100*h.reduce((f,v)=>f+(1-Math.min(1,v.e/v.n/.45)),0)/h.length):0,d=o.every(f=>f.ok),p=t==="low"?"Troppo quota persa: prova interrotta.":t==="landed"?"Sei arrivato in acqua.":t==="stop"?"Prova interrotta.":"";Dt("sr-title").textContent=d&&t==="end"?`${i.title}: riuscita`:`${i.title}: da rivedere`,Dt("sr-title").className=d&&t==="end"?"verdict top":"verdict warn",Dt("sr-list-items").innerHTML=(p?`<div class="ko">${p}</div>`:"")+o.map(f=>`<div class="${f.ok?"ok":"ko"}">${f.ok?"\u2713":"\u2717"} ${f.text}</div>`).join("")+`<div class="${u>75?"ok":"ko"}">Aderenza allo spartito: ${u}%</div>`,Dt("sc-result").classList.remove("hidden"),this.ctx.pauseTrial(),this.narr.say(d&&t==="end"?"Bene, manovra riuscita.":o.filter(f=>!f.ok).map(f=>f.text).join(". ")||"Prova interrotta.",!1)}stopTrialFlight(){this.ghost&&(this.ctx.scene.remove(this.ghost.root),this.ghost.dispose(),this.ghost=null),this.ctx.coach.school=null,this.trial=null,this.trailUser.line.visible=!1,Dt("sc-todo").textContent="",document.querySelectorAll(".cbar .ghost").forEach(t=>t.classList.add("hidden")),this.ctx.endTrialFlight(),this.syncButtons()}};var _y="tappa 3\xBD \xB7 v3.5",zf={off:0,real:1,severi:1.5},Hh=[1,2,4,8,16,32],Hf={off:0,real:1,forte:1.6},Vh=[80,100,125,150],Vf={alta:{stride:1,tex:"4k",shadow:4096,pr:2},media:{stride:1,tex:"2k",shadow:2048,pr:1.5},bassa:{stride:2,tex:"2k",shadow:2048,pr:1}},Vt=s=>document.getElementById(s);function Hl(s,t){Vt("lbarfill").style.width=Math.round(s*100)+"%",t&&(Vt("lmsg").textContent=t)}function My(){try{let t=document.createElement("canvas").getContext("webgl2"),e=!!(t&&t.getExtension("EXT_clip_control")),i=t&&t.getExtension("WEBGL_lose_context");return i&&i.loseContext(),e}catch{return!1}}function by(s){return new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=e,i.src=s})}function Sy(s){let t=null;try{t=JSON.parse(localStorage.getItem("termiche.day")||"null")}catch{}return new xl({...Ws,tsea:Xs(s),...t||{}})}async function wy(){let s=window.matchMedia("(pointer: coarse)").matches,t=localStorage.getItem("termiche.q");Vf[t]||(t=s?"media":"alta");let e=Vf[t];document.body.classList.toggle("touch",s),Vt("version").textContent=_y;let i=Vt("view"),n=My(),r=new rl({canvas:i,antialias:!0,powerPreference:"high-performance",reversedDepthBuffer:n,logarithmicDepthBuffer:!n});r.setPixelRatio(Math.min(window.devicePixelRatio||1,e.pr)),r.setSize(window.innerWidth,window.innerHeight),r.toneMapping=Or,r.toneMappingExposure=.62,r.shadowMap.enabled=!0,r.shadowMap.type=Yn,r.shadowMap.autoUpdate=!1;let a=new qn,o=new Be(62,window.innerWidth/window.innerHeight,.3,26e4),l="data/",c=0,h=()=>Hl(Math.min(.9,++c/8));Hl(.02,"Carico il modello del terreno\u2026");let[u,d,p]=await Promise.all([Jd(l,h),fetch(l+"sites.json").then(D=>D.json()),fetch(l+"features.json").then(D=>D.json())]);h(),Hl(c/8,"Carico le texture\u2026");let f=u.meta,[v,m,g]=await Promise.all([xh(l+(e.tex==="4k"?f.near.tex4k:f.near.tex2k),r),xh(l+f.far.tex,r),by(l+f.near.map)]);h(),h(),Hl(.92,"Costruisco la scena e la giornata\u2026"),await new Promise(D=>setTimeout(D,20));let x={uDetail:{value:jd(r)},uDryness:{value:0},uSnowLine:{value:1800},uWake:{value:null},uWakeBox:{value:new ve(0,0,1,0)}},M=new hl(r,d.origin),_=tf(u,v,x,e.stride,96,M);a.add(_.group);let b=ef(u,m,x,M);a.add(b.mesh);let w=cf(r,u,nf(u));a.add(w.mesh);let y=u.near,T=new O((y.x0+y.x1)/2,0,-(y.y0+y.y1)/2),P=new pl(r,a,{lat:d.origin.lat,lon:d.origin.lon,center:T,shadowRadius:Math.hypot(y.x1-y.x0,y.y1-y.y0)/2+200,shadowSize:e.shadow}),R=new ml(u,p);a.add(R.group);let N=new Il(a),F=d.landings[0],k=[new ta(F.x+30,F.y+18,u),...d.takeoffs.map(D=>new ta(D.x-14,D.y+12,u))];k.forEach(D=>a.add(D.group)),a.add(Sf(F.x,F.y,u));let C=new Nl(Vt("labels"),(p.places||[]).filter(D=>y.inside(D.x,D.y,100)),u),z=null,V=null,G=null,Z=D=>{G!==D.id&&(z&&(a.remove(z.root),z.dispose(),a.remove(V.mesh)),z=new Ys(D),V=new wl(D),a.add(z.root,V.mesh),G=D.id)},H=new Tl(o,i,u),q=new Al,et=new Rl,lt=new Cl,It=new Pl,W=new Ll(g,u,d,p),L={mode:"menu",paused:!1,date:"",minutes:750,t:0,sunTimer:0,warnTimer:0,shadowTimer:0,fps:60,panelPaused:!1,speed:1},vt=new Ml(u),Tt=null,ct=null,K=null,St=null,At=null,kt=null,jt=D=>j=>{let st=is(es(D,j),d.origin.lat,d.origin.lon),Q=st.elevation*pt,ht=st.azimuth*pt;return{sun:[Math.sin(ht)*Math.cos(Q),Math.cos(ht)*Math.cos(Q),Math.sin(Q)],elev:st.elevation}},zt=()=>{let D=es(L.date,L.minutes);P.setTime(D);let j=Vs(L.date),st=lf(j);x.uDryness.value=st.dryness,x.uSnowLine.value=st.snowLine;let Q=(60+22*Math.cos(2*Math.PI*(j-20)/365))*1e3*(1.15-.03*Math.max(0,Tt.tdAt(L.minutes)-8));P.setVisibility(Math.max(15e3,Q)),P.setVeil(Tt.veilAt(L.minutes),L.t)&&P.setTime(D);let ht=P.sunDir;ct.setTime(L.minutes,[ht.x,-ht.z,ht.y],P.elevation,j,st.dryness)},Te=()=>{let D=Tt.diag(L.minutes,P.elevation),j=Tt.breeze(L.minutes,Vs(L.date)),st=vl(D,Tt,j.k*j.max*3.6),Q=D.cu?`base ${Math.round(D.lcl)} m`:D.zi>150?`plafond ${Math.round(D.zi)} m`:"nessun plafond";St.setDaySummary(`<b>${st.verdict}</b> alle ${ki(L.minutes)}: ${D.sky}, ${Q}, ${st.term}.`)},fe=()=>{zt(),ct.prewarm(L.minutes,jt(L.date),35),zt(),r.shadowMap.needsUpdate=!0,Te()},Xe=()=>`sole ${P.elevation.toFixed(0)}\xB0 ${Bi(P.azimuth)}`,_e=D=>{let j=St.cfg;if(D==="time"){let st=L.date!==j.date;L.date=j.date,L.minutes=j.minutes,st&&Tt.set({tsea:Xs(Vs(j.date))}),zt(),clearTimeout(L.prewarmT),L.prewarmT=setTimeout(fe,350)}D==="wing"&&Z(Ve[j.wing]),D==="takeoff"&&H.snap(),D==="terrain"&&Ie(),D==="turb"&&(ct.turbScale=Hf[j.turb]??1),D==="incidents"&&(K.incidents=zf[j.incidents]??1),D==="coach"&&S.setMode(j.coach),D==="fov"&&H.setHFov(j.fov)},pe={sat:"",bld:""},ne=()=>St&&St.setWorldNote([pe.sat,pe.bld].filter(Boolean).join("<br>")),Ie=()=>{if(!(St.cfg.terrain==="sat")){M.mix.value=0,Vt("satcredit").classList.add("hidden"),pe.sat="Terreno disegnato dai dati di copertura del suolo.",ne();return}if(M.status==="ready"){M.mix.value=1,Vt("satcredit").classList.remove("hidden"),pe.sat="Immagini satellitari attive.",ne();return}M.status!=="loading"&&(pe.sat="Scarico le immagini satellitari\u2026",ne(),M.load(u,t,(j,st)=>{pe.sat=`Scarico le immagini satellitari\u2026 ${Math.round(j/st*100)}%`,ne()}).then(j=>{j&&St.cfg.terrain==="sat"?(M.mix.value=1,Vt("satcredit").classList.remove("hidden"),pe.sat="Immagini satellitari attive"+(M.failed?` (${M.failed} riquadri mancanti)`:"")+".",r.shadowMap.needsUpdate=!0):j||(M.status="idle",pe.sat="Immagini satellitari non raggiungibili ora: uso il terreno disegnato."),ne()}))},ti=()=>{pe.bld="Scarico gli edifici di OpenStreetMap\u2026",ne(),Lf(d.origin).then(({list:D,from:j})=>{if(!D.length){pe.bld="Edifici non disponibili ora: paesi come rugosit\xE0 media.",ne();return}vt.setBuildings(D);let st=If(D,u,M);a.add(st),r.shadowMap.needsUpdate=!0,pe.bld=`${D.length.toLocaleString("it-IT")} edifici 3D con le loro scie`+(j==="cache"?" (copia locale).":"."),ne()}).catch(()=>{pe.bld="Edifici non disponibili ora.",ne()})},ei=D=>{localStorage.setItem("termiche.q",D),St.save(),location.reload()},B=(D,j)=>{L.speed=D,lt.setSpeed(D),j||lt.toast(D===1?"velocit\xE0 normale":`tempo \xD7${D}`,"info",900)},De=D=>{if(L.mode!=="flight"||L.trial)return;let j=Math.max(0,Math.min(Hh.length-1,Hh.indexOf(L.speed)+D));if(D>0&&K.agl<60){lt.toast("Sotto 60 m dal suolo il tempo resta normale","warn",1400);return}B(Hh[j])},se=()=>{if(L.mode!=="flight"&&L.mode!=="landed")return;let D=K.t;K.rewind(10)&&(L.minutes-=(D-K.t)/60,L.mode==="landed"&&(L.mode="flight",ia(),q.enabled=!0,et.setPaused(!1)),L.paused&&me(!1),B(1,!0),It.reset(),S.reset(),H.snap(),lt.toast("\u27F2 indietro di "+Math.round(D-K.t)+" s","info",1200))},re=D=>{kt&&kt.active&&kt.exit(!0),L.trial=null,L.trialDone=!1,K.atmo=ct,et.start(),B(1,!0),L.date=D.date,L.minutes=D.minutes,fe();let j=Ve[D.wing];if(Z(j),K.reset(j,St.takeoff,St.heading),K.incidents=zf[St.cfg.incidents]??1,K.seed=Date.now()%2147483646+1,S.reset(),S.setMode(St.cfg.coach),document.querySelectorAll(".cbar .stallz").forEach(st=>{st.style.top=Math.round(j.dyn.bStall*100)+"%"}),It.reset(),H.mode="dietro",H.yawOff=0,H.pitchOff=0,H.snap(),St.show(!1),ia(),ea(!1),W.toggleFull(!1),lt.show(!0),It.show(!0),Vt("help").classList.add("hidden"),W.toggleMini(!0),Vt("touch").classList.toggle("hidden",!s),L.mode="flight",L.paused=!1,L.t=0,et.setPaused(!1),q.enabled=!0,s){let st=document.documentElement;st.requestFullscreen&&!document.fullscreenElement&&st.requestFullscreen().catch(()=>{}),screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})}lt.toast(`${St.takeoff.name} \xB7 ${j.label} \xB7 decollo verso ${Bi(St.heading)}`,"info",3e3)},mt=()=>{if(kt&&kt.active){kt.exit();return}L.mode="menu",L.paused=!1,L.trial=null,L.trialDone=!1,K.atmo=ct,S.reset(),ia(),ea(!1),W.toggleFull(!1),lt.show(!1),It.show(!1),W.toggleMini(!1),Vt("touch").classList.add("hidden"),et.setPaused(!0),St.show(!0),H.snap(),L.date=St.cfg.date,L.minutes=St.cfg.minutes,zt(),Te()},me=D=>{L.mode==="flight"&&(L.paused=D,ea(D),et.setPaused(D))},Nt=()=>{L.mode==="flight"&&!L.paused&&(L.paused=!0,L.panelPaused=!0,et.setPaused(!0)),At.open()};q.on("camera",()=>{L.mode==="flight"&&lt.toast(El[H.cycle()],"info",1200)}),q.on("map",()=>{L.mode!=="menu"&&L.mode!=="school"&&!L.trial&&W.toggleFull()}),q.on("minimap",()=>{L.mode!=="menu"&&W.toggleMini()}),q.on("pause",()=>{if(At.isOpen()){At.close();return}if(W.fullOn){W.toggleFull(!1);return}L.trialDone||L.mode==="flight"&&me(!L.paused)}),q.on("day",()=>{L.mode==="school"||L.trial||(At.isOpen()?At.close():Nt())}),q.on("restart",()=>{L.trial?kt.startTrial():L.mode!=="menu"&&L.mode!=="school"&&re(St.cfg)}),q.on("sound",()=>{et.setEnabled(!et.enabled),lt.toast(et.enabled?"vario sonoro acceso":"vario sonoro spento","info",1200)}),q.on("labels",()=>lt.toast(C.toggle()?"nomi dei paesi visibili":"nomi dei paesi nascosti","info",1200));let Lt=D=>{L.minutes=Math.min(1439,Math.max(0,L.minutes+D)),L.mode==="menu"&&(St.cfg.minutes=L.minutes,St.refreshTime(!1)),zt(),ct.prewarm(L.minutes,jt(L.date),12),zt(),Te(),lt.toast("ora "+ki(L.minutes),"info",1e3)};q.on("timeFwd",()=>Lt(15)),q.on("timeBack",()=>Lt(-15)),q.bindBar(Vt("c-left"),"bL","down"),q.bindBar(Vt("c-right"),"bR","down"),q.bindBar(Vt("c-acc"),"bar","up"),q.on("rewind",se),q.on("faster",()=>De(1)),q.on("slower",()=>De(-1)),q.on("speed1",()=>{L.mode==="flight"&&!L.trial&&B(1)}),q.on("lookReset",()=>H.resetLook()),q.on("fov",()=>{let D=(Vh.indexOf(St.cfg.fov)+1)%Vh.length;St.cfg.fov=Vh[D<0?1:D],H.setHFov(St.cfg.fov),St.save(),Vt("m-fov").value=St.cfg.fov,Vt("m-fovlbl").textContent=St.cfg.fov+"\xB0",lt.toast("campo visivo "+St.cfg.fov+"\xB0","info",1e3)}),q.on("help",()=>Vt("help").classList.toggle("hidden")),Vt("help-close").onclick=()=>Vt("help").classList.add("hidden"),q.on("wakes",()=>{let D=A.toggle();lt.toast(D?"zone turbolente a 8 m dal suolo: gialle moderate, rosse forti":"zone turbolente nascoste","info",2200)}),Vt("h-rew").onclick=se,Vt("t-rew").onclick=se,Vt("d-rew").onclick=se,Vt("h-slow").onclick=()=>De(-1),Vt("h-fast").onclick=()=>De(1),Vt("h-speed").onclick=()=>{L.mode==="flight"&&B(1)},Vt("t-pause").onclick=()=>me(!L.paused),Vt("t-cam").onclick=()=>lt.toast(El[H.cycle()],"info",1200),Vt("t-map").onclick=()=>W.toggleFull(),Vt("h-day").onclick=()=>Nt(),Vt("m-day").onclick=()=>Nt(),Vt("map-full").onclick=()=>W.toggleFull(!1),Vt("p-resume").onclick=()=>me(!1),Vt("p-restart").onclick=()=>L.trial?kt.startTrial():re(St.cfg),Vt("p-menu").onclick=mt,Vt("d-map").onclick=()=>W.toggleFull(!0),St=new Fl(d,d.origin,t,_e,re,ei),L.date=St.cfg.date,L.minutes=St.cfg.minutes,Tt=Sy(Vs(L.date)),ct=new Sl(u,Tt),ct.obstacles=vt,ct.turbScale=Hf[St.cfg.turb]??1,K=new $s(u,ct,d,R),K.obstacles=vt;let A=new bl(ct,x);H.setHFov(St.cfg.fov);let S=new Ol(Vt("coach"));S.attach(K),K.on("collapse",()=>et.flap()),K.on("frontal",()=>et.flap());let X=0;q.on("ears",()=>{L.mode==="flight"&&K.toggleEars()}),q.on("reserve",()=>{if(L.mode!=="flight"||K.reserve)return;let D=performance.now();D-X<2e3?K.throwReserve():(X=D,lt.toast("Premi di nuovo J per lanciare l'emergenza","warn",1200))}),Vt("t-ears").onclick=()=>{L.mode==="flight"&&K.toggleEars()},Vt("t-res").onclick=()=>q.fire("reserve"),K.on("landed",D=>{if(L.trial){kt.endTrial("landed");return}L.mode="landed",S.hide(),et.setPaused(!0),q.enabled=!1,lt.toast(D.verdict,D.grade==="top"?"good":D.grade==="ok"?"info":D.grade==="warn"?"warn":"bad",3500),setTimeout(()=>{L.mode==="landed"&&Tf(K,u,St.cfg,()=>re(St.cfg),mt)},1800)});let ut=D=>{lt.show(D),It.show(D),W.toggleMini(D)};kt=new zl({scene:a,camera:o,renderer:r,rig:H,terrain:u,sites:d,sky:P,coach:S,vario:et,input:q,isTouch:s,glider:()=>z,shadow:()=>V,flight:()=>K,ensureWing:D=>Z(D),userFov:()=>St.cfg.fov,onOpenList:()=>{St.show(!1)},onCloseList:()=>{St.show(!0)},onEnter:()=>{L.mode="school",L.paused=!1,L.trial=null,L.trialDone=!1,St.show(!1),ia(),ea(!1),W.toggleFull(!1),ut(!1),Vt("touch").classList.add("hidden"),Vt("labels").classList.add("hidden"),q.enabled=!1,et.start(),et.setPaused(!1),B(1,!0),S.reset(),S.hide()},onExit:()=>{L.trial=null,L.trialDone=!1,K.atmo=ct,Vt("labels").classList.remove("hidden"),Z(Ve[St.cfg.wing]),mt()},startTrialFlight:(D,j,st,Q)=>(Z(j),K.atmo=Oh,K.reset(j,{x:st.x,y:st.y,h:st.z},st.heading),K.x=st.x,K.y=st.y,K.z=st.z,K.incidents=1,K.seed=4242,L.trial=D,L.trialDone=!1,L.mode="flight",L.paused=!1,B(Q,!0),S.reset(),S.setMode(St.cfg.coach),document.querySelectorAll(".cbar .stallz").forEach(ht=>{ht.style.top=Math.round(j.dyn.bStall*100)+"%"}),It.reset(),H.mode="dietro",H.yawOff=0,H.pitchOff=0,H.dist=24,H.snap(),lt.show(!1),lt.ctrls.classList.remove("hidden"),Vt("touch").classList.toggle("hidden",!s),q.enabled=!0,et.setPaused(!1),K),endTrialFlight:()=>{L.trial=null,L.trialDone=!1,K.atmo=ct,B(1,!0),q.enabled=!1,lt.ctrls.classList.add("hidden"),Vt("touch").classList.add("hidden"),L.mode="school",L.paused=!1,S.hide()},pauseTrial:()=>{L.trialDone=!0,L.paused=!0,et.setPaused(!0),q.enabled=!1},setTrialSpeed:D=>{L.speed=D}}),Vt("m-school").onclick=()=>{et.start(),kt.openList()},At=new Dl(Tt,{sites:d,minutes:()=>L.minutes,doy:()=>Vs(L.date),sunElev:D=>jt(L.date)(D).elev,onApply:()=>{ct.refreshDiag(),zt()},onClose:D=>{try{localStorage.setItem("termiche.day",JSON.stringify(Tt.p))}catch{}D&&fe(),Te(),L.panelPaused&&(L.panelPaused=!1,L.paused=!1,et.setPaused(!1))}}),Z(Ve[St.cfg.wing]),fe(),window.addEventListener("resize",()=>{r.setSize(window.innerWidth,window.innerHeight),o.aspect=window.innerWidth/window.innerHeight,H.setHFov(H.hfov)}),Ie(),ti(),r.shadowMap.needsUpdate=!0;let rt=0,dt=performance.now(),xt=0,tt=0,it=0,ft=0,I={u:0,v:0},nt=D=>{let j=Math.max(0,Math.min(.1,(D-dt)/1e3));dt=D,it+=j,ft++,it>1&&(L.fps=ft/it,it=0,ft=0);let st=q.update(j),Q=!(L.mode==="flight"&&L.paused)&&!At.isOpen();Q&&(L.t+=j),L.speed>1&&(L.mode!=="flight"||K.agl<60)&&(B(1,L.mode!=="flight"),L.mode==="flight"&&lt.toast("Vicino al suolo: velocit\xE0 normale","warn",1500));let ht=j*(L.mode==="flight"?L.speed:1);if(Q&&(ct.update(ht),L.shadowTimer-=j,L.shadowTimer<=0&&(L.shadowTimer=1,r.shadowMap.needsUpdate=!0)),L.mode==="flight"&&Q&&(L.trial&&L.trial.trialInput&&Object.assign(st,L.trial.trialInput),K.step(ht,st),L.trial&&kt.updateTrial(K),L.minutes+=ht/60,L.sunTimer+=ht,L.sunTimer>10&&(L.sunTimer=0,zt()),L.warnTimer-=j,L.warnTimer<0&&K.state==="flying"&&!L.trial&&(L.warnTimer=.5,R.nearestDistance(K.x,K.y,K.z+4)<70?(lt.toast("Attenzione: cavi elettrici vicini!","bad",1400),L.warnTimer=2.5):K.inCloud>.3?(lt.toast("Sei dentro la nube: esci subito","bad",1500),L.warnTimer=2.5):K.air.suck>.5&&ct.diag.cu&&K.z>ct.diag.lcl-250?(lt.toast("Risucchio sotto la base: allontanati dalla nube","warn",1500),L.warnTimer=4):K.air.turb>1.1&&K.agl<70&&K.air.wakeKind?(lt.toast(K.air.wakeKind===2?"Scia turbolenta sottovento agli edifici: vela in pressione, niente virate strette":"Aria turbolenta sottovento agli alberi: tieni la vela","warn",1800),L.warnTimer=5):(K.air.rotor||0)>.9&&(lt.toast("Rotore di sottovento: allontanati dalla cresta","warn",1800),L.warnTimer=6))),L.mode==="menu"){let yt=St.takeoff;if(H.preview({x:yt.x,y:yt.y,z:yt.h},L.t,j),z){z.setPov(!1),z.root.visible=!0;let Ut=St.heading*pt,gt={x:yt.x+Math.sin(Ut)*60,y:yt.y+Math.cos(Ut)*60,z:yt.h+25,psi:Ut,phi:.25*Math.sin(L.t*.4),pitch:0,input:{bL:0,bR:0,bar:0}};z.update(gt),V.update(gt,u,P.sunDir)}}else L.mode==="school"?kt.updateDemo(j):(z.update(K),V.update(K,u,P.sunDir),L.mode==="landed"?H.orbitLanded(K,L.t,j,z):(H.applyLook(q.look,j),kt.trialCamera(K,z,j)||H.follow(K,z,j)));if(L.mode==="flight"&&lt.controls(K.input||st),L.mode==="flight"&&!L.trial){let yt=new O(K.x,K.z+3,-K.y),Ut=de=>de.clone().applyMatrix4(o.matrixWorldInverse).z>-1||(de.project(o),Math.abs(de.x)>1.05||Math.abs(de.y)>1.05)?null:[(de.x*.5+.5)*window.innerWidth,(-de.y*.5+.5)*window.innerHeight];o.updateMatrixWorld();let gt=yt.clone().add(new O(Math.sin(K.psi)*400,0,-Math.cos(K.psi)*400)),Kt=yt.clone().add(new O(K.vx*25,K.vz*25,-K.vy*25));lt.reticles(Ut(gt),Ut(Kt))}else lt.reticles(null,null);A.update(L.mode==="menu"||L.mode==="school"?St.takeoff.x:K.x,L.mode==="menu"||L.mode==="school"?St.takeoff.y:K.y),P.update(j,o),w.uniforms.uTime.value+=j,N.update(ct.field.clouds,o,P,a);let Et=o.position,at=ct.cloudDensity(Et.x,-Et.z,Et.y);Vt("cloudfog").style.opacity=L.mode==="school"||L.trial?"0":String(Math.min(.97,at*1.2));for(let yt of k)yt.update(j,ct.surfaceWind(yt.x,yt.y));if(C.update(o,window.innerWidth,window.innerHeight),L.mode==="flight"||L.mode==="landed"){if(xt-=j,tt-=j,xt<=0&&K.state!=="idle"){xt=.1,lt.update(K,K.navInfo(),L.minutes,Xe(),`${El[H.mode]} \xB7 ${Math.round(L.fps)} fps`),ct.windAt(K.x,K.y,K.z,I),It.update(K,I,ct.surfaceWind(F.x,F.y),ct.diag,K.navInfo(),K.t),et.setRate(K.state==="flying"?K.vario:0),et.setFlight(K.state==="flying"?K.V:0,K.wing.vtrim,K.mode),rt-=.1,rt<=0&&(rt=.25,S.update(K,K.air));let yt=Vt("h-wing"),Ut=K.mode,gt={prestallo:["vela lenta","warn"],orecchie:["orecchie","info"],spirale:[`spirale ${K.n.toFixed(1)} g`,"bad"],chiusura:[`chiusura ${K.kL>K.kR?"sx":"dx"} ${Math.round(Math.max(K.kL,K.kR)*100)}%`,"bad"],cravatta:[`cravatta ${K.cravL?"sx":"dx"}`,"bad"],frontale:["frontale","bad"],stallo:["stallo","bad"],paracadutale:["stallo paracadutale","bad"],vite:[`vite ${K.spin<0?"sx":"dx"}`,"bad"],emergenza:[K.reserve===2?"emergenza aperta":"emergenza\u2026","bad"]}[Ut];gt?(yt.textContent=gt[0],yt.className="wingchip on "+gt[1]):K.n>1.6?(yt.textContent=K.n.toFixed(1)+" g",yt.className="wingchip on warn"):yt.className="wingchip"}if(tt<=0&&!L.trial){tt=.25,ct.windAt(K.x,K.y,K.z,I);let yt=Math.hypot(I.u,I.v)*3.6,Ut={from:(Math.atan2(-I.u,-I.v)/pt+360)%360,kmh:yt};W.drawMini(K,Ut,ct.field.clouds),W.drawFull(K,Ut,ct.field.clouds)}}r.render(a,o),(L.mode==="school"||L.trial)&&kt.renderPips(r,a),requestAnimationFrame(nt)};Vt("loading").classList.add("hidden"),St.show(!0),requestAnimationFrame(nt),"serviceWorker"in navigator&&location.protocol==="https:"&&location.hostname.endsWith("github.io")&&navigator.serviceWorker.register("sw.js").catch(()=>{}),window.__sim={renderer:r,scene:a,camera:o,terrain:u,sky:P,rig:H,st:L,menu:St,startFlight:re,applyTime:zt,input:q,prewarm:fe,sat:M,obstacles:vt,wakes:A,rewind:se,setSpeed:B,school:kt,get flight(){return K},get atmo(){return ct},get day(){return Tt},get dayPanel(){return At}}}wy().catch(s=>{console.error(s),Vt("lmsg").textContent="Errore: "+s.message});
