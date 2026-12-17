var $u=0,Bc=1,Yu=2;var ts=1,Zu=2,Hs=3,Nn=0,Qe=1,li=2,es=0,Gs=1,zc=2,Hc=3,Gc=4,Ku=5;var is=100,Ju=101,ju=102,Qu=103,td=104,ed=200,id=201,nd=202,sd=203,Vc=204,Wc=205,rd=206,ad=207,od=208,ld=209,cd=210,hd=211,ud=212,dd=213,fd=214,Za=0,Ka=1,Ja=2,Ls=3,ja=4,Qa=5,to=6,eo=7,Xc=0,pd=1,md=2,tn=0,qc=1,$c=2,Yc=3,Zr=4,Zc=5,Kc=6,Jc=7;var jc=300,ns=301,Vs=302,Ro=303,Co=304,Rn=1e3,di=1001,io=1002,$e=1003,gd=1004;var Kr=1005;var ge=1006,Lo=1007;var Ye=1008;var Ue=1009,Qc=1010,th=1011,Ws=1012,Po=1013,Gi=1014,Ri=1015,Vi=1016,Io=1017,Do=1018,ss=1020,eh=35902,ih=35899,nh=1021,sh=1022,Be=1023,un=1026,vn=1027,Fn=1028,No=1029,Un=1030,Fo=1031;var Uo=1033,Jr=33776,jr=33777,Qr=33778,ta=33779,Oo=35840,ko=35841,Bo=35842,zo=35843,Ho=36196,Go=37492,Vo=37496,Wo=37488,Xo=37489,ea=37490,qo=37491,$o=37808,Yo=37809,Zo=37810,Ko=37811,Jo=37812,jo=37813,Qo=37814,tl=37815,el=37816,il=37817,nl=37818,sl=37819,rl=37820,al=37821,ol=36492,ll=36494,cl=36495,hl=36283,ul=36284,ia=36285,dl=36286;var _r=2300,no=2301,qa=2302,Cc=2303,Lc=2400,Pc=2401,Ic=2402;var vd=3200;var fl=0,xd=1,xn="",Ke="srgb",Mr="srgb-linear",br="linear",ue="srgb";var $a=7680;var yd=519,_d=512,Md=513,bd=514,rh=515,Sd=516,wd=517,ah=518,oh=519,Td=35044,pl=35048;var lh="300 es",Ei=2e3,Ps=2001;function xp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function yp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Is(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ed(){let s=Is("canvas");return s.style.display="block",s}var pu={},Ds=null;function ch(...s){let t="THREE."+s.shift();Ds?Ds("log",t,...s):console.log(t,...s)}function Ad(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Bt(...s){s=Ad(s);let t="THREE."+s.shift();if(Ds)Ds("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Wt(...s){s=Ad(s);let t="THREE."+s.shift();if(Ds)Ds("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function yr(...s){let t=s.join(" ");t in pu||(pu[t]=!0,Bt(...s))}function Rd(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Cd={[Za]:Za,[Ja]:to,[ja]:ja,[Ls]:Qa,[Ka]:Ka,[to]:Ja,[eo]:eo,[Qa]:Ls},Ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ac=Math.PI/180,so=180/Math.PI;function na(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(si[s&255]+si[s>>8&255]+si[s>>16&255]+si[s>>24&255]+"-"+si[t&255]+si[t>>8&255]+"-"+si[t>>16&15|64]+si[t>>24&255]+"-"+si[e&63|128]+si[e>>8&255]+"-"+si[e>>16&255]+si[e>>24&255]+si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]).toLowerCase()}function ne(s,t,e){return Math.max(t,Math.min(e,s))}function _p(s,t){return(s%t+t)%t}function oc(s,t,e){return(1-e)*s+e*t}function Ld(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function hh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mp(s,t){if(t.constructor===Float32Array)return s;let e=hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function bp(s,t){if(t.constructor===Float32Array)return s;let e=hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var mh=class mh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mh.prototype.isVector2=!0;var Yt=mh,mi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||c!==d||l!==f||h!==p){let g=c*d+l*f+h*p+u*v;g<0&&(d=-d,f=-f,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let x=Math.acos(g),_=Math.sin(x);m=Math.sin(m*x)/_,o=Math.sin(o*x)/_,c=c*m+d*o,l=l*m+f*o,h=h*m+p*o,u=u*m+v*o}else{c=c*m+d*o,l=l*m+f*o,h=h*m+p*o,u=u*m+v*o;let x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-o*f,t[e+2]=l*p+h*f+o*d-c*u,t[e+3]=h*p-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),u=o(r/2),d=c(i/2),f=c(n/2),p=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+n*l-r*c,this._y=n*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gh=class gh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=n+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=n*c-r*o,this.y=r*a-i*c,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return lc.copy(this).projectOnVector(t),this.sub(lc)}reflect(t){return this.sub(lc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gh.prototype.isVector3=!0;var U=gh,lc=new U,mu=new mi,vh=class vh{constructor(t,e,i,n,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l)}set(t,e,i,n,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],v=n[0],g=n[3],m=n[6],x=n[1],_=n[4],M=n[7],b=n[2],T=n[5],y=n[8];return r[0]=a*v+o*x+c*b,r[3]=a*g+o*_+c*T,r[6]=a*m+o*M+c*y,r[1]=l*v+h*x+u*b,r[4]=l*g+h*_+u*T,r[7]=l*m+h*M+u*y,r[2]=d*v+f*x+p*b,r[5]=d*g+f*_+p*T,r[8]=d*m+f*M+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+n*r*l-n*a*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,p=e*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(n*l-h*i)*v,t[2]=(o*i-n*a)*v,t[3]=d*v,t[4]=(h*e-n*c)*v,t[5]=(n*r-o*e)*v,t[6]=f*v,t[7]=(i*c-l*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-n*l,n*c,-n*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cc.makeScale(t,e)),this}rotate(t){return yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cc.makeRotation(-t)),this}translate(t,e){return yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};vh.prototype.isMatrix3=!0;var Xt=vh,cc=new Xt,gu=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vu=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sp(){let s={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(n.r=hn(n.r),n.g=hn(n.g),n.b=hn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(n.r=Cs(n.r),n.g=Cs(n.g),n.b=Cs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===xn?br:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Mr]:{primaries:t,whitePoint:i,transfer:br,toXYZ:gu,fromXYZ:vu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:gu,fromXYZ:vu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),s}var ee=Sp();function hn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Cs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ps,ro=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ps===void 0&&(ps=Is("canvas")),ps.width=t.width,ps.height=t.height;let n=ps.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ps}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Is("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=hn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(hn(e[i]/255)*255):e[i]=hn(e[i]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wp=0,Ns=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=na(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(hc(n[a].image)):r.push(hc(n[a]))}else r=hc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function hc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ro.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var Tp=0,uc=new U,ai=class s extends Ki{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=di,n=di,r=ge,a=Ye,o=Be,c=Ue,l=s.DEFAULT_ANISOTROPY,h=xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=na(),this.name="",this.source=new Ns(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uc).x}get height(){return this.source.getSize(uc).y}get depth(){return this.source.getSize(uc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rn:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rn:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=jc;ai.DEFAULT_ANISOTROPY=1;var xh=class xh{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,M=(f+1)/2,b=(m+1)/2,T=(h+d)/4,y=(u+v)/4,S=(p+g)/4;return _>M&&_>b?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=T/i,r=y/i):M>b?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=T/n,r=S/n):b<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(b),i=y/r,n=S/r),this.set(i,n,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xh.prototype.isVector4=!0;var ve=xh,ao=class extends Ki{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new ai({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ns(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends ao{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Sr=class extends ai{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=$e,this.minFilter=$e,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oo=class extends ai{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=$e,this.minFilter=$e,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ao=class Ao{constructor(t,e,i,n,r,a,o,c,l,h,u,d,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l,h,u,d,f,p,v,g)}set(t,e,i,n,r,a,o,c,l,h,u,d,f,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ao().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/ms.setFromMatrixColumn(t,0).length(),r=1/ms.setFromMatrixColumn(t,1).length(),a=1/ms.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,v=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-v*l,e[9]=-o*c,e[2]=v-d*l,e[6]=p+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,p=l*h,v=l*u;e[0]=d+v*o,e[4]=p*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=v+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,p=l*h,v=l*u;e[0]=d-v*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,v=o*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=f*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,p=o*c,v=o*l;e[0]=c*h,e[4]=v-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*c,f=a*l,p=o*c,v=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ep,t,Ap)}lookAt(t,e,i){let n=this.elements;return yi.subVectors(t,e),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),bn.crossVectors(i,yi),bn.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),bn.crossVectors(i,yi)),bn.normalize(),Ma.crossVectors(yi,bn),n[0]=bn.x,n[4]=Ma.x,n[8]=yi.x,n[1]=bn.y,n[5]=Ma.y,n[9]=yi.y,n[2]=bn.z,n[6]=Ma.z,n[10]=yi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],v=i[6],g=i[10],m=i[14],x=i[3],_=i[7],M=i[11],b=i[15],T=n[0],y=n[4],S=n[8],C=n[12],A=n[1],P=n[5],D=n[9],k=n[13],L=n[2],z=n[6],G=n[10],V=n[14],J=n[3],H=n[7],q=n[11],tt=n[15];return r[0]=a*T+o*A+c*L+l*J,r[4]=a*y+o*P+c*z+l*H,r[8]=a*S+o*D+c*G+l*q,r[12]=a*C+o*k+c*V+l*tt,r[1]=h*T+u*A+d*L+f*J,r[5]=h*y+u*P+d*z+f*H,r[9]=h*S+u*D+d*G+f*q,r[13]=h*C+u*k+d*V+f*tt,r[2]=p*T+v*A+g*L+m*J,r[6]=p*y+v*P+g*z+m*H,r[10]=p*S+v*D+g*G+m*q,r[14]=p*C+v*k+g*V+m*tt,r[3]=x*T+_*A+M*L+b*J,r[7]=x*y+_*P+M*z+b*H,r[11]=x*S+_*D+M*G+b*q,r[15]=x*C+_*k+M*V+b*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15],x=c*f-l*d,_=o*f-l*u,M=o*d-c*u,b=a*f-l*h,T=a*d-c*h,y=a*u-o*h;return e*(v*x-g*_+m*M)-i*(p*x-g*b+m*T)+n*(p*_-v*b+m*y)-r*(p*M-v*T+g*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+n*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],x=e*o-i*a,_=e*c-n*a,M=e*l-r*a,b=i*c-n*o,T=i*l-r*o,y=n*l-r*c,S=h*v-u*p,C=h*g-d*p,A=h*m-f*p,P=u*g-d*v,D=u*m-f*v,k=d*m-f*g,L=x*k-_*D+M*P+b*A-T*C+y*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/L;return t[0]=(o*k-c*D+l*P)*z,t[1]=(n*D-i*k-r*P)*z,t[2]=(v*y-g*T+m*b)*z,t[3]=(d*T-u*y-f*b)*z,t[4]=(c*A-a*k-l*C)*z,t[5]=(e*k-n*A+r*C)*z,t[6]=(g*M-p*y-m*_)*z,t[7]=(h*y-d*M+f*_)*z,t[8]=(a*D-o*A+l*S)*z,t[9]=(i*A-e*D-r*S)*z,t[10]=(p*T-v*M+m*x)*z,t[11]=(u*M-h*T-f*x)*z,t[12]=(o*C-a*P-c*S)*z,t[13]=(e*P-i*C+n*S)*z,t[14]=(v*_-p*b-g*x)*z,t[15]=(h*b-u*_+d*x)*z,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,p=r*u,v=a*h,g=a*u,m=o*u,x=c*l,_=c*h,M=c*u,b=i.x,T=i.y,y=i.z;return n[0]=(1-(v+m))*b,n[1]=(f+M)*b,n[2]=(p-_)*b,n[3]=0,n[4]=(f-M)*T,n[5]=(1-(d+m))*T,n[6]=(g+x)*T,n[7]=0,n[8]=(p+_)*y,n[9]=(g-x)*y,n[10]=(1-(d+v))*y,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ms.set(n[0],n[1],n[2]).length(),o=ms.set(n[4],n[5],n[6]).length(),c=ms.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Ui.copy(this);let l=1/a,h=1/o,u=1/c;return Ui.elements[0]*=l,Ui.elements[1]*=l,Ui.elements[2]*=l,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=u,Ui.elements[9]*=u,Ui.elements[10]*=u,e.setFromRotationMatrix(Ui),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,n,r,a,o=Ei,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),p,v;if(c)p=r/(a-r),v=a*r/(a-r);else if(o===Ei)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ps)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Ei,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),p,v;if(c)p=1/(a-r),v=a/(a-r);else if(o===Ei)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ps)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ao.prototype.isMatrix4=!0;var de=Ao,ms=new U,Ui=new de,Ep=new U(0,0,0),Ap=new U(1,1,1),bn=new U,Ma=new U,yi=new U,xu=new de,yu=new mi,dn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return xu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yu.setFromEuler(this),this.setFromQuaternion(yu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rp=0,_u=new U,gs=new mi,rn=new de,ba=new U,ur=new U,Cp=new U,Lp=new mi,Mu=new U(1,0,0),bu=new U(0,1,0),Su=new U(0,0,1),wu={type:"added"},Pp={type:"removed"},vs={type:"childadded",child:null},dc={type:"childremoved",child:null},Je=class s extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new dn,i=new mi,n=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new de},normalMatrix:{value:new Xt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(Mu,t)}rotateY(t){return this.rotateOnAxis(bu,t)}rotateZ(t){return this.rotateOnAxis(Su,t)}translateOnAxis(t,e){return _u.copy(t).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mu,t)}translateY(t){return this.translateOnAxis(bu,t)}translateZ(t){return this.translateOnAxis(Su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ba.copy(t):ba.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rn.lookAt(ur,ba,this.up):rn.lookAt(ba,ur,this.up),this.quaternion.setFromRotationMatrix(rn),n&&(rn.extractRotation(n.matrixWorld),gs.setFromRotationMatrix(rn),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wu),vs.child=t,this.dispatchEvent(vs),vs.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pp),dc.child=t,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wu),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,t,Cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,Lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Je.DEFAULT_UP=new U(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var we=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ip={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ip)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new we;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function fc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ee.workingColorSpace){if(t=_p(t,1),e=ne(e,0,1),i=ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=fc(a,r,t+1/3),this.g=fc(a,r,t),this.b=fc(a,r,t-1/3)}return ee.colorSpaceToWorking(this,n),this}setStyle(t,e=Ke){function i(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let i=Pd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hn(t.r),this.g=hn(t.g),this.b=hn(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return ee.workingToColorSpace(ri.copy(this),t),Math.round(ne(ri.r*255,0,255))*65536+Math.round(ne(ri.g*255,0,255))*256+Math.round(ne(ri.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(ri.copy(this),e);let i=ri.r,n=ri.g,r=ri.b,a=Math.max(i,n,r),o=Math.min(i,n,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(n-r)/u+(n<r?6:0);break;case n:c=(r-i)/u+2;break;case r:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(ri.copy(this),e),t.r=ri.r,t.g=ri.g,t.b=ri.b,t}getStyle(t=Ke){ee.workingToColorSpace(ri.copy(this),t);let e=ri.r,i=ri.g,n=ri.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Sn),this.setHSL(Sn.h+t,Sn.s+e,Sn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Sn),t.getHSL(Sa);let i=oc(Sn.h,Sa.h,e),n=oc(Sn.s,Sa.s,e),r=oc(Sn.l,Sa.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ri=new zt;zt.NAMES=Pd;var Tr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Jn=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Oi=new U,an=new U,pc=new U,on=new U,xs=new U,ys=new U,Tu=new U,mc=new U,gc=new U,vc=new U,xc=new ve,yc=new ve,_c=new ve,An=class s{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Oi.subVectors(t,e),n.cross(Oi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Oi.subVectors(n,e),an.subVectors(i,e),pc.subVectors(t,e);let a=Oi.dot(Oi),o=Oi.dot(an),c=Oi.dot(pc),l=an.dot(an),h=an.dot(pc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,p=(a*h-o*c)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,on)===null?!1:on.x>=0&&on.y>=0&&on.x+on.y<=1}static getInterpolation(t,e,i,n,r,a,o,c){return this.getBarycoord(t,e,i,n,on)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,on.x),c.addScaledVector(a,on.y),c.addScaledVector(o,on.z),c)}static getInterpolatedAttribute(t,e,i,n,r,a){return xc.setScalar(0),yc.setScalar(0),_c.setScalar(0),xc.fromBufferAttribute(t,e),yc.fromBufferAttribute(t,i),_c.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(xc,r.x),a.addScaledVector(yc,r.y),a.addScaledVector(_c,r.z),a}static isFrontFacing(t,e,i,n){return Oi.subVectors(i,e),an.subVectors(t,e),Oi.cross(an).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),an.subVectors(this.a,this.b),Oi.cross(an).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;xs.subVectors(n,i),ys.subVectors(r,i),mc.subVectors(t,i);let c=xs.dot(mc),l=ys.dot(mc);if(c<=0&&l<=0)return e.copy(i);gc.subVectors(t,n);let h=xs.dot(gc),u=ys.dot(gc);if(h>=0&&u<=h)return e.copy(n);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(xs,a);vc.subVectors(t,r);let f=xs.dot(vc),p=ys.dot(vc);if(p>=0&&f<=p)return e.copy(r);let v=f*l-c*p;if(v<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(ys,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Tu.subVectors(r,n),o=(u-h)/(u-h+(f-p)),e.copy(n).addScaledVector(Tu,o);let m=1/(g+v+d);return a=v*m,o=d*m,e.copy(i).addScaledVector(xs,a).addScaledVector(ys,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ji=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ki):ki.fromBufferAttribute(r,a),ki.applyMatrix4(t.matrixWorld),this.expandByPoint(ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wa.copy(i.boundingBox)),wa.applyMatrix4(t.matrixWorld),this.union(wa)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ki),ki.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(dr),Ta.subVectors(this.max,dr),_s.subVectors(t.a,dr),Ms.subVectors(t.b,dr),bs.subVectors(t.c,dr),wn.subVectors(Ms,_s),Tn.subVectors(bs,Ms),$n.subVectors(_s,bs);let e=[0,-wn.z,wn.y,0,-Tn.z,Tn.y,0,-$n.z,$n.y,wn.z,0,-wn.x,Tn.z,0,-Tn.x,$n.z,0,-$n.x,-wn.y,wn.x,0,-Tn.y,Tn.x,0,-$n.y,$n.x,0];return!Mc(e,_s,Ms,bs,Ta)||(e=[1,0,0,0,1,0,0,0,1],!Mc(e,_s,Ms,bs,Ta))?!1:(Ea.crossVectors(wn,Tn),e=[Ea.x,Ea.y,Ea.z],Mc(e,_s,Ms,bs,Ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ln=[new U,new U,new U,new U,new U,new U,new U,new U],ki=new U,wa=new Ji,_s=new U,Ms=new U,bs=new U,wn=new U,Tn=new U,$n=new U,dr=new U,Ta=new U,Ea=new U,Yn=new U;function Mc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Yn.fromArray(s,r);let o=n.x*Math.abs(Yn.x)+n.y*Math.abs(Yn.y)+n.z*Math.abs(Yn.z),c=t.dot(Yn),l=e.dot(Yn),h=i.dot(Yn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Fe=new U,Aa=new Yt,Dp=0,me=class extends Ki{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Td,this.updateRanges=[],this.gpuType=Ri,this.version=0,this._normalizationScale=t!==void 0?hh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Aa.fromBufferAttribute(this,e),Aa.applyMatrix3(t),this.setXY(e,Aa.x,Aa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Mp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):bp(t,this.array)}};var Er=class extends me{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ar=class extends me{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Zt=class extends me{constructor(t,e,i){super(new Float32Array(t),e,i)}},Np=new Ji,fr=new U,bc=new U,fn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Np.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);let e=fr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(fr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(bc)),this.expandByPoint(fr.copy(t.center).sub(bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fp=0,Ti=new de,Sc=new Je,Ss=new U,_i=new Ji,pr=new Ji,qe=new U,he=class s extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=na(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xp(t)?Ar:Er)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ti.makeRotationFromQuaternion(t),this.applyMatrix4(Ti),this}rotateX(t){return Ti.makeRotationX(t),this.applyMatrix4(Ti),this}rotateY(t){return Ti.makeRotationY(t),this.applyMatrix4(Ti),this}rotateZ(t){return Ti.makeRotationZ(t),this.applyMatrix4(Ti),this}translate(t,e,i){return Ti.makeTranslation(t,e,i),this.applyMatrix4(Ti),this}scale(t,e,i){return Ti.makeScale(t,e,i),this.applyMatrix4(Ti),this}lookAt(t){return Sc.lookAt(t),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];_i.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(_i.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];pr.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(_i.min,pr.min),_i.expandByPoint(qe),qe.addVectors(_i.max,pr.max),_i.expandByPoint(qe)):(_i.expandByPoint(pr.min),_i.expandByPoint(pr.max))}_i.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)qe.fromBufferAttribute(o,l),c&&(Ss.fromBufferAttribute(t,l),qe.add(Ss)),n=Math.max(n,i.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new me(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new U,c[C]=new U;let h=new U,u=new U,d=new U,f=new Yt,p=new Yt,v=new Yt,g=new U,m=new U;function x(C,A,P){l[C]=l[A]=l[P]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,P),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,P),u.sub(h),d.sub(h),p.sub(f),v.sub(f);let D=1/(p.x*v.y-v.x*p.y);isFinite(D)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(D),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(D),o[C].add(g),o[A].add(g),o[P].add(g),c[C].add(m),c[A].add(m),c[P].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,A=_.length;C<A;++C){let P=_[C],D=P.start,k=P.count;for(let L=D,z=D+k;L<z;L+=3)x(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new U,b=new U,T=new U,y=new U;function S(C){T.fromBufferAttribute(n,C),y.copy(T);let A=o[C];M.copy(A),M.sub(T.multiplyScalar(T.dot(A))).normalize(),b.crossVectors(y,A);let D=b.dot(c[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,D)}for(let C=0,A=i.count;C<A;++C)l[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new me(d,h,u)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let c=n[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(n[c]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wc=new U,Up=new U,Op=new Xt,Bi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=wc.subVectors(i,e).cross(Up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(wc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Op.getNormalMatrix(t),n=this.coplanarPoint(wc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},kp=0,pn=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=na(),this.name="",this.type="Material",this.blending=Gs,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vc,this.blendDst=Wc,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$a,this.stencilZFail=$a,this.stencilZPass=$a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Bi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Yt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var cn=new U,Tc=new U,Ra=new U,Ca=new U,Rr=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cn.copy(this.origin).addScaledVector(this.direction,e),cn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Tc.copy(t).add(e).multiplyScalar(.5),Ra.copy(e).sub(t).normalize(),Ca.copy(this.origin).sub(Tc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ra),o=Ca.dot(this.direction),c=-Ca.dot(Ra),l=Ca.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*c-o,d=a*o-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Tc).addScaledVector(Ra,d),f}intersectSphere(t,e){if(t.radius<0)return null;cn.subVectors(t.center,this.origin);let i=cn.dot(this.direction),n=cn.dot(cn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,n=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,n=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,cn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=i.x-a.x,x=i.y-a.y,_=i.z-a.z,M=Math.abs(c),b=Math.abs(l),T=Math.abs(h),y,S,C,A,P,D,k,L,z,G,V,J;if(M>=b&&M>=T?(C=c,D=u,z=p,J=m,c>=0?(y=l,S=h,A=d,P=f,k=v,L=g,G=x,V=_):(y=h,S=l,A=f,P=d,k=g,L=v,G=_,V=x)):b>=T?(C=l,D=d,z=v,J=x,l>=0?(y=h,S=c,A=f,P=u,k=g,L=p,G=_,V=m):(y=c,S=h,A=u,P=f,k=p,L=g,G=m,V=_)):(C=h,D=f,z=g,J=_,h>=0?(y=c,S=l,A=u,P=d,k=p,L=v,G=m,V=x):(y=l,S=c,A=d,P=u,k=v,L=p,G=x,V=m)),C===0)return null;let H=y/C,q=S/C,tt=1/C,at=A-H*D,Dt=P-q*D,W=k-H*z,I=L-q*z,xt=G-H*J,Et=V-q*J,ht=xt*I-Et*W,et=at*Et-Dt*xt,yt=W*Dt-I*at;if(n){if(ht<0||et<0||yt<0)return null}else if((ht<0||et<0||yt<0)&&(ht>0||et>0||yt>0))return null;let Rt=ht+et+yt;if(Rt===0)return null;let Ot=tt*(ht*D+et*z+yt*J);return(Rt>0?Ot<0:Ot>0)?null:this.at(Ot/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ji=class extends pn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Eu=new de,Zn=new Rr,La=new fn,Au=new U,Pa=new U,Ia=new U,Da=new U,Ec=new U,Na=new U,Ru=new U,Fa=new U,kt=class extends Je{constructor(t=new he,e=new ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){Na.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Ec.fromBufferAttribute(u,t),a?Na.addScaledVector(Ec,h):Na.addScaledVector(Ec.sub(e),h))}e.add(Na)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(r),Zn.copy(t.ray).recast(t.near),!(La.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(La,Au)===null||Zn.origin.distanceToSquared(Au)>(t.far-t.near)**2))&&(Eu.copy(r).invert(),Zn.copy(t.ray).applyMatrix4(Eu),!(i.boundingBox!==null&&Zn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=x,b=_;M<b;M+=3){let T=o.getX(M),y=o.getX(M+1),S=o.getX(M+2);n=Ua(this,m,t,i,l,h,u,T,y,S),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let x=o.getX(g),_=o.getX(g+1),M=o.getX(g+2);n=Ua(this,a,t,i,l,h,u,x,_,M),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let M=x,b=_;M<b;M+=3){let T=M,y=M+1,S=M+2;n=Ua(this,m,t,i,l,h,u,T,y,S),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let x=g,_=g+1,M=g+2;n=Ua(this,a,t,i,l,h,u,x,_,M),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function Bp(s,t,e,i,n,r,a,o){let c;if(t.side===Qe?c=i.intersectTriangle(a,r,n,!0,o):c=i.intersectTriangle(n,r,a,t.side===Nn,o),c===null)return null;Fa.copy(o),Fa.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Fa);return l<e.near||l>e.far?null:{distance:l,point:Fa.clone(),object:s}}function Ua(s,t,e,i,n,r,a,o,c,l){s.getVertexPosition(o,Pa),s.getVertexPosition(c,Ia),s.getVertexPosition(l,Da);let h=Bp(s,t,e,i,Pa,Ia,Da,Ru);if(h){let u=new U;An.getBarycoord(Ru,Pa,Ia,Da,u),n&&(h.uv=An.getInterpolatedAttribute(n,o,c,l,u,new Yt)),r&&(h.uv1=An.getInterpolatedAttribute(r,o,c,l,u,new Yt)),a&&(h.normal=An.getInterpolatedAttribute(a,o,c,l,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new U,materialIndex:0};An.getNormal(Pa,Ia,Da,d.normal),h.face=d,h.barycoord=u}return h}var oi=class extends ai{constructor(t=null,e=1,i=1,n,r,a,o,c,l=$e,h=$e,u,d){super(null,a,o,c,l,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class extends me{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ws=new de,Cu=new de,Oa=[],Lu=new Ji,zp=new de,mr=new kt,gr=new fn,Cr=class extends kt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,zp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ws),Lu.copy(t.boundingBox).applyMatrix4(ws),this.boundingBox.union(Lu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ws),gr.copy(t.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(i),t.ray.intersectsSphere(gr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,ws),Cu.multiplyMatrices(i,ws),mr.matrixWorld=Cu,mr.raycast(t,Oa);for(let a=0,o=Oa.length;a<o;a++){let c=Oa[a];c.instanceId=r,c.object=this,e.push(c)}Oa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Cn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new oi(new Float32Array(n*this.count),n,this.count,Fn,Ri));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=n*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Kn=new fn,Hp=new Yt(.5,.5),ka=new U,Ln=class{constructor(t=new Bi,e=new Bi,i=new Bi,n=new Bi,r=new Bi,a=new Bi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ei,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],v=r[9],g=r[10],m=r[11],x=r[12],_=r[13],M=r[14],b=r[15];if(n[0].setComponents(l-a,f-h,m-p,b-x).normalize(),n[1].setComponents(l+a,f+h,m+p,b+x).normalize(),n[2].setComponents(l+o,f+u,m+v,b+_).normalize(),n[3].setComponents(l-o,f-u,m-v,b-_).normalize(),i)n[4].setComponents(c,d,g,M).normalize(),n[5].setComponents(l-c,f-d,m-g,b-M).normalize();else if(n[4].setComponents(l-c,f-d,m-g,b-M).normalize(),e===Ei)n[5].setComponents(l+c,f+d,m+g,b+M).normalize();else if(e===Ps)n[5].setComponents(c,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(t){Kn.center.set(0,0,0);let e=Hp.distanceTo(t.center);return Kn.radius=.7071067811865476+e,Kn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ka.x=n.normal.x>0?t.max.x:t.min.x,ka.y=n.normal.y>0?t.max.y:t.min.y,ka.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ka)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pu=new de,lo=class s{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Ln),i[n].setFromProjectionMatrix(Pu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Ln),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ai=class extends pn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},co=new U,ho=new U,Iu=new de,vr=new Rr,Ba=new fn,Ac=new U,Du=new U,Us=class extends Je{constructor(t=new he,e=new Ai){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)co.fromBufferAttribute(e,n-1),ho.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=co.distanceTo(ho);t.setAttribute("lineDistance",new Zt(i,1))}else Bt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ba.copy(i.boundingSphere),Ba.applyMatrix4(n),Ba.radius+=r,t.ray.intersectsSphere(Ba)===!1)return;Iu.copy(n).invert(),vr.copy(t.ray).applyMatrix4(Iu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=l){let m=h.getX(v),x=h.getX(v+1),_=za(this,t,vr,c,m,x,v);_&&e.push(_)}if(this.isLineLoop){let v=h.getX(p-1),g=h.getX(f),m=za(this,t,vr,c,v,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=l){let m=za(this,t,vr,c,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=za(this,t,vr,c,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function za(s,t,e,i,n,r,a){let o=s.geometry.attributes.position;if(co.fromBufferAttribute(o,n),ho.fromBufferAttribute(o,r),e.distanceSqToSegment(co,ho,Ac,Du)>i)return;Ac.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Ac);if(!(l<t.near||l>t.far))return{distance:l,point:Du.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Nu=new U,Fu=new U,mn=class extends Us{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)Nu.fromBufferAttribute(e,n),Fu.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Nu.distanceTo(Fu);t.setAttribute("lineDistance",new Zt(i,1))}else Bt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Lr=class extends ai{constructor(t=[],e=ns,i,n,r,a,o,c,l,h){super(t,e,i,n,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pr=class extends ai{constructor(t,e,i,n,r,a,o,c,l){super(t,e,i,n,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gn=class extends ai{constructor(t,e,i=Gi,n,r,a,o=$e,c=$e,l,h=un,u=1){if(h!==un&&h!==vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ns(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ir=class extends gn{constructor(t,e=Gi,i=ns,n,r,a=$e,o=$e,c,l=un){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Dr=class extends ai{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},je=class s extends he{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function p(v,g,m,x,_,M,b,T,y,S,C){let A=M/y,P=b/S,D=M/2,k=b/2,L=T/2,z=y+1,G=S+1,V=0,J=0,H=new U;for(let q=0;q<G;q++){let tt=q*P-k;for(let at=0;at<z;at++){let Dt=at*A-D;H[v]=Dt*x,H[g]=tt*_,H[m]=L,l.push(H.x,H.y,H.z),H[v]=0,H[g]=0,H[m]=T>0?1:-1,h.push(H.x,H.y,H.z),u.push(at/y),u.push(1-q/S),V+=1}}for(let q=0;q<S;q++)for(let tt=0;tt<y;tt++){let at=d+tt+z*q,Dt=d+tt+z*(q+1),W=d+(tt+1)+z*(q+1),I=d+(tt+1)+z*q;c.push(at,Dt,I),c.push(Dt,W,I),J+=6}o.addGroup(f,J,C),f+=J,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},jn=class s extends he{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=i*2+r,v=n+1,g=new U,m=new U;for(let x=0;x<=p;x++){let _=0,M=0,b=0,T=0;if(x<=i){let C=x/i,A=C*Math.PI/2;M=-h-t*Math.cos(A),b=t*Math.sin(A),T=-t*Math.cos(A),_=C*u}else if(x<=i+r){let C=(x-i)/r;M=-h+C*e,b=t,T=0,_=u+C*d}else{let C=(x-i-r)/i,A=C*Math.PI/2;M=h+t*Math.sin(A),b=t*Math.cos(A),T=t*Math.sin(A),_=u+d+C*u}let y=Math.max(0,Math.min(1,_/f)),S=0;x===0?S=.5/n:x===p&&(S=-.5/n);for(let C=0;C<=n;C++){let A=C/n,P=A*Math.PI*2,D=Math.sin(P),k=Math.cos(P);m.x=-b*k,m.y=M,m.z=b*D,o.push(m.x,m.y,m.z),g.set(-b*k,T,b*D),g.normalize(),c.push(g.x,g.y,g.z),l.push(A+S,y)}if(x>0){let C=(x-1)*v;for(let A=0;A<n;A++){let P=C+A,D=C+A+1,k=x*v+A,L=x*v+A+1;a.push(P,D,k),a.push(D,L,k)}}}this.setIndex(a),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Nr=class s extends he{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new U,h=new Yt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(o,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},zi=class s extends he{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,v=[],g=i/2,m=0;x(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(f,2));function x(){let M=new U,b=new U,T=0,y=(e-t)/i;for(let S=0;S<=r;S++){let C=[],A=S/r,P=A*(e-t)+t;for(let D=0;D<=n;D++){let k=D/n,L=k*c+o,z=Math.sin(L),G=Math.cos(L);b.x=P*z,b.y=-A*i+g,b.z=P*G,u.push(b.x,b.y,b.z),M.set(z,y,G).normalize(),d.push(M.x,M.y,M.z),f.push(k,1-A),C.push(p++)}v.push(C)}for(let S=0;S<n;S++)for(let C=0;C<r;C++){let A=v[C][S],P=v[C+1][S],D=v[C+1][S+1],k=v[C][S+1];(t>0||C!==0)&&(h.push(A,P,k),T+=3),(e>0||C!==r-1)&&(h.push(P,D,k),T+=3)}l.addGroup(m,T,0),m+=T}function _(M){let b=p,T=new Yt,y=new U,S=0,C=M===!0?t:e,A=M===!0?1:-1;for(let D=1;D<=n;D++)u.push(0,g*A,0),d.push(0,A,0),f.push(.5,.5),p++;let P=p;for(let D=0;D<=n;D++){let L=D/n*c+o,z=Math.cos(L),G=Math.sin(L);y.x=C*G,y.y=g*A,y.z=C*z,u.push(y.x,y.y,y.z),d.push(0,A,0),T.x=z*.5+.5,T.y=G*.5*A+.5,f.push(T.x,T.y),p++}for(let D=0;D<n;D++){let k=b+D,L=P+D;M===!0?h.push(L,L+1,k):h.push(L+1,L,k),S+=3}l.addGroup(m,S,M===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fr=class s extends zi{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function Gp(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=Id(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=$p(s,t,r,e)),s.length>80*e){o=s[0],c=s[1];let h=o,u=c;for(let d=e;d<n;d+=e){let f=s[d],p=s[d+1];f<o&&(o=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Ur(r,a,e,o,c,l,0),a}function Id(s,t,e,i,n){let r;if(n===sm(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=Uu(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Uu(a/i|0,s[a],s[a+1],r);return r&&Os(r,r.next)&&(kr(r),r=r.next),r}function Qn(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Os(e,e.next)||Ae(e.prev,e,e.next)===0)){if(kr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ur(s,t,e,i,n,r,a){if(!s)return;!a&&r&&jp(s,i,n,r);let o=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?Wp(s,i,n,r):Vp(s)){t.push(c.i,s.i,l.i),kr(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=Xp(Qn(s),t),Ur(s,t,e,i,n,r,2)):a===2&&qp(s,t,e,i,n,r):Ur(Qn(s),t,e,i,n,r,1);break}}}function Vp(s){let t=s.prev,e=s,i=s.next;if(Ae(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=Math.min(n,r,a),u=Math.min(o,c,l),d=Math.max(n,r,a),f=Math.max(o,c,l),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&xr(n,o,r,c,a,l,p.x,p.y)&&Ae(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Wp(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Ae(n,r,a)>=0)return!1;let o=n.x,c=r.x,l=a.x,h=n.y,u=r.y,d=a.y,f=Math.min(o,c,l),p=Math.min(h,u,d),v=Math.max(o,c,l),g=Math.max(h,u,d),m=Dc(f,p,t,e,i),x=Dc(v,g,t,e,i),_=s.prevZ,M=s.nextZ;for(;_&&_.z>=m&&M&&M.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=g&&_!==n&&_!==a&&xr(o,h,c,u,l,d,_.x,_.y)&&Ae(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=f&&M.x<=v&&M.y>=p&&M.y<=g&&M!==n&&M!==a&&xr(o,h,c,u,l,d,M.x,M.y)&&Ae(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=g&&_!==n&&_!==a&&xr(o,h,c,u,l,d,_.x,_.y)&&Ae(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=x;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=g&&M!==n&&M!==a&&xr(o,h,c,u,l,d,M.x,M.y)&&Ae(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Xp(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Os(i,n)&&Nd(i,e,e.next,n)&&Or(i,n)&&Or(n,i)&&(t.push(i.i,e.i,n.i),kr(e),kr(e.next),e=s=n),e=e.next}while(e!==s);return Qn(e)}function qp(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&em(a,o)){let c=Fd(a,o);a=Qn(a,a.next),c=Qn(c,c.next),Ur(a,t,e,i,n,r,0),Ur(c,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function $p(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,c=r<a-1?t[r+1]*i:s.length,l=Id(s,o,c,i,!1);l===l.next&&(l.steiner=!0),n.push(tm(l))}n.sort(Yp);for(let r=0;r<n.length;r++)e=Zp(n[r],e);return e}function Yp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Zp(s,t){let e=Kp(s,t);if(!e)return t;let i=Fd(e,s);return Qn(i,i.next),Qn(e,e.next)}function Kp(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(Os(s,e))return e;do{if(Os(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Dd(n<l?i:r,n,c,l,n<l?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);Or(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Jp(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Jp(s,t){return Ae(s.prev,s,t.prev)<0&&Ae(t.next,s,s.next)<0}function jp(s,t,e,i){let n=s;do n.z===0&&(n.z=Dc(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,Qp(n)}function Qp(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,c--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function Dc(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function tm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Dd(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function xr(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&Dd(s,t,e,i,n,r,a,o)}function em(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!im(s,t)&&(Or(s,t)&&Or(t,s)&&nm(s,t)&&(Ae(s.prev,s,t.prev)||Ae(s,t.prev,t))||Os(s,t)&&Ae(s.prev,s,s.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Os(s,t){return s.x===t.x&&s.y===t.y}function Nd(s,t,e,i){let n=Ga(Ae(s,t,e)),r=Ga(Ae(s,t,i)),a=Ga(Ae(e,i,s)),o=Ga(Ae(e,i,t));return!!(n!==r&&a!==o||n===0&&Ha(s,e,t)||r===0&&Ha(s,i,t)||a===0&&Ha(e,s,i)||o===0&&Ha(e,t,i))}function Ha(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ga(s){return s>0?1:s<0?-1:0}function im(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Nd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Or(s,t){return Ae(s.prev,s,s.next)<0?Ae(s,t,s.next)>=0&&Ae(s,s.prev,t)>=0:Ae(s,t,s.prev)<0||Ae(s,s.next,t)<0}function nm(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Fd(s,t){let e=Nc(s.i,s.x,s.y),i=Nc(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Uu(s,t,e,i){let n=Nc(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function kr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Nc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sm(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var Fc=class{static triangulate(t,e,i=2){return Gp(t,e,i)}},Br=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Ou(t),ku(i,t);let a=t.length;e.forEach(Ou);for(let c=0;c<e.length;c++)n.push(a),a+=e[c].length,ku(i,e[c]);let o=Fc.triangulate(i,n);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Ou(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function ku(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Hi=class s extends he{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,u=t/o,d=e/c,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let x=m*d-a;for(let _=0;_<l;_++){let M=_*u-r;p.push(M,-x,0),v.push(0,0,1),g.push(_/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<o;x++){let _=x+l*m,M=x+l*(m+1),b=x+1+l*(m+1),T=x+1+l*m;f.push(_,M,T),f.push(M,b,T)}this.setIndex(f),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},zr=class s extends he{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],c=[],l=[],h=[],u=t,d=(e-t)/n,f=new U,p=new Yt;for(let v=0;v<=n;v++){for(let g=0;g<=i;g++){let m=r+g/i*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let v=0;v<n;v++){let g=v*(i+1);for(let m=0;m<i;m++){let x=m+g,_=x,M=x+i+1,b=x+i+2,T=x+1;o.push(_,M,T),o.push(M,b,T)}}this.setIndex(o),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Qi=class s extends he{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new U,d=new U,f=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){let x=[],_=m/i,M=a+_*o,b=t*Math.cos(M),T=Math.sqrt(t*t-b*b),y=0;m===0&&a===0?y=.5/e:m===i&&c===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let C=S/e,A=n+C*r;u.x=-T*Math.cos(A),u.y=b,u.z=T*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(C+y,1-_),x.push(l++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){let _=h[m][x+1],M=h[m][x],b=h[m+1][x],T=h[m+1][x+1];(m!==0||a>0)&&f.push(_,M,T),(m!==i-1||c<Math.PI)&&f.push(M,b,T)}this.setIndex(f),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ks=class s extends he{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let c=[],l=[],h=[],u=[],d=new U,f=new U,p=new U;for(let v=0;v<=i;v++){let g=a+v/i*o;for(let m=0;m<=n;m++){let x=m/n*r;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),l.push(f.x,f.y,f.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/n),u.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=n;g++){let m=(n+1)*v+g-1,x=(n+1)*(v-1)+g-1,_=(n+1)*(v-1)+g,M=(n+1)*v+g;c.push(m,x,M),c.push(x,_,M)}this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function rs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Bu(n))n.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Bu(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ci(s){let t={};for(let e=0;e<s.length;e++){let i=rs(s[e]);for(let n in i)t[n]=i[n]}return t}function Bu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function rm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function uh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var ml={clone:rs,merge:ci},am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gi=class extends pn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=am,this.fragmentShader=om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=rm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new zt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Yt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new U().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ve().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Xt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new de().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},uo=class extends gi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},le=class extends pn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fo=class extends pn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},po=class extends pn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ts(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Va(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Pn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},mo=class extends Pn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lc,endingEnd:Lc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pc:r=t,o=2*e-i;break;case Ic:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Pc:a=t,c=2*i-e;break;case Ic:a=1,c=i+n[1]-n[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),v=p*p,g=v*p,m=-d*g+2*d*v-d*p,x=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*p+1,_=(-1-f)*g+(1.5+f)*v+.5*p,M=f*g-f*v;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+x*a[l+b]+_*a[c+b]+M*a[u+b];return r}},go=class extends Pn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},vo=class extends Pn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},xo=class extends Pn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),v=1-p;for(let g=0;g!==o;++g)r[g]=a[l+g]*v+a[c+g]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[l+p],g=a[c+p],m=f*d+p*2,x=u[m],_=u[m+1],M=t*d+p*2,b=h[M],T=h[M+1],y=cm(i,e,x,b,n);r[p]=Ud(y,v,_,T,g)}return r}};function Ud(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function lm(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function cm(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Ud(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let c=lm(r,t,e,i,n);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Mi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ts(e,this.TimeBufferType),this.values=Ts(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ts(t.times,Array),values:Ts(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Va(t.settings)&&(i.settings={inTangents:Ts(t.settings.inTangents,Array),outTangents:Ts(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _r:e=this.InterpolantFactoryMethodDiscrete;break;case no:e=this.InterpolantFactoryMethodLinear;break;case qa:e=this.InterpolantFactoryMethodSmooth;break;case Cc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Bt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return qa;case this.InterpolantFactoryMethodBezier:return Cc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Va(this.settings)&&(zu(this.settings.inTangents,t),zu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Va(this.settings)&&(Hu(this.settings.inTangents,t),Hu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Wt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Wt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(n!==void 0&&yp(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){Wt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===qa,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(n)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let v=e[u+p];if(v!==e[d+p]||v!==e[f+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Va(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function zu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Hu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Mi.prototype.ValueTypeName="";Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=no;var In=class extends Mi{constructor(t,e,i){super(t,e,i)}};In.prototype.ValueTypeName="bool";In.prototype.ValueBufferType=Array;In.prototype.DefaultInterpolation=_r;In.prototype.InterpolantFactoryMethodLinear=void 0;In.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends Mi{constructor(t,e,i,n){super(t,e,i,n)}};yo.prototype.ValueTypeName="color";var _o=class extends Mi{constructor(t,e,i,n){super(t,e,i,n)}};_o.prototype.ValueTypeName="number";var Mo=class extends Pn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(n-e),l=t*o;for(let h=l+o;l!==h;l+=4)mi.slerpFlat(r,0,a,l-o,a,l,c);return r}},Hr=class extends Mi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Mo(this.times,this.values,this.getValueSize(),t)}};Hr.prototype.ValueTypeName="quaternion";Hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Dn=class extends Mi{constructor(t,e,i){super(t,e,i)}};Dn.prototype.ValueTypeName="string";Dn.prototype.ValueBufferType=Array;Dn.prototype.DefaultInterpolation=_r;Dn.prototype.InterpolantFactoryMethodLinear=void 0;Dn.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends Mi{constructor(t,e,i,n){super(t,e,i,n)}};bo.prototype.ValueTypeName="vector";var Ya={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Gu(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Gu(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Gu(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var So=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Od=new So,Bs=class{constructor(t){this.manager=t!==void 0?t:Od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Bs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Es=new WeakMap,wo=class extends Bs{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ya.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Es.get(a);u===void 0&&(u=[],Es.set(a,u)),u.push({onLoad:e,onError:n})}return a}let o=Is("img");function c(){h(),e&&e(this);let u=Es.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Es.delete(this),r.manager.itemEnd(t)}function l(u){h(),n&&n(u),Ya.remove(`image:${t}`);let d=Es.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Es.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ya.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Gr=class extends Bs{constructor(t){super(t)}load(t,e,i,n){let r=new ai,a=new wo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},Vr=class extends Je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Wr=class extends Vr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Rc=new de,Vu=new U,Wu=new U,To=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.mapType=Ue,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ln,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Vu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vu),Wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Rc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,c=n?n.x/r.x:0,l=n?n.y/r.y:0;t.coordinateSystem===Ps||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Rc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wa=new U,Xa=new mi,Zi=new U,Xr=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wa,Xa,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,Xa,Zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Wa,Xa,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,Xa,Zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},En=new U,Xu=new Yt,qu=new Yt,ke=class extends Xr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=so*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ac*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return so*2*Math.atan(Math.tan(ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){En.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(En.x,En.y).multiplyScalar(-t/En.z),En.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(En.x,En.y).multiplyScalar(-t/En.z)}getViewSize(t,e){return this.getViewBounds(t,Xu,qu),e.subVectors(qu,Xu)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ac*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*n/c,e-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var qr=class extends Xr{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Uc=class extends To{constructor(){super(new qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$r=class extends Vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new Uc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Yr=class extends he{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var As=-90,Rs=1,zs=class extends Je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ke(As,Rs,t,e);n.layers=this.layers,this.add(n);let r=new ke(As,Rs,t,e);r.layers=this.layers,this.add(r);let a=new ke(As,Rs,t,e);a.layers=this.layers,this.add(a);let o=new ke(As,Rs,t,e);o.layers=this.layers,this.add(o);let c=new ke(As,Rs,t,e);c.layers=this.layers,this.add(c);let l=new ke(As,Rs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ps)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Eo=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var dh="\\[\\]\\.:\\/",hm=new RegExp("["+dh+"]","g"),fh="[^"+dh+"]",um="[^"+dh.replace("\\.","")+"]",dm=/((?:WC+[\/:])*)/.source.replace("WC",fh),fm=/(WCOD+)?/.source.replace("WCOD",um),pm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fh),mm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fh),gm=new RegExp("^"+dm+fm+pm+mm+"$"),vm=["material","materials","bones","map"],Oc=class{constructor(t,e,i){let n=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hm,"")}static parseTrackName(t){let e=gm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);vm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[n];if(a===void 0){let l=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Oc;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s_=new Float32Array(1);var yh=class yh{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};yh.prototype.isMatrix2=!0;var kc=yh;function ph(s,t,e,i){let n=xm(i);switch(e){case nh:return s*t;case Fn:return s*t/n.components*n.byteLength;case No:return s*t/n.components*n.byteLength;case Un:return s*t*2/n.components*n.byteLength;case Fo:return s*t*2/n.components*n.byteLength;case sh:return s*t*3/n.components*n.byteLength;case Be:return s*t*4/n.components*n.byteLength;case Uo:return s*t*4/n.components*n.byteLength;case Jr:case jr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Qr:case ta:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ko:case zo:return Math.max(s,16)*Math.max(t,8)/4;case Oo:case Bo:return Math.max(s,8)*Math.max(t,8)/2;case Ho:case Go:case Wo:case Xo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Vo:case ea:case qo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case jo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case nl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ol:case ll:case cl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case hl:case ul:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ia:case dl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xm(s){switch(s){case Ue:case Qc:return{byteLength:1,components:1};case Ws:case th:case Vi:return{byteLength:2,components:1};case Io:case Do:return{byteLength:2,components:4};case Gi:case Po:case Ri:return{byteLength:4,components:1};case eh:case ih:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function af(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function _m(s){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],v=u[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let v=u[f];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:r,update:a}}var Mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bm=`#ifdef USE_ALPHAHASH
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
#endif`,Sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Am=`#ifdef USE_AOMAP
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
#endif`,Rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cm=`#ifdef USE_BATCHING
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
#endif`,Lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nm=`#ifdef USE_IRIDESCENCE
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
#endif`,Fm=`#ifdef USE_BUMPMAP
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wm=`#define PI 3.141592653589793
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
} // validated`,Xm=`vec3 transformedNormal = objectNormal;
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
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o0=`#ifdef USE_GRADIENTMAP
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
}`,l0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,d0=`#ifdef USE_ENVMAP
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
#endif`,f0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v0=`PhysicalMaterial material;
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
#endif`,x0=`uniform sampler2D dfgLUT;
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
}`,y0=`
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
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
#endif`,M0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,S0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L0=`#if defined( USE_POINTS_UV )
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
#endif`,P0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N0=`#if defined( USE_MORPHCOLORS )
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
#endif`,F0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`#ifdef USE_MORPHTARGETS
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
#endif`,O0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,V0=`#ifdef USE_NORMALMAP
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
#endif`,W0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rg=`float getShadowMask() {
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
}`,ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pg=`#ifdef USE_TRANSMISSION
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
#endif`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mg=`uniform sampler2D t2D;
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform float backgroundBlurriness;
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`#include <common>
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
}`,Ag=`#if DEPTH_PACKING == 3200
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
}`,Rg=`#define DISTANCE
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
}`,Cg=`#define DISTANCE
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`uniform float scale;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Ug=`#define LAMBERT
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
}`,Og=`#define LAMBERT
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
}`,kg=`#define MATCAP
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
}`,Bg=`#define MATCAP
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
}`,zg=`#define NORMAL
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
}`,Hg=`#define NORMAL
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
}`,Gg=`#define PHONG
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
}`,Vg=`#define PHONG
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
}`,Wg=`#define STANDARD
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
}`,Xg=`#define STANDARD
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
}`,qg=`#define TOON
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
}`,$g=`#define TOON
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
}`,Yg=`uniform float size;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,Jg=`uniform vec3 color;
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
}`,jg=`uniform float rotation;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Mm,alphahash_pars_fragment:bm,alphamap_fragment:Sm,alphamap_pars_fragment:wm,alphatest_fragment:Tm,alphatest_pars_fragment:Em,aomap_fragment:Am,aomap_pars_fragment:Rm,batching_pars_vertex:Cm,batching_vertex:Lm,begin_vertex:Pm,beginnormal_vertex:Im,bsdfs:Dm,iridescence_fragment:Nm,bumpmap_pars_fragment:Fm,clipping_planes_fragment:Um,clipping_planes_pars_fragment:Om,clipping_planes_pars_vertex:km,clipping_planes_vertex:Bm,color_fragment:zm,color_pars_fragment:Hm,color_pars_vertex:Gm,color_vertex:Vm,common:Wm,defaultnormal_vertex:Xm,displacementmap_pars_vertex:qm,displacementmap_vertex:$m,emissivemap_fragment:Ym,emissivemap_pars_fragment:Zm,colorspace_fragment:Km,colorspace_pars_fragment:Jm,envmap_fragment:jm,envmap_common_pars_fragment:Qm,envmap_pars_fragment:t0,envmap_pars_vertex:e0,envmap_physical_pars_fragment:d0,envmap_vertex:i0,fog_vertex:n0,fog_pars_vertex:s0,fog_fragment:r0,fog_pars_fragment:a0,gradientmap_pars_fragment:o0,lightmap_pars_fragment:l0,lights_lambert_fragment:c0,lights_lambert_pars_fragment:h0,lights_pars_begin:u0,lights_toon_fragment:f0,lights_toon_pars_fragment:p0,lights_phong_fragment:m0,lights_phong_pars_fragment:g0,lights_physical_fragment:v0,lights_physical_pars_fragment:x0,lights_fragment_begin:y0,lights_fragment_maps:_0,lights_fragment_end:M0,lightprobes_pars_fragment:b0,logdepthbuf_fragment:S0,logdepthbuf_pars_fragment:w0,logdepthbuf_pars_vertex:T0,logdepthbuf_vertex:E0,map_fragment:A0,map_pars_fragment:R0,map_particle_fragment:C0,map_particle_pars_fragment:L0,metalnessmap_fragment:P0,metalnessmap_pars_fragment:I0,morphinstance_vertex:D0,morphcolor_vertex:N0,morphnormal_vertex:F0,morphtarget_pars_vertex:U0,morphtarget_vertex:O0,normal_fragment_begin:k0,normal_fragment_maps:B0,normal_pars_fragment:z0,normal_pars_vertex:H0,normal_vertex:G0,normalmap_pars_fragment:V0,clearcoat_normal_fragment_begin:W0,clearcoat_normal_fragment_maps:X0,clearcoat_pars_fragment:q0,iridescence_pars_fragment:$0,opaque_fragment:Y0,packing:Z0,premultiplied_alpha_fragment:K0,project_vertex:J0,dithering_fragment:j0,dithering_pars_fragment:Q0,roughnessmap_fragment:tg,roughnessmap_pars_fragment:eg,shadowmap_pars_fragment:ig,shadowmap_pars_vertex:ng,shadowmap_vertex:sg,shadowmask_pars_fragment:rg,skinbase_vertex:ag,skinning_pars_vertex:og,skinning_vertex:lg,skinnormal_vertex:cg,specularmap_fragment:hg,specularmap_pars_fragment:ug,tonemapping_fragment:dg,tonemapping_pars_fragment:fg,transmission_fragment:pg,transmission_pars_fragment:mg,uv_pars_fragment:gg,uv_pars_vertex:vg,uv_vertex:xg,worldpos_vertex:yg,background_vert:_g,background_frag:Mg,backgroundCube_vert:bg,backgroundCube_frag:Sg,cube_vert:wg,cube_frag:Tg,depth_vert:Eg,depth_frag:Ag,distance_vert:Rg,distance_frag:Cg,equirect_vert:Lg,equirect_frag:Pg,linedashed_vert:Ig,linedashed_frag:Dg,meshbasic_vert:Ng,meshbasic_frag:Fg,meshlambert_vert:Ug,meshlambert_frag:Og,meshmatcap_vert:kg,meshmatcap_frag:Bg,meshnormal_vert:zg,meshnormal_frag:Hg,meshphong_vert:Gg,meshphong_frag:Vg,meshphysical_vert:Wg,meshphysical_frag:Xg,meshtoon_vert:qg,meshtoon_frag:$g,points_vert:Yg,points_frag:Zg,shadow_vert:Kg,shadow_frag:Jg,sprite_vert:jg,sprite_frag:Qg},St={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},nn={basic:{uniforms:ci([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:ci([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:ci([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:ci([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:ci([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new zt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:ci([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:ci([St.points,St.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:ci([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:ci([St.common,St.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:ci([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:ci([St.sprite,St.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:ci([St.common,St.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:ci([St.lights,St.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};nn.physical={uniforms:ci([nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var gl={r:0,b:0,g:0},tv=new de,of=new Xt;of.set(-1,0,0,0,1,0,0,0,1);function ev(s,t,e,i,n,r){let a=new zt(0),o=n===!0?0:1,c,l,h=null,u=0,d=null;function f(x){let _=x.isScene===!0?x.background:null;if(_&&_.isTexture){let M=x.backgroundBlurriness>0;_=t.get(_,M)}return _}function p(x){let _=!1,M=f(x);M===null?g(a,o):M&&M.isColor&&(g(M,1),_=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(x,_){let M=f(_);M&&M.isCubeTexture?(l===void 0&&(l=new kt(new je(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:rs(nn.backgroundCube.uniforms),vertexShader:nn.backgroundCube.vertexShader,fragmentShader:nn.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(tv.makeRotationFromEuler(_.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(of),l.material.toneMapped=ee.getTransfer(M.colorSpace)!==ue,(h!==M||u!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new kt(new Hi(2,2),new gi({name:"BackgroundMaterial",uniforms:rs(nn.background.uniforms),vertexShader:nn.background.vertexShader,fragmentShader:nn.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ee.getTransfer(M.colorSpace)!==ue,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,_){x.getRGB(gl,uh(s)),e.buffers.color.setClear(gl.r,gl.g,gl.b,_,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),o=_,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(a,o)},render:p,addToRenderList:v,dispose:m}}function iv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(P,D,k,L,z){let G=!1,V=u(P,L,k,D);r!==V&&(r=V,l(r.object)),G=f(P,L,k,z),G&&p(P,L,k,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,M(P,D,k,L),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return s.createVertexArray()}function l(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function u(P,D,k,L){let z=L.wireframe===!0,G=i[D.id];G===void 0&&(G={},i[D.id]=G);let V=P.isInstancedMesh===!0?P.id:0,J=G[V];J===void 0&&(J={},G[V]=J);let H=J[k.id];H===void 0&&(H={},J[k.id]=H);let q=H[z];return q===void 0&&(q=d(c()),H[z]=q),q}function d(P){let D=[],k=[],L=[];for(let z=0;z<e;z++)D[z]=0,k[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:L,object:P,attributes:{},index:null}}function f(P,D,k,L){let z=r.attributes,G=D.attributes,V=0,J=k.getAttributes();for(let H in J)if(J[H].location>=0){let tt=z[H],at=G[H];if(at===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(at=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(at=P.instanceColor)),tt===void 0||tt.attribute!==at||at&&tt.data!==at.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function p(P,D,k,L){let z={},G=D.attributes,V=0,J=k.getAttributes();for(let H in J)if(J[H].location>=0){let tt=G[H];tt===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor));let at={};at.attribute=tt,tt&&tt.data&&(at.data=tt.data),z[H]=at,V++}r.attributes=z,r.attributesNum=V,r.index=L}function v(){let P=r.newAttributes;for(let D=0,k=P.length;D<k;D++)P[D]=0}function g(P){m(P,0)}function m(P,D){let k=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;k[P]=1,L[P]===0&&(s.enableVertexAttribArray(P),L[P]=1),z[P]!==D&&(s.vertexAttribDivisor(P,D),z[P]=D)}function x(){let P=r.newAttributes,D=r.enabledAttributes;for(let k=0,L=D.length;k<L;k++)D[k]!==P[k]&&(s.disableVertexAttribArray(k),D[k]=0)}function _(P,D,k,L,z,G,V){V===!0?s.vertexAttribIPointer(P,D,k,z,G):s.vertexAttribPointer(P,D,k,L,z,G)}function M(P,D,k,L){v();let z=L.attributes,G=k.getAttributes(),V=D.defaultAttributeValues;for(let J in G){let H=G[J];if(H.location>=0){let q=z[J];if(q===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),q!==void 0){let tt=q.normalized,at=q.itemSize,Dt=t.get(q);if(Dt===void 0)continue;let W=Dt.buffer,I=Dt.type,xt=Dt.bytesPerElement,Et=I===s.INT||I===s.UNSIGNED_INT||q.gpuType===Po;if(q.isInterleavedBufferAttribute){let ht=q.data,et=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,yt=q.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Rt=0;Rt<H.locationSize;Rt++)m(H.location+Rt,ht.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Rt=0;Rt<H.locationSize;Rt++)g(H.location+Rt);s.bindBuffer(s.ARRAY_BUFFER,W);for(let Rt=0;Rt<H.locationSize;Rt++)_(H.location+Rt,at/H.locationSize,I,tt,et*xt,(yt+at/H.locationSize*Rt)*xt,Et)}else{if(q.isInstancedBufferAttribute){for(let ht=0;ht<H.locationSize;ht++)m(H.location+ht,q.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ht=0;ht<H.locationSize;ht++)g(H.location+ht);s.bindBuffer(s.ARRAY_BUFFER,W);for(let ht=0;ht<H.locationSize;ht++)_(H.location+ht,at/H.locationSize,I,tt,at*xt,at/H.locationSize*ht*xt,Et)}}else if(V!==void 0){let tt=V[J];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(H.location,tt);break;case 3:s.vertexAttrib3fv(H.location,tt);break;case 4:s.vertexAttrib4fv(H.location,tt);break;default:s.vertexAttrib1fv(H.location,tt)}}}}x()}function b(){C();for(let P in i){let D=i[P];for(let k in D){let L=D[k];for(let z in L){let G=L[z];for(let V in G)h(G[V].object),delete G[V];delete L[z]}}delete i[P]}}function T(P){if(i[P.id]===void 0)return;let D=i[P.id];for(let k in D){let L=D[k];for(let z in L){let G=L[z];for(let V in G)h(G[V].object),delete G[V];delete L[z]}}delete i[P.id]}function y(P){for(let D in i){let k=i[D];for(let L in k){let z=k[L];if(z[P.id]===void 0)continue;let G=z[P.id];for(let V in G)h(G[V].object),delete G[V];delete z[P.id]}}}function S(P){for(let D in i){let k=i[D],L=P.isInstancedMesh===!0?P.id:0,z=k[L];if(z!==void 0){for(let G in z){let V=z[G];for(let J in V)h(V[J].object),delete V[J];delete z[G]}delete k[L],Object.keys(k).length===0&&delete i[D]}}}function C(){A(),a=!0,r!==n&&(r=n,l(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function nv(s,t,e){let i;function n(c){i=c}function r(c,l){s.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(s.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function sv(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(y){return!(y!==Be&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===Vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Ue&&y!==Ri&&!S&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Bt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:M,maxSamples:b,samples:T}}function rv(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Bi,o=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!n||p===null||p.length===0||r&&!g)r?h(null):l();else{let x=r?0:i,_=x*4,M=m.clippingState||null;c.value=M,M=h(p,d,_,f);for(let b=0;b!==_;++b)M[b]=e[b];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,p!==!0||g===null){let m=f+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,M=f;_!==v;++_,M+=4)a.copy(u[_]).applyMatrix4(x,o),a.normal.toArray(g,M),g[M+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var aa=class extends fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Lr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new je(5,5,5),r=new gi({name:"CubemapFromEquirect",uniforms:rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qe,blending:es});r.uniforms.tEquirect.value=e;let a=new kt(n,r),o=e.minFilter;return e.minFilter===Ye&&(e.minFilter=ge),new zs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},kd=256,av=3,ov=20,lf=256,cf=16,lv=3,cv=new U,hv=new zt,qs=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new zs(1,10,null),this._boxMesh=new kt(new je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=cv}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(hv));let g=new zs(i,n,h);return g.position.copy(o),g.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(kd,Ld(t))}_fromTexture(t,e){t.mapping===ns||t.mapping===Vs?this._setSize(t.image.length===0?kd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Bd(t,!1,!1),i=Math.log2(t)-av;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Bd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ns||t.mapping===Vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=uv(),this._integrationMaterial=dv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/cf);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-lv)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(lf*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=fv());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function Bd(s,t,e){return new aa(s,{minFilter:Ye,generateMipmaps:t,type:Vi,colorSpace:Mr,depthBuffer:e})}function oa(s,t,e){return new gi({name:s,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:Qe,blending:es,depthTest:!1,depthWrite:!1})}function uv(){return oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lf}u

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
	`)}function dv(){return oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cf}},`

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
	`)}function fv(){return oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ov}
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
	`)}function zd(){return oa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hd(){return oa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function pv(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ro||f===Co)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new aa(p.height);return v.fromEquirectangularTexture(s,d),t.set(d,v),d.addEventListener("dispose",l),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Ro||f===Co,v=f===ns||f===Vs;if(p||v){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new qs(s)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return p&&x&&x.height>0||v&&x&&c(x)?(i===null&&(i=new qs(s)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Ro?d.mapping=ns:f===Co&&(d.mapping=Vs),d}function c(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function mv(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&yr("WebGLRenderer: "+i+" extension not supported."),n}}}function gv(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let g in v)t.update(v[g],s.ARRAY_BUFFER)}function u(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let x=v!==null?v.array.length:g.array.length/3-1,_=g.count>=65535?Ar:Er,M=new _(Math.ceil(x/3)*6,1),b=M.array;if(v!==null){let y=v.array;m=v.version;for(let S=0,C=0;S<x;S+=3){let A=y[S+0],P=y[S+1],D=y[S+2];b[C++]=A,b[C++]=P,b[C++]=P,b[C++]=D,b[C++]=D,b[C++]=A}}else{m=g.version;for(let y=0,S=0;y<x;y+=3){let C=y+0,A=y+1,P=y+2;b[S++]=C,b[S++]=A,b[S++]=A,b[S++]=P,b[S++]=P,b[S++]=C}}M.version=m;let T=r.get(p);T&&t.remove(T),r.set(p,M)}function d(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in n){let v=n[p].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function vv(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function l(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let v=0;for(let g=0;g<f;g++)v+=d[g];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function xv(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function yv(s,t,e){let i=new WeakMap,n=new ve;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let C=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let M=o.attributes.position.count*_,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*b*4*u),y=new Sr(T,M,b,u);y.type=Ri,y.needsUpdate=!0;let S=_*4;for(let A=0;A<u;A++){let P=g[A],D=m[A],k=x[A],L=M*b*4*A;for(let z=0;z<P.count;z++){let G=z*S;f===!0&&(n.fromBufferAttribute(P,z),T[L+G+0]=n.x,T[L+G+1]=n.y,T[L+G+2]=n.z,T[L+G+3]=0),p===!0&&(n.fromBufferAttribute(D,z),T[L+G+4]=n.x,T[L+G+5]=n.y,T[L+G+6]=n.z,T[L+G+7]=0),v===!0&&(n.fromBufferAttribute(k,z),T[L+G+8]=n.x,T[L+G+9]=n.y,T[L+G+10]=n.z,T[L+G+11]=k.itemSize===4?n.w:1)}}d={count:u,texture:y,size:new Yt(M,b)},i.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function _v(s,t,e,i,n){let r=new WeakMap;function a(l){let h=n.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Mv={[qc]:"LINEAR_TONE_MAPPING",[$c]:"REINHARD_TONE_MAPPING",[Yc]:"CINEON_TONE_MAPPING",[Zr]:"ACES_FILMIC_TONE_MAPPING",[Kc]:"AGX_TONE_MAPPING",[Jc]:"NEUTRAL_TONE_MAPPING",[Zc]:"CUSTOM_TONE_MAPPING"};function bv(s,t,e,i,n,r){let a=new fi(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new he;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let u=new uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new kt(h,u),f=new qr(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,x=null,_=[],M=!1;this.setSize=function(b,T){a.setSize(b,T),o!==null&&o.setSize(b,T),c!==null&&c.setSize(b,T);for(let y=0;y<_.length;y++){let S=_[y];S.setSize&&S.setSize(b,T)}},this.setEffects=function(b){_=b,M=_.length>0&&_[0].isRenderPass===!0;let T=a.width,y=a.height;_.length>0&&o===null&&(o=new fi(T,y,{type:Vi,depthBuffer:!1,stencilBuffer:!1}),c=new fi(T,y,{type:Vi,depthBuffer:!1,stencilBuffer:!1}));let S=n===!0&&_.some(C=>C.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&l===null&&(l=new gn(T,y),r===!0&&(l.format=vn,l.type=ss)),a.dispose(),a.depthTexture=S?l:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let C=0;C<_.length;C++){let A=_[C];A.setSize&&A.setSize(T,y),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(b,T){if(g||b.toneMapping===tn&&_.length===0)return!1;if(x=T,T!==null){let y=T.width,S=T.height;(a.width!==y||a.height!==S)&&this.setSize(y,S)}return M===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=tn,!0},this.hasRenderPass=function(){return M},this.end=function(b,T){b.toneMapping=m,g=!0;let y=a,S=o;for(let C=0;C<_.length;C++){let A=_[C];A.enabled!==!1&&(A.render(b,S,y,T),A.needsSwap!==!1&&(y=S,S=S===o?c:o))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,u.defines={},ee.getTransfer(p)===ue&&(u.defines.SRGB_TRANSFER="");let C=Mv[v];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,b.setRenderTarget(x),b.render(d,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var hf=new ai,uf=new gn(1,1),df=new Ir(1),ff=new Sr,pf=new oo,mf=new Lr,Gd=[],Vd=[],Wd=new Float32Array(16),Xd=new Float32Array(9),qd=new Float32Array(4);function $s(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Gd[n];if(r===void 0&&(r=new Float32Array(n),Gd[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ze(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function He(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function yl(s,t){let e=Vd[t];e===void 0&&(e=new Int32Array(t),Vd[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Sv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function wv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2fv(this.addr,t),He(e,t)}}function Tv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;s.uniform3fv(this.addr,t),He(e,t)}}function Ev(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4fv(this.addr,t),He(e,t)}}function Av(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;qd.set(i),s.uniformMatrix2fv(this.addr,!1,qd),He(e,i)}}function Rv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;Xd.set(i),s.uniformMatrix3fv(this.addr,!1,Xd),He(e,i)}}function Cv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;Wd.set(i),s.uniformMatrix4fv(this.addr,!1,Wd),He(e,i)}}function Lv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Pv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2iv(this.addr,t),He(e,t)}}function Iv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3iv(this.addr,t),He(e,t)}}function Dv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4iv(this.addr,t),He(e,t)}}function Nv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Fv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2uiv(this.addr,t),He(e,t)}}function Uv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3uiv(this.addr,t),He(e,t)}}function Ov(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4uiv(this.addr,t),He(e,t)}}function _l(s){return s.version===0&&(s.compareFunction=oh,s.needsUpdate=!0),s}function kv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=_l(uf):r=hf,e.setTexture2D(t||r,n)}function Bv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||pf,n)}function zv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=_l(df):r=mf,e.setTextureCube(t||r,n)}function Hv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||ff,n)}function Gv(s){switch(s){case 5126:return Sv;case 35664:return wv;case 35665:return Tv;case 35666:return Ev;case 35674:return Av;case 35675:return Rv;case 35676:return Cv;case 5124:case 35670:return Lv;case 35667:case 35671:return Pv;case 35668:case 35672:return Iv;case 35669:case 35673:return Dv;case 5125:return Nv;case 36294:return Fv;case 36295:return Uv;case 36296:return Ov;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return zv;case 36289:case 36303:case 36311:case 36292:return Hv}}function Vv(s,t){s.uniform1fv(this.addr,t)}function Wv(s,t){let e=$s(t,this.size,2);s.uniform2fv(this.addr,e)}function Xv(s,t){let e=$s(t,this.size,3);s.uniform3fv(this.addr,e)}function qv(s,t){let e=$s(t,this.size,4);s.uniform4fv(this.addr,e)}function $v(s,t){let e=$s(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Yv(s,t){let e=$s(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Zv(s,t){let e=$s(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Kv(s,t){s.uniform1iv(this.addr,t)}function Jv(s,t){s.uniform2iv(this.addr,t)}function jv(s,t){s.uniform3iv(this.addr,t)}function Qv(s,t){s.uniform4iv(this.addr,t)}function tx(s,t){s.uniform1uiv(this.addr,t)}function ex(s,t){s.uniform2uiv(this.addr,t)}function ix(s,t){s.uniform3uiv(this.addr,t)}function nx(s,t){s.uniform4uiv(this.addr,t)}function sx(s,t,e){let i=this.cache,n=t.length,r=yl(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),He(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=_l(uf):a=hf;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function rx(s,t,e){let i=this.cache,n=t.length,r=yl(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||pf,r[a])}function ax(s,t,e){let i=this.cache,n=t.length,r=yl(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),He(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=_l(df):a=mf;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function ox(s,t,e){let i=this.cache,n=t.length,r=yl(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||ff,r[a])}function lx(s){switch(s){case 5126:return Vv;case 35664:return Wv;case 35665:return Xv;case 35666:return qv;case 35674:return $v;case 35675:return Yv;case 35676:return Zv;case 5124:case 35670:return Kv;case 35667:case 35671:return Jv;case 35668:case 35672:return jv;case 35669:case 35673:return Qv;case 5125:return tx;case 36294:return ex;case 36295:return ix;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return ox}}var bh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Gv(e.type)}},Sh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lx(e.type)}},wh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},_h=/(\w+)(\])?(\[|\.)?/g;function $d(s,t){s.seq.push(t),s.map[t.id]=t}function cx(s,t,e){let i=s.name,n=i.length;for(_h.lastIndex=0;;){let r=_h.exec(i),a=_h.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===n){$d(e,l===void 0?new bh(o,s,t):new Sh(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new wh(o),$d(e,u)),e=u}}}var Xs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);cx(o,c,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Yd(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var hx=37297,ux=0;function dx(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Zd=new Xt;function fx(s){ee._getMatrix(Zd,ee.workingColorSpace,s);let t=`mat3( ${Zd.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(s)){case br:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Kd(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+dx(s.getShaderSource(t),o)}else return r}function px(s,t){let e=fx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mx={[qc]:"Linear",[$c]:"Reinhard",[Yc]:"Cineon",[Zr]:"ACESFilmic",[Kc]:"AgX",[Jc]:"Neutral",[Zc]:"Custom"};function gx(s,t){let e=mx[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vl=new U;function vx(){ee.getLuminanceCoefficients(vl);let s=vl.x.toFixed(4),t=vl.y.toFixed(4),e=vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function yx(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function _x(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ra(s){return s!==""}function Jd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Th(s){return s.replace(Mx,bx)}function bx(s,t){let e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Th(e)}var Sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(s){return s.replace(Sx,wx)}function wx(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function tf(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Tx={[ts]:"SHADOWMAP_TYPE_PCF",[Hs]:"SHADOWMAP_TYPE_VSM"};function Ex(s){return Tx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ax={[Vs]:"ENVMAP_MODE_REFRACTION"};function Rx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Ax[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cx={[Xc]:"ENVMAP_BLENDING_MULTIPLY",[pd]:"ENVMAP_BLENDING_MIX",[md]:"ENVMAP_BLENDING_ADD"};function Lx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Cx[s.combine]||"ENVMAP_BLENDING_NONE"}function Px(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Ex(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Rx(e),u=Lx(e),d=xx(e),f=yx(r),p=n.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ra).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ra).join(`
`),g.length>0&&(g+=`
`)):(v=[tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),g=[tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==tn?"#define TONE_MAPPING":"",e.toneMapping!==tn?Kt.tonemapping_pars_fragment:"",e.toneMapping!==tn?gx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,px("linearToOutputTexel",e.outputColorSpace),vx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ra).join(`
`)),a=Th(a),a=Jd(a,e),a=jd(a,e),o=Th(o),o=Jd(o,e),o=jd(o,e),a=Qd(a),o=Qd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+v+a,_=m+g+o,M=Yd(n,n.VERTEX_SHADER,x),b=Yd(n,n.FRAGMENT_SHADER,_);n.attachShader(p,M),n.attachShader(p,b),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function T(A){if(s.debug.checkShaderErrors){let P=n.getProgramInfoLog(p)||"",D=n.getShaderInfoLog(M)||"",k=n.getShaderInfoLog(b)||"",L=P.trim(),z=D.trim(),G=k.trim(),V=!0,J=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,M,b);else{let H=Kd(n,M,"vertex"),q=Kd(n,b,"fragment");Wt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+H+`
`+q)}else L!==""?Bt("WebGLProgram: Program Info Log:",L):(z===""||G==="")&&(J=!1);J&&(A.diagnostics={runnable:V,programLog:L,vertexShader:{log:z,prefix:v},fragmentShader:{log:G,prefix:g}})}n.deleteShader(M),n.deleteShader(b),y=new Xs(n,p),S=_x(n,p)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(p,hx)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ux++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=b,this}var Ix=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ah(t),e.set(t,i)),i}},Ah=class{constructor(t){this.id=Ix++,this.code=t,this.usedTimes=0}};function Dx(s){return s===Un||s===ea||s===ia}function Nx(s,t,e,i,n,r){let a=new wr,o=new Eh,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,S,C,A,P,D){let k=A.fog,L=P.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,V=t.get(y.envMap||z,G),J=d[y.type],H=i.precision;y.precision!==null&&(H=i.getMaxPrecision(y.precision),H!==y.precision&&Bt("WebGLProgram.getParameters:",y.precision,"not supported, using",H,"instead."));let q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,tt=q!==void 0?q.length:0,at=0;L.morphAttributes.position!==void 0&&(at=1),L.morphAttributes.normal!==void 0&&(at=2),L.morphAttributes.color!==void 0&&(at=3);let Dt,W,I,xt;if(J){let mt=nn[J];Dt=mt.vertexShader,W=mt.fragmentShader}else{Dt=y.vertexShader,W=y.fragmentShader;let mt=o.getVertexShaderStage(y),$t=o.getFragmentShaderStage(y);o.update(y,mt,$t),I=mt.id,xt=$t.id}let Et=s.getRenderTarget(),ht=s.state.buffers.depth.getReversed(),et=P.isInstancedMesh===!0,yt=P.isBatchedMesh===!0,Rt=!!y.map,Ot=!!y.matcap,jt=!!V,Ht=jt&&V.isPMREMTexture===!0,Te=!!y.aoMap,fe=!!y.lightMap,We=!!y.bumpMap&&y.wireframe===!1,ye=!!y.normalMap,pe=!!y.displacementMap,se=!!y.emissiveMap,De=!!y.metalnessMap,ti=!!y.roughnessMap,ei=y.anisotropy>0,B=y.clearcoat>0,Oe=y.diffuseRoughness>0,re=y.dispersion>0,ae=y.retroreflectivity>0,gt=y.iridescence>0,_e=y.sheen>0,Nt=y.transmission>0,Lt=ei&&!!y.anisotropyMap,R=B&&!!y.clearcoatMap,w=B&&!!y.clearcoatNormalMap,X=B&&!!y.clearcoatRoughnessMap,ut=Oe&&!!y.diffuseRoughnessMap,rt=gt&&!!y.iridescenceMap,dt=gt&&!!y.iridescenceThicknessMap,vt=_e&&!!y.sheenColorMap,Q=_e&&!!y.sheenRoughnessMap,nt=!!y.specularMap,ft=!!y.specularColorMap,N=!!y.specularIntensityMap,st=Nt&&!!y.transmissionMap,it=Nt&&!!y.thicknessMap,F=!!y.gradientMap,K=!!y.alphaMap,Y=y.alphaTest>0,ct=!!y.alphaHash,bt=!!y.extensions,ot=tn;y.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(ot=s.toneMapping);let Ft=Ht?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,At={shaderID:J,shaderType:y.type,shaderName:y.name,vertexShader:Dt,fragmentShader:W,defines:y.defines,customVertexShaderID:I,customFragmentShaderID:xt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:H,batching:yt,batchingColor:yt&&P._colorsTexture!==null,instancing:et,instancingColor:et&&P.instanceColor!==null,instancingMorph:et&&P.morphTexture!==null,outputColorSpace:Et===null?s.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Rt,matcap:Ot,envMap:jt,envMapMode:jt&&V.mapping,envMapPMREM:Ht,envMapMaxLod:Ht?Ft.length-1:null,envMapSize:Ht?Ft[0].width:null,aoMap:Te,lightMap:fe,bumpMap:We,normalMap:ye,displacementMap:pe,emissiveMap:se,normalMapObjectSpace:ye&&y.normalMapType===xd,normalMapTangentSpace:ye&&y.normalMapType===fl,packedNormalMap:ye&&y.normalMapType===fl&&Dx(y.normalMap.format),metalnessMap:De,roughnessMap:ti,anisotropy:ei,anisotropyMap:Lt,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:Oe,diffuseRoughnessMap:ut,dispersion:re,retroreflection:ae,iridescence:gt,iridescenceMap:rt,iridescenceThicknessMap:dt,sheen:_e,sheenColorMap:vt,sheenRoughnessMap:Q,specularMap:nt,specularColorMap:ft,specularIntensityMap:N,transmission:Nt,transmissionMap:st,thicknessMap:it,gradientMap:F,opaque:y.transparent===!1&&y.blending===Gs&&y.alphaToCoverage===!1,alphaMap:K,alphaTest:Y,alphaHash:ct,combine:y.combine,mapUv:Rt&&f(y.map.channel),aoMapUv:Te&&f(y.aoMap.channel),lightMapUv:fe&&f(y.lightMap.channel),bumpMapUv:We&&f(y.bumpMap.channel),normalMapUv:ye&&f(y.normalMap.channel),displacementMapUv:pe&&f(y.displacementMap.channel),emissiveMapUv:se&&f(y.emissiveMap.channel),metalnessMapUv:De&&f(y.metalnessMap.channel),roughnessMapUv:ti&&f(y.roughnessMap.channel),anisotropyMapUv:Lt&&f(y.anisotropyMap.channel),clearcoatMapUv:R&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(y.sheenRoughnessMap.channel),specularMapUv:nt&&f(y.specularMap.channel),specularColorMapUv:ft&&f(y.specularColorMap.channel),specularIntensityMapUv:N&&f(y.specularIntensityMap.channel),transmissionMapUv:st&&f(y.transmissionMap.channel),thicknessMapUv:it&&f(y.thicknessMap.channel),alphaMapUv:K&&f(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ye||ei),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(Rt||K),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&ye===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:at,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:ot,decodeVideoTexture:Rt&&y.map.isVideoTexture===!0&&ee.getTransfer(y.map.colorSpace)===ue,decodeVideoTextureEmissive:se&&y.emissiveMap.isVideoTexture===!0&&ee.getTransfer(y.emissiveMap.colorSpace)===ue,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===li,flipSided:y.side===Qe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:bt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&y.extensions.multiDraw===!0||yt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function v(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)S.push(C),S.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(g(S,y),m(S,y),S.push(s.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function g(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function m(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function x(y){let S=d[y.type],C;if(S){let A=nn[S];C=ml.clone(A.uniforms)}else C=y.uniforms;return C}function _(y,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new Px(s,S,y,n),l.push(C),h.set(S,C)),C}function M(y){if(--y.usedTimes===0){let S=l.indexOf(y);l[S]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function b(y){o.remove(y)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:_,releaseProgram:M,releaseShaderCache:b,programs:l,dispose:T}}function Fx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Ux(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function ef(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function nf(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,v,g,m){let x=s[t];return x===void 0?(x={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},s[t]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=p,x.materialVariant=a(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=g,x.group=m),t++,x}function c(d,f,p,v,g,m,x){x.reversedDepth===!0&&(g=-g);let _=o(d,f,p,v,g,m);p.transmission>0?i.push(_):p.transparent===!0?n.push(_):e.push(_)}function l(d,f,p,v,g,m){let x=o(d,f,p,v,g,m);p.transmission>0?i.unshift(x):p.transparent===!0?n.unshift(x):e.unshift(x)}function h(d,f){e.length>1&&e.sort(d||Ux),i.length>1&&i.sort(f||ef),n.length>1&&n.sort(f||ef)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:c,unshift:l,finish:u,sort:h}}function Ox(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new nf,s.set(i,[a])):n>=r.length?(a=new nf,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function kx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new zt};break;case"SpotLight":e={position:new U,direction:new U,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function Bx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var zx=0;function Hx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Gx(s){let t=new kx,e=Bx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let n=new U,r=new de,a=new de;function o(l){let h=0,u=0,d=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,x=0,_=0,M=0,b=0,T=0,y=0,S=0,C=0,A=0;l.sort(Hx);for(let D=0,k=l.length;D<k;D++){let L=l[D],z=L.color,G=L.intensity,V=L.distance,J=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Un?J=L.shadow.map.texture:J=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*G,u+=z.g*G,d+=z.b*G;else if(L.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(L.sh.coefficients[H],G);A++}else if(L.isSunLight){let H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,tt=e.get(L);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[p]=tt,i.sunShadowMap[p]=J;let at=q.getViewportCount();for(let Dt=0;Dt<at;Dt++)i.sunShadowMatrix[v+Dt]=q.getMatrix(Dt),i.sunShadowCascade[v+Dt]=q._cascadeData[Dt];v+=at,p++}i.sun[f]=H,f++}else if(L.isDirectionalLight){let H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,tt=e.get(L);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,i.directionalShadow[g]=tt,i.directionalShadowMap[g]=J,i.directionalShadowMatrix[g]=L.shadow.matrix,b++}i.directional[g]=H,g++}else if(L.isSpotLight){let H=t.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(z).multiplyScalar(G),H.distance=V,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,i.spot[x]=H;let q=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,q.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[x]=q.matrix,L.castShadow){let tt=e.get(L);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,i.spotShadow[x]=tt,i.spotShadowMap[x]=J,y++}x++}else if(L.isRectAreaLight){let H=t.get(L);H.color.copy(z).multiplyScalar(G),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),i.rectArea[_]=H,_++}else if(L.isPointLight){let H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){let q=L.shadow,tt=e.get(L);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,tt.shadowCameraNear=q.camera.near,tt.shadowCameraFar=q.camera.far,i.pointShadow[m]=tt,i.pointShadowMap[m]=J,i.pointShadowMatrix[m]=L.shadow.matrix,T++}i.point[m]=H,m++}else if(L.isHemisphereLight){let H=t.get(L);H.skyColor.copy(L.color).multiplyScalar(G),H.groundColor.copy(L.groundColor).multiplyScalar(G),i.hemi[M]=H,M++}}_>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.sunLength!==f||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==_||P.hemiLength!==M||P.numSunShadows!==p||P.numDirectionalShadows!==b||P.numPointShadows!==T||P.numSpotShadows!==y||P.numSpotMaps!==S||P.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=g,i.spot.length=x,i.rectArea.length=_,i.point.length=m,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,P.sunLength=f,P.directionalLength=g,P.pointLength=m,P.spotLength=x,P.rectAreaLength=_,P.hemiLength=M,P.numSunShadows=p,P.numDirectionalShadows=b,P.numPointShadows=T,P.numSpotShadows=y,P.numSpotMaps=S,P.numLightProbes=A,i.version=zx++)}function c(l,h){let u=0,d=0,f=0,p=0,v=0,g=0,m=h.matrixWorldInverse;for(let x=0,_=l.length;x<_;x++){let M=l[x];if(M.isSunLight){let b=i.sun[u];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(m),d++}else if(M.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let b=i.rectArea[v];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let b=i.point[f];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let b=i.hemi[g];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function sf(s){let t=new Gx(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function c(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Vx(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new sf(s),t.set(n,[o])):r>=a.length?(o=new sf(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xx=`uniform sampler2D shadow_pass;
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
}`,qx=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],$x=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],rf=new de,sa=new U,Mh=new U;function Yx(s,t,e){let i=new Ln,n=new Yt,r=new Yt,a=new ve,o=new fo,c=new po,l={},h=e.maxTextureSize,u={[Nn]:Qe,[Qe]:Nn,[li]:li},d=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:Wx,fragmentShader:Xx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new he;p.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new kt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ts;let m=this.type;this.render=function(T,y,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Zu&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ts);let C=s.getRenderTarget(),A=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),D=s.state;D.setBlending(es),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let k=m!==this.type;k&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=T.length;L<z;L++){let G=T[L],V=G.shadow;if(V===void 0){Bt("WebGLShadowMap:",G,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let J=V.getFrameExtents();n.multiply(J),r.copy(V.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/J.x),n.x=r.x*J.x,V.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/J.y),n.y=r.y*J.y,V.mapSize.y=r.y));let H=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=H,V.map===null||k===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Hs){if(G.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new fi(n.x,n.y,{format:Un,type:Vi,minFilter:ge,magFilter:ge,generateMipmaps:!1}),V.map.texture.name=G.name+".shadowMap",V.map.depthTexture=new gn(n.x,n.y,Ri),V.map.depthTexture.name=G.name+".shadowMapDepth",V.map.depthTexture.format=un,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=$e,V.map.depthTexture.magFilter=$e}else G.isPointLight?(V.map=new aa(n.x),V.map.depthTexture=new Ir(n.x,Gi)):(V.map=new fi(n.x,n.y),V.map.depthTexture=new gn(n.x,n.y,Gi)),V.map.depthTexture.name=G.name+".shadowMap",V.map.depthTexture.format=un,this.type===ts?(V.map.depthTexture.compareFunction=H?ah:rh,V.map.depthTexture.minFilter=ge,V.map.depthTexture.magFilter=ge):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=$e,V.map.depthTexture.magFilter=$e);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==n.x||V.map.height!==n.y)&&V.map.setSize(n.x,n.y);let q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();G.isPointLight!==!0&&V.updateMatrices(G,S);let tt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let at=0;at<q;at++){let Dt=V.getCamera(at);if(G.isPointLight){let W=V.camera,I=V.matrix,xt=G.distance||W.far;xt!==W.far&&(W.far=xt,W.updateProjectionMatrix()),sa.setFromMatrixPosition(G.matrixWorld),W.position.copy(sa),Mh.copy(W.position),Mh.add(qx[at]),W.up.copy($x[at]),W.lookAt(Mh),W.updateMatrixWorld(),I.makeTranslation(-sa.x,-sa.y,-sa.z),rf.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),V._frustum.setFromProjectionMatrix(rf,W.coordinateSystem,W.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,at),s.clear();else{at===0&&(s.setRenderTarget(V.map),s.clear());let W=V.getViewport(at);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),D.viewport(a)}i=V.getFrustum(at),M(y,S,Dt,G,tt,this.type)}V.isPointLightShadow!==!0&&this.type===Hs&&x(V,S),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(C,A,P)};function x(T,y){let S=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new fi(n.x,n.y,{format:Un,type:Vi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(y,null,S,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(y,null,S,f,v,null)}function _(T,y,S,C){let A=null,P=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)A=P;else if(A=S.isPointLight===!0?c:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let D=A.uuid,k=y.uuid,L=l[D];L===void 0&&(L={},l[D]=L);let z=L[k];z===void 0&&(z=A.clone(),L[k]=z,y.addEventListener("dispose",b)),A=z}if(A.visible=y.visible,A.wireframe=y.wireframe,C===Hs?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:u[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=s.properties.get(A);D.light=S}return A}function M(T,y,S,C,A,P){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===Hs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let L=t.update(T),z=T.material;if(Array.isArray(z)){let G=L.groups;for(let V=0,J=G.length;V<J;V++){let H=G[V],q=z[H.materialIndex];if(q&&q.visible){let tt=_(T,q,C,P);T.onBeforeShadow(s,T,y,S,L,tt,H),s.renderBufferDirect(S,null,L,tt,T,H),T.onAfterShadow(s,T,y,S,L,tt,H)}}}else if(z.visible){let G=_(T,z,C,P);T.onBeforeShadow(s,T,y,S,L,G,null),s.renderBufferDirect(S,null,L,G,T,null),T.onAfterShadow(s,T,y,S,L,G,null)}}let k=T.children;for(let L=0,z=k.length;L<z;L++)M(k[L],y,S,C,A,P)}function b(T){T.target.removeEventListener("dispose",b);for(let S in l){let C=l[S],A=T.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function Zx(s,t){function e(){let N=!1,st=new ve,it=null,F=new ve(0,0,0,0);return{setMask:function(K){it!==K&&!N&&(s.colorMask(K,K,K,K),it=K)},setLocked:function(K){N=K},setClear:function(K,Y,ct,bt,ot){ot===!0&&(K*=bt,Y*=bt,ct*=bt),st.set(K,Y,ct,bt),F.equals(st)===!1&&(s.clearColor(K,Y,ct,bt),F.copy(st))},reset:function(){N=!1,it=null,F.set(-1,0,0,0)}}}function i(){let N=!1,st=!1,it=null,F=null,K=null;return{setReversed:function(Y){if(st!==Y){let ct=t.get("EXT_clip_control");Y?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT),st=Y;let bt=K;K=null,this.setClear(bt)}},getReversed:function(){return st},setTest:function(Y){Y?ht(s.DEPTH_TEST):et(s.DEPTH_TEST)},setMask:function(Y){it!==Y&&!N&&(s.depthMask(Y),it=Y)},setFunc:function(Y){if(st&&(Y=Cd[Y]),F!==Y){switch(Y){case Za:s.depthFunc(s.NEVER);break;case Ka:s.depthFunc(s.ALWAYS);break;case Ja:s.depthFunc(s.LESS);break;case Ls:s.depthFunc(s.LEQUAL);break;case ja:s.depthFunc(s.EQUAL);break;case Qa:s.depthFunc(s.GEQUAL);break;case to:s.depthFunc(s.GREATER);break;case eo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}F=Y}},setLocked:function(Y){N=Y},setClear:function(Y){K!==Y&&(K=Y,st&&(Y=1-Y),s.clearDepth(Y))},reset:function(){N=!1,it=null,F=null,K=null,st=!1}}}function n(){let N=!1,st=null,it=null,F=null,K=null,Y=null,ct=null,bt=null,ot=null;return{setTest:function(Ft){N||(Ft?ht(s.STENCIL_TEST):et(s.STENCIL_TEST))},setMask:function(Ft){st!==Ft&&!N&&(s.stencilMask(Ft),st=Ft)},setFunc:function(Ft,At,mt){(it!==Ft||F!==At||K!==mt)&&(s.stencilFunc(Ft,At,mt),it=Ft,F=At,K=mt)},setOp:function(Ft,At,mt){(Y!==Ft||ct!==At||bt!==mt)&&(s.stencilOp(Ft,At,mt),Y=Ft,ct=At,bt=mt)},setLocked:function(Ft){N=Ft},setClear:function(Ft){ot!==Ft&&(s.clearStencil(Ft),ot=Ft)},reset:function(){N=!1,st=null,it=null,F=null,K=null,Y=null,ct=null,bt=null,ot=null}}}let r=new e,a=new i,o=new n,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],v=null,g=!1,m=null,x=null,_=null,M=null,b=null,T=null,y=null,S=new zt(0,0,0),C=0,A=!1,P=null,D=null,k=null,L=null,z=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,J=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=J>=2);let q=null,tt={},at=s.getParameter(s.SCISSOR_BOX),Dt=s.getParameter(s.VIEWPORT),W=new ve().fromArray(at),I=new ve().fromArray(Dt);function xt(N,st,it,F){let K=new Uint8Array(4),Y=s.createTexture();s.bindTexture(N,Y),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ct=0;ct<it;ct++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(st,0,s.RGBA,1,1,F,0,s.RGBA,s.UNSIGNED_BYTE,K):s.texImage2D(st+ct,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,K);return Y}let Et={};Et[s.TEXTURE_2D]=xt(s.TEXTURE_2D,s.TEXTURE_2D,1),Et[s.TEXTURE_CUBE_MAP]=xt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[s.TEXTURE_2D_ARRAY]=xt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Et[s.TEXTURE_3D]=xt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(s.DEPTH_TEST),a.setFunc(Ls),We(!1),ye(Bc),ht(s.CULL_FACE),Te(es);function ht(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function et(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function yt(N,st){return d[N]!==st?(s.bindFramebuffer(N,st),d[N]=st,N===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=st),N===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=st),!0):!1}function Rt(N,st){let it=p,F=!1;if(N){it=f.get(st),it===void 0&&(it=[],f.set(st,it));let K=N.textures;if(it.length!==K.length||it[0]!==s.COLOR_ATTACHMENT0){for(let Y=0,ct=K.length;Y<ct;Y++)it[Y]=s.COLOR_ATTACHMENT0+Y;it.length=K.length,F=!0}}else it[0]!==s.BACK&&(it[0]=s.BACK,F=!0);F&&s.drawBuffers(it)}function Ot(N){return v!==N?(s.useProgram(N),v=N,!0):!1}let jt={[is]:s.FUNC_ADD,[Ju]:s.FUNC_SUBTRACT,[ju]:s.FUNC_REVERSE_SUBTRACT};jt[Qu]=s.MIN,jt[td]=s.MAX;let Ht={[ed]:s.ZERO,[id]:s.ONE,[nd]:s.SRC_COLOR,[Vc]:s.SRC_ALPHA,[cd]:s.SRC_ALPHA_SATURATE,[od]:s.DST_COLOR,[rd]:s.DST_ALPHA,[sd]:s.ONE_MINUS_SRC_COLOR,[Wc]:s.ONE_MINUS_SRC_ALPHA,[ld]:s.ONE_MINUS_DST_COLOR,[ad]:s.ONE_MINUS_DST_ALPHA,[hd]:s.CONSTANT_COLOR,[ud]:s.ONE_MINUS_CONSTANT_COLOR,[dd]:s.CONSTANT_ALPHA,[fd]:s.ONE_MINUS_CONSTANT_ALPHA};function Te(N,st,it,F,K,Y,ct,bt,ot,Ft){if(N===es){g===!0&&(et(s.BLEND),g=!1);return}if(g===!1&&(ht(s.BLEND),g=!0),N!==Ku){if(N!==m||Ft!==A){if((x!==is||b!==is)&&(s.blendEquation(s.FUNC_ADD),x=is,b=is),Ft)switch(N){case Gs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zc:s.blendFunc(s.ONE,s.ONE);break;case Hc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Gc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Wt("WebGLState: Invalid blending: ",N);break}else switch(N){case Gs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Hc:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gc:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",N);break}_=null,M=null,T=null,y=null,S.set(0,0,0),C=0,m=N,A=Ft}return}K=K||st,Y=Y||it,ct=ct||F,(st!==x||K!==b)&&(s.blendEquationSeparate(jt[st],jt[K]),x=st,b=K),(it!==_||F!==M||Y!==T||ct!==y)&&(s.blendFuncSeparate(Ht[it],Ht[F],Ht[Y],Ht[ct]),_=it,M=F,T=Y,y=ct),(bt.equals(S)===!1||ot!==C)&&(s.blendColor(bt.r,bt.g,bt.b,ot),S.copy(bt),C=ot),m=N,A=!1}function fe(N,st){N.side===li?et(s.CULL_FACE):ht(s.CULL_FACE);let it=N.side===Qe;st&&(it=!it),We(it),N.blending===Gs&&N.transparent===!1?Te(es):Te(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let F=N.stencilWrite;o.setTest(F),F&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),se(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):et(s.SAMPLE_ALPHA_TO_COVERAGE)}function We(N){P!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),P=N)}function ye(N){N!==$u?(ht(s.CULL_FACE),N!==D&&(N===Bc?s.cullFace(s.BACK):N===Yu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):et(s.CULL_FACE),D=N}function pe(N){N!==k&&(V&&s.lineWidth(N),k=N)}function se(N,st,it){N?(ht(s.POLYGON_OFFSET_FILL),(L!==st||z!==it)&&(L=st,z=it,a.getReversed()&&(st=-st,it=-it),s.polygonOffset(st,it))):et(s.POLYGON_OFFSET_FILL)}function De(N){N?ht(s.SCISSOR_TEST):et(s.SCISSOR_TEST)}function ti(N){N===void 0&&(N=s.TEXTURE0+G-1),q!==N&&(s.activeTexture(N),q=N)}function ei(N,st,it){it===void 0&&(q===null?it=s.TEXTURE0+G-1:it=q);let F=tt[it];F===void 0&&(F={type:void 0,texture:void 0},tt[it]=F),(F.type!==N||F.texture!==st)&&(q!==it&&(s.activeTexture(it),q=it),s.bindTexture(N,st||Et[N]),F.type=N,F.texture=st)}function B(){let N=tt[q];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Oe(){try{s.compressedTexImage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function re(){try{s.compressedTexImage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function ae(){try{s.texSubImage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function gt(){try{s.texSubImage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function _e(){try{s.compressedTexSubImage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function Nt(){try{s.compressedTexSubImage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function Lt(){try{s.texStorage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function R(){try{s.texStorage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function w(){try{s.texImage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function X(){try{s.texImage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function ut(N){return u[N]!==void 0?u[N]:s.getParameter(N)}function rt(N,st){u[N]!==st&&(s.pixelStorei(N,st),u[N]=st)}function dt(N){W.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),W.copy(N))}function vt(N){I.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),I.copy(N))}function Q(N,st){let it=l.get(st);it===void 0&&(it=new WeakMap,l.set(st,it));let F=it.get(N);F===void 0&&(F=s.getUniformBlockIndex(st,N.name),s.uniformBlockBinding(st,F,F),it.set(N,F))}function nt(N,st,it){let K=l.get(st).get(N);c[K]!==it&&(s.bindBufferBase(s.UNIFORM_BUFFER,K,it),c[K]=it)}function ft(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,tt={},d={},c={},f=new WeakMap,p=[],v=null,g=!1,m=null,x=null,_=null,M=null,b=null,T=null,y=null,S=new zt(0,0,0),C=0,A=!1,P=null,D=null,k=null,L=null,z=null,W.set(0,0,s.canvas.width,s.canvas.height),I.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:et,bindFramebuffer:yt,drawBuffers:Rt,useProgram:Ot,setBlending:Te,setMaterial:fe,setFlipSided:We,setCullFace:ye,setLineWidth:pe,setPolygonOffset:se,setScissorTest:De,activeTexture:ti,bindTexture:ei,unbindTexture:B,compressedTexImage2D:Oe,compressedTexImage3D:re,texImage2D:w,texImage3D:X,pixelStorei:rt,getParameter:ut,updateUBOMapping:Q,uniformBlockBinding:nt,texStorage2D:Lt,texStorage3D:R,texSubImage2D:ae,texSubImage3D:gt,compressedTexSubImage2D:_e,compressedTexSubImage3D:Nt,scissor:dt,viewport:vt,reset:ft}}function Kx(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Yt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return g?new OffscreenCanvas(R,w):Is("canvas")}function x(R,w,X){let ut=1,rt=Lt(R);if((rt.width>X||rt.height>X)&&(ut=X/Math.max(rt.width,rt.height)),ut<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let dt=Math.floor(ut*rt.width),vt=Math.floor(ut*rt.height);d===void 0&&(d=m(dt,vt));let Q=w?m(dt,vt):d;return Q.width=dt,Q.height=vt,Q.getContext("2d").drawImage(R,0,0,dt,vt),Bt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+dt+"x"+vt+")."),Q}else return"data"in R&&Bt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),R;return R}function _(R){return R.generateMipmaps}function M(R){s.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(R,w,X,ut,rt,dt=!1){if(R!==null){if(s[R]!==void 0)return s[R];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let vt;ut&&(vt=t.get("EXT_texture_norm16"),vt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=w;if(w===s.RED&&(X===s.FLOAT&&(Q=s.R32F),X===s.HALF_FLOAT&&(Q=s.R16F),X===s.UNSIGNED_BYTE&&(Q=s.R8),X===s.UNSIGNED_SHORT&&vt&&(Q=vt.R16_EXT),X===s.SHORT&&vt&&(Q=vt.R16_SNORM_EXT)),w===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.R8UI),X===s.UNSIGNED_SHORT&&(Q=s.R16UI),X===s.UNSIGNED_INT&&(Q=s.R32UI),X===s.BYTE&&(Q=s.R8I),X===s.SHORT&&(Q=s.R16I),X===s.INT&&(Q=s.R32I)),w===s.RG&&(X===s.FLOAT&&(Q=s.RG32F),X===s.HALF_FLOAT&&(Q=s.RG16F),X===s.UNSIGNED_BYTE&&(Q=s.RG8),X===s.UNSIGNED_SHORT&&vt&&(Q=vt.RG16_EXT),X===s.SHORT&&vt&&(Q=vt.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RG8UI),X===s.UNSIGNED_SHORT&&(Q=s.RG16UI),X===s.UNSIGNED_INT&&(Q=s.RG32UI),X===s.BYTE&&(Q=s.RG8I),X===s.SHORT&&(Q=s.RG16I),X===s.INT&&(Q=s.RG32I)),w===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),X===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),X===s.UNSIGNED_INT&&(Q=s.RGB32UI),X===s.BYTE&&(Q=s.RGB8I),X===s.SHORT&&(Q=s.RGB16I),X===s.INT&&(Q=s.RGB32I)),w===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),X===s.UNSIGNED_INT&&(Q=s.RGBA32UI),X===s.BYTE&&(Q=s.RGBA8I),X===s.SHORT&&(Q=s.RGBA16I),X===s.INT&&(Q=s.RGBA32I)),w===s.RGB&&(X===s.UNSIGNED_SHORT&&vt&&(Q=vt.RGB16_EXT),X===s.SHORT&&vt&&(Q=vt.RGB16_SNORM_EXT),X===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),w===s.RGBA){let nt=dt?br:ee.getTransfer(rt);X===s.FLOAT&&(Q=s.RGBA32F),X===s.HALF_FLOAT&&(Q=s.RGBA16F),X===s.UNSIGNED_BYTE&&(Q=nt===ue?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT&&vt&&(Q=vt.RGBA16_EXT),X===s.SHORT&&vt&&(Q=vt.RGBA16_SNORM_EXT),X===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(R,w){let X;return R?w===null||w===Gi||w===ss?X=s.DEPTH24_STENCIL8:w===Ri?X=s.DEPTH32F_STENCIL8:w===Ws&&(X=s.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Gi||w===ss?X=s.DEPTH_COMPONENT24:w===Ri?X=s.DEPTH_COMPONENT32F:w===Ws&&(X=s.DEPTH_COMPONENT16),X}function S(R,w){return _(R)===!0||R.isFramebufferTexture&&R.minFilter!==$e&&R.minFilter!==ge?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){let w=new WeakRef(R);i.get(R).__ref=w,p.add(w),v.register(R,w,w)}function A(R){let w=i.get(R).__ref;w!==void 0&&(p.delete(w),v.unregister(w))}function P(R){k(R.target)}function D(R){L(R.target)}function k(R){R.removeEventListener("dispose",P),A(R),G(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function L(R){R.removeEventListener("dispose",D),A(R),J(R)}function z(){for(let R of p){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):k(w))}p.clear(),u.clear()}function G(R){let w=i.get(R);if(w.__webglInit===void 0)return;let X=R.source,ut=f.get(X);if(ut){let rt=ut[w.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&V(R),Object.keys(ut).length===0&&f.delete(X)}i.remove(R)}function V(R){let w=i.get(R);s.deleteTexture(w.__webglTexture);let X=R.source,ut=f.get(X);delete ut[w.__cacheKey],a.memory.textures--}function J(R){let w=i.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let X=R.depthTexture;if(X&&X.renderTarget===R&&k(X),R.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(w.__webglFramebuffer[rt]))for(let dt=0;dt<w.__webglFramebuffer[rt].length;dt++)s.deleteFramebuffer(w.__webglFramebuffer[rt][dt]);else s.deleteFramebuffer(w.__webglFramebuffer[rt]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[rt])}else{if(Array.isArray(w.__webglFramebuffer))for(let rt=0;rt<w.__webglFramebuffer.length;rt++)s.deleteFramebuffer(w.__webglFramebuffer[rt]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let rt=0;rt<w.__webglColorRenderbuffer.length;rt++)w.__webglColorRenderbuffer[rt]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[rt]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ut=R.textures;for(let rt=0,dt=ut.length;rt<dt;rt++){let vt=i.get(ut[rt]);vt.__webglTexture&&(s.deleteTexture(vt.__webglTexture),a.memory.textures--),i.remove(ut[rt])}i.remove(R)}let H=0;function q(){H=0}function tt(){return H}function at(R){H=R}function Dt(){let R=H;return R>=n.maxTextures&&Bt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),H+=1,R}function W(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function I(R,w){let X=i.get(R);if(R.isVideoTexture&&_e(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let ut=R.image;if(ut===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(X,R,w);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+w)}function xt(R,w){let X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){fe(X,R,w);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+w)}function Et(R,w){let X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){fe(X,R,w);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+w)}function ht(R,w){let X=i.get(R);if(R.version>0&&X.__version!==R.version){We(X,R,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+w)}let et={[Rn]:s.REPEAT,[di]:s.CLAMP_TO_EDGE,[io]:s.MIRRORED_REPEAT},yt={[$e]:s.NEAREST,[gd]:s.NEAREST_MIPMAP_NEAREST,[Kr]:s.NEAREST_MIPMAP_LINEAR,[ge]:s.LINEAR,[Lo]:s.LINEAR_MIPMAP_NEAREST,[Ye]:s.LINEAR_MIPMAP_LINEAR},Rt={[_d]:s.NEVER,[oh]:s.ALWAYS,[Md]:s.LESS,[rh]:s.LEQUAL,[bd]:s.EQUAL,[ah]:s.GEQUAL,[Sd]:s.GREATER,[wd]:s.NOTEQUAL};function Ot(R,w){if(w.type===Ri&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ge||w.magFilter===Lo||w.magFilter===Kr||w.magFilter===Ye||w.minFilter===ge||w.minFilter===Lo||w.minFilter===Kr||w.minFilter===Ye)&&Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,et[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,et[w.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,et[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,yt[w.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,yt[w.minFilter]),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Rt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===$e||w.minFilter!==Kr&&w.minFilter!==Ye||w.type===Ri&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function jt(R,w){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",P),C(w));let ut=w.source,rt=f.get(ut);rt===void 0&&(rt={},f.set(ut,rt));let dt=W(w);if(dt!==R.__cacheKey){rt[dt]===void 0&&(rt[dt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),rt[dt].usedTimes++;let vt=rt[R.__cacheKey];vt!==void 0&&(rt[R.__cacheKey].usedTimes--,vt.usedTimes===0&&V(w)),R.__cacheKey=dt,R.__webglTexture=rt[dt].texture}return X}function Ht(R,w,X){return Math.floor(Math.floor(R/X)/w)}function Te(R,w,X,ut){let dt=R.updateRanges;if(dt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,X,ut,w.data);else{dt.sort((N,st)=>N.start-st.start);let vt=0;for(let N=1;N<dt.length;N++){let st=dt[vt],it=dt[N],F=st.start+st.count,K=Ht(it.start,w.width,4),Y=Ht(st.start,w.width,4);it.start<=F+1&&K===Y&&Ht(it.start+it.count-1,w.width,4)===K?st.count=Math.max(st.count,it.start+it.count-st.start):(++vt,dt[vt]=it)}dt.length=vt+1;let Q=e.getParameter(s.UNPACK_ROW_LENGTH),nt=e.getParameter(s.UNPACK_SKIP_PIXELS),ft=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let N=0,st=dt.length;N<st;N++){let it=dt[N],F=Math.floor(it.start/4),K=Math.ceil(it.count/4),Y=F%w.width,ct=Math.floor(F/w.width),bt=K,ot=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(s.UNPACK_SKIP_ROWS,ct),e.texSubImage2D(s.TEXTURE_2D,0,Y,ct,bt,ot,X,ut,w.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(s.UNPACK_SKIP_ROWS,ft)}}function fe(R,w,X){let ut=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ut=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ut=s.TEXTURE_3D);let rt=jt(R,w),dt=w.source;e.bindTexture(ut,R.__webglTexture,s.TEXTURE0+X);let vt=i.get(dt);if(dt.version!==vt.__version||rt===!0){if(e.activeTexture(s.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ot=ee.getPrimaries(ee.workingColorSpace),Ft=w.colorSpace===xn?null:ee.getPrimaries(w.colorSpace),At=w.colorSpace===xn||ot===Ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let nt=x(w.image,!1,n.maxTextureSize);nt=Nt(w,nt);let ft=r.convert(w.format,w.colorSpace),N=r.convert(w.type),st=T(w.internalFormat,ft,N,w.normalized,w.colorSpace,w.isVideoTexture);Ot(ut,w);let it,F=w.mipmaps,K=w.isVideoTexture!==!0,Y=vt.__version===void 0||rt===!0,ct=dt.dataReady,bt=S(w,nt);if(w.isDepthTexture)st=y(w.format===vn,w.type),Y&&(K?e.texStorage2D(s.TEXTURE_2D,1,st,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,st,nt.width,nt.height,0,ft,N,null));else if(w.isDataTexture)if(F.length>0){K&&Y&&e.texStorage2D(s.TEXTURE_2D,bt,st,F[0].width,F[0].height);for(let ot=0,Ft=F.length;ot<Ft;ot++)it=F[ot],K?ct&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,it.width,it.height,ft,N,it.data):e.texImage2D(s.TEXTURE_2D,ot,st,it.width,it.height,0,ft,N,it.data);w.generateMipmaps=!1}else K?(Y&&e.texStorage2D(s.TEXTURE_2D,bt,st,nt.width,nt.height),ct&&Te(w,nt,ft,N)):e.texImage2D(s.TEXTURE_2D,0,st,nt.width,nt.height,0,ft,N,nt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){K&&Y&&e.texStorage3D(s.TEXTURE_2D_ARRAY,bt,st,F[0].width,F[0].height,nt.depth);for(let ot=0,Ft=F.length;ot<Ft;ot++)if(it=F[ot],w.format!==Be)if(ft!==null)if(K){if(ct)if(w.layerUpdates.size>0){let At=ph(it.width,it.height,w.format,w.type);for(let mt of w.layerUpdates){let $t=it.data.subarray(mt*At/it.data.BYTES_PER_ELEMENT,(mt+1)*At/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,mt,it.width,it.height,1,ft,$t)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,it.width,it.height,nt.depth,ft,it.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ot,st,it.width,it.height,nt.depth,0,it.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else K?ct&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,it.width,it.height,nt.depth,ft,N,it.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ot,st,it.width,it.height,nt.depth,0,ft,N,it.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{K&&Y&&e.texStorage2D(s.TEXTURE_2D,bt,st,F[0].width,F[0].height);for(let ot=0,Ft=F.length;ot<Ft;ot++)it=F[ot],w.format!==Be?ft!==null?K?ct&&e.compressedTexSubImage2D(s.TEXTURE_2D,ot,0,0,it.width,it.height,ft,it.data):e.compressedTexImage2D(s.TEXTURE_2D,ot,st,it.width,it.height,0,it.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):K?ct&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,it.width,it.height,ft,N,it.data):e.texImage2D(s.TEXTURE_2D,ot,st,it.width,it.height,0,ft,N,it.data)}else if(w.isDataArrayTexture)if(K){if(Y&&e.texStorage3D(s.TEXTURE_2D_ARRAY,bt,st,nt.width,nt.height,nt.depth),ct)if(w.layerUpdates.size>0){let ot=ph(nt.width,nt.height,w.format,w.type);for(let Ft of w.layerUpdates){let At=nt.data.subarray(Ft*ot/nt.data.BYTES_PER_ELEMENT,(Ft+1)*ot/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ft,nt.width,nt.height,1,ft,N,At)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ft,N,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,st,nt.width,nt.height,nt.depth,0,ft,N,nt.data);else if(w.isData3DTexture)K?(Y&&e.texStorage3D(s.TEXTURE_3D,bt,st,nt.width,nt.height,nt.depth),ct&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ft,N,nt.data)):e.texImage3D(s.TEXTURE_3D,0,st,nt.width,nt.height,nt.depth,0,ft,N,nt.data);else if(w.isFramebufferTexture){if(Y)if(K)e.texStorage2D(s.TEXTURE_2D,bt,st,nt.width,nt.height);else{let ot=nt.width,Ft=nt.height;for(let At=0;At<bt;At++)e.texImage2D(s.TEXTURE_2D,At,st,ot,Ft,0,ft,N,null),ot>>=1,Ft>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){let ot=s.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),nt.parentNode!==ot){ot.appendChild(nt),u.add(w),ot.onpaint=Ft=>{let At=Ft.changedElements;for(let mt of u)At.includes(mt.image)&&(mt.needsUpdate=!0)},ot.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,nt);else{let At=s.RGBA,mt=s.RGBA,$t=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,At,mt,$t,nt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(F.length>0){if(K&&Y){let ot=Lt(F[0]);e.texStorage2D(s.TEXTURE_2D,bt,st,ot.width,ot.height)}for(let ot=0,Ft=F.length;ot<Ft;ot++)it=F[ot],K?ct&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,ft,N,it):e.texImage2D(s.TEXTURE_2D,ot,st,ft,N,it);w.generateMipmaps=!1}else if(K){if(Y){let ot=Lt(nt);e.texStorage2D(s.TEXTURE_2D,bt,st,ot.width,ot.height)}ct&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,N,nt)}else e.texImage2D(s.TEXTURE_2D,0,st,ft,N,nt);_(w)&&w.mipmapsAutoUpdate===!0&&M(ut),vt.__version=dt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function We(R,w,X){if(w.image.length!==6)return;let ut=jt(R,w),rt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+X);let dt=i.get(rt);if(rt.version!==dt.__version||ut===!0){e.activeTexture(s.TEXTURE0+X);let vt=ee.getPrimaries(ee.workingColorSpace),Q=w.colorSpace===xn?null:ee.getPrimaries(w.colorSpace),nt=w.colorSpace===xn||vt===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let ft=w.isCompressedTexture||w.image[0].isCompressedTexture,N=w.image[0]&&w.image[0].isDataTexture,st=[];for(let mt=0;mt<6;mt++)!ft&&!N?st[mt]=x(w.image[mt],!0,n.maxCubemapSize):st[mt]=N?w.image[mt].image:w.image[mt],st[mt]=Nt(w,st[mt]);let it=st[0],F=r.convert(w.format,w.colorSpace),K=r.convert(w.type),Y=T(w.internalFormat,F,K,w.normalized,w.colorSpace),ct=w.isVideoTexture!==!0,bt=dt.__version===void 0||ut===!0,ot=rt.dataReady,Ft=S(w,it);Ot(s.TEXTURE_CUBE_MAP,w);let At;if(w.isDepthTexture){if(Y=y(w.format===vn,w.type),bt)if(ct)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Y,it.width,it.height);else for(let mt=0;mt<6;mt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Y,it.width,it.height,0,F,K,null)}else if(ft){ct&&bt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ft,Y,it.width,it.height);for(let mt=0;mt<6;mt++){At=st[mt].mipmaps;for(let $t=0;$t<At.length;$t++){let Ce=At[$t];w.format!==Be?F!==null?ct?ot&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,$t,0,0,Ce.width,Ce.height,F,Ce.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,$t,Y,Ce.width,Ce.height,0,Ce.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,$t,0,0,Ce.width,Ce.height,F,K,Ce.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,$t,Y,Ce.width,Ce.height,0,F,K,Ce.data)}}}else{if(At=w.mipmaps,ct&&bt){At.length>0&&Ft++;let mt=Lt(st[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ft,Y,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(N){ct?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,st[mt].width,st[mt].height,F,K,st[mt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Y,st[mt].width,st[mt].height,0,F,K,st[mt].data);for(let $t=0;$t<At.length;$t++){let Di=At[$t].image[mt].image;ct?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,$t+1,0,0,Di.width,Di.height,F,K,Di.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,$t+1,Y,Di.width,Di.height,0,F,K,Di.data)}}else{ct?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,F,K,st[mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Y,F,K,st[mt]);for(let $t=0;$t<At.length;$t++){let Ce=At[$t];ct?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,$t+1,0,0,F,K,Ce.image[mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,$t+1,Y,F,K,Ce.image[mt])}}}_(w)&&w.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),dt.__version=rt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ye(R,w,X,ut,rt,dt){let vt=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),nt=T(X.internalFormat,vt,Q,X.normalized,X.colorSpace),ft=i.get(w),N=i.get(X);if(N.__renderTarget=w,!ft.__hasExternalTextures){let st=Math.max(1,w.width>>dt),it=Math.max(1,w.height>>dt);rt===s.TEXTURE_3D||rt===s.TEXTURE_2D_ARRAY?e.texImage3D(rt,dt,nt,st,it,w.depth,0,vt,Q,null):e.texImage2D(rt,dt,nt,st,it,0,vt,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),gt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,rt,N.__webglTexture,0,ae(w)):(rt===s.TEXTURE_2D||rt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ut,rt,N.__webglTexture,dt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function pe(R,w,X){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer){let ut=w.depthTexture,rt=ut&&ut.isDepthTexture?ut.type:null,dt=y(w.stencilBuffer,rt),vt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;gt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae(w),dt,w.width,w.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,ae(w),dt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,dt,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,R)}else{let ut=w.textures;for(let rt=0;rt<ut.length;rt++){let dt=ut[rt],vt=r.convert(dt.format,dt.colorSpace),Q=r.convert(dt.type),nt=T(dt.internalFormat,vt,Q,dt.normalized,dt.colorSpace);gt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae(w),nt,w.width,w.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,ae(w),nt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,nt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function se(R,w,X){let ut=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=i.get(w.depthTexture);rt.__renderTarget=w;let dt=ut?w.depthTexture.image[0]:w.depthTexture.image;(!rt.__webglTexture||dt.width!==w.width||dt.height!==w.height)&&(dt.width=w.width,dt.height=w.height,w.depthTexture.needsUpdate=!0),ut?ht(w.depthTexture,0):I(w.depthTexture,0);let vt=rt.__webglTexture,Q=ae(w),nt=ut?s.TEXTURE_CUBE_MAP_POSITIVE_X+X:s.TEXTURE_2D,ft=w.depthTexture.format===vn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===un)gt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,nt,vt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,ft,nt,vt,0);else if(w.depthTexture.format===vn)gt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,nt,vt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,ft,nt,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(R){let w=i.get(R),X=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let ut=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ut){let rt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ut.removeEventListener("dispose",rt)};ut.addEventListener("dispose",rt),w.__depthDisposeCallback=rt}w.__boundDepthTexture=ut}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let ut=0;ut<6;ut++)se(w.__webglFramebuffer[ut],R,ut);else R.texture.mipmaps.length>0?se(w.__webglFramebuffer[0],R,0):se(w.__webglFramebuffer,R,0);else if(X){w.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[ut]),w.__webglDepthbuffer[ut]===void 0)w.__webglDepthbuffer[ut]=s.createRenderbuffer(),pe(w.__webglDepthbuffer[ut],R,!1);else{let rt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=w.__webglDepthbuffer[ut];s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,dt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),pe(w.__webglDepthbuffer,R,!1);else{let rt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ti(R,w,X){let ut=i.get(R);w!==void 0&&ye(ut.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&De(R)}function ei(R){let w=R.texture,X=i.get(R),ut=i.get(w);R.addEventListener("dispose",D),C(R);let rt=R.textures,dt=R.isWebGLCubeRenderTarget===!0,vt=rt.length>1;if(vt||(ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture()),ut.__version=w.version,a.memory.textures++),dt){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let nt=0;nt<w.mipmaps.length;nt++)X.__webglFramebuffer[Q][nt]=s.createFramebuffer()}else X.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<w.mipmaps.length;Q++)X.__webglFramebuffer[Q]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(vt)for(let Q=0,nt=rt.length;Q<nt;Q++){let ft=i.get(rt[Q]);ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&gt(R)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<rt.length;Q++){let nt=rt[Q];X.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);let ft=r.convert(nt.format,nt.colorSpace),N=r.convert(nt.type),st=T(nt.internalFormat,ft,N,nt.normalized,nt.colorSpace,R.isXRRenderTarget===!0),it=ae(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,it,st,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),pe(X.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(dt){e.bindTexture(s.TEXTURE_CUBE_MAP,ut.__webglTexture),Ot(s.TEXTURE_CUBE_MAP,w);for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0)for(let nt=0;nt<w.mipmaps.length;nt++)ye(X.__webglFramebuffer[Q][nt],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,nt);else ye(X.__webglFramebuffer[Q],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);_(w)?M(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let Q=0,nt=rt.length;Q<nt;Q++){let ft=rt[Q],N=i.get(ft),st=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(st=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(st,N.__webglTexture),Ot(st,ft),ye(X.__webglFramebuffer,R,ft,s.COLOR_ATTACHMENT0+Q,st,0),_(ft)&&M(st)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,ut.__webglTexture),Ot(Q,w),w.mipmaps.length>0)for(let nt=0;nt<w.mipmaps.length;nt++)ye(X.__webglFramebuffer[nt],R,w,s.COLOR_ATTACHMENT0,Q,nt);else ye(X.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,Q,0);_(w)?M(Q):w.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&De(R)}function B(R){let w=R.textures;for(let X=0,ut=w.length;X<ut;X++){let rt=w[X];if(_(rt)&&rt.mipmapsAutoUpdate===!0){let dt=b(R),vt=i.get(rt).__webglTexture;e.bindTexture(dt,vt),M(dt),e.unbindTexture()}}}let Oe=[];function re(R){if(R.samples>0){if(gt(R)===!1){let w=R.textures,X=R.width,ut=R.height,rt=s.COLOR_BUFFER_BIT,dt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=i.get(R),Q=w.length>1;if(Q)for(let ft=0;ft<w.length;ft++)e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let ft=0;ft<w.length;ft++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(rt|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(rt|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,vt.__webglColorRenderbuffer[ft]);let N=i.get(w[ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,N,0)}s.blitFramebuffer(0,0,X,ut,0,0,X,ut,rt,s.NEAREST),c===!0&&(Oe.length=0,Oe.push(s.COLOR_ATTACHMENT0+ft),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Oe.push(dt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Oe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let ft=0;ft<w.length;ft++){e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,vt.__webglColorRenderbuffer[ft]);let N=i.get(w[ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,N,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let w=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function ae(R){return Math.min(n.maxSamples,R.samples)}function gt(R){let w=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function _e(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Nt(R,w){let X=R.colorSpace,ut=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==Mr&&X!==xn&&(ee.getTransfer(X)===ue?(ut!==Be||rt!==Ue)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",X)),w}function Lt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Dt,this.resetTextureUnits=q,this.getTextureUnits=tt,this.setTextureUnits=at,this.setTexture2D=I,this.setTexture2DArray=xt,this.setTexture3D=Et,this.setTextureCube=ht,this.rebindTextures=ti,this.setupRenderTarget=ei,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=gt,this.dispose=z}function Jx(s,t){function e(i,n=xn){let r,a=ee.getTransfer(n);if(i===Ue)return s.UNSIGNED_BYTE;if(i===Io)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Do)return s.UNSIGNED_SHORT_5_5_5_1;if(i===eh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===ih)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qc)return s.BYTE;if(i===th)return s.SHORT;if(i===Ws)return s.UNSIGNED_SHORT;if(i===Po)return s.INT;if(i===Gi)return s.UNSIGNED_INT;if(i===Ri)return s.FLOAT;if(i===Vi)return s.HALF_FLOAT;if(i===nh)return s.ALPHA;if(i===sh)return s.RGB;if(i===Be)return s.RGBA;if(i===un)return s.DEPTH_COMPONENT;if(i===vn)return s.DEPTH_STENCIL;if(i===Fn)return s.RED;if(i===No)return s.RED_INTEGER;if(i===Un)return s.RG;if(i===Fo)return s.RG_INTEGER;if(i===Uo)return s.RGBA_INTEGER;if(i===Jr||i===jr||i===Qr||i===ta)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oo||i===ko||i===Bo||i===zo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ho||i===Go||i===Vo||i===Wo||i===Xo||i===ea||i===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ho||i===Go)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wo)return r.COMPRESSED_R11_EAC;if(i===Xo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ea)return r.COMPRESSED_RG11_EAC;if(i===qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$o||i===Yo||i===Zo||i===Ko||i===Jo||i===jo||i===Qo||i===tl||i===el||i===il||i===nl||i===sl||i===rl||i===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$o)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ko)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===el)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===il)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===al)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ol||i===ll||i===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ol)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hl||i===ul||i===ia||i===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ss?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qx=`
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

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Dr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new gi({vertexShader:jx,fragmentShader:Qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kt(new Hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ch=class extends Ki{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",g=new Rh,m={},x=e.getContextAttributes(),_=null,M=null,b=[],T=[],y=new Yt,S=null,C=null,A=new ke;A.viewport=new ve;let P=new ke;P.viewport=new ve;let D=[A,P],k=new Eo,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let I=b[W];return I===void 0&&(I=new Fs,b[W]=I),I.getTargetRaySpace()},this.getControllerGrip=function(W){let I=b[W];return I===void 0&&(I=new Fs,b[W]=I),I.getGripSpace()},this.getHand=function(W){let I=b[W];return I===void 0&&(I=new Fs,b[W]=I),I.getHandSpace()};function G(W){let I=T.indexOf(W.inputSource);if(I===-1)return;let xt=b[I];xt!==void 0&&(xt.update(W.inputSource,W.frame,l||a),xt.dispatchEvent({type:W.type,data:W.inputSource}))}function V(){n.removeEventListener("select",G),n.removeEventListener("selectstart",G),n.removeEventListener("selectend",G),n.removeEventListener("squeeze",G),n.removeEventListener("squeezestart",G),n.removeEventListener("squeezeend",G),n.removeEventListener("end",V),n.removeEventListener("inputsourceschange",J);for(let W=0;W<b.length;W++){let I=T[W];I!==null&&(T[W]=null,b[W].disconnect(I))}L=null,z=null,g.reset();for(let W in m)delete m[W];if(t.setRenderTarget(_),f=null,d=null,u=null,n=null,M=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(y.width,y.height,!1),C!==null){let W=C.camera;W.fov=C.fov,W.zoom=C.zoom,W.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(W){if(n=W,n!==null){if(_=t.getRenderTarget(),n.addEventListener("select",G),n.addEventListener("selectstart",G),n.addEventListener("selectend",G),n.addEventListener("squeeze",G),n.addEventListener("squeezestart",G),n.addEventListener("squeezeend",G),n.addEventListener("end",V),n.addEventListener("inputsourceschange",J),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Et=null,ht=null;x.depth&&(ht=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=x.stencil?vn:un,Et=x.stencil?ss:Gi);let et={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(et),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new fi(d.textureWidth,d.textureHeight,{format:Be,type:Ue,depthTexture:new gn(d.textureWidth,d.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let xt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,xt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new fi(f.framebufferWidth,f.framebufferHeight,{format:Be,type:Ue,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),Dt.setContext(n),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(W){for(let I=0;I<W.removed.length;I++){let xt=W.removed[I],Et=T.indexOf(xt);Et>=0&&(T[Et]=null,b[Et].disconnect(xt))}for(let I=0;I<W.added.length;I++){let xt=W.added[I],Et=T.indexOf(xt);if(Et===-1){for(let et=0;et<b.length;et++)if(et>=T.length){T.push(xt),Et=et;break}else if(T[et]===null){T[et]=xt,Et=et;break}if(Et===-1)break}let ht=b[Et];ht&&ht.connect(xt)}}function H(W,I){I===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(I.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(n===null)return;let I=W.near,xt=W.far;g.texture!==null&&(g.depthNear>0&&(I=g.depthNear),g.depthFar>0&&(xt=g.depthFar)),k.near=P.near=A.near=I,k.far=P.far=A.far=xt,(L!==k.near||z!==k.far)&&(n.updateRenderState({depthNear:k.near,depthFar:k.far}),L=k.near,z=k.far),k.layers.mask=W.layers.mask|6,A.layers.mask=k.layers.mask&-5,P.layers.mask=k.layers.mask&-3;let Et=W.parent,ht=k.cameras;H(k,Et);for(let et=0;et<ht.length;et++)H(ht[et],Et);k.projectionMatrix.copy(A.projectionMatrix),k.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&W.isPerspectiveCamera&&(C={camera:W,fov:W.fov,zoom:W.zoom}),q(W,k,Et)};function q(W,I,xt){xt===null?W.matrix.copy(I.matrixWorld):(W.matrix.copy(xt.matrixWorld),W.matrix.invert(),W.matrix.multiply(I.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(I.projectionMatrix),W.projectionMatrixInverse.copy(I.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=so*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(W){return m[W]};let tt=null;function at(W,I){if(h=I.getViewerPose(l||a),p=I,h!==null){let xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Et=!1;xt.length!==k.cameras.length&&(k.cameras.length=0,Et=!0);for(let Rt=0;Rt<xt.length;Rt++){let Ot=xt[Rt],jt=null;if(f!==null)jt=f.getViewport(Ot);else{let Te=u.getViewSubImage(d,Ot);jt=Te.viewport,Rt===0&&(t.setRenderTargetTextures(M,Te.colorTexture,Te.depthStencilTexture),t.setRenderTarget(M))}let Ht=D[Rt];Ht===void 0&&(Ht=new ke,Ht.layers.enable(Rt),Ht.viewport=new ve,D[Rt]=Ht),Ht.matrix.fromArray(Ot.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(Ot.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(jt.x,jt.y,jt.width,jt.height),Rt===0&&(k.matrix.copy(Ht.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Et===!0&&k.cameras.push(Ht)}let ht=n.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Rt=u.getDepthInformation(xt[0]);Rt&&Rt.isValid&&Rt.texture&&g.init(Rt,n.renderState)}if(ht&&ht.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let Rt=0;Rt<xt.length;Rt++){let Ot=xt[Rt].camera;if(Ot){let jt=m[Ot];jt||(jt=new Dr,m[Ot]=jt);let Ht=u.getCameraImage(Ot);jt.sourceTexture=Ht}}}}for(let xt=0;xt<b.length;xt++){let Et=T[xt],ht=b[xt];Et!==null&&ht!==void 0&&ht.update(Et,I,l||a)}tt&&tt(W,I),I.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:I}),p=null}let Dt=new af;Dt.setAnimationLoop(at),this.setAnimationLoop=function(W){tt=W},this.dispose=function(){}}},ty=new de,gf=new Xt;gf.set(-1,0,0,0,1,0,0,0,1);function ey(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,uh(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,x,_,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,x,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Qe&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Qe&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),_=x.envMap,M=x.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(ty.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(gf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,x,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Qe&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function iy(s,t,e,i){let n={},r={};function a(x,_){let M=_.program;i.uniformBlockBinding(x,M,n[x.id])}function o(x,_){let M=n[x.id];M===void 0&&(p(x),M=c(x),n[x.id]=M,x.addEventListener("dispose",g));let b=_.program;i.updateUBOMapping(x,b);let T=t.render.frame;r[x.id]!==T&&(l(x),r[x.id]=T)}function c(x){let _=s.createBuffer(),M=x.__size,b=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,M,b),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function l(x){let _=n[x.id],M=x.uniforms,b=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let T=0,y=M.length;T<y;T++){let S=M[T];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)h(S[C],T,C,b);else h(S,T,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,_,M,b){if(d(x,_,M,b)===!0){let T=x.__offset,y=x.value;if(Array.isArray(y)){let S=0;for(let C=0;C<y.length;C++){let A=y[C],P=v(A,!0);u(A,x.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,x.__data)}}function u(x,_,M){typeof x=="number"||typeof x=="boolean"?_[M]=x:x.isMatrix3?(_[M]=x.elements[0],_[M+1]=x.elements[1],_[M+2]=x.elements[2],_[M+3]=0,_[M+4]=x.elements[3],_[M+5]=x.elements[4],_[M+6]=x.elements[5],_[M+7]=0,_[M+8]=x.elements[6],_[M+9]=x.elements[7],_[M+10]=x.elements[8],_[M+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-M),M):x.toArray(_,M)}function d(x,_,M,b){let T=x.value,y=_+"_"+M;if(Array.isArray(T)){b[y]===void 0&&(b[y]=[]);let S=b[y],C=!1;for(let A=0;A<T.length;A++)f(T[A],S,A)===!0&&(C=!0);return C}return f(T,b,y)}function f(x,_,M){if(_[M]===void 0)return typeof x=="number"||typeof x=="boolean"?_[M]=x:ArrayBuffer.isView(x)?_[M]=x.slice():_[M]=x.clone(),!0;{let b=_[M];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return _[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function p(x){let _=x.uniforms,M=0,b=16;for(let y=0,S=_.length;y<S;y++){let C=Array.isArray(_[y])?_[y]:[_[y]];for(let A=0,P=C.length;A<P;A++){let D=C[A],k=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(_[y])||Array.isArray(D.value),z=M;for(let V=0,J=k.length;V<J;V++){let H=k[V],q=v(H,L),tt=M%b,at=tt%q.boundary,Dt=tt+at;M+=at,Dt!==0&&b-Dt<q.storage&&(M+=b-Dt),V===0&&(z=M),M+=q.storage}let G=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new G((M-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let T=M%b;return T>0&&(M+=b-T),x.__size=M,x.__cache={},this}function v(x,_){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){let _=x.target;_.removeEventListener("dispose",g),s.deleteBuffer(n[_.id]),delete n[_.id],delete r[_.id]}function m(){for(let x in n)s.deleteBuffer(n[x]);n={},r={}}return{bind:a,update:o,dispose:m}}var ny=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),en=null;function sy(){return en===null&&(en=new oi(ny,16,16,Un,Vi),en.name="DFG_LUT",en.minFilter=ge,en.magFilter=ge,en.wrapS=di,en.wrapT=di,en.generateMipmaps=!1,en.needsUpdate=!0),en}var xl=class{constructor(t={}){let{canvas:e=Ed(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ue}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=f,g=new Set([Uo,Fo,No]),m=new Set([Ue,Gi,Ws,ss,Io,Do]),x=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},b=null,T=null,y=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,D=null,k=null,L=null,z=null;this._outputColorSpace=Ke;let G=0,V=0,J=null,H=-1,q=null,tt=new ve,at=new ve,Dt=null,W=new zt(0),I=0,xt=e.width,Et=e.height,ht=1,et=null,yt=null,Rt=new ve(0,0,xt,Et),Ot=new ve(0,0,xt,Et),jt=!1,Ht=new Ln,Te=new lo,fe=!1,We=!1,ye=new de,pe=new U,se=new ve,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ti=!1;function ei(){return J===null?ht:1}let B=i;function Oe(E,O){return e.getContext(E,O)}let re,ae,gt,_e,Nt,Lt,R,w,X,ut,rt,dt,vt,Q,nt,ft,N,st,it,F,K,Y,ct;try{let E={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",mt,!1),B===null){let O="webgl2";if(B=Oe(O,E),B===null)throw Oe(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}bt()}catch(E){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Wt("WebGLRenderer: "+E.message),E}function bt(){re=new mv(B),re.init(),K=new Jx(B,re),ae=new sv(B,re,t,K),gt=new Zx(B,re),ae.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),k=B.createFramebuffer(),L=B.createFramebuffer(),z=B.createFramebuffer(),_e=new xv(B),Nt=new Fx,Lt=new Kx(B,re,gt,Nt,ae,K,_e),R=new pv(A),w=new _m(B),Y=new iv(B,w),X=new gv(B,w,_e,Y),ut=new _v(B,X,w,Y,_e),st=new yv(B,ae,Lt),nt=new rv(Nt),rt=new Nx(A,R,re,ae,Y,nt),dt=new ey(A,Nt),vt=new Ox,Q=new Vx(re),N=new ev(A,R,gt,ut,p,c),ft=new Yx(A,ut,ae),ct=new iy(B,_e,ae,gt),it=new nv(B,re,_e),F=new vv(B,re,_e),_e.programs=rt.programs,A.capabilities=ae,A.extensions=re,A.properties=Nt,A.renderLists=vt,A.shadowMap=ft,A.state=gt,A.info=_e}v!==Ue&&(C=new bv(v,e.width,e.height,o,n,r));let ot=new Ch(A,B);this.xr=ot,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(E){E!==void 0&&(ht=E,this.setSize(xt,Et,!1))},this.getSize=function(E){return E.set(xt,Et)},this.setSize=function(E,O,j=!0){if(ot.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=E,Et=O,e.width=Math.floor(E*ht),e.height=Math.floor(O*ht),j===!0&&(e.style.width=E+"px",e.style.height=O+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(xt*ht,Et*ht).floor()},this.setDrawingBufferSize=function(E,O,j){xt=E,Et=O,ht=j,e.width=Math.floor(E*j),e.height=Math.floor(O*j),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(v===Ue){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(tt)},this.getViewport=function(E){return E.copy(Rt)},this.setViewport=function(E,O,j,$){E.isVector4?Rt.set(E.x,E.y,E.z,E.w):Rt.set(E,O,j,$),gt.viewport(tt.copy(Rt).multiplyScalar(ei()).round())},this.getScissor=function(E){return E.copy(Ot)},this.setScissor=function(E,O,j,$){E.isVector4?Ot.set(E.x,E.y,E.z,E.w):Ot.set(E,O,j,$),gt.scissor(at.copy(Ot).multiplyScalar(ei()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(E){gt.setScissorTest(jt=E)},this.setOpaqueSort=function(E){et=E},this.setTransparentSort=function(E){yt=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,j=!0){let $=0;if(E){let Z=!1;if(J!==null){let Mt=J.texture.format;Z=g.has(Mt)}if(Z){let Mt=J.texture.type,Ct=m.has(Mt),_t=N.getClearColor(),wt=N.getClearAlpha(),Ut=_t.r,qt=_t.g,Qt=_t.b;Ct?(x[0]=Ut,x[1]=qt,x[2]=Qt,x[3]=wt,B.clearBufferuiv(B.COLOR,0,x)):(_[0]=Ut,_[1]=qt,_[2]=Qt,_[3]=wt,B.clearBufferiv(B.COLOR,0,_))}else $|=B.COLOR_BUFFER_BIT}O&&($|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),N.dispose(),vt.dispose(),Q.dispose(),Lt.dispose(),Nt.dispose(),R.dispose(),ut.dispose(),X.dispose(),Y.dispose(),ct.dispose(),rt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",ya),ot.removeEventListener("sessionend",Vn),$i.stop()};function Ft(E){E.preventDefault(),ch("WebGLRenderer: Context Lost."),P=!0}function At(){ch("WebGLRenderer: Context Restored."),P=!1;let E=_e.autoReset,O=ft.enabled,j=ft.autoUpdate,$=ft.needsUpdate,Z=ft.type;bt(),_e.autoReset=E,ft.enabled=O,ft.autoUpdate=j,ft.needsUpdate=$,ft.type=Z}function mt(E){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function $t(E){let O=E.target;O.removeEventListener("dispose",$t),Ce(O)}function Ce(E){Di(E),Nt.remove(E)}function Di(E){let O=Nt.get(E).programs;O!==void 0&&(O.forEach(function(j){rt.releaseProgram(j)}),E.isShaderMaterial&&rt.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,j,$,Z,Mt){O===null&&(O=De);let Ct=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,_t=mp(E,O,j,$,Z);gt.setMaterial($,Ct);let wt=j.index,Ut=1;if($.wireframe===!0){if(wt=X.getWireframeAttribute(j),wt===void 0)return;Ut=2}let qt=j.drawRange,Qt=j.attributes.position,Pt=qt.start*Ut,te=(qt.start+qt.count)*Ut;Mt!==null&&(Pt=Math.max(Pt,Mt.start*Ut),te=Math.min(te,(Mt.start+Mt.count)*Ut)),wt!==null?(Pt=Math.max(Pt,0),te=Math.min(te,wt.count)):Qt!=null&&(Pt=Math.max(Pt,0),te=Math.min(te,Qt.count));let Ne=te-Pt;if(Ne<0||Ne===1/0)return;Y.setup(Z,$,_t,j,wt);let be,Me=it;if(wt!==null&&(be=w.get(wt),Me=F,Me.setIndex(be)),Z.isMesh)$.wireframe===!0?(gt.setLineWidth($.wireframeLinewidth*ei()),Me.setMode(B.LINES)):Me.setMode(B.TRIANGLES);else if(Z.isLine){let ii=$.linewidth;ii===void 0&&(ii=1),gt.setLineWidth(ii*ei()),Z.isLineSegments?Me.setMode(B.LINES):Z.isLineLoop?Me.setMode(B.LINE_LOOP):Me.setMode(B.LINE_STRIP)}else Z.isPoints?Me.setMode(B.POINTS):Z.isSprite&&Me.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(re.get("WEBGL_multi_draw"))Me.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let ii=Z._multiDrawStarts,It=Z._multiDrawCounts,ui=Z._multiDrawCount,ce=wt?w.get(wt).bytesPerElement:1,Xn=Nt.get($).currentProgram.getUniforms();for(let ni=0;ni<ui;ni++)Xn.setValue(B,"_gl_DrawID",ni),Me.render(ii[ni]/ce,It[ni])}else if(Z.isInstancedMesh)Me.renderInstances(Pt,Ne,Z.count);else if(j.isInstancedBufferGeometry){let ii=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,It=Math.min(j.instanceCount,ii);Me.renderInstances(Pt,Ne,It)}else Me.render(Pt,Ne)};function or(E,O,j,$){D!==null&&E.isNodeMaterial&&D.setObject($,E),fe===!0&&nt.setState(E,j,!1),E.transparent===!0&&E.side===li&&E.forceSinglePass===!1?(E.side=Qe,E.needsUpdate=!0,Yi(E,O,$),E.side=Nn,E.needsUpdate=!0,Yi(E,O,$),E.side=li):Yi(E,O,$)}this.compile=function(E,O,j=null){j===null&&(j=E),D!==null&&D.renderStart(E,O,j),T=Q.get(j),T.init(O),S.push(T),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),E!==j&&E.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),T.setupLights(),D!==null&&D.updateLights(T.state.lightsArray),We=this.localClippingEnabled,fe=nt.init(this.clippingPlanes,We),fe===!0&&nt.setGlobalState(this.clippingPlanes,O),D!==null&&ft.render(T.state.shadowsArray,j,O);let $=new Set;return E.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Mt=Z.material;if(Mt)if(Array.isArray(Mt))for(let Ct=0;Ct<Mt.length;Ct++){let _t=Mt[Ct];or(_t,j,O,Z),$.add(_t)}else or(Mt,j,O,Z),$.add(Mt)}),T=S.pop(),D!==null&&D.renderEnd(),$},this.compileAsync=function(E,O,j=null){let $=this.compile(E,O,j);return new Promise(Z=>{function Mt(){if($.forEach(function(Ct){let wt=Nt.get(Ct).currentProgram;(wt===void 0||wt.isReady())&&$.delete(Ct)}),$.size===0){Z(E);return}setTimeout(Mt,10)}re.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Gn=null;function lr(E){Gn&&Gn(E)}function ya(){$i.stop()}function Vn(){$i.start()}let $i=new af;$i.setAnimationLoop(lr),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(E){Gn=E,ot.setAnimationLoop(E),E===null?$i.stop():$i.start()},ot.addEventListener("sessionstart",ya),ot.addEventListener("sessionend",Vn),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(E,O);let j=ot.enabled===!0&&ot.isPresenting===!0,$=C!==null&&(J===null||j)&&C.begin(A,J);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(O),O=ot.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,O,J),T=Q.get(E,S.length),T.init(O),T.state.textureUnits=Lt.getTextureUnits(),S.push(T),ye.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Te.setFromArrayCamera(O):Ht.setFromProjectionMatrix(ye,Ei,O.reversedDepth),We=this.localClippingEnabled,fe=nt.init(this.clippingPlanes,We),b=vt.get(E,y.length),b.init(),y.push(b),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Ct=A.xr.getDepthSensingMesh();Ct!==null&&_n(Ct,O,-1/0,A.sortObjects)}_n(E,O,0,A.sortObjects),b.finish(),D!==null&&D.updateLights(T.state.lightsArray),A.sortObjects===!0&&b.sort(et,yt),ti=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,ti&&N.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),fe===!0&&nt.beginShadows();let Z=T.state.shadowsArray;if(ft.render(Z,E,O),fe===!0&&nt.endShadows(),($&&C.hasRenderPass())===!1){let Ct=b.opaque,_t=b.transmissive;if(T.setupLights(),O.isArrayCamera){let wt=O.cameras;if(_t.length>0)for(let Ut=0,qt=wt.length;Ut<qt;Ut++){let Qt=wt[Ut];cr(Ct,_t,E,Qt)}ti&&N.render(E);for(let Ut=0,qt=wt.length;Ut<qt;Ut++){let Qt=wt[Ut];Wn(b,E,Qt,Qt.viewport)}}else _t.length>0&&cr(Ct,_t,E,O),ti&&N.render(E),Wn(b,E,O)}J!==null&&V===0&&(Lt.updateMultisampleRenderTarget(J),Lt.updateRenderTargetMipmap(J)),$&&C.end(A),E.isScene===!0&&E.onAfterRender(A,E,O),Y.resetDefaultState(),H=-1,q=null,S.pop(),S.length>0?(T=S[S.length-1],Lt.setTextureUnits(T.state.textureUnits),fe===!0&&nt.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?b=y[y.length-1]:b=null,D!==null&&D.renderEnd()};function _n(E,O,j,$){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){let Ct=O.isArrayCamera?Te:Ht;if(!E.frustumCulled||E.intersectsFrustum(Ct)){$&&se.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ye);let _t=ut.update(E),wt=E.material;wt.visible&&b.push(E,_t,wt,j,se.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let Ct=O.isArrayCamera?Te:Ht;if(!E.frustumCulled||E.intersectsFrustum(Ct)){let _t=ut.update(E),wt=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),se.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),se.copy(_t.boundingSphere.center)),se.applyMatrix4(E.matrixWorld).applyMatrix4(ye)),Array.isArray(wt)){let Ut=_t.groups;for(let qt=0,Qt=Ut.length;qt<Qt;qt++){let Pt=Ut[qt],te=wt[Pt.materialIndex];te&&te.visible&&b.push(E,_t,te,j,se.z,Pt,O)}}else wt.visible&&b.push(E,_t,wt,j,se.z,null,O)}}}let Mt=E.children;for(let Ct=0,_t=Mt.length;Ct<_t;Ct++)_n(Mt[Ct],O,j,$)}function Wn(E,O,j,$){let{opaque:Z,transmissive:Mt,transparent:Ct}=E;T.setupLightsView(j),fe===!0&&nt.setGlobalState(A.clippingPlanes,j),$&&gt.viewport(tt.copy($)),Z.length>0&&Ni(Z,O,j),Mt.length>0&&Ni(Mt,O,j),Ct.length>0&&Ni(Ct,O,j),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function cr(E,O,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[$.id]===void 0){let Pt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[$.id]=new fi(1,1,{generateMipmaps:!0,type:Pt?Vi:Ue,minFilter:Ye,samples:Math.max(4,ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let Mt=T.state.transmissionRenderTarget[$.id],Ct=$.viewport||tt;Mt.setSize(Ct.z*A.transmissionResolutionScale,Ct.w*A.transmissionResolutionScale);let _t=A.getRenderTarget(),wt=A.getActiveCubeFace(),Ut=A.getActiveMipmapLevel();A.setRenderTarget(Mt),A.getClearColor(W),I=A.getClearAlpha(),I<1&&A.setClearColor(16777215,.5),A.clear(),ti&&N.render(j);let qt=A.toneMapping;A.toneMapping=tn;let Qt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),T.setupLightsView($),fe===!0&&nt.setGlobalState(A.clippingPlanes,$),Ni(E,j,$),Lt.updateMultisampleRenderTarget(Mt),Lt.updateRenderTargetMipmap(Mt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let te=0,Ne=O.length;te<Ne;te++){let be=O[te],{object:Me,geometry:ii,material:It,group:ui}=be;if(It.side===li&&Me.layers.test($.layers)){let ce=It.side;It.side=Qe,It.needsUpdate=!0,hr(Me,j,$,ii,It,ui),It.side=ce,It.needsUpdate=!0,Pt=!0}}Pt===!0&&(Lt.updateMultisampleRenderTarget(Mt),Lt.updateRenderTargetMipmap(Mt))}A.setRenderTarget(_t,wt,Ut),A.setClearColor(W,I),Qt!==void 0&&($.viewport=Qt),A.toneMapping=qt}function Ni(E,O,j){let $=O.isScene===!0?O.overrideMaterial:null;for(let Z=0,Mt=E.length;Z<Mt;Z++){let Ct=E[Z],{object:_t,geometry:wt,group:Ut}=Ct,qt=Ct.material;qt.allowOverride===!0&&$!==null&&(qt=$),_t.layers.test(j.layers)&&hr(_t,O,j,wt,qt,Ut)}}function hr(E,O,j,$,Z,Mt){D!==null&&Z.isNodeMaterial&&D.setObject(E,Z),E.onBeforeRender(A,O,j,$,Z,Mt),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Z.onBeforeRender(A,O,j,$,E,Mt),Z.transparent===!0&&Z.side===li&&Z.forceSinglePass===!1?(Z.side=Qe,Z.needsUpdate=!0,A.renderBufferDirect(j,O,$,Z,E,Mt),Z.side=Nn,Z.needsUpdate=!0,A.renderBufferDirect(j,O,$,Z,E,Mt),Z.side=li):A.renderBufferDirect(j,O,$,Z,E,Mt),E.onAfterRender(A,O,j,$,Z,Mt)}function rc(E){let O=0;for(let j of E)j.texture!==null&&O++;return O}function Yi(E,O,j){O.isScene!==!0&&(O=De);let $=Nt.get(E),Z=T.state.lights,Mt=T.state.shadowsArray,Ct=Z.state.version,_t=rt.getParameters(E,Z.state,Mt,O,j,T.state.lightProbeGridArray),wt=rt.getProgramCacheKey(_t),Ut=$.programs;$.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,$.fog=O.fog;let qt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;$.envMap=R.get(E.envMap||$.environment,qt),$.envMapRotation=$.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Ut===void 0&&(E.addEventListener("dispose",$t),Ut=new Map,$.programs=Ut,$.programVariants=new Map);let Qt=Ut.get(wt);if(Qt!==void 0){if($.currentProgram===Qt&&$.lightsStateVersion===Ct)return uu(E,_t),Qt}else _t.uniforms=rt.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,j,_t),E.onBeforeCompile(_t,A),Qt=rt.acquireProgram(_t,wt),Ut.set(wt,Qt),$.uniforms=_t.uniforms;let Pt=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pt.clippingPlanes=nt.uniform),uu(E,_t),$.needsLights=vp(E),$.lightsStateVersion=Ct,$.needsLights&&(Pt.ambientLightColor.value=Z.state.ambient,Pt.lightProbe.value=Z.state.probe,Pt.sunLights.value=Z.state.sun,Pt.sunLightShadows.value=Z.state.sunShadow,Pt.directionalLights.value=Z.state.directional,Pt.directionalLightShadows.value=Z.state.directionalShadow,Pt.spotLights.value=Z.state.spot,Pt.spotLightShadows.value=Z.state.spotShadow,Pt.rectAreaLights.value=Z.state.rectArea,Pt.ltc_1.value=Z.state.rectAreaLTC1,Pt.ltc_2.value=Z.state.rectAreaLTC2,Pt.pointLights.value=Z.state.point,Pt.pointLightShadows.value=Z.state.pointShadow,Pt.hemisphereLights.value=Z.state.hemi,Pt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Pt.sunShadowCascade.value=Z.state.sunShadowCascade,Pt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Pt.spotLightMatrix.value=Z.state.spotLightMatrix,Pt.spotLightMap.value=Z.state.spotLightMap,Pt.pointShadowMatrix.value=Z.state.pointShadowMatrix),$.numLightProbeGrids=rc(T.state.lightProbeGridArray),$.currentProgram=Qt,$.uniformsList=null,Qt}function pp(E,O,j,$,Z){let Mt=Nt.get(E),Ct=Mt.currentProgram.id+","+$+","+Z,_t=Mt.programVariants.get(Ct);return _t===void 0?(_t=Yi(E,O,j),Mt.programVariants.set(Ct,_t)):(Mt.currentProgram=_t,Mt.uniformsList=null,Mt.outputColorSpace=$,Mt.toneMapping=Z),_t}function hu(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Xs.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function uu(E,O){let j=Nt.get(E);j.outputColorSpace=O.outputColorSpace,j.batching=O.batching,j.batchingColor=O.batchingColor,j.instancing=O.instancing,j.instancingColor=O.instancingColor,j.instancingMorph=O.instancingMorph,j.skinning=O.skinning,j.morphTargets=O.morphTargets,j.morphNormals=O.morphNormals,j.morphColors=O.morphColors,j.morphTargetsCount=O.morphTargetsCount,j.numClippingPlanes=O.numClippingPlanes,j.numIntersection=O.numClipIntersection,j.vertexAlphas=O.vertexAlphas,j.vertexTangents=O.vertexTangents,j.toneMapping=O.toneMapping}function mp(E,O,j,$,Z){O.isScene!==!0&&(O=De),Lt.resetTextureUnits();let Mt=O.fog,Ct=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?O.environment:null,_t=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ee.workingColorSpace,wt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ut=R.get($.envMap||Ct,wt),qt=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Qt=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Pt=!!j.morphAttributes.position,te=!!j.morphAttributes.normal,Ne=!!j.morphAttributes.color,be=tn;$.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(be=A.toneMapping);let Me=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ii=Me!==void 0?Me.length:0,It=Nt.get($),ui=T.state.lights;if(fe===!0&&(We===!0||E!==q)){let Ee=E===q&&$.id===H;nt.setState($,E,Ee)}let ce=!1,Xn=!1;$.version===It.__version?It.needsLights&&It.lightsStateVersion!==ui.state.version||Z.isBatchedMesh&&It.batching===!1||!Z.isBatchedMesh&&It.batching===!0||Z.isBatchedMesh&&It.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&It.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&It.instancing===!1||!Z.isInstancedMesh&&It.instancing===!0||Z.isSkinnedMesh&&It.skinning===!1||!Z.isSkinnedMesh&&It.skinning===!0||Z.isInstancedMesh&&It.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&It.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&It.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&It.instancingMorph===!1&&Z.morphTexture!==null||It.envMap!==Ut||$.fog===!0&&It.fog!==Mt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==nt.numPlanes||It.numIntersection!==nt.numIntersection)||It.vertexAlphas!==qt||It.vertexTangents!==Qt||It.morphTargets!==Pt||It.morphNormals!==te||It.morphColors!==Ne||It.morphTargetsCount!==ii||It.numLightProbeGrids!==rc(T.state.lightProbeGridArray)?ce=!0:(It.outputColorSpace!==_t||It.toneMapping!==be)&&(Xn=!0):(ce=!0,It.__version=$.version);let ni=It.currentProgram;(ce===!0||Xn===!0)&&(ni=Xn===!0?pp($,O,Z,_t,be):Yi($,O,Z),D&&$.isNodeMaterial&&D.onUpdateProgram($,ni,It));let _a=!1,Mn=!1,qn=!1,oe=ni.getUniforms(),Ze=It.uniforms;if(gt.useProgram(ni.program)&&(_a=!0,Mn=!0,qn=!0),$.id!==H&&(H=$.id,Mn=!0),_a||q!==E){gt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),oe.setValue(B,"projectionMatrix",E.projectionMatrix),oe.setValue(B,"viewMatrix",E.matrixWorldInverse);let Xe=oe.map.cameraPosition;Xe!==void 0&&Xe.setValue(B,pe.setFromMatrixPosition(E.matrixWorld)),ae.logarithmicDepthBuffer&&oe.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&oe.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,Mn=!0,qn=!0)}if(It.needsLights&&(ui.state.sunShadowMap.length>0&&oe.setValue(B,"sunShadowMap",ui.state.sunShadowMap,Lt),ui.state.directionalShadowMap.length>0&&oe.setValue(B,"directionalShadowMap",ui.state.directionalShadowMap,Lt),ui.state.spotShadowMap.length>0&&oe.setValue(B,"spotShadowMap",ui.state.spotShadowMap,Lt),ui.state.pointShadowMap.length>0&&oe.setValue(B,"pointShadowMap",ui.state.pointShadowMap,Lt)),Z.isSkinnedMesh){oe.setOptional(B,Z,"bindMatrix"),oe.setOptional(B,Z,"bindMatrixInverse");let Ee=Z.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),oe.setValue(B,"boneTexture",Ee.boneTexture,Lt))}Z.isBatchedMesh&&(oe.setOptional(B,Z,"batchingTexture"),oe.setValue(B,"batchingTexture",Z._matricesTexture,Lt),oe.setOptional(B,Z,"batchingIdTexture"),oe.setValue(B,"batchingIdTexture",Z._indirectTexture,Lt),oe.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&oe.setValue(B,"batchingColorTexture",Z._colorsTexture,Lt));let Fi=j.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&st.update(Z,j,ni),(Mn||It.receiveShadow!==Z.receiveShadow)&&(It.receiveShadow=Z.receiveShadow,oe.setValue(B,"receiveShadow",Z.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&O.environment!==null&&(Ze.envMapIntensity.value=O.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=sy()),Mn){if(oe.setValue(B,"toneMappingExposure",A.toneMappingExposure),It.needsLights&&gp(Ze,qn),Mt&&$.fog===!0&&dt.refreshFogUniforms(Ze,Mt),dt.refreshMaterialUniforms(Ze,$,ht,Et,T.state.transmissionRenderTarget[E.id]),It.needsLights&&It.numLightProbeGrids>0){let Ee=M,Xe=0;for(let sn of T.state.lightProbeGridArray)sn.texture!==null&&(Ee.textures[Xe]=sn.texture,Ee.min[Xe]=sn.boundingBox.min,Ee.max[Xe]=sn.boundingBox.max,Ee.resolution[Xe]=sn.resolution,Xe++);for(let sn in Ee)Ee[sn].length=Xe;Ze.probesSH.value=Ee.textures,Ze.probesMin.value=Ee.min,Ze.probesMax.value=Ee.max,Ze.probesResolution.value=Ee.resolution}Xs.upload(B,hu(It),Ze,Lt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Xs.upload(B,hu(It),Ze,Lt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&oe.setValue(B,"center",Z.center),oe.setValue(B,"modelViewMatrix",Z.modelViewMatrix),oe.setValue(B,"normalMatrix",Z.normalMatrix),oe.setValue(B,"modelMatrix",Z.matrixWorld),$.uniformsGroups!==void 0){let Ee=$.uniformsGroups;for(let Xe=0,sn=Ee.length;Xe<sn;Xe++){let fu=Ee[Xe];ct.update(fu,ni),ct.bind(fu,ni)}}return ni}function gp(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function vp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(E,O,j){let $=Nt.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Nt.get(E.texture).__webglTexture=O,Nt.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:j,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let j=Nt.get(E);j.__webglFramebuffer=O,j.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,j=0){J=E,G=O,V=j;let $=null,Z=!1,Mt=!1;if(E){let _t=Nt.get(E);if(_t.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(B.FRAMEBUFFER,_t.__webglFramebuffer),tt.copy(E.viewport),at.copy(E.scissor),Dt=E.scissorTest,gt.viewport(tt),gt.scissor(at),gt.setScissorTest(Dt),H=-1;return}else if(_t.__webglFramebuffer===void 0)Lt.setupRenderTarget(E);else if(_t.__hasExternalTextures)Lt.rebindTextures(E,Nt.get(E.texture).__webglTexture,Nt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let qt=E.depthTexture;if(_t.__boundDepthTexture!==qt){if(qt!==null&&Nt.has(qt)&&(E.width!==qt.image.width||E.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Lt.setupDepthRenderbuffer(E)}}let wt=E.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(Mt=!0);let Ut=Nt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ut[O])?$=Ut[O][j]:$=Ut[O],Z=!0):E.samples>0&&Lt.useMultisampledRTT(E)===!1?$=Nt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ut)?$=Ut[j]:$=Ut,tt.copy(E.viewport),at.copy(E.scissor),Dt=E.scissorTest}else tt.copy(Rt).multiplyScalar(ht).floor(),at.copy(Ot).multiplyScalar(ht).floor(),Dt=jt;if(j!==0&&($=k),gt.bindFramebuffer(B.FRAMEBUFFER,$)&&gt.drawBuffers(E,$),gt.viewport(tt),gt.scissor(at),gt.setScissorTest(Dt),Z){let _t=Nt.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,_t.__webglTexture,j)}else if(Mt){let _t=O;for(let wt=0;wt<E.textures.length;wt++){let Ut=Nt.get(E.textures[wt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+wt,Ut.__webglTexture,j,_t)}}else if(E!==null&&j!==0){let _t=Nt.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_t.__webglTexture,j)}H=-1};function du(E){let O=Nt.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=ae.textureFormatReadable(E.format),O.__typeReadable=ae.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,j,$,Z,Mt,Ct,_t=0){if(!(E&&E.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ct!==void 0&&(wt=wt[Ct],Array.isArray(wt)&&(wt=wt[0])),wt){gt.bindFramebuffer(B.FRAMEBUFFER,wt);try{let Ut=E.textures[_t],qt=Ut.format,Qt=Ut.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_t);let Pt=du(Ut);if(Pt.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-$&&j>=0&&j<=E.height-Z&&B.readPixels(O,j,$,Z,K.convert(qt),K.convert(Qt),Mt)}finally{let Ut=J!==null?Nt.get(J).__webglFramebuffer:null;gt.bindFramebuffer(B.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(E,O,j,$,Z,Mt,Ct,_t=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ct!==void 0&&(wt=wt[Ct],Array.isArray(wt)&&(wt=wt[0])),wt)if(O>=0&&O<=E.width-$&&j>=0&&j<=E.height-Z){gt.bindFramebuffer(B.FRAMEBUFFER,wt);let Ut=E.textures[_t],qt=Ut.format,Qt=Ut.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_t);let Pt=du(Ut);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,te),B.bufferData(B.PIXEL_PACK_BUFFER,Mt.byteLength,B.STREAM_READ),B.readPixels(O,j,$,Z,K.convert(qt),K.convert(Qt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ne=J!==null?Nt.get(J).__webglFramebuffer:null;gt.bindFramebuffer(B.FRAMEBUFFER,Ne);let be=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Rd(B,be,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,te),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Mt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(te),B.deleteSync(be),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,j=0){let $=Math.pow(2,-j),Z=Math.floor(E.image.width*$),Mt=Math.floor(E.image.height*$),Ct=O!==null?O.x:0,_t=O!==null?O.y:0;Lt.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,j,0,0,Ct,_t,Z,Mt),gt.unbindTexture()},this.copyTextureToTexture=function(E,O,j=null,$=null,Z=0,Mt=0){let Ct,_t,wt,Ut,qt,Qt,Pt,te,Ne,be=E.isCompressedTexture?E.mipmaps[Mt]:E.image;if(j!==null)Ct=j.max.x-j.min.x,_t=j.max.y-j.min.y,wt=j.isBox3?j.max.z-j.min.z:1,Ut=j.min.x,qt=j.min.y,Qt=j.isBox3?j.min.z:0;else{let oe=Math.pow(2,-Z);Ct=Math.floor(be.width*oe),_t=Math.floor(be.height*oe),E.isDataArrayTexture?wt=be.depth:E.isData3DTexture?wt=Math.floor(be.depth*oe):wt=1,Ut=0,qt=0,Qt=0}$!==null?(Pt=$.x,te=$.y,Ne=$.z):(Pt=0,te=0,Ne=0);let Me=K.convert(O.format),ii=K.convert(O.type),It;O.isData3DTexture?(Lt.setTexture3D(O,0),It=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Lt.setTexture2DArray(O,0),It=B.TEXTURE_2D_ARRAY):(Lt.setTexture2D(O,0),It=B.TEXTURE_2D),gt.activeTexture(B.TEXTURE0),gt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),gt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),gt.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let ui=gt.getParameter(B.UNPACK_ROW_LENGTH),ce=gt.getParameter(B.UNPACK_IMAGE_HEIGHT),Xn=gt.getParameter(B.UNPACK_SKIP_PIXELS),ni=gt.getParameter(B.UNPACK_SKIP_ROWS),_a=gt.getParameter(B.UNPACK_SKIP_IMAGES);gt.pixelStorei(B.UNPACK_ROW_LENGTH,be.width),gt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,be.height),gt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ut),gt.pixelStorei(B.UNPACK_SKIP_ROWS,qt),gt.pixelStorei(B.UNPACK_SKIP_IMAGES,Qt);let Mn=E.isDataArrayTexture||E.isData3DTexture,qn=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let oe=Nt.get(E),Ze=Nt.get(O),Fi=Nt.get(oe.__renderTarget),Ee=Nt.get(Ze.__renderTarget);gt.bindFramebuffer(B.READ_FRAMEBUFFER,Fi.__webglFramebuffer),gt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Xe=0;Xe<wt;Xe++)Mn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.get(E).__webglTexture,Z,Qt+Xe),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.get(O).__webglTexture,Mt,Ne+Xe)),B.blitFramebuffer(Ut,qt,Ut+Ct,qt+_t,Pt,te,Pt+Ct,te+_t,B.DEPTH_BUFFER_BIT,B.NEAREST);gt.bindFramebuffer(B.READ_FRAMEBUFFER,null),gt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Z!==0||E.isRenderTargetTexture||Nt.has(E)){let oe=Nt.get(E),Ze=Nt.get(O);gt.bindFramebuffer(B.READ_FRAMEBUFFER,L),gt.bindFramebuffer(B.DRAW_FRAMEBUFFER,z);for(let Fi=0;Fi<wt;Fi++)Mn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,oe.__webglTexture,Z,Qt+Fi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,oe.__webglTexture,Z),qn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ze.__webglTexture,Mt,Ne+Fi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ze.__webglTexture,Mt),Z!==0?B.blitFramebuffer(Ut,qt,Ut+Ct,qt+_t,Pt,te,Pt+Ct,te+_t,B.COLOR_BUFFER_BIT,B.NEAREST):qn?B.copyTexSubImage3D(It,Mt,Pt,te,Ne+Fi,Ut,qt,Ct,_t):B.copyTexSubImage2D(It,Mt,Pt,te,Ut,qt,Ct,_t);gt.bindFramebuffer(B.READ_FRAMEBUFFER,null),gt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else qn?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(It,Mt,Pt,te,Ne,Ct,_t,wt,Me,ii,be.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(It,Mt,Pt,te,Ne,Ct,_t,wt,Me,be.data):B.texSubImage3D(It,Mt,Pt,te,Ne,Ct,_t,wt,Me,ii,be):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Mt,Pt,te,Ct,_t,Me,ii,be.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Mt,Pt,te,be.width,be.height,Me,be.data):B.texSubImage2D(B.TEXTURE_2D,Mt,Pt,te,Ct,_t,Me,ii,be);gt.pixelStorei(B.UNPACK_ROW_LENGTH,ui),gt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ce),gt.pixelStorei(B.UNPACK_SKIP_PIXELS,Xn),gt.pixelStorei(B.UNPACK_SKIP_ROWS,ni),gt.pixelStorei(B.UNPACK_SKIP_IMAGES,_a),Mt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(It),gt.unbindTexture()},this.initRenderTarget=function(E){Nt.get(E).__webglFramebuffer===void 0&&Lt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Lt.setTextureCube(E,0):E.isData3DTexture?Lt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Lt.setTexture2DArray(E,0):Lt.setTexture2D(E,0),gt.unbindTexture()},this.resetState=function(){G=0,V=0,J=null,gt.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var pt=Math.PI/180,as=9.81,lt=(s,t,e)=>s<t?t:s>e?e:s,Ys=(s,t,e)=>s+(t-s)*e,Gt=(s,t,e)=>{let i=lt((e-s)/(t-s),0,1);return i*i*(3-2*i)},ry=s=>(s%360+360)%360,vi=s=>(s=(s+Math.PI)%(2*Math.PI),s<0&&(s+=2*Math.PI),s-Math.PI),Le=(s,t,e,i)=>s+(t-s)*(1-Math.exp(-i/Math.max(e,1e-4))),ay=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],Wi=s=>ay[Math.round(ry(s)/22.5)%16];function Lh(s,t,e){let i=!1;for(let n=0,r=e.length-1;n<e.length;r=n++){let a=e[n][0],o=e[n][1],c=e[r][0],l=e[r][1];o>t!=l>t&&s<(c-a)*(t-o)/(l-o+1e-12)+a&&(i=!i)}return i}function vf(s,t,e){let i=1/0;for(let n=0,r=e.length-1;n<e.length;r=n++)i=Math.min(i,oy(s,t,e[r][0],e[r][1],e[n][0],e[n][1]));return Lh(s,t,e)?0:i}function oy(s,t,e,i,n,r){let a=n-e,o=r-i,c=a*a+o*o,l=c>0?((s-e)*a+(t-i)*o)/c:0;return l=lt(l,0,1),Math.hypot(s-(e+l*a),t-(i+l*o))}function ly(s,t,e){let i=e>>>0||1,n=()=>(i=i*1664525+1013904223>>>0)/4294967296,r=new Float32Array(t*t);for(let o=0;o<r.length;o++)r[o]=n();let a=new Float32Array(s*s);for(let o=0;o<s;o++){let c=o/s*t,l=Math.floor(c),h=c-l,u=h*h*(3-2*h);for(let d=0;d<s;d++){let f=d/s*t,p=Math.floor(f),v=f-p,g=v*v*(3-2*v),m=p%t,x=(p+1)%t,_=l%t,M=(l+1)%t,b=r[_*t+m],T=r[_*t+x],y=r[M*t+m],S=r[M*t+x];a[o*s+d]=(b*(1-g)+T*g)*(1-u)+(y*(1-g)+S*g)*u}}return a}function On(s,t,e,i){let n=new Float32Array(s*s),r=1,a=0,o=t;for(let c=0;c<e;c++){let l=ly(s,o,i+c*101);for(let h=0;h<n.length;h++)n[h]+=l[h]*r;a+=r,r*=.5,o*=2}for(let c=0;c<n.length;c++)n[c]/=a;return n}function Pe(s,t=0){return Number.isFinite(s)?s.toFixed(t):"\u2013"}function Ml(s,t=1){if(!Number.isFinite(s))return"\u2013";let e=s.toFixed(t);return s>0?"+"+e:e.replace("-0.0","0.0")}function Xi(s){let t=(Math.round(s)%1440+1440)%1440;return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")}var cy=[(s,t,e)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${s}/${e}/${t}`,(s,t,e)=>`https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${s}/${e}/${t}`];var Si={x0:-5600,x1:2600,y0:-3900,y1:4900},bl=(s,t)=>(s+180)/360*2**t,Ph=(s,t)=>{let e=s*Math.PI/180;return(1-Math.log(Math.tan(e)+1/Math.cos(e))/Math.PI)/2*2**t};function hy(){let s=new oi(new Uint8Array([0,0,0,0]),1,1,Be);return s.needsUpdate=!0,s}function uy(){return{tex:{value:hy()},u:{value:new Yt(0,0)},v:{value:new U(0,0,0)},on:{value:0}}}var Sl=class{constructor(t,e){this.renderer=t,this.o=e,this.mix={value:0},this.layers={},this.status="idle",this.loaded=0,this.total=0,this.failed=0}layer(t){var e;return(e=this.layers)[t]||(e[t]=uy())}plan(t,e){let i=this.o,n=i.lon+t.x0/i.kx,r=i.lon+t.x1/i.kx,a=i.lat+t.y0/i.ky,o=i.lat+t.y1/i.ky,c=Math.floor(bl(n,e)),l=Math.floor(bl(r,e)),h=Math.floor(Ph(o,e)),u=Math.floor(Ph(a,e)),d=l-c+1,f=u-h+1,p=bl(i.lon,e),v=bl(i.lon+1/i.kx,e)-p,g=(p-c)/d,m=v/d,x=z=>1-(Ph(i.lat+z/i.ky,e)-h)/f,_=t.y0,M=(t.y0+t.y1)/2,b=t.y1,T=x(_),y=x(M),S=x(b),C=(_-M)*(_-b),A=(M-_)*(M-b),P=(b-_)*(b-M),D=T/C+y/A+S/P,k=-(T*(M+b))/C-y*(_+b)/A-S*(_+M)/P,L=T*M*b/C+y*_*b/A+S*_*M/P;return{z:e,tx0:c,ty0:h,nx:d,ny:f,uA:g,uB:m,c0:L,c1:k,c2:D}}async loadLayer(t,e,i,n,r){let a=this.plan(e,i),o=this.layer(t),c=1,l=Math.max(a.nx,a.ny)*256;l>n&&(c=n/l);let h=Math.floor(256*c),u=document.createElement("canvas");u.width=a.nx*h,u.height=a.ny*h;let d=u.getContext("2d"),f=[];for(let _=0;_<a.ny;_++)for(let M=0;M<a.nx;M++)f.push([M,_]);this.total+=f.length;let p=0,v=async([_,M])=>{for(let b of cy)try{let T=await dy(b(i,a.tx0+_,a.ty0+M));d.drawImage(T,_*h,M*h,h,h),p++;break}catch{}this.loaded++,r&&r(this.loaded,this.total)},g=0,m=async()=>{for(;g<f.length;)await v(f[g++])};if(await Promise.all(Array.from({length:8},m)),this.failed+=f.length-p,p===0)return!1;let x=new Pr(u);return x.colorSpace=Ke,x.generateMipmaps=!0,x.minFilter=Ye,x.magFilter=ge,x.wrapS=x.wrapT=di,x.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),x.needsUpdate=!0,o.tex.value=x,o.u.value.set(a.uA,a.uB),o.v.value.set(a.c0,a.c1,a.c2),o.on.value=1,o.canvas=u,!0}async load(t,e,i){if(this.status==="loading"||this.status==="ready")return this.status==="ready";this.status="loading";let n=t.near,r=t.far,a=Math.min(this.renderer.capabilities.maxTextureSize,8192),o={x0:n.x0,x1:n.x1,y0:n.y0,y1:n.y1},c={x0:r.x0,x1:r.x1,y0:r.y0,y1:r.y1},l=e==="alta"?16:e==="media"?15:0;return(await Promise.all([this.loadLayer("near",o,14,a,i),this.loadLayer("far",c,e==="alta"?12:11,a,i)]))[0]?(l&&await this.loadLayer("core",Si,l,a,i),this.status="ready",!0):(this.status="failed",!1)}};function dy(s){return new Promise((t,e)=>{let i=new Image;i.crossOrigin="anonymous",i.decoding="async";let n=setTimeout(()=>e(new Error("timeout")),15e3);i.onload=()=>{clearTimeout(n),t(i)},i.onerror=()=>{clearTimeout(n),e(new Error("tile"))},i.src=s})}var wl=s=>s.map(t=>`
  uniform sampler2D uSat_${t}; uniform vec2 uSatU_${t}; uniform vec3 uSatV_${t}; uniform float uSatOn_${t};
  vec4 sat_${t}(vec2 p) {
    vec2 uv = vec2(uSatU_${t}.x + uSatU_${t}.y * p.x, uSatV_${t}.x + p.y * (uSatV_${t}.y + uSatV_${t}.z * p.y));
    vec2 e = smoothstep(vec2(0.0), vec2(0.012), uv) * smoothstep(vec2(1.0), vec2(0.988), uv);
    vec4 c = texture2D(uSat_${t}, clamp(uv, 0.0, 1.0));
    c.a *= e.x * e.y * uSatOn_${t};
    return c;
  }`).join(`
`);function Tl(s,t,e){for(let i of e){let n=t.layer(i);s.uniforms["uSat_"+i]=n.tex,s.uniforms["uSatU_"+i]=n.u,s.uniforms["uSatV_"+i]=n.v,s.uniforms["uSatOn_"+i]=n.on}s.uniforms.uSatMix=t.mix}var xe={SEA:0,BEACH:1,TOWN:2,CROP:3,GRASS:4,SCRUB:5,WOOD:6,ROCK:7,GRAVEL:8,ROAD:9,RAIL:10,PITCH:11},xf=["mare","spiaggia","paese","coltivi","prato","macchia","bosco","roccia","greto","strada","ferrovia","decollo"],El=class{constructor(t,e){this.nx=t.nx,this.ny=t.ny,this.dx=t.dx,this.x0=t.x0,this.y0=t.y0,this.x1=t.x0+(t.nx-1)*t.dx,this.y1=t.y0+(t.ny-1)*t.dx;let i=new Float32Array(e.length);for(let a=0;a<e.length;a++)i[a]=e[a]*.1-500;this.h=i;let n=1/0,r=-1/0;for(let a=0;a<i.length;a++)i[a]<n&&(n=i[a]),i[a]>r&&(r=i[a]);this.min=n,this.max=r}inside(t,e,i=0){return t>=this.x0+i&&t<=this.x1-i&&e>=this.y0+i&&e<=this.y1-i}at(t,e){return t=lt(t,0,this.nx-1),e=lt(e,0,this.ny-1),this.h[e*this.nx+t]}height(t,e){let i=(t-this.x0)/this.dx,n=(e-this.y0)/this.dx;i=lt(i,0,this.nx-1.0001),n=lt(n,0,this.ny-1.0001);let r=i|0,a=n|0,o=i-r,c=n-a,l=a*this.nx+r,h=this.h,u=this.nx;return(h[l]*(1-o)+h[l+1]*o)*(1-c)+(h[l+u]*(1-o)+h[l+u+1]*o)*c}},Dh=class{constructor(t,e,i,n){this.meta=t,this.near=e,this.far=i,this.landcover=n}height(t,e){return this.near.inside(t,e)?this.near.height(t,e):this.far.height(t,e)}grad(t,e,i=15){let n=(this.height(t+i,e)-this.height(t-i,e))/(2*i),r=(this.height(t,e+i)-this.height(t,e-i))/(2*i);return[n,r]}slopeDeg(t,e){let[i,n]=this.grad(t,e);return Math.atan(Math.hypot(i,n))*57.2958}normal(t,e,i){let[n,r]=this.grad(t,e);return i.set(-n,1,r).normalize(),i}landClass(t,e){let i=this.near;if(!i.inside(t,e))return this.height(t,e)<0?xe.SEA:-1;let n=Math.round((t-i.x0)/i.dx),r=Math.round((e-i.y0)/i.dx);return this.landcover[r*i.nx+n]}isSea(t,e){return this.height(t,e)<.05}raycast(t,e,i,n,r,a,o=6e3,c=6){let l=0,h=t,u=e,d=i,f=this.height(t,e);if(i<f)return null;for(;l<o;){let p=Math.max(c,(d-f)*.4);l+=p;let v=t+n*l,g=e+r*l,m=i+a*l,x=Math.max(this.height(v,g),0);if(m<=x){let _=l-p,M=l;for(let b=0;b<8;b++){let T=(_+M)/2,y=i+a*T,S=Math.max(this.height(t+n*T,e+r*T),0);y<=S?M=T:_=T}return{t:M,x:t+n*M,y:e+r*M,z:i+a*M}}h=v,u=g,d=m,f=x}return null}};async function Ih(s,t){let e=await fetch(s);if(!e.ok)throw new Error("Impossibile caricare "+s);let i=(await e.text()).trim(),n=atob(i),r=new Uint8Array(n.length);for(let a=0;a<n.length;a++)r[a]=n.charCodeAt(a);return t&&t(),r.buffer}async function yf(s,t){let e=await(await fetch(s+"terrain.json")).json(),[i,n,r]=await Promise.all([Ih(s+e.near.file,t),Ih(s+e.far.file,t),Ih(s+e.near.landcover,t)]),a=new El(e.near,new Uint16Array(i)),o=new El(e.far,new Uint16Array(n));return new Dh(e,a,o,new Uint8Array(r))}function _f(s){let e=On(256,8,3,11),i=On(256,16,3,23),n=On(256,32,2,37),r=new Uint8Array(256*256*4);for(let o=0;o<256*256;o++)r[o*4]=e[o]*255,r[o*4+1]=i[o]*255,r[o*4+2]=n[o]*255,r[o*4+3]=255;let a=new oi(r,256,256,Be);return a.wrapS=a.wrapT=Rn,a.magFilter=ge,a.minFilter=Ye,a.generateMipmaps=!0,a.anisotropy=s.capabilities.getMaxAnisotropy(),a.needsUpdate=!0,a}function Mf(s,t,e,i){s.onBeforeCompile=n=>{n.uniforms.uDetail=t.uDetail,n.uniforms.uDryness=t.uDryness,n.uniforms.uSnowLine=t.uSnowLine,n.uniforms.uWake=t.uWake,n.uniforms.uWakeBox=t.uWakeBox,e?Tl(n,e,i):n.uniforms.uSatMix={value:0};let r=e?i.map((a,o)=>o===0?`vec4 sc = sat_${a}(sp);`:`{ vec4 s2 = sat_${a}(sp); sc.rgb = mix(sc.rgb, s2.rgb, s2.a); sc.a = max(sc.a, s2.a); }`).join(`
`):"vec4 sc = vec4(0.0);";n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;
varying float vNUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vNUp = normalize(mat3(modelMatrix) * objectNormal).y;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vWPos; varying float vNUp;
        uniform sampler2D uDetail; uniform float uDryness; uniform float uSnowLine; uniform float uSatMix;
        uniform sampler2D uWake; uniform vec4 uWakeBox;
        ${e?wl(i):""}`).replace("#include <map_fragment>",`#include <map_fragment>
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
        }`)},s.customProgramCacheKey=()=>"terrain-v3-"+(e?i.join("-"):"nosat")}function bf(s,t,e,i=1,n=96,r=null){let a=s.near,o=Math.floor((a.nx-1)/i)+1,c=Math.floor((a.ny-1)/i)+1,l=a.x1-a.x0,h=a.y1-a.y0,u=new le({map:t,roughness:.97,metalness:0});Mf(u,e,r,["near","core"]);let d=new we;d.name="terreno-vicino";let f=120;for(let p=0;p<c-1;p+=n)for(let v=0;v<o-1;v+=n){let g=Math.min(n,o-1-v)+1,m=Math.min(n,c-1-p)+1,x={s:p===0,n:p+m-1===c-1,w:v===0,e:v+g-1===o-1},_=0;x.s&&(_+=g),x.n&&(_+=g),x.w&&(_+=m),x.e&&(_+=m);let M=g*m+_*2,b=new Float32Array(M*3),T=new Float32Array(M*3),y=new Float32Array(M*2),S=[],C=i,A=0,P=(z,G,V)=>{let J=Math.min(z*i,a.nx-1),H=Math.min(G*i,a.ny-1),q=a.x0+J*a.dx,tt=a.y0+H*a.dx,at=a.h[H*a.nx+J];b[A*3]=q,b[A*3+1]=at-V,b[A*3+2]=-tt;let Dt=(a.at(J+C,H)-a.at(J-C,H))/(2*C*a.dx),W=(a.at(J,H+C)-a.at(J,H-C))/(2*C*a.dx),I=Math.hypot(Dt,1,W);return T[A*3]=-Dt/I,T[A*3+1]=1/I,T[A*3+2]=W/I,y[A*2]=(q-a.x0)/l,y[A*2+1]=(tt-a.y0)/h,A++};for(let z=0;z<m;z++)for(let G=0;G<g;G++)P(v+G,p+z,0);for(let z=0;z<m-1;z++)for(let G=0;G<g-1;G++){let V=z*g+G,J=V+1,H=V+g,q=H+1;G+z+v+p&1?S.push(V,J,q,V,q,H):S.push(V,J,H,J,q,H)}let D=z=>{let G=[],V=[];for(let[J,H]of z)G.push(H*g+J),V.push(P(v+J,p+H,f));for(let J=0;J<G.length-1;J++)S.push(G[J],V[J],G[J+1],G[J+1],V[J],V[J+1]),S.push(G[J],G[J+1],V[J],G[J+1],V[J+1],V[J])};x.s&&D([...Array(g).keys()].map(z=>[z,0])),x.n&&D([...Array(g).keys()].map(z=>[z,m-1])),x.w&&D([...Array(m).keys()].map(z=>[0,z])),x.e&&D([...Array(m).keys()].map(z=>[g-1,z]));let k=new he;k.setAttribute("position",new me(b.subarray(0,A*3),3)),k.setAttribute("normal",new me(T.subarray(0,A*3),3)),k.setAttribute("uv",new me(y.subarray(0,A*2),2)),k.setIndex(S),k.computeBoundingSphere(),k.computeBoundingBox();let L=new kt(k,u);L.castShadow=!0,L.receiveShadow=!0,d.add(L)}return{group:d,material:u}}function Sf(s,t,e,i=null){let n=s.far,r=s.near,a=n.x1-n.x0,o=n.y1-n.y0,c=n.nx*n.ny,l=new Float32Array(c*3),h=new Float32Array(c*3),u=new Float32Array(c*2),d=(m,x,_)=>r.inside(m,x,_);for(let m=0;m<n.ny;m++)for(let x=0;x<n.nx;x++){let _=m*n.nx+x,M=n.x0+x*n.dx,b=n.y0+m*n.dx,T=n.h[_];d(M,b,-1)&&(T-=45),l[_*3]=M,l[_*3+1]=T,l[_*3+2]=-b;let y=(n.at(x+1,m)-n.at(x-1,m))/(2*n.dx),S=(n.at(x,m+1)-n.at(x,m-1))/(2*n.dx),C=Math.hypot(y,1,S);h[_*3]=-y/C,h[_*3+1]=1/C,h[_*3+2]=S/C,u[_*2]=(M-n.x0)/a,u[_*2+1]=(b-n.y0)/o}let f=[];for(let m=0;m<n.ny-1;m++)for(let x=0;x<n.nx-1;x++){let _=n.x0+x*n.dx,M=n.y0+m*n.dx;if(d(_,M,300)&&d(_+n.dx,M+n.dx,300))continue;let b=m*n.nx+x,T=b+1,y=b+n.nx,S=y+1;f.push(b,T,y,T,S,y)}let p=new he;p.setAttribute("position",new me(l,3)),p.setAttribute("normal",new me(h,3)),p.setAttribute("uv",new me(u,2)),p.setIndex(f),p.computeBoundingSphere();let v=new le({map:t,roughness:1,metalness:0});Mf(v,e,i,["far"]);let g=new kt(p,v);return g.name="terreno-lontano",g.receiveShadow=!1,g.castShadow=!1,{mesh:g,material:v}}function wf(s){let t=s.near,e=new Uint8Array(t.nx*t.ny);for(let n=0;n<e.length;n++){let r=-t.h[n];e[n]=r<=0?0:Math.min(255,Math.round(r/60*255))}let i=new oi(e,t.nx,t.ny,Fn,Ue);return i.magFilter=ge,i.minFilter=ge,i.wrapS=i.wrapT=di,i.needsUpdate=!0,i}function Nh(s,t,e=!0){return new Promise((i,n)=>{new Gr().load(s,r=>{e&&(r.colorSpace=Ke),r.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),r.generateMipmaps=!0,r.minFilter=Ye,r.wrapS=r.wrapT=di,i(r)},void 0,n)})}var Zs=class s extends kt{constructor(){let t=s.SkyShader,e=new gi({name:t.name,uniforms:ml.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:Qe,depthWrite:!1});super(new je(1,1,1),e),this.isSky=!0}};Zs.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new U},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};function Tf(s,t){let e=new Date(Date.UTC(s,t+1,0,1,0,0));return e.setUTCDate(e.getUTCDate()-e.getUTCDay()),e}function Ef(s){let t=s.getUTCFullYear(),e=Tf(t,2),i=Tf(t,9);return s>=e&&s<i?2:1}function os(s,t){let[e,i,n]=s.split("-").map(Number),r=Date.UTC(e,i-1,n,0,0,0),a=new Date(r+(t-60)*6e4),o=Ef(a);return a=new Date(r+(t-o*60)*6e4),a}function Ks(s){let[t,e,i]=s.split("-").map(Number);return Math.round((Date.UTC(t,e-1,i)-Date.UTC(t,0,1))/864e5)+1}function ls(s,t,e){let n=(s.getTime()/864e5+24405875e-1-2451545)/36525,r=((280.46646+n*(36000.76983+3032e-7*n))%360+360)%360,a=357.52911+n*(35999.05029-1537e-7*n),o=.016708634-n*(42037e-9+1267e-10*n),c=a*pt,l=Math.sin(c)*(1.914602-n*(.004817+14e-6*n))+Math.sin(2*c)*(.019993-101e-6*n)+Math.sin(3*c)*289e-6,h=r+l,u=125.04-1934.136*n,d=h-.00569-.00478*Math.sin(u*pt),p=23+(26+(21.448-n*(46.815+n*(59e-5-n*.001813)))/60)/60+.00256*Math.cos(u*pt),v=Math.asin(Math.sin(p*pt)*Math.sin(d*pt)),g=Math.tan(p*pt/2)**2,m=r*pt,x=4/pt*(g*Math.sin(2*m)-2*o*Math.sin(c)+4*o*g*Math.sin(c)*Math.cos(2*m)-.5*g*g*Math.sin(4*m)-1.25*o*o*Math.sin(2*c)),M=(s.getUTCHours()*60+s.getUTCMinutes()+s.getUTCSeconds()/60+s.getUTCMilliseconds()/6e4+x+4*e)%1440;M<0&&(M+=1440);let b=M/4-180,T=t*pt,y=b*pt,S=lt(Math.sin(T)*Math.sin(v)+Math.cos(T)*Math.cos(v)*Math.cos(y),-1,1),A=90-Math.acos(S)/pt,P=0;if(A<85&&A>-.575){let k=Math.tan(A*pt);A>5?P=58.1/k-.07/k**3+86e-6/k**5:P=1735+A*(-518.2+A*(103.4+A*(-12.79+A*.711)))}else A<=-.575&&(P=-20.774/Math.tan(A*pt));A+=P/3600;let D=(Math.atan2(Math.sin(y),Math.cos(y)*Math.sin(T)-Math.tan(v)*Math.cos(T))/pt+180+360)%360;return{elevation:A,azimuth:D,declination:v/pt}}function Af(s,t,e){let i=null,n=null,r=null;for(let a=0;a<=1440;a+=2){let o=ls(os(s,a),t,e).elevation;r!==null&&(r<-.833&&o>=-.833&&i===null&&(i=a),r>=-.833&&o<-.833&&(n=a)),r=o}return{rise:i,set:n}}function Rf(s,t,e){let i=s*pt,n=t*pt;return e.set(Math.sin(n)*Math.cos(i),Math.sin(i),-Math.cos(n)*Math.cos(i)),e}function Cf(s){let t=[[1,1700],[45,1650],[80,1900],[110,2300],[140,2800],[165,3600],[290,3600],[315,2500],[340,1900],[366,1700]],e=[[1,.05],[60,0],[110,.1],[150,.45],[190,.85],[235,.95],[270,.75],[300,.4],[330,.15],[366,.05]],i=n=>{for(let r=1;r<n.length;r++)if(s<=n[r][0]){let a=(s-n[r-1][0])/(n[r][0]-n[r-1][0]);return n[r-1][1]+(n[r][1]-n[r-1][1])*a}return n[n.length-1][1]};return{snowLine:i(t),dryness:i(e)}}var Al=class{constructor(t,e,i){this.renderer=t,this.scene=e,this.lat=i.lat,this.lon=i.lon,this.center=i.center,this.shadowRadius=i.shadowRadius,this.sky=new Zs,this.sky.scale.setScalar(3e5),this.sky.renderOrder=-10,this.sky.frustumCulled=!1;let n=this.sky.material.uniforms;n.turbidity.value=3.2,n.rayleigh.value=1.25,n.mieCoefficient.value=.0045,n.mieDirectionalG.value=.86,n.cloudCoverage.value=0,e.add(this.sky),this.envScene=new Jn,this.envSky=new Zs,this.envSky.scale.setScalar(3e5);let r=this.envSky.material.uniforms;for(let c of["turbidity","rayleigh","mieCoefficient","mieDirectionalG"])r[c].value=n[c].value;r.cloudCoverage.value=0,r.showSunDisc.value=0,this.envScene.add(this.envSky),this.pmrem=new qs(t),this.envRT=null,this.sun=new $r(16777215,4),this.sun.castShadow=!0;let a=this.sun.shadow;a.mapSize.set(i.shadowSize,i.shadowSize);let o=this.shadowRadius;a.camera.left=-o,a.camera.right=o,a.camera.top=o,a.camera.bottom=-o,a.camera.near=100,a.camera.far=8e4,a.bias=-4e-4,a.normalBias=6,a.radius=2,this.sun.target.position.copy(this.center),e.add(this.sun),e.add(this.sun.target),this.hemi=new Wr(12572415,7037264,.25),e.add(this.hemi),e.fog=new Tr(11189196,22e-6),this.visibility=6e4,this.sunDir=new U(0,1,0),this.lastEnvDir=new U(0,-1,0),this.elevation=45,this.azimuth=180,this.veil=0,this.fogRT=new fi(32,16,{type:Ue}),this.fogCam=new ke(70,2,1,1e6),this.fogBuf=new Uint8Array(512*4),this.fogTimer=0,this.fogColor=new zt(11189196)}setVisibility(t){this.visibility=t,this.scene.fog.density=Math.sqrt(-Math.log(.03))/t}setTime(t){let e=ls(t,this.lat,this.lon);this.elevation=e.elevation,this.azimuth=e.azimuth,Rf(e.elevation,e.azimuth,this.sunDir),this.sky.material.uniforms.sunPosition.value.copy(this.sunDir),this.envSky.material.uniforms.sunPosition.value.copy(this.sunDir);let i=Math.max(e.elevation,-2),n=1/(Math.sin(Math.max(i,.5)*pt)+.50572*Math.pow(Math.max(i,.5)+6.07995,-1.6364)),a=[.045,.085,.19].map(l=>Math.exp(-l*n)),o=Math.max(...a);this.sun.color.setRGB(a[0]/o,a[1]/o,a[2]/o);let c=Gt(-1.5,4,e.elevation);this.sun.intensity=7.2*c*(.3+.7*a[1])*(1-.55*this.veil),this.hemi.intensity=.04+.1*Gt(-6,25,e.elevation),this.scene.environmentIntensity=.15+.45*Gt(-6,18,e.elevation),this.sun.position.copy(this.center).addScaledVector(this.sunDir,4e4),this.sun.target.position.copy(this.center),this.sun.target.updateMatrixWorld(),this.sun.shadow.needsUpdate=!0,this.renderer.shadowMap.needsUpdate=!0,(this.sunDir.angleTo(this.lastEnvDir)>.6*pt||!this.envRT)&&this.updateEnv()}setVeil(t,e){let i=Math.abs(t-this.veil)>.02;this.veil=t;for(let n of[this.sky,this.envSky]){let r=n.material.uniforms;r.cloudCoverage.value=t>.02?.25+.6*t:0,r.cloudDensity.value=.18+.45*t,r.cloudElevation.value=.15,r.cloudScale.value=12e-5,r.time.value=e}return i}updateEnv(){this.envRT&&this.envRT.dispose(),this.envRT=this.pmrem.fromScene(this.envScene,0,1,1e6),this.scene.environment=this.envRT.texture,this.lastEnvDir.copy(this.sunDir)}update(t,e){if(this.sky.position.copy(e.position),this.fogTimer-=t,this.fogTimer>0)return;this.fogTimer=.4;let i=new U;e.getWorldDirection(i),i.y=0,i.lengthSq()<1e-6&&i.set(0,0,-1),i.normalize(),this.fogCam.position.set(0,0,0),this.fogCam.lookAt(i.x,.05,i.z);let n=this.renderer.getRenderTarget(),r=this.renderer.shadowMap.autoUpdate;this.renderer.shadowMap.autoUpdate=!1,this.renderer.setRenderTarget(this.fogRT),this.renderer.render(this.envScene,this.fogCam),this.renderer.setRenderTarget(n),this.renderer.shadowMap.autoUpdate=r,!this.fogPending&&(this.fogPending=!0,this.renderer.readRenderTargetPixelsAsync(this.fogRT,0,0,32,16,this.fogBuf).then(()=>{this.fogPending=!1,this.applyFog()}).catch(()=>{this.fogPending=!1}))}applyFog(){let t=0,e=0,i=0,n=0;for(let a=7;a<=9;a++)for(let o=4;o<28;o++){let c=(a*32+o)*4;t+=this.fogBuf[c]/255,e+=this.fogBuf[c+1]/255,i+=this.fogBuf[c+2]/255,n++}if(t/=n,e/=n,i/=n,!Number.isFinite(t+e+i))return;let r=.82;this.fogColor.setRGB(lt(t*r,0,4),lt(e*r,0,4),lt(i*r,0,4)),this.scene.fog.color.lerp(this.fogColor,.6)}dispose(){this.envRT&&this.envRT.dispose(),this.pmrem.dispose(),this.fogRT.dispose()}};function fy(s){let e=On(256,8,4,5),i=new Uint8Array(256*256*4);for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=e[r*256+(a+1)%256]-e[r*256+(a-1+256)%256],c=e[(r+1)%256*256+a]-e[(r-1+256)%256*256+a],l=-o*6,h=-c*6,u=1,d=Math.hypot(l,h,u),f=(r*256+a)*4;i[f]=(l/d*.5+.5)*255,i[f+1]=(h/d*.5+.5)*255,i[f+2]=(u/d*.5+.5)*255,i[f+3]=255}let n=new oi(i,256,256,Be);return n.wrapS=n.wrapT=Rn,n.minFilter=Ye,n.magFilter=ge,n.generateMipmaps=!0,n.anisotropy=s.capabilities.getMaxAnisotropy(),n.needsUpdate=!0,n}function Lf(s,t,e){let i=t.near,n=new Hi(4e5,4e5,1,1);n.rotateX(-Math.PI/2);let r={uTime:{value:0},uWaves:{value:fy(s)},uDepth:{value:e},uDepthRect:{value:new ve(i.x0,i.y0,i.x1-i.x0,i.y1-i.y0)},uWaveAmp:{value:.55}},a=new le({color:406090,roughness:.055,metalness:0,transparent:!0,envMapIntensity:1});a.onBeforeCompile=c=>{Object.assign(c.uniforms,r),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
        #include <opaque_fragment>`)},a.customProgramCacheKey=()=>"sea-v1";let o=new kt(n,a);return o.name="mare",o.receiveShadow=!0,o.renderOrder=2,o.frustumCulled=!1,{mesh:o,uniforms:r}}function Fh(s,t,e,i){let n=[t[0]-s[0],t[1]-s[1],t[2]-s[2]],r=[i[0]-e[0],i[1]-e[1],i[2]-e[2]],a=[s[0]-e[0],s[1]-e[1],s[2]-e[2]],o=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],c=r[0]*r[0]+r[1]*r[1]+r[2]*r[2],l=r[0]*a[0]+r[1]*a[1]+r[2]*a[2],h,u;if(o<=1e-9&&c<=1e-9)h=u=0;else if(o<=1e-9)h=0,u=lt(l/c,0,1);else{let v=n[0]*a[0]+n[1]*a[1]+n[2]*a[2];if(c<=1e-9)u=0,h=lt(-v/o,0,1);else{let g=n[0]*r[0]+n[1]*r[1]+n[2]*r[2],m=o*c-g*g;h=m!==0?lt((g*l-v*c)/m,0,1):0,u=(g*h+l)/c,u<0?(u=0,h=lt(-v/o,0,1)):u>1&&(u=1,h=lt((g-v)/o,0,1))}}let d=s[0]+n[0]*h-(e[0]+r[0]*u),f=s[1]+n[1]*h-(e[1]+r[1]*u),p=s[2]+n[2]*h-(e[2]+r[2]*u);return Math.sqrt(d*d+f*f+p*p)}var kn=200,Rl=class{constructor(t,e){this.terrain=t,this.lines=e.lines||[],this.grid=new Map,this.towers=[],this.group=new we,this.group.name="linee-elettriche",this.build()}addSeg(t,e,i){let n={a:t,b:e,kind:i},r=Math.floor(Math.min(t[0],e[0])/kn),a=Math.floor(Math.max(t[0],e[0])/kn),o=Math.floor(Math.min(t[1],e[1])/kn),c=Math.floor(Math.max(t[1],e[1])/kn);for(let l=r;l<=a;l++)for(let h=o;h<=c;h++){let u=l+","+h,d=this.grid.get(u);d||this.grid.set(u,d=[]),d.push(n)}}build(){let t=[],e=[],i=this.terrain;for(let o of this.lines){let c=o.pts.map(v=>[v[0],v[1],Math.max(i.height(v[0],v[1]),0)]);if(c.length<2)continue;let l=o.kind==="hv",h=o.tower,u=l?[[-4.6,.7*h],[4.6,.7*h],[3.4,.86*h],[0,h]]:[[-.75,h],[0,h+.35],[.75,h]],d=[];for(let v=0;v<c.length;v++){let g=c[Math.max(0,v-1)],m=c[Math.min(c.length-1,v+1)],x=m[0]-g[0],_=m[1]-g[1],M=Math.hypot(x,_)||1;d.push([x/M,_/M])}let f=c.map((v,g)=>{let[m,x]=d[g],_=x,M=-m;return u.map(([b,T])=>[v[0]+_*b,v[1]+M*b,v[2]+T])});c.forEach((v,g)=>{this.towers.push({x:v[0],y:v[1],z0:v[2],z1:v[2]+h+1,r:l?4.5:1});let[m,x]=d[g],_=x,M=-m,b=(y,S,C)=>[v[0]+_*y+m*S,v[1]+M*y+x*S,v[2]+C],T=(y,S)=>{e.push(y,S)};if(l){let C=(D,k)=>[b(-D,-D,k),b(D,-D,k),b(D,D,k),b(-D,D,k)],P=[0,.22,.42,.58,.7,.86,1].map(D=>D*h).map(D=>C(3.2+(.8-3.2)*(D/h),D));for(let D=0;D<P.length;D++)for(let k=0;k<4;k++)T(P[D][k],P[D][(k+1)%4]),D+1<P.length&&(T(P[D][k],P[D+1][k]),T(P[D][k],P[D+1][(k+1)%4]));for(let[D,k]of u.slice(0,3))T(b(0,0,k),b(D,0,k)),T(b(D*.2,0,k+1.6),b(D,0,k)),T(b(D,0,k),b(D,0,k-1.6))}else T(b(0,0,0),b(0,0,h+.6)),T(b(-.9,0,h),b(.9,0,h))});let p=l?.03:.02;for(let v=0;v<c.length-1;v++){let g=Math.hypot(c[v+1][0]-c[v][0],c[v+1][1]-c[v][1]),m=lt(g*p,1,l?22:8),x=Math.max(4,Math.min(16,Math.round(g/30)));for(let _=0;_<u.length;_++){let M=f[v][_],b=f[v+1][_],T=M;for(let y=1;y<=x;y++){let S=y/x,C=M[0]+(b[0]-M[0])*S,A=M[1]+(b[1]-M[1])*S,P=M[2]+(b[2]-M[2])*S-4*m*S*(1-S);P=Math.max(P,Math.max(i.height(C,A),0)+(l?8:5));let D=[C,A,P];t.push(T,D),this.addSeg(T,D,o.kind),T=D}}}}let n=o=>{let c=new Float32Array(o.length*3);return o.forEach((l,h)=>{c[h*3]=l[0],c[h*3+1]=l[2],c[h*3+2]=-l[1]}),c},r=new he;r.setAttribute("position",new me(n(t),3)),this.cables=new mn(r,new Ai({color:2829616,transparent:!0,opacity:.9}));let a=new he;a.setAttribute("position",new me(n(e),3)),this.towerMesh=new mn(a,new Ai({color:6119782})),this.cables.frustumCulled=!1,this.towerMesh.frustumCulled=!1,this.group.add(this.cables,this.towerMesh)}collide(t,e,i,n,r){let a=Math.sin(n),c=Math.cos(n),l=-a,h=[t,e,i+.9],u=[t,e,i+1+r.lines],d=r.span*.4,f=[u[0]-c*d,u[1]-l*d,u[2]-r.lines*.22],p=[u[0]+c*d,u[1]+l*d,u[2]-r.lines*.22],v=new Set;for(let g of[h,u,f,p])v.add(Math.floor(g[0]/kn)+","+Math.floor(g[1]/kn));for(let g of v){let m=this.grid.get(g);if(m){for(let x of m)if(!(Math.abs(x.a[2]-i)>60&&Math.abs(x.b[2]-i)>60)&&(Fh(h,u,x.a,x.b)<.8||Fh(f,p,x.a,x.b)<.8))return{what:x.kind==="hv"?"cavi dell'alta tensione":"cavi della media tensione"}}}for(let g of this.towers)if(Math.abs(g.x-t)<8&&Math.abs(g.y-e)<8&&i<g.z1&&Math.hypot(g.x-t,g.y-e)<g.r)return{what:"un traliccio"};return null}nearestDistance(t,e,i){let n=1/0,r=Math.floor(t/kn),a=Math.floor(e/kn);for(let o=r-1;o<=r+1;o++)for(let c=a-1;c<=a+1;c++){let l=this.grid.get(o+","+c);if(l)for(let h of l)n=Math.min(n,Fh([t,e,i],[t,e,i],h.a,h.b))}return n}};var Js=.98;var Uh=.2,py=1.5;function my(s){return lt(.58+.0075*(20-s),.45,.92)}var js={tmax:22,amp:9,td:10,t1500:8,lapse:.75,lapseUp:.62,invBase:1900,invThick:200,invDT:3,w0dir:90,w0kmh:5,w1dir:270,w1kmh:10,w2dir:270,w2kmh:20,veilAm:0,veilPm:.1,tsea:17,breeze:1,dTd:.2,dT1500:0},Oh={blu:{label:"Blu stabile",p:{tmax:21,amp:9,td:2,t1500:10,lapse:.62,lapseUp:.55,invBase:1300,invThick:250,invDT:4,w0kmh:4,w1kmh:8,w2kmh:15,veilAm:0,veilPm:0,dTd:0,dT1500:.1}},piatti:{label:"Cumuli piatti",p:{tmax:22,amp:9,td:12,t1500:8.5,lapse:.74,lapseUp:.6,invBase:1800,invThick:250,invDT:4,w0kmh:5,w1kmh:10,w2kmh:18,veilAm:0,veilPm:.05,dTd:.1,dT1500:0}},buona:{label:"Bella termica",p:{tmax:24,amp:11,td:8,t1500:7,lapse:.82,lapseUp:.62,invBase:2600,invThick:200,invDT:2.5,w0kmh:6,w1kmh:10,w2kmh:18,veilAm:0,veilPm:.05,dTd:.1,dT1500:-.1}},sovra:{label:"Sovrasviluppo",p:{tmax:26,amp:10,td:14,t1500:9,lapse:.88,lapseUp:.78,invBase:4200,invThick:150,invDT:.5,w0kmh:5,w1kmh:8,w2kmh:12,veilAm:0,veilPm:.15,dTd:.4,dT1500:-.3}},velata:{label:"Velata",p:{tmax:20,amp:6,td:9,t1500:8,lapse:.72,lapseUp:.6,invBase:2e3,invThick:200,invDT:2,w0kmh:6,w1kmh:12,w2kmh:25,veilAm:.35,veilPm:.8,dTd:.2,dT1500:0}},ventosa:{label:"Ventosa",p:{tmax:21,amp:7,td:6,t1500:8,lapse:.75,lapseUp:.62,invBase:2200,invThick:200,invDT:2,w0dir:300,w0kmh:18,w1dir:300,w1kmh:30,w2dir:290,w2kmh:45,veilAm:0,veilPm:.1,dTd:0,dT1500:0}}};function Qs(s){return 19.5-5*Math.cos(2*Math.PI*(s-45)/365)}function Cl(s,t){let e=(s+180)*pt,i=t/3.6;return[i*Math.sin(e),i*Math.cos(e)]}var Ll=class{constructor(t){this.p={...js,...t||{}},this.minutes=750,this.sunElev=45,this.cache=null}set(t){Object.assign(this.p,t),this.cache=null}hour(){return this.minutes/60}surfaceT(t=this.minutes){let e=this.p,i=t/60,n=this.veilAt(t),r=e.tmax-3.5*n,a=r-e.amp*(1-.4*n),o;return i<6.5?o=0:i<14.5?o=.5-.5*Math.cos(Math.PI*(i-6.5)/8):o=1-.45*Gt(14.5,21,i),a+(r-a)*o}tdAt(t=this.minutes){return this.p.td+this.p.dTd*(t/60-12)}t1500At(t=this.minutes){return this.p.t1500+this.p.dT1500*(t/60-12)}veilAt(t=this.minutes){let e=t/60;return lt(Ys(this.p.veilAm,this.p.veilPm,Gt(9,17,e)),0,1)}envT(t,e=this.minutes){let i=this.p,n=i.invBase+i.invThick,r=o=>i.invDT*lt((o-i.invBase)/Math.max(10,i.invThick),0,1),a=o=>i.lapse*Math.min(o,n)+(i.lapseUp??i.lapse)*Math.max(0,o-n);return this.t1500At(e)-(a(t)-a(1500))/100+r(t)-r(1500)}parcel(t,e,i=0,n=this.minutes){let r=Math.max(0,(t-e)/(Js-Uh)*100),a=i,o=null,c=null,l=20,h=650,u=new Float32Array(h+2),d=t;for(let x=0;x<=h+1;x++){u[x]=d;let _=x*l;d-=(_<r?Js:my(d))*l/100}let f=x=>{let _=lt(x/l,0,h-.001),M=_|0;return u[M]+(u[M+1]-u[M])*(_-M)},p=f(i)-this.envT(i,n);if(p<=0)return{lcl:r,top:i,cloudTop:null,startEx:p,cu:!1,depth:0,Tp:f};let v=20,g=p;for(a=i+v;a<13e3;a+=v){let x=f(a)-this.envT(a,n);if(x<=0){let _=a-v*(x/(x-g));if(_<=r){o=_;break}c=_,o=r;break}g=x}o===null&&(o=r,c=13e3);let m=c!==null&&c>r+30;return{lcl:r,top:m?r:o,dryTop:m?r:o,cloudTop:m?c:null,startEx:p,cu:m,depth:m?c-r:0,Tp:f}}diag(t=this.minutes,e=this.sunElev){let i=this.surfaceT(t),n=Math.min(this.tdAt(t),i),r=i+py,a=this.parcel(r,n,0,t),o=this.veilAt(t),l=.3*(Math.pow(Math.max(0,Math.sin(e*pt)),1.25)*(1-.75*o)),h=a.top,u=h>50?Math.cbrt(.034*l*h):0,d=a.cu?1-Gt(0,500,this.p.invBase-a.lcl):0,f=a.cu?lt(d*Gt(.5,3.5,this.p.invDT)*(.6+.4*Gt(400,0,a.depth)),0,1):0,p;return h<150||u<.4?p="stabile, termica assente o debolissima":a.cu?a.depth<350?p=f>.5?"cumuli piatti che si allargano":"cumuli piatti":a.depth<1500?p=f>.5?"cumuli che si allargano e coprono":"cumuli":a.depth<3500?p="cumuli sviluppati (congestus)":p="sovrasviluppo: rischio temporale":p="termiche blu, senza cumuli",{minutes:t,Ts:i,Td:n,T0:r,lcl:a.lcl,zi:h,cu:a.cu,cloudTop:a.cloudTop,depth:a.depth,wstar:u,flux:l,veil:o,spread:f,sky:p,startEx:a.startEx,Tp:a.Tp}}freeWind(t){let e=this.p,i=Cl(e.w0dir,e.w0kmh*1.45),n=Cl(e.w1dir,e.w1kmh),r=Cl(e.w2dir,e.w2kmh);if(t<=1e3){let o=lt(t/1e3,0,1);return[Ys(i[0],n[0],o),Ys(i[1],n[1],o)]}let a=lt((t-1e3)/1500,0,1);return[Ys(n[0],r[0],a),Ys(n[1],r[1],a)]}surfaceWind(){return Cl(this.p.w0dir,this.p.w0kmh)}breeze(t=this.minutes,e=120){if(!this.p.breeze)return{k:0,max:0};let n=this.surfaceT(t)-(this.p.tsea??Qs(e)),r=t/60,a=Gt(1.5,8,n)*Gt(9,12,r)*(1-Gt(17.5,20,r)),[o]=this.surfaceWind();return a*=lt(1-Math.max(0,o)/6,.15,1),{k:a,max:1.5+3*a,dT:n}}forecast(t,e=8,i=18){let n=[];for(let r=e;r<=i;r+=.5){let a=r*60,o=this.diag(a,t(a));n.push({h:r,...o,br:this.breeze(a).max*this.breeze(a).k})}return n}};function Pl(s,t,e){let i=[],n=t.p.w1kmh,r=t.p.w0kmh,a=0;s.wstar>.4&&(a+=lt((s.wstar-.4)/2,0,1)*2),s.zi>600&&(a+=lt((s.zi-600)/1200,0,1)),n>25||r>20?(i.push("vento forte in quota: termiche spezzate, attenzione al sottovento"),a-=1.5):n>18&&i.push("vento sostenuto in quota"),s.depth>3500?(i.push("sviluppo verticale: rischio temporale e risucchio"),a-=2):s.depth>1500&&i.push("cumuli alti: occhio al risucchio sotto la base"),s.spread>.5&&i.push("i cumuli tendono a coprire il sole"),s.veil>.5&&i.push("velature: riscaldamento ridotto"),e>16&&i.push(`brezza forte in atterraggio (${Math.round(e)} km/h)`);let o=s.wstar*1.15,c=s.zi<150||s.wstar<.4?"nessuna termica sfruttabile":o<1?"termica debole":o<2?"termica moderata":o<3?"termica buona":"termica forte",l=a>2?"giornata buona":a>1?"giornata volabile":a>0?"volabile, ma povera":"poco volabile";return a<-.5&&(l="sconsigliata"),{verdict:l,term:c,climb:o,notes:i}}var Ie=90,If={[xe.SEA]:0,[xe.BEACH]:.6,[xe.TOWN]:.9,[xe.CROP]:.62,[xe.GRASS]:.75,[xe.SCRUB]:.7,[xe.WOOD]:.42,[xe.ROCK]:1,[xe.GRAVEL]:.88,[xe.ROAD]:.95,[xe.RAIL]:.9,[xe.PITCH]:.8},gy=new Set([xe.CROP,xe.GRASS,xe.SCRUB]);function Df(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function kh(s,t,e,i){let n=Math.ceil(i*2.5),r=[],a=0;for(let l=-n;l<=n;l++){let h=Math.exp(-(l*l)/(2*i*i));r.push(h),a+=h}for(let l=0;l<r.length;l++)r[l]/=a;let o=new Float32Array(s.length),c=new Float32Array(s.length);for(let l=0;l<e;l++)for(let h=0;h<t;h++){let u=0;for(let d=-n;d<=n;d++)u+=s[l*t+lt(h+d,0,t-1)]*r[d+n];o[l*t+h]=u}for(let l=0;l<e;l++)for(let h=0;h<t;h++){let u=0;for(let d=-n;d<=n;d++)u+=o[lt(l+d,0,e-1)*t+h]*r[d+n];c[l*t+h]=u}return c}function Pf(s,t,e){let n=new Float32Array(t*e);for(let o=0;o<n.length;o++)n[o]=s[o]?0:1e9;let r=Ie,a=Ie*1.4142;for(let o=0;o<e;o++)for(let c=0;c<t;c++){let l=o*t+c;c>0&&(n[l]=Math.min(n[l],n[l-1]+r)),o>0&&(n[l]=Math.min(n[l],n[l-t]+r)),c>0&&o>0&&(n[l]=Math.min(n[l],n[l-t-1]+a)),c<t-1&&o>0&&(n[l]=Math.min(n[l],n[l-t+1]+a))}for(let o=e-1;o>=0;o--)for(let c=t-1;c>=0;c--){let l=o*t+c;c<t-1&&(n[l]=Math.min(n[l],n[l+1]+r)),o<e-1&&(n[l]=Math.min(n[l],n[l+t]+r)),c<t-1&&o<e-1&&(n[l]=Math.min(n[l],n[l+t+1]+a)),c>0&&o<e-1&&(n[l]=Math.min(n[l],n[l+t-1]+a))}return n}var Bh=class{constructor(t){let e=t.near;this.x0=e.x0,this.y0=e.y0,this.nx=Math.floor((e.x1-e.x0)/Ie)+1,this.ny=Math.floor((e.y1-e.y0)/Ie)+1;let i=this.nx*this.ny;this.h=new Float32Array(i),this.cls=new Uint8Array(i);for(let l=0;l<this.ny;l++)for(let h=0;h<this.nx;h++){let u=this.x0+h*Ie,d=this.y0+l*Ie,f=0;for(let p=-1;p<=1;p++)for(let v=-1;v<=1;v++)f+=e.height(u+p*30,d+v*30);this.h[l*this.nx+h]=f/9,this.cls[l*this.nx+h]=t.landClass(u,d)}this.hs=kh(this.h,this.nx,this.ny,2),this.hs1=kh(this.h,this.nx,this.ny,1),this.gx=new Float32Array(i),this.gy=new Float32Array(i),this.nrm=new Float32Array(i*3),this.lap=new Float32Array(i);for(let l=0;l<this.ny;l++)for(let h=0;h<this.nx;h++){let u=l*this.nx+h,d=(g,m,x)=>g[lt(x,0,this.ny-1)*this.nx+lt(m,0,this.nx-1)];this.gx[u]=(d(this.hs,h+1,l)-d(this.hs,h-1,l))/(2*Ie),this.gy[u]=(d(this.hs,h,l+1)-d(this.hs,h,l-1))/(2*Ie);let f=(d(this.h,h+1,l)-d(this.h,h-1,l))/(2*Ie),p=(d(this.h,h,l+1)-d(this.h,h,l-1))/(2*Ie),v=Math.hypot(f,p,1);this.nrm[u*3]=-f/v,this.nrm[u*3+1]=-p/v,this.nrm[u*3+2]=1/v,this.lap[u]=(d(this.hs1,h+1,l)+d(this.hs1,h-1,l)+d(this.hs1,h,l+1)+d(this.hs1,h,l-1)-4*d(this.hs1,h,l))/(Ie*Ie)}let n=new Uint8Array(i),r=new Uint8Array(i);for(let l=0;l<i;l++)n[l]=this.cls[l]===xe.SEA||this.h[l]<.05?1:0,r[l]=1-n[l];let a=Pf(r,this.nx,this.ny),o=Pf(n,this.nx,this.ny);this.sd=new Float32Array(i);for(let l=0;l<i;l++)this.sd[l]=n[l]?-a[l]:o[l];let c=kh(this.sd,this.nx,this.ny,3);this.cx=new Float32Array(i),this.cy=new Float32Array(i);for(let l=0;l<this.ny;l++)for(let h=0;h<this.nx;h++){let u=l*this.nx+h,d=(g,m)=>c[lt(m,0,this.ny-1)*this.nx+lt(g,0,this.nx-1)],f=d(h+1,l)-d(h-1,l),p=d(h,l+1)-d(h,l-1),v=Math.hypot(f,p)||1;this.cx[u]=f/v,this.cy[u]=p/v}this.sea=n}inside(t,e){return t>=this.x0&&e>=this.y0&&t<=this.x0+(this.nx-1)*Ie&&e<=this.y0+(this.ny-1)*Ie}sample(t,e,i){let n=(e-this.x0)/Ie,r=(i-this.y0)/Ie;n=lt(n,0,this.nx-1.001),r=lt(r,0,this.ny-1.001);let a=n|0,o=r|0,c=n-a,l=r-o,h=o*this.nx+a,u=this.nx;return(t[h]*(1-c)+t[h+1]*c)*(1-l)+(t[h+u]*(1-c)+t[h+u+1]*c)*l}shadowed(t,e,i,n){if(n<=.01)return!0;let r=t%this.nx,a=t/this.nx|0,o=this.h[t]+5,c=Math.hypot(e,i)||1e-6,l=e/c,h=i/c,u=n/c;for(let d=Ie;d<6e3;d+=Ie){let f=Math.round(r+l*d/Ie),p=Math.round(a+h*d/Ie);if(f<0||p<0||f>=this.nx||p>=this.ny)return!1;if(this.h[p*this.nx+f]>o+u*d)return!0}return!1}pickSources(t=240,e=420,i=7){let n=Df(i),r=[];for(let o=2;o<this.ny-2;o++)for(let c=2;c<this.nx-2;c++){let l=o*this.nx+c;if(this.sea[l]||this.sd[l]<120)continue;let h=0,u=0;for(let v=-1;v<=1;v++)for(let g=-1;g<=1;g++)h+=If[this.cls[l+v*this.nx+g]]??.6,u++;h/=u;let d=lt(-this.lap[l]*900,0,1.5),f=Math.hypot(this.gx[l],this.gy[l]),p=h*(.3+d)*(.65+.35*Gt(.08,.45,f))*(.85+.3*n());r.push({k:l,i:c,j:o,score:p,e:h})}r.sort((o,c)=>c.score-o.score);let a=[];for(let o of r){if(a.length>=t)break;let c=this.x0+o.i*Ie,l=this.y0+o.j*Ie;if(a.some(u=>(u.x-c)**2+(u.y-l)**2<e*e))continue;let h=[];for(let u=-3;u<=3;u++)for(let d=-3;d<=3;d++){if(u*u+d*d>10)continue;let f=o.i+d,p=o.j+u;f<0||p<0||f>=this.nx||p>=this.ny||h.push(p*this.nx+f)}a.push({x:c,y:l,h:this.h[o.k],eff:o.e,cells:h,k:o.k,score:o.score})}return a}},zh=class{constructor(t,e,i,n){this.src=t,this.x=t.x+(n()-.5)*60,this.y=t.y+(n()-.5)*60,this.z0=t.h,this.born=e,this.cutoff=null,this.flux=i,this.phase=n()*10,this.rmul=.85+.35*n(),this.cloud=null,this.id=Math.floor(n()*1e9)}},Il=class{constructor(t,e,i=11){this.terrain=t,this.day=e,this.ta=new Bh(t),this.sources=this.ta.pickSources(),this.rnd=Df(i);for(let n of this.sources)n.E=this.rnd()*.5,n.thr=1,n.insol=0,n.active=null,n.flux=0,n.top=0;this.thermals=[],this.clouds=[],this.t=0,this.insolTimer=0,this.lastSun=[0,0,0],this.diag=null,this.windShear=1,this.dryness=0,this.breeze={k:0,max:0}}updateInsolation(t){let[e,i,n]=t,r=this.ta;for(let a of this.sources){let o=0;for(let c of a.cells){let l=r.nrm[c*3]*e+r.nrm[c*3+1]*i+r.nrm[c*3+2]*n;l<=0||r.shadowed(c,e,i,n)||(o+=l*(If[r.cls[c]]??.6)*(gy.has(r.cls[c])?.8+.35*this.dryness:1))}a.insol=o/a.cells.length}this.lastSun=[e,i,n]}meanWind(t,e){let i=(t+e)/2;return this.day.freeWind(i)}columnCenter(t,e,i){let n=t.rise||1.5,r=Math.max(0,e-t.z0),a=this.meanWind(t.z0,e);return i[0]=t.x+a[0]*r/n,i[1]=t.y+a[1]*r/n,i}update(t,e,i){this.t+=t;let n=this.day,r=this.diag;if(!r)return;this.insolTimer-=t;let a=Math.abs(e[0]-this.lastSun[0])+Math.abs(e[1]-this.lastSun[1])+Math.abs(e[2]-this.lastSun[2]);(this.insolTimer<=0||a>.02)&&(this.updateInsolation(e),this.insolTimer=90);let o=n.freeWind(1e3),c=Math.hypot(o[0],o[1]);this.windShear=1-.65*Gt(6,12,c);let l=1-.75*r.veil,h=Gt(1,15,Math.asin(lt(e[2],-1,1))/pt),u=this.breeze;for(let p of this.sources){let v=i?i(p.x,p.y):0,g=this.ta.sd[p.k],m=u.k*(1-Gt(600,1500+3500*u.k,g))*.75,x=.34*p.insol*l*h*(1-.85*v)*(1-m);p.flux=x;let _=lt((p.insol-.45)*2.2,-.6,1),b=r.T0+_-Js*p.h/100-n.envT(p.h);if(p.active){p.E-=t/p.activeDur,(p.E<=0||b<.2)&&(p.active.cutoff=this.t,p.active=null,p.E=0);continue}if(b<.25||r.zi-p.h<180){p.E=Math.max(0,p.E-t/1200);continue}if(p.E+=x*t/(.34*.55*720),p.E>=p.thr){let T=new zh(p,this.t,x,this.rnd),y=Math.min(r.zi+_*60,r.zi+120);T.top=y,T.lcl=r.lcl,T.cu=r.cu,T.cloudTop=r.cloudTop,T.wstar=Math.cbrt(.034*Math.max(x,.02)*Math.max(80,y-p.h))*this.windShear,T.rise=Math.max(.9,.62*T.wstar),p.active=T,p.activeDur=360+420*this.rnd(),p.E=1,p.thr=.75+.6*this.rnd(),this.thermals.push(T)}}let d=[];for(let p of this.thermals){p.top=Math.max(p.z0+100,r.zi),p.lcl=r.lcl,p.cu=r.cu,p.cloudTop=r.cloudTop;let v=p.z0+p.rise*(this.t-p.born),g=p.cutoff===null?p.z0:p.z0+p.rise*(this.t-p.cutoff);if(p.front=v,p.base=g,p.cu&&!p.cloud&&!p.noCloud&&v>=p.lcl-20){let m=[0,0];this.columnCenter(p,p.lcl,m);let x=lt(.25+p.flux*2.2+.4*r.spread+.25*Gt(300,1500,r.depth),.2,.95),_=this.clouds.find(M=>M.fed&&M.a>.2&&Math.hypot(M.x-m[0],M.y-m[1])<M.R*1.1);_?p.cloud=_:this.rnd()<x?(p.cloud={x:m[0],y:m[1],base:p.lcl,born:this.t,g:0,a:0,R:0,H:0,fed:!0,seed:p.id,Rmax:lt(90+.16*Math.min(r.depth,2500)+320*p.flux,80,480)*(1+1.5*r.spread),depth:r.depth},this.clouds.push(p.cloud)):p.noCloud=!0}if(p.cloud){let m=p.cloud;if(m.depth=r.depth,m.base=r.lcl,p.cutoff===null||g<p.lcl){let x=[0,0];this.columnCenter(p,p.lcl,x),m.x+=(x[0]-m.x)*Math.min(1,t/20),m.y+=(x[1]-m.y)*Math.min(1,t/20),m.fed=!0}else m.fed=!1}if(g>p.top+50){p.cloud&&(p.cloud.fed=!1);continue}d.push(p)}this.thermals=d;let f=[];for(let p of this.clouds){let v=n.freeWind(p.base+p.H*.4);p.fed||(p.x+=v[0]*t,p.y+=v[1]*t),p.fed?(p.g=Math.min(1,p.g+t/240),p.a=Math.min(1,p.a+t/120),p.dying=0):(p.dying=(p.dying||0)+t,p.dying>120&&(p.a-=t/(240+260*r.spread)),p.g=Math.min(1.25,p.g+t/(900/(.3+r.spread)))),p.R=p.Rmax*(.25+.75*p.g),p.H=Math.max(40,Math.min(p.depth,3500)*Math.pow(Math.min(p.g,1),.7)),(p.a>0||p.fed)&&f.push(p)}this.clouds=f}vertical(t,e,i,n){let r=0,a=[0,0],o=this.t,c=0;for(let l of this.thermals){if(Math.abs(l.x-t)>4500||Math.abs(l.y-e)>4500)continue;let h=Math.max(l.z0,l.base),u=l.cu?Math.max(l.front,0):Math.min(l.front,l.top);if(i<h-30||i>u+60)continue;let d=l.cu?l.lcl:l.top,f=Math.max(60,d-l.z0),p=lt((i-l.z0)/f,0,1.4);this.columnCenter(l,Math.min(i,d+200),a);let v=Math.hypot(t-a[0],e-a[1]),g=.102*Math.cbrt(Math.min(p,1))*(1-.25*Math.min(p,1))*f,m=lt(1*g+25,30,180)*l.rmul;if(v>m*3.4)continue;let x,_=l.cloud?lt(l.cloud.g*1.4,0,1)*l.cloud.a:0;if(p<=1){if(x=1.6*Math.cbrt(Math.max(p,.004))*(1-.88*p*p),l.cu&&l.cloud){let C=_*lt(l.cloud.depth/1400,.25,1.2)*Gt(.72,1,p);x+=.75*C,c=Math.max(c,C)}}else if(l.cu&&l.cloud&&i<l.lcl+l.cloud.H){let C=(i-l.lcl)/Math.max(50,l.cloud.H);x=(.6+.5*lt(l.cloud.depth/1500,0,1))*(1-C)*_+.1}else x=.19*Math.max(0,1-(p-1)*6);let M=Gt(h-30,h+40,i)*(1-Gt(u-40,u+60,i)),b=o-l.born,T=.88+.12*Math.sin(o*.21+l.phase)*Math.sin(o*.053+l.phase*2),y=1.8*l.wstar*x*M*T*Gt(0,60,b),S=v/m;r+=y*(Math.exp(-S*S)-.15*Math.exp(-((S-2.1)**2)/.8)),S<2&&(r+=.22*y*Math.sin(o*1.9+t*.05+l.phase)*Math.sin(o*1.3-e*.04)*Gt(.3,1.2,S))}return n&&(n.v=c),r}cloudDensity(t,e,i){let n=0;for(let r of this.clouds){if(i<r.base-5||i>r.base+r.H+20)continue;let a=(i-r.base)/Math.max(r.H,1),o=r.R*Math.pow(Math.max(.05,1-a*a),.5),c=Math.hypot(t-r.x,e-r.y);c<o&&(n=Math.max(n,r.a*Gt(o,o*.6,c)))}return n}shadeAt(t,e,i){let[n,r,a]=i;if(a<.05)return 1;let o=0,c=Math.max(this.terrain.height(t,e),0);for(let l of this.clouds){let h=l.base+l.H*.3-c;if(h<=0)continue;let u=t+n/a*h,d=e+r/a*h,f=Math.hypot(u-l.x,d-l.y);f<l.R&&(o=Math.max(o,l.a*Gt(l.R,l.R*.55,f)*lt(.5+l.H/600,.5,1)))}return o}};var Ci={NONE:0,TREE:1,BUILDING:2,URBAN:3},Dl=new Uint8Array(512);{let s=1234567,t=Array.from({length:256},(e,i)=>i);for(let e=255;e>0;e--){s=s*16807%2147483647;let i=s%(e+1);[t[e],t[i]]=[t[i],t[e]]}for(let e=0;e<512;e++)Dl[e]=t[e&255]}var Hh=s=>s*s*(3-2*s);function Nf(s,t,e){let i=Math.floor(s),n=Math.floor(t),r=Math.floor(e),a=Hh(s-i),o=Hh(t-n),c=Hh(e-r),l=i&255,h=n&255,u=r&255,d=(T,y,S)=>Dl[Dl[Dl[T]+y]+S]/127.5-1,f=l+1&255,p=h+1&255,v=u+1&255,g=d(l,h,u)+(d(f,h,u)-d(l,h,u))*a,m=d(l,p,u)+(d(f,p,u)-d(l,p,u))*a,x=d(l,h,v)+(d(f,h,v)-d(l,h,v))*a,_=d(l,p,v)+(d(f,p,v)-d(l,p,v))*a,M=g+(m-g)*o,b=x+(_-x)*o;return M+(b-M)*c}function Li(s,t,e){return(Nf(s,t,e)+.5*Nf(s*2.03+17.1,t*2.03-9.3,e*2.03+4.7))*2.41}var Nl=class{constructor(t){this.terrain=t;let e=5;this.d=e,this.x0=Si.x0,this.y0=Si.y0,this.nx=Math.ceil((Si.x1-Si.x0)/e),this.ny=Math.ceil((Si.y1-Si.y0)/e),this.h=new Uint8Array(this.nx*this.ny),this.k=new Uint8Array(this.nx*this.ny),this.buildings=0,this.fillFromLandcover()}inside(t,e){return t>=this.x0&&e>=this.y0&&t<this.x0+this.nx*this.d&&e<this.y0+this.ny*this.d}fillFromLandcover(){let t=this.terrain,e=t.near;for(let i=0;i<this.ny;i++){let n=this.y0+(i+.5)*this.d,r=Math.round((n-e.y0)/e.dx);for(let a=0;a<this.nx;a++){let o=this.x0+(a+.5)*this.d,c=Math.round((o-e.x0)/e.dx),l=t.landcover[r*e.nx+c],h=i*this.nx+a,u=(a*73856093^i*19349663)&1023;l===xe.WOOD?(this.h[h]=7+u%6,this.k[h]=Ci.TREE):l===xe.TOWN?(this.h[h]=6,this.k[h]=Ci.URBAN):(this.h[h]=0,this.k[h]=0)}}}setBuildings(t){for(let i=0;i<this.k.length;i++)this.k[i]===Ci.URBAN&&(this.k[i]=0,this.h[i]=0);let e=this.d;for(let i of t){let n=i.ring,r=1/0,a=-1/0,o=1/0,c=-1/0;for(let v=0;v<n.length;v+=2)r=Math.min(r,n[v]),a=Math.max(a,n[v]),o=Math.min(o,n[v+1]),c=Math.max(c,n[v+1]);let l=Math.max(0,Math.floor((r-this.x0)/e)),h=Math.min(this.nx-1,Math.floor((a-this.x0)/e)),u=Math.max(0,Math.floor((o-this.y0)/e)),d=Math.min(this.ny-1,Math.floor((c-this.y0)/e)),f=Math.min(255,Math.round(i.h)),p=0;for(let v=u;v<=d;v++){let g=this.y0+(v+.5)*e;for(let m=l;m<=h;m++){let x=this.x0+(m+.5)*e;if(vy(x,g,n)){let _=v*this.nx+m;(this.k[_]!==Ci.BUILDING||this.h[_]<f)&&(this.h[_]=f,this.k[_]=Ci.BUILDING),p++}}}if(!p&&l<=h&&u<=d){let v=(u+d>>1)*this.nx+(l+h>>1);this.h[v]=Math.max(this.h[v],f),this.k[v]=Ci.BUILDING}}this.buildings=t.length}at(t,e,i){if(this.inside(t,e)){let r=Math.floor((e-this.y0)/this.d)*this.nx+Math.floor((t-this.x0)/this.d);return i.h=this.h[r],i.k=this.k[r],i}let n=this.terrain.landClass(t,e);return n===xe.WOOD?(i.h=9,i.k=Ci.TREE):n===xe.TOWN?(i.h=6,i.k=Ci.URBAN):(i.h=0,i.k=0),i}buildingHeight(t,e){if(!this.inside(t,e))return 0;let i=Math.floor((e-this.y0)/this.d)*this.nx+Math.floor((t-this.x0)/this.d);return this.k[i]===Ci.BUILDING?this.h[i]:0}};function vy(s,t,e){let i=!1;for(let n=0,r=e.length-2;n<e.length;r=n,n+=2){let a=e[n],o=e[n+1],c=e[r],l=e[r+1];o>t!=l>t&&s<(c-a)*(t-o)/(l-o+1e-12)+a&&(i=!i)}return i}var la=[];for(let s=3;s<60;s+=4)la.push(s);for(let s=62;s<160;s+=8)la.push(s);for(let s=165;s<=320;s+=15)la.push(s);var Ff=[4,9,14,20,27,35];function Gh(s,t,e,i,n,r,a,o,c){c.sig=0,c.def=0,c.wm=0,c.H=0,c.kind=0,c.L=10;let l=Math.hypot(r,a);if(l<.8)return c;let h=r/l,u=a/l,d={h:0,k:0},f=7*o;for(let p=0;p<la.length;p++){let v=la[p],g=e-h*v,m=i-u*v;s.at(g,m,d);let x=d.h;if(x<2.5||v>26*x)continue;let _=n-Math.max(t.height(g,m),0),M=x*(1.15+.85*Gt(0,5,v/x)-.35*Gt(8,25,v/x));if(_>M||_<-2)continue;let b=v/x,T=d.k===Ci.BUILDING?1:d.k===Ci.URBAN?.75:.6,y=1-Gt(.55*M,M,_),S=.42*l*Math.exp(-b/f)*y*T;S>c.sig&&(c.sig=S,c.H=x,c.kind=d.k,c.L=lt(.7*x,4,22)),c.def=Math.max(c.def,.75*Math.exp(-b/(3.5*o))*y*T),c.wm=Math.min(c.wm,-.2*l*Math.exp(-(((b-2.2)/1.4)**2))*y*T)}for(let p=0;p<Ff.length;p++){let v=Ff[p],g=e+h*v,m=i+u*v;s.at(g,m,d);let x=d.h;if(x<4||d.k===Ci.TREE||v>2*x)continue;let _=n-Math.max(t.height(g,m),0);_>1.4*x||_<0||(c.wm=Math.max(c.wm,.25*l*(1-v/(2*x))*(1-Gt(.8*x,1.4*x,_))))}return c}var Fl=class{constructor(t,e,i=256,n=10){this.atmo=t,this.N=i,this.cell=n,this.data=new Uint8Array(i*i),this.tex=new oi(this.data,i,i,Fn,Ue),this.tex.magFilter=ge,this.tex.minFilter=ge,this.tex.needsUpdate=!0,this.u=e,this.u.uWake.value=this.tex,this.on=!1,this.row=0,this.cx=0,this.cy=0,this.wk={sig:0,def:0,wm:0,H:0,kind:0,L:10},this.w={u:0,v:0}}toggle(t=!this.on){return this.on=t,this.u.uWakeBox.value.w=t?1:0,this.row=0,this.fresh=!1,t}update(t,e){if(!this.on)return;let i=this.N,n=this.cell,r=this.atmo,a=r.terrain;this.row===0&&(this.cx=Math.round(t/50)*50,this.cy=Math.round(e/50)*50,this.x0=this.cx-i*n/2,this.y0=this.cy-i*n/2);let o=6;for(let c=0;c<o&&this.row<i;c++,this.row++){let l=this.y0+(this.row+.5)*n;for(let h=0;h<i;h++){let u=this.x0+(h+.5)*n,d=Math.max(a.height(u,l),0);r.windAt(u,l,d+10,this.w);let f=0;r.obstacles&&(f=Gh(r.obstacles,a,u,l,d+8,this.w.u,this.w.v,r.stab,this.wk).sig);let p=r.dynamic(u,l,d+15,this.w),v=.32*(p.U||0)*p.lee*r.stabRotor*(.35+.65*p.sep);f=Math.sqrt(f*f+v*v)*r.turbScale,this.data[this.row*i+h]=Math.min(255,Math.round(f/2.5*255))}}this.row>=i&&(this.tex.needsUpdate=!0,this.u.uWakeBox.value.set(this.x0,this.y0,i*n,1),this.row=0,this.fresh=!0)}};var Ul=class{constructor(t,e){this.terrain=t,this.day=e,this.field=new Il(t,e),this.ta=this.field.ta,this.sun=[0,0,1],this.sunElev=45,this.doy=120,this.acc=0,this.diagTimer=0,this.diag=e.diag(),this.field.diag=this.diag,this.br={k:0,max:0},this.tmp={u:0,v:0},this.tmpLow={u:0,v:0},this.obstacles=null,this.turbScale=1,this.stab=1,this.stabRotor=1,this.adv=[0,0],this.wake={sig:0,def:0,wm:0,H:0,kind:0,L:10},this.turb={sO:0,LO:10,sR:0,sM:0}}setTime(t,e,i,n,r){this.day.minutes=t,this.day.sunElev=i,this.sun=e,this.sunElev=i,this.doy=n,this.field.dryness=r}refreshDiag(){this.diag=this.day.diag(this.day.minutes,this.sunElev),this.field.diag=this.diag,this.br=this.day.breeze(this.day.minutes,this.doy),this.field.breeze=this.br;let t=this.diag.wstar||0;this.stab=lt(1.3-.22*t+.3*this.br.k,.7,1.6),this.stabRotor=lt(1.35-.18*t,.8,1.5)}stepField(t){this.diagTimer-=t,this.diagTimer<=0&&(this.refreshDiag(),this.diagTimer=8),this.field.update(t,this.sun,(e,i)=>this.field.shadeAt(e,i,this.sun))}update(t){let e=this.day.surfaceWind();this.adv[0]+=e[0]*t,this.adv[1]+=e[1]*t,this.acc+=t;let i=0;for(;this.acc>=.5&&i<8;)this.acc-=.5,this.stepField(.5),i++}prewarm(t,e,i=30){this.field.thermals=[],this.field.clouds=[];for(let r of this.field.sources)r.active=null,r.E=Math.random()*.8;let n=5;for(let r=-i*60;r<=0;r+=n){let a=t+r/60,o=e(a);this.setTime(a,o.sun,o.elev,this.doy,this.field.dryness),r===-i*60&&this.refreshDiag(),this.stepField(n)}this.refreshDiag()}breezeAt(t,e,i,n){n.u=0,n.v=0,n.w=0;let r=this.br.k;if(r<.02||!this.ta.inside(t,e))return n;let a=this.ta,o=a.sample(a.sd,t,e),c=1500+4500*r,l=o<0?Gt(-6e3,-300,o):1-Gt(.3*c,c,o),h=250+450*r,u;i<.6*h?u=1:i<h?u=1-(i-.6*h)/(.4*h):i<2.2*h?u=-.25*Math.sin(Math.PI*(i-h)/(1.2*h)):u=0;let d=this.terrain.height(t,e)+i,f=this.br.max*l*u*(1-.7*Gt(350,1e3,d));return n.u=f*a.sample(a.cx,t,e),n.v=f*a.sample(a.cy,t,e),i<1e3&&(n.w=.9*r*Math.exp(-(((o-c)/450)**2))),n}windAt(t,e,i,n){let r=this.day,a=this.terrain.height(t,e),o=a<.05,c=Math.max(i-Math.max(a,0),.5),l=o?5e-4:.25,h=Math.min(1.6,Math.log(c/l+1)/Math.log(10/l+1)),u=r.surfaceWind(),d=r.freeWind(i),f=Gt(120,450,c);n.u=u[0]*h*(1-f)+d[0]*f,n.v=u[1]*h*(1-f)+d[1]*f;let p=this.breezeAt(t,e,c,this.tmp);return n.u+=p.u,n.v+=p.v,n.front=p.w,n.agl=c,n}dynamic(t,e,i,n){let r=this.ta;if(!r.inside(t,e))return{w:0,lee:0};let a=r.sample(r.gx,t,e),o=r.sample(r.gy,t,e),c=Math.max(r.sample(r.hs,t,e),0),l=Math.max(i-c,0),h=this.windAt(t,e,c+80,{u:0,v:0}),u=h.u*a+h.v*o,d=Math.hypot(h.u,h.v),f=u>0?.55*u*Math.exp(-l/170):.7*u*Math.exp(-l/260);f=lt(f,-3.5,4);let p=d>1?lt(-u/(.22*d),0,1)*Math.exp(-l/320):0,v=Gt(.2,.55,Math.hypot(a,o));return{w:f,lee:p,U:d,sep:v}}vertical(t,e,i){let n=this.diag,r=this.field.vertical(t,e,i);return i<n.zi&&n.wstar>.3&&(r-=.12*n.wstar*(1-Gt(n.zi-150,n.zi,i))),r}airAt(t,e,i,n,r){this.windAt(t,e,i,r);let a=this.dynamic(t,e,i,r),o={v:0},c=this.field.vertical(t,e,i,o),l=this.diag;i<l.zi&&l.wstar>.3&&(c-=.12*l.wstar*(1-Gt(l.zi-150,l.zi,i))),c+=a.w+r.front;let h=this.turbScale,u=Math.hypot(r.u,r.v),d=this.turb,f=this.wake;if(f.sig=0,f.def=0,f.wm=0,f.kind=0,h>0&&this.obstacles&&r.agl<85){let m=this.windAt(t,e,Math.max(this.terrain.height(t,e),0)+10,this.tmpLow);Gh(this.obstacles,this.terrain,t,e,i,m.u,m.v,this.stab,f),r.u*=1-.9*f.def*Math.min(1,h),r.v*=1-.9*f.def*Math.min(1,h),c+=f.wm*h}d.sO=f.sig*h,d.LO=f.L,d.sR=h*.32*(a.U||u)*a.lee*this.stabRotor*(.35+.65*a.sep);let p=i<l.zi?Gt(25,160,r.agl):0;d.sM=h*(.08*u*Math.exp(-r.agl/70)+.2*(l.wstar||0)*p);let v=this.adv[0],g=this.adv[1];if(d.sO>.01){let m=d.LO,x=(t-v)/m,_=(e-g)/m,M=i/m*1.3+n*.35;c+=d.sO*.8*Li(x,_,M),r.u+=d.sO*Li(x+31.7,_,M),r.v+=d.sO*Li(x,_-23.1,M)}if(d.sR>.01){let m=(t-v)/38,x=(e-g)/38,_=i/30+n*.12;c+=d.sR*Li(m+101,x,_),r.u+=d.sR*.8*Li(m,x+57,_),r.v+=d.sR*.8*Li(m-77,x,_)}if(d.sM>.01){let m=(t-v)/24,x=(e-g)/24,_=i/20+n*.2;c+=d.sM*.7*Li(m-200,x,_),r.u+=d.sM*.6*Li(m,x+300,_)}return r.turb=Math.sqrt(d.sO*d.sO+d.sR*d.sR+d.sM*d.sM),r.wakeKind=d.sO>.4?f.kind:0,r.rotor=d.sR,r.w=c,r.suck=o.v,r.lee=a.lee,r}gustTip(t,e,i,n){let r=this.turb,a=this.adv[0],o=this.adv[1],c=0;if(r.sO>.01){let l=r.LO;c+=r.sO*.8*Li((t-a)/l,(e-o)/l,i/l*1.3+n*.35)}return r.sR>.01&&(c+=r.sR*Li((t-a)/38+101,(e-o)/38,i/30+n*.12)),r.sM>.01&&(c+=r.sM*.7*Li((t-a)/24-200,(e-o)/24,i/20+n*.2)),c}cloudDensity(t,e,i){return this.field.cloudDensity(t,e,i)}surfaceWind(t,e){let i={u:0,v:0};return this.windAt(t,e,Math.max(this.terrain.height(t,e),0)+6,i),i}};var Bn=.2777777777777778,Re={ena:{id:"ena",label:"EN-A",name:"EN-A scuola/intermedia",vmin:24*Bn,vms:31*Bn,vtrim:37*Bn,vmax:48*Bn,wbrake:1.8,wmin:1.1,wmax:2.05,bankMax:48,tauBank:1.2,tauSpeed:1.8,flatYaw:.2,stallTime:2,pitchDamp:1.6,span:11,rootChord:2.85,tipChord:.95,arcDeg:50,lines:7.2,cells:38,dyn:{m:95,mw:12,S:26,a:3.4,alpha0:-.03,alphaTrim:8.5,barDeg:6,brakeDeg:4,SCdp:.45,CD0:.03,Ki:.07,bStall:.85,brakeExp:1.25,Cq:1300,Ix:1.25,rollW:1.55,rollZ:.32,wsBank:10,sepT:.55,kd:.5,surgeCol:.35,marginA:11.2,marginF:10.8,colYaw:1.3,colBank:60,hold:.7,tauOpen:.9,tauFront:.6,cravP:0,frontToAsym:.15,bSpinTrim:.97,bSpinSlowDrop:.27,spinT:.65,spinRate:1.9,spinExit:.6,spiralLock:0,surge:1,recover:.9,earsTau:1,rollTau:2.6,rollEnMax:1.45,spiralIn:.45,spiralTau:2.6,spiralOut:2.2,unloadDeg:16,bstSlow:.6,SCb:27,bstOpen:.55},colors:[15922423,2060233,15922423,15909424],pilotColor:2896960},enc:{id:"enc",label:"EN-C",name:"EN-C sportiva",vmin:25*Bn,vms:33*Bn,vtrim:39*Bn,vmax:57*Bn,wbrake:1.85,wmin:1,wmax:2.35,bankMax:56,tauBank:.75,tauSpeed:1.4,flatYaw:.1,stallTime:1.2,pitchDamp:1.1,span:12.2,rootChord:2.45,tipChord:.65,arcDeg:44,lines:7.5,cells:52,dyn:{m:95,mw:10,S:22.5,a:3.6,alpha0:-.03,alphaTrim:8,barDeg:7.5,brakeDeg:4,SCdp:.36,CD0:.026,Ki:.06,bStall:.78,brakeExp:1.25,Cq:650,Ix:1.2,rollW:1.8,rollZ:.26,wsBank:14,sepT:.32,kd:.32,surgeCol:.8,marginA:10,marginF:9.5,colYaw:2.3,colBank:85,hold:1.6,tauOpen:2,tauFront:1,cravP:.3,frontToAsym:.4,bSpinTrim:.9,bSpinSlowDrop:.3,spinT:.35,spinRate:2.7,spinExit:.9,spiralLock:.97,surge:1.6,recover:1.3,earsTau:1.6,rollTau:2.4,rollEnMax:1.5,spiralIn:.5,spiralTau:2,spiralOut:2.4,unloadDeg:16,bstSlow:.5,SCb:23,bstOpen:.45},colors:[14036783,16119285,1908001,14036783],pilotColor:2237996}};for(let s of Object.values(Re))s.kL=(s.wbrake-s.wmin)/(s.vms-s.vmin)**2,s.kR=(s.wmax-s.wmin)/(s.vmax-s.vms)**2;var tr=1.225;function Vh(s){return tr*Math.pow(Math.max(.2,1-22558e-9*s),4.2559)}function xy(s,t){let e=s.dyn;return t<=e.bStall?s.vtrim-(s.vtrim-s.vmin)*Math.pow(t/e.bStall,e.brakeExp):s.vmin}function yy(s){let t=s.dyn,e=9.81;t.hp=t.mw/t.m*s.lines,t.hw=s.lines-t.hp,t.I=((t.m-t.mw)*t.hp*t.hp+t.mw*t.hw*t.hw)*t.Ix,t.chord=t.S/s.span,t.halfSpan=s.span/2,t.swingL=t.swingL??.3*s.lines,t.appTau=t.appTau??.4;let i=41,n={c:[],V:[],gam:[],th:[],thR:[],alpha:[],dCL:[],dCD:[]},r=t.m*e,a=l=>{let h;l<0?h=s.vtrim+-l*(s.vmax-s.vtrim):h=xy(s,Math.min(l,t.bStall));let u=ca(s,h),d=-Math.asin(Math.min(.9,u/h)),f=.5*tr*h*h,p=f*t.SCdp,v=r*Math.cos(d),g=Math.max(.004*f*t.S,r*Math.sin(-d)-p),m=[Math.cos(d),Math.sin(d)],x=[-Math.sin(d),Math.cos(d)],_=[v*x[0]-g*m[0],v*x[1]-g*m[1]],M=[-p*m[0],-p*m[1]],b=[t.hw*_[0]-t.hp*M[0],t.hw*_[1]-t.hp*M[1]],T=Math.atan2(-b[0],b[1]);return{V:h,gam:d,th:T,CLreq:v/(f*t.S),CDreq:g/(f*t.S)}},o=a(0);t.thRig0=t.alphaTrim*Math.PI/180-o.th+o.gam;let c=Math.PI/180;for(let l=0;l<i;l++){let h=-1+2*l/(i-1),u=a(h),d=h>t.bStall?(h-t.bStall)/(1-t.bStall):0,f=t.thRig0+(h<0?h*t.barDeg:Math.min(h,1)*t.brakeDeg+d*4)*c,p=u.th+f-u.gam,v=u.CLreq-t.a*(p-t.alpha0),g=u.CDreq-(t.CD0+t.Ki*u.CLreq*u.CLreq);if(h>t.bStall){let m=n.c.findIndex(_=>_>=t.bStall-1e-9),x=m>=0?m:n.c.length-1;v=n.dCL[x],g=n.dCD[x]+d*.12}n.c.push(h),n.V.push(u.V),n.gam.push(u.gam),n.th.push(u.th),n.thR.push(f),n.alpha.push(p),n.dCL.push(v),n.dCD.push(g)}t.tab=n,t.CLmax=2*r/(tr*t.S*(.965*s.vmin)**2),t.alphaEq0=n.alpha[(i-1)/2],t.alphaColA=t.alphaEq0-t.marginA*c,t.alphaColF=t.alphaEq0-t.marginF*c}function hi(s,t,e){let i=s.tab,n=i.c.length,r=(Math.max(-1,Math.min(1,e))+1)/2*(n-1),a=Math.min(n-2,Math.floor(r)),o=r-a;return i[t][a]*(1-o)+i[t][a+1]*o}function ca(s,t){if(t>=s.vms)return s.wmin+s.kR*(t-s.vms)**2;let e=s.vms-t,i=s.wmin+s.kL*e*e;return t<s.vmin&&(i+=(s.vmin-t)*1.6),i}function Uf(s){return ca(s,s.vtrim)}function Wh(s){let t={v:s.vtrim,ld:0};for(let e=s.vmin;e<=s.vmax;e+=.02){let i=e/ca(s,e);i>t.ld&&(t={v:e,ld:i})}return t}function Of(s,t){let e=s.getContext("2d"),i=window.devicePixelRatio||1,n=s.clientWidth||260,r=s.clientHeight||120;s.width=n*i,s.height=r*i,e.setTransform(i,0,0,i,0,0),e.clearRect(0,0,n,r);let a=20,o=60,c=2.6,l={l:28,r:8,t:8,b:20},h=p=>l.l+(p-a)/(o-a)*(n-l.l-l.r),u=p=>l.t+p/c*(r-l.t-l.b);e.strokeStyle="rgba(255,255,255,0.15)",e.lineWidth=1,e.font="10px system-ui, sans-serif",e.fillStyle="rgba(255,255,255,0.55)";for(let p=20;p<=60;p+=10)e.beginPath(),e.moveTo(h(p),l.t),e.lineTo(h(p),r-l.b),e.stroke(),e.fillText(String(p),h(p)-6,r-6);for(let p=0;p<=2.5;p+=.5)e.beginPath(),e.moveTo(l.l,u(p)),e.lineTo(n-l.r,u(p)),e.stroke(),e.fillText(p.toFixed(1),2,u(p)+3);let d=Wh(t);e.strokeStyle="rgba(120,200,255,0.5)",e.setLineDash([4,3]),e.beginPath(),e.moveTo(h(a),u(a/3.6/d.ld)),e.lineTo(h(o),u(o/3.6/d.ld)),e.stroke(),e.setLineDash([]),e.strokeStyle="#34d1bf",e.lineWidth=2,e.beginPath();for(let p=t.vmin;p<=t.vmax+1e-6;p+=.05){let v=h(p*3.6),g=u(ca(t,p));p===t.vmin?e.moveTo(v,g):e.lineTo(v,g)}e.stroke();let f=(p,v)=>{let g=h(p*3.6),m=u(ca(t,p));e.fillStyle="#fff",e.beginPath(),e.arc(g,m,3,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255,255,255,0.8)",e.fillText(v,g+4,m-4)};f(t.vms,"min"),f(t.vtrim,"trim"),f(t.vmax,"max")}for(let s of Object.values(Re))yy(s);var _y=1/120,My=new Set(["terrain","atmo","sites","powerlines","obstacles","listeners","wing","takeoff","track","hist","input","air","stats","events","result","pumps","openEv"]),ha=(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2],Xh=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],cs=class{constructor(t,e,i,n){this.terrain=t,this.atmo=e,this.sites=i,this.powerlines=n,this.obstacles=null,this.listeners={},this.air={u:0,v:0,w:0},this.state="idle",this.incidents=1,this.seed=12345}on(t,e){var i;((i=this.listeners)[t]||(i[t]=[])).push(e)}emit(t,e){(this.listeners[t]||[]).forEach(i=>i(e))}rand(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}reset(t,e,i){this.wing=t,this.takeoff=e;let n=t.dyn,r=i*pt,a=Math.sin(r),o=Math.cos(r),c=22;this.x=e.x+a*c,this.y=e.y+o*c,this.z=Math.max(e.h+2.5,this.terrain.height(this.x,this.y)+4.5),this.psi=r,this.phi=0,this.p=0,this.pitch=hi(n,"th",0),this.q=0;let l=t.vtrim*Math.sqrt(tr/Vh(this.z)),h=hi(n,"gam",0);this.atmo.airAt(this.x,this.y,this.z,0,this.air),this.vx=l*Math.cos(h)*a+this.air.u,this.vy=l*Math.cos(h)*o+this.air.v,this.vz=l*Math.sin(h),this.V=l,this.alpha=hi(n,"alpha",0),this.alphaS=.4,this.n=1,this.sink=-this.vz,this.yawRate=0,this.t=0,this.state="flying",this.trackTimer=0,this.track=[{x:this.x,y:this.y,z:this.z,t:0,vz:0}],this.stats={maxZ:this.z,minZ:this.z,dist:0,startZ:this.z,climbGain:0,maxVario:0,minVario:0,maxG:1},this.result=null,this.vario=0,this.inCloud=0,this.input={bL:0,bR:0,bar:0,ws:0},this.hist=[],this.histTimer=0,this.sep=!1,this.sepK=0,this.stallT=0,this.recT=0,this.deepT=0,this.grace=0,this.spin=0,this.spinTL=0,this.spinTR=0,this.spinExitT=0,this.kL=0,this.kR=0,this.kF=0,this.kLt=0,this.kRt=0,this.kFt=0,this.phL="",this.phR="",this.phF="",this.cravL=!1,this.cravR=!1,this.colTL=0,this.colTR=0,this.colTF=0,this.openMul=1,this.ears=0,this.earsOn=!1,this.reserve=0,this.reserveT=0,this.extraBank=0,this.ws=0,this.nL=0,this.nR=0,this.nC=0,this.surgeT=0,this.bPrevL=0,this.bPrevR=0,this.bRateL=0,this.bRateR=0,this.mode="normale",this.pumps={L:{down:!1,last:-9,count:0},R:{down:!1,last:-9,count:0}},this.events=[],this.openEv={},this.aL=0,this.aR=0,this.aTL=0,this.aTR=0,this.bB=0,this.bst=!1,this.bstT=0,this.bstRel=0,this.kB=0,this.deepLock=!1,this.Vroll=l,this.unload=0,this.unloadSide=0,this.bankT=0}snapshot(){let t={};for(let e of Object.keys(this)){if(My.has(e))continue;let i=this[e];(i===null||typeof i!="object")&&(t[e]=i)}return t.trackLen=this.track.length,t.evLen=this.events.length,t.stats={...this.stats},t.pumps=JSON.parse(JSON.stringify(this.pumps)),t.openEv={...this.openEv},t}restore(t){for(let e of Object.keys(t))e==="trackLen"||e==="evLen"||e==="stats"||e==="pumps"||e==="openEv"||(this[e]=t[e]);this.track.length=Math.min(this.track.length,t.trackLen),this.events.length=Math.min(this.events.length,t.evLen),this.stats={...t.stats},this.pumps=JSON.parse(JSON.stringify(t.pumps)),this.openEv={...t.openEv},this.state="flying",this.result=null,this.hist=this.hist.filter(e=>e.t<=t.t)}rewind(t=10){if(!this.hist.length)return null;let e=this.t-t,i=this.hist[0];for(let n of this.hist)n.t<=e&&(i=n);return this.restore(i),i}toggleEars(){return this.reserve||this.state!=="flying"?!1:(this.earsOn=!this.earsOn,this.emit("ears",this.earsOn),this.earsOn)}throwReserve(){return this.reserve||this.state!=="flying"?!1:(this.reserve=1,this.reserveT=0,this.event("emergenza"),this.emit("reserve",1),!0)}step(t,e){if(this.state!=="flying")return;this.input=e;let i=Math.min(t,.7);for(;i>1e-6;){let n=Math.min(_y,i);if(this.integrate(n,e),i-=n,this.state!=="flying")break}}event(t,e=0,i={}){let n={t:this.t,type:t,side:e,z:this.z,psi:this.psi,...i};return this.events.push(n),n}pump(t,e){let i=this.pumps[t];!i.down&&e>.45?i.down=!0:i.down&&e<.2&&(i.down=!1,i.last=this.t,i.count++)}pumping(t){return this.t-this.pumps[t].last<1.6}integrate(t,e){let i=this.wing,n=i.dyn,r=this.incidents,a=e.bL||0,o=e.bR||0;this.pump("L",a),this.pump("R",o),this.bRateL=Le(this.bRateL,(a-this.bPrevL)/t,.12,t),this.bRateR=Le(this.bRateR,(o-this.bPrevR)/t,.12,t),this.bPrevL=a,this.bPrevR=o;let c=lt(1-1.3*this.kL,.12,1),l=lt(1-1.3*this.kR,.12,1),h=this.reserve===2?0:a*c,u=this.reserve===2?0:o*l,d=(h+u)/2,f=u-h,v=(this.reserve?0:e.bar||0)*(1-lt(d*3,0,1)),g=lt(d-v,-1,1);this.ws=Le(this.ws,e.ws||0,.35,t);let m=this.reserve?0:e.aL||0,x=this.reserve?0:e.aR||0,_=this.reserve?0:e.bB||0;this.aL=m,this.aR=x,this.bB=_,e.ears!==void 0&&!!e.ears!==this.earsOn&&!this.reserve&&this.toggleEars(),this.ears=Le(this.ears,this.earsOn?1:0,this.earsOn?.6:n.earsTau,t),this.reserve===1&&(this.reserveT+=t,this.reserveT>2.4&&(this.reserve=2,this.emit("reserve",2))),this.atmo.airAt(this.x,this.y,this.z,this.t,this.air);let M=this.air,b=Vh(this.z),T=Math.sin(this.psi),y=Math.cos(this.psi),S=[T,y,0],C=[y,-T,0],A=Math.cos(this.phi),P=Math.sin(this.phi),D=Math.cos(this.pitch),k=Math.sin(this.pitch),L=[P*C[0],P*C[1],A],z=[A*C[0],A*C[1],-P],G=[D*L[0]-k*S[0],D*L[1]-k*S[1],D*L[2]],V=[D*S[0]+k*L[0],D*S[1]+k*L[1],k*L[2]],J=[this.vx-M.u,this.vy-M.v,this.vz-M.w],H=[J[0]-n.hw*this.q*V[0],J[1]-n.hw*this.q*V[1],J[2]-n.hw*this.q*V[2]],q=[J[0]+n.hp*this.q*V[0],J[1]+n.hp*this.q*V[1],J[2]+n.hp*this.q*V[2]],tt=ha(H,V),at=ha(H,G),Dt=ha(H,z),W=Math.max(.5,Math.hypot(tt,at)),I=hi(n,"thR",g),xt=Math.atan2(-at,tt)+I,Et=hi(n,"dCL",g),ht=hi(n,"dCD",g),et=n.alpha0+(n.CLmax-Et)/n.a-this.ears*4*pt;if(this.alpha=xt,this.alphaS=et,this.V=W,this.slip=lt(Math.atan2(Dt,Math.max(2,tt)),-1.1,1.1),!this.bst)_>.55&&!this.spin&&!this.sep&&this.reserve===0?(this.bstT+=t,this.bstT>.3&&(this.bst=!0,this.bstT=0,this.bstRel=0,this.kL=this.kR=this.kF=0,this.phL=this.phR=this.phF="",this.openEv.bst=this.event("stalloB"),this.emit("bstall"))):this.bstT=Math.max(0,this.bstT-t);else if(_<.5?this.bstRel+=t:this.bstRel=0,_<.15){let Y=this.bstRel>n.bstSlow;this.bst=!1,this.closeEv("bst"),Y?(this.sep=!0,this.sepK=Math.max(this.sepK,.85),this.deepLock=!0,this.recT=0,this.deepT=3,this.deepSaid=!0,this.openEv.stall=this.event("paracadutale"),this.emit("deepstall",{lock:!0})):(this.grace=1.4,this.q-=.08*n.surge,this.emit("bstallExit"))}if(this.kB=Le(this.kB,this.bst?1:0,this.bst?.45:n.bstOpen,t),this.bst||this.kB>.4||this.kF>.2?this.stallT=0:!this.sep&&!this.spin&&this.reserve<2?(this.grace>0?(this.grace-=t,this.stallT=0):xt>et?this.stallT+=t:this.stallT=Math.max(0,this.stallT-2*t),this.stallT>n.sepT&&(this.sep=!0,this.stallT=0,this.recT=0,this.deepT=0,this.deepSaid=!1,this.openEv.stall=this.event("stallo"),this.emit("stall"))):this.sep&&(!this.deepLock&&r>0&&Math.abs(a-o)>.45&&Math.min(a,o)<.35&&this.sepK>.6?(this.asymT=(this.asymT||0)+t,this.asymT>.35&&(this.asymT=0,this.sep=!1,this.closeEv("stall"),this.spin=a>o?-1:1,this.spinExitT=0,this.openEv.spin=this.event("vite",this.spin),this.emit("spin",this.spin))):this.asymT=0),this.sep&&((this.deepLock?v>.3&&d<.15:g<.22)?(this.recT+=t,this.deepLock||(this.deepT=0),this.recT>n.recover*(this.deepLock?1.6:1)&&(this.sep=!1,this.grace=1.6,this.recT=0,this.deepLock=!1,this.deepT=0,this.q-=.35*n.surge,this.closeEv("stall"),this.emit("stallExit"))):(this.recT=0,g<.6&&(this.deepT+=t,this.deepT>2.5&&!this.deepSaid&&(this.deepSaid=!0,this.event("paracadutale"),this.emit("deepstall"))))),this.sepK=Le(this.sepK,this.sep||this.reserve===2?1:0,this.sep?.3:.35,t),r>0&&!this.spin&&!this.sep&&!this.bst&&this.reserve===0){let Y=W/(i.vtrim*Math.sqrt(tr/b)),ct=n.bSpinTrim-(1-lt((Y-.68)/.32,0,1))*n.bSpinSlowDrop-(r>1?.04:0),bt=(ot,Ft,At,mt)=>{let $t=ct-(At>2.5?.08:0)-.36*mt;return ot>$t&&ot-Ft>.25};this.spinTL=bt(a,o,this.bRateL,this.kR)?this.spinTL+t:Math.max(0,this.spinTL-2*t),this.spinTR=bt(o,a,this.bRateR,this.kL)?this.spinTR+t:Math.max(0,this.spinTR-2*t),(this.spinTL>n.spinT||this.spinTR>n.spinT)&&(this.spin=this.spinTL>n.spinT?-1:1,this.spinTL=this.spinTR=0,this.spinExitT=0,this.kL=this.kR=this.kF=0,this.phL=this.phR=this.phF="",this.openEv.spin=this.event("vite",this.spin),this.emit("spin",this.spin))}else if(this.spin){let Y=this.spin<0?a:o;if(a>.8&&o>.8)this.spin=0,this.sep=!0,this.sepK=.8,this.closeEv("spin"),this.openEv.stall=this.event("stallo"),this.emit("stall");else if(Y<.35){if(this.spinExitT+=t,this.spinExitT>n.spinExit){let ct=this.spin;this.spin=0,this.grace=1.3,this.q-=.5*n.surge,this.p+=ct*.6,this.closeEv("spin"),this.emit("spinExit",ct)}}else this.spinExitT=0}let yt=!this.sep&&!this.spin&&!this.bst&&this.reserve===0&&W>4;this.aTL=yt&&m>.35?this.aTL+t:0,this.aTR=yt&&x>.35?this.aTR+t:0,yt&&(m>.35&&x>.35&&!this.phF&&this.aTL>.04&&this.aTR>.04?this.collapseFrontal(0,.35+.55*Math.min(m,x)):this.aTL>.14&&x<.2&&!this.phL&&!this.phF?this.collapseSide("L",0,.25+.5*m):this.aTR>.14&&m<.2&&!this.phR&&!this.phF&&this.collapseSide("R",0,.25+.5*x));{let Y=Math.abs(this.phi),ct=Math.min(1.2,Gt(68*pt,96*pt,Y)*Gt(1.6,.95,this.n)*(1+.4*Gt(.9,.4,this.n)))*(this.sep||this.spin||this.bst?0:1),bt=this.phi>0?h:u;this.unloadSide=this.phi>0?-1:1,this.unload=ct*(1-Gt(.08,.42,bt))}if(r>0&&!this.sep&&!this.spin&&!this.bst&&this.reserve===0&&W>4){let Y=i.span*.42,ct=this.z+i.lines*.9,bt=this.x-C[0]*Y,ot=this.y-C[1]*Y,Ft=this.x+C[0]*Y,At=this.y+C[1]*Y,mt=this.atmo.vertical(this.x,this.y,ct)+this.atmo.gustTip(this.x,this.y,this.z,this.t),$t=this.atmo.vertical(bt,ot,ct)+this.atmo.gustTip(bt,ot,this.z,this.t),Ce=this.atmo.vertical(Ft,At,ct)+this.atmo.gustTip(Ft,At,this.z,this.t);this.wTipL=$t,this.wTipR=Ce,this.wTipC=mt;let Di=lt(.15*this.p*Y/W,-4*pt,4*pt),or=Yi=>(hi(n,"thR",lt(Yi-v,-1,1))-I)*.5,Gn=Yi=>Yi+-Yi/.25*t+Math.sqrt(2*t/.25)*(this.rand()*2-1)*1.73;this.nL=Gn(this.nL),this.nR=Gn(this.nR),this.nC=Gn(this.nC);let lr=.4*(M.turb||0)+.35*Math.abs($t-Ce)*(this.atmo.turbScale??1),ya=3*pt*Gt(.05,.25,d)*(1-Gt(.5,.7,d)),Vn=xt+lr*.6*this.nC/W+ya,$i=this.unload*n.unloadDeg*pt,_n=Vn+($t-mt)/W-Di+or(h)+lr*this.nL/W-(this.unloadSide<0?$i:0),Wn=Vn+(Ce-mt)/W+Di+or(u)+lr*this.nR/W-(this.unloadSide>0?$i:0),cr=r>1?1.5*pt:0,Ni=n.alphaColA+cr,hr=n.alphaColF+cr;this.aTipL=_n,this.aTipR=Wn,this.colTL=_n<Ni&&this.kL<.05?this.colTL+t:0,this.colTR=Wn<Ni&&this.kR<.05?this.colTR+t:0,this.colTF=Vn<hr&&this.kF<.05?this.colTF+t:0,this.pitch<hi(n,"th",0)-25*pt&&this.q<-.25&&d<.15&&this.kF<.05?this.surgeT+=t:this.surgeT=Math.max(0,this.surgeT-t),this.surgeT>.25&&(this.surgeT=0,this.rand()<n.surgeCol*(this.incidents>1?1.3:1)&&this.collapseFrontal(.04)),this.colTF>.03&&_n<Ni+2*pt&&Wn<Ni+2*pt?this.collapseFrontal(hr-Vn):this.colTL>.05?this.collapseSide("L",Ni-_n):this.colTR>.05&&this.collapseSide("R",Ni-Wn)}this.updateCollapse("L",t),this.updateCollapse("R",t),this.updateFrontal(t);let Rt=Math.min(n.CLmax,n.a*(xt-n.alpha0)+Et);Rt=Math.max(Rt,-.4);let Ot=this.agl??50,jt=(Math.max(0,Ot)+i.lines)/i.span,Ht=16*jt*jt/(1+16*jt*jt),Te=n.CD0+n.Ki*Ht*Rt*Rt+ht+(xt>et?(xt-et)*.8:0),fe=lt(xt,-.3,Math.PI/2),We=.9*Math.sin(2*fe),ye=.15+1.1*Math.sin(fe)**2,pe=Math.max(this.sepK,this.kB),se=(1-pe)*Rt+pe*We,De=(1-pe)*Te+pe*ye,ti=.5*(this.kL+this.kR)*.8,ei=n.S*(1-ti-.18*this.ears-.22*this.kB);se*=1-.8*this.kF,De+=.05*(this.kL+this.kR)+.25*this.kF+.11*this.ears+(this.cravL||this.cravR?.03:0),this.spin&&(se*=.45,De+=.35),this.reserve===2&&(se*=.15,De=.3);let B=.5*b*W*W,Oe=[(tt*V[0]+at*G[0])/W,(tt*V[1]+at*G[1])/W,(tt*V[2]+at*G[2])/W],re=[(-at*V[0]+tt*G[0])/W,(-at*V[1]+tt*G[1])/W,(-at*V[2]+tt*G[2])/W],ae=-.5*b*Math.abs(Dt)*Dt*3,gt=[0,0,0];for(let Y=0;Y<3;Y++)gt[Y]=B*ei*(se*re[Y]-De*Oe[Y])+ae*z[Y];if(this.kB>.01){let Y=Math.max(.5,Math.hypot(J[0],J[1],J[2])),ct=.5*b*Y*Y*n.SCb,bt=this.kB;for(let ot=0;ot<3;ot++)gt[ot]=(1-bt)*gt[ot]+bt*(-ct*J[ot]/Y+.22*ct*re[ot]+ae*z[ot])}let _e=Math.hypot(q[0],q[1],q[2]),Nt=[-.5*b*_e*q[0]*n.SCdp,-.5*b*_e*q[1]*n.SCdp,-.5*b*_e*q[2]*n.SCdp],Lt=[gt[0]+Nt[0],gt[1]+Nt[1],gt[2]+Nt[2]];if(this.reserve===2){let Y=Math.hypot(J[0],J[1],J[2]);for(let ct=0;ct<3;ct++)Lt[ct]+=-.5*b*Y*J[ct]*50}if(this.Vref=this.Vref===void 0?W:Le(this.Vref,W,4,t),this.sepK<.5&&this.kB<.5&&!this.spin&&this.reserve===0){let Y=n.kd*n.m*(W-this.Vref)*(1-this.sepK*2);for(let ct=0;ct<3;ct++)Lt[ct]-=Y*Oe[ct]}else this.Vref=W;{let Y=Math.hypot(Lt[0],Lt[1],Lt[2])/(n.m*as);this.phiApp=Le(this.phiApp??this.phi,this.phi,n.appTau,t);let ct=0;if(!this.sep&&!this.spin&&this.kB<.3&&this.reserve===0){let bt=this.phi-this.phiApp,ot=this.p-bt/n.appTau;ct=lt(Y*(Math.cos(bt)-1)+n.swingL*ot*ot/as,-.95*Y,1.6)}this.swingN=ct;for(let bt=0;bt<3;bt++)Lt[bt]+=n.m*as*ct*G[bt]}this.n=Math.hypot(Lt[0],Lt[1],Lt[2])/(n.m*as),Lt[2]-=n.m*as,this.vx+=Lt[0]/n.m*t,this.vy+=Lt[1]/n.m*t,this.vz+=Lt[2]/n.m*t;let R=[n.hw*G[0],n.hw*G[1],n.hw*G[2]],w=[-n.hp*G[0],-n.hp*G[1],-n.hp*G[2]],X=Xh(R,gt),ut=Xh(w,Nt),rt=Xh(V,G),dt=ha(X,rt)+ha(ut,rt)-n.Cq*this.q*(1+3*d*(1-this.sepK));this.spin&&(dt+=(.25-this.pitch)*2500),this.kB>.05&&(dt+=this.kB*(-(this.pitch-(hi(n,"th",0)+.12))*2600-this.q*1600)),this.reserve===2&&(dt+=-this.pitch*3e3-this.q*2e3),this.q+=dt/n.I*t,this.q=lt(this.q,-4,4),this.pitch=lt(this.pitch+this.q*t,-1.5,1.6),this.Vroll=Le(this.Vroll??W,W,n.rollTau,t);let vt=lt(W/Math.max(3,this.Vroll),.7,n.rollEnMax)**2,Q;if(this.reserve===2)Q=.08*Math.sin(this.t*.9);else if(this.spin)Q=this.spin*.12+.1*Math.sin(this.t*3.1);else if(this.sep)Q=.12*Math.sin(this.t*1.7);else if(this.kB>.5)Q=.05*Math.sin(this.t*1.3)+this.ws*2*pt;else{let Y=Math.abs(f),ct=Y+.12*Math.max(0,this.ws*Math.sign(f)),bt=Math.abs(this.phi)>28*pt?Math.sign(f)*.65*lt((ct-n.spiralIn)/.25,0,1):0;n.spiralLock>0&&this.n>2&&Math.abs(this.phi)>50*pt&&Math.sign(this.extraBank)===Math.sign(this.phi)&&!(Math.sign(f)===-Math.sign(this.phi)&&Y>.15)&&Math.abs(bt)<Math.abs(this.extraBank)?this.extraBank=Le(this.extraBank,0,12,t):this.extraBank=Le(this.extraBank,bt,Math.abs(bt)>Math.abs(this.extraBank)?n.spiralTau:n.spiralOut,t),Q=(Math.sign(f)*i.bankMax*pt*Math.pow(Y,1.15)*(1-.6*this.ears)+this.ws*n.wsBank*pt)*vt+(this.kR-this.kL)*n.colBank*pt+this.extraBank,n.spiralLock>0&&Math.abs(this.extraBank)>.05&&this.n>2&&(Q=Math.sign(this.phi)*Math.max(Math.abs(Q),n.spiralLock*Math.abs(this.phi)))}let nt=n.rollW*n.rollW*(Q-this.phi)-2*n.rollZ*n.rollW*this.p,ft=Math.abs(this.phi);ft>75*pt&&!this.sep&&!this.spin&&(nt-=Math.sign(this.phi)*(as/i.lines)*Math.sin(ft)*lt(1.2-this.n,0,1)*Gt(75*pt,100*pt,ft)*1.5),this.wTipL!==void 0&&!this.sep&&!this.spin&&(nt+=lt((this.wTipL-this.wTipR)*.35,-1.5,1.5)),this.p+=nt*t,this.phi=lt(this.phi+this.p*t,-2.1,2.1),Math.abs(this.phi)>=2.1&&(this.p=0),this.bankT=Math.abs(this.phi)>55*pt?this.bankT+t:Math.max(0,this.bankT-2*t),this.stats.maxBank=Math.max(this.stats.maxBank||0,Math.abs(this.phi));let N=Math.hypot(J[0],J[1]);if(this.spin)this.yawRate=Le(this.yawRate,this.spin*n.spinRate,.5,t);else if(this.reserve===2)this.yawRate=Le(this.yawRate,.15,2,t);else{let Y=Math.atan2(J[0],J[1]),ct=N>2?3.5*vi(Y-this.psi):0;this.yawRate=ct+i.flatYaw*f+n.colYaw*(this.kR-this.kL)}this.psi=vi(this.psi+this.yawRate*t);let st=this.x,it=this.y;if(this.x+=this.vx*t,this.y+=this.vy*t,this.z+=this.vz*t,this.t+=t,this.sink=-this.vz,this.histTimer-=t,this.histTimer<=0&&(this.histTimer=.25,this.hist.push(this.snapshot()),this.hist.length>360&&this.hist.shift()),this.stats.dist+=Math.hypot(this.x-st,this.y-it),this.stats.maxZ=Math.max(this.stats.maxZ,this.z),this.stats.minZ=Math.min(this.stats.minZ,this.z),this.stats.maxG=Math.max(this.stats.maxG,this.n),this.vario=Le(this.vario,this.vz,.6,t),this.stats.maxVario=Math.max(this.stats.maxVario,this.vario),this.stats.minVario=Math.min(this.stats.minVario,this.vario),this.trackTimer+=t,this.trackTimer>=1&&(this.trackTimer=0,this.track.push({x:this.x,y:this.y,z:this.z,t:this.t,vz:this.vario,m:this.modeCode()})),this.cloudTimer=(this.cloudTimer||0)-t,this.cloudTimer<=0&&(this.cloudTimer=.25,this.inCloud=this.atmo.cloudDensity?this.atmo.cloudDensity(this.x,this.y,this.z+4):0),this.stats.maxClimb=Math.max(this.stats.maxClimb||0,this.vario),this.updateMode(d,f),this.powerlines){let Y=this.powerlines.collide(this.x,this.y,this.z,this.psi,this.wing);if(Y)return this.finish("powerline",Y)}let F=this.terrain.height(this.x,this.y),K=Math.max(F,0);if(this.agl=this.z-K,this.obstacles){let Y=this.obstacles.buildingHeight(this.x,this.y);if(Y>0&&this.agl<Y)return this.finish("building")}this.z<=K&&(this.z=K,this.finish(F<.05?"sea":"ground"))}collapseSide(t,e,i=0){let n=this.wing.dyn,r=this.wing.id==="enc"?1.1:.9,a=t==="L"?-1:1,o=i>0?lt(i,.2,.78):lt((.3+e*4)*r*(this.incidents>1?1.15:1),.22,.75),c=i>0?"indotta":this.unload>.25&&this.unloadSide===a?"scarico":"";this["k"+t+"t"]=o,this["ph"+t]="fold",this["colT"+t]=0,this.openMul=i>0?1:.75+.6*this.rand(),(i>0&&this.input&&this.input.crav||n.cravP>0&&o>.55&&this.rand()<n.cravP)&&(this["crav"+t]=!0,this.pumps[t].count=0),this.p+=a*.7*o,this.openEv["col"+t]=this.event("chiusura",a,{k:o,why:c}),this.emit("collapse",{side:a,k:o,cravat:this["crav"+t],why:c})}collapseFrontal(t,e=0){let i=e>0?lt(e,.35,1):lt(.5+t*5,.4,1);this.kFt=i,this.phF="fold",this.colTF=0,this.openMul=e>0?1:.75+.6*this.rand(),this.openEv.front=this.event("frontale",0,{k:i,why:e>0?"indotta":""}),this.emit("frontal",i)}updateCollapse(t,e){let i=this.wing.dyn,n="k"+t,r="ph"+t;if(!this[r])return;if(this[r]==="fold"){this[n]=Le(this[n],this[n+"t"],.1,e),this[n]>.92*this[n+"t"]&&(this[r]="hold",this["hold"+t]=i.hold*this.openMul);return}let a=this.pumping(t);if((t==="L"?this.aL:this.aR)>.3){this[r]="hold",this["hold"+t]=Math.max(this["hold"+t]||0,.25),this[n]=Le(this[n],this[n+"t"],.2,e);return}if(this[r]==="hold"){this["hold"+t]-=e*(a?2.5:1),this["hold"+t]<=0&&(this[r]="open");return}let o=i.tauOpen*this.openMul*(a?.4:1);this[n]-=this[n]/o*e+.02*e,this["crav"+t]&&(this.pumps[t].count>=2&&a?(this["crav"+t]=!1,this.emit("cravatOpen",t)):this[n]=Math.max(this[n],.2)),this[n]<=.02&&(this[n]=0,this[r]="",this.closeEv("col"+t),this.emit("reopen",t==="L"?-1:1))}updateFrontal(t){let e=this.wing.dyn;if(!this.phF)return;if(this.phF==="fold"){this.kF=Le(this.kF,this.kFt,.08,t),this.kF>.92*this.kFt&&(this.phF="open");return}if(this.aL>.3&&this.aR>.3){this.kF=Le(this.kF,this.kFt,.2,t);return}let i=(this.input.bL+this.input.bR)/2,n=i>.12&&i<.55;this.kF-=this.kF/(e.tauFront*this.openMul*(n?.6:1))*t+.03*t,this.kF<=.03&&(this.kF=0,this.phF="",this.closeEv("front"),this.emit("reopen",0),this.incidents>0&&this.rand()<e.frontToAsym&&this.collapseSide(this.rand()<.5?"L":"R",.02))}closeEv(t){let e=this.openEv[t];e&&(e.dur=this.t-e.t,e.dz=this.z-e.z,e.dpsi=vi(this.psi-e.psi),e.ended=!0,delete this.openEv[t])}updateMode(t,e){let i="normale";this.reserve?i="emergenza":this.spin?i="vite":this.sep?i=this.deepT>2.5?"paracadutale":"stallo":this.kF>.05?i="frontale":this.kL>.05||this.kR>.05?i=this.cravL||this.cravR?"cravatta":"chiusura":this.bst||this.kB>.3?i="stalloB":this.bankT>2.5||this.sink>7&&Math.abs(this.phi)>40*pt&&this.bankT>.8?i="spirale":this.ears>.3?i="orecchie":this.alpha>this.alphaS-3*pt&&t>.4&&(i="prestallo"),this.mode=i}modeCode(){return{normale:0,prestallo:1,orecchie:2,spirale:3,chiusura:4,cravatta:5,frontale:6,stallo:7,paracadutale:8,vite:9,emergenza:10,stalloB:11}[this.mode]||0}finish(t,e){this.state="landed";let i=-this.vz,n=Math.hypot(this.vx,this.vy),r=this.sites.landings,a=null,o=null,c=1/0;for(let v of r){v.polygon&&Lh(this.x,this.y,v.polygon)&&(a=v);let g=v.polygon?vf(this.x,this.y,v.polygon):Math.hypot(this.x-v.x,this.y-v.y);g<c&&(c=g,o=v)}for(let v of Object.keys(this.openEv))this.closeEv(v);let l=r[0],h=Math.hypot(this.x-l.x,this.y-l.y),u=this.terrain.landClass(this.x,this.y),d=this.terrain.slopeDeg(this.x,this.y),f,p;t==="powerline"?(f="Collisione con una linea elettrica",p="bad"):t==="building"?(f="Collisione con un edificio",p="bad"):t==="sea"?(f=this.reserve===2?"Ammaraggio sotto l'emergenza":"Ammaraggio",p="bad"):this.reserve===2&&i<7?(f="Atterraggio sotto l'emergenza: rotolata e tanta fortuna",p="warn"):i>4.5||n>15||d>32&&i>2.5?(f=this.mode==="normale"||this.mode==="prestallo"?"Impatto duro":`Impatto duro (vela in ${this.mode})`,p="bad"):a?i<1.4&&n<9?(f="Atterraggio perfetto in campo",p="top"):(f="Atterraggio in campo, un po' duro",p="ok"):u===xe.WOOD?(f="Fuori campo: sugli alberi",p="warn"):u===xe.TOWN||u===xe.ROAD||u===xe.RAIL?(f="Fuori campo: in paese o su strada",p="bad"):d>25?(f="Fuori campo su pendio ripido",p="warn"):(f="Fuori campo",p="warn"),this.result={kind:t,verdict:f,grade:p,vzImpact:i,vg:n,inLZ:a?a.name:null,nearest:o?o.name:null,nearestD:c,dTarget:h,slope:d,cls:u,time:this.t,info:e,events:this.events.slice()},this.track.push({x:this.x,y:this.y,z:this.z,t:this.t,vz:this.vario,m:this.modeCode()}),this.emit("landed",this.result)}navInfo(){let t=this.sites.landings[0],e=t.x-this.x,i=t.y-this.y,n=Math.hypot(e,i),r=this.z-t.h,a=Math.hypot(this.vx,this.vy),o=this.vz<-.05?a/-this.vz:1/0,c=(Math.atan2(e,i)/pt+360)%360;return{d:n,h:r,need:r>1?n/r:1/0,glideNow:o,bearing:c}}};var ua=new U;function Pi(s,t,e,i,n,r){let a=2*Math.PI*n/4,o=Math.max(r-2*n,0),c=Math.PI/4;ua.copy(t),ua[i]=0,ua.normalize();let l=.5*a/(a+o),h=1-ua.angleTo(s)/c;return Math.sign(ua[e])===1?h*l:o/(a+o)+l+l*(1-h)}var da=class s extends je{constructor(t=1,e=1,i=1,n=2,r=.1){let a=n*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:n,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new U,l=new U,h=new U(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,v=new U,g=.5/a;for(let m=0,x=0;m<u.length;m+=3,x+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*r,u[m+1]=h.y*Math.sign(c.y)+l.y*r,u[m+2]=h.z*Math.sign(c.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/p)){case 0:v.set(1,0,0),f[x+0]=Pi(v,l,"z","y",r,i),f[x+1]=1-Pi(v,l,"y","z",r,e);break;case 1:v.set(-1,0,0),f[x+0]=1-Pi(v,l,"z","y",r,i),f[x+1]=1-Pi(v,l,"y","z",r,e);break;case 2:v.set(0,1,0),f[x+0]=1-Pi(v,l,"x","z",r,t),f[x+1]=Pi(v,l,"z","x",r,i);break;case 3:v.set(0,-1,0),f[x+0]=1-Pi(v,l,"x","z",r,t),f[x+1]=1-Pi(v,l,"z","x",r,i);break;case 4:v.set(0,0,1),f[x+0]=1-Pi(v,l,"x","y",r,t),f[x+1]=1-Pi(v,l,"y","x",r,e);break;case 5:v.set(0,0,-1),f[x+0]=Pi(v,l,"x","y",r,t),f[x+1]=1-Pi(v,l,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var fa=13;function by(s,t){let e=5*t*(.2969*Math.sqrt(s)-.126*s-.3516*s*s+.2843*s**3-.1015*s**4),i=.045,n=.32,r=s<n?i/(n*n)*(2*n*s-s*s):i/(1-n)**2*(1-2*n+2*n*s-s*s);return[r+e,r-e*.55]}var Sy=new U(0,1,0),er=class{constructor(t,e={}){this.wing=t,this.ghost=!!e.ghost,this.root=new we,this.att=new we,this.att.position.y=1,this.att.rotation.order="YZX",this._qs=new mi,this.root.add(this.att),this.buildCanopy(),this.buildLines(),this.buildPilot(),this.buildReserve(),this.brakes={l:0,r:0},this.shape={kL:0,kR:0,kF:0,ears:0,sep:0,kB:0,t:0},this.shapeKey="",this.risers={a:0,b:0},this.ghost&&(this.root.traverse(i=>{i.material&&(i.material.transparent=!0,i.material.opacity=i.isLineSegments?.18:.3,i.material.depthWrite=!1,i.renderOrder=9)}),this.reserveG.visible=!1)}buildReserve(){let t=new we,e=new kt(new Qi(3.6,28,10,0,Math.PI*2,0,Math.PI*.42),new le({color:16052714,roughness:.7,side:li}));e.position.y=12.5;let i=new kt(new ks(3.6*Math.sin(Math.PI*.42),.12,6,28),new le({color:14702634}));i.rotation.x=Math.PI/2,i.position.y=12.5+3.6*Math.cos(Math.PI*.42);let n=[],r=3.6*Math.sin(Math.PI*.42),a=12.5+3.6*Math.cos(Math.PI*.42);for(let l=0;l<14;l++){let h=l/14*Math.PI*2;n.push(Math.cos(h)*r,a,Math.sin(h)*r,0,1.4,0)}let o=new he;o.setAttribute("position",new Zt(n,3));let c=new mn(o,new Ai({color:8946808,transparent:!0,opacity:.6}));t.add(e,i,c),t.visible=!1,this.reserveG=t,this.root.add(t)}buildCanopy(){let t=this.wing,e=t.cells,i=t.arcDeg*pt,n=t.span/2/i,r=t.lines;this.ribs=[];for(let g=0;g<=e;g++){let m=-1+2*g/e,x=m*i,_=Math.sqrt(Math.max(0,1-m*m)),M=t.tipChord+(t.rootChord-t.tipChord)*Math.pow(_,.85),b=-.28*M+.16*t.rootChord*(1-_),T=n*Math.sin(x),y=r-n*(1-Math.cos(x)),S=[Math.sin(x),Math.cos(x)],C=.155-.04*Math.abs(m);this.ribs.push({s:m,a:x,c:M,zle:b,cx:T,cy:y,up:S,t:C})}let a=2*fa-1,o=e*2*a;this.canopyPos=new Float32Array(o*3);let c=new Float32Array(o*3);this.vertInfo=[];let l=[],h=t.colors.map(g=>new zt(g)),u=new zt(1842206),d=g=>{let m=Math.abs((g+.5)/e-.5)*2;return m>.78?h[1]:m>.62?h[3]:m>.18?h[0]:h[2]},f=0;for(let g=0;g<e;g++){let m=d(g),x=f;for(let _ of[g,g+1])for(let M=0;M<a;M++){let b,T;M<fa?(b=1-M/(fa-1),T=1):(b=(M-fa+1)/(fa-1),T=-1),b=(T>0,b);let y=b===0?0:.5-.5*Math.cos(Math.PI*b);this.vertInfo.push([_,y,T]);let S=T<0,A=S&&y<.06?u:S?m.clone().multiplyScalar(.82):m;c[f*3]=A.r,c[f*3+1]=A.g,c[f*3+2]=A.b,f++}for(let _=0;_<a-1;_++){let M=x+_,b=x+_+1,T=x+a+_,y=x+a+_+1;l.push(M,T,b,b,T,y)}}let p=new he;p.setAttribute("position",new me(this.canopyPos,3)),p.setAttribute("color",new me(c,3)),p.setIndex(l),this.canopyGeo=p,this.updateCanopy(0,0),p.computeVertexNormals();let v=new le({vertexColors:!0,roughness:.55,metalness:0,side:li});this.canopy=new kt(p,v),this.canopy.castShadow=!1,this.att.add(this.canopy)}ribPoint(t,e,i,n,r,a){let o=this.ribs[t],[c,l]=by(Math.max(e,1e-4),o.t),h=(i>0?c:l)*o.c,u=o.zle+e*o.c,d=lt((-o.s+.05)/.75,0,1),f=lt((o.s+.05)/.75,0,1),p=(n*d+r*f)*34*pt;if(e>.55&&p>0){let x=(e-.55)/.45,_=p*x,M=(e-.55)*o.c;u=o.zle+.55*o.c+M*Math.cos(_),h-=M*Math.sin(_)}let v=o.cx+o.up[0]*h,g=o.cy+o.up[1]*h,m=this.shape;if(m){let x=Math.abs(o.s),_=o.s<0?-1:1;if(m.sep>.02){let b=Math.sin(m.t*7+o.s*5)*.12*m.sep;v*=1-.2*m.sep,g-=m.sep*(.5*x*x+.35*e)+b,u+=m.sep*.25*Math.sin(m.t*5+o.s*3)}if(m.kF>.02&&(v*=1-.08*m.kF,g-=m.kF*(.35+.5*(1-x))),m.kF>.02&&e<.62){let b=m.kF*1.9*(1-.35*x)*Math.min(1,(.62-e)/.25),T=o.zle+.62*o.c,y=g,S=u-T,C=0;u=T+S*Math.cos(b)-C*Math.sin(b),g=y+S*Math.sin(b)+C*Math.cos(b)}if(m.kB>.02&&(v*=1-.1*m.kB,g-=m.kB*(.35*x*x+.1),e>.3)){let b=m.kB*(1.25+.12*Math.sin(m.t*6+o.s*4))*Math.min(1,(e-.3)/.12),T=o.zle+.3*o.c,y=u-T;u=T+y*Math.cos(b),g-=y*Math.sin(b)}let M=Math.max(_<0?m.kL:m.kR,m.ears*.2);if(M>.02){let b=1-Math.min(.92,M*(m.ears*.2>=(_<0?m.kL:m.kR)?1:1.15));if(x>b){let T=this.ribs[Math.round((_*b+1)/2*(this.ribs.length-1))],y=Math.min(1,(x-b)/.08),S=(m.ears*.2>=(_<0?m.kL:m.kR)?2.7:2.5)*y*(1-.35*e)+Math.sin(m.t*9+x*6)*.08*y,C=-_*S,A=v-T.cx,P=g-T.cy;v=T.cx+A*Math.cos(C)-P*Math.sin(C),g=T.cy+A*Math.sin(C)+P*Math.cos(C)}}}return a[0]=v,a[1]=g,a[2]=u,a}updateCanopy(t,e){let i=this.canopyPos,n=[0,0,0];for(let r=0;r<this.vertInfo.length;r++){let[a,o,c]=this.vertInfo[r];this.ribPoint(a,o,c,t,e,n),i[r*3]=n[0],i[r*3+1]=n[1],i[r*3+2]=n[2]}this.canopyGeo.attributes.position.needsUpdate=!0}buildLines(){let t=this.wing.cells;this.lineDefs=[];let e=Math.max(2,Math.round(t/9));for(let n=0;n<=t;n+=e){let r=this.ribs[n].s<0?-1:1;for(let a of[.12,.62])this.lineDefs.push({r:n,xs:a,side:r,brake:!1});Math.abs(this.ribs[n].s)>.25&&this.lineDefs.push({r:n,xs:1,side:r,brake:!0})}this.linePos=new Float32Array(this.lineDefs.length*6);let i=new he;i.setAttribute("position",new me(this.linePos,3)),this.lineGeo=i,this.lines=new mn(i,new Ai({color:7828074,transparent:!0,opacity:.5})),this.lines.frustumCulled=!1,this.att.add(this.lines),this.updateLines(0,0)}updateLines(t,e){let i=[0,0,0];this.lineDefs.forEach((n,r)=>{this.ribPoint(n.r,n.xs,-1,t,e,i);let a=n.side<0?t:e,o;if(n.brake){let c=this.handPos(n.side,a);o=[c.x,c.y+.06,c.z]}else o=[n.side*.21,.62,-.04];this.linePos.set(i,r*6),this.linePos.set(o,r*6+3)}),this.lineGeo.attributes.position.needsUpdate=!0}buildPilot(){let t=new we,e=new le({color:this.wing.pilotColor,roughness:.8}),i=new le({color:3818064,roughness:.7}),n=new le({color:15790320,roughness:.35}),r=new kt(new jn(.19,.38,4,10),e);r.position.set(0,.32,.05),r.rotation.x=-.35,t.add(r);let a=new kt(new Qi(.14,14,10),n);a.position.set(0,.72,-.08),t.add(a),this.head=a,this.torso=r;let o=new kt(new jn(.21,.85,4,10),i);o.rotation.x=Math.PI/2-.12,o.position.set(0,.02,-.55),t.add(o);let c=new kt(new je(.42,.12,.5),i);c.position.set(0,-.06,.02),t.add(c);let l=()=>new kt(new zi(.036,.031,1,10),e);this.upperL=l(),this.upperR=l(),this.foreL=l(),this.foreR=l(),t.add(this.upperL,this.upperR,this.foreL,this.foreR);let h=new le({color:2830392,roughness:.75}),u=new le({color:12079642,roughness:.6}),d=new le({color:14964526,roughness:.45}),f=new le({color:13225170,roughness:.3,metalness:.6}),p=v=>{let g=new we,m=new kt(new da(.082,.07,.078,3,.026),h),x=new le({color:3817803,roughness:.7});for(let y=0;y<4;y++){let S=new kt(new da(.019,.05,.03,2,.008),x);S.position.set(-.03+y*.02,-.006,-.035),g.add(S)}let _=new kt(new jn(.012,.032,3,8),x);_.position.set(v*-.042,.004,-.022),_.rotation.set(.3,0,v*.6);let M=new kt(new zi(.013,.013,.15,10),d);M.rotation.z=Math.PI/2,M.position.y=.005;let b=new kt(new ks(.012,.004,6,12),f);b.position.y=.065;let T=new kt(new zi(.044,.04,.065,10),u);return T.position.y=-.068,g.add(m,_,M,b,T),g};this.handL=p(-1),this.handR=p(1),t.add(this.handL,this.handR),this.pilot=t,this.att.add(t),this.updateArms(0,0)}handPos(t,e){let i=Math.min(1,Math.max(0,e)),n=i*i*(3-2*i)*.35+i*.65,r=new U(t*(.28+.03*n),.66-.54*n,-.3+.28*n),a=this.risers||{b:0},o=Math.max(a.b||0,t<0?a.aL||0:a.aR||0);return o>.02&&r.lerp(new U(t*.22,1.02-.34*o,-.06),Math.min(1,o*4)),r}updateArms(t,e){let i=(r,a,o)=>{let c=o.clone().sub(a);r.position.copy(a).add(o).multiplyScalar(.5),r.scale.set(1,Math.max(c.length(),.05),1),r.quaternion.setFromUnitVectors(new U(0,1,0),c.normalize())},n=(r,a,o,c,l)=>{let h=new U(r*.2,.52,.02),u=this.handPos(r,a),d=new U(r*.33,Math.min(.38,u.y-.26),.15),f=u.clone().addScaledVector(u.clone().sub(d).normalize(),-.11);i(o,h,d),i(c,this.pov?d.clone().addScaledVector(d.clone().sub(f).normalize(),.3):d,f),l.position.copy(u);let p=u.clone().sub(d).normalize();l.quaternion.setFromUnitVectors(new U(0,1,0),p)};n(-1,t,this.upperL,this.foreL,this.handL),n(1,e,this.upperR,this.foreR,this.handR)}setBrakes(t,e,i=!1){!i&&Math.abs(t-this.brakes.l)<.01&&Math.abs(e-this.brakes.r)<.01||(this.brakes.l=t,this.brakes.r=e,this.updateCanopy(t,e),this.canopyGeo.computeVertexNormals(),this.updateLines(t,e),this.updateArms(t,e))}setPov(t){this.head.visible=!t,this.torso.visible=!t,this.pov!==t&&(this.pov=t,this.updateArms(this.brakes.l,this.brakes.r)),this.upperL.visible=!t,this.upperR.visible=!t}update(t){this.root.position.set(t.x,t.z,-t.y),this.att.rotation.set(t.pitch||0,-t.psi,-t.phi,"YZX"),t.slip&&(this._qs.setFromAxisAngle(Sy,-t.slip*.85),this.att.quaternion.multiply(this._qs));let e=this.shape;e.kL=t.kL||0,e.kR=t.kR||0,e.kF=t.kF||0,e.ears=t.ears||0,e.kB=t.kB||0,e.sep=Math.max(t.sepK||0,t.spin?.6:0,t.reserve===2?1:0),e.t=t.t||0;let i=t.input||{},n=this.risers,r=`${Math.round((i.bB||0)*20)}_${Math.round((i.aL||0)*20)}_${Math.round((i.aR||0)*20)}`;n.b=i.bB||0,n.aL=i.aL||0,n.aR=i.aR||0;let a=e.kL+e.kR+e.kF+e.ears+e.sep+e.kB>.02,o=(a?`m${Math.round(e.t*30)}_${Math.round(e.kL*60)}_${Math.round(e.kR*60)}_${Math.round(e.kF*60)}_${Math.round(e.ears*60)}_${Math.round(e.sep*60)}_${Math.round(e.kB*60)}`:"still")+r,c=o!==this.shapeKey&&(a||this.shapeKey!=="still");this.shapeKey=o,this.setBrakes(t.input.bL,t.input.bR,c);let l=this.reserveG;if(l.visible=!!t.reserve&&!this.ghost,t.reserve){let h=t.reserve===2?1:Math.min(1,(t.reserveT||0)/2.4)**2;l.scale.set(.2+.8*h,h,.2+.8*h),l.rotation.y=-t.psi}}dispose(){this.root.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()})}},Ol=class{constructor(t){let e=[];for(let c=0;c<=24;c++){let l=-1+2*c/24,h=Math.sqrt(Math.max(0,1-l*l));e.push([l*t.span*.42,-(t.tipChord+(t.rootChord-t.tipChord)*h)*.3])}for(let c=24;c>=0;c--){let l=-1+2*c/24,h=Math.sqrt(Math.max(0,1-l*l));e.push([l*t.span*.42,(t.tipChord+(t.rootChord-t.tipChord)*h)*.7])}this.local=e,this.wing=t;let n=e.length;this.pos=new Float32Array((n+1)*3+12);let r=[];for(let c=1;c<n;c++)r.push(0,c,c+1);let a=n+1;r.push(a,a+1,a+2,a,a+2,a+3);let o=new he;o.setAttribute("position",new me(this.pos,3)),o.setIndex(r),this.geo=o,this.mat=new ji({color:0,transparent:!0,opacity:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:li,fog:!0}),this.mesh=new kt(o,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3}update(t,e,i){let n=i.x,r=-i.z,a=i.y;if(a<.05){this.mesh.visible=!1;return}let o=e.raycast(t.x,t.y,t.z+1+this.wing.lines*.9,-n,-r,-a,5e3,4);if(!o){this.mesh.visible=!1;return}let c=o.t*a,l=o.z<.2?[0,0]:e.grad(o.x,o.y),h=Math.sin(t.psi),u=Math.cos(t.psi),d=u,f=-h,p=Math.cos(t.phi),v=Math.sin(t.phi),g=(y,S,C,A,P)=>{let D=l[0],k=l[1],L=-a+D*n+k*r,G=(o.z+D*(y-o.x)+k*(S-o.y)-C)/(L||-1e-6);A[P]=y-n*G,A[P+1]=C-a*G+.15,A[P+2]=-(S-r*G)},m=this.wing.lines,x=t.z+1+m*p,_=m*v,M=this.local.length;g(t.x+d*_,t.y+f*_,x,this.pos,0);for(let y=0;y<M;y++){let[S,C]=this.local[y],A=_+S*p,P=t.x+d*A+h*-C,D=t.y+f*A+u*-C,k=x-S*v-Math.abs(S)*.22;g(P,D,k,this.pos,(y+1)*3)}let b=t.z+1;[[-.35,-.6],[.35,-.6],[.35,.5],[-.35,.5]].forEach(([y,S],C)=>{g(t.x+d*y+h*S,t.y+f*y+u*S,b,this.pos,(M+1+C)*3)}),this.geo.attributes.position.needsUpdate=!0,this.mat.opacity=.42*lt(1-c/450,0,1),this.mesh.visible=this.mat.opacity>.01}};var qh=["dietro","pilota","libera"],Bl={dietro:"vista da dietro",pilota:"vista pilota",libera:"vista libera"},kl=class{constructor(t,e,i){this.camera=t,this.terrain=i,this.mode="dietro",this.yawOff=0,this.pitchOff=0,this.dist=24,this.heading=0,this.pos=new U,this.look=new U,this.inited=!1,this.dragging=!1,this.idle=0,this.hfov=100,this.dragId=null,e.addEventListener("pointerdown",a=>{this.dragging||(this.dragging=!0,this.dragId=a.pointerId,this.lx=a.clientX,this.ly=a.clientY,e.setPointerCapture(a.pointerId))}),e.addEventListener("pointermove",a=>{if(!this.dragging||a.pointerId!==this.dragId)return;let o=a.clientX-this.lx,c=a.clientY-this.ly;this.lx=a.clientX,this.ly=a.clientY,this.yawOff-=o*.005,this.pitchOff=lt(this.pitchOff+c*.004,-.6,1.2),this.idle=0});let n=0,r=a=>{if(a.pointerId===this.dragId&&(this.dragging=!1,this.dragId=null,a.pointerType==="touch")){let o=performance.now();o-n<300&&this.resetLook(),n=o}};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("wheel",a=>{a.preventDefault(),this.dist=lt(this.dist*(a.deltaY>0?1.12:1/1.12),8,400)},{passive:!1}),e.addEventListener("dblclick",()=>this.resetLook())}resetLook(){this.yawOff=0,this.pitchOff=this.mode==="libera"?.25:0,this.mode!=="libera"&&(this.dist=24)}setHFov(t){this.hfov=t;let e=this.camera,i=e.aspect||1.6;e.fov=lt(2*Math.atan(Math.tan(t*Math.PI/360)/i)*180/Math.PI,30,120),e.updateProjectionMatrix()}applyLook(t,e){!t.yaw&&!t.pitch||(this.yawOff=vi(this.yawOff+t.yaw*e),this.pitchOff=lt(this.pitchOff+t.pitch*e,-.6,1.2),this.idle=0)}cycle(){return this.mode=qh[(qh.indexOf(this.mode)+1)%qh.length],this.mode==="libera"?(this.yawOff=0,this.pitchOff=.25,this.dist=Math.max(this.dist,40)):(this.yawOff=0,this.pitchOff=0),this.mode}snap(){this.inited=!1}keepAboveGround(t){let e=t.x,i=-t.z,n=Math.max(this.terrain.height(e,i),0)+2;t.y<n&&(t.y=n)}follow(t,e,i){this.heading=this.inited?this.heading+vi(t.psi-this.heading)*(1-Math.exp(-i/.55)):t.psi,this.idle+=i,!this.dragging&&this.mode==="dietro"&&this.idle>2.5&&(this.yawOff=Le(this.yawOff,0,.8,i),this.pitchOff=Le(this.pitchOff,0,.8,i));let n=new U(t.x,t.z+1,-t.y),r=this.camera;if(e.setPov(this.mode==="pilota"),this.mode==="pilota"){e.att.updateMatrixWorld(!0);let p=new U(0,.74,-.1).applyMatrix4(e.att.matrixWorld),v=t.psi+this.yawOff,g=-.12-this.pitchOff,m=new U(Math.sin(v)*Math.cos(g),Math.sin(g),-Math.cos(v)*Math.cos(g));r.position.copy(p),r.up.set(Math.sin(t.phi*.5)*Math.cos(v),Math.cos(t.phi*.5),Math.sin(t.phi*.5)*Math.sin(v)),r.lookAt(p.clone().add(m)),r.up.set(0,1,0),this.inited=!0;return}let a=t.wing?t.wing.lines:7,o=n.clone().add(new U(0,a*.42+(t.reserve===2?5:0),0)),c,l;this.mode==="libera"?(c=this.heading+this.yawOff,l=.2+this.pitchOff):(c=this.heading+this.yawOff,l=.13+this.pitchOff);let h=new U(Math.sin(c),0,-Math.cos(c)),u=this.dist*(t.reserve===2?1.5:1),d=o.clone().addScaledVector(h,-u*Math.cos(l)).add(new U(0,u*Math.sin(l),0));this.keepAboveGround(d),this.inited?this.pos.lerp(d,1-Math.exp(-i/.12)):(this.pos.copy(d),this.inited=!0),this.keepAboveGround(this.pos),r.position.copy(this.pos);let f=o.clone().addScaledVector(h,this.mode==="dietro"?7:0);r.lookAt(f)}preview(t,e,i){let n=e*.05,r=520,a=170,o=new U(t.x+Math.sin(n)*r,t.z+a,-t.y+Math.cos(n)*r);this.keepAboveGround(o),this.inited?this.pos.lerp(o,1-Math.exp(-i/.8)):(this.pos.copy(o),this.inited=!0),this.camera.position.copy(this.pos),this.camera.lookAt(t.x,t.z-40,-t.y)}orbitLanded(t,e,i,n){n&&n.setPov(!1);let r=e*.12,a=38,o=14,c=new U(t.x+Math.sin(r)*a,t.z+o,-t.y+Math.cos(r)*a);this.keepAboveGround(c),this.pos.lerp(c,1-Math.exp(-i/.6)),this.camera.position.copy(this.pos),this.camera.lookAt(t.x,t.z+2,-t.y)}};var $h=["ArrowLeft","KeyA"],Yh=["ArrowRight","KeyD"],kf=["ArrowDown","KeyS"],Bf=["ArrowUp","KeyW","Space"],wy=["Comma"],Ty=["Period"],Ey=["KeyZ"],Ay=["KeyQ"],Ry=["KeyE"],zf={KeyC:"camera",KeyV:"camera",KeyM:"map",KeyP:"pause",Escape:"pause",KeyR:"restart",KeyK:"sound",KeyL:"labels",KeyG:"day",KeyT:"timeFwd",KeyY:"timeBack",KeyN:"minimap",KeyH:"help",KeyB:"rewind",Backspace:"rewind",Equal:"faster",NumpadAdd:"faster",BracketRight:"faster",Minus:"slower",NumpadSubtract:"slower",BracketLeft:"slower",Digit1:"speed1",Numpad1:"speed1",KeyF:"fov",KeyX:"lookReset",KeyU:"wakes",KeyO:"ears",KeyJ:"reserve"},Hf={1:"rewind",2:"ears",3:"camera",8:"map",9:"pause",12:"faster",13:"slower",10:"lookReset"},zl=class{constructor(){this.down=new Set,this.analog={bL:0,bR:0,bar:0,aL:0,aR:0,bB:0},this.zoneWs={l:0,r:0},this.tilt={on:!1,steer:0,pitch:0,ref:null,bL:0,bR:0,bar:0,ws:0},this.onTouchUse=null,this.pad={bL:0,bR:0,bar:0,lookX:0,lookY:0,ws:0,active:!1},this.wsKb=0,this.padPrev=[],this.state={bL:0,bR:0,bar:0,ws:0,aL:0,aR:0,bB:0},this.look={yaw:0,pitch:0},this.handlers={},this.enabled=!0,window.addEventListener("keydown",t=>{if(t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="SELECT"||t.target.tagName==="TEXTAREA"))return;let e=t.code;[...$h,...Yh,...kf,...Bf,"Backspace"].includes(e)&&t.preventDefault(),!t.repeat&&zf[e]&&this.fire(zf[e],t),this.down.add(e)}),window.addEventListener("keyup",t=>this.down.delete(t.code)),window.addEventListener("blur",()=>{this.down.clear();for(let t of Object.keys(this.analog))(t!=="bar"||!this.pedalLock)&&(this.analog[t]=0);this.zoneWs.l=this.zoneWs.r=0})}on(t,e){var i;((i=this.handlers)[t]||(i[t]=[])).push(e)}fire(t,e){(this.handlers[t]||[]).forEach(i=>i(e))}bindBar(t,e,i="down"){let n=t.querySelector(".track")||t,r=c=>{let l=n.getBoundingClientRect(),h=i==="down"?(c.clientY-l.top)/l.height:(l.bottom-c.clientY)/l.height;return Math.min(1,Math.max(0,h))},a=null;t.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),a=c.pointerId,t.setPointerCapture(a),this.analog[e]=Math.max(.05,r(c)),t.classList.add("active")}),t.addEventListener("pointermove",c=>{c.pointerId===a&&(this.analog[e]=r(c))});let o=c=>{c.pointerId===a&&(a=null,this.analog[e]=0,t.classList.remove("active"))};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("lostpointercapture",o),t.addEventListener("contextmenu",c=>c.preventDefault())}bindZone(t,e,i){let n=t.querySelector(".bguide"),r=n&&n.querySelector("b"),a=null,o=0,c=0,l=200,h=null,u=f=>{let p=Math.min(1,Math.max(0,(f.clientY-o)/l));this.analog[e]=p;let v=(c-f.clientX)*-i-14;this.zoneWs[i<0?"l":"r"]=i*Math.min(1,Math.max(0,v/55)),r&&(r.style.top=p*l+"px",r.style.left=f.clientX-c+"px")};t.addEventListener("pointerdown",f=>{a===null&&(f.preventDefault(),f.stopPropagation(),a=f.pointerId,t.setPointerCapture(a),h=t.getBoundingClientRect(),l=Math.max(130,Math.min(320,window.innerHeight*.46)),o=Math.max(h.top-30,Math.min(f.clientY-3,h.bottom-l-4)),c=f.clientX,n&&(n.style.left=c-h.left+"px",n.style.top=o-h.top+"px",n.style.height=l+"px"),t.classList.add("active"),u(f),this.onTouchUse&&this.onTouchUse("zone"))}),t.addEventListener("pointermove",f=>{f.pointerId===a&&u(f)});let d=f=>{f.pointerId===a&&(a=null,this.analog[e]=0,this.zoneWs[i<0?"l":"r"]=0,t.classList.remove("active"))};t.addEventListener("pointerup",d),t.addEventListener("pointercancel",d),t.addEventListener("lostpointercapture",d),t.addEventListener("contextmenu",f=>f.preventDefault())}bindPedal(t,e){let i=null,n=0,r=0,a=()=>Math.max(80,Math.min(170,window.innerHeight*.24));t.addEventListener("pointerdown",c=>{if(i!==null)return;c.preventDefault(),c.stopPropagation();let l=t.getBoundingClientRect();if(c.clientX>l.right-l.width*.22&&c.clientY>l.top+l.height*.55){this.pedalLock=e.locked=!e.locked,e.locked||(this.analog.bar=0),e.key="";return}i=c.pointerId,t.setPointerCapture(i),n=c.clientY,r=e.locked?this.analog.bar:0,t.classList.add("active"),this.onTouchUse&&this.onTouchUse("pedal")}),t.addEventListener("pointermove",c=>{c.pointerId===i&&(this.analog.bar=Math.min(1,Math.max(0,r+(n-c.clientY)/a())))});let o=c=>{c.pointerId===i&&(i=null,t.classList.remove("active"),e.locked||(this.analog.bar=0))};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("lostpointercapture",o),t.addEventListener("contextmenu",c=>c.preventDefault()),t.addEventListener("wheel",c=>{c.preventDefault(),this.pedalLock=e.locked=!0,this.analog.bar=Math.min(1,Math.max(0,this.analog.bar-c.deltaY/600)),e.key=""},{passive:!1})}releasePedal(t){this.pedalLock=!1,t&&(t.locked=!1,t.key=""),this.analog.bar=0}async enableTilt(t){let e=this.tilt;if(!t)return e.on=!1,e.ref=null,e.bL=e.bR=e.bar=e.ws=0,!0;try{if(typeof DeviceMotionEvent<"u"&&typeof DeviceMotionEvent.requestPermission=="function"&&await DeviceMotionEvent.requestPermission()!=="granted")return!1}catch{return!1}return this.motionBound||(this.motionBound=!0,window.addEventListener("devicemotion",i=>this.onMotion(i))),e.on=!0,e.ref=null,typeof DeviceMotionEvent<"u"}recenterTilt(){this.tilt.ref=null}onMotion(t){let e=this.tilt,i=t.accelerationIncludingGravity;if(!e.on||!i||i.x===null)return;let n=((screen.orientation&&screen.orientation.angle)??window.orientation??0)*Math.PI/180,r=Math.sin(n),a=Math.cos(n),o=Math.cos(n),c=-Math.sin(n),l=i.x*r+i.y*a,h=i.x*o+i.y*c,u=i.z||0;if(!e.ref){let _=l<0?-1:1;e.sign=_,e.ref={roll:Math.atan2(h*_,l*_),pitch:Math.atan2(u*_,Math.hypot(l,h))}}let d=e.sign;l*=d,h*=d,u*=d;let p=(_=>Math.atan2(Math.sin(_),Math.cos(_)))(Math.atan2(h,l)-e.ref.roll)*180/Math.PI,v=(Math.atan2(u,Math.hypot(l,h))-e.ref.pitch)*180/Math.PI;e.steer+=(p-e.steer)*.35,e.pitch+=(v-e.pitch)*.35;let g=(_,M,b)=>Math.min(1,Math.max(0,(Math.abs(_)-M)/(b-M))),m=g(e.steer,3,32)*.8,x=e.pitch<0?g(e.pitch,6,30)*.75:0;e.bL=Math.min(1,x+(e.steer>0?m:0)),e.bR=Math.min(1,x+(e.steer<0?m:0)),e.ws=(e.steer>0?-1:1)*g(e.steer,3,32)*.6,e.bar=e.pitch>0?g(e.pitch,9,28):0}isDown(t){return t.some(e=>this.down.has(e))}pollPad(){let e=[...navigator.getGamepads?navigator.getGamepads():[]].find(a=>a&&a.connected),i=this.pad;if(!e){i.active=!1,i.bL=i.bR=i.bar=i.lookX=i.lookY=i.ws=0;return}let n=a=>e.buttons[a]?e.buttons[a].value:0,r=a=>Math.abs(a)<.12?0:a;i.bL=n(6),i.bR=n(7),i.bar=Math.max(n(0),n(5),Math.max(0,-r(e.axes[1]||0))),i.lookX=r(e.axes[2]||0),i.lookY=r(e.axes[3]||0),i.ws=r(e.axes[0]||0),n(4)>.5&&(i.bL=Math.max(i.bL,.5)),i.active=i.bL+i.bR+i.bar>.02||i.active,e.buttons.forEach((a,o)=>{let c=a.pressed;c&&!this.padPrev[o]&&Hf[o]&&this.fire(Hf[o]),this.padPrev[o]=c})}update(t){t=Math.max(0,Math.min(t,.1));let e=this.state;this.pollPad();let i=this.look;if(i.yaw=(this.isDown(Ry)?1.6:0)-(this.isDown(Ay)?1.6:0)+this.pad.lookX*2.2,i.pitch=this.pad.lookY*1.4,!this.enabled){for(let x of["bL","bR","bar","aL","aR","bB"])e[x]=Math.max(0,e[x]-t*3);return e.ws=0,e}let n=this.down.has("ShiftLeft")||this.down.has("ShiftRight"),r=this.isDown(kf),a=r||!n&&this.isDown($h),o=r||!n&&this.isDown(Yh),c=n?(this.isDown(Yh)?1:0)-(this.isDown($h)?1:0):0;this.wsKb+=Math.max(-t*2.5,Math.min(t*2.5,c-this.wsKb));let l=this.tilt.on?this.tilt.ws:0,h=this.zoneWs.l+this.zoneWs.r;e.ws=[this.pad.ws,this.wsKb,h,l].reduce((x,_)=>Math.abs(_)>Math.abs(x)?_:x,0);let u=this.isDown(Bf),d=(x,_,M=.8,b=2.4)=>_?Math.min(1,(x<.16?.16:x)+M*t):Math.max(0,x-b*t);this.kb=this.kb||{bL:0,bR:0,bar:0};let f=this.kb;f.bL=d(f.bL,a),f.bR=d(f.bR,o),f.bar=d(f.bar,u,1.1,2.5);let p=this.analog,v=this.pad,g=(x,_)=>Math.min(1,Math.max(0,x+(_-x)*(1-Math.exp(-t/.08)))),m=this.tilt.on?this.tilt:{bL:0,bR:0,bar:0};return e.bL=g(e.bL,Math.max(f.bL,p.bL,v.bL,m.bL)),e.bR=g(e.bR,Math.max(f.bR,p.bR,v.bR,m.bR)),e.bar=g(e.bar,Math.max(f.bar,p.bar,v.bar,m.bar)),f.aL=d(f.aL||0,this.isDown(wy),3,4),f.aR=d(f.aR||0,this.isDown(Ty),3,4),f.bB=d(f.bB||0,this.isDown(Ey),1.2,3),e.aL=g(e.aL,Math.max(Math.min(f.aL,.65),p.aL)),e.aR=g(e.aR,Math.max(Math.min(f.aR,.65),p.aR)),e.bB=g(e.bB,Math.max(f.bB,p.bB)),e}};var Hl=class{constructor(){this.enabled=!0,this.ctx=null,this.rate=0,this.lift=.12,this.sinkAlarm=-2.5,this.mode="off",this.nextBeep=0,this.paused=!1}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t;this.ctx=e,this.osc=e.createOscillator(),this.osc.type="square",this.filter=e.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=2400,this.gain=e.createGain(),this.gain.gain.value=0,this.osc.connect(this.filter).connect(this.gain).connect(e.destination),this.osc.start();let i=e.sampleRate*2,n=e.createBuffer(1,i,e.sampleRate),r=n.getChannelData(0),a=0;for(let o=0;o<i;o++)a=.97*a+.03*(Math.random()*2-1),r[o]=a*6;this.noise=e.createBufferSource(),this.noise.buffer=n,this.noise.loop=!0,this.windF=e.createBiquadFilter(),this.windF.type="bandpass",this.windF.frequency.value=500,this.windF.Q.value=.6,this.windG=e.createGain(),this.windG.gain.value=0,this.noise.connect(this.windF).connect(this.windG).connect(e.destination),this.noise.start(),this.aOsc=e.createOscillator(),this.aOsc.type="triangle",this.aG=e.createGain(),this.aG.gain.value=0,this.aOsc.connect(this.aG).connect(e.destination),this.aOsc.start(),this.alarm="none",this.nextAlarm=0,this.timer=setInterval(()=>this.tick(),25)}setFlight(t,e,i){if(!this.ctx)return;let n=this.ctx.currentTime,r=this.enabled&&!this.paused&&this.windOn!==!1,a=Math.max(0,(t-4)/Math.max(4,e));this.windG.gain.setTargetAtTime(r?Math.min(.11,.045*a*a):0,n,.15),this.windF.frequency.setTargetAtTime(300+55*t,n,.2);let o=i==="stallo"||i==="paracadutale"||i==="prestallo"||i==="vite"?"stall":i==="spirale"?"spiral":"none";o!==this.alarm&&(this.alarm=o,this.nextAlarm=n,o==="none"&&(this.aG.gain.cancelScheduledValues(n),this.aG.gain.setTargetAtTime(0,n,.02)))}flap(){if(!this.ctx||!this.enabled)return;let t=this.ctx,e=t.currentTime,i=t.createBufferSource();i.buffer=this.noise.buffer;let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=900;let r=t.createGain();r.gain.setValueAtTime(0,e);for(let a=0;a<4;a++)r.gain.linearRampToValueAtTime(.25,e+a*.09+.02),r.gain.linearRampToValueAtTime(.03,e+a*.09+.08);r.gain.linearRampToValueAtTime(0,e+.45),i.connect(n).connect(r).connect(t.destination),i.start(e,Math.random()),i.stop(e+.5)}tickAlarm(t){if(this.alarm==="none"||!this.enabled||this.paused)return;let e=this.aG.gain,i=this.aOsc.frequency;for(;this.nextAlarm<t+.15;){let n=this.nextAlarm;this.alarm==="stall"?(i.setValueAtTime(330,n),e.setValueAtTime(.06,n),e.setValueAtTime(0,n+.14),i.setValueAtTime(262,n+.2),e.setValueAtTime(.06,n+.2),e.setValueAtTime(0,n+.34),this.nextAlarm+=.75):([880,660,494].forEach((r,a)=>{i.setValueAtTime(r,n+a*.16),e.setValueAtTime(.06,n+a*.16),e.setValueAtTime(0,n+a*.16+.12)}),this.nextAlarm+=1)}}setRate(t){this.rate=t}setEnabled(t){this.enabled=t,t||this.silence()}setPaused(t){this.paused=t,t&&this.silence()}silence(){if(!this.ctx)return;let t=this.ctx.currentTime;this.gain.gain.cancelScheduledValues(t),this.gain.gain.setTargetAtTime(0,t,.01),this.windG&&(this.windG.gain.setTargetAtTime(0,t,.05),this.aG.gain.cancelScheduledValues(t),this.aG.gain.setTargetAtTime(0,t,.02),this.alarm="none"),this.mode="off"}tick(){if(!this.ctx||!this.enabled||this.paused)return;let t=this.ctx.currentTime;this.tickAlarm(t);let e=this.rate,i=this.gain.gain,n=this.osc.frequency;if(e>this.lift){this.mode!=="lift"&&(i.cancelScheduledValues(t),i.setValueAtTime(0,t),this.nextBeep=t+.02,this.mode="lift");let r=Math.min(1750,640+175*e),a=Math.max(.1,Math.min(.42,.44-.065*e));for(;this.nextBeep<t+.12;){let o=this.nextBeep;n.setValueAtTime(r,o),i.setValueAtTime(.11,o),i.setValueAtTime(0,o+a*.52),this.nextBeep+=a}}else e<this.sinkAlarm?(this.mode!=="sink"&&(i.cancelScheduledValues(t),this.mode="sink"),n.setTargetAtTime(Math.max(180,430+38*(e-this.sinkAlarm)),t,.05),i.setTargetAtTime(.07,t,.03)):this.mode!=="off"&&this.silence()}};var Gf=[132,70],hs=(s,t,e)=>s+(t-s)*e,us=s=>Math.min(1,Math.max(0,s||0)),ir="#eaf4f6",nr="#34d1bf",Gl="#ff8f6b",Zh="#ff6b62",Kh="#5ae38a",sr=[[30,14],[33,46],[31,70],[33,94],[27,120]];function Vl(s,t){let e=us(t)*(sr.length-1),i=Math.min(sr.length-2,Math.floor(e)),n=e-i;return[66+s*hs(sr[i][0],sr[i+1][0],n),hs(sr[i][1],sr[i+1][1],n)]}var Cy=[[.25,"spalle"],[.5,"petto"],[.75,"fianchi"]];function Vf(s){let t=Math.max(-1,Math.min(1,s.ws||0)),e=!!s.ears,i=n=>{let r=n<0?s.bL:s.bR,a=n<0?s.aL:s.aR,o=Vl(n,r),c="freno";if((s.bB||0)>.08){let l=us(s.bB);return{p:[66+n*hs(30,35,l),hs(24,84,l)],grip:"B",b:r}}if((a||0)>.08){let l=us(a);return{p:[66+n*hs(31,34,l),hs(12,52,l)],grip:"A",b:r}}return e&&r<.35&&(c="orecchie",o[0]=66+n*46,o[1]=Math.max(o[1],34)),{p:o,grip:c,b:r}};return{ws:t,ears:e,L:i(-1),R:i(1),bar:us(s.bar)}}function Ly(s,t,e,i=25,n=27){let r=t[0]-s[0],a=t[1]-s[1],o=Math.min(i+n-.5,Math.max(4,Math.hypot(r,a))),c=(i*i-n*n+o*o)/(2*o),l=Math.sqrt(Math.max(0,i*i-c*c)),h=r/o,u=a/o,d=s[0]+h*c,f=s[1]+u*c,p=[d-u*l,f+h*l],v=[d+u*l,f-h*l],g=m=>(m[0]-66)*e+.8*m[1];return g(p)>g(v)?p:v}function Wf(s,t,e){let i=Math.min(2,window.devicePixelRatio||1),n=s.clientWidth||t,r=s.clientHeight||e;(s.width!==Math.round(n*i)||s.height!==Math.round(r*i))&&(s.width=Math.round(n*i),s.height=Math.round(r*i));let a=s.getContext("2d"),o=Math.min(n/t,r/e);return a.setTransform(i*o,0,0,i*o,i*(n-t*o)/2,i*(r-e*o)/2),a.clearRect(-50,-50,t+100,e+100),a}var Wl=class{constructor(t,e){this.c=t,this.pc=e,this.stall=.85,this.ghost=null,this.locked=!1,this.key=""}setStall(t){this.stall=t,this.key=""}setGhost(t){this.ghost=t}draw(t){let e=this.ghost,i=[t.bL,t.bR,t.bar,t.ws,t.aL,t.aR,t.bB,t.ears?1:0,this.locked?1:0].map(n=>Math.round((n||0)*200)).join(",")+(e?"|"+[e.bL,e.bR,e.bar,e.ws,e.aL,e.aR,e.bB,e.ears?1:0].map(n=>Math.round((n||0)*200)).join(","):"");i!==this.key&&(this.key=i,this.drawBody(t,e),this.drawPedal(t,e))}drawBody(t,e){let i=Wf(this.c,132,150),n=Vf(t);for(let r of[-1,1]){i.lineWidth=1.2,i.strokeStyle="rgba(234,244,246,0.28)",i.beginPath();for(let a=0;a<=1.001;a+=.05){let[o,c]=Vl(r,a),l=o+r*13;a?i.lineTo(l,c):i.moveTo(l,c)}i.stroke();for(let[a]of Cy){let[o,c]=Vl(r,a);i.beginPath(),i.moveTo(o+r*10,c),i.lineTo(o+r*16,c),i.stroke()}i.strokeStyle=Zh,i.lineWidth=3,i.beginPath();for(let a=this.stall;a<=1.001;a+=.02){let[o,c]=Vl(r,a),l=o+r*13;a===this.stall?i.moveTo(l,c):i.lineTo(l,c)}i.stroke()}e&&this.figure(i,Vf(e),!0,t),this.figure(i,n,!1),i.font="800 11px system-ui",i.textBaseline="top";for(let[r,a]of[[-1,n.L],[1,n.R]])a.b<.03||a.grip!=="freno"||(i.textAlign=r<0?"left":"right",i.fillStyle=a.b>=this.stall?Zh:a.b>this.stall-.12?Gl:ir,i.fillText(Math.round(a.b*100)+"%",r<0?10:122,5))}figure(t,e,i,n){t.save(),t.lineCap="round",t.lineJoin="round",i&&(t.globalAlpha=.8,t.setLineDash([4,3]));let r=e.ws*.15,a=[66+e.ws*4,112],o=f=>{let p=f[0]-a[0],v=f[1]-a[1],g=Math.cos(r),m=Math.sin(r);return[a[0]+p*g-v*m,a[1]+p*m+v*g]},c=o([48+e.ws*4,56]),l=o([84+e.ws*4,56]),h=o([66+e.ws*4,36]),u=[40+e.ws*3,60],d=[92+e.ws*3,60];if(!i){t.strokeStyle="rgba(234,244,246,0.55)",t.lineWidth=2;let f=e.L.grip==="A"||e.L.grip==="B"?e.L.p:[36,6],p=e.R.grip==="A"||e.R.grip==="B"?e.R.p:[96,6];t.beginPath(),t.moveTo(u[0],u[1]),t.lineTo(f[0],f[1]),t.lineTo(34,-4),t.stroke(),t.beginPath(),t.moveTo(d[0],d[1]),t.lineTo(p[0],p[1]),t.lineTo(98,-4),t.stroke(),e.ears&&(t.strokeStyle=Gl,t.lineWidth=1.6,t.beginPath(),t.moveTo(e.L.p[0],e.L.p[1]),t.lineTo(8,-4),t.stroke(),t.beginPath(),t.moveTo(e.R.p[0],e.R.p[1]),t.lineTo(124,-4),t.stroke()),t.strokeStyle="rgba(255,255,255,0.75)",t.lineWidth=1;for(let[M,b]of[[34,e.L],[98,e.R]])t.beginPath(),t.moveTo(M,8),t.lineTo(b.p[0],b.p[1]-3),t.stroke();let v=t.createLinearGradient(a[0]-30,0,a[0]+30,0);v.addColorStop(0,"#16222b"),v.addColorStop(.5,"#2a3b47"),v.addColorStop(1,"#16222b"),t.fillStyle=v,t.strokeStyle="rgba(234,244,246,0.45)",t.lineWidth=1.2;let g=M=>M+e.ws*4;t.beginPath(),t.moveTo(...o([g(45),64])),t.bezierCurveTo(...o([g(46),52]),...o([g(86),52]),...o([g(87),64])),t.bezierCurveTo(...o([g(95),82]),...o([g(97),104]),...o([g(90),116])),t.bezierCurveTo(...o([g(80),124]),...o([g(52),124]),...o([g(42),116])),t.bezierCurveTo(...o([g(35),104]),...o([g(37),82]),...o([g(45),64])),t.closePath(),t.fill(),t.stroke();let m=t.createLinearGradient(0,70,0,112);m.addColorStop(0,"rgba(52,209,191,0.85)"),m.addColorStop(1,"rgba(52,209,191,0.35)"),t.fillStyle=m,t.beginPath(),t.moveTo(...o([g(57),70])),t.lineTo(...o([g(75),70])),t.quadraticCurveTo(...o([g(80),92]),...o([g(76),112])),t.lineTo(...o([g(56),112])),t.quadraticCurveTo(...o([g(52),92]),...o([g(57),70])),t.closePath(),t.fill(),t.strokeStyle="rgba(234,244,246,0.4)",t.lineWidth=2,t.beginPath(),t.moveTo(...o([g(50),60])),t.lineTo(u[0],u[1]),t.stroke(),t.beginPath(),t.moveTo(...o([g(82),60])),t.lineTo(d[0],d[1]),t.stroke(),t.fillStyle="#c9d3d8";for(let M of[u,d])t.beginPath(),t.arc(M[0],M[1],2.6,0,Math.PI*2),t.fill();t.strokeStyle="#22313b",t.lineWidth=8;let x=6+e.bar*4;t.beginPath(),t.moveTo(a[0]-13,118),t.lineTo(a[0]-x-10,150),t.stroke(),t.beginPath(),t.moveTo(a[0]+13,118),t.lineTo(a[0]+x+10,150),t.stroke();let _=t.createRadialGradient(h[0]-3,h[1]-4,2,h[0],h[1],12);_.addColorStop(0,"#9ff3e8"),_.addColorStop(1,"#1fa595"),t.fillStyle=_,t.beginPath(),t.arc(h[0],h[1],11,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(3,32,28,0.5)",t.lineWidth=1.2,t.beginPath(),t.arc(h[0],h[1]+1,8.5,Math.PI*.15,Math.PI*.85),t.stroke()}for(let[f,p,v]of[[-1,c,e.L],[1,l,e.R]]){let g=Ly(p,v.p,f),m=ir;if(v.grip==="freno"&&v.b>=this.stall?m=Zh:(v.grip==="freno"&&v.b>this.stall-.12||v.grip!=="freno")&&(m=Gl),i){let _=f<0?n.bL:n.bR,M=v.grip==="freno"?Math.abs((_||0)-v.b)<.12:!0;m=M?Kh:nr,t.strokeStyle=m,t.lineWidth=2,t.beginPath(),t.moveTo(...p),t.lineTo(...g),t.lineTo(...v.p),t.stroke(),t.beginPath(),t.arc(v.p[0],v.p[1],7.5,0,Math.PI*2),t.stroke(),M&&(t.fillStyle="rgba(90,227,138,0.35)",t.fill());continue}t.strokeStyle="#2f4250",t.lineWidth=8,t.beginPath(),t.moveTo(...p),t.lineTo(...g),t.lineTo(...v.p),t.stroke(),t.strokeStyle="rgba(234,244,246,0.35)",t.lineWidth=1,t.beginPath(),t.moveTo(...p),t.lineTo(...g),t.lineTo(...v.p),t.stroke(),v.grip!=="A"&&v.grip!=="B"&&(t.fillStyle="#ff8f6b",t.beginPath(),t.roundRect?t.roundRect(v.p[0]-8.5,v.p[1]+1,17,4.5,2.2):t.rect(v.p[0]-8.5,v.p[1]+1,17,4.5),t.fill());let x=t.createRadialGradient(v.p[0]-2,v.p[1]-3,1,v.p[0],v.p[1],8);x.addColorStop(0,"#ffffff"),x.addColorStop(1,m===ir?"#9fb0b8":m),t.fillStyle=m===ir?x:m,t.beginPath(),t.ellipse(v.p[0],v.p[1],6.5,7,0,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(11,24,32,0.45)",t.lineWidth=.9,t.beginPath(),t.arc(v.p[0],v.p[1]-1,4.2,Math.PI*1.15,Math.PI*1.85),t.stroke(),t.fillStyle="rgba(11,24,32,0.25)",t.beginPath(),t.ellipse(v.p[0]-f*4.6,v.p[1]+1.5,2,3,0,0,Math.PI*2),t.fill(),t.fillStyle="#0b1820",t.font="800 7px system-ui",t.textAlign="center",t.textBaseline="middle",(v.grip==="A"||v.grip==="B")&&t.fillText(v.grip,v.p[0],v.p[1]+.5)}t.restore()}drawPedal(t,e){let i=Wf(this.pc,Gf[0],Gf[1]),n=us(t.bar),r=12,a=102,o=44,c=7,l=d=>hs(o,c,d);i.fillStyle="rgba(234,244,246,0.08)",i.fillRect(r,c,a-r,o-c),i.fillStyle="rgba(52,209,191,0.28)",i.fillRect(r,l(n),a-r,o-l(n)),i.strokeStyle="rgba(234,244,246,0.3)",i.lineWidth=1,i.setLineDash([3,3]),i.beginPath(),i.moveTo(r,l(.5)),i.lineTo(a,l(.5)),i.stroke(),i.setLineDash([]),i.font="700 8.5px system-ui",i.fillStyle="rgba(234,244,246,0.55)",i.textAlign="left",i.textBaseline="middle",i.fillText("1\xB0",a+4,l(.5)),i.fillText("2\xB0",a+4,l(1)+3);let h=(d,f,p,v)=>{let g=l(d);return i.strokeStyle=f,i.lineWidth=1,i.setLineDash(v?[3,3]:[]),i.beginPath(),i.moveTo(r+6,g),i.lineTo(r+2,0),i.moveTo(a-6,g),i.lineTo(a-2,0),i.stroke(),i.lineWidth=p,i.beginPath(),i.moveTo(r+6,g),i.lineTo(a-6,g),i.stroke(),i.setLineDash([]),g};if(e){let d=Math.abs(n-us(e.bar))<.15,f=h(us(e.bar),d?Kh:nr,2,!0);i.strokeStyle=d?Kh:nr,i.setLineDash([3,2]),i.lineWidth=1.5;for(let p of[42,72])i.beginPath(),i.ellipse(p,f+5.5,9,4.5,0,0,Math.PI*2),i.stroke();i.setLineDash([])}let u=h(n,n>.02?ir:"rgba(234,244,246,0.6)",4,!1);i.fillStyle=n>.02?nr:"#2f4250",i.strokeStyle="rgba(234,244,246,0.5)",i.lineWidth=1;for(let d of[42,72])i.beginPath(),i.ellipse(d,u+5.5,9,4.5,0,0,Math.PI*2),i.fill(),i.stroke();i.font="800 11px system-ui",i.textAlign="left",i.fillStyle=n>.02?ir:"rgba(234,244,246,0.55)",i.fillText(n>.02?"acc. "+Math.round(n*100)+"%"+(this.locked?" fermo":""):this.locked?"acc. fermo":"acceleratore",r,62),this.drawLock(i)}drawLock(t){t.strokeStyle=this.locked?nr:"rgba(234,244,246,0.5)",t.fillStyle=this.locked?nr:"rgba(234,244,246,0.12)",t.lineWidth=1.6,t.beginPath(),t.arc(121,54,3.6,Math.PI,this.locked?0:-.5),t.stroke(),t.fillRect(116,56,10,8)}};var pi=s=>document.getElementById(s),Xl=class{constructor(){this.el=pi("hud"),this.alt=pi("h-alt"),this.agl=pi("h-agl"),this.vario=pi("h-vario"),this.vbar=pi("h-vbar"),this.time=pi("h-time"),this.sun=pi("h-sun"),this.cam=pi("h-cam"),this.ctrls=pi("ctrls"),this.pilot=new Wl(pi("body"),pi("pedal")),this.speedEl=pi("h-speed"),this.toastEl=pi("toast"),this.toastTimer=0,this.hintTimer=0}show(t){this.el.classList.toggle("hidden",!t),this.ctrls.classList.toggle("hidden",!t)}controls(t,e){this.pilot.draw({bL:t.bL,bR:t.bR,bar:t.bar,ws:t.ws,aL:t.aL,aR:t.aR,bB:t.bB,ears:e})}setStall(t){this.pilot.setStall(t)}setGhost(t){this.pilot.setGhost(t)}hint(t,e=6e3){let i=pi("zhint");i.textContent=t,i.classList.add("show"),clearTimeout(this.hintTimer),this.hintTimer=setTimeout(()=>i.classList.remove("show"),e)}hideHint(){clearTimeout(this.hintTimer),pi("zhint").classList.remove("show")}setSpeed(t){this.speedEl.textContent="\xD7"+t,this.speedEl.classList.toggle("fast",t>1)}update(t,e,i,n,r){this.alt.textContent=Pe(t.z,0),this.agl.textContent=Pe(Math.max(0,t.agl??0),0);let a=t.vario;this.vario.textContent=Ml(a,1);let o=lt(Math.abs(a)/5,0,1)*50;this.vbar.style.height=o+"%",this.vbar.style.bottom=a>=0?"50%":50-o+"%",this.vbar.classList.toggle("neg",a<0),this.time.textContent=Xi(i),this.sun.textContent=n,this.cam.textContent=r}toast(t,e="info",i=2600){this.toastEl.textContent=t,this.toastEl.className="toast show "+e,clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toastEl.className="toast"},i)}};var Ii=s=>document.getElementById(s),Jh="#121611",Py=45,ql=class{constructor(){this.ta=Ii("ck-ta"),this.hist=[],this.trk=[],this.gainStart=null,this.trkT=-1}show(){}reset(){this.hist=[],this.trk=[],this.gainStart=null,this.trkT=-1}update(t,e,i,n,r,a){for(this.hist.push([a,t.z]);this.hist.length&&a-this.hist[0][0]>20;)this.hist.shift();let o=this.hist[0],c=this.hist.length>5?(t.z-o[1])/Math.max(1,a-o[0]):0;Math.abs(c)>15&&(this.hist=[[a,t.z]],c=0),c>.25&&this.gainStart===null&&(this.gainStart=t.z),c<-.4&&(this.gainStart=null);let l=this.gainStart===null?0:t.z-this.gainStart;Ii("ck-avg").textContent="media "+Ml(c,1),Ii("ck-gain").textContent=l>5?"guadagno +"+Pe(l,0)+" m":"",a<this.trkT&&(this.trk=[]);let h=this.trk[this.trk.length-1];if(h&&Math.hypot(t.x-h.x,t.y-h.y)>200+60*Math.max(0,a-h.t)&&(this.trk=[]),a-this.trkT>=.5)for(this.trkT=a,this.trk.push({x:t.x,y:t.y,w:t.vario,t:a});this.trk.length&&a-this.trk[0].t>Py;)this.trk.shift();let u=Math.hypot(t.vx,t.vy)*3.6;Ii("ck-gs").textContent=Pe(u,0);let d=t.vz<-.05?u/3.6/-t.vz:1/0;Ii("ck-eff").textContent=Number.isFinite(d)&&d<99?d.toFixed(1):"\u221E";let f=Ii("ck-need"),p=Number.isFinite(r.need)&&r.need<99?r.need:null;f.textContent=p===null?"":"serve "+p.toFixed(1),f.className=p!==null&&p>Math.max(4,(Number.isFinite(d)?d:9)*.85)?"warn":"";let v=n.cu?n.lcl:n.zi;Ii("ck-basek").textContent=n.cu?"base":"plafond",Ii("ck-base").textContent=v>150?Pe(v,0):"\u2013",Ii("ck-dbase").textContent=v>150?t.z>v?"+"+Pe(t.z-v,0):"\u2212"+Pe(v-t.z,0):"";let g=Math.hypot(e.u,e.v)*3.6,m=(Math.atan2(-e.u,-e.v)*180/Math.PI+360)%360,x=Math.hypot(i.u,i.v)*3.6,_=(Math.atan2(-i.u,-i.v)*180/Math.PI+360)%360;Ii("ck-wind").textContent=(g<1?"vento calmo":`vento ${Pe(g,0)} da ${Wi(m)}`)+` \xB7 campo ${x<1?"calmo":Pe(x,0)+" "+Wi(_)}`,Ii("ck-lz").textContent="atterr. "+(r.d>=1e3?(r.d/1e3).toFixed(1)+" km":Pe(r.d,0)+" m");let M=t.air.turb||0;this.turbAvg=(this.turbAvg||0)+(M-(this.turbAvg||0))*.12;let b=this.turbAvg,T=b<.35?0:b<.8?1:b<1.5?2:3,y=t.air.wakeKind===2?"scia di edifici":t.air.wakeKind===1?"scia di alberi":t.air.wakeKind===3?"scia del paese":(t.air.rotor||0)>.5?"rotore":"";Ii("ck-turb").textContent=(T?["","aria mossa","turbolenza","turbolenza forte"][T]:"aria liscia")+(y&&T?" \xB7 "+y:"");let S=t.psi;this.drawTA(t,S,e,g,r)}drawTA(t,e,i,n,r){let a=this.ta,o=Math.min(2,window.devicePixelRatio||1),c=a.clientWidth||118;a.width!==Math.round(c*o)&&(a.width=Math.round(c*o),a.height=Math.round(c*o));let l=a.getContext("2d");l.setTransform(o,0,0,o,0,0),l.clearRect(0,0,c,c);let h=c/2-2,u=c/2,d=c/2;l.strokeStyle=Jh,l.fillStyle=Jh,l.lineWidth=1.5,l.beginPath(),l.arc(u,d,h,0,Math.PI*2),l.stroke(),l.lineWidth=1,l.setLineDash([2,3]),l.beginPath(),l.arc(u,d,h*.5,0,Math.PI*2),l.stroke(),l.setLineDash([]);let f=Math.cos(e),p=Math.sin(e),v=(S,C,A)=>[u+(S*f-C*p)*A,d-(S*p+C*f)*A],g=120;for(let S of this.trk)g=Math.max(g,Math.hypot(S.x-t.x,S.y-t.y));let m=(h-6)/Math.min(g,900);for(let S of this.trk){let[C,A]=v(S.x-t.x,S.y-t.y,m);Math.hypot(C-u,A-d)>h-3||(S.w>.2?(l.beginPath(),l.arc(C,A,Math.min(5,1.6+S.w*.9),0,Math.PI*2),l.fill()):l.fillRect(C-.7,A-.7,1.4,1.4))}l.beginPath(),l.moveTo(u,d-7),l.lineTo(u+5,d+5),l.lineTo(u,d+2),l.lineTo(u-5,d+5),l.closePath(),l.fill();let x=-e;l.font="800 10px system-ui",l.textAlign="center",l.textBaseline="middle";let _=u+Math.sin(x)*(h-7),M=d-Math.cos(x)*(h-7);l.fillStyle="#d5dacd",l.beginPath(),l.arc(_,M,6,0,Math.PI*2),l.fill(),l.fillStyle=Jh,l.fillText("N",_,M+.5);let b=r.bearing*Math.PI/180-e,T=u+Math.sin(b)*h,y=d-Math.cos(b)*h;if(l.save(),l.translate(T,y),l.rotate(b),l.beginPath(),l.moveTo(0,-1),l.lineTo(6,9),l.lineTo(-6,9),l.closePath(),l.fill(),l.restore(),n>=1){let S=Math.atan2(i.u,i.v)-e,C=Math.min(h*.42,6+n*.7),A=Math.sin(S),P=-Math.cos(S),D=u+A*h*.55,k=d+P*h*.55;l.lineWidth=2,l.beginPath(),l.moveTo(D-A*C,k-P*C),l.lineTo(D+A*C*.4,k+P*C*.4),l.stroke(),l.beginPath(),l.moveTo(D+A*(C*.4+6),k+P*(C*.4+6)),l.lineTo(D+A*C*.4-P*4,k+P*C*.4+A*4),l.lineTo(D+A*C*.4+P*4,k+P*C*.4-A*4),l.closePath(),l.fill()}l.font="700 8.5px system-ui",l.textAlign="right",l.textBaseline="alphabetic",l.fillText(Math.round(Math.min(g,900)*.5/10)*10+" m",c-1,c-1)}};var $l=class{constructor(t,e,i,n){this.img=t,this.hf=e.near,this.sites=i,this.features=n,this.mini=document.getElementById("minimap"),this.fullWrap=document.getElementById("map-full"),this.full=document.getElementById("map-canvas"),this.fullOn=!1,this.miniOn=!0,this.miniRadius=3200;let r=a=>this.hf.inside(a.x,a.y,200);this.places=(n.places||[]).filter(r),this.peaks=(n.peaks||[]).filter(a=>r(a)&&a.ele&&a.ele>500).sort((a,o)=>o.ele-a.ele).slice(0,14)}toggleFull(t=!this.fullOn){return this.fullOn=t,this.fullWrap.classList.toggle("hidden",!t),t}toggleMini(t=!this.miniOn){this.miniOn=t,this.mini.classList.toggle("hidden",!t)}imgXY(t,e){let i=this.hf,n=this.img.width,r=this.img.height;return[(t-i.x0)/(i.x1-i.x0)*n,(i.y1-e)/(i.y1-i.y0)*r]}drawClouds(t,e,i,n){if(i)for(let r of i){if(r.a<.08)continue;let[a,o]=e(r.x,r.y);t.fillStyle=`rgba(255,255,255,${.22*r.a})`,t.beginPath(),t.arc(a,o,Math.max(2,r.R*n),0,Math.PI*2),t.fill()}}drawOverlays(t,e,i,n,r={}){t.lineWidth=Math.max(1,1.4*n);for(let a of this.features.lines||[])t.strokeStyle=a.kind==="hv"?"rgba(255,70,60,0.9)":"rgba(255,140,60,0.8)",t.setLineDash(a.kind==="hv"?[]:[4,3]),t.beginPath(),a.pts.forEach((o,c)=>{let[l,h]=e(o[0],o[1]);c?t.lineTo(l,h):t.moveTo(l,h)}),t.stroke();t.setLineDash([]);for(let a of this.sites.landings)a.polygon&&(t.fillStyle="rgba(80,255,140,0.35)",t.strokeStyle="rgba(80,255,140,0.95)",t.lineWidth=1.5,t.beginPath(),a.polygon.forEach((o,c)=>{let[l,h]=e(o[0],o[1]);c?t.lineTo(l,h):t.moveTo(l,h)}),t.closePath(),t.fill(),t.stroke());if(this.zone){let a=this.zone,[o,c]=e(a.x,a.y),[l]=e(a.x+a.r,a.y);t.strokeStyle="rgba(120,230,255,0.95)",t.fillStyle="rgba(120,230,255,0.15)",t.lineWidth=1.6,t.setLineDash([5,4]),t.beginPath(),t.arc(o,c,Math.max(4,Math.abs(l-o)),0,Math.PI*2),t.fill(),t.stroke(),t.setLineDash([]),r.labels&&this.label(t,o+8,c,"zona manovre","#9fe8ff")}for(let a of this.sites.takeoffs){let[o,c]=e(a.x,a.y);t.fillStyle="#ffd25a",t.strokeStyle="#000",t.lineWidth=1,t.beginPath(),t.moveTo(o,c-7),t.lineTo(o+6,c+5),t.lineTo(o-6,c+5),t.closePath(),t.fill(),t.stroke(),r.labels&&this.label(t,o+8,c+4,a.name+" "+Math.round(a.h)+" m","#ffd25a")}if(i&&i.track&&i.track.length>1){t.lineWidth=2.2;for(let h=1;h<i.track.length;h++){let u=i.track[h-1],d=i.track[h],f=d.vz;t.strokeStyle=f>.2?"rgba(90,255,120,0.95)":f<-2?"rgba(255,90,90,0.9)":"rgba(255,255,255,0.85)";let[p,v]=e(u.x,u.y),[g,m]=e(d.x,d.y);t.beginPath(),t.moveTo(p,v),t.lineTo(g,m),t.stroke()}let[a,o]=e(i.track[i.track.length-1].x,i.track[i.track.length-1].y),[c,l]=e(i.x,i.y);t.strokeStyle="rgba(255,255,255,0.85)",t.beginPath(),t.moveTo(a,o),t.lineTo(c,l),t.stroke()}if(i&&i.state!=="idle"){let[a,o]=e(i.x,i.y);t.save(),t.translate(a,o),t.rotate(i.psi),t.fillStyle="#fff",t.strokeStyle="#000",t.lineWidth=1.5,t.beginPath(),t.moveTo(0,-10),t.lineTo(7,8),t.lineTo(0,4),t.lineTo(-7,8),t.closePath(),t.fill(),t.stroke(),t.restore()}}label(t,e,i,n,r="#fff"){t.font="600 12px system-ui, sans-serif",t.lineWidth=3,t.strokeStyle="rgba(0,0,0,0.75)",t.strokeText(n,e,i),t.fillStyle=r,t.fillText(n,e,i)}windArrow(t,e,i,n){if(!n||n.kmh<.5){this.label(t,e-16,i+4,"calma","#cfe");return}let r=(n.from+180)*Math.PI/180;t.save(),t.translate(e,i),t.rotate(r),t.strokeStyle="#cfe",t.fillStyle="#cfe",t.lineWidth=2.5,t.beginPath(),t.moveTo(0,12),t.lineTo(0,-10),t.stroke(),t.beginPath(),t.moveTo(0,-14),t.lineTo(5,-6),t.lineTo(-5,-6),t.closePath(),t.fill(),t.restore(),this.label(t,e+12,i+4,Math.round(n.kmh)+" km/h","#cfe")}drawMini(t,e,i){if(!this.miniOn||!this.img)return;let n=this.mini,r=window.devicePixelRatio||1,a=n.clientWidth,o=n.clientHeight;n.width!==a*r&&(n.width=a*r,n.height=o*r);let c=n.getContext("2d");c.setTransform(r,0,0,r,0,0),c.clearRect(0,0,a,o);let l=this.miniRadius,h=t.x,u=t.y,d=a/(2*l),f=(x,_)=>[a/2+(x-h)*d,o/2-(_-u)*d],[p,v]=this.imgXY(h-l,u+l),[g,m]=this.imgXY(h+l,u-l);c.fillStyle="#123",c.fillRect(0,0,a,o),c.drawImage(this.img,p,v,g-p,m-v,0,0,a,o),this.drawClouds(c,f,i,d),this.drawOverlays(c,f,t,1),c.fillStyle="rgba(8,19,28,0.75)",c.beginPath(),c.arc(a/2,11,8,0,Math.PI*2),c.fill(),c.fillStyle="#fff",c.font="800 10px system-ui",c.textAlign="center",c.textBaseline="middle",c.fillText("N",a/2,11.5),c.textAlign="start",c.textBaseline="alphabetic"}drawFull(t,e,i){if(!this.fullOn||!this.img)return;let n=this.full,r=window.devicePixelRatio||1,a=n.clientWidth,o=n.clientHeight;(n.width!==Math.round(a*r)||n.height!==Math.round(o*r))&&(n.width=Math.round(a*r),n.height=Math.round(o*r));let c=n.getContext("2d");c.setTransform(r,0,0,r,0,0),c.fillStyle="#0b1622",c.fillRect(0,0,a,o);let l=this.img.width,h=this.img.height,u=Math.min(a/l,o/h),d=(a-l*u)/2,f=(o-h*u)/2;c.drawImage(this.img,d,f,l*u,h*u);let p=(x,_)=>{let[M,b]=this.imgXY(x,_);return[d+M*u,f+b*u]};c.save(),c.beginPath(),c.rect(d,f,l*u,h*u),c.clip();for(let x of this.places){let[_,M]=p(x.x,x.y);c.fillStyle="#fff",c.beginPath(),c.arc(_,M,2.5,0,6.3),c.fill(),this.label(c,_+5,M-4,x.name)}for(let x of this.peaks){let[_,M]=p(x.x,x.y);c.fillStyle="#ffe9b0",c.beginPath(),c.moveTo(_,M-4),c.lineTo(_+4,M+3),c.lineTo(_-4,M+3),c.fill(),this.label(c,_+6,M+4,x.name+" "+Math.round(x.ele),"#ffe9b0")}this.drawClouds(c,p,i,l*u/(this.hf.x1-this.hf.x0)),this.drawOverlays(c,p,t,1.3,{labels:!0}),c.restore();let[v]=p(0,0),[g]=p(2e3,0),m=g-v;c.fillStyle="rgba(0,0,0,0.55)",c.fillRect(16,o-40,m+20,26),c.strokeStyle="#fff",c.lineWidth=2,c.beginPath(),c.moveTo(26,o-22),c.lineTo(26+m,o-22),c.stroke(),this.label(c,26,o-27,"2 km"),this.windArrow(c,a-60,40,e),this.label(c,a-64,76,"N \u2191")}};var jh=5e3,Xf=160;function Iy(){let t=On(128,4,4,91),e=new Uint8Array(16384*4);for(let n=0;n<128;n++)for(let r=0;r<128;r++){let a=(r+.5)/128*2-1,o=(n+.5)/128*2-1,c=Math.sqrt(a*a+o*o),l=t[n*128+r],h=lt(1-c*(.85+.45*(1-l)),0,1);h=Math.pow(h,.8)*(.55+.6*l);let u=(n*128+r)*4;e[u]=e[u+1]=e[u+2]=255,e[u+3]=lt(h,0,1)*255}let i=new oi(e,128,128,Be);return i.minFilter=Ye,i.magFilter=ge,i.generateMipmaps=!0,i.needsUpdate=!0,i}function Dy(s){let t=s>>>0||1;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var Yl=class{constructor(t){let e=new Hi(1,1),i=new Yr;i.index=e.index,i.setAttribute("position",e.attributes.position),i.setAttribute("uv",e.attributes.uv),this.aCenter=new Cn(new Float32Array(jh*3),3),this.aInfo=new Cn(new Float32Array(jh*4),4),this.aCenter.setUsage(pl),this.aInfo.setUsage(pl),i.setAttribute("aCenter",this.aCenter),i.setAttribute("aInfo",this.aInfo),i.instanceCount=0,this.geo=i,this.uniforms={uTex:{value:Iy()},uSunDir:{value:new U(0,1,0)},uSunCol:{value:new zt(1,1,1)},uSunI:{value:5},uAmb:{value:new zt(.55,.62,.72)},uFogCol:{value:new zt(.7,.75,.8)},uFogD:{value:2e-5}};let n=new gi({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:`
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
        }`});this.mesh=new kt(i,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,t.add(this.mesh);let r=new Qi(1,14,8),a=new ji({colorWrite:!1,depthWrite:!1});this.proxy=new Cr(r,a,Xf),this.proxy.castShadow=!0,this.proxy.receiveShadow=!1,this.proxy.frustumCulled=!1,this.proxy.count=0,t.add(this.proxy),this.m4=new de,this.q=new mi,this.sc=new U,this.ps=new U,this.layouts=new Map,this.order=[],this.tmp=new U,this.frame=0}layout(t){let e=this.layouts.get(t.seed);if(e)return e;let i=Dy(t.seed),n=Math.round(22+26*i());e=[];for(let r=0;r<n;r++){let a=i()*Math.PI*2,o=Math.sqrt(i())*.95,c=Math.pow(Math.max(0,1-o*o),.65);e.push({x:Math.cos(a)*o,z:Math.sin(a)*o,y:i()*c,s:.32+.3*i(),base:o})}for(let r=0;r<10;r++){let a=r/10*Math.PI*2+i(),o=.25+.55*i();e.push({x:Math.cos(a)*o,z:Math.sin(a)*o,y:.02,s:.38+.2*i(),base:o})}return this.layouts.set(t.seed,e),e}update(t,e,i,n){let r=this.uniforms;r.uSunDir.value.copy(i.sunDir),r.uSunCol.value.copy(i.sun.color),r.uSunI.value=i.sun.intensity,r.uFogCol.value.copy(n.fog.color),r.uFogD.value=n.fog.density,r.uAmb.value.setRGB(.5,.58,.7).multiplyScalar(.4+n.environmentIntensity);let a=[],o=e.position;for(let u of t){if(u.a<=.01)continue;let d=this.layout(u),f=u.R,p=u.H,v=u.x,g=-u.y,m=lt(u.a,0,1)*(.55+.45*Math.min(1,u.g*2)),x=Math.max(.35,Math.min(1,u.g*2.2))*(u.a<.6?.6+.4*u.a:1),_=Math.ceil(d.length*x);for(let M=0;M<_&&a.length<jh;M++){let b=d[M],T=(b.s*f*.95+40)*(.6+.4*Math.min(1,u.g*1.5)),y=u.base+T*.32+b.y*Math.max(0,p-T*.4);a.push([v+b.x*f,y,g+b.z*f,T*1.9,(y-u.base)/Math.max(p,60),m*(.75+.25*b.base),u.base])}}for(let u of a)u[7]=(u[0]-o.x)**2+(u[1]-o.y)**2+(u[2]-o.z)**2;a.sort((u,d)=>d[7]-u[7]);let c=this.aCenter.array,l=this.aInfo.array;for(let u=0;u<a.length;u++){let d=a[u];c[u*3]=d[0],c[u*3+1]=d[1],c[u*3+2]=d[2],l[u*4]=d[3],l[u*4+1]=d[4],l[u*4+2]=d[5],l[u*4+3]=d[6]}this.geo.instanceCount=a.length,this.aCenter.needsUpdate=!0,this.aInfo.needsUpdate=!0;let h=0;for(let u of t){if(h>=Xf)break;if(u.a<.15)continue;let d=Math.max(.2,u.a);this.ps.set(u.x,u.base+u.H*.35,-u.y),this.sc.set(u.R*.82*d,Math.max(30,u.H*.45),u.R*.82*d),this.m4.compose(this.ps,this.q,this.sc),this.proxy.setMatrixAt(h++,this.m4)}this.proxy.count=h,this.proxy.instanceMatrix.needsUpdate=!0,this.layouts.size>600&&this.layouts.clear()}};var wi=s=>document.getElementById(s),qf=[["Temperature",[["tmax","T massima al suolo",0,40,.5,"\xB0C"],["amp","Escursione giorno-notte",2,16,.5,"\xB0C"],["td","Rugiada al suolo (Td)",-12,24,.5,"\xB0C"],["t1500","T a 1500 m",-12,26,.5,"\xB0C"],["lapse","Gradiente fino all'inversione",.4,1,.01,"\xB0C/100 m"],["lapseUp","Gradiente sopra l'inversione",.4,1,.01,"\xB0C/100 m"]]],["Inversione",[["invBase","Quota della base",300,5500,50,"m"],["invThick","Spessore",0,800,25,"m"],["invDT","Intensit\xE0",0,8,.5,"\xB0C"]]],["Vento",[["w0kmh","Al suolo",0,50,1,"km/h","w0dir"],["w1kmh","A 1000 m",0,60,1,"km/h","w1dir"],["w2kmh","A 2500 m",0,80,1,"km/h","w2dir"]]],["Cielo e mare",[["veilAm","Velature al mattino",0,1,.05,"%"],["veilPm","Velature al pomeriggio",0,1,.05,"%"],["tsea","T del mare",10,30,.5,"\xB0C"]]],["Evoluzione nella giornata",[["dTd","Umidit\xE0 (Td) per ora",-1,1,.05,"\xB0C/h"],["dT1500","T in quota per ora",-1,1,.05,"\xB0C/h"]]]];function Ny(s,t){return t==="%"?Math.round(s*100)+" %":t==="\xB0C/100 m"?s.toFixed(2)+" "+t:t==="\xB0C/h"?(s>0?"+":"")+s.toFixed(2)+" "+t:(Math.abs(s)<10&&s%1?s.toFixed(1):String(Math.round(s)))+" "+t}var Zl=class{constructor(t,e){this.day=t,this.ctx=e,this.el=wi("daypanel"),this.inputs={},this.minutesView=750,this.dirty=!1,this.build()}build(){let t=wi("dp-presets");t.innerHTML=Object.entries(Oh).map(([i,n])=>`<button class="chip" data-p="${i}">${n.label}</button>`).join(""),t.querySelectorAll("button").forEach(i=>i.onclick=()=>{let n=Oh[i.dataset.p].p;this.day.set({...js,tsea:this.day.p.tsea,...n}),this.sync(),this.changed()});let e=wi("dp-form");e.innerHTML=qf.map(([i,n])=>`<fieldset><legend>${i}</legend>${n.map(([r,a,o,c,l,h,u])=>`
      <label class="dp-row"><span>${a}</span>
        ${u?`<select data-dir="${u}">${[...Array(16).keys()].map(d=>`<option value="${d*22.5}">${Wi(d*22.5)}</option>`).join("")}</select>`:""}
        <input type="range" data-k="${r}" min="${o}" max="${c}" step="${l}">
        <b data-v="${r}"></b></label>`).join("")}</fieldset>`).join("")+'<fieldset><legend>Brezza di mare</legend><label class="dp-row"><span>Brezza attiva</span><input type="checkbox" id="dp-breeze"><b></b></label></fieldset>',e.querySelectorAll("input[type=range]").forEach(i=>{this.inputs[i.dataset.k]=i,i.oninput=()=>{this.day.set({[i.dataset.k]:Number(i.value)}),this.showVal(i.dataset.k),this.changed()}}),e.querySelectorAll("select[data-dir]").forEach(i=>{this.inputs[i.dataset.dir]=i,i.onchange=()=>{this.day.set({[i.dataset.dir]:Number(i.value)}),this.changed()}}),wi("dp-breeze").onchange=i=>{this.day.set({breeze:i.target.checked?1:0}),this.changed()},wi("dp-hour").oninput=i=>{this.minutesView=Number(i.target.value),this.draw()},wi("dp-close").onclick=()=>this.close(),wi("dp-reset").onclick=()=>{this.day.set({...js,tsea:Qs(this.ctx.doy())}),this.sync(),this.changed()},window.addEventListener("resize",()=>{this.isOpen()&&this.draw()})}units(t){for(let[,e]of qf)for(let i of e)if(i[0]===t)return i[5];return""}showVal(t){let e=this.el.querySelector(`[data-v="${t}"]`);e&&(e.textContent=Ny(this.day.p[t],this.units(t)))}sync(){for(let[t,e]of Object.entries(this.inputs))if(e.tagName==="SELECT"){let i=Math.round((this.day.p[t]%360+360)%360/22.5)*22.5%360;e.value=String(i)}else e.value=String(this.day.p[t]),this.showVal(t);wi("dp-breeze").checked=!!this.day.p.breeze}changed(){this.dirty=!0,this.draw(),this.ctx.onApply(!1)}isOpen(){return!this.el.classList.contains("hidden")}open(){this.minutesView=Math.round(this.ctx.minutes());let t=wi("dp-hour");t.value=String(lt(this.minutesView,480,1140)),this.dirty=!1,this.sync(),this.el.classList.remove("hidden"),requestAnimationFrame(()=>this.draw())}close(){this.el.classList.add("hidden"),this.ctx.onClose(this.dirty)}draw(){let t=this.minutesView,e=this.day.diag(t,this.ctx.sunElev(t)),i=this.day.breeze(t,this.ctx.doy()),n=i.k*i.max*3.6,r=Pl(e,this.day,n);wi("dp-hourlbl").textContent=Xi(t);let a=e.cu?`base cumuli <b>${Pe(e.lcl,0)} m</b> \xB7 spessore nube <b>${Pe(e.depth,0)} m</b>`:`plafond <b>${e.zi>150?Pe(e.zi,0)+" m":"\u2013"}</b> \xB7 cumuli non si formano (base teorica ${Pe(e.lcl,0)} m)`;wi("dp-sum").innerHTML=`<div class="dp-verdict">${r.verdict}: ${r.term}${r.climb>.3?` (~${r.climb.toFixed(1)} m/s nei nuclei)`:""}</div>
      <div>${e.sky}</div>
      <div>al suolo ${e.Ts.toFixed(1)} \xB0C, bolla ${e.T0.toFixed(1)} \xB0C, rugiada ${e.Td.toFixed(1)} \xB0C \xB7 ${a}</div>
      <div>vento a 1000 m ${Math.round(this.day.p.w1kmh)} km/h da ${Wi(this.day.p.w1dir)} \xB7 brezza al campo ${Math.round(n)} km/h</div>
      ${r.notes.length?`<div class="dp-notes">${r.notes.join(" \xB7 ")}</div>`:""}`,this.drawEmagram(e,t),this.drawDay()}drawEmagram(t,e){let i=wi("dp-emagram"),n=window.devicePixelRatio||1,r=i.clientWidth,a=i.clientHeight;i.width=r*n,i.height=a*n;let o=i.getContext("2d");o.setTransform(n,0,0,n,0,0),o.clearRect(0,0,r,a);let c=lt(Math.max(4e3,(t.cloudTop||0)+600),4e3,1e4),l=this.day,h=Math.ceil((t.T0+4)/5)*5,u=Math.floor((l.envT(c,e)-4)/5)*5,d={l:38,r:10,t:10,b:22},f=x=>d.l+(x-u)/(h-u)*(r-d.l-d.r),p=x=>a-d.b-x/c*(a-d.t-d.b);o.font="10px system-ui",o.lineWidth=1,o.strokeStyle="rgba(255,255,255,0.08)",o.fillStyle="rgba(255,255,255,0.5)";for(let x=u;x<=h;x+=5)o.beginPath(),o.moveTo(f(x),p(0)),o.lineTo(f(x),p(c)),o.stroke(),o.fillText(x+"\xB0",f(x)-7,a-7);let v=c>6e3?1e3:500;for(let x=0;x<=c;x+=v)o.beginPath(),o.moveTo(d.l,p(x)),o.lineTo(r-d.r,p(x)),o.stroke(),o.fillText(String(x),2,p(x)+3);o.strokeStyle="rgba(255,190,120,0.12)";for(let x=u;x<=h+40;x+=5)o.beginPath(),o.moveTo(f(x),p(0)),o.lineTo(f(x-Js*c/100),p(c)),o.stroke();o.setLineDash([2,4]),o.strokeStyle="rgba(255,210,90,0.45)",o.fillStyle="rgba(255,210,90,0.8)";for(let x of this.ctx.sites.takeoffs)o.beginPath(),o.moveTo(d.l,p(x.h)),o.lineTo(r-d.r,p(x.h)),o.stroke(),o.fillText(x.name,r-d.r-92,p(x.h)-3);o.setLineDash([]),l.p.invDT>0&&l.p.invThick>0&&(o.fillStyle="rgba(255,120,60,0.12)",o.fillRect(d.l,p(l.p.invBase+l.p.invThick),r-d.l-d.r,p(l.p.invBase)-p(l.p.invBase+l.p.invThick))),t.cu&&(o.fillStyle="rgba(255,255,255,0.16)",o.fillRect(d.l,p(t.cloudTop),r-d.l-d.r,p(t.lcl)-p(t.cloudTop))),o.strokeStyle="#ff6b5f",o.lineWidth=2.2,o.beginPath();for(let x=0;x<=c;x+=25){let _=f(l.envT(x,e)),M=p(x);x?o.lineTo(_,M):o.moveTo(_,M)}o.stroke(),o.strokeStyle="#6fb6ff",o.setLineDash([5,4]),o.lineWidth=1.6,o.beginPath(),o.moveTo(f(t.Td),p(0)),o.lineTo(f(t.Td-Uh*t.lcl/100),p(t.lcl)),o.stroke(),o.setLineDash([]),o.strokeStyle="#ffd25a",o.lineWidth=2,o.beginPath();let g=t.cu?t.cloudTop:t.zi;for(let x=0;x<=Math.min(c,g+1);x+=25){let _=f(t.Tp(x)),M=p(x);x?o.lineTo(_,M):o.moveTo(_,M)}o.stroke();let m=(x,_,M)=>{o.strokeStyle=M,o.fillStyle=M,o.lineWidth=1.4,o.beginPath(),o.moveTo(d.l,p(x)),o.lineTo(r-d.r,p(x)),o.stroke(),o.font="600 11px system-ui",o.fillText(_,d.l+4,p(x)-4),o.font="10px system-ui"};t.cu?(m(t.lcl,"base "+Math.round(t.lcl)+" m","#ffffff"),m(t.cloudTop,"cima "+Math.round(t.cloudTop)+" m","rgba(255,255,255,0.6)")):t.zi>150&&m(t.zi,"plafond "+Math.round(t.zi)+" m","#9fe7ff"),o.fillStyle="rgba(255,255,255,0.6)",o.fillText("\u2014 curva di stato   \u2014 bolla (+1,5 \xB0C)   - - rugiada",d.l+4,d.t+10)}drawDay(){let t=wi("dp-daychart"),e=window.devicePixelRatio||1,i=t.clientWidth,n=t.clientHeight;t.width=i*e,t.height=n*e;let r=t.getContext("2d");r.setTransform(e,0,0,e,0,0),r.clearRect(0,0,i,n);let a=this.day.forecast(this.ctx.sunElev,8,18),o=lt(Math.max(2500,...a.map(f=>(f.cu?Math.min(f.cloudTop,6e3):f.zi)+300)),2500,6500),c={l:38,r:10,t:14,b:20},l=f=>c.l+(f-8)/10*(i-c.l-c.r),h=f=>n-c.b-f/o*(n-c.t-c.b);r.font="10px system-ui",r.fillStyle="rgba(255,255,255,0.5)",r.strokeStyle="rgba(255,255,255,0.08)";for(let f=0;f<=o;f+=1e3)r.beginPath(),r.moveTo(c.l,h(f)),r.lineTo(i-c.r,h(f)),r.stroke(),r.fillText(String(f),2,h(f)+3);for(let f=8;f<=18;f+=2)r.fillText(f+"h",l(f)-6,n-6);let u=(i-c.l-c.r)/a.length*.8;for(let f of a){let p=l(f.h)-u/2,v=lt(f.wstar*1.15/3.2,0,1);f.zi>150&&f.wstar>.35&&(r.fillStyle=`rgba(${Math.round(60+195*v)}, ${Math.round(170+40*(1-v))}, ${Math.round(255-180*v)}, 0.55)`,r.fillRect(p,h(f.zi),u,h(0)-h(f.zi))),f.cu&&(r.fillStyle=f.depth>3500?"rgba(180,180,200,0.9)":"rgba(255,255,255,0.75)",r.fillRect(p,h(Math.min(f.cloudTop,o)),u,h(f.lcl)-h(Math.min(f.cloudTop,o))))}r.strokeStyle="#7cf2c8",r.lineWidth=1.6,r.beginPath(),a.forEach((f,p)=>{let v=n-c.b-f.br*3.6/30*(n-c.t-c.b)*.35;p?r.lineTo(l(f.h),v):r.moveTo(l(f.h),v)}),r.stroke();let d=l(this.minutesView/60);r.strokeStyle="#ffd25a",r.lineWidth=1.5,r.beginPath(),r.moveTo(d,c.t),r.lineTo(d,n-c.b),r.stroke(),r.fillStyle="rgba(255,255,255,0.65)",r.fillText("plafond e forza della termica (colore) \xB7 nubi in bianco \xB7 brezza in verde",c.l+4,c.t-3)}};var pa=class{constructor(t,e,i){this.x=t,this.y=e;let n=Math.max(i.height(t,e),0);this.group=new we,this.group.position.set(t,n,-e);let r=new kt(new zi(.05,.07,6,6),new le({color:12567495,roughness:.5,metalness:.4}));r.position.y=3,this.group.add(r);let a=new zi(.42,.22,2.4,14,5,!0);a.translate(0,-1.2,0);let o=[],c=a.attributes.position;for(let l=0;l<c.count;l++){let u=Math.floor(-c.getY(l)/2.4*5-.001)%2===0?new zt(16734751):new zt(16119285);o.push(u.r,u.g,u.b)}a.setAttribute("color",new Zt(o,3)),this.sock=new kt(a,new le({vertexColors:!0,side:li,roughness:.8})),this.pivot=new we,this.pivot.position.y=5.9,this.pivot.add(this.sock),this.group.add(this.pivot),this.t=Math.random()*10}update(t,e){this.t+=t;let i=Math.hypot(e.u,e.v)*3.6,n=lt(i/26,0,1),r=Math.atan2(e.u,e.v),a=Math.sin(this.t*(3+i*.2))*(.05+.08*n);this.pivot.rotation.order="YXZ",this.pivot.rotation.y=-r+a*.6,this.pivot.rotation.x=n*86*pt+4*pt+a}};function $f(s,t,e){let i=Math.max(e.height(s,t),0)+.08,n=new we,r=new kt(new Nr(6,40),new le({color:16738842,roughness:.9}));r.rotation.x=-Math.PI/2;let a=new kt(new zr(2.2,3.4,40),new le({color:16777215,roughness:.9}));return a.rotation.x=-Math.PI/2,a.position.y=.02,n.add(r,a),n.position.set(s,i,-t),n.traverse(o=>{o.material&&(o.material.polygonOffset=!0,o.material.polygonOffsetFactor=-2)}),n}var Kl=class{constructor(t,e,i){this.container=t,this.items=e.map(n=>{let r=document.createElement("div");r.className="plabel",r.textContent=n.name,t.appendChild(r);let a=Math.max(i.height(n.x,n.y),0);return{el:r,v:new U(n.x,a+40,-n.y),shown:!1}}),this.on=!0,this.tmp=new U}toggle(t=!this.on){return this.on=t,t||this.items.forEach(e=>{e.el.style.display="none",e.shown=!1}),t}update(t,e,i){if(!this.on)return;let n=[],r=[];for(let a of this.items){let o=a.v.distanceTo(t.position),c=this.tmp.copy(a.v).applyMatrix4(t.matrixWorldInverse).z<-1;this.tmp.copy(a.v).project(t);let l=c&&o<9e3&&Math.abs(this.tmp.x)<1.05&&Math.abs(this.tmp.y)<1.05;a.d=o,a.sx=(this.tmp.x+1)/2*e,a.sy=(1-this.tmp.y)/2*i,l?r.push(a):a.shown&&(a.el.style.display="none",a.shown=!1)}r.sort((a,o)=>a.d-o.d);for(let a of r){let c=!n.some(l=>Math.abs(l.sx-a.sx)<90&&Math.abs(l.sy-a.sy)<22);c!==a.shown&&(a.el.style.display=c?"block":"none",a.shown=c),c&&(n.push(a),a.el.style.transform=`translate(${a.sx}px, ${a.sy}px) translate(-50%, -100%)`,a.el.style.opacity=String(lt(1.25-a.d/9e3,.3,1)))}}};var Yf="termiche.voice",Jl=()=>typeof window<"u"&&"speechSynthesis"in window;function Qh(s){let t=s.name.toLowerCase(),e=0;return/natural|neural|online/.test(t)&&(e+=100),/google/.test(t)&&(e+=80),/premium|enhanced|avanzat|siri/.test(t)&&(e+=70),/alice|federica|emma|paola|luca|isabella|elsa|diego|giuseppe|benigno|calogero|cataldo|fabiola|fiamma|gianni|imelda|irma|lisandro|palmira|pierina|rinaldo/.test(t)&&(e+=20),/compact|espeak|eloquence/.test(t)&&(e-=60),s.localService||(e+=10),e}var Ge={list:[],chosen:null,ready:!1,listeners:[],init(){if(!Jl())return;let s=()=>{let t=speechSynthesis.getVoices();this.list=t.filter(i=>/^it/i.test(i.lang)).sort((i,n)=>Qh(n)-Qh(i));let e=null;try{e=localStorage.getItem(Yf)}catch{}this.chosen=this.list.find(i=>i.voiceURI===e)||this.list[0]||null,this.ready=!0,this.listeners.forEach(i=>i(this.list))};s(),speechSynthesis.addEventListener?speechSynthesis.addEventListener("voiceschanged",s):speechSynthesis.onvoiceschanged=s},onList(s){this.listeners.push(s),this.ready&&s(this.list)},choose(s){this.chosen=this.list.find(t=>t.voiceURI===s)||this.chosen;try{localStorage.setItem(Yf,this.chosen?this.chosen.voiceURI:"")}catch{}},natural(){return!!this.chosen&&Qh(this.chosen)>=80},cancel(){Jl()&&speechSynthesis.cancel()},speak(s,{urgent:t=!1,onend:e=null}={}){if(!Jl()){e&&e();return}speechSynthesis.cancel();let n=s.replace(/\.\.\./g,"\u2026").replace(/—/g,", ").replace(/\s+/g," ").trim().split(/(?<=[.!?…:;])\s+/).map(a=>a.replace(/[:;]$/,",").trim()).filter(Boolean),r=this.natural();n.forEach((a,o)=>{let c=new SpeechSynthesisUtterance(a);c.lang="it-IT",this.chosen&&(c.voice=this.chosen),c.rate=t?r?1.12:1.05:r?1:.94,c.pitch=r?1:.96,o===n.length-1&&e&&(c.onend=e,c.onerror=e),speechSynthesis.speak(c)})},speaking(){return Jl()&&(speechSynthesis.speaking||speechSynthesis.pending)}};var ie=s=>document.getElementById(s),Zf={gallodoro:[{label:"E",hd:100},{label:"NE",hd:70},{label:"SE",hd:130}],veneretta:[{label:"E",hd:85},{label:"NE",hd:62},{label:"SO",hd:220}]};function yn(s,t,e,i){s.innerHTML="";for(let n of t){let r=document.createElement("button");r.className="chip"+(n.value===e?" on":""),r.innerHTML=n.html,r.onclick=()=>{[...s.children].forEach(a=>a.classList.remove("on")),r.classList.add("on"),i(n.value)},s.appendChild(r)}}function Fy(){try{return new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Rome"}).format(new Date)}catch{return new Date().toISOString().slice(0,10)}}var jl=class{constructor(t,e,i,n,r,a){this.sites=t,this.origin=e,this.onChange=n,this.cfg={takeoff:t.takeoffs[0].id,launch:0,wing:"ena",date:Fy(),minutes:750,windFrom:90,windKmh:0,quality:i,terrain:"sat",turb:"real",fov:100,incidents:"real",coach:"voce",ctl:"dita"};try{let l=JSON.parse(localStorage.getItem("termiche.cfg")||"null");l&&Object.assign(this.cfg,l,{quality:i})}catch{}this.buildTakeoffs(),this.buildWing(),this.buildTime(),yn(ie("m-q"),["alta","media","bassa"].map(l=>({value:l,html:l})),i,l=>a(l)),yn(ie("m-terrain"),[{value:"sat",html:"satellite"},{value:"draw",html:"disegnato"}],this.cfg.terrain,l=>{this.cfg.terrain=l,this.save(),n("terrain")}),yn(ie("m-turb"),[{value:"off",html:"spenta"},{value:"real",html:"realistica"},{value:"forte",html:"forte"}],this.cfg.turb,l=>{this.cfg.turb=l,this.save(),n("turb")}),yn(ie("m-inc"),[{value:"off",html:"no"},{value:"real",html:"realistici"},{value:"severi",html:"severi"}],this.cfg.incidents,l=>{this.cfg.incidents=l,this.save(),n("incidents")}),yn(ie("m-ctl"),[{value:"dita",html:"dita ai lati"},{value:"tilt",html:"telefono come volante"}],this.cfg.ctl,l=>{this.cfg.ctl=l,this.save(),n("ctl")}),yn(ie("m-coach"),[{value:"voce",html:"a voce"},{value:"testo",html:"solo testo"},{value:"off",html:"spento"}],this.cfg.coach,l=>{this.cfg.coach=l,this.save(),n("coach")}),Ge.init();let o=ie("m-voice");Ge.onList(l=>{o.innerHTML=l.length?l.map(h=>`<option value="${h.voiceURI}">${h.name.replace(/Microsoft |Google /,"").replace(/\s*\(.*?\)\s*/g," ").trim()}${/natural|neural|online|google/i.test(h.name)?" \xB7 naturale":""}</option>`).join(""):"<option>nessuna voce italiana</option>",Ge.chosen&&(o.value=Ge.chosen.voiceURI),ie("m-vnote").textContent=l.length?Ge.natural()?"":"Le voci di questo dispositivo sono un po' meccaniche. Pi\xF9 naturali: Edge (voci \xABOnline Natural\xBB) o Chrome (\xABGoogle italiano\xBB); su iPhone e Mac si pu\xF2 scaricare una voce italiana \xABavanzata\xBB nelle impostazioni di accessibilit\xE0.":"Questo browser non ha voci italiane: l'istruttore parla solo per iscritto."}),o.onchange=()=>{Ge.choose(o.value),Ge.speak("Ciao, sono il tuo istruttore. Tieni la vela in pressione e guarda sempre dove vai.")},ie("m-vtest").onclick=()=>Ge.speak("Ciao, sono il tuo istruttore. Tieni la vela in pressione e guarda sempre dove vai.");let c=ie("m-fov");c.value=this.cfg.fov,ie("m-fovlbl").textContent=this.cfg.fov+"\xB0",c.oninput=()=>{this.cfg.fov=+c.value,ie("m-fovlbl").textContent=c.value+"\xB0",n("fov")},c.onchange=()=>this.save(),ie("m-go").onclick=()=>{this.save(),r(this.cfg)}}save(){let{takeoff:t,launch:e,wing:i,minutes:n,date:r,terrain:a,turb:o,fov:c,incidents:l,coach:h,ctl:u}=this.cfg;localStorage.setItem("termiche.cfg",JSON.stringify({takeoff:t,launch:e,wing:i,minutes:n,date:r,terrain:a,turb:o,fov:c,incidents:l,coach:h,ctl:u}))}setWorldNote(t){ie("m-world").innerHTML=t}get takeoff(){return this.sites.takeoffs.find(t=>t.id===this.cfg.takeoff)}get heading(){return Zf[this.cfg.takeoff][this.cfg.launch]?.hd??this.takeoff.heading}buildTakeoffs(){yn(ie("m-to"),this.sites.takeoffs.map(t=>({value:t.id,html:`${t.name}<small>${Math.round(t.h)} m</small>`})),this.cfg.takeoff,t=>{this.cfg.takeoff=t,this.cfg.launch=0,this.buildLaunch(),this.onChange("takeoff")}),this.buildLaunch()}buildLaunch(){let t=Zf[this.cfg.takeoff];this.cfg.launch>=t.length&&(this.cfg.launch=0),yn(ie("m-dir"),t.map((e,i)=>({value:i,html:"decollo "+e.label})),this.cfg.launch,e=>{this.cfg.launch=e,this.onChange("launch")})}buildWing(){let t=()=>{let e=Re[this.cfg.wing];Of(ie("m-polar"),e);let i=Wh(e);ie("m-wingnote").textContent=`trim ${Math.round(e.vtrim*3.6)} km/h \xB7 caduta min ${e.wmin.toFixed(2)} m/s \xB7 max ${Math.round(e.vmax*3.6)} km/h \xB7 efficienza ${i.ld.toFixed(1)} (trim ${(e.vtrim/Uf(e)).toFixed(1)})`};yn(ie("m-wing"),Object.values(Re).map(e=>({value:e.id,html:`${e.label}<small>${e.name.replace(e.label,"").trim()}</small>`})),this.cfg.wing,e=>{this.cfg.wing=e,t(),this.onChange("wing")}),requestAnimationFrame(t)}buildTime(){let t=ie("m-date"),e=ie("m-time");t.value=this.cfg.date;let i=n=>{let r=Af(this.cfg.date,this.origin.lat,this.origin.lon),a=Math.max(0,(r.rise??360)-30),o=Math.min(1439,(r.set??1200)+30);e.min=String(a),e.max=String(o),n&&(this.cfg.minutes=Math.min(Math.max(this.cfg.minutes,a),o)),e.value=String(this.cfg.minutes),ie("m-timelbl").textContent=Xi(this.cfg.minutes);let c=ls(os(this.cfg.date,this.cfg.minutes),this.origin.lat,this.origin.lon);ie("m-sun").textContent=`alba ${Xi(r.rise??0)} \xB7 tramonto ${Xi(r.set??0)} \xB7 sole ${c.elevation.toFixed(0)}\xB0 alto, da ${Wi(c.azimuth)} (${c.azimuth.toFixed(0)}\xB0)`};t.onchange=()=>{t.value&&(this.cfg.date=t.value,i(!0),this.onChange("time"))},e.oninput=()=>{this.cfg.minutes=Number(e.value),i(!1),this.onChange("time")},i(!0),this.refreshTime=i}setDaySummary(t){ie("m-daysum").innerHTML=t}show(t){ie("menu").classList.toggle("hidden",!t)}};function rr(s){ie("pause").classList.toggle("hidden",!s)}function Kf(s,t,e,i,n){let r=s.result,a=ie("debrief");ie("d-verdict").textContent=r.verdict,ie("d-verdict").className="verdict "+r.grade;let o=Math.floor(r.time/60),c=Math.round(r.time%60),l=r.inLZ?r.inLZ:(r.cls>=0?xf[r.cls]:"fuori area")+` \xB7 ${Pe(r.nearestD,0)} m dal campo`,h=[["Durata",`${o}:${String(c).padStart(2,"0")}`],["Distanza percorsa",(s.stats.dist/1e3).toFixed(2)+" km"],["Quota massima",Pe(s.stats.maxZ,0)+" m"],["Dislivello",Pe(s.stats.startZ-s.z,0)+" m"],["Contatto",`${r.vzImpact.toFixed(1)} m/s vert \xB7 ${(r.vg*3.6).toFixed(0)} km/h suolo`],["Dove",l],["Dal bersaglio",Pe(r.dTarget,0)+" m"],["Vela",Re[e.wing].label]];ie("d-stats").innerHTML=h.map(([g,m])=>`<div><span>${g}</span><b>${m}</b></div>`).join("");let u=(r.events||[]).filter(g=>g.type!=="emergenza"||!0),d=g=>`${Math.floor(g/60)}:${String(Math.round(g%60)).padStart(2,"0")}`,f=g=>g<0?" a sinistra":g>0?" a destra":"",p=u.map(g=>{let m=g.dz!==void 0?`, ${Math.max(0,-g.dz).toFixed(0)} m persi`:"",x=g.dpsi!==void 0?Math.abs(g.dpsi)*180/Math.PI:0,_="",M="";if(g.type==="chiusura")_=`Chiusura${f(g.side)} del ${Math.round(g.k*100)}%`+(g.why==="indotta"?" (con la A)":g.why==="scarico"?" (ala esterna scarica)":"")+(g.dur?`, riaperta in ${g.dur.toFixed(1)} s`:"")+m+(g.dpsi!==void 0?`, rotta cambiata di ${x.toFixed(0)}\xB0`:""),M=x<45?"ok":"ko",_+=x<45?" \u2014 direzione tenuta bene":" \u2014 contrasta prima e di pi\xF9 col freno del lato aperto";else if(g.type==="frontale")_="Frontale"+(g.dur?`, riaperta in ${g.dur.toFixed(1)} s`:"")+m,M="ko";else if(g.type==="stallo")_="Stallo"+(g.dur?`, durato ${g.dur.toFixed(1)} s`:"")+m+" \u2014 troppo freno o termica presa coi freni gi\xF9",M="ko";else if(g.type==="vite")_=`Vite negativa${f(g.side)}`+(g.dur?`, durata ${g.dur.toFixed(1)} s`:"")+m+" \u2014 un freno solo troppo gi\xF9 o troppo in fretta",M="ko";else if(g.type==="paracadutale")_="Stallo paracadutale \u2014 uscita lasciando del tutto i freni e con l'acceleratore",M="ko";else if(g.type==="stalloB")_="Stallo in B"+(g.dur?`, tenuto ${g.dur.toFixed(0)} s`:"")+m,M="ok";else if(g.type==="emergenza")_="Emergenza lanciata",M="ko";else return"";return`<div class="${M}"><b>${d(g.t)}</b>${_}</div>`}).filter(Boolean);ie("d-events").innerHTML=p.length?p.join(""):'<div class="ok">Nessun inconveniente: vela sempre in controllo.</div>';let v=[];s.stats.maxG>1.8&&v.push(["G massimi",s.stats.maxG.toFixed(1)+" g"]),v.length&&(ie("d-stats").innerHTML+=v.map(([g,m])=>`<div><span>${g}</span><b>${m}</b></div>`).join("")),a.classList.remove("hidden"),Uy(ie("d-profile"),s,t),ie("d-again").onclick=i,ie("d-menu").onclick=n}function ar(){ie("debrief").classList.add("hidden")}function Uy(s,t,e){let i=s.getContext("2d"),n=window.devicePixelRatio||1,r=s.clientWidth||420,a=s.clientHeight||130;s.width=r*n,s.height=a*n,i.setTransform(n,0,0,n,0,0),i.clearRect(0,0,r,a);let o=t.track;if(o.length<2)return;let c=o[o.length-1].t||1,l=0,h=o.map(f=>Math.max(e.height(f.x,f.y),0));o.forEach(f=>{l=Math.max(l,f.z)}),l=Math.ceil((l+50)/100)*100;let u=f=>30+f/c*(r-40),d=f=>a-18-f/l*(a-30);i.strokeStyle="rgba(255,255,255,0.12)",i.fillStyle="rgba(255,255,255,0.5)",i.font="10px system-ui";for(let f=0;f<=l;f+=l>600?200:100)i.beginPath(),i.moveTo(30,d(f)),i.lineTo(r-10,d(f)),i.stroke(),i.fillText(String(f),2,d(f)+3);i.fillStyle="rgba(150,120,80,0.6)",i.beginPath(),i.moveTo(u(0),d(0)),o.forEach((f,p)=>i.lineTo(u(f.t),d(h[p]))),i.lineTo(u(c),d(0)),i.closePath(),i.fill(),i.strokeStyle="#34d1bf",i.lineWidth=2,i.beginPath(),o.forEach((f,p)=>p?i.lineTo(u(f.t),d(f.z)):i.moveTo(u(f.t),d(f.z))),i.stroke(),i.fillStyle="rgba(255,255,255,0.6)",i.fillText("quota e terreno sotto la traccia",34,12)}var Oy=["https://overpass-api.de/api/interpreter","https://overpass.private.coffee/api/interpreter","https://maps.mail.ru/osm/tools/overpass/api/interpreter","https://overpass.kumi.systems/api/interpreter"],Jf="termiche-osm-v1",jf="osm-buildings-v1.json",ky=45*864e5;function tu(s){return s=s^61^s>>>16,s=s+(s<<3)|0,s^=s>>>4,s=Math.imul(s,668265261),s^=s>>>15,(s>>>0)/4294967296}function By(s,t){let e=n=>{let r=parseFloat(String(n).replace(",","."));return Number.isFinite(r)?r:null};if(s.height){let n=e(s.height);if(n&&n>1.5&&n<120)return n}if(s["building:levels"]){let n=e(s["building:levels"]);if(n&&n>0&&n<40)return n*3.1+1}let i=tu(t);switch(s.building){case"garage":case"garages":case"shed":case"roof":case"hut":case"carport":case"kiosk":case"cabin":return 2.6+i;case"apartments":return(3+Math.floor(i*3))*3.1+1;case"hotel":return(3+Math.floor(i*4))*3.2+1;case"church":case"cathedral":case"chapel":return 11+i*8;case"commercial":case"retail":case"office":return(2+Math.floor(i*2))*3.2+1;case"industrial":case"warehouse":case"farm_auxiliary":case"barn":return 6+i*4;case"school":case"public":case"civic":return 8+i*4;case"ruins":return 3+i*2;default:return(1+Math.floor(i*2.6))*3.1+.8}}function zy(s,t){let e=[];for(let i of t)e.push(+((i.lon-s.lon)*s.kx).toFixed(1),+((i.lat-s.lat)*s.ky).toFixed(1));return e.length>=4&&e[0]===e[e.length-2]&&e[1]===e[e.length-1]&&(e.length-=2),e}function ep(s){let t=0;for(let e=0,i=s.length-2;e<s.length;i=e,e+=2)t+=(s[i]+s[e])*(s[i+1]-s[e+1]);return t/2}function Hy(s,t){let e=[];for(let i of s.elements||[]){let n=i.tags||{};if(!n.building||n.building==="no")continue;let r=[];if(i.type==="way"&&i.geometry)r.push(i.geometry);else if(i.type==="relation"&&i.members)for(let a of i.members)a.role==="outer"&&a.geometry&&r.push(a.geometry);for(let a of r){let o=zy(t,a);o.length<6||Math.abs(ep(o))<12||e.push({h:+By(n,i.id).toFixed(1),id:i.id,ring:o})}}return e}async function ip(s,t){try{let l=await(await caches.open(Jf)).match(jf);if(l){let h=await l.json();if(Date.now()-h.t<ky&&h.list&&h.list.length)return{list:h.list,from:"cache"}}}catch{}let e=s.lat+Si.y0/s.ky,i=s.lat+Si.y1/s.ky,n=s.lon+Si.x0/s.kx,r=s.lon+Si.x1/s.kx,a=`${e.toFixed(5)},${n.toFixed(5)},${i.toFixed(5)},${r.toFixed(5)}`,o=`[out:json][timeout:90];(way["building"](${a});relation["building"](${a}););out geom qt;`;for(let c of Oy)try{t&&t("scarico gli edifici da OpenStreetMap\u2026");let l=new AbortController,h=setTimeout(()=>l.abort(),7e4),u=await fetch(c,{method:"POST",body:"data="+encodeURIComponent(o),headers:{"Content-Type":"application/x-www-form-urlencoded"},signal:l.signal});if(clearTimeout(h),!u.ok)continue;let d=await u.json(),f=Hy(d,s);if(!f.length)continue;try{await(await caches.open(Jf)).put(jf,new Response(JSON.stringify({t:Date.now(),list:f}),{headers:{"Content-Type":"application/json"}}))}catch{}return{list:f,from:c}}catch{}return{list:[],from:null}}var Qf=[[.86,.8,.68],[.9,.86,.78],[.8,.7,.55],[.93,.91,.86],[.78,.64,.5],[.84,.76,.62]].map(s=>s.map(t=>t*.6)),tp=[[.6,.35,.25],[.64,.62,.58],[.55,.52,.48],[.66,.42,.3]].map(s=>s.map(t=>t*.7));function np(s,t,e){let i=new we;i.name="edifici";let n=new le({vertexColors:!0,roughness:.92,metalness:0}),r=["near","core"];n.onBeforeCompile=l=>{Tl(l,e,r),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute float aRoof;
varying float vRoof;
varying vec3 vWPos2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRoof = aRoof;
vWPos2 = (modelMatrix * vec4(transformed, 1.0)).xyz;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying float vRoof; varying vec3 vWPos2; uniform float uSatMix;
${wl(r)}`).replace("#include <color_fragment>",`#include <color_fragment>
        {
          vec2 sp = vec2(vWPos2.x, -vWPos2.z);
          vec4 sc = sat_near(sp);
          vec4 s2 = sat_core(sp); sc.rgb = mix(sc.rgb, s2.rgb, s2.a); sc.a = max(sc.a, s2.a);
          float m = uSatMix * sc.a;
          // tetto: colore dalla foto; muri: intonaco appena tinto dal colore della zona
          vec3 roof = sc.rgb * 1.15;
          vec3 wall = diffuseColor.rgb * mix(vec3(1.0), 0.75 + 0.5 * sc.rgb / max(0.2, dot(sc.rgb, vec3(0.333))), 0.35);
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(wall, roof, vRoof), m);
        }`)},n.customProgramCacheKey=()=>"buildings-v1";let a=new Map,o=(l,h)=>`${Math.floor(l/1e3)},${Math.floor(h/1e3)}`;for(let l of s){let h=o(l.ring[0],l.ring[1]);a.has(h)||a.set(h,[]),a.get(h).push(l)}let c=0;for(let[,l]of a){let h=[],u=[],d=[],f=[],p=[];for(let m of l){let x=m.ring;if(ep(x)>0){let L=[];for(let z=x.length-2;z>=0;z-=2)L.push(x[z],x[z+1]);x=L}let _=x.length/2,M=1/0,b=0;for(let L=0;L<_;L++){let z=Math.max(t.height(x[L*2],x[L*2+1]),0);M=Math.min(M,z),b+=z}let T=M-1.2,y=b/_+m.h,S=tu(m.id*7+3),C=Qf[Math.floor(S*Qf.length)],A=tp[Math.floor(tu(m.id*13+1)*tp.length)];for(let L=0;L<_;L++){let z=x[L*2],G=x[L*2+1],V=x[(L+1)%_*2],J=x[(L+1)%_*2+1],H=V-z,q=J-G,tt=Math.hypot(H,q)||1,at=q/tt,Dt=-H/tt,W=h.length/3,I=.92+.08*at;h.push(z,T,-G,V,T,-J,V,y,-J,z,y,-G);for(let xt=0;xt<4;xt++)u.push(at,0,-Dt);for(let xt=0;xt<4;xt++){let Et=(xt<2?.78:1)*I;d.push(C[0]*Et,C[1]*Et,C[2]*Et),f.push(0)}p.push(W,W+1,W+2,W,W+2,W+3)}let P=[];for(let L=0;L<_;L++)P.push(new Yt(x[L*2],x[L*2+1]));let D=Br.triangulateShape(P,[]),k=h.length/3;for(let L=0;L<_;L++)h.push(x[L*2],y,-x[L*2+1]),u.push(0,1,0),d.push(A[0],A[1],A[2]),f.push(1);for(let L of D){let z=P[L[0]],G=P[L[1]],V=P[L[2]];(G.x-z.x)*(V.y-z.y)-(G.y-z.y)*(V.x-z.x)>0?p.push(k+L[0],k+L[1],k+L[2]):p.push(k+L[0],k+L[2],k+L[1])}}let v=new he;v.setAttribute("position",new Zt(h,3)),v.setAttribute("normal",new Zt(u,3)),v.setAttribute("color",new Zt(d,3)),v.setAttribute("aRoof",new Zt(f,1)),v.setIndex(p),v.computeBoundingSphere(),c+=p.length/3;let g=new kt(v,n);g.castShadow=!0,g.receiveShadow=!0,i.add(g)}return i.userData.tris=c,i}var qi=null,Ql=null;function Gy(){try{if(qi=qi||new(window.AudioContext||window.webkitAudioContext),qi.state==="suspended"&&qi.resume(),!Ql){Ql=qi.createBuffer(1,Math.round(qi.sampleRate*.16),qi.sampleRate);let i=Ql.getChannelData(0);for(let n=0;n<i.length;n++)i[n]=(Math.random()*2-1)*Math.pow(1-n/i.length,1.5)}let s=qi.createBufferSource();s.buffer=Ql;let t=qi.createBiquadFilter();t.type="bandpass",t.frequency.value=1900,t.Q.value=1.4;let e=qi.createGain();e.gain.value=.06,s.connect(t).connect(e).connect(qi.destination),s.start()}catch{}}var tc=s=>s<0?"sinistra":"destra",ds=s=>s<0?"sinistro":"destro",ec=class{constructor(t){this.el=t,this.mode="voce",this.callouts=!0,this.last={},this.cur=null,this.timer=0,this.voice=null,this.colStart=null,this.flags={},this.school=null,Ge.init()}setMode(t){this.mode=t,t!=="voce"&&Ge.cancel(),t==="off"&&this.hide()}reset(){this.last={},this.cur=null,this.flags={},this.colStart=null,this.hide(),Ge.cancel()}hide(){this.el.classList.remove("show")}say(t,e,i=5,n=6,r="warn"){if(this.mode==="off"||this.school&&this.school.mute.has(t))return;let a=performance.now()/1e3;this.last[t]&&a-this.last[t]<n||this.cur&&this.cur.until>a&&this.cur.prio>i||(this.last[t]=a,this.cur={key:t,prio:i,until:a+Math.max(2.2,e.length*.065)},this.el.textContent=e,this.el.className="coach show "+r,clearTimeout(this.timer),this.timer=setTimeout(()=>this.hide(),(this.cur.until-a)*1e3+600),this.mode==="voce"&&((!Ge.speaking()||i>=7)&&Gy(),(i>=7||!Ge.speaking())&&Ge.speak(e,{urgent:i>=8})))}attach(t){t.on("stall",()=>this.say("stall","Stallo! Alza le mani, piano e insieme. Poi frena l'abbattuta.",9,4,"bad")),t.on("stallExit",()=>this.say("stallExit","La vela riparte: frena per fermare l'abbattuta!",8,3,"warn")),t.on("deepstall",e=>this.say("deep",e&&e.lock?"Stallo paracadutale: la vela non riparte da sola. Mani alte e spingi l'acceleratore!":"Stallo paracadutale: alza del tutto le mani, spingi l'acceleratore.",9,5,"bad")),t.on("spin",e=>this.say("spin",`Vite! Rilascia il freno ${ds(e)}!`,10,2.5,"bad")),t.on("spinExit",()=>this.say("spinExit","Fuori dalla vite: un colpo di freni per fermare l'abbattuta.",8,3,"warn")),t.on("collapse",e=>{this.colStart={t:t.t,psi:t.psi,side:e.side};let i=e.k>.45?` poi pompa il ${ds(e.side)}`:"",n=e.cravat?`Cravatta a ${tc(e.side)}! Tieni la direzione e pompa a fondo il freno ${ds(e.side)}.`:e.why==="scarico"?`Ala esterna scarica, chiusa a ${tc(e.side)}! Tieni la direzione; in cima frena l'esterno.`:`Chiusura a ${tc(e.side)}! Tieni la direzione col freno ${ds(-e.side)} e sposta il peso a ${tc(-e.side)},${i}.`;this.say("collapse",n.replace(",.","."),9,2,"bad")}),t.on("bstall",()=>this.say("bstall","Stallo in B: tieni le B ferme e simmetriche. Per uscire rilasciale insieme, decise.",7,6,"info")),t.on("bstallExit",()=>this.say("bstallExit","Vela ripartita: un colpo di freno se abbatte.",6,4,"ok")),t.on("frontal",()=>this.say("frontal","Frontale! Non frenare a fondo: un colpo deciso e simmetrico la aiuta a riaprirsi.",9,3,"bad")),t.on("reopen",e=>{e&&this.say("reopen","Riaperta. Riprendi la rotta con dolcezza.",4,4,"ok"),this.colStart=null}),t.on("cravatOpen",()=>this.say("cravOpen","Cravatta liberata.",5,4,"ok")),t.on("ears",e=>this.say("ears",e?"Orecchie dentro: scendi di pi\xF9, dirigi col peso.":"Orecchie fuori: lasciale riaprire, poi un colpo di freno se serve.",5,2,"info")),t.on("reserve",e=>this.say("reserve"+e,e===1?"Emergenza lanciata!":"Emergenza aperta: gambe unite, preparati a rotolare.",10,1,"bad"))}update(t,e){if(this.mode==="off"||t.state!=="flying")return;let i=t.input,n=t.wing.dyn,r=(i.bL+i.bR)/2,a=hi(n,"th",0),o=this.flags,c=t.mode;if(this.school){let u=c==="vite"||c==="cravatta"||c==="paracadutale"||c==="stallo"&&t.agl<200;o.badT=u?(o.badT||0)+.25:0,o.badT>9&&t.agl<450&&!t.reserve&&this.say("throw","Non ne stai uscendo e sei basso: lancia l'emergenza! Tasto J.",10,8,"bad");return}let l=c==="vite"||c==="cravatta"||c==="paracadutale"||c==="stallo"&&t.agl<200;if(o.badT=l?(o.badT||0)+.25:0,o.badT>7&&t.agl<450&&!t.reserve&&this.say("throw","Non ne stai uscendo e sei basso: lancia l'emergenza! Tasto J.",10,8,"bad"),c==="vite"&&(t.spin<0?i.bL:i.bR)>.35&&this.say("spin2",`Molla il freno ${ds(t.spin)}!`,10,2.5,"bad"),c==="stallo"||c==="vite"||c==="emergenza"||c==="paracadutale")return;if(c==="chiusura"||c==="cravatta"){let u=t.kL>t.kR?-1:1;(u<0?i.bR:i.bL)>.72?this.say("overbrake",`Non frenare troppo il ${ds(-u)}: rischi la vite!`,9,3,"bad"):this.colStart&&Math.abs((t.psi-this.colStart.psi+3*Math.PI)%(2*Math.PI)-Math.PI)>70*pt&&this.say("counter",`Stai girando: contrasta di pi\xF9 col ${ds(-u)}.`,8,3,"warn");return}if(c==="spirale"){this.say("spiral",`Spirale a ${t.n.toFixed(1)} g: rilascia piano il freno interno${t.wing.dyn.spiralLock?", e se non esce contrasta":""}.`,8,6,"bad");return}t.pitch<a-15*pt&&t.q<-.35&&r<.2?this.say("surge","La vela ti passa davanti: frena!",8,4,"warn"):t.pitch>a+12*pt&&r>.3&&this.say("back","Vela dietro: alza le mani, lasciala ripartire.",6,7,"warn"),c==="prestallo"?(o.preT=(o.preT||0)+.25,o.preT>.6&&this.say("prestall","Troppo freno: la vela rallenta, alza un po' le mani.",7,6,"warn")):o.preT=0;let h=e.turb||0;if(i.bar>.3&&h>.9&&this.say("bar","Aria turbolenta: togli l'acceleratore.",6,15,"warn"),o.handsT=h>.9&&r<.06?(o.handsT||0)+.25:0,o.handsT>4&&this.say("active","Turbolenza: tieni un filo di pressione sui freni, pilotaggio attivo.",4,25,"info"),t.agl<40&&Math.abs(t.phi)>30*pt&&this.say("low","Troppo basso per virare cos\xEC: livella!",8,6,"bad"),this.callouts){let u=t.agl,d=o.prevAgl??u;o.prevAgl=u;let f=Math.abs(t.phi)<20*pt&&t.vz<-.3;f&&d>10&&u<=10&&this.say("c10","Dieci metri: mani su, prendi velocit\xE0.",6,20,"info"),f&&d>3&&u<=3&&this.say("c3","Tre metri: frena progressivamente.",7,20,"info"),f&&d>1.3&&u<=1.3&&this.say("c1","A fondo!",8,20,"info")}}};var Jt=(s,t,e,i,n)=>s<=t?i:s>=e?n:i+(n-i)*(s-t)/(e-t),sp=s=>hi(s.wing.dyn,"th",0),zn=(s,t=.4)=>s.pitch<sp(s)-7*pt&&s.q<-.12?t:0,eu=s=>Math.round(s),rp=[{id:"manovre",label:"Manovre"},{id:"inconvenienti",label:"Inconvenienti"}],iu=[{id:"bL",label:"freno sx",kind:"brake"},{id:"bR",label:"freno dx",kind:"brake"},{id:"ws",label:"peso",kind:"center"},{id:"bar",label:"acceleratore",kind:"bar"},{id:"aL",label:"A sx",kind:"riser"},{id:"aR",label:"A dx",kind:"riser"},{id:"bB",label:"B",kind:"riser"},{id:"ears",label:"orecchie",kind:"toggle"}],nu=[{id:"spirale",group:"manovre",title:"Spirale picchiata",wing:"ena",dur:44,view:"dietro",short:"Ingresso progressivo, tenuta col freno esterno, uscita in due giri e risalita.",keys:["bL","bR","ws"],mute:["spiral","surge","back","stallExit"],variants:[{id:"colpo",title:"rilasci di colpo",opt:{abrupt:!0}},{id:"esterno",title:"tieni pi\xF9 freno esterno",opt:{outer:.22}},{id:"enc",title:"con una EN-C",wing:"enc",opt:{enc:!0}}],pilot(s,t,e,i){let n={bL:.08,bR:.08,ws:0},r=.7,a=i.outer??.12;if(t<3)e.phase("preparazione"),e.say("p0","Spirale picchiata. Prima di entrare guarda sotto e intorno: perderai centinaia di metri in pochi secondi.","Guarda sotto, poi entra.");else if(t<7)e.phase("ingresso"),e.say("p1","Peso a destra e freno destro progressivo: entra in una virata stretta.","Peso a destra, freno destro progressivo."),n.ws=Jt(t,3,4.5,0,1),n.bR=Jt(t,3,7,.15,.45);else if(t<10)e.phase("ingaggio"),e.say("p2","Continua a tirare: la vela accelera, il muso va gi\xF9 e il pilota viene spinto fuori. Ecco l'ingaggio.","Tira ancora: la vela ingaggia."),n.ws=1,n.bR=Jt(t,7,10,.45,r),n.bL=Jt(t,7,10,.08,a);else if(t<20)e.phase("tenuta"),n.ws=1,n.bR=r,n.bL=a,i.enc?e.say("p3c","Con la EN-C la spirale \xE8 pi\xF9 rapida e pi\xF9 ripida.","Tieni."):i.outer?t>14&&e.say("p3o",()=>`Con pi\xF9 freno esterno la spirale resta dolce: ${Math.round(-s.vz)} metri al secondo invece di quindici. Il freno esterno \xE8 il regolatore.`,"Pi\xF9 esterno: meno spirale."):e.say("p3","Spirale piena. Il freno esterno \xE8 il regolatore: un filo di esterno tiene la vela gonfia e ti permette di dosare la discesa.","Tieni, un filo di esterno."),t>15&&!i.outer&&e.say("p3b",()=>`Stai scendendo a ${Math.round(-s.vz)} metri al secondo con ${s.n.toFixed(1)} g: \xE8 il modo pi\xF9 rapido per perdere quota.`,"");else if(i.enc&&t<30&&!e.v.flat)e.phase(t<25?"mani su":"contrasta"),t<25?(e.say("p4c","Ora alzo le mani del tutto... ma la EN-C resta in spirale da sola: \xE8 la spirale stabile.","Mani su: resta in spirale."),n.bR=Jt(t,20,21,r,.08),n.bL=Jt(t,20,21,a,.08),n.ws=Jt(t,20,21.5,1,0)):(e.say("p5c","Per uscire devi contrastare: peso fuori e freno esterno, progressivo, finch\xE9 la vela si raddrizza.","Contrasta: freno esterno."),n.ws=-.6,n.bR=.08,n.bL=Jt(t,25,27,.08,.45),Math.abs(s.phi)<30*pt&&(e.v.flat=!0));else{let o=e.v;o.gmax=Math.max(o.gmax||0,s.n);let c=i.abrupt?20.5:28;!i.enc&&t<c?i.abrupt?(n.bR=Jt(t,20,20.5,r,.08),n.bL=.08,n.ws=Jt(t,20,20.5,1,0)):(n.bR=Jt(t,20,28,r,.08),n.bL=Jt(t,20,28,a,.08),n.ws=Jt(t,20,26,1,0)):n.bL=n.bR=.08+(i.abrupt?0:zn(s)),!o.rise&&s.vz>.8&&(o.rise=t),o.rise&&!o.surge&&s.pitch<sp(s)-2*pt&&s.q<0&&(o.surge=t),o.surge&&!o.level&&t>o.surge+3.5&&(o.level=t),!o.rise&&t>31&&(o.level=o.level||t),e.phase(o.level?"volo dritto":o.surge?"abbattuta":o.rise?"risalita":"uscita"),o.rise?o.surge?o.level?e.say("p6",()=>`Fatto: ${eu(e.z0-s.z)} metri persi in ${Math.round(t-3)} secondi.`,""):e.say("p5b",i.abrupt?"Abbattuta non frenata.":"Ora: un colpo di freni per fermare l'abbattuta.","Frena l'abbattuta."):i.abrupt?e.say("p5a",()=>`Tutta l'energia della spirale diventa risalita, dopo un picco di ${o.gmax.toFixed(1)} g: la vela resta indietro, poi ti passa davanti con forza.`,""):e.say("p5","La vela risale e resta indietro: \xE8 l'energia della spirale. Aspetta; quando ti passa davanti, fermala con i freni.","Aspetta, poi frena l'abbattuta."):i.abrupt?e.say("p4a","Rilascio tutto di colpo...","Rilascia."):i.enc||e.say("p4","Uscita: rilascia piano il freno interno e il peso, in un giro o due. Mai di colpo.","Rilascia piano, in due giri.")}return n},goal(s){return[{ok:s.maxSink>8,text:s.maxSink>8?`Spirale ingaggiata: ${s.maxSink.toFixed(0)} m/s di discesa`:"La spirale non \xE8 ingaggiata: pi\xF9 freno interno e peso dentro"},{ok:s.maxG<3.6,text:s.maxG<3.6?`Carico sopportabile: ${s.maxG.toFixed(1)} g al massimo`:`${s.maxG.toFixed(1)} g: hai stretto o rilasciato troppo di colpo`},{ok:!s.bad.length,text:s.bad.length?`Inconvenienti: ${s.bad.join(", ")}`:"Nessuna chiusura n\xE9 abbattuta pericolosa"}]}},{id:"wingover",group:"manovre",title:"Wingover",wing:"ena",dur:34,view:"dietro",short:"Virate alterne a ritmo di pendolo, freno esterno in cima, fino a 80\xB0 e oltre.",keys:["bL","bR","ws"],mute:["spiral","surge","back","low"],variants:[{id:"presto",title:"inverti troppo presto",opt:{early:!0}},{id:"esterno",title:"in cima non freni l'esterno",opt:{noOuter:!0}},{id:"enc",title:"con una EN-C, oltre i 90\xB0",wing:"enc",opt:{enc:!0}}],pilot(s,t,e,i){let n={bL:.08,bR:.08,ws:0},r=e.v;r.k===void 0&&(r.k=0,r.side=1,r.lastP=0,r.peak=0,r.peaks=[]);let a=(i.enc,9),o=i.enc?[.32,.4,.46,.5,.53,.55,.55,.55]:i.noOuter?[.4,.5,.6,.68,.72,.72,.72]:[.4,.5,.6,.66,.7,.7,.7,.7,.7];if(t<3)return e.phase("preparazione"),e.say("w0","Wingover: virate alterne sempre pi\xF9 ampie, a ritmo del pendolo. Come spingere un'altalena.","Virate alterne, a ritmo."),n;if(r.k>=a){e.phase("uscita"),e.say("w9","Per uscire smetti di spingere: quando la vela torna in basso, un po' di freno su entrambi i lati e il pendolo si spegne.","Smetti di spingere, frena un po'.");let f=Math.abs(s.phi);return n.bL=n.bR=f>15*pt?.3:.12+zn(s,.3),f>55*pt&&!i.noOuter&&(s.phi>0?(n.bL=.45,n.bR=.12):(n.bR=.45,n.bL=.12)),r.mb=Math.max(r.mb||0,Math.abs(s.phi)/pt),t>r.tExit+7&&e.say("w10",()=>i.early?`Senza ritmo l'energia non entra: al massimo ${Math.round(r.mb)} gradi, contro i novanta del ritmo giusto.`:`Inclinazione massima ${Math.round(r.mb)} gradi.`,""),n}let c=Math.abs(s.phi);r.mb=Math.max(r.mb||0,c/pt);let l=Math.sign(s.p)!==Math.sign(r.lastP)&&Math.sign(s.phi)===r.side&&c>12*pt,h=i.early&&Math.sign(s.phi)===r.side&&c>Math.max(20*pt,.55*r.peak)&&Math.abs(s.p)>.4;if(r.peak=Math.max(r.peak,Math.sign(s.phi)===r.side?c:0),(r.k===0||l||h)&&(r.k>0&&r.peaks.push(r.peak/pt),r.peak=0,r.side=r.k===0?1:-r.side,r.k++,r.k>=a))return r.tExit=t,n;r.lastP=s.p;let u=o[Math.min(r.k-1,o.length-1)],d=!i.noOuter&&Math.sign(s.phi)===r.side&&c>58*pt?i.enc?.45:.35:.05;return r.side>0?(n.bR=u,n.bL=d,n.ws=1):(n.bL=u,n.bR=d,n.ws=-1),r.k<=2?(e.phase("primi pendoli"),e.say("w1","Prima virata a destra, poi a sinistra: piccole, per sentire il pendolo.","Destra, poi sinistra.")):r.k<=4?(e.phase("costruisci"),i.early?e.say("w2e","Qui inverto prima che il pendolo arrivi in cima: spingo contro l'oscillazione.",""):e.say("w2","Inverti sempre in cima, quando il pendolo si ferma. Ogni spinta aggiunge energia: l'inclinazione cresce.","Inverti in cima.")):(e.phase("wingover pieno"),i.noOuter?e.say("w3n","Ora in cima non freno l'esterno...",""):i.early?e.say("w3e","Spingo forte, ma sempre nel momento sbagliato.",""):i.enc?e.say("w3c","Con la EN-C, pi\xF9 reattiva, si va oltre i novanta gradi: il pilota sale sopra la vela. Qui la precisione del freno esterno \xE8 tutto.","Esterno in cima."):e.say("w3","Oltre i settanta gradi, in cima l'ala esterna si scarica: un po' di freno esterno la tiene in pressione.","Frena l'esterno in cima.")),n},goal(s){return[{ok:s.maxBank>60,text:s.maxBank>60?`Inclinazione massima ${s.maxBank.toFixed(0)}\xB0`:`Solo ${s.maxBank.toFixed(0)}\xB0: inverti in cima, a ritmo`},{ok:!s.bad.length,text:s.bad.length?`Inconvenienti: ${s.bad.join(", ")}`:"Ala esterna sempre in pressione"}]}},{id:"orecchie",group:"manovre",title:"Orecchie",wing:"ena",dur:32,view:"dietro",short:"Punte chiuse per scendere: con l'acceleratore, dirigere col peso, uscire.",keys:["ears","bar","ws"],mute:["ears","surge"],variants:[{id:"freni",title:"freni con le orecchie dentro",opt:{brakes:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05,ws:0,bar:0,ears:!1};return t<3?(e.phase("preparazione"),e.say("e0","Orecchie: servono a scendere senza perdere la vela. Le bretelle A esterne si tirano gi\xF9, le punte si chiudono.","Prendi le A esterne.")):t<10?(e.phase("orecchie dentro"),n.ears=!0,e.say("e1","Orecchie dentro. Scendi di pi\xF9, la vela vola ancora ma pi\xF9 lenta: la si dirige solo col peso.","Orecchie dentro.")):t<16&&!i.brakes?(e.phase("acceleratore"),n.ears=!0,n.bar=Jt(t,10,11,0,.7),e.say("e2","Aggiungi l'acceleratore: la vela riprende velocit\xE0, scendi ancora di pi\xF9 e sei lontano dallo stallo.","Acceleratore.")):t<16&&i.brakes?(e.phase(s.sep?"stallo":"freni"),n.ears=!0,n.bL=n.bR=Jt(t,10,12.5,.05,.55),e.say("e2b","Ora freno con le orecchie dentro: la vela, gi\xE0 lenta e pi\xF9 piccola, si avvicina allo stallo.",""),s.sep&&e.say("e2c","Stallo: con le orecchie dentro la vela stalla molto prima. Non si frena mai con le orecchie: mani su.","")):t<22?(e.phase("direzione"),n.ears=!0,n.bar=i.brakes?0:.7,n.ws=t<19?Jt(t,16,17,0,1):Jt(t,19,20,1,-1),e.say("e3","Per girare sposta il peso: prima a destra, poi a sinistra. Niente freni.","Dirigi col peso.")):t<27?(e.phase("uscita"),n.bar=Jt(t,22,22.6,.7,0),n.ears=t<23.5,e.say("e4","Per uscire: prima togli l'acceleratore, poi lascia le orecchie. Si riaprono da sole; se restano chiuse, un colpo di freno.","Via l'acceleratore, poi lascia le orecchie.")):(e.phase("volo dritto"),e.say("e5",()=>`Con le orecchie hai perso ${eu(e.z0-s.z)} metri restando sempre in volo.`,"")),n},goal(s){return[{ok:s.earsT>8,text:s.earsT>8?`Orecchie dentro per ${s.earsT.toFixed(0)} s`:"Tieni le orecchie dentro pi\xF9 a lungo"},{ok:!s.bad.length,text:s.bad.length?`Inconvenienti: ${s.bad.join(", ")}`:"Nessuno stallo: bene"}]}},{id:"stalloB",group:"manovre",title:"Stallo in B",wing:"ena",dur:30,view:"lato",short:"Bretelle B gi\xF9 insieme: discesa verticale a 8 m/s, rilascio deciso.",keys:["bB","bL","bR"],mute:["bstall","bstallExit","surge","stallExit"],variants:[{id:"lento",title:"rilasci le B piano",opt:{slow:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05,ws:0,bB:0,bar:0},r=i.slow?2.6:.4;return t<3?(e.phase("preparazione"),e.say("b0","Stallo in B. Prendi le bretelle B sotto i maillon, con i freni in mano.","Prendi le B.")):t<5.5?(e.phase("ingresso"),n.bB=Jt(t,3,4.3,0,1),e.say("b1","Tirale gi\xF9 insieme, decise, fino al petto. Il profilo si spezza: la vela va un po' indietro e si ferma.","Gi\xF9 insieme, decise.")):t<14?(e.phase("tenuta"),n.bB=1,e.say("b2","Tieni le B ferme e simmetriche. La vela \xE8 sopra la testa, scendi quasi dritto a otto metri al secondo.","Tieni ferme e simmetriche.")):t<14+r+.2?(e.phase("rilascio"),n.bB=Jt(t,14,14+r,1,0),i.slow?e.say("b3s","Ora le rilascio piano, esitando...",""):e.say("b3","Per uscire rilasciale insieme, in un colpo solo, senza esitare.","Rilascia insieme, deciso.")):s.deepLock||s.sep?(e.phase("paracadutale"),e.say("b4s","La vela \xE8 aperta ma non riparte: stallo paracadutale. Niente fruscio, si scende dritti a cinque metri al secondo.",""),t>22&&(n.bar=1,e.say("b5s","Spingi l'acceleratore: la vela riprende velocit\xE0 e riparte.",""))):(e.v.tr=e.v.tr??t,e.phase(t<e.v.tr+6?"ripartenza":"volo dritto"),n.bL=n.bR=.05+zn(s),e.say("b4","La vela riparte con una piccola abbattuta: un colpo di freno e via.","Frena l'abbattuta."),t>e.v.tr+6&&e.say("b5",()=>`Stallo in B: ${eu(e.z0-s.z)} metri persi.`,"")),n},goal(s){return[{ok:s.bstT>5,text:s.bstT>5?`Stallo in B tenuto ${s.bstT.toFixed(0)} s`:"Tieni le B gi\xF9 pi\xF9 a lungo, ferme"},{ok:!s.ev.includes("paracadutale"),text:s.ev.includes("paracadutale")?"Rilascio troppo lento: stallo paracadutale":"Rilascio deciso, la vela \xE8 ripartita"}]}},{id:"chiusura",group:"inconvenienti",title:"Chiusura asimmetrica",wing:"ena",dur:22,view:"dietro",short:"Met\xE0 ala chiusa con la A: tieni la direzione con peso e freno dosato.",keys:["aL","bR","ws","bL"],mute:["collapse","reopen","counter","overbrake"],variants:[{id:"niente",title:"non reagisci",opt:{none:!0}},{id:"troppo",title:"freni troppo il lato aperto",opt:{over:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05,ws:0,aL:0};return t<3?(e.phase("preparazione"),e.say("c0","Chiusura asimmetrica. In un corso SIV la si provoca tirando gi\xF9 di colpo la bretella A: qui la sinistra.","Prendi la A sinistra.")):t<5.6&&(e.phase("chiusura"),n.aL=.6,e.say("c1","Met\xE0 ala si chiude: la vela gira verso il lato chiuso e si inclina.","")),t>=3.15&&t<12?(!i.none&&(s.kL>.05||t<6)?(e.phase(t<5.6?"chiusura":"riapertura"),n.ws=.9,n.bR=i.over?Jt(t,3.2,3.8,.05,.85):.4,i.over?e.say("c2o","Ora freno a fondo il lato aperto...",""):e.say("c2","Tieni la direzione: peso a destra e freno destro dosato, quanto basta per non girare. Non a fondo.","Peso a destra, freno destro dosato."),t>5.8&&!i.over&&(e.say("c3","Lascia la A. Una pompata lunga sul lato chiuso aiuta la riapertura.","Pompa a sinistra."),n.bL=t>6&&t<7?Jt(t,6,6.5,.05,.6):.05,t>6.5&&(n.bL=Jt(t,6.5,7,.6,.05)))):i.none&&t>5.6?e.phase("riapertura"):i.none||e.phase("volo dritto"),i.none&&e.say("c2n","Senza reazione la vela gira forte verso il lato chiuso.",""),s.spin&&e.say("c4o","Il lato aperto \xE8 andato in vite: con mezza ala chiusa il freno dell'altro lato va dosato.","")):t>=12&&(e.phase("volo dritto"),e.say("c5",()=>`Rotta cambiata al massimo di ${Math.round(e.maxTurn()/pt)} gradi.`,"")),s.spin&&(n.bR=.05,n.bL=.05),n},goal(s){return[{ok:s.maxTurn<70,text:s.maxTurn<70?`Direzione tenuta: rotta cambiata di ${s.maxTurn.toFixed(0)}\xB0`:`Rotta cambiata di ${s.maxTurn.toFixed(0)}\xB0: contrasta prima con peso e freno`},{ok:!s.ev.includes("vite"),text:s.ev.includes("vite")?"Vite: troppo freno sul lato aperto":"Nessuna vite"}]}},{id:"frontale",group:"inconvenienti",title:"Frontale",wing:"ena",dur:20,view:"lato",short:"Bordo d'entrata chiuso: mani alte, un colpo simmetrico, abbattuta frenata.",keys:["aL","aR","bL","bR"],mute:["frontal","reopen","surge","stall","stallExit"],variants:[{id:"freni",title:"freni a fondo durante la frontale",opt:{brakes:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05,aL:0,aR:0};return t<3?(e.phase("preparazione"),e.say("f0","Frontale. La si provoca tirando gi\xF9 insieme le due bretelle A.","Prendi le due A.")):t<4.4?(e.phase("frontale"),n.aL=n.aR=.8,e.say("f1","Il bordo d'entrata si chiude, la vela perde portanza e cade indietro; tu vai avanti.","")):s.kF>.05||t<5?(e.phase("riapertura"),i.brakes?(n.bL=n.bR=Jt(t,4.4,5,.05,.95),e.say("f2b",'Ora freno a fondo, per "aiutarla"...',"")):(n.bL=n.bR=.3,e.say("f2","Lascia le A, mani quasi alte: un colpo simmetrico e leggero di freno aiuta la riapertura.","Lascia le A, colpo leggero."))):i.brakes&&t<10?(e.phase(s.sep?"stallo":"riapertura"),n.bL=n.bR=t<8?.95:Jt(t,8,9,.95,.05),s.sep&&e.say("f3b","Vela riaperta ma ferma: frenandola a fondo l'hai mandata in stallo. Ora devo alzare le mani e gestire l'abbattuta.","")):(e.phase(t<12?"abbattuta":"volo dritto"),n.bL=n.bR=.05+zn(s),e.say("f3","Riaperta: la vela torna sopra e ti passa davanti. Frena l'abbattuta, poi mani su.","Frena l'abbattuta.")),n},goal(s){return[{ok:!s.ev.includes("stallo"),text:s.ev.includes("stallo")?"Stallo: troppo freno durante la frontale":"Riaperta senza stallo"},{ok:s.minPitch>-32,text:s.minPitch>-32?"Abbattuta contenuta":`Abbattuta di ${(-s.minPitch).toFixed(0)}\xB0: frenala`}]}},{id:"stallo",group:"inconvenienti",title:"Stallo",wing:"ena",dur:26,view:"lato",short:"Freni a fondo, stallo tenuto, uscita lenta e simmetrica, abbattuta frenata.",keys:["bL","bR"],mute:["stall","stallExit","prestall","surge","back","frontal"],variants:[{id:"colpo",title:"alzi le mani di colpo",opt:{abrupt:!0}},{id:"asimm",title:"rilasci un lato prima",opt:{asym:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05},r=e.v;if(t<3)return e.phase("preparazione"),e.say("s0","Stallo completo. Avvolgi i freni una volta, e preparati a tenerli gi\xF9 a lungo.","Avvolgi i freni."),n;if(r.tStall===void 0&&!s.sep)return e.phase("frenata"),n.bL=n.bR=Jt(t,3,7.5,.1,1),e.say("s1","Freni gi\xF9 progressivi, fino ai fianchi e oltre. La vela rallenta, il fruscio si spegne...","Freni gi\xF9, progressivi."),n;r.tStall===void 0&&(r.tStall=t);let a=t-r.tStall;return a<5?(e.phase("stallo"),n.bL=n.bR=1,e.say("s2","Stallo: la vela va indietro di colpo. Tieni i freni gi\xF9 a fondo, mani bloccate, e aspetta che si stabilizzi sopra di te.","Tieni gi\xF9, fermo.")):a<(i.abrupt?5.3:7)?(e.phase("uscita"),i.abrupt?(n.bL=n.bR=.05,e.say("s3a","Alzo le mani di colpo...","")):i.asym?(n.bL=Jt(a,5,5.6,1,.05),n.bR=Jt(a,5,7,1,.05),e.say("s3s","Rilascio prima il sinistro, il destro resta gi\xF9...","")):(n.bL=n.bR=a<6?Jt(a,5,6,1,.5):Jt(a,6,7,.5,.05),e.say("s3","Per uscire alza le mani insieme e lentamente: fino a met\xE0, poi del tutto.","Su insieme, lentamente."))):(e.phase(a<12?"abbattuta":"volo dritto"),i.asym&&a<9&&(n.bR=.05),n.bL=n.bR=.05+(i.abrupt?0:zn(s,.45)),i.abrupt?e.say("s4a","La vela riparte e ti passa davanti con forza: senza frenare l'abbattuta il bordo d'entrata pu\xF2 chiudersi.",""):i.asym?e.say("s4s","Rilasciando asimmetrico una met\xE0 riparte prima dell'altra: la vela gira e pu\xF2 entrare in vite.",""):e.say("s4","La vela riparte e ti passa davanti: un colpo deciso di freni per fermarla, poi rilascia.","Frena l'abbattuta.")),n},goal(s){return[{ok:s.stallT>2.5,text:s.stallT>2.5?`Stallo tenuto ${s.stallT.toFixed(0)} s`:"Tieni lo stallo finch\xE9 la vela \xE8 sopra di te"},{ok:!s.bad.length,text:s.bad.length?`Inconvenienti: ${s.bad.join(", ")}`:"Uscita pulita"},{ok:s.minPitch>-35,text:s.minPitch>-35?"Abbattuta frenata":`Abbattuta di ${(-s.minPitch).toFixed(0)}\xB0: frenala`}]}},{id:"paracadutale",group:"inconvenienti",title:"Stallo paracadutale",wing:"ena",dur:30,view:"lato",short:"Vela aperta ma ferma: riconoscerlo e uscire con l'acceleratore.",keys:["bB","bar","bL","bR"],mute:["bstall","deep","stallExit","surge"],variants:[{id:"freni",title:"tiri i freni per aiutarla",opt:{brakes:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05,bB:0,bar:0};return t<3?(e.phase("preparazione"),e.say("d0","Stallo paracadutale: la vela \xE8 aperta ma senza velocit\xE0. Succede con vele vecchie o bagnate, o rilasciando piano uno stallo in B. Qui lo provoco cos\xEC.","")):t<12?(e.phase("stallo in B"),n.bB=t<9?Jt(t,3,4.3,0,1):Jt(t,9,11.6,1,0),t>9&&e.say("d1","Rilascio le B lentamente...","")):t<18?(e.phase("paracadutale"),e.say("d2","Eccolo: la vela sopra la testa, gonfia, ma niente fruscio e niente velocit\xE0. Il vario segna cinque metri al secondo in gi\xF9.","Riconoscilo: niente fruscio."),i.brakes&&t>14&&(n.bL=n.bR=.5,e.say("d3b",'Se freni per "aiutarla" non fai che tenerla ferma: \xE8 ancora pi\xF9 stallata.',""))):s.sep?(e.phase("uscita"),n.bar=1,i.brakes&&t<22?(n.bL=n.bR=.5,e.say("d4b","Spingo l'acceleratore ma tengo i freni: la vela resta ferma. Con i freni tirati l'acceleratore non serve.","")):e.say("d4","Mani alte e spingi l'acceleratore: la vela riprende velocit\xE0 e riparte. In alternativa, spingi in avanti le A.","Mani su, acceleratore.")):(e.phase(t<24?"abbattuta":"volo dritto"),n.bL=n.bR=.05+zn(s),e.say("d5","Ripartita: frena l'abbattuta. E se ti succede sotto i cento metri, non fare niente: resta in posizione di atterraggio.","Frena l'abbattuta.")),n},goal(s){return[{ok:s.ev.includes("paracadutale"),text:s.ev.includes("paracadutale")?"Stallo paracadutale riconosciuto":"Non sei entrato in paracadutale: rilascia le B pi\xF9 piano"},{ok:s.endOk,text:s.endOk?"Ne sei uscito con l'acceleratore":"Sei rimasto in stallo: spingi l'acceleratore a mani alte"}]}},{id:"vite",group:"inconvenienti",title:"Vite negativa",wing:"ena",dur:22,view:"dietro",short:"Un freno solo, lento e a fondo: la vela ruota all'indietro. Mani su subito.",keys:["bL","bR"],mute:["spin","spin2","spinExit","surge","prestall"],variants:[{id:"tieni",title:"tieni gi\xF9 il freno",opt:{hold:!0}},{id:"due",title:"tiri anche l'altro freno",opt:{both:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05},r=e.v;if(t<3)return e.phase("preparazione"),e.say("v0","Vite negativa. Nasce a velocit\xE0 bassa, quando un freno solo viene tirato troppo e troppo in fretta.",""),n;if(r.tSpin===void 0&&!s.spin)return e.phase("rallenta"),n.bL=n.bR=Jt(t,3,5,.05,.45),t>5.5&&(n.bR=Jt(t,5.5,6,.45,1)),e.say("v1","Rallento con tutti e due i freni, poi tiro di colpo il destro a fondo.",""),n;r.tSpin===void 0&&(r.tSpin=t);let a=t-r.tSpin,o=i.hold?3.5:i.both?1.2:.6;return a<o?(e.phase("vite"),n.bL=i.both&&a>.6?1:.45,n.bR=1,e.say("v2","Vite: l'ala destra va indietro e la vela ruota su se stessa, il pilota resta sotto.",""),i.hold&&a>1.5&&e.say("v2h","Tenendo il freno la vela continua a girare: ogni giro decine di metri.",""),i.both&&a>.6&&e.say("v2b","Tirando anche l'altro freno la vite diventa uno stallo completo.","")):s.spin||s.sep||a<o+1.2?(e.phase("uscita"),n.bL=n.bR=s.sep&&a<o+3?1:.05,s.sep&&a>o+3&&(n.bL=n.bR=Jt(a,o+3,o+5,1,.05)),e.say("v3","Rilascia subito: mani su. La vela smette di girare e riparte in avanti.","Mani su, subito.")):(e.phase(a<o+6?"abbattuta":"volo dritto"),n.bL=n.bR=.05+zn(s),e.say("v4","Ora frena l'abbattuta, poi riprendi la rotta.","Frena l'abbattuta.")),n},goal(s){return[{ok:s.spinT<1.8,text:s.spinT<1.8?`Vite fermata in ${s.spinT.toFixed(1)} s`:`${s.spinT.toFixed(1)} s in vite: mani su subito`},{ok:s.minPitch>-40,text:s.minPitch>-40?"Abbattuta controllata":"Abbattuta forte: frenala"}]}},{id:"cravatta",group:"inconvenienti",title:"Cravatta",wing:"enc",dur:24,view:"dietro",short:"Punta incastrata nei cordini (EN-C): direzione, pompate lunghe, e se gira, emergenza.",keys:["aL","bL","bR","ws"],mute:["collapse","cravOpen","reopen","counter","overbrake"],trialInput:{crav:!0},variants:[{id:"niente",title:"non pompi",opt:{noPump:!0}}],pilot(s,t,e,i){let n={bL:.05,bR:.05,ws:0,aL:0,crav:!0};if(t<3)return e.phase("preparazione"),e.say("k0","Cravatta: dopo una grande chiusura la punta resta incastrata nei cordini. Capita di pi\xF9 sulle vele sportive come questa EN-C.",""),n;if(t<4.2&&(n.aL=.75,e.phase("chiusura")),s.cravL||s.kL>.05){if(t>3.15&&(e.phase(s.cravL?"cravatta":"riapertura"),n.ws=1,n.bR=.32,e.say("k1","La punta \xE8 nei cordini: la vela gira verso sinistra. Peso a destra e freno destro, deciso ma senza esagerare: rischi la vite.","Peso a destra, freno destro.")),t>5.5&&s.cravL&&!i.noPump){let r=(t-5.5)%1.5;n.bL=r<.6?Jt(r,0,.5,.05,.95):Jt(r,.6,1,.95,.05),e.say("k2","Pompa il freno sinistro: lungo, a fondo, e rilascia del tutto. Pi\xF9 volte.","Pompa a sinistra, lungo.")}i.noPump&&t>9&&e.say("k2n","Senza pompare la cravatta resta: la vela continua a girare. Se non si libera e sei basso, emergenza.","")}else t>4.5&&(e.phase("volo dritto"),n.bL=n.bR=.05+zn(s),e.say("k3","Liberata. Riprendi la rotta con dolcezza. Se non si fosse liberata: tira il cordino dello stabilo, e se gira e sei basso, emergenza.","Liberata."));return s.spin&&(n.bR=.05),n},goal(s){return[{ok:s.ev.includes("cravatta liberata"),text:s.ev.includes("cravatta liberata")?"Cravatta liberata pompando":"Cravatta non liberata: pompe lunghe e a fondo"},{ok:!s.ev.includes("vite"),text:s.ev.includes("vite")?"Vite: troppo freno sul lato aperto":"Nessuna vite"}]}}],ap=s=>nu.find(t=>t.id===s);var ga={x:1500,y:-500,z:1250,heading:20},Hn=60,lp={turbScale:0,field:{clouds:[]},diag:{},airAt(s,t,e,i,n){return n.u=0,n.v=0,n.w=0,n.turb=0,n.suck=0,n.rotor=0,n.wakeKind=0,n},vertical:()=>0,gustTip:()=>0,cloudDensity:()=>0},op={chiusura:"chiusura",frontale:"frontale",stallo:"stallo",vite:"vite",paracadutale:"stallo paracadutale",stalloB:"stallo in B",emergenza:"emergenza"},Vy={spirale:[],wingover:[],orecchie:[],stalloB:["stalloB"],chiusura:["chiusura"],frontale:["frontale"],stallo:["stallo"],paracadutale:["stalloB","paracadutale"],vite:["vite"],cravatta:["chiusura"]},Wy=["t","x","y","z","psi","phi","pitch","slip","kL","kR","kF","ears","sepK","kB","spin","reserve","reserveT","V","vz","n","unload","bL","bR","bar","ws","aL","aR","bB","earsOn","cravL","cravR","mode"];function Xy(s){let t=7;for(let e of s)t=(t*31+e.charCodeAt(0))%100003;return t}function ma(s,t){return{t:s.t,x:s.x,y:s.y,z:s.z,psi:s.psi,phi:s.phi,pitch:s.pitch,slip:s.slip||0,kL:s.kL,kR:s.kR,kF:s.kF,ears:s.ears,sepK:s.sepK,kB:s.kB,spin:s.spin,reserve:s.reserve,reserveT:s.reserveT,V:s.V,vz:s.vz,n:s.n,unload:s.unload||0,bL:t.bL||0,bR:t.bR||0,bar:t.bar||0,ws:t.ws||0,aL:t.aL||0,aR:t.aR||0,bB:t.bB||0,earsOn:s.earsOn?1:0,cravL:s.cravL?1:0,cravR:s.cravR?1:0,mode:s.mode}}function qy(s,t){let e={v:{},phaseNow:"",z0:t.z,psi0:t.psi,maxTurnV:0,phase(i){e.pending=i},commit(){!e.pending||e.pending===e.phaseNow||(s.phases.length&&t.t-s.phases[s.phases.length-1].t<.35?s.phases[s.phases.length-1].label=e.pending:s.phases.push({t:t.t,label:e.pending}),e.phaseNow=e.pending)},say(i,n,r=""){if(e.said[i])return;e.said[i]=!0;let a=typeof n=="function"?n():n;a&&s.says.push({t:t.t,key:i,text:a,cue:r})},maxTurn:()=>e.maxTurnV,said:{}};return e}function $y(s,t,e){let i=Re[e&&e.wing||t.wing],n=new cs(s.terrain,lp,s.sites,null);n.incidents=1,n.seed=4242+Xy(t.id+(e?e.id:""));let r=s.spot||ga;return n.reset(i,{x:r.x,y:r.y,h:r.z},r.heading),n.x=r.x,n.y=r.y,n.z=r.z,n}var Yy=9;function Zy(s,t){let e=s.takeoff,i=new cs(s.terrain,lp,s.sites,null);i.incidents=0,i.reset(t,e,s.heading??e.heading);let n=[],r={bL:.08,bR:.08,bar:0,ws:0};for(let a=0;a<=Yy*120&&i.state==="flying";a++)a%2===0&&n.push(ma(i,r)),i.step(1/120,r);return n}function cp(s,t,e){let i=Ky(s,t,e);if(!e.takeoff)return i.cut=0,i;let n=Zy(e,Re[i.wing]),r=n.length?n[n.length-1].t+1/Hn:0,a=o=>o.forEach(c=>{c.t+=r});return a(i.frames),a(i.phases),a(i.says),a(i.marks),a(i.events),i.frames=n.concat(i.frames),i.phases.unshift({t:0,label:"decollo"}),i.says.unshift({t:0,key:"to",text:`Decollo da ${e.takeoff.name}. Si va verso il mare davanti a Letojanni: le manovre si provano solo sopra l'acqua, con quota e spazio.`,cue:""},{t:r,key:"cut",text:"Dopo il trasferimento e un paio di termiche, siamo sopra la zona, a milleduecento metri.",cue:""}),i.cut=r,i.dur+=r,i}function Ky(s,t,e){let i=$y(e,s,t),n={lesson:s.id,variant:t?t.id:"",wing:i.wing.id,frames:[],phases:[],says:[],marks:[],dur:s.dur},r=qy(n,i),a=h=>u=>n.marks.push({t:i.t,type:h,side:typeof u=="number"?u:u&&u.side?u.side:0,why:u&&u.why});["collapse","frontal","reopen","stall","stallExit","spin","spinExit","cravatOpen","bstall","bstallExit","deepstall","ears"].forEach(h=>i.on(h,a(h)));let o=t&&t.opt||{},c=Math.round(s.dur*120),l={bL:0,bR:0,bar:0,ws:0};for(let h=0;h<=c&&i.state==="flying";h++){if(h%2===0){let u=s.pilot(i,i.t,r,o);r.commit(),l={bL:u.bL||0,bR:u.bR||0,bar:u.bar||0,ws:u.ws||0,aL:u.aL||0,aR:u.aR||0,bB:u.bB||0,ears:u.ears,crav:u.crav},n.frames.push(ma(i,l))}i.step(1/120,l),r.maxTurnV=Math.max(r.maxTurnV,Math.abs(vi(i.psi-r.psi0)))}return n.frames.push(ma(i,l)),n.events=i.events.map(h=>({t:h.t,type:h.type,side:h.side,k:h.k,why:h.why})),n.result=i.result,n.stats=su(n,s),n}function su(s,t){let e=s.frames,i=Re[s.wing],n=hi(i.dyn,"th",0),r=0,a=0,o=9,c=0,l=99,h=-99,u=0,d=0,f=0,p=0,v=0,g=1/Hn;for(let b of e)r=Math.max(r,-b.vz),a=Math.max(a,b.n),o=Math.min(o,b.n),c=Math.max(c,Math.abs(b.phi)/pt),l=Math.min(l,(b.pitch-n)/pt),h=Math.max(h,(b.pitch-n)/pt),b.ears>.6&&(u+=g),b.kB>.6&&(d+=g),b.sepK>.6&&!b.kB&&(f+=g),b.spin&&(p+=g),v=Math.max(v,Math.abs(vi(b.psi-e[0].psi))/pt);let m=[];for(let b of s.events||[])m.push(b.type);for(let b of s.marks||[])b.type==="cravatOpen"&&m.push("cravatta liberata");let x=Vy[t.id]||[],_=[...new Set((s.events||[]).filter(b=>!x.includes(b.type)&&op[b.type]).map(b=>op[b.type]+(b.why==="scarico"?" (ala esterna scarica)":"")))],M=e[e.length-1]||{};return{maxSink:r,maxG:a,minG:o,maxBank:c,minPitch:l,maxPitch:h,earsT:u,bstT:d,stallT:f,spinT:p,maxTurn:v,ev:m,bad:_,zLost:e.length?e[0].z-M.z:0,endOk:M.mode!=="paracadutale"&&M.mode!=="stallo"&&!M.spin}}function va(s,t,e={}){let i=s.frames;if(!i.length)return e;let n=Math.max(0,Math.min(i.length-2,Math.floor(t*Hn))),r=i[n],a=i[n+1]||r,o=Math.max(0,Math.min(1,t*Hn-n));for(let c of Wy){let l=r[c],h=a[c];if(typeof l!="number"){e[c]=o<.5?l:h;continue}c==="psi"?e[c]=l+vi(h-l)*o:c==="spin"||c==="reserve"||c==="earsOn"||c==="cravL"||c==="cravR"?e[c]=o<.5?l:h:e[c]=l+(h-l)*o}return e}var Tt=s=>document.getElementById(s),fs=["dietro","lato","alto"],hp={dietro:"da dietro",lato:"di lato",alto:"dall'alto"},xi={x:ga.x,y:ga.y,r:800},Jy={collapse:"chiusura",frontal:"frontale",stall:"stallo",spin:"vite",bstall:"stallo B",deepstall:"paracadutale",cravatOpen:"liberata"},ru=class{constructor(t){this.el=t,this.on=!0,this.until=0,this.minUntil=0,this.speaking=!1}setOn(t){this.on=t,t||this.cancel(!0)}cancel(t){Ge.cancel(),this.speaking=!1,this.until=0,this.minUntil=0,t||(this.el.textContent="",this.el.classList.remove("show"))}say(t,e=!0){let i=performance.now()/1e3;this.el.textContent=t,this.el.classList.add("show");let n=.8+t.length/14;this.minUntil=e?i+Math.min(n,.6+t.length/24):0,this.until=e?i+n*1.6:0,this.on?(this.speaking=!0,Ge.speak(t,{onend:()=>{this.speaking=!1}})):this.speaking=!1}busy(){let t=performance.now()/1e3;return t<this.minUntil||this.speaking&&t<this.until}},Ve={brake:"#7cc4ff",bar:"#ffd25a",riser:"#ff9f5a",B:"#c49bff",ears:"#7be3a6",ws:"#5fd6d0",phi:"#ffe7a0",n:"#ff8fb0",grid:"rgba(255,255,255,0.10)",txt:"rgba(238,243,248,0.7)"},au=class{constructor(t,e){this.cv=t,this.ctx=t.getContext("2d"),this.rec=null,this.user=null,this.trial=!1,this.static=document.createElement("canvas");let i=!1,n=a=>{let o=this.cv.getBoundingClientRect();return lt((a.clientX-o.left-this.X0)/(o.width-this.X0-8),0,1)*this.dur};t.addEventListener("pointerdown",a=>{!this.rec||this.trial||(a.preventDefault(),a.stopPropagation(),i=!0,t.setPointerCapture(a.pointerId),e(n(a),"start"))}),t.addEventListener("pointermove",a=>{i&&e(n(a),"move")});let r=a=>{i&&(i=!1,e(n(a),"end"))};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r)}set(t,e,i=!1){this.rec=t,this.lesson=e,this.trial=i,this.user=null,this.dur=Math.max(1,t.frames[t.frames.length-1].t);let n=new Set(e.keys||[]);for(let r of t.frames)for(let a of iu){let o=a.id==="ears"?r.earsOn:r[a.id];Math.abs(o||0)>.03&&n.add(a.id)}this.lanes=iu.filter(r=>n.has(r.id)),this.layout()}layout(){let t=this.cv.getBoundingClientRect(),e=Math.min(2,window.devicePixelRatio||1),i=window.innerHeight<560;this.LH=i?11:21,this.RH=i?16:32,this.TOP=i?13:17,this.X0=i?60:76;let n=this.TOP+this.lanes.length*this.LH+2*this.RH+6;this.cv.style.height=n+"px",this.W=Math.max(200,t.width||this.cv.parentElement.clientWidth||800),this.H=n;for(let r of[this.cv,this.static])r.width=Math.round(this.W*e),r.height=Math.round(n*e);this.dpr=e,this.drawStatic()}X(t){return this.X0+t/this.dur*(this.W-this.X0-8)}laneY(t){return this.TOP+t*this.LH}curve(t,e,i,n,r,a,o,c,l=1/0){if(!e.length)return;let h=this.W,u=Math.max(1,Math.floor(e.length/(h-this.X0))),d=g=>i==="ears"?g.earsOn:i==="phi"?g.phi/pt:g[i]||0,f=g=>a==="center"?n+r/2-lt(g,-1,1)*(r/2-1.5):a==="phi"?n+r/2-lt(g/110,-1,1)*(r/2-1.5):a==="n"?n+r-1-lt(g/4,0,1)*(r-3):n+r-1-lt(g,0,1)*(r-3);t.globalAlpha=c,t.strokeStyle=o,t.fillStyle=o,t.beginPath();let p=!0,v=0;for(let g=0;g<e.length;g+=u){let m=e[g];if(m.t>l)break;let x=this.X(m.t),_=f(d(m));p?(t.moveTo(x,_),p=!1):t.lineTo(x,_),v=x}(a==="brake"||a==="bar"||a==="riser"||a==="toggle")&&(t.lineTo(v,n+r-1),t.lineTo(this.X(e[0].t),n+r-1),t.closePath(),t.globalAlpha=c*.5,t.fill(),t.globalAlpha=c),t.lineWidth=1.8,t.stroke(),t.globalAlpha=1}drawStatic(){let t=this.static.getContext("2d");if(t.setTransform(this.dpr,0,0,this.dpr,0,0),t.clearRect(0,0,this.W,this.H),!this.rec)return;let e=this.rec,i=e.frames;t.font=`${this.LH<14?9:11}px system-ui`,t.textBaseline="middle";let n=e.phases;for(let h=0;h<n.length;h++){let u=n[h].t,d=h+1<n.length?n[h+1].t:this.dur,f=this.X(u),p=this.X(d);t.fillStyle=h%2?"rgba(255,255,255,0.05)":"rgba(255,255,255,0.11)",t.fillRect(f,1,p-f,this.TOP-3),t.save(),t.beginPath(),t.rect(f,0,p-f-2,this.TOP),t.clip(),t.fillStyle=Ve.txt,t.fillText(n[h].label,f+3,this.TOP/2),t.restore()}t.fillStyle="#ffd25a";for(let h of e.says)t.beginPath(),t.arc(this.X(h.t),this.TOP-2,2.2,0,Math.PI*2),t.fill();let r=this.trial?.32:1;this.lanes.forEach((h,u)=>{let d=this.laneY(u);t.fillStyle="rgba(0,0,0,0.18)",t.fillRect(this.X0,d,this.W-this.X0-8,this.LH-1),t.fillStyle=Ve.txt,t.fillText(h.label,4,d+this.LH/2);let f=h.id==="bB"?Ve.B:h.id==="ears"?Ve.ears:h.id==="ws"?Ve.ws:Ve[h.kind]||Ve.brake;h.kind==="center"&&(t.strokeStyle=Ve.grid,t.beginPath(),t.moveTo(this.X0,d+this.LH/2),t.lineTo(this.W-8,d+this.LH/2),t.stroke()),this.curve(t,i,h.id,d,this.LH-1,h.kind,f,r)});let a=this.TOP+this.lanes.length*this.LH+2,o=a+this.RH;t.fillStyle="rgba(0,0,0,0.25)",t.fillRect(this.X0,a,this.W-this.X0-8,this.RH-2),t.fillRect(this.X0,o,this.W-this.X0-8,this.RH-2),t.fillStyle=Ve.txt,t.fillText("inclinazione",4,a+this.RH/2),t.fillText("carico (g)",4,o+this.RH/2),t.strokeStyle=Ve.grid;let c=this.RH-2;for(let h of[-90,0,90]){let u=a+c/2-h/110*(c/2-1.5);t.setLineDash(h?[3,3]:[]),t.beginPath(),t.moveTo(this.X0,u),t.lineTo(this.W-8,u),t.stroke()}t.setLineDash([]);let l=o+c-1-1/4*(c-3);if(t.beginPath(),t.moveTo(this.X0,l),t.lineTo(this.W-8,l),t.stroke(),this.curve(t,i,"phi",a,c,"phi",Ve.phi,this.trial?.3:1),this.curve(t,i,"n",o,c,"n",Ve.n,this.trial?.3:1),e.cut){let h=this.X(e.cut);t.strokeStyle="rgba(159,232,255,0.9)",t.setLineDash([3,3]),t.beginPath(),t.moveTo(h,0),t.lineTo(h,this.H),t.stroke(),t.setLineDash([]),t.fillStyle="#9fe8ff",t.fillText("\u23E9",h+2,this.TOP+6)}t.fillStyle="#ff6b62";for(let h of e.marks){let u=Jy[h.type];if(!u)continue;let d=this.X(h.t);t.beginPath(),t.moveTo(d,a+1),t.lineTo(d-4,a-5),t.lineTo(d+4,a-5),t.closePath(),t.fill(),this.trial||t.fillText(u,d+5,a+6)}this.yP=a,this.yN=o}draw(t,e){let i=this.ctx;if(i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,this.cv.width,this.cv.height),!this.rec)return;i.drawImage(this.static,0,0),i.setTransform(this.dpr,0,0,this.dpr,0,0),e&&e.length&&(this.lanes.forEach((r,a)=>{let o=r.id==="bB"?Ve.B:r.id==="ears"?Ve.ears:r.id==="ws"?Ve.ws:Ve[r.kind]||Ve.brake;this.curve(i,e,r.id,this.laneY(a),this.LH-1,r.kind,o,1,t)}),this.curve(i,e,"phi",this.yP,this.RH-2,"phi",Ve.phi,1,t),this.curve(i,e,"n",this.yN,this.RH-2,"n",Ve.n,1,t));let n=this.X(Math.min(t,this.dur));i.strokeStyle="#ffffff",i.lineWidth=1.5,i.beginPath(),i.moveTo(n,0),i.lineTo(n,this.H),i.stroke(),i.fillStyle="rgba(255,255,255,0.95)",i.font="600 10px system-ui",i.textBaseline="top",i.fillText(t.toFixed(1)+" s",Math.min(n+3,this.W-34),this.H-11)}},ic=class{constructor(t){this.cam=t,this.tlp=null,this.yaw=null}reset(){this.tlp=null,this.yaw=null}place(t,e,i,n,r,a={yaw:0,pitch:0,k:1},o){let c=this.cam;this.tlp||(this.tlp=e.clone(),this.yaw=i),this.tlp.lerp(e,1-Math.exp(-r/(t==="alto"?.7:.3))),this.yaw+=vi(i-this.yaw)*(1-Math.exp(-r/.22));let l=new U(0,1,0);if(c.up.copy(l),t==="dietro"){let h=this.yaw+a.yaw,u=.12+a.pitch,d=25*a.k,f=new U(Math.sin(h),0,-Math.cos(h));c.position.copy(e).addScaledVector(f,-d*Math.cos(u)).add(new U(0,d*Math.sin(u),0)),up(c.position,o),c.lookAt(e.clone().addScaledVector(f,4))}else if(t==="lato"){let h=n+Math.PI/2+a.yaw,u=.06+a.pitch,d=34*a.k,f=new U(Math.sin(h),0,-Math.cos(h));c.position.copy(this.tlp).addScaledVector(f,d*Math.cos(u)).add(new U(0,d*Math.sin(u),0)),up(c.position,o),c.lookAt(this.tlp)}else{let h=65*a.k;c.position.copy(this.tlp).add(new U(0,h,0)),c.up.set(Math.sin(n+a.yaw),0,-Math.cos(n+a.yaw)),c.lookAt(this.tlp),c.up.copy(l)}}};function up(s,t){let e=Math.max(t.height(s.x,-s.z),0)+3;s.y<e&&(s.y=e)}var xa=class{constructor(t,e,i=4e3){this.max=i,this.pos=new Float32Array(i*3),this.geo=new he,this.geo.setAttribute("position",new me(this.pos,3)),this.geo.setDrawRange(0,0),this.line=new Us(this.geo,new Ai({color:t,transparent:!0,opacity:e,depthWrite:!1})),this.line.frustumCulled=!1,this.line.renderOrder=8,this.n=0}setFrames(t,e=1){let i=Math.max(1,Math.ceil(t.length/this.max)),n=0;for(let r=0;r<t.length&&n<this.max;r+=i){let a=t[r];this.pos[n*3]=a.x,this.pos[n*3+1]=a.z+e,this.pos[n*3+2]=-a.y,n++}this.n=n,this.step=i,this.frames=t,this.t0=t.length?t[0].t:0,this.geo.attributes.position.needsUpdate=!0,this.geo.setDrawRange(0,n),this.geo.computeBoundingSphere()}upTo(t,e=0){if(!this.frames)return;let i=t-this.t0;if(i<0){this.geo.setDrawRange(0,0);return}let n=Math.min(this.n,Math.ceil(i*Hn/this.step)+1),r=e>0?Math.max(0,Math.floor((i-e)*Hn/this.step)):0;this.geo.setDrawRange(r,Math.max(0,n-r))}push(t,e,i){this.n>=this.max||(this.pos[this.n*3]=t,this.pos[this.n*3+1]=i+1,this.pos[this.n*3+2]=-e,this.n++,this.geo.attributes.position.needsUpdate=!0,this.geo.setDrawRange(0,this.n))}clear(){this.n=0,this.frames=null,this.geo.setDrawRange(0,0)}};function jy(){let s=new we,t=new le({color:16053490,roughness:.5}),e=new le({color:14170156,roughness:.5}),i=new le({color:2765888,roughness:.4}),n=new kt(new je(2.4,.9,7.5),t);n.position.y=.3;let r=new kt(new Fr(1.25,2.4,4),t);r.rotation.set(-Math.PI/2,Math.PI/4,0),r.scale.set(1,1,.55),r.position.set(0,.3,-4.9);let a=new kt(new je(2.45,.2,7.55),e);a.position.y=.55;let o=new kt(new je(1.8,1.1,2.2),t);o.position.set(0,1.25,.8);let c=new kt(new je(1.82,.45,2),i);c.position.set(0,1.4,.8),s.add(n,r,a,o,c);let l=new kt(new Hi(3,14),new ji({color:16777215,transparent:!0,opacity:.35,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.set(0,.05,10.5),s.add(l);let h=new le({color:16742938,roughness:.4,emissive:4200448});for(let u=0;u<6;u++){let d=u/6*Math.PI*2,f=new kt(new Qi(1.1,10,8),h);f.position.set(Math.cos(d)*60,.4,Math.sin(d)*60),s.add(f)}return s.scale.setScalar(1.6),s}var nc=class{constructor(t){this.ctx=t,this.lesson=null,this.variant=null,this.rec=null,this.base=null,this.cache=new Map,this.t=0,this.speed=.5,this.playing=!1,this.view="dietro",this.pip=!t.isTouch,this.sayIdx=0,this.markIdx=0,this.trial=null,this.pose={input:{}},this.narr=new ru(Tt("sc-say")),this.narr.setOn(t.coach.mode==="voce"),this.score=new au(Tt("sc-canvas"),(e,i)=>this.onSeek(e,i)),this.cams={main:new ic(t.camera)},this.pipCams=fs.map(()=>new ke(55,16/9,.3,2e5)),this.pipRigs=this.pipCams.map(e=>new ic(e)),this.trailAll=new xa(16777215,.22),this.trailNow=new xa(16762949,.95),this.trailUser=new xa(8176895,.95),t.scene.add(this.trailAll.line,this.trailNow.line,this.trailUser.line),this.showTrails(!1),this.ghost=null,this.boat=jy(),this.boat.position.set(xi.x,.2,-xi.y),this.boat.visible=!1,t.scene.add(this.boat),this.buildUI(),window.addEventListener("resize",()=>{this.rec&&this.score.layout()})}buildUI(){let t=Tt("sc-groups");t.innerHTML="";for(let n of rp){let r=document.createElement("section");r.innerHTML=`<label>${n.label}</label>`;let a=document.createElement("div");a.className="sc-cards";for(let o of nu.filter(c=>c.group===n.id)){let c=document.createElement("button");c.className="sc-card",c.innerHTML=`<b>${o.title}</b><small>${o.short}</small>${o.wing==="enc"?"<i>EN-C</i>":""}`,c.onclick=()=>this.begin(o.id),a.appendChild(c)}r.appendChild(a),t.appendChild(r)}Tt("sc-list-close").onclick=()=>this.closeList();let e=(n,r,a,o)=>{let c=Tt(n);c.innerHTML="";for(let[l,h]of r){let u=document.createElement("button");u.textContent=h,u.dataset.v=l,u.className=String(l)===String(a)?"on":"",u.onclick=()=>{[...c.children].forEach(d=>d.classList.toggle("on",d===u)),o(l)},c.appendChild(u)}};e("sc-views",fs.map(n=>[n,hp[n]]),this.view,n=>this.setView(n)),e("sc-speeds",[[.25,"\xD7\xBC"],[.5,"\xD7\xBD"],[1,"\xD71"]],this.speed,n=>this.setSpeed(+n)),Tt("sc-pip").onclick=()=>{this.pip=!this.pip,this.syncButtons()},Tt("sc-voice").onclick=()=>{this.narr.setOn(!this.narr.on),this.syncButtons()},Tt("sc-play").onclick=()=>this.togglePlay(),Tt("sc-restart").onclick=()=>{this.seek(0),this.playing=!0,this.syncButtons()},Tt("sc-exit").onclick=()=>this.inManeuver()?this.endTrial("stop"):this.exit(),Tt("sc-try").onclick=()=>this.inManeuver()?this.endTrial("stop"):this.trial?this.backToDemo():this.startTrial(),Tt("sc-other").onclick=()=>{this.exit(!0),this.openList()},Tt("sr-again").onclick=()=>this.retry(),Tt("sr-fly").onclick=()=>this.keepFlying(),Tt("sc-go").onclick=()=>this.beginManeuver(),Tt("sr-demo").onclick=()=>{Tt("sc-result").classList.add("hidden"),this.backToDemo()},Tt("sr-list").onclick=()=>{Tt("sc-result").classList.add("hidden"),this.exit(!0),this.openList()},window.addEventListener("keydown",n=>this.onKey(n));let i=(n,r,a)=>{let o=Tt(n),c=h=>{h.preventDefault(),h.stopPropagation(),this.ctx.input.analog[r]=a,o.classList.add("active")},l=()=>{this.ctx.input.analog[r]=0,o.classList.remove("active")};o.addEventListener("pointerdown",c),o.addEventListener("pointerup",l),o.addEventListener("pointercancel",l),o.addEventListener("pointerleave",l)};i("sc-tal","aL",.7),i("sc-tar","aR",.7),i("sc-tb","bB",1),Tt("sc-tears").onclick=()=>this.ctx.flight().toggleEars()}onKey(t){if(this.trial&&t.code==="KeyI"&&!t.repeat){this.beginManeuver();return}if(!this.active||this.trial||t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="SELECT"))return;let e=t.code;e==="Space"?(t.preventDefault(),this.togglePlay()):e==="ArrowLeft"?(t.preventDefault(),this.seek(this.t-2)):e==="ArrowRight"?(t.preventDefault(),this.seek(this.t+2)):e==="Digit1"||e==="Digit2"||e==="Digit3"?this.setView(fs[+e.slice(-1)-1]):e==="KeyC"||e==="KeyV"?this.setView(fs[(fs.indexOf(this.view)+1)%fs.length]):e==="Escape"&&this.exit()}syncButtons(){Tt("sc-play").textContent=this.playing?"\u275A\u275A":"\u25B6",Tt("sc-pip").classList.toggle("on",this.pip),Tt("sc-voice").classList.toggle("on",this.narr.on),Tt("sc-voice").textContent=this.narr.on?"voce":"testo",[...Tt("sc-views").children].forEach(t=>t.classList.toggle("on",t.dataset.v===this.view)),[...Tt("sc-speeds").children].forEach(t=>t.classList.toggle("on",+t.dataset.v===this.speed)),Tt("sc-pips").classList.toggle("hidden",!this.pip),Tt("sc-try").textContent=this.trial?"Fine prova":"Prova tu",Tt("sc-go").classList.toggle("hidden",!this.trial||this.inManeuver()),Tt("sc-zone").classList.toggle("hidden",!this.trial||this.inManeuver()),Tt("school").classList.toggle("trial",!!this.trial),document.body.classList.toggle("sctrial",!!this.trial),requestAnimationFrame(()=>{let t=document.querySelector(".sc-bottom");t&&document.documentElement.style.setProperty("--scb",Math.round(t.getBoundingClientRect().height+16)+"px")}),Tt("sc-exit").textContent=this.inManeuver()?"Interrompi":"Esci"}openList(){this.ctx.onOpenList(),Tt("sc-list").classList.remove("hidden")}closeList(){Tt("sc-list").classList.add("hidden"),this.ctx.onCloseList()}record(t){let e=this.lesson.id+"/"+(t?t.id:"")+"/"+this.ctx.takeoff().site.id+this.ctx.takeoff().heading;if(!this.cache.has(e)){let i=this.ctx.takeoff(),n=cp(this.lesson,t,{terrain:this.ctx.terrain,sites:this.ctx.sites,spot:ga,takeoff:i.site,heading:i.heading});this.cache.set(e,n)}return this.cache.get(e)}begin(t,e=""){Tt("sc-list").classList.add("hidden"),this.lesson=ap(t),this.view=this.lesson.view||"dietro",this.base=this.record(null),this.active=!0,this.boat.visible=!0,this.ctx.onEnter(),Tt("school").classList.remove("hidden"),Tt("sc-name").textContent=this.lesson.title,this.buildVariants(),this.setVariant(e)}buildVariants(){let t=Tt("sc-vars");t.innerHTML="";let e=[{id:"",title:"la dimostrazione"},...this.lesson.variants||[]];for(let i of e){let n=document.createElement("button");n.className="chip",n.dataset.v=i.id,n.textContent=i.id?"\u2026"+i.title:i.title,n.onclick=()=>this.setVariant(i.id),t.appendChild(n)}}setVariant(t){let e=(this.lesson.variants||[]).find(r=>r.id===t)||null;this.variant=e,this.rec=e?this.record(e):this.base,[...Tt("sc-vars").children].forEach(r=>r.classList.toggle("on",r.dataset.v===(t||""))),Tt("sc-variant").textContent=e?"cosa succede se "+e.title:"",this.ctx.ensureWing(Re[this.rec.wing]),this.score.set(this.rec,this.lesson);let i=this.rec.frames.filter(r=>r.t>=(this.rec.cut||0));this.trailAll.setFrames(i),this.trailNow.setFrames(i),this.h0=i.length?i[0].psi:0,this.trailUser.clear(),this.showTrails(!0),this.trailUser.line.visible=!1,this.cams.main.reset(),this.pipRigs.forEach(r=>r.reset()),this.ctx.rig.yawOff=0,this.ctx.rig.pitchOff=0,this.ctx.rig.dist=24;let n=0;if(e&&this.rec.wing===this.base.wing){let r=this.base.frames,a=this.rec.frames;for(let o=0;o<Math.min(r.length,a.length);o++){let c=r[o],l=a[o];if(Math.abs(c.bL-l.bL)+Math.abs(c.bR-l.bR)+Math.abs(c.ws-l.ws)+Math.abs(c.bB-l.bB)+Math.abs(c.bar-l.bar)+Math.abs(c.aL-l.aL)>.02){n=Math.max(0,c.t-4);break}}}this.seek(n),this.playing=!0,this.syncButtons()}setView(t){this.view=t,this.cams.main.reset(),this.ctx.rig.yawOff=0,this.ctx.rig.pitchOff=0,this.ctx.rig.dist=24,this.syncButtons()}setSpeed(t){this.speed=t,this.trial&&this.ctx.setTrialSpeed(t),this.syncButtons()}togglePlay(){this.rec&&(!this.playing&&this.t>=this.score.dur-.05&&this.seek(0),this.playing=!this.playing,this.playing||this.narr.cancel(!0),this.syncButtons())}onSeek(t,e){e==="start"&&(this.wasPlaying=this.playing,this.playing=!1),this.seek(t),e==="end"&&(this.playing=this.wasPlaying,this.syncButtons())}seek(t){let e=Math.abs(t-this.t)>.5;this.t=lt(t,0,this.score.dur),e&&(this.cams.main.reset(),this.pipRigs.forEach(n=>n.reset())),this.narr.cancel(!0),this.sayIdx=this.rec.says.findIndex(n=>n.t>=this.t-1e-6),this.sayIdx<0&&(this.sayIdx=this.rec.says.length);let i=this.rec.says.filter(n=>n.t<this.t-1e-6).pop();Tt("sc-say").textContent=i?i.text:"",this.markIdx=this.rec.marks.findIndex(n=>n.t>=this.t),this.markIdx<0&&(this.markIdx=this.rec.marks.length),this.syncButtons()}showTrails(t){this.trailsOn=t,this.trailAll.line.visible=t,this.trailNow.line.visible=t}trailsFor(t){if(!this.trailsOn)return;let e=!!this.trial;this.trailAll.line.visible=t==="alto",this.trailNow.line.visible=!e,e||this.trailNow.upTo(this.tNow||0,t==="alto"?0:t==="lato"?10:.01),e&&(this.trailUser.line.visible=t!=="dietro")}poseFrom(t){let e=this.pose;return Object.assign(e,t),e.input={bL:t.bL,bR:t.bR,bar:t.bar,bB:t.bB,aL:t.aL,aR:t.aR},e.wing=Re[this.rec.wing],e}canopyCenter(t){return t.att.updateMatrixWorld(!0),t.att.localToWorld(new U(0,(this.ctx.glider().wing.lines||7)*.5,0))}updateDemo(t){if(!this.rec)return;let e=this.ctx;if(this.playing){let u=this.rec.says[this.sayIdx],d=u&&this.t+t*this.speed>=u.t&&this.narr.busy();for(d||(this.t+=t*this.speed),Tt("school").classList.toggle("waiting",!!d);this.sayIdx<this.rec.says.length&&this.rec.says[this.sayIdx].t<=this.t;){let f=this.rec.says[this.sayIdx++];if(!this.narr.busy())this.narr.say(f.text);else{this.sayIdx--;break}}for(;this.markIdx<this.rec.marks.length&&this.rec.marks[this.markIdx].t<=this.t;){let f=this.rec.marks[this.markIdx++];(f.type==="collapse"||f.type==="frontal")&&e.vario.flap()}this.t>=this.score.dur&&(this.t=this.score.dur,this.playing=!1,this.syncButtons())}this.fov(!0),this.viewOffset(!0);let i=va(this.rec,this.t),n=this.poseFrom(i),r=e.glider();r.update(n),e.shadow().update(n,e.terrain,e.sky.sunDir);let a=this.canopyCenter(r),o=e.rig,c=this.t<(this.rec.cut||0)?0:1;c!==this.seg&&(this.seg=c,this.cams.main.reset(),this.pipRigs.forEach(u=>u.reset()));let l=c?this.h0:this.rec.frames[0].psi;this.cams.main.place(this.view,a,n.psi,l,t,{yaw:o.yawOff,pitch:o.pitchOff,k:o.dist/24},e.terrain),this.pip&&this.placePips(a,n.psi,l,t),this.tNow=this.t,this.trailsFor(this.view),this.score.draw(this.t),this.readout(n),e.showPilot({bL:i.bL,bR:i.bR,bar:i.bar,ws:i.ws,aL:i.aL,aR:i.aR,bB:i.bB,ears:!!i.earsOn},Re[this.rec.wing].dyn.bStall);let h=this.rec.phases.filter(u=>u.t<=this.t+1e-6).pop();Tt("sc-phase").textContent=h?h.label:"",e.vario.setRate(0),e.vario.setFlight(i.V,Re[this.rec.wing].vtrim,"normale")}placePips(t,e,i,n,r){let a=r&&this.view==="dietro"?["lato","alto"]:fs.filter(c=>c!==this.view);a.forEach((c,l)=>{let h=this.pipRigs[l];h.view!==c&&(h.reset(),h.view=c),h.place(c,t,e,i,n,{yaw:0,pitch:0,k:1},this.ctx.terrain)});let o=Tt("sc-pips").children;a.forEach((c,l)=>{o[l].textContent=hp[c]})}renderPips(t,e){if(!this.pip||!this.active)return;let i=[...Tt("sc-pips").children],n=window.innerHeight;t.setScissorTest(!0),i.forEach((r,a)=>{let o=r.getBoundingClientRect();if(o.width<10)return;let c=this.pipCams[a];this.trailsFor(this.pipRigs[a].view),c.aspect=o.width/o.height,c.updateProjectionMatrix(),t.setViewport(o.left,n-o.bottom,o.width,o.height),t.setScissor(o.left,n-o.bottom,o.width,o.height),t.render(e,c)}),t.setScissorTest(!1),t.setViewport(0,0,window.innerWidth,n),this.trailsFor(this.trial&&this.view==="dietro"?"dietro":this.view)}readout(t){let e=t.vz;Tt("sc-read").innerHTML=`<span><b>${Math.round(Math.abs(t.phi)/pt)}\xB0</b> inclinazione</span><span><b>${t.n.toFixed(1)}</b> g</span><span><b class="${e<-4?"dn":e>.3?"up":""}">${(e>0?"+":"")+e.toFixed(1)}</b> m/s</span><span><b>${Math.round(t.V*3.6)}</b> km/h</span><span><b>${Math.round(t.z)}</b> m</span>`+(t.mode&&t.mode!=="normale"?`<span class="mode">${t.mode==="stalloB"?"stallo in B":t.mode}</span>`:"")}exit(t){this.narr.cancel(),this.active=!1,this.playing=!1,this.rec=null,this.boat.visible=!1,this.trial&&this.stopTrialFlight(),this.showTrails(!1),this.trailUser.line.visible=!1,Tt("school").classList.add("hidden"),Tt("sc-result").classList.add("hidden"),this.fov(!1),this.viewOffset(!1),this.ctx.onExit(t)}backToDemo(){this.trial&&this.stopTrialFlight(),this.ctx.onEnter(),Tt("school").classList.remove("hidden"),this.setVariant(this.variant?this.variant.id:"")}startTrial(){let t=this.lesson;this.narr.cancel(),this.rec=this.base,this.variant=null,[...Tt("sc-vars").children].forEach(e=>e.classList.toggle("on",e.dataset.v==="")),Tt("sc-variant").textContent="prova guidata",Tt("sc-result").classList.add("hidden"),this.ghostRemove(),this.ctx.startTrialFlight(t,Re[t.wing]),this.trial={phase:"trasferimento",frames:[],marks:[],t0:0,nextRec:0,sayIdx:0,lastT:0,crav:!1,told:{}},this.ctx.coach.school=null,this.showTrails(!1),this.trailUser.clear(),this.trailUser.line.visible=!1,this.view="dietro",this.cams.main.reset(),this.setTransfer(!0),this.narr.say(`Prova guidata: ${t.title.toLowerCase()}. Decolla e porta la vela sopra la zona delle manovre, sul mare davanti a Letojanni, dove c'\xE8 la barca. Ti servono almeno ${this.needAlt()} metri sull'acqua.`,!1)}needAlt(){return Math.max(350,Math.ceil((this.base.stats.zLost+200)/50)*50)}inZone(t){return Math.hypot(t.x-xi.x,t.y-xi.y)<xi.r}inManeuver(){return!!this.trial&&this.trial.phase==="manovra"}setTransfer(t){Tt("school").classList.toggle("transfer",t),this.ctx.setTrialHud(t),t&&(this.viewOffset(!1),this.ctx.setGhost(null)),this.syncButtons()}maneuverRec(){let t=this.base;if(t._man)return t._man;let e=t.cut||0,i=n=>n.filter(r=>r.t>=e-1e-6).map(r=>({...r,t:r.t-e}));return t._man={lesson:t.lesson,wing:t.wing,cut:0,frames:i(t.frames),phases:i(t.phases),says:i(t.says).filter(n=>n.key!=="cut"),marks:i(t.marks),stats:t.stats},t._man}ghostRemove(){this.ghost&&(this.ctx.scene.remove(this.ghost.root),this.ghost.dispose(),this.ghost=null)}xfFrame(t){let e=this.xf,i=t.x-e.p0.x,n=t.y-e.p0.y,r=Math.cos(e.d),a=Math.sin(e.d);return{...t,x:e.c0.x+i*r+n*a,y:e.c0.y-i*a+n*r,z:e.c0.z+(t.z-e.p0.z),psi:t.psi+e.d}}beginManeuver(){let t=this.trial,e=this.ctx.flight();if(!t||t.phase==="manovra")return;if(!this.inZone(e)||e.agl<this.needAlt()){this.narr.say(this.inZone(e)?`Sei troppo basso: ${Math.round(e.agl)} metri, ne servono ${this.needAlt()}. Cerca una termica.`:"Prima porta la vela sopra la zona delle manovre, sul mare.",!1);return}let i=this.lesson,n=this.maneuverRec(),r=n.frames[0];this.xf={p0:r,c0:{x:e.x,y:e.y,z:e.z},d:vi(e.psi-r.psi)},this.man=n,Object.assign(t,{phase:"manovra",t0:e.t,frames:[],marks:[],nextRec:0,lastT:0,sayIdx:0,crav:!1}),this.score.set(n,i,!0),this.ghost=new er(Re[i.wing],{ghost:!0}),this.ctx.scene.add(this.ghost.root),this.ctx.coach.school={mute:new Set(i.mute||[])},this.trailAll.setFrames(n.frames.map(a=>this.xfFrame(a))),this.showTrails(!0),this.trailNow.line.visible=!1,this.trailUser.clear(),this.trailUser.line.visible=!0,this.ctx.setTrialSpeed(this.speed),this.setTransfer(!1),this.cams.main.reset()}viewOffset(t){let e=this.ctx.camera;if(!t){e.view&&e.view.enabled&&e.clearViewOffset();return}let i=window.innerWidth,n=window.innerHeight,r=document.querySelector(".sc-bottom"),a=r?r.getBoundingClientRect().top:n,o=Math.round(Math.max(0,n/2-(50+a)/2));(!e.view||!e.view.enabled||e.view.offsetY!==o||e.view.fullWidth!==i||e.view.fullHeight!==n)&&e.setViewOffset(i,n,0,o,i,n)}fov(t){let e=t?window.innerHeight<560?86:62:this.ctx.userFov();this.fovNow!==e&&(this.fovNow=e,this.ctx.rig.setHFov(e))}trialCamera(t,e,i){if(!this.trial)return!1;if(!this.inManeuver())return this.fov(!1),this.viewOffset(!1),!1;this.fov(this.view!=="dietro"),this.viewOffset(!0);let n=this.canopyCenter(e),r=this.xf?this.man.frames[0].psi+this.xf.d:t.psi;return this.pip&&this.placePips(n,t.psi,r,i,!0),this.view==="dietro"?!1:(this.cams.main.place(this.view,n,t.psi,r,i,{yaw:this.ctx.rig.yawOff,pitch:this.ctx.rig.pitchOff,k:this.ctx.rig.dist/24},this.ctx.terrain),!0)}updateTrial(t){let e=this.trial;if(!e)return;if(e.phase!=="manovra")return this.updateTransfer(t);let i=this.man,n=t.t-e.t0;n<e.lastT-.01&&(e.frames=e.frames.filter(f=>f.t<=n),e.nextRec=n,this.trailUser.n=Math.min(this.trailUser.n,Math.floor(e.frames.length/6))),e.lastT=n;let r=!!(t.cravL||t.cravR);for(e.crav&&!r&&e.marks.push({type:"cravatOpen",t:n}),e.crav=r;e.nextRec<=n;){let f=ma(t,t.input||{});f.t=e.nextRec,e.frames.push(f),e.frames.length%6===0&&this.trailUser.push(t.x,t.y,t.z),e.nextRec+=1/Hn}let a=this.score.dur,o=this.xfFrame(va(i,Math.min(n,a))),c=Re[i.wing];Object.assign(this.pose,o),this.pose.input={bL:o.bL,bR:o.bR,bar:o.bar,bB:o.bB,aL:o.aL,aR:o.aR},this.pose.wing=c,this.ghost.update(this.pose),this.ghost.root.visible=n<=a;let l=va(i,Math.min(n+.25,a)),h=t.input||{};this.ctx.setGhost(n<=a?{bL:l.bL,bR:l.bR,bar:l.bar,ws:l.ws,aL:l.aL,aR:l.aR,bB:l.bB,ears:!!l.earsOn}:null);let u=[];for(Math.abs(l.ws)>.3&&u.push(`peso ${l.ws>0?"a destra":"a sinistra"}${Math.abs((h.ws||0)-l.ws)<.35?" \u2713":""}`),l.aL>.3&&u.push("A sinistra gi\xF9"+((h.aL||0)>.3?" \u2713":"")),l.aR>.3&&u.push("A destra gi\xF9"+((h.aR||0)>.3?" \u2713":"")),l.bB>.3&&u.push("B gi\xF9"+((h.bB||0)>.5?" \u2713":"")),l.earsOn!==(t.earsOn?1:0)&&u.push(l.earsOn?"orecchie dentro (O)":"orecchie fuori (O)"),Tt("sc-todo").textContent=u.join(" \xB7 ");e.sayIdx<i.says.length&&i.says[e.sayIdx].t<=n;){let f=i.says[e.sayIdx++];f.cue&&this.narr.say(f.cue,!1)}let d=i.phases.filter(f=>f.t<=n+1e-6).pop();Tt("sc-phase").textContent=d?d.label:"",this.score.draw(n,e.frames),this.readout(t),this.trailsFor(this.view),n>a+1.5?this.endTrial("end"):t.agl<120&&this.endTrial("low")}updateTransfer(t){let e=this.trial,i=Math.hypot(t.x-xi.x,t.y-xi.y),n=this.needAlt(),r=Math.round(t.agl),a=i<xi.r,o=a&&t.agl>=n,c=(Math.atan2(xi.x-t.x,xi.y-t.y)/pt+360)%360,l=["N","NE","E","SE","S","SO","O","NO"];Tt("sc-zone").innerHTML=a?o?`Sopra la zona, <b>${r} m</b> sul mare: quando sei pronto, <b>Inizia</b> (tasto I)`:`Sopra la zona ma basso: <b>${r} m</b>, ne servono ${n}`:`Zona manovre a <b>${(i/1e3).toFixed(1)} km</b> verso ${l[Math.round(c/45)%8]} \xB7 quota sul suolo <b>${r} m</b> (sul mare ne servono ${n})`,Tt("sc-go").disabled=!o,o&&!e.told.ok&&(e.told.ok=!0,this.narr.say("Sei sopra la zona e hai quota. Guarda sotto e intorno, poi, quando sei pronto, inizia la manovra.",!1)),a&&!o&&!e.told.low&&(e.told.low=!0,this.narr.say(`Sei sopra la zona, ma ti servono ${n} metri. Torna verso il costone a prendere una termica.`,!1)),a||(e.told.ok=!1),Tt("sc-phase").textContent=e.phase==="libero"?"volo libero":"trasferimento"}endTrial(t){let e=this.trial;if(!e||e.phase!=="manovra")return;let i=this.lesson,n=this.ctx.flight(),r=n.events.filter(m=>m.t>=e.t0-.01),a={lesson:i.id,wing:n.wing.id,frames:e.frames,events:r,marks:e.marks,phases:[],says:[]},o=su(a,i),c=i.goal(o),l=i.keys||["bL","bR"],h=l.map(()=>({e:0,n:0}));for(let m of e.frames){if(m.t>this.score.dur)break;let x=va(this.man,m.t);l.forEach((_,M)=>{let b=_==="ears"?m.earsOn:m[_]||0,T=_==="ears"?x.earsOn:x[_]||0;Math.max(Math.abs(b),Math.abs(T))<.06||(h[M].e+=Math.min(1,Math.abs(b-T)/(_==="ws"?2:1)),h[M].n++)})}let u=h.filter(m=>m.n>0),d=u.length?Math.round(100*u.reduce((m,x)=>m+(1-Math.min(1,x.e/x.n/.45)),0)/u.length):0,f=c.every(m=>m.ok),p=t==="low"?"Troppo vicino all'acqua: prova interrotta.":t==="landed"?"Sei arrivato in acqua.":t==="stop"?"Prova interrotta.":"",v=f&&t==="end";Tt("sr-title").textContent=v?`${i.title}: riuscita`:`${i.title}: da rivedere`,Tt("sr-title").className=v?"verdict top":"verdict warn",Tt("sr-list-items").innerHTML=(p?`<div class="ko">${p}</div>`:"")+c.map(m=>`<div class="${m.ok?"ok":"ko"}">${m.ok?"\u2713":"\u2717"} ${m.text}</div>`).join("")+`<div class="${d>75?"ok":"ko"}">Aderenza allo spartito: ${d}%</div><div>${Math.round(n.agl)} m sul mare, ${Math.round(Math.hypot(n.x-xi.x,n.y-xi.y))} m dal centro della zona</div>`,e.phase="libero",e.told={},this.ghostRemove(),this.ctx.coach.school=null,Tt("sc-todo").textContent="",this.setTransfer(!0);let g=this.inZone(n)&&n.agl>=this.needAlt()&&t!=="landed";Tt("sr-again").textContent=g?"Riprova da qui":"Riprova dal decollo",Tt("sr-fly").classList.toggle("hidden",t==="landed"),Tt("sc-result").classList.remove("hidden"),this.ctx.pauseTrial(!0),this.narr.say(v?"Bene, manovra riuscita.":c.filter(m=>!m.ok).map(m=>m.text).join(". ")||"Prova interrotta.",!1)}retry(){Tt("sc-result").classList.add("hidden");let t=this.ctx.flight();this.trial&&this.inZone(t)&&t.agl>=this.needAlt()&&t.state==="flying"?(this.ctx.pauseTrial(!1),this.beginManeuver()):this.startTrial()}keepFlying(){Tt("sc-result").classList.add("hidden"),this.ctx.pauseTrial(!1)}leaveForLanding(){this.ghostRemove(),this.ctx.coach.school=null,this.trial=null,this.narr.cancel(),Tt("school").classList.add("hidden"),Tt("school").classList.remove("transfer"),this.active=!1,this.showTrails(!1),this.trailUser.line.visible=!1,this.fov(!1),this.viewOffset(!1),this.boat.visible=!1,document.body.classList.remove("sctrial")}stopTrialFlight(){this.ghostRemove(),this.ctx.coach.school=null,this.trial=null,this.trailUser.line.visible=!1,Tt("sc-todo").textContent="",Tt("school").classList.remove("transfer"),this.ctx.setGhost(null),this.ctx.endTrialFlight(),this.syncButtons()}};var Qy="tappa 3\xBE \xB7 v3.6",ou={off:0,real:1,severi:1.5},lu=[1,2,4,8,16,32],dp={off:0,real:1,forte:1.6},cu=[80,100,125,150],fp={alta:{stride:1,tex:"4k",shadow:4096,pr:2},media:{stride:1,tex:"2k",shadow:2048,pr:1.5},bassa:{stride:2,tex:"2k",shadow:2048,pr:1}},Vt=s=>document.getElementById(s);function sc(s,t){Vt("lbarfill").style.width=Math.round(s*100)+"%",t&&(Vt("lmsg").textContent=t)}function t_(){try{let t=document.createElement("canvas").getContext("webgl2"),e=!!(t&&t.getExtension("EXT_clip_control")),i=t&&t.getExtension("WEBGL_lose_context");return i&&i.loseContext(),e}catch{return!1}}function e_(s){return new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=e,i.src=s})}function i_(s){let t=null;try{t=JSON.parse(localStorage.getItem("termiche.day")||"null")}catch{}return new Ll({...js,tsea:Qs(s),...t||{}})}async function n_(){let s=window.matchMedia("(pointer: coarse)").matches,t=localStorage.getItem("termiche.q");fp[t]||(t=s?"media":"alta");let e=fp[t];document.body.classList.toggle("touch",s),Vt("version").textContent=Qy;let i=Vt("view"),n=t_(),r=new xl({canvas:i,antialias:!0,powerPreference:"high-performance",reversedDepthBuffer:n,logarithmicDepthBuffer:!n});r.setPixelRatio(Math.min(window.devicePixelRatio||1,e.pr)),r.setSize(window.innerWidth,window.innerHeight),r.toneMapping=Zr,r.toneMappingExposure=.62,r.shadowMap.enabled=!0,r.shadowMap.type=ts,r.shadowMap.autoUpdate=!1;let a=new Jn,o=new ke(62,window.innerWidth/window.innerHeight,.3,26e4),c="data/",l=0,h=()=>sc(Math.min(.9,++l/8));sc(.02,"Carico il modello del terreno\u2026");let[u,d,f]=await Promise.all([yf(c,h),fetch(c+"sites.json").then(F=>F.json()),fetch(c+"features.json").then(F=>F.json())]);h(),sc(l/8,"Carico le texture\u2026");let p=u.meta,[v,g,m]=await Promise.all([Nh(c+(e.tex==="4k"?p.near.tex4k:p.near.tex2k),r),Nh(c+p.far.tex,r),e_(c+p.near.map)]);h(),h(),sc(.92,"Costruisco la scena e la giornata\u2026"),await new Promise(F=>setTimeout(F,20));let x={uDetail:{value:_f(r)},uDryness:{value:0},uSnowLine:{value:1800},uWake:{value:null},uWakeBox:{value:new ve(0,0,1,0)}},_=new Sl(r,d.origin),M=bf(u,v,x,e.stride,96,_);a.add(M.group);let b=Sf(u,g,x,_);a.add(b.mesh);let T=Lf(r,u,wf(u));a.add(T.mesh);let y=u.near,S=new U((y.x0+y.x1)/2,0,-(y.y0+y.y1)/2),C=new Al(r,a,{lat:d.origin.lat,lon:d.origin.lon,center:S,shadowRadius:Math.hypot(y.x1-y.x0,y.y1-y.y0)/2+200,shadowSize:e.shadow}),A=new Rl(u,f);a.add(A.group);let P=new Yl(a),D=d.landings[0],k=[new pa(D.x+30,D.y+18,u),...d.takeoffs.map(F=>new pa(F.x-14,F.y+12,u))];k.forEach(F=>a.add(F.group)),a.add($f(D.x,D.y,u));let L=new Kl(Vt("labels"),(f.places||[]).filter(F=>y.inside(F.x,F.y,100)),u),z=null,G=null,V=null,J=F=>{V!==F.id&&(z&&(a.remove(z.root),z.dispose(),a.remove(G.mesh)),z=new er(F),G=new Ol(F),a.add(z.root,G.mesh),V=F.id)},H=new kl(o,i,u),q=new zl,tt=new Hl,at=new Xl,Dt=new ql,W=new $l(m,u,d,f),I={mode:"menu",paused:!1,date:"",minutes:750,t:0,sunTimer:0,warnTimer:0,shadowTimer:0,fps:60,panelPaused:!1,speed:1},xt=new Nl(u),Et=null,ht=null,et=null,yt=null,Rt=null,Ot=null,jt=F=>K=>{let Y=ls(os(F,K),d.origin.lat,d.origin.lon),ct=Y.elevation*pt,bt=Y.azimuth*pt;return{sun:[Math.sin(bt)*Math.cos(ct),Math.cos(bt)*Math.cos(ct),Math.sin(ct)],elev:Y.elevation}},Ht=()=>{let F=os(I.date,I.minutes);C.setTime(F);let K=Ks(I.date),Y=Cf(K);x.uDryness.value=Y.dryness,x.uSnowLine.value=Y.snowLine;let ct=(60+22*Math.cos(2*Math.PI*(K-20)/365))*1e3*(1.15-.03*Math.max(0,Et.tdAt(I.minutes)-8));C.setVisibility(Math.max(15e3,ct)),C.setVeil(Et.veilAt(I.minutes),I.t)&&C.setTime(F);let bt=C.sunDir;ht.setTime(I.minutes,[bt.x,-bt.z,bt.y],C.elevation,K,Y.dryness)},Te=()=>{let F=Et.diag(I.minutes,C.elevation),K=Et.breeze(I.minutes,Ks(I.date)),Y=Pl(F,Et,K.k*K.max*3.6),ct=F.cu?`base ${Math.round(F.lcl)} m`:F.zi>150?`plafond ${Math.round(F.zi)} m`:"nessun plafond";yt.setDaySummary(`<b>${Y.verdict}</b> alle ${Xi(I.minutes)}: ${F.sky}, ${ct}, ${Y.term}.`)},fe=()=>{Ht(),ht.prewarm(I.minutes,jt(I.date),35),Ht(),r.shadowMap.needsUpdate=!0,Te()},We=()=>`sole ${C.elevation.toFixed(0)}\xB0 ${Wi(C.azimuth)}`,ye=F=>{let K=yt.cfg;if(F==="time"){let Y=I.date!==K.date;I.date=K.date,I.minutes=K.minutes,Y&&Et.set({tsea:Qs(Ks(K.date))}),Ht(),clearTimeout(I.prewarmT),I.prewarmT=setTimeout(fe,350)}F==="wing"&&J(Re[K.wing]),F==="takeoff"&&H.snap(),F==="terrain"&&De(),F==="turb"&&(ht.turbScale=dp[K.turb]??1),F==="incidents"&&(et.incidents=ou[K.incidents]??1),F==="coach"&&X.setMode(K.coach),F==="fov"&&H.setHFov(K.fov),F==="ctl"&&q.enableTilt(K.ctl==="tilt").then(Y=>{!Y&&K.ctl==="tilt"&&(K.ctl="dita",yt.save(),[...Vt("m-ctl").children].forEach((ct,bt)=>ct.classList.toggle("on",bt===0)),yt.setWorldNote("Questo telefono non d\xE0 accesso al sensore di inclinazione: restano le dita ai lati."))})},pe={sat:"",bld:""},se=()=>yt&&yt.setWorldNote([pe.sat,pe.bld].filter(Boolean).join("<br>")),De=()=>{if(!(yt.cfg.terrain==="sat")){_.mix.value=0,Vt("satcredit").classList.add("hidden"),pe.sat="Terreno disegnato dai dati di copertura del suolo.",se();return}if(_.status==="ready"){_.mix.value=1,Vt("satcredit").classList.remove("hidden"),pe.sat="Immagini satellitari attive.",se();return}_.status!=="loading"&&(pe.sat="Scarico le immagini satellitari\u2026",se(),_.load(u,t,(K,Y)=>{pe.sat=`Scarico le immagini satellitari\u2026 ${Math.round(K/Y*100)}%`,se()}).then(K=>{K&&yt.cfg.terrain==="sat"?(_.mix.value=1,Vt("satcredit").classList.remove("hidden"),pe.sat="Immagini satellitari attive"+(_.failed?` (${_.failed} riquadri mancanti)`:"")+".",r.shadowMap.needsUpdate=!0):K||(_.status="idle",pe.sat="Immagini satellitari non raggiungibili ora: uso il terreno disegnato."),se()}))},ti=()=>{pe.bld="Scarico gli edifici di OpenStreetMap\u2026",se(),ip(d.origin).then(({list:F,from:K})=>{if(!F.length){pe.bld="Edifici non disponibili ora: paesi come rugosit\xE0 media.",se();return}xt.setBuildings(F);let Y=np(F,u,_);a.add(Y),r.shadowMap.needsUpdate=!0,pe.bld=`${F.length.toLocaleString("it-IT")} edifici 3D con le loro scie`+(K==="cache"?" (copia locale).":"."),se()}).catch(()=>{pe.bld="Edifici non disponibili ora.",se()})},ei=F=>{localStorage.setItem("termiche.q",F),yt.save(),location.reload()},B=(F,K)=>{I.speed=F,at.setSpeed(F),K||at.toast(F===1?"velocit\xE0 normale":`tempo \xD7${F}`,"info",900)},Oe=F=>{if(I.mode!=="flight"||Ot.inManeuver())return;let K=Math.max(0,Math.min(lu.length-1,lu.indexOf(I.speed)+F));if(F>0&&et.agl<60){at.toast("Sotto 60 m dal suolo il tempo resta normale","warn",1400);return}B(lu[K])},re=()=>{if(I.mode!=="flight"&&I.mode!=="landed")return;let F=et.t;et.rewind(10)&&(I.minutes-=(F-et.t)/60,I.mode==="landed"&&(I.mode="flight",ar(),q.enabled=!0,tt.setPaused(!1)),I.paused&&Nt(!1),B(1,!0),Dt.reset(),X.reset(),H.snap(),at.toast("\u27F2 indietro di "+Math.round(F-et.t)+" s","info",1200))},ae=F=>{Ot&&Ot.active&&Ot.exit(!0),s&&F.ctl==="tilt"&&!q.tilt.on&&q.enableTilt(!0),I.trial=null,I.trialDone=!1,et.atmo=ht,tt.start(),B(1,!0),I.date=F.date,I.minutes=F.minutes,fe();let K=Re[F.wing];if(J(K),et.reset(K,yt.takeoff,yt.heading),et.incidents=ou[yt.cfg.incidents]??1,et.seed=Date.now()%2147483646+1,X.reset(),X.setMode(yt.cfg.coach),at.setStall(K.dyn.bStall),q.recenterTilt(),Dt.reset(),H.mode="dietro",H.yawOff=0,H.pitchOff=0,H.snap(),yt.show(!1),ar(),rr(!1),W.toggleFull(!1),at.show(!0),Dt.show(!0),Vt("help").classList.add("hidden"),W.toggleMini(!0),Vt("touch").classList.toggle("hidden",!s),I.mode="flight",I.paused=!1,I.t=0,tt.setPaused(!1),q.enabled=!0,s){let Y=document.documentElement;Y.requestFullscreen&&!document.fullscreenElement&&Y.requestFullscreen().catch(()=>{}),screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})}at.toast(`${yt.takeoff.name} \xB7 ${K.label} \xB7 decollo verso ${Wi(yt.heading)}`,"info",3e3),gt()},gt=()=>{let F=0;try{F=+(localStorage.getItem("termiche.hints")||0)}catch{}if(F>=4)return;try{localStorage.setItem("termiche.hints",String(F+1))}catch{}let K=q.tilt.on;setTimeout(()=>{I.mode==="flight"&&at.hint(K?"gira il telefono come un volante per virare, verso di te per frenare":s?"dito ai lati e gi\xF9 per frenare, verso il bordo per spostare il peso \xB7 pedalina in basso per accelerare":"frecce o A D per i freni, W per l'acceleratore \xB7 oppure trascina col mouse ai lati",7e3)},3200)},_e=()=>{if(Ot&&Ot.active){Ot.exit();return}I.mode="menu",I.paused=!1,I.trial=null,I.trialDone=!1,et.atmo=ht,W.zone=null,X.reset(),ar(),rr(!1),W.toggleFull(!1),at.show(!1),Dt.show(!1),W.toggleMini(!1),Vt("touch").classList.add("hidden"),tt.setPaused(!0),yt.show(!0),H.snap(),I.date=yt.cfg.date,I.minutes=yt.cfg.minutes,Ht(),Te()},Nt=F=>{I.mode==="flight"&&(I.paused=F,rr(F),tt.setPaused(F))},Lt=()=>{I.mode==="flight"&&!I.paused&&(I.paused=!0,I.panelPaused=!0,tt.setPaused(!0)),Rt.open()};q.on("camera",()=>{I.mode==="flight"&&at.toast(Bl[H.cycle()],"info",1200)}),q.on("map",()=>{I.mode!=="menu"&&I.mode!=="school"&&!Ot.inManeuver()&&W.toggleFull()}),q.on("minimap",()=>{I.mode!=="menu"&&W.toggleMini()}),q.on("pause",()=>{if(Rt.isOpen()){Rt.close();return}if(W.fullOn){W.toggleFull(!1);return}I.trialDone||I.mode==="flight"&&Nt(!I.paused)}),q.on("day",()=>{I.mode==="school"||Ot.inManeuver()||(Rt.isOpen()?Rt.close():Lt())}),q.on("restart",()=>{I.trial?Ot.startTrial():I.mode!=="menu"&&I.mode!=="school"&&ae(yt.cfg)}),q.on("sound",()=>{tt.setEnabled(!tt.enabled),at.toast(tt.enabled?"vario sonoro acceso":"vario sonoro spento","info",1200)}),q.on("labels",()=>at.toast(L.toggle()?"nomi dei paesi visibili":"nomi dei paesi nascosti","info",1200));let R=F=>{I.minutes=Math.min(1439,Math.max(0,I.minutes+F)),I.mode==="menu"&&(yt.cfg.minutes=I.minutes,yt.refreshTime(!1)),Ht(),ht.prewarm(I.minutes,jt(I.date),12),Ht(),Te(),at.toast("ora "+Xi(I.minutes),"info",1e3)};q.on("timeFwd",()=>R(15)),q.on("timeBack",()=>R(-15)),q.bindZone(Vt("z-l"),"bL",-1),q.bindZone(Vt("z-r"),"bR",1),q.bindPedal(Vt("c-acc"),at.pilot),q.onTouchUse=()=>at.hideHint(),q.on("rewind",re),q.on("faster",()=>Oe(1)),q.on("slower",()=>Oe(-1)),q.on("speed1",()=>{I.mode==="flight"&&!Ot.inManeuver()&&B(1)}),q.on("lookReset",()=>H.resetLook()),q.on("fov",()=>{let F=(cu.indexOf(yt.cfg.fov)+1)%cu.length;yt.cfg.fov=cu[F<0?1:F],H.setHFov(yt.cfg.fov),yt.save(),Vt("m-fov").value=yt.cfg.fov,Vt("m-fovlbl").textContent=yt.cfg.fov+"\xB0",at.toast("campo visivo "+yt.cfg.fov+"\xB0","info",1e3)}),q.on("help",()=>Vt("help").classList.toggle("hidden")),Vt("help-close").onclick=()=>Vt("help").classList.add("hidden"),q.on("wakes",()=>{let F=w.toggle();at.toast(F?"zone turbolente a 8 m dal suolo: gialle moderate, rosse forti":"zone turbolente nascoste","info",2200)}),Vt("h-rew").onclick=re,Vt("t-rew").onclick=re,Vt("d-rew").onclick=re;{let F=Vt("h-speed"),K=0,Y=0,ct=!1;F.addEventListener("pointerdown",()=>{K=performance.now(),ct=!1,clearTimeout(Y),Y=setTimeout(()=>{ct=!0,I.mode==="flight"&&B(1)},550)}),F.addEventListener("pointerup",()=>clearTimeout(Y)),F.addEventListener("pointerleave",()=>clearTimeout(Y)),F.onclick=()=>{ct||I.mode!=="flight"||(I.speed>=16?B(1):Oe(1))}}Vt("t-pause").onclick=()=>Nt(!I.paused),Vt("t-cam").onclick=()=>at.toast(Bl[H.cycle()],"info",1200),Vt("t-map").onclick=()=>W.toggleFull(),Vt("h-day").onclick=()=>Lt(),Vt("m-day").onclick=()=>Lt(),Vt("map-full").onclick=()=>W.toggleFull(!1),Vt("p-resume").onclick=()=>Nt(!1),Vt("p-restart").onclick=()=>I.trial?Ot.startTrial():ae(yt.cfg),Vt("p-menu").onclick=_e,Vt("d-map").onclick=()=>W.toggleFull(!0),yt=new jl(d,d.origin,t,ye,ae,ei),I.date=yt.cfg.date,I.minutes=yt.cfg.minutes,Et=i_(Ks(I.date)),ht=new Ul(u,Et),ht.obstacles=xt,ht.turbScale=dp[yt.cfg.turb]??1,et=new cs(u,ht,d,A),et.obstacles=xt;let w=new Fl(ht,x);H.setHFov(yt.cfg.fov);let X=new ec(Vt("coach"));X.attach(et),et.on("collapse",()=>tt.flap()),et.on("frontal",()=>tt.flap());let ut=0;q.on("ears",()=>{I.mode==="flight"&&et.toggleEars()}),q.on("reserve",()=>{if(I.mode!=="flight"||et.reserve)return;let F=performance.now();F-ut<2e3?et.throwReserve():(ut=F,at.toast("Premi di nuovo J per lanciare l'emergenza","warn",1200))}),Vt("t-ears").onclick=()=>{I.mode==="flight"&&et.toggleEars()},Vt("t-res").onclick=()=>q.fire("reserve"),et.on("landed",F=>{if(I.trial){if(Ot.inManeuver()){Ot.endTrial("landed");return}Ot.leaveForLanding(),I.trial=null,W.zone=null}I.mode="landed",X.hide(),tt.setPaused(!0),q.enabled=!1,at.toast(F.verdict,F.grade==="top"?"good":F.grade==="ok"?"info":F.grade==="warn"?"warn":"bad",3500),setTimeout(()=>{I.mode==="landed"&&Kf(et,u,yt.cfg,()=>ae(yt.cfg),_e)},1800)});let rt=F=>{at.show(F),Dt.show(F),W.toggleMini(F)};Ot=new nc({scene:a,camera:o,renderer:r,rig:H,terrain:u,sites:d,sky:C,coach:X,vario:tt,input:q,isTouch:s,glider:()=>z,shadow:()=>G,flight:()=>et,ensureWing:F=>J(F),userFov:()=>yt.cfg.fov,onOpenList:()=>{yt.show(!1)},onCloseList:()=>{yt.show(!0)},onEnter:()=>{I.mode="school",I.paused=!1,I.trial=null,I.trialDone=!1,yt.show(!1),ar(),rr(!1),W.toggleFull(!1),rt(!1),Vt("touch").classList.add("hidden"),Vt("labels").classList.add("hidden"),q.enabled=!1,tt.start(),tt.setPaused(!1),B(1,!0),X.reset(),X.hide()},onExit:()=>{document.body.classList.remove("scdemo"),I.trial=null,I.trialDone=!1,et.atmo=ht,Vt("labels").classList.remove("hidden"),J(Re[yt.cfg.wing]),_e()},takeoff:()=>({site:yt.takeoff,heading:yt.heading}),startTrialFlight:(F,K)=>(I.trial=F,I.trialDone=!1,et.atmo=ht,tt.start(),B(1,!0),I.date=yt.cfg.date,I.minutes=yt.cfg.minutes,fe(),J(K),et.reset(K,yt.takeoff,yt.heading),et.incidents=ou[yt.cfg.incidents]??1,et.seed=Date.now()%2147483646+1,X.reset(),X.setMode(yt.cfg.coach),at.setStall(K.dyn.bStall),q.recenterTilt(),Dt.reset(),H.mode="dietro",H.yawOff=0,H.pitchOff=0,H.dist=24,H.snap(),ar(),rr(!1),W.toggleFull(!1),Vt("touch").classList.toggle("hidden",!s),Vt("labels").classList.remove("hidden"),I.mode="flight",I.paused=!1,I.t=0,q.enabled=!0,tt.setPaused(!1),W.zone=xi,et),setTrialHud:F=>{document.body.classList.remove("scdemo"),at.show(F),Dt.show(F),W.toggleMini(F),at.ctrls.classList.remove("hidden"),F||B(1,!0)},endTrialFlight:()=>{I.trial=null,I.trialDone=!1,et.atmo=ht,B(1,!0),q.enabled=!1,rt(!1),at.ctrls.classList.add("hidden"),Vt("touch").classList.add("hidden"),I.mode="school",I.paused=!1,X.hide()},setGhost:F=>at.setGhost(F),showPilot:(F,K)=>{if(!F){document.body.classList.remove("scdemo"),at.ctrls.classList.add("hidden");return}document.body.classList.contains("scdemo")||(document.body.classList.add("scdemo"),at.setStall(K),at.setGhost(null)),at.ctrls.classList.remove("hidden"),at.controls(F,F.ears)},pauseTrial:F=>{I.trialDone=F,I.paused=F,tt.setPaused(F),q.enabled=!F},setTrialSpeed:F=>{I.speed=F}}),Vt("m-school").onclick=()=>{tt.start(),Ot.openList()},Rt=new Zl(Et,{sites:d,minutes:()=>I.minutes,doy:()=>Ks(I.date),sunElev:F=>jt(I.date)(F).elev,onApply:()=>{ht.refreshDiag(),Ht()},onClose:F=>{try{localStorage.setItem("termiche.day",JSON.stringify(Et.p))}catch{}F&&fe(),Te(),I.panelPaused&&(I.panelPaused=!1,I.paused=!1,tt.setPaused(!1))}}),J(Re[yt.cfg.wing]),fe(),window.addEventListener("resize",()=>{r.setSize(window.innerWidth,window.innerHeight),o.aspect=window.innerWidth/window.innerHeight,H.setHFov(H.hfov)}),De(),ti(),r.shadowMap.needsUpdate=!0;let dt=0,vt=performance.now(),Q=0,nt=0,ft=0,N=0,st={u:0,v:0},it=F=>{let K=Math.max(0,Math.min(.1,(F-vt)/1e3));vt=F,ft+=K,N++,ft>1&&(I.fps=N/ft,ft=0,N=0);let Y=q.update(K),ct=!(I.mode==="flight"&&I.paused)&&!Rt.isOpen();ct&&(I.t+=K),I.speed>1&&(I.mode!=="flight"||et.agl<60)&&(B(1,I.mode!=="flight"),I.mode==="flight"&&at.toast("Vicino al suolo: velocit\xE0 normale","warn",1500));let bt=K*(I.mode==="flight"?I.speed:1);if(ct&&(ht.update(bt),I.shadowTimer-=K,I.shadowTimer<=0&&(I.shadowTimer=1,r.shadowMap.needsUpdate=!0)),I.mode==="flight"&&ct&&(Ot.inManeuver()&&I.trial.trialInput&&Object.assign(Y,I.trial.trialInput),et.step(bt,Y),I.trial&&Ot.updateTrial(et),I.minutes+=bt/60,I.sunTimer+=bt,I.sunTimer>10&&(I.sunTimer=0,Ht()),I.warnTimer-=K,I.warnTimer<0&&et.state==="flying"&&!Ot.inManeuver()&&(I.warnTimer=.5,A.nearestDistance(et.x,et.y,et.z+4)<70?(at.toast("Attenzione: cavi elettrici vicini!","bad",1400),I.warnTimer=2.5):et.inCloud>.3?(at.toast("Sei dentro la nube: esci subito","bad",1500),I.warnTimer=2.5):et.air.suck>.5&&ht.diag.cu&&et.z>ht.diag.lcl-250?(at.toast("Risucchio sotto la base: allontanati dalla nube","warn",1500),I.warnTimer=4):et.air.turb>1.1&&et.agl<70&&et.air.wakeKind?(at.toast(et.air.wakeKind===2?"Scia turbolenta sottovento agli edifici: vela in pressione, niente virate strette":"Aria turbolenta sottovento agli alberi: tieni la vela","warn",1800),I.warnTimer=5):(et.air.rotor||0)>.9&&(at.toast("Rotore di sottovento: allontanati dalla cresta","warn",1800),I.warnTimer=6))),I.mode==="menu"){let At=yt.takeoff;if(H.preview({x:At.x,y:At.y,z:At.h},I.t,K),z){z.setPov(!1),z.root.visible=!0;let mt=yt.heading*pt,$t={x:At.x+Math.sin(mt)*60,y:At.y+Math.cos(mt)*60,z:At.h+25,psi:mt,phi:.25*Math.sin(I.t*.4),pitch:0,input:{bL:0,bR:0,bar:0}};z.update($t),G.update($t,u,C.sunDir)}}else I.mode==="school"?Ot.updateDemo(K):(z.update(et),G.update(et,u,C.sunDir),I.mode==="landed"?H.orbitLanded(et,I.t,K,z):(H.applyLook(q.look,K),Ot.trialCamera(et,z,K)||H.follow(et,z,K)));I.mode==="flight"&&at.controls(et.input||Y,et.earsOn),w.update(I.mode==="menu"||I.mode==="school"?yt.takeoff.x:et.x,I.mode==="menu"||I.mode==="school"?yt.takeoff.y:et.y),C.update(K,o),T.uniforms.uTime.value+=K,P.update(ht.field.clouds,o,C,a);let ot=o.position,Ft=ht.cloudDensity(ot.x,-ot.z,ot.y);Vt("cloudfog").style.opacity=I.mode==="school"||Ot.inManeuver()?"0":String(Math.min(.97,Ft*1.2));for(let At of k)At.update(K,ht.surfaceWind(At.x,At.y));if(L.update(o,window.innerWidth,window.innerHeight),I.mode==="flight"||I.mode==="landed"){if(Q-=K,nt-=K,Q<=0&&et.state!=="idle"){Q=.1,at.update(et,et.navInfo(),I.minutes,We(),`${Bl[H.mode]} \xB7 ${Math.round(I.fps)} fps`),ht.windAt(et.x,et.y,et.z,st),Dt.update(et,st,ht.surfaceWind(D.x,D.y),ht.diag,et.navInfo(),et.t),tt.setRate(et.state==="flying"?et.vario:0),tt.setFlight(et.state==="flying"?et.V:0,et.wing.vtrim,et.mode),dt-=.1,dt<=0&&(dt=.25,X.update(et,et.air));let At=Vt("h-wing"),mt=et.mode,$t={prestallo:["vela lenta","warn"],orecchie:["orecchie","info"],spirale:[`spirale ${et.n.toFixed(1)} g`,"bad"],chiusura:[`chiusura ${et.kL>et.kR?"sx":"dx"} ${Math.round(Math.max(et.kL,et.kR)*100)}%`,"bad"],cravatta:[`cravatta ${et.cravL?"sx":"dx"}`,"bad"],frontale:["frontale","bad"],stallo:["stallo","bad"],paracadutale:["stallo paracadutale","bad"],vite:[`vite ${et.spin<0?"sx":"dx"}`,"bad"],emergenza:[et.reserve===2?"emergenza aperta":"emergenza\u2026","bad"]}[mt];$t?(At.textContent=$t[0],At.className="wst on"+($t[1]==="bad"?" blink":"")):et.n>1.6?(At.textContent=et.n.toFixed(1)+" g",At.className="wst on"):(At.textContent=et.earsOn?"orecchie":"",At.className="wst")}if(nt<=0){nt=.25,ht.windAt(et.x,et.y,et.z,st);let At=Math.hypot(st.u,st.v)*3.6,mt={from:(Math.atan2(-st.u,-st.v)/pt+360)%360,kmh:At};W.drawMini(et,mt,ht.field.clouds),W.drawFull(et,mt,ht.field.clouds)}}r.render(a,o),(I.mode==="school"||Ot.inManeuver())&&Ot.renderPips(r,a),requestAnimationFrame(it)};Vt("loading").classList.add("hidden"),yt.show(!0),requestAnimationFrame(it),"serviceWorker"in navigator&&location.protocol==="https:"&&location.hostname.endsWith("github.io")&&navigator.serviceWorker.register("sw.js").catch(()=>{}),window.__sim={renderer:r,scene:a,camera:o,terrain:u,sky:C,rig:H,st:I,menu:yt,startFlight:ae,applyTime:Ht,input:q,prewarm:fe,sat:_,obstacles:xt,wakes:w,rewind:re,setSpeed:B,school:Ot,get flight(){return et},get atmo(){return ht},get day(){return Et},get dayPanel(){return Rt}}}n_().catch(s=>{console.error(s),Vt("lmsg").textContent="Errore: "+s.message});
