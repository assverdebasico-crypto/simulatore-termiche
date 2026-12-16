var ou=0,sc=1,lu=2;var kn=1,cu=2,Ms=3,Sn=0,$e=1,ni=2,zn=0,Ss=1,rc=2,ac=3,oc=4,hu=5;var Hn=100,uu=101,du=102,fu=103,pu=104,mu=200,gu=201,xu=202,vu=203,lc=204,cc=205,_u=206,yu=207,Mu=208,Su=209,bu=210,Tu=211,wu=212,Eu=213,Au=214,ga=0,xa=1,va=2,us=3,_a=4,ya=5,Ma=6,Sa=7,hc=0,Ru=1,Cu=2,ki=0,uc=1,dc=2,fc=3,Mr=4,pc=5,mc=6,gc=7;var xc=300,Gn=301,bs=302,Za=303,Ja=304,fn=1e3,oi=1001,ba=1002,Ge=1003,Pu=1004;var Sr=1005;var ue=1006,Ka=1007;var Ve=1008;var De=1009,vc=1010,_c=1011,Ts=1012,ja=1013,Ri=1014,_i=1015,Ci=1016,Qa=1017,to=1018,Vn=1020,yc=35902,Mc=35899,Sc=1021,bc=1022,Fe=1023,Ji=1026,sn=1027,bn=1028,eo=1029,Tn=1030,io=1031;var no=1033,br=33776,Tr=33777,wr=33778,Er=33779,so=35840,ro=35841,ao=35842,oo=35843,lo=36196,co=37492,ho=37496,uo=37488,fo=37489,Ar=37490,po=37491,mo=37808,go=37809,xo=37810,vo=37811,_o=37812,yo=37813,Mo=37814,So=37815,bo=37816,To=37817,wo=37818,Eo=37819,Ao=37820,Ro=37821,Co=36492,Po=36494,Io=36495,Lo=36283,Do=36284,Rr=36285,No=36286;var qs=2300,Ta=2301,fa=2302,$l=2303,Zl=2400,Jl=2401,Kl=2402;var Iu=3200;var Fo=0,Lu=1,rn="",Xe="srgb",Ys="srgb-linear",$s="linear",ae="srgb";var pa=7680;var Du=519,Nu=512,Fu=513,Uu=514,Tc=515,Ou=516,Bu=517,wc=518,Ec=519,ku=35044,Uo=35048;var Ac="300 es",xi=2e3,ds=2001;function Mf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Sf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function fs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function zu(){let s=fs("canvas");return s.style.display="block",s}var Rh={},ps=null;function Rc(...s){let t="THREE."+s.shift();ps?ps("log",t,...s):console.log(t,...s)}function Hu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ft(...s){s=Hu(s);let t="THREE."+s.shift();if(ps)ps("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Bt(...s){s=Hu(s);let t="THREE."+s.shift();if(ps)ps("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Xs(...s){let t=s.join(" ");t in Rh||(Rh[t]=!0,Ft(...s))}function Gu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Vu={[ga]:ga,[va]:Ma,[_a]:_a,[us]:ya,[xa]:xa,[Ma]:va,[Sa]:Sa,[ya]:us},Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wl=Math.PI/180,wa=180/Math.PI;function Cr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qe[s&255]+Qe[s>>8&255]+Qe[s>>16&255]+Qe[s>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]).toLowerCase()}function ie(s,t,e){return Math.max(t,Math.min(e,s))}function bf(s,t){return(s%t+t)%t}function El(s,t,e){return(1-e)*s+e*t}function Wu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Cc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tf(s,t){if(t.constructor===Float32Array)return s;let e=Cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function wf(s,t){if(t.constructor===Float32Array)return s;let e=Cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Nc=class Nc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nc.prototype.isVector2=!0;var Vt=Nc,vi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],p=r[a+1],f=r[a+2],v=r[a+3];if(u!==v||c!==d||l!==p||h!==f){let g=c*d+l*p+h*f+u*v;g<0&&(d=-d,p=-p,f=-f,v=-v,g=-g);let m=1-o;if(g<.9995){let x=Math.acos(g),M=Math.sin(x);m=Math.sin(m*x)/M,o=Math.sin(o*x)/M,c=c*m+d*o,l=l*m+p*o,h=h*m+f*o,u=u*m+v*o}else{c=c*m+d*o,l=l*m+p*o,h=h*m+f*o,u=u*m+v*o;let x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=r[a],d=r[a+1],p=r[a+2],f=r[a+3];return t[e]=o*f+h*u+c*p-l*d,t[e+1]=c*f+h*d+l*u-o*p,t[e+2]=l*f+h*p+o*d-c*u,t[e+3]=h*f-o*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),u=o(r/2),d=c(i/2),p=c(n/2),f=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u+d*p*f;break;case"YZX":this._x=d*h*u+l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u-d*p*f;break;case"XZY":this._x=d*h*u-l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u+d*p*f;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-l)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+n*l-r*c,this._y=n*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Fc=class Fc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ch.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ch.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=n+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=n*c-r*o,this.y=r*a-i*c,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Al.copy(this).projectOnVector(t),this.sub(Al)}reflect(t){return this.sub(Al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fc.prototype.isVector3=!0;var O=Fc,Al=new O,Ch=new vi,Uc=class Uc{constructor(t,e,i,n,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l)}set(t,e,i,n,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],f=i[8],v=n[0],g=n[3],m=n[6],x=n[1],M=n[4],y=n[7],w=n[2],b=n[5],_=n[8];return r[0]=a*v+o*x+c*w,r[3]=a*g+o*M+c*b,r[6]=a*m+o*y+c*_,r[1]=l*v+h*x+u*w,r[4]=l*g+h*M+u*b,r[7]=l*m+h*y+u*_,r[2]=d*v+p*x+f*w,r[5]=d*g+p*M+f*b,r[8]=d*m+p*y+f*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+n*r*l-n*a*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,f=e*u+i*d+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return t[0]=u*v,t[1]=(n*l-h*i)*v,t[2]=(o*i-n*a)*v,t[3]=d*v,t[4]=(h*e-n*c)*v,t[5]=(n*r-o*e)*v,t[6]=p*v,t[7]=(i*c-l*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-n*l,n*c,-n*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Xs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rl.makeScale(t,e)),this}rotate(t){return Xs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rl.makeRotation(-t)),this}translate(t,e){return Xs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Uc.prototype.isMatrix3=!0;var kt=Uc,Rl=new kt,Ph=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ih=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ef(){let s={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ae&&(n.r=Zi(n.r),n.g=Zi(n.g),n.b=Zi(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(n.r=hs(n.r),n.g=hs(n.g),n.b=hs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===rn?$s:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ys]:{primaries:t,whitePoint:i,transfer:$s,toXYZ:Ph,fromXYZ:Ih,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:i,transfer:ae,toXYZ:Ph,fromXYZ:Ih,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),s}var te=Ef();function Zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function hs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Zn,Ea=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Zn===void 0&&(Zn=fs("canvas")),Zn.width=t.width,Zn.height=t.height;let n=Zn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Zn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Zi(e[i]/255)*255):e[i]=Zi(e[i]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Af=0,ms=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Cr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Cl(n[a].image)):r.push(Cl(n[a]))}else r=Cl(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Cl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ea.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var Rf=0,Pl=new O,ei=class s extends Fi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=oi,n=oi,r=ue,a=Ve,o=Fe,c=De,l=s.DEFAULT_ANISOTROPY,h=rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Cr(),this.name="",this.source=new ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pl).x}get height(){return this.source.getSize(Pl).y}get depth(){return this.source.getSize(Pl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fn:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fn:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=xc;ei.DEFAULT_ANISOTROPY=1;var Oc=class Oc{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],f=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(f-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(f+g)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,y=(p+1)/2,w=(m+1)/2,b=(h+d)/4,_=(u+v)/4,T=(f+g)/4;return M>y&&M>w?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=b/i,r=_/i):y>w?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=b/n,r=T/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=_/r,n=T/r),this.set(i,n,r,e),this}let x=Math.sqrt((g-f)*(g-f)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-f)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Oc.prototype.isVector4=!0;var de=Oc,Aa=class extends Fi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new ei({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new ms(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends Aa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Zs=class extends ei{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ra=class extends ei{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $a=class $a{constructor(t,e,i,n,r,a,o,c,l,h,u,d,p,f,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l,h,u,d,p,f,v,g)}set(t,e,i,n,r,a,o,c,l,h,u,d,p,f,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=f,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $a().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Jn.setFromMatrixColumn(t,0).length(),r=1/Jn.setFromMatrixColumn(t,1).length(),a=1/Jn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,f=o*h,v=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+f*l,e[5]=d-v*l,e[9]=-o*c,e[2]=v-d*l,e[6]=f+p*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,f=l*h,v=l*u;e[0]=d+v*o,e[4]=f*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-f,e[6]=v+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,f=l*h,v=l*u;e[0]=d-v*o,e[4]=-a*u,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,p=a*u,f=o*h,v=o*u;e[0]=c*h,e[4]=f*l-p,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=p*l-f,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,p=a*l,f=o*c,v=o*l;e[0]=c*h,e[4]=v-d*u,e[8]=f*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+f,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*c,p=a*l,f=o*c,v=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=a*h,e[9]=p*u-f,e[2]=f*u-p,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cf,t,Pf)}lookAt(t,e,i){let n=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),on.crossVectors(i,ui),on.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),on.crossVectors(i,ui)),on.normalize(),Gr.crossVectors(ui,on),n[0]=on.x,n[4]=Gr.x,n[8]=ui.x,n[1]=on.y,n[5]=Gr.y,n[9]=ui.y,n[2]=on.z,n[6]=Gr.z,n[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],f=i[2],v=i[6],g=i[10],m=i[14],x=i[3],M=i[7],y=i[11],w=i[15],b=n[0],_=n[4],T=n[8],I=n[12],C=n[1],L=n[5],D=n[9],F=n[13],P=n[2],U=n[6],V=n[10],G=n[14],Q=n[3],z=n[7],Z=n[11],j=n[15];return r[0]=a*b+o*C+c*P+l*Q,r[4]=a*_+o*L+c*U+l*z,r[8]=a*T+o*D+c*V+l*Z,r[12]=a*I+o*F+c*G+l*j,r[1]=h*b+u*C+d*P+p*Q,r[5]=h*_+u*L+d*U+p*z,r[9]=h*T+u*D+d*V+p*Z,r[13]=h*I+u*F+d*G+p*j,r[2]=f*b+v*C+g*P+m*Q,r[6]=f*_+v*L+g*U+m*z,r[10]=f*T+v*D+g*V+m*Z,r[14]=f*I+v*F+g*G+m*j,r[3]=x*b+M*C+y*P+w*Q,r[7]=x*_+M*L+y*U+w*z,r[11]=x*T+M*D+y*V+w*Z,r[15]=x*I+M*F+y*G+w*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],f=t[3],v=t[7],g=t[11],m=t[15],x=c*p-l*d,M=o*p-l*u,y=o*d-c*u,w=a*p-l*h,b=a*d-c*h,_=a*u-o*h;return e*(v*x-g*M+m*y)-i*(f*x-g*w+m*b)+n*(f*M-v*w+m*_)-r*(f*y-v*b+g*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+n*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],f=t[12],v=t[13],g=t[14],m=t[15],x=e*o-i*a,M=e*c-n*a,y=e*l-r*a,w=i*c-n*o,b=i*l-r*o,_=n*l-r*c,T=h*v-u*f,I=h*g-d*f,C=h*m-p*f,L=u*g-d*v,D=u*m-p*v,F=d*m-p*g,P=x*F-M*D+y*L+w*C-b*I+_*T;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/P;return t[0]=(o*F-c*D+l*L)*U,t[1]=(n*D-i*F-r*L)*U,t[2]=(v*_-g*b+m*w)*U,t[3]=(d*b-u*_-p*w)*U,t[4]=(c*C-a*F-l*I)*U,t[5]=(e*F-n*C+r*I)*U,t[6]=(g*y-f*_-m*M)*U,t[7]=(h*_-d*y+p*M)*U,t[8]=(a*D-o*C+l*T)*U,t[9]=(i*C-e*D-r*T)*U,t[10]=(f*b-v*y+m*x)*U,t[11]=(u*y-h*b-p*x)*U,t[12]=(o*I-a*L-c*T)*U,t[13]=(e*L-i*I+n*T)*U,t[14]=(v*M-f*w-g*x)*U,t[15]=(h*w-u*M+d*x)*U,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,f=r*u,v=a*h,g=a*u,m=o*u,x=c*l,M=c*h,y=c*u,w=i.x,b=i.y,_=i.z;return n[0]=(1-(v+m))*w,n[1]=(p+y)*w,n[2]=(f-M)*w,n[3]=0,n[4]=(p-y)*b,n[5]=(1-(d+m))*b,n[6]=(g+x)*b,n[7]=0,n[8]=(f+M)*_,n[9]=(g-x)*_,n[10]=(1-(d+v))*_,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Jn.set(n[0],n[1],n[2]).length(),o=Jn.set(n[4],n[5],n[6]).length(),c=Jn.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Ti.copy(this);let l=1/a,h=1/o,u=1/c;return Ti.elements[0]*=l,Ti.elements[1]*=l,Ti.elements[2]*=l,Ti.elements[4]*=h,Ti.elements[5]*=h,Ti.elements[6]*=h,Ti.elements[8]*=u,Ti.elements[9]*=u,Ti.elements[10]*=u,e.setFromRotationMatrix(Ti),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,n,r,a,o=xi,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),p=(i+n)/(i-n),f,v;if(c)f=r/(a-r),v=a*r/(a-r);else if(o===xi)f=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ds)f=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=xi,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),p=-(i+n)/(i-n),f,v;if(c)f=1/(a-r),v=a/(a-r);else if(o===xi)f=-2/(a-r),v=-(a+r)/(a-r);else if(o===ds)f=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};$a.prototype.isMatrix4=!0;var oe=$a,Jn=new O,Ti=new oe,Cf=new O(0,0,0),Pf=new O(1,1,1),on=new O,Gr=new O,ui=new O,Lh=new oe,Dh=new vi,Ki=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ki.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},If=0,Nh=new O,Kn=new vi,Wi=new oe,Vr=new O,Os=new O,Lf=new O,Df=new vi,Fh=new O(1,0,0),Uh=new O(0,1,0),Oh=new O(0,0,1),Bh={type:"added"},Nf={type:"removed"},jn={type:"childadded",child:null},Il={type:"childremoved",child:null},Ye=class s extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new O,e=new Ki,i=new vi,n=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new oe},normalMatrix:{value:new kt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Kn.setFromAxisAngle(t,e),this.quaternion.multiply(Kn),this}rotateOnWorldAxis(t,e){return Kn.setFromAxisAngle(t,e),this.quaternion.premultiply(Kn),this}rotateX(t){return this.rotateOnAxis(Fh,t)}rotateY(t){return this.rotateOnAxis(Uh,t)}rotateZ(t){return this.rotateOnAxis(Oh,t)}translateOnAxis(t,e){return Nh.copy(t).applyQuaternion(this.quaternion),this.position.add(Nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fh,t)}translateY(t){return this.translateOnAxis(Uh,t)}translateZ(t){return this.translateOnAxis(Oh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Vr.copy(t):Vr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Os,Vr,this.up):Wi.lookAt(Vr,Os,this.up),this.quaternion.setFromRotationMatrix(Wi),n&&(Wi.extractRotation(n.matrixWorld),Kn.setFromRotationMatrix(Wi),this.quaternion.premultiply(Kn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bh),jn.child=t,this.dispatchEvent(jn),jn.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nf),Il.child=t,this.dispatchEvent(Il),Il.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bh),jn.child=t,this.dispatchEvent(jn),jn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,Lf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,Df,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ye.DEFAULT_UP=new O(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Re=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ff={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;l.inputState.pinching&&d>p+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ff)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ln={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function Ll(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=te.workingColorSpace){if(t=bf(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ll(a,r,t+1/3),this.g=Ll(a,r,t),this.b=Ll(a,r,t-1/3)}return te.colorSpaceToWorking(this,n),this}setStyle(t,e=Xe){function i(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=Xu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return te.workingToColorSpace(ti.copy(this),t),Math.round(ie(ti.r*255,0,255))*65536+Math.round(ie(ti.g*255,0,255))*256+Math.round(ie(ti.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(ti.copy(this),e);let i=ti.r,n=ti.g,r=ti.b,a=Math.max(i,n,r),o=Math.min(i,n,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(n-r)/u+(n<r?6:0);break;case n:c=(r-i)/u+2;break;case r:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(ti.copy(this),e),t.r=ti.r,t.g=ti.g,t.b=ti.b,t}getStyle(t=Xe){te.workingToColorSpace(ti.copy(this),t);let e=ti.r,i=ti.g,n=ti.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(ln),this.setHSL(ln.h+t,ln.s+e,ln.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ln),t.getHSL(Wr);let i=El(ln.h,Wr.h,e),n=El(ln.s,Wr.s,e),r=El(ln.l,Wr.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ti=new Ut;Ut.NAMES=Xu;var Ks=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var On=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},wi=new O,Xi=new O,Dl=new O,qi=new O,Qn=new O,ts=new O,kh=new O,Nl=new O,Fl=new O,Ul=new O,Ol=new de,Bl=new de,kl=new de,dn=class s{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),wi.subVectors(t,e),n.cross(wi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){wi.subVectors(n,e),Xi.subVectors(i,e),Dl.subVectors(t,e);let a=wi.dot(wi),o=wi.dot(Xi),c=wi.dot(Dl),l=Xi.dot(Xi),h=Xi.dot(Dl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,f=(a*h-o*c)*d;return r.set(1-p-f,f,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,e,i,n,r,a,o,c){return this.getBarycoord(t,e,i,n,qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qi.x),c.addScaledVector(a,qi.y),c.addScaledVector(o,qi.z),c)}static getInterpolatedAttribute(t,e,i,n,r,a){return Ol.setScalar(0),Bl.setScalar(0),kl.setScalar(0),Ol.fromBufferAttribute(t,e),Bl.fromBufferAttribute(t,i),kl.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Ol,r.x),a.addScaledVector(Bl,r.y),a.addScaledVector(kl,r.z),a}static isFrontFacing(t,e,i,n){return wi.subVectors(i,e),Xi.subVectors(t,e),wi.cross(Xi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),wi.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Qn.subVectors(n,i),ts.subVectors(r,i),Nl.subVectors(t,i);let c=Qn.dot(Nl),l=ts.dot(Nl);if(c<=0&&l<=0)return e.copy(i);Fl.subVectors(t,n);let h=Qn.dot(Fl),u=ts.dot(Fl);if(h>=0&&u<=h)return e.copy(n);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(Qn,a);Ul.subVectors(t,r);let p=Qn.dot(Ul),f=ts.dot(Ul);if(f>=0&&p<=f)return e.copy(r);let v=p*l-c*f;if(v<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(i).addScaledVector(ts,o);let g=h*f-p*u;if(g<=0&&u-h>=0&&p-f>=0)return kh.subVectors(r,n),o=(u-h)/(u-h+(p-f)),e.copy(n).addScaledVector(kh,o);let m=1/(g+v+d);return a=v*m,o=d*m,e.copy(i).addScaledVector(Qn,a).addScaledVector(ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ui=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xr.copy(i.boundingBox)),Xr.applyMatrix4(t.matrixWorld),this.union(Xr)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bs),qr.subVectors(this.max,Bs),es.subVectors(t.a,Bs),is.subVectors(t.b,Bs),ns.subVectors(t.c,Bs),cn.subVectors(is,es),hn.subVectors(ns,is),Dn.subVectors(es,ns);let e=[0,-cn.z,cn.y,0,-hn.z,hn.y,0,-Dn.z,Dn.y,cn.z,0,-cn.x,hn.z,0,-hn.x,Dn.z,0,-Dn.x,-cn.y,cn.x,0,-hn.y,hn.x,0,-Dn.y,Dn.x,0];return!zl(e,es,is,ns,qr)||(e=[1,0,0,0,1,0,0,0,1],!zl(e,es,is,ns,qr))?!1:(Yr.crossVectors(cn,hn),e=[Yr.x,Yr.y,Yr.z],zl(e,es,is,ns,qr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yi=[new O,new O,new O,new O,new O,new O,new O,new O],Ei=new O,Xr=new Ui,es=new O,is=new O,ns=new O,cn=new O,hn=new O,Dn=new O,Bs=new O,qr=new O,Yr=new O,Nn=new O;function zl(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Nn.fromArray(s,r);let o=n.x*Math.abs(Nn.x)+n.y*Math.abs(Nn.y)+n.z*Math.abs(Nn.z),c=t.dot(Nn),l=e.dot(Nn),h=i.dot(Nn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Le=new O,$r=new Vt,Uf=0,ve=class extends Fi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Uf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ku,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=t!==void 0?Cc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)$r.fromBufferAttribute(this,e),$r.applyMatrix3(t),this.setXY(e,$r.x,$r.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wf(t,this.array)}};var js=class extends ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Qs=class extends ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Xt=class extends ve{constructor(t,e,i){super(new Float32Array(t),e,i)}},Of=new Ui,ks=new O,Hl=new O,ji=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Of.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ks.subVectors(t,this.center);let e=ks.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ks,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ks.copy(t.center).add(Hl)),this.expandByPoint(ks.copy(t.center).sub(Hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bf=0,gi=new oe,Gl=new Ye,ss=new O,di=new Ui,zs=new Ui,He=new O,ce=class s extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mf(t)?Qs:js)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,i){return gi.makeTranslation(t,e,i),this.applyMatrix4(gi),this}scale(t,e,i){return gi.makeScale(t,e,i),this.applyMatrix4(gi),this}lookAt(t){return Gl.lookAt(t),Gl.updateMatrix(),this.applyMatrix4(Gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];di.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(He.addVectors(di.min,zs.min),di.expandByPoint(He),He.addVectors(di.max,zs.max),di.expandByPoint(He)):(di.expandByPoint(zs.min),di.expandByPoint(zs.max))}di.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)He.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(He));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)He.fromBufferAttribute(o,l),c&&(ss.fromBufferAttribute(t,l),He.add(ss)),n=Math.max(n,i.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ve(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new O,c[I]=new O;let h=new O,u=new O,d=new O,p=new Vt,f=new Vt,v=new Vt,g=new O,m=new O;function x(I,C,L){l[I]=l[C]=l[L]=1,h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,L),p.fromBufferAttribute(r,I),f.fromBufferAttribute(r,C),v.fromBufferAttribute(r,L),u.sub(h),d.sub(h),f.sub(p),v.sub(p);let D=1/(f.x*v.y-v.x*f.y);isFinite(D)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(d,-f.y).multiplyScalar(D),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-v.x).multiplyScalar(D),o[I].add(g),o[C].add(g),o[L].add(g),c[I].add(m),c[C].add(m),c[L].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,C=M.length;I<C;++I){let L=M[I],D=L.start,F=L.count;for(let P=D,U=D+F;P<U;P+=3)x(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new O,w=new O,b=new O,_=new O;function T(I){b.fromBufferAttribute(n,I),_.copy(b);let C=o[I];y.copy(C),y.sub(b.multiplyScalar(b.dot(C))).normalize(),w.crossVectors(_,C);let D=w.dot(c[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,D)}for(let I=0,C=i.count;I<C;++I)l[I]&&T(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new O,r=new O,a=new O,o=new O,c=new O,l=new O,h=new O,u=new O;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);n.fromBufferAttribute(e,f),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,f),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,f=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*h;for(let m=0;m<h;m++)d[f++]=l[p++]}return new ve(d,h,u)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let c=n[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,i);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(n[c]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vl=new O,kf=new O,zf=new kt,Ai=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Vl.subVectors(i,e).cross(kf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Vl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||zf.getNormalMatrix(t),n=this.coplanarPoint(Vl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hf=0,Qi=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Cr(),this.name="",this.type="Material",this.blending=Ss,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lc,this.blendDst=cc,this.blendEquation=Hn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pa,this.stencilZFail=pa,this.stencilZPass=pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ai().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Vt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var $i=new O,Wl=new O,Zr=new O,Jr=new O,tr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Wl.copy(t).add(e).multiplyScalar(.5),Zr.copy(e).sub(t).normalize(),Jr.copy(this.origin).sub(Wl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Zr),o=Jr.dot(this.direction),c=-Jr.dot(Zr),l=Jr.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*c-o,d=a*o-c,f=r*h,u>=0)if(d>=-f)if(d<=f){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-f?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=f?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Wl).addScaledVector(Zr,d),p}intersectSphere(t,e){if(t.radius<0)return null;$i.subVectors(t.center,this.origin);let i=$i.dot(this.direction),n=$i.dot($i)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,n=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,n=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,f=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=i.x-a.x,x=i.y-a.y,M=i.z-a.z,y=Math.abs(c),w=Math.abs(l),b=Math.abs(h),_,T,I,C,L,D,F,P,U,V,G,Q;if(y>=w&&y>=b?(I=c,D=u,U=f,Q=m,c>=0?(_=l,T=h,C=d,L=p,F=v,P=g,V=x,G=M):(_=h,T=l,C=p,L=d,F=g,P=v,V=M,G=x)):w>=b?(I=l,D=d,U=v,Q=x,l>=0?(_=h,T=c,C=p,L=u,F=g,P=f,V=M,G=m):(_=c,T=h,C=u,L=p,F=f,P=g,V=m,G=M)):(I=h,D=p,U=g,Q=M,h>=0?(_=c,T=l,C=u,L=d,F=f,P=v,V=m,G=x):(_=l,T=c,C=d,L=u,F=v,P=f,V=x,G=m)),I===0)return null;let z=_/I,Z=T/I,j=1/I,ht=C-z*D,Et=L-Z*D,J=F-z*U,k=P-Z*U,vt=V-z*Q,yt=G-Z*Q,lt=vt*k-yt*J,et=ht*yt-Et*vt,Tt=J*Et-k*ht;if(n){if(lt<0||et<0||Tt<0)return null}else if((lt<0||et<0||Tt<0)&&(lt>0||et>0||Tt>0))return null;let Pt=lt+et+Tt;if(Pt===0)return null;let Kt=j*(lt*D+et*U+Tt*Q);return(Pt>0?Kt<0:Kt>0)?null:this.at(Kt/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pn=class extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zh=new oe,Fn=new tr,Kr=new ji,Hh=new O,jr=new O,Qr=new O,ta=new O,Xl=new O,ea=new O,Gh=new O,ia=new O,Jt=class extends Ye{constructor(t=new ce,e=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){ea.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Xl.fromBufferAttribute(u,t),a?ea.addScaledVector(Xl,h):ea.addScaledVector(Xl.sub(e),h))}e.add(ea)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Kr.copy(i.boundingSphere),Kr.applyMatrix4(r),Fn.copy(t.ray).recast(t.near),!(Kr.containsPoint(Fn.origin)===!1&&(Fn.intersectSphere(Kr,Hh)===null||Fn.origin.distanceToSquared(Hh)>(t.far-t.near)**2))&&(zh.copy(r).invert(),Fn.copy(t.ray).applyMatrix4(zh),!(i.boundingBox!==null&&Fn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let g=d[f],m=a[g.materialIndex],x=Math.max(g.start,p.start),M=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let y=x,w=M;y<w;y+=3){let b=o.getX(y),_=o.getX(y+1),T=o.getX(y+2);n=na(this,m,t,i,l,h,u,b,_,T),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let f=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=f,m=v;g<m;g+=3){let x=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);n=na(this,a,t,i,l,h,u,x,M,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let g=d[f],m=a[g.materialIndex],x=Math.max(g.start,p.start),M=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let y=x,w=M;y<w;y+=3){let b=y,_=y+1,T=y+2;n=na(this,m,t,i,l,h,u,b,_,T),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let f=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let g=f,m=v;g<m;g+=3){let x=g,M=g+1,y=g+2;n=na(this,a,t,i,l,h,u,x,M,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function Gf(s,t,e,i,n,r,a,o){let c;if(t.side===$e?c=i.intersectTriangle(a,r,n,!0,o):c=i.intersectTriangle(n,r,a,t.side===Sn,o),c===null)return null;ia.copy(o),ia.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(ia);return l<e.near||l>e.far?null:{distance:l,point:ia.clone(),object:s}}function na(s,t,e,i,n,r,a,o,c,l){s.getVertexPosition(o,jr),s.getVertexPosition(c,Qr),s.getVertexPosition(l,ta);let h=Gf(s,t,e,i,jr,Qr,ta,Gh);if(h){let u=new O;dn.getBarycoord(Gh,jr,Qr,ta,u),n&&(h.uv=dn.getInterpolatedAttribute(n,o,c,l,u,new Vt)),r&&(h.uv1=dn.getInterpolatedAttribute(r,o,c,l,u,new Vt)),a&&(h.normal=dn.getInterpolatedAttribute(a,o,c,l,u,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new O,materialIndex:0};dn.getNormal(jr,Qr,ta,d.normal),h.face=d,h.barycoord=u}return h}var ii=class extends ei{constructor(t=null,e=1,i=1,n,r,a,o,c,l=Ge,h=Ge,u,d){super(null,a,o,c,l,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mn=class extends ve{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rs=new oe,Vh=new oe,sa=[],Wh=new Ui,Vf=new oe,Hs=new Jt,Gs=new ji,er=class extends Jt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Vf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,rs),Wh.copy(t.boundingBox).applyMatrix4(rs),this.boundingBox.union(Wh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,rs),Gs.copy(t.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(Gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(i),t.ray.intersectsSphere(Gs)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,rs),Vh.multiplyMatrices(i,rs),Hs.matrixWorld=Vh,Hs.raycast(t,sa);for(let a=0,o=sa.length;a<o;a++){let c=sa[a];c.instanceId=r,c.object=this,e.push(c)}sa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new mn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new ii(new Float32Array(n*this.count),n,this.count,bn,_i));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=n*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Un=new ji,Wf=new Vt(.5,.5),ra=new O,gn=class{constructor(t=new Ai,e=new Ai,i=new Ai,n=new Ai,r=new Ai,a=new Ai){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=xi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],f=r[8],v=r[9],g=r[10],m=r[11],x=r[12],M=r[13],y=r[14],w=r[15];if(n[0].setComponents(l-a,p-h,m-f,w-x).normalize(),n[1].setComponents(l+a,p+h,m+f,w+x).normalize(),n[2].setComponents(l+o,p+u,m+v,w+M).normalize(),n[3].setComponents(l-o,p-u,m-v,w-M).normalize(),i)n[4].setComponents(c,d,g,y).normalize(),n[5].setComponents(l-c,p-d,m-g,w-y).normalize();else if(n[4].setComponents(l-c,p-d,m-g,w-y).normalize(),e===xi)n[5].setComponents(l+c,p+d,m+g,w+y).normalize();else if(e===ds)n[5].setComponents(c,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Un.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Un.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Un)}intersectsSprite(t){Un.center.set(0,0,0);let e=Wf.distanceTo(t.center);return Un.radius=.7071067811865476+e,Un.applyMatrix4(t.matrixWorld),this.intersectsSphere(Un)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ra.x=n.normal.x>0?t.max.x:t.min.x,ra.y=n.normal.y>0?t.max.y:t.min.y,ra.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xh=new oe,Ca=class s{constructor(){this.coordinateSystem=xi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Xh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new gn),i[n].setFromProjectionMatrix(Xh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new gn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Oi=class extends Qi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Pa=new O,Ia=new O,qh=new oe,Vs=new tr,aa=new ji,ql=new O,Yh=new O,La=class extends Ye{constructor(t=new ce,e=new Oi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Pa.fromBufferAttribute(e,n-1),Ia.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Pa.distanceTo(Ia);t.setAttribute("lineDistance",new Xt(i,1))}else Ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(n),aa.radius+=r,t.ray.intersectsSphere(aa)===!1)return;qh.copy(n).invert(),Vs.copy(t.ray).applyMatrix4(qh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let v=p,g=f-1;v<g;v+=l){let m=h.getX(v),x=h.getX(v+1),M=oa(this,t,Vs,c,m,x,v);M&&e.push(M)}if(this.isLineLoop){let v=h.getX(f-1),g=h.getX(p),m=oa(this,t,Vs,c,v,g,f-1);m&&e.push(m)}}else{let p=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let v=p,g=f-1;v<g;v+=l){let m=oa(this,t,Vs,c,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=oa(this,t,Vs,c,f-1,p,f-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function oa(s,t,e,i,n,r,a){let o=s.geometry.attributes.position;if(Pa.fromBufferAttribute(o,n),Ia.fromBufferAttribute(o,r),e.distanceSqToSegment(Pa,Ia,ql,Yh)>i)return;ql.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(ql);if(!(l<t.near||l>t.far))return{distance:l,point:Yh.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var $h=new O,Zh=new O,tn=class extends La{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)$h.fromBufferAttribute(e,n),Zh.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+$h.distanceTo(Zh);t.setAttribute("lineDistance",new Xt(i,1))}else Ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ir=class extends ei{constructor(t=[],e=Gn,i,n,r,a,o,c,l,h){super(t,e,i,n,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},nr=class extends ei{constructor(t,e,i,n,r,a,o,c,l){super(t,e,i,n,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var en=class extends ei{constructor(t,e,i=Ri,n,r,a,o=Ge,c=Ge,l,h=Ji,u=1){if(h!==Ji&&h!==sn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ms(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},sr=class extends en{constructor(t,e=Ri,i=Gn,n,r,a=Ge,o=Ge,c,l=Ji){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},rr=class extends ei{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bi=class s extends ce{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,i,e,t,a,r,0),f("z","y","x",1,-1,i,e,-t,a,r,1),f("x","z","y",1,1,t,i,e,n,a,2),f("x","z","y",1,-1,t,i,-e,n,a,3),f("x","y","z",1,-1,t,e,i,n,r,4),f("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function f(v,g,m,x,M,y,w,b,_,T,I){let C=y/_,L=w/T,D=y/2,F=w/2,P=b/2,U=_+1,V=T+1,G=0,Q=0,z=new O;for(let Z=0;Z<V;Z++){let j=Z*L-F;for(let ht=0;ht<U;ht++){let Et=ht*C-D;z[v]=Et*x,z[g]=j*M,z[m]=P,l.push(z.x,z.y,z.z),z[v]=0,z[g]=0,z[m]=b>0?1:-1,h.push(z.x,z.y,z.z),u.push(ht/_),u.push(1-Z/T),G+=1}}for(let Z=0;Z<T;Z++)for(let j=0;j<_;j++){let ht=d+j+U*Z,Et=d+j+U*(Z+1),J=d+(j+1)+U*(Z+1),k=d+(j+1)+U*Z;c.push(ht,Et,k),c.push(Et,J,k),Q+=6}o.addGroup(p,Q,I),p+=Q,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},xs=class s extends ce{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,p=2*u+d,f=i*2+r,v=n+1,g=new O,m=new O;for(let x=0;x<=f;x++){let M=0,y=0,w=0,b=0;if(x<=i){let I=x/i,C=I*Math.PI/2;y=-h-t*Math.cos(C),w=t*Math.sin(C),b=-t*Math.cos(C),M=I*u}else if(x<=i+r){let I=(x-i)/r;y=-h+I*e,w=t,b=0,M=u+I*d}else{let I=(x-i-r)/i,C=I*Math.PI/2;y=h+t*Math.sin(C),w=t*Math.cos(C),b=t*Math.sin(C),M=u+d+I*u}let _=Math.max(0,Math.min(1,M/p)),T=0;x===0?T=.5/n:x===f&&(T=-.5/n);for(let I=0;I<=n;I++){let C=I/n,L=C*Math.PI*2,D=Math.sin(L),F=Math.cos(L);m.x=-w*F,m.y=y,m.z=w*D,o.push(m.x,m.y,m.z),g.set(-w*F,b,w*D),g.normalize(),c.push(g.x,g.y,g.z),l.push(C+T,_)}if(x>0){let I=(x-1)*v;for(let C=0;C<n;C++){let L=I+C,D=I+C+1,F=x*v+C,P=x*v+C+1;a.push(L,D,F),a.push(D,P,F)}}}this.setIndex(a),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ar=class s extends ce{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new O,h=new Vt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=i+u/e*n;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(o,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xn=class s extends ce{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,v=[],g=i/2,m=0;x(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(p,2));function x(){let y=new O,w=new O,b=0,_=(e-t)/i;for(let T=0;T<=r;T++){let I=[],C=T/r,L=C*(e-t)+t;for(let D=0;D<=n;D++){let F=D/n,P=F*c+o,U=Math.sin(P),V=Math.cos(P);w.x=L*U,w.y=-C*i+g,w.z=L*V,u.push(w.x,w.y,w.z),y.set(U,_,V).normalize(),d.push(y.x,y.y,y.z),p.push(F,1-C),I.push(f++)}v.push(I)}for(let T=0;T<n;T++)for(let I=0;I<r;I++){let C=v[I][T],L=v[I+1][T],D=v[I+1][T+1],F=v[I][T+1];(t>0||I!==0)&&(h.push(C,L,F),b+=3),(e>0||I!==r-1)&&(h.push(L,D,F),b+=3)}l.addGroup(m,b,0),m+=b}function M(y){let w=f,b=new Vt,_=new O,T=0,I=y===!0?t:e,C=y===!0?1:-1;for(let D=1;D<=n;D++)u.push(0,g*C,0),d.push(0,C,0),p.push(.5,.5),f++;let L=f;for(let D=0;D<=n;D++){let P=D/n*c+o,U=Math.cos(P),V=Math.sin(P);_.x=I*V,_.y=g*C,_.z=I*U,u.push(_.x,_.y,_.z),d.push(0,C,0),b.x=U*.5+.5,b.y=V*.5*C+.5,p.push(b.x,b.y),f++}for(let D=0;D<n;D++){let F=w+D,P=L+D;y===!0?h.push(P,P+1,F):h.push(P+1,P,F),T+=3}l.addGroup(m,T,y===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function Xf(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=qu(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=Jf(s,t,r,e)),s.length>80*e){o=s[0],c=s[1];let h=o,u=c;for(let d=e;d<n;d+=e){let p=s[d],f=s[d+1];p<o&&(o=p),f<c&&(c=f),p>h&&(h=p),f>u&&(u=f)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return or(r,a,e,o,c,l,0),a}function qu(s,t,e,i,n){let r;if(n===op(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=Jh(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Jh(a/i|0,s[a],s[a+1],r);return r&&vs(r,r.next)&&(cr(r),r=r.next),r}function Bn(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(vs(e,e.next)||Ee(e.prev,e,e.next)===0)){if(cr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function or(s,t,e,i,n,r,a){if(!s)return;!a&&r&&ep(s,i,n,r);let o=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?Yf(s,i,n,r):qf(s)){t.push(c.i,s.i,l.i),cr(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=$f(Bn(s),t),or(s,t,e,i,n,r,2)):a===2&&Zf(s,t,e,i,n,r):or(Bn(s),t,e,i,n,r,1);break}}}function qf(s){let t=s.prev,e=s,i=s.next;if(Ee(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=Math.min(n,r,a),u=Math.min(o,c,l),d=Math.max(n,r,a),p=Math.max(o,c,l),f=i.next;for(;f!==t;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&Ws(n,o,r,c,a,l,f.x,f.y)&&Ee(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Yf(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Ee(n,r,a)>=0)return!1;let o=n.x,c=r.x,l=a.x,h=n.y,u=r.y,d=a.y,p=Math.min(o,c,l),f=Math.min(h,u,d),v=Math.max(o,c,l),g=Math.max(h,u,d),m=jl(p,f,t,e,i),x=jl(v,g,t,e,i),M=s.prevZ,y=s.nextZ;for(;M&&M.z>=m&&y&&y.z<=x;){if(M.x>=p&&M.x<=v&&M.y>=f&&M.y<=g&&M!==n&&M!==a&&Ws(o,h,c,u,l,d,M.x,M.y)&&Ee(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=p&&y.x<=v&&y.y>=f&&y.y<=g&&y!==n&&y!==a&&Ws(o,h,c,u,l,d,y.x,y.y)&&Ee(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=p&&M.x<=v&&M.y>=f&&M.y<=g&&M!==n&&M!==a&&Ws(o,h,c,u,l,d,M.x,M.y)&&Ee(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=x;){if(y.x>=p&&y.x<=v&&y.y>=f&&y.y<=g&&y!==n&&y!==a&&Ws(o,h,c,u,l,d,y.x,y.y)&&Ee(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function $f(s,t){let e=s;do{let i=e.prev,n=e.next.next;!vs(i,n)&&$u(i,e,e.next,n)&&lr(i,n)&&lr(n,i)&&(t.push(i.i,e.i,n.i),cr(e),cr(e.next),e=s=n),e=e.next}while(e!==s);return Bn(e)}function Zf(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sp(a,o)){let c=Zu(a,o);a=Bn(a,a.next),c=Bn(c,c.next),or(a,t,e,i,n,r,0),or(c,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function Jf(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,c=r<a-1?t[r+1]*i:s.length,l=qu(s,o,c,i,!1);l===l.next&&(l.steiner=!0),n.push(np(l))}n.sort(Kf);for(let r=0;r<n.length;r++)e=jf(n[r],e);return e}function Kf(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function jf(s,t){let e=Qf(s,t);if(!e)return t;let i=Zu(e,s);return Bn(i,i.next),Bn(e,e.next)}function Qf(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(vs(s,e))return e;do{if(vs(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Yu(n<l?i:r,n,c,l,n<l?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);lr(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&tp(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function tp(s,t){return Ee(s.prev,s,t.prev)<0&&Ee(t.next,s,s.next)<0}function ep(s,t,e,i){let n=s;do n.z===0&&(n.z=jl(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,ip(n)}function ip(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,c--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function jl(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function np(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Yu(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function Ws(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&Yu(s,t,e,i,n,r,a,o)}function sp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!rp(s,t)&&(lr(s,t)&&lr(t,s)&&ap(s,t)&&(Ee(s.prev,s,t.prev)||Ee(s,t.prev,t))||vs(s,t)&&Ee(s.prev,s,s.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function vs(s,t){return s.x===t.x&&s.y===t.y}function $u(s,t,e,i){let n=ca(Ee(s,t,e)),r=ca(Ee(s,t,i)),a=ca(Ee(e,i,s)),o=ca(Ee(e,i,t));return!!(n!==r&&a!==o||n===0&&la(s,e,t)||r===0&&la(s,i,t)||a===0&&la(e,s,i)||o===0&&la(e,t,i))}function la(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ca(s){return s>0?1:s<0?-1:0}function rp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&$u(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function lr(s,t){return Ee(s.prev,s,s.next)<0?Ee(s,t,s.next)>=0&&Ee(s,s.prev,t)>=0:Ee(s,t,s.prev)<0||Ee(s,s.next,t)<0}function ap(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Zu(s,t){let e=Ql(s.i,s.x,s.y),i=Ql(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Jh(s,t,e,i){let n=Ql(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function cr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ql(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function op(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var tc=class{static triangulate(t,e,i=2){return Xf(t,e,i)}},hr=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Kh(t),jh(i,t);let a=t.length;e.forEach(Kh);for(let c=0;c<e.length;c++)n.push(a),a+=e[c].length,jh(i,e[c]);let o=tc.triangulate(i,n);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Kh(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function jh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var nn=class s extends ce{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,u=t/o,d=e/c,p=[],f=[],v=[],g=[];for(let m=0;m<h;m++){let x=m*d-a;for(let M=0;M<l;M++){let y=M*u-r;f.push(y,-x,0),v.push(0,0,1),g.push(M/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<o;x++){let M=x+l*m,y=x+l*(m+1),w=x+1+l*(m+1),b=x+1+l*m;p.push(M,y,b),p.push(y,w,b)}this.setIndex(p),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ur=class s extends ce{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],c=[],l=[],h=[],u=t,d=(e-t)/n,p=new O,f=new Vt;for(let v=0;v<=n;v++){for(let g=0;g<=i;g++){let m=r+g/i*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),c.push(p.x,p.y,p.z),l.push(0,0,1),f.x=(p.x/e+1)/2,f.y=(p.y/e+1)/2,h.push(f.x,f.y)}u+=d}for(let v=0;v<n;v++){let g=v*(i+1);for(let m=0;m<i;m++){let x=m+g,M=x,y=x+i+1,w=x+i+2,b=x+1;o.push(M,y,b),o.push(y,w,b)}}this.setIndex(o),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var vn=class s extends ce{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new O,d=new O,p=[],f=[],v=[],g=[];for(let m=0;m<=i;m++){let x=[],M=m/i,y=a+M*o,w=t*Math.cos(y),b=Math.sqrt(t*t-w*w),_=0;m===0&&a===0?_=.5/e:m===i&&c===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let I=T/e,C=n+I*r;u.x=-b*Math.cos(C),u.y=w,u.z=b*Math.sin(C),f.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(I+_,1-M),x.push(l++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){let M=h[m][x+1],y=h[m][x],w=h[m+1][x],b=h[m+1][x+1];(m!==0||a>0)&&p.push(M,y,b),(m!==i-1||c<Math.PI)&&p.push(y,w,b)}this.setIndex(p),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var dr=class s extends ce{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let c=[],l=[],h=[],u=[],d=new O,p=new O,f=new O;for(let v=0;v<=i;v++){let g=a+v/i*o;for(let m=0;m<=n;m++){let x=m/n*r;p.x=(t+e*Math.cos(g))*Math.cos(x),p.y=(t+e*Math.cos(g))*Math.sin(x),p.z=e*Math.sin(g),l.push(p.x,p.y,p.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),f.subVectors(p,d).normalize(),h.push(f.x,f.y,f.z),u.push(m/n),u.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=n;g++){let m=(n+1)*v+g-1,x=(n+1)*(v-1)+g-1,M=(n+1)*(v-1)+g,y=(n+1)*v+g;c.push(m,x,y),c.push(x,M,y)}this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Wn(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Qh(n))n.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Qh(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function si(s){let t={};for(let e=0;e<s.length;e++){let i=Wn(s[e]);for(let n in i)t[n]=i[n]}return t}function Qh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function lp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Pc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var Oo={clone:Wn,merge:si},cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ci=class extends Qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cp,this.fragmentShader=hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wn(t.uniforms),this.uniformsGroups=lp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Ut().setHex(n.value);break;case"v2":this.uniforms[i].value=new Vt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new O().fromArray(n.value);break;case"v4":this.uniforms[i].value=new de().fromArray(n.value);break;case"m3":this.uniforms[i].value=new kt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new oe().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Da=class extends ci{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ce=class extends Qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Na=class extends Qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fa=class extends Qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function as(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ha(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var _n=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ua=class extends _n{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zl,endingEnd:Zl}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jl:r=t,o=2*e-i;break;case Kl:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Jl:a=t,c=2*i-e;break;case Kl:a=1,c=i+n[1]-n[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-e)/(n-e),v=f*f,g=v*f,m=-d*g+2*d*v-d*f,x=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*f+1,M=(-1-p)*g+(1.5+p)*v+.5*f,y=p*g-p*v;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+x*a[l+w]+M*a[c+w]+y*a[u+w];return r}},Oa=class extends _n{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Ba=class extends _n{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ka=class extends _n{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(i-e)/(n-e),v=1-f;for(let g=0;g!==o;++g)r[g]=a[l+g]*v+a[c+g]*f;return r}let d=o*2,p=t-1;for(let f=0;f!==o;++f){let v=a[l+f],g=a[c+f],m=p*d+f*2,x=u[m],M=u[m+1],y=t*d+f*2,w=h[y],b=h[y+1],_=dp(i,e,x,w,n);r[f]=Ju(_,v,M,b,g)}return r}};function Ju(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function up(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function dp(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Ju(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let c=up(r,t,e,i,n);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var fi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=as(e,this.TimeBufferType),this.values=as(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:as(t.times,Array),values:as(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),ha(t.settings)&&(i.settings={inTangents:as(t.settings.inTangents,Array),outTangents:as(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ka(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case qs:e=this.InterpolantFactoryMethodDiscrete;break;case Ta:e=this.InterpolantFactoryMethodLinear;break;case fa:e=this.InterpolantFactoryMethodSmooth;break;case $l:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ft("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qs;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return fa;case this.InterpolantFactoryMethodBezier:return $l}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;ha(this.settings)&&(tu(this.settings.inTangents,t),tu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;ha(this.settings)&&(eu(this.settings.inTangents,t),eu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Bt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Bt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(n!==void 0&&Sf(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){Bt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===fa,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(n)c=!0;else{let u=o*i,d=u-i,p=u+i;for(let f=0;f!==i;++f){let v=e[u+f];if(v!==e[d+f]||v!==e[p+f]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,ha(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function tu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function eu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Ta;var yn=class extends fi{constructor(t,e,i){super(t,e,i)}};yn.prototype.ValueTypeName="bool";yn.prototype.ValueBufferType=Array;yn.prototype.DefaultInterpolation=qs;yn.prototype.InterpolantFactoryMethodLinear=void 0;yn.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends fi{constructor(t,e,i,n){super(t,e,i,n)}};za.prototype.ValueTypeName="color";var Ha=class extends fi{constructor(t,e,i,n){super(t,e,i,n)}};Ha.prototype.ValueTypeName="number";var Ga=class extends _n{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(n-e),l=t*o;for(let h=l+o;l!==h;l+=4)vi.slerpFlat(r,0,a,l-o,a,l,c);return r}},fr=class extends fi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Ga(this.times,this.values,this.getValueSize(),t)}};fr.prototype.ValueTypeName="quaternion";fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mn=class extends fi{constructor(t,e,i){super(t,e,i)}};Mn.prototype.ValueTypeName="string";Mn.prototype.ValueBufferType=Array;Mn.prototype.DefaultInterpolation=qs;Mn.prototype.InterpolantFactoryMethodLinear=void 0;Mn.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends fi{constructor(t,e,i,n){super(t,e,i,n)}};Va.prototype.ValueTypeName="vector";var ma={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(iu(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!iu(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function iu(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Wa=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],f=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ku=new Wa,_s=class{constructor(t){this.manager=t!==void 0?t:Ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};_s.DEFAULT_MATERIAL_NAME="__DEFAULT";var os=new WeakMap,Xa=class extends _s{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ma.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=os.get(a);u===void 0&&(u=[],os.set(a,u)),u.push({onLoad:e,onError:n})}return a}let o=fs("img");function c(){h(),e&&e(this);let u=os.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}os.delete(this),r.manager.itemEnd(t)}function l(u){h(),n&&n(u),ma.remove(`image:${t}`);let d=os.get(this)||[];for(let p=0;p<d.length;p++){let f=d[p];f.onError&&f.onError(u)}os.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ma.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var pr=class extends _s{constructor(t){super(t)}load(t,e,i,n){let r=new ei,a=new Xa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},mr=class extends Ye{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},gr=class extends mr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Yl=new oe,nu=new O,su=new O,qa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.mapType=De,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gn,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;nu.setFromMatrixPosition(t.matrixWorld),e.position.copy(nu),su.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(su),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Yl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Yl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,c=n?n.x/r.x:0,l=n?n.y/r.y:0;t.coordinateSystem===ds||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Yl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ua=new O,da=new vi,Ni=new O,xr=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ua,da,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,da,Ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ua,da,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,da,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},un=new O,ru=new Vt,au=new Vt,qe=class extends xr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(un.x,un.y).multiplyScalar(-t/un.z),un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(un.x,un.y).multiplyScalar(-t/un.z)}getViewSize(t,e){return this.getViewBounds(t,ru,au),e.subVectors(au,ru)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*n/c,e-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var vr=class extends xr{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ec=class extends qa{constructor(){super(new vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_r=class extends mr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new ec}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var yr=class extends ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ls=-90,cs=1,ys=class extends Ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new qe(ls,cs,t,e);n.layers=this.layers,this.add(n);let r=new qe(ls,cs,t,e);r.layers=this.layers,this.add(r);let a=new qe(ls,cs,t,e);a.layers=this.layers,this.add(a);let o=new qe(ls,cs,t,e);o.layers=this.layers,this.add(o);let c=new qe(ls,cs,t,e);c.layers=this.layers,this.add(c);let l=new qe(ls,cs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===xi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ds)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Ya=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ic="\\[\\]\\.:\\/",fp=new RegExp("["+Ic+"]","g"),Lc="[^"+Ic+"]",pp="[^"+Ic.replace("\\.","")+"]",mp=/((?:WC+[\/:])*)/.source.replace("WC",Lc),gp=/(WCOD+)?/.source.replace("WCOD",pp),xp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),vp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),_p=new RegExp("^"+mp+gp+xp+vp+"$"),yp=["material","materials","bones","map"],ic=class{constructor(t,e,i){let n=i||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ye=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fp,"")}static parseTrackName(t){let e=_p.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);yp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[n];if(a===void 0){let l=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=ic;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vv=new Float32Array(1);var Bc=class Bc{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Bc.prototype.isMatrix2=!0;var nc=Bc;function Dc(s,t,e,i){let n=Mp(i);switch(e){case Sc:return s*t;case bn:return s*t/n.components*n.byteLength;case eo:return s*t/n.components*n.byteLength;case Tn:return s*t*2/n.components*n.byteLength;case io:return s*t*2/n.components*n.byteLength;case bc:return s*t*3/n.components*n.byteLength;case Fe:return s*t*4/n.components*n.byteLength;case no:return s*t*4/n.components*n.byteLength;case br:case Tr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case wr:case Er:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ro:case oo:return Math.max(s,16)*Math.max(t,8)/4;case so:case ao:return Math.max(s,8)*Math.max(t,8)/2;case lo:case co:case uo:case fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ho:case Ar:case po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case xo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case vo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case _o:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case yo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case So:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case bo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case To:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case wo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Eo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Co:case Po:case Io:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Lo:case Do:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Rr:case No:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mp(s){switch(s){case De:case vc:return{byteLength:1,components:1};case Ts:case _c:case Ci:return{byteLength:2,components:1};case Qa:case to:return{byteLength:2,components:4};case Ri:case ja:case _i:return{byteLength:4,components:1};case yc:case Mc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function _d(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function bp(s){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((p,f)=>p.start-f.start);let d=0;for(let p=1;p<u.length;p++){let f=u[d],v=u[p];v.start<=f.start+f.count+1?f.count=Math.max(f.count,v.start+v.count-f.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,f=u.length;p<f;p++){let v=u[p];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:r,update:a}}var Tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wp=`#ifdef USE_ALPHAHASH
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
#endif`,Ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pp=`#ifdef USE_AOMAP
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
#endif`,Ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lp=`#ifdef USE_BATCHING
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
#endif`,Dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Op=`#ifdef USE_IRIDESCENCE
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
#endif`,Bp=`#ifdef USE_BUMPMAP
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yp=`#define PI 3.141592653589793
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
} // validated`,$p=`vec3 transformedNormal = objectNormal;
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
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,em=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hm=`#ifdef USE_GRADIENTMAP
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
}`,um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ym=`PhysicalMaterial material;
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
#endif`,Mm=`uniform sampler2D dfgLUT;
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
}`,Sm=`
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dm=`#if defined( USE_POINTS_UV )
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
#endif`,Nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Om=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`#ifdef USE_MORPHTARGETS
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
#endif`,zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qm=`#ifdef USE_NORMALMAP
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
#endif`,Ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l0=`float getShadowMask() {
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
}`,c0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,f0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,b0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T0=`uniform sampler2D t2D;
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform float backgroundBlurriness;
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`#include <common>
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
}`,P0=`#if DEPTH_PACKING == 3200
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
}`,I0=`#define DISTANCE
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
}`,L0=`#define DISTANCE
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`uniform float scale;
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
}`,U0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,B0=`uniform vec3 diffuse;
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
}`,k0=`#define LAMBERT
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
}`,z0=`#define LAMBERT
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
}`,H0=`#define MATCAP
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
}`,G0=`#define MATCAP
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
}`,V0=`#define NORMAL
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
}`,W0=`#define NORMAL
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
}`,X0=`#define PHONG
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
}`,q0=`#define PHONG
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
}`,Y0=`#define STANDARD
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
}`,$0=`#define STANDARD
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
}`,Z0=`#define TOON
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
}`,J0=`#define TOON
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
}`,K0=`uniform float size;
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
}`,j0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,tg=`uniform vec3 color;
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
}`,eg=`uniform float rotation;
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
}`,ig=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Tp,alphahash_pars_fragment:wp,alphamap_fragment:Ep,alphamap_pars_fragment:Ap,alphatest_fragment:Rp,alphatest_pars_fragment:Cp,aomap_fragment:Pp,aomap_pars_fragment:Ip,batching_pars_vertex:Lp,batching_vertex:Dp,begin_vertex:Np,beginnormal_vertex:Fp,bsdfs:Up,iridescence_fragment:Op,bumpmap_pars_fragment:Bp,clipping_planes_fragment:kp,clipping_planes_pars_fragment:zp,clipping_planes_pars_vertex:Hp,clipping_planes_vertex:Gp,color_fragment:Vp,color_pars_fragment:Wp,color_pars_vertex:Xp,color_vertex:qp,common:Yp,defaultnormal_vertex:$p,displacementmap_pars_vertex:Zp,displacementmap_vertex:Jp,emissivemap_fragment:Kp,emissivemap_pars_fragment:jp,colorspace_fragment:Qp,colorspace_pars_fragment:tm,envmap_fragment:em,envmap_common_pars_fragment:im,envmap_pars_fragment:nm,envmap_pars_vertex:sm,envmap_physical_pars_fragment:mm,envmap_vertex:rm,fog_vertex:am,fog_pars_vertex:om,fog_fragment:lm,fog_pars_fragment:cm,gradientmap_pars_fragment:hm,lightmap_pars_fragment:um,lights_lambert_fragment:dm,lights_lambert_pars_fragment:fm,lights_pars_begin:pm,lights_toon_fragment:gm,lights_toon_pars_fragment:xm,lights_phong_fragment:vm,lights_phong_pars_fragment:_m,lights_physical_fragment:ym,lights_physical_pars_fragment:Mm,lights_fragment_begin:Sm,lights_fragment_maps:bm,lights_fragment_end:Tm,lightprobes_pars_fragment:wm,logdepthbuf_fragment:Em,logdepthbuf_pars_fragment:Am,logdepthbuf_pars_vertex:Rm,logdepthbuf_vertex:Cm,map_fragment:Pm,map_pars_fragment:Im,map_particle_fragment:Lm,map_particle_pars_fragment:Dm,metalnessmap_fragment:Nm,metalnessmap_pars_fragment:Fm,morphinstance_vertex:Um,morphcolor_vertex:Om,morphnormal_vertex:Bm,morphtarget_pars_vertex:km,morphtarget_vertex:zm,normal_fragment_begin:Hm,normal_fragment_maps:Gm,normal_pars_fragment:Vm,normal_pars_vertex:Wm,normal_vertex:Xm,normalmap_pars_fragment:qm,clearcoat_normal_fragment_begin:Ym,clearcoat_normal_fragment_maps:$m,clearcoat_pars_fragment:Zm,iridescence_pars_fragment:Jm,opaque_fragment:Km,packing:jm,premultiplied_alpha_fragment:Qm,project_vertex:t0,dithering_fragment:e0,dithering_pars_fragment:i0,roughnessmap_fragment:n0,roughnessmap_pars_fragment:s0,shadowmap_pars_fragment:r0,shadowmap_pars_vertex:a0,shadowmap_vertex:o0,shadowmask_pars_fragment:l0,skinbase_vertex:c0,skinning_pars_vertex:h0,skinning_vertex:u0,skinnormal_vertex:d0,specularmap_fragment:f0,specularmap_pars_fragment:p0,tonemapping_fragment:m0,tonemapping_pars_fragment:g0,transmission_fragment:x0,transmission_pars_fragment:v0,uv_pars_fragment:_0,uv_pars_vertex:y0,uv_vertex:M0,worldpos_vertex:S0,background_vert:b0,background_frag:T0,backgroundCube_vert:w0,backgroundCube_frag:E0,cube_vert:A0,cube_frag:R0,depth_vert:C0,depth_frag:P0,distance_vert:I0,distance_frag:L0,equirect_vert:D0,equirect_frag:N0,linedashed_vert:F0,linedashed_frag:U0,meshbasic_vert:O0,meshbasic_frag:B0,meshlambert_vert:k0,meshlambert_frag:z0,meshmatcap_vert:H0,meshmatcap_frag:G0,meshnormal_vert:V0,meshnormal_frag:W0,meshphong_vert:X0,meshphong_frag:q0,meshphysical_vert:Y0,meshphysical_frag:$0,meshtoon_vert:Z0,meshtoon_frag:J0,points_vert:K0,points_frag:j0,shadow_vert:Q0,shadow_frag:tg,sprite_vert:eg,sprite_frag:ig},_t={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Hi={basic:{uniforms:si([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:si([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:si([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:si([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:si([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:si([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:si([_t.points,_t.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:si([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:si([_t.common,_t.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:si([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:si([_t.sprite,_t.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:si([_t.common,_t.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:si([_t.lights,_t.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Hi.physical={uniforms:si([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Bo={r:0,b:0,g:0},ng=new oe,yd=new kt;yd.set(-1,0,0,0,1,0,0,0,1);function sg(s,t,e,i,n,r){let a=new Ut(0),o=n===!0?0:1,c,l,h=null,u=0,d=null;function p(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let y=x.backgroundBlurriness>0;M=t.get(M,y)}return M}function f(x){let M=!1,y=p(x);y===null?g(a,o):y&&y.isColor&&(g(y,1),M=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(x,M){let y=p(M);y&&y.isCubeTexture?(l===void 0&&(l=new Jt(new Bi(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Wn(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,b,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(yd),l.material.toneMapped=te.getTransfer(y.colorSpace)!==ae,(h!==y||u!==y.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Jt(new nn(2,2),new ci({name:"BackgroundMaterial",uniforms:Wn(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=te.getTransfer(y.colorSpace)!==ae,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,M){x.getRGB(Bo,Pc(s)),e.buffers.color.setClear(Bo.r,Bo.g,Bo.b,M,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),o=M,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(a,o)},render:f,addToRenderList:v,dispose:m}}function rg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(L,D,F,P,U){let V=!1,G=u(L,P,F,D);r!==G&&(r=G,l(r.object)),V=p(L,P,F,U),V&&f(L,P,F,U),U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(L,D,F,P),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return s.createVertexArray()}function l(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function u(L,D,F,P){let U=P.wireframe===!0,V=i[D.id];V===void 0&&(V={},i[D.id]=V);let G=L.isInstancedMesh===!0?L.id:0,Q=V[G];Q===void 0&&(Q={},V[G]=Q);let z=Q[F.id];z===void 0&&(z={},Q[F.id]=z);let Z=z[U];return Z===void 0&&(Z=d(c()),z[U]=Z),Z}function d(L){let D=[],F=[],P=[];for(let U=0;U<e;U++)D[U]=0,F[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:P,object:L,attributes:{},index:null}}function p(L,D,F,P){let U=r.attributes,V=D.attributes,G=0,Q=F.getAttributes();for(let z in Q)if(Q[z].location>=0){let j=U[z],ht=V[z];if(ht===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(ht=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(ht=L.instanceColor)),j===void 0||j.attribute!==ht||ht&&j.data!==ht.data)return!0;G++}return r.attributesNum!==G||r.index!==P}function f(L,D,F,P){let U={},V=D.attributes,G=0,Q=F.getAttributes();for(let z in Q)if(Q[z].location>=0){let j=V[z];j===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(j=L.instanceColor));let ht={};ht.attribute=j,j&&j.data&&(ht.data=j.data),U[z]=ht,G++}r.attributes=U,r.attributesNum=G,r.index=P}function v(){let L=r.newAttributes;for(let D=0,F=L.length;D<F;D++)L[D]=0}function g(L){m(L,0)}function m(L,D){let F=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;F[L]=1,P[L]===0&&(s.enableVertexAttribArray(L),P[L]=1),U[L]!==D&&(s.vertexAttribDivisor(L,D),U[L]=D)}function x(){let L=r.newAttributes,D=r.enabledAttributes;for(let F=0,P=D.length;F<P;F++)D[F]!==L[F]&&(s.disableVertexAttribArray(F),D[F]=0)}function M(L,D,F,P,U,V,G){G===!0?s.vertexAttribIPointer(L,D,F,U,V):s.vertexAttribPointer(L,D,F,P,U,V)}function y(L,D,F,P){v();let U=P.attributes,V=F.getAttributes(),G=D.defaultAttributeValues;for(let Q in V){let z=V[Q];if(z.location>=0){let Z=U[Q];if(Z===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){let j=Z.normalized,ht=Z.itemSize,Et=t.get(Z);if(Et===void 0)continue;let J=Et.buffer,k=Et.type,vt=Et.bytesPerElement,yt=k===s.INT||k===s.UNSIGNED_INT||Z.gpuType===ja;if(Z.isInterleavedBufferAttribute){let lt=Z.data,et=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,Tt=Z.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Pt=0;Pt<z.locationSize;Pt++)m(z.location+Pt,lt.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Pt=0;Pt<z.locationSize;Pt++)g(z.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Pt=0;Pt<z.locationSize;Pt++)M(z.location+Pt,ht/z.locationSize,k,j,et*vt,(Tt+ht/z.locationSize*Pt)*vt,yt)}else{if(Z.isInstancedBufferAttribute){for(let lt=0;lt<z.locationSize;lt++)m(z.location+lt,Z.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let lt=0;lt<z.locationSize;lt++)g(z.location+lt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let lt=0;lt<z.locationSize;lt++)M(z.location+lt,ht/z.locationSize,k,j,ht*vt,ht/z.locationSize*lt*vt,yt)}}else if(G!==void 0){let j=G[Q];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(z.location,j);break;case 3:s.vertexAttrib3fv(z.location,j);break;case 4:s.vertexAttrib4fv(z.location,j);break;default:s.vertexAttrib1fv(z.location,j)}}}}x()}function w(){I();for(let L in i){let D=i[L];for(let F in D){let P=D[F];for(let U in P){let V=P[U];for(let G in V)h(V[G].object),delete V[G];delete P[U]}}delete i[L]}}function b(L){if(i[L.id]===void 0)return;let D=i[L.id];for(let F in D){let P=D[F];for(let U in P){let V=P[U];for(let G in V)h(V[G].object),delete V[G];delete P[U]}}delete i[L.id]}function _(L){for(let D in i){let F=i[D];for(let P in F){let U=F[P];if(U[L.id]===void 0)continue;let V=U[L.id];for(let G in V)h(V[G].object),delete V[G];delete U[L.id]}}}function T(L){for(let D in i){let F=i[D],P=L.isInstancedMesh===!0?L.id:0,U=F[P];if(U!==void 0){for(let V in U){let G=U[V];for(let Q in G)h(G[Q].object),delete G[Q];delete U[V]}delete F[P],Object.keys(F).length===0&&delete i[D]}}}function I(){C(),a=!0,r!==n&&(r=n,l(r.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function ag(s,t,e){let i;function n(c){i=c}function r(c,l){s.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(s.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let p=0;p<h;p++)d+=l[p];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function og(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(_){return!(_!==Fe&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===Ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==De&&_!==_i&&!T&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Ft("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,maxSamples:w,samples:b}}function lg(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Ai,o=new kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||n;return n=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!n||f===null||f.length===0||r&&!g)r?h(null):l();else{let x=r?0:i,M=x*4,y=m.clippingState||null;c.value=y,y=h(f,d,M,p);for(let w=0;w!==M;++w)y[w]=e[w];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,f){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,f!==!0||g===null){let m=p+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,y=p;M!==v;++M,y+=4)a.copy(u[M]).applyMatrix4(x,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Lr=class extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new ir(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Bi(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:Wn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$e,blending:zn});r.uniforms.tEquirect.value=e;let a=new Jt(n,r),o=e.minFilter;return e.minFilter===Ve&&(e.minFilter=ue),new ys(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},ju=256,cg=3,hg=20,Md=256,Sd=16,ug=3,dg=new O,fg=new Ut,Es=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ys(1,10,null),this._boxMesh=new Jt(new Bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=dg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,f=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(fg));let g=new ys(i,n,h);return g.position.copy(o),g.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=f,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=td(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ju,Wu(t))}_fromTexture(t,e){t.mapping===Gn||t.mapping===bs?this._setSize(t.image.length===0?ju:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Qu(t,!1,!1),i=Math.log2(t)-cg;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Qu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Gn||t.mapping===bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=ed()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=td()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pg(),this._integrationMaterial=mg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Sd);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-ug)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Md*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=gg());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function Qu(s,t,e){return new Lr(s,{minFilter:Ve,generateMipmaps:t,type:Ci,colorSpace:Ys,depthBuffer:e})}function Dr(s,t,e){return new ci({name:s,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:$e,blending:zn,depthTest:!1,depthWrite:!1})}function pg(){return Dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Md}u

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
	`)}function mg(){return Dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sd}},`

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
	`)}function gg(){return Dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hg}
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
	`)}function td(){return Dr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ed(){return Dr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xg(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Za||p===Ja)if(t.has(d)){let f=t.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let v=new Lr(f.height);return v.fromEquirectangularTexture(s,d),t.set(d,v),d.addEventListener("dispose",l),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===Za||p===Ja,v=p===Gn||p===bs;if(f||v){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Es(s)),g=f?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return f&&x&&x.height>0||v&&x&&c(x)?(i===null&&(i=new Es(s)),g=f?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,p){return p===Za?d.mapping=Gn:p===Ja&&(d.mapping=bs),d}function c(d){let p=0,f=6;for(let v=0;v<f;v++)d[v]!==void 0&&p++;return p===f}function l(d){let p=d.target;p.removeEventListener("dispose",l);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function vg(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Xs("WebGLRenderer: "+i+" extension not supported."),n}}}function _g(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(f=>delete n[f]);function o(f){c(f.target)}function c(f){f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete n[f.id],a.unregister(f);let v=r.get(f);v&&(t.remove(v),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function l(f,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(f){let v=f.attributes;for(let g in v)t.update(v[g],s.ARRAY_BUFFER)}function u(f){let v=f.index,g=f.attributes.position,m=0;if(g===void 0)return;let x=v!==null?v.array.length:g.array.length/3-1,M=g.count>=65535?Qs:js,y=new M(Math.ceil(x/3)*6,1),w=y.array;if(v!==null){let _=v.array;m=v.version;for(let T=0,I=0;T<x;T+=3){let C=_[T+0],L=_[T+1],D=_[T+2];w[I++]=C,w[I++]=L,w[I++]=L,w[I++]=D,w[I++]=D,w[I++]=C}}else{m=g.version;for(let _=0,T=0;_<x;_+=3){let I=_+0,C=_+1,L=_+2;w[T++]=I,w[T++]=C,w[T++]=C,w[T++]=L,w[T++]=L,w[T++]=I}}y.version=m;let b=r.get(f);b&&t.remove(b),r.set(f,y)}function d(f){let v=r.get(f);if(v){let g=f.index;g!==null&&v.version<g.version&&u(f)}else u(f);return r.get(f)}function p(){for(let f in n){let v=n[f].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:d,dispose:p}}function yg(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function l(u,d,p){p!==0&&(s.drawElementsInstanced(i,d,r,u*a,p),e.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let v=0;for(let g=0;g<p;g++)v+=d[g];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Mg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Bt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Sg(s,t,e){let i=new WeakMap,n=new de;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let I=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],M=0;p===!0&&(M=1),f===!0&&(M=2),v===!0&&(M=3);let y=o.attributes.position.count*M,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*w*4*u),_=new Zs(b,y,w,u);_.type=_i,_.needsUpdate=!0;let T=M*4;for(let C=0;C<u;C++){let L=g[C],D=m[C],F=x[C],P=y*w*4*C;for(let U=0;U<L.count;U++){let V=U*T;p===!0&&(n.fromBufferAttribute(L,U),b[P+V+0]=n.x,b[P+V+1]=n.y,b[P+V+2]=n.z,b[P+V+3]=0),f===!0&&(n.fromBufferAttribute(D,U),b[P+V+4]=n.x,b[P+V+5]=n.y,b[P+V+6]=n.z,b[P+V+7]=0),v===!0&&(n.fromBufferAttribute(F,U),b[P+V+8]=n.x,b[P+V+9]=n.y,b[P+V+10]=n.z,b[P+V+11]=F.itemSize===4?n.w:1)}}d={count:u,texture:_,size:new Vt(y,w)},i.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let f=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",f),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function bg(s,t,e,i,n){let r=new WeakMap;function a(l){let h=n.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Tg={[uc]:"LINEAR_TONE_MAPPING",[dc]:"REINHARD_TONE_MAPPING",[fc]:"CINEON_TONE_MAPPING",[Mr]:"ACES_FILMIC_TONE_MAPPING",[mc]:"AGX_TONE_MAPPING",[gc]:"NEUTRAL_TONE_MAPPING",[pc]:"CUSTOM_TONE_MAPPING"};function wg(s,t,e,i,n,r){let a=new li(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new ce;h.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let u=new Da({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Jt(h,u),p=new vr(-1,1,1,-1,0,1),f=null,v=null,g=!1,m,x=null,M=[],y=!1;this.setSize=function(w,b){a.setSize(w,b),o!==null&&o.setSize(w,b),c!==null&&c.setSize(w,b);for(let _=0;_<M.length;_++){let T=M[_];T.setSize&&T.setSize(w,b)}},this.setEffects=function(w){M=w,y=M.length>0&&M[0].isRenderPass===!0;let b=a.width,_=a.height;M.length>0&&o===null&&(o=new li(b,_,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),c=new li(b,_,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));let T=n===!0&&M.some(I=>I.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&l===null&&(l=new en(b,_),r===!0&&(l.format=sn,l.type=Vn)),a.dispose(),a.depthTexture=T?l:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let I=0;I<M.length;I++){let C=M[I];C.setSize&&C.setSize(b,_),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(w,b){if(g||w.toneMapping===ki&&M.length===0)return!1;if(x=b,b!==null){let _=b.width,T=b.height;(a.width!==_||a.height!==T)&&this.setSize(_,T)}return y===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=ki,!0},this.hasRenderPass=function(){return y},this.end=function(w,b){w.toneMapping=m,g=!0;let _=a,T=o;for(let I=0;I<M.length;I++){let C=M[I];C.enabled!==!1&&(C.render(w,T,_,b),C.needsSwap!==!1&&(_=T,T=T===o?c:o))}if(f!==w.outputColorSpace||v!==w.toneMapping){f=w.outputColorSpace,v=w.toneMapping,u.defines={},te.getTransfer(f)===ae&&(u.defines.SRGB_TRANSFER="");let I=Tg[v];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(x),w.render(d,p),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var bd=new ei,Td=new en(1,1),wd=new sr(1),Ed=new Zs,Ad=new Ra,Rd=new ir,id=[],nd=[],sd=new Float32Array(16),rd=new Float32Array(9),ad=new Float32Array(4);function As(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=id[n];if(r===void 0&&(r=new Float32Array(n),id[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ue(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Oe(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Ho(s,t){let e=nd[t];e===void 0&&(e=new Int32Array(t),nd[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Eg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2fv(this.addr,t),Oe(e,t)}}function Rg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;s.uniform3fv(this.addr,t),Oe(e,t)}}function Cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4fv(this.addr,t),Oe(e,t)}}function Pg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Ue(e,i))return;ad.set(i),s.uniformMatrix2fv(this.addr,!1,ad),Oe(e,i)}}function Ig(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Ue(e,i))return;rd.set(i),s.uniformMatrix3fv(this.addr,!1,rd),Oe(e,i)}}function Lg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Ue(e,i))return;sd.set(i),s.uniformMatrix4fv(this.addr,!1,sd),Oe(e,i)}}function Dg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2iv(this.addr,t),Oe(e,t)}}function Fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3iv(this.addr,t),Oe(e,t)}}function Ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4iv(this.addr,t),Oe(e,t)}}function Og(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2uiv(this.addr,t),Oe(e,t)}}function kg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3uiv(this.addr,t),Oe(e,t)}}function zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4uiv(this.addr,t),Oe(e,t)}}function Go(s){return s.version===0&&(s.compareFunction=Ec,s.needsUpdate=!0),s}function Hg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Go(Td):r=bd,e.setTexture2D(t||r,n)}function Gg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Ad,n)}function Vg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Go(wd):r=Rd,e.setTextureCube(t||r,n)}function Wg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Ed,n)}function Xg(s){switch(s){case 5126:return Eg;case 35664:return Ag;case 35665:return Rg;case 35666:return Cg;case 35674:return Pg;case 35675:return Ig;case 35676:return Lg;case 5124:case 35670:return Dg;case 35667:case 35671:return Ng;case 35668:case 35672:return Fg;case 35669:case 35673:return Ug;case 5125:return Og;case 36294:return Bg;case 36295:return kg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Wg}}function qg(s,t){s.uniform1fv(this.addr,t)}function Yg(s,t){let e=As(t,this.size,2);s.uniform2fv(this.addr,e)}function $g(s,t){let e=As(t,this.size,3);s.uniform3fv(this.addr,e)}function Zg(s,t){let e=As(t,this.size,4);s.uniform4fv(this.addr,e)}function Jg(s,t){let e=As(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Kg(s,t){let e=As(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function jg(s,t){let e=As(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Qg(s,t){s.uniform1iv(this.addr,t)}function tx(s,t){s.uniform2iv(this.addr,t)}function ex(s,t){s.uniform3iv(this.addr,t)}function ix(s,t){s.uniform4iv(this.addr,t)}function nx(s,t){s.uniform1uiv(this.addr,t)}function sx(s,t){s.uniform2uiv(this.addr,t)}function rx(s,t){s.uniform3uiv(this.addr,t)}function ax(s,t){s.uniform4uiv(this.addr,t)}function ox(s,t,e){let i=this.cache,n=t.length,r=Ho(e,n);Ue(i,r)||(s.uniform1iv(this.addr,r),Oe(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Go(Td):a=bd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function lx(s,t,e){let i=this.cache,n=t.length,r=Ho(e,n);Ue(i,r)||(s.uniform1iv(this.addr,r),Oe(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Ad,r[a])}function cx(s,t,e){let i=this.cache,n=t.length,r=Ho(e,n);Ue(i,r)||(s.uniform1iv(this.addr,r),Oe(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Go(wd):a=Rd;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function hx(s,t,e){let i=this.cache,n=t.length,r=Ho(e,n);Ue(i,r)||(s.uniform1iv(this.addr,r),Oe(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Ed,r[a])}function ux(s){switch(s){case 5126:return qg;case 35664:return Yg;case 35665:return $g;case 35666:return Zg;case 35674:return Jg;case 35675:return Kg;case 35676:return jg;case 5124:case 35670:return Qg;case 35667:case 35671:return tx;case 35668:case 35672:return ex;case 35669:case 35673:return ix;case 5125:return nx;case 36294:return sx;case 36295:return rx;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return hx}}var Hc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Xg(e.type)}},Gc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ux(e.type)}},Vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},kc=/(\w+)(\])?(\[|\.)?/g;function od(s,t){s.seq.push(t),s.map[t.id]=t}function dx(s,t,e){let i=s.name,n=i.length;for(kc.lastIndex=0;;){let r=kc.exec(i),a=kc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===n){od(e,l===void 0?new Hc(o,s,t):new Gc(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Vc(o),od(e,u)),e=u}}}var ws=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);dx(o,c,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function ld(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var fx=37297,px=0;function mx(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var cd=new kt;function gx(s){te._getMatrix(cd,te.workingColorSpace,s);let t=`mat3( ${cd.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(s)){case $s:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function hd(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+mx(s.getShaderSource(t),o)}else return r}function xx(s,t){let e=gx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vx={[uc]:"Linear",[dc]:"Reinhard",[fc]:"Cineon",[Mr]:"ACESFilmic",[mc]:"AgX",[gc]:"Neutral",[pc]:"Custom"};function _x(s,t){let e=vx[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ko=new O;function yx(){te.getLuminanceCoefficients(ko);let s=ko.x.toFixed(4),t=ko.y.toFixed(4),e=ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function Sx(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function bx(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ir(s){return s!==""}function ud(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(s){return s.replace(Tx,wx)}function wx(s,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Wc(e)}var Ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(s){return s.replace(Ex,Ax)}function Ax(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function pd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Rx={[kn]:"SHADOWMAP_TYPE_PCF",[Ms]:"SHADOWMAP_TYPE_VSM"};function Cx(s){return Rx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Px={[bs]:"ENVMAP_MODE_REFRACTION"};function Ix(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Px[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Lx={[hc]:"ENVMAP_BLENDING_MULTIPLY",[Ru]:"ENVMAP_BLENDING_MIX",[Cu]:"ENVMAP_BLENDING_ADD"};function Dx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Lx[s.combine]||"ENVMAP_BLENDING_NONE"}function Nx(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Cx(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ix(e),u=Dx(e),d=Mx(e),p=Sx(r),f=n.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ir).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ir).join(`
`),g.length>0&&(g+=`
`)):(v=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),g=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?Yt.tonemapping_pars_fragment:"",e.toneMapping!==ki?_x("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,xx("linearToOutputTexel",e.outputColorSpace),yx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ir).join(`
`)),a=Wc(a),a=ud(a,e),a=dd(a,e),o=Wc(o),o=ud(o,e),o=dd(o,e),a=fd(a),o=fd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+v+a,M=m+g+o,y=ld(n,n.VERTEX_SHADER,x),w=ld(n,n.FRAGMENT_SHADER,M);n.attachShader(f,y),n.attachShader(f,w),e.index0AttributeName!==void 0?n.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(f,0,"position"),n.linkProgram(f);function b(C){if(s.debug.checkShaderErrors){let L=n.getProgramInfoLog(f)||"",D=n.getShaderInfoLog(y)||"",F=n.getShaderInfoLog(w)||"",P=L.trim(),U=D.trim(),V=F.trim(),G=!0,Q=!0;if(n.getProgramParameter(f,n.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,f,y,w);else{let z=hd(n,y,"vertex"),Z=hd(n,w,"fragment");Bt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(f,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+z+`
`+Z)}else P!==""?Ft("WebGLProgram: Program Info Log:",P):(U===""||V==="")&&(Q=!1);Q&&(C.diagnostics={runnable:G,programLog:P,vertexShader:{log:U,prefix:v},fragmentShader:{log:V,prefix:g}})}n.deleteShader(y),n.deleteShader(w),_=new ws(n,f),T=bx(n,f)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=n.getProgramParameter(f,fx)),I},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=px++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=y,this.fragmentShader=w,this}var Fx=0,Xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new qc(t),e.set(t,i)),i}},qc=class{constructor(t){this.id=Fx++,this.code=t,this.usedTimes=0}};function Ux(s){return s===Tn||s===Ar||s===Rr}function Ox(s,t,e,i,n,r){let a=new Js,o=new Xc,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function f(_,T,I,C,L,D){let F=C.fog,P=L.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=t.get(_.envMap||U,V),Q=d[_.type],z=i.precision;_.precision!==null&&(z=i.getMaxPrecision(_.precision),z!==_.precision&&Ft("WebGLProgram.getParameters:",_.precision,"not supported, using",z,"instead."));let Z=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,j=Z!==void 0?Z.length:0,ht=0;P.morphAttributes.position!==void 0&&(ht=1),P.morphAttributes.normal!==void 0&&(ht=2),P.morphAttributes.color!==void 0&&(ht=3);let Et,J,k,vt;if(Q){let mt=Hi[Q];Et=mt.vertexShader,J=mt.fragmentShader}else{Et=_.vertexShader,J=_.fragmentShader;let mt=o.getVertexShaderStage(_),ee=o.getFragmentShaderStage(_);o.update(_,mt,ee),k=mt.id,vt=ee.id}let yt=s.getRenderTarget(),lt=s.state.buffers.depth.getReversed(),et=L.isInstancedMesh===!0,Tt=L.isBatchedMesh===!0,Pt=!!_.map,Kt=!!_.matcap,$t=!!G,Ht=$t&&G.isPMREMTexture===!0,he=!!_.aoMap,me=!!_.lightMap,ke=!!_.bumpMap&&_.wireframe===!1,Zt=!!_.normalMap,Ae=!!_.displacementMap,Se=!!_.emissiveMap,Ze=!!_.metalnessMap,Je=!!_.roughnessMap,ge=_.anisotropy>0,B=_.clearcoat>0,be=_.diffuseRoughness>0,qt=_.dispersion>0,le=_.retroreflectivity>0,pt=_.iridescence>0,_e=_.sheen>0,Dt=_.transmission>0,Nt=ge&&!!_.anisotropyMap,R=B&&!!_.clearcoatMap,S=B&&!!_.clearcoatNormalMap,W=B&&!!_.clearcoatRoughnessMap,at=be&&!!_.diffuseRoughnessMap,it=pt&&!!_.iridescenceMap,dt=pt&&!!_.iridescenceThicknessMap,ft=_e&&!!_.sheenColorMap,tt=_e&&!!_.sheenRoughnessMap,X=!!_.specularMap,nt=!!_.specularColorMap,A=!!_.specularIntensityMap,H=Dt&&!!_.transmissionMap,q=Dt&&!!_.thicknessMap,ot=!!_.gradientMap,rt=!!_.alphaMap,ut=_.alphaTest>0,At=!!_.alphaHash,bt=!!_.extensions,st=ki;_.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(st=s.toneMapping);let St=Ht?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ot={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:Et,fragmentShader:J,defines:_.defines,customVertexShaderID:k,customFragmentShaderID:vt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:z,batching:Tt,batchingColor:Tt&&L._colorsTexture!==null,instancing:et,instancingColor:et&&L.instanceColor!==null,instancingMorph:et&&L.morphTexture!==null,outputColorSpace:yt===null?s.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Pt,matcap:Kt,envMap:$t,envMapMode:$t&&G.mapping,envMapPMREM:Ht,envMapMaxLod:Ht?St.length-1:null,envMapSize:Ht?St[0].width:null,aoMap:he,lightMap:me,bumpMap:ke,normalMap:Zt,displacementMap:Ae,emissiveMap:Se,normalMapObjectSpace:Zt&&_.normalMapType===Lu,normalMapTangentSpace:Zt&&_.normalMapType===Fo,packedNormalMap:Zt&&_.normalMapType===Fo&&Ux(_.normalMap.format),metalnessMap:Ze,roughnessMap:Je,anisotropy:ge,anisotropyMap:Nt,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:be,diffuseRoughnessMap:at,dispersion:qt,retroreflection:le,iridescence:pt,iridescenceMap:it,iridescenceThicknessMap:dt,sheen:_e,sheenColorMap:ft,sheenRoughnessMap:tt,specularMap:X,specularColorMap:nt,specularIntensityMap:A,transmission:Dt,transmissionMap:H,thicknessMap:q,gradientMap:ot,opaque:_.transparent===!1&&_.blending===Ss&&_.alphaToCoverage===!1,alphaMap:rt,alphaTest:ut,alphaHash:At,combine:_.combine,mapUv:Pt&&p(_.map.channel),aoMapUv:he&&p(_.aoMap.channel),lightMapUv:me&&p(_.lightMap.channel),bumpMapUv:ke&&p(_.bumpMap.channel),normalMapUv:Zt&&p(_.normalMap.channel),displacementMapUv:Ae&&p(_.displacementMap.channel),emissiveMapUv:Se&&p(_.emissiveMap.channel),metalnessMapUv:Ze&&p(_.metalnessMap.channel),roughnessMapUv:Je&&p(_.roughnessMap.channel),anisotropyMapUv:Nt&&p(_.anisotropyMap.channel),clearcoatMapUv:R&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:it&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(_.sheenRoughnessMap.channel),specularMapUv:X&&p(_.specularMap.channel),specularColorMapUv:nt&&p(_.specularColorMap.channel),specularIntensityMapUv:A&&p(_.specularIntensityMap.channel),transmissionMapUv:H&&p(_.transmissionMap.channel),thicknessMapUv:q&&p(_.thicknessMap.channel),alphaMapUv:rt&&p(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Zt||ge),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Pt||rt),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&Zt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ht,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:D.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:Pt&&_.map.isVideoTexture===!0&&te.getTransfer(_.map.colorSpace)===ae,decodeVideoTextureEmissive:Se&&_.emissiveMap.isVideoTexture===!0&&te.getTransfer(_.emissiveMap.colorSpace)===ae,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ni,flipSided:_.side===$e,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:bt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&_.extensions.multiDraw===!0||Tt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function v(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)T.push(I),T.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(g(T,_),m(T,_),T.push(s.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function g(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function m(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){let T=d[_.type],I;if(T){let C=Hi[T];I=Oo.clone(C.uniforms)}else I=_.uniforms;return I}function M(_,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new Nx(s,T,_,n),l.push(I),h.set(T,I)),I}function y(_){if(--_.usedTimes===0){let T=l.indexOf(_);l[T]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function b(){o.dispose()}return{getParameters:f,getProgramCacheKey:v,getUniforms:x,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:l,dispose:b}}function Bx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function kx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function md(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function gd(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,f,v,g,m){let x=s[t];return x===void 0?(x={id:d.id,object:d,geometry:p,material:f,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},s[t]=x):(x.id=d.id,x.object=d,x.geometry=p,x.material=f,x.materialVariant=a(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=g,x.group=m),t++,x}function c(d,p,f,v,g,m,x){x.reversedDepth===!0&&(g=-g);let M=o(d,p,f,v,g,m);f.transmission>0?i.push(M):f.transparent===!0?n.push(M):e.push(M)}function l(d,p,f,v,g,m){let x=o(d,p,f,v,g,m);f.transmission>0?i.unshift(x):f.transparent===!0?n.unshift(x):e.unshift(x)}function h(d,p){e.length>1&&e.sort(d||kx),i.length>1&&i.sort(p||md),n.length>1&&n.sort(p||md)}function u(){for(let d=t,p=s.length;d<p;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:c,unshift:l,finish:u,sort:h}}function zx(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new gd,s.set(i,[a])):n>=r.length?(a=new gd,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Hx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Ut};break;case"SpotLight":e={position:new O,direction:new O,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new O,halfWidth:new O,halfHeight:new O};break}return s[t.id]=e,e}}}function Gx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Vx=0;function Wx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Xx(s){let t=new Hx,e=Gx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new O);let n=new O,r=new oe,a=new oe;function o(l){let h=0,u=0,d=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let p=0,f=0,v=0,g=0,m=0,x=0,M=0,y=0,w=0,b=0,_=0,T=0,I=0,C=0;l.sort(Wx);for(let D=0,F=l.length;D<F;D++){let P=l[D],U=P.color,V=P.intensity,G=P.distance,Q=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Tn?Q=P.shadow.map.texture:Q=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*V,u+=U.g*V,d+=U.b*V;else if(P.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(P.sh.coefficients[z],V);C++}else if(P.isSunLight){let z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,j=e.get(P);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[f]=j,i.sunShadowMap[f]=Q;let ht=Z.getViewportCount();for(let Et=0;Et<ht;Et++)i.sunShadowMatrix[v+Et]=Z.getMatrix(Et),i.sunShadowCascade[v+Et]=Z._cascadeData[Et];v+=ht,f++}i.sun[p]=z,p++}else if(P.isDirectionalLight){let z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,j=e.get(P);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,i.directionalShadow[g]=j,i.directionalShadowMap[g]=Q,i.directionalShadowMatrix[g]=P.shadow.matrix,w++}i.directional[g]=z,g++}else if(P.isSpotLight){let z=t.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(U).multiplyScalar(V),z.distance=G,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,i.spot[x]=z;let Z=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,Z.updateMatrices(P),P.castShadow&&I++),i.spotLightMatrix[x]=Z.matrix,P.castShadow){let j=e.get(P);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,i.spotShadow[x]=j,i.spotShadowMap[x]=Q,_++}x++}else if(P.isRectAreaLight){let z=t.get(P);z.color.copy(U).multiplyScalar(V),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),i.rectArea[M]=z,M++}else if(P.isPointLight){let z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){let Z=P.shadow,j=e.get(P);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,j.shadowCameraNear=Z.camera.near,j.shadowCameraFar=Z.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=Q,i.pointShadowMatrix[m]=P.shadow.matrix,b++}i.point[m]=z,m++}else if(P.isHemisphereLight){let z=t.get(P);z.skyColor.copy(P.color).multiplyScalar(V),z.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[y]=z,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;(L.sunLength!==p||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==x||L.rectAreaLength!==M||L.hemiLength!==y||L.numSunShadows!==f||L.numDirectionalShadows!==w||L.numPointShadows!==b||L.numSpotShadows!==_||L.numSpotMaps!==T||L.numLightProbes!==C)&&(i.sun.length=p,i.directional.length=g,i.spot.length=x,i.rectArea.length=M,i.point.length=m,i.hemi.length=y,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+T-I,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=C,L.sunLength=p,L.directionalLength=g,L.pointLength=m,L.spotLength=x,L.rectAreaLength=M,L.hemiLength=y,L.numSunShadows=f,L.numDirectionalShadows=w,L.numPointShadows=b,L.numSpotShadows=_,L.numSpotMaps=T,L.numLightProbes=C,i.version=Vx++)}function c(l,h){let u=0,d=0,p=0,f=0,v=0,g=0,m=h.matrixWorldInverse;for(let x=0,M=l.length;x<M;x++){let y=l[x];if(y.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(m),d++}else if(y.isSpotLight){let w=i.spot[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let w=i.point[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function xd(s){let t=new Xx(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function c(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function qx(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new xd(s),t.set(n,[o])):r>=a.length?(o=new xd(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Yx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$x=`uniform sampler2D shadow_pass;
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
}`,Zx=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Jx=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],vd=new oe,Pr=new O,zc=new O;function Kx(s,t,e){let i=new gn,n=new Vt,r=new Vt,a=new de,o=new Na,c=new Fa,l={},h=e.maxTextureSize,u={[Sn]:$e,[$e]:Sn,[ni]:ni},d=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:Yx,fragmentShader:$x}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new ce;f.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Jt(f,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kn;let m=this.type;this.render=function(b,_,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===cu&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=kn);let I=s.getRenderTarget(),C=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),D=s.state;D.setBlending(zn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=m!==this.type;F&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(U=>U.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,U=b.length;P<U;P++){let V=b[P],G=V.shadow;if(G===void 0){Ft("WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let Q=G.getFrameExtents();n.multiply(Q),r.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/Q.x),n.x=r.x*Q.x,G.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/Q.y),n.y=r.y*Q.y,G.mapSize.y=r.y));let z=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=z,G.map===null||F===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ms){if(V.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new li(n.x,n.y,{format:Tn,type:Ci,minFilter:ue,magFilter:ue,generateMipmaps:!1}),G.map.texture.name=V.name+".shadowMap",G.map.depthTexture=new en(n.x,n.y,_i),G.map.depthTexture.name=V.name+".shadowMapDepth",G.map.depthTexture.format=Ji,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ge,G.map.depthTexture.magFilter=Ge}else V.isPointLight?(G.map=new Lr(n.x),G.map.depthTexture=new sr(n.x,Ri)):(G.map=new li(n.x,n.y),G.map.depthTexture=new en(n.x,n.y,Ri)),G.map.depthTexture.name=V.name+".shadowMap",G.map.depthTexture.format=Ji,this.type===kn?(G.map.depthTexture.compareFunction=z?wc:Tc,G.map.depthTexture.minFilter=ue,G.map.depthTexture.magFilter=ue):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ge,G.map.depthTexture.magFilter=Ge);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);let Z=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();V.isPointLight!==!0&&G.updateMatrices(V,T);let j=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:T.layers;for(let ht=0;ht<Z;ht++){let Et=G.getCamera(ht);if(V.isPointLight){let J=G.camera,k=G.matrix,vt=V.distance||J.far;vt!==J.far&&(J.far=vt,J.updateProjectionMatrix()),Pr.setFromMatrixPosition(V.matrixWorld),J.position.copy(Pr),zc.copy(J.position),zc.add(Zx[ht]),J.up.copy(Jx[ht]),J.lookAt(zc),J.updateMatrixWorld(),k.makeTranslation(-Pr.x,-Pr.y,-Pr.z),vd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(vd,J.coordinateSystem,J.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,ht),s.clear();else{ht===0&&(s.setRenderTarget(G.map),s.clear());let J=G.getViewport(ht);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),D.viewport(a)}i=G.getFrustum(ht),y(_,T,Et,V,j,this.type)}G.isPointLightShadow!==!0&&this.type===Ms&&x(G,T),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(I,C,L)};function x(b,_){let T=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new li(n.x,n.y,{format:Tn,type:Ci}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(_,null,T,d,v,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(_,null,T,p,v,null)}function M(b,_,T,I){let C=null,L=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)C=L;else if(C=T.isPointLight===!0?c:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=C.uuid,F=_.uuid,P=l[D];P===void 0&&(P={},l[D]=P);let U=P[F];U===void 0&&(U=C.clone(),P[F]=U,_.addEventListener("dispose",w)),C=U}if(C.visible=_.visible,C.wireframe=_.wireframe,I===Ms?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:u[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let D=s.properties.get(C);D.light=T}return C}function y(b,_,T,I,C,L){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===Ms)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let P=t.update(b),U=b.material;if(Array.isArray(U)){let V=P.groups;for(let G=0,Q=V.length;G<Q;G++){let z=V[G],Z=U[z.materialIndex];if(Z&&Z.visible){let j=M(b,Z,I,L);b.onBeforeShadow(s,b,_,T,P,j,z),s.renderBufferDirect(T,null,P,j,b,z),b.onAfterShadow(s,b,_,T,P,j,z)}}}else if(U.visible){let V=M(b,U,I,L);b.onBeforeShadow(s,b,_,T,P,V,null),s.renderBufferDirect(T,null,P,V,b,null),b.onAfterShadow(s,b,_,T,P,V,null)}}let F=b.children;for(let P=0,U=F.length;P<U;P++)y(F[P],_,T,I,C,L)}function w(b){b.target.removeEventListener("dispose",w);for(let T in l){let I=l[T],C=b.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function jx(s,t){function e(){let A=!1,H=new de,q=null,ot=new de(0,0,0,0);return{setMask:function(rt){q!==rt&&!A&&(s.colorMask(rt,rt,rt,rt),q=rt)},setLocked:function(rt){A=rt},setClear:function(rt,ut,At,bt,st){st===!0&&(rt*=bt,ut*=bt,At*=bt),H.set(rt,ut,At,bt),ot.equals(H)===!1&&(s.clearColor(rt,ut,At,bt),ot.copy(H))},reset:function(){A=!1,q=null,ot.set(-1,0,0,0)}}}function i(){let A=!1,H=!1,q=null,ot=null,rt=null;return{setReversed:function(ut){if(H!==ut){let At=t.get("EXT_clip_control");ut?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),H=ut;let bt=rt;rt=null,this.setClear(bt)}},getReversed:function(){return H},setTest:function(ut){ut?lt(s.DEPTH_TEST):et(s.DEPTH_TEST)},setMask:function(ut){q!==ut&&!A&&(s.depthMask(ut),q=ut)},setFunc:function(ut){if(H&&(ut=Vu[ut]),ot!==ut){switch(ut){case ga:s.depthFunc(s.NEVER);break;case xa:s.depthFunc(s.ALWAYS);break;case va:s.depthFunc(s.LESS);break;case us:s.depthFunc(s.LEQUAL);break;case _a:s.depthFunc(s.EQUAL);break;case ya:s.depthFunc(s.GEQUAL);break;case Ma:s.depthFunc(s.GREATER);break;case Sa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ot=ut}},setLocked:function(ut){A=ut},setClear:function(ut){rt!==ut&&(rt=ut,H&&(ut=1-ut),s.clearDepth(ut))},reset:function(){A=!1,q=null,ot=null,rt=null,H=!1}}}function n(){let A=!1,H=null,q=null,ot=null,rt=null,ut=null,At=null,bt=null,st=null;return{setTest:function(St){A||(St?lt(s.STENCIL_TEST):et(s.STENCIL_TEST))},setMask:function(St){H!==St&&!A&&(s.stencilMask(St),H=St)},setFunc:function(St,Ot,mt){(q!==St||ot!==Ot||rt!==mt)&&(s.stencilFunc(St,Ot,mt),q=St,ot=Ot,rt=mt)},setOp:function(St,Ot,mt){(ut!==St||At!==Ot||bt!==mt)&&(s.stencilOp(St,Ot,mt),ut=St,At=Ot,bt=mt)},setLocked:function(St){A=St},setClear:function(St){st!==St&&(s.clearStencil(St),st=St)},reset:function(){A=!1,H=null,q=null,ot=null,rt=null,ut=null,At=null,bt=null,st=null}}}let r=new e,a=new i,o=new n,c={},l=new WeakMap,h={},u={},d={},p=new WeakMap,f=[],v=null,g=!1,m=null,x=null,M=null,y=null,w=null,b=null,_=null,T=new Ut(0,0,0),I=0,C=!1,L=null,D=null,F=null,P=null,U=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(z)[1]),G=Q>=1):z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),G=Q>=2);let Z=null,j={},ht=s.getParameter(s.SCISSOR_BOX),Et=s.getParameter(s.VIEWPORT),J=new de().fromArray(ht),k=new de().fromArray(Et);function vt(A,H,q,ot){let rt=new Uint8Array(4),ut=s.createTexture();s.bindTexture(A,ut),s.texParameteri(A,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(A,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let At=0;At<q;At++)A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY?s.texImage3D(H,0,s.RGBA,1,1,ot,0,s.RGBA,s.UNSIGNED_BYTE,rt):s.texImage2D(H+At,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,rt);return ut}let yt={};yt[s.TEXTURE_2D]=vt(s.TEXTURE_2D,s.TEXTURE_2D,1),yt[s.TEXTURE_CUBE_MAP]=vt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[s.TEXTURE_2D_ARRAY]=vt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),yt[s.TEXTURE_3D]=vt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(s.DEPTH_TEST),a.setFunc(us),ke(!1),Zt(sc),lt(s.CULL_FACE),he(zn);function lt(A){h[A]!==!0&&(s.enable(A),h[A]=!0)}function et(A){h[A]!==!1&&(s.disable(A),h[A]=!1)}function Tt(A,H){return d[A]!==H?(s.bindFramebuffer(A,H),d[A]=H,A===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=H),A===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=H),!0):!1}function Pt(A,H){let q=f,ot=!1;if(A){q=p.get(H),q===void 0&&(q=[],p.set(H,q));let rt=A.textures;if(q.length!==rt.length||q[0]!==s.COLOR_ATTACHMENT0){for(let ut=0,At=rt.length;ut<At;ut++)q[ut]=s.COLOR_ATTACHMENT0+ut;q.length=rt.length,ot=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,ot=!0);ot&&s.drawBuffers(q)}function Kt(A){return v!==A?(s.useProgram(A),v=A,!0):!1}let $t={[Hn]:s.FUNC_ADD,[uu]:s.FUNC_SUBTRACT,[du]:s.FUNC_REVERSE_SUBTRACT};$t[fu]=s.MIN,$t[pu]=s.MAX;let Ht={[mu]:s.ZERO,[gu]:s.ONE,[xu]:s.SRC_COLOR,[lc]:s.SRC_ALPHA,[bu]:s.SRC_ALPHA_SATURATE,[Mu]:s.DST_COLOR,[_u]:s.DST_ALPHA,[vu]:s.ONE_MINUS_SRC_COLOR,[cc]:s.ONE_MINUS_SRC_ALPHA,[Su]:s.ONE_MINUS_DST_COLOR,[yu]:s.ONE_MINUS_DST_ALPHA,[Tu]:s.CONSTANT_COLOR,[wu]:s.ONE_MINUS_CONSTANT_COLOR,[Eu]:s.CONSTANT_ALPHA,[Au]:s.ONE_MINUS_CONSTANT_ALPHA};function he(A,H,q,ot,rt,ut,At,bt,st,St){if(A===zn){g===!0&&(et(s.BLEND),g=!1);return}if(g===!1&&(lt(s.BLEND),g=!0),A!==hu){if(A!==m||St!==C){if((x!==Hn||w!==Hn)&&(s.blendEquation(s.FUNC_ADD),x=Hn,w=Hn),St)switch(A){case Ss:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rc:s.blendFunc(s.ONE,s.ONE);break;case ac:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case oc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Bt("WebGLState: Invalid blending: ",A);break}else switch(A){case Ss:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ac:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oc:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",A);break}M=null,y=null,b=null,_=null,T.set(0,0,0),I=0,m=A,C=St}return}rt=rt||H,ut=ut||q,At=At||ot,(H!==x||rt!==w)&&(s.blendEquationSeparate($t[H],$t[rt]),x=H,w=rt),(q!==M||ot!==y||ut!==b||At!==_)&&(s.blendFuncSeparate(Ht[q],Ht[ot],Ht[ut],Ht[At]),M=q,y=ot,b=ut,_=At),(bt.equals(T)===!1||st!==I)&&(s.blendColor(bt.r,bt.g,bt.b,st),T.copy(bt),I=st),m=A,C=!1}function me(A,H){A.side===ni?et(s.CULL_FACE):lt(s.CULL_FACE);let q=A.side===$e;H&&(q=!q),ke(q),A.blending===Ss&&A.transparent===!1?he(zn):he(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);let ot=A.stencilWrite;o.setTest(ot),ot&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),Se(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):et(s.SAMPLE_ALPHA_TO_COVERAGE)}function ke(A){L!==A&&(A?s.frontFace(s.CW):s.frontFace(s.CCW),L=A)}function Zt(A){A!==ou?(lt(s.CULL_FACE),A!==D&&(A===sc?s.cullFace(s.BACK):A===lu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):et(s.CULL_FACE),D=A}function Ae(A){A!==F&&(G&&s.lineWidth(A),F=A)}function Se(A,H,q){A?(lt(s.POLYGON_OFFSET_FILL),(P!==H||U!==q)&&(P=H,U=q,a.getReversed()&&(H=-H,q=-q),s.polygonOffset(H,q))):et(s.POLYGON_OFFSET_FILL)}function Ze(A){A?lt(s.SCISSOR_TEST):et(s.SCISSOR_TEST)}function Je(A){A===void 0&&(A=s.TEXTURE0+V-1),Z!==A&&(s.activeTexture(A),Z=A)}function ge(A,H,q){q===void 0&&(Z===null?q=s.TEXTURE0+V-1:q=Z);let ot=j[q];ot===void 0&&(ot={type:void 0,texture:void 0},j[q]=ot),(ot.type!==A||ot.texture!==H)&&(Z!==q&&(s.activeTexture(q),Z=q),s.bindTexture(A,H||yt[A]),ot.type=A,ot.texture=H)}function B(){let A=j[Z];A!==void 0&&A.type!==void 0&&(s.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function be(){try{s.compressedTexImage2D(...arguments)}catch(A){Bt("WebGLState:",A)}}function qt(){try{s.compressedTexImage3D(...arguments)}catch(A){Bt("WebGLState:",A)}}function le(){try{s.texSubImage2D(...arguments)}catch(A){Bt("WebGLState:",A)}}function pt(){try{s.texSubImage3D(...arguments)}catch(A){Bt("WebGLState:",A)}}function _e(){try{s.compressedTexSubImage2D(...arguments)}catch(A){Bt("WebGLState:",A)}}function Dt(){try{s.compressedTexSubImage3D(...arguments)}catch(A){Bt("WebGLState:",A)}}function Nt(){try{s.texStorage2D(...arguments)}catch(A){Bt("WebGLState:",A)}}function R(){try{s.texStorage3D(...arguments)}catch(A){Bt("WebGLState:",A)}}function S(){try{s.texImage2D(...arguments)}catch(A){Bt("WebGLState:",A)}}function W(){try{s.texImage3D(...arguments)}catch(A){Bt("WebGLState:",A)}}function at(A){return u[A]!==void 0?u[A]:s.getParameter(A)}function it(A,H){u[A]!==H&&(s.pixelStorei(A,H),u[A]=H)}function dt(A){J.equals(A)===!1&&(s.scissor(A.x,A.y,A.z,A.w),J.copy(A))}function ft(A){k.equals(A)===!1&&(s.viewport(A.x,A.y,A.z,A.w),k.copy(A))}function tt(A,H){let q=l.get(H);q===void 0&&(q=new WeakMap,l.set(H,q));let ot=q.get(A);ot===void 0&&(ot=s.getUniformBlockIndex(H,A.name),s.uniformBlockBinding(H,ot,ot),q.set(A,ot))}function X(A,H,q){let rt=l.get(H).get(A);c[rt]!==q&&(s.bindBufferBase(s.UNIFORM_BUFFER,rt,q),c[rt]=q)}function nt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,j={},d={},c={},p=new WeakMap,f=[],v=null,g=!1,m=null,x=null,M=null,y=null,w=null,b=null,_=null,T=new Ut(0,0,0),I=0,C=!1,L=null,D=null,F=null,P=null,U=null,J.set(0,0,s.canvas.width,s.canvas.height),k.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:et,bindFramebuffer:Tt,drawBuffers:Pt,useProgram:Kt,setBlending:he,setMaterial:me,setFlipSided:ke,setCullFace:Zt,setLineWidth:Ae,setPolygonOffset:Se,setScissorTest:Ze,activeTexture:Je,bindTexture:ge,unbindTexture:B,compressedTexImage2D:be,compressedTexImage3D:qt,texImage2D:S,texImage3D:W,pixelStorei:it,getParameter:at,updateUBOMapping:tt,uniformBlockBinding:X,texStorage2D:Nt,texStorage3D:R,texSubImage2D:le,texSubImage3D:pt,compressedTexSubImage2D:_e,compressedTexSubImage3D:Dt,scissor:dt,viewport:ft,reset:nt}}function Qx(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Vt,h=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,v=new FinalizationRegistry(R=>f.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return g?new OffscreenCanvas(R,S):fs("canvas")}function x(R,S,W){let at=1,it=Nt(R);if((it.width>W||it.height>W)&&(at=W/Math.max(it.width,it.height)),at<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let dt=Math.floor(at*it.width),ft=Math.floor(at*it.height);d===void 0&&(d=m(dt,ft));let tt=S?m(dt,ft):d;return tt.width=dt,tt.height=ft,tt.getContext("2d").drawImage(R,0,0,dt,ft),Ft("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+dt+"x"+ft+")."),tt}else return"data"in R&&Ft("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function M(R){return R.generateMipmaps}function y(R){s.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(R,S,W,at,it,dt=!1){if(R!==null){if(s[R]!==void 0)return s[R];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ft;at&&(ft=t.get("EXT_texture_norm16"),ft||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=S;if(S===s.RED&&(W===s.FLOAT&&(tt=s.R32F),W===s.HALF_FLOAT&&(tt=s.R16F),W===s.UNSIGNED_BYTE&&(tt=s.R8),W===s.UNSIGNED_SHORT&&ft&&(tt=ft.R16_EXT),W===s.SHORT&&ft&&(tt=ft.R16_SNORM_EXT)),S===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(tt=s.R8UI),W===s.UNSIGNED_SHORT&&(tt=s.R16UI),W===s.UNSIGNED_INT&&(tt=s.R32UI),W===s.BYTE&&(tt=s.R8I),W===s.SHORT&&(tt=s.R16I),W===s.INT&&(tt=s.R32I)),S===s.RG&&(W===s.FLOAT&&(tt=s.RG32F),W===s.HALF_FLOAT&&(tt=s.RG16F),W===s.UNSIGNED_BYTE&&(tt=s.RG8),W===s.UNSIGNED_SHORT&&ft&&(tt=ft.RG16_EXT),W===s.SHORT&&ft&&(tt=ft.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(tt=s.RG8UI),W===s.UNSIGNED_SHORT&&(tt=s.RG16UI),W===s.UNSIGNED_INT&&(tt=s.RG32UI),W===s.BYTE&&(tt=s.RG8I),W===s.SHORT&&(tt=s.RG16I),W===s.INT&&(tt=s.RG32I)),S===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(tt=s.RGB8UI),W===s.UNSIGNED_SHORT&&(tt=s.RGB16UI),W===s.UNSIGNED_INT&&(tt=s.RGB32UI),W===s.BYTE&&(tt=s.RGB8I),W===s.SHORT&&(tt=s.RGB16I),W===s.INT&&(tt=s.RGB32I)),S===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(tt=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(tt=s.RGBA16UI),W===s.UNSIGNED_INT&&(tt=s.RGBA32UI),W===s.BYTE&&(tt=s.RGBA8I),W===s.SHORT&&(tt=s.RGBA16I),W===s.INT&&(tt=s.RGBA32I)),S===s.RGB&&(W===s.UNSIGNED_SHORT&&ft&&(tt=ft.RGB16_EXT),W===s.SHORT&&ft&&(tt=ft.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(tt=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(tt=s.R11F_G11F_B10F)),S===s.RGBA){let X=dt?$s:te.getTransfer(it);W===s.FLOAT&&(tt=s.RGBA32F),W===s.HALF_FLOAT&&(tt=s.RGBA16F),W===s.UNSIGNED_BYTE&&(tt=X===ae?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&ft&&(tt=ft.RGBA16_EXT),W===s.SHORT&&ft&&(tt=ft.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(tt=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(tt=s.RGB5_A1)}return(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(R,S){let W;return R?S===null||S===Ri||S===Vn?W=s.DEPTH24_STENCIL8:S===_i?W=s.DEPTH32F_STENCIL8:S===Ts&&(W=s.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ri||S===Vn?W=s.DEPTH_COMPONENT24:S===_i?W=s.DEPTH_COMPONENT32F:S===Ts&&(W=s.DEPTH_COMPONENT16),W}function T(R,S){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ge&&R.minFilter!==ue?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function I(R){let S=new WeakRef(R);i.get(R).__ref=S,f.add(S),v.register(R,S,S)}function C(R){let S=i.get(R).__ref;S!==void 0&&(f.delete(S),v.unregister(S))}function L(R){F(R.target)}function D(R){P(R.target)}function F(R){R.removeEventListener("dispose",L),C(R),V(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function P(R){R.removeEventListener("dispose",D),C(R),Q(R)}function U(){for(let R of f){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?P(S):F(S))}f.clear(),u.clear()}function V(R){let S=i.get(R);if(S.__webglInit===void 0)return;let W=R.source,at=p.get(W);if(at){let it=at[S.__cacheKey];it.usedTimes--,it.usedTimes===0&&G(R),Object.keys(at).length===0&&p.delete(W)}i.remove(R)}function G(R){let S=i.get(R);s.deleteTexture(S.__webglTexture);let W=R.source,at=p.get(W);delete at[S.__cacheKey],a.memory.textures--}function Q(R){let S=i.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&F(W),R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(S.__webglFramebuffer[it]))for(let dt=0;dt<S.__webglFramebuffer[it].length;dt++)s.deleteFramebuffer(S.__webglFramebuffer[it][dt]);else s.deleteFramebuffer(S.__webglFramebuffer[it]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[it])}else{if(Array.isArray(S.__webglFramebuffer))for(let it=0;it<S.__webglFramebuffer.length;it++)s.deleteFramebuffer(S.__webglFramebuffer[it]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let it=0;it<S.__webglColorRenderbuffer.length;it++)S.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[it]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let at=R.textures;for(let it=0,dt=at.length;it<dt;it++){let ft=i.get(at[it]);ft.__webglTexture&&(s.deleteTexture(ft.__webglTexture),a.memory.textures--),i.remove(at[it])}i.remove(R)}let z=0;function Z(){z=0}function j(){return z}function ht(R){z=R}function Et(){let R=z;return R>=n.maxTextures&&Ft("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),z+=1,R}function J(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function k(R,S){let W=i.get(R);if(R.isVideoTexture&&_e(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let at=R.image;if(at===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{me(W,R,S);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+S)}function vt(R,S){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){me(W,R,S);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+S)}function yt(R,S){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){me(W,R,S);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+S)}function lt(R,S){let W=i.get(R);if(R.version>0&&W.__version!==R.version){ke(W,R,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+S)}let et={[fn]:s.REPEAT,[oi]:s.CLAMP_TO_EDGE,[ba]:s.MIRRORED_REPEAT},Tt={[Ge]:s.NEAREST,[Pu]:s.NEAREST_MIPMAP_NEAREST,[Sr]:s.NEAREST_MIPMAP_LINEAR,[ue]:s.LINEAR,[Ka]:s.LINEAR_MIPMAP_NEAREST,[Ve]:s.LINEAR_MIPMAP_LINEAR},Pt={[Nu]:s.NEVER,[Ec]:s.ALWAYS,[Fu]:s.LESS,[Tc]:s.LEQUAL,[Uu]:s.EQUAL,[wc]:s.GEQUAL,[Ou]:s.GREATER,[Bu]:s.NOTEQUAL};function Kt(R,S){if(S.type===_i&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ue||S.magFilter===Ka||S.magFilter===Sr||S.magFilter===Ve||S.minFilter===ue||S.minFilter===Ka||S.minFilter===Sr||S.minFilter===Ve)&&Ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,et[S.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,et[S.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,et[S.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Tt[S.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Tt[S.minFilter]),S.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Pt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ge||S.minFilter!==Sr&&S.minFilter!==Ve||S.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function $t(R,S){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",L),I(S));let at=S.source,it=p.get(at);it===void 0&&(it={},p.set(at,it));let dt=J(S);if(dt!==R.__cacheKey){it[dt]===void 0&&(it[dt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),it[dt].usedTimes++;let ft=it[R.__cacheKey];ft!==void 0&&(it[R.__cacheKey].usedTimes--,ft.usedTimes===0&&G(S)),R.__cacheKey=dt,R.__webglTexture=it[dt].texture}return W}function Ht(R,S,W){return Math.floor(Math.floor(R/W)/S)}function he(R,S,W,at){let dt=R.updateRanges;if(dt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,W,at,S.data);else{dt.sort((A,H)=>A.start-H.start);let ft=0;for(let A=1;A<dt.length;A++){let H=dt[ft],q=dt[A],ot=H.start+H.count,rt=Ht(q.start,S.width,4),ut=Ht(H.start,S.width,4);q.start<=ot+1&&rt===ut&&Ht(q.start+q.count-1,S.width,4)===rt?H.count=Math.max(H.count,q.start+q.count-H.start):(++ft,dt[ft]=q)}dt.length=ft+1;let tt=e.getParameter(s.UNPACK_ROW_LENGTH),X=e.getParameter(s.UNPACK_SKIP_PIXELS),nt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let A=0,H=dt.length;A<H;A++){let q=dt[A],ot=Math.floor(q.start/4),rt=Math.ceil(q.count/4),ut=ot%S.width,At=Math.floor(ot/S.width),bt=rt,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,At),e.texSubImage2D(s.TEXTURE_2D,0,ut,At,bt,st,W,at,S.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,tt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,X),e.pixelStorei(s.UNPACK_SKIP_ROWS,nt)}}function me(R,S,W){let at=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(at=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(at=s.TEXTURE_3D);let it=$t(R,S),dt=S.source;e.bindTexture(at,R.__webglTexture,s.TEXTURE0+W);let ft=i.get(dt);if(dt.version!==ft.__version||it===!0){if(e.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let st=te.getPrimaries(te.workingColorSpace),St=S.colorSpace===rn?null:te.getPrimaries(S.colorSpace),Ot=S.colorSpace===rn||st===St?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let X=x(S.image,!1,n.maxTextureSize);X=Dt(S,X);let nt=r.convert(S.format,S.colorSpace),A=r.convert(S.type),H=b(S.internalFormat,nt,A,S.normalized,S.colorSpace,S.isVideoTexture);Kt(at,S);let q,ot=S.mipmaps,rt=S.isVideoTexture!==!0,ut=ft.__version===void 0||it===!0,At=dt.dataReady,bt=T(S,X);if(S.isDepthTexture)H=_(S.format===sn,S.type),ut&&(rt?e.texStorage2D(s.TEXTURE_2D,1,H,X.width,X.height):e.texImage2D(s.TEXTURE_2D,0,H,X.width,X.height,0,nt,A,null));else if(S.isDataTexture)if(ot.length>0){rt&&ut&&e.texStorage2D(s.TEXTURE_2D,bt,H,ot[0].width,ot[0].height);for(let st=0,St=ot.length;st<St;st++)q=ot[st],rt?At&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,q.width,q.height,nt,A,q.data):e.texImage2D(s.TEXTURE_2D,st,H,q.width,q.height,0,nt,A,q.data);S.generateMipmaps=!1}else rt?(ut&&e.texStorage2D(s.TEXTURE_2D,bt,H,X.width,X.height),At&&he(S,X,nt,A)):e.texImage2D(s.TEXTURE_2D,0,H,X.width,X.height,0,nt,A,X.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){rt&&ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,bt,H,ot[0].width,ot[0].height,X.depth);for(let st=0,St=ot.length;st<St;st++)if(q=ot[st],S.format!==Fe)if(nt!==null)if(rt){if(At)if(S.layerUpdates.size>0){let Ot=Dc(q.width,q.height,S.format,S.type);for(let mt of S.layerUpdates){let ee=q.data.subarray(mt*Ot/q.data.BYTES_PER_ELEMENT,(mt+1)*Ot/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,mt,q.width,q.height,1,nt,ee)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,X.depth,nt,q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,H,q.width,q.height,X.depth,0,q.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?At&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,X.depth,nt,A,q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,H,q.width,q.height,X.depth,0,nt,A,q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{rt&&ut&&e.texStorage2D(s.TEXTURE_2D,bt,H,ot[0].width,ot[0].height);for(let st=0,St=ot.length;st<St;st++)q=ot[st],S.format!==Fe?nt!==null?rt?At&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,q.width,q.height,nt,q.data):e.compressedTexImage2D(s.TEXTURE_2D,st,H,q.width,q.height,0,q.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?At&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,q.width,q.height,nt,A,q.data):e.texImage2D(s.TEXTURE_2D,st,H,q.width,q.height,0,nt,A,q.data)}else if(S.isDataArrayTexture)if(rt){if(ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,bt,H,X.width,X.height,X.depth),At)if(S.layerUpdates.size>0){let st=Dc(X.width,X.height,S.format,S.type);for(let St of S.layerUpdates){let Ot=X.data.subarray(St*st/X.data.BYTES_PER_ELEMENT,(St+1)*st/X.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,St,X.width,X.height,1,nt,A,Ot)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,nt,A,X.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,H,X.width,X.height,X.depth,0,nt,A,X.data);else if(S.isData3DTexture)rt?(ut&&e.texStorage3D(s.TEXTURE_3D,bt,H,X.width,X.height,X.depth),At&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,nt,A,X.data)):e.texImage3D(s.TEXTURE_3D,0,H,X.width,X.height,X.depth,0,nt,A,X.data);else if(S.isFramebufferTexture){if(ut)if(rt)e.texStorage2D(s.TEXTURE_2D,bt,H,X.width,X.height);else{let st=X.width,St=X.height;for(let Ot=0;Ot<bt;Ot++)e.texImage2D(s.TEXTURE_2D,Ot,H,st,St,0,nt,A,null),st>>=1,St>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in s){let st=s.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),X.parentNode!==st){st.appendChild(X),u.add(S),st.onpaint=St=>{let Ot=St.changedElements;for(let mt of u)Ot.includes(mt.image)&&(mt.needsUpdate=!0)},st.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,X);else{let Ot=s.RGBA,mt=s.RGBA,ee=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ot,mt,ee,X)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ot.length>0){if(rt&&ut){let st=Nt(ot[0]);e.texStorage2D(s.TEXTURE_2D,bt,H,st.width,st.height)}for(let st=0,St=ot.length;st<St;st++)q=ot[st],rt?At&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,nt,A,q):e.texImage2D(s.TEXTURE_2D,st,H,nt,A,q);S.generateMipmaps=!1}else if(rt){if(ut){let st=Nt(X);e.texStorage2D(s.TEXTURE_2D,bt,H,st.width,st.height)}At&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,nt,A,X)}else e.texImage2D(s.TEXTURE_2D,0,H,nt,A,X);M(S)&&S.mipmapsAutoUpdate===!0&&y(at),ft.__version=dt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ke(R,S,W){if(S.image.length!==6)return;let at=$t(R,S),it=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+W);let dt=i.get(it);if(it.version!==dt.__version||at===!0){e.activeTexture(s.TEXTURE0+W);let ft=te.getPrimaries(te.workingColorSpace),tt=S.colorSpace===rn?null:te.getPrimaries(S.colorSpace),X=S.colorSpace===rn||ft===tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let nt=S.isCompressedTexture||S.image[0].isCompressedTexture,A=S.image[0]&&S.image[0].isDataTexture,H=[];for(let mt=0;mt<6;mt++)!nt&&!A?H[mt]=x(S.image[mt],!0,n.maxCubemapSize):H[mt]=A?S.image[mt].image:S.image[mt],H[mt]=Dt(S,H[mt]);let q=H[0],ot=r.convert(S.format,S.colorSpace),rt=r.convert(S.type),ut=b(S.internalFormat,ot,rt,S.normalized,S.colorSpace),At=S.isVideoTexture!==!0,bt=dt.__version===void 0||at===!0,st=it.dataReady,St=T(S,q);Kt(s.TEXTURE_CUBE_MAP,S);let Ot;if(S.isDepthTexture){if(ut=_(S.format===sn,S.type),bt)if(At)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ut,q.width,q.height);else for(let mt=0;mt<6;mt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ut,q.width,q.height,0,ot,rt,null)}else if(nt){At&&bt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,St,ut,q.width,q.height);for(let mt=0;mt<6;mt++){Ot=H[mt].mipmaps;for(let ee=0;ee<Ot.length;ee++){let Te=Ot[ee];S.format!==Fe?ot!==null?At?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee,0,0,Te.width,Te.height,ot,Te.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee,ut,Te.width,Te.height,0,Te.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee,0,0,Te.width,Te.height,ot,rt,Te.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee,ut,Te.width,Te.height,0,ot,rt,Te.data)}}}else{if(Ot=S.mipmaps,At&&bt){Ot.length>0&&St++;let mt=Nt(H[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,St,ut,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(A){At?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,H[mt].width,H[mt].height,ot,rt,H[mt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ut,H[mt].width,H[mt].height,0,ot,rt,H[mt].data);for(let ee=0;ee<Ot.length;ee++){let hi=Ot[ee].image[mt].image;At?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee+1,0,0,hi.width,hi.height,ot,rt,hi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee+1,ut,hi.width,hi.height,0,ot,rt,hi.data)}}else{At?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,ot,rt,H[mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ut,ot,rt,H[mt]);for(let ee=0;ee<Ot.length;ee++){let Te=Ot[ee];At?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee+1,0,0,ot,rt,Te.image[mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee+1,ut,ot,rt,Te.image[mt])}}}M(S)&&S.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),dt.__version=it.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Zt(R,S,W,at,it,dt){let ft=r.convert(W.format,W.colorSpace),tt=r.convert(W.type),X=b(W.internalFormat,ft,tt,W.normalized,W.colorSpace),nt=i.get(S),A=i.get(W);if(A.__renderTarget=S,!nt.__hasExternalTextures){let H=Math.max(1,S.width>>dt),q=Math.max(1,S.height>>dt);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,dt,X,H,q,S.depth,0,ft,tt,null):e.texImage2D(it,dt,X,H,q,0,ft,tt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),pt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,it,A.__webglTexture,0,le(S)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,at,it,A.__webglTexture,dt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ae(R,S,W){if(s.bindRenderbuffer(s.RENDERBUFFER,R),S.depthBuffer){let at=S.depthTexture,it=at&&at.isDepthTexture?at.type:null,dt=_(S.stencilBuffer,it),ft=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;pt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,le(S),dt,S.width,S.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,le(S),dt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,dt,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,R)}else{let at=S.textures;for(let it=0;it<at.length;it++){let dt=at[it],ft=r.convert(dt.format,dt.colorSpace),tt=r.convert(dt.type),X=b(dt.internalFormat,ft,tt,dt.normalized,dt.colorSpace);pt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,le(S),X,S.width,S.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,le(S),X,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,X,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Se(R,S,W){let at=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(S.depthTexture);it.__renderTarget=S;let dt=at?S.depthTexture.image[0]:S.depthTexture.image;(!it.__webglTexture||dt.width!==S.width||dt.height!==S.height)&&(dt.width=S.width,dt.height=S.height,S.depthTexture.needsUpdate=!0),at?lt(S.depthTexture,0):k(S.depthTexture,0);let ft=it.__webglTexture,tt=le(S),X=at?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,nt=S.depthTexture.format===sn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ji)pt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,X,ft,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,nt,X,ft,0);else if(S.depthTexture.format===sn)pt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,X,ft,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,nt,X,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(R){let S=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let at=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),at){let it=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,at.removeEventListener("dispose",it)};at.addEventListener("dispose",it),S.__depthDisposeCallback=it}S.__boundDepthTexture=at}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let at=0;at<6;at++)Se(S.__webglFramebuffer[at],R,at);else R.texture.mipmaps.length>0?Se(S.__webglFramebuffer[0],R,0):Se(S.__webglFramebuffer,R,0);else if(W){S.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[at]),S.__webglDepthbuffer[at]===void 0)S.__webglDepthbuffer[at]=s.createRenderbuffer(),Ae(S.__webglDepthbuffer[at],R,!1);else{let it=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer[at];s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,dt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),Ae(S.__webglDepthbuffer,R,!1);else{let it=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Je(R,S,W){let at=i.get(R);S!==void 0&&Zt(at.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&Ze(R)}function ge(R){let S=R.texture,W=i.get(R),at=i.get(S);R.addEventListener("dispose",D),I(R);let it=R.textures,dt=R.isWebGLCubeRenderTarget===!0,ft=it.length>1;if(ft||(at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture()),at.__version=S.version,a.memory.textures++),dt){W.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(S.mipmaps.length>0){W.__webglFramebuffer[tt]=[];for(let X=0;X<S.mipmaps.length;X++)W.__webglFramebuffer[tt][X]=s.createFramebuffer()}else W.__webglFramebuffer[tt]=s.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let tt=0;tt<S.mipmaps.length;tt++)W.__webglFramebuffer[tt]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(ft)for(let tt=0,X=it.length;tt<X;tt++){let nt=i.get(it[tt]);nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&pt(R)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let tt=0;tt<it.length;tt++){let X=it[tt];W.__webglColorRenderbuffer[tt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[tt]);let nt=r.convert(X.format,X.colorSpace),A=r.convert(X.type),H=b(X.internalFormat,nt,A,X.normalized,X.colorSpace,R.isXRRenderTarget===!0),q=le(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,H,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.RENDERBUFFER,W.__webglColorRenderbuffer[tt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Ae(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(dt){e.bindTexture(s.TEXTURE_CUBE_MAP,at.__webglTexture),Kt(s.TEXTURE_CUBE_MAP,S);for(let tt=0;tt<6;tt++)if(S.mipmaps.length>0)for(let X=0;X<S.mipmaps.length;X++)Zt(W.__webglFramebuffer[tt][X],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,X);else Zt(W.__webglFramebuffer[tt],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);M(S)?y(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let tt=0,X=it.length;tt<X;tt++){let nt=it[tt],A=i.get(nt),H=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(H=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(H,A.__webglTexture),Kt(H,nt),Zt(W.__webglFramebuffer,R,nt,s.COLOR_ATTACHMENT0+tt,H,0),M(nt)&&y(H)}e.unbindTexture()}else{let tt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,at.__webglTexture),Kt(tt,S),S.mipmaps.length>0)for(let X=0;X<S.mipmaps.length;X++)Zt(W.__webglFramebuffer[X],R,S,s.COLOR_ATTACHMENT0,tt,X);else Zt(W.__webglFramebuffer,R,S,s.COLOR_ATTACHMENT0,tt,0);M(S)?y(tt):S.mipmaps.length>0&&s.texParameteri(tt,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Ze(R)}function B(R){let S=R.textures;for(let W=0,at=S.length;W<at;W++){let it=S[W];if(M(it)&&it.mipmapsAutoUpdate===!0){let dt=w(R),ft=i.get(it).__webglTexture;e.bindTexture(dt,ft),y(dt),e.unbindTexture()}}}let be=[];function qt(R){if(R.samples>0){if(pt(R)===!1){let S=R.textures,W=R.width,at=R.height,it=s.COLOR_BUFFER_BIT,dt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=i.get(R),tt=S.length>1;if(tt)for(let nt=0;nt<S.length;nt++)e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let nt=0;nt<S.length;nt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),tt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ft.__webglColorRenderbuffer[nt]);let A=i.get(S[nt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,A,0)}s.blitFramebuffer(0,0,W,at,0,0,W,at,it,s.NEAREST),c===!0&&(be.length=0,be.push(s.COLOR_ATTACHMENT0+nt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&be.push(dt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,be))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),tt)for(let nt=0;nt<S.length;nt++){e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,ft.__webglColorRenderbuffer[nt]);let A=i.get(S[nt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.TEXTURE_2D,A,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let S=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function le(R){return Math.min(n.maxSamples,R.samples)}function pt(R){let S=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function _e(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Dt(R,S){let W=R.colorSpace,at=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Ys&&W!==rn&&(te.getTransfer(W)===ae?(at!==Fe||it!==De)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",W)),S}function Nt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Et,this.resetTextureUnits=Z,this.getTextureUnits=j,this.setTextureUnits=ht,this.setTexture2D=k,this.setTexture2DArray=vt,this.setTexture3D=yt,this.setTextureCube=lt,this.rebindTextures=Je,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=Zt,this.useMultisampledRTT=pt,this.dispose=U}function tv(s,t){function e(i,n=rn){let r,a=te.getTransfer(n);if(i===De)return s.UNSIGNED_BYTE;if(i===Qa)return s.UNSIGNED_SHORT_4_4_4_4;if(i===to)return s.UNSIGNED_SHORT_5_5_5_1;if(i===yc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Mc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===vc)return s.BYTE;if(i===_c)return s.SHORT;if(i===Ts)return s.UNSIGNED_SHORT;if(i===ja)return s.INT;if(i===Ri)return s.UNSIGNED_INT;if(i===_i)return s.FLOAT;if(i===Ci)return s.HALF_FLOAT;if(i===Sc)return s.ALPHA;if(i===bc)return s.RGB;if(i===Fe)return s.RGBA;if(i===Ji)return s.DEPTH_COMPONENT;if(i===sn)return s.DEPTH_STENCIL;if(i===bn)return s.RED;if(i===eo)return s.RED_INTEGER;if(i===Tn)return s.RG;if(i===io)return s.RG_INTEGER;if(i===no)return s.RGBA_INTEGER;if(i===br||i===Tr||i===wr||i===Er)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===so||i===ro||i===ao||i===oo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===so)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lo||i===co||i===ho||i===uo||i===fo||i===Ar||i===po)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===lo||i===co)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ho)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===uo)return r.COMPRESSED_R11_EAC;if(i===fo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ar)return r.COMPRESSED_RG11_EAC;if(i===po)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===mo||i===go||i===xo||i===vo||i===_o||i===yo||i===Mo||i===So||i===bo||i===To||i===wo||i===Eo||i===Ao||i===Ro)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===mo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===go)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_o)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===So)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===To)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Eo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ao)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ro)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Co||i===Po||i===Io)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Co)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Io)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lo||i===Do||i===Rr||i===No)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Lo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Do)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Rr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===No)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iv=`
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

}`,Yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new rr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ci({vertexShader:ev,fragmentShader:iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$c=class extends Fi{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,f=null,v=typeof XRWebGLBinding<"u",g=new Yc,m={},x=e.getContextAttributes(),M=null,y=null,w=[],b=[],_=new Vt,T=null,I=null,C=new qe;C.viewport=new de;let L=new qe;L.viewport=new de;let D=[C,L],F=new Ya,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let k=w[J];return k===void 0&&(k=new gs,w[J]=k),k.getTargetRaySpace()},this.getControllerGrip=function(J){let k=w[J];return k===void 0&&(k=new gs,w[J]=k),k.getGripSpace()},this.getHand=function(J){let k=w[J];return k===void 0&&(k=new gs,w[J]=k),k.getHandSpace()};function V(J){let k=b.indexOf(J.inputSource);if(k===-1)return;let vt=w[k];vt!==void 0&&(vt.update(J.inputSource,J.frame,l||a),vt.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){n.removeEventListener("select",V),n.removeEventListener("selectstart",V),n.removeEventListener("selectend",V),n.removeEventListener("squeeze",V),n.removeEventListener("squeezestart",V),n.removeEventListener("squeezeend",V),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",Q);for(let J=0;J<w.length;J++){let k=b[J];k!==null&&(b[J]=null,w[J].disconnect(k))}P=null,U=null,g.reset();for(let J in m)delete m[J];if(t.setRenderTarget(M),p=null,d=null,u=null,n=null,y=null,Et.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",V),n.addEventListener("selectstart",V),n.addEventListener("selectend",V),n.addEventListener("squeeze",V),n.addEventListener("squeezestart",V),n.addEventListener("squeezeend",V),n.addEventListener("end",G),n.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,yt=null,lt=null;x.depth&&(lt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=x.stencil?sn:Ji,yt=x.stencil?Vn:Ri);let et={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(et),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new li(d.textureWidth,d.textureHeight,{format:Fe,type:De,depthTexture:new en(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let vt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,e,vt),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new li(p.framebufferWidth,p.framebufferHeight,{format:Fe,type:De,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),Et.setContext(n),Et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(J){for(let k=0;k<J.removed.length;k++){let vt=J.removed[k],yt=b.indexOf(vt);yt>=0&&(b[yt]=null,w[yt].disconnect(vt))}for(let k=0;k<J.added.length;k++){let vt=J.added[k],yt=b.indexOf(vt);if(yt===-1){for(let et=0;et<w.length;et++)if(et>=b.length){b.push(vt),yt=et;break}else if(b[et]===null){b[et]=vt,yt=et;break}if(yt===-1)break}let lt=w[yt];lt&&lt.connect(vt)}}function z(J,k){k===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(k.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let k=J.near,vt=J.far;g.texture!==null&&(g.depthNear>0&&(k=g.depthNear),g.depthFar>0&&(vt=g.depthFar)),F.near=L.near=C.near=k,F.far=L.far=C.far=vt,(P!==F.near||U!==F.far)&&(n.updateRenderState({depthNear:F.near,depthFar:F.far}),P=F.near,U=F.far),F.layers.mask=J.layers.mask|6,C.layers.mask=F.layers.mask&-5,L.layers.mask=F.layers.mask&-3;let yt=J.parent,lt=F.cameras;z(F,yt);for(let et=0;et<lt.length;et++)z(lt[et],yt);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),Z(J,F,yt)};function Z(J,k,vt){vt===null?J.matrix.copy(k.matrixWorld):(J.matrix.copy(vt.matrixWorld),J.matrix.invert(),J.matrix.multiply(k.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(k.projectionMatrix),J.projectionMatrixInverse.copy(k.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=wa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(J){return m[J]};let j=null;function ht(J,k){if(h=k.getViewerPose(l||a),f=k,h!==null){let vt=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let yt=!1;vt.length!==F.cameras.length&&(F.cameras.length=0,yt=!0);for(let Pt=0;Pt<vt.length;Pt++){let Kt=vt[Pt],$t=null;if(p!==null)$t=p.getViewport(Kt);else{let he=u.getViewSubImage(d,Kt);$t=he.viewport,Pt===0&&(t.setRenderTargetTextures(y,he.colorTexture,he.depthStencilTexture),t.setRenderTarget(y))}let Ht=D[Pt];Ht===void 0&&(Ht=new qe,Ht.layers.enable(Pt),Ht.viewport=new de,D[Pt]=Ht),Ht.matrix.fromArray(Kt.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(Kt.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set($t.x,$t.y,$t.width,$t.height),Pt===0&&(F.matrix.copy(Ht.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),yt===!0&&F.cameras.push(Ht)}let lt=n.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Pt=u.getDepthInformation(vt[0]);Pt&&Pt.isValid&&Pt.texture&&g.init(Pt,n.renderState)}if(lt&&lt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let Pt=0;Pt<vt.length;Pt++){let Kt=vt[Pt].camera;if(Kt){let $t=m[Kt];$t||($t=new rr,m[Kt]=$t);let Ht=u.getCameraImage(Kt);$t.sourceTexture=Ht}}}}for(let vt=0;vt<w.length;vt++){let yt=b[vt],lt=w[vt];yt!==null&&lt!==void 0&&lt.update(yt,k,l||a)}j&&j(J,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),f=null}let Et=new _d;Et.setAnimationLoop(ht),this.setAnimationLoop=function(J){j=J},this.dispose=function(){}}},nv=new oe,Cd=new kt;Cd.set(-1,0,0,0,1,0,0,0,1);function sv(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Pc(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,x,M,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),f(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,x,M):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===$e&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===$e&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),M=x.envMap,y=x.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(nv.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Cd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,x,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$e&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function rv(s,t,e,i){let n={},r={};function a(x,M){let y=M.program;i.uniformBlockBinding(x,y,n[x.id])}function o(x,M){let y=n[x.id];y===void 0&&(f(x),y=c(x),n[x.id]=y,x.addEventListener("dispose",g));let w=M.program;i.updateUBOMapping(x,w);let b=t.render.frame;r[x.id]!==b&&(l(x),r[x.id]=b)}function c(x){let M=s.createBuffer(),y=x.__size,w=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,y,w),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function l(x){let M=n[x.id],y=x.uniforms,w=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,_=y.length;b<_;b++){let T=y[b];if(Array.isArray(T))for(let I=0,C=T.length;I<C;I++)h(T[I],b,I,w);else h(T,b,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,M,y,w){if(d(x,M,y,w)===!0){let b=x.__offset,_=x.value;if(Array.isArray(_)){let T=0;for(let I=0;I<_.length;I++){let C=_[I],L=v(C,!0);u(C,x.__data,T),T+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,x.__data)}}function u(x,M,y){typeof x=="number"||typeof x=="boolean"?M[y]=x:x.isMatrix3?(M[y]=x.elements[0],M[y+1]=x.elements[1],M[y+2]=x.elements[2],M[y+3]=0,M[y+4]=x.elements[3],M[y+5]=x.elements[4],M[y+6]=x.elements[5],M[y+7]=0,M[y+8]=x.elements[6],M[y+9]=x.elements[7],M[y+10]=x.elements[8],M[y+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-y),y):x.toArray(M,y)}function d(x,M,y,w){let b=x.value,_=M+"_"+y;if(Array.isArray(b)){w[_]===void 0&&(w[_]=[]);let T=w[_],I=!1;for(let C=0;C<b.length;C++)p(b[C],T,C)===!0&&(I=!0);return I}return p(b,w,_)}function p(x,M,y){if(M[y]===void 0)return typeof x=="number"||typeof x=="boolean"?M[y]=x:ArrayBuffer.isView(x)?M[y]=x.slice():M[y]=x.clone(),!0;{let w=M[y];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return M[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function f(x){let M=x.uniforms,y=0,w=16;for(let _=0,T=M.length;_<T;_++){let I=Array.isArray(M[_])?M[_]:[M[_]];for(let C=0,L=I.length;C<L;C++){let D=I[C],F=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(M[_])||Array.isArray(D.value),U=y;for(let G=0,Q=F.length;G<Q;G++){let z=F[G],Z=v(z,P),j=y%w,ht=j%Z.boundary,Et=j+ht;y+=ht,Et!==0&&w-Et<Z.storage&&(y+=w-Et),G===0&&(U=y),y+=Z.storage}let V=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new V((y-U)/Float32Array.BYTES_PER_ELEMENT),D.__offset=U}}let b=y%w;return b>0&&(y+=w-b),x.__size=y,x.__cache={},this}function v(x,M){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(x){let M=x.target;M.removeEventListener("dispose",g),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function m(){for(let x in n)s.deleteBuffer(n[x]);n={},r={}}return{bind:a,update:o,dispose:m}}var av=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function ov(){return zi===null&&(zi=new ii(av,16,16,Tn,Ci),zi.name="DFG_LUT",zi.minFilter=ue,zi.magFilter=ue,zi.wrapS=oi,zi.wrapT=oi,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var zo=class{constructor(t={}){let{canvas:e=zu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=De}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let v=p,g=new Set([no,io,eo]),m=new Set([De,Ri,Ts,Vn,Qa,to]),x=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},w=null,b=null,_=[],T=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,D=null,F=null,P=null,U=null;this._outputColorSpace=Xe;let V=0,G=0,Q=null,z=-1,Z=null,j=new de,ht=new de,Et=null,J=new Ut(0),k=0,vt=e.width,yt=e.height,lt=1,et=null,Tt=null,Pt=new de(0,0,vt,yt),Kt=new de(0,0,vt,yt),$t=!1,Ht=new gn,he=new Ca,me=!1,ke=!1,Zt=new oe,Ae=new O,Se=new de,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function ge(){return Q===null?lt:1}let B=i;function be(E,N){return e.getContext(E,N)}let qt,le,pt,_e,Dt,Nt,R,S,W,at,it,dt,ft,tt,X,nt,A,H,q,ot,rt,ut,At;try{let E={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",mt,!1),B===null){let N="webgl2";if(B=be(N,E),B===null)throw be(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}bt()}catch(E){throw e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Bt("WebGLRenderer: "+E.message),E}function bt(){qt=new vg(B),qt.init(),rt=new tv(B,qt),le=new og(B,qt,t,rt),pt=new jx(B,qt),le.reversedDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),F=B.createFramebuffer(),P=B.createFramebuffer(),U=B.createFramebuffer(),_e=new Mg(B),Dt=new Bx,Nt=new Qx(B,qt,pt,Dt,le,rt,_e),R=new xg(C),S=new bp(B),ut=new rg(B,S),W=new _g(B,S,_e,ut),at=new bg(B,W,S,ut,_e),H=new Sg(B,le,Nt),X=new lg(Dt),it=new Ox(C,R,qt,le,ut,X),dt=new sv(C,Dt),ft=new zx,tt=new qx(qt),A=new sg(C,R,pt,at,f,c),nt=new Kx(C,at,le),At=new rv(B,_e,le,pt),q=new ag(B,qt,_e),ot=new yg(B,qt,_e),_e.programs=it.programs,C.capabilities=le,C.extensions=qt,C.properties=Dt,C.renderLists=ft,C.shadowMap=nt,C.state=pt,C.info=_e}v!==De&&(I=new wg(v,e.width,e.height,o,n,r));let st=new $c(C,B);this.xr=st,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=qt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=qt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(E){E!==void 0&&(lt=E,this.setSize(vt,yt,!1))},this.getSize=function(E){return E.set(vt,yt)},this.setSize=function(E,N,K=!0){if(st.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=E,yt=N,e.width=Math.floor(E*lt),e.height=Math.floor(N*lt),K===!0&&(e.style.width=E+"px",e.style.height=N+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(vt*lt,yt*lt).floor()},this.setDrawingBufferSize=function(E,N,K){vt=E,yt=N,lt=K,e.width=Math.floor(E*K),e.height=Math.floor(N*K),this.setViewport(0,0,E,N)},this.setEffects=function(E){if(v===De){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let N=0;N<E.length;N++)if(E[N].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(j)},this.getViewport=function(E){return E.copy(Pt)},this.setViewport=function(E,N,K,Y){E.isVector4?Pt.set(E.x,E.y,E.z,E.w):Pt.set(E,N,K,Y),pt.viewport(j.copy(Pt).multiplyScalar(ge()).round())},this.getScissor=function(E){return E.copy(Kt)},this.setScissor=function(E,N,K,Y){E.isVector4?Kt.set(E.x,E.y,E.z,E.w):Kt.set(E,N,K,Y),pt.scissor(ht.copy(Kt).multiplyScalar(ge()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(E){pt.setScissorTest($t=E)},this.setOpaqueSort=function(E){et=E},this.setTransparentSort=function(E){Tt=E},this.getClearColor=function(E){return E.copy(A.getClearColor())},this.setClearColor=function(){A.setClearColor(...arguments)},this.getClearAlpha=function(){return A.getClearAlpha()},this.setClearAlpha=function(){A.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,K=!0){let Y=0;if(E){let $=!1;if(Q!==null){let xt=Q.texture.format;$=g.has(xt)}if($){let xt=Q.texture.type,wt=m.has(xt),gt=A.getClearColor(),Mt=A.getClearAlpha(),It=gt.r,zt=gt.g,jt=gt.b;wt?(x[0]=It,x[1]=zt,x[2]=jt,x[3]=Mt,B.clearBufferuiv(B.COLOR,0,x)):(M[0]=It,M[1]=zt,M[2]=jt,M[3]=Mt,B.clearBufferiv(B.COLOR,0,M))}else Y|=B.COLOR_BUFFER_BIT}N&&(Y|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(Y|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&B.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),A.dispose(),ft.dispose(),tt.dispose(),Nt.dispose(),Dt.dispose(),R.dispose(),at.dispose(),W.dispose(),ut.dispose(),At.dispose(),it.dispose(),st.dispose(),st.removeEventListener("sessionstart",bl),st.removeEventListener("sessionend",Cn),Pn.stop()};function St(E){E.preventDefault(),Rc("WebGLRenderer: Context Lost."),L=!0}function Ot(){Rc("WebGLRenderer: Context Restored."),L=!1;let E=_e.autoReset,N=nt.enabled,K=nt.autoUpdate,Y=nt.needsUpdate,$=nt.type;bt(),_e.autoReset=E,nt.enabled=N,nt.autoUpdate=K,nt.needsUpdate=Y,nt.type=$}function mt(E){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ee(E){let N=E.target;N.removeEventListener("dispose",ee),Te(N)}function Te(E){hi(E),Dt.remove(E)}function hi(E){let N=Dt.get(E).programs;N!==void 0&&(N.forEach(function(K){it.releaseProgram(K)}),E.isShaderMaterial&&it.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,K,Y,$,xt){N===null&&(N=Ze);let wt=$.isMesh&&$.matrixWorld.determinantAffine()<0,gt=vf(E,N,K,Y,$);pt.setMaterial(Y,wt);let Mt=K.index,It=1;if(Y.wireframe===!0){if(Mt=W.getWireframeAttribute(K),Mt===void 0)return;It=2}let zt=K.drawRange,jt=K.attributes.position,Rt=zt.start*It,Qt=(zt.start+zt.count)*It;xt!==null&&(Rt=Math.max(Rt,xt.start*It),Qt=Math.min(Qt,(xt.start+xt.count)*It)),Mt!==null?(Rt=Math.max(Rt,0),Qt=Math.min(Qt,Mt.count)):jt!=null&&(Rt=Math.max(Rt,0),Qt=Math.min(Qt,jt.count));let Ie=Qt-Rt;if(Ie<0||Ie===1/0)return;ut.setup($,Y,gt,K,Mt);let xe,pe=q;if(Mt!==null&&(xe=S.get(Mt),pe=ot,pe.setIndex(xe)),$.isMesh)Y.wireframe===!0?(pt.setLineWidth(Y.wireframeLinewidth*ge()),pe.setMode(B.LINES)):pe.setMode(B.TRIANGLES);else if($.isLine){let Ke=Y.linewidth;Ke===void 0&&(Ke=1),pt.setLineWidth(Ke*ge()),$.isLineSegments?pe.setMode(B.LINES):$.isLineLoop?pe.setMode(B.LINE_LOOP):pe.setMode(B.LINE_STRIP)}else $.isPoints?pe.setMode(B.POINTS):$.isSprite&&pe.setMode(B.TRIANGLES);if($.isBatchedMesh)if(qt.get("WEBGL_multi_draw"))pe.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ke=$._multiDrawStarts,Ct=$._multiDrawCounts,ai=$._multiDrawCount,re=Mt?S.get(Mt).bytesPerElement:1,In=Dt.get(Y).currentProgram.getUniforms();for(let je=0;je<ai;je++)In.setValue(B,"_gl_DrawID",je),pe.render(Ke[je]/re,Ct[je])}else if($.isInstancedMesh)pe.renderInstances(Rt,Ie,$.count);else if(K.isInstancedBufferGeometry){let Ke=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ct=Math.min(K.instanceCount,Ke);pe.renderInstances(Rt,Ie,Ct)}else pe.render(Rt,Ie)};function Fs(E,N,K,Y){D!==null&&E.isNodeMaterial&&D.setObject(Y,E),me===!0&&X.setState(E,K,!1),E.transparent===!0&&E.side===ni&&E.forceSinglePass===!1?(E.side=$e,E.needsUpdate=!0,Us(E,N,Y),E.side=Sn,E.needsUpdate=!0,Us(E,N,Y),E.side=ni):Us(E,N,Y)}this.compile=function(E,N,K=null){K===null&&(K=E),D!==null&&D.renderStart(E,N,K),b=tt.get(K),b.init(N),T.push(b),K.traverseVisible(function($){$.isLight&&$.layers.test(N.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),E!==K&&E.traverseVisible(function($){$.isLight&&$.layers.test(N.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),ke=this.localClippingEnabled,me=X.init(this.clippingPlanes,ke),me===!0&&X.setGlobalState(this.clippingPlanes,N),D!==null&&nt.render(b.state.shadowsArray,K,N);let Y=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let xt=$.material;if(xt)if(Array.isArray(xt))for(let wt=0;wt<xt.length;wt++){let gt=xt[wt];Fs(gt,K,N,$),Y.add(gt)}else Fs(xt,K,N,$),Y.add(xt)}),b=T.pop(),D!==null&&D.renderEnd(),Y},this.compileAsync=function(E,N,K=null){let Y=this.compile(E,N,K);return new Promise($=>{function xt(){if(Y.forEach(function(wt){let Mt=Dt.get(wt).currentProgram;(Mt===void 0||Mt.isReady())&&Y.delete(wt)}),Y.size===0){$(E);return}setTimeout(xt,10)}qt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Di=null;function kr(E){Di&&Di(E)}function bl(){Pn.stop()}function Cn(){Pn.start()}let Pn=new _d;Pn.setAnimationLoop(kr),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(E){Di=E,st.setAnimationLoop(E),E===null?Pn.stop():Pn.start()},st.addEventListener("sessionstart",bl),st.addEventListener("sessionend",Cn),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(E,N);let K=st.enabled===!0&&st.isPresenting===!0,Y=I!==null&&(Q===null||K)&&I.begin(C,Q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(N),N=st.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,N,Q),b=tt.get(E,T.length),b.init(N),b.state.textureUnits=Nt.getTextureUnits(),T.push(b),Zt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?he.setFromArrayCamera(N):Ht.setFromProjectionMatrix(Zt,xi,N.reversedDepth),ke=this.localClippingEnabled,me=X.init(this.clippingPlanes,ke),w=ft.get(E,_.length),w.init(),_.push(w),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let wt=C.xr.getDepthSensingMesh();wt!==null&&Tl(wt,N,-1/0,C.sortObjects)}Tl(E,N,0,C.sortObjects),w.finish(),D!==null&&D.updateLights(b.state.lightsArray),C.sortObjects===!0&&w.sort(et,Tt),Je=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Je&&A.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),me===!0&&X.beginShadows();let $=b.state.shadowsArray;if(nt.render($,E,N),me===!0&&X.endShadows(),(Y&&I.hasRenderPass())===!1){let wt=w.opaque,gt=w.transmissive;if(b.setupLights(),N.isArrayCamera){let Mt=N.cameras;if(gt.length>0)for(let It=0,zt=Mt.length;It<zt;It++){let jt=Mt[It];Mh(wt,gt,E,jt)}Je&&A.render(E);for(let It=0,zt=Mt.length;It<zt;It++){let jt=Mt[It];yh(w,E,jt,jt.viewport)}}else gt.length>0&&Mh(wt,gt,E,N),Je&&A.render(E),yh(w,E,N)}Q!==null&&G===0&&(Nt.updateMultisampleRenderTarget(Q),Nt.updateRenderTargetMipmap(Q)),Y&&I.end(C),E.isScene===!0&&E.onAfterRender(C,E,N),ut.resetDefaultState(),z=-1,Z=null,T.pop(),T.length>0?(b=T[T.length-1],Nt.setTextureUnits(b.state.textureUnits),me===!0&&X.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,D!==null&&D.renderEnd()};function Tl(E,N,K,Y){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let wt=N.isArrayCamera?he:Ht;if(!E.frustumCulled||E.intersectsFrustum(wt)){Y&&Se.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Zt);let gt=at.update(E),Mt=E.material;Mt.visible&&w.push(E,gt,Mt,K,Se.z,null,N)}}else if(E.isMesh||E.isLine||E.isPoints){let wt=N.isArrayCamera?he:Ht;if(!E.frustumCulled||E.intersectsFrustum(wt)){let gt=at.update(E),Mt=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Se.copy(E.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Se.copy(gt.boundingSphere.center)),Se.applyMatrix4(E.matrixWorld).applyMatrix4(Zt)),Array.isArray(Mt)){let It=gt.groups;for(let zt=0,jt=It.length;zt<jt;zt++){let Rt=It[zt],Qt=Mt[Rt.materialIndex];Qt&&Qt.visible&&w.push(E,gt,Qt,K,Se.z,Rt,N)}}else Mt.visible&&w.push(E,gt,Mt,K,Se.z,null,N)}}}let xt=E.children;for(let wt=0,gt=xt.length;wt<gt;wt++)Tl(xt[wt],N,K,Y)}function yh(E,N,K,Y){let{opaque:$,transmissive:xt,transparent:wt}=E;b.setupLightsView(K),me===!0&&X.setGlobalState(C.clippingPlanes,K),Y&&pt.viewport(j.copy(Y)),$.length>0&&zr($,N,K),xt.length>0&&zr(xt,N,K),wt.length>0&&zr(wt,N,K),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Mh(E,N,K,Y){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Y.id]===void 0){let Rt=qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Y.id]=new li(1,1,{generateMipmaps:!0,type:Rt?Ci:De,minFilter:Ve,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let xt=b.state.transmissionRenderTarget[Y.id],wt=Y.viewport||j;xt.setSize(wt.z*C.transmissionResolutionScale,wt.w*C.transmissionResolutionScale);let gt=C.getRenderTarget(),Mt=C.getActiveCubeFace(),It=C.getActiveMipmapLevel();C.setRenderTarget(xt),C.getClearColor(J),k=C.getClearAlpha(),k<1&&C.setClearColor(16777215,.5),C.clear(),Je&&A.render(K);let zt=C.toneMapping;C.toneMapping=ki;let jt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),b.setupLightsView(Y),me===!0&&X.setGlobalState(C.clippingPlanes,Y),zr(E,K,Y),Nt.updateMultisampleRenderTarget(xt),Nt.updateRenderTargetMipmap(xt),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let Qt=0,Ie=N.length;Qt<Ie;Qt++){let xe=N[Qt],{object:pe,geometry:Ke,material:Ct,group:ai}=xe;if(Ct.side===ni&&pe.layers.test(Y.layers)){let re=Ct.side;Ct.side=$e,Ct.needsUpdate=!0,Sh(pe,K,Y,Ke,Ct,ai),Ct.side=re,Ct.needsUpdate=!0,Rt=!0}}Rt===!0&&(Nt.updateMultisampleRenderTarget(xt),Nt.updateRenderTargetMipmap(xt))}C.setRenderTarget(gt,Mt,It),C.setClearColor(J,k),jt!==void 0&&(Y.viewport=jt),C.toneMapping=zt}function zr(E,N,K){let Y=N.isScene===!0?N.overrideMaterial:null;for(let $=0,xt=E.length;$<xt;$++){let wt=E[$],{object:gt,geometry:Mt,group:It}=wt,zt=wt.material;zt.allowOverride===!0&&Y!==null&&(zt=Y),gt.layers.test(K.layers)&&Sh(gt,N,K,Mt,zt,It)}}function Sh(E,N,K,Y,$,xt){D!==null&&$.isNodeMaterial&&D.setObject(E,$),E.onBeforeRender(C,N,K,Y,$,xt),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(C,N,K,Y,E,xt),$.transparent===!0&&$.side===ni&&$.forceSinglePass===!1?($.side=$e,$.needsUpdate=!0,C.renderBufferDirect(K,N,Y,$,E,xt),$.side=Sn,$.needsUpdate=!0,C.renderBufferDirect(K,N,Y,$,E,xt),$.side=ni):C.renderBufferDirect(K,N,Y,$,E,xt),E.onAfterRender(C,N,K,Y,$,xt)}function bh(E){let N=0;for(let K of E)K.texture!==null&&N++;return N}function Us(E,N,K){N.isScene!==!0&&(N=Ze);let Y=Dt.get(E),$=b.state.lights,xt=b.state.shadowsArray,wt=$.state.version,gt=it.getParameters(E,$.state,xt,N,K,b.state.lightProbeGridArray),Mt=it.getProgramCacheKey(gt),It=Y.programs;Y.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?N.environment:null,Y.fog=N.fog;let zt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Y.envMap=R.get(E.envMap||Y.environment,zt),Y.envMapRotation=Y.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,It===void 0&&(E.addEventListener("dispose",ee),It=new Map,Y.programs=It,Y.programVariants=new Map);let jt=It.get(Mt);if(jt!==void 0){if(Y.currentProgram===jt&&Y.lightsStateVersion===wt)return wh(E,gt),jt}else gt.uniforms=it.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,K,gt),E.onBeforeCompile(gt,C),jt=it.acquireProgram(gt,Mt),It.set(Mt,jt),Y.uniforms=gt.uniforms;let Rt=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Rt.clippingPlanes=X.uniform),wh(E,gt),Y.needsLights=yf(E),Y.lightsStateVersion=wt,Y.needsLights&&(Rt.ambientLightColor.value=$.state.ambient,Rt.lightProbe.value=$.state.probe,Rt.sunLights.value=$.state.sun,Rt.sunLightShadows.value=$.state.sunShadow,Rt.directionalLights.value=$.state.directional,Rt.directionalLightShadows.value=$.state.directionalShadow,Rt.spotLights.value=$.state.spot,Rt.spotLightShadows.value=$.state.spotShadow,Rt.rectAreaLights.value=$.state.rectArea,Rt.ltc_1.value=$.state.rectAreaLTC1,Rt.ltc_2.value=$.state.rectAreaLTC2,Rt.pointLights.value=$.state.point,Rt.pointLightShadows.value=$.state.pointShadow,Rt.hemisphereLights.value=$.state.hemi,Rt.sunShadowMatrix.value=$.state.sunShadowMatrix,Rt.sunShadowCascade.value=$.state.sunShadowCascade,Rt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Rt.spotLightMatrix.value=$.state.spotLightMatrix,Rt.spotLightMap.value=$.state.spotLightMap,Rt.pointShadowMatrix.value=$.state.pointShadowMatrix),Y.numLightProbeGrids=bh(b.state.lightProbeGridArray),Y.currentProgram=jt,Y.uniformsList=null,jt}function xf(E,N,K,Y,$){let xt=Dt.get(E),wt=xt.currentProgram.id+","+Y+","+$,gt=xt.programVariants.get(wt);return gt===void 0?(gt=Us(E,N,K),xt.programVariants.set(wt,gt)):(xt.currentProgram=gt,xt.uniformsList=null,xt.outputColorSpace=Y,xt.toneMapping=$),gt}function Th(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=ws.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function wh(E,N){let K=Dt.get(E);K.outputColorSpace=N.outputColorSpace,K.batching=N.batching,K.batchingColor=N.batchingColor,K.instancing=N.instancing,K.instancingColor=N.instancingColor,K.instancingMorph=N.instancingMorph,K.skinning=N.skinning,K.morphTargets=N.morphTargets,K.morphNormals=N.morphNormals,K.morphColors=N.morphColors,K.morphTargetsCount=N.morphTargetsCount,K.numClippingPlanes=N.numClippingPlanes,K.numIntersection=N.numClipIntersection,K.vertexAlphas=N.vertexAlphas,K.vertexTangents=N.vertexTangents,K.toneMapping=N.toneMapping}function vf(E,N,K,Y,$){N.isScene!==!0&&(N=Ze),Nt.resetTextureUnits();let xt=N.fog,wt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?N.environment:null,gt=Q===null?C.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:te.workingColorSpace,Mt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,It=R.get(Y.envMap||wt,Mt),zt=Y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,jt=!!K.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Rt=!!K.morphAttributes.position,Qt=!!K.morphAttributes.normal,Ie=!!K.morphAttributes.color,xe=ki;Y.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(xe=C.toneMapping);let pe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ke=pe!==void 0?pe.length:0,Ct=Dt.get(Y),ai=b.state.lights;if(me===!0&&(ke===!0||E!==Z)){let we=E===Z&&Y.id===z;X.setState(Y,E,we)}let re=!1,In=!1;Y.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==ai.state.version||$.isBatchedMesh&&Ct.batching===!1||!$.isBatchedMesh&&Ct.batching===!0||$.isBatchedMesh&&Ct.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ct.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ct.instancing===!1||!$.isInstancedMesh&&Ct.instancing===!0||$.isSkinnedMesh&&Ct.skinning===!1||!$.isSkinnedMesh&&Ct.skinning===!0||$.isInstancedMesh&&Ct.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ct.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ct.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ct.instancingMorph===!1&&$.morphTexture!==null||Ct.envMap!==It||Y.fog===!0&&Ct.fog!==xt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==X.numPlanes||Ct.numIntersection!==X.numIntersection)||Ct.vertexAlphas!==zt||Ct.vertexTangents!==jt||Ct.morphTargets!==Rt||Ct.morphNormals!==Qt||Ct.morphColors!==Ie||Ct.morphTargetsCount!==Ke||Ct.numLightProbeGrids!==bh(b.state.lightProbeGridArray)?re=!0:(Ct.outputColorSpace!==gt||Ct.toneMapping!==xe)&&(In=!0):(re=!0,Ct.__version=Y.version);let je=Ct.currentProgram;(re===!0||In===!0)&&(je=In===!0?xf(Y,N,$,gt,xe):Us(Y,N,$),D&&Y.isNodeMaterial&&D.onUpdateProgram(Y,je,Ct));let Hr=!1,an=!1,Ln=!1,ne=je.getUniforms(),We=Ct.uniforms;if(pt.useProgram(je.program)&&(Hr=!0,an=!0,Ln=!0),Y.id!==z&&(z=Y.id,an=!0),Hr||Z!==E){pt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ne.setValue(B,"projectionMatrix",E.projectionMatrix),ne.setValue(B,"viewMatrix",E.matrixWorldInverse);let ze=ne.map.cameraPosition;ze!==void 0&&ze.setValue(B,Ae.setFromMatrixPosition(E.matrixWorld)),le.logarithmicDepthBuffer&&ne.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ne.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),Z!==E&&(Z=E,an=!0,Ln=!0)}if(Ct.needsLights&&(ai.state.sunShadowMap.length>0&&ne.setValue(B,"sunShadowMap",ai.state.sunShadowMap,Nt),ai.state.directionalShadowMap.length>0&&ne.setValue(B,"directionalShadowMap",ai.state.directionalShadowMap,Nt),ai.state.spotShadowMap.length>0&&ne.setValue(B,"spotShadowMap",ai.state.spotShadowMap,Nt),ai.state.pointShadowMap.length>0&&ne.setValue(B,"pointShadowMap",ai.state.pointShadowMap,Nt)),$.isSkinnedMesh){ne.setOptional(B,$,"bindMatrix"),ne.setOptional(B,$,"bindMatrixInverse");let we=$.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),ne.setValue(B,"boneTexture",we.boneTexture,Nt))}$.isBatchedMesh&&(ne.setOptional(B,$,"batchingTexture"),ne.setValue(B,"batchingTexture",$._matricesTexture,Nt),ne.setOptional(B,$,"batchingIdTexture"),ne.setValue(B,"batchingIdTexture",$._indirectTexture,Nt),ne.setOptional(B,$,"batchingColorTexture"),$._colorsTexture!==null&&ne.setValue(B,"batchingColorTexture",$._colorsTexture,Nt));let bi=K.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&H.update($,K,je),(an||Ct.receiveShadow!==$.receiveShadow)&&(Ct.receiveShadow=$.receiveShadow,ne.setValue(B,"receiveShadow",$.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&N.environment!==null&&(We.envMapIntensity.value=N.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=ov()),an){if(ne.setValue(B,"toneMappingExposure",C.toneMappingExposure),Ct.needsLights&&_f(We,Ln),xt&&Y.fog===!0&&dt.refreshFogUniforms(We,xt),dt.refreshMaterialUniforms(We,Y,lt,yt,b.state.transmissionRenderTarget[E.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let we=y,ze=0;for(let Vi of b.state.lightProbeGridArray)Vi.texture!==null&&(we.textures[ze]=Vi.texture,we.min[ze]=Vi.boundingBox.min,we.max[ze]=Vi.boundingBox.max,we.resolution[ze]=Vi.resolution,ze++);for(let Vi in we)we[Vi].length=ze;We.probesSH.value=we.textures,We.probesMin.value=we.min,We.probesMax.value=we.max,We.probesResolution.value=we.resolution}ws.upload(B,Th(Ct),We,Nt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ws.upload(B,Th(Ct),We,Nt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ne.setValue(B,"center",$.center),ne.setValue(B,"modelViewMatrix",$.modelViewMatrix),ne.setValue(B,"normalMatrix",$.normalMatrix),ne.setValue(B,"modelMatrix",$.matrixWorld),Y.uniformsGroups!==void 0){let we=Y.uniformsGroups;for(let ze=0,Vi=we.length;ze<Vi;ze++){let Ah=we[ze];At.update(Ah,je),At.bind(Ah,je)}}return je}function _f(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.sunLights.needsUpdate=N,E.sunLightShadows.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function yf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(E,N,K){let Y=Dt.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Dt.get(E.texture).__webglTexture=N,Dt.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:K,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){let K=Dt.get(E);K.__webglFramebuffer=N,K.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,K=0){Q=E,V=N,G=K;let Y=null,$=!1,xt=!1;if(E){let gt=Dt.get(E);if(gt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(B.FRAMEBUFFER,gt.__webglFramebuffer),j.copy(E.viewport),ht.copy(E.scissor),Et=E.scissorTest,pt.viewport(j),pt.scissor(ht),pt.setScissorTest(Et),z=-1;return}else if(gt.__webglFramebuffer===void 0)Nt.setupRenderTarget(E);else if(gt.__hasExternalTextures)Nt.rebindTextures(E,Dt.get(E.texture).__webglTexture,Dt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let zt=E.depthTexture;if(gt.__boundDepthTexture!==zt){if(zt!==null&&Dt.has(zt)&&(E.width!==zt.image.width||E.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(E)}}let Mt=E.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(xt=!0);let It=Dt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(It[N])?Y=It[N][K]:Y=It[N],$=!0):E.samples>0&&Nt.useMultisampledRTT(E)===!1?Y=Dt.get(E).__webglMultisampledFramebuffer:Array.isArray(It)?Y=It[K]:Y=It,j.copy(E.viewport),ht.copy(E.scissor),Et=E.scissorTest}else j.copy(Pt).multiplyScalar(lt).floor(),ht.copy(Kt).multiplyScalar(lt).floor(),Et=$t;if(K!==0&&(Y=F),pt.bindFramebuffer(B.FRAMEBUFFER,Y)&&pt.drawBuffers(E,Y),pt.viewport(j),pt.scissor(ht),pt.setScissorTest(Et),$){let gt=Dt.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+N,gt.__webglTexture,K)}else if(xt){let gt=N;for(let Mt=0;Mt<E.textures.length;Mt++){let It=Dt.get(E.textures[Mt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Mt,It.__webglTexture,K,gt)}}else if(E!==null&&K!==0){let gt=Dt.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gt.__webglTexture,K)}z=-1};function Eh(E){let N=Dt.get(E);return(N.__readFormat!==E.format||N.__readType!==E.type)&&(N.__readFormat=E.format,N.__readType=E.type,N.__formatReadable=le.textureFormatReadable(E.format),N.__typeReadable=le.textureTypeReadable(E.type)),N}this.readRenderTargetPixels=function(E,N,K,Y,$,xt,wt,gt=0){if(!(E&&E.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Dt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&wt!==void 0&&(Mt=Mt[wt],Array.isArray(Mt)&&(Mt=Mt[0])),Mt){pt.bindFramebuffer(B.FRAMEBUFFER,Mt);try{let It=E.textures[gt],zt=It.format,jt=It.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+gt);let Rt=Eh(It);if(Rt.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-Y&&K>=0&&K<=E.height-$&&B.readPixels(N,K,Y,$,rt.convert(zt),rt.convert(jt),xt)}finally{let It=Q!==null?Dt.get(Q).__webglFramebuffer:null;pt.bindFramebuffer(B.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(E,N,K,Y,$,xt,wt,gt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Dt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&wt!==void 0&&(Mt=Mt[wt],Array.isArray(Mt)&&(Mt=Mt[0])),Mt)if(N>=0&&N<=E.width-Y&&K>=0&&K<=E.height-$){pt.bindFramebuffer(B.FRAMEBUFFER,Mt);let It=E.textures[gt],zt=It.format,jt=It.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+gt);let Rt=Eh(It);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Qt),B.bufferData(B.PIXEL_PACK_BUFFER,xt.byteLength,B.STREAM_READ),B.readPixels(N,K,Y,$,rt.convert(zt),rt.convert(jt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ie=Q!==null?Dt.get(Q).__webglFramebuffer:null;pt.bindFramebuffer(B.FRAMEBUFFER,Ie);let xe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Gu(B,xe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Qt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,xt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Qt),B.deleteSync(xe),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,K=0){let Y=Math.pow(2,-K),$=Math.floor(E.image.width*Y),xt=Math.floor(E.image.height*Y),wt=N!==null?N.x:0,gt=N!==null?N.y:0;Nt.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,wt,gt,$,xt),pt.unbindTexture()},this.copyTextureToTexture=function(E,N,K=null,Y=null,$=0,xt=0){let wt,gt,Mt,It,zt,jt,Rt,Qt,Ie,xe=E.isCompressedTexture?E.mipmaps[xt]:E.image;if(K!==null)wt=K.max.x-K.min.x,gt=K.max.y-K.min.y,Mt=K.isBox3?K.max.z-K.min.z:1,It=K.min.x,zt=K.min.y,jt=K.isBox3?K.min.z:0;else{let ne=Math.pow(2,-$);wt=Math.floor(xe.width*ne),gt=Math.floor(xe.height*ne),E.isDataArrayTexture?Mt=xe.depth:E.isData3DTexture?Mt=Math.floor(xe.depth*ne):Mt=1,It=0,zt=0,jt=0}Y!==null?(Rt=Y.x,Qt=Y.y,Ie=Y.z):(Rt=0,Qt=0,Ie=0);let pe=rt.convert(N.format),Ke=rt.convert(N.type),Ct;N.isData3DTexture?(Nt.setTexture3D(N,0),Ct=B.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Nt.setTexture2DArray(N,0),Ct=B.TEXTURE_2D_ARRAY):(Nt.setTexture2D(N,0),Ct=B.TEXTURE_2D),pt.activeTexture(B.TEXTURE0),pt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,N.flipY),pt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),pt.pixelStorei(B.UNPACK_ALIGNMENT,N.unpackAlignment);let ai=pt.getParameter(B.UNPACK_ROW_LENGTH),re=pt.getParameter(B.UNPACK_IMAGE_HEIGHT),In=pt.getParameter(B.UNPACK_SKIP_PIXELS),je=pt.getParameter(B.UNPACK_SKIP_ROWS),Hr=pt.getParameter(B.UNPACK_SKIP_IMAGES);pt.pixelStorei(B.UNPACK_ROW_LENGTH,xe.width),pt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,xe.height),pt.pixelStorei(B.UNPACK_SKIP_PIXELS,It),pt.pixelStorei(B.UNPACK_SKIP_ROWS,zt),pt.pixelStorei(B.UNPACK_SKIP_IMAGES,jt);let an=E.isDataArrayTexture||E.isData3DTexture,Ln=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){let ne=Dt.get(E),We=Dt.get(N),bi=Dt.get(ne.__renderTarget),we=Dt.get(We.__renderTarget);pt.bindFramebuffer(B.READ_FRAMEBUFFER,bi.__webglFramebuffer),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ze=0;ze<Mt;ze++)an&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Dt.get(E).__webglTexture,$,jt+ze),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Dt.get(N).__webglTexture,xt,Ie+ze)),B.blitFramebuffer(It,zt,It+wt,zt+gt,Rt,Qt,Rt+wt,Qt+gt,B.DEPTH_BUFFER_BIT,B.NEAREST);pt.bindFramebuffer(B.READ_FRAMEBUFFER,null),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if($!==0||E.isRenderTargetTexture||Dt.has(E)){let ne=Dt.get(E),We=Dt.get(N);pt.bindFramebuffer(B.READ_FRAMEBUFFER,P),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,U);for(let bi=0;bi<Mt;bi++)an?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ne.__webglTexture,$,jt+bi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ne.__webglTexture,$),Ln?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,We.__webglTexture,xt,Ie+bi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,We.__webglTexture,xt),$!==0?B.blitFramebuffer(It,zt,It+wt,zt+gt,Rt,Qt,Rt+wt,Qt+gt,B.COLOR_BUFFER_BIT,B.NEAREST):Ln?B.copyTexSubImage3D(Ct,xt,Rt,Qt,Ie+bi,It,zt,wt,gt):B.copyTexSubImage2D(Ct,xt,Rt,Qt,It,zt,wt,gt);pt.bindFramebuffer(B.READ_FRAMEBUFFER,null),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ln?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Ct,xt,Rt,Qt,Ie,wt,gt,Mt,pe,Ke,xe.data):N.isCompressedArrayTexture?B.compressedTexSubImage3D(Ct,xt,Rt,Qt,Ie,wt,gt,Mt,pe,xe.data):B.texSubImage3D(Ct,xt,Rt,Qt,Ie,wt,gt,Mt,pe,Ke,xe):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,xt,Rt,Qt,wt,gt,pe,Ke,xe.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,xt,Rt,Qt,xe.width,xe.height,pe,xe.data):B.texSubImage2D(B.TEXTURE_2D,xt,Rt,Qt,wt,gt,pe,Ke,xe);pt.pixelStorei(B.UNPACK_ROW_LENGTH,ai),pt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,re),pt.pixelStorei(B.UNPACK_SKIP_PIXELS,In),pt.pixelStorei(B.UNPACK_SKIP_ROWS,je),pt.pixelStorei(B.UNPACK_SKIP_IMAGES,Hr),xt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&B.generateMipmap(Ct),pt.unbindTexture()},this.initRenderTarget=function(E){Dt.get(E).__webglFramebuffer===void 0&&Nt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Nt.setTextureCube(E,0):E.isData3DTexture?Nt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Nt.setTexture2DArray(E,0):Nt.setTexture2D(E,0),pt.unbindTexture()},this.resetState=function(){V=0,G=0,Q=null,pt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var Lt=Math.PI/180,Zc=9.81,ct=(s,t,e)=>s<t?t:s>e?e:s,Rs=(s,t,e)=>s+(t-s)*e,Gt=(s,t,e)=>{let i=ct((e-s)/(t-s),0,1);return i*i*(3-2*i)},lv=s=>(s%360+360)%360,Xn=s=>(s=(s+Math.PI)%(2*Math.PI),s<0&&(s+=2*Math.PI),s-Math.PI),ri=(s,t,e,i)=>s+(t-s)*(1-Math.exp(-i/Math.max(e,1e-4))),cv=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],Pi=s=>cv[Math.round(lv(s)/22.5)%16];function Jc(s,t,e){let i=!1;for(let n=0,r=e.length-1;n<e.length;r=n++){let a=e[n][0],o=e[n][1],c=e[r][0],l=e[r][1];o>t!=l>t&&s<(c-a)*(t-o)/(l-o+1e-12)+a&&(i=!i)}return i}function Pd(s,t,e){let i=1/0;for(let n=0,r=e.length-1;n<e.length;r=n++)i=Math.min(i,hv(s,t,e[r][0],e[r][1],e[n][0],e[n][1]));return Jc(s,t,e)?0:i}function hv(s,t,e,i,n,r){let a=n-e,o=r-i,c=a*a+o*o,l=c>0?((s-e)*a+(t-i)*o)/c:0;return l=ct(l,0,1),Math.hypot(s-(e+l*a),t-(i+l*o))}function uv(s,t,e){let i=e>>>0||1,n=()=>(i=i*1664525+1013904223>>>0)/4294967296,r=new Float32Array(t*t);for(let o=0;o<r.length;o++)r[o]=n();let a=new Float32Array(s*s);for(let o=0;o<s;o++){let c=o/s*t,l=Math.floor(c),h=c-l,u=h*h*(3-2*h);for(let d=0;d<s;d++){let p=d/s*t,f=Math.floor(p),v=p-f,g=v*v*(3-2*v),m=f%t,x=(f+1)%t,M=l%t,y=(l+1)%t,w=r[M*t+m],b=r[M*t+x],_=r[y*t+m],T=r[y*t+x];a[o*s+d]=(w*(1-g)+b*g)*(1-u)+(_*(1-g)+T*g)*u}}return a}function wn(s,t,e,i){let n=new Float32Array(s*s),r=1,a=0,o=t;for(let c=0;c<e;c++){let l=uv(s,o,i+c*101);for(let h=0;h<n.length;h++)n[h]+=l[h]*r;a+=r,r*=.5,o*=2}for(let c=0;c<n.length;c++)n[c]/=a;return n}function Me(s,t=0){return Number.isFinite(s)?s.toFixed(t):"\u2013"}function Vo(s,t=1){if(!Number.isFinite(s))return"\u2013";let e=s.toFixed(t);return s>0?"+"+e:e.replace("-0.0","0.0")}function Ii(s){let t=(Math.round(s)%1440+1440)%1440;return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")}var dv=[(s,t,e)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${s}/${e}/${t}`,(s,t,e)=>`https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${s}/${e}/${t}`];var pi={x0:-5600,x1:2600,y0:-3900,y1:4900},Wo=(s,t)=>(s+180)/360*2**t,Kc=(s,t)=>{let e=s*Math.PI/180;return(1-Math.log(Math.tan(e)+1/Math.cos(e))/Math.PI)/2*2**t};function fv(){let s=new ii(new Uint8Array([0,0,0,0]),1,1,Fe);return s.needsUpdate=!0,s}function pv(){return{tex:{value:fv()},u:{value:new Vt(0,0)},v:{value:new O(0,0,0)},on:{value:0}}}var Xo=class{constructor(t,e){this.renderer=t,this.o=e,this.mix={value:0},this.layers={},this.status="idle",this.loaded=0,this.total=0,this.failed=0}layer(t){var e;return(e=this.layers)[t]||(e[t]=pv())}plan(t,e){let i=this.o,n=i.lon+t.x0/i.kx,r=i.lon+t.x1/i.kx,a=i.lat+t.y0/i.ky,o=i.lat+t.y1/i.ky,c=Math.floor(Wo(n,e)),l=Math.floor(Wo(r,e)),h=Math.floor(Kc(o,e)),u=Math.floor(Kc(a,e)),d=l-c+1,p=u-h+1,f=Wo(i.lon,e),v=Wo(i.lon+1/i.kx,e)-f,g=(f-c)/d,m=v/d,x=U=>1-(Kc(i.lat+U/i.ky,e)-h)/p,M=t.y0,y=(t.y0+t.y1)/2,w=t.y1,b=x(M),_=x(y),T=x(w),I=(M-y)*(M-w),C=(y-M)*(y-w),L=(w-M)*(w-y),D=b/I+_/C+T/L,F=-(b*(y+w))/I-_*(M+w)/C-T*(M+y)/L,P=b*y*w/I+_*M*w/C+T*M*y/L;return{z:e,tx0:c,ty0:h,nx:d,ny:p,uA:g,uB:m,c0:P,c1:F,c2:D}}async loadLayer(t,e,i,n,r){let a=this.plan(e,i),o=this.layer(t),c=1,l=Math.max(a.nx,a.ny)*256;l>n&&(c=n/l);let h=Math.floor(256*c),u=document.createElement("canvas");u.width=a.nx*h,u.height=a.ny*h;let d=u.getContext("2d"),p=[];for(let M=0;M<a.ny;M++)for(let y=0;y<a.nx;y++)p.push([y,M]);this.total+=p.length;let f=0,v=async([M,y])=>{for(let w of dv)try{let b=await mv(w(i,a.tx0+M,a.ty0+y));d.drawImage(b,M*h,y*h,h,h),f++;break}catch{}this.loaded++,r&&r(this.loaded,this.total)},g=0,m=async()=>{for(;g<p.length;)await v(p[g++])};if(await Promise.all(Array.from({length:8},m)),this.failed+=p.length-f,f===0)return!1;let x=new nr(u);return x.colorSpace=Xe,x.generateMipmaps=!0,x.minFilter=Ve,x.magFilter=ue,x.wrapS=x.wrapT=oi,x.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),x.needsUpdate=!0,o.tex.value=x,o.u.value.set(a.uA,a.uB),o.v.value.set(a.c0,a.c1,a.c2),o.on.value=1,o.canvas=u,!0}async load(t,e,i){if(this.status==="loading"||this.status==="ready")return this.status==="ready";this.status="loading";let n=t.near,r=t.far,a=Math.min(this.renderer.capabilities.maxTextureSize,8192),o={x0:n.x0,x1:n.x1,y0:n.y0,y1:n.y1},c={x0:r.x0,x1:r.x1,y0:r.y0,y1:r.y1},l=e==="alta"?16:e==="media"?15:0;return(await Promise.all([this.loadLayer("near",o,14,a,i),this.loadLayer("far",c,e==="alta"?12:11,a,i)]))[0]?(l&&await this.loadLayer("core",pi,l,a,i),this.status="ready",!0):(this.status="failed",!1)}};function mv(s){return new Promise((t,e)=>{let i=new Image;i.crossOrigin="anonymous",i.decoding="async";let n=setTimeout(()=>e(new Error("timeout")),15e3);i.onload=()=>{clearTimeout(n),t(i)},i.onerror=()=>{clearTimeout(n),e(new Error("tile"))},i.src=s})}var qo=s=>s.map(t=>`
  uniform sampler2D uSat_${t}; uniform vec2 uSatU_${t}; uniform vec3 uSatV_${t}; uniform float uSatOn_${t};
  vec4 sat_${t}(vec2 p) {
    vec2 uv = vec2(uSatU_${t}.x + uSatU_${t}.y * p.x, uSatV_${t}.x + p.y * (uSatV_${t}.y + uSatV_${t}.z * p.y));
    vec2 e = smoothstep(vec2(0.0), vec2(0.012), uv) * smoothstep(vec2(1.0), vec2(0.988), uv);
    vec4 c = texture2D(uSat_${t}, clamp(uv, 0.0, 1.0));
    c.a *= e.x * e.y * uSatOn_${t};
    return c;
  }`).join(`
`);function Yo(s,t,e){for(let i of e){let n=t.layer(i);s.uniforms["uSat_"+i]=n.tex,s.uniforms["uSatU_"+i]=n.u,s.uniforms["uSatV_"+i]=n.v,s.uniforms["uSatOn_"+i]=n.on}s.uniforms.uSatMix=t.mix}var fe={SEA:0,BEACH:1,TOWN:2,CROP:3,GRASS:4,SCRUB:5,WOOD:6,ROCK:7,GRAVEL:8,ROAD:9,RAIL:10,PITCH:11},Id=["mare","spiaggia","paese","coltivi","prato","macchia","bosco","roccia","greto","strada","ferrovia","decollo"],$o=class{constructor(t,e){this.nx=t.nx,this.ny=t.ny,this.dx=t.dx,this.x0=t.x0,this.y0=t.y0,this.x1=t.x0+(t.nx-1)*t.dx,this.y1=t.y0+(t.ny-1)*t.dx;let i=new Float32Array(e.length);for(let a=0;a<e.length;a++)i[a]=e[a]*.1-500;this.h=i;let n=1/0,r=-1/0;for(let a=0;a<i.length;a++)i[a]<n&&(n=i[a]),i[a]>r&&(r=i[a]);this.min=n,this.max=r}inside(t,e,i=0){return t>=this.x0+i&&t<=this.x1-i&&e>=this.y0+i&&e<=this.y1-i}at(t,e){return t=ct(t,0,this.nx-1),e=ct(e,0,this.ny-1),this.h[e*this.nx+t]}height(t,e){let i=(t-this.x0)/this.dx,n=(e-this.y0)/this.dx;i=ct(i,0,this.nx-1.0001),n=ct(n,0,this.ny-1.0001);let r=i|0,a=n|0,o=i-r,c=n-a,l=a*this.nx+r,h=this.h,u=this.nx;return(h[l]*(1-o)+h[l+1]*o)*(1-c)+(h[l+u]*(1-o)+h[l+u+1]*o)*c}},Qc=class{constructor(t,e,i,n){this.meta=t,this.near=e,this.far=i,this.landcover=n}height(t,e){return this.near.inside(t,e)?this.near.height(t,e):this.far.height(t,e)}grad(t,e,i=15){let n=(this.height(t+i,e)-this.height(t-i,e))/(2*i),r=(this.height(t,e+i)-this.height(t,e-i))/(2*i);return[n,r]}slopeDeg(t,e){let[i,n]=this.grad(t,e);return Math.atan(Math.hypot(i,n))*57.2958}normal(t,e,i){let[n,r]=this.grad(t,e);return i.set(-n,1,r).normalize(),i}landClass(t,e){let i=this.near;if(!i.inside(t,e))return this.height(t,e)<0?fe.SEA:-1;let n=Math.round((t-i.x0)/i.dx),r=Math.round((e-i.y0)/i.dx);return this.landcover[r*i.nx+n]}isSea(t,e){return this.height(t,e)<.05}raycast(t,e,i,n,r,a,o=6e3,c=6){let l=0,h=t,u=e,d=i,p=this.height(t,e);if(i<p)return null;for(;l<o;){let f=Math.max(c,(d-p)*.4);l+=f;let v=t+n*l,g=e+r*l,m=i+a*l,x=Math.max(this.height(v,g),0);if(m<=x){let M=l-f,y=l;for(let w=0;w<8;w++){let b=(M+y)/2,_=i+a*b,T=Math.max(this.height(t+n*b,e+r*b),0);_<=T?y=b:M=b}return{t:y,x:t+n*y,y:e+r*y,z:i+a*y}}h=v,u=g,d=m,p=x}return null}};async function jc(s,t){let e=await fetch(s);if(!e.ok)throw new Error("Impossibile caricare "+s);let i=(await e.text()).trim(),n=atob(i),r=new Uint8Array(n.length);for(let a=0;a<n.length;a++)r[a]=n.charCodeAt(a);return t&&t(),r.buffer}async function Ld(s,t){let e=await(await fetch(s+"terrain.json")).json(),[i,n,r]=await Promise.all([jc(s+e.near.file,t),jc(s+e.far.file,t),jc(s+e.near.landcover,t)]),a=new $o(e.near,new Uint16Array(i)),o=new $o(e.far,new Uint16Array(n));return new Qc(e,a,o,new Uint8Array(r))}function Dd(s){let e=wn(256,8,3,11),i=wn(256,16,3,23),n=wn(256,32,2,37),r=new Uint8Array(256*256*4);for(let o=0;o<256*256;o++)r[o*4]=e[o]*255,r[o*4+1]=i[o]*255,r[o*4+2]=n[o]*255,r[o*4+3]=255;let a=new ii(r,256,256,Fe);return a.wrapS=a.wrapT=fn,a.magFilter=ue,a.minFilter=Ve,a.generateMipmaps=!0,a.anisotropy=s.capabilities.getMaxAnisotropy(),a.needsUpdate=!0,a}function Nd(s,t,e,i){s.onBeforeCompile=n=>{n.uniforms.uDetail=t.uDetail,n.uniforms.uDryness=t.uDryness,n.uniforms.uSnowLine=t.uSnowLine,n.uniforms.uWake=t.uWake,n.uniforms.uWakeBox=t.uWakeBox,e?Yo(n,e,i):n.uniforms.uSatMix={value:0};let r=e?i.map((a,o)=>o===0?`vec4 sc = sat_${a}(sp);`:`{ vec4 s2 = sat_${a}(sp); sc.rgb = mix(sc.rgb, s2.rgb, s2.a); sc.a = max(sc.a, s2.a); }`).join(`
`):"vec4 sc = vec4(0.0);";n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;
varying float vNUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vNUp = normalize(mat3(modelMatrix) * objectNormal).y;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vWPos; varying float vNUp;
        uniform sampler2D uDetail; uniform float uDryness; uniform float uSnowLine; uniform float uSatMix;
        uniform sampler2D uWake; uniform vec4 uWakeBox;
        ${e?qo(i):""}`).replace("#include <map_fragment>",`#include <map_fragment>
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
        }`)},s.customProgramCacheKey=()=>"terrain-v3-"+(e?i.join("-"):"nosat")}function Fd(s,t,e,i=1,n=96,r=null){let a=s.near,o=Math.floor((a.nx-1)/i)+1,c=Math.floor((a.ny-1)/i)+1,l=a.x1-a.x0,h=a.y1-a.y0,u=new Ce({map:t,roughness:.97,metalness:0});Nd(u,e,r,["near","core"]);let d=new Re;d.name="terreno-vicino";let p=120;for(let f=0;f<c-1;f+=n)for(let v=0;v<o-1;v+=n){let g=Math.min(n,o-1-v)+1,m=Math.min(n,c-1-f)+1,x={s:f===0,n:f+m-1===c-1,w:v===0,e:v+g-1===o-1},M=0;x.s&&(M+=g),x.n&&(M+=g),x.w&&(M+=m),x.e&&(M+=m);let y=g*m+M*2,w=new Float32Array(y*3),b=new Float32Array(y*3),_=new Float32Array(y*2),T=[],I=i,C=0,L=(U,V,G)=>{let Q=Math.min(U*i,a.nx-1),z=Math.min(V*i,a.ny-1),Z=a.x0+Q*a.dx,j=a.y0+z*a.dx,ht=a.h[z*a.nx+Q];w[C*3]=Z,w[C*3+1]=ht-G,w[C*3+2]=-j;let Et=(a.at(Q+I,z)-a.at(Q-I,z))/(2*I*a.dx),J=(a.at(Q,z+I)-a.at(Q,z-I))/(2*I*a.dx),k=Math.hypot(Et,1,J);return b[C*3]=-Et/k,b[C*3+1]=1/k,b[C*3+2]=J/k,_[C*2]=(Z-a.x0)/l,_[C*2+1]=(j-a.y0)/h,C++};for(let U=0;U<m;U++)for(let V=0;V<g;V++)L(v+V,f+U,0);for(let U=0;U<m-1;U++)for(let V=0;V<g-1;V++){let G=U*g+V,Q=G+1,z=G+g,Z=z+1;V+U+v+f&1?T.push(G,Q,Z,G,Z,z):T.push(G,Q,z,Q,Z,z)}let D=U=>{let V=[],G=[];for(let[Q,z]of U)V.push(z*g+Q),G.push(L(v+Q,f+z,p));for(let Q=0;Q<V.length-1;Q++)T.push(V[Q],G[Q],V[Q+1],V[Q+1],G[Q],G[Q+1]),T.push(V[Q],V[Q+1],G[Q],V[Q+1],G[Q+1],G[Q])};x.s&&D([...Array(g).keys()].map(U=>[U,0])),x.n&&D([...Array(g).keys()].map(U=>[U,m-1])),x.w&&D([...Array(m).keys()].map(U=>[0,U])),x.e&&D([...Array(m).keys()].map(U=>[g-1,U]));let F=new ce;F.setAttribute("position",new ve(w.subarray(0,C*3),3)),F.setAttribute("normal",new ve(b.subarray(0,C*3),3)),F.setAttribute("uv",new ve(_.subarray(0,C*2),2)),F.setIndex(T),F.computeBoundingSphere(),F.computeBoundingBox();let P=new Jt(F,u);P.castShadow=!0,P.receiveShadow=!0,d.add(P)}return{group:d,material:u}}function Ud(s,t,e,i=null){let n=s.far,r=s.near,a=n.x1-n.x0,o=n.y1-n.y0,c=n.nx*n.ny,l=new Float32Array(c*3),h=new Float32Array(c*3),u=new Float32Array(c*2),d=(m,x,M)=>r.inside(m,x,M);for(let m=0;m<n.ny;m++)for(let x=0;x<n.nx;x++){let M=m*n.nx+x,y=n.x0+x*n.dx,w=n.y0+m*n.dx,b=n.h[M];d(y,w,-1)&&(b-=45),l[M*3]=y,l[M*3+1]=b,l[M*3+2]=-w;let _=(n.at(x+1,m)-n.at(x-1,m))/(2*n.dx),T=(n.at(x,m+1)-n.at(x,m-1))/(2*n.dx),I=Math.hypot(_,1,T);h[M*3]=-_/I,h[M*3+1]=1/I,h[M*3+2]=T/I,u[M*2]=(y-n.x0)/a,u[M*2+1]=(w-n.y0)/o}let p=[];for(let m=0;m<n.ny-1;m++)for(let x=0;x<n.nx-1;x++){let M=n.x0+x*n.dx,y=n.y0+m*n.dx;if(d(M,y,300)&&d(M+n.dx,y+n.dx,300))continue;let w=m*n.nx+x,b=w+1,_=w+n.nx,T=_+1;p.push(w,b,_,b,T,_)}let f=new ce;f.setAttribute("position",new ve(l,3)),f.setAttribute("normal",new ve(h,3)),f.setAttribute("uv",new ve(u,2)),f.setIndex(p),f.computeBoundingSphere();let v=new Ce({map:t,roughness:1,metalness:0});Nd(v,e,i,["far"]);let g=new Jt(f,v);return g.name="terreno-lontano",g.receiveShadow=!1,g.castShadow=!1,{mesh:g,material:v}}function Od(s){let t=s.near,e=new Uint8Array(t.nx*t.ny);for(let n=0;n<e.length;n++){let r=-t.h[n];e[n]=r<=0?0:Math.min(255,Math.round(r/60*255))}let i=new ii(e,t.nx,t.ny,bn,De);return i.magFilter=ue,i.minFilter=ue,i.wrapS=i.wrapT=oi,i.needsUpdate=!0,i}function th(s,t,e=!0){return new Promise((i,n)=>{new pr().load(s,r=>{e&&(r.colorSpace=Xe),r.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),r.generateMipmaps=!0,r.minFilter=Ve,r.wrapS=r.wrapT=oi,i(r)},void 0,n)})}var Cs=class s extends Jt{constructor(){let t=s.SkyShader,e=new ci({name:t.name,uniforms:Oo.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:$e,depthWrite:!1});super(new Bi(1,1,1),e),this.isSky=!0}};Cs.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new O},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};function Bd(s,t){let e=new Date(Date.UTC(s,t+1,0,1,0,0));return e.setUTCDate(e.getUTCDate()-e.getUTCDay()),e}function kd(s){let t=s.getUTCFullYear(),e=Bd(t,2),i=Bd(t,9);return s>=e&&s<i?2:1}function qn(s,t){let[e,i,n]=s.split("-").map(Number),r=Date.UTC(e,i-1,n,0,0,0),a=new Date(r+(t-60)*6e4),o=kd(a);return a=new Date(r+(t-o*60)*6e4),a}function Ps(s){let[t,e,i]=s.split("-").map(Number);return Math.round((Date.UTC(t,e-1,i)-Date.UTC(t,0,1))/864e5)+1}function Yn(s,t,e){let n=(s.getTime()/864e5+24405875e-1-2451545)/36525,r=((280.46646+n*(36000.76983+3032e-7*n))%360+360)%360,a=357.52911+n*(35999.05029-1537e-7*n),o=.016708634-n*(42037e-9+1267e-10*n),c=a*Lt,l=Math.sin(c)*(1.914602-n*(.004817+14e-6*n))+Math.sin(2*c)*(.019993-101e-6*n)+Math.sin(3*c)*289e-6,h=r+l,u=125.04-1934.136*n,d=h-.00569-.00478*Math.sin(u*Lt),f=23+(26+(21.448-n*(46.815+n*(59e-5-n*.001813)))/60)/60+.00256*Math.cos(u*Lt),v=Math.asin(Math.sin(f*Lt)*Math.sin(d*Lt)),g=Math.tan(f*Lt/2)**2,m=r*Lt,x=4/Lt*(g*Math.sin(2*m)-2*o*Math.sin(c)+4*o*g*Math.sin(c)*Math.cos(2*m)-.5*g*g*Math.sin(4*m)-1.25*o*o*Math.sin(2*c)),y=(s.getUTCHours()*60+s.getUTCMinutes()+s.getUTCSeconds()/60+s.getUTCMilliseconds()/6e4+x+4*e)%1440;y<0&&(y+=1440);let w=y/4-180,b=t*Lt,_=w*Lt,T=ct(Math.sin(b)*Math.sin(v)+Math.cos(b)*Math.cos(v)*Math.cos(_),-1,1),C=90-Math.acos(T)/Lt,L=0;if(C<85&&C>-.575){let F=Math.tan(C*Lt);C>5?L=58.1/F-.07/F**3+86e-6/F**5:L=1735+C*(-518.2+C*(103.4+C*(-12.79+C*.711)))}else C<=-.575&&(L=-20.774/Math.tan(C*Lt));C+=L/3600;let D=(Math.atan2(Math.sin(_),Math.cos(_)*Math.sin(b)-Math.tan(v)*Math.cos(b))/Lt+180+360)%360;return{elevation:C,azimuth:D,declination:v/Lt}}function zd(s,t,e){let i=null,n=null,r=null;for(let a=0;a<=1440;a+=2){let o=Yn(qn(s,a),t,e).elevation;r!==null&&(r<-.833&&o>=-.833&&i===null&&(i=a),r>=-.833&&o<-.833&&(n=a)),r=o}return{rise:i,set:n}}function Hd(s,t,e){let i=s*Lt,n=t*Lt;return e.set(Math.sin(n)*Math.cos(i),Math.sin(i),-Math.cos(n)*Math.cos(i)),e}function Gd(s){let t=[[1,1700],[45,1650],[80,1900],[110,2300],[140,2800],[165,3600],[290,3600],[315,2500],[340,1900],[366,1700]],e=[[1,.05],[60,0],[110,.1],[150,.45],[190,.85],[235,.95],[270,.75],[300,.4],[330,.15],[366,.05]],i=n=>{for(let r=1;r<n.length;r++)if(s<=n[r][0]){let a=(s-n[r-1][0])/(n[r][0]-n[r-1][0]);return n[r-1][1]+(n[r][1]-n[r-1][1])*a}return n[n.length-1][1]};return{snowLine:i(t),dryness:i(e)}}var Zo=class{constructor(t,e,i){this.renderer=t,this.scene=e,this.lat=i.lat,this.lon=i.lon,this.center=i.center,this.shadowRadius=i.shadowRadius,this.sky=new Cs,this.sky.scale.setScalar(3e5),this.sky.renderOrder=-10,this.sky.frustumCulled=!1;let n=this.sky.material.uniforms;n.turbidity.value=3.2,n.rayleigh.value=1.25,n.mieCoefficient.value=.0045,n.mieDirectionalG.value=.86,n.cloudCoverage.value=0,e.add(this.sky),this.envScene=new On,this.envSky=new Cs,this.envSky.scale.setScalar(3e5);let r=this.envSky.material.uniforms;for(let c of["turbidity","rayleigh","mieCoefficient","mieDirectionalG"])r[c].value=n[c].value;r.cloudCoverage.value=0,r.showSunDisc.value=0,this.envScene.add(this.envSky),this.pmrem=new Es(t),this.envRT=null,this.sun=new _r(16777215,4),this.sun.castShadow=!0;let a=this.sun.shadow;a.mapSize.set(i.shadowSize,i.shadowSize);let o=this.shadowRadius;a.camera.left=-o,a.camera.right=o,a.camera.top=o,a.camera.bottom=-o,a.camera.near=100,a.camera.far=8e4,a.bias=-4e-4,a.normalBias=6,a.radius=2,this.sun.target.position.copy(this.center),e.add(this.sun),e.add(this.sun.target),this.hemi=new gr(12572415,7037264,.25),e.add(this.hemi),e.fog=new Ks(11189196,22e-6),this.visibility=6e4,this.sunDir=new O(0,1,0),this.lastEnvDir=new O(0,-1,0),this.elevation=45,this.azimuth=180,this.veil=0,this.fogRT=new li(32,16,{type:De}),this.fogCam=new qe(70,2,1,1e6),this.fogBuf=new Uint8Array(512*4),this.fogTimer=0,this.fogColor=new Ut(11189196)}setVisibility(t){this.visibility=t,this.scene.fog.density=Math.sqrt(-Math.log(.03))/t}setTime(t){let e=Yn(t,this.lat,this.lon);this.elevation=e.elevation,this.azimuth=e.azimuth,Hd(e.elevation,e.azimuth,this.sunDir),this.sky.material.uniforms.sunPosition.value.copy(this.sunDir),this.envSky.material.uniforms.sunPosition.value.copy(this.sunDir);let i=Math.max(e.elevation,-2),n=1/(Math.sin(Math.max(i,.5)*Lt)+.50572*Math.pow(Math.max(i,.5)+6.07995,-1.6364)),a=[.045,.085,.19].map(l=>Math.exp(-l*n)),o=Math.max(...a);this.sun.color.setRGB(a[0]/o,a[1]/o,a[2]/o);let c=Gt(-1.5,4,e.elevation);this.sun.intensity=7.2*c*(.3+.7*a[1])*(1-.55*this.veil),this.hemi.intensity=.04+.1*Gt(-6,25,e.elevation),this.scene.environmentIntensity=.15+.45*Gt(-6,18,e.elevation),this.sun.position.copy(this.center).addScaledVector(this.sunDir,4e4),this.sun.target.position.copy(this.center),this.sun.target.updateMatrixWorld(),this.sun.shadow.needsUpdate=!0,this.renderer.shadowMap.needsUpdate=!0,(this.sunDir.angleTo(this.lastEnvDir)>.6*Lt||!this.envRT)&&this.updateEnv()}setVeil(t,e){let i=Math.abs(t-this.veil)>.02;this.veil=t;for(let n of[this.sky,this.envSky]){let r=n.material.uniforms;r.cloudCoverage.value=t>.02?.25+.6*t:0,r.cloudDensity.value=.18+.45*t,r.cloudElevation.value=.15,r.cloudScale.value=12e-5,r.time.value=e}return i}updateEnv(){this.envRT&&this.envRT.dispose(),this.envRT=this.pmrem.fromScene(this.envScene,0,1,1e6),this.scene.environment=this.envRT.texture,this.lastEnvDir.copy(this.sunDir)}update(t,e){if(this.sky.position.copy(e.position),this.fogTimer-=t,this.fogTimer>0)return;this.fogTimer=.4;let i=new O;e.getWorldDirection(i),i.y=0,i.lengthSq()<1e-6&&i.set(0,0,-1),i.normalize(),this.fogCam.position.set(0,0,0),this.fogCam.lookAt(i.x,.05,i.z);let n=this.renderer.getRenderTarget(),r=this.renderer.shadowMap.autoUpdate;this.renderer.shadowMap.autoUpdate=!1,this.renderer.setRenderTarget(this.fogRT),this.renderer.render(this.envScene,this.fogCam),this.renderer.setRenderTarget(n),this.renderer.shadowMap.autoUpdate=r,!this.fogPending&&(this.fogPending=!0,this.renderer.readRenderTargetPixelsAsync(this.fogRT,0,0,32,16,this.fogBuf).then(()=>{this.fogPending=!1,this.applyFog()}).catch(()=>{this.fogPending=!1}))}applyFog(){let t=0,e=0,i=0,n=0;for(let a=7;a<=9;a++)for(let o=4;o<28;o++){let c=(a*32+o)*4;t+=this.fogBuf[c]/255,e+=this.fogBuf[c+1]/255,i+=this.fogBuf[c+2]/255,n++}if(t/=n,e/=n,i/=n,!Number.isFinite(t+e+i))return;let r=.82;this.fogColor.setRGB(ct(t*r,0,4),ct(e*r,0,4),ct(i*r,0,4)),this.scene.fog.color.lerp(this.fogColor,.6)}dispose(){this.envRT&&this.envRT.dispose(),this.pmrem.dispose(),this.fogRT.dispose()}};function gv(s){let e=wn(256,8,4,5),i=new Uint8Array(256*256*4);for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=e[r*256+(a+1)%256]-e[r*256+(a-1+256)%256],c=e[(r+1)%256*256+a]-e[(r-1+256)%256*256+a],l=-o*6,h=-c*6,u=1,d=Math.hypot(l,h,u),p=(r*256+a)*4;i[p]=(l/d*.5+.5)*255,i[p+1]=(h/d*.5+.5)*255,i[p+2]=(u/d*.5+.5)*255,i[p+3]=255}let n=new ii(i,256,256,Fe);return n.wrapS=n.wrapT=fn,n.minFilter=Ve,n.magFilter=ue,n.generateMipmaps=!0,n.anisotropy=s.capabilities.getMaxAnisotropy(),n.needsUpdate=!0,n}function Vd(s,t,e){let i=t.near,n=new nn(4e5,4e5,1,1);n.rotateX(-Math.PI/2);let r={uTime:{value:0},uWaves:{value:gv(s)},uDepth:{value:e},uDepthRect:{value:new de(i.x0,i.y0,i.x1-i.x0,i.y1-i.y0)},uWaveAmp:{value:.55}},a=new Ce({color:406090,roughness:.055,metalness:0,transparent:!0,envMapIntensity:1});a.onBeforeCompile=c=>{Object.assign(c.uniforms,r),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSeaPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSeaPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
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
        #include <opaque_fragment>`)},a.customProgramCacheKey=()=>"sea-v1";let o=new Jt(n,a);return o.name="mare",o.receiveShadow=!0,o.renderOrder=2,o.frustumCulled=!1,{mesh:o,uniforms:r}}function eh(s,t,e,i){let n=[t[0]-s[0],t[1]-s[1],t[2]-s[2]],r=[i[0]-e[0],i[1]-e[1],i[2]-e[2]],a=[s[0]-e[0],s[1]-e[1],s[2]-e[2]],o=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],c=r[0]*r[0]+r[1]*r[1]+r[2]*r[2],l=r[0]*a[0]+r[1]*a[1]+r[2]*a[2],h,u;if(o<=1e-9&&c<=1e-9)h=u=0;else if(o<=1e-9)h=0,u=ct(l/c,0,1);else{let v=n[0]*a[0]+n[1]*a[1]+n[2]*a[2];if(c<=1e-9)u=0,h=ct(-v/o,0,1);else{let g=n[0]*r[0]+n[1]*r[1]+n[2]*r[2],m=o*c-g*g;h=m!==0?ct((g*l-v*c)/m,0,1):0,u=(g*h+l)/c,u<0?(u=0,h=ct(-v/o,0,1)):u>1&&(u=1,h=ct((g-v)/o,0,1))}}let d=s[0]+n[0]*h-(e[0]+r[0]*u),p=s[1]+n[1]*h-(e[1]+r[1]*u),f=s[2]+n[2]*h-(e[2]+r[2]*u);return Math.sqrt(d*d+p*p+f*f)}var En=200,Jo=class{constructor(t,e){this.terrain=t,this.lines=e.lines||[],this.grid=new Map,this.towers=[],this.group=new Re,this.group.name="linee-elettriche",this.build()}addSeg(t,e,i){let n={a:t,b:e,kind:i},r=Math.floor(Math.min(t[0],e[0])/En),a=Math.floor(Math.max(t[0],e[0])/En),o=Math.floor(Math.min(t[1],e[1])/En),c=Math.floor(Math.max(t[1],e[1])/En);for(let l=r;l<=a;l++)for(let h=o;h<=c;h++){let u=l+","+h,d=this.grid.get(u);d||this.grid.set(u,d=[]),d.push(n)}}build(){let t=[],e=[],i=this.terrain;for(let o of this.lines){let c=o.pts.map(v=>[v[0],v[1],Math.max(i.height(v[0],v[1]),0)]);if(c.length<2)continue;let l=o.kind==="hv",h=o.tower,u=l?[[-4.6,.7*h],[4.6,.7*h],[3.4,.86*h],[0,h]]:[[-.75,h],[0,h+.35],[.75,h]],d=[];for(let v=0;v<c.length;v++){let g=c[Math.max(0,v-1)],m=c[Math.min(c.length-1,v+1)],x=m[0]-g[0],M=m[1]-g[1],y=Math.hypot(x,M)||1;d.push([x/y,M/y])}let p=c.map((v,g)=>{let[m,x]=d[g],M=x,y=-m;return u.map(([w,b])=>[v[0]+M*w,v[1]+y*w,v[2]+b])});c.forEach((v,g)=>{this.towers.push({x:v[0],y:v[1],z0:v[2],z1:v[2]+h+1,r:l?4.5:1});let[m,x]=d[g],M=x,y=-m,w=(_,T,I)=>[v[0]+M*_+m*T,v[1]+y*_+x*T,v[2]+I],b=(_,T)=>{e.push(_,T)};if(l){let I=(D,F)=>[w(-D,-D,F),w(D,-D,F),w(D,D,F),w(-D,D,F)],L=[0,.22,.42,.58,.7,.86,1].map(D=>D*h).map(D=>I(3.2+(.8-3.2)*(D/h),D));for(let D=0;D<L.length;D++)for(let F=0;F<4;F++)b(L[D][F],L[D][(F+1)%4]),D+1<L.length&&(b(L[D][F],L[D+1][F]),b(L[D][F],L[D+1][(F+1)%4]));for(let[D,F]of u.slice(0,3))b(w(0,0,F),w(D,0,F)),b(w(D*.2,0,F+1.6),w(D,0,F)),b(w(D,0,F),w(D,0,F-1.6))}else b(w(0,0,0),w(0,0,h+.6)),b(w(-.9,0,h),w(.9,0,h))});let f=l?.03:.02;for(let v=0;v<c.length-1;v++){let g=Math.hypot(c[v+1][0]-c[v][0],c[v+1][1]-c[v][1]),m=ct(g*f,1,l?22:8),x=Math.max(4,Math.min(16,Math.round(g/30)));for(let M=0;M<u.length;M++){let y=p[v][M],w=p[v+1][M],b=y;for(let _=1;_<=x;_++){let T=_/x,I=y[0]+(w[0]-y[0])*T,C=y[1]+(w[1]-y[1])*T,L=y[2]+(w[2]-y[2])*T-4*m*T*(1-T);L=Math.max(L,Math.max(i.height(I,C),0)+(l?8:5));let D=[I,C,L];t.push(b,D),this.addSeg(b,D,o.kind),b=D}}}}let n=o=>{let c=new Float32Array(o.length*3);return o.forEach((l,h)=>{c[h*3]=l[0],c[h*3+1]=l[2],c[h*3+2]=-l[1]}),c},r=new ce;r.setAttribute("position",new ve(n(t),3)),this.cables=new tn(r,new Oi({color:2829616,transparent:!0,opacity:.9}));let a=new ce;a.setAttribute("position",new ve(n(e),3)),this.towerMesh=new tn(a,new Oi({color:6119782})),this.cables.frustumCulled=!1,this.towerMesh.frustumCulled=!1,this.group.add(this.cables,this.towerMesh)}collide(t,e,i,n,r){let a=Math.sin(n),c=Math.cos(n),l=-a,h=[t,e,i+.9],u=[t,e,i+1+r.lines],d=r.span*.4,p=[u[0]-c*d,u[1]-l*d,u[2]-r.lines*.22],f=[u[0]+c*d,u[1]+l*d,u[2]-r.lines*.22],v=new Set;for(let g of[h,u,p,f])v.add(Math.floor(g[0]/En)+","+Math.floor(g[1]/En));for(let g of v){let m=this.grid.get(g);if(m){for(let x of m)if(!(Math.abs(x.a[2]-i)>60&&Math.abs(x.b[2]-i)>60)&&(eh(h,u,x.a,x.b)<.8||eh(p,f,x.a,x.b)<.8))return{what:x.kind==="hv"?"cavi dell'alta tensione":"cavi della media tensione"}}}for(let g of this.towers)if(Math.abs(g.x-t)<8&&Math.abs(g.y-e)<8&&i<g.z1&&Math.hypot(g.x-t,g.y-e)<g.r)return{what:"un traliccio"};return null}nearestDistance(t,e,i){let n=1/0,r=Math.floor(t/En),a=Math.floor(e/En);for(let o=r-1;o<=r+1;o++)for(let c=a-1;c<=a+1;c++){let l=this.grid.get(o+","+c);if(l)for(let h of l)n=Math.min(n,eh([t,e,i],[t,e,i],h.a,h.b))}return n}};var Is=.98;var ih=.2,xv=1.5;function vv(s){return ct(.58+.0075*(20-s),.45,.92)}var Ls={tmax:22,amp:9,td:10,t1500:8,lapse:.75,lapseUp:.62,invBase:1900,invThick:200,invDT:3,w0dir:90,w0kmh:5,w1dir:270,w1kmh:10,w2dir:270,w2kmh:20,veilAm:0,veilPm:.1,tsea:17,breeze:1,dTd:.2,dT1500:0},nh={blu:{label:"Blu stabile",p:{tmax:21,amp:9,td:2,t1500:10,lapse:.62,lapseUp:.55,invBase:1300,invThick:250,invDT:4,w0kmh:4,w1kmh:8,w2kmh:15,veilAm:0,veilPm:0,dTd:0,dT1500:.1}},piatti:{label:"Cumuli piatti",p:{tmax:22,amp:9,td:12,t1500:8.5,lapse:.74,lapseUp:.6,invBase:1800,invThick:250,invDT:4,w0kmh:5,w1kmh:10,w2kmh:18,veilAm:0,veilPm:.05,dTd:.1,dT1500:0}},buona:{label:"Bella termica",p:{tmax:24,amp:11,td:8,t1500:7,lapse:.82,lapseUp:.62,invBase:2600,invThick:200,invDT:2.5,w0kmh:6,w1kmh:10,w2kmh:18,veilAm:0,veilPm:.05,dTd:.1,dT1500:-.1}},sovra:{label:"Sovrasviluppo",p:{tmax:26,amp:10,td:14,t1500:9,lapse:.88,lapseUp:.78,invBase:4200,invThick:150,invDT:.5,w0kmh:5,w1kmh:8,w2kmh:12,veilAm:0,veilPm:.15,dTd:.4,dT1500:-.3}},velata:{label:"Velata",p:{tmax:20,amp:6,td:9,t1500:8,lapse:.72,lapseUp:.6,invBase:2e3,invThick:200,invDT:2,w0kmh:6,w1kmh:12,w2kmh:25,veilAm:.35,veilPm:.8,dTd:.2,dT1500:0}},ventosa:{label:"Ventosa",p:{tmax:21,amp:7,td:6,t1500:8,lapse:.75,lapseUp:.62,invBase:2200,invThick:200,invDT:2,w0dir:300,w0kmh:18,w1dir:300,w1kmh:30,w2dir:290,w2kmh:45,veilAm:0,veilPm:.1,dTd:0,dT1500:0}}};function Ds(s){return 19.5-5*Math.cos(2*Math.PI*(s-45)/365)}function Ko(s,t){let e=(s+180)*Lt,i=t/3.6;return[i*Math.sin(e),i*Math.cos(e)]}var jo=class{constructor(t){this.p={...Ls,...t||{}},this.minutes=750,this.sunElev=45,this.cache=null}set(t){Object.assign(this.p,t),this.cache=null}hour(){return this.minutes/60}surfaceT(t=this.minutes){let e=this.p,i=t/60,n=this.veilAt(t),r=e.tmax-3.5*n,a=r-e.amp*(1-.4*n),o;return i<6.5?o=0:i<14.5?o=.5-.5*Math.cos(Math.PI*(i-6.5)/8):o=1-.45*Gt(14.5,21,i),a+(r-a)*o}tdAt(t=this.minutes){return this.p.td+this.p.dTd*(t/60-12)}t1500At(t=this.minutes){return this.p.t1500+this.p.dT1500*(t/60-12)}veilAt(t=this.minutes){let e=t/60;return ct(Rs(this.p.veilAm,this.p.veilPm,Gt(9,17,e)),0,1)}envT(t,e=this.minutes){let i=this.p,n=i.invBase+i.invThick,r=o=>i.invDT*ct((o-i.invBase)/Math.max(10,i.invThick),0,1),a=o=>i.lapse*Math.min(o,n)+(i.lapseUp??i.lapse)*Math.max(0,o-n);return this.t1500At(e)-(a(t)-a(1500))/100+r(t)-r(1500)}parcel(t,e,i=0,n=this.minutes){let r=Math.max(0,(t-e)/(Is-ih)*100),a=i,o=null,c=null,l=20,h=650,u=new Float32Array(h+2),d=t;for(let x=0;x<=h+1;x++){u[x]=d;let M=x*l;d-=(M<r?Is:vv(d))*l/100}let p=x=>{let M=ct(x/l,0,h-.001),y=M|0;return u[y]+(u[y+1]-u[y])*(M-y)},f=p(i)-this.envT(i,n);if(f<=0)return{lcl:r,top:i,cloudTop:null,startEx:f,cu:!1,depth:0,Tp:p};let v=20,g=f;for(a=i+v;a<13e3;a+=v){let x=p(a)-this.envT(a,n);if(x<=0){let M=a-v*(x/(x-g));if(M<=r){o=M;break}c=M,o=r;break}g=x}o===null&&(o=r,c=13e3);let m=c!==null&&c>r+30;return{lcl:r,top:m?r:o,dryTop:m?r:o,cloudTop:m?c:null,startEx:f,cu:m,depth:m?c-r:0,Tp:p}}diag(t=this.minutes,e=this.sunElev){let i=this.surfaceT(t),n=Math.min(this.tdAt(t),i),r=i+xv,a=this.parcel(r,n,0,t),o=this.veilAt(t),l=.3*(Math.pow(Math.max(0,Math.sin(e*Lt)),1.25)*(1-.75*o)),h=a.top,u=h>50?Math.cbrt(.034*l*h):0,d=a.cu?1-Gt(0,500,this.p.invBase-a.lcl):0,p=a.cu?ct(d*Gt(.5,3.5,this.p.invDT)*(.6+.4*Gt(400,0,a.depth)),0,1):0,f;return h<150||u<.4?f="stabile, termica assente o debolissima":a.cu?a.depth<350?f=p>.5?"cumuli piatti che si allargano":"cumuli piatti":a.depth<1500?f=p>.5?"cumuli che si allargano e coprono":"cumuli":a.depth<3500?f="cumuli sviluppati (congestus)":f="sovrasviluppo: rischio temporale":f="termiche blu, senza cumuli",{minutes:t,Ts:i,Td:n,T0:r,lcl:a.lcl,zi:h,cu:a.cu,cloudTop:a.cloudTop,depth:a.depth,wstar:u,flux:l,veil:o,spread:p,sky:f,startEx:a.startEx,Tp:a.Tp}}freeWind(t){let e=this.p,i=Ko(e.w0dir,e.w0kmh*1.45),n=Ko(e.w1dir,e.w1kmh),r=Ko(e.w2dir,e.w2kmh);if(t<=1e3){let o=ct(t/1e3,0,1);return[Rs(i[0],n[0],o),Rs(i[1],n[1],o)]}let a=ct((t-1e3)/1500,0,1);return[Rs(n[0],r[0],a),Rs(n[1],r[1],a)]}surfaceWind(){return Ko(this.p.w0dir,this.p.w0kmh)}breeze(t=this.minutes,e=120){if(!this.p.breeze)return{k:0,max:0};let n=this.surfaceT(t)-(this.p.tsea??Ds(e)),r=t/60,a=Gt(1.5,8,n)*Gt(9,12,r)*(1-Gt(17.5,20,r)),[o]=this.surfaceWind();return a*=ct(1-Math.max(0,o)/6,.15,1),{k:a,max:1.5+3*a,dT:n}}forecast(t,e=8,i=18){let n=[];for(let r=e;r<=i;r+=.5){let a=r*60,o=this.diag(a,t(a));n.push({h:r,...o,br:this.breeze(a).max*this.breeze(a).k})}return n}};function Qo(s,t,e){let i=[],n=t.p.w1kmh,r=t.p.w0kmh,a=0;s.wstar>.4&&(a+=ct((s.wstar-.4)/2,0,1)*2),s.zi>600&&(a+=ct((s.zi-600)/1200,0,1)),n>25||r>20?(i.push("vento forte in quota: termiche spezzate, attenzione al sottovento"),a-=1.5):n>18&&i.push("vento sostenuto in quota"),s.depth>3500?(i.push("sviluppo verticale: rischio temporale e risucchio"),a-=2):s.depth>1500&&i.push("cumuli alti: occhio al risucchio sotto la base"),s.spread>.5&&i.push("i cumuli tendono a coprire il sole"),s.veil>.5&&i.push("velature: riscaldamento ridotto"),e>16&&i.push(`brezza forte in atterraggio (${Math.round(e)} km/h)`);let o=s.wstar*1.15,c=s.zi<150||s.wstar<.4?"nessuna termica sfruttabile":o<1?"termica debole":o<2?"termica moderata":o<3?"termica buona":"termica forte",l=a>2?"giornata buona":a>1?"giornata volabile":a>0?"volabile, ma povera":"poco volabile";return a<-.5&&(l="sconsigliata"),{verdict:l,term:c,climb:o,notes:i}}var Pe=90,Xd={[fe.SEA]:0,[fe.BEACH]:.6,[fe.TOWN]:.9,[fe.CROP]:.62,[fe.GRASS]:.75,[fe.SCRUB]:.7,[fe.WOOD]:.42,[fe.ROCK]:1,[fe.GRAVEL]:.88,[fe.ROAD]:.95,[fe.RAIL]:.9,[fe.PITCH]:.8},_v=new Set([fe.CROP,fe.GRASS,fe.SCRUB]);function qd(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function sh(s,t,e,i){let n=Math.ceil(i*2.5),r=[],a=0;for(let l=-n;l<=n;l++){let h=Math.exp(-(l*l)/(2*i*i));r.push(h),a+=h}for(let l=0;l<r.length;l++)r[l]/=a;let o=new Float32Array(s.length),c=new Float32Array(s.length);for(let l=0;l<e;l++)for(let h=0;h<t;h++){let u=0;for(let d=-n;d<=n;d++)u+=s[l*t+ct(h+d,0,t-1)]*r[d+n];o[l*t+h]=u}for(let l=0;l<e;l++)for(let h=0;h<t;h++){let u=0;for(let d=-n;d<=n;d++)u+=o[ct(l+d,0,e-1)*t+h]*r[d+n];c[l*t+h]=u}return c}function Wd(s,t,e){let n=new Float32Array(t*e);for(let o=0;o<n.length;o++)n[o]=s[o]?0:1e9;let r=Pe,a=Pe*1.4142;for(let o=0;o<e;o++)for(let c=0;c<t;c++){let l=o*t+c;c>0&&(n[l]=Math.min(n[l],n[l-1]+r)),o>0&&(n[l]=Math.min(n[l],n[l-t]+r)),c>0&&o>0&&(n[l]=Math.min(n[l],n[l-t-1]+a)),c<t-1&&o>0&&(n[l]=Math.min(n[l],n[l-t+1]+a))}for(let o=e-1;o>=0;o--)for(let c=t-1;c>=0;c--){let l=o*t+c;c<t-1&&(n[l]=Math.min(n[l],n[l+1]+r)),o<e-1&&(n[l]=Math.min(n[l],n[l+t]+r)),c<t-1&&o<e-1&&(n[l]=Math.min(n[l],n[l+t+1]+a)),c>0&&o<e-1&&(n[l]=Math.min(n[l],n[l+t-1]+a))}return n}var rh=class{constructor(t){let e=t.near;this.x0=e.x0,this.y0=e.y0,this.nx=Math.floor((e.x1-e.x0)/Pe)+1,this.ny=Math.floor((e.y1-e.y0)/Pe)+1;let i=this.nx*this.ny;this.h=new Float32Array(i),this.cls=new Uint8Array(i);for(let l=0;l<this.ny;l++)for(let h=0;h<this.nx;h++){let u=this.x0+h*Pe,d=this.y0+l*Pe,p=0;for(let f=-1;f<=1;f++)for(let v=-1;v<=1;v++)p+=e.height(u+f*30,d+v*30);this.h[l*this.nx+h]=p/9,this.cls[l*this.nx+h]=t.landClass(u,d)}this.hs=sh(this.h,this.nx,this.ny,2),this.hs1=sh(this.h,this.nx,this.ny,1),this.gx=new Float32Array(i),this.gy=new Float32Array(i),this.nrm=new Float32Array(i*3),this.lap=new Float32Array(i);for(let l=0;l<this.ny;l++)for(let h=0;h<this.nx;h++){let u=l*this.nx+h,d=(g,m,x)=>g[ct(x,0,this.ny-1)*this.nx+ct(m,0,this.nx-1)];this.gx[u]=(d(this.hs,h+1,l)-d(this.hs,h-1,l))/(2*Pe),this.gy[u]=(d(this.hs,h,l+1)-d(this.hs,h,l-1))/(2*Pe);let p=(d(this.h,h+1,l)-d(this.h,h-1,l))/(2*Pe),f=(d(this.h,h,l+1)-d(this.h,h,l-1))/(2*Pe),v=Math.hypot(p,f,1);this.nrm[u*3]=-p/v,this.nrm[u*3+1]=-f/v,this.nrm[u*3+2]=1/v,this.lap[u]=(d(this.hs1,h+1,l)+d(this.hs1,h-1,l)+d(this.hs1,h,l+1)+d(this.hs1,h,l-1)-4*d(this.hs1,h,l))/(Pe*Pe)}let n=new Uint8Array(i),r=new Uint8Array(i);for(let l=0;l<i;l++)n[l]=this.cls[l]===fe.SEA||this.h[l]<.05?1:0,r[l]=1-n[l];let a=Wd(r,this.nx,this.ny),o=Wd(n,this.nx,this.ny);this.sd=new Float32Array(i);for(let l=0;l<i;l++)this.sd[l]=n[l]?-a[l]:o[l];let c=sh(this.sd,this.nx,this.ny,3);this.cx=new Float32Array(i),this.cy=new Float32Array(i);for(let l=0;l<this.ny;l++)for(let h=0;h<this.nx;h++){let u=l*this.nx+h,d=(g,m)=>c[ct(m,0,this.ny-1)*this.nx+ct(g,0,this.nx-1)],p=d(h+1,l)-d(h-1,l),f=d(h,l+1)-d(h,l-1),v=Math.hypot(p,f)||1;this.cx[u]=p/v,this.cy[u]=f/v}this.sea=n}inside(t,e){return t>=this.x0&&e>=this.y0&&t<=this.x0+(this.nx-1)*Pe&&e<=this.y0+(this.ny-1)*Pe}sample(t,e,i){let n=(e-this.x0)/Pe,r=(i-this.y0)/Pe;n=ct(n,0,this.nx-1.001),r=ct(r,0,this.ny-1.001);let a=n|0,o=r|0,c=n-a,l=r-o,h=o*this.nx+a,u=this.nx;return(t[h]*(1-c)+t[h+1]*c)*(1-l)+(t[h+u]*(1-c)+t[h+u+1]*c)*l}shadowed(t,e,i,n){if(n<=.01)return!0;let r=t%this.nx,a=t/this.nx|0,o=this.h[t]+5,c=Math.hypot(e,i)||1e-6,l=e/c,h=i/c,u=n/c;for(let d=Pe;d<6e3;d+=Pe){let p=Math.round(r+l*d/Pe),f=Math.round(a+h*d/Pe);if(p<0||f<0||p>=this.nx||f>=this.ny)return!1;if(this.h[f*this.nx+p]>o+u*d)return!0}return!1}pickSources(t=240,e=420,i=7){let n=qd(i),r=[];for(let o=2;o<this.ny-2;o++)for(let c=2;c<this.nx-2;c++){let l=o*this.nx+c;if(this.sea[l]||this.sd[l]<120)continue;let h=0,u=0;for(let v=-1;v<=1;v++)for(let g=-1;g<=1;g++)h+=Xd[this.cls[l+v*this.nx+g]]??.6,u++;h/=u;let d=ct(-this.lap[l]*900,0,1.5),p=Math.hypot(this.gx[l],this.gy[l]),f=h*(.3+d)*(.65+.35*Gt(.08,.45,p))*(.85+.3*n());r.push({k:l,i:c,j:o,score:f,e:h})}r.sort((o,c)=>c.score-o.score);let a=[];for(let o of r){if(a.length>=t)break;let c=this.x0+o.i*Pe,l=this.y0+o.j*Pe;if(a.some(u=>(u.x-c)**2+(u.y-l)**2<e*e))continue;let h=[];for(let u=-3;u<=3;u++)for(let d=-3;d<=3;d++){if(u*u+d*d>10)continue;let p=o.i+d,f=o.j+u;p<0||f<0||p>=this.nx||f>=this.ny||h.push(f*this.nx+p)}a.push({x:c,y:l,h:this.h[o.k],eff:o.e,cells:h,k:o.k,score:o.score})}return a}},ah=class{constructor(t,e,i,n){this.src=t,this.x=t.x+(n()-.5)*60,this.y=t.y+(n()-.5)*60,this.z0=t.h,this.born=e,this.cutoff=null,this.flux=i,this.phase=n()*10,this.rmul=.85+.35*n(),this.cloud=null,this.id=Math.floor(n()*1e9)}},tl=class{constructor(t,e,i=11){this.terrain=t,this.day=e,this.ta=new rh(t),this.sources=this.ta.pickSources(),this.rnd=qd(i);for(let n of this.sources)n.E=this.rnd()*.5,n.thr=1,n.insol=0,n.active=null,n.flux=0,n.top=0;this.thermals=[],this.clouds=[],this.t=0,this.insolTimer=0,this.lastSun=[0,0,0],this.diag=null,this.windShear=1,this.dryness=0,this.breeze={k:0,max:0}}updateInsolation(t){let[e,i,n]=t,r=this.ta;for(let a of this.sources){let o=0;for(let c of a.cells){let l=r.nrm[c*3]*e+r.nrm[c*3+1]*i+r.nrm[c*3+2]*n;l<=0||r.shadowed(c,e,i,n)||(o+=l*(Xd[r.cls[c]]??.6)*(_v.has(r.cls[c])?.8+.35*this.dryness:1))}a.insol=o/a.cells.length}this.lastSun=[e,i,n]}meanWind(t,e){let i=(t+e)/2;return this.day.freeWind(i)}columnCenter(t,e,i){let n=t.rise||1.5,r=Math.max(0,e-t.z0),a=this.meanWind(t.z0,e);return i[0]=t.x+a[0]*r/n,i[1]=t.y+a[1]*r/n,i}update(t,e,i){this.t+=t;let n=this.day,r=this.diag;if(!r)return;this.insolTimer-=t;let a=Math.abs(e[0]-this.lastSun[0])+Math.abs(e[1]-this.lastSun[1])+Math.abs(e[2]-this.lastSun[2]);(this.insolTimer<=0||a>.02)&&(this.updateInsolation(e),this.insolTimer=90);let o=n.freeWind(1e3),c=Math.hypot(o[0],o[1]);this.windShear=1-.65*Gt(6,12,c);let l=1-.75*r.veil,h=Gt(1,15,Math.asin(ct(e[2],-1,1))/Lt),u=this.breeze;for(let f of this.sources){let v=i?i(f.x,f.y):0,g=this.ta.sd[f.k],m=u.k*(1-Gt(600,1500+3500*u.k,g))*.75,x=.34*f.insol*l*h*(1-.85*v)*(1-m);f.flux=x;let M=ct((f.insol-.45)*2.2,-.6,1),w=r.T0+M-Is*f.h/100-n.envT(f.h);if(f.active){f.E-=t/f.activeDur,(f.E<=0||w<.2)&&(f.active.cutoff=this.t,f.active=null,f.E=0);continue}if(w<.25||r.zi-f.h<180){f.E=Math.max(0,f.E-t/1200);continue}if(f.E+=x*t/(.34*.55*720),f.E>=f.thr){let b=new ah(f,this.t,x,this.rnd),_=Math.min(r.zi+M*60,r.zi+120);b.top=_,b.lcl=r.lcl,b.cu=r.cu,b.cloudTop=r.cloudTop,b.wstar=Math.cbrt(.034*Math.max(x,.02)*Math.max(80,_-f.h))*this.windShear,b.rise=Math.max(.9,.62*b.wstar),f.active=b,f.activeDur=360+420*this.rnd(),f.E=1,f.thr=.75+.6*this.rnd(),this.thermals.push(b)}}let d=[];for(let f of this.thermals){f.top=Math.max(f.z0+100,r.zi),f.lcl=r.lcl,f.cu=r.cu,f.cloudTop=r.cloudTop;let v=f.z0+f.rise*(this.t-f.born),g=f.cutoff===null?f.z0:f.z0+f.rise*(this.t-f.cutoff);if(f.front=v,f.base=g,f.cu&&!f.cloud&&!f.noCloud&&v>=f.lcl-20){let m=[0,0];this.columnCenter(f,f.lcl,m);let x=ct(.25+f.flux*2.2+.4*r.spread+.25*Gt(300,1500,r.depth),.2,.95),M=this.clouds.find(y=>y.fed&&y.a>.2&&Math.hypot(y.x-m[0],y.y-m[1])<y.R*1.1);M?f.cloud=M:this.rnd()<x?(f.cloud={x:m[0],y:m[1],base:f.lcl,born:this.t,g:0,a:0,R:0,H:0,fed:!0,seed:f.id,Rmax:ct(90+.16*Math.min(r.depth,2500)+320*f.flux,80,480)*(1+1.5*r.spread),depth:r.depth},this.clouds.push(f.cloud)):f.noCloud=!0}if(f.cloud){let m=f.cloud;if(m.depth=r.depth,m.base=r.lcl,f.cutoff===null||g<f.lcl){let x=[0,0];this.columnCenter(f,f.lcl,x),m.x+=(x[0]-m.x)*Math.min(1,t/20),m.y+=(x[1]-m.y)*Math.min(1,t/20),m.fed=!0}else m.fed=!1}if(g>f.top+50){f.cloud&&(f.cloud.fed=!1);continue}d.push(f)}this.thermals=d;let p=[];for(let f of this.clouds){let v=n.freeWind(f.base+f.H*.4);f.fed||(f.x+=v[0]*t,f.y+=v[1]*t),f.fed?(f.g=Math.min(1,f.g+t/240),f.a=Math.min(1,f.a+t/120),f.dying=0):(f.dying=(f.dying||0)+t,f.dying>120&&(f.a-=t/(240+260*r.spread)),f.g=Math.min(1.25,f.g+t/(900/(.3+r.spread)))),f.R=f.Rmax*(.25+.75*f.g),f.H=Math.max(40,Math.min(f.depth,3500)*Math.pow(Math.min(f.g,1),.7)),(f.a>0||f.fed)&&p.push(f)}this.clouds=p}vertical(t,e,i,n){let r=0,a=[0,0],o=this.t,c=0;for(let l of this.thermals){if(Math.abs(l.x-t)>4500||Math.abs(l.y-e)>4500)continue;let h=Math.max(l.z0,l.base),u=l.cu?Math.max(l.front,0):Math.min(l.front,l.top);if(i<h-30||i>u+60)continue;let d=l.cu?l.lcl:l.top,p=Math.max(60,d-l.z0),f=ct((i-l.z0)/p,0,1.4);this.columnCenter(l,Math.min(i,d+200),a);let v=Math.hypot(t-a[0],e-a[1]),g=.102*Math.cbrt(Math.min(f,1))*(1-.25*Math.min(f,1))*p,m=ct(1*g+25,30,180)*l.rmul;if(v>m*3.4)continue;let x,M=l.cloud?ct(l.cloud.g*1.4,0,1)*l.cloud.a:0;if(f<=1){if(x=1.6*Math.cbrt(Math.max(f,.004))*(1-.88*f*f),l.cu&&l.cloud){let I=M*ct(l.cloud.depth/1400,.25,1.2)*Gt(.72,1,f);x+=.75*I,c=Math.max(c,I)}}else if(l.cu&&l.cloud&&i<l.lcl+l.cloud.H){let I=(i-l.lcl)/Math.max(50,l.cloud.H);x=(.6+.5*ct(l.cloud.depth/1500,0,1))*(1-I)*M+.1}else x=.19*Math.max(0,1-(f-1)*6);let y=Gt(h-30,h+40,i)*(1-Gt(u-40,u+60,i)),w=o-l.born,b=.88+.12*Math.sin(o*.21+l.phase)*Math.sin(o*.053+l.phase*2),_=1.8*l.wstar*x*y*b*Gt(0,60,w),T=v/m;r+=_*(Math.exp(-T*T)-.15*Math.exp(-((T-2.1)**2)/.8)),T<2&&(r+=.22*_*Math.sin(o*1.9+t*.05+l.phase)*Math.sin(o*1.3-e*.04)*Gt(.3,1.2,T))}return n&&(n.v=c),r}cloudDensity(t,e,i){let n=0;for(let r of this.clouds){if(i<r.base-5||i>r.base+r.H+20)continue;let a=(i-r.base)/Math.max(r.H,1),o=r.R*Math.pow(Math.max(.05,1-a*a),.5),c=Math.hypot(t-r.x,e-r.y);c<o&&(n=Math.max(n,r.a*Gt(o,o*.6,c)))}return n}shadeAt(t,e,i){let[n,r,a]=i;if(a<.05)return 1;let o=0,c=Math.max(this.terrain.height(t,e),0);for(let l of this.clouds){let h=l.base+l.H*.3-c;if(h<=0)continue;let u=t+n/a*h,d=e+r/a*h,p=Math.hypot(u-l.x,d-l.y);p<l.R&&(o=Math.max(o,l.a*Gt(l.R,l.R*.55,p)*ct(.5+l.H/600,.5,1)))}return o}};var Mi={NONE:0,TREE:1,BUILDING:2,URBAN:3},el=new Uint8Array(512);{let s=1234567,t=Array.from({length:256},(e,i)=>i);for(let e=255;e>0;e--){s=s*16807%2147483647;let i=s%(e+1);[t[e],t[i]]=[t[i],t[e]]}for(let e=0;e<512;e++)el[e]=t[e&255]}var oh=s=>s*s*(3-2*s);function Yd(s,t,e){let i=Math.floor(s),n=Math.floor(t),r=Math.floor(e),a=oh(s-i),o=oh(t-n),c=oh(e-r),l=i&255,h=n&255,u=r&255,d=(b,_,T)=>el[el[el[b]+_]+T]/127.5-1,p=l+1&255,f=h+1&255,v=u+1&255,g=d(l,h,u)+(d(p,h,u)-d(l,h,u))*a,m=d(l,f,u)+(d(p,f,u)-d(l,f,u))*a,x=d(l,h,v)+(d(p,h,v)-d(l,h,v))*a,M=d(l,f,v)+(d(p,f,v)-d(l,f,v))*a,y=g+(m-g)*o,w=x+(M-x)*o;return y+(w-y)*c}function Si(s,t,e){return(Yd(s,t,e)+.5*Yd(s*2.03+17.1,t*2.03-9.3,e*2.03+4.7))*2.41}var il=class{constructor(t){this.terrain=t;let e=5;this.d=e,this.x0=pi.x0,this.y0=pi.y0,this.nx=Math.ceil((pi.x1-pi.x0)/e),this.ny=Math.ceil((pi.y1-pi.y0)/e),this.h=new Uint8Array(this.nx*this.ny),this.k=new Uint8Array(this.nx*this.ny),this.buildings=0,this.fillFromLandcover()}inside(t,e){return t>=this.x0&&e>=this.y0&&t<this.x0+this.nx*this.d&&e<this.y0+this.ny*this.d}fillFromLandcover(){let t=this.terrain,e=t.near;for(let i=0;i<this.ny;i++){let n=this.y0+(i+.5)*this.d,r=Math.round((n-e.y0)/e.dx);for(let a=0;a<this.nx;a++){let o=this.x0+(a+.5)*this.d,c=Math.round((o-e.x0)/e.dx),l=t.landcover[r*e.nx+c],h=i*this.nx+a,u=(a*73856093^i*19349663)&1023;l===fe.WOOD?(this.h[h]=7+u%6,this.k[h]=Mi.TREE):l===fe.TOWN?(this.h[h]=6,this.k[h]=Mi.URBAN):(this.h[h]=0,this.k[h]=0)}}}setBuildings(t){for(let i=0;i<this.k.length;i++)this.k[i]===Mi.URBAN&&(this.k[i]=0,this.h[i]=0);let e=this.d;for(let i of t){let n=i.ring,r=1/0,a=-1/0,o=1/0,c=-1/0;for(let v=0;v<n.length;v+=2)r=Math.min(r,n[v]),a=Math.max(a,n[v]),o=Math.min(o,n[v+1]),c=Math.max(c,n[v+1]);let l=Math.max(0,Math.floor((r-this.x0)/e)),h=Math.min(this.nx-1,Math.floor((a-this.x0)/e)),u=Math.max(0,Math.floor((o-this.y0)/e)),d=Math.min(this.ny-1,Math.floor((c-this.y0)/e)),p=Math.min(255,Math.round(i.h)),f=0;for(let v=u;v<=d;v++){let g=this.y0+(v+.5)*e;for(let m=l;m<=h;m++){let x=this.x0+(m+.5)*e;if(yv(x,g,n)){let M=v*this.nx+m;(this.k[M]!==Mi.BUILDING||this.h[M]<p)&&(this.h[M]=p,this.k[M]=Mi.BUILDING),f++}}}if(!f&&l<=h&&u<=d){let v=(u+d>>1)*this.nx+(l+h>>1);this.h[v]=Math.max(this.h[v],p),this.k[v]=Mi.BUILDING}}this.buildings=t.length}at(t,e,i){if(this.inside(t,e)){let r=Math.floor((e-this.y0)/this.d)*this.nx+Math.floor((t-this.x0)/this.d);return i.h=this.h[r],i.k=this.k[r],i}let n=this.terrain.landClass(t,e);return n===fe.WOOD?(i.h=9,i.k=Mi.TREE):n===fe.TOWN?(i.h=6,i.k=Mi.URBAN):(i.h=0,i.k=0),i}buildingHeight(t,e){if(!this.inside(t,e))return 0;let i=Math.floor((e-this.y0)/this.d)*this.nx+Math.floor((t-this.x0)/this.d);return this.k[i]===Mi.BUILDING?this.h[i]:0}};function yv(s,t,e){let i=!1;for(let n=0,r=e.length-2;n<e.length;r=n,n+=2){let a=e[n],o=e[n+1],c=e[r],l=e[r+1];o>t!=l>t&&s<(c-a)*(t-o)/(l-o+1e-12)+a&&(i=!i)}return i}var Nr=[];for(let s=3;s<60;s+=4)Nr.push(s);for(let s=62;s<160;s+=8)Nr.push(s);for(let s=165;s<=320;s+=15)Nr.push(s);var $d=[4,9,14,20,27,35];function lh(s,t,e,i,n,r,a,o,c){c.sig=0,c.def=0,c.wm=0,c.H=0,c.kind=0,c.L=10;let l=Math.hypot(r,a);if(l<.8)return c;let h=r/l,u=a/l,d={h:0,k:0},p=7*o;for(let f=0;f<Nr.length;f++){let v=Nr[f],g=e-h*v,m=i-u*v;s.at(g,m,d);let x=d.h;if(x<2.5||v>26*x)continue;let M=n-Math.max(t.height(g,m),0),y=x*(1.15+.85*Gt(0,5,v/x)-.35*Gt(8,25,v/x));if(M>y||M<-2)continue;let w=v/x,b=d.k===Mi.BUILDING?1:d.k===Mi.URBAN?.75:.6,_=1-Gt(.55*y,y,M),T=.42*l*Math.exp(-w/p)*_*b;T>c.sig&&(c.sig=T,c.H=x,c.kind=d.k,c.L=ct(.7*x,4,22)),c.def=Math.max(c.def,.75*Math.exp(-w/(3.5*o))*_*b),c.wm=Math.min(c.wm,-.2*l*Math.exp(-(((w-2.2)/1.4)**2))*_*b)}for(let f=0;f<$d.length;f++){let v=$d[f],g=e+h*v,m=i+u*v;s.at(g,m,d);let x=d.h;if(x<4||d.k===Mi.TREE||v>2*x)continue;let M=n-Math.max(t.height(g,m),0);M>1.4*x||M<0||(c.wm=Math.max(c.wm,.25*l*(1-v/(2*x))*(1-Gt(.8*x,1.4*x,M))))}return c}var nl=class{constructor(t,e,i=256,n=10){this.atmo=t,this.N=i,this.cell=n,this.data=new Uint8Array(i*i),this.tex=new ii(this.data,i,i,bn,De),this.tex.magFilter=ue,this.tex.minFilter=ue,this.tex.needsUpdate=!0,this.u=e,this.u.uWake.value=this.tex,this.on=!1,this.row=0,this.cx=0,this.cy=0,this.wk={sig:0,def:0,wm:0,H:0,kind:0,L:10},this.w={u:0,v:0}}toggle(t=!this.on){return this.on=t,this.u.uWakeBox.value.w=t?1:0,this.row=0,this.fresh=!1,t}update(t,e){if(!this.on)return;let i=this.N,n=this.cell,r=this.atmo,a=r.terrain;this.row===0&&(this.cx=Math.round(t/50)*50,this.cy=Math.round(e/50)*50,this.x0=this.cx-i*n/2,this.y0=this.cy-i*n/2);let o=6;for(let c=0;c<o&&this.row<i;c++,this.row++){let l=this.y0+(this.row+.5)*n;for(let h=0;h<i;h++){let u=this.x0+(h+.5)*n,d=Math.max(a.height(u,l),0);r.windAt(u,l,d+10,this.w);let p=0;r.obstacles&&(p=lh(r.obstacles,a,u,l,d+8,this.w.u,this.w.v,r.stab,this.wk).sig);let f=r.dynamic(u,l,d+15,this.w),v=.32*(f.U||0)*f.lee*r.stabRotor*(.35+.65*f.sep);p=Math.sqrt(p*p+v*v)*r.turbScale,this.data[this.row*i+h]=Math.min(255,Math.round(p/2.5*255))}}this.row>=i&&(this.tex.needsUpdate=!0,this.u.uWakeBox.value.set(this.x0,this.y0,i*n,1),this.row=0,this.fresh=!0)}};var sl=class{constructor(t,e){this.terrain=t,this.day=e,this.field=new tl(t,e),this.ta=this.field.ta,this.sun=[0,0,1],this.sunElev=45,this.doy=120,this.acc=0,this.diagTimer=0,this.diag=e.diag(),this.field.diag=this.diag,this.br={k:0,max:0},this.tmp={u:0,v:0},this.tmpLow={u:0,v:0},this.obstacles=null,this.turbScale=1,this.stab=1,this.stabRotor=1,this.adv=[0,0],this.wake={sig:0,def:0,wm:0,H:0,kind:0,L:10},this.turb={sO:0,LO:10,sR:0,sM:0}}setTime(t,e,i,n,r){this.day.minutes=t,this.day.sunElev=i,this.sun=e,this.sunElev=i,this.doy=n,this.field.dryness=r}refreshDiag(){this.diag=this.day.diag(this.day.minutes,this.sunElev),this.field.diag=this.diag,this.br=this.day.breeze(this.day.minutes,this.doy),this.field.breeze=this.br;let t=this.diag.wstar||0;this.stab=ct(1.3-.22*t+.3*this.br.k,.7,1.6),this.stabRotor=ct(1.35-.18*t,.8,1.5)}stepField(t){this.diagTimer-=t,this.diagTimer<=0&&(this.refreshDiag(),this.diagTimer=8),this.field.update(t,this.sun,(e,i)=>this.field.shadeAt(e,i,this.sun))}update(t){let e=this.day.surfaceWind();this.adv[0]+=e[0]*t,this.adv[1]+=e[1]*t,this.acc+=t;let i=0;for(;this.acc>=.5&&i<8;)this.acc-=.5,this.stepField(.5),i++}prewarm(t,e,i=30){this.field.thermals=[],this.field.clouds=[];for(let r of this.field.sources)r.active=null,r.E=Math.random()*.8;let n=5;for(let r=-i*60;r<=0;r+=n){let a=t+r/60,o=e(a);this.setTime(a,o.sun,o.elev,this.doy,this.field.dryness),r===-i*60&&this.refreshDiag(),this.stepField(n)}this.refreshDiag()}breezeAt(t,e,i,n){n.u=0,n.v=0,n.w=0;let r=this.br.k;if(r<.02||!this.ta.inside(t,e))return n;let a=this.ta,o=a.sample(a.sd,t,e),c=1500+4500*r,l=o<0?Gt(-6e3,-300,o):1-Gt(.3*c,c,o),h=250+450*r,u;i<.6*h?u=1:i<h?u=1-(i-.6*h)/(.4*h):i<2.2*h?u=-.25*Math.sin(Math.PI*(i-h)/(1.2*h)):u=0;let d=this.terrain.height(t,e)+i,p=this.br.max*l*u*(1-.7*Gt(350,1e3,d));return n.u=p*a.sample(a.cx,t,e),n.v=p*a.sample(a.cy,t,e),i<1e3&&(n.w=.9*r*Math.exp(-(((o-c)/450)**2))),n}windAt(t,e,i,n){let r=this.day,a=this.terrain.height(t,e),o=a<.05,c=Math.max(i-Math.max(a,0),.5),l=o?5e-4:.25,h=Math.min(1.6,Math.log(c/l+1)/Math.log(10/l+1)),u=r.surfaceWind(),d=r.freeWind(i),p=Gt(120,450,c);n.u=u[0]*h*(1-p)+d[0]*p,n.v=u[1]*h*(1-p)+d[1]*p;let f=this.breezeAt(t,e,c,this.tmp);return n.u+=f.u,n.v+=f.v,n.front=f.w,n.agl=c,n}dynamic(t,e,i,n){let r=this.ta;if(!r.inside(t,e))return{w:0,lee:0};let a=r.sample(r.gx,t,e),o=r.sample(r.gy,t,e),c=Math.max(r.sample(r.hs,t,e),0),l=Math.max(i-c,0),h=this.windAt(t,e,c+80,{u:0,v:0}),u=h.u*a+h.v*o,d=Math.hypot(h.u,h.v),p=u>0?.55*u*Math.exp(-l/170):.7*u*Math.exp(-l/260);p=ct(p,-3.5,4);let f=d>1?ct(-u/(.22*d),0,1)*Math.exp(-l/320):0,v=Gt(.2,.55,Math.hypot(a,o));return{w:p,lee:f,U:d,sep:v}}vertical(t,e,i){let n=this.diag,r=this.field.vertical(t,e,i);return i<n.zi&&n.wstar>.3&&(r-=.12*n.wstar*(1-Gt(n.zi-150,n.zi,i))),r}airAt(t,e,i,n,r){this.windAt(t,e,i,r);let a=this.dynamic(t,e,i,r),o={v:0},c=this.field.vertical(t,e,i,o),l=this.diag;i<l.zi&&l.wstar>.3&&(c-=.12*l.wstar*(1-Gt(l.zi-150,l.zi,i))),c+=a.w+r.front;let h=this.turbScale,u=Math.hypot(r.u,r.v),d=this.turb,p=this.wake;if(p.sig=0,p.def=0,p.wm=0,p.kind=0,h>0&&this.obstacles&&r.agl<85){let m=this.windAt(t,e,Math.max(this.terrain.height(t,e),0)+10,this.tmpLow);lh(this.obstacles,this.terrain,t,e,i,m.u,m.v,this.stab,p),r.u*=1-.9*p.def*Math.min(1,h),r.v*=1-.9*p.def*Math.min(1,h),c+=p.wm*h}d.sO=p.sig*h,d.LO=p.L,d.sR=h*.32*(a.U||u)*a.lee*this.stabRotor*(.35+.65*a.sep);let f=i<l.zi?Gt(25,160,r.agl):0;d.sM=h*(.08*u*Math.exp(-r.agl/70)+.2*(l.wstar||0)*f);let v=this.adv[0],g=this.adv[1];if(d.sO>.01){let m=d.LO,x=(t-v)/m,M=(e-g)/m,y=i/m*1.3+n*.35;c+=d.sO*.8*Si(x,M,y),r.u+=d.sO*Si(x+31.7,M,y),r.v+=d.sO*Si(x,M-23.1,y)}if(d.sR>.01){let m=(t-v)/38,x=(e-g)/38,M=i/30+n*.12;c+=d.sR*Si(m+101,x,M),r.u+=d.sR*.8*Si(m,x+57,M),r.v+=d.sR*.8*Si(m-77,x,M)}if(d.sM>.01){let m=(t-v)/24,x=(e-g)/24,M=i/20+n*.2;c+=d.sM*.7*Si(m-200,x,M),r.u+=d.sM*.6*Si(m,x+300,M)}return r.turb=Math.sqrt(d.sO*d.sO+d.sR*d.sR+d.sM*d.sM),r.wakeKind=d.sO>.4?p.kind:0,r.rotor=d.sR,r.w=c,r.suck=o.v,r.lee=a.lee,r}gustTip(t,e,i,n){let r=this.turb,a=this.adv[0],o=this.adv[1],c=0;if(r.sO>.01){let l=r.LO;c+=r.sO*.8*Si((t-a)/l,(e-o)/l,i/l*1.3+n*.35)}return r.sR>.01&&(c+=r.sR*Si((t-a)/38+101,(e-o)/38,i/30+n*.12)),r.sM>.01&&(c+=r.sM*.7*Si((t-a)/24-200,(e-o)/24,i/20+n*.2)),c}cloudDensity(t,e,i){return this.field.cloudDensity(t,e,i)}surfaceWind(t,e){let i={u:0,v:0};return this.windAt(t,e,Math.max(this.terrain.height(t,e),0)+6,i),i}};var An=.2777777777777778,Gi={ena:{id:"ena",label:"EN-A",name:"EN-A scuola/intermedia",vmin:24*An,vms:31*An,vtrim:37*An,vmax:48*An,wbrake:1.8,wmin:1.1,wmax:2.05,bankMax:48,tauBank:1.2,tauSpeed:1.8,flatYaw:.2,stallTime:2,pitchDamp:1.6,span:11,rootChord:2.85,tipChord:.95,arcDeg:50,lines:7.2,cells:38,dyn:{m:95,mw:12,S:26,a:3.4,alpha0:-.03,alphaTrim:8.5,barDeg:6,brakeDeg:4,SCdp:.45,CD0:.03,Ki:.07,bStall:.85,brakeExp:1.25,Cq:1300,Ix:1.25,rollW:1.55,rollZ:.8,wsBank:10,sepT:.55,kd:.5,surgeCol:.35,marginA:11.2,marginF:10.8,colYaw:1.3,colBank:60,hold:.7,tauOpen:.9,tauFront:.6,cravP:0,frontToAsym:.15,bSpinTrim:.97,bSpinSlowDrop:.27,spinT:.65,spinRate:1.9,spinExit:.6,spiralLock:0,surge:1,recover:.9,earsTau:1},colors:[15922423,2060233,15922423,15909424],pilotColor:2896960},enc:{id:"enc",label:"EN-C",name:"EN-C sportiva",vmin:25*An,vms:33*An,vtrim:39*An,vmax:57*An,wbrake:1.85,wmin:1,wmax:2.35,bankMax:56,tauBank:.75,tauSpeed:1.4,flatYaw:.1,stallTime:1.2,pitchDamp:1.1,span:12.2,rootChord:2.45,tipChord:.65,arcDeg:44,lines:7.5,cells:52,dyn:{m:95,mw:10,S:22.5,a:3.6,alpha0:-.03,alphaTrim:8,barDeg:7.5,brakeDeg:4,SCdp:.36,CD0:.026,Ki:.06,bStall:.78,brakeExp:1.25,Cq:650,Ix:1.2,rollW:2.1,rollZ:.55,wsBank:14,sepT:.32,kd:.32,surgeCol:.8,marginA:10,marginF:9.5,colYaw:2.3,colBank:85,hold:1.6,tauOpen:2,tauFront:1,cravP:.3,frontToAsym:.4,bSpinTrim:.9,bSpinSlowDrop:.3,spinT:.35,spinRate:2.7,spinExit:.9,spiralLock:.97,surge:1.6,recover:1.3,earsTau:1.6},colors:[14036783,16119285,1908001,14036783],pilotColor:2237996}};for(let s of Object.values(Gi))s.kL=(s.wbrake-s.wmin)/(s.vms-s.vmin)**2,s.kR=(s.wmax-s.wmin)/(s.vmax-s.vms)**2;var Ns=1.225;function ch(s){return Ns*Math.pow(Math.max(.2,1-22558e-9*s),4.2559)}function Mv(s,t){let e=s.dyn;return t<=e.bStall?s.vtrim-(s.vtrim-s.vmin)*Math.pow(t/e.bStall,e.brakeExp):s.vmin}function Sv(s){let t=s.dyn,e=9.81;t.hp=t.mw/t.m*s.lines,t.hw=s.lines-t.hp,t.I=((t.m-t.mw)*t.hp*t.hp+t.mw*t.hw*t.hw)*t.Ix,t.chord=t.S/s.span,t.halfSpan=s.span/2;let i=41,n={c:[],V:[],gam:[],th:[],thR:[],alpha:[],dCL:[],dCD:[]},r=t.m*e,a=l=>{let h;l<0?h=s.vtrim+-l*(s.vmax-s.vtrim):h=Mv(s,Math.min(l,t.bStall));let u=Fr(s,h),d=-Math.asin(Math.min(.9,u/h)),p=.5*Ns*h*h,f=p*t.SCdp,v=r*Math.cos(d),g=Math.max(.004*p*t.S,r*Math.sin(-d)-f),m=[Math.cos(d),Math.sin(d)],x=[-Math.sin(d),Math.cos(d)],M=[v*x[0]-g*m[0],v*x[1]-g*m[1]],y=[-f*m[0],-f*m[1]],w=[t.hw*M[0]-t.hp*y[0],t.hw*M[1]-t.hp*y[1]],b=Math.atan2(-w[0],w[1]);return{V:h,gam:d,th:b,CLreq:v/(p*t.S),CDreq:g/(p*t.S)}},o=a(0);t.thRig0=t.alphaTrim*Math.PI/180-o.th+o.gam;let c=Math.PI/180;for(let l=0;l<i;l++){let h=-1+2*l/(i-1),u=a(h),d=h>t.bStall?(h-t.bStall)/(1-t.bStall):0,p=t.thRig0+(h<0?h*t.barDeg:Math.min(h,1)*t.brakeDeg+d*4)*c,f=u.th+p-u.gam,v=u.CLreq-t.a*(f-t.alpha0),g=u.CDreq-(t.CD0+t.Ki*u.CLreq*u.CLreq);if(h>t.bStall){let m=n.c.findIndex(M=>M>=t.bStall-1e-9),x=m>=0?m:n.c.length-1;v=n.dCL[x],g=n.dCD[x]+d*.12}n.c.push(h),n.V.push(u.V),n.gam.push(u.gam),n.th.push(u.th),n.thR.push(p),n.alpha.push(f),n.dCL.push(v),n.dCD.push(g)}t.tab=n,t.CLmax=2*r/(Ns*t.S*(.965*s.vmin)**2),t.alphaEq0=n.alpha[(i-1)/2],t.alphaColA=t.alphaEq0-t.marginA*c,t.alphaColF=t.alphaEq0-t.marginF*c}function Li(s,t,e){let i=s.tab,n=i.c.length,r=(Math.max(-1,Math.min(1,e))+1)/2*(n-1),a=Math.min(n-2,Math.floor(r)),o=r-a;return i[t][a]*(1-o)+i[t][a+1]*o}function Fr(s,t){if(t>=s.vms)return s.wmin+s.kR*(t-s.vms)**2;let e=s.vms-t,i=s.wmin+s.kL*e*e;return t<s.vmin&&(i+=(s.vmin-t)*1.6),i}function Zd(s){return Fr(s,s.vtrim)}function hh(s){let t={v:s.vtrim,ld:0};for(let e=s.vmin;e<=s.vmax;e+=.02){let i=e/Fr(s,e);i>t.ld&&(t={v:e,ld:i})}return t}function Jd(s,t){let e=s.getContext("2d"),i=window.devicePixelRatio||1,n=s.clientWidth||260,r=s.clientHeight||120;s.width=n*i,s.height=r*i,e.setTransform(i,0,0,i,0,0),e.clearRect(0,0,n,r);let a=20,o=60,c=2.6,l={l:28,r:8,t:8,b:20},h=f=>l.l+(f-a)/(o-a)*(n-l.l-l.r),u=f=>l.t+f/c*(r-l.t-l.b);e.strokeStyle="rgba(255,255,255,0.15)",e.lineWidth=1,e.font="10px system-ui, sans-serif",e.fillStyle="rgba(255,255,255,0.55)";for(let f=20;f<=60;f+=10)e.beginPath(),e.moveTo(h(f),l.t),e.lineTo(h(f),r-l.b),e.stroke(),e.fillText(String(f),h(f)-6,r-6);for(let f=0;f<=2.5;f+=.5)e.beginPath(),e.moveTo(l.l,u(f)),e.lineTo(n-l.r,u(f)),e.stroke(),e.fillText(f.toFixed(1),2,u(f)+3);let d=hh(t);e.strokeStyle="rgba(120,200,255,0.5)",e.setLineDash([4,3]),e.beginPath(),e.moveTo(h(a),u(a/3.6/d.ld)),e.lineTo(h(o),u(o/3.6/d.ld)),e.stroke(),e.setLineDash([]),e.strokeStyle="#ffd25a",e.lineWidth=2,e.beginPath();for(let f=t.vmin;f<=t.vmax+1e-6;f+=.05){let v=h(f*3.6),g=u(Fr(t,f));f===t.vmin?e.moveTo(v,g):e.lineTo(v,g)}e.stroke();let p=(f,v)=>{let g=h(f*3.6),m=u(Fr(t,f));e.fillStyle="#fff",e.beginPath(),e.arc(g,m,3,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255,255,255,0.8)",e.fillText(v,g+4,m-4)};p(t.vms,"min"),p(t.vtrim,"trim"),p(t.vmax,"max")}for(let s of Object.values(Gi))Sv(s);var bv=1/120,Tv=new Set(["terrain","atmo","sites","powerlines","obstacles","listeners","wing","takeoff","track","hist","input","air","stats","events","result","pumps","openEv"]),Ur=(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2],uh=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],rl=class{constructor(t,e,i,n){this.terrain=t,this.atmo=e,this.sites=i,this.powerlines=n,this.obstacles=null,this.listeners={},this.air={u:0,v:0,w:0},this.state="idle",this.incidents=1,this.seed=12345}on(t,e){var i;((i=this.listeners)[t]||(i[t]=[])).push(e)}emit(t,e){(this.listeners[t]||[]).forEach(i=>i(e))}rand(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}reset(t,e,i){this.wing=t,this.takeoff=e;let n=t.dyn,r=i*Lt,a=Math.sin(r),o=Math.cos(r),c=22;this.x=e.x+a*c,this.y=e.y+o*c,this.z=Math.max(e.h+2.5,this.terrain.height(this.x,this.y)+4.5),this.psi=r,this.phi=0,this.p=0,this.pitch=Li(n,"th",0),this.q=0;let l=t.vtrim*Math.sqrt(Ns/ch(this.z)),h=Li(n,"gam",0);this.atmo.airAt(this.x,this.y,this.z,0,this.air),this.vx=l*Math.cos(h)*a+this.air.u,this.vy=l*Math.cos(h)*o+this.air.v,this.vz=l*Math.sin(h),this.V=l,this.alpha=Li(n,"alpha",0),this.alphaS=.4,this.n=1,this.sink=-this.vz,this.yawRate=0,this.t=0,this.state="flying",this.trackTimer=0,this.track=[{x:this.x,y:this.y,z:this.z,t:0,vz:0}],this.stats={maxZ:this.z,minZ:this.z,dist:0,startZ:this.z,climbGain:0,maxVario:0,minVario:0,maxG:1},this.result=null,this.vario=0,this.inCloud=0,this.input={bL:0,bR:0,bar:0,ws:0},this.hist=[],this.histTimer=0,this.sep=!1,this.sepK=0,this.stallT=0,this.recT=0,this.deepT=0,this.grace=0,this.spin=0,this.spinTL=0,this.spinTR=0,this.spinExitT=0,this.kL=0,this.kR=0,this.kF=0,this.kLt=0,this.kRt=0,this.kFt=0,this.phL="",this.phR="",this.phF="",this.cravL=!1,this.cravR=!1,this.colTL=0,this.colTR=0,this.colTF=0,this.openMul=1,this.ears=0,this.earsOn=!1,this.reserve=0,this.reserveT=0,this.extraBank=0,this.ws=0,this.nL=0,this.nR=0,this.nC=0,this.surgeT=0,this.bPrevL=0,this.bPrevR=0,this.bRateL=0,this.bRateR=0,this.mode="normale",this.pumps={L:{down:!1,last:-9,count:0},R:{down:!1,last:-9,count:0}},this.events=[],this.openEv={}}snapshot(){let t={};for(let e of Object.keys(this)){if(Tv.has(e))continue;let i=this[e];(i===null||typeof i!="object")&&(t[e]=i)}return t.trackLen=this.track.length,t.evLen=this.events.length,t.stats={...this.stats},t.pumps=JSON.parse(JSON.stringify(this.pumps)),t.openEv={...this.openEv},t}restore(t){for(let e of Object.keys(t))e==="trackLen"||e==="evLen"||e==="stats"||e==="pumps"||e==="openEv"||(this[e]=t[e]);this.track.length=Math.min(this.track.length,t.trackLen),this.events.length=Math.min(this.events.length,t.evLen),this.stats={...t.stats},this.pumps=JSON.parse(JSON.stringify(t.pumps)),this.openEv={...t.openEv},this.state="flying",this.result=null,this.hist=this.hist.filter(e=>e.t<=t.t)}rewind(t=10){if(!this.hist.length)return null;let e=this.t-t,i=this.hist[0];for(let n of this.hist)n.t<=e&&(i=n);return this.restore(i),i}toggleEars(){return this.reserve||this.state!=="flying"?!1:(this.earsOn=!this.earsOn,this.emit("ears",this.earsOn),this.earsOn)}throwReserve(){return this.reserve||this.state!=="flying"?!1:(this.reserve=1,this.reserveT=0,this.event("emergenza"),this.emit("reserve",1),!0)}step(t,e){if(this.state!=="flying")return;this.input=e;let i=Math.min(t,.7);for(;i>1e-6;){let n=Math.min(bv,i);if(this.integrate(n,e),i-=n,this.state!=="flying")break}}event(t,e=0,i={}){let n={t:this.t,type:t,side:e,z:this.z,psi:this.psi,...i};return this.events.push(n),n}pump(t,e){let i=this.pumps[t];!i.down&&e>.45?i.down=!0:i.down&&e<.2&&(i.down=!1,i.last=this.t,i.count++)}pumping(t){return this.t-this.pumps[t].last<1.6}integrate(t,e){let i=this.wing,n=i.dyn,r=this.incidents,a=e.bL,o=e.bR;this.pump("L",a),this.pump("R",o),this.bRateL=ri(this.bRateL,(a-this.bPrevL)/t,.12,t),this.bRateR=ri(this.bRateR,(o-this.bPrevR)/t,.12,t),this.bPrevL=a,this.bPrevR=o;let c=ct(1-1.3*this.kL,.12,1),l=ct(1-1.3*this.kR,.12,1),h=this.reserve===2?0:a*c,u=this.reserve===2?0:o*l,d=(h+u)/2,p=u-h,v=(this.reserve?0:e.bar)*(1-ct(d*3,0,1)),g=ct(d-v,-1,1);this.ws=ri(this.ws,e.ws||0,.35,t),this.ears=ri(this.ears,this.earsOn?1:0,this.earsOn?.6:n.earsTau,t),this.reserve===1&&(this.reserveT+=t,this.reserveT>2.4&&(this.reserve=2,this.emit("reserve",2))),this.atmo.airAt(this.x,this.y,this.z,this.t,this.air);let m=this.air,x=ch(this.z),M=Math.sin(this.psi),y=Math.cos(this.psi),w=[M,y,0],b=[y,-M,0],_=Math.cos(this.phi),T=Math.sin(this.phi),I=Math.cos(this.pitch),C=Math.sin(this.pitch),L=[T*b[0],T*b[1],_],D=[_*b[0],_*b[1],-T],F=[I*L[0]-C*w[0],I*L[1]-C*w[1],I*L[2]],P=[I*w[0]+C*L[0],I*w[1]+C*L[1],C*L[2]],U=[this.vx-m.u,this.vy-m.v,this.vz-m.w],V=[U[0]-n.hw*this.q*P[0],U[1]-n.hw*this.q*P[1],U[2]-n.hw*this.q*P[2]],G=[U[0]+n.hp*this.q*P[0],U[1]+n.hp*this.q*P[1],U[2]+n.hp*this.q*P[2]],Q=Ur(V,P),z=Ur(V,F),Z=Ur(V,D),j=Math.max(.5,Math.hypot(Q,z)),ht=Li(n,"thR",g),Et=Math.atan2(-z,Q)+ht,J=Li(n,"dCL",g),k=Li(n,"dCD",g),vt=n.alpha0+(n.CLmax-J)/n.a;if(this.alpha=Et,this.alphaS=vt,this.V=j,!this.sep&&!this.spin&&this.reserve<2?(this.grace>0?(this.grace-=t,this.stallT=0):Et>vt?this.stallT+=t:this.stallT=Math.max(0,this.stallT-2*t),this.stallT>n.sepT&&(this.sep=!0,this.stallT=0,this.recT=0,this.deepT=0,this.deepSaid=!1,this.openEv.stall=this.event("stallo"),this.emit("stall"))):this.sep&&(g<.22?(this.recT+=t,this.deepT=0,this.recT>n.recover&&(this.sep=!1,this.grace=1.6,this.recT=0,this.q-=.35*n.surge,this.closeEv("stall"),this.emit("stallExit"))):(this.recT=0,g<.6&&(this.deepT+=t,this.deepT>2.5&&!this.deepSaid&&(this.deepSaid=!0,this.event("paracadutale"),this.emit("deepstall"))))),this.sepK=ri(this.sepK,this.sep||this.reserve===2?1:0,this.sep?.3:.35,t),r>0&&!this.spin&&!this.sep&&this.reserve===0){let X=j/(i.vtrim*Math.sqrt(Ns/x)),nt=n.bSpinTrim-(1-ct((X-.68)/.32,0,1))*n.bSpinSlowDrop-(r>1?.04:0),A=(H,q,ot,rt)=>{let ut=nt-(ot>2.5?.08:0)-.36*rt;return H>ut&&H-q>.25};this.spinTL=A(a,o,this.bRateL,this.kR)?this.spinTL+t:Math.max(0,this.spinTL-2*t),this.spinTR=A(o,a,this.bRateR,this.kL)?this.spinTR+t:Math.max(0,this.spinTR-2*t),(this.spinTL>n.spinT||this.spinTR>n.spinT)&&(this.spin=this.spinTL>n.spinT?-1:1,this.spinTL=this.spinTR=0,this.spinExitT=0,this.kL=this.kR=this.kF=0,this.phL=this.phR=this.phF="",this.openEv.spin=this.event("vite",this.spin),this.emit("spin",this.spin))}else if(this.spin){let X=this.spin<0?a:o;if(a>.8&&o>.8)this.spin=0,this.sep=!0,this.sepK=.8,this.closeEv("spin"),this.openEv.stall=this.event("stallo"),this.emit("stall");else if(X<.35){if(this.spinExitT+=t,this.spinExitT>n.spinExit){let nt=this.spin;this.spin=0,this.grace=1.3,this.q-=.5*n.surge,this.p+=nt*.6,this.closeEv("spin"),this.emit("spinExit",nt)}}else this.spinExitT=0}if(r>0&&!this.sep&&!this.spin&&this.reserve===0&&j>4){let X=i.span*.42,nt=this.z+i.lines*.9,A=this.x-b[0]*X,H=this.y-b[1]*X,q=this.x+b[0]*X,ot=this.y+b[1]*X,rt=this.atmo.vertical(this.x,this.y,nt)+this.atmo.gustTip(this.x,this.y,this.z,this.t),ut=this.atmo.vertical(A,H,nt)+this.atmo.gustTip(A,H,this.z,this.t),At=this.atmo.vertical(q,ot,nt)+this.atmo.gustTip(q,ot,this.z,this.t);this.wTipL=ut,this.wTipR=At,this.wTipC=rt;let bt=.4*this.p*X/j,st=Cn=>(Li(n,"thR",ct(Cn-v,-1,1))-ht)*.5,St=Cn=>Cn+-Cn/.25*t+Math.sqrt(2*t/.25)*(this.rand()*2-1)*1.73;this.nL=St(this.nL),this.nR=St(this.nR),this.nC=St(this.nC);let Ot=.4*(m.turb||0)+.35*Math.abs(ut-At)*(this.atmo.turbScale??1),mt=3*Lt*Gt(.05,.25,d)*(1-Gt(.5,.7,d)),ee=Et+Ot*.6*this.nC/j+mt,Te=ee+(ut-rt)/j-bt+st(h)+Ot*this.nL/j,hi=ee+(At-rt)/j+bt+st(u)+Ot*this.nR/j,Fs=r>1?1.5*Lt:0,Di=n.alphaColA+Fs,kr=n.alphaColF+Fs;this.aTipL=Te,this.aTipR=hi,this.colTL=Te<Di&&this.kL<.05?this.colTL+t:0,this.colTR=hi<Di&&this.kR<.05?this.colTR+t:0,this.colTF=ee<kr&&this.kF<.05?this.colTF+t:0,this.pitch<Li(n,"th",0)-25*Lt&&this.q<-.25&&d<.15&&this.kF<.05?this.surgeT+=t:this.surgeT=Math.max(0,this.surgeT-t),this.surgeT>.25&&(this.surgeT=0,this.rand()<n.surgeCol*(this.incidents>1?1.3:1)&&this.collapseFrontal(.04)),this.colTF>.03&&Te<Di+2*Lt&&hi<Di+2*Lt?this.collapseFrontal(kr-ee):this.colTL>.05?this.collapseSide("L",Di-Te):this.colTR>.05&&this.collapseSide("R",Di-hi)}this.updateCollapse("L",t),this.updateCollapse("R",t),this.updateFrontal(t);let yt=Math.min(n.CLmax,n.a*(Et-n.alpha0)+J);yt=Math.max(yt,-.4);let lt=this.agl??50,et=(Math.max(0,lt)+i.lines)/i.span,Tt=16*et*et/(1+16*et*et),Pt=n.CD0+n.Ki*Tt*yt*yt+k+(Et>vt?(Et-vt)*.8:0),Kt=ct(Et,-.3,Math.PI/2),$t=.9*Math.sin(2*Kt),Ht=.15+1.1*Math.sin(Kt)**2,he=(1-this.sepK)*yt+this.sepK*$t,me=(1-this.sepK)*Pt+this.sepK*Ht,ke=.5*(this.kL+this.kR)*.8,Zt=n.S*(1-ke-.18*this.ears);he*=1-.8*this.kF,me+=.05*(this.kL+this.kR)+.25*this.kF+.11*this.ears+(this.cravL||this.cravR?.03:0),this.spin&&(he*=.45,me+=.35),this.reserve===2&&(he*=.15,me=.3);let Ae=.5*x*j*j,Se=[(Q*P[0]+z*F[0])/j,(Q*P[1]+z*F[1])/j,(Q*P[2]+z*F[2])/j],Ze=[(-z*P[0]+Q*F[0])/j,(-z*P[1]+Q*F[1])/j,(-z*P[2]+Q*F[2])/j],Je=-.5*x*Math.abs(Z)*Z*3,ge=[0,0,0];for(let X=0;X<3;X++)ge[X]=Ae*Zt*(he*Ze[X]-me*Se[X])+Je*D[X];let B=Math.hypot(G[0],G[1],G[2]),be=[-.5*x*B*G[0]*n.SCdp,-.5*x*B*G[1]*n.SCdp,-.5*x*B*G[2]*n.SCdp],qt=[ge[0]+be[0],ge[1]+be[1],ge[2]+be[2]];if(this.reserve===2){let X=Math.hypot(U[0],U[1],U[2]);for(let nt=0;nt<3;nt++)qt[nt]+=-.5*x*X*U[nt]*50}if(this.Vref=this.Vref===void 0?j:ri(this.Vref,j,4,t),this.sepK<.5&&!this.spin&&this.reserve===0){let X=n.kd*n.m*(j-this.Vref)*(1-this.sepK*2);for(let nt=0;nt<3;nt++)qt[nt]-=X*Se[nt]}else this.Vref=j;this.n=Math.hypot(qt[0],qt[1],qt[2])/(n.m*Zc),qt[2]-=n.m*Zc,this.vx+=qt[0]/n.m*t,this.vy+=qt[1]/n.m*t,this.vz+=qt[2]/n.m*t;let le=[n.hw*F[0],n.hw*F[1],n.hw*F[2]],pt=[-n.hp*F[0],-n.hp*F[1],-n.hp*F[2]],_e=uh(le,ge),Dt=uh(pt,be),Nt=uh(P,F),R=Ur(_e,Nt)+Ur(Dt,Nt)-n.Cq*this.q*(1+3*d*(1-this.sepK));this.spin&&(R+=(.25-this.pitch)*2500),this.reserve===2&&(R+=-this.pitch*3e3-this.q*2e3),this.q+=R/n.I*t,this.q=ct(this.q,-4,4),this.pitch=ct(this.pitch+this.q*t,-1.5,1.6);let S;if(this.reserve===2)S=.08*Math.sin(this.t*.9);else if(this.spin)S=this.spin*.12+.1*Math.sin(this.t*3.1);else if(this.sep)S=.12*Math.sin(this.t*1.7);else{let X=Math.abs(p);if(X>.5&&Math.abs(this.phi)>28*Lt)this.extraBank=ct(this.extraBank+Math.sign(p)*t*.45*(X-.5)/.5,-.65,.65);else{let nt=n.spiralLock>0&&this.n>2&&Math.abs(this.phi)>50*Lt&&Math.sign(this.extraBank)===Math.sign(this.phi)&&!(Math.sign(p)===-Math.sign(this.phi)&&X>.15);this.extraBank=ri(this.extraBank,0,nt?12:1.2,t)}S=Math.sign(p)*i.bankMax*Lt*Math.pow(X,1.15)*(1-.6*this.ears)+this.ws*n.wsBank*Lt+(this.kR-this.kL)*n.colBank*Lt+this.extraBank,n.spiralLock>0&&Math.abs(this.extraBank)>.05&&this.n>2&&(S=Math.sign(this.phi)*Math.max(Math.abs(S),n.spiralLock*Math.abs(this.phi)))}let W=n.rollW*n.rollW*(S-this.phi)-2*n.rollZ*n.rollW*this.p;this.wTipL!==void 0&&!this.sep&&!this.spin&&(W+=ct((this.wTipL-this.wTipR)*.35,-1.5,1.5)),this.p+=W*t,this.phi=ct(this.phi+this.p*t,-1.45,1.45);let at=Math.hypot(U[0],U[1]);if(this.spin)this.yawRate=ri(this.yawRate,this.spin*n.spinRate,.5,t);else if(this.reserve===2)this.yawRate=ri(this.yawRate,.15,2,t);else{let X=Math.atan2(U[0],U[1]),nt=at>2?3.5*Xn(X-this.psi):0;this.yawRate=nt+i.flatYaw*p+n.colYaw*(this.kR-this.kL)}this.psi=Xn(this.psi+this.yawRate*t);let it=this.x,dt=this.y;if(this.x+=this.vx*t,this.y+=this.vy*t,this.z+=this.vz*t,this.t+=t,this.sink=-this.vz,this.histTimer-=t,this.histTimer<=0&&(this.histTimer=.25,this.hist.push(this.snapshot()),this.hist.length>360&&this.hist.shift()),this.stats.dist+=Math.hypot(this.x-it,this.y-dt),this.stats.maxZ=Math.max(this.stats.maxZ,this.z),this.stats.minZ=Math.min(this.stats.minZ,this.z),this.stats.maxG=Math.max(this.stats.maxG,this.n),this.vario=ri(this.vario,this.vz,.6,t),this.stats.maxVario=Math.max(this.stats.maxVario,this.vario),this.stats.minVario=Math.min(this.stats.minVario,this.vario),this.trackTimer+=t,this.trackTimer>=1&&(this.trackTimer=0,this.track.push({x:this.x,y:this.y,z:this.z,t:this.t,vz:this.vario,m:this.modeCode()})),this.cloudTimer=(this.cloudTimer||0)-t,this.cloudTimer<=0&&(this.cloudTimer=.25,this.inCloud=this.atmo.cloudDensity?this.atmo.cloudDensity(this.x,this.y,this.z+4):0),this.stats.maxClimb=Math.max(this.stats.maxClimb||0,this.vario),this.updateMode(d,p),this.powerlines){let X=this.powerlines.collide(this.x,this.y,this.z,this.psi,this.wing);if(X)return this.finish("powerline",X)}let ft=this.terrain.height(this.x,this.y),tt=Math.max(ft,0);if(this.agl=this.z-tt,this.obstacles){let X=this.obstacles.buildingHeight(this.x,this.y);if(X>0&&this.agl<X)return this.finish("building")}this.z<=tt&&(this.z=tt,this.finish(ft<.05?"sea":"ground"))}collapseSide(t,e){let i=this.wing.dyn,n=this.wing.id==="enc"?1.1:.9,r=ct((.3+e*4)*n*(this.incidents>1?1.15:1),.22,.75);this["k"+t+"t"]=r,this["ph"+t]="fold",this["colT"+t]=0,this.openMul=.75+.6*this.rand(),i.cravP>0&&r>.55&&this.rand()<i.cravP&&(this["crav"+t]=!0,this.pumps[t].count=0);let a=t==="L"?-1:1;this.p+=a*.7*r,this.openEv["col"+t]=this.event("chiusura",a,{k:r}),this.emit("collapse",{side:a,k:r,cravat:this["crav"+t]})}collapseFrontal(t){let e=ct(.5+t*5,.4,1);this.kFt=e,this.phF="fold",this.colTF=0,this.openMul=.75+.6*this.rand(),this.openEv.front=this.event("frontale",0,{k:e}),this.emit("frontal",e)}updateCollapse(t,e){let i=this.wing.dyn,n="k"+t,r="ph"+t;if(!this[r])return;if(this[r]==="fold"){this[n]=ri(this[n],this[n+"t"],.1,e),this[n]>.92*this[n+"t"]&&(this[r]="hold",this["hold"+t]=i.hold*this.openMul);return}let a=this.pumping(t);if(this[r]==="hold"){this["hold"+t]-=e*(a?2.5:1),this["hold"+t]<=0&&(this[r]="open");return}let o=i.tauOpen*this.openMul*(a?.4:1);this[n]-=this[n]/o*e+.02*e,this["crav"+t]&&(this.pumps[t].count>=2&&a?(this["crav"+t]=!1,this.emit("cravatOpen",t)):this[n]=Math.max(this[n],.2)),this[n]<=.02&&(this[n]=0,this[r]="",this.closeEv("col"+t),this.emit("reopen",t==="L"?-1:1))}updateFrontal(t){let e=this.wing.dyn;if(!this.phF)return;if(this.phF==="fold"){this.kF=ri(this.kF,this.kFt,.08,t),this.kF>.92*this.kFt&&(this.phF="open");return}let i=(this.input.bL+this.input.bR)/2,n=i>.12&&i<.55;this.kF-=this.kF/(e.tauFront*this.openMul*(n?.6:1))*t+.03*t,this.kF<=.03&&(this.kF=0,this.phF="",this.closeEv("front"),this.emit("reopen",0),this.incidents>0&&this.rand()<e.frontToAsym&&this.collapseSide(this.rand()<.5?"L":"R",.02))}closeEv(t){let e=this.openEv[t];e&&(e.dur=this.t-e.t,e.dz=this.z-e.z,e.dpsi=Xn(this.psi-e.psi),e.ended=!0,delete this.openEv[t])}updateMode(t,e){let i="normale";this.reserve?i="emergenza":this.spin?i="vite":this.sep?i=this.deepT>2.5?"paracadutale":"stallo":this.kF>.05?i="frontale":this.kL>.05||this.kR>.05?i=this.cravL||this.cravR?"cravatta":"chiusura":Math.abs(this.phi)>55*Lt||this.sink>6&&Math.abs(this.phi)>35*Lt?i="spirale":this.ears>.3?i="orecchie":this.alpha>this.alphaS-3*Lt&&t>.4&&(i="prestallo"),this.mode=i}modeCode(){return{normale:0,prestallo:1,orecchie:2,spirale:3,chiusura:4,cravatta:5,frontale:6,stallo:7,paracadutale:8,vite:9,emergenza:10}[this.mode]||0}finish(t,e){this.state="landed";let i=-this.vz,n=Math.hypot(this.vx,this.vy),r=this.sites.landings,a=null,o=null,c=1/0;for(let v of r){v.polygon&&Jc(this.x,this.y,v.polygon)&&(a=v);let g=v.polygon?Pd(this.x,this.y,v.polygon):Math.hypot(this.x-v.x,this.y-v.y);g<c&&(c=g,o=v)}for(let v of Object.keys(this.openEv))this.closeEv(v);let l=r[0],h=Math.hypot(this.x-l.x,this.y-l.y),u=this.terrain.landClass(this.x,this.y),d=this.terrain.slopeDeg(this.x,this.y),p,f;t==="powerline"?(p="Collisione con una linea elettrica",f="bad"):t==="building"?(p="Collisione con un edificio",f="bad"):t==="sea"?(p=this.reserve===2?"Ammaraggio sotto l'emergenza":"Ammaraggio",f="bad"):this.reserve===2&&i<7?(p="Atterraggio sotto l'emergenza: rotolata e tanta fortuna",f="warn"):i>4.5||n>15||d>32&&i>2.5?(p=this.mode==="normale"||this.mode==="prestallo"?"Impatto duro":`Impatto duro (vela in ${this.mode})`,f="bad"):a?i<1.4&&n<9?(p="Atterraggio perfetto in campo",f="top"):(p="Atterraggio in campo, un po' duro",f="ok"):u===fe.WOOD?(p="Fuori campo: sugli alberi",f="warn"):u===fe.TOWN||u===fe.ROAD||u===fe.RAIL?(p="Fuori campo: in paese o su strada",f="bad"):d>25?(p="Fuori campo su pendio ripido",f="warn"):(p="Fuori campo",f="warn"),this.result={kind:t,verdict:p,grade:f,vzImpact:i,vg:n,inLZ:a?a.name:null,nearest:o?o.name:null,nearestD:c,dTarget:h,slope:d,cls:u,time:this.t,info:e,events:this.events.slice()},this.track.push({x:this.x,y:this.y,z:this.z,t:this.t,vz:this.vario,m:this.modeCode()}),this.emit("landed",this.result)}navInfo(){let t=this.sites.landings[0],e=t.x-this.x,i=t.y-this.y,n=Math.hypot(e,i),r=this.z-t.h,a=Math.hypot(this.vx,this.vy),o=this.vz<-.05?a/-this.vz:1/0,c=(Math.atan2(e,i)/Lt+360)%360;return{d:n,h:r,need:r>1?n/r:1/0,glideNow:o,bearing:c}}};var Or=13;function wv(s,t){let e=5*t*(.2969*Math.sqrt(s)-.126*s-.3516*s*s+.2843*s**3-.1015*s**4),i=.045,n=.32,r=s<n?i/(n*n)*(2*n*s-s*s):i/(1-n)**2*(1-2*n+2*n*s-s*s);return[r+e,r-e*.55]}var al=class{constructor(t){this.wing=t,this.root=new Re,this.att=new Re,this.att.position.y=1,this.att.rotation.order="YXZ",this.root.add(this.att),this.buildCanopy(),this.buildLines(),this.buildPilot(),this.buildReserve(),this.brakes={l:0,r:0},this.shape={kL:0,kR:0,kF:0,ears:0,sep:0,t:0},this.shapeKey=""}buildReserve(){let t=new Re,e=new Jt(new vn(3.6,28,10,0,Math.PI*2,0,Math.PI*.42),new Ce({color:16052714,roughness:.7,side:ni}));e.position.y=12.5;let i=new Jt(new dr(3.6*Math.sin(Math.PI*.42),.12,6,28),new Ce({color:14702634}));i.rotation.x=Math.PI/2,i.position.y=12.5+3.6*Math.cos(Math.PI*.42);let n=[],r=3.6*Math.sin(Math.PI*.42),a=12.5+3.6*Math.cos(Math.PI*.42);for(let l=0;l<14;l++){let h=l/14*Math.PI*2;n.push(Math.cos(h)*r,a,Math.sin(h)*r,0,1.4,0)}let o=new ce;o.setAttribute("position",new Xt(n,3));let c=new tn(o,new Oi({color:8946808,transparent:!0,opacity:.6}));t.add(e,i,c),t.visible=!1,this.reserveG=t,this.root.add(t)}buildCanopy(){let t=this.wing,e=t.cells,i=t.arcDeg*Lt,n=t.span/2/i,r=t.lines;this.ribs=[];for(let g=0;g<=e;g++){let m=-1+2*g/e,x=m*i,M=Math.sqrt(Math.max(0,1-m*m)),y=t.tipChord+(t.rootChord-t.tipChord)*Math.pow(M,.85),w=-.28*y+.16*t.rootChord*(1-M),b=n*Math.sin(x),_=r-n*(1-Math.cos(x)),T=[Math.sin(x),Math.cos(x)],I=.155-.04*Math.abs(m);this.ribs.push({s:m,a:x,c:y,zle:w,cx:b,cy:_,up:T,t:I})}let a=2*Or-1,o=e*2*a;this.canopyPos=new Float32Array(o*3);let c=new Float32Array(o*3);this.vertInfo=[];let l=[],h=t.colors.map(g=>new Ut(g)),u=new Ut(1842206),d=g=>{let m=Math.abs((g+.5)/e-.5)*2;return m>.78?h[1]:m>.62?h[3]:m>.18?h[0]:h[2]},p=0;for(let g=0;g<e;g++){let m=d(g),x=p;for(let M of[g,g+1])for(let y=0;y<a;y++){let w,b;y<Or?(w=1-y/(Or-1),b=1):(w=(y-Or+1)/(Or-1),b=-1),w=(b>0,w);let _=w===0?0:.5-.5*Math.cos(Math.PI*w);this.vertInfo.push([M,_,b]);let T=b<0,C=T&&_<.06?u:T?m.clone().multiplyScalar(.82):m;c[p*3]=C.r,c[p*3+1]=C.g,c[p*3+2]=C.b,p++}for(let M=0;M<a-1;M++){let y=x+M,w=x+M+1,b=x+a+M,_=x+a+M+1;l.push(y,b,w,w,b,_)}}let f=new ce;f.setAttribute("position",new ve(this.canopyPos,3)),f.setAttribute("color",new ve(c,3)),f.setIndex(l),this.canopyGeo=f,this.updateCanopy(0,0),f.computeVertexNormals();let v=new Ce({vertexColors:!0,roughness:.55,metalness:0,side:ni});this.canopy=new Jt(f,v),this.canopy.castShadow=!1,this.att.add(this.canopy)}ribPoint(t,e,i,n,r,a){let o=this.ribs[t],[c,l]=wv(Math.max(e,1e-4),o.t),h=(i>0?c:l)*o.c,u=o.zle+e*o.c,d=ct((-o.s+.05)/.75,0,1),p=ct((o.s+.05)/.75,0,1),f=(n*d+r*p)*34*Lt;if(e>.55&&f>0){let x=(e-.55)/.45,M=f*x,y=(e-.55)*o.c;u=o.zle+.55*o.c+y*Math.cos(M),h-=y*Math.sin(M)}let v=o.cx+o.up[0]*h,g=o.cy+o.up[1]*h,m=this.shape;if(m){let x=Math.abs(o.s),M=o.s<0?-1:1;if(m.sep>.02){let w=Math.sin(m.t*7+o.s*5)*.12*m.sep;v*=1-.2*m.sep,g-=m.sep*(.5*x*x+.35*e)+w,u+=m.sep*.25*Math.sin(m.t*5+o.s*3)}if(m.kF>.02&&(v*=1-.08*m.kF,g-=m.kF*(.35+.5*(1-x))),m.kF>.02&&e<.62){let w=m.kF*1.9*(1-.35*x)*Math.min(1,(.62-e)/.25),b=o.zle+.62*o.c,_=g,T=u-b,I=0;u=b+T*Math.cos(w)-I*Math.sin(w),g=_+T*Math.sin(w)+I*Math.cos(w)}let y=Math.max(M<0?m.kL:m.kR,m.ears*.2);if(y>.02){let w=1-Math.min(.92,y*(m.ears*.2>=(M<0?m.kL:m.kR)?1:1.15));if(x>w){let b=this.ribs[Math.round((M*w+1)/2*(this.ribs.length-1))],_=Math.min(1,(x-w)/.08),T=(m.ears*.2>=(M<0?m.kL:m.kR)?2.7:2.5)*_*(1-.35*e)+Math.sin(m.t*9+x*6)*.08*_,I=-M*T,C=v-b.cx,L=g-b.cy;v=b.cx+C*Math.cos(I)-L*Math.sin(I),g=b.cy+C*Math.sin(I)+L*Math.cos(I)}}}return a[0]=v,a[1]=g,a[2]=u,a}updateCanopy(t,e){let i=this.canopyPos,n=[0,0,0];for(let r=0;r<this.vertInfo.length;r++){let[a,o,c]=this.vertInfo[r];this.ribPoint(a,o,c,t,e,n),i[r*3]=n[0],i[r*3+1]=n[1],i[r*3+2]=n[2]}this.canopyGeo.attributes.position.needsUpdate=!0}buildLines(){let t=this.wing.cells;this.lineDefs=[];let e=Math.max(2,Math.round(t/9));for(let n=0;n<=t;n+=e){let r=this.ribs[n].s<0?-1:1;for(let a of[.12,.62])this.lineDefs.push({r:n,xs:a,side:r,brake:!1});Math.abs(this.ribs[n].s)>.25&&this.lineDefs.push({r:n,xs:1,side:r,brake:!0})}this.linePos=new Float32Array(this.lineDefs.length*6);let i=new ce;i.setAttribute("position",new ve(this.linePos,3)),this.lineGeo=i,this.lines=new tn(i,new Oi({color:7828074,transparent:!0,opacity:.5})),this.lines.frustumCulled=!1,this.att.add(this.lines),this.updateLines(0,0)}updateLines(t,e){let i=[0,0,0];this.lineDefs.forEach((n,r)=>{this.ribPoint(n.r,n.xs,-1,t,e,i);let a=n.side<0?t:e,o=n.brake?[n.side*.3,.55-a*.55,.12]:[n.side*.21,.62,-.04];this.linePos.set(i,r*6),this.linePos.set(o,r*6+3)}),this.lineGeo.attributes.position.needsUpdate=!0}buildPilot(){let t=new Re,e=new Ce({color:this.wing.pilotColor,roughness:.8}),i=new Ce({color:3818064,roughness:.7}),n=new Ce({color:15790320,roughness:.35}),r=new Jt(new xs(.19,.38,4,10),e);r.position.set(0,.32,.05),r.rotation.x=-.35,t.add(r);let a=new Jt(new vn(.14,14,10),n);a.position.set(0,.72,-.08),t.add(a),this.head=a,this.torso=r;let o=new Jt(new xs(.21,.85,4,10),i);o.rotation.x=Math.PI/2-.12,o.position.set(0,.02,-.55),t.add(o);let c=new Jt(new Bi(.42,.12,.5),i);c.position.set(0,-.06,.02),t.add(c),this.armL=new Jt(new xn(.045,.045,1,6),e),this.armR=this.armL.clone(),t.add(this.armL,this.armR),this.pilot=t,this.att.add(t),this.updateArms(0,0)}updateArms(t,e){let i=(n,r,a)=>{let o=new O(r*.2,.52,.02),c=new O(r*.3,.55-a*.55+.03,.12-a*.08),l=o.clone().add(c).multiplyScalar(.5),h=c.clone().sub(o);n.position.copy(l),n.scale.set(1,Math.max(h.length(),.05),1),n.quaternion.setFromUnitVectors(new O(0,1,0),h.normalize())};i(this.armL,-1,t),i(this.armR,1,e)}setBrakes(t,e,i=!1){!i&&Math.abs(t-this.brakes.l)<.01&&Math.abs(e-this.brakes.r)<.01||(this.brakes.l=t,this.brakes.r=e,this.updateCanopy(t,e),this.canopyGeo.computeVertexNormals(),this.updateLines(t,e),this.updateArms(t,e))}setPov(t){this.head.visible=!t,this.torso.visible=!t,this.armL.visible=!t,this.armR.visible=!t}update(t){this.root.position.set(t.x,t.z,-t.y),this.att.rotation.set(t.pitch,-t.psi,-t.phi,"YXZ");let e=this.shape;e.kL=t.kL||0,e.kR=t.kR||0,e.kF=t.kF||0,e.ears=t.ears||0,e.sep=Math.max(t.sepK||0,t.spin?.6:0,t.reserve===2?1:0),e.t=t.t||0;let i=e.kL+e.kR+e.kF+e.ears+e.sep>.02,n=i?`m${Math.round(e.t*30)}_${Math.round(e.kL*60)}_${Math.round(e.kR*60)}_${Math.round(e.kF*60)}_${Math.round(e.ears*60)}_${Math.round(e.sep*60)}`:"still",r=n!==this.shapeKey&&(i||this.shapeKey!=="still");this.shapeKey=n,this.setBrakes(t.input.bL,t.input.bR,r);let a=this.reserveG;if(a.visible=!!t.reserve,t.reserve){let o=t.reserve===2?1:Math.min(1,(t.reserveT||0)/2.4)**2;a.scale.set(.2+.8*o,o,.2+.8*o),a.rotation.y=-t.psi}}dispose(){this.root.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()})}},ol=class{constructor(t){let e=[];for(let c=0;c<=24;c++){let l=-1+2*c/24,h=Math.sqrt(Math.max(0,1-l*l));e.push([l*t.span*.42,-(t.tipChord+(t.rootChord-t.tipChord)*h)*.3])}for(let c=24;c>=0;c--){let l=-1+2*c/24,h=Math.sqrt(Math.max(0,1-l*l));e.push([l*t.span*.42,(t.tipChord+(t.rootChord-t.tipChord)*h)*.7])}this.local=e,this.wing=t;let n=e.length;this.pos=new Float32Array((n+1)*3+12);let r=[];for(let c=1;c<n;c++)r.push(0,c,c+1);let a=n+1;r.push(a,a+1,a+2,a,a+2,a+3);let o=new ce;o.setAttribute("position",new ve(this.pos,3)),o.setIndex(r),this.geo=o,this.mat=new pn({color:0,transparent:!0,opacity:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:ni,fog:!0}),this.mesh=new Jt(o,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3}update(t,e,i){let n=i.x,r=-i.z,a=i.y;if(a<.05){this.mesh.visible=!1;return}let o=e.raycast(t.x,t.y,t.z+1+this.wing.lines*.9,-n,-r,-a,5e3,4);if(!o){this.mesh.visible=!1;return}let c=o.t*a,l=o.z<.2?[0,0]:e.grad(o.x,o.y),h=Math.sin(t.psi),u=Math.cos(t.psi),d=u,p=-h,f=Math.cos(t.phi),v=Math.sin(t.phi),g=(_,T,I,C,L)=>{let D=l[0],F=l[1],P=-a+D*n+F*r,V=(o.z+D*(_-o.x)+F*(T-o.y)-I)/(P||-1e-6);C[L]=_-n*V,C[L+1]=I-a*V+.15,C[L+2]=-(T-r*V)},m=this.wing.lines,x=t.z+1+m*f,M=m*v,y=this.local.length;g(t.x+d*M,t.y+p*M,x,this.pos,0);for(let _=0;_<y;_++){let[T,I]=this.local[_],C=M+T*f,L=t.x+d*C+h*-I,D=t.y+p*C+u*-I,F=x-T*v-Math.abs(T)*.22;g(L,D,F,this.pos,(_+1)*3)}let w=t.z+1;[[-.35,-.6],[.35,-.6],[.35,.5],[-.35,.5]].forEach(([_,T],I)=>{g(t.x+d*_+h*T,t.y+p*_+u*T,w,this.pos,(y+1+I)*3)}),this.geo.attributes.position.needsUpdate=!0,this.mat.opacity=.42*ct(1-c/450,0,1),this.mesh.visible=this.mat.opacity>.01}};var dh=["dietro","pilota","libera"],cl={dietro:"vista da dietro",pilota:"vista pilota",libera:"vista libera"},ll=class{constructor(t,e,i){this.camera=t,this.terrain=i,this.mode="dietro",this.yawOff=0,this.pitchOff=0,this.dist=24,this.heading=0,this.pos=new O,this.look=new O,this.inited=!1,this.dragging=!1,this.idle=0,this.hfov=100,this.dragId=null,e.addEventListener("pointerdown",a=>{this.dragging||(this.dragging=!0,this.dragId=a.pointerId,this.lx=a.clientX,this.ly=a.clientY,e.setPointerCapture(a.pointerId))}),e.addEventListener("pointermove",a=>{if(!this.dragging||a.pointerId!==this.dragId)return;let o=a.clientX-this.lx,c=a.clientY-this.ly;this.lx=a.clientX,this.ly=a.clientY,this.yawOff-=o*.005,this.pitchOff=ct(this.pitchOff+c*.004,-.6,1.2),this.idle=0});let n=0,r=a=>{if(a.pointerId===this.dragId&&(this.dragging=!1,this.dragId=null,a.pointerType==="touch")){let o=performance.now();o-n<300&&this.resetLook(),n=o}};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("wheel",a=>{a.preventDefault(),this.dist=ct(this.dist*(a.deltaY>0?1.12:1/1.12),8,400)},{passive:!1}),e.addEventListener("dblclick",()=>this.resetLook())}resetLook(){this.yawOff=0,this.pitchOff=this.mode==="libera"?.25:0,this.mode!=="libera"&&(this.dist=24)}setHFov(t){this.hfov=t;let e=this.camera,i=e.aspect||1.6;e.fov=ct(2*Math.atan(Math.tan(t*Math.PI/360)/i)*180/Math.PI,30,120),e.updateProjectionMatrix()}applyLook(t,e){!t.yaw&&!t.pitch||(this.yawOff=Xn(this.yawOff+t.yaw*e),this.pitchOff=ct(this.pitchOff+t.pitch*e,-.6,1.2),this.idle=0)}cycle(){return this.mode=dh[(dh.indexOf(this.mode)+1)%dh.length],this.mode==="libera"?(this.yawOff=0,this.pitchOff=.25,this.dist=Math.max(this.dist,40)):(this.yawOff=0,this.pitchOff=0),this.mode}snap(){this.inited=!1}keepAboveGround(t){let e=t.x,i=-t.z,n=Math.max(this.terrain.height(e,i),0)+2;t.y<n&&(t.y=n)}follow(t,e,i){this.heading=this.inited?this.heading+Xn(t.psi-this.heading)*(1-Math.exp(-i/.55)):t.psi,this.idle+=i,!this.dragging&&this.mode==="dietro"&&this.idle>2.5&&(this.yawOff=ri(this.yawOff,0,.8,i),this.pitchOff=ri(this.pitchOff,0,.8,i));let n=new O(t.x,t.z+1,-t.y),r=this.camera;if(e.setPov(this.mode==="pilota"),this.mode==="pilota"){e.att.updateMatrixWorld(!0);let f=new O(0,.74,-.2).applyMatrix4(e.att.matrixWorld),v=t.psi+this.yawOff,g=-.12-this.pitchOff,m=new O(Math.sin(v)*Math.cos(g),Math.sin(g),-Math.cos(v)*Math.cos(g));r.position.copy(f),r.up.set(Math.sin(t.phi*.5)*Math.cos(v),Math.cos(t.phi*.5),Math.sin(t.phi*.5)*Math.sin(v)),r.lookAt(f.clone().add(m)),r.up.set(0,1,0),this.inited=!0;return}let a=t.wing?t.wing.lines:7,o=n.clone().add(new O(0,a*.42+(t.reserve===2?5:0),0)),c,l;this.mode==="libera"?(c=this.heading+this.yawOff,l=.2+this.pitchOff):(c=this.heading+this.yawOff,l=.13+this.pitchOff);let h=new O(Math.sin(c),0,-Math.cos(c)),u=this.dist*(t.reserve===2?1.5:1),d=o.clone().addScaledVector(h,-u*Math.cos(l)).add(new O(0,u*Math.sin(l),0));this.keepAboveGround(d),this.inited?this.pos.lerp(d,1-Math.exp(-i/.12)):(this.pos.copy(d),this.inited=!0),this.keepAboveGround(this.pos),r.position.copy(this.pos);let p=o.clone().addScaledVector(h,this.mode==="dietro"?7:0);r.lookAt(p)}preview(t,e,i){let n=e*.05,r=520,a=170,o=new O(t.x+Math.sin(n)*r,t.z+a,-t.y+Math.cos(n)*r);this.keepAboveGround(o),this.inited?this.pos.lerp(o,1-Math.exp(-i/.8)):(this.pos.copy(o),this.inited=!0),this.camera.position.copy(this.pos),this.camera.lookAt(t.x,t.z-40,-t.y)}orbitLanded(t,e,i,n){n&&n.setPov(!1);let r=e*.12,a=38,o=14,c=new O(t.x+Math.sin(r)*a,t.z+o,-t.y+Math.cos(r)*a);this.keepAboveGround(c),this.pos.lerp(c,1-Math.exp(-i/.6)),this.camera.position.copy(this.pos),this.camera.lookAt(t.x,t.z+2,-t.y)}};var fh=["ArrowLeft","KeyA"],ph=["ArrowRight","KeyD"],Kd=["ArrowDown","KeyS"],jd=["ArrowUp","KeyW","Space"],Ev=["KeyQ"],Av=["KeyE"],Qd={KeyC:"camera",KeyV:"camera",KeyM:"map",KeyP:"pause",Escape:"pause",KeyR:"restart",KeyK:"sound",KeyL:"labels",KeyG:"day",KeyT:"timeFwd",KeyY:"timeBack",KeyN:"minimap",KeyH:"help",KeyB:"rewind",Backspace:"rewind",Equal:"faster",NumpadAdd:"faster",BracketRight:"faster",Minus:"slower",NumpadSubtract:"slower",BracketLeft:"slower",Digit1:"speed1",Numpad1:"speed1",KeyF:"fov",KeyX:"lookReset",KeyU:"wakes",KeyO:"ears",KeyJ:"reserve"},tf={1:"rewind",2:"ears",3:"camera",8:"map",9:"pause",12:"faster",13:"slower",10:"lookReset"},hl=class{constructor(){this.down=new Set,this.analog={bL:0,bR:0,bar:0},this.pad={bL:0,bR:0,bar:0,lookX:0,lookY:0,ws:0,active:!1},this.wsKb=0,this.padPrev=[],this.state={bL:0,bR:0,bar:0,ws:0},this.look={yaw:0,pitch:0},this.handlers={},this.enabled=!0,window.addEventListener("keydown",t=>{if(t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="SELECT"||t.target.tagName==="TEXTAREA"))return;let e=t.code;[...fh,...ph,...Kd,...jd,"Backspace"].includes(e)&&t.preventDefault(),!t.repeat&&Qd[e]&&this.fire(Qd[e],t),this.down.add(e)}),window.addEventListener("keyup",t=>this.down.delete(t.code)),window.addEventListener("blur",()=>{this.down.clear(),this.analog.bL=this.analog.bR=this.analog.bar=0})}on(t,e){var i;((i=this.handlers)[t]||(i[t]=[])).push(e)}fire(t,e){(this.handlers[t]||[]).forEach(i=>i(e))}bindBar(t,e,i="down"){let n=t.querySelector(".track")||t,r=c=>{let l=n.getBoundingClientRect(),h=i==="down"?(c.clientY-l.top)/l.height:(l.bottom-c.clientY)/l.height;return Math.min(1,Math.max(0,h))},a=null;t.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),a=c.pointerId,t.setPointerCapture(a),this.analog[e]=Math.max(.05,r(c)),t.classList.add("active")}),t.addEventListener("pointermove",c=>{c.pointerId===a&&(this.analog[e]=r(c))});let o=c=>{c.pointerId===a&&(a=null,this.analog[e]=0,t.classList.remove("active"))};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("lostpointercapture",o),t.addEventListener("contextmenu",c=>c.preventDefault())}isDown(t){return t.some(e=>this.down.has(e))}pollPad(){let e=[...navigator.getGamepads?navigator.getGamepads():[]].find(a=>a&&a.connected),i=this.pad;if(!e){i.active=!1,i.bL=i.bR=i.bar=i.lookX=i.lookY=i.ws=0;return}let n=a=>e.buttons[a]?e.buttons[a].value:0,r=a=>Math.abs(a)<.12?0:a;i.bL=n(6),i.bR=n(7),i.bar=Math.max(n(0),n(5),Math.max(0,-r(e.axes[1]||0))),i.lookX=r(e.axes[2]||0),i.lookY=r(e.axes[3]||0),i.ws=r(e.axes[0]||0),n(4)>.5&&(i.bL=Math.max(i.bL,.5)),i.active=i.bL+i.bR+i.bar>.02||i.active,e.buttons.forEach((a,o)=>{let c=a.pressed;c&&!this.padPrev[o]&&tf[o]&&this.fire(tf[o]),this.padPrev[o]=c})}update(t){t=Math.max(0,Math.min(t,.1));let e=this.state;this.pollPad();let i=this.look;if(i.yaw=(this.isDown(Av)?1.6:0)-(this.isDown(Ev)?1.6:0)+this.pad.lookX*2.2,i.pitch=this.pad.lookY*1.4,!this.enabled)return e.bL=Math.max(0,e.bL-t*3),e.bR=Math.max(0,e.bR-t*3),e.bar=Math.max(0,e.bar-t*3),e.ws=0,e;let n=this.down.has("ShiftLeft")||this.down.has("ShiftRight"),r=this.isDown(Kd),a=r||!n&&this.isDown(fh),o=r||!n&&this.isDown(ph),c=n?(this.isDown(ph)?1:0)-(this.isDown(fh)?1:0):0;this.wsKb+=Math.max(-t*2.5,Math.min(t*2.5,c-this.wsKb)),e.ws=Math.abs(this.pad.ws)>Math.abs(this.wsKb)?this.pad.ws:this.wsKb;let l=this.isDown(jd),h=(v,g,m=.8,x=2.4)=>g?Math.min(1,(v<.16?.16:v)+m*t):Math.max(0,v-x*t);this.kb=this.kb||{bL:0,bR:0,bar:0};let u=this.kb;u.bL=h(u.bL,a),u.bR=h(u.bR,o),u.bar=h(u.bar,l,1.1,2.5);let d=this.analog,p=this.pad,f=(v,g)=>Math.min(1,Math.max(0,v+(g-v)*(1-Math.exp(-t/.08))));return e.bL=f(e.bL,Math.max(u.bL,d.bL,p.bL)),e.bR=f(e.bR,Math.max(u.bR,d.bR,p.bR)),e.bar=f(e.bar,Math.max(u.bar,d.bar,p.bar)),e}};var ul=class{constructor(){this.enabled=!0,this.ctx=null,this.rate=0,this.lift=.12,this.sinkAlarm=-2.5,this.mode="off",this.nextBeep=0,this.paused=!1}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t;this.ctx=e,this.osc=e.createOscillator(),this.osc.type="square",this.filter=e.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=2400,this.gain=e.createGain(),this.gain.gain.value=0,this.osc.connect(this.filter).connect(this.gain).connect(e.destination),this.osc.start();let i=e.sampleRate*2,n=e.createBuffer(1,i,e.sampleRate),r=n.getChannelData(0),a=0;for(let o=0;o<i;o++)a=.97*a+.03*(Math.random()*2-1),r[o]=a*6;this.noise=e.createBufferSource(),this.noise.buffer=n,this.noise.loop=!0,this.windF=e.createBiquadFilter(),this.windF.type="bandpass",this.windF.frequency.value=500,this.windF.Q.value=.6,this.windG=e.createGain(),this.windG.gain.value=0,this.noise.connect(this.windF).connect(this.windG).connect(e.destination),this.noise.start(),this.aOsc=e.createOscillator(),this.aOsc.type="triangle",this.aG=e.createGain(),this.aG.gain.value=0,this.aOsc.connect(this.aG).connect(e.destination),this.aOsc.start(),this.alarm="none",this.nextAlarm=0,this.timer=setInterval(()=>this.tick(),25)}setFlight(t,e,i){if(!this.ctx)return;let n=this.ctx.currentTime,r=this.enabled&&!this.paused&&this.windOn!==!1,a=Math.max(0,(t-4)/Math.max(4,e));this.windG.gain.setTargetAtTime(r?Math.min(.11,.045*a*a):0,n,.15),this.windF.frequency.setTargetAtTime(300+55*t,n,.2);let o=i==="stallo"||i==="paracadutale"||i==="prestallo"||i==="vite"?"stall":i==="spirale"?"spiral":"none";o!==this.alarm&&(this.alarm=o,this.nextAlarm=n,o==="none"&&(this.aG.gain.cancelScheduledValues(n),this.aG.gain.setTargetAtTime(0,n,.02)))}flap(){if(!this.ctx||!this.enabled)return;let t=this.ctx,e=t.currentTime,i=t.createBufferSource();i.buffer=this.noise.buffer;let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=900;let r=t.createGain();r.gain.setValueAtTime(0,e);for(let a=0;a<4;a++)r.gain.linearRampToValueAtTime(.25,e+a*.09+.02),r.gain.linearRampToValueAtTime(.03,e+a*.09+.08);r.gain.linearRampToValueAtTime(0,e+.45),i.connect(n).connect(r).connect(t.destination),i.start(e,Math.random()),i.stop(e+.5)}tickAlarm(t){if(this.alarm==="none"||!this.enabled||this.paused)return;let e=this.aG.gain,i=this.aOsc.frequency;for(;this.nextAlarm<t+.15;){let n=this.nextAlarm;this.alarm==="stall"?(i.setValueAtTime(330,n),e.setValueAtTime(.06,n),e.setValueAtTime(0,n+.14),i.setValueAtTime(262,n+.2),e.setValueAtTime(.06,n+.2),e.setValueAtTime(0,n+.34),this.nextAlarm+=.75):([880,660,494].forEach((r,a)=>{i.setValueAtTime(r,n+a*.16),e.setValueAtTime(.06,n+a*.16),e.setValueAtTime(0,n+a*.16+.12)}),this.nextAlarm+=1)}}setRate(t){this.rate=t}setEnabled(t){this.enabled=t,t||this.silence()}setPaused(t){this.paused=t,t&&this.silence()}silence(){if(!this.ctx)return;let t=this.ctx.currentTime;this.gain.gain.cancelScheduledValues(t),this.gain.gain.setTargetAtTime(0,t,.01),this.windG&&(this.windG.gain.setTargetAtTime(0,t,.05),this.aG.gain.cancelScheduledValues(t),this.aG.gain.setTargetAtTime(0,t,.02),this.alarm="none"),this.mode="off"}tick(){if(!this.ctx||!this.enabled||this.paused)return;let t=this.ctx.currentTime;this.tickAlarm(t);let e=this.rate,i=this.gain.gain,n=this.osc.frequency;if(e>this.lift){this.mode!=="lift"&&(i.cancelScheduledValues(t),i.setValueAtTime(0,t),this.nextBeep=t+.02,this.mode="lift");let r=Math.min(1750,640+175*e),a=Math.max(.1,Math.min(.42,.44-.065*e));for(;this.nextBeep<t+.12;){let o=this.nextBeep;n.setValueAtTime(r,o),i.setValueAtTime(.11,o),i.setValueAtTime(0,o+a*.52),this.nextBeep+=a}}else e<this.sinkAlarm?(this.mode!=="sink"&&(i.cancelScheduledValues(t),this.mode="sink"),n.setTargetAtTime(Math.max(180,430+38*(e-this.sinkAlarm)),t,.05),i.setTargetAtTime(.07,t,.03)):this.mode!=="off"&&this.silence()}};var Ne=s=>document.getElementById(s),dl=class{constructor(){this.el=Ne("hud"),this.alt=Ne("h-alt"),this.agl=Ne("h-agl"),this.vario=Ne("h-vario"),this.vbar=Ne("h-vbar"),this.vbox=Ne("h-vbox"),this.time=Ne("h-time"),this.sun=Ne("h-sun"),this.cam=Ne("h-cam"),this.ctrls=Ne("ctrls"),this.lf=Ne("c-lf"),this.rf=Ne("c-rf"),this.af=Ne("c-af"),this.lp=Ne("c-lp"),this.rp=Ne("c-rp"),this.ap=Ne("c-ap"),this.speedEl=Ne("h-speed"),this.retH=Ne("ret-head"),this.retT=Ne("ret-track"),this.toastEl=Ne("toast"),this.toastTimer=0}show(t){this.el.classList.toggle("hidden",!t),this.ctrls.classList.toggle("hidden",!t)}controls(t){this.lf.style.height=t.bL*100+"%",this.rf.style.height=t.bR*100+"%",this.af.style.height=t.bar*100+"%",this.lp.textContent=Math.round(t.bL*100)+"%",this.rp.textContent=Math.round(t.bR*100)+"%",this.ap.textContent=Math.round(t.bar*100)+"%"}setSpeed(t){this.speedEl.textContent="\xD7"+t,this.speedEl.classList.toggle("fast",t>1)}reticles(t,e){let i=(n,r)=>{if(!r){n.style.display="none";return}n.style.display="block",n.style.transform=`translate(${r[0].toFixed(1)}px, ${r[1].toFixed(1)}px)`+(n===this.retT?" rotate(45deg)":"")};i(this.retH,t),i(this.retT,e)}update(t,e,i,n,r){this.alt.textContent=Me(t.z,0),this.agl.textContent=Me(Math.max(0,t.agl??0),0);let a=t.vario;this.vario.textContent=Vo(a,1),this.vbox.classList.toggle("up",a>.15),this.vbox.classList.toggle("down",a<-1.6);let o=ct(Math.abs(a)/5,0,1)*50;this.vbar.style.height=o+"%",this.vbar.style.bottom=a>=0?"50%":50-o+"%",this.vbar.classList.toggle("neg",a<0),this.time.textContent=Ii(i),this.sun.textContent=n,this.cam.textContent=r}toast(t,e="info",i=2600){this.toastEl.textContent=t,this.toastEl.className="toast show "+e,clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toastEl.className="toast"},i)}};var Be=s=>document.getElementById(s),fl=class{constructor(){this.el=Be("cockpit"),this.rose=Be("ck-rose"),this.hist=[],this.gainStart=null}show(t){this.el.classList.toggle("hidden",!t)}reset(){this.hist=[],this.gainStart=null}update(t,e,i,n,r,a){for(this.hist.push([a,t.z]);this.hist.length&&a-this.hist[0][0]>20;)this.hist.shift();let o=this.hist[0],c=this.hist.length>5?(t.z-o[1])/Math.max(1,a-o[0]):0;Math.abs(c)>15&&(this.hist=[[a,t.z]],c=0),c>.25&&this.gainStart===null&&(this.gainStart=t.z),c<-.4&&(this.gainStart=null);let l=this.gainStart===null?0:t.z-this.gainStart,h=Math.hypot(e.u,e.v)*3.6,u=(Math.atan2(-e.u,-e.v)*180/Math.PI+360)%360,d=Math.hypot(i.u,i.v)*3.6,p=(Math.atan2(-i.u,-i.v)*180/Math.PI+360)%360;Be("ck-wind").textContent=h<1?"calma":Me(h,0)+" km/h",Be("ck-wfrom").textContent=h<1?"":"da "+Pi(u)+" \xB7 "+Me(u,0)+"\xB0",Be("ck-gwind").textContent="al campo "+(d<1?"calma":Me(d,0)+" da "+Pi(p));let f=Be("ck-avg");f.textContent=Vo(c,1),f.className=c>.2?"up":c<-1.8?"down":"",Be("ck-gain").textContent=l>5?"guadagno +"+Me(l,0)+" m":"m/s su 20 s",n.cu?(Be("ck-basek").textContent="base cumuli",Be("ck-base").textContent=Me(n.lcl,0)+" m"):(Be("ck-basek").textContent="plafond termico",Be("ck-base").textContent=n.zi>150?Me(n.zi,0)+" m":"\u2013");let v=n.cu?n.lcl:n.zi;Be("ck-dbase").textContent=v>150?t.z>v?"sopra di "+Me(t.z-v,0)+" m":"mancano "+Me(v-t.z,0)+" m":"nessuna termica";let g=Math.hypot(t.vx,t.vy)*3.6;Be("ck-gs").textContent=Me(g,0)+" km/h";let m=t.vz<-.05?g/3.6/-t.vz:1/0;Be("ck-as").textContent="aria "+Me(t.V*3.6,0)+" \xB7 eff "+(Number.isFinite(m)&&m<99?m.toFixed(1):"\u221E"),Be("ck-lz").textContent=r.d>=1e3?(r.d/1e3).toFixed(1)+" km":Me(r.d,0)+" m";let x=Be("ck-need");x.textContent="serve "+(Number.isFinite(r.need)&&r.need<99?r.need.toFixed(1):"\u2013"),x.className=r.need>Math.max(4,(Number.isFinite(m)?m:9)*.85)?"warn":"";let M=(t.psi*180/Math.PI+360)%360;Be("ck-lzarrow").style.transform=`rotate(${r.bearing-M}deg)`,this.drawRose(M,e,h,i,d);let y=t.air.turb||0;this.turbAvg=(this.turbAvg||0)+(y-(this.turbAvg||0))*.12;let w=this.turbAvg,b=w<.35?0:w<.8?1:w<1.5?2:3,_=Be("ck-turb");_.textContent=["calma","leggera","turbolenta","molto turbol."][b],_.className=b?"t"+b:"";let T=t.air.wakeKind===2?"scia di edifici":t.air.wakeKind===1?"scia di alberi":t.air.wakeKind===3?"scia del paese":(t.air.rotor||0)>.5?"rotore sottovento":b?"raffiche":"aria liscia";Be("ck-turbw").textContent=T}drawRose(t,e,i,n,r){let a=this.rose,o=window.devicePixelRatio||1,c=a.clientWidth||88;a.width!==Math.round(c*o)&&(a.width=Math.round(c*o),a.height=Math.round(c*o));let l=a.getContext("2d");l.setTransform(o,0,0,o,0,0),l.clearRect(0,0,c,c);let h=c/2-4,u=c/2,d=c/2;l.strokeStyle="rgba(255,255,255,0.35)",l.lineWidth=1,l.beginPath(),l.arc(u,d,h,0,Math.PI*2),l.stroke();let p=-t*Math.PI/180;l.font="700 10px system-ui",l.textAlign="center",l.textBaseline="middle",[["N",0],["E",90],["S",180],["O",270]].forEach(([v,g])=>{let m=g*Math.PI/180+p;l.fillStyle=v==="N"?"#ffd25a":"rgba(255,255,255,0.7)",l.fillText(v,u+Math.sin(m)*(h-9),d-Math.cos(m)*(h-9))});for(let v=0;v<360;v+=30){let g=v*Math.PI/180+p;l.beginPath(),l.moveTo(u+Math.sin(g)*h,d-Math.cos(g)*h),l.lineTo(u+Math.sin(g)*(h-4),d-Math.cos(g)*(h-4)),l.stroke()}let f=(v,g,m,x)=>{if(g<1)return;let M=Math.atan2(v.u,v.v)+p,y=Math.min(h-12,8+g*.9),w=Math.sin(M),b=-Math.cos(M);l.strokeStyle=m,l.fillStyle=m,l.lineWidth=x,l.beginPath(),l.moveTo(u-w*y,d-b*y),l.lineTo(u+w*y,d+b*y),l.stroke(),l.beginPath(),l.moveTo(u+w*(y+5),d+b*(y+5)),l.lineTo(u+w*y-b*5,d+b*y+w*5),l.lineTo(u+w*y+b*5,d+b*y-w*5),l.closePath(),l.fill()};f(n,r,"rgba(120,220,255,0.8)",2),f(e,i,"#ffffff",3),l.fillStyle="#ffd25a",l.beginPath(),l.moveTo(u,d-6),l.lineTo(u+5,d+5),l.lineTo(u,d+2),l.lineTo(u-5,d+5),l.closePath(),l.fill()}};var pl=class{constructor(t,e,i,n){this.img=t,this.hf=e.near,this.sites=i,this.features=n,this.mini=document.getElementById("minimap"),this.fullWrap=document.getElementById("map-full"),this.full=document.getElementById("map-canvas"),this.fullOn=!1,this.miniOn=!0,this.miniRadius=3200;let r=a=>this.hf.inside(a.x,a.y,200);this.places=(n.places||[]).filter(r),this.peaks=(n.peaks||[]).filter(a=>r(a)&&a.ele&&a.ele>500).sort((a,o)=>o.ele-a.ele).slice(0,14)}toggleFull(t=!this.fullOn){return this.fullOn=t,this.fullWrap.classList.toggle("hidden",!t),t}toggleMini(t=!this.miniOn){this.miniOn=t,this.mini.classList.toggle("hidden",!t)}imgXY(t,e){let i=this.hf,n=this.img.width,r=this.img.height;return[(t-i.x0)/(i.x1-i.x0)*n,(i.y1-e)/(i.y1-i.y0)*r]}drawClouds(t,e,i,n){if(i)for(let r of i){if(r.a<.08)continue;let[a,o]=e(r.x,r.y);t.fillStyle=`rgba(255,255,255,${.22*r.a})`,t.beginPath(),t.arc(a,o,Math.max(2,r.R*n),0,Math.PI*2),t.fill()}}drawOverlays(t,e,i,n,r={}){t.lineWidth=Math.max(1,1.4*n);for(let a of this.features.lines||[])t.strokeStyle=a.kind==="hv"?"rgba(255,70,60,0.9)":"rgba(255,140,60,0.8)",t.setLineDash(a.kind==="hv"?[]:[4,3]),t.beginPath(),a.pts.forEach((o,c)=>{let[l,h]=e(o[0],o[1]);c?t.lineTo(l,h):t.moveTo(l,h)}),t.stroke();t.setLineDash([]);for(let a of this.sites.landings)a.polygon&&(t.fillStyle="rgba(80,255,140,0.35)",t.strokeStyle="rgba(80,255,140,0.95)",t.lineWidth=1.5,t.beginPath(),a.polygon.forEach((o,c)=>{let[l,h]=e(o[0],o[1]);c?t.lineTo(l,h):t.moveTo(l,h)}),t.closePath(),t.fill(),t.stroke());for(let a of this.sites.takeoffs){let[o,c]=e(a.x,a.y);t.fillStyle="#ffd25a",t.strokeStyle="#000",t.lineWidth=1,t.beginPath(),t.moveTo(o,c-7),t.lineTo(o+6,c+5),t.lineTo(o-6,c+5),t.closePath(),t.fill(),t.stroke(),r.labels&&this.label(t,o+8,c+4,a.name+" "+Math.round(a.h)+" m","#ffd25a")}if(i&&i.track&&i.track.length>1){t.lineWidth=2.2;for(let h=1;h<i.track.length;h++){let u=i.track[h-1],d=i.track[h],p=d.vz;t.strokeStyle=p>.2?"rgba(90,255,120,0.95)":p<-2?"rgba(255,90,90,0.9)":"rgba(255,255,255,0.85)";let[f,v]=e(u.x,u.y),[g,m]=e(d.x,d.y);t.beginPath(),t.moveTo(f,v),t.lineTo(g,m),t.stroke()}let[a,o]=e(i.track[i.track.length-1].x,i.track[i.track.length-1].y),[c,l]=e(i.x,i.y);t.strokeStyle="rgba(255,255,255,0.85)",t.beginPath(),t.moveTo(a,o),t.lineTo(c,l),t.stroke()}if(i&&i.state!=="idle"){let[a,o]=e(i.x,i.y);t.save(),t.translate(a,o),t.rotate(i.psi),t.fillStyle="#fff",t.strokeStyle="#000",t.lineWidth=1.5,t.beginPath(),t.moveTo(0,-10),t.lineTo(7,8),t.lineTo(0,4),t.lineTo(-7,8),t.closePath(),t.fill(),t.stroke(),t.restore()}}label(t,e,i,n,r="#fff"){t.font="600 12px system-ui, sans-serif",t.lineWidth=3,t.strokeStyle="rgba(0,0,0,0.75)",t.strokeText(n,e,i),t.fillStyle=r,t.fillText(n,e,i)}windArrow(t,e,i,n){if(!n||n.kmh<.5){this.label(t,e-16,i+4,"calma","#cfe");return}let r=(n.from+180)*Math.PI/180;t.save(),t.translate(e,i),t.rotate(r),t.strokeStyle="#cfe",t.fillStyle="#cfe",t.lineWidth=2.5,t.beginPath(),t.moveTo(0,12),t.lineTo(0,-10),t.stroke(),t.beginPath(),t.moveTo(0,-14),t.lineTo(5,-6),t.lineTo(-5,-6),t.closePath(),t.fill(),t.restore(),this.label(t,e+12,i+4,Math.round(n.kmh)+" km/h","#cfe")}drawMini(t,e,i){if(!this.miniOn||!this.img)return;let n=this.mini,r=window.devicePixelRatio||1,a=n.clientWidth,o=n.clientHeight;n.width!==a*r&&(n.width=a*r,n.height=o*r);let c=n.getContext("2d");c.setTransform(r,0,0,r,0,0),c.clearRect(0,0,a,o);let l=this.miniRadius,h=t.x,u=t.y,d=a/(2*l),p=(x,M)=>[a/2+(x-h)*d,o/2-(M-u)*d],[f,v]=this.imgXY(h-l,u+l),[g,m]=this.imgXY(h+l,u-l);c.fillStyle="#123",c.fillRect(0,0,a,o),c.drawImage(this.img,f,v,g-f,m-v,0,0,a,o),this.drawClouds(c,p,i,d),this.drawOverlays(c,p,t,1),this.windArrow(c,22,22,e),c.fillStyle="#fff",c.font="700 11px system-ui",c.fillText("N",a-14,15)}drawFull(t,e,i){if(!this.fullOn||!this.img)return;let n=this.full,r=window.devicePixelRatio||1,a=n.clientWidth,o=n.clientHeight;(n.width!==Math.round(a*r)||n.height!==Math.round(o*r))&&(n.width=Math.round(a*r),n.height=Math.round(o*r));let c=n.getContext("2d");c.setTransform(r,0,0,r,0,0),c.fillStyle="#0b1622",c.fillRect(0,0,a,o);let l=this.img.width,h=this.img.height,u=Math.min(a/l,o/h),d=(a-l*u)/2,p=(o-h*u)/2;c.drawImage(this.img,d,p,l*u,h*u);let f=(x,M)=>{let[y,w]=this.imgXY(x,M);return[d+y*u,p+w*u]};c.save(),c.beginPath(),c.rect(d,p,l*u,h*u),c.clip();for(let x of this.places){let[M,y]=f(x.x,x.y);c.fillStyle="#fff",c.beginPath(),c.arc(M,y,2.5,0,6.3),c.fill(),this.label(c,M+5,y-4,x.name)}for(let x of this.peaks){let[M,y]=f(x.x,x.y);c.fillStyle="#ffe9b0",c.beginPath(),c.moveTo(M,y-4),c.lineTo(M+4,y+3),c.lineTo(M-4,y+3),c.fill(),this.label(c,M+6,y+4,x.name+" "+Math.round(x.ele),"#ffe9b0")}this.drawClouds(c,f,i,l*u/(this.hf.x1-this.hf.x0)),this.drawOverlays(c,f,t,1.3,{labels:!0}),c.restore();let[v]=f(0,0),[g]=f(2e3,0),m=g-v;c.fillStyle="rgba(0,0,0,0.55)",c.fillRect(16,o-40,m+20,26),c.strokeStyle="#fff",c.lineWidth=2,c.beginPath(),c.moveTo(26,o-22),c.lineTo(26+m,o-22),c.stroke(),this.label(c,26,o-27,"2 km"),this.windArrow(c,a-60,40,e),this.label(c,a-64,76,"N \u2191")}};var mh=5e3,ef=160;function Rv(){let t=wn(128,4,4,91),e=new Uint8Array(16384*4);for(let n=0;n<128;n++)for(let r=0;r<128;r++){let a=(r+.5)/128*2-1,o=(n+.5)/128*2-1,c=Math.sqrt(a*a+o*o),l=t[n*128+r],h=ct(1-c*(.85+.45*(1-l)),0,1);h=Math.pow(h,.8)*(.55+.6*l);let u=(n*128+r)*4;e[u]=e[u+1]=e[u+2]=255,e[u+3]=ct(h,0,1)*255}let i=new ii(e,128,128,Fe);return i.minFilter=Ve,i.magFilter=ue,i.generateMipmaps=!0,i.needsUpdate=!0,i}function Cv(s){let t=s>>>0||1;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var ml=class{constructor(t){let e=new nn(1,1),i=new yr;i.index=e.index,i.setAttribute("position",e.attributes.position),i.setAttribute("uv",e.attributes.uv),this.aCenter=new mn(new Float32Array(mh*3),3),this.aInfo=new mn(new Float32Array(mh*4),4),this.aCenter.setUsage(Uo),this.aInfo.setUsage(Uo),i.setAttribute("aCenter",this.aCenter),i.setAttribute("aInfo",this.aInfo),i.instanceCount=0,this.geo=i,this.uniforms={uTex:{value:Rv()},uSunDir:{value:new O(0,1,0)},uSunCol:{value:new Ut(1,1,1)},uSunI:{value:5},uAmb:{value:new Ut(.55,.62,.72)},uFogCol:{value:new Ut(.7,.75,.8)},uFogD:{value:2e-5}};let n=new ci({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:`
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
        }`});this.mesh=new Jt(i,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,t.add(this.mesh);let r=new vn(1,14,8),a=new pn({colorWrite:!1,depthWrite:!1});this.proxy=new er(r,a,ef),this.proxy.castShadow=!0,this.proxy.receiveShadow=!1,this.proxy.frustumCulled=!1,this.proxy.count=0,t.add(this.proxy),this.m4=new oe,this.q=new vi,this.sc=new O,this.ps=new O,this.layouts=new Map,this.order=[],this.tmp=new O,this.frame=0}layout(t){let e=this.layouts.get(t.seed);if(e)return e;let i=Cv(t.seed),n=Math.round(22+26*i());e=[];for(let r=0;r<n;r++){let a=i()*Math.PI*2,o=Math.sqrt(i())*.95,c=Math.pow(Math.max(0,1-o*o),.65);e.push({x:Math.cos(a)*o,z:Math.sin(a)*o,y:i()*c,s:.32+.3*i(),base:o})}for(let r=0;r<10;r++){let a=r/10*Math.PI*2+i(),o=.25+.55*i();e.push({x:Math.cos(a)*o,z:Math.sin(a)*o,y:.02,s:.38+.2*i(),base:o})}return this.layouts.set(t.seed,e),e}update(t,e,i,n){let r=this.uniforms;r.uSunDir.value.copy(i.sunDir),r.uSunCol.value.copy(i.sun.color),r.uSunI.value=i.sun.intensity,r.uFogCol.value.copy(n.fog.color),r.uFogD.value=n.fog.density,r.uAmb.value.setRGB(.5,.58,.7).multiplyScalar(.4+n.environmentIntensity);let a=[],o=e.position;for(let u of t){if(u.a<=.01)continue;let d=this.layout(u),p=u.R,f=u.H,v=u.x,g=-u.y,m=ct(u.a,0,1)*(.55+.45*Math.min(1,u.g*2)),x=Math.max(.35,Math.min(1,u.g*2.2))*(u.a<.6?.6+.4*u.a:1),M=Math.ceil(d.length*x);for(let y=0;y<M&&a.length<mh;y++){let w=d[y],b=(w.s*p*.95+40)*(.6+.4*Math.min(1,u.g*1.5)),_=u.base+b*.32+w.y*Math.max(0,f-b*.4);a.push([v+w.x*p,_,g+w.z*p,b*1.9,(_-u.base)/Math.max(f,60),m*(.75+.25*w.base),u.base])}}for(let u of a)u[7]=(u[0]-o.x)**2+(u[1]-o.y)**2+(u[2]-o.z)**2;a.sort((u,d)=>d[7]-u[7]);let c=this.aCenter.array,l=this.aInfo.array;for(let u=0;u<a.length;u++){let d=a[u];c[u*3]=d[0],c[u*3+1]=d[1],c[u*3+2]=d[2],l[u*4]=d[3],l[u*4+1]=d[4],l[u*4+2]=d[5],l[u*4+3]=d[6]}this.geo.instanceCount=a.length,this.aCenter.needsUpdate=!0,this.aInfo.needsUpdate=!0;let h=0;for(let u of t){if(h>=ef)break;if(u.a<.15)continue;let d=Math.max(.2,u.a);this.ps.set(u.x,u.base+u.H*.35,-u.y),this.sc.set(u.R*.82*d,Math.max(30,u.H*.45),u.R*.82*d),this.m4.compose(this.ps,this.q,this.sc),this.proxy.setMatrixAt(h++,this.m4)}this.proxy.count=h,this.proxy.instanceMatrix.needsUpdate=!0,this.layouts.size>600&&this.layouts.clear()}};var mi=s=>document.getElementById(s),nf=[["Temperature",[["tmax","T massima al suolo",0,40,.5,"\xB0C"],["amp","Escursione giorno-notte",2,16,.5,"\xB0C"],["td","Rugiada al suolo (Td)",-12,24,.5,"\xB0C"],["t1500","T a 1500 m",-12,26,.5,"\xB0C"],["lapse","Gradiente fino all'inversione",.4,1,.01,"\xB0C/100 m"],["lapseUp","Gradiente sopra l'inversione",.4,1,.01,"\xB0C/100 m"]]],["Inversione",[["invBase","Quota della base",300,5500,50,"m"],["invThick","Spessore",0,800,25,"m"],["invDT","Intensit\xE0",0,8,.5,"\xB0C"]]],["Vento",[["w0kmh","Al suolo",0,50,1,"km/h","w0dir"],["w1kmh","A 1000 m",0,60,1,"km/h","w1dir"],["w2kmh","A 2500 m",0,80,1,"km/h","w2dir"]]],["Cielo e mare",[["veilAm","Velature al mattino",0,1,.05,"%"],["veilPm","Velature al pomeriggio",0,1,.05,"%"],["tsea","T del mare",10,30,.5,"\xB0C"]]],["Evoluzione nella giornata",[["dTd","Umidit\xE0 (Td) per ora",-1,1,.05,"\xB0C/h"],["dT1500","T in quota per ora",-1,1,.05,"\xB0C/h"]]]];function Pv(s,t){return t==="%"?Math.round(s*100)+" %":t==="\xB0C/100 m"?s.toFixed(2)+" "+t:t==="\xB0C/h"?(s>0?"+":"")+s.toFixed(2)+" "+t:(Math.abs(s)<10&&s%1?s.toFixed(1):String(Math.round(s)))+" "+t}var gl=class{constructor(t,e){this.day=t,this.ctx=e,this.el=mi("daypanel"),this.inputs={},this.minutesView=750,this.dirty=!1,this.build()}build(){let t=mi("dp-presets");t.innerHTML=Object.entries(nh).map(([i,n])=>`<button class="chip" data-p="${i}">${n.label}</button>`).join(""),t.querySelectorAll("button").forEach(i=>i.onclick=()=>{let n=nh[i.dataset.p].p;this.day.set({...Ls,tsea:this.day.p.tsea,...n}),this.sync(),this.changed()});let e=mi("dp-form");e.innerHTML=nf.map(([i,n])=>`<fieldset><legend>${i}</legend>${n.map(([r,a,o,c,l,h,u])=>`
      <label class="dp-row"><span>${a}</span>
        ${u?`<select data-dir="${u}">${[...Array(16).keys()].map(d=>`<option value="${d*22.5}">${Pi(d*22.5)}</option>`).join("")}</select>`:""}
        <input type="range" data-k="${r}" min="${o}" max="${c}" step="${l}">
        <b data-v="${r}"></b></label>`).join("")}</fieldset>`).join("")+'<fieldset><legend>Brezza di mare</legend><label class="dp-row"><span>Brezza attiva</span><input type="checkbox" id="dp-breeze"><b></b></label></fieldset>',e.querySelectorAll("input[type=range]").forEach(i=>{this.inputs[i.dataset.k]=i,i.oninput=()=>{this.day.set({[i.dataset.k]:Number(i.value)}),this.showVal(i.dataset.k),this.changed()}}),e.querySelectorAll("select[data-dir]").forEach(i=>{this.inputs[i.dataset.dir]=i,i.onchange=()=>{this.day.set({[i.dataset.dir]:Number(i.value)}),this.changed()}}),mi("dp-breeze").onchange=i=>{this.day.set({breeze:i.target.checked?1:0}),this.changed()},mi("dp-hour").oninput=i=>{this.minutesView=Number(i.target.value),this.draw()},mi("dp-close").onclick=()=>this.close(),mi("dp-reset").onclick=()=>{this.day.set({...Ls,tsea:Ds(this.ctx.doy())}),this.sync(),this.changed()},window.addEventListener("resize",()=>{this.isOpen()&&this.draw()})}units(t){for(let[,e]of nf)for(let i of e)if(i[0]===t)return i[5];return""}showVal(t){let e=this.el.querySelector(`[data-v="${t}"]`);e&&(e.textContent=Pv(this.day.p[t],this.units(t)))}sync(){for(let[t,e]of Object.entries(this.inputs))if(e.tagName==="SELECT"){let i=Math.round((this.day.p[t]%360+360)%360/22.5)*22.5%360;e.value=String(i)}else e.value=String(this.day.p[t]),this.showVal(t);mi("dp-breeze").checked=!!this.day.p.breeze}changed(){this.dirty=!0,this.draw(),this.ctx.onApply(!1)}isOpen(){return!this.el.classList.contains("hidden")}open(){this.minutesView=Math.round(this.ctx.minutes());let t=mi("dp-hour");t.value=String(ct(this.minutesView,480,1140)),this.dirty=!1,this.sync(),this.el.classList.remove("hidden"),requestAnimationFrame(()=>this.draw())}close(){this.el.classList.add("hidden"),this.ctx.onClose(this.dirty)}draw(){let t=this.minutesView,e=this.day.diag(t,this.ctx.sunElev(t)),i=this.day.breeze(t,this.ctx.doy()),n=i.k*i.max*3.6,r=Qo(e,this.day,n);mi("dp-hourlbl").textContent=Ii(t);let a=e.cu?`base cumuli <b>${Me(e.lcl,0)} m</b> \xB7 spessore nube <b>${Me(e.depth,0)} m</b>`:`plafond <b>${e.zi>150?Me(e.zi,0)+" m":"\u2013"}</b> \xB7 cumuli non si formano (base teorica ${Me(e.lcl,0)} m)`;mi("dp-sum").innerHTML=`<div class="dp-verdict">${r.verdict}: ${r.term}${r.climb>.3?` (~${r.climb.toFixed(1)} m/s nei nuclei)`:""}</div>
      <div>${e.sky}</div>
      <div>al suolo ${e.Ts.toFixed(1)} \xB0C, bolla ${e.T0.toFixed(1)} \xB0C, rugiada ${e.Td.toFixed(1)} \xB0C \xB7 ${a}</div>
      <div>vento a 1000 m ${Math.round(this.day.p.w1kmh)} km/h da ${Pi(this.day.p.w1dir)} \xB7 brezza al campo ${Math.round(n)} km/h</div>
      ${r.notes.length?`<div class="dp-notes">${r.notes.join(" \xB7 ")}</div>`:""}`,this.drawEmagram(e,t),this.drawDay()}drawEmagram(t,e){let i=mi("dp-emagram"),n=window.devicePixelRatio||1,r=i.clientWidth,a=i.clientHeight;i.width=r*n,i.height=a*n;let o=i.getContext("2d");o.setTransform(n,0,0,n,0,0),o.clearRect(0,0,r,a);let c=ct(Math.max(4e3,(t.cloudTop||0)+600),4e3,1e4),l=this.day,h=Math.ceil((t.T0+4)/5)*5,u=Math.floor((l.envT(c,e)-4)/5)*5,d={l:38,r:10,t:10,b:22},p=x=>d.l+(x-u)/(h-u)*(r-d.l-d.r),f=x=>a-d.b-x/c*(a-d.t-d.b);o.font="10px system-ui",o.lineWidth=1,o.strokeStyle="rgba(255,255,255,0.08)",o.fillStyle="rgba(255,255,255,0.5)";for(let x=u;x<=h;x+=5)o.beginPath(),o.moveTo(p(x),f(0)),o.lineTo(p(x),f(c)),o.stroke(),o.fillText(x+"\xB0",p(x)-7,a-7);let v=c>6e3?1e3:500;for(let x=0;x<=c;x+=v)o.beginPath(),o.moveTo(d.l,f(x)),o.lineTo(r-d.r,f(x)),o.stroke(),o.fillText(String(x),2,f(x)+3);o.strokeStyle="rgba(255,190,120,0.12)";for(let x=u;x<=h+40;x+=5)o.beginPath(),o.moveTo(p(x),f(0)),o.lineTo(p(x-Is*c/100),f(c)),o.stroke();o.setLineDash([2,4]),o.strokeStyle="rgba(255,210,90,0.45)",o.fillStyle="rgba(255,210,90,0.8)";for(let x of this.ctx.sites.takeoffs)o.beginPath(),o.moveTo(d.l,f(x.h)),o.lineTo(r-d.r,f(x.h)),o.stroke(),o.fillText(x.name,r-d.r-92,f(x.h)-3);o.setLineDash([]),l.p.invDT>0&&l.p.invThick>0&&(o.fillStyle="rgba(255,120,60,0.12)",o.fillRect(d.l,f(l.p.invBase+l.p.invThick),r-d.l-d.r,f(l.p.invBase)-f(l.p.invBase+l.p.invThick))),t.cu&&(o.fillStyle="rgba(255,255,255,0.16)",o.fillRect(d.l,f(t.cloudTop),r-d.l-d.r,f(t.lcl)-f(t.cloudTop))),o.strokeStyle="#ff6b5f",o.lineWidth=2.2,o.beginPath();for(let x=0;x<=c;x+=25){let M=p(l.envT(x,e)),y=f(x);x?o.lineTo(M,y):o.moveTo(M,y)}o.stroke(),o.strokeStyle="#6fb6ff",o.setLineDash([5,4]),o.lineWidth=1.6,o.beginPath(),o.moveTo(p(t.Td),f(0)),o.lineTo(p(t.Td-ih*t.lcl/100),f(t.lcl)),o.stroke(),o.setLineDash([]),o.strokeStyle="#ffd25a",o.lineWidth=2,o.beginPath();let g=t.cu?t.cloudTop:t.zi;for(let x=0;x<=Math.min(c,g+1);x+=25){let M=p(t.Tp(x)),y=f(x);x?o.lineTo(M,y):o.moveTo(M,y)}o.stroke();let m=(x,M,y)=>{o.strokeStyle=y,o.fillStyle=y,o.lineWidth=1.4,o.beginPath(),o.moveTo(d.l,f(x)),o.lineTo(r-d.r,f(x)),o.stroke(),o.font="600 11px system-ui",o.fillText(M,d.l+4,f(x)-4),o.font="10px system-ui"};t.cu?(m(t.lcl,"base "+Math.round(t.lcl)+" m","#ffffff"),m(t.cloudTop,"cima "+Math.round(t.cloudTop)+" m","rgba(255,255,255,0.6)")):t.zi>150&&m(t.zi,"plafond "+Math.round(t.zi)+" m","#9fe7ff"),o.fillStyle="rgba(255,255,255,0.6)",o.fillText("\u2014 curva di stato   \u2014 bolla (+1,5 \xB0C)   - - rugiada",d.l+4,d.t+10)}drawDay(){let t=mi("dp-daychart"),e=window.devicePixelRatio||1,i=t.clientWidth,n=t.clientHeight;t.width=i*e,t.height=n*e;let r=t.getContext("2d");r.setTransform(e,0,0,e,0,0),r.clearRect(0,0,i,n);let a=this.day.forecast(this.ctx.sunElev,8,18),o=ct(Math.max(2500,...a.map(p=>(p.cu?Math.min(p.cloudTop,6e3):p.zi)+300)),2500,6500),c={l:38,r:10,t:14,b:20},l=p=>c.l+(p-8)/10*(i-c.l-c.r),h=p=>n-c.b-p/o*(n-c.t-c.b);r.font="10px system-ui",r.fillStyle="rgba(255,255,255,0.5)",r.strokeStyle="rgba(255,255,255,0.08)";for(let p=0;p<=o;p+=1e3)r.beginPath(),r.moveTo(c.l,h(p)),r.lineTo(i-c.r,h(p)),r.stroke(),r.fillText(String(p),2,h(p)+3);for(let p=8;p<=18;p+=2)r.fillText(p+"h",l(p)-6,n-6);let u=(i-c.l-c.r)/a.length*.8;for(let p of a){let f=l(p.h)-u/2,v=ct(p.wstar*1.15/3.2,0,1);p.zi>150&&p.wstar>.35&&(r.fillStyle=`rgba(${Math.round(60+195*v)}, ${Math.round(170+40*(1-v))}, ${Math.round(255-180*v)}, 0.55)`,r.fillRect(f,h(p.zi),u,h(0)-h(p.zi))),p.cu&&(r.fillStyle=p.depth>3500?"rgba(180,180,200,0.9)":"rgba(255,255,255,0.75)",r.fillRect(f,h(Math.min(p.cloudTop,o)),u,h(p.lcl)-h(Math.min(p.cloudTop,o))))}r.strokeStyle="#7cf2c8",r.lineWidth=1.6,r.beginPath(),a.forEach((p,f)=>{let v=n-c.b-p.br*3.6/30*(n-c.t-c.b)*.35;f?r.lineTo(l(p.h),v):r.moveTo(l(p.h),v)}),r.stroke();let d=l(this.minutesView/60);r.strokeStyle="#ffd25a",r.lineWidth=1.5,r.beginPath(),r.moveTo(d,c.t),r.lineTo(d,n-c.b),r.stroke(),r.fillStyle="rgba(255,255,255,0.65)",r.fillText("plafond e forza della termica (colore) \xB7 nubi in bianco \xB7 brezza in verde",c.l+4,c.t-3)}};var Br=class{constructor(t,e,i){this.x=t,this.y=e;let n=Math.max(i.height(t,e),0);this.group=new Re,this.group.position.set(t,n,-e);let r=new Jt(new xn(.05,.07,6,6),new Ce({color:12567495,roughness:.5,metalness:.4}));r.position.y=3,this.group.add(r);let a=new xn(.42,.22,2.4,14,5,!0);a.translate(0,-1.2,0);let o=[],c=a.attributes.position;for(let l=0;l<c.count;l++){let u=Math.floor(-c.getY(l)/2.4*5-.001)%2===0?new Ut(16734751):new Ut(16119285);o.push(u.r,u.g,u.b)}a.setAttribute("color",new Xt(o,3)),this.sock=new Jt(a,new Ce({vertexColors:!0,side:ni,roughness:.8})),this.pivot=new Re,this.pivot.position.y=5.9,this.pivot.add(this.sock),this.group.add(this.pivot),this.t=Math.random()*10}update(t,e){this.t+=t;let i=Math.hypot(e.u,e.v)*3.6,n=ct(i/26,0,1),r=Math.atan2(e.u,e.v),a=Math.sin(this.t*(3+i*.2))*(.05+.08*n);this.pivot.rotation.order="YXZ",this.pivot.rotation.y=-r+a*.6,this.pivot.rotation.x=n*86*Lt+4*Lt+a}};function sf(s,t,e){let i=Math.max(e.height(s,t),0)+.08,n=new Re,r=new Jt(new ar(6,40),new Ce({color:16738842,roughness:.9}));r.rotation.x=-Math.PI/2;let a=new Jt(new ur(2.2,3.4,40),new Ce({color:16777215,roughness:.9}));return a.rotation.x=-Math.PI/2,a.position.y=.02,n.add(r,a),n.position.set(s,i,-t),n.traverse(o=>{o.material&&(o.material.polygonOffset=!0,o.material.polygonOffsetFactor=-2)}),n}var xl=class{constructor(t,e,i){this.container=t,this.items=e.map(n=>{let r=document.createElement("div");r.className="plabel",r.textContent=n.name,t.appendChild(r);let a=Math.max(i.height(n.x,n.y),0);return{el:r,v:new O(n.x,a+40,-n.y),shown:!1}}),this.on=!0,this.tmp=new O}toggle(t=!this.on){return this.on=t,t||this.items.forEach(e=>{e.el.style.display="none",e.shown=!1}),t}update(t,e,i){if(!this.on)return;let n=[],r=[];for(let a of this.items){let o=a.v.distanceTo(t.position),c=this.tmp.copy(a.v).applyMatrix4(t.matrixWorldInverse).z<-1;this.tmp.copy(a.v).project(t);let l=c&&o<9e3&&Math.abs(this.tmp.x)<1.05&&Math.abs(this.tmp.y)<1.05;a.d=o,a.sx=(this.tmp.x+1)/2*e,a.sy=(1-this.tmp.y)/2*i,l?r.push(a):a.shown&&(a.el.style.display="none",a.shown=!1)}r.sort((a,o)=>a.d-o.d);for(let a of r){let c=!n.some(l=>Math.abs(l.sx-a.sx)<90&&Math.abs(l.sy-a.sy)<22);c!==a.shown&&(a.el.style.display=c?"block":"none",a.shown=c),c&&(n.push(a),a.el.style.transform=`translate(${a.sx}px, ${a.sy}px) translate(-50%, -100%)`,a.el.style.opacity=String(ct(1.25-a.d/9e3,.3,1)))}}};var se=s=>document.getElementById(s),rf={gallodoro:[{label:"E",hd:100},{label:"NE",hd:70},{label:"SE",hd:130}],veneretta:[{label:"E",hd:85},{label:"NE",hd:62},{label:"SO",hd:220}]};function Rn(s,t,e,i){s.innerHTML="";for(let n of t){let r=document.createElement("button");r.className="chip"+(n.value===e?" on":""),r.innerHTML=n.html,r.onclick=()=>{[...s.children].forEach(a=>a.classList.remove("on")),r.classList.add("on"),i(n.value)},s.appendChild(r)}}function Iv(){try{return new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Rome"}).format(new Date)}catch{return new Date().toISOString().slice(0,10)}}var vl=class{constructor(t,e,i,n,r,a){this.sites=t,this.origin=e,this.onChange=n,this.cfg={takeoff:t.takeoffs[0].id,launch:0,wing:"ena",date:Iv(),minutes:750,windFrom:90,windKmh:0,quality:i,terrain:"sat",turb:"real",fov:100,incidents:"real",coach:"voce"};try{let c=JSON.parse(localStorage.getItem("termiche.cfg")||"null");c&&Object.assign(this.cfg,c,{quality:i})}catch{}this.buildTakeoffs(),this.buildWing(),this.buildTime(),Rn(se("m-q"),["alta","media","bassa"].map(c=>({value:c,html:c})),i,c=>a(c)),Rn(se("m-terrain"),[{value:"sat",html:"satellite"},{value:"draw",html:"disegnato"}],this.cfg.terrain,c=>{this.cfg.terrain=c,this.save(),n("terrain")}),Rn(se("m-turb"),[{value:"off",html:"spenta"},{value:"real",html:"realistica"},{value:"forte",html:"forte"}],this.cfg.turb,c=>{this.cfg.turb=c,this.save(),n("turb")}),Rn(se("m-inc"),[{value:"off",html:"no"},{value:"real",html:"realistici"},{value:"severi",html:"severi"}],this.cfg.incidents,c=>{this.cfg.incidents=c,this.save(),n("incidents")}),Rn(se("m-coach"),[{value:"voce",html:"a voce"},{value:"testo",html:"solo testo"},{value:"off",html:"spento"}],this.cfg.coach,c=>{this.cfg.coach=c,this.save(),n("coach")});let o=se("m-fov");o.value=this.cfg.fov,se("m-fovlbl").textContent=this.cfg.fov+"\xB0",o.oninput=()=>{this.cfg.fov=+o.value,se("m-fovlbl").textContent=o.value+"\xB0",n("fov")},o.onchange=()=>this.save(),se("m-go").onclick=()=>{this.save(),r(this.cfg)}}save(){let{takeoff:t,launch:e,wing:i,minutes:n,date:r,terrain:a,turb:o,fov:c,incidents:l,coach:h}=this.cfg;localStorage.setItem("termiche.cfg",JSON.stringify({takeoff:t,launch:e,wing:i,minutes:n,date:r,terrain:a,turb:o,fov:c,incidents:l,coach:h}))}setWorldNote(t){se("m-world").innerHTML=t}get takeoff(){return this.sites.takeoffs.find(t=>t.id===this.cfg.takeoff)}get heading(){return rf[this.cfg.takeoff][this.cfg.launch]?.hd??this.takeoff.heading}buildTakeoffs(){Rn(se("m-to"),this.sites.takeoffs.map(t=>({value:t.id,html:`${t.name}<small>${Math.round(t.h)} m</small>`})),this.cfg.takeoff,t=>{this.cfg.takeoff=t,this.cfg.launch=0,this.buildLaunch(),this.onChange("takeoff")}),this.buildLaunch()}buildLaunch(){let t=rf[this.cfg.takeoff];this.cfg.launch>=t.length&&(this.cfg.launch=0),Rn(se("m-dir"),t.map((e,i)=>({value:i,html:"decollo "+e.label})),this.cfg.launch,e=>{this.cfg.launch=e,this.onChange("launch")})}buildWing(){let t=()=>{let e=Gi[this.cfg.wing];Jd(se("m-polar"),e);let i=hh(e);se("m-wingnote").textContent=`trim ${Math.round(e.vtrim*3.6)} km/h \xB7 caduta min ${e.wmin.toFixed(2)} m/s \xB7 max ${Math.round(e.vmax*3.6)} km/h \xB7 efficienza ${i.ld.toFixed(1)} (trim ${(e.vtrim/Zd(e)).toFixed(1)})`};Rn(se("m-wing"),Object.values(Gi).map(e=>({value:e.id,html:`${e.label}<small>${e.name.replace(e.label,"").trim()}</small>`})),this.cfg.wing,e=>{this.cfg.wing=e,t(),this.onChange("wing")}),requestAnimationFrame(t)}buildTime(){let t=se("m-date"),e=se("m-time");t.value=this.cfg.date;let i=n=>{let r=zd(this.cfg.date,this.origin.lat,this.origin.lon),a=Math.max(0,(r.rise??360)-30),o=Math.min(1439,(r.set??1200)+30);e.min=String(a),e.max=String(o),n&&(this.cfg.minutes=Math.min(Math.max(this.cfg.minutes,a),o)),e.value=String(this.cfg.minutes),se("m-timelbl").textContent=Ii(this.cfg.minutes);let c=Yn(qn(this.cfg.date,this.cfg.minutes),this.origin.lat,this.origin.lon);se("m-sun").textContent=`alba ${Ii(r.rise??0)} \xB7 tramonto ${Ii(r.set??0)} \xB7 sole ${c.elevation.toFixed(0)}\xB0 alto, da ${Pi(c.azimuth)} (${c.azimuth.toFixed(0)}\xB0)`};t.onchange=()=>{t.value&&(this.cfg.date=t.value,i(!0),this.onChange("time"))},e.oninput=()=>{this.cfg.minutes=Number(e.value),i(!1),this.onChange("time")},i(!0),this.refreshTime=i}setDaySummary(t){se("m-daysum").innerHTML=t}show(t){se("menu").classList.toggle("hidden",!t)}};function _l(s){se("pause").classList.toggle("hidden",!s)}function af(s,t,e,i,n){let r=s.result,a=se("debrief");se("d-verdict").textContent=r.verdict,se("d-verdict").className="verdict "+r.grade;let o=Math.floor(r.time/60),c=Math.round(r.time%60),l=r.inLZ?r.inLZ:(r.cls>=0?Id[r.cls]:"fuori area")+` \xB7 ${Me(r.nearestD,0)} m dal campo`,h=[["Durata",`${o}:${String(c).padStart(2,"0")}`],["Distanza percorsa",(s.stats.dist/1e3).toFixed(2)+" km"],["Quota massima",Me(s.stats.maxZ,0)+" m"],["Dislivello",Me(s.stats.startZ-s.z,0)+" m"],["Contatto",`${r.vzImpact.toFixed(1)} m/s vert \xB7 ${(r.vg*3.6).toFixed(0)} km/h suolo`],["Dove",l],["Dal bersaglio",Me(r.dTarget,0)+" m"],["Vela",Gi[e.wing].label]];se("d-stats").innerHTML=h.map(([g,m])=>`<div><span>${g}</span><b>${m}</b></div>`).join("");let u=(r.events||[]).filter(g=>g.type!=="emergenza"||!0),d=g=>`${Math.floor(g/60)}:${String(Math.round(g%60)).padStart(2,"0")}`,p=g=>g<0?" a sinistra":g>0?" a destra":"",f=u.map(g=>{let m=g.dz!==void 0?`, ${Math.max(0,-g.dz).toFixed(0)} m persi`:"",x=g.dpsi!==void 0?Math.abs(g.dpsi)*180/Math.PI:0,M="",y="";if(g.type==="chiusura")M=`Chiusura${p(g.side)} del ${Math.round(g.k*100)}%`+(g.dur?`, riaperta in ${g.dur.toFixed(1)} s`:"")+m+(g.dpsi!==void 0?`, rotta cambiata di ${x.toFixed(0)}\xB0`:""),y=x<45?"ok":"ko",M+=x<45?" \u2014 direzione tenuta bene":" \u2014 contrasta prima e di pi\xF9 col freno del lato aperto";else if(g.type==="frontale")M="Frontale"+(g.dur?`, riaperta in ${g.dur.toFixed(1)} s`:"")+m,y="ko";else if(g.type==="stallo")M="Stallo"+(g.dur?`, durato ${g.dur.toFixed(1)} s`:"")+m+" \u2014 troppo freno o termica presa coi freni gi\xF9",y="ko";else if(g.type==="vite")M=`Vite negativa${p(g.side)}`+(g.dur?`, durata ${g.dur.toFixed(1)} s`:"")+m+" \u2014 un freno solo troppo gi\xF9 o troppo in fretta",y="ko";else if(g.type==="paracadutale")M="Stallo paracadutale \u2014 uscita lasciando del tutto i freni",y="ko";else if(g.type==="emergenza")M="Emergenza lanciata",y="ko";else return"";return`<div class="${y}"><b>${d(g.t)}</b>${M}</div>`}).filter(Boolean);se("d-events").innerHTML=f.length?f.join(""):'<div class="ok">Nessun inconveniente: vela sempre in controllo.</div>';let v=[];s.stats.maxG>1.8&&v.push(["G massimi",s.stats.maxG.toFixed(1)+" g"]),v.length&&(se("d-stats").innerHTML+=v.map(([g,m])=>`<div><span>${g}</span><b>${m}</b></div>`).join("")),a.classList.remove("hidden"),Lv(se("d-profile"),s,t),se("d-again").onclick=i,se("d-menu").onclick=n}function yl(){se("debrief").classList.add("hidden")}function Lv(s,t,e){let i=s.getContext("2d"),n=window.devicePixelRatio||1,r=s.clientWidth||420,a=s.clientHeight||130;s.width=r*n,s.height=a*n,i.setTransform(n,0,0,n,0,0),i.clearRect(0,0,r,a);let o=t.track;if(o.length<2)return;let c=o[o.length-1].t||1,l=0,h=o.map(p=>Math.max(e.height(p.x,p.y),0));o.forEach(p=>{l=Math.max(l,p.z)}),l=Math.ceil((l+50)/100)*100;let u=p=>30+p/c*(r-40),d=p=>a-18-p/l*(a-30);i.strokeStyle="rgba(255,255,255,0.12)",i.fillStyle="rgba(255,255,255,0.5)",i.font="10px system-ui";for(let p=0;p<=l;p+=l>600?200:100)i.beginPath(),i.moveTo(30,d(p)),i.lineTo(r-10,d(p)),i.stroke(),i.fillText(String(p),2,d(p)+3);i.fillStyle="rgba(150,120,80,0.6)",i.beginPath(),i.moveTo(u(0),d(0)),o.forEach((p,f)=>i.lineTo(u(p.t),d(h[f]))),i.lineTo(u(c),d(0)),i.closePath(),i.fill(),i.strokeStyle="#ffd25a",i.lineWidth=2,i.beginPath(),o.forEach((p,f)=>f?i.lineTo(u(p.t),d(p.z)):i.moveTo(u(p.t),d(p.z))),i.stroke(),i.fillStyle="rgba(255,255,255,0.6)",i.fillText("quota e terreno sotto la traccia",34,12)}var Dv=["https://overpass-api.de/api/interpreter","https://overpass.private.coffee/api/interpreter","https://maps.mail.ru/osm/tools/overpass/api/interpreter","https://overpass.kumi.systems/api/interpreter"],of="termiche-osm-v1",lf="osm-buildings-v1.json",Nv=45*864e5;function gh(s){return s=s^61^s>>>16,s=s+(s<<3)|0,s^=s>>>4,s=Math.imul(s,668265261),s^=s>>>15,(s>>>0)/4294967296}function Fv(s,t){let e=n=>{let r=parseFloat(String(n).replace(",","."));return Number.isFinite(r)?r:null};if(s.height){let n=e(s.height);if(n&&n>1.5&&n<120)return n}if(s["building:levels"]){let n=e(s["building:levels"]);if(n&&n>0&&n<40)return n*3.1+1}let i=gh(t);switch(s.building){case"garage":case"garages":case"shed":case"roof":case"hut":case"carport":case"kiosk":case"cabin":return 2.6+i;case"apartments":return(3+Math.floor(i*3))*3.1+1;case"hotel":return(3+Math.floor(i*4))*3.2+1;case"church":case"cathedral":case"chapel":return 11+i*8;case"commercial":case"retail":case"office":return(2+Math.floor(i*2))*3.2+1;case"industrial":case"warehouse":case"farm_auxiliary":case"barn":return 6+i*4;case"school":case"public":case"civic":return 8+i*4;case"ruins":return 3+i*2;default:return(1+Math.floor(i*2.6))*3.1+.8}}function Uv(s,t){let e=[];for(let i of t)e.push(+((i.lon-s.lon)*s.kx).toFixed(1),+((i.lat-s.lat)*s.ky).toFixed(1));return e.length>=4&&e[0]===e[e.length-2]&&e[1]===e[e.length-1]&&(e.length-=2),e}function uf(s){let t=0;for(let e=0,i=s.length-2;e<s.length;i=e,e+=2)t+=(s[i]+s[e])*(s[i+1]-s[e+1]);return t/2}function Ov(s,t){let e=[];for(let i of s.elements||[]){let n=i.tags||{};if(!n.building||n.building==="no")continue;let r=[];if(i.type==="way"&&i.geometry)r.push(i.geometry);else if(i.type==="relation"&&i.members)for(let a of i.members)a.role==="outer"&&a.geometry&&r.push(a.geometry);for(let a of r){let o=Uv(t,a);o.length<6||Math.abs(uf(o))<12||e.push({h:+Fv(n,i.id).toFixed(1),id:i.id,ring:o})}}return e}async function df(s,t){try{let l=await(await caches.open(of)).match(lf);if(l){let h=await l.json();if(Date.now()-h.t<Nv&&h.list&&h.list.length)return{list:h.list,from:"cache"}}}catch{}let e=s.lat+pi.y0/s.ky,i=s.lat+pi.y1/s.ky,n=s.lon+pi.x0/s.kx,r=s.lon+pi.x1/s.kx,a=`${e.toFixed(5)},${n.toFixed(5)},${i.toFixed(5)},${r.toFixed(5)}`,o=`[out:json][timeout:90];(way["building"](${a});relation["building"](${a}););out geom qt;`;for(let c of Dv)try{t&&t("scarico gli edifici da OpenStreetMap\u2026");let l=new AbortController,h=setTimeout(()=>l.abort(),7e4),u=await fetch(c,{method:"POST",body:"data="+encodeURIComponent(o),headers:{"Content-Type":"application/x-www-form-urlencoded"},signal:l.signal});if(clearTimeout(h),!u.ok)continue;let d=await u.json(),p=Ov(d,s);if(!p.length)continue;try{await(await caches.open(of)).put(lf,new Response(JSON.stringify({t:Date.now(),list:p}),{headers:{"Content-Type":"application/json"}}))}catch{}return{list:p,from:c}}catch{}return{list:[],from:null}}var cf=[[.86,.8,.68],[.9,.86,.78],[.8,.7,.55],[.93,.91,.86],[.78,.64,.5],[.84,.76,.62]].map(s=>s.map(t=>t*.6)),hf=[[.6,.35,.25],[.64,.62,.58],[.55,.52,.48],[.66,.42,.3]].map(s=>s.map(t=>t*.7));function ff(s,t,e){let i=new Re;i.name="edifici";let n=new Ce({vertexColors:!0,roughness:.92,metalness:0}),r=["near","core"];n.onBeforeCompile=l=>{Yo(l,e,r),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute float aRoof;
varying float vRoof;
varying vec3 vWPos2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRoof = aRoof;
vWPos2 = (modelMatrix * vec4(transformed, 1.0)).xyz;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying float vRoof; varying vec3 vWPos2; uniform float uSatMix;
${qo(r)}`).replace("#include <color_fragment>",`#include <color_fragment>
        {
          vec2 sp = vec2(vWPos2.x, -vWPos2.z);
          vec4 sc = sat_near(sp);
          vec4 s2 = sat_core(sp); sc.rgb = mix(sc.rgb, s2.rgb, s2.a); sc.a = max(sc.a, s2.a);
          float m = uSatMix * sc.a;
          // tetto: colore dalla foto; muri: intonaco appena tinto dal colore della zona
          vec3 roof = sc.rgb * 1.15;
          vec3 wall = diffuseColor.rgb * mix(vec3(1.0), 0.75 + 0.5 * sc.rgb / max(0.2, dot(sc.rgb, vec3(0.333))), 0.35);
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(wall, roof, vRoof), m);
        }`)},n.customProgramCacheKey=()=>"buildings-v1";let a=new Map,o=(l,h)=>`${Math.floor(l/1e3)},${Math.floor(h/1e3)}`;for(let l of s){let h=o(l.ring[0],l.ring[1]);a.has(h)||a.set(h,[]),a.get(h).push(l)}let c=0;for(let[,l]of a){let h=[],u=[],d=[],p=[],f=[];for(let m of l){let x=m.ring;if(uf(x)>0){let P=[];for(let U=x.length-2;U>=0;U-=2)P.push(x[U],x[U+1]);x=P}let M=x.length/2,y=1/0,w=0;for(let P=0;P<M;P++){let U=Math.max(t.height(x[P*2],x[P*2+1]),0);y=Math.min(y,U),w+=U}let b=y-1.2,_=w/M+m.h,T=gh(m.id*7+3),I=cf[Math.floor(T*cf.length)],C=hf[Math.floor(gh(m.id*13+1)*hf.length)];for(let P=0;P<M;P++){let U=x[P*2],V=x[P*2+1],G=x[(P+1)%M*2],Q=x[(P+1)%M*2+1],z=G-U,Z=Q-V,j=Math.hypot(z,Z)||1,ht=Z/j,Et=-z/j,J=h.length/3,k=.92+.08*ht;h.push(U,b,-V,G,b,-Q,G,_,-Q,U,_,-V);for(let vt=0;vt<4;vt++)u.push(ht,0,-Et);for(let vt=0;vt<4;vt++){let yt=(vt<2?.78:1)*k;d.push(I[0]*yt,I[1]*yt,I[2]*yt),p.push(0)}f.push(J,J+1,J+2,J,J+2,J+3)}let L=[];for(let P=0;P<M;P++)L.push(new Vt(x[P*2],x[P*2+1]));let D=hr.triangulateShape(L,[]),F=h.length/3;for(let P=0;P<M;P++)h.push(x[P*2],_,-x[P*2+1]),u.push(0,1,0),d.push(C[0],C[1],C[2]),p.push(1);for(let P of D){let U=L[P[0]],V=L[P[1]],G=L[P[2]];(V.x-U.x)*(G.y-U.y)-(V.y-U.y)*(G.x-U.x)>0?f.push(F+P[0],F+P[1],F+P[2]):f.push(F+P[0],F+P[2],F+P[1])}}let v=new ce;v.setAttribute("position",new Xt(h,3)),v.setAttribute("normal",new Xt(u,3)),v.setAttribute("color",new Xt(d,3)),v.setAttribute("aRoof",new Xt(p,1)),v.setIndex(f),v.computeBoundingSphere(),c+=f.length/3;let g=new Jt(v,n);g.castShadow=!0,g.receiveShadow=!0,i.add(g)}return i.userData.tris=c,i}var xh=s=>s<0?"sinistra":"destra",$n=s=>s<0?"sinistro":"destro",Ml=class{constructor(t){this.el=t,this.mode="voce",this.callouts=!0,this.last={},this.cur=null,this.timer=0,this.voice=null,this.colStart=null,this.flags={};let e=()=>{if(!("speechSynthesis"in window))return;let i=speechSynthesis.getVoices();this.voice=i.find(n=>/^it/i.test(n.lang)&&/google|natural|online/i.test(n.name))||i.find(n=>/^it/i.test(n.lang))||null};"speechSynthesis"in window&&(e(),speechSynthesis.onvoiceschanged=e)}setMode(t){this.mode=t,t!=="voce"&&"speechSynthesis"in window&&speechSynthesis.cancel(),t==="off"&&this.hide()}reset(){this.last={},this.cur=null,this.flags={},this.colStart=null,this.hide(),"speechSynthesis"in window&&speechSynthesis.cancel()}hide(){this.el.classList.remove("show")}say(t,e,i=5,n=6,r="warn"){if(this.mode==="off")return;let a=performance.now()/1e3;if(!(this.last[t]&&a-this.last[t]<n)&&!(this.cur&&this.cur.until>a&&this.cur.prio>i)&&(this.last[t]=a,this.cur={key:t,prio:i,until:a+Math.max(2.2,e.length*.065)},this.el.textContent=e,this.el.className="coach show "+r,clearTimeout(this.timer),this.timer=setTimeout(()=>this.hide(),(this.cur.until-a)*1e3+600),this.mode==="voce"&&"speechSynthesis"in window)){i>=7&&speechSynthesis.cancel();let o=new SpeechSynthesisUtterance(e.replace(/[!:]/g,",").replace(/—/g,","));o.lang="it-IT",this.voice&&(o.voice=this.voice),o.rate=i>=8?1.15:1.05,o.pitch=1,speechSynthesis.speak(o)}}attach(t){t.on("stall",()=>this.say("stall","Stallo! Alza le mani, piano e insieme. Poi frena l'abbattuta.",9,4,"bad")),t.on("stallExit",()=>this.say("stallExit","La vela riparte: frena per fermare l'abbattuta!",8,3,"warn")),t.on("deepstall",()=>this.say("deep","Stallo paracadutale: alza del tutto le mani, spingi l'acceleratore.",9,5,"bad")),t.on("spin",e=>this.say("spin",`Vite! Rilascia il freno ${$n(e)}!`,10,2.5,"bad")),t.on("spinExit",()=>this.say("spinExit","Fuori dalla vite: un colpo di freni per fermare l'abbattuta.",8,3,"warn")),t.on("collapse",e=>{this.colStart={t:t.t,psi:t.psi,side:e.side};let i=e.k>.45?` poi pompa il ${$n(e.side)}`:"",n=e.cravat?`Cravatta a ${xh(e.side)}! Tieni la direzione e pompa a fondo il freno ${$n(e.side)}.`:`Chiusura a ${xh(e.side)}! Tieni la direzione col freno ${$n(-e.side)} e sposta il peso a ${xh(-e.side)},${i}.`;this.say("collapse",n.replace(",.","."),9,2,"bad")}),t.on("frontal",()=>this.say("frontal","Frontale! Non frenare a fondo: un colpo deciso e simmetrico la aiuta a riaprirsi.",9,3,"bad")),t.on("reopen",e=>{e&&this.say("reopen","Riaperta. Riprendi la rotta con dolcezza.",4,4,"ok"),this.colStart=null}),t.on("cravatOpen",()=>this.say("cravOpen","Cravatta liberata.",5,4,"ok")),t.on("ears",e=>this.say("ears",e?"Orecchie dentro: scendi di pi\xF9, dirigi col peso.":"Orecchie fuori: lasciale riaprire, poi un colpo di freno se serve.",5,2,"info")),t.on("reserve",e=>this.say("reserve"+e,e===1?"Emergenza lanciata!":"Emergenza aperta: gambe unite, preparati a rotolare.",10,1,"bad"))}update(t,e){if(this.mode==="off"||t.state!=="flying")return;let i=t.input,n=t.wing.dyn,r=(i.bL+i.bR)/2,a=Li(n,"th",0),o=this.flags,c=t.mode,l=c==="vite"||c==="cravatta"||c==="paracadutale"||c==="stallo"&&t.agl<200;if(o.badT=l?(o.badT||0)+.25:0,o.badT>7&&t.agl<450&&!t.reserve&&this.say("throw","Non ne stai uscendo e sei basso: lancia l'emergenza! Tasto J.",10,8,"bad"),c==="vite"&&(t.spin<0?i.bL:i.bR)>.35&&this.say("spin2",`Molla il freno ${$n(t.spin)}!`,10,2.5,"bad"),c==="stallo"||c==="vite"||c==="emergenza"||c==="paracadutale")return;if(c==="chiusura"||c==="cravatta"){let u=t.kL>t.kR?-1:1;(u<0?i.bR:i.bL)>.72?this.say("overbrake",`Non frenare troppo il ${$n(-u)}: rischi la vite!`,9,3,"bad"):this.colStart&&Math.abs((t.psi-this.colStart.psi+3*Math.PI)%(2*Math.PI)-Math.PI)>70*Lt&&this.say("counter",`Stai girando: contrasta di pi\xF9 col ${$n(-u)}.`,8,3,"warn");return}if(c==="spirale"){this.say("spiral",`Spirale a ${t.n.toFixed(1)} g: rilascia piano il freno interno${t.wing.dyn.spiralLock?", e se non esce contrasta":""}.`,8,6,"bad");return}t.pitch<a-15*Lt&&t.q<-.35&&r<.2?this.say("surge","La vela ti passa davanti: frena!",8,4,"warn"):t.pitch>a+12*Lt&&r>.3&&this.say("back","Vela dietro: alza le mani, lasciala ripartire.",6,7,"warn"),c==="prestallo"?(o.preT=(o.preT||0)+.25,o.preT>.6&&this.say("prestall","Troppo freno: la vela rallenta, alza un po' le mani.",7,6,"warn")):o.preT=0;let h=e.turb||0;if(i.bar>.3&&h>.9&&this.say("bar","Aria turbolenta: togli l'acceleratore.",6,15,"warn"),o.handsT=h>.9&&r<.06?(o.handsT||0)+.25:0,o.handsT>4&&this.say("active","Turbolenza: tieni un filo di pressione sui freni, pilotaggio attivo.",4,25,"info"),t.agl<40&&Math.abs(t.phi)>30*Lt&&this.say("low","Troppo basso per virare cos\xEC: livella!",8,6,"bad"),this.callouts){let u=t.agl,d=o.prevAgl??u;o.prevAgl=u;let p=Math.abs(t.phi)<20*Lt&&t.vz<-.3;p&&d>10&&u<=10&&this.say("c10","Dieci metri: mani su, prendi velocit\xE0.",6,20,"info"),p&&d>3&&u<=3&&this.say("c3","Tre metri: frena progressivamente.",7,20,"info"),p&&d>1.3&&u<=1.3&&this.say("c1","A fondo!",8,20,"info")}}};var Bv="tappa 3 \xB7 v3.0",pf={off:0,real:1,severi:1.5},vh=[1,2,4,8,16,32],mf={off:0,real:1,forte:1.6},_h=[80,100,125,150],gf={alta:{stride:1,tex:"4k",shadow:4096,pr:2},media:{stride:1,tex:"2k",shadow:2048,pr:1.5},bassa:{stride:2,tex:"2k",shadow:2048,pr:1}},Wt=s=>document.getElementById(s);function Sl(s,t){Wt("lbarfill").style.width=Math.round(s*100)+"%",t&&(Wt("lmsg").textContent=t)}function kv(){try{let t=document.createElement("canvas").getContext("webgl2"),e=!!(t&&t.getExtension("EXT_clip_control")),i=t&&t.getExtension("WEBGL_lose_context");return i&&i.loseContext(),e}catch{return!1}}function zv(s){return new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=e,i.src=s})}function Hv(s){let t=null;try{t=JSON.parse(localStorage.getItem("termiche.day")||"null")}catch{}return new jo({...Ls,tsea:Ds(s),...t||{}})}async function Gv(){let s=window.matchMedia("(pointer: coarse)").matches,t=localStorage.getItem("termiche.q");gf[t]||(t=s?"media":"alta");let e=gf[t];document.body.classList.toggle("touch",s),Wt("version").textContent=Bv;let i=Wt("view"),n=kv(),r=new zo({canvas:i,antialias:!0,powerPreference:"high-performance",reversedDepthBuffer:n,logarithmicDepthBuffer:!n});r.setPixelRatio(Math.min(window.devicePixelRatio||1,e.pr)),r.setSize(window.innerWidth,window.innerHeight),r.toneMapping=Mr,r.toneMappingExposure=.62,r.shadowMap.enabled=!0,r.shadowMap.type=kn,r.shadowMap.autoUpdate=!1;let a=new On,o=new qe(62,window.innerWidth/window.innerHeight,.3,26e4),c="data/",l=0,h=()=>Sl(Math.min(.9,++l/8));Sl(.02,"Carico il modello del terreno\u2026");let[u,d,p]=await Promise.all([Ld(c,h),fetch(c+"sites.json").then(A=>A.json()),fetch(c+"features.json").then(A=>A.json())]);h(),Sl(l/8,"Carico le texture\u2026");let f=u.meta,[v,g,m]=await Promise.all([th(c+(e.tex==="4k"?f.near.tex4k:f.near.tex2k),r),th(c+f.far.tex,r),zv(c+f.near.map)]);h(),h(),Sl(.92,"Costruisco la scena e la giornata\u2026"),await new Promise(A=>setTimeout(A,20));let x={uDetail:{value:Dd(r)},uDryness:{value:0},uSnowLine:{value:1800},uWake:{value:null},uWakeBox:{value:new de(0,0,1,0)}},M=new Xo(r,d.origin),y=Fd(u,v,x,e.stride,96,M);a.add(y.group);let w=Ud(u,g,x,M);a.add(w.mesh);let b=Vd(r,u,Od(u));a.add(b.mesh);let _=u.near,T=new O((_.x0+_.x1)/2,0,-(_.y0+_.y1)/2),I=new Zo(r,a,{lat:d.origin.lat,lon:d.origin.lon,center:T,shadowRadius:Math.hypot(_.x1-_.x0,_.y1-_.y0)/2+200,shadowSize:e.shadow}),C=new Jo(u,p);a.add(C.group);let L=new ml(a),D=d.landings[0],F=[new Br(D.x+30,D.y+18,u),...d.takeoffs.map(A=>new Br(A.x-14,A.y+12,u))];F.forEach(A=>a.add(A.group)),a.add(sf(D.x,D.y,u));let P=new xl(Wt("labels"),(p.places||[]).filter(A=>_.inside(A.x,A.y,100)),u),U=null,V=null,G=null,Q=A=>{G!==A.id&&(U&&(a.remove(U.root),U.dispose(),a.remove(V.mesh)),U=new al(A),V=new ol(A),a.add(U.root,V.mesh),G=A.id)},z=new ll(o,i,u),Z=new hl,j=new ul,ht=new dl,Et=new fl,J=new pl(m,u,d,p),k={mode:"menu",paused:!1,date:"",minutes:750,t:0,sunTimer:0,warnTimer:0,shadowTimer:0,fps:60,panelPaused:!1,speed:1},vt=new il(u),yt=null,lt=null,et=null,Tt=null,Pt=null,Kt=A=>H=>{let q=Yn(qn(A,H),d.origin.lat,d.origin.lon),ot=q.elevation*Lt,rt=q.azimuth*Lt;return{sun:[Math.sin(rt)*Math.cos(ot),Math.cos(rt)*Math.cos(ot),Math.sin(ot)],elev:q.elevation}},$t=()=>{let A=qn(k.date,k.minutes);I.setTime(A);let H=Ps(k.date),q=Gd(H);x.uDryness.value=q.dryness,x.uSnowLine.value=q.snowLine;let ot=(60+22*Math.cos(2*Math.PI*(H-20)/365))*1e3*(1.15-.03*Math.max(0,yt.tdAt(k.minutes)-8));I.setVisibility(Math.max(15e3,ot)),I.setVeil(yt.veilAt(k.minutes),k.t)&&I.setTime(A);let rt=I.sunDir;lt.setTime(k.minutes,[rt.x,-rt.z,rt.y],I.elevation,H,q.dryness)},Ht=()=>{let A=yt.diag(k.minutes,I.elevation),H=yt.breeze(k.minutes,Ps(k.date)),q=Qo(A,yt,H.k*H.max*3.6),ot=A.cu?`base ${Math.round(A.lcl)} m`:A.zi>150?`plafond ${Math.round(A.zi)} m`:"nessun plafond";Tt.setDaySummary(`<b>${q.verdict}</b> alle ${Ii(k.minutes)}: ${A.sky}, ${ot}, ${q.term}.`)},he=()=>{$t(),lt.prewarm(k.minutes,Kt(k.date),35),$t(),r.shadowMap.needsUpdate=!0,Ht()},me=()=>`sole ${I.elevation.toFixed(0)}\xB0 ${Pi(I.azimuth)}`,ke=A=>{let H=Tt.cfg;if(A==="time"){let q=k.date!==H.date;k.date=H.date,k.minutes=H.minutes,q&&yt.set({tsea:Ds(Ps(H.date))}),$t(),clearTimeout(k.prewarmT),k.prewarmT=setTimeout(he,350)}A==="wing"&&Q(Gi[H.wing]),A==="takeoff"&&z.snap(),A==="terrain"&&Se(),A==="turb"&&(lt.turbScale=mf[H.turb]??1),A==="incidents"&&(et.incidents=pf[H.incidents]??1),A==="coach"&&R.setMode(H.coach),A==="fov"&&z.setHFov(H.fov)},Zt={sat:"",bld:""},Ae=()=>Tt&&Tt.setWorldNote([Zt.sat,Zt.bld].filter(Boolean).join("<br>")),Se=()=>{if(!(Tt.cfg.terrain==="sat")){M.mix.value=0,Wt("satcredit").classList.add("hidden"),Zt.sat="Terreno disegnato dai dati di copertura del suolo.",Ae();return}if(M.status==="ready"){M.mix.value=1,Wt("satcredit").classList.remove("hidden"),Zt.sat="Immagini satellitari attive.",Ae();return}M.status!=="loading"&&(Zt.sat="Scarico le immagini satellitari\u2026",Ae(),M.load(u,t,(H,q)=>{Zt.sat=`Scarico le immagini satellitari\u2026 ${Math.round(H/q*100)}%`,Ae()}).then(H=>{H&&Tt.cfg.terrain==="sat"?(M.mix.value=1,Wt("satcredit").classList.remove("hidden"),Zt.sat="Immagini satellitari attive"+(M.failed?` (${M.failed} riquadri mancanti)`:"")+".",r.shadowMap.needsUpdate=!0):H||(M.status="idle",Zt.sat="Immagini satellitari non raggiungibili ora: uso il terreno disegnato."),Ae()}))},Ze=()=>{Zt.bld="Scarico gli edifici di OpenStreetMap\u2026",Ae(),df(d.origin).then(({list:A,from:H})=>{if(!A.length){Zt.bld="Edifici non disponibili ora: paesi come rugosit\xE0 media.",Ae();return}vt.setBuildings(A);let q=ff(A,u,M);a.add(q),r.shadowMap.needsUpdate=!0,Zt.bld=`${A.length.toLocaleString("it-IT")} edifici 3D con le loro scie`+(H==="cache"?" (copia locale).":"."),Ae()}).catch(()=>{Zt.bld="Edifici non disponibili ora.",Ae()})},Je=A=>{localStorage.setItem("termiche.q",A),Tt.save(),location.reload()},ge=(A,H)=>{k.speed=A,ht.setSpeed(A),H||ht.toast(A===1?"velocit\xE0 normale":`tempo \xD7${A}`,"info",900)},B=A=>{if(k.mode!=="flight")return;let H=Math.max(0,Math.min(vh.length-1,vh.indexOf(k.speed)+A));if(A>0&&et.agl<60){ht.toast("Sotto 60 m dal suolo il tempo resta normale","warn",1400);return}ge(vh[H])},be=()=>{if(k.mode!=="flight"&&k.mode!=="landed")return;let A=et.t;et.rewind(10)&&(k.minutes-=(A-et.t)/60,k.mode==="landed"&&(k.mode="flight",yl(),Z.enabled=!0,j.setPaused(!1)),k.paused&&pt(!1),ge(1,!0),Et.reset(),R.reset(),z.snap(),ht.toast("\u27F2 indietro di "+Math.round(A-et.t)+" s","info",1200))},qt=A=>{j.start(),ge(1,!0),k.date=A.date,k.minutes=A.minutes,he();let H=Gi[A.wing];if(Q(H),et.reset(H,Tt.takeoff,Tt.heading),et.incidents=pf[Tt.cfg.incidents]??1,et.seed=Date.now()%2147483646+1,R.reset(),R.setMode(Tt.cfg.coach),document.querySelectorAll(".cbar .stallz").forEach(q=>{q.style.top=Math.round(H.dyn.bStall*100)+"%"}),Et.reset(),z.mode="dietro",z.yawOff=0,z.pitchOff=0,z.snap(),Tt.show(!1),yl(),_l(!1),J.toggleFull(!1),ht.show(!0),Et.show(!0),Wt("help").classList.add("hidden"),J.toggleMini(!0),Wt("touch").classList.toggle("hidden",!s),k.mode="flight",k.paused=!1,k.t=0,j.setPaused(!1),Z.enabled=!0,s){let q=document.documentElement;q.requestFullscreen&&!document.fullscreenElement&&q.requestFullscreen().catch(()=>{}),screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})}ht.toast(`${Tt.takeoff.name} \xB7 ${H.label} \xB7 decollo verso ${Pi(Tt.heading)}`,"info",3e3)},le=()=>{k.mode="menu",k.paused=!1,R.reset(),yl(),_l(!1),J.toggleFull(!1),ht.show(!1),Et.show(!1),J.toggleMini(!1),Wt("touch").classList.add("hidden"),j.setPaused(!0),Tt.show(!0),z.snap(),k.date=Tt.cfg.date,k.minutes=Tt.cfg.minutes,$t(),Ht()},pt=A=>{k.mode==="flight"&&(k.paused=A,_l(A),j.setPaused(A))},_e=()=>{k.mode==="flight"&&!k.paused&&(k.paused=!0,k.panelPaused=!0,j.setPaused(!0)),Pt.open()};Z.on("camera",()=>{k.mode==="flight"&&ht.toast(cl[z.cycle()],"info",1200)}),Z.on("map",()=>{k.mode!=="menu"&&J.toggleFull()}),Z.on("minimap",()=>{k.mode!=="menu"&&J.toggleMini()}),Z.on("pause",()=>{if(Pt.isOpen()){Pt.close();return}if(J.fullOn){J.toggleFull(!1);return}k.mode==="flight"&&pt(!k.paused)}),Z.on("day",()=>{Pt.isOpen()?Pt.close():_e()}),Z.on("restart",()=>{k.mode!=="menu"&&qt(Tt.cfg)}),Z.on("sound",()=>{j.setEnabled(!j.enabled),ht.toast(j.enabled?"vario sonoro acceso":"vario sonoro spento","info",1200)}),Z.on("labels",()=>ht.toast(P.toggle()?"nomi dei paesi visibili":"nomi dei paesi nascosti","info",1200));let Dt=A=>{k.minutes=Math.min(1439,Math.max(0,k.minutes+A)),k.mode==="menu"&&(Tt.cfg.minutes=k.minutes,Tt.refreshTime(!1)),$t(),lt.prewarm(k.minutes,Kt(k.date),12),$t(),Ht(),ht.toast("ora "+Ii(k.minutes),"info",1e3)};Z.on("timeFwd",()=>Dt(15)),Z.on("timeBack",()=>Dt(-15)),Z.bindBar(Wt("c-left"),"bL","down"),Z.bindBar(Wt("c-right"),"bR","down"),Z.bindBar(Wt("c-acc"),"bar","up"),Z.on("rewind",be),Z.on("faster",()=>B(1)),Z.on("slower",()=>B(-1)),Z.on("speed1",()=>{k.mode==="flight"&&ge(1)}),Z.on("lookReset",()=>z.resetLook()),Z.on("fov",()=>{let A=(_h.indexOf(Tt.cfg.fov)+1)%_h.length;Tt.cfg.fov=_h[A<0?1:A],z.setHFov(Tt.cfg.fov),Tt.save(),Wt("m-fov").value=Tt.cfg.fov,Wt("m-fovlbl").textContent=Tt.cfg.fov+"\xB0",ht.toast("campo visivo "+Tt.cfg.fov+"\xB0","info",1e3)}),Z.on("help",()=>Wt("help").classList.toggle("hidden")),Wt("help-close").onclick=()=>Wt("help").classList.add("hidden"),Z.on("wakes",()=>{let A=Nt.toggle();ht.toast(A?"zone turbolente a 8 m dal suolo: gialle moderate, rosse forti":"zone turbolente nascoste","info",2200)}),Wt("h-rew").onclick=be,Wt("t-rew").onclick=be,Wt("d-rew").onclick=be,Wt("h-slow").onclick=()=>B(-1),Wt("h-fast").onclick=()=>B(1),Wt("h-speed").onclick=()=>{k.mode==="flight"&&ge(1)},Wt("t-pause").onclick=()=>pt(!k.paused),Wt("t-cam").onclick=()=>ht.toast(cl[z.cycle()],"info",1200),Wt("t-map").onclick=()=>J.toggleFull(),Wt("h-day").onclick=()=>_e(),Wt("m-day").onclick=()=>_e(),Wt("map-full").onclick=()=>J.toggleFull(!1),Wt("p-resume").onclick=()=>pt(!1),Wt("p-restart").onclick=()=>qt(Tt.cfg),Wt("p-menu").onclick=le,Wt("d-map").onclick=()=>J.toggleFull(!0),Tt=new vl(d,d.origin,t,ke,qt,Je),k.date=Tt.cfg.date,k.minutes=Tt.cfg.minutes,yt=Hv(Ps(k.date)),lt=new sl(u,yt),lt.obstacles=vt,lt.turbScale=mf[Tt.cfg.turb]??1,et=new rl(u,lt,d,C),et.obstacles=vt;let Nt=new nl(lt,x);z.setHFov(Tt.cfg.fov);let R=new Ml(Wt("coach"));R.attach(et),et.on("collapse",()=>j.flap()),et.on("frontal",()=>j.flap());let S=0;Z.on("ears",()=>{k.mode==="flight"&&et.toggleEars()}),Z.on("reserve",()=>{if(k.mode!=="flight"||et.reserve)return;let A=performance.now();A-S<1200?et.throwReserve():(S=A,ht.toast("Premi di nuovo J per lanciare l'emergenza","warn",1200))}),Wt("t-ears").onclick=()=>{k.mode==="flight"&&et.toggleEars()},Wt("t-res").onclick=()=>Z.fire("reserve"),et.on("landed",A=>{k.mode="landed",R.hide(),j.setPaused(!0),Z.enabled=!1,ht.toast(A.verdict,A.grade==="top"?"good":A.grade==="ok"?"info":A.grade==="warn"?"warn":"bad",3500),setTimeout(()=>{k.mode==="landed"&&af(et,u,Tt.cfg,()=>qt(Tt.cfg),le)},1800)}),Pt=new gl(yt,{sites:d,minutes:()=>k.minutes,doy:()=>Ps(k.date),sunElev:A=>Kt(k.date)(A).elev,onApply:()=>{lt.refreshDiag(),$t()},onClose:A=>{try{localStorage.setItem("termiche.day",JSON.stringify(yt.p))}catch{}A&&he(),Ht(),k.panelPaused&&(k.panelPaused=!1,k.paused=!1,j.setPaused(!1))}}),Q(Gi[Tt.cfg.wing]),he(),window.addEventListener("resize",()=>{r.setSize(window.innerWidth,window.innerHeight),o.aspect=window.innerWidth/window.innerHeight,z.setHFov(z.hfov)}),Se(),Ze(),r.shadowMap.needsUpdate=!0;let W=0,at=performance.now(),it=0,dt=0,ft=0,tt=0,X={u:0,v:0},nt=A=>{let H=Math.max(0,Math.min(.1,(A-at)/1e3));at=A,ft+=H,tt++,ft>1&&(k.fps=tt/ft,ft=0,tt=0);let q=Z.update(H),ot=!(k.mode==="flight"&&k.paused)&&!Pt.isOpen();ot&&(k.t+=H),k.speed>1&&(k.mode!=="flight"||et.agl<60)&&(ge(1,k.mode!=="flight"),k.mode==="flight"&&ht.toast("Vicino al suolo: velocit\xE0 normale","warn",1500));let rt=H*(k.mode==="flight"?k.speed:1);if(ot&&(lt.update(rt),k.shadowTimer-=H,k.shadowTimer<=0&&(k.shadowTimer=1,r.shadowMap.needsUpdate=!0)),k.mode==="flight"&&ot&&(et.step(rt,q),k.minutes+=rt/60,k.sunTimer+=rt,k.sunTimer>10&&(k.sunTimer=0,$t()),k.warnTimer-=H,k.warnTimer<0&&et.state==="flying"&&(k.warnTimer=.5,C.nearestDistance(et.x,et.y,et.z+4)<70?(ht.toast("Attenzione: cavi elettrici vicini!","bad",1400),k.warnTimer=2.5):et.inCloud>.3?(ht.toast("Sei dentro la nube: esci subito","bad",1500),k.warnTimer=2.5):et.air.suck>.5&&lt.diag.cu&&et.z>lt.diag.lcl-250?(ht.toast("Risucchio sotto la base: allontanati dalla nube","warn",1500),k.warnTimer=4):et.air.turb>1.1&&et.agl<70&&et.air.wakeKind?(ht.toast(et.air.wakeKind===2?"Scia turbolenta sottovento agli edifici: vela in pressione, niente virate strette":"Aria turbolenta sottovento agli alberi: tieni la vela","warn",1800),k.warnTimer=5):(et.air.rotor||0)>.9&&(ht.toast("Rotore di sottovento: allontanati dalla cresta","warn",1800),k.warnTimer=6))),k.mode==="menu"){let bt=Tt.takeoff;if(z.preview({x:bt.x,y:bt.y,z:bt.h},k.t,H),U){U.setPov(!1),U.root.visible=!0;let st=Tt.heading*Lt,St={x:bt.x+Math.sin(st)*60,y:bt.y+Math.cos(st)*60,z:bt.h+25,psi:st,phi:.25*Math.sin(k.t*.4),pitch:0,input:{bL:0,bR:0,bar:0}};U.update(St),V.update(St,u,I.sunDir)}}else U.update(et),V.update(et,u,I.sunDir),k.mode==="landed"?z.orbitLanded(et,k.t,H,U):(z.applyLook(Z.look,H),z.follow(et,U,H));if(k.mode==="flight"){ht.controls(et.input||q);let bt=new O(et.x,et.z+3,-et.y),st=mt=>mt.clone().applyMatrix4(o.matrixWorldInverse).z>-1||(mt.project(o),Math.abs(mt.x)>1.05||Math.abs(mt.y)>1.05)?null:[(mt.x*.5+.5)*window.innerWidth,(-mt.y*.5+.5)*window.innerHeight];o.updateMatrixWorld();let St=bt.clone().add(new O(Math.sin(et.psi)*400,0,-Math.cos(et.psi)*400)),Ot=bt.clone().add(new O(et.vx*25,et.vz*25,-et.vy*25));ht.reticles(st(St),st(Ot))}else ht.reticles(null,null);Nt.update(k.mode==="menu"?Tt.takeoff.x:et.x,k.mode==="menu"?Tt.takeoff.y:et.y),I.update(H,o),b.uniforms.uTime.value+=H,L.update(lt.field.clouds,o,I,a);let ut=o.position,At=lt.cloudDensity(ut.x,-ut.z,ut.y);Wt("cloudfog").style.opacity=String(Math.min(.97,At*1.2));for(let bt of F)bt.update(H,lt.surfaceWind(bt.x,bt.y));if(P.update(o,window.innerWidth,window.innerHeight),k.mode!=="menu"){if(it-=H,dt-=H,it<=0&&et.state!=="idle"){it=.1,ht.update(et,et.navInfo(),k.minutes,me(),`${cl[z.mode]} \xB7 ${Math.round(k.fps)} fps`),lt.windAt(et.x,et.y,et.z,X),Et.update(et,X,lt.surfaceWind(D.x,D.y),lt.diag,et.navInfo(),et.t),j.setRate(et.state==="flying"?et.vario:0),j.setFlight(et.state==="flying"?et.V:0,et.wing.vtrim,et.mode),W-=.1,W<=0&&(W=.25,R.update(et,et.air));let bt=Wt("h-wing"),st=et.mode,St={prestallo:["vela lenta","warn"],orecchie:["orecchie","info"],spirale:[`spirale ${et.n.toFixed(1)} g`,"bad"],chiusura:[`chiusura ${et.kL>et.kR?"sx":"dx"} ${Math.round(Math.max(et.kL,et.kR)*100)}%`,"bad"],cravatta:[`cravatta ${et.cravL?"sx":"dx"}`,"bad"],frontale:["frontale","bad"],stallo:["stallo","bad"],paracadutale:["stallo paracadutale","bad"],vite:[`vite ${et.spin<0?"sx":"dx"}`,"bad"],emergenza:[et.reserve===2?"emergenza aperta":"emergenza\u2026","bad"]}[st];St?(bt.textContent=St[0],bt.className="wingchip on "+St[1]):et.n>1.6?(bt.textContent=et.n.toFixed(1)+" g",bt.className="wingchip on warn"):bt.className="wingchip"}if(dt<=0){dt=.25,lt.windAt(et.x,et.y,et.z,X);let bt=Math.hypot(X.u,X.v)*3.6,st={from:(Math.atan2(-X.u,-X.v)/Lt+360)%360,kmh:bt};J.drawMini(et,st,lt.field.clouds),J.drawFull(et,st,lt.field.clouds)}}r.render(a,o),requestAnimationFrame(nt)};Wt("loading").classList.add("hidden"),Tt.show(!0),requestAnimationFrame(nt),"serviceWorker"in navigator&&location.protocol==="https:"&&location.hostname.endsWith("github.io")&&navigator.serviceWorker.register("sw.js").catch(()=>{}),window.__sim={renderer:r,scene:a,camera:o,terrain:u,sky:I,rig:z,st:k,menu:Tt,startFlight:qt,applyTime:$t,input:Z,prewarm:he,sat:M,obstacles:vt,wakes:Nt,rewind:be,setSpeed:ge,get flight(){return et},get atmo(){return lt},get day(){return yt},get dayPanel(){return Pt}}}Gv().catch(s=>{console.error(s),Wt("lmsg").textContent="Errore: "+s.message});
