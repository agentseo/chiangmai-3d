var $d=0,yh=1,Qd=2;var Bs=1,ef=2,wr=3,Mi=0,ln=1,It=2,ks=0,Tr=1,ka=2,Mh=3,Sh=4,tf=5;var zs=100,nf=101,sf=102,rf=103,af=104,of=200,cf=201,lf=202,hf=203,wh=204,Th=205,uf=206,df=207,ff=208,pf=209,mf=210,gf=211,xf=212,bf=213,_f=214,Yo=0,Jo=1,Zo=2,ar=3,$o=4,Qo=5,ec=6,tc=7,Ah=0,vf=1,yf=2,Jn=0,Eh=1,Rh=2,Ch=3,Ph=4,Ih=5,Lh=6,Dh=7,ah="attached",Mf="detached",Nh=300,Wi=301,ds=302,za=303,Ga=304,an=1e3,mn=1001,or=1002,Pt=1003,Ar=1004;var Va=1005;var St=1006,wc=1007;var gn=1008;var Fn=1009,Fh=1010,Uh=1011,Er=1012,Tc=1013,oi=1014,nn=1015,hn=1016,Ac=1017,Ec=1018,Gs=1020,Oh=35902,Bh=35899,kh=1021,zh=1022,Rn=1023,xi=1026,Si=1027,Rc=1028,Cc=1029,fs=1030,Pc=1031;var Ic=1033,Ha=33776,Wa=33777,qa=33778,Xa=33779,Lc=35840,Dc=35841,Nc=35842,Fc=35843,Uc=36196,Oc=37492,Bc=37496,kc=37488,zc=37489,Ka=37490,Gc=37491,Vc=37808,Hc=37809,Wc=37810,qc=37811,Xc=37812,Kc=37813,jc=37814,Yc=37815,Jc=37816,Zc=37817,$c=37818,Qc=37819,el=37820,tl=37821,nl=36492,il=36494,sl=36495,rl=36283,al=36284,ja=36285,ol=36286;var As=2300,Es=2301,Ko=2302,oh=2303,ch=2400,lh=2401,hh=2402,Sf=2500;var Gh=0,Ya=1,Rr=2,wf=3200;var cl=0,Tf=1,ci="",Ct="srgb",$t="srgb-linear",aa="linear",wt="srgb";var jo=7680;var Af=519,Ef=512,Rf=513,Cf=514,Vh=515,Pf=516,If=517,Hh=518,Wh=519,qh=35044;var Xh="300 es",qn=2e3,cr=2001;function gm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var xm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(xm.Float16Array=Float16Array);function bm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lf(){let i=lr("canvas");return i.style.display="block",i}var id={},hr=null;function oa(...i){let e="THREE."+i.shift();hr?hr("log",e,...i):console.log(e,...i)}function Df(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=Df(i);let e="THREE."+i.shift();if(hr)hr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=Df(i);let e="THREE."+i.shift();if(hr)hr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Xn(...i){let e=i.join(" ");e in id||(id[e]=!0,Je(...i))}function Nf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ff={[Yo]:Yo,[Zo]:ec,[$o]:$o,[ar]:Qo,[Jo]:Jo,[ec]:Zo,[tc]:tc,[Qo]:ar},bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sd=1234567,na=Math.PI/180,Rs=180/Math.PI;function li(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Kh(i,e){return(i%e+e)%e}function _m(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function vm(i,e,t){return i!==e?(t-i)/(e-i):0}function ia(i,e,t){return(1-t)*i+t*e}function ym(i,e,t,n){return ia(i,e,1-Math.exp(-t*n))}function Mm(i,e=1){return e-Math.abs(Kh(i,e*2)-e)}function Sm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function wm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Tm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Am(i,e){return i+Math.random()*(e-i)}function Em(i){return i*(.5-Math.random())}function Rm(i){i!==void 0&&(sd=i);let e=sd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cm(i){return i*na}function Pm(i){return i*Rs}function Im(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Lm(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ja(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Dm(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ll(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ll(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Yh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ll(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Zn={DEG2RAD:na,RAD2DEG:Rs,generateUUID:li,clamp:ut,euclideanModulo:Kh,mapLinear:_m,inverseLerp:vm,lerp:ia,damp:ym,pingpong:Mm,smoothstep:Sm,smootherstep:wm,randInt:Tm,randFloat:Am,randFloatSpread:Em,seededRandom:Rm,degToRad:Cm,radToDeg:Pm,isPowerOfTwo:Im,ceilPowerOfTwo:Lm,floorPowerOfTwo:Ja,setQuaternionFromProperEuler:Dm,normalize:Yh,denormalize:jh},ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],M=r[a+3];if(u!==M||c!==d||l!==f||h!==g){let y=c*d+l*f+h*g+u*M;y<0&&(d=-d,f=-f,g=-g,M=-M,y=-y);let x=1-o;if(y<.9995){let m=Math.acos(y),_=Math.sin(m);x=Math.sin(x*m)/_,o=Math.sin(o*m)/_,c=c*x+d*o,l=l*x+f*o,h=h*x+g*o,u=u*x+M*o}else{c=c*x+d*o,l=l*x+f*o,h=h*x+g*o,u=u*x+M*o;let m=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=m,l*=m,h*=m,u*=m}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Il.copy(this).projectOnVector(e),this.sub(Il)}reflect(e){return this.sub(Il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Il=new k,rd=new Xt,ct=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],M=s[0],y=s[3],x=s[6],m=s[1],_=s[4],v=s[7],w=s[2],b=s[5],p=s[8];return r[0]=a*M+o*m+c*w,r[3]=a*y+o*_+c*b,r[6]=a*x+o*v+c*p,r[1]=l*M+h*m+u*w,r[4]=l*y+h*_+u*b,r[7]=l*x+h*v+u*p,r[2]=d*M+f*m+g*w,r[5]=d*y+f*_+g*b,r[8]=d*x+f*v+g*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return e[0]=u*M,e[1]=(s*l-h*n)*M,e[2]=(o*n-s*a)*M,e[3]=d*M,e[4]=(h*t-s*c)*M,e[5]=(s*r-o*t)*M,e[6]=f*M,e[7]=(n*c-l*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ll.makeScale(e,t)),this}rotate(e){return Xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ll.makeRotation(-e)),this}translate(e,t){return Xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ll.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ll=new ct,ad=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),od=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nm(){let i={enabled:!0,workingColorSpace:$t,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ci?aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$t]:{primaries:e,whitePoint:n,transfer:aa,toXYZ:ad,fromXYZ:od,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:ad,fromXYZ:od,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}var ft=Nm();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qs,nc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qs===void 0&&(qs=lr("canvas")),qs.width=e.width,qs.height=e.height;let s=qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ni(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ni(t[n]/255)*255):t[n]=Ni(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fm=0,ur=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Dl(s[a].image)):r.push(Dl(s[a]))}else r=Dl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var Um=0,Nl=new k,Gt=class i extends bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mn,s=mn,r=St,a=gn,o=Rn,c=Fn,l=i.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=li(),this.name="",this.source=new ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nl).x}get height(){return this.source.getSize(Nl).y}get depth(){return this.source.getSize(Nl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case an:e.x=e.x-Math.floor(e.x);break;case mn:e.x=e.x<0?0:1;break;case or:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case an:e.y=e.y-Math.floor(e.y);break;case mn:e.y=e.y<0?0:1;break;case or:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Nh;Gt.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],M=c[2],y=c[6],x=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(g-y)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(g+y)<.1&&Math.abs(l+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(f+1)/2,w=(x+1)/2,b=(h+d)/4,p=(u+M)/4,S=(g+y)/4;return _>v&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=p/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=p/r,s=S/r),this.set(n,s,r,t),this}let m=Math.sqrt((y-g)*(y-g)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(m)<.001&&(m=1),this.x=(y-g)/m,this.y=(u-M)/m,this.z=(d-h)/m,this.w=Math.acos((l+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ic=class extends bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Gt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ur(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends ic{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},as=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sc=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var at=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,g,M,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,g,M,y)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,g,M,y){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=c,x[2]=l,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=g,x[11]=M,x[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Xs.setFromMatrixColumn(e,0).length(),r=1/Xs.setFromMatrixColumn(e,1).length(),a=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,M=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-M*l,t[9]=-o*c,t[2]=M-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,M=l*u;t[0]=d+M*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=M+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,M=l*u;t[0]=d-M*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=M-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,M=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+M,t[1]=c*u,t[5]=M*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,M=o*l;t[0]=c*h,t[4]=M-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-M*u}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,M=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+M,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=M*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Om,e,Bm)}lookAt(e,t,n){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),ts.crossVectors(n,Bn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),ts.crossVectors(n,Bn)),ts.normalize(),mo.crossVectors(Bn,ts),s[0]=ts.x,s[4]=mo.x,s[8]=Bn.x,s[1]=ts.y,s[5]=mo.y,s[9]=Bn.y,s[2]=ts.z,s[6]=mo.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],M=n[6],y=n[10],x=n[14],m=n[3],_=n[7],v=n[11],w=n[15],b=s[0],p=s[4],S=s[8],A=s[12],T=s[1],R=s[5],I=s[9],E=s[13],F=s[2],U=s[6],X=s[10],K=s[14],O=s[3],L=s[7],Y=s[11],H=s[15];return r[0]=a*b+o*T+c*F+l*O,r[4]=a*p+o*R+c*U+l*L,r[8]=a*S+o*I+c*X+l*Y,r[12]=a*A+o*E+c*K+l*H,r[1]=h*b+u*T+d*F+f*O,r[5]=h*p+u*R+d*U+f*L,r[9]=h*S+u*I+d*X+f*Y,r[13]=h*A+u*E+d*K+f*H,r[2]=g*b+M*T+y*F+x*O,r[6]=g*p+M*R+y*U+x*L,r[10]=g*S+M*I+y*X+x*Y,r[14]=g*A+M*E+y*K+x*H,r[3]=m*b+_*T+v*F+w*O,r[7]=m*p+_*R+v*U+w*L,r[11]=m*S+_*I+v*X+w*Y,r[15]=m*A+_*E+v*K+w*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],M=e[7],y=e[11],x=e[15],m=c*f-l*d,_=o*f-l*u,v=o*d-c*u,w=a*f-l*h,b=a*d-c*h,p=a*u-o*h;return t*(M*m-y*_+x*v)-n*(g*m-y*w+x*b)+s*(g*_-M*w+x*p)-r*(g*v-M*b+y*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],M=e[13],y=e[14],x=e[15],m=t*o-n*a,_=t*c-s*a,v=t*l-r*a,w=n*c-s*o,b=n*l-r*o,p=s*l-r*c,S=h*M-u*g,A=h*y-d*g,T=h*x-f*g,R=u*y-d*M,I=u*x-f*M,E=d*x-f*y,F=m*E-_*I+v*R+w*T-b*A+p*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/F;return e[0]=(o*E-c*I+l*R)*U,e[1]=(s*I-n*E-r*R)*U,e[2]=(M*p-y*b+x*w)*U,e[3]=(d*b-u*p-f*w)*U,e[4]=(c*T-a*E-l*A)*U,e[5]=(t*E-s*T+r*A)*U,e[6]=(y*v-g*p-x*_)*U,e[7]=(h*p-d*v+f*_)*U,e[8]=(a*I-o*T+l*S)*U,e[9]=(n*T-t*I-r*S)*U,e[10]=(g*b-M*v+x*m)*U,e[11]=(u*v-h*b-f*m)*U,e[12]=(o*A-a*R-c*S)*U,e[13]=(t*R-n*A+s*S)*U,e[14]=(M*_-g*w-y*m)*U,e[15]=(h*w-u*_+d*m)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,M=a*h,y=a*u,x=o*u,m=c*l,_=c*h,v=c*u,w=n.x,b=n.y,p=n.z;return s[0]=(1-(M+x))*w,s[1]=(f+v)*w,s[2]=(g-_)*w,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(d+x))*b,s[6]=(y+m)*b,s[7]=0,s[8]=(g+_)*p,s[9]=(y-m)*p,s[10]=(1-(d+M))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Xs.set(s[0],s[1],s[2]).length(),o=Xs.set(s[4],s[5],s[6]).length(),c=Xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ti.copy(this);let l=1/a,h=1/o,u=1/c;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,t.setFromRotationMatrix(ti),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=qn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,M;if(c)g=r/(a-r),M=a*r/(a-r);else if(o===qn)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===cr)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=qn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,M;if(c)g=1/(a-r),M=a/(a-r);else if(o===qn)g=-2/(a-r),M=-(a+r)/(a-r);else if(o===cr)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xs=new k,ti=new at,Om=new k(0,0,0),Bm=new k(1,1,1),ts=new k,mo=new k,Bn=new k,cd=new at,ld=new Xt,wn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ld.setFromEuler(this),this.setFromQuaternion(ld,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var ca=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},km=0,hd=new k,Ks=new Xt,Ei=new at,go=new k,qr=new k,zm=new k,Gm=new Xt,ud=new k(1,0,0),dd=new k(0,1,0),fd=new k(0,0,1),pd={type:"added"},Vm={type:"removed"},js={type:"childadded",child:null},Fl={type:"childremoved",child:null},Ul=!0,Ol=!0,Vt=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new wn,n=new Xt,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new ct}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=Ul,this.matrixWorldAutoUpdate=Ol,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(ud,e)}rotateY(e){return this.rotateOnAxis(dd,e)}rotateZ(e){return this.rotateOnAxis(fd,e)}translateOnAxis(e,t){return hd.copy(e).applyQuaternion(this.quaternion),this.position.add(hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ud,e)}translateY(e){return this.translateOnAxis(dd,e)}translateZ(e){return this.translateOnAxis(fd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?go.copy(e):go.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(qr,go,this.up):Ei.lookAt(go,qr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Ei),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pd),js.child=e,this.dispatchEvent(js),js.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vm),Fl.child=e,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pd),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,e,zm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,Gm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ul}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ul=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ol}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ol=e}};Vt.DEFAULT_UP=new k(0,1,0);var ri=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hm={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let M of e.hand.values()){let y=t.getJointPose(M,n),x=this._getHandJoint(l,M);y!==null&&(x.matrix.fromArray(y.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=y.radius),x.visible=y!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ri;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},ys={h:0,s:0,l:0};function Bl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=Kh(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Bl(a,r,e+1/3),this.g=Bl(a,r,e),this.b=Bl(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=Uf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return ft.workingToColorSpace(pn.copy(this),e),Math.round(ut(pn.r*255,0,255))*65536+Math.round(ut(pn.g*255,0,255))*256+Math.round(ut(pn.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(pn.copy(this),t);let n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Ct){ft.workingToColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,s=pn.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(ys),ni.s===0&&(ni.h=ys.h),ys.s===0&&(ys.h=ni.h);let n=ia(ni.h,ys.h,t),s=ia(ni.s,ys.s,t),r=ia(ni.l,ys.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new qe;qe.NAMES=Uf;var la=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Fi=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ii=new k,Ri=new k,kl=new k,Ci=new k,Ys=new k,Js=new k,md=new k,zl=new k,Gl=new k,Vl=new k,Hl=new gt,Wl=new gt,ql=new gt,ha=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ii.subVectors(e,t),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ii.subVectors(s,t),Ri.subVectors(n,t),kl.subVectors(e,t);let a=ii.dot(ii),o=ii.dot(Ri),c=ii.dot(kl),l=Ri.dot(Ri),h=Ri.dot(kl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ci.x),c.addScaledVector(a,Ci.y),c.addScaledVector(o,Ci.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Hl.setScalar(0),Wl.setScalar(0),ql.setScalar(0),Hl.fromBufferAttribute(e,t),Wl.fromBufferAttribute(e,n),ql.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Hl,r.x),a.addScaledVector(Wl,r.y),a.addScaledVector(ql,r.z),a}static isFrontFacing(e,t,n,s){return ii.subVectors(n,t),Ri.subVectors(e,t),ii.cross(Ri).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ii.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ys.subVectors(s,n),Js.subVectors(r,n),zl.subVectors(e,n);let c=Ys.dot(zl),l=Js.dot(zl);if(c<=0&&l<=0)return t.copy(n);Gl.subVectors(e,s);let h=Ys.dot(Gl),u=Js.dot(Gl);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Ys,a);Vl.subVectors(e,r);let f=Ys.dot(Vl),g=Js.dot(Vl);if(g>=0&&f<=g)return t.copy(r);let M=f*l-c*g;if(M<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Js,o);let y=h*g-f*u;if(y<=0&&u-h>=0&&f-g>=0)return md.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(md,o);let x=1/(y+M+d);return a=M*x,o=d*x,t.copy(n).addScaledVector(Ys,a).addScaledVector(Js,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,si):si.fromBufferAttribute(r,a),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xo.copy(n.boundingBox)),xo.applyMatrix4(e.matrixWorld),this.union(xo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Xr),bo.subVectors(this.max,Xr),Zs.subVectors(e.a,Xr),$s.subVectors(e.b,Xr),Qs.subVectors(e.c,Xr),!Xl(Wm,Zs,$s,Qs,bo)))return!1;ns.subVectors($s,Zs),is.subVectors(Qs,$s),Ms.subVectors(Zs,Qs);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Ms.z,Ms.y,ns.z,0,-ns.x,is.z,0,-is.x,Ms.z,0,-Ms.x,-ns.y,ns.x,0,-is.y,is.x,0,-Ms.y,Ms.x,0];return Xl(t,Zs,$s,Qs,bo)?(_o.crossVectors(ns,is),t=[_o.x,_o.y,_o.z],Xl(t,Zs,$s,Qs,bo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new k,new k,new k,new k,new k,new k,new k,new k],si=new k,xo=new Tn,Zs=new k,$s=new k,Qs=new k,ns=new k,is=new k,Ms=new k,Xr=new k,bo=new k,_o=new k,Ss=new k,Wm=[1,0,0,0,1,0,0,0,1];function Xl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ss.fromArray(i,r);let o=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),c=e.dot(Ss),l=t.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var qt=new k,vo=new ye,qm=0,Ft=class extends bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qh,this.updateRanges=[],this.gpuType=nn,this.version=0,this._normalizationScale=e!==void 0?ll(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.applyMatrix3(e),this.setXY(t,vo.x,vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yh(e,this.array)}};var fr=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var pr=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xm=new Tn,Kr=new k,Kl=new k,In=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);let t=Kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(Kl)),this.expandByPoint(Kr.copy(e.center).sub(Kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Km=0,Wn=new at,jl=new Vt,er=new k,kn=new Tn,jr=new Tn,pi=new k,yo=new k,Mo=new k,vt=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gm(e)?pr:fr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return jl.lookAt(e),jl.updateMatrix(),this.applyMatrix4(jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(yo.addVectors(this.boundingBox.min,kn.min),Mo.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(yo),this.boundingBox.expandByPoint(Mo)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];jr.setFromBufferAttribute(o),this.morphTargetsRelative?(yo.addVectors(kn.min,jr.min),Mo.addVectors(kn.max,jr.max),kn.expandByPoint(yo),kn.expandByPoint(Mo)):(kn.expandByPoint(jr.min),kn.expandByPoint(jr.max))}kn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)pi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(pi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)pi.fromBufferAttribute(o,l),c&&(er.fromBufferAttribute(e,l),pi.add(er)),s=Math.max(s,n.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new k,c[A]=new k;let h=new k,u=new k,d=new k,f=new ye,g=new ye,M=new ye,y=new k,x=new k;function m(A,T,R){l[A]=l[T]=l[R]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,R),f.fromBufferAttribute(r,A),g.fromBufferAttribute(r,T),M.fromBufferAttribute(r,R),u.sub(h),d.sub(h),g.sub(f),M.sub(f);let I=1/(g.x*M.y-M.x*g.y);isFinite(I)&&(y.copy(u).multiplyScalar(M.y).addScaledVector(d,-g.y).multiplyScalar(I),x.copy(d).multiplyScalar(g.x).addScaledVector(u,-M.x).multiplyScalar(I),o[A].add(y),o[T].add(y),o[R].add(y),c[A].add(x),c[T].add(x),c[R].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,T=_.length;A<T;++A){let R=_[A],I=R.start,E=R.count;for(let F=I,U=Math.min(e.count,I+E);F<U;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new k,w=new k,b=new k,p=new k;function S(A){b.fromBufferAttribute(s,A),p.copy(b);let T=o[A];v.copy(T),v.sub(b.multiplyScalar(b.dot(T))).normalize(),v.lengthSq()===0&&(Math.abs(p.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(p,v).normalize()),w.crossVectors(p,T);let I=w.dot(c[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,I)}for(let A=0,T=n.count;A<T;++A)l[A]&&S(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,c=new k,l=new k,h=new k,u=new k;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),M=e.getX(d+1),y=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,y),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,y),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pi.fromBufferAttribute(e,t),pi.normalize(),e.setXYZ(t,pi.x,pi.y,pi.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let M=0,y=c.length;M<y;M++){o.isInterleavedBufferAttribute?f=c[M]*o.data.stride+o.offset:f=c[M]*h;for(let x=0;x<h;x++)d[g++]=l[f++]}return new Ft(d,h,u)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},mr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qh,this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function gd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=li()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Mn=new k,gr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ll(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yh(e,this.data.array)}},Yl=new k,jm=new k,Ym=new ct,zn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Yl.subVectors(n,t).cross(jm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Yl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ym.getNormalMatrix(e),s=this.coplanarPoint(Yl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Jm=0,Ln=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=li(),this.name="",this.type="Material",this.blending=Tr,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wh,this.blendDst=Th,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jo,this.stencilZFail=jo,this.stencilZPass=jo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ii=new k,Jl=new k,So=new k,wo=new k,Cs=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Jl.copy(e).add(t).multiplyScalar(.5),So.copy(t).sub(e).normalize(),wo.copy(this.origin).sub(Jl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(So),o=wo.dot(this.direction),c=-wo.dot(So),l=wo.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let M=1/h;u*=M,d*=M,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jl).addScaledVector(So,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ii.subVectors(e.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,M=t.y-a.y,y=t.z-a.z,x=n.x-a.x,m=n.y-a.y,_=n.z-a.z,v=Math.abs(c),w=Math.abs(l),b=Math.abs(h),p,S,A,T,R,I,E,F,U,X,K,O;if(v>=w&&v>=b?(A=c,I=u,U=g,O=x,c>=0?(p=l,S=h,T=d,R=f,E=M,F=y,X=m,K=_):(p=h,S=l,T=f,R=d,E=y,F=M,X=_,K=m)):w>=b?(A=l,I=d,U=M,O=m,l>=0?(p=h,S=c,T=f,R=u,E=y,F=g,X=_,K=x):(p=c,S=h,T=u,R=f,E=g,F=y,X=x,K=_)):(A=h,I=f,U=y,O=_,h>=0?(p=c,S=l,T=u,R=d,E=g,F=M,X=x,K=m):(p=l,S=c,T=d,R=u,E=M,F=g,X=m,K=x)),A===0)return null;let L=p/A,Y=S/A,H=1/A,ie=T-L*I,le=R-Y*I,G=E-L*U,Z=F-Y*U,ae=X-L*O,B=K-Y*O,j=ae*Z-B*G,ee=ie*B-le*ae,be=G*le-Z*ie;if(s){if(j<0||ee<0||be<0)return null}else if((j<0||ee<0||be<0)&&(j>0||ee>0||be>0))return null;let $=j+ee+be;if($===0)return null;let he=H*(j*I+ee*U+be*O);return($>0?he<0:he>0)?null:this.at(he/$,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kn=class extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xd=new at,ws=new Cs,To=new In,bd=new k,Ao=new k,Eo=new k,Ro=new k,_d=new k,vd=new k,yd=new k,Co=new ye,Po=new ye,Io=new ye,Zl=new gt,Lo=new gt,Md=new k,Do=new k,Mt=class extends Vt{constructor(e=new vt,t=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Lo.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(Zl.fromBufferAttribute(a[l],t),o?Lo.addScaledVector(Zl,u):Lo.addScaledVector(Zl.sub(n),u))}n.add(Lo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(To.containsPoint(ws.origin)===!1&&(ws.intersectSphere(To,bd)===null||ws.origin.distanceToSquared(bd)>(e.far-e.near)**2))&&(xd.copy(r).invert(),ws.copy(e.ray).applyMatrix4(xd),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){let y=d[g],x=a[y.materialIndex],m=Math.max(y.start,f.start),_=Math.min(o.count,Math.min(y.start+y.count,f.start+f.count));for(let v=m,w=_;v<w;v+=3){let b=o.getX(v),p=o.getX(v+1),S=o.getX(v+2);s=No(this,x,e,n,l,h,u,b,p,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let y=g,x=M;y<x;y+=3){let m=o.getX(y),_=o.getX(y+1),v=o.getX(y+2);s=No(this,a,e,n,l,h,u,m,_,v),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){let y=d[g],x=a[y.materialIndex],m=Math.max(y.start,f.start),_=Math.min(c.count,Math.min(y.start+y.count,f.start+f.count));for(let v=m,w=_;v<w;v+=3){let b=v,p=v+1,S=v+2;s=No(this,x,e,n,l,h,u,b,p,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(c.count,f.start+f.count);for(let y=g,x=M;y<x;y+=3){let m=y,_=y+1,v=y+2;s=No(this,a,e,n,l,h,u,m,_,v),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function Zm(i,e,t,n,s,r,a,o){let c;if(e.side===ln?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Mi,o),c===null)return null;Do.copy(o),Do.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Do);return l<t.near||l>t.far?null:{distance:l,point:Do.clone(),object:i}}function No(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Ao),i.getVertexAttribute("position",c,Eo),i.getVertexAttribute("position",l,Ro);let h=Zm(i,e,t,n,Ao,Eo,Ro,Md);if(h){let u=new k;ha.getBarycoord(Md,Ao,Eo,Ro,u),s&&(i.getVertexAttribute("uv",o,Co),i.getVertexAttribute("uv",c,Po),i.getVertexAttribute("uv",l,Io),h.uv=new ye().addScaledVector(Co,u.x).addScaledVector(Po,u.y).addScaledVector(Io,u.z)),r&&(i.getVertexAttribute("uv1",o,Co),i.getVertexAttribute("uv1",c,Po),i.getVertexAttribute("uv1",l,Io),h.uv1=new ye().addScaledVector(Co,u.x).addScaledVector(Po,u.y).addScaledVector(Io,u.z)),a&&(i.getVertexAttribute("normal",o,_d),i.getVertexAttribute("normal",c,vd),i.getVertexAttribute("normal",l,yd),h.normal=new k().addScaledVector(_d,u.x).addScaledVector(vd,u.y).addScaledVector(yd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new k,materialIndex:0};ha.getNormal(Ao,Eo,Ro,d.normal),h.face=d,h.barycoord=u}return h}var Yr=new gt,Sd=new gt,wd=new gt,Td=new gt,Jr=new gt,Fo=new k,$l=new In,Ad=new at,Ql=new Cs,ua=class extends Mt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ah,this.bindMatrix=new at,this.bindMatrixInverse=new at,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Tn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fo),this.boundingBox.expandByPoint(Fo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fo),this.boundingSphere.expandByPoint(Fo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$l.copy(this.boundingSphere),$l.applyMatrix4(s),e.ray.intersectsSphere($l)!==!1&&(Ad.copy(s).invert(),Ql.copy(e.ray).applyMatrix4(Ad),!(this.boundingBox!==null&&Ql.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ql)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Jr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Jr),n.x=Jr.x,n.y=Jr.y,n.z=Jr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Mf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Sd.fromBufferAttribute(s.attributes.skinIndex,e),wd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Yr.copy(t),t.set(0,0,0,0)):(Yr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Yr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=wd.getComponent(r);if(a!==0){let o=Sd.getComponent(r);Td.copy(Yr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Td,a)}}return t.isVector4&&(t.w=Yr.w),t.applyMatrix4(this.bindMatrixInverse)}},xr=class extends Vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},os=class extends Gt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Pt,h=Pt,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ed=new at,$m=new at,da=class i{constructor(e=[],t=[]){this.uuid=li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new at)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new at;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:$m;Ed.multiplyMatrices(o,t[r]),Ed.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new os(t,e,e,Rn,nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Je("Skeleton: No bone found with UUID:",r),a=new xr),this.bones.push(a),this.boneInverses.push(new at().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},An=class extends Ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tr=new at,Rd=new at,Uo=[],Cd=new Tn,Qm=new at,Zr=new Mt,$r=new In,Dn=class extends Mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new An(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),Cd.copy(e.boundingBox).applyMatrix4(tr),this.boundingBox.union(Cd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),$r.copy(e.boundingSphere).applyMatrix4(tr),this.boundingSphere.union($r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),e.ray.intersectsSphere($r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),Rd.multiplyMatrices(n,tr),Zr.matrixWorld=Rd,Zr.raycast(e,Uo);for(let a=0,o=Uo.length;a<o;a++){let c=Uo[a];c.instanceId=r,c.object=this,t.push(c)}Uo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new An(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new os(new Float32Array(s*this.count),s,this.count,Rc,nn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ts=new In,e0=new ye(.5,.5),Oo=new k,cs=class{constructor(e=new zn,t=new zn,n=new zn,s=new zn,r=new zn,a=new zn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],M=r[9],y=r[10],x=r[11],m=r[12],_=r[13],v=r[14],w=r[15];if(s[0].setComponents(l-a,f-h,x-g,w-m).normalize(),s[1].setComponents(l+a,f+h,x+g,w+m).normalize(),s[2].setComponents(l+o,f+u,x+M,w+_).normalize(),s[3].setComponents(l-o,f-u,x-M,w-_).normalize(),n)s[4].setComponents(c,d,y,v).normalize(),s[5].setComponents(l-c,f-d,x-y,w-v).normalize();else if(s[4].setComponents(l-c,f-d,x-y,w-v).normalize(),t===qn)s[5].setComponents(l+c,f+d,x+y,w+v).normalize();else if(t===cr)s[5].setComponents(c,d,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){Ts.center.set(0,0,0);let t=e0.distanceTo(e.center);return Ts.radius=.7071067811865476+t,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Oo.x=s.normal.x>0?e.max.x:e.min.x,Oo.y=s.normal.y>0?e.max.y:e.min.y,Oo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pd=new at,rc=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Pd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new cs),n[s].setFromProjectionMatrix(Pd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new cs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ls=class extends Ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ac=new k,oc=new k,Id=new at,Qr=new Cs,Bo=new In,eh=new k,Ld=new k,Ps=class extends Vt{constructor(e=new vt,t=new ls){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ac.fromBufferAttribute(t,s-1),oc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ac.distanceTo(oc);e.setAttribute("lineDistance",new it(n,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(s),Bo.radius+=r,e.ray.intersectsSphere(Bo)===!1)return;Id.copy(s).invert(),Qr.copy(e.ray).applyMatrix4(Id);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let M=f,y=g-1;M<y;M+=l){let x=h.getX(M),m=h.getX(M+1),_=ko(this,e,Qr,c,x,m,M);_&&t.push(_)}if(this.isLineLoop){let M=h.getX(g-1),y=h.getX(f),x=ko(this,e,Qr,c,M,y,g-1);x&&t.push(x)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let M=f,y=g-1;M<y;M+=l){let x=ko(this,e,Qr,c,M,M+1,M);x&&t.push(x)}if(this.isLineLoop){let M=ko(this,e,Qr,c,g-1,f,g-1);M&&t.push(M)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ko(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(ac.fromBufferAttribute(o,s),oc.fromBufferAttribute(o,r),t.distanceSqToSegment(ac,oc,eh,Ld)>n)return;eh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(eh);if(!(l<e.near||l>e.far))return{distance:l,point:Ld.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Dd=new k,Nd=new k,Is=class extends Ps{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Dd.fromBufferAttribute(t,s),Nd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Dd.distanceTo(Nd);e.setAttribute("lineDistance",new it(n,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},fa=class extends Ps{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},br=class extends Ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fd=new at,uh=new Cs,zo=new In,Go=new k,pa=class extends Vt{constructor(e=new vt,t=new br){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(s),zo.radius+=r,e.ray.intersectsSphere(zo)===!1)return;Fd.copy(s).invert(),uh.copy(e.ray).applyMatrix4(Fd);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,M=f;g<M;g++){let y=l.getX(g);Go.fromBufferAttribute(u,y),Ud(Go,y,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,M=f;g<M;g++)Go.fromBufferAttribute(u,g),Ud(Go,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ud(i,e,t,n,s,r,a){let o=uh.distanceSqToPoint(i);if(o<t){let c=new k;uh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ma=class extends Gt{constructor(e=[],t=Wi,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ls=class extends Gt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends Gt{constructor(e,t,n=oi,s,r,a,o=Pt,c=Pt,l,h=xi,u=1){if(h!==xi&&h!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ga=class extends Ui{constructor(e,t=oi,n=Wi,s,r,a=Pt,o=Pt,c,l=xi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xa=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},jn=class i extends vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(u,2));function g(M,y,x,m,_,v,w,b,p,S,A){let T=v/p,R=w/S,I=v/2,E=w/2,F=b/2,U=p+1,X=S+1,K=0,O=0,L=new k;for(let Y=0;Y<X;Y++){let H=Y*R-E;for(let ie=0;ie<U;ie++){let le=ie*T-I;L[M]=le*m,L[y]=H*_,L[x]=F,l.push(L.x,L.y,L.z),L[M]=0,L[y]=0,L[x]=b>0?1:-1,h.push(L.x,L.y,L.z),u.push(ie/p),u.push(1-Y/S),K+=1}}for(let Y=0;Y<S;Y++)for(let H=0;H<p;H++){let ie=d+H+U*Y,le=d+H+U*(Y+1),G=d+(H+1)+U*(Y+1),Z=d+(H+1)+U*Y;c.push(ie,le,Z),c.push(le,G,Z),O+=6}o.addGroup(f,O,A),f+=O,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ot=class i extends vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,M=[],y=n/2,x=0;m(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(f,2));function m(){let v=new k,w=new k,b=0,p=(t-e)/n;for(let S=0;S<=r;S++){let A=[],T=S/r,R=T*(t-e)+e;for(let I=0;I<=s;I++){let E=I/s,F=E*c+o,U=Math.sin(F),X=Math.cos(F);w.x=R*U,w.y=-T*n+y,w.z=R*X,u.push(w.x,w.y,w.z),v.set(U,p,X).normalize(),d.push(v.x,v.y,v.z),f.push(E,1-T),A.push(g++)}M.push(A)}for(let S=0;S<s;S++)for(let A=0;A<r;A++){let T=M[A][S],R=M[A+1][S],I=M[A+1][S+1],E=M[A][S+1];(e>0||A!==0)&&(h.push(T,R,E),b+=3),(t>0||A!==r-1)&&(h.push(R,I,E),b+=3)}l.addGroup(x,b,0),x+=b}function _(v){let w=g,b=new ye,p=new k,S=0,A=v===!0?e:t,T=v===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,y*T,0),d.push(0,T,0),f.push(.5,.5),g++;let R=g;for(let I=0;I<=s;I++){let F=I/s*c+o,U=Math.cos(F),X=Math.sin(F);p.x=A*X,p.y=y*T,p.z=A*U,u.push(p.x,p.y,p.z),d.push(0,T,0),b.x=U*.5+.5,b.y=X*.5*T+.5,f.push(b.x,b.y),g++}for(let I=0;I<s;I++){let E=w+I,F=R+I;v===!0?h.push(F,F+1,E):h.push(F+1,F,E),S+=3}l.addGroup(x,S,v===!0?1:2),x+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},on=class i extends Ot{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ba=class i extends vt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(m){let _=new k,v=new k,w=new k;for(let b=0;b<t.length;b+=3)f(t[b+0],_),f(t[b+1],v),f(t[b+2],w),c(_,v,w,m)}function c(m,_,v,w){let b=w+1,p=[];for(let S=0;S<=b;S++){p[S]=[];let A=m.clone().lerp(v,S/b),T=_.clone().lerp(v,S/b),R=b-S;for(let I=0;I<=R;I++)I===0&&S===b?p[S][I]=A:p[S][I]=A.clone().lerp(T,I/R)}for(let S=0;S<b;S++)for(let A=0;A<2*(b-S)-1;A++){let T=Math.floor(A/2);A%2===0?(d(p[S][T+1]),d(p[S+1][T]),d(p[S][T])):(d(p[S][T+1]),d(p[S+1][T+1]),d(p[S+1][T]))}}function l(m){let _=new k;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(m),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let m=new k;for(let _=0;_<r.length;_+=3){m.x=r[_+0],m.y=r[_+1],m.z=r[_+2];let v=y(m)/2/Math.PI+.5,w=x(m)/Math.PI+.5;a.push(v,1-w)}g(),u()}function u(){for(let m=0;m<a.length;m+=6){let _=a[m+0],v=a[m+2],w=a[m+4],b=Math.max(_,v,w),p=Math.min(_,v,w);b>.9&&p<.1&&(_<.2&&(a[m+0]+=1),v<.2&&(a[m+2]+=1),w<.2&&(a[m+4]+=1))}}function d(m){r.push(m.x,m.y,m.z)}function f(m,_){let v=m*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function g(){let m=new k,_=new k,v=new k,w=new k,b=new ye,p=new ye,S=new ye;for(let A=0,T=0;A<r.length;A+=9,T+=6){m.set(r[A+0],r[A+1],r[A+2]),_.set(r[A+3],r[A+4],r[A+5]),v.set(r[A+6],r[A+7],r[A+8]),b.set(a[T+0],a[T+1]),p.set(a[T+2],a[T+3]),S.set(a[T+4],a[T+5]),w.copy(m).add(_).add(v).divideScalar(3);let R=y(w);M(b,T+0,m,R),M(p,T+2,_,R),M(S,T+4,v,R)}}function M(m,_,v,w){w<0&&m.x===1&&(a[_]=m.x-1),v.x===0&&v.z===0&&(a[_]=w/2/Math.PI+.5)}function y(m){return Math.atan2(m.z,-m.x)}function x(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},_a=class i extends ba{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ye:new k);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],a=[],o=new k,c=new at;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new k)}r[0]=new k,a[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ut(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ut(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},_r=class extends Gn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ye){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cc=class extends _r{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Jh(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Od=new k,Bd=new k,th=new Jh,nh=new Jh,ih=new Jh,hs=class extends Gn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Bd.subVectors(s[0],s[1]).add(s[0]),l=Bd);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Od.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Od),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),M=Math.pow(u.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(h),f);M<1e-4&&(M=1),g<1e-4&&(g=M),y<1e-4&&(y=M),th.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,M,y),nh.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,M,y),ih.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,M,y)}else this.curveType==="catmullrom"&&(th.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),nh.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),ih.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(th.calc(c),nh.calc(c),ih.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function kd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function t0(i,e){let t=1-i;return t*t*e}function n0(i,e){return 2*(1-i)*i*e}function i0(i,e){return i*i*e}function sa(i,e,t,n){return t0(i,e)+n0(i,t)+i0(i,n)}function s0(i,e){let t=1-i;return t*t*t*e}function r0(i,e){let t=1-i;return 3*t*t*i*e}function a0(i,e){return 3*(1-i)*i*i*e}function o0(i,e){return i*i*i*e}function ra(i,e,t,n,s){return s0(i,e)+r0(i,t)+a0(i,n)+o0(i,s)}var va=class extends Gn{constructor(e=new ye,t=new ye,n=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ra(e,s.x,r.x,a.x,o.x),ra(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lc=class extends Gn{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ra(e,s.x,r.x,a.x,o.x),ra(e,s.y,r.y,a.y,o.y),ra(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends Gn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hc=class extends Gn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends Gn{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(sa(e,s.x,r.x,a.x),sa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends Gn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(sa(e,s.x,r.x,a.x),sa(e,s.y,r.y,a.y),sa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(kd(o,c.x,l.x,h.x,u.x),kd(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},uc=Object.freeze({__proto__:null,ArcCurve:cc,CatmullRomCurve3:hs,CubicBezierCurve:va,CubicBezierCurve3:lc,EllipseCurve:_r,LineCurve:ya,LineCurve3:hc,QuadraticBezierCurve:Ma,QuadraticBezierCurve3:Sa,SplineCurve:wa}),dc=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new uc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ds=class extends dc{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ya(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ma(this.currentPoint.clone(),new ye(e,t),new ye(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new va(this.currentPoint.clone(),new ye(e,t),new ye(n,s),new ye(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new wa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new _r(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_i=class extends Ds{constructor(e){super(e),this.uuid=li(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ds().fromJSON(s))}return this}};function c0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Of(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=f0(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,u=c;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<o&&(o=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Ta(r,a,t,o,c,l,0),a}function Of(i,e,t,n,s){let r;if(s===w0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=zd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=zd(a/n|0,i[a],i[a+1],r);return r&&vr(r,r.next)&&(Ea(r),r=r.next),r}function Ns(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(vr(t,t.next)||Ut(t.prev,t,t.next)===0)){if(Ea(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ta(i,e,t,n,s,r,a){if(!i)return;!a&&r&&b0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?h0(i,n,s,r):l0(i)){e.push(c.i,i.i,l.i),Ea(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=u0(Ns(i),e),Ta(i,e,t,n,s,r,2)):a===2&&d0(i,e,t,n,s,r):Ta(Ns(i),e,t,n,s,r,1);break}}}function l0(i){let e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ea(s,o,r,c,a,l,g.x,g.y)&&Ut(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function h0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ut(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),g=Math.min(h,u,d),M=Math.max(o,c,l),y=Math.max(h,u,d),x=dh(f,g,e,t,n),m=dh(M,y,e,t,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=x&&v&&v.z<=m;){if(_.x>=f&&_.x<=M&&_.y>=g&&_.y<=y&&_!==s&&_!==a&&ea(o,h,c,u,l,d,_.x,_.y)&&Ut(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=M&&v.y>=g&&v.y<=y&&v!==s&&v!==a&&ea(o,h,c,u,l,d,v.x,v.y)&&Ut(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=x;){if(_.x>=f&&_.x<=M&&_.y>=g&&_.y<=y&&_!==s&&_!==a&&ea(o,h,c,u,l,d,_.x,_.y)&&Ut(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=m;){if(v.x>=f&&v.x<=M&&v.y>=g&&v.y<=y&&v!==s&&v!==a&&ea(o,h,c,u,l,d,v.x,v.y)&&Ut(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function u0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!vr(n,s)&&kf(n,t,t.next,s)&&Aa(n,s)&&Aa(s,n)&&(e.push(n.i,t.i,s.i),Ea(t),Ea(t.next),t=i=s),t=t.next}while(t!==i);return Ns(t)}function d0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&y0(a,o)){let c=zf(a,o);a=Ns(a,a.next),c=Ns(c,c.next),Ta(a,e,t,n,s,r,0),Ta(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function f0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Of(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(v0(l))}s.sort(p0);for(let r=0;r<s.length;r++)t=m0(s[r],t);return t}function p0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function m0(i,e){let t=g0(i,e);if(!t)return e;let n=zf(t,i);return Ns(n,n.next),Ns(t,t.next)}function g0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(vr(i,t))return t;do{if(vr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Bf(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Aa(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&x0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function x0(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function b0(i,e,t,n){let s=i;do s.z===0&&(s.z=dh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_0(s)}function _0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function dh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function v0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Bf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ea(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Bf(i,e,t,n,s,r,a,o)}function y0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!M0(i,e)&&(Aa(i,e)&&Aa(e,i)&&S0(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||vr(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function vr(i,e){return i.x===e.x&&i.y===e.y}function kf(i,e,t,n){let s=Ho(Ut(i,e,t)),r=Ho(Ut(i,e,n)),a=Ho(Ut(t,n,i)),o=Ho(Ut(t,n,e));return!!(s!==r&&a!==o||s===0&&Vo(i,t,e)||r===0&&Vo(i,n,e)||a===0&&Vo(t,i,n)||o===0&&Vo(t,e,n))}function Vo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ho(i){return i>0?1:i<0?-1:0}function M0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&kf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Aa(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function S0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zf(i,e){let t=fh(i.i,i.x,i.y),n=fh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function zd(i,e,t,n){let s=fh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function w0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ph=class{static triangulate(e,t,n=2){return c0(e,t,n)}},Pn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Gd(e),Vd(n,e);let a=e.length;t.forEach(Gd);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Vd(n,t[c]);let o=ph.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Gd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Vd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Oi=class i extends vt{constructor(e=new _i([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new it(s,3)),this.setAttribute("uv",new it(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:T0,_,v=!1,w,b,p,S;if(x){_=x.getSpacedPoints(h),v=!0,d=!1;let W=x.isCatmullRomCurve3?x.closed:!1;w=x.computeFrenetFrames(h,W),b=new k,p=new k,S=new k}d||(y=0,f=0,g=0,M=0);let A=o.extractPoints(l),T=A.shape,R=A.holes;!Pn.isClockWise(T)&&(T=T.reverse());for(let W=0,Q=R.length;W<Q;W++){let re=R[W];Pn.isClockWise(re)&&(R[W]=re.reverse())}function E(W){let re=10000000000000001e-36,Se=W[0];for(let xe=1;xe<=W.length;xe++){let Te=xe%W.length,ve=W[Te],ke=ve.x-Se.x,Re=ve.y-Se.y,Oe=ke*ke+Re*Re,z=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(Se.x),Math.abs(Se.y)),tt=re*z*z;if(Oe<=tt){W.splice(Te,1),xe--;continue}Se=ve}}E(T),R.forEach(E);let F=R.length,U=T;for(let W=0;W<F;W++){let Q=R[W];T=T.concat(Q)}function X(W,Q,re){return Q||nt("ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(Q,re)}let K=T.length;function O(W,Q,re){let Se,xe,Te,ve=W.x-Q.x,ke=W.y-Q.y,Re=re.x-W.x,Oe=re.y-W.y,z=ve*ve+ke*ke,tt=ve*Oe-ke*Re;if(Math.abs(tt)>Number.EPSILON){let Ve=Math.sqrt(z),lt=Math.sqrt(Re*Re+Oe*Oe),Ee=Q.x-ke/Ve,ht=Q.y+ve/Ve,$e=re.x-Oe/lt,Ze=re.y+Re/lt,D=(($e-Ee)*Oe-(Ze-ht)*Re)/(ve*Oe-ke*Re);Se=Ee+ve*D-W.x,xe=ht+ke*D-W.y;let C=Se*Se+xe*xe;if(C<=2)return new ye(Se,xe);Te=Math.sqrt(C/2)}else{let Ve=!1;ve>Number.EPSILON?Re>Number.EPSILON&&(Ve=!0):ve<-Number.EPSILON?Re<-Number.EPSILON&&(Ve=!0):Math.sign(ke)===Math.sign(Oe)&&(Ve=!0),Ve?(Se=-ke,xe=ve,Te=Math.sqrt(z)):(Se=ve,xe=ke,Te=Math.sqrt(z/2))}return new ye(Se/Te,xe/Te)}let L=[];for(let W=0,Q=U.length,re=Q-1,Se=W+1;W<Q;W++,re++,Se++)re===Q&&(re=0),Se===Q&&(Se=0),L[W]=O(U[W],U[re],U[Se]);let Y=[],H,ie=L.concat();for(let W=0,Q=F;W<Q;W++){let re=R[W];H=[];for(let Se=0,xe=re.length,Te=xe-1,ve=Se+1;Se<xe;Se++,Te++,ve++)Te===xe&&(Te=0),ve===xe&&(ve=0),H[Se]=O(re[Se],re[Te],re[ve]);Y.push(H),ie=ie.concat(H)}let le;if(y===0)le=Pn.triangulateShape(U,R);else{let W=[],Q=[];for(let re=0;re<y;re++){let Se=re/y,xe=f*Math.cos(Se*Math.PI/2),Te=g*Math.sin(Se*Math.PI/2)+M;for(let ve=0,ke=U.length;ve<ke;ve++){let Re=X(U[ve],L[ve],Te);ee(Re.x,Re.y,-xe),Se===0&&W.push(Re)}for(let ve=0,ke=F;ve<ke;ve++){let Re=R[ve];H=Y[ve];let Oe=[];for(let z=0,tt=Re.length;z<tt;z++){let Ve=X(Re[z],H[z],Te);ee(Ve.x,Ve.y,-xe),Se===0&&Oe.push(Ve)}Se===0&&Q.push(Oe)}}le=Pn.triangulateShape(W,Q)}let G=le.length,Z=g+M;for(let W=0;W<K;W++){let Q=d?X(T[W],ie[W],Z):T[W];v?(p.copy(w.normals[0]).multiplyScalar(Q.x),b.copy(w.binormals[0]).multiplyScalar(Q.y),S.copy(_[0]).add(p).add(b),ee(S.x,S.y,S.z)):ee(Q.x,Q.y,0)}for(let W=1;W<=h;W++)for(let Q=0;Q<K;Q++){let re=d?X(T[Q],ie[Q],Z):T[Q];v?(p.copy(w.normals[W]).multiplyScalar(re.x),b.copy(w.binormals[W]).multiplyScalar(re.y),S.copy(_[W]).add(p).add(b),ee(S.x,S.y,S.z)):ee(re.x,re.y,u/h*W)}for(let W=y-1;W>=0;W--){let Q=W/y,re=f*Math.cos(Q*Math.PI/2),Se=g*Math.sin(Q*Math.PI/2)+M;for(let xe=0,Te=U.length;xe<Te;xe++){let ve=X(U[xe],L[xe],Se);ee(ve.x,ve.y,u+re)}for(let xe=0,Te=R.length;xe<Te;xe++){let ve=R[xe];H=Y[xe];for(let ke=0,Re=ve.length;ke<Re;ke++){let Oe=X(ve[ke],H[ke],Se);v?ee(Oe.x,Oe.y+_[h-1].y,_[h-1].x+re):ee(Oe.x,Oe.y,u+re)}}}ae(),B();function ae(){let W=s.length/3;if(d){let Q=0,re=K*Q;for(let Se=0;Se<G;Se++){let xe=le[Se];be(xe[2]+re,xe[1]+re,xe[0]+re)}Q=h+y*2,re=K*Q;for(let Se=0;Se<G;Se++){let xe=le[Se];be(xe[0]+re,xe[1]+re,xe[2]+re)}}else{for(let Q=0;Q<G;Q++){let re=le[Q];be(re[2],re[1],re[0])}for(let Q=0;Q<G;Q++){let re=le[Q];be(re[0]+K*h,re[1]+K*h,re[2]+K*h)}}n.addGroup(W,s.length/3-W,0)}function B(){let W=s.length/3,Q=0;j(U,Q),Q+=U.length;for(let re=0,Se=R.length;re<Se;re++){let xe=R[re];j(xe,Q),Q+=xe.length}n.addGroup(W,s.length/3-W,1)}function j(W,Q){let re=W.length;for(;--re>=0;){let Se=re,xe=re-1;xe<0&&(xe=W.length-1);for(let Te=0,ve=h+y*2;Te<ve;Te++){let ke=K*Te,Re=K*(Te+1),Oe=Q+Se+ke,z=Q+xe+ke,tt=Q+xe+Re,Ve=Q+Se+Re;$(Oe,z,tt,Ve)}}}function ee(W,Q,re){c.push(W),c.push(Q),c.push(re)}function be(W,Q,re){he(W),he(Q),he(re);let Se=s.length/3,xe=m.generateTopUV(n,s,Se-3,Se-2,Se-1);me(xe[0]),me(xe[1]),me(xe[2])}function $(W,Q,re,Se){he(W),he(Q),he(Se),he(Q),he(re),he(Se);let xe=s.length/3,Te=m.generateSideWallUV(n,s,xe-6,xe-3,xe-2,xe-1);me(Te[0]),me(Te[1]),me(Te[3]),me(Te[1]),me(Te[2]),me(Te[3])}function he(W){s.push(c[W*3+0]),s.push(c[W*3+1]),s.push(c[W*3+2])}function me(W){r.push(W.x),r.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return A0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new uc[s.type]().fromJSON(s)),new i(n,e.options)}},T0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ye(r,a),new ye(o,c),new ye(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],M=e[r*3],y=e[r*3+1],x=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ye(a,1-c),new ye(l,1-u),new ye(d,1-g),new ye(M,1-x)]:[new ye(o,1-c),new ye(h,1-u),new ye(f,1-g),new ye(y,1-x)]}};function A0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ra=class i extends vt{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ut(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new k,d=new ye,f=new k,g=new k,M=new k,y=0,x=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:y=e[m+1].x-e[m].x,x=e[m+1].y-e[m].y,f.x=x*1,f.y=-y,f.z=x*0,M.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:M.normalize(),c.push(M.x,M.y,M.z);break;default:y=e[m+1].x-e[m].x,x=e[m+1].y-e[m].y,f.x=x*1,f.y=-y,f.z=x*0,g.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),c.push(f.x,f.y,f.z),M.copy(g)}for(let m=0;m<=t;m++){let _=n+m*h*s,v=Math.sin(_),w=Math.cos(_);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*v,u.y=e[b].y,u.z=e[b].x*w,a.push(u.x,u.y,u.z),d.x=m/t,d.y=b/(e.length-1),o.push(d.x,d.y);let p=c[3*b+0]*v,S=c[3*b+1],A=c[3*b+0]*w;l.push(p,S,A)}}for(let m=0;m<t;m++)for(let _=0;_<e.length-1;_++){let v=_+m*e.length,w=v,b=v+e.length,p=v+e.length+1,S=v+1;r.push(w,b,S),r.push(p,S,b)}this.setIndex(r),this.setAttribute("position",new it(a,3)),this.setAttribute("uv",new it(o,2)),this.setAttribute("normal",new it(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Ca=class i extends ba{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Yn=class i extends vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],M=[],y=[];for(let x=0;x<h;x++){let m=x*d-a;for(let _=0;_<l;_++){let v=_*u-r;g.push(v,-m,0),M.push(0,0,1),y.push(_/o),y.push(1-x/c)}}for(let x=0;x<c;x++)for(let m=0;m<o;m++){let _=m+l*x,v=m+l*(x+1),w=m+1+l*(x+1),b=m+1+l*x;f.push(_,v,b),f.push(v,w,b)}this.setIndex(f),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(M,3)),this.setAttribute("uv",new it(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Kt=class i extends vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new k,d=new k,f=[],g=[],M=[],y=[];for(let x=0;x<=n;x++){let m=[],_=x/n,v=a+_*o,w=e*Math.cos(v),b=Math.sqrt(e*e-w*w),p=0;x===0&&a===0?p=.5/t:x===n&&c===Math.PI&&(p=-.5/t);for(let S=0;S<=t;S++){let A=S/t,T=s+A*r;u.x=-b*Math.cos(T),u.y=w,u.z=b*Math.sin(T),g.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),y.push(A+p,1-_),m.push(l++)}h.push(m)}for(let x=0;x<n;x++)for(let m=0;m<t;m++){let _=h[x][m+1],v=h[x][m],w=h[x+1][m],b=h[x+1][m+1];(x!==0||a>0)&&f.push(_,v,b),(x!==n-1||c<Math.PI)&&f.push(v,w,b)}this.setIndex(f),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(M,3)),this.setAttribute("uv",new it(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fs=class i extends vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new k,f=new k,g=new k;for(let M=0;M<=n;M++){let y=a+M/n*o;for(let x=0;x<=s;x++){let m=x/s*r;f.x=(e+t*Math.cos(y))*Math.cos(m),f.y=(e+t*Math.cos(y))*Math.sin(m),f.z=t*Math.sin(y),l.push(f.x,f.y,f.z),d.x=e*Math.cos(m),d.y=e*Math.sin(m),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(x/s),u.push(M/n)}}for(let M=1;M<=n;M++)for(let y=1;y<=s;y++){let x=(s+1)*M+y-1,m=(s+1)*(M-1)+y-1,_=(s+1)*(M-1)+y,v=(s+1)*M+y;c.push(x,m,v),c.push(m,_,v)}this.setIndex(c),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Pa=class i extends vt{constructor(e=new Sa(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,c=new k,l=new ye,h=new k,u=[],d=[],f=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(f,2));function M(){for(let _=0;_<t;_++)y(_);y(r===!1?t:0),m(),x()}function y(_){h=e.getPointAt(_/t,h);let v=a.normals[_],w=a.binormals[_];for(let b=0;b<=s;b++){let p=b/s*Math.PI*2,S=Math.sin(p),A=-Math.cos(p);c.x=A*v.x+S*w.x,c.y=A*v.y+S*w.y,c.z=A*v.z+S*w.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function x(){for(let _=1;_<=t;_++)for(let v=1;v<=s;v++){let w=(s+1)*(_-1)+(v-1),b=(s+1)*_+(v-1),p=(s+1)*_+v,S=(s+1)*(_-1)+v;g.push(w,b,S),g.push(b,p,S)}}function m(){for(let _=0;_<=t;_++)for(let v=0;v<=s;v++)l.x=_/t,l.y=v/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new uc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Vs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Hd(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Hd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function xn(i){let e={};for(let t=0;t<i.length;t++){let n=Vs(i[t]);for(let s in n)e[s]=n[s]}return e}function Hd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function E0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Gf={clone:Vs,merge:xn},R0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R0,this.fragmentShader=C0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=E0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m4":this.uniforms[n].value=new at().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fc=class extends cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Tt=class extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},En=class extends Tt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var pc=class extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mc=class extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ta(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function P0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Wd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function I0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gc=class extends vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ch,endingEnd:ch}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case lh:r=e,o=2*t-n;break;case hh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case lh:a=e,c=2*n-t;break;case hh:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),M=g*g,y=M*g,x=-d*y+2*d*M-d*g,m=(1+d)*y+(-1.5-2*d)*M+(-.5+d)*g+1,_=(-1-f)*y+(1.5+f)*M+.5*g,v=f*y-f*M;for(let w=0;w!==o;++w)r[w]=x*a[h+w]+m*a[l+w]+_*a[c+w]+v*a[u+w];return r}},xc=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},bc=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_c=class extends vi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),M=1-g;for(let y=0;y!==o;++y)r[y]=a[l+y]*M+a[c+y]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let M=a[l+g],y=a[c+g],x=f*d+g*2,m=u[x],_=u[x+1],v=e*d+g*2,w=h[v],b=h[v+1],p=D0(n,t,m,w,s);r[g]=Vf(p,M,_,b,y)}return r}};function Vf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function L0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function D0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Vf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=L0(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rs(t,this.TimeBufferType),this.values=rs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rs(e.times,Array),values:rs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ta(e.settings)&&(n.settings={inTangents:rs(e.settings.inTangents,Array),outTangents:rs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _c(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case As:t=this.InterpolantFactoryMethodDiscrete;break;case Es:t=this.InterpolantFactoryMethodLinear;break;case Ko:t=this.InterpolantFactoryMethodSmooth;break;case oh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return As;case this.InterpolantFactoryMethodLinear:return Es;case this.InterpolantFactoryMethodSmooth:return Ko;case this.InterpolantFactoryMethodBezier:return oh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ta(this.settings)&&(qd(this.settings.inTangents,e),qd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ta(this.settings)&&(Xd(this.settings.inTangents,e),Xd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){nt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){nt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&bm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){nt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ko,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let M=t[u+g];if(M!==t[d+g]||M!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Xd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Es;var Bi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=As;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};Ia.prototype.ValueTypeName="color";var ki=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};ki.prototype.ValueTypeName="number";var vc=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Xt.slerpFlat(r,0,a,l-o,a,l,c);return r}},zi=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}};zi.prototype.ValueTypeName="quaternion";zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=As;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};us.prototype.ValueTypeName="vector";var La=class{constructor(e="",t=-1,n=[],s=Sf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=li(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(F0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Nn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=P0(c);c=Wd(c,1,h),l=Wd(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new ki(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function N0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ki;case"vector":case"vector2":case"vector3":case"vector4":return us;case"color":return Ia;case"quaternion":return zi;case"bool":case"boolean":return Bi;case"string":return Gi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function F0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=N0(i.type);if(i.times===void 0){let n=[],s=[];I0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ta(i.settings)&&(t.settings={inTangents:rs(i.settings.inTangents,Float32Array),outTangents:rs(i.settings.outTangents,Float32Array)}),t}var gi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Kd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Kd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Kd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var yc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hf=new yc,ai=class{constructor(e){this.manager=e!==void 0?e:Hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ai.DEFAULT_MATERIAL_NAME="__DEFAULT";var Li={},mh=class extends Error{constructor(e,t){super(e),this.response=t}},Us=class extends ai{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=gi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Li[e]!==void 0){Li[e].push({onLoad:t,onProgress:n,onError:s});return}Li[e]=[],Li[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Je("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Li[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,M=0,y=new ReadableStream({start(x){m();function m(){u.read().then(({done:_,value:v})=>{if(_)x.close();else{M+=v.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:M,total:f});for(let b=0,p=h.length;b<p;b++){let S=h[b];S.onProgress&&S.onProgress(w)}x.enqueue(v),m()}},_=>{x.error(_)})}}});return new Response(y)}else throw new mh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{gi.add(`file:${e}`,l);let h=Li[e];delete Li[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Li[e];if(h===void 0)throw this.manager.itemError(e),l;delete Li[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var nr=new WeakMap,Mc=class extends ai{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=gi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=nr.get(a);u===void 0&&(u=[],nr.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=lr("img");function c(){h(),t&&t(this);let u=nr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}nr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),gi.remove(`image:${e}`);let d=nr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}nr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),gi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Da=class extends ai{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new os,o=new Us(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(c){let l;try{l=r.parse(c)}catch(h){s!==void 0?s(h):nt(h);return}r._applyTexData(a,l),t&&t(a,l)},n,s),a}createDataTexture(e){let t=new os;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:mn,e.wrapT=t.wrapT!==void 0?t.wrapT:mn,e.magFilter=t.magFilter!==void 0?t.magFilter:St,e.minFilter=t.minFilter!==void 0?t.minFilter:St,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=gn),t.mipmapCount===1&&(e.minFilter=St),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Na=class extends ai{constructor(e){super(e)}load(e,t,n,s){let r=new Gt,a=new Mc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},yr=class extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var sh=new at,jd=new k,Yd=new k,Mr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;jd.setFromMatrixPosition(e.matrixWorld),t.position.copy(jd),Yd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===cr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wo=new k,qo=new Xt,mi=new k,Fa=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wo,qo,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wo,qo,mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Wo,qo,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wo,qo,mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ss=new k,Jd=new ye,Zd=new ye,Zt=class extends Fa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,Jd,Zd),t.subVectors(Zd,Jd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(na*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gh=class extends Mr{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Rs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ua=class extends yr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new gh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},xh=class extends Mr{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}},Oa=class extends yr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Vi=class extends Fa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bh=class extends Mr{constructor(){super(new Vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Os=class extends yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new bh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Hi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var rh=new WeakMap,Ba=class extends ai{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Je("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Je("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=gi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{rh.has(a)===!0?(s&&s(rh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return gi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),rh.set(c,l),gi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});gi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ir=-90,sr=1,Sr=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(ir,sr,e,t);s.layers=this.layers,this.add(s);let r=new Zt(ir,sr,e,t);r.layers=this.layers,this.add(r);let a=new Zt(ir,sr,e,t);a.layers=this.layers,this.add(a);let o=new Zt(ir,sr,e,t);o.layers=this.layers,this.add(o);let c=new Zt(ir,sr,e,t);c.layers=this.layers,this.add(c);let l=new Zt(ir,sr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Sc=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var $h="\\[\\]\\.:\\/",U0=new RegExp("["+$h+"]","g"),Qh="[^"+$h+"]",O0="[^"+$h.replace("\\.","")+"]",B0=/((?:WC+[\/:])*)/.source.replace("WC",Qh),k0=/(WCOD+)?/.source.replace("WCOD",O0),z0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qh),G0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qh),V0=new RegExp("^"+B0+k0+z0+G0+"$"),H0=["material","materials","bones","map"],Xo=["__proto__","constructor","prototype"],_h=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(U0,"")}static parseTrackName(e){let t=V0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);H0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(Xo.includes(n)||Xo.includes(t.objectIndex)||Xo.includes(s)||Xo.includes(r)){nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=_h;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var My=new Float32Array(1);var vh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var Di=W0();function W0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function q0(i){Math.abs(i)>65504&&Je("DataUtils.toHalfFloat(): Value out of range."),i=ut(i,-65504,65504),Di.floatView[0]=i;let e=Di.uint32View[0],t=e>>23&511;return Di.baseTable[t]+((e&8388607)>>Di.shiftTable[t])}function X0(i){let e=i>>10;return Di.uint32View[0]=Di.mantissaTable[Di.offsetTable[e]+(i&1023)]+Di.exponentTable[e],Di.floatView[0]}var yi=class{static toHalfFloat(e){return q0(e)}static fromHalfFloat(e){return X0(e)}};function eu(i,e,t,n){let s=K0(n);switch(t){case kh:return i*e;case Rc:return i*e/s.components*s.byteLength;case Cc:return i*e/s.components*s.byteLength;case fs:return i*e*2/s.components*s.byteLength;case Pc:return i*e*2/s.components*s.byteLength;case zh:return i*e*3/s.components*s.byteLength;case Rn:return i*e*4/s.components*s.byteLength;case Ic:return i*e*4/s.components*s.byteLength;case Ha:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dc:case Fc:return Math.max(i,16)*Math.max(e,8)/4;case Lc:case Nc:return Math.max(i,8)*Math.max(e,8)/2;case Uc:case Oc:case kc:case zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bc:case Ka:case Gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case $c:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case nl:case il:case sl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case rl:case al:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ja:case ol:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function K0(i){switch(i){case Fn:case Fh:return{byteLength:1,components:1};case Er:case Uh:case hn:return{byteLength:2,components:1};case Ac:case Ec:return{byteLength:2,components:4};case oi:case Tc:case nn:return{byteLength:4,components:1};case Oh:case Bh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function up(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Y0(i){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,u),c.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let u=l.array,d=l.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let M=d[f],y=d[g];y.start<=M.start+M.count+1?M.count=Math.max(M.count,y.start+y.count-M.start):(++f,d[f]=y)}d.length=f+1;for(let g=0,M=d.length;g<M;g++){let y=d[g];i.bufferSubData(h,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var J0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z0=`#ifdef USE_ALPHAHASH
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
#endif`,$0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ng=`#ifdef USE_AOMAP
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
#endif`,ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sg=`#ifdef USE_BATCHING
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
#endif`,rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lg=`#ifdef USE_IRIDESCENCE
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
#endif`,hg=`#ifdef USE_BUMPMAP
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_g=`#define PI 3.141592653589793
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
} // validated`,vg=`vec3 transformedNormal = objectNormal;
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
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ug=`#ifdef USE_GRADIENTMAP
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
}`,Og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gg=`#ifdef USE_ANISOTROPY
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
#endif`,Vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xg=`PhysicalMaterial material;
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
#endif`,Kg=`uniform sampler2D dfgLUT;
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
}`,jg=`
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
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rx=`#if defined( USE_POINTS_UV )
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
#endif`,ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ox=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lx=`#if defined( USE_MORPHCOLORS )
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
#endif`,hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ux=`#ifdef USE_MORPHTARGETS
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
#endif`,dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,px=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bx=`#ifdef USE_NORMALMAP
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
#endif`,_x=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nx=`float getShadowMask() {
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
}`,Fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ux=`#ifdef USE_SKINNING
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
#endif`,Ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hx=`#ifdef USE_TRANSMISSION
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
#endif`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jx=`uniform sampler2D t2D;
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$x=`uniform float backgroundBlurriness;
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tb=`#include <common>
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
}`,nb=`#if DEPTH_PACKING == 3200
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
}`,ib=`#define DISTANCE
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
}`,sb=`#define DISTANCE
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
}`,rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ab=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ob=`uniform float scale;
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
}`,cb=`uniform vec3 diffuse;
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
}`,lb=`#include <common>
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
}`,hb=`uniform vec3 diffuse;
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
}`,ub=`#define LAMBERT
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
}`,db=`#define LAMBERT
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
}`,fb=`#define MATCAP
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
}`,pb=`#define MATCAP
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
}`,mb=`#define NORMAL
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
}`,gb=`#define NORMAL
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
}`,xb=`#define PHONG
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
}`,bb=`#define PHONG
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
}`,_b=`#define STANDARD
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
}`,vb=`#define STANDARD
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
}`,yb=`#define TOON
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
}`,Mb=`#define TOON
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
}`,Sb=`uniform float size;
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
}`,wb=`uniform vec3 diffuse;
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
}`,Tb=`#include <common>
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
}`,Ab=`uniform vec3 color;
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
}`,Eb=`uniform float rotation;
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
}`,Rb=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:J0,alphahash_pars_fragment:Z0,alphamap_fragment:$0,alphamap_pars_fragment:Q0,alphatest_fragment:eg,alphatest_pars_fragment:tg,aomap_fragment:ng,aomap_pars_fragment:ig,batching_pars_vertex:sg,batching_vertex:rg,begin_vertex:ag,beginnormal_vertex:og,bsdfs:cg,iridescence_fragment:lg,bumpmap_pars_fragment:hg,clipping_planes_fragment:ug,clipping_planes_pars_fragment:dg,clipping_planes_pars_vertex:fg,clipping_planes_vertex:pg,color_fragment:mg,color_pars_fragment:gg,color_pars_vertex:xg,color_vertex:bg,common:_g,defaultnormal_vertex:vg,displacementmap_pars_vertex:yg,displacementmap_vertex:Mg,emissivemap_fragment:Sg,emissivemap_pars_fragment:wg,colorspace_fragment:Tg,colorspace_pars_fragment:Ag,envmap_fragment:Eg,envmap_common_pars_fragment:Rg,envmap_pars_fragment:Cg,envmap_pars_vertex:Pg,envmap_physical_pars_fragment:Gg,envmap_vertex:Ig,fog_vertex:Lg,fog_pars_vertex:Dg,fog_fragment:Ng,fog_pars_fragment:Fg,gradientmap_pars_fragment:Ug,lightmap_pars_fragment:Og,lights_lambert_fragment:Bg,lights_lambert_pars_fragment:kg,lights_pars_begin:zg,lights_toon_fragment:Vg,lights_toon_pars_fragment:Hg,lights_phong_fragment:Wg,lights_phong_pars_fragment:qg,lights_physical_fragment:Xg,lights_physical_pars_fragment:Kg,lights_fragment_begin:jg,lights_fragment_maps:Yg,lights_fragment_end:Jg,lightprobes_pars_fragment:Zg,logdepthbuf_fragment:$g,logdepthbuf_pars_fragment:Qg,logdepthbuf_pars_vertex:ex,logdepthbuf_vertex:tx,map_fragment:nx,map_pars_fragment:ix,map_particle_fragment:sx,map_particle_pars_fragment:rx,metalnessmap_fragment:ax,metalnessmap_pars_fragment:ox,morphinstance_vertex:cx,morphcolor_vertex:lx,morphnormal_vertex:hx,morphtarget_pars_vertex:ux,morphtarget_vertex:dx,normal_fragment_begin:fx,normal_fragment_maps:px,normal_pars_fragment:mx,normal_pars_vertex:gx,normal_vertex:xx,normalmap_pars_fragment:bx,clearcoat_normal_fragment_begin:_x,clearcoat_normal_fragment_maps:vx,clearcoat_pars_fragment:yx,iridescence_pars_fragment:Mx,opaque_fragment:Sx,packing:wx,premultiplied_alpha_fragment:Tx,project_vertex:Ax,dithering_fragment:Ex,dithering_pars_fragment:Rx,roughnessmap_fragment:Cx,roughnessmap_pars_fragment:Px,shadowmap_pars_fragment:Ix,shadowmap_pars_vertex:Lx,shadowmap_vertex:Dx,shadowmask_pars_fragment:Nx,skinbase_vertex:Fx,skinning_pars_vertex:Ux,skinning_vertex:Ox,skinnormal_vertex:Bx,specularmap_fragment:kx,specularmap_pars_fragment:zx,tonemapping_fragment:Gx,tonemapping_pars_fragment:Vx,transmission_fragment:Hx,transmission_pars_fragment:Wx,uv_pars_fragment:qx,uv_pars_vertex:Xx,uv_vertex:Kx,worldpos_vertex:jx,background_vert:Yx,background_frag:Jx,backgroundCube_vert:Zx,backgroundCube_frag:$x,cube_vert:Qx,cube_frag:eb,depth_vert:tb,depth_frag:nb,distance_vert:ib,distance_frag:sb,equirect_vert:rb,equirect_frag:ab,linedashed_vert:ob,linedashed_frag:cb,meshbasic_vert:lb,meshbasic_frag:hb,meshlambert_vert:ub,meshlambert_frag:db,meshmatcap_vert:fb,meshmatcap_frag:pb,meshnormal_vert:mb,meshnormal_frag:gb,meshphong_vert:xb,meshphong_frag:bb,meshphysical_vert:_b,meshphysical_frag:vb,meshtoon_vert:yb,meshtoon_frag:Mb,points_vert:Sb,points_frag:wb,shadow_vert:Tb,shadow_frag:Ab,sprite_vert:Eb,sprite_frag:Rb},Qa=class extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ma(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jn(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:ks});r.uniforms.tEquirect.value=t;let a=new Mt(s,r),o=t.minFilter;return t.minFilter===gn&&(t.minFilter=St),new Sr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},dl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Sr(1,10,null),this._boxMesh=new Mt(new jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Wi||e.mapping===ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=qf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function fl(i,e,t){return new Qa(i,{minFilter:gn,generateMipmaps:e,type:hn,colorSpace:$t,depthBuffer:t})}function Ir(i,e,t){return new cn({name:i,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:ln,blending:ks,depthTest:!1,depthWrite:!1})}function Wf(i){return Ir(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qf(i){return Ir(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Cb=256,Xf=256,Pb=512,iu=class{constructor(e){this._cubeMapGenerator=new dl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ja(6/r),16),Cb),o=Math.min(2*a,Xf),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=fl(a,!1,!1),n.texture.minFilter=St);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ib());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Wi||e.mapping===ds?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ja(s),Xf),Pb);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ib(){return Ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ge={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Ti={basic:{uniforms:xn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:xn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:xn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:xn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:xn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new qe(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:xn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:xn([Ge.points,Ge.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:xn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:xn([Ge.common,Ge.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:xn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:xn([Ge.sprite,Ge.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:xn([Ge.common,Ge.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:xn([Ge.lights,Ge.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Ti.physical={uniforms:xn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var hl={r:0,b:0,g:0},Lb=new at,dp=new ct;dp.set(-1,0,0,0,1,0,0,0,1);function Db(i,e,t,n,s,r){let a=new qe(0),o=s===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,g=null;function M(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let p=b.mapping;(p===Wi||p===ds||p===za||p===Ga)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=y(w):b=e.get(b)}return b}function y(w){let b=w.background,p=f.get(w);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(w,p));let S=w.backgroundBlurriness;if(p.texture!==b||p.version!==b.pmremVersion||p.blurriness!==S){let A=b.image;if(!(A&&(b.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;g===null&&(g=new iu(i)),p.renderTarget=g.fromTexture(b,S,p.renderTarget),p.texture!==b&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),b.addEventListener("dispose",p.onTextureDispose),p.texture=b),p.version=b.pmremVersion,p.blurriness=S}return p.renderTarget.texture}function x(w){let b=!1,p=M(w);p===null?_(a,o):p&&p.isColor&&(_(p,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,b){let p=M(b);p&&p.isCubeTexture?(l===void 0&&(l=new Mt(new jn(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:Vs(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Lb.makeRotationFromEuler(b.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(dp),l.material.toneMapped=ft.getTransfer(p.colorSpace)!==wt,(h!==p||u!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new Mt(new Yn(2,2),new cn({name:"BackgroundMaterial",uniforms:Vs(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ft.getTransfer(p.colorSpace)!==wt,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function _(w,b){w.getRGB(hl,Zh(i)),t.buffers.color.setClear(hl.r,hl.g,hl.b,b,r)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,_(a,o)},render:x,addToRenderList:m,dispose:v}}function Nb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(R,I,E,F,U){let X=!1,K=u(R,F,E,I);r!==K&&(r=K,l(r.object)),X=f(R,F,E,U),X&&g(R,F,E,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,v(R,I,E,F),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return i.createVertexArray()}function l(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function u(R,I,E,F){let U=F.wireframe===!0,X=n[I.id];X===void 0&&(X={},n[I.id]=X);let K=R.isInstancedMesh===!0?R.id:0,O=X[K];O===void 0&&(O={},X[K]=O);let L=O[E.id];L===void 0&&(L={},O[E.id]=L);let Y=L[U];return Y===void 0&&(Y=d(c()),L[U]=Y),Y}function d(R){let I=[],E=[],F=[];for(let U=0;U<t;U++)I[U]=0,E[U]=0,F[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:E,attributeDivisors:F,object:R,attributes:{},index:null}}function f(R,I,E,F){let U=r.attributes,X=I.attributes,K=0,O=E.getAttributes();for(let L in O)if(O[L].location>=0){let H=U[L],ie=X[L];if(ie===void 0&&(L==="instanceMatrix"&&R.instanceMatrix&&(ie=R.instanceMatrix),L==="instanceColor"&&R.instanceColor&&(ie=R.instanceColor)),H===void 0||H.attribute!==ie||ie&&H.data!==ie.data)return!0;K++}return r.attributesNum!==K||r.index!==F}function g(R,I,E,F){let U={},X=I.attributes,K=0,O=E.getAttributes();for(let L in O)if(O[L].location>=0){let H=X[L];H===void 0&&(L==="instanceMatrix"&&R.instanceMatrix&&(H=R.instanceMatrix),L==="instanceColor"&&R.instanceColor&&(H=R.instanceColor));let ie={};ie.attribute=H,H&&H.data&&(ie.data=H.data),U[L]=ie,K++}r.attributes=U,r.attributesNum=K,r.index=F}function M(){let R=r.newAttributes;for(let I=0,E=R.length;I<E;I++)R[I]=0}function y(R){x(R,0)}function x(R,I){let E=r.newAttributes,F=r.enabledAttributes,U=r.attributeDivisors;E[R]=1,F[R]===0&&(i.enableVertexAttribArray(R),F[R]=1),U[R]!==I&&(i.vertexAttribDivisor(R,I),U[R]=I)}function m(){let R=r.newAttributes,I=r.enabledAttributes;for(let E=0,F=I.length;E<F;E++)I[E]!==R[E]&&(i.disableVertexAttribArray(E),I[E]=0)}function _(R,I,E,F,U,X,K){K===!0?i.vertexAttribIPointer(R,I,E,U,X):i.vertexAttribPointer(R,I,E,F,U,X)}function v(R,I,E,F){M();let U=F.attributes,X=E.getAttributes(),K=I.defaultAttributeValues;for(let O in X){let L=X[O];if(L.location>=0){let Y=U[O];if(Y===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(Y=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(Y=R.instanceColor)),Y!==void 0){let H=Y.normalized,ie=Y.itemSize,le=e.get(Y);if(le===void 0)continue;let G=le.buffer,Z=le.type,ae=le.bytesPerElement,B=Z===i.INT||Z===i.UNSIGNED_INT||Y.gpuType===Tc;if(Y.isInterleavedBufferAttribute){let j=Y.data,ee=j.isInterleavedBuffer===!0?j.stride:j.itemSize,be=Y.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let $=0;$<L.locationSize;$++)x(L.location+$,j.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let $=0;$<L.locationSize;$++)y(L.location+$);i.bindBuffer(i.ARRAY_BUFFER,G);for(let $=0;$<L.locationSize;$++)_(L.location+$,ie/L.locationSize,Z,H,ee*ae,(be+ie/L.locationSize*$)*ae,B)}else{if(Y.isInstancedBufferAttribute){for(let j=0;j<L.locationSize;j++)x(L.location+j,Y.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let j=0;j<L.locationSize;j++)y(L.location+j);i.bindBuffer(i.ARRAY_BUFFER,G);for(let j=0;j<L.locationSize;j++)_(L.location+j,ie/L.locationSize,Z,H,ie*ae,ie/L.locationSize*j*ae,B)}}else if(K!==void 0){let H=K[O];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(L.location,H);break;case 3:i.vertexAttrib3fv(L.location,H);break;case 4:i.vertexAttrib4fv(L.location,H);break;default:i.vertexAttrib1fv(L.location,H)}}}}m()}function w(){A();for(let R in n){let I=n[R];for(let E in I){let F=I[E];for(let U in F){let X=F[U];for(let K in X)h(X[K].object),delete X[K];delete F[U]}}delete n[R]}}function b(R){if(n[R.id]===void 0)return;let I=n[R.id];for(let E in I){let F=I[E];for(let U in F){let X=F[U];for(let K in X)h(X[K].object),delete X[K];delete F[U]}}delete n[R.id]}function p(R){for(let I in n){let E=n[I];for(let F in E){let U=E[F];if(U[R.id]===void 0)continue;let X=U[R.id];for(let K in X)h(X[K].object),delete X[K];delete U[R.id]}}}function S(R){for(let I in n){let E=n[I],F=R.isInstancedMesh===!0?R.id:0,U=E[F];if(U!==void 0){for(let X in U){let K=U[X];for(let O in K)h(K[O].object),delete K[O];delete U[X]}delete E[F],Object.keys(E).length===0&&delete n[I]}}}function A(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:M,enableAttribute:y,disableUnusedAttributes:m}}function Fb(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ub(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Rn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let S=p===hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Fn&&p!==nn&&!S&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Je("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:y,maxAttributes:x,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:v,maxSamples:w,samples:b}}function Ob(i){let e=this,t=null,n=0,s=!1,r=!1,a=new zn,o=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,M=u.clipIntersection,y=u.clipShadows,x=i.get(u);if(!s||g===null||g.length===0||r&&!y)r?h(null):l();else{let m=r?0:n,_=m*4,v=x.clippingState||null;c.value=v,v=h(g,d,_,f);for(let w=0;w!==_;++w)v[w]=t[w];x.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=m}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let M=u!==null?u.length:0,y=null;if(M!==0){if(y=c.value,g!==!0||y===null){let x=f+M*4,m=d.matrixWorldInverse;o.getNormalMatrix(m),(y===null||y.length<x)&&(y=new Float32Array(x));for(let _=0,v=f;_!==M;++_,v+=4)a.copy(u[_]).applyMatrix4(m,o),a.normal.toArray(y,v),y[v+3]=a.constant}c.value=y,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,y}}var Kf=256,Bb=3,kb=20,fp=256,pp=16,zb=3,Gb=new k,Vb=new qe,Pr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Gb}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,M=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(e.background=c.getClearColor(Vb));let y=new Sr(n,s,h);return y.position.copy(o),y.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kf,Ja(e))}_fromTexture(e,t){e.mapping===Wi||e.mapping===ds?this._setSize(e.image.length===0?Kf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fl(e,!1,!1),n=Math.log2(e)-Bb;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Hb(),this._integrationMaterial=Wb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/pp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-zb)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(fp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Hb(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fp}u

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
	`)}function Wb(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pp}},`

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
	`)}function qb(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kb}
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
	`)}function Xb(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===za||f===Ga)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let M=new Qa(g.height);return M.fromEquirectangularTexture(i,d),e.set(d,M),d.addEventListener("dispose",l),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===za||f===Ga,M=f===Wi||f===ds;if(g||M){let y=t.get(d),x=y!==void 0?y.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Pr(i)),y=g?n.fromEquirectangular(d,y):n.fromCubemap(d,y),y.texture.pmremVersion=d.pmremVersion,t.set(d,y),y.texture;if(y!==void 0)return y.texture;{let m=d.image;return g&&m&&m.height>0||M&&m&&c(m)?(n===null&&(n=new Pr(i)),y=g?n.fromEquirectangular(d):n.fromCubemap(d),y.texture.pmremVersion=d.pmremVersion,t.set(d,y),d.addEventListener("dispose",h),y.texture):null}}}return d}function o(d,f){return f===za?d.mapping=Wi:f===Ga&&(d.mapping=ds),d}function c(d){let f=0,g=6;for(let M=0;M<g;M++)d[M]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Kb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Xn("WebGLRenderer: "+n+" extension not supported."),s}}}function jb(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let y in g.attributes)e.remove(g.attributes[y]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let M=r.get(g);M&&(e.remove(M),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function h(g){let M=g.attributes;for(let y in M)e.update(M[y],i.ARRAY_BUFFER)}function u(g){let M=g.index,y=g.attributes.position,x=0;if(y===void 0)return;let m=M!==null?M.count:y.count-1,_=y.count>=65535?pr:fr,v=new _(Math.ceil(m/3)*6,1),w=v.array;if(M!==null){let p=M.array;x=M.version;for(let S=0,A=0;S<m;S+=3){let T=p[S+0],R=p[S+1],I=p[S+2];w[A++]=T,w[A++]=R,w[A++]=R,w[A++]=I,w[A++]=I,w[A++]=T}}else{x=y.version;for(let p=0,S=0;p<m;p+=3){let A=p+0,T=p+1,R=p+2;w[S++]=A,w[S++]=T,w[S++]=T,w[S++]=R,w[S++]=R,w[S++]=A}}v.version=x;let b=r.get(g);b&&e.remove(b),r.set(g,v)}function d(g){let M=r.get(g);if(M){let y=g.index;y!==null&&M.version<y.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let M=s[g].deref();M!==void 0&&c(M)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function Yb(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let M=0;for(let y=0;y<f;y++)M+=d[y];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Jb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Zb(i,e,t){let n=new WeakMap,s=new gt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let A=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),M===!0&&(_=3);let v=o.attributes.position.count*_,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*w*4*u),p=new as(b,v,w,u);p.type=nn,p.needsUpdate=!0;let S=_*4;for(let T=0;T<u;T++){let R=y[T],I=x[T],E=m[T],F=v*w*4*T;for(let U=0;U<R.count;U++){let X=U*S;f===!0&&(s.fromBufferAttribute(R,U),b[F+X+0]=s.x,b[F+X+1]=s.y,b[F+X+2]=s.z,b[F+X+3]=0),g===!0&&(s.fromBufferAttribute(I,U),b[F+X+4]=s.x,b[F+X+5]=s.y,b[F+X+6]=s.z,b[F+X+7]=0),M===!0&&(s.fromBufferAttribute(E,U),b[F+X+8]=s.x,b[F+X+9]=s.y,b[F+X+10]=s.z,b[F+X+11]=E.itemSize===4?s.w:1)}}d={count:u,texture:p,size:new ye(v,w)},n.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let M=0;M<l.length;M++)f+=l[M];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function $b(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Qb={[Eh]:"LINEAR_TONE_MAPPING",[Rh]:"REINHARD_TONE_MAPPING",[Ch]:"CINEON_TONE_MAPPING",[Ph]:"ACES_FILMIC_TONE_MAPPING",[Lh]:"AGX_TONE_MAPPING",[Dh]:"NEUTRAL_TONE_MAPPING",[Ih]:"CUSTOM_TONE_MAPPING"};function e_(i,e,t,n,s,r){let a=new Sn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new vt;h.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new it([0,2,0,0,2,0],2));let u=new fc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Mt(h,u),f=new Vi(-1,1,1,-1,0,1),g=null,M=null,y=!1,x,m=null,_=[],v=!1,w=performance.now();this.setSize=function(b,p){a.setSize(b,p),o!==null&&o.setSize(b,p),c!==null&&c.setSize(b,p);for(let S=0;S<_.length;S++){let A=_[S];A.setSize&&A.setSize(b,p)}},this.setEffects=function(b){_=b,v=_.length>0&&_[0].isRenderPass===!0;let p=a.width,S=a.height;_.length>0&&o===null&&(o=new Sn(p,S,{type:hn,depthBuffer:!1,stencilBuffer:!1}),c=new Sn(p,S,{type:hn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&_.some(T=>T.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&l===null&&(l=new Ui(p,S),r===!0&&(l.format=Si,l.type=Gs)),a.dispose(),a.depthTexture=A?l:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let T=0;T<_.length;T++){let R=_[T];R.setSize&&R.setSize(p,S),A&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(b,p){if(y||b.toneMapping===Jn&&_.length===0)return!1;if(m=p,p!==null){let S=p.width,A=p.height;(a.width!==S||a.height!==A)&&this.setSize(S,A)}return v===!1&&b.setRenderTarget(a),x=b.toneMapping,b.toneMapping=Jn,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=x,y=!0;let p=performance.now(),S=(p-w)/1e3;w=p;let A=a,T=o;for(let R=0;R<_.length;R++){let I=_[R];I.enabled!==!1&&(I.render(b,T,A,S),I.needsSwap!==!1&&(A=T,T=T===o?c:o))}if(g!==b.outputColorSpace||M!==b.toneMapping){g=b.outputColorSpace,M=b.toneMapping,u.defines={},ft.getTransfer(g)===wt&&(u.defines.SRGB_TRANSFER="");let R=Qb[M];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,b.setRenderTarget(m),b.render(d,f),m=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var mp=new Gt,gp=new Ui(1,1),xp=new ga(1),bp=new as,_p=new sc,vp=new ma,jf=[],Yf=[],Jf=new Float32Array(16),Zf=new Float32Array(9),$f=new Float32Array(4);function Lr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=jf[s];if(r===void 0&&(r=new Float32Array(s),jf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ml(i,e){let t=Yf[e];t===void 0&&(t=new Int32Array(e),Yf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function t_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function n_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function i_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function r_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;$f.set(n),i.uniformMatrix2fv(this.addr,!1,$f),en(t,n)}}function a_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Zf.set(n),i.uniformMatrix3fv(this.addr,!1,Zf),en(t,n)}}function o_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Jf.set(n),i.uniformMatrix4fv(this.addr,!1,Jf),en(t,n)}}function c_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function l_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function h_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function u_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function d_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function f_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function p_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function m_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function gl(i){return i.version===0&&(i.compareFunction=Wh,i.needsUpdate=!0),i}function g_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=gl(gp):r=mp,t.setTexture2D(e||r,s)}function x_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_p,s)}function b_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=gl(xp):r=vp,t.setTextureCube(e||r,s)}function __(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bp,s)}function v_(i){switch(i){case 5126:return t_;case 35664:return n_;case 35665:return i_;case 35666:return s_;case 35674:return r_;case 35675:return a_;case 35676:return o_;case 5124:case 35670:return c_;case 35667:case 35671:return l_;case 35668:case 35672:return h_;case 35669:case 35673:return u_;case 5125:return d_;case 36294:return f_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return __}}function y_(i,e){i.uniform1fv(this.addr,e)}function M_(i,e){let t=Lr(e,this.size,2);i.uniform2fv(this.addr,t)}function S_(i,e){let t=Lr(e,this.size,3);i.uniform3fv(this.addr,t)}function w_(i,e){let t=Lr(e,this.size,4);i.uniform4fv(this.addr,t)}function T_(i,e){let t=Lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function A_(i,e){let t=Lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function E_(i,e){let t=Lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function R_(i,e){i.uniform1iv(this.addr,e)}function C_(i,e){i.uniform2iv(this.addr,e)}function P_(i,e){i.uniform3iv(this.addr,e)}function I_(i,e){i.uniform4iv(this.addr,e)}function L_(i,e){i.uniform1uiv(this.addr,e)}function D_(i,e){i.uniform2uiv(this.addr,e)}function N_(i,e){i.uniform3uiv(this.addr,e)}function F_(i,e){i.uniform4uiv(this.addr,e)}function U_(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=gl(gp):a=mp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function O_(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||_p,r[a])}function B_(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=gl(xp):a=vp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function k_(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||bp,r[a])}function z_(i){switch(i){case 5126:return y_;case 35664:return M_;case 35665:return S_;case 35666:return w_;case 35674:return T_;case 35675:return A_;case 35676:return E_;case 5124:case 35670:return R_;case 35667:case 35671:return C_;case 35668:case 35672:return P_;case 35669:case 35673:return I_;case 5125:return L_;case 36294:return D_;case 36295:return N_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return B_;case 36289:case 36303:case 36311:case 36292:return k_}}var su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=v_(t.type)}},ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z_(t.type)}},au=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},tu=/(\w+)(\])?(\[|\.)?/g;function Qf(i,e){i.seq.push(e),i.map[e.id]=e}function G_(i,e,t){let n=i.name,s=n.length;for(tu.lastIndex=0;;){let r=tu.exec(n),a=tu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Qf(t,l===void 0?new su(o,i,e):new ru(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new au(o),Qf(t,u)),t=u}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);G_(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ep(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var V_=37297,H_=0;function W_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var tp=new ct;function q_(i){ft._getMatrix(tp,ft.workingColorSpace,i);let e=`mat3( ${tp.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case aa:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function np(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+W_(i.getShaderSource(e),o)}else return r}function X_(i,e){let t=q_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var K_={[Eh]:"Linear",[Rh]:"Reinhard",[Ch]:"Cineon",[Ph]:"ACESFilmic",[Lh]:"AgX",[Dh]:"Neutral",[Ih]:"Custom"};function j_(i,e){let t=K_[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ul=new k;function Y_(){ft.getLuminanceCoefficients(ul);let i=ul.x.toFixed(4),e=ul.y.toFixed(4),t=ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function Z_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function $a(i){return i!==""}function ip(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function sp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ou(i){return i.replace(Q_,ev)}function ev(i,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ou(t)}var tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rp(i){return i.replace(tv,nv)}function nv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ap(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var iv={[Bs]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function sv(i){return iv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rv={[ds]:"ENVMAP_MODE_REFRACTION"};function av(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":rv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ov={[Ah]:"ENVMAP_BLENDING_MULTIPLY",[vf]:"ENVMAP_BLENDING_MIX",[yf]:"ENVMAP_BLENDING_ADD"};function cv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ov[i.combine]||"ENVMAP_BLENDING_NONE"}function lv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=sv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=av(t),u=cv(t),d=J_(t),f=Z_(r),g=s.createProgram(),M,y,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter($a).join(`
`),M.length>0&&(M+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter($a).join(`
`),y.length>0&&(y+=`
`)):(M=[ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),y=[ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?dt.tonemapping_pars_fragment:"",t.toneMapping!==Jn?j_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,X_("linearToOutputTexel",t.outputColorSpace),Y_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($a).join(`
`)),a=ou(a),a=ip(a,t),a=sp(a,t),o=ou(o),o=ip(o,t),o=sp(o,t),a=rp(a),o=rp(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,y=["#define varying in",t.glslVersion===Xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let m=x+M+a,_=x+y+o,v=ep(s,s.VERTEX_SHADER,m),w=ep(s,s.FRAGMENT_SHADER,_);s.attachShader(g,v),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(T){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(v)||"",E=s.getShaderInfoLog(w)||"",F=R.trim(),U=I.trim(),X=E.trim(),K=!0,O=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,w);else{let L=np(s,v,"vertex"),Y=np(s,w,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+F+`
`+L+`
`+Y)}else F!==""?Je("WebGLProgram: Program Info Log:",F):(U===""||X==="")&&(O=!1);O&&(T.diagnostics={runnable:K,programLog:F,vertexShader:{log:U,prefix:M},fragmentShader:{log:X,prefix:y}})}s.deleteShader(v),s.deleteShader(w),p=new Cr(s,g),S=$_(s,g)}let p;this.getUniforms=function(){return p===void 0&&b(this),p};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(g,V_)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=H_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=w,this}var hv=0,cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lu(e),t.set(e,n)),n}},lu=class{constructor(e){this.id=hv++,this.code=e,this.usedTimes=0}};function uv(i){return i===fs||i===Ka||i===ja}function dv(i,e,t,n,s,r){let a=new ca,o=new cu,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return c.add(p),p===0?"uv":`uv${p}`}function g(p,S,A,T,R,I){let E=T.fog,F=R.geometry,U=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?T.environment:null,X=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,K=e.get(p.envMap||U,X),O=d[p.type],L=n.precision;p.precision!==null&&(L=n.getMaxPrecision(p.precision),L!==p.precision&&Je("WebGLProgram.getParameters:",p.precision,"not supported, using",L,"instead."));let Y=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,H=Y!==void 0?Y.length:0,ie=0;F.morphAttributes.position!==void 0&&(ie=1),F.morphAttributes.normal!==void 0&&(ie=2),F.morphAttributes.color!==void 0&&(ie=3);let le,G,Z,ae;if(O){let ce=Ti[O];le=ce.vertexShader,G=ce.fragmentShader}else{le=p.vertexShader,G=p.fragmentShader;let ce=o.getVertexShaderStage(p),Me=o.getFragmentShaderStage(p);o.update(p,ce,Me),Z=ce.id,ae=Me.id}let B=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),ee=R.isInstancedMesh===!0,be=R.isBatchedMesh===!0,$=!!p.map,he=!!p.matcap,me=!!K,W=me&&K.isPMREMTexture===!0,Q=!!p.aoMap,re=!!p.lightMap,Se=!!p.bumpMap&&p.wireframe===!1,xe=!!p.normalMap,Te=!!p.displacementMap,ve=!!p.emissiveMap,ke=!!p.metalnessMap,Re=!!p.roughnessMap,Oe=p.anisotropy>0,z=p.clearcoat>0,tt=p.diffuseRoughness>0,Ve=p.dispersion>0,lt=p.retroreflectivity>0,Ee=p.iridescence>0,ht=p.sheen>0,$e=p.transmission>0,Ze=Oe&&!!p.anisotropyMap,D=z&&!!p.clearcoatMap,C=z&&!!p.clearcoatNormalMap,te=z&&!!p.clearcoatRoughnessMap,we=tt&&!!p.diffuseRoughnessMap,_e=Ee&&!!p.iridescenceMap,Ie=Ee&&!!p.iridescenceThicknessMap,De=ht&&!!p.sheenColorMap,fe=ht&&!!p.sheenRoughnessMap,pe=!!p.specularMap,Le=!!p.specularColorMap,We=!!p.specularIntensityMap,V=$e&&!!p.transmissionMap,de=$e&&!!p.thicknessMap,Ae=!!p.gradientMap,Ce=!!p.alphaMap,Ne=p.alphaTest>0,ze=!!p.alphaHash,N=!!p.extensions,q=Jn;p.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(q=i.toneMapping);let ue=W?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,ge={shaderID:O,shaderType:p.type,shaderName:p.name,vertexShader:le,fragmentShader:G,defines:p.defines,customVertexShaderID:Z,customFragmentShaderID:ae,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:L,batching:be,batchingColor:be&&R._colorsTexture!==null,instancing:ee,instancingColor:ee&&R.instanceColor!==null,instancingMorph:ee&&R.morphTexture!==null,outputColorSpace:B===null?i.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:$,matcap:he,envMap:me,envMapMode:me&&K.mapping,envMapPMREM:W,envMapMaxLod:W?ue.length-1:null,envMapSize:W?ue[0].width:null,aoMap:Q,lightMap:re,bumpMap:Se,normalMap:xe,displacementMap:Te,emissiveMap:ve,normalMapObjectSpace:xe&&p.normalMapType===Tf,normalMapTangentSpace:xe&&p.normalMapType===cl,packedNormalMap:xe&&p.normalMapType===cl&&uv(p.normalMap.format),metalnessMap:ke,roughnessMap:Re,anisotropy:Oe,anisotropyMap:Ze,clearcoat:z,clearcoatMap:D,clearcoatNormalMap:C,clearcoatRoughnessMap:te,diffuseRoughness:tt,diffuseRoughnessMap:we,dispersion:Ve,retroreflection:lt,iridescence:Ee,iridescenceMap:_e,iridescenceThicknessMap:Ie,sheen:ht,sheenColorMap:De,sheenRoughnessMap:fe,specularMap:pe,specularColorMap:Le,specularIntensityMap:We,transmission:$e,transmissionMap:V,thicknessMap:de,gradientMap:Ae,opaque:p.transparent===!1&&p.blending===Tr&&p.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Ne,alphaHash:ze,combine:p.combine,mapUv:$&&f(p.map.channel),aoMapUv:Q&&f(p.aoMap.channel),lightMapUv:re&&f(p.lightMap.channel),bumpMapUv:Se&&f(p.bumpMap.channel),normalMapUv:xe&&f(p.normalMap.channel),displacementMapUv:Te&&f(p.displacementMap.channel),emissiveMapUv:ve&&f(p.emissiveMap.channel),metalnessMapUv:ke&&f(p.metalnessMap.channel),roughnessMapUv:Re&&f(p.roughnessMap.channel),anisotropyMapUv:Ze&&f(p.anisotropyMap.channel),clearcoatMapUv:D&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:C&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:De&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:fe&&f(p.sheenRoughnessMap.channel),specularMapUv:pe&&f(p.specularMap.channel),specularColorMapUv:Le&&f(p.specularColorMap.channel),specularIntensityMapUv:We&&f(p.specularIntensityMap.channel),transmissionMapUv:V&&f(p.transmissionMap.channel),thicknessMapUv:de&&f(p.thicknessMap.channel),alphaMapUv:Ce&&f(p.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(xe||Oe),vertexNormals:!!F.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!F.attributes.uv&&($||Ce),fog:!!E,useFog:p.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||F.attributes.normal===void 0&&xe===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:j,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:ie,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(ce=>ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:q,decodeVideoTexture:$&&p.map.isVideoTexture===!0&&ft.getTransfer(p.map.colorSpace)===wt,decodeVideoTextureEmissive:ve&&p.emissiveMap.isVideoTexture===!0&&ft.getTransfer(p.emissiveMap.colorSpace)===wt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===It,flipSided:p.side===ln,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:N&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(N&&p.extensions.multiDraw===!0||be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return ge.vertexUv1s=c.has(1),ge.vertexUv2s=c.has(2),ge.vertexUv3s=c.has(3),c.clear(),ge}function M(p){let S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(let A in p.defines)S.push(A),S.push(p.defines[A]);return p.isRawShaderMaterial===!1&&(y(S,p),x(S,p)),S.push(p.customProgramCacheKey),S.join()}function y(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function x(p,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function m(p){let S=d[p.type],A;if(S){let T=Ti[S];A=Gf.clone(T.uniforms)}else A=p.uniforms;return A}function _(p,S){let A=h.get(S);return A!==void 0?++A.usedTimes:(A=new lv(i,S,p,s),l.push(A),h.set(S,A)),A}function v(p){if(--p.usedTimes===0){let S=l.indexOf(p);l[S]=l[l.length-1],l.pop(),h.delete(p.cacheKey),p.destroy()}}function w(p){o.remove(p)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:m,acquireProgram:_,releaseProgram:v,releaseShaderCache:w,programs:l,dispose:b}}function fv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function pv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function op(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function cp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,M,y,x){let m=i[e];return m===void 0?(m={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:y,group:x},i[e]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=g,m.materialVariant=a(d),m.groupOrder=M,m.renderOrder=d.renderOrder,m.z=y,m.group=x),e++,m}function c(d,f,g,M,y,x,m){m.reversedDepth===!0&&(y=-y);let _=o(d,f,g,M,y,x);g.transmission>0?n.push(_):g.transparent===!0?s.push(_):t.push(_)}function l(d,f,g,M,y,x){let m=o(d,f,g,M,y,x);g.transmission>0?n.unshift(m):g.transparent===!0?s.unshift(m):t.unshift(m)}function h(d,f){t.length>1&&t.sort(d||pv),n.length>1&&n.sort(f||op),s.length>1&&s.sort(f||op)}function u(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function mv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new cp,i.set(n,[a])):s>=r.length?(a=new cp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function gv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new qe};break;case"SpotLight":t={position:new k,direction:new k,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function xv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var bv=0;function _v(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function vv(i){let e=new gv,t=xv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new at,a=new at;function o(l){let h=0,u=0,d=0,f=0,g=0,M=0,y=0,x=0,m=0,_=0,v=0,w=0,b=0,p=0,S=0,A=0;l.sort(_v);for(let R=0,I=l.length;R<I;R++){let E=l[R],F=E.color,U=E.intensity,X=E.distance,K=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===fs?K=E.shadow.map.texture:K=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=F.r*U,u+=F.g*U,d+=F.b*U;else if(E.isSunLight){let O=e.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let L=E.shadow,Y=t.get(E);Y.shadowIntensity=L.intensity,Y.shadowBias=L.bias,Y.shadowNormalBias=L.normalBias,Y.shadowRadius=L.radius,Y.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[g]=Y,n.sunShadowMap[g]=K;let H=L.getViewportCount();for(let ie=0;ie<H;ie++)n.sunShadowMatrix[M+ie]=L.getMatrix(ie),n.sunShadowCascade[M+ie]=L._cascadeData[ie];M+=H,g++}n.sun[f]=O,f++}else if(E.isDirectionalLight){let O=e.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let L=E.shadow,Y=t.get(E);Y.shadowIntensity=L.intensity,Y.shadowBias=L.bias,Y.shadowNormalBias=L.normalBias,Y.shadowRadius=L.radius,Y.shadowMapSize=L.mapSize,n.directionalShadow[y]=Y,n.directionalShadowMap[y]=K,n.directionalShadowMatrix[y]=E.shadow.matrix,w++}n.directional[y]=O,y++}else if(E.isSpotLight){let O=e.get(E);O.position.setFromMatrixPosition(E.matrixWorld),O.color.copy(F).multiplyScalar(U),O.distance=X,O.coneCos=Math.cos(E.angle),O.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),O.decay=E.decay,n.spot[m]=O;let L=E.shadow;if(E.map&&(n.spotLightMap[S]=E.map,S++,L.updateMatrices(E),E.castShadow&&A++),n.spotLightMatrix[m]=L.matrix,E.castShadow){let Y=t.get(E);Y.shadowIntensity=L.intensity,Y.shadowBias=L.bias,Y.shadowNormalBias=L.normalBias,Y.shadowRadius=L.radius,Y.shadowMapSize=L.mapSize,n.spotShadow[m]=Y,n.spotShadowMap[m]=K,p++}m++}else if(E.isRectAreaLight){let O=e.get(E);O.color.copy(F).multiplyScalar(U),O.halfWidth.set(E.width*.5,0,0),O.halfHeight.set(0,E.height*.5,0),n.rectArea[_]=O,_++}else if(E.isPointLight){let O=e.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),O.distance=E.distance,O.decay=E.decay,E.castShadow){let L=E.shadow,Y=t.get(E);Y.shadowIntensity=L.intensity,Y.shadowBias=L.bias,Y.shadowNormalBias=L.normalBias,Y.shadowRadius=L.radius,Y.shadowMapSize=L.mapSize,Y.shadowCameraNear=L.camera.near,Y.shadowCameraFar=L.camera.far,n.pointShadow[x]=Y,n.pointShadowMap[x]=K,n.pointShadowMatrix[x]=E.shadow.matrix,b++}n.point[x]=O,x++}else if(E.isHemisphereLight){let O=e.get(E);O.skyColor.copy(E.color).multiplyScalar(U),O.groundColor.copy(E.groundColor).multiplyScalar(U),n.hemi[v]=O,v++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.sunLength!==f||T.directionalLength!==y||T.pointLength!==x||T.spotLength!==m||T.rectAreaLength!==_||T.hemiLength!==v||T.numSunShadows!==g||T.numDirectionalShadows!==w||T.numPointShadows!==b||T.numSpotShadows!==p||T.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=y,n.spot.length=m,n.rectArea.length=_,n.point.length=x,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,T.sunLength=f,T.directionalLength=y,T.pointLength=x,T.spotLength=m,T.rectAreaLength=_,T.hemiLength=v,T.numSunShadows=g,T.numDirectionalShadows=w,T.numPointShadows=b,T.numSpotShadows=p,T.numSpotMaps=S,n.version=bv++)}function c(l,h){let u=0,d=0,f=0,g=0,M=0,y=0,x=h.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){let v=l[m];if(v.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(x),u++}else if(v.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),d++}else if(v.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),g++}else if(v.isRectAreaLight){let w=n.rectArea[M];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(x),a.identity(),r.copy(v.matrixWorld),r.premultiply(x),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),M++}else if(v.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(x),f++}else if(v.isHemisphereLight){let w=n.hemi[y];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(x),y++}}}return{setup:o,setupView:c,state:n}}function lp(i){let e=new vv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function yv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new lp(i),e.set(s,[o])):r>=a.length?(o=new lp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sv=`uniform sampler2D shadow_pass;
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
}`,wv=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Tv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],hp=new at,Za=new k,nu=new k;function Av(i,e,t){let n=new cs,s=new ye,r=new ye,a=new gt,o=new pc,c=new mc,l={},h=t.maxTextureSize,u={[Mi]:ln,[ln]:Mi,[It]:It},d=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:Mv,fragmentShader:Sv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new vt;g.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Mt(g,d),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bs;let x=this.type;this.render=function(b,p,S){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||b.length===0)return;this.type===ef&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bs);let A=i.getRenderTarget(),T=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ks),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let E=x!==this.type;E&&p.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(U=>U.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,U=b.length;F<U;F++){let X=b[F],K=X.shadow;if(K===void 0){Je("WebGLShadowMap:",X,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let O=K.getFrameExtents();s.multiply(O),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,K.mapSize.y=r.y));let L=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=L,K.map===null||E===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===wr){if(X.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Sn(s.x,s.y,{format:fs,type:hn,minFilter:St,magFilter:St,generateMipmaps:!1}),K.map.texture.name=X.name+".shadowMap",K.map.depthTexture=new Ui(s.x,s.y,nn),K.map.depthTexture.name=X.name+".shadowMapDepth",K.map.depthTexture.format=xi,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Pt,K.map.depthTexture.magFilter=Pt}else X.isPointLight?(K.map=new Qa(s.x),K.map.depthTexture=new ga(s.x,oi)):(K.map=new Sn(s.x,s.y),K.map.depthTexture=new Ui(s.x,s.y,oi)),K.map.depthTexture.name=X.name+".shadowMap",K.map.depthTexture.format=xi,this.type===Bs?(K.map.depthTexture.compareFunction=L?Hh:Vh,K.map.depthTexture.minFilter=St,K.map.depthTexture.magFilter=St):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Pt,K.map.depthTexture.magFilter=Pt);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let Y=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();X.isPointLight!==!0&&K.updateMatrices(X,S);let H=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:S.layers;for(let ie=0;ie<Y;ie++){let le=K.getCamera(ie);if(X.isPointLight){let G=K.camera,Z=K.matrix,ae=X.distance||G.far;ae!==G.far&&(G.far=ae,G.updateProjectionMatrix()),Za.setFromMatrixPosition(X.matrixWorld),G.position.copy(Za),nu.copy(G.position),nu.add(wv[ie]),G.up.copy(Tv[ie]),G.lookAt(nu),G.updateMatrixWorld(),Z.makeTranslation(-Za.x,-Za.y,-Za.z),hp.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),K._frustum.setFromProjectionMatrix(hp,G.coordinateSystem,G.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(K.map),i.clear());let G=K.getViewport(ie);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),I.viewport(a)}n=K.getFrustum(ie),v(p,S,le,X,H,this.type)}K.isPointLightShadow!==!0&&this.type===wr&&m(K,S),K.needsUpdate=!1}x=this.type,y.needsUpdate=!1,i.setRenderTarget(A,T,R)};function m(b,p){let S=e.update(M);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Sn(s.x,s.y,{format:fs,type:hn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(p,null,S,d,M,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(p,null,S,f,M,null)}function _(b,p,S,A){let T=null,R=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)T=R;else if(T=S.isPointLight===!0?c:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let I=T.uuid,E=p.uuid,F=l[I];F===void 0&&(F={},l[I]=F);let U=F[E];U===void 0&&(U=T.clone(),F[E]=U,p.addEventListener("dispose",w)),T=U}if(T.visible=p.visible,T.wireframe=p.wireframe,A===wr?T.side=p.shadowSide!==null?p.shadowSide:p.side:T.side=p.shadowSide!==null?p.shadowSide:u[p.side],T.alphaMap=p.alphaMap,T.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,T.map=p.map,T.clipShadows=p.clipShadows,T.clippingPlanes=p.clippingPlanes,T.clipIntersection=p.clipIntersection,T.displacementMap=p.displacementMap,T.displacementScale=p.displacementScale,T.displacementBias=p.displacementBias,T.wireframeLinewidth=p.wireframeLinewidth,T.linewidth=p.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=i.properties.get(T);I.light=S}return T}function v(b,p,S,A,T,R){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===wr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let F=e.update(b),U=b.material;if(Array.isArray(U)){let X=F.groups;for(let K=0,O=X.length;K<O;K++){let L=X[K],Y=U[L.materialIndex];if(Y&&Y.visible){let H=_(b,Y,A,R);b.onBeforeShadow(i,b,p,S,F,H,L),i.renderBufferDirect(S,null,F,H,b,L),b.onAfterShadow(i,b,p,S,F,H,L)}}}else if(U.visible){let X=_(b,U,A,R);b.onBeforeShadow(i,b,p,S,F,X,null),i.renderBufferDirect(S,null,F,X,b,null),b.onAfterShadow(i,b,p,S,F,X,null)}}let E=b.children;for(let F=0,U=E.length;F<U;F++)v(E[F],p,S,A,T,R)}function w(b){b.target.removeEventListener("dispose",w);for(let S in l){let A=l[S],T=b.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function Ev(i,e){function t(){let V=!1,de=new gt,Ae=null,Ce=new gt(0,0,0,0);return{setMask:function(Ne){Ae!==Ne&&!V&&(i.colorMask(Ne,Ne,Ne,Ne),Ae=Ne)},setLocked:function(Ne){V=Ne},setClear:function(Ne,ze,N,q,ue){ue===!0&&(Ne*=q,ze*=q,N*=q),de.set(Ne,ze,N,q),Ce.equals(de)===!1&&(i.clearColor(Ne,ze,N,q),Ce.copy(de))},reset:function(){V=!1,Ae=null,Ce.set(-1,0,0,0)}}}function n(){let V=!1,de=!1,Ae=null,Ce=null,Ne=null;return{setReversed:function(ze){if(de!==ze){let N=e.get("EXT_clip_control");ze?N.clipControlEXT(N.LOWER_LEFT_EXT,N.ZERO_TO_ONE_EXT):N.clipControlEXT(N.LOWER_LEFT_EXT,N.NEGATIVE_ONE_TO_ONE_EXT),de=ze;let q=Ne;Ne=null,this.setClear(q)}},getReversed:function(){return de},setTest:function(ze){ze?j(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(ze){Ae!==ze&&!V&&(i.depthMask(ze),Ae=ze)},setFunc:function(ze){if(de&&(ze=Ff[ze]),Ce!==ze){switch(ze){case Yo:i.depthFunc(i.NEVER);break;case Jo:i.depthFunc(i.ALWAYS);break;case Zo:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case $o:i.depthFunc(i.EQUAL);break;case Qo:i.depthFunc(i.GEQUAL);break;case ec:i.depthFunc(i.GREATER);break;case tc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=ze}},setLocked:function(ze){V=ze},setClear:function(ze){Ne!==ze&&(Ne=ze,de&&(ze=1-ze),i.clearDepth(ze))},reset:function(){V=!1,Ae=null,Ce=null,Ne=null,de=!1}}}function s(){let V=!1,de=null,Ae=null,Ce=null,Ne=null,ze=null,N=null,q=null,ue=null;return{setTest:function(ge){V||(ge?j(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function(ge){de!==ge&&!V&&(i.stencilMask(ge),de=ge)},setFunc:function(ge,ce,Me){(Ae!==ge||Ce!==ce||Ne!==Me)&&(i.stencilFunc(ge,ce,Me),Ae=ge,Ce=ce,Ne=Me)},setOp:function(ge,ce,Me){(ze!==ge||N!==ce||q!==Me)&&(i.stencilOp(ge,ce,Me),ze=ge,N=ce,q=Me)},setLocked:function(ge){V=ge},setClear:function(ge){ue!==ge&&(i.clearStencil(ge),ue=ge)},reset:function(){V=!1,de=null,Ae=null,Ce=null,Ne=null,ze=null,N=null,q=null,ue=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],M=null,y=!1,x=null,m=null,_=null,v=null,w=null,b=null,p=null,S=new qe(0,0,0),A=0,T=!1,R=null,I=null,E=null,F=null,U=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,O=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(L)[1]),K=O>=1):L.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),K=O>=2);let Y=null,H={},ie=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),G=new gt().fromArray(ie),Z=new gt().fromArray(le);function ae(V,de,Ae,Ce){let Ne=new Uint8Array(4),ze=i.createTexture();i.bindTexture(V,ze),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let N=0;N<Ae;N++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,Ne):i.texImage2D(de+N,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ne);return ze}let B={};B[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),B[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),B[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(ar),xe(!1),Te(yh),j(i.CULL_FACE),re(ks);function j(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function ee(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function be(V,de){return V===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===de&&d[i.READ_FRAMEBUFFER]===de?!1:(i.bindFramebuffer(i.FRAMEBUFFER,de),d[i.DRAW_FRAMEBUFFER]=de,d[i.READ_FRAMEBUFFER]=de,!0):d[V]===de?!1:(i.bindFramebuffer(V,de),d[V]=de,!0)}function $(V){return V===i.FRAMEBUFFER&&(V=i.DRAW_FRAMEBUFFER),d[V]||null}function he(V,de){let Ae=g,Ce=!1;if(V){Ae=f.get(de),Ae===void 0&&(Ae=[],f.set(de,Ae));let Ne=V.textures;if(Ae.length!==Ne.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let ze=0,N=Ne.length;ze<N;ze++)Ae[ze]=i.COLOR_ATTACHMENT0+ze;Ae.length=Ne.length,Ce=!0}}else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(Ae)}function me(V){return M!==V?(i.useProgram(V),M=V,!0):!1}let W={[zs]:i.FUNC_ADD,[nf]:i.FUNC_SUBTRACT,[sf]:i.FUNC_REVERSE_SUBTRACT};W[rf]=i.MIN,W[af]=i.MAX;let Q={[of]:i.ZERO,[cf]:i.ONE,[lf]:i.SRC_COLOR,[wh]:i.SRC_ALPHA,[mf]:i.SRC_ALPHA_SATURATE,[ff]:i.DST_COLOR,[uf]:i.DST_ALPHA,[hf]:i.ONE_MINUS_SRC_COLOR,[Th]:i.ONE_MINUS_SRC_ALPHA,[pf]:i.ONE_MINUS_DST_COLOR,[df]:i.ONE_MINUS_DST_ALPHA,[gf]:i.CONSTANT_COLOR,[xf]:i.ONE_MINUS_CONSTANT_COLOR,[bf]:i.CONSTANT_ALPHA,[_f]:i.ONE_MINUS_CONSTANT_ALPHA};function re(V,de,Ae,Ce,Ne,ze,N,q,ue,ge){if(V===ks){y===!0&&(ee(i.BLEND),y=!1);return}if(y===!1&&(j(i.BLEND),y=!0),V!==tf){if(V!==x||ge!==T){if((m!==zs||w!==zs)&&(i.blendEquation(i.FUNC_ADD),m=zs,w=zs),ge)switch(V){case Tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ka:i.blendFunc(i.ONE,i.ONE);break;case Mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",V);break}else switch(V){case Tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ka:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mh:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sh:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",V);break}_=null,v=null,b=null,p=null,S.set(0,0,0),A=0,x=V,T=ge}return}Ne=Ne||de,ze=ze||Ae,N=N||Ce,(de!==m||Ne!==w)&&(i.blendEquationSeparate(W[de],W[Ne]),m=de,w=Ne),(Ae!==_||Ce!==v||ze!==b||N!==p)&&(i.blendFuncSeparate(Q[Ae],Q[Ce],Q[ze],Q[N]),_=Ae,v=Ce,b=ze,p=N),(q.equals(S)===!1||ue!==A)&&(i.blendColor(q.r,q.g,q.b,ue),S.copy(q),A=ue),x=V,T=!1}function Se(V,de){V.side===It?ee(i.CULL_FACE):j(i.CULL_FACE);let Ae=V.side===ln;de&&(Ae=!Ae),xe(Ae),V.blending===Tr&&V.transparent===!1?re(ks):re(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Ce=V.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ke(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(V){R!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),R=V)}function Te(V){V!==$d?(j(i.CULL_FACE),V!==I&&(V===yh?i.cullFace(i.BACK):V===Qd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),I=V}function ve(V){V!==E&&(K&&i.lineWidth(V),E=V)}function ke(V,de,Ae){V?(j(i.POLYGON_OFFSET_FILL),(F!==de||U!==Ae)&&(F=de,U=Ae,a.getReversed()&&(de=-de,Ae=-Ae),i.polygonOffset(de,Ae))):ee(i.POLYGON_OFFSET_FILL)}function Re(V){V?j(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function Oe(V){V===void 0&&(V=i.TEXTURE0+X-1),Y!==V&&(i.activeTexture(V),Y=V)}function z(V,de,Ae){Ae===void 0&&(Y===null?Ae=i.TEXTURE0+X-1:Ae=Y);let Ce=H[Ae];Ce===void 0&&(Ce={type:void 0,texture:void 0},H[Ae]=Ce),(Ce.type!==V||Ce.texture!==de)&&(Y!==Ae&&(i.activeTexture(Ae),Y=Ae),i.bindTexture(V,de||B[V]),Ce.type=V,Ce.texture=de)}function tt(){let V=H[Y];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Ve(){try{i.compressedTexImage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function lt(){try{i.compressedTexImage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function Ee(){try{i.texSubImage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function ht(){try{i.texSubImage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function $e(){try{i.compressedTexSubImage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function Ze(){try{i.compressedTexSubImage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function D(){try{i.texStorage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function C(){try{i.texStorage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function te(){try{i.texImage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function we(){try{i.texImage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function _e(V){return u[V]!==void 0?u[V]:i.getParameter(V)}function Ie(V,de){u[V]!==de&&(i.pixelStorei(V,de),u[V]=de)}function De(V){G.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),G.copy(V))}function fe(V){Z.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Z.copy(V))}function pe(V,de){let Ae=l.get(de);Ae===void 0&&(Ae=new WeakMap,l.set(de,Ae));let Ce=Ae.get(V);Ce===void 0&&(Ce=i.getUniformBlockIndex(de,V.name),i.uniformBlockBinding(de,Ce,Ce),Ae.set(V,Ce))}function Le(V,de,Ae){let Ne=l.get(de).get(V);c[Ne]!==Ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ne,Ae),c[Ne]=Ae)}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,H={},d={},c={},f=new WeakMap,g=[],M=null,y=!1,x=null,m=null,_=null,v=null,w=null,b=null,p=null,S=new qe(0,0,0),A=0,T=!1,R=null,I=null,E=null,F=null,U=null,G.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:ee,bindFramebuffer:be,getBoundFramebuffer:$,drawBuffers:he,useProgram:me,setBlending:re,setMaterial:Se,setFlipSided:xe,setCullFace:Te,setLineWidth:ve,setPolygonOffset:ke,setScissorTest:Re,activeTexture:Oe,bindTexture:z,unbindTexture:tt,compressedTexImage2D:Ve,compressedTexImage3D:lt,texImage2D:te,texImage3D:we,pixelStorei:Ie,getParameter:_e,updateUBOMapping:pe,uniformBlockBinding:Le,texStorage2D:D,texStorage3D:C,texSubImage2D:Ee,texSubImage3D:ht,compressedTexSubImage2D:$e,compressedTexSubImage3D:Ze,scissor:De,viewport:fe,reset:We}}function Rv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ye,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,M=new FinalizationRegistry(D=>g.delete(D)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,C){return y?new OffscreenCanvas(D,C):lr("canvas")}function m(D,C,te){let we=1,_e=Ze(D);if((_e.width>te||_e.height>te)&&(we=te/Math.max(_e.width,_e.height)),we<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Ie=Math.floor(we*_e.width),De=Math.floor(we*_e.height);d===void 0&&(d=x(Ie,De));let fe=C?x(Ie,De):d;return fe.width=Ie,fe.height=De,fe.getContext("2d").drawImage(D,0,0,Ie,De),Je("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+Ie+"x"+De+")."),fe}else return"data"in D&&Je("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),D;return D}function _(D){return D.type===nn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function v(D){i.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,C,te,we,_e,Ie=!1){if(D!==null){if(i[D]!==void 0)return i[D];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let De;we&&(De=e.get("EXT_texture_norm16"),De||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=C;if(C===i.RED&&(te===i.FLOAT&&(fe=i.R32F),te===i.HALF_FLOAT&&(fe=i.R16F),te===i.UNSIGNED_BYTE&&(fe=i.R8),te===i.UNSIGNED_SHORT&&De&&(fe=De.R16_EXT),te===i.SHORT&&De&&(fe=De.R16_SNORM_EXT)),C===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(fe=i.R8UI),te===i.UNSIGNED_SHORT&&(fe=i.R16UI),te===i.UNSIGNED_INT&&(fe=i.R32UI),te===i.BYTE&&(fe=i.R8I),te===i.SHORT&&(fe=i.R16I),te===i.INT&&(fe=i.R32I)),C===i.RG&&(te===i.FLOAT&&(fe=i.RG32F),te===i.HALF_FLOAT&&(fe=i.RG16F),te===i.UNSIGNED_BYTE&&(fe=i.RG8),te===i.UNSIGNED_SHORT&&De&&(fe=De.RG16_EXT),te===i.SHORT&&De&&(fe=De.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(fe=i.RG8UI),te===i.UNSIGNED_SHORT&&(fe=i.RG16UI),te===i.UNSIGNED_INT&&(fe=i.RG32UI),te===i.BYTE&&(fe=i.RG8I),te===i.SHORT&&(fe=i.RG16I),te===i.INT&&(fe=i.RG32I)),C===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(fe=i.RGB8UI),te===i.UNSIGNED_SHORT&&(fe=i.RGB16UI),te===i.UNSIGNED_INT&&(fe=i.RGB32UI),te===i.BYTE&&(fe=i.RGB8I),te===i.SHORT&&(fe=i.RGB16I),te===i.INT&&(fe=i.RGB32I)),C===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(fe=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(fe=i.RGBA16UI),te===i.UNSIGNED_INT&&(fe=i.RGBA32UI),te===i.BYTE&&(fe=i.RGBA8I),te===i.SHORT&&(fe=i.RGBA16I),te===i.INT&&(fe=i.RGBA32I)),C===i.RGB&&(te===i.UNSIGNED_SHORT&&De&&(fe=De.RGB16_EXT),te===i.SHORT&&De&&(fe=De.RGB16_SNORM_EXT),te===i.UNSIGNED_INT_5_9_9_9_REV&&(fe=i.RGB9_E5),te===i.UNSIGNED_INT_10F_11F_11F_REV&&(fe=i.R11F_G11F_B10F)),C===i.RGBA){let pe=Ie?aa:ft.getTransfer(_e);te===i.FLOAT&&(fe=i.RGBA32F),te===i.HALF_FLOAT&&(fe=i.RGBA16F),te===i.UNSIGNED_BYTE&&(fe=pe===wt?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT&&De&&(fe=De.RGBA16_EXT),te===i.SHORT&&De&&(fe=De.RGBA16_SNORM_EXT),te===i.UNSIGNED_SHORT_4_4_4_4&&(fe=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(fe=i.RGB5_A1)}return(fe===i.R16F||fe===i.R32F||fe===i.RG16F||fe===i.RG32F||fe===i.RGBA16F||fe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function p(D,C){let te;return D?C===null||C===oi||C===Gs?te=i.DEPTH24_STENCIL8:C===nn?te=i.DEPTH32F_STENCIL8:C===Er&&(te=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===oi||C===Gs?te=i.DEPTH_COMPONENT24:C===nn?te=i.DEPTH_COMPONENT32F:C===Er&&(te=i.DEPTH_COMPONENT16),te}function S(D,C){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==Pt&&D.minFilter!==St?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function A(D){let C=new WeakRef(D);n.get(D).__ref=C,g.add(C),M.register(D,C,C)}function T(D){let C=n.get(D).__ref;C!==void 0&&(g.delete(C),M.unregister(C))}function R(D){E(D.target)}function I(D){F(D.target)}function E(D){D.removeEventListener("dispose",R),T(D),X(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function F(D){D.removeEventListener("dispose",I),T(D),O(D)}function U(){for(let D of g){let C=D.deref();C!==void 0&&(C.isRenderTarget===!0?F(C):E(C))}g.clear(),u.clear()}function X(D){let C=n.get(D);if(C.__webglInit===void 0)return;let te=D.source,we=f.get(te);if(we){let _e=we[C.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&K(D),Object.keys(we).length===0&&f.delete(te)}n.remove(D)}function K(D){let C=n.get(D);i.deleteTexture(C.__webglTexture);let te=D.source,we=f.get(te);delete we[C.__cacheKey],a.memory.textures--}function O(D){let C=n.get(D);C.__depthDisposeCallback&&C.__depthDisposeCallback();let te=D.depthTexture;if(te&&te.renderTarget===D&&E(te),D.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(C.__webglFramebuffer[_e]))for(let Ie=0;Ie<C.__webglFramebuffer[_e].length;Ie++)i.deleteFramebuffer(C.__webglFramebuffer[_e][Ie]);else i.deleteFramebuffer(C.__webglFramebuffer[_e]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[_e])}else{if(Array.isArray(C.__webglFramebuffer))for(let _e=0;_e<C.__webglFramebuffer.length;_e++)i.deleteFramebuffer(C.__webglFramebuffer[_e]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let _e=0;_e<C.__webglColorRenderbuffer.length;_e++)C.__webglColorRenderbuffer[_e]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[_e]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let we=D.textures;for(let _e=0,Ie=we.length;_e<Ie;_e++){let De=n.get(we[_e]);De.__webglTexture&&(i.deleteTexture(De.__webglTexture),a.memory.textures--),n.remove(we[_e])}n.remove(D)}let L=0;function Y(){L=0}function H(){return L}function ie(D){L=D}function le(){let D=L;return D>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,D}function G(D){let C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.mipmapsAutoUpdate),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function Z(D,C){let te=n.get(D);if(D.isVideoTexture&&ht(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&te.__version!==D.version){let we=D.image;if(we===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{re(te,D,C);return}}else D.isExternalTexture&&(te.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+C)}function ae(D,C){let te=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&te.__version!==D.version){re(te,D,C);return}else D.isExternalTexture&&(te.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+C)}function B(D,C){let te=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&te.__version!==D.version){re(te,D,C);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+C)}function j(D,C){let te=n.get(D);if(D.version>0&&te.__version!==D.version){Se(te,D,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+C)}let ee={[an]:i.REPEAT,[mn]:i.CLAMP_TO_EDGE,[or]:i.MIRRORED_REPEAT},be={[Pt]:i.NEAREST,[Ar]:i.NEAREST_MIPMAP_NEAREST,[Va]:i.NEAREST_MIPMAP_LINEAR,[St]:i.LINEAR,[wc]:i.LINEAR_MIPMAP_NEAREST,[gn]:i.LINEAR_MIPMAP_LINEAR},$={[Ef]:i.NEVER,[Wh]:i.ALWAYS,[Rf]:i.LESS,[Vh]:i.LEQUAL,[Cf]:i.EQUAL,[Hh]:i.GEQUAL,[Pf]:i.GREATER,[If]:i.NOTEQUAL};function he(D,C){let te=C.magFilter,we=C.minFilter;if(C.type===nn&&C.format!==xi&&C.format!==Si&&e.has("OES_texture_float_linear")===!1&&((te!==Pt||we!==Pt&&we!==Ar)&&Xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),te=Pt,we=we!==Pt&&we!==St&&C.mipmaps.length>0?Ar:Pt),i.texParameteri(D,i.TEXTURE_WRAP_S,ee[C.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ee[C.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,ee[C.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,be[te]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,be[we]),C.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,$[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Pt||C.minFilter!==Va&&C.minFilter!==gn||C.type===nn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let _e=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,_e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function me(D,C){let te=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",R),A(C));let we=C.source,_e=f.get(we);_e===void 0&&(_e={},f.set(we,_e));let Ie=G(C);if(Ie!==D.__cacheKey){_e[Ie]===void 0&&(_e[Ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,te=!0),_e[Ie].usedTimes++;let De=_e[D.__cacheKey];De!==void 0&&(_e[D.__cacheKey].usedTimes--,De.usedTimes===0&&K(C)),D.__cacheKey=Ie,D.__webglTexture=_e[Ie].texture}return te}function W(D,C,te){return Math.floor(Math.floor(D/te)/C)}function Q(D,C,te,we){let Ie=D.updateRanges;if(Ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,te,we,C.data);else{Ie.sort((We,V)=>We.start-V.start);let De=0;for(let We=1;We<Ie.length;We++){let V=Ie[De],de=Ie[We],Ae=V.start+V.count,Ce=W(de.start,C.width,4),Ne=W(V.start,C.width,4);de.start<=Ae+1&&Ce===Ne&&W(de.start+de.count-1,C.width,4)===Ce?V.count=Math.max(V.count,de.start+de.count-V.start):(++De,Ie[De]=de)}Ie.length=De+1;let fe=t.getParameter(i.UNPACK_ROW_LENGTH),pe=t.getParameter(i.UNPACK_SKIP_PIXELS),Le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let We=0,V=Ie.length;We<V;We++){let de=Ie[We],Ae=Math.floor(de.start/4),Ce=Math.ceil(de.count/4),Ne=Ae%C.width,ze=Math.floor(Ae/C.width),N=Ce,q=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(i.TEXTURE_2D,0,Ne,ze,N,q,te,we,C.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,fe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function re(D,C,te){let we=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(we=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(we=i.TEXTURE_3D);let _e=me(D,C),Ie=C.source;t.bindTexture(we,D.__webglTexture,i.TEXTURE0+te);let De=n.get(Ie);if(Ie.version!==De.__version||_e===!0){if(t.activeTexture(i.TEXTURE0+te),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let q=ft.getPrimaries(ft.workingColorSpace),ue=C.colorSpace===ci?null:ft.getPrimaries(C.colorSpace),ge=C.colorSpace===ci||q===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let pe=m(C.image,!1,s.maxTextureSize);pe=$e(C,pe);let Le=r.convert(C.format,C.colorSpace),We=r.convert(C.type),V=b(C.internalFormat,Le,We,C.normalized,C.colorSpace,C.isVideoTexture);he(we,C);let de,Ae=C.mipmaps,Ce=C.isVideoTexture!==!0,Ne=De.__version===void 0||_e===!0,ze=Ie.dataReady,N=S(C,pe);if(C.isDepthTexture)V=p(C.format===Si,C.type),Ne&&(Ce?t.texStorage2D(i.TEXTURE_2D,1,V,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,V,pe.width,pe.height,0,Le,We,null));else if(C.isDataTexture)if(Ae.length>0){Ce&&Ne&&t.texStorage2D(i.TEXTURE_2D,N,V,Ae[0].width,Ae[0].height);for(let q=0,ue=Ae.length;q<ue;q++)de=Ae[q],Ce?ze&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,de.width,de.height,Le,We,de.data):t.texImage2D(i.TEXTURE_2D,q,V,de.width,de.height,0,Le,We,de.data);C.generateMipmaps=!1}else Ce?(Ne&&t.texStorage2D(i.TEXTURE_2D,N,V,pe.width,pe.height),ze&&Q(C,pe,Le,We)):t.texImage2D(i.TEXTURE_2D,0,V,pe.width,pe.height,0,Le,We,pe.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ce&&Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,N,V,Ae[0].width,Ae[0].height,pe.depth);for(let q=0,ue=Ae.length;q<ue;q++)if(de=Ae[q],C.format!==Rn)if(Le!==null)if(Ce){if(ze)if(C.layerUpdates.size>0){let ge=eu(de.width,de.height,C.format,C.type);for(let ce of C.layerUpdates){let Me=de.data.subarray(ce*ge/de.data.BYTES_PER_ELEMENT,(ce+1)*ge/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,ce,de.width,de.height,1,Le,Me)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,de.width,de.height,pe.depth,Le,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,V,de.width,de.height,pe.depth,0,de.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,de.width,de.height,pe.depth,Le,We,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,V,de.width,de.height,pe.depth,0,Le,We,de.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Ce&&Ne&&t.texStorage2D(i.TEXTURE_2D,N,V,Ae[0].width,Ae[0].height);for(let q=0,ue=Ae.length;q<ue;q++)de=Ae[q],C.format!==Rn?Le!==null?Ce?ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,de.width,de.height,Le,de.data):t.compressedTexImage2D(i.TEXTURE_2D,q,V,de.width,de.height,0,de.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?ze&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,de.width,de.height,Le,We,de.data):t.texImage2D(i.TEXTURE_2D,q,V,de.width,de.height,0,Le,We,de.data)}else if(C.isDataArrayTexture)if(Ce){if(Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,N,V,pe.width,pe.height,pe.depth),ze)if(C.layerUpdates.size>0){let q=eu(pe.width,pe.height,C.format,C.type);for(let ue of C.layerUpdates){let ge=pe.data.subarray(ue*q/pe.data.BYTES_PER_ELEMENT,(ue+1)*q/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,pe.width,pe.height,1,Le,We,ge)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Le,We,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,V,pe.width,pe.height,pe.depth,0,Le,We,pe.data);else if(C.isData3DTexture)Ce?(Ne&&t.texStorage3D(i.TEXTURE_3D,N,V,pe.width,pe.height,pe.depth),ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Le,We,pe.data)):t.texImage3D(i.TEXTURE_3D,0,V,pe.width,pe.height,pe.depth,0,Le,We,pe.data);else if(C.isFramebufferTexture){if(Ne)if(Ce)t.texStorage2D(i.TEXTURE_2D,N,V,pe.width,pe.height);else{let q=pe.width,ue=pe.height;for(let ge=0;ge<N;ge++)t.texImage2D(i.TEXTURE_2D,ge,V,q,ue,0,Le,We,null),q>>=1,ue>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let q=i.canvas;if(q.getAttribute("content")!=="drawable"&&q.setAttribute("content","drawable"),pe.hasAttribute("drawable")||pe.setAttribute("drawable",""),pe.parentNode!==q){q.appendChild(pe),u.add(C),q.onpaint=Me=>{let Be=Me.changedElements;for(let Qe of u)Be.includes(Qe.image)&&(Qe.needsUpdate=!0)},q.requestPaint();return}let ue;try{ue=q.getElementImageDefaultSize(pe)}catch(Me){if(Me.name!=="InvalidStateError")throw Me;q.requestPaint();return}let ge=Math.ceil(ue.width),ce=Math.ceil(ue.height);if(ge===0||ce===0)return;(Ne||D.__width!==ge||D.__height!==ce)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ge,ce,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=ge,D.__height=ce),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,pe,{width:ge,height:ce}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(Ce&&Ne){let q=Ze(Ae[0]);t.texStorage2D(i.TEXTURE_2D,N,V,q.width,q.height)}for(let q=0,ue=Ae.length;q<ue;q++)de=Ae[q],Ce?ze&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Le,We,de):t.texImage2D(i.TEXTURE_2D,q,V,Le,We,de);C.generateMipmaps=!1}else if(Ce){if(Ne){let q=Ze(pe);t.texStorage2D(i.TEXTURE_2D,N,V,q.width,q.height)}ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,We,pe)}else t.texImage2D(i.TEXTURE_2D,0,V,Le,We,pe);_(C)&&C.mipmapsAutoUpdate===!0&&v(we),De.__version=Ie.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function Se(D,C,te){if(C.image.length!==6)return;let we=me(D,C),_e=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+te);let Ie=n.get(_e);if(_e.version!==Ie.__version||we===!0){t.activeTexture(i.TEXTURE0+te);let De=ft.getPrimaries(ft.workingColorSpace),fe=C.colorSpace===ci?null:ft.getPrimaries(C.colorSpace),pe=C.colorSpace===ci||De===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let Le=C.isCompressedTexture||C.image[0].isCompressedTexture,We=C.image[0]&&C.image[0].isDataTexture,V=[];for(let ce=0;ce<6;ce++)!Le&&!We?V[ce]=m(C.image[ce],!0,s.maxCubemapSize):V[ce]=We?C.image[ce].image:C.image[ce],V[ce]=$e(C,V[ce]);let de=V[0],Ae=r.convert(C.format,C.colorSpace),Ce=r.convert(C.type),Ne=b(C.internalFormat,Ae,Ce,C.normalized,C.colorSpace),ze=C.isVideoTexture!==!0,N=Ie.__version===void 0||we===!0,q=_e.dataReady,ue=S(C,de);he(i.TEXTURE_CUBE_MAP,C);let ge;if(C.isDepthTexture){if(Ne=p(C.format===Si,C.type),N)if(ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ne,de.width,de.height);else for(let ce=0;ce<6;ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ne,de.width,de.height,0,Ae,Ce,null)}else if(Le){ze&&N&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Ne,de.width,de.height);for(let ce=0;ce<6;ce++){ge=V[ce].mipmaps;for(let Me=0;Me<ge.length;Me++){let Be=ge[Me];C.format!==Rn?Ae!==null?ze?q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,0,0,Be.width,Be.height,Ae,Be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,Ne,Be.width,Be.height,0,Be.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,0,0,Be.width,Be.height,Ae,Ce,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,Ne,Be.width,Be.height,0,Ae,Ce,Be.data)}}}else{if(ge=C.mipmaps,ze&&N){ge.length>0&&ue++;let ce=Ze(V[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Ne,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(We){ze?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,V[ce].width,V[ce].height,Ae,Ce,V[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ne,V[ce].width,V[ce].height,0,Ae,Ce,V[ce].data);for(let Me=0;Me<ge.length;Me++){let Qe=ge[Me].image[ce].image;ze?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,0,0,Qe.width,Qe.height,Ae,Ce,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,Ne,Qe.width,Qe.height,0,Ae,Ce,Qe.data)}}else{ze?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ae,Ce,V[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ne,Ae,Ce,V[ce]);for(let Me=0;Me<ge.length;Me++){let Be=ge[Me];ze?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,0,0,Ae,Ce,Be.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,Ne,Ae,Ce,Be.image[ce])}}}_(C)&&C.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Ie.__version=_e.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function xe(D,C,te,we,_e,Ie){let De=r.convert(te.format,te.colorSpace),fe=r.convert(te.type),pe=b(te.internalFormat,De,fe,te.normalized,te.colorSpace),Le=n.get(C),We=n.get(te);if(We.__renderTarget=C,!Le.__hasExternalTextures){let V=Math.max(1,C.width>>Ie),de=Math.max(1,C.height>>Ie);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?t.texImage3D(_e,Ie,pe,V,de,C.depth,0,De,fe,null):t.texImage2D(_e,Ie,pe,V,de,0,De,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Ee(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,_e,We.__webglTexture,0,lt(C)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,we,_e,We.__webglTexture,Ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(D,C,te){if(i.bindRenderbuffer(i.RENDERBUFFER,D),C.depthBuffer){let we=C.depthTexture,_e=we&&we.isDepthTexture?we.type:null,Ie=p(C.stencilBuffer,_e),De=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ee(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt(C),Ie,C.width,C.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt(C),Ie,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,D)}else{let we=C.textures;for(let _e=0;_e<we.length;_e++){let Ie=we[_e],De=r.convert(Ie.format,Ie.colorSpace),fe=r.convert(Ie.type),pe=b(Ie.internalFormat,De,fe,Ie.normalized,Ie.colorSpace);Ee(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt(C),pe,C.width,C.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt(C),pe,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,pe,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(D,C,te){let we=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _e=n.get(C.depthTexture);_e.__renderTarget=C;let Ie=we?C.depthTexture.image[0]:C.depthTexture.image;(!_e.__webglTexture||Ie.width!==C.width||Ie.height!==C.height)&&(Ie.width=C.width,Ie.height=C.height,C.depthTexture.needsUpdate=!0),we?j(C.depthTexture,0):Z(C.depthTexture,0);let De=_e.__webglTexture,fe=lt(C),pe=we?i.TEXTURE_CUBE_MAP_POSITIVE_X+te:i.TEXTURE_2D,Le=C.depthTexture.format===Si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===xi)Ee(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,pe,De,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,Le,pe,De,0);else if(C.depthTexture.format===Si)Ee(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,pe,De,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,Le,pe,De,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ke(D){let C=n.get(D),te=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){let we=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),we){let _e=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,we.removeEventListener("dispose",_e)};we.addEventListener("dispose",_e),C.__depthDisposeCallback=_e}C.__boundDepthTexture=we}if(D.depthTexture&&!C.__autoAllocateDepthBuffer)if(te)for(let we=0;we<6;we++)ve(C.__webglFramebuffer[we],D,we);else D.texture.mipmaps.length>0?ve(C.__webglFramebuffer[0],D,0):ve(C.__webglFramebuffer,D,0);else if(te){C.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[we]),C.__webglDepthbuffer[we]===void 0)C.__webglDepthbuffer[we]=i.createRenderbuffer(),Te(C.__webglDepthbuffer[we],D,!1);else{let _e=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=C.__webglDepthbuffer[we];i.bindRenderbuffer(i.RENDERBUFFER,Ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Ie)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Te(C.__webglDepthbuffer,D,!1);else{let _e=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(D,C,te){let we=n.get(D);C!==void 0&&xe(we.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&ke(D)}function Oe(D){let C=D.texture,te=n.get(D),we=n.get(C);D.addEventListener("dispose",I),A(D);let _e=D.textures,Ie=D.isWebGLCubeRenderTarget===!0,De=_e.length>1;if(De||(we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture()),we.__version=C.version,a.memory.textures++),Ie){te.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(C.mipmaps.length>0){te.__webglFramebuffer[fe]=[];for(let pe=0;pe<C.mipmaps.length;pe++)te.__webglFramebuffer[fe][pe]=i.createFramebuffer()}else te.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(C.mipmaps.length>0){te.__webglFramebuffer=[];for(let fe=0;fe<C.mipmaps.length;fe++)te.__webglFramebuffer[fe]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(De)for(let fe=0,pe=_e.length;fe<pe;fe++){let Le=n.get(_e[fe]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Ee(D)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let fe=0;fe<_e.length;fe++){let pe=_e[fe];te.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[fe]);let Le=r.convert(pe.format,pe.colorSpace),We=r.convert(pe.type),V=b(pe.internalFormat,Le,We,pe.normalized,pe.colorSpace,D.isXRRenderTarget===!0),de=lt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,de,V,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,te.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),Te(te.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(i.TEXTURE_CUBE_MAP,we.__webglTexture),he(i.TEXTURE_CUBE_MAP,C);for(let fe=0;fe<6;fe++)if(C.mipmaps.length>0)for(let pe=0;pe<C.mipmaps.length;pe++)xe(te.__webglFramebuffer[fe][pe],D,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,pe);else xe(te.__webglFramebuffer[fe],D,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);_(C)?v(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(De){for(let fe=0,pe=_e.length;fe<pe;fe++){let Le=_e[fe],We=n.get(Le),V=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(V=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(V,We.__webglTexture),he(V,Le),xe(te.__webglFramebuffer,D,Le,i.COLOR_ATTACHMENT0+fe,V,0),_(Le)&&v(V)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(fe=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,we.__webglTexture),he(fe,C),C.mipmaps.length>0)for(let pe=0;pe<C.mipmaps.length;pe++)xe(te.__webglFramebuffer[pe],D,C,i.COLOR_ATTACHMENT0,fe,pe);else xe(te.__webglFramebuffer,D,C,i.COLOR_ATTACHMENT0,fe,0);_(C)?v(fe):C.mipmaps.length>0&&i.texParameteri(fe,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&ke(D)}function z(D){let C=D.textures;for(let te=0,we=C.length;te<we;te++){let _e=C[te];if(_(_e)&&_e.mipmapsAutoUpdate===!0){let Ie=w(D),De=n.get(_e).__webglTexture;t.bindTexture(Ie,De),v(Ie),t.unbindTexture()}}}let tt=[];function Ve(D){if(D.samples>0){if(Ee(D)===!1){let C=D.textures,te=D.width,we=D.height,_e=i.COLOR_BUFFER_BIT,Ie=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(D),fe=C.length>1;if(fe)for(let Le=0;Le<C.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Le=0;Le<C.length;Le++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Le]);let We=n.get(C[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,We,0)}i.blitFramebuffer(0,0,te,we,0,0,te,we,_e,i.NEAREST),c===!0&&(tt.length=0,tt.push(i.COLOR_ATTACHMENT0+Le),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&tt.push(Ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let Le=0;Le<C.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,De.__webglColorRenderbuffer[Le]);let We=n.get(C[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,We,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let C=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function lt(D){return Math.min(s.maxSamples,D.samples)}function Ee(D){let C=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ht(D){let C=a.render.frame;h.get(D)!==C&&(h.set(D,C),D.update())}function $e(D,C){let te=D.colorSpace,we=D.format,_e=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||te!==$t&&te!==ci&&(ft.getTransfer(te)===wt?(we!==Rn||_e!==Fn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",te)),C}function Ze(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=le,this.resetTextureUnits=Y,this.getTextureUnits=H,this.setTextureUnits=ie,this.setTexture2D=Z,this.setTexture2DArray=ae,this.setTexture3D=B,this.setTextureCube=j,this.rebindTextures=Re,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Ee,this.dispose=U}function Cv(i,e){function t(n,s=ci){let r,a=ft.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===Ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fh)return i.BYTE;if(n===Uh)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===Tc)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===kh)return i.ALPHA;if(n===zh)return i.RGB;if(n===Rn)return i.RGBA;if(n===xi)return i.DEPTH_COMPONENT;if(n===Si)return i.DEPTH_STENCIL;if(n===Rc)return i.RED;if(n===Cc)return i.RED_INTEGER;if(n===fs)return i.RG;if(n===Pc)return i.RG_INTEGER;if(n===Ic)return i.RGBA_INTEGER;if(n===Ha||n===Wa||n===qa||n===Xa)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lc||n===Dc||n===Nc||n===Fc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uc||n===Oc||n===Bc||n===kc||n===zc||n===Ka||n===Gc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Uc||n===Oc)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===kc)return r.COMPRESSED_R11_EAC;if(n===zc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ka)return r.COMPRESSED_RG11_EAC;if(n===Gc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vc||n===Hc||n===Wc||n===qc||n===Xc||n===Kc||n===jc||n===Yc||n===Jc||n===Zc||n===$c||n===Qc||n===el||n===tl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$c)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===el)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nl||n===il||n===sl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===nl)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rl||n===al||n===ja||n===ol)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iv=`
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

}`,hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cn({vertexShader:Pv,fragmentShader:Iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new Yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uu=class extends bi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,M=typeof XRWebGLBinding<"u",y=new hu,x={},m=t.getContextAttributes(),_=null,v=null,w=[],b=[],p=new ye,S=null,A=null,T=new Zt;T.viewport=new gt;let R=new Zt;R.viewport=new gt;let I=[T,R],E=new Sc,F=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Z=w[G];return Z===void 0&&(Z=new dr,w[G]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(G){let Z=w[G];return Z===void 0&&(Z=new dr,w[G]=Z),Z.getGripSpace()},this.getHand=function(G){let Z=w[G];return Z===void 0&&(Z=new dr,w[G]=Z),Z.getHandSpace()};function X(G){let Z=b.indexOf(G.inputSource);if(Z===-1)return;let ae=w[Z];ae!==void 0&&(ae.update(G.inputSource,G.frame,l||a),ae.dispatchEvent({type:G.type,data:G.inputSource}))}function K(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",O);for(let G=0;G<w.length;G++){let Z=b[G];Z!==null&&(b[G]=null,w[G].disconnect(Z))}F=null,U=null,y.reset();for(let G in x)delete x[G];if(e.setRenderTarget(_),f=null,d=null,u=null,s=null,v=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(p.width,p.height,!1),A!==null){let G=A.camera;G.fov=A.fov,G.zoom=A.zoom,G.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",K),s.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(p),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,B=null,j=null;m.depth&&(j=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=m.stencil?Si:xi,B=m.stencil?Gs:oi);let ee={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ee),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Sn(d.textureWidth,d.textureHeight,{format:Rn,type:Fn,depthTexture:new Ui(d.textureWidth,d.textureHeight,B,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ae={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Sn(f.framebufferWidth,f.framebufferHeight,{format:Rn,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function O(G){for(let Z=0;Z<G.removed.length;Z++){let ae=G.removed[Z],B=b.indexOf(ae);B>=0&&(b[B]=null,w[B].disconnect(ae))}for(let Z=0;Z<G.added.length;Z++){let ae=G.added[Z],B=b.indexOf(ae);if(B===-1){for(let ee=0;ee<w.length;ee++)if(ee>=b.length){b.push(ae),B=ee;break}else if(b[ee]===null){b[ee]=ae,B=ee;break}if(B===-1)break}let j=w[B];j&&j.connect(ae)}}function L(G,Z){Z===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Z.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let Z=G.near,ae=G.far;y.texture!==null&&(y.depthNear>0&&(Z=y.depthNear),y.depthFar>0&&(ae=y.depthFar)),E.near=R.near=T.near=Z,E.far=R.far=T.far=ae,(F!==E.near||U!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),F=E.near,U=E.far),E.layers.mask=G.layers.mask|6,T.layers.mask=E.layers.mask&-5,R.layers.mask=E.layers.mask&-3;let B=G.parent,j=E.cameras;L(E,B);for(let ee=0;ee<j.length;ee++)L(j[ee],B);E.projectionMatrix.copy(T.projectionMatrix),E.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&G.isPerspectiveCamera&&(A={camera:G,fov:G.fov,zoom:G.zoom}),Y(G,E,B)};function Y(G,Z,ae){ae===null?G.matrix.copy(Z.matrixWorld):(G.matrix.copy(ae.matrixWorld),G.matrix.invert(),G.matrix.multiply(Z.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Z.projectionMatrix),G.projectionMatrixInverse.copy(Z.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Rs*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(E)},this.getCameraTexture=function(G){return x[G]};let H=null;function ie(G,Z){if(h=Z.getViewerPose(l||a),g=Z,h!==null){let ae=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let B=!1;ae.length!==E.cameras.length&&(E.cameras.length=0,B=!0);for(let $=0;$<ae.length;$++){let he=ae[$],me=null;if(f!==null)me=f.getViewport(he);else{let Q=u.getViewSubImage(d,he);me=Q.viewport,$===0&&(e.setRenderTargetTextures(v,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(v))}let W=I[$];W===void 0&&(W=new Zt,W.layers.enable($),W.viewport=new gt,I[$]=W),W.matrix.fromArray(he.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(he.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(me.x,me.y,me.width,me.height),$===0&&(E.matrix.copy(W.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),B===!0&&E.cameras.push(W)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let $=u.getDepthInformation(ae[0]);$&&$.isValid&&$.texture&&y.init($,s.renderState)}if(j&&j.includes("camera-access")&&M){e.state.unbindTexture(),u=n.getBinding();for(let $=0;$<ae.length;$++){let he=ae[$].camera;if(he){let me=x[he];me||(me=new xa,x[he]=me);let W=u.getCameraImage(he);me.sourceTexture=W}}}}for(let ae=0;ae<w.length;ae++){let B=b[ae],j=w[ae];B!==null&&j!==void 0&&j.update(B,Z,l||a)}H&&H(G,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}let le=new up;le.setAnimationLoop(ie),this.setAnimationLoop=function(G){H=G},this.dispose=function(){}}},Lv=new at,yp=new ct;yp.set(-1,0,0,0,1,0,0,0,1);function Dv(i,e){function t(y,x){y.matrixAutoUpdate===!0&&y.updateMatrix(),x.value.copy(y.matrix)}function n(y,x){x.color.getRGB(y.fogColor.value,Zh(i)),x.isFog?(y.fogNear.value=x.near,y.fogFar.value=x.far):x.isFogExp2&&(y.fogDensity.value=x.density)}function s(y,x,m,_,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(y,x):x.isMeshLambertMaterial?(r(y,x),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(y,x),u(y,x)):x.isMeshPhongMaterial?(r(y,x),h(y,x),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(y,x),d(y,x),x.isMeshPhysicalMaterial&&f(y,x,v)):x.isMeshMatcapMaterial?(r(y,x),g(y,x)):x.isMeshDepthMaterial?r(y,x):x.isMeshDistanceMaterial?(r(y,x),M(y,x)):x.isMeshNormalMaterial?r(y,x):x.isLineBasicMaterial?(a(y,x),x.isLineDashedMaterial&&o(y,x)):x.isPointsMaterial?c(y,x,m,_):x.isSpriteMaterial?l(y,x):x.isShadowMaterial?(y.color.value.copy(x.color),y.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(y,x){y.opacity.value=x.opacity,x.color&&y.diffuse.value.copy(x.color),x.emissive&&y.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(y.map.value=x.map,t(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,t(x.alphaMap,y.alphaMapTransform)),x.bumpMap&&(y.bumpMap.value=x.bumpMap,t(x.bumpMap,y.bumpMapTransform),y.bumpScale.value=x.bumpScale,x.side===ln&&(y.bumpScale.value*=-1)),x.normalMap&&(y.normalMap.value=x.normalMap,t(x.normalMap,y.normalMapTransform),y.normalScale.value.copy(x.normalScale),x.side===ln&&y.normalScale.value.negate()),x.displacementMap&&(y.displacementMap.value=x.displacementMap,t(x.displacementMap,y.displacementMapTransform),y.displacementScale.value=x.displacementScale,y.displacementBias.value=x.displacementBias),x.emissiveMap&&(y.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,y.emissiveMapTransform)),x.specularMap&&(y.specularMap.value=x.specularMap,t(x.specularMap,y.specularMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest);let m=e.get(x),_=m.envMap,v=m.envMapRotation;_&&(y.envMap.value=_,y.envMapRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(yp),y.reflectivity.value=x.reflectivity,y.ior.value=x.ior,y.refractionRatio.value=x.refractionRatio),x.lightMap&&(y.lightMap.value=x.lightMap,y.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,y.lightMapTransform)),x.aoMap&&(y.aoMap.value=x.aoMap,y.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,y.aoMapTransform))}function a(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,x.map&&(y.map.value=x.map,t(x.map,y.mapTransform))}function o(y,x){y.dashSize.value=x.dashSize,y.totalSize.value=x.dashSize+x.gapSize,y.scale.value=x.scale}function c(y,x,m,_){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.size.value=x.size*m,y.scale.value=_*.5,x.map&&(y.map.value=x.map,t(x.map,y.uvTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,t(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function l(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.rotation.value=x.rotation,x.map&&(y.map.value=x.map,t(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,t(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function h(y,x){y.specular.value.copy(x.specular),y.shininess.value=Math.max(x.shininess,1e-4)}function u(y,x){x.gradientMap&&(y.gradientMap.value=x.gradientMap)}function d(y,x){y.metalness.value=x.metalness,x.metalnessMap&&(y.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,y.metalnessMapTransform)),y.roughness.value=x.roughness,x.roughnessMap&&(y.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,y.roughnessMapTransform)),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)}function f(y,x,m){y.ior.value=x.ior,x.diffuseRoughness>0&&(y.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),x.sheen>0&&(y.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),y.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(y.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,y.sheenColorMapTransform)),x.sheenRoughnessMap&&(y.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,y.sheenRoughnessMapTransform))),x.clearcoat>0&&(y.clearcoat.value=x.clearcoat,y.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(y.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,y.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(y.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ln&&y.clearcoatNormalScale.value.negate())),x.dispersion>0&&(y.dispersion.value=x.dispersion),x.retroreflectivity>0&&(y.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(y.iridescence.value=x.iridescence,y.iridescenceIOR.value=x.iridescenceIOR,y.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(y.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,y.iridescenceMapTransform)),x.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),x.transmission>0&&(y.transmission.value=x.transmission,y.transmissionSamplerMap.value=m.texture,y.transmissionSamplerSize.value.set(m.width,m.height),x.transmissionMap&&(y.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,y.transmissionMapTransform)),y.thickness.value=x.thickness,x.thicknessMap&&(y.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=x.attenuationDistance,y.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(y.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(y.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=x.specularIntensity,y.specularColor.value.copy(x.specularColor),x.specularColorMap&&(y.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,y.specularColorMapTransform)),x.specularIntensityMap&&(y.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,y.specularIntensityMapTransform))}function g(y,x){x.matcap&&(y.matcap.value=x.matcap)}function M(y,x){let m=e.get(x).light;y.referencePosition.value.setFromMatrixPosition(m.matrixWorld),y.nearDistance.value=m.shadow.camera.near,y.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Nv(i,e,t,n){let s={},r={};function a(m,_){let v=_.program;n.uniformBlockBinding(m,v,s[m.id])}function o(m,_){let v=s[m.id];v===void 0&&(g(m),v=c(m),s[m.id]=v,m.addEventListener("dispose",y));let w=_.program;n.updateUBOMapping(m,w);let b=e.render.frame;r[m.id]!==b&&(l(m),r[m.id]=b)}function c(m){let _=i.createBuffer(),v=m.__size,w=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,v,w),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function l(m){let _=s[m.id],v=m.uniforms,w=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,p=v.length;b<p;b++){let S=v[b];if(Array.isArray(S))for(let A=0,T=S.length;A<T;A++)h(S[A],b,A,w);else h(S,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(m,_,v,w){if(d(m,_,v,w)===!0){let b=m.__offset,p=m.value;if(Array.isArray(p)){let S=0;for(let A=0;A<p.length;A++){let T=p[A],R=M(T,!0);u(T,m.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,m.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,m.__data)}}function u(m,_,v){typeof m=="number"||typeof m=="boolean"?_[v]=m:m.isMatrix3?(_[v]=m.elements[0],_[v+1]=m.elements[1],_[v+2]=m.elements[2],_[v+3]=0,_[v+4]=m.elements[3],_[v+5]=m.elements[4],_[v+6]=m.elements[5],_[v+7]=0,_[v+8]=m.elements[6],_[v+9]=m.elements[7],_[v+10]=m.elements[8],_[v+11]=0):ArrayBuffer.isView(m)?_.set(m.subarray(0,_.length-v),v):m.toArray(_,v)}function d(m,_,v,w){let b=m.value,p=_+"_"+v;if(Array.isArray(b)){w[p]===void 0&&(w[p]=[]);let S=w[p],A=!1;for(let T=0;T<b.length;T++)f(b[T],S,T)===!0&&(A=!0);return A}return f(b,w,p)}function f(m,_,v){if(_[v]===void 0)return typeof m=="number"||typeof m=="boolean"?_[v]=m:ArrayBuffer.isView(m)?_[v]=m.slice():_[v]=m.clone(),!0;{let w=_[v];if(typeof m=="number"||typeof m=="boolean"){if(w!==m)return _[v]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(w.equals(m)===!1)return w.copy(m),!0}}return!1}function g(m){let _=m.uniforms,v=0,w=16;for(let p=0,S=_.length;p<S;p++){let A=Array.isArray(_[p])?_[p]:[_[p]];for(let T=0,R=A.length;T<R;T++){let I=A[T],E=Array.isArray(I.value)?I.value:[I.value],F=Array.isArray(_[p])||Array.isArray(I.value),U=v;for(let K=0,O=E.length;K<O;K++){let L=E[K],Y=M(L,F),H=v%w,ie=H%Y.boundary,le=H+ie;v+=ie,le!==0&&w-le<Y.storage&&(v+=w-le),K===0&&(U=v),v+=Y.storage}let X=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new X((v-U)/Float32Array.BYTES_PER_ELEMENT),I.__offset=U}}let b=v%w;return b>0&&(v+=w-b),m.__size=v,m.__cache={},this}function M(m,_){let v={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(v.boundary=4,v.storage=4):m.isVector2?(v.boundary=8,v.storage=8):m.isVector3||m.isColor?(v.boundary=16,v.storage=12):m.isVector4?(v.boundary=16,v.storage=16):m.isMatrix3?(v.boundary=16,v.storage=48):m.isMatrix4?(v.boundary=16,v.storage=64):m.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(v.boundary=16,v.storage=m.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",m),_===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function y(m){let _=m.target;_.removeEventListener("dispose",y),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function x(){for(let m in s)i.deleteBuffer(s[m]);s={},r={}}return{bind:a,update:o,dispose:x}}var Fv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function Uv(){return wi===null&&(wi=new os(Fv,16,16,fs,hn),wi.name="DFG_LUT",wi.minFilter=St,wi.magFilter=St,wi.wrapS=mn,wi.wrapT=mn,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var pl=class{constructor(e={}){let{canvas:t=Lf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Fn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let M=f,y=new Set([Ic,Pc,Cc]),x=new Set([Fn,oi,Er,Gs,Ac,Ec]),m=new Uint32Array(4),_=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,p=[],S=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,R=!1,I=null,E=null,F=null,U=null;this._outputColorSpace=Ct;let X=0,K=0,O=null,L=-1,Y=null,H=new gt,ie=new gt,le=null,G=new qe(0),Z=0,ae=t.width,B=t.height,j=1,ee=null,be=null,$=new gt(0,0,ae,B),he=new gt(0,0,ae,B),me=!1,W=new cs,Q=new rc,re=!1,Se=!1,xe=new at,Te=new k,ve=new gt,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Oe(){return O===null?j:1}let z=n;function tt(P,J){return t.getContext(P,J)}let Ve,lt,Ee,ht,$e,Ze,D,C,te,we,_e,Ie,De,fe,pe,Le,We,V,de,Ae,Ce,Ne,ze;try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",ce,!1),z===null){let J="webgl2";if(z=tt(J,P),z===null)throw tt(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}N()}catch(P){throw t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),nt("WebGLRenderer: "+P.message),P}function N(){Ve=new Kb(z),Ve.init(),Ce=new Cv(z,Ve),lt=new Ub(z,Ve,e,Ce),Ee=new Ev(z,Ve),lt.reversedDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),E=z.createFramebuffer(),F=z.createFramebuffer(),U=z.createFramebuffer(),ht=new Jb(z),$e=new fv,Ze=new Rv(z,Ve,Ee,$e,lt,Ce,ht),D=new Xb(T),C=new Y0(z),Ne=new Nb(z,C),te=new jb(z,C,ht,Ne),we=new $b(z,te,C,Ne,ht),V=new Zb(z,lt,Ze),pe=new Ob($e),_e=new dv(T,D,Ve,lt,Ne,pe),Ie=new Dv(T,$e),De=new mv,fe=new yv(Ve),We=new Db(T,D,Ee,we,g,c),Le=new Av(T,we,lt),ze=new Nv(z,ht,lt,Ee),de=new Fb(z,Ve,ht),Ae=new Yb(z,Ve,ht),ht.programs=_e.programs,T.capabilities=lt,T.extensions=Ve,T.properties=$e,T.renderLists=De,T.shadowMap=Le,T.state=Ee,T.info=ht}M!==Fn&&(A=new e_(M,t.width,t.height,o,s,r));let q=new uu(T,z);this.xr=q,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let P=Ve.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Ve.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(P){P===void 0||P===j||(j=P,this.setSize(ae,B,!1))},this.getSize=function(P){return P.set(ae,B)},this.setSize=function(P,J,oe=!0){if(q.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=P,B=J,t.width=Math.floor(P*j),t.height=Math.floor(J*j),oe===!0&&(t.style.width=P+"px",t.style.height=J+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,P,J)},this.getDrawingBufferSize=function(P){return P.set(ae*j,B*j).floor()},this.setDrawingBufferSize=function(P,J,oe){ae=P,B=J,j=oe,t.width=Math.floor(P*oe),t.height=Math.floor(J*oe),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,P,J)},this.setEffects=function(P){if(M===Fn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let J=0;J<P.length;J++)if(P[J].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(H)},this.getViewport=function(P){return P.copy($)},this.setViewport=function(P,J,oe,ne){P.isVector4?$.set(P.x,P.y,P.z,P.w):$.set(P,J,oe,ne),Ee.viewport(H.copy($).multiplyScalar(Oe()).round())},this.getScissor=function(P){return P.copy(he)},this.setScissor=function(P,J,oe,ne){P.isVector4?he.set(P.x,P.y,P.z,P.w):he.set(P,J,oe,ne),Ee.scissor(ie.copy(he).multiplyScalar(Oe()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(P){Ee.setScissorTest(me=P)},this.setOpaqueSort=function(P){ee=P},this.setTransparentSort=function(P){be=P},this.getClearColor=function(P){return P.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(P=!0,J=!0,oe=!0){let ne=0;if(P){let se=!1;if(O!==null){let Fe=O.texture.format;se=y.has(Fe)}if(se){let Fe=O.texture.type,Ke=x.has(Fe),Ue=We.getClearColor(),He=We.getClearAlpha(),et=Ue.r,ot=Ue.g,xt=Ue.b;Ke?(m[0]=et,m[1]=ot,m[2]=xt,m[3]=He,z.clearBufferuiv(z.COLOR,0,m)):(_[0]=et,_[1]=ot,_[2]=xt,_[3]=He,z.clearBufferiv(z.COLOR,0,_))}else ne|=z.COLOR_BUFFER_BIT}J&&(ne|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(ne|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&z.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),I=P},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),A!==null&&A.dispose(),We.dispose(),De.dispose(),fe.dispose(),Ze.dispose(),$e.dispose(),D.dispose(),we.dispose(),te.dispose(),Ne.dispose(),ze.dispose(),_e.dispose(),q.dispose(),q.removeEventListener("sessionstart",Hn),q.removeEventListener("sessionend",Wt),rn.stop()};function ue(P){P.preventDefault(),oa("WebGLRenderer: Context Lost."),R=!0}function ge(){oa("WebGLRenderer: Context Restored."),R=!1;let P=ht.autoReset,J=Le.enabled,oe=Le.autoUpdate,ne=Le.needsUpdate,se=Le.type;N(),ht.autoReset=P,Le.enabled=J,Le.autoUpdate=oe,Le.needsUpdate=ne,Le.type=se}function ce(P){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Me(P){let J=P.target;J.removeEventListener("dispose",Me),Be(J)}function Be(P){Qe(P),$e.remove(P)}function Qe(P){let J=$e.get(P).programs;J!==void 0&&(J.forEach(function(oe){_e.releaseProgram(oe)}),(P.isShaderMaterial||P.isNodeMaterial)&&_e.releaseShaderCache(P))}this.renderBufferDirect=function(P,J,oe,ne,se,Fe){J===null&&(J=ke);let Ke=se.isMesh&&se.matrixWorld.determinantAffine()<0,Ue=fm(P,J,oe,ne,se);Ee.setMaterial(ne,Ke);let He=oe.index,et=1;if(ne.wireframe===!0){if(He=te.getWireframeAttribute(oe),He===void 0)return;et=2}let ot=oe.drawRange,xt=oe.attributes.position,Ye=ot.start*et,mt=(ot.start+ot.count)*et;Fe!==null&&(Ye=Math.max(Ye,Fe.start*et),mt=Math.min(mt,(Fe.start+Fe.count)*et)),He!==null?(Ye=Math.max(Ye,0),mt=Math.min(mt,He.count)):xt!=null&&(Ye=Math.max(Ye,0),mt=Math.min(mt,xt.count));let zt=mt-Ye;if(zt<0||zt===1/0)return;Ne.setup(se,ne,Ue,oe,He);let Rt,At=de;if(He!==null&&(Rt=C.get(He),At=Ae,At.setIndex(Rt)),se.isMesh)ne.wireframe===!0?(Ee.setLineWidth(ne.wireframeLinewidth*Oe()),At.setMode(z.LINES)):At.setMode(z.TRIANGLES);else if(se.isLine){let un=ne.linewidth;un===void 0&&(un=1),Ee.setLineWidth(un*Oe()),se.isLineSegments?At.setMode(z.LINES):se.isLineLoop?At.setMode(z.LINE_LOOP):At.setMode(z.LINE_STRIP)}else se.isPoints?At.setMode(z.POINTS):se.isSprite&&At.setMode(z.TRIANGLES);if(se.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))At.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let un=se._multiDrawStarts,je=se._multiDrawCounts,yn=se._multiDrawCount,yt=He?C.get(He).bytesPerElement:1,_s=$e.get(ne).currentProgram.getUniforms();for(let dn=0;dn<yn;dn++)_s.setValue(z,"_gl_DrawID",dn),At.render(un[dn]/yt,je[dn])}else if(se.isInstancedMesh)At.renderInstances(Ye,zt,se.count);else if(oe.isInstancedBufferGeometry){let un=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,je=Math.min(oe.instanceCount,un);At.renderInstances(Ye,zt,je)}else At.render(Ye,zt)};function st(P,J,oe,ne){I!==null&&P.isNodeMaterial&&I.setObject(ne,P),re===!0&&pe.setState(P,oe,!1),P.transparent===!0&&P.side===It&&P.forceSinglePass===!1?(P.side=ln,P.needsUpdate=!0,Wr(P,J,ne),P.side=Mi,P.needsUpdate=!0,Wr(P,J,ne),P.side=It):Wr(P,J,ne)}this.compile=function(P,J,oe=null){oe===null&&(oe=P),I!==null&&I.renderStart(P,J,oe),b=fe.get(oe),b.init(J),S.push(b),oe.traverseVisible(function(se){se.isLight&&se.layers.test(J.layers)&&(b.pushLight(se),se.castShadow&&b.pushShadow(se))}),P!==oe&&P.traverseVisible(function(se){se.isLight&&se.layers.test(J.layers)&&(b.pushLight(se),se.castShadow&&b.pushShadow(se))}),b.setupLights(),I!==null&&I.updateLights(b.state.lightsArray),Se=this.localClippingEnabled,re=pe.init(this.clippingPlanes,Se),re===!0&&pe.setGlobalState(this.clippingPlanes,J),I!==null&&Le.render(b.state.shadowsArray,oe,J);let ne=new Set;return P.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Fe=se.material;if(Fe)if(Array.isArray(Fe))for(let Ke=0;Ke<Fe.length;Ke++){let Ue=Fe[Ke];st(Ue,oe,J,se),ne.add(Ue)}else st(Fe,oe,J,se),ne.add(Fe)}),b=S.pop(),I!==null&&I.renderEnd(),ne},this.compileAsync=function(P,J,oe=null){let ne=this.compile(P,J,oe);return new Promise(se=>{function Fe(){if(ne.forEach(function(Ke){let He=$e.get(Ke).currentProgram;(He===void 0||He.isReady())&&ne.delete(Ke)}),ne.size===0){se(P);return}setTimeout(Fe,10)}Ve.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let rt=null;function sn(P){rt&&rt(P)}function Hn(){rn.stop()}function Wt(){rn.start()}let rn=new up;rn.setAnimationLoop(sn),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(P){rt=P,q.setAnimationLoop(P),P===null?rn.stop():rn.start()},q.addEventListener("sessionstart",Hn),q.addEventListener("sessionend",Wt),this.render=function(P,J){if(J!==void 0&&J.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(P,J);let oe=q.enabled===!0&&q.isPresenting===!0,ne=A!==null&&(O===null||oe)&&A.begin(T,O);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(J),J=q.getCamera()),P.isScene===!0&&P.onBeforeRender(T,P,J,O),b=fe.get(P,S.length),b.init(J),b.state.textureUnits=Ze.getTextureUnits(),S.push(b),xe.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?Q.setFromArrayCamera(J):W.setFromProjectionMatrix(xe,qn,J.reversedDepth),Se=this.localClippingEnabled,re=pe.init(this.clippingPlanes,Se),w=De.get(P,p.length),w.init(),p.push(w),this.info.render.frame++,q.enabled===!0&&q.isPresenting===!0){let Ke=T.xr.getDepthSensingMesh();Ke!==null&&Qn(Ke,J,-1/0,T.sortObjects)}Qn(P,J,0,T.sortObjects),w.finish(),I!==null&&I.updateLights(b.state.lightsArray),T.sortObjects===!0&&w.sort(ee,be),Re=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Re&&We.addToRenderList(w,P),this.info.autoReset===!0&&this.info.reset(),re===!0&&pe.beginShadows();let se=b.state.shadowsArray;if(Le.render(se,P,J),re===!0&&pe.endShadows(),(ne&&A.hasRenderPass())===!1){let Ke=w.opaque,Ue=w.transmissive;if(b.setupLights(),J.isArrayCamera){let He=J.cameras;if(Ue.length>0)for(let et=0,ot=He.length;et<ot;et++){let xt=He[et];Hr(Ke,Ue,P,xt)}Re&&We.render(P);for(let et=0,ot=He.length;et<ot;et++){let xt=He[et];Vr(w,P,xt,xt.viewport)}}else Ue.length>0&&Hr(Ke,Ue,P,J),Re&&We.render(P),Vr(w,P,J)}O!==null&&K===0&&(Ze.updateMultisampleRenderTarget(O),Ze.updateRenderTargetMipmap(O)),ne&&A.end(T),P.isScene===!0&&P.onAfterRender(T,P,J),Ne.resetDefaultState(),L=-1,Y=null,S.pop(),S.length>0?(b=S[S.length-1],Ze.setTextureUnits(b.state.textureUnits),re===!0&&pe.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,p.pop(),p.length>0?w=p[p.length-1]:w=null,I!==null&&I.renderEnd()};function Qn(P,J,oe,ne){if(P.visible===!1)return;if(P.layers.test(J.layers)){if(P.isGroup)oe=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(J);else if(P.isLight)b.pushLight(P),P.castShadow&&b.pushShadow(P);else if(P.isSprite){let Ke=J.isArrayCamera?Q:W;if(!P.frustumCulled||P.intersectsFrustum(Ke)){ne&&ve.setFromMatrixPosition(P.matrixWorld).applyMatrix4(xe);let Ue=we.update(P),He=P.material;He.visible&&w.push(P,Ue,He,oe,ve.z,null,J)}}else if(P.isMesh||P.isLine||P.isPoints){let Ke=J.isArrayCamera?Q:W;if(!P.frustumCulled||P.intersectsFrustum(Ke)){let Ue=we.update(P),He=P.material;if(ne&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ve.copy(P.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),ve.copy(Ue.boundingSphere.center)),ve.applyMatrix4(P.matrixWorld).applyMatrix4(xe)),Array.isArray(He)){let et=Ue.groups;for(let ot=0,xt=et.length;ot<xt;ot++){let Ye=et[ot],mt=He[Ye.materialIndex];mt&&mt.visible&&w.push(P,Ue,mt,oe,ve.z,Ye,J)}}else He.visible&&w.push(P,Ue,He,oe,ve.z,null,J)}}}let Fe=P.children;for(let Ke=0,Ue=Fe.length;Ke<Ue;Ke++)Qn(Fe[Ke],J,oe,ne)}function Vr(P,J,oe,ne){let{opaque:se,transmissive:Fe,transparent:Ke}=P;b.setupLightsView(oe),re===!0&&pe.setGlobalState(T.clippingPlanes,oe),ne&&Ee.viewport(H.copy(ne)),se.length>0&&fo(se,J,oe),Fe.length>0&&fo(Fe,J,oe),Ke.length>0&&fo(Ke,J,oe),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Hr(P,J,oe,ne){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ne.id]===void 0){let Ye=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ne.id]=new Sn(1,1,{generateMipmaps:!0,type:Ye?hn:Fn,minFilter:gn,samples:Math.max(4,lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let Fe=b.state.transmissionRenderTarget[ne.id],Ke=ne.viewport||H;Fe.setSize(Ke.z*T.transmissionResolutionScale,Ke.w*T.transmissionResolutionScale);let Ue=T.getRenderTarget(),He=T.getActiveCubeFace(),et=T.getActiveMipmapLevel();T.setRenderTarget(Fe),T.getClearColor(G),Z=T.getClearAlpha(),Z<1&&T.setClearColor(16777215,.5),T.clear(),Re&&We.render(oe);let ot=T.toneMapping;T.toneMapping=Jn;let xt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),b.setupLightsView(ne),re===!0&&pe.setGlobalState(T.clippingPlanes,ne),fo(P,oe,ne),Ze.updateMultisampleRenderTarget(Fe),Ze.updateRenderTargetMipmap(Fe),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let mt=0,zt=J.length;mt<zt;mt++){let Rt=J[mt],{object:At,geometry:un,material:je,group:yn}=Rt;if(je.side===It&&At.layers.test(ne.layers)){let yt=je.side;je.side=ln,je.needsUpdate=!0,Zu(At,oe,ne,un,je,yn),je.side=yt,je.needsUpdate=!0,Ye=!0}}Ye===!0&&(Ze.updateMultisampleRenderTarget(Fe),Ze.updateRenderTargetMipmap(Fe))}T.setRenderTarget(Ue,He,et),T.setClearColor(G,Z),xt!==void 0&&(ne.viewport=xt),T.toneMapping=ot}function fo(P,J,oe){let ne=J.isScene===!0?J.overrideMaterial:null;for(let se=0,Fe=P.length;se<Fe;se++){let Ke=P[se],{object:Ue,geometry:He,group:et}=Ke,ot=Ke.material;ot.allowOverride===!0&&ne!==null&&(ot=ne),Ue.layers.test(oe.layers)&&Zu(Ue,J,oe,He,ot,et)}}function Zu(P,J,oe,ne,se,Fe){I!==null&&se.isNodeMaterial&&I.setObject(P,se),P.onBeforeRender(T,J,oe,ne,se,Fe),P.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),se.onBeforeRender(T,J,oe,ne,P,Fe),se.transparent===!0&&se.side===It&&se.forceSinglePass===!1?(se.side=ln,se.needsUpdate=!0,T.renderBufferDirect(oe,J,ne,se,P,Fe),se.side=Mi,se.needsUpdate=!0,T.renderBufferDirect(oe,J,ne,se,P,Fe),se.side=It):T.renderBufferDirect(oe,J,ne,se,P,Fe),P.onAfterRender(T,J,oe,ne,se,Fe)}function $u(P){let J=0;for(let oe of P)oe.texture!==null&&J++;return J}function Wr(P,J,oe){J.isScene!==!0&&(J=ke);let ne=$e.get(P),se=b.state.lights,Fe=b.state.shadowsArray,Ke=se.state.version,Ue=_e.getParameters(P,se.state,Fe,J,oe,b.state.lightProbeGridArray),He=_e.getProgramCacheKey(Ue),et=ne.programs;ne.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?J.environment:null,ne.fog=J.fog;let ot=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;ne.envMap=D.get(P.envMap||ne.environment,ot),ne.envMapRotation=ne.environment!==null&&P.envMap===null?J.environmentRotation:P.envMapRotation,et===void 0&&(P.addEventListener("dispose",Me),et=new Map,ne.programs=et,ne.programVariants=new Map);let xt=et.get(He);if(xt!==void 0){if(ne.currentProgram===xt&&ne.lightsStateVersion===Ke)return ed(P,Ue),xt}else Ue.uniforms=_e.getUniforms(P),I!==null&&P.isNodeMaterial&&I.build(P,oe,Ue),P.onBeforeCompile(Ue,T),xt=_e.acquireProgram(Ue,He),et.set(He,xt),ne.uniforms=Ue.uniforms;let Ye=ne.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ye.clippingPlanes=pe.uniform),ed(P,Ue),ne.needsLights=mm(P),ne.lightsStateVersion=Ke,ne.needsLights&&(Ye.ambientLightColor.value=se.state.ambient,Ye.sunLights.value=se.state.sun,Ye.sunLightShadows.value=se.state.sunShadow,Ye.directionalLights.value=se.state.directional,Ye.directionalLightShadows.value=se.state.directionalShadow,Ye.spotLights.value=se.state.spot,Ye.spotLightShadows.value=se.state.spotShadow,Ye.rectAreaLights.value=se.state.rectArea,Ye.ltc_1.value=se.state.rectAreaLTC1,Ye.ltc_2.value=se.state.rectAreaLTC2,Ye.pointLights.value=se.state.point,Ye.pointLightShadows.value=se.state.pointShadow,Ye.hemisphereLights.value=se.state.hemi,Ye.sunShadowMatrix.value=se.state.sunShadowMatrix,Ye.sunShadowCascade.value=se.state.sunShadowCascade,Ye.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Ye.spotLightMatrix.value=se.state.spotLightMatrix,Ye.spotLightMap.value=se.state.spotLightMap,Ye.pointShadowMatrix.value=se.state.pointShadowMatrix),ne.numLightProbeGrids=$u(b.state.lightProbeGridArray),ne.currentProgram=xt,ne.uniformsList=null,xt}function dm(P,J,oe,ne,se){let Fe=$e.get(P),Ke=Fe.currentProgram.id+","+ne+","+se,Ue=Fe.programVariants.get(Ke);return Ue===void 0?(Ue=Wr(P,J,oe),Fe.programVariants.set(Ke,Ue)):(Fe.currentProgram=Ue,Fe.uniformsList=null,Fe.outputColorSpace=ne,Fe.toneMapping=se),Ue}function Qu(P){if(P.uniformsList===null){let J=P.currentProgram.getUniforms();P.uniformsList=Cr.seqWithValue(J.seq,P.uniforms)}return P.uniformsList}function ed(P,J){let oe=$e.get(P);oe.outputColorSpace=J.outputColorSpace,oe.batching=J.batching,oe.batchingColor=J.batchingColor,oe.instancing=J.instancing,oe.instancingColor=J.instancingColor,oe.instancingMorph=J.instancingMorph,oe.skinning=J.skinning,oe.morphTargets=J.morphTargets,oe.morphNormals=J.morphNormals,oe.morphColors=J.morphColors,oe.morphTargetsCount=J.morphTargetsCount,oe.numClippingPlanes=J.numClippingPlanes,oe.numIntersection=J.numClipIntersection,oe.vertexAlphas=J.vertexAlphas,oe.vertexTangents=J.vertexTangents,oe.toneMapping=J.toneMapping}function fm(P,J,oe,ne,se){J.isScene!==!0&&(J=ke),Ze.resetTextureUnits();let Fe=J.fog,Ke=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?J.environment:null,Ue=O===null?T.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ft.workingColorSpace,He=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,et=D.get(ne.envMap||Ke,He),ot=ne.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,xt=!!oe.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ye=!!oe.morphAttributes.position,mt=!!oe.morphAttributes.normal,zt=!!oe.morphAttributes.color,Rt=Jn;ne.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Rt=T.toneMapping);let At=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,un=At!==void 0?At.length:0,je=$e.get(ne),yn=b.state.lights;if(re===!0&&(Se===!0||P!==Y)){let Nt=P===Y&&ne.id===L;pe.setState(ne,P,Nt)}let yt=!1,_s=!1;ne.version===je.__version?je.needsLights&&je.lightsStateVersion!==yn.state.version||se.isBatchedMesh&&je.batching===!1||!se.isBatchedMesh&&je.batching===!0||se.isBatchedMesh&&je.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&je.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&je.instancing===!1||!se.isInstancedMesh&&je.instancing===!0||se.isSkinnedMesh&&je.skinning===!1||!se.isSkinnedMesh&&je.skinning===!0||se.isInstancedMesh&&je.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&je.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&je.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&je.instancingMorph===!1&&se.morphTexture!==null||je.envMap!==et||ne.fog===!0&&je.fog!==Fe||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==pe.numPlanes||je.numIntersection!==pe.numIntersection)||je.vertexAlphas!==ot||je.vertexTangents!==xt||je.morphTargets!==Ye||je.morphNormals!==mt||je.morphColors!==zt||je.morphTargetsCount!==un||je.numLightProbeGrids!==$u(b.state.lightProbeGridArray)?yt=!0:(je.outputColorSpace!==Ue||je.toneMapping!==Rt)&&(_s=!0):(yt=!0,je.__version=ne.version);let dn=je.currentProgram;(yt===!0||_s===!0)&&(dn=_s===!0?dm(ne,J,se,Ue,Rt):Wr(ne,J,se),I&&ne.isNodeMaterial&&I.onUpdateProgram(ne,dn,je));let po=!1,es=!1,vs=!1,_t=dn.getUniforms(),tn=je.uniforms;if(Ee.useProgram(dn.program)&&(po=!0,es=!0,vs=!0),ne.id!==L&&(L=ne.id,es=!0),po||Y!==P){Ee.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),_t.setValue(z,"projectionMatrix",P.projectionMatrix),_t.setValue(z,"viewMatrix",P.matrixWorldInverse);let Jt=_t.map.cameraPosition;Jt!==void 0&&Jt.setValue(z,Te.setFromMatrixPosition(P.matrixWorld)),lt.logarithmicDepthBuffer&&_t.setValue(z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&_t.setValue(z,"isOrthographic",P.isOrthographicCamera===!0),Y!==P&&(Y=P,es=!0,vs=!0)}if(je.needsLights&&(yn.state.sunShadowMap.length>0&&_t.setValue(z,"sunShadowMap",yn.state.sunShadowMap,Ze),yn.state.directionalShadowMap.length>0&&_t.setValue(z,"directionalShadowMap",yn.state.directionalShadowMap,Ze),yn.state.spotShadowMap.length>0&&_t.setValue(z,"spotShadowMap",yn.state.spotShadowMap,Ze),yn.state.pointShadowMap.length>0&&_t.setValue(z,"pointShadowMap",yn.state.pointShadowMap,Ze)),se.isSkinnedMesh){_t.setOptional(z,se,"bindMatrix"),_t.setOptional(z,se,"bindMatrixInverse");let Nt=se.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),_t.setValue(z,"boneTexture",Nt.boneTexture,Ze))}se.isBatchedMesh&&(_t.setOptional(z,se,"batchingTexture"),_t.setValue(z,"batchingTexture",se._matricesTexture,Ze),_t.setOptional(z,se,"batchingIdTexture"),_t.setValue(z,"batchingIdTexture",se._indirectTexture,Ze),_t.setOptional(z,se,"batchingColorTexture"),se._colorsTexture!==null&&_t.setValue(z,"batchingColorTexture",se._colorsTexture,Ze));let ei=oe.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&V.update(se,oe,dn),(es||je.receiveShadow!==se.receiveShadow)&&(je.receiveShadow=se.receiveShadow,_t.setValue(z,"receiveShadow",se.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&J.environment!==null&&(tn.envMapIntensity.value=J.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=Uv()),es){if(_t.setValue(z,"toneMappingExposure",T.toneMappingExposure),je.needsLights&&pm(tn,vs),Fe&&ne.fog===!0&&Ie.refreshFogUniforms(tn,Fe),Ie.refreshMaterialUniforms(tn,ne,j,B,b.state.transmissionRenderTarget[P.id]),je.needsLights&&je.numLightProbeGrids>0){let Nt=v,Jt=0;for(let fi of b.state.lightProbeGridArray)fi.texture!==null&&(Nt.textures[Jt]=fi.texture,Nt.min[Jt]=fi.boundingBox.min,Nt.max[Jt]=fi.boundingBox.max,Nt.resolution[Jt]=fi.resolution,Nt.intensity[Jt]=fi.intensity,Jt++);for(let fi in Nt)Nt[fi].length=Jt;tn.probesSH.value=Nt.textures,tn.probesMin.value=Nt.min,tn.probesMax.value=Nt.max,tn.probesResolution.value=Nt.resolution,tn.probesIntensity.value=Nt.intensity}Cr.upload(z,Qu(je),tn,Ze)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Cr.upload(z,Qu(je),tn,Ze),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&_t.setValue(z,"center",se.center),_t.setValue(z,"modelViewMatrix",se.modelViewMatrix),_t.setValue(z,"normalMatrix",se.normalMatrix),_t.setValue(z,"modelMatrix",se.matrixWorld),ne.uniformsGroups!==void 0){let Nt=ne.uniformsGroups;for(let Jt=0,fi=Nt.length;Jt<fi;Jt++){let nd=Nt[Jt];ze.update(nd,dn),ze.bind(nd,dn)}}return dn}function pm(P,J){P.ambientLightColor.needsUpdate=J,P.sunLights.needsUpdate=J,P.sunLightShadows.needsUpdate=J,P.directionalLights.needsUpdate=J,P.directionalLightShadows.needsUpdate=J,P.pointLights.needsUpdate=J,P.pointLightShadows.needsUpdate=J,P.spotLights.needsUpdate=J,P.spotLightShadows.needsUpdate=J,P.rectAreaLights.needsUpdate=J,P.hemisphereLights.needsUpdate=J}function mm(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(P,J,oe){let ne=$e.get(P);ne.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),$e.get(P.texture).__webglTexture=J,$e.get(P.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:oe,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,J){let oe=$e.get(P);oe.__webglFramebuffer=J,oe.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(P,J=0,oe=0){O=P,X=J,K=oe;let ne=null,se=!1,Fe=!1;if(P){let Ue=$e.get(P);if(Ue.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(z.FRAMEBUFFER,Ue.__webglFramebuffer),H.copy(P.viewport),ie.copy(P.scissor),le=P.scissorTest,Ee.viewport(H),Ee.scissor(ie),Ee.setScissorTest(le),L=-1;return}else if(Ue.__webglFramebuffer===void 0)Ze.setupRenderTarget(P);else if(Ue.__hasExternalTextures)Ze.rebindTextures(P,$e.get(P.texture).__webglTexture,$e.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ot=P.depthTexture;if(Ue.__boundDepthTexture!==ot){if(ot!==null&&$e.has(ot)&&(P.width!==ot.image.width||P.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(P)}}let He=P.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Fe=!0);let et=$e.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(et[J])?ne=et[J][oe]:ne=et[J],se=!0):P.samples>0&&Ze.useMultisampledRTT(P)===!1?ne=$e.get(P).__webglMultisampledFramebuffer:Array.isArray(et)?ne=et[oe]:ne=et,H.copy(P.viewport),ie.copy(P.scissor),le=P.scissorTest}else H.copy($).multiplyScalar(j).round(),ie.copy(he).multiplyScalar(j).round(),le=me;if(oe!==0&&(ne=E),Ee.bindFramebuffer(z.FRAMEBUFFER,ne)&&Ee.drawBuffers(P,ne),Ee.viewport(H),Ee.scissor(ie),Ee.setScissorTest(le),se){let Ue=$e.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ue.__webglTexture,oe)}else if(Fe){let Ue=J;for(let He=0;He<P.textures.length;He++){let et=$e.get(P.textures[He]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+He,et.__webglTexture,oe,Ue)}}else if(P!==null&&oe!==0){let Ue=$e.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ue.__webglTexture,oe)}L=-1};function td(P){let J=$e.get(P);return(J.__readFormat!==P.format||J.__readType!==P.type)&&(J.__readFormat=P.format,J.__readType=P.type,J.__formatReadable=lt.textureFormatReadable(P.format),J.__typeReadable=lt.textureTypeReadable(P.type)),J}this.readRenderTargetPixels=function(P,J,oe,ne,se,Fe,Ke,Ue=0){if(!(P&&P.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=$e.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ke!==void 0&&(He=He[Ke]),Array.isArray(He)&&(He=He[0]),He){let et=Ee.getBoundFramebuffer(z.READ_FRAMEBUFFER);Ee.bindFramebuffer(z.READ_FRAMEBUFFER,He);try{let ot=P.textures[Ue],xt=ot.format,Ye=ot.type;P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ue);let mt=td(ot);if(mt.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=P.width-ne&&oe>=0&&oe<=P.height-se&&z.readPixels(J,oe,ne,se,Ce.convert(xt),Ce.convert(Ye),Fe)}finally{Ee.bindFramebuffer(z.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(P,J,oe,ne,se,Fe,Ke,Ue=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=$e.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ke!==void 0&&(He=He[Ke]),Array.isArray(He)&&(He=He[0]),He)if(J>=0&&J<=P.width-ne&&oe>=0&&oe<=P.height-se){let et=Ee.getBoundFramebuffer(z.READ_FRAMEBUFFER);Ee.bindFramebuffer(z.READ_FRAMEBUFFER,He);let ot=P.textures[Ue],xt=ot.format,Ye=ot.type;P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ue);let mt=td(ot);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,zt),z.bufferData(z.PIXEL_PACK_BUFFER,Fe.byteLength,z.STREAM_READ),z.readPixels(J,oe,ne,se,Ce.convert(xt),Ce.convert(Ye),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),Ee.bindFramebuffer(z.READ_FRAMEBUFFER,et);let Rt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Nf(z,Rt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,zt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Fe),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(zt),z.deleteSync(Rt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,J=null,oe=0){let ne=Math.pow(2,-oe),se=Math.floor(P.image.width*ne),Fe=Math.floor(P.image.height*ne),Ke=J!==null?J.x:0,Ue=J!==null?J.y:0;Ze.setTexture2D(P,0),Ee.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,oe,0,0,Ke,Ue,se,Fe),Ee.unbindTexture()},this.copyTextureToTexture=function(P,J,oe=null,ne=null,se=0,Fe=0){let Ke,Ue,He,et,ot,xt,Ye,mt,zt,Rt=P.isCompressedTexture?P.mipmaps[Fe]:P.image;if(oe!==null)Ke=oe.max.x-oe.min.x,Ue=oe.max.y-oe.min.y,He=oe.isBox3?oe.max.z-oe.min.z:1,et=oe.min.x,ot=oe.min.y,xt=oe.isBox3?oe.min.z:0;else{let _t=Math.pow(2,-se);Ke=Math.floor(P.width*_t),Ue=Math.floor(P.height*_t),P.isDataArrayTexture?He=Rt.depth:P.isData3DTexture?He=Math.floor(Rt.depth*_t):He=1,et=0,ot=0,xt=0}ne!==null?(Ye=ne.x,mt=ne.y,zt=ne.z):(Ye=0,mt=0,zt=0);let At=Ce.convert(J.format),un=Ce.convert(J.type),je;J.isData3DTexture?(Ze.setTexture3D(J,0),je=z.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Ze.setTexture2DArray(J,0),je=z.TEXTURE_2D_ARRAY):(Ze.setTexture2D(J,0),je=z.TEXTURE_2D),Ee.activeTexture(z.TEXTURE0),Ee.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,J.flipY),Ee.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Ee.pixelStorei(z.UNPACK_ALIGNMENT,J.unpackAlignment);let yn=Ee.getParameter(z.UNPACK_ROW_LENGTH),yt=Ee.getParameter(z.UNPACK_IMAGE_HEIGHT),_s=Ee.getParameter(z.UNPACK_SKIP_PIXELS),dn=Ee.getParameter(z.UNPACK_SKIP_ROWS),po=Ee.getParameter(z.UNPACK_SKIP_IMAGES);Ee.pixelStorei(z.UNPACK_ROW_LENGTH,Rt.width),Ee.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Rt.height),Ee.pixelStorei(z.UNPACK_SKIP_PIXELS,et),Ee.pixelStorei(z.UNPACK_SKIP_ROWS,ot),Ee.pixelStorei(z.UNPACK_SKIP_IMAGES,xt);let es=P.isDataArrayTexture||P.isData3DTexture,vs=J.isDataArrayTexture||J.isData3DTexture;if(P.isDepthTexture){let _t=$e.get(P),tn=$e.get(J),ei=$e.get(_t.__renderTarget),Nt=$e.get(tn.__renderTarget);Ee.bindFramebuffer(z.READ_FRAMEBUFFER,ei.__webglFramebuffer),Ee.bindFramebuffer(z.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Jt=0;Jt<He;Jt++)es&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,$e.get(P).__webglTexture,se,xt+Jt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,$e.get(J).__webglTexture,Fe,zt+Jt)),z.blitFramebuffer(et,ot,et+Ke,ot+Ue,Ye,mt,Ye+Ke,mt+Ue,z.DEPTH_BUFFER_BIT,z.NEAREST);Ee.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(se!==0||P.isRenderTargetTexture||$e.has(P)){let _t=$e.get(P),tn=$e.get(J);Ee.bindFramebuffer(z.READ_FRAMEBUFFER,F),Ee.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let ei=0;ei<He;ei++)es?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_t.__webglTexture,se,xt+ei):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_t.__webglTexture,se),vs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,tn.__webglTexture,Fe,zt+ei):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,tn.__webglTexture,Fe),se!==0?z.blitFramebuffer(et,ot,et+Ke,ot+Ue,Ye,mt,Ye+Ke,mt+Ue,z.COLOR_BUFFER_BIT,z.NEAREST):vs?z.copyTexSubImage3D(je,Fe,Ye,mt,zt+ei,et,ot,Ke,Ue):z.copyTexSubImage2D(je,Fe,Ye,mt,et,ot,Ke,Ue);Ee.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else vs?P.isDataTexture||P.isData3DTexture?z.texSubImage3D(je,Fe,Ye,mt,zt,Ke,Ue,He,At,un,Rt.data):J.isCompressedArrayTexture?z.compressedTexSubImage3D(je,Fe,Ye,mt,zt,Rt.width,Rt.height,He,At,Rt.data):z.texSubImage3D(je,Fe,Ye,mt,zt,Ke,Ue,He,At,un,Rt):P.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Fe,Ye,mt,Ke,Ue,At,un,Rt.data):P.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Fe,Ye,mt,Rt.width,Rt.height,At,Rt.data):z.texSubImage2D(z.TEXTURE_2D,Fe,Ye,mt,Ke,Ue,At,un,Rt);Ee.pixelStorei(z.UNPACK_ROW_LENGTH,yn),Ee.pixelStorei(z.UNPACK_IMAGE_HEIGHT,yt),Ee.pixelStorei(z.UNPACK_SKIP_PIXELS,_s),Ee.pixelStorei(z.UNPACK_SKIP_ROWS,dn),Ee.pixelStorei(z.UNPACK_SKIP_IMAGES,po),Fe===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&z.generateMipmap(je),Ee.unbindTexture()},this.initRenderTarget=function(P){$e.get(P).__webglFramebuffer===void 0&&Ze.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ze.setTextureCube(P,0):P.isData3DTexture?Ze.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ze.setTexture2DArray(P,0):Ze.setTexture2D(P,0),Ee.unbindTexture()},this.resetState=function(){X=0,K=0,O=null,Ee.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var xl=class extends Da{constructor(e){super(e),this.type=hn}parse(e){let a=function(S,A){switch(S){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(A||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(A||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(A||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(A||""))}},u=function(S,A,T){A=A||1024;let I=S.pos,E=-1,F=0,U="",X=String.fromCharCode.apply(null,new Uint16Array(S.subarray(I,I+128)));for(;0>(E=X.indexOf(`
`))&&F<A&&I<S.byteLength;)U+=X,F+=X.length,I+=128,X=String.fromCharCode.apply(null,new Uint16Array(S.subarray(I,I+128)));return-1<E?(T!==!1&&(S.pos+=F+E+1),U+X.slice(0,E)):!1},d=function(S){let A=/^#\?(\S+)/,T=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*FORMAT=(\S+)\s*$/,E=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,F={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},U,X;for((S.pos>=S.byteLength||!(U=u(S)))&&a(1,"no header found"),(X=U.match(A))||a(3,"bad initial token"),F.valid|=1,F.programtype=X[1],F.string+=U+`
`;U=u(S),U!==!1;){if(F.string+=U+`
`,U.charAt(0)==="#"){F.comments+=U+`
`;continue}if((X=U.match(T))&&(F.gamma=parseFloat(X[1])),(X=U.match(R))&&(F.exposure=parseFloat(X[1])),(X=U.match(I))&&(F.valid|=2,F.format=X[1]),(X=U.match(E))&&(F.valid|=4,F.height=parseInt(X[1],10),F.width=parseInt(X[2],10)),F.valid&2&&F.valid&4)break}return F.valid&2||a(3,"missing format specifier"),F.valid&4||a(3,"missing image size specifier"),F},f=function(S,A,T){let R=A;if(R<8||R>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);R!==(S[2]<<8|S[3])&&a(3,"wrong scanline width");let I=new Uint8Array(4*A*T);I.length||a(4,"unable to allocate buffer space");let E=0,F=0,U=4*R,X=new Uint8Array(4),K=new Uint8Array(U),O=T;for(;O>0&&F<S.byteLength;){F+4>S.byteLength&&a(1),X[0]=S[F++],X[1]=S[F++],X[2]=S[F++],X[3]=S[F++],(X[0]!=2||X[1]!=2||(X[2]<<8|X[3])!=R)&&a(3,"bad rgbe scanline format");let L=0,Y;for(;L<U&&F<S.byteLength;){Y=S[F++];let ie=Y>128;if(ie&&(Y-=128),(Y===0||L+Y>U)&&a(3,"bad scanline data"),ie){let le=S[F++];for(let G=0;G<Y;G++)K[L++]=le}else K.set(S.subarray(F,F+Y),L),L+=Y,F+=Y}let H=R;for(let ie=0;ie<H;ie++){let le=0;I[E]=K[ie+le],le+=R,I[E+1]=K[ie+le],le+=R,I[E+2]=K[ie+le],le+=R,I[E+3]=K[ie+le],E+=4}O--}return I},g=function(S,A,T,R){let I=S[A+3],E=Math.pow(2,I-128)/255;T[R+0]=S[A+0]*E,T[R+1]=S[A+1]*E,T[R+2]=S[A+2]*E,T[R+3]=1},M=function(S,A,T,R){let I=S[A+3],E=Math.pow(2,I-128)/255;T[R+0]=yi.toHalfFloat(Math.min(S[A+0]*E,65504)),T[R+1]=yi.toHalfFloat(Math.min(S[A+1]*E,65504)),T[R+2]=yi.toHalfFloat(Math.min(S[A+2]*E,65504)),T[R+3]=yi.toHalfFloat(1)},y=new Uint8Array(e);y.pos=0;let x=d(y),m=x.width,_=x.height,v=f(y.subarray(y.pos),m,_),w,b,p;switch(this.type){case nn:p=v.length/4;let S=new Float32Array(p*4);for(let T=0;T<p;T++)g(v,T*4,S,T*4);w=S,b=nn;break;case hn:p=v.length/4;let A=new Uint16Array(p*4);for(let T=0;T<p;T++)M(v,T*4,A,T*4);w=A,b=hn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:m,height:_,data:w,header:x.string,gamma:x.gamma,exposure:x.exposure,type:b,colorSpace:$t,minFilter:St,magFilter:St,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};var Ov=new Float64Array(1),aS=new Int32Array(Ov.buffer);function du(i,e){if(e===Gh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Rr||e===Ya){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Rr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Mp(i){let e=new Map,t=new Map,n=i.clone();return Sp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Sp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Sp(i.children[n],e.children[n],t)}var bl=class extends ai{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new _u(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new _l(t,pt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new _l(t,pt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Du(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Hi.extractUrlBase(e);a=Hi.resolveURL(l,this.path)}else a=Hi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Us(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Rp){try{a[pt.KHR_BINARY_GLTF]=new Nu(e)}catch(u){s&&s(u);return}r=JSON.parse(a[pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Gu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case pt.KHR_MATERIALS_UNLIT:a[u]=new xu;break;case pt.KHR_DRACO_MESH_COMPRESSION:a[u]=new Fu(r,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:a[u]=new Uu;break;case pt.KHR_MESH_QUANTIZATION:a[u]=new Ou;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Bv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Bt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},gu=class{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new qe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],$t);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Os(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Oa(h),l.distance=u;break;case"spot":l=new Ua(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ai(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},xu=class{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return Kn}extendParams(e,t,n){let s=[];e.color=new qe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],$t),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ct))}return Promise.all(s)}},bu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},_u=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ye(r,r)}return Promise.all(s)}},vu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},yu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Mu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Su=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new qe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],$t)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ct)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},wu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Tu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new qe().setRGB(r[0],r[1],r[2],$t),Promise.all(s)}},Au=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Eu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new qe().setRGB(r[0],r[1],r[2],$t),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ct)),Promise.all(s)}},Ru=class{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Cu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Pu=class{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Iu=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Lu=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},_l=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Du=class{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==$n.TRIANGLES&&l.mode!==$n.TRIANGLE_STRIP&&l.mode!==$n.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let M=new at,y=new k,x=new Xt,m=new k(1,1,1),_=new Dn(g.geometry,g.material,d);for(let w=0;w<d;w++)c.TRANSLATION&&y.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&x.fromBufferAttribute(c.ROTATION,w),c.SCALE&&m.fromBufferAttribute(c.SCALE,w),_.setMatrixAt(w,M.compose(y,x,m));let v=null;for(let w in c)if(w==="_COLOR_0"){let b=c[w];_.instanceColor=new An(b.array,b.itemSize,b.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(v===null){let p=_.geometry;v=new vt,v.name=p.name;for(let S in p.attributes)v.setAttribute(S,p.attributes[S]);for(let S in p.morphAttributes)v.morphAttributes[S]=p.morphAttributes[S];p.index!==null&&v.setIndex(p.index),v.morphTargetsRelative=p.morphTargetsRelative;for(let S of p.groups)v.addGroup(S.start,S.count,S.materialIndex);p.boundingBox!==null&&(v.boundingBox=p.boundingBox.clone()),p.boundingSphere!==null&&(v.boundingSphere=p.boundingSphere.clone()),v.drawRange.start=p.drawRange.start,v.drawRange.count=p.drawRange.count,v.userData=Object.assign({},p.userData),_.geometry=v}let b=c[w];v.setAttribute(w,new An(b.array,b.itemSize,b.normalized))}Vt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Rp="glTF",eo=12,wp={JSON:1313821514,BIN:5130562},Nu=class{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,eo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Rp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-eo,r=new DataView(e,eo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===wp.JSON){let l=new Uint8Array(e,eo+a,o);this.content=n.decode(l)}else if(c===wp.BIN){let l=eo+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Fu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=ku[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=ku[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Dr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let M=f.attributes[g],y=c[g];y!==void 0&&(M.normalized=y)}u(f)},o,l,$t,d)})})}},Uu=class{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Ou=class{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}},vl=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,M=g-l,y=-2*f+3*d,x=f-d,m=1-y,_=x-d+u;for(let v=0;v!==o;v++){let w=a[M+v+o],b=a[M+v+c]*h,p=a[g+v+o],S=a[g+v]*h;r[v]=m*w+_*b+y*p+x*S}return r}},kv=new Xt,Bu=class extends vl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return kv.fromArray(r).normalize().toArray(r),r}},$n={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Dr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Tp={9728:Pt,9729:St,9984:Ar,9985:wc,9986:Va,9987:gn},Ap={33071:mn,33648:or,10497:an},fu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ku={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},zv={CUBICSPLINE:void 0,LINEAR:Es,STEP:As},pu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Gv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Tt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mi})),i.DefaultMaterial}function Hs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ai(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Vv(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Hv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Wv(i){let e,t=i.extensions&&i.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+mu(t.attributes):e=i.indices+":"+mu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+mu(i.targets[n]);return e}function mu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function zu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function qv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Xv=new at,Gu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Bv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Na(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ba(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Us(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Hs(r,o,s),Ai(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Hi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=fu[s.type],o=Dr[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Ft(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=fu[s.type],l=Dr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,M,y;if(f&&f!==u){let x=Math.floor(d/f),m="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count,_=t.cache.get(m);_||(M=new l(o,x*f,s.count*f/h),_=new mr(M,f/h),t.cache.add(m,_)),y=new gr(_,c,d%f/h,g)}else o===null?M=new l(s.count*c):M=new l(o,d,s.count*c),y=new Ft(M,c,g);if(s.sparse!==void 0){let x=fu.SCALAR,m=Dr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,w=new m(a[1],_,s.sparse.count*x),b=new l(a[2],v,s.sparse.count*c);o!==null&&(y=new Ft(y.array.slice(),y.itemSize,y.normalized)),y.normalized=!1;for(let p=0,S=w.length;p<S;p++){let A=w[p];if(y.setX(A,b[p*c]),c>=2&&y.setY(A,b[p*c+1]),c>=3&&y.setZ(A,b[p*c+2]),c>=4&&y.setW(A,b[p*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}y.normalized=g}return y})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Tp[d.magFilter]||St,h.minFilter=Tp[d.minFilter]||gn,h.wrapS=Ap[d.wrapS]||an,h.wrapT=Ap[d.wrapT]||an,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Pt&&h.minFilter!==St,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,g){t.parse(d,f,g)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(d){return new Promise(function(f,g){let M=f;t.isImageBitmapLoader===!0&&(M=function(y){let x=new Gt(y);x.needsUpdate=!0,f(x)}),t.load(Hi.resolveURL(d,r.path),M,void 0,g)})})}let u=h.then(function(d){return l===!0&&o.revokeObjectURL(c),Ai(d,a),d.userData.mimeType=a.mimeType||qv(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[pt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new br,Ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ls,Ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Tt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[pt.KHR_MATERIALS_UNLIT]){let u=s[pt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new qe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],$t),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Ct)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=It);let h=r.alphaMode||pu.OPAQUE;if(h===pu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===pu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Kn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ye(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Kn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Kn){let u=r.emissiveFactor;o.emissive=new qe().setRGB(u[0],u[1],u[2],$t)}return r.emissiveTexture!==void 0&&a!==Kn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ct)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Ai(u,r),t.associations.set(u,{materials:e}),r.extensions&&Hs(s,u,r),u})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Ep(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=Wv(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Ep(new vt,l,t),l.mode===$n.TRIANGLE_STRIP?d=d.then(f=>du(f,Ya)):l.mode===$n.TRIANGLE_FAN&&(d=d.then(f=>du(f,Rr))),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Gv(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let M=h[f],y=a[f],x,m=l[f];if(y.mode===$n.TRIANGLES||y.mode===$n.TRIANGLE_STRIP||y.mode===$n.TRIANGLE_FAN||y.mode===void 0){let _=r.isSkinnedMesh===!0,v=M.hasAttribute("skinIndex")&&M.hasAttribute("skinWeight");_&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=_&&v?new ua(M,m):new Mt(M,m),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(y.mode===$n.LINES)x=new Is(M,m);else if(y.mode===$n.LINE_STRIP)x=new Ps(M,m);else if(y.mode===$n.LINE_LOOP)x=new fa(M,m);else if(y.mode===$n.POINTS)x=new pa(M,m);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);Object.keys(x.geometry.morphAttributes).length>0&&Hv(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),Ai(x,r),y.extensions&&Hs(s,x,y),t.assignFinalMaterial(x),u.push(x)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Hs(s,u[0],r),u[0];let d=new ri;r.extensions&&Hs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Zt(Zn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Vi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ai(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new at;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new da(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],M=f.target,y=M.node,x=s.parameters!==void 0?s.parameters[g.input]:g.input,m=s.parameters!==void 0?s.parameters[g.output]:g.output;M.node!==void 0&&(a.push(this.getDependency("node",y)),o.push(this.getDependency("accessor",x)),c.push(this.getDependency("accessor",m)),l.push(g),h.push(M))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],M=u[3],y=u[4],x=[];for(let _=0,v=d.length;_<v;_++){let w=d[_],b=f[_],p=g[_],S=M[_],A=y[_];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let T=n._createAnimationTracks(w,b,p,S,A);if(T)for(let R=0;R<T.length;R++)x.push(T[R])}let m=new La(r,void 0,x);return Ai(m,s),m})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Xv)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,g=u[0];h.pivot=new k().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new xr:l.length>1?h=new ri:l.length===1?h=l[0]:h=new Vt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Ai(h,r),r.extensions&&Hs(n,h,r),r.matrix!==void 0){let u=new at;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ri;n.name&&(r.name=s.createUniqueName(n.name)),Ai(r,n),n.extensions&&Hs(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let d=c[h];d.parent!==null?r.add(Mp(d)):r.add(d)}let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Ln||d instanceof Gt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}ps[r.path]===ps.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(ps[r.path]){case ps.weights:h=ki;break;case ps.rotation:h=zi;break;case ps.translation:case ps.scale:h=us;break;default:n.itemSize===1?h=ki:h=us;break}let u=s.interpolation!==void 0?zv[s.interpolation]:Es,d=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){let M=new h(c[f]+"."+ps[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),a.push(M)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=zu(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof zi?Bu:vl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Kv(i,e,t){let n=e.attributes,s=new Tn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new k(c[0],c[1],c[2]),new k(l[0],l[1],l[2])),o.normalized){let h=zu(Dr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new k,c=new k;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let M=zu(Dr[d.componentType]);c.multiplyScalar(M)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new In;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Ep(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=ku[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ft.workingColorSpace!==$t&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),Ai(i,e),Kv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Vv(i,e.targets,t):i})}var Cp=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(x){r=x.instance,r.exports.__wasm_call_ctors()});function o(x){for(var m=new Uint8Array(x.length),_=0;_<x.length;++_){var v=x.charCodeAt(_);m[_]=v>96?v-97:v>64?v-39:v+4}for(var w=0,_=0;_<x.length;++_)m[w++]=m[_]<60?n[m[_]]:(m[_]-60)*64+m[++_];return m.buffer.slice(0,w)}function c(x,m,_,v,w,b,p){var S=x.exports.sbrk,A=v+3&-4,T=S(A*w),R=S(b.length),I=new Uint8Array(x.exports.memory.buffer);I.set(b,R);var E=m(T,v,w,R,b.length);if(E==0&&p&&p(T,A,w),_.set(I.subarray(T,T+v*w)),S(T-S(0)),E!=0)throw new Error("Malformed buffer data: "+E)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(x){var m={object:new Worker(x),pending:0,requests:{}};return m.object.onmessage=function(_){var v=_.data;m.pending-=v.count,m.requests[v.id][v.action](v.value),delete m.requests[v.id]},m}function g(x){for(var m="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+y.name+";"+c.toString()+y.toString(),_=new Blob([m],{type:"text/javascript"}),v=URL.createObjectURL(_),w=u.length;w<x;++w)u[w]=f(v);for(var w=x;w<u.length;++w)u[w].object.postMessage({});u.length=x,URL.revokeObjectURL(v)}function M(x,m,_,v,w){for(var b=u[0],p=1;p<u.length;++p)u[p].pending<b.pending&&(b=u[p]);return new Promise(function(S,A){var T=new Uint8Array(_),R=++d;b.pending+=x,b.requests[R]={resolve:S,reject:A},b.object.postMessage({id:R,count:x,size:m,source:T,mode:v,filter:w},[T.buffer])})}function y(x){var m=x.data;self.ready.then(function(_){if(!m.id)return self.close();try{var v=new Uint8Array(m.count*m.size);c(_,_.exports[m.mode],v,m.count,m.size,m.source,_.exports[m.filter]),self.postMessage({id:m.id,count:m.count,action:"resolve",value:v},[v.buffer])}catch(w){self.postMessage({id:m.id,count:m.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(x){g(x)},decodeVertexBuffer:function(x,m,_,v,w){c(r,r.exports.meshopt_decodeVertexBuffer,x,m,_,v,r.exports[l[w]])},decodeIndexBuffer:function(x,m,_,v){c(r,r.exports.meshopt_decodeIndexBuffer,x,m,_,v)},decodeIndexSequence:function(x,m,_,v){c(r,r.exports.meshopt_decodeIndexSequence,x,m,_,v)},decodeGltfBuffer:function(x,m,_,v,w,b){c(r,r.exports[h[w]],x,m,_,v,r.exports[l[b]])},decodeGltfBufferAsync:function(x,m,_,v,w){return u.length>0?M(x,m,_,h[v],l[w]):a.then(function(){var b=new Uint8Array(x*m);return c(r,r.exports[h[v]],b,x,m,_,r.exports[l[w]]),b})}}})();var Lt=Math.PI,pS=Lt*2;function _n(i){let e=i*2654435761>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var no=i=>{let e=0;for(let t=0,n=i.length-1;t<i.length;n=t++)e+=i[n][0]*i[t][1]-i[t][0]*i[n][1];return e/2},io=(i,e,t)=>{let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++)t[s][1]>e!=t[r][1]>e&&i<(t[r][0]-t[s][0])*(e-t[s][1])/(t[r][1]-t[s][1])+t[s][0]&&(n=!n);return n},Xi=class{constructor(e){this.sizes=e,this.n=0,this.cap=4096,this.a={};for(let t in e)this.a[t]=new Float32Array(this.cap*e[t]);this.index=[]}need(e){if(!(this.n+e<=this.cap)){for(;this.n+e>this.cap;)this.cap*=2;for(let t in this.sizes){let n=new Float32Array(this.cap*this.sizes[t]);n.set(this.a[t]),this.a[t]=n}}}vert(e){this.need(1);for(let t in this.sizes){let n=this.sizes[t],s=this.n*n,r=e[t];for(let a=0;a<n;a++)this.a[t][s+a]=r[a]}return this.n++}tri(e,t,n){this.index.push(e,t,n)}geometry(){if(!this.index.length)return null;let e=new vt;for(let t in this.sizes)e.setAttribute(t,new Ft(this.a[t].slice(0,this.n*this.sizes[t]),this.sizes[t]));return e.setIndex(this.n>65535?new Ft(new Uint32Array(this.index),1):new Ft(new Uint16Array(this.index),1)),e.computeBoundingSphere(),e}},jv=new jn(1,1,1),Pe=(i,e,t,n,s,r,a,o)=>({geo:jv,x:i,y:e,z:t,sx:n,sy:s,sz:r,c:a,...o}),Nr=(i,e=24,t=0,n=0,s=0,r=16777215,a)=>({geo:new Ra(i.map(o=>new ye(...o)),e),x:t,y:n,z:s,c:r,...a}),ms=(i,e)=>new qe(i).multiplyScalar(e),to=new qe;function jt(i){let e=[],t=[],n=[],s=new at,r=new Xt,a=new wn,o=new k,c=new ct;for(let h of i){let u=h.geo.index?h.geo.toNonIndexed():h.geo,d=u.attributes.position,f=u.attributes.normal,g=h.s??1;s.compose(new k(h.x||0,h.y||0,h.z||0),r.setFromEuler(a.set(h.rx||0,h.ry||0,h.rz||0,"YXZ")),new k((h.sx??1)*g,(h.sy??1)*g,(h.sz??1)*g)),c.getNormalMatrix(s),h.c?.isColor?to.copy(h.c):to.set(h.c??16777215);for(let M=0;M<d.count;M++)o.fromBufferAttribute(d,M).applyMatrix4(s),e.push(o.x,o.y,o.z),o.fromBufferAttribute(f,M).applyMatrix3(c).normalize(),t.push(o.x,o.y,o.z),n.push(to.r,to.g,to.b)}let l=new vt;return l.setAttribute("position",new it(e,3)),l.setAttribute("normal",new it(t,3)),l.setAttribute("color",new it(n,3)),l}var bn={night:{value:0},time:{value:0},sat:{value:null},box:{value:new gt}};function Un(i,e,{uniforms:t={},vert:n="",vertex:s={},frag:r="",fragment:a={}}){return i.onBeforeCompile=o=>{Object.assign(o.uniforms,{night:bn.night,time:bn.time},t),o.vertexShader=`uniform float time;
`+n+`
`+o.vertexShader,o.fragmentShader=`uniform float night,time;
`+r+`
`+o.fragmentShader;for(let c in s)o.vertexShader=o.vertexShader.replace(`#include <${c}>`,s[c]);for(let c in a)o.fragmentShader=o.fragmentShader.replace(`#include <${c}>`,a[c])},i.customProgramCacheKey=()=>e,i}var hi=`float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
`;function Ki(i,{flood:e=0,decay:t=14,roughness:n=.75,metalness:s=0,map:r=null,bricks:a=null,paint:o=!1}={}){let c=new Tt({vertexColors:!0,roughness:n,metalness:s,map:r,side:It});return Un(c,"painted"+i+e,{uniforms:a?{bk:{value:a}}:{},vert:`varying vec3 vW;varying vec3 vN2;
`,vertex:{begin_vertex:`#include <begin_vertex>
 vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
 wq=instanceMatrix*wq;
#endif
 vW=(modelMatrix*wq).xyz;vN2=normal;`,...o?{color_vertex:`vColor=vec4(color,1.);
#ifdef USE_INSTANCING_COLOR
 if(all(greaterThan(color,vec3(.99)))&&all(lessThan(color,vec3(1.01))))vColor.rgb*=instanceColor.rgb;
#endif`}:{}},frag:`varying vec3 vW;varying vec3 vN2;
`+(a?`uniform sampler2D bk;
`:"")+hi,fragment:{color_fragment:`#include <color_fragment>
 diffuseColor.rgb=min(diffuseColor.rgb,vec3(1.));diffuseColor.rgb*=.86+.28*ns(vW.xz*1.7+vW.y*1.3);`+(a?"{vec3 an=abs(vN2);vec2 q=an.y>.6?vW.xz:an.x>an.z?vW.zy:vW.xy;vec3 b=texture2D(bk,q/2.1).rgb;float l=dot(b,vec3(.33))/.17;diffuseColor.rgb*=mix(1.,l,.75)*(.7+.5*ns(vW.xz*.23+vW.y*.31));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.7,.52),smoothstep(.55,.85,ns(vW.xz*.4+vW.y*.2))*.6);}":""),emissivemap_fragment:`#include <emissivemap_fragment>
 if(vColor.r>1.5){totalEmissiveRadiance+=vColor.rgb*(.05+night*.95);}
 else totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.63,.3)*night*${e.toFixed(2)}*(.1+exp(-max(vW.y,0.)/${t.toFixed(1)}))*(.55+.45*abs(vN2.y*.2+vN2.x));`}})}var Ht=(i,e,t,n=0,s=1,r=s,a=s)=>new at().compose(new k(i,e,t),new Xt().setFromAxisAngle(new k(0,1,0),n),new k(s,r,a)),Pp=[],yl=[],Vu=new k(1e9,0,0);function Vn(i,e,t,n,s,{shadow:r=0,receive:a=!0}={}){if(!n.length)return;let o=n.length,c=new Float32Array(o*16),l=new Float32Array(o*3),h=new qe,u=n.some(g=>g[1]!==void 0);n.forEach(([g,M],y)=>{g.toArray(c,y*16),h.set(M??16777215).toArray(l,y*3)});let f={meshes:s.map(([,g,M],y)=>{let x=new Dn(g,M||t,o);return x.name=e+y,x.frustumCulled=!1,x.count=0,x.castShadow=y<r,x.receiveShadow=a,u&&(x.instanceColor=new An(new Float32Array(o*3),3)),i.add(x),x}),limits:s.map(g=>g[0]),data:c,tint:l,n:o};return Pp.push(f),f}function Yv(i,e,t){let n=i.meshes.map(()=>0),s=i.limits.length-1;for(let r=0;r<i.n;r++){let a=r*16,o=Math.hypot(i.data[a+12]-e.x,(i.data[a+13]-e.y)*.8,i.data[a+14]-e.z),c=0;for(;c<=s&&o>i.limits[c]*t;)c++;if(c>s)continue;let l=i.meshes[c],h=n[c]++;l.instanceMatrix.array.set(i.data.subarray(a,a+16),h*16),l.instanceColor&&l.instanceColor.array.set(i.tint.subarray(r*3,r*3+3),h*3)}i.meshes.forEach((r,a)=>{r.count=n[a];for(let o of[r.instanceMatrix,r.instanceColor])o&&n[a]&&(o.clearUpdateRanges(),o.addUpdateRange(0,n[a]*o.itemSize),o.needsUpdate=!0)})}function Ip(i,e=1,t=!1){(t||i.distanceTo(Vu)>12)&&(Vu.copy(i),yl=Pp.slice());for(let n=t?yl.length:3;n-- >0&&yl.length;)Yv(yl.shift(),Vu,e)}var so={shutter:0,shopglass:1,open:2,balcony:3,louvre:4,house:5,teak:6,small:7,condo:8,condoAC:9,hotel:10,curtain:11,mall:12,plain:13,temple:14,school:15,parking:16,houseDoor:17},Xe=256;function Lp(i){let e=Object.keys(so).length,t=new Uint8Array(Xe*Xe*4*e),n=document.createElement("canvas");n.width=n.height=Xe;let s=n.getContext("2d",{willReadFrequently:!0}),r=document.createElement("canvas");r.width=r.height=Xe;let a=r.getContext("2d",{willReadFrequently:!0}),o=_n(99),c=(b,p,S,A,T="#dcdcdc")=>{s.fillStyle=T,s.fillRect(b,p,S,A),a.fillStyle="#fff",a.fillRect(b,p,S,A)},l=(b,p,S,A,T)=>{s.fillStyle=T,s.fillRect(b,p,S,A),a.fillStyle="#808080",a.fillRect(b,p,S,A)},h=(b,p,S,A,T="#2a3a44")=>{let R=s.createLinearGradient(0,p,0,p+A);R.addColorStop(0,T),R.addColorStop(1,"#141c22"),s.fillStyle=R,s.fillRect(b,p,S,A),a.fillStyle="#000",a.fillRect(b,p,S,A)},u=(b,p,S,A,T)=>{s.fillStyle=`rgba(0,0,0,${T})`,s.fillRect(b,p,S,A)},d=(b,p,S,A,T)=>{s.fillStyle=`rgba(255,255,255,${T})`,s.fillRect(b,p,S,A)},f=(b,p,S,A,T,R,I=.55)=>{b&&(s.save(),s.globalAlpha=I,s.globalCompositeOperation=R?"multiply":"source-over",s.drawImage(b,0,0,b.width,b.height,p,S,A,T),s.restore())},g=(b="#e2e0dc")=>{c(0,0,Xe,Xe,b),f(i.plaster,0,0,Xe,Xe,!0,.5);for(let p=0;p<16;p++)u(o()*Xe,0,1+o()*5,18+o()*70,.03+o()*.05);u(0,0,Xe,7,.22),d(0,7,Xe,3,.18)},M=(b,p,S,A,T,R=5)=>{l(b-R,p-R,S+2*R,A+2*R,T),u(b-R,p+A+R,S+2*R,5,.35)},y=(b,p,S,A,T=2,R="#e9e6df")=>{M(b,p,S,A,R),h(b,p,S,A);for(let I=1;I<T;I++)l(b+S*I/T-2,p,4,A,R);u(b,p,S,9,.5)},x=(b,p,S,A,T)=>{l(b,p,S,A,T);for(let R=p+4;R<p+A-3;R+=7)u(b+4,R,S-8,3,.4),d(b+4,R+3,S-8,1,.16);u(b+S-2,p,2,A,.4)},m=(b,p)=>{u(b+3,p+30,46,6,.35),l(b,p,46,30,"#d8d8d2"),s.strokeStyle="#8b8b86",s.lineWidth=2;for(let S=3;S<13;S+=3)s.beginPath(),s.arc(b+17,p+15,S,0,7),s.stroke();l(b+40,p+30,3,40,"#bdbab2")},_=(b,p,S,A=9)=>{u(0,b+p,Xe,10,.35),l(0,b,Xe,6,S),l(0,b+p-5,Xe,5,S);for(let T=2;T<Xe;T+=A)l(T,b,3,p,S)},v={shutter(){g("#d2cfc8"),l(14,58,228,198,"#8f969b");for(let b=60;b<256;b+=8)u(14,b,228,3,.28),d(14,b+4,228,1,.25);l(14,46,228,14,"#5d6266"),l(118,200,20,6,"#2a2c2e")},shopglass(){g(),l(0,30,Xe,34,"#b9483a"),d(0,30,Xe,4,.3),u(0,60,Xe,8,.45),l(8,68,240,188,"#c8c6c0"),h(14,74,108,178,"#5a5140"),h(134,74,108,178,"#5a5140");for(let b=0;b<26;b++){s.fillStyle=["#caa04e","#d76b4a","#7fb0a0","#efe2bd","#a84a5a"][o()*5|0];let p=18+o()*92+(o()<.5?120:0);s.fillRect(p,130+(o()*4|0)*30,6+o()*14,10+o()*14)}},open(){g(),h(10,44,236,212,"#6b4a2a");for(let b=0;b<9;b++)s.fillStyle=`rgba(255,${170+o()*60},${90+o()*60},.5)`,s.beginPath(),s.arc(24+o()*208,78+o()*20,5,0,7),s.fill();for(let b=0;b<7;b++)s.fillStyle=["#3d2a1c","#7b4a28","#a3472f"][o()*3|0],s.fillRect(16+b*33,190+o()*20,24,50);l(0,34,Xe,14,"#7a5a3a"),u(0,48,Xe,10,.5),l(4,44,8,212,"#cbbfae"),l(244,44,8,212,"#cbbfae")},balcony(){g(),u(8,30,240,190,.28),y(34,48,84,172,2,"#7b4f33"),y(142,48,80,172,2,"#7b4f33"),_(158,74,"#efece4"),l(0,230,Xe,26,"#cfcac0"),u(0,230,Xe,5,.3)},louvre(){g();for(let b of[22,98,174])M(b,64,60,122,"#f0ede6",5),x(b,64,29,122,"#5f7d72"),x(b+31,64,29,122,"#5f7d72");l(12,194,232,10,"#e8e4da"),u(12,204,232,8,.3)},house(){g(),y(54,62,148,108,3),l(40,46,176,9,"#8a5238"),u(40,55,176,10,.35),m(6,184)},houseDoor(){g(),y(20,70,90,92,2),l(142,54,88,202,"#6d4226"),u(184,54,4,202,.5);for(let b=66;b<250;b+=46)u(150,b,30,36,.22),u(192,b,30,36,.22);l(130,40,112,10,"#8a5238")},teak(){l(0,0,Xe,Xe,"#5b3a24"),f(i.planks,0,0,Xe,Xe,!1,.85),a.fillStyle="#808080",a.fillRect(0,0,Xe,Xe),u(0,0,Xe,Xe,.22);for(let b=0;b<Xe;b+=21)u(0,b,Xe,2,.4);for(let b of[40,142])M(b,68,74,112,"#4a2c1a",6),x(b,68,36,112,"#7a4e30"),x(b+38,68,36,112,"#7a4e30");l(0,0,Xe,10,"#3d2617")},small(){g(),y(96,74,62,62,2)},condo(){g("#e9e7e2"),u(6,16,244,206,.35),h(16,34,224,190,"#46606e");for(let b of[16,88,162,236])l(b,34,5,190,"#cfd3d3");h(4,168,248,56,"#7fa0a8"),l(4,164,248,5,"#d8dcdc"),c(0,224,Xe,32,"#f0eee9"),u(0,224,Xe,3,.35)},condoAC(){g("#e9e7e2"),y(20,60,126,150,2,"#bcc3c4"),u(164,40,84,190,.4),m(182,64),m(182,128);for(let b=46;b<226;b+=12)l(164,b,84,3,"#c9c9c4");c(0,232,Xe,24,"#f0eee9")},hotel(){g("#efe9dd"),y(26,54,88,134,2,"#6b4a34"),y(142,54,88,134,2,"#6b4a34"),l(16,192,108,10,"#e4d8c0"),l(132,192,108,10,"#e4d8c0"),c(0,238,Xe,18,"#d8cdb8")},curtain(){l(0,0,Xe,Xe,"#8fa3ac");for(let b=0;b<4;b++)for(let p=0;p<2;p++)h(b*64+3,p*128+4,58,p?86:120,p?"#33505e":"#4d7585");l(0,218,Xe,38,"#6f838c")},mall(){l(0,0,Xe,Xe,"#d9d6cf");for(let b=0;b<4;b++)u(b*64,0,3,Xe,.35),d(b*64+3,0,2,Xe,.4);u(0,126,Xe,3,.35),u(0,250,Xe,6,.4)},plain(){g()},temple(){g("#f7f3ea"),l(78,44,100,164,"#a8762a"),l(88,54,80,150,"#7a1f1c"),s.strokeStyle="#e3b341",s.lineWidth=4,s.strokeRect(92,58,72,142),u(126,58,4,142,.5);for(let b=74;b<196;b+=24)s.fillStyle="#e8bd4c",s.beginPath(),s.arc(109,b,6,0,7),s.arc(147,b,6,0,7),s.fill();s.fillStyle="#c8942f",s.beginPath(),s.moveTo(70,46),s.lineTo(128,4),s.lineTo(186,46),s.fill(),l(0,238,Xe,18,"#b98a35")},school(){g("#efe6cf"),y(8,70,240,96,6,"#e8e4da"),l(0,58,Xe,8,"#c9bfa6"),c(0,178,Xe,78,"#e3d6b4")},parking(){l(0,0,Xe,Xe,"#a9a69f"),u(0,40,Xe,130,.78),l(0,168,Xe,60,"#b9b6ae"),l(0,0,18,Xe,"#9d9a93")}};for(let[b,p]of Object.entries(so)){s.setTransform(1,0,0,1,0,0),v[b]();let S=s.getImageData(0,0,Xe,Xe).data,A=a.getImageData(0,0,Xe,Xe).data;for(let T=0;T<Xe;T++)for(let R=0;R<Xe;R++){let I=(T*Xe+R)*4,E=(p*Xe*Xe+(Xe-1-T)*Xe+R)*4;t[E]=S[I],t[E+1]=S[I+1],t[E+2]=S[I+2],t[E+3]=A[I]}}let w=new as(t,Xe,Xe,e);return Object.assign(w,{format:Rn,colorSpace:Ct,wrapS:an,wrapT:an,minFilter:gn,magFilter:St,generateMipmaps:!0,anisotropy:8,needsUpdate:!0}),w}function Dp(i,e=512){let t=new Uint8Array(e*e*4*i.length),n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d",{willReadFrequently:!0});i.forEach((a,o)=>{s.drawImage(a,0,0,e,e),t.set(s.getImageData(0,0,e,e).data,o*e*e*4)});let r=new as(t,e,e,i.length);return Object.assign(r,{format:Rn,colorSpace:Ct,wrapS:an,wrapT:an,minFilter:gn,magFilter:St,generateMipmaps:!0,anisotropy:8,needsUpdate:!0}),r}function Np(i){let e=new Tt({vertexColors:!0,roughness:.9,side:It});return Un(e,"wall",{uniforms:{fac:{value:i}},vert:`attribute vec4 cell;varying vec4 vCell;
`,vertex:{begin_vertex:`#include <begin_vertex>
 vCell=cell;`},frag:`precision highp sampler2DArray;uniform sampler2DArray fac;varying vec4 vCell;vec4 fx;float lit;
`+hi,fragment:{color_fragment:`float seed=vCell.w,lay=floor(vCell.z+.5),grd=floor(lay/32.);lay-=grd*32.;
 vec2 cl=floor(vCell.xy);float up=step(1.,cl.y);
 float layer=mix(grd,lay,up);
 fx=textureGrad(fac,vec3(vCell.xy,layer),dFdx(vCell.xy),dFdy(vCell.xy));
 float g=1.-smoothstep(.1,.45,fx.a),p=smoothstep(.55,.95,fx.a);
 diffuseColor.rgb=mix(fx.rgb,fx.rgb*vColor.rgb*1.12,p);
 float h=hs(cl+seed*17.3);float shop=(1.-up)*step(.45,hs(vec2(seed,3.)));
 lit=g*max(step(1.-.34*night,h),shop)*night;fx.a=g;`,roughnessmap_fragment:`#include <roughnessmap_fragment>
 roughnessFactor=mix(.92,.12,fx.a);`,metalnessmap_fragment:`#include <metalnessmap_fragment>
 metalnessFactor=fx.a*.35;`,emissivemap_fragment:`#include <emissivemap_fragment>
 {float t=hs(floor(vCell.xy)*3.1+seed);vec3 w=mix(vec3(1.,.62,.28),mix(vec3(1.,.86,.62),vec3(.72,.88,1.),step(.86,t)),step(.45,t));
 totalEmissiveRadiance+=w*lit*(.55+.9*fract(t*7.))*(.35+fx.g*2.2);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.6,.3)*night*.3*exp(-vCell.y*.75);}`}})}function Fp(i){let e=new Tt({vertexColors:!0,roughness:.85,side:It});return Un(e,"roof",{uniforms:{rf:{value:i}},vert:`attribute vec3 cell;varying vec3 vCell;varying vec3 vW;
`,vertex:{begin_vertex:`#include <begin_vertex>
 vCell=cell;vW=position;`},frag:`precision highp sampler2DArray;uniform sampler2DArray rf;varying vec3 vCell;varying vec3 vW;
`+hi,fragment:{color_fragment:`float l=floor(vCell.z+.5);vec3 t=textureGrad(rf,vec3(vCell.xy,l),dFdx(vCell.xy),dFdy(vCell.xy)).rgb;
 float lum=dot(t,vec3(.3,.59,.11));float mean=l<.5?.027:l<1.5?.193:l<2.5?.36:.49;
 float grime=ns(vW.xz*.35)*.6+ns(vW.xz*1.9)*.4;
 diffuseColor.rgb=vColor.rgb*clamp(lum/mean,.4,1.65)*(.72+.42*grime);`,roughnessmap_fragment:`#include <roughnessmap_fragment>
 roughnessFactor=l>1.5&&l<2.5?.5:.88;`}})}var Ml=i=>i.reduce((e,t,n)=>{let s=i[(n+1)%i.length];return e+t[0]*s[1]-s[0]*t[1]},0);function Up(i,e){let t=[],n=new Set,s=[],r=[],a=0,o=(m,_,v)=>s.push([m,_,v])-1,c=m=>{let{n:_}=m.eL,{n:v}=m.eR,w=_[0]*v[1]-_[1]*v[0],b=_[0]*v[0]+_[1]*v[1];return m.flat=!1,Math.abs(w)<1e-4?(b<0&&(m.flat=!0),m.v=b>0?[_[0],_[1]]:[0,0]):m.v=[(v[1]-_[1])/w,(_[0]-v[0])/w],m.reflex=w<-1e-4,m};for(let[m,_]of i.entries()){let v=_.map(([S,A])=>[S+.002*Math.sin(++a*7.13),A+.002*Math.cos(a*3.77)]);Ml(v)>0!=(m===0)&&v.reverse();let b=v.map((S,A)=>{let T=v[(A+1)%v.length],R=Math.hypot(T[0]-S[0],T[1]-S[1])||1e-6,I=[(T[0]-S[0])/R,(T[1]-S[1])/R],E=[-I[1],I[0]],F={a:S,b:T,d:I,n:E,c:E[0]*S[0]+E[1]*S[1],arcs:[]};return t.push(F),F}),p=v.map((S,A)=>c({p:S,t:0,node:o(S[0],S[1],0),eL:b.at(A-1),eR:b[A]}));p.forEach((S,A)=>{S.prev=p.at(A-1),S.next=p[(A+1)%p.length],S.eR.na=S.node,S.eL.nb=S.node,n.add(S)})}let l=(m,_)=>[m.p[0]+(_-m.t)*m.v[0],m.p[1]+(_-m.t)*m.v[1]],h=(m,_)=>{if(m.node!==_){let v=[m.node,_];r.push(v),m.eL.arcs.push(v),m.eR.arcs.push(v)}n.delete(m)},u=(m,_,v,w,b)=>{let[p,S,A]=s[m],T=c({p:[p,S],t:A,node:m,eL:_,eR:v,prev:w,next:b});return w.next=T,b.prev=T,n.add(T),T},d=m=>{for(let _=0;_<200&&n.has(m);_++){if(m.next===m)return void n.delete(m);if(m.next===m.prev){let R=m.next;m.node!==R.node&&h(m,R.node),n.delete(m),n.delete(R);return}if(!m.flat)return;let v=m.t,w=l(m.prev,v),b=l(m.next,v),p=Math.hypot(w[0]-m.p[0],w[1]-m.p[1]),S=Math.hypot(b[0]-m.p[0],b[1]-m.p[1]),A=p<S?m.prev:m.next,T=o(...p<S?w:b,v);h(m,T),h(A,T),m=p<S?u(T,A.eL,m.eR,A.prev,m.next):u(T,m.eL,A.eR,m.prev,A.next)}},f=0;for(let m=0;n.size;m++){if(m>40+4*t.length)return null;let _=e,v=null;for(let p of n){let S=p.next,A=p.eR.d,T=l(p,f),R=l(S,f),I=(R[0]-T[0])*A[0]+(R[1]-T[1])*A[1],E=(p.v[0]-S.v[0])*A[0]+(p.v[1]-S.v[1])*A[1],F=I<1e-7?f:E>1e-9?f+I/E:1/0;if(F<_&&(_=F,v={v:p,o:S}),!!p.reflex)for(let U of n){let X=U.eR;if(U===p||U.next===p||X===p.eL||X===p.eR)continue;let K=X.n[0]*p.v[0]+X.n[1]*p.v[1]-1;if(K>-1e-9)continue;let O=X.n[0]*T[0]+X.n[1]*T[1]-X.c-f;if(O<-1e-5)continue;let L=f-O/K;if(L>=_||L<f-1e-7)continue;let Y=l(p,L),H=l(U,L),ie=l(U.next,L),le=G=>G[0]*X.d[0]+G[1]*X.d[1];le(Y)<le(H)-1e-6||le(Y)>le(ie)+1e-6||(_=L,v={v:p,w:U})}}if(!v)break;f=Math.max(f,_);let w=l(v.v,f),b=o(w[0],w[1],f);if(v.o){let{v:p,o:S}=v;if(p.prev===S&&p.next===S){h(p,b),h(S,b);continue}h(p,b),h(S,b),d(u(b,p.eL,S.eR,p.prev,S.next))}else{let{v:p,w:S}=v,A=S.eR,T=S.next,{prev:R,next:I}=p;h(p,b);let E=u(b,p.eL,A,R,T),F=u(b,A,p.eR,S,I);d(E),n.has(F)&&d(F)}}let g=[];for(;n.size;){let m=[],_=n.values().next().value,v=_;do{let w=l(v,e);v.top=o(w[0],w[1],e),m.push(v),v=v.next}while(v!==_&&m.length<2e3);for(let w of m)w.eR.arcs.push([w.top,w.next.top]);g.push(m.map(w=>s[w.top]));for(let w of m)h(w,w.top)}let M=0,y=[];for(let m of t){let _=new Map;for(let[S,A]of m.arcs)_.has(S)||_.set(S,[]),_.has(A)||_.set(A,[]),_.get(S).push(A),_.get(A).push(S);let v=[m.na,m.nb],w=m.na,b=m.nb;for(let S=0;b!==m.na;S++){let A=_.get(b);if(!A||S>m.arcs.length+2)return null;let T=A.findIndex(I=>I!==w||A.length===1),R=A[Math.max(0,T)];w=b,b=R,b!==m.na&&v.push(b)}let p=v.map(S=>s[S]);p.length<3||(M+=Ml(p),y.push({a:m.a,b:m.b,n:m.n,d:m.d,poly:p}))}M+=g.reduce((m,_)=>m+Ml(_),0);let x=i.reduce((m,_,v)=>m+(v?-1:1)*Math.abs(Ml(_)),0);return!(Math.abs(M-x)<.02*x+.2)||s.some(m=>!m.every(Number.isFinite))?null:{faces:y,tops:g,nodes:s}}var Op=400,Hu=4,Wu=3.3,Bp=i=>{let e=new qe(i);return[e.r,e.g,e.b]},Dt=i=>{let e=[];for(let t=0;t<i.length;t+=2)e.push([i[t]/10,i[t+1]/10]);return e};function Jv(i){if(!i)return null;let e=i.attributes.normal,t=i.attributes.color,n=e.count,s=new Int8Array(n*4),r=new Uint8Array(n*4);for(let a=0;a<n;a++){s[a*4]=e.array[a*3]*127,s[a*4+1]=e.array[a*3+1]*127,s[a*4+2]=e.array[a*3+2]*127;for(let o=0;o<3;o++)r[a*4+o]=Math.min(255,t.array[a*3+o]*255+.5);r[a*4+3]=255}return i.setAttribute("normal",new Ft(s,4,!0)),i.setAttribute("color",new Ft(r,4,!0)),i}var Sl=class{constructor(){this.m=new Map}at(e,t){let n=Math.floor(e/Op)+":"+Math.floor(t/Op);return this.m.has(n)||this.m.set(n,{wall:new Xi({position:3,normal:3,color:3,cell:4}),roof:new Xi({position:3,normal:3,color:3,cell:3})}),this.m.get(n)}flush(e,t,n){for(let s of this.m.values())for(let[r,a]of[["wall",t],["roof",n]]){let o=Jv(s[r].geometry());if(s[r]=null,!o)continue;let c=new Mt(o,a);c.castShadow=c.receiveShadow=!0,c.matrixAutoUpdate=!1,e.add(c)}this.m.clear()}};function Fr(i,e,t,n,s=2.4,r=e[0],a=null){let o=0,c=0,l=0;for(let _=0;_<e.length;_++){let v=e[_],w=e[(_+1)%e.length];o+=(v[1]-w[1])*(v[2]+w[2]),c+=(v[2]-w[2])*(v[0]+w[0]),l+=(v[0]-w[0])*(v[1]+w[1])}let h=Math.hypot(o,c,l);if(h<1e-5)return;let u=[o/h,c/h,l/h],d=e;u[1]<0&&(u=u.map(_=>-_),d=e.slice().reverse());let f=1,g=0;if(a)[f,g]=a;else{let _=Math.hypot(u[0],u[2]);_>.02&&(f=-u[2]/_,g=u[0]/_)}let M=u[1]*g,y=u[2]*f-u[0]*g,x=-u[1]*f,m=d.map(_=>{let v=_[0]-r[0],w=_[1]-r[1],b=_[2]-r[2];return i.vert({position:_,normal:u,color:t,cell:[(v*f+b*g)/s,Math.abs(v*M+w*y+b*x)/s,n]})});if(d.length<5)for(let _=2;_<m.length;_++)i.tri(m[0],m[_-1],m[_]);else{let _=d.map(v=>new ye(v[0]*f+v[2]*g,v[0]*M+v[1]*y+v[2]*x));for(let[v,w,b]of Pn.triangulateShape(_,[]))i.tri(m[v],m[w],m[b])}}function Zv(i,e,t,n,s){let r=e.map(([a,o])=>i.vert({position:[a,t,o],normal:[0,1,0],color:n,cell:[a/4,o/4,s]}));for(let[a,o,c]of Pn.triangulateShape(e.map(l=>new ye(...l)),[]))i.tri(r[a],r[c],r[o])}var $v=(i,e)=>i.map((t,n)=>{let s=i.at(n-1),r=i[(n+1)%i.length],a=Math.hypot(t[0]-s[0],t[1]-s[1]),o=Math.hypot(r[0]-t[0],r[1]-t[1]),c=[(t[1]-s[1])/a,-(t[0]-s[0])/a],l=[(r[1]-t[1])/o,-(r[0]-t[0])/o],h=e/Math.max(.45,1+c[0]*l[0]+c[1]*l[1]);return[t[0]+(c[0]+l[0])*h,t[1]+(c[1]+l[1])*h]});async function kp(i,e,t,n,s,r){let a={tank:[],box:[]},o=performance.now(),c=0,l=o;for(let d=0;d<e.length;d++){let[f,g,M,y,x,m]=e[d],_=Dt(m),v=_n(d+1),w=M>3,b=M&3,p=f/10,[S,A]=_[0],T=r.at(S,A),R=no(_),I=Bp(x),E=Bp(y),F=null,U=p,X=0;if(w){let G=b===2?.2+v()*.12:.42+v()*.24,Z=Math.min(.75,.25+Math.sqrt(R)*.04),ae=$v(_,Z);if(_.length===4&&R>12&&v()<(b===2?.85:.5)){let j=Math.hypot(_[1][0]-_[0][0],_[1][1]-_[0][1]),ee=Math.hypot(_[2][0]-_[1][0],_[2][1]-_[1][1]),be=j>=ee?0:1,$=ke=>ae[(ke+be)%4],he=ke=>_[(ke+be)%4],me=(ke,Re)=>[(ke[0]+Re[0])/2,(ke[1]+Re[1])/2];X=Math.min(j,ee)/2*G,U=Math.max(2.5,p-X*.6);let W=Z*G,Q=U+X,re=me($(1),$(2)),Se=me($(3),$(0)),xe=me(he(1),he(2)),Te=me(he(3),he(0)),ve=(ke,Re)=>[ke[0],Re,ke[1]];F=[[ve($(0),U-W),ve($(1),U-W),ve(re,Q),ve(Se,Q)],[ve($(2),U-W),ve($(3),U-W),ve(Se,Q),ve(re,Q)]];for(let[ke,Re,Oe]of[[he(1),he(2),xe],[he(3),he(0),Te]]){let z=Math.hypot(Re[0]-ke[0],Re[1]-ke[1]),tt=[(Re[1]-ke[1])/z,0,-(Re[0]-ke[0])/z],Ve=[[ke,U,0],[Re,U,z/Hu],[Oe,Q-.02,z/Hu/2]].map(([lt,Ee,ht])=>T.wall.vert({position:[lt[0],Ee,lt[1]],normal:tt,color:I,cell:[ht,1+(Ee-U)/Wu,so.plain*33,1]}));T.wall.tri(Ve[0],Ve[2],Ve[1])}}else{let j=2*R/_.reduce((be,$,he)=>be+Math.hypot($[0]-_[(he+1)%_.length][0],$[1]-_[(he+1)%_.length][1]),0),ee=_.length<26?Up([ae]):null;if(ee&&ee.faces?.length){X=Math.max(j*.5,...ee.faces.flatMap($=>$.poly.map(he=>he[2])))*G,U=Math.max(2.5,p-X*.55);let be=U-Z*G;F=ee.faces.map($=>$.poly.map(([he,me,W])=>[he,be+W*G,me]))}else c++}}let K=Math.max(1,Math.round(U/Wu)),O=F?U:U+(R>60?.55:.15),L=d%997+1,Y=g&31,H=g>>5,ie=Y+H*32,le=so.plain*33;for(let G=0;G<_.length;G++){let Z=_[G],ae=_[(G+1)%_.length],B=Math.hypot(ae[0]-Z[0],ae[1]-Z[1]);if(B<.05)continue;let j=[(ae[1]-Z[1])/B,0,-(ae[0]-Z[0])/B],ee=Math.max(1,Math.round(B/Hu)),be=B<2?le:ie,$=K+(O-U)/Wu,he=[[Z,0,0,0],[ae,0,ee,0],[ae,U,ee,K],[Z,U,0,K]].map(([me,W,Q,re])=>T.wall.vert({position:[me[0],W,me[1]],normal:j,color:I,cell:[Q,Math.min(re,K-.002),be,L+G]}));if(T.wall.tri(he[0],he[2],he[1]),T.wall.tri(he[0],he[3],he[2]),!F){let me=[[Z,U,0],[ae,U,ee],[ae,O,ee],[Z,O,0]].map(([W,Q,re])=>T.wall.vert({position:[W[0],Q,W[1]],normal:j,color:I.map(Se=>Se*.96),cell:[re,Q===U?1.85:1.98,le,L]}));T.wall.tri(me[0],me[2],me[1]),T.wall.tri(me[0],me[3],me[2])}}if(F)for(let G of F)Fr(T.roof,G,E,b);else if(Zv(T.roof,_,U,E,b),R>50){let G=_.reduce((ee,be)=>[ee[0]+be[0]/_.length,ee[1]+be[1]/_.length],[0,0]),Z=_[v()*_.length|0],ae=G[0]*.6+Z[0]*.4,B=G[1]*.6+Z[1]*.4,j=Math.atan2(_[1][0]-_[0][0],_[1][1]-_[0][1]);if(v()<.55){let ee=1+(v()*3|0);for(let be=0;be<ee;be++)io(ae+be*1.5,B,_)&&a.tank.push([Ht(ae+be*1.5,U,B,j,1)])}R>130&&p>9&&a.box.push([Ht(G[0],U,G[1],j,3+v()*2,2.6,3+v()*3),new qe(x).getHex()])}performance.now()-l>30&&(s(d/e.length),await new Promise(G=>setTimeout(G)),l=performance.now())}console.log("\u0434\u043E\u043C\u0430",Math.round(performance.now()-o),"\u043C\u0441; \u043A\u0440\u044B\u0448\u0430 \u043D\u0435 \u0441\u043E\u0448\u043B\u0430\u0441\u044C:",c);let h=new Tt({vertexColors:!0,metalness:.75,roughness:.35}),u=jt([{geo:new Ot(.55,.55,1.5,12),y:1.45,c:13159632},{geo:new on(.56,.25,12),y:2.32,c:12106944},Pe(0,.35,0,.9,.7,.9,7041144)]);Vn(i,"tank",h,a.tank,[[420,u]],{shadow:1}),Vn(i,"hut",new Tt({roughness:.95}),a.box,[[2200,new jn(1,1,1).translate(0,.5,0)]],{shadow:1})}var Qv="vec3 sat(vec2 p){return texture2D(gsat,(p-gbox.xy)/(gbox.zw-gbox.xy)).rgb;}";function zp(i,e,t){let[n,s,r,a]=e.box,o=r-n,c=a-s,l=4096,h=document.createElement("canvas");h.width=h.height=l;let u=h.getContext("2d");u.fillStyle="#000",u.fillRect(0,0,l,l),u.setTransform(l/o,0,0,l/c,-n*l/o,-s*l/c),u.globalCompositeOperation="lighter";let d=(...x)=>{u.beginPath();for(let m of x)m.forEach((_,v)=>v?u.lineTo(..._):u.moveTo(..._)),u.closePath()};u.fillStyle="#00f";for(let x of e.yards)d(Dt(x)),u.fill();u.fillStyle="#0f0";for(let[,x]of e.greens)d(Dt(x)),u.fill();u.strokeStyle="#0f0",u.lineWidth=11;for(let x of e.water)x[0]===2&&(d(Dt(x[1])),u.stroke());u.globalCompositeOperation="source-over",u.fillStyle="#f00";for(let x of e.water)d(...x.slice(1).map(Dt)),u.fill("evenodd");let f=new Ls(h);Object.assign(f,{flipY:!1,colorSpace:ci,anisotropy:8,generateMipmaps:!0,minFilter:gn});let g=Un(new Tt({roughness:.96}),"ground",{uniforms:{gsat:{value:t.sat},gmask:{value:f},ggrass:{value:t.grass},gdirt:{value:t.ground},gpave:{value:t.paving},gbox:{value:new gt(n,s,r,a)}},vert:"varying vec3 vW;",vertex:{begin_vertex:`#include <begin_vertex>
 vW=position;`},frag:`uniform sampler2D gsat,gmask,ggrass,gdirt,gpave;uniform vec4 gbox;varying vec3 vW;
`+hi+Qv,fragment:{color_fragment:`vec2 p=vW.xz,uv=(p-gbox.xy)/(gbox.zw-gbox.xy);vec3 k=texture2D(gmask,uv).rgb;if(k.r>.5)discard;
 vec3 s=sat(p+vec2(ns(p*.05),ns(p*.05+7.))*14.-7.);float green=smoothstep(-.012,.05,s.g-.5*(s.r+s.b)*1.0);green=max(green*.95,k.g);green*=.75+.25*smoothstep(.2,.6,ns(p*.11));
 vec3 gr=texture2D(ggrass,p/3.1).rgb*.6+texture2D(ggrass,p/17.).rgb*.4,di=texture2D(gdirt,p/4.3).rgb,pv=texture2D(gpave,p/3.).rgb;
 vec3 far=s*1.35+.015;float d=smoothstep(120.,900.,distance(cameraPosition,vW));
 vec3 g=gr*mix(vec3(.62,.72,.4),vec3(.9,.86,.5),ns(p*.02))*1.1,e=mix(di*.95,pv*vec3(.82,.79,.74),smoothstep(.35,.7,ns(p*.04+3.)));
 e=mix(e,pv*vec3(1.05,.98,.88),k.b*.85);vec3 near=mix(e,g,green);near*=.72+.5*ns(p*.35)*.5+.14;
 diffuseColor.rgb=mix(near,mix(near,far,.55),d);`}}),M=new Yn(o,c,24,24).rotateX(-Math.PI/2).translate((n+r)/2,0,(s+a)/2),y=new Mt(M,g);return y.receiveShadow=!0,y.renderOrder=-9,i.add(y),f}function Gp(i,e,t){let n=new Xi({position:3,normal:3}),s=new Xi({position:3,normal:3,uv:2}),r=new Xi({position:3,normal:3,uv:2});for(let c of e.water){let l=c.slice(1).map(Dt),h=c[0]===1?-.15:-1.25,u=l.flat(),d=Pn.triangulateShape(l[0].map(g=>new ye(...g)),l.slice(1).map(g=>g.map(M=>new ye(...M)))),f=u.map(([g,M])=>n.vert({position:[g,h,M],normal:[0,1,0]}));for(let[g,M,y]of d)n.tri(f[g],f[y],f[M]);l.forEach((g,M)=>{let y=no(g)>0?1:-1,x=M?-y:y,m=0;for(let _=0;_<g.length;_++){let v=g[_],w=g[(_+1)%g.length],b=Math.hypot(w[0]-v[0],w[1]-v[1])||.001,p=[(w[1]-v[1])/b*x,0,-(w[0]-v[0])/b*x],S=[[v,.02,m],[w,.02,m+b],[w,h-.7,m+b],[v,h-.7,m]].map(([E,F,U])=>s.vert({position:[E[0],F,E[1]],normal:[-p[0],0,-p[2]],uv:[U/2.2,F/2.2]}));if(s.tri(S[0],S[1],S[2]),s.tri(S[0],S[2],S[3]),c[0]!==2&&c[0]!==1){m+=b;continue}let A=c[0]===2?.7:.35,T=c[0]===2?.28:.08,R=[v[0]+p[0]*A,v[1]+p[2]*A],I=[w[0]+p[0]*A,w[1]+p[2]*A];for(let[E,F]of[[[[v,T],[w,T],[I,T],[R,T]],[0,1,0]],[[[R,0],[I,0],[I,T],[R,T]],p],[[[v,-.1],[w,-.1],[w,T],[v,T]],p.map(U=>-U)]]){let U=E.map(([X,K],O)=>r.vert({position:[X[0],K,X[1]],normal:F,uv:[(m+(O===1||O===2?b:0))/2,O>1?.35:0]}));r.tri(U[0],U[1],U[2]),r.tri(U[0],U[2],U[3])}m+=b}})}let a=Un(new Tt({color:1915444,roughness:.06,metalness:.15,envMapIntensity:1.3}),"water",{vert:"varying vec3 vW;",vertex:{begin_vertex:`#include <begin_vertex>
 vW=position;`},frag:`varying vec3 vW;
`+hi,fragment:{normal_fragment_maps:`{vec2 p=vW.xz;float d=distance(cameraPosition,vW),k=.075/(1.+d*.006);vec2 e=vec2(.12,0.);
#define WV(q) (ns((q)*1.3+time*vec2(.5,.3))+.6*ns((q)*3.1-time*vec2(.4,.7))+1.4*ns((q)*.22+time*.12))
 vec3 wn=normalize(vec3((WV(p)-WV(p+e.xy))*k/.12,1.,(WV(p)-WV(p+e.yx))*k/.12));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}`,color_fragment:" diffuseColor.rgb*=.8+.5*ns(vW.xz*.05);"}}),o=(c,l,h)=>{let u=c.geometry();if(!u)return;let d=new Mt(u,l);d.receiveShadow=!0,d.renderOrder=h,i.add(d)};o(n,a,-11),o(s,new Tt({map:t.brick,color:12626072,side:It,roughness:1}),-10),o(r,new Tt({map:t.concrete,color:15261906,side:It,roughness:1}),0)}var gs=i=>i<=3;function Vp(i,e,t){let n=new Map,s=(m,_)=>m+","+_;for(let[m,,,,_]of e.roads)if(m<=6)for(let v=0;v<_.length;v+=2)n.set(s(_[v],_[v+1]),(n.get(s(_[v],_[v+1]))||0)+(v===0||v===_.length-2?1:2));let r=new Set;for(let[m,,,,_]of e.roads)if(m<=3)for(let v=0;v<_.length;v+=2)r.add(s(_[v],_[v+1]));let a=new Set;for(let m=0;m<e.furn.traffic_signals.length;m+=2)a.add(Math.round(e.furn.traffic_signals[m]/250)+":"+Math.round(e.furn.traffic_signals[m+1]/250));let o=()=>new Xi({position:3,normal:3,road:4,kind:3}),c=o(),l=o(),h=o(),u=o(),d=[],f=(m,_,v,w,b)=>{let p=0,S=[0];for(let T=1;T<_.length;T++)S.push(p+=Math.hypot(_[T][0]-_[T-1][0],_[T][1]-_[T-1][1]));if(p<.2)return;let A=null;for(let T=0;T<_.length;T++){let R=_[Math.max(0,T-1)],I=_[T],E=_[Math.min(_.length-1,T+1)],F=[I[1]-R[1],R[0]-I[0]],U=[E[1]-I[1],I[0]-E[0]],X=Math.hypot(...F),K=Math.hypot(...U);X<1e-4&&(F=U),K<1e-4&&(U=F);let O=Z=>{let ae=Math.hypot(...Z)||1;return[Z[0]/ae,Z[1]/ae]},L=O(F),Y=O(U),H=v/Math.max(.5,(1+L[0]*Y[0]+L[1]*Y[1])/1),ie=(L[0]+Y[0])*H,le=(L[1]+Y[1])*H,G=[-1,1].map(Z=>m.vert({position:[I[0]+ie*Z,w,I[1]+le*Z],normal:[0,1,0],road:[Z*v,S[T],p,v],kind:b}));A&&(m.tri(A[0],G[0],A[1]),m.tri(G[0],G[1],A[1])),A=G}},g=(m,[_,v],w,b)=>{let p=m.vert({position:[_,b,v],normal:[0,1,0],road:[0,0,0,99],kind:[0,0,0]}),S=null,A;for(let T=0;T<=14;T++){let R=T/14*2*Math.PI,I=T===14?A:m.vert({position:[_+Math.cos(R)*w,b,v+Math.sin(R)*w],normal:[0,1,0],road:[0,0,0,99],kind:[0,0,0]});T||(A=I),S!==null&&m.tri(p,I,S),S=I}};for(let[m,_,v,,w,b]of e.roads){let p=Dt(w),S=_/20;if(m>6&&m!==13){if(f(l,p,S,.03,[m===7?1:0,0,0]),g(l,p[0],S,.03),g(l,p.at(-1),S,.03),!v)continue}else{if(gs(m)){f(c,p,S+(m===3?1.6:2.4),.03,[1,0,0]);for(let E of[p[0],p.at(-1)])g(c,E,S+(m===3?1.6:2.4),.03)}let A=gs(m)?u:h,T=gs(m)?.07:.05,R=[p[0]],I=E=>{let F=s(w[E*2],w[E*2+1]);return gs(m)?(n.get(F)||0)>2&&r.has(F):!1};for(let E=1;E<p.length;E++)if(R.push(p[E]),E===p.length-1||I(E)){let F=U=>a.has(Math.round(U[0]/25)+":"+Math.round(U[1]/25))?1:0;f(A,R,S,T,[gs(m)?b?2:1:0,m===0||m===1||m===2?2:1,F(R[0])+2*F(R.at(-1))]),g(A,R[0],S,T),g(A,R.at(-1),S,T),R=[p[E]]}}v&&d.push([p,S+(gs(m)?2.4:.3)])}let M=(m,_,v,w)=>Un(new Tt({roughness:.93,polygonOffset:!0,polygonOffsetFactor:w,polygonOffsetUnits:w*6}),m,{uniforms:{rmap:{value:_}},vert:"attribute vec4 road;attribute vec3 kind;varying vec4 vR;varying vec3 vK;varying vec3 vW;",vertex:{begin_vertex:`#include <begin_vertex>
 vR=road;vK=kind;vW=position;`},frag:`uniform sampler2D rmap;varying vec4 vR;varying vec3 vK;varying vec3 vW;
`+hi,fragment:{color_fragment:`vec2 p=vW.xz;float far=smoothstep(60.,500.,distance(cameraPosition,vW));vec3 t=texture2D(rmap,p/${m==="asph"?"5.":"2.6"}).rgb;t=mix(t,vec3(dot(t,vec3(.33))),.5);
 float wear=ns(p*.6)*.5+ns(p*.09)*.5;diffuseColor.rgb=${v};
 ${m==="asph"?`float hw=vR.w,u=vR.x,v=vR.y,e=vR.z-v,aa=fwidth(u)*.8+.002;float ln=0.;vec3 lc=vec3(.78);
 if(hw<50.&&vK.x>.5){float ed=min(v,e),on=smoothstep(7.,8.,ed);
  #define LN(c,w) (1.-smoothstep(w,w+aa*1.5,abs(u-(c))))
  float dash=step(fract(v/9.),.36);
  if(vK.x<1.5){float dbl=max(LN(-.13,.05),LN(.13,.05));ln=max(ln,dbl*on);lc=vec3(.86,.6,.12);if(vK.y>1.5){float q=max(LN(hw*.5,.06),LN(-hw*.5,.06))*dash*on;if(q>ln){ln=q;lc=vec3(.78);}}}
  else {float q=vK.y>1.5?max(LN(hw*.33,.06),LN(-hw*.33,.06)):LN(0.,.06);ln=max(ln,q*dash*on);}
  float ds=mod(vK.z,2.)>.5?v:999.,de=vK.z>1.5?e:999.,s=min(ds,de);
  if(s<900.){float zb=step(3.2,s)*step(s,6.)*step(.5,fract(u/1.1))*step(abs(u),hw-.4);float st=step(7.,s)*step(s,7.45)*step(abs(u),hw-.3);if(max(zb,st)>ln){ln=max(zb,st);lc=vec3(.8);}}
  float ks=smoothstep(hw-.45,hw-.4,abs(u))*on;if(vK.y>1.5&&ks>ln){ln=ks*.85;lc=mix(vec3(.75),vec3(.55,.09,.07),step(.5,fract(v/2.)));}
 }
 diffuseColor.rgb=mix(diffuseColor.rgb,lc*(.75+.3*wear),ln*(.55+.35*wear)*(1.-far*.4));`:""}`}}),y=(m,_,v)=>{let w=m.geometry();if(!w)return;let b=new Mt(w,_);b.receiveShadow=!0,b.renderOrder=v,i.add(b)};{let m=M("walk",t.paving,"t*(vK.x>.5?vec3(.92,.86,.78):vec3(.7,.66,.6))*(.75+.4*wear)",-1),_=M("asph",t.asphalt,"t*(vR.w>4.?.62:.85)*(.7+.5*wear)",-3),v=M("asph",t.asphalt,"t*(vR.w>4.?.62:.85)*(.7+.5*wear)",-5);y(c,m,-8),y(l,m,-7),y(h,_,-6),y(u,v,-5)}let x=[];for(let[m,_]of d)for(let v=1;v<m.length;v++){let w=m[v-1],b=m[v],p=Math.hypot(b[0]-w[0],b[1]-w[1]),S=Math.atan2(b[0]-w[0],b[1]-w[1]),A=(w[0]+b[0])/2,T=(w[1]+b[1])/2,R=Math.cos(S),I=-Math.sin(S);x.push(Pe(A,-.42,T,_*2,.86,p,12169378,{ry:S}));for(let E of[-1,1])x.push(Pe(A+R*_*E,.55,T+I*_*E,.22,.9,p,15327956,{ry:S}),Pe(A+R*_*E,1.04,T+I*_*E,.34,.12,p+.1,16052196,{ry:S}))}if(x.length){let m=new Mt(jt(x),new Tt({vertexColors:!0,roughness:.9}));m.castShadow=m.receiveShadow=!0,i.add(m)}return{arms:n,signal:a}}var Yi=13208885,Ji=14658380,wl=8133914,ro=15920352,ey=4860442,Hp=11568232,qu=12885116,ty=i=>{let e=new qe(i);return[e.r,e.g,e.b]},kt=(i,e,t,n,s=6,r=t)=>{let a=[e[0]-i[0],e[1]-i[1],e[2]-i[2]],o=Math.hypot(...a);return{geo:new Ot(r,t,o,s).applyQuaternion(new Xt().setFromUnitVectors(new k(0,1,0),new k(...a).divideScalar(o))),x:(i[0]+e[0])/2,y:(i[1]+e[1])/2,z:(i[2]+e[2])/2,c:n}},Wp=(i,e,t=!0)=>{let n=new vt;return n.setAttribute("position",new it(i.flat(),3)),n.computeVertexNormals(),{geo:n,c:e}};function ny(i,e,t,n){let s=[];for(let l=0;l<=14;l++){let h=l/14;s.push(new k(i[0]+(e[0]-i[0])*h,i[1]+(e[1]-i[1])*h+t*(1.4+.5*Math.sin(h*19)),i[2]+(e[2]-i[2])*h))}let r=new k(e[0]-i[0],0,e[2]-i[2]).normalize(),a=s.at(-1);s.push(a.clone().addScaledVector(r,t*2.4).add(new k(0,t*1.6,0)),a.clone().addScaledVector(r,t*2.6).add(new k(0,t*5,0)),a.clone().addScaledVector(r,t*4).add(new k(0,t*6.2,0)));let o=s.at(-1),c=[{geo:new Pa(new hs(s),40,t,7),c:n}];for(let l=-2;l<=2;l++)c.push(kt([o.x-r.x*t,o.y,o.z-r.z*t],[o.x-r.x*t*1.4-r.z*l*t,o.y+t*(3.4-Math.abs(l)*.7),o.z-r.z*t*1.4+r.x*l*t],t*.42,Ji,4,.02));return c}var iy=(i,e,t,n)=>{let r=(o,c,l=0)=>{let h=i(e+o*n,c*n,t+l*n);return{x:h[0],y:h[1],z:h[2]}},a=(o,c,l,h,u,d=0)=>({geo:new Kt(1,10,8),...r(o,c,d),sx:l*n,sy:h*n,sz:u*n,c:12169892});return[{...Pe(0,0,0,2*n,1*n,1.5*n,14209218),...r(0,.5)},a(-.45,1.45,.5,.45,.45),a(0,1.95,.42,.75,.42),a(.2,2.75,.42,.45,.4),a(.55,2.62,.25,.2,.24),...[-.26,.26].map(o=>kt(i(e+.35*n,1*n,t+o*n),i(e+.3*n,2*n,t+o*n),.13*n,12169892)),...[-.3,.3].map(o=>a(.15,3.15,.1,.2,.1,o))]},qp=(i,e)=>Math.max(Math.min(16,e/10*.75),(i<7?.5:.9)+2.4+i*.72),Ur=(i,e,t,n,s,r,a)=>[[n,r],[s,r],[s,a],[n,a]].map(([o,c])=>[i+o*Math.cos(t)-c*Math.sin(t),e+o*Math.sin(t)+c*Math.cos(t)]);function Xp(i){let e=[];for(let[r,a,o,c,l,h]of i.temples){if(o<45||c<30)continue;let u=r/10,d=a/10,f=o/10,g=c/10,M=l/1e3;if(Math.cos(M)<0&&(M+=Lt),e.push([qp(g,h),Ur(u,d,M,-f/2-.7,(f>22?f*.6:f/2)+.7,-g/2-.7,g/2+.7)]),g>=7){let y=f*(f>22?.6:.5);e.push([1.6,Ur(u,d,M,y,y+2.7,-g*.21,g*.21)])}}for(let r of i.chedis){let a=r[0]/10,o=r[1]/10,c=r[2]/20,l=r[4]/1e3;if(e.push([jp(r),Ur(a,o,l,-c,c,-c,c)]),/Chedi Luang/.test(r[5])){let h=c/29;for(let u=0;u<4;u++)for(let d=0;d<6;d++)e.push([(18.7*(1-d/6)+.6)*h,Ur(a,o,l+u*Lt/2,(22+d*2.8)*h,(22+(d+1)*2.8)*h,-4.4*h,4.4*h)])}}for(let r of i.walls)e.push([6.4,Dt(r[1])]);let[t,n,s]=Kp;for(let r of[-1,1]){let a=n+r*(s/2+1.45);e.push([9,Ur(t,a,0,-2.75,2.75,-1.65,1.65)],[5,Ur(t,a,0,-3.6,-2.2,Math.min(r*1.6,r*8.5),Math.max(r*1.6,r*8.5))])}return e}var Kp=[657.7,59.3,5.2];function sy(i,e,[t,n,s,r,a,o,c=""],l){let h=t/10,u=n/10,d=_n(l+5),f=s/10,g=r/10,M=a/1e3;Math.cos(M)<0&&(M+=Lt);let y=Math.cos(M),x=Math.sin(M),m=(L,Y,H)=>[h+L*y-H*x,Y,u+L*x+H*y],_=L=>{L.ry=(L.ry||0)-M;let[Y,,H]=m(L.x||0,0,L.z||0);L.x=Y,L.z=H,i.push(L)},v=L=>i.push(...L),w=g<7,b=w?.5:.9,p=b+(w?2.4:3.1),S=qp(g,o),A=g/2,T=d()<.35,R=/Lai Kham/.test(c),I=/Viharn Luang/.test(c),E=ty(R?8011562:I?9192230:T?4928556:[8405034,9063474,7091494][d()*3|0]),F=d()<.3&&!R&&!I?3107663:Yi;if(_(Pe(0,b/2,0,f+1.4,b,g+1.4,ro)),_(Pe(0,b*.9,0,f+1.8,b*.2,g+1.8,14208440)),f>22){let L=f/2,Y=f*.6+.4;_(Pe((L+Y)/2,b/2,0,Y-L,b,g*.9,ro)),_(Pe((L+Y)/2+.1,b*.9,0,Y-L+.2,b*.2,g*.9+.4,14208440))}let U=R?7217689:d()<.3&&!I?ey:ro,X=f*.8,K=g*.78;_(Pe(-f*.06,b+(p-b)*.62,0,X,(p-b)*1.24,K,U)),_(Pe(-f*.06,p+.9,0,X*.98,1.8,K*.62,wl));for(let L=0;L<Math.max(2,Math.round(X/3.4));L++){let Y=Math.max(2,Math.round(X/3.4)),H=-f*.06-X/2+(L+.5)*X/Y;for(let ie of[-1,1])_(Pe(H,b+1.55,ie*K/2,1.05,1.7,.16,wl)),_(Pe(H,b+1.55,ie*(K/2+.05),.75,1.4,.12,ms(16757850,1.6))),_(Pe(H,b+2.55,ie*K/2,1.3,.3,.2,Yi))}_(Pe(-f*.06+X/2,b+1.5,0,.2,2.9,g*.24,wl)),_(Pe(-f*.06+X/2+.06,b+1.4,0,.2,2.5,g*.18,ms(16754760,1.7)));let O=w?[[-f*.5,f*.5,0]]:[[-f*.36,f*.3,0],[f*.3-.4,f*.47,1],[-f*.5,-f*.36+.4,1]];f>22&&O.push([f*.47-.4,f*.6,2]);for(let[L,Y,H]of O){let ie=H*S*.075,le=1,G=S-ie,Z=p-H*.25,ae=A*(.56-H*.03),B=Z+(G-Z)*.43,j=L-(H&&L<0?.9:.3),ee=Y+(Y>0?.9:.3),be=A*(1.1-H*.03),$=Z+(B-Z)*.42-.12;for(let he of[-1,1]){let me=[ae*.48,B+(G-B)*.44],W=(Q,re,Se)=>m(Q,Se,he*re);Fr(e,[W(j,0,G),W(ee,0,G),W(ee,me[0],me[1]),W(j,me[0],me[1])],E,0,1.6),Fr(e,[W(j,me[0],me[1]),W(ee,me[0],me[1]),W(ee,ae,B),W(j,ae,B)],E,0,1.6),Fr(e,[W(j,ae*.9,B-.35),W(ee,ae*.9,B-.35),W(ee,be*.8,$+.1),W(j,be*.8,$+.1)],E,0,1.6),Fr(e,[W(j,be*.8,$+.1),W(ee,be*.8,$+.1),W(ee,be,Z-.15),W(j,be,Z-.15)],E,0,1.6);for(let[Q,re]of[[j,-1],[ee,1]]){let Se=[[W(Q,0,G+.05),W(Q,me[0],me[1]+.08)],[W(Q,me[0],me[1]+.08),W(Q,ae,B+.06)],[W(Q,ae*.9,B-.28),W(Q,be*.8,$+.16)],[W(Q,be*.8,$+.16),W(Q,be,Z-.1)]];v(Se.map(([xe,Te])=>kt(xe,Te,.17,F,5)));for(let[xe,Te]of[[ae,B],[be,Z-.1]])v([kt(W(Q,xe,Te),W(Q+re*.1,xe+.55,Te+.35),.15,Ji,5),kt(W(Q+re*.1,xe+.55,Te+.35),W(Q+re*.15,xe+.55,Te+1.05),.12,Ji,5,.01)])}}v([kt(m(j,G+.08,0),m(ee,G+.08,0),.13,13616046,5)]);for(let[he,me]of[[j,-1],[ee,1]]){if(Math.abs(he)<f*.33&&H)continue;v([kt(m(he,G,0),m(he+me*.35,G+.8,0),.14,Ji,5,.1),kt(m(he+me*.35,G+.8,0),m(he+me*.15,G+1.9,0),.1,Ji,5,.01)]);let W=R?3020302:6167573,Q=he-me*.5;v([Wp([m(Q,G-.2,0),m(Q,B,ae*.96),m(Q,B,-ae*.96)],W),Wp([m(Q,B-.3,ae),m(Q,Z,be*.9),m(Q,Z,-be*.9),m(Q,B-.3,ae),m(Q,Z,-be*.9),m(Q,B-.3,-ae)],W)]);let re=R?[8213798,6898713]:[10514219,8870434],Se=(Te,ve,ke,Re)=>{let Oe=m(Q+me*.06,Te,ke),z=m(Q+me*.1,Te,ke),tt=re[d()*2|0];v([{...Pe(Oe[0],Te,Oe[2],.08,ve,Re,tt),ry:-M},{...Pe(z[0],Te,z[2],.08,ve*.52,Re*.52,W),ry:-M}]),Re>.45&&v([{geo:new Ca(Math.min(ve,Re)*.22,0),...(Ve=>({x:Ve[0],y:Ve[1],z:Ve[2]}))(m(Q+me*.14,Te,ke)),c:Ji}])},xe=(Te,ve,ke)=>{let Re=Math.max(1,Math.round((ve-Te)/.7)),Oe=(ve-Te)/Re;for(let z=0;z<Re;z++){let tt=Te+(z+.5)*Oe,Ve=ke(tt+Oe/2);if(Ve<.35)continue;let lt=Math.max(1,Math.round(2*Ve/.85)),Ee=2*Ve/lt;for(let ht=0;ht<lt;ht++)Se(tt,Oe*.8,-Ve+(ht+.5)*Ee,Ee*.86)}};if(xe(B+.2,G-.5,Te=>ae*.88*(1-(Te-B)/(G-B))*.92),xe(Z+.25,B-.45,Te=>ae+(be*.9-ae)*(1-(Te-Z)/Math.max(.1,B-.3-Z))**1*.9-.1),v([kt(m(Q+me*.06,B-.1,-ae),m(Q+me*.06,B-.1,ae),.13,Yi,4),kt(m(Q+me*.06,Z,-be*.9),m(Q+me*.06,Z,be*.9),.14,Yi,4)]),me>0&&!(H===0&&O.length>1))for(let Te of[-.72,-.26,.26,.72]){let ve=he-.9;v([kt(m(ve,b,Te*A),m(ve,Math.abs(Te)<.5?B-.2:Z+.3,Te*A),.24,wl,8),kt(m(ve,b,Te*A),m(ve,b+.6,Te*A),.3,Yi,8),kt(m(ve,Z-.9,Te*A),m(ve,Z-.4,Te*A),.28,Yi,8)])}}}if(!w){let L=f*(f>22?.6:.5);for(let Y=0;Y<4;Y++)_(Pe(L+.6+Y*.4,b*(1-(Y+1)/5)/2+.01,0,.42,b*(1-(Y+.2)/5),g*.34,14735044));for(let Y of[-1,1])v(ny(m(L,b*.9,Y*g*.19),m(L+2.6,.1,Y*g*.19),.17,R?13222578:F===Yi?13605432:4029014));if(f>22)for(let Y of[-1,1])v(iy(m,L+3.4,Y*g*.3,.85))}}var ji=(i,e,t,n=i)=>({geo:new Ot(n*Math.SQRT2,i*Math.SQRT2,t-e,4,1).rotateY(Lt/4),y:(e+t)/2}),jp=([,,i,e,,t])=>/Chedi Luang/.test(t)?60:Math.max(e/10*1.25,i/10*(i<90?1.9:1.55));function ry(i,[e,t,n,s,r,a,o],c){let l=e/10,h=t/10,u=n/10,d=_n(c+31),f=r/1e3,g=u/2,M=jp([e,t,n,s]),y=o?2:/พระธาตุ|Phra That/i.test(a)||d()<.42?1:0,x=[ro,Yi,Hp][y],m=[14866628,15317326,qu][y],_=y===2?qu:Ji,v=(b,p)=>i.push({...b,x:l,z:h,ry:-f,c:p});v(ji(g,0,M*.05),m),v(ji(g*.92,M*.05,M*.11),x),v(ji(g*.97,M*.11,M*.125),m),v(ji(g*.8,M*.125,M*.27,g*.76),x);for(let b of[.62,.88])for(let[p,S]of[[1,.6],[.6,1]])i.push({...Pe(l,M*.2,h,g*1.66*p*(b+.1),M*.145,g*1.66*S*(b+.1),x),ry:-f});if(v(ji(g*.86,M*.27,M*.285),m),v(ji(g*.72,M*.285,M*.32,g*.64),x),o){v(ji(g*.55,M*.32,M*.46,g*.4),Hp),v({geo:new _a(g*.42,1),y:M*.47,sy:.7},qu);return}let w=(b,p,S,A,T,R=8)=>v({geo:new Ot(g*p,g*b,M*(A-S),R),y:M*(S+A)/2},T);w(.62,.6,.32,.345,m),w(.54,.5,.345,.38,x),w(.55,.52,.38,.4,m),w(.47,.44,.4,.43,x),v(Nr([[.46,.43],[.44,.45],[.36,.5],[.31,.555],[.27,.59],[.18,.605],[0,.61]].map(([b,p])=>[b*g,p*M]),20),_),v(ji(g*.17,M*.6,M*.635),_);for(let b=0;b<9;b++){let p=.635+b*.022,S=.155-b*.0135;v({geo:new Fs(g*S,M*.009,5,14).rotateX(Lt/2),y:M*(p+.011)},_)}v({geo:new on(g*.09,M*.34,10),y:M*.8},_);for(let b=0;b<4;b++)v({geo:new Ot(g*(.09-b*.018),g*(.13-b*.025),M*.008,12),y:M*(.88+b*.022)},16767352);if(u>9)for(let[b,p]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let S=Math.cos(f),A=Math.sin(f),T=b*g*1.15,R=p*g*1.15,I=l+T*S-R*A,E=h+T*A+R*S;i.push(kt([I,0,E],[I,3.4,E],.06,Yi),{geo:new on(.75,.5,10),x:I,y:3.5,z:E,c:Ji},{geo:new on(.4,.4,10),x:I,y:3.95,z:E,c:Ji})}}function ay([i,e,t,,n]){let s=[],r=i/10,a=e/10,o=t/10/2,c=_n(1391),l=o/29,h=9402984,u=12089942,d=13209192,f=13809044,g=14998733,M=(m,_,v,w,b=m)=>s.push({...ji(m,_,v,b),c:w}),y=(m,_,v,w,b=1.5,p=3)=>{let S=[];for(let T=0;T<=p;T++)S.push([m-T*b,m-(p-T)*b]),T<p&&S.push([m-(T+1)*b,m-(p-T)*b]);let A=[];for(let T=0;T<4;T++){let R=[1,0,-1,0][T],I=[0,1,0,-1][T];for(let[E,F]of S)A.push(new ye(E*R-F*I,E*I+F*R))}s.push({geo:new Oi(new _i(A),{depth:v-_,bevelEnabled:!1}).rotateX(-Lt/2),y:_,c:w})};for(let m=0;m<5;m++)M(29-m*.85,m*1.05,(m+1)*1.05,m%2?8679775:h);M(24.8,5.2,8.6,f,24.2),M(25.2,8.6,9.2,10258290),M(24.6,9.2,9.8,f),M(23.6,9.8,15.6,u,23),M(23.7,15.6,16.2,h),M(24.1,16.2,16.8,f),M(23.5,16.8,17.4,d);for(let m=0;m<4;m++){let _=Math.cos(m*Lt/2),v=Math.sin(m*Lt/2),w=(b,p,S,A,T,R,I)=>s.push({...Pe(b*_-S*v,p,b*v+S*_,A,T,R,I),ry:-m*Lt/2});for(let b of[-1,1]){w(23.2,17.55,b*13.9,.6,.3,19,d),w(23.2,18.75,b*13.9,.75,.3,19,f);for(let p=0;p<13;p++)w(23.2,18.15,b*(4.6+p*1.55),.5,.95,.62,u)}}y(17.6,17.4,18.6,f),y(17,18.6,20,10258290),y(16.4,20,34.4,u),y(16.7,27,27.4,d),y(16.8,34.4,35.2,f),y(17.4,35.2,36,10258290);for(let[m,_,v,w]of[[16,36,37.6,d],[15.2,37.6,39,10258290],[14.4,39,40.8,u],[13.4,40.8,42,f],[12.6,42,44,u],[11.6,44,45,10258290],[10.8,45,46.6,d]])y(m,_,v,w,m*.09);{let m=new Ot(1,1,1,44,26),_=m.attributes.position,v=(w,b)=>Math.sin(w*3+b*4.1)*.5+Math.sin(w*7-b*9.3+1.7)*.28+Math.sin(w*13+b*17+.6)*.16;for(let w=0;w<_.count;w++){let b=_.getY(w)+.5,p=Math.atan2(_.getZ(w),_.getX(w)),S=Math.hypot(_.getX(w),_.getZ(w)),A=v(p,b),T=Math.floor(b*13)/13,R=(10.4*(1-Math.pow(T,1.35)*.66)+A*1.25)*S;_.setXYZ(w,Math.cos(p)*R+b*b*2.6,45.6+b*14+(b>.9?A*1.3-Math.cos(p-.6)*-.9:0),Math.sin(p)*R-b*1.1)}m.computeVertexNormals(),s.push({geo:m,c:d})}for(let m=0;m<90;m++){let _=c()*4|0,v=c()*2-1,w=20+c()*26,b=w<34?16.5:16.5-(w-34)*.42,p=v*b*.72,S=[[b,p],[-b,p],[p,b],[p,-b]][_];s.push(Pe(S[0],w,S[1],.3+c()*.5,.3+c()*.8,.4+c()*1.1,[10185292,8290136,13673084,8808014][c()*4|0]))}for(let m=0;m<4;m++){let _=Math.cos(m*Lt/2),v=Math.sin(m*Lt/2),w=(E,F,U)=>[E*_-U*v,F,E*v+U*_],b=E=>{let[F,,U]=w(E.x||0,0,E.z||0);s.push({...E,x:F,z:U,ry:(E.ry||0)-m*Lt/2})},p=15,S=34,A=17.4,T=22.6;for(let E=0;E<S;E++){let F=A*(1-E/S);b(Pe(T+(E+.5)/S*p,F/2,0,p/S+.02,F,6.2,E%2?9728602:8742480))}for(let E of[-3.7,3.7]){let F=new _i([new ye(T-.6,0),new ye(T+p+1,0),new ye(T+p+1,1.7),new ye(T,A+1.3),new ye(T-.6,A+1.3)]);b({geo:new Oi(F,{depth:1.3,bevelEnabled:!1}).translate(0,0,E-.65),c:13220260});for(let U=-2;U<=2;U++){let X=w(T+p+1.4,.4,E),K=w(T+p+2.2,3,E+U*.35),O=w(T+p+1.9,5.4-Math.abs(U)*.55,E+U*.62),L=w(T+p+2.9,5.2-Math.abs(U)*.55,E+U*.7);s.push(kt(X,K,.55,g,7,.36),kt(K,O,.36,g,7,.26),kt(O,L,.27,g,6,.05),kt(O,w(T+p+1.6,6.9-Math.abs(U)*.6,E+U*.72),.2,g,5,.02))}}let R=(E,F,U)=>{let X=[[-E,0],[-E,F]];for(let K=1;K<12;K++){let O=K/12;X.push([-E*Math.cos(O*Lt/2)**.8,F+(U-F)*Math.sin(O*Lt/2)**1.25])}return X.push([0,U]),[...X,...X.slice(0,-1).reverse().map(([K,O])=>[-K,O])].map(([K,O])=>new ye(K,O))},I=(E,F,U,X,K,O,L,Y)=>{let H=new _i(R(E,F,U));Y&&H.holes.push(new Ds(R(...Y).map(ie=>new ye(ie.x,ie.y+.02)))),b({geo:new Oi(H,{depth:X,bevelEnabled:!1}).rotateY(Lt/2).translate(0,O,0),x:K,c:L})};I(4.1,8,14.6,2.2,15.9,18.6,u,[2.7,6.6,10.6]),I(3.9,7.8,13.6,.6,18.1,18.6,g,[2.6,6.5,10.4]),I(3.1,6.9,11.4,.45,18.6,18.6,15854559,[2.5,6.4,10.2]),b(Pe(16.5,23.6,0,.12,10.4,5.4,2759444));for(let E of[-3.4,3.4])b(Pe(18.6,21.9,E,.9,6.6,.9,g)),b(Pe(18.6,25.4,E,1.2,.5,1.2,15854559)),b(Pe(18.6,18.9,E,1.2,.7,1.2,15854559)),b({geo:new on(.5,2.2,6),x:18.6,y:26.7,z:E,c:g});b({geo:new on(.4,2,6),x:18.5,y:33.1,z:0,c:g}),b(Pe(17.3,19.3,0,1.5,1.4,4,g));for(let E of[{geo:new Kt(1,14,10),y:20.5,sx:.8,sy:.55,sz:1.8},{geo:new Ot(.62,.9,2,12),y:21.8},{geo:new Kt(.52,14,12),y:23.3},{geo:new on(.22,.9,8),y:24.1}])b({...E,x:17.4,c:ms(16760906,1.4)});for(let E of[-20.5,-17,-13.5,-10,10,13.5,17,20.5]){let F=m===1?11577238:0;if(!F){b(Pe(23.7,13.4,E,1,.8,1.5,9071188));continue}b({geo:new Kt(1,12,9),x:23.6,y:12.9,z:E,sx:1.7,sy:1.6,sz:1.2,c:F}),b({geo:new Kt(1,12,9),x:25,y:13.6,z:E,sx:.95,sy:1.1,sz:.85,c:F}),s.push(kt(w(25.7,13.3,E),w(26,10.6,E),.34,F,7,.22));for(let U of[-1,1])b({geo:new Kt(1,8,6),x:24.7,y:13.6,z:E+U*.95,sx:.22,sy:.9,sz:.6,c:F}),b(Pe(24.6,10.9,E+U*.6,.7,2.4,.6,F)),s.push(kt(w(25.5,13,E+U*.42),w(26.3,12.8,E+U*.48),.09,ro,5,.03))}}let x=jt(s);return x.scale(l,l,l).rotateY(-n/1e3).translate(r,0,a),x}var xs=13010274,Ws=11563087,oy=(i,e,t)=>new Oi(new _i([[-i,0],[i,0],[i,e*.5],[i*.62,e*.82],[i*.3,e],[-i*.3,e],[-i*.62,e*.82],[-i,e*.5]].map(n=>new ye(...n))),{depth:t,bevelEnabled:!1}).translate(0,0,-t/2);function cy(i){let e=[],t=(n,s,r,a)=>{let o=new Oi(new _i(n.map(([c,l])=>new ye(c,-l))),{depth:r-s,bevelEnabled:!1}).rotateX(-Lt/2);e.push({geo:o,y:s,c:a})};for(let[n,s]of i){let r=Dt(s),a=no(r),o=r.length>8,c=o?4.4:5,l=_n(Math.round(a)),h=0;for(let d=0;d<r.length;d++){let f=r[d],g=r[(d+1)%r.length];h+=f[0]*g[1]-g[0]*f[1]}let u=h>0?1:-1;t(r,0,c,xs);for(let d=0;d<r.length;d++){let f=r[d],g=r[(d+1)%r.length],M=Math.hypot(g[0]-f[0],g[1]-f[1]),y=Math.max(0,Math.round(M/2.05)),x=Math.atan2(g[0]-f[0],g[1]-f[1]),m=u*(g[1]-f[1])/M,_=-u*(g[0]-f[0])/M,v=(p,S)=>[f[0]+(g[0]-f[0])*p+m*S,f[1]+(g[1]-f[1])*p+_*S];if(!y)continue;let[w,b]=v(.5,0);e.push(Pe(w+m*.06,.45,b+_*.06,.5,.9,M+.2,Ws,{ry:x}));for(let[p,S]of[[c-.5,.06],[c-.28,.14],[c-.06,.22]])e.push(Pe(w+m*(S-.25),p,b+_*(S-.25),.5,.2,M+.3,p>c-.2?xs:Ws,{ry:x}));for(let p=0;p<y;p++){if(o&&l()<.35)continue;let[S,A]=v((p+.5)/y,-.3),T=M/y*.4;if(e.push({geo:oy(T,1.35,.7),x:S,y:c,z:A,ry:x+Lt/2,c:l()<.5?xs:12220245}),M>20&&p%3===1){let[R,I]=v((p+.5)/y,.01);e.push(Pe(R,1.75,I,.06,.34,.28,2758418,{ry:x}))}}}}return e}function ly(i,e,t){let n=[];for(let a of[-1,1]){let o=e+a*(t/2+1.45),c=(d,f,g,M,y=xs,x=0)=>n.push(Pe(i,(d+f)/2,o+x,g,f-d,M,y));c(0,.9,4.9+.5,3.3,Ws),c(.9,4.9,4.9,2.9);for(let d=0;d<4;d++)c(4.9+d*.2,5.1+d*.2,4.9+.15+d*.16,3+d*.16,d%2?xs:Ws);c(5.7,6.5,4.9+.1,3);for(let d=0;d<3;d++)c(6.5+d*.16,6.66+d*.16,4.9+.2+d*.12,3.1+d*.12,d%2?xs:Ws);for(let d=0;d<11;d++){let f=3-d*.19;c(6.98+d*.18,7.17+d*.18,4.9-d*.12,f,d%3?xs:Ws,-a*(3-f)/2+a*.05*d)}let l=e+a*(t/2-.25);for(let d of[-1.5,1.6])n.push({geo:new Ot(.24,.28,7,12),x:i+d,y:3.5,z:l,c:5061164},{geo:new Ot(.27,.27,.12,12),x:i+d,y:7.05,z:l,c:2891801});for(let d=0;d<6;d++)n.push(Pe(i-1.2+d*.47,2.75,l-a*.06,.44,5.3,.14,d%2?4863271:5783855));for(let d of[.7,2.7,4.7])n.push(Pe(i,d,l-a*.16,2.9,.26,.1,3483163));let h=9;n.push(kt([i,h-.2,o],[i,h+2.6,o],.045,15262938,6));let u=h+2.5;for(let[d,f]of[[1,13111342],[1,16053752],[2,2959946],[1,16053752],[1,13111342]]){let g=d*.17;n.push(Pe(i,u-g/2,o+.8,.03,g,1.55,f)),u-=g}for(let d=0;d<16;d++)n.push(Pe(i-4.9/2-.45,5*(16-d)/32,o+a*(1.9+d*.42),1.3,5*(16-d)/16,.42,d%2?xs:Ws))}return n}function hy(i,e){let t=[Pe(0,.4,0,12,.8,9,12037018),Pe(0,1,0,9,.8,6,9340024),Pe(0,2.1,0,6.4,1.6,2.6,4866104)],n=7033394;for(let[s,r]of[-1.9,0,1.9].entries()){let a=s===1?8019512:n;t.push(Nr([[.62,0],[.5,.5],[.42,1.3],[.5,2],[.42,2.35],[.14,2.5]],14,r,2.9,0,a),{geo:new Kt(.24,12,10),x:r,y:5.6,z:0,c:a},{geo:new on(.2,.75,10),x:r,y:6.1,z:0,c:a});for(let o of[-1,1])t.push(kt([r+o*.45,5,0],[r+o*.62,4.2,.35],.12,a),kt([r+o*.62,4.2,.35],[r+o*.25+(s-1)*-.1,4.25,.7],.1,a))}return t.map(s=>({...s,x:(s.x||0)+i,z:(s.z||0)+e}))}function Yp(i,e,t,n){let s=new Map,r=(l,h)=>{let u=Math.floor(l/5e3)+":"+Math.floor(h/5e3);return s.get(u)||s.set(u,[]).get(u)};e.temples.forEach((l,h)=>{l[2]<45||l[3]<30||sy(r(l[0],l[1]),t.at(l[0]/10,l[1]/10).roof,l,h)});let a=null;e.chedis.forEach((l,h)=>{if(/Chedi Luang/.test(l[5]))return a=l;ry(r(l[0],l[1]),l,h)}),r(6600,600).push(...hy(37.1,-213.5));let o=new Mt(jt([...cy(e.walls),...ly(...Kp)]),Ki("walls",{flood:.7,decay:6,roughness:.95,bricks:n.brick}));o.castShadow=o.receiveShadow=!0,i.add(o);let c=Ki("temple",{flood:.85,decay:9,roughness:.62,metalness:.12});for(let l of s.values()){let h=new Mt(jt(l),c);h.castShadow=h.receiveShadow=!0,h.matrixAutoUpdate=!1,i.add(h)}if(a){let l=new Mt(ay(a),Ki("luang",{flood:.9,decay:34,roughness:.95,bricks:n.brick}));l.castShadow=l.receiveShadow=!0,i.add(l)}return{luang:a}}function uy(i,e=-23.2){let t=18.79*Math.PI/180,n=e*Math.PI/180,s=(i-.44-12)*15*Math.PI/180,r=-Math.cos(n)*Math.sin(s),a=Math.cos(t)*Math.sin(n)-Math.sin(t)*Math.cos(n)*Math.cos(s),o=Math.sin(t)*Math.sin(n)+Math.cos(t)*Math.cos(n)*Math.cos(s);return new k(r,o,-a).normalize()}function Jp(i,e,t){let n=0,s=0;{let{data:M,width:y,height:x}=t.image,m=M instanceof Uint16Array?yi.fromHalfFloat:_=>_;for(let _=0;_<x;_+=3)for(let v=0;v<y;v+=3){let w=m(M[(_*y+v)*4]);w>n&&(n=w,s=(v+.5)/y)}}t.wrapS=an,t.minFilter=t.magFilter=St;let r={hdr:{value:t},sun:{value:new k},hu:{value:s},time:bn.time,zen:{value:new qe},hor:{value:new qe},wh:{value:0},nt:{value:0},disc:{value:1},env:{value:0}},a=new Mt(new Kt(1,48,24),new cn({uniforms:r,side:ln,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position*100.,1.);gl_Position=p.xyww;}",fragmentShader:`uniform sampler2D hdr;uniform vec3 sun,zen,hor;uniform float hu,wh,nt,disc,time,env;varying vec3 d;${hi}
 float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.07+3.1;a*=.5;}return s;}
 void main(){vec3 n=normalize(d);float y=max(n.y,0.);float s=max(dot(n,sun),0.);
 vec3 c=mix(hor,zen,pow(y,.42));c+=vec3(1.,.72,.42)*(pow(s,8.)*.10+pow(s,90.)*.35)*(1.-nt);
 float cl=smoothstep(.5,.78,fb(n.xz/(n.y+.16)*1.25+time*.0015))*smoothstep(.02,.2,n.y);c=mix(c,mix(hor*1.1,vec3(1.)*(1.-nt)+vec3(.02,.025,.04),.7),cl*.62*(1.-wh)*(1.-nt*.6));
 float az=atan(n.z,n.x)-atan(sun.z,sun.x);vec2 uv=vec2(hu+az/6.2831853,.5+asin(clamp(n.y,-.02,1.))/3.14159265);
 vec3 h=min(textureLod(hdr,uv,0.).rgb,vec3(mix(2.6,6.,env)));c=mix(c,h*.62*mix(vec3(1.1,.93,.8),vec3(1.1,.98,.78),env),wh);
 if(nt>.01&&n.y>0.){vec3 q=n*190.;vec2 g=vec2(atan(n.z,n.x)*70.,n.y*95.),i=floor(g);float r=hs(i);vec2 f=fract(g)-.5-(vec2(hs(i+3.),hs(i+7.))-.5)*.7;c+=nt*vec3(.9,.95,1.)*step(.965,r)*smoothstep(.09,.0,length(f))*(.4+3.*fract(r*77.))*smoothstep(.02,.35,n.y)*(1.-cl);}
 c+=disc*(1.-wh)*vec3(1.,.9,.7)*smoothstep(.99955,.9998,s)*18.*(1.-nt);
 gl_FragColor=vec4(c,1.);}`}));a.frustumCulled=!1,a.renderOrder=-100,e.add(a);let o=new Os(16777215,3);o.castShadow=!0,o.shadow.mapSize.set(4096,4096),o.shadow.bias=-4e-4,o.shadow.normalBias=.35,Object.assign(o.shadow.camera,{near:10,far:2600}),e.add(o,o.target),e.fog=new la(16777215,1e-4);let c=new Pr(i),l=new Fi,h=null,u=Zn.smoothstep,d=M=>new qe(...M),f=(M,y)=>{let x=0;for(;x<M.length-2&&y>M[x+1][0];)x++;let[m,_]=M[x],[v,w]=M[x+1];return d(_).lerp(d(w),Zn.clamp((y-m)/(v-m),0,1))},g={night:0,dir:new k};return g.set=M=>{let y=uy(M),x=y.y,m=1-u(x,-.16,.035);g.night=m,bn.night.value=1-u(x,-.09,.075),r.sun.value.copy(y),r.nt.value=m,r.wh.value=u(x,-.13,-.01)*(1-u(x,.2,.42)),r.zen.value.copy(f([[-.25,[.004,.007,.02]],[-.08,[.03,.05,.14]],[.05,[.12,.22,.45]],[.4,[.1,.27,.62]]],x)),r.hor.value.copy(f([[-.25,[.03,.024,.03]],[-.08,[.2,.11,.1]],[.05,[.95,.55,.32]],[.4,[.62,.74,.86]]],x));let _=u(x,-.03,.2);x>-.05?(g.dir.copy(y),g.dir.y=Math.max(.075,y.y),g.dir.normalize(),o.color.copy(f([[-.05,[1,.35,.14]],[.08,[1,.56,.28]],[.3,[1,.84,.64]],[.7,[1,.95,.86]]],x)),o.intensity=0+4.2*u(x,-.045,.16)+.02):(g.dir.set(-.45,.75,.4).normalize(),o.color.set(9414880),o.intensity=.3*u(-x,.05,.16)),e.fog.color.copy(r.hor.value).multiplyScalar(.55+.35*_).lerp(d([.5,.33,.26]),r.wh.value*.35),l.add(a),r.disc.value=0,r.env.value=1;let v=h;h=c.fromScene(l,0,.1,200,{size:128}),r.disc.value=1,r.env.value=0,e.add(a),v?.dispose(),e.environment=h.texture,e.environmentIntensity=.62+.4*m,g.expo=Zn.lerp(.84-.22*r.wh.value,1.25,bn.night.value),g.dusk=r.wh.value,g.y=x},g.follow=(M,y)=>{let x=Math.max(110,Math.min(900,y)),m=2*x/4096,_=o.shadow.camera;_.left=_.bottom=-x,_.right=_.top=x,_.updateProjectionMatrix();let v=Math.round(M.x/(m*24))*m*24,w=Math.round(M.z/(m*24))*m*24;o.target.position.set(v,0,w),o.position.copy(g.dir).multiplyScalar(1300).add(o.target.position)},g}function Zp(i,e){let[t,n,s,r,a,o,c]=e.dem,[l,h,u,d]=e.box,f=[],g=[],M=(A,T)=>Math.hypot(Math.max(l-A,0,A-u),Math.max(h-T,0,T-d));for(let A=0;A<=n;A++)for(let T=0;T<=t;T++){let R=s+(a-s)*T/t,I=r+(o-r)*A/n,E=M(R,I);f.push(R,E<=0?-14:Math.max(-1,c[A*(t+1)+T]*Math.min(1,E/1100))-1.2,I)}for(let A=0;A<n;A++)for(let T=0;T<t;T++){let R=A*(t+1)+T;g.push(R,R+t+1,R+1,R+1,R+t+1,R+t+2)}let y=new vt;y.setAttribute("position",new it(f,3)),y.setIndex(g),y.computeVertexNormals();let x=Un(new Tt({roughness:1}),"hills",{vert:"varying vec3 vW;",vertex:{begin_vertex:`#include <begin_vertex>
 vW=position;`},frag:`varying vec3 vW;
`+hi,fragment:{color_fragment:"float f=smoothstep(12.,70.,vW.y),n=ns(vW.xz*.02)*.5+ns(vW.xz*.09)*.5;vec3 fo=mix(vec3(.03,.065,.022),vec3(.075,.105,.035),n),ci=mix(vec3(.2,.17,.13),vec3(.09,.12,.05),step(.5,ns(vW.xz*.012)*.6+n*.4));diffuseColor.rgb=mix(ci,fo,f);",emissivemap_fragment:"{vec2 q=vW.xz/38.;float r=hs(floor(q));totalEmissiveRadiance+=night*(1.-smoothstep(12.,60.,vW.y))*step(.72,r)*smoothstep(.2,.04,length(fract(q)-.5))*vec3(1.,.66,.34)*1.6;}"}}),m=new Mt(y,x);m.renderOrder=-12,i.add(m);let _=(98.92167-98.987)*111320*Math.cos(.32792),v=-(18.80492-18.7883)*110650,w=Math.round((_-s)/(a-s)*t),b=Math.round((v-r)/(o-r)*n),p=c[b*(t+1)+w],S=new Mt(new on(12,34,8),new Tt({color:14723132,emissive:16756800,emissiveIntensity:1.2,metalness:.4,roughness:.4}));return S.position.set(_,p+14,v),i.add(S),{doi:S.position}}function ao(i,e,t,n,s){let r=[],a=[],o=[],c=[],l=[];for(let u=0;u<i;u++){let d=u/i*Math.PI,f=Math.cos(d),g=Math.sin(d),M=r.length/3,y=u%2*.5;for(let[x,m]of[[-1,0],[1,0],[1,1],[-1,1]])r.push(x*e*f,t+m*n,x*e*g),a.push(x*f*.55,.55+m*.5,x*g*.55),l.push(-g,0,f),o.push(y+(x*.5+.5)*.498+.001,m*.998);c.push(M,M+1,M+2,M,M+2,M+3)}if(s)for(let[u,d]of s){let f=r.length/3;for(let[g,M]of[[-1,-1],[1,-1],[1,1],[-1,1]])r.push(g*e*d,u,M*e*d),a.push(g*.3,1,M*.3),l.push(0,1,0),o.push((g*.4+.5)*.5,.67+M*.24);c.push(f,f+2,f+1,f,f+3,f+2)}let h=new vt;return h.setAttribute("position",new it(r,3)),h.setAttribute("normal",new it(a,3)),h.setAttribute("uv",new it(o,2)),h.setAttribute("plane",new it(l,3)),h.setIndex(c),h}function $p(i,e,t){let n=(u,d)=>Un(new Tt({map:u,alphaTest:.42,color:16777215,side:It,roughness:1,alphaToCoverage:!0,envMapIntensity:1.15}),d,{vert:`attribute vec3 plane;varying float vEdge,vShade;
`,frag:`varying float vEdge,vShade;
`,vertex:{begin_vertex:`#include <begin_vertex>
 {vec3 pn=normalize(mat3(instanceMatrix)*plane);vec3 cw=(instanceMatrix*vec4(0.,.5,0.,1.)).xyz-(isOrthographic?vec3(0.):cameraPosition);vEdge=isOrthographic?1.:abs(dot(pn,normalize(cw)));if(plane.y>.5&&!isOrthographic)vEdge=max(0.,vEdge-.32);vShade=mix(.5,1.12,smoothstep(.35,.95,position.y));}
 {float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.17;transformed.x+=sin(time*1.1+ph)*.014*position.y;transformed.z+=cos(time*.9+ph)*.01*position.y;}`},fragment:{alphatest_fragment:`diffuseColor.a*=smoothstep(.12,.42,vEdge);diffuseColor.rgb*=vShade;
#include <alphatest_fragment>`,normal_fragment_begin:"vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;",emissivemap_fragment:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.62,.3)*night*.10;"}}),s=[],r=[],a=new qe;for(let u=0;u<e.length;u+=3){let d=e[u]/10,f=e[u+1]/10,g=e[u+2]/10,M=_n(u+1),y=M()*6.28;if(M()<.1&&g>5){a.setHSL(.24,.1,.7+M()*.25),r.push([Ht(d,0,f,y,g*.95),a.getHex()]);continue}let x=g*(g>13?1.15:.95)*(.85+M()*.35);a.setHSL(.18+M()*.1,.18+M()*.24,.66+M()*.28),s.push([Ht(d,-.05,f,y,x,g,x),a.getHex()])}let o=1,c=.5,l=n(t.tree,"tree"),h=n(t.palm,"palm");return Vn(i,"tree",l,s,[[170,ao(5,c,0,o,[[.55,.9],[.72,.8],[.86,.5]])],[700,ao(3,c,0,o,[[.66,.8]])],[6500,ao(2,c,0,o)]],{shadow:2,receive:!1}),Vn(i,"palm",h,r,[[250,ao(4,.5,0,1)],[5e3,ao(2,.5,0,1)]],{shadow:1,receive:!1}),{trees:s.length,palms:r.length}}var vn=16777215,oo=791584,dy=658448,co=9411240,El=ms(16773327,3.6),Rl=ms(16718352,2.6);function ui(i,e,t,n=()=>1){let s=i.map(f=>new ye(...f)),r=[],a=(f,g)=>[g*e*n(f.y),f.y,f.x];Pn.isClockWise(s)&&s.reverse();for(let f=0;f<s.length;f++){let g=s[f],M=s[(f+1)%s.length];r.push(...a(g,1),...a(M,-1),...a(g,-1),...a(g,1),...a(M,1),...a(M,-1))}for(let[f,g,M]of Pn.triangulateShape(s,[]))r.push(...a(s[f],-1),...a(s[g],-1),...a(s[M],-1),...a(s[f],1),...a(s[M],1),...a(s[g],1));let o=new vt;o.setAttribute("position",new it(r,3)),o.computeVertexNormals();let c=o.attributes.normal,l=o.attributes.position,h=new k(0,i.reduce((f,g)=>f+g[1],0)/i.length,i.reduce((f,g)=>f+g[0],0)/i.length),u=new k,d=new k;for(let f=0;f<l.count;f+=3)if(u.fromBufferAttribute(l,f).add(d.fromBufferAttribute(l,f+1)).add(d.fromBufferAttribute(l,f+2)).divideScalar(3).sub(h),d.fromBufferAttribute(c,f),u.dot(d)<0)for(let g=0;g<3;g++)c.setXYZ(f+g,-d.x,-d.y,-d.z);return{geo:o,c:t}}var Br=(i,e,t,n=.2)=>e.flatMap(s=>(i?[-1,1]:[0]).flatMap(r=>[{geo:new Ot(t,t,n,12),x:r*i,y:t,z:s,rz:Lt/2,c:dy},{geo:new Ot(t*.55,t*.55,n+.03,8),x:r*i,y:t,z:s,rz:Lt/2,c:co}])),Al=(i,e,t,n)=>[-1,1].flatMap(s=>[Pe(s*n,t,i,.32,.15,.08,El),Pe(s*n,t+.05,e,.26,.16,.08,Rl)]),Or=(i,e,t)=>n=>n<i?1:1-Math.min(1,(n-i)/(e-i))*t,Qp=(i,e,t,n)=>[{geo:new Ot(.15,.17,.55,8),y:i+.3,z:e,c:t},{geo:new Kt(.15,10,8),y:i+.77,z:e,c:n},Pe(0,i-.02,e+.2,.36,.15,.5,2303534),Pe(-.16,i-.3,e+.42,.12,.5,.13,2303534),Pe(.16,i-.3,e+.42,.12,.5,.13,2303534),Pe(-.24,i+.32,e+.26,.09,.1,.5,12618342),Pe(.24,i+.32,e+.26,.09,.1,.5,12618342)],em=i=>[...Br(0,[.62,-.62],.27,.1),ui([[.55,.35],[.5,.95],[.34,.95],[.26,.42],[-.1,.4],[-.25,.72],[-.85,.8],[-.88,.55],[-.4,.3]],.16,vn),Pe(0,.8,-.38,.26,.09,.75,1447964),Pe(0,1.03,.4,.62,.05,.06,2105894),Pe(0,.86,.56,.18,.14,.06,i?El:co),Pe(0,.72,-.9,.16,.08,.05,i?Rl:6953494),...i?Qp(.88,-.25,15262420,2831168):[]],Tl={sedan:{w:.2,len:4.3,c:[15330284,15921904,1842980,9278619,12041408,8003362,2572395],geo:()=>[ui([[1.92,.3],[1.95,.55],[1.86,.74],[1,.92],[-1.25,.96],[-1.9,.9],[-1.95,.55],[-1.88,.3]],.87,vn,Or(.6,.96,.06)),ui([[1,.9],[.3,1.42],[-.7,1.45],[-1.42,.94]],.79,oo,Or(.94,1.45,.2)),ui([[.34,1.4],[.26,1.47],[-.68,1.5],[-.78,1.42]],.655,vn),...Al(1.9,-1.92,.68,.6),...Br(.79,[1.18,-1.2],.31)]},pickup:{w:.18,len:5.3,c:[15921904,10133670,1711394,5988968,9067050,2308444],geo:()=>[ui([[2.45,.42],[2.5,.85],[2.35,1.05],[1.4,1.16],[-2.5,1.12],[-2.52,.5]],.92,vn,Or(.8,1.16,.05)),ui([[1.45,1.12],[.75,1.7],[-.55,1.72],[-.75,1.12]],.85,oo,Or(1.15,1.7,.15)),ui([[.8,1.67],[.7,1.77],[-.52,1.79],[-.62,1.69]],.73,vn),Pe(0,1.13,-1.65,1.5,.03,1.55,1316378),...Al(2.44,-2.5,.86,.72),...Br(.82,[1.6,-1.55],.39)]},songthaew:{w:.17,len:5.2,c:[12850716,12063768,13575200],geo:()=>[ui([[2.4,.4],[2.45,.8],[2.3,1],[1.4,1.12],[-2.45,1.05],[-2.48,.5]],.9,vn,Or(.8,1.12,.05)),ui([[1.45,1.08],[.85,1.7],[-.1,1.72],[-.25,1.08]],.83,oo,Or(1.1,1.7,.13)),ui([[.9,1.68],[.8,1.78],[-.1,1.8],[-.2,1.68]],.73,vn),Pe(0,2.18,-1.25,1.86,.14,2.6,vn),Pe(0,2.3,-1.25,1.6,.1,2.3,vn),Pe(0,1.62,-.2,1.8,1,.08,oo),...[-1,1].flatMap(i=>[Pe(i*.9,1.22,-1.3,.08,.34,2.4,vn),Pe(i*.905,1.24,-1.3,.085,.07,2.4,15784352),...[-.25,-.9,-1.65,-2.45].map(e=>Pe(i*.88,1.75,e,.08,.8,.08,vn)),Pe(i*.55,1.15,-1.35,.4,.1,2.1,3811876)]),Pe(0,1.98,1.02,.7,.2,.14,16050896),Pe(0,.45,-2.7,1.3,.08,.35,co),...Al(2.38,-2.46,.82,.7),...Br(.8,[1.6,-1.5],.37)]},tuktuk:{w:.06,len:3,c:[2056104,2849355,14263073,1785722],geo:()=>[ui([[1.35,.45],[1.2,1],[.75,1.05],[.55,.5],[-.3,.5],[-.5,.95],[-1.35,1],[-1.4,.4]],.62,vn),Pe(0,1.86,-.25,1.36,.1,2.4,vn),Pe(0,1.95,-.25,1.1,.08,2.1,15780170),...[-1,1].flatMap(i=>[Pe(i*.6,1.42,.85,.05,.9,.05,co),Pe(i*.6,1.42,-1.3,.05,.9,.05,co),Pe(i*.5,.75,1.3,.2,.18,.06,El),Pe(i*.5,.75,-1.41,.18,.12,.05,Rl)]),Pe(0,1,-.75,1,.5,.16,9051938),...Qp(.95,.15,7311280,2106410),...Br(0,[1.05],.25,.14),...Br(.58,[-.9],.27,.14)]},scooter:{w:.39,len:1.9,c:[12788778,1908516,15263456,2974376,3116938,15044512],geo:()=>em(!0)}},fy={sedan:[1.7,3.9,.95,1.45],pickup:[1.8,5,1.1,1.75],songthaew:[1.8,5,1.1,2.25],tuktuk:[1.25,2.7,1,1.95],scooter:[.4,1.7,.8,1.6]},py=i=>{let[e,t,n,s]=fy[i];return jt([Pe(0,.25+n/2-.1,0,e,n-.15,t,vn),Pe(0,(n+s)/2,i==="songthaew"?-.4:-.2,e*.86,s-n,t*.62,i==="songthaew"||i==="tuktuk"?2759192:i==="scooter"?9080984:oo),Pe(0,s,i==="songthaew"?-1:-.2,e*.88,.1,t*.6,vn),...i==="scooter"?[Pe(0,.85,t/2,.2,.15,.08,El),Pe(0,.75,-t/2,.18,.12,.08,Rl)]:Al(t/2,-t/2,.7,e*.36)])};function tm(i,e,t,n=2200){let s=[],r=new Map,a=[5,6,4.5,2.4,.5,.6],o=(H,ie)=>H+","+ie,c=new Map;{let H=e.furn.traffic_signals;for(let ie=0;ie<H.length;ie+=2)c.set(ie,[H[ie]/10,H[ie+1]/10])}let l=[...c.values()],h=H=>l.some(ie=>Math.hypot(ie[0]-H[0],ie[1]-H[1])<24);for(let[H,ie,,,le,G]of e.roads){if(H>5)continue;let Z=Dt(le),ae=[Z[0]],B=o(le[0],le[1]);for(let j=1;j<Z.length;j++){ae.push(Z[j]);let ee=o(le[j*2],le[j*2+1]);if(!(j<Z.length-1&&(t.arms.get(ee)||0)<=2)){for(let[be,$,he,me]of[[G>=0,ae,B,ee],[G<=0,ae.slice().reverse(),ee,B]])if(be){let W=[0];for(let ve=1;ve<$.length;ve++)W.push(W[ve-1]+Math.hypot($[ve][0]-$[ve-1][0],$[ve][1]-$[ve-1][1]));let Q={pts:$,ls:W,len:Math.max(.05,W.at(-1)),hw:ie/20,k:H,one:!!G,s:he,e:me,cars:[],sig:H<=3&&h($.at(-1))&&W.at(-1)>16},re=$.length,Se=[$[re-1][0]-$[re-2][0],$[re-1][1]-$[re-2][1]],xe=[$[1][0]-$[0][0],$[1][1]-$[0][1]],Te=ve=>{let ke=Math.hypot(...ve)||1;return[ve[0]/ke,ve[1]/ke]};Q.out=Te(Se),Q.in=Te(xe),Q.group=Math.abs(Se[0])>Math.abs(Se[1])?0:1,Q.off=Math.round($.at(-1)[0]/60)*7+Math.round($.at(-1)[1]/60)*13,s.push(Q),(r.get(he)||r.set(he,[]).get(he)).push(Q)}ae=[Z[j]],B=ee}}}let u=H=>H.one?H.hw>5?[.62,0,-.62]:[.45,-.45]:H.hw>5?[.74,.27]:[.48],d=80,f=(H,ie)=>{let le=((ie+H.off)%d+d)%d;return H.group?le>42&&le<76:le<37},g=_n(77),M=[],y=Object.keys(Tl),x=[],m=0;for(let H of s)x.push(m+=H.len*a[H.k]);let _=()=>{let H=g();for(let ie of y)if((H-=Tl[ie].w)<0)return ie;return"scooter"};for(let H=0;H<n;H++){let ie=g()*m,le=0,G=x.length-1;for(;le<G;){let ee=le+G>>1;x[ee]<ie?le=ee+1:G=ee}let Z=s[le],ae=_(),B=Tl[ae],j={k:ae,E:Z,s:g()*Z.len,v:6,lane:g()*u(Z).length|0,side:0,x:0,z:0,yaw:0,len:B.len,vmax:(ae==="scooter"?11:9.5)*(.8+g()*.4),c:new qe(B.c[g()*B.c.length|0]),r:g()};j.side=u(Z)[j.lane],Z.cars.push(j),M.push(j)}let v=Ki("car",{paint:!0,flood:.06,roughness:.38,metalness:.25}),w={};for(let H of y)w[H]=[jt(Tl[H].geo()),py(H)].map((ie,le)=>{let G=new Dn(ie,v,n);return G.instanceColor=new An(new Float32Array(n*3),3),G.frustumCulled=!1,G.castShadow=!le,G.count=0,i.add(G),G});let b=H=>{let ie=r.get(H.e)||[],le=ie.filter(j=>j.e!==H.s),G=le.length?le:ie;if(!G.length)return null;let Z=0,ae=G.map(j=>{let ee=j.in[0]*H.out[0]+j.in[1]*H.out[1];return Z+=a[j.k]*(ee>.7?5:ee>-.4?1:.05)}),B=g()*Z;return G[ae.findIndex(j=>j>=B)]},p=(H,ie)=>{for(let le of s){let G=le.cars;if(!G.length)continue;G.length>1&&G.sort((ae,B)=>B.s-ae.s);let Z=le.sig&&!f(le,ie);for(let ae=0;ae<G.length;ae++){let B=G[ae],j=1e9;for(let be=ae-1;be>=0&&be>ae-7;be--){let $=G[be];if(Math.abs($.side-B.side)*le.hw<(B.k==="scooter"||$.k==="scooter"?.9:1.9)){j=$.s-B.s-($.len+B.len)/2-1;break}}Z&&B.s<le.len-9&&(j=Math.min(j,le.len-9.5-B.len/2-B.s));let ee=B.vmax*(le.k>3?.55:1);B.s>le.len-10&&!Z&&(ee*=.75),j<1e8&&(ee=Math.min(ee,Math.max(0,j*.75))),B.v+=Zn.clamp(ee-B.v,-9*H,2.4*H),B.s+=Math.max(0,B.v)*H}}for(let le of M)if(le.s>=le.E.len){let G=le.E,Z=b(G)||s[g()*s.length|0];G.cars.splice(G.cars.indexOf(le),1),le.s=Math.min(le.s-G.len,Z.len*.9),le.E=Z;let ae=u(Z);le.lane=Math.min(le.lane,ae.length-1),g()<.25&&(le.lane=g()*ae.length|0),Z.cars.push(le)}},S=(H,ie,le)=>{let G=H.E,Z=1;for(;Z<G.ls.length-1&&G.ls[Z]<H.s;)Z++;let ae=G.pts[Z-1],B=G.pts[Z],j=G.ls[Z]-G.ls[Z-1]||1,ee=(H.s-G.ls[Z-1])/j,be=(B[0]-ae[0])/j,$=(B[1]-ae[1])/j,he=u(G),me=he[Math.min(H.lane,he.length-1)]+(H.k==="scooter"?(H.r-.5)*.3:0);H.side+=(me-H.side)*Math.min(1,ie*.8);let W=H.side*G.hw,Q=ae[0]+be*j*ee+$*W,re=ae[1]+$*j*ee-be*W,Se=Math.atan2(be,$),xe=Math.hypot(Q-H.x,re-H.z)>14,Te=le||xe?1:Math.min(1,ie*7);H.x+=(Q-H.x)*Te,H.z+=(re-H.z)*Te;let ve=Se-H.yaw;ve=Math.atan2(Math.sin(ve),Math.cos(ve)),H.yaw+=ve*(le||xe?1:Math.min(1,ie*5))},A=new at,T=new k(0,1,0),R=new Xt,I=new k,E=new k(1,1,1),F=[],U=[];for(let H of s)if(H.sig){let ie=H.pts.at(-1),[le,G]=H.out,Z=ie[0]-le*7+G*(H.hw+1),ae=ie[1]-G*7-le*(H.hw+1),B=Math.atan2(-le,-G);F.push([Ht(Z,0,ae,B)]),U.push({E:H,x:Z-le*.25,z:ae-G*.25})}let X=new Tt({vertexColors:!0,roughness:.6});Vn(i,"signal",X,F,[[600,jt([{geo:new Ot(.08,.1,3.6,8),y:1.8,c:3817284},Pe(0,4.1,0,.42,1.25,.3,1316378),Pe(0,.4,0,.3,.8,.3,14198816)])]],{shadow:1});let K=new Dn(new Kt(.17,10,8),new Kn({toneMapped:!1}),U.length);K.frustumCulled=!1,U.forEach((H,ie)=>{K.setMatrixAt(ie,Ht(H.x,4.1,H.z)),K.setColorAt(ie,new qe(1,0,0))}),i.add(K);let O=new qe(4,.15,.08),L=new qe(.1,3,.9),Y=-9;for(let H=0;H<500;H++)p(.12,H*.12);for(let H of M)S(H,1,!0);return{edges:s,cars:M,update(H,ie,le){p(H,ie+60);let G={};for(let Z of y)G[Z]=[0,0];for(let Z of M){S(Z,H);let ae=Math.hypot(Z.x-le.x,le.y,Z.z-le.z);if(ae>3200)continue;let B=ae<160?0:1,j=w[Z.k][B],ee=G[Z.k][B]++;A.compose(I.set(Z.x,.08,Z.z),R.setFromAxisAngle(T,Z.yaw),E).toArray(j.instanceMatrix.array,ee*16),Z.c.toArray(j.instanceColor.array,ee*3)}for(let Z of y)for(let ae of[0,1]){let B=w[Z][ae];if(B.count=G[Z][ae],B.count)for(let j of[B.instanceMatrix,B.instanceColor])j.clearUpdateRanges(),j.addUpdateRange(0,B.count*j.itemSize),j.needsUpdate=!0}U.length&&ie-Y>.4&&(Y=ie,U.forEach((Z,ae)=>{let B=f(Z.E,ie+60);K.setColorAt(ae,B?L:O),K.setMatrixAt(ae,Ht(Z.x,B?3.72:4.48,Z.z))}),K.instanceColor.needsUpdate=K.instanceMatrix.needsUpdate=!0)}}}function nm(i,e,t,n){let s=[],r=[],a=[],o=[],c=[],l=[],h=_n(5),u=(m,_,v,w)=>{let b=v,p;for(let S=1;S<m.length;S++){let A=m[S-1],T=m[S];if(p=Math.hypot(T[0]-A[0],T[1]-A[1]),p<.001)continue;let R=[(T[0]-A[0])/p,(T[1]-A[1])/p];for(;b<p;)w(A[0]+R[0]*b,A[1]+R[1]*b,R),b+=_;b-=p}};for(let[m,_,,,v]of e.roads){let w=Dt(v),b=_/20,p=1;if(gs(m)&&u(w,m===3?38:31,12,(S,A,T)=>{p=-p;let R=b+.9,I=S+T[1]*R*p,E=A-T[0]*R*p;t(I,E)||(s.push([Ht(I,0,E,Math.atan2(-T[1]*p,T[0]*p))]),a.push(Ht(I-T[1]*p*2,.12,E+T[0]*p*2,0,13)))}),m===3||m===4||m===5){let S=null,A=h()<.5?1:-1,T=b+(m===3?1.9:.5);u(w,33,6,(R,I,E)=>{let F=R+E[1]*T*A,U=I-E[0]*T*A;if(t(F,U)){S=null;return}if(o.push([Ht(F,0,U,Math.atan2(E[0],E[1]))]),m>3&&o.length%2&&a.push(Ht(F,.12,U,0,8)),S)for(let[X,K]of[[8.3,-.7],[8.3,0],[8.3,.7],[6.4,.1],[6.2,.15],[5.9,.1]]){let O=null;for(let L=0;L<=5;L++){let Y=L/5,H=[S[0]+(F-S[0])*Y+E[1]*K,X-(X>7?2:3.4)*Y*(1-Y),S[1]+(U-S[1])*Y-E[0]*K];O&&c.push(...O,...H),O=H}}S=[F,U]})}(m===3||m===4||m===2)&&_<120&&u(w,1,h()*30,(S,A,T)=>{if(h()>(m===4?.05:.09))return;let R=h()<.5?1:-1,I=b-.5,E=S+T[1]*I*R,F=A-T[0]*I*R;l.push([Ht(E,.05,F,Math.atan2(T[1]*R,-T[0]*R)+(h()-.5)*.3),[12788778,1908516,15263456,2974376,3816770][h()*5|0]])})}let d=e.furn.street_lamp;for(let m=0;m<d.length;m+=2)r.push([Ht(d[m]/10,0,d[m+1]/10)]),a.push(Ht(d[m]/10,.12,d[m+1]/10,0,9));for(let m of e.water)if(m[0]===2){let _=Dt(m[1]);_.push(_[0]),u(_,24,5,(v,w,b)=>{let p=v+b[1]*1.7,S=w-b[0]*1.7;t(p,S)||n(p,S,.6)||(r.push([Ht(p,0,S)]),a.push(Ht(p,.12,S,0,8)))})}let f=Ki("lamp",{flood:0,roughness:.6,metalness:.3}),g=ms(16761466,7);Vn(i,"lampA",f,s,[[260,jt([{geo:new Ot(.06,.11,8.2,8),y:4.1,c:8225414},{geo:new Ot(.045,.045,2.2,6),y:8.4,z:1,rx:Lt/2-.2,c:8225414},Pe(0,8.6,2.1,.26,.12,.7,5922660),Pe(0,8.52,2.1,.2,.05,.56,g)])],[2600,jt([Pe(0,4.1,0,.14,8.2,.14,8225414),Pe(0,8.52,2,.34,.12,.7,g)])]]),Vn(i,"lampB",f,r,[[220,jt([Nr([[.2,0],[.2,.3],[.1,.4],[.07,2.9],[.14,3],[.05,3.1]],10,0,0,0,15262418),{geo:new Kt(.21,12,10),y:3.28,c:g},{geo:new on(.16,.3,8),y:3.6,c:13672512},{geo:new Fs(.13,.03,5,10).rotateX(Lt/2),y:2.2,c:13672512}])],[2200,jt([Pe(0,1.5,0,.12,3,.12,15262418),Pe(0,3.28,0,.36,.36,.36,g)])]]),Vn(i,"pole",new Tt({vertexColors:!0,roughness:.95}),o,[[900,jt([Pe(0,4.4,0,.24,8.8,.24,11051928),Pe(0,8.2,0,1.7,.12,.12,9078138),Pe(0,6.2,.02,.5,.5,.3,3356218)])]],{shadow:1});{let m=new vt;m.setAttribute("position",new it(c,3));let _=new Is(m,new ls({color:1382170,transparent:!0,opacity:.75}));i.add(_)}Vn(i,"parked",Ki("car",{paint:!0,flood:.06,roughness:.38,metalness:.25}),l,[[70,jt(em(!1))],[260,jt([Pe(0,.5,0,.28,.55,1.6,vn),Pe(0,.95,.45,.55,.1,.1,2105894)])]],{shadow:1});let M=new cn({transparent:!0,depthWrite:!1,blending:ka,uniforms:{night:bn.night},vertexShader:"varying vec2 v;varying float f;void main(){v=uv-.5;vec4 p=viewMatrix*instanceMatrix*vec4(position,1.);f=smoothstep(3000.,300.,-p.z);gl_Position=projectionMatrix*p;gl_Position.z-=.0006*gl_Position.w*0.+.02;}",fragmentShader:"uniform float night;varying vec2 v;varying float f;void main(){float r=length(v)*2.;gl_FragColor=vec4(vec3(1.,.6,.27)*pow(max(0.,1.-r),2.)*night*.23*(.35+.65*f),1.);}"}),y=new Yn(1,1).rotateX(-Lt/2),x=new Dn(y,M,a.length);return a.forEach((m,_)=>x.setMatrixAt(_,m.clone().scale(new k(1.6,1,1.6)))),x.frustumCulled=!1,x.renderOrder=3,i.add(x),{pools:x,count:{\u0444\u043E\u043D\u0430\u0440\u0438:s.length+r.length,\u0441\u0442\u043E\u043B\u0431\u044B:o.length,\u0441\u043A\u0443\u0442\u0435\u0440\u044B:l.length}}}function im(i,e,t,n=520){let s=[],r=_n(41),a=0;for(let[x,m,,,_]of e.roads){if(x>9||x===6)continue;let v=Dt(_),w=m/20,b=x>=7?3:x<=3?2:.6,p=[0];for(let A=1;A<v.length;A++)p.push(p[A-1]+Math.hypot(v[A][0]-v[A-1][0],v[A][1]-v[A-1][1]));let S=Math.hypot(v[0][0],v[0][1])<1e3?3:1;p.at(-1)>15&&s.push([a+=p.at(-1)*b*S,v,p,x>=7?0:w+.9])}let c=(x=>{let m=[];x.forEach(([v,w])=>{let b=v.geo.index?v.geo.index.count:v.geo.attributes.position.count;for(let p=0;p<b;p++)m.push(w)});let _=jt(x.map(v=>v[0]));return _.setAttribute("limb",new it(m,1)),_})([[Nr([[.19,.85],[.2,1],[.19,1.15],[.22,1.36],[.07,1.5]],9,0,0,0,16777215,{sz:.7}),0],[{geo:new Kt(.115,9,8),y:1.63,c:12881772},0],[{geo:new Kt(.125,9,8),y:1.67,z:-.03,c:1512207},0],...[-1,1].flatMap(x=>[[Pe(x*.09,.45,0,.13,.85,.15,2896962),x],[Pe(x*.26,1.13,0,.08,.55,.1,12881772),-x*.8]])]),l=Ki("people",{paint:!0,flood:.3,decay:4,roughness:.9}),h=l.onBeforeCompile;l.onBeforeCompile=x=>{h(x),x.vertexShader=`attribute float limb;
`+x.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position;{float sw=sin(time*5.6+instanceMatrix[3].x*.0+float(gl_InstanceID))*limb*.5;float pv=abs(limb)>.9?.88:1.4;if(abs(limb)>.1){transformed.z+=(pv-position.y)*sw;}}").replace("vec3 transformed=position;{","vec3 transformed=position;{")},l.customProgramCacheKey=()=>"people2";let u=new Dn(c,l,n),d=[],f=[15328474,8035520,12741210,3950166,14857308,7316103,12160952,15921902];u.frustumCulled=!1,u.castShadow=!0;for(let x=0;x<n;x++){let m=r()*a,_=0,v=s.length-1;for(;_<v;){let S=_+v>>1;s[S][0]<m?_=S+1:v=S}let[,w,b,p]=s[_];d.push({p:w,ls:b,o:(p+(r()-.5)*1.4)*(r()<.5?1:-1),s:r()*b.at(-1),v:(.9+r()*.6)*(r()<.5?1:-1),h:.9+r()*.15}),u.setColorAt(x,new qe(f[r()*f.length|0]))}i.add(u);let g=new at,M=new Map;for(let x of s){let[,m,_]=x;for(let v=0;v<m.length;v++){let w=Math.floor(m[v][0]/120)+":"+Math.floor(m[v][1]/120),b=M.get(w)||M.set(w,[]).get(w);b.at(-1)?.[0]!==x&&b.push([x,_[v]])}}let y=(x,m)=>{for(let _=0;_<6;_++){let v=Math.random()*6.283,w=25+Math.random()*230,b=M.get(Math.floor((m.x+Math.cos(v)*w)/120)+":"+Math.floor((m.z+Math.sin(v)*w)/120));if(!b)continue;let[p,S]=b[Math.random()*b.length|0];if(!(p[3]>3&&Math.random()<.3)){x.p=p[1],x.ls=p[2],x.o=(p[3]+(Math.random()-.5)*1.6)*(Math.random()<.5?1:-1),x.s=Math.max(0,Math.min(p[2].at(-1),S+(Math.random()-.5)*110));return}}};return{update(x,m){let _=0,v=m.y<160;for(let w of d){v&&w.x!==void 0&&Math.hypot(w.x-m.x,w.z-m.z)>330&&y(w,m);let b=w.ls.at(-1);w.s+=w.v*x,(w.s<0||w.s>b)&&(w.v=-w.v,w.s=Math.max(0,Math.min(b,w.s)),w.o=-w.o);let p=1;for(;p<w.ls.length-1&&w.ls[p]<w.s;)p++;let S=w.p[p-1],A=w.p[p],T=w.ls[p]-w.ls[p-1]||1,R=(w.s-w.ls[p-1])/T,I=(A[0]-S[0])/T,E=(A[1]-S[1])/T,F=Math.sign(w.v),U=w.x=S[0]+I*T*R+E*w.o,X=w.z=S[1]+E*T*R-I*w.o,K=Math.hypot(U-m.x,m.y-1,X-m.z)>420;g.copy(Ht(U,.05,X,Math.atan2(I*F,E*F),K||t(U,X)?0:w.h)),u.setMatrixAt(_++,g)}u.instanceMatrix.needsUpdate=!0}}}function sm(i,e){let n=document.createElement("canvas");n.width=2048,n.height=2048;let s=n.getContext("2d"),r=new Ls(n);r.colorSpace=Ct,r.anisotropy=8;let a=new Map,o=[];for(let[_,v,w,b,p,S]of e){let A=Math.round(v/35)+":"+Math.round(w/35),T=a.get(A)||0;if(T>2)continue;a.set(A,T+1);let R=Math.min(p/10,1.3+_.length*.24),I=Math.min(.95,R*.3),E=b/100;o.push({name:_,cat:S,x:v/10+Math.sin(E)*.16,z:w/10+Math.cos(E)*.16,y:3.25+T*.98,yaw:E,W:R,h:I,m:Ht(v/10+Math.sin(E)*.16,3.25+T*.98,w/10+Math.cos(E)*.16,E,R,I,.14)})}let c=[["#b3261e","#fff4d6"],["#0f5132","#f6f2df"],["#1d3557","#ffffff"],["#f3ead7","#3a2415"],["#e0a21b","#2a1a08"],["#16181d","#ffd27a"],["#ffffff","#b3261e"],["#5b2a6b","#ffe9c9"],["#0b7285","#ffffff"],["#fbf7ee","#14532d"]],l=_=>{let v=7;for(let w of _.name)v=v*31+w.charCodeAt(0)>>>0;return c[v%c.length]},h=Un(new Tt({roughness:.6}),"board",{fragment:{emissivemap_fragment:" totalEmissiveRadiance+=diffuseColor.rgb*night*.6;"}});Vn(i,"board",h,o.map(_=>[_.m,l(_)[0]]),[[650,new jn(1,1,1)]]);let u=new Yn(1,1).translate(0,0,.56),d=new An(new Float32Array(256),1);u.setAttribute("slot",d);let f=Un(new Tt({map:r,roughness:.55,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),"signs",{vert:`attribute float slot;
`,vertex:{uv_vertex:`#include <uv_vertex>
 vMapUv=(vec2(mod(slot,8.),floor(slot/8.))+uv*vec2(.99,.98)+.005)*vec2(.125,.03125);`},fragment:{emissivemap_fragment:" totalEmissiveRadiance+=diffuseColor.rgb*night*.75;"}}),g=new Dn(u,f,256);g.frustumCulled=!1,g.count=0,i.add(g);let M=new k(1e9,0,0),y=new Array(256).fill(null),x=new Map,m=(_,v)=>{let w=v%8*256,b=2048-(Math.floor(v/8)+1)*64,[p,S]=l(_);s.fillStyle=p,s.fillRect(w,b,256,64),s.strokeStyle=S,s.globalAlpha=.5,s.lineWidth=2,s.strokeRect(w+4,b+4,248,56),s.globalAlpha=1,s.fillStyle=S,s.textAlign="center",s.textBaseline="middle";let A=_.W/_.h/4,T=34;s.font=`600 ${T}px "Noto Sans Thai","Leelawadee UI",Tahoma,sans-serif`;let R=s.measureText(_.name).width/A;R>236&&(T=Math.max(11,T*236/R)),s.font=`600 ${T}px "Noto Sans Thai","Leelawadee UI",Tahoma,sans-serif`,s.save(),s.translate(w+128,b+33),s.scale(1/A,1),s.fillText(_.name,0,0,240*A),s.restore()};return{count:o.length,update(_){if(_.distanceTo(M)<10)return;M.copy(_);let v=[];for(let A of o){let T=(A.x-_.x)**2+(A.z-_.z)**2+_.y**2;T<28900&&v.push([T,A])}v.sort((A,T)=>A[0]-T[0]);let w=new Set(v.slice(0,256).map(A=>A[1])),b=!1;for(let A=0;A<256;A++)y[A]&&!w.has(y[A])&&(x.delete(y[A]),y[A]=null);let p=0;for(let A of w)if(!x.has(A)){for(;y[p];)p++;y[p]=A,x.set(A,p),m(A,p),b=!0}let S=0;y.forEach((A,T)=>{A&&(g.setMatrixAt(S,A.m),d.array[S++]=T)}),g.count=S,g.instanceMatrix.needsUpdate=d.needsUpdate=!0,b&&(r.needsUpdate=!0)}}}function rm(i,e=700){let t=jt([{geo:new Ot(.55,.42,1.25,10,1,!0),y:.6,c:16777215},{geo:new Kt(.55,10,5,0,7,0,Lt/2),y:1.2,sy:.5,c:16777215}]),n=_n(9),s=new Float32Array(e*4);for(let o=0;o<e;o++)s.set([n(),n(),n(),n()],o*4);t.setAttribute("q",new An(s,4));let r=new cn({side:It,transparent:!0,uniforms:{time:bn.time,night:bn.night,on:{value:0},c0:{value:new k(657,0,80)}},vertexShader:"attribute vec4 q;uniform float time,on;uniform vec3 c0;varying float y,f;void main(){float t=fract(q.z+time*.0052*(.7+.6*q.w));y=position.y;f=smoothstep(0.,.03,t)*(1.-smoothstep(.85,1.,t))*on;float R=30.+t*620.*(.35+q.y);float a=q.x*6.283;vec3 p=c0+vec3(cos(a)*R*.6*q.y+t*260.+sin(time*.2+q.x*40.)*5.,4.+t*430.*(.6+.6*q.w),sin(a)*R*.6-t*90.);gl_Position=projectionMatrix*viewMatrix*vec4(p+position*(1.15+t*1.2)*step(.01,f),1.);}",fragmentShader:"uniform float night;varying float y,f;void main(){gl_FragColor=vec4(mix(vec3(3.4,1.35,.3),vec3(1.5,.5,.12),clamp(y/1.5,0.,1.))*(.35+.65*night)*1.1,f*.96);}"}),a=new Dn(t,r,e);for(let o=0;o<e;o++)a.setMatrixAt(o,new at);return a.frustumCulled=!1,a.visible=!1,i.add(a),a}function am(i){let e=y=>new Sn(1,1,{type:hn,depthBuffer:!1,...y}),t=e({depthBuffer:!0,samples:4}),n=e(),s=e(),r=e(),a=e(),o=new Fi,c=new Vi(-1,1,1,-1,0,1),l=new Mt(new Yn(2,2));o.add(l),l.frustumCulled=!1;let h={src:{value:null},texel:{value:new ye},base:{value:t.texture},halo:{value:n.texture},wide:{value:r.texture},size:{value:new ye},expo:{value:1},cut:{value:1},warm:{value:0}},u=y=>new cn({uniforms:h,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v;uniform sampler2D src;uniform vec2 texel;"+y}),d=u("uniform float cut;void main(){vec3 c=min(texture2D(src,v).rgb,vec3(12.));float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(cut,cut*2.2,l),1.);}"),f=u("void main(){vec3 c=texture2D(src,v).rgb*.227;for(int i=-1;i<=1;i+=2){vec2 d=float(i)*texel;c+=.316*texture2D(src,v+d*1.385).rgb+.0705*texture2D(src,v+d*3.231).rgb;}gl_FragColor=vec4(c,1.);}"),g=u(`uniform sampler2D base,halo,wide;uniform vec2 size;uniform float expo,warm;
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 void main(){float r=length((v-.5)*size/size.y);vec3 c=texture2D(base,v).rgb+texture2D(halo,v).rgb*.35+texture2D(wide,v).rgb*.4;
 vec3 col=pow(aces(c*expo),vec3(1./2.2));float l=dot(col,vec3(.3,.59,.11));
 col=mix(vec3(l),col,1.08);col*=mix(vec3(.96,.98,1.05),vec3(1.05,1.,.93),smoothstep(.15,.8,l)*warm+(1.-warm)*.5);
 col*=1.-.26*smoothstep(.45,1.25,r);float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(col+(g-.5)*.008,1.);}`),M=(y,x,m,_=0,v=0)=>{h.src.value=x.texture,h.texel.value.set(_/x.width,v/x.height),l.material=y,i.setRenderTarget(m),i.render(o,c)};return{uniforms:h,raw:t,resize(y,x){h.size.value.set(y,x);for(let[m,_]of[[t,1],[n,3],[s,3],[r,9],[a,9]])m.setSize(Math.ceil(y/_),Math.ceil(x/_))},finish(){M(d,t,n),M(f,n,s,1),M(f,s,n,0,1),M(f,n,a,3),M(f,a,r,0,1),M(g,t,null)}}}var my=.0021,lo=1.7,ho=i=>i*i*(3-2*i),On=Zn.clamp;function om({cam:i,canvas:e,pad:t,wall:n,hit:s,box:r,tourPath:a,on:o}){let c=new Set,l=new k,h=new k,u=new k,d=new k,f=new wn(0,0,0,"YXZ"),g=matchMedia("(prefers-reduced-motion: reduce)").matches,M={mode:"fly",yaw:0,pitch:0,speed:1,tour:!1,locked:!1,paused:!1},y=null,x=0,m=0,_=null,v=()=>{f.setFromQuaternion(i.quaternion,"YXZ"),M.yaw=f.y,M.pitch=On(f.x,-1.5,1.5)},w=()=>i.rotation.set(M.pitch,M.yaw,0,"YXZ"),b=(O,L,Y)=>{y||M.tour||M.paused||(M.yaw-=O*Y,M.pitch=On(M.pitch-L*Y,-1.5,1.5))};M.lock=()=>{if(!(M.locked||M.paused||matchMedia("(pointer: coarse)").matches)){if(!e.requestPointerLock)return o.nolock();e.focus({preventScroll:!0});try{e.requestPointerLock()?.catch?.(()=>o.nolock())}catch{o.nolock()}}},document.addEventListener("pointerlockerror",()=>o.nolock()),M.unlock=()=>document.pointerLockElement&&document.exitPointerLock(),document.addEventListener("pointerlockchange",()=>{M.locked=document.pointerLockElement===e,M.locked||c.clear(),o.lock(M.locked)}),document.addEventListener("mousemove",O=>{M.locked&&Math.abs(O.movementX)<400&&Math.abs(O.movementY)<400&&b(O.movementX,O.movementY,my)}),e.addEventListener("pointerdown",O=>{M.cancel(),O.pointerType==="mouse"&&O.button===0&&M.lock(),_||(_={id:O.pointerId,x:O.clientX,y:O.clientY})}),addEventListener("pointermove",O=>{_?.id!==O.pointerId||M.locked||(b(O.clientX-_.x,O.clientY-_.y,.0042),_.x=O.clientX,_.y=O.clientY)});for(let O of["pointerup","pointercancel"])addEventListener(O,L=>{_?.id===L.pointerId&&(_=null)});e.addEventListener("wheel",O=>{O.preventDefault(),!(M.mode!=="fly"||M.paused)&&(M.speed=On(M.speed*(O.deltaY<0?1.2:1/1.2),.2,6),o.speed(M.speed))},{passive:!1});let p=/^(Key[WASDEQC]|Arrow\w+|Space|Shift\w+)$/,S=()=>/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName)||!!document.querySelector("dialog[open]");addEventListener("keydown",O=>{if(!(S()||M.paused||O.ctrlKey||O.metaKey||O.altKey))if(p.test(O.code)){if(document.activeElement?.tagName==="BUTTON"&&O.code==="Space")return;O.preventDefault(),c.add(O.code),/Shift/.test(O.code)||M.cancel()}else O.code==="KeyF"&&!O.repeat&&M.setMode(M.mode==="fly"?"walk":"fly")}),addEventListener("keyup",O=>c.delete(O.code)),addEventListener("blur",()=>c.clear()),M.cancel=()=>{y?.land||(y&&(y=null,v()),M.stopTour())},M.stopTour=()=>{M.tour&&(M.tour=!1,v(),o.tour(!1))},M.startTour=()=>{M.mode==="walk"&&M.setMode("fly"),y=null,M.tour=!0,x=0,o.tour(!0)};let A=(O,L)=>{let Y=Math.hypot(O.p0.x-O.p1.x,O.p0.z-O.p1.z);return O.p0.y+(O.p1.y-O.p0.y)*L+Math.sin(L*Math.PI)*Math.min(260,Y*.16)},T=O=>{let L=Math.hypot(O.p0.x-O.p1.x,O.p0.z-O.p1.z),Y=Math.ceil(L/1.5),H=0,ie=!1;for(let le=0;le<=Y;le++){let G=le/Y||0,Z=s(O.p0.x+(O.p1.x-O.p0.x)*G,O.p0.z+(O.p1.z-O.p0.z)*G,0);Z&&(H=Math.max(H,Z.h),A(O,G)<Z.h+1&&(ie=!0))}return ie&&(O.top=Math.max(H+4,O.p0.y,O.p1.y),O.sec=Math.max(O.sec,1.4)),O},R=(O,L,Y,H)=>{let ie=i.getWorldDirection(new k);y=T({p0:i.position.clone(),t0:i.position.clone().addScaledVector(ie,60),p1:new k(...O),t1:new k(...L),k:g?.999:0,sec:Y,land:H}),l.set(0,0,0)},I=O=>{M.mode=O,i.near=O==="walk"?.12:.5,i.updateProjectionMatrix(),m=0,o.mode(O)},E=([O,L,Y])=>{for(let H=0,ie;H<8&&(ie=s(O,Y,L-1.5));H++)L=ie.h+5;return[O,L,Y]};M.go=(O,L,Y=2.4)=>{O=E(O),M.stopTour(),M.mode==="walk"&&I("fly"),R(O,L,Y,!1)};let F=(O,L)=>{if(O=On(O,r[0]+2,r[2]-2),L=On(L,r[1]+2,r[3]-2),X(O,L))return[O,L];for(let Y=1;Y<90;Y+=1.5)for(let H=0;H<16;H++){let ie=O+Math.cos(H/2.546)*Y,le=L+Math.sin(H/2.546)*Y;if(X(ie,le))return[ie,le]}return[O,L]};M.land=(O,L,Y)=>{M.stopTour(),y=null;let[H,ie]=F(O,L),le=-Math.sin(M.yaw),G=-Math.cos(M.yaw),Z=Math.hypot(H-i.position.x,ie-i.position.z,i.position.y);I("walk"),R([H,lo,ie],[H+le*60,lo,ie+G*60],Y??On(.35+Z/260,.4,2),!0)},M.setMode=O=>{O===M.mode&&!y||(M.tour&&M.stopTour(),y&&(y=null,v()),O==="walk"?M.land(i.position.x,i.position.z):(I("fly"),l.y=14))},M.look=(O,L)=>{i.position.set(...O),i.lookAt(...L),v()};let U=[...Array(8)].map((O,L)=>[Math.cos(L*Math.PI/4)*.34,Math.sin(L*Math.PI/4)*.34]),X=(O,L)=>!n(O,L)&&!U.some(([Y,H])=>n(O+Y,L+H)),K=(O,L,Y)=>s(O,Y,L-.7);return M.move=O=>{let L=i.position;if(M.tour){let $=a.length;x+=O;let he=0,me=x;for(;me>a[he%$][2];)me-=a[he++%$][2];let W=xe=>a[(xe+$*9)%$],Q=me/W(he)[2],re=xe=>new hs([W(he-1)[xe],W(he)[xe],W(he+1)[xe],W(he+2)[xe]].map(Te=>new k(...Te)),!1,"centripetal").getPoint((1+ho(Q))/3);L.copy(re(0));let Se=s(L.x,L.z,L.y-6);Se&&(L.y=Se.h+6),i.lookAt(re(1));return}if(y){let $=y;$.k=Math.min(1,$.k+O/$.sec);let he=$.top?ho(On(($.k-.28)/.44,0,1)):ho($.k);L.lerpVectors($.p0,$.p1,he),L.y=$.top?$.k<.5?$.p0.y+($.top-$.p0.y)*ho(Math.min(1,$.k/.28)):$.top+($.p1.y-$.top)*ho(On(($.k-.72)/.28,0,1)):A($,he),d.lerpVectors($.t0,$.t1,he),d.distanceToSquared(L)>4&&i.lookAt(d),$.k>=1&&(y=null,v());return}w();let Y=(...$)=>$.some(he=>c.has(he))?1:0,H=Y("KeyW","ArrowUp")-Y("KeyS","ArrowDown")-t.y,ie=Y("KeyD","ArrowRight")-Y("KeyA","ArrowLeft")+t.x,le=Y("ShiftLeft","ShiftRight")||Math.hypot(t.x,t.y)>1.25,G=Math.sin(M.yaw),Z=Math.cos(M.yaw),ae=Math.max(1,Math.hypot(H,ie));if(M.mode==="walk"){if(h.set((-G*H+Z*ie)/ae,0,(-Z*H-G*ie)/ae).multiplyScalar(le?9:4),l.x+=(h.x-l.x)*(1-Math.exp(-O*14)),l.z+=(h.z-l.z)*(1-Math.exp(-O*14)),!X(L.x,L.z)){let[he,me]=F(L.x,L.z);L.x=he,L.z=me}let $=Math.max(1,Math.ceil(Math.hypot(l.x,l.z)*O/.2));for(let he=0;he<$;he++){let me=l.x*O/$,W=l.z*O/$;X(L.x+me,L.z)?L.x+=me:l.x=0,X(L.x,L.z+W)?L.z+=W:l.z=0}L.x=On(L.x,r[0],r[2]),L.z=On(L.z,r[1],r[3]),c.has("Space")&&L.y<=lo+.001&&(m=4.6),m-=13*O,L.y+=m*O,L.y<=lo&&(L.y=lo,m=0);return}let B=Y("Space","KeyE")-Y("KeyC","KeyQ"),j=On(L.y*.55,13,190)*M.speed*(le?3:1);u.set(-G*Math.cos(M.pitch),Math.sin(M.pitch),-Z*Math.cos(M.pitch)),h.copy(u).multiplyScalar(H).add(d.set(Z*ie,B,-G*ie)),h.lengthSq()>1&&h.normalize(),h.multiplyScalar(j),l.lerp(h,1-Math.exp(-O*7)),l.lengthSq()<1e-4&&l.set(0,0,0);let ee=K(L.x,L.y,L.z);ee&&(L.y=ee.h+1.2);let be=Math.min(24,Math.max(1,Math.ceil(l.length()*O/1.5)));for(let $=0;$<be;$++){let he=O/be;K(L.x+l.x*he,L.y,L.z)?l.x=0:L.x+=l.x*he,K(L.x,L.y,L.z+l.z*he)?l.z=0:L.z+=l.z*he,K(L.x,L.y+l.y*he,L.z)?l.y=0:L.y+=l.y*he}L.x=On(L.x,r[0]-500,r[2]+500),L.z=On(L.z,r[1]-500,r[3]+500),L.y=On(L.y,1.3,2200)},Object.assign(M,{free:F,ok:X,busy:()=>!!y})}var kr=["en","th","ru"],gy={title:["Chiang Mai 3D","\u0E40\u0E0A\u0E35\u0E22\u0E07\u0E43\u0E2B\u0E21\u0E48 3 \u0E21\u0E34\u0E15\u0E34","\u0427\u0438\u0430\u043D\u0433\u043C\u0430\u0439 3D"],city:["Chiang Mai","\u0E40\u0E0A\u0E35\u0E22\u0E07\u0E43\u0E2B\u0E21\u0E48","\u0427\u0438\u0430\u043D\u0433\u043C\u0430\u0439"],search:["Temple, caf\xE9, shop","\u0E27\u0E31\u0E14 \u0E04\u0E32\u0E40\u0E1F\u0E48 \u0E23\u0E49\u0E32\u0E19\u0E04\u0E49\u0E32","\u0425\u0440\u0430\u043C, \u043A\u0430\u0444\u0435, \u043C\u0430\u0433\u0430\u0437\u0438\u043D"],langs:["Language","\u0E20\u0E32\u0E29\u0E32","\u042F\u0437\u044B\u043A"],walk:["Walk","\u0E40\u0E14\u0E34\u0E19\u0E40\u0E17\u0E49\u0E32","\u041F\u0435\u0448\u043A\u043E\u043C"],tour:["Tour","\u0E1A\u0E34\u0E19\u0E0A\u0E21\u0E40\u0E21\u0E37\u0E2D\u0E07","\u041E\u0431\u043B\u0451\u0442"],lant:["Lanterns","\u0E42\u0E04\u0E21\u0E25\u0E2D\u0E22","\u0424\u043E\u043D\u0430\u0440\u0438\u043A\u0438"],names:["Labels","\u0E0A\u0E37\u0E48\u0E2D\u0E2A\u0E16\u0E32\u0E19\u0E17\u0E35\u0E48","\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u044F"],about:["Sources","\u0E41\u0E2B\u0E25\u0E48\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25","\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438"],close:["Close","\u0E1B\u0E34\u0E14","\u0417\u0430\u043A\u0440\u044B\u0442\u044C"],wiki:["Wikipedia article","\u0E2D\u0E48\u0E32\u0E19\u0E43\u0E19\u0E27\u0E34\u0E01\u0E34\u0E1E\u0E35\u0E40\u0E14\u0E35\u0E22","\u0421\u0442\u0430\u0442\u044C\u044F \u0432 \u0412\u0438\u043A\u0438\u043F\u0435\u0434\u0438\u0438"],day:["Day","\u0E01\u0E25\u0E32\u0E07\u0E27\u0E31\u0E19","\u0414\u0435\u043D\u044C"],sunset:["Sunset","\u0E1E\u0E23\u0E30\u0E2D\u0E32\u0E17\u0E34\u0E15\u0E22\u0E4C\u0E15\u0E01","\u0417\u0430\u043A\u0430\u0442"],evening:["Evening","\u0E04\u0E48\u0E33","\u0412\u0435\u0447\u0435\u0440"],time:["Time of day","\u0E40\u0E27\u0E25\u0E32\u0E02\u0E2D\u0E07\u0E27\u0E31\u0E19","\u0412\u0440\u0435\u043C\u044F \u0441\u0443\u0442\u043E\u043A"],places:["Places","\u0E2A\u0E16\u0E32\u0E19\u0E17\u0E35\u0E48","\u041C\u0435\u0441\u0442\u0430"],scene:["3D view of Chiang Mai","\u0E20\u0E32\u0E1E\u0E2A\u0E32\u0E21\u0E21\u0E34\u0E15\u0E34\u0E02\u0E2D\u0E07\u0E40\u0E0A\u0E35\u0E22\u0E07\u0E43\u0E2B\u0E21\u0E48","\u0422\u0440\u0451\u0445\u043C\u0435\u0440\u043D\u044B\u0439 \u0427\u0438\u0430\u043D\u0433\u043C\u0430\u0439"],openmap:["Open the full map","\u0E40\u0E1B\u0E34\u0E14\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48\u0E40\u0E15\u0E47\u0E21","\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u043E\u043B\u043D\u0443\u044E \u043A\u0430\u0440\u0442\u0443"],tab:["Tab: full map","Tab: \u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48\u0E40\u0E15\u0E47\u0E21","Tab: \u0432\u0441\u044F \u043A\u0430\u0440\u0442\u0430"],pad:["Movement joystick","\u0E08\u0E2D\u0E22\u0E2A\u0E15\u0E34\u0E4A\u0E01\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E17\u0E35\u0E48","\u0414\u0436\u043E\u0439\u0441\u0442\u0438\u043A \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F"],click:["Click the city, then look around with the mouse","\u0E04\u0E25\u0E34\u0E01\u0E17\u0E35\u0E48\u0E40\u0E21\u0E37\u0E2D\u0E07 \u0E41\u0E25\u0E49\u0E27\u0E43\u0E0A\u0E49\u0E40\u0E21\u0E32\u0E2A\u0E4C\u0E21\u0E2D\u0E07\u0E44\u0E1B\u0E23\u0E2D\u0E1A \u0E46","\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0433\u043E\u0440\u043E\u0434 \u0438 \u0441\u043C\u043E\u0442\u0440\u0438 \u043C\u044B\u0448\u044C\u044E"],swipe:["Drag a finger to look around","\u0E25\u0E32\u0E01\u0E19\u0E34\u0E49\u0E27\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E21\u0E2D\u0E07\u0E44\u0E1B\u0E23\u0E2D\u0E1A \u0E46","\u0412\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F"],drag:["Hold the mouse button and drag to look around","\u0E01\u0E14\u0E1B\u0E38\u0E48\u0E21\u0E40\u0E21\u0E32\u0E2A\u0E4C\u0E04\u0E49\u0E32\u0E07\u0E41\u0E25\u0E49\u0E27\u0E25\u0E32\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E21\u0E2D\u0E07\u0E44\u0E1B\u0E23\u0E2D\u0E1A \u0E46","\u0412\u0435\u0434\u0438 \u043C\u044B\u0448\u044C\u044E \u0441 \u0437\u0430\u0436\u0430\u0442\u043E\u0439 \u043A\u043D\u043E\u043F\u043A\u043E\u0439, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F"],touch:["Circle on the right: move. Finger on the screen: look","\u0E27\u0E07\u0E01\u0E25\u0E21\u0E14\u0E49\u0E32\u0E19\u0E02\u0E27\u0E32: \u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E17\u0E35\u0E48 \u0E25\u0E32\u0E01\u0E19\u0E34\u0E49\u0E27\u0E1A\u0E19\u0E08\u0E2D: \u0E21\u0E2D\u0E07\u0E23\u0E2D\u0E1A \u0E46","\u041A\u0440\u0443\u0433 \u0441\u043F\u0440\u0430\u0432\u0430: \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435. \u041F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443: \u0432\u0437\u0433\u043B\u044F\u0434"],keys:["<b>WASD</b> move, <b>Shift</b> faster","<b>WASD</b> \u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E17\u0E35\u0E48 <b>Shift</b> \u0E40\u0E23\u0E47\u0E27\u0E02\u0E36\u0E49\u0E19","<b>WASD</b> \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435, <b>Shift</b> \u0431\u044B\u0441\u0442\u0440\u0435\u0435"],inwalk:["<b>Space</b> jump, <b>F</b> fly","<b>Space</b> \u0E01\u0E23\u0E30\u0E42\u0E14\u0E14 <b>F</b> \u0E1A\u0E34\u0E19","<b>\u041F\u0440\u043E\u0431\u0435\u043B</b> \u043F\u0440\u044B\u0436\u043E\u043A, <b>F</b> \u0432\u0437\u043B\u0435\u0442\u0435\u0442\u044C"],infly:["<b>Space</b> up, <b>C</b> down, <b>wheel</b> speed, <b>F</b> land","<b>Space</b> \u0E02\u0E36\u0E49\u0E19 <b>C</b> \u0E25\u0E07 <b>\u0E25\u0E49\u0E2D\u0E40\u0E21\u0E32\u0E2A\u0E4C</b> \u0E04\u0E27\u0E32\u0E21\u0E40\u0E23\u0E47\u0E27 <b>F</b> \u0E25\u0E07\u0E1E\u0E37\u0E49\u0E19","<b>\u041F\u0440\u043E\u0431\u0435\u043B</b> \u0432\u044B\u0448\u0435, <b>C</b> \u043D\u0438\u0436\u0435, <b>\u043A\u043E\u043B\u0435\u0441\u043E</b> \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C, <b>F</b> \u043D\u0430 \u0437\u0435\u043C\u043B\u044E"],keys2:["<b>Tab</b> map, <b>Esc</b> free the cursor","<b>Tab</b> \u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48 <b>Esc</b> \u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E40\u0E21\u0E32\u0E2A\u0E4C","<b>Tab</b> \u043A\u0430\u0440\u0442\u0430, <b>Esc</b> \u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043A\u0443\u0440\u0441\u043E\u0440"],map:["Map","\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48","\u041A\u0430\u0440\u0442\u0430"],maphelp:["Click a place to go there. The wheel zooms.","\u0E04\u0E25\u0E34\u0E01\u0E2A\u0E16\u0E32\u0E19\u0E17\u0E35\u0E48\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E44\u0E1B\u0E17\u0E35\u0E48\u0E19\u0E31\u0E48\u0E19 \u0E2B\u0E21\u0E38\u0E19\u0E25\u0E49\u0E2D\u0E40\u0E21\u0E32\u0E2A\u0E4C\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E0B\u0E39\u0E21","\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043C\u0435\u0441\u0442\u043E, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u043F\u0430\u0441\u0442\u044C \u0442\u0443\u0434\u0430. \u041A\u043E\u043B\u0435\u0441\u043E \u043C\u0435\u043D\u044F\u0435\u0442 \u043C\u0430\u0441\u0448\u0442\u0430\u0431."],north:["N","\u0E19","\u0421"],none:["No such place in the data","\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E2A\u0E16\u0E32\u0E19\u0E17\u0E35\u0E48\u0E19\u0E35\u0E49\u0E43\u0E19\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25","\u0422\u0430\u043A\u043E\u0433\u043E \u043C\u0435\u0441\u0442\u0430 \u0432 \u0434\u0430\u043D\u043D\u044B\u0445 \u043D\u0435\u0442"],offline:["The description did not load: Wikipedia is unreachable.","\u0E42\u0E2B\u0E25\u0E14\u0E04\u0E33\u0E2D\u0E18\u0E34\u0E1A\u0E32\u0E22\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49: \u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E27\u0E34\u0E01\u0E34\u0E1E\u0E35\u0E40\u0E14\u0E35\u0E22\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08","\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u043E\u0441\u044C: \u043D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0412\u0438\u043A\u0438\u043F\u0435\u0434\u0438\u0435\u0439."],speed:["Speed","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E23\u0E47\u0E27","\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C"],fail:["Could not start: ","\u0E40\u0E23\u0E34\u0E48\u0E21\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08: ","\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C: "],l1:["Loading the map","\u0E01\u0E33\u0E25\u0E31\u0E07\u0E42\u0E2B\u0E25\u0E14\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48","\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u044E \u043A\u0430\u0440\u0442\u0443"],l2:["Building the sky and mountains","\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E17\u0E49\u0E2D\u0E07\u0E1F\u0E49\u0E32\u0E41\u0E25\u0E30\u0E20\u0E39\u0E40\u0E02\u0E32","\u0421\u0442\u0440\u043E\u044E \u043D\u0435\u0431\u043E \u0438 \u0433\u043E\u0440\u044B"],l3:["Placing the houses","\u0E01\u0E33\u0E25\u0E31\u0E07\u0E27\u0E32\u0E07\u0E1A\u0E49\u0E32\u0E19\u0E40\u0E23\u0E37\u0E2D\u0E19","\u0421\u0442\u0430\u0432\u043B\u044E \u0434\u043E\u043C\u0430"],l4:["Raising the temples","\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E27\u0E31\u0E14","\u0412\u043E\u0437\u0432\u043E\u0436\u0443 \u0445\u0440\u0430\u043C\u044B"],l5:["Planting the trees","\u0E01\u0E33\u0E25\u0E31\u0E07\u0E1B\u0E25\u0E39\u0E01\u0E15\u0E49\u0E19\u0E44\u0E21\u0E49","\u0421\u0430\u0436\u0430\u044E \u0434\u0435\u0440\u0435\u0432\u044C\u044F"],l6:["Letting out cars and people","\u0E01\u0E33\u0E25\u0E31\u0E07\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E23\u0E16\u0E41\u0E25\u0E30\u0E1C\u0E39\u0E49\u0E04\u0E19","\u0412\u044B\u043F\u0443\u0441\u043A\u0430\u044E \u043C\u0430\u0448\u0438\u043D\u044B \u0438 \u043B\u044E\u0434\u0435\u0439"]},xy=(()=>{try{return localStorage.getItem("lang")}catch{return null}})(),by=new URLSearchParams(location.search).get("lang"),Zi=[by,xy,...(navigator.languages||[navigator.language]).map(i=>i?.slice(0,2))].find(i=>kr.includes(i))||"en",cm=[],Xu=()=>Zi,_y=()=>kr.indexOf(Zi),Yt=i=>gy[i][_y()],zr=i=>cm.push(i),$i=i=>i[Zi]||i.en||i.th,Cl=i=>Zi==="th"?i[1]||i[0]:Zi==="ru"?vy[i[0]]||i[0]||i[1]:i[0]||i[1];function Ku(){document.documentElement.lang=Zi,document.title=Yt("title");for(let i of document.querySelectorAll("[data-i]"))i.innerHTML=Yt(i.dataset.i);for(let i of document.querySelectorAll("[data-a]"))i.setAttribute("aria-label",Yt(i.dataset.a));for(let i of document.querySelectorAll("[data-p]"))i.placeholder=Yt(i.dataset.p);for(let i of document.querySelectorAll("[data-lang]"))i.setAttribute("aria-pressed",i.dataset.lang===Zi)}function ju(i){if(!(!kr.includes(i)||i===Zi)){Zi=i;try{localStorage.setItem("lang",i)}catch{}Ku();for(let e of cm)e()}}var lm=i=>Object.fromEntries(i.trim().split(`
`).flatMap(e=>e.split(";")).map(e=>e.trim().split("="))),Yu=lm(`Chiang Mai=\u0427\u0438\u0430\u043D\u0433\u043C\u0430\u0439;Lanna Folklife Museum=\u041C\u0443\u0437\u0435\u0439 \u0431\u044B\u0442\u0430 \u041B\u0430\u043D\u043D\u044B;Wat Dok Ueang=\u0412\u0430\u0442 \u0414\u043E\u043A \u042B\u0430\u043D\u0433;Wat Santitham=\u0412\u0430\u0442 \u0421\u0430\u043D\u0442\u0438\u0442\u0445\u0430\u043C;Wat Loi Khro=\u0412\u0430\u0442 \u041B\u043E\u0439 \u041A\u0445\u0440\u043E;Wat Chiang Yuen=\u0412\u0430\u0442 \u0427\u0438\u0430\u043D\u0433 \u042E\u043D;Wat Chet Yot=\u0412\u0430\u0442 \u0427\u0435\u0442 \u0419\u043E\u0442;Wat Suan Dok=\u0412\u0430\u0442 \u0421\u0443\u0430\u043D \u0414\u043E\u043A;Ban Ho Mosque=\u041C\u0435\u0447\u0435\u0442\u044C \u0411\u0430\u043D \u0425\u043E
Chang Khlan=\u0427\u0430\u043D\u0433 \u041A\u0445\u043B\u0430\u043D;Chang Phueak=\u0427\u0430\u043D\u0433 \u041F\u0445\u044B\u0430\u043A;Chiang Mai Night Bazaar=\u041D\u043E\u0447\u043D\u043E\u0439 \u0431\u0430\u0437\u0430\u0440;Montfort College=\u041A\u043E\u043B\u043B\u0435\u0434\u0436 \u041C\u043E\u043D\u0444\u043E\u0440;Faculty of Medicine, Chiang Mai University=\u041C\u0435\u0434\u0438\u0446\u0438\u043D\u0441\u043A\u0438\u0439 \u0444\u0430\u043A\u0443\u043B\u044C\u0442\u0435\u0442 \u0427\u0438\u0430\u043D\u0433\u043C\u0430\u0439\u0441\u043A\u043E\u0433\u043E \u0443\u043D\u0438\u0432\u0435\u0440\u0441\u0438\u0442\u0435\u0442\u0430;Tha Phae Gate=\u0412\u043E\u0440\u043E\u0442\u0430 \u0422\u0445\u0430 \u041F\u0445\u044D;Wat Hua Fai=\u0412\u0430\u0442 \u0425\u0443\u0430 \u0424\u0430\u0439;Wat Chiang Chom=\u0412\u0430\u0442 \u0427\u0438\u0430\u043D\u0433 \u0427\u043E\u043C;Wat U Sai Kham=\u0412\u0430\u0442 \u0423 \u0421\u0430\u0439 \u041A\u0445\u0430\u043C;Wat Nantharam=\u0412\u0430\u0442 \u041D\u0430\u043D\u0442\u0445\u0430\u0440\u0430\u043C
Wat Phuak Pia=\u0412\u0430\u0442 \u041F\u0445\u0443\u0430\u043A \u041F\u0438\u0430;Wat That Kham=\u0412\u0430\u0442 \u0422\u0445\u0430\u0442 \u041A\u0445\u0430\u043C;Wat Muen Ngoen Kong=\u0412\u0430\u0442 \u041C\u044B\u043D \u041D\u0433\u044B\u043D \u041A\u043E\u043D\u0433;Wat Methang=\u0412\u0430\u0442 \u041C\u0435\u0442\u0445\u0430\u043D\u0433;Chang Phueak Monument=\u041F\u0430\u043C\u044F\u0442\u043D\u0438\u043A \u0431\u0435\u043B\u044B\u043C \u0441\u043B\u043E\u043D\u0430\u043C;Chiang Mai Philatelic Museum=\u041C\u0443\u0437\u0435\u0439 \u043F\u043E\u0447\u0442\u043E\u0432\u044B\u0445 \u043C\u0430\u0440\u043E\u043A;Wat Phra Khru=\u0412\u0430\u0442 \u041F\u0445\u0440\u0430 \u041A\u0445\u0440\u0443;Wat Dok Kham=\u0412\u0430\u0442 \u0414\u043E\u043A \u041A\u0445\u0430\u043C;Wat Lok Moli=\u0412\u0430\u0442 \u041B\u043E\u043A \u041C\u043E\u043B\u0438;Wat Buppharam=\u0412\u0430\u0442 \u0411\u0443\u043F\u043F\u0445\u0430\u0440\u0430\u043C
Chiang Mai Rajabhat University=\u0423\u043D\u0438\u0432\u0435\u0440\u0441\u0438\u0442\u0435\u0442 \u0420\u0430\u0434\u0436\u0430\u0431\u0445\u0430\u0442;Wat Chedi Luang=\u0412\u0430\u0442 \u0427\u0435\u0434\u0438 \u041B\u0443\u0430\u043D\u0433;Wat Chiang Man=\u0412\u0430\u0442 \u0427\u0438\u0430\u043D\u0433 \u041C\u0430\u043D;Chiang Mai National Museum=\u041D\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u043C\u0443\u0437\u0435\u0439;Wat Phra Sing=\u0412\u0430\u0442 \u041F\u0445\u0440\u0430 \u0421\u0438\u043D\u0433;Three Kings Monument, Chiang Mai=\u041F\u0430\u043C\u044F\u0442\u043D\u0438\u043A \u0442\u0440\u0451\u043C \u043A\u043E\u0440\u043E\u043B\u044F\u043C;Wat Ket Karam=\u0412\u0430\u0442 \u041A\u0435\u0442 \u041A\u0430\u0440\u0430\u043C;Kad Suan Kaew=\u041A\u0430\u0434 \u0421\u0443\u0430\u043D \u041A\u044D\u0443;Maharaj Nakorn Chiang Mai Hospital=\u0411\u043E\u043B\u044C\u043D\u0438\u0446\u0430 \u041C\u0430\u0445\u0430\u0440\u0430\u0442
Yupparaj Wittayalai School=\u0428\u043A\u043E\u043B\u0430 \u042E\u043F\u043F\u0445\u0430\u0440\u0430\u0442;Wat Chet Lin=\u0412\u0430\u0442 \u0427\u0435\u0442 \u041B\u0438\u043D;Buak Hard Public Park=\u041F\u0430\u0440\u043A \u0411\u0443\u0430\u043A \u0425\u0430\u0442;Wat Duang Di=\u0412\u0430\u0442 \u0414\u0443\u0430\u043D\u0433 \u0414\u0438;Wat Panping=\u0412\u0430\u0442 \u041F\u0430\u043D \u041F\u0438\u043D\u0433;Wat Lamchang=\u0412\u0430\u0442 \u041B\u0430\u043C \u0427\u0430\u043D\u0433;Wat Chaisi Phum=\u0412\u0430\u0442 \u0427\u0430\u0439 \u0421\u0438 \u041F\u0445\u0443\u043C;Wat Chomphu=\u0412\u0430\u0442 \u0427\u043E\u043C\u043F\u0445\u0443;Wat Muen Tum=\u0412\u0430\u0442 \u041C\u044B\u043D \u0422\u0443\u043C;Wat Phan On=\u0412\u0430\u0442 \u041F\u0445\u0430\u043D \u041E\u043D;Wat Samphao=\u0412\u0430\u0442 \u0421\u0430\u043C\u043F\u0445\u0430\u043E
Wat Umong Maha Therachan=\u0412\u0430\u0442 \u0423\u043C\u043E\u043D\u0433 \u041C\u0430\u0445\u0430 \u0422\u0445\u0435\u0440\u0430\u0447\u0430\u043D;Wat Inthakin Sadue Muang=\u0412\u0430\u0442 \u0418\u043D\u0442\u0445\u0430\u043A\u0438\u043D;Wat Saen Mueang Ma Luang=\u0412\u0430\u0442 \u0421\u044D\u043D \u041C\u044B\u0430\u043D\u0433 \u041C\u0430;Wat Mo Kham Tuang=\u0412\u0430\u0442 \u041C\u043E \u041A\u0445\u0430\u043C \u0422\u0443\u0430\u043D\u0433;Wat Khuan Khama=\u0412\u0430\u0442 \u041A\u0445\u0443\u0430\u043D \u041A\u0445\u0430\u043C\u0430;Wat Ratcha Monthian=\u0412\u0430\u0442 \u0420\u0430\u0442\u0447\u0430 \u041C\u043E\u043D\u0442\u0445\u0438\u0430\u043D;Wat Pha Bong=\u0412\u0430\u0442 \u041F\u0445\u0430 \u0411\u043E\u043D\u0433;Wat Si Koet=\u0412\u0430\u0442 \u0421\u0438 \u041A\u044B\u0442;Wat Muen Lan=\u0412\u0430\u0442 \u041C\u044B\u043D \u041B\u0430\u043D
Wat Tung Yu=\u0412\u0430\u0442 \u0422\u0445\u0443\u043D\u0433 \u042E;Wat Pa Phrao Nai=\u0412\u0430\u0442 \u041F\u0430 \u041F\u0445\u0440\u0430\u043E \u041D\u0430\u0439;Wat Chai Prakiat=\u0412\u0430\u0442 \u0427\u0430\u0439 \u041F\u0445\u0440\u0430 \u041A\u0438\u0430\u0442;Wat Yang Kuang=\u0412\u0430\u0442 \u042F\u043D\u0433 \u041A\u0443\u0430\u043D\u0433;Wat Pan Sao=\u0412\u0430\u0442 \u041F\u0430\u043D \u0421\u0430\u043E;Wat Prasat=\u0412\u0430\u0442 \u041F\u0440\u0430\u0441\u0430\u0442;Wat Phuak Taem=\u0412\u0430\u0442 \u041F\u0445\u0443\u0430\u043A \u0422\u044D\u043C;Wat Phuak Hong=\u0412\u0430\u0442 \u041F\u0445\u0443\u0430\u043A \u0425\u043E\u043D\u0433;Wat Phan Tao=\u0412\u0430\u0442 \u041F\u0445\u0430\u043D \u0422\u0430\u043E;Warorot Market=\u0420\u044B\u043D\u043E\u043A \u0412\u0430\u0440\u043E\u0440\u043E\u0442;Wat Chang Taem=\u0412\u0430\u0442 \u0427\u0430\u043D\u0433 \u0422\u044D\u043C
Wat Sai Mun Myanmar=\u0412\u0430\u0442 \u0421\u0430\u0439 \u041C\u0443\u043D \u041C\u044C\u044F\u043D\u043C\u0430;Wat Sai Mun Mueang=\u0412\u0430\u0442 \u0421\u0430\u0439 \u041C\u0443\u043D \u041C\u044B\u0430\u043D\u0433;Wat Up Khut=\u0412\u0430\u0442 \u0423\u043F \u041A\u0445\u0443\u0442;Wat Ku Tao=\u0412\u0430\u0442 \u041A\u0443 \u0422\u0430\u043E;Wat Saen Fang=\u0412\u0430\u0442 \u0421\u044D\u043D \u0424\u0430\u043D\u0433;Khlong Mae Kha=\u041A\u0430\u043D\u0430\u043B \u041C\u044D \u041A\u0445\u0430;Wat Si Suphan=\u0412\u0430\u0442 \u0421\u0438 \u0421\u0443\u043F\u0445\u0430\u043D;Wat Muang Mang=\u0412\u0430\u0442 \u041C\u044B\u0430\u043D\u0433 \u041C\u0430\u043D\u0433;Wat Pa Pao=\u0412\u0430\u0442 \u041F\u0430 \u041F\u0430\u043E;Wat Fon Soi=\u0412\u0430\u0442 \u0424\u043E\u043D \u0421\u043E\u0439;Wat Chang Khong=\u0412\u0430\u0442 \u0427\u0430\u043D\u0433 \u041A\u0445\u043E\u043D\u0433
Wat Chetawan=\u0412\u0430\u0442 \u0427\u0435\u0442\u0430\u0432\u0430\u043D;Wat Muen San=\u0412\u0430\u0442 \u041C\u044B\u043D \u0421\u0430\u043D;Wat Dap Phai=\u0412\u0430\u0442 \u0414\u0430\u043F \u041F\u0445\u0430\u0439;Wat Phan Waen=\u0412\u0430\u0442 \u041F\u0445\u0430\u043D \u0412\u044D\u043D;Wat Mahawan=\u0412\u0430\u0442 \u041C\u0430\u0445\u0430\u0432\u0430\u043D;Wat Phra Chao Mengrai=\u0412\u0430\u0442 \u041F\u0445\u0440\u0430 \u0427\u0430\u043E \u041C\u0435\u043D\u0433\u0440\u0430\u0439;Chedi Kiew=\u0427\u0435\u0434\u0438 \u041A\u0438\u0443;Wat Yang Guang=\u0412\u0430\u0442 \u042F\u043D\u0433 \u041A\u0443\u0430\u043D\u0433;MAYA Lifestyle Shopping Center=\u0422\u043E\u0440\u0433\u043E\u0432\u044B\u0439 \u0446\u0435\u043D\u0442\u0440 Maya
Suan Dok Gate=\u0412\u043E\u0440\u043E\u0442\u0430 \u0421\u0443\u0430\u043D \u0414\u043E\u043A;Saen Pung Gate=\u0412\u043E\u0440\u043E\u0442\u0430 \u0421\u044D\u043D \u041F\u0443\u043D\u0433;Chiang Mai Gate=\u0412\u043E\u0440\u043E\u0442\u0430 \u0427\u0438\u0430\u043D\u0433\u043C\u0430\u0439;Chang Phueak Gate=\u0412\u043E\u0440\u043E\u0442\u0430 \u0427\u0430\u043D\u0433 \u041F\u0445\u044B\u0430\u043A`),hm={"Suan Dok Gate":"\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E2A\u0E27\u0E19\u0E14\u0E2D\u0E01","Saen Pung Gate":"\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E41\u0E2A\u0E19\u0E1B\u0E38\u0E07","Chiang Mai Gate":"\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E40\u0E0A\u0E35\u0E22\u0E07\u0E43\u0E2B\u0E21\u0E48","Chang Phueak Gate":"\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E0A\u0E49\u0E32\u0E07\u0E40\u0E1C\u0E37\u0E2D\u0E01"},vy=lm(`Photharam Road=\u041F\u0445\u043E\u0442\u0445\u0430\u0440\u0430\u043C;Super Highway=\u0421\u0443\u043F\u0435\u0440-\u0445\u0430\u0439\u0432\u0435\u0439;Huaykaew Road=\u0425\u0443\u0430\u0439 \u041A\u044D\u0443;Ratchaphruek Road=\u0420\u0430\u0442\u0447\u0430\u043F\u0445\u0440\u044B\u043A;Sirimangkalajarn Road=\u0421\u0438\u0440\u0438\u043C\u0430\u043D\u0433\u043A\u0430\u043B\u0430\u0447\u0430\u043D;Nimmanhaeminda Road=\u041D\u0438\u043C\u043C\u0430\u043D\u0445\u044D\u043C\u0438\u043D;Khlong Chonlaprathan Road=\u041A\u0445\u043B\u043E\u043D\u0433 \u0427\u043E\u043D\u043B\u0430\u043F\u0440\u0430\u0442\u0445\u0430\u043D;Suthep Road=\u0421\u0443\u0442\u0445\u0435\u043F;Bun Rueang Rit Road=\u0411\u0443\u043D \u0420\u044B\u0430\u043D\u0433 \u0420\u0438\u0442;Mani Noppharat Road=\u041C\u0430\u043D\u0438 \u041D\u043E\u043F\u0445\u0430\u0440\u0430\u0442;Sri Poom Road=\u0421\u0438 \u041F\u0445\u0443\u043C
Arak Road=\u0410\u0440\u0430\u043A;Intrawarorot Road=\u0418\u043D\u0442\u0445\u0430\u0432\u0430\u0440\u043E\u0440\u043E\u0442;Ratchamanka Road=\u0420\u0430\u0442\u0447\u0430\u043C\u0430\u043D\u043A\u0445\u0430;Mahidon Road=\u041C\u0430\u0445\u0438\u0434\u043E\u043D;Chang Lo Road=\u0427\u0430\u043D\u0433 \u041B\u043E;Bumrung Buri Road=\u0411\u0430\u043C\u0440\u0443\u043D\u0433 \u0411\u0443\u0440\u0438;Haiya Road=\u0425\u0430\u0439\u044F;Wua Lai Road=\u0412\u0443\u0430 \u041B\u0430\u0439;Airport Road=\u0410\u044D\u0440\u043E\u043F\u043E\u0440\u0442;Nantaram Road=\u041D\u0430\u043D\u0442\u0445\u0430\u0440\u0430\u043C;Thipphanet Road=\u0422\u0445\u0438\u043F\u0445\u0430\u043D\u0435\u0442;Singharat Road=\u0421\u0438\u043D\u0433\u0445\u0430\u0440\u0430\u0442;Wiang Kaew Road=\u0412\u0438\u0435\u043D\u0433 \u041A\u044D\u0443;Samlan Road=\u0421\u0430\u043C\u043B\u0430\u043D
Rachadamnoen Road=\u0420\u0430\u0442\u0447\u0430\u0434\u0430\u043C\u043D\u044B\u043D;Ratvithi Road=\u0420\u0430\u0442\u0447\u0430\u0432\u0438\u0442\u0445\u0438;Changpuak Road=\u0427\u0430\u043D\u0433 \u041F\u0445\u044B\u0430\u043A;Prapokkloa Road=\u041F\u0445\u0440\u0430 \u041F\u043E\u043A\u043A\u043B\u043E;Suriyawongse road=\u0421\u0443\u0440\u0438\u044F\u0432\u043E\u043D\u0433;Suriyawong=\u0421\u0443\u0440\u0438\u044F\u0432\u043E\u043D\u0433;Ratchaphakhinai Road=\u0420\u0430\u0442\u0447\u0430\u043F\u0445\u0430\u043A\u0445\u0438\u043D\u0430\u0439;Sanamkila Road=\u0421\u0430\u043D\u0430\u043C \u041A\u0438\u043B\u0430;Ragaeng Road=\u0420\u0430\u043A\u044D\u043D\u0433;Pracha Sampan Road=\u041F\u0440\u0430\u0447\u0430 \u0421\u0430\u043C\u043F\u0445\u0430\u043D;Changklan Road=\u0427\u0430\u043D\u0433 \u041A\u0445\u043B\u0430\u043D;Charoenprated Road=\u0427\u0430\u0440\u043E\u0435\u043D \u041F\u0440\u0430\u0442\u0445\u0435\u0442;Sridornchai road=\u0421\u0438 \u0414\u043E\u043D \u0427\u0430\u0439
Loi Kroh Road=\u041B\u043E\u0439 \u041A\u0445\u0440\u043E;Changmoi Tudmai Road=\u0427\u0430\u043D\u0433 \u041C\u043E\u0439 \u0422\u0430\u0442 \u041C\u0430\u0439;Thapae Road=\u0422\u0445\u0430 \u041F\u0445\u044D;Wichayanon Road=\u0412\u0438\u0447\u0430\u044F\u043D\u043E\u043D;Chang Moi Road=\u0427\u0430\u043D\u0433 \u041C\u043E\u0439;Charoenrat Road=\u0427\u0430\u0440\u043E\u0435\u043D \u0420\u0430\u0442;Nakornping Bridge=\u041C\u043E\u0441\u0442 \u041D\u0430\u043A\u0445\u043E\u043D \u041F\u0438\u043D\u0433;Wang Singh Kham Road=\u0412\u0430\u043D\u0433 \u0421\u0438\u043D\u0433 \u041A\u0445\u0430\u043C;Ratchawong Road=\u0420\u0430\u0442\u0447\u0430\u0432\u043E\u043D\u0433;Muang Samut Road=\u041C\u044B\u0430\u043D\u0433 \u0421\u0430\u043C\u0443\u0442;Taiwang Road=\u0422\u0445\u0430\u0439 \u0412\u0430\u043D\u0433;Assadathorn Road=\u0410\u0442\u0441\u0430\u0434\u0430\u0442\u0445\u043E\u043D
Moon Muang Road=\u041C\u0443\u043D \u041C\u044B\u0430\u043D\u0433;Chayiaphoom Road=\u0427\u0430\u0439\u044F\u043F\u0445\u0443\u043C;Kotchasarn Road=\u041A\u0445\u043E\u0442\u0447\u0430\u0441\u0430\u043D;Rattanakosin Road=\u0420\u0430\u0442\u0442\u0430\u043D\u0430\u043A\u043E\u0441\u0438\u043D;Srimongkol Road=\u0421\u0438 \u041C\u043E\u043D\u0433\u043A\u0445\u043E\u043D;Hassadhisawee Road=\u0425\u0430\u0442\u0441\u0430\u0434\u0438\u0441\u0435\u0432\u0438;Kaewnawarat Road=\u041A\u044D\u0443 \u041D\u0430\u0432\u0430\u0440\u0430\u0442;Praisanee Road=\u041F\u0440\u0430\u0439\u0441\u0430\u043D\u0438`);var Gr=400,Cn={land:"#2a211b",green:"#3c5232",yard:"#4b3a28",water:"#3f8696",house:"#6b5545",road:"#a58c6c",big:"#e2c594",wall:"#d2764a",temple:"#f0b64a",text:"#fdf3e1",dim:"#cdb897"};function um(i,{places:e,shops:t,player:n,cars:s,pick:r,go:a}){let[o,c,l,h]=i.box,u=new Map,d={green:new Path2D,yard:new Path2D,water:new Path2D,wall:new Path2D},f=(B,j)=>{j.forEach((ee,be)=>be?B.lineTo(...ee):B.moveTo(...ee)),B.closePath()},g=(B,j)=>{let ee=Math.floor(B/Gr),be=Math.floor(j/Gr),$=ee+":"+be;return u.get($)||u.set($,{x0:ee*Gr,z0:be*Gr,x1:(ee+1)*Gr,z1:(be+1)*Gr,house:new Path2D,temple:new Path2D,r:[new Path2D,new Path2D,new Path2D,new Path2D]}).get($)};for(let B of i.greens)f(d.green,Dt(B[1]));for(let B of i.yards)f(d.yard,Dt(B));for(let B of i.water)for(let j of B.slice(1))f(d.water,Dt(j));for(let B of i.walls)f(d.wall,Dt(B[1]));for(let B of i.buildings){let j=Dt(B[5]);f(g(...j[0]).house,j)}let M=(B,j,ee,be,$)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([he,me])=>[B+(he*ee*Math.cos($)-me*be*Math.sin($))/2,j+(he*ee*Math.sin($)+me*be*Math.cos($))/2]);for(let B of i.temples)f(g(B[0]/10,B[1]/10).temple,M(B[0]/10,B[1]/10,B[2]/10,B[3]/10,B[4]/1e3));for(let B of i.chedis)f(g(B[0]/10,B[1]/10).temple,M(B[0]/10,B[1]/10,B[2]/10,B[2]/10,B[4]/1e3));f(g(219.8,-607.7).temple,M(219.8,-607.7,11,11,0));let y=[];for(let[B,j,,ee,be]of i.roads){let $=Dt(be),he=B<=3?3:B<=5||B===13?2:B===6?1:0,me=g(...$[0]),W=me.r[he];for(let[Q,re]of $)me.x0=Math.min(me.x0,Q),me.x1=Math.max(me.x1,Q),me.z0=Math.min(me.z0,re),me.z1=Math.max(me.z1,re);if($.forEach((Q,re)=>re?W.lineTo(...Q):W.moveTo(...Q)),ee>=0&&he>1){let Q=0;for(let ve=1;ve<$.length;ve++)Q+=Math.hypot($[ve][0]-$[ve-1][0],$[ve][1]-$[ve-1][1]);let re=Math.max(1,$.length>>1),Se=$[re-1],xe=$[re],Te=Math.atan2(xe[1]-Se[1],xe[0]-Se[0]);Math.abs(Te)>Math.PI/2&&(Te+=Math.PI),y.push({n:i.names[ee],x:(Se[0]+xe[0])/2,z:(Se[1]+xe[1])/2,t:Te,g:he,l:Q})}}y.sort((B,j)=>j.g-B.g||j.l-B.l);function x(B,j,ee,be,$,he){B.fillStyle=Cn.land,B.fillRect(o,c,l-o,h-c),B.fillStyle=Cn.green,B.fill(d.green),B.fillStyle=Cn.yard,B.fill(d.yard),B.fillStyle=Cn.water,B.fill(d.water,"evenodd"),B.lineCap=B.lineJoin="round";let me=[...u.values()].filter(re=>re.x0<$+120&&re.x1>ee-120&&re.z0<he+120&&re.z1>be-120),W=[1.6,3.4,5.4,11],Q=[0,.5,.9,1.8];for(let re=0;re<4;re++)if(!(!re&&j<1)){B.strokeStyle=re===3?Cn.big:Cn.road,B.globalAlpha=re===0?.55:re===1?.6:.9,B.lineWidth=Math.max(W[re],Q[re]/j);for(let Se of me)B.stroke(Se.r[re])}B.globalAlpha=1,B.fillStyle=Cn.house;for(let re of me)B.fill(re.house);B.fillStyle=Cn.temple;for(let re of me)B.fill(re.temple);B.fillStyle=Cn.wall,B.strokeStyle=Cn.wall,B.lineWidth=1.5/j,B.fill(d.wall),B.stroke(d.wall)}let m=.75,_=document.createElement("canvas");_.width=(l-o)*m,_.height=(h-c)*m;{let B=_.getContext("2d");B.setTransform(m,0,0,m,-o*m,-c*m),x(B,m,o,c,l,h)}let v=(B,j)=>{B.beginPath(),B.moveTo(0,-9*j),B.lineTo(6.5*j,7*j),B.lineTo(0,3.5*j),B.lineTo(-6.5*j,7*j),B.closePath(),B.fillStyle="#fff",B.strokeStyle="#1c100c",B.lineWidth=2*j,B.stroke(),B.fill()},w=document.querySelector("#mini canvas"),b=w.getContext("2d"),p=.5,S=e.filter(B=>B.rank>=1.5);function A(){let B=w.clientWidth,j=Math.min(2,devicePixelRatio||1),ee=Math.round(B*j);if(!ee)return;w.width!==ee&&(w.width=w.height=ee);let be=n(),$=Math.max(.07,Math.min(.55,.62/(1+be.y/90)));p+=($-p)*.12;let he=p*j;b.setTransform(1,0,0,1,0,0),b.fillStyle="#1c1511",b.fillRect(0,0,ee,ee),b.translate(ee/2,ee/2),b.rotate(be.yaw),b.scale(he,he),b.translate(-be.x,-be.z),b.imageSmoothingQuality="high",b.drawImage(_,o,c,l-o,h-c);let me=ee/2/he;if(p>.2){for(let Te of s)if(Math.abs(Te.x-be.x)<me&&Math.abs(Te.z-be.z)<me){b.fillStyle=Te.k==="songthaew"?"#ff5a4a":"#fff";let ve=2.6/he*j*.5;b.fillRect(Te.x-ve,Te.z-ve,2*ve,2*ve)}}let W=Math.cos(be.yaw),Q=Math.sin(be.yaw),re=(Te,ve)=>{let ke=(Te-be.x)*he,Re=(ve-be.z)*he;return[ee/2+ke*W-Re*Q,ee/2+ke*Q+Re*W]};b.setTransform(1,0,0,1,0,0);for(let Te of S){let[ve,ke]=re(Te.x,Te.z);Math.hypot(ve-ee/2,ke-ee/2)>ee/2||(b.beginPath(),b.arc(ve,ke,3.4*j,0,7),b.fillStyle=Cn.temple,b.fill(),b.lineWidth=1.2*j,b.strokeStyle="#1c100c",b.stroke())}b.translate(ee/2,ee/2);let Se=b.createRadialGradient(0,0,0,0,0,ee*.34);Se.addColorStop(0,"rgba(255,240,205,.5)"),Se.addColorStop(1,"rgba(255,240,205,0)"),b.fillStyle=Se,b.beginPath(),b.moveTo(0,0),b.arc(0,0,ee*.34,-Math.PI/2-.72,-Math.PI/2+.72),b.fill(),v(b,j*.95);let xe=ee/2-13*j;b.font=`700 ${13*j}px "Segoe UI",sans-serif`,b.textAlign="center",b.textBaseline="middle",b.lineWidth=4*j,b.strokeStyle="#1c100c",b.strokeText(Yt("north"),Q*xe,-W*xe),b.fillStyle=Cn.text,b.fillText(Yt("north"),Q*xe,-W*xe)}let T=document.querySelector("#map"),R=T.querySelector("canvas"),I=R.getContext("2d"),E={x:0,z:0,s:.2},F=!1,U=!1,X=[],K=()=>{let B=Math.min(2,devicePixelRatio||1);return R.width=Math.round(R.clientWidth*B),R.height=Math.round(R.clientHeight*B),B},O=()=>Math.min(R.clientWidth/(l-o),R.clientHeight/(h-c))*.95,L=()=>{E.s=Math.max(O(),Math.min(6,E.s)),E.x=Math.max(o,Math.min(l,E.x)),E.z=Math.max(c,Math.min(h,E.z)),U=!0};function Y(){U=!1;let B=K(),j=R.width,ee=R.height,be=E.s*B,$=E.x-j/2/be,he=E.z-ee/2/be;I.setTransform(1,0,0,1,0,0),I.fillStyle="#1c1511",I.fillRect(0,0,j,ee),I.setTransform(be,0,0,be,-$*be,-he*be),be<m*1.15?(I.imageSmoothingQuality="high",I.drawImage(_,o,c,l-o,h-c)):x(I,be,$,he,$+j/be,he+ee/be),I.setTransform(B,0,0,B,0,0);let me=j/B,W=ee/B,Q=Re=>(Re-$)*E.s,re=Re=>(Re-he)*E.s,Se=[[me/2,40,me/2,32]],xe=(Re,Oe,z,tt)=>Re-z<4||Re+z>me-4||Oe-tt<4||Oe+tt>W-4||Se.some(Ve=>Math.abs(Ve[0]-Re)<Ve[2]+z&&Math.abs(Ve[1]-Oe)<Ve[3]+tt)?!1:(Se.push([Re,Oe,z,tt]),!0),Te=(Re,Oe,z,tt,Ve,lt=600)=>{I.font=`${lt} ${Ve}px "Segoe UI","Noto Sans Thai","Leelawadee UI",sans-serif`,I.lineWidth=3.5,I.lineJoin="round",I.strokeStyle="rgba(28,16,12,.88)",I.strokeText(Re,Oe,z),I.fillStyle=tt,I.fillText(Re,Oe,z)};I.textAlign="center",I.textBaseline="middle",X=[];let ve=e.filter(Re=>Re.rank>=(E.s>.45?1:1.5)).sort((Re,Oe)=>!!Oe.top-!!Re.top||Oe.rank-Re.rank);for(let Re of ve){let Oe=Q(Re.x),z=re(Re.z);if(Oe<0||z<0||Oe>me||z>W)continue;let tt=$i(Re),Ve=Re.top?15:13;I.font=`600 ${Ve}px "Segoe UI","Leelawadee UI","Noto Sans Thai",sans-serif`;let lt=I.measureText(tt).width/2+5;Se.some(Ee=>Math.hypot(Ee[0]-Oe,Ee[1]-z)<10)||(I.beginPath(),I.arc(Oe,z,Re.top?5.5:4,0,7),I.fillStyle=Cn.temple,I.fill(),I.lineWidth=1.5,I.strokeStyle="#1c100c",I.stroke(),X.push([Oe,z,Re,0]),xe(Oe,z+16,lt,9)&&(Te(tt,Oe,z+16,Cn.text,Ve),X.push([Oe,z+16,Re,lt])))}if(E.s>.3){let Re=new Map;for(let Oe of y){if(Oe.g<3&&E.s<1.1)break;let z=Q(Oe.x),tt=re(Oe.z);if(z<0||tt<0||z>me||tt>W)continue;let Ve=Oe.g===3?13:12;I.font=`500 ${Ve}px "Segoe UI","Noto Sans Thai","Leelawadee UI",sans-serif`;let lt=Cl(Oe.n),Ee=I.measureText(lt).width,ht=Re.get(lt)||[];if(Ee>Oe.l*E.s*1.6||ht.some(D=>Math.hypot(D[0]-z,D[1]-tt)<340))continue;let $e=Math.abs(Math.cos(Oe.t))*Ee/2+8,Ze=Math.abs(Math.sin(Oe.t))*Ee/2+8;xe(z,tt,$e,Ze)&&(ht.push([z,tt]),Re.set(lt,ht),I.save(),I.translate(z,tt),I.rotate(Oe.t),Te(lt,0,0,Cn.dim,Ve,500),I.restore())}}if(E.s>2.2)for(let Re of t){let Oe=Q(Re.x),z=re(Re.z);if(Oe<0||z<0||Oe>me||z>W)continue;I.font='500 12px "Segoe UI","Noto Sans Thai",sans-serif';let tt=I.measureText(Re.en).width/2+4;xe(Oe,z,tt,8)&&(Te(Re.en,Oe,z,"#ffd9b0",12,500),X.push([Oe,z,Re,tt]))}let ke=n();I.translate(Q(ke.x),re(ke.z)),I.rotate(-ke.yaw),I.beginPath(),I.arc(0,0,17,0,7),I.fillStyle="rgba(255,255,255,.2)",I.fill(),v(I,1.35)}let H=()=>{F&&(U&&Y(),requestAnimationFrame(H))},ie=B=>{if(B!==F&&(F=B,T.hidden=!B,B)){let j=n();E.x=j.x,E.z=j.z,E.s=Math.max(O(),j.y>250?O():.55),L(),R.focus({preventScroll:!0}),H()}},le=new Map,G=0,Z=0;R.addEventListener("pointerdown",B=>{R.setPointerCapture(B.pointerId),le.set(B.pointerId,[B.clientX,B.clientY]),le.size===1&&(G=0),Z=0});let ae=(B,j,ee)=>{let be=R.getBoundingClientRect(),$=j-be.left-be.width/2,he=ee-be.top-be.height/2,me=Math.max(O(),Math.min(6,E.s*B));E.x+=$/E.s-$/me,E.z+=he/E.s-he/me,E.s=me,L()};return R.addEventListener("pointermove",B=>{let j=le.get(B.pointerId);if(!j)return;let ee=B.clientX-j[0],be=B.clientY-j[1];if(le.set(B.pointerId,[B.clientX,B.clientY]),G+=Math.abs(ee)+Math.abs(be),le.size===2){let[$,he]=[...le.values()],me=Math.hypot($[0]-he[0],$[1]-he[1]);Z&&ae(me/Z,($[0]+he[0])/2,($[1]+he[1])/2),Z=me,G+=9}else E.x-=ee/E.s,E.z-=be/E.s,L()}),R.addEventListener("pointerup",B=>{let j=le.size===1;if(le.delete(B.pointerId),Z=0,!j||G>6)return;let ee=R.getBoundingClientRect(),be=B.clientX-ee.left,$=B.clientY-ee.top,he=X.filter(Q=>!Q[3]&&Math.hypot(Q[0]-be,Q[1]-$)<11).sort((Q,re)=>Math.hypot(Q[0]-be,Q[1]-$)-Math.hypot(re[0]-be,re[1]-$))[0]||X.find(Q=>Q[3]&&Math.abs(Q[0]-be)<Q[3]&&Math.abs(Q[1]-$)<10),me=E.x+(be-ee.width/2)/E.s,W=E.z+($-ee.height/2)/E.s;he?r(he[2]):a(me,W)}),R.addEventListener("pointercancel",B=>le.delete(B.pointerId)),R.addEventListener("wheel",B=>{B.preventDefault(),ae(Math.exp(-B.deltaY*.0016),B.clientX,B.clientY)},{passive:!1}),addEventListener("resize",()=>F&&L()),T.addEventListener("keydown",B=>{let j={Equal:1.4,NumpadAdd:1.4,Minus:.7142857142857143,NumpadSubtract:.7142857142857143}[B.code],ee={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[B.code];j&&(E.s*=j,L()),ee&&(E.x+=ee[0]*90/E.s,E.z+=ee[1]*90/E.s,L(),B.preventDefault())}),zr(()=>U=!0),{drawMini:A,show:ie,get open(){return F},view:E}}Ku();var bt=i=>document.querySelector(i),Pl=new URLSearchParams(location.search),Qi=Pl.has("shots"),di=i=>{if(console.log(i),Qi)return fetch("/shot/log",{method:"POST",body:String(i)})};addEventListener("error",i=>di("\u041E\u0428\u0418\u0411\u041A\u0410 "+i.message+" "+i.filename+":"+i.lineno));addEventListener("unhandledrejection",i=>di("\u041E\u0428\u0418\u0411\u041A\u0410 "+(i.reason?.stack||i.reason)));if(Qi)for(let i of["error","warn"]){let e=console[i],t=0;console[i]=(...n)=>{e(...n),t++<6&&di(i+": "+n.join(" ").replace(/[\s\S]*?(ERROR:)/,"$1").slice(0,900))}}var bs=(i,e)=>{bt("#bar i").style.width=Math.round(i*100)+"%",e&&(bt("#what").textContent=e)},Ju=(i,e)=>[(i-98.987)*111320*Math.cos(18.7883*Math.PI/180),-(e-18.7883)*110650],uo=[[{en:"Tha Phae Gate",th:"\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E17\u0E48\u0E32\u0E41\u0E1E",ru:"\u0422\u0445\u0430 \u041F\u0445\u044D"},657,59,[691,4,94],3],[{en:"Chedi Luang",th:"\u0E40\u0E08\u0E14\u0E35\u0E22\u0E4C\u0E2B\u0E25\u0E27\u0E07",ru:"\u0427\u0435\u0434\u0438 \u041B\u0443\u0430\u043D\u0433"},-45,149,[88,46,58],24],[{en:"Three Kings",th:"\u0E2A\u0E32\u0E21\u0E01\u0E29\u0E31\u0E15\u0E23\u0E34\u0E22\u0E4C",ru:"\u0422\u0440\u0438 \u043A\u043E\u0440\u043E\u043B\u044F"},37,-213,[37,6,-178],3],[{en:"Wat Phra Singh",th:"\u0E27\u0E31\u0E14\u0E1E\u0E23\u0E30\u0E2A\u0E34\u0E07\u0E2B\u0E4C",ru:"\u0412\u0430\u0442 \u041F\u0445\u0440\u0430 \u0421\u0438\u043D\u0433"},...Ju(98.98142,18.7886),[0,0,0],8],[{en:"Si Phum Corner",th:"\u0E41\u0E08\u0E48\u0E07\u0E28\u0E23\u0E35\u0E20\u0E39\u0E21\u0E34",ru:"\u0423\u0433\u043E\u043B \u0421\u0438 \u041F\u0445\u0443\u043C"},650,-770,[735,26,-850],0],[{en:"Wat Chiang Man",th:"\u0E27\u0E31\u0E14\u0E40\u0E0A\u0E35\u0E22\u0E07\u0E21\u0E31\u0E48\u0E19",ru:"\u0412\u0430\u0442 \u0427\u0438\u0430\u043D\u0433 \u041C\u0430\u043D"},219.8,-607.7,[199,9,-578],6],[{en:"Wat Suan Dok",th:"\u0E27\u0E31\u0E14\u0E2A\u0E27\u0E19\u0E14\u0E2D\u0E01",ru:"\u0412\u0430\u0442 \u0421\u0443\u0430\u043D \u0414\u043E\u043A"},...Ju(98.96765,18.78822),[0,0,0],12],[{en:"Maya and Rin Kham",th:"\u0E40\u0E21\u0E0D\u0E48\u0E32 \u0E23\u0E34\u0E19\u0E04\u0E33",ru:"Maya \u0438 Rin Kham"},...Ju(98.96733,18.80203),[0,0,0],8],[{en:"Whole city",th:"\u0E17\u0E31\u0E49\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07",ru:"\u0412\u0435\u0441\u044C \u0433\u043E\u0440\u043E\u0434"},0,0,[1450,620,900],0]];for(let i of uo)i[3].some(Boolean)||(i[3]=[i[1]+85,38,i[2]+55]);async function yy(){let i=bt("canvas"),e=new pl({canvas:i,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:Qi});e.toneMapping=Jn,e.outputColorSpace=$t,e.shadowMap.enabled=!0,e.shadowMap.type=Bs,e.shadowMap.autoUpdate=!1;let t=new Fi,n=new Zt(58,1,.5,16e3),s=am(e);bs(.03,Yt("l1"));let r=N=>new Promise((q,ue)=>{let ge=new Image;ge.onload=()=>q(ge),ge.onerror=()=>ue(Error("\u043D\u0435\u0442 \u0444\u0430\u0439\u043B\u0430 "+N)),ge.src=N}),a=["tile_dark","tile_clay","metal","concrete","asphalt","paving","grass","ground","brick","planks","plaster"],o=Object.fromEntries(a.map(N=>[N,r(`tex/${N}.jpg`)])),[c,l,h,u,d]=await Promise.all([fetch("city.bin").then(N=>new Response(N.body.pipeThrough(new DecompressionStream("gzip"))).json()),new xl().loadAsync("tex/sky.hdr"),r("ground.jpg"),r("tex/tree.webp"),r("tex/palm.webp")]),f={};for(let N of a)f[N]=await o[N];let g=(N,q=!0)=>{let ue=new Gt(N);return ue.colorSpace=Ct,ue.anisotropy=8,q?ue.wrapS=ue.wrapT=an:ue.wrapS=ue.wrapT=mn,ue.needsUpdate=!0,ue},M=Object.fromEntries(a.map(N=>[N,g(f[N])]));M.sat=g(h,!1),M.sat.flipY=!1,M.tree=g(u,!1),M.palm=g(d,!1),bs(.1,Yt("l2"));let y=Jp(e,t,l),x=Zp(t,c);zp(t,c,M),Gp(t,c,M);let m=Vp(t,c,M);bs(.16,Yt("l3"));let _=Np(Lp({plaster:f.plaster,planks:f.planks})),v=Fp(Dp([f.tile_dark,f.tile_clay,f.metal,f.concrete])),w=new Sl;await kp(t,c.buildings,_,v,N=>bs(.16+.6*N),w),bs(.78,Yt("l4")),await new Promise(N=>setTimeout(N)),Yp(t,c,w,M),w.flush(t,_,v);let b=new Map,p=(N,q)=>{let ue=1e9,ge=-1e9,ce=1e9,Me=-1e9;for(let Qe of q)ue=Math.min(ue,Qe[0]),ge=Math.max(ge,Qe[0]),ce=Math.min(ce,Qe[1]),Me=Math.max(Me,Qe[1]);let Be={r:q,h:N};for(let Qe=Math.floor(ue/40);Qe<=Math.floor(ge/40);Qe++)for(let st=Math.floor(ce/40);st<=Math.floor(Me/40);st++){let rt=Qe*4096+st;b.get(rt)?.push(Be)||b.set(rt,[Be])}};for(let N of c.buildings)p(N[0]/10,Dt(N[5]));let S=(N,q,ue,ge,ce)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([Me,Be])=>[N+(Me*ue*Math.cos(ce)-Be*ge*Math.sin(ce))/2,q+(Me*ue*Math.sin(ce)+Be*ge*Math.cos(ce))/2]);for(let[N,q]of Xp(c))p(N,q);p(20,S(219.8,-607.7,13,13,0)),p(7,S(37.1,-213.5,12,9,0));let A=(N,q,ue=1)=>{for(let ge of b.get(Math.floor(N/40)*4096+Math.floor(q/40))||[])if(ue<ge.h&&io(N,q,ge.r))return ge;return null},T=c.water.filter(N=>N[0]===2).map(N=>Dt(N[1])),R=(N,q)=>!!A(N,q),I=new Map;for(let[N,q,,ue,ge]of c.roads){let ce=Dt(ge);for(let Me=1;Me<ce.length;Me++){let Be=ce[Me-1],Qe=ce[Me],st=Math.ceil(Math.hypot(Qe[0]-Be[0],Qe[1]-Be[1])/20)||1,rt=[...Be,...Qe,q/20,N,ue];for(let sn=0;sn<=st;sn++){let Hn=Math.floor((Be[0]+(Qe[0]-Be[0])*sn/st)/40)*4096+Math.floor((Be[1]+(Qe[1]-Be[1])*sn/st)/40),Wt=I.get(Hn)||I.set(Hn,[]).get(Hn);Wt.at(-1)!==rt&&Wt.push(rt)}}}let E=(N,q,ue=0)=>{let ge=Math.floor(N/40),ce=Math.floor(q/40);for(let Me=-1;Me<2;Me++)for(let Be=-1;Be<2;Be++)for(let[Qe,st,rt,sn,Hn]of I.get((ge+Me)*4096+ce+Be)||[]){let Wt=rt-Qe,rn=sn-st,Qn=Math.max(0,Math.min(1,((N-Qe)*Wt+(q-st)*rn)/(Wt*Wt+rn*rn||1)));if(Math.hypot(N-Qe-Wt*Qn,q-st-rn*Qn)<Hn+ue)return!0}return!1},F=(N,q)=>{let ue=Math.floor(N/40),ge=Math.floor(q/40),ce=28,Me=-1;for(let Be=-1;Be<2;Be++)for(let Qe=-1;Qe<2;Qe++)for(let[st,rt,sn,Hn,,,Wt]of I.get((ue+Be)*4096+ge+Qe)||[]){if(Wt<0)continue;let rn=sn-st,Qn=Hn-rt,Vr=Math.max(0,Math.min(1,((N-st)*rn+(q-rt)*Qn)/(rn*rn+Qn*Qn||1))),Hr=Math.hypot(N-st-rn*Vr,q-rt-Qn*Vr);Hr<ce&&(ce=Hr,Me=Wt)}return Me<0?"":Cl(c.names[Me])},U=(N,q)=>R(N,q)||T.some(ue=>io(N,q,ue))&&!E(N,q,2.5);bs(.85,Yt("l5")),await new Promise(N=>setTimeout(N));let X=$p(t,c.trees,M),K=nm(t,c,R,E);bs(.92,Yt("l6")),await new Promise(N=>setTimeout(N));let O=tm(t,c,m),L=im(t,c,R),Y=sm(t,c.signs),H=rm(t),ie=new bl;ie.setMeshoptDecoder(Cp);let le=ie.loadAsync("models/chiangman.glb").then(N=>{let q=new Tn().setFromObject(N.scene),ue=new k(0,-1e9,0),ge=new k;N.scene.traverse(st=>{if(st.isMesh)for(let rt=0;rt<st.geometry.attributes.position.count;rt++)ge.fromBufferAttribute(st.geometry.attributes.position,rt).applyMatrix4(st.matrixWorld),ge.y>ue.y&&ue.copy(ge)});let[ce,Me,Be]=[219.8,-607.7,7.6],Qe=[[1,0,Be-ce],[-1,0,Be+ce],[0,1,Be-Me],[0,-1,Be+Me]].map(([st,rt,sn])=>new zn(new k(st,0,rt),sn));e.localClippingEnabled=!0,N.scene.position.set(ce-ue.x,-q.min.y-.6,Me-ue.z),N.scene.traverse(st=>{if(st.isMesh){st.castShadow=st.receiveShadow=!0;for(let rt of[].concat(st.material))rt.metalness=0,rt.roughness=Math.max(.8,rt.roughness),rt.side=It,rt.clippingPlanes=Qe,rt.clipShadows=!0}}),t.add(N.scene),G=3,di("\u0441\u043A\u0430\u043D \u0412\u0430\u0442 \u0427\u0438\u0430\u043D\u0433 \u041C\u0430\u043D \u043D\u0430 \u043C\u0435\u0441\u0442\u0435")}).catch(N=>di("\u0441\u043A\u0430\u043D \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0441\u044F: "+N.message));console.log({...X,...K.count,\u0432\u044B\u0432\u0435\u0441\u043A\u0438:Y.count});let G=3,Z=Math.max(5.5,Math.min(23.5,parseFloat(Pl.get("hour"))||17.35)),ae=0,B=0,j={x:0,y:0},ee=document.body.classList,be=(N,q)=>bt(N).setAttribute("aria-pressed",q),$=N=>{bt("#toast").textContent=N,ee.add("toast"),clearTimeout(B),B=setTimeout(()=>ee.remove("toast"),1100)},he=()=>{ee.add("hint"),clearTimeout(ae),ae=setTimeout(()=>ee.remove("hint"),9e3)},me=[[[1080,60,160],[657,5,59],9],[[720,8,60],[560,14,60],9],[[120,46,60],[-45,24,149],10],[[-130,60,290],[-45,20,149],9],[[80,14,-160],[37,4,-213],8],[[820,60,-930],[560,0,-640],10],[[-300,210,-380],[-1500,0,-900],11],[[-1960,70,-1330],[-2070,6,-1520],10],[[900,520,1100],[-600,0,-300],12]],W=om({cam:n,canvas:i,pad:j,wall:U,hit:A,box:c.box,tourPath:me,on:{mode:N=>{document.body.dataset.mode=N,be("#walk",N==="walk"),he()},lock:N=>{ee.toggle("locked",N),N&&(ee.remove("nolock"),ee.add("once"),he(),bt("#found").hidden=!0)},nolock:()=>{ee.add("nolock"),$(Yt("drag"))},tour:N=>be("#tour",N),speed:N=>$(Yt("speed")+" \xD7"+N.toFixed(1))}}),Q=W.go,re=W.stopTour,Se=N=>{Z=N,y.set(N),e.shadowMap.needsUpdate=!0,G=3;let q=Math.round(N*60),ue=`${String(Math.floor(q/60)%24).padStart(2,"0")}:${String(q%60).padStart(2,"0")}`;bt("#clock").textContent=ue,bt("#time").value=N,bt("#time").setAttribute("aria-valuetext",ue)};bt("#time").addEventListener("input",N=>Se(+N.target.value));for(let N of document.querySelectorAll("[data-hour]"))N.onclick=()=>Se(+N.dataset.hour);i.addEventListener("pointerup",N=>N.pointerType!=="mouse"&&ee.add("once")),bt("#walk").onclick=()=>{W.setMode(W.mode==="fly"?"walk":"fly"),W.lock()},bt("#tour").onclick=()=>W.tour?re():W.startTour(),bt("#lant").onclick=()=>{H.visible=!H.visible,H.material.uniforms.on.value=H.visible?1:0,bt("#lant").setAttribute("aria-pressed",H.visible)},bt("#names").onclick=()=>{let N=document.body.classList.toggle("noname");bt("#names").setAttribute("aria-pressed",!N)},bt("#about").onclick=()=>bt("#src").showModal(),bt("#src button").onclick=()=>bt("#src").close(),bt("#spots").append(...uo.map(([N,q,ue,ge,ce])=>{let Me=document.createElement("button"),Be=()=>Me.textContent=$i(N);return Be(),zr(Be),Me.onclick=()=>{re(),Q(ge,[q,ce,ue]);let Qe=xe.find(st=>st.spot===N);Qe?lt(Qe):Ee()},Me}));for(let N of document.querySelectorAll("[data-lang]"))N.onclick=()=>ju(N.dataset.lang);let xe=c.places.map(N=>({en:N[0],th:N[1],x:N[2]/10,z:N[3]/10,rank:N[4],wiki:N[5],ru:Yu[N[0]]||N[6]||""})).filter(N=>!/^(Mueang |Kingdom of )?Chiang ?[Mm]ai$|Festival$/.test(N.en)).concat(c.sights.filter(N=>N[0]==="city_gate"&&!c.places.some(q=>q[0]===N[1])).map(N=>({en:N[1],th:hm[N[1]]||"",ru:Yu[N[1]]||"",x:N[2]/10,z:N[3]/10,rank:1.5}))),Te=c.signs.map(N=>({en:N[0],th:"",x:N[1]/10,z:N[2]/10,rank:-1,a:N[3]/100}));for(let[N,q,ue]of uo.slice(0,-1)){let ge=xe.filter(ce=>!ce.top&&ce.rank>=1.5&&Math.hypot(ce.x-q,ce.z-ue)<90&&!/^(Mueang )?Chiang Mai/.test(ce.en)).sort((ce,Me)=>Me.rank-ce.rank||Math.hypot(ce.x-q,ce.z-ue)-Math.hypot(Me.x-q,Me.z-ue))[0];ge?(ge.top=!0,ge.spot=N,ge.alt=[N.en,N.th,N.ru].join(" "),ge.th||=N.th,ge.ru||=N.ru):xe.push({...N,x:q,z:ue,rank:3,top:!0,spot:N})}let ve=bt("#found"),ke=bt("#q"),Re=[],Oe=N=>[N.en,N.th].filter(q=>q&&q!==$i(N)).join(" \xB7 "),z=N=>{if(ve.hidden=!0,ke.blur(),re(),N.a!==void 0){let q=13;for(;q>3&&A(N.x+Math.sin(N.a)*q,N.z+Math.cos(N.a)*q,3);)q-=1;Q([N.x+Math.sin(N.a)*q,4.6,N.z+Math.cos(N.a)*q],[N.x,3.4,N.z])}else{let q=uo.find(ue=>ue!==uo.at(-1)&&Math.hypot(ue[1]-N.x,ue[2]-N.z)<60);q?Q(q[3],[q[1],q[4],q[2]]):Q([N.x+78,44,N.z+62],[N.x,7,N.z])}lt(N)};ke.addEventListener("input",()=>{let N=ke.value.trim().toLowerCase();if(N.length<2)return Re=[],ve.hidden=!0;let q=ue=>ue.filter(ge=>[ge.en,ge.th,ge.ru,ge.alt].some(ce=>ce?.toLowerCase().includes(N)));Re=[...q(xe).sort((ue,ge)=>ge.rank-ue.rank),...q(Te)].slice(0,8),ve.replaceChildren(...Re.length?Re.map(ue=>{let ge=document.createElement("button");ge.type="button",ge.append($i(ue));let ce=Oe(ue);if(ce){let Me=document.createElement("small");Me.textContent=ce,ge.append(Me)}return ge.onclick=()=>z(ue),ge}):[Object.assign(document.createElement("p"),{textContent:Yt("none")})]),ve.hidden=!1}),bt("#find").onsubmit=N=>{N.preventDefault(),Re[0]&&z(Re[0])};let tt=0,Ve=null;async function lt(N){let q=bt("#card"),ue=++tt;q.hidden=!1,Ve=N,q.querySelector("h2").textContent=$i(N),q.querySelector(".th").textContent=Oe(N);let ge=q.querySelector("p"),ce=q.querySelector("a"),Me=q.querySelector("img");if(ge.textContent="",ce.hidden=Me.hidden=!0,Me.onload=null,Me.removeAttribute("src"),!N.wiki)return;let Be=[Xu(),"en","th","ru"].find(st=>N.wiki[kr.indexOf(st)]);if(!Be)return;let Qe=N.wiki[kr.indexOf(Be)];ge.lang=Be;try{let st=await fetch(`https://${Be}.wikipedia.org/api/rest_v1/page/summary/`+encodeURIComponent(Qe));if(!st.ok)throw Error(st.status);let rt=await st.json();if(ue!==tt)return;ge.textContent=(rt.extract||"").slice(0,320),ce.href=rt.content_urls?.desktop?.page||"#",ce.hidden=!rt.content_urls,rt.thumbnail&&(Me.onload=()=>{ue===tt&&(Me.hidden=!1)},Me.alt=$i(N),Me.src=rt.thumbnail.source)}catch{ue===tt&&(ge.lang=Xu(),ge.textContent=Yt("offline"))}}let Ee=()=>{bt("#card").hidden=!0,tt++,Ve=null};bt("#card button").onclick=Ee,zr(()=>{Ve&&lt(Ve),ve.hidden||ke.dispatchEvent(new Event("input"))});let ht=um(c,{places:xe,shops:Te,cars:O.cars,player:()=>({x:n.position.x,z:n.position.z,y:n.position.y,yaw:W.tour||W.busy()?new wn().setFromQuaternion(n.quaternion,"YXZ").y:W.yaw}),pick:N=>{Ze(!1),z(N)},go:(N,q)=>{if(Ze(!1),W.mode==="walk")W.land(N,q);else{let ue=Math.max(45,Math.min(180,n.position.y)),ge=-Math.sin(W.yaw),ce=-Math.cos(W.yaw);Q([N-ge*ue,ue,q-ce*ue],[N,0,q])}}}),$e=!1;function Ze(N){N!==ht.open&&(N&&($e=W.locked,W.paused=!0,W.stopTour(),W.unlock(),j.x=j.y=0,j.id=null),ht.show(N),ee.toggle("mapped",N),N||(W.paused=!1,i.focus({preventScroll:!0}),G=2,$e&&W.lock()))}for(let N of document.querySelectorAll("#top,#dock,#card,#marks"))N.addEventListener("click",q=>{q.detail&&q.target.closest("button")&&!bt("#src").open&&i.focus({preventScroll:!0})}),N.addEventListener("pointerup",q=>q.target.type==="range"&&setTimeout(()=>i.focus({preventScroll:!0})));bt("#mini").onclick=()=>Ze(!0),bt("#map button").onclick=()=>Ze(!1),addEventListener("keydown",N=>{if(bt("#src").open||N.ctrlKey||N.altKey||N.metaKey)return;let q=document.activeElement?.tagName==="INPUT"&&document.activeElement.type==="search",ue=document.activeElement,ge=ht.open||W.locked||!ue||ue===document.body||ue===i;if(N.code==="Tab"&&!N.shiftKey&&ge){N.preventDefault(),N.repeat||Ze(!ht.open);return}if(!q){if(N.code==="KeyM"&&!N.repeat)Ze(!ht.open);else if(N.code==="Escape"&&ht.open)$e=!1,Ze(!1);else if(/^Digit[123]$/.test(N.code)&&!ht.open){let[ce,Me]={1:[11,"day"],2:[17.35,"sunset"],3:[20,"evening"]}[N.code[5]];Se(ce),$(Yt(Me))}}});let D=xe.filter(N=>N.rank>=1.5&&!/^(Mueang )?Chiang Mai( Province| City)?$|Food Stalls|Market$|Festival/.test(N.en)).map(N=>{let q=document.createElement("button");q.className="mark";let ue=()=>q.textContent=$i(N);return ue(),zr(ue),q.onclick=()=>z(N),q.style.display="none",bt("#marks").append(q),{p:N,b:q,on:!1}}),C=new k,te=()=>{let N=innerWidth,q=innerHeight,ue=[],ge=D.map(Me=>[Math.hypot(Me.p.x-n.position.x,Me.p.z-n.position.z,n.position.y)/(Me.p.rank===2?1:1.2),Me]).sort((Me,Be)=>Me[0]-Be[0]),ce=0;for(let[Me,Be]of ge){let Qe=!1;if(Me<Math.min(1900,260+n.position.y*22)&&Me>25&&ce<11&&W.mode==="fly"){C.set(Be.p.x,24,Be.p.z).project(n);let st=(C.x+1)/2*N,rt=(1-C.y)/2*q;C.z<1&&st>60&&st<N-60&&rt>80&&rt<q-150&&!(st>N-320&&rt<380)&&!(Ve&&st<400&&rt<560)&&!ue.some(sn=>Math.abs(sn[0]-st)<130&&Math.abs(sn[1]-rt)<30)&&(Qe=!0,ce++,ue.push([st,rt]),Be.b.style.transform=`translate(${st.toFixed(1)}px,${rt.toFixed(1)}px) translate(-50%,-100%)`)}Qe!==Be.on&&(Be.on=Qe,Be.b.style.display=Qe?"":"none")}},we=()=>{let N=Qi?1600:Math.max(1,innerWidth),q=Qi?900:Math.max(1,innerHeight),ue=Qi?1:Math.min(devicePixelRatio,_e);e.setPixelRatio(ue),e.setSize(N,q,!Qi),n.aspect=N/q,n.updateProjectionMatrix(),s.resize(Math.round(N*ue),Math.round(q*ue))},_e=1.5,Ie=0;addEventListener("resize",we),we();let De=new k,fe=new k(1e9,0,0),pe=0;function Le(N,q){bn.time.value=q,O.update(Math.min(N,.1),q,n.position),L.update(Math.min(N,.1),n.position),Y.update(n.position),Ip(n.position,1,G>0);let ue=n.getWorldDirection(C),ge=ue.y<-.03?Math.min(n.position.y/-ue.y,900):900;De.copy(n.position).addScaledVector(ue,Math.min(ge,60+n.position.y*4)*.8);let ce=90+Math.min(ge,60+n.position.y*4)*.95,Me=Math.pow(1.35,Math.round(Math.log(ce)/Math.log(1.35)));(G>0||fe.distanceTo(De)>Me*.08||pe!==Me||Math.floor(q*12)!==Math.floor((q-N)*12))&&(y.follow(De,Me),fe.copy(De),pe=Me,e.shadowMap.needsUpdate=!0),K.pools.visible=bn.night.value>.02;let Be=s.uniforms;Be.expo.value=y.expo,Be.cut.value=1.15-.35*bn.night.value,Be.warm.value=Math.max(y.dusk,bn.night.value*.7),e.setRenderTarget(s.raw),e.clear(),e.render(t,n),s.finish(),G>0&&G--}let We=bt("#pad");We.addEventListener("pointerdown",N=>{W.cancel(),j.id=N.pointerId,We.setPointerCapture(N.pointerId),N.preventDefault()}),We.addEventListener("pointermove",N=>{if(j.id!==N.pointerId||!We.hasPointerCapture(N.pointerId))return;let q=We.getBoundingClientRect();j.x=Math.max(-1,Math.min(1,(N.clientX-q.left-q.width/2)/40)),j.y=Math.max(-1,Math.min(1,(N.clientY-q.top-q.height/2)/40))});for(let N of["pointerup","pointercancel"])We.addEventListener(N,q=>{q.pointerId===j.id&&(j.x=j.y=0)});if(W.look([1010,105,330],[430,0,-40]),Se(Z),bs(1,""),document.body.classList.add("ready"),Qi)return await le,ze();let V=performance.now(),de=V,Ae=0,Ce="",Ne=N=>{requestAnimationFrame(Ne);let q=Math.min(.1,(N-V)/1e3);if(V=N,!document.hidden){if(ht.open){Ie=0;return}if(W.move(q),Le(q,(N-de)/1e3),te(),++Ae%2&&ht.drawMini(),Ae%20===0){Ve&&!W.busy()&&Math.hypot(Ve.x-n.position.x,Ve.z-n.position.z)>260&&Ee();let ue=n.position.y<260?F(n.position.x,n.position.z):"";ue!==Ce&&(bt("#where").textContent=Ce=ue)}Ie=Ie*.97+q*.03,Ie>.036&&_e>.75&&N-de>6e3&&(_e-=.25,Ie=.02,we())}};requestAnimationFrame(Ne),Object.assign(window,{cm:{cam:n,ctl:W,scene:t,r:e,setHour:Se,go:Q,hit:A,wall:U,onRoad:E,map:ht,openMap:Ze,city:c,all:xe,setLang:ju}});async function ze(){let N=10;for(let q of Pl.get("shots").split("|").filter(ue=>ue.includes(":"))){let[ue,ge]=q.split(":"),ce=ge.split(",").map(Number);n.fov=ce[7]||48,n.updateProjectionMatrix(),Se(ce[6]),n.position.set(ce[0],ce[1],ce[2]),n.lookAt(ce[3],ce[4],ce[5]),H.visible=!!ce[8],H.material.uniforms.on.value=ce[8]?1:0,ce[8]&&(N=95),await new Promise(Wt=>setTimeout(Wt,60)),G=4;let Me=performance.now();for(let Wt=0;Wt<12;Wt++)Le(.05,N+=.05);let Be=e.getContext(),Qe=new Uint8Array(4);Be.readPixels(0,0,1,1,Be.RGBA,Be.UNSIGNED_BYTE,Qe);let st=(performance.now()-Me)/12;e.info.autoReset=!1,e.info.reset(),Le(.05,N+=.05);let{calls:rt,triangles:sn}=e.info.render;e.info.autoReset=!0;let Hn=await new Promise(Wt=>i.toBlob(Wt,"image/jpeg",.93));await fetch("/shot/"+ue+".jpg",{method:"POST",body:Hn}),await di(`${ue}: ${st.toFixed(1)} \u043C\u0441/\u043A\u0430\u0434\u0440, \u0432\u044B\u0437\u043E\u0432\u043E\u0432 ${rt}, \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A\u043E\u0432 ${(sn/1e6).toFixed(2)} \u043C\u043B\u043D`)}if(Pl.has("perf")){let q={};t.traverse(Me=>{if(Me.isMesh||Me.isLineSegments){let Be=Me.name.replace(/\d$/,"")||(Me.isInstancedMesh?"inst":Me.material.customProgramCacheKey?.().slice(0,9)||"mesh");(q[Be]||=[]).push(Me)}});let ue=e.getContext(),ge=new Uint8Array(4),ce=Me=>{let Be;for(let Qe=0;Qe<13;Qe++)Qe===3&&(ue.readPixels(0,0,1,1,ue.RGBA,ue.UNSIGNED_BYTE,ge),Be=performance.now()),G=0,e.shadowMap.needsUpdate=Me,bn.time.value+=.01,e.setRenderTarget(s.raw),e.clear(),e.render(t,n),s.finish();return ue.readPixels(0,0,1,1,ue.RGBA,ue.UNSIGNED_BYTE,ge),((performance.now()-Be)/10).toFixed(1)};await di("PERF \u0441 \u0442\u0435\u043D\u044F\u043C\u0438 "+ce(!0)+", \u0431\u0435\u0437 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F \u0442\u0435\u043D\u0435\u0439 "+ce(!1));for(let[Me,Be]of Object.entries(q)){let Qe=Be.filter(rt=>rt.visible);Qe.forEach(rt=>rt.visible=!1);let st=ce(!1);Qe.forEach(rt=>rt.visible=!0),await di("  \u0431\u0435\u0437 "+Me+" "+st)}}await di("done")}}yy().catch(async i=>{bt("#what").textContent=Yt("fail")+i.message,await di("\u041E\u0428\u0418\u0411\u041A\u0410 "+i.stack),Qi&&di("done")});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
