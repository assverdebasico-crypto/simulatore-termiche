var Fu=0,Lc=1,Uu=2;var Qn=1,Ou=2,Bs=3,In=0,ei=1,hi=2,ts=0,ks=1,Pc=2,Ic=3,Dc=4,Bu=5;var es=100,ku=101,zu=102,Hu=103,Vu=104,Gu=200,Wu=201,Xu=202,qu=203,Nc=204,Fc=205,$u=206,Yu=207,Zu=208,Ku=209,Ju=210,ju=211,Qu=212,td=213,ed=214,Ga=0,Wa=1,Xa=2,As=3,qa=4,$a=5,Ya=6,Za=7,Uc=0,id=1,nd=2,Qi=0,Oc=1,Bc=2,kc=3,Gr=4,zc=5,Hc=6,Vc=7;var Gc=300,is=301,zs=302,bo=303,So=304,En=1e3,pi=1001,Ka=1002,Ye=1003,sd=1004;var Wr=1005;var xe=1006,wo=1007;var Ze=1008;var Be=1009,Wc=1010,Xc=1011,Hs=1012,To=1013,Vi=1014,Ci=1015,Gi=1016,Eo=1017,Ao=1018,ns=1020,qc=35902,$c=35899,Yc=1021,Zc=1022,ze=1023,hn=1026,gn=1027,Dn=1028,Ro=1029,Nn=1030,Co=1031;var Lo=1033,Xr=33776,qr=33777,$r=33778,Yr=33779,Po=35840,Io=35841,Do=35842,No=35843,Fo=36196,Uo=37492,Oo=37496,Bo=37488,ko=37489,Zr=37490,zo=37491,Ho=37808,Vo=37809,Go=37810,Wo=37811,Xo=37812,qo=37813,$o=37814,Yo=37815,Zo=37816,Ko=37817,Jo=37818,jo=37819,Qo=37820,tl=37821,el=36492,il=36494,nl=36495,sl=36283,rl=36284,Kr=36285,al=36286;var pr=2300,Ja=2301,za=2302,_c=2303,Mc=2400,bc=2401,Sc=2402;var rd=3200;var ol=0,ad=1,xn="",je="srgb",mr="srgb-linear",gr="linear",ue="srgb";var Ha=7680;var od=519,ld=512,cd=513,hd=514,Kc=515,ud=516,dd=517,Jc=518,jc=519,fd=35044,ll=35048;var Qc="300 es",Ai=2e3,Rs=2001;function np(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function sp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Cs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function pd(){let s=Cs("canvas");return s.style.display="block",s}var iu={},Ls=null;function th(...s){let t="THREE."+s.shift();Ls?Ls("log",t,...s):console.log(t,...s)}function md(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function kt(...s){s=md(s);let t="THREE."+s.shift();if(Ls)Ls("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Wt(...s){s=md(s);let t="THREE."+s.shift();if(Ls)Ls("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function fr(...s){let t=s.join(" ");t in iu||(iu[t]=!0,kt(...s))}function gd(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var xd={[Ga]:Ga,[Xa]:Ya,[qa]:qa,[As]:$a,[Wa]:Wa,[Ya]:Xa,[Za]:Za,[$a]:As},Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jl=Math.PI/180,ja=180/Math.PI;function Jr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ai[s&255]+ai[s>>8&255]+ai[s>>16&255]+ai[s>>24&255]+"-"+ai[t&255]+ai[t>>8&255]+"-"+ai[t>>16&15|64]+ai[t>>24&255]+"-"+ai[e&63|128]+ai[e>>8&255]+"-"+ai[e>>16&255]+ai[e>>24&255]+ai[i&255]+ai[i>>8&255]+ai[i>>16&255]+ai[i>>24&255]).toLowerCase()}function ie(s,t,e){return Math.max(t,Math.min(e,s))}function rp(s,t){return(s%t+t)%t}function jl(s,t,e){return(1-e)*s+e*t}function vd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function eh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ap(s,t){if(t.constructor===Float32Array)return s;let e=eh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function op(s,t){if(t.constructor===Float32Array)return s;let e=eh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var ah=class ah{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ah.prototype.isVector2=!0;var $t=ah,gi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],p=r[a+1],f=r[a+2],x=r[a+3];if(u!==x||c!==d||l!==p||h!==f){let g=c*d+l*p+h*f+u*x;g<0&&(d=-d,p=-p,f=-f,x=-x,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),M=Math.sin(v);m=Math.sin(m*v)/M,o=Math.sin(o*v)/M,c=c*m+d*o,l=l*m+p*o,h=h*m+f*o,u=u*m+x*o}else{c=c*m+d*o,l=l*m+p*o,h=h*m+f*o,u=u*m+x*o;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=r[a],d=r[a+1],p=r[a+2],f=r[a+3];return t[e]=o*f+h*u+c*p-l*d,t[e+1]=c*f+h*d+l*u-o*p,t[e+2]=l*f+h*p+o*d-c*u,t[e+3]=h*f-o*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),u=o(r/2),d=c(i/2),p=c(n/2),f=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u+d*p*f;break;case"YZX":this._x=d*h*u+l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u-d*p*f;break;case"XZY":this._x=d*h*u-l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u+d*p*f;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-l)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+n*l-r*c,this._y=n*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},oh=class oh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=n+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=n*c-r*o,this.y=r*a-i*c,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ql.copy(this).projectOnVector(t),this.sub(Ql)}reflect(t){return this.sub(Ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};oh.prototype.isVector3=!0;var U=oh,Ql=new U,nu=new gi,lh=class lh{constructor(t,e,i,n,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l)}set(t,e,i,n,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],f=i[8],x=n[0],g=n[3],m=n[6],v=n[1],M=n[4],_=n[7],b=n[2],w=n[5],y=n[8];return r[0]=a*x+o*v+c*b,r[3]=a*g+o*M+c*w,r[6]=a*m+o*_+c*y,r[1]=l*x+h*v+u*b,r[4]=l*g+h*M+u*w,r[7]=l*m+h*_+u*y,r[2]=d*x+p*v+f*b,r[5]=d*g+p*M+f*w,r[8]=d*m+p*_+f*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+n*r*l-n*a*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,f=e*u+i*d+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=u*x,t[1]=(n*l-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=d*x,t[4]=(h*e-n*c)*x,t[5]=(n*r-o*e)*x,t[6]=p*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-n*l,n*c,-n*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tc.makeScale(t,e)),this}rotate(t){return fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tc.makeRotation(-t)),this}translate(t,e){return fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};lh.prototype.isMatrix3=!0;var Xt=lh,tc=new Xt,su=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lp(){let s={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(n.r=cn(n.r),n.g=cn(n.g),n.b=cn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(n.r=Es(n.r),n.g=Es(n.g),n.b=Es(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===xn?gr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[mr]:{primaries:t,whitePoint:i,transfer:gr,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),s}var te=lp();function cn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Es(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var us,Qa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{us===void 0&&(us=Cs("canvas")),us.width=t.width,us.height=t.height;let n=us.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=us}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Cs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=cn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(cn(e[i]/255)*255):e[i]=cn(e[i]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cp=0,Ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Jr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(ec(n[a].image)):r.push(ec(n[a]))}else r=ec(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function ec(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Qa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var hp=0,ic=new U,li=class s extends Zi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=pi,n=pi,r=xe,a=Ze,o=ze,c=Be,l=s.DEFAULT_ANISOTROPY,h=xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Jr(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ic).x}get height(){return this.source.getSize(ic).y}get depth(){return this.source.getSize(ic).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case En:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case En:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=Gc;li.DEFAULT_ANISOTROPY=1;var ch=class ch{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],f=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(f-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(f+g)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,_=(p+1)/2,b=(m+1)/2,w=(h+d)/4,y=(u+x)/4,T=(f+g)/4;return M>_&&M>b?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=w/i,r=y/i):_>b?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=w/n,r=T/n):b<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(b),i=y/r,n=T/r),this.set(i,n,r,e),this}let v=Math.sqrt((g-f)*(g-f)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-f)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ch.prototype.isVector4=!0;var ve=ch,to=class extends Zi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new li({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ps(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends to{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},xr=class extends li{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var eo=class extends li{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Mo=class Mo{constructor(t,e,i,n,r,a,o,c,l,h,u,d,p,f,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l,h,u,d,p,f,x,g)}set(t,e,i,n,r,a,o,c,l,h,u,d,p,f,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=f,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mo().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/ds.setFromMatrixColumn(t,0).length(),r=1/ds.setFromMatrixColumn(t,1).length(),a=1/ds.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,f=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+f*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=f+p*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,f=l*h,x=l*u;e[0]=d+x*o,e[4]=f*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-f,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,f=l*h,x=l*u;e[0]=d-x*o,e[4]=-a*u,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,p=a*u,f=o*h,x=o*u;e[0]=c*h,e[4]=f*l-p,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=p*l-f,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,p=a*l,f=o*c,x=o*l;e[0]=c*h,e[4]=x-d*u,e[8]=f*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+f,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*c,p=a*l,f=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=a*h,e[9]=p*u-f,e[2]=f*u-p,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(up,t,dp)}lookAt(t,e,i){let n=this.elements;return _i.subVectors(t,e),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),_n.crossVectors(i,_i),_n.lengthSq()===0&&(Math.abs(i.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),_n.crossVectors(i,_i)),_n.normalize(),ma.crossVectors(_i,_n),n[0]=_n.x,n[4]=ma.x,n[8]=_i.x,n[1]=_n.y,n[5]=ma.y,n[9]=_i.y,n[2]=_n.z,n[6]=ma.z,n[10]=_i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],f=i[2],x=i[6],g=i[10],m=i[14],v=i[3],M=i[7],_=i[11],b=i[15],w=n[0],y=n[4],T=n[8],L=n[12],R=n[1],N=n[5],F=n[9],k=n[13],C=n[2],z=n[6],V=n[10],G=n[14],Z=n[3],H=n[7],q=n[11],tt=n[15];return r[0]=a*w+o*R+c*C+l*Z,r[4]=a*y+o*N+c*z+l*H,r[8]=a*T+o*F+c*V+l*q,r[12]=a*L+o*k+c*G+l*tt,r[1]=h*w+u*R+d*C+p*Z,r[5]=h*y+u*N+d*z+p*H,r[9]=h*T+u*F+d*V+p*q,r[13]=h*L+u*k+d*G+p*tt,r[2]=f*w+x*R+g*C+m*Z,r[6]=f*y+x*N+g*z+m*H,r[10]=f*T+x*F+g*V+m*q,r[14]=f*L+x*k+g*G+m*tt,r[3]=v*w+M*R+_*C+b*Z,r[7]=v*y+M*N+_*z+b*H,r[11]=v*T+M*F+_*V+b*q,r[15]=v*L+M*k+_*G+b*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],f=t[3],x=t[7],g=t[11],m=t[15],v=c*p-l*d,M=o*p-l*u,_=o*d-c*u,b=a*p-l*h,w=a*d-c*h,y=a*u-o*h;return e*(x*v-g*M+m*_)-i*(f*v-g*b+m*w)+n*(f*M-x*b+m*y)-r*(f*_-x*w+g*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+n*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],f=t[12],x=t[13],g=t[14],m=t[15],v=e*o-i*a,M=e*c-n*a,_=e*l-r*a,b=i*c-n*o,w=i*l-r*o,y=n*l-r*c,T=h*x-u*f,L=h*g-d*f,R=h*m-p*f,N=u*g-d*x,F=u*m-p*x,k=d*m-p*g,C=v*k-M*F+_*N+b*R-w*L+y*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/C;return t[0]=(o*k-c*F+l*N)*z,t[1]=(n*F-i*k-r*N)*z,t[2]=(x*y-g*w+m*b)*z,t[3]=(d*w-u*y-p*b)*z,t[4]=(c*R-a*k-l*L)*z,t[5]=(e*k-n*R+r*L)*z,t[6]=(g*_-f*y-m*M)*z,t[7]=(h*y-d*_+p*M)*z,t[8]=(a*F-o*R+l*T)*z,t[9]=(i*R-e*F-r*T)*z,t[10]=(f*w-x*_+m*v)*z,t[11]=(u*_-h*w-p*v)*z,t[12]=(o*L-a*N-c*T)*z,t[13]=(e*N-i*L+n*T)*z,t[14]=(x*M-f*b-g*v)*z,t[15]=(h*b-u*M+d*v)*z,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,f=r*u,x=a*h,g=a*u,m=o*u,v=c*l,M=c*h,_=c*u,b=i.x,w=i.y,y=i.z;return n[0]=(1-(x+m))*b,n[1]=(p+_)*b,n[2]=(f-M)*b,n[3]=0,n[4]=(p-_)*w,n[5]=(1-(d+m))*w,n[6]=(g+v)*w,n[7]=0,n[8]=(f+M)*y,n[9]=(g-v)*y,n[10]=(1-(d+x))*y,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ds.set(n[0],n[1],n[2]).length(),o=ds.set(n[4],n[5],n[6]).length(),c=ds.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Ui.copy(this);let l=1/a,h=1/o,u=1/c;return Ui.elements[0]*=l,Ui.elements[1]*=l,Ui.elements[2]*=l,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=u,Ui.elements[9]*=u,Ui.elements[10]*=u,e.setFromRotationMatrix(Ui),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,n,r,a,o=Ai,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),p=(i+n)/(i-n),f,x;if(c)f=r/(a-r),x=a*r/(a-r);else if(o===Ai)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Rs)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Ai,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),p=-(i+n)/(i-n),f,x;if(c)f=1/(a-r),x=a/(a-r);else if(o===Ai)f=-2/(a-r),x=-(a+r)/(a-r);else if(o===Rs)f=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Mo.prototype.isMatrix4=!0;var de=Mo,ds=new U,Ui=new de,up=new U(0,0,0),dp=new U(1,1,1),_n=new U,ma=new U,_i=new U,au=new de,ou=new gi,un=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ou.setFromEuler(this),this.setFromQuaternion(ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fp=0,lu=new U,fs=new gi,sn=new de,ga=new U,rr=new U,pp=new U,mp=new gi,cu=new U(1,0,0),hu=new U(0,1,0),uu=new U(0,0,1),du={type:"added"},gp={type:"removed"},ps={type:"childadded",child:null},nc={type:"childremoved",child:null},Qe=class s extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new un,i=new gi,n=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new de},normalMatrix:{value:new Xt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(cu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return lu.copy(t).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(sn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ga.copy(t):ga.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sn.lookAt(rr,ga,this.up):sn.lookAt(ga,rr,this.up),this.quaternion.setFromRotationMatrix(sn),n&&(sn.extractRotation(n.matrixWorld),fs.setFromRotationMatrix(sn),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),ps.child=t,this.dispatchEvent(ps),ps.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gp),nc.child=t,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,t,pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,mp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Qe.DEFAULT_UP=new U(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var we=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},xp={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;l.inputState.pinching&&d>p+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xp)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new we;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mn={h:0,s:0,l:0},xa={h:0,s:0,l:0};function sc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=te.workingColorSpace){if(t=rp(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=sc(a,r,t+1/3),this.g=sc(a,r,t),this.b=sc(a,r,t-1/3)}return te.colorSpaceToWorking(this,n),this}setStyle(t,e=je){function i(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let i=yd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cn(t.r),this.g=cn(t.g),this.b=cn(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return te.workingToColorSpace(oi.copy(this),t),Math.round(ie(oi.r*255,0,255))*65536+Math.round(ie(oi.g*255,0,255))*256+Math.round(ie(oi.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(oi.copy(this),e);let i=oi.r,n=oi.g,r=oi.b,a=Math.max(i,n,r),o=Math.min(i,n,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(n-r)/u+(n<r?6:0);break;case n:c=(r-i)/u+2;break;case r:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(oi.copy(this),e),t.r=oi.r,t.g=oi.g,t.b=oi.b,t}getStyle(t=je){te.workingToColorSpace(oi.copy(this),t);let e=oi.r,i=oi.g,n=oi.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Mn),this.setHSL(Mn.h+t,Mn.s+e,Mn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Mn),t.getHSL(xa);let i=jl(Mn.h,xa.h,e),n=jl(Mn.s,xa.s,e),r=jl(Mn.l,xa.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new zt;zt.NAMES=yd;var yr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Kn=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Oi=new U,rn=new U,rc=new U,an=new U,ms=new U,gs=new U,fu=new U,ac=new U,oc=new U,lc=new U,cc=new ve,hc=new ve,uc=new ve,Tn=class s{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Oi.subVectors(t,e),n.cross(Oi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Oi.subVectors(n,e),rn.subVectors(i,e),rc.subVectors(t,e);let a=Oi.dot(Oi),o=Oi.dot(rn),c=Oi.dot(rc),l=rn.dot(rn),h=rn.dot(rc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,f=(a*h-o*c)*d;return r.set(1-p-f,f,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,an)===null?!1:an.x>=0&&an.y>=0&&an.x+an.y<=1}static getInterpolation(t,e,i,n,r,a,o,c){return this.getBarycoord(t,e,i,n,an)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,an.x),c.addScaledVector(a,an.y),c.addScaledVector(o,an.z),c)}static getInterpolatedAttribute(t,e,i,n,r,a){return cc.setScalar(0),hc.setScalar(0),uc.setScalar(0),cc.fromBufferAttribute(t,e),hc.fromBufferAttribute(t,i),uc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(cc,r.x),a.addScaledVector(hc,r.y),a.addScaledVector(uc,r.z),a}static isFrontFacing(t,e,i,n){return Oi.subVectors(i,e),rn.subVectors(t,e),Oi.cross(rn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),rn.subVectors(this.a,this.b),Oi.cross(rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;ms.subVectors(n,i),gs.subVectors(r,i),ac.subVectors(t,i);let c=ms.dot(ac),l=gs.dot(ac);if(c<=0&&l<=0)return e.copy(i);oc.subVectors(t,n);let h=ms.dot(oc),u=gs.dot(oc);if(h>=0&&u<=h)return e.copy(n);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(ms,a);lc.subVectors(t,r);let p=ms.dot(lc),f=gs.dot(lc);if(f>=0&&p<=f)return e.copy(r);let x=p*l-c*f;if(x<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(i).addScaledVector(gs,o);let g=h*f-p*u;if(g<=0&&u-h>=0&&p-f>=0)return fu.subVectors(r,n),o=(u-h)/(u-h+(p-f)),e.copy(n).addScaledVector(fu,o);let m=1/(g+x+d);return a=x*m,o=d*m,e.copy(i).addScaledVector(ms,a).addScaledVector(gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ki=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bi):Bi.fromBufferAttribute(r,a),Bi.applyMatrix4(t.matrixWorld),this.expandByPoint(Bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),va.copy(i.boundingBox)),va.applyMatrix4(t.matrixWorld),this.union(va)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bi),Bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ar),ya.subVectors(this.max,ar),xs.subVectors(t.a,ar),vs.subVectors(t.b,ar),ys.subVectors(t.c,ar),bn.subVectors(vs,xs),Sn.subVectors(ys,vs),qn.subVectors(xs,ys);let e=[0,-bn.z,bn.y,0,-Sn.z,Sn.y,0,-qn.z,qn.y,bn.z,0,-bn.x,Sn.z,0,-Sn.x,qn.z,0,-qn.x,-bn.y,bn.x,0,-Sn.y,Sn.x,0,-qn.y,qn.x,0];return!dc(e,xs,vs,ys,ya)||(e=[1,0,0,0,1,0,0,0,1],!dc(e,xs,vs,ys,ya))?!1:(_a.crossVectors(bn,Sn),e=[_a.x,_a.y,_a.z],dc(e,xs,vs,ys,ya))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(on[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),on[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),on[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),on[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),on[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),on[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),on[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),on[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(on),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},on=[new U,new U,new U,new U,new U,new U,new U,new U],Bi=new U,va=new Ki,xs=new U,vs=new U,ys=new U,bn=new U,Sn=new U,qn=new U,ar=new U,ya=new U,_a=new U,$n=new U;function dc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){$n.fromArray(s,r);let o=n.x*Math.abs($n.x)+n.y*Math.abs($n.y)+n.z*Math.abs($n.z),c=t.dot($n),l=e.dot($n),h=i.dot($n);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Oe=new U,Ma=new $t,vp=0,ge=class extends Zi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=fd,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=t!==void 0?eh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ma.fromBufferAttribute(this,e),Ma.applyMatrix3(t),this.setXY(e,Ma.x,Ma.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ap(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):op(t,this.array)}};var _r=class extends ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Mr=class extends ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Yt=class extends ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},yp=new Ki,or=new U,fc=new U,dn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):yp.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);let e=or.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(or,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(fc)),this.expandByPoint(or.copy(t.center).sub(fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_p=0,Ei=new de,pc=new Qe,_s=new U,Mi=new Ki,lr=new Ki,$e=new U,he=class s extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(np(t)?Mr:_r)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ei.makeRotationFromQuaternion(t),this.applyMatrix4(Ei),this}rotateX(t){return Ei.makeRotationX(t),this.applyMatrix4(Ei),this}rotateY(t){return Ei.makeRotationY(t),this.applyMatrix4(Ei),this}rotateZ(t){return Ei.makeRotationZ(t),this.applyMatrix4(Ei),this}translate(t,e,i){return Ei.makeTranslation(t,e,i),this.applyMatrix4(Ei),this}scale(t,e,i){return Ei.makeScale(t,e,i),this.applyMatrix4(Ei),this}lookAt(t){return pc.lookAt(t),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Mi.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Mi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];lr.setFromBufferAttribute(o),this.morphTargetsRelative?($e.addVectors(Mi.min,lr.min),Mi.expandByPoint($e),$e.addVectors(Mi.max,lr.max),Mi.expandByPoint($e)):(Mi.expandByPoint(lr.min),Mi.expandByPoint(lr.max))}Mi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)$e.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared($e));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)$e.fromBufferAttribute(o,l),c&&(_s.fromBufferAttribute(t,l),$e.add(_s)),n=Math.max(n,i.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ge(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new U,c[L]=new U;let h=new U,u=new U,d=new U,p=new $t,f=new $t,x=new $t,g=new U,m=new U;function v(L,R,N){l[L]=l[R]=l[N]=1,h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,N),p.fromBufferAttribute(r,L),f.fromBufferAttribute(r,R),x.fromBufferAttribute(r,N),u.sub(h),d.sub(h),f.sub(p),x.sub(p);let F=1/(f.x*x.y-x.x*f.y);isFinite(F)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(F),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-x.x).multiplyScalar(F),o[L].add(g),o[R].add(g),o[N].add(g),c[L].add(m),c[R].add(m),c[N].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,R=M.length;L<R;++L){let N=M[L],F=N.start,k=N.count;for(let C=F,z=F+k;C<z;C+=3)v(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let _=new U,b=new U,w=new U,y=new U;function T(L){w.fromBufferAttribute(n,L),y.copy(w);let R=o[L];_.copy(R),_.sub(w.multiplyScalar(w.dot(R))).normalize(),b.crossVectors(y,R);let F=b.dot(c[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,F)}for(let L=0,R=i.count;L<R;++L)l[L]&&T(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);n.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,f),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,f=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let m=0;m<h;m++)d[f++]=l[p++]}return new ge(d,h,u)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let c=n[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,i);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(n[c]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mc=new U,Mp=new U,bp=new Xt,ki=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=mc.subVectors(i,e).cross(Mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(mc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||bp.getNormalMatrix(t),n=this.coplanarPoint(mc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Sp=0,fn=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Jr(),this.name="",this.type="Material",this.blending=ks,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nc,this.blendDst=Fc,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ha,this.stencilZFail=Ha,this.stencilZPass=Ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ki().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new $t().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ln=new U,gc=new U,ba=new U,Sa=new U,br=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ln.copy(this.origin).addScaledVector(this.direction,e),ln.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){gc.copy(t).add(e).multiplyScalar(.5),ba.copy(e).sub(t).normalize(),Sa.copy(this.origin).sub(gc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ba),o=Sa.dot(this.direction),c=-Sa.dot(ba),l=Sa.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*c-o,d=a*o-c,f=r*h,u>=0)if(d>=-f)if(d<=f){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-f?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=f?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(gc).addScaledVector(ba,d),p}intersectSphere(t,e){if(t.radius<0)return null;ln.subVectors(t.center,this.origin);let i=ln.dot(this.direction),n=ln.dot(ln)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,n=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,n=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,ln)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,f=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=i.x-a.x,v=i.y-a.y,M=i.z-a.z,_=Math.abs(c),b=Math.abs(l),w=Math.abs(h),y,T,L,R,N,F,k,C,z,V,G,Z;if(_>=b&&_>=w?(L=c,F=u,z=f,Z=m,c>=0?(y=l,T=h,R=d,N=p,k=x,C=g,V=v,G=M):(y=h,T=l,R=p,N=d,k=g,C=x,V=M,G=v)):b>=w?(L=l,F=d,z=x,Z=v,l>=0?(y=h,T=c,R=p,N=u,k=g,C=f,V=M,G=m):(y=c,T=h,R=u,N=p,k=f,C=g,V=m,G=M)):(L=h,F=p,z=g,Z=M,h>=0?(y=c,T=l,R=u,N=d,k=f,C=x,V=m,G=v):(y=l,T=c,R=d,N=u,k=x,C=f,V=v,G=m)),L===0)return null;let H=y/L,q=T/L,tt=1/L,ct=R-H*F,It=N-q*F,W=k-H*z,D=C-q*z,vt=V-H*Z,Et=G-q*Z,lt=vt*D-Et*W,et=ct*Et-It*vt,Mt=W*It-D*ct;if(n){if(lt<0||et<0||Mt<0)return null}else if((lt<0||et<0||Mt<0)&&(lt>0||et>0||Mt>0))return null;let Rt=lt+et+Mt;if(Rt===0)return null;let Ut=tt*(lt*F+et*z+Mt*Z);return(Rt>0?Ut<0:Ut>0)?null:this.at(Ut/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ji=class extends fn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pu=new de,Yn=new br,wa=new dn,mu=new U,Ta=new U,Ea=new U,Aa=new U,xc=new U,Ra=new U,gu=new U,Ca=new U,Bt=class extends Qe{constructor(t=new he,e=new Ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){Ra.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(xc.fromBufferAttribute(u,t),a?Ra.addScaledVector(xc,h):Ra.addScaledVector(xc.sub(e),h))}e.add(Ra)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(r),Yn.copy(t.ray).recast(t.near),!(wa.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(wa,mu)===null||Yn.origin.distanceToSquared(mu)>(t.far-t.near)**2))&&(pu.copy(r).invert(),Yn.copy(t.ray).applyMatrix4(pu),!(i.boundingBox!==null&&Yn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Yn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let g=d[f],m=a[g.materialIndex],v=Math.max(g.start,p.start),M=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let _=v,b=M;_<b;_+=3){let w=o.getX(_),y=o.getX(_+1),T=o.getX(_+2);n=La(this,m,t,i,l,h,u,w,y,T),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let f=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=f,m=x;g<m;g+=3){let v=o.getX(g),M=o.getX(g+1),_=o.getX(g+2);n=La(this,a,t,i,l,h,u,v,M,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let g=d[f],m=a[g.materialIndex],v=Math.max(g.start,p.start),M=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let _=v,b=M;_<b;_+=3){let w=_,y=_+1,T=_+2;n=La(this,m,t,i,l,h,u,w,y,T),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let f=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=f,m=x;g<m;g+=3){let v=g,M=g+1,_=g+2;n=La(this,a,t,i,l,h,u,v,M,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function wp(s,t,e,i,n,r,a,o){let c;if(t.side===ei?c=i.intersectTriangle(a,r,n,!0,o):c=i.intersectTriangle(n,r,a,t.side===In,o),c===null)return null;Ca.copy(o),Ca.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Ca);return l<e.near||l>e.far?null:{distance:l,point:Ca.clone(),object:s}}function La(s,t,e,i,n,r,a,o,c,l){s.getVertexPosition(o,Ta),s.getVertexPosition(c,Ea),s.getVertexPosition(l,Aa);let h=wp(s,t,e,i,Ta,Ea,Aa,gu);if(h){let u=new U;Tn.getBarycoord(gu,Ta,Ea,Aa,u),n&&(h.uv=Tn.getInterpolatedAttribute(n,o,c,l,u,new $t)),r&&(h.uv1=Tn.getInterpolatedAttribute(r,o,c,l,u,new $t)),a&&(h.normal=Tn.getInterpolatedAttribute(a,o,c,l,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new U,materialIndex:0};Tn.getNormal(Ta,Ea,Aa,d.normal),h.face=d,h.barycoord=u}return h}var ci=class extends li{constructor(t=null,e=1,i=1,n,r,a,o,c,l=Ye,h=Ye,u,d){super(null,a,o,c,l,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class extends ge{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ms=new de,xu=new de,Pa=[],vu=new Ki,Tp=new de,cr=new Bt,hr=new dn,Sr=class extends Bt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new An(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Tp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ms),vu.copy(t.boundingBox).applyMatrix4(Ms),this.boundingBox.union(vu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ms),hr.copy(t.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(i),t.ray.intersectsSphere(hr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Ms),xu.multiplyMatrices(i,Ms),cr.matrixWorld=xu,cr.raycast(t,Pa);for(let a=0,o=Pa.length;a<o;a++){let c=Pa[a];c.instanceId=r,c.object=this,e.push(c)}Pa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new An(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new ci(new Float32Array(n*this.count),n,this.count,Dn,Ci));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=n*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zn=new dn,Ep=new $t(.5,.5),Ia=new U,Rn=class{constructor(t=new ki,e=new ki,i=new ki,n=new ki,r=new ki,a=new ki){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ai,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],f=r[8],x=r[9],g=r[10],m=r[11],v=r[12],M=r[13],_=r[14],b=r[15];if(n[0].setComponents(l-a,p-h,m-f,b-v).normalize(),n[1].setComponents(l+a,p+h,m+f,b+v).normalize(),n[2].setComponents(l+o,p+u,m+x,b+M).normalize(),n[3].setComponents(l-o,p-u,m-x,b-M).normalize(),i)n[4].setComponents(c,d,g,_).normalize(),n[5].setComponents(l-c,p-d,m-g,b-_).normalize();else if(n[4].setComponents(l-c,p-d,m-g,b-_).normalize(),e===Ai)n[5].setComponents(l+c,p+d,m+g,b+_).normalize();else if(e===Rs)n[5].setComponents(c,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(t){Zn.center.set(0,0,0);let e=Ep.distanceTo(t.center);return Zn.radius=.7071067811865476+e,Zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ia.x=n.normal.x>0?t.max.x:t.min.x,Ia.y=n.normal.y>0?t.max.y:t.min.y,Ia.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yu=new de,io=class s{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];yu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Rn),i[n].setFromProjectionMatrix(yu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Rn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ri=class extends fn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},no=new U,so=new U,_u=new de,ur=new br,Da=new dn,vc=new U,Mu=new U,Ds=class extends Qe{constructor(t=new he,e=new Ri){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)no.fromBufferAttribute(e,n-1),so.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=no.distanceTo(so);t.setAttribute("lineDistance",new Yt(i,1))}else kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Da.copy(i.boundingSphere),Da.applyMatrix4(n),Da.radius+=r,t.ray.intersectsSphere(Da)===!1)return;_u.copy(n).invert(),ur.copy(t.ray).applyMatrix4(_u);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let x=p,g=f-1;x<g;x+=l){let m=h.getX(x),v=h.getX(x+1),M=Na(this,t,ur,c,m,v,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(f-1),g=h.getX(p),m=Na(this,t,ur,c,x,g,f-1);m&&e.push(m)}}else{let p=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let x=p,g=f-1;x<g;x+=l){let m=Na(this,t,ur,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Na(this,t,ur,c,f-1,p,f-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Na(s,t,e,i,n,r,a){let o=s.geometry.attributes.position;if(no.fromBufferAttribute(o,n),so.fromBufferAttribute(o,r),e.distanceSqToSegment(no,so,vc,Mu)>i)return;vc.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(vc);if(!(l<t.near||l>t.far))return{distance:l,point:Mu.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var bu=new U,Su=new U,pn=class extends Ds{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)bu.fromBufferAttribute(e,n),Su.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+bu.distanceTo(Su);t.setAttribute("lineDistance",new Yt(i,1))}else kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var wr=class extends li{constructor(t=[],e=is,i,n,r,a,o,c,l,h){super(t,e,i,n,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Tr=class extends li{constructor(t,e,i,n,r,a,o,c,l){super(t,e,i,n,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mn=class extends li{constructor(t,e,i=Vi,n,r,a,o=Ye,c=Ye,l,h=hn,u=1){if(h!==hn&&h!==gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Er=class extends mn{constructor(t,e=Vi,i=is,n,r,a=Ye,o=Ye,c,l=hn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ar=class extends li{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ti=class s extends he{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,i,e,t,a,r,0),f("z","y","x",1,-1,i,e,-t,a,r,1),f("x","z","y",1,1,t,i,e,n,a,2),f("x","z","y",1,-1,t,i,-e,n,a,3),f("x","y","z",1,-1,t,e,i,n,r,4),f("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function f(x,g,m,v,M,_,b,w,y,T,L){let R=_/y,N=b/T,F=_/2,k=b/2,C=w/2,z=y+1,V=T+1,G=0,Z=0,H=new U;for(let q=0;q<V;q++){let tt=q*N-k;for(let ct=0;ct<z;ct++){let It=ct*R-F;H[x]=It*v,H[g]=tt*M,H[m]=C,l.push(H.x,H.y,H.z),H[x]=0,H[g]=0,H[m]=w>0?1:-1,h.push(H.x,H.y,H.z),u.push(ct/y),u.push(1-q/T),G+=1}}for(let q=0;q<T;q++)for(let tt=0;tt<y;tt++){let ct=d+tt+z*q,It=d+tt+z*(q+1),W=d+(tt+1)+z*(q+1),D=d+(tt+1)+z*q;c.push(ct,It,D),c.push(It,W,D),Z+=6}o.addGroup(p,Z,L),p+=Z,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Jn=class s extends he{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,p=2*u+d,f=i*2+r,x=n+1,g=new U,m=new U;for(let v=0;v<=f;v++){let M=0,_=0,b=0,w=0;if(v<=i){let L=v/i,R=L*Math.PI/2;_=-h-t*Math.cos(R),b=t*Math.sin(R),w=-t*Math.cos(R),M=L*u}else if(v<=i+r){let L=(v-i)/r;_=-h+L*e,b=t,w=0,M=u+L*d}else{let L=(v-i-r)/i,R=L*Math.PI/2;_=h+t*Math.sin(R),b=t*Math.cos(R),w=t*Math.sin(R),M=u+d+L*u}let y=Math.max(0,Math.min(1,M/p)),T=0;v===0?T=.5/n:v===f&&(T=-.5/n);for(let L=0;L<=n;L++){let R=L/n,N=R*Math.PI*2,F=Math.sin(N),k=Math.cos(N);m.x=-b*k,m.y=_,m.z=b*F,o.push(m.x,m.y,m.z),g.set(-b*k,w,b*F),g.normalize(),c.push(g.x,g.y,g.z),l.push(R+T,y)}if(v>0){let L=(v-1)*x;for(let R=0;R<n;R++){let N=L+R,F=L+R+1,k=v*x+R,C=v*x+R+1;a.push(N,F,k),a.push(F,C,k)}}}this.setIndex(a),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Rr=class s extends he{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new U,h=new $t;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=i+u/e*n;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(o,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},zi=class s extends he{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,x=[],g=i/2,m=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(p,2));function v(){let _=new U,b=new U,w=0,y=(e-t)/i;for(let T=0;T<=r;T++){let L=[],R=T/r,N=R*(e-t)+t;for(let F=0;F<=n;F++){let k=F/n,C=k*c+o,z=Math.sin(C),V=Math.cos(C);b.x=N*z,b.y=-R*i+g,b.z=N*V,u.push(b.x,b.y,b.z),_.set(z,y,V).normalize(),d.push(_.x,_.y,_.z),p.push(k,1-R),L.push(f++)}x.push(L)}for(let T=0;T<n;T++)for(let L=0;L<r;L++){let R=x[L][T],N=x[L+1][T],F=x[L+1][T+1],k=x[L][T+1];(t>0||L!==0)&&(h.push(R,N,k),w+=3),(e>0||L!==r-1)&&(h.push(N,F,k),w+=3)}l.addGroup(m,w,0),m+=w}function M(_){let b=f,w=new $t,y=new U,T=0,L=_===!0?t:e,R=_===!0?1:-1;for(let F=1;F<=n;F++)u.push(0,g*R,0),d.push(0,R,0),p.push(.5,.5),f++;let N=f;for(let F=0;F<=n;F++){let C=F/n*c+o,z=Math.cos(C),V=Math.sin(C);y.x=L*V,y.y=g*R,y.z=L*z,u.push(y.x,y.y,y.z),d.push(0,R,0),w.x=z*.5+.5,w.y=V*.5*R+.5,p.push(w.x,w.y),f++}for(let F=0;F<n;F++){let k=b+F,C=N+F;_===!0?h.push(C,C+1,k):h.push(C+1,C,k),T+=3}l.addGroup(m,T,_===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cr=class s extends zi{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function Ap(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=_d(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=Ip(s,t,r,e)),s.length>80*e){o=s[0],c=s[1];let h=o,u=c;for(let d=e;d<n;d+=e){let p=s[d],f=s[d+1];p<o&&(o=p),f<c&&(c=f),p>h&&(h=p),f>u&&(u=f)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Lr(r,a,e,o,c,l,0),a}function _d(s,t,e,i,n){let r;if(n===Gp(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=wu(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=wu(a/i|0,s[a],s[a+1],r);return r&&Ns(r,r.next)&&(Ir(r),r=r.next),r}function jn(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Ns(e,e.next)||Re(e.prev,e,e.next)===0)){if(Ir(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Lr(s,t,e,i,n,r,a){if(!s)return;!a&&r&&Op(s,i,n,r);let o=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?Cp(s,i,n,r):Rp(s)){t.push(c.i,s.i,l.i),Ir(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=Lp(jn(s),t),Lr(s,t,e,i,n,r,2)):a===2&&Pp(s,t,e,i,n,r):Lr(jn(s),t,e,i,n,r,1);break}}}function Rp(s){let t=s.prev,e=s,i=s.next;if(Re(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=Math.min(n,r,a),u=Math.min(o,c,l),d=Math.max(n,r,a),p=Math.max(o,c,l),f=i.next;for(;f!==t;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&dr(n,o,r,c,a,l,f.x,f.y)&&Re(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Cp(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Re(n,r,a)>=0)return!1;let o=n.x,c=r.x,l=a.x,h=n.y,u=r.y,d=a.y,p=Math.min(o,c,l),f=Math.min(h,u,d),x=Math.max(o,c,l),g=Math.max(h,u,d),m=wc(p,f,t,e,i),v=wc(x,g,t,e,i),M=s.prevZ,_=s.nextZ;for(;M&&M.z>=m&&_&&_.z<=v;){if(M.x>=p&&M.x<=x&&M.y>=f&&M.y<=g&&M!==n&&M!==a&&dr(o,h,c,u,l,d,M.x,M.y)&&Re(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=p&&_.x<=x&&_.y>=f&&_.y<=g&&_!==n&&_!==a&&dr(o,h,c,u,l,d,_.x,_.y)&&Re(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=p&&M.x<=x&&M.y>=f&&M.y<=g&&M!==n&&M!==a&&dr(o,h,c,u,l,d,M.x,M.y)&&Re(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=p&&_.x<=x&&_.y>=f&&_.y<=g&&_!==n&&_!==a&&dr(o,h,c,u,l,d,_.x,_.y)&&Re(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Lp(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Ns(i,n)&&bd(i,e,e.next,n)&&Pr(i,n)&&Pr(n,i)&&(t.push(i.i,e.i,n.i),Ir(e),Ir(e.next),e=s=n),e=e.next}while(e!==s);return jn(e)}function Pp(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&zp(a,o)){let c=Sd(a,o);a=jn(a,a.next),c=jn(c,c.next),Lr(a,t,e,i,n,r,0),Lr(c,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function Ip(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,c=r<a-1?t[r+1]*i:s.length,l=_d(s,o,c,i,!1);l===l.next&&(l.steiner=!0),n.push(kp(l))}n.sort(Dp);for(let r=0;r<n.length;r++)e=Np(n[r],e);return e}function Dp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Np(s,t){let e=Fp(s,t);if(!e)return t;let i=Sd(e,s);return jn(i,i.next),jn(e,e.next)}function Fp(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(Ns(s,e))return e;do{if(Ns(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Md(n<l?i:r,n,c,l,n<l?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);Pr(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Up(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Up(s,t){return Re(s.prev,s,t.prev)<0&&Re(t.next,s,s.next)<0}function Op(s,t,e,i){let n=s;do n.z===0&&(n.z=wc(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,Bp(n)}function Bp(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,c--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function wc(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function kp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Md(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function dr(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&Md(s,t,e,i,n,r,a,o)}function zp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Hp(s,t)&&(Pr(s,t)&&Pr(t,s)&&Vp(s,t)&&(Re(s.prev,s,t.prev)||Re(s,t.prev,t))||Ns(s,t)&&Re(s.prev,s,s.next)>0&&Re(t.prev,t,t.next)>0)}function Re(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ns(s,t){return s.x===t.x&&s.y===t.y}function bd(s,t,e,i){let n=Ua(Re(s,t,e)),r=Ua(Re(s,t,i)),a=Ua(Re(e,i,s)),o=Ua(Re(e,i,t));return!!(n!==r&&a!==o||n===0&&Fa(s,e,t)||r===0&&Fa(s,i,t)||a===0&&Fa(e,s,i)||o===0&&Fa(e,t,i))}function Fa(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ua(s){return s>0?1:s<0?-1:0}function Hp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&bd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Pr(s,t){return Re(s.prev,s,s.next)<0?Re(s,t,s.next)>=0&&Re(s,s.prev,t)>=0:Re(s,t,s.prev)<0||Re(s,s.next,t)<0}function Vp(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Sd(s,t){let e=Tc(s.i,s.x,s.y),i=Tc(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function wu(s,t,e,i){let n=Tc(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ir(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Tc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gp(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var Ec=class{static triangulate(t,e,i=2){return Ap(t,e,i)}},Dr=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Tu(t),Eu(i,t);let a=t.length;e.forEach(Tu);for(let c=0;c<e.length;c++)n.push(a),a+=e[c].length,Eu(i,e[c]);let o=Ec.triangulate(i,n);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Tu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Eu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Hi=class s extends he{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,u=t/o,d=e/c,p=[],f=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*d-a;for(let M=0;M<l;M++){let _=M*u-r;f.push(_,-v,0),x.push(0,0,1),g.push(M/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){let M=v+l*m,_=v+l*(m+1),b=v+1+l*(m+1),w=v+1+l*m;p.push(M,_,w),p.push(_,b,w)}this.setIndex(p),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Nr=class s extends he{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],c=[],l=[],h=[],u=t,d=(e-t)/n,p=new U,f=new $t;for(let x=0;x<=n;x++){for(let g=0;g<=i;g++){let m=r+g/i*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),c.push(p.x,p.y,p.z),l.push(0,0,1),f.x=(p.x/e+1)/2,f.y=(p.y/e+1)/2,h.push(f.x,f.y)}u+=d}for(let x=0;x<n;x++){let g=x*(i+1);for(let m=0;m<i;m++){let v=m+g,M=v,_=v+i+1,b=v+i+2,w=v+1;o.push(M,_,w),o.push(_,b,w)}}this.setIndex(o),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ji=class s extends he{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new U,d=new U,p=[],f=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],M=m/i,_=a+M*o,b=t*Math.cos(_),w=Math.sqrt(t*t-b*b),y=0;m===0&&a===0?y=.5/e:m===i&&c===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let L=T/e,R=n+L*r;u.x=-w*Math.cos(R),u.y=b,u.z=w*Math.sin(R),f.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(L+y,1-M),v.push(l++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let M=h[m][v+1],_=h[m][v],b=h[m+1][v],w=h[m+1][v+1];(m!==0||a>0)&&p.push(M,_,w),(m!==i-1||c<Math.PI)&&p.push(_,b,w)}this.setIndex(p),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fs=class s extends he{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let c=[],l=[],h=[],u=[],d=new U,p=new U,f=new U;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let m=0;m<=n;m++){let v=m/n*r;p.x=(t+e*Math.cos(g))*Math.cos(v),p.y=(t+e*Math.cos(g))*Math.sin(v),p.z=e*Math.sin(g),l.push(p.x,p.y,p.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),f.subVectors(p,d).normalize(),h.push(f.x,f.y,f.z),u.push(m/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=n;g++){let m=(n+1)*x+g-1,v=(n+1)*(x-1)+g-1,M=(n+1)*(x-1)+g,_=(n+1)*x+g;c.push(m,v,_),c.push(v,M,_)}this.setIndex(c),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ss(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Au(n))n.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Au(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ui(s){let t={};for(let e=0;e<s.length;e++){let i=ss(s[e]);for(let n in i)t[n]=i[n]}return t}function Au(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Wp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ih(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var cl={clone:ss,merge:ui},Xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xi=class extends fn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=Wp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new zt().setHex(n.value);break;case"v2":this.uniforms[i].value=new $t().fromArray(n.value);break;case"v3":this.uniforms[i].value=new U().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ve().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Xt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new de().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ro=class extends xi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},le=class extends fn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ol,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ao=class extends fn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oo=class extends fn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function bs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Oa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Cn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},lo=class extends Cn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mc,endingEnd:Mc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case bc:r=t,o=2*e-i;break;case Sc:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case bc:a=t,c=2*i-e;break;case Sc:a=1,c=i+n[1]-n[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-e)/(n-e),x=f*f,g=x*f,m=-d*g+2*d*x-d*f,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*f+1,M=(-1-p)*g+(1.5+p)*x+.5*f,_=p*g-p*x;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+v*a[l+b]+M*a[c+b]+_*a[u+b];return r}},co=class extends Cn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},ho=class extends Cn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},uo=class extends Cn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(i-e)/(n-e),x=1-f;for(let g=0;g!==o;++g)r[g]=a[l+g]*x+a[c+g]*f;return r}let d=o*2,p=t-1;for(let f=0;f!==o;++f){let x=a[l+f],g=a[c+f],m=p*d+f*2,v=u[m],M=u[m+1],_=t*d+f*2,b=h[_],w=h[_+1],y=Yp(i,e,v,b,n);r[f]=wd(y,x,M,w,g)}return r}};function wd(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function $p(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Yp(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=wd(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let c=$p(r,t,e,i,n);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var bi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bs(e,this.TimeBufferType),this.values=bs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:bs(t.times,Array),values:bs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Oa(t.settings)&&(i.settings={inTangents:bs(t.settings.inTangents,Array),outTangents:bs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new uo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case pr:e=this.InterpolantFactoryMethodDiscrete;break;case Ja:e=this.InterpolantFactoryMethodLinear;break;case za:e=this.InterpolantFactoryMethodSmooth;break;case _c:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return kt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return za;case this.InterpolantFactoryMethodBezier:return _c}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Oa(this.settings)&&(Ru(this.settings.inTangents,t),Ru(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Oa(this.settings)&&(Cu(this.settings.inTangents,t),Cu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Wt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Wt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(n!==void 0&&sp(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){Wt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===za,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(n)c=!0;else{let u=o*i,d=u-i,p=u+i;for(let f=0;f!==i;++f){let x=e[u+f];if(x!==e[d+f]||x!==e[p+f]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Oa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ru(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Cu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}bi.prototype.ValueTypeName="";bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=Ja;var Ln=class extends bi{constructor(t,e,i){super(t,e,i)}};Ln.prototype.ValueTypeName="bool";Ln.prototype.ValueBufferType=Array;Ln.prototype.DefaultInterpolation=pr;Ln.prototype.InterpolantFactoryMethodLinear=void 0;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends bi{constructor(t,e,i,n){super(t,e,i,n)}};fo.prototype.ValueTypeName="color";var po=class extends bi{constructor(t,e,i,n){super(t,e,i,n)}};po.prototype.ValueTypeName="number";var mo=class extends Cn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(n-e),l=t*o;for(let h=l+o;l!==h;l+=4)gi.slerpFlat(r,0,a,l-o,a,l,c);return r}},Fr=class extends bi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new mo(this.times,this.values,this.getValueSize(),t)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pn=class extends bi{constructor(t,e,i){super(t,e,i)}};Pn.prototype.ValueTypeName="string";Pn.prototype.ValueBufferType=Array;Pn.prototype.DefaultInterpolation=pr;Pn.prototype.InterpolantFactoryMethodLinear=void 0;Pn.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends bi{constructor(t,e,i,n){super(t,e,i,n)}};go.prototype.ValueTypeName="vector";var Va={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Lu(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Lu(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Lu(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var xo=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],f=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Td=new xo,Us=class{constructor(t){this.manager=t!==void 0?t:Td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Us.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ss=new WeakMap,vo=class extends Us{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Va.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Ss.get(a);u===void 0&&(u=[],Ss.set(a,u)),u.push({onLoad:e,onError:n})}return a}let o=Cs("img");function c(){h(),e&&e(this);let u=Ss.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Ss.delete(this),r.manager.itemEnd(t)}function l(u){h(),n&&n(u),Va.remove(`image:${t}`);let d=Ss.get(this)||[];for(let p=0;p<d.length;p++){let f=d[p];f.onError&&f.onError(u)}Ss.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Va.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ur=class extends Us{constructor(t){super(t)}load(t,e,i,n){let r=new li,a=new vo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},Or=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Br=class extends Or{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},yc=new de,Pu=new U,Iu=new U,yo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.mapType=Be,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rn,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Pu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pu),Iu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Iu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(yc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,c=n?n.x/r.x:0,l=n?n.y/r.y:0;t.coordinateSystem===Rs||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(yc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ba=new U,ka=new gi,Yi=new U,kr=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ba,ka,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,ka,Yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ba,ka,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,ka,Yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},wn=new U,Du=new $t,Nu=new $t,ke=class extends kr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(Jl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wn.x,wn.y).multiplyScalar(-t/wn.z),wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wn.x,wn.y).multiplyScalar(-t/wn.z)}getViewSize(t,e){return this.getViewBounds(t,Du,Nu),e.subVectors(Nu,Du)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*n/c,e-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var zr=class extends kr{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ac=class extends yo{constructor(){super(new zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends Or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new Ac}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Vr=class extends he{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ws=-90,Ts=1,Os=class extends Qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ke(ws,Ts,t,e);n.layers=this.layers,this.add(n);let r=new ke(ws,Ts,t,e);r.layers=this.layers,this.add(r);let a=new ke(ws,Ts,t,e);a.layers=this.layers,this.add(a);let o=new ke(ws,Ts,t,e);o.layers=this.layers,this.add(o);let c=new ke(ws,Ts,t,e);c.layers=this.layers,this.add(c);let l=new ke(ws,Ts,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Rs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},_o=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var nh="\\[\\]\\.:\\/",Zp=new RegExp("["+nh+"]","g"),sh="[^"+nh+"]",Kp="[^"+nh.replace("\\.","")+"]",Jp=/((?:WC+[\/:])*)/.source.replace("WC",sh),jp=/(WCOD+)?/.source.replace("WCOD",Kp),Qp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),em=new RegExp("^"+Jp+jp+Qp+tm+"$"),im=["material","materials","bones","map"],Rc=class{constructor(t,e,i){let n=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zp,"")}static parseTrackName(t){let e=em.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);im.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[n];if(a===void 0){let l=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Rc;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ky=new Float32Array(1);var hh=class hh{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};hh.prototype.isMatrix2=!0;var Cc=hh;function rh(s,t,e,i){let n=nm(i);switch(e){case Yc:return s*t;case Dn:return s*t/n.components*n.byteLength;case Ro:return s*t/n.components*n.byteLength;case Nn:return s*t*2/n.components*n.byteLength;case Co:return s*t*2/n.components*n.byteLength;case Zc:return s*t*3/n.components*n.byteLength;case ze:return s*t*4/n.components*n.byteLength;case Lo:return s*t*4/n.components*n.byteLength;case Xr:case qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $r:case Yr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Io:case No:return Math.max(s,16)*Math.max(t,8)/4;case Po:case Do:return Math.max(s,8)*Math.max(t,8)/2;case Fo:case Uo:case Bo:case ko:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Oo:case Zr:case zo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Go:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case qo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case $o:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Zo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case jo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case tl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case el:case il:case nl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case sl:case rl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Kr:case al:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nm(s){switch(s){case Be:case Wc:return{byteLength:1,components:1};case Hs:case Xc:case Gi:return{byteLength:2,components:1};case Eo:case Ao:return{byteLength:2,components:4};case Vi:case To:case Ci:return{byteLength:4,components:1};case qc:case $c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function $d(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function rm(s){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((p,f)=>p.start-f.start);let d=0;for(let p=1;p<u.length;p++){let f=u[d],x=u[p];x.start<=f.start+f.count+1?f.count=Math.max(f.count,x.start+x.count-f.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,f=u.length;p<f;p++){let x=u[p];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:r,update:a}}var am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,om=`#ifdef USE_ALPHAHASH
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
#endif`,lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dm=`#ifdef USE_AOMAP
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
#endif`,fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pm=`#ifdef USE_BATCHING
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
#endif`,mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ym=`#ifdef USE_IRIDESCENCE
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
#endif`,_m=`#ifdef USE_BUMPMAP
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cm=`#define PI 3.141592653589793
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
} // validated`,Lm=`vec3 transformedNormal = objectNormal;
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
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Om=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qm=`#ifdef USE_GRADIENTMAP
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
}`,$m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Km=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jm=`#ifdef USE_ENVMAP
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
#endif`,jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i0=`PhysicalMaterial material;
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
#endif`,n0=`uniform sampler2D dfgLUT;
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
}`,s0=`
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
#endif`,r0=`#if defined( RE_IndirectDiffuse )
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,l0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m0=`#if defined( USE_POINTS_UV )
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
#endif`,g0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y0=`#if defined( USE_MORPHCOLORS )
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
#endif`,_0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`#ifdef USE_MORPHTARGETS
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
#endif`,b0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,R0=`#ifdef USE_NORMALMAP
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
#endif`,C0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W0=`float getShadowMask() {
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
}`,X0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,$0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,Z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ag=`uniform sampler2D t2D;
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`uniform float backgroundBlurriness;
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`#include <common>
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
}`,dg=`#if DEPTH_PACKING == 3200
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
}`,fg=`#define DISTANCE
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
}`,pg=`#define DISTANCE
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`uniform float scale;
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
}`,vg=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,_g=`uniform vec3 diffuse;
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
}`,Mg=`#define LAMBERT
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
}`,bg=`#define LAMBERT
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
}`,Sg=`#define MATCAP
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
}`,wg=`#define MATCAP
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
}`,Tg=`#define NORMAL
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
}`,Eg=`#define NORMAL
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
}`,Ag=`#define PHONG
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
}`,Rg=`#define PHONG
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
}`,Cg=`#define STANDARD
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
}`,Lg=`#define STANDARD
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
}`,Pg=`#define TOON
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
}`,Ig=`#define TOON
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
}`,Dg=`uniform float size;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Ug=`uniform vec3 color;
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
}`,Og=`uniform float rotation;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:am,alphahash_pars_fragment:om,alphamap_fragment:lm,alphamap_pars_fragment:cm,alphatest_fragment:hm,alphatest_pars_fragment:um,aomap_fragment:dm,aomap_pars_fragment:fm,batching_pars_vertex:pm,batching_vertex:mm,begin_vertex:gm,beginnormal_vertex:xm,bsdfs:vm,iridescence_fragment:ym,bumpmap_pars_fragment:_m,clipping_planes_fragment:Mm,clipping_planes_pars_fragment:bm,clipping_planes_pars_vertex:Sm,clipping_planes_vertex:wm,color_fragment:Tm,color_pars_fragment:Em,color_pars_vertex:Am,color_vertex:Rm,common:Cm,defaultnormal_vertex:Lm,displacementmap_pars_vertex:Pm,displacementmap_vertex:Im,emissivemap_fragment:Dm,emissivemap_pars_fragment:Nm,colorspace_fragment:Fm,colorspace_pars_fragment:Um,envmap_fragment:Om,envmap_common_pars_fragment:Bm,envmap_pars_fragment:km,envmap_pars_vertex:zm,envmap_physical_pars_fragment:Jm,envmap_vertex:Hm,fog_vertex:Vm,fog_pars_vertex:Gm,fog_fragment:Wm,fog_pars_fragment:Xm,gradientmap_pars_fragment:qm,lightmap_pars_fragment:$m,lights_lambert_fragment:Ym,lights_lambert_pars_fragment:Zm,lights_pars_begin:Km,lights_toon_fragment:jm,lights_toon_pars_fragment:Qm,lights_phong_fragment:t0,lights_phong_pars_fragment:e0,lights_physical_fragment:i0,lights_physical_pars_fragment:n0,lights_fragment_begin:s0,lights_fragment_maps:r0,lights_fragment_end:a0,lightprobes_pars_fragment:o0,logdepthbuf_fragment:l0,logdepthbuf_pars_fragment:c0,logdepthbuf_pars_vertex:h0,logdepthbuf_vertex:u0,map_fragment:d0,map_pars_fragment:f0,map_particle_fragment:p0,map_particle_pars_fragment:m0,metalnessmap_fragment:g0,metalnessmap_pars_fragment:x0,morphinstance_vertex:v0,morphcolor_vertex:y0,morphnormal_vertex:_0,morphtarget_pars_vertex:M0,morphtarget_vertex:b0,normal_fragment_begin:S0,normal_fragment_maps:w0,normal_pars_fragment:T0,normal_pars_vertex:E0,normal_vertex:A0,normalmap_pars_fragment:R0,clearcoat_normal_fragment_begin:C0,clearcoat_normal_fragment_maps:L0,clearcoat_pars_fragment:P0,iridescence_pars_fragment:I0,opaque_fragment:D0,packing:N0,premultiplied_alpha_fragment:F0,project_vertex:U0,dithering_fragment:O0,dithering_pars_fragment:B0,roughnessmap_fragment:k0,roughnessmap_pars_fragment:z0,shadowmap_pars_fragment:H0,shadowmap_pars_vertex:V0,shadowmap_vertex:G0,shadowmask_pars_fragment:W0,skinbase_vertex:X0,skinning_pars_vertex:q0,skinning_vertex:$0,skinnormal_vertex:Y0,specularmap_fragment:Z0,specularmap_pars_fragment:K0,tonemapping_fragment:J0,tonemapping_pars_fragment:j0,transmission_fragment:Q0,transmission_pars_fragment:tg,uv_pars_fragment:eg,uv_pars_vertex:ig,uv_vertex:ng,worldpos_vertex:sg,background_vert:rg,background_frag:ag,backgroundCube_vert:og,backgroundCube_frag:lg,cube_vert:cg,cube_frag:hg,depth_vert:ug,depth_frag:dg,distance_vert:fg,distance_frag:pg,equirect_vert:mg,equirect_frag:gg,linedashed_vert:xg,linedashed_frag:vg,meshbasic_vert:yg,meshbasic_frag:_g,meshlambert_vert:Mg,meshlambert_frag:bg,meshmatcap_vert:Sg,meshmatcap_frag:wg,meshnormal_vert:Tg,meshnormal_frag:Eg,meshphong_vert:Ag,meshphong_frag:Rg,meshphysical_vert:Cg,meshphysical_frag:Lg,meshtoon_vert:Pg,meshtoon_frag:Ig,points_vert:Dg,points_frag:Ng,shadow_vert:Fg,shadow_frag:Ug,sprite_vert:Og,sprite_frag:Bg},wt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},en={basic:{uniforms:ui([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:ui([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:ui([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:ui([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:ui([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:ui([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:ui([wt.points,wt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:ui([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:ui([wt.common,wt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:ui([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:ui([wt.sprite,wt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:ui([wt.common,wt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:ui([wt.lights,wt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};en.physical={uniforms:ui([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var hl={r:0,b:0,g:0},kg=new de,Yd=new Xt;Yd.set(-1,0,0,0,1,0,0,0,1);function zg(s,t,e,i,n,r){let a=new zt(0),o=n===!0?0:1,c,l,h=null,u=0,d=null;function p(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let _=v.backgroundBlurriness>0;M=t.get(M,_)}return M}function f(v){let M=!1,_=p(v);_===null?g(a,o):_&&_.isColor&&(g(_,1),M=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,M){let _=p(M);_&&_.isCubeTexture?(l===void 0&&(l=new Bt(new ti(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:ss(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(kg.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Yd),l.material.toneMapped=te.getTransfer(_.colorSpace)!==ue,(h!==_||u!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Bt(new Hi(2,2),new xi({name:"BackgroundMaterial",uniforms:ss(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=te.getTransfer(_.colorSpace)!==ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,M){v.getRGB(hl,ih(s)),e.buffers.color.setClear(hl.r,hl.g,hl.b,M,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:f,addToRenderList:x,dispose:m}}function Hg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(N,F,k,C,z){let V=!1,G=u(N,C,k,F);r!==G&&(r=G,l(r.object)),V=p(N,C,k,z),V&&f(N,C,k,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,_(N,F,k,C),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return s.createVertexArray()}function l(N){return s.bindVertexArray(N)}function h(N){return s.deleteVertexArray(N)}function u(N,F,k,C){let z=C.wireframe===!0,V=i[F.id];V===void 0&&(V={},i[F.id]=V);let G=N.isInstancedMesh===!0?N.id:0,Z=V[G];Z===void 0&&(Z={},V[G]=Z);let H=Z[k.id];H===void 0&&(H={},Z[k.id]=H);let q=H[z];return q===void 0&&(q=d(c()),H[z]=q),q}function d(N){let F=[],k=[],C=[];for(let z=0;z<e;z++)F[z]=0,k[z]=0,C[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:C,object:N,attributes:{},index:null}}function p(N,F,k,C){let z=r.attributes,V=F.attributes,G=0,Z=k.getAttributes();for(let H in Z)if(Z[H].location>=0){let tt=z[H],ct=V[H];if(ct===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(ct=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(ct=N.instanceColor)),tt===void 0||tt.attribute!==ct||ct&&tt.data!==ct.data)return!0;G++}return r.attributesNum!==G||r.index!==C}function f(N,F,k,C){let z={},V=F.attributes,G=0,Z=k.getAttributes();for(let H in Z)if(Z[H].location>=0){let tt=V[H];tt===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(tt=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(tt=N.instanceColor));let ct={};ct.attribute=tt,tt&&tt.data&&(ct.data=tt.data),z[H]=ct,G++}r.attributes=z,r.attributesNum=G,r.index=C}function x(){let N=r.newAttributes;for(let F=0,k=N.length;F<k;F++)N[F]=0}function g(N){m(N,0)}function m(N,F){let k=r.newAttributes,C=r.enabledAttributes,z=r.attributeDivisors;k[N]=1,C[N]===0&&(s.enableVertexAttribArray(N),C[N]=1),z[N]!==F&&(s.vertexAttribDivisor(N,F),z[N]=F)}function v(){let N=r.newAttributes,F=r.enabledAttributes;for(let k=0,C=F.length;k<C;k++)F[k]!==N[k]&&(s.disableVertexAttribArray(k),F[k]=0)}function M(N,F,k,C,z,V,G){G===!0?s.vertexAttribIPointer(N,F,k,z,V):s.vertexAttribPointer(N,F,k,C,z,V)}function _(N,F,k,C){x();let z=C.attributes,V=k.getAttributes(),G=F.defaultAttributeValues;for(let Z in V){let H=V[Z];if(H.location>=0){let q=z[Z];if(q===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(q=N.instanceColor)),q!==void 0){let tt=q.normalized,ct=q.itemSize,It=t.get(q);if(It===void 0)continue;let W=It.buffer,D=It.type,vt=It.bytesPerElement,Et=D===s.INT||D===s.UNSIGNED_INT||q.gpuType===To;if(q.isInterleavedBufferAttribute){let lt=q.data,et=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,Mt=q.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Rt=0;Rt<H.locationSize;Rt++)m(H.location+Rt,lt.meshPerAttribute);N.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Rt=0;Rt<H.locationSize;Rt++)g(H.location+Rt);s.bindBuffer(s.ARRAY_BUFFER,W);for(let Rt=0;Rt<H.locationSize;Rt++)M(H.location+Rt,ct/H.locationSize,D,tt,et*vt,(Mt+ct/H.locationSize*Rt)*vt,Et)}else{if(q.isInstancedBufferAttribute){for(let lt=0;lt<H.locationSize;lt++)m(H.location+lt,q.meshPerAttribute);N.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let lt=0;lt<H.locationSize;lt++)g(H.location+lt);s.bindBuffer(s.ARRAY_BUFFER,W);for(let lt=0;lt<H.locationSize;lt++)M(H.location+lt,ct/H.locationSize,D,tt,ct*vt,ct/H.locationSize*lt*vt,Et)}}else if(G!==void 0){let tt=G[Z];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(H.location,tt);break;case 3:s.vertexAttrib3fv(H.location,tt);break;case 4:s.vertexAttrib4fv(H.location,tt);break;default:s.vertexAttrib1fv(H.location,tt)}}}}v()}function b(){L();for(let N in i){let F=i[N];for(let k in F){let C=F[k];for(let z in C){let V=C[z];for(let G in V)h(V[G].object),delete V[G];delete C[z]}}delete i[N]}}function w(N){if(i[N.id]===void 0)return;let F=i[N.id];for(let k in F){let C=F[k];for(let z in C){let V=C[z];for(let G in V)h(V[G].object),delete V[G];delete C[z]}}delete i[N.id]}function y(N){for(let F in i){let k=i[F];for(let C in k){let z=k[C];if(z[N.id]===void 0)continue;let V=z[N.id];for(let G in V)h(V[G].object),delete V[G];delete z[N.id]}}}function T(N){for(let F in i){let k=i[F],C=N.isInstancedMesh===!0?N.id:0,z=k[C];if(z!==void 0){for(let V in z){let G=z[V];for(let Z in G)h(G[Z].object),delete G[Z];delete z[V]}delete k[C],Object.keys(k).length===0&&delete i[F]}}}function L(){R(),a=!0,r!==n&&(r=n,l(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Vg(s,t,e){let i;function n(c){i=c}function r(c,l){s.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(s.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let p=0;p<h;p++)d+=l[p];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Gg(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(y){return!(y!==ze&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let T=y===Gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Be&&y!==Ci&&!T&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(kt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,maxSamples:b,samples:w}}function Wg(s){let t=this,e=null,i=0,n=!1,r=!1,a=new ki,o=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||n;return n=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!n||f===null||f.length===0||r&&!g)r?h(null):l();else{let v=r?0:i,M=v*4,_=m.clippingState||null;c.value=_,_=h(f,d,M,p);for(let b=0;b!==M;++b)_[b]=e[b];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,f){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,f!==!0||g===null){let m=p+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,_=p;M!==x;++M,_+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var ta=class extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new wr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ti(5,5,5),r=new xi({name:"CubemapFromEquirect",uniforms:ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ei,blending:ts});r.uniforms.tEquirect.value=e;let a=new Bt(n,r),o=e.minFilter;return e.minFilter===Ze&&(e.minFilter=xe),new Os(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Ed=256,Xg=3,qg=20,Zd=256,Kd=16,$g=3,Yg=new U,Zg=new zt,Gs=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Os(1,10,null),this._boxMesh=new Bt(new ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Yg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,f=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Zg));let g=new Os(i,n,h);return g.position.copy(o),g.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=f,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ed,vd(t))}_fromTexture(t,e){t.mapping===is||t.mapping===zs?this._setSize(t.image.length===0?Ed:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ad(t,!1,!1),i=Math.log2(t)-Xg;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ad(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===is||t.mapping===zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Kg(),this._integrationMaterial=Jg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Kd);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-$g)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Zd*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=jg());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function Ad(s,t,e){return new ta(s,{minFilter:Ze,generateMipmaps:t,type:Gi,colorSpace:mr,depthBuffer:e})}function ea(s,t,e){return new xi({name:s,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:ei,blending:ts,depthTest:!1,depthWrite:!1})}function Kg(){return ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zd}u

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
	`)}function Jg(){return ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kd}},`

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
	`)}function jg(){return ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qg}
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
	`)}function Rd(){return ea("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cd(){return ea("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Qg(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===bo||p===So)if(t.has(d)){let f=t.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let x=new ta(f.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===bo||p===So,x=p===is||p===zs;if(f||x){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Gs(s)),g=f?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return f&&v&&v.height>0||x&&v&&c(v)?(i===null&&(i=new Gs(s)),g=f?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,p){return p===bo?d.mapping=is:p===So&&(d.mapping=zs),d}function c(d){let p=0,f=6;for(let x=0;x<f;x++)d[x]!==void 0&&p++;return p===f}function l(d){let p=d.target;p.removeEventListener("dispose",l);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function tx(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&fr("WebGLRenderer: "+i+" extension not supported."),n}}}function ex(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(f=>delete n[f]);function o(f){c(f.target)}function c(f){f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete n[f.id],a.unregister(f);let x=r.get(f);x&&(t.remove(x),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function l(f,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(f){let x=f.attributes;for(let g in x)t.update(x[g],s.ARRAY_BUFFER)}function u(f){let x=f.index,g=f.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.array.length:g.array.length/3-1,M=g.count>=65535?Mr:_r,_=new M(Math.ceil(v/3)*6,1),b=_.array;if(x!==null){let y=x.array;m=x.version;for(let T=0,L=0;T<v;T+=3){let R=y[T+0],N=y[T+1],F=y[T+2];b[L++]=R,b[L++]=N,b[L++]=N,b[L++]=F,b[L++]=F,b[L++]=R}}else{m=g.version;for(let y=0,T=0;y<v;y+=3){let L=y+0,R=y+1,N=y+2;b[T++]=L,b[T++]=R,b[T++]=R,b[T++]=N,b[T++]=N,b[T++]=L}}_.version=m;let w=r.get(f);w&&t.remove(w),r.set(f,_)}function d(f){let x=r.get(f);if(x){let g=f.index;g!==null&&x.version<g.version&&u(f)}else u(f);return r.get(f)}function p(){for(let f in n){let x=n[f].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:p}}function ix(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function l(u,d,p){p!==0&&(s.drawElementsInstanced(i,d,r,u*a,p),e.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let x=0;for(let g=0;g<p;g++)x+=d[g];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function nx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function sx(s,t,e){let i=new WeakMap,n=new ve;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let L=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;p===!0&&(M=1),f===!0&&(M=2),x===!0&&(M=3);let _=o.attributes.position.count*M,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*b*4*u),y=new xr(w,_,b,u);y.type=Ci,y.needsUpdate=!0;let T=M*4;for(let R=0;R<u;R++){let N=g[R],F=m[R],k=v[R],C=_*b*4*R;for(let z=0;z<N.count;z++){let V=z*T;p===!0&&(n.fromBufferAttribute(N,z),w[C+V+0]=n.x,w[C+V+1]=n.y,w[C+V+2]=n.z,w[C+V+3]=0),f===!0&&(n.fromBufferAttribute(F,z),w[C+V+4]=n.x,w[C+V+5]=n.y,w[C+V+6]=n.z,w[C+V+7]=0),x===!0&&(n.fromBufferAttribute(k,z),w[C+V+8]=n.x,w[C+V+9]=n.y,w[C+V+10]=n.z,w[C+V+11]=k.itemSize===4?n.w:1)}}d={count:u,texture:y,size:new $t(_,b)},i.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let f=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",f),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function rx(s,t,e,i,n){let r=new WeakMap;function a(l){let h=n.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var ax={[Oc]:"LINEAR_TONE_MAPPING",[Bc]:"REINHARD_TONE_MAPPING",[kc]:"CINEON_TONE_MAPPING",[Gr]:"ACES_FILMIC_TONE_MAPPING",[Hc]:"AGX_TONE_MAPPING",[Vc]:"NEUTRAL_TONE_MAPPING",[zc]:"CUSTOM_TONE_MAPPING"};function ox(s,t,e,i,n,r){let a=new mi(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new he;h.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let u=new ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Bt(h,u),p=new zr(-1,1,1,-1,0,1),f=null,x=null,g=!1,m,v=null,M=[],_=!1;this.setSize=function(b,w){a.setSize(b,w),o!==null&&o.setSize(b,w),c!==null&&c.setSize(b,w);for(let y=0;y<M.length;y++){let T=M[y];T.setSize&&T.setSize(b,w)}},this.setEffects=function(b){M=b,_=M.length>0&&M[0].isRenderPass===!0;let w=a.width,y=a.height;M.length>0&&o===null&&(o=new mi(w,y,{type:Gi,depthBuffer:!1,stencilBuffer:!1}),c=new mi(w,y,{type:Gi,depthBuffer:!1,stencilBuffer:!1}));let T=n===!0&&M.some(L=>L.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&l===null&&(l=new mn(w,y),r===!0&&(l.format=gn,l.type=ns)),a.dispose(),a.depthTexture=T?l:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let L=0;L<M.length;L++){let R=M[L];R.setSize&&R.setSize(w,y),T&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(b,w){if(g||b.toneMapping===Qi&&M.length===0)return!1;if(v=w,w!==null){let y=w.width,T=w.height;(a.width!==y||a.height!==T)&&this.setSize(y,T)}return _===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Qi,!0},this.hasRenderPass=function(){return _},this.end=function(b,w){b.toneMapping=m,g=!0;let y=a,T=o;for(let L=0;L<M.length;L++){let R=M[L];R.enabled!==!1&&(R.render(b,T,y,w),R.needsSwap!==!1&&(y=T,T=T===o?c:o))}if(f!==b.outputColorSpace||x!==b.toneMapping){f=b.outputColorSpace,x=b.toneMapping,u.defines={},te.getTransfer(f)===ue&&(u.defines.SRGB_TRANSFER="");let L=ax[x];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,b.setRenderTarget(v),b.render(d,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Jd=new li,jd=new mn(1,1),Qd=new Er(1),tf=new xr,ef=new eo,nf=new wr,Ld=[],Pd=[],Id=new Float32Array(16),Dd=new Float32Array(9),Nd=new Float32Array(4);function Ws(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Ld[n];if(r===void 0&&(r=new Float32Array(n),Ld[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function He(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ve(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function fl(s,t){let e=Pd[t];e===void 0&&(e=new Int32Array(t),Pd[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function lx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function cx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;s.uniform2fv(this.addr,t),Ve(e,t)}}function hx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;s.uniform3fv(this.addr,t),Ve(e,t)}}function ux(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;s.uniform4fv(this.addr,t),Ve(e,t)}}function dx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;Nd.set(i),s.uniformMatrix2fv(this.addr,!1,Nd),Ve(e,i)}}function fx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;Dd.set(i),s.uniformMatrix3fv(this.addr,!1,Dd),Ve(e,i)}}function px(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;Id.set(i),s.uniformMatrix4fv(this.addr,!1,Id),Ve(e,i)}}function mx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function gx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;s.uniform2iv(this.addr,t),Ve(e,t)}}function xx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;s.uniform3iv(this.addr,t),Ve(e,t)}}function vx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;s.uniform4iv(this.addr,t),Ve(e,t)}}function yx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function _x(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;s.uniform2uiv(this.addr,t),Ve(e,t)}}function Mx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;s.uniform3uiv(this.addr,t),Ve(e,t)}}function bx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;s.uniform4uiv(this.addr,t),Ve(e,t)}}function pl(s){return s.version===0&&(s.compareFunction=jc,s.needsUpdate=!0),s}function Sx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=pl(jd):r=Jd,e.setTexture2D(t||r,n)}function wx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||ef,n)}function Tx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=pl(Qd):r=nf,e.setTextureCube(t||r,n)}function Ex(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||tf,n)}function Ax(s){switch(s){case 5126:return lx;case 35664:return cx;case 35665:return hx;case 35666:return ux;case 35674:return dx;case 35675:return fx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return xx;case 35669:case 35673:return vx;case 5125:return yx;case 36294:return _x;case 36295:return Mx;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Tx;case 36289:case 36303:case 36311:case 36292:return Ex}}function Rx(s,t){s.uniform1fv(this.addr,t)}function Cx(s,t){let e=Ws(t,this.size,2);s.uniform2fv(this.addr,e)}function Lx(s,t){let e=Ws(t,this.size,3);s.uniform3fv(this.addr,e)}function Px(s,t){let e=Ws(t,this.size,4);s.uniform4fv(this.addr,e)}function Ix(s,t){let e=Ws(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Dx(s,t){let e=Ws(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Nx(s,t){let e=Ws(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Fx(s,t){s.uniform1iv(this.addr,t)}function Ux(s,t){s.uniform2iv(this.addr,t)}function Ox(s,t){s.uniform3iv(this.addr,t)}function Bx(s,t){s.uniform4iv(this.addr,t)}function kx(s,t){s.uniform1uiv(this.addr,t)}function zx(s,t){s.uniform2uiv(this.addr,t)}function Hx(s,t){s.uniform3uiv(this.addr,t)}function Vx(s,t){s.uniform4uiv(this.addr,t)}function Gx(s,t,e){let i=this.cache,n=t.length,r=fl(e,n);He(i,r)||(s.uniform1iv(this.addr,r),Ve(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=pl(jd):a=Jd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Wx(s,t,e){let i=this.cache,n=t.length,r=fl(e,n);He(i,r)||(s.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||ef,r[a])}function Xx(s,t,e){let i=this.cache,n=t.length,r=fl(e,n);He(i,r)||(s.uniform1iv(this.addr,r),Ve(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=pl(Qd):a=nf;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function qx(s,t,e){let i=this.cache,n=t.length,r=fl(e,n);He(i,r)||(s.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||tf,r[a])}function $x(s){switch(s){case 5126:return Rx;case 35664:return Cx;case 35665:return Lx;case 35666:return Px;case 35674:return Ix;case 35675:return Dx;case 35676:return Nx;case 5124:case 35670:return Fx;case 35667:case 35671:return Ux;case 35668:case 35672:return Ox;case 35669:case 35673:return Bx;case 5125:return kx;case 36294:return zx;case 36295:return Hx;case 36296:return Vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Wx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return qx}}var fh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ax(e.type)}},ph=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$x(e.type)}},mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},uh=/(\w+)(\])?(\[|\.)?/g;function Fd(s,t){s.seq.push(t),s.map[t.id]=t}function Yx(s,t,e){let i=s.name,n=i.length;for(uh.lastIndex=0;;){let r=uh.exec(i),a=uh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===n){Fd(e,l===void 0?new fh(o,s,t):new ph(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new mh(o),Fd(e,u)),e=u}}}var Vs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Yx(o,c,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Ud(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Zx=37297,Kx=0;function Jx(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Od=new Xt;function jx(s){te._getMatrix(Od,te.workingColorSpace,s);let t=`mat3( ${Od.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(s)){case gr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Bd(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Jx(s.getShaderSource(t),o)}else return r}function Qx(s,t){let e=jx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tv={[Oc]:"Linear",[Bc]:"Reinhard",[kc]:"Cineon",[Gr]:"ACESFilmic",[Hc]:"AgX",[Vc]:"Neutral",[zc]:"Custom"};function ev(s,t){let e=tv[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ul=new U;function iv(){te.getLuminanceCoefficients(ul);let s=ul.x.toFixed(4),t=ul.y.toFixed(4),e=ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function sv(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function rv(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Qr(s){return s!==""}function kd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var av=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(s){return s.replace(av,ov)}function ov(s,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gh(e)}var lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(s){return s.replace(lv,cv)}function cv(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Vd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var hv={[Qn]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};function uv(s){return hv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dv={[zs]:"ENVMAP_MODE_REFRACTION"};function fv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":dv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pv={[Uc]:"ENVMAP_BLENDING_MULTIPLY",[id]:"ENVMAP_BLENDING_MIX",[nd]:"ENVMAP_BLENDING_ADD"};function mv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":pv[s.combine]||"ENVMAP_BLENDING_NONE"}function gv(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=uv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fv(e),u=mv(e),d=nv(e),p=sv(r),f=n.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Qr).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Qr).join(`
`),g.length>0&&(g+=`
`)):(x=[Vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),g=[Vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qi?"#define TONE_MAPPING":"",e.toneMapping!==Qi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Qi?ev("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Qx("linearToOutputTexel",e.outputColorSpace),iv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qr).join(`
`)),a=gh(a),a=kd(a,e),a=zd(a,e),o=gh(o),o=kd(o,e),o=zd(o,e),a=Hd(a),o=Hd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+a,M=m+g+o,_=Ud(n,n.VERTEX_SHADER,v),b=Ud(n,n.FRAGMENT_SHADER,M);n.attachShader(f,_),n.attachShader(f,b),e.index0AttributeName!==void 0?n.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(f,0,"position"),n.linkProgram(f);function w(R){if(s.debug.checkShaderErrors){let N=n.getProgramInfoLog(f)||"",F=n.getShaderInfoLog(_)||"",k=n.getShaderInfoLog(b)||"",C=N.trim(),z=F.trim(),V=k.trim(),G=!0,Z=!0;if(n.getProgramParameter(f,n.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,f,_,b);else{let H=Bd(n,_,"vertex"),q=Bd(n,b,"fragment");Wt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(f,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+H+`
`+q)}else C!==""?kt("WebGLProgram: Program Info Log:",C):(z===""||V==="")&&(Z=!1);Z&&(R.diagnostics={runnable:G,programLog:C,vertexShader:{log:z,prefix:x},fragmentShader:{log:V,prefix:g}})}n.deleteShader(_),n.deleteShader(b),y=new Vs(n,f),T=rv(n,f)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=n.getProgramParameter(f,Zx)),L},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kx++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=_,this.fragmentShader=b,this}var xv=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new vh(t),e.set(t,i)),i}},vh=class{constructor(t){this.id=xv++,this.code=t,this.usedTimes=0}};function vv(s){return s===Nn||s===Zr||s===Kr}function yv(s,t,e,i,n,r){let a=new vr,o=new xh,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function f(y,T,L,R,N,F){let k=R.fog,C=N.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=t.get(y.envMap||z,V),Z=d[y.type],H=i.precision;y.precision!==null&&(H=i.getMaxPrecision(y.precision),H!==y.precision&&kt("WebGLProgram.getParameters:",y.precision,"not supported, using",H,"instead."));let q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,tt=q!==void 0?q.length:0,ct=0;C.morphAttributes.position!==void 0&&(ct=1),C.morphAttributes.normal!==void 0&&(ct=2),C.morphAttributes.color!==void 0&&(ct=3);let It,W,D,vt;if(Z){let gt=en[Z];It=gt.vertexShader,W=gt.fragmentShader}else{It=y.vertexShader,W=y.fragmentShader;let gt=o.getVertexShaderStage(y),ee=o.getFragmentShaderStage(y);o.update(y,gt,ee),D=gt.id,vt=ee.id}let Et=s.getRenderTarget(),lt=s.state.buffers.depth.getReversed(),et=N.isInstancedMesh===!0,Mt=N.isBatchedMesh===!0,Rt=!!y.map,Ut=!!y.matcap,Jt=!!G,Vt=Jt&&G.isPMREMTexture===!0,Ee=!!y.aoMap,fe=!!y.lightMap,Xe=!!y.bumpMap&&y.wireframe===!1,_e=!!y.normalMap,pe=!!y.displacementMap,se=!!y.emissiveMap,Ne=!!y.metalnessMap,ii=!!y.roughnessMap,ni=y.anisotropy>0,B=y.clearcoat>0,Fe=y.diffuseRoughness>0,re=y.dispersion>0,ae=y.retroreflectivity>0,mt=y.iridescence>0,me=y.sheen>0,Nt=y.transmission>0,Dt=ni&&!!y.anisotropyMap,A=B&&!!y.clearcoatMap,S=B&&!!y.clearcoatNormalMap,X=B&&!!y.clearcoatRoughnessMap,ut=Fe&&!!y.diffuseRoughnessMap,st=mt&&!!y.iridescenceMap,dt=mt&&!!y.iridescenceThicknessMap,xt=me&&!!y.sheenColorMap,Q=me&&!!y.sheenRoughnessMap,it=!!y.specularMap,pt=!!y.specularColorMap,I=!!y.specularIntensityMap,nt=Nt&&!!y.transmissionMap,P=Nt&&!!y.thicknessMap,J=!!y.gradientMap,rt=!!y.alphaMap,j=y.alphaTest>0,ht=!!y.alphaHash,At=!!y.extensions,at=Qi;y.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(at=s.toneMapping);let bt=Vt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ot={shaderID:Z,shaderType:y.type,shaderName:y.name,vertexShader:It,fragmentShader:W,defines:y.defines,customVertexShaderID:D,customFragmentShaderID:vt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:H,batching:Mt,batchingColor:Mt&&N._colorsTexture!==null,instancing:et,instancingColor:et&&N.instanceColor!==null,instancingMorph:et&&N.morphTexture!==null,outputColorSpace:Et===null?s.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Rt,matcap:Ut,envMap:Jt,envMapMode:Jt&&G.mapping,envMapPMREM:Vt,envMapMaxLod:Vt?bt.length-1:null,envMapSize:Vt?bt[0].width:null,aoMap:Ee,lightMap:fe,bumpMap:Xe,normalMap:_e,displacementMap:pe,emissiveMap:se,normalMapObjectSpace:_e&&y.normalMapType===ad,normalMapTangentSpace:_e&&y.normalMapType===ol,packedNormalMap:_e&&y.normalMapType===ol&&vv(y.normalMap.format),metalnessMap:Ne,roughnessMap:ii,anisotropy:ni,anisotropyMap:Dt,clearcoat:B,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:X,diffuseRoughness:Fe,diffuseRoughnessMap:ut,dispersion:re,retroreflection:ae,iridescence:mt,iridescenceMap:st,iridescenceThicknessMap:dt,sheen:me,sheenColorMap:xt,sheenRoughnessMap:Q,specularMap:it,specularColorMap:pt,specularIntensityMap:I,transmission:Nt,transmissionMap:nt,thicknessMap:P,gradientMap:J,opaque:y.transparent===!1&&y.blending===ks&&y.alphaToCoverage===!1,alphaMap:rt,alphaTest:j,alphaHash:ht,combine:y.combine,mapUv:Rt&&p(y.map.channel),aoMapUv:Ee&&p(y.aoMap.channel),lightMapUv:fe&&p(y.lightMap.channel),bumpMapUv:Xe&&p(y.bumpMap.channel),normalMapUv:_e&&p(y.normalMap.channel),displacementMapUv:pe&&p(y.displacementMap.channel),emissiveMapUv:se&&p(y.emissiveMap.channel),metalnessMapUv:Ne&&p(y.metalnessMap.channel),roughnessMapUv:ii&&p(y.roughnessMap.channel),anisotropyMapUv:Dt&&p(y.anisotropyMap.channel),clearcoatMapUv:A&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:st&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(y.sheenRoughnessMap.channel),specularMapUv:it&&p(y.specularMap.channel),specularColorMapUv:pt&&p(y.specularColorMap.channel),specularIntensityMapUv:I&&p(y.specularIntensityMap.channel),transmissionMapUv:nt&&p(y.transmissionMap.channel),thicknessMapUv:P&&p(y.thicknessMap.channel),alphaMapUv:rt&&p(y.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(_e||ni),vertexNormals:!!C.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!C.attributes.uv&&(Rt||rt),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||C.attributes.normal===void 0&&_e===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:ct,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:F.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:at,decodeVideoTexture:Rt&&y.map.isVideoTexture===!0&&te.getTransfer(y.map.colorSpace)===ue,decodeVideoTextureEmissive:se&&y.emissiveMap.isVideoTexture===!0&&te.getTransfer(y.emissiveMap.colorSpace)===ue,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===hi,flipSided:y.side===ei,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:At&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&y.extensions.multiDraw===!0||Mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function x(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)T.push(L),T.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(g(T,y),m(T,y),T.push(s.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function g(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function m(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let T=d[y.type],L;if(T){let R=en[T];L=cl.clone(R.uniforms)}else L=y.uniforms;return L}function M(y,T){let L=h.get(T);return L!==void 0?++L.usedTimes:(L=new gv(s,T,y,n),l.push(L),h.set(T,L)),L}function _(y){if(--y.usedTimes===0){let T=l.indexOf(y);l[T]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function b(y){o.remove(y)}function w(){o.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:_,releaseShaderCache:b,programs:l,dispose:w}}function _v(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Mv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Gd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Wd(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,f,x,g,m){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:p,material:f,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},s[t]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=f,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=g,v.group=m),t++,v}function c(d,p,f,x,g,m,v){v.reversedDepth===!0&&(g=-g);let M=o(d,p,f,x,g,m);f.transmission>0?i.push(M):f.transparent===!0?n.push(M):e.push(M)}function l(d,p,f,x,g,m){let v=o(d,p,f,x,g,m);f.transmission>0?i.unshift(v):f.transparent===!0?n.unshift(v):e.unshift(v)}function h(d,p){e.length>1&&e.sort(d||Mv),i.length>1&&i.sort(p||Gd),n.length>1&&n.sort(p||Gd)}function u(){for(let d=t,p=s.length;d<p;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:c,unshift:l,finish:u,sort:h}}function bv(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Wd,s.set(i,[a])):n>=r.length?(a=new Wd,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Sv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new zt};break;case"SpotLight":e={position:new U,direction:new U,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function wv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Tv=0;function Ev(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Av(s){let t=new Sv,e=wv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let n=new U,r=new de,a=new de;function o(l){let h=0,u=0,d=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let p=0,f=0,x=0,g=0,m=0,v=0,M=0,_=0,b=0,w=0,y=0,T=0,L=0,R=0;l.sort(Ev);for(let F=0,k=l.length;F<k;F++){let C=l[F],z=C.color,V=C.intensity,G=C.distance,Z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Nn?Z=C.shadow.map.texture:Z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=z.r*V,u+=z.g*V,d+=z.b*V;else if(C.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(C.sh.coefficients[H],V);R++}else if(C.isSunLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,tt=e.get(C);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[f]=tt,i.sunShadowMap[f]=Z;let ct=q.getViewportCount();for(let It=0;It<ct;It++)i.sunShadowMatrix[x+It]=q.getMatrix(It),i.sunShadowCascade[x+It]=q._cascadeData[It];x+=ct,f++}i.sun[p]=H,p++}else if(C.isDirectionalLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,tt=e.get(C);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,i.directionalShadow[g]=tt,i.directionalShadowMap[g]=Z,i.directionalShadowMatrix[g]=C.shadow.matrix,b++}i.directional[g]=H,g++}else if(C.isSpotLight){let H=t.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(z).multiplyScalar(V),H.distance=G,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,i.spot[v]=H;let q=C.shadow;if(C.map&&(i.spotLightMap[T]=C.map,T++,q.updateMatrices(C),C.castShadow&&L++),i.spotLightMatrix[v]=q.matrix,C.castShadow){let tt=e.get(C);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,i.spotShadow[v]=tt,i.spotShadowMap[v]=Z,y++}v++}else if(C.isRectAreaLight){let H=t.get(C);H.color.copy(z).multiplyScalar(V),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),i.rectArea[M]=H,M++}else if(C.isPointLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let q=C.shadow,tt=e.get(C);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,tt.shadowCameraNear=q.camera.near,tt.shadowCameraFar=q.camera.far,i.pointShadow[m]=tt,i.pointShadowMap[m]=Z,i.pointShadowMatrix[m]=C.shadow.matrix,w++}i.point[m]=H,m++}else if(C.isHemisphereLight){let H=t.get(C);H.skyColor.copy(C.color).multiplyScalar(V),H.groundColor.copy(C.groundColor).multiplyScalar(V),i.hemi[_]=H,_++}}M>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let N=i.hash;(N.sunLength!==p||N.directionalLength!==g||N.pointLength!==m||N.spotLength!==v||N.rectAreaLength!==M||N.hemiLength!==_||N.numSunShadows!==f||N.numDirectionalShadows!==b||N.numPointShadows!==w||N.numSpotShadows!==y||N.numSpotMaps!==T||N.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=g,i.spot.length=v,i.rectArea.length=M,i.point.length=m,i.hemi.length=_,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+T-L,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,N.sunLength=p,N.directionalLength=g,N.pointLength=m,N.spotLength=v,N.rectAreaLength=M,N.hemiLength=_,N.numSunShadows=f,N.numDirectionalShadows=b,N.numPointShadows=w,N.numSpotShadows=y,N.numSpotMaps=T,N.numLightProbes=R,i.version=Tv++)}function c(l,h){let u=0,d=0,p=0,f=0,x=0,g=0,m=h.matrixWorldInverse;for(let v=0,M=l.length;v<M;v++){let _=l[v];if(_.isSunLight){let b=i.sun[u];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),u++}else if(_.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(m),d++}else if(_.isSpotLight){let b=i.spot[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let b=i.point[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let b=i.hemi[g];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function Xd(s){let t=new Av(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function c(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Rv(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Xd(s),t.set(n,[o])):r>=a.length?(o=new Xd(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lv=`uniform sampler2D shadow_pass;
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
}`,Pv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Iv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],qd=new de,jr=new U,dh=new U;function Dv(s,t,e){let i=new Rn,n=new $t,r=new $t,a=new ve,o=new ao,c=new oo,l={},h=e.maxTextureSize,u={[In]:ei,[ei]:In,[hi]:hi},d=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:Cv,fragmentShader:Lv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new he;f.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Bt(f,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qn;let m=this.type;this.render=function(w,y,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Ou&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qn);let L=s.getRenderTarget(),R=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),F=s.state;F.setBlending(ts),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=m!==this.type;k&&y.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(z=>z.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,z=w.length;C<z;C++){let V=w[C],G=V.shadow;if(G===void 0){kt("WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let Z=G.getFrameExtents();n.multiply(Z),r.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/Z.x),n.x=r.x*Z.x,G.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/Z.y),n.y=r.y*Z.y,G.mapSize.y=r.y));let H=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=H,G.map===null||k===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Bs){if(V.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new mi(n.x,n.y,{format:Nn,type:Gi,minFilter:xe,magFilter:xe,generateMipmaps:!1}),G.map.texture.name=V.name+".shadowMap",G.map.depthTexture=new mn(n.x,n.y,Ci),G.map.depthTexture.name=V.name+".shadowMapDepth",G.map.depthTexture.format=hn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ye,G.map.depthTexture.magFilter=Ye}else V.isPointLight?(G.map=new ta(n.x),G.map.depthTexture=new Er(n.x,Vi)):(G.map=new mi(n.x,n.y),G.map.depthTexture=new mn(n.x,n.y,Vi)),G.map.depthTexture.name=V.name+".shadowMap",G.map.depthTexture.format=hn,this.type===Qn?(G.map.depthTexture.compareFunction=H?Jc:Kc,G.map.depthTexture.minFilter=xe,G.map.depthTexture.magFilter=xe):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ye,G.map.depthTexture.magFilter=Ye);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);let q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();V.isPointLight!==!0&&G.updateMatrices(V,T);let tt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:T.layers;for(let ct=0;ct<q;ct++){let It=G.getCamera(ct);if(V.isPointLight){let W=G.camera,D=G.matrix,vt=V.distance||W.far;vt!==W.far&&(W.far=vt,W.updateProjectionMatrix()),jr.setFromMatrixPosition(V.matrixWorld),W.position.copy(jr),dh.copy(W.position),dh.add(Pv[ct]),W.up.copy(Iv[ct]),W.lookAt(dh),W.updateMatrixWorld(),D.makeTranslation(-jr.x,-jr.y,-jr.z),qd.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),G._frustum.setFromProjectionMatrix(qd,W.coordinateSystem,W.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,ct),s.clear();else{ct===0&&(s.setRenderTarget(G.map),s.clear());let W=G.getViewport(ct);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),F.viewport(a)}i=G.getFrustum(ct),_(y,T,It,V,tt,this.type)}G.isPointLightShadow!==!0&&this.type===Bs&&v(G,T),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(L,R,N)};function v(w,y){let T=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new mi(n.x,n.y,{format:Nn,type:Gi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(y,null,T,d,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(y,null,T,p,x,null)}function M(w,y,T,L){let R=null,N=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)R=N;else if(R=T.isPointLight===!0?c:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let F=R.uuid,k=y.uuid,C=l[F];C===void 0&&(C={},l[F]=C);let z=C[k];z===void 0&&(z=R.clone(),C[k]=z,y.addEventListener("dispose",b)),R=z}if(R.visible=y.visible,R.wireframe=y.wireframe,L===Bs?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:u[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=s.properties.get(R);F.light=T}return R}function _(w,y,T,L,R,N){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===Bs)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let C=t.update(w),z=w.material;if(Array.isArray(z)){let V=C.groups;for(let G=0,Z=V.length;G<Z;G++){let H=V[G],q=z[H.materialIndex];if(q&&q.visible){let tt=M(w,q,L,N);w.onBeforeShadow(s,w,y,T,C,tt,H),s.renderBufferDirect(T,null,C,tt,w,H),w.onAfterShadow(s,w,y,T,C,tt,H)}}}else if(z.visible){let V=M(w,z,L,N);w.onBeforeShadow(s,w,y,T,C,V,null),s.renderBufferDirect(T,null,C,V,w,null),w.onAfterShadow(s,w,y,T,C,V,null)}}let k=w.children;for(let C=0,z=k.length;C<z;C++)_(k[C],y,T,L,R,N)}function b(w){w.target.removeEventListener("dispose",b);for(let T in l){let L=l[T],R=w.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function Nv(s,t){function e(){let I=!1,nt=new ve,P=null,J=new ve(0,0,0,0);return{setMask:function(rt){P!==rt&&!I&&(s.colorMask(rt,rt,rt,rt),P=rt)},setLocked:function(rt){I=rt},setClear:function(rt,j,ht,At,at){at===!0&&(rt*=At,j*=At,ht*=At),nt.set(rt,j,ht,At),J.equals(nt)===!1&&(s.clearColor(rt,j,ht,At),J.copy(nt))},reset:function(){I=!1,P=null,J.set(-1,0,0,0)}}}function i(){let I=!1,nt=!1,P=null,J=null,rt=null;return{setReversed:function(j){if(nt!==j){let ht=t.get("EXT_clip_control");j?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT),nt=j;let At=rt;rt=null,this.setClear(At)}},getReversed:function(){return nt},setTest:function(j){j?lt(s.DEPTH_TEST):et(s.DEPTH_TEST)},setMask:function(j){P!==j&&!I&&(s.depthMask(j),P=j)},setFunc:function(j){if(nt&&(j=xd[j]),J!==j){switch(j){case Ga:s.depthFunc(s.NEVER);break;case Wa:s.depthFunc(s.ALWAYS);break;case Xa:s.depthFunc(s.LESS);break;case As:s.depthFunc(s.LEQUAL);break;case qa:s.depthFunc(s.EQUAL);break;case $a:s.depthFunc(s.GEQUAL);break;case Ya:s.depthFunc(s.GREATER);break;case Za:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=j}},setLocked:function(j){I=j},setClear:function(j){rt!==j&&(rt=j,nt&&(j=1-j),s.clearDepth(j))},reset:function(){I=!1,P=null,J=null,rt=null,nt=!1}}}function n(){let I=!1,nt=null,P=null,J=null,rt=null,j=null,ht=null,At=null,at=null;return{setTest:function(bt){I||(bt?lt(s.STENCIL_TEST):et(s.STENCIL_TEST))},setMask:function(bt){nt!==bt&&!I&&(s.stencilMask(bt),nt=bt)},setFunc:function(bt,Ot,gt){(P!==bt||J!==Ot||rt!==gt)&&(s.stencilFunc(bt,Ot,gt),P=bt,J=Ot,rt=gt)},setOp:function(bt,Ot,gt){(j!==bt||ht!==Ot||At!==gt)&&(s.stencilOp(bt,Ot,gt),j=bt,ht=Ot,At=gt)},setLocked:function(bt){I=bt},setClear:function(bt){at!==bt&&(s.clearStencil(bt),at=bt)},reset:function(){I=!1,nt=null,P=null,J=null,rt=null,j=null,ht=null,At=null,at=null}}}let r=new e,a=new i,o=new n,c={},l=new WeakMap,h={},u={},d={},p=new WeakMap,f=[],x=null,g=!1,m=null,v=null,M=null,_=null,b=null,w=null,y=null,T=new zt(0,0,0),L=0,R=!1,N=null,F=null,k=null,C=null,z=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Z=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=Z>=2);let q=null,tt={},ct=s.getParameter(s.SCISSOR_BOX),It=s.getParameter(s.VIEWPORT),W=new ve().fromArray(ct),D=new ve().fromArray(It);function vt(I,nt,P,J){let rt=new Uint8Array(4),j=s.createTexture();s.bindTexture(I,j),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ht=0;ht<P;ht++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(nt,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,rt):s.texImage2D(nt+ht,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,rt);return j}let Et={};Et[s.TEXTURE_2D]=vt(s.TEXTURE_2D,s.TEXTURE_2D,1),Et[s.TEXTURE_CUBE_MAP]=vt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[s.TEXTURE_2D_ARRAY]=vt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Et[s.TEXTURE_3D]=vt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(s.DEPTH_TEST),a.setFunc(As),Xe(!1),_e(Lc),lt(s.CULL_FACE),Ee(ts);function lt(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function et(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function Mt(I,nt){return d[I]!==nt?(s.bindFramebuffer(I,nt),d[I]=nt,I===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=nt),I===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=nt),!0):!1}function Rt(I,nt){let P=f,J=!1;if(I){P=p.get(nt),P===void 0&&(P=[],p.set(nt,P));let rt=I.textures;if(P.length!==rt.length||P[0]!==s.COLOR_ATTACHMENT0){for(let j=0,ht=rt.length;j<ht;j++)P[j]=s.COLOR_ATTACHMENT0+j;P.length=rt.length,J=!0}}else P[0]!==s.BACK&&(P[0]=s.BACK,J=!0);J&&s.drawBuffers(P)}function Ut(I){return x!==I?(s.useProgram(I),x=I,!0):!1}let Jt={[es]:s.FUNC_ADD,[ku]:s.FUNC_SUBTRACT,[zu]:s.FUNC_REVERSE_SUBTRACT};Jt[Hu]=s.MIN,Jt[Vu]=s.MAX;let Vt={[Gu]:s.ZERO,[Wu]:s.ONE,[Xu]:s.SRC_COLOR,[Nc]:s.SRC_ALPHA,[Ju]:s.SRC_ALPHA_SATURATE,[Zu]:s.DST_COLOR,[$u]:s.DST_ALPHA,[qu]:s.ONE_MINUS_SRC_COLOR,[Fc]:s.ONE_MINUS_SRC_ALPHA,[Ku]:s.ONE_MINUS_DST_COLOR,[Yu]:s.ONE_MINUS_DST_ALPHA,[ju]:s.CONSTANT_COLOR,[Qu]:s.ONE_MINUS_CONSTANT_COLOR,[td]:s.CONSTANT_ALPHA,[ed]:s.ONE_MINUS_CONSTANT_ALPHA};function Ee(I,nt,P,J,rt,j,ht,At,at,bt){if(I===ts){g===!0&&(et(s.BLEND),g=!1);return}if(g===!1&&(lt(s.BLEND),g=!0),I!==Bu){if(I!==m||bt!==R){if((v!==es||b!==es)&&(s.blendEquation(s.FUNC_ADD),v=es,b=es),bt)switch(I){case ks:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pc:s.blendFunc(s.ONE,s.ONE);break;case Ic:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Dc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Wt("WebGLState: Invalid blending: ",I);break}else switch(I){case ks:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ic:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dc:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",I);break}M=null,_=null,w=null,y=null,T.set(0,0,0),L=0,m=I,R=bt}return}rt=rt||nt,j=j||P,ht=ht||J,(nt!==v||rt!==b)&&(s.blendEquationSeparate(Jt[nt],Jt[rt]),v=nt,b=rt),(P!==M||J!==_||j!==w||ht!==y)&&(s.blendFuncSeparate(Vt[P],Vt[J],Vt[j],Vt[ht]),M=P,_=J,w=j,y=ht),(At.equals(T)===!1||at!==L)&&(s.blendColor(At.r,At.g,At.b,at),T.copy(At),L=at),m=I,R=!1}function fe(I,nt){I.side===hi?et(s.CULL_FACE):lt(s.CULL_FACE);let P=I.side===ei;nt&&(P=!P),Xe(P),I.blending===ks&&I.transparent===!1?Ee(ts):Ee(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let J=I.stencilWrite;o.setTest(J),J&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),se(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):et(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(I){N!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),N=I)}function _e(I){I!==Fu?(lt(s.CULL_FACE),I!==F&&(I===Lc?s.cullFace(s.BACK):I===Uu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):et(s.CULL_FACE),F=I}function pe(I){I!==k&&(G&&s.lineWidth(I),k=I)}function se(I,nt,P){I?(lt(s.POLYGON_OFFSET_FILL),(C!==nt||z!==P)&&(C=nt,z=P,a.getReversed()&&(nt=-nt,P=-P),s.polygonOffset(nt,P))):et(s.POLYGON_OFFSET_FILL)}function Ne(I){I?lt(s.SCISSOR_TEST):et(s.SCISSOR_TEST)}function ii(I){I===void 0&&(I=s.TEXTURE0+V-1),q!==I&&(s.activeTexture(I),q=I)}function ni(I,nt,P){P===void 0&&(q===null?P=s.TEXTURE0+V-1:P=q);let J=tt[P];J===void 0&&(J={type:void 0,texture:void 0},tt[P]=J),(J.type!==I||J.texture!==nt)&&(q!==P&&(s.activeTexture(P),q=P),s.bindTexture(I,nt||Et[I]),J.type=I,J.texture=nt)}function B(){let I=tt[q];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Fe(){try{s.compressedTexImage2D(...arguments)}catch(I){Wt("WebGLState:",I)}}function re(){try{s.compressedTexImage3D(...arguments)}catch(I){Wt("WebGLState:",I)}}function ae(){try{s.texSubImage2D(...arguments)}catch(I){Wt("WebGLState:",I)}}function mt(){try{s.texSubImage3D(...arguments)}catch(I){Wt("WebGLState:",I)}}function me(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Wt("WebGLState:",I)}}function Nt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Wt("WebGLState:",I)}}function Dt(){try{s.texStorage2D(...arguments)}catch(I){Wt("WebGLState:",I)}}function A(){try{s.texStorage3D(...arguments)}catch(I){Wt("WebGLState:",I)}}function S(){try{s.texImage2D(...arguments)}catch(I){Wt("WebGLState:",I)}}function X(){try{s.texImage3D(...arguments)}catch(I){Wt("WebGLState:",I)}}function ut(I){return u[I]!==void 0?u[I]:s.getParameter(I)}function st(I,nt){u[I]!==nt&&(s.pixelStorei(I,nt),u[I]=nt)}function dt(I){W.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),W.copy(I))}function xt(I){D.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),D.copy(I))}function Q(I,nt){let P=l.get(nt);P===void 0&&(P=new WeakMap,l.set(nt,P));let J=P.get(I);J===void 0&&(J=s.getUniformBlockIndex(nt,I.name),s.uniformBlockBinding(nt,J,J),P.set(I,J))}function it(I,nt,P){let rt=l.get(nt).get(I);c[rt]!==P&&(s.bindBufferBase(s.UNIFORM_BUFFER,rt,P),c[rt]=P)}function pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,tt={},d={},c={},p=new WeakMap,f=[],x=null,g=!1,m=null,v=null,M=null,_=null,b=null,w=null,y=null,T=new zt(0,0,0),L=0,R=!1,N=null,F=null,k=null,C=null,z=null,W.set(0,0,s.canvas.width,s.canvas.height),D.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:et,bindFramebuffer:Mt,drawBuffers:Rt,useProgram:Ut,setBlending:Ee,setMaterial:fe,setFlipSided:Xe,setCullFace:_e,setLineWidth:pe,setPolygonOffset:se,setScissorTest:Ne,activeTexture:ii,bindTexture:ni,unbindTexture:B,compressedTexImage2D:Fe,compressedTexImage3D:re,texImage2D:S,texImage3D:X,pixelStorei:st,getParameter:ut,updateUBOMapping:Q,uniformBlockBinding:it,texStorage2D:Dt,texStorage3D:A,texSubImage2D:ae,texSubImage3D:mt,compressedTexSubImage2D:me,compressedTexSubImage3D:Nt,scissor:dt,viewport:xt,reset:pt}}function Fv(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $t,h=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,x=new FinalizationRegistry(A=>f.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,S){return g?new OffscreenCanvas(A,S):Cs("canvas")}function v(A,S,X){let ut=1,st=Dt(A);if((st.width>X||st.height>X)&&(ut=X/Math.max(st.width,st.height)),ut<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let dt=Math.floor(ut*st.width),xt=Math.floor(ut*st.height);d===void 0&&(d=m(dt,xt));let Q=S?m(dt,xt):d;return Q.width=dt,Q.height=xt,Q.getContext("2d").drawImage(A,0,0,dt,xt),kt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+dt+"x"+xt+")."),Q}else return"data"in A&&kt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),A;return A}function M(A){return A.generateMipmaps}function _(A){s.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(A,S,X,ut,st,dt=!1){if(A!==null){if(s[A]!==void 0)return s[A];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let xt;ut&&(xt=t.get("EXT_texture_norm16"),xt||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=S;if(S===s.RED&&(X===s.FLOAT&&(Q=s.R32F),X===s.HALF_FLOAT&&(Q=s.R16F),X===s.UNSIGNED_BYTE&&(Q=s.R8),X===s.UNSIGNED_SHORT&&xt&&(Q=xt.R16_EXT),X===s.SHORT&&xt&&(Q=xt.R16_SNORM_EXT)),S===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.R8UI),X===s.UNSIGNED_SHORT&&(Q=s.R16UI),X===s.UNSIGNED_INT&&(Q=s.R32UI),X===s.BYTE&&(Q=s.R8I),X===s.SHORT&&(Q=s.R16I),X===s.INT&&(Q=s.R32I)),S===s.RG&&(X===s.FLOAT&&(Q=s.RG32F),X===s.HALF_FLOAT&&(Q=s.RG16F),X===s.UNSIGNED_BYTE&&(Q=s.RG8),X===s.UNSIGNED_SHORT&&xt&&(Q=xt.RG16_EXT),X===s.SHORT&&xt&&(Q=xt.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RG8UI),X===s.UNSIGNED_SHORT&&(Q=s.RG16UI),X===s.UNSIGNED_INT&&(Q=s.RG32UI),X===s.BYTE&&(Q=s.RG8I),X===s.SHORT&&(Q=s.RG16I),X===s.INT&&(Q=s.RG32I)),S===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),X===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),X===s.UNSIGNED_INT&&(Q=s.RGB32UI),X===s.BYTE&&(Q=s.RGB8I),X===s.SHORT&&(Q=s.RGB16I),X===s.INT&&(Q=s.RGB32I)),S===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),X===s.UNSIGNED_INT&&(Q=s.RGBA32UI),X===s.BYTE&&(Q=s.RGBA8I),X===s.SHORT&&(Q=s.RGBA16I),X===s.INT&&(Q=s.RGBA32I)),S===s.RGB&&(X===s.UNSIGNED_SHORT&&xt&&(Q=xt.RGB16_EXT),X===s.SHORT&&xt&&(Q=xt.RGB16_SNORM_EXT),X===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),S===s.RGBA){let it=dt?gr:te.getTransfer(st);X===s.FLOAT&&(Q=s.RGBA32F),X===s.HALF_FLOAT&&(Q=s.RGBA16F),X===s.UNSIGNED_BYTE&&(Q=it===ue?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT&&xt&&(Q=xt.RGBA16_EXT),X===s.SHORT&&xt&&(Q=xt.RGBA16_SNORM_EXT),X===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(A,S){let X;return A?S===null||S===Vi||S===ns?X=s.DEPTH24_STENCIL8:S===Ci?X=s.DEPTH32F_STENCIL8:S===Hs&&(X=s.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Vi||S===ns?X=s.DEPTH_COMPONENT24:S===Ci?X=s.DEPTH_COMPONENT32F:S===Hs&&(X=s.DEPTH_COMPONENT16),X}function T(A,S){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ye&&A.minFilter!==xe?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function L(A){let S=new WeakRef(A);i.get(A).__ref=S,f.add(S),x.register(A,S,S)}function R(A){let S=i.get(A).__ref;S!==void 0&&(f.delete(S),x.unregister(S))}function N(A){k(A.target)}function F(A){C(A.target)}function k(A){A.removeEventListener("dispose",N),R(A),V(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function C(A){A.removeEventListener("dispose",F),R(A),Z(A)}function z(){for(let A of f){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?C(S):k(S))}f.clear(),u.clear()}function V(A){let S=i.get(A);if(S.__webglInit===void 0)return;let X=A.source,ut=p.get(X);if(ut){let st=ut[S.__cacheKey];st.usedTimes--,st.usedTimes===0&&G(A),Object.keys(ut).length===0&&p.delete(X)}i.remove(A)}function G(A){let S=i.get(A);s.deleteTexture(S.__webglTexture);let X=A.source,ut=p.get(X);delete ut[S.__cacheKey],a.memory.textures--}function Z(A){let S=i.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let X=A.depthTexture;if(X&&X.renderTarget===A&&k(X),A.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(S.__webglFramebuffer[st]))for(let dt=0;dt<S.__webglFramebuffer[st].length;dt++)s.deleteFramebuffer(S.__webglFramebuffer[st][dt]);else s.deleteFramebuffer(S.__webglFramebuffer[st]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[st])}else{if(Array.isArray(S.__webglFramebuffer))for(let st=0;st<S.__webglFramebuffer.length;st++)s.deleteFramebuffer(S.__webglFramebuffer[st]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let st=0;st<S.__webglColorRenderbuffer.length;st++)S.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[st]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ut=A.textures;for(let st=0,dt=ut.length;st<dt;st++){let xt=i.get(ut[st]);xt.__webglTexture&&(s.deleteTexture(xt.__webglTexture),a.memory.textures--),i.remove(ut[st])}i.remove(A)}let H=0;function q(){H=0}function tt(){return H}function ct(A){H=A}function It(){let A=H;return A>=n.maxTextures&&kt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),H+=1,A}function W(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function D(A,S){let X=i.get(A);if(A.isVideoTexture&&me(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&X.__version!==A.version){let ut=A.image;if(ut===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(X,A,S);return}}else A.isExternalTexture&&(X.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+S)}function vt(A,S){let X=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){fe(X,A,S);return}else A.isExternalTexture&&(X.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+S)}function Et(A,S){let X=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){fe(X,A,S);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+S)}function lt(A,S){let X=i.get(A);if(A.version>0&&X.__version!==A.version){Xe(X,A,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+S)}let et={[En]:s.REPEAT,[pi]:s.CLAMP_TO_EDGE,[Ka]:s.MIRRORED_REPEAT},Mt={[Ye]:s.NEAREST,[sd]:s.NEAREST_MIPMAP_NEAREST,[Wr]:s.NEAREST_MIPMAP_LINEAR,[xe]:s.LINEAR,[wo]:s.LINEAR_MIPMAP_NEAREST,[Ze]:s.LINEAR_MIPMAP_LINEAR},Rt={[ld]:s.NEVER,[jc]:s.ALWAYS,[cd]:s.LESS,[Kc]:s.LEQUAL,[hd]:s.EQUAL,[Jc]:s.GEQUAL,[ud]:s.GREATER,[dd]:s.NOTEQUAL};function Ut(A,S){if(S.type===Ci&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===xe||S.magFilter===wo||S.magFilter===Wr||S.magFilter===Ze||S.minFilter===xe||S.minFilter===wo||S.minFilter===Wr||S.minFilter===Ze)&&kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,et[S.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,et[S.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,et[S.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Mt[S.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Mt[S.minFilter]),S.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Rt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ye||S.minFilter!==Wr&&S.minFilter!==Ze||S.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Jt(A,S){let X=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",N),L(S));let ut=S.source,st=p.get(ut);st===void 0&&(st={},p.set(ut,st));let dt=W(S);if(dt!==A.__cacheKey){st[dt]===void 0&&(st[dt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),st[dt].usedTimes++;let xt=st[A.__cacheKey];xt!==void 0&&(st[A.__cacheKey].usedTimes--,xt.usedTimes===0&&G(S)),A.__cacheKey=dt,A.__webglTexture=st[dt].texture}return X}function Vt(A,S,X){return Math.floor(Math.floor(A/X)/S)}function Ee(A,S,X,ut){let dt=A.updateRanges;if(dt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,X,ut,S.data);else{dt.sort((I,nt)=>I.start-nt.start);let xt=0;for(let I=1;I<dt.length;I++){let nt=dt[xt],P=dt[I],J=nt.start+nt.count,rt=Vt(P.start,S.width,4),j=Vt(nt.start,S.width,4);P.start<=J+1&&rt===j&&Vt(P.start+P.count-1,S.width,4)===rt?nt.count=Math.max(nt.count,P.start+P.count-nt.start):(++xt,dt[xt]=P)}dt.length=xt+1;let Q=e.getParameter(s.UNPACK_ROW_LENGTH),it=e.getParameter(s.UNPACK_SKIP_PIXELS),pt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let I=0,nt=dt.length;I<nt;I++){let P=dt[I],J=Math.floor(P.start/4),rt=Math.ceil(P.count/4),j=J%S.width,ht=Math.floor(J/S.width),At=rt,at=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,j),e.pixelStorei(s.UNPACK_SKIP_ROWS,ht),e.texSubImage2D(s.TEXTURE_2D,0,j,ht,At,at,X,ut,S.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,it),e.pixelStorei(s.UNPACK_SKIP_ROWS,pt)}}function fe(A,S,X){let ut=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ut=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ut=s.TEXTURE_3D);let st=Jt(A,S),dt=S.source;e.bindTexture(ut,A.__webglTexture,s.TEXTURE0+X);let xt=i.get(dt);if(dt.version!==xt.__version||st===!0){if(e.activeTexture(s.TEXTURE0+X),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let at=te.getPrimaries(te.workingColorSpace),bt=S.colorSpace===xn?null:te.getPrimaries(S.colorSpace),Ot=S.colorSpace===xn||at===bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let it=v(S.image,!1,n.maxTextureSize);it=Nt(S,it);let pt=r.convert(S.format,S.colorSpace),I=r.convert(S.type),nt=w(S.internalFormat,pt,I,S.normalized,S.colorSpace,S.isVideoTexture);Ut(ut,S);let P,J=S.mipmaps,rt=S.isVideoTexture!==!0,j=xt.__version===void 0||st===!0,ht=dt.dataReady,At=T(S,it);if(S.isDepthTexture)nt=y(S.format===gn,S.type),j&&(rt?e.texStorage2D(s.TEXTURE_2D,1,nt,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,nt,it.width,it.height,0,pt,I,null));else if(S.isDataTexture)if(J.length>0){rt&&j&&e.texStorage2D(s.TEXTURE_2D,At,nt,J[0].width,J[0].height);for(let at=0,bt=J.length;at<bt;at++)P=J[at],rt?ht&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,P.width,P.height,pt,I,P.data):e.texImage2D(s.TEXTURE_2D,at,nt,P.width,P.height,0,pt,I,P.data);S.generateMipmaps=!1}else rt?(j&&e.texStorage2D(s.TEXTURE_2D,At,nt,it.width,it.height),ht&&Ee(S,it,pt,I)):e.texImage2D(s.TEXTURE_2D,0,nt,it.width,it.height,0,pt,I,it.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){rt&&j&&e.texStorage3D(s.TEXTURE_2D_ARRAY,At,nt,J[0].width,J[0].height,it.depth);for(let at=0,bt=J.length;at<bt;at++)if(P=J[at],S.format!==ze)if(pt!==null)if(rt){if(ht)if(S.layerUpdates.size>0){let Ot=rh(P.width,P.height,S.format,S.type);for(let gt of S.layerUpdates){let ee=P.data.subarray(gt*Ot/P.data.BYTES_PER_ELEMENT,(gt+1)*Ot/P.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,gt,P.width,P.height,1,pt,ee)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,P.width,P.height,it.depth,pt,P.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,nt,P.width,P.height,it.depth,0,P.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?ht&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,P.width,P.height,it.depth,pt,I,P.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,nt,P.width,P.height,it.depth,0,pt,I,P.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{rt&&j&&e.texStorage2D(s.TEXTURE_2D,At,nt,J[0].width,J[0].height);for(let at=0,bt=J.length;at<bt;at++)P=J[at],S.format!==ze?pt!==null?rt?ht&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,P.width,P.height,pt,P.data):e.compressedTexImage2D(s.TEXTURE_2D,at,nt,P.width,P.height,0,P.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?ht&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,P.width,P.height,pt,I,P.data):e.texImage2D(s.TEXTURE_2D,at,nt,P.width,P.height,0,pt,I,P.data)}else if(S.isDataArrayTexture)if(rt){if(j&&e.texStorage3D(s.TEXTURE_2D_ARRAY,At,nt,it.width,it.height,it.depth),ht)if(S.layerUpdates.size>0){let at=rh(it.width,it.height,S.format,S.type);for(let bt of S.layerUpdates){let Ot=it.data.subarray(bt*at/it.data.BYTES_PER_ELEMENT,(bt+1)*at/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,bt,it.width,it.height,1,pt,I,Ot)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,pt,I,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,nt,it.width,it.height,it.depth,0,pt,I,it.data);else if(S.isData3DTexture)rt?(j&&e.texStorage3D(s.TEXTURE_3D,At,nt,it.width,it.height,it.depth),ht&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,pt,I,it.data)):e.texImage3D(s.TEXTURE_3D,0,nt,it.width,it.height,it.depth,0,pt,I,it.data);else if(S.isFramebufferTexture){if(j)if(rt)e.texStorage2D(s.TEXTURE_2D,At,nt,it.width,it.height);else{let at=it.width,bt=it.height;for(let Ot=0;Ot<At;Ot++)e.texImage2D(s.TEXTURE_2D,Ot,nt,at,bt,0,pt,I,null),at>>=1,bt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in s){let at=s.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),it.parentNode!==at){at.appendChild(it),u.add(S),at.onpaint=bt=>{let Ot=bt.changedElements;for(let gt of u)Ot.includes(gt.image)&&(gt.needsUpdate=!0)},at.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,it);else{let Ot=s.RGBA,gt=s.RGBA,ee=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ot,gt,ee,it)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(J.length>0){if(rt&&j){let at=Dt(J[0]);e.texStorage2D(s.TEXTURE_2D,At,nt,at.width,at.height)}for(let at=0,bt=J.length;at<bt;at++)P=J[at],rt?ht&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,pt,I,P):e.texImage2D(s.TEXTURE_2D,at,nt,pt,I,P);S.generateMipmaps=!1}else if(rt){if(j){let at=Dt(it);e.texStorage2D(s.TEXTURE_2D,At,nt,at.width,at.height)}ht&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,pt,I,it)}else e.texImage2D(s.TEXTURE_2D,0,nt,pt,I,it);M(S)&&S.mipmapsAutoUpdate===!0&&_(ut),xt.__version=dt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Xe(A,S,X){if(S.image.length!==6)return;let ut=Jt(A,S),st=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+X);let dt=i.get(st);if(st.version!==dt.__version||ut===!0){e.activeTexture(s.TEXTURE0+X);let xt=te.getPrimaries(te.workingColorSpace),Q=S.colorSpace===xn?null:te.getPrimaries(S.colorSpace),it=S.colorSpace===xn||xt===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let pt=S.isCompressedTexture||S.image[0].isCompressedTexture,I=S.image[0]&&S.image[0].isDataTexture,nt=[];for(let gt=0;gt<6;gt++)!pt&&!I?nt[gt]=v(S.image[gt],!0,n.maxCubemapSize):nt[gt]=I?S.image[gt].image:S.image[gt],nt[gt]=Nt(S,nt[gt]);let P=nt[0],J=r.convert(S.format,S.colorSpace),rt=r.convert(S.type),j=w(S.internalFormat,J,rt,S.normalized,S.colorSpace),ht=S.isVideoTexture!==!0,At=dt.__version===void 0||ut===!0,at=st.dataReady,bt=T(S,P);Ut(s.TEXTURE_CUBE_MAP,S);let Ot;if(S.isDepthTexture){if(j=y(S.format===gn,S.type),At)if(ht)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,j,P.width,P.height);else for(let gt=0;gt<6;gt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,j,P.width,P.height,0,J,rt,null)}else if(pt){ht&&At&&e.texStorage2D(s.TEXTURE_CUBE_MAP,bt,j,P.width,P.height);for(let gt=0;gt<6;gt++){Ot=nt[gt].mipmaps;for(let ee=0;ee<Ot.length;ee++){let Ce=Ot[ee];S.format!==ze?J!==null?ht?at&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ee,0,0,Ce.width,Ce.height,J,Ce.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ee,j,Ce.width,Ce.height,0,Ce.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ee,0,0,Ce.width,Ce.height,J,rt,Ce.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ee,j,Ce.width,Ce.height,0,J,rt,Ce.data)}}}else{if(Ot=S.mipmaps,ht&&At){Ot.length>0&&bt++;let gt=Dt(nt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,bt,j,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(I){ht?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,nt[gt].width,nt[gt].height,J,rt,nt[gt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,j,nt[gt].width,nt[gt].height,0,J,rt,nt[gt].data);for(let ee=0;ee<Ot.length;ee++){let Di=Ot[ee].image[gt].image;ht?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ee+1,0,0,Di.width,Di.height,J,rt,Di.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ee+1,j,Di.width,Di.height,0,J,rt,Di.data)}}else{ht?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,J,rt,nt[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,j,J,rt,nt[gt]);for(let ee=0;ee<Ot.length;ee++){let Ce=Ot[ee];ht?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ee+1,0,0,J,rt,Ce.image[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ee+1,j,J,rt,Ce.image[gt])}}}M(S)&&S.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),dt.__version=st.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function _e(A,S,X,ut,st,dt){let xt=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),it=w(X.internalFormat,xt,Q,X.normalized,X.colorSpace),pt=i.get(S),I=i.get(X);if(I.__renderTarget=S,!pt.__hasExternalTextures){let nt=Math.max(1,S.width>>dt),P=Math.max(1,S.height>>dt);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,dt,it,nt,P,S.depth,0,xt,Q,null):e.texImage2D(st,dt,it,nt,P,0,xt,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),mt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,st,I.__webglTexture,0,ae(S)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ut,st,I.__webglTexture,dt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function pe(A,S,X){if(s.bindRenderbuffer(s.RENDERBUFFER,A),S.depthBuffer){let ut=S.depthTexture,st=ut&&ut.isDepthTexture?ut.type:null,dt=y(S.stencilBuffer,st),xt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;mt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae(S),dt,S.width,S.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,ae(S),dt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,dt,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,A)}else{let ut=S.textures;for(let st=0;st<ut.length;st++){let dt=ut[st],xt=r.convert(dt.format,dt.colorSpace),Q=r.convert(dt.type),it=w(dt.internalFormat,xt,Q,dt.normalized,dt.colorSpace);mt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae(S),it,S.width,S.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,ae(S),it,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,it,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function se(A,S,X){let ut=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=i.get(S.depthTexture);st.__renderTarget=S;let dt=ut?S.depthTexture.image[0]:S.depthTexture.image;(!st.__webglTexture||dt.width!==S.width||dt.height!==S.height)&&(dt.width=S.width,dt.height=S.height,S.depthTexture.needsUpdate=!0),ut?lt(S.depthTexture,0):D(S.depthTexture,0);let xt=st.__webglTexture,Q=ae(S),it=ut?s.TEXTURE_CUBE_MAP_POSITIVE_X+X:s.TEXTURE_2D,pt=S.depthTexture.format===gn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===hn)mt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,it,xt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,pt,it,xt,0);else if(S.depthTexture.format===gn)mt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,it,xt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,pt,it,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ne(A){let S=i.get(A),X=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let ut=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ut){let st=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ut.removeEventListener("dispose",st)};ut.addEventListener("dispose",st),S.__depthDisposeCallback=st}S.__boundDepthTexture=ut}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(X)for(let ut=0;ut<6;ut++)se(S.__webglFramebuffer[ut],A,ut);else A.texture.mipmaps.length>0?se(S.__webglFramebuffer[0],A,0):se(S.__webglFramebuffer,A,0);else if(X){S.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[ut]),S.__webglDepthbuffer[ut]===void 0)S.__webglDepthbuffer[ut]=s.createRenderbuffer(),pe(S.__webglDepthbuffer[ut],A,!1);else{let st=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer[ut];s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,dt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),pe(S.__webglDepthbuffer,A,!1);else{let st=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ii(A,S,X){let ut=i.get(A);S!==void 0&&_e(ut.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Ne(A)}function ni(A){let S=A.texture,X=i.get(A),ut=i.get(S);A.addEventListener("dispose",F),L(A);let st=A.textures,dt=A.isWebGLCubeRenderTarget===!0,xt=st.length>1;if(xt||(ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture()),ut.__version=S.version,a.memory.textures++),dt){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let it=0;it<S.mipmaps.length;it++)X.__webglFramebuffer[Q][it]=s.createFramebuffer()}else X.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(S.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)X.__webglFramebuffer[Q]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(xt)for(let Q=0,it=st.length;Q<it;Q++){let pt=i.get(st[Q]);pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&mt(A)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<st.length;Q++){let it=st[Q];X.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);let pt=r.convert(it.format,it.colorSpace),I=r.convert(it.type),nt=w(it.internalFormat,pt,I,it.normalized,it.colorSpace,A.isXRRenderTarget===!0),P=ae(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,P,nt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),pe(X.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(dt){e.bindTexture(s.TEXTURE_CUBE_MAP,ut.__webglTexture),Ut(s.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0)for(let it=0;it<S.mipmaps.length;it++)_e(X.__webglFramebuffer[Q][it],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,it);else _e(X.__webglFramebuffer[Q],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);M(S)?_(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let Q=0,it=st.length;Q<it;Q++){let pt=st[Q],I=i.get(pt),nt=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(nt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(nt,I.__webglTexture),Ut(nt,pt),_e(X.__webglFramebuffer,A,pt,s.COLOR_ATTACHMENT0+Q,nt,0),M(pt)&&_(nt)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,ut.__webglTexture),Ut(Q,S),S.mipmaps.length>0)for(let it=0;it<S.mipmaps.length;it++)_e(X.__webglFramebuffer[it],A,S,s.COLOR_ATTACHMENT0,Q,it);else _e(X.__webglFramebuffer,A,S,s.COLOR_ATTACHMENT0,Q,0);M(S)?_(Q):S.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Ne(A)}function B(A){let S=A.textures;for(let X=0,ut=S.length;X<ut;X++){let st=S[X];if(M(st)&&st.mipmapsAutoUpdate===!0){let dt=b(A),xt=i.get(st).__webglTexture;e.bindTexture(dt,xt),_(dt),e.unbindTexture()}}}let Fe=[];function re(A){if(A.samples>0){if(mt(A)===!1){let S=A.textures,X=A.width,ut=A.height,st=s.COLOR_BUFFER_BIT,dt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=i.get(A),Q=S.length>1;if(Q)for(let pt=0;pt<S.length;pt++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let pt=0;pt<S.length;pt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);let I=i.get(S[pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,I,0)}s.blitFramebuffer(0,0,X,ut,0,0,X,ut,st,s.NEAREST),c===!0&&(Fe.length=0,Fe.push(s.COLOR_ATTACHMENT0+pt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Fe.push(dt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Fe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let pt=0;pt<S.length;pt++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);let I=i.get(S[pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,I,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let S=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function ae(A){return Math.min(n.maxSamples,A.samples)}function mt(A){let S=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function me(A){let S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Nt(A,S){let X=A.colorSpace,ut=A.format,st=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||X!==mr&&X!==xn&&(te.getTransfer(X)===ue?(ut!==ze||st!==Be)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",X)),S}function Dt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=It,this.resetTextureUnits=q,this.getTextureUnits=tt,this.setTextureUnits=ct,this.setTexture2D=D,this.setTexture2DArray=vt,this.setTexture3D=Et,this.setTextureCube=lt,this.rebindTextures=ii,this.setupRenderTarget=ni,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=mt,this.dispose=z}function Uv(s,t){function e(i,n=xn){let r,a=te.getTransfer(n);if(i===Be)return s.UNSIGNED_BYTE;if(i===Eo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Ao)return s.UNSIGNED_SHORT_5_5_5_1;if(i===qc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===$c)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wc)return s.BYTE;if(i===Xc)return s.SHORT;if(i===Hs)return s.UNSIGNED_SHORT;if(i===To)return s.INT;if(i===Vi)return s.UNSIGNED_INT;if(i===Ci)return s.FLOAT;if(i===Gi)return s.HALF_FLOAT;if(i===Yc)return s.ALPHA;if(i===Zc)return s.RGB;if(i===ze)return s.RGBA;if(i===hn)return s.DEPTH_COMPONENT;if(i===gn)return s.DEPTH_STENCIL;if(i===Dn)return s.RED;if(i===Ro)return s.RED_INTEGER;if(i===Nn)return s.RG;if(i===Co)return s.RG_INTEGER;if(i===Lo)return s.RGBA_INTEGER;if(i===Xr||i===qr||i===$r||i===Yr)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Po||i===Io||i===Do||i===No)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Po)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Do)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===No)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fo||i===Uo||i===Oo||i===Bo||i===ko||i===Zr||i===zo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fo||i===Uo)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Oo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bo)return r.COMPRESSED_R11_EAC;if(i===ko)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Zr)return r.COMPRESSED_RG11_EAC;if(i===zo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ho||i===Vo||i===Go||i===Wo||i===Xo||i===qo||i===$o||i===Yo||i===Zo||i===Ko||i===Jo||i===jo||i===Qo||i===tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ho)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Go)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$o)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ko)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===el||i===il||i===nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===el)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sl||i===rl||i===Kr||i===al)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ns?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bv=`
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

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ar(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new xi({vertexShader:Ov,fragmentShader:Bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Bt(new Hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_h=class extends Zi{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,f=null,x=typeof XRWebGLBinding<"u",g=new yh,m={},v=e.getContextAttributes(),M=null,_=null,b=[],w=[],y=new $t,T=null,L=null,R=new ke;R.viewport=new ve;let N=new ke;N.viewport=new ve;let F=[R,N],k=new _o,C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let D=b[W];return D===void 0&&(D=new Is,b[W]=D),D.getTargetRaySpace()},this.getControllerGrip=function(W){let D=b[W];return D===void 0&&(D=new Is,b[W]=D),D.getGripSpace()},this.getHand=function(W){let D=b[W];return D===void 0&&(D=new Is,b[W]=D),D.getHandSpace()};function V(W){let D=w.indexOf(W.inputSource);if(D===-1)return;let vt=b[D];vt!==void 0&&(vt.update(W.inputSource,W.frame,l||a),vt.dispatchEvent({type:W.type,data:W.inputSource}))}function G(){n.removeEventListener("select",V),n.removeEventListener("selectstart",V),n.removeEventListener("selectend",V),n.removeEventListener("squeeze",V),n.removeEventListener("squeezestart",V),n.removeEventListener("squeezeend",V),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",Z);for(let W=0;W<b.length;W++){let D=w[W];D!==null&&(w[W]=null,b[W].disconnect(D))}C=null,z=null,g.reset();for(let W in m)delete m[W];if(t.setRenderTarget(M),p=null,d=null,u=null,n=null,_=null,It.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(y.width,y.height,!1),L!==null){let W=L.camera;W.fov=L.fov,W.zoom=L.zoom,W.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(W){if(n=W,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",V),n.addEventListener("selectstart",V),n.addEventListener("selectend",V),n.addEventListener("squeeze",V),n.addEventListener("squeezestart",V),n.addEventListener("squeezeend",V),n.addEventListener("end",G),n.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Et=null,lt=null;v.depth&&(lt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=v.stencil?gn:hn,Et=v.stencil?ns:Vi);let et={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(et),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new mi(d.textureWidth,d.textureHeight,{format:ze,type:Be,depthTexture:new mn(d.textureWidth,d.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let vt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,e,vt),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new mi(p.framebufferWidth,p.framebufferHeight,{format:ze,type:Be,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),It.setContext(n),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(W){for(let D=0;D<W.removed.length;D++){let vt=W.removed[D],Et=w.indexOf(vt);Et>=0&&(w[Et]=null,b[Et].disconnect(vt))}for(let D=0;D<W.added.length;D++){let vt=W.added[D],Et=w.indexOf(vt);if(Et===-1){for(let et=0;et<b.length;et++)if(et>=w.length){w.push(vt),Et=et;break}else if(w[et]===null){w[et]=vt,Et=et;break}if(Et===-1)break}let lt=b[Et];lt&&lt.connect(vt)}}function H(W,D){D===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(D.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(n===null)return;let D=W.near,vt=W.far;g.texture!==null&&(g.depthNear>0&&(D=g.depthNear),g.depthFar>0&&(vt=g.depthFar)),k.near=N.near=R.near=D,k.far=N.far=R.far=vt,(C!==k.near||z!==k.far)&&(n.updateRenderState({depthNear:k.near,depthFar:k.far}),C=k.near,z=k.far),k.layers.mask=W.layers.mask|6,R.layers.mask=k.layers.mask&-5,N.layers.mask=k.layers.mask&-3;let Et=W.parent,lt=k.cameras;H(k,Et);for(let et=0;et<lt.length;et++)H(lt[et],Et);k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&W.isPerspectiveCamera&&(L={camera:W,fov:W.fov,zoom:W.zoom}),q(W,k,Et)};function q(W,D,vt){vt===null?W.matrix.copy(D.matrixWorld):(W.matrix.copy(vt.matrixWorld),W.matrix.invert(),W.matrix.multiply(D.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(D.projectionMatrix),W.projectionMatrixInverse.copy(D.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ja*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(W){return m[W]};let tt=null;function ct(W,D){if(h=D.getViewerPose(l||a),f=D,h!==null){let vt=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Et=!1;vt.length!==k.cameras.length&&(k.cameras.length=0,Et=!0);for(let Rt=0;Rt<vt.length;Rt++){let Ut=vt[Rt],Jt=null;if(p!==null)Jt=p.getViewport(Ut);else{let Ee=u.getViewSubImage(d,Ut);Jt=Ee.viewport,Rt===0&&(t.setRenderTargetTextures(_,Ee.colorTexture,Ee.depthStencilTexture),t.setRenderTarget(_))}let Vt=F[Rt];Vt===void 0&&(Vt=new ke,Vt.layers.enable(Rt),Vt.viewport=new ve,F[Rt]=Vt),Vt.matrix.fromArray(Ut.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Ut.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Rt===0&&(k.matrix.copy(Vt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Et===!0&&k.cameras.push(Vt)}let lt=n.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Rt=u.getDepthInformation(vt[0]);Rt&&Rt.isValid&&Rt.texture&&g.init(Rt,n.renderState)}if(lt&&lt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Rt=0;Rt<vt.length;Rt++){let Ut=vt[Rt].camera;if(Ut){let Jt=m[Ut];Jt||(Jt=new Ar,m[Ut]=Jt);let Vt=u.getCameraImage(Ut);Jt.sourceTexture=Vt}}}}for(let vt=0;vt<b.length;vt++){let Et=w[vt],lt=b[vt];Et!==null&&lt!==void 0&&lt.update(Et,D,l||a)}tt&&tt(W,D),D.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:D}),f=null}let It=new $d;It.setAnimationLoop(ct),this.setAnimationLoop=function(W){tt=W},this.dispose=function(){}}},kv=new de,sf=new Xt;sf.set(-1,0,0,0,1,0,0,0,1);function zv(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,ih(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,v,M,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),f(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,v,M):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ei&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ei&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),M=v.envMap,_=v.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(kv.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(sf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ei&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Hv(s,t,e,i){let n={},r={};function a(v,M){let _=M.program;i.uniformBlockBinding(v,_,n[v.id])}function o(v,M){let _=n[v.id];_===void 0&&(f(v),_=c(v),n[v.id]=_,v.addEventListener("dispose",g));let b=M.program;i.updateUBOMapping(v,b);let w=t.render.frame;r[v.id]!==w&&(l(v),r[v.id]=w)}function c(v){let M=s.createBuffer(),_=v.__size,b=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,_,b),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function l(v){let M=n[v.id],_=v.uniforms,b=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let w=0,y=_.length;w<y;w++){let T=_[w];if(Array.isArray(T))for(let L=0,R=T.length;L<R;L++)h(T[L],w,L,b);else h(T,w,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,M,_,b){if(d(v,M,_,b)===!0){let w=v.__offset,y=v.value;if(Array.isArray(y)){let T=0;for(let L=0;L<y.length;L++){let R=y[L],N=x(R,!0);u(R,v.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,v.__data)}}function u(v,M,_){typeof v=="number"||typeof v=="boolean"?M[_]=v:v.isMatrix3?(M[_]=v.elements[0],M[_+1]=v.elements[1],M[_+2]=v.elements[2],M[_+3]=0,M[_+4]=v.elements[3],M[_+5]=v.elements[4],M[_+6]=v.elements[5],M[_+7]=0,M[_+8]=v.elements[6],M[_+9]=v.elements[7],M[_+10]=v.elements[8],M[_+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-_),_):v.toArray(M,_)}function d(v,M,_,b){let w=v.value,y=M+"_"+_;if(Array.isArray(w)){b[y]===void 0&&(b[y]=[]);let T=b[y],L=!1;for(let R=0;R<w.length;R++)p(w[R],T,R)===!0&&(L=!0);return L}return p(w,b,y)}function p(v,M,_){if(M[_]===void 0)return typeof v=="number"||typeof v=="boolean"?M[_]=v:ArrayBuffer.isView(v)?M[_]=v.slice():M[_]=v.clone(),!0;{let b=M[_];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return M[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function f(v){let M=v.uniforms,_=0,b=16;for(let y=0,T=M.length;y<T;y++){let L=Array.isArray(M[y])?M[y]:[M[y]];for(let R=0,N=L.length;R<N;R++){let F=L[R],k=Array.isArray(F.value)?F.value:[F.value],C=Array.isArray(M[y])||Array.isArray(F.value),z=_;for(let G=0,Z=k.length;G<Z;G++){let H=k[G],q=x(H,C),tt=_%b,ct=tt%q.boundary,It=tt+ct;_+=ct,It!==0&&b-It<q.storage&&(_+=b-It),G===0&&(z=_),_+=q.storage}let V=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new V((_-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}let w=_%b;return w>0&&(_+=b-w),v.__size=_,v.__cache={},this}function x(v,M){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(v){let M=v.target;M.removeEventListener("dispose",g),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function m(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:a,update:o,dispose:m}}var Vv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),tn=null;function Gv(){return tn===null&&(tn=new ci(Vv,16,16,Nn,Gi),tn.name="DFG_LUT",tn.minFilter=xe,tn.magFilter=xe,tn.wrapS=pi,tn.wrapT=pi,tn.generateMipmaps=!1,tn.needsUpdate=!0),tn}var dl=class{constructor(t={}){let{canvas:e=pd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Be}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let x=p,g=new Set([Lo,Co,Ro]),m=new Set([Be,Vi,Hs,ns,Eo,Ao]),v=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},b=null,w=null,y=[],T=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,F=null,k=null,C=null,z=null;this._outputColorSpace=je;let V=0,G=0,Z=null,H=-1,q=null,tt=new ve,ct=new ve,It=null,W=new zt(0),D=0,vt=e.width,Et=e.height,lt=1,et=null,Mt=null,Rt=new ve(0,0,vt,Et),Ut=new ve(0,0,vt,Et),Jt=!1,Vt=new Rn,Ee=new io,fe=!1,Xe=!1,_e=new de,pe=new U,se=new ve,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ii=!1;function ni(){return Z===null?lt:1}let B=i;function Fe(E,O){return e.getContext(E,O)}let re,ae,mt,me,Nt,Dt,A,S,X,ut,st,dt,xt,Q,it,pt,I,nt,P,J,rt,j,ht;try{let E={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",gt,!1),B===null){let O="webgl2";if(B=Fe(O,E),B===null)throw Fe(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}At()}catch(E){throw e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Wt("WebGLRenderer: "+E.message),E}function At(){re=new tx(B),re.init(),rt=new Uv(B,re),ae=new Gg(B,re,t,rt),mt=new Nv(B,re),ae.reversedDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),k=B.createFramebuffer(),C=B.createFramebuffer(),z=B.createFramebuffer(),me=new nx(B),Nt=new _v,Dt=new Fv(B,re,mt,Nt,ae,rt,me),A=new Qg(R),S=new rm(B),j=new Hg(B,S),X=new ex(B,S,me,j),ut=new rx(B,X,S,j,me),nt=new sx(B,ae,Dt),it=new Wg(Nt),st=new yv(R,A,re,ae,j,it),dt=new zv(R,Nt),xt=new bv,Q=new Rv(re),I=new zg(R,A,mt,ut,f,c),pt=new Dv(R,ut,ae),ht=new Hv(B,me,ae,mt),P=new Vg(B,re,me),J=new ix(B,re,me),me.programs=st.programs,R.capabilities=ae,R.extensions=re,R.properties=Nt,R.renderLists=xt,R.shadowMap=pt,R.state=mt,R.info=me}x!==Be&&(L=new ox(x,e.width,e.height,o,n,r));let at=new _h(R,B);this.xr=at,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(E){E!==void 0&&(lt=E,this.setSize(vt,Et,!1))},this.getSize=function(E){return E.set(vt,Et)},this.setSize=function(E,O,K=!0){if(at.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=E,Et=O,e.width=Math.floor(E*lt),e.height=Math.floor(O*lt),K===!0&&(e.style.width=E+"px",e.style.height=O+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(vt*lt,Et*lt).floor()},this.setDrawingBufferSize=function(E,O,K){vt=E,Et=O,lt=K,e.width=Math.floor(E*K),e.height=Math.floor(O*K),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(x===Be){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(tt)},this.getViewport=function(E){return E.copy(Rt)},this.setViewport=function(E,O,K,$){E.isVector4?Rt.set(E.x,E.y,E.z,E.w):Rt.set(E,O,K,$),mt.viewport(tt.copy(Rt).multiplyScalar(ni()).round())},this.getScissor=function(E){return E.copy(Ut)},this.setScissor=function(E,O,K,$){E.isVector4?Ut.set(E.x,E.y,E.z,E.w):Ut.set(E,O,K,$),mt.scissor(ct.copy(Ut).multiplyScalar(ni()).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(E){mt.setScissorTest(Jt=E)},this.setOpaqueSort=function(E){et=E},this.setTransparentSort=function(E){Mt=E},this.getClearColor=function(E){return E.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,K=!0){let $=0;if(E){let Y=!1;if(Z!==null){let _t=Z.texture.format;Y=g.has(_t)}if(Y){let _t=Z.texture.type,Ct=m.has(_t),yt=I.getClearColor(),Tt=I.getClearAlpha(),Ft=yt.r,qt=yt.g,jt=yt.b;Ct?(v[0]=Ft,v[1]=qt,v[2]=jt,v[3]=Tt,B.clearBufferuiv(B.COLOR,0,v)):(M[0]=Ft,M[1]=qt,M[2]=jt,M[3]=Tt,B.clearBufferiv(B.COLOR,0,M))}else $|=B.COLOR_BUFFER_BIT}O&&($|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),I.dispose(),xt.dispose(),Q.dispose(),Dt.dispose(),Nt.dispose(),A.dispose(),ut.dispose(),X.dispose(),j.dispose(),ht.dispose(),st.dispose(),at.dispose(),at.removeEventListener("sessionstart",fa),at.removeEventListener("sessionend",Vn),qi.stop()};function bt(E){E.preventDefault(),th("WebGLRenderer: Context Lost."),N=!0}function Ot(){th("WebGLRenderer: Context Restored."),N=!1;let E=me.autoReset,O=pt.enabled,K=pt.autoUpdate,$=pt.needsUpdate,Y=pt.type;At(),me.autoReset=E,pt.enabled=O,pt.autoUpdate=K,pt.needsUpdate=$,pt.type=Y}function gt(E){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ee(E){let O=E.target;O.removeEventListener("dispose",ee),Ce(O)}function Ce(E){Di(E),Nt.remove(E)}function Di(E){let O=Nt.get(E).programs;O!==void 0&&(O.forEach(function(K){st.releaseProgram(K)}),E.isShaderMaterial&&st.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,K,$,Y,_t){O===null&&(O=Ne);let Ct=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,yt=tp(E,O,K,$,Y);mt.setMaterial($,Ct);let Tt=K.index,Ft=1;if($.wireframe===!0){if(Tt=X.getWireframeAttribute(K),Tt===void 0)return;Ft=2}let qt=K.drawRange,jt=K.attributes.position,Lt=qt.start*Ft,Qt=(qt.start+qt.count)*Ft;_t!==null&&(Lt=Math.max(Lt,_t.start*Ft),Qt=Math.min(Qt,(_t.start+_t.count)*Ft)),Tt!==null?(Lt=Math.max(Lt,0),Qt=Math.min(Qt,Tt.count)):jt!=null&&(Lt=Math.max(Lt,0),Qt=Math.min(Qt,jt.count));let Ue=Qt-Lt;if(Ue<0||Ue===1/0)return;j.setup(Y,$,yt,K,Tt);let be,Me=P;if(Tt!==null&&(be=S.get(Tt),Me=J,Me.setIndex(be)),Y.isMesh)$.wireframe===!0?(mt.setLineWidth($.wireframeLinewidth*ni()),Me.setMode(B.LINES)):Me.setMode(B.TRIANGLES);else if(Y.isLine){let si=$.linewidth;si===void 0&&(si=1),mt.setLineWidth(si*ni()),Y.isLineSegments?Me.setMode(B.LINES):Y.isLineLoop?Me.setMode(B.LINE_LOOP):Me.setMode(B.LINE_STRIP)}else Y.isPoints?Me.setMode(B.POINTS):Y.isSprite&&Me.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(re.get("WEBGL_multi_draw"))Me.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let si=Y._multiDrawStarts,Pt=Y._multiDrawCounts,fi=Y._multiDrawCount,ce=Tt?S.get(Tt).bytesPerElement:1,Wn=Nt.get($).currentProgram.getUniforms();for(let ri=0;ri<fi;ri++)Wn.setValue(B,"_gl_DrawID",ri),Me.render(si[ri]/ce,Pt[ri])}else if(Y.isInstancedMesh)Me.renderInstances(Lt,Ue,Y.count);else if(K.isInstancedBufferGeometry){let si=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Pt=Math.min(K.instanceCount,si);Me.renderInstances(Lt,Ue,Pt)}else Me.render(Lt,Ue)};function er(E,O,K,$){F!==null&&E.isNodeMaterial&&F.setObject($,E),fe===!0&&it.setState(E,K,!1),E.transparent===!0&&E.side===hi&&E.forceSinglePass===!1?(E.side=ei,E.needsUpdate=!0,$i(E,O,$),E.side=In,E.needsUpdate=!0,$i(E,O,$),E.side=hi):$i(E,O,$)}this.compile=function(E,O,K=null){K===null&&(K=E),F!==null&&F.renderStart(E,O,K),w=Q.get(K),w.init(O),T.push(w),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),E!==K&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),Xe=this.localClippingEnabled,fe=it.init(this.clippingPlanes,Xe),fe===!0&&it.setGlobalState(this.clippingPlanes,O),F!==null&&pt.render(w.state.shadowsArray,K,O);let $=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let _t=Y.material;if(_t)if(Array.isArray(_t))for(let Ct=0;Ct<_t.length;Ct++){let yt=_t[Ct];er(yt,K,O,Y),$.add(yt)}else er(_t,K,O,Y),$.add(_t)}),w=T.pop(),F!==null&&F.renderEnd(),$},this.compileAsync=function(E,O,K=null){let $=this.compile(E,O,K);return new Promise(Y=>{function _t(){if($.forEach(function(Ct){let Tt=Nt.get(Ct).currentProgram;(Tt===void 0||Tt.isReady())&&$.delete(Ct)}),$.size===0){Y(E);return}setTimeout(_t,10)}re.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Hn=null;function ir(E){Hn&&Hn(E)}function fa(){qi.stop()}function Vn(){qi.start()}let qi=new $d;qi.setAnimationLoop(ir),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(E){Hn=E,at.setAnimationLoop(E),E===null?qi.stop():qi.start()},at.addEventListener("sessionstart",fa),at.addEventListener("sessionend",Vn),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(E,O);let K=at.enabled===!0&&at.isPresenting===!0,$=L!==null&&(Z===null||K)&&L.begin(R,Z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(O),O=at.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,O,Z),w=Q.get(E,T.length),w.init(O),w.state.textureUnits=Dt.getTextureUnits(),T.push(w),_e.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Ee.setFromArrayCamera(O):Vt.setFromProjectionMatrix(_e,Ai,O.reversedDepth),Xe=this.localClippingEnabled,fe=it.init(this.clippingPlanes,Xe),b=xt.get(E,y.length),b.init(),y.push(b),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Ct=R.xr.getDepthSensingMesh();Ct!==null&&vn(Ct,O,-1/0,R.sortObjects)}vn(E,O,0,R.sortObjects),b.finish(),F!==null&&F.updateLights(w.state.lightsArray),R.sortObjects===!0&&b.sort(et,Mt),ii=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ii&&I.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),fe===!0&&it.beginShadows();let Y=w.state.shadowsArray;if(pt.render(Y,E,O),fe===!0&&it.endShadows(),($&&L.hasRenderPass())===!1){let Ct=b.opaque,yt=b.transmissive;if(w.setupLights(),O.isArrayCamera){let Tt=O.cameras;if(yt.length>0)for(let Ft=0,qt=Tt.length;Ft<qt;Ft++){let jt=Tt[Ft];nr(Ct,yt,E,jt)}ii&&I.render(E);for(let Ft=0,qt=Tt.length;Ft<qt;Ft++){let jt=Tt[Ft];Gn(b,E,jt,jt.viewport)}}else yt.length>0&&nr(Ct,yt,E,O),ii&&I.render(E),Gn(b,E,O)}Z!==null&&G===0&&(Dt.updateMultisampleRenderTarget(Z),Dt.updateRenderTargetMipmap(Z)),$&&L.end(R),E.isScene===!0&&E.onAfterRender(R,E,O),j.resetDefaultState(),H=-1,q=null,T.pop(),T.length>0?(w=T[T.length-1],Dt.setTextureUnits(w.state.textureUnits),fe===!0&&it.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?b=y[y.length-1]:b=null,F!==null&&F.renderEnd()};function vn(E,O,K,$){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let Ct=O.isArrayCamera?Ee:Vt;if(!E.frustumCulled||E.intersectsFrustum(Ct)){$&&se.setFromMatrixPosition(E.matrixWorld).applyMatrix4(_e);let yt=ut.update(E),Tt=E.material;Tt.visible&&b.push(E,yt,Tt,K,se.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let Ct=O.isArrayCamera?Ee:Vt;if(!E.frustumCulled||E.intersectsFrustum(Ct)){let yt=ut.update(E),Tt=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),se.copy(E.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),se.copy(yt.boundingSphere.center)),se.applyMatrix4(E.matrixWorld).applyMatrix4(_e)),Array.isArray(Tt)){let Ft=yt.groups;for(let qt=0,jt=Ft.length;qt<jt;qt++){let Lt=Ft[qt],Qt=Tt[Lt.materialIndex];Qt&&Qt.visible&&b.push(E,yt,Qt,K,se.z,Lt,O)}}else Tt.visible&&b.push(E,yt,Tt,K,se.z,null,O)}}}let _t=E.children;for(let Ct=0,yt=_t.length;Ct<yt;Ct++)vn(_t[Ct],O,K,$)}function Gn(E,O,K,$){let{opaque:Y,transmissive:_t,transparent:Ct}=E;w.setupLightsView(K),fe===!0&&it.setGlobalState(R.clippingPlanes,K),$&&mt.viewport(tt.copy($)),Y.length>0&&Ni(Y,O,K),_t.length>0&&Ni(_t,O,K),Ct.length>0&&Ni(Ct,O,K),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function nr(E,O,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[$.id]===void 0){let Lt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[$.id]=new mi(1,1,{generateMipmaps:!0,type:Lt?Gi:Be,minFilter:Ze,samples:Math.max(4,ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let _t=w.state.transmissionRenderTarget[$.id],Ct=$.viewport||tt;_t.setSize(Ct.z*R.transmissionResolutionScale,Ct.w*R.transmissionResolutionScale);let yt=R.getRenderTarget(),Tt=R.getActiveCubeFace(),Ft=R.getActiveMipmapLevel();R.setRenderTarget(_t),R.getClearColor(W),D=R.getClearAlpha(),D<1&&R.setClearColor(16777215,.5),R.clear(),ii&&I.render(K);let qt=R.toneMapping;R.toneMapping=Qi;let jt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),w.setupLightsView($),fe===!0&&it.setGlobalState(R.clippingPlanes,$),Ni(E,K,$),Dt.updateMultisampleRenderTarget(_t),Dt.updateRenderTargetMipmap(_t),re.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let Qt=0,Ue=O.length;Qt<Ue;Qt++){let be=O[Qt],{object:Me,geometry:si,material:Pt,group:fi}=be;if(Pt.side===hi&&Me.layers.test($.layers)){let ce=Pt.side;Pt.side=ei,Pt.needsUpdate=!0,sr(Me,K,$,si,Pt,fi),Pt.side=ce,Pt.needsUpdate=!0,Lt=!0}}Lt===!0&&(Dt.updateMultisampleRenderTarget(_t),Dt.updateRenderTargetMipmap(_t))}R.setRenderTarget(yt,Tt,Ft),R.setClearColor(W,D),jt!==void 0&&($.viewport=jt),R.toneMapping=qt}function Ni(E,O,K){let $=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,_t=E.length;Y<_t;Y++){let Ct=E[Y],{object:yt,geometry:Tt,group:Ft}=Ct,qt=Ct.material;qt.allowOverride===!0&&$!==null&&(qt=$),yt.layers.test(K.layers)&&sr(yt,O,K,Tt,qt,Ft)}}function sr(E,O,K,$,Y,_t){F!==null&&Y.isNodeMaterial&&F.setObject(E,Y),E.onBeforeRender(R,O,K,$,Y,_t),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(R,O,K,$,E,_t),Y.transparent===!0&&Y.side===hi&&Y.forceSinglePass===!1?(Y.side=ei,Y.needsUpdate=!0,R.renderBufferDirect(K,O,$,Y,E,_t),Y.side=In,Y.needsUpdate=!0,R.renderBufferDirect(K,O,$,Y,E,_t),Y.side=hi):R.renderBufferDirect(K,O,$,Y,E,_t),E.onAfterRender(R,O,K,$,Y,_t)}function Kl(E){let O=0;for(let K of E)K.texture!==null&&O++;return O}function $i(E,O,K){O.isScene!==!0&&(O=Ne);let $=Nt.get(E),Y=w.state.lights,_t=w.state.shadowsArray,Ct=Y.state.version,yt=st.getParameters(E,Y.state,_t,O,K,w.state.lightProbeGridArray),Tt=st.getProgramCacheKey(yt),Ft=$.programs;$.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,$.fog=O.fog;let qt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;$.envMap=A.get(E.envMap||$.environment,qt),$.envMapRotation=$.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Ft===void 0&&(E.addEventListener("dispose",ee),Ft=new Map,$.programs=Ft,$.programVariants=new Map);let jt=Ft.get(Tt);if(jt!==void 0){if($.currentProgram===jt&&$.lightsStateVersion===Ct)return Qh(E,yt),jt}else yt.uniforms=st.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,K,yt),E.onBeforeCompile(yt,R),jt=st.acquireProgram(yt,Tt),Ft.set(Tt,jt),$.uniforms=yt.uniforms;let Lt=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=it.uniform),Qh(E,yt),$.needsLights=ip(E),$.lightsStateVersion=Ct,$.needsLights&&(Lt.ambientLightColor.value=Y.state.ambient,Lt.lightProbe.value=Y.state.probe,Lt.sunLights.value=Y.state.sun,Lt.sunLightShadows.value=Y.state.sunShadow,Lt.directionalLights.value=Y.state.directional,Lt.directionalLightShadows.value=Y.state.directionalShadow,Lt.spotLights.value=Y.state.spot,Lt.spotLightShadows.value=Y.state.spotShadow,Lt.rectAreaLights.value=Y.state.rectArea,Lt.ltc_1.value=Y.state.rectAreaLTC1,Lt.ltc_2.value=Y.state.rectAreaLTC2,Lt.pointLights.value=Y.state.point,Lt.pointLightShadows.value=Y.state.pointShadow,Lt.hemisphereLights.value=Y.state.hemi,Lt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Lt.sunShadowCascade.value=Y.state.sunShadowCascade,Lt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Lt.spotLightMatrix.value=Y.state.spotLightMatrix,Lt.spotLightMap.value=Y.state.spotLightMap,Lt.pointShadowMatrix.value=Y.state.pointShadowMatrix),$.numLightProbeGrids=Kl(w.state.lightProbeGridArray),$.currentProgram=jt,$.uniformsList=null,jt}function Qf(E,O,K,$,Y){let _t=Nt.get(E),Ct=_t.currentProgram.id+","+$+","+Y,yt=_t.programVariants.get(Ct);return yt===void 0?(yt=$i(E,O,K),_t.programVariants.set(Ct,yt)):(_t.currentProgram=yt,_t.uniformsList=null,_t.outputColorSpace=$,_t.toneMapping=Y),yt}function jh(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Vs.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Qh(E,O){let K=Nt.get(E);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function tp(E,O,K,$,Y){O.isScene!==!0&&(O=Ne),Dt.resetTextureUnits();let _t=O.fog,Ct=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?O.environment:null,yt=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:te.workingColorSpace,Tt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ft=A.get($.envMap||Ct,Tt),qt=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,jt=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Lt=!!K.morphAttributes.position,Qt=!!K.morphAttributes.normal,Ue=!!K.morphAttributes.color,be=Qi;$.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(be=R.toneMapping);let Me=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,si=Me!==void 0?Me.length:0,Pt=Nt.get($),fi=w.state.lights;if(fe===!0&&(Xe===!0||E!==q)){let Ae=E===q&&$.id===H;it.setState($,E,Ae)}let ce=!1,Wn=!1;$.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==fi.state.version||Y.isBatchedMesh&&Pt.batching===!1||!Y.isBatchedMesh&&Pt.batching===!0||Y.isBatchedMesh&&Pt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Pt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Pt.instancing===!1||!Y.isInstancedMesh&&Pt.instancing===!0||Y.isSkinnedMesh&&Pt.skinning===!1||!Y.isSkinnedMesh&&Pt.skinning===!0||Y.isInstancedMesh&&Pt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Pt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Pt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Pt.instancingMorph===!1&&Y.morphTexture!==null||Pt.envMap!==Ft||$.fog===!0&&Pt.fog!==_t||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==it.numPlanes||Pt.numIntersection!==it.numIntersection)||Pt.vertexAlphas!==qt||Pt.vertexTangents!==jt||Pt.morphTargets!==Lt||Pt.morphNormals!==Qt||Pt.morphColors!==Ue||Pt.morphTargetsCount!==si||Pt.numLightProbeGrids!==Kl(w.state.lightProbeGridArray)?ce=!0:(Pt.outputColorSpace!==yt||Pt.toneMapping!==be)&&(Wn=!0):(ce=!0,Pt.__version=$.version);let ri=Pt.currentProgram;(ce===!0||Wn===!0)&&(ri=Wn===!0?Qf($,O,Y,yt,be):$i($,O,Y),F&&$.isNodeMaterial&&F.onUpdateProgram($,ri,Pt));let pa=!1,yn=!1,Xn=!1,oe=ri.getUniforms(),Je=Pt.uniforms;if(mt.useProgram(ri.program)&&(pa=!0,yn=!0,Xn=!0),$.id!==H&&(H=$.id,yn=!0),pa||q!==E){mt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),oe.setValue(B,"projectionMatrix",E.projectionMatrix),oe.setValue(B,"viewMatrix",E.matrixWorldInverse);let qe=oe.map.cameraPosition;qe!==void 0&&qe.setValue(B,pe.setFromMatrixPosition(E.matrixWorld)),ae.logarithmicDepthBuffer&&oe.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&oe.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,yn=!0,Xn=!0)}if(Pt.needsLights&&(fi.state.sunShadowMap.length>0&&oe.setValue(B,"sunShadowMap",fi.state.sunShadowMap,Dt),fi.state.directionalShadowMap.length>0&&oe.setValue(B,"directionalShadowMap",fi.state.directionalShadowMap,Dt),fi.state.spotShadowMap.length>0&&oe.setValue(B,"spotShadowMap",fi.state.spotShadowMap,Dt),fi.state.pointShadowMap.length>0&&oe.setValue(B,"pointShadowMap",fi.state.pointShadowMap,Dt)),Y.isSkinnedMesh){oe.setOptional(B,Y,"bindMatrix"),oe.setOptional(B,Y,"bindMatrixInverse");let Ae=Y.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),oe.setValue(B,"boneTexture",Ae.boneTexture,Dt))}Y.isBatchedMesh&&(oe.setOptional(B,Y,"batchingTexture"),oe.setValue(B,"batchingTexture",Y._matricesTexture,Dt),oe.setOptional(B,Y,"batchingIdTexture"),oe.setValue(B,"batchingIdTexture",Y._indirectTexture,Dt),oe.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&oe.setValue(B,"batchingColorTexture",Y._colorsTexture,Dt));let Fi=K.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&nt.update(Y,K,ri),(yn||Pt.receiveShadow!==Y.receiveShadow)&&(Pt.receiveShadow=Y.receiveShadow,oe.setValue(B,"receiveShadow",Y.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&O.environment!==null&&(Je.envMapIntensity.value=O.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=Gv()),yn){if(oe.setValue(B,"toneMappingExposure",R.toneMappingExposure),Pt.needsLights&&ep(Je,Xn),_t&&$.fog===!0&&dt.refreshFogUniforms(Je,_t),dt.refreshMaterialUniforms(Je,$,lt,Et,w.state.transmissionRenderTarget[E.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Ae=_,qe=0;for(let nn of w.state.lightProbeGridArray)nn.texture!==null&&(Ae.textures[qe]=nn.texture,Ae.min[qe]=nn.boundingBox.min,Ae.max[qe]=nn.boundingBox.max,Ae.resolution[qe]=nn.resolution,qe++);for(let nn in Ae)Ae[nn].length=qe;Je.probesSH.value=Ae.textures,Je.probesMin.value=Ae.min,Je.probesMax.value=Ae.max,Je.probesResolution.value=Ae.resolution}Vs.upload(B,jh(Pt),Je,Dt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Vs.upload(B,jh(Pt),Je,Dt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&oe.setValue(B,"center",Y.center),oe.setValue(B,"modelViewMatrix",Y.modelViewMatrix),oe.setValue(B,"normalMatrix",Y.normalMatrix),oe.setValue(B,"modelMatrix",Y.matrixWorld),$.uniformsGroups!==void 0){let Ae=$.uniformsGroups;for(let qe=0,nn=Ae.length;qe<nn;qe++){let eu=Ae[qe];ht.update(eu,ri),ht.bind(eu,ri)}}return ri}function ep(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function ip(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(E,O,K){let $=Nt.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Nt.get(E.texture).__webglTexture=O,Nt.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let K=Nt.get(E);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,K=0){Z=E,V=O,G=K;let $=null,Y=!1,_t=!1;if(E){let yt=Nt.get(E);if(yt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(B.FRAMEBUFFER,yt.__webglFramebuffer),tt.copy(E.viewport),ct.copy(E.scissor),It=E.scissorTest,mt.viewport(tt),mt.scissor(ct),mt.setScissorTest(It),H=-1;return}else if(yt.__webglFramebuffer===void 0)Dt.setupRenderTarget(E);else if(yt.__hasExternalTextures)Dt.rebindTextures(E,Nt.get(E.texture).__webglTexture,Nt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let qt=E.depthTexture;if(yt.__boundDepthTexture!==qt){if(qt!==null&&Nt.has(qt)&&(E.width!==qt.image.width||E.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(E)}}let Tt=E.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(_t=!0);let Ft=Nt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ft[O])?$=Ft[O][K]:$=Ft[O],Y=!0):E.samples>0&&Dt.useMultisampledRTT(E)===!1?$=Nt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ft)?$=Ft[K]:$=Ft,tt.copy(E.viewport),ct.copy(E.scissor),It=E.scissorTest}else tt.copy(Rt).multiplyScalar(lt).floor(),ct.copy(Ut).multiplyScalar(lt).floor(),It=Jt;if(K!==0&&($=k),mt.bindFramebuffer(B.FRAMEBUFFER,$)&&mt.drawBuffers(E,$),mt.viewport(tt),mt.scissor(ct),mt.setScissorTest(It),Y){let yt=Nt.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,yt.__webglTexture,K)}else if(_t){let yt=O;for(let Tt=0;Tt<E.textures.length;Tt++){let Ft=Nt.get(E.textures[Tt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Tt,Ft.__webglTexture,K,yt)}}else if(E!==null&&K!==0){let yt=Nt.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,yt.__webglTexture,K)}H=-1};function tu(E){let O=Nt.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=ae.textureFormatReadable(E.format),O.__typeReadable=ae.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,K,$,Y,_t,Ct,yt=0){if(!(E&&E.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){mt.bindFramebuffer(B.FRAMEBUFFER,Tt);try{let Ft=E.textures[yt],qt=Ft.format,jt=Ft.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+yt);let Lt=tu(Ft);if(Lt.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Lt.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-$&&K>=0&&K<=E.height-Y&&B.readPixels(O,K,$,Y,rt.convert(qt),rt.convert(jt),_t)}finally{let Ft=Z!==null?Nt.get(Z).__webglFramebuffer:null;mt.bindFramebuffer(B.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(E,O,K,$,Y,_t,Ct,yt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(O>=0&&O<=E.width-$&&K>=0&&K<=E.height-Y){mt.bindFramebuffer(B.FRAMEBUFFER,Tt);let Ft=E.textures[yt],qt=Ft.format,jt=Ft.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+yt);let Lt=tu(Ft);if(Lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Qt),B.bufferData(B.PIXEL_PACK_BUFFER,_t.byteLength,B.STREAM_READ),B.readPixels(O,K,$,Y,rt.convert(qt),rt.convert(jt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ue=Z!==null?Nt.get(Z).__webglFramebuffer:null;mt.bindFramebuffer(B.FRAMEBUFFER,Ue);let be=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await gd(B,be,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Qt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,_t),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Qt),B.deleteSync(be),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,K=0){let $=Math.pow(2,-K),Y=Math.floor(E.image.width*$),_t=Math.floor(E.image.height*$),Ct=O!==null?O.x:0,yt=O!==null?O.y:0;Dt.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,Ct,yt,Y,_t),mt.unbindTexture()},this.copyTextureToTexture=function(E,O,K=null,$=null,Y=0,_t=0){let Ct,yt,Tt,Ft,qt,jt,Lt,Qt,Ue,be=E.isCompressedTexture?E.mipmaps[_t]:E.image;if(K!==null)Ct=K.max.x-K.min.x,yt=K.max.y-K.min.y,Tt=K.isBox3?K.max.z-K.min.z:1,Ft=K.min.x,qt=K.min.y,jt=K.isBox3?K.min.z:0;else{let oe=Math.pow(2,-Y);Ct=Math.floor(be.width*oe),yt=Math.floor(be.height*oe),E.isDataArrayTexture?Tt=be.depth:E.isData3DTexture?Tt=Math.floor(be.depth*oe):Tt=1,Ft=0,qt=0,jt=0}$!==null?(Lt=$.x,Qt=$.y,Ue=$.z):(Lt=0,Qt=0,Ue=0);let Me=rt.convert(O.format),si=rt.convert(O.type),Pt;O.isData3DTexture?(Dt.setTexture3D(O,0),Pt=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Dt.setTexture2DArray(O,0),Pt=B.TEXTURE_2D_ARRAY):(Dt.setTexture2D(O,0),Pt=B.TEXTURE_2D),mt.activeTexture(B.TEXTURE0),mt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),mt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),mt.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let fi=mt.getParameter(B.UNPACK_ROW_LENGTH),ce=mt.getParameter(B.UNPACK_IMAGE_HEIGHT),Wn=mt.getParameter(B.UNPACK_SKIP_PIXELS),ri=mt.getParameter(B.UNPACK_SKIP_ROWS),pa=mt.getParameter(B.UNPACK_SKIP_IMAGES);mt.pixelStorei(B.UNPACK_ROW_LENGTH,be.width),mt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,be.height),mt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ft),mt.pixelStorei(B.UNPACK_SKIP_ROWS,qt),mt.pixelStorei(B.UNPACK_SKIP_IMAGES,jt);let yn=E.isDataArrayTexture||E.isData3DTexture,Xn=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let oe=Nt.get(E),Je=Nt.get(O),Fi=Nt.get(oe.__renderTarget),Ae=Nt.get(Je.__renderTarget);mt.bindFramebuffer(B.READ_FRAMEBUFFER,Fi.__webglFramebuffer),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let qe=0;qe<Tt;qe++)yn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.get(E).__webglTexture,Y,jt+qe),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.get(O).__webglTexture,_t,Ue+qe)),B.blitFramebuffer(Ft,qt,Ft+Ct,qt+yt,Lt,Qt,Lt+Ct,Qt+yt,B.DEPTH_BUFFER_BIT,B.NEAREST);mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Nt.has(E)){let oe=Nt.get(E),Je=Nt.get(O);mt.bindFramebuffer(B.READ_FRAMEBUFFER,C),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,z);for(let Fi=0;Fi<Tt;Fi++)yn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,oe.__webglTexture,Y,jt+Fi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,oe.__webglTexture,Y),Xn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Je.__webglTexture,_t,Ue+Fi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Je.__webglTexture,_t),Y!==0?B.blitFramebuffer(Ft,qt,Ft+Ct,qt+yt,Lt,Qt,Lt+Ct,Qt+yt,B.COLOR_BUFFER_BIT,B.NEAREST):Xn?B.copyTexSubImage3D(Pt,_t,Lt,Qt,Ue+Fi,Ft,qt,Ct,yt):B.copyTexSubImage2D(Pt,_t,Lt,Qt,Ft,qt,Ct,yt);mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Xn?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Pt,_t,Lt,Qt,Ue,Ct,yt,Tt,Me,si,be.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Pt,_t,Lt,Qt,Ue,Ct,yt,Tt,Me,be.data):B.texSubImage3D(Pt,_t,Lt,Qt,Ue,Ct,yt,Tt,Me,si,be):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,_t,Lt,Qt,Ct,yt,Me,si,be.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,_t,Lt,Qt,be.width,be.height,Me,be.data):B.texSubImage2D(B.TEXTURE_2D,_t,Lt,Qt,Ct,yt,Me,si,be);mt.pixelStorei(B.UNPACK_ROW_LENGTH,fi),mt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ce),mt.pixelStorei(B.UNPACK_SKIP_PIXELS,Wn),mt.pixelStorei(B.UNPACK_SKIP_ROWS,ri),mt.pixelStorei(B.UNPACK_SKIP_IMAGES,pa),_t===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Pt),mt.unbindTexture()},this.initRenderTarget=function(E){Nt.get(E).__webglFramebuffer===void 0&&Dt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Dt.setTextureCube(E,0):E.isData3DTexture?Dt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Dt.setTexture2DArray(E,0):Dt.setTexture2D(E,0),mt.unbindTexture()},this.resetState=function(){V=0,G=0,Z=null,mt.reset(),j.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var ft=Math.PI/180,rs=9.81,ot=(s,t,e)=>s<t?t:s>e?e:s,Xs=(s,t,e)=>s+(t-s)*e,Gt=(s,t,e)=>{let i=ot((e-s)/(t-s),0,1);return i*i*(3-2*i)},Wv=s=>(s%360+360)%360,vi=s=>(s=(s+Math.PI)%(2*Math.PI),s<0&&(s+=2*Math.PI),s-Math.PI),Le=(s,t,e,i)=>s+(t-s)*(1-Math.exp(-i/Math.max(e,1e-4))),Xv=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],Wi=s=>Xv[Math.round(Wv(s)/22.5)%16];function Mh(s,t,e){let i=!1;for(let n=0,r=e.length-1;n<e.length;r=n++){let a=e[n][0],o=e[n][1],c=e[r][0],l=e[r][1];o>t!=l>t&&s<(c-a)*(t-o)/(l-o+1e-12)+a&&(i=!i)}return i}function rf(s,t,e){let i=1/0;for(let n=0,r=e.length-1;n<e.length;r=n++)i=Math.min(i,qv(s,t,e[r][0],e[r][1],e[n][0],e[n][1]));return Mh(s,t,e)?0:i}function qv(s,t,e,i,n,r){let a=n-e,o=r-i,c=a*a+o*o,l=c>0?((s-e)*a+(t-i)*o)/c:0;return l=ot(l,0,1),Math.hypot(s-(e+l*a),t-(i+l*o))}function $v(s,t,e){let i=e>>>0||1,n=()=>(i=i*1664525+1013904223>>>0)/4294967296,r=new Float32Array(t*t);for(let o=0;o<r.length;o++)r[o]=n();let a=new Float32Array(s*s);for(let o=0;o<s;o++){let c=o/s*t,l=Math.floor(c),h=c-l,u=h*h*(3-2*h);for(let d=0;d<s;d++){let p=d/s*t,f=Math.floor(p),x=p-f,g=x*x*(3-2*x),m=f%t,v=(f+1)%t,M=l%t,_=(l+1)%t,b=r[M*t+m],w=r[M*t+v],y=r[_*t+m],T=r[_*t+v];a[o*s+d]=(b*(1-g)+w*g)*(1-u)+(y*(1-g)+T*g)*u}}return a}function Fn(s,t,e,i){let n=new Float32Array(s*s),r=1,a=0,o=t;for(let c=0;c<e;c++){let l=$v(s,o,i+c*101);for(let h=0;h<n.length;h++)n[h]+=l[h]*r;a+=r,r*=.5,o*=2}for(let c=0;c<n.length;c++)n[c]/=a;return n}function Te(s,t=0){return Number.isFinite(s)?s.toFixed(t):"\u2013"}function ml(s,t=1){if(!Number.isFinite(s))return"\u2013";let e=s.toFixed(t);return s>0?"+"+e:e.replace("-0.0","0.0")}function Xi(s){let t=(Math.round(s)%1440+1440)%1440;return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")}var Yv=[(s,t,e)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${s}/${e}/${t}`,(s,t,e)=>`https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${s}/${e}/${t}`];var wi={x0:-5600,x1:2600,y0:-3900,y1:4900},gl=(s,t)=>(s+180)/360*2**t,bh=(s,t)=>{let e=s*Math.PI/180;return(1-Math.log(Math.tan(e)+1/Math.cos(e))/Math.PI)/2*2**t};function Zv(){let s=new ci(new Uint8Array([0,0,0,0]),1,1,ze);return s.needsUpdate=!0,s}function Kv(){return{tex:{value:Zv()},u:{value:new $t(0,0)},v:{value:new U(0,0,0)},on:{value:0}}}var xl=class{constructor(t,e){this.renderer=t,this.o=e,this.mix={value:0},this.layers={},this.status="idle",this.loaded=0,this.total=0,this.failed=0}layer(t){var e;return(e=this.layers)[t]||(e[t]=Kv())}plan(t,e){let i=this.o,n=i.lon+t.x0/i.kx,r=i.lon+t.x1/i.kx,a=i.lat+t.y0/i.ky,o=i.lat+t.y1/i.ky,c=Math.floor(gl(n,e)),l=Math.floor(gl(r,e)),h=Math.floor(bh(o,e)),u=Math.floor(bh(a,e)),d=l-c+1,p=u-h+1,f=gl(i.lon,e),x=gl(i.lon+1/i.kx,e)-f,g=(f-c)/d,m=x/d,v=z=>1-(bh(i.lat+z/i.ky,e)-h)/p,M=t.y0,_=(t.y0+t.y1)/2,b=t.y1,w=v(M),y=v(_),T=v(b),L=(M-_)*(M-b),R=(_-M)*(_-b),N=(b-M)*(b-_),F=w/L+y/R+T/N,k=-(w*(_+b))/L-y*(M+b)/R-T*(M+_)/N,C=w*_*b/L+y*M*b/R+T*M*_/N;return{z:e,tx0:c,ty0:h,nx:d,ny:p,uA:g,uB:m,c0:C,c1:k,c2:F}}async loadLayer(t,e,i,n,r){let a=this.plan(e,i),o=this.layer(t),c=1,l=Math.max(a.nx,a.ny)*256;l>n&&(c=n/l);let h=Math.floor(256*c),u=document.createElement("canvas");u.width=a.nx*h,u.height=a.ny*h;let d=u.getContext("2d"),p=[];for(let M=0;M<a.ny;M++)for(let _=0;_<a.nx;_++)p.push([_,M]);this.total+=p.length;let f=0,x=async([M,_])=>{for(let b of Yv)try{let w=await Jv(b(i,a.tx0+M,a.ty0+_));d.drawImage(w,M*h,_*h,h,h),f++;break}catch{}this.loaded++,r&&r(this.loaded,this.total)},g=0,m=async()=>{for(;g<p.length;)await x(p[g++])};if(await Promise.all(Array.from({length:8},m)),this.failed+=p.length-f,f===0)return!1;let v=new Tr(u);return v.colorSpace=je,v.generateMipmaps=!0,v.minFilter=Ze,v.magFilter=xe,v.wrapS=v.wrapT=pi,v.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),v.needsUpdate=!0,o.tex.value=v,o.u.value.set(a.uA,a.uB),o.v.value.set(a.c0,a.c1,a.c2),o.on.value=1,o.canvas=u,!0}async load(t,e,i){if(this.status==="loading"||this.status==="ready")return this.status==="ready";this.status="loading";let n=t.near,r=t.far,a=Math.min(this.renderer.capabilities.maxTextureSize,8192),o={x0:n.x0,x1:n.x1,y0:n.y0,y1:n.y1},c={x0:r.x0,x1:r.x1,y0:r.y0,y1:r.y1},l=e==="alta"?16:e==="media"?15:0;return(await Promise.all([this.loadLayer("near",o,14,a,i),this.loadLayer("far",c,e==="alta"?12:11,a,i)]))[0]?(l&&await this.loadLayer("core",wi,l,a,i),this.status="ready",!0):(this.status="failed",!1)}};function Jv(s){return new Promise((t,e)=>{let i=new Image;i.crossOrigin="anonymous",i.decoding="async";let n=setTimeout(()=>e(new Error("timeout")),15e3);i.onload=()=>{clearTimeout(n),t(i)},i.onerror=()=>{clearTimeout(n),e(new Error("tile"))},i.src=s})}var vl=s=>s.map(t=>`
  uniform sampler2D uSat_${t}; uniform vec2 uSatU_${t}; uniform vec3 uSatV_${t}; uniform float uSatOn_${t};
  vec4 sat_${t}(vec2 p) {
    vec2 uv = vec2(uSatU_${t}.x + uSatU_${t}.y * p.x, uSatV_${t}.x + p.y * (uSatV_${t}.y + uSatV_${t}.z * p.y));
    vec2 e = smoothstep(vec2(0.0), vec2(0.012), uv) * smoothstep(vec2(1.0), vec2(0.988), uv);
    vec4 c = texture2D(uSat_${t}, clamp(uv, 0.0, 1.0));
    c.a *= e.x * e.y * uSatOn_${t};
    return c;
  }`).join(`
`);function yl(s,t,e){for(let i of e){let n=t.layer(i);s.uniforms["uSat_"+i]=n.tex,s.uniforms["uSatU_"+i]=n.u,s.uniforms["uSatV_"+i]=n.v,s.uniforms["uSatOn_"+i]=n.on}s.uniforms.uSatMix=t.mix}var ye={SEA:0,BEACH:1,TOWN:2,CROP:3,GRASS:4,SCRUB:5,WOOD:6,ROCK:7,GRAVEL:8,ROAD:9,RAIL:10,PITCH:11},af=["mare","spiaggia","paese","coltivi","prato","macchia","bosco","roccia","greto","strada","ferrovia","decollo"],_l=class{constructor(t,e){this.nx=t.nx,this.ny=t.ny,this.dx=t.dx,this.x0=t.x0,this.y0=t.y0,this.x1=t.x0+(t.nx-1)*t.dx,this.y1=t.y0+(t.ny-1)*t.dx;let i=new Float32Array(e.length);for(let a=0;a<e.length;a++)i[a]=e[a]*.1-500;this.h=i;let n=1/0,r=-1/0;for(let a=0;a<i.length;a++)i[a]<n&&(n=i[a]),i[a]>r&&(r=i[a]);this.min=n,this.max=r}inside(t,e,i=0){return t>=this.x0+i&&t<=this.x1-i&&e>=this.y0+i&&e<=this.y1-i}at(t,e){return t=ot(t,0,this.nx-1),e=ot(e,0,this.ny-1),this.h[e*this.nx+t]}height(t,e){let i=(t-this.x0)/this.dx,n=(e-this.y0)/this.dx;i=ot(i,0,this.nx-1.0001),n=ot(n,0,this.ny-1.0001);let r=i|0,a=n|0,o=i-r,c=n-a,l=a*this.nx+r,h=this.h,u=this.nx;return(h[l]*(1-o)+h[l+1]*o)*(1-c)+(h[l+u]*(1-o)+h[l+u+1]*o)*c}},wh=class{constructor(t,e,i,n){this.meta=t,this.near=e,this.far=i,this.landcover=n}height(t,e){return this.near.inside(t,e)?this.near.height(t,e):this.far.height(t,e)}grad(t,e,i=15){let n=(this.height(t+i,e)-this.height(t-i,e))/(2*i),r=(this.height(t,e+i)-this.height(t,e-i))/(2*i);return[n,r]}slopeDeg(t,e){let[i,n]=this.grad(t,e);return Math.atan(Math.hypot(i,n))*57.2958}normal(t,e,i){let[n,r]=this.grad(t,e);return i.set(-n,1,r).normalize(),i}landClass(t,e){let i=this.near;if(!i.inside(t,e))return this.height(t,e)<0?ye.SEA:-1;let n=Math.round((t-i.x0)/i.dx),r=Math.round((e-i.y0)/i.dx);return this.landcover[r*i.nx+n]}isSea(t,e){return this.height(t,e)<.05}raycast(t,e,i,n,r,a,o=6e3,c=6){let l=0,h=t,u=e,d=i,p=this.height(t,e);if(i<p)return null;for(;l<o;){let f=Math.max(c,(d-p)*.4);l+=f;let x=t+n*l,g=e+r*l,m=i+a*l,v=Math.max(this.height(x,g),0);if(m<=v){let M=l-f,_=l;for(let b=0;b<8;b++){let w=(M+_)/2,y=i+a*w,T=Math.max(this.height(t+n*w,e+r*w),0);y<=T?_=w:M=w}return{t:_,x:t+n*_,y:e+r*_,z:i+a*_}}h=x,u=g,d=m,p=v}return null}};async function Sh(s,t){let e=await fetch(s);if(!e.ok)throw new Error("Impossibile caricare "+s);let i=(await e.text()).trim(),n=atob(i),r=new Uint8Array(n.length);for(let a=0;a<n.length;a++)r[a]=n.charCodeAt(a);return t&&t(),r.buffer}async function of(s,t){let e=await(await fetch(s+"terrain.json")).json(),[i,n,r]=await Promise.all([Sh(s+e.near.file,t),Sh(s+e.far.file,t),Sh(s+e.near.landcover,t)]),a=new _l(e.near,new Uint16Array(i)),o=new _l(e.far,new Uint16Array(n));return new wh(e,a,o,new Uint8Array(r))}function lf(s){let e=Fn(256,8,3,11),i=Fn(256,16,3,23),n=Fn(256,32,2,37),r=new Uint8Array(256*256*4);for(let o=0;o<256*256;o++)r[o*4]=e[o]*255,r[o*4+1]=i[o]*255,r[o*4+2]=n[o]*255,r[o*4+3]=255;let a=new ci(r,256,256,ze);return a.wrapS=a.wrapT=En,a.magFilter=xe,a.minFilter=Ze,a.generateMipmaps=!0,a.anisotropy=s.capabilities.getMaxAnisotropy(),a.needsUpdate=!0,a}function cf(s,t,e,i){s.onBeforeCompile=n=>{n.uniforms.uDetail=t.uDetail,n.uniforms.uDryness=t.uDryness,n.uniforms.uSnowLine=t.uSnowLine,n.uniforms.uWake=t.uWake,n.uniforms.uWakeBox=t.uWakeBox,e?yl(n,e,i):n.uniforms.uSatMix={value:0};let r=e?i.map((a,o)=>o===0?`vec4 sc = sat_${a}(sp);`:`{ vec4 s2 = sat_${a}(sp); sc.rgb = mix(sc.rgb, s2.rgb, s2.a); sc.a = max(sc.a, s2.a); }`).join(`
`):"vec4 sc = vec4(0.0);";n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;
varying float vNUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vNUp = normalize(mat3(modelMatrix) * objectNormal).y;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vWPos; varying float vNUp;
        uniform sampler2D uDetail; uniform float uDryness; uniform float uSnowLine; uniform float uSatMix;
        uniform sampler2D uWake; uniform vec4 uWakeBox;
        ${e?vl(i):""}`).replace("#include <map_fragment>",`#include <map_fragment>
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
        }`)},s.customProgramCacheKey=()=>"terrain-v3-"+(e?i.join("-"):"nosat")}function hf(s,t,e,i=1,n=96,r=null){let a=s.near,o=Math.floor((a.nx-1)/i)+1,c=Math.floor((a.ny-1)/i)+1,l=a.x1-a.x0,h=a.y1-a.y0,u=new le({map:t,roughness:.97,metalness:0});cf(u,e,r,["near","core"]);let d=new we;d.name="terreno-vicino";let p=120;for(let f=0;f<c-1;f+=n)for(let x=0;x<o-1;x+=n){let g=Math.min(n,o-1-x)+1,m=Math.min(n,c-1-f)+1,v={s:f===0,n:f+m-1===c-1,w:x===0,e:x+g-1===o-1},M=0;v.s&&(M+=g),v.n&&(M+=g),v.w&&(M+=m),v.e&&(M+=m);let _=g*m+M*2,b=new Float32Array(_*3),w=new Float32Array(_*3),y=new Float32Array(_*2),T=[],L=i,R=0,N=(z,V,G)=>{let Z=Math.min(z*i,a.nx-1),H=Math.min(V*i,a.ny-1),q=a.x0+Z*a.dx,tt=a.y0+H*a.dx,ct=a.h[H*a.nx+Z];b[R*3]=q,b[R*3+1]=ct-G,b[R*3+2]=-tt;let It=(a.at(Z+L,H)-a.at(Z-L,H))/(2*L*a.dx),W=(a.at(Z,H+L)-a.at(Z,H-L))/(2*L*a.dx),D=Math.hypot(It,1,W);return w[R*3]=-It/D,w[R*3+1]=1/D,w[R*3+2]=W/D,y[R*2]=(q-a.x0)/l,y[R*2+1]=(tt-a.y0)/h,R++};for(let z=0;z<m;z++)for(let V=0;V<g;V++)N(x+V,f+z,0);for(let z=0;z<m-1;z++)for(let V=0;V<g-1;V++){let G=z*g+V,Z=G+1,H=G+g,q=H+1;V+z+x+f&1?T.push(G,Z,q,G,q,H):T.push(G,Z,H,Z,q,H)}let F=z=>{let V=[],G=[];for(let[Z,H]of z)V.push(H*g+Z),G.push(N(x+Z,f+H,p));for(let Z=0;Z<V.length-1;Z++)T.push(V[Z],G[Z],V[Z+1],V[Z+1],G[Z],G[Z+1]),T.push(V[Z],V[Z+1],G[Z],V[Z+1],G[Z+1],G[Z])};v.s&&F([...Array(g).keys()].map(z=>[z,0])),v.n&&F([...Array(g).keys()].map(z=>[z,m-1])),v.w&&F([...Array(m).keys()].map(z=>[0,z])),v.e&&F([...Array(m).keys()].map(z=>[g-1,z]));let k=new he;k.setAttribute("position",new ge(b.subarray(0,R*3),3)),k.setAttribute("normal",new ge(w.subarray(0,R*3),3)),k.setAttribute("uv",new ge(y.subarray(0,R*2),2)),k.setIndex(T),k.computeBoundingSphere(),k.computeBoundingBox();let C=new Bt(k,u);C.castShadow=!0,C.receiveShadow=!0,d.add(C)}return{group:d,material:u}}function uf(s,t,e,i=null){let n=s.far,r=s.near,a=n.x1-n.x0,o=n.y1-n.y0,c=n.nx*n.ny,l=new Float32Array(c*3),h=new Float32Array(c*3),u=new Float32Array(c*2),d=(m,v,M)=>r.inside(m,v,M);for(let m=0;m<n.ny;m++)for(let v=0;v<n.nx;v++){let M=m*n.nx+v,_=n.x0+v*n.dx,b=n.y0+m*n.dx,w=n.h[M];d(_,b,-1)&&(w-=45),l[M*3]=_,l[M*3+1]=w,l[M*3+2]=-b;let y=(n.at(v+1,m)-n.at(v-1,m))/(2*n.dx),T=(n.at(v,m+1)-n.at(v,m-1))/(2*n.dx),L=Math.hypot(y,1,T);h[M*3]=-y/L,h[M*3+1]=1/L,h[M*3+2]=T/L,u[M*2]=(_-n.x0)/a,u[M*2+1]=(b-n.y0)/o}let p=[];for(let m=0;m<n.ny-1;m++)for(let v=0;v<n.nx-1;v++){let M=n.x0+v*n.dx,_=n.y0+m*n.dx;if(d(M,_,300)&&d(M+n.dx,_+n.dx,300))continue;let b=m*n.nx+v,w=b+1,y=b+n.nx,T=y+1;p.push(b,w,y,w,T,y)}let f=new he;f.setAttribute("position",new ge(l,3)),f.setAttribute("normal",new ge(h,3)),f.setAttribute("uv",new ge(u,2)),f.setIndex(p),f.computeBoundingSphere();let x=new le({map:t,roughness:1,metalness:0});cf(x,e,i,["far"]);let g=new Bt(f,x);return g.name="terreno-lontano",g.receiveShadow=!1,g.castShadow=!1,{mesh:g,material:x}}function df(s){let t=s.near,e=new Uint8Array(t.nx*t.ny);for(let n=0;n<e.length;n++){let r=-t.h[n];e[n]=r<=0?0:Math.min(255,Math.round(r/60*255))}let i=new ci(e,t.nx,t.ny,Dn,Be);return i.magFilter=xe,i.minFilter=xe,i.wrapS=i.wrapT=pi,i.needsUpdate=!0,i}function Th(s,t,e=!0){return new Promise((i,n)=>{new Ur().load(s,r=>{e&&(r.colorSpace=je),r.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),r.generateMipmaps=!0,r.minFilter=Ze,r.wrapS=r.wrapT=pi,i(r)},void 0,n)})}var qs=class s extends Bt{constructor(){let t=s.SkyShader,e=new xi({name:t.name,uniforms:cl.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:ei,depthWrite:!1});super(new ti(1,1,1),e),this.isSky=!0}};qs.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new U},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};function ff(s,t){let e=new Date(Date.UTC(s,t+1,0,1,0,0));return e.setUTCDate(e.getUTCDate()-e.getUTCDay()),e}function pf(s){let t=s.getUTCFullYear(),e=ff(t,2),i=ff(t,9);return s>=e&&s<i?2:1}function as(s,t){let[e,i,n]=s.split("-").map(Number),r=Date.UTC(e,i-1,n,0,0,0),a=new Date(r+(t-60)*6e4),o=pf(a);return a=new Date(r+(t-o*60)*6e4),a}function $s(s){let[t,e,i]=s.split("-").map(Number);return Math.round((Date.UTC(t,e-1,i)-Date.UTC(t,0,1))/864e5)+1}function os(s,t,e){let n=(s.getTime()/864e5+24405875e-1-2451545)/36525,r=((280.46646+n*(36000.76983+3032e-7*n))%360+360)%360,a=357.52911+n*(35999.05029-1537e-7*n),o=.016708634-n*(42037e-9+1267e-10*n),c=a*ft,l=Math.sin(c)*(1.914602-n*(.004817+14e-6*n))+Math.sin(2*c)*(.019993-101e-6*n)+Math.sin(3*c)*289e-6,h=r+l,u=125.04-1934.136*n,d=h-.00569-.00478*Math.sin(u*ft),f=23+(26+(21.448-n*(46.815+n*(59e-5-n*.001813)))/60)/60+.00256*Math.cos(u*ft),x=Math.asin(Math.sin(f*ft)*Math.sin(d*ft)),g=Math.tan(f*ft/2)**2,m=r*ft,v=4/ft*(g*Math.sin(2*m)-2*o*Math.sin(c)+4*o*g*Math.sin(c)*Math.cos(2*m)-.5*g*g*Math.sin(4*m)-1.25*o*o*Math.sin(2*c)),_=(s.getUTCHours()*60+s.getUTCMinutes()+s.getUTCSeconds()/60+s.getUTCMilliseconds()/6e4+v+4*e)%1440;_<0&&(_+=1440);let b=_/4-180,w=t*ft,y=b*ft,T=ot(Math.sin(w)*Math.sin(x)+Math.cos(w)*Math.cos(x)*Math.cos(y),-1,1),R=90-Math.acos(T)/ft,N=0;if(R<85&&R>-.575){let k=Math.tan(R*ft);R>5?N=58.1/k-.07/k**3+86e-6/k**5:N=1735+R*(-518.2+R*(103.4+R*(-12.79+R*.711)))}else R<=-.575&&(N=-20.774/Math.tan(R*ft));R+=N/3600;let F=(Math.atan2(Math.sin(y),Math.cos(y)*Math.sin(w)-Math.tan(x)*Math.cos(w))/ft+180+360)%360;return{elevation:R,azimuth:F,declination:x/ft}}function mf(s,t,e){let i=null,n=null,r=null;for(let a=0;a<=1440;a+=2){let o=os(as(s,a),t,e).elevation;r!==null&&(r<-.833&&o>=-.833&&i===null&&(i=a),r>=-.833&&o<-.833&&(n=a)),r=o}return{rise:i,set:n}}function gf(s,t,e){let i=s*ft,n=t*ft;return e.set(Math.sin(n)*Math.cos(i),Math.sin(i),-Math.cos(n)*Math.cos(i)),e}function xf(s){let t=[[1,1700],[45,1650],[80,1900],[110,2300],[140,2800],[165,3600],[290,3600],[315,2500],[340,1900],[366,1700]],e=[[1,.05],[60,0],[110,.1],[150,.45],[190,.85],[235,.95],[270,.75],[300,.4],[330,.15],[366,.05]],i=n=>{for(let r=1;r<n.length;r++)if(s<=n[r][0]){let a=(s-n[r-1][0])/(n[r][0]-n[r-1][0]);return n[r-1][1]+(n[r][1]-n[r-1][1])*a}return n[n.length-1][1]};return{snowLine:i(t),dryness:i(e)}}var Ml=class{constructor(t,e,i){this.renderer=t,this.scene=e,this.lat=i.lat,this.lon=i.lon,this.center=i.center,this.shadowRadius=i.shadowRadius,this.sky=new qs,this.sky.scale.setScalar(3e5),this.sky.renderOrder=-10,this.sky.frustumCulled=!1;let n=this.sky.material.uniforms;n.turbidity.value=3.2,n.rayleigh.value=1.25,n.mieCoefficient.value=.0045,n.mieDirectionalG.value=.86,n.cloudCoverage.value=0,e.add(this.sky),this.envScene=new Kn,this.envSky=new qs,this.envSky.scale.setScalar(3e5);let r=this.envSky.material.uniforms;for(let c of["turbidity","rayleigh","mieCoefficient","mieDirectionalG"])r[c].value=n[c].value;r.cloudCoverage.value=0,r.showSunDisc.value=0,this.envScene.add(this.envSky),this.pmrem=new Gs(t),this.envRT=null,this.sun=new Hr(16777215,4),this.sun.castShadow=!0;let a=this.sun.shadow;a.mapSize.set(i.shadowSize,i.shadowSize);let o=this.shadowRadius;a.camera.left=-o,a.camera.right=o,a.camera.top=o,a.camera.bottom=-o,a.camera.near=100,a.camera.far=8e4,a.bias=-4e-4,a.normalBias=6,a.radius=2,this.sun.target.position.copy(this.center),e.add(this.sun),e.add(this.sun.target),this.hemi=new Br(12572415,7037264,.25),e.add(this.hemi),e.fog=new yr(11189196,22e-6),this.visibility=6e4,this.sunDir=new U(0,1,0),this.lastEnvDir=new U(0,-1,0),this.elevation=45,this.azimuth=180,this.veil=0,this.fogRT=new mi(32,16,{type:Be}),this.fogCam=new ke(70,2,1,1e6),this.fogBuf=new Uint8Array(512*4),this.fogTimer=0,this.fogColor=new zt(11189196)}setVisibility(t){this.visibility=t,this.scene.fog.density=Math.sqrt(-Math.log(.03))/t}setTime(t){let e=os(t,this.lat,this.lon);this.elevation=e.elevation,this.azimuth=e.azimuth,gf(e.elevation,e.azimuth,this.sunDir),this.sky.material.uniforms.sunPosition.value.copy(this.sunDir),this.envSky.material.uniforms.sunPosition.value.copy(this.sunDir);let i=Math.max(e.elevation,-2),n=1/(Math.sin(Math.max(i,.5)*ft)+.50572*Math.pow(Math.max(i,.5)+6.07995,-1.6364)),a=[.045,.085,.19].map(l=>Math.exp(-l*n)),o=Math.max(...a);this.sun.color.setRGB(a[0]/o,a[1]/o,a[2]/o);let c=Gt(-1.5,4,e.elevation);this.sun.intensity=7.2*c*(.3+.7*a[1])*(1-.55*this.veil),this.hemi.intensity=.04+.1*Gt(-6,25,e.elevation),this.scene.environmentIntensity=.15+.45*Gt(-6,18,e.elevation),this.sun.position.copy(this.center).addScaledVector(this.sunDir,4e4),this.sun.target.position.copy(this.center),this.sun.target.updateMatrixWorld(),this.sun.shadow.needsUpdate=!0,this.renderer.shadowMap.needsUpdate=!0,(this.sunDir.angleTo(this.lastEnvDir)>.6*ft||!this.envRT)&&this.updateEnv()}setVeil(t,e){let i=Math.abs(t-this.veil)>.02;this.veil=t;for(let n of[this.sky,this.envSky]){let r=n.material.uniforms;r.cloudCoverage.value=t>.02?.25+.6*t:0,r.cloudDensity.value=.18+.45*t,r.cloudElevation.value=.15,r.cloudScale.value=12e-5,r.time.value=e}return i}updateEnv(){this.envRT&&this.envRT.dispose(),this.envRT=this.pmrem.fromScene(this.envScene,0,1,1e6),this.scene.environment=this.envRT.texture,this.lastEnvDir.copy(this.sunDir)}update(t,e){if(this.sky.position.copy(e.position),this.fogTimer-=t,this.fogTimer>0)return;this.fogTimer=.4;let i=new U;e.getWorldDirection(i),i.y=0,i.lengthSq()<1e-6&&i.set(0,0,-1),i.normalize(),this.fogCam.position.set(0,0,0),this.fogCam.lookAt(i.x,.05,i.z);let n=this.renderer.getRenderTarget(),r=this.renderer.shadowMap.autoUpdate;this.renderer.shadowMap.autoUpdate=!1,this.renderer.setRenderTarget(this.fogRT),this.renderer.render(this.envScene,this.fogCam),this.renderer.setRenderTarget(n),this.renderer.shadowMap.autoUpdate=r,!this.fogPending&&(this.fogPending=!0,this.renderer.readRenderTargetPixelsAsync(this.fogRT,0,0,32,16,this.fogBuf).then(()=>{this.fogPending=!1,this.applyFog()}).catch(()=>{this.fogPending=!1}))}applyFog(){let t=0,e=0,i=0,n=0;for(let a=7;a<=9;a++)for(let o=4;o<28;o++){let c=(a*32+o)*4;t+=this.fogBuf[c]/255,e+=this.fogBuf[c+1]/255,i+=this.fogBuf[c+2]/255,n++}if(t/=n,e/=n,i/=n,!Number.isFinite(t+e+i))return;let r=.82;this.fogColor.setRGB(ot(t*r,0,4),ot(e*r,0,4),ot(i*r,0,4)),this.scene.fog.color.lerp(this.fogColor,.6)}dispose(){this.envRT&&this.envRT.dispose(),this.pmrem.dispose(),this.fogRT.dispose()}};function jv(s){let e=Fn(256,8,4,5),i=new Uint8Array(256*256*4);for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=e[r*256+(a+1)%256]-e[r*256+(a-1+256)%256],c=e[(r+1)%256*256+a]-e[(r-1+256)%256*256+a],l=-o*6,h=-c*6,u=1,d=Math.hypot(l,h,u),p=(r*256+a)*4;i[p]=(l/d*.5+.5)*255,i[p+1]=(h/d*.5+.5)*255,i[p+2]=(u/d*.5+.5)*255,i[p+3]=255}let n=new ci(i,256,256,ze);return n.wrapS=n.wrapT=En,n.minFilter=Ze,n.magFilter=xe,n.generateMipmaps=!0,n.anisotropy=s.capabilities.getMaxAnisotropy(),n.needsUpdate=!0,n}function vf(s,t,e){let i=t.near,n=new Hi(4e5,4e5,1,1);n.rotateX(-Math.PI/2);let r={uTime:{value:0},uWaves:{value:jv(s)},uDepth:{value:e},uDepthRect:{value:new ve(i.x0,i.y0,i.x1-i.x0,i.y1-i.y0)},uWaveAmp:{value:.55}},a=new le({color:406090,roughness:.055,metalness:0,transparent:!0,envMapIntensity:1});a.onBeforeCompile=c=>{Object.assign(c.uniforms,r),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
        #include <opaque_fragment>`)},a.customProgramCacheKey=()=>"sea-v1";let o=new Bt(n,a);return o.name="mare",o.receiveShadow=!0,o.renderOrder=2,o.frustumCulled=!1,{mesh:o,uniforms:r}}function Eh(s,t,e,i){let n=[t[0]-s[0],t[1]-s[1],t[2]-s[2]],r=[i[0]-e[0],i[1]-e[1],i[2]-e[2]],a=[s[0]-e[0],s[1]-e[1],s[2]-e[2]],o=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],c=r[0]*r[0]+r[1]*r[1]+r[2]*r[2],l=r[0]*a[0]+r[1]*a[1]+r[2]*a[2],h,u;if(o<=1e-9&&c<=1e-9)h=u=0;else if(o<=1e-9)h=0,u=ot(l/c,0,1);else{let x=n[0]*a[0]+n[1]*a[1]+n[2]*a[2];if(c<=1e-9)u=0,h=ot(-x/o,0,1);else{let g=n[0]*r[0]+n[1]*r[1]+n[2]*r[2],m=o*c-g*g;h=m!==0?ot((g*l-x*c)/m,0,1):0,u=(g*h+l)/c,u<0?(u=0,h=ot(-x/o,0,1)):u>1&&(u=1,h=ot((g-x)/o,0,1))}}let d=s[0]+n[0]*h-(e[0]+r[0]*u),p=s[1]+n[1]*h-(e[1]+r[1]*u),f=s[2]+n[2]*h-(e[2]+r[2]*u);return Math.sqrt(d*d+p*p+f*f)}var Un=200,bl=class{constructor(t,e){this.terrain=t,this.lines=e.lines||[],this.grid=new Map,this.towers=[],this.group=new we,this.group.name="linee-elettriche",this.build()}addSeg(t,e,i){let n={a:t,b:e,kind:i},r=Math.floor(Math.min(t[0],e[0])/Un),a=Math.floor(Math.max(t[0],e[0])/Un),o=Math.floor(Math.min(t[1],e[1])/Un),c=Math.floor(Math.max(t[1],e[1])/Un);for(let l=r;l<=a;l++)for(let h=o;h<=c;h++){let u=l+","+h,d=this.grid.get(u);d||this.grid.set(u,d=[]),d.push(n)}}build(){let t=[],e=[],i=this.terrain;for(let o of this.lines){let c=o.pts.map(x=>[x[0],x[1],Math.max(i.height(x[0],x[1]),0)]);if(c.length<2)continue;let l=o.kind==="hv",h=o.tower,u=l?[[-4.6,.7*h],[4.6,.7*h],[3.4,.86*h],[0,h]]:[[-.75,h],[0,h+.35],[.75,h]],d=[];for(let x=0;x<c.length;x++){let g=c[Math.max(0,x-1)],m=c[Math.min(c.length-1,x+1)],v=m[0]-g[0],M=m[1]-g[1],_=Math.hypot(v,M)||1;d.push([v/_,M/_])}let p=c.map((x,g)=>{let[m,v]=d[g],M=v,_=-m;return u.map(([b,w])=>[x[0]+M*b,x[1]+_*b,x[2]+w])});c.forEach((x,g)=>{this.towers.push({x:x[0],y:x[1],z0:x[2],z1:x[2]+h+1,r:l?4.5:1});let[m,v]=d[g],M=v,_=-m,b=(y,T,L)=>[x[0]+M*y+m*T,x[1]+_*y+v*T,x[2]+L],w=(y,T)=>{e.push(y,T)};if(l){let L=(F,k)=>[b(-F,-F,k),b(F,-F,k),b(F,F,k),b(-F,F,k)],N=[0,.22,.42,.58,.7,.86,1].map(F=>F*h).map(F=>L(3.2+(.8-3.2)*(F/h),F));for(let F=0;F<N.length;F++)for(let k=0;k<4;k++)w(N[F][k],N[F][(k+1)%4]),F+1<N.length&&(w(N[F][k],N[F+1][k]),w(N[F][k],N[F+1][(k+1)%4]));for(let[F,k]of u.slice(0,3))w(b(0,0,k),b(F,0,k)),w(b(F*.2,0,k+1.6),b(F,0,k)),w(b(F,0,k),b(F,0,k-1.6))}else w(b(0,0,0),b(0,0,h+.6)),w(b(-.9,0,h),b(.9,0,h))});let f=l?.03:.02;for(let x=0;x<c.length-1;x++){let g=Math.hypot(c[x+1][0]-c[x][0],c[x+1][1]-c[x][1]),m=ot(g*f,1,l?22:8),v=Math.max(4,Math.min(16,Math.round(g/30)));for(let M=0;M<u.length;M++){let _=p[x][M],b=p[x+1][M],w=_;for(let y=1;y<=v;y++){let T=y/v,L=_[0]+(b[0]-_[0])*T,R=_[1]+(b[1]-_[1])*T,N=_[2]+(b[2]-_[2])*T-4*m*T*(1-T);N=Math.max(N,Math.max(i.height(L,R),0)+(l?8:5));let F=[L,R,N];t.push(w,F),this.addSeg(w,F,o.kind),w=F}}}}let n=o=>{let c=new Float32Array(o.length*3);return o.forEach((l,h)=>{c[h*3]=l[0],c[h*3+1]=l[2],c[h*3+2]=-l[1]}),c},r=new he;r.setAttribute("position",new ge(n(t),3)),this.cables=new pn(r,new Ri({color:2829616,transparent:!0,opacity:.9}));let a=new he;a.setAttribute("position",new ge(n(e),3)),this.towerMesh=new pn(a,new Ri({color:6119782})),this.cables.frustumCulled=!1,this.towerMesh.frustumCulled=!1,this.group.add(this.cables,this.towerMesh)}collide(t,e,i,n,r){let a=Math.sin(n),c=Math.cos(n),l=-a,h=[t,e,i+.9],u=[t,e,i+1+r.lines],d=r.span*.4,p=[u[0]-c*d,u[1]-l*d,u[2]-r.lines*.22],f=[u[0]+c*d,u[1]+l*d,u[2]-r.lines*.22],x=new Set;for(let g of[h,u,p,f])x.add(Math.floor(g[0]/Un)+","+Math.floor(g[1]/Un));for(let g of x){let m=this.grid.get(g);if(m){for(let v of m)if(!(Math.abs(v.a[2]-i)>60&&Math.abs(v.b[2]-i)>60)&&(Eh(h,u,v.a,v.b)<.8||Eh(p,f,v.a,v.b)<.8))return{what:v.kind==="hv"?"cavi dell'alta tensione":"cavi della media tensione"}}}for(let g of this.towers)if(Math.abs(g.x-t)<8&&Math.abs(g.y-e)<8&&i<g.z1&&Math.hypot(g.x-t,g.y-e)<g.r)return{what:"un traliccio"};return null}nearestDistance(t,e,i){let n=1/0,r=Math.floor(t/Un),a=Math.floor(e/Un);for(let o=r-1;o<=r+1;o++)for(let c=a-1;c<=a+1;c++){let l=this.grid.get(o+","+c);if(l)for(let h of l)n=Math.min(n,Eh([t,e,i],[t,e,i],h.a,h.b))}return n}};var Ys=.98;var Ah=.2,Qv=1.5;function ty(s){return ot(.58+.0075*(20-s),.45,.92)}var Zs={tmax:22,amp:9,td:10,t1500:8,lapse:.75,lapseUp:.62,invBase:1900,invThick:200,invDT:3,w0dir:90,w0kmh:5,w1dir:270,w1kmh:10,w2dir:270,w2kmh:20,veilAm:0,veilPm:.1,tsea:17,breeze:1,dTd:.2,dT1500:0},Rh={blu:{label:"Blu stabile",p:{tmax:21,amp:9,td:2,t1500:10,lapse:.62,lapseUp:.55,invBase:1300,invThick:250,invDT:4,w0kmh:4,w1kmh:8,w2kmh:15,veilAm:0,veilPm:0,dTd:0,dT1500:.1}},piatti:{label:"Cumuli piatti",p:{tmax:22,amp:9,td:12,t1500:8.5,lapse:.74,lapseUp:.6,invBase:1800,invThick:250,invDT:4,w0kmh:5,w1kmh:10,w2kmh:18,veilAm:0,veilPm:.05,dTd:.1,dT1500:0}},buona:{label:"Bella termica",p:{tmax:24,amp:11,td:8,t1500:7,lapse:.82,lapseUp:.62,invBase:2600,invThick:200,invDT:2.5,w0kmh:6,w1kmh:10,w2kmh:18,veilAm:0,veilPm:.05,dTd:.1,dT1500:-.1}},sovra:{label:"Sovrasviluppo",p:{tmax:26,amp:10,td:14,t1500:9,lapse:.88,lapseUp:.78,invBase:4200,invThick:150,invDT:.5,w0kmh:5,w1kmh:8,w2kmh:12,veilAm:0,veilPm:.15,dTd:.4,dT1500:-.3}},velata:{label:"Velata",p:{tmax:20,amp:6,td:9,t1500:8,lapse:.72,lapseUp:.6,invBase:2e3,invThick:200,invDT:2,w0kmh:6,w1kmh:12,w2kmh:25,veilAm:.35,veilPm:.8,dTd:.2,dT1500:0}},ventosa:{label:"Ventosa",p:{tmax:21,amp:7,td:6,t1500:8,lapse:.75,lapseUp:.62,invBase:2200,invThick:200,invDT:2,w0dir:300,w0kmh:18,w1dir:300,w1kmh:30,w2dir:290,w2kmh:45,veilAm:0,veilPm:.1,dTd:0,dT1500:0}}};function Ks(s){return 19.5-5*Math.cos(2*Math.PI*(s-45)/365)}function Sl(s,t){let e=(s+180)*ft,i=t/3.6;return[i*Math.sin(e),i*Math.cos(e)]}var wl=class{constructor(t){this.p={...Zs,...t||{}},this.minutes=750,this.sunElev=45,this.cache=null}set(t){Object.assign(this.p,t),this.cache=null}hour(){return this.minutes/60}surfaceT(t=this.minutes){let e=this.p,i=t/60,n=this.veilAt(t),r=e.tmax-3.5*n,a=r-e.amp*(1-.4*n),o;return i<6.5?o=0:i<14.5?o=.5-.5*Math.cos(Math.PI*(i-6.5)/8):o=1-.45*Gt(14.5,21,i),a+(r-a)*o}tdAt(t=this.minutes){return this.p.td+this.p.dTd*(t/60-12)}t1500At(t=this.minutes){return this.p.t1500+this.p.dT1500*(t/60-12)}veilAt(t=this.minutes){let e=t/60;return ot(Xs(this.p.veilAm,this.p.veilPm,Gt(9,17,e)),0,1)}envT(t,e=this.minutes){let i=this.p,n=i.invBase+i.invThick,r=o=>i.invDT*ot((o-i.invBase)/Math.max(10,i.invThick),0,1),a=o=>i.lapse*Math.min(o,n)+(i.lapseUp??i.lapse)*Math.max(0,o-n);return this.t1500At(e)-(a(t)-a(1500))/100+r(t)-r(1500)}parcel(t,e,i=0,n=this.minutes){let r=Math.max(0,(t-e)/(Ys-Ah)*100),a=i,o=null,c=null,l=20,h=650,u=new Float32Array(h+2),d=t;for(let v=0;v<=h+1;v++){u[v]=d;let M=v*l;d-=(M<r?Ys:ty(d))*l/100}let p=v=>{let M=ot(v/l,0,h-.001),_=M|0;return u[_]+(u[_+1]-u[_])*(M-_)},f=p(i)-this.envT(i,n);if(f<=0)return{lcl:r,top:i,cloudTop:null,startEx:f,cu:!1,depth:0,Tp:p};let x=20,g=f;for(a=i+x;a<13e3;a+=x){let v=p(a)-this.envT(a,n);if(v<=0){let M=a-x*(v/(v-g));if(M<=r){o=M;break}c=M,o=r;break}g=v}o===null&&(o=r,c=13e3);let m=c!==null&&c>r+30;return{lcl:r,top:m?r:o,dryTop:m?r:o,cloudTop:m?c:null,startEx:f,cu:m,depth:m?c-r:0,Tp:p}}diag(t=this.minutes,e=this.sunElev){let i=this.surfaceT(t),n=Math.min(this.tdAt(t),i),r=i+Qv,a=this.parcel(r,n,0,t),o=this.veilAt(t),l=.3*(Math.pow(Math.max(0,Math.sin(e*ft)),1.25)*(1-.75*o)),h=a.top,u=h>50?Math.cbrt(.034*l*h):0,d=a.cu?1-Gt(0,500,this.p.invBase-a.lcl):0,p=a.cu?ot(d*Gt(.5,3.5,this.p.invDT)*(.6+.4*Gt(400,0,a.depth)),0,1):0,f;return h<150||u<.4?f="stabile, termica assente o debolissima":a.cu?a.depth<350?f=p>.5?"cumuli piatti che si allargano":"cumuli piatti":a.depth<1500?f=p>.5?"cumuli che si allargano e coprono":"cumuli":a.depth<3500?f="cumuli sviluppati (congestus)":f="sovrasviluppo: rischio temporale":f="termiche blu, senza cumuli",{minutes:t,Ts:i,Td:n,T0:r,lcl:a.lcl,zi:h,cu:a.cu,cloudTop:a.cloudTop,depth:a.depth,wstar:u,flux:l,veil:o,spread:p,sky:f,startEx:a.startEx,Tp:a.Tp}}freeWind(t){let e=this.p,i=Sl(e.w0dir,e.w0kmh*1.45),n=Sl(e.w1dir,e.w1kmh),r=Sl(e.w2dir,e.w2kmh);if(t<=1e3){let o=ot(t/1e3,0,1);return[Xs(i[0],n[0],o),Xs(i[1],n[1],o)]}let a=ot((t-1e3)/1500,0,1);return[Xs(n[0],r[0],a),Xs(n[1],r[1],a)]}surfaceWind(){return Sl(this.p.w0dir,this.p.w0kmh)}breeze(t=this.minutes,e=120){if(!this.p.breeze)return{k:0,max:0};let n=this.surfaceT(t)-(this.p.tsea??Ks(e)),r=t/60,a=Gt(1.5,8,n)*Gt(9,12,r)*(1-Gt(17.5,20,r)),[o]=this.surfaceWind();return a*=ot(1-Math.max(0,o)/6,.15,1),{k:a,max:1.5+3*a,dT:n}}forecast(t,e=8,i=18){let n=[];for(let r=e;r<=i;r+=.5){let a=r*60,o=this.diag(a,t(a));n.push({h:r,...o,br:this.breeze(a).max*this.breeze(a).k})}return n}};function Tl(s,t,e){let i=[],n=t.p.w1kmh,r=t.p.w0kmh,a=0;s.wstar>.4&&(a+=ot((s.wstar-.4)/2,0,1)*2),s.zi>600&&(a+=ot((s.zi-600)/1200,0,1)),n>25||r>20?(i.push("vento forte in quota: termiche spezzate, attenzione al sottovento"),a-=1.5):n>18&&i.push("vento sostenuto in quota"),s.depth>3500?(i.push("sviluppo verticale: rischio temporale e risucchio"),a-=2):s.depth>1500&&i.push("cumuli alti: occhio al risucchio sotto la base"),s.spread>.5&&i.push("i cumuli tendono a coprire il sole"),s.veil>.5&&i.push("velature: riscaldamento ridotto"),e>16&&i.push(`brezza forte in atterraggio (${Math.round(e)} km/h)`);let o=s.wstar*1.15,c=s.zi<150||s.wstar<.4?"nessuna termica sfruttabile":o<1?"termica debole":o<2?"termica moderata":o<3?"termica buona":"termica forte",l=a>2?"giornata buona":a>1?"giornata volabile":a>0?"volabile, ma povera":"poco volabile";return a<-.5&&(l="sconsigliata"),{verdict:l,term:c,climb:o,notes:i}}var Pe=90,_f={[ye.SEA]:0,[ye.BEACH]:.6,[ye.TOWN]:.9,[ye.CROP]:.62,[ye.GRASS]:.75,[ye.SCRUB]:.7,[ye.WOOD]:.42,[ye.ROCK]:1,[ye.GRAVEL]:.88,[ye.ROAD]:.95,[ye.RAIL]:.9,[ye.PITCH]:.8},ey=new Set([ye.CROP,ye.GRASS,ye.SCRUB]);function Mf(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ch(s,t,e,i){let n=Math.ceil(i*2.5),r=[],a=0;for(let l=-n;l<=n;l++){let h=Math.exp(-(l*l)/(2*i*i));r.push(h),a+=h}for(let l=0;l<r.length;l++)r[l]/=a;let o=new Float32Array(s.length),c=new Float32Array(s.length);for(let l=0;l<e;l++)for(let h=0;h<t;h++){let u=0;for(let d=-n;d<=n;d++)u+=s[l*t+ot(h+d,0,t-1)]*r[d+n];o[l*t+h]=u}for(let l=0;l<e;l++)for(let h=0;h<t;h++){let u=0;for(let d=-n;d<=n;d++)u+=o[ot(l+d,0,e-1)*t+h]*r[d+n];c[l*t+h]=u}return c}function yf(s,t,e){let n=new Float32Array(t*e);for(let o=0;o<n.length;o++)n[o]=s[o]?0:1e9;let r=Pe,a=Pe*1.4142;for(let o=0;o<e;o++)for(let c=0;c<t;c++){let l=o*t+c;c>0&&(n[l]=Math.min(n[l],n[l-1]+r)),o>0&&(n[l]=Math.min(n[l],n[l-t]+r)),c>0&&o>0&&(n[l]=Math.min(n[l],n[l-t-1]+a)),c<t-1&&o>0&&(n[l]=Math.min(n[l],n[l-t+1]+a))}for(let o=e-1;o>=0;o--)for(let c=t-1;c>=0;c--){let l=o*t+c;c<t-1&&(n[l]=Math.min(n[l],n[l+1]+r)),o<e-1&&(n[l]=Math.min(n[l],n[l+t]+r)),c<t-1&&o<e-1&&(n[l]=Math.min(n[l],n[l+t+1]+a)),c>0&&o<e-1&&(n[l]=Math.min(n[l],n[l+t-1]+a))}return n}var Lh=class{constructor(t){let e=t.near;this.x0=e.x0,this.y0=e.y0,this.nx=Math.floor((e.x1-e.x0)/Pe)+1,this.ny=Math.floor((e.y1-e.y0)/Pe)+1;let i=this.nx*this.ny;this.h=new Float32Array(i),this.cls=new Uint8Array(i);for(let l=0;l<this.ny;l++)for(let h=0;h<this.nx;h++){let u=this.x0+h*Pe,d=this.y0+l*Pe,p=0;for(let f=-1;f<=1;f++)for(let x=-1;x<=1;x++)p+=e.height(u+f*30,d+x*30);this.h[l*this.nx+h]=p/9,this.cls[l*this.nx+h]=t.landClass(u,d)}this.hs=Ch(this.h,this.nx,this.ny,2),this.hs1=Ch(this.h,this.nx,this.ny,1),this.gx=new Float32Array(i),this.gy=new Float32Array(i),this.nrm=new Float32Array(i*3),this.lap=new Float32Array(i);for(let l=0;l<this.ny;l++)for(let h=0;h<this.nx;h++){let u=l*this.nx+h,d=(g,m,v)=>g[ot(v,0,this.ny-1)*this.nx+ot(m,0,this.nx-1)];this.gx[u]=(d(this.hs,h+1,l)-d(this.hs,h-1,l))/(2*Pe),this.gy[u]=(d(this.hs,h,l+1)-d(this.hs,h,l-1))/(2*Pe);let p=(d(this.h,h+1,l)-d(this.h,h-1,l))/(2*Pe),f=(d(this.h,h,l+1)-d(this.h,h,l-1))/(2*Pe),x=Math.hypot(p,f,1);this.nrm[u*3]=-p/x,this.nrm[u*3+1]=-f/x,this.nrm[u*3+2]=1/x,this.lap[u]=(d(this.hs1,h+1,l)+d(this.hs1,h-1,l)+d(this.hs1,h,l+1)+d(this.hs1,h,l-1)-4*d(this.hs1,h,l))/(Pe*Pe)}let n=new Uint8Array(i),r=new Uint8Array(i);for(let l=0;l<i;l++)n[l]=this.cls[l]===ye.SEA||this.h[l]<.05?1:0,r[l]=1-n[l];let a=yf(r,this.nx,this.ny),o=yf(n,this.nx,this.ny);this.sd=new Float32Array(i);for(let l=0;l<i;l++)this.sd[l]=n[l]?-a[l]:o[l];let c=Ch(this.sd,this.nx,this.ny,3);this.cx=new Float32Array(i),this.cy=new Float32Array(i);for(let l=0;l<this.ny;l++)for(let h=0;h<this.nx;h++){let u=l*this.nx+h,d=(g,m)=>c[ot(m,0,this.ny-1)*this.nx+ot(g,0,this.nx-1)],p=d(h+1,l)-d(h-1,l),f=d(h,l+1)-d(h,l-1),x=Math.hypot(p,f)||1;this.cx[u]=p/x,this.cy[u]=f/x}this.sea=n}inside(t,e){return t>=this.x0&&e>=this.y0&&t<=this.x0+(this.nx-1)*Pe&&e<=this.y0+(this.ny-1)*Pe}sample(t,e,i){let n=(e-this.x0)/Pe,r=(i-this.y0)/Pe;n=ot(n,0,this.nx-1.001),r=ot(r,0,this.ny-1.001);let a=n|0,o=r|0,c=n-a,l=r-o,h=o*this.nx+a,u=this.nx;return(t[h]*(1-c)+t[h+1]*c)*(1-l)+(t[h+u]*(1-c)+t[h+u+1]*c)*l}shadowed(t,e,i,n){if(n<=.01)return!0;let r=t%this.nx,a=t/this.nx|0,o=this.h[t]+5,c=Math.hypot(e,i)||1e-6,l=e/c,h=i/c,u=n/c;for(let d=Pe;d<6e3;d+=Pe){let p=Math.round(r+l*d/Pe),f=Math.round(a+h*d/Pe);if(p<0||f<0||p>=this.nx||f>=this.ny)return!1;if(this.h[f*this.nx+p]>o+u*d)return!0}return!1}pickSources(t=240,e=420,i=7){let n=Mf(i),r=[];for(let o=2;o<this.ny-2;o++)for(let c=2;c<this.nx-2;c++){let l=o*this.nx+c;if(this.sea[l]||this.sd[l]<120)continue;let h=0,u=0;for(let x=-1;x<=1;x++)for(let g=-1;g<=1;g++)h+=_f[this.cls[l+x*this.nx+g]]??.6,u++;h/=u;let d=ot(-this.lap[l]*900,0,1.5),p=Math.hypot(this.gx[l],this.gy[l]),f=h*(.3+d)*(.65+.35*Gt(.08,.45,p))*(.85+.3*n());r.push({k:l,i:c,j:o,score:f,e:h})}r.sort((o,c)=>c.score-o.score);let a=[];for(let o of r){if(a.length>=t)break;let c=this.x0+o.i*Pe,l=this.y0+o.j*Pe;if(a.some(u=>(u.x-c)**2+(u.y-l)**2<e*e))continue;let h=[];for(let u=-3;u<=3;u++)for(let d=-3;d<=3;d++){if(u*u+d*d>10)continue;let p=o.i+d,f=o.j+u;p<0||f<0||p>=this.nx||f>=this.ny||h.push(f*this.nx+p)}a.push({x:c,y:l,h:this.h[o.k],eff:o.e,cells:h,k:o.k,score:o.score})}return a}},Ph=class{constructor(t,e,i,n){this.src=t,this.x=t.x+(n()-.5)*60,this.y=t.y+(n()-.5)*60,this.z0=t.h,this.born=e,this.cutoff=null,this.flux=i,this.phase=n()*10,this.rmul=.85+.35*n(),this.cloud=null,this.id=Math.floor(n()*1e9)}},El=class{constructor(t,e,i=11){this.terrain=t,this.day=e,this.ta=new Lh(t),this.sources=this.ta.pickSources(),this.rnd=Mf(i);for(let n of this.sources)n.E=this.rnd()*.5,n.thr=1,n.insol=0,n.active=null,n.flux=0,n.top=0;this.thermals=[],this.clouds=[],this.t=0,this.insolTimer=0,this.lastSun=[0,0,0],this.diag=null,this.windShear=1,this.dryness=0,this.breeze={k:0,max:0}}updateInsolation(t){let[e,i,n]=t,r=this.ta;for(let a of this.sources){let o=0;for(let c of a.cells){let l=r.nrm[c*3]*e+r.nrm[c*3+1]*i+r.nrm[c*3+2]*n;l<=0||r.shadowed(c,e,i,n)||(o+=l*(_f[r.cls[c]]??.6)*(ey.has(r.cls[c])?.8+.35*this.dryness:1))}a.insol=o/a.cells.length}this.lastSun=[e,i,n]}meanWind(t,e){let i=(t+e)/2;return this.day.freeWind(i)}columnCenter(t,e,i){let n=t.rise||1.5,r=Math.max(0,e-t.z0),a=this.meanWind(t.z0,e);return i[0]=t.x+a[0]*r/n,i[1]=t.y+a[1]*r/n,i}update(t,e,i){this.t+=t;let n=this.day,r=this.diag;if(!r)return;this.insolTimer-=t;let a=Math.abs(e[0]-this.lastSun[0])+Math.abs(e[1]-this.lastSun[1])+Math.abs(e[2]-this.lastSun[2]);(this.insolTimer<=0||a>.02)&&(this.updateInsolation(e),this.insolTimer=90);let o=n.freeWind(1e3),c=Math.hypot(o[0],o[1]);this.windShear=1-.65*Gt(6,12,c);let l=1-.75*r.veil,h=Gt(1,15,Math.asin(ot(e[2],-1,1))/ft),u=this.breeze;for(let f of this.sources){let x=i?i(f.x,f.y):0,g=this.ta.sd[f.k],m=u.k*(1-Gt(600,1500+3500*u.k,g))*.75,v=.34*f.insol*l*h*(1-.85*x)*(1-m);f.flux=v;let M=ot((f.insol-.45)*2.2,-.6,1),b=r.T0+M-Ys*f.h/100-n.envT(f.h);if(f.active){f.E-=t/f.activeDur,(f.E<=0||b<.2)&&(f.active.cutoff=this.t,f.active=null,f.E=0);continue}if(b<.25||r.zi-f.h<180){f.E=Math.max(0,f.E-t/1200);continue}if(f.E+=v*t/(.34*.55*720),f.E>=f.thr){let w=new Ph(f,this.t,v,this.rnd),y=Math.min(r.zi+M*60,r.zi+120);w.top=y,w.lcl=r.lcl,w.cu=r.cu,w.cloudTop=r.cloudTop,w.wstar=Math.cbrt(.034*Math.max(v,.02)*Math.max(80,y-f.h))*this.windShear,w.rise=Math.max(.9,.62*w.wstar),f.active=w,f.activeDur=360+420*this.rnd(),f.E=1,f.thr=.75+.6*this.rnd(),this.thermals.push(w)}}let d=[];for(let f of this.thermals){f.top=Math.max(f.z0+100,r.zi),f.lcl=r.lcl,f.cu=r.cu,f.cloudTop=r.cloudTop;let x=f.z0+f.rise*(this.t-f.born),g=f.cutoff===null?f.z0:f.z0+f.rise*(this.t-f.cutoff);if(f.front=x,f.base=g,f.cu&&!f.cloud&&!f.noCloud&&x>=f.lcl-20){let m=[0,0];this.columnCenter(f,f.lcl,m);let v=ot(.25+f.flux*2.2+.4*r.spread+.25*Gt(300,1500,r.depth),.2,.95),M=this.clouds.find(_=>_.fed&&_.a>.2&&Math.hypot(_.x-m[0],_.y-m[1])<_.R*1.1);M?f.cloud=M:this.rnd()<v?(f.cloud={x:m[0],y:m[1],base:f.lcl,born:this.t,g:0,a:0,R:0,H:0,fed:!0,seed:f.id,Rmax:ot(90+.16*Math.min(r.depth,2500)+320*f.flux,80,480)*(1+1.5*r.spread),depth:r.depth},this.clouds.push(f.cloud)):f.noCloud=!0}if(f.cloud){let m=f.cloud;if(m.depth=r.depth,m.base=r.lcl,f.cutoff===null||g<f.lcl){let v=[0,0];this.columnCenter(f,f.lcl,v),m.x+=(v[0]-m.x)*Math.min(1,t/20),m.y+=(v[1]-m.y)*Math.min(1,t/20),m.fed=!0}else m.fed=!1}if(g>f.top+50){f.cloud&&(f.cloud.fed=!1);continue}d.push(f)}this.thermals=d;let p=[];for(let f of this.clouds){let x=n.freeWind(f.base+f.H*.4);f.fed||(f.x+=x[0]*t,f.y+=x[1]*t),f.fed?(f.g=Math.min(1,f.g+t/240),f.a=Math.min(1,f.a+t/120),f.dying=0):(f.dying=(f.dying||0)+t,f.dying>120&&(f.a-=t/(240+260*r.spread)),f.g=Math.min(1.25,f.g+t/(900/(.3+r.spread)))),f.R=f.Rmax*(.25+.75*f.g),f.H=Math.max(40,Math.min(f.depth,3500)*Math.pow(Math.min(f.g,1),.7)),(f.a>0||f.fed)&&p.push(f)}this.clouds=p}vertical(t,e,i,n){let r=0,a=[0,0],o=this.t,c=0;for(let l of this.thermals){if(Math.abs(l.x-t)>4500||Math.abs(l.y-e)>4500)continue;let h=Math.max(l.z0,l.base),u=l.cu?Math.max(l.front,0):Math.min(l.front,l.top);if(i<h-30||i>u+60)continue;let d=l.cu?l.lcl:l.top,p=Math.max(60,d-l.z0),f=ot((i-l.z0)/p,0,1.4);this.columnCenter(l,Math.min(i,d+200),a);let x=Math.hypot(t-a[0],e-a[1]),g=.102*Math.cbrt(Math.min(f,1))*(1-.25*Math.min(f,1))*p,m=ot(1*g+25,30,180)*l.rmul;if(x>m*3.4)continue;let v,M=l.cloud?ot(l.cloud.g*1.4,0,1)*l.cloud.a:0;if(f<=1){if(v=1.6*Math.cbrt(Math.max(f,.004))*(1-.88*f*f),l.cu&&l.cloud){let L=M*ot(l.cloud.depth/1400,.25,1.2)*Gt(.72,1,f);v+=.75*L,c=Math.max(c,L)}}else if(l.cu&&l.cloud&&i<l.lcl+l.cloud.H){let L=(i-l.lcl)/Math.max(50,l.cloud.H);v=(.6+.5*ot(l.cloud.depth/1500,0,1))*(1-L)*M+.1}else v=.19*Math.max(0,1-(f-1)*6);let _=Gt(h-30,h+40,i)*(1-Gt(u-40,u+60,i)),b=o-l.born,w=.88+.12*Math.sin(o*.21+l.phase)*Math.sin(o*.053+l.phase*2),y=1.8*l.wstar*v*_*w*Gt(0,60,b),T=x/m;r+=y*(Math.exp(-T*T)-.15*Math.exp(-((T-2.1)**2)/.8)),T<2&&(r+=.22*y*Math.sin(o*1.9+t*.05+l.phase)*Math.sin(o*1.3-e*.04)*Gt(.3,1.2,T))}return n&&(n.v=c),r}cloudDensity(t,e,i){let n=0;for(let r of this.clouds){if(i<r.base-5||i>r.base+r.H+20)continue;let a=(i-r.base)/Math.max(r.H,1),o=r.R*Math.pow(Math.max(.05,1-a*a),.5),c=Math.hypot(t-r.x,e-r.y);c<o&&(n=Math.max(n,r.a*Gt(o,o*.6,c)))}return n}shadeAt(t,e,i){let[n,r,a]=i;if(a<.05)return 1;let o=0,c=Math.max(this.terrain.height(t,e),0);for(let l of this.clouds){let h=l.base+l.H*.3-c;if(h<=0)continue;let u=t+n/a*h,d=e+r/a*h,p=Math.hypot(u-l.x,d-l.y);p<l.R&&(o=Math.max(o,l.a*Gt(l.R,l.R*.55,p)*ot(.5+l.H/600,.5,1)))}return o}};var Li={NONE:0,TREE:1,BUILDING:2,URBAN:3},Al=new Uint8Array(512);{let s=1234567,t=Array.from({length:256},(e,i)=>i);for(let e=255;e>0;e--){s=s*16807%2147483647;let i=s%(e+1);[t[e],t[i]]=[t[i],t[e]]}for(let e=0;e<512;e++)Al[e]=t[e&255]}var Ih=s=>s*s*(3-2*s);function bf(s,t,e){let i=Math.floor(s),n=Math.floor(t),r=Math.floor(e),a=Ih(s-i),o=Ih(t-n),c=Ih(e-r),l=i&255,h=n&255,u=r&255,d=(w,y,T)=>Al[Al[Al[w]+y]+T]/127.5-1,p=l+1&255,f=h+1&255,x=u+1&255,g=d(l,h,u)+(d(p,h,u)-d(l,h,u))*a,m=d(l,f,u)+(d(p,f,u)-d(l,f,u))*a,v=d(l,h,x)+(d(p,h,x)-d(l,h,x))*a,M=d(l,f,x)+(d(p,f,x)-d(l,f,x))*a,_=g+(m-g)*o,b=v+(M-v)*o;return _+(b-_)*c}function Pi(s,t,e){return(bf(s,t,e)+.5*bf(s*2.03+17.1,t*2.03-9.3,e*2.03+4.7))*2.41}var Rl=class{constructor(t){this.terrain=t;let e=5;this.d=e,this.x0=wi.x0,this.y0=wi.y0,this.nx=Math.ceil((wi.x1-wi.x0)/e),this.ny=Math.ceil((wi.y1-wi.y0)/e),this.h=new Uint8Array(this.nx*this.ny),this.k=new Uint8Array(this.nx*this.ny),this.buildings=0,this.fillFromLandcover()}inside(t,e){return t>=this.x0&&e>=this.y0&&t<this.x0+this.nx*this.d&&e<this.y0+this.ny*this.d}fillFromLandcover(){let t=this.terrain,e=t.near;for(let i=0;i<this.ny;i++){let n=this.y0+(i+.5)*this.d,r=Math.round((n-e.y0)/e.dx);for(let a=0;a<this.nx;a++){let o=this.x0+(a+.5)*this.d,c=Math.round((o-e.x0)/e.dx),l=t.landcover[r*e.nx+c],h=i*this.nx+a,u=(a*73856093^i*19349663)&1023;l===ye.WOOD?(this.h[h]=7+u%6,this.k[h]=Li.TREE):l===ye.TOWN?(this.h[h]=6,this.k[h]=Li.URBAN):(this.h[h]=0,this.k[h]=0)}}}setBuildings(t){for(let i=0;i<this.k.length;i++)this.k[i]===Li.URBAN&&(this.k[i]=0,this.h[i]=0);let e=this.d;for(let i of t){let n=i.ring,r=1/0,a=-1/0,o=1/0,c=-1/0;for(let x=0;x<n.length;x+=2)r=Math.min(r,n[x]),a=Math.max(a,n[x]),o=Math.min(o,n[x+1]),c=Math.max(c,n[x+1]);let l=Math.max(0,Math.floor((r-this.x0)/e)),h=Math.min(this.nx-1,Math.floor((a-this.x0)/e)),u=Math.max(0,Math.floor((o-this.y0)/e)),d=Math.min(this.ny-1,Math.floor((c-this.y0)/e)),p=Math.min(255,Math.round(i.h)),f=0;for(let x=u;x<=d;x++){let g=this.y0+(x+.5)*e;for(let m=l;m<=h;m++){let v=this.x0+(m+.5)*e;if(iy(v,g,n)){let M=x*this.nx+m;(this.k[M]!==Li.BUILDING||this.h[M]<p)&&(this.h[M]=p,this.k[M]=Li.BUILDING),f++}}}if(!f&&l<=h&&u<=d){let x=(u+d>>1)*this.nx+(l+h>>1);this.h[x]=Math.max(this.h[x],p),this.k[x]=Li.BUILDING}}this.buildings=t.length}at(t,e,i){if(this.inside(t,e)){let r=Math.floor((e-this.y0)/this.d)*this.nx+Math.floor((t-this.x0)/this.d);return i.h=this.h[r],i.k=this.k[r],i}let n=this.terrain.landClass(t,e);return n===ye.WOOD?(i.h=9,i.k=Li.TREE):n===ye.TOWN?(i.h=6,i.k=Li.URBAN):(i.h=0,i.k=0),i}buildingHeight(t,e){if(!this.inside(t,e))return 0;let i=Math.floor((e-this.y0)/this.d)*this.nx+Math.floor((t-this.x0)/this.d);return this.k[i]===Li.BUILDING?this.h[i]:0}};function iy(s,t,e){let i=!1;for(let n=0,r=e.length-2;n<e.length;r=n,n+=2){let a=e[n],o=e[n+1],c=e[r],l=e[r+1];o>t!=l>t&&s<(c-a)*(t-o)/(l-o+1e-12)+a&&(i=!i)}return i}var ia=[];for(let s=3;s<60;s+=4)ia.push(s);for(let s=62;s<160;s+=8)ia.push(s);for(let s=165;s<=320;s+=15)ia.push(s);var Sf=[4,9,14,20,27,35];function Dh(s,t,e,i,n,r,a,o,c){c.sig=0,c.def=0,c.wm=0,c.H=0,c.kind=0,c.L=10;let l=Math.hypot(r,a);if(l<.8)return c;let h=r/l,u=a/l,d={h:0,k:0},p=7*o;for(let f=0;f<ia.length;f++){let x=ia[f],g=e-h*x,m=i-u*x;s.at(g,m,d);let v=d.h;if(v<2.5||x>26*v)continue;let M=n-Math.max(t.height(g,m),0),_=v*(1.15+.85*Gt(0,5,x/v)-.35*Gt(8,25,x/v));if(M>_||M<-2)continue;let b=x/v,w=d.k===Li.BUILDING?1:d.k===Li.URBAN?.75:.6,y=1-Gt(.55*_,_,M),T=.42*l*Math.exp(-b/p)*y*w;T>c.sig&&(c.sig=T,c.H=v,c.kind=d.k,c.L=ot(.7*v,4,22)),c.def=Math.max(c.def,.75*Math.exp(-b/(3.5*o))*y*w),c.wm=Math.min(c.wm,-.2*l*Math.exp(-(((b-2.2)/1.4)**2))*y*w)}for(let f=0;f<Sf.length;f++){let x=Sf[f],g=e+h*x,m=i+u*x;s.at(g,m,d);let v=d.h;if(v<4||d.k===Li.TREE||x>2*v)continue;let M=n-Math.max(t.height(g,m),0);M>1.4*v||M<0||(c.wm=Math.max(c.wm,.25*l*(1-x/(2*v))*(1-Gt(.8*v,1.4*v,M))))}return c}var Cl=class{constructor(t,e,i=256,n=10){this.atmo=t,this.N=i,this.cell=n,this.data=new Uint8Array(i*i),this.tex=new ci(this.data,i,i,Dn,Be),this.tex.magFilter=xe,this.tex.minFilter=xe,this.tex.needsUpdate=!0,this.u=e,this.u.uWake.value=this.tex,this.on=!1,this.row=0,this.cx=0,this.cy=0,this.wk={sig:0,def:0,wm:0,H:0,kind:0,L:10},this.w={u:0,v:0}}toggle(t=!this.on){return this.on=t,this.u.uWakeBox.value.w=t?1:0,this.row=0,this.fresh=!1,t}update(t,e){if(!this.on)return;let i=this.N,n=this.cell,r=this.atmo,a=r.terrain;this.row===0&&(this.cx=Math.round(t/50)*50,this.cy=Math.round(e/50)*50,this.x0=this.cx-i*n/2,this.y0=this.cy-i*n/2);let o=6;for(let c=0;c<o&&this.row<i;c++,this.row++){let l=this.y0+(this.row+.5)*n;for(let h=0;h<i;h++){let u=this.x0+(h+.5)*n,d=Math.max(a.height(u,l),0);r.windAt(u,l,d+10,this.w);let p=0;r.obstacles&&(p=Dh(r.obstacles,a,u,l,d+8,this.w.u,this.w.v,r.stab,this.wk).sig);let f=r.dynamic(u,l,d+15,this.w),x=.32*(f.U||0)*f.lee*r.stabRotor*(.35+.65*f.sep);p=Math.sqrt(p*p+x*x)*r.turbScale,this.data[this.row*i+h]=Math.min(255,Math.round(p/2.5*255))}}this.row>=i&&(this.tex.needsUpdate=!0,this.u.uWakeBox.value.set(this.x0,this.y0,i*n,1),this.row=0,this.fresh=!0)}};var Ll=class{constructor(t,e){this.terrain=t,this.day=e,this.field=new El(t,e),this.ta=this.field.ta,this.sun=[0,0,1],this.sunElev=45,this.doy=120,this.acc=0,this.diagTimer=0,this.diag=e.diag(),this.field.diag=this.diag,this.br={k:0,max:0},this.tmp={u:0,v:0},this.tmpLow={u:0,v:0},this.obstacles=null,this.turbScale=1,this.stab=1,this.stabRotor=1,this.adv=[0,0],this.wake={sig:0,def:0,wm:0,H:0,kind:0,L:10},this.turb={sO:0,LO:10,sR:0,sM:0}}setTime(t,e,i,n,r){this.day.minutes=t,this.day.sunElev=i,this.sun=e,this.sunElev=i,this.doy=n,this.field.dryness=r}refreshDiag(){this.diag=this.day.diag(this.day.minutes,this.sunElev),this.field.diag=this.diag,this.br=this.day.breeze(this.day.minutes,this.doy),this.field.breeze=this.br;let t=this.diag.wstar||0;this.stab=ot(1.3-.22*t+.3*this.br.k,.7,1.6),this.stabRotor=ot(1.35-.18*t,.8,1.5)}stepField(t){this.diagTimer-=t,this.diagTimer<=0&&(this.refreshDiag(),this.diagTimer=8),this.field.update(t,this.sun,(e,i)=>this.field.shadeAt(e,i,this.sun))}update(t){let e=this.day.surfaceWind();this.adv[0]+=e[0]*t,this.adv[1]+=e[1]*t,this.acc+=t;let i=0;for(;this.acc>=.5&&i<8;)this.acc-=.5,this.stepField(.5),i++}prewarm(t,e,i=30){this.field.thermals=[],this.field.clouds=[];for(let r of this.field.sources)r.active=null,r.E=Math.random()*.8;let n=5;for(let r=-i*60;r<=0;r+=n){let a=t+r/60,o=e(a);this.setTime(a,o.sun,o.elev,this.doy,this.field.dryness),r===-i*60&&this.refreshDiag(),this.stepField(n)}this.refreshDiag()}breezeAt(t,e,i,n){n.u=0,n.v=0,n.w=0;let r=this.br.k;if(r<.02||!this.ta.inside(t,e))return n;let a=this.ta,o=a.sample(a.sd,t,e),c=1500+4500*r,l=o<0?Gt(-6e3,-300,o):1-Gt(.3*c,c,o),h=250+450*r,u;i<.6*h?u=1:i<h?u=1-(i-.6*h)/(.4*h):i<2.2*h?u=-.25*Math.sin(Math.PI*(i-h)/(1.2*h)):u=0;let d=this.terrain.height(t,e)+i,p=this.br.max*l*u*(1-.7*Gt(350,1e3,d));return n.u=p*a.sample(a.cx,t,e),n.v=p*a.sample(a.cy,t,e),i<1e3&&(n.w=.9*r*Math.exp(-(((o-c)/450)**2))),n}windAt(t,e,i,n){let r=this.day,a=this.terrain.height(t,e),o=a<.05,c=Math.max(i-Math.max(a,0),.5),l=o?5e-4:.25,h=Math.min(1.6,Math.log(c/l+1)/Math.log(10/l+1)),u=r.surfaceWind(),d=r.freeWind(i),p=Gt(120,450,c);n.u=u[0]*h*(1-p)+d[0]*p,n.v=u[1]*h*(1-p)+d[1]*p;let f=this.breezeAt(t,e,c,this.tmp);return n.u+=f.u,n.v+=f.v,n.front=f.w,n.agl=c,n}dynamic(t,e,i,n){let r=this.ta;if(!r.inside(t,e))return{w:0,lee:0};let a=r.sample(r.gx,t,e),o=r.sample(r.gy,t,e),c=Math.max(r.sample(r.hs,t,e),0),l=Math.max(i-c,0),h=this.windAt(t,e,c+80,{u:0,v:0}),u=h.u*a+h.v*o,d=Math.hypot(h.u,h.v),p=u>0?.55*u*Math.exp(-l/170):.7*u*Math.exp(-l/260);p=ot(p,-3.5,4);let f=d>1?ot(-u/(.22*d),0,1)*Math.exp(-l/320):0,x=Gt(.2,.55,Math.hypot(a,o));return{w:p,lee:f,U:d,sep:x}}vertical(t,e,i){let n=this.diag,r=this.field.vertical(t,e,i);return i<n.zi&&n.wstar>.3&&(r-=.12*n.wstar*(1-Gt(n.zi-150,n.zi,i))),r}airAt(t,e,i,n,r){this.windAt(t,e,i,r);let a=this.dynamic(t,e,i,r),o={v:0},c=this.field.vertical(t,e,i,o),l=this.diag;i<l.zi&&l.wstar>.3&&(c-=.12*l.wstar*(1-Gt(l.zi-150,l.zi,i))),c+=a.w+r.front;let h=this.turbScale,u=Math.hypot(r.u,r.v),d=this.turb,p=this.wake;if(p.sig=0,p.def=0,p.wm=0,p.kind=0,h>0&&this.obstacles&&r.agl<85){let m=this.windAt(t,e,Math.max(this.terrain.height(t,e),0)+10,this.tmpLow);Dh(this.obstacles,this.terrain,t,e,i,m.u,m.v,this.stab,p),r.u*=1-.9*p.def*Math.min(1,h),r.v*=1-.9*p.def*Math.min(1,h),c+=p.wm*h}d.sO=p.sig*h,d.LO=p.L,d.sR=h*.32*(a.U||u)*a.lee*this.stabRotor*(.35+.65*a.sep);let f=i<l.zi?Gt(25,160,r.agl):0;d.sM=h*(.08*u*Math.exp(-r.agl/70)+.2*(l.wstar||0)*f);let x=this.adv[0],g=this.adv[1];if(d.sO>.01){let m=d.LO,v=(t-x)/m,M=(e-g)/m,_=i/m*1.3+n*.35;c+=d.sO*.8*Pi(v,M,_),r.u+=d.sO*Pi(v+31.7,M,_),r.v+=d.sO*Pi(v,M-23.1,_)}if(d.sR>.01){let m=(t-x)/38,v=(e-g)/38,M=i/30+n*.12;c+=d.sR*Pi(m+101,v,M),r.u+=d.sR*.8*Pi(m,v+57,M),r.v+=d.sR*.8*Pi(m-77,v,M)}if(d.sM>.01){let m=(t-x)/24,v=(e-g)/24,M=i/20+n*.2;c+=d.sM*.7*Pi(m-200,v,M),r.u+=d.sM*.6*Pi(m,v+300,M)}return r.turb=Math.sqrt(d.sO*d.sO+d.sR*d.sR+d.sM*d.sM),r.wakeKind=d.sO>.4?p.kind:0,r.rotor=d.sR,r.w=c,r.suck=o.v,r.lee=a.lee,r}gustTip(t,e,i,n){let r=this.turb,a=this.adv[0],o=this.adv[1],c=0;if(r.sO>.01){let l=r.LO;c+=r.sO*.8*Pi((t-a)/l,(e-o)/l,i/l*1.3+n*.35)}return r.sR>.01&&(c+=r.sR*Pi((t-a)/38+101,(e-o)/38,i/30+n*.12)),r.sM>.01&&(c+=r.sM*.7*Pi((t-a)/24-200,(e-o)/24,i/20+n*.2)),c}cloudDensity(t,e,i){return this.field.cloudDensity(t,e,i)}surfaceWind(t,e){let i={u:0,v:0};return this.windAt(t,e,Math.max(this.terrain.height(t,e),0)+6,i),i}};var On=.2777777777777778,Ie={ena:{id:"ena",label:"EN-A",name:"EN-A scuola/intermedia",vmin:24*On,vms:31*On,vtrim:37*On,vmax:48*On,wbrake:1.8,wmin:1.1,wmax:2.05,bankMax:48,tauBank:1.2,tauSpeed:1.8,flatYaw:.2,stallTime:2,pitchDamp:1.6,span:11,rootChord:2.85,tipChord:.95,arcDeg:50,lines:7.2,cells:38,dyn:{m:95,mw:12,S:26,a:3.4,alpha0:-.03,alphaTrim:8.5,barDeg:6,brakeDeg:4,SCdp:.45,CD0:.03,Ki:.07,bStall:.85,brakeExp:1.25,Cq:1300,Ix:1.25,rollW:1.55,rollZ:.32,wsBank:10,sepT:.55,kd:.5,surgeCol:.35,marginA:11.2,marginF:10.8,colYaw:1.3,colBank:60,hold:.7,tauOpen:.9,tauFront:.6,cravP:0,frontToAsym:.15,bSpinTrim:.97,bSpinSlowDrop:.27,spinT:.65,spinRate:1.9,spinExit:.6,spiralLock:0,surge:1,recover:.9,earsTau:1,rollTau:2.6,rollEnMax:1.45,spiralIn:.45,spiralTau:2.6,spiralOut:2.2,unloadDeg:16,bstSlow:.6,SCb:27,bstOpen:.55},colors:[15922423,2060233,15922423,15909424],pilotColor:2896960},enc:{id:"enc",label:"EN-C",name:"EN-C sportiva",vmin:25*On,vms:33*On,vtrim:39*On,vmax:57*On,wbrake:1.85,wmin:1,wmax:2.35,bankMax:56,tauBank:.75,tauSpeed:1.4,flatYaw:.1,stallTime:1.2,pitchDamp:1.1,span:12.2,rootChord:2.45,tipChord:.65,arcDeg:44,lines:7.5,cells:52,dyn:{m:95,mw:10,S:22.5,a:3.6,alpha0:-.03,alphaTrim:8,barDeg:7.5,brakeDeg:4,SCdp:.36,CD0:.026,Ki:.06,bStall:.78,brakeExp:1.25,Cq:650,Ix:1.2,rollW:1.8,rollZ:.26,wsBank:14,sepT:.32,kd:.32,surgeCol:.8,marginA:10,marginF:9.5,colYaw:2.3,colBank:85,hold:1.6,tauOpen:2,tauFront:1,cravP:.3,frontToAsym:.4,bSpinTrim:.9,bSpinSlowDrop:.3,spinT:.35,spinRate:2.7,spinExit:.9,spiralLock:.97,surge:1.6,recover:1.3,earsTau:1.6,rollTau:2.4,rollEnMax:1.5,spiralIn:.5,spiralTau:2,spiralOut:2.4,unloadDeg:16,bstSlow:.5,SCb:23,bstOpen:.45},colors:[14036783,16119285,1908001,14036783],pilotColor:2237996}};for(let s of Object.values(Ie))s.kL=(s.wbrake-s.wmin)/(s.vms-s.vmin)**2,s.kR=(s.wmax-s.wmin)/(s.vmax-s.vms)**2;var Js=1.225;function Nh(s){return Js*Math.pow(Math.max(.2,1-22558e-9*s),4.2559)}function ny(s,t){let e=s.dyn;return t<=e.bStall?s.vtrim-(s.vtrim-s.vmin)*Math.pow(t/e.bStall,e.brakeExp):s.vmin}function sy(s){let t=s.dyn,e=9.81;t.hp=t.mw/t.m*s.lines,t.hw=s.lines-t.hp,t.I=((t.m-t.mw)*t.hp*t.hp+t.mw*t.hw*t.hw)*t.Ix,t.chord=t.S/s.span,t.halfSpan=s.span/2,t.swingL=t.swingL??.3*s.lines,t.appTau=t.appTau??.4;let i=41,n={c:[],V:[],gam:[],th:[],thR:[],alpha:[],dCL:[],dCD:[]},r=t.m*e,a=l=>{let h;l<0?h=s.vtrim+-l*(s.vmax-s.vtrim):h=ny(s,Math.min(l,t.bStall));let u=na(s,h),d=-Math.asin(Math.min(.9,u/h)),p=.5*Js*h*h,f=p*t.SCdp,x=r*Math.cos(d),g=Math.max(.004*p*t.S,r*Math.sin(-d)-f),m=[Math.cos(d),Math.sin(d)],v=[-Math.sin(d),Math.cos(d)],M=[x*v[0]-g*m[0],x*v[1]-g*m[1]],_=[-f*m[0],-f*m[1]],b=[t.hw*M[0]-t.hp*_[0],t.hw*M[1]-t.hp*_[1]],w=Math.atan2(-b[0],b[1]);return{V:h,gam:d,th:w,CLreq:x/(p*t.S),CDreq:g/(p*t.S)}},o=a(0);t.thRig0=t.alphaTrim*Math.PI/180-o.th+o.gam;let c=Math.PI/180;for(let l=0;l<i;l++){let h=-1+2*l/(i-1),u=a(h),d=h>t.bStall?(h-t.bStall)/(1-t.bStall):0,p=t.thRig0+(h<0?h*t.barDeg:Math.min(h,1)*t.brakeDeg+d*4)*c,f=u.th+p-u.gam,x=u.CLreq-t.a*(f-t.alpha0),g=u.CDreq-(t.CD0+t.Ki*u.CLreq*u.CLreq);if(h>t.bStall){let m=n.c.findIndex(M=>M>=t.bStall-1e-9),v=m>=0?m:n.c.length-1;x=n.dCL[v],g=n.dCD[v]+d*.12}n.c.push(h),n.V.push(u.V),n.gam.push(u.gam),n.th.push(u.th),n.thR.push(p),n.alpha.push(f),n.dCL.push(x),n.dCD.push(g)}t.tab=n,t.CLmax=2*r/(Js*t.S*(.965*s.vmin)**2),t.alphaEq0=n.alpha[(i-1)/2],t.alphaColA=t.alphaEq0-t.marginA*c,t.alphaColF=t.alphaEq0-t.marginF*c}function di(s,t,e){let i=s.tab,n=i.c.length,r=(Math.max(-1,Math.min(1,e))+1)/2*(n-1),a=Math.min(n-2,Math.floor(r)),o=r-a;return i[t][a]*(1-o)+i[t][a+1]*o}function na(s,t){if(t>=s.vms)return s.wmin+s.kR*(t-s.vms)**2;let e=s.vms-t,i=s.wmin+s.kL*e*e;return t<s.vmin&&(i+=(s.vmin-t)*1.6),i}function wf(s){return na(s,s.vtrim)}function Fh(s){let t={v:s.vtrim,ld:0};for(let e=s.vmin;e<=s.vmax;e+=.02){let i=e/na(s,e);i>t.ld&&(t={v:e,ld:i})}return t}function Tf(s,t){let e=s.getContext("2d"),i=window.devicePixelRatio||1,n=s.clientWidth||260,r=s.clientHeight||120;s.width=n*i,s.height=r*i,e.setTransform(i,0,0,i,0,0),e.clearRect(0,0,n,r);let a=20,o=60,c=2.6,l={l:28,r:8,t:8,b:20},h=f=>l.l+(f-a)/(o-a)*(n-l.l-l.r),u=f=>l.t+f/c*(r-l.t-l.b);e.strokeStyle="rgba(255,255,255,0.15)",e.lineWidth=1,e.font="10px system-ui, sans-serif",e.fillStyle="rgba(255,255,255,0.55)";for(let f=20;f<=60;f+=10)e.beginPath(),e.moveTo(h(f),l.t),e.lineTo(h(f),r-l.b),e.stroke(),e.fillText(String(f),h(f)-6,r-6);for(let f=0;f<=2.5;f+=.5)e.beginPath(),e.moveTo(l.l,u(f)),e.lineTo(n-l.r,u(f)),e.stroke(),e.fillText(f.toFixed(1),2,u(f)+3);let d=Fh(t);e.strokeStyle="rgba(120,200,255,0.5)",e.setLineDash([4,3]),e.beginPath(),e.moveTo(h(a),u(a/3.6/d.ld)),e.lineTo(h(o),u(o/3.6/d.ld)),e.stroke(),e.setLineDash([]),e.strokeStyle="#ffd25a",e.lineWidth=2,e.beginPath();for(let f=t.vmin;f<=t.vmax+1e-6;f+=.05){let x=h(f*3.6),g=u(na(t,f));f===t.vmin?e.moveTo(x,g):e.lineTo(x,g)}e.stroke();let p=(f,x)=>{let g=h(f*3.6),m=u(na(t,f));e.fillStyle="#fff",e.beginPath(),e.arc(g,m,3,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255,255,255,0.8)",e.fillText(x,g+4,m-4)};p(t.vms,"min"),p(t.vtrim,"trim"),p(t.vmax,"max")}for(let s of Object.values(Ie))sy(s);var ry=1/120,ay=new Set(["terrain","atmo","sites","powerlines","obstacles","listeners","wing","takeoff","track","hist","input","air","stats","events","result","pumps","openEv"]),sa=(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2],Uh=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],ls=class{constructor(t,e,i,n){this.terrain=t,this.atmo=e,this.sites=i,this.powerlines=n,this.obstacles=null,this.listeners={},this.air={u:0,v:0,w:0},this.state="idle",this.incidents=1,this.seed=12345}on(t,e){var i;((i=this.listeners)[t]||(i[t]=[])).push(e)}emit(t,e){(this.listeners[t]||[]).forEach(i=>i(e))}rand(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}reset(t,e,i){this.wing=t,this.takeoff=e;let n=t.dyn,r=i*ft,a=Math.sin(r),o=Math.cos(r),c=22;this.x=e.x+a*c,this.y=e.y+o*c,this.z=Math.max(e.h+2.5,this.terrain.height(this.x,this.y)+4.5),this.psi=r,this.phi=0,this.p=0,this.pitch=di(n,"th",0),this.q=0;let l=t.vtrim*Math.sqrt(Js/Nh(this.z)),h=di(n,"gam",0);this.atmo.airAt(this.x,this.y,this.z,0,this.air),this.vx=l*Math.cos(h)*a+this.air.u,this.vy=l*Math.cos(h)*o+this.air.v,this.vz=l*Math.sin(h),this.V=l,this.alpha=di(n,"alpha",0),this.alphaS=.4,this.n=1,this.sink=-this.vz,this.yawRate=0,this.t=0,this.state="flying",this.trackTimer=0,this.track=[{x:this.x,y:this.y,z:this.z,t:0,vz:0}],this.stats={maxZ:this.z,minZ:this.z,dist:0,startZ:this.z,climbGain:0,maxVario:0,minVario:0,maxG:1},this.result=null,this.vario=0,this.inCloud=0,this.input={bL:0,bR:0,bar:0,ws:0},this.hist=[],this.histTimer=0,this.sep=!1,this.sepK=0,this.stallT=0,this.recT=0,this.deepT=0,this.grace=0,this.spin=0,this.spinTL=0,this.spinTR=0,this.spinExitT=0,this.kL=0,this.kR=0,this.kF=0,this.kLt=0,this.kRt=0,this.kFt=0,this.phL="",this.phR="",this.phF="",this.cravL=!1,this.cravR=!1,this.colTL=0,this.colTR=0,this.colTF=0,this.openMul=1,this.ears=0,this.earsOn=!1,this.reserve=0,this.reserveT=0,this.extraBank=0,this.ws=0,this.nL=0,this.nR=0,this.nC=0,this.surgeT=0,this.bPrevL=0,this.bPrevR=0,this.bRateL=0,this.bRateR=0,this.mode="normale",this.pumps={L:{down:!1,last:-9,count:0},R:{down:!1,last:-9,count:0}},this.events=[],this.openEv={},this.aL=0,this.aR=0,this.aTL=0,this.aTR=0,this.bB=0,this.bst=!1,this.bstT=0,this.bstRel=0,this.kB=0,this.deepLock=!1,this.Vroll=l,this.unload=0,this.unloadSide=0,this.bankT=0}snapshot(){let t={};for(let e of Object.keys(this)){if(ay.has(e))continue;let i=this[e];(i===null||typeof i!="object")&&(t[e]=i)}return t.trackLen=this.track.length,t.evLen=this.events.length,t.stats={...this.stats},t.pumps=JSON.parse(JSON.stringify(this.pumps)),t.openEv={...this.openEv},t}restore(t){for(let e of Object.keys(t))e==="trackLen"||e==="evLen"||e==="stats"||e==="pumps"||e==="openEv"||(this[e]=t[e]);this.track.length=Math.min(this.track.length,t.trackLen),this.events.length=Math.min(this.events.length,t.evLen),this.stats={...t.stats},this.pumps=JSON.parse(JSON.stringify(t.pumps)),this.openEv={...t.openEv},this.state="flying",this.result=null,this.hist=this.hist.filter(e=>e.t<=t.t)}rewind(t=10){if(!this.hist.length)return null;let e=this.t-t,i=this.hist[0];for(let n of this.hist)n.t<=e&&(i=n);return this.restore(i),i}toggleEars(){return this.reserve||this.state!=="flying"?!1:(this.earsOn=!this.earsOn,this.emit("ears",this.earsOn),this.earsOn)}throwReserve(){return this.reserve||this.state!=="flying"?!1:(this.reserve=1,this.reserveT=0,this.event("emergenza"),this.emit("reserve",1),!0)}step(t,e){if(this.state!=="flying")return;this.input=e;let i=Math.min(t,.7);for(;i>1e-6;){let n=Math.min(ry,i);if(this.integrate(n,e),i-=n,this.state!=="flying")break}}event(t,e=0,i={}){let n={t:this.t,type:t,side:e,z:this.z,psi:this.psi,...i};return this.events.push(n),n}pump(t,e){let i=this.pumps[t];!i.down&&e>.45?i.down=!0:i.down&&e<.2&&(i.down=!1,i.last=this.t,i.count++)}pumping(t){return this.t-this.pumps[t].last<1.6}integrate(t,e){let i=this.wing,n=i.dyn,r=this.incidents,a=e.bL||0,o=e.bR||0;this.pump("L",a),this.pump("R",o),this.bRateL=Le(this.bRateL,(a-this.bPrevL)/t,.12,t),this.bRateR=Le(this.bRateR,(o-this.bPrevR)/t,.12,t),this.bPrevL=a,this.bPrevR=o;let c=ot(1-1.3*this.kL,.12,1),l=ot(1-1.3*this.kR,.12,1),h=this.reserve===2?0:a*c,u=this.reserve===2?0:o*l,d=(h+u)/2,p=u-h,x=(this.reserve?0:e.bar||0)*(1-ot(d*3,0,1)),g=ot(d-x,-1,1);this.ws=Le(this.ws,e.ws||0,.35,t);let m=this.reserve?0:e.aL||0,v=this.reserve?0:e.aR||0,M=this.reserve?0:e.bB||0;this.aL=m,this.aR=v,this.bB=M,e.ears!==void 0&&!!e.ears!==this.earsOn&&!this.reserve&&this.toggleEars(),this.ears=Le(this.ears,this.earsOn?1:0,this.earsOn?.6:n.earsTau,t),this.reserve===1&&(this.reserveT+=t,this.reserveT>2.4&&(this.reserve=2,this.emit("reserve",2))),this.atmo.airAt(this.x,this.y,this.z,this.t,this.air);let _=this.air,b=Nh(this.z),w=Math.sin(this.psi),y=Math.cos(this.psi),T=[w,y,0],L=[y,-w,0],R=Math.cos(this.phi),N=Math.sin(this.phi),F=Math.cos(this.pitch),k=Math.sin(this.pitch),C=[N*L[0],N*L[1],R],z=[R*L[0],R*L[1],-N],V=[F*C[0]-k*T[0],F*C[1]-k*T[1],F*C[2]],G=[F*T[0]+k*C[0],F*T[1]+k*C[1],k*C[2]],Z=[this.vx-_.u,this.vy-_.v,this.vz-_.w],H=[Z[0]-n.hw*this.q*G[0],Z[1]-n.hw*this.q*G[1],Z[2]-n.hw*this.q*G[2]],q=[Z[0]+n.hp*this.q*G[0],Z[1]+n.hp*this.q*G[1],Z[2]+n.hp*this.q*G[2]],tt=sa(H,G),ct=sa(H,V),It=sa(H,z),W=Math.max(.5,Math.hypot(tt,ct)),D=di(n,"thR",g),vt=Math.atan2(-ct,tt)+D,Et=di(n,"dCL",g),lt=di(n,"dCD",g),et=n.alpha0+(n.CLmax-Et)/n.a-this.ears*4*ft;if(this.alpha=vt,this.alphaS=et,this.V=W,this.slip=ot(Math.atan2(It,Math.max(2,tt)),-1.1,1.1),!this.bst)M>.55&&!this.spin&&!this.sep&&this.reserve===0?(this.bstT+=t,this.bstT>.3&&(this.bst=!0,this.bstT=0,this.bstRel=0,this.kL=this.kR=this.kF=0,this.phL=this.phR=this.phF="",this.openEv.bst=this.event("stalloB"),this.emit("bstall"))):this.bstT=Math.max(0,this.bstT-t);else if(M<.5?this.bstRel+=t:this.bstRel=0,M<.15){let j=this.bstRel>n.bstSlow;this.bst=!1,this.closeEv("bst"),j?(this.sep=!0,this.sepK=Math.max(this.sepK,.85),this.deepLock=!0,this.recT=0,this.deepT=3,this.deepSaid=!0,this.openEv.stall=this.event("paracadutale"),this.emit("deepstall",{lock:!0})):(this.grace=1.4,this.q-=.08*n.surge,this.emit("bstallExit"))}if(this.kB=Le(this.kB,this.bst?1:0,this.bst?.45:n.bstOpen,t),this.bst||this.kB>.4||this.kF>.2?this.stallT=0:!this.sep&&!this.spin&&this.reserve<2?(this.grace>0?(this.grace-=t,this.stallT=0):vt>et?this.stallT+=t:this.stallT=Math.max(0,this.stallT-2*t),this.stallT>n.sepT&&(this.sep=!0,this.stallT=0,this.recT=0,this.deepT=0,this.deepSaid=!1,this.openEv.stall=this.event("stallo"),this.emit("stall"))):this.sep&&(!this.deepLock&&r>0&&Math.abs(a-o)>.45&&Math.min(a,o)<.35&&this.sepK>.6?(this.asymT=(this.asymT||0)+t,this.asymT>.35&&(this.asymT=0,this.sep=!1,this.closeEv("stall"),this.spin=a>o?-1:1,this.spinExitT=0,this.openEv.spin=this.event("vite",this.spin),this.emit("spin",this.spin))):this.asymT=0),this.sep&&((this.deepLock?x>.3&&d<.15:g<.22)?(this.recT+=t,this.deepLock||(this.deepT=0),this.recT>n.recover*(this.deepLock?1.6:1)&&(this.sep=!1,this.grace=1.6,this.recT=0,this.deepLock=!1,this.deepT=0,this.q-=.35*n.surge,this.closeEv("stall"),this.emit("stallExit"))):(this.recT=0,g<.6&&(this.deepT+=t,this.deepT>2.5&&!this.deepSaid&&(this.deepSaid=!0,this.event("paracadutale"),this.emit("deepstall"))))),this.sepK=Le(this.sepK,this.sep||this.reserve===2?1:0,this.sep?.3:.35,t),r>0&&!this.spin&&!this.sep&&!this.bst&&this.reserve===0){let j=W/(i.vtrim*Math.sqrt(Js/b)),ht=n.bSpinTrim-(1-ot((j-.68)/.32,0,1))*n.bSpinSlowDrop-(r>1?.04:0),At=(at,bt,Ot,gt)=>{let ee=ht-(Ot>2.5?.08:0)-.36*gt;return at>ee&&at-bt>.25};this.spinTL=At(a,o,this.bRateL,this.kR)?this.spinTL+t:Math.max(0,this.spinTL-2*t),this.spinTR=At(o,a,this.bRateR,this.kL)?this.spinTR+t:Math.max(0,this.spinTR-2*t),(this.spinTL>n.spinT||this.spinTR>n.spinT)&&(this.spin=this.spinTL>n.spinT?-1:1,this.spinTL=this.spinTR=0,this.spinExitT=0,this.kL=this.kR=this.kF=0,this.phL=this.phR=this.phF="",this.openEv.spin=this.event("vite",this.spin),this.emit("spin",this.spin))}else if(this.spin){let j=this.spin<0?a:o;if(a>.8&&o>.8)this.spin=0,this.sep=!0,this.sepK=.8,this.closeEv("spin"),this.openEv.stall=this.event("stallo"),this.emit("stall");else if(j<.35){if(this.spinExitT+=t,this.spinExitT>n.spinExit){let ht=this.spin;this.spin=0,this.grace=1.3,this.q-=.5*n.surge,this.p+=ht*.6,this.closeEv("spin"),this.emit("spinExit",ht)}}else this.spinExitT=0}let Mt=!this.sep&&!this.spin&&!this.bst&&this.reserve===0&&W>4;this.aTL=Mt&&m>.35?this.aTL+t:0,this.aTR=Mt&&v>.35?this.aTR+t:0,Mt&&(m>.35&&v>.35&&!this.phF&&this.aTL>.04&&this.aTR>.04?this.collapseFrontal(0,.35+.55*Math.min(m,v)):this.aTL>.14&&v<.2&&!this.phL&&!this.phF?this.collapseSide("L",0,.25+.5*m):this.aTR>.14&&m<.2&&!this.phR&&!this.phF&&this.collapseSide("R",0,.25+.5*v));{let j=Math.abs(this.phi),ht=Math.min(1.2,Gt(68*ft,96*ft,j)*Gt(1.6,.95,this.n)*(1+.4*Gt(.9,.4,this.n)))*(this.sep||this.spin||this.bst?0:1),At=this.phi>0?h:u;this.unloadSide=this.phi>0?-1:1,this.unload=ht*(1-Gt(.08,.42,At))}if(r>0&&!this.sep&&!this.spin&&!this.bst&&this.reserve===0&&W>4){let j=i.span*.42,ht=this.z+i.lines*.9,At=this.x-L[0]*j,at=this.y-L[1]*j,bt=this.x+L[0]*j,Ot=this.y+L[1]*j,gt=this.atmo.vertical(this.x,this.y,ht)+this.atmo.gustTip(this.x,this.y,this.z,this.t),ee=this.atmo.vertical(At,at,ht)+this.atmo.gustTip(At,at,this.z,this.t),Ce=this.atmo.vertical(bt,Ot,ht)+this.atmo.gustTip(bt,Ot,this.z,this.t);this.wTipL=ee,this.wTipR=Ce,this.wTipC=gt;let Di=ot(.15*this.p*j/W,-4*ft,4*ft),er=$i=>(di(n,"thR",ot($i-x,-1,1))-D)*.5,Hn=$i=>$i+-$i/.25*t+Math.sqrt(2*t/.25)*(this.rand()*2-1)*1.73;this.nL=Hn(this.nL),this.nR=Hn(this.nR),this.nC=Hn(this.nC);let ir=.4*(_.turb||0)+.35*Math.abs(ee-Ce)*(this.atmo.turbScale??1),fa=3*ft*Gt(.05,.25,d)*(1-Gt(.5,.7,d)),Vn=vt+ir*.6*this.nC/W+fa,qi=this.unload*n.unloadDeg*ft,vn=Vn+(ee-gt)/W-Di+er(h)+ir*this.nL/W-(this.unloadSide<0?qi:0),Gn=Vn+(Ce-gt)/W+Di+er(u)+ir*this.nR/W-(this.unloadSide>0?qi:0),nr=r>1?1.5*ft:0,Ni=n.alphaColA+nr,sr=n.alphaColF+nr;this.aTipL=vn,this.aTipR=Gn,this.colTL=vn<Ni&&this.kL<.05?this.colTL+t:0,this.colTR=Gn<Ni&&this.kR<.05?this.colTR+t:0,this.colTF=Vn<sr&&this.kF<.05?this.colTF+t:0,this.pitch<di(n,"th",0)-25*ft&&this.q<-.25&&d<.15&&this.kF<.05?this.surgeT+=t:this.surgeT=Math.max(0,this.surgeT-t),this.surgeT>.25&&(this.surgeT=0,this.rand()<n.surgeCol*(this.incidents>1?1.3:1)&&this.collapseFrontal(.04)),this.colTF>.03&&vn<Ni+2*ft&&Gn<Ni+2*ft?this.collapseFrontal(sr-Vn):this.colTL>.05?this.collapseSide("L",Ni-vn):this.colTR>.05&&this.collapseSide("R",Ni-Gn)}this.updateCollapse("L",t),this.updateCollapse("R",t),this.updateFrontal(t);let Rt=Math.min(n.CLmax,n.a*(vt-n.alpha0)+Et);Rt=Math.max(Rt,-.4);let Ut=this.agl??50,Jt=(Math.max(0,Ut)+i.lines)/i.span,Vt=16*Jt*Jt/(1+16*Jt*Jt),Ee=n.CD0+n.Ki*Vt*Rt*Rt+lt+(vt>et?(vt-et)*.8:0),fe=ot(vt,-.3,Math.PI/2),Xe=.9*Math.sin(2*fe),_e=.15+1.1*Math.sin(fe)**2,pe=Math.max(this.sepK,this.kB),se=(1-pe)*Rt+pe*Xe,Ne=(1-pe)*Ee+pe*_e,ii=.5*(this.kL+this.kR)*.8,ni=n.S*(1-ii-.18*this.ears-.22*this.kB);se*=1-.8*this.kF,Ne+=.05*(this.kL+this.kR)+.25*this.kF+.11*this.ears+(this.cravL||this.cravR?.03:0),this.spin&&(se*=.45,Ne+=.35),this.reserve===2&&(se*=.15,Ne=.3);let B=.5*b*W*W,Fe=[(tt*G[0]+ct*V[0])/W,(tt*G[1]+ct*V[1])/W,(tt*G[2]+ct*V[2])/W],re=[(-ct*G[0]+tt*V[0])/W,(-ct*G[1]+tt*V[1])/W,(-ct*G[2]+tt*V[2])/W],ae=-.5*b*Math.abs(It)*It*3,mt=[0,0,0];for(let j=0;j<3;j++)mt[j]=B*ni*(se*re[j]-Ne*Fe[j])+ae*z[j];if(this.kB>.01){let j=Math.max(.5,Math.hypot(Z[0],Z[1],Z[2])),ht=.5*b*j*j*n.SCb,At=this.kB;for(let at=0;at<3;at++)mt[at]=(1-At)*mt[at]+At*(-ht*Z[at]/j+.22*ht*re[at]+ae*z[at])}let me=Math.hypot(q[0],q[1],q[2]),Nt=[-.5*b*me*q[0]*n.SCdp,-.5*b*me*q[1]*n.SCdp,-.5*b*me*q[2]*n.SCdp],Dt=[mt[0]+Nt[0],mt[1]+Nt[1],mt[2]+Nt[2]];if(this.reserve===2){let j=Math.hypot(Z[0],Z[1],Z[2]);for(let ht=0;ht<3;ht++)Dt[ht]+=-.5*b*j*Z[ht]*50}if(this.Vref=this.Vref===void 0?W:Le(this.Vref,W,4,t),this.sepK<.5&&this.kB<.5&&!this.spin&&this.reserve===0){let j=n.kd*n.m*(W-this.Vref)*(1-this.sepK*2);for(let ht=0;ht<3;ht++)Dt[ht]-=j*Fe[ht]}else this.Vref=W;{let j=Math.hypot(Dt[0],Dt[1],Dt[2])/(n.m*rs);this.phiApp=Le(this.phiApp??this.phi,this.phi,n.appTau,t);let ht=0;if(!this.sep&&!this.spin&&this.kB<.3&&this.reserve===0){let At=this.phi-this.phiApp,at=this.p-At/n.appTau;ht=ot(j*(Math.cos(At)-1)+n.swingL*at*at/rs,-.95*j,1.6)}this.swingN=ht;for(let At=0;At<3;At++)Dt[At]+=n.m*rs*ht*V[At]}this.n=Math.hypot(Dt[0],Dt[1],Dt[2])/(n.m*rs),Dt[2]-=n.m*rs,this.vx+=Dt[0]/n.m*t,this.vy+=Dt[1]/n.m*t,this.vz+=Dt[2]/n.m*t;let A=[n.hw*V[0],n.hw*V[1],n.hw*V[2]],S=[-n.hp*V[0],-n.hp*V[1],-n.hp*V[2]],X=Uh(A,mt),ut=Uh(S,Nt),st=Uh(G,V),dt=sa(X,st)+sa(ut,st)-n.Cq*this.q*(1+3*d*(1-this.sepK));this.spin&&(dt+=(.25-this.pitch)*2500),this.kB>.05&&(dt+=this.kB*(-(this.pitch-(di(n,"th",0)+.12))*2600-this.q*1600)),this.reserve===2&&(dt+=-this.pitch*3e3-this.q*2e3),this.q+=dt/n.I*t,this.q=ot(this.q,-4,4),this.pitch=ot(this.pitch+this.q*t,-1.5,1.6),this.Vroll=Le(this.Vroll??W,W,n.rollTau,t);let xt=ot(W/Math.max(3,this.Vroll),.7,n.rollEnMax)**2,Q;if(this.reserve===2)Q=.08*Math.sin(this.t*.9);else if(this.spin)Q=this.spin*.12+.1*Math.sin(this.t*3.1);else if(this.sep)Q=.12*Math.sin(this.t*1.7);else if(this.kB>.5)Q=.05*Math.sin(this.t*1.3)+this.ws*2*ft;else{let j=Math.abs(p),ht=j+.12*Math.max(0,this.ws*Math.sign(p)),At=Math.abs(this.phi)>28*ft?Math.sign(p)*.65*ot((ht-n.spiralIn)/.25,0,1):0;n.spiralLock>0&&this.n>2&&Math.abs(this.phi)>50*ft&&Math.sign(this.extraBank)===Math.sign(this.phi)&&!(Math.sign(p)===-Math.sign(this.phi)&&j>.15)&&Math.abs(At)<Math.abs(this.extraBank)?this.extraBank=Le(this.extraBank,0,12,t):this.extraBank=Le(this.extraBank,At,Math.abs(At)>Math.abs(this.extraBank)?n.spiralTau:n.spiralOut,t),Q=(Math.sign(p)*i.bankMax*ft*Math.pow(j,1.15)*(1-.6*this.ears)+this.ws*n.wsBank*ft)*xt+(this.kR-this.kL)*n.colBank*ft+this.extraBank,n.spiralLock>0&&Math.abs(this.extraBank)>.05&&this.n>2&&(Q=Math.sign(this.phi)*Math.max(Math.abs(Q),n.spiralLock*Math.abs(this.phi)))}let it=n.rollW*n.rollW*(Q-this.phi)-2*n.rollZ*n.rollW*this.p,pt=Math.abs(this.phi);pt>75*ft&&!this.sep&&!this.spin&&(it-=Math.sign(this.phi)*(rs/i.lines)*Math.sin(pt)*ot(1.2-this.n,0,1)*Gt(75*ft,100*ft,pt)*1.5),this.wTipL!==void 0&&!this.sep&&!this.spin&&(it+=ot((this.wTipL-this.wTipR)*.35,-1.5,1.5)),this.p+=it*t,this.phi=ot(this.phi+this.p*t,-2.1,2.1),Math.abs(this.phi)>=2.1&&(this.p=0),this.bankT=Math.abs(this.phi)>55*ft?this.bankT+t:Math.max(0,this.bankT-2*t),this.stats.maxBank=Math.max(this.stats.maxBank||0,Math.abs(this.phi));let I=Math.hypot(Z[0],Z[1]);if(this.spin)this.yawRate=Le(this.yawRate,this.spin*n.spinRate,.5,t);else if(this.reserve===2)this.yawRate=Le(this.yawRate,.15,2,t);else{let j=Math.atan2(Z[0],Z[1]),ht=I>2?3.5*vi(j-this.psi):0;this.yawRate=ht+i.flatYaw*p+n.colYaw*(this.kR-this.kL)}this.psi=vi(this.psi+this.yawRate*t);let nt=this.x,P=this.y;if(this.x+=this.vx*t,this.y+=this.vy*t,this.z+=this.vz*t,this.t+=t,this.sink=-this.vz,this.histTimer-=t,this.histTimer<=0&&(this.histTimer=.25,this.hist.push(this.snapshot()),this.hist.length>360&&this.hist.shift()),this.stats.dist+=Math.hypot(this.x-nt,this.y-P),this.stats.maxZ=Math.max(this.stats.maxZ,this.z),this.stats.minZ=Math.min(this.stats.minZ,this.z),this.stats.maxG=Math.max(this.stats.maxG,this.n),this.vario=Le(this.vario,this.vz,.6,t),this.stats.maxVario=Math.max(this.stats.maxVario,this.vario),this.stats.minVario=Math.min(this.stats.minVario,this.vario),this.trackTimer+=t,this.trackTimer>=1&&(this.trackTimer=0,this.track.push({x:this.x,y:this.y,z:this.z,t:this.t,vz:this.vario,m:this.modeCode()})),this.cloudTimer=(this.cloudTimer||0)-t,this.cloudTimer<=0&&(this.cloudTimer=.25,this.inCloud=this.atmo.cloudDensity?this.atmo.cloudDensity(this.x,this.y,this.z+4):0),this.stats.maxClimb=Math.max(this.stats.maxClimb||0,this.vario),this.updateMode(d,p),this.powerlines){let j=this.powerlines.collide(this.x,this.y,this.z,this.psi,this.wing);if(j)return this.finish("powerline",j)}let J=this.terrain.height(this.x,this.y),rt=Math.max(J,0);if(this.agl=this.z-rt,this.obstacles){let j=this.obstacles.buildingHeight(this.x,this.y);if(j>0&&this.agl<j)return this.finish("building")}this.z<=rt&&(this.z=rt,this.finish(J<.05?"sea":"ground"))}collapseSide(t,e,i=0){let n=this.wing.dyn,r=this.wing.id==="enc"?1.1:.9,a=t==="L"?-1:1,o=i>0?ot(i,.2,.78):ot((.3+e*4)*r*(this.incidents>1?1.15:1),.22,.75),c=i>0?"indotta":this.unload>.25&&this.unloadSide===a?"scarico":"";this["k"+t+"t"]=o,this["ph"+t]="fold",this["colT"+t]=0,this.openMul=i>0?1:.75+.6*this.rand(),(i>0&&this.input&&this.input.crav||n.cravP>0&&o>.55&&this.rand()<n.cravP)&&(this["crav"+t]=!0,this.pumps[t].count=0),this.p+=a*.7*o,this.openEv["col"+t]=this.event("chiusura",a,{k:o,why:c}),this.emit("collapse",{side:a,k:o,cravat:this["crav"+t],why:c})}collapseFrontal(t,e=0){let i=e>0?ot(e,.35,1):ot(.5+t*5,.4,1);this.kFt=i,this.phF="fold",this.colTF=0,this.openMul=e>0?1:.75+.6*this.rand(),this.openEv.front=this.event("frontale",0,{k:i,why:e>0?"indotta":""}),this.emit("frontal",i)}updateCollapse(t,e){let i=this.wing.dyn,n="k"+t,r="ph"+t;if(!this[r])return;if(this[r]==="fold"){this[n]=Le(this[n],this[n+"t"],.1,e),this[n]>.92*this[n+"t"]&&(this[r]="hold",this["hold"+t]=i.hold*this.openMul);return}let a=this.pumping(t);if((t==="L"?this.aL:this.aR)>.3){this[r]="hold",this["hold"+t]=Math.max(this["hold"+t]||0,.25),this[n]=Le(this[n],this[n+"t"],.2,e);return}if(this[r]==="hold"){this["hold"+t]-=e*(a?2.5:1),this["hold"+t]<=0&&(this[r]="open");return}let o=i.tauOpen*this.openMul*(a?.4:1);this[n]-=this[n]/o*e+.02*e,this["crav"+t]&&(this.pumps[t].count>=2&&a?(this["crav"+t]=!1,this.emit("cravatOpen",t)):this[n]=Math.max(this[n],.2)),this[n]<=.02&&(this[n]=0,this[r]="",this.closeEv("col"+t),this.emit("reopen",t==="L"?-1:1))}updateFrontal(t){let e=this.wing.dyn;if(!this.phF)return;if(this.phF==="fold"){this.kF=Le(this.kF,this.kFt,.08,t),this.kF>.92*this.kFt&&(this.phF="open");return}if(this.aL>.3&&this.aR>.3){this.kF=Le(this.kF,this.kFt,.2,t);return}let i=(this.input.bL+this.input.bR)/2,n=i>.12&&i<.55;this.kF-=this.kF/(e.tauFront*this.openMul*(n?.6:1))*t+.03*t,this.kF<=.03&&(this.kF=0,this.phF="",this.closeEv("front"),this.emit("reopen",0),this.incidents>0&&this.rand()<e.frontToAsym&&this.collapseSide(this.rand()<.5?"L":"R",.02))}closeEv(t){let e=this.openEv[t];e&&(e.dur=this.t-e.t,e.dz=this.z-e.z,e.dpsi=vi(this.psi-e.psi),e.ended=!0,delete this.openEv[t])}updateMode(t,e){let i="normale";this.reserve?i="emergenza":this.spin?i="vite":this.sep?i=this.deepT>2.5?"paracadutale":"stallo":this.kF>.05?i="frontale":this.kL>.05||this.kR>.05?i=this.cravL||this.cravR?"cravatta":"chiusura":this.bst||this.kB>.3?i="stalloB":this.bankT>2.5||this.sink>7&&Math.abs(this.phi)>40*ft&&this.bankT>.8?i="spirale":this.ears>.3?i="orecchie":this.alpha>this.alphaS-3*ft&&t>.4&&(i="prestallo"),this.mode=i}modeCode(){return{normale:0,prestallo:1,orecchie:2,spirale:3,chiusura:4,cravatta:5,frontale:6,stallo:7,paracadutale:8,vite:9,emergenza:10,stalloB:11}[this.mode]||0}finish(t,e){this.state="landed";let i=-this.vz,n=Math.hypot(this.vx,this.vy),r=this.sites.landings,a=null,o=null,c=1/0;for(let x of r){x.polygon&&Mh(this.x,this.y,x.polygon)&&(a=x);let g=x.polygon?rf(this.x,this.y,x.polygon):Math.hypot(this.x-x.x,this.y-x.y);g<c&&(c=g,o=x)}for(let x of Object.keys(this.openEv))this.closeEv(x);let l=r[0],h=Math.hypot(this.x-l.x,this.y-l.y),u=this.terrain.landClass(this.x,this.y),d=this.terrain.slopeDeg(this.x,this.y),p,f;t==="powerline"?(p="Collisione con una linea elettrica",f="bad"):t==="building"?(p="Collisione con un edificio",f="bad"):t==="sea"?(p=this.reserve===2?"Ammaraggio sotto l'emergenza":"Ammaraggio",f="bad"):this.reserve===2&&i<7?(p="Atterraggio sotto l'emergenza: rotolata e tanta fortuna",f="warn"):i>4.5||n>15||d>32&&i>2.5?(p=this.mode==="normale"||this.mode==="prestallo"?"Impatto duro":`Impatto duro (vela in ${this.mode})`,f="bad"):a?i<1.4&&n<9?(p="Atterraggio perfetto in campo",f="top"):(p="Atterraggio in campo, un po' duro",f="ok"):u===ye.WOOD?(p="Fuori campo: sugli alberi",f="warn"):u===ye.TOWN||u===ye.ROAD||u===ye.RAIL?(p="Fuori campo: in paese o su strada",f="bad"):d>25?(p="Fuori campo su pendio ripido",f="warn"):(p="Fuori campo",f="warn"),this.result={kind:t,verdict:p,grade:f,vzImpact:i,vg:n,inLZ:a?a.name:null,nearest:o?o.name:null,nearestD:c,dTarget:h,slope:d,cls:u,time:this.t,info:e,events:this.events.slice()},this.track.push({x:this.x,y:this.y,z:this.z,t:this.t,vz:this.vario,m:this.modeCode()}),this.emit("landed",this.result)}navInfo(){let t=this.sites.landings[0],e=t.x-this.x,i=t.y-this.y,n=Math.hypot(e,i),r=this.z-t.h,a=Math.hypot(this.vx,this.vy),o=this.vz<-.05?a/-this.vz:1/0,c=(Math.atan2(e,i)/ft+360)%360;return{d:n,h:r,need:r>1?n/r:1/0,glideNow:o,bearing:c}}};var ra=new U;function Ii(s,t,e,i,n,r){let a=2*Math.PI*n/4,o=Math.max(r-2*n,0),c=Math.PI/4;ra.copy(t),ra[i]=0,ra.normalize();let l=.5*a/(a+o),h=1-ra.angleTo(s)/c;return Math.sign(ra[e])===1?h*l:o/(a+o)+l+l*(1-h)}var aa=class s extends ti{constructor(t=1,e=1,i=1,n=2,r=.1){let a=n*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:n,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new U,l=new U,h=new U(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,f=u.length/6,x=new U,g=.5/a;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*r,u[m+1]=h.y*Math.sign(c.y)+l.y*r,u[m+2]=h.z*Math.sign(c.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/f)){case 0:x.set(1,0,0),p[v+0]=Ii(x,l,"z","y",r,i),p[v+1]=1-Ii(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),p[v+0]=1-Ii(x,l,"z","y",r,i),p[v+1]=1-Ii(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),p[v+0]=1-Ii(x,l,"x","z",r,t),p[v+1]=Ii(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),p[v+0]=1-Ii(x,l,"x","z",r,t),p[v+1]=1-Ii(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),p[v+0]=1-Ii(x,l,"x","y",r,t),p[v+1]=1-Ii(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),p[v+0]=Ii(x,l,"x","y",r,t),p[v+1]=1-Ii(x,l,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var oa=13;function oy(s,t){let e=5*t*(.2969*Math.sqrt(s)-.126*s-.3516*s*s+.2843*s**3-.1015*s**4),i=.045,n=.32,r=s<n?i/(n*n)*(2*n*s-s*s):i/(1-n)**2*(1-2*n+2*n*s-s*s);return[r+e,r-e*.55]}var ly=new U(0,1,0),js=class{constructor(t,e={}){this.wing=t,this.ghost=!!e.ghost,this.root=new we,this.att=new we,this.att.position.y=1,this.att.rotation.order="YZX",this._qs=new gi,this.root.add(this.att),this.buildCanopy(),this.buildLines(),this.buildPilot(),this.buildReserve(),this.brakes={l:0,r:0},this.shape={kL:0,kR:0,kF:0,ears:0,sep:0,kB:0,t:0},this.shapeKey="",this.risers={a:0,b:0},this.ghost&&(this.root.traverse(i=>{i.material&&(i.material.transparent=!0,i.material.opacity=i.isLineSegments?.18:.3,i.material.depthWrite=!1,i.renderOrder=9)}),this.reserveG.visible=!1)}buildReserve(){let t=new we,e=new Bt(new ji(3.6,28,10,0,Math.PI*2,0,Math.PI*.42),new le({color:16052714,roughness:.7,side:hi}));e.position.y=12.5;let i=new Bt(new Fs(3.6*Math.sin(Math.PI*.42),.12,6,28),new le({color:14702634}));i.rotation.x=Math.PI/2,i.position.y=12.5+3.6*Math.cos(Math.PI*.42);let n=[],r=3.6*Math.sin(Math.PI*.42),a=12.5+3.6*Math.cos(Math.PI*.42);for(let l=0;l<14;l++){let h=l/14*Math.PI*2;n.push(Math.cos(h)*r,a,Math.sin(h)*r,0,1.4,0)}let o=new he;o.setAttribute("position",new Yt(n,3));let c=new pn(o,new Ri({color:8946808,transparent:!0,opacity:.6}));t.add(e,i,c),t.visible=!1,this.reserveG=t,this.root.add(t)}buildCanopy(){let t=this.wing,e=t.cells,i=t.arcDeg*ft,n=t.span/2/i,r=t.lines;this.ribs=[];for(let g=0;g<=e;g++){let m=-1+2*g/e,v=m*i,M=Math.sqrt(Math.max(0,1-m*m)),_=t.tipChord+(t.rootChord-t.tipChord)*Math.pow(M,.85),b=-.28*_+.16*t.rootChord*(1-M),w=n*Math.sin(v),y=r-n*(1-Math.cos(v)),T=[Math.sin(v),Math.cos(v)],L=.155-.04*Math.abs(m);this.ribs.push({s:m,a:v,c:_,zle:b,cx:w,cy:y,up:T,t:L})}let a=2*oa-1,o=e*2*a;this.canopyPos=new Float32Array(o*3);let c=new Float32Array(o*3);this.vertInfo=[];let l=[],h=t.colors.map(g=>new zt(g)),u=new zt(1842206),d=g=>{let m=Math.abs((g+.5)/e-.5)*2;return m>.78?h[1]:m>.62?h[3]:m>.18?h[0]:h[2]},p=0;for(let g=0;g<e;g++){let m=d(g),v=p;for(let M of[g,g+1])for(let _=0;_<a;_++){let b,w;_<oa?(b=1-_/(oa-1),w=1):(b=(_-oa+1)/(oa-1),w=-1),b=(w>0,b);let y=b===0?0:.5-.5*Math.cos(Math.PI*b);this.vertInfo.push([M,y,w]);let T=w<0,R=T&&y<.06?u:T?m.clone().multiplyScalar(.82):m;c[p*3]=R.r,c[p*3+1]=R.g,c[p*3+2]=R.b,p++}for(let M=0;M<a-1;M++){let _=v+M,b=v+M+1,w=v+a+M,y=v+a+M+1;l.push(_,w,b,b,w,y)}}let f=new he;f.setAttribute("position",new ge(this.canopyPos,3)),f.setAttribute("color",new ge(c,3)),f.setIndex(l),this.canopyGeo=f,this.updateCanopy(0,0),f.computeVertexNormals();let x=new le({vertexColors:!0,roughness:.55,metalness:0,side:hi});this.canopy=new Bt(f,x),this.canopy.castShadow=!1,this.att.add(this.canopy)}ribPoint(t,e,i,n,r,a){let o=this.ribs[t],[c,l]=oy(Math.max(e,1e-4),o.t),h=(i>0?c:l)*o.c,u=o.zle+e*o.c,d=ot((-o.s+.05)/.75,0,1),p=ot((o.s+.05)/.75,0,1),f=(n*d+r*p)*34*ft;if(e>.55&&f>0){let v=(e-.55)/.45,M=f*v,_=(e-.55)*o.c;u=o.zle+.55*o.c+_*Math.cos(M),h-=_*Math.sin(M)}let x=o.cx+o.up[0]*h,g=o.cy+o.up[1]*h,m=this.shape;if(m){let v=Math.abs(o.s),M=o.s<0?-1:1;if(m.sep>.02){let b=Math.sin(m.t*7+o.s*5)*.12*m.sep;x*=1-.2*m.sep,g-=m.sep*(.5*v*v+.35*e)+b,u+=m.sep*.25*Math.sin(m.t*5+o.s*3)}if(m.kF>.02&&(x*=1-.08*m.kF,g-=m.kF*(.35+.5*(1-v))),m.kF>.02&&e<.62){let b=m.kF*1.9*(1-.35*v)*Math.min(1,(.62-e)/.25),w=o.zle+.62*o.c,y=g,T=u-w,L=0;u=w+T*Math.cos(b)-L*Math.sin(b),g=y+T*Math.sin(b)+L*Math.cos(b)}if(m.kB>.02&&(x*=1-.1*m.kB,g-=m.kB*(.35*v*v+.1),e>.3)){let b=m.kB*(1.25+.12*Math.sin(m.t*6+o.s*4))*Math.min(1,(e-.3)/.12),w=o.zle+.3*o.c,y=u-w;u=w+y*Math.cos(b),g-=y*Math.sin(b)}let _=Math.max(M<0?m.kL:m.kR,m.ears*.2);if(_>.02){let b=1-Math.min(.92,_*(m.ears*.2>=(M<0?m.kL:m.kR)?1:1.15));if(v>b){let w=this.ribs[Math.round((M*b+1)/2*(this.ribs.length-1))],y=Math.min(1,(v-b)/.08),T=(m.ears*.2>=(M<0?m.kL:m.kR)?2.7:2.5)*y*(1-.35*e)+Math.sin(m.t*9+v*6)*.08*y,L=-M*T,R=x-w.cx,N=g-w.cy;x=w.cx+R*Math.cos(L)-N*Math.sin(L),g=w.cy+R*Math.sin(L)+N*Math.cos(L)}}}return a[0]=x,a[1]=g,a[2]=u,a}updateCanopy(t,e){let i=this.canopyPos,n=[0,0,0];for(let r=0;r<this.vertInfo.length;r++){let[a,o,c]=this.vertInfo[r];this.ribPoint(a,o,c,t,e,n),i[r*3]=n[0],i[r*3+1]=n[1],i[r*3+2]=n[2]}this.canopyGeo.attributes.position.needsUpdate=!0}buildLines(){let t=this.wing.cells;this.lineDefs=[];let e=Math.max(2,Math.round(t/9));for(let n=0;n<=t;n+=e){let r=this.ribs[n].s<0?-1:1;for(let a of[.12,.62])this.lineDefs.push({r:n,xs:a,side:r,brake:!1});Math.abs(this.ribs[n].s)>.25&&this.lineDefs.push({r:n,xs:1,side:r,brake:!0})}this.linePos=new Float32Array(this.lineDefs.length*6);let i=new he;i.setAttribute("position",new ge(this.linePos,3)),this.lineGeo=i,this.lines=new pn(i,new Ri({color:7828074,transparent:!0,opacity:.5})),this.lines.frustumCulled=!1,this.att.add(this.lines),this.updateLines(0,0)}updateLines(t,e){let i=[0,0,0];this.lineDefs.forEach((n,r)=>{this.ribPoint(n.r,n.xs,-1,t,e,i);let a=n.side<0?t:e,o;if(n.brake){let c=this.handPos(n.side,a);o=[c.x,c.y+.06,c.z]}else o=[n.side*.21,.62,-.04];this.linePos.set(i,r*6),this.linePos.set(o,r*6+3)}),this.lineGeo.attributes.position.needsUpdate=!0}buildPilot(){let t=new we,e=new le({color:this.wing.pilotColor,roughness:.8}),i=new le({color:3818064,roughness:.7}),n=new le({color:15790320,roughness:.35}),r=new Bt(new Jn(.19,.38,4,10),e);r.position.set(0,.32,.05),r.rotation.x=-.35,t.add(r);let a=new Bt(new ji(.14,14,10),n);a.position.set(0,.72,-.08),t.add(a),this.head=a,this.torso=r;let o=new Bt(new Jn(.21,.85,4,10),i);o.rotation.x=Math.PI/2-.12,o.position.set(0,.02,-.55),t.add(o);let c=new Bt(new ti(.42,.12,.5),i);c.position.set(0,-.06,.02),t.add(c);let l=()=>new Bt(new zi(.036,.031,1,10),e);this.upperL=l(),this.upperR=l(),this.foreL=l(),this.foreR=l(),t.add(this.upperL,this.upperR,this.foreL,this.foreR);let h=new le({color:2830392,roughness:.75}),u=new le({color:12079642,roughness:.6}),d=new le({color:14964526,roughness:.45}),p=new le({color:13225170,roughness:.3,metalness:.6}),f=x=>{let g=new we,m=new Bt(new aa(.082,.07,.078,3,.026),h),v=new le({color:3817803,roughness:.7});for(let y=0;y<4;y++){let T=new Bt(new aa(.019,.05,.03,2,.008),v);T.position.set(-.03+y*.02,-.006,-.035),g.add(T)}let M=new Bt(new Jn(.012,.032,3,8),v);M.position.set(x*-.042,.004,-.022),M.rotation.set(.3,0,x*.6);let _=new Bt(new zi(.013,.013,.15,10),d);_.rotation.z=Math.PI/2,_.position.y=.005;let b=new Bt(new Fs(.012,.004,6,12),p);b.position.y=.065;let w=new Bt(new zi(.044,.04,.065,10),u);return w.position.y=-.068,g.add(m,M,_,b,w),g};this.handL=f(-1),this.handR=f(1),t.add(this.handL,this.handR),this.pilot=t,this.att.add(t),this.updateArms(0,0)}handPos(t,e){let i=Math.min(1,Math.max(0,e)),n=i*i*(3-2*i)*.35+i*.65,r=new U(t*(.28+.03*n),.66-.54*n,-.3+.28*n),a=this.risers||{b:0},o=Math.max(a.b||0,t<0?a.aL||0:a.aR||0);return o>.02&&r.lerp(new U(t*.22,1.02-.34*o,-.06),Math.min(1,o*4)),r}updateArms(t,e){let i=(r,a,o)=>{let c=o.clone().sub(a);r.position.copy(a).add(o).multiplyScalar(.5),r.scale.set(1,Math.max(c.length(),.05),1),r.quaternion.setFromUnitVectors(new U(0,1,0),c.normalize())},n=(r,a,o,c,l)=>{let h=new U(r*.2,.52,.02),u=this.handPos(r,a),d=new U(r*.33,Math.min(.38,u.y-.26),.15),p=u.clone().addScaledVector(u.clone().sub(d).normalize(),-.11);i(o,h,d),i(c,this.pov?d.clone().addScaledVector(d.clone().sub(p).normalize(),.3):d,p),l.position.copy(u);let f=u.clone().sub(d).normalize();l.quaternion.setFromUnitVectors(new U(0,1,0),f)};n(-1,t,this.upperL,this.foreL,this.handL),n(1,e,this.upperR,this.foreR,this.handR)}setBrakes(t,e,i=!1){!i&&Math.abs(t-this.brakes.l)<.01&&Math.abs(e-this.brakes.r)<.01||(this.brakes.l=t,this.brakes.r=e,this.updateCanopy(t,e),this.canopyGeo.computeVertexNormals(),this.updateLines(t,e),this.updateArms(t,e))}setPov(t){this.head.visible=!t,this.torso.visible=!t,this.pov!==t&&(this.pov=t,this.updateArms(this.brakes.l,this.brakes.r)),this.upperL.visible=!t,this.upperR.visible=!t}update(t){this.root.position.set(t.x,t.z,-t.y),this.att.rotation.set(t.pitch||0,-t.psi,-t.phi,"YZX"),t.slip&&(this._qs.setFromAxisAngle(ly,-t.slip*.85),this.att.quaternion.multiply(this._qs));let e=this.shape;e.kL=t.kL||0,e.kR=t.kR||0,e.kF=t.kF||0,e.ears=t.ears||0,e.kB=t.kB||0,e.sep=Math.max(t.sepK||0,t.spin?.6:0,t.reserve===2?1:0),e.t=t.t||0;let i=t.input||{},n=this.risers,r=`${Math.round((i.bB||0)*20)}_${Math.round((i.aL||0)*20)}_${Math.round((i.aR||0)*20)}`;n.b=i.bB||0,n.aL=i.aL||0,n.aR=i.aR||0;let a=e.kL+e.kR+e.kF+e.ears+e.sep+e.kB>.02,o=(a?`m${Math.round(e.t*30)}_${Math.round(e.kL*60)}_${Math.round(e.kR*60)}_${Math.round(e.kF*60)}_${Math.round(e.ears*60)}_${Math.round(e.sep*60)}_${Math.round(e.kB*60)}`:"still")+r,c=o!==this.shapeKey&&(a||this.shapeKey!=="still");this.shapeKey=o,this.setBrakes(t.input.bL,t.input.bR,c);let l=this.reserveG;if(l.visible=!!t.reserve&&!this.ghost,t.reserve){let h=t.reserve===2?1:Math.min(1,(t.reserveT||0)/2.4)**2;l.scale.set(.2+.8*h,h,.2+.8*h),l.rotation.y=-t.psi}}dispose(){this.root.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()})}},Pl=class{constructor(t){let e=[];for(let c=0;c<=24;c++){let l=-1+2*c/24,h=Math.sqrt(Math.max(0,1-l*l));e.push([l*t.span*.42,-(t.tipChord+(t.rootChord-t.tipChord)*h)*.3])}for(let c=24;c>=0;c--){let l=-1+2*c/24,h=Math.sqrt(Math.max(0,1-l*l));e.push([l*t.span*.42,(t.tipChord+(t.rootChord-t.tipChord)*h)*.7])}this.local=e,this.wing=t;let n=e.length;this.pos=new Float32Array((n+1)*3+12);let r=[];for(let c=1;c<n;c++)r.push(0,c,c+1);let a=n+1;r.push(a,a+1,a+2,a,a+2,a+3);let o=new he;o.setAttribute("position",new ge(this.pos,3)),o.setIndex(r),this.geo=o,this.mat=new Ji({color:0,transparent:!0,opacity:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:hi,fog:!0}),this.mesh=new Bt(o,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3}update(t,e,i){let n=i.x,r=-i.z,a=i.y;if(a<.05){this.mesh.visible=!1;return}let o=e.raycast(t.x,t.y,t.z+1+this.wing.lines*.9,-n,-r,-a,5e3,4);if(!o){this.mesh.visible=!1;return}let c=o.t*a,l=o.z<.2?[0,0]:e.grad(o.x,o.y),h=Math.sin(t.psi),u=Math.cos(t.psi),d=u,p=-h,f=Math.cos(t.phi),x=Math.sin(t.phi),g=(y,T,L,R,N)=>{let F=l[0],k=l[1],C=-a+F*n+k*r,V=(o.z+F*(y-o.x)+k*(T-o.y)-L)/(C||-1e-6);R[N]=y-n*V,R[N+1]=L-a*V+.15,R[N+2]=-(T-r*V)},m=this.wing.lines,v=t.z+1+m*f,M=m*x,_=this.local.length;g(t.x+d*M,t.y+p*M,v,this.pos,0);for(let y=0;y<_;y++){let[T,L]=this.local[y],R=M+T*f,N=t.x+d*R+h*-L,F=t.y+p*R+u*-L,k=v-T*x-Math.abs(T)*.22;g(N,F,k,this.pos,(y+1)*3)}let b=t.z+1;[[-.35,-.6],[.35,-.6],[.35,.5],[-.35,.5]].forEach(([y,T],L)=>{g(t.x+d*y+h*T,t.y+p*y+u*T,b,this.pos,(_+1+L)*3)}),this.geo.attributes.position.needsUpdate=!0,this.mat.opacity=.42*ot(1-c/450,0,1),this.mesh.visible=this.mat.opacity>.01}};var Oh=["dietro","pilota","libera"],Dl={dietro:"vista da dietro",pilota:"vista pilota",libera:"vista libera"},Il=class{constructor(t,e,i){this.camera=t,this.terrain=i,this.mode="dietro",this.yawOff=0,this.pitchOff=0,this.dist=24,this.heading=0,this.pos=new U,this.look=new U,this.inited=!1,this.dragging=!1,this.idle=0,this.hfov=100,this.dragId=null,e.addEventListener("pointerdown",a=>{this.dragging||(this.dragging=!0,this.dragId=a.pointerId,this.lx=a.clientX,this.ly=a.clientY,e.setPointerCapture(a.pointerId))}),e.addEventListener("pointermove",a=>{if(!this.dragging||a.pointerId!==this.dragId)return;let o=a.clientX-this.lx,c=a.clientY-this.ly;this.lx=a.clientX,this.ly=a.clientY,this.yawOff-=o*.005,this.pitchOff=ot(this.pitchOff+c*.004,-.6,1.2),this.idle=0});let n=0,r=a=>{if(a.pointerId===this.dragId&&(this.dragging=!1,this.dragId=null,a.pointerType==="touch")){let o=performance.now();o-n<300&&this.resetLook(),n=o}};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("wheel",a=>{a.preventDefault(),this.dist=ot(this.dist*(a.deltaY>0?1.12:1/1.12),8,400)},{passive:!1}),e.addEventListener("dblclick",()=>this.resetLook())}resetLook(){this.yawOff=0,this.pitchOff=this.mode==="libera"?.25:0,this.mode!=="libera"&&(this.dist=24)}setHFov(t){this.hfov=t;let e=this.camera,i=e.aspect||1.6;e.fov=ot(2*Math.atan(Math.tan(t*Math.PI/360)/i)*180/Math.PI,30,120),e.updateProjectionMatrix()}applyLook(t,e){!t.yaw&&!t.pitch||(this.yawOff=vi(this.yawOff+t.yaw*e),this.pitchOff=ot(this.pitchOff+t.pitch*e,-.6,1.2),this.idle=0)}cycle(){return this.mode=Oh[(Oh.indexOf(this.mode)+1)%Oh.length],this.mode==="libera"?(this.yawOff=0,this.pitchOff=.25,this.dist=Math.max(this.dist,40)):(this.yawOff=0,this.pitchOff=0),this.mode}snap(){this.inited=!1}keepAboveGround(t){let e=t.x,i=-t.z,n=Math.max(this.terrain.height(e,i),0)+2;t.y<n&&(t.y=n)}follow(t,e,i){this.heading=this.inited?this.heading+vi(t.psi-this.heading)*(1-Math.exp(-i/.55)):t.psi,this.idle+=i,!this.dragging&&this.mode==="dietro"&&this.idle>2.5&&(this.yawOff=Le(this.yawOff,0,.8,i),this.pitchOff=Le(this.pitchOff,0,.8,i));let n=new U(t.x,t.z+1,-t.y),r=this.camera;if(e.setPov(this.mode==="pilota"),this.mode==="pilota"){e.att.updateMatrixWorld(!0);let f=new U(0,.74,-.1).applyMatrix4(e.att.matrixWorld),x=t.psi+this.yawOff,g=-.12-this.pitchOff,m=new U(Math.sin(x)*Math.cos(g),Math.sin(g),-Math.cos(x)*Math.cos(g));r.position.copy(f),r.up.set(Math.sin(t.phi*.5)*Math.cos(x),Math.cos(t.phi*.5),Math.sin(t.phi*.5)*Math.sin(x)),r.lookAt(f.clone().add(m)),r.up.set(0,1,0),this.inited=!0;return}let a=t.wing?t.wing.lines:7,o=n.clone().add(new U(0,a*.42+(t.reserve===2?5:0),0)),c,l;this.mode==="libera"?(c=this.heading+this.yawOff,l=.2+this.pitchOff):(c=this.heading+this.yawOff,l=.13+this.pitchOff);let h=new U(Math.sin(c),0,-Math.cos(c)),u=this.dist*(t.reserve===2?1.5:1),d=o.clone().addScaledVector(h,-u*Math.cos(l)).add(new U(0,u*Math.sin(l),0));this.keepAboveGround(d),this.inited?this.pos.lerp(d,1-Math.exp(-i/.12)):(this.pos.copy(d),this.inited=!0),this.keepAboveGround(this.pos),r.position.copy(this.pos);let p=o.clone().addScaledVector(h,this.mode==="dietro"?7:0);r.lookAt(p)}preview(t,e,i){let n=e*.05,r=520,a=170,o=new U(t.x+Math.sin(n)*r,t.z+a,-t.y+Math.cos(n)*r);this.keepAboveGround(o),this.inited?this.pos.lerp(o,1-Math.exp(-i/.8)):(this.pos.copy(o),this.inited=!0),this.camera.position.copy(this.pos),this.camera.lookAt(t.x,t.z-40,-t.y)}orbitLanded(t,e,i,n){n&&n.setPov(!1);let r=e*.12,a=38,o=14,c=new U(t.x+Math.sin(r)*a,t.z+o,-t.y+Math.cos(r)*a);this.keepAboveGround(c),this.pos.lerp(c,1-Math.exp(-i/.6)),this.camera.position.copy(this.pos),this.camera.lookAt(t.x,t.z+2,-t.y)}};var Bh=["ArrowLeft","KeyA"],kh=["ArrowRight","KeyD"],Ef=["ArrowDown","KeyS"],Af=["ArrowUp","KeyW","Space"],cy=["Comma"],hy=["Period"],uy=["KeyZ"],dy=["KeyQ"],fy=["KeyE"],Rf={KeyC:"camera",KeyV:"camera",KeyM:"map",KeyP:"pause",Escape:"pause",KeyR:"restart",KeyK:"sound",KeyL:"labels",KeyG:"day",KeyT:"timeFwd",KeyY:"timeBack",KeyN:"minimap",KeyH:"help",KeyB:"rewind",Backspace:"rewind",Equal:"faster",NumpadAdd:"faster",BracketRight:"faster",Minus:"slower",NumpadSubtract:"slower",BracketLeft:"slower",Digit1:"speed1",Numpad1:"speed1",KeyF:"fov",KeyX:"lookReset",KeyU:"wakes",KeyO:"ears",KeyJ:"reserve"},Cf={1:"rewind",2:"ears",3:"camera",8:"map",9:"pause",12:"faster",13:"slower",10:"lookReset"},Nl=class{constructor(){this.down=new Set,this.analog={bL:0,bR:0,bar:0,aL:0,aR:0,bB:0},this.pad={bL:0,bR:0,bar:0,lookX:0,lookY:0,ws:0,active:!1},this.wsKb=0,this.padPrev=[],this.state={bL:0,bR:0,bar:0,ws:0,aL:0,aR:0,bB:0},this.look={yaw:0,pitch:0},this.handlers={},this.enabled=!0,window.addEventListener("keydown",t=>{if(t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="SELECT"||t.target.tagName==="TEXTAREA"))return;let e=t.code;[...Bh,...kh,...Ef,...Af,"Backspace"].includes(e)&&t.preventDefault(),!t.repeat&&Rf[e]&&this.fire(Rf[e],t),this.down.add(e)}),window.addEventListener("keyup",t=>this.down.delete(t.code)),window.addEventListener("blur",()=>{this.down.clear();for(let t of Object.keys(this.analog))this.analog[t]=0})}on(t,e){var i;((i=this.handlers)[t]||(i[t]=[])).push(e)}fire(t,e){(this.handlers[t]||[]).forEach(i=>i(e))}bindBar(t,e,i="down"){let n=t.querySelector(".track")||t,r=c=>{let l=n.getBoundingClientRect(),h=i==="down"?(c.clientY-l.top)/l.height:(l.bottom-c.clientY)/l.height;return Math.min(1,Math.max(0,h))},a=null;t.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),a=c.pointerId,t.setPointerCapture(a),this.analog[e]=Math.max(.05,r(c)),t.classList.add("active")}),t.addEventListener("pointermove",c=>{c.pointerId===a&&(this.analog[e]=r(c))});let o=c=>{c.pointerId===a&&(a=null,this.analog[e]=0,t.classList.remove("active"))};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("lostpointercapture",o),t.addEventListener("contextmenu",c=>c.preventDefault())}isDown(t){return t.some(e=>this.down.has(e))}pollPad(){let e=[...navigator.getGamepads?navigator.getGamepads():[]].find(a=>a&&a.connected),i=this.pad;if(!e){i.active=!1,i.bL=i.bR=i.bar=i.lookX=i.lookY=i.ws=0;return}let n=a=>e.buttons[a]?e.buttons[a].value:0,r=a=>Math.abs(a)<.12?0:a;i.bL=n(6),i.bR=n(7),i.bar=Math.max(n(0),n(5),Math.max(0,-r(e.axes[1]||0))),i.lookX=r(e.axes[2]||0),i.lookY=r(e.axes[3]||0),i.ws=r(e.axes[0]||0),n(4)>.5&&(i.bL=Math.max(i.bL,.5)),i.active=i.bL+i.bR+i.bar>.02||i.active,e.buttons.forEach((a,o)=>{let c=a.pressed;c&&!this.padPrev[o]&&Cf[o]&&this.fire(Cf[o]),this.padPrev[o]=c})}update(t){t=Math.max(0,Math.min(t,.1));let e=this.state;this.pollPad();let i=this.look;if(i.yaw=(this.isDown(fy)?1.6:0)-(this.isDown(dy)?1.6:0)+this.pad.lookX*2.2,i.pitch=this.pad.lookY*1.4,!this.enabled){for(let x of["bL","bR","bar","aL","aR","bB"])e[x]=Math.max(0,e[x]-t*3);return e.ws=0,e}let n=this.down.has("ShiftLeft")||this.down.has("ShiftRight"),r=this.isDown(Ef),a=r||!n&&this.isDown(Bh),o=r||!n&&this.isDown(kh),c=n?(this.isDown(kh)?1:0)-(this.isDown(Bh)?1:0):0;this.wsKb+=Math.max(-t*2.5,Math.min(t*2.5,c-this.wsKb)),e.ws=Math.abs(this.pad.ws)>Math.abs(this.wsKb)?this.pad.ws:this.wsKb;let l=this.isDown(Af),h=(x,g,m=.8,v=2.4)=>g?Math.min(1,(x<.16?.16:x)+m*t):Math.max(0,x-v*t);this.kb=this.kb||{bL:0,bR:0,bar:0};let u=this.kb;u.bL=h(u.bL,a),u.bR=h(u.bR,o),u.bar=h(u.bar,l,1.1,2.5);let d=this.analog,p=this.pad,f=(x,g)=>Math.min(1,Math.max(0,x+(g-x)*(1-Math.exp(-t/.08))));return e.bL=f(e.bL,Math.max(u.bL,d.bL,p.bL)),e.bR=f(e.bR,Math.max(u.bR,d.bR,p.bR)),e.bar=f(e.bar,Math.max(u.bar,d.bar,p.bar)),u.aL=h(u.aL||0,this.isDown(cy),3,4),u.aR=h(u.aR||0,this.isDown(hy),3,4),u.bB=h(u.bB||0,this.isDown(uy),1.2,3),e.aL=f(e.aL,Math.max(Math.min(u.aL,.65),d.aL)),e.aR=f(e.aR,Math.max(Math.min(u.aR,.65),d.aR)),e.bB=f(e.bB,Math.max(u.bB,d.bB)),e}};var Fl=class{constructor(){this.enabled=!0,this.ctx=null,this.rate=0,this.lift=.12,this.sinkAlarm=-2.5,this.mode="off",this.nextBeep=0,this.paused=!1}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t;this.ctx=e,this.osc=e.createOscillator(),this.osc.type="square",this.filter=e.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=2400,this.gain=e.createGain(),this.gain.gain.value=0,this.osc.connect(this.filter).connect(this.gain).connect(e.destination),this.osc.start();let i=e.sampleRate*2,n=e.createBuffer(1,i,e.sampleRate),r=n.getChannelData(0),a=0;for(let o=0;o<i;o++)a=.97*a+.03*(Math.random()*2-1),r[o]=a*6;this.noise=e.createBufferSource(),this.noise.buffer=n,this.noise.loop=!0,this.windF=e.createBiquadFilter(),this.windF.type="bandpass",this.windF.frequency.value=500,this.windF.Q.value=.6,this.windG=e.createGain(),this.windG.gain.value=0,this.noise.connect(this.windF).connect(this.windG).connect(e.destination),this.noise.start(),this.aOsc=e.createOscillator(),this.aOsc.type="triangle",this.aG=e.createGain(),this.aG.gain.value=0,this.aOsc.connect(this.aG).connect(e.destination),this.aOsc.start(),this.alarm="none",this.nextAlarm=0,this.timer=setInterval(()=>this.tick(),25)}setFlight(t,e,i){if(!this.ctx)return;let n=this.ctx.currentTime,r=this.enabled&&!this.paused&&this.windOn!==!1,a=Math.max(0,(t-4)/Math.max(4,e));this.windG.gain.setTargetAtTime(r?Math.min(.11,.045*a*a):0,n,.15),this.windF.frequency.setTargetAtTime(300+55*t,n,.2);let o=i==="stallo"||i==="paracadutale"||i==="prestallo"||i==="vite"?"stall":i==="spirale"?"spiral":"none";o!==this.alarm&&(this.alarm=o,this.nextAlarm=n,o==="none"&&(this.aG.gain.cancelScheduledValues(n),this.aG.gain.setTargetAtTime(0,n,.02)))}flap(){if(!this.ctx||!this.enabled)return;let t=this.ctx,e=t.currentTime,i=t.createBufferSource();i.buffer=this.noise.buffer;let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=900;let r=t.createGain();r.gain.setValueAtTime(0,e);for(let a=0;a<4;a++)r.gain.linearRampToValueAtTime(.25,e+a*.09+.02),r.gain.linearRampToValueAtTime(.03,e+a*.09+.08);r.gain.linearRampToValueAtTime(0,e+.45),i.connect(n).connect(r).connect(t.destination),i.start(e,Math.random()),i.stop(e+.5)}tickAlarm(t){if(this.alarm==="none"||!this.enabled||this.paused)return;let e=this.aG.gain,i=this.aOsc.frequency;for(;this.nextAlarm<t+.15;){let n=this.nextAlarm;this.alarm==="stall"?(i.setValueAtTime(330,n),e.setValueAtTime(.06,n),e.setValueAtTime(0,n+.14),i.setValueAtTime(262,n+.2),e.setValueAtTime(.06,n+.2),e.setValueAtTime(0,n+.34),this.nextAlarm+=.75):([880,660,494].forEach((r,a)=>{i.setValueAtTime(r,n+a*.16),e.setValueAtTime(.06,n+a*.16),e.setValueAtTime(0,n+a*.16+.12)}),this.nextAlarm+=1)}}setRate(t){this.rate=t}setEnabled(t){this.enabled=t,t||this.silence()}setPaused(t){this.paused=t,t&&this.silence()}silence(){if(!this.ctx)return;let t=this.ctx.currentTime;this.gain.gain.cancelScheduledValues(t),this.gain.gain.setTargetAtTime(0,t,.01),this.windG&&(this.windG.gain.setTargetAtTime(0,t,.05),this.aG.gain.cancelScheduledValues(t),this.aG.gain.setTargetAtTime(0,t,.02),this.alarm="none"),this.mode="off"}tick(){if(!this.ctx||!this.enabled||this.paused)return;let t=this.ctx.currentTime;this.tickAlarm(t);let e=this.rate,i=this.gain.gain,n=this.osc.frequency;if(e>this.lift){this.mode!=="lift"&&(i.cancelScheduledValues(t),i.setValueAtTime(0,t),this.nextBeep=t+.02,this.mode="lift");let r=Math.min(1750,640+175*e),a=Math.max(.1,Math.min(.42,.44-.065*e));for(;this.nextBeep<t+.12;){let o=this.nextBeep;n.setValueAtTime(r,o),i.setValueAtTime(.11,o),i.setValueAtTime(0,o+a*.52),this.nextBeep+=a}}else e<this.sinkAlarm?(this.mode!=="sink"&&(i.cancelScheduledValues(t),this.mode="sink"),n.setTargetAtTime(Math.max(180,430+38*(e-this.sinkAlarm)),t,.05),i.setTargetAtTime(.07,t,.03)):this.mode!=="off"&&this.silence()}};var De=s=>document.getElementById(s);function Ul(s){let t=s==="L"?' transform="translate(60 0) scale(-1 1)"':"",e=[14,22.5,31,39.5].map((i,n)=>`<rect x="${i}" y="${16+(n===0?2:n===3?1.5:0)}" width="8.6" height="${27-(n===0?3:0)}" rx="4.3" fill="url(#gf)" stroke="#111419" stroke-width="1"/><path d="M${i+1.6} ${28+(n===0?1:0)} h5.4" stroke="#0e1115" stroke-width="1" opacity="0.7"/>`).join("");return`<svg viewBox="0 0 60 70" aria-hidden="true"><defs>
  <linearGradient id="gf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#20252c"/><stop offset="0.45" stop-color="#4a525d"/><stop offset="1" stop-color="#22272e"/></linearGradient>
  <linearGradient id="gc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b8611a"/><stop offset="0.5" stop-color="#f39a3d"/><stop offset="1" stop-color="#b8611a"/></linearGradient>
  <linearGradient id="gt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7a4f"/><stop offset="1" stop-color="#b93a16"/></linearGradient>
  </defs><g${t}>
  <circle cx="30" cy="8.5" r="4" fill="none" stroke="#d5d8dd" stroke-width="2.2"/>
  <rect x="27.3" y="10.5" width="5.4" height="8" rx="2" fill="#8d939c"/>
  <rect x="2.5" y="24" width="55" height="11" rx="5.5" fill="url(#gt)" stroke="#7d2a10" stroke-width="1.1"/>
  <path d="M15 43 L45 43 L48.5 66 Q30 70 11.5 66 Z" fill="url(#gc)" stroke="#7d4510" stroke-width="1.1"/>
  <rect x="13.5" y="52" width="33" height="6.5" rx="2" fill="#262a30"/>
  <path d="M15 55.2 h30" stroke="#5d646e" stroke-width="0.8" stroke-dasharray="1.6 1.6"/>
  <rect x="13" y="30" width="35" height="16" rx="7" fill="#262b32"/>
  ${e}
  <path d="M46.5 21 Q54 25 52 36 Q50 43 43 43 Q38 42.5 39 38 Q44 35 44 28 Z" fill="url(#gf)" stroke="#111419" stroke-width="1.1"/>
  <path d="M47.5 25 Q50.5 29 49 35" fill="none" stroke="#6b7480" stroke-width="1.2" stroke-linecap="round" opacity="0.8"/>
</g></svg>`}var Ol=class{constructor(){this.el=De("hud"),this.alt=De("h-alt"),this.agl=De("h-agl"),this.vario=De("h-vario"),this.vbar=De("h-vbar"),this.vbox=De("h-vbox"),this.time=De("h-time"),this.sun=De("h-sun"),this.cam=De("h-cam"),this.ctrls=De("ctrls"),this.lh=De("c-lh"),this.rh=De("c-rh"),this.af=De("c-af"),this.lh.innerHTML=Ul("L"),this.rh.innerHTML=Ul("R"),De("g-l").innerHTML=Ul("L"),De("g-r").innerHTML=Ul("R"),this.lbox=De("c-left"),this.rbox=De("c-right"),this.lp=De("c-lp"),this.rp=De("c-rp"),this.ap=De("c-ap"),this.speedEl=De("h-speed"),this.toastEl=De("toast"),this.toastTimer=0}show(t){this.el.classList.toggle("hidden",!t),this.ctrls.classList.toggle("hidden",!t)}controls(t){this.lbox.style.setProperty("--v",t.bL.toFixed(3)),this.rbox.style.setProperty("--v",t.bR.toFixed(3)),this.af.style.height=t.bar*100+"%",this.lp.textContent=Math.round(t.bL*100)+"%",this.rp.textContent=Math.round(t.bR*100)+"%",this.ap.textContent=Math.round(t.bar*100)+"%"}setSpeed(t){this.speedEl.textContent="\xD7"+t,this.speedEl.classList.toggle("fast",t>1)}update(t,e,i,n,r){this.alt.textContent=Te(t.z,0),this.agl.textContent=Te(Math.max(0,t.agl??0),0);let a=t.vario;this.vario.textContent=ml(a,1),this.vbox.classList.toggle("up",a>.15),this.vbox.classList.toggle("down",a<-1.6);let o=ot(Math.abs(a)/5,0,1)*50;this.vbar.style.height=o+"%",this.vbar.style.bottom=a>=0?"50%":50-o+"%",this.vbar.classList.toggle("neg",a<0),this.time.textContent=Xi(i),this.sun.textContent=n,this.cam.textContent=r}toast(t,e="info",i=2600){this.toastEl.textContent=t,this.toastEl.className="toast show "+e,clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toastEl.className="toast"},i)}};var Ge=s=>document.getElementById(s),Bl=class{constructor(){this.el=Ge("cockpit"),this.rose=Ge("ck-rose"),this.hist=[],this.gainStart=null}show(t){this.el.classList.toggle("hidden",!t)}reset(){this.hist=[],this.gainStart=null}update(t,e,i,n,r,a){for(this.hist.push([a,t.z]);this.hist.length&&a-this.hist[0][0]>20;)this.hist.shift();let o=this.hist[0],c=this.hist.length>5?(t.z-o[1])/Math.max(1,a-o[0]):0;Math.abs(c)>15&&(this.hist=[[a,t.z]],c=0),c>.25&&this.gainStart===null&&(this.gainStart=t.z),c<-.4&&(this.gainStart=null);let l=this.gainStart===null?0:t.z-this.gainStart,h=Math.hypot(e.u,e.v)*3.6,u=(Math.atan2(-e.u,-e.v)*180/Math.PI+360)%360,d=Math.hypot(i.u,i.v)*3.6,p=(Math.atan2(-i.u,-i.v)*180/Math.PI+360)%360;Ge("ck-wind").textContent=h<1?"calma":Te(h,0)+" km/h",Ge("ck-wfrom").textContent=h<1?"":"da "+Wi(u)+" \xB7 "+Te(u,0)+"\xB0",Ge("ck-gwind").textContent="al campo "+(d<1?"calma":Te(d,0)+" da "+Wi(p));let f=Ge("ck-avg");f.textContent=ml(c,1),f.className=c>.2?"up":c<-1.8?"down":"",Ge("ck-gain").textContent=l>5?"guadagno +"+Te(l,0)+" m":"m/s su 20 s",n.cu?(Ge("ck-basek").textContent="base cumuli",Ge("ck-base").textContent=Te(n.lcl,0)+" m"):(Ge("ck-basek").textContent="plafond termico",Ge("ck-base").textContent=n.zi>150?Te(n.zi,0)+" m":"\u2013");let x=n.cu?n.lcl:n.zi;Ge("ck-dbase").textContent=x>150?t.z>x?"sopra di "+Te(t.z-x,0)+" m":"mancano "+Te(x-t.z,0)+" m":"nessuna termica";let g=Math.hypot(t.vx,t.vy)*3.6;Ge("ck-gs").textContent=Te(g,0)+" km/h";let m=t.vz<-.05?g/3.6/-t.vz:1/0;Ge("ck-as").textContent="aria "+Te(t.V*3.6,0)+" \xB7 eff "+(Number.isFinite(m)&&m<99?m.toFixed(1):"\u221E"),Ge("ck-lz").textContent=r.d>=1e3?(r.d/1e3).toFixed(1)+" km":Te(r.d,0)+" m";let v=Ge("ck-need");v.textContent="serve "+(Number.isFinite(r.need)&&r.need<99?r.need.toFixed(1):"\u2013"),v.className=r.need>Math.max(4,(Number.isFinite(m)?m:9)*.85)?"warn":"";let M=(t.psi*180/Math.PI+360)%360;Ge("ck-lzarrow").style.transform=`rotate(${r.bearing-M}deg)`,this.drawRose(M,e,h,i,d);let _=t.air.turb||0;this.turbAvg=(this.turbAvg||0)+(_-(this.turbAvg||0))*.12;let b=this.turbAvg,w=b<.35?0:b<.8?1:b<1.5?2:3,y=Ge("ck-turb");y.textContent=["calma","leggera","turbolenta","molto turbol."][w],y.className=w?"t"+w:"";let T=t.air.wakeKind===2?"scia di edifici":t.air.wakeKind===1?"scia di alberi":t.air.wakeKind===3?"scia del paese":(t.air.rotor||0)>.5?"rotore sottovento":w?"raffiche":"aria liscia";Ge("ck-turbw").textContent=T}drawRose(t,e,i,n,r){let a=this.rose,o=window.devicePixelRatio||1,c=a.clientWidth||88;a.width!==Math.round(c*o)&&(a.width=Math.round(c*o),a.height=Math.round(c*o));let l=a.getContext("2d");l.setTransform(o,0,0,o,0,0),l.clearRect(0,0,c,c);let h=c/2-4,u=c/2,d=c/2;l.strokeStyle="rgba(255,255,255,0.35)",l.lineWidth=1,l.beginPath(),l.arc(u,d,h,0,Math.PI*2),l.stroke();let p=-t*Math.PI/180;l.font="700 10px system-ui",l.textAlign="center",l.textBaseline="middle",[["N",0],["E",90],["S",180],["O",270]].forEach(([x,g])=>{let m=g*Math.PI/180+p;l.fillStyle=x==="N"?"#ffd25a":"rgba(255,255,255,0.7)",l.fillText(x,u+Math.sin(m)*(h-9),d-Math.cos(m)*(h-9))});for(let x=0;x<360;x+=30){let g=x*Math.PI/180+p;l.beginPath(),l.moveTo(u+Math.sin(g)*h,d-Math.cos(g)*h),l.lineTo(u+Math.sin(g)*(h-4),d-Math.cos(g)*(h-4)),l.stroke()}let f=(x,g,m,v)=>{if(g<1)return;let M=Math.atan2(x.u,x.v)+p,_=Math.min(h-12,8+g*.9),b=Math.sin(M),w=-Math.cos(M);l.strokeStyle=m,l.fillStyle=m,l.lineWidth=v,l.beginPath(),l.moveTo(u-b*_,d-w*_),l.lineTo(u+b*_,d+w*_),l.stroke(),l.beginPath(),l.moveTo(u+b*(_+5),d+w*(_+5)),l.lineTo(u+b*_-w*5,d+w*_+b*5),l.lineTo(u+b*_+w*5,d+w*_-b*5),l.closePath(),l.fill()};f(n,r,"rgba(120,220,255,0.8)",2),f(e,i,"#ffffff",3),l.fillStyle="#ffd25a",l.beginPath(),l.moveTo(u,d-6),l.lineTo(u+5,d+5),l.lineTo(u,d+2),l.lineTo(u-5,d+5),l.closePath(),l.fill()}};var kl=class{constructor(t,e,i,n){this.img=t,this.hf=e.near,this.sites=i,this.features=n,this.mini=document.getElementById("minimap"),this.fullWrap=document.getElementById("map-full"),this.full=document.getElementById("map-canvas"),this.fullOn=!1,this.miniOn=!0,this.miniRadius=3200;let r=a=>this.hf.inside(a.x,a.y,200);this.places=(n.places||[]).filter(r),this.peaks=(n.peaks||[]).filter(a=>r(a)&&a.ele&&a.ele>500).sort((a,o)=>o.ele-a.ele).slice(0,14)}toggleFull(t=!this.fullOn){return this.fullOn=t,this.fullWrap.classList.toggle("hidden",!t),t}toggleMini(t=!this.miniOn){this.miniOn=t,this.mini.classList.toggle("hidden",!t)}imgXY(t,e){let i=this.hf,n=this.img.width,r=this.img.height;return[(t-i.x0)/(i.x1-i.x0)*n,(i.y1-e)/(i.y1-i.y0)*r]}drawClouds(t,e,i,n){if(i)for(let r of i){if(r.a<.08)continue;let[a,o]=e(r.x,r.y);t.fillStyle=`rgba(255,255,255,${.22*r.a})`,t.beginPath(),t.arc(a,o,Math.max(2,r.R*n),0,Math.PI*2),t.fill()}}drawOverlays(t,e,i,n,r={}){t.lineWidth=Math.max(1,1.4*n);for(let a of this.features.lines||[])t.strokeStyle=a.kind==="hv"?"rgba(255,70,60,0.9)":"rgba(255,140,60,0.8)",t.setLineDash(a.kind==="hv"?[]:[4,3]),t.beginPath(),a.pts.forEach((o,c)=>{let[l,h]=e(o[0],o[1]);c?t.lineTo(l,h):t.moveTo(l,h)}),t.stroke();t.setLineDash([]);for(let a of this.sites.landings)a.polygon&&(t.fillStyle="rgba(80,255,140,0.35)",t.strokeStyle="rgba(80,255,140,0.95)",t.lineWidth=1.5,t.beginPath(),a.polygon.forEach((o,c)=>{let[l,h]=e(o[0],o[1]);c?t.lineTo(l,h):t.moveTo(l,h)}),t.closePath(),t.fill(),t.stroke());if(this.zone){let a=this.zone,[o,c]=e(a.x,a.y),[l]=e(a.x+a.r,a.y);t.strokeStyle="rgba(120,230,255,0.95)",t.fillStyle="rgba(120,230,255,0.15)",t.lineWidth=1.6,t.setLineDash([5,4]),t.beginPath(),t.arc(o,c,Math.max(4,Math.abs(l-o)),0,Math.PI*2),t.fill(),t.stroke(),t.setLineDash([]),r.labels&&this.label(t,o+8,c,"zona manovre","#9fe8ff")}for(let a of this.sites.takeoffs){let[o,c]=e(a.x,a.y);t.fillStyle="#ffd25a",t.strokeStyle="#000",t.lineWidth=1,t.beginPath(),t.moveTo(o,c-7),t.lineTo(o+6,c+5),t.lineTo(o-6,c+5),t.closePath(),t.fill(),t.stroke(),r.labels&&this.label(t,o+8,c+4,a.name+" "+Math.round(a.h)+" m","#ffd25a")}if(i&&i.track&&i.track.length>1){t.lineWidth=2.2;for(let h=1;h<i.track.length;h++){let u=i.track[h-1],d=i.track[h],p=d.vz;t.strokeStyle=p>.2?"rgba(90,255,120,0.95)":p<-2?"rgba(255,90,90,0.9)":"rgba(255,255,255,0.85)";let[f,x]=e(u.x,u.y),[g,m]=e(d.x,d.y);t.beginPath(),t.moveTo(f,x),t.lineTo(g,m),t.stroke()}let[a,o]=e(i.track[i.track.length-1].x,i.track[i.track.length-1].y),[c,l]=e(i.x,i.y);t.strokeStyle="rgba(255,255,255,0.85)",t.beginPath(),t.moveTo(a,o),t.lineTo(c,l),t.stroke()}if(i&&i.state!=="idle"){let[a,o]=e(i.x,i.y);t.save(),t.translate(a,o),t.rotate(i.psi),t.fillStyle="#fff",t.strokeStyle="#000",t.lineWidth=1.5,t.beginPath(),t.moveTo(0,-10),t.lineTo(7,8),t.lineTo(0,4),t.lineTo(-7,8),t.closePath(),t.fill(),t.stroke(),t.restore()}}label(t,e,i,n,r="#fff"){t.font="600 12px system-ui, sans-serif",t.lineWidth=3,t.strokeStyle="rgba(0,0,0,0.75)",t.strokeText(n,e,i),t.fillStyle=r,t.fillText(n,e,i)}windArrow(t,e,i,n){if(!n||n.kmh<.5){this.label(t,e-16,i+4,"calma","#cfe");return}let r=(n.from+180)*Math.PI/180;t.save(),t.translate(e,i),t.rotate(r),t.strokeStyle="#cfe",t.fillStyle="#cfe",t.lineWidth=2.5,t.beginPath(),t.moveTo(0,12),t.lineTo(0,-10),t.stroke(),t.beginPath(),t.moveTo(0,-14),t.lineTo(5,-6),t.lineTo(-5,-6),t.closePath(),t.fill(),t.restore(),this.label(t,e+12,i+4,Math.round(n.kmh)+" km/h","#cfe")}drawMini(t,e,i){if(!this.miniOn||!this.img)return;let n=this.mini,r=window.devicePixelRatio||1,a=n.clientWidth,o=n.clientHeight;n.width!==a*r&&(n.width=a*r,n.height=o*r);let c=n.getContext("2d");c.setTransform(r,0,0,r,0,0),c.clearRect(0,0,a,o);let l=this.miniRadius,h=t.x,u=t.y,d=a/(2*l),p=(v,M)=>[a/2+(v-h)*d,o/2-(M-u)*d],[f,x]=this.imgXY(h-l,u+l),[g,m]=this.imgXY(h+l,u-l);c.fillStyle="#123",c.fillRect(0,0,a,o),c.drawImage(this.img,f,x,g-f,m-x,0,0,a,o),this.drawClouds(c,p,i,d),this.drawOverlays(c,p,t,1),this.windArrow(c,22,22,e),c.fillStyle="#fff",c.font="700 11px system-ui",c.fillText("N",a-14,15)}drawFull(t,e,i){if(!this.fullOn||!this.img)return;let n=this.full,r=window.devicePixelRatio||1,a=n.clientWidth,o=n.clientHeight;(n.width!==Math.round(a*r)||n.height!==Math.round(o*r))&&(n.width=Math.round(a*r),n.height=Math.round(o*r));let c=n.getContext("2d");c.setTransform(r,0,0,r,0,0),c.fillStyle="#0b1622",c.fillRect(0,0,a,o);let l=this.img.width,h=this.img.height,u=Math.min(a/l,o/h),d=(a-l*u)/2,p=(o-h*u)/2;c.drawImage(this.img,d,p,l*u,h*u);let f=(v,M)=>{let[_,b]=this.imgXY(v,M);return[d+_*u,p+b*u]};c.save(),c.beginPath(),c.rect(d,p,l*u,h*u),c.clip();for(let v of this.places){let[M,_]=f(v.x,v.y);c.fillStyle="#fff",c.beginPath(),c.arc(M,_,2.5,0,6.3),c.fill(),this.label(c,M+5,_-4,v.name)}for(let v of this.peaks){let[M,_]=f(v.x,v.y);c.fillStyle="#ffe9b0",c.beginPath(),c.moveTo(M,_-4),c.lineTo(M+4,_+3),c.lineTo(M-4,_+3),c.fill(),this.label(c,M+6,_+4,v.name+" "+Math.round(v.ele),"#ffe9b0")}this.drawClouds(c,f,i,l*u/(this.hf.x1-this.hf.x0)),this.drawOverlays(c,f,t,1.3,{labels:!0}),c.restore();let[x]=f(0,0),[g]=f(2e3,0),m=g-x;c.fillStyle="rgba(0,0,0,0.55)",c.fillRect(16,o-40,m+20,26),c.strokeStyle="#fff",c.lineWidth=2,c.beginPath(),c.moveTo(26,o-22),c.lineTo(26+m,o-22),c.stroke(),this.label(c,26,o-27,"2 km"),this.windArrow(c,a-60,40,e),this.label(c,a-64,76,"N \u2191")}};var zh=5e3,Lf=160;function py(){let t=Fn(128,4,4,91),e=new Uint8Array(16384*4);for(let n=0;n<128;n++)for(let r=0;r<128;r++){let a=(r+.5)/128*2-1,o=(n+.5)/128*2-1,c=Math.sqrt(a*a+o*o),l=t[n*128+r],h=ot(1-c*(.85+.45*(1-l)),0,1);h=Math.pow(h,.8)*(.55+.6*l);let u=(n*128+r)*4;e[u]=e[u+1]=e[u+2]=255,e[u+3]=ot(h,0,1)*255}let i=new ci(e,128,128,ze);return i.minFilter=Ze,i.magFilter=xe,i.generateMipmaps=!0,i.needsUpdate=!0,i}function my(s){let t=s>>>0||1;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var zl=class{constructor(t){let e=new Hi(1,1),i=new Vr;i.index=e.index,i.setAttribute("position",e.attributes.position),i.setAttribute("uv",e.attributes.uv),this.aCenter=new An(new Float32Array(zh*3),3),this.aInfo=new An(new Float32Array(zh*4),4),this.aCenter.setUsage(ll),this.aInfo.setUsage(ll),i.setAttribute("aCenter",this.aCenter),i.setAttribute("aInfo",this.aInfo),i.instanceCount=0,this.geo=i,this.uniforms={uTex:{value:py()},uSunDir:{value:new U(0,1,0)},uSunCol:{value:new zt(1,1,1)},uSunI:{value:5},uAmb:{value:new zt(.55,.62,.72)},uFogCol:{value:new zt(.7,.75,.8)},uFogD:{value:2e-5}};let n=new xi({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:`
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
        }`});this.mesh=new Bt(i,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,t.add(this.mesh);let r=new ji(1,14,8),a=new Ji({colorWrite:!1,depthWrite:!1});this.proxy=new Sr(r,a,Lf),this.proxy.castShadow=!0,this.proxy.receiveShadow=!1,this.proxy.frustumCulled=!1,this.proxy.count=0,t.add(this.proxy),this.m4=new de,this.q=new gi,this.sc=new U,this.ps=new U,this.layouts=new Map,this.order=[],this.tmp=new U,this.frame=0}layout(t){let e=this.layouts.get(t.seed);if(e)return e;let i=my(t.seed),n=Math.round(22+26*i());e=[];for(let r=0;r<n;r++){let a=i()*Math.PI*2,o=Math.sqrt(i())*.95,c=Math.pow(Math.max(0,1-o*o),.65);e.push({x:Math.cos(a)*o,z:Math.sin(a)*o,y:i()*c,s:.32+.3*i(),base:o})}for(let r=0;r<10;r++){let a=r/10*Math.PI*2+i(),o=.25+.55*i();e.push({x:Math.cos(a)*o,z:Math.sin(a)*o,y:.02,s:.38+.2*i(),base:o})}return this.layouts.set(t.seed,e),e}update(t,e,i,n){let r=this.uniforms;r.uSunDir.value.copy(i.sunDir),r.uSunCol.value.copy(i.sun.color),r.uSunI.value=i.sun.intensity,r.uFogCol.value.copy(n.fog.color),r.uFogD.value=n.fog.density,r.uAmb.value.setRGB(.5,.58,.7).multiplyScalar(.4+n.environmentIntensity);let a=[],o=e.position;for(let u of t){if(u.a<=.01)continue;let d=this.layout(u),p=u.R,f=u.H,x=u.x,g=-u.y,m=ot(u.a,0,1)*(.55+.45*Math.min(1,u.g*2)),v=Math.max(.35,Math.min(1,u.g*2.2))*(u.a<.6?.6+.4*u.a:1),M=Math.ceil(d.length*v);for(let _=0;_<M&&a.length<zh;_++){let b=d[_],w=(b.s*p*.95+40)*(.6+.4*Math.min(1,u.g*1.5)),y=u.base+w*.32+b.y*Math.max(0,f-w*.4);a.push([x+b.x*p,y,g+b.z*p,w*1.9,(y-u.base)/Math.max(f,60),m*(.75+.25*b.base),u.base])}}for(let u of a)u[7]=(u[0]-o.x)**2+(u[1]-o.y)**2+(u[2]-o.z)**2;a.sort((u,d)=>d[7]-u[7]);let c=this.aCenter.array,l=this.aInfo.array;for(let u=0;u<a.length;u++){let d=a[u];c[u*3]=d[0],c[u*3+1]=d[1],c[u*3+2]=d[2],l[u*4]=d[3],l[u*4+1]=d[4],l[u*4+2]=d[5],l[u*4+3]=d[6]}this.geo.instanceCount=a.length,this.aCenter.needsUpdate=!0,this.aInfo.needsUpdate=!0;let h=0;for(let u of t){if(h>=Lf)break;if(u.a<.15)continue;let d=Math.max(.2,u.a);this.ps.set(u.x,u.base+u.H*.35,-u.y),this.sc.set(u.R*.82*d,Math.max(30,u.H*.45),u.R*.82*d),this.m4.compose(this.ps,this.q,this.sc),this.proxy.setMatrixAt(h++,this.m4)}this.proxy.count=h,this.proxy.instanceMatrix.needsUpdate=!0,this.layouts.size>600&&this.layouts.clear()}};var Ti=s=>document.getElementById(s),Pf=[["Temperature",[["tmax","T massima al suolo",0,40,.5,"\xB0C"],["amp","Escursione giorno-notte",2,16,.5,"\xB0C"],["td","Rugiada al suolo (Td)",-12,24,.5,"\xB0C"],["t1500","T a 1500 m",-12,26,.5,"\xB0C"],["lapse","Gradiente fino all'inversione",.4,1,.01,"\xB0C/100 m"],["lapseUp","Gradiente sopra l'inversione",.4,1,.01,"\xB0C/100 m"]]],["Inversione",[["invBase","Quota della base",300,5500,50,"m"],["invThick","Spessore",0,800,25,"m"],["invDT","Intensit\xE0",0,8,.5,"\xB0C"]]],["Vento",[["w0kmh","Al suolo",0,50,1,"km/h","w0dir"],["w1kmh","A 1000 m",0,60,1,"km/h","w1dir"],["w2kmh","A 2500 m",0,80,1,"km/h","w2dir"]]],["Cielo e mare",[["veilAm","Velature al mattino",0,1,.05,"%"],["veilPm","Velature al pomeriggio",0,1,.05,"%"],["tsea","T del mare",10,30,.5,"\xB0C"]]],["Evoluzione nella giornata",[["dTd","Umidit\xE0 (Td) per ora",-1,1,.05,"\xB0C/h"],["dT1500","T in quota per ora",-1,1,.05,"\xB0C/h"]]]];function gy(s,t){return t==="%"?Math.round(s*100)+" %":t==="\xB0C/100 m"?s.toFixed(2)+" "+t:t==="\xB0C/h"?(s>0?"+":"")+s.toFixed(2)+" "+t:(Math.abs(s)<10&&s%1?s.toFixed(1):String(Math.round(s)))+" "+t}var Hl=class{constructor(t,e){this.day=t,this.ctx=e,this.el=Ti("daypanel"),this.inputs={},this.minutesView=750,this.dirty=!1,this.build()}build(){let t=Ti("dp-presets");t.innerHTML=Object.entries(Rh).map(([i,n])=>`<button class="chip" data-p="${i}">${n.label}</button>`).join(""),t.querySelectorAll("button").forEach(i=>i.onclick=()=>{let n=Rh[i.dataset.p].p;this.day.set({...Zs,tsea:this.day.p.tsea,...n}),this.sync(),this.changed()});let e=Ti("dp-form");e.innerHTML=Pf.map(([i,n])=>`<fieldset><legend>${i}</legend>${n.map(([r,a,o,c,l,h,u])=>`
      <label class="dp-row"><span>${a}</span>
        ${u?`<select data-dir="${u}">${[...Array(16).keys()].map(d=>`<option value="${d*22.5}">${Wi(d*22.5)}</option>`).join("")}</select>`:""}
        <input type="range" data-k="${r}" min="${o}" max="${c}" step="${l}">
        <b data-v="${r}"></b></label>`).join("")}</fieldset>`).join("")+'<fieldset><legend>Brezza di mare</legend><label class="dp-row"><span>Brezza attiva</span><input type="checkbox" id="dp-breeze"><b></b></label></fieldset>',e.querySelectorAll("input[type=range]").forEach(i=>{this.inputs[i.dataset.k]=i,i.oninput=()=>{this.day.set({[i.dataset.k]:Number(i.value)}),this.showVal(i.dataset.k),this.changed()}}),e.querySelectorAll("select[data-dir]").forEach(i=>{this.inputs[i.dataset.dir]=i,i.onchange=()=>{this.day.set({[i.dataset.dir]:Number(i.value)}),this.changed()}}),Ti("dp-breeze").onchange=i=>{this.day.set({breeze:i.target.checked?1:0}),this.changed()},Ti("dp-hour").oninput=i=>{this.minutesView=Number(i.target.value),this.draw()},Ti("dp-close").onclick=()=>this.close(),Ti("dp-reset").onclick=()=>{this.day.set({...Zs,tsea:Ks(this.ctx.doy())}),this.sync(),this.changed()},window.addEventListener("resize",()=>{this.isOpen()&&this.draw()})}units(t){for(let[,e]of Pf)for(let i of e)if(i[0]===t)return i[5];return""}showVal(t){let e=this.el.querySelector(`[data-v="${t}"]`);e&&(e.textContent=gy(this.day.p[t],this.units(t)))}sync(){for(let[t,e]of Object.entries(this.inputs))if(e.tagName==="SELECT"){let i=Math.round((this.day.p[t]%360+360)%360/22.5)*22.5%360;e.value=String(i)}else e.value=String(this.day.p[t]),this.showVal(t);Ti("dp-breeze").checked=!!this.day.p.breeze}changed(){this.dirty=!0,this.draw(),this.ctx.onApply(!1)}isOpen(){return!this.el.classList.contains("hidden")}open(){this.minutesView=Math.round(this.ctx.minutes());let t=Ti("dp-hour");t.value=String(ot(this.minutesView,480,1140)),this.dirty=!1,this.sync(),this.el.classList.remove("hidden"),requestAnimationFrame(()=>this.draw())}close(){this.el.classList.add("hidden"),this.ctx.onClose(this.dirty)}draw(){let t=this.minutesView,e=this.day.diag(t,this.ctx.sunElev(t)),i=this.day.breeze(t,this.ctx.doy()),n=i.k*i.max*3.6,r=Tl(e,this.day,n);Ti("dp-hourlbl").textContent=Xi(t);let a=e.cu?`base cumuli <b>${Te(e.lcl,0)} m</b> \xB7 spessore nube <b>${Te(e.depth,0)} m</b>`:`plafond <b>${e.zi>150?Te(e.zi,0)+" m":"\u2013"}</b> \xB7 cumuli non si formano (base teorica ${Te(e.lcl,0)} m)`;Ti("dp-sum").innerHTML=`<div class="dp-verdict">${r.verdict}: ${r.term}${r.climb>.3?` (~${r.climb.toFixed(1)} m/s nei nuclei)`:""}</div>
      <div>${e.sky}</div>
      <div>al suolo ${e.Ts.toFixed(1)} \xB0C, bolla ${e.T0.toFixed(1)} \xB0C, rugiada ${e.Td.toFixed(1)} \xB0C \xB7 ${a}</div>
      <div>vento a 1000 m ${Math.round(this.day.p.w1kmh)} km/h da ${Wi(this.day.p.w1dir)} \xB7 brezza al campo ${Math.round(n)} km/h</div>
      ${r.notes.length?`<div class="dp-notes">${r.notes.join(" \xB7 ")}</div>`:""}`,this.drawEmagram(e,t),this.drawDay()}drawEmagram(t,e){let i=Ti("dp-emagram"),n=window.devicePixelRatio||1,r=i.clientWidth,a=i.clientHeight;i.width=r*n,i.height=a*n;let o=i.getContext("2d");o.setTransform(n,0,0,n,0,0),o.clearRect(0,0,r,a);let c=ot(Math.max(4e3,(t.cloudTop||0)+600),4e3,1e4),l=this.day,h=Math.ceil((t.T0+4)/5)*5,u=Math.floor((l.envT(c,e)-4)/5)*5,d={l:38,r:10,t:10,b:22},p=v=>d.l+(v-u)/(h-u)*(r-d.l-d.r),f=v=>a-d.b-v/c*(a-d.t-d.b);o.font="10px system-ui",o.lineWidth=1,o.strokeStyle="rgba(255,255,255,0.08)",o.fillStyle="rgba(255,255,255,0.5)";for(let v=u;v<=h;v+=5)o.beginPath(),o.moveTo(p(v),f(0)),o.lineTo(p(v),f(c)),o.stroke(),o.fillText(v+"\xB0",p(v)-7,a-7);let x=c>6e3?1e3:500;for(let v=0;v<=c;v+=x)o.beginPath(),o.moveTo(d.l,f(v)),o.lineTo(r-d.r,f(v)),o.stroke(),o.fillText(String(v),2,f(v)+3);o.strokeStyle="rgba(255,190,120,0.12)";for(let v=u;v<=h+40;v+=5)o.beginPath(),o.moveTo(p(v),f(0)),o.lineTo(p(v-Ys*c/100),f(c)),o.stroke();o.setLineDash([2,4]),o.strokeStyle="rgba(255,210,90,0.45)",o.fillStyle="rgba(255,210,90,0.8)";for(let v of this.ctx.sites.takeoffs)o.beginPath(),o.moveTo(d.l,f(v.h)),o.lineTo(r-d.r,f(v.h)),o.stroke(),o.fillText(v.name,r-d.r-92,f(v.h)-3);o.setLineDash([]),l.p.invDT>0&&l.p.invThick>0&&(o.fillStyle="rgba(255,120,60,0.12)",o.fillRect(d.l,f(l.p.invBase+l.p.invThick),r-d.l-d.r,f(l.p.invBase)-f(l.p.invBase+l.p.invThick))),t.cu&&(o.fillStyle="rgba(255,255,255,0.16)",o.fillRect(d.l,f(t.cloudTop),r-d.l-d.r,f(t.lcl)-f(t.cloudTop))),o.strokeStyle="#ff6b5f",o.lineWidth=2.2,o.beginPath();for(let v=0;v<=c;v+=25){let M=p(l.envT(v,e)),_=f(v);v?o.lineTo(M,_):o.moveTo(M,_)}o.stroke(),o.strokeStyle="#6fb6ff",o.setLineDash([5,4]),o.lineWidth=1.6,o.beginPath(),o.moveTo(p(t.Td),f(0)),o.lineTo(p(t.Td-Ah*t.lcl/100),f(t.lcl)),o.stroke(),o.setLineDash([]),o.strokeStyle="#ffd25a",o.lineWidth=2,o.beginPath();let g=t.cu?t.cloudTop:t.zi;for(let v=0;v<=Math.min(c,g+1);v+=25){let M=p(t.Tp(v)),_=f(v);v?o.lineTo(M,_):o.moveTo(M,_)}o.stroke();let m=(v,M,_)=>{o.strokeStyle=_,o.fillStyle=_,o.lineWidth=1.4,o.beginPath(),o.moveTo(d.l,f(v)),o.lineTo(r-d.r,f(v)),o.stroke(),o.font="600 11px system-ui",o.fillText(M,d.l+4,f(v)-4),o.font="10px system-ui"};t.cu?(m(t.lcl,"base "+Math.round(t.lcl)+" m","#ffffff"),m(t.cloudTop,"cima "+Math.round(t.cloudTop)+" m","rgba(255,255,255,0.6)")):t.zi>150&&m(t.zi,"plafond "+Math.round(t.zi)+" m","#9fe7ff"),o.fillStyle="rgba(255,255,255,0.6)",o.fillText("\u2014 curva di stato   \u2014 bolla (+1,5 \xB0C)   - - rugiada",d.l+4,d.t+10)}drawDay(){let t=Ti("dp-daychart"),e=window.devicePixelRatio||1,i=t.clientWidth,n=t.clientHeight;t.width=i*e,t.height=n*e;let r=t.getContext("2d");r.setTransform(e,0,0,e,0,0),r.clearRect(0,0,i,n);let a=this.day.forecast(this.ctx.sunElev,8,18),o=ot(Math.max(2500,...a.map(p=>(p.cu?Math.min(p.cloudTop,6e3):p.zi)+300)),2500,6500),c={l:38,r:10,t:14,b:20},l=p=>c.l+(p-8)/10*(i-c.l-c.r),h=p=>n-c.b-p/o*(n-c.t-c.b);r.font="10px system-ui",r.fillStyle="rgba(255,255,255,0.5)",r.strokeStyle="rgba(255,255,255,0.08)";for(let p=0;p<=o;p+=1e3)r.beginPath(),r.moveTo(c.l,h(p)),r.lineTo(i-c.r,h(p)),r.stroke(),r.fillText(String(p),2,h(p)+3);for(let p=8;p<=18;p+=2)r.fillText(p+"h",l(p)-6,n-6);let u=(i-c.l-c.r)/a.length*.8;for(let p of a){let f=l(p.h)-u/2,x=ot(p.wstar*1.15/3.2,0,1);p.zi>150&&p.wstar>.35&&(r.fillStyle=`rgba(${Math.round(60+195*x)}, ${Math.round(170+40*(1-x))}, ${Math.round(255-180*x)}, 0.55)`,r.fillRect(f,h(p.zi),u,h(0)-h(p.zi))),p.cu&&(r.fillStyle=p.depth>3500?"rgba(180,180,200,0.9)":"rgba(255,255,255,0.75)",r.fillRect(f,h(Math.min(p.cloudTop,o)),u,h(p.lcl)-h(Math.min(p.cloudTop,o))))}r.strokeStyle="#7cf2c8",r.lineWidth=1.6,r.beginPath(),a.forEach((p,f)=>{let x=n-c.b-p.br*3.6/30*(n-c.t-c.b)*.35;f?r.lineTo(l(p.h),x):r.moveTo(l(p.h),x)}),r.stroke();let d=l(this.minutesView/60);r.strokeStyle="#ffd25a",r.lineWidth=1.5,r.beginPath(),r.moveTo(d,c.t),r.lineTo(d,n-c.b),r.stroke(),r.fillStyle="rgba(255,255,255,0.65)",r.fillText("plafond e forza della termica (colore) \xB7 nubi in bianco \xB7 brezza in verde",c.l+4,c.t-3)}};var la=class{constructor(t,e,i){this.x=t,this.y=e;let n=Math.max(i.height(t,e),0);this.group=new we,this.group.position.set(t,n,-e);let r=new Bt(new zi(.05,.07,6,6),new le({color:12567495,roughness:.5,metalness:.4}));r.position.y=3,this.group.add(r);let a=new zi(.42,.22,2.4,14,5,!0);a.translate(0,-1.2,0);let o=[],c=a.attributes.position;for(let l=0;l<c.count;l++){let u=Math.floor(-c.getY(l)/2.4*5-.001)%2===0?new zt(16734751):new zt(16119285);o.push(u.r,u.g,u.b)}a.setAttribute("color",new Yt(o,3)),this.sock=new Bt(a,new le({vertexColors:!0,side:hi,roughness:.8})),this.pivot=new we,this.pivot.position.y=5.9,this.pivot.add(this.sock),this.group.add(this.pivot),this.t=Math.random()*10}update(t,e){this.t+=t;let i=Math.hypot(e.u,e.v)*3.6,n=ot(i/26,0,1),r=Math.atan2(e.u,e.v),a=Math.sin(this.t*(3+i*.2))*(.05+.08*n);this.pivot.rotation.order="YXZ",this.pivot.rotation.y=-r+a*.6,this.pivot.rotation.x=n*86*ft+4*ft+a}};function If(s,t,e){let i=Math.max(e.height(s,t),0)+.08,n=new we,r=new Bt(new Rr(6,40),new le({color:16738842,roughness:.9}));r.rotation.x=-Math.PI/2;let a=new Bt(new Nr(2.2,3.4,40),new le({color:16777215,roughness:.9}));return a.rotation.x=-Math.PI/2,a.position.y=.02,n.add(r,a),n.position.set(s,i,-t),n.traverse(o=>{o.material&&(o.material.polygonOffset=!0,o.material.polygonOffsetFactor=-2)}),n}var Vl=class{constructor(t,e,i){this.container=t,this.items=e.map(n=>{let r=document.createElement("div");r.className="plabel",r.textContent=n.name,t.appendChild(r);let a=Math.max(i.height(n.x,n.y),0);return{el:r,v:new U(n.x,a+40,-n.y),shown:!1}}),this.on=!0,this.tmp=new U}toggle(t=!this.on){return this.on=t,t||this.items.forEach(e=>{e.el.style.display="none",e.shown=!1}),t}update(t,e,i){if(!this.on)return;let n=[],r=[];for(let a of this.items){let o=a.v.distanceTo(t.position),c=this.tmp.copy(a.v).applyMatrix4(t.matrixWorldInverse).z<-1;this.tmp.copy(a.v).project(t);let l=c&&o<9e3&&Math.abs(this.tmp.x)<1.05&&Math.abs(this.tmp.y)<1.05;a.d=o,a.sx=(this.tmp.x+1)/2*e,a.sy=(1-this.tmp.y)/2*i,l?r.push(a):a.shown&&(a.el.style.display="none",a.shown=!1)}r.sort((a,o)=>a.d-o.d);for(let a of r){let c=!n.some(l=>Math.abs(l.sx-a.sx)<90&&Math.abs(l.sy-a.sy)<22);c!==a.shown&&(a.el.style.display=c?"block":"none",a.shown=c),c&&(n.push(a),a.el.style.transform=`translate(${a.sx}px, ${a.sy}px) translate(-50%, -100%)`,a.el.style.opacity=String(ot(1.25-a.d/9e3,.3,1)))}}};var Df="termiche.voice",Gl=()=>typeof window<"u"&&"speechSynthesis"in window;function Hh(s){let t=s.name.toLowerCase(),e=0;return/natural|neural|online/.test(t)&&(e+=100),/google/.test(t)&&(e+=80),/premium|enhanced|avanzat|siri/.test(t)&&(e+=70),/alice|federica|emma|paola|luca|isabella|elsa|diego|giuseppe|benigno|calogero|cataldo|fabiola|fiamma|gianni|imelda|irma|lisandro|palmira|pierina|rinaldo/.test(t)&&(e+=20),/compact|espeak|eloquence/.test(t)&&(e-=60),s.localService||(e+=10),e}var Ke={list:[],chosen:null,ready:!1,listeners:[],init(){if(!Gl())return;let s=()=>{let t=speechSynthesis.getVoices();this.list=t.filter(i=>/^it/i.test(i.lang)).sort((i,n)=>Hh(n)-Hh(i));let e=null;try{e=localStorage.getItem(Df)}catch{}this.chosen=this.list.find(i=>i.voiceURI===e)||this.list[0]||null,this.ready=!0,this.listeners.forEach(i=>i(this.list))};s(),speechSynthesis.addEventListener?speechSynthesis.addEventListener("voiceschanged",s):speechSynthesis.onvoiceschanged=s},onList(s){this.listeners.push(s),this.ready&&s(this.list)},choose(s){this.chosen=this.list.find(t=>t.voiceURI===s)||this.chosen;try{localStorage.setItem(Df,this.chosen?this.chosen.voiceURI:"")}catch{}},natural(){return!!this.chosen&&Hh(this.chosen)>=80},cancel(){Gl()&&speechSynthesis.cancel()},speak(s,{urgent:t=!1,onend:e=null}={}){if(!Gl()){e&&e();return}speechSynthesis.cancel();let n=s.replace(/\.\.\./g,"\u2026").replace(/—/g,", ").replace(/\s+/g," ").trim().split(/(?<=[.!?…:;])\s+/).map(a=>a.replace(/[:;]$/,",").trim()).filter(Boolean),r=this.natural();n.forEach((a,o)=>{let c=new SpeechSynthesisUtterance(a);c.lang="it-IT",this.chosen&&(c.voice=this.chosen),c.rate=t?r?1.12:1.05:r?1:.94,c.pitch=r?1:.96,o===n.length-1&&e&&(c.onend=e,c.onerror=e),speechSynthesis.speak(c)})},speaking(){return Gl()&&(speechSynthesis.speaking||speechSynthesis.pending)}};var ne=s=>document.getElementById(s),Nf={gallodoro:[{label:"E",hd:100},{label:"NE",hd:70},{label:"SE",hd:130}],veneretta:[{label:"E",hd:85},{label:"NE",hd:62},{label:"SO",hd:220}]};function Bn(s,t,e,i){s.innerHTML="";for(let n of t){let r=document.createElement("button");r.className="chip"+(n.value===e?" on":""),r.innerHTML=n.html,r.onclick=()=>{[...s.children].forEach(a=>a.classList.remove("on")),r.classList.add("on"),i(n.value)},s.appendChild(r)}}function xy(){try{return new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Rome"}).format(new Date)}catch{return new Date().toISOString().slice(0,10)}}var Wl=class{constructor(t,e,i,n,r,a){this.sites=t,this.origin=e,this.onChange=n,this.cfg={takeoff:t.takeoffs[0].id,launch:0,wing:"ena",date:xy(),minutes:750,windFrom:90,windKmh:0,quality:i,terrain:"sat",turb:"real",fov:100,incidents:"real",coach:"voce"};try{let l=JSON.parse(localStorage.getItem("termiche.cfg")||"null");l&&Object.assign(this.cfg,l,{quality:i})}catch{}this.buildTakeoffs(),this.buildWing(),this.buildTime(),Bn(ne("m-q"),["alta","media","bassa"].map(l=>({value:l,html:l})),i,l=>a(l)),Bn(ne("m-terrain"),[{value:"sat",html:"satellite"},{value:"draw",html:"disegnato"}],this.cfg.terrain,l=>{this.cfg.terrain=l,this.save(),n("terrain")}),Bn(ne("m-turb"),[{value:"off",html:"spenta"},{value:"real",html:"realistica"},{value:"forte",html:"forte"}],this.cfg.turb,l=>{this.cfg.turb=l,this.save(),n("turb")}),Bn(ne("m-inc"),[{value:"off",html:"no"},{value:"real",html:"realistici"},{value:"severi",html:"severi"}],this.cfg.incidents,l=>{this.cfg.incidents=l,this.save(),n("incidents")}),Bn(ne("m-coach"),[{value:"voce",html:"a voce"},{value:"testo",html:"solo testo"},{value:"off",html:"spento"}],this.cfg.coach,l=>{this.cfg.coach=l,this.save(),n("coach")}),Ke.init();let o=ne("m-voice");Ke.onList(l=>{o.innerHTML=l.length?l.map(h=>`<option value="${h.voiceURI}">${h.name.replace(/Microsoft |Google /,"").replace(/\s*\(.*?\)\s*/g," ").trim()}${/natural|neural|online|google/i.test(h.name)?" \xB7 naturale":""}</option>`).join(""):"<option>nessuna voce italiana</option>",Ke.chosen&&(o.value=Ke.chosen.voiceURI),ne("m-vnote").textContent=l.length?Ke.natural()?"":"Le voci di questo dispositivo sono un po' meccaniche. Pi\xF9 naturali: Edge (voci \xABOnline Natural\xBB) o Chrome (\xABGoogle italiano\xBB); su iPhone e Mac si pu\xF2 scaricare una voce italiana \xABavanzata\xBB nelle impostazioni di accessibilit\xE0.":"Questo browser non ha voci italiane: l'istruttore parla solo per iscritto."}),o.onchange=()=>{Ke.choose(o.value),Ke.speak("Ciao, sono il tuo istruttore. Tieni la vela in pressione e guarda sempre dove vai.")},ne("m-vtest").onclick=()=>Ke.speak("Ciao, sono il tuo istruttore. Tieni la vela in pressione e guarda sempre dove vai.");let c=ne("m-fov");c.value=this.cfg.fov,ne("m-fovlbl").textContent=this.cfg.fov+"\xB0",c.oninput=()=>{this.cfg.fov=+c.value,ne("m-fovlbl").textContent=c.value+"\xB0",n("fov")},c.onchange=()=>this.save(),ne("m-go").onclick=()=>{this.save(),r(this.cfg)}}save(){let{takeoff:t,launch:e,wing:i,minutes:n,date:r,terrain:a,turb:o,fov:c,incidents:l,coach:h}=this.cfg;localStorage.setItem("termiche.cfg",JSON.stringify({takeoff:t,launch:e,wing:i,minutes:n,date:r,terrain:a,turb:o,fov:c,incidents:l,coach:h}))}setWorldNote(t){ne("m-world").innerHTML=t}get takeoff(){return this.sites.takeoffs.find(t=>t.id===this.cfg.takeoff)}get heading(){return Nf[this.cfg.takeoff][this.cfg.launch]?.hd??this.takeoff.heading}buildTakeoffs(){Bn(ne("m-to"),this.sites.takeoffs.map(t=>({value:t.id,html:`${t.name}<small>${Math.round(t.h)} m</small>`})),this.cfg.takeoff,t=>{this.cfg.takeoff=t,this.cfg.launch=0,this.buildLaunch(),this.onChange("takeoff")}),this.buildLaunch()}buildLaunch(){let t=Nf[this.cfg.takeoff];this.cfg.launch>=t.length&&(this.cfg.launch=0),Bn(ne("m-dir"),t.map((e,i)=>({value:i,html:"decollo "+e.label})),this.cfg.launch,e=>{this.cfg.launch=e,this.onChange("launch")})}buildWing(){let t=()=>{let e=Ie[this.cfg.wing];Tf(ne("m-polar"),e);let i=Fh(e);ne("m-wingnote").textContent=`trim ${Math.round(e.vtrim*3.6)} km/h \xB7 caduta min ${e.wmin.toFixed(2)} m/s \xB7 max ${Math.round(e.vmax*3.6)} km/h \xB7 efficienza ${i.ld.toFixed(1)} (trim ${(e.vtrim/wf(e)).toFixed(1)})`};Bn(ne("m-wing"),Object.values(Ie).map(e=>({value:e.id,html:`${e.label}<small>${e.name.replace(e.label,"").trim()}</small>`})),this.cfg.wing,e=>{this.cfg.wing=e,t(),this.onChange("wing")}),requestAnimationFrame(t)}buildTime(){let t=ne("m-date"),e=ne("m-time");t.value=this.cfg.date;let i=n=>{let r=mf(this.cfg.date,this.origin.lat,this.origin.lon),a=Math.max(0,(r.rise??360)-30),o=Math.min(1439,(r.set??1200)+30);e.min=String(a),e.max=String(o),n&&(this.cfg.minutes=Math.min(Math.max(this.cfg.minutes,a),o)),e.value=String(this.cfg.minutes),ne("m-timelbl").textContent=Xi(this.cfg.minutes);let c=os(as(this.cfg.date,this.cfg.minutes),this.origin.lat,this.origin.lon);ne("m-sun").textContent=`alba ${Xi(r.rise??0)} \xB7 tramonto ${Xi(r.set??0)} \xB7 sole ${c.elevation.toFixed(0)}\xB0 alto, da ${Wi(c.azimuth)} (${c.azimuth.toFixed(0)}\xB0)`};t.onchange=()=>{t.value&&(this.cfg.date=t.value,i(!0),this.onChange("time"))},e.oninput=()=>{this.cfg.minutes=Number(e.value),i(!1),this.onChange("time")},i(!0),this.refreshTime=i}setDaySummary(t){ne("m-daysum").innerHTML=t}show(t){ne("menu").classList.toggle("hidden",!t)}};function Qs(s){ne("pause").classList.toggle("hidden",!s)}function Ff(s,t,e,i,n){let r=s.result,a=ne("debrief");ne("d-verdict").textContent=r.verdict,ne("d-verdict").className="verdict "+r.grade;let o=Math.floor(r.time/60),c=Math.round(r.time%60),l=r.inLZ?r.inLZ:(r.cls>=0?af[r.cls]:"fuori area")+` \xB7 ${Te(r.nearestD,0)} m dal campo`,h=[["Durata",`${o}:${String(c).padStart(2,"0")}`],["Distanza percorsa",(s.stats.dist/1e3).toFixed(2)+" km"],["Quota massima",Te(s.stats.maxZ,0)+" m"],["Dislivello",Te(s.stats.startZ-s.z,0)+" m"],["Contatto",`${r.vzImpact.toFixed(1)} m/s vert \xB7 ${(r.vg*3.6).toFixed(0)} km/h suolo`],["Dove",l],["Dal bersaglio",Te(r.dTarget,0)+" m"],["Vela",Ie[e.wing].label]];ne("d-stats").innerHTML=h.map(([g,m])=>`<div><span>${g}</span><b>${m}</b></div>`).join("");let u=(r.events||[]).filter(g=>g.type!=="emergenza"||!0),d=g=>`${Math.floor(g/60)}:${String(Math.round(g%60)).padStart(2,"0")}`,p=g=>g<0?" a sinistra":g>0?" a destra":"",f=u.map(g=>{let m=g.dz!==void 0?`, ${Math.max(0,-g.dz).toFixed(0)} m persi`:"",v=g.dpsi!==void 0?Math.abs(g.dpsi)*180/Math.PI:0,M="",_="";if(g.type==="chiusura")M=`Chiusura${p(g.side)} del ${Math.round(g.k*100)}%`+(g.why==="indotta"?" (con la A)":g.why==="scarico"?" (ala esterna scarica)":"")+(g.dur?`, riaperta in ${g.dur.toFixed(1)} s`:"")+m+(g.dpsi!==void 0?`, rotta cambiata di ${v.toFixed(0)}\xB0`:""),_=v<45?"ok":"ko",M+=v<45?" \u2014 direzione tenuta bene":" \u2014 contrasta prima e di pi\xF9 col freno del lato aperto";else if(g.type==="frontale")M="Frontale"+(g.dur?`, riaperta in ${g.dur.toFixed(1)} s`:"")+m,_="ko";else if(g.type==="stallo")M="Stallo"+(g.dur?`, durato ${g.dur.toFixed(1)} s`:"")+m+" \u2014 troppo freno o termica presa coi freni gi\xF9",_="ko";else if(g.type==="vite")M=`Vite negativa${p(g.side)}`+(g.dur?`, durata ${g.dur.toFixed(1)} s`:"")+m+" \u2014 un freno solo troppo gi\xF9 o troppo in fretta",_="ko";else if(g.type==="paracadutale")M="Stallo paracadutale \u2014 uscita lasciando del tutto i freni e con l'acceleratore",_="ko";else if(g.type==="stalloB")M="Stallo in B"+(g.dur?`, tenuto ${g.dur.toFixed(0)} s`:"")+m,_="ok";else if(g.type==="emergenza")M="Emergenza lanciata",_="ko";else return"";return`<div class="${_}"><b>${d(g.t)}</b>${M}</div>`}).filter(Boolean);ne("d-events").innerHTML=f.length?f.join(""):'<div class="ok">Nessun inconveniente: vela sempre in controllo.</div>';let x=[];s.stats.maxG>1.8&&x.push(["G massimi",s.stats.maxG.toFixed(1)+" g"]),x.length&&(ne("d-stats").innerHTML+=x.map(([g,m])=>`<div><span>${g}</span><b>${m}</b></div>`).join("")),a.classList.remove("hidden"),vy(ne("d-profile"),s,t),ne("d-again").onclick=i,ne("d-menu").onclick=n}function tr(){ne("debrief").classList.add("hidden")}function vy(s,t,e){let i=s.getContext("2d"),n=window.devicePixelRatio||1,r=s.clientWidth||420,a=s.clientHeight||130;s.width=r*n,s.height=a*n,i.setTransform(n,0,0,n,0,0),i.clearRect(0,0,r,a);let o=t.track;if(o.length<2)return;let c=o[o.length-1].t||1,l=0,h=o.map(p=>Math.max(e.height(p.x,p.y),0));o.forEach(p=>{l=Math.max(l,p.z)}),l=Math.ceil((l+50)/100)*100;let u=p=>30+p/c*(r-40),d=p=>a-18-p/l*(a-30);i.strokeStyle="rgba(255,255,255,0.12)",i.fillStyle="rgba(255,255,255,0.5)",i.font="10px system-ui";for(let p=0;p<=l;p+=l>600?200:100)i.beginPath(),i.moveTo(30,d(p)),i.lineTo(r-10,d(p)),i.stroke(),i.fillText(String(p),2,d(p)+3);i.fillStyle="rgba(150,120,80,0.6)",i.beginPath(),i.moveTo(u(0),d(0)),o.forEach((p,f)=>i.lineTo(u(p.t),d(h[f]))),i.lineTo(u(c),d(0)),i.closePath(),i.fill(),i.strokeStyle="#ffd25a",i.lineWidth=2,i.beginPath(),o.forEach((p,f)=>f?i.lineTo(u(p.t),d(p.z)):i.moveTo(u(p.t),d(p.z))),i.stroke(),i.fillStyle="rgba(255,255,255,0.6)",i.fillText("quota e terreno sotto la traccia",34,12)}var yy=["https://overpass-api.de/api/interpreter","https://overpass.private.coffee/api/interpreter","https://maps.mail.ru/osm/tools/overpass/api/interpreter","https://overpass.kumi.systems/api/interpreter"],Uf="termiche-osm-v1",Of="osm-buildings-v1.json",_y=45*864e5;function Vh(s){return s=s^61^s>>>16,s=s+(s<<3)|0,s^=s>>>4,s=Math.imul(s,668265261),s^=s>>>15,(s>>>0)/4294967296}function My(s,t){let e=n=>{let r=parseFloat(String(n).replace(",","."));return Number.isFinite(r)?r:null};if(s.height){let n=e(s.height);if(n&&n>1.5&&n<120)return n}if(s["building:levels"]){let n=e(s["building:levels"]);if(n&&n>0&&n<40)return n*3.1+1}let i=Vh(t);switch(s.building){case"garage":case"garages":case"shed":case"roof":case"hut":case"carport":case"kiosk":case"cabin":return 2.6+i;case"apartments":return(3+Math.floor(i*3))*3.1+1;case"hotel":return(3+Math.floor(i*4))*3.2+1;case"church":case"cathedral":case"chapel":return 11+i*8;case"commercial":case"retail":case"office":return(2+Math.floor(i*2))*3.2+1;case"industrial":case"warehouse":case"farm_auxiliary":case"barn":return 6+i*4;case"school":case"public":case"civic":return 8+i*4;case"ruins":return 3+i*2;default:return(1+Math.floor(i*2.6))*3.1+.8}}function by(s,t){let e=[];for(let i of t)e.push(+((i.lon-s.lon)*s.kx).toFixed(1),+((i.lat-s.lat)*s.ky).toFixed(1));return e.length>=4&&e[0]===e[e.length-2]&&e[1]===e[e.length-1]&&(e.length-=2),e}function zf(s){let t=0;for(let e=0,i=s.length-2;e<s.length;i=e,e+=2)t+=(s[i]+s[e])*(s[i+1]-s[e+1]);return t/2}function Sy(s,t){let e=[];for(let i of s.elements||[]){let n=i.tags||{};if(!n.building||n.building==="no")continue;let r=[];if(i.type==="way"&&i.geometry)r.push(i.geometry);else if(i.type==="relation"&&i.members)for(let a of i.members)a.role==="outer"&&a.geometry&&r.push(a.geometry);for(let a of r){let o=by(t,a);o.length<6||Math.abs(zf(o))<12||e.push({h:+My(n,i.id).toFixed(1),id:i.id,ring:o})}}return e}async function Hf(s,t){try{let l=await(await caches.open(Uf)).match(Of);if(l){let h=await l.json();if(Date.now()-h.t<_y&&h.list&&h.list.length)return{list:h.list,from:"cache"}}}catch{}let e=s.lat+wi.y0/s.ky,i=s.lat+wi.y1/s.ky,n=s.lon+wi.x0/s.kx,r=s.lon+wi.x1/s.kx,a=`${e.toFixed(5)},${n.toFixed(5)},${i.toFixed(5)},${r.toFixed(5)}`,o=`[out:json][timeout:90];(way["building"](${a});relation["building"](${a}););out geom qt;`;for(let c of yy)try{t&&t("scarico gli edifici da OpenStreetMap\u2026");let l=new AbortController,h=setTimeout(()=>l.abort(),7e4),u=await fetch(c,{method:"POST",body:"data="+encodeURIComponent(o),headers:{"Content-Type":"application/x-www-form-urlencoded"},signal:l.signal});if(clearTimeout(h),!u.ok)continue;let d=await u.json(),p=Sy(d,s);if(!p.length)continue;try{await(await caches.open(Uf)).put(Of,new Response(JSON.stringify({t:Date.now(),list:p}),{headers:{"Content-Type":"application/json"}}))}catch{}return{list:p,from:c}}catch{}return{list:[],from:null}}var Bf=[[.86,.8,.68],[.9,.86,.78],[.8,.7,.55],[.93,.91,.86],[.78,.64,.5],[.84,.76,.62]].map(s=>s.map(t=>t*.6)),kf=[[.6,.35,.25],[.64,.62,.58],[.55,.52,.48],[.66,.42,.3]].map(s=>s.map(t=>t*.7));function Vf(s,t,e){let i=new we;i.name="edifici";let n=new le({vertexColors:!0,roughness:.92,metalness:0}),r=["near","core"];n.onBeforeCompile=l=>{yl(l,e,r),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute float aRoof;
varying float vRoof;
varying vec3 vWPos2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRoof = aRoof;
vWPos2 = (modelMatrix * vec4(transformed, 1.0)).xyz;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying float vRoof; varying vec3 vWPos2; uniform float uSatMix;
${vl(r)}`).replace("#include <color_fragment>",`#include <color_fragment>
        {
          vec2 sp = vec2(vWPos2.x, -vWPos2.z);
          vec4 sc = sat_near(sp);
          vec4 s2 = sat_core(sp); sc.rgb = mix(sc.rgb, s2.rgb, s2.a); sc.a = max(sc.a, s2.a);
          float m = uSatMix * sc.a;
          // tetto: colore dalla foto; muri: intonaco appena tinto dal colore della zona
          vec3 roof = sc.rgb * 1.15;
          vec3 wall = diffuseColor.rgb * mix(vec3(1.0), 0.75 + 0.5 * sc.rgb / max(0.2, dot(sc.rgb, vec3(0.333))), 0.35);
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(wall, roof, vRoof), m);
        }`)},n.customProgramCacheKey=()=>"buildings-v1";let a=new Map,o=(l,h)=>`${Math.floor(l/1e3)},${Math.floor(h/1e3)}`;for(let l of s){let h=o(l.ring[0],l.ring[1]);a.has(h)||a.set(h,[]),a.get(h).push(l)}let c=0;for(let[,l]of a){let h=[],u=[],d=[],p=[],f=[];for(let m of l){let v=m.ring;if(zf(v)>0){let C=[];for(let z=v.length-2;z>=0;z-=2)C.push(v[z],v[z+1]);v=C}let M=v.length/2,_=1/0,b=0;for(let C=0;C<M;C++){let z=Math.max(t.height(v[C*2],v[C*2+1]),0);_=Math.min(_,z),b+=z}let w=_-1.2,y=b/M+m.h,T=Vh(m.id*7+3),L=Bf[Math.floor(T*Bf.length)],R=kf[Math.floor(Vh(m.id*13+1)*kf.length)];for(let C=0;C<M;C++){let z=v[C*2],V=v[C*2+1],G=v[(C+1)%M*2],Z=v[(C+1)%M*2+1],H=G-z,q=Z-V,tt=Math.hypot(H,q)||1,ct=q/tt,It=-H/tt,W=h.length/3,D=.92+.08*ct;h.push(z,w,-V,G,w,-Z,G,y,-Z,z,y,-V);for(let vt=0;vt<4;vt++)u.push(ct,0,-It);for(let vt=0;vt<4;vt++){let Et=(vt<2?.78:1)*D;d.push(L[0]*Et,L[1]*Et,L[2]*Et),p.push(0)}f.push(W,W+1,W+2,W,W+2,W+3)}let N=[];for(let C=0;C<M;C++)N.push(new $t(v[C*2],v[C*2+1]));let F=Dr.triangulateShape(N,[]),k=h.length/3;for(let C=0;C<M;C++)h.push(v[C*2],y,-v[C*2+1]),u.push(0,1,0),d.push(R[0],R[1],R[2]),p.push(1);for(let C of F){let z=N[C[0]],V=N[C[1]],G=N[C[2]];(V.x-z.x)*(G.y-z.y)-(V.y-z.y)*(G.x-z.x)>0?f.push(k+C[0],k+C[1],k+C[2]):f.push(k+C[0],k+C[2],k+C[1])}}let x=new he;x.setAttribute("position",new Yt(h,3)),x.setAttribute("normal",new Yt(u,3)),x.setAttribute("color",new Yt(d,3)),x.setAttribute("aRoof",new Yt(p,1)),x.setIndex(f),x.computeBoundingSphere(),c+=f.length/3;let g=new Bt(x,n);g.castShadow=!0,g.receiveShadow=!0,i.add(g)}return i.userData.tris=c,i}var Xl=s=>s<0?"sinistra":"destra",cs=s=>s<0?"sinistro":"destro",ql=class{constructor(t){this.el=t,this.mode="voce",this.callouts=!0,this.last={},this.cur=null,this.timer=0,this.voice=null,this.colStart=null,this.flags={},this.school=null,Ke.init()}setMode(t){this.mode=t,t!=="voce"&&Ke.cancel(),t==="off"&&this.hide()}reset(){this.last={},this.cur=null,this.flags={},this.colStart=null,this.hide(),Ke.cancel()}hide(){this.el.classList.remove("show")}say(t,e,i=5,n=6,r="warn"){if(this.mode==="off"||this.school&&this.school.mute.has(t))return;let a=performance.now()/1e3;this.last[t]&&a-this.last[t]<n||this.cur&&this.cur.until>a&&this.cur.prio>i||(this.last[t]=a,this.cur={key:t,prio:i,until:a+Math.max(2.2,e.length*.065)},this.el.textContent=e,this.el.className="coach show "+r,clearTimeout(this.timer),this.timer=setTimeout(()=>this.hide(),(this.cur.until-a)*1e3+600),this.mode==="voce"&&(i>=7||!Ke.speaking())&&Ke.speak(e,{urgent:i>=8}))}attach(t){t.on("stall",()=>this.say("stall","Stallo! Alza le mani, piano e insieme. Poi frena l'abbattuta.",9,4,"bad")),t.on("stallExit",()=>this.say("stallExit","La vela riparte: frena per fermare l'abbattuta!",8,3,"warn")),t.on("deepstall",e=>this.say("deep",e&&e.lock?"Stallo paracadutale: la vela non riparte da sola. Mani alte e spingi l'acceleratore!":"Stallo paracadutale: alza del tutto le mani, spingi l'acceleratore.",9,5,"bad")),t.on("spin",e=>this.say("spin",`Vite! Rilascia il freno ${cs(e)}!`,10,2.5,"bad")),t.on("spinExit",()=>this.say("spinExit","Fuori dalla vite: un colpo di freni per fermare l'abbattuta.",8,3,"warn")),t.on("collapse",e=>{this.colStart={t:t.t,psi:t.psi,side:e.side};let i=e.k>.45?` poi pompa il ${cs(e.side)}`:"",n=e.cravat?`Cravatta a ${Xl(e.side)}! Tieni la direzione e pompa a fondo il freno ${cs(e.side)}.`:e.why==="scarico"?`Ala esterna scarica, chiusa a ${Xl(e.side)}! Tieni la direzione; in cima frena l'esterno.`:`Chiusura a ${Xl(e.side)}! Tieni la direzione col freno ${cs(-e.side)} e sposta il peso a ${Xl(-e.side)},${i}.`;this.say("collapse",n.replace(",.","."),9,2,"bad")}),t.on("bstall",()=>this.say("bstall","Stallo in B: tieni le B ferme e simmetriche. Per uscire rilasciale insieme, decise.",7,6,"info")),t.on("bstallExit",()=>this.say("bstallExit","Vela ripartita: un colpo di freno se abbatte.",6,4,"ok")),t.on("frontal",()=>this.say("frontal","Frontale! Non frenare a fondo: un colpo deciso e simmetrico la aiuta a riaprirsi.",9,3,"bad")),t.on("reopen",e=>{e&&this.say("reopen","Riaperta. Riprendi la rotta con dolcezza.",4,4,"ok"),this.colStart=null}),t.on("cravatOpen",()=>this.say("cravOpen","Cravatta liberata.",5,4,"ok")),t.on("ears",e=>this.say("ears",e?"Orecchie dentro: scendi di pi\xF9, dirigi col peso.":"Orecchie fuori: lasciale riaprire, poi un colpo di freno se serve.",5,2,"info")),t.on("reserve",e=>this.say("reserve"+e,e===1?"Emergenza lanciata!":"Emergenza aperta: gambe unite, preparati a rotolare.",10,1,"bad"))}update(t,e){if(this.mode==="off"||t.state!=="flying")return;let i=t.input,n=t.wing.dyn,r=(i.bL+i.bR)/2,a=di(n,"th",0),o=this.flags,c=t.mode;if(this.school){let u=c==="vite"||c==="cravatta"||c==="paracadutale"||c==="stallo"&&t.agl<200;o.badT=u?(o.badT||0)+.25:0,o.badT>9&&t.agl<450&&!t.reserve&&this.say("throw","Non ne stai uscendo e sei basso: lancia l'emergenza! Tasto J.",10,8,"bad");return}let l=c==="vite"||c==="cravatta"||c==="paracadutale"||c==="stallo"&&t.agl<200;if(o.badT=l?(o.badT||0)+.25:0,o.badT>7&&t.agl<450&&!t.reserve&&this.say("throw","Non ne stai uscendo e sei basso: lancia l'emergenza! Tasto J.",10,8,"bad"),c==="vite"&&(t.spin<0?i.bL:i.bR)>.35&&this.say("spin2",`Molla il freno ${cs(t.spin)}!`,10,2.5,"bad"),c==="stallo"||c==="vite"||c==="emergenza"||c==="paracadutale")return;if(c==="chiusura"||c==="cravatta"){let u=t.kL>t.kR?-1:1;(u<0?i.bR:i.bL)>.72?this.say("overbrake",`Non frenare troppo il ${cs(-u)}: rischi la vite!`,9,3,"bad"):this.colStart&&Math.abs((t.psi-this.colStart.psi+3*Math.PI)%(2*Math.PI)-Math.PI)>70*ft&&this.say("counter",`Stai girando: contrasta di pi\xF9 col ${cs(-u)}.`,8,3,"warn");return}if(c==="spirale"){this.say("spiral",`Spirale a ${t.n.toFixed(1)} g: rilascia piano il freno interno${t.wing.dyn.spiralLock?", e se non esce contrasta":""}.`,8,6,"bad");return}t.pitch<a-15*ft&&t.q<-.35&&r<.2?this.say("surge","La vela ti passa davanti: frena!",8,4,"warn"):t.pitch>a+12*ft&&r>.3&&this.say("back","Vela dietro: alza le mani, lasciala ripartire.",6,7,"warn"),c==="prestallo"?(o.preT=(o.preT||0)+.25,o.preT>.6&&this.say("prestall","Troppo freno: la vela rallenta, alza un po' le mani.",7,6,"warn")):o.preT=0;let h=e.turb||0;if(i.bar>.3&&h>.9&&this.say("bar","Aria turbolenta: togli l'acceleratore.",6,15,"warn"),o.handsT=h>.9&&r<.06?(o.handsT||0)+.25:0,o.handsT>4&&this.say("active","Turbolenza: tieni un filo di pressione sui freni, pilotaggio attivo.",4,25,"info"),t.agl<40&&Math.abs(t.phi)>30*ft&&this.say("low","Troppo basso per virare cos\xEC: livella!",8,6,"bad"),this.callouts){let u=t.agl,d=o.prevAgl??u;o.prevAgl=u;let p=Math.abs(t.phi)<20*ft&&t.vz<-.3;p&&d>10&&u<=10&&this.say("c10","Dieci metri: mani su, prendi velocit\xE0.",6,20,"info"),p&&d>3&&u<=3&&this.say("c3","Tre metri: frena progressivamente.",7,20,"info"),p&&d>1.3&&u<=1.3&&this.say("c1","A fondo!",8,20,"info")}}};var Kt=(s,t,e,i,n)=>s<=t?i:s>=e?n:i+(n-i)*(s-t)/(e-t),Gf=s=>di(s.wing.dyn,"th",0),kn=(s,t=.4)=>s.pitch<Gf(s)-7*ft&&s.q<-.12?t:0,Gh=s=>Math.round(s),Wf=[{id:"manovre",label:"Manovre"},{id:"inconvenienti",label:"Inconvenienti"}],Wh=[{id:"bL",label:"freno sx",kind:"brake"},{id:"bR",label:"freno dx",kind:"brake"},{id:"ws",label:"peso",kind:"center"},{id:"bar",label:"acceleratore",kind:"bar"},{id:"aL",label:"A sx",kind:"riser"},{id:"aR",label:"A dx",kind:"riser"},{id:"bB",label:"B",kind:"riser"},{id:"ears",label:"orecchie",kind:"toggle"}],Xh=[{id:"spirale",group:"manovre",title:"Spirale picchiata",wing:"ena",dur:44,view:"dietro",short:"Ingresso progressivo, tenuta col freno esterno, uscita in due giri e risalita.",keys:["bL","bR","ws"],mute:["spiral","surge","back","stallExit"],variants:[{id:"colpo",title:"rilasci di colpo",opt:{abrupt:!0}},{id:"esterno",title:"tieni pi\xF9 freno esterno",opt:{outer:.22}},{id:"enc",title:"con una EN-C",wing:"enc",opt:{enc:!0}}],pilot(s,t,e,i){let n={bL:.08,bR:.08,ws:0},r=.7,a=i.outer??.12;if(t<3)e.phase("preparazione"),e.say("p0","Spirale picchiata. Prima di entrare guarda sotto e intorno: perderai centinaia di metri in pochi secondi.","Guarda sotto, poi entra.");else if(t<7)e.phase("ingresso"),e.say("p1","Peso a destra e freno destro progressivo: entra in una virata stretta.","Peso a destra, freno destro progressivo."),n.ws=Kt(t,3,4.5,0,1),n.bR=Kt(t,3,7,.15,.45);else if(t<10)e.phase("ingaggio"),e.say("p2","Continua a tirare: la vela accelera, il muso va gi\xF9 e il pilota viene spinto fuori. Ecco l'ingaggio.","Tira ancora: la vela ingaggia."),n.ws=1,n.bR=Kt(t,7,10,.45,r),n.bL=Kt(t,7,10,.08,a);else if(t<20)e.phase("tenuta"),n.ws=1,n.bR=r,n.bL=a,i.enc?e.say("p3c","Con la EN-C la spirale \xE8 pi\xF9 rapida e pi\xF9 ripida.","Tieni."):i.outer?t>14&&e.say("p3o",()=>`Con pi\xF9 freno esterno la spirale resta dolce: ${Math.round(-s.vz)} metri al secondo invece di quindici. Il freno esterno \xE8 il regolatore.`,"Pi\xF9 esterno: meno spirale."):e.say("p3","Spirale piena. Il freno esterno \xE8 il regolatore: un filo di esterno tiene la vela gonfia e ti permette di dosare la discesa.","Tieni, un filo di esterno."),t>15&&!i.outer&&e.say("p3b",()=>`Stai scendendo a ${Math.round(-s.vz)} metri al secondo con ${s.n.toFixed(1)} g: \xE8 il modo pi\xF9 rapido per perdere quota.`,"");else if(i.enc&&t<30&&!e.v.flat)e.phase(t<25?"mani su":"contrasta"),t<25?(e.say("p4c","Ora alzo le mani del tutto... ma la EN-C resta in spirale da sola: \xE8 la spirale stabile.","Mani su: resta in spirale."),n.bR=Kt(t,20,21,r,.08),n.bL=Kt(t,20,21,a,.08),n.ws=Kt(t,20,21.5,1,0)):(e.say("p5c","Per uscire devi contrastare: peso fuori e freno esterno, progressivo, finch\xE9 la vela si raddrizza.","Contrasta: freno esterno."),n.ws=-.6,n.bR=.08,n.bL=Kt(t,25,27,.08,.45),Math.abs(s.phi)<30*ft&&(e.v.flat=!0));else{let o=e.v;o.gmax=Math.max(o.gmax||0,s.n);let c=i.abrupt?20.5:28;!i.enc&&t<c?i.abrupt?(n.bR=Kt(t,20,20.5,r,.08),n.bL=.08,n.ws=Kt(t,20,20.5,1,0)):(n.bR=Kt(t,20,28,r,.08),n.bL=Kt(t,20,28,a,.08),n.ws=Kt(t,20,26,1,0)):n.bL=n.bR=.08+(i.abrupt?0:kn(s)),!o.rise&&s.vz>.8&&(o.rise=t),o.rise&&!o.surge&&s.pitch<Gf(s)-2*ft&&s.q<0&&(o.surge=t),o.surge&&!o.level&&t>o.surge+3.5&&(o.level=t),!o.rise&&t>31&&(o.level=o.level||t),e.phase(o.level?"volo dritto":o.surge?"abbattuta":o.rise?"risalita":"uscita"),o.rise?o.surge?o.level?e.say("p6",()=>`Fatto: ${Gh(e.z0-s.z)} metri persi in ${Math.round(t-3)} secondi.`,""):e.say("p5b",i.abrupt?"Abbattuta non frenata.":"Ora: un colpo di freni per fermare l'abbattuta.","Frena l'abbattuta."):i.abrupt?e.say("p5a",()=>`Tutta l'energia della spirale diventa risalita, dopo un picco di ${o.gmax.toFixed(1)} g: la vela resta indietro, poi ti passa davanti con forza.`,""):e.say("p5","La vela risale e resta indietro: \xE8 l'energia della spirale. Aspetta; quando ti passa davanti, fermala con i freni.","Aspetta, poi frena l'abbattuta."):i.abrupt?e.say("p4a","Rilascio tutto di colpo...","Rilascia."):i.enc||e.say("p4","Uscita: rilascia piano il freno interno e il peso, in un giro o due. Mai di colpo.","Rilascia piano, in due giri.")}return n},goal(s){return[{ok:s.maxSink>8,text:s.maxSink>8?`Spirale ingaggiata: ${s.maxSink.toFixed(0)} m/s di discesa`:"La spirale non \xE8 ingaggiata: pi\xF9 freno interno e peso dentro"},{ok:s.maxG<3.6,text:s.maxG<3.6?`Carico sopportabile: ${s.maxG.toFixed(1)} g al massimo`:`${s.maxG.toFixed(1)} g: hai stretto o rilasciato troppo di colpo`},{ok:!s.bad.length,text:s.bad.length?`Inconvenienti: ${s.bad.join(", ")}`:"Nessuna chiusura n\xE9 abbattuta pericolosa"}]}},{id:"wingover",group:"manovre",title:"Wingover",wing:"ena",dur:34,view:"dietro",short:"Virate alterne a ritmo di pendolo, freno esterno in cima, fino a 80\xB0 e oltre.",keys:["bL","bR","ws"],mute:["spiral","surge","back","low"],variants:[{id:"presto",title:"inverti troppo presto",opt:{early:!0}},{id:"esterno",title:"in cima non freni l'esterno",opt:{noOuter:!0}},{id:"enc",title:"con una EN-C, oltre i 90\xB0",wing:"enc",opt:{enc:!0}}],pilot(s,t,e,i){let n={bL:.08,bR:.08,ws:0},r=e.v;r.k===void 0&&(r.k=0,r.side=1,r.lastP=0,r.peak=0,r.peaks=[]);let a=(i.enc,9),o=i.enc?[.32,.4,.46,.5,.53,.55,.55,.55]:i.noOuter?[.4,.5,.6,.68,.72,.72,.72]:[.4,.5,.6,.66,.7,.7,.7,.7,.7];if(t<3)return e.phase("preparazione"),e.say("w0","Wingover: virate alterne sempre pi\xF9 ampie, a ritmo del pendolo. Come spingere un'altalena.","Virate alterne, a ritmo."),n;if(r.k>=a){e.phase("uscita"),e.say("w9","Per uscire smetti di spingere: quando la vela torna in basso, un po' di freno su entrambi i lati e il pendolo si spegne.","Smetti di spingere, frena un po'.");let p=Math.abs(s.phi);return n.bL=n.bR=p>15*ft?.3:.12+kn(s,.3),p>55*ft&&!i.noOuter&&(s.phi>0?(n.bL=.45,n.bR=.12):(n.bR=.45,n.bL=.12)),r.mb=Math.max(r.mb||0,Math.abs(s.phi)/ft),t>r.tExit+7&&e.say("w10",()=>i.early?`Senza ritmo l'energia non entra: al massimo ${Math.round(r.mb)} gradi, contro i novanta del ritmo giusto.`:`Inclinazione massima ${Math.round(r.mb)} gradi.`,""),n}let c=Math.abs(s.phi);r.mb=Math.max(r.mb||0,c/ft);let l=Math.sign(s.p)!==Math.sign(r.lastP)&&Math.sign(s.phi)===r.side&&c>12*ft,h=i.early&&Math.sign(s.phi)===r.side&&c>Math.max(20*ft,.55*r.peak)&&Math.abs(s.p)>.4;if(r.peak=Math.max(r.peak,Math.sign(s.phi)===r.side?c:0),(r.k===0||l||h)&&(r.k>0&&r.peaks.push(r.peak/ft),r.peak=0,r.side=r.k===0?1:-r.side,r.k++,r.k>=a))return r.tExit=t,n;r.lastP=s.p;let u=o[Math.min(r.k-1,o.length-1)],d=!i.noOuter&&Math.sign(s.phi)===r.side&&c>58*ft?i.enc?.45:.35:.05;return r.side>0?(n.bR=u,n.bL=d,n.ws=1):(n.bL=u,n.bR=d,n.ws=-1),r.k<=2?(e.phase("primi pendoli"),e.say("w1","Prima virata a destra, poi a sinistra: piccole, per sentire il pendolo.","Destra, poi sinistra.")):r.k<=4?(e.phase("costruisci"),i.early?e.say("w2e","Qui inverto prima che il pendolo arrivi in cima: spingo contro l'oscillazione.",""):e.say("w2","Inverti sempre in cima, quando il pendolo si ferma. Ogni spinta aggiunge energia: l'inclinazione cresce.","Inverti in cima.")):(e.phase("wingover pieno"),i.noOuter?e.say("w3n","Ora in cima non freno l'esterno...",""):i.early?e.say("w3e","Spingo forte, ma sempre nel momento sbagliato.",""):i.enc?e.say("w3c","Con la EN-C, pi\xF9 reattiva, si va oltre i novanta gradi: il pilota sale sopra la vela. Qui la precisione del freno esterno \xE8 tutto.","Esterno in cima."):e.say("w3","Oltre i settanta gradi, in cima l'ala esterna si scarica: un po' di freno esterno la tiene in pressione.","Frena l'esterno in cima.")),n},goal(s){return[{ok:s.maxBank>60,text:s.maxBank>60?`Inclinazione massima ${s.maxBank.toFixed(0)}\xB0`:`Solo ${s.maxBank.toFixed(0)}\xB0: inverti in cima, a ritmo`},{ok:!s.bad.length,text:s.bad.length?`Inconvenienti: ${s.bad.join(", ")}`:"Ala esterna sempre in pressione"}]}},{id:"orecchie",group:"manovre",title:"Orecchie",wing:"ena",dur:32,view:"dietro",short:"Punte chiuse per scendere: con l'acceleratore, dirigere col peso, uscire.",keys:["ears","bar","ws"],mute:["ears","surge"],variants:[{id:"freni",title:"freni con le orecchie dentro",opt:{brakes:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05,ws:0,bar:0,ears:!1};return t<3?(e.phase("preparazione"),e.say("e0","Orecchie: servono a scendere senza perdere la vela. Le bretelle A esterne si tirano gi\xF9, le punte si chiudono.","Prendi le A esterne.")):t<10?(e.phase("orecchie dentro"),n.ears=!0,e.say("e1","Orecchie dentro. Scendi di pi\xF9, la vela vola ancora ma pi\xF9 lenta: la si dirige solo col peso.","Orecchie dentro.")):t<16&&!i.brakes?(e.phase("acceleratore"),n.ears=!0,n.bar=Kt(t,10,11,0,.7),e.say("e2","Aggiungi l'acceleratore: la vela riprende velocit\xE0, scendi ancora di pi\xF9 e sei lontano dallo stallo.","Acceleratore.")):t<16&&i.brakes?(e.phase(s.sep?"stallo":"freni"),n.ears=!0,n.bL=n.bR=Kt(t,10,12.5,.05,.55),e.say("e2b","Ora freno con le orecchie dentro: la vela, gi\xE0 lenta e pi\xF9 piccola, si avvicina allo stallo.",""),s.sep&&e.say("e2c","Stallo: con le orecchie dentro la vela stalla molto prima. Non si frena mai con le orecchie: mani su.","")):t<22?(e.phase("direzione"),n.ears=!0,n.bar=i.brakes?0:.7,n.ws=t<19?Kt(t,16,17,0,1):Kt(t,19,20,1,-1),e.say("e3","Per girare sposta il peso: prima a destra, poi a sinistra. Niente freni.","Dirigi col peso.")):t<27?(e.phase("uscita"),n.bar=Kt(t,22,22.6,.7,0),n.ears=t<23.5,e.say("e4","Per uscire: prima togli l'acceleratore, poi lascia le orecchie. Si riaprono da sole; se restano chiuse, un colpo di freno.","Via l'acceleratore, poi lascia le orecchie.")):(e.phase("volo dritto"),e.say("e5",()=>`Con le orecchie hai perso ${Gh(e.z0-s.z)} metri restando sempre in volo.`,"")),n},goal(s){return[{ok:s.earsT>8,text:s.earsT>8?`Orecchie dentro per ${s.earsT.toFixed(0)} s`:"Tieni le orecchie dentro pi\xF9 a lungo"},{ok:!s.bad.length,text:s.bad.length?`Inconvenienti: ${s.bad.join(", ")}`:"Nessuno stallo: bene"}]}},{id:"stalloB",group:"manovre",title:"Stallo in B",wing:"ena",dur:30,view:"lato",short:"Bretelle B gi\xF9 insieme: discesa verticale a 8 m/s, rilascio deciso.",keys:["bB","bL","bR"],mute:["bstall","bstallExit","surge","stallExit"],variants:[{id:"lento",title:"rilasci le B piano",opt:{slow:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05,ws:0,bB:0,bar:0},r=i.slow?2.6:.4;return t<3?(e.phase("preparazione"),e.say("b0","Stallo in B. Prendi le bretelle B sotto i maillon, con i freni in mano.","Prendi le B.")):t<5.5?(e.phase("ingresso"),n.bB=Kt(t,3,4.3,0,1),e.say("b1","Tirale gi\xF9 insieme, decise, fino al petto. Il profilo si spezza: la vela va un po' indietro e si ferma.","Gi\xF9 insieme, decise.")):t<14?(e.phase("tenuta"),n.bB=1,e.say("b2","Tieni le B ferme e simmetriche. La vela \xE8 sopra la testa, scendi quasi dritto a otto metri al secondo.","Tieni ferme e simmetriche.")):t<14+r+.2?(e.phase("rilascio"),n.bB=Kt(t,14,14+r,1,0),i.slow?e.say("b3s","Ora le rilascio piano, esitando...",""):e.say("b3","Per uscire rilasciale insieme, in un colpo solo, senza esitare.","Rilascia insieme, deciso.")):s.deepLock||s.sep?(e.phase("paracadutale"),e.say("b4s","La vela \xE8 aperta ma non riparte: stallo paracadutale. Niente fruscio, si scende dritti a cinque metri al secondo.",""),t>22&&(n.bar=1,e.say("b5s","Spingi l'acceleratore: la vela riprende velocit\xE0 e riparte.",""))):(e.v.tr=e.v.tr??t,e.phase(t<e.v.tr+6?"ripartenza":"volo dritto"),n.bL=n.bR=.05+kn(s),e.say("b4","La vela riparte con una piccola abbattuta: un colpo di freno e via.","Frena l'abbattuta."),t>e.v.tr+6&&e.say("b5",()=>`Stallo in B: ${Gh(e.z0-s.z)} metri persi.`,"")),n},goal(s){return[{ok:s.bstT>5,text:s.bstT>5?`Stallo in B tenuto ${s.bstT.toFixed(0)} s`:"Tieni le B gi\xF9 pi\xF9 a lungo, ferme"},{ok:!s.ev.includes("paracadutale"),text:s.ev.includes("paracadutale")?"Rilascio troppo lento: stallo paracadutale":"Rilascio deciso, la vela \xE8 ripartita"}]}},{id:"chiusura",group:"inconvenienti",title:"Chiusura asimmetrica",wing:"ena",dur:22,view:"dietro",short:"Met\xE0 ala chiusa con la A: tieni la direzione con peso e freno dosato.",keys:["aL","bR","ws","bL"],mute:["collapse","reopen","counter","overbrake"],variants:[{id:"niente",title:"non reagisci",opt:{none:!0}},{id:"troppo",title:"freni troppo il lato aperto",opt:{over:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05,ws:0,aL:0};return t<3?(e.phase("preparazione"),e.say("c0","Chiusura asimmetrica. In un corso SIV la si provoca tirando gi\xF9 di colpo la bretella A: qui la sinistra.","Prendi la A sinistra.")):t<5.6&&(e.phase("chiusura"),n.aL=.6,e.say("c1","Met\xE0 ala si chiude: la vela gira verso il lato chiuso e si inclina.","")),t>=3.15&&t<12?(!i.none&&(s.kL>.05||t<6)?(e.phase(t<5.6?"chiusura":"riapertura"),n.ws=.9,n.bR=i.over?Kt(t,3.2,3.8,.05,.85):.4,i.over?e.say("c2o","Ora freno a fondo il lato aperto...",""):e.say("c2","Tieni la direzione: peso a destra e freno destro dosato, quanto basta per non girare. Non a fondo.","Peso a destra, freno destro dosato."),t>5.8&&!i.over&&(e.say("c3","Lascia la A. Una pompata lunga sul lato chiuso aiuta la riapertura.","Pompa a sinistra."),n.bL=t>6&&t<7?Kt(t,6,6.5,.05,.6):.05,t>6.5&&(n.bL=Kt(t,6.5,7,.6,.05)))):i.none&&t>5.6?e.phase("riapertura"):i.none||e.phase("volo dritto"),i.none&&e.say("c2n","Senza reazione la vela gira forte verso il lato chiuso.",""),s.spin&&e.say("c4o","Il lato aperto \xE8 andato in vite: con mezza ala chiusa il freno dell'altro lato va dosato.","")):t>=12&&(e.phase("volo dritto"),e.say("c5",()=>`Rotta cambiata al massimo di ${Math.round(e.maxTurn()/ft)} gradi.`,"")),s.spin&&(n.bR=.05,n.bL=.05),n},goal(s){return[{ok:s.maxTurn<70,text:s.maxTurn<70?`Direzione tenuta: rotta cambiata di ${s.maxTurn.toFixed(0)}\xB0`:`Rotta cambiata di ${s.maxTurn.toFixed(0)}\xB0: contrasta prima con peso e freno`},{ok:!s.ev.includes("vite"),text:s.ev.includes("vite")?"Vite: troppo freno sul lato aperto":"Nessuna vite"}]}},{id:"frontale",group:"inconvenienti",title:"Frontale",wing:"ena",dur:20,view:"lato",short:"Bordo d'entrata chiuso: mani alte, un colpo simmetrico, abbattuta frenata.",keys:["aL","aR","bL","bR"],mute:["frontal","reopen","surge","stall","stallExit"],variants:[{id:"freni",title:"freni a fondo durante la frontale",opt:{brakes:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05,aL:0,aR:0};return t<3?(e.phase("preparazione"),e.say("f0","Frontale. La si provoca tirando gi\xF9 insieme le due bretelle A.","Prendi le due A.")):t<4.4?(e.phase("frontale"),n.aL=n.aR=.8,e.say("f1","Il bordo d'entrata si chiude, la vela perde portanza e cade indietro; tu vai avanti.","")):s.kF>.05||t<5?(e.phase("riapertura"),i.brakes?(n.bL=n.bR=Kt(t,4.4,5,.05,.95),e.say("f2b",'Ora freno a fondo, per "aiutarla"...',"")):(n.bL=n.bR=.3,e.say("f2","Lascia le A, mani quasi alte: un colpo simmetrico e leggero di freno aiuta la riapertura.","Lascia le A, colpo leggero."))):i.brakes&&t<10?(e.phase(s.sep?"stallo":"riapertura"),n.bL=n.bR=t<8?.95:Kt(t,8,9,.95,.05),s.sep&&e.say("f3b","Vela riaperta ma ferma: frenandola a fondo l'hai mandata in stallo. Ora devo alzare le mani e gestire l'abbattuta.","")):(e.phase(t<12?"abbattuta":"volo dritto"),n.bL=n.bR=.05+kn(s),e.say("f3","Riaperta: la vela torna sopra e ti passa davanti. Frena l'abbattuta, poi mani su.","Frena l'abbattuta.")),n},goal(s){return[{ok:!s.ev.includes("stallo"),text:s.ev.includes("stallo")?"Stallo: troppo freno durante la frontale":"Riaperta senza stallo"},{ok:s.minPitch>-32,text:s.minPitch>-32?"Abbattuta contenuta":`Abbattuta di ${(-s.minPitch).toFixed(0)}\xB0: frenala`}]}},{id:"stallo",group:"inconvenienti",title:"Stallo",wing:"ena",dur:26,view:"lato",short:"Freni a fondo, stallo tenuto, uscita lenta e simmetrica, abbattuta frenata.",keys:["bL","bR"],mute:["stall","stallExit","prestall","surge","back","frontal"],variants:[{id:"colpo",title:"alzi le mani di colpo",opt:{abrupt:!0}},{id:"asimm",title:"rilasci un lato prima",opt:{asym:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05},r=e.v;if(t<3)return e.phase("preparazione"),e.say("s0","Stallo completo. Avvolgi i freni una volta, e preparati a tenerli gi\xF9 a lungo.","Avvolgi i freni."),n;if(r.tStall===void 0&&!s.sep)return e.phase("frenata"),n.bL=n.bR=Kt(t,3,7.5,.1,1),e.say("s1","Freni gi\xF9 progressivi, fino ai fianchi e oltre. La vela rallenta, il fruscio si spegne...","Freni gi\xF9, progressivi."),n;r.tStall===void 0&&(r.tStall=t);let a=t-r.tStall;return a<5?(e.phase("stallo"),n.bL=n.bR=1,e.say("s2","Stallo: la vela va indietro di colpo. Tieni i freni gi\xF9 a fondo, mani bloccate, e aspetta che si stabilizzi sopra di te.","Tieni gi\xF9, fermo.")):a<(i.abrupt?5.3:7)?(e.phase("uscita"),i.abrupt?(n.bL=n.bR=.05,e.say("s3a","Alzo le mani di colpo...","")):i.asym?(n.bL=Kt(a,5,5.6,1,.05),n.bR=Kt(a,5,7,1,.05),e.say("s3s","Rilascio prima il sinistro, il destro resta gi\xF9...","")):(n.bL=n.bR=a<6?Kt(a,5,6,1,.5):Kt(a,6,7,.5,.05),e.say("s3","Per uscire alza le mani insieme e lentamente: fino a met\xE0, poi del tutto.","Su insieme, lentamente."))):(e.phase(a<12?"abbattuta":"volo dritto"),i.asym&&a<9&&(n.bR=.05),n.bL=n.bR=.05+(i.abrupt?0:kn(s,.45)),i.abrupt?e.say("s4a","La vela riparte e ti passa davanti con forza: senza frenare l'abbattuta il bordo d'entrata pu\xF2 chiudersi.",""):i.asym?e.say("s4s","Rilasciando asimmetrico una met\xE0 riparte prima dell'altra: la vela gira e pu\xF2 entrare in vite.",""):e.say("s4","La vela riparte e ti passa davanti: un colpo deciso di freni per fermarla, poi rilascia.","Frena l'abbattuta.")),n},goal(s){return[{ok:s.stallT>2.5,text:s.stallT>2.5?`Stallo tenuto ${s.stallT.toFixed(0)} s`:"Tieni lo stallo finch\xE9 la vela \xE8 sopra di te"},{ok:!s.bad.length,text:s.bad.length?`Inconvenienti: ${s.bad.join(", ")}`:"Uscita pulita"},{ok:s.minPitch>-35,text:s.minPitch>-35?"Abbattuta frenata":`Abbattuta di ${(-s.minPitch).toFixed(0)}\xB0: frenala`}]}},{id:"paracadutale",group:"inconvenienti",title:"Stallo paracadutale",wing:"ena",dur:30,view:"lato",short:"Vela aperta ma ferma: riconoscerlo e uscire con l'acceleratore.",keys:["bB","bar","bL","bR"],mute:["bstall","deep","stallExit","surge"],variants:[{id:"freni",title:"tiri i freni per aiutarla",opt:{brakes:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05,bB:0,bar:0};return t<3?(e.phase("preparazione"),e.say("d0","Stallo paracadutale: la vela \xE8 aperta ma senza velocit\xE0. Succede con vele vecchie o bagnate, o rilasciando piano uno stallo in B. Qui lo provoco cos\xEC.","")):t<12?(e.phase("stallo in B"),n.bB=t<9?Kt(t,3,4.3,0,1):Kt(t,9,11.6,1,0),t>9&&e.say("d1","Rilascio le B lentamente...","")):t<18?(e.phase("paracadutale"),e.say("d2","Eccolo: la vela sopra la testa, gonfia, ma niente fruscio e niente velocit\xE0. Il vario segna cinque metri al secondo in gi\xF9.","Riconoscilo: niente fruscio."),i.brakes&&t>14&&(n.bL=n.bR=.5,e.say("d3b",'Se freni per "aiutarla" non fai che tenerla ferma: \xE8 ancora pi\xF9 stallata.',""))):s.sep?(e.phase("uscita"),n.bar=1,i.brakes&&t<22?(n.bL=n.bR=.5,e.say("d4b","Spingo l'acceleratore ma tengo i freni: la vela resta ferma. Con i freni tirati l'acceleratore non serve.","")):e.say("d4","Mani alte e spingi l'acceleratore: la vela riprende velocit\xE0 e riparte. In alternativa, spingi in avanti le A.","Mani su, acceleratore.")):(e.phase(t<24?"abbattuta":"volo dritto"),n.bL=n.bR=.05+kn(s),e.say("d5","Ripartita: frena l'abbattuta. E se ti succede sotto i cento metri, non fare niente: resta in posizione di atterraggio.","Frena l'abbattuta.")),n},goal(s){return[{ok:s.ev.includes("paracadutale"),text:s.ev.includes("paracadutale")?"Stallo paracadutale riconosciuto":"Non sei entrato in paracadutale: rilascia le B pi\xF9 piano"},{ok:s.endOk,text:s.endOk?"Ne sei uscito con l'acceleratore":"Sei rimasto in stallo: spingi l'acceleratore a mani alte"}]}},{id:"vite",group:"inconvenienti",title:"Vite negativa",wing:"ena",dur:22,view:"dietro",short:"Un freno solo, lento e a fondo: la vela ruota all'indietro. Mani su subito.",keys:["bL","bR"],mute:["spin","spin2","spinExit","surge","prestall"],variants:[{id:"tieni",title:"tieni gi\xF9 il freno",opt:{hold:!0}},{id:"due",title:"tiri anche l'altro freno",opt:{both:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05},r=e.v;if(t<3)return e.phase("preparazione"),e.say("v0","Vite negativa. Nasce a velocit\xE0 bassa, quando un freno solo viene tirato troppo e troppo in fretta.",""),n;if(r.tSpin===void 0&&!s.spin)return e.phase("rallenta"),n.bL=n.bR=Kt(t,3,5,.05,.45),t>5.5&&(n.bR=Kt(t,5.5,6,.45,1)),e.say("v1","Rallento con tutti e due i freni, poi tiro di colpo il destro a fondo.",""),n;r.tSpin===void 0&&(r.tSpin=t);let a=t-r.tSpin,o=i.hold?3.5:i.both?1.2:.6;return a<o?(e.phase("vite"),n.bL=i.both&&a>.6?1:.45,n.bR=1,e.say("v2","Vite: l'ala destra va indietro e la vela ruota su se stessa, il pilota resta sotto.",""),i.hold&&a>1.5&&e.say("v2h","Tenendo il freno la vela continua a girare: ogni giro decine di metri.",""),i.both&&a>.6&&e.say("v2b","Tirando anche l'altro freno la vite diventa uno stallo completo.","")):s.spin||s.sep||a<o+1.2?(e.phase("uscita"),n.bL=n.bR=s.sep&&a<o+3?1:.05,s.sep&&a>o+3&&(n.bL=n.bR=Kt(a,o+3,o+5,1,.05)),e.say("v3","Rilascia subito: mani su. La vela smette di girare e riparte in avanti.","Mani su, subito.")):(e.phase(a<o+6?"abbattuta":"volo dritto"),n.bL=n.bR=.05+kn(s),e.say("v4","Ora frena l'abbattuta, poi riprendi la rotta.","Frena l'abbattuta.")),n},goal(s){return[{ok:s.spinT<1.8,text:s.spinT<1.8?`Vite fermata in ${s.spinT.toFixed(1)} s`:`${s.spinT.toFixed(1)} s in vite: mani su subito`},{ok:s.minPitch>-40,text:s.minPitch>-40?"Abbattuta controllata":"Abbattuta forte: frenala"}]}},{id:"cravatta",group:"inconvenienti",title:"Cravatta",wing:"enc",dur:24,view:"dietro",short:"Punta incastrata nei cordini (EN-C): direzione, pompate lunghe, e se gira, emergenza.",keys:["aL","bL","bR","ws"],mute:["collapse","cravOpen","reopen","counter","overbrake"],trialInput:{crav:!0},variants:[{id:"niente",title:"non pompi",opt:{noPump:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05,ws:0,aL:0,crav:!0};if(t<3)return e.phase("preparazione"),e.say("k0","Cravatta: dopo una grande chiusura la punta resta incastrata nei cordini. Capita di pi\xF9 sulle vele sportive come questa EN-C.",""),n;if(t<4.2&&(n.aL=.75,e.phase("chiusura")),s.cravL||s.kL>.05){if(t>3.15&&(e.phase(s.cravL?"cravatta":"riapertura"),n.ws=1,n.bR=.32,e.say("k1","La punta \xE8 nei cordini: la vela gira verso sinistra. Peso a destra e freno destro, deciso ma senza esagerare: rischi la vite.","Peso a destra, freno destro.")),t>5.5&&s.cravL&&!i.noPump){let r=(t-5.5)%1.5;n.bL=r<.6?Kt(r,0,.5,.05,.95):Kt(r,.6,1,.95,.05),e.say("k2","Pompa il freno sinistro: lungo, a fondo, e rilascia del tutto. Pi\xF9 volte.","Pompa a sinistra, lungo.")}i.noPump&&t>9&&e.say("k2n","Senza pompare la cravatta resta: la vela continua a girare. Se non si libera e sei basso, emergenza.","")}else t>4.5&&(e.phase("volo dritto"),n.bL=n.bR=.05+kn(s),e.say("k3","Liberata. Riprendi la rotta con dolcezza. Se non si fosse liberata: tira il cordino dello stabilo, e se gira e sei basso, emergenza.","Liberata."));return s.spin&&(n.bR=.05),n},goal(s){return[{ok:s.ev.includes("cravatta liberata"),text:s.ev.includes("cravatta liberata")?"Cravatta liberata pompando":"Cravatta non liberata: pompe lunghe e a fondo"},{ok:!s.ev.includes("vite"),text:s.ev.includes("vite")?"Vite: troppo freno sul lato aperto":"Nessuna vite"}]}}],Xf=s=>Xh.find(t=>t.id===s);var ha={x:1500,y:-500,z:1250,heading:20},zn=60,$f={turbScale:0,field:{clouds:[]},diag:{},airAt(s,t,e,i,n){return n.u=0,n.v=0,n.w=0,n.turb=0,n.suck=0,n.rotor=0,n.wakeKind=0,n},vertical:()=>0,gustTip:()=>0,cloudDensity:()=>0},qf={chiusura:"chiusura",frontale:"frontale",stallo:"stallo",vite:"vite",paracadutale:"stallo paracadutale",stalloB:"stallo in B",emergenza:"emergenza"},wy={spirale:[],wingover:[],orecchie:[],stalloB:["stalloB"],chiusura:["chiusura"],frontale:["frontale"],stallo:["stallo"],paracadutale:["stalloB","paracadutale"],vite:["vite"],cravatta:["chiusura"]},Ty=["t","x","y","z","psi","phi","pitch","slip","kL","kR","kF","ears","sepK","kB","spin","reserve","reserveT","V","vz","n","unload","bL","bR","bar","ws","aL","aR","bB","earsOn","cravL","cravR","mode"];function Ey(s){let t=7;for(let e of s)t=(t*31+e.charCodeAt(0))%100003;return t}function ca(s,t){return{t:s.t,x:s.x,y:s.y,z:s.z,psi:s.psi,phi:s.phi,pitch:s.pitch,slip:s.slip||0,kL:s.kL,kR:s.kR,kF:s.kF,ears:s.ears,sepK:s.sepK,kB:s.kB,spin:s.spin,reserve:s.reserve,reserveT:s.reserveT,V:s.V,vz:s.vz,n:s.n,unload:s.unload||0,bL:t.bL||0,bR:t.bR||0,bar:t.bar||0,ws:t.ws||0,aL:t.aL||0,aR:t.aR||0,bB:t.bB||0,earsOn:s.earsOn?1:0,cravL:s.cravL?1:0,cravR:s.cravR?1:0,mode:s.mode}}function Ay(s,t){let e={v:{},phaseNow:"",z0:t.z,psi0:t.psi,maxTurnV:0,phase(i){e.pending=i},commit(){!e.pending||e.pending===e.phaseNow||(s.phases.length&&t.t-s.phases[s.phases.length-1].t<.35?s.phases[s.phases.length-1].label=e.pending:s.phases.push({t:t.t,label:e.pending}),e.phaseNow=e.pending)},say(i,n,r=""){if(e.said[i])return;e.said[i]=!0;let a=typeof n=="function"?n():n;a&&s.says.push({t:t.t,key:i,text:a,cue:r})},maxTurn:()=>e.maxTurnV,said:{}};return e}function Ry(s,t,e){let i=Ie[e&&e.wing||t.wing],n=new ls(s.terrain,$f,s.sites,null);n.incidents=1,n.seed=4242+Ey(t.id+(e?e.id:""));let r=s.spot||ha;return n.reset(i,{x:r.x,y:r.y,h:r.z},r.heading),n.x=r.x,n.y=r.y,n.z=r.z,n}var Cy=9;function Ly(s,t){let e=s.takeoff,i=new ls(s.terrain,$f,s.sites,null);i.incidents=0,i.reset(t,e,s.heading??e.heading);let n=[],r={bL:.08,bR:.08,bar:0,ws:0};for(let a=0;a<=Cy*120&&i.state==="flying";a++)a%2===0&&n.push(ca(i,r)),i.step(1/120,r);return n}function Yf(s,t,e){let i=Py(s,t,e);if(!e.takeoff)return i.cut=0,i;let n=Ly(e,Ie[i.wing]),r=n.length?n[n.length-1].t+1/zn:0,a=o=>o.forEach(c=>{c.t+=r});return a(i.frames),a(i.phases),a(i.says),a(i.marks),a(i.events),i.frames=n.concat(i.frames),i.phases.unshift({t:0,label:"decollo"}),i.says.unshift({t:0,key:"to",text:`Decollo da ${e.takeoff.name}. Si va verso il mare davanti a Letojanni: le manovre si provano solo sopra l'acqua, con quota e spazio.`,cue:""},{t:r,key:"cut",text:"Dopo il trasferimento e un paio di termiche, siamo sopra la zona, a milleduecento metri.",cue:""}),i.cut=r,i.dur+=r,i}function Py(s,t,e){let i=Ry(e,s,t),n={lesson:s.id,variant:t?t.id:"",wing:i.wing.id,frames:[],phases:[],says:[],marks:[],dur:s.dur},r=Ay(n,i),a=h=>u=>n.marks.push({t:i.t,type:h,side:typeof u=="number"?u:u&&u.side?u.side:0,why:u&&u.why});["collapse","frontal","reopen","stall","stallExit","spin","spinExit","cravatOpen","bstall","bstallExit","deepstall","ears"].forEach(h=>i.on(h,a(h)));let o=t&&t.opt||{},c=Math.round(s.dur*120),l={bL:0,bR:0,bar:0,ws:0};for(let h=0;h<=c&&i.state==="flying";h++){if(h%2===0){let u=s.pilot(i,i.t,r,o);r.commit(),l={bL:u.bL||0,bR:u.bR||0,bar:u.bar||0,ws:u.ws||0,aL:u.aL||0,aR:u.aR||0,bB:u.bB||0,ears:u.ears,crav:u.crav},n.frames.push(ca(i,l))}i.step(1/120,l),r.maxTurnV=Math.max(r.maxTurnV,Math.abs(vi(i.psi-r.psi0)))}return n.frames.push(ca(i,l)),n.events=i.events.map(h=>({t:h.t,type:h.type,side:h.side,k:h.k,why:h.why})),n.result=i.result,n.stats=qh(n,s),n}function qh(s,t){let e=s.frames,i=Ie[s.wing],n=di(i.dyn,"th",0),r=0,a=0,o=9,c=0,l=99,h=-99,u=0,d=0,p=0,f=0,x=0,g=1/zn;for(let b of e)r=Math.max(r,-b.vz),a=Math.max(a,b.n),o=Math.min(o,b.n),c=Math.max(c,Math.abs(b.phi)/ft),l=Math.min(l,(b.pitch-n)/ft),h=Math.max(h,(b.pitch-n)/ft),b.ears>.6&&(u+=g),b.kB>.6&&(d+=g),b.sepK>.6&&!b.kB&&(p+=g),b.spin&&(f+=g),x=Math.max(x,Math.abs(vi(b.psi-e[0].psi))/ft);let m=[];for(let b of s.events||[])m.push(b.type);for(let b of s.marks||[])b.type==="cravatOpen"&&m.push("cravatta liberata");let v=wy[t.id]||[],M=[...new Set((s.events||[]).filter(b=>!v.includes(b.type)&&qf[b.type]).map(b=>qf[b.type]+(b.why==="scarico"?" (ala esterna scarica)":"")))],_=e[e.length-1]||{};return{maxSink:r,maxG:a,minG:o,maxBank:c,minPitch:l,maxPitch:h,earsT:u,bstT:d,stallT:p,spinT:f,maxTurn:x,ev:m,bad:M,zLost:e.length?e[0].z-_.z:0,endOk:_.mode!=="paracadutale"&&_.mode!=="stallo"&&!_.spin}}function ua(s,t,e={}){let i=s.frames;if(!i.length)return e;let n=Math.max(0,Math.min(i.length-2,Math.floor(t*zn))),r=i[n],a=i[n+1]||r,o=Math.max(0,Math.min(1,t*zn-n));for(let c of Ty){let l=r[c],h=a[c];if(typeof l!="number"){e[c]=o<.5?l:h;continue}c==="psi"?e[c]=l+vi(h-l)*o:c==="spin"||c==="reserve"||c==="earsOn"||c==="cravL"||c==="cravR"?e[c]=o<.5?l:h:e[c]=l+(h-l)*o}return e}var St=s=>document.getElementById(s),hs=["dietro","lato","alto"],Zf={dietro:"da dietro",lato:"di lato",alto:"dall'alto"},yi={x:ha.x,y:ha.y,r:800},Iy={collapse:"chiusura",frontal:"frontale",stall:"stallo",spin:"vite",bstall:"stallo B",deepstall:"paracadutale",cravatOpen:"liberata"},$h=class{constructor(t){this.el=t,this.on=!0,this.until=0,this.minUntil=0,this.speaking=!1}setOn(t){this.on=t,t||this.cancel(!0)}cancel(t){Ke.cancel(),this.speaking=!1,this.until=0,this.minUntil=0,t||(this.el.textContent="",this.el.classList.remove("show"))}say(t,e=!0){let i=performance.now()/1e3;this.el.textContent=t,this.el.classList.add("show");let n=.8+t.length/14;this.minUntil=e?i+Math.min(n,.6+t.length/24):0,this.until=e?i+n*1.6:0,this.on?(this.speaking=!0,Ke.speak(t,{onend:()=>{this.speaking=!1}})):this.speaking=!1}busy(){let t=performance.now()/1e3;return t<this.minUntil||this.speaking&&t<this.until}},We={brake:"#7cc4ff",bar:"#ffd25a",riser:"#ff9f5a",B:"#c49bff",ears:"#7be3a6",ws:"#5fd6d0",phi:"#ffe7a0",n:"#ff8fb0",grid:"rgba(255,255,255,0.10)",txt:"rgba(238,243,248,0.7)"},Yh=class{constructor(t,e){this.cv=t,this.ctx=t.getContext("2d"),this.rec=null,this.user=null,this.trial=!1,this.static=document.createElement("canvas");let i=!1,n=a=>{let o=this.cv.getBoundingClientRect();return ot((a.clientX-o.left-this.X0)/(o.width-this.X0-8),0,1)*this.dur};t.addEventListener("pointerdown",a=>{!this.rec||this.trial||(a.preventDefault(),a.stopPropagation(),i=!0,t.setPointerCapture(a.pointerId),e(n(a),"start"))}),t.addEventListener("pointermove",a=>{i&&e(n(a),"move")});let r=a=>{i&&(i=!1,e(n(a),"end"))};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r)}set(t,e,i=!1){this.rec=t,this.lesson=e,this.trial=i,this.user=null,this.dur=Math.max(1,t.frames[t.frames.length-1].t);let n=new Set(e.keys||[]);for(let r of t.frames)for(let a of Wh){let o=a.id==="ears"?r.earsOn:r[a.id];Math.abs(o||0)>.03&&n.add(a.id)}this.lanes=Wh.filter(r=>n.has(r.id)),this.layout()}layout(){let t=this.cv.getBoundingClientRect(),e=Math.min(2,window.devicePixelRatio||1),i=window.innerHeight<560;this.LH=i?11:21,this.RH=i?16:32,this.TOP=i?13:17,this.X0=i?60:76;let n=this.TOP+this.lanes.length*this.LH+2*this.RH+6;this.cv.style.height=n+"px",this.W=Math.max(200,t.width||this.cv.parentElement.clientWidth||800),this.H=n;for(let r of[this.cv,this.static])r.width=Math.round(this.W*e),r.height=Math.round(n*e);this.dpr=e,this.drawStatic()}X(t){return this.X0+t/this.dur*(this.W-this.X0-8)}laneY(t){return this.TOP+t*this.LH}curve(t,e,i,n,r,a,o,c,l=1/0){if(!e.length)return;let h=this.W,u=Math.max(1,Math.floor(e.length/(h-this.X0))),d=g=>i==="ears"?g.earsOn:i==="phi"?g.phi/ft:g[i]||0,p=g=>a==="center"?n+r/2-ot(g,-1,1)*(r/2-1.5):a==="phi"?n+r/2-ot(g/110,-1,1)*(r/2-1.5):a==="n"?n+r-1-ot(g/4,0,1)*(r-3):n+r-1-ot(g,0,1)*(r-3);t.globalAlpha=c,t.strokeStyle=o,t.fillStyle=o,t.beginPath();let f=!0,x=0;for(let g=0;g<e.length;g+=u){let m=e[g];if(m.t>l)break;let v=this.X(m.t),M=p(d(m));f?(t.moveTo(v,M),f=!1):t.lineTo(v,M),x=v}(a==="brake"||a==="bar"||a==="riser"||a==="toggle")&&(t.lineTo(x,n+r-1),t.lineTo(this.X(e[0].t),n+r-1),t.closePath(),t.globalAlpha=c*.5,t.fill(),t.globalAlpha=c),t.lineWidth=1.8,t.stroke(),t.globalAlpha=1}drawStatic(){let t=this.static.getContext("2d");if(t.setTransform(this.dpr,0,0,this.dpr,0,0),t.clearRect(0,0,this.W,this.H),!this.rec)return;let e=this.rec,i=e.frames;t.font=`${this.LH<14?9:11}px system-ui`,t.textBaseline="middle";let n=e.phases;for(let h=0;h<n.length;h++){let u=n[h].t,d=h+1<n.length?n[h+1].t:this.dur,p=this.X(u),f=this.X(d);t.fillStyle=h%2?"rgba(255,255,255,0.05)":"rgba(255,255,255,0.11)",t.fillRect(p,1,f-p,this.TOP-3),t.save(),t.beginPath(),t.rect(p,0,f-p-2,this.TOP),t.clip(),t.fillStyle=We.txt,t.fillText(n[h].label,p+3,this.TOP/2),t.restore()}t.fillStyle="#ffd25a";for(let h of e.says)t.beginPath(),t.arc(this.X(h.t),this.TOP-2,2.2,0,Math.PI*2),t.fill();let r=this.trial?.32:1;this.lanes.forEach((h,u)=>{let d=this.laneY(u);t.fillStyle="rgba(0,0,0,0.18)",t.fillRect(this.X0,d,this.W-this.X0-8,this.LH-1),t.fillStyle=We.txt,t.fillText(h.label,4,d+this.LH/2);let p=h.id==="bB"?We.B:h.id==="ears"?We.ears:h.id==="ws"?We.ws:We[h.kind]||We.brake;h.kind==="center"&&(t.strokeStyle=We.grid,t.beginPath(),t.moveTo(this.X0,d+this.LH/2),t.lineTo(this.W-8,d+this.LH/2),t.stroke()),this.curve(t,i,h.id,d,this.LH-1,h.kind,p,r)});let a=this.TOP+this.lanes.length*this.LH+2,o=a+this.RH;t.fillStyle="rgba(0,0,0,0.25)",t.fillRect(this.X0,a,this.W-this.X0-8,this.RH-2),t.fillRect(this.X0,o,this.W-this.X0-8,this.RH-2),t.fillStyle=We.txt,t.fillText("inclinazione",4,a+this.RH/2),t.fillText("carico (g)",4,o+this.RH/2),t.strokeStyle=We.grid;let c=this.RH-2;for(let h of[-90,0,90]){let u=a+c/2-h/110*(c/2-1.5);t.setLineDash(h?[3,3]:[]),t.beginPath(),t.moveTo(this.X0,u),t.lineTo(this.W-8,u),t.stroke()}t.setLineDash([]);let l=o+c-1-1/4*(c-3);if(t.beginPath(),t.moveTo(this.X0,l),t.lineTo(this.W-8,l),t.stroke(),this.curve(t,i,"phi",a,c,"phi",We.phi,this.trial?.3:1),this.curve(t,i,"n",o,c,"n",We.n,this.trial?.3:1),e.cut){let h=this.X(e.cut);t.strokeStyle="rgba(159,232,255,0.9)",t.setLineDash([3,3]),t.beginPath(),t.moveTo(h,0),t.lineTo(h,this.H),t.stroke(),t.setLineDash([]),t.fillStyle="#9fe8ff",t.fillText("\u23E9",h+2,this.TOP+6)}t.fillStyle="#ff6b62";for(let h of e.marks){let u=Iy[h.type];if(!u)continue;let d=this.X(h.t);t.beginPath(),t.moveTo(d,a+1),t.lineTo(d-4,a-5),t.lineTo(d+4,a-5),t.closePath(),t.fill(),this.trial||t.fillText(u,d+5,a+6)}this.yP=a,this.yN=o}draw(t,e){let i=this.ctx;if(i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,this.cv.width,this.cv.height),!this.rec)return;i.drawImage(this.static,0,0),i.setTransform(this.dpr,0,0,this.dpr,0,0),e&&e.length&&(this.lanes.forEach((r,a)=>{let o=r.id==="bB"?We.B:r.id==="ears"?We.ears:r.id==="ws"?We.ws:We[r.kind]||We.brake;this.curve(i,e,r.id,this.laneY(a),this.LH-1,r.kind,o,1,t)}),this.curve(i,e,"phi",this.yP,this.RH-2,"phi",We.phi,1,t),this.curve(i,e,"n",this.yN,this.RH-2,"n",We.n,1,t));let n=this.X(Math.min(t,this.dur));i.strokeStyle="#ffffff",i.lineWidth=1.5,i.beginPath(),i.moveTo(n,0),i.lineTo(n,this.H),i.stroke(),i.fillStyle="rgba(255,255,255,0.95)",i.font="600 10px system-ui",i.textBaseline="top",i.fillText(t.toFixed(1)+" s",Math.min(n+3,this.W-34),this.H-11)}},$l=class{constructor(t){this.cam=t,this.tlp=null,this.yaw=null}reset(){this.tlp=null,this.yaw=null}place(t,e,i,n,r,a={yaw:0,pitch:0,k:1},o){let c=this.cam;this.tlp||(this.tlp=e.clone(),this.yaw=i),this.tlp.lerp(e,1-Math.exp(-r/(t==="alto"?.7:.3))),this.yaw+=vi(i-this.yaw)*(1-Math.exp(-r/.22));let l=new U(0,1,0);if(c.up.copy(l),t==="dietro"){let h=this.yaw+a.yaw,u=.12+a.pitch,d=25*a.k,p=new U(Math.sin(h),0,-Math.cos(h));c.position.copy(e).addScaledVector(p,-d*Math.cos(u)).add(new U(0,d*Math.sin(u),0)),Kf(c.position,o),c.lookAt(e.clone().addScaledVector(p,4))}else if(t==="lato"){let h=n+Math.PI/2+a.yaw,u=.06+a.pitch,d=34*a.k,p=new U(Math.sin(h),0,-Math.cos(h));c.position.copy(this.tlp).addScaledVector(p,d*Math.cos(u)).add(new U(0,d*Math.sin(u),0)),Kf(c.position,o),c.lookAt(this.tlp)}else{let h=65*a.k;c.position.copy(this.tlp).add(new U(0,h,0)),c.up.set(Math.sin(n+a.yaw),0,-Math.cos(n+a.yaw)),c.lookAt(this.tlp),c.up.copy(l)}}};function Kf(s,t){let e=Math.max(t.height(s.x,-s.z),0)+3;s.y<e&&(s.y=e)}var da=class{constructor(t,e,i=4e3){this.max=i,this.pos=new Float32Array(i*3),this.geo=new he,this.geo.setAttribute("position",new ge(this.pos,3)),this.geo.setDrawRange(0,0),this.line=new Ds(this.geo,new Ri({color:t,transparent:!0,opacity:e,depthWrite:!1})),this.line.frustumCulled=!1,this.line.renderOrder=8,this.n=0}setFrames(t,e=1){let i=Math.max(1,Math.ceil(t.length/this.max)),n=0;for(let r=0;r<t.length&&n<this.max;r+=i){let a=t[r];this.pos[n*3]=a.x,this.pos[n*3+1]=a.z+e,this.pos[n*3+2]=-a.y,n++}this.n=n,this.step=i,this.frames=t,this.t0=t.length?t[0].t:0,this.geo.attributes.position.needsUpdate=!0,this.geo.setDrawRange(0,n),this.geo.computeBoundingSphere()}upTo(t,e=0){if(!this.frames)return;let i=t-this.t0;if(i<0){this.geo.setDrawRange(0,0);return}let n=Math.min(this.n,Math.ceil(i*zn/this.step)+1),r=e>0?Math.max(0,Math.floor((i-e)*zn/this.step)):0;this.geo.setDrawRange(r,Math.max(0,n-r))}push(t,e,i){this.n>=this.max||(this.pos[this.n*3]=t,this.pos[this.n*3+1]=i+1,this.pos[this.n*3+2]=-e,this.n++,this.geo.attributes.position.needsUpdate=!0,this.geo.setDrawRange(0,this.n))}clear(){this.n=0,this.frames=null,this.geo.setDrawRange(0,0)}};function Dy(){let s=new we,t=new le({color:16053490,roughness:.5}),e=new le({color:14170156,roughness:.5}),i=new le({color:2765888,roughness:.4}),n=new Bt(new ti(2.4,.9,7.5),t);n.position.y=.3;let r=new Bt(new Cr(1.25,2.4,4),t);r.rotation.set(-Math.PI/2,Math.PI/4,0),r.scale.set(1,1,.55),r.position.set(0,.3,-4.9);let a=new Bt(new ti(2.45,.2,7.55),e);a.position.y=.55;let o=new Bt(new ti(1.8,1.1,2.2),t);o.position.set(0,1.25,.8);let c=new Bt(new ti(1.82,.45,2),i);c.position.set(0,1.4,.8),s.add(n,r,a,o,c);let l=new Bt(new Hi(3,14),new Ji({color:16777215,transparent:!0,opacity:.35,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.set(0,.05,10.5),s.add(l);let h=new le({color:16742938,roughness:.4,emissive:4200448});for(let u=0;u<6;u++){let d=u/6*Math.PI*2,p=new Bt(new ji(1.1,10,8),h);p.position.set(Math.cos(d)*60,.4,Math.sin(d)*60),s.add(p)}return s.scale.setScalar(1.6),s}var Yl=class{constructor(t){this.ctx=t,this.lesson=null,this.variant=null,this.rec=null,this.base=null,this.cache=new Map,this.t=0,this.speed=.5,this.playing=!1,this.view="dietro",this.pip=!t.isTouch,this.sayIdx=0,this.markIdx=0,this.trial=null,this.pose={input:{}},this.narr=new $h(St("sc-say")),this.narr.setOn(t.coach.mode==="voce"),this.score=new Yh(St("sc-canvas"),(e,i)=>this.onSeek(e,i)),this.cams={main:new $l(t.camera)},this.pipCams=hs.map(()=>new ke(55,16/9,.3,2e5)),this.pipRigs=this.pipCams.map(e=>new $l(e)),this.trailAll=new da(16777215,.22),this.trailNow=new da(16762949,.95),this.trailUser=new da(8176895,.95),t.scene.add(this.trailAll.line,this.trailNow.line,this.trailUser.line),this.showTrails(!1),this.ghost=null,this.boat=Dy(),this.boat.position.set(yi.x,.2,-yi.y),this.boat.visible=!1,t.scene.add(this.boat),this.buildUI(),window.addEventListener("resize",()=>{this.rec&&this.score.layout()})}buildUI(){let t=St("sc-groups");t.innerHTML="";for(let n of Wf){let r=document.createElement("section");r.innerHTML=`<label>${n.label}</label>`;let a=document.createElement("div");a.className="sc-cards";for(let o of Xh.filter(c=>c.group===n.id)){let c=document.createElement("button");c.className="sc-card",c.innerHTML=`<b>${o.title}</b><small>${o.short}</small>${o.wing==="enc"?"<i>EN-C</i>":""}`,c.onclick=()=>this.begin(o.id),a.appendChild(c)}r.appendChild(a),t.appendChild(r)}St("sc-list-close").onclick=()=>this.closeList();let e=(n,r,a,o)=>{let c=St(n);c.innerHTML="";for(let[l,h]of r){let u=document.createElement("button");u.textContent=h,u.dataset.v=l,u.className=String(l)===String(a)?"on":"",u.onclick=()=>{[...c.children].forEach(d=>d.classList.toggle("on",d===u)),o(l)},c.appendChild(u)}};e("sc-views",hs.map(n=>[n,Zf[n]]),this.view,n=>this.setView(n)),e("sc-speeds",[[.25,"\xD7\xBC"],[.5,"\xD7\xBD"],[1,"\xD71"]],this.speed,n=>this.setSpeed(+n)),St("sc-pip").onclick=()=>{this.pip=!this.pip,this.syncButtons()},St("sc-voice").onclick=()=>{this.narr.setOn(!this.narr.on),this.syncButtons()},St("sc-play").onclick=()=>this.togglePlay(),St("sc-restart").onclick=()=>{this.seek(0),this.playing=!0,this.syncButtons()},St("sc-exit").onclick=()=>this.inManeuver()?this.endTrial("stop"):this.exit(),St("sc-try").onclick=()=>this.inManeuver()?this.endTrial("stop"):this.trial?this.backToDemo():this.startTrial(),St("sc-other").onclick=()=>{this.exit(!0),this.openList()},St("sr-again").onclick=()=>this.retry(),St("sr-fly").onclick=()=>this.keepFlying(),St("sc-go").onclick=()=>this.beginManeuver(),St("sr-demo").onclick=()=>{St("sc-result").classList.add("hidden"),this.backToDemo()},St("sr-list").onclick=()=>{St("sc-result").classList.add("hidden"),this.exit(!0),this.openList()},window.addEventListener("keydown",n=>this.onKey(n));let i=(n,r,a)=>{let o=St(n),c=h=>{h.preventDefault(),h.stopPropagation(),this.ctx.input.analog[r]=a,o.classList.add("active")},l=()=>{this.ctx.input.analog[r]=0,o.classList.remove("active")};o.addEventListener("pointerdown",c),o.addEventListener("pointerup",l),o.addEventListener("pointercancel",l),o.addEventListener("pointerleave",l)};i("sc-tal","aL",.7),i("sc-tar","aR",.7),i("sc-tb","bB",1),St("sc-tears").onclick=()=>this.ctx.flight().toggleEars()}onKey(t){if(this.trial&&t.code==="KeyI"&&!t.repeat){this.beginManeuver();return}if(!this.active||this.trial||t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="SELECT"))return;let e=t.code;e==="Space"?(t.preventDefault(),this.togglePlay()):e==="ArrowLeft"?(t.preventDefault(),this.seek(this.t-2)):e==="ArrowRight"?(t.preventDefault(),this.seek(this.t+2)):e==="Digit1"||e==="Digit2"||e==="Digit3"?this.setView(hs[+e.slice(-1)-1]):e==="KeyC"||e==="KeyV"?this.setView(hs[(hs.indexOf(this.view)+1)%hs.length]):e==="Escape"&&this.exit()}syncButtons(){St("sc-play").textContent=this.playing?"\u275A\u275A":"\u25B6",St("sc-pip").classList.toggle("on",this.pip),St("sc-voice").classList.toggle("on",this.narr.on),St("sc-voice").textContent=this.narr.on?"voce":"testo",[...St("sc-views").children].forEach(t=>t.classList.toggle("on",t.dataset.v===this.view)),[...St("sc-speeds").children].forEach(t=>t.classList.toggle("on",+t.dataset.v===this.speed)),St("sc-pips").classList.toggle("hidden",!this.pip),St("sc-try").textContent=this.trial?"Fine prova":"Prova tu",St("sc-go").classList.toggle("hidden",!this.trial||this.inManeuver()),St("sc-zone").classList.toggle("hidden",!this.trial||this.inManeuver()),St("school").classList.toggle("trial",!!this.trial),document.body.classList.toggle("sctrial",!!this.trial),requestAnimationFrame(()=>{let t=document.querySelector(".sc-bottom");t&&document.documentElement.style.setProperty("--scb",Math.round(t.getBoundingClientRect().height+16)+"px")}),St("sc-exit").textContent=this.inManeuver()?"Interrompi":"Esci"}openList(){this.ctx.onOpenList(),St("sc-list").classList.remove("hidden")}closeList(){St("sc-list").classList.add("hidden"),this.ctx.onCloseList()}record(t){let e=this.lesson.id+"/"+(t?t.id:"")+"/"+this.ctx.takeoff().site.id+this.ctx.takeoff().heading;if(!this.cache.has(e)){let i=this.ctx.takeoff(),n=Yf(this.lesson,t,{terrain:this.ctx.terrain,sites:this.ctx.sites,spot:ha,takeoff:i.site,heading:i.heading});this.cache.set(e,n)}return this.cache.get(e)}begin(t,e=""){St("sc-list").classList.add("hidden"),this.lesson=Xf(t),this.view=this.lesson.view||"dietro",this.base=this.record(null),this.active=!0,this.boat.visible=!0,this.ctx.onEnter(),St("school").classList.remove("hidden"),St("sc-name").textContent=this.lesson.title,this.buildVariants(),this.setVariant(e)}buildVariants(){let t=St("sc-vars");t.innerHTML="";let e=[{id:"",title:"la dimostrazione"},...this.lesson.variants||[]];for(let i of e){let n=document.createElement("button");n.className="chip",n.dataset.v=i.id,n.textContent=i.id?"\u2026"+i.title:i.title,n.onclick=()=>this.setVariant(i.id),t.appendChild(n)}}setVariant(t){let e=(this.lesson.variants||[]).find(r=>r.id===t)||null;this.variant=e,this.rec=e?this.record(e):this.base,[...St("sc-vars").children].forEach(r=>r.classList.toggle("on",r.dataset.v===(t||""))),St("sc-variant").textContent=e?"cosa succede se "+e.title:"",this.ctx.ensureWing(Ie[this.rec.wing]),this.score.set(this.rec,this.lesson);let i=this.rec.frames.filter(r=>r.t>=(this.rec.cut||0));this.trailAll.setFrames(i),this.trailNow.setFrames(i),this.h0=i.length?i[0].psi:0,this.trailUser.clear(),this.showTrails(!0),this.trailUser.line.visible=!1,this.cams.main.reset(),this.pipRigs.forEach(r=>r.reset()),this.ctx.rig.yawOff=0,this.ctx.rig.pitchOff=0,this.ctx.rig.dist=24;let n=0;if(e&&this.rec.wing===this.base.wing){let r=this.base.frames,a=this.rec.frames;for(let o=0;o<Math.min(r.length,a.length);o++){let c=r[o],l=a[o];if(Math.abs(c.bL-l.bL)+Math.abs(c.bR-l.bR)+Math.abs(c.ws-l.ws)+Math.abs(c.bB-l.bB)+Math.abs(c.bar-l.bar)+Math.abs(c.aL-l.aL)>.02){n=Math.max(0,c.t-4);break}}}this.seek(n),this.playing=!0,this.syncButtons()}setView(t){this.view=t,this.cams.main.reset(),this.ctx.rig.yawOff=0,this.ctx.rig.pitchOff=0,this.ctx.rig.dist=24,this.syncButtons()}setSpeed(t){this.speed=t,this.trial&&this.ctx.setTrialSpeed(t),this.syncButtons()}togglePlay(){this.rec&&(!this.playing&&this.t>=this.score.dur-.05&&this.seek(0),this.playing=!this.playing,this.playing||this.narr.cancel(!0),this.syncButtons())}onSeek(t,e){e==="start"&&(this.wasPlaying=this.playing,this.playing=!1),this.seek(t),e==="end"&&(this.playing=this.wasPlaying,this.syncButtons())}seek(t){let e=Math.abs(t-this.t)>.5;this.t=ot(t,0,this.score.dur),e&&(this.cams.main.reset(),this.pipRigs.forEach(n=>n.reset())),this.narr.cancel(!0),this.sayIdx=this.rec.says.findIndex(n=>n.t>=this.t-1e-6),this.sayIdx<0&&(this.sayIdx=this.rec.says.length);let i=this.rec.says.filter(n=>n.t<this.t-1e-6).pop();St("sc-say").textContent=i?i.text:"",this.markIdx=this.rec.marks.findIndex(n=>n.t>=this.t),this.markIdx<0&&(this.markIdx=this.rec.marks.length),this.syncButtons()}showTrails(t){this.trailsOn=t,this.trailAll.line.visible=t,this.trailNow.line.visible=t}trailsFor(t){if(!this.trailsOn)return;let e=!!this.trial;this.trailAll.line.visible=t==="alto",this.trailNow.line.visible=!e,e||this.trailNow.upTo(this.tNow||0,t==="alto"?0:t==="lato"?10:.01),e&&(this.trailUser.line.visible=t!=="dietro")}poseFrom(t){let e=this.pose;return Object.assign(e,t),e.input={bL:t.bL,bR:t.bR,bar:t.bar,bB:t.bB,aL:t.aL,aR:t.aR},e.wing=Ie[this.rec.wing],e}canopyCenter(t){return t.att.updateMatrixWorld(!0),t.att.localToWorld(new U(0,(this.ctx.glider().wing.lines||7)*.5,0))}updateDemo(t){if(!this.rec)return;let e=this.ctx;if(this.playing){let u=this.rec.says[this.sayIdx],d=u&&this.t+t*this.speed>=u.t&&this.narr.busy();for(d||(this.t+=t*this.speed),St("school").classList.toggle("waiting",!!d);this.sayIdx<this.rec.says.length&&this.rec.says[this.sayIdx].t<=this.t;){let p=this.rec.says[this.sayIdx++];if(!this.narr.busy())this.narr.say(p.text);else{this.sayIdx--;break}}for(;this.markIdx<this.rec.marks.length&&this.rec.marks[this.markIdx].t<=this.t;){let p=this.rec.marks[this.markIdx++];(p.type==="collapse"||p.type==="frontal")&&e.vario.flap()}this.t>=this.score.dur&&(this.t=this.score.dur,this.playing=!1,this.syncButtons())}this.fov(!0),this.viewOffset(!0);let i=ua(this.rec,this.t),n=this.poseFrom(i),r=e.glider();r.update(n),e.shadow().update(n,e.terrain,e.sky.sunDir);let a=this.canopyCenter(r),o=e.rig,c=this.t<(this.rec.cut||0)?0:1;c!==this.seg&&(this.seg=c,this.cams.main.reset(),this.pipRigs.forEach(u=>u.reset()));let l=c?this.h0:this.rec.frames[0].psi;this.cams.main.place(this.view,a,n.psi,l,t,{yaw:o.yawOff,pitch:o.pitchOff,k:o.dist/24},e.terrain),this.pip&&this.placePips(a,n.psi,l,t),this.tNow=this.t,this.trailsFor(this.view),this.score.draw(this.t),this.readout(n);let h=this.rec.phases.filter(u=>u.t<=this.t+1e-6).pop();St("sc-phase").textContent=h?h.label:"",e.vario.setRate(0),e.vario.setFlight(i.V,Ie[this.rec.wing].vtrim,"normale")}placePips(t,e,i,n,r){let a=r&&this.view==="dietro"?["lato","alto"]:hs.filter(c=>c!==this.view);a.forEach((c,l)=>{let h=this.pipRigs[l];h.view!==c&&(h.reset(),h.view=c),h.place(c,t,e,i,n,{yaw:0,pitch:0,k:1},this.ctx.terrain)});let o=St("sc-pips").children;a.forEach((c,l)=>{o[l].textContent=Zf[c]})}renderPips(t,e){if(!this.pip||!this.active)return;let i=[...St("sc-pips").children],n=window.innerHeight;t.setScissorTest(!0),i.forEach((r,a)=>{let o=r.getBoundingClientRect();if(o.width<10)return;let c=this.pipCams[a];this.trailsFor(this.pipRigs[a].view),c.aspect=o.width/o.height,c.updateProjectionMatrix(),t.setViewport(o.left,n-o.bottom,o.width,o.height),t.setScissor(o.left,n-o.bottom,o.width,o.height),t.render(e,c)}),t.setScissorTest(!1),t.setViewport(0,0,window.innerWidth,n),this.trailsFor(this.trial&&this.view==="dietro"?"dietro":this.view)}readout(t){let e=t.vz;St("sc-read").innerHTML=`<span><b>${Math.round(Math.abs(t.phi)/ft)}\xB0</b> inclinazione</span><span><b>${t.n.toFixed(1)}</b> g</span><span><b class="${e<-4?"dn":e>.3?"up":""}">${(e>0?"+":"")+e.toFixed(1)}</b> m/s</span><span><b>${Math.round(t.V*3.6)}</b> km/h</span><span><b>${Math.round(t.z)}</b> m</span>`+(t.mode&&t.mode!=="normale"?`<span class="mode">${t.mode==="stalloB"?"stallo in B":t.mode}</span>`:"")}exit(t){this.narr.cancel(),this.active=!1,this.playing=!1,this.rec=null,this.boat.visible=!1,this.trial&&this.stopTrialFlight(),this.showTrails(!1),this.trailUser.line.visible=!1,St("school").classList.add("hidden"),St("sc-result").classList.add("hidden"),this.fov(!1),this.viewOffset(!1),this.ctx.onExit(t)}backToDemo(){this.trial&&this.stopTrialFlight(),this.ctx.onEnter(),St("school").classList.remove("hidden"),this.setVariant(this.variant?this.variant.id:"")}startTrial(){let t=this.lesson;this.narr.cancel(),this.rec=this.base,this.variant=null,[...St("sc-vars").children].forEach(e=>e.classList.toggle("on",e.dataset.v==="")),St("sc-variant").textContent="prova guidata",St("sc-result").classList.add("hidden"),this.ghostRemove(),this.ctx.startTrialFlight(t,Ie[t.wing]),this.trial={phase:"trasferimento",frames:[],marks:[],t0:0,nextRec:0,sayIdx:0,lastT:0,crav:!1,told:{}},this.ctx.coach.school=null,this.showTrails(!1),this.trailUser.clear(),this.trailUser.line.visible=!1,this.view="dietro",this.cams.main.reset(),this.setTransfer(!0),this.narr.say(`Prova guidata: ${t.title.toLowerCase()}. Decolla e porta la vela sopra la zona delle manovre, sul mare davanti a Letojanni, dove c'\xE8 la barca. Ti servono almeno ${this.needAlt()} metri sull'acqua.`,!1)}needAlt(){return Math.max(350,Math.ceil((this.base.stats.zLost+200)/50)*50)}inZone(t){return Math.hypot(t.x-yi.x,t.y-yi.y)<yi.r}inManeuver(){return!!this.trial&&this.trial.phase==="manovra"}setTransfer(t){St("school").classList.toggle("transfer",t),this.ctx.setTrialHud(t),t&&(this.viewOffset(!1),document.querySelectorAll(".cbar .ghost").forEach(e=>e.classList.add("hidden"))),this.syncButtons()}maneuverRec(){let t=this.base;if(t._man)return t._man;let e=t.cut||0,i=n=>n.filter(r=>r.t>=e-1e-6).map(r=>({...r,t:r.t-e}));return t._man={lesson:t.lesson,wing:t.wing,cut:0,frames:i(t.frames),phases:i(t.phases),says:i(t.says).filter(n=>n.key!=="cut"),marks:i(t.marks),stats:t.stats},t._man}ghostRemove(){this.ghost&&(this.ctx.scene.remove(this.ghost.root),this.ghost.dispose(),this.ghost=null)}xfFrame(t){let e=this.xf,i=t.x-e.p0.x,n=t.y-e.p0.y,r=Math.cos(e.d),a=Math.sin(e.d);return{...t,x:e.c0.x+i*r+n*a,y:e.c0.y-i*a+n*r,z:e.c0.z+(t.z-e.p0.z),psi:t.psi+e.d}}beginManeuver(){let t=this.trial,e=this.ctx.flight();if(!t||t.phase==="manovra")return;if(!this.inZone(e)||e.agl<this.needAlt()){this.narr.say(this.inZone(e)?`Sei troppo basso: ${Math.round(e.agl)} metri, ne servono ${this.needAlt()}. Cerca una termica.`:"Prima porta la vela sopra la zona delle manovre, sul mare.",!1);return}let i=this.lesson,n=this.maneuverRec(),r=n.frames[0];this.xf={p0:r,c0:{x:e.x,y:e.y,z:e.z},d:vi(e.psi-r.psi)},this.man=n,Object.assign(t,{phase:"manovra",t0:e.t,frames:[],marks:[],nextRec:0,lastT:0,sayIdx:0,crav:!1}),this.score.set(n,i,!0),this.ghost=new js(Ie[i.wing],{ghost:!0}),this.ctx.scene.add(this.ghost.root),this.ctx.coach.school={mute:new Set(i.mute||[])},document.querySelectorAll(".cbar .ghost").forEach(a=>a.classList.remove("hidden")),this.trailAll.setFrames(n.frames.map(a=>this.xfFrame(a))),this.showTrails(!0),this.trailNow.line.visible=!1,this.trailUser.clear(),this.trailUser.line.visible=!0,this.ctx.setTrialSpeed(this.speed),this.setTransfer(!1),this.cams.main.reset()}viewOffset(t){let e=this.ctx.camera;if(!t){e.view&&e.view.enabled&&e.clearViewOffset();return}let i=window.innerWidth,n=window.innerHeight,r=document.querySelector(".sc-bottom"),a=r?r.getBoundingClientRect().top:n,o=Math.round(Math.max(0,n/2-(50+a)/2));(!e.view||!e.view.enabled||e.view.offsetY!==o||e.view.fullWidth!==i||e.view.fullHeight!==n)&&e.setViewOffset(i,n,0,o,i,n)}fov(t){let e=t?window.innerHeight<560?86:62:this.ctx.userFov();this.fovNow!==e&&(this.fovNow=e,this.ctx.rig.setHFov(e))}trialCamera(t,e,i){if(!this.trial)return!1;if(!this.inManeuver())return this.fov(!1),this.viewOffset(!1),!1;this.fov(this.view!=="dietro"),this.viewOffset(!0);let n=this.canopyCenter(e),r=this.xf?this.man.frames[0].psi+this.xf.d:t.psi;return this.pip&&this.placePips(n,t.psi,r,i,!0),this.view==="dietro"?!1:(this.cams.main.place(this.view,n,t.psi,r,i,{yaw:this.ctx.rig.yawOff,pitch:this.ctx.rig.pitchOff,k:this.ctx.rig.dist/24},this.ctx.terrain),!0)}updateTrial(t){let e=this.trial;if(!e)return;if(e.phase!=="manovra")return this.updateTransfer(t);let i=this.man,n=t.t-e.t0;n<e.lastT-.01&&(e.frames=e.frames.filter(f=>f.t<=n),e.nextRec=n,this.trailUser.n=Math.min(this.trailUser.n,Math.floor(e.frames.length/6))),e.lastT=n;let r=!!(t.cravL||t.cravR);for(e.crav&&!r&&e.marks.push({type:"cravatOpen",t:n}),e.crav=r;e.nextRec<=n;){let f=ca(t,t.input||{});f.t=e.nextRec,e.frames.push(f),e.frames.length%6===0&&this.trailUser.push(t.x,t.y,t.z),e.nextRec+=1/zn}let a=this.score.dur,o=this.xfFrame(ua(i,Math.min(n,a))),c=Ie[i.wing];Object.assign(this.pose,o),this.pose.input={bL:o.bL,bR:o.bR,bar:o.bar,bB:o.bB,aL:o.aL,aR:o.aR},this.pose.wing=c,this.ghost.update(this.pose),this.ghost.root.visible=n<=a;let l=ua(i,Math.min(n+.25,a)),h=(f,x)=>{St(f).style.setProperty("--v",x.toFixed(3))},u=t.input||{};h("g-l",l.bL),h("g-r",l.bR),St("g-a").style.bottom=`calc(${(l.bar*100).toFixed(1)}% - 3px)`,St("g-l").classList.toggle("ok",Math.abs(u.bL-l.bL)<.12),St("g-r").classList.toggle("ok",Math.abs(u.bR-l.bR)<.12),St("g-a").classList.toggle("ok",Math.abs((u.bar||0)-l.bar)<.15);let d=[];for(Math.abs(l.ws)>.3&&d.push(`peso ${l.ws>0?"a destra":"a sinistra"}${Math.abs((u.ws||0)-l.ws)<.35?" \u2713":""}`),l.aL>.3&&d.push("A sinistra gi\xF9"+((u.aL||0)>.3?" \u2713":"")),l.aR>.3&&d.push("A destra gi\xF9"+((u.aR||0)>.3?" \u2713":"")),l.bB>.3&&d.push("B gi\xF9"+((u.bB||0)>.5?" \u2713":"")),l.earsOn!==(t.earsOn?1:0)&&d.push(l.earsOn?"orecchie dentro (O)":"orecchie fuori (O)"),St("sc-todo").textContent=d.join(" \xB7 ");e.sayIdx<i.says.length&&i.says[e.sayIdx].t<=n;){let f=i.says[e.sayIdx++];f.cue&&this.narr.say(f.cue,!1)}let p=i.phases.filter(f=>f.t<=n+1e-6).pop();St("sc-phase").textContent=p?p.label:"",this.score.draw(n,e.frames),this.readout(t),this.trailsFor(this.view),n>a+1.5?this.endTrial("end"):t.agl<120&&this.endTrial("low")}updateTransfer(t){let e=this.trial,i=Math.hypot(t.x-yi.x,t.y-yi.y),n=this.needAlt(),r=Math.round(t.agl),a=i<yi.r,o=a&&t.agl>=n,c=(Math.atan2(yi.x-t.x,yi.y-t.y)/ft+360)%360,l=["N","NE","E","SE","S","SO","O","NO"];St("sc-zone").innerHTML=a?o?`Sopra la zona, <b>${r} m</b> sul mare: quando sei pronto, <b>Inizia</b> (tasto I)`:`Sopra la zona ma basso: <b>${r} m</b>, ne servono ${n}`:`Zona manovre a <b>${(i/1e3).toFixed(1)} km</b> verso ${l[Math.round(c/45)%8]} \xB7 quota sul suolo <b>${r} m</b> (sul mare ne servono ${n})`,St("sc-go").disabled=!o,o&&!e.told.ok&&(e.told.ok=!0,this.narr.say("Sei sopra la zona e hai quota. Guarda sotto e intorno, poi, quando sei pronto, inizia la manovra.",!1)),a&&!o&&!e.told.low&&(e.told.low=!0,this.narr.say(`Sei sopra la zona, ma ti servono ${n} metri. Torna verso il costone a prendere una termica.`,!1)),a||(e.told.ok=!1),St("sc-phase").textContent=e.phase==="libero"?"volo libero":"trasferimento"}endTrial(t){let e=this.trial;if(!e||e.phase!=="manovra")return;let i=this.lesson,n=this.ctx.flight(),r=n.events.filter(m=>m.t>=e.t0-.01),a={lesson:i.id,wing:n.wing.id,frames:e.frames,events:r,marks:e.marks,phases:[],says:[]},o=qh(a,i),c=i.goal(o),l=i.keys||["bL","bR"],h=l.map(()=>({e:0,n:0}));for(let m of e.frames){if(m.t>this.score.dur)break;let v=ua(this.man,m.t);l.forEach((M,_)=>{let b=M==="ears"?m.earsOn:m[M]||0,w=M==="ears"?v.earsOn:v[M]||0;Math.max(Math.abs(b),Math.abs(w))<.06||(h[_].e+=Math.min(1,Math.abs(b-w)/(M==="ws"?2:1)),h[_].n++)})}let u=h.filter(m=>m.n>0),d=u.length?Math.round(100*u.reduce((m,v)=>m+(1-Math.min(1,v.e/v.n/.45)),0)/u.length):0,p=c.every(m=>m.ok),f=t==="low"?"Troppo vicino all'acqua: prova interrotta.":t==="landed"?"Sei arrivato in acqua.":t==="stop"?"Prova interrotta.":"",x=p&&t==="end";St("sr-title").textContent=x?`${i.title}: riuscita`:`${i.title}: da rivedere`,St("sr-title").className=x?"verdict top":"verdict warn",St("sr-list-items").innerHTML=(f?`<div class="ko">${f}</div>`:"")+c.map(m=>`<div class="${m.ok?"ok":"ko"}">${m.ok?"\u2713":"\u2717"} ${m.text}</div>`).join("")+`<div class="${d>75?"ok":"ko"}">Aderenza allo spartito: ${d}%</div><div>${Math.round(n.agl)} m sul mare, ${Math.round(Math.hypot(n.x-yi.x,n.y-yi.y))} m dal centro della zona</div>`,e.phase="libero",e.told={},this.ghostRemove(),this.ctx.coach.school=null,St("sc-todo").textContent="",this.setTransfer(!0);let g=this.inZone(n)&&n.agl>=this.needAlt()&&t!=="landed";St("sr-again").textContent=g?"Riprova da qui":"Riprova dal decollo",St("sr-fly").classList.toggle("hidden",t==="landed"),St("sc-result").classList.remove("hidden"),this.ctx.pauseTrial(!0),this.narr.say(x?"Bene, manovra riuscita.":c.filter(m=>!m.ok).map(m=>m.text).join(". ")||"Prova interrotta.",!1)}retry(){St("sc-result").classList.add("hidden");let t=this.ctx.flight();this.trial&&this.inZone(t)&&t.agl>=this.needAlt()&&t.state==="flying"?(this.ctx.pauseTrial(!1),this.beginManeuver()):this.startTrial()}keepFlying(){St("sc-result").classList.add("hidden"),this.ctx.pauseTrial(!1)}leaveForLanding(){this.ghostRemove(),this.ctx.coach.school=null,this.trial=null,this.narr.cancel(),St("school").classList.add("hidden"),St("school").classList.remove("transfer"),this.active=!1,this.showTrails(!1),this.trailUser.line.visible=!1,this.fov(!1),this.viewOffset(!1),this.boat.visible=!1,document.body.classList.remove("sctrial")}stopTrialFlight(){this.ghostRemove(),this.ctx.coach.school=null,this.trial=null,this.trailUser.line.visible=!1,St("sc-todo").textContent="",St("school").classList.remove("transfer"),document.querySelectorAll(".cbar .ghost").forEach(t=>t.classList.add("hidden")),this.ctx.endTrialFlight(),this.syncButtons()}};var Ny="tappa 3\xBD \xB7 v3.5",Zh={off:0,real:1,severi:1.5},Kh=[1,2,4,8,16,32],Jf={off:0,real:1,forte:1.6},Jh=[80,100,125,150],jf={alta:{stride:1,tex:"4k",shadow:4096,pr:2},media:{stride:1,tex:"2k",shadow:2048,pr:1.5},bassa:{stride:2,tex:"2k",shadow:2048,pr:1}},Ht=s=>document.getElementById(s);function Zl(s,t){Ht("lbarfill").style.width=Math.round(s*100)+"%",t&&(Ht("lmsg").textContent=t)}function Fy(){try{let t=document.createElement("canvas").getContext("webgl2"),e=!!(t&&t.getExtension("EXT_clip_control")),i=t&&t.getExtension("WEBGL_lose_context");return i&&i.loseContext(),e}catch{return!1}}function Uy(s){return new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=e,i.src=s})}function Oy(s){let t=null;try{t=JSON.parse(localStorage.getItem("termiche.day")||"null")}catch{}return new wl({...Zs,tsea:Ks(s),...t||{}})}async function By(){let s=window.matchMedia("(pointer: coarse)").matches,t=localStorage.getItem("termiche.q");jf[t]||(t=s?"media":"alta");let e=jf[t];document.body.classList.toggle("touch",s),Ht("version").textContent=Ny;let i=Ht("view"),n=Fy(),r=new dl({canvas:i,antialias:!0,powerPreference:"high-performance",reversedDepthBuffer:n,logarithmicDepthBuffer:!n});r.setPixelRatio(Math.min(window.devicePixelRatio||1,e.pr)),r.setSize(window.innerWidth,window.innerHeight),r.toneMapping=Gr,r.toneMappingExposure=.62,r.shadowMap.enabled=!0,r.shadowMap.type=Qn,r.shadowMap.autoUpdate=!1;let a=new Kn,o=new ke(62,window.innerWidth/window.innerHeight,.3,26e4),c="data/",l=0,h=()=>Zl(Math.min(.9,++l/8));Zl(.02,"Carico il modello del terreno\u2026");let[u,d,p]=await Promise.all([of(c,h),fetch(c+"sites.json").then(P=>P.json()),fetch(c+"features.json").then(P=>P.json())]);h(),Zl(l/8,"Carico le texture\u2026");let f=u.meta,[x,g,m]=await Promise.all([Th(c+(e.tex==="4k"?f.near.tex4k:f.near.tex2k),r),Th(c+f.far.tex,r),Uy(c+f.near.map)]);h(),h(),Zl(.92,"Costruisco la scena e la giornata\u2026"),await new Promise(P=>setTimeout(P,20));let v={uDetail:{value:lf(r)},uDryness:{value:0},uSnowLine:{value:1800},uWake:{value:null},uWakeBox:{value:new ve(0,0,1,0)}},M=new xl(r,d.origin),_=hf(u,x,v,e.stride,96,M);a.add(_.group);let b=uf(u,g,v,M);a.add(b.mesh);let w=vf(r,u,df(u));a.add(w.mesh);let y=u.near,T=new U((y.x0+y.x1)/2,0,-(y.y0+y.y1)/2),L=new Ml(r,a,{lat:d.origin.lat,lon:d.origin.lon,center:T,shadowRadius:Math.hypot(y.x1-y.x0,y.y1-y.y0)/2+200,shadowSize:e.shadow}),R=new bl(u,p);a.add(R.group);let N=new zl(a),F=d.landings[0],k=[new la(F.x+30,F.y+18,u),...d.takeoffs.map(P=>new la(P.x-14,P.y+12,u))];k.forEach(P=>a.add(P.group)),a.add(If(F.x,F.y,u));let C=new Vl(Ht("labels"),(p.places||[]).filter(P=>y.inside(P.x,P.y,100)),u),z=null,V=null,G=null,Z=P=>{G!==P.id&&(z&&(a.remove(z.root),z.dispose(),a.remove(V.mesh)),z=new js(P),V=new Pl(P),a.add(z.root,V.mesh),G=P.id)},H=new Il(o,i,u),q=new Nl,tt=new Fl,ct=new Ol,It=new Bl,W=new kl(m,u,d,p),D={mode:"menu",paused:!1,date:"",minutes:750,t:0,sunTimer:0,warnTimer:0,shadowTimer:0,fps:60,panelPaused:!1,speed:1},vt=new Rl(u),Et=null,lt=null,et=null,Mt=null,Rt=null,Ut=null,Jt=P=>J=>{let rt=os(as(P,J),d.origin.lat,d.origin.lon),j=rt.elevation*ft,ht=rt.azimuth*ft;return{sun:[Math.sin(ht)*Math.cos(j),Math.cos(ht)*Math.cos(j),Math.sin(j)],elev:rt.elevation}},Vt=()=>{let P=as(D.date,D.minutes);L.setTime(P);let J=$s(D.date),rt=xf(J);v.uDryness.value=rt.dryness,v.uSnowLine.value=rt.snowLine;let j=(60+22*Math.cos(2*Math.PI*(J-20)/365))*1e3*(1.15-.03*Math.max(0,Et.tdAt(D.minutes)-8));L.setVisibility(Math.max(15e3,j)),L.setVeil(Et.veilAt(D.minutes),D.t)&&L.setTime(P);let ht=L.sunDir;lt.setTime(D.minutes,[ht.x,-ht.z,ht.y],L.elevation,J,rt.dryness)},Ee=()=>{let P=Et.diag(D.minutes,L.elevation),J=Et.breeze(D.minutes,$s(D.date)),rt=Tl(P,Et,J.k*J.max*3.6),j=P.cu?`base ${Math.round(P.lcl)} m`:P.zi>150?`plafond ${Math.round(P.zi)} m`:"nessun plafond";Mt.setDaySummary(`<b>${rt.verdict}</b> alle ${Xi(D.minutes)}: ${P.sky}, ${j}, ${rt.term}.`)},fe=()=>{Vt(),lt.prewarm(D.minutes,Jt(D.date),35),Vt(),r.shadowMap.needsUpdate=!0,Ee()},Xe=()=>`sole ${L.elevation.toFixed(0)}\xB0 ${Wi(L.azimuth)}`,_e=P=>{let J=Mt.cfg;if(P==="time"){let rt=D.date!==J.date;D.date=J.date,D.minutes=J.minutes,rt&&Et.set({tsea:Ks($s(J.date))}),Vt(),clearTimeout(D.prewarmT),D.prewarmT=setTimeout(fe,350)}P==="wing"&&Z(Ie[J.wing]),P==="takeoff"&&H.snap(),P==="terrain"&&Ne(),P==="turb"&&(lt.turbScale=Jf[J.turb]??1),P==="incidents"&&(et.incidents=Zh[J.incidents]??1),P==="coach"&&S.setMode(J.coach),P==="fov"&&H.setHFov(J.fov)},pe={sat:"",bld:""},se=()=>Mt&&Mt.setWorldNote([pe.sat,pe.bld].filter(Boolean).join("<br>")),Ne=()=>{if(!(Mt.cfg.terrain==="sat")){M.mix.value=0,Ht("satcredit").classList.add("hidden"),pe.sat="Terreno disegnato dai dati di copertura del suolo.",se();return}if(M.status==="ready"){M.mix.value=1,Ht("satcredit").classList.remove("hidden"),pe.sat="Immagini satellitari attive.",se();return}M.status!=="loading"&&(pe.sat="Scarico le immagini satellitari\u2026",se(),M.load(u,t,(J,rt)=>{pe.sat=`Scarico le immagini satellitari\u2026 ${Math.round(J/rt*100)}%`,se()}).then(J=>{J&&Mt.cfg.terrain==="sat"?(M.mix.value=1,Ht("satcredit").classList.remove("hidden"),pe.sat="Immagini satellitari attive"+(M.failed?` (${M.failed} riquadri mancanti)`:"")+".",r.shadowMap.needsUpdate=!0):J||(M.status="idle",pe.sat="Immagini satellitari non raggiungibili ora: uso il terreno disegnato."),se()}))},ii=()=>{pe.bld="Scarico gli edifici di OpenStreetMap\u2026",se(),Hf(d.origin).then(({list:P,from:J})=>{if(!P.length){pe.bld="Edifici non disponibili ora: paesi come rugosit\xE0 media.",se();return}vt.setBuildings(P);let rt=Vf(P,u,M);a.add(rt),r.shadowMap.needsUpdate=!0,pe.bld=`${P.length.toLocaleString("it-IT")} edifici 3D con le loro scie`+(J==="cache"?" (copia locale).":"."),se()}).catch(()=>{pe.bld="Edifici non disponibili ora.",se()})},ni=P=>{localStorage.setItem("termiche.q",P),Mt.save(),location.reload()},B=(P,J)=>{D.speed=P,ct.setSpeed(P),J||ct.toast(P===1?"velocit\xE0 normale":`tempo \xD7${P}`,"info",900)},Fe=P=>{if(D.mode!=="flight"||Ut.inManeuver())return;let J=Math.max(0,Math.min(Kh.length-1,Kh.indexOf(D.speed)+P));if(P>0&&et.agl<60){ct.toast("Sotto 60 m dal suolo il tempo resta normale","warn",1400);return}B(Kh[J])},re=()=>{if(D.mode!=="flight"&&D.mode!=="landed")return;let P=et.t;et.rewind(10)&&(D.minutes-=(P-et.t)/60,D.mode==="landed"&&(D.mode="flight",tr(),q.enabled=!0,tt.setPaused(!1)),D.paused&&me(!1),B(1,!0),It.reset(),S.reset(),H.snap(),ct.toast("\u27F2 indietro di "+Math.round(P-et.t)+" s","info",1200))},ae=P=>{Ut&&Ut.active&&Ut.exit(!0),D.trial=null,D.trialDone=!1,et.atmo=lt,tt.start(),B(1,!0),D.date=P.date,D.minutes=P.minutes,fe();let J=Ie[P.wing];if(Z(J),et.reset(J,Mt.takeoff,Mt.heading),et.incidents=Zh[Mt.cfg.incidents]??1,et.seed=Date.now()%2147483646+1,S.reset(),S.setMode(Mt.cfg.coach),document.querySelectorAll(".cbar .stallz").forEach(rt=>{rt.style.top=Math.round(J.dyn.bStall*100)+"%"}),It.reset(),H.mode="dietro",H.yawOff=0,H.pitchOff=0,H.snap(),Mt.show(!1),tr(),Qs(!1),W.toggleFull(!1),ct.show(!0),It.show(!0),Ht("help").classList.add("hidden"),W.toggleMini(!0),Ht("touch").classList.toggle("hidden",!s),D.mode="flight",D.paused=!1,D.t=0,tt.setPaused(!1),q.enabled=!0,s){let rt=document.documentElement;rt.requestFullscreen&&!document.fullscreenElement&&rt.requestFullscreen().catch(()=>{}),screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})}ct.toast(`${Mt.takeoff.name} \xB7 ${J.label} \xB7 decollo verso ${Wi(Mt.heading)}`,"info",3e3)},mt=()=>{if(Ut&&Ut.active){Ut.exit();return}D.mode="menu",D.paused=!1,D.trial=null,D.trialDone=!1,et.atmo=lt,W.zone=null,S.reset(),tr(),Qs(!1),W.toggleFull(!1),ct.show(!1),It.show(!1),W.toggleMini(!1),Ht("touch").classList.add("hidden"),tt.setPaused(!0),Mt.show(!0),H.snap(),D.date=Mt.cfg.date,D.minutes=Mt.cfg.minutes,Vt(),Ee()},me=P=>{D.mode==="flight"&&(D.paused=P,Qs(P),tt.setPaused(P))},Nt=()=>{D.mode==="flight"&&!D.paused&&(D.paused=!0,D.panelPaused=!0,tt.setPaused(!0)),Rt.open()};q.on("camera",()=>{D.mode==="flight"&&ct.toast(Dl[H.cycle()],"info",1200)}),q.on("map",()=>{D.mode!=="menu"&&D.mode!=="school"&&!Ut.inManeuver()&&W.toggleFull()}),q.on("minimap",()=>{D.mode!=="menu"&&W.toggleMini()}),q.on("pause",()=>{if(Rt.isOpen()){Rt.close();return}if(W.fullOn){W.toggleFull(!1);return}D.trialDone||D.mode==="flight"&&me(!D.paused)}),q.on("day",()=>{D.mode==="school"||Ut.inManeuver()||(Rt.isOpen()?Rt.close():Nt())}),q.on("restart",()=>{D.trial?Ut.startTrial():D.mode!=="menu"&&D.mode!=="school"&&ae(Mt.cfg)}),q.on("sound",()=>{tt.setEnabled(!tt.enabled),ct.toast(tt.enabled?"vario sonoro acceso":"vario sonoro spento","info",1200)}),q.on("labels",()=>ct.toast(C.toggle()?"nomi dei paesi visibili":"nomi dei paesi nascosti","info",1200));let Dt=P=>{D.minutes=Math.min(1439,Math.max(0,D.minutes+P)),D.mode==="menu"&&(Mt.cfg.minutes=D.minutes,Mt.refreshTime(!1)),Vt(),lt.prewarm(D.minutes,Jt(D.date),12),Vt(),Ee(),ct.toast("ora "+Xi(D.minutes),"info",1e3)};q.on("timeFwd",()=>Dt(15)),q.on("timeBack",()=>Dt(-15)),q.bindBar(Ht("c-left"),"bL","down"),q.bindBar(Ht("c-right"),"bR","down"),q.bindBar(Ht("c-acc"),"bar","up"),q.on("rewind",re),q.on("faster",()=>Fe(1)),q.on("slower",()=>Fe(-1)),q.on("speed1",()=>{D.mode==="flight"&&!Ut.inManeuver()&&B(1)}),q.on("lookReset",()=>H.resetLook()),q.on("fov",()=>{let P=(Jh.indexOf(Mt.cfg.fov)+1)%Jh.length;Mt.cfg.fov=Jh[P<0?1:P],H.setHFov(Mt.cfg.fov),Mt.save(),Ht("m-fov").value=Mt.cfg.fov,Ht("m-fovlbl").textContent=Mt.cfg.fov+"\xB0",ct.toast("campo visivo "+Mt.cfg.fov+"\xB0","info",1e3)}),q.on("help",()=>Ht("help").classList.toggle("hidden")),Ht("help-close").onclick=()=>Ht("help").classList.add("hidden"),q.on("wakes",()=>{let P=A.toggle();ct.toast(P?"zone turbolente a 8 m dal suolo: gialle moderate, rosse forti":"zone turbolente nascoste","info",2200)}),Ht("h-rew").onclick=re,Ht("t-rew").onclick=re,Ht("d-rew").onclick=re,Ht("h-slow").onclick=()=>Fe(-1),Ht("h-fast").onclick=()=>Fe(1),Ht("h-speed").onclick=()=>{D.mode==="flight"&&B(1)},Ht("t-pause").onclick=()=>me(!D.paused),Ht("t-cam").onclick=()=>ct.toast(Dl[H.cycle()],"info",1200),Ht("t-map").onclick=()=>W.toggleFull(),Ht("h-day").onclick=()=>Nt(),Ht("m-day").onclick=()=>Nt(),Ht("map-full").onclick=()=>W.toggleFull(!1),Ht("p-resume").onclick=()=>me(!1),Ht("p-restart").onclick=()=>D.trial?Ut.startTrial():ae(Mt.cfg),Ht("p-menu").onclick=mt,Ht("d-map").onclick=()=>W.toggleFull(!0),Mt=new Wl(d,d.origin,t,_e,ae,ni),D.date=Mt.cfg.date,D.minutes=Mt.cfg.minutes,Et=Oy($s(D.date)),lt=new Ll(u,Et),lt.obstacles=vt,lt.turbScale=Jf[Mt.cfg.turb]??1,et=new ls(u,lt,d,R),et.obstacles=vt;let A=new Cl(lt,v);H.setHFov(Mt.cfg.fov);let S=new ql(Ht("coach"));S.attach(et),et.on("collapse",()=>tt.flap()),et.on("frontal",()=>tt.flap());let X=0;q.on("ears",()=>{D.mode==="flight"&&et.toggleEars()}),q.on("reserve",()=>{if(D.mode!=="flight"||et.reserve)return;let P=performance.now();P-X<2e3?et.throwReserve():(X=P,ct.toast("Premi di nuovo J per lanciare l'emergenza","warn",1200))}),Ht("t-ears").onclick=()=>{D.mode==="flight"&&et.toggleEars()},Ht("t-res").onclick=()=>q.fire("reserve"),et.on("landed",P=>{if(D.trial){if(Ut.inManeuver()){Ut.endTrial("landed");return}Ut.leaveForLanding(),D.trial=null,W.zone=null}D.mode="landed",S.hide(),tt.setPaused(!0),q.enabled=!1,ct.toast(P.verdict,P.grade==="top"?"good":P.grade==="ok"?"info":P.grade==="warn"?"warn":"bad",3500),setTimeout(()=>{D.mode==="landed"&&Ff(et,u,Mt.cfg,()=>ae(Mt.cfg),mt)},1800)});let ut=P=>{ct.show(P),It.show(P),W.toggleMini(P)};Ut=new Yl({scene:a,camera:o,renderer:r,rig:H,terrain:u,sites:d,sky:L,coach:S,vario:tt,input:q,isTouch:s,glider:()=>z,shadow:()=>V,flight:()=>et,ensureWing:P=>Z(P),userFov:()=>Mt.cfg.fov,onOpenList:()=>{Mt.show(!1)},onCloseList:()=>{Mt.show(!0)},onEnter:()=>{D.mode="school",D.paused=!1,D.trial=null,D.trialDone=!1,Mt.show(!1),tr(),Qs(!1),W.toggleFull(!1),ut(!1),Ht("touch").classList.add("hidden"),Ht("labels").classList.add("hidden"),q.enabled=!1,tt.start(),tt.setPaused(!1),B(1,!0),S.reset(),S.hide()},onExit:()=>{D.trial=null,D.trialDone=!1,et.atmo=lt,Ht("labels").classList.remove("hidden"),Z(Ie[Mt.cfg.wing]),mt()},takeoff:()=>({site:Mt.takeoff,heading:Mt.heading}),startTrialFlight:(P,J)=>(D.trial=P,D.trialDone=!1,et.atmo=lt,tt.start(),B(1,!0),D.date=Mt.cfg.date,D.minutes=Mt.cfg.minutes,fe(),Z(J),et.reset(J,Mt.takeoff,Mt.heading),et.incidents=Zh[Mt.cfg.incidents]??1,et.seed=Date.now()%2147483646+1,S.reset(),S.setMode(Mt.cfg.coach),document.querySelectorAll(".cbar .stallz").forEach(rt=>{rt.style.top=Math.round(J.dyn.bStall*100)+"%"}),It.reset(),H.mode="dietro",H.yawOff=0,H.pitchOff=0,H.dist=24,H.snap(),tr(),Qs(!1),W.toggleFull(!1),Ht("touch").classList.toggle("hidden",!s),Ht("labels").classList.remove("hidden"),D.mode="flight",D.paused=!1,D.t=0,q.enabled=!0,tt.setPaused(!1),W.zone=yi,et),setTrialHud:P=>{ct.show(P),It.show(P),W.toggleMini(P),ct.ctrls.classList.remove("hidden"),P||B(1,!0)},endTrialFlight:()=>{D.trial=null,D.trialDone=!1,et.atmo=lt,B(1,!0),q.enabled=!1,ut(!1),ct.ctrls.classList.add("hidden"),Ht("touch").classList.add("hidden"),D.mode="school",D.paused=!1,S.hide()},pauseTrial:P=>{D.trialDone=P,D.paused=P,tt.setPaused(P),q.enabled=!P},setTrialSpeed:P=>{D.speed=P}}),Ht("m-school").onclick=()=>{tt.start(),Ut.openList()},Rt=new Hl(Et,{sites:d,minutes:()=>D.minutes,doy:()=>$s(D.date),sunElev:P=>Jt(D.date)(P).elev,onApply:()=>{lt.refreshDiag(),Vt()},onClose:P=>{try{localStorage.setItem("termiche.day",JSON.stringify(Et.p))}catch{}P&&fe(),Ee(),D.panelPaused&&(D.panelPaused=!1,D.paused=!1,tt.setPaused(!1))}}),Z(Ie[Mt.cfg.wing]),fe(),window.addEventListener("resize",()=>{r.setSize(window.innerWidth,window.innerHeight),o.aspect=window.innerWidth/window.innerHeight,H.setHFov(H.hfov)}),Ne(),ii(),r.shadowMap.needsUpdate=!0;let st=0,dt=performance.now(),xt=0,Q=0,it=0,pt=0,I={u:0,v:0},nt=P=>{let J=Math.max(0,Math.min(.1,(P-dt)/1e3));dt=P,it+=J,pt++,it>1&&(D.fps=pt/it,it=0,pt=0);let rt=q.update(J),j=!(D.mode==="flight"&&D.paused)&&!Rt.isOpen();j&&(D.t+=J),D.speed>1&&(D.mode!=="flight"||et.agl<60)&&(B(1,D.mode!=="flight"),D.mode==="flight"&&ct.toast("Vicino al suolo: velocit\xE0 normale","warn",1500));let ht=J*(D.mode==="flight"?D.speed:1);if(j&&(lt.update(ht),D.shadowTimer-=J,D.shadowTimer<=0&&(D.shadowTimer=1,r.shadowMap.needsUpdate=!0)),D.mode==="flight"&&j&&(Ut.inManeuver()&&D.trial.trialInput&&Object.assign(rt,D.trial.trialInput),et.step(ht,rt),D.trial&&Ut.updateTrial(et),D.minutes+=ht/60,D.sunTimer+=ht,D.sunTimer>10&&(D.sunTimer=0,Vt()),D.warnTimer-=J,D.warnTimer<0&&et.state==="flying"&&!Ut.inManeuver()&&(D.warnTimer=.5,R.nearestDistance(et.x,et.y,et.z+4)<70?(ct.toast("Attenzione: cavi elettrici vicini!","bad",1400),D.warnTimer=2.5):et.inCloud>.3?(ct.toast("Sei dentro la nube: esci subito","bad",1500),D.warnTimer=2.5):et.air.suck>.5&&lt.diag.cu&&et.z>lt.diag.lcl-250?(ct.toast("Risucchio sotto la base: allontanati dalla nube","warn",1500),D.warnTimer=4):et.air.turb>1.1&&et.agl<70&&et.air.wakeKind?(ct.toast(et.air.wakeKind===2?"Scia turbolenta sottovento agli edifici: vela in pressione, niente virate strette":"Aria turbolenta sottovento agli alberi: tieni la vela","warn",1800),D.warnTimer=5):(et.air.rotor||0)>.9&&(ct.toast("Rotore di sottovento: allontanati dalla cresta","warn",1800),D.warnTimer=6))),D.mode==="menu"){let bt=Mt.takeoff;if(H.preview({x:bt.x,y:bt.y,z:bt.h},D.t,J),z){z.setPov(!1),z.root.visible=!0;let Ot=Mt.heading*ft,gt={x:bt.x+Math.sin(Ot)*60,y:bt.y+Math.cos(Ot)*60,z:bt.h+25,psi:Ot,phi:.25*Math.sin(D.t*.4),pitch:0,input:{bL:0,bR:0,bar:0}};z.update(gt),V.update(gt,u,L.sunDir)}}else D.mode==="school"?Ut.updateDemo(J):(z.update(et),V.update(et,u,L.sunDir),D.mode==="landed"?H.orbitLanded(et,D.t,J,z):(H.applyLook(q.look,J),Ut.trialCamera(et,z,J)||H.follow(et,z,J)));D.mode==="flight"&&ct.controls(et.input||rt),A.update(D.mode==="menu"||D.mode==="school"?Mt.takeoff.x:et.x,D.mode==="menu"||D.mode==="school"?Mt.takeoff.y:et.y),L.update(J,o),w.uniforms.uTime.value+=J,N.update(lt.field.clouds,o,L,a);let At=o.position,at=lt.cloudDensity(At.x,-At.z,At.y);Ht("cloudfog").style.opacity=D.mode==="school"||Ut.inManeuver()?"0":String(Math.min(.97,at*1.2));for(let bt of k)bt.update(J,lt.surfaceWind(bt.x,bt.y));if(C.update(o,window.innerWidth,window.innerHeight),D.mode==="flight"||D.mode==="landed"){if(xt-=J,Q-=J,xt<=0&&et.state!=="idle"){xt=.1,ct.update(et,et.navInfo(),D.minutes,Xe(),`${Dl[H.mode]} \xB7 ${Math.round(D.fps)} fps`),lt.windAt(et.x,et.y,et.z,I),It.update(et,I,lt.surfaceWind(F.x,F.y),lt.diag,et.navInfo(),et.t),tt.setRate(et.state==="flying"?et.vario:0),tt.setFlight(et.state==="flying"?et.V:0,et.wing.vtrim,et.mode),st-=.1,st<=0&&(st=.25,S.update(et,et.air));let bt=Ht("h-wing"),Ot=et.mode,gt={prestallo:["vela lenta","warn"],orecchie:["orecchie","info"],spirale:[`spirale ${et.n.toFixed(1)} g`,"bad"],chiusura:[`chiusura ${et.kL>et.kR?"sx":"dx"} ${Math.round(Math.max(et.kL,et.kR)*100)}%`,"bad"],cravatta:[`cravatta ${et.cravL?"sx":"dx"}`,"bad"],frontale:["frontale","bad"],stallo:["stallo","bad"],paracadutale:["stallo paracadutale","bad"],vite:[`vite ${et.spin<0?"sx":"dx"}`,"bad"],emergenza:[et.reserve===2?"emergenza aperta":"emergenza\u2026","bad"]}[Ot];gt?(bt.textContent=gt[0],bt.className="wingchip on "+gt[1]):et.n>1.6?(bt.textContent=et.n.toFixed(1)+" g",bt.className="wingchip on warn"):bt.className="wingchip"}if(Q<=0){Q=.25,lt.windAt(et.x,et.y,et.z,I);let bt=Math.hypot(I.u,I.v)*3.6,Ot={from:(Math.atan2(-I.u,-I.v)/ft+360)%360,kmh:bt};W.drawMini(et,Ot,lt.field.clouds),W.drawFull(et,Ot,lt.field.clouds)}}r.render(a,o),(D.mode==="school"||Ut.inManeuver())&&Ut.renderPips(r,a),requestAnimationFrame(nt)};Ht("loading").classList.add("hidden"),Mt.show(!0),requestAnimationFrame(nt),"serviceWorker"in navigator&&location.protocol==="https:"&&location.hostname.endsWith("github.io")&&navigator.serviceWorker.register("sw.js").catch(()=>{}),window.__sim={renderer:r,scene:a,camera:o,terrain:u,sky:L,rig:H,st:D,menu:Mt,startFlight:ae,applyTime:Vt,input:q,prewarm:fe,sat:M,obstacles:vt,wakes:A,rewind:re,setSpeed:B,school:Ut,get flight(){return et},get atmo(){return lt},get day(){return Et},get dayPanel(){return Rt}}}By().catch(s=>{console.error(s),Ht("lmsg").textContent="Errore: "+s.message});
