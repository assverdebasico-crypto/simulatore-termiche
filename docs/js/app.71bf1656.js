var Du=0,Rc=1,Nu=2;var Jn=1,Fu=2,Us=3,Pn=0,ti=1,ci=2,jn=0,Os=1,Cc=2,Lc=3,Pc=4,Uu=5;var Qn=100,Ou=101,Bu=102,ku=103,zu=104,Hu=200,Vu=201,Gu=202,Wu=203,Ic=204,Dc=205,Xu=206,qu=207,$u=208,Yu=209,Zu=210,Ku=211,Ju=212,ju=213,Qu=214,za=0,Ha=1,Va=2,Ts=3,Ga=4,Wa=5,Xa=6,qa=7,Nc=0,td=1,ed=2,Zi=0,Fc=1,Uc=2,Oc=3,kr=4,Bc=5,kc=6,zc=7;var Hc=300,ts=301,Bs=302,yo=303,_o=304,Sn=1e3,fi=1001,$a=1002,Ye=1003,id=1004;var zr=1005;var ge=1006,Mo=1007;var Ze=1008;var Oe=1009,Vc=1010,Gc=1011,ks=1012,bo=1013,ki=1014,Ri=1015,zi=1016,So=1017,wo=1018,es=1020,Wc=35902,Xc=35899,qc=1021,$c=1022,ke=1023,an=1026,fn=1027,In=1028,To=1029,Dn=1030,Eo=1031;var Ao=1033,Hr=33776,Vr=33777,Gr=33778,Wr=33779,Ro=35840,Co=35841,Lo=35842,Po=35843,Io=36196,Do=37492,No=37496,Fo=37488,Uo=37489,Xr=37490,Oo=37491,Bo=37808,ko=37809,zo=37810,Ho=37811,Vo=37812,Go=37813,Wo=37814,Xo=37815,qo=37816,$o=37817,Yo=37818,Zo=37819,Ko=37820,Jo=37821,jo=36492,Qo=36494,tl=36495,el=36283,il=36284,qr=36285,nl=36286;var ur=2300,Ya=2301,Oa=2302,vc=2303,yc=2400,_c=2401,Mc=2402;var nd=3200;var sl=0,sd=1,pn="",je="srgb",dr="srgb-linear",fr="linear",he="srgb";var Ba=7680;var rd=519,ad=512,od=513,ld=514,Yc=515,cd=516,hd=517,Zc=518,Kc=519,ud=35044,rl=35048;var Jc="300 es",Ti=2e3,Es=2001;function ep(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ip(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function As(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function dd(){let s=As("canvas");return s.style.display="block",s}var tu={},Rs=null;function jc(...s){let t="THREE."+s.shift();Rs?Rs("log",t,...s):console.log(t,...s)}function fd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ot(...s){s=fd(s);let t="THREE."+s.shift();if(Rs)Rs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Gt(...s){s=fd(s);let t="THREE."+s.shift();if(Rs)Rs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function hr(...s){let t=s.join(" ");t in tu||(tu[t]=!0,Ot(...s))}function pd(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var md={[za]:za,[Va]:Xa,[Ga]:Ga,[Ts]:Wa,[Ha]:Ha,[Xa]:Va,[qa]:qa,[Wa]:Ts},qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zl=Math.PI/180,Za=180/Math.PI;function $r(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ri[s&255]+ri[s>>8&255]+ri[s>>16&255]+ri[s>>24&255]+"-"+ri[t&255]+ri[t>>8&255]+"-"+ri[t>>16&15|64]+ri[t>>24&255]+"-"+ri[e&63|128]+ri[e>>8&255]+"-"+ri[e>>16&255]+ri[e>>24&255]+ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]).toLowerCase()}function ie(s,t,e){return Math.max(t,Math.min(e,s))}function np(s,t){return(s%t+t)%t}function Kl(s,t,e){return(1-e)*s+e*t}function gd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Qc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sp(s,t){if(t.constructor===Float32Array)return s;let e=Qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function rp(s,t){if(t.constructor===Float32Array)return s;let e=Qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var sh=class sh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sh.prototype.isVector2=!0;var $t=sh,mi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],p=r[a+1],f=r[a+2],x=r[a+3];if(u!==x||c!==d||l!==p||h!==f){let g=c*d+l*p+h*f+u*x;g<0&&(d=-d,p=-p,f=-f,x=-x,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),M=Math.sin(v);m=Math.sin(m*v)/M,o=Math.sin(o*v)/M,c=c*m+d*o,l=l*m+p*o,h=h*m+f*o,u=u*m+x*o}else{c=c*m+d*o,l=l*m+p*o,h=h*m+f*o,u=u*m+x*o;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=r[a],d=r[a+1],p=r[a+2],f=r[a+3];return t[e]=o*f+h*u+c*p-l*d,t[e+1]=c*f+h*d+l*u-o*p,t[e+2]=l*f+h*p+o*d-c*u,t[e+3]=h*f-o*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),u=o(r/2),d=c(i/2),p=c(n/2),f=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u+d*p*f;break;case"YZX":this._x=d*h*u+l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u-d*p*f;break;case"XZY":this._x=d*h*u-l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u+d*p*f;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-l)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+n*l-r*c,this._y=n*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rh=class rh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=n+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=n*c-r*o,this.y=r*a-i*c,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Jl.copy(this).projectOnVector(t),this.sub(Jl)}reflect(t){return this.sub(Jl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rh.prototype.isVector3=!0;var U=rh,Jl=new U,eu=new mi,ah=class ah{constructor(t,e,i,n,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l)}set(t,e,i,n,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],f=i[8],x=n[0],g=n[3],m=n[6],v=n[1],M=n[4],_=n[7],b=n[2],w=n[5],y=n[8];return r[0]=a*x+o*v+c*b,r[3]=a*g+o*M+c*w,r[6]=a*m+o*_+c*y,r[1]=l*x+h*v+u*b,r[4]=l*g+h*M+u*w,r[7]=l*m+h*_+u*y,r[2]=d*x+p*v+f*b,r[5]=d*g+p*M+f*w,r[8]=d*m+p*_+f*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+n*r*l-n*a*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,f=e*u+i*d+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=u*x,t[1]=(n*l-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=d*x,t[4]=(h*e-n*c)*x,t[5]=(n*r-o*e)*x,t[6]=p*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-n*l,n*c,-n*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return hr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jl.makeScale(t,e)),this}rotate(t){return hr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jl.makeRotation(-t)),this}translate(t,e){return hr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ah.prototype.isMatrix3=!0;var Wt=ah,jl=new Wt,iu=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nu=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ap(){let s={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===he&&(n.r=rn(n.r),n.g=rn(n.g),n.b=rn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===he&&(n.r=ws(n.r),n.g=ws(n.g),n.b=ws(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===pn?fr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[dr]:{primaries:t,whitePoint:i,transfer:fr,toXYZ:iu,fromXYZ:nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:i,transfer:he,toXYZ:iu,fromXYZ:nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),s}var te=ap();function rn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ws(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var cs,Ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{cs===void 0&&(cs=As("canvas")),cs.width=t.width,cs.height=t.height;let n=cs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=cs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=As("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=rn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(rn(e[i]/255)*255):e[i]=rn(e[i]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},op=0,Cs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=$r(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Ql(n[a].image)):r.push(Ql(n[a]))}else r=Ql(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ql(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ka.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var lp=0,tc=new U,oi=class s extends qi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=fi,n=fi,r=ge,a=Ze,o=ke,c=Oe,l=s.DEFAULT_ANISOTROPY,h=pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=$r(),this.name="",this.source=new Cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tc).x}get height(){return this.source.getSize(tc).y}get depth(){return this.source.getSize(tc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sn:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case $a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sn:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case $a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};oi.DEFAULT_IMAGE=null;oi.DEFAULT_MAPPING=Hc;oi.DEFAULT_ANISOTROPY=1;var oh=class oh{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],f=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(f-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(f+g)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,_=(p+1)/2,b=(m+1)/2,w=(h+d)/4,y=(u+x)/4,T=(f+g)/4;return M>_&&M>b?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=w/i,r=y/i):_>b?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=w/n,r=T/n):b<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(b),i=y/r,n=T/r),this.set(i,n,r,e),this}let v=Math.sqrt((g-f)*(g-f)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-f)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};oh.prototype.isVector4=!0;var xe=oh,Ja=class extends qi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new oi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Cs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends Ja{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},pr=class extends oi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ja=class extends oi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var vo=class vo{constructor(t,e,i,n,r,a,o,c,l,h,u,d,p,f,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l,h,u,d,p,f,x,g)}set(t,e,i,n,r,a,o,c,l,h,u,d,p,f,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=f,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vo().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),a=1/hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,f=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+f*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=f+p*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,f=l*h,x=l*u;e[0]=d+x*o,e[4]=f*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-f,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,f=l*h,x=l*u;e[0]=d-x*o,e[4]=-a*u,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,p=a*u,f=o*h,x=o*u;e[0]=c*h,e[4]=f*l-p,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=p*l-f,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,p=a*l,f=o*c,x=o*l;e[0]=c*h,e[4]=x-d*u,e[8]=f*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+f,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*c,p=a*l,f=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=a*h,e[9]=p*u-f,e[2]=f*u-p,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cp,t,hp)}lookAt(t,e,i){let n=this.elements;return xi.subVectors(t,e),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),xn.crossVectors(i,xi),xn.lengthSq()===0&&(Math.abs(i.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),xn.crossVectors(i,xi)),xn.normalize(),da.crossVectors(xi,xn),n[0]=xn.x,n[4]=da.x,n[8]=xi.x,n[1]=xn.y,n[5]=da.y,n[9]=xi.y,n[2]=xn.z,n[6]=da.z,n[10]=xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],f=i[2],x=i[6],g=i[10],m=i[14],v=i[3],M=i[7],_=i[11],b=i[15],w=n[0],y=n[4],T=n[8],L=n[12],R=n[1],N=n[5],F=n[9],k=n[13],C=n[2],z=n[6],V=n[10],G=n[14],Z=n[3],H=n[7],q=n[11],et=n[15];return r[0]=a*w+o*R+c*C+l*Z,r[4]=a*y+o*N+c*z+l*H,r[8]=a*T+o*F+c*V+l*q,r[12]=a*L+o*k+c*G+l*et,r[1]=h*w+u*R+d*C+p*Z,r[5]=h*y+u*N+d*z+p*H,r[9]=h*T+u*F+d*V+p*q,r[13]=h*L+u*k+d*G+p*et,r[2]=f*w+x*R+g*C+m*Z,r[6]=f*y+x*N+g*z+m*H,r[10]=f*T+x*F+g*V+m*q,r[14]=f*L+x*k+g*G+m*et,r[3]=v*w+M*R+_*C+b*Z,r[7]=v*y+M*N+_*z+b*H,r[11]=v*T+M*F+_*V+b*q,r[15]=v*L+M*k+_*G+b*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],f=t[3],x=t[7],g=t[11],m=t[15],v=c*p-l*d,M=o*p-l*u,_=o*d-c*u,b=a*p-l*h,w=a*d-c*h,y=a*u-o*h;return e*(x*v-g*M+m*_)-i*(f*v-g*b+m*w)+n*(f*M-x*b+m*y)-r*(f*_-x*w+g*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+n*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],f=t[12],x=t[13],g=t[14],m=t[15],v=e*o-i*a,M=e*c-n*a,_=e*l-r*a,b=i*c-n*o,w=i*l-r*o,y=n*l-r*c,T=h*x-u*f,L=h*g-d*f,R=h*m-p*f,N=u*g-d*x,F=u*m-p*x,k=d*m-p*g,C=v*k-M*F+_*N+b*R-w*L+y*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/C;return t[0]=(o*k-c*F+l*N)*z,t[1]=(n*F-i*k-r*N)*z,t[2]=(x*y-g*w+m*b)*z,t[3]=(d*w-u*y-p*b)*z,t[4]=(c*R-a*k-l*L)*z,t[5]=(e*k-n*R+r*L)*z,t[6]=(g*_-f*y-m*M)*z,t[7]=(h*y-d*_+p*M)*z,t[8]=(a*F-o*R+l*T)*z,t[9]=(i*R-e*F-r*T)*z,t[10]=(f*w-x*_+m*v)*z,t[11]=(u*_-h*w-p*v)*z,t[12]=(o*L-a*N-c*T)*z,t[13]=(e*N-i*L+n*T)*z,t[14]=(x*M-f*b-g*v)*z,t[15]=(h*b-u*M+d*v)*z,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,f=r*u,x=a*h,g=a*u,m=o*u,v=c*l,M=c*h,_=c*u,b=i.x,w=i.y,y=i.z;return n[0]=(1-(x+m))*b,n[1]=(p+_)*b,n[2]=(f-M)*b,n[3]=0,n[4]=(p-_)*w,n[5]=(1-(d+m))*w,n[6]=(g+v)*w,n[7]=0,n[8]=(f+M)*y,n[9]=(g-v)*y,n[10]=(1-(d+x))*y,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=hs.set(n[0],n[1],n[2]).length(),o=hs.set(n[4],n[5],n[6]).length(),c=hs.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Fi.copy(this);let l=1/a,h=1/o,u=1/c;return Fi.elements[0]*=l,Fi.elements[1]*=l,Fi.elements[2]*=l,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=u,Fi.elements[9]*=u,Fi.elements[10]*=u,e.setFromRotationMatrix(Fi),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,n,r,a,o=Ti,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),p=(i+n)/(i-n),f,x;if(c)f=r/(a-r),x=a*r/(a-r);else if(o===Ti)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Es)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Ti,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),p=-(i+n)/(i-n),f,x;if(c)f=1/(a-r),x=a/(a-r);else if(o===Ti)f=-2/(a-r),x=-(a+r)/(a-r);else if(o===Es)f=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};vo.prototype.isMatrix4=!0;var ue=vo,hs=new U,Fi=new ue,cp=new U(0,0,0),hp=new U(1,1,1),xn=new U,da=new U,xi=new U,su=new ue,ru=new mi,on=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(su,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ru.setFromEuler(this),this.setFromQuaternion(ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},up=0,au=new U,us=new mi,Qi=new ue,fa=new U,ir=new U,dp=new U,fp=new mi,ou=new U(1,0,0),lu=new U(0,1,0),cu=new U(0,0,1),hu={type:"added"},pp={type:"removed"},ds={type:"childadded",child:null},ec={type:"childremoved",child:null},Qe=class s extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=$r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new on,i=new mi,n=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ue},normalMatrix:{value:new Wt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis(ou,t)}rotateY(t){return this.rotateOnAxis(lu,t)}rotateZ(t){return this.rotateOnAxis(cu,t)}translateOnAxis(t,e){return au.copy(t).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ou,t)}translateY(t){return this.translateOnAxis(lu,t)}translateZ(t){return this.translateOnAxis(cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fa.copy(t):fa.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(ir,fa,this.up):Qi.lookAt(fa,ir,this.up),this.quaternion.setFromRotationMatrix(Qi),n&&(Qi.extractRotation(n.matrixWorld),us.setFromRotationMatrix(Qi),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hu),ds.child=t,this.dispatchEvent(ds),ds.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pp),ec.child=t,this.dispatchEvent(ec),ec.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hu),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,dp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,fp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Qe.DEFAULT_UP=new U(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Re=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},mp={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;l.inputState.pinching&&d>p+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mp)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vn={h:0,s:0,l:0},pa={h:0,s:0,l:0};function ic(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=te.workingColorSpace){if(t=np(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ic(a,r,t+1/3),this.g=ic(a,r,t),this.b=ic(a,r,t-1/3)}return te.colorSpaceToWorking(this,n),this}setStyle(t,e=je){function i(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let i=xd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rn(t.r),this.g=rn(t.g),this.b=rn(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return te.workingToColorSpace(ai.copy(this),t),Math.round(ie(ai.r*255,0,255))*65536+Math.round(ie(ai.g*255,0,255))*256+Math.round(ie(ai.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(ai.copy(this),e);let i=ai.r,n=ai.g,r=ai.b,a=Math.max(i,n,r),o=Math.min(i,n,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(n-r)/u+(n<r?6:0);break;case n:c=(r-i)/u+2;break;case r:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(ai.copy(this),e),t.r=ai.r,t.g=ai.g,t.b=ai.b,t}getStyle(t=je){te.workingToColorSpace(ai.copy(this),t);let e=ai.r,i=ai.g,n=ai.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(vn),this.setHSL(vn.h+t,vn.s+e,vn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(vn),t.getHSL(pa);let i=Kl(vn.h,pa.h,e),n=Kl(vn.s,pa.s,e),r=Kl(vn.l,pa.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new Bt;Bt.NAMES=xd;var gr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Yn=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ui=new U,tn=new U,nc=new U,en=new U,fs=new U,ps=new U,uu=new U,sc=new U,rc=new U,ac=new U,oc=new xe,lc=new xe,cc=new xe,bn=class s{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ui.subVectors(t,e),n.cross(Ui);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ui.subVectors(n,e),tn.subVectors(i,e),nc.subVectors(t,e);let a=Ui.dot(Ui),o=Ui.dot(tn),c=Ui.dot(nc),l=tn.dot(tn),h=tn.dot(nc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,f=(a*h-o*c)*d;return r.set(1-p-f,f,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,en)===null?!1:en.x>=0&&en.y>=0&&en.x+en.y<=1}static getInterpolation(t,e,i,n,r,a,o,c){return this.getBarycoord(t,e,i,n,en)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,en.x),c.addScaledVector(a,en.y),c.addScaledVector(o,en.z),c)}static getInterpolatedAttribute(t,e,i,n,r,a){return oc.setScalar(0),lc.setScalar(0),cc.setScalar(0),oc.fromBufferAttribute(t,e),lc.fromBufferAttribute(t,i),cc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(oc,r.x),a.addScaledVector(lc,r.y),a.addScaledVector(cc,r.z),a}static isFrontFacing(t,e,i,n){return Ui.subVectors(i,e),tn.subVectors(t,e),Ui.cross(tn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),tn.subVectors(this.a,this.b),Ui.cross(tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;fs.subVectors(n,i),ps.subVectors(r,i),sc.subVectors(t,i);let c=fs.dot(sc),l=ps.dot(sc);if(c<=0&&l<=0)return e.copy(i);rc.subVectors(t,n);let h=fs.dot(rc),u=ps.dot(rc);if(h>=0&&u<=h)return e.copy(n);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(fs,a);ac.subVectors(t,r);let p=fs.dot(ac),f=ps.dot(ac);if(f>=0&&p<=f)return e.copy(r);let x=p*l-c*f;if(x<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(i).addScaledVector(ps,o);let g=h*f-p*u;if(g<=0&&u-h>=0&&p-f>=0)return uu.subVectors(r,n),o=(u-h)/(u-h+(p-f)),e.copy(n).addScaledVector(uu,o);let m=1/(g+x+d);return a=x*m,o=d*m,e.copy(i).addScaledVector(fs,a).addScaledVector(ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$i=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Oi):Oi.fromBufferAttribute(r,a),Oi.applyMatrix4(t.matrixWorld),this.expandByPoint(Oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ma.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ma.copy(i.boundingBox)),ma.applyMatrix4(t.matrixWorld),this.union(ma)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Oi),Oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),ga.subVectors(this.max,nr),ms.subVectors(t.a,nr),gs.subVectors(t.b,nr),xs.subVectors(t.c,nr),yn.subVectors(gs,ms),_n.subVectors(xs,gs),Wn.subVectors(ms,xs);let e=[0,-yn.z,yn.y,0,-_n.z,_n.y,0,-Wn.z,Wn.y,yn.z,0,-yn.x,_n.z,0,-_n.x,Wn.z,0,-Wn.x,-yn.y,yn.x,0,-_n.y,_n.x,0,-Wn.y,Wn.x,0];return!hc(e,ms,gs,xs,ga)||(e=[1,0,0,0,1,0,0,0,1],!hc(e,ms,gs,xs,ga))?!1:(xa.crossVectors(yn,_n),e=[xa.x,xa.y,xa.z],hc(e,ms,gs,xs,ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},nn=[new U,new U,new U,new U,new U,new U,new U,new U],Oi=new U,ma=new $i,ms=new U,gs=new U,xs=new U,yn=new U,_n=new U,Wn=new U,nr=new U,ga=new U,xa=new U,Xn=new U;function hc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Xn.fromArray(s,r);let o=n.x*Math.abs(Xn.x)+n.y*Math.abs(Xn.y)+n.z*Math.abs(Xn.z),c=t.dot(Xn),l=e.dot(Xn),h=i.dot(Xn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ue=new U,va=new $t,gp=0,me=class extends qi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ud,this.updateRanges=[],this.gpuType=Ri,this.version=0,this._normalizationScale=t!==void 0?Qc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)va.fromBufferAttribute(this,e),va.applyMatrix3(t),this.setXY(e,va.x,va.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rp(t,this.array)}};var xr=class extends me{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var vr=class extends me{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Yt=class extends me{constructor(t,e,i){super(new Float32Array(t),e,i)}},xp=new $i,sr=new U,uc=new U,ln=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):xp.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);let e=sr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(sr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(uc)),this.expandByPoint(sr.copy(t.center).sub(uc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vp=0,wi=new ue,dc=new Qe,vs=new U,vi=new $i,rr=new $i,$e=new U,ce=class s extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=$r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ep(t)?vr:xr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Wt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wi.makeRotationFromQuaternion(t),this.applyMatrix4(wi),this}rotateX(t){return wi.makeRotationX(t),this.applyMatrix4(wi),this}rotateY(t){return wi.makeRotationY(t),this.applyMatrix4(wi),this}rotateZ(t){return wi.makeRotationZ(t),this.applyMatrix4(wi),this}translate(t,e,i){return wi.makeTranslation(t,e,i),this.applyMatrix4(wi),this}scale(t,e,i){return wi.makeScale(t,e,i),this.applyMatrix4(wi),this}lookAt(t){return dc.lookAt(t),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];vi.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];rr.setFromBufferAttribute(o),this.morphTargetsRelative?($e.addVectors(vi.min,rr.min),vi.expandByPoint($e),$e.addVectors(vi.max,rr.max),vi.expandByPoint($e)):(vi.expandByPoint(rr.min),vi.expandByPoint(rr.max))}vi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)$e.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared($e));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)$e.fromBufferAttribute(o,l),c&&(vs.fromBufferAttribute(t,l),$e.add(vs)),n=Math.max(n,i.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new me(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new U,c[L]=new U;let h=new U,u=new U,d=new U,p=new $t,f=new $t,x=new $t,g=new U,m=new U;function v(L,R,N){l[L]=l[R]=l[N]=1,h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,N),p.fromBufferAttribute(r,L),f.fromBufferAttribute(r,R),x.fromBufferAttribute(r,N),u.sub(h),d.sub(h),f.sub(p),x.sub(p);let F=1/(f.x*x.y-x.x*f.y);isFinite(F)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(F),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-x.x).multiplyScalar(F),o[L].add(g),o[R].add(g),o[N].add(g),c[L].add(m),c[R].add(m),c[N].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,R=M.length;L<R;++L){let N=M[L],F=N.start,k=N.count;for(let C=F,z=F+k;C<z;C+=3)v(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let _=new U,b=new U,w=new U,y=new U;function T(L){w.fromBufferAttribute(n,L),y.copy(w);let R=o[L];_.copy(R),_.sub(w.multiplyScalar(w.dot(R))).normalize(),b.crossVectors(y,R);let F=b.dot(c[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,F)}for(let L=0,R=i.count;L<R;++L)l[L]&&T(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);n.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,f),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,f=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let m=0;m<h;m++)d[f++]=l[p++]}return new me(d,h,u)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let c=n[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,i);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(n[c]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var fc=new U,yp=new U,_p=new Wt,Bi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=fc.subVectors(i,e).cross(yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(fc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||_p.getNormalMatrix(t),n=this.coplanarPoint(fc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Mp=0,cn=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=$r(),this.name="",this.type="Material",this.blending=Os,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=Dc,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ba,this.stencilZFail=Ba,this.stencilZPass=Ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Bi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new $t().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var sn=new U,pc=new U,ya=new U,_a=new U,yr=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(sn.copy(this.origin).addScaledVector(this.direction,e),sn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){pc.copy(t).add(e).multiplyScalar(.5),ya.copy(e).sub(t).normalize(),_a.copy(this.origin).sub(pc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ya),o=_a.dot(this.direction),c=-_a.dot(ya),l=_a.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*c-o,d=a*o-c,f=r*h,u>=0)if(d>=-f)if(d<=f){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-f?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=f?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(pc).addScaledVector(ya,d),p}intersectSphere(t,e){if(t.radius<0)return null;sn.subVectors(t.center,this.origin);let i=sn.dot(this.direction),n=sn.dot(sn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,n=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,n=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,sn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,f=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=i.x-a.x,v=i.y-a.y,M=i.z-a.z,_=Math.abs(c),b=Math.abs(l),w=Math.abs(h),y,T,L,R,N,F,k,C,z,V,G,Z;if(_>=b&&_>=w?(L=c,F=u,z=f,Z=m,c>=0?(y=l,T=h,R=d,N=p,k=x,C=g,V=v,G=M):(y=h,T=l,R=p,N=d,k=g,C=x,V=M,G=v)):b>=w?(L=l,F=d,z=x,Z=v,l>=0?(y=h,T=c,R=p,N=u,k=g,C=f,V=M,G=m):(y=c,T=h,R=u,N=p,k=f,C=g,V=m,G=M)):(L=h,F=p,z=g,Z=M,h>=0?(y=c,T=l,R=u,N=d,k=f,C=x,V=m,G=v):(y=l,T=c,R=d,N=u,k=x,C=f,V=v,G=m)),L===0)return null;let H=y/L,q=T/L,et=1/L,lt=R-H*F,It=N-q*F,W=k-H*z,P=C-q*z,vt=V-H*Z,Tt=G-q*Z,ct=vt*P-Tt*W,tt=lt*Tt-It*vt,St=W*It-P*lt;if(n){if(ct<0||tt<0||St<0)return null}else if((ct<0||tt<0||St<0)&&(ct>0||tt>0||St>0))return null;let At=ct+tt+St;if(At===0)return null;let kt=et*(ct*F+tt*z+St*Z);return(At>0?kt<0:kt>0)?null:this.at(kt/At,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends cn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},du=new ue,qn=new yr,Ma=new ln,fu=new U,ba=new U,Sa=new U,wa=new U,mc=new U,Ta=new U,pu=new U,Ea=new U,qt=class extends Qe{constructor(t=new ce,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){Ta.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(mc.fromBufferAttribute(u,t),a?Ta.addScaledVector(mc,h):Ta.addScaledVector(mc.sub(e),h))}e.add(Ta)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ma.copy(i.boundingSphere),Ma.applyMatrix4(r),qn.copy(t.ray).recast(t.near),!(Ma.containsPoint(qn.origin)===!1&&(qn.intersectSphere(Ma,fu)===null||qn.origin.distanceToSquared(fu)>(t.far-t.near)**2))&&(du.copy(r).invert(),qn.copy(t.ray).applyMatrix4(du),!(i.boundingBox!==null&&qn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,qn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let g=d[f],m=a[g.materialIndex],v=Math.max(g.start,p.start),M=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let _=v,b=M;_<b;_+=3){let w=o.getX(_),y=o.getX(_+1),T=o.getX(_+2);n=Aa(this,m,t,i,l,h,u,w,y,T),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let f=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=f,m=x;g<m;g+=3){let v=o.getX(g),M=o.getX(g+1),_=o.getX(g+2);n=Aa(this,a,t,i,l,h,u,v,M,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let g=d[f],m=a[g.materialIndex],v=Math.max(g.start,p.start),M=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let _=v,b=M;_<b;_+=3){let w=_,y=_+1,T=_+2;n=Aa(this,m,t,i,l,h,u,w,y,T),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let f=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=f,m=x;g<m;g+=3){let v=g,M=g+1,_=g+2;n=Aa(this,a,t,i,l,h,u,v,M,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function bp(s,t,e,i,n,r,a,o){let c;if(t.side===ti?c=i.intersectTriangle(a,r,n,!0,o):c=i.intersectTriangle(n,r,a,t.side===Pn,o),c===null)return null;Ea.copy(o),Ea.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Ea);return l<e.near||l>e.far?null:{distance:l,point:Ea.clone(),object:s}}function Aa(s,t,e,i,n,r,a,o,c,l){s.getVertexPosition(o,ba),s.getVertexPosition(c,Sa),s.getVertexPosition(l,wa);let h=bp(s,t,e,i,ba,Sa,wa,pu);if(h){let u=new U;bn.getBarycoord(pu,ba,Sa,wa,u),n&&(h.uv=bn.getInterpolatedAttribute(n,o,c,l,u,new $t)),r&&(h.uv1=bn.getInterpolatedAttribute(r,o,c,l,u,new $t)),a&&(h.normal=bn.getInterpolatedAttribute(a,o,c,l,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new U,materialIndex:0};bn.getNormal(ba,Sa,wa,d.normal),h.face=d,h.barycoord=u}return h}var li=class extends oi{constructor(t=null,e=1,i=1,n,r,a,o,c,l=Ye,h=Ye,u,d){super(null,a,o,c,l,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class extends me{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ys=new ue,mu=new ue,Ra=[],gu=new $i,Sp=new ue,ar=new qt,or=new ln,_r=class extends qt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Tn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Sp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ys),gu.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(gu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ln),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ys),or.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(i),t.ray.intersectsSphere(or)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,ys),mu.multiplyMatrices(i,ys),ar.matrixWorld=mu,ar.raycast(t,Ra);for(let a=0,o=Ra.length;a<o;a++){let c=Ra[a];c.instanceId=r,c.object=this,e.push(c)}Ra.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new li(new Float32Array(n*this.count),n,this.count,In,Ri));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=n*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$n=new ln,wp=new $t(.5,.5),Ca=new U,En=class{constructor(t=new Bi,e=new Bi,i=new Bi,n=new Bi,r=new Bi,a=new Bi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ti,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],f=r[8],x=r[9],g=r[10],m=r[11],v=r[12],M=r[13],_=r[14],b=r[15];if(n[0].setComponents(l-a,p-h,m-f,b-v).normalize(),n[1].setComponents(l+a,p+h,m+f,b+v).normalize(),n[2].setComponents(l+o,p+u,m+x,b+M).normalize(),n[3].setComponents(l-o,p-u,m-x,b-M).normalize(),i)n[4].setComponents(c,d,g,_).normalize(),n[5].setComponents(l-c,p-d,m-g,b-_).normalize();else if(n[4].setComponents(l-c,p-d,m-g,b-_).normalize(),e===Ti)n[5].setComponents(l+c,p+d,m+g,b+_).normalize();else if(e===Es)n[5].setComponents(c,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(t){$n.center.set(0,0,0);let e=wp.distanceTo(t.center);return $n.radius=.7071067811865476+e,$n.applyMatrix4(t.matrixWorld),this.intersectsSphere($n)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ca.x=n.normal.x>0?t.max.x:t.min.x,Ca.y=n.normal.y>0?t.max.y:t.min.y,Ca.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xu=new ue,Qa=class s{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];xu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new En),i[n].setFromProjectionMatrix(xu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new En),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ei=class extends cn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},to=new U,eo=new U,vu=new ue,lr=new yr,La=new ln,gc=new U,yu=new U,Ps=class extends Qe{constructor(t=new ce,e=new Ei){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)to.fromBufferAttribute(e,n-1),eo.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=to.distanceTo(eo);t.setAttribute("lineDistance",new Yt(i,1))}else Ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(n),La.radius+=r,t.ray.intersectsSphere(La)===!1)return;vu.copy(n).invert(),lr.copy(t.ray).applyMatrix4(vu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let x=p,g=f-1;x<g;x+=l){let m=h.getX(x),v=h.getX(x+1),M=Pa(this,t,lr,c,m,v,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(f-1),g=h.getX(p),m=Pa(this,t,lr,c,x,g,f-1);m&&e.push(m)}}else{let p=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let x=p,g=f-1;x<g;x+=l){let m=Pa(this,t,lr,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Pa(this,t,lr,c,f-1,p,f-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Pa(s,t,e,i,n,r,a){let o=s.geometry.attributes.position;if(to.fromBufferAttribute(o,n),eo.fromBufferAttribute(o,r),e.distanceSqToSegment(to,eo,gc,yu)>i)return;gc.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(gc);if(!(l<t.near||l>t.far))return{distance:l,point:yu.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var _u=new U,Mu=new U,hn=class extends Ps{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)_u.fromBufferAttribute(e,n),Mu.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+_u.distanceTo(Mu);t.setAttribute("lineDistance",new Yt(i,1))}else Ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Mr=class extends oi{constructor(t=[],e=ts,i,n,r,a,o,c,l,h){super(t,e,i,n,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},br=class extends oi{constructor(t,e,i,n,r,a,o,c,l){super(t,e,i,n,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var un=class extends oi{constructor(t,e,i=ki,n,r,a,o=Ye,c=Ye,l,h=an,u=1){if(h!==an&&h!==fn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Sr=class extends un{constructor(t,e=ki,i=ts,n,r,a=Ye,o=Ye,c,l=an){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wr=class extends oi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ai=class s extends ce{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,i,e,t,a,r,0),f("z","y","x",1,-1,i,e,-t,a,r,1),f("x","z","y",1,1,t,i,e,n,a,2),f("x","z","y",1,-1,t,i,-e,n,a,3),f("x","y","z",1,-1,t,e,i,n,r,4),f("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function f(x,g,m,v,M,_,b,w,y,T,L){let R=_/y,N=b/T,F=_/2,k=b/2,C=w/2,z=y+1,V=T+1,G=0,Z=0,H=new U;for(let q=0;q<V;q++){let et=q*N-k;for(let lt=0;lt<z;lt++){let It=lt*R-F;H[x]=It*v,H[g]=et*M,H[m]=C,l.push(H.x,H.y,H.z),H[x]=0,H[g]=0,H[m]=w>0?1:-1,h.push(H.x,H.y,H.z),u.push(lt/y),u.push(1-q/T),G+=1}}for(let q=0;q<T;q++)for(let et=0;et<y;et++){let lt=d+et+z*q,It=d+et+z*(q+1),W=d+(et+1)+z*(q+1),P=d+(et+1)+z*q;c.push(lt,It,P),c.push(It,W,P),Z+=6}o.addGroup(p,Z,L),p+=Z,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Zn=class s extends ce{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,p=2*u+d,f=i*2+r,x=n+1,g=new U,m=new U;for(let v=0;v<=f;v++){let M=0,_=0,b=0,w=0;if(v<=i){let L=v/i,R=L*Math.PI/2;_=-h-t*Math.cos(R),b=t*Math.sin(R),w=-t*Math.cos(R),M=L*u}else if(v<=i+r){let L=(v-i)/r;_=-h+L*e,b=t,w=0,M=u+L*d}else{let L=(v-i-r)/i,R=L*Math.PI/2;_=h+t*Math.sin(R),b=t*Math.cos(R),w=t*Math.sin(R),M=u+d+L*u}let y=Math.max(0,Math.min(1,M/p)),T=0;v===0?T=.5/n:v===f&&(T=-.5/n);for(let L=0;L<=n;L++){let R=L/n,N=R*Math.PI*2,F=Math.sin(N),k=Math.cos(N);m.x=-b*k,m.y=_,m.z=b*F,o.push(m.x,m.y,m.z),g.set(-b*k,w,b*F),g.normalize(),c.push(g.x,g.y,g.z),l.push(R+T,y)}if(v>0){let L=(v-1)*x;for(let R=0;R<n;R++){let N=L+R,F=L+R+1,k=v*x+R,C=v*x+R+1;a.push(N,F,k),a.push(F,C,k)}}}this.setIndex(a),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Tr=class s extends ce{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new U,h=new $t;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=i+u/e*n;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(o,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Yi=class s extends ce{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,x=[],g=i/2,m=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(p,2));function v(){let _=new U,b=new U,w=0,y=(e-t)/i;for(let T=0;T<=r;T++){let L=[],R=T/r,N=R*(e-t)+t;for(let F=0;F<=n;F++){let k=F/n,C=k*c+o,z=Math.sin(C),V=Math.cos(C);b.x=N*z,b.y=-R*i+g,b.z=N*V,u.push(b.x,b.y,b.z),_.set(z,y,V).normalize(),d.push(_.x,_.y,_.z),p.push(k,1-R),L.push(f++)}x.push(L)}for(let T=0;T<n;T++)for(let L=0;L<r;L++){let R=x[L][T],N=x[L+1][T],F=x[L+1][T+1],k=x[L][T+1];(t>0||L!==0)&&(h.push(R,N,k),w+=3),(e>0||L!==r-1)&&(h.push(N,F,k),w+=3)}l.addGroup(m,w,0),m+=w}function M(_){let b=f,w=new $t,y=new U,T=0,L=_===!0?t:e,R=_===!0?1:-1;for(let F=1;F<=n;F++)u.push(0,g*R,0),d.push(0,R,0),p.push(.5,.5),f++;let N=f;for(let F=0;F<=n;F++){let C=F/n*c+o,z=Math.cos(C),V=Math.sin(C);y.x=L*V,y.y=g*R,y.z=L*z,u.push(y.x,y.y,y.z),d.push(0,R,0),w.x=z*.5+.5,w.y=V*.5*R+.5,p.push(w.x,w.y),f++}for(let F=0;F<n;F++){let k=b+F,C=N+F;_===!0?h.push(C,C+1,k):h.push(C+1,C,k),T+=3}l.addGroup(m,T,_===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function Tp(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=vd(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=Lp(s,t,r,e)),s.length>80*e){o=s[0],c=s[1];let h=o,u=c;for(let d=e;d<n;d+=e){let p=s[d],f=s[d+1];p<o&&(o=p),f<c&&(c=f),p>h&&(h=p),f>u&&(u=f)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Er(r,a,e,o,c,l,0),a}function vd(s,t,e,i,n){let r;if(n===Hp(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=bu(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=bu(a/i|0,s[a],s[a+1],r);return r&&Is(r,r.next)&&(Rr(r),r=r.next),r}function Kn(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Is(e,e.next)||Ae(e.prev,e,e.next)===0)){if(Rr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Er(s,t,e,i,n,r,a){if(!s)return;!a&&r&&Fp(s,i,n,r);let o=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?Ap(s,i,n,r):Ep(s)){t.push(c.i,s.i,l.i),Rr(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=Rp(Kn(s),t),Er(s,t,e,i,n,r,2)):a===2&&Cp(s,t,e,i,n,r):Er(Kn(s),t,e,i,n,r,1);break}}}function Ep(s){let t=s.prev,e=s,i=s.next;if(Ae(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=Math.min(n,r,a),u=Math.min(o,c,l),d=Math.max(n,r,a),p=Math.max(o,c,l),f=i.next;for(;f!==t;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&cr(n,o,r,c,a,l,f.x,f.y)&&Ae(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Ap(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Ae(n,r,a)>=0)return!1;let o=n.x,c=r.x,l=a.x,h=n.y,u=r.y,d=a.y,p=Math.min(o,c,l),f=Math.min(h,u,d),x=Math.max(o,c,l),g=Math.max(h,u,d),m=bc(p,f,t,e,i),v=bc(x,g,t,e,i),M=s.prevZ,_=s.nextZ;for(;M&&M.z>=m&&_&&_.z<=v;){if(M.x>=p&&M.x<=x&&M.y>=f&&M.y<=g&&M!==n&&M!==a&&cr(o,h,c,u,l,d,M.x,M.y)&&Ae(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=p&&_.x<=x&&_.y>=f&&_.y<=g&&_!==n&&_!==a&&cr(o,h,c,u,l,d,_.x,_.y)&&Ae(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=p&&M.x<=x&&M.y>=f&&M.y<=g&&M!==n&&M!==a&&cr(o,h,c,u,l,d,M.x,M.y)&&Ae(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=p&&_.x<=x&&_.y>=f&&_.y<=g&&_!==n&&_!==a&&cr(o,h,c,u,l,d,_.x,_.y)&&Ae(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Rp(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Is(i,n)&&_d(i,e,e.next,n)&&Ar(i,n)&&Ar(n,i)&&(t.push(i.i,e.i,n.i),Rr(e),Rr(e.next),e=s=n),e=e.next}while(e!==s);return Kn(e)}function Cp(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bp(a,o)){let c=Md(a,o);a=Kn(a,a.next),c=Kn(c,c.next),Er(a,t,e,i,n,r,0),Er(c,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function Lp(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,c=r<a-1?t[r+1]*i:s.length,l=vd(s,o,c,i,!1);l===l.next&&(l.steiner=!0),n.push(Op(l))}n.sort(Pp);for(let r=0;r<n.length;r++)e=Ip(n[r],e);return e}function Pp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Ip(s,t){let e=Dp(s,t);if(!e)return t;let i=Md(e,s);return Kn(i,i.next),Kn(e,e.next)}function Dp(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(Is(s,e))return e;do{if(Is(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=c&&i!==e.x&&yd(n<l?i:r,n,c,l,n<l?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);Ar(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Np(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Np(s,t){return Ae(s.prev,s,t.prev)<0&&Ae(t.next,s,s.next)<0}function Fp(s,t,e,i){let n=s;do n.z===0&&(n.z=bc(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,Up(n)}function Up(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,c--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function bc(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Op(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function yd(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function cr(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&yd(s,t,e,i,n,r,a,o)}function Bp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!kp(s,t)&&(Ar(s,t)&&Ar(t,s)&&zp(s,t)&&(Ae(s.prev,s,t.prev)||Ae(s,t.prev,t))||Is(s,t)&&Ae(s.prev,s,s.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Is(s,t){return s.x===t.x&&s.y===t.y}function _d(s,t,e,i){let n=Da(Ae(s,t,e)),r=Da(Ae(s,t,i)),a=Da(Ae(e,i,s)),o=Da(Ae(e,i,t));return!!(n!==r&&a!==o||n===0&&Ia(s,e,t)||r===0&&Ia(s,i,t)||a===0&&Ia(e,s,i)||o===0&&Ia(e,t,i))}function Ia(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Da(s){return s>0?1:s<0?-1:0}function kp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&_d(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ar(s,t){return Ae(s.prev,s,s.next)<0?Ae(s,t,s.next)>=0&&Ae(s,s.prev,t)>=0:Ae(s,t,s.prev)<0||Ae(s,s.next,t)<0}function zp(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Md(s,t){let e=Sc(s.i,s.x,s.y),i=Sc(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function bu(s,t,e,i){let n=Sc(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Rr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Sc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hp(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var wc=class{static triangulate(t,e,i=2){return Tp(t,e,i)}},Cr=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Su(t),wu(i,t);let a=t.length;e.forEach(Su);for(let c=0;c<e.length;c++)n.push(a),a+=e[c].length,wu(i,e[c]);let o=wc.triangulate(i,n);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Su(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function wu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var dn=class s extends ce{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,u=t/o,d=e/c,p=[],f=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*d-a;for(let M=0;M<l;M++){let _=M*u-r;f.push(_,-v,0),x.push(0,0,1),g.push(M/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){let M=v+l*m,_=v+l*(m+1),b=v+1+l*(m+1),w=v+1+l*m;p.push(M,_,w),p.push(_,b,w)}this.setIndex(p),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Lr=class s extends ce{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],c=[],l=[],h=[],u=t,d=(e-t)/n,p=new U,f=new $t;for(let x=0;x<=n;x++){for(let g=0;g<=i;g++){let m=r+g/i*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),c.push(p.x,p.y,p.z),l.push(0,0,1),f.x=(p.x/e+1)/2,f.y=(p.y/e+1)/2,h.push(f.x,f.y)}u+=d}for(let x=0;x<n;x++){let g=x*(i+1);for(let m=0;m<i;m++){let v=m+g,M=v,_=v+i+1,b=v+i+2,w=v+1;o.push(M,_,w),o.push(_,b,w)}}this.setIndex(o),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var An=class s extends ce{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new U,d=new U,p=[],f=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],M=m/i,_=a+M*o,b=t*Math.cos(_),w=Math.sqrt(t*t-b*b),y=0;m===0&&a===0?y=.5/e:m===i&&c===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let L=T/e,R=n+L*r;u.x=-w*Math.cos(R),u.y=b,u.z=w*Math.sin(R),f.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(L+y,1-M),v.push(l++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let M=h[m][v+1],_=h[m][v],b=h[m+1][v],w=h[m+1][v+1];(m!==0||a>0)&&p.push(M,_,w),(m!==i-1||c<Math.PI)&&p.push(_,b,w)}this.setIndex(p),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ds=class s extends ce{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let c=[],l=[],h=[],u=[],d=new U,p=new U,f=new U;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let m=0;m<=n;m++){let v=m/n*r;p.x=(t+e*Math.cos(g))*Math.cos(v),p.y=(t+e*Math.cos(g))*Math.sin(v),p.z=e*Math.sin(g),l.push(p.x,p.y,p.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),f.subVectors(p,d).normalize(),h.push(f.x,f.y,f.z),u.push(m/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=n;g++){let m=(n+1)*x+g-1,v=(n+1)*(x-1)+g-1,M=(n+1)*(x-1)+g,_=(n+1)*x+g;c.push(m,v,_),c.push(v,M,_)}this.setIndex(c),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function is(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Tu(n))n.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Tu(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function hi(s){let t={};for(let e=0;e<s.length;e++){let i=is(s[e]);for(let n in i)t[n]=i[n]}return t}function Tu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Vp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function th(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var al={clone:is,merge:hi},Gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gi=class extends cn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gp,this.fragmentShader=Wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=Vp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Bt().setHex(n.value);break;case"v2":this.uniforms[i].value=new $t().fromArray(n.value);break;case"v3":this.uniforms[i].value=new U().fromArray(n.value);break;case"v4":this.uniforms[i].value=new xe().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Wt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ue().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},io=class extends gi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Me=class extends cn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var no=class extends cn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},so=class extends cn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _s(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Na(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Rn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ro=class extends Rn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yc,endingEnd:yc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case _c:r=t,o=2*e-i;break;case Mc:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case _c:a=t,c=2*i-e;break;case Mc:a=1,c=i+n[1]-n[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-e)/(n-e),x=f*f,g=x*f,m=-d*g+2*d*x-d*f,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*f+1,M=(-1-p)*g+(1.5+p)*x+.5*f,_=p*g-p*x;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+v*a[l+b]+M*a[c+b]+_*a[u+b];return r}},ao=class extends Rn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},oo=class extends Rn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},lo=class extends Rn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(i-e)/(n-e),x=1-f;for(let g=0;g!==o;++g)r[g]=a[l+g]*x+a[c+g]*f;return r}let d=o*2,p=t-1;for(let f=0;f!==o;++f){let x=a[l+f],g=a[c+f],m=p*d+f*2,v=u[m],M=u[m+1],_=t*d+f*2,b=h[_],w=h[_+1],y=qp(i,e,v,b,n);r[f]=bd(y,x,M,w,g)}return r}};function bd(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Xp(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function qp(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=bd(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let c=Xp(r,t,e,i,n);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var yi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_s(e,this.TimeBufferType),this.values=_s(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:_s(t.times,Array),values:_s(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Na(t.settings)&&(i.settings={inTangents:_s(t.settings.inTangents,Array),outTangents:_s(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new lo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ur:e=this.InterpolantFactoryMethodDiscrete;break;case Ya:e=this.InterpolantFactoryMethodLinear;break;case Oa:e=this.InterpolantFactoryMethodSmooth;break;case vc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ot("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Oa;case this.InterpolantFactoryMethodBezier:return vc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Na(this.settings)&&(Eu(this.settings.inTangents,t),Eu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Na(this.settings)&&(Au(this.settings.inTangents,t),Au(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Gt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Gt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(n!==void 0&&ip(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){Gt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Oa,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(n)c=!0;else{let u=o*i,d=u-i,p=u+i;for(let f=0;f!==i;++f){let x=e[u+f];if(x!==e[d+f]||x!==e[p+f]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Na(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Eu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Au(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=Ya;var Cn=class extends yi{constructor(t,e,i){super(t,e,i)}};Cn.prototype.ValueTypeName="bool";Cn.prototype.ValueBufferType=Array;Cn.prototype.DefaultInterpolation=ur;Cn.prototype.InterpolantFactoryMethodLinear=void 0;Cn.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends yi{constructor(t,e,i,n){super(t,e,i,n)}};co.prototype.ValueTypeName="color";var ho=class extends yi{constructor(t,e,i,n){super(t,e,i,n)}};ho.prototype.ValueTypeName="number";var uo=class extends Rn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(n-e),l=t*o;for(let h=l+o;l!==h;l+=4)mi.slerpFlat(r,0,a,l-o,a,l,c);return r}},Pr=class extends yi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new uo(this.times,this.values,this.getValueSize(),t)}};Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ln=class extends yi{constructor(t,e,i){super(t,e,i)}};Ln.prototype.ValueTypeName="string";Ln.prototype.ValueBufferType=Array;Ln.prototype.DefaultInterpolation=ur;Ln.prototype.InterpolantFactoryMethodLinear=void 0;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends yi{constructor(t,e,i,n){super(t,e,i,n)}};fo.prototype.ValueTypeName="vector";var ka={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Ru(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Ru(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Ru(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var po=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],f=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sd=new po,Ns=class{constructor(t){this.manager=t!==void 0?t:Sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ns.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ms=new WeakMap,mo=class extends Ns{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ka.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Ms.get(a);u===void 0&&(u=[],Ms.set(a,u)),u.push({onLoad:e,onError:n})}return a}let o=As("img");function c(){h(),e&&e(this);let u=Ms.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Ms.delete(this),r.manager.itemEnd(t)}function l(u){h(),n&&n(u),ka.remove(`image:${t}`);let d=Ms.get(this)||[];for(let p=0;p<d.length;p++){let f=d[p];f.onError&&f.onError(u)}Ms.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ka.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ir=class extends Ns{constructor(t){super(t)}load(t,e,i,n){let r=new oi,a=new mo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},Dr=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Nr=class extends Dr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},xc=new ue,Cu=new U,Lu=new U,go=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.mapType=Oe,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new En,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cu),Lu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(xc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,c=n?n.x/r.x:0,l=n?n.y/r.y:0;t.coordinateSystem===Es||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(xc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fa=new U,Ua=new mi,Xi=new U,Fr=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fa,Ua,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Ua,Xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Fa,Ua,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Ua,Xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Mn=new U,Pu=new $t,Iu=new $t,Be=class extends Fr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(Zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Mn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mn.x,Mn.y).multiplyScalar(-t/Mn.z),Mn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mn.x,Mn.y).multiplyScalar(-t/Mn.z)}getViewSize(t,e){return this.getViewBounds(t,Pu,Iu),e.subVectors(Iu,Pu)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*n/c,e-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ur=class extends Fr{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Tc=class extends go{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Or=class extends Dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new Tc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Br=class extends ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var bs=-90,Ss=1,Fs=class extends Qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Be(bs,Ss,t,e);n.layers=this.layers,this.add(n);let r=new Be(bs,Ss,t,e);r.layers=this.layers,this.add(r);let a=new Be(bs,Ss,t,e);a.layers=this.layers,this.add(a);let o=new Be(bs,Ss,t,e);o.layers=this.layers,this.add(o);let c=new Be(bs,Ss,t,e);c.layers=this.layers,this.add(c);let l=new Be(bs,Ss,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Es)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},xo=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var eh="\\[\\]\\.:\\/",$p=new RegExp("["+eh+"]","g"),ih="[^"+eh+"]",Yp="[^"+eh.replace("\\.","")+"]",Zp=/((?:WC+[\/:])*)/.source.replace("WC",ih),Kp=/(WCOD+)?/.source.replace("WCOD",Yp),Jp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),Qp=new RegExp("^"+Zp+Kp+Jp+jp+"$"),tm=["material","materials","bones","map"],Ec=class{constructor(t,e,i){let n=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($p,"")}static parseTrackName(t){let e=Qp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);tm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[n];if(a===void 0){let l=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Ec;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dy=new Float32Array(1);var lh=class lh{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};lh.prototype.isMatrix2=!0;var Ac=lh;function nh(s,t,e,i){let n=em(i);switch(e){case qc:return s*t;case In:return s*t/n.components*n.byteLength;case To:return s*t/n.components*n.byteLength;case Dn:return s*t*2/n.components*n.byteLength;case Eo:return s*t*2/n.components*n.byteLength;case $c:return s*t*3/n.components*n.byteLength;case ke:return s*t*4/n.components*n.byteLength;case Ao:return s*t*4/n.components*n.byteLength;case Hr:case Vr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Gr:case Wr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Co:case Po:return Math.max(s,16)*Math.max(t,8)/4;case Ro:case Lo:return Math.max(s,8)*Math.max(t,8)/2;case Io:case Do:case Fo:case Uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case No:case Xr:case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case zo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Go:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case qo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case $o:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Zo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ko:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case jo:case Qo:case tl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case el:case il:return Math.ceil(s/4)*Math.ceil(t/4)*8;case qr:case nl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function em(s){switch(s){case Oe:case Vc:return{byteLength:1,components:1};case ks:case Gc:case zi:return{byteLength:2,components:1};case So:case wo:return{byteLength:2,components:4};case ki:case bo:case Ri:return{byteLength:4,components:1};case Wc:case Xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Xd(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function nm(s){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((p,f)=>p.start-f.start);let d=0;for(let p=1;p<u.length;p++){let f=u[d],x=u[p];x.start<=f.start+f.count+1?f.count=Math.max(f.count,x.start+x.count-f.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,f=u.length;p<f;p++){let x=u[p];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:r,update:a}}var sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rm=`#ifdef USE_ALPHAHASH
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
#endif`,am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hm=`#ifdef USE_AOMAP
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
#endif`,um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dm=`#ifdef USE_BATCHING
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
#endif`,fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xm=`#ifdef USE_IRIDESCENCE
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
#endif`,vm=`#ifdef USE_BUMPMAP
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Am=`#define PI 3.141592653589793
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
} // validated`,Rm=`vec3 transformedNormal = objectNormal;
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
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wm=`#ifdef USE_GRADIENTMAP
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
}`,Xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ym=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t0=`PhysicalMaterial material;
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
#endif`,e0=`uniform sampler2D dfgLUT;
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
}`,i0=`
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,a0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f0=`#if defined( USE_POINTS_UV )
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
#endif`,p0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x0=`#if defined( USE_MORPHCOLORS )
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
#endif`,v0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`#ifdef USE_MORPHTARGETS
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
#endif`,_0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,E0=`#ifdef USE_NORMALMAP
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
#endif`,A0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V0=`float getShadowMask() {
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
}`,G0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,X0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,$0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sg=`uniform sampler2D t2D;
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform float backgroundBlurriness;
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`#include <common>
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
}`,hg=`#if DEPTH_PACKING == 3200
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
}`,ug=`#define DISTANCE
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
}`,dg=`#define DISTANCE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`uniform float scale;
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
}`,gg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,vg=`uniform vec3 diffuse;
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
}`,yg=`#define LAMBERT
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
}`,_g=`#define LAMBERT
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
}`,Mg=`#define MATCAP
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
}`,bg=`#define MATCAP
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
}`,Sg=`#define NORMAL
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
}`,wg=`#define NORMAL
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
}`,Tg=`#define PHONG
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
}`,Eg=`#define PHONG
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
}`,Ag=`#define STANDARD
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
}`,Rg=`#define STANDARD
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
}`,Cg=`#define TOON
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
}`,Lg=`#define TOON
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
}`,Pg=`uniform float size;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,Ng=`uniform vec3 color;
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
}`,Fg=`uniform float rotation;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:sm,alphahash_pars_fragment:rm,alphamap_fragment:am,alphamap_pars_fragment:om,alphatest_fragment:lm,alphatest_pars_fragment:cm,aomap_fragment:hm,aomap_pars_fragment:um,batching_pars_vertex:dm,batching_vertex:fm,begin_vertex:pm,beginnormal_vertex:mm,bsdfs:gm,iridescence_fragment:xm,bumpmap_pars_fragment:vm,clipping_planes_fragment:ym,clipping_planes_pars_fragment:_m,clipping_planes_pars_vertex:Mm,clipping_planes_vertex:bm,color_fragment:Sm,color_pars_fragment:wm,color_pars_vertex:Tm,color_vertex:Em,common:Am,defaultnormal_vertex:Rm,displacementmap_pars_vertex:Cm,displacementmap_vertex:Lm,emissivemap_fragment:Pm,emissivemap_pars_fragment:Im,colorspace_fragment:Dm,colorspace_pars_fragment:Nm,envmap_fragment:Fm,envmap_common_pars_fragment:Um,envmap_pars_fragment:Om,envmap_pars_vertex:Bm,envmap_physical_pars_fragment:Zm,envmap_vertex:km,fog_vertex:zm,fog_pars_vertex:Hm,fog_fragment:Vm,fog_pars_fragment:Gm,gradientmap_pars_fragment:Wm,lightmap_pars_fragment:Xm,lights_lambert_fragment:qm,lights_lambert_pars_fragment:$m,lights_pars_begin:Ym,lights_toon_fragment:Km,lights_toon_pars_fragment:Jm,lights_phong_fragment:jm,lights_phong_pars_fragment:Qm,lights_physical_fragment:t0,lights_physical_pars_fragment:e0,lights_fragment_begin:i0,lights_fragment_maps:n0,lights_fragment_end:s0,lightprobes_pars_fragment:r0,logdepthbuf_fragment:a0,logdepthbuf_pars_fragment:o0,logdepthbuf_pars_vertex:l0,logdepthbuf_vertex:c0,map_fragment:h0,map_pars_fragment:u0,map_particle_fragment:d0,map_particle_pars_fragment:f0,metalnessmap_fragment:p0,metalnessmap_pars_fragment:m0,morphinstance_vertex:g0,morphcolor_vertex:x0,morphnormal_vertex:v0,morphtarget_pars_vertex:y0,morphtarget_vertex:_0,normal_fragment_begin:M0,normal_fragment_maps:b0,normal_pars_fragment:S0,normal_pars_vertex:w0,normal_vertex:T0,normalmap_pars_fragment:E0,clearcoat_normal_fragment_begin:A0,clearcoat_normal_fragment_maps:R0,clearcoat_pars_fragment:C0,iridescence_pars_fragment:L0,opaque_fragment:P0,packing:I0,premultiplied_alpha_fragment:D0,project_vertex:N0,dithering_fragment:F0,dithering_pars_fragment:U0,roughnessmap_fragment:O0,roughnessmap_pars_fragment:B0,shadowmap_pars_fragment:k0,shadowmap_pars_vertex:z0,shadowmap_vertex:H0,shadowmask_pars_fragment:V0,skinbase_vertex:G0,skinning_pars_vertex:W0,skinning_vertex:X0,skinnormal_vertex:q0,specularmap_fragment:$0,specularmap_pars_fragment:Y0,tonemapping_fragment:Z0,tonemapping_pars_fragment:K0,transmission_fragment:J0,transmission_pars_fragment:j0,uv_pars_fragment:Q0,uv_pars_vertex:tg,uv_vertex:eg,worldpos_vertex:ig,background_vert:ng,background_frag:sg,backgroundCube_vert:rg,backgroundCube_frag:ag,cube_vert:og,cube_frag:lg,depth_vert:cg,depth_frag:hg,distance_vert:ug,distance_frag:dg,equirect_vert:fg,equirect_frag:pg,linedashed_vert:mg,linedashed_frag:gg,meshbasic_vert:xg,meshbasic_frag:vg,meshlambert_vert:yg,meshlambert_frag:_g,meshmatcap_vert:Mg,meshmatcap_frag:bg,meshnormal_vert:Sg,meshnormal_frag:wg,meshphong_vert:Tg,meshphong_frag:Eg,meshphysical_vert:Ag,meshphysical_frag:Rg,meshtoon_vert:Cg,meshtoon_frag:Lg,points_vert:Pg,points_frag:Ig,shadow_vert:Dg,shadow_frag:Ng,sprite_vert:Fg,sprite_frag:Ug},bt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Ji={basic:{uniforms:hi([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:hi([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:hi([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:hi([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:hi([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:hi([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:hi([bt.points,bt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:hi([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:hi([bt.common,bt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:hi([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:hi([bt.sprite,bt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:hi([bt.common,bt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:hi([bt.lights,bt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Ji.physical={uniforms:hi([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var ol={r:0,b:0,g:0},Og=new ue,qd=new Wt;qd.set(-1,0,0,0,1,0,0,0,1);function Bg(s,t,e,i,n,r){let a=new Bt(0),o=n===!0?0:1,c,l,h=null,u=0,d=null;function p(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let _=v.backgroundBlurriness>0;M=t.get(M,_)}return M}function f(v){let M=!1,_=p(v);_===null?g(a,o):_&&_.isColor&&(g(_,1),M=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,M){let _=p(M);_&&_.isCubeTexture?(l===void 0&&(l=new qt(new Ai(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:is(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Og.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(qd),l.material.toneMapped=te.getTransfer(_.colorSpace)!==he,(h!==_||u!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new qt(new dn(2,2),new gi({name:"BackgroundMaterial",uniforms:is(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=te.getTransfer(_.colorSpace)!==he,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,M){v.getRGB(ol,th(s)),e.buffers.color.setClear(ol.r,ol.g,ol.b,M,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:f,addToRenderList:x,dispose:m}}function kg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(N,F,k,C,z){let V=!1,G=u(N,C,k,F);r!==G&&(r=G,l(r.object)),V=p(N,C,k,z),V&&f(N,C,k,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,_(N,F,k,C),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return s.createVertexArray()}function l(N){return s.bindVertexArray(N)}function h(N){return s.deleteVertexArray(N)}function u(N,F,k,C){let z=C.wireframe===!0,V=i[F.id];V===void 0&&(V={},i[F.id]=V);let G=N.isInstancedMesh===!0?N.id:0,Z=V[G];Z===void 0&&(Z={},V[G]=Z);let H=Z[k.id];H===void 0&&(H={},Z[k.id]=H);let q=H[z];return q===void 0&&(q=d(c()),H[z]=q),q}function d(N){let F=[],k=[],C=[];for(let z=0;z<e;z++)F[z]=0,k[z]=0,C[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:C,object:N,attributes:{},index:null}}function p(N,F,k,C){let z=r.attributes,V=F.attributes,G=0,Z=k.getAttributes();for(let H in Z)if(Z[H].location>=0){let et=z[H],lt=V[H];if(lt===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(lt=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(lt=N.instanceColor)),et===void 0||et.attribute!==lt||lt&&et.data!==lt.data)return!0;G++}return r.attributesNum!==G||r.index!==C}function f(N,F,k,C){let z={},V=F.attributes,G=0,Z=k.getAttributes();for(let H in Z)if(Z[H].location>=0){let et=V[H];et===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(et=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(et=N.instanceColor));let lt={};lt.attribute=et,et&&et.data&&(lt.data=et.data),z[H]=lt,G++}r.attributes=z,r.attributesNum=G,r.index=C}function x(){let N=r.newAttributes;for(let F=0,k=N.length;F<k;F++)N[F]=0}function g(N){m(N,0)}function m(N,F){let k=r.newAttributes,C=r.enabledAttributes,z=r.attributeDivisors;k[N]=1,C[N]===0&&(s.enableVertexAttribArray(N),C[N]=1),z[N]!==F&&(s.vertexAttribDivisor(N,F),z[N]=F)}function v(){let N=r.newAttributes,F=r.enabledAttributes;for(let k=0,C=F.length;k<C;k++)F[k]!==N[k]&&(s.disableVertexAttribArray(k),F[k]=0)}function M(N,F,k,C,z,V,G){G===!0?s.vertexAttribIPointer(N,F,k,z,V):s.vertexAttribPointer(N,F,k,C,z,V)}function _(N,F,k,C){x();let z=C.attributes,V=k.getAttributes(),G=F.defaultAttributeValues;for(let Z in V){let H=V[Z];if(H.location>=0){let q=z[Z];if(q===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(q=N.instanceColor)),q!==void 0){let et=q.normalized,lt=q.itemSize,It=t.get(q);if(It===void 0)continue;let W=It.buffer,P=It.type,vt=It.bytesPerElement,Tt=P===s.INT||P===s.UNSIGNED_INT||q.gpuType===bo;if(q.isInterleavedBufferAttribute){let ct=q.data,tt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,St=q.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let At=0;At<H.locationSize;At++)m(H.location+At,ct.meshPerAttribute);N.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let At=0;At<H.locationSize;At++)g(H.location+At);s.bindBuffer(s.ARRAY_BUFFER,W);for(let At=0;At<H.locationSize;At++)M(H.location+At,lt/H.locationSize,P,et,tt*vt,(St+lt/H.locationSize*At)*vt,Tt)}else{if(q.isInstancedBufferAttribute){for(let ct=0;ct<H.locationSize;ct++)m(H.location+ct,q.meshPerAttribute);N.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ct=0;ct<H.locationSize;ct++)g(H.location+ct);s.bindBuffer(s.ARRAY_BUFFER,W);for(let ct=0;ct<H.locationSize;ct++)M(H.location+ct,lt/H.locationSize,P,et,lt*vt,lt/H.locationSize*ct*vt,Tt)}}else if(G!==void 0){let et=G[Z];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(H.location,et);break;case 3:s.vertexAttrib3fv(H.location,et);break;case 4:s.vertexAttrib4fv(H.location,et);break;default:s.vertexAttrib1fv(H.location,et)}}}}v()}function b(){L();for(let N in i){let F=i[N];for(let k in F){let C=F[k];for(let z in C){let V=C[z];for(let G in V)h(V[G].object),delete V[G];delete C[z]}}delete i[N]}}function w(N){if(i[N.id]===void 0)return;let F=i[N.id];for(let k in F){let C=F[k];for(let z in C){let V=C[z];for(let G in V)h(V[G].object),delete V[G];delete C[z]}}delete i[N.id]}function y(N){for(let F in i){let k=i[F];for(let C in k){let z=k[C];if(z[N.id]===void 0)continue;let V=z[N.id];for(let G in V)h(V[G].object),delete V[G];delete z[N.id]}}}function T(N){for(let F in i){let k=i[F],C=N.isInstancedMesh===!0?N.id:0,z=k[C];if(z!==void 0){for(let V in z){let G=z[V];for(let Z in G)h(G[Z].object),delete G[Z];delete z[V]}delete k[C],Object.keys(k).length===0&&delete i[F]}}}function L(){R(),a=!0,r!==n&&(r=n,l(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function zg(s,t,e){let i;function n(c){i=c}function r(c,l){s.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(s.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let p=0;p<h;p++)d+=l[p];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Hg(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(y){return!(y!==ke&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let T=y===zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Oe&&y!==Ri&&!T&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Ot("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,maxSamples:b,samples:w}}function Vg(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Bi,o=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||n;return n=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!n||f===null||f.length===0||r&&!g)r?h(null):l();else{let v=r?0:i,M=v*4,_=m.clippingState||null;c.value=_,_=h(f,d,M,p);for(let b=0;b!==M;++b)_[b]=e[b];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,f){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,f!==!0||g===null){let m=p+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,_=p;M!==x;++M,_+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Kr=class extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Mr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ai(5,5,5),r=new gi({name:"CubemapFromEquirect",uniforms:is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ti,blending:jn});r.uniforms.tEquirect.value=e;let a=new qt(n,r),o=e.minFilter;return e.minFilter===Ze&&(e.minFilter=ge),new Fs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},wd=256,Gg=3,Wg=20,$d=256,Yd=16,Xg=3,qg=new U,$g=new Bt,Hs=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new qt(new Ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=qg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,f=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor($g));let g=new Fs(i,n,h);return g.position.copy(o),g.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=f,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wd,gd(t))}_fromTexture(t,e){t.mapping===ts||t.mapping===Bs?this._setSize(t.image.length===0?wd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Td(t,!1,!1),i=Math.log2(t)-Gg;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Td(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ts||t.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ad()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ed()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Yg(),this._integrationMaterial=Zg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Yd);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Xg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/($d*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Kg());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function Td(s,t,e){return new Kr(s,{minFilter:Ze,generateMipmaps:t,type:zi,colorSpace:dr,depthBuffer:e})}function Jr(s,t,e){return new gi({name:s,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:ti,blending:jn,depthTest:!1,depthWrite:!1})}function Yg(){return Jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$d}u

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
	`)}function Zg(){return Jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yd}},`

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
	`)}function Kg(){return Jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wg}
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
	`)}function Ed(){return Jr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ad(){return Jr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Jg(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===yo||p===_o)if(t.has(d)){let f=t.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let x=new Kr(f.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===yo||p===_o,x=p===ts||p===Bs;if(f||x){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Hs(s)),g=f?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return f&&v&&v.height>0||x&&v&&c(v)?(i===null&&(i=new Hs(s)),g=f?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,p){return p===yo?d.mapping=ts:p===_o&&(d.mapping=Bs),d}function c(d){let p=0,f=6;for(let x=0;x<f;x++)d[x]!==void 0&&p++;return p===f}function l(d){let p=d.target;p.removeEventListener("dispose",l);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function jg(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&hr("WebGLRenderer: "+i+" extension not supported."),n}}}function Qg(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(f=>delete n[f]);function o(f){c(f.target)}function c(f){f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete n[f.id],a.unregister(f);let x=r.get(f);x&&(t.remove(x),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function l(f,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(f){let x=f.attributes;for(let g in x)t.update(x[g],s.ARRAY_BUFFER)}function u(f){let x=f.index,g=f.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.array.length:g.array.length/3-1,M=g.count>=65535?vr:xr,_=new M(Math.ceil(v/3)*6,1),b=_.array;if(x!==null){let y=x.array;m=x.version;for(let T=0,L=0;T<v;T+=3){let R=y[T+0],N=y[T+1],F=y[T+2];b[L++]=R,b[L++]=N,b[L++]=N,b[L++]=F,b[L++]=F,b[L++]=R}}else{m=g.version;for(let y=0,T=0;y<v;y+=3){let L=y+0,R=y+1,N=y+2;b[T++]=L,b[T++]=R,b[T++]=R,b[T++]=N,b[T++]=N,b[T++]=L}}_.version=m;let w=r.get(f);w&&t.remove(w),r.set(f,_)}function d(f){let x=r.get(f);if(x){let g=f.index;g!==null&&x.version<g.version&&u(f)}else u(f);return r.get(f)}function p(){for(let f in n){let x=n[f].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:p}}function tx(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function l(u,d,p){p!==0&&(s.drawElementsInstanced(i,d,r,u*a,p),e.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let x=0;for(let g=0;g<p;g++)x+=d[g];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function ex(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function ix(s,t,e){let i=new WeakMap,n=new xe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let L=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;p===!0&&(M=1),f===!0&&(M=2),x===!0&&(M=3);let _=o.attributes.position.count*M,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*b*4*u),y=new pr(w,_,b,u);y.type=Ri,y.needsUpdate=!0;let T=M*4;for(let R=0;R<u;R++){let N=g[R],F=m[R],k=v[R],C=_*b*4*R;for(let z=0;z<N.count;z++){let V=z*T;p===!0&&(n.fromBufferAttribute(N,z),w[C+V+0]=n.x,w[C+V+1]=n.y,w[C+V+2]=n.z,w[C+V+3]=0),f===!0&&(n.fromBufferAttribute(F,z),w[C+V+4]=n.x,w[C+V+5]=n.y,w[C+V+6]=n.z,w[C+V+7]=0),x===!0&&(n.fromBufferAttribute(k,z),w[C+V+8]=n.x,w[C+V+9]=n.y,w[C+V+10]=n.z,w[C+V+11]=k.itemSize===4?n.w:1)}}d={count:u,texture:y,size:new $t(_,b)},i.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let f=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",f),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function nx(s,t,e,i,n){let r=new WeakMap;function a(l){let h=n.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var sx={[Fc]:"LINEAR_TONE_MAPPING",[Uc]:"REINHARD_TONE_MAPPING",[Oc]:"CINEON_TONE_MAPPING",[kr]:"ACES_FILMIC_TONE_MAPPING",[kc]:"AGX_TONE_MAPPING",[zc]:"NEUTRAL_TONE_MAPPING",[Bc]:"CUSTOM_TONE_MAPPING"};function rx(s,t,e,i,n,r){let a=new pi(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new ce;h.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let u=new io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new qt(h,u),p=new Ur(-1,1,1,-1,0,1),f=null,x=null,g=!1,m,v=null,M=[],_=!1;this.setSize=function(b,w){a.setSize(b,w),o!==null&&o.setSize(b,w),c!==null&&c.setSize(b,w);for(let y=0;y<M.length;y++){let T=M[y];T.setSize&&T.setSize(b,w)}},this.setEffects=function(b){M=b,_=M.length>0&&M[0].isRenderPass===!0;let w=a.width,y=a.height;M.length>0&&o===null&&(o=new pi(w,y,{type:zi,depthBuffer:!1,stencilBuffer:!1}),c=new pi(w,y,{type:zi,depthBuffer:!1,stencilBuffer:!1}));let T=n===!0&&M.some(L=>L.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&l===null&&(l=new un(w,y),r===!0&&(l.format=fn,l.type=es)),a.dispose(),a.depthTexture=T?l:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let L=0;L<M.length;L++){let R=M[L];R.setSize&&R.setSize(w,y),T&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(b,w){if(g||b.toneMapping===Zi&&M.length===0)return!1;if(v=w,w!==null){let y=w.width,T=w.height;(a.width!==y||a.height!==T)&&this.setSize(y,T)}return _===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Zi,!0},this.hasRenderPass=function(){return _},this.end=function(b,w){b.toneMapping=m,g=!0;let y=a,T=o;for(let L=0;L<M.length;L++){let R=M[L];R.enabled!==!1&&(R.render(b,T,y,w),R.needsSwap!==!1&&(y=T,T=T===o?c:o))}if(f!==b.outputColorSpace||x!==b.toneMapping){f=b.outputColorSpace,x=b.toneMapping,u.defines={},te.getTransfer(f)===he&&(u.defines.SRGB_TRANSFER="");let L=sx[x];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,b.setRenderTarget(v),b.render(d,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Zd=new oi,Kd=new un(1,1),Jd=new Sr(1),jd=new pr,Qd=new ja,tf=new Mr,Rd=[],Cd=[],Ld=new Float32Array(16),Pd=new Float32Array(9),Id=new Float32Array(4);function Vs(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Rd[n];if(r===void 0&&(r=new Float32Array(n),Rd[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ze(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function He(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function hl(s,t){let e=Cd[t];e===void 0&&(e=new Int32Array(t),Cd[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function ax(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function ox(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2fv(this.addr,t),He(e,t)}}function lx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;s.uniform3fv(this.addr,t),He(e,t)}}function cx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4fv(this.addr,t),He(e,t)}}function hx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;Id.set(i),s.uniformMatrix2fv(this.addr,!1,Id),He(e,i)}}function ux(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;Pd.set(i),s.uniformMatrix3fv(this.addr,!1,Pd),He(e,i)}}function dx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;Ld.set(i),s.uniformMatrix4fv(this.addr,!1,Ld),He(e,i)}}function fx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function px(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2iv(this.addr,t),He(e,t)}}function mx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3iv(this.addr,t),He(e,t)}}function gx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4iv(this.addr,t),He(e,t)}}function xx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function vx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2uiv(this.addr,t),He(e,t)}}function yx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3uiv(this.addr,t),He(e,t)}}function _x(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4uiv(this.addr,t),He(e,t)}}function ul(s){return s.version===0&&(s.compareFunction=Kc,s.needsUpdate=!0),s}function Mx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=ul(Kd):r=Zd,e.setTexture2D(t||r,n)}function bx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Qd,n)}function Sx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ul(Jd):r=tf,e.setTextureCube(t||r,n)}function wx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||jd,n)}function Tx(s){switch(s){case 5126:return ax;case 35664:return ox;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return dx;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return vx;case 36295:return yx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return wx}}function Ex(s,t){s.uniform1fv(this.addr,t)}function Ax(s,t){let e=Vs(t,this.size,2);s.uniform2fv(this.addr,e)}function Rx(s,t){let e=Vs(t,this.size,3);s.uniform3fv(this.addr,e)}function Cx(s,t){let e=Vs(t,this.size,4);s.uniform4fv(this.addr,e)}function Lx(s,t){let e=Vs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Px(s,t){let e=Vs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Ix(s,t){let e=Vs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Dx(s,t){s.uniform1iv(this.addr,t)}function Nx(s,t){s.uniform2iv(this.addr,t)}function Fx(s,t){s.uniform3iv(this.addr,t)}function Ux(s,t){s.uniform4iv(this.addr,t)}function Ox(s,t){s.uniform1uiv(this.addr,t)}function Bx(s,t){s.uniform2uiv(this.addr,t)}function kx(s,t){s.uniform3uiv(this.addr,t)}function zx(s,t){s.uniform4uiv(this.addr,t)}function Hx(s,t,e){let i=this.cache,n=t.length,r=hl(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),He(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=ul(Kd):a=Zd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Vx(s,t,e){let i=this.cache,n=t.length,r=hl(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Qd,r[a])}function Gx(s,t,e){let i=this.cache,n=t.length,r=hl(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),He(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=ul(Jd):a=tf;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Wx(s,t,e){let i=this.cache,n=t.length,r=hl(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||jd,r[a])}function Xx(s){switch(s){case 5126:return Ex;case 35664:return Ax;case 35665:return Rx;case 35666:return Cx;case 35674:return Lx;case 35675:return Px;case 35676:return Ix;case 5124:case 35670:return Dx;case 35667:case 35671:return Nx;case 35668:case 35672:return Fx;case 35669:case 35673:return Ux;case 5125:return Ox;case 36294:return Bx;case 36295:return kx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Wx}}var uh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Tx(e.type)}},dh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xx(e.type)}},fh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},ch=/(\w+)(\])?(\[|\.)?/g;function Dd(s,t){s.seq.push(t),s.map[t.id]=t}function qx(s,t,e){let i=s.name,n=i.length;for(ch.lastIndex=0;;){let r=ch.exec(i),a=ch.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===n){Dd(e,l===void 0?new uh(o,s,t):new dh(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new fh(o),Dd(e,u)),e=u}}}var zs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);qx(o,c,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Nd(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var $x=37297,Yx=0;function Zx(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Fd=new Wt;function Kx(s){te._getMatrix(Fd,te.workingColorSpace,s);let t=`mat3( ${Fd.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(s)){case fr:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ud(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Zx(s.getShaderSource(t),o)}else return r}function Jx(s,t){let e=Kx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jx={[Fc]:"Linear",[Uc]:"Reinhard",[Oc]:"Cineon",[kr]:"ACESFilmic",[kc]:"AgX",[zc]:"Neutral",[Bc]:"Custom"};function Qx(s,t){let e=jx[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ll=new U;function tv(){te.getLuminanceCoefficients(ll);let s=ll.x.toFixed(4),t=ll.y.toFixed(4),e=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ev(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function iv(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function nv(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Zr(s){return s!==""}function Od(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(s){return s.replace(sv,rv)}function rv(s,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ph(e)}var av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kd(s){return s.replace(av,ov)}function ov(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function zd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var lv={[Jn]:"SHADOWMAP_TYPE_PCF",[Us]:"SHADOWMAP_TYPE_VSM"};function cv(s){return lv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hv={[Bs]:"ENVMAP_MODE_REFRACTION"};function uv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":hv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dv={[Nc]:"ENVMAP_BLENDING_MULTIPLY",[td]:"ENVMAP_BLENDING_MIX",[ed]:"ENVMAP_BLENDING_ADD"};function fv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":dv[s.combine]||"ENVMAP_BLENDING_NONE"}function pv(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=cv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=uv(e),u=fv(e),d=ev(e),p=iv(r),f=n.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Zr).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Zr).join(`
`),g.length>0&&(g+=`
`)):(x=[zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),g=[zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Zi?Qx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Jx("linearToOutputTexel",e.outputColorSpace),tv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zr).join(`
`)),a=ph(a),a=Od(a,e),a=Bd(a,e),o=ph(o),o=Od(o,e),o=Bd(o,e),a=kd(a),o=kd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+a,M=m+g+o,_=Nd(n,n.VERTEX_SHADER,v),b=Nd(n,n.FRAGMENT_SHADER,M);n.attachShader(f,_),n.attachShader(f,b),e.index0AttributeName!==void 0?n.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(f,0,"position"),n.linkProgram(f);function w(R){if(s.debug.checkShaderErrors){let N=n.getProgramInfoLog(f)||"",F=n.getShaderInfoLog(_)||"",k=n.getShaderInfoLog(b)||"",C=N.trim(),z=F.trim(),V=k.trim(),G=!0,Z=!0;if(n.getProgramParameter(f,n.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,f,_,b);else{let H=Ud(n,_,"vertex"),q=Ud(n,b,"fragment");Gt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(f,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+H+`
`+q)}else C!==""?Ot("WebGLProgram: Program Info Log:",C):(z===""||V==="")&&(Z=!1);Z&&(R.diagnostics={runnable:G,programLog:C,vertexShader:{log:z,prefix:x},fragmentShader:{log:V,prefix:g}})}n.deleteShader(_),n.deleteShader(b),y=new zs(n,f),T=nv(n,f)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=n.getProgramParameter(f,$x)),L},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yx++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=_,this.fragmentShader=b,this}var mv=0,mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new gh(t),e.set(t,i)),i}},gh=class{constructor(t){this.id=mv++,this.code=t,this.usedTimes=0}};function gv(s){return s===Dn||s===Xr||s===qr}function xv(s,t,e,i,n,r){let a=new mr,o=new mh,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function f(y,T,L,R,N,F){let k=R.fog,C=N.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=t.get(y.envMap||z,V),Z=d[y.type],H=i.precision;y.precision!==null&&(H=i.getMaxPrecision(y.precision),H!==y.precision&&Ot("WebGLProgram.getParameters:",y.precision,"not supported, using",H,"instead."));let q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,et=q!==void 0?q.length:0,lt=0;C.morphAttributes.position!==void 0&&(lt=1),C.morphAttributes.normal!==void 0&&(lt=2),C.morphAttributes.color!==void 0&&(lt=3);let It,W,P,vt;if(Z){let gt=Ji[Z];It=gt.vertexShader,W=gt.fragmentShader}else{It=y.vertexShader,W=y.fragmentShader;let gt=o.getVertexShaderStage(y),ee=o.getFragmentShaderStage(y);o.update(y,gt,ee),P=gt.id,vt=ee.id}let Tt=s.getRenderTarget(),ct=s.state.buffers.depth.getReversed(),tt=N.isInstancedMesh===!0,St=N.isBatchedMesh===!0,At=!!y.map,kt=!!y.matcap,Jt=!!G,zt=Jt&&G.isPMREMTexture===!0,Te=!!y.aoMap,de=!!y.lightMap,Xe=!!y.bumpMap&&y.wireframe===!1,ye=!!y.normalMap,fe=!!y.displacementMap,se=!!y.emissiveMap,De=!!y.metalnessMap,ei=!!y.roughnessMap,ii=y.anisotropy>0,B=y.clearcoat>0,Ne=y.diffuseRoughness>0,re=y.dispersion>0,ae=y.retroreflectivity>0,mt=y.iridescence>0,pe=y.sheen>0,Nt=y.transmission>0,Pt=ii&&!!y.anisotropyMap,A=B&&!!y.clearcoatMap,S=B&&!!y.clearcoatNormalMap,X=B&&!!y.clearcoatRoughnessMap,ut=Ne&&!!y.diffuseRoughnessMap,rt=mt&&!!y.iridescenceMap,dt=mt&&!!y.iridescenceThicknessMap,xt=pe&&!!y.sheenColorMap,Q=pe&&!!y.sheenRoughnessMap,it=!!y.specularMap,ft=!!y.specularColorMap,I=!!y.specularIntensityMap,nt=Nt&&!!y.transmissionMap,D=Nt&&!!y.thicknessMap,J=!!y.gradientMap,st=!!y.alphaMap,j=y.alphaTest>0,ht=!!y.alphaHash,Et=!!y.extensions,at=Zi;y.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(at=s.toneMapping);let Mt=zt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ut={shaderID:Z,shaderType:y.type,shaderName:y.name,vertexShader:It,fragmentShader:W,defines:y.defines,customVertexShaderID:P,customFragmentShaderID:vt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:H,batching:St,batchingColor:St&&N._colorsTexture!==null,instancing:tt,instancingColor:tt&&N.instanceColor!==null,instancingMorph:tt&&N.morphTexture!==null,outputColorSpace:Tt===null?s.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:At,matcap:kt,envMap:Jt,envMapMode:Jt&&G.mapping,envMapPMREM:zt,envMapMaxLod:zt?Mt.length-1:null,envMapSize:zt?Mt[0].width:null,aoMap:Te,lightMap:de,bumpMap:Xe,normalMap:ye,displacementMap:fe,emissiveMap:se,normalMapObjectSpace:ye&&y.normalMapType===sd,normalMapTangentSpace:ye&&y.normalMapType===sl,packedNormalMap:ye&&y.normalMapType===sl&&gv(y.normalMap.format),metalnessMap:De,roughnessMap:ei,anisotropy:ii,anisotropyMap:Pt,clearcoat:B,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:X,diffuseRoughness:Ne,diffuseRoughnessMap:ut,dispersion:re,retroreflection:ae,iridescence:mt,iridescenceMap:rt,iridescenceThicknessMap:dt,sheen:pe,sheenColorMap:xt,sheenRoughnessMap:Q,specularMap:it,specularColorMap:ft,specularIntensityMap:I,transmission:Nt,transmissionMap:nt,thicknessMap:D,gradientMap:J,opaque:y.transparent===!1&&y.blending===Os&&y.alphaToCoverage===!1,alphaMap:st,alphaTest:j,alphaHash:ht,combine:y.combine,mapUv:At&&p(y.map.channel),aoMapUv:Te&&p(y.aoMap.channel),lightMapUv:de&&p(y.lightMap.channel),bumpMapUv:Xe&&p(y.bumpMap.channel),normalMapUv:ye&&p(y.normalMap.channel),displacementMapUv:fe&&p(y.displacementMap.channel),emissiveMapUv:se&&p(y.emissiveMap.channel),metalnessMapUv:De&&p(y.metalnessMap.channel),roughnessMapUv:ei&&p(y.roughnessMap.channel),anisotropyMapUv:Pt&&p(y.anisotropyMap.channel),clearcoatMapUv:A&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(y.sheenRoughnessMap.channel),specularMapUv:it&&p(y.specularMap.channel),specularColorMapUv:ft&&p(y.specularColorMap.channel),specularIntensityMapUv:I&&p(y.specularIntensityMap.channel),transmissionMapUv:nt&&p(y.transmissionMap.channel),thicknessMapUv:D&&p(y.thicknessMap.channel),alphaMapUv:st&&p(y.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ye||ii),vertexNormals:!!C.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!C.attributes.uv&&(At||st),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||C.attributes.normal===void 0&&ye===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ct,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:lt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:F.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:at,decodeVideoTexture:At&&y.map.isVideoTexture===!0&&te.getTransfer(y.map.colorSpace)===he,decodeVideoTextureEmissive:se&&y.emissiveMap.isVideoTexture===!0&&te.getTransfer(y.emissiveMap.colorSpace)===he,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ci,flipSided:y.side===ti,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Et&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&y.extensions.multiDraw===!0||St)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ut.vertexUv1s=c.has(1),Ut.vertexUv2s=c.has(2),Ut.vertexUv3s=c.has(3),c.clear(),Ut}function x(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)T.push(L),T.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(g(T,y),m(T,y),T.push(s.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function g(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function m(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let T=d[y.type],L;if(T){let R=Ji[T];L=al.clone(R.uniforms)}else L=y.uniforms;return L}function M(y,T){let L=h.get(T);return L!==void 0?++L.usedTimes:(L=new pv(s,T,y,n),l.push(L),h.set(T,L)),L}function _(y){if(--y.usedTimes===0){let T=l.indexOf(y);l[T]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function b(y){o.remove(y)}function w(){o.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:_,releaseShaderCache:b,programs:l,dispose:w}}function vv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function yv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Hd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Vd(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,f,x,g,m){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:p,material:f,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},s[t]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=f,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=g,v.group=m),t++,v}function c(d,p,f,x,g,m,v){v.reversedDepth===!0&&(g=-g);let M=o(d,p,f,x,g,m);f.transmission>0?i.push(M):f.transparent===!0?n.push(M):e.push(M)}function l(d,p,f,x,g,m){let v=o(d,p,f,x,g,m);f.transmission>0?i.unshift(v):f.transparent===!0?n.unshift(v):e.unshift(v)}function h(d,p){e.length>1&&e.sort(d||yv),i.length>1&&i.sort(p||Hd),n.length>1&&n.sort(p||Hd)}function u(){for(let d=t,p=s.length;d<p;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:c,unshift:l,finish:u,sort:h}}function _v(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Vd,s.set(i,[a])):n>=r.length?(a=new Vd,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Mv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Bt};break;case"SpotLight":e={position:new U,direction:new U,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function bv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Sv=0;function wv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Tv(s){let t=new Mv,e=bv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let n=new U,r=new ue,a=new ue;function o(l){let h=0,u=0,d=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let p=0,f=0,x=0,g=0,m=0,v=0,M=0,_=0,b=0,w=0,y=0,T=0,L=0,R=0;l.sort(wv);for(let F=0,k=l.length;F<k;F++){let C=l[F],z=C.color,V=C.intensity,G=C.distance,Z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Dn?Z=C.shadow.map.texture:Z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=z.r*V,u+=z.g*V,d+=z.b*V;else if(C.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(C.sh.coefficients[H],V);R++}else if(C.isSunLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,et=e.get(C);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[f]=et,i.sunShadowMap[f]=Z;let lt=q.getViewportCount();for(let It=0;It<lt;It++)i.sunShadowMatrix[x+It]=q.getMatrix(It),i.sunShadowCascade[x+It]=q._cascadeData[It];x+=lt,f++}i.sun[p]=H,p++}else if(C.isDirectionalLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,et=e.get(C);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,i.directionalShadow[g]=et,i.directionalShadowMap[g]=Z,i.directionalShadowMatrix[g]=C.shadow.matrix,b++}i.directional[g]=H,g++}else if(C.isSpotLight){let H=t.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(z).multiplyScalar(V),H.distance=G,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,i.spot[v]=H;let q=C.shadow;if(C.map&&(i.spotLightMap[T]=C.map,T++,q.updateMatrices(C),C.castShadow&&L++),i.spotLightMatrix[v]=q.matrix,C.castShadow){let et=e.get(C);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,i.spotShadow[v]=et,i.spotShadowMap[v]=Z,y++}v++}else if(C.isRectAreaLight){let H=t.get(C);H.color.copy(z).multiplyScalar(V),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),i.rectArea[M]=H,M++}else if(C.isPointLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let q=C.shadow,et=e.get(C);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,et.shadowCameraNear=q.camera.near,et.shadowCameraFar=q.camera.far,i.pointShadow[m]=et,i.pointShadowMap[m]=Z,i.pointShadowMatrix[m]=C.shadow.matrix,w++}i.point[m]=H,m++}else if(C.isHemisphereLight){let H=t.get(C);H.skyColor.copy(C.color).multiplyScalar(V),H.groundColor.copy(C.groundColor).multiplyScalar(V),i.hemi[_]=H,_++}}M>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let N=i.hash;(N.sunLength!==p||N.directionalLength!==g||N.pointLength!==m||N.spotLength!==v||N.rectAreaLength!==M||N.hemiLength!==_||N.numSunShadows!==f||N.numDirectionalShadows!==b||N.numPointShadows!==w||N.numSpotShadows!==y||N.numSpotMaps!==T||N.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=g,i.spot.length=v,i.rectArea.length=M,i.point.length=m,i.hemi.length=_,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+T-L,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,N.sunLength=p,N.directionalLength=g,N.pointLength=m,N.spotLength=v,N.rectAreaLength=M,N.hemiLength=_,N.numSunShadows=f,N.numDirectionalShadows=b,N.numPointShadows=w,N.numSpotShadows=y,N.numSpotMaps=T,N.numLightProbes=R,i.version=Sv++)}function c(l,h){let u=0,d=0,p=0,f=0,x=0,g=0,m=h.matrixWorldInverse;for(let v=0,M=l.length;v<M;v++){let _=l[v];if(_.isSunLight){let b=i.sun[u];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),u++}else if(_.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(m),d++}else if(_.isSpotLight){let b=i.spot[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let b=i.point[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let b=i.hemi[g];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function Gd(s){let t=new Tv(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function c(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Ev(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Gd(s),t.set(n,[o])):r>=a.length?(o=new Gd(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rv=`uniform sampler2D shadow_pass;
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
}`,Cv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Lv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Wd=new ue,Yr=new U,hh=new U;function Pv(s,t,e){let i=new En,n=new $t,r=new $t,a=new xe,o=new no,c=new so,l={},h=e.maxTextureSize,u={[Pn]:ti,[ti]:Pn,[ci]:ci},d=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:Av,fragmentShader:Rv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new ce;f.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new qt(f,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jn;let m=this.type;this.render=function(w,y,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Fu&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jn);let L=s.getRenderTarget(),R=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),F=s.state;F.setBlending(jn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=m!==this.type;k&&y.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(z=>z.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,z=w.length;C<z;C++){let V=w[C],G=V.shadow;if(G===void 0){Ot("WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let Z=G.getFrameExtents();n.multiply(Z),r.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/Z.x),n.x=r.x*Z.x,G.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/Z.y),n.y=r.y*Z.y,G.mapSize.y=r.y));let H=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=H,G.map===null||k===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Us){if(V.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new pi(n.x,n.y,{format:Dn,type:zi,minFilter:ge,magFilter:ge,generateMipmaps:!1}),G.map.texture.name=V.name+".shadowMap",G.map.depthTexture=new un(n.x,n.y,Ri),G.map.depthTexture.name=V.name+".shadowMapDepth",G.map.depthTexture.format=an,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ye,G.map.depthTexture.magFilter=Ye}else V.isPointLight?(G.map=new Kr(n.x),G.map.depthTexture=new Sr(n.x,ki)):(G.map=new pi(n.x,n.y),G.map.depthTexture=new un(n.x,n.y,ki)),G.map.depthTexture.name=V.name+".shadowMap",G.map.depthTexture.format=an,this.type===Jn?(G.map.depthTexture.compareFunction=H?Zc:Yc,G.map.depthTexture.minFilter=ge,G.map.depthTexture.magFilter=ge):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ye,G.map.depthTexture.magFilter=Ye);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);let q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();V.isPointLight!==!0&&G.updateMatrices(V,T);let et=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:T.layers;for(let lt=0;lt<q;lt++){let It=G.getCamera(lt);if(V.isPointLight){let W=G.camera,P=G.matrix,vt=V.distance||W.far;vt!==W.far&&(W.far=vt,W.updateProjectionMatrix()),Yr.setFromMatrixPosition(V.matrixWorld),W.position.copy(Yr),hh.copy(W.position),hh.add(Cv[lt]),W.up.copy(Lv[lt]),W.lookAt(hh),W.updateMatrixWorld(),P.makeTranslation(-Yr.x,-Yr.y,-Yr.z),Wd.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Wd,W.coordinateSystem,W.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,lt),s.clear();else{lt===0&&(s.setRenderTarget(G.map),s.clear());let W=G.getViewport(lt);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),F.viewport(a)}i=G.getFrustum(lt),_(y,T,It,V,et,this.type)}G.isPointLightShadow!==!0&&this.type===Us&&v(G,T),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(L,R,N)};function v(w,y){let T=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new pi(n.x,n.y,{format:Dn,type:zi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(y,null,T,d,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(y,null,T,p,x,null)}function M(w,y,T,L){let R=null,N=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)R=N;else if(R=T.isPointLight===!0?c:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let F=R.uuid,k=y.uuid,C=l[F];C===void 0&&(C={},l[F]=C);let z=C[k];z===void 0&&(z=R.clone(),C[k]=z,y.addEventListener("dispose",b)),R=z}if(R.visible=y.visible,R.wireframe=y.wireframe,L===Us?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:u[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=s.properties.get(R);F.light=T}return R}function _(w,y,T,L,R,N){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===Us)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let C=t.update(w),z=w.material;if(Array.isArray(z)){let V=C.groups;for(let G=0,Z=V.length;G<Z;G++){let H=V[G],q=z[H.materialIndex];if(q&&q.visible){let et=M(w,q,L,N);w.onBeforeShadow(s,w,y,T,C,et,H),s.renderBufferDirect(T,null,C,et,w,H),w.onAfterShadow(s,w,y,T,C,et,H)}}}else if(z.visible){let V=M(w,z,L,N);w.onBeforeShadow(s,w,y,T,C,V,null),s.renderBufferDirect(T,null,C,V,w,null),w.onAfterShadow(s,w,y,T,C,V,null)}}let k=w.children;for(let C=0,z=k.length;C<z;C++)_(k[C],y,T,L,R,N)}function b(w){w.target.removeEventListener("dispose",b);for(let T in l){let L=l[T],R=w.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function Iv(s,t){function e(){let I=!1,nt=new xe,D=null,J=new xe(0,0,0,0);return{setMask:function(st){D!==st&&!I&&(s.colorMask(st,st,st,st),D=st)},setLocked:function(st){I=st},setClear:function(st,j,ht,Et,at){at===!0&&(st*=Et,j*=Et,ht*=Et),nt.set(st,j,ht,Et),J.equals(nt)===!1&&(s.clearColor(st,j,ht,Et),J.copy(nt))},reset:function(){I=!1,D=null,J.set(-1,0,0,0)}}}function i(){let I=!1,nt=!1,D=null,J=null,st=null;return{setReversed:function(j){if(nt!==j){let ht=t.get("EXT_clip_control");j?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT),nt=j;let Et=st;st=null,this.setClear(Et)}},getReversed:function(){return nt},setTest:function(j){j?ct(s.DEPTH_TEST):tt(s.DEPTH_TEST)},setMask:function(j){D!==j&&!I&&(s.depthMask(j),D=j)},setFunc:function(j){if(nt&&(j=md[j]),J!==j){switch(j){case za:s.depthFunc(s.NEVER);break;case Ha:s.depthFunc(s.ALWAYS);break;case Va:s.depthFunc(s.LESS);break;case Ts:s.depthFunc(s.LEQUAL);break;case Ga:s.depthFunc(s.EQUAL);break;case Wa:s.depthFunc(s.GEQUAL);break;case Xa:s.depthFunc(s.GREATER);break;case qa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=j}},setLocked:function(j){I=j},setClear:function(j){st!==j&&(st=j,nt&&(j=1-j),s.clearDepth(j))},reset:function(){I=!1,D=null,J=null,st=null,nt=!1}}}function n(){let I=!1,nt=null,D=null,J=null,st=null,j=null,ht=null,Et=null,at=null;return{setTest:function(Mt){I||(Mt?ct(s.STENCIL_TEST):tt(s.STENCIL_TEST))},setMask:function(Mt){nt!==Mt&&!I&&(s.stencilMask(Mt),nt=Mt)},setFunc:function(Mt,Ut,gt){(D!==Mt||J!==Ut||st!==gt)&&(s.stencilFunc(Mt,Ut,gt),D=Mt,J=Ut,st=gt)},setOp:function(Mt,Ut,gt){(j!==Mt||ht!==Ut||Et!==gt)&&(s.stencilOp(Mt,Ut,gt),j=Mt,ht=Ut,Et=gt)},setLocked:function(Mt){I=Mt},setClear:function(Mt){at!==Mt&&(s.clearStencil(Mt),at=Mt)},reset:function(){I=!1,nt=null,D=null,J=null,st=null,j=null,ht=null,Et=null,at=null}}}let r=new e,a=new i,o=new n,c={},l=new WeakMap,h={},u={},d={},p=new WeakMap,f=[],x=null,g=!1,m=null,v=null,M=null,_=null,b=null,w=null,y=null,T=new Bt(0,0,0),L=0,R=!1,N=null,F=null,k=null,C=null,z=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Z=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=Z>=2);let q=null,et={},lt=s.getParameter(s.SCISSOR_BOX),It=s.getParameter(s.VIEWPORT),W=new xe().fromArray(lt),P=new xe().fromArray(It);function vt(I,nt,D,J){let st=new Uint8Array(4),j=s.createTexture();s.bindTexture(I,j),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ht=0;ht<D;ht++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(nt,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,st):s.texImage2D(nt+ht,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,st);return j}let Tt={};Tt[s.TEXTURE_2D]=vt(s.TEXTURE_2D,s.TEXTURE_2D,1),Tt[s.TEXTURE_CUBE_MAP]=vt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[s.TEXTURE_2D_ARRAY]=vt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Tt[s.TEXTURE_3D]=vt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(s.DEPTH_TEST),a.setFunc(Ts),Xe(!1),ye(Rc),ct(s.CULL_FACE),Te(jn);function ct(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function tt(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function St(I,nt){return d[I]!==nt?(s.bindFramebuffer(I,nt),d[I]=nt,I===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=nt),I===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=nt),!0):!1}function At(I,nt){let D=f,J=!1;if(I){D=p.get(nt),D===void 0&&(D=[],p.set(nt,D));let st=I.textures;if(D.length!==st.length||D[0]!==s.COLOR_ATTACHMENT0){for(let j=0,ht=st.length;j<ht;j++)D[j]=s.COLOR_ATTACHMENT0+j;D.length=st.length,J=!0}}else D[0]!==s.BACK&&(D[0]=s.BACK,J=!0);J&&s.drawBuffers(D)}function kt(I){return x!==I?(s.useProgram(I),x=I,!0):!1}let Jt={[Qn]:s.FUNC_ADD,[Ou]:s.FUNC_SUBTRACT,[Bu]:s.FUNC_REVERSE_SUBTRACT};Jt[ku]=s.MIN,Jt[zu]=s.MAX;let zt={[Hu]:s.ZERO,[Vu]:s.ONE,[Gu]:s.SRC_COLOR,[Ic]:s.SRC_ALPHA,[Zu]:s.SRC_ALPHA_SATURATE,[$u]:s.DST_COLOR,[Xu]:s.DST_ALPHA,[Wu]:s.ONE_MINUS_SRC_COLOR,[Dc]:s.ONE_MINUS_SRC_ALPHA,[Yu]:s.ONE_MINUS_DST_COLOR,[qu]:s.ONE_MINUS_DST_ALPHA,[Ku]:s.CONSTANT_COLOR,[Ju]:s.ONE_MINUS_CONSTANT_COLOR,[ju]:s.CONSTANT_ALPHA,[Qu]:s.ONE_MINUS_CONSTANT_ALPHA};function Te(I,nt,D,J,st,j,ht,Et,at,Mt){if(I===jn){g===!0&&(tt(s.BLEND),g=!1);return}if(g===!1&&(ct(s.BLEND),g=!0),I!==Uu){if(I!==m||Mt!==R){if((v!==Qn||b!==Qn)&&(s.blendEquation(s.FUNC_ADD),v=Qn,b=Qn),Mt)switch(I){case Os:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Cc:s.blendFunc(s.ONE,s.ONE);break;case Lc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Pc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Gt("WebGLState: Invalid blending: ",I);break}else switch(I){case Os:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Cc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Lc:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pc:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",I);break}M=null,_=null,w=null,y=null,T.set(0,0,0),L=0,m=I,R=Mt}return}st=st||nt,j=j||D,ht=ht||J,(nt!==v||st!==b)&&(s.blendEquationSeparate(Jt[nt],Jt[st]),v=nt,b=st),(D!==M||J!==_||j!==w||ht!==y)&&(s.blendFuncSeparate(zt[D],zt[J],zt[j],zt[ht]),M=D,_=J,w=j,y=ht),(Et.equals(T)===!1||at!==L)&&(s.blendColor(Et.r,Et.g,Et.b,at),T.copy(Et),L=at),m=I,R=!1}function de(I,nt){I.side===ci?tt(s.CULL_FACE):ct(s.CULL_FACE);let D=I.side===ti;nt&&(D=!D),Xe(D),I.blending===Os&&I.transparent===!1?Te(jn):Te(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let J=I.stencilWrite;o.setTest(J),J&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),se(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):tt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(I){N!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),N=I)}function ye(I){I!==Du?(ct(s.CULL_FACE),I!==F&&(I===Rc?s.cullFace(s.BACK):I===Nu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):tt(s.CULL_FACE),F=I}function fe(I){I!==k&&(G&&s.lineWidth(I),k=I)}function se(I,nt,D){I?(ct(s.POLYGON_OFFSET_FILL),(C!==nt||z!==D)&&(C=nt,z=D,a.getReversed()&&(nt=-nt,D=-D),s.polygonOffset(nt,D))):tt(s.POLYGON_OFFSET_FILL)}function De(I){I?ct(s.SCISSOR_TEST):tt(s.SCISSOR_TEST)}function ei(I){I===void 0&&(I=s.TEXTURE0+V-1),q!==I&&(s.activeTexture(I),q=I)}function ii(I,nt,D){D===void 0&&(q===null?D=s.TEXTURE0+V-1:D=q);let J=et[D];J===void 0&&(J={type:void 0,texture:void 0},et[D]=J),(J.type!==I||J.texture!==nt)&&(q!==D&&(s.activeTexture(D),q=D),s.bindTexture(I,nt||Tt[I]),J.type=I,J.texture=nt)}function B(){let I=et[q];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Ne(){try{s.compressedTexImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function re(){try{s.compressedTexImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function ae(){try{s.texSubImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function mt(){try{s.texSubImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function pe(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function Nt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function Pt(){try{s.texStorage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function A(){try{s.texStorage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function S(){try{s.texImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function X(){try{s.texImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function ut(I){return u[I]!==void 0?u[I]:s.getParameter(I)}function rt(I,nt){u[I]!==nt&&(s.pixelStorei(I,nt),u[I]=nt)}function dt(I){W.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),W.copy(I))}function xt(I){P.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),P.copy(I))}function Q(I,nt){let D=l.get(nt);D===void 0&&(D=new WeakMap,l.set(nt,D));let J=D.get(I);J===void 0&&(J=s.getUniformBlockIndex(nt,I.name),s.uniformBlockBinding(nt,J,J),D.set(I,J))}function it(I,nt,D){let st=l.get(nt).get(I);c[st]!==D&&(s.bindBufferBase(s.UNIFORM_BUFFER,st,D),c[st]=D)}function ft(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,et={},d={},c={},p=new WeakMap,f=[],x=null,g=!1,m=null,v=null,M=null,_=null,b=null,w=null,y=null,T=new Bt(0,0,0),L=0,R=!1,N=null,F=null,k=null,C=null,z=null,W.set(0,0,s.canvas.width,s.canvas.height),P.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:tt,bindFramebuffer:St,drawBuffers:At,useProgram:kt,setBlending:Te,setMaterial:de,setFlipSided:Xe,setCullFace:ye,setLineWidth:fe,setPolygonOffset:se,setScissorTest:De,activeTexture:ei,bindTexture:ii,unbindTexture:B,compressedTexImage2D:Ne,compressedTexImage3D:re,texImage2D:S,texImage3D:X,pixelStorei:rt,getParameter:ut,updateUBOMapping:Q,uniformBlockBinding:it,texStorage2D:Pt,texStorage3D:A,texSubImage2D:ae,texSubImage3D:mt,compressedTexSubImage2D:pe,compressedTexSubImage3D:Nt,scissor:dt,viewport:xt,reset:ft}}function Dv(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $t,h=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,x=new FinalizationRegistry(A=>f.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,S){return g?new OffscreenCanvas(A,S):As("canvas")}function v(A,S,X){let ut=1,rt=Pt(A);if((rt.width>X||rt.height>X)&&(ut=X/Math.max(rt.width,rt.height)),ut<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let dt=Math.floor(ut*rt.width),xt=Math.floor(ut*rt.height);d===void 0&&(d=m(dt,xt));let Q=S?m(dt,xt):d;return Q.width=dt,Q.height=xt,Q.getContext("2d").drawImage(A,0,0,dt,xt),Ot("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+dt+"x"+xt+")."),Q}else return"data"in A&&Ot("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),A;return A}function M(A){return A.generateMipmaps}function _(A){s.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(A,S,X,ut,rt,dt=!1){if(A!==null){if(s[A]!==void 0)return s[A];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let xt;ut&&(xt=t.get("EXT_texture_norm16"),xt||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=S;if(S===s.RED&&(X===s.FLOAT&&(Q=s.R32F),X===s.HALF_FLOAT&&(Q=s.R16F),X===s.UNSIGNED_BYTE&&(Q=s.R8),X===s.UNSIGNED_SHORT&&xt&&(Q=xt.R16_EXT),X===s.SHORT&&xt&&(Q=xt.R16_SNORM_EXT)),S===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.R8UI),X===s.UNSIGNED_SHORT&&(Q=s.R16UI),X===s.UNSIGNED_INT&&(Q=s.R32UI),X===s.BYTE&&(Q=s.R8I),X===s.SHORT&&(Q=s.R16I),X===s.INT&&(Q=s.R32I)),S===s.RG&&(X===s.FLOAT&&(Q=s.RG32F),X===s.HALF_FLOAT&&(Q=s.RG16F),X===s.UNSIGNED_BYTE&&(Q=s.RG8),X===s.UNSIGNED_SHORT&&xt&&(Q=xt.RG16_EXT),X===s.SHORT&&xt&&(Q=xt.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RG8UI),X===s.UNSIGNED_SHORT&&(Q=s.RG16UI),X===s.UNSIGNED_INT&&(Q=s.RG32UI),X===s.BYTE&&(Q=s.RG8I),X===s.SHORT&&(Q=s.RG16I),X===s.INT&&(Q=s.RG32I)),S===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),X===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),X===s.UNSIGNED_INT&&(Q=s.RGB32UI),X===s.BYTE&&(Q=s.RGB8I),X===s.SHORT&&(Q=s.RGB16I),X===s.INT&&(Q=s.RGB32I)),S===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),X===s.UNSIGNED_INT&&(Q=s.RGBA32UI),X===s.BYTE&&(Q=s.RGBA8I),X===s.SHORT&&(Q=s.RGBA16I),X===s.INT&&(Q=s.RGBA32I)),S===s.RGB&&(X===s.UNSIGNED_SHORT&&xt&&(Q=xt.RGB16_EXT),X===s.SHORT&&xt&&(Q=xt.RGB16_SNORM_EXT),X===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),S===s.RGBA){let it=dt?fr:te.getTransfer(rt);X===s.FLOAT&&(Q=s.RGBA32F),X===s.HALF_FLOAT&&(Q=s.RGBA16F),X===s.UNSIGNED_BYTE&&(Q=it===he?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT&&xt&&(Q=xt.RGBA16_EXT),X===s.SHORT&&xt&&(Q=xt.RGBA16_SNORM_EXT),X===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(A,S){let X;return A?S===null||S===ki||S===es?X=s.DEPTH24_STENCIL8:S===Ri?X=s.DEPTH32F_STENCIL8:S===ks&&(X=s.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ki||S===es?X=s.DEPTH_COMPONENT24:S===Ri?X=s.DEPTH_COMPONENT32F:S===ks&&(X=s.DEPTH_COMPONENT16),X}function T(A,S){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ye&&A.minFilter!==ge?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function L(A){let S=new WeakRef(A);i.get(A).__ref=S,f.add(S),x.register(A,S,S)}function R(A){let S=i.get(A).__ref;S!==void 0&&(f.delete(S),x.unregister(S))}function N(A){k(A.target)}function F(A){C(A.target)}function k(A){A.removeEventListener("dispose",N),R(A),V(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function C(A){A.removeEventListener("dispose",F),R(A),Z(A)}function z(){for(let A of f){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?C(S):k(S))}f.clear(),u.clear()}function V(A){let S=i.get(A);if(S.__webglInit===void 0)return;let X=A.source,ut=p.get(X);if(ut){let rt=ut[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&G(A),Object.keys(ut).length===0&&p.delete(X)}i.remove(A)}function G(A){let S=i.get(A);s.deleteTexture(S.__webglTexture);let X=A.source,ut=p.get(X);delete ut[S.__cacheKey],a.memory.textures--}function Z(A){let S=i.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let X=A.depthTexture;if(X&&X.renderTarget===A&&k(X),A.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(S.__webglFramebuffer[rt]))for(let dt=0;dt<S.__webglFramebuffer[rt].length;dt++)s.deleteFramebuffer(S.__webglFramebuffer[rt][dt]);else s.deleteFramebuffer(S.__webglFramebuffer[rt]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[rt])}else{if(Array.isArray(S.__webglFramebuffer))for(let rt=0;rt<S.__webglFramebuffer.length;rt++)s.deleteFramebuffer(S.__webglFramebuffer[rt]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let rt=0;rt<S.__webglColorRenderbuffer.length;rt++)S.__webglColorRenderbuffer[rt]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[rt]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ut=A.textures;for(let rt=0,dt=ut.length;rt<dt;rt++){let xt=i.get(ut[rt]);xt.__webglTexture&&(s.deleteTexture(xt.__webglTexture),a.memory.textures--),i.remove(ut[rt])}i.remove(A)}let H=0;function q(){H=0}function et(){return H}function lt(A){H=A}function It(){let A=H;return A>=n.maxTextures&&Ot("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),H+=1,A}function W(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function P(A,S){let X=i.get(A);if(A.isVideoTexture&&pe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&X.__version!==A.version){let ut=A.image;if(ut===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{de(X,A,S);return}}else A.isExternalTexture&&(X.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+S)}function vt(A,S){let X=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){de(X,A,S);return}else A.isExternalTexture&&(X.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+S)}function Tt(A,S){let X=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){de(X,A,S);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+S)}function ct(A,S){let X=i.get(A);if(A.version>0&&X.__version!==A.version){Xe(X,A,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+S)}let tt={[Sn]:s.REPEAT,[fi]:s.CLAMP_TO_EDGE,[$a]:s.MIRRORED_REPEAT},St={[Ye]:s.NEAREST,[id]:s.NEAREST_MIPMAP_NEAREST,[zr]:s.NEAREST_MIPMAP_LINEAR,[ge]:s.LINEAR,[Mo]:s.LINEAR_MIPMAP_NEAREST,[Ze]:s.LINEAR_MIPMAP_LINEAR},At={[ad]:s.NEVER,[Kc]:s.ALWAYS,[od]:s.LESS,[Yc]:s.LEQUAL,[ld]:s.EQUAL,[Zc]:s.GEQUAL,[cd]:s.GREATER,[hd]:s.NOTEQUAL};function kt(A,S){if(S.type===Ri&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ge||S.magFilter===Mo||S.magFilter===zr||S.magFilter===Ze||S.minFilter===ge||S.minFilter===Mo||S.minFilter===zr||S.minFilter===Ze)&&Ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,tt[S.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,tt[S.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,tt[S.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,St[S.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,St[S.minFilter]),S.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,At[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ye||S.minFilter!==zr&&S.minFilter!==Ze||S.type===Ri&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Jt(A,S){let X=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",N),L(S));let ut=S.source,rt=p.get(ut);rt===void 0&&(rt={},p.set(ut,rt));let dt=W(S);if(dt!==A.__cacheKey){rt[dt]===void 0&&(rt[dt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),rt[dt].usedTimes++;let xt=rt[A.__cacheKey];xt!==void 0&&(rt[A.__cacheKey].usedTimes--,xt.usedTimes===0&&G(S)),A.__cacheKey=dt,A.__webglTexture=rt[dt].texture}return X}function zt(A,S,X){return Math.floor(Math.floor(A/X)/S)}function Te(A,S,X,ut){let dt=A.updateRanges;if(dt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,X,ut,S.data);else{dt.sort((I,nt)=>I.start-nt.start);let xt=0;for(let I=1;I<dt.length;I++){let nt=dt[xt],D=dt[I],J=nt.start+nt.count,st=zt(D.start,S.width,4),j=zt(nt.start,S.width,4);D.start<=J+1&&st===j&&zt(D.start+D.count-1,S.width,4)===st?nt.count=Math.max(nt.count,D.start+D.count-nt.start):(++xt,dt[xt]=D)}dt.length=xt+1;let Q=e.getParameter(s.UNPACK_ROW_LENGTH),it=e.getParameter(s.UNPACK_SKIP_PIXELS),ft=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let I=0,nt=dt.length;I<nt;I++){let D=dt[I],J=Math.floor(D.start/4),st=Math.ceil(D.count/4),j=J%S.width,ht=Math.floor(J/S.width),Et=st,at=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,j),e.pixelStorei(s.UNPACK_SKIP_ROWS,ht),e.texSubImage2D(s.TEXTURE_2D,0,j,ht,Et,at,X,ut,S.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,it),e.pixelStorei(s.UNPACK_SKIP_ROWS,ft)}}function de(A,S,X){let ut=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ut=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ut=s.TEXTURE_3D);let rt=Jt(A,S),dt=S.source;e.bindTexture(ut,A.__webglTexture,s.TEXTURE0+X);let xt=i.get(dt);if(dt.version!==xt.__version||rt===!0){if(e.activeTexture(s.TEXTURE0+X),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let at=te.getPrimaries(te.workingColorSpace),Mt=S.colorSpace===pn?null:te.getPrimaries(S.colorSpace),Ut=S.colorSpace===pn||at===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let it=v(S.image,!1,n.maxTextureSize);it=Nt(S,it);let ft=r.convert(S.format,S.colorSpace),I=r.convert(S.type),nt=w(S.internalFormat,ft,I,S.normalized,S.colorSpace,S.isVideoTexture);kt(ut,S);let D,J=S.mipmaps,st=S.isVideoTexture!==!0,j=xt.__version===void 0||rt===!0,ht=dt.dataReady,Et=T(S,it);if(S.isDepthTexture)nt=y(S.format===fn,S.type),j&&(st?e.texStorage2D(s.TEXTURE_2D,1,nt,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,nt,it.width,it.height,0,ft,I,null));else if(S.isDataTexture)if(J.length>0){st&&j&&e.texStorage2D(s.TEXTURE_2D,Et,nt,J[0].width,J[0].height);for(let at=0,Mt=J.length;at<Mt;at++)D=J[at],st?ht&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,D.width,D.height,ft,I,D.data):e.texImage2D(s.TEXTURE_2D,at,nt,D.width,D.height,0,ft,I,D.data);S.generateMipmaps=!1}else st?(j&&e.texStorage2D(s.TEXTURE_2D,Et,nt,it.width,it.height),ht&&Te(S,it,ft,I)):e.texImage2D(s.TEXTURE_2D,0,nt,it.width,it.height,0,ft,I,it.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){st&&j&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Et,nt,J[0].width,J[0].height,it.depth);for(let at=0,Mt=J.length;at<Mt;at++)if(D=J[at],S.format!==ke)if(ft!==null)if(st){if(ht)if(S.layerUpdates.size>0){let Ut=nh(D.width,D.height,S.format,S.type);for(let gt of S.layerUpdates){let ee=D.data.subarray(gt*Ut/D.data.BYTES_PER_ELEMENT,(gt+1)*Ut/D.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,gt,D.width,D.height,1,ft,ee)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,D.width,D.height,it.depth,ft,D.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,nt,D.width,D.height,it.depth,0,D.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?ht&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,D.width,D.height,it.depth,ft,I,D.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,nt,D.width,D.height,it.depth,0,ft,I,D.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{st&&j&&e.texStorage2D(s.TEXTURE_2D,Et,nt,J[0].width,J[0].height);for(let at=0,Mt=J.length;at<Mt;at++)D=J[at],S.format!==ke?ft!==null?st?ht&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,D.width,D.height,ft,D.data):e.compressedTexImage2D(s.TEXTURE_2D,at,nt,D.width,D.height,0,D.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?ht&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,D.width,D.height,ft,I,D.data):e.texImage2D(s.TEXTURE_2D,at,nt,D.width,D.height,0,ft,I,D.data)}else if(S.isDataArrayTexture)if(st){if(j&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Et,nt,it.width,it.height,it.depth),ht)if(S.layerUpdates.size>0){let at=nh(it.width,it.height,S.format,S.type);for(let Mt of S.layerUpdates){let Ut=it.data.subarray(Mt*at/it.data.BYTES_PER_ELEMENT,(Mt+1)*at/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Mt,it.width,it.height,1,ft,I,Ut)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ft,I,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,nt,it.width,it.height,it.depth,0,ft,I,it.data);else if(S.isData3DTexture)st?(j&&e.texStorage3D(s.TEXTURE_3D,Et,nt,it.width,it.height,it.depth),ht&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ft,I,it.data)):e.texImage3D(s.TEXTURE_3D,0,nt,it.width,it.height,it.depth,0,ft,I,it.data);else if(S.isFramebufferTexture){if(j)if(st)e.texStorage2D(s.TEXTURE_2D,Et,nt,it.width,it.height);else{let at=it.width,Mt=it.height;for(let Ut=0;Ut<Et;Ut++)e.texImage2D(s.TEXTURE_2D,Ut,nt,at,Mt,0,ft,I,null),at>>=1,Mt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in s){let at=s.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),it.parentNode!==at){at.appendChild(it),u.add(S),at.onpaint=Mt=>{let Ut=Mt.changedElements;for(let gt of u)Ut.includes(gt.image)&&(gt.needsUpdate=!0)},at.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,it);else{let Ut=s.RGBA,gt=s.RGBA,ee=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ut,gt,ee,it)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(J.length>0){if(st&&j){let at=Pt(J[0]);e.texStorage2D(s.TEXTURE_2D,Et,nt,at.width,at.height)}for(let at=0,Mt=J.length;at<Mt;at++)D=J[at],st?ht&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,ft,I,D):e.texImage2D(s.TEXTURE_2D,at,nt,ft,I,D);S.generateMipmaps=!1}else if(st){if(j){let at=Pt(it);e.texStorage2D(s.TEXTURE_2D,Et,nt,at.width,at.height)}ht&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,I,it)}else e.texImage2D(s.TEXTURE_2D,0,nt,ft,I,it);M(S)&&S.mipmapsAutoUpdate===!0&&_(ut),xt.__version=dt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Xe(A,S,X){if(S.image.length!==6)return;let ut=Jt(A,S),rt=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+X);let dt=i.get(rt);if(rt.version!==dt.__version||ut===!0){e.activeTexture(s.TEXTURE0+X);let xt=te.getPrimaries(te.workingColorSpace),Q=S.colorSpace===pn?null:te.getPrimaries(S.colorSpace),it=S.colorSpace===pn||xt===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let ft=S.isCompressedTexture||S.image[0].isCompressedTexture,I=S.image[0]&&S.image[0].isDataTexture,nt=[];for(let gt=0;gt<6;gt++)!ft&&!I?nt[gt]=v(S.image[gt],!0,n.maxCubemapSize):nt[gt]=I?S.image[gt].image:S.image[gt],nt[gt]=Nt(S,nt[gt]);let D=nt[0],J=r.convert(S.format,S.colorSpace),st=r.convert(S.type),j=w(S.internalFormat,J,st,S.normalized,S.colorSpace),ht=S.isVideoTexture!==!0,Et=dt.__version===void 0||ut===!0,at=rt.dataReady,Mt=T(S,D);kt(s.TEXTURE_CUBE_MAP,S);let Ut;if(S.isDepthTexture){if(j=y(S.format===fn,S.type),Et)if(ht)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,j,D.width,D.height);else for(let gt=0;gt<6;gt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,j,D.width,D.height,0,J,st,null)}else if(ft){ht&&Et&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Mt,j,D.width,D.height);for(let gt=0;gt<6;gt++){Ut=nt[gt].mipmaps;for(let ee=0;ee<Ut.length;ee++){let Ce=Ut[ee];S.format!==ke?J!==null?ht?at&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ee,0,0,Ce.width,Ce.height,J,Ce.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ee,j,Ce.width,Ce.height,0,Ce.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ee,0,0,Ce.width,Ce.height,J,st,Ce.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ee,j,Ce.width,Ce.height,0,J,st,Ce.data)}}}else{if(Ut=S.mipmaps,ht&&Et){Ut.length>0&&Mt++;let gt=Pt(nt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Mt,j,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(I){ht?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,nt[gt].width,nt[gt].height,J,st,nt[gt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,j,nt[gt].width,nt[gt].height,0,J,st,nt[gt].data);for(let ee=0;ee<Ut.length;ee++){let Ii=Ut[ee].image[gt].image;ht?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ee+1,0,0,Ii.width,Ii.height,J,st,Ii.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ee+1,j,Ii.width,Ii.height,0,J,st,Ii.data)}}else{ht?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,J,st,nt[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,j,J,st,nt[gt]);for(let ee=0;ee<Ut.length;ee++){let Ce=Ut[ee];ht?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ee+1,0,0,J,st,Ce.image[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ee+1,j,J,st,Ce.image[gt])}}}M(S)&&S.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),dt.__version=rt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ye(A,S,X,ut,rt,dt){let xt=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),it=w(X.internalFormat,xt,Q,X.normalized,X.colorSpace),ft=i.get(S),I=i.get(X);if(I.__renderTarget=S,!ft.__hasExternalTextures){let nt=Math.max(1,S.width>>dt),D=Math.max(1,S.height>>dt);rt===s.TEXTURE_3D||rt===s.TEXTURE_2D_ARRAY?e.texImage3D(rt,dt,it,nt,D,S.depth,0,xt,Q,null):e.texImage2D(rt,dt,it,nt,D,0,xt,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),mt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,rt,I.__webglTexture,0,ae(S)):(rt===s.TEXTURE_2D||rt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ut,rt,I.__webglTexture,dt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function fe(A,S,X){if(s.bindRenderbuffer(s.RENDERBUFFER,A),S.depthBuffer){let ut=S.depthTexture,rt=ut&&ut.isDepthTexture?ut.type:null,dt=y(S.stencilBuffer,rt),xt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;mt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae(S),dt,S.width,S.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,ae(S),dt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,dt,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,A)}else{let ut=S.textures;for(let rt=0;rt<ut.length;rt++){let dt=ut[rt],xt=r.convert(dt.format,dt.colorSpace),Q=r.convert(dt.type),it=w(dt.internalFormat,xt,Q,dt.normalized,dt.colorSpace);mt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae(S),it,S.width,S.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,ae(S),it,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,it,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function se(A,S,X){let ut=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=i.get(S.depthTexture);rt.__renderTarget=S;let dt=ut?S.depthTexture.image[0]:S.depthTexture.image;(!rt.__webglTexture||dt.width!==S.width||dt.height!==S.height)&&(dt.width=S.width,dt.height=S.height,S.depthTexture.needsUpdate=!0),ut?ct(S.depthTexture,0):P(S.depthTexture,0);let xt=rt.__webglTexture,Q=ae(S),it=ut?s.TEXTURE_CUBE_MAP_POSITIVE_X+X:s.TEXTURE_2D,ft=S.depthTexture.format===fn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===an)mt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,it,xt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,ft,it,xt,0);else if(S.depthTexture.format===fn)mt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,it,xt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,ft,it,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(A){let S=i.get(A),X=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let ut=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ut){let rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ut.removeEventListener("dispose",rt)};ut.addEventListener("dispose",rt),S.__depthDisposeCallback=rt}S.__boundDepthTexture=ut}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(X)for(let ut=0;ut<6;ut++)se(S.__webglFramebuffer[ut],A,ut);else A.texture.mipmaps.length>0?se(S.__webglFramebuffer[0],A,0):se(S.__webglFramebuffer,A,0);else if(X){S.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[ut]),S.__webglDepthbuffer[ut]===void 0)S.__webglDepthbuffer[ut]=s.createRenderbuffer(),fe(S.__webglDepthbuffer[ut],A,!1);else{let rt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer[ut];s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,dt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),fe(S.__webglDepthbuffer,A,!1);else{let rt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ei(A,S,X){let ut=i.get(A);S!==void 0&&ye(ut.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&De(A)}function ii(A){let S=A.texture,X=i.get(A),ut=i.get(S);A.addEventListener("dispose",F),L(A);let rt=A.textures,dt=A.isWebGLCubeRenderTarget===!0,xt=rt.length>1;if(xt||(ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture()),ut.__version=S.version,a.memory.textures++),dt){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let it=0;it<S.mipmaps.length;it++)X.__webglFramebuffer[Q][it]=s.createFramebuffer()}else X.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(S.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)X.__webglFramebuffer[Q]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(xt)for(let Q=0,it=rt.length;Q<it;Q++){let ft=i.get(rt[Q]);ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&mt(A)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<rt.length;Q++){let it=rt[Q];X.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);let ft=r.convert(it.format,it.colorSpace),I=r.convert(it.type),nt=w(it.internalFormat,ft,I,it.normalized,it.colorSpace,A.isXRRenderTarget===!0),D=ae(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,D,nt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),fe(X.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(dt){e.bindTexture(s.TEXTURE_CUBE_MAP,ut.__webglTexture),kt(s.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0)for(let it=0;it<S.mipmaps.length;it++)ye(X.__webglFramebuffer[Q][it],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,it);else ye(X.__webglFramebuffer[Q],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);M(S)?_(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let Q=0,it=rt.length;Q<it;Q++){let ft=rt[Q],I=i.get(ft),nt=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(nt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(nt,I.__webglTexture),kt(nt,ft),ye(X.__webglFramebuffer,A,ft,s.COLOR_ATTACHMENT0+Q,nt,0),M(ft)&&_(nt)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,ut.__webglTexture),kt(Q,S),S.mipmaps.length>0)for(let it=0;it<S.mipmaps.length;it++)ye(X.__webglFramebuffer[it],A,S,s.COLOR_ATTACHMENT0,Q,it);else ye(X.__webglFramebuffer,A,S,s.COLOR_ATTACHMENT0,Q,0);M(S)?_(Q):S.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&De(A)}function B(A){let S=A.textures;for(let X=0,ut=S.length;X<ut;X++){let rt=S[X];if(M(rt)&&rt.mipmapsAutoUpdate===!0){let dt=b(A),xt=i.get(rt).__webglTexture;e.bindTexture(dt,xt),_(dt),e.unbindTexture()}}}let Ne=[];function re(A){if(A.samples>0){if(mt(A)===!1){let S=A.textures,X=A.width,ut=A.height,rt=s.COLOR_BUFFER_BIT,dt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=i.get(A),Q=S.length>1;if(Q)for(let ft=0;ft<S.length;ft++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let ft=0;ft<S.length;ft++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(rt|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(rt|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[ft]);let I=i.get(S[ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,I,0)}s.blitFramebuffer(0,0,X,ut,0,0,X,ut,rt,s.NEAREST),c===!0&&(Ne.length=0,Ne.push(s.COLOR_ATTACHMENT0+ft),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ne.push(dt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let ft=0;ft<S.length;ft++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,xt.__webglColorRenderbuffer[ft]);let I=i.get(S[ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,I,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let S=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function ae(A){return Math.min(n.maxSamples,A.samples)}function mt(A){let S=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function pe(A){let S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Nt(A,S){let X=A.colorSpace,ut=A.format,rt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||X!==dr&&X!==pn&&(te.getTransfer(X)===he?(ut!==ke||rt!==Oe)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",X)),S}function Pt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=It,this.resetTextureUnits=q,this.getTextureUnits=et,this.setTextureUnits=lt,this.setTexture2D=P,this.setTexture2DArray=vt,this.setTexture3D=Tt,this.setTextureCube=ct,this.rebindTextures=ei,this.setupRenderTarget=ii,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=mt,this.dispose=z}function Nv(s,t){function e(i,n=pn){let r,a=te.getTransfer(n);if(i===Oe)return s.UNSIGNED_BYTE;if(i===So)return s.UNSIGNED_SHORT_4_4_4_4;if(i===wo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Wc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Xc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vc)return s.BYTE;if(i===Gc)return s.SHORT;if(i===ks)return s.UNSIGNED_SHORT;if(i===bo)return s.INT;if(i===ki)return s.UNSIGNED_INT;if(i===Ri)return s.FLOAT;if(i===zi)return s.HALF_FLOAT;if(i===qc)return s.ALPHA;if(i===$c)return s.RGB;if(i===ke)return s.RGBA;if(i===an)return s.DEPTH_COMPONENT;if(i===fn)return s.DEPTH_STENCIL;if(i===In)return s.RED;if(i===To)return s.RED_INTEGER;if(i===Dn)return s.RG;if(i===Eo)return s.RG_INTEGER;if(i===Ao)return s.RGBA_INTEGER;if(i===Hr||i===Vr||i===Gr||i===Wr)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ro||i===Co||i===Lo||i===Po)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Io||i===Do||i===No||i===Fo||i===Uo||i===Xr||i===Oo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Io||i===Do)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===No)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fo)return r.COMPRESSED_R11_EAC;if(i===Uo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Xr)return r.COMPRESSED_RG11_EAC;if(i===Oo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Bo||i===ko||i===zo||i===Ho||i===Vo||i===Go||i===Wo||i===Xo||i===qo||i===$o||i===Yo||i===Zo||i===Ko||i===Jo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Bo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ko)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ho)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Go)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$o)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ko)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jo||i===Qo||i===tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===jo)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===el||i===il||i===qr||i===nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===el)return r.COMPRESSED_RED_RGTC1_EXT;if(i===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===es?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Fv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uv=`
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

}`,xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new gi({vertexShader:Fv,fragmentShader:Uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vh=class extends qi{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,f=null,x=typeof XRWebGLBinding<"u",g=new xh,m={},v=e.getContextAttributes(),M=null,_=null,b=[],w=[],y=new $t,T=null,L=null,R=new Be;R.viewport=new xe;let N=new Be;N.viewport=new xe;let F=[R,N],k=new xo,C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let P=b[W];return P===void 0&&(P=new Ls,b[W]=P),P.getTargetRaySpace()},this.getControllerGrip=function(W){let P=b[W];return P===void 0&&(P=new Ls,b[W]=P),P.getGripSpace()},this.getHand=function(W){let P=b[W];return P===void 0&&(P=new Ls,b[W]=P),P.getHandSpace()};function V(W){let P=w.indexOf(W.inputSource);if(P===-1)return;let vt=b[P];vt!==void 0&&(vt.update(W.inputSource,W.frame,l||a),vt.dispatchEvent({type:W.type,data:W.inputSource}))}function G(){n.removeEventListener("select",V),n.removeEventListener("selectstart",V),n.removeEventListener("selectend",V),n.removeEventListener("squeeze",V),n.removeEventListener("squeezestart",V),n.removeEventListener("squeezeend",V),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",Z);for(let W=0;W<b.length;W++){let P=w[W];P!==null&&(w[W]=null,b[W].disconnect(P))}C=null,z=null,g.reset();for(let W in m)delete m[W];if(t.setRenderTarget(M),p=null,d=null,u=null,n=null,_=null,It.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(y.width,y.height,!1),L!==null){let W=L.camera;W.fov=L.fov,W.zoom=L.zoom,W.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(W){if(n=W,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",V),n.addEventListener("selectstart",V),n.addEventListener("selectend",V),n.addEventListener("squeeze",V),n.addEventListener("squeezestart",V),n.addEventListener("squeezeend",V),n.addEventListener("end",G),n.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Tt=null,ct=null;v.depth&&(ct=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=v.stencil?fn:an,Tt=v.stencil?es:ki);let tt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(tt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new pi(d.textureWidth,d.textureHeight,{format:ke,type:Oe,depthTexture:new un(d.textureWidth,d.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let vt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,e,vt),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new pi(p.framebufferWidth,p.framebufferHeight,{format:ke,type:Oe,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),It.setContext(n),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(W){for(let P=0;P<W.removed.length;P++){let vt=W.removed[P],Tt=w.indexOf(vt);Tt>=0&&(w[Tt]=null,b[Tt].disconnect(vt))}for(let P=0;P<W.added.length;P++){let vt=W.added[P],Tt=w.indexOf(vt);if(Tt===-1){for(let tt=0;tt<b.length;tt++)if(tt>=w.length){w.push(vt),Tt=tt;break}else if(w[tt]===null){w[tt]=vt,Tt=tt;break}if(Tt===-1)break}let ct=b[Tt];ct&&ct.connect(vt)}}function H(W,P){P===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(P.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(n===null)return;let P=W.near,vt=W.far;g.texture!==null&&(g.depthNear>0&&(P=g.depthNear),g.depthFar>0&&(vt=g.depthFar)),k.near=N.near=R.near=P,k.far=N.far=R.far=vt,(C!==k.near||z!==k.far)&&(n.updateRenderState({depthNear:k.near,depthFar:k.far}),C=k.near,z=k.far),k.layers.mask=W.layers.mask|6,R.layers.mask=k.layers.mask&-5,N.layers.mask=k.layers.mask&-3;let Tt=W.parent,ct=k.cameras;H(k,Tt);for(let tt=0;tt<ct.length;tt++)H(ct[tt],Tt);k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&W.isPerspectiveCamera&&(L={camera:W,fov:W.fov,zoom:W.zoom}),q(W,k,Tt)};function q(W,P,vt){vt===null?W.matrix.copy(P.matrixWorld):(W.matrix.copy(vt.matrixWorld),W.matrix.invert(),W.matrix.multiply(P.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(P.projectionMatrix),W.projectionMatrixInverse.copy(P.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Za*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(W){return m[W]};let et=null;function lt(W,P){if(h=P.getViewerPose(l||a),f=P,h!==null){let vt=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Tt=!1;vt.length!==k.cameras.length&&(k.cameras.length=0,Tt=!0);for(let At=0;At<vt.length;At++){let kt=vt[At],Jt=null;if(p!==null)Jt=p.getViewport(kt);else{let Te=u.getViewSubImage(d,kt);Jt=Te.viewport,At===0&&(t.setRenderTargetTextures(_,Te.colorTexture,Te.depthStencilTexture),t.setRenderTarget(_))}let zt=F[At];zt===void 0&&(zt=new Be,zt.layers.enable(At),zt.viewport=new xe,F[At]=zt),zt.matrix.fromArray(kt.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(kt.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),At===0&&(k.matrix.copy(zt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Tt===!0&&k.cameras.push(zt)}let ct=n.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let At=u.getDepthInformation(vt[0]);At&&At.isValid&&At.texture&&g.init(At,n.renderState)}if(ct&&ct.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let At=0;At<vt.length;At++){let kt=vt[At].camera;if(kt){let Jt=m[kt];Jt||(Jt=new wr,m[kt]=Jt);let zt=u.getCameraImage(kt);Jt.sourceTexture=zt}}}}for(let vt=0;vt<b.length;vt++){let Tt=w[vt],ct=b[vt];Tt!==null&&ct!==void 0&&ct.update(Tt,P,l||a)}et&&et(W,P),P.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:P}),f=null}let It=new Xd;It.setAnimationLoop(lt),this.setAnimationLoop=function(W){et=W},this.dispose=function(){}}},Ov=new ue,ef=new Wt;ef.set(-1,0,0,0,1,0,0,0,1);function Bv(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,th(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,v,M,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),f(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,v,M):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ti&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ti&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),M=v.envMap,_=v.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ef),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ti&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function kv(s,t,e,i){let n={},r={};function a(v,M){let _=M.program;i.uniformBlockBinding(v,_,n[v.id])}function o(v,M){let _=n[v.id];_===void 0&&(f(v),_=c(v),n[v.id]=_,v.addEventListener("dispose",g));let b=M.program;i.updateUBOMapping(v,b);let w=t.render.frame;r[v.id]!==w&&(l(v),r[v.id]=w)}function c(v){let M=s.createBuffer(),_=v.__size,b=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,_,b),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function l(v){let M=n[v.id],_=v.uniforms,b=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let w=0,y=_.length;w<y;w++){let T=_[w];if(Array.isArray(T))for(let L=0,R=T.length;L<R;L++)h(T[L],w,L,b);else h(T,w,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,M,_,b){if(d(v,M,_,b)===!0){let w=v.__offset,y=v.value;if(Array.isArray(y)){let T=0;for(let L=0;L<y.length;L++){let R=y[L],N=x(R,!0);u(R,v.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,v.__data)}}function u(v,M,_){typeof v=="number"||typeof v=="boolean"?M[_]=v:v.isMatrix3?(M[_]=v.elements[0],M[_+1]=v.elements[1],M[_+2]=v.elements[2],M[_+3]=0,M[_+4]=v.elements[3],M[_+5]=v.elements[4],M[_+6]=v.elements[5],M[_+7]=0,M[_+8]=v.elements[6],M[_+9]=v.elements[7],M[_+10]=v.elements[8],M[_+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-_),_):v.toArray(M,_)}function d(v,M,_,b){let w=v.value,y=M+"_"+_;if(Array.isArray(w)){b[y]===void 0&&(b[y]=[]);let T=b[y],L=!1;for(let R=0;R<w.length;R++)p(w[R],T,R)===!0&&(L=!0);return L}return p(w,b,y)}function p(v,M,_){if(M[_]===void 0)return typeof v=="number"||typeof v=="boolean"?M[_]=v:ArrayBuffer.isView(v)?M[_]=v.slice():M[_]=v.clone(),!0;{let b=M[_];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return M[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function f(v){let M=v.uniforms,_=0,b=16;for(let y=0,T=M.length;y<T;y++){let L=Array.isArray(M[y])?M[y]:[M[y]];for(let R=0,N=L.length;R<N;R++){let F=L[R],k=Array.isArray(F.value)?F.value:[F.value],C=Array.isArray(M[y])||Array.isArray(F.value),z=_;for(let G=0,Z=k.length;G<Z;G++){let H=k[G],q=x(H,C),et=_%b,lt=et%q.boundary,It=et+lt;_+=lt,It!==0&&b-It<q.storage&&(_+=b-It),G===0&&(z=_),_+=q.storage}let V=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new V((_-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}let w=_%b;return w>0&&(_+=b-w),v.__size=_,v.__cache={},this}function x(v,M){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(v){let M=v.target;M.removeEventListener("dispose",g),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function m(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:a,update:o,dispose:m}}var zv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function Hv(){return Ki===null&&(Ki=new li(zv,16,16,Dn,zi),Ki.name="DFG_LUT",Ki.minFilter=ge,Ki.magFilter=ge,Ki.wrapS=fi,Ki.wrapT=fi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var cl=class{constructor(t={}){let{canvas:e=dd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Oe}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let x=p,g=new Set([Ao,Eo,To]),m=new Set([Oe,ki,ks,es,So,wo]),v=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},b=null,w=null,y=[],T=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,F=null,k=null,C=null,z=null;this._outputColorSpace=je;let V=0,G=0,Z=null,H=-1,q=null,et=new xe,lt=new xe,It=null,W=new Bt(0),P=0,vt=e.width,Tt=e.height,ct=1,tt=null,St=null,At=new xe(0,0,vt,Tt),kt=new xe(0,0,vt,Tt),Jt=!1,zt=new En,Te=new Qa,de=!1,Xe=!1,ye=new ue,fe=new U,se=new xe,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ei=!1;function ii(){return Z===null?ct:1}let B=i;function Ne(E,O){return e.getContext(E,O)}let re,ae,mt,pe,Nt,Pt,A,S,X,ut,rt,dt,xt,Q,it,ft,I,nt,D,J,st,j,ht;try{let E={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",gt,!1),B===null){let O="webgl2";if(B=Ne(O,E),B===null)throw Ne(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Et()}catch(E){throw e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Gt("WebGLRenderer: "+E.message),E}function Et(){re=new jg(B),re.init(),st=new Nv(B,re),ae=new Hg(B,re,t,st),mt=new Iv(B,re),ae.reversedDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),k=B.createFramebuffer(),C=B.createFramebuffer(),z=B.createFramebuffer(),pe=new ex(B),Nt=new vv,Pt=new Dv(B,re,mt,Nt,ae,st,pe),A=new Jg(R),S=new nm(B),j=new kg(B,S),X=new Qg(B,S,pe,j),ut=new nx(B,X,S,j,pe),nt=new ix(B,ae,Pt),it=new Vg(Nt),rt=new xv(R,A,re,ae,j,it),dt=new Bv(R,Nt),xt=new _v,Q=new Ev(re),I=new Bg(R,A,mt,ut,f,c),ft=new Pv(R,ut,ae),ht=new kv(B,pe,ae,mt),D=new zg(B,re,pe),J=new tx(B,re,pe),pe.programs=rt.programs,R.capabilities=ae,R.extensions=re,R.properties=Nt,R.renderLists=xt,R.shadowMap=ft,R.state=mt,R.info=pe}x!==Oe&&(L=new rx(x,e.width,e.height,o,n,r));let at=new vh(R,B);this.xr=at,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(E){E!==void 0&&(ct=E,this.setSize(vt,Tt,!1))},this.getSize=function(E){return E.set(vt,Tt)},this.setSize=function(E,O,K=!0){if(at.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=E,Tt=O,e.width=Math.floor(E*ct),e.height=Math.floor(O*ct),K===!0&&(e.style.width=E+"px",e.style.height=O+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(vt*ct,Tt*ct).floor()},this.setDrawingBufferSize=function(E,O,K){vt=E,Tt=O,ct=K,e.width=Math.floor(E*K),e.height=Math.floor(O*K),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(x===Oe){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(et)},this.getViewport=function(E){return E.copy(At)},this.setViewport=function(E,O,K,$){E.isVector4?At.set(E.x,E.y,E.z,E.w):At.set(E,O,K,$),mt.viewport(et.copy(At).multiplyScalar(ii()).round())},this.getScissor=function(E){return E.copy(kt)},this.setScissor=function(E,O,K,$){E.isVector4?kt.set(E.x,E.y,E.z,E.w):kt.set(E,O,K,$),mt.scissor(lt.copy(kt).multiplyScalar(ii()).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(E){mt.setScissorTest(Jt=E)},this.setOpaqueSort=function(E){tt=E},this.setTransparentSort=function(E){St=E},this.getClearColor=function(E){return E.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,K=!0){let $=0;if(E){let Y=!1;if(Z!==null){let _t=Z.texture.format;Y=g.has(_t)}if(Y){let _t=Z.texture.type,Rt=m.has(_t),yt=I.getClearColor(),wt=I.getClearAlpha(),Ft=yt.r,Xt=yt.g,jt=yt.b;Rt?(v[0]=Ft,v[1]=Xt,v[2]=jt,v[3]=wt,B.clearBufferuiv(B.COLOR,0,v)):(M[0]=Ft,M[1]=Xt,M[2]=jt,M[3]=wt,B.clearBufferiv(B.COLOR,0,M))}else $|=B.COLOR_BUFFER_BIT}O&&($|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),I.dispose(),xt.dispose(),Q.dispose(),Pt.dispose(),Nt.dispose(),A.dispose(),ut.dispose(),X.dispose(),j.dispose(),ht.dispose(),rt.dispose(),at.dispose(),at.removeEventListener("sessionstart",ha),at.removeEventListener("sessionend",zn),Gi.stop()};function Mt(E){E.preventDefault(),jc("WebGLRenderer: Context Lost."),N=!0}function Ut(){jc("WebGLRenderer: Context Restored."),N=!1;let E=pe.autoReset,O=ft.enabled,K=ft.autoUpdate,$=ft.needsUpdate,Y=ft.type;Et(),pe.autoReset=E,ft.enabled=O,ft.autoUpdate=K,ft.needsUpdate=$,ft.type=Y}function gt(E){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ee(E){let O=E.target;O.removeEventListener("dispose",ee),Ce(O)}function Ce(E){Ii(E),Nt.remove(E)}function Ii(E){let O=Nt.get(E).programs;O!==void 0&&(O.forEach(function(K){rt.releaseProgram(K)}),E.isShaderMaterial&&rt.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,K,$,Y,_t){O===null&&(O=De);let Rt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,yt=jf(E,O,K,$,Y);mt.setMaterial($,Rt);let wt=K.index,Ft=1;if($.wireframe===!0){if(wt=X.getWireframeAttribute(K),wt===void 0)return;Ft=2}let Xt=K.drawRange,jt=K.attributes.position,Ct=Xt.start*Ft,Qt=(Xt.start+Xt.count)*Ft;_t!==null&&(Ct=Math.max(Ct,_t.start*Ft),Qt=Math.min(Qt,(_t.start+_t.count)*Ft)),wt!==null?(Ct=Math.max(Ct,0),Qt=Math.min(Qt,wt.count)):jt!=null&&(Ct=Math.max(Ct,0),Qt=Math.min(Qt,jt.count));let Fe=Qt-Ct;if(Fe<0||Fe===1/0)return;j.setup(Y,$,yt,K,wt);let be,_e=D;if(wt!==null&&(be=S.get(wt),_e=J,_e.setIndex(be)),Y.isMesh)$.wireframe===!0?(mt.setLineWidth($.wireframeLinewidth*ii()),_e.setMode(B.LINES)):_e.setMode(B.TRIANGLES);else if(Y.isLine){let ni=$.linewidth;ni===void 0&&(ni=1),mt.setLineWidth(ni*ii()),Y.isLineSegments?_e.setMode(B.LINES):Y.isLineLoop?_e.setMode(B.LINE_LOOP):_e.setMode(B.LINE_STRIP)}else Y.isPoints?_e.setMode(B.POINTS):Y.isSprite&&_e.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(re.get("WEBGL_multi_draw"))_e.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ni=Y._multiDrawStarts,Lt=Y._multiDrawCounts,di=Y._multiDrawCount,le=wt?S.get(wt).bytesPerElement:1,Vn=Nt.get($).currentProgram.getUniforms();for(let si=0;si<di;si++)Vn.setValue(B,"_gl_DrawID",si),_e.render(ni[si]/le,Lt[si])}else if(Y.isInstancedMesh)_e.renderInstances(Ct,Fe,Y.count);else if(K.isInstancedBufferGeometry){let ni=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Lt=Math.min(K.instanceCount,ni);_e.renderInstances(Ct,Fe,Lt)}else _e.render(Ct,Fe)};function js(E,O,K,$){F!==null&&E.isNodeMaterial&&F.setObject($,E),de===!0&&it.setState(E,K,!1),E.transparent===!0&&E.side===ci&&E.forceSinglePass===!1?(E.side=ti,E.needsUpdate=!0,Wi(E,O,$),E.side=Pn,E.needsUpdate=!0,Wi(E,O,$),E.side=ci):Wi(E,O,$)}this.compile=function(E,O,K=null){K===null&&(K=E),F!==null&&F.renderStart(E,O,K),w=Q.get(K),w.init(O),T.push(w),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),E!==K&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),Xe=this.localClippingEnabled,de=it.init(this.clippingPlanes,Xe),de===!0&&it.setGlobalState(this.clippingPlanes,O),F!==null&&ft.render(w.state.shadowsArray,K,O);let $=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let _t=Y.material;if(_t)if(Array.isArray(_t))for(let Rt=0;Rt<_t.length;Rt++){let yt=_t[Rt];js(yt,K,O,Y),$.add(yt)}else js(_t,K,O,Y),$.add(_t)}),w=T.pop(),F!==null&&F.renderEnd(),$},this.compileAsync=function(E,O,K=null){let $=this.compile(E,O,K);return new Promise(Y=>{function _t(){if($.forEach(function(Rt){let wt=Nt.get(Rt).currentProgram;(wt===void 0||wt.isReady())&&$.delete(Rt)}),$.size===0){Y(E);return}setTimeout(_t,10)}re.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let kn=null;function Qs(E){kn&&kn(E)}function ha(){Gi.stop()}function zn(){Gi.start()}let Gi=new Xd;Gi.setAnimationLoop(Qs),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(E){kn=E,at.setAnimationLoop(E),E===null?Gi.stop():Gi.start()},at.addEventListener("sessionstart",ha),at.addEventListener("sessionend",zn),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(E,O);let K=at.enabled===!0&&at.isPresenting===!0,$=L!==null&&(Z===null||K)&&L.begin(R,Z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(O),O=at.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,O,Z),w=Q.get(E,T.length),w.init(O),w.state.textureUnits=Pt.getTextureUnits(),T.push(w),ye.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Te.setFromArrayCamera(O):zt.setFromProjectionMatrix(ye,Ti,O.reversedDepth),Xe=this.localClippingEnabled,de=it.init(this.clippingPlanes,Xe),b=xt.get(E,y.length),b.init(),y.push(b),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Rt=R.xr.getDepthSensingMesh();Rt!==null&&mn(Rt,O,-1/0,R.sortObjects)}mn(E,O,0,R.sortObjects),b.finish(),F!==null&&F.updateLights(w.state.lightsArray),R.sortObjects===!0&&b.sort(tt,St),ei=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ei&&I.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),de===!0&&it.beginShadows();let Y=w.state.shadowsArray;if(ft.render(Y,E,O),de===!0&&it.endShadows(),($&&L.hasRenderPass())===!1){let Rt=b.opaque,yt=b.transmissive;if(w.setupLights(),O.isArrayCamera){let wt=O.cameras;if(yt.length>0)for(let Ft=0,Xt=wt.length;Ft<Xt;Ft++){let jt=wt[Ft];tr(Rt,yt,E,jt)}ei&&I.render(E);for(let Ft=0,Xt=wt.length;Ft<Xt;Ft++){let jt=wt[Ft];Hn(b,E,jt,jt.viewport)}}else yt.length>0&&tr(Rt,yt,E,O),ei&&I.render(E),Hn(b,E,O)}Z!==null&&G===0&&(Pt.updateMultisampleRenderTarget(Z),Pt.updateRenderTargetMipmap(Z)),$&&L.end(R),E.isScene===!0&&E.onAfterRender(R,E,O),j.resetDefaultState(),H=-1,q=null,T.pop(),T.length>0?(w=T[T.length-1],Pt.setTextureUnits(w.state.textureUnits),de===!0&&it.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?b=y[y.length-1]:b=null,F!==null&&F.renderEnd()};function mn(E,O,K,$){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let Rt=O.isArrayCamera?Te:zt;if(!E.frustumCulled||E.intersectsFrustum(Rt)){$&&se.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ye);let yt=ut.update(E),wt=E.material;wt.visible&&b.push(E,yt,wt,K,se.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let Rt=O.isArrayCamera?Te:zt;if(!E.frustumCulled||E.intersectsFrustum(Rt)){let yt=ut.update(E),wt=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),se.copy(E.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),se.copy(yt.boundingSphere.center)),se.applyMatrix4(E.matrixWorld).applyMatrix4(ye)),Array.isArray(wt)){let Ft=yt.groups;for(let Xt=0,jt=Ft.length;Xt<jt;Xt++){let Ct=Ft[Xt],Qt=wt[Ct.materialIndex];Qt&&Qt.visible&&b.push(E,yt,Qt,K,se.z,Ct,O)}}else wt.visible&&b.push(E,yt,wt,K,se.z,null,O)}}}let _t=E.children;for(let Rt=0,yt=_t.length;Rt<yt;Rt++)mn(_t[Rt],O,K,$)}function Hn(E,O,K,$){let{opaque:Y,transmissive:_t,transparent:Rt}=E;w.setupLightsView(K),de===!0&&it.setGlobalState(R.clippingPlanes,K),$&&mt.viewport(et.copy($)),Y.length>0&&Di(Y,O,K),_t.length>0&&Di(_t,O,K),Rt.length>0&&Di(Rt,O,K),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function tr(E,O,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[$.id]===void 0){let Ct=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[$.id]=new pi(1,1,{generateMipmaps:!0,type:Ct?zi:Oe,minFilter:Ze,samples:Math.max(4,ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let _t=w.state.transmissionRenderTarget[$.id],Rt=$.viewport||et;_t.setSize(Rt.z*R.transmissionResolutionScale,Rt.w*R.transmissionResolutionScale);let yt=R.getRenderTarget(),wt=R.getActiveCubeFace(),Ft=R.getActiveMipmapLevel();R.setRenderTarget(_t),R.getClearColor(W),P=R.getClearAlpha(),P<1&&R.setClearColor(16777215,.5),R.clear(),ei&&I.render(K);let Xt=R.toneMapping;R.toneMapping=Zi;let jt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),w.setupLightsView($),de===!0&&it.setGlobalState(R.clippingPlanes,$),Di(E,K,$),Pt.updateMultisampleRenderTarget(_t),Pt.updateRenderTargetMipmap(_t),re.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let Qt=0,Fe=O.length;Qt<Fe;Qt++){let be=O[Qt],{object:_e,geometry:ni,material:Lt,group:di}=be;if(Lt.side===ci&&_e.layers.test($.layers)){let le=Lt.side;Lt.side=ti,Lt.needsUpdate=!0,er(_e,K,$,ni,Lt,di),Lt.side=le,Lt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Pt.updateMultisampleRenderTarget(_t),Pt.updateRenderTargetMipmap(_t))}R.setRenderTarget(yt,wt,Ft),R.setClearColor(W,P),jt!==void 0&&($.viewport=jt),R.toneMapping=Xt}function Di(E,O,K){let $=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,_t=E.length;Y<_t;Y++){let Rt=E[Y],{object:yt,geometry:wt,group:Ft}=Rt,Xt=Rt.material;Xt.allowOverride===!0&&$!==null&&(Xt=$),yt.layers.test(K.layers)&&er(yt,O,K,wt,Xt,Ft)}}function er(E,O,K,$,Y,_t){F!==null&&Y.isNodeMaterial&&F.setObject(E,Y),E.onBeforeRender(R,O,K,$,Y,_t),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(R,O,K,$,E,_t),Y.transparent===!0&&Y.side===ci&&Y.forceSinglePass===!1?(Y.side=ti,Y.needsUpdate=!0,R.renderBufferDirect(K,O,$,Y,E,_t),Y.side=Pn,Y.needsUpdate=!0,R.renderBufferDirect(K,O,$,Y,E,_t),Y.side=ci):R.renderBufferDirect(K,O,$,Y,E,_t),E.onAfterRender(R,O,K,$,Y,_t)}function Yl(E){let O=0;for(let K of E)K.texture!==null&&O++;return O}function Wi(E,O,K){O.isScene!==!0&&(O=De);let $=Nt.get(E),Y=w.state.lights,_t=w.state.shadowsArray,Rt=Y.state.version,yt=rt.getParameters(E,Y.state,_t,O,K,w.state.lightProbeGridArray),wt=rt.getProgramCacheKey(yt),Ft=$.programs;$.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,$.fog=O.fog;let Xt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;$.envMap=A.get(E.envMap||$.environment,Xt),$.envMapRotation=$.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Ft===void 0&&(E.addEventListener("dispose",ee),Ft=new Map,$.programs=Ft,$.programVariants=new Map);let jt=Ft.get(wt);if(jt!==void 0){if($.currentProgram===jt&&$.lightsStateVersion===Rt)return Jh(E,yt),jt}else yt.uniforms=rt.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,K,yt),E.onBeforeCompile(yt,R),jt=rt.acquireProgram(yt,wt),Ft.set(wt,jt),$.uniforms=yt.uniforms;let Ct=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ct.clippingPlanes=it.uniform),Jh(E,yt),$.needsLights=tp(E),$.lightsStateVersion=Rt,$.needsLights&&(Ct.ambientLightColor.value=Y.state.ambient,Ct.lightProbe.value=Y.state.probe,Ct.sunLights.value=Y.state.sun,Ct.sunLightShadows.value=Y.state.sunShadow,Ct.directionalLights.value=Y.state.directional,Ct.directionalLightShadows.value=Y.state.directionalShadow,Ct.spotLights.value=Y.state.spot,Ct.spotLightShadows.value=Y.state.spotShadow,Ct.rectAreaLights.value=Y.state.rectArea,Ct.ltc_1.value=Y.state.rectAreaLTC1,Ct.ltc_2.value=Y.state.rectAreaLTC2,Ct.pointLights.value=Y.state.point,Ct.pointLightShadows.value=Y.state.pointShadow,Ct.hemisphereLights.value=Y.state.hemi,Ct.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ct.sunShadowCascade.value=Y.state.sunShadowCascade,Ct.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ct.spotLightMatrix.value=Y.state.spotLightMatrix,Ct.spotLightMap.value=Y.state.spotLightMap,Ct.pointShadowMatrix.value=Y.state.pointShadowMatrix),$.numLightProbeGrids=Yl(w.state.lightProbeGridArray),$.currentProgram=jt,$.uniformsList=null,jt}function Jf(E,O,K,$,Y){let _t=Nt.get(E),Rt=_t.currentProgram.id+","+$+","+Y,yt=_t.programVariants.get(Rt);return yt===void 0?(yt=Wi(E,O,K),_t.programVariants.set(Rt,yt)):(_t.currentProgram=yt,_t.uniformsList=null,_t.outputColorSpace=$,_t.toneMapping=Y),yt}function Kh(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=zs.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Jh(E,O){let K=Nt.get(E);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function jf(E,O,K,$,Y){O.isScene!==!0&&(O=De),Pt.resetTextureUnits();let _t=O.fog,Rt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?O.environment:null,yt=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:te.workingColorSpace,wt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ft=A.get($.envMap||Rt,wt),Xt=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,jt=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ct=!!K.morphAttributes.position,Qt=!!K.morphAttributes.normal,Fe=!!K.morphAttributes.color,be=Zi;$.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(be=R.toneMapping);let _e=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ni=_e!==void 0?_e.length:0,Lt=Nt.get($),di=w.state.lights;if(de===!0&&(Xe===!0||E!==q)){let Ee=E===q&&$.id===H;it.setState($,E,Ee)}let le=!1,Vn=!1;$.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==di.state.version||Y.isBatchedMesh&&Lt.batching===!1||!Y.isBatchedMesh&&Lt.batching===!0||Y.isBatchedMesh&&Lt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Lt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Lt.instancing===!1||!Y.isInstancedMesh&&Lt.instancing===!0||Y.isSkinnedMesh&&Lt.skinning===!1||!Y.isSkinnedMesh&&Lt.skinning===!0||Y.isInstancedMesh&&Lt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Lt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Lt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Lt.instancingMorph===!1&&Y.morphTexture!==null||Lt.envMap!==Ft||$.fog===!0&&Lt.fog!==_t||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==it.numPlanes||Lt.numIntersection!==it.numIntersection)||Lt.vertexAlphas!==Xt||Lt.vertexTangents!==jt||Lt.morphTargets!==Ct||Lt.morphNormals!==Qt||Lt.morphColors!==Fe||Lt.morphTargetsCount!==ni||Lt.numLightProbeGrids!==Yl(w.state.lightProbeGridArray)?le=!0:(Lt.outputColorSpace!==yt||Lt.toneMapping!==be)&&(Vn=!0):(le=!0,Lt.__version=$.version);let si=Lt.currentProgram;(le===!0||Vn===!0)&&(si=Vn===!0?Jf($,O,Y,yt,be):Wi($,O,Y),F&&$.isNodeMaterial&&F.onUpdateProgram($,si,Lt));let ua=!1,gn=!1,Gn=!1,oe=si.getUniforms(),Je=Lt.uniforms;if(mt.useProgram(si.program)&&(ua=!0,gn=!0,Gn=!0),$.id!==H&&(H=$.id,gn=!0),ua||q!==E){mt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),oe.setValue(B,"projectionMatrix",E.projectionMatrix),oe.setValue(B,"viewMatrix",E.matrixWorldInverse);let qe=oe.map.cameraPosition;qe!==void 0&&qe.setValue(B,fe.setFromMatrixPosition(E.matrixWorld)),ae.logarithmicDepthBuffer&&oe.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&oe.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,gn=!0,Gn=!0)}if(Lt.needsLights&&(di.state.sunShadowMap.length>0&&oe.setValue(B,"sunShadowMap",di.state.sunShadowMap,Pt),di.state.directionalShadowMap.length>0&&oe.setValue(B,"directionalShadowMap",di.state.directionalShadowMap,Pt),di.state.spotShadowMap.length>0&&oe.setValue(B,"spotShadowMap",di.state.spotShadowMap,Pt),di.state.pointShadowMap.length>0&&oe.setValue(B,"pointShadowMap",di.state.pointShadowMap,Pt)),Y.isSkinnedMesh){oe.setOptional(B,Y,"bindMatrix"),oe.setOptional(B,Y,"bindMatrixInverse");let Ee=Y.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),oe.setValue(B,"boneTexture",Ee.boneTexture,Pt))}Y.isBatchedMesh&&(oe.setOptional(B,Y,"batchingTexture"),oe.setValue(B,"batchingTexture",Y._matricesTexture,Pt),oe.setOptional(B,Y,"batchingIdTexture"),oe.setValue(B,"batchingIdTexture",Y._indirectTexture,Pt),oe.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&oe.setValue(B,"batchingColorTexture",Y._colorsTexture,Pt));let Ni=K.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&nt.update(Y,K,si),(gn||Lt.receiveShadow!==Y.receiveShadow)&&(Lt.receiveShadow=Y.receiveShadow,oe.setValue(B,"receiveShadow",Y.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&O.environment!==null&&(Je.envMapIntensity.value=O.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=Hv()),gn){if(oe.setValue(B,"toneMappingExposure",R.toneMappingExposure),Lt.needsLights&&Qf(Je,Gn),_t&&$.fog===!0&&dt.refreshFogUniforms(Je,_t),dt.refreshMaterialUniforms(Je,$,ct,Tt,w.state.transmissionRenderTarget[E.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Ee=_,qe=0;for(let ji of w.state.lightProbeGridArray)ji.texture!==null&&(Ee.textures[qe]=ji.texture,Ee.min[qe]=ji.boundingBox.min,Ee.max[qe]=ji.boundingBox.max,Ee.resolution[qe]=ji.resolution,qe++);for(let ji in Ee)Ee[ji].length=qe;Je.probesSH.value=Ee.textures,Je.probesMin.value=Ee.min,Je.probesMax.value=Ee.max,Je.probesResolution.value=Ee.resolution}zs.upload(B,Kh(Lt),Je,Pt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(zs.upload(B,Kh(Lt),Je,Pt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&oe.setValue(B,"center",Y.center),oe.setValue(B,"modelViewMatrix",Y.modelViewMatrix),oe.setValue(B,"normalMatrix",Y.normalMatrix),oe.setValue(B,"modelMatrix",Y.matrixWorld),$.uniformsGroups!==void 0){let Ee=$.uniformsGroups;for(let qe=0,ji=Ee.length;qe<ji;qe++){let Qh=Ee[qe];ht.update(Qh,si),ht.bind(Qh,si)}}return si}function Qf(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function tp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(E,O,K){let $=Nt.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Nt.get(E.texture).__webglTexture=O,Nt.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let K=Nt.get(E);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,K=0){Z=E,V=O,G=K;let $=null,Y=!1,_t=!1;if(E){let yt=Nt.get(E);if(yt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(B.FRAMEBUFFER,yt.__webglFramebuffer),et.copy(E.viewport),lt.copy(E.scissor),It=E.scissorTest,mt.viewport(et),mt.scissor(lt),mt.setScissorTest(It),H=-1;return}else if(yt.__webglFramebuffer===void 0)Pt.setupRenderTarget(E);else if(yt.__hasExternalTextures)Pt.rebindTextures(E,Nt.get(E.texture).__webglTexture,Nt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Xt=E.depthTexture;if(yt.__boundDepthTexture!==Xt){if(Xt!==null&&Nt.has(Xt)&&(E.width!==Xt.image.width||E.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(E)}}let wt=E.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(_t=!0);let Ft=Nt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ft[O])?$=Ft[O][K]:$=Ft[O],Y=!0):E.samples>0&&Pt.useMultisampledRTT(E)===!1?$=Nt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ft)?$=Ft[K]:$=Ft,et.copy(E.viewport),lt.copy(E.scissor),It=E.scissorTest}else et.copy(At).multiplyScalar(ct).floor(),lt.copy(kt).multiplyScalar(ct).floor(),It=Jt;if(K!==0&&($=k),mt.bindFramebuffer(B.FRAMEBUFFER,$)&&mt.drawBuffers(E,$),mt.viewport(et),mt.scissor(lt),mt.setScissorTest(It),Y){let yt=Nt.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,yt.__webglTexture,K)}else if(_t){let yt=O;for(let wt=0;wt<E.textures.length;wt++){let Ft=Nt.get(E.textures[wt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+wt,Ft.__webglTexture,K,yt)}}else if(E!==null&&K!==0){let yt=Nt.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,yt.__webglTexture,K)}H=-1};function jh(E){let O=Nt.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=ae.textureFormatReadable(E.format),O.__typeReadable=ae.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,K,$,Y,_t,Rt,yt=0){if(!(E&&E.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt],Array.isArray(wt)&&(wt=wt[0])),wt){mt.bindFramebuffer(B.FRAMEBUFFER,wt);try{let Ft=E.textures[yt],Xt=Ft.format,jt=Ft.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+yt);let Ct=jh(Ft);if(Ct.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-$&&K>=0&&K<=E.height-Y&&B.readPixels(O,K,$,Y,st.convert(Xt),st.convert(jt),_t)}finally{let Ft=Z!==null?Nt.get(Z).__webglFramebuffer:null;mt.bindFramebuffer(B.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(E,O,K,$,Y,_t,Rt,yt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt],Array.isArray(wt)&&(wt=wt[0])),wt)if(O>=0&&O<=E.width-$&&K>=0&&K<=E.height-Y){mt.bindFramebuffer(B.FRAMEBUFFER,wt);let Ft=E.textures[yt],Xt=Ft.format,jt=Ft.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+yt);let Ct=jh(Ft);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Qt),B.bufferData(B.PIXEL_PACK_BUFFER,_t.byteLength,B.STREAM_READ),B.readPixels(O,K,$,Y,st.convert(Xt),st.convert(jt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Fe=Z!==null?Nt.get(Z).__webglFramebuffer:null;mt.bindFramebuffer(B.FRAMEBUFFER,Fe);let be=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await pd(B,be,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Qt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,_t),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Qt),B.deleteSync(be),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,K=0){let $=Math.pow(2,-K),Y=Math.floor(E.image.width*$),_t=Math.floor(E.image.height*$),Rt=O!==null?O.x:0,yt=O!==null?O.y:0;Pt.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,Rt,yt,Y,_t),mt.unbindTexture()},this.copyTextureToTexture=function(E,O,K=null,$=null,Y=0,_t=0){let Rt,yt,wt,Ft,Xt,jt,Ct,Qt,Fe,be=E.isCompressedTexture?E.mipmaps[_t]:E.image;if(K!==null)Rt=K.max.x-K.min.x,yt=K.max.y-K.min.y,wt=K.isBox3?K.max.z-K.min.z:1,Ft=K.min.x,Xt=K.min.y,jt=K.isBox3?K.min.z:0;else{let oe=Math.pow(2,-Y);Rt=Math.floor(be.width*oe),yt=Math.floor(be.height*oe),E.isDataArrayTexture?wt=be.depth:E.isData3DTexture?wt=Math.floor(be.depth*oe):wt=1,Ft=0,Xt=0,jt=0}$!==null?(Ct=$.x,Qt=$.y,Fe=$.z):(Ct=0,Qt=0,Fe=0);let _e=st.convert(O.format),ni=st.convert(O.type),Lt;O.isData3DTexture?(Pt.setTexture3D(O,0),Lt=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Pt.setTexture2DArray(O,0),Lt=B.TEXTURE_2D_ARRAY):(Pt.setTexture2D(O,0),Lt=B.TEXTURE_2D),mt.activeTexture(B.TEXTURE0),mt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),mt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),mt.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let di=mt.getParameter(B.UNPACK_ROW_LENGTH),le=mt.getParameter(B.UNPACK_IMAGE_HEIGHT),Vn=mt.getParameter(B.UNPACK_SKIP_PIXELS),si=mt.getParameter(B.UNPACK_SKIP_ROWS),ua=mt.getParameter(B.UNPACK_SKIP_IMAGES);mt.pixelStorei(B.UNPACK_ROW_LENGTH,be.width),mt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,be.height),mt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ft),mt.pixelStorei(B.UNPACK_SKIP_ROWS,Xt),mt.pixelStorei(B.UNPACK_SKIP_IMAGES,jt);let gn=E.isDataArrayTexture||E.isData3DTexture,Gn=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let oe=Nt.get(E),Je=Nt.get(O),Ni=Nt.get(oe.__renderTarget),Ee=Nt.get(Je.__renderTarget);mt.bindFramebuffer(B.READ_FRAMEBUFFER,Ni.__webglFramebuffer),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let qe=0;qe<wt;qe++)gn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.get(E).__webglTexture,Y,jt+qe),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.get(O).__webglTexture,_t,Fe+qe)),B.blitFramebuffer(Ft,Xt,Ft+Rt,Xt+yt,Ct,Qt,Ct+Rt,Qt+yt,B.DEPTH_BUFFER_BIT,B.NEAREST);mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Nt.has(E)){let oe=Nt.get(E),Je=Nt.get(O);mt.bindFramebuffer(B.READ_FRAMEBUFFER,C),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,z);for(let Ni=0;Ni<wt;Ni++)gn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,oe.__webglTexture,Y,jt+Ni):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,oe.__webglTexture,Y),Gn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Je.__webglTexture,_t,Fe+Ni):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Je.__webglTexture,_t),Y!==0?B.blitFramebuffer(Ft,Xt,Ft+Rt,Xt+yt,Ct,Qt,Ct+Rt,Qt+yt,B.COLOR_BUFFER_BIT,B.NEAREST):Gn?B.copyTexSubImage3D(Lt,_t,Ct,Qt,Fe+Ni,Ft,Xt,Rt,yt):B.copyTexSubImage2D(Lt,_t,Ct,Qt,Ft,Xt,Rt,yt);mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Gn?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Lt,_t,Ct,Qt,Fe,Rt,yt,wt,_e,ni,be.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Lt,_t,Ct,Qt,Fe,Rt,yt,wt,_e,be.data):B.texSubImage3D(Lt,_t,Ct,Qt,Fe,Rt,yt,wt,_e,ni,be):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,_t,Ct,Qt,Rt,yt,_e,ni,be.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,_t,Ct,Qt,be.width,be.height,_e,be.data):B.texSubImage2D(B.TEXTURE_2D,_t,Ct,Qt,Rt,yt,_e,ni,be);mt.pixelStorei(B.UNPACK_ROW_LENGTH,di),mt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,le),mt.pixelStorei(B.UNPACK_SKIP_PIXELS,Vn),mt.pixelStorei(B.UNPACK_SKIP_ROWS,si),mt.pixelStorei(B.UNPACK_SKIP_IMAGES,ua),_t===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Lt),mt.unbindTexture()},this.initRenderTarget=function(E){Nt.get(E).__webglFramebuffer===void 0&&Pt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Pt.setTextureCube(E,0):E.isData3DTexture?Pt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Pt.setTexture2DArray(E,0):Pt.setTexture2D(E,0),mt.unbindTexture()},this.resetState=function(){V=0,G=0,Z=null,mt.reset(),j.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var pt=Math.PI/180,ns=9.81,ot=(s,t,e)=>s<t?t:s>e?e:s,Gs=(s,t,e)=>s+(t-s)*e,Ht=(s,t,e)=>{let i=ot((e-s)/(t-s),0,1);return i*i*(3-2*i)},Vv=s=>(s%360+360)%360,Mi=s=>(s=(s+Math.PI)%(2*Math.PI),s<0&&(s+=2*Math.PI),s-Math.PI),Le=(s,t,e,i)=>s+(t-s)*(1-Math.exp(-i/Math.max(e,1e-4))),Gv=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],Hi=s=>Gv[Math.round(Vv(s)/22.5)%16];function yh(s,t,e){let i=!1;for(let n=0,r=e.length-1;n<e.length;r=n++){let a=e[n][0],o=e[n][1],c=e[r][0],l=e[r][1];o>t!=l>t&&s<(c-a)*(t-o)/(l-o+1e-12)+a&&(i=!i)}return i}function nf(s,t,e){let i=1/0;for(let n=0,r=e.length-1;n<e.length;r=n++)i=Math.min(i,Wv(s,t,e[r][0],e[r][1],e[n][0],e[n][1]));return yh(s,t,e)?0:i}function Wv(s,t,e,i,n,r){let a=n-e,o=r-i,c=a*a+o*o,l=c>0?((s-e)*a+(t-i)*o)/c:0;return l=ot(l,0,1),Math.hypot(s-(e+l*a),t-(i+l*o))}function Xv(s,t,e){let i=e>>>0||1,n=()=>(i=i*1664525+1013904223>>>0)/4294967296,r=new Float32Array(t*t);for(let o=0;o<r.length;o++)r[o]=n();let a=new Float32Array(s*s);for(let o=0;o<s;o++){let c=o/s*t,l=Math.floor(c),h=c-l,u=h*h*(3-2*h);for(let d=0;d<s;d++){let p=d/s*t,f=Math.floor(p),x=p-f,g=x*x*(3-2*x),m=f%t,v=(f+1)%t,M=l%t,_=(l+1)%t,b=r[M*t+m],w=r[M*t+v],y=r[_*t+m],T=r[_*t+v];a[o*s+d]=(b*(1-g)+w*g)*(1-u)+(y*(1-g)+T*g)*u}}return a}function Nn(s,t,e,i){let n=new Float32Array(s*s),r=1,a=0,o=t;for(let c=0;c<e;c++){let l=Xv(s,o,i+c*101);for(let h=0;h<n.length;h++)n[h]+=l[h]*r;a+=r,r*=.5,o*=2}for(let c=0;c<n.length;c++)n[c]/=a;return n}function we(s,t=0){return Number.isFinite(s)?s.toFixed(t):"\u2013"}function dl(s,t=1){if(!Number.isFinite(s))return"\u2013";let e=s.toFixed(t);return s>0?"+"+e:e.replace("-0.0","0.0")}function Vi(s){let t=(Math.round(s)%1440+1440)%1440;return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")}var qv=[(s,t,e)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${s}/${e}/${t}`,(s,t,e)=>`https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${s}/${e}/${t}`];var bi={x0:-5600,x1:2600,y0:-3900,y1:4900},fl=(s,t)=>(s+180)/360*2**t,_h=(s,t)=>{let e=s*Math.PI/180;return(1-Math.log(Math.tan(e)+1/Math.cos(e))/Math.PI)/2*2**t};function $v(){let s=new li(new Uint8Array([0,0,0,0]),1,1,ke);return s.needsUpdate=!0,s}function Yv(){return{tex:{value:$v()},u:{value:new $t(0,0)},v:{value:new U(0,0,0)},on:{value:0}}}var pl=class{constructor(t,e){this.renderer=t,this.o=e,this.mix={value:0},this.layers={},this.status="idle",this.loaded=0,this.total=0,this.failed=0}layer(t){var e;return(e=this.layers)[t]||(e[t]=Yv())}plan(t,e){let i=this.o,n=i.lon+t.x0/i.kx,r=i.lon+t.x1/i.kx,a=i.lat+t.y0/i.ky,o=i.lat+t.y1/i.ky,c=Math.floor(fl(n,e)),l=Math.floor(fl(r,e)),h=Math.floor(_h(o,e)),u=Math.floor(_h(a,e)),d=l-c+1,p=u-h+1,f=fl(i.lon,e),x=fl(i.lon+1/i.kx,e)-f,g=(f-c)/d,m=x/d,v=z=>1-(_h(i.lat+z/i.ky,e)-h)/p,M=t.y0,_=(t.y0+t.y1)/2,b=t.y1,w=v(M),y=v(_),T=v(b),L=(M-_)*(M-b),R=(_-M)*(_-b),N=(b-M)*(b-_),F=w/L+y/R+T/N,k=-(w*(_+b))/L-y*(M+b)/R-T*(M+_)/N,C=w*_*b/L+y*M*b/R+T*M*_/N;return{z:e,tx0:c,ty0:h,nx:d,ny:p,uA:g,uB:m,c0:C,c1:k,c2:F}}async loadLayer(t,e,i,n,r){let a=this.plan(e,i),o=this.layer(t),c=1,l=Math.max(a.nx,a.ny)*256;l>n&&(c=n/l);let h=Math.floor(256*c),u=document.createElement("canvas");u.width=a.nx*h,u.height=a.ny*h;let d=u.getContext("2d"),p=[];for(let M=0;M<a.ny;M++)for(let _=0;_<a.nx;_++)p.push([_,M]);this.total+=p.length;let f=0,x=async([M,_])=>{for(let b of qv)try{let w=await Zv(b(i,a.tx0+M,a.ty0+_));d.drawImage(w,M*h,_*h,h,h),f++;break}catch{}this.loaded++,r&&r(this.loaded,this.total)},g=0,m=async()=>{for(;g<p.length;)await x(p[g++])};if(await Promise.all(Array.from({length:8},m)),this.failed+=p.length-f,f===0)return!1;let v=new br(u);return v.colorSpace=je,v.generateMipmaps=!0,v.minFilter=Ze,v.magFilter=ge,v.wrapS=v.wrapT=fi,v.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),v.needsUpdate=!0,o.tex.value=v,o.u.value.set(a.uA,a.uB),o.v.value.set(a.c0,a.c1,a.c2),o.on.value=1,o.canvas=u,!0}async load(t,e,i){if(this.status==="loading"||this.status==="ready")return this.status==="ready";this.status="loading";let n=t.near,r=t.far,a=Math.min(this.renderer.capabilities.maxTextureSize,8192),o={x0:n.x0,x1:n.x1,y0:n.y0,y1:n.y1},c={x0:r.x0,x1:r.x1,y0:r.y0,y1:r.y1},l=e==="alta"?16:e==="media"?15:0;return(await Promise.all([this.loadLayer("near",o,14,a,i),this.loadLayer("far",c,e==="alta"?12:11,a,i)]))[0]?(l&&await this.loadLayer("core",bi,l,a,i),this.status="ready",!0):(this.status="failed",!1)}};function Zv(s){return new Promise((t,e)=>{let i=new Image;i.crossOrigin="anonymous",i.decoding="async";let n=setTimeout(()=>e(new Error("timeout")),15e3);i.onload=()=>{clearTimeout(n),t(i)},i.onerror=()=>{clearTimeout(n),e(new Error("tile"))},i.src=s})}var ml=s=>s.map(t=>`
  uniform sampler2D uSat_${t}; uniform vec2 uSatU_${t}; uniform vec3 uSatV_${t}; uniform float uSatOn_${t};
  vec4 sat_${t}(vec2 p) {
    vec2 uv = vec2(uSatU_${t}.x + uSatU_${t}.y * p.x, uSatV_${t}.x + p.y * (uSatV_${t}.y + uSatV_${t}.z * p.y));
    vec2 e = smoothstep(vec2(0.0), vec2(0.012), uv) * smoothstep(vec2(1.0), vec2(0.988), uv);
    vec4 c = texture2D(uSat_${t}, clamp(uv, 0.0, 1.0));
    c.a *= e.x * e.y * uSatOn_${t};
    return c;
  }`).join(`
`);function gl(s,t,e){for(let i of e){let n=t.layer(i);s.uniforms["uSat_"+i]=n.tex,s.uniforms["uSatU_"+i]=n.u,s.uniforms["uSatV_"+i]=n.v,s.uniforms["uSatOn_"+i]=n.on}s.uniforms.uSatMix=t.mix}var ve={SEA:0,BEACH:1,TOWN:2,CROP:3,GRASS:4,SCRUB:5,WOOD:6,ROCK:7,GRAVEL:8,ROAD:9,RAIL:10,PITCH:11},sf=["mare","spiaggia","paese","coltivi","prato","macchia","bosco","roccia","greto","strada","ferrovia","decollo"],xl=class{constructor(t,e){this.nx=t.nx,this.ny=t.ny,this.dx=t.dx,this.x0=t.x0,this.y0=t.y0,this.x1=t.x0+(t.nx-1)*t.dx,this.y1=t.y0+(t.ny-1)*t.dx;let i=new Float32Array(e.length);for(let a=0;a<e.length;a++)i[a]=e[a]*.1-500;this.h=i;let n=1/0,r=-1/0;for(let a=0;a<i.length;a++)i[a]<n&&(n=i[a]),i[a]>r&&(r=i[a]);this.min=n,this.max=r}inside(t,e,i=0){return t>=this.x0+i&&t<=this.x1-i&&e>=this.y0+i&&e<=this.y1-i}at(t,e){return t=ot(t,0,this.nx-1),e=ot(e,0,this.ny-1),this.h[e*this.nx+t]}height(t,e){let i=(t-this.x0)/this.dx,n=(e-this.y0)/this.dx;i=ot(i,0,this.nx-1.0001),n=ot(n,0,this.ny-1.0001);let r=i|0,a=n|0,o=i-r,c=n-a,l=a*this.nx+r,h=this.h,u=this.nx;return(h[l]*(1-o)+h[l+1]*o)*(1-c)+(h[l+u]*(1-o)+h[l+u+1]*o)*c}},bh=class{constructor(t,e,i,n){this.meta=t,this.near=e,this.far=i,this.landcover=n}height(t,e){return this.near.inside(t,e)?this.near.height(t,e):this.far.height(t,e)}grad(t,e,i=15){let n=(this.height(t+i,e)-this.height(t-i,e))/(2*i),r=(this.height(t,e+i)-this.height(t,e-i))/(2*i);return[n,r]}slopeDeg(t,e){let[i,n]=this.grad(t,e);return Math.atan(Math.hypot(i,n))*57.2958}normal(t,e,i){let[n,r]=this.grad(t,e);return i.set(-n,1,r).normalize(),i}landClass(t,e){let i=this.near;if(!i.inside(t,e))return this.height(t,e)<0?ve.SEA:-1;let n=Math.round((t-i.x0)/i.dx),r=Math.round((e-i.y0)/i.dx);return this.landcover[r*i.nx+n]}isSea(t,e){return this.height(t,e)<.05}raycast(t,e,i,n,r,a,o=6e3,c=6){let l=0,h=t,u=e,d=i,p=this.height(t,e);if(i<p)return null;for(;l<o;){let f=Math.max(c,(d-p)*.4);l+=f;let x=t+n*l,g=e+r*l,m=i+a*l,v=Math.max(this.height(x,g),0);if(m<=v){let M=l-f,_=l;for(let b=0;b<8;b++){let w=(M+_)/2,y=i+a*w,T=Math.max(this.height(t+n*w,e+r*w),0);y<=T?_=w:M=w}return{t:_,x:t+n*_,y:e+r*_,z:i+a*_}}h=x,u=g,d=m,p=v}return null}};async function Mh(s,t){let e=await fetch(s);if(!e.ok)throw new Error("Impossibile caricare "+s);let i=(await e.text()).trim(),n=atob(i),r=new Uint8Array(n.length);for(let a=0;a<n.length;a++)r[a]=n.charCodeAt(a);return t&&t(),r.buffer}async function rf(s,t){let e=await(await fetch(s+"terrain.json")).json(),[i,n,r]=await Promise.all([Mh(s+e.near.file,t),Mh(s+e.far.file,t),Mh(s+e.near.landcover,t)]),a=new xl(e.near,new Uint16Array(i)),o=new xl(e.far,new Uint16Array(n));return new bh(e,a,o,new Uint8Array(r))}function af(s){let e=Nn(256,8,3,11),i=Nn(256,16,3,23),n=Nn(256,32,2,37),r=new Uint8Array(256*256*4);for(let o=0;o<256*256;o++)r[o*4]=e[o]*255,r[o*4+1]=i[o]*255,r[o*4+2]=n[o]*255,r[o*4+3]=255;let a=new li(r,256,256,ke);return a.wrapS=a.wrapT=Sn,a.magFilter=ge,a.minFilter=Ze,a.generateMipmaps=!0,a.anisotropy=s.capabilities.getMaxAnisotropy(),a.needsUpdate=!0,a}function of(s,t,e,i){s.onBeforeCompile=n=>{n.uniforms.uDetail=t.uDetail,n.uniforms.uDryness=t.uDryness,n.uniforms.uSnowLine=t.uSnowLine,n.uniforms.uWake=t.uWake,n.uniforms.uWakeBox=t.uWakeBox,e?gl(n,e,i):n.uniforms.uSatMix={value:0};let r=e?i.map((a,o)=>o===0?`vec4 sc = sat_${a}(sp);`:`{ vec4 s2 = sat_${a}(sp); sc.rgb = mix(sc.rgb, s2.rgb, s2.a); sc.a = max(sc.a, s2.a); }`).join(`
`):"vec4 sc = vec4(0.0);";n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;
varying float vNUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vNUp = normalize(mat3(modelMatrix) * objectNormal).y;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vWPos; varying float vNUp;
        uniform sampler2D uDetail; uniform float uDryness; uniform float uSnowLine; uniform float uSatMix;
        uniform sampler2D uWake; uniform vec4 uWakeBox;
        ${e?ml(i):""}`).replace("#include <map_fragment>",`#include <map_fragment>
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
        }`)},s.customProgramCacheKey=()=>"terrain-v3-"+(e?i.join("-"):"nosat")}function lf(s,t,e,i=1,n=96,r=null){let a=s.near,o=Math.floor((a.nx-1)/i)+1,c=Math.floor((a.ny-1)/i)+1,l=a.x1-a.x0,h=a.y1-a.y0,u=new Me({map:t,roughness:.97,metalness:0});of(u,e,r,["near","core"]);let d=new Re;d.name="terreno-vicino";let p=120;for(let f=0;f<c-1;f+=n)for(let x=0;x<o-1;x+=n){let g=Math.min(n,o-1-x)+1,m=Math.min(n,c-1-f)+1,v={s:f===0,n:f+m-1===c-1,w:x===0,e:x+g-1===o-1},M=0;v.s&&(M+=g),v.n&&(M+=g),v.w&&(M+=m),v.e&&(M+=m);let _=g*m+M*2,b=new Float32Array(_*3),w=new Float32Array(_*3),y=new Float32Array(_*2),T=[],L=i,R=0,N=(z,V,G)=>{let Z=Math.min(z*i,a.nx-1),H=Math.min(V*i,a.ny-1),q=a.x0+Z*a.dx,et=a.y0+H*a.dx,lt=a.h[H*a.nx+Z];b[R*3]=q,b[R*3+1]=lt-G,b[R*3+2]=-et;let It=(a.at(Z+L,H)-a.at(Z-L,H))/(2*L*a.dx),W=(a.at(Z,H+L)-a.at(Z,H-L))/(2*L*a.dx),P=Math.hypot(It,1,W);return w[R*3]=-It/P,w[R*3+1]=1/P,w[R*3+2]=W/P,y[R*2]=(q-a.x0)/l,y[R*2+1]=(et-a.y0)/h,R++};for(let z=0;z<m;z++)for(let V=0;V<g;V++)N(x+V,f+z,0);for(let z=0;z<m-1;z++)for(let V=0;V<g-1;V++){let G=z*g+V,Z=G+1,H=G+g,q=H+1;V+z+x+f&1?T.push(G,Z,q,G,q,H):T.push(G,Z,H,Z,q,H)}let F=z=>{let V=[],G=[];for(let[Z,H]of z)V.push(H*g+Z),G.push(N(x+Z,f+H,p));for(let Z=0;Z<V.length-1;Z++)T.push(V[Z],G[Z],V[Z+1],V[Z+1],G[Z],G[Z+1]),T.push(V[Z],V[Z+1],G[Z],V[Z+1],G[Z+1],G[Z])};v.s&&F([...Array(g).keys()].map(z=>[z,0])),v.n&&F([...Array(g).keys()].map(z=>[z,m-1])),v.w&&F([...Array(m).keys()].map(z=>[0,z])),v.e&&F([...Array(m).keys()].map(z=>[g-1,z]));let k=new ce;k.setAttribute("position",new me(b.subarray(0,R*3),3)),k.setAttribute("normal",new me(w.subarray(0,R*3),3)),k.setAttribute("uv",new me(y.subarray(0,R*2),2)),k.setIndex(T),k.computeBoundingSphere(),k.computeBoundingBox();let C=new qt(k,u);C.castShadow=!0,C.receiveShadow=!0,d.add(C)}return{group:d,material:u}}function cf(s,t,e,i=null){let n=s.far,r=s.near,a=n.x1-n.x0,o=n.y1-n.y0,c=n.nx*n.ny,l=new Float32Array(c*3),h=new Float32Array(c*3),u=new Float32Array(c*2),d=(m,v,M)=>r.inside(m,v,M);for(let m=0;m<n.ny;m++)for(let v=0;v<n.nx;v++){let M=m*n.nx+v,_=n.x0+v*n.dx,b=n.y0+m*n.dx,w=n.h[M];d(_,b,-1)&&(w-=45),l[M*3]=_,l[M*3+1]=w,l[M*3+2]=-b;let y=(n.at(v+1,m)-n.at(v-1,m))/(2*n.dx),T=(n.at(v,m+1)-n.at(v,m-1))/(2*n.dx),L=Math.hypot(y,1,T);h[M*3]=-y/L,h[M*3+1]=1/L,h[M*3+2]=T/L,u[M*2]=(_-n.x0)/a,u[M*2+1]=(b-n.y0)/o}let p=[];for(let m=0;m<n.ny-1;m++)for(let v=0;v<n.nx-1;v++){let M=n.x0+v*n.dx,_=n.y0+m*n.dx;if(d(M,_,300)&&d(M+n.dx,_+n.dx,300))continue;let b=m*n.nx+v,w=b+1,y=b+n.nx,T=y+1;p.push(b,w,y,w,T,y)}let f=new ce;f.setAttribute("position",new me(l,3)),f.setAttribute("normal",new me(h,3)),f.setAttribute("uv",new me(u,2)),f.setIndex(p),f.computeBoundingSphere();let x=new Me({map:t,roughness:1,metalness:0});of(x,e,i,["far"]);let g=new qt(f,x);return g.name="terreno-lontano",g.receiveShadow=!1,g.castShadow=!1,{mesh:g,material:x}}function hf(s){let t=s.near,e=new Uint8Array(t.nx*t.ny);for(let n=0;n<e.length;n++){let r=-t.h[n];e[n]=r<=0?0:Math.min(255,Math.round(r/60*255))}let i=new li(e,t.nx,t.ny,In,Oe);return i.magFilter=ge,i.minFilter=ge,i.wrapS=i.wrapT=fi,i.needsUpdate=!0,i}function Sh(s,t,e=!0){return new Promise((i,n)=>{new Ir().load(s,r=>{e&&(r.colorSpace=je),r.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),r.generateMipmaps=!0,r.minFilter=Ze,r.wrapS=r.wrapT=fi,i(r)},void 0,n)})}var Ws=class s extends qt{constructor(){let t=s.SkyShader,e=new gi({name:t.name,uniforms:al.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:ti,depthWrite:!1});super(new Ai(1,1,1),e),this.isSky=!0}};Ws.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new U},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};function uf(s,t){let e=new Date(Date.UTC(s,t+1,0,1,0,0));return e.setUTCDate(e.getUTCDate()-e.getUTCDay()),e}function df(s){let t=s.getUTCFullYear(),e=uf(t,2),i=uf(t,9);return s>=e&&s<i?2:1}function ss(s,t){let[e,i,n]=s.split("-").map(Number),r=Date.UTC(e,i-1,n,0,0,0),a=new Date(r+(t-60)*6e4),o=df(a);return a=new Date(r+(t-o*60)*6e4),a}function Xs(s){let[t,e,i]=s.split("-").map(Number);return Math.round((Date.UTC(t,e-1,i)-Date.UTC(t,0,1))/864e5)+1}function rs(s,t,e){let n=(s.getTime()/864e5+24405875e-1-2451545)/36525,r=((280.46646+n*(36000.76983+3032e-7*n))%360+360)%360,a=357.52911+n*(35999.05029-1537e-7*n),o=.016708634-n*(42037e-9+1267e-10*n),c=a*pt,l=Math.sin(c)*(1.914602-n*(.004817+14e-6*n))+Math.sin(2*c)*(.019993-101e-6*n)+Math.sin(3*c)*289e-6,h=r+l,u=125.04-1934.136*n,d=h-.00569-.00478*Math.sin(u*pt),f=23+(26+(21.448-n*(46.815+n*(59e-5-n*.001813)))/60)/60+.00256*Math.cos(u*pt),x=Math.asin(Math.sin(f*pt)*Math.sin(d*pt)),g=Math.tan(f*pt/2)**2,m=r*pt,v=4/pt*(g*Math.sin(2*m)-2*o*Math.sin(c)+4*o*g*Math.sin(c)*Math.cos(2*m)-.5*g*g*Math.sin(4*m)-1.25*o*o*Math.sin(2*c)),_=(s.getUTCHours()*60+s.getUTCMinutes()+s.getUTCSeconds()/60+s.getUTCMilliseconds()/6e4+v+4*e)%1440;_<0&&(_+=1440);let b=_/4-180,w=t*pt,y=b*pt,T=ot(Math.sin(w)*Math.sin(x)+Math.cos(w)*Math.cos(x)*Math.cos(y),-1,1),R=90-Math.acos(T)/pt,N=0;if(R<85&&R>-.575){let k=Math.tan(R*pt);R>5?N=58.1/k-.07/k**3+86e-6/k**5:N=1735+R*(-518.2+R*(103.4+R*(-12.79+R*.711)))}else R<=-.575&&(N=-20.774/Math.tan(R*pt));R+=N/3600;let F=(Math.atan2(Math.sin(y),Math.cos(y)*Math.sin(w)-Math.tan(x)*Math.cos(w))/pt+180+360)%360;return{elevation:R,azimuth:F,declination:x/pt}}function ff(s,t,e){let i=null,n=null,r=null;for(let a=0;a<=1440;a+=2){let o=rs(ss(s,a),t,e).elevation;r!==null&&(r<-.833&&o>=-.833&&i===null&&(i=a),r>=-.833&&o<-.833&&(n=a)),r=o}return{rise:i,set:n}}function pf(s,t,e){let i=s*pt,n=t*pt;return e.set(Math.sin(n)*Math.cos(i),Math.sin(i),-Math.cos(n)*Math.cos(i)),e}function mf(s){let t=[[1,1700],[45,1650],[80,1900],[110,2300],[140,2800],[165,3600],[290,3600],[315,2500],[340,1900],[366,1700]],e=[[1,.05],[60,0],[110,.1],[150,.45],[190,.85],[235,.95],[270,.75],[300,.4],[330,.15],[366,.05]],i=n=>{for(let r=1;r<n.length;r++)if(s<=n[r][0]){let a=(s-n[r-1][0])/(n[r][0]-n[r-1][0]);return n[r-1][1]+(n[r][1]-n[r-1][1])*a}return n[n.length-1][1]};return{snowLine:i(t),dryness:i(e)}}var vl=class{constructor(t,e,i){this.renderer=t,this.scene=e,this.lat=i.lat,this.lon=i.lon,this.center=i.center,this.shadowRadius=i.shadowRadius,this.sky=new Ws,this.sky.scale.setScalar(3e5),this.sky.renderOrder=-10,this.sky.frustumCulled=!1;let n=this.sky.material.uniforms;n.turbidity.value=3.2,n.rayleigh.value=1.25,n.mieCoefficient.value=.0045,n.mieDirectionalG.value=.86,n.cloudCoverage.value=0,e.add(this.sky),this.envScene=new Yn,this.envSky=new Ws,this.envSky.scale.setScalar(3e5);let r=this.envSky.material.uniforms;for(let c of["turbidity","rayleigh","mieCoefficient","mieDirectionalG"])r[c].value=n[c].value;r.cloudCoverage.value=0,r.showSunDisc.value=0,this.envScene.add(this.envSky),this.pmrem=new Hs(t),this.envRT=null,this.sun=new Or(16777215,4),this.sun.castShadow=!0;let a=this.sun.shadow;a.mapSize.set(i.shadowSize,i.shadowSize);let o=this.shadowRadius;a.camera.left=-o,a.camera.right=o,a.camera.top=o,a.camera.bottom=-o,a.camera.near=100,a.camera.far=8e4,a.bias=-4e-4,a.normalBias=6,a.radius=2,this.sun.target.position.copy(this.center),e.add(this.sun),e.add(this.sun.target),this.hemi=new Nr(12572415,7037264,.25),e.add(this.hemi),e.fog=new gr(11189196,22e-6),this.visibility=6e4,this.sunDir=new U(0,1,0),this.lastEnvDir=new U(0,-1,0),this.elevation=45,this.azimuth=180,this.veil=0,this.fogRT=new pi(32,16,{type:Oe}),this.fogCam=new Be(70,2,1,1e6),this.fogBuf=new Uint8Array(512*4),this.fogTimer=0,this.fogColor=new Bt(11189196)}setVisibility(t){this.visibility=t,this.scene.fog.density=Math.sqrt(-Math.log(.03))/t}setTime(t){let e=rs(t,this.lat,this.lon);this.elevation=e.elevation,this.azimuth=e.azimuth,pf(e.elevation,e.azimuth,this.sunDir),this.sky.material.uniforms.sunPosition.value.copy(this.sunDir),this.envSky.material.uniforms.sunPosition.value.copy(this.sunDir);let i=Math.max(e.elevation,-2),n=1/(Math.sin(Math.max(i,.5)*pt)+.50572*Math.pow(Math.max(i,.5)+6.07995,-1.6364)),a=[.045,.085,.19].map(l=>Math.exp(-l*n)),o=Math.max(...a);this.sun.color.setRGB(a[0]/o,a[1]/o,a[2]/o);let c=Ht(-1.5,4,e.elevation);this.sun.intensity=7.2*c*(.3+.7*a[1])*(1-.55*this.veil),this.hemi.intensity=.04+.1*Ht(-6,25,e.elevation),this.scene.environmentIntensity=.15+.45*Ht(-6,18,e.elevation),this.sun.position.copy(this.center).addScaledVector(this.sunDir,4e4),this.sun.target.position.copy(this.center),this.sun.target.updateMatrixWorld(),this.sun.shadow.needsUpdate=!0,this.renderer.shadowMap.needsUpdate=!0,(this.sunDir.angleTo(this.lastEnvDir)>.6*pt||!this.envRT)&&this.updateEnv()}setVeil(t,e){let i=Math.abs(t-this.veil)>.02;this.veil=t;for(let n of[this.sky,this.envSky]){let r=n.material.uniforms;r.cloudCoverage.value=t>.02?.25+.6*t:0,r.cloudDensity.value=.18+.45*t,r.cloudElevation.value=.15,r.cloudScale.value=12e-5,r.time.value=e}return i}updateEnv(){this.envRT&&this.envRT.dispose(),this.envRT=this.pmrem.fromScene(this.envScene,0,1,1e6),this.scene.environment=this.envRT.texture,this.lastEnvDir.copy(this.sunDir)}update(t,e){if(this.sky.position.copy(e.position),this.fogTimer-=t,this.fogTimer>0)return;this.fogTimer=.4;let i=new U;e.getWorldDirection(i),i.y=0,i.lengthSq()<1e-6&&i.set(0,0,-1),i.normalize(),this.fogCam.position.set(0,0,0),this.fogCam.lookAt(i.x,.05,i.z);let n=this.renderer.getRenderTarget(),r=this.renderer.shadowMap.autoUpdate;this.renderer.shadowMap.autoUpdate=!1,this.renderer.setRenderTarget(this.fogRT),this.renderer.render(this.envScene,this.fogCam),this.renderer.setRenderTarget(n),this.renderer.shadowMap.autoUpdate=r,!this.fogPending&&(this.fogPending=!0,this.renderer.readRenderTargetPixelsAsync(this.fogRT,0,0,32,16,this.fogBuf).then(()=>{this.fogPending=!1,this.applyFog()}).catch(()=>{this.fogPending=!1}))}applyFog(){let t=0,e=0,i=0,n=0;for(let a=7;a<=9;a++)for(let o=4;o<28;o++){let c=(a*32+o)*4;t+=this.fogBuf[c]/255,e+=this.fogBuf[c+1]/255,i+=this.fogBuf[c+2]/255,n++}if(t/=n,e/=n,i/=n,!Number.isFinite(t+e+i))return;let r=.82;this.fogColor.setRGB(ot(t*r,0,4),ot(e*r,0,4),ot(i*r,0,4)),this.scene.fog.color.lerp(this.fogColor,.6)}dispose(){this.envRT&&this.envRT.dispose(),this.pmrem.dispose(),this.fogRT.dispose()}};function Kv(s){let e=Nn(256,8,4,5),i=new Uint8Array(256*256*4);for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=e[r*256+(a+1)%256]-e[r*256+(a-1+256)%256],c=e[(r+1)%256*256+a]-e[(r-1+256)%256*256+a],l=-o*6,h=-c*6,u=1,d=Math.hypot(l,h,u),p=(r*256+a)*4;i[p]=(l/d*.5+.5)*255,i[p+1]=(h/d*.5+.5)*255,i[p+2]=(u/d*.5+.5)*255,i[p+3]=255}let n=new li(i,256,256,ke);return n.wrapS=n.wrapT=Sn,n.minFilter=Ze,n.magFilter=ge,n.generateMipmaps=!0,n.anisotropy=s.capabilities.getMaxAnisotropy(),n.needsUpdate=!0,n}function gf(s,t,e){let i=t.near,n=new dn(4e5,4e5,1,1);n.rotateX(-Math.PI/2);let r={uTime:{value:0},uWaves:{value:Kv(s)},uDepth:{value:e},uDepthRect:{value:new xe(i.x0,i.y0,i.x1-i.x0,i.y1-i.y0)},uWaveAmp:{value:.55}},a=new Me({color:406090,roughness:.055,metalness:0,transparent:!0,envMapIntensity:1});a.onBeforeCompile=c=>{Object.assign(c.uniforms,r),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
        #include <opaque_fragment>`)},a.customProgramCacheKey=()=>"sea-v1";let o=new qt(n,a);return o.name="mare",o.receiveShadow=!0,o.renderOrder=2,o.frustumCulled=!1,{mesh:o,uniforms:r}}function wh(s,t,e,i){let n=[t[0]-s[0],t[1]-s[1],t[2]-s[2]],r=[i[0]-e[0],i[1]-e[1],i[2]-e[2]],a=[s[0]-e[0],s[1]-e[1],s[2]-e[2]],o=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],c=r[0]*r[0]+r[1]*r[1]+r[2]*r[2],l=r[0]*a[0]+r[1]*a[1]+r[2]*a[2],h,u;if(o<=1e-9&&c<=1e-9)h=u=0;else if(o<=1e-9)h=0,u=ot(l/c,0,1);else{let x=n[0]*a[0]+n[1]*a[1]+n[2]*a[2];if(c<=1e-9)u=0,h=ot(-x/o,0,1);else{let g=n[0]*r[0]+n[1]*r[1]+n[2]*r[2],m=o*c-g*g;h=m!==0?ot((g*l-x*c)/m,0,1):0,u=(g*h+l)/c,u<0?(u=0,h=ot(-x/o,0,1)):u>1&&(u=1,h=ot((g-x)/o,0,1))}}let d=s[0]+n[0]*h-(e[0]+r[0]*u),p=s[1]+n[1]*h-(e[1]+r[1]*u),f=s[2]+n[2]*h-(e[2]+r[2]*u);return Math.sqrt(d*d+p*p+f*f)}var Fn=200,yl=class{constructor(t,e){this.terrain=t,this.lines=e.lines||[],this.grid=new Map,this.towers=[],this.group=new Re,this.group.name="linee-elettriche",this.build()}addSeg(t,e,i){let n={a:t,b:e,kind:i},r=Math.floor(Math.min(t[0],e[0])/Fn),a=Math.floor(Math.max(t[0],e[0])/Fn),o=Math.floor(Math.min(t[1],e[1])/Fn),c=Math.floor(Math.max(t[1],e[1])/Fn);for(let l=r;l<=a;l++)for(let h=o;h<=c;h++){let u=l+","+h,d=this.grid.get(u);d||this.grid.set(u,d=[]),d.push(n)}}build(){let t=[],e=[],i=this.terrain;for(let o of this.lines){let c=o.pts.map(x=>[x[0],x[1],Math.max(i.height(x[0],x[1]),0)]);if(c.length<2)continue;let l=o.kind==="hv",h=o.tower,u=l?[[-4.6,.7*h],[4.6,.7*h],[3.4,.86*h],[0,h]]:[[-.75,h],[0,h+.35],[.75,h]],d=[];for(let x=0;x<c.length;x++){let g=c[Math.max(0,x-1)],m=c[Math.min(c.length-1,x+1)],v=m[0]-g[0],M=m[1]-g[1],_=Math.hypot(v,M)||1;d.push([v/_,M/_])}let p=c.map((x,g)=>{let[m,v]=d[g],M=v,_=-m;return u.map(([b,w])=>[x[0]+M*b,x[1]+_*b,x[2]+w])});c.forEach((x,g)=>{this.towers.push({x:x[0],y:x[1],z0:x[2],z1:x[2]+h+1,r:l?4.5:1});let[m,v]=d[g],M=v,_=-m,b=(y,T,L)=>[x[0]+M*y+m*T,x[1]+_*y+v*T,x[2]+L],w=(y,T)=>{e.push(y,T)};if(l){let L=(F,k)=>[b(-F,-F,k),b(F,-F,k),b(F,F,k),b(-F,F,k)],N=[0,.22,.42,.58,.7,.86,1].map(F=>F*h).map(F=>L(3.2+(.8-3.2)*(F/h),F));for(let F=0;F<N.length;F++)for(let k=0;k<4;k++)w(N[F][k],N[F][(k+1)%4]),F+1<N.length&&(w(N[F][k],N[F+1][k]),w(N[F][k],N[F+1][(k+1)%4]));for(let[F,k]of u.slice(0,3))w(b(0,0,k),b(F,0,k)),w(b(F*.2,0,k+1.6),b(F,0,k)),w(b(F,0,k),b(F,0,k-1.6))}else w(b(0,0,0),b(0,0,h+.6)),w(b(-.9,0,h),b(.9,0,h))});let f=l?.03:.02;for(let x=0;x<c.length-1;x++){let g=Math.hypot(c[x+1][0]-c[x][0],c[x+1][1]-c[x][1]),m=ot(g*f,1,l?22:8),v=Math.max(4,Math.min(16,Math.round(g/30)));for(let M=0;M<u.length;M++){let _=p[x][M],b=p[x+1][M],w=_;for(let y=1;y<=v;y++){let T=y/v,L=_[0]+(b[0]-_[0])*T,R=_[1]+(b[1]-_[1])*T,N=_[2]+(b[2]-_[2])*T-4*m*T*(1-T);N=Math.max(N,Math.max(i.height(L,R),0)+(l?8:5));let F=[L,R,N];t.push(w,F),this.addSeg(w,F,o.kind),w=F}}}}let n=o=>{let c=new Float32Array(o.length*3);return o.forEach((l,h)=>{c[h*3]=l[0],c[h*3+1]=l[2],c[h*3+2]=-l[1]}),c},r=new ce;r.setAttribute("position",new me(n(t),3)),this.cables=new hn(r,new Ei({color:2829616,transparent:!0,opacity:.9}));let a=new ce;a.setAttribute("position",new me(n(e),3)),this.towerMesh=new hn(a,new Ei({color:6119782})),this.cables.frustumCulled=!1,this.towerMesh.frustumCulled=!1,this.group.add(this.cables,this.towerMesh)}collide(t,e,i,n,r){let a=Math.sin(n),c=Math.cos(n),l=-a,h=[t,e,i+.9],u=[t,e,i+1+r.lines],d=r.span*.4,p=[u[0]-c*d,u[1]-l*d,u[2]-r.lines*.22],f=[u[0]+c*d,u[1]+l*d,u[2]-r.lines*.22],x=new Set;for(let g of[h,u,p,f])x.add(Math.floor(g[0]/Fn)+","+Math.floor(g[1]/Fn));for(let g of x){let m=this.grid.get(g);if(m){for(let v of m)if(!(Math.abs(v.a[2]-i)>60&&Math.abs(v.b[2]-i)>60)&&(wh(h,u,v.a,v.b)<.8||wh(p,f,v.a,v.b)<.8))return{what:v.kind==="hv"?"cavi dell'alta tensione":"cavi della media tensione"}}}for(let g of this.towers)if(Math.abs(g.x-t)<8&&Math.abs(g.y-e)<8&&i<g.z1&&Math.hypot(g.x-t,g.y-e)<g.r)return{what:"un traliccio"};return null}nearestDistance(t,e,i){let n=1/0,r=Math.floor(t/Fn),a=Math.floor(e/Fn);for(let o=r-1;o<=r+1;o++)for(let c=a-1;c<=a+1;c++){let l=this.grid.get(o+","+c);if(l)for(let h of l)n=Math.min(n,wh([t,e,i],[t,e,i],h.a,h.b))}return n}};var qs=.98;var Th=.2,Jv=1.5;function jv(s){return ot(.58+.0075*(20-s),.45,.92)}var $s={tmax:22,amp:9,td:10,t1500:8,lapse:.75,lapseUp:.62,invBase:1900,invThick:200,invDT:3,w0dir:90,w0kmh:5,w1dir:270,w1kmh:10,w2dir:270,w2kmh:20,veilAm:0,veilPm:.1,tsea:17,breeze:1,dTd:.2,dT1500:0},Eh={blu:{label:"Blu stabile",p:{tmax:21,amp:9,td:2,t1500:10,lapse:.62,lapseUp:.55,invBase:1300,invThick:250,invDT:4,w0kmh:4,w1kmh:8,w2kmh:15,veilAm:0,veilPm:0,dTd:0,dT1500:.1}},piatti:{label:"Cumuli piatti",p:{tmax:22,amp:9,td:12,t1500:8.5,lapse:.74,lapseUp:.6,invBase:1800,invThick:250,invDT:4,w0kmh:5,w1kmh:10,w2kmh:18,veilAm:0,veilPm:.05,dTd:.1,dT1500:0}},buona:{label:"Bella termica",p:{tmax:24,amp:11,td:8,t1500:7,lapse:.82,lapseUp:.62,invBase:2600,invThick:200,invDT:2.5,w0kmh:6,w1kmh:10,w2kmh:18,veilAm:0,veilPm:.05,dTd:.1,dT1500:-.1}},sovra:{label:"Sovrasviluppo",p:{tmax:26,amp:10,td:14,t1500:9,lapse:.88,lapseUp:.78,invBase:4200,invThick:150,invDT:.5,w0kmh:5,w1kmh:8,w2kmh:12,veilAm:0,veilPm:.15,dTd:.4,dT1500:-.3}},velata:{label:"Velata",p:{tmax:20,amp:6,td:9,t1500:8,lapse:.72,lapseUp:.6,invBase:2e3,invThick:200,invDT:2,w0kmh:6,w1kmh:12,w2kmh:25,veilAm:.35,veilPm:.8,dTd:.2,dT1500:0}},ventosa:{label:"Ventosa",p:{tmax:21,amp:7,td:6,t1500:8,lapse:.75,lapseUp:.62,invBase:2200,invThick:200,invDT:2,w0dir:300,w0kmh:18,w1dir:300,w1kmh:30,w2dir:290,w2kmh:45,veilAm:0,veilPm:.1,dTd:0,dT1500:0}}};function Ys(s){return 19.5-5*Math.cos(2*Math.PI*(s-45)/365)}function _l(s,t){let e=(s+180)*pt,i=t/3.6;return[i*Math.sin(e),i*Math.cos(e)]}var Ml=class{constructor(t){this.p={...$s,...t||{}},this.minutes=750,this.sunElev=45,this.cache=null}set(t){Object.assign(this.p,t),this.cache=null}hour(){return this.minutes/60}surfaceT(t=this.minutes){let e=this.p,i=t/60,n=this.veilAt(t),r=e.tmax-3.5*n,a=r-e.amp*(1-.4*n),o;return i<6.5?o=0:i<14.5?o=.5-.5*Math.cos(Math.PI*(i-6.5)/8):o=1-.45*Ht(14.5,21,i),a+(r-a)*o}tdAt(t=this.minutes){return this.p.td+this.p.dTd*(t/60-12)}t1500At(t=this.minutes){return this.p.t1500+this.p.dT1500*(t/60-12)}veilAt(t=this.minutes){let e=t/60;return ot(Gs(this.p.veilAm,this.p.veilPm,Ht(9,17,e)),0,1)}envT(t,e=this.minutes){let i=this.p,n=i.invBase+i.invThick,r=o=>i.invDT*ot((o-i.invBase)/Math.max(10,i.invThick),0,1),a=o=>i.lapse*Math.min(o,n)+(i.lapseUp??i.lapse)*Math.max(0,o-n);return this.t1500At(e)-(a(t)-a(1500))/100+r(t)-r(1500)}parcel(t,e,i=0,n=this.minutes){let r=Math.max(0,(t-e)/(qs-Th)*100),a=i,o=null,c=null,l=20,h=650,u=new Float32Array(h+2),d=t;for(let v=0;v<=h+1;v++){u[v]=d;let M=v*l;d-=(M<r?qs:jv(d))*l/100}let p=v=>{let M=ot(v/l,0,h-.001),_=M|0;return u[_]+(u[_+1]-u[_])*(M-_)},f=p(i)-this.envT(i,n);if(f<=0)return{lcl:r,top:i,cloudTop:null,startEx:f,cu:!1,depth:0,Tp:p};let x=20,g=f;for(a=i+x;a<13e3;a+=x){let v=p(a)-this.envT(a,n);if(v<=0){let M=a-x*(v/(v-g));if(M<=r){o=M;break}c=M,o=r;break}g=v}o===null&&(o=r,c=13e3);let m=c!==null&&c>r+30;return{lcl:r,top:m?r:o,dryTop:m?r:o,cloudTop:m?c:null,startEx:f,cu:m,depth:m?c-r:0,Tp:p}}diag(t=this.minutes,e=this.sunElev){let i=this.surfaceT(t),n=Math.min(this.tdAt(t),i),r=i+Jv,a=this.parcel(r,n,0,t),o=this.veilAt(t),l=.3*(Math.pow(Math.max(0,Math.sin(e*pt)),1.25)*(1-.75*o)),h=a.top,u=h>50?Math.cbrt(.034*l*h):0,d=a.cu?1-Ht(0,500,this.p.invBase-a.lcl):0,p=a.cu?ot(d*Ht(.5,3.5,this.p.invDT)*(.6+.4*Ht(400,0,a.depth)),0,1):0,f;return h<150||u<.4?f="stabile, termica assente o debolissima":a.cu?a.depth<350?f=p>.5?"cumuli piatti che si allargano":"cumuli piatti":a.depth<1500?f=p>.5?"cumuli che si allargano e coprono":"cumuli":a.depth<3500?f="cumuli sviluppati (congestus)":f="sovrasviluppo: rischio temporale":f="termiche blu, senza cumuli",{minutes:t,Ts:i,Td:n,T0:r,lcl:a.lcl,zi:h,cu:a.cu,cloudTop:a.cloudTop,depth:a.depth,wstar:u,flux:l,veil:o,spread:p,sky:f,startEx:a.startEx,Tp:a.Tp}}freeWind(t){let e=this.p,i=_l(e.w0dir,e.w0kmh*1.45),n=_l(e.w1dir,e.w1kmh),r=_l(e.w2dir,e.w2kmh);if(t<=1e3){let o=ot(t/1e3,0,1);return[Gs(i[0],n[0],o),Gs(i[1],n[1],o)]}let a=ot((t-1e3)/1500,0,1);return[Gs(n[0],r[0],a),Gs(n[1],r[1],a)]}surfaceWind(){return _l(this.p.w0dir,this.p.w0kmh)}breeze(t=this.minutes,e=120){if(!this.p.breeze)return{k:0,max:0};let n=this.surfaceT(t)-(this.p.tsea??Ys(e)),r=t/60,a=Ht(1.5,8,n)*Ht(9,12,r)*(1-Ht(17.5,20,r)),[o]=this.surfaceWind();return a*=ot(1-Math.max(0,o)/6,.15,1),{k:a,max:1.5+3*a,dT:n}}forecast(t,e=8,i=18){let n=[];for(let r=e;r<=i;r+=.5){let a=r*60,o=this.diag(a,t(a));n.push({h:r,...o,br:this.breeze(a).max*this.breeze(a).k})}return n}};function bl(s,t,e){let i=[],n=t.p.w1kmh,r=t.p.w0kmh,a=0;s.wstar>.4&&(a+=ot((s.wstar-.4)/2,0,1)*2),s.zi>600&&(a+=ot((s.zi-600)/1200,0,1)),n>25||r>20?(i.push("vento forte in quota: termiche spezzate, attenzione al sottovento"),a-=1.5):n>18&&i.push("vento sostenuto in quota"),s.depth>3500?(i.push("sviluppo verticale: rischio temporale e risucchio"),a-=2):s.depth>1500&&i.push("cumuli alti: occhio al risucchio sotto la base"),s.spread>.5&&i.push("i cumuli tendono a coprire il sole"),s.veil>.5&&i.push("velature: riscaldamento ridotto"),e>16&&i.push(`brezza forte in atterraggio (${Math.round(e)} km/h)`);let o=s.wstar*1.15,c=s.zi<150||s.wstar<.4?"nessuna termica sfruttabile":o<1?"termica debole":o<2?"termica moderata":o<3?"termica buona":"termica forte",l=a>2?"giornata buona":a>1?"giornata volabile":a>0?"volabile, ma povera":"poco volabile";return a<-.5&&(l="sconsigliata"),{verdict:l,term:c,climb:o,notes:i}}var Pe=90,vf={[ve.SEA]:0,[ve.BEACH]:.6,[ve.TOWN]:.9,[ve.CROP]:.62,[ve.GRASS]:.75,[ve.SCRUB]:.7,[ve.WOOD]:.42,[ve.ROCK]:1,[ve.GRAVEL]:.88,[ve.ROAD]:.95,[ve.RAIL]:.9,[ve.PITCH]:.8},Qv=new Set([ve.CROP,ve.GRASS,ve.SCRUB]);function yf(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ah(s,t,e,i){let n=Math.ceil(i*2.5),r=[],a=0;for(let l=-n;l<=n;l++){let h=Math.exp(-(l*l)/(2*i*i));r.push(h),a+=h}for(let l=0;l<r.length;l++)r[l]/=a;let o=new Float32Array(s.length),c=new Float32Array(s.length);for(let l=0;l<e;l++)for(let h=0;h<t;h++){let u=0;for(let d=-n;d<=n;d++)u+=s[l*t+ot(h+d,0,t-1)]*r[d+n];o[l*t+h]=u}for(let l=0;l<e;l++)for(let h=0;h<t;h++){let u=0;for(let d=-n;d<=n;d++)u+=o[ot(l+d,0,e-1)*t+h]*r[d+n];c[l*t+h]=u}return c}function xf(s,t,e){let n=new Float32Array(t*e);for(let o=0;o<n.length;o++)n[o]=s[o]?0:1e9;let r=Pe,a=Pe*1.4142;for(let o=0;o<e;o++)for(let c=0;c<t;c++){let l=o*t+c;c>0&&(n[l]=Math.min(n[l],n[l-1]+r)),o>0&&(n[l]=Math.min(n[l],n[l-t]+r)),c>0&&o>0&&(n[l]=Math.min(n[l],n[l-t-1]+a)),c<t-1&&o>0&&(n[l]=Math.min(n[l],n[l-t+1]+a))}for(let o=e-1;o>=0;o--)for(let c=t-1;c>=0;c--){let l=o*t+c;c<t-1&&(n[l]=Math.min(n[l],n[l+1]+r)),o<e-1&&(n[l]=Math.min(n[l],n[l+t]+r)),c<t-1&&o<e-1&&(n[l]=Math.min(n[l],n[l+t+1]+a)),c>0&&o<e-1&&(n[l]=Math.min(n[l],n[l+t-1]+a))}return n}var Rh=class{constructor(t){let e=t.near;this.x0=e.x0,this.y0=e.y0,this.nx=Math.floor((e.x1-e.x0)/Pe)+1,this.ny=Math.floor((e.y1-e.y0)/Pe)+1;let i=this.nx*this.ny;this.h=new Float32Array(i),this.cls=new Uint8Array(i);for(let l=0;l<this.ny;l++)for(let h=0;h<this.nx;h++){let u=this.x0+h*Pe,d=this.y0+l*Pe,p=0;for(let f=-1;f<=1;f++)for(let x=-1;x<=1;x++)p+=e.height(u+f*30,d+x*30);this.h[l*this.nx+h]=p/9,this.cls[l*this.nx+h]=t.landClass(u,d)}this.hs=Ah(this.h,this.nx,this.ny,2),this.hs1=Ah(this.h,this.nx,this.ny,1),this.gx=new Float32Array(i),this.gy=new Float32Array(i),this.nrm=new Float32Array(i*3),this.lap=new Float32Array(i);for(let l=0;l<this.ny;l++)for(let h=0;h<this.nx;h++){let u=l*this.nx+h,d=(g,m,v)=>g[ot(v,0,this.ny-1)*this.nx+ot(m,0,this.nx-1)];this.gx[u]=(d(this.hs,h+1,l)-d(this.hs,h-1,l))/(2*Pe),this.gy[u]=(d(this.hs,h,l+1)-d(this.hs,h,l-1))/(2*Pe);let p=(d(this.h,h+1,l)-d(this.h,h-1,l))/(2*Pe),f=(d(this.h,h,l+1)-d(this.h,h,l-1))/(2*Pe),x=Math.hypot(p,f,1);this.nrm[u*3]=-p/x,this.nrm[u*3+1]=-f/x,this.nrm[u*3+2]=1/x,this.lap[u]=(d(this.hs1,h+1,l)+d(this.hs1,h-1,l)+d(this.hs1,h,l+1)+d(this.hs1,h,l-1)-4*d(this.hs1,h,l))/(Pe*Pe)}let n=new Uint8Array(i),r=new Uint8Array(i);for(let l=0;l<i;l++)n[l]=this.cls[l]===ve.SEA||this.h[l]<.05?1:0,r[l]=1-n[l];let a=xf(r,this.nx,this.ny),o=xf(n,this.nx,this.ny);this.sd=new Float32Array(i);for(let l=0;l<i;l++)this.sd[l]=n[l]?-a[l]:o[l];let c=Ah(this.sd,this.nx,this.ny,3);this.cx=new Float32Array(i),this.cy=new Float32Array(i);for(let l=0;l<this.ny;l++)for(let h=0;h<this.nx;h++){let u=l*this.nx+h,d=(g,m)=>c[ot(m,0,this.ny-1)*this.nx+ot(g,0,this.nx-1)],p=d(h+1,l)-d(h-1,l),f=d(h,l+1)-d(h,l-1),x=Math.hypot(p,f)||1;this.cx[u]=p/x,this.cy[u]=f/x}this.sea=n}inside(t,e){return t>=this.x0&&e>=this.y0&&t<=this.x0+(this.nx-1)*Pe&&e<=this.y0+(this.ny-1)*Pe}sample(t,e,i){let n=(e-this.x0)/Pe,r=(i-this.y0)/Pe;n=ot(n,0,this.nx-1.001),r=ot(r,0,this.ny-1.001);let a=n|0,o=r|0,c=n-a,l=r-o,h=o*this.nx+a,u=this.nx;return(t[h]*(1-c)+t[h+1]*c)*(1-l)+(t[h+u]*(1-c)+t[h+u+1]*c)*l}shadowed(t,e,i,n){if(n<=.01)return!0;let r=t%this.nx,a=t/this.nx|0,o=this.h[t]+5,c=Math.hypot(e,i)||1e-6,l=e/c,h=i/c,u=n/c;for(let d=Pe;d<6e3;d+=Pe){let p=Math.round(r+l*d/Pe),f=Math.round(a+h*d/Pe);if(p<0||f<0||p>=this.nx||f>=this.ny)return!1;if(this.h[f*this.nx+p]>o+u*d)return!0}return!1}pickSources(t=240,e=420,i=7){let n=yf(i),r=[];for(let o=2;o<this.ny-2;o++)for(let c=2;c<this.nx-2;c++){let l=o*this.nx+c;if(this.sea[l]||this.sd[l]<120)continue;let h=0,u=0;for(let x=-1;x<=1;x++)for(let g=-1;g<=1;g++)h+=vf[this.cls[l+x*this.nx+g]]??.6,u++;h/=u;let d=ot(-this.lap[l]*900,0,1.5),p=Math.hypot(this.gx[l],this.gy[l]),f=h*(.3+d)*(.65+.35*Ht(.08,.45,p))*(.85+.3*n());r.push({k:l,i:c,j:o,score:f,e:h})}r.sort((o,c)=>c.score-o.score);let a=[];for(let o of r){if(a.length>=t)break;let c=this.x0+o.i*Pe,l=this.y0+o.j*Pe;if(a.some(u=>(u.x-c)**2+(u.y-l)**2<e*e))continue;let h=[];for(let u=-3;u<=3;u++)for(let d=-3;d<=3;d++){if(u*u+d*d>10)continue;let p=o.i+d,f=o.j+u;p<0||f<0||p>=this.nx||f>=this.ny||h.push(f*this.nx+p)}a.push({x:c,y:l,h:this.h[o.k],eff:o.e,cells:h,k:o.k,score:o.score})}return a}},Ch=class{constructor(t,e,i,n){this.src=t,this.x=t.x+(n()-.5)*60,this.y=t.y+(n()-.5)*60,this.z0=t.h,this.born=e,this.cutoff=null,this.flux=i,this.phase=n()*10,this.rmul=.85+.35*n(),this.cloud=null,this.id=Math.floor(n()*1e9)}},Sl=class{constructor(t,e,i=11){this.terrain=t,this.day=e,this.ta=new Rh(t),this.sources=this.ta.pickSources(),this.rnd=yf(i);for(let n of this.sources)n.E=this.rnd()*.5,n.thr=1,n.insol=0,n.active=null,n.flux=0,n.top=0;this.thermals=[],this.clouds=[],this.t=0,this.insolTimer=0,this.lastSun=[0,0,0],this.diag=null,this.windShear=1,this.dryness=0,this.breeze={k:0,max:0}}updateInsolation(t){let[e,i,n]=t,r=this.ta;for(let a of this.sources){let o=0;for(let c of a.cells){let l=r.nrm[c*3]*e+r.nrm[c*3+1]*i+r.nrm[c*3+2]*n;l<=0||r.shadowed(c,e,i,n)||(o+=l*(vf[r.cls[c]]??.6)*(Qv.has(r.cls[c])?.8+.35*this.dryness:1))}a.insol=o/a.cells.length}this.lastSun=[e,i,n]}meanWind(t,e){let i=(t+e)/2;return this.day.freeWind(i)}columnCenter(t,e,i){let n=t.rise||1.5,r=Math.max(0,e-t.z0),a=this.meanWind(t.z0,e);return i[0]=t.x+a[0]*r/n,i[1]=t.y+a[1]*r/n,i}update(t,e,i){this.t+=t;let n=this.day,r=this.diag;if(!r)return;this.insolTimer-=t;let a=Math.abs(e[0]-this.lastSun[0])+Math.abs(e[1]-this.lastSun[1])+Math.abs(e[2]-this.lastSun[2]);(this.insolTimer<=0||a>.02)&&(this.updateInsolation(e),this.insolTimer=90);let o=n.freeWind(1e3),c=Math.hypot(o[0],o[1]);this.windShear=1-.65*Ht(6,12,c);let l=1-.75*r.veil,h=Ht(1,15,Math.asin(ot(e[2],-1,1))/pt),u=this.breeze;for(let f of this.sources){let x=i?i(f.x,f.y):0,g=this.ta.sd[f.k],m=u.k*(1-Ht(600,1500+3500*u.k,g))*.75,v=.34*f.insol*l*h*(1-.85*x)*(1-m);f.flux=v;let M=ot((f.insol-.45)*2.2,-.6,1),b=r.T0+M-qs*f.h/100-n.envT(f.h);if(f.active){f.E-=t/f.activeDur,(f.E<=0||b<.2)&&(f.active.cutoff=this.t,f.active=null,f.E=0);continue}if(b<.25||r.zi-f.h<180){f.E=Math.max(0,f.E-t/1200);continue}if(f.E+=v*t/(.34*.55*720),f.E>=f.thr){let w=new Ch(f,this.t,v,this.rnd),y=Math.min(r.zi+M*60,r.zi+120);w.top=y,w.lcl=r.lcl,w.cu=r.cu,w.cloudTop=r.cloudTop,w.wstar=Math.cbrt(.034*Math.max(v,.02)*Math.max(80,y-f.h))*this.windShear,w.rise=Math.max(.9,.62*w.wstar),f.active=w,f.activeDur=360+420*this.rnd(),f.E=1,f.thr=.75+.6*this.rnd(),this.thermals.push(w)}}let d=[];for(let f of this.thermals){f.top=Math.max(f.z0+100,r.zi),f.lcl=r.lcl,f.cu=r.cu,f.cloudTop=r.cloudTop;let x=f.z0+f.rise*(this.t-f.born),g=f.cutoff===null?f.z0:f.z0+f.rise*(this.t-f.cutoff);if(f.front=x,f.base=g,f.cu&&!f.cloud&&!f.noCloud&&x>=f.lcl-20){let m=[0,0];this.columnCenter(f,f.lcl,m);let v=ot(.25+f.flux*2.2+.4*r.spread+.25*Ht(300,1500,r.depth),.2,.95),M=this.clouds.find(_=>_.fed&&_.a>.2&&Math.hypot(_.x-m[0],_.y-m[1])<_.R*1.1);M?f.cloud=M:this.rnd()<v?(f.cloud={x:m[0],y:m[1],base:f.lcl,born:this.t,g:0,a:0,R:0,H:0,fed:!0,seed:f.id,Rmax:ot(90+.16*Math.min(r.depth,2500)+320*f.flux,80,480)*(1+1.5*r.spread),depth:r.depth},this.clouds.push(f.cloud)):f.noCloud=!0}if(f.cloud){let m=f.cloud;if(m.depth=r.depth,m.base=r.lcl,f.cutoff===null||g<f.lcl){let v=[0,0];this.columnCenter(f,f.lcl,v),m.x+=(v[0]-m.x)*Math.min(1,t/20),m.y+=(v[1]-m.y)*Math.min(1,t/20),m.fed=!0}else m.fed=!1}if(g>f.top+50){f.cloud&&(f.cloud.fed=!1);continue}d.push(f)}this.thermals=d;let p=[];for(let f of this.clouds){let x=n.freeWind(f.base+f.H*.4);f.fed||(f.x+=x[0]*t,f.y+=x[1]*t),f.fed?(f.g=Math.min(1,f.g+t/240),f.a=Math.min(1,f.a+t/120),f.dying=0):(f.dying=(f.dying||0)+t,f.dying>120&&(f.a-=t/(240+260*r.spread)),f.g=Math.min(1.25,f.g+t/(900/(.3+r.spread)))),f.R=f.Rmax*(.25+.75*f.g),f.H=Math.max(40,Math.min(f.depth,3500)*Math.pow(Math.min(f.g,1),.7)),(f.a>0||f.fed)&&p.push(f)}this.clouds=p}vertical(t,e,i,n){let r=0,a=[0,0],o=this.t,c=0;for(let l of this.thermals){if(Math.abs(l.x-t)>4500||Math.abs(l.y-e)>4500)continue;let h=Math.max(l.z0,l.base),u=l.cu?Math.max(l.front,0):Math.min(l.front,l.top);if(i<h-30||i>u+60)continue;let d=l.cu?l.lcl:l.top,p=Math.max(60,d-l.z0),f=ot((i-l.z0)/p,0,1.4);this.columnCenter(l,Math.min(i,d+200),a);let x=Math.hypot(t-a[0],e-a[1]),g=.102*Math.cbrt(Math.min(f,1))*(1-.25*Math.min(f,1))*p,m=ot(1*g+25,30,180)*l.rmul;if(x>m*3.4)continue;let v,M=l.cloud?ot(l.cloud.g*1.4,0,1)*l.cloud.a:0;if(f<=1){if(v=1.6*Math.cbrt(Math.max(f,.004))*(1-.88*f*f),l.cu&&l.cloud){let L=M*ot(l.cloud.depth/1400,.25,1.2)*Ht(.72,1,f);v+=.75*L,c=Math.max(c,L)}}else if(l.cu&&l.cloud&&i<l.lcl+l.cloud.H){let L=(i-l.lcl)/Math.max(50,l.cloud.H);v=(.6+.5*ot(l.cloud.depth/1500,0,1))*(1-L)*M+.1}else v=.19*Math.max(0,1-(f-1)*6);let _=Ht(h-30,h+40,i)*(1-Ht(u-40,u+60,i)),b=o-l.born,w=.88+.12*Math.sin(o*.21+l.phase)*Math.sin(o*.053+l.phase*2),y=1.8*l.wstar*v*_*w*Ht(0,60,b),T=x/m;r+=y*(Math.exp(-T*T)-.15*Math.exp(-((T-2.1)**2)/.8)),T<2&&(r+=.22*y*Math.sin(o*1.9+t*.05+l.phase)*Math.sin(o*1.3-e*.04)*Ht(.3,1.2,T))}return n&&(n.v=c),r}cloudDensity(t,e,i){let n=0;for(let r of this.clouds){if(i<r.base-5||i>r.base+r.H+20)continue;let a=(i-r.base)/Math.max(r.H,1),o=r.R*Math.pow(Math.max(.05,1-a*a),.5),c=Math.hypot(t-r.x,e-r.y);c<o&&(n=Math.max(n,r.a*Ht(o,o*.6,c)))}return n}shadeAt(t,e,i){let[n,r,a]=i;if(a<.05)return 1;let o=0,c=Math.max(this.terrain.height(t,e),0);for(let l of this.clouds){let h=l.base+l.H*.3-c;if(h<=0)continue;let u=t+n/a*h,d=e+r/a*h,p=Math.hypot(u-l.x,d-l.y);p<l.R&&(o=Math.max(o,l.a*Ht(l.R,l.R*.55,p)*ot(.5+l.H/600,.5,1)))}return o}};var Ci={NONE:0,TREE:1,BUILDING:2,URBAN:3},wl=new Uint8Array(512);{let s=1234567,t=Array.from({length:256},(e,i)=>i);for(let e=255;e>0;e--){s=s*16807%2147483647;let i=s%(e+1);[t[e],t[i]]=[t[i],t[e]]}for(let e=0;e<512;e++)wl[e]=t[e&255]}var Lh=s=>s*s*(3-2*s);function _f(s,t,e){let i=Math.floor(s),n=Math.floor(t),r=Math.floor(e),a=Lh(s-i),o=Lh(t-n),c=Lh(e-r),l=i&255,h=n&255,u=r&255,d=(w,y,T)=>wl[wl[wl[w]+y]+T]/127.5-1,p=l+1&255,f=h+1&255,x=u+1&255,g=d(l,h,u)+(d(p,h,u)-d(l,h,u))*a,m=d(l,f,u)+(d(p,f,u)-d(l,f,u))*a,v=d(l,h,x)+(d(p,h,x)-d(l,h,x))*a,M=d(l,f,x)+(d(p,f,x)-d(l,f,x))*a,_=g+(m-g)*o,b=v+(M-v)*o;return _+(b-_)*c}function Li(s,t,e){return(_f(s,t,e)+.5*_f(s*2.03+17.1,t*2.03-9.3,e*2.03+4.7))*2.41}var Tl=class{constructor(t){this.terrain=t;let e=5;this.d=e,this.x0=bi.x0,this.y0=bi.y0,this.nx=Math.ceil((bi.x1-bi.x0)/e),this.ny=Math.ceil((bi.y1-bi.y0)/e),this.h=new Uint8Array(this.nx*this.ny),this.k=new Uint8Array(this.nx*this.ny),this.buildings=0,this.fillFromLandcover()}inside(t,e){return t>=this.x0&&e>=this.y0&&t<this.x0+this.nx*this.d&&e<this.y0+this.ny*this.d}fillFromLandcover(){let t=this.terrain,e=t.near;for(let i=0;i<this.ny;i++){let n=this.y0+(i+.5)*this.d,r=Math.round((n-e.y0)/e.dx);for(let a=0;a<this.nx;a++){let o=this.x0+(a+.5)*this.d,c=Math.round((o-e.x0)/e.dx),l=t.landcover[r*e.nx+c],h=i*this.nx+a,u=(a*73856093^i*19349663)&1023;l===ve.WOOD?(this.h[h]=7+u%6,this.k[h]=Ci.TREE):l===ve.TOWN?(this.h[h]=6,this.k[h]=Ci.URBAN):(this.h[h]=0,this.k[h]=0)}}}setBuildings(t){for(let i=0;i<this.k.length;i++)this.k[i]===Ci.URBAN&&(this.k[i]=0,this.h[i]=0);let e=this.d;for(let i of t){let n=i.ring,r=1/0,a=-1/0,o=1/0,c=-1/0;for(let x=0;x<n.length;x+=2)r=Math.min(r,n[x]),a=Math.max(a,n[x]),o=Math.min(o,n[x+1]),c=Math.max(c,n[x+1]);let l=Math.max(0,Math.floor((r-this.x0)/e)),h=Math.min(this.nx-1,Math.floor((a-this.x0)/e)),u=Math.max(0,Math.floor((o-this.y0)/e)),d=Math.min(this.ny-1,Math.floor((c-this.y0)/e)),p=Math.min(255,Math.round(i.h)),f=0;for(let x=u;x<=d;x++){let g=this.y0+(x+.5)*e;for(let m=l;m<=h;m++){let v=this.x0+(m+.5)*e;if(ty(v,g,n)){let M=x*this.nx+m;(this.k[M]!==Ci.BUILDING||this.h[M]<p)&&(this.h[M]=p,this.k[M]=Ci.BUILDING),f++}}}if(!f&&l<=h&&u<=d){let x=(u+d>>1)*this.nx+(l+h>>1);this.h[x]=Math.max(this.h[x],p),this.k[x]=Ci.BUILDING}}this.buildings=t.length}at(t,e,i){if(this.inside(t,e)){let r=Math.floor((e-this.y0)/this.d)*this.nx+Math.floor((t-this.x0)/this.d);return i.h=this.h[r],i.k=this.k[r],i}let n=this.terrain.landClass(t,e);return n===ve.WOOD?(i.h=9,i.k=Ci.TREE):n===ve.TOWN?(i.h=6,i.k=Ci.URBAN):(i.h=0,i.k=0),i}buildingHeight(t,e){if(!this.inside(t,e))return 0;let i=Math.floor((e-this.y0)/this.d)*this.nx+Math.floor((t-this.x0)/this.d);return this.k[i]===Ci.BUILDING?this.h[i]:0}};function ty(s,t,e){let i=!1;for(let n=0,r=e.length-2;n<e.length;r=n,n+=2){let a=e[n],o=e[n+1],c=e[r],l=e[r+1];o>t!=l>t&&s<(c-a)*(t-o)/(l-o+1e-12)+a&&(i=!i)}return i}var jr=[];for(let s=3;s<60;s+=4)jr.push(s);for(let s=62;s<160;s+=8)jr.push(s);for(let s=165;s<=320;s+=15)jr.push(s);var Mf=[4,9,14,20,27,35];function Ph(s,t,e,i,n,r,a,o,c){c.sig=0,c.def=0,c.wm=0,c.H=0,c.kind=0,c.L=10;let l=Math.hypot(r,a);if(l<.8)return c;let h=r/l,u=a/l,d={h:0,k:0},p=7*o;for(let f=0;f<jr.length;f++){let x=jr[f],g=e-h*x,m=i-u*x;s.at(g,m,d);let v=d.h;if(v<2.5||x>26*v)continue;let M=n-Math.max(t.height(g,m),0),_=v*(1.15+.85*Ht(0,5,x/v)-.35*Ht(8,25,x/v));if(M>_||M<-2)continue;let b=x/v,w=d.k===Ci.BUILDING?1:d.k===Ci.URBAN?.75:.6,y=1-Ht(.55*_,_,M),T=.42*l*Math.exp(-b/p)*y*w;T>c.sig&&(c.sig=T,c.H=v,c.kind=d.k,c.L=ot(.7*v,4,22)),c.def=Math.max(c.def,.75*Math.exp(-b/(3.5*o))*y*w),c.wm=Math.min(c.wm,-.2*l*Math.exp(-(((b-2.2)/1.4)**2))*y*w)}for(let f=0;f<Mf.length;f++){let x=Mf[f],g=e+h*x,m=i+u*x;s.at(g,m,d);let v=d.h;if(v<4||d.k===Ci.TREE||x>2*v)continue;let M=n-Math.max(t.height(g,m),0);M>1.4*v||M<0||(c.wm=Math.max(c.wm,.25*l*(1-x/(2*v))*(1-Ht(.8*v,1.4*v,M))))}return c}var El=class{constructor(t,e,i=256,n=10){this.atmo=t,this.N=i,this.cell=n,this.data=new Uint8Array(i*i),this.tex=new li(this.data,i,i,In,Oe),this.tex.magFilter=ge,this.tex.minFilter=ge,this.tex.needsUpdate=!0,this.u=e,this.u.uWake.value=this.tex,this.on=!1,this.row=0,this.cx=0,this.cy=0,this.wk={sig:0,def:0,wm:0,H:0,kind:0,L:10},this.w={u:0,v:0}}toggle(t=!this.on){return this.on=t,this.u.uWakeBox.value.w=t?1:0,this.row=0,this.fresh=!1,t}update(t,e){if(!this.on)return;let i=this.N,n=this.cell,r=this.atmo,a=r.terrain;this.row===0&&(this.cx=Math.round(t/50)*50,this.cy=Math.round(e/50)*50,this.x0=this.cx-i*n/2,this.y0=this.cy-i*n/2);let o=6;for(let c=0;c<o&&this.row<i;c++,this.row++){let l=this.y0+(this.row+.5)*n;for(let h=0;h<i;h++){let u=this.x0+(h+.5)*n,d=Math.max(a.height(u,l),0);r.windAt(u,l,d+10,this.w);let p=0;r.obstacles&&(p=Ph(r.obstacles,a,u,l,d+8,this.w.u,this.w.v,r.stab,this.wk).sig);let f=r.dynamic(u,l,d+15,this.w),x=.32*(f.U||0)*f.lee*r.stabRotor*(.35+.65*f.sep);p=Math.sqrt(p*p+x*x)*r.turbScale,this.data[this.row*i+h]=Math.min(255,Math.round(p/2.5*255))}}this.row>=i&&(this.tex.needsUpdate=!0,this.u.uWakeBox.value.set(this.x0,this.y0,i*n,1),this.row=0,this.fresh=!0)}};var Al=class{constructor(t,e){this.terrain=t,this.day=e,this.field=new Sl(t,e),this.ta=this.field.ta,this.sun=[0,0,1],this.sunElev=45,this.doy=120,this.acc=0,this.diagTimer=0,this.diag=e.diag(),this.field.diag=this.diag,this.br={k:0,max:0},this.tmp={u:0,v:0},this.tmpLow={u:0,v:0},this.obstacles=null,this.turbScale=1,this.stab=1,this.stabRotor=1,this.adv=[0,0],this.wake={sig:0,def:0,wm:0,H:0,kind:0,L:10},this.turb={sO:0,LO:10,sR:0,sM:0}}setTime(t,e,i,n,r){this.day.minutes=t,this.day.sunElev=i,this.sun=e,this.sunElev=i,this.doy=n,this.field.dryness=r}refreshDiag(){this.diag=this.day.diag(this.day.minutes,this.sunElev),this.field.diag=this.diag,this.br=this.day.breeze(this.day.minutes,this.doy),this.field.breeze=this.br;let t=this.diag.wstar||0;this.stab=ot(1.3-.22*t+.3*this.br.k,.7,1.6),this.stabRotor=ot(1.35-.18*t,.8,1.5)}stepField(t){this.diagTimer-=t,this.diagTimer<=0&&(this.refreshDiag(),this.diagTimer=8),this.field.update(t,this.sun,(e,i)=>this.field.shadeAt(e,i,this.sun))}update(t){let e=this.day.surfaceWind();this.adv[0]+=e[0]*t,this.adv[1]+=e[1]*t,this.acc+=t;let i=0;for(;this.acc>=.5&&i<8;)this.acc-=.5,this.stepField(.5),i++}prewarm(t,e,i=30){this.field.thermals=[],this.field.clouds=[];for(let r of this.field.sources)r.active=null,r.E=Math.random()*.8;let n=5;for(let r=-i*60;r<=0;r+=n){let a=t+r/60,o=e(a);this.setTime(a,o.sun,o.elev,this.doy,this.field.dryness),r===-i*60&&this.refreshDiag(),this.stepField(n)}this.refreshDiag()}breezeAt(t,e,i,n){n.u=0,n.v=0,n.w=0;let r=this.br.k;if(r<.02||!this.ta.inside(t,e))return n;let a=this.ta,o=a.sample(a.sd,t,e),c=1500+4500*r,l=o<0?Ht(-6e3,-300,o):1-Ht(.3*c,c,o),h=250+450*r,u;i<.6*h?u=1:i<h?u=1-(i-.6*h)/(.4*h):i<2.2*h?u=-.25*Math.sin(Math.PI*(i-h)/(1.2*h)):u=0;let d=this.terrain.height(t,e)+i,p=this.br.max*l*u*(1-.7*Ht(350,1e3,d));return n.u=p*a.sample(a.cx,t,e),n.v=p*a.sample(a.cy,t,e),i<1e3&&(n.w=.9*r*Math.exp(-(((o-c)/450)**2))),n}windAt(t,e,i,n){let r=this.day,a=this.terrain.height(t,e),o=a<.05,c=Math.max(i-Math.max(a,0),.5),l=o?5e-4:.25,h=Math.min(1.6,Math.log(c/l+1)/Math.log(10/l+1)),u=r.surfaceWind(),d=r.freeWind(i),p=Ht(120,450,c);n.u=u[0]*h*(1-p)+d[0]*p,n.v=u[1]*h*(1-p)+d[1]*p;let f=this.breezeAt(t,e,c,this.tmp);return n.u+=f.u,n.v+=f.v,n.front=f.w,n.agl=c,n}dynamic(t,e,i,n){let r=this.ta;if(!r.inside(t,e))return{w:0,lee:0};let a=r.sample(r.gx,t,e),o=r.sample(r.gy,t,e),c=Math.max(r.sample(r.hs,t,e),0),l=Math.max(i-c,0),h=this.windAt(t,e,c+80,{u:0,v:0}),u=h.u*a+h.v*o,d=Math.hypot(h.u,h.v),p=u>0?.55*u*Math.exp(-l/170):.7*u*Math.exp(-l/260);p=ot(p,-3.5,4);let f=d>1?ot(-u/(.22*d),0,1)*Math.exp(-l/320):0,x=Ht(.2,.55,Math.hypot(a,o));return{w:p,lee:f,U:d,sep:x}}vertical(t,e,i){let n=this.diag,r=this.field.vertical(t,e,i);return i<n.zi&&n.wstar>.3&&(r-=.12*n.wstar*(1-Ht(n.zi-150,n.zi,i))),r}airAt(t,e,i,n,r){this.windAt(t,e,i,r);let a=this.dynamic(t,e,i,r),o={v:0},c=this.field.vertical(t,e,i,o),l=this.diag;i<l.zi&&l.wstar>.3&&(c-=.12*l.wstar*(1-Ht(l.zi-150,l.zi,i))),c+=a.w+r.front;let h=this.turbScale,u=Math.hypot(r.u,r.v),d=this.turb,p=this.wake;if(p.sig=0,p.def=0,p.wm=0,p.kind=0,h>0&&this.obstacles&&r.agl<85){let m=this.windAt(t,e,Math.max(this.terrain.height(t,e),0)+10,this.tmpLow);Ph(this.obstacles,this.terrain,t,e,i,m.u,m.v,this.stab,p),r.u*=1-.9*p.def*Math.min(1,h),r.v*=1-.9*p.def*Math.min(1,h),c+=p.wm*h}d.sO=p.sig*h,d.LO=p.L,d.sR=h*.32*(a.U||u)*a.lee*this.stabRotor*(.35+.65*a.sep);let f=i<l.zi?Ht(25,160,r.agl):0;d.sM=h*(.08*u*Math.exp(-r.agl/70)+.2*(l.wstar||0)*f);let x=this.adv[0],g=this.adv[1];if(d.sO>.01){let m=d.LO,v=(t-x)/m,M=(e-g)/m,_=i/m*1.3+n*.35;c+=d.sO*.8*Li(v,M,_),r.u+=d.sO*Li(v+31.7,M,_),r.v+=d.sO*Li(v,M-23.1,_)}if(d.sR>.01){let m=(t-x)/38,v=(e-g)/38,M=i/30+n*.12;c+=d.sR*Li(m+101,v,M),r.u+=d.sR*.8*Li(m,v+57,M),r.v+=d.sR*.8*Li(m-77,v,M)}if(d.sM>.01){let m=(t-x)/24,v=(e-g)/24,M=i/20+n*.2;c+=d.sM*.7*Li(m-200,v,M),r.u+=d.sM*.6*Li(m,v+300,M)}return r.turb=Math.sqrt(d.sO*d.sO+d.sR*d.sR+d.sM*d.sM),r.wakeKind=d.sO>.4?p.kind:0,r.rotor=d.sR,r.w=c,r.suck=o.v,r.lee=a.lee,r}gustTip(t,e,i,n){let r=this.turb,a=this.adv[0],o=this.adv[1],c=0;if(r.sO>.01){let l=r.LO;c+=r.sO*.8*Li((t-a)/l,(e-o)/l,i/l*1.3+n*.35)}return r.sR>.01&&(c+=r.sR*Li((t-a)/38+101,(e-o)/38,i/30+n*.12)),r.sM>.01&&(c+=r.sM*.7*Li((t-a)/24-200,(e-o)/24,i/20+n*.2)),c}cloudDensity(t,e,i){return this.field.cloudDensity(t,e,i)}surfaceWind(t,e){let i={u:0,v:0};return this.windAt(t,e,Math.max(this.terrain.height(t,e),0)+6,i),i}};var Un=.2777777777777778,Ve={ena:{id:"ena",label:"EN-A",name:"EN-A scuola/intermedia",vmin:24*Un,vms:31*Un,vtrim:37*Un,vmax:48*Un,wbrake:1.8,wmin:1.1,wmax:2.05,bankMax:48,tauBank:1.2,tauSpeed:1.8,flatYaw:.2,stallTime:2,pitchDamp:1.6,span:11,rootChord:2.85,tipChord:.95,arcDeg:50,lines:7.2,cells:38,dyn:{m:95,mw:12,S:26,a:3.4,alpha0:-.03,alphaTrim:8.5,barDeg:6,brakeDeg:4,SCdp:.45,CD0:.03,Ki:.07,bStall:.85,brakeExp:1.25,Cq:1300,Ix:1.25,rollW:1.55,rollZ:.32,wsBank:10,sepT:.55,kd:.5,surgeCol:.35,marginA:11.2,marginF:10.8,colYaw:1.3,colBank:60,hold:.7,tauOpen:.9,tauFront:.6,cravP:0,frontToAsym:.15,bSpinTrim:.97,bSpinSlowDrop:.27,spinT:.65,spinRate:1.9,spinExit:.6,spiralLock:0,surge:1,recover:.9,earsTau:1,rollTau:2.6,rollEnMax:1.45,spiralIn:.45,spiralTau:2.6,spiralOut:2.2,unloadDeg:16,bstSlow:.6,SCb:27,bstOpen:.55},colors:[15922423,2060233,15922423,15909424],pilotColor:2896960},enc:{id:"enc",label:"EN-C",name:"EN-C sportiva",vmin:25*Un,vms:33*Un,vtrim:39*Un,vmax:57*Un,wbrake:1.85,wmin:1,wmax:2.35,bankMax:56,tauBank:.75,tauSpeed:1.4,flatYaw:.1,stallTime:1.2,pitchDamp:1.1,span:12.2,rootChord:2.45,tipChord:.65,arcDeg:44,lines:7.5,cells:52,dyn:{m:95,mw:10,S:22.5,a:3.6,alpha0:-.03,alphaTrim:8,barDeg:7.5,brakeDeg:4,SCdp:.36,CD0:.026,Ki:.06,bStall:.78,brakeExp:1.25,Cq:650,Ix:1.2,rollW:1.8,rollZ:.26,wsBank:14,sepT:.32,kd:.32,surgeCol:.8,marginA:10,marginF:9.5,colYaw:2.3,colBank:85,hold:1.6,tauOpen:2,tauFront:1,cravP:.3,frontToAsym:.4,bSpinTrim:.9,bSpinSlowDrop:.3,spinT:.35,spinRate:2.7,spinExit:.9,spiralLock:.97,surge:1.6,recover:1.3,earsTau:1.6,rollTau:2.4,rollEnMax:1.5,spiralIn:.5,spiralTau:2,spiralOut:2.4,unloadDeg:16,bstSlow:.5,SCb:23,bstOpen:.45},colors:[14036783,16119285,1908001,14036783],pilotColor:2237996}};for(let s of Object.values(Ve))s.kL=(s.wbrake-s.wmin)/(s.vms-s.vmin)**2,s.kR=(s.wmax-s.wmin)/(s.vmax-s.vms)**2;var Zs=1.225;function Ih(s){return Zs*Math.pow(Math.max(.2,1-22558e-9*s),4.2559)}function ey(s,t){let e=s.dyn;return t<=e.bStall?s.vtrim-(s.vtrim-s.vmin)*Math.pow(t/e.bStall,e.brakeExp):s.vmin}function iy(s){let t=s.dyn,e=9.81;t.hp=t.mw/t.m*s.lines,t.hw=s.lines-t.hp,t.I=((t.m-t.mw)*t.hp*t.hp+t.mw*t.hw*t.hw)*t.Ix,t.chord=t.S/s.span,t.halfSpan=s.span/2,t.swingL=t.swingL??.3*s.lines,t.appTau=t.appTau??.4;let i=41,n={c:[],V:[],gam:[],th:[],thR:[],alpha:[],dCL:[],dCD:[]},r=t.m*e,a=l=>{let h;l<0?h=s.vtrim+-l*(s.vmax-s.vtrim):h=ey(s,Math.min(l,t.bStall));let u=Qr(s,h),d=-Math.asin(Math.min(.9,u/h)),p=.5*Zs*h*h,f=p*t.SCdp,x=r*Math.cos(d),g=Math.max(.004*p*t.S,r*Math.sin(-d)-f),m=[Math.cos(d),Math.sin(d)],v=[-Math.sin(d),Math.cos(d)],M=[x*v[0]-g*m[0],x*v[1]-g*m[1]],_=[-f*m[0],-f*m[1]],b=[t.hw*M[0]-t.hp*_[0],t.hw*M[1]-t.hp*_[1]],w=Math.atan2(-b[0],b[1]);return{V:h,gam:d,th:w,CLreq:x/(p*t.S),CDreq:g/(p*t.S)}},o=a(0);t.thRig0=t.alphaTrim*Math.PI/180-o.th+o.gam;let c=Math.PI/180;for(let l=0;l<i;l++){let h=-1+2*l/(i-1),u=a(h),d=h>t.bStall?(h-t.bStall)/(1-t.bStall):0,p=t.thRig0+(h<0?h*t.barDeg:Math.min(h,1)*t.brakeDeg+d*4)*c,f=u.th+p-u.gam,x=u.CLreq-t.a*(f-t.alpha0),g=u.CDreq-(t.CD0+t.Ki*u.CLreq*u.CLreq);if(h>t.bStall){let m=n.c.findIndex(M=>M>=t.bStall-1e-9),v=m>=0?m:n.c.length-1;x=n.dCL[v],g=n.dCD[v]+d*.12}n.c.push(h),n.V.push(u.V),n.gam.push(u.gam),n.th.push(u.th),n.thR.push(p),n.alpha.push(f),n.dCL.push(x),n.dCD.push(g)}t.tab=n,t.CLmax=2*r/(Zs*t.S*(.965*s.vmin)**2),t.alphaEq0=n.alpha[(i-1)/2],t.alphaColA=t.alphaEq0-t.marginA*c,t.alphaColF=t.alphaEq0-t.marginF*c}function ui(s,t,e){let i=s.tab,n=i.c.length,r=(Math.max(-1,Math.min(1,e))+1)/2*(n-1),a=Math.min(n-2,Math.floor(r)),o=r-a;return i[t][a]*(1-o)+i[t][a+1]*o}function Qr(s,t){if(t>=s.vms)return s.wmin+s.kR*(t-s.vms)**2;let e=s.vms-t,i=s.wmin+s.kL*e*e;return t<s.vmin&&(i+=(s.vmin-t)*1.6),i}function bf(s){return Qr(s,s.vtrim)}function Dh(s){let t={v:s.vtrim,ld:0};for(let e=s.vmin;e<=s.vmax;e+=.02){let i=e/Qr(s,e);i>t.ld&&(t={v:e,ld:i})}return t}function Sf(s,t){let e=s.getContext("2d"),i=window.devicePixelRatio||1,n=s.clientWidth||260,r=s.clientHeight||120;s.width=n*i,s.height=r*i,e.setTransform(i,0,0,i,0,0),e.clearRect(0,0,n,r);let a=20,o=60,c=2.6,l={l:28,r:8,t:8,b:20},h=f=>l.l+(f-a)/(o-a)*(n-l.l-l.r),u=f=>l.t+f/c*(r-l.t-l.b);e.strokeStyle="rgba(255,255,255,0.15)",e.lineWidth=1,e.font="10px system-ui, sans-serif",e.fillStyle="rgba(255,255,255,0.55)";for(let f=20;f<=60;f+=10)e.beginPath(),e.moveTo(h(f),l.t),e.lineTo(h(f),r-l.b),e.stroke(),e.fillText(String(f),h(f)-6,r-6);for(let f=0;f<=2.5;f+=.5)e.beginPath(),e.moveTo(l.l,u(f)),e.lineTo(n-l.r,u(f)),e.stroke(),e.fillText(f.toFixed(1),2,u(f)+3);let d=Dh(t);e.strokeStyle="rgba(120,200,255,0.5)",e.setLineDash([4,3]),e.beginPath(),e.moveTo(h(a),u(a/3.6/d.ld)),e.lineTo(h(o),u(o/3.6/d.ld)),e.stroke(),e.setLineDash([]),e.strokeStyle="#ffd25a",e.lineWidth=2,e.beginPath();for(let f=t.vmin;f<=t.vmax+1e-6;f+=.05){let x=h(f*3.6),g=u(Qr(t,f));f===t.vmin?e.moveTo(x,g):e.lineTo(x,g)}e.stroke();let p=(f,x)=>{let g=h(f*3.6),m=u(Qr(t,f));e.fillStyle="#fff",e.beginPath(),e.arc(g,m,3,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255,255,255,0.8)",e.fillText(x,g+4,m-4)};p(t.vms,"min"),p(t.vtrim,"trim"),p(t.vmax,"max")}for(let s of Object.values(Ve))iy(s);var ny=1/120,sy=new Set(["terrain","atmo","sites","powerlines","obstacles","listeners","wing","takeoff","track","hist","input","air","stats","events","result","pumps","openEv"]),ta=(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2],Nh=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],Ks=class{constructor(t,e,i,n){this.terrain=t,this.atmo=e,this.sites=i,this.powerlines=n,this.obstacles=null,this.listeners={},this.air={u:0,v:0,w:0},this.state="idle",this.incidents=1,this.seed=12345}on(t,e){var i;((i=this.listeners)[t]||(i[t]=[])).push(e)}emit(t,e){(this.listeners[t]||[]).forEach(i=>i(e))}rand(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}reset(t,e,i){this.wing=t,this.takeoff=e;let n=t.dyn,r=i*pt,a=Math.sin(r),o=Math.cos(r),c=22;this.x=e.x+a*c,this.y=e.y+o*c,this.z=Math.max(e.h+2.5,this.terrain.height(this.x,this.y)+4.5),this.psi=r,this.phi=0,this.p=0,this.pitch=ui(n,"th",0),this.q=0;let l=t.vtrim*Math.sqrt(Zs/Ih(this.z)),h=ui(n,"gam",0);this.atmo.airAt(this.x,this.y,this.z,0,this.air),this.vx=l*Math.cos(h)*a+this.air.u,this.vy=l*Math.cos(h)*o+this.air.v,this.vz=l*Math.sin(h),this.V=l,this.alpha=ui(n,"alpha",0),this.alphaS=.4,this.n=1,this.sink=-this.vz,this.yawRate=0,this.t=0,this.state="flying",this.trackTimer=0,this.track=[{x:this.x,y:this.y,z:this.z,t:0,vz:0}],this.stats={maxZ:this.z,minZ:this.z,dist:0,startZ:this.z,climbGain:0,maxVario:0,minVario:0,maxG:1},this.result=null,this.vario=0,this.inCloud=0,this.input={bL:0,bR:0,bar:0,ws:0},this.hist=[],this.histTimer=0,this.sep=!1,this.sepK=0,this.stallT=0,this.recT=0,this.deepT=0,this.grace=0,this.spin=0,this.spinTL=0,this.spinTR=0,this.spinExitT=0,this.kL=0,this.kR=0,this.kF=0,this.kLt=0,this.kRt=0,this.kFt=0,this.phL="",this.phR="",this.phF="",this.cravL=!1,this.cravR=!1,this.colTL=0,this.colTR=0,this.colTF=0,this.openMul=1,this.ears=0,this.earsOn=!1,this.reserve=0,this.reserveT=0,this.extraBank=0,this.ws=0,this.nL=0,this.nR=0,this.nC=0,this.surgeT=0,this.bPrevL=0,this.bPrevR=0,this.bRateL=0,this.bRateR=0,this.mode="normale",this.pumps={L:{down:!1,last:-9,count:0},R:{down:!1,last:-9,count:0}},this.events=[],this.openEv={},this.aL=0,this.aR=0,this.aTL=0,this.aTR=0,this.bB=0,this.bst=!1,this.bstT=0,this.bstRel=0,this.kB=0,this.deepLock=!1,this.Vroll=l,this.unload=0,this.unloadSide=0,this.bankT=0}snapshot(){let t={};for(let e of Object.keys(this)){if(sy.has(e))continue;let i=this[e];(i===null||typeof i!="object")&&(t[e]=i)}return t.trackLen=this.track.length,t.evLen=this.events.length,t.stats={...this.stats},t.pumps=JSON.parse(JSON.stringify(this.pumps)),t.openEv={...this.openEv},t}restore(t){for(let e of Object.keys(t))e==="trackLen"||e==="evLen"||e==="stats"||e==="pumps"||e==="openEv"||(this[e]=t[e]);this.track.length=Math.min(this.track.length,t.trackLen),this.events.length=Math.min(this.events.length,t.evLen),this.stats={...t.stats},this.pumps=JSON.parse(JSON.stringify(t.pumps)),this.openEv={...t.openEv},this.state="flying",this.result=null,this.hist=this.hist.filter(e=>e.t<=t.t)}rewind(t=10){if(!this.hist.length)return null;let e=this.t-t,i=this.hist[0];for(let n of this.hist)n.t<=e&&(i=n);return this.restore(i),i}toggleEars(){return this.reserve||this.state!=="flying"?!1:(this.earsOn=!this.earsOn,this.emit("ears",this.earsOn),this.earsOn)}throwReserve(){return this.reserve||this.state!=="flying"?!1:(this.reserve=1,this.reserveT=0,this.event("emergenza"),this.emit("reserve",1),!0)}step(t,e){if(this.state!=="flying")return;this.input=e;let i=Math.min(t,.7);for(;i>1e-6;){let n=Math.min(ny,i);if(this.integrate(n,e),i-=n,this.state!=="flying")break}}event(t,e=0,i={}){let n={t:this.t,type:t,side:e,z:this.z,psi:this.psi,...i};return this.events.push(n),n}pump(t,e){let i=this.pumps[t];!i.down&&e>.45?i.down=!0:i.down&&e<.2&&(i.down=!1,i.last=this.t,i.count++)}pumping(t){return this.t-this.pumps[t].last<1.6}integrate(t,e){let i=this.wing,n=i.dyn,r=this.incidents,a=e.bL||0,o=e.bR||0;this.pump("L",a),this.pump("R",o),this.bRateL=Le(this.bRateL,(a-this.bPrevL)/t,.12,t),this.bRateR=Le(this.bRateR,(o-this.bPrevR)/t,.12,t),this.bPrevL=a,this.bPrevR=o;let c=ot(1-1.3*this.kL,.12,1),l=ot(1-1.3*this.kR,.12,1),h=this.reserve===2?0:a*c,u=this.reserve===2?0:o*l,d=(h+u)/2,p=u-h,x=(this.reserve?0:e.bar||0)*(1-ot(d*3,0,1)),g=ot(d-x,-1,1);this.ws=Le(this.ws,e.ws||0,.35,t);let m=this.reserve?0:e.aL||0,v=this.reserve?0:e.aR||0,M=this.reserve?0:e.bB||0;this.aL=m,this.aR=v,this.bB=M,e.ears!==void 0&&!!e.ears!==this.earsOn&&!this.reserve&&this.toggleEars(),this.ears=Le(this.ears,this.earsOn?1:0,this.earsOn?.6:n.earsTau,t),this.reserve===1&&(this.reserveT+=t,this.reserveT>2.4&&(this.reserve=2,this.emit("reserve",2))),this.atmo.airAt(this.x,this.y,this.z,this.t,this.air);let _=this.air,b=Ih(this.z),w=Math.sin(this.psi),y=Math.cos(this.psi),T=[w,y,0],L=[y,-w,0],R=Math.cos(this.phi),N=Math.sin(this.phi),F=Math.cos(this.pitch),k=Math.sin(this.pitch),C=[N*L[0],N*L[1],R],z=[R*L[0],R*L[1],-N],V=[F*C[0]-k*T[0],F*C[1]-k*T[1],F*C[2]],G=[F*T[0]+k*C[0],F*T[1]+k*C[1],k*C[2]],Z=[this.vx-_.u,this.vy-_.v,this.vz-_.w],H=[Z[0]-n.hw*this.q*G[0],Z[1]-n.hw*this.q*G[1],Z[2]-n.hw*this.q*G[2]],q=[Z[0]+n.hp*this.q*G[0],Z[1]+n.hp*this.q*G[1],Z[2]+n.hp*this.q*G[2]],et=ta(H,G),lt=ta(H,V),It=ta(H,z),W=Math.max(.5,Math.hypot(et,lt)),P=ui(n,"thR",g),vt=Math.atan2(-lt,et)+P,Tt=ui(n,"dCL",g),ct=ui(n,"dCD",g),tt=n.alpha0+(n.CLmax-Tt)/n.a-this.ears*4*pt;if(this.alpha=vt,this.alphaS=tt,this.V=W,this.slip=ot(Math.atan2(It,Math.max(2,et)),-1.1,1.1),!this.bst)M>.55&&!this.spin&&!this.sep&&this.reserve===0?(this.bstT+=t,this.bstT>.3&&(this.bst=!0,this.bstT=0,this.bstRel=0,this.kL=this.kR=this.kF=0,this.phL=this.phR=this.phF="",this.openEv.bst=this.event("stalloB"),this.emit("bstall"))):this.bstT=Math.max(0,this.bstT-t);else if(M<.5?this.bstRel+=t:this.bstRel=0,M<.15){let j=this.bstRel>n.bstSlow;this.bst=!1,this.closeEv("bst"),j?(this.sep=!0,this.sepK=Math.max(this.sepK,.85),this.deepLock=!0,this.recT=0,this.deepT=3,this.deepSaid=!0,this.openEv.stall=this.event("paracadutale"),this.emit("deepstall",{lock:!0})):(this.grace=1.4,this.q-=.08*n.surge,this.emit("bstallExit"))}if(this.kB=Le(this.kB,this.bst?1:0,this.bst?.45:n.bstOpen,t),this.bst||this.kB>.4||this.kF>.2?this.stallT=0:!this.sep&&!this.spin&&this.reserve<2?(this.grace>0?(this.grace-=t,this.stallT=0):vt>tt?this.stallT+=t:this.stallT=Math.max(0,this.stallT-2*t),this.stallT>n.sepT&&(this.sep=!0,this.stallT=0,this.recT=0,this.deepT=0,this.deepSaid=!1,this.openEv.stall=this.event("stallo"),this.emit("stall"))):this.sep&&(!this.deepLock&&r>0&&Math.abs(a-o)>.45&&Math.min(a,o)<.35&&this.sepK>.6?(this.asymT=(this.asymT||0)+t,this.asymT>.35&&(this.asymT=0,this.sep=!1,this.closeEv("stall"),this.spin=a>o?-1:1,this.spinExitT=0,this.openEv.spin=this.event("vite",this.spin),this.emit("spin",this.spin))):this.asymT=0),this.sep&&((this.deepLock?x>.3&&d<.15:g<.22)?(this.recT+=t,this.deepLock||(this.deepT=0),this.recT>n.recover*(this.deepLock?1.6:1)&&(this.sep=!1,this.grace=1.6,this.recT=0,this.deepLock=!1,this.deepT=0,this.q-=.35*n.surge,this.closeEv("stall"),this.emit("stallExit"))):(this.recT=0,g<.6&&(this.deepT+=t,this.deepT>2.5&&!this.deepSaid&&(this.deepSaid=!0,this.event("paracadutale"),this.emit("deepstall"))))),this.sepK=Le(this.sepK,this.sep||this.reserve===2?1:0,this.sep?.3:.35,t),r>0&&!this.spin&&!this.sep&&!this.bst&&this.reserve===0){let j=W/(i.vtrim*Math.sqrt(Zs/b)),ht=n.bSpinTrim-(1-ot((j-.68)/.32,0,1))*n.bSpinSlowDrop-(r>1?.04:0),Et=(at,Mt,Ut,gt)=>{let ee=ht-(Ut>2.5?.08:0)-.36*gt;return at>ee&&at-Mt>.25};this.spinTL=Et(a,o,this.bRateL,this.kR)?this.spinTL+t:Math.max(0,this.spinTL-2*t),this.spinTR=Et(o,a,this.bRateR,this.kL)?this.spinTR+t:Math.max(0,this.spinTR-2*t),(this.spinTL>n.spinT||this.spinTR>n.spinT)&&(this.spin=this.spinTL>n.spinT?-1:1,this.spinTL=this.spinTR=0,this.spinExitT=0,this.kL=this.kR=this.kF=0,this.phL=this.phR=this.phF="",this.openEv.spin=this.event("vite",this.spin),this.emit("spin",this.spin))}else if(this.spin){let j=this.spin<0?a:o;if(a>.8&&o>.8)this.spin=0,this.sep=!0,this.sepK=.8,this.closeEv("spin"),this.openEv.stall=this.event("stallo"),this.emit("stall");else if(j<.35){if(this.spinExitT+=t,this.spinExitT>n.spinExit){let ht=this.spin;this.spin=0,this.grace=1.3,this.q-=.5*n.surge,this.p+=ht*.6,this.closeEv("spin"),this.emit("spinExit",ht)}}else this.spinExitT=0}let St=!this.sep&&!this.spin&&!this.bst&&this.reserve===0&&W>4;this.aTL=St&&m>.35?this.aTL+t:0,this.aTR=St&&v>.35?this.aTR+t:0,St&&(m>.35&&v>.35&&!this.phF&&this.aTL>.04&&this.aTR>.04?this.collapseFrontal(0,.35+.55*Math.min(m,v)):this.aTL>.14&&v<.2&&!this.phL&&!this.phF?this.collapseSide("L",0,.25+.5*m):this.aTR>.14&&m<.2&&!this.phR&&!this.phF&&this.collapseSide("R",0,.25+.5*v));{let j=Math.abs(this.phi),ht=Math.min(1.2,Ht(68*pt,96*pt,j)*Ht(1.6,.95,this.n)*(1+.4*Ht(.9,.4,this.n)))*(this.sep||this.spin||this.bst?0:1),Et=this.phi>0?h:u;this.unloadSide=this.phi>0?-1:1,this.unload=ht*(1-Ht(.08,.42,Et))}if(r>0&&!this.sep&&!this.spin&&!this.bst&&this.reserve===0&&W>4){let j=i.span*.42,ht=this.z+i.lines*.9,Et=this.x-L[0]*j,at=this.y-L[1]*j,Mt=this.x+L[0]*j,Ut=this.y+L[1]*j,gt=this.atmo.vertical(this.x,this.y,ht)+this.atmo.gustTip(this.x,this.y,this.z,this.t),ee=this.atmo.vertical(Et,at,ht)+this.atmo.gustTip(Et,at,this.z,this.t),Ce=this.atmo.vertical(Mt,Ut,ht)+this.atmo.gustTip(Mt,Ut,this.z,this.t);this.wTipL=ee,this.wTipR=Ce,this.wTipC=gt;let Ii=ot(.15*this.p*j/W,-4*pt,4*pt),js=Wi=>(ui(n,"thR",ot(Wi-x,-1,1))-P)*.5,kn=Wi=>Wi+-Wi/.25*t+Math.sqrt(2*t/.25)*(this.rand()*2-1)*1.73;this.nL=kn(this.nL),this.nR=kn(this.nR),this.nC=kn(this.nC);let Qs=.4*(_.turb||0)+.35*Math.abs(ee-Ce)*(this.atmo.turbScale??1),ha=3*pt*Ht(.05,.25,d)*(1-Ht(.5,.7,d)),zn=vt+Qs*.6*this.nC/W+ha,Gi=this.unload*n.unloadDeg*pt,mn=zn+(ee-gt)/W-Ii+js(h)+Qs*this.nL/W-(this.unloadSide<0?Gi:0),Hn=zn+(Ce-gt)/W+Ii+js(u)+Qs*this.nR/W-(this.unloadSide>0?Gi:0),tr=r>1?1.5*pt:0,Di=n.alphaColA+tr,er=n.alphaColF+tr;this.aTipL=mn,this.aTipR=Hn,this.colTL=mn<Di&&this.kL<.05?this.colTL+t:0,this.colTR=Hn<Di&&this.kR<.05?this.colTR+t:0,this.colTF=zn<er&&this.kF<.05?this.colTF+t:0,this.pitch<ui(n,"th",0)-25*pt&&this.q<-.25&&d<.15&&this.kF<.05?this.surgeT+=t:this.surgeT=Math.max(0,this.surgeT-t),this.surgeT>.25&&(this.surgeT=0,this.rand()<n.surgeCol*(this.incidents>1?1.3:1)&&this.collapseFrontal(.04)),this.colTF>.03&&mn<Di+2*pt&&Hn<Di+2*pt?this.collapseFrontal(er-zn):this.colTL>.05?this.collapseSide("L",Di-mn):this.colTR>.05&&this.collapseSide("R",Di-Hn)}this.updateCollapse("L",t),this.updateCollapse("R",t),this.updateFrontal(t);let At=Math.min(n.CLmax,n.a*(vt-n.alpha0)+Tt);At=Math.max(At,-.4);let kt=this.agl??50,Jt=(Math.max(0,kt)+i.lines)/i.span,zt=16*Jt*Jt/(1+16*Jt*Jt),Te=n.CD0+n.Ki*zt*At*At+ct+(vt>tt?(vt-tt)*.8:0),de=ot(vt,-.3,Math.PI/2),Xe=.9*Math.sin(2*de),ye=.15+1.1*Math.sin(de)**2,fe=Math.max(this.sepK,this.kB),se=(1-fe)*At+fe*Xe,De=(1-fe)*Te+fe*ye,ei=.5*(this.kL+this.kR)*.8,ii=n.S*(1-ei-.18*this.ears-.22*this.kB);se*=1-.8*this.kF,De+=.05*(this.kL+this.kR)+.25*this.kF+.11*this.ears+(this.cravL||this.cravR?.03:0),this.spin&&(se*=.45,De+=.35),this.reserve===2&&(se*=.15,De=.3);let B=.5*b*W*W,Ne=[(et*G[0]+lt*V[0])/W,(et*G[1]+lt*V[1])/W,(et*G[2]+lt*V[2])/W],re=[(-lt*G[0]+et*V[0])/W,(-lt*G[1]+et*V[1])/W,(-lt*G[2]+et*V[2])/W],ae=-.5*b*Math.abs(It)*It*3,mt=[0,0,0];for(let j=0;j<3;j++)mt[j]=B*ii*(se*re[j]-De*Ne[j])+ae*z[j];if(this.kB>.01){let j=Math.max(.5,Math.hypot(Z[0],Z[1],Z[2])),ht=.5*b*j*j*n.SCb,Et=this.kB;for(let at=0;at<3;at++)mt[at]=(1-Et)*mt[at]+Et*(-ht*Z[at]/j+.22*ht*re[at]+ae*z[at])}let pe=Math.hypot(q[0],q[1],q[2]),Nt=[-.5*b*pe*q[0]*n.SCdp,-.5*b*pe*q[1]*n.SCdp,-.5*b*pe*q[2]*n.SCdp],Pt=[mt[0]+Nt[0],mt[1]+Nt[1],mt[2]+Nt[2]];if(this.reserve===2){let j=Math.hypot(Z[0],Z[1],Z[2]);for(let ht=0;ht<3;ht++)Pt[ht]+=-.5*b*j*Z[ht]*50}if(this.Vref=this.Vref===void 0?W:Le(this.Vref,W,4,t),this.sepK<.5&&this.kB<.5&&!this.spin&&this.reserve===0){let j=n.kd*n.m*(W-this.Vref)*(1-this.sepK*2);for(let ht=0;ht<3;ht++)Pt[ht]-=j*Ne[ht]}else this.Vref=W;{let j=Math.hypot(Pt[0],Pt[1],Pt[2])/(n.m*ns);this.phiApp=Le(this.phiApp??this.phi,this.phi,n.appTau,t);let ht=0;if(!this.sep&&!this.spin&&this.kB<.3&&this.reserve===0){let Et=this.phi-this.phiApp,at=this.p-Et/n.appTau;ht=ot(j*(Math.cos(Et)-1)+n.swingL*at*at/ns,-.95*j,1.6)}this.swingN=ht;for(let Et=0;Et<3;Et++)Pt[Et]+=n.m*ns*ht*V[Et]}this.n=Math.hypot(Pt[0],Pt[1],Pt[2])/(n.m*ns),Pt[2]-=n.m*ns,this.vx+=Pt[0]/n.m*t,this.vy+=Pt[1]/n.m*t,this.vz+=Pt[2]/n.m*t;let A=[n.hw*V[0],n.hw*V[1],n.hw*V[2]],S=[-n.hp*V[0],-n.hp*V[1],-n.hp*V[2]],X=Nh(A,mt),ut=Nh(S,Nt),rt=Nh(G,V),dt=ta(X,rt)+ta(ut,rt)-n.Cq*this.q*(1+3*d*(1-this.sepK));this.spin&&(dt+=(.25-this.pitch)*2500),this.kB>.05&&(dt+=this.kB*(-(this.pitch-(ui(n,"th",0)+.12))*2600-this.q*1600)),this.reserve===2&&(dt+=-this.pitch*3e3-this.q*2e3),this.q+=dt/n.I*t,this.q=ot(this.q,-4,4),this.pitch=ot(this.pitch+this.q*t,-1.5,1.6),this.Vroll=Le(this.Vroll??W,W,n.rollTau,t);let xt=ot(W/Math.max(3,this.Vroll),.7,n.rollEnMax)**2,Q;if(this.reserve===2)Q=.08*Math.sin(this.t*.9);else if(this.spin)Q=this.spin*.12+.1*Math.sin(this.t*3.1);else if(this.sep)Q=.12*Math.sin(this.t*1.7);else if(this.kB>.5)Q=.05*Math.sin(this.t*1.3)+this.ws*2*pt;else{let j=Math.abs(p),ht=j+.12*Math.max(0,this.ws*Math.sign(p)),Et=Math.abs(this.phi)>28*pt?Math.sign(p)*.65*ot((ht-n.spiralIn)/.25,0,1):0;n.spiralLock>0&&this.n>2&&Math.abs(this.phi)>50*pt&&Math.sign(this.extraBank)===Math.sign(this.phi)&&!(Math.sign(p)===-Math.sign(this.phi)&&j>.15)&&Math.abs(Et)<Math.abs(this.extraBank)?this.extraBank=Le(this.extraBank,0,12,t):this.extraBank=Le(this.extraBank,Et,Math.abs(Et)>Math.abs(this.extraBank)?n.spiralTau:n.spiralOut,t),Q=(Math.sign(p)*i.bankMax*pt*Math.pow(j,1.15)*(1-.6*this.ears)+this.ws*n.wsBank*pt)*xt+(this.kR-this.kL)*n.colBank*pt+this.extraBank,n.spiralLock>0&&Math.abs(this.extraBank)>.05&&this.n>2&&(Q=Math.sign(this.phi)*Math.max(Math.abs(Q),n.spiralLock*Math.abs(this.phi)))}let it=n.rollW*n.rollW*(Q-this.phi)-2*n.rollZ*n.rollW*this.p,ft=Math.abs(this.phi);ft>75*pt&&!this.sep&&!this.spin&&(it-=Math.sign(this.phi)*(ns/i.lines)*Math.sin(ft)*ot(1.2-this.n,0,1)*Ht(75*pt,100*pt,ft)*1.5),this.wTipL!==void 0&&!this.sep&&!this.spin&&(it+=ot((this.wTipL-this.wTipR)*.35,-1.5,1.5)),this.p+=it*t,this.phi=ot(this.phi+this.p*t,-2.1,2.1),Math.abs(this.phi)>=2.1&&(this.p=0),this.bankT=Math.abs(this.phi)>55*pt?this.bankT+t:Math.max(0,this.bankT-2*t),this.stats.maxBank=Math.max(this.stats.maxBank||0,Math.abs(this.phi));let I=Math.hypot(Z[0],Z[1]);if(this.spin)this.yawRate=Le(this.yawRate,this.spin*n.spinRate,.5,t);else if(this.reserve===2)this.yawRate=Le(this.yawRate,.15,2,t);else{let j=Math.atan2(Z[0],Z[1]),ht=I>2?3.5*Mi(j-this.psi):0;this.yawRate=ht+i.flatYaw*p+n.colYaw*(this.kR-this.kL)}this.psi=Mi(this.psi+this.yawRate*t);let nt=this.x,D=this.y;if(this.x+=this.vx*t,this.y+=this.vy*t,this.z+=this.vz*t,this.t+=t,this.sink=-this.vz,this.histTimer-=t,this.histTimer<=0&&(this.histTimer=.25,this.hist.push(this.snapshot()),this.hist.length>360&&this.hist.shift()),this.stats.dist+=Math.hypot(this.x-nt,this.y-D),this.stats.maxZ=Math.max(this.stats.maxZ,this.z),this.stats.minZ=Math.min(this.stats.minZ,this.z),this.stats.maxG=Math.max(this.stats.maxG,this.n),this.vario=Le(this.vario,this.vz,.6,t),this.stats.maxVario=Math.max(this.stats.maxVario,this.vario),this.stats.minVario=Math.min(this.stats.minVario,this.vario),this.trackTimer+=t,this.trackTimer>=1&&(this.trackTimer=0,this.track.push({x:this.x,y:this.y,z:this.z,t:this.t,vz:this.vario,m:this.modeCode()})),this.cloudTimer=(this.cloudTimer||0)-t,this.cloudTimer<=0&&(this.cloudTimer=.25,this.inCloud=this.atmo.cloudDensity?this.atmo.cloudDensity(this.x,this.y,this.z+4):0),this.stats.maxClimb=Math.max(this.stats.maxClimb||0,this.vario),this.updateMode(d,p),this.powerlines){let j=this.powerlines.collide(this.x,this.y,this.z,this.psi,this.wing);if(j)return this.finish("powerline",j)}let J=this.terrain.height(this.x,this.y),st=Math.max(J,0);if(this.agl=this.z-st,this.obstacles){let j=this.obstacles.buildingHeight(this.x,this.y);if(j>0&&this.agl<j)return this.finish("building")}this.z<=st&&(this.z=st,this.finish(J<.05?"sea":"ground"))}collapseSide(t,e,i=0){let n=this.wing.dyn,r=this.wing.id==="enc"?1.1:.9,a=t==="L"?-1:1,o=i>0?ot(i,.2,.78):ot((.3+e*4)*r*(this.incidents>1?1.15:1),.22,.75),c=i>0?"indotta":this.unload>.25&&this.unloadSide===a?"scarico":"";this["k"+t+"t"]=o,this["ph"+t]="fold",this["colT"+t]=0,this.openMul=i>0?1:.75+.6*this.rand(),(i>0&&this.input&&this.input.crav||n.cravP>0&&o>.55&&this.rand()<n.cravP)&&(this["crav"+t]=!0,this.pumps[t].count=0),this.p+=a*.7*o,this.openEv["col"+t]=this.event("chiusura",a,{k:o,why:c}),this.emit("collapse",{side:a,k:o,cravat:this["crav"+t],why:c})}collapseFrontal(t,e=0){let i=e>0?ot(e,.35,1):ot(.5+t*5,.4,1);this.kFt=i,this.phF="fold",this.colTF=0,this.openMul=e>0?1:.75+.6*this.rand(),this.openEv.front=this.event("frontale",0,{k:i,why:e>0?"indotta":""}),this.emit("frontal",i)}updateCollapse(t,e){let i=this.wing.dyn,n="k"+t,r="ph"+t;if(!this[r])return;if(this[r]==="fold"){this[n]=Le(this[n],this[n+"t"],.1,e),this[n]>.92*this[n+"t"]&&(this[r]="hold",this["hold"+t]=i.hold*this.openMul);return}let a=this.pumping(t);if((t==="L"?this.aL:this.aR)>.3){this[r]="hold",this["hold"+t]=Math.max(this["hold"+t]||0,.25),this[n]=Le(this[n],this[n+"t"],.2,e);return}if(this[r]==="hold"){this["hold"+t]-=e*(a?2.5:1),this["hold"+t]<=0&&(this[r]="open");return}let o=i.tauOpen*this.openMul*(a?.4:1);this[n]-=this[n]/o*e+.02*e,this["crav"+t]&&(this.pumps[t].count>=2&&a?(this["crav"+t]=!1,this.emit("cravatOpen",t)):this[n]=Math.max(this[n],.2)),this[n]<=.02&&(this[n]=0,this[r]="",this.closeEv("col"+t),this.emit("reopen",t==="L"?-1:1))}updateFrontal(t){let e=this.wing.dyn;if(!this.phF)return;if(this.phF==="fold"){this.kF=Le(this.kF,this.kFt,.08,t),this.kF>.92*this.kFt&&(this.phF="open");return}if(this.aL>.3&&this.aR>.3){this.kF=Le(this.kF,this.kFt,.2,t);return}let i=(this.input.bL+this.input.bR)/2,n=i>.12&&i<.55;this.kF-=this.kF/(e.tauFront*this.openMul*(n?.6:1))*t+.03*t,this.kF<=.03&&(this.kF=0,this.phF="",this.closeEv("front"),this.emit("reopen",0),this.incidents>0&&this.rand()<e.frontToAsym&&this.collapseSide(this.rand()<.5?"L":"R",.02))}closeEv(t){let e=this.openEv[t];e&&(e.dur=this.t-e.t,e.dz=this.z-e.z,e.dpsi=Mi(this.psi-e.psi),e.ended=!0,delete this.openEv[t])}updateMode(t,e){let i="normale";this.reserve?i="emergenza":this.spin?i="vite":this.sep?i=this.deepT>2.5?"paracadutale":"stallo":this.kF>.05?i="frontale":this.kL>.05||this.kR>.05?i=this.cravL||this.cravR?"cravatta":"chiusura":this.bst||this.kB>.3?i="stalloB":this.bankT>2.5||this.sink>7&&Math.abs(this.phi)>40*pt&&this.bankT>.8?i="spirale":this.ears>.3?i="orecchie":this.alpha>this.alphaS-3*pt&&t>.4&&(i="prestallo"),this.mode=i}modeCode(){return{normale:0,prestallo:1,orecchie:2,spirale:3,chiusura:4,cravatta:5,frontale:6,stallo:7,paracadutale:8,vite:9,emergenza:10,stalloB:11}[this.mode]||0}finish(t,e){this.state="landed";let i=-this.vz,n=Math.hypot(this.vx,this.vy),r=this.sites.landings,a=null,o=null,c=1/0;for(let x of r){x.polygon&&yh(this.x,this.y,x.polygon)&&(a=x);let g=x.polygon?nf(this.x,this.y,x.polygon):Math.hypot(this.x-x.x,this.y-x.y);g<c&&(c=g,o=x)}for(let x of Object.keys(this.openEv))this.closeEv(x);let l=r[0],h=Math.hypot(this.x-l.x,this.y-l.y),u=this.terrain.landClass(this.x,this.y),d=this.terrain.slopeDeg(this.x,this.y),p,f;t==="powerline"?(p="Collisione con una linea elettrica",f="bad"):t==="building"?(p="Collisione con un edificio",f="bad"):t==="sea"?(p=this.reserve===2?"Ammaraggio sotto l'emergenza":"Ammaraggio",f="bad"):this.reserve===2&&i<7?(p="Atterraggio sotto l'emergenza: rotolata e tanta fortuna",f="warn"):i>4.5||n>15||d>32&&i>2.5?(p=this.mode==="normale"||this.mode==="prestallo"?"Impatto duro":`Impatto duro (vela in ${this.mode})`,f="bad"):a?i<1.4&&n<9?(p="Atterraggio perfetto in campo",f="top"):(p="Atterraggio in campo, un po' duro",f="ok"):u===ve.WOOD?(p="Fuori campo: sugli alberi",f="warn"):u===ve.TOWN||u===ve.ROAD||u===ve.RAIL?(p="Fuori campo: in paese o su strada",f="bad"):d>25?(p="Fuori campo su pendio ripido",f="warn"):(p="Fuori campo",f="warn"),this.result={kind:t,verdict:p,grade:f,vzImpact:i,vg:n,inLZ:a?a.name:null,nearest:o?o.name:null,nearestD:c,dTarget:h,slope:d,cls:u,time:this.t,info:e,events:this.events.slice()},this.track.push({x:this.x,y:this.y,z:this.z,t:this.t,vz:this.vario,m:this.modeCode()}),this.emit("landed",this.result)}navInfo(){let t=this.sites.landings[0],e=t.x-this.x,i=t.y-this.y,n=Math.hypot(e,i),r=this.z-t.h,a=Math.hypot(this.vx,this.vy),o=this.vz<-.05?a/-this.vz:1/0,c=(Math.atan2(e,i)/pt+360)%360;return{d:n,h:r,need:r>1?n/r:1/0,glideNow:o,bearing:c}}};var ea=new U;function Pi(s,t,e,i,n,r){let a=2*Math.PI*n/4,o=Math.max(r-2*n,0),c=Math.PI/4;ea.copy(t),ea[i]=0,ea.normalize();let l=.5*a/(a+o),h=1-ea.angleTo(s)/c;return Math.sign(ea[e])===1?h*l:o/(a+o)+l+l*(1-h)}var ia=class s extends Ai{constructor(t=1,e=1,i=1,n=2,r=.1){let a=n*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:n,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new U,l=new U,h=new U(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,f=u.length/6,x=new U,g=.5/a;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*r,u[m+1]=h.y*Math.sign(c.y)+l.y*r,u[m+2]=h.z*Math.sign(c.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/f)){case 0:x.set(1,0,0),p[v+0]=Pi(x,l,"z","y",r,i),p[v+1]=1-Pi(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),p[v+0]=1-Pi(x,l,"z","y",r,i),p[v+1]=1-Pi(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),p[v+0]=1-Pi(x,l,"x","z",r,t),p[v+1]=Pi(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),p[v+0]=1-Pi(x,l,"x","z",r,t),p[v+1]=1-Pi(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),p[v+0]=1-Pi(x,l,"x","y",r,t),p[v+1]=1-Pi(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),p[v+0]=Pi(x,l,"x","y",r,t),p[v+1]=1-Pi(x,l,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var na=13;function ry(s,t){let e=5*t*(.2969*Math.sqrt(s)-.126*s-.3516*s*s+.2843*s**3-.1015*s**4),i=.045,n=.32,r=s<n?i/(n*n)*(2*n*s-s*s):i/(1-n)**2*(1-2*n+2*n*s-s*s);return[r+e,r-e*.55]}var ay=new U(0,1,0),Js=class{constructor(t,e={}){this.wing=t,this.ghost=!!e.ghost,this.root=new Re,this.att=new Re,this.att.position.y=1,this.att.rotation.order="YZX",this._qs=new mi,this.root.add(this.att),this.buildCanopy(),this.buildLines(),this.buildPilot(),this.buildReserve(),this.brakes={l:0,r:0},this.shape={kL:0,kR:0,kF:0,ears:0,sep:0,kB:0,t:0},this.shapeKey="",this.risers={a:0,b:0},this.ghost&&(this.root.traverse(i=>{i.material&&(i.material.transparent=!0,i.material.opacity=i.isLineSegments?.18:.3,i.material.depthWrite=!1,i.renderOrder=9)}),this.reserveG.visible=!1)}buildReserve(){let t=new Re,e=new qt(new An(3.6,28,10,0,Math.PI*2,0,Math.PI*.42),new Me({color:16052714,roughness:.7,side:ci}));e.position.y=12.5;let i=new qt(new Ds(3.6*Math.sin(Math.PI*.42),.12,6,28),new Me({color:14702634}));i.rotation.x=Math.PI/2,i.position.y=12.5+3.6*Math.cos(Math.PI*.42);let n=[],r=3.6*Math.sin(Math.PI*.42),a=12.5+3.6*Math.cos(Math.PI*.42);for(let l=0;l<14;l++){let h=l/14*Math.PI*2;n.push(Math.cos(h)*r,a,Math.sin(h)*r,0,1.4,0)}let o=new ce;o.setAttribute("position",new Yt(n,3));let c=new hn(o,new Ei({color:8946808,transparent:!0,opacity:.6}));t.add(e,i,c),t.visible=!1,this.reserveG=t,this.root.add(t)}buildCanopy(){let t=this.wing,e=t.cells,i=t.arcDeg*pt,n=t.span/2/i,r=t.lines;this.ribs=[];for(let g=0;g<=e;g++){let m=-1+2*g/e,v=m*i,M=Math.sqrt(Math.max(0,1-m*m)),_=t.tipChord+(t.rootChord-t.tipChord)*Math.pow(M,.85),b=-.28*_+.16*t.rootChord*(1-M),w=n*Math.sin(v),y=r-n*(1-Math.cos(v)),T=[Math.sin(v),Math.cos(v)],L=.155-.04*Math.abs(m);this.ribs.push({s:m,a:v,c:_,zle:b,cx:w,cy:y,up:T,t:L})}let a=2*na-1,o=e*2*a;this.canopyPos=new Float32Array(o*3);let c=new Float32Array(o*3);this.vertInfo=[];let l=[],h=t.colors.map(g=>new Bt(g)),u=new Bt(1842206),d=g=>{let m=Math.abs((g+.5)/e-.5)*2;return m>.78?h[1]:m>.62?h[3]:m>.18?h[0]:h[2]},p=0;for(let g=0;g<e;g++){let m=d(g),v=p;for(let M of[g,g+1])for(let _=0;_<a;_++){let b,w;_<na?(b=1-_/(na-1),w=1):(b=(_-na+1)/(na-1),w=-1),b=(w>0,b);let y=b===0?0:.5-.5*Math.cos(Math.PI*b);this.vertInfo.push([M,y,w]);let T=w<0,R=T&&y<.06?u:T?m.clone().multiplyScalar(.82):m;c[p*3]=R.r,c[p*3+1]=R.g,c[p*3+2]=R.b,p++}for(let M=0;M<a-1;M++){let _=v+M,b=v+M+1,w=v+a+M,y=v+a+M+1;l.push(_,w,b,b,w,y)}}let f=new ce;f.setAttribute("position",new me(this.canopyPos,3)),f.setAttribute("color",new me(c,3)),f.setIndex(l),this.canopyGeo=f,this.updateCanopy(0,0),f.computeVertexNormals();let x=new Me({vertexColors:!0,roughness:.55,metalness:0,side:ci});this.canopy=new qt(f,x),this.canopy.castShadow=!1,this.att.add(this.canopy)}ribPoint(t,e,i,n,r,a){let o=this.ribs[t],[c,l]=ry(Math.max(e,1e-4),o.t),h=(i>0?c:l)*o.c,u=o.zle+e*o.c,d=ot((-o.s+.05)/.75,0,1),p=ot((o.s+.05)/.75,0,1),f=(n*d+r*p)*34*pt;if(e>.55&&f>0){let v=(e-.55)/.45,M=f*v,_=(e-.55)*o.c;u=o.zle+.55*o.c+_*Math.cos(M),h-=_*Math.sin(M)}let x=o.cx+o.up[0]*h,g=o.cy+o.up[1]*h,m=this.shape;if(m){let v=Math.abs(o.s),M=o.s<0?-1:1;if(m.sep>.02){let b=Math.sin(m.t*7+o.s*5)*.12*m.sep;x*=1-.2*m.sep,g-=m.sep*(.5*v*v+.35*e)+b,u+=m.sep*.25*Math.sin(m.t*5+o.s*3)}if(m.kF>.02&&(x*=1-.08*m.kF,g-=m.kF*(.35+.5*(1-v))),m.kF>.02&&e<.62){let b=m.kF*1.9*(1-.35*v)*Math.min(1,(.62-e)/.25),w=o.zle+.62*o.c,y=g,T=u-w,L=0;u=w+T*Math.cos(b)-L*Math.sin(b),g=y+T*Math.sin(b)+L*Math.cos(b)}if(m.kB>.02&&(x*=1-.1*m.kB,g-=m.kB*(.35*v*v+.1),e>.3)){let b=m.kB*(1.25+.12*Math.sin(m.t*6+o.s*4))*Math.min(1,(e-.3)/.12),w=o.zle+.3*o.c,y=u-w;u=w+y*Math.cos(b),g-=y*Math.sin(b)}let _=Math.max(M<0?m.kL:m.kR,m.ears*.2);if(_>.02){let b=1-Math.min(.92,_*(m.ears*.2>=(M<0?m.kL:m.kR)?1:1.15));if(v>b){let w=this.ribs[Math.round((M*b+1)/2*(this.ribs.length-1))],y=Math.min(1,(v-b)/.08),T=(m.ears*.2>=(M<0?m.kL:m.kR)?2.7:2.5)*y*(1-.35*e)+Math.sin(m.t*9+v*6)*.08*y,L=-M*T,R=x-w.cx,N=g-w.cy;x=w.cx+R*Math.cos(L)-N*Math.sin(L),g=w.cy+R*Math.sin(L)+N*Math.cos(L)}}}return a[0]=x,a[1]=g,a[2]=u,a}updateCanopy(t,e){let i=this.canopyPos,n=[0,0,0];for(let r=0;r<this.vertInfo.length;r++){let[a,o,c]=this.vertInfo[r];this.ribPoint(a,o,c,t,e,n),i[r*3]=n[0],i[r*3+1]=n[1],i[r*3+2]=n[2]}this.canopyGeo.attributes.position.needsUpdate=!0}buildLines(){let t=this.wing.cells;this.lineDefs=[];let e=Math.max(2,Math.round(t/9));for(let n=0;n<=t;n+=e){let r=this.ribs[n].s<0?-1:1;for(let a of[.12,.62])this.lineDefs.push({r:n,xs:a,side:r,brake:!1});Math.abs(this.ribs[n].s)>.25&&this.lineDefs.push({r:n,xs:1,side:r,brake:!0})}this.linePos=new Float32Array(this.lineDefs.length*6);let i=new ce;i.setAttribute("position",new me(this.linePos,3)),this.lineGeo=i,this.lines=new hn(i,new Ei({color:7828074,transparent:!0,opacity:.5})),this.lines.frustumCulled=!1,this.att.add(this.lines),this.updateLines(0,0)}updateLines(t,e){let i=[0,0,0];this.lineDefs.forEach((n,r)=>{this.ribPoint(n.r,n.xs,-1,t,e,i);let a=n.side<0?t:e,o;if(n.brake){let c=this.handPos(n.side,a);o=[c.x,c.y+.06,c.z]}else o=[n.side*.21,.62,-.04];this.linePos.set(i,r*6),this.linePos.set(o,r*6+3)}),this.lineGeo.attributes.position.needsUpdate=!0}buildPilot(){let t=new Re,e=new Me({color:this.wing.pilotColor,roughness:.8}),i=new Me({color:3818064,roughness:.7}),n=new Me({color:15790320,roughness:.35}),r=new qt(new Zn(.19,.38,4,10),e);r.position.set(0,.32,.05),r.rotation.x=-.35,t.add(r);let a=new qt(new An(.14,14,10),n);a.position.set(0,.72,-.08),t.add(a),this.head=a,this.torso=r;let o=new qt(new Zn(.21,.85,4,10),i);o.rotation.x=Math.PI/2-.12,o.position.set(0,.02,-.55),t.add(o);let c=new qt(new Ai(.42,.12,.5),i);c.position.set(0,-.06,.02),t.add(c);let l=()=>new qt(new Yi(.036,.031,1,10),e);this.upperL=l(),this.upperR=l(),this.foreL=l(),this.foreR=l(),t.add(this.upperL,this.upperR,this.foreL,this.foreR);let h=new Me({color:2830392,roughness:.75}),u=new Me({color:12079642,roughness:.6}),d=new Me({color:14964526,roughness:.45}),p=new Me({color:13225170,roughness:.3,metalness:.6}),f=x=>{let g=new Re,m=new qt(new ia(.082,.07,.078,3,.026),h),v=new Me({color:3817803,roughness:.7});for(let y=0;y<4;y++){let T=new qt(new ia(.019,.05,.03,2,.008),v);T.position.set(-.03+y*.02,-.006,-.035),g.add(T)}let M=new qt(new Zn(.012,.032,3,8),v);M.position.set(x*-.042,.004,-.022),M.rotation.set(.3,0,x*.6);let _=new qt(new Yi(.013,.013,.15,10),d);_.rotation.z=Math.PI/2,_.position.y=.005;let b=new qt(new Ds(.012,.004,6,12),p);b.position.y=.065;let w=new qt(new Yi(.044,.04,.065,10),u);return w.position.y=-.068,g.add(m,M,_,b,w),g};this.handL=f(-1),this.handR=f(1),t.add(this.handL,this.handR),this.pilot=t,this.att.add(t),this.updateArms(0,0)}handPos(t,e){let i=Math.min(1,Math.max(0,e)),n=i*i*(3-2*i)*.35+i*.65,r=new U(t*(.28+.03*n),.66-.54*n,-.3+.28*n),a=this.risers||{b:0},o=Math.max(a.b||0,t<0?a.aL||0:a.aR||0);return o>.02&&r.lerp(new U(t*.22,1.02-.34*o,-.06),Math.min(1,o*4)),r}updateArms(t,e){let i=(r,a,o)=>{let c=o.clone().sub(a);r.position.copy(a).add(o).multiplyScalar(.5),r.scale.set(1,Math.max(c.length(),.05),1),r.quaternion.setFromUnitVectors(new U(0,1,0),c.normalize())},n=(r,a,o,c,l)=>{let h=new U(r*.2,.52,.02),u=this.handPos(r,a),d=new U(r*.33,Math.min(.38,u.y-.26),.15),p=u.clone().addScaledVector(u.clone().sub(d).normalize(),-.11);i(o,h,d),i(c,this.pov?d.clone().addScaledVector(d.clone().sub(p).normalize(),.3):d,p),l.position.copy(u);let f=u.clone().sub(d).normalize();l.quaternion.setFromUnitVectors(new U(0,1,0),f)};n(-1,t,this.upperL,this.foreL,this.handL),n(1,e,this.upperR,this.foreR,this.handR)}setBrakes(t,e,i=!1){!i&&Math.abs(t-this.brakes.l)<.01&&Math.abs(e-this.brakes.r)<.01||(this.brakes.l=t,this.brakes.r=e,this.updateCanopy(t,e),this.canopyGeo.computeVertexNormals(),this.updateLines(t,e),this.updateArms(t,e))}setPov(t){this.head.visible=!t,this.torso.visible=!t,this.pov!==t&&(this.pov=t,this.updateArms(this.brakes.l,this.brakes.r)),this.upperL.visible=!t,this.upperR.visible=!t}update(t){this.root.position.set(t.x,t.z,-t.y),this.att.rotation.set(t.pitch||0,-t.psi,-t.phi,"YZX"),t.slip&&(this._qs.setFromAxisAngle(ay,-t.slip*.85),this.att.quaternion.multiply(this._qs));let e=this.shape;e.kL=t.kL||0,e.kR=t.kR||0,e.kF=t.kF||0,e.ears=t.ears||0,e.kB=t.kB||0,e.sep=Math.max(t.sepK||0,t.spin?.6:0,t.reserve===2?1:0),e.t=t.t||0;let i=t.input||{},n=this.risers,r=`${Math.round((i.bB||0)*20)}_${Math.round((i.aL||0)*20)}_${Math.round((i.aR||0)*20)}`;n.b=i.bB||0,n.aL=i.aL||0,n.aR=i.aR||0;let a=e.kL+e.kR+e.kF+e.ears+e.sep+e.kB>.02,o=(a?`m${Math.round(e.t*30)}_${Math.round(e.kL*60)}_${Math.round(e.kR*60)}_${Math.round(e.kF*60)}_${Math.round(e.ears*60)}_${Math.round(e.sep*60)}_${Math.round(e.kB*60)}`:"still")+r,c=o!==this.shapeKey&&(a||this.shapeKey!=="still");this.shapeKey=o,this.setBrakes(t.input.bL,t.input.bR,c);let l=this.reserveG;if(l.visible=!!t.reserve&&!this.ghost,t.reserve){let h=t.reserve===2?1:Math.min(1,(t.reserveT||0)/2.4)**2;l.scale.set(.2+.8*h,h,.2+.8*h),l.rotation.y=-t.psi}}dispose(){this.root.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()})}},Rl=class{constructor(t){let e=[];for(let c=0;c<=24;c++){let l=-1+2*c/24,h=Math.sqrt(Math.max(0,1-l*l));e.push([l*t.span*.42,-(t.tipChord+(t.rootChord-t.tipChord)*h)*.3])}for(let c=24;c>=0;c--){let l=-1+2*c/24,h=Math.sqrt(Math.max(0,1-l*l));e.push([l*t.span*.42,(t.tipChord+(t.rootChord-t.tipChord)*h)*.7])}this.local=e,this.wing=t;let n=e.length;this.pos=new Float32Array((n+1)*3+12);let r=[];for(let c=1;c<n;c++)r.push(0,c,c+1);let a=n+1;r.push(a,a+1,a+2,a,a+2,a+3);let o=new ce;o.setAttribute("position",new me(this.pos,3)),o.setIndex(r),this.geo=o,this.mat=new wn({color:0,transparent:!0,opacity:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:ci,fog:!0}),this.mesh=new qt(o,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3}update(t,e,i){let n=i.x,r=-i.z,a=i.y;if(a<.05){this.mesh.visible=!1;return}let o=e.raycast(t.x,t.y,t.z+1+this.wing.lines*.9,-n,-r,-a,5e3,4);if(!o){this.mesh.visible=!1;return}let c=o.t*a,l=o.z<.2?[0,0]:e.grad(o.x,o.y),h=Math.sin(t.psi),u=Math.cos(t.psi),d=u,p=-h,f=Math.cos(t.phi),x=Math.sin(t.phi),g=(y,T,L,R,N)=>{let F=l[0],k=l[1],C=-a+F*n+k*r,V=(o.z+F*(y-o.x)+k*(T-o.y)-L)/(C||-1e-6);R[N]=y-n*V,R[N+1]=L-a*V+.15,R[N+2]=-(T-r*V)},m=this.wing.lines,v=t.z+1+m*f,M=m*x,_=this.local.length;g(t.x+d*M,t.y+p*M,v,this.pos,0);for(let y=0;y<_;y++){let[T,L]=this.local[y],R=M+T*f,N=t.x+d*R+h*-L,F=t.y+p*R+u*-L,k=v-T*x-Math.abs(T)*.22;g(N,F,k,this.pos,(y+1)*3)}let b=t.z+1;[[-.35,-.6],[.35,-.6],[.35,.5],[-.35,.5]].forEach(([y,T],L)=>{g(t.x+d*y+h*T,t.y+p*y+u*T,b,this.pos,(_+1+L)*3)}),this.geo.attributes.position.needsUpdate=!0,this.mat.opacity=.42*ot(1-c/450,0,1),this.mesh.visible=this.mat.opacity>.01}};var Fh=["dietro","pilota","libera"],Ll={dietro:"vista da dietro",pilota:"vista pilota",libera:"vista libera"},Cl=class{constructor(t,e,i){this.camera=t,this.terrain=i,this.mode="dietro",this.yawOff=0,this.pitchOff=0,this.dist=24,this.heading=0,this.pos=new U,this.look=new U,this.inited=!1,this.dragging=!1,this.idle=0,this.hfov=100,this.dragId=null,e.addEventListener("pointerdown",a=>{this.dragging||(this.dragging=!0,this.dragId=a.pointerId,this.lx=a.clientX,this.ly=a.clientY,e.setPointerCapture(a.pointerId))}),e.addEventListener("pointermove",a=>{if(!this.dragging||a.pointerId!==this.dragId)return;let o=a.clientX-this.lx,c=a.clientY-this.ly;this.lx=a.clientX,this.ly=a.clientY,this.yawOff-=o*.005,this.pitchOff=ot(this.pitchOff+c*.004,-.6,1.2),this.idle=0});let n=0,r=a=>{if(a.pointerId===this.dragId&&(this.dragging=!1,this.dragId=null,a.pointerType==="touch")){let o=performance.now();o-n<300&&this.resetLook(),n=o}};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("wheel",a=>{a.preventDefault(),this.dist=ot(this.dist*(a.deltaY>0?1.12:1/1.12),8,400)},{passive:!1}),e.addEventListener("dblclick",()=>this.resetLook())}resetLook(){this.yawOff=0,this.pitchOff=this.mode==="libera"?.25:0,this.mode!=="libera"&&(this.dist=24)}setHFov(t){this.hfov=t;let e=this.camera,i=e.aspect||1.6;e.fov=ot(2*Math.atan(Math.tan(t*Math.PI/360)/i)*180/Math.PI,30,120),e.updateProjectionMatrix()}applyLook(t,e){!t.yaw&&!t.pitch||(this.yawOff=Mi(this.yawOff+t.yaw*e),this.pitchOff=ot(this.pitchOff+t.pitch*e,-.6,1.2),this.idle=0)}cycle(){return this.mode=Fh[(Fh.indexOf(this.mode)+1)%Fh.length],this.mode==="libera"?(this.yawOff=0,this.pitchOff=.25,this.dist=Math.max(this.dist,40)):(this.yawOff=0,this.pitchOff=0),this.mode}snap(){this.inited=!1}keepAboveGround(t){let e=t.x,i=-t.z,n=Math.max(this.terrain.height(e,i),0)+2;t.y<n&&(t.y=n)}follow(t,e,i){this.heading=this.inited?this.heading+Mi(t.psi-this.heading)*(1-Math.exp(-i/.55)):t.psi,this.idle+=i,!this.dragging&&this.mode==="dietro"&&this.idle>2.5&&(this.yawOff=Le(this.yawOff,0,.8,i),this.pitchOff=Le(this.pitchOff,0,.8,i));let n=new U(t.x,t.z+1,-t.y),r=this.camera;if(e.setPov(this.mode==="pilota"),this.mode==="pilota"){e.att.updateMatrixWorld(!0);let f=new U(0,.74,-.1).applyMatrix4(e.att.matrixWorld),x=t.psi+this.yawOff,g=-.12-this.pitchOff,m=new U(Math.sin(x)*Math.cos(g),Math.sin(g),-Math.cos(x)*Math.cos(g));r.position.copy(f),r.up.set(Math.sin(t.phi*.5)*Math.cos(x),Math.cos(t.phi*.5),Math.sin(t.phi*.5)*Math.sin(x)),r.lookAt(f.clone().add(m)),r.up.set(0,1,0),this.inited=!0;return}let a=t.wing?t.wing.lines:7,o=n.clone().add(new U(0,a*.42+(t.reserve===2?5:0),0)),c,l;this.mode==="libera"?(c=this.heading+this.yawOff,l=.2+this.pitchOff):(c=this.heading+this.yawOff,l=.13+this.pitchOff);let h=new U(Math.sin(c),0,-Math.cos(c)),u=this.dist*(t.reserve===2?1.5:1),d=o.clone().addScaledVector(h,-u*Math.cos(l)).add(new U(0,u*Math.sin(l),0));this.keepAboveGround(d),this.inited?this.pos.lerp(d,1-Math.exp(-i/.12)):(this.pos.copy(d),this.inited=!0),this.keepAboveGround(this.pos),r.position.copy(this.pos);let p=o.clone().addScaledVector(h,this.mode==="dietro"?7:0);r.lookAt(p)}preview(t,e,i){let n=e*.05,r=520,a=170,o=new U(t.x+Math.sin(n)*r,t.z+a,-t.y+Math.cos(n)*r);this.keepAboveGround(o),this.inited?this.pos.lerp(o,1-Math.exp(-i/.8)):(this.pos.copy(o),this.inited=!0),this.camera.position.copy(this.pos),this.camera.lookAt(t.x,t.z-40,-t.y)}orbitLanded(t,e,i,n){n&&n.setPov(!1);let r=e*.12,a=38,o=14,c=new U(t.x+Math.sin(r)*a,t.z+o,-t.y+Math.cos(r)*a);this.keepAboveGround(c),this.pos.lerp(c,1-Math.exp(-i/.6)),this.camera.position.copy(this.pos),this.camera.lookAt(t.x,t.z+2,-t.y)}};var Uh=["ArrowLeft","KeyA"],Oh=["ArrowRight","KeyD"],wf=["ArrowDown","KeyS"],Tf=["ArrowUp","KeyW","Space"],oy=["Comma"],ly=["Period"],cy=["KeyZ"],hy=["KeyQ"],uy=["KeyE"],Ef={KeyC:"camera",KeyV:"camera",KeyM:"map",KeyP:"pause",Escape:"pause",KeyR:"restart",KeyK:"sound",KeyL:"labels",KeyG:"day",KeyT:"timeFwd",KeyY:"timeBack",KeyN:"minimap",KeyH:"help",KeyB:"rewind",Backspace:"rewind",Equal:"faster",NumpadAdd:"faster",BracketRight:"faster",Minus:"slower",NumpadSubtract:"slower",BracketLeft:"slower",Digit1:"speed1",Numpad1:"speed1",KeyF:"fov",KeyX:"lookReset",KeyU:"wakes",KeyO:"ears",KeyJ:"reserve"},Af={1:"rewind",2:"ears",3:"camera",8:"map",9:"pause",12:"faster",13:"slower",10:"lookReset"},Pl=class{constructor(){this.down=new Set,this.analog={bL:0,bR:0,bar:0,aL:0,aR:0,bB:0},this.pad={bL:0,bR:0,bar:0,lookX:0,lookY:0,ws:0,active:!1},this.wsKb=0,this.padPrev=[],this.state={bL:0,bR:0,bar:0,ws:0,aL:0,aR:0,bB:0},this.look={yaw:0,pitch:0},this.handlers={},this.enabled=!0,window.addEventListener("keydown",t=>{if(t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="SELECT"||t.target.tagName==="TEXTAREA"))return;let e=t.code;[...Uh,...Oh,...wf,...Tf,"Backspace"].includes(e)&&t.preventDefault(),!t.repeat&&Ef[e]&&this.fire(Ef[e],t),this.down.add(e)}),window.addEventListener("keyup",t=>this.down.delete(t.code)),window.addEventListener("blur",()=>{this.down.clear();for(let t of Object.keys(this.analog))this.analog[t]=0})}on(t,e){var i;((i=this.handlers)[t]||(i[t]=[])).push(e)}fire(t,e){(this.handlers[t]||[]).forEach(i=>i(e))}bindBar(t,e,i="down"){let n=t.querySelector(".track")||t,r=c=>{let l=n.getBoundingClientRect(),h=i==="down"?(c.clientY-l.top)/l.height:(l.bottom-c.clientY)/l.height;return Math.min(1,Math.max(0,h))},a=null;t.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),a=c.pointerId,t.setPointerCapture(a),this.analog[e]=Math.max(.05,r(c)),t.classList.add("active")}),t.addEventListener("pointermove",c=>{c.pointerId===a&&(this.analog[e]=r(c))});let o=c=>{c.pointerId===a&&(a=null,this.analog[e]=0,t.classList.remove("active"))};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("lostpointercapture",o),t.addEventListener("contextmenu",c=>c.preventDefault())}isDown(t){return t.some(e=>this.down.has(e))}pollPad(){let e=[...navigator.getGamepads?navigator.getGamepads():[]].find(a=>a&&a.connected),i=this.pad;if(!e){i.active=!1,i.bL=i.bR=i.bar=i.lookX=i.lookY=i.ws=0;return}let n=a=>e.buttons[a]?e.buttons[a].value:0,r=a=>Math.abs(a)<.12?0:a;i.bL=n(6),i.bR=n(7),i.bar=Math.max(n(0),n(5),Math.max(0,-r(e.axes[1]||0))),i.lookX=r(e.axes[2]||0),i.lookY=r(e.axes[3]||0),i.ws=r(e.axes[0]||0),n(4)>.5&&(i.bL=Math.max(i.bL,.5)),i.active=i.bL+i.bR+i.bar>.02||i.active,e.buttons.forEach((a,o)=>{let c=a.pressed;c&&!this.padPrev[o]&&Af[o]&&this.fire(Af[o]),this.padPrev[o]=c})}update(t){t=Math.max(0,Math.min(t,.1));let e=this.state;this.pollPad();let i=this.look;if(i.yaw=(this.isDown(uy)?1.6:0)-(this.isDown(hy)?1.6:0)+this.pad.lookX*2.2,i.pitch=this.pad.lookY*1.4,!this.enabled){for(let x of["bL","bR","bar","aL","aR","bB"])e[x]=Math.max(0,e[x]-t*3);return e.ws=0,e}let n=this.down.has("ShiftLeft")||this.down.has("ShiftRight"),r=this.isDown(wf),a=r||!n&&this.isDown(Uh),o=r||!n&&this.isDown(Oh),c=n?(this.isDown(Oh)?1:0)-(this.isDown(Uh)?1:0):0;this.wsKb+=Math.max(-t*2.5,Math.min(t*2.5,c-this.wsKb)),e.ws=Math.abs(this.pad.ws)>Math.abs(this.wsKb)?this.pad.ws:this.wsKb;let l=this.isDown(Tf),h=(x,g,m=.8,v=2.4)=>g?Math.min(1,(x<.16?.16:x)+m*t):Math.max(0,x-v*t);this.kb=this.kb||{bL:0,bR:0,bar:0};let u=this.kb;u.bL=h(u.bL,a),u.bR=h(u.bR,o),u.bar=h(u.bar,l,1.1,2.5);let d=this.analog,p=this.pad,f=(x,g)=>Math.min(1,Math.max(0,x+(g-x)*(1-Math.exp(-t/.08))));return e.bL=f(e.bL,Math.max(u.bL,d.bL,p.bL)),e.bR=f(e.bR,Math.max(u.bR,d.bR,p.bR)),e.bar=f(e.bar,Math.max(u.bar,d.bar,p.bar)),u.aL=h(u.aL||0,this.isDown(oy),3,4),u.aR=h(u.aR||0,this.isDown(ly),3,4),u.bB=h(u.bB||0,this.isDown(cy),1.2,3),e.aL=f(e.aL,Math.max(Math.min(u.aL,.65),d.aL)),e.aR=f(e.aR,Math.max(Math.min(u.aR,.65),d.aR)),e.bB=f(e.bB,Math.max(u.bB,d.bB)),e}};var Il=class{constructor(){this.enabled=!0,this.ctx=null,this.rate=0,this.lift=.12,this.sinkAlarm=-2.5,this.mode="off",this.nextBeep=0,this.paused=!1}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t;this.ctx=e,this.osc=e.createOscillator(),this.osc.type="square",this.filter=e.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=2400,this.gain=e.createGain(),this.gain.gain.value=0,this.osc.connect(this.filter).connect(this.gain).connect(e.destination),this.osc.start();let i=e.sampleRate*2,n=e.createBuffer(1,i,e.sampleRate),r=n.getChannelData(0),a=0;for(let o=0;o<i;o++)a=.97*a+.03*(Math.random()*2-1),r[o]=a*6;this.noise=e.createBufferSource(),this.noise.buffer=n,this.noise.loop=!0,this.windF=e.createBiquadFilter(),this.windF.type="bandpass",this.windF.frequency.value=500,this.windF.Q.value=.6,this.windG=e.createGain(),this.windG.gain.value=0,this.noise.connect(this.windF).connect(this.windG).connect(e.destination),this.noise.start(),this.aOsc=e.createOscillator(),this.aOsc.type="triangle",this.aG=e.createGain(),this.aG.gain.value=0,this.aOsc.connect(this.aG).connect(e.destination),this.aOsc.start(),this.alarm="none",this.nextAlarm=0,this.timer=setInterval(()=>this.tick(),25)}setFlight(t,e,i){if(!this.ctx)return;let n=this.ctx.currentTime,r=this.enabled&&!this.paused&&this.windOn!==!1,a=Math.max(0,(t-4)/Math.max(4,e));this.windG.gain.setTargetAtTime(r?Math.min(.11,.045*a*a):0,n,.15),this.windF.frequency.setTargetAtTime(300+55*t,n,.2);let o=i==="stallo"||i==="paracadutale"||i==="prestallo"||i==="vite"?"stall":i==="spirale"?"spiral":"none";o!==this.alarm&&(this.alarm=o,this.nextAlarm=n,o==="none"&&(this.aG.gain.cancelScheduledValues(n),this.aG.gain.setTargetAtTime(0,n,.02)))}flap(){if(!this.ctx||!this.enabled)return;let t=this.ctx,e=t.currentTime,i=t.createBufferSource();i.buffer=this.noise.buffer;let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=900;let r=t.createGain();r.gain.setValueAtTime(0,e);for(let a=0;a<4;a++)r.gain.linearRampToValueAtTime(.25,e+a*.09+.02),r.gain.linearRampToValueAtTime(.03,e+a*.09+.08);r.gain.linearRampToValueAtTime(0,e+.45),i.connect(n).connect(r).connect(t.destination),i.start(e,Math.random()),i.stop(e+.5)}tickAlarm(t){if(this.alarm==="none"||!this.enabled||this.paused)return;let e=this.aG.gain,i=this.aOsc.frequency;for(;this.nextAlarm<t+.15;){let n=this.nextAlarm;this.alarm==="stall"?(i.setValueAtTime(330,n),e.setValueAtTime(.06,n),e.setValueAtTime(0,n+.14),i.setValueAtTime(262,n+.2),e.setValueAtTime(.06,n+.2),e.setValueAtTime(0,n+.34),this.nextAlarm+=.75):([880,660,494].forEach((r,a)=>{i.setValueAtTime(r,n+a*.16),e.setValueAtTime(.06,n+a*.16),e.setValueAtTime(0,n+a*.16+.12)}),this.nextAlarm+=1)}}setRate(t){this.rate=t}setEnabled(t){this.enabled=t,t||this.silence()}setPaused(t){this.paused=t,t&&this.silence()}silence(){if(!this.ctx)return;let t=this.ctx.currentTime;this.gain.gain.cancelScheduledValues(t),this.gain.gain.setTargetAtTime(0,t,.01),this.windG&&(this.windG.gain.setTargetAtTime(0,t,.05),this.aG.gain.cancelScheduledValues(t),this.aG.gain.setTargetAtTime(0,t,.02),this.alarm="none"),this.mode="off"}tick(){if(!this.ctx||!this.enabled||this.paused)return;let t=this.ctx.currentTime;this.tickAlarm(t);let e=this.rate,i=this.gain.gain,n=this.osc.frequency;if(e>this.lift){this.mode!=="lift"&&(i.cancelScheduledValues(t),i.setValueAtTime(0,t),this.nextBeep=t+.02,this.mode="lift");let r=Math.min(1750,640+175*e),a=Math.max(.1,Math.min(.42,.44-.065*e));for(;this.nextBeep<t+.12;){let o=this.nextBeep;n.setValueAtTime(r,o),i.setValueAtTime(.11,o),i.setValueAtTime(0,o+a*.52),this.nextBeep+=a}}else e<this.sinkAlarm?(this.mode!=="sink"&&(i.cancelScheduledValues(t),this.mode="sink"),n.setTargetAtTime(Math.max(180,430+38*(e-this.sinkAlarm)),t,.05),i.setTargetAtTime(.07,t,.03)):this.mode!=="off"&&this.silence()}};var Ie=s=>document.getElementById(s);function Dl(s){let t=s==="L"?' transform="translate(60 0) scale(-1 1)"':"",e=[14,22.5,31,39.5].map((i,n)=>`<rect x="${i}" y="${16+(n===0?2:n===3?1.5:0)}" width="8.6" height="${27-(n===0?3:0)}" rx="4.3" fill="url(#gf)" stroke="#111419" stroke-width="1"/><path d="M${i+1.6} ${28+(n===0?1:0)} h5.4" stroke="#0e1115" stroke-width="1" opacity="0.7"/>`).join("");return`<svg viewBox="0 0 60 70" aria-hidden="true"><defs>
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
</g></svg>`}var Nl=class{constructor(){this.el=Ie("hud"),this.alt=Ie("h-alt"),this.agl=Ie("h-agl"),this.vario=Ie("h-vario"),this.vbar=Ie("h-vbar"),this.vbox=Ie("h-vbox"),this.time=Ie("h-time"),this.sun=Ie("h-sun"),this.cam=Ie("h-cam"),this.ctrls=Ie("ctrls"),this.lh=Ie("c-lh"),this.rh=Ie("c-rh"),this.af=Ie("c-af"),this.lh.innerHTML=Dl("L"),this.rh.innerHTML=Dl("R"),Ie("g-l").innerHTML=Dl("L"),Ie("g-r").innerHTML=Dl("R"),this.lbox=Ie("c-left"),this.rbox=Ie("c-right"),this.lp=Ie("c-lp"),this.rp=Ie("c-rp"),this.ap=Ie("c-ap"),this.speedEl=Ie("h-speed"),this.toastEl=Ie("toast"),this.toastTimer=0}show(t){this.el.classList.toggle("hidden",!t),this.ctrls.classList.toggle("hidden",!t)}controls(t){this.lbox.style.setProperty("--v",t.bL.toFixed(3)),this.rbox.style.setProperty("--v",t.bR.toFixed(3)),this.af.style.height=t.bar*100+"%",this.lp.textContent=Math.round(t.bL*100)+"%",this.rp.textContent=Math.round(t.bR*100)+"%",this.ap.textContent=Math.round(t.bar*100)+"%"}setSpeed(t){this.speedEl.textContent="\xD7"+t,this.speedEl.classList.toggle("fast",t>1)}update(t,e,i,n,r){this.alt.textContent=we(t.z,0),this.agl.textContent=we(Math.max(0,t.agl??0),0);let a=t.vario;this.vario.textContent=dl(a,1),this.vbox.classList.toggle("up",a>.15),this.vbox.classList.toggle("down",a<-1.6);let o=ot(Math.abs(a)/5,0,1)*50;this.vbar.style.height=o+"%",this.vbar.style.bottom=a>=0?"50%":50-o+"%",this.vbar.classList.toggle("neg",a<0),this.time.textContent=Vi(i),this.sun.textContent=n,this.cam.textContent=r}toast(t,e="info",i=2600){this.toastEl.textContent=t,this.toastEl.className="toast show "+e,clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toastEl.className="toast"},i)}};var Ge=s=>document.getElementById(s),Fl=class{constructor(){this.el=Ge("cockpit"),this.rose=Ge("ck-rose"),this.hist=[],this.gainStart=null}show(t){this.el.classList.toggle("hidden",!t)}reset(){this.hist=[],this.gainStart=null}update(t,e,i,n,r,a){for(this.hist.push([a,t.z]);this.hist.length&&a-this.hist[0][0]>20;)this.hist.shift();let o=this.hist[0],c=this.hist.length>5?(t.z-o[1])/Math.max(1,a-o[0]):0;Math.abs(c)>15&&(this.hist=[[a,t.z]],c=0),c>.25&&this.gainStart===null&&(this.gainStart=t.z),c<-.4&&(this.gainStart=null);let l=this.gainStart===null?0:t.z-this.gainStart,h=Math.hypot(e.u,e.v)*3.6,u=(Math.atan2(-e.u,-e.v)*180/Math.PI+360)%360,d=Math.hypot(i.u,i.v)*3.6,p=(Math.atan2(-i.u,-i.v)*180/Math.PI+360)%360;Ge("ck-wind").textContent=h<1?"calma":we(h,0)+" km/h",Ge("ck-wfrom").textContent=h<1?"":"da "+Hi(u)+" \xB7 "+we(u,0)+"\xB0",Ge("ck-gwind").textContent="al campo "+(d<1?"calma":we(d,0)+" da "+Hi(p));let f=Ge("ck-avg");f.textContent=dl(c,1),f.className=c>.2?"up":c<-1.8?"down":"",Ge("ck-gain").textContent=l>5?"guadagno +"+we(l,0)+" m":"m/s su 20 s",n.cu?(Ge("ck-basek").textContent="base cumuli",Ge("ck-base").textContent=we(n.lcl,0)+" m"):(Ge("ck-basek").textContent="plafond termico",Ge("ck-base").textContent=n.zi>150?we(n.zi,0)+" m":"\u2013");let x=n.cu?n.lcl:n.zi;Ge("ck-dbase").textContent=x>150?t.z>x?"sopra di "+we(t.z-x,0)+" m":"mancano "+we(x-t.z,0)+" m":"nessuna termica";let g=Math.hypot(t.vx,t.vy)*3.6;Ge("ck-gs").textContent=we(g,0)+" km/h";let m=t.vz<-.05?g/3.6/-t.vz:1/0;Ge("ck-as").textContent="aria "+we(t.V*3.6,0)+" \xB7 eff "+(Number.isFinite(m)&&m<99?m.toFixed(1):"\u221E"),Ge("ck-lz").textContent=r.d>=1e3?(r.d/1e3).toFixed(1)+" km":we(r.d,0)+" m";let v=Ge("ck-need");v.textContent="serve "+(Number.isFinite(r.need)&&r.need<99?r.need.toFixed(1):"\u2013"),v.className=r.need>Math.max(4,(Number.isFinite(m)?m:9)*.85)?"warn":"";let M=(t.psi*180/Math.PI+360)%360;Ge("ck-lzarrow").style.transform=`rotate(${r.bearing-M}deg)`,this.drawRose(M,e,h,i,d);let _=t.air.turb||0;this.turbAvg=(this.turbAvg||0)+(_-(this.turbAvg||0))*.12;let b=this.turbAvg,w=b<.35?0:b<.8?1:b<1.5?2:3,y=Ge("ck-turb");y.textContent=["calma","leggera","turbolenta","molto turbol."][w],y.className=w?"t"+w:"";let T=t.air.wakeKind===2?"scia di edifici":t.air.wakeKind===1?"scia di alberi":t.air.wakeKind===3?"scia del paese":(t.air.rotor||0)>.5?"rotore sottovento":w?"raffiche":"aria liscia";Ge("ck-turbw").textContent=T}drawRose(t,e,i,n,r){let a=this.rose,o=window.devicePixelRatio||1,c=a.clientWidth||88;a.width!==Math.round(c*o)&&(a.width=Math.round(c*o),a.height=Math.round(c*o));let l=a.getContext("2d");l.setTransform(o,0,0,o,0,0),l.clearRect(0,0,c,c);let h=c/2-4,u=c/2,d=c/2;l.strokeStyle="rgba(255,255,255,0.35)",l.lineWidth=1,l.beginPath(),l.arc(u,d,h,0,Math.PI*2),l.stroke();let p=-t*Math.PI/180;l.font="700 10px system-ui",l.textAlign="center",l.textBaseline="middle",[["N",0],["E",90],["S",180],["O",270]].forEach(([x,g])=>{let m=g*Math.PI/180+p;l.fillStyle=x==="N"?"#ffd25a":"rgba(255,255,255,0.7)",l.fillText(x,u+Math.sin(m)*(h-9),d-Math.cos(m)*(h-9))});for(let x=0;x<360;x+=30){let g=x*Math.PI/180+p;l.beginPath(),l.moveTo(u+Math.sin(g)*h,d-Math.cos(g)*h),l.lineTo(u+Math.sin(g)*(h-4),d-Math.cos(g)*(h-4)),l.stroke()}let f=(x,g,m,v)=>{if(g<1)return;let M=Math.atan2(x.u,x.v)+p,_=Math.min(h-12,8+g*.9),b=Math.sin(M),w=-Math.cos(M);l.strokeStyle=m,l.fillStyle=m,l.lineWidth=v,l.beginPath(),l.moveTo(u-b*_,d-w*_),l.lineTo(u+b*_,d+w*_),l.stroke(),l.beginPath(),l.moveTo(u+b*(_+5),d+w*(_+5)),l.lineTo(u+b*_-w*5,d+w*_+b*5),l.lineTo(u+b*_+w*5,d+w*_-b*5),l.closePath(),l.fill()};f(n,r,"rgba(120,220,255,0.8)",2),f(e,i,"#ffffff",3),l.fillStyle="#ffd25a",l.beginPath(),l.moveTo(u,d-6),l.lineTo(u+5,d+5),l.lineTo(u,d+2),l.lineTo(u-5,d+5),l.closePath(),l.fill()}};var Ul=class{constructor(t,e,i,n){this.img=t,this.hf=e.near,this.sites=i,this.features=n,this.mini=document.getElementById("minimap"),this.fullWrap=document.getElementById("map-full"),this.full=document.getElementById("map-canvas"),this.fullOn=!1,this.miniOn=!0,this.miniRadius=3200;let r=a=>this.hf.inside(a.x,a.y,200);this.places=(n.places||[]).filter(r),this.peaks=(n.peaks||[]).filter(a=>r(a)&&a.ele&&a.ele>500).sort((a,o)=>o.ele-a.ele).slice(0,14)}toggleFull(t=!this.fullOn){return this.fullOn=t,this.fullWrap.classList.toggle("hidden",!t),t}toggleMini(t=!this.miniOn){this.miniOn=t,this.mini.classList.toggle("hidden",!t)}imgXY(t,e){let i=this.hf,n=this.img.width,r=this.img.height;return[(t-i.x0)/(i.x1-i.x0)*n,(i.y1-e)/(i.y1-i.y0)*r]}drawClouds(t,e,i,n){if(i)for(let r of i){if(r.a<.08)continue;let[a,o]=e(r.x,r.y);t.fillStyle=`rgba(255,255,255,${.22*r.a})`,t.beginPath(),t.arc(a,o,Math.max(2,r.R*n),0,Math.PI*2),t.fill()}}drawOverlays(t,e,i,n,r={}){t.lineWidth=Math.max(1,1.4*n);for(let a of this.features.lines||[])t.strokeStyle=a.kind==="hv"?"rgba(255,70,60,0.9)":"rgba(255,140,60,0.8)",t.setLineDash(a.kind==="hv"?[]:[4,3]),t.beginPath(),a.pts.forEach((o,c)=>{let[l,h]=e(o[0],o[1]);c?t.lineTo(l,h):t.moveTo(l,h)}),t.stroke();t.setLineDash([]);for(let a of this.sites.landings)a.polygon&&(t.fillStyle="rgba(80,255,140,0.35)",t.strokeStyle="rgba(80,255,140,0.95)",t.lineWidth=1.5,t.beginPath(),a.polygon.forEach((o,c)=>{let[l,h]=e(o[0],o[1]);c?t.lineTo(l,h):t.moveTo(l,h)}),t.closePath(),t.fill(),t.stroke());for(let a of this.sites.takeoffs){let[o,c]=e(a.x,a.y);t.fillStyle="#ffd25a",t.strokeStyle="#000",t.lineWidth=1,t.beginPath(),t.moveTo(o,c-7),t.lineTo(o+6,c+5),t.lineTo(o-6,c+5),t.closePath(),t.fill(),t.stroke(),r.labels&&this.label(t,o+8,c+4,a.name+" "+Math.round(a.h)+" m","#ffd25a")}if(i&&i.track&&i.track.length>1){t.lineWidth=2.2;for(let h=1;h<i.track.length;h++){let u=i.track[h-1],d=i.track[h],p=d.vz;t.strokeStyle=p>.2?"rgba(90,255,120,0.95)":p<-2?"rgba(255,90,90,0.9)":"rgba(255,255,255,0.85)";let[f,x]=e(u.x,u.y),[g,m]=e(d.x,d.y);t.beginPath(),t.moveTo(f,x),t.lineTo(g,m),t.stroke()}let[a,o]=e(i.track[i.track.length-1].x,i.track[i.track.length-1].y),[c,l]=e(i.x,i.y);t.strokeStyle="rgba(255,255,255,0.85)",t.beginPath(),t.moveTo(a,o),t.lineTo(c,l),t.stroke()}if(i&&i.state!=="idle"){let[a,o]=e(i.x,i.y);t.save(),t.translate(a,o),t.rotate(i.psi),t.fillStyle="#fff",t.strokeStyle="#000",t.lineWidth=1.5,t.beginPath(),t.moveTo(0,-10),t.lineTo(7,8),t.lineTo(0,4),t.lineTo(-7,8),t.closePath(),t.fill(),t.stroke(),t.restore()}}label(t,e,i,n,r="#fff"){t.font="600 12px system-ui, sans-serif",t.lineWidth=3,t.strokeStyle="rgba(0,0,0,0.75)",t.strokeText(n,e,i),t.fillStyle=r,t.fillText(n,e,i)}windArrow(t,e,i,n){if(!n||n.kmh<.5){this.label(t,e-16,i+4,"calma","#cfe");return}let r=(n.from+180)*Math.PI/180;t.save(),t.translate(e,i),t.rotate(r),t.strokeStyle="#cfe",t.fillStyle="#cfe",t.lineWidth=2.5,t.beginPath(),t.moveTo(0,12),t.lineTo(0,-10),t.stroke(),t.beginPath(),t.moveTo(0,-14),t.lineTo(5,-6),t.lineTo(-5,-6),t.closePath(),t.fill(),t.restore(),this.label(t,e+12,i+4,Math.round(n.kmh)+" km/h","#cfe")}drawMini(t,e,i){if(!this.miniOn||!this.img)return;let n=this.mini,r=window.devicePixelRatio||1,a=n.clientWidth,o=n.clientHeight;n.width!==a*r&&(n.width=a*r,n.height=o*r);let c=n.getContext("2d");c.setTransform(r,0,0,r,0,0),c.clearRect(0,0,a,o);let l=this.miniRadius,h=t.x,u=t.y,d=a/(2*l),p=(v,M)=>[a/2+(v-h)*d,o/2-(M-u)*d],[f,x]=this.imgXY(h-l,u+l),[g,m]=this.imgXY(h+l,u-l);c.fillStyle="#123",c.fillRect(0,0,a,o),c.drawImage(this.img,f,x,g-f,m-x,0,0,a,o),this.drawClouds(c,p,i,d),this.drawOverlays(c,p,t,1),this.windArrow(c,22,22,e),c.fillStyle="#fff",c.font="700 11px system-ui",c.fillText("N",a-14,15)}drawFull(t,e,i){if(!this.fullOn||!this.img)return;let n=this.full,r=window.devicePixelRatio||1,a=n.clientWidth,o=n.clientHeight;(n.width!==Math.round(a*r)||n.height!==Math.round(o*r))&&(n.width=Math.round(a*r),n.height=Math.round(o*r));let c=n.getContext("2d");c.setTransform(r,0,0,r,0,0),c.fillStyle="#0b1622",c.fillRect(0,0,a,o);let l=this.img.width,h=this.img.height,u=Math.min(a/l,o/h),d=(a-l*u)/2,p=(o-h*u)/2;c.drawImage(this.img,d,p,l*u,h*u);let f=(v,M)=>{let[_,b]=this.imgXY(v,M);return[d+_*u,p+b*u]};c.save(),c.beginPath(),c.rect(d,p,l*u,h*u),c.clip();for(let v of this.places){let[M,_]=f(v.x,v.y);c.fillStyle="#fff",c.beginPath(),c.arc(M,_,2.5,0,6.3),c.fill(),this.label(c,M+5,_-4,v.name)}for(let v of this.peaks){let[M,_]=f(v.x,v.y);c.fillStyle="#ffe9b0",c.beginPath(),c.moveTo(M,_-4),c.lineTo(M+4,_+3),c.lineTo(M-4,_+3),c.fill(),this.label(c,M+6,_+4,v.name+" "+Math.round(v.ele),"#ffe9b0")}this.drawClouds(c,f,i,l*u/(this.hf.x1-this.hf.x0)),this.drawOverlays(c,f,t,1.3,{labels:!0}),c.restore();let[x]=f(0,0),[g]=f(2e3,0),m=g-x;c.fillStyle="rgba(0,0,0,0.55)",c.fillRect(16,o-40,m+20,26),c.strokeStyle="#fff",c.lineWidth=2,c.beginPath(),c.moveTo(26,o-22),c.lineTo(26+m,o-22),c.stroke(),this.label(c,26,o-27,"2 km"),this.windArrow(c,a-60,40,e),this.label(c,a-64,76,"N \u2191")}};var Bh=5e3,Rf=160;function dy(){let t=Nn(128,4,4,91),e=new Uint8Array(16384*4);for(let n=0;n<128;n++)for(let r=0;r<128;r++){let a=(r+.5)/128*2-1,o=(n+.5)/128*2-1,c=Math.sqrt(a*a+o*o),l=t[n*128+r],h=ot(1-c*(.85+.45*(1-l)),0,1);h=Math.pow(h,.8)*(.55+.6*l);let u=(n*128+r)*4;e[u]=e[u+1]=e[u+2]=255,e[u+3]=ot(h,0,1)*255}let i=new li(e,128,128,ke);return i.minFilter=Ze,i.magFilter=ge,i.generateMipmaps=!0,i.needsUpdate=!0,i}function fy(s){let t=s>>>0||1;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var Ol=class{constructor(t){let e=new dn(1,1),i=new Br;i.index=e.index,i.setAttribute("position",e.attributes.position),i.setAttribute("uv",e.attributes.uv),this.aCenter=new Tn(new Float32Array(Bh*3),3),this.aInfo=new Tn(new Float32Array(Bh*4),4),this.aCenter.setUsage(rl),this.aInfo.setUsage(rl),i.setAttribute("aCenter",this.aCenter),i.setAttribute("aInfo",this.aInfo),i.instanceCount=0,this.geo=i,this.uniforms={uTex:{value:dy()},uSunDir:{value:new U(0,1,0)},uSunCol:{value:new Bt(1,1,1)},uSunI:{value:5},uAmb:{value:new Bt(.55,.62,.72)},uFogCol:{value:new Bt(.7,.75,.8)},uFogD:{value:2e-5}};let n=new gi({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:`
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
        }`});this.mesh=new qt(i,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,t.add(this.mesh);let r=new An(1,14,8),a=new wn({colorWrite:!1,depthWrite:!1});this.proxy=new _r(r,a,Rf),this.proxy.castShadow=!0,this.proxy.receiveShadow=!1,this.proxy.frustumCulled=!1,this.proxy.count=0,t.add(this.proxy),this.m4=new ue,this.q=new mi,this.sc=new U,this.ps=new U,this.layouts=new Map,this.order=[],this.tmp=new U,this.frame=0}layout(t){let e=this.layouts.get(t.seed);if(e)return e;let i=fy(t.seed),n=Math.round(22+26*i());e=[];for(let r=0;r<n;r++){let a=i()*Math.PI*2,o=Math.sqrt(i())*.95,c=Math.pow(Math.max(0,1-o*o),.65);e.push({x:Math.cos(a)*o,z:Math.sin(a)*o,y:i()*c,s:.32+.3*i(),base:o})}for(let r=0;r<10;r++){let a=r/10*Math.PI*2+i(),o=.25+.55*i();e.push({x:Math.cos(a)*o,z:Math.sin(a)*o,y:.02,s:.38+.2*i(),base:o})}return this.layouts.set(t.seed,e),e}update(t,e,i,n){let r=this.uniforms;r.uSunDir.value.copy(i.sunDir),r.uSunCol.value.copy(i.sun.color),r.uSunI.value=i.sun.intensity,r.uFogCol.value.copy(n.fog.color),r.uFogD.value=n.fog.density,r.uAmb.value.setRGB(.5,.58,.7).multiplyScalar(.4+n.environmentIntensity);let a=[],o=e.position;for(let u of t){if(u.a<=.01)continue;let d=this.layout(u),p=u.R,f=u.H,x=u.x,g=-u.y,m=ot(u.a,0,1)*(.55+.45*Math.min(1,u.g*2)),v=Math.max(.35,Math.min(1,u.g*2.2))*(u.a<.6?.6+.4*u.a:1),M=Math.ceil(d.length*v);for(let _=0;_<M&&a.length<Bh;_++){let b=d[_],w=(b.s*p*.95+40)*(.6+.4*Math.min(1,u.g*1.5)),y=u.base+w*.32+b.y*Math.max(0,f-w*.4);a.push([x+b.x*p,y,g+b.z*p,w*1.9,(y-u.base)/Math.max(f,60),m*(.75+.25*b.base),u.base])}}for(let u of a)u[7]=(u[0]-o.x)**2+(u[1]-o.y)**2+(u[2]-o.z)**2;a.sort((u,d)=>d[7]-u[7]);let c=this.aCenter.array,l=this.aInfo.array;for(let u=0;u<a.length;u++){let d=a[u];c[u*3]=d[0],c[u*3+1]=d[1],c[u*3+2]=d[2],l[u*4]=d[3],l[u*4+1]=d[4],l[u*4+2]=d[5],l[u*4+3]=d[6]}this.geo.instanceCount=a.length,this.aCenter.needsUpdate=!0,this.aInfo.needsUpdate=!0;let h=0;for(let u of t){if(h>=Rf)break;if(u.a<.15)continue;let d=Math.max(.2,u.a);this.ps.set(u.x,u.base+u.H*.35,-u.y),this.sc.set(u.R*.82*d,Math.max(30,u.H*.45),u.R*.82*d),this.m4.compose(this.ps,this.q,this.sc),this.proxy.setMatrixAt(h++,this.m4)}this.proxy.count=h,this.proxy.instanceMatrix.needsUpdate=!0,this.layouts.size>600&&this.layouts.clear()}};var Si=s=>document.getElementById(s),Cf=[["Temperature",[["tmax","T massima al suolo",0,40,.5,"\xB0C"],["amp","Escursione giorno-notte",2,16,.5,"\xB0C"],["td","Rugiada al suolo (Td)",-12,24,.5,"\xB0C"],["t1500","T a 1500 m",-12,26,.5,"\xB0C"],["lapse","Gradiente fino all'inversione",.4,1,.01,"\xB0C/100 m"],["lapseUp","Gradiente sopra l'inversione",.4,1,.01,"\xB0C/100 m"]]],["Inversione",[["invBase","Quota della base",300,5500,50,"m"],["invThick","Spessore",0,800,25,"m"],["invDT","Intensit\xE0",0,8,.5,"\xB0C"]]],["Vento",[["w0kmh","Al suolo",0,50,1,"km/h","w0dir"],["w1kmh","A 1000 m",0,60,1,"km/h","w1dir"],["w2kmh","A 2500 m",0,80,1,"km/h","w2dir"]]],["Cielo e mare",[["veilAm","Velature al mattino",0,1,.05,"%"],["veilPm","Velature al pomeriggio",0,1,.05,"%"],["tsea","T del mare",10,30,.5,"\xB0C"]]],["Evoluzione nella giornata",[["dTd","Umidit\xE0 (Td) per ora",-1,1,.05,"\xB0C/h"],["dT1500","T in quota per ora",-1,1,.05,"\xB0C/h"]]]];function py(s,t){return t==="%"?Math.round(s*100)+" %":t==="\xB0C/100 m"?s.toFixed(2)+" "+t:t==="\xB0C/h"?(s>0?"+":"")+s.toFixed(2)+" "+t:(Math.abs(s)<10&&s%1?s.toFixed(1):String(Math.round(s)))+" "+t}var Bl=class{constructor(t,e){this.day=t,this.ctx=e,this.el=Si("daypanel"),this.inputs={},this.minutesView=750,this.dirty=!1,this.build()}build(){let t=Si("dp-presets");t.innerHTML=Object.entries(Eh).map(([i,n])=>`<button class="chip" data-p="${i}">${n.label}</button>`).join(""),t.querySelectorAll("button").forEach(i=>i.onclick=()=>{let n=Eh[i.dataset.p].p;this.day.set({...$s,tsea:this.day.p.tsea,...n}),this.sync(),this.changed()});let e=Si("dp-form");e.innerHTML=Cf.map(([i,n])=>`<fieldset><legend>${i}</legend>${n.map(([r,a,o,c,l,h,u])=>`
      <label class="dp-row"><span>${a}</span>
        ${u?`<select data-dir="${u}">${[...Array(16).keys()].map(d=>`<option value="${d*22.5}">${Hi(d*22.5)}</option>`).join("")}</select>`:""}
        <input type="range" data-k="${r}" min="${o}" max="${c}" step="${l}">
        <b data-v="${r}"></b></label>`).join("")}</fieldset>`).join("")+'<fieldset><legend>Brezza di mare</legend><label class="dp-row"><span>Brezza attiva</span><input type="checkbox" id="dp-breeze"><b></b></label></fieldset>',e.querySelectorAll("input[type=range]").forEach(i=>{this.inputs[i.dataset.k]=i,i.oninput=()=>{this.day.set({[i.dataset.k]:Number(i.value)}),this.showVal(i.dataset.k),this.changed()}}),e.querySelectorAll("select[data-dir]").forEach(i=>{this.inputs[i.dataset.dir]=i,i.onchange=()=>{this.day.set({[i.dataset.dir]:Number(i.value)}),this.changed()}}),Si("dp-breeze").onchange=i=>{this.day.set({breeze:i.target.checked?1:0}),this.changed()},Si("dp-hour").oninput=i=>{this.minutesView=Number(i.target.value),this.draw()},Si("dp-close").onclick=()=>this.close(),Si("dp-reset").onclick=()=>{this.day.set({...$s,tsea:Ys(this.ctx.doy())}),this.sync(),this.changed()},window.addEventListener("resize",()=>{this.isOpen()&&this.draw()})}units(t){for(let[,e]of Cf)for(let i of e)if(i[0]===t)return i[5];return""}showVal(t){let e=this.el.querySelector(`[data-v="${t}"]`);e&&(e.textContent=py(this.day.p[t],this.units(t)))}sync(){for(let[t,e]of Object.entries(this.inputs))if(e.tagName==="SELECT"){let i=Math.round((this.day.p[t]%360+360)%360/22.5)*22.5%360;e.value=String(i)}else e.value=String(this.day.p[t]),this.showVal(t);Si("dp-breeze").checked=!!this.day.p.breeze}changed(){this.dirty=!0,this.draw(),this.ctx.onApply(!1)}isOpen(){return!this.el.classList.contains("hidden")}open(){this.minutesView=Math.round(this.ctx.minutes());let t=Si("dp-hour");t.value=String(ot(this.minutesView,480,1140)),this.dirty=!1,this.sync(),this.el.classList.remove("hidden"),requestAnimationFrame(()=>this.draw())}close(){this.el.classList.add("hidden"),this.ctx.onClose(this.dirty)}draw(){let t=this.minutesView,e=this.day.diag(t,this.ctx.sunElev(t)),i=this.day.breeze(t,this.ctx.doy()),n=i.k*i.max*3.6,r=bl(e,this.day,n);Si("dp-hourlbl").textContent=Vi(t);let a=e.cu?`base cumuli <b>${we(e.lcl,0)} m</b> \xB7 spessore nube <b>${we(e.depth,0)} m</b>`:`plafond <b>${e.zi>150?we(e.zi,0)+" m":"\u2013"}</b> \xB7 cumuli non si formano (base teorica ${we(e.lcl,0)} m)`;Si("dp-sum").innerHTML=`<div class="dp-verdict">${r.verdict}: ${r.term}${r.climb>.3?` (~${r.climb.toFixed(1)} m/s nei nuclei)`:""}</div>
      <div>${e.sky}</div>
      <div>al suolo ${e.Ts.toFixed(1)} \xB0C, bolla ${e.T0.toFixed(1)} \xB0C, rugiada ${e.Td.toFixed(1)} \xB0C \xB7 ${a}</div>
      <div>vento a 1000 m ${Math.round(this.day.p.w1kmh)} km/h da ${Hi(this.day.p.w1dir)} \xB7 brezza al campo ${Math.round(n)} km/h</div>
      ${r.notes.length?`<div class="dp-notes">${r.notes.join(" \xB7 ")}</div>`:""}`,this.drawEmagram(e,t),this.drawDay()}drawEmagram(t,e){let i=Si("dp-emagram"),n=window.devicePixelRatio||1,r=i.clientWidth,a=i.clientHeight;i.width=r*n,i.height=a*n;let o=i.getContext("2d");o.setTransform(n,0,0,n,0,0),o.clearRect(0,0,r,a);let c=ot(Math.max(4e3,(t.cloudTop||0)+600),4e3,1e4),l=this.day,h=Math.ceil((t.T0+4)/5)*5,u=Math.floor((l.envT(c,e)-4)/5)*5,d={l:38,r:10,t:10,b:22},p=v=>d.l+(v-u)/(h-u)*(r-d.l-d.r),f=v=>a-d.b-v/c*(a-d.t-d.b);o.font="10px system-ui",o.lineWidth=1,o.strokeStyle="rgba(255,255,255,0.08)",o.fillStyle="rgba(255,255,255,0.5)";for(let v=u;v<=h;v+=5)o.beginPath(),o.moveTo(p(v),f(0)),o.lineTo(p(v),f(c)),o.stroke(),o.fillText(v+"\xB0",p(v)-7,a-7);let x=c>6e3?1e3:500;for(let v=0;v<=c;v+=x)o.beginPath(),o.moveTo(d.l,f(v)),o.lineTo(r-d.r,f(v)),o.stroke(),o.fillText(String(v),2,f(v)+3);o.strokeStyle="rgba(255,190,120,0.12)";for(let v=u;v<=h+40;v+=5)o.beginPath(),o.moveTo(p(v),f(0)),o.lineTo(p(v-qs*c/100),f(c)),o.stroke();o.setLineDash([2,4]),o.strokeStyle="rgba(255,210,90,0.45)",o.fillStyle="rgba(255,210,90,0.8)";for(let v of this.ctx.sites.takeoffs)o.beginPath(),o.moveTo(d.l,f(v.h)),o.lineTo(r-d.r,f(v.h)),o.stroke(),o.fillText(v.name,r-d.r-92,f(v.h)-3);o.setLineDash([]),l.p.invDT>0&&l.p.invThick>0&&(o.fillStyle="rgba(255,120,60,0.12)",o.fillRect(d.l,f(l.p.invBase+l.p.invThick),r-d.l-d.r,f(l.p.invBase)-f(l.p.invBase+l.p.invThick))),t.cu&&(o.fillStyle="rgba(255,255,255,0.16)",o.fillRect(d.l,f(t.cloudTop),r-d.l-d.r,f(t.lcl)-f(t.cloudTop))),o.strokeStyle="#ff6b5f",o.lineWidth=2.2,o.beginPath();for(let v=0;v<=c;v+=25){let M=p(l.envT(v,e)),_=f(v);v?o.lineTo(M,_):o.moveTo(M,_)}o.stroke(),o.strokeStyle="#6fb6ff",o.setLineDash([5,4]),o.lineWidth=1.6,o.beginPath(),o.moveTo(p(t.Td),f(0)),o.lineTo(p(t.Td-Th*t.lcl/100),f(t.lcl)),o.stroke(),o.setLineDash([]),o.strokeStyle="#ffd25a",o.lineWidth=2,o.beginPath();let g=t.cu?t.cloudTop:t.zi;for(let v=0;v<=Math.min(c,g+1);v+=25){let M=p(t.Tp(v)),_=f(v);v?o.lineTo(M,_):o.moveTo(M,_)}o.stroke();let m=(v,M,_)=>{o.strokeStyle=_,o.fillStyle=_,o.lineWidth=1.4,o.beginPath(),o.moveTo(d.l,f(v)),o.lineTo(r-d.r,f(v)),o.stroke(),o.font="600 11px system-ui",o.fillText(M,d.l+4,f(v)-4),o.font="10px system-ui"};t.cu?(m(t.lcl,"base "+Math.round(t.lcl)+" m","#ffffff"),m(t.cloudTop,"cima "+Math.round(t.cloudTop)+" m","rgba(255,255,255,0.6)")):t.zi>150&&m(t.zi,"plafond "+Math.round(t.zi)+" m","#9fe7ff"),o.fillStyle="rgba(255,255,255,0.6)",o.fillText("\u2014 curva di stato   \u2014 bolla (+1,5 \xB0C)   - - rugiada",d.l+4,d.t+10)}drawDay(){let t=Si("dp-daychart"),e=window.devicePixelRatio||1,i=t.clientWidth,n=t.clientHeight;t.width=i*e,t.height=n*e;let r=t.getContext("2d");r.setTransform(e,0,0,e,0,0),r.clearRect(0,0,i,n);let a=this.day.forecast(this.ctx.sunElev,8,18),o=ot(Math.max(2500,...a.map(p=>(p.cu?Math.min(p.cloudTop,6e3):p.zi)+300)),2500,6500),c={l:38,r:10,t:14,b:20},l=p=>c.l+(p-8)/10*(i-c.l-c.r),h=p=>n-c.b-p/o*(n-c.t-c.b);r.font="10px system-ui",r.fillStyle="rgba(255,255,255,0.5)",r.strokeStyle="rgba(255,255,255,0.08)";for(let p=0;p<=o;p+=1e3)r.beginPath(),r.moveTo(c.l,h(p)),r.lineTo(i-c.r,h(p)),r.stroke(),r.fillText(String(p),2,h(p)+3);for(let p=8;p<=18;p+=2)r.fillText(p+"h",l(p)-6,n-6);let u=(i-c.l-c.r)/a.length*.8;for(let p of a){let f=l(p.h)-u/2,x=ot(p.wstar*1.15/3.2,0,1);p.zi>150&&p.wstar>.35&&(r.fillStyle=`rgba(${Math.round(60+195*x)}, ${Math.round(170+40*(1-x))}, ${Math.round(255-180*x)}, 0.55)`,r.fillRect(f,h(p.zi),u,h(0)-h(p.zi))),p.cu&&(r.fillStyle=p.depth>3500?"rgba(180,180,200,0.9)":"rgba(255,255,255,0.75)",r.fillRect(f,h(Math.min(p.cloudTop,o)),u,h(p.lcl)-h(Math.min(p.cloudTop,o))))}r.strokeStyle="#7cf2c8",r.lineWidth=1.6,r.beginPath(),a.forEach((p,f)=>{let x=n-c.b-p.br*3.6/30*(n-c.t-c.b)*.35;f?r.lineTo(l(p.h),x):r.moveTo(l(p.h),x)}),r.stroke();let d=l(this.minutesView/60);r.strokeStyle="#ffd25a",r.lineWidth=1.5,r.beginPath(),r.moveTo(d,c.t),r.lineTo(d,n-c.b),r.stroke(),r.fillStyle="rgba(255,255,255,0.65)",r.fillText("plafond e forza della termica (colore) \xB7 nubi in bianco \xB7 brezza in verde",c.l+4,c.t-3)}};var sa=class{constructor(t,e,i){this.x=t,this.y=e;let n=Math.max(i.height(t,e),0);this.group=new Re,this.group.position.set(t,n,-e);let r=new qt(new Yi(.05,.07,6,6),new Me({color:12567495,roughness:.5,metalness:.4}));r.position.y=3,this.group.add(r);let a=new Yi(.42,.22,2.4,14,5,!0);a.translate(0,-1.2,0);let o=[],c=a.attributes.position;for(let l=0;l<c.count;l++){let u=Math.floor(-c.getY(l)/2.4*5-.001)%2===0?new Bt(16734751):new Bt(16119285);o.push(u.r,u.g,u.b)}a.setAttribute("color",new Yt(o,3)),this.sock=new qt(a,new Me({vertexColors:!0,side:ci,roughness:.8})),this.pivot=new Re,this.pivot.position.y=5.9,this.pivot.add(this.sock),this.group.add(this.pivot),this.t=Math.random()*10}update(t,e){this.t+=t;let i=Math.hypot(e.u,e.v)*3.6,n=ot(i/26,0,1),r=Math.atan2(e.u,e.v),a=Math.sin(this.t*(3+i*.2))*(.05+.08*n);this.pivot.rotation.order="YXZ",this.pivot.rotation.y=-r+a*.6,this.pivot.rotation.x=n*86*pt+4*pt+a}};function Lf(s,t,e){let i=Math.max(e.height(s,t),0)+.08,n=new Re,r=new qt(new Tr(6,40),new Me({color:16738842,roughness:.9}));r.rotation.x=-Math.PI/2;let a=new qt(new Lr(2.2,3.4,40),new Me({color:16777215,roughness:.9}));return a.rotation.x=-Math.PI/2,a.position.y=.02,n.add(r,a),n.position.set(s,i,-t),n.traverse(o=>{o.material&&(o.material.polygonOffset=!0,o.material.polygonOffsetFactor=-2)}),n}var kl=class{constructor(t,e,i){this.container=t,this.items=e.map(n=>{let r=document.createElement("div");r.className="plabel",r.textContent=n.name,t.appendChild(r);let a=Math.max(i.height(n.x,n.y),0);return{el:r,v:new U(n.x,a+40,-n.y),shown:!1}}),this.on=!0,this.tmp=new U}toggle(t=!this.on){return this.on=t,t||this.items.forEach(e=>{e.el.style.display="none",e.shown=!1}),t}update(t,e,i){if(!this.on)return;let n=[],r=[];for(let a of this.items){let o=a.v.distanceTo(t.position),c=this.tmp.copy(a.v).applyMatrix4(t.matrixWorldInverse).z<-1;this.tmp.copy(a.v).project(t);let l=c&&o<9e3&&Math.abs(this.tmp.x)<1.05&&Math.abs(this.tmp.y)<1.05;a.d=o,a.sx=(this.tmp.x+1)/2*e,a.sy=(1-this.tmp.y)/2*i,l?r.push(a):a.shown&&(a.el.style.display="none",a.shown=!1)}r.sort((a,o)=>a.d-o.d);for(let a of r){let c=!n.some(l=>Math.abs(l.sx-a.sx)<90&&Math.abs(l.sy-a.sy)<22);c!==a.shown&&(a.el.style.display=c?"block":"none",a.shown=c),c&&(n.push(a),a.el.style.transform=`translate(${a.sx}px, ${a.sy}px) translate(-50%, -100%)`,a.el.style.opacity=String(ot(1.25-a.d/9e3,.3,1)))}}};var Pf="termiche.voice",zl=()=>typeof window<"u"&&"speechSynthesis"in window;function kh(s){let t=s.name.toLowerCase(),e=0;return/natural|neural|online/.test(t)&&(e+=100),/google/.test(t)&&(e+=80),/premium|enhanced|avanzat|siri/.test(t)&&(e+=70),/alice|federica|emma|paola|luca|isabella|elsa|diego|giuseppe|benigno|calogero|cataldo|fabiola|fiamma|gianni|imelda|irma|lisandro|palmira|pierina|rinaldo/.test(t)&&(e+=20),/compact|espeak|eloquence/.test(t)&&(e-=60),s.localService||(e+=10),e}var Ke={list:[],chosen:null,ready:!1,listeners:[],init(){if(!zl())return;let s=()=>{let t=speechSynthesis.getVoices();this.list=t.filter(i=>/^it/i.test(i.lang)).sort((i,n)=>kh(n)-kh(i));let e=null;try{e=localStorage.getItem(Pf)}catch{}this.chosen=this.list.find(i=>i.voiceURI===e)||this.list[0]||null,this.ready=!0,this.listeners.forEach(i=>i(this.list))};s(),speechSynthesis.addEventListener?speechSynthesis.addEventListener("voiceschanged",s):speechSynthesis.onvoiceschanged=s},onList(s){this.listeners.push(s),this.ready&&s(this.list)},choose(s){this.chosen=this.list.find(t=>t.voiceURI===s)||this.chosen;try{localStorage.setItem(Pf,this.chosen?this.chosen.voiceURI:"")}catch{}},natural(){return!!this.chosen&&kh(this.chosen)>=80},cancel(){zl()&&speechSynthesis.cancel()},speak(s,{urgent:t=!1,onend:e=null}={}){if(!zl()){e&&e();return}speechSynthesis.cancel();let n=s.replace(/\.\.\./g,"\u2026").replace(/—/g,", ").replace(/\s+/g," ").trim().split(/(?<=[.!?…:;])\s+/).map(a=>a.replace(/[:;]$/,",").trim()).filter(Boolean),r=this.natural();n.forEach((a,o)=>{let c=new SpeechSynthesisUtterance(a);c.lang="it-IT",this.chosen&&(c.voice=this.chosen),c.rate=t?r?1.12:1.05:r?1:.94,c.pitch=r?1:.96,o===n.length-1&&e&&(c.onend=e,c.onerror=e),speechSynthesis.speak(c)})},speaking(){return zl()&&(speechSynthesis.speaking||speechSynthesis.pending)}};var ne=s=>document.getElementById(s),If={gallodoro:[{label:"E",hd:100},{label:"NE",hd:70},{label:"SE",hd:130}],veneretta:[{label:"E",hd:85},{label:"NE",hd:62},{label:"SO",hd:220}]};function On(s,t,e,i){s.innerHTML="";for(let n of t){let r=document.createElement("button");r.className="chip"+(n.value===e?" on":""),r.innerHTML=n.html,r.onclick=()=>{[...s.children].forEach(a=>a.classList.remove("on")),r.classList.add("on"),i(n.value)},s.appendChild(r)}}function my(){try{return new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Rome"}).format(new Date)}catch{return new Date().toISOString().slice(0,10)}}var Hl=class{constructor(t,e,i,n,r,a){this.sites=t,this.origin=e,this.onChange=n,this.cfg={takeoff:t.takeoffs[0].id,launch:0,wing:"ena",date:my(),minutes:750,windFrom:90,windKmh:0,quality:i,terrain:"sat",turb:"real",fov:100,incidents:"real",coach:"voce"};try{let l=JSON.parse(localStorage.getItem("termiche.cfg")||"null");l&&Object.assign(this.cfg,l,{quality:i})}catch{}this.buildTakeoffs(),this.buildWing(),this.buildTime(),On(ne("m-q"),["alta","media","bassa"].map(l=>({value:l,html:l})),i,l=>a(l)),On(ne("m-terrain"),[{value:"sat",html:"satellite"},{value:"draw",html:"disegnato"}],this.cfg.terrain,l=>{this.cfg.terrain=l,this.save(),n("terrain")}),On(ne("m-turb"),[{value:"off",html:"spenta"},{value:"real",html:"realistica"},{value:"forte",html:"forte"}],this.cfg.turb,l=>{this.cfg.turb=l,this.save(),n("turb")}),On(ne("m-inc"),[{value:"off",html:"no"},{value:"real",html:"realistici"},{value:"severi",html:"severi"}],this.cfg.incidents,l=>{this.cfg.incidents=l,this.save(),n("incidents")}),On(ne("m-coach"),[{value:"voce",html:"a voce"},{value:"testo",html:"solo testo"},{value:"off",html:"spento"}],this.cfg.coach,l=>{this.cfg.coach=l,this.save(),n("coach")}),Ke.init();let o=ne("m-voice");Ke.onList(l=>{o.innerHTML=l.length?l.map(h=>`<option value="${h.voiceURI}">${h.name.replace(/Microsoft |Google /,"").replace(/\s*\(.*?\)\s*/g," ").trim()}${/natural|neural|online|google/i.test(h.name)?" \xB7 naturale":""}</option>`).join(""):"<option>nessuna voce italiana</option>",Ke.chosen&&(o.value=Ke.chosen.voiceURI),ne("m-vnote").textContent=l.length?Ke.natural()?"":"Le voci di questo dispositivo sono un po' meccaniche. Pi\xF9 naturali: Edge (voci \xABOnline Natural\xBB) o Chrome (\xABGoogle italiano\xBB); su iPhone e Mac si pu\xF2 scaricare una voce italiana \xABavanzata\xBB nelle impostazioni di accessibilit\xE0.":"Questo browser non ha voci italiane: l'istruttore parla solo per iscritto."}),o.onchange=()=>{Ke.choose(o.value),Ke.speak("Ciao, sono il tuo istruttore. Tieni la vela in pressione e guarda sempre dove vai.")},ne("m-vtest").onclick=()=>Ke.speak("Ciao, sono il tuo istruttore. Tieni la vela in pressione e guarda sempre dove vai.");let c=ne("m-fov");c.value=this.cfg.fov,ne("m-fovlbl").textContent=this.cfg.fov+"\xB0",c.oninput=()=>{this.cfg.fov=+c.value,ne("m-fovlbl").textContent=c.value+"\xB0",n("fov")},c.onchange=()=>this.save(),ne("m-go").onclick=()=>{this.save(),r(this.cfg)}}save(){let{takeoff:t,launch:e,wing:i,minutes:n,date:r,terrain:a,turb:o,fov:c,incidents:l,coach:h}=this.cfg;localStorage.setItem("termiche.cfg",JSON.stringify({takeoff:t,launch:e,wing:i,minutes:n,date:r,terrain:a,turb:o,fov:c,incidents:l,coach:h}))}setWorldNote(t){ne("m-world").innerHTML=t}get takeoff(){return this.sites.takeoffs.find(t=>t.id===this.cfg.takeoff)}get heading(){return If[this.cfg.takeoff][this.cfg.launch]?.hd??this.takeoff.heading}buildTakeoffs(){On(ne("m-to"),this.sites.takeoffs.map(t=>({value:t.id,html:`${t.name}<small>${Math.round(t.h)} m</small>`})),this.cfg.takeoff,t=>{this.cfg.takeoff=t,this.cfg.launch=0,this.buildLaunch(),this.onChange("takeoff")}),this.buildLaunch()}buildLaunch(){let t=If[this.cfg.takeoff];this.cfg.launch>=t.length&&(this.cfg.launch=0),On(ne("m-dir"),t.map((e,i)=>({value:i,html:"decollo "+e.label})),this.cfg.launch,e=>{this.cfg.launch=e,this.onChange("launch")})}buildWing(){let t=()=>{let e=Ve[this.cfg.wing];Sf(ne("m-polar"),e);let i=Dh(e);ne("m-wingnote").textContent=`trim ${Math.round(e.vtrim*3.6)} km/h \xB7 caduta min ${e.wmin.toFixed(2)} m/s \xB7 max ${Math.round(e.vmax*3.6)} km/h \xB7 efficienza ${i.ld.toFixed(1)} (trim ${(e.vtrim/bf(e)).toFixed(1)})`};On(ne("m-wing"),Object.values(Ve).map(e=>({value:e.id,html:`${e.label}<small>${e.name.replace(e.label,"").trim()}</small>`})),this.cfg.wing,e=>{this.cfg.wing=e,t(),this.onChange("wing")}),requestAnimationFrame(t)}buildTime(){let t=ne("m-date"),e=ne("m-time");t.value=this.cfg.date;let i=n=>{let r=ff(this.cfg.date,this.origin.lat,this.origin.lon),a=Math.max(0,(r.rise??360)-30),o=Math.min(1439,(r.set??1200)+30);e.min=String(a),e.max=String(o),n&&(this.cfg.minutes=Math.min(Math.max(this.cfg.minutes,a),o)),e.value=String(this.cfg.minutes),ne("m-timelbl").textContent=Vi(this.cfg.minutes);let c=rs(ss(this.cfg.date,this.cfg.minutes),this.origin.lat,this.origin.lon);ne("m-sun").textContent=`alba ${Vi(r.rise??0)} \xB7 tramonto ${Vi(r.set??0)} \xB7 sole ${c.elevation.toFixed(0)}\xB0 alto, da ${Hi(c.azimuth)} (${c.azimuth.toFixed(0)}\xB0)`};t.onchange=()=>{t.value&&(this.cfg.date=t.value,i(!0),this.onChange("time"))},e.oninput=()=>{this.cfg.minutes=Number(e.value),i(!1),this.onChange("time")},i(!0),this.refreshTime=i}setDaySummary(t){ne("m-daysum").innerHTML=t}show(t){ne("menu").classList.toggle("hidden",!t)}};function ra(s){ne("pause").classList.toggle("hidden",!s)}function Df(s,t,e,i,n){let r=s.result,a=ne("debrief");ne("d-verdict").textContent=r.verdict,ne("d-verdict").className="verdict "+r.grade;let o=Math.floor(r.time/60),c=Math.round(r.time%60),l=r.inLZ?r.inLZ:(r.cls>=0?sf[r.cls]:"fuori area")+` \xB7 ${we(r.nearestD,0)} m dal campo`,h=[["Durata",`${o}:${String(c).padStart(2,"0")}`],["Distanza percorsa",(s.stats.dist/1e3).toFixed(2)+" km"],["Quota massima",we(s.stats.maxZ,0)+" m"],["Dislivello",we(s.stats.startZ-s.z,0)+" m"],["Contatto",`${r.vzImpact.toFixed(1)} m/s vert \xB7 ${(r.vg*3.6).toFixed(0)} km/h suolo`],["Dove",l],["Dal bersaglio",we(r.dTarget,0)+" m"],["Vela",Ve[e.wing].label]];ne("d-stats").innerHTML=h.map(([g,m])=>`<div><span>${g}</span><b>${m}</b></div>`).join("");let u=(r.events||[]).filter(g=>g.type!=="emergenza"||!0),d=g=>`${Math.floor(g/60)}:${String(Math.round(g%60)).padStart(2,"0")}`,p=g=>g<0?" a sinistra":g>0?" a destra":"",f=u.map(g=>{let m=g.dz!==void 0?`, ${Math.max(0,-g.dz).toFixed(0)} m persi`:"",v=g.dpsi!==void 0?Math.abs(g.dpsi)*180/Math.PI:0,M="",_="";if(g.type==="chiusura")M=`Chiusura${p(g.side)} del ${Math.round(g.k*100)}%`+(g.why==="indotta"?" (con la A)":g.why==="scarico"?" (ala esterna scarica)":"")+(g.dur?`, riaperta in ${g.dur.toFixed(1)} s`:"")+m+(g.dpsi!==void 0?`, rotta cambiata di ${v.toFixed(0)}\xB0`:""),_=v<45?"ok":"ko",M+=v<45?" \u2014 direzione tenuta bene":" \u2014 contrasta prima e di pi\xF9 col freno del lato aperto";else if(g.type==="frontale")M="Frontale"+(g.dur?`, riaperta in ${g.dur.toFixed(1)} s`:"")+m,_="ko";else if(g.type==="stallo")M="Stallo"+(g.dur?`, durato ${g.dur.toFixed(1)} s`:"")+m+" \u2014 troppo freno o termica presa coi freni gi\xF9",_="ko";else if(g.type==="vite")M=`Vite negativa${p(g.side)}`+(g.dur?`, durata ${g.dur.toFixed(1)} s`:"")+m+" \u2014 un freno solo troppo gi\xF9 o troppo in fretta",_="ko";else if(g.type==="paracadutale")M="Stallo paracadutale \u2014 uscita lasciando del tutto i freni e con l'acceleratore",_="ko";else if(g.type==="stalloB")M="Stallo in B"+(g.dur?`, tenuto ${g.dur.toFixed(0)} s`:"")+m,_="ok";else if(g.type==="emergenza")M="Emergenza lanciata",_="ko";else return"";return`<div class="${_}"><b>${d(g.t)}</b>${M}</div>`}).filter(Boolean);ne("d-events").innerHTML=f.length?f.join(""):'<div class="ok">Nessun inconveniente: vela sempre in controllo.</div>';let x=[];s.stats.maxG>1.8&&x.push(["G massimi",s.stats.maxG.toFixed(1)+" g"]),x.length&&(ne("d-stats").innerHTML+=x.map(([g,m])=>`<div><span>${g}</span><b>${m}</b></div>`).join("")),a.classList.remove("hidden"),gy(ne("d-profile"),s,t),ne("d-again").onclick=i,ne("d-menu").onclick=n}function aa(){ne("debrief").classList.add("hidden")}function gy(s,t,e){let i=s.getContext("2d"),n=window.devicePixelRatio||1,r=s.clientWidth||420,a=s.clientHeight||130;s.width=r*n,s.height=a*n,i.setTransform(n,0,0,n,0,0),i.clearRect(0,0,r,a);let o=t.track;if(o.length<2)return;let c=o[o.length-1].t||1,l=0,h=o.map(p=>Math.max(e.height(p.x,p.y),0));o.forEach(p=>{l=Math.max(l,p.z)}),l=Math.ceil((l+50)/100)*100;let u=p=>30+p/c*(r-40),d=p=>a-18-p/l*(a-30);i.strokeStyle="rgba(255,255,255,0.12)",i.fillStyle="rgba(255,255,255,0.5)",i.font="10px system-ui";for(let p=0;p<=l;p+=l>600?200:100)i.beginPath(),i.moveTo(30,d(p)),i.lineTo(r-10,d(p)),i.stroke(),i.fillText(String(p),2,d(p)+3);i.fillStyle="rgba(150,120,80,0.6)",i.beginPath(),i.moveTo(u(0),d(0)),o.forEach((p,f)=>i.lineTo(u(p.t),d(h[f]))),i.lineTo(u(c),d(0)),i.closePath(),i.fill(),i.strokeStyle="#ffd25a",i.lineWidth=2,i.beginPath(),o.forEach((p,f)=>f?i.lineTo(u(p.t),d(p.z)):i.moveTo(u(p.t),d(p.z))),i.stroke(),i.fillStyle="rgba(255,255,255,0.6)",i.fillText("quota e terreno sotto la traccia",34,12)}var xy=["https://overpass-api.de/api/interpreter","https://overpass.private.coffee/api/interpreter","https://maps.mail.ru/osm/tools/overpass/api/interpreter","https://overpass.kumi.systems/api/interpreter"],Nf="termiche-osm-v1",Ff="osm-buildings-v1.json",vy=45*864e5;function zh(s){return s=s^61^s>>>16,s=s+(s<<3)|0,s^=s>>>4,s=Math.imul(s,668265261),s^=s>>>15,(s>>>0)/4294967296}function yy(s,t){let e=n=>{let r=parseFloat(String(n).replace(",","."));return Number.isFinite(r)?r:null};if(s.height){let n=e(s.height);if(n&&n>1.5&&n<120)return n}if(s["building:levels"]){let n=e(s["building:levels"]);if(n&&n>0&&n<40)return n*3.1+1}let i=zh(t);switch(s.building){case"garage":case"garages":case"shed":case"roof":case"hut":case"carport":case"kiosk":case"cabin":return 2.6+i;case"apartments":return(3+Math.floor(i*3))*3.1+1;case"hotel":return(3+Math.floor(i*4))*3.2+1;case"church":case"cathedral":case"chapel":return 11+i*8;case"commercial":case"retail":case"office":return(2+Math.floor(i*2))*3.2+1;case"industrial":case"warehouse":case"farm_auxiliary":case"barn":return 6+i*4;case"school":case"public":case"civic":return 8+i*4;case"ruins":return 3+i*2;default:return(1+Math.floor(i*2.6))*3.1+.8}}function _y(s,t){let e=[];for(let i of t)e.push(+((i.lon-s.lon)*s.kx).toFixed(1),+((i.lat-s.lat)*s.ky).toFixed(1));return e.length>=4&&e[0]===e[e.length-2]&&e[1]===e[e.length-1]&&(e.length-=2),e}function Bf(s){let t=0;for(let e=0,i=s.length-2;e<s.length;i=e,e+=2)t+=(s[i]+s[e])*(s[i+1]-s[e+1]);return t/2}function My(s,t){let e=[];for(let i of s.elements||[]){let n=i.tags||{};if(!n.building||n.building==="no")continue;let r=[];if(i.type==="way"&&i.geometry)r.push(i.geometry);else if(i.type==="relation"&&i.members)for(let a of i.members)a.role==="outer"&&a.geometry&&r.push(a.geometry);for(let a of r){let o=_y(t,a);o.length<6||Math.abs(Bf(o))<12||e.push({h:+yy(n,i.id).toFixed(1),id:i.id,ring:o})}}return e}async function kf(s,t){try{let l=await(await caches.open(Nf)).match(Ff);if(l){let h=await l.json();if(Date.now()-h.t<vy&&h.list&&h.list.length)return{list:h.list,from:"cache"}}}catch{}let e=s.lat+bi.y0/s.ky,i=s.lat+bi.y1/s.ky,n=s.lon+bi.x0/s.kx,r=s.lon+bi.x1/s.kx,a=`${e.toFixed(5)},${n.toFixed(5)},${i.toFixed(5)},${r.toFixed(5)}`,o=`[out:json][timeout:90];(way["building"](${a});relation["building"](${a}););out geom qt;`;for(let c of xy)try{t&&t("scarico gli edifici da OpenStreetMap\u2026");let l=new AbortController,h=setTimeout(()=>l.abort(),7e4),u=await fetch(c,{method:"POST",body:"data="+encodeURIComponent(o),headers:{"Content-Type":"application/x-www-form-urlencoded"},signal:l.signal});if(clearTimeout(h),!u.ok)continue;let d=await u.json(),p=My(d,s);if(!p.length)continue;try{await(await caches.open(Nf)).put(Ff,new Response(JSON.stringify({t:Date.now(),list:p}),{headers:{"Content-Type":"application/json"}}))}catch{}return{list:p,from:c}}catch{}return{list:[],from:null}}var Uf=[[.86,.8,.68],[.9,.86,.78],[.8,.7,.55],[.93,.91,.86],[.78,.64,.5],[.84,.76,.62]].map(s=>s.map(t=>t*.6)),Of=[[.6,.35,.25],[.64,.62,.58],[.55,.52,.48],[.66,.42,.3]].map(s=>s.map(t=>t*.7));function zf(s,t,e){let i=new Re;i.name="edifici";let n=new Me({vertexColors:!0,roughness:.92,metalness:0}),r=["near","core"];n.onBeforeCompile=l=>{gl(l,e,r),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute float aRoof;
varying float vRoof;
varying vec3 vWPos2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRoof = aRoof;
vWPos2 = (modelMatrix * vec4(transformed, 1.0)).xyz;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying float vRoof; varying vec3 vWPos2; uniform float uSatMix;
${ml(r)}`).replace("#include <color_fragment>",`#include <color_fragment>
        {
          vec2 sp = vec2(vWPos2.x, -vWPos2.z);
          vec4 sc = sat_near(sp);
          vec4 s2 = sat_core(sp); sc.rgb = mix(sc.rgb, s2.rgb, s2.a); sc.a = max(sc.a, s2.a);
          float m = uSatMix * sc.a;
          // tetto: colore dalla foto; muri: intonaco appena tinto dal colore della zona
          vec3 roof = sc.rgb * 1.15;
          vec3 wall = diffuseColor.rgb * mix(vec3(1.0), 0.75 + 0.5 * sc.rgb / max(0.2, dot(sc.rgb, vec3(0.333))), 0.35);
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(wall, roof, vRoof), m);
        }`)},n.customProgramCacheKey=()=>"buildings-v1";let a=new Map,o=(l,h)=>`${Math.floor(l/1e3)},${Math.floor(h/1e3)}`;for(let l of s){let h=o(l.ring[0],l.ring[1]);a.has(h)||a.set(h,[]),a.get(h).push(l)}let c=0;for(let[,l]of a){let h=[],u=[],d=[],p=[],f=[];for(let m of l){let v=m.ring;if(Bf(v)>0){let C=[];for(let z=v.length-2;z>=0;z-=2)C.push(v[z],v[z+1]);v=C}let M=v.length/2,_=1/0,b=0;for(let C=0;C<M;C++){let z=Math.max(t.height(v[C*2],v[C*2+1]),0);_=Math.min(_,z),b+=z}let w=_-1.2,y=b/M+m.h,T=zh(m.id*7+3),L=Uf[Math.floor(T*Uf.length)],R=Of[Math.floor(zh(m.id*13+1)*Of.length)];for(let C=0;C<M;C++){let z=v[C*2],V=v[C*2+1],G=v[(C+1)%M*2],Z=v[(C+1)%M*2+1],H=G-z,q=Z-V,et=Math.hypot(H,q)||1,lt=q/et,It=-H/et,W=h.length/3,P=.92+.08*lt;h.push(z,w,-V,G,w,-Z,G,y,-Z,z,y,-V);for(let vt=0;vt<4;vt++)u.push(lt,0,-It);for(let vt=0;vt<4;vt++){let Tt=(vt<2?.78:1)*P;d.push(L[0]*Tt,L[1]*Tt,L[2]*Tt),p.push(0)}f.push(W,W+1,W+2,W,W+2,W+3)}let N=[];for(let C=0;C<M;C++)N.push(new $t(v[C*2],v[C*2+1]));let F=Cr.triangulateShape(N,[]),k=h.length/3;for(let C=0;C<M;C++)h.push(v[C*2],y,-v[C*2+1]),u.push(0,1,0),d.push(R[0],R[1],R[2]),p.push(1);for(let C of F){let z=N[C[0]],V=N[C[1]],G=N[C[2]];(V.x-z.x)*(G.y-z.y)-(V.y-z.y)*(G.x-z.x)>0?f.push(k+C[0],k+C[1],k+C[2]):f.push(k+C[0],k+C[2],k+C[1])}}let x=new ce;x.setAttribute("position",new Yt(h,3)),x.setAttribute("normal",new Yt(u,3)),x.setAttribute("color",new Yt(d,3)),x.setAttribute("aRoof",new Yt(p,1)),x.setIndex(f),x.computeBoundingSphere(),c+=f.length/3;let g=new qt(x,n);g.castShadow=!0,g.receiveShadow=!0,i.add(g)}return i.userData.tris=c,i}var Vl=s=>s<0?"sinistra":"destra",as=s=>s<0?"sinistro":"destro",Gl=class{constructor(t){this.el=t,this.mode="voce",this.callouts=!0,this.last={},this.cur=null,this.timer=0,this.voice=null,this.colStart=null,this.flags={},this.school=null,Ke.init()}setMode(t){this.mode=t,t!=="voce"&&Ke.cancel(),t==="off"&&this.hide()}reset(){this.last={},this.cur=null,this.flags={},this.colStart=null,this.hide(),Ke.cancel()}hide(){this.el.classList.remove("show")}say(t,e,i=5,n=6,r="warn"){if(this.mode==="off"||this.school&&this.school.mute.has(t))return;let a=performance.now()/1e3;this.last[t]&&a-this.last[t]<n||this.cur&&this.cur.until>a&&this.cur.prio>i||(this.last[t]=a,this.cur={key:t,prio:i,until:a+Math.max(2.2,e.length*.065)},this.el.textContent=e,this.el.className="coach show "+r,clearTimeout(this.timer),this.timer=setTimeout(()=>this.hide(),(this.cur.until-a)*1e3+600),this.mode==="voce"&&(i>=7||!Ke.speaking())&&Ke.speak(e,{urgent:i>=8}))}attach(t){t.on("stall",()=>this.say("stall","Stallo! Alza le mani, piano e insieme. Poi frena l'abbattuta.",9,4,"bad")),t.on("stallExit",()=>this.say("stallExit","La vela riparte: frena per fermare l'abbattuta!",8,3,"warn")),t.on("deepstall",e=>this.say("deep",e&&e.lock?"Stallo paracadutale: la vela non riparte da sola. Mani alte e spingi l'acceleratore!":"Stallo paracadutale: alza del tutto le mani, spingi l'acceleratore.",9,5,"bad")),t.on("spin",e=>this.say("spin",`Vite! Rilascia il freno ${as(e)}!`,10,2.5,"bad")),t.on("spinExit",()=>this.say("spinExit","Fuori dalla vite: un colpo di freni per fermare l'abbattuta.",8,3,"warn")),t.on("collapse",e=>{this.colStart={t:t.t,psi:t.psi,side:e.side};let i=e.k>.45?` poi pompa il ${as(e.side)}`:"",n=e.cravat?`Cravatta a ${Vl(e.side)}! Tieni la direzione e pompa a fondo il freno ${as(e.side)}.`:e.why==="scarico"?`Ala esterna scarica, chiusa a ${Vl(e.side)}! Tieni la direzione; in cima frena l'esterno.`:`Chiusura a ${Vl(e.side)}! Tieni la direzione col freno ${as(-e.side)} e sposta il peso a ${Vl(-e.side)},${i}.`;this.say("collapse",n.replace(",.","."),9,2,"bad")}),t.on("bstall",()=>this.say("bstall","Stallo in B: tieni le B ferme e simmetriche. Per uscire rilasciale insieme, decise.",7,6,"info")),t.on("bstallExit",()=>this.say("bstallExit","Vela ripartita: un colpo di freno se abbatte.",6,4,"ok")),t.on("frontal",()=>this.say("frontal","Frontale! Non frenare a fondo: un colpo deciso e simmetrico la aiuta a riaprirsi.",9,3,"bad")),t.on("reopen",e=>{e&&this.say("reopen","Riaperta. Riprendi la rotta con dolcezza.",4,4,"ok"),this.colStart=null}),t.on("cravatOpen",()=>this.say("cravOpen","Cravatta liberata.",5,4,"ok")),t.on("ears",e=>this.say("ears",e?"Orecchie dentro: scendi di pi\xF9, dirigi col peso.":"Orecchie fuori: lasciale riaprire, poi un colpo di freno se serve.",5,2,"info")),t.on("reserve",e=>this.say("reserve"+e,e===1?"Emergenza lanciata!":"Emergenza aperta: gambe unite, preparati a rotolare.",10,1,"bad"))}update(t,e){if(this.mode==="off"||t.state!=="flying")return;let i=t.input,n=t.wing.dyn,r=(i.bL+i.bR)/2,a=ui(n,"th",0),o=this.flags,c=t.mode;if(this.school){let u=c==="vite"||c==="cravatta"||c==="paracadutale"||c==="stallo"&&t.agl<200;o.badT=u?(o.badT||0)+.25:0,o.badT>9&&t.agl<450&&!t.reserve&&this.say("throw","Non ne stai uscendo e sei basso: lancia l'emergenza! Tasto J.",10,8,"bad");return}let l=c==="vite"||c==="cravatta"||c==="paracadutale"||c==="stallo"&&t.agl<200;if(o.badT=l?(o.badT||0)+.25:0,o.badT>7&&t.agl<450&&!t.reserve&&this.say("throw","Non ne stai uscendo e sei basso: lancia l'emergenza! Tasto J.",10,8,"bad"),c==="vite"&&(t.spin<0?i.bL:i.bR)>.35&&this.say("spin2",`Molla il freno ${as(t.spin)}!`,10,2.5,"bad"),c==="stallo"||c==="vite"||c==="emergenza"||c==="paracadutale")return;if(c==="chiusura"||c==="cravatta"){let u=t.kL>t.kR?-1:1;(u<0?i.bR:i.bL)>.72?this.say("overbrake",`Non frenare troppo il ${as(-u)}: rischi la vite!`,9,3,"bad"):this.colStart&&Math.abs((t.psi-this.colStart.psi+3*Math.PI)%(2*Math.PI)-Math.PI)>70*pt&&this.say("counter",`Stai girando: contrasta di pi\xF9 col ${as(-u)}.`,8,3,"warn");return}if(c==="spirale"){this.say("spiral",`Spirale a ${t.n.toFixed(1)} g: rilascia piano il freno interno${t.wing.dyn.spiralLock?", e se non esce contrasta":""}.`,8,6,"bad");return}t.pitch<a-15*pt&&t.q<-.35&&r<.2?this.say("surge","La vela ti passa davanti: frena!",8,4,"warn"):t.pitch>a+12*pt&&r>.3&&this.say("back","Vela dietro: alza le mani, lasciala ripartire.",6,7,"warn"),c==="prestallo"?(o.preT=(o.preT||0)+.25,o.preT>.6&&this.say("prestall","Troppo freno: la vela rallenta, alza un po' le mani.",7,6,"warn")):o.preT=0;let h=e.turb||0;if(i.bar>.3&&h>.9&&this.say("bar","Aria turbolenta: togli l'acceleratore.",6,15,"warn"),o.handsT=h>.9&&r<.06?(o.handsT||0)+.25:0,o.handsT>4&&this.say("active","Turbolenza: tieni un filo di pressione sui freni, pilotaggio attivo.",4,25,"info"),t.agl<40&&Math.abs(t.phi)>30*pt&&this.say("low","Troppo basso per virare cos\xEC: livella!",8,6,"bad"),this.callouts){let u=t.agl,d=o.prevAgl??u;o.prevAgl=u;let p=Math.abs(t.phi)<20*pt&&t.vz<-.3;p&&d>10&&u<=10&&this.say("c10","Dieci metri: mani su, prendi velocit\xE0.",6,20,"info"),p&&d>3&&u<=3&&this.say("c3","Tre metri: frena progressivamente.",7,20,"info"),p&&d>1.3&&u<=1.3&&this.say("c1","A fondo!",8,20,"info")}}};var Kt=(s,t,e,i,n)=>s<=t?i:s>=e?n:i+(n-i)*(s-t)/(e-t),Hf=s=>ui(s.wing.dyn,"th",0),Bn=(s,t=.4)=>s.pitch<Hf(s)-7*pt&&s.q<-.12?t:0,Hh=s=>Math.round(s),Vf=[{id:"manovre",label:"Manovre"},{id:"inconvenienti",label:"Inconvenienti"}],Vh=[{id:"bL",label:"freno sx",kind:"brake"},{id:"bR",label:"freno dx",kind:"brake"},{id:"ws",label:"peso",kind:"center"},{id:"bar",label:"acceleratore",kind:"bar"},{id:"aL",label:"A sx",kind:"riser"},{id:"aR",label:"A dx",kind:"riser"},{id:"bB",label:"B",kind:"riser"},{id:"ears",label:"orecchie",kind:"toggle"}],Gh=[{id:"spirale",group:"manovre",title:"Spirale picchiata",wing:"ena",dur:44,view:"dietro",short:"Ingresso progressivo, tenuta col freno esterno, uscita in due giri e risalita.",keys:["bL","bR","ws"],mute:["spiral","surge","back","stallExit"],variants:[{id:"colpo",title:"rilasci di colpo",opt:{abrupt:!0}},{id:"esterno",title:"tieni pi\xF9 freno esterno",opt:{outer:.22}},{id:"enc",title:"con una EN-C",wing:"enc",opt:{enc:!0}}],pilot(s,t,e,i){let n={bL:.08,bR:.08,ws:0},r=.7,a=i.outer??.12;if(t<3)e.phase("preparazione"),e.say("p0","Spirale picchiata. Prima di entrare guarda sotto e intorno: perderai centinaia di metri in pochi secondi.","Guarda sotto, poi entra.");else if(t<7)e.phase("ingresso"),e.say("p1","Peso a destra e freno destro progressivo: entra in una virata stretta.","Peso a destra, freno destro progressivo."),n.ws=Kt(t,3,4.5,0,1),n.bR=Kt(t,3,7,.15,.45);else if(t<10)e.phase("ingaggio"),e.say("p2","Continua a tirare: la vela accelera, il muso va gi\xF9 e il pilota viene spinto fuori. Ecco l'ingaggio.","Tira ancora: la vela ingaggia."),n.ws=1,n.bR=Kt(t,7,10,.45,r),n.bL=Kt(t,7,10,.08,a);else if(t<20)e.phase("tenuta"),n.ws=1,n.bR=r,n.bL=a,i.enc?e.say("p3c","Con la EN-C la spirale \xE8 pi\xF9 rapida e pi\xF9 ripida.","Tieni."):i.outer?t>14&&e.say("p3o",()=>`Con pi\xF9 freno esterno la spirale resta dolce: ${Math.round(-s.vz)} metri al secondo invece di quindici. Il freno esterno \xE8 il regolatore.`,"Pi\xF9 esterno: meno spirale."):e.say("p3","Spirale piena. Il freno esterno \xE8 il regolatore: un filo di esterno tiene la vela gonfia e ti permette di dosare la discesa.","Tieni, un filo di esterno."),t>15&&!i.outer&&e.say("p3b",()=>`Stai scendendo a ${Math.round(-s.vz)} metri al secondo con ${s.n.toFixed(1)} g: \xE8 il modo pi\xF9 rapido per perdere quota.`,"");else if(i.enc&&t<30&&!e.v.flat)e.phase(t<25?"mani su":"contrasta"),t<25?(e.say("p4c","Ora alzo le mani del tutto... ma la EN-C resta in spirale da sola: \xE8 la spirale stabile.","Mani su: resta in spirale."),n.bR=Kt(t,20,21,r,.08),n.bL=Kt(t,20,21,a,.08),n.ws=Kt(t,20,21.5,1,0)):(e.say("p5c","Per uscire devi contrastare: peso fuori e freno esterno, progressivo, finch\xE9 la vela si raddrizza.","Contrasta: freno esterno."),n.ws=-.6,n.bR=.08,n.bL=Kt(t,25,27,.08,.45),Math.abs(s.phi)<30*pt&&(e.v.flat=!0));else{let o=e.v;o.gmax=Math.max(o.gmax||0,s.n);let c=i.abrupt?20.5:28;!i.enc&&t<c?i.abrupt?(n.bR=Kt(t,20,20.5,r,.08),n.bL=.08,n.ws=Kt(t,20,20.5,1,0)):(n.bR=Kt(t,20,28,r,.08),n.bL=Kt(t,20,28,a,.08),n.ws=Kt(t,20,26,1,0)):n.bL=n.bR=.08+(i.abrupt?0:Bn(s)),!o.rise&&s.vz>.8&&(o.rise=t),o.rise&&!o.surge&&s.pitch<Hf(s)-2*pt&&s.q<0&&(o.surge=t),o.surge&&!o.level&&t>o.surge+3.5&&(o.level=t),!o.rise&&t>31&&(o.level=o.level||t),e.phase(o.level?"volo dritto":o.surge?"abbattuta":o.rise?"risalita":"uscita"),o.rise?o.surge?o.level?e.say("p6",()=>`Fatto: ${Hh(e.z0-s.z)} metri persi in ${Math.round(t-3)} secondi.`,""):e.say("p5b",i.abrupt?"Abbattuta non frenata.":"Ora: un colpo di freni per fermare l'abbattuta.","Frena l'abbattuta."):i.abrupt?e.say("p5a",()=>`Tutta l'energia della spirale diventa risalita, dopo un picco di ${o.gmax.toFixed(1)} g: la vela resta indietro, poi ti passa davanti con forza.`,""):e.say("p5","La vela risale e resta indietro: \xE8 l'energia della spirale. Aspetta; quando ti passa davanti, fermala con i freni.","Aspetta, poi frena l'abbattuta."):i.abrupt?e.say("p4a","Rilascio tutto di colpo...","Rilascia."):i.enc||e.say("p4","Uscita: rilascia piano il freno interno e il peso, in un giro o due. Mai di colpo.","Rilascia piano, in due giri.")}return n},goal(s){return[{ok:s.maxSink>8,text:s.maxSink>8?`Spirale ingaggiata: ${s.maxSink.toFixed(0)} m/s di discesa`:"La spirale non \xE8 ingaggiata: pi\xF9 freno interno e peso dentro"},{ok:s.maxG<3.6,text:s.maxG<3.6?`Carico sopportabile: ${s.maxG.toFixed(1)} g al massimo`:`${s.maxG.toFixed(1)} g: hai stretto o rilasciato troppo di colpo`},{ok:!s.bad.length,text:s.bad.length?`Inconvenienti: ${s.bad.join(", ")}`:"Nessuna chiusura n\xE9 abbattuta pericolosa"}]}},{id:"wingover",group:"manovre",title:"Wingover",wing:"ena",dur:34,view:"dietro",short:"Virate alterne a ritmo di pendolo, freno esterno in cima, fino a 80\xB0 e oltre.",keys:["bL","bR","ws"],mute:["spiral","surge","back","low"],variants:[{id:"presto",title:"inverti troppo presto",opt:{early:!0}},{id:"esterno",title:"in cima non freni l'esterno",opt:{noOuter:!0}},{id:"enc",title:"con una EN-C, oltre i 90\xB0",wing:"enc",opt:{enc:!0}}],pilot(s,t,e,i){let n={bL:.08,bR:.08,ws:0},r=e.v;r.k===void 0&&(r.k=0,r.side=1,r.lastP=0,r.peak=0,r.peaks=[]);let a=(i.enc,9),o=i.enc?[.32,.4,.46,.5,.53,.55,.55,.55]:i.noOuter?[.4,.5,.6,.68,.72,.72,.72]:[.4,.5,.6,.66,.7,.7,.7,.7,.7];if(t<3)return e.phase("preparazione"),e.say("w0","Wingover: virate alterne sempre pi\xF9 ampie, a ritmo del pendolo. Come spingere un'altalena.","Virate alterne, a ritmo."),n;if(r.k>=a){e.phase("uscita"),e.say("w9","Per uscire smetti di spingere: quando la vela torna in basso, un po' di freno su entrambi i lati e il pendolo si spegne.","Smetti di spingere, frena un po'.");let p=Math.abs(s.phi);return n.bL=n.bR=p>15*pt?.3:.12+Bn(s,.3),p>55*pt&&!i.noOuter&&(s.phi>0?(n.bL=.45,n.bR=.12):(n.bR=.45,n.bL=.12)),r.mb=Math.max(r.mb||0,Math.abs(s.phi)/pt),t>r.tExit+7&&e.say("w10",()=>i.early?`Senza ritmo l'energia non entra: al massimo ${Math.round(r.mb)} gradi, contro i novanta del ritmo giusto.`:`Inclinazione massima ${Math.round(r.mb)} gradi.`,""),n}let c=Math.abs(s.phi);r.mb=Math.max(r.mb||0,c/pt);let l=Math.sign(s.p)!==Math.sign(r.lastP)&&Math.sign(s.phi)===r.side&&c>12*pt,h=i.early&&Math.sign(s.phi)===r.side&&c>Math.max(20*pt,.55*r.peak)&&Math.abs(s.p)>.4;if(r.peak=Math.max(r.peak,Math.sign(s.phi)===r.side?c:0),(r.k===0||l||h)&&(r.k>0&&r.peaks.push(r.peak/pt),r.peak=0,r.side=r.k===0?1:-r.side,r.k++,r.k>=a))return r.tExit=t,n;r.lastP=s.p;let u=o[Math.min(r.k-1,o.length-1)],d=!i.noOuter&&Math.sign(s.phi)===r.side&&c>58*pt?i.enc?.45:.35:.05;return r.side>0?(n.bR=u,n.bL=d,n.ws=1):(n.bL=u,n.bR=d,n.ws=-1),r.k<=2?(e.phase("primi pendoli"),e.say("w1","Prima virata a destra, poi a sinistra: piccole, per sentire il pendolo.","Destra, poi sinistra.")):r.k<=4?(e.phase("costruisci"),i.early?e.say("w2e","Qui inverto prima che il pendolo arrivi in cima: spingo contro l'oscillazione.",""):e.say("w2","Inverti sempre in cima, quando il pendolo si ferma. Ogni spinta aggiunge energia: l'inclinazione cresce.","Inverti in cima.")):(e.phase("wingover pieno"),i.noOuter?e.say("w3n","Ora in cima non freno l'esterno...",""):i.early?e.say("w3e","Spingo forte, ma sempre nel momento sbagliato.",""):i.enc?e.say("w3c","Con la EN-C, pi\xF9 reattiva, si va oltre i novanta gradi: il pilota sale sopra la vela. Qui la precisione del freno esterno \xE8 tutto.","Esterno in cima."):e.say("w3","Oltre i settanta gradi, in cima l'ala esterna si scarica: un po' di freno esterno la tiene in pressione.","Frena l'esterno in cima.")),n},goal(s){return[{ok:s.maxBank>60,text:s.maxBank>60?`Inclinazione massima ${s.maxBank.toFixed(0)}\xB0`:`Solo ${s.maxBank.toFixed(0)}\xB0: inverti in cima, a ritmo`},{ok:!s.bad.length,text:s.bad.length?`Inconvenienti: ${s.bad.join(", ")}`:"Ala esterna sempre in pressione"}]}},{id:"orecchie",group:"manovre",title:"Orecchie",wing:"ena",dur:32,view:"dietro",short:"Punte chiuse per scendere: con l'acceleratore, dirigere col peso, uscire.",keys:["ears","bar","ws"],mute:["ears","surge"],variants:[{id:"freni",title:"freni con le orecchie dentro",opt:{brakes:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05,ws:0,bar:0,ears:!1};return t<3?(e.phase("preparazione"),e.say("e0","Orecchie: servono a scendere senza perdere la vela. Le bretelle A esterne si tirano gi\xF9, le punte si chiudono.","Prendi le A esterne.")):t<10?(e.phase("orecchie dentro"),n.ears=!0,e.say("e1","Orecchie dentro. Scendi di pi\xF9, la vela vola ancora ma pi\xF9 lenta: la si dirige solo col peso.","Orecchie dentro.")):t<16&&!i.brakes?(e.phase("acceleratore"),n.ears=!0,n.bar=Kt(t,10,11,0,.7),e.say("e2","Aggiungi l'acceleratore: la vela riprende velocit\xE0, scendi ancora di pi\xF9 e sei lontano dallo stallo.","Acceleratore.")):t<16&&i.brakes?(e.phase(s.sep?"stallo":"freni"),n.ears=!0,n.bL=n.bR=Kt(t,10,12.5,.05,.55),e.say("e2b","Ora freno con le orecchie dentro: la vela, gi\xE0 lenta e pi\xF9 piccola, si avvicina allo stallo.",""),s.sep&&e.say("e2c","Stallo: con le orecchie dentro la vela stalla molto prima. Non si frena mai con le orecchie: mani su.","")):t<22?(e.phase("direzione"),n.ears=!0,n.bar=i.brakes?0:.7,n.ws=t<19?Kt(t,16,17,0,1):Kt(t,19,20,1,-1),e.say("e3","Per girare sposta il peso: prima a destra, poi a sinistra. Niente freni.","Dirigi col peso.")):t<27?(e.phase("uscita"),n.bar=Kt(t,22,22.6,.7,0),n.ears=t<23.5,e.say("e4","Per uscire: prima togli l'acceleratore, poi lascia le orecchie. Si riaprono da sole; se restano chiuse, un colpo di freno.","Via l'acceleratore, poi lascia le orecchie.")):(e.phase("volo dritto"),e.say("e5",()=>`Con le orecchie hai perso ${Hh(e.z0-s.z)} metri restando sempre in volo.`,"")),n},goal(s){return[{ok:s.earsT>8,text:s.earsT>8?`Orecchie dentro per ${s.earsT.toFixed(0)} s`:"Tieni le orecchie dentro pi\xF9 a lungo"},{ok:!s.bad.length,text:s.bad.length?`Inconvenienti: ${s.bad.join(", ")}`:"Nessuno stallo: bene"}]}},{id:"stalloB",group:"manovre",title:"Stallo in B",wing:"ena",dur:30,view:"lato",short:"Bretelle B gi\xF9 insieme: discesa verticale a 8 m/s, rilascio deciso.",keys:["bB","bL","bR"],mute:["bstall","bstallExit","surge","stallExit"],variants:[{id:"lento",title:"rilasci le B piano",opt:{slow:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05,ws:0,bB:0,bar:0},r=i.slow?2.6:.4;return t<3?(e.phase("preparazione"),e.say("b0","Stallo in B. Prendi le bretelle B sotto i maillon, con i freni in mano.","Prendi le B.")):t<5.5?(e.phase("ingresso"),n.bB=Kt(t,3,4.3,0,1),e.say("b1","Tirale gi\xF9 insieme, decise, fino al petto. Il profilo si spezza: la vela va un po' indietro e si ferma.","Gi\xF9 insieme, decise.")):t<14?(e.phase("tenuta"),n.bB=1,e.say("b2","Tieni le B ferme e simmetriche. La vela \xE8 sopra la testa, scendi quasi dritto a otto metri al secondo.","Tieni ferme e simmetriche.")):t<14+r+.2?(e.phase("rilascio"),n.bB=Kt(t,14,14+r,1,0),i.slow?e.say("b3s","Ora le rilascio piano, esitando...",""):e.say("b3","Per uscire rilasciale insieme, in un colpo solo, senza esitare.","Rilascia insieme, deciso.")):s.deepLock||s.sep?(e.phase("paracadutale"),e.say("b4s","La vela \xE8 aperta ma non riparte: stallo paracadutale. Niente fruscio, si scende dritti a cinque metri al secondo.",""),t>22&&(n.bar=1,e.say("b5s","Spingi l'acceleratore: la vela riprende velocit\xE0 e riparte.",""))):(e.v.tr=e.v.tr??t,e.phase(t<e.v.tr+6?"ripartenza":"volo dritto"),n.bL=n.bR=.05+Bn(s),e.say("b4","La vela riparte con una piccola abbattuta: un colpo di freno e via.","Frena l'abbattuta."),t>e.v.tr+6&&e.say("b5",()=>`Stallo in B: ${Hh(e.z0-s.z)} metri persi.`,"")),n},goal(s){return[{ok:s.bstT>5,text:s.bstT>5?`Stallo in B tenuto ${s.bstT.toFixed(0)} s`:"Tieni le B gi\xF9 pi\xF9 a lungo, ferme"},{ok:!s.ev.includes("paracadutale"),text:s.ev.includes("paracadutale")?"Rilascio troppo lento: stallo paracadutale":"Rilascio deciso, la vela \xE8 ripartita"}]}},{id:"chiusura",group:"inconvenienti",title:"Chiusura asimmetrica",wing:"ena",dur:22,view:"dietro",short:"Met\xE0 ala chiusa con la A: tieni la direzione con peso e freno dosato.",keys:["aL","bR","ws","bL"],mute:["collapse","reopen","counter","overbrake"],variants:[{id:"niente",title:"non reagisci",opt:{none:!0}},{id:"troppo",title:"freni troppo il lato aperto",opt:{over:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05,ws:0,aL:0};return t<3?(e.phase("preparazione"),e.say("c0","Chiusura asimmetrica. In un corso SIV la si provoca tirando gi\xF9 di colpo la bretella A: qui la sinistra.","Prendi la A sinistra.")):t<5.6&&(e.phase("chiusura"),n.aL=.6,e.say("c1","Met\xE0 ala si chiude: la vela gira verso il lato chiuso e si inclina.","")),t>=3.15&&t<12?(!i.none&&(s.kL>.05||t<6)?(e.phase(t<5.6?"chiusura":"riapertura"),n.ws=.9,n.bR=i.over?Kt(t,3.2,3.8,.05,.85):.4,i.over?e.say("c2o","Ora freno a fondo il lato aperto...",""):e.say("c2","Tieni la direzione: peso a destra e freno destro dosato, quanto basta per non girare. Non a fondo.","Peso a destra, freno destro dosato."),t>5.8&&!i.over&&(e.say("c3","Lascia la A. Una pompata lunga sul lato chiuso aiuta la riapertura.","Pompa a sinistra."),n.bL=t>6&&t<7?Kt(t,6,6.5,.05,.6):.05,t>6.5&&(n.bL=Kt(t,6.5,7,.6,.05)))):i.none&&t>5.6?e.phase("riapertura"):i.none||e.phase("volo dritto"),i.none&&e.say("c2n","Senza reazione la vela gira forte verso il lato chiuso.",""),s.spin&&e.say("c4o","Il lato aperto \xE8 andato in vite: con mezza ala chiusa il freno dell'altro lato va dosato.","")):t>=12&&(e.phase("volo dritto"),e.say("c5",()=>`Rotta cambiata al massimo di ${Math.round(e.maxTurn()/pt)} gradi.`,"")),s.spin&&(n.bR=.05,n.bL=.05),n},goal(s){return[{ok:s.maxTurn<70,text:s.maxTurn<70?`Direzione tenuta: rotta cambiata di ${s.maxTurn.toFixed(0)}\xB0`:`Rotta cambiata di ${s.maxTurn.toFixed(0)}\xB0: contrasta prima con peso e freno`},{ok:!s.ev.includes("vite"),text:s.ev.includes("vite")?"Vite: troppo freno sul lato aperto":"Nessuna vite"}]}},{id:"frontale",group:"inconvenienti",title:"Frontale",wing:"ena",dur:20,view:"lato",short:"Bordo d'entrata chiuso: mani alte, un colpo simmetrico, abbattuta frenata.",keys:["aL","aR","bL","bR"],mute:["frontal","reopen","surge","stall","stallExit"],variants:[{id:"freni",title:"freni a fondo durante la frontale",opt:{brakes:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05,aL:0,aR:0};return t<3?(e.phase("preparazione"),e.say("f0","Frontale. La si provoca tirando gi\xF9 insieme le due bretelle A.","Prendi le due A.")):t<4.4?(e.phase("frontale"),n.aL=n.aR=.8,e.say("f1","Il bordo d'entrata si chiude, la vela perde portanza e cade indietro; tu vai avanti.","")):s.kF>.05||t<5?(e.phase("riapertura"),i.brakes?(n.bL=n.bR=Kt(t,4.4,5,.05,.95),e.say("f2b",'Ora freno a fondo, per "aiutarla"...',"")):(n.bL=n.bR=.3,e.say("f2","Lascia le A, mani quasi alte: un colpo simmetrico e leggero di freno aiuta la riapertura.","Lascia le A, colpo leggero."))):i.brakes&&t<10?(e.phase(s.sep?"stallo":"riapertura"),n.bL=n.bR=t<8?.95:Kt(t,8,9,.95,.05),s.sep&&e.say("f3b","Vela riaperta ma ferma: frenandola a fondo l'hai mandata in stallo. Ora devo alzare le mani e gestire l'abbattuta.","")):(e.phase(t<12?"abbattuta":"volo dritto"),n.bL=n.bR=.05+Bn(s),e.say("f3","Riaperta: la vela torna sopra e ti passa davanti. Frena l'abbattuta, poi mani su.","Frena l'abbattuta.")),n},goal(s){return[{ok:!s.ev.includes("stallo"),text:s.ev.includes("stallo")?"Stallo: troppo freno durante la frontale":"Riaperta senza stallo"},{ok:s.minPitch>-32,text:s.minPitch>-32?"Abbattuta contenuta":`Abbattuta di ${(-s.minPitch).toFixed(0)}\xB0: frenala`}]}},{id:"stallo",group:"inconvenienti",title:"Stallo",wing:"ena",dur:26,view:"lato",short:"Freni a fondo, stallo tenuto, uscita lenta e simmetrica, abbattuta frenata.",keys:["bL","bR"],mute:["stall","stallExit","prestall","surge","back","frontal"],variants:[{id:"colpo",title:"alzi le mani di colpo",opt:{abrupt:!0}},{id:"asimm",title:"rilasci un lato prima",opt:{asym:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05},r=e.v;if(t<3)return e.phase("preparazione"),e.say("s0","Stallo completo. Avvolgi i freni una volta, e preparati a tenerli gi\xF9 a lungo.","Avvolgi i freni."),n;if(r.tStall===void 0&&!s.sep)return e.phase("frenata"),n.bL=n.bR=Kt(t,3,7.5,.1,1),e.say("s1","Freni gi\xF9 progressivi, fino ai fianchi e oltre. La vela rallenta, il fruscio si spegne...","Freni gi\xF9, progressivi."),n;r.tStall===void 0&&(r.tStall=t);let a=t-r.tStall;return a<5?(e.phase("stallo"),n.bL=n.bR=1,e.say("s2","Stallo: la vela va indietro di colpo. Tieni i freni gi\xF9 a fondo, mani bloccate, e aspetta che si stabilizzi sopra di te.","Tieni gi\xF9, fermo.")):a<(i.abrupt?5.3:7)?(e.phase("uscita"),i.abrupt?(n.bL=n.bR=.05,e.say("s3a","Alzo le mani di colpo...","")):i.asym?(n.bL=Kt(a,5,5.6,1,.05),n.bR=Kt(a,5,7,1,.05),e.say("s3s","Rilascio prima il sinistro, il destro resta gi\xF9...","")):(n.bL=n.bR=a<6?Kt(a,5,6,1,.5):Kt(a,6,7,.5,.05),e.say("s3","Per uscire alza le mani insieme e lentamente: fino a met\xE0, poi del tutto.","Su insieme, lentamente."))):(e.phase(a<12?"abbattuta":"volo dritto"),i.asym&&a<9&&(n.bR=.05),n.bL=n.bR=.05+(i.abrupt?0:Bn(s,.45)),i.abrupt?e.say("s4a","La vela riparte e ti passa davanti con forza: senza frenare l'abbattuta il bordo d'entrata pu\xF2 chiudersi.",""):i.asym?e.say("s4s","Rilasciando asimmetrico una met\xE0 riparte prima dell'altra: la vela gira e pu\xF2 entrare in vite.",""):e.say("s4","La vela riparte e ti passa davanti: un colpo deciso di freni per fermarla, poi rilascia.","Frena l'abbattuta.")),n},goal(s){return[{ok:s.stallT>2.5,text:s.stallT>2.5?`Stallo tenuto ${s.stallT.toFixed(0)} s`:"Tieni lo stallo finch\xE9 la vela \xE8 sopra di te"},{ok:!s.bad.length,text:s.bad.length?`Inconvenienti: ${s.bad.join(", ")}`:"Uscita pulita"},{ok:s.minPitch>-35,text:s.minPitch>-35?"Abbattuta frenata":`Abbattuta di ${(-s.minPitch).toFixed(0)}\xB0: frenala`}]}},{id:"paracadutale",group:"inconvenienti",title:"Stallo paracadutale",wing:"ena",dur:30,view:"lato",short:"Vela aperta ma ferma: riconoscerlo e uscire con l'acceleratore.",keys:["bB","bar","bL","bR"],mute:["bstall","deep","stallExit","surge"],variants:[{id:"freni",title:"tiri i freni per aiutarla",opt:{brakes:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05,bB:0,bar:0};return t<3?(e.phase("preparazione"),e.say("d0","Stallo paracadutale: la vela \xE8 aperta ma senza velocit\xE0. Succede con vele vecchie o bagnate, o rilasciando piano uno stallo in B. Qui lo provoco cos\xEC.","")):t<12?(e.phase("stallo in B"),n.bB=t<9?Kt(t,3,4.3,0,1):Kt(t,9,11.6,1,0),t>9&&e.say("d1","Rilascio le B lentamente...","")):t<18?(e.phase("paracadutale"),e.say("d2","Eccolo: la vela sopra la testa, gonfia, ma niente fruscio e niente velocit\xE0. Il vario segna cinque metri al secondo in gi\xF9.","Riconoscilo: niente fruscio."),i.brakes&&t>14&&(n.bL=n.bR=.5,e.say("d3b",'Se freni per "aiutarla" non fai che tenerla ferma: \xE8 ancora pi\xF9 stallata.',""))):s.sep?(e.phase("uscita"),n.bar=1,i.brakes&&t<22?(n.bL=n.bR=.5,e.say("d4b","Spingo l'acceleratore ma tengo i freni: la vela resta ferma. Con i freni tirati l'acceleratore non serve.","")):e.say("d4","Mani alte e spingi l'acceleratore: la vela riprende velocit\xE0 e riparte. In alternativa, spingi in avanti le A.","Mani su, acceleratore.")):(e.phase(t<24?"abbattuta":"volo dritto"),n.bL=n.bR=.05+Bn(s),e.say("d5","Ripartita: frena l'abbattuta. E se ti succede sotto i cento metri, non fare niente: resta in posizione di atterraggio.","Frena l'abbattuta.")),n},goal(s){return[{ok:s.ev.includes("paracadutale"),text:s.ev.includes("paracadutale")?"Stallo paracadutale riconosciuto":"Non sei entrato in paracadutale: rilascia le B pi\xF9 piano"},{ok:s.endOk,text:s.endOk?"Ne sei uscito con l'acceleratore":"Sei rimasto in stallo: spingi l'acceleratore a mani alte"}]}},{id:"vite",group:"inconvenienti",title:"Vite negativa",wing:"ena",dur:22,view:"dietro",short:"Un freno solo, lento e a fondo: la vela ruota all'indietro. Mani su subito.",keys:["bL","bR"],mute:["spin","spin2","spinExit","surge","prestall"],variants:[{id:"tieni",title:"tieni gi\xF9 il freno",opt:{hold:!0}},{id:"due",title:"tiri anche l'altro freno",opt:{both:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05},r=e.v;if(t<3)return e.phase("preparazione"),e.say("v0","Vite negativa. Nasce a velocit\xE0 bassa, quando un freno solo viene tirato troppo e troppo in fretta.",""),n;if(r.tSpin===void 0&&!s.spin)return e.phase("rallenta"),n.bL=n.bR=Kt(t,3,5,.05,.45),t>5.5&&(n.bR=Kt(t,5.5,6,.45,1)),e.say("v1","Rallento con tutti e due i freni, poi tiro di colpo il destro a fondo.",""),n;r.tSpin===void 0&&(r.tSpin=t);let a=t-r.tSpin,o=i.hold?3.5:i.both?1.2:.6;return a<o?(e.phase("vite"),n.bL=i.both&&a>.6?1:.45,n.bR=1,e.say("v2","Vite: l'ala destra va indietro e la vela ruota su se stessa, il pilota resta sotto.",""),i.hold&&a>1.5&&e.say("v2h","Tenendo il freno la vela continua a girare: ogni giro decine di metri.",""),i.both&&a>.6&&e.say("v2b","Tirando anche l'altro freno la vite diventa uno stallo completo.","")):s.spin||s.sep||a<o+1.2?(e.phase("uscita"),n.bL=n.bR=s.sep&&a<o+3?1:.05,s.sep&&a>o+3&&(n.bL=n.bR=Kt(a,o+3,o+5,1,.05)),e.say("v3","Rilascia subito: mani su. La vela smette di girare e riparte in avanti.","Mani su, subito.")):(e.phase(a<o+6?"abbattuta":"volo dritto"),n.bL=n.bR=.05+Bn(s),e.say("v4","Ora frena l'abbattuta, poi riprendi la rotta.","Frena l'abbattuta.")),n},goal(s){return[{ok:s.spinT<1.8,text:s.spinT<1.8?`Vite fermata in ${s.spinT.toFixed(1)} s`:`${s.spinT.toFixed(1)} s in vite: mani su subito`},{ok:s.minPitch>-40,text:s.minPitch>-40?"Abbattuta controllata":"Abbattuta forte: frenala"}]}},{id:"cravatta",group:"inconvenienti",title:"Cravatta",wing:"enc",dur:24,view:"dietro",short:"Punta incastrata nei cordini (EN-C): direzione, pompate lunghe, e se gira, emergenza.",keys:["aL","bL","bR","ws"],mute:["collapse","cravOpen","reopen","counter","overbrake"],trialInput:{crav:!0},variants:[{id:"niente",title:"non pompi",opt:{noPump:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05,ws:0,aL:0,crav:!0};if(t<3)return e.phase("preparazione"),e.say("k0","Cravatta: dopo una grande chiusura la punta resta incastrata nei cordini. Capita di pi\xF9 sulle vele sportive come questa EN-C.",""),n;if(t<4.2&&(n.aL=.75,e.phase("chiusura")),s.cravL||s.kL>.05){if(t>3.15&&(e.phase(s.cravL?"cravatta":"riapertura"),n.ws=1,n.bR=.32,e.say("k1","La punta \xE8 nei cordini: la vela gira verso sinistra. Peso a destra e freno destro, deciso ma senza esagerare: rischi la vite.","Peso a destra, freno destro.")),t>5.5&&s.cravL&&!i.noPump){let r=(t-5.5)%1.5;n.bL=r<.6?Kt(r,0,.5,.05,.95):Kt(r,.6,1,.95,.05),e.say("k2","Pompa il freno sinistro: lungo, a fondo, e rilascia del tutto. Pi\xF9 volte.","Pompa a sinistra, lungo.")}i.noPump&&t>9&&e.say("k2n","Senza pompare la cravatta resta: la vela continua a girare. Se non si libera e sei basso, emergenza.","")}else t>4.5&&(e.phase("volo dritto"),n.bL=n.bR=.05+Bn(s),e.say("k3","Liberata. Riprendi la rotta con dolcezza. Se non si fosse liberata: tira il cordino dello stabilo, e se gira e sei basso, emergenza.","Liberata."));return s.spin&&(n.bR=.05),n},goal(s){return[{ok:s.ev.includes("cravatta liberata"),text:s.ev.includes("cravatta liberata")?"Cravatta liberata pompando":"Cravatta non liberata: pompe lunghe e a fondo"},{ok:!s.ev.includes("vite"),text:s.ev.includes("vite")?"Vite: troppo freno sul lato aperto":"Nessuna vite"}]}}],Gf=s=>Gh.find(t=>t.id===s);var oa={x:1500,y:-500,z:1250,heading:20},os=60,Wh={turbScale:0,field:{clouds:[]},diag:{},airAt(s,t,e,i,n){return n.u=0,n.v=0,n.w=0,n.turb=0,n.suck=0,n.rotor=0,n.wakeKind=0,n},vertical:()=>0,gustTip:()=>0,cloudDensity:()=>0},Wf={chiusura:"chiusura",frontale:"frontale",stallo:"stallo",vite:"vite",paracadutale:"stallo paracadutale",stalloB:"stallo in B",emergenza:"emergenza"},by={spirale:[],wingover:[],orecchie:[],stalloB:["stalloB"],chiusura:["chiusura"],frontale:["frontale"],stallo:["stallo"],paracadutale:["stalloB","paracadutale"],vite:["vite"],cravatta:["chiusura"]},Sy=["t","x","y","z","psi","phi","pitch","slip","kL","kR","kF","ears","sepK","kB","spin","reserve","reserveT","V","vz","n","unload","bL","bR","bar","ws","aL","aR","bB","earsOn","cravL","cravR","mode"];function wy(s){let t=7;for(let e of s)t=(t*31+e.charCodeAt(0))%100003;return t}function Wl(s,t){return{t:s.t,x:s.x,y:s.y,z:s.z,psi:s.psi,phi:s.phi,pitch:s.pitch,slip:s.slip||0,kL:s.kL,kR:s.kR,kF:s.kF,ears:s.ears,sepK:s.sepK,kB:s.kB,spin:s.spin,reserve:s.reserve,reserveT:s.reserveT,V:s.V,vz:s.vz,n:s.n,unload:s.unload||0,bL:t.bL||0,bR:t.bR||0,bar:t.bar||0,ws:t.ws||0,aL:t.aL||0,aR:t.aR||0,bB:t.bB||0,earsOn:s.earsOn?1:0,cravL:s.cravL?1:0,cravR:s.cravR?1:0,mode:s.mode}}function Ty(s,t){let e={v:{},phaseNow:"",z0:t.z,psi0:t.psi,maxTurnV:0,phase(i){e.pending=i},commit(){!e.pending||e.pending===e.phaseNow||(s.phases.length&&t.t-s.phases[s.phases.length-1].t<.35?s.phases[s.phases.length-1].label=e.pending:s.phases.push({t:t.t,label:e.pending}),e.phaseNow=e.pending)},say(i,n,r=""){if(e.said[i])return;e.said[i]=!0;let a=typeof n=="function"?n():n;a&&s.says.push({t:t.t,key:i,text:a,cue:r})},maxTurn:()=>e.maxTurnV,said:{}};return e}function Ey(s,t,e){let i=Ve[e&&e.wing||t.wing],n=new Ks(s.terrain,Wh,s.sites,null);n.incidents=1,n.seed=4242+wy(t.id+(e?e.id:""));let r=s.spot||oa;return n.reset(i,{x:r.x,y:r.y,h:r.z},r.heading),n.x=r.x,n.y=r.y,n.z=r.z,n}function Xf(s,t,e){let i=Ey(e,s,t),n={lesson:s.id,variant:t?t.id:"",wing:i.wing.id,frames:[],phases:[],says:[],marks:[],dur:s.dur},r=Ty(n,i),a=h=>u=>n.marks.push({t:i.t,type:h,side:typeof u=="number"?u:u&&u.side?u.side:0,why:u&&u.why});["collapse","frontal","reopen","stall","stallExit","spin","spinExit","cravatOpen","bstall","bstallExit","deepstall","ears"].forEach(h=>i.on(h,a(h)));let o=t&&t.opt||{},c=Math.round(s.dur*120),l={bL:0,bR:0,bar:0,ws:0};for(let h=0;h<=c&&i.state==="flying";h++){if(h%2===0){let u=s.pilot(i,i.t,r,o);r.commit(),l={bL:u.bL||0,bR:u.bR||0,bar:u.bar||0,ws:u.ws||0,aL:u.aL||0,aR:u.aR||0,bB:u.bB||0,ears:u.ears,crav:u.crav},n.frames.push(Wl(i,l))}i.step(1/120,l),r.maxTurnV=Math.max(r.maxTurnV,Math.abs(Mi(i.psi-r.psi0)))}return n.frames.push(Wl(i,l)),n.events=i.events.map(h=>({t:h.t,type:h.type,side:h.side,k:h.k,why:h.why})),n.result=i.result,n.stats=Xh(n,s),n}function Xh(s,t){let e=s.frames,i=Ve[s.wing],n=ui(i.dyn,"th",0),r=0,a=0,o=9,c=0,l=99,h=-99,u=0,d=0,p=0,f=0,x=0,g=1/os;for(let b of e)r=Math.max(r,-b.vz),a=Math.max(a,b.n),o=Math.min(o,b.n),c=Math.max(c,Math.abs(b.phi)/pt),l=Math.min(l,(b.pitch-n)/pt),h=Math.max(h,(b.pitch-n)/pt),b.ears>.6&&(u+=g),b.kB>.6&&(d+=g),b.sepK>.6&&!b.kB&&(p+=g),b.spin&&(f+=g),x=Math.max(x,Math.abs(Mi(b.psi-e[0].psi))/pt);let m=[];for(let b of s.events||[])m.push(b.type);for(let b of s.marks||[])b.type==="cravatOpen"&&m.push("cravatta liberata");let v=by[t.id]||[],M=[...new Set((s.events||[]).filter(b=>!v.includes(b.type)&&Wf[b.type]).map(b=>Wf[b.type]+(b.why==="scarico"?" (ala esterna scarica)":"")))],_=e[e.length-1]||{};return{maxSink:r,maxG:a,minG:o,maxBank:c,minPitch:l,maxPitch:h,earsT:u,bstT:d,stallT:p,spinT:f,maxTurn:x,ev:m,bad:M,zLost:e.length?e[0].z-_.z:0,endOk:_.mode!=="paracadutale"&&_.mode!=="stallo"&&!_.spin}}function la(s,t,e={}){let i=s.frames;if(!i.length)return e;let n=Math.max(0,Math.min(i.length-2,Math.floor(t*os))),r=i[n],a=i[n+1]||r,o=Math.max(0,Math.min(1,t*os-n));for(let c of Sy){let l=r[c],h=a[c];if(typeof l!="number"){e[c]=o<.5?l:h;continue}c==="psi"?e[c]=l+Mi(h-l)*o:c==="spin"||c==="reserve"||c==="earsOn"||c==="cravL"||c==="cravR"?e[c]=o<.5?l:h:e[c]=l+(h-l)*o}return e}var Dt=s=>document.getElementById(s),ls=["dietro","lato","alto"],qf={dietro:"da dietro",lato:"di lato",alto:"dall'alto"},Ay={collapse:"chiusura",frontal:"frontale",stall:"stallo",spin:"vite",bstall:"stallo B",deepstall:"paracadutale",cravatOpen:"liberata"},qh=class{constructor(t){this.el=t,this.on=!0,this.until=0,this.minUntil=0,this.speaking=!1}setOn(t){this.on=t,t||this.cancel(!0)}cancel(t){Ke.cancel(),this.speaking=!1,this.until=0,this.minUntil=0,t||(this.el.textContent="",this.el.classList.remove("show"))}say(t,e=!0){let i=performance.now()/1e3;this.el.textContent=t,this.el.classList.add("show");let n=.8+t.length/14;this.minUntil=e?i+Math.min(n,.6+t.length/24):0,this.until=e?i+n*1.6:0,this.on?(this.speaking=!0,Ke.speak(t,{onend:()=>{this.speaking=!1}})):this.speaking=!1}busy(){let t=performance.now()/1e3;return t<this.minUntil||this.speaking&&t<this.until}},We={brake:"#7cc4ff",bar:"#ffd25a",riser:"#ff9f5a",B:"#c49bff",ears:"#7be3a6",ws:"#5fd6d0",phi:"#ffe7a0",n:"#ff8fb0",grid:"rgba(255,255,255,0.10)",txt:"rgba(238,243,248,0.7)"},$h=class{constructor(t,e){this.cv=t,this.ctx=t.getContext("2d"),this.rec=null,this.user=null,this.trial=!1,this.static=document.createElement("canvas");let i=!1,n=a=>{let o=this.cv.getBoundingClientRect();return ot((a.clientX-o.left-this.X0)/(o.width-this.X0-8),0,1)*this.dur};t.addEventListener("pointerdown",a=>{!this.rec||this.trial||(a.preventDefault(),a.stopPropagation(),i=!0,t.setPointerCapture(a.pointerId),e(n(a),"start"))}),t.addEventListener("pointermove",a=>{i&&e(n(a),"move")});let r=a=>{i&&(i=!1,e(n(a),"end"))};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r)}set(t,e,i=!1){this.rec=t,this.lesson=e,this.trial=i,this.user=null,this.dur=Math.max(1,t.frames[t.frames.length-1].t);let n=new Set(e.keys||[]);for(let r of t.frames)for(let a of Vh){let o=a.id==="ears"?r.earsOn:r[a.id];Math.abs(o||0)>.03&&n.add(a.id)}this.lanes=Vh.filter(r=>n.has(r.id)),this.layout()}layout(){let t=this.cv.getBoundingClientRect(),e=Math.min(2,window.devicePixelRatio||1),i=window.innerHeight<560;this.LH=i?11:21,this.RH=i?16:32,this.TOP=i?13:17,this.X0=i?60:76;let n=this.TOP+this.lanes.length*this.LH+2*this.RH+6;this.cv.style.height=n+"px",this.W=Math.max(200,t.width||this.cv.parentElement.clientWidth||800),this.H=n;for(let r of[this.cv,this.static])r.width=Math.round(this.W*e),r.height=Math.round(n*e);this.dpr=e,this.drawStatic()}X(t){return this.X0+t/this.dur*(this.W-this.X0-8)}laneY(t){return this.TOP+t*this.LH}curve(t,e,i,n,r,a,o,c,l=1/0){if(!e.length)return;let h=this.W,u=Math.max(1,Math.floor(e.length/(h-this.X0))),d=g=>i==="ears"?g.earsOn:i==="phi"?g.phi/pt:g[i]||0,p=g=>a==="center"?n+r/2-ot(g,-1,1)*(r/2-1.5):a==="phi"?n+r/2-ot(g/110,-1,1)*(r/2-1.5):a==="n"?n+r-1-ot(g/4,0,1)*(r-3):n+r-1-ot(g,0,1)*(r-3);t.globalAlpha=c,t.strokeStyle=o,t.fillStyle=o,t.beginPath();let f=!0,x=0;for(let g=0;g<e.length;g+=u){let m=e[g];if(m.t>l)break;let v=this.X(m.t),M=p(d(m));f?(t.moveTo(v,M),f=!1):t.lineTo(v,M),x=v}(a==="brake"||a==="bar"||a==="riser"||a==="toggle")&&(t.lineTo(x,n+r-1),t.lineTo(this.X(e[0].t),n+r-1),t.closePath(),t.globalAlpha=c*.5,t.fill(),t.globalAlpha=c),t.lineWidth=1.8,t.stroke(),t.globalAlpha=1}drawStatic(){let t=this.static.getContext("2d");if(t.setTransform(this.dpr,0,0,this.dpr,0,0),t.clearRect(0,0,this.W,this.H),!this.rec)return;let e=this.rec,i=e.frames;t.font=`${this.LH<14?9:11}px system-ui`,t.textBaseline="middle";let n=e.phases;for(let h=0;h<n.length;h++){let u=n[h].t,d=h+1<n.length?n[h+1].t:this.dur,p=this.X(u),f=this.X(d);t.fillStyle=h%2?"rgba(255,255,255,0.05)":"rgba(255,255,255,0.11)",t.fillRect(p,1,f-p,this.TOP-3),t.save(),t.beginPath(),t.rect(p,0,f-p-2,this.TOP),t.clip(),t.fillStyle=We.txt,t.fillText(n[h].label,p+3,this.TOP/2),t.restore()}t.fillStyle="#ffd25a";for(let h of e.says)t.beginPath(),t.arc(this.X(h.t),this.TOP-2,2.2,0,Math.PI*2),t.fill();let r=this.trial?.32:1;this.lanes.forEach((h,u)=>{let d=this.laneY(u);t.fillStyle="rgba(0,0,0,0.18)",t.fillRect(this.X0,d,this.W-this.X0-8,this.LH-1),t.fillStyle=We.txt,t.fillText(h.label,4,d+this.LH/2);let p=h.id==="bB"?We.B:h.id==="ears"?We.ears:h.id==="ws"?We.ws:We[h.kind]||We.brake;h.kind==="center"&&(t.strokeStyle=We.grid,t.beginPath(),t.moveTo(this.X0,d+this.LH/2),t.lineTo(this.W-8,d+this.LH/2),t.stroke()),this.curve(t,i,h.id,d,this.LH-1,h.kind,p,r)});let a=this.TOP+this.lanes.length*this.LH+2,o=a+this.RH;t.fillStyle="rgba(0,0,0,0.25)",t.fillRect(this.X0,a,this.W-this.X0-8,this.RH-2),t.fillRect(this.X0,o,this.W-this.X0-8,this.RH-2),t.fillStyle=We.txt,t.fillText("inclinazione",4,a+this.RH/2),t.fillText("carico (g)",4,o+this.RH/2),t.strokeStyle=We.grid;let c=this.RH-2;for(let h of[-90,0,90]){let u=a+c/2-h/110*(c/2-1.5);t.setLineDash(h?[3,3]:[]),t.beginPath(),t.moveTo(this.X0,u),t.lineTo(this.W-8,u),t.stroke()}t.setLineDash([]);let l=o+c-1-1/4*(c-3);t.beginPath(),t.moveTo(this.X0,l),t.lineTo(this.W-8,l),t.stroke(),this.curve(t,i,"phi",a,c,"phi",We.phi,this.trial?.3:1),this.curve(t,i,"n",o,c,"n",We.n,this.trial?.3:1),t.fillStyle="#ff6b62";for(let h of e.marks){let u=Ay[h.type];if(!u)continue;let d=this.X(h.t);t.beginPath(),t.moveTo(d,a+1),t.lineTo(d-4,a-5),t.lineTo(d+4,a-5),t.closePath(),t.fill(),this.trial||t.fillText(u,d+5,a+6)}this.yP=a,this.yN=o}draw(t,e){let i=this.ctx;if(i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,this.cv.width,this.cv.height),!this.rec)return;i.drawImage(this.static,0,0),i.setTransform(this.dpr,0,0,this.dpr,0,0),e&&e.length&&(this.lanes.forEach((r,a)=>{let o=r.id==="bB"?We.B:r.id==="ears"?We.ears:r.id==="ws"?We.ws:We[r.kind]||We.brake;this.curve(i,e,r.id,this.laneY(a),this.LH-1,r.kind,o,1,t)}),this.curve(i,e,"phi",this.yP,this.RH-2,"phi",We.phi,1,t),this.curve(i,e,"n",this.yN,this.RH-2,"n",We.n,1,t));let n=this.X(Math.min(t,this.dur));i.strokeStyle="#ffffff",i.lineWidth=1.5,i.beginPath(),i.moveTo(n,0),i.lineTo(n,this.H),i.stroke(),i.fillStyle="rgba(255,255,255,0.95)",i.font="600 10px system-ui",i.textBaseline="top",i.fillText(t.toFixed(1)+" s",Math.min(n+3,this.W-34),this.H-11)}},Xl=class{constructor(t){this.cam=t,this.tlp=null,this.yaw=null}reset(){this.tlp=null,this.yaw=null}place(t,e,i,n,r,a={yaw:0,pitch:0,k:1},o){let c=this.cam;this.tlp||(this.tlp=e.clone(),this.yaw=i),this.tlp.lerp(e,1-Math.exp(-r/(t==="alto"?.7:.3))),this.yaw+=Mi(i-this.yaw)*(1-Math.exp(-r/.22));let l=new U(0,1,0);if(c.up.copy(l),t==="dietro"){let h=this.yaw+a.yaw,u=.12+a.pitch,d=25*a.k,p=new U(Math.sin(h),0,-Math.cos(h));c.position.copy(e).addScaledVector(p,-d*Math.cos(u)).add(new U(0,d*Math.sin(u),0)),$f(c.position,o),c.lookAt(e.clone().addScaledVector(p,4))}else if(t==="lato"){let h=n+Math.PI/2+a.yaw,u=.06+a.pitch,d=34*a.k,p=new U(Math.sin(h),0,-Math.cos(h));c.position.copy(this.tlp).addScaledVector(p,d*Math.cos(u)).add(new U(0,d*Math.sin(u),0)),$f(c.position,o),c.lookAt(this.tlp)}else{let h=65*a.k;c.position.copy(this.tlp).add(new U(0,h,0)),c.up.set(Math.sin(n+a.yaw),0,-Math.cos(n+a.yaw)),c.lookAt(this.tlp),c.up.copy(l)}}};function $f(s,t){let e=Math.max(t.height(s.x,-s.z),0)+3;s.y<e&&(s.y=e)}var ca=class{constructor(t,e,i=4e3){this.max=i,this.pos=new Float32Array(i*3),this.geo=new ce,this.geo.setAttribute("position",new me(this.pos,3)),this.geo.setDrawRange(0,0),this.line=new Ps(this.geo,new Ei({color:t,transparent:!0,opacity:e,depthWrite:!1})),this.line.frustumCulled=!1,this.line.renderOrder=8,this.n=0}setFrames(t,e=1){let i=Math.max(1,Math.ceil(t.length/this.max)),n=0;for(let r=0;r<t.length&&n<this.max;r+=i){let a=t[r];this.pos[n*3]=a.x,this.pos[n*3+1]=a.z+e,this.pos[n*3+2]=-a.y,n++}this.n=n,this.step=i,this.frames=t,this.geo.attributes.position.needsUpdate=!0,this.geo.setDrawRange(0,n),this.geo.computeBoundingSphere()}upTo(t,e=0){if(!this.frames)return;let i=Math.min(this.n,Math.ceil(t*os/this.step)+1),n=e>0?Math.max(0,Math.floor((t-e)*os/this.step)):0;this.geo.setDrawRange(n,Math.max(0,i-n))}push(t,e,i){this.n>=this.max||(this.pos[this.n*3]=t,this.pos[this.n*3+1]=i+1,this.pos[this.n*3+2]=-e,this.n++,this.geo.attributes.position.needsUpdate=!0,this.geo.setDrawRange(0,this.n))}clear(){this.n=0,this.frames=null,this.geo.setDrawRange(0,0)}},ql=class{constructor(t){this.ctx=t,this.lesson=null,this.variant=null,this.rec=null,this.base=null,this.cache=new Map,this.t=0,this.speed=.5,this.playing=!1,this.view="dietro",this.pip=!t.isTouch,this.sayIdx=0,this.markIdx=0,this.trial=null,this.pose={input:{}},this.narr=new qh(Dt("sc-say")),this.narr.setOn(t.coach.mode==="voce"),this.score=new $h(Dt("sc-canvas"),(e,i)=>this.onSeek(e,i)),this.cams={main:new Xl(t.camera)},this.pipCams=ls.map(()=>new Be(55,16/9,.3,2e5)),this.pipRigs=this.pipCams.map(e=>new Xl(e)),this.trailAll=new ca(16777215,.22),this.trailNow=new ca(16762949,.95),this.trailUser=new ca(8176895,.95),t.scene.add(this.trailAll.line,this.trailNow.line,this.trailUser.line),this.showTrails(!1),this.ghost=null,this.buildUI(),window.addEventListener("resize",()=>{this.rec&&this.score.layout()})}buildUI(){let t=Dt("sc-groups");t.innerHTML="";for(let n of Vf){let r=document.createElement("section");r.innerHTML=`<label>${n.label}</label>`;let a=document.createElement("div");a.className="sc-cards";for(let o of Gh.filter(c=>c.group===n.id)){let c=document.createElement("button");c.className="sc-card",c.innerHTML=`<b>${o.title}</b><small>${o.short}</small>${o.wing==="enc"?"<i>EN-C</i>":""}`,c.onclick=()=>this.begin(o.id),a.appendChild(c)}r.appendChild(a),t.appendChild(r)}Dt("sc-list-close").onclick=()=>this.closeList();let e=(n,r,a,o)=>{let c=Dt(n);c.innerHTML="";for(let[l,h]of r){let u=document.createElement("button");u.textContent=h,u.dataset.v=l,u.className=String(l)===String(a)?"on":"",u.onclick=()=>{[...c.children].forEach(d=>d.classList.toggle("on",d===u)),o(l)},c.appendChild(u)}};e("sc-views",ls.map(n=>[n,qf[n]]),this.view,n=>this.setView(n)),e("sc-speeds",[[.25,"\xD7\xBC"],[.5,"\xD7\xBD"],[1,"\xD71"]],this.speed,n=>this.setSpeed(+n)),Dt("sc-pip").onclick=()=>{this.pip=!this.pip,this.syncButtons()},Dt("sc-voice").onclick=()=>{this.narr.setOn(!this.narr.on),this.syncButtons()},Dt("sc-play").onclick=()=>this.togglePlay(),Dt("sc-restart").onclick=()=>{this.seek(0),this.playing=!0,this.syncButtons()},Dt("sc-exit").onclick=()=>this.trial?this.endTrial("stop"):this.exit(),Dt("sc-try").onclick=()=>this.trial?this.endTrial("stop"):this.startTrial(),Dt("sc-other").onclick=()=>{this.exit(!0),this.openList()},Dt("sr-again").onclick=()=>{Dt("sc-result").classList.add("hidden"),this.startTrial()},Dt("sr-demo").onclick=()=>{Dt("sc-result").classList.add("hidden"),this.backToDemo()},Dt("sr-list").onclick=()=>{Dt("sc-result").classList.add("hidden"),this.exit(!0),this.openList()},window.addEventListener("keydown",n=>this.onKey(n));let i=(n,r,a)=>{let o=Dt(n),c=h=>{h.preventDefault(),h.stopPropagation(),this.ctx.input.analog[r]=a,o.classList.add("active")},l=()=>{this.ctx.input.analog[r]=0,o.classList.remove("active")};o.addEventListener("pointerdown",c),o.addEventListener("pointerup",l),o.addEventListener("pointercancel",l),o.addEventListener("pointerleave",l)};i("sc-tal","aL",.7),i("sc-tar","aR",.7),i("sc-tb","bB",1),Dt("sc-tears").onclick=()=>this.ctx.flight().toggleEars()}onKey(t){if(!this.active||this.trial||t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="SELECT"))return;let e=t.code;e==="Space"?(t.preventDefault(),this.togglePlay()):e==="ArrowLeft"?(t.preventDefault(),this.seek(this.t-2)):e==="ArrowRight"?(t.preventDefault(),this.seek(this.t+2)):e==="Digit1"||e==="Digit2"||e==="Digit3"?this.setView(ls[+e.slice(-1)-1]):e==="KeyC"||e==="KeyV"?this.setView(ls[(ls.indexOf(this.view)+1)%ls.length]):e==="Escape"&&this.exit()}syncButtons(){Dt("sc-play").textContent=this.playing?"\u275A\u275A":"\u25B6",Dt("sc-pip").classList.toggle("on",this.pip),Dt("sc-voice").classList.toggle("on",this.narr.on),Dt("sc-voice").textContent=this.narr.on?"voce":"testo",[...Dt("sc-views").children].forEach(t=>t.classList.toggle("on",t.dataset.v===this.view)),[...Dt("sc-speeds").children].forEach(t=>t.classList.toggle("on",+t.dataset.v===this.speed)),Dt("sc-pips").classList.toggle("hidden",!this.pip),Dt("sc-try").textContent=this.trial?"Fine prova":"Prova tu",Dt("school").classList.toggle("trial",!!this.trial),document.body.classList.toggle("sctrial",!!this.trial),requestAnimationFrame(()=>{let t=document.querySelector(".sc-bottom");t&&document.documentElement.style.setProperty("--scb",Math.round(t.getBoundingClientRect().height+16)+"px")}),Dt("sc-exit").textContent=this.trial?"Interrompi":"Esci"}openList(){this.ctx.onOpenList(),Dt("sc-list").classList.remove("hidden")}closeList(){Dt("sc-list").classList.add("hidden"),this.ctx.onCloseList()}record(t){let e=this.lesson.id+"/"+(t?t.id:"");if(!this.cache.has(e)){let i=Xf(this.lesson,t,{terrain:this.ctx.terrain,sites:this.ctx.sites,spot:oa});this.cache.set(e,i)}return this.cache.get(e)}begin(t,e=""){Dt("sc-list").classList.add("hidden"),this.lesson=Gf(t),this.view=this.lesson.view||"dietro",this.base=this.record(null),this.active=!0,this.ctx.onEnter(),Dt("school").classList.remove("hidden"),Dt("sc-name").textContent=this.lesson.title,this.buildVariants(),this.setVariant(e)}buildVariants(){let t=Dt("sc-vars");t.innerHTML="";let e=[{id:"",title:"la dimostrazione"},...this.lesson.variants||[]];for(let i of e){let n=document.createElement("button");n.className="chip",n.dataset.v=i.id,n.textContent=i.id?"\u2026"+i.title:i.title,n.onclick=()=>this.setVariant(i.id),t.appendChild(n)}}setVariant(t){let e=(this.lesson.variants||[]).find(n=>n.id===t)||null;this.variant=e,this.rec=e?this.record(e):this.base,[...Dt("sc-vars").children].forEach(n=>n.classList.toggle("on",n.dataset.v===(t||""))),Dt("sc-variant").textContent=e?"cosa succede se "+e.title:"",this.ctx.ensureWing(Ve[this.rec.wing]),this.score.set(this.rec,this.lesson),this.trailAll.setFrames(this.rec.frames),this.trailNow.setFrames(this.rec.frames),this.trailUser.clear(),this.showTrails(!0),this.trailUser.line.visible=!1,this.cams.main.reset(),this.pipRigs.forEach(n=>n.reset()),this.ctx.rig.yawOff=0,this.ctx.rig.pitchOff=0,this.ctx.rig.dist=24;let i=0;if(e&&this.rec.wing===this.base.wing){let n=this.base.frames,r=this.rec.frames;for(let a=0;a<Math.min(n.length,r.length);a++){let o=n[a],c=r[a];if(Math.abs(o.bL-c.bL)+Math.abs(o.bR-c.bR)+Math.abs(o.ws-c.ws)+Math.abs(o.bB-c.bB)+Math.abs(o.bar-c.bar)+Math.abs(o.aL-c.aL)>.02){i=Math.max(0,o.t-4);break}}}this.seek(i),this.playing=!0,this.syncButtons()}setView(t){this.view=t,this.cams.main.reset(),this.ctx.rig.yawOff=0,this.ctx.rig.pitchOff=0,this.ctx.rig.dist=24,this.syncButtons()}setSpeed(t){this.speed=t,this.trial&&this.ctx.setTrialSpeed(t),this.syncButtons()}togglePlay(){this.rec&&(!this.playing&&this.t>=this.score.dur-.05&&this.seek(0),this.playing=!this.playing,this.playing||this.narr.cancel(!0),this.syncButtons())}onSeek(t,e){e==="start"&&(this.wasPlaying=this.playing,this.playing=!1),this.seek(t),e==="end"&&(this.playing=this.wasPlaying,this.syncButtons())}seek(t){let e=Math.abs(t-this.t)>.5;this.t=ot(t,0,this.score.dur),e&&(this.cams.main.reset(),this.pipRigs.forEach(n=>n.reset())),this.narr.cancel(!0),this.sayIdx=this.rec.says.findIndex(n=>n.t>=this.t-1e-6),this.sayIdx<0&&(this.sayIdx=this.rec.says.length);let i=this.rec.says.filter(n=>n.t<this.t-1e-6).pop();Dt("sc-say").textContent=i?i.text:"",this.markIdx=this.rec.marks.findIndex(n=>n.t>=this.t),this.markIdx<0&&(this.markIdx=this.rec.marks.length),this.syncButtons()}showTrails(t){this.trailsOn=t,this.trailAll.line.visible=t,this.trailNow.line.visible=t}trailsFor(t){if(!this.trailsOn)return;let e=!!this.trial;this.trailAll.line.visible=t==="alto",this.trailNow.line.visible=!e,e||this.trailNow.upTo(this.tNow||0,t==="alto"?0:t==="lato"?10:.01),e&&(this.trailUser.line.visible=t!=="dietro")}poseFrom(t){let e=this.pose;return Object.assign(e,t),e.input={bL:t.bL,bR:t.bR,bar:t.bar,bB:t.bB,aL:t.aL,aR:t.aR},e.wing=Ve[this.rec.wing],e}canopyCenter(t){return t.att.updateMatrixWorld(!0),t.att.localToWorld(new U(0,(this.ctx.glider().wing.lines||7)*.5,0))}updateDemo(t){if(!this.rec)return;let e=this.ctx;if(this.playing){let l=this.rec.says[this.sayIdx],h=l&&this.t+t*this.speed>=l.t&&this.narr.busy();for(h||(this.t+=t*this.speed),Dt("school").classList.toggle("waiting",!!h);this.sayIdx<this.rec.says.length&&this.rec.says[this.sayIdx].t<=this.t;){let u=this.rec.says[this.sayIdx++];if(!this.narr.busy())this.narr.say(u.text);else{this.sayIdx--;break}}for(;this.markIdx<this.rec.marks.length&&this.rec.marks[this.markIdx].t<=this.t;){let u=this.rec.marks[this.markIdx++];(u.type==="collapse"||u.type==="frontal")&&e.vario.flap()}this.t>=this.score.dur&&(this.t=this.score.dur,this.playing=!1,this.syncButtons())}this.fov(!0),this.viewOffset(!0);let i=la(this.rec,this.t),n=this.poseFrom(i),r=e.glider();r.update(n),e.shadow().update(n,e.terrain,e.sky.sunDir);let a=this.canopyCenter(r),o=e.rig;this.cams.main.place(this.view,a,n.psi,this.rec.frames[0].psi,t,{yaw:o.yawOff,pitch:o.pitchOff,k:o.dist/24},e.terrain),this.pip&&this.placePips(a,n.psi,this.rec.frames[0].psi,t),this.tNow=this.t,this.trailsFor(this.view),this.score.draw(this.t),this.readout(n);let c=this.rec.phases.filter(l=>l.t<=this.t+1e-6).pop();Dt("sc-phase").textContent=c?c.label:"",e.vario.setRate(0),e.vario.setFlight(i.V,Ve[this.rec.wing].vtrim,"normale")}placePips(t,e,i,n,r){let a=r&&this.view==="dietro"?["lato","alto"]:ls.filter(c=>c!==this.view);a.forEach((c,l)=>{let h=this.pipRigs[l];h.view!==c&&(h.reset(),h.view=c),h.place(c,t,e,i,n,{yaw:0,pitch:0,k:1},this.ctx.terrain)});let o=Dt("sc-pips").children;a.forEach((c,l)=>{o[l].textContent=qf[c]})}renderPips(t,e){if(!this.pip||!this.active)return;let i=[...Dt("sc-pips").children],n=window.innerHeight;t.setScissorTest(!0),i.forEach((r,a)=>{let o=r.getBoundingClientRect();if(o.width<10)return;let c=this.pipCams[a];this.trailsFor(this.pipRigs[a].view),c.aspect=o.width/o.height,c.updateProjectionMatrix(),t.setViewport(o.left,n-o.bottom,o.width,o.height),t.setScissor(o.left,n-o.bottom,o.width,o.height),t.render(e,c)}),t.setScissorTest(!1),t.setViewport(0,0,window.innerWidth,n),this.trailsFor(this.trial&&this.view==="dietro"?"dietro":this.view)}readout(t){let e=t.vz;Dt("sc-read").innerHTML=`<span><b>${Math.round(Math.abs(t.phi)/pt)}\xB0</b> inclinazione</span><span><b>${t.n.toFixed(1)}</b> g</span><span><b class="${e<-4?"dn":e>.3?"up":""}">${(e>0?"+":"")+e.toFixed(1)}</b> m/s</span><span><b>${Math.round(t.V*3.6)}</b> km/h</span><span><b>${Math.round(t.z)}</b> m</span>`+(t.mode&&t.mode!=="normale"?`<span class="mode">${t.mode==="stalloB"?"stallo in B":t.mode}</span>`:"")}exit(t){this.narr.cancel(),this.active=!1,this.playing=!1,this.rec=null,this.trial&&this.stopTrialFlight(),this.showTrails(!1),this.trailUser.line.visible=!1,Dt("school").classList.add("hidden"),Dt("sc-result").classList.add("hidden"),this.fov(!1),this.viewOffset(!1),this.ctx.onExit(t)}backToDemo(){this.trial&&this.stopTrialFlight(),this.ctx.onEnter(),Dt("school").classList.remove("hidden"),this.setVariant(this.variant?this.variant.id:"")}startTrial(){let t=this.lesson;this.narr.cancel(),this.rec=this.base,this.variant=null,[...Dt("sc-vars").children].forEach(n=>n.classList.toggle("on",n.dataset.v==="")),Dt("sc-variant").textContent="prova guidata: segui i comandi fantasma",this.score.set(this.rec,t,!0);let e=Ve[t.wing],i=this.ctx.startTrialFlight(t,e,oa,this.speed);this.trial={frames:[],marks:[],t0:i.t,nextRec:0,sayIdx:0,lastT:0,crav:!1},this.trailUser.clear(),this.trailUser.line.visible=!0,this.trailAll.setFrames(this.rec.frames),this.showTrails(!0),this.trailNow.line.visible=!1,this.ghost&&(this.ctx.scene.remove(this.ghost.root),this.ghost.dispose()),this.ghost=new Js(e,{ghost:!0}),this.ctx.scene.add(this.ghost.root),this.ctx.coach.school={mute:new Set(t.mute||[])},document.querySelectorAll(".cbar .ghost").forEach(n=>n.classList.remove("hidden")),this.cams.main.reset(),this.syncButtons()}viewOffset(t){let e=this.ctx.camera;if(!t){e.view&&e.view.enabled&&e.clearViewOffset();return}let i=window.innerWidth,n=window.innerHeight,r=document.querySelector(".sc-bottom"),a=r?r.getBoundingClientRect().top:n,o=Math.round(Math.max(0,n/2-(50+a)/2));(!e.view||!e.view.enabled||e.view.offsetY!==o||e.view.fullWidth!==i||e.view.fullHeight!==n)&&e.setViewOffset(i,n,0,o,i,n)}fov(t){let e=t?window.innerHeight<560?86:62:this.ctx.userFov();this.fovNow!==e&&(this.fovNow=e,this.ctx.rig.setHFov(e))}trialCamera(t,e,i){if(!this.trial)return!1;this.fov(this.view!=="dietro"),this.viewOffset(!0);let n=this.canopyCenter(e);return this.pip&&this.placePips(n,t.psi,this.rec.frames[0].psi,i,!0),this.view==="dietro"?!1:(this.cams.main.place(this.view,n,t.psi,this.rec.frames[0].psi,i,{yaw:this.ctx.rig.yawOff,pitch:this.ctx.rig.pitchOff,k:this.ctx.rig.dist/24},this.ctx.terrain),!0)}updateTrial(t){let e=this.trial;if(!e)return;let i=t.t-e.t0;i<e.lastT-.01&&(e.frames=e.frames.filter(u=>u.t<=i),e.nextRec=i,this.trailUser.n=Math.min(this.trailUser.n,e.frames.length)),e.lastT=i;let n=!!(t.cravL||t.cravR);for(e.crav&&!n&&e.marks.push({type:"cravatOpen",t:i}),e.crav=n;e.nextRec<=i;){let u=Wl(t,t.input||{});u.t=e.nextRec,e.frames.push(u),e.frames.length%6===0&&this.trailUser.push(t.x,t.y,t.z),e.nextRec+=1/os}let r=la(this.rec,Math.min(i,this.score.dur));this.ghost.update(this.poseFrom(r)),this.ghost.root.visible=i<=this.score.dur;let a=la(this.rec,Math.min(i+.25,this.score.dur)),o=(u,d,p)=>{let f=Dt(u);f.style.setProperty("--v",d.toFixed(3)),f.classList.toggle("hidden",!p)},c=t.input||{};o("g-l",a.bL,!0),o("g-r",a.bR,!0),Dt("g-a").style.bottom=`calc(${(a.bar*100).toFixed(1)}% - 3px)`,Dt("g-l").classList.toggle("ok",Math.abs(c.bL-a.bL)<.12),Dt("g-r").classList.toggle("ok",Math.abs(c.bR-a.bR)<.12),Dt("g-a").classList.toggle("ok",Math.abs((c.bar||0)-a.bar)<.15);let l=[];for(Math.abs(a.ws)>.3&&l.push(`peso ${a.ws>0?"a destra":"a sinistra"}${Math.abs((c.ws||0)-a.ws)<.35?" \u2713":""}`),a.aL>.3&&l.push("A sinistra gi\xF9"+((c.aL||0)>.3?" \u2713":"")),a.aR>.3&&l.push("A destra gi\xF9"+((c.aR||0)>.3?" \u2713":"")),a.bB>.3&&l.push("B gi\xF9"+((c.bB||0)>.5?" \u2713":"")),a.earsOn!==(t.earsOn?1:0)&&l.push(a.earsOn?"orecchie dentro (O)":"orecchie fuori (O)"),Dt("sc-todo").textContent=l.join(" \xB7 ");e.sayIdx<this.rec.says.length&&this.rec.says[e.sayIdx].t<=i;){let u=this.rec.says[e.sayIdx++];u.cue&&this.narr.say(u.cue,!1)}let h=this.rec.phases.filter(u=>u.t<=i+1e-6).pop();Dt("sc-phase").textContent=h?h.label:"",this.score.draw(i,e.frames),this.readout(t),this.trailsFor(this.view),i>this.score.dur+1.5?this.endTrial("end"):t.z<oa.z-900&&this.endTrial("low")}endTrial(t){let e=this.trial;if(!e)return;let i=this.lesson,n=this.ctx.flight(),r={lesson:i.id,wing:n.wing.id,frames:e.frames,events:n.events.slice(),marks:e.marks,phases:[],says:[]},a=Xh(r,i),o=i.goal(a),c=i.keys||["bL","bR"],l=c.map(()=>({e:0,n:0}));for(let f of e.frames){if(f.t>this.score.dur)break;let x=la(this.rec,f.t);c.forEach((g,m)=>{let v=g==="ears"?f.earsOn:f[g]||0,M=g==="ears"?x.earsOn:x[g]||0;Math.max(Math.abs(v),Math.abs(M))<.06||(l[m].e+=Math.min(1,Math.abs(v-M)/(g==="ws"?2:1)),l[m].n++)})}let h=l.filter(f=>f.n>0),u=h.length?Math.round(100*h.reduce((f,x)=>f+(1-Math.min(1,x.e/x.n/.45)),0)/h.length):0,d=o.every(f=>f.ok),p=t==="low"?"Troppo quota persa: prova interrotta.":t==="landed"?"Sei arrivato in acqua.":t==="stop"?"Prova interrotta.":"";Dt("sr-title").textContent=d&&t==="end"?`${i.title}: riuscita`:`${i.title}: da rivedere`,Dt("sr-title").className=d&&t==="end"?"verdict top":"verdict warn",Dt("sr-list-items").innerHTML=(p?`<div class="ko">${p}</div>`:"")+o.map(f=>`<div class="${f.ok?"ok":"ko"}">${f.ok?"\u2713":"\u2717"} ${f.text}</div>`).join("")+`<div class="${u>75?"ok":"ko"}">Aderenza allo spartito: ${u}%</div>`,Dt("sc-result").classList.remove("hidden"),this.ctx.pauseTrial(),this.narr.say(d&&t==="end"?"Bene, manovra riuscita.":o.filter(f=>!f.ok).map(f=>f.text).join(". ")||"Prova interrotta.",!1)}stopTrialFlight(){this.ghost&&(this.ctx.scene.remove(this.ghost.root),this.ghost.dispose(),this.ghost=null),this.ctx.coach.school=null,this.trial=null,this.trailUser.line.visible=!1,Dt("sc-todo").textContent="",document.querySelectorAll(".cbar .ghost").forEach(t=>t.classList.add("hidden")),this.ctx.endTrialFlight(),this.syncButtons()}};var Ry="tappa 3\xBD \xB7 v3.5",Yf={off:0,real:1,severi:1.5},Yh=[1,2,4,8,16,32],Zf={off:0,real:1,forte:1.6},Zh=[80,100,125,150],Kf={alta:{stride:1,tex:"4k",shadow:4096,pr:2},media:{stride:1,tex:"2k",shadow:2048,pr:1.5},bassa:{stride:2,tex:"2k",shadow:2048,pr:1}},Vt=s=>document.getElementById(s);function $l(s,t){Vt("lbarfill").style.width=Math.round(s*100)+"%",t&&(Vt("lmsg").textContent=t)}function Cy(){try{let t=document.createElement("canvas").getContext("webgl2"),e=!!(t&&t.getExtension("EXT_clip_control")),i=t&&t.getExtension("WEBGL_lose_context");return i&&i.loseContext(),e}catch{return!1}}function Ly(s){return new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=e,i.src=s})}function Py(s){let t=null;try{t=JSON.parse(localStorage.getItem("termiche.day")||"null")}catch{}return new Ml({...$s,tsea:Ys(s),...t||{}})}async function Iy(){let s=window.matchMedia("(pointer: coarse)").matches,t=localStorage.getItem("termiche.q");Kf[t]||(t=s?"media":"alta");let e=Kf[t];document.body.classList.toggle("touch",s),Vt("version").textContent=Ry;let i=Vt("view"),n=Cy(),r=new cl({canvas:i,antialias:!0,powerPreference:"high-performance",reversedDepthBuffer:n,logarithmicDepthBuffer:!n});r.setPixelRatio(Math.min(window.devicePixelRatio||1,e.pr)),r.setSize(window.innerWidth,window.innerHeight),r.toneMapping=kr,r.toneMappingExposure=.62,r.shadowMap.enabled=!0,r.shadowMap.type=Jn,r.shadowMap.autoUpdate=!1;let a=new Yn,o=new Be(62,window.innerWidth/window.innerHeight,.3,26e4),c="data/",l=0,h=()=>$l(Math.min(.9,++l/8));$l(.02,"Carico il modello del terreno\u2026");let[u,d,p]=await Promise.all([rf(c,h),fetch(c+"sites.json").then(D=>D.json()),fetch(c+"features.json").then(D=>D.json())]);h(),$l(l/8,"Carico le texture\u2026");let f=u.meta,[x,g,m]=await Promise.all([Sh(c+(e.tex==="4k"?f.near.tex4k:f.near.tex2k),r),Sh(c+f.far.tex,r),Ly(c+f.near.map)]);h(),h(),$l(.92,"Costruisco la scena e la giornata\u2026"),await new Promise(D=>setTimeout(D,20));let v={uDetail:{value:af(r)},uDryness:{value:0},uSnowLine:{value:1800},uWake:{value:null},uWakeBox:{value:new xe(0,0,1,0)}},M=new pl(r,d.origin),_=lf(u,x,v,e.stride,96,M);a.add(_.group);let b=cf(u,g,v,M);a.add(b.mesh);let w=gf(r,u,hf(u));a.add(w.mesh);let y=u.near,T=new U((y.x0+y.x1)/2,0,-(y.y0+y.y1)/2),L=new vl(r,a,{lat:d.origin.lat,lon:d.origin.lon,center:T,shadowRadius:Math.hypot(y.x1-y.x0,y.y1-y.y0)/2+200,shadowSize:e.shadow}),R=new yl(u,p);a.add(R.group);let N=new Ol(a),F=d.landings[0],k=[new sa(F.x+30,F.y+18,u),...d.takeoffs.map(D=>new sa(D.x-14,D.y+12,u))];k.forEach(D=>a.add(D.group)),a.add(Lf(F.x,F.y,u));let C=new kl(Vt("labels"),(p.places||[]).filter(D=>y.inside(D.x,D.y,100)),u),z=null,V=null,G=null,Z=D=>{G!==D.id&&(z&&(a.remove(z.root),z.dispose(),a.remove(V.mesh)),z=new Js(D),V=new Rl(D),a.add(z.root,V.mesh),G=D.id)},H=new Cl(o,i,u),q=new Pl,et=new Il,lt=new Nl,It=new Fl,W=new Ul(m,u,d,p),P={mode:"menu",paused:!1,date:"",minutes:750,t:0,sunTimer:0,warnTimer:0,shadowTimer:0,fps:60,panelPaused:!1,speed:1},vt=new Tl(u),Tt=null,ct=null,tt=null,St=null,At=null,kt=null,Jt=D=>J=>{let st=rs(ss(D,J),d.origin.lat,d.origin.lon),j=st.elevation*pt,ht=st.azimuth*pt;return{sun:[Math.sin(ht)*Math.cos(j),Math.cos(ht)*Math.cos(j),Math.sin(j)],elev:st.elevation}},zt=()=>{let D=ss(P.date,P.minutes);L.setTime(D);let J=Xs(P.date),st=mf(J);v.uDryness.value=st.dryness,v.uSnowLine.value=st.snowLine;let j=(60+22*Math.cos(2*Math.PI*(J-20)/365))*1e3*(1.15-.03*Math.max(0,Tt.tdAt(P.minutes)-8));L.setVisibility(Math.max(15e3,j)),L.setVeil(Tt.veilAt(P.minutes),P.t)&&L.setTime(D);let ht=L.sunDir;ct.setTime(P.minutes,[ht.x,-ht.z,ht.y],L.elevation,J,st.dryness)},Te=()=>{let D=Tt.diag(P.minutes,L.elevation),J=Tt.breeze(P.minutes,Xs(P.date)),st=bl(D,Tt,J.k*J.max*3.6),j=D.cu?`base ${Math.round(D.lcl)} m`:D.zi>150?`plafond ${Math.round(D.zi)} m`:"nessun plafond";St.setDaySummary(`<b>${st.verdict}</b> alle ${Vi(P.minutes)}: ${D.sky}, ${j}, ${st.term}.`)},de=()=>{zt(),ct.prewarm(P.minutes,Jt(P.date),35),zt(),r.shadowMap.needsUpdate=!0,Te()},Xe=()=>`sole ${L.elevation.toFixed(0)}\xB0 ${Hi(L.azimuth)}`,ye=D=>{let J=St.cfg;if(D==="time"){let st=P.date!==J.date;P.date=J.date,P.minutes=J.minutes,st&&Tt.set({tsea:Ys(Xs(J.date))}),zt(),clearTimeout(P.prewarmT),P.prewarmT=setTimeout(de,350)}D==="wing"&&Z(Ve[J.wing]),D==="takeoff"&&H.snap(),D==="terrain"&&De(),D==="turb"&&(ct.turbScale=Zf[J.turb]??1),D==="incidents"&&(tt.incidents=Yf[J.incidents]??1),D==="coach"&&S.setMode(J.coach),D==="fov"&&H.setHFov(J.fov)},fe={sat:"",bld:""},se=()=>St&&St.setWorldNote([fe.sat,fe.bld].filter(Boolean).join("<br>")),De=()=>{if(!(St.cfg.terrain==="sat")){M.mix.value=0,Vt("satcredit").classList.add("hidden"),fe.sat="Terreno disegnato dai dati di copertura del suolo.",se();return}if(M.status==="ready"){M.mix.value=1,Vt("satcredit").classList.remove("hidden"),fe.sat="Immagini satellitari attive.",se();return}M.status!=="loading"&&(fe.sat="Scarico le immagini satellitari\u2026",se(),M.load(u,t,(J,st)=>{fe.sat=`Scarico le immagini satellitari\u2026 ${Math.round(J/st*100)}%`,se()}).then(J=>{J&&St.cfg.terrain==="sat"?(M.mix.value=1,Vt("satcredit").classList.remove("hidden"),fe.sat="Immagini satellitari attive"+(M.failed?` (${M.failed} riquadri mancanti)`:"")+".",r.shadowMap.needsUpdate=!0):J||(M.status="idle",fe.sat="Immagini satellitari non raggiungibili ora: uso il terreno disegnato."),se()}))},ei=()=>{fe.bld="Scarico gli edifici di OpenStreetMap\u2026",se(),kf(d.origin).then(({list:D,from:J})=>{if(!D.length){fe.bld="Edifici non disponibili ora: paesi come rugosit\xE0 media.",se();return}vt.setBuildings(D);let st=zf(D,u,M);a.add(st),r.shadowMap.needsUpdate=!0,fe.bld=`${D.length.toLocaleString("it-IT")} edifici 3D con le loro scie`+(J==="cache"?" (copia locale).":"."),se()}).catch(()=>{fe.bld="Edifici non disponibili ora.",se()})},ii=D=>{localStorage.setItem("termiche.q",D),St.save(),location.reload()},B=(D,J)=>{P.speed=D,lt.setSpeed(D),J||lt.toast(D===1?"velocit\xE0 normale":`tempo \xD7${D}`,"info",900)},Ne=D=>{if(P.mode!=="flight"||P.trial)return;let J=Math.max(0,Math.min(Yh.length-1,Yh.indexOf(P.speed)+D));if(D>0&&tt.agl<60){lt.toast("Sotto 60 m dal suolo il tempo resta normale","warn",1400);return}B(Yh[J])},re=()=>{if(P.mode!=="flight"&&P.mode!=="landed")return;let D=tt.t;tt.rewind(10)&&(P.minutes-=(D-tt.t)/60,P.mode==="landed"&&(P.mode="flight",aa(),q.enabled=!0,et.setPaused(!1)),P.paused&&pe(!1),B(1,!0),It.reset(),S.reset(),H.snap(),lt.toast("\u27F2 indietro di "+Math.round(D-tt.t)+" s","info",1200))},ae=D=>{kt&&kt.active&&kt.exit(!0),P.trial=null,P.trialDone=!1,tt.atmo=ct,et.start(),B(1,!0),P.date=D.date,P.minutes=D.minutes,de();let J=Ve[D.wing];if(Z(J),tt.reset(J,St.takeoff,St.heading),tt.incidents=Yf[St.cfg.incidents]??1,tt.seed=Date.now()%2147483646+1,S.reset(),S.setMode(St.cfg.coach),document.querySelectorAll(".cbar .stallz").forEach(st=>{st.style.top=Math.round(J.dyn.bStall*100)+"%"}),It.reset(),H.mode="dietro",H.yawOff=0,H.pitchOff=0,H.snap(),St.show(!1),aa(),ra(!1),W.toggleFull(!1),lt.show(!0),It.show(!0),Vt("help").classList.add("hidden"),W.toggleMini(!0),Vt("touch").classList.toggle("hidden",!s),P.mode="flight",P.paused=!1,P.t=0,et.setPaused(!1),q.enabled=!0,s){let st=document.documentElement;st.requestFullscreen&&!document.fullscreenElement&&st.requestFullscreen().catch(()=>{}),screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})}lt.toast(`${St.takeoff.name} \xB7 ${J.label} \xB7 decollo verso ${Hi(St.heading)}`,"info",3e3)},mt=()=>{if(kt&&kt.active){kt.exit();return}P.mode="menu",P.paused=!1,P.trial=null,P.trialDone=!1,tt.atmo=ct,S.reset(),aa(),ra(!1),W.toggleFull(!1),lt.show(!1),It.show(!1),W.toggleMini(!1),Vt("touch").classList.add("hidden"),et.setPaused(!0),St.show(!0),H.snap(),P.date=St.cfg.date,P.minutes=St.cfg.minutes,zt(),Te()},pe=D=>{P.mode==="flight"&&(P.paused=D,ra(D),et.setPaused(D))},Nt=()=>{P.mode==="flight"&&!P.paused&&(P.paused=!0,P.panelPaused=!0,et.setPaused(!0)),At.open()};q.on("camera",()=>{P.mode==="flight"&&lt.toast(Ll[H.cycle()],"info",1200)}),q.on("map",()=>{P.mode!=="menu"&&P.mode!=="school"&&!P.trial&&W.toggleFull()}),q.on("minimap",()=>{P.mode!=="menu"&&W.toggleMini()}),q.on("pause",()=>{if(At.isOpen()){At.close();return}if(W.fullOn){W.toggleFull(!1);return}P.trialDone||P.mode==="flight"&&pe(!P.paused)}),q.on("day",()=>{P.mode==="school"||P.trial||(At.isOpen()?At.close():Nt())}),q.on("restart",()=>{P.trial?kt.startTrial():P.mode!=="menu"&&P.mode!=="school"&&ae(St.cfg)}),q.on("sound",()=>{et.setEnabled(!et.enabled),lt.toast(et.enabled?"vario sonoro acceso":"vario sonoro spento","info",1200)}),q.on("labels",()=>lt.toast(C.toggle()?"nomi dei paesi visibili":"nomi dei paesi nascosti","info",1200));let Pt=D=>{P.minutes=Math.min(1439,Math.max(0,P.minutes+D)),P.mode==="menu"&&(St.cfg.minutes=P.minutes,St.refreshTime(!1)),zt(),ct.prewarm(P.minutes,Jt(P.date),12),zt(),Te(),lt.toast("ora "+Vi(P.minutes),"info",1e3)};q.on("timeFwd",()=>Pt(15)),q.on("timeBack",()=>Pt(-15)),q.bindBar(Vt("c-left"),"bL","down"),q.bindBar(Vt("c-right"),"bR","down"),q.bindBar(Vt("c-acc"),"bar","up"),q.on("rewind",re),q.on("faster",()=>Ne(1)),q.on("slower",()=>Ne(-1)),q.on("speed1",()=>{P.mode==="flight"&&!P.trial&&B(1)}),q.on("lookReset",()=>H.resetLook()),q.on("fov",()=>{let D=(Zh.indexOf(St.cfg.fov)+1)%Zh.length;St.cfg.fov=Zh[D<0?1:D],H.setHFov(St.cfg.fov),St.save(),Vt("m-fov").value=St.cfg.fov,Vt("m-fovlbl").textContent=St.cfg.fov+"\xB0",lt.toast("campo visivo "+St.cfg.fov+"\xB0","info",1e3)}),q.on("help",()=>Vt("help").classList.toggle("hidden")),Vt("help-close").onclick=()=>Vt("help").classList.add("hidden"),q.on("wakes",()=>{let D=A.toggle();lt.toast(D?"zone turbolente a 8 m dal suolo: gialle moderate, rosse forti":"zone turbolente nascoste","info",2200)}),Vt("h-rew").onclick=re,Vt("t-rew").onclick=re,Vt("d-rew").onclick=re,Vt("h-slow").onclick=()=>Ne(-1),Vt("h-fast").onclick=()=>Ne(1),Vt("h-speed").onclick=()=>{P.mode==="flight"&&B(1)},Vt("t-pause").onclick=()=>pe(!P.paused),Vt("t-cam").onclick=()=>lt.toast(Ll[H.cycle()],"info",1200),Vt("t-map").onclick=()=>W.toggleFull(),Vt("h-day").onclick=()=>Nt(),Vt("m-day").onclick=()=>Nt(),Vt("map-full").onclick=()=>W.toggleFull(!1),Vt("p-resume").onclick=()=>pe(!1),Vt("p-restart").onclick=()=>P.trial?kt.startTrial():ae(St.cfg),Vt("p-menu").onclick=mt,Vt("d-map").onclick=()=>W.toggleFull(!0),St=new Hl(d,d.origin,t,ye,ae,ii),P.date=St.cfg.date,P.minutes=St.cfg.minutes,Tt=Py(Xs(P.date)),ct=new Al(u,Tt),ct.obstacles=vt,ct.turbScale=Zf[St.cfg.turb]??1,tt=new Ks(u,ct,d,R),tt.obstacles=vt;let A=new El(ct,v);H.setHFov(St.cfg.fov);let S=new Gl(Vt("coach"));S.attach(tt),tt.on("collapse",()=>et.flap()),tt.on("frontal",()=>et.flap());let X=0;q.on("ears",()=>{P.mode==="flight"&&tt.toggleEars()}),q.on("reserve",()=>{if(P.mode!=="flight"||tt.reserve)return;let D=performance.now();D-X<2e3?tt.throwReserve():(X=D,lt.toast("Premi di nuovo J per lanciare l'emergenza","warn",1200))}),Vt("t-ears").onclick=()=>{P.mode==="flight"&&tt.toggleEars()},Vt("t-res").onclick=()=>q.fire("reserve"),tt.on("landed",D=>{if(P.trial){kt.endTrial("landed");return}P.mode="landed",S.hide(),et.setPaused(!0),q.enabled=!1,lt.toast(D.verdict,D.grade==="top"?"good":D.grade==="ok"?"info":D.grade==="warn"?"warn":"bad",3500),setTimeout(()=>{P.mode==="landed"&&Df(tt,u,St.cfg,()=>ae(St.cfg),mt)},1800)});let ut=D=>{lt.show(D),It.show(D),W.toggleMini(D)};kt=new ql({scene:a,camera:o,renderer:r,rig:H,terrain:u,sites:d,sky:L,coach:S,vario:et,input:q,isTouch:s,glider:()=>z,shadow:()=>V,flight:()=>tt,ensureWing:D=>Z(D),userFov:()=>St.cfg.fov,onOpenList:()=>{St.show(!1)},onCloseList:()=>{St.show(!0)},onEnter:()=>{P.mode="school",P.paused=!1,P.trial=null,P.trialDone=!1,St.show(!1),aa(),ra(!1),W.toggleFull(!1),ut(!1),Vt("touch").classList.add("hidden"),Vt("labels").classList.add("hidden"),q.enabled=!1,et.start(),et.setPaused(!1),B(1,!0),S.reset(),S.hide()},onExit:()=>{P.trial=null,P.trialDone=!1,tt.atmo=ct,Vt("labels").classList.remove("hidden"),Z(Ve[St.cfg.wing]),mt()},startTrialFlight:(D,J,st,j)=>(Z(J),tt.atmo=Wh,tt.reset(J,{x:st.x,y:st.y,h:st.z},st.heading),tt.x=st.x,tt.y=st.y,tt.z=st.z,tt.incidents=1,tt.seed=4242,P.trial=D,P.trialDone=!1,P.mode="flight",P.paused=!1,B(j,!0),S.reset(),S.setMode(St.cfg.coach),document.querySelectorAll(".cbar .stallz").forEach(ht=>{ht.style.top=Math.round(J.dyn.bStall*100)+"%"}),It.reset(),H.mode="dietro",H.yawOff=0,H.pitchOff=0,H.dist=24,H.snap(),lt.show(!1),lt.ctrls.classList.remove("hidden"),Vt("touch").classList.toggle("hidden",!s),q.enabled=!0,et.setPaused(!1),tt),endTrialFlight:()=>{P.trial=null,P.trialDone=!1,tt.atmo=ct,B(1,!0),q.enabled=!1,lt.ctrls.classList.add("hidden"),Vt("touch").classList.add("hidden"),P.mode="school",P.paused=!1,S.hide()},pauseTrial:()=>{P.trialDone=!0,P.paused=!0,et.setPaused(!0),q.enabled=!1},setTrialSpeed:D=>{P.speed=D}}),Vt("m-school").onclick=()=>{et.start(),kt.openList()},At=new Bl(Tt,{sites:d,minutes:()=>P.minutes,doy:()=>Xs(P.date),sunElev:D=>Jt(P.date)(D).elev,onApply:()=>{ct.refreshDiag(),zt()},onClose:D=>{try{localStorage.setItem("termiche.day",JSON.stringify(Tt.p))}catch{}D&&de(),Te(),P.panelPaused&&(P.panelPaused=!1,P.paused=!1,et.setPaused(!1))}}),Z(Ve[St.cfg.wing]),de(),window.addEventListener("resize",()=>{r.setSize(window.innerWidth,window.innerHeight),o.aspect=window.innerWidth/window.innerHeight,H.setHFov(H.hfov)}),De(),ei(),r.shadowMap.needsUpdate=!0;let rt=0,dt=performance.now(),xt=0,Q=0,it=0,ft=0,I={u:0,v:0},nt=D=>{let J=Math.max(0,Math.min(.1,(D-dt)/1e3));dt=D,it+=J,ft++,it>1&&(P.fps=ft/it,it=0,ft=0);let st=q.update(J),j=!(P.mode==="flight"&&P.paused)&&!At.isOpen();j&&(P.t+=J),P.speed>1&&(P.mode!=="flight"||tt.agl<60)&&(B(1,P.mode!=="flight"),P.mode==="flight"&&lt.toast("Vicino al suolo: velocit\xE0 normale","warn",1500));let ht=J*(P.mode==="flight"?P.speed:1);if(j&&(ct.update(ht),P.shadowTimer-=J,P.shadowTimer<=0&&(P.shadowTimer=1,r.shadowMap.needsUpdate=!0)),P.mode==="flight"&&j&&(P.trial&&P.trial.trialInput&&Object.assign(st,P.trial.trialInput),tt.step(ht,st),P.trial&&kt.updateTrial(tt),P.minutes+=ht/60,P.sunTimer+=ht,P.sunTimer>10&&(P.sunTimer=0,zt()),P.warnTimer-=J,P.warnTimer<0&&tt.state==="flying"&&!P.trial&&(P.warnTimer=.5,R.nearestDistance(tt.x,tt.y,tt.z+4)<70?(lt.toast("Attenzione: cavi elettrici vicini!","bad",1400),P.warnTimer=2.5):tt.inCloud>.3?(lt.toast("Sei dentro la nube: esci subito","bad",1500),P.warnTimer=2.5):tt.air.suck>.5&&ct.diag.cu&&tt.z>ct.diag.lcl-250?(lt.toast("Risucchio sotto la base: allontanati dalla nube","warn",1500),P.warnTimer=4):tt.air.turb>1.1&&tt.agl<70&&tt.air.wakeKind?(lt.toast(tt.air.wakeKind===2?"Scia turbolenta sottovento agli edifici: vela in pressione, niente virate strette":"Aria turbolenta sottovento agli alberi: tieni la vela","warn",1800),P.warnTimer=5):(tt.air.rotor||0)>.9&&(lt.toast("Rotore di sottovento: allontanati dalla cresta","warn",1800),P.warnTimer=6))),P.mode==="menu"){let Mt=St.takeoff;if(H.preview({x:Mt.x,y:Mt.y,z:Mt.h},P.t,J),z){z.setPov(!1),z.root.visible=!0;let Ut=St.heading*pt,gt={x:Mt.x+Math.sin(Ut)*60,y:Mt.y+Math.cos(Ut)*60,z:Mt.h+25,psi:Ut,phi:.25*Math.sin(P.t*.4),pitch:0,input:{bL:0,bR:0,bar:0}};z.update(gt),V.update(gt,u,L.sunDir)}}else P.mode==="school"?kt.updateDemo(J):(z.update(tt),V.update(tt,u,L.sunDir),P.mode==="landed"?H.orbitLanded(tt,P.t,J,z):(H.applyLook(q.look,J),kt.trialCamera(tt,z,J)||H.follow(tt,z,J)));P.mode==="flight"&&lt.controls(tt.input||st),A.update(P.mode==="menu"||P.mode==="school"?St.takeoff.x:tt.x,P.mode==="menu"||P.mode==="school"?St.takeoff.y:tt.y),L.update(J,o),w.uniforms.uTime.value+=J,N.update(ct.field.clouds,o,L,a);let Et=o.position,at=ct.cloudDensity(Et.x,-Et.z,Et.y);Vt("cloudfog").style.opacity=P.mode==="school"||P.trial?"0":String(Math.min(.97,at*1.2));for(let Mt of k)Mt.update(J,ct.surfaceWind(Mt.x,Mt.y));if(C.update(o,window.innerWidth,window.innerHeight),P.mode==="flight"||P.mode==="landed"){if(xt-=J,Q-=J,xt<=0&&tt.state!=="idle"){xt=.1,lt.update(tt,tt.navInfo(),P.minutes,Xe(),`${Ll[H.mode]} \xB7 ${Math.round(P.fps)} fps`),ct.windAt(tt.x,tt.y,tt.z,I),It.update(tt,I,ct.surfaceWind(F.x,F.y),ct.diag,tt.navInfo(),tt.t),et.setRate(tt.state==="flying"?tt.vario:0),et.setFlight(tt.state==="flying"?tt.V:0,tt.wing.vtrim,tt.mode),rt-=.1,rt<=0&&(rt=.25,S.update(tt,tt.air));let Mt=Vt("h-wing"),Ut=tt.mode,gt={prestallo:["vela lenta","warn"],orecchie:["orecchie","info"],spirale:[`spirale ${tt.n.toFixed(1)} g`,"bad"],chiusura:[`chiusura ${tt.kL>tt.kR?"sx":"dx"} ${Math.round(Math.max(tt.kL,tt.kR)*100)}%`,"bad"],cravatta:[`cravatta ${tt.cravL?"sx":"dx"}`,"bad"],frontale:["frontale","bad"],stallo:["stallo","bad"],paracadutale:["stallo paracadutale","bad"],vite:[`vite ${tt.spin<0?"sx":"dx"}`,"bad"],emergenza:[tt.reserve===2?"emergenza aperta":"emergenza\u2026","bad"]}[Ut];gt?(Mt.textContent=gt[0],Mt.className="wingchip on "+gt[1]):tt.n>1.6?(Mt.textContent=tt.n.toFixed(1)+" g",Mt.className="wingchip on warn"):Mt.className="wingchip"}if(Q<=0&&!P.trial){Q=.25,ct.windAt(tt.x,tt.y,tt.z,I);let Mt=Math.hypot(I.u,I.v)*3.6,Ut={from:(Math.atan2(-I.u,-I.v)/pt+360)%360,kmh:Mt};W.drawMini(tt,Ut,ct.field.clouds),W.drawFull(tt,Ut,ct.field.clouds)}}r.render(a,o),(P.mode==="school"||P.trial)&&kt.renderPips(r,a),requestAnimationFrame(nt)};Vt("loading").classList.add("hidden"),St.show(!0),requestAnimationFrame(nt),"serviceWorker"in navigator&&location.protocol==="https:"&&location.hostname.endsWith("github.io")&&navigator.serviceWorker.register("sw.js").catch(()=>{}),window.__sim={renderer:r,scene:a,camera:o,terrain:u,sky:L,rig:H,st:P,menu:St,startFlight:ae,applyTime:zt,input:q,prewarm:de,sat:M,obstacles:vt,wakes:A,rewind:re,setSpeed:B,school:kt,get flight(){return tt},get atmo(){return ct},get day(){return Tt},get dayPanel(){return At}}}Iy().catch(s=>{console.error(s),Vt("lmsg").textContent="Errore: "+s.message});
