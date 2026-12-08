(()=>{var Hu=0,Nl=1,ku=2;var Ji=1,Gu=2,Gs=3,zi=0,Ne=1,Re=2,$i=0,Vs=1,Ul=2,Ol=3,Bl=4,Vu=5;var Ki=100,Wu=101,Xu=102,qu=103,Yu=104,Zu=200,Ju=201,$u=202,Ku=203,Hl=204,kl=205,ju=206,Qu=207,td=208,ed=209,nd=210,id=211,sd=212,rd=213,od=214,aa=0,ca=1,la=2,As=3,ha=4,ua=5,da=6,fa=7,Ga=0,ad=1,cd=2,Yn=0,Gl=1,Vl=2,Wl=3,ro=4,Xl=5,ql=6,Yl=7;var Zl=300,ji=301,Ws=302,Va=303,Wa=304,Rs=1e3,Vn=1001,pa=1002,We=1003,ld=1004;var oo=1005;var sn=1006,Xa=1007;var ui=1008;var ln=1009,Jl=1010,$l=1011,Xs=1012,qa=1013,Fn=1014,bn=1015,Nn=1016,Ya=1017,Za=1018,Qi=1020,Kl=35902,jl=35899,Ql=1021,th=1022,Un=1023,ci=1026,di=1027,Ja=1028,$a=1029,Ii=1030,Ka=1031;var ja=1033,ao=33776,co=33777,lo=33778,ho=33779,Qa=35840,tc=35841,ec=35842,nc=35843,ic=36196,sc=37492,rc=37496,oc=37488,ac=37489,uo=37490,cc=37491,lc=37808,hc=37809,uc=37810,dc=37811,fc=37812,pc=37813,mc=37814,gc=37815,xc=37816,yc=37817,_c=37818,vc=37819,Mc=37820,Sc=37821,bc=36492,Ec=36494,Tc=36495,wc=36283,Ac=36284,fo=36285,Rc=36286;var _r=2300,ma=2301,ra=2302,El=2303,Tl=2400,wl=2401,Al=2402;var hd=3200;var po=0,ud=1,fi="",Ye="srgb",vr="srgb-linear",Mr="linear",ae="srgb";var oa=7680;var dd=519,fd=512,pd=513,md=514,eh=515,gd=516,xd=517,nh=518,ih=519,sh=35044,Cc=35048;var rh="300 es",vn=2e3,Cs=2001;function np(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ip(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yd(){let i=Sr("canvas");return i.style.display="block",i}var nu={},zs=null;function br(...i){let t="THREE."+i.shift();zs?zs("log",t,...i):console.log(t,...i)}function _d(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ot(...i){i=_d(i);let t="THREE."+i.shift();if(zs)zs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ht(...i){i=_d(i);let t="THREE."+i.shift();if(zs)zs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function pr(...i){let t=i.join(" ");t in nu||(nu[t]=!0,Ot(...i))}function vd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Md={[aa]:aa,[la]:da,[ha]:ha,[As]:ua,[ca]:ca,[da]:la,[fa]:fa,[ua]:As},Wn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],iu=1234567,mr=Math.PI/180,Is=180/Math.PI;function pi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function oh(i,t){return(i%t+t)%t}function sp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function rp(i,t,e){return i!==t?(e-i)/(t-i):0}function gr(i,t,e){return(1-e)*i+e*t}function op(i,t,e,n){return gr(i,t,1-Math.exp(-e*n))}function ap(i,t=1){return t-Math.abs(oh(i,t*2)-t)}function cp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function lp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function hp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function up(i,t){return i+Math.random()*(t-i)}function dp(i){return i*(.5-Math.random())}function fp(i){i!==void 0&&(iu=i);let t=iu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pp(i){return i*mr}function mp(i){return i*Is}function gp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function xp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ah(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function yp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*f,a*h,a*l);break;default:Ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ch(i,t){if(t.constructor===Float32Array)return i;let e=zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function lh(i,t){if(t.constructor===Float32Array)return i;let e=zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var mo={DEG2RAD:mr,RAD2DEG:Is,generateUUID:pi,clamp:Jt,euclideanModulo:oh,mapLinear:sp,inverseLerp:rp,lerp:gr,damp:op,pingpong:ap,smoothstep:cp,smootherstep:lp,randInt:hp,randFloat:up,randFloatSpread:dp,seededRandom:fp,degToRad:pp,radToDeg:mp,isPowerOfTwo:gp,ceilPowerOfTwo:xp,floorPowerOfTwo:ah,setQuaternionFromProperEuler:yp,normalize:lh,denormalize:ch},mh=class mh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mh.prototype.isVector2=!0;var Tt=mh,Xe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(u!==_||c!==d||l!==f||h!==m){let p=c*d+l*f+h*m+u*_;p<0&&(d=-d,f=-f,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){let x=Math.acos(p),M=Math.sin(x);g=Math.sin(g*x)/M,a=Math.sin(a*x)/M,c=c*g+d*a,l=l*g+f*a,h=h*g+m*a,u=u*g+_*a}else{c=c*g+d*a,l=l*g+f*a,h=h*g+m*a,u=u*g+_*a;let x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-a*f,t[e+2]=l*m+h*f+a*d-c*u,t[e+3]=h*m-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gh=class gh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return tl.copy(this).projectOnVector(t),this.sub(tl)}reflect(t){return this.sub(tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gh.prototype.isVector3=!0;var A=gh,tl=new A,su=new Xe,xh=class xh{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=s[0],p=s[3],g=s[6],x=s[1],M=s[4],v=s[7],T=s[2],w=s[5],y=s[8];return r[0]=o*_+a*x+c*T,r[3]=o*p+a*M+c*w,r[6]=o*g+a*v+c*y,r[1]=l*_+h*x+u*T,r[4]=l*p+h*M+u*w,r[7]=l*g+h*v+u*y,r[2]=d*_+f*x+m*T,r[5]=d*p+f*M+m*w,r[8]=d*g+f*v+m*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return pr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(el.makeScale(t,e)),this}rotate(t){return pr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(el.makeRotation(-t)),this}translate(t,e){return pr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(el.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};xh.prototype.isMatrix3=!0;var kt=xh,el=new kt,ru=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ou=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _p(){let i={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?Mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vr]:{primaries:t,whitePoint:n,transfer:Mr,toXYZ:ru,fromXYZ:ou,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:ru,fromXYZ:ou,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),i}var te=_p();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var as,ga=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{as===void 0&&(as=Sr("canvas")),as.width=t.width,as.height=t.height;let s=as.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=as}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Sr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vp=0,Ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nl(s[o].image)):r.push(nl(s[o]))}else r=nl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var Mp=0,il=new A,rn=class i extends Wn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Vn,s=Vn,r=sn,o=ui,a=Un,c=ln,l=i.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=pi(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(il).x}get height(){return this.source.getSize(il).y}get depth(){return this.source.getSize(il).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rs:t.x=t.x-Math.floor(t.x);break;case Vn:t.x=t.x<0?0:1;break;case pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rs:t.y=t.y-Math.floor(t.y);break;case Vn:t.y=t.y<0?0:1;break;case pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Zl;rn.DEFAULT_ANISOTROPY=1;var yh=class yh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],_=c[2],p=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,v=(f+1)/2,T=(g+1)/2,w=(h+d)/4,y=(u+_)/4,b=(m+p)/4;return M>v&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=y/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=y/r,s=b/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-m)*(p-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yh.prototype.isVector4=!0;var Se=yh,xa=class extends Wn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ps(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends xa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Er=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ya=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ka=class ka{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,m,_,p)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,m,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ka().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/cs.setFromMatrixColumn(t,0).length(),r=1/cs.setFromMatrixColumn(t,1).length(),o=1/cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,m=l*h,_=l*u;e[0]=d+_*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,m=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,_=a*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*c,f=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sp,t,bp)}lookAt(t,e,n){let s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),_i.crossVectors(n,un),_i.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),_i.crossVectors(n,un)),_i.normalize(),Io.crossVectors(un,_i),s[0]=_i.x,s[4]=Io.x,s[8]=un.x,s[1]=_i.y,s[5]=Io.y,s[9]=un.y,s[2]=_i.z,s[6]=Io.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],p=n[10],g=n[14],x=n[3],M=n[7],v=n[11],T=n[15],w=s[0],y=s[4],b=s[8],z=s[12],R=s[1],D=s[5],O=s[9],Y=s[13],I=s[2],Q=s[6],P=s[10],N=s[14],G=s[3],B=s[7],V=s[11],j=s[15];return r[0]=o*w+a*R+c*I+l*G,r[4]=o*y+a*D+c*Q+l*B,r[8]=o*b+a*O+c*P+l*V,r[12]=o*z+a*Y+c*N+l*j,r[1]=h*w+u*R+d*I+f*G,r[5]=h*y+u*D+d*Q+f*B,r[9]=h*b+u*O+d*P+f*V,r[13]=h*z+u*Y+d*N+f*j,r[2]=m*w+_*R+p*I+g*G,r[6]=m*y+_*D+p*Q+g*B,r[10]=m*b+_*O+p*P+g*V,r[14]=m*z+_*Y+p*N+g*j,r[3]=x*w+M*R+v*I+T*G,r[7]=x*y+M*D+v*Q+T*B,r[11]=x*b+M*O+v*P+T*V,r[15]=x*z+M*Y+v*N+T*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],p=t[11],g=t[15],x=c*f-l*d,M=a*f-l*u,v=a*d-c*u,T=o*f-l*h,w=o*d-c*h,y=o*u-a*h;return e*(_*x-p*M+g*v)-n*(m*x-p*T+g*w)+s*(m*M-_*T+g*y)-r*(m*v-_*w+p*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],p=t[14],g=t[15],x=e*a-n*o,M=e*c-s*o,v=e*l-r*o,T=n*c-s*a,w=n*l-r*a,y=s*l-r*c,b=h*_-u*m,z=h*p-d*m,R=h*g-f*m,D=u*p-d*_,O=u*g-f*_,Y=d*g-f*p,I=x*Y-M*O+v*D+T*R-w*z+y*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/I;return t[0]=(a*Y-c*O+l*D)*Q,t[1]=(s*O-n*Y-r*D)*Q,t[2]=(_*y-p*w+g*T)*Q,t[3]=(d*w-u*y-f*T)*Q,t[4]=(c*R-o*Y-l*z)*Q,t[5]=(e*Y-s*R+r*z)*Q,t[6]=(p*v-m*y-g*M)*Q,t[7]=(h*y-d*v+f*M)*Q,t[8]=(o*O-a*R+l*b)*Q,t[9]=(n*R-e*O-r*b)*Q,t[10]=(m*w-_*v+g*x)*Q,t[11]=(u*v-h*w-f*x)*Q,t[12]=(a*z-o*D-c*b)*Q,t[13]=(e*D-n*z+s*b)*Q,t[14]=(_*M-m*T-p*x)*Q,t[15]=(h*T-u*M+d*x)*Q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,_=o*h,p=o*u,g=a*u,x=c*l,M=c*h,v=c*u,T=n.x,w=n.y,y=n.z;return s[0]=(1-(_+g))*T,s[1]=(f+v)*T,s[2]=(m-M)*T,s[3]=0,s[4]=(f-v)*w,s[5]=(1-(d+g))*w,s[6]=(p+x)*w,s[7]=0,s[8]=(m+M)*y,s[9]=(p-x)*y,s[10]=(1-(d+_))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=cs.set(s[0],s[1],s[2]).length(),a=cs.set(s[4],s[5],s[6]).length(),c=cs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Cn.copy(this);let l=1/o,h=1/a,u=1/c;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,e.setFromRotationMatrix(Cn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=vn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,_;if(c)m=r/(o-r),_=o*r/(o-r);else if(a===vn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Cs)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=vn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,_;if(c)m=1/(o-r),_=o/(o-r);else if(a===vn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Cs)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ka.prototype.isMatrix4=!0;var Kt=ka,cs=new A,Cn=new Kt,Sp=new A(0,0,0),bp=new A(1,1,1),_i=new A,Io=new A,un=new A,au=new Kt,cu=new Xe,Mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cu.setFromEuler(this),this.setFromQuaternion(cu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ep=0,lu=new A,ls=new Xe,ei=new Kt,Po=new A,sr=new A,Tp=new A,wp=new Xe,hu=new A(1,0,0),uu=new A(0,1,0),du=new A(0,0,1),fu={type:"added"},Ap={type:"removed"},hs={type:"childadded",child:null},sl={type:"childremoved",child:null},Pe=class i extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new A,e=new Mn,n=new Xe,s=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new kt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(hu,t)}rotateY(t){return this.rotateOnAxis(uu,t)}rotateZ(t){return this.rotateOnAxis(du,t)}translateOnAxis(t,e){return lu.copy(t).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hu,t)}translateY(t){return this.translateOnAxis(uu,t)}translateZ(t){return this.translateOnAxis(du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Po.copy(t):Po.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(sr,Po,this.up):ei.lookAt(Po,sr,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(ei),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fu),hs.child=t,this.dispatchEvent(hs),hs.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ap),sl.child=t,this.dispatchEvent(sl),sl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fu),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t,Tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Pe.DEFAULT_UP=new A(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xe=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rp={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),g=this._getHandJoint(l,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function rl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var St=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=oh(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=rl(o,r,t+1/3),this.g=rl(o,r,t),this.b=rl(o,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=Sd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return te.workingToColorSpace(je.copy(this),t),Math.round(Jt(je.r*255,0,255))*65536+Math.round(Jt(je.g*255,0,255))*256+Math.round(Jt(je.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(je.copy(this),e);let n=je.r,s=je.g,r=je.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=Ye){te.workingToColorSpace(je.copy(this),t);let e=je.r,n=je.g,s=je.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(Lo);let n=gr(vi.h,Lo.h,e),s=gr(vi.s,Lo.s,e),r=gr(vi.l,Lo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new St;St.NAMES=Sd;var wr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new St(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ar=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new St(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xi=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zn=new A,ni=new A,ol=new A,ii=new A,us=new A,ds=new A,pu=new A,al=new A,cl=new A,ll=new A,hl=new Se,ul=new Se,dl=new Se,oi=class i{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zn.subVectors(s,e),ni.subVectors(n,e),ol.subVectors(t,e);let o=zn.dot(zn),a=zn.dot(ni),c=zn.dot(ol),l=ni.dot(ni),h=ni.dot(ol),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ii.x),c.addScaledVector(o,ii.y),c.addScaledVector(a,ii.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return hl.setScalar(0),ul.setScalar(0),dl.setScalar(0),hl.fromBufferAttribute(t,e),ul.fromBufferAttribute(t,n),dl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(hl,r.x),o.addScaledVector(ul,r.y),o.addScaledVector(dl,r.z),o}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),ni.subVectors(t,e),zn.cross(ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),zn.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;us.subVectors(s,n),ds.subVectors(r,n),al.subVectors(t,n);let c=us.dot(al),l=ds.dot(al);if(c<=0&&l<=0)return e.copy(n);cl.subVectors(t,s);let h=us.dot(cl),u=ds.dot(cl);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(us,o);ll.subVectors(t,r);let f=us.dot(ll),m=ds.dot(ll);if(m>=0&&f<=m)return e.copy(r);let _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(ds,a);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return pu.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(pu,a);let g=1/(p+_+d);return o=_*g,a=d*g,e.copy(n).addScaledVector(us,o).addScaledVector(ds,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xn=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,In):In.fromBufferAttribute(r,o),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Do.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(t.matrixWorld),this.union(Do)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rr),Fo.subVectors(this.max,rr),fs.subVectors(t.a,rr),ps.subVectors(t.b,rr),ms.subVectors(t.c,rr),Mi.subVectors(ps,fs),Si.subVectors(ms,ps),ki.subVectors(fs,ms);let e=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-ki.z,ki.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,ki.z,0,-ki.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-ki.y,ki.x,0];return!fl(e,fs,ps,ms,Fo)||(e=[1,0,0,0,1,0,0,0,1],!fl(e,fs,ps,ms,Fo))?!1:(No.crossVectors(Mi,Si),e=[No.x,No.y,No.z],fl(e,fs,ps,ms,Fo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},si=[new A,new A,new A,new A,new A,new A,new A,new A],In=new A,Do=new Xn,fs=new A,ps=new A,ms=new A,Mi=new A,Si=new A,ki=new A,rr=new A,Fo=new A,No=new A,Gi=new A;function fl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gi.fromArray(i,r);let a=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),c=t.dot(Gi),l=e.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ie=new A,Uo=new Tt,Cp=0,fe=class extends Wn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sh,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=t!==void 0?zc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Uo.fromBufferAttribute(this,e),Uo.applyMatrix3(t),this.setXY(e,Uo.x,Uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ch(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lh(t,this.array)}};var Rr=class extends fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Cr=class extends fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Nt=class extends fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},zp=new Xn,or=new A,pl=new A,Ln=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);let e=or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(pl)),this.expandByPoint(or.copy(t.center).sub(pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ip=0,_n=new Kt,ml=new Pe,gs=new A,dn=new Xn,ar=new Xn,Ve=new A,ne=class i extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(np(t)?Cr:Rr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return ml.lookAt(t),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ar.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(dn.min,ar.min),dn.expandByPoint(Ve),Ve.addVectors(dn.max,ar.max),dn.expandByPoint(Ve)):(dn.expandByPoint(ar.min),dn.expandByPoint(ar.max))}dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ve.fromBufferAttribute(a,l),c&&(gs.fromBufferAttribute(t,l),Ve.add(gs)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new fe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let z=0;z<n.count;z++)a[z]=new A,c[z]=new A;let h=new A,u=new A,d=new A,f=new Tt,m=new Tt,_=new Tt,p=new A,g=new A;function x(z,R,D){l[z]=l[R]=l[D]=1,h.fromBufferAttribute(n,z),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,z),m.fromBufferAttribute(r,R),_.fromBufferAttribute(r,D),u.sub(h),d.sub(h),m.sub(f),_.sub(f);let O=1/(m.x*_.y-_.x*m.y);isFinite(O)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(O),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(O),a[z].add(p),a[R].add(p),a[D].add(p),c[z].add(g),c[R].add(g),c[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let z=0,R=M.length;z<R;++z){let D=M[z],O=D.start,Y=D.count;for(let I=O,Q=O+Y;I<Q;I+=3)x(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new A,T=new A,w=new A,y=new A;function b(z){w.fromBufferAttribute(s,z),y.copy(w);let R=a[z];v.copy(R),v.sub(w.multiplyScalar(w.dot(R))).normalize(),T.crossVectors(y,R);let O=T.dot(c[z])<0?-1:1;o.setXYZW(z,v.x,v.y,v.z,O)}for(let z=0,R=n.count;z<R;++z)l[z]&&b(z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new A,r=new A,o=new A,a=new A,c=new A,l=new A,h=new A,u=new A;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let g=0;g<h;g++)d[m++]=l[f++]}return new fe(d,h,u)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sh,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=mu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=mu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function mu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=pi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var nn=new A,Ds=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?zc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){br("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){br("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ch(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lh(t,this.data.array)}},gl=new A,Pp=new A,Lp=new kt,Pn=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gl.subVectors(n,e).cross(Pp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(gl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Lp.getNormalMatrix(t),s=this.coplanarPoint(gl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Dp=0,Dn=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=Vs,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hl,this.blendDst=kl,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oa,this.stencilZFail=oa,this.stencilZPass=oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new St().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Pn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ei=class extends Dn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xs,cr=new A,ys=new A,_s=new A,vs=new Tt,lr=new Tt,bd=new Kt,Oo=new A,hr=new A,Bo=new A,gu=new Tt,xl=new Tt,xu=new Tt,qi=class extends Pe{constructor(t=new Ei){if(super(),this.isSprite=!0,this.type="Sprite",xs===void 0){xs=new ne;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zr(e,5);xs.setIndex([0,1,2,0,2,3]),xs.setAttribute("position",new Ds(n,3,0,!1)),xs.setAttribute("uv",new Ds(n,2,3,!1))}this.geometry=xs,this.material=t,this.center=new Tt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ys.setFromMatrixScale(this.matrixWorld),bd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),_s.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ys.multiplyScalar(-_s.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ho(Oo.set(-.5,-.5,0),_s,o,ys,s,r),Ho(hr.set(.5,-.5,0),_s,o,ys,s,r),Ho(Bo.set(.5,.5,0),_s,o,ys,s,r),gu.set(0,0),xl.set(1,0),xu.set(1,1);let a=t.ray.intersectTriangle(Oo,hr,Bo,!1,cr);if(a===null&&(Ho(hr.set(-.5,.5,0),_s,o,ys,s,r),xl.set(0,1),a=t.ray.intersectTriangle(Oo,Bo,hr,!1,cr),a===null))return;let c=t.ray.origin.distanceTo(cr);c<t.near||c>t.far||e.push({distance:c,point:cr.clone(),uv:oi.getInterpolation(cr,Oo,hr,Bo,gu,xl,xu,new Tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ho(i,t,e,n,s,r){vs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(lr.x=r*vs.x-s*vs.y,lr.y=s*vs.x+r*vs.y):lr.copy(vs),i.copy(t),i.x+=lr.x,i.y+=lr.y,i.applyMatrix4(bd)}var ri=new A,yl=new A,ko=new A,Go=new A,Ir=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yl.copy(t).add(e).multiplyScalar(.5),ko.copy(e).sub(t).normalize(),Go.copy(this.origin).sub(yl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ko),a=Go.dot(this.direction),c=-Go.dot(ko),l=Go.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(yl).addScaledVector(ko,d),f}intersectSphere(t,e){if(t.radius<0)return null;ri.subVectors(t.center,this.origin);let n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,m=e.x-o.x,_=e.y-o.y,p=e.z-o.z,g=n.x-o.x,x=n.y-o.y,M=n.z-o.z,v=Math.abs(c),T=Math.abs(l),w=Math.abs(h),y,b,z,R,D,O,Y,I,Q,P,N,G;if(v>=T&&v>=w?(z=c,O=u,Q=m,G=g,c>=0?(y=l,b=h,R=d,D=f,Y=_,I=p,P=x,N=M):(y=h,b=l,R=f,D=d,Y=p,I=_,P=M,N=x)):T>=w?(z=l,O=d,Q=_,G=x,l>=0?(y=h,b=c,R=f,D=u,Y=p,I=m,P=M,N=g):(y=c,b=h,R=u,D=f,Y=m,I=p,P=g,N=M)):(z=h,O=f,Q=p,G=M,h>=0?(y=c,b=l,R=u,D=d,Y=m,I=_,P=g,N=x):(y=l,b=c,R=d,D=u,Y=_,I=m,P=x,N=g)),z===0)return null;let B=y/z,V=b/z,j=1/z,lt=R-B*O,ut=D-V*O,W=Y-B*Q,Z=I-V*Q,et=P-B*G,F=N-V*G,q=et*Z-F*W,k=lt*F-ut*et,ct=W*ut-Z*lt;if(s){if(q<0||k<0||ct<0)return null}else if((q<0||k<0||ct<0)&&(q>0||k>0||ct>0))return null;let it=q+k+ct;if(it===0)return null;let ht=j*(q*O+k*Q+ct*G);return(it>0?ht<0:ht>0)?null:this.at(ht/it,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class extends Dn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yu=new Kt,Vi=new Ir,Vo=new Ln,_u=new A,Wo=new A,Xo=new A,qo=new A,_l=new A,Yo=new A,vu=new A,Zo=new A,Vt=class extends Pe{constructor(t=new ne,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Yo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(_l.fromBufferAttribute(u,t),o?Yo.addScaledVector(_l,h):Yo.addScaledVector(_l.sub(e),h))}e.add(Yo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(r),Vi.copy(t.ray).recast(t.near),!(Vo.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Vo,_u)===null||Vi.origin.distanceToSquared(_u)>(t.far-t.near)**2))&&(yu.copy(r).invert(),Vi.copy(t.ray).applyMatrix4(yu),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let p=d[m],g=o[p.materialIndex],x=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=x,T=M;v<T;v+=3){let w=a.getX(v),y=a.getX(v+1),b=a.getX(v+2);s=Jo(this,g,t,n,l,h,u,w,y,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let x=a.getX(p),M=a.getX(p+1),v=a.getX(p+2);s=Jo(this,o,t,n,l,h,u,x,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let p=d[m],g=o[p.materialIndex],x=Math.max(p.start,f.start),M=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let v=x,T=M;v<T;v+=3){let w=v,y=v+1,b=v+2;s=Jo(this,g,t,n,l,h,u,w,y,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let x=p,M=p+1,v=p+2;s=Jo(this,o,t,n,l,h,u,x,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Fp(i,t,e,n,s,r,o,a){let c;if(t.side===Ne?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===zi,a),c===null)return null;Zo.copy(a),Zo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Zo);return l<e.near||l>e.far?null:{distance:l,point:Zo.clone(),object:i}}function Jo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Wo),i.getVertexPosition(c,Xo),i.getVertexPosition(l,qo);let h=Fp(i,t,e,n,Wo,Xo,qo,vu);if(h){let u=new A;oi.getBarycoord(vu,Wo,Xo,qo,u),s&&(h.uv=oi.getInterpolatedAttribute(s,a,c,l,u,new Tt)),r&&(h.uv1=oi.getInterpolatedAttribute(r,a,c,l,u,new Tt)),o&&(h.normal=oi.getInterpolatedAttribute(o,a,c,l,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new A,materialIndex:0};oi.getNormal(Wo,Xo,qo,d.normal),h.face=d,h.barycoord=u}return h}var Pr=class extends rn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=We,h=We,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fs=class extends fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ms=new Kt,Mu=new Kt,$o=[],Su=new Xn,Np=new Kt,ur=new Vt,dr=new Ln,Yi=class extends Vt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Np)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),Su.copy(t.boundingBox).applyMatrix4(Ms),this.boundingBox.union(Su)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),dr.copy(t.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dr.copy(this.boundingSphere),dr.applyMatrix4(n),t.ray.intersectsSphere(dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),Mu.multiplyMatrices(n,Ms),ur.matrixWorld=Mu,ur.raycast(t,$o);for(let o=0,a=$o.length;o<a;o++){let c=$o[o];c.instanceId=r,c.object=this,e.push(c)}$o.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pr(new Float32Array(s*this.count),s,this.count,Ja,bn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wi=new Ln,Up=new Tt(.5,.5),Ko=new A,Ti=class{constructor(t=new Pn,e=new Pn,n=new Pn,s=new Pn,r=new Pn,o=new Pn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],p=r[10],g=r[11],x=r[12],M=r[13],v=r[14],T=r[15];if(s[0].setComponents(l-o,f-h,g-m,T-x).normalize(),s[1].setComponents(l+o,f+h,g+m,T+x).normalize(),s[2].setComponents(l+a,f+u,g+_,T+M).normalize(),s[3].setComponents(l-a,f-u,g-_,T-M).normalize(),n)s[4].setComponents(c,d,p,v).normalize(),s[5].setComponents(l-c,f-d,g-p,T-v).normalize();else if(s[4].setComponents(l-c,f-d,g-p,T-v).normalize(),e===vn)s[5].setComponents(l+c,f+d,g+p,T+v).normalize();else if(e===Cs)s[5].setComponents(c,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){Wi.center.set(0,0,0);let e=Up.distanceTo(t.center);return Wi.radius=.7071067811865476+e,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ko.x=s.normal.x>0?t.max.x:t.min.x,Ko.y=s.normal.y>0?t.max.y:t.min.y,Ko.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bu=new Kt,_a=class i{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ti),n[s].setFromProjectionMatrix(bu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ti),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ns=class extends Dn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Eu=new Kt,Rl=new Ir,jo=new Ln,Qo=new A,Lr=class extends Pe{constructor(t=new ne,e=new Ns){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,t.ray.intersectsSphere(jo)===!1)return;Eu.copy(s).invert(),Rl.copy(t.ray).applyMatrix4(Eu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,_=f;m<_;m++){let p=l.getX(m);Qo.fromBufferAttribute(u,p),Tu(Qo,p,c,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,_=f;m<_;m++)Qo.fromBufferAttribute(u,m),Tu(Qo,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Tu(i,t,e,n,s,r,o){let a=Rl.distanceSqToPoint(i);if(a<e){let c=new A;Rl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Dr=class extends rn{constructor(t=[],e=ji,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fr=class extends rn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var li=class extends rn{constructor(t,e,n=Fn,s,r,o,a=We,c=We,l,h=ci,u=1){if(h!==ci&&h!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Nr=class extends li{constructor(t,e=Fn,n=ji,s,r,o=We,a=We,c,l=ci){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ur=class extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_e=class i extends ne{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(u,2));function m(_,p,g,x,M,v,T,w,y,b,z){let R=v/y,D=T/b,O=v/2,Y=T/2,I=w/2,Q=y+1,P=b+1,N=0,G=0,B=new A;for(let V=0;V<P;V++){let j=V*D-Y;for(let lt=0;lt<Q;lt++){let ut=lt*R-O;B[_]=ut*x,B[p]=j*M,B[g]=I,l.push(B.x,B.y,B.z),B[_]=0,B[p]=0,B[g]=w>0?1:-1,h.push(B.x,B.y,B.z),u.push(lt/y),u.push(1-V/b),N+=1}}for(let V=0;V<b;V++)for(let j=0;j<y;j++){let lt=d+j+Q*V,ut=d+j+Q*(V+1),W=d+(j+1)+Q*(V+1),Z=d+(j+1)+Q*V;c.push(lt,ut,Z),c.push(ut,W,Z),G+=6}a.addGroup(f,G,z),f+=G,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Or=class i extends ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new A,h=new Tt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(a,3)),this.setAttribute("uv",new Nt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},an=class i extends ne{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,_=[],p=n/2,g=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(f,2));function x(){let v=new A,T=new A,w=0,y=(e-t)/n;for(let b=0;b<=r;b++){let z=[],R=b/r,D=R*(e-t)+t;for(let O=0;O<=s;O++){let Y=O/s,I=Y*c+a,Q=Math.sin(I),P=Math.cos(I);T.x=D*Q,T.y=-R*n+p,T.z=D*P,u.push(T.x,T.y,T.z),v.set(Q,y,P).normalize(),d.push(v.x,v.y,v.z),f.push(Y,1-R),z.push(m++)}_.push(z)}for(let b=0;b<s;b++)for(let z=0;z<r;z++){let R=_[z][b],D=_[z+1][b],O=_[z+1][b+1],Y=_[z][b+1];(t>0||z!==0)&&(h.push(R,D,Y),w+=3),(e>0||z!==r-1)&&(h.push(D,O,Y),w+=3)}l.addGroup(g,w,0),g+=w}function M(v){let T=m,w=new Tt,y=new A,b=0,z=v===!0?t:e,R=v===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),m++;let D=m;for(let O=0;O<=s;O++){let I=O/s*c+a,Q=Math.cos(I),P=Math.sin(I);y.x=z*P,y.y=p*R,y.z=z*Q,u.push(y.x,y.y,y.z),d.push(0,R,0),w.x=Q*.5+.5,w.y=P*.5*R+.5,f.push(w.x,w.y),m++}for(let O=0;O<s;O++){let Y=T+O,I=D+O;v===!0?h.push(I,I+1,Y):h.push(I+1,I,Y),b+=3}l.addGroup(g,b,v===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Br=class i extends an{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},va=class i extends ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(r.slice(),3)),this.setAttribute("uv",new Nt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let M=new A,v=new A,T=new A;for(let w=0;w<e.length;w+=3)f(e[w+0],M),f(e[w+1],v),f(e[w+2],T),c(M,v,T,x)}function c(x,M,v,T){let w=T+1,y=[];for(let b=0;b<=w;b++){y[b]=[];let z=x.clone().lerp(v,b/w),R=M.clone().lerp(v,b/w),D=w-b;for(let O=0;O<=D;O++)O===0&&b===w?y[b][O]=z:y[b][O]=z.clone().lerp(R,O/D)}for(let b=0;b<w;b++)for(let z=0;z<2*(w-b)-1;z++){let R=Math.floor(z/2);z%2===0?(d(y[b][R+1]),d(y[b+1][R]),d(y[b][R])):(d(y[b][R+1]),d(y[b+1][R+1]),d(y[b+1][R]))}}function l(x){let M=new A;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(x),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let x=new A;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let v=p(x)/2/Math.PI+.5,T=g(x)/Math.PI+.5;o.push(v,1-T)}m(),u()}function u(){for(let x=0;x<o.length;x+=6){let M=o[x+0],v=o[x+2],T=o[x+4],w=Math.max(M,v,T),y=Math.min(M,v,T);w>.9&&y<.1&&(M<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),T<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,M){let v=x*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function m(){let x=new A,M=new A,v=new A,T=new A,w=new Tt,y=new Tt,b=new Tt;for(let z=0,R=0;z<r.length;z+=9,R+=6){x.set(r[z+0],r[z+1],r[z+2]),M.set(r[z+3],r[z+4],r[z+5]),v.set(r[z+6],r[z+7],r[z+8]),w.set(o[R+0],o[R+1]),y.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),T.copy(x).add(M).add(v).divideScalar(3);let D=p(T);_(w,R+0,x,D),_(y,R+2,M,D),_(b,R+4,v,D)}}function _(x,M,v,T){T<0&&x.x===1&&(o[M]=x.x-1),v.x===0&&v.z===0&&(o[M]=T/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ot("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Tt:new A);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new A,s=[],r=[],o=[],a=new A,c=new Kt;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new A)}r[0]=new A,o[0]=new A;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Jt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Us=class extends pn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ma=class extends Us{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function hh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var wu=new A,Au=new A,vl=new hh,Ml=new hh,Sl=new hh,Sa=class extends pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new A){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Au.subVectors(s[0],s[1]).add(s[0]),l=Au);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(wu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),vl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,_,p),Ml.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,_,p),Sl.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,_,p)}else this.curveType==="catmullrom"&&(vl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ml.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Sl.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(vl.calc(c),Ml.calc(c),Sl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ru(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Op(i,t){let e=1-i;return e*e*t}function Bp(i,t){return 2*(1-i)*i*t}function Hp(i,t){return i*i*t}function xr(i,t,e,n){return Op(i,t)+Bp(i,e)+Hp(i,n)}function kp(i,t){let e=1-i;return e*e*e*t}function Gp(i,t){let e=1-i;return 3*e*e*i*t}function Vp(i,t){return 3*(1-i)*i*i*t}function Wp(i,t){return i*i*i*t}function yr(i,t,e,n,s){return kp(i,t)+Gp(i,e)+Vp(i,n)+Wp(i,s)}var Hr=class extends pn{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yr(t,s.x,r.x,o.x,a.x),yr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ba=class extends pn{constructor(t=new A,e=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new A){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yr(t,s.x,r.x,o.x,a.x),yr(t,s.y,r.y,o.y,a.y),yr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kr=class extends pn{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends pn{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gr=class extends pn{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xr(t,s.x,r.x,o.x),xr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends pn{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xr(t,s.x,r.x,o.x),xr(t,s.y,r.y,o.y),xr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vr=class extends pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Ru(a,c.x,l.x,h.x,u.x),Ru(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},Cu=Object.freeze({__proto__:null,ArcCurve:Ma,CatmullRomCurve3:Sa,CubicBezierCurve:Hr,CubicBezierCurve3:ba,EllipseCurve:Us,LineCurve:kr,LineCurve3:Ea,QuadraticBezierCurve:Gr,QuadraticBezierCurve3:Ta,SplineCurve:Vr}),wa=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Cu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Wr=class extends wa{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new kr(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Gr(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Hr(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s),new Tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Vr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Us(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Os=class extends Wr{constructor(t){super(t),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Wr().fromJSON(s))}return this}};function Xp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ed(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=$p(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let d=e;d<s;d+=e){let f=i[d],m=i[d+1];f<a&&(a=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Xr(r,o,e,a,c,l,0),o}function Ed(i,t,e,n,s){let r;if(s===a0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=zu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=zu(o/n|0,i[o],i[o+1],r);return r&&Bs(r,r.next)&&(Yr(r),r=r.next),r}function Zi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Bs(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Yr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&e0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Yp(i,n,s,r):qp(i)){t.push(c.i,i.i,l.i),Yr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Zp(Zi(i),t),Xr(i,t,e,n,s,r,2)):o===2&&Jp(i,t,e,n,s,r):Xr(Zi(i),t,e,n,s,r,1);break}}}function qp(i){let t=i.prev,e=i,n=i.next;if(Ee(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&fr(s,a,r,c,o,l,m.x,m.y)&&Ee(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Yp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ee(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),m=Math.min(h,u,d),_=Math.max(a,c,l),p=Math.max(h,u,d),g=Cl(f,m,t,e,n),x=Cl(_,p,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=g&&v&&v.z<=x;){if(M.x>=f&&M.x<=_&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&fr(a,h,c,u,l,d,M.x,M.y)&&Ee(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=_&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&fr(a,h,c,u,l,d,v.x,v.y)&&Ee(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=_&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&fr(a,h,c,u,l,d,M.x,M.y)&&Ee(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=x;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&fr(a,h,c,u,l,d,v.x,v.y)&&Ee(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Zp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Bs(n,s)&&wd(n,e,e.next,s)&&qr(n,s)&&qr(s,n)&&(t.push(n.i,e.i,s.i),Yr(e),Yr(e.next),e=i=s),e=e.next}while(e!==i);return Zi(e)}function Jp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&s0(o,a)){let c=Ad(o,a);o=Zi(o,o.next),c=Zi(c,c.next),Xr(o,t,e,n,s,r,0),Xr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function $p(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Ed(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(i0(l))}s.sort(Kp);for(let r=0;r<s.length;r++)e=jp(s[r],e);return e}function Kp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function jp(i,t){let e=Qp(i,t);if(!e)return t;let n=Ad(e,i);return Zi(n,n.next),Zi(e,e.next)}function Qp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Bs(i,e))return e;do{if(Bs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Td(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);qr(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&t0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function t0(i,t){return Ee(i.prev,i,t.prev)<0&&Ee(t.next,i,i.next)<0}function e0(i,t,e,n){let s=i;do s.z===0&&(s.z=Cl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,n0(s)}function n0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Cl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function i0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Td(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function fr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Td(i,t,e,n,s,r,o,a)}function s0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!r0(i,t)&&(qr(i,t)&&qr(t,i)&&o0(i,t)&&(Ee(i.prev,i,t.prev)||Ee(i,t.prev,t))||Bs(i,t)&&Ee(i.prev,i,i.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Bs(i,t){return i.x===t.x&&i.y===t.y}function wd(i,t,e,n){let s=ea(Ee(i,t,e)),r=ea(Ee(i,t,n)),o=ea(Ee(e,n,i)),a=ea(Ee(e,n,t));return!!(s!==r&&o!==a||s===0&&ta(i,e,t)||r===0&&ta(i,n,t)||o===0&&ta(e,i,n)||a===0&&ta(e,t,n))}function ta(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ea(i){return i>0?1:i<0?-1:0}function r0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&wd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qr(i,t){return Ee(i.prev,i,i.next)<0?Ee(i,t,i.next)>=0&&Ee(i,i.prev,t)>=0:Ee(i,t,i.prev)<0||Ee(i,i.next,t)<0}function o0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ad(i,t){let e=zl(i.i,i.x,i.y),n=zl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zu(i,t,e,n){let s=zl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Yr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function a0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Il=class{static triangulate(t,e,n=2){return Xp(t,e,n)}},ws=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Iu(t),Pu(n,t);let o=t.length;e.forEach(Iu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Pu(n,e[c]);let a=Il.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Iu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Pu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var hi=class i extends va{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Le=class i extends ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let x=g*d-o;for(let M=0;M<l;M++){let v=M*u-r;m.push(v,-x,0),_.push(0,0,1),p.push(M/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<a;x++){let M=x+l*g,v=x+l*(g+1),T=x+1+l*(g+1),w=x+1+l*g;f.push(M,v,w),f.push(v,T,w)}this.setIndex(f),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Zr=class i extends ne{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new A,m=new Tt;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let g=r+p/n*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<s;_++){let p=_*(n+1);for(let g=0;g<n;g++){let x=g+p,M=x,v=x+n+1,T=x+n+2,w=x+1;a.push(M,v,w),a.push(v,T,w)}}this.setIndex(a),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Jr=class i extends ne{constructor(t=new Os([new Tt(0,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Nt(s,3)),this.setAttribute("normal",new Nt(r,3)),this.setAttribute("uv",new Nt(o,2));function l(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,m=d.holes;ws.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){let x=m[p];ws.isClockWise(x)===!0&&(m[p]=x.reverse())}let _=ws.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){let x=m[p];f=f.concat(x)}for(let p=0,g=f.length;p<g;p++){let x=f[p];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let p=0,g=_.length;p<g;p++){let x=_[p],M=x[0]+u,v=x[1]+u,T=x[2]+u;n.push(M,v,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return c0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function c0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var wi=class i extends ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new A,d=new A,f=[],m=[],_=[],p=[];for(let g=0;g<=n;g++){let x=[],M=g/n,v=o+M*a,T=t*Math.cos(v),w=Math.sqrt(t*t-T*T),y=0;g===0&&o===0?y=.5/e:g===n&&c===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let z=b/e,R=s+z*r;u.x=-w*Math.cos(R),u.y=T,u.z=w*Math.sin(R),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(z+y,1-M),x.push(l++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){let M=h[g][x+1],v=h[g][x],T=h[g+1][x],w=h[g+1][x+1];(g!==0||o>0)&&f.push(M,v,w),(g!==n-1||c<Math.PI)&&f.push(v,T,w)}this.setIndex(f),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qn=class i extends ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new A,f=new A,m=new A;for(let _=0;_<=n;_++){let p=o+_/n*a;for(let g=0;g<=s;g++){let x=g/s*r;f.x=(t+e*Math.cos(p))*Math.cos(x),f.y=(t+e*Math.cos(p))*Math.sin(x),f.z=e*Math.sin(p),l.push(f.x,f.y,f.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let g=(s+1)*_+p-1,x=(s+1)*(_-1)+p-1,M=(s+1)*(_-1)+p,v=(s+1)*_+p;c.push(g,x,v),c.push(x,M,v)}this.setIndex(c),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Lu(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Lu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function tn(i){let t={};for(let e=0;e<i.length;e++){let n=ts(i[e]);for(let s in n)t[s]=n[s]}return t}function Lu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function l0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var Rd={clone:ts,merge:tn},h0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends Dn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h0,this.fragmentShader=u0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=l0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new St().setHex(s.value);break;case"v2":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new A().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Se().fromArray(s.value);break;case"m3":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Aa=class extends Sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ce=class extends Dn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=po,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $r=class extends Dn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=po,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Ga,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ra=class extends Dn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ca=class extends Dn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ss(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function na(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},za=class extends Ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tl,endingEnd:Tl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wl:r=t,a=2*e-n;break;case Al:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case wl:o=t,c=2*n-e;break;case Al:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),_=m*m,p=_*m,g=-d*p+2*d*_-d*m,x=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*m+1,M=(-1-f)*p+(1.5+f)*_+.5*m,v=f*p-f*_;for(let T=0;T!==a;++T)r[T]=g*o[h+T]+x*o[l+T]+M*o[c+T]+v*o[u+T];return r}},Ia=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Pa=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},La=class extends Ai{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),_=1-m;for(let p=0;p!==a;++p)r[p]=o[l+p]*_+o[c+p]*m;return r}let d=a*2,f=t-1;for(let m=0;m!==a;++m){let _=o[l+m],p=o[c+m],g=f*d+m*2,x=u[g],M=u[g+1],v=t*d+m*2,T=h[v],w=h[v+1],y=f0(n,e,x,T,s);r[m]=Cd(y,_,M,w,p)}return r}};function Cd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function d0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function f0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Cd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=d0(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ss(e,this.TimeBufferType),this.values=Ss(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ss(t.times,Array),values:Ss(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),na(t.settings)&&(n.settings={inTangents:Ss(t.settings.inTangents,Array),outTangents:Ss(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new La(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _r:e=this.InterpolantFactoryMethodDiscrete;break;case ma:e=this.InterpolantFactoryMethodLinear;break;case ra:e=this.InterpolantFactoryMethodSmooth;break;case El:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return ma;case this.InterpolantFactoryMethodSmooth:return ra;case this.InterpolantFactoryMethodBezier:return El}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;na(this.settings)&&(Du(this.settings.inTangents,t),Du(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;na(this.settings)&&(Fu(this.settings.inTangents,t),Fu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ht("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Ht("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&ip(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ht("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ra,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let _=e[u+m];if(_!==e[d+m]||_!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,na(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Du(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Fu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=ma;var Ri=class extends mn{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=_r;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};Da.prototype.ValueTypeName="color";var Fa=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};Fa.prototype.ValueTypeName="number";var Na=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Xe.slerpFlat(r,0,o,l-a,o,l,c);return r}},Kr=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Na(this.times,this.values,this.getValueSize(),t)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends mn{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=_r;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};Ua.prototype.ValueTypeName="vector";var Oa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zd=new Oa,Ba=class{constructor(t){this.manager=t!==void 0?t:zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hs=class extends Pe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},jr=class extends Hs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},bl=new Kt,Nu=new A,Uu=new A,Qr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ti,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Nu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nu),Uu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){bl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(bl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Cs||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(bl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ia=new A,sa=new Xe,Gn=new A,to=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ia,sa,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,Gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ia,sa,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,Gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bi=new A,Ou=new Tt,Bu=new Tt,Qe=class extends to{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,Ou,Bu),e.subVectors(Bu,Ou)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Pl=class extends Qr{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0}},eo=class extends Hs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Pl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},no=class extends to{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ll=class extends Qr{constructor(){super(new no(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},io=class extends Hs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new Ll}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var bs=-90,Es=1,ks=class extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(bs,Es,t,e);s.layers=this.layers,this.add(s);let r=new Qe(bs,Es,t,e);r.layers=this.layers,this.add(r);let o=new Qe(bs,Es,t,e);o.layers=this.layers,this.add(o);let a=new Qe(bs,Es,t,e);a.layers=this.layers,this.add(a);let c=new Qe(bs,Es,t,e);c.layers=this.layers,this.add(c);let l=new Qe(bs,Es,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ha=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},so=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=p0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function p0(){this._document.hidden===!1&&this.reset()}var dh="\\[\\]\\.:\\/",m0=new RegExp("["+dh+"]","g"),fh="[^"+dh+"]",g0="[^"+dh.replace("\\.","")+"]",x0=/((?:WC+[\/:])*)/.source.replace("WC",fh),y0=/(WCOD+)?/.source.replace("WCOD",g0),_0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fh),v0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fh),M0=new RegExp("^"+x0+y0+_0+v0+"$"),S0=["material","materials","bones","map"],Dl=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(m0,"")}static parseTrackName(t){let e=M0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);S0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Dl;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q1=new Float32Array(1);var _h=class _h{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};_h.prototype.isMatrix2=!0;var Fl=_h;function ph(i,t,e,n){let s=b0(n);switch(e){case Ql:return i*t;case Ja:return i*t/s.components*s.byteLength;case $a:return i*t/s.components*s.byteLength;case Ii:return i*t*2/s.components*s.byteLength;case Ka:return i*t*2/s.components*s.byteLength;case th:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case ja:return i*t*4/s.components*s.byteLength;case ao:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lo:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tc:case nc:return Math.max(i,16)*Math.max(t,8)/4;case Qa:case ec:return Math.max(i,8)*Math.max(t,8)/2;case ic:case sc:case oc:case ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rc:case uo:case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case bc:case Ec:case Tc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wc:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fo:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function b0(i){switch(i){case ln:case Jl:return{byteLength:1,components:1};case Xs:case $l:case Nn:return{byteLength:2,components:1};case Ya:case Za:return{byteLength:2,components:4};case Fn:case qa:case bn:return{byteLength:4,components:1};case Kl:case jl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function jd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function R0(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var C0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z0=`#ifdef USE_ALPHAHASH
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
#endif`,I0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F0=`#ifdef USE_AOMAP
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
#endif`,N0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U0=`#ifdef USE_BATCHING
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
#endif`,O0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,B0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G0=`#ifdef USE_IRIDESCENCE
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
#endif`,V0=`#ifdef USE_BUMPMAP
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,j0=`#define PI 3.141592653589793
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
} // validated`,Q0=`vec3 transformedNormal = objectNormal;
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
#endif`,tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,em=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",rm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,om=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mm=`#ifdef USE_GRADIENTMAP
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
}`,gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_m=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vm=`#ifdef USE_ENVMAP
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
#endif`,Mm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tm=`PhysicalMaterial material;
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
#endif`,wm=`uniform sampler2D dfgLUT;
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
}`,Am=`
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
#endif`,Rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Om=`#if defined( USE_POINTS_UV )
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
#endif`,Bm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`#ifdef USE_MORPHTARGETS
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
#endif`,Xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Km=`#ifdef USE_NORMALMAP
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
#endif`,jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ig=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fg=`float getShadowMask() {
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
}`,pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,yg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cg=`uniform sampler2D t2D;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`uniform float backgroundBlurriness;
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`#include <common>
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
}`,Fg=`#if DEPTH_PACKING == 3200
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
}`,Ng=`#define DISTANCE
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
}`,Ug=`#define DISTANCE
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`uniform float scale;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Wg=`#define LAMBERT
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
}`,Xg=`#define LAMBERT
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
}`,qg=`#define MATCAP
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
}`,Yg=`#define MATCAP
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
}`,Zg=`#define NORMAL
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
}`,Jg=`#define NORMAL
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
}`,$g=`#define PHONG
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
}`,Kg=`#define PHONG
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
}`,jg=`#define STANDARD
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
}`,Qg=`#define STANDARD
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
}`,tx=`#define TOON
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
}`,ex=`#define TOON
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
}`,nx=`uniform float size;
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
}`,ix=`uniform vec3 diffuse;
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
}`,sx=`#include <common>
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
}`,rx=`uniform vec3 color;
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
}`,ox=`uniform float rotation;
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
}`,ax=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:C0,alphahash_pars_fragment:z0,alphamap_fragment:I0,alphamap_pars_fragment:P0,alphatest_fragment:L0,alphatest_pars_fragment:D0,aomap_fragment:F0,aomap_pars_fragment:N0,batching_pars_vertex:U0,batching_vertex:O0,begin_vertex:B0,beginnormal_vertex:H0,bsdfs:k0,iridescence_fragment:G0,bumpmap_pars_fragment:V0,clipping_planes_fragment:W0,clipping_planes_pars_fragment:X0,clipping_planes_pars_vertex:q0,clipping_planes_vertex:Y0,color_fragment:Z0,color_pars_fragment:J0,color_pars_vertex:$0,color_vertex:K0,common:j0,defaultnormal_vertex:Q0,displacementmap_pars_vertex:tm,displacementmap_vertex:em,emissivemap_fragment:nm,emissivemap_pars_fragment:im,colorspace_fragment:sm,colorspace_pars_fragment:rm,envmap_fragment:om,envmap_common_pars_fragment:am,envmap_pars_fragment:cm,envmap_pars_vertex:lm,envmap_physical_pars_fragment:vm,envmap_vertex:hm,fog_vertex:um,fog_pars_vertex:dm,fog_fragment:fm,fog_pars_fragment:pm,gradientmap_pars_fragment:mm,lightmap_pars_fragment:gm,lights_lambert_fragment:xm,lights_lambert_pars_fragment:ym,lights_pars_begin:_m,lights_toon_fragment:Mm,lights_toon_pars_fragment:Sm,lights_phong_fragment:bm,lights_phong_pars_fragment:Em,lights_physical_fragment:Tm,lights_physical_pars_fragment:wm,lights_fragment_begin:Am,lights_fragment_maps:Rm,lights_fragment_end:Cm,lightprobes_pars_fragment:zm,logdepthbuf_fragment:Im,logdepthbuf_pars_fragment:Pm,logdepthbuf_pars_vertex:Lm,logdepthbuf_vertex:Dm,map_fragment:Fm,map_pars_fragment:Nm,map_particle_fragment:Um,map_particle_pars_fragment:Om,metalnessmap_fragment:Bm,metalnessmap_pars_fragment:Hm,morphinstance_vertex:km,morphcolor_vertex:Gm,morphnormal_vertex:Vm,morphtarget_pars_vertex:Wm,morphtarget_vertex:Xm,normal_fragment_begin:qm,normal_fragment_maps:Ym,normal_pars_fragment:Zm,normal_pars_vertex:Jm,normal_vertex:$m,normalmap_pars_fragment:Km,clearcoat_normal_fragment_begin:jm,clearcoat_normal_fragment_maps:Qm,clearcoat_pars_fragment:tg,iridescence_pars_fragment:eg,opaque_fragment:ng,packing:ig,premultiplied_alpha_fragment:sg,project_vertex:rg,dithering_fragment:og,dithering_pars_fragment:ag,roughnessmap_fragment:cg,roughnessmap_pars_fragment:lg,shadowmap_pars_fragment:hg,shadowmap_pars_vertex:ug,shadowmap_vertex:dg,shadowmask_pars_fragment:fg,skinbase_vertex:pg,skinning_pars_vertex:mg,skinning_vertex:gg,skinnormal_vertex:xg,specularmap_fragment:yg,specularmap_pars_fragment:_g,tonemapping_fragment:vg,tonemapping_pars_fragment:Mg,transmission_fragment:Sg,transmission_pars_fragment:bg,uv_pars_fragment:Eg,uv_pars_vertex:Tg,uv_vertex:wg,worldpos_vertex:Ag,background_vert:Rg,background_frag:Cg,backgroundCube_vert:zg,backgroundCube_frag:Ig,cube_vert:Pg,cube_frag:Lg,depth_vert:Dg,depth_frag:Fg,distance_vert:Ng,distance_frag:Ug,equirect_vert:Og,equirect_frag:Bg,linedashed_vert:Hg,linedashed_frag:kg,meshbasic_vert:Gg,meshbasic_frag:Vg,meshlambert_vert:Wg,meshlambert_frag:Xg,meshmatcap_vert:qg,meshmatcap_frag:Yg,meshnormal_vert:Zg,meshnormal_frag:Jg,meshphong_vert:$g,meshphong_frag:Kg,meshphysical_vert:jg,meshphysical_frag:Qg,meshtoon_vert:tx,meshtoon_frag:ex,points_vert:nx,points_frag:ix,shadow_vert:sx,shadow_frag:rx,sprite_vert:ox,sprite_frag:ax},Rt={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Jn={basic:{uniforms:tn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:tn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:tn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:tn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:tn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new St(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:tn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:tn([Rt.points,Rt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:tn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:tn([Rt.common,Rt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:tn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:tn([Rt.sprite,Rt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:tn([Rt.common,Rt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:tn([Rt.lights,Rt.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Jn.physical={uniforms:tn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Ic={r:0,b:0,g:0},cx=new Kt,Qd=new kt;Qd.set(-1,0,0,0,1,0,0,0,1);function lx(i,t,e,n,s,r){let o=new St(0),a=s===!0?0:1,c,l,h=null,u=0,d=null;function f(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let v=x.backgroundBlurriness>0;M=t.get(M,v)}return M}function m(x){let M=!1,v=f(x);v===null?p(o,a):v&&v.isColor&&(p(v,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,M){let v=f(M);v&&v.isCubeTexture?(l===void 0&&(l=new Vt(new _e(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:ts(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(cx.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Qd),l.material.toneMapped=te.getTransfer(v.colorSpace)!==ae,(h!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Vt(new Le(2,2),new Sn({name:"BackgroundMaterial",uniforms:ts(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=te.getTransfer(v.colorSpace)!==ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,M){x.getRGB(Ic,uh(i)),e.buffers.color.setClear(Ic.r,Ic.g,Ic.b,M,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),a=M,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(o,a)},render:m,addToRenderList:_,dispose:g}}function hx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(D,O,Y,I,Q){let P=!1,N=u(D,I,Y,O);r!==N&&(r=N,l(r.object)),P=f(D,I,Y,Q),P&&m(D,I,Y,Q),Q!==null&&t.update(Q,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,v(D,O,Y,I),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,O,Y,I){let Q=I.wireframe===!0,P=n[O.id];P===void 0&&(P={},n[O.id]=P);let N=D.isInstancedMesh===!0?D.id:0,G=P[N];G===void 0&&(G={},P[N]=G);let B=G[Y.id];B===void 0&&(B={},G[Y.id]=B);let V=B[Q];return V===void 0&&(V=d(c()),B[Q]=V),V}function d(D){let O=[],Y=[],I=[];for(let Q=0;Q<e;Q++)O[Q]=0,Y[Q]=0,I[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:Y,attributeDivisors:I,object:D,attributes:{},index:null}}function f(D,O,Y,I){let Q=r.attributes,P=O.attributes,N=0,G=Y.getAttributes();for(let B in G)if(G[B].location>=0){let j=Q[B],lt=P[B];if(lt===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(lt=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(lt=D.instanceColor)),j===void 0||j.attribute!==lt||lt&&j.data!==lt.data)return!0;N++}return r.attributesNum!==N||r.index!==I}function m(D,O,Y,I){let Q={},P=O.attributes,N=0,G=Y.getAttributes();for(let B in G)if(G[B].location>=0){let j=P[B];j===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(j=D.instanceColor));let lt={};lt.attribute=j,j&&j.data&&(lt.data=j.data),Q[B]=lt,N++}r.attributes=Q,r.attributesNum=N,r.index=I}function _(){let D=r.newAttributes;for(let O=0,Y=D.length;O<Y;O++)D[O]=0}function p(D){g(D,0)}function g(D,O){let Y=r.newAttributes,I=r.enabledAttributes,Q=r.attributeDivisors;Y[D]=1,I[D]===0&&(i.enableVertexAttribArray(D),I[D]=1),Q[D]!==O&&(i.vertexAttribDivisor(D,O),Q[D]=O)}function x(){let D=r.newAttributes,O=r.enabledAttributes;for(let Y=0,I=O.length;Y<I;Y++)O[Y]!==D[Y]&&(i.disableVertexAttribArray(Y),O[Y]=0)}function M(D,O,Y,I,Q,P,N){N===!0?i.vertexAttribIPointer(D,O,Y,Q,P):i.vertexAttribPointer(D,O,Y,I,Q,P)}function v(D,O,Y,I){_();let Q=I.attributes,P=Y.getAttributes(),N=O.defaultAttributeValues;for(let G in P){let B=P[G];if(B.location>=0){let V=Q[G];if(V===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(V=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(V=D.instanceColor)),V!==void 0){let j=V.normalized,lt=V.itemSize,ut=t.get(V);if(ut===void 0)continue;let W=ut.buffer,Z=ut.type,et=ut.bytesPerElement,F=Z===i.INT||Z===i.UNSIGNED_INT||V.gpuType===qa;if(V.isInterleavedBufferAttribute){let q=V.data,k=q.isInterleavedBuffer===!0?q.stride:q.itemSize,ct=V.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let it=0;it<B.locationSize;it++)g(B.location+it,q.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let it=0;it<B.locationSize;it++)p(B.location+it);i.bindBuffer(i.ARRAY_BUFFER,W);for(let it=0;it<B.locationSize;it++)M(B.location+it,lt/B.locationSize,Z,j,k*et,(ct+lt/B.locationSize*it)*et,F)}else{if(V.isInstancedBufferAttribute){for(let q=0;q<B.locationSize;q++)g(B.location+q,V.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let q=0;q<B.locationSize;q++)p(B.location+q);i.bindBuffer(i.ARRAY_BUFFER,W);for(let q=0;q<B.locationSize;q++)M(B.location+q,lt/B.locationSize,Z,j,lt*et,lt/B.locationSize*q*et,F)}}else if(N!==void 0){let j=N[G];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(B.location,j);break;case 3:i.vertexAttrib3fv(B.location,j);break;case 4:i.vertexAttrib4fv(B.location,j);break;default:i.vertexAttrib1fv(B.location,j)}}}}x()}function T(){z();for(let D in n){let O=n[D];for(let Y in O){let I=O[Y];for(let Q in I){let P=I[Q];for(let N in P)h(P[N].object),delete P[N];delete I[Q]}}delete n[D]}}function w(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let Y in O){let I=O[Y];for(let Q in I){let P=I[Q];for(let N in P)h(P[N].object),delete P[N];delete I[Q]}}delete n[D.id]}function y(D){for(let O in n){let Y=n[O];for(let I in Y){let Q=Y[I];if(Q[D.id]===void 0)continue;let P=Q[D.id];for(let N in P)h(P[N].object),delete P[N];delete Q[D.id]}}}function b(D){for(let O in n){let Y=n[O],I=D.isInstancedMesh===!0?D.id:0,Q=Y[I];if(Q!==void 0){for(let P in Q){let N=Q[P];for(let G in N)h(N[G].object),delete N[G];delete Q[P]}delete Y[I],Object.keys(Y).length===0&&delete n[O]}}}function z(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function ux(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function dx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Un&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let b=y===Nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==ln&&y!==bn&&!b&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Ot("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,maxSamples:T,samples:w}}function fx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Pn,a=new kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{let x=r?0:n,M=x*4,v=g.clippingState||null;c.value=v,v=h(m,d,M,f);for(let T=0;T!==M;++T)v[T]=e[T];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=c.value,m!==!0||p===null){let g=f+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,v=f;M!==_;++M,v+=4)o.copy(u[M]).applyMatrix4(x,a),o.normal.toArray(p,v),p[v+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var yo=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Dr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _e(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:$i});r.uniforms.tEquirect.value=e;let o=new Vt(s,r),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=sn),new ks(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Id=256,px=3,mx=20,tf=256,ef=16,gx=3,xx=new A,yx=new St,Ys=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ks(1,10,null),this._boxMesh=new Vt(new _e(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=xx}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(yx));let p=new ks(n,s,h);return p.position.copy(a),p.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Id,ah(t))}_fromTexture(t,e){t.mapping===ji||t.mapping===Ws?this._setSize(t.image.length===0?Id:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Pd(t,!1,!1),n=Math.log2(t)-px;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ji||t.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ld()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_x(),this._integrationMaterial=vx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ef);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-gx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(tf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Mx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Pd(i,t,e){return new yo(i,{minFilter:ui,generateMipmaps:t,type:Nn,colorSpace:vr,depthBuffer:e})}function _o(i,t,e){return new Sn({name:i,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:Ne,blending:$i,depthTest:!1,depthWrite:!1})}function _x(){return _o("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tf}u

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
	`)}function vx(){return _o("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ef}},`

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
	`)}function Mx(){return _o("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mx}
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
	`)}function Ld(){return _o("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dd(){return _o("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Sx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Va||f===Wa)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new yo(m.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",l),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Va||f===Wa,_=f===ji||f===Ws;if(m||_){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Ys(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let x=d.image;return m&&x&&x.height>0||_&&x&&c(x)?(n===null&&(n=new Ys(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===Va?d.mapping=ji:f===Wa&&(d.mapping=Ws),d}function c(d){let f=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function l(d){let f=d.target;f.removeEventListener("dispose",l);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function bx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&pr("WebGLRenderer: "+n+" extension not supported."),s}}}function Ex(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function u(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let x=_!==null?_.array.length:p.array.length/3-1,M=p.count>=65535?Cr:Rr,v=new M(Math.ceil(x/3)*6,1),T=v.array;if(_!==null){let y=_.array;g=_.version;for(let b=0,z=0;b<x;b+=3){let R=y[b+0],D=y[b+1],O=y[b+2];T[z++]=R,T[z++]=D,T[z++]=D,T[z++]=O,T[z++]=O,T[z++]=R}}else{g=p.version;for(let y=0,b=0;y<x;y+=3){let z=y+0,R=y+1,D=y+2;T[b++]=z,T[b++]=R,T[b++]=R,T[b++]=D,T[b++]=D,T[b++]=z}}v.version=g;let w=r.get(m);w&&t.remove(w),r.set(m,v)}function d(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let _=s[m].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function Tx(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function wx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ht("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ax(i,t,e){let n=new WeakMap,s=new Se;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let z=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",z)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*T*4*u),y=new Er(w,v,T,u);y.type=bn,y.needsUpdate=!0;let b=M*4;for(let R=0;R<u;R++){let D=p[R],O=g[R],Y=x[R],I=v*T*4*R;for(let Q=0;Q<D.count;Q++){let P=Q*b;f===!0&&(s.fromBufferAttribute(D,Q),w[I+P+0]=s.x,w[I+P+1]=s.y,w[I+P+2]=s.z,w[I+P+3]=0),m===!0&&(s.fromBufferAttribute(O,Q),w[I+P+4]=s.x,w[I+P+5]=s.y,w[I+P+6]=s.z,w[I+P+7]=0),_===!0&&(s.fromBufferAttribute(Y,Q),w[I+P+8]=s.x,w[I+P+9]=s.y,w[I+P+10]=s.z,w[I+P+11]=Y.itemSize===4?s.w:1)}}d={count:u,texture:y,size:new Tt(v,T)},n.set(a,d),a.addEventListener("dispose",z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Rx(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Cx={[Gl]:"LINEAR_TONE_MAPPING",[Vl]:"REINHARD_TONE_MAPPING",[Wl]:"CINEON_TONE_MAPPING",[ro]:"ACES_FILMIC_TONE_MAPPING",[ql]:"AGX_TONE_MAPPING",[Yl]:"NEUTRAL_TONE_MAPPING",[Xl]:"CUSTOM_TONE_MAPPING"};function zx(i,t,e,n,s,r){let o=new fn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new ne;h.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let u=new Aa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Vt(h,u),f=new no(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,x=null,M=[],v=!1;this.setSize=function(T,w){o.setSize(T,w),a!==null&&a.setSize(T,w),c!==null&&c.setSize(T,w);for(let y=0;y<M.length;y++){let b=M[y];b.setSize&&b.setSize(T,w)}},this.setEffects=function(T){M=T,v=M.length>0&&M[0].isRenderPass===!0;let w=o.width,y=o.height;M.length>0&&a===null&&(a=new fn(w,y,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),c=new fn(w,y,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(z=>z.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new li(w,y),r===!0&&(l.format=di,l.type=Qi)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let z=0;z<M.length;z++){let R=M[z];R.setSize&&R.setSize(w,y),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(T,w){if(p||T.toneMapping===Yn&&M.length===0)return!1;if(x=w,w!==null){let y=w.width,b=w.height;(o.width!==y||o.height!==b)&&this.setSize(y,b)}return v===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=Yn,!0},this.hasRenderPass=function(){return v},this.end=function(T,w){T.toneMapping=g,p=!0;let y=o,b=a;for(let z=0;z<M.length;z++){let R=M[z];R.enabled!==!1&&(R.render(T,b,y,w),R.needsSwap!==!1&&(y=b,b=b===a?c:a))}if(m!==T.outputColorSpace||_!==T.toneMapping){m=T.outputColorSpace,_=T.toneMapping,u.defines={},te.getTransfer(m)===ae&&(u.defines.SRGB_TRANSFER="");let z=Cx[_];z&&(u.defines[z]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(x),T.render(d,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var nf=new rn,sf=new li(1,1),rf=new Nr(1),of=new Er,af=new ya,cf=new Dr,Fd=[],Nd=[],Ud=new Float32Array(16),Od=new Float32Array(9),Bd=new Float32Array(4);function Zs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Fd[s];if(r===void 0&&(r=new Float32Array(s),Fd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Dc(i,t){let e=Nd[t];e===void 0&&(e=new Int32Array(t),Nd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ix(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function Fx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Ue(e,n))return;Bd.set(n),i.uniformMatrix2fv(this.addr,!1,Bd),Oe(e,n)}}function Nx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Ue(e,n))return;Od.set(n),i.uniformMatrix3fv(this.addr,!1,Od),Oe(e,n)}}function Ux(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Ue(e,n))return;Ud.set(n),i.uniformMatrix4fv(this.addr,!1,Ud),Oe(e,n)}}function Ox(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function Gx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function Fc(i){return i.version===0&&(i.compareFunction=ih,i.needsUpdate=!0),i}function qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fc(sf):r=nf,e.setTexture2D(t||r,s)}function Yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||af,s)}function Zx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fc(rf):r=cf,e.setTextureCube(t||r,s)}function Jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||of,s)}function $x(i){switch(i){case 5126:return Ix;case 35664:return Px;case 35665:return Lx;case 35666:return Dx;case 35674:return Fx;case 35675:return Nx;case 35676:return Ux;case 5124:case 35670:return Ox;case 35667:case 35671:return Bx;case 35668:case 35672:return Hx;case 35669:case 35673:return kx;case 5125:return Gx;case 36294:return Vx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return Jx}}function Kx(i,t){i.uniform1fv(this.addr,t)}function jx(i,t){let e=Zs(t,this.size,2);i.uniform2fv(this.addr,e)}function Qx(i,t){let e=Zs(t,this.size,3);i.uniform3fv(this.addr,e)}function ty(i,t){let e=Zs(t,this.size,4);i.uniform4fv(this.addr,e)}function ey(i,t){let e=Zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ny(i,t){let e=Zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function iy(i,t){let e=Zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sy(i,t){i.uniform1iv(this.addr,t)}function ry(i,t){i.uniform2iv(this.addr,t)}function oy(i,t){i.uniform3iv(this.addr,t)}function ay(i,t){i.uniform4iv(this.addr,t)}function cy(i,t){i.uniform1uiv(this.addr,t)}function ly(i,t){i.uniform2uiv(this.addr,t)}function hy(i,t){i.uniform3uiv(this.addr,t)}function uy(i,t){i.uniform4uiv(this.addr,t)}function dy(i,t,e){let n=this.cache,s=t.length,r=Dc(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Fc(sf):o=nf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function fy(i,t,e){let n=this.cache,s=t.length,r=Dc(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||af,r[o])}function py(i,t,e){let n=this.cache,s=t.length,r=Dc(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Fc(rf):o=cf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function my(i,t,e){let n=this.cache,s=t.length,r=Dc(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||of,r[o])}function gy(i){switch(i){case 5126:return Kx;case 35664:return jx;case 35665:return Qx;case 35666:return ty;case 35674:return ey;case 35675:return ny;case 35676:return iy;case 5124:case 35670:return sy;case 35667:case 35671:return ry;case 35668:case 35672:return oy;case 35669:case 35673:return ay;case 5125:return cy;case 36294:return ly;case 36295:return hy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return dy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}var Sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$x(e.type)}},bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gy(e.type)}},Eh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},vh=/(\w+)(\])?(\[|\.)?/g;function Hd(i,t){i.seq.push(t),i.map[t.id]=t}function xy(i,t,e){let n=i.name,s=n.length;for(vh.lastIndex=0;;){let r=vh.exec(n),o=vh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Hd(e,l===void 0?new Sh(a,i,t):new bh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Eh(a),Hd(e,u)),e=u}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);xy(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function kd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var yy=37297,_y=0;function vy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Gd=new kt;function My(i){te._getMatrix(Gd,te.workingColorSpace,i);let t=`mat3( ${Gd.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case Mr:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Vd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+vy(i.getShaderSource(t),a)}else return r}function Sy(i,t){let e=My(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var by={[Gl]:"Linear",[Vl]:"Reinhard",[Wl]:"Cineon",[ro]:"ACESFilmic",[ql]:"AgX",[Yl]:"Neutral",[Xl]:"Custom"};function Ey(i,t){let e=by[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pc=new A;function Ty(){te.getLuminanceCoefficients(Pc);let i=Pc.x.toFixed(4),t=Pc.y.toFixed(4),e=Pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function Ay(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ry(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function xo(i){return i!==""}function Wd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Xd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Th(i){return i.replace(Cy,zy)}function zy(i,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Th(e)}var Iy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qd(i){return i.replace(Iy,Py)}function Py(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yd(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ly={[Ji]:"SHADOWMAP_TYPE_PCF",[Gs]:"SHADOWMAP_TYPE_VSM"};function Dy(i){return Ly[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fy={[Ws]:"ENVMAP_MODE_REFRACTION"};function Ny(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Fy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Uy={[Ga]:"ENVMAP_BLENDING_MULTIPLY",[ad]:"ENVMAP_BLENDING_MIX",[cd]:"ENVMAP_BLENDING_ADD"};function Oy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Uy[i.combine]||"ENVMAP_BLENDING_NONE"}function By(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Dy(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ny(e),u=Oy(e),d=wy(e),f=Ay(r),m=s.createProgram(),_,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xo).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xo).join(`
`),p.length>0&&(p+=`
`)):(_=[Yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),p=[Yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Yn?Ey("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Sy("linearToOutputTexel",e.outputColorSpace),Ty(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xo).join(`
`)),o=Th(o),o=Wd(o,e),o=Xd(o,e),a=Th(a),a=Wd(a,e),a=Xd(a,e),o=qd(o),a=qd(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=g+_+o,M=g+p+a,v=kd(s,s.VERTEX_SHADER,x),T=kd(s,s.FRAGMENT_SHADER,M);s.attachShader(m,v),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(v)||"",Y=s.getShaderInfoLog(T)||"",I=D.trim(),Q=O.trim(),P=Y.trim(),N=!0,G=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,v,T);else{let B=Vd(s,v,"vertex"),V=Vd(s,T,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+B+`
`+V)}else I!==""?Ot("WebGLProgram: Program Info Log:",I):(Q===""||P==="")&&(G=!1);G&&(R.diagnostics={runnable:N,programLog:I,vertexShader:{log:Q,prefix:_},fragmentShader:{log:P,prefix:p}})}s.deleteShader(v),s.deleteShader(T),y=new qs(s,m),b=Ry(s,m)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(m,yy)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_y++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=T,this}var Hy=0,wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ah(t),e.set(t,n)),n}},Ah=class{constructor(t){this.id=Hy++,this.code=t,this.usedTimes=0}};function ky(i){return i===Ii||i===uo||i===fo}function Gy(i,t,e,n,s,r){let o=new Tr,a=new wh,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,b,z,R,D,O){let Y=R.fog,I=D.geometry,Q=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,P=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,N=t.get(y.envMap||Q,P),G=d[y.type],B=n.precision;y.precision!==null&&(B=n.getMaxPrecision(y.precision),B!==y.precision&&Ot("WebGLProgram.getParameters:",y.precision,"not supported, using",B,"instead."));let V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,j=V!==void 0?V.length:0,lt=0;I.morphAttributes.position!==void 0&&(lt=1),I.morphAttributes.normal!==void 0&&(lt=2),I.morphAttributes.color!==void 0&&(lt=3);let ut,W,Z,et;if(G){let At=Jn[G];ut=At.vertexShader,W=At.fragmentShader}else{ut=y.vertexShader,W=y.fragmentShader;let At=a.getVertexShaderStage(y),de=a.getFragmentShaderStage(y);a.update(y,At,de),Z=At.id,et=de.id}let F=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),k=D.isInstancedMesh===!0,ct=D.isBatchedMesh===!0,it=!!y.map,ht=!!y.matcap,wt=!!N,bt=wt&&N.isPMREMTexture===!0,Xt=!!y.aoMap,Bt=!!y.lightMap,oe=!!y.bumpMap&&y.wireframe===!1,pe=!!y.normalMap,Ce=!!y.displacementMap,Te=!!y.emissiveMap,Ze=!!y.metalnessMap,Ae=!!y.roughnessMap,He=y.anisotropy>0,H=y.clearcoat>0,yn=y.diffuseRoughness>0,ve=y.dispersion>0,Me=y.retroreflectivity>0,Et=y.iridescence>0,Fe=y.sheen>0,Ut=y.transmission>0,Gt=He&&!!y.anisotropyMap,C=H&&!!y.clearcoatMap,S=H&&!!y.clearcoatNormalMap,$=H&&!!y.clearcoatRoughnessMap,dt=yn&&!!y.diffuseRoughnessMap,at=Et&&!!y.iridescenceMap,mt=Et&&!!y.iridescenceThicknessMap,vt=Fe&&!!y.sheenColorMap,st=Fe&&!!y.sheenRoughnessMap,rt=!!y.specularMap,xt=!!y.specularColorMap,L=!!y.specularIntensityMap,ot=Ut&&!!y.transmissionMap,nt=Ut&&!!y.thicknessMap,yt=!!y.gradientMap,pt=!!y.alphaMap,gt=y.alphaTest>0,Dt=!!y.alphaHash,Yt=!!y.extensions,ft=Yn;y.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(ft=i.toneMapping);let Ft=bt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,qt={shaderID:G,shaderType:y.type,shaderName:y.name,vertexShader:ut,fragmentShader:W,defines:y.defines,customVertexShaderID:Z,customFragmentShaderID:et,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:B,batching:ct,batchingColor:ct&&D._colorsTexture!==null,instancing:k,instancingColor:k&&D.instanceColor!==null,instancingMorph:k&&D.morphTexture!==null,outputColorSpace:F===null?i.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:it,matcap:ht,envMap:wt,envMapMode:wt&&N.mapping,envMapPMREM:bt,envMapMaxLod:bt?Ft.length-1:null,envMapSize:bt?Ft[0].width:null,aoMap:Xt,lightMap:Bt,bumpMap:oe,normalMap:pe,displacementMap:Ce,emissiveMap:Te,normalMapObjectSpace:pe&&y.normalMapType===ud,normalMapTangentSpace:pe&&y.normalMapType===po,packedNormalMap:pe&&y.normalMapType===po&&ky(y.normalMap.format),metalnessMap:Ze,roughnessMap:Ae,anisotropy:He,anisotropyMap:Gt,clearcoat:H,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:$,diffuseRoughness:yn,diffuseRoughnessMap:dt,dispersion:ve,retroreflection:Me,iridescence:Et,iridescenceMap:at,iridescenceThicknessMap:mt,sheen:Fe,sheenColorMap:vt,sheenRoughnessMap:st,specularMap:rt,specularColorMap:xt,specularIntensityMap:L,transmission:Ut,transmissionMap:ot,thicknessMap:nt,gradientMap:yt,opaque:y.transparent===!1&&y.blending===Vs&&y.alphaToCoverage===!1,alphaMap:pt,alphaTest:gt,alphaHash:Dt,combine:y.combine,mapUv:it&&f(y.map.channel),aoMapUv:Xt&&f(y.aoMap.channel),lightMapUv:Bt&&f(y.lightMap.channel),bumpMapUv:oe&&f(y.bumpMap.channel),normalMapUv:pe&&f(y.normalMap.channel),displacementMapUv:Ce&&f(y.displacementMap.channel),emissiveMapUv:Te&&f(y.emissiveMap.channel),metalnessMapUv:Ze&&f(y.metalnessMap.channel),roughnessMapUv:Ae&&f(y.roughnessMap.channel),anisotropyMapUv:Gt&&f(y.anisotropyMap.channel),clearcoatMapUv:C&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:at&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:st&&f(y.sheenRoughnessMap.channel),specularMapUv:rt&&f(y.specularMap.channel),specularColorMapUv:xt&&f(y.specularColorMap.channel),specularIntensityMapUv:L&&f(y.specularIntensityMap.channel),transmissionMapUv:ot&&f(y.transmissionMap.channel),thicknessMapUv:nt&&f(y.thicknessMap.channel),alphaMapUv:pt&&f(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(pe||He),vertexNormals:!!I.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(it||pt),fog:!!Y,useFog:y.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||I.attributes.normal===void 0&&pe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:q,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:lt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:O.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:it&&y.map.isVideoTexture===!0&&te.getTransfer(y.map.colorSpace)===ae,decodeVideoTextureEmissive:Te&&y.emissiveMap.isVideoTexture===!0&&te.getTransfer(y.emissiveMap.colorSpace)===ae,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Re,flipSided:y.side===Ne,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Yt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&y.extensions.multiDraw===!0||ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function _(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let z in y.defines)b.push(z),b.push(y.defines[z]);return y.isRawShaderMaterial===!1&&(p(b,y),g(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function p(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function x(y){let b=d[y.type],z;if(b){let R=Jn[b];z=Rd.clone(R.uniforms)}else z=y.uniforms;return z}function M(y,b){let z=h.get(b);return z!==void 0?++z.usedTimes:(z=new By(i,b,y,s),l.push(z),h.set(b,z)),z}function v(y){if(--y.usedTimes===0){let b=l.indexOf(y);l[b]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function T(y){a.remove(y)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:x,acquireProgram:M,releaseProgram:v,releaseShaderCache:T,programs:l,dispose:w}}function Vy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Wy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Zd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,_,p,g){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:g},i[t]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=m,x.materialVariant=o(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=p,x.group=g),t++,x}function c(d,f,m,_,p,g,x){x.reversedDepth===!0&&(p=-p);let M=a(d,f,m,_,p,g);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):e.push(M)}function l(d,f,m,_,p,g){let x=a(d,f,m,_,p,g);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function h(d,f){e.length>1&&e.sort(d||Wy),n.length>1&&n.sort(f||Zd),s.length>1&&s.sort(f||Zd)}function u(){for(let d=t,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Xy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Jd,i.set(n,[o])):s>=r.length?(o=new Jd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function qy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new A,color:new St};break;case"SpotLight":e={position:new A,direction:new A,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new A,halfWidth:new A,halfHeight:new A};break}return i[t.id]=e,e}}}function Yy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Zy=0;function Jy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $y(i){let t=new qy,e=Yy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);let s=new A,r=new Kt,o=new Kt;function a(l){let h=0,u=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,m=0,_=0,p=0,g=0,x=0,M=0,v=0,T=0,w=0,y=0,b=0,z=0,R=0;l.sort(Jy);for(let O=0,Y=l.length;O<Y;O++){let I=l[O],Q=I.color,P=I.intensity,N=I.distance,G=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ii?G=I.shadow.map.texture:G=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=Q.r*P,u+=Q.g*P,d+=Q.b*P;else if(I.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(I.sh.coefficients[B],P);R++}else if(I.isSunLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,j=e.get(I);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[m]=j,n.sunShadowMap[m]=G;let lt=V.getViewportCount();for(let ut=0;ut<lt;ut++)n.sunShadowMatrix[_+ut]=V.getMatrix(ut),n.sunShadowCascade[_+ut]=V._cascadeData[ut];_+=lt,m++}n.sun[f]=B,f++}else if(I.isDirectionalLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,j=e.get(I);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=I.shadow.matrix,T++}n.directional[p]=B,p++}else if(I.isSpotLight){let B=t.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(Q).multiplyScalar(P),B.distance=N,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,n.spot[x]=B;let V=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,V.updateMatrices(I),I.castShadow&&z++),n.spotLightMatrix[x]=V.matrix,I.castShadow){let j=e.get(I);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=G,y++}x++}else if(I.isRectAreaLight){let B=t.get(I);B.color.copy(Q).multiplyScalar(P),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=B,M++}else if(I.isPointLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){let V=I.shadow,j=e.get(I);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,j.shadowCameraNear=V.camera.near,j.shadowCameraFar=V.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=I.shadow.matrix,w++}n.point[g]=B,g++}else if(I.isHemisphereLight){let B=t.get(I);B.skyColor.copy(I.color).multiplyScalar(P),B.groundColor.copy(I.groundColor).multiplyScalar(P),n.hemi[v]=B,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.sunLength!==f||D.directionalLength!==p||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==M||D.hemiLength!==v||D.numSunShadows!==m||D.numDirectionalShadows!==T||D.numPointShadows!==w||D.numSpotShadows!==y||D.numSpotMaps!==b||D.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=p,n.spot.length=x,n.rectArea.length=M,n.point.length=g,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+b-z,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=R,D.sunLength=f,D.directionalLength=p,D.pointLength=g,D.spotLength=x,D.rectAreaLength=M,D.hemiLength=v,D.numSunShadows=m,D.numDirectionalShadows=T,D.numPointShadows=w,D.numSpotShadows=y,D.numSpotMaps=b,D.numLightProbes=R,n.version=Zy++)}function c(l,h){let u=0,d=0,f=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let x=0,M=l.length;x<M;x++){let v=l[x];if(v.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(v.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:a,setupView:c,state:n}}function $d(i){let t=new $y(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Ky(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new $d(i),t.set(s,[a])):r>=o.length?(a=new $d(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var jy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qy=`uniform sampler2D shadow_pass;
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
}`,t1=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],e1=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],Kd=new Kt,go=new A,Mh=new A;function n1(i,t,e){let n=new Ti,s=new Tt,r=new Tt,o=new Se,a=new Ra,c=new Ca,l={},h=e.maxTextureSize,u={[zi]:Ne,[Ne]:zi,[Re]:Re},d=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:jy,fragmentShader:Qy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ne;m.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Vt(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ji;let g=this.type;this.render=function(w,y,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Gu&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ji);let z=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending($i),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let Y=g!==this.type;Y&&y.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(Q=>Q.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,Q=w.length;I<Q;I++){let P=w[I],N=P.shadow;if(N===void 0){Ot("WebGLShadowMap:",P,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let G=N.getFrameExtents();s.multiply(G),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,N.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=B,N.map===null||Y===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Gs){if(P.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new fn(s.x,s.y,{format:Ii,type:Nn,minFilter:sn,magFilter:sn,generateMipmaps:!1}),N.map.texture.name=P.name+".shadowMap",N.map.depthTexture=new li(s.x,s.y,bn),N.map.depthTexture.name=P.name+".shadowMapDepth",N.map.depthTexture.format=ci,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=We,N.map.depthTexture.magFilter=We}else P.isPointLight?(N.map=new yo(s.x),N.map.depthTexture=new Nr(s.x,Fn)):(N.map=new fn(s.x,s.y),N.map.depthTexture=new li(s.x,s.y,Fn)),N.map.depthTexture.name=P.name+".shadowMap",N.map.depthTexture.format=ci,this.type===Ji?(N.map.depthTexture.compareFunction=B?nh:eh,N.map.depthTexture.minFilter=sn,N.map.depthTexture.magFilter=sn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=We,N.map.depthTexture.magFilter=We);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let V=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();P.isPointLight!==!0&&N.updateMatrices(P,b);let j=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:b.layers;for(let lt=0;lt<V;lt++){let ut=N.getCamera(lt);if(P.isPointLight){let W=N.camera,Z=N.matrix,et=P.distance||W.far;et!==W.far&&(W.far=et,W.updateProjectionMatrix()),go.setFromMatrixPosition(P.matrixWorld),W.position.copy(go),Mh.copy(W.position),Mh.add(t1[lt]),W.up.copy(e1[lt]),W.lookAt(Mh),W.updateMatrixWorld(),Z.makeTranslation(-go.x,-go.y,-go.z),Kd.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Kd,W.coordinateSystem,W.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(N.map),i.clear());let W=N.getViewport(lt);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),O.viewport(o)}n=N.getFrustum(lt),v(y,b,ut,P,j,this.type)}N.isPointLightShadow!==!0&&this.type===Gs&&x(N,b),N.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(z,R,D)};function x(w,y){let b=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new fn(s.x,s.y,{format:Ii,type:Nn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(y,null,b,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(y,null,b,f,_,null)}function M(w,y,b,z){let R=null,D=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)R=D;else if(R=b.isPointLight===!0?c:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=R.uuid,Y=y.uuid,I=l[O];I===void 0&&(I={},l[O]=I);let Q=I[Y];Q===void 0&&(Q=R.clone(),I[Y]=Q,y.addEventListener("dispose",T)),R=Q}if(R.visible=y.visible,R.wireframe=y.wireframe,z===Gs?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:u[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=b}return R}function v(w,y,b,z,R,D){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===Gs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let I=t.update(w),Q=w.material;if(Array.isArray(Q)){let P=I.groups;for(let N=0,G=P.length;N<G;N++){let B=P[N],V=Q[B.materialIndex];if(V&&V.visible){let j=M(w,V,z,D);w.onBeforeShadow(i,w,y,b,I,j,B),i.renderBufferDirect(b,null,I,j,w,B),w.onAfterShadow(i,w,y,b,I,j,B)}}}else if(Q.visible){let P=M(w,Q,z,D);w.onBeforeShadow(i,w,y,b,I,P,null),i.renderBufferDirect(b,null,I,P,w,null),w.onAfterShadow(i,w,y,b,I,P,null)}}let Y=w.children;for(let I=0,Q=Y.length;I<Q;I++)v(Y[I],y,b,z,R,D)}function T(w){w.target.removeEventListener("dispose",T);for(let b in l){let z=l[b],R=w.target.uuid;R in z&&(z[R].dispose(),delete z[R])}}}function i1(i,t){function e(){let L=!1,ot=new Se,nt=null,yt=new Se(0,0,0,0);return{setMask:function(pt){nt!==pt&&!L&&(i.colorMask(pt,pt,pt,pt),nt=pt)},setLocked:function(pt){L=pt},setClear:function(pt,gt,Dt,Yt,ft){ft===!0&&(pt*=Yt,gt*=Yt,Dt*=Yt),ot.set(pt,gt,Dt,Yt),yt.equals(ot)===!1&&(i.clearColor(pt,gt,Dt,Yt),yt.copy(ot))},reset:function(){L=!1,nt=null,yt.set(-1,0,0,0)}}}function n(){let L=!1,ot=!1,nt=null,yt=null,pt=null;return{setReversed:function(gt){if(ot!==gt){let Dt=t.get("EXT_clip_control");gt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),ot=gt;let Yt=pt;pt=null,this.setClear(Yt)}},getReversed:function(){return ot},setTest:function(gt){gt?q(i.DEPTH_TEST):k(i.DEPTH_TEST)},setMask:function(gt){nt!==gt&&!L&&(i.depthMask(gt),nt=gt)},setFunc:function(gt){if(ot&&(gt=Md[gt]),yt!==gt){switch(gt){case aa:i.depthFunc(i.NEVER);break;case ca:i.depthFunc(i.ALWAYS);break;case la:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case ha:i.depthFunc(i.EQUAL);break;case ua:i.depthFunc(i.GEQUAL);break;case da:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=gt}},setLocked:function(gt){L=gt},setClear:function(gt){pt!==gt&&(pt=gt,ot&&(gt=1-gt),i.clearDepth(gt))},reset:function(){L=!1,nt=null,yt=null,pt=null,ot=!1}}}function s(){let L=!1,ot=null,nt=null,yt=null,pt=null,gt=null,Dt=null,Yt=null,ft=null;return{setTest:function(Ft){L||(Ft?q(i.STENCIL_TEST):k(i.STENCIL_TEST))},setMask:function(Ft){ot!==Ft&&!L&&(i.stencilMask(Ft),ot=Ft)},setFunc:function(Ft,qt,At){(nt!==Ft||yt!==qt||pt!==At)&&(i.stencilFunc(Ft,qt,At),nt=Ft,yt=qt,pt=At)},setOp:function(Ft,qt,At){(gt!==Ft||Dt!==qt||Yt!==At)&&(i.stencilOp(Ft,qt,At),gt=Ft,Dt=qt,Yt=At)},setLocked:function(Ft){L=Ft},setClear:function(Ft){ft!==Ft&&(i.clearStencil(Ft),ft=Ft)},reset:function(){L=!1,ot=null,nt=null,yt=null,pt=null,gt=null,Dt=null,Yt=null,ft=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],_=null,p=!1,g=null,x=null,M=null,v=null,T=null,w=null,y=null,b=new St(0,0,0),z=0,R=!1,D=null,O=null,Y=null,I=null,Q=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,G=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),N=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),N=G>=2);let V=null,j={},lt=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),W=new Se().fromArray(lt),Z=new Se().fromArray(ut);function et(L,ot,nt,yt){let pt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(L,gt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<nt;Dt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(ot+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return gt}let F={};F[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),F[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),F[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(As),oe(!1),pe(Nl),q(i.CULL_FACE),Xt($i);function q(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function k(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function ct(L,ot){return d[L]!==ot?(i.bindFramebuffer(L,ot),d[L]=ot,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ot),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function it(L,ot){let nt=m,yt=!1;if(L){nt=f.get(ot),nt===void 0&&(nt=[],f.set(ot,nt));let pt=L.textures;if(nt.length!==pt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Dt=pt.length;gt<Dt;gt++)nt[gt]=i.COLOR_ATTACHMENT0+gt;nt.length=pt.length,yt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,yt=!0);yt&&i.drawBuffers(nt)}function ht(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let wt={[Ki]:i.FUNC_ADD,[Wu]:i.FUNC_SUBTRACT,[Xu]:i.FUNC_REVERSE_SUBTRACT};wt[qu]=i.MIN,wt[Yu]=i.MAX;let bt={[Zu]:i.ZERO,[Ju]:i.ONE,[$u]:i.SRC_COLOR,[Hl]:i.SRC_ALPHA,[nd]:i.SRC_ALPHA_SATURATE,[td]:i.DST_COLOR,[ju]:i.DST_ALPHA,[Ku]:i.ONE_MINUS_SRC_COLOR,[kl]:i.ONE_MINUS_SRC_ALPHA,[ed]:i.ONE_MINUS_DST_COLOR,[Qu]:i.ONE_MINUS_DST_ALPHA,[id]:i.CONSTANT_COLOR,[sd]:i.ONE_MINUS_CONSTANT_COLOR,[rd]:i.CONSTANT_ALPHA,[od]:i.ONE_MINUS_CONSTANT_ALPHA};function Xt(L,ot,nt,yt,pt,gt,Dt,Yt,ft,Ft){if(L===$i){p===!0&&(k(i.BLEND),p=!1);return}if(p===!1&&(q(i.BLEND),p=!0),L!==Vu){if(L!==g||Ft!==R){if((x!==Ki||T!==Ki)&&(i.blendEquation(i.FUNC_ADD),x=Ki,T=Ki),Ft)switch(L){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ul:i.blendFunc(i.ONE,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",L);break}else switch(L){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ul:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ol:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bl:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",L);break}M=null,v=null,w=null,y=null,b.set(0,0,0),z=0,g=L,R=Ft}return}pt=pt||ot,gt=gt||nt,Dt=Dt||yt,(ot!==x||pt!==T)&&(i.blendEquationSeparate(wt[ot],wt[pt]),x=ot,T=pt),(nt!==M||yt!==v||gt!==w||Dt!==y)&&(i.blendFuncSeparate(bt[nt],bt[yt],bt[gt],bt[Dt]),M=nt,v=yt,w=gt,y=Dt),(Yt.equals(b)===!1||ft!==z)&&(i.blendColor(Yt.r,Yt.g,Yt.b,ft),b.copy(Yt),z=ft),g=L,R=!1}function Bt(L,ot){L.side===Re?k(i.CULL_FACE):q(i.CULL_FACE);let nt=L.side===Ne;ot&&(nt=!nt),oe(nt),L.blending===Vs&&L.transparent===!1?Xt($i):Xt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let yt=L.stencilWrite;a.setTest(yt),yt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Te(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):k(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function pe(L){L!==Hu?(q(i.CULL_FACE),L!==O&&(L===Nl?i.cullFace(i.BACK):L===ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):k(i.CULL_FACE),O=L}function Ce(L){L!==Y&&(N&&i.lineWidth(L),Y=L)}function Te(L,ot,nt){L?(q(i.POLYGON_OFFSET_FILL),(I!==ot||Q!==nt)&&(I=ot,Q=nt,o.getReversed()&&(ot=-ot,nt=-nt),i.polygonOffset(ot,nt))):k(i.POLYGON_OFFSET_FILL)}function Ze(L){L?q(i.SCISSOR_TEST):k(i.SCISSOR_TEST)}function Ae(L){L===void 0&&(L=i.TEXTURE0+P-1),V!==L&&(i.activeTexture(L),V=L)}function He(L,ot,nt){nt===void 0&&(V===null?nt=i.TEXTURE0+P-1:nt=V);let yt=j[nt];yt===void 0&&(yt={type:void 0,texture:void 0},j[nt]=yt),(yt.type!==L||yt.texture!==ot)&&(V!==nt&&(i.activeTexture(nt),V=nt),i.bindTexture(L,ot||F[L]),yt.type=L,yt.texture=ot)}function H(){let L=j[V];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function yn(){try{i.compressedTexImage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function ve(){try{i.compressedTexImage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function Me(){try{i.texSubImage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function Et(){try{i.texSubImage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function Fe(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function Gt(){try{i.texStorage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function C(){try{i.texStorage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function S(){try{i.texImage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function $(){try{i.texImage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function dt(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function at(L,ot){u[L]!==ot&&(i.pixelStorei(L,ot),u[L]=ot)}function mt(L){W.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),W.copy(L))}function vt(L){Z.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Z.copy(L))}function st(L,ot){let nt=l.get(ot);nt===void 0&&(nt=new WeakMap,l.set(ot,nt));let yt=nt.get(L);yt===void 0&&(yt=i.getUniformBlockIndex(ot,L.name),i.uniformBlockBinding(ot,yt,yt),nt.set(L,yt))}function rt(L,ot,nt){let pt=l.get(ot).get(L);c[pt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,nt),c[pt]=nt)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},V=null,j={},d={},c={},f=new WeakMap,m=[],_=null,p=!1,g=null,x=null,M=null,v=null,T=null,w=null,y=null,b=new St(0,0,0),z=0,R=!1,D=null,O=null,Y=null,I=null,Q=null,W.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:k,bindFramebuffer:ct,drawBuffers:it,useProgram:ht,setBlending:Xt,setMaterial:Bt,setFlipSided:oe,setCullFace:pe,setLineWidth:Ce,setPolygonOffset:Te,setScissorTest:Ze,activeTexture:Ae,bindTexture:He,unbindTexture:H,compressedTexImage2D:yn,compressedTexImage3D:ve,texImage2D:S,texImage3D:$,pixelStorei:at,getParameter:dt,updateUBOMapping:st,uniformBlockBinding:rt,texStorage2D:Gt,texStorage3D:C,texSubImage2D:Me,texSubImage3D:Et,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Ut,scissor:mt,viewport:vt,reset:xt}}function s1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Tt,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,_=new FinalizationRegistry(C=>m.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return p?new OffscreenCanvas(C,S):Sr("canvas")}function x(C,S,$){let dt=1,at=Gt(C);if((at.width>$||at.height>$)&&(dt=$/Math.max(at.width,at.height)),dt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let mt=Math.floor(dt*at.width),vt=Math.floor(dt*at.height);d===void 0&&(d=g(mt,vt));let st=S?g(mt,vt):d;return st.width=mt,st.height=vt,st.getContext("2d").drawImage(C,0,0,mt,vt),Ot("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+mt+"x"+vt+")."),st}else return"data"in C&&Ot("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),C;return C}function M(C){return C.generateMipmaps}function v(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,S,$,dt,at,mt=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let vt;dt&&(vt=t.get("EXT_texture_norm16"),vt||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=S;if(S===i.RED&&($===i.FLOAT&&(st=i.R32F),$===i.HALF_FLOAT&&(st=i.R16F),$===i.UNSIGNED_BYTE&&(st=i.R8),$===i.UNSIGNED_SHORT&&vt&&(st=vt.R16_EXT),$===i.SHORT&&vt&&(st=vt.R16_SNORM_EXT)),S===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.R8UI),$===i.UNSIGNED_SHORT&&(st=i.R16UI),$===i.UNSIGNED_INT&&(st=i.R32UI),$===i.BYTE&&(st=i.R8I),$===i.SHORT&&(st=i.R16I),$===i.INT&&(st=i.R32I)),S===i.RG&&($===i.FLOAT&&(st=i.RG32F),$===i.HALF_FLOAT&&(st=i.RG16F),$===i.UNSIGNED_BYTE&&(st=i.RG8),$===i.UNSIGNED_SHORT&&vt&&(st=vt.RG16_EXT),$===i.SHORT&&vt&&(st=vt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RG8UI),$===i.UNSIGNED_SHORT&&(st=i.RG16UI),$===i.UNSIGNED_INT&&(st=i.RG32UI),$===i.BYTE&&(st=i.RG8I),$===i.SHORT&&(st=i.RG16I),$===i.INT&&(st=i.RG32I)),S===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RGB8UI),$===i.UNSIGNED_SHORT&&(st=i.RGB16UI),$===i.UNSIGNED_INT&&(st=i.RGB32UI),$===i.BYTE&&(st=i.RGB8I),$===i.SHORT&&(st=i.RGB16I),$===i.INT&&(st=i.RGB32I)),S===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),$===i.UNSIGNED_INT&&(st=i.RGBA32UI),$===i.BYTE&&(st=i.RGBA8I),$===i.SHORT&&(st=i.RGBA16I),$===i.INT&&(st=i.RGBA32I)),S===i.RGB&&($===i.UNSIGNED_SHORT&&vt&&(st=vt.RGB16_EXT),$===i.SHORT&&vt&&(st=vt.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),S===i.RGBA){let rt=mt?Mr:te.getTransfer(at);$===i.FLOAT&&(st=i.RGBA32F),$===i.HALF_FLOAT&&(st=i.RGBA16F),$===i.UNSIGNED_BYTE&&(st=rt===ae?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&vt&&(st=vt.RGBA16_EXT),$===i.SHORT&&vt&&(st=vt.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function y(C,S){let $;return C?S===null||S===Fn||S===Qi?$=i.DEPTH24_STENCIL8:S===bn?$=i.DEPTH32F_STENCIL8:S===Xs&&($=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Fn||S===Qi?$=i.DEPTH_COMPONENT24:S===bn?$=i.DEPTH_COMPONENT32F:S===Xs&&($=i.DEPTH_COMPONENT16),$}function b(C,S){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==We&&C.minFilter!==sn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function z(C){let S=new WeakRef(C);n.get(C).__ref=S,m.add(S),_.register(C,S,S)}function R(C){let S=n.get(C).__ref;S!==void 0&&(m.delete(S),_.unregister(S))}function D(C){Y(C.target)}function O(C){I(C.target)}function Y(C){C.removeEventListener("dispose",D),R(C),P(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function I(C){C.removeEventListener("dispose",O),R(C),G(C)}function Q(){for(let C of m){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):Y(S))}m.clear(),u.clear()}function P(C){let S=n.get(C);if(S.__webglInit===void 0)return;let $=C.source,dt=f.get($);if(dt){let at=dt[S.__cacheKey];at.usedTimes--,at.usedTimes===0&&N(C),Object.keys(dt).length===0&&f.delete($)}n.remove(C)}function N(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let $=C.source,dt=f.get($);delete dt[S.__cacheKey],o.memory.textures--}function G(C){let S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let $=C.depthTexture;if($&&$.renderTarget===C&&Y($),C.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(S.__webglFramebuffer[at]))for(let mt=0;mt<S.__webglFramebuffer[at].length;mt++)i.deleteFramebuffer(S.__webglFramebuffer[at][mt]);else i.deleteFramebuffer(S.__webglFramebuffer[at]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[at])}else{if(Array.isArray(S.__webglFramebuffer))for(let at=0;at<S.__webglFramebuffer.length;at++)i.deleteFramebuffer(S.__webglFramebuffer[at]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let at=0;at<S.__webglColorRenderbuffer.length;at++)S.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[at]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let dt=C.textures;for(let at=0,mt=dt.length;at<mt;at++){let vt=n.get(dt[at]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),o.memory.textures--),n.remove(dt[at])}n.remove(C)}let B=0;function V(){B=0}function j(){return B}function lt(C){B=C}function ut(){let C=B;return C>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,C}function W(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function Z(C,S){let $=n.get(C);if(C.isVideoTexture&&Fe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&$.__version!==C.version){let dt=C.image;if(dt===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Bt($,C,S);return}}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+S)}function et(C,S){let $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){Bt($,C,S);return}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+S)}function F(C,S){let $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){Bt($,C,S);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+S)}function q(C,S){let $=n.get(C);if(C.version>0&&$.__version!==C.version){oe($,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+S)}let k={[Rs]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[pa]:i.MIRRORED_REPEAT},ct={[We]:i.NEAREST,[ld]:i.NEAREST_MIPMAP_NEAREST,[oo]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[Xa]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},it={[fd]:i.NEVER,[ih]:i.ALWAYS,[pd]:i.LESS,[eh]:i.LEQUAL,[md]:i.EQUAL,[nh]:i.GEQUAL,[gd]:i.GREATER,[xd]:i.NOTEQUAL};function ht(C,S){if(S.type===bn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===sn||S.magFilter===Xa||S.magFilter===oo||S.magFilter===ui||S.minFilter===sn||S.minFilter===Xa||S.minFilter===oo||S.minFilter===ui)&&Ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,k[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,k[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,k[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ct[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ct[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,it[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===We||S.minFilter!==oo&&S.minFilter!==ui||S.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function wt(C,S){let $=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",D),z(S));let dt=S.source,at=f.get(dt);at===void 0&&(at={},f.set(dt,at));let mt=W(S);if(mt!==C.__cacheKey){at[mt]===void 0&&(at[mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),at[mt].usedTimes++;let vt=at[C.__cacheKey];vt!==void 0&&(at[C.__cacheKey].usedTimes--,vt.usedTimes===0&&N(S)),C.__cacheKey=mt,C.__webglTexture=at[mt].texture}return $}function bt(C,S,$){return Math.floor(Math.floor(C/$)/S)}function Xt(C,S,$,dt){let mt=C.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,$,dt,S.data);else{mt.sort((L,ot)=>L.start-ot.start);let vt=0;for(let L=1;L<mt.length;L++){let ot=mt[vt],nt=mt[L],yt=ot.start+ot.count,pt=bt(nt.start,S.width,4),gt=bt(ot.start,S.width,4);nt.start<=yt+1&&pt===gt&&bt(nt.start+nt.count-1,S.width,4)===pt?ot.count=Math.max(ot.count,nt.start+nt.count-ot.start):(++vt,mt[vt]=nt)}mt.length=vt+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let L=0,ot=mt.length;L<ot;L++){let nt=mt[L],yt=Math.floor(nt.start/4),pt=Math.ceil(nt.count/4),gt=yt%S.width,Dt=Math.floor(yt/S.width),Yt=pt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,gt,Dt,Yt,ft,$,dt,S.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function Bt(C,S,$){let dt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(dt=i.TEXTURE_3D);let at=wt(C,S),mt=S.source;e.bindTexture(dt,C.__webglTexture,i.TEXTURE0+$);let vt=n.get(mt);if(mt.version!==vt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ft=te.getPrimaries(te.workingColorSpace),Ft=S.colorSpace===fi?null:te.getPrimaries(S.colorSpace),qt=S.colorSpace===fi||ft===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let rt=x(S.image,!1,s.maxTextureSize);rt=Ut(S,rt);let xt=r.convert(S.format,S.colorSpace),L=r.convert(S.type),ot=w(S.internalFormat,xt,L,S.normalized,S.colorSpace,S.isVideoTexture);ht(dt,S);let nt,yt=S.mipmaps,pt=S.isVideoTexture!==!0,gt=vt.__version===void 0||at===!0,Dt=mt.dataReady,Yt=b(S,rt);if(S.isDepthTexture)ot=y(S.format===di,S.type),gt&&(pt?e.texStorage2D(i.TEXTURE_2D,1,ot,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,ot,rt.width,rt.height,0,xt,L,null));else if(S.isDataTexture)if(yt.length>0){pt&&gt&&e.texStorage2D(i.TEXTURE_2D,Yt,ot,yt[0].width,yt[0].height);for(let ft=0,Ft=yt.length;ft<Ft;ft++)nt=yt[ft],pt?Dt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,nt.width,nt.height,xt,L,nt.data):e.texImage2D(i.TEXTURE_2D,ft,ot,nt.width,nt.height,0,xt,L,nt.data);S.generateMipmaps=!1}else pt?(gt&&e.texStorage2D(i.TEXTURE_2D,Yt,ot,rt.width,rt.height),Dt&&Xt(S,rt,xt,L)):e.texImage2D(i.TEXTURE_2D,0,ot,rt.width,rt.height,0,xt,L,rt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){pt&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,ot,yt[0].width,yt[0].height,rt.depth);for(let ft=0,Ft=yt.length;ft<Ft;ft++)if(nt=yt[ft],S.format!==Un)if(xt!==null)if(pt){if(Dt)if(S.layerUpdates.size>0){let qt=ph(nt.width,nt.height,S.format,S.type);for(let At of S.layerUpdates){let de=nt.data.subarray(At*qt/nt.data.BYTES_PER_ELEMENT,(At+1)*qt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,At,nt.width,nt.height,1,xt,de)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,nt.width,nt.height,rt.depth,xt,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,ot,nt.width,nt.height,rt.depth,0,nt.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,nt.width,nt.height,rt.depth,xt,L,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,ot,nt.width,nt.height,rt.depth,0,xt,L,nt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{pt&&gt&&e.texStorage2D(i.TEXTURE_2D,Yt,ot,yt[0].width,yt[0].height);for(let ft=0,Ft=yt.length;ft<Ft;ft++)nt=yt[ft],S.format!==Un?xt!==null?pt?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,nt.width,nt.height,xt,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,ot,nt.width,nt.height,0,nt.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Dt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,nt.width,nt.height,xt,L,nt.data):e.texImage2D(i.TEXTURE_2D,ft,ot,nt.width,nt.height,0,xt,L,nt.data)}else if(S.isDataArrayTexture)if(pt){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,ot,rt.width,rt.height,rt.depth),Dt)if(S.layerUpdates.size>0){let ft=ph(rt.width,rt.height,S.format,S.type);for(let Ft of S.layerUpdates){let qt=rt.data.subarray(Ft*ft/rt.data.BYTES_PER_ELEMENT,(Ft+1)*ft/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ft,rt.width,rt.height,1,xt,L,qt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,xt,L,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,rt.width,rt.height,rt.depth,0,xt,L,rt.data);else if(S.isData3DTexture)pt?(gt&&e.texStorage3D(i.TEXTURE_3D,Yt,ot,rt.width,rt.height,rt.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,xt,L,rt.data)):e.texImage3D(i.TEXTURE_3D,0,ot,rt.width,rt.height,rt.depth,0,xt,L,rt.data);else if(S.isFramebufferTexture){if(gt)if(pt)e.texStorage2D(i.TEXTURE_2D,Yt,ot,rt.width,rt.height);else{let ft=rt.width,Ft=rt.height;for(let qt=0;qt<Yt;qt++)e.texImage2D(i.TEXTURE_2D,qt,ot,ft,Ft,0,xt,L,null),ft>>=1,Ft>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let ft=i.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),rt.parentNode!==ft){ft.appendChild(rt),u.add(S),ft.onpaint=Ft=>{let qt=Ft.changedElements;for(let At of u)qt.includes(At.image)&&(At.needsUpdate=!0)},ft.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,rt);else{let qt=i.RGBA,At=i.RGBA,de=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,qt,At,de,rt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(yt.length>0){if(pt&&gt){let ft=Gt(yt[0]);e.texStorage2D(i.TEXTURE_2D,Yt,ot,ft.width,ft.height)}for(let ft=0,Ft=yt.length;ft<Ft;ft++)nt=yt[ft],pt?Dt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,xt,L,nt):e.texImage2D(i.TEXTURE_2D,ft,ot,xt,L,nt);S.generateMipmaps=!1}else if(pt){if(gt){let ft=Gt(rt);e.texStorage2D(i.TEXTURE_2D,Yt,ot,ft.width,ft.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,L,rt)}else e.texImage2D(i.TEXTURE_2D,0,ot,xt,L,rt);M(S)&&S.mipmapsAutoUpdate===!0&&v(dt),vt.__version=mt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function oe(C,S,$){if(S.image.length!==6)return;let dt=wt(C,S),at=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+$);let mt=n.get(at);if(at.version!==mt.__version||dt===!0){e.activeTexture(i.TEXTURE0+$);let vt=te.getPrimaries(te.workingColorSpace),st=S.colorSpace===fi?null:te.getPrimaries(S.colorSpace),rt=S.colorSpace===fi||vt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let xt=S.isCompressedTexture||S.image[0].isCompressedTexture,L=S.image[0]&&S.image[0].isDataTexture,ot=[];for(let At=0;At<6;At++)!xt&&!L?ot[At]=x(S.image[At],!0,s.maxCubemapSize):ot[At]=L?S.image[At].image:S.image[At],ot[At]=Ut(S,ot[At]);let nt=ot[0],yt=r.convert(S.format,S.colorSpace),pt=r.convert(S.type),gt=w(S.internalFormat,yt,pt,S.normalized,S.colorSpace),Dt=S.isVideoTexture!==!0,Yt=mt.__version===void 0||dt===!0,ft=at.dataReady,Ft=b(S,nt);ht(i.TEXTURE_CUBE_MAP,S);let qt;if(S.isDepthTexture){if(gt=y(S.format===di,S.type),Yt)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,nt.width,nt.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,gt,nt.width,nt.height,0,yt,pt,null)}else if(xt){Dt&&Yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,gt,nt.width,nt.height);for(let At=0;At<6;At++){qt=ot[At].mipmaps;for(let de=0;de<qt.length;de++){let ke=qt[de];S.format!==Un?yt!==null?Dt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,de,0,0,ke.width,ke.height,yt,ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,de,gt,ke.width,ke.height,0,ke.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,de,0,0,ke.width,ke.height,yt,pt,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,de,gt,ke.width,ke.height,0,yt,pt,ke.data)}}}else{if(qt=S.mipmaps,Dt&&Yt){qt.length>0&&Ft++;let At=Gt(ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,gt,At.width,At.height)}for(let At=0;At<6;At++)if(L){Dt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,ot[At].width,ot[At].height,yt,pt,ot[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,gt,ot[At].width,ot[At].height,0,yt,pt,ot[At].data);for(let de=0;de<qt.length;de++){let xi=qt[de].image[At].image;Dt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,de+1,0,0,xi.width,xi.height,yt,pt,xi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,de+1,gt,xi.width,xi.height,0,yt,pt,xi.data)}}else{Dt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,yt,pt,ot[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,gt,yt,pt,ot[At]);for(let de=0;de<qt.length;de++){let ke=qt[de];Dt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,de+1,0,0,yt,pt,ke.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,de+1,gt,yt,pt,ke.image[At])}}}M(S)&&S.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),mt.__version=at.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function pe(C,S,$,dt,at,mt){let vt=r.convert($.format,$.colorSpace),st=r.convert($.type),rt=w($.internalFormat,vt,st,$.normalized,$.colorSpace),xt=n.get(S),L=n.get($);if(L.__renderTarget=S,!xt.__hasExternalTextures){let ot=Math.max(1,S.width>>mt),nt=Math.max(1,S.height>>mt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,mt,rt,ot,nt,S.depth,0,vt,st,null):e.texImage2D(at,mt,rt,ot,nt,0,vt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Et(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,at,L.__webglTexture,0,Me(S)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,at,L.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(C,S,$){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let dt=S.depthTexture,at=dt&&dt.isDepthTexture?dt.type:null,mt=y(S.stencilBuffer,at),vt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(S),mt,S.width,S.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(S),mt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,mt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,C)}else{let dt=S.textures;for(let at=0;at<dt.length;at++){let mt=dt[at],vt=r.convert(mt.format,mt.colorSpace),st=r.convert(mt.type),rt=w(mt.internalFormat,vt,st,mt.normalized,mt.colorSpace);Et(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(S),rt,S.width,S.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(S),rt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,rt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(C,S,$){let dt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(S.depthTexture);at.__renderTarget=S;let mt=dt?S.depthTexture.image[0]:S.depthTexture.image;(!at.__webglTexture||mt.width!==S.width||mt.height!==S.height)&&(mt.width=S.width,mt.height=S.height,S.depthTexture.needsUpdate=!0),dt?q(S.depthTexture,0):Z(S.depthTexture,0);let vt=at.__webglTexture,st=Me(S),rt=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,xt=S.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ci)Et(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,rt,vt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,xt,rt,vt,0);else if(S.depthTexture.format===di)Et(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,rt,vt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,xt,rt,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(C){let S=n.get(C),$=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let dt=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),dt){let at=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,dt.removeEventListener("dispose",at)};dt.addEventListener("dispose",at),S.__depthDisposeCallback=at}S.__boundDepthTexture=dt}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if($)for(let dt=0;dt<6;dt++)Te(S.__webglFramebuffer[dt],C,dt);else C.texture.mipmaps.length>0?Te(S.__webglFramebuffer[0],C,0):Te(S.__webglFramebuffer,C,0);else if($){S.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[dt]),S.__webglDepthbuffer[dt]===void 0)S.__webglDepthbuffer[dt]=i.createRenderbuffer(),Ce(S.__webglDepthbuffer[dt],C,!1);else{let at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,mt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ce(S.__webglDepthbuffer,C,!1);else{let at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(C,S,$){let dt=n.get(C);S!==void 0&&pe(dt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Ze(C)}function He(C){let S=C.texture,$=n.get(C),dt=n.get(S);C.addEventListener("dispose",O),z(C);let at=C.textures,mt=C.isWebGLCubeRenderTarget===!0,vt=at.length>1;if(vt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=S.version,o.memory.textures++),mt){$.__webglFramebuffer=[];for(let st=0;st<6;st++)if(S.mipmaps.length>0){$.__webglFramebuffer[st]=[];for(let rt=0;rt<S.mipmaps.length;rt++)$.__webglFramebuffer[st][rt]=i.createFramebuffer()}else $.__webglFramebuffer[st]=i.createFramebuffer()}else{if(S.mipmaps.length>0){$.__webglFramebuffer=[];for(let st=0;st<S.mipmaps.length;st++)$.__webglFramebuffer[st]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(vt)for(let st=0,rt=at.length;st<rt;st++){let xt=n.get(at[st]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Et(C)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let st=0;st<at.length;st++){let rt=at[st];$.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[st]);let xt=r.convert(rt.format,rt.colorSpace),L=r.convert(rt.type),ot=w(rt.internalFormat,xt,L,rt.normalized,rt.colorSpace,C.isXRRenderTarget===!0),nt=Me(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,ot,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,$.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce($.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),ht(i.TEXTURE_CUBE_MAP,S);for(let st=0;st<6;st++)if(S.mipmaps.length>0)for(let rt=0;rt<S.mipmaps.length;rt++)pe($.__webglFramebuffer[st][rt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,rt);else pe($.__webglFramebuffer[st],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);M(S)?v(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let st=0,rt=at.length;st<rt;st++){let xt=at[st],L=n.get(xt),ot=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ot=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,L.__webglTexture),ht(ot,xt),pe($.__webglFramebuffer,C,xt,i.COLOR_ATTACHMENT0+st,ot,0),M(xt)&&v(ot)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(st=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,dt.__webglTexture),ht(st,S),S.mipmaps.length>0)for(let rt=0;rt<S.mipmaps.length;rt++)pe($.__webglFramebuffer[rt],C,S,i.COLOR_ATTACHMENT0,st,rt);else pe($.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,st,0);M(S)?v(st):S.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Ze(C)}function H(C){let S=C.textures;for(let $=0,dt=S.length;$<dt;$++){let at=S[$];if(M(at)&&at.mipmapsAutoUpdate===!0){let mt=T(C),vt=n.get(at).__webglTexture;e.bindTexture(mt,vt),v(mt),e.unbindTexture()}}}let yn=[];function ve(C){if(C.samples>0){if(Et(C)===!1){let S=C.textures,$=C.width,dt=C.height,at=i.COLOR_BUFFER_BIT,mt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(C),st=S.length>1;if(st)for(let xt=0;xt<S.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let xt=0;xt<S.length;xt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);let L=n.get(S[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,$,dt,0,0,$,dt,at,i.NEAREST),c===!0&&(yn.length=0,yn.push(i.COLOR_ATTACHMENT0+xt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&yn.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let xt=0;xt<S.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);let L=n.get(S[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,L,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Me(C){return Math.min(s.maxSamples,C.samples)}function Et(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Fe(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Ut(C,S){let $=C.colorSpace,dt=C.format,at=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||$!==vr&&$!==fi&&(te.getTransfer($)===ae?(dt!==Un||at!==ln)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",$)),S}function Gt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=ut,this.resetTextureUnits=V,this.getTextureUnits=j,this.setTextureUnits=lt,this.setTexture2D=Z,this.setTexture2DArray=et,this.setTexture3D=F,this.setTextureCube=q,this.rebindTextures=Ae,this.setupRenderTarget=He,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Et,this.dispose=Q}function r1(i,t){function e(n,s=fi){let r,o=te.getTransfer(s);if(n===ln)return i.UNSIGNED_BYTE;if(n===Ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jl)return i.BYTE;if(n===$l)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===qa)return i.INT;if(n===Fn)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===Nn)return i.HALF_FLOAT;if(n===Ql)return i.ALPHA;if(n===th)return i.RGB;if(n===Un)return i.RGBA;if(n===ci)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===Ja)return i.RED;if(n===$a)return i.RED_INTEGER;if(n===Ii)return i.RG;if(n===Ka)return i.RG_INTEGER;if(n===ja)return i.RGBA_INTEGER;if(n===ao||n===co||n===lo||n===ho)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===tc||n===ec||n===nc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ic||n===sc||n===rc||n===oc||n===ac||n===uo||n===cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ic||n===sc)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oc)return r.COMPRESSED_R11_EAC;if(n===ac)return r.COMPRESSED_SIGNED_R11_EAC;if(n===uo)return r.COMPRESSED_RG11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===lc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===yc||n===_c||n===vc||n===Mc||n===Sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_c)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bc||n===Ec||n===Tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===bc)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wc||n===Ac||n===fo||n===Rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var o1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a1=`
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

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ur(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Sn({vertexShader:o1,fragmentShader:a1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new Le(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ch=class extends Wn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",p=new Rh,g={},x=e.getContextAttributes(),M=null,v=null,T=[],w=[],y=new Tt,b=null,z=null,R=new Qe;R.viewport=new Se;let D=new Qe;D.viewport=new Se;let O=[R,D],Y=new Ha,I=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Z=T[W];return Z===void 0&&(Z=new Ls,T[W]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(W){let Z=T[W];return Z===void 0&&(Z=new Ls,T[W]=Z),Z.getGripSpace()},this.getHand=function(W){let Z=T[W];return Z===void 0&&(Z=new Ls,T[W]=Z),Z.getHandSpace()};function P(W){let Z=w.indexOf(W.inputSource);if(Z===-1)return;let et=T[Z];et!==void 0&&(et.update(W.inputSource,W.frame,l||o),et.dispatchEvent({type:W.type,data:W.inputSource}))}function N(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",G);for(let W=0;W<T.length;W++){let Z=w[W];Z!==null&&(w[W]=null,T[W].disconnect(Z))}I=null,Q=null,p.reset();for(let W in g)delete g[W];if(t.setRenderTarget(M),f=null,d=null,u=null,s=null,v=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(y.width,y.height,!1),z!==null){let W=z.camera;W.fov=z.fov,W.zoom=z.zoom,W.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",N),s.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,F=null,q=null;x.depth&&(q=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=x.stencil?di:ci,F=x.stencil?Qi:Fn);let k={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(k),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new fn(d.textureWidth,d.textureHeight,{format:Un,type:ln,depthTexture:new li(d.textureWidth,d.textureHeight,F,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let et={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new fn(f.framebufferWidth,f.framebufferHeight,{format:Un,type:ln,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(W){for(let Z=0;Z<W.removed.length;Z++){let et=W.removed[Z],F=w.indexOf(et);F>=0&&(w[F]=null,T[F].disconnect(et))}for(let Z=0;Z<W.added.length;Z++){let et=W.added[Z],F=w.indexOf(et);if(F===-1){for(let k=0;k<T.length;k++)if(k>=w.length){w.push(et),F=k;break}else if(w[k]===null){w[k]=et,F=k;break}if(F===-1)break}let q=T[F];q&&q.connect(et)}}function B(W,Z){Z===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Z.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Z=W.near,et=W.far;p.texture!==null&&(p.depthNear>0&&(Z=p.depthNear),p.depthFar>0&&(et=p.depthFar)),Y.near=D.near=R.near=Z,Y.far=D.far=R.far=et,(I!==Y.near||Q!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),I=Y.near,Q=Y.far),Y.layers.mask=W.layers.mask|6,R.layers.mask=Y.layers.mask&-5,D.layers.mask=Y.layers.mask&-3;let F=W.parent,q=Y.cameras;B(Y,F);for(let k=0;k<q.length;k++)B(q[k],F);Y.projectionMatrix.copy(R.projectionMatrix),Y.projectionMatrixInverse.copy(R.projectionMatrixInverse),z===null&&W.isPerspectiveCamera&&(z={camera:W,fov:W.fov,zoom:W.zoom}),V(W,Y,F)};function V(W,Z,et){et===null?W.matrix.copy(Z.matrixWorld):(W.matrix.copy(et.matrixWorld),W.matrix.invert(),W.matrix.multiply(Z.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Is*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(Y)},this.getCameraTexture=function(W){return g[W]};let j=null;function lt(W,Z){if(h=Z.getViewerPose(l||o),m=Z,h!==null){let et=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let F=!1;et.length!==Y.cameras.length&&(Y.cameras.length=0,F=!0);for(let it=0;it<et.length;it++){let ht=et[it],wt=null;if(f!==null)wt=f.getViewport(ht);else{let Xt=u.getViewSubImage(d,ht);wt=Xt.viewport,it===0&&(t.setRenderTargetTextures(v,Xt.colorTexture,Xt.depthStencilTexture),t.setRenderTarget(v))}let bt=O[it];bt===void 0&&(bt=new Qe,bt.layers.enable(it),bt.viewport=new Se,O[it]=bt),bt.matrix.fromArray(ht.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(ht.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(wt.x,wt.y,wt.width,wt.height),it===0&&(Y.matrix.copy(bt.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),F===!0&&Y.cameras.push(bt)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let it=u.getDepthInformation(et[0]);it&&it.isValid&&it.texture&&p.init(it,s.renderState)}if(q&&q.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let it=0;it<et.length;it++){let ht=et[it].camera;if(ht){let wt=g[ht];wt||(wt=new Ur,g[ht]=wt);let bt=u.getCameraImage(ht);wt.sourceTexture=bt}}}}for(let et=0;et<T.length;et++){let F=w[et],q=T[et];F!==null&&q!==void 0&&q.update(F,Z,l||o)}j&&j(W,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),m=null}let ut=new jd;ut.setAnimationLoop(lt),this.setAnimationLoop=function(W){j=W},this.dispose=function(){}}},c1=new Kt,lf=new kt;lf.set(-1,0,0,0,1,0,0,0,1);function l1(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,uh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,v)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,x,M):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ne&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ne&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x=t.get(g),M=x.envMap,v=x.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(c1.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(lf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,x,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=M*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ne&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let x=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function h1(i,t,e,n){let s={},r={};function o(x,M){let v=M.program;n.uniformBlockBinding(x,v,s[x.id])}function a(x,M){let v=s[x.id];v===void 0&&(m(x),v=c(x),s[x.id]=v,x.addEventListener("dispose",p));let T=M.program;n.updateUBOMapping(x,T);let w=t.render.frame;r[x.id]!==w&&(l(x),r[x.id]=w)}function c(x){let M=i.createBuffer(),v=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(x){let M=s[x.id],v=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,y=v.length;w<y;w++){let b=v[w];if(Array.isArray(b))for(let z=0,R=b.length;z<R;z++)h(b[z],w,z,T);else h(b,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,M,v,T){if(d(x,M,v,T)===!0){let w=x.__offset,y=x.value;if(Array.isArray(y)){let b=0;for(let z=0;z<y.length;z++){let R=y[z],D=_(R,!0);u(R,x.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,x.__data)}}function u(x,M,v){typeof x=="number"||typeof x=="boolean"?M[v]=x:x.isMatrix3?(M[v]=x.elements[0],M[v+1]=x.elements[1],M[v+2]=x.elements[2],M[v+3]=0,M[v+4]=x.elements[3],M[v+5]=x.elements[4],M[v+6]=x.elements[5],M[v+7]=0,M[v+8]=x.elements[6],M[v+9]=x.elements[7],M[v+10]=x.elements[8],M[v+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-v),v):x.toArray(M,v)}function d(x,M,v,T){let w=x.value,y=M+"_"+v;if(Array.isArray(w)){T[y]===void 0&&(T[y]=[]);let b=T[y],z=!1;for(let R=0;R<w.length;R++)f(w[R],b,R)===!0&&(z=!0);return z}return f(w,T,y)}function f(x,M,v){if(M[v]===void 0)return typeof x=="number"||typeof x=="boolean"?M[v]=x:ArrayBuffer.isView(x)?M[v]=x.slice():M[v]=x.clone(),!0;{let T=M[v];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return M[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function m(x){let M=x.uniforms,v=0,T=16;for(let y=0,b=M.length;y<b;y++){let z=Array.isArray(M[y])?M[y]:[M[y]];for(let R=0,D=z.length;R<D;R++){let O=z[R],Y=Array.isArray(O.value)?O.value:[O.value],I=Array.isArray(M[y])||Array.isArray(O.value),Q=v;for(let N=0,G=Y.length;N<G;N++){let B=Y[N],V=_(B,I),j=v%T,lt=j%V.boundary,ut=j+lt;v+=lt,ut!==0&&T-ut<V.storage&&(v+=T-ut),N===0&&(Q=v),v+=V.storage}let P=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new P((v-Q)/Float32Array.BYTES_PER_ELEMENT),O.__offset=Q}}let w=v%T;return w>0&&(v+=T-w),x.__size=v,x.__cache={},this}function _(x,M){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(x){let M=x.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}var u1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function d1(){return Zn===null&&(Zn=new Pr(u1,16,16,Ii,Nn),Zn.name="DFG_LUT",Zn.minFilter=sn,Zn.magFilter=sn,Zn.wrapS=Vn,Zn.wrapT=Vn,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var Lc=class{constructor(t={}){let{canvas:e=yd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ln}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=f,p=new Set([ja,Ka,$a]),g=new Set([ln,Fn,Xs,Qi,Ya,Za]),x=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,w=null,y=[],b=[],z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,O=null,Y=null,I=null,Q=null;this._outputColorSpace=Ye;let P=0,N=0,G=null,B=-1,V=null,j=new Se,lt=new Se,ut=null,W=new St(0),Z=0,et=e.width,F=e.height,q=1,k=null,ct=null,it=new Se(0,0,et,F),ht=new Se(0,0,et,F),wt=!1,bt=new Ti,Xt=new _a,Bt=!1,oe=!1,pe=new Kt,Ce=new A,Te=new Se,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function He(){return G===null?q:1}let H=n;function yn(E,U){return e.getContext(E,U)}let ve,Me,Et,Fe,Ut,Gt,C,S,$,dt,at,mt,vt,st,rt,xt,L,ot,nt,yt,pt,gt,Dt;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",At,!1),H===null){let U="webgl2";if(H=yn(U,E),H===null)throw yn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(E){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Ht("WebGLRenderer: "+E.message),E}function Yt(){ve=new bx(H),ve.init(),pt=new r1(H,ve),Me=new dx(H,ve,t,pt),Et=new i1(H,ve),Me.reversedDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),Y=H.createFramebuffer(),I=H.createFramebuffer(),Q=H.createFramebuffer(),Fe=new wx(H),Ut=new Vy,Gt=new s1(H,ve,Et,Ut,Me,pt,Fe),C=new Sx(R),S=new R0(H),gt=new hx(H,S),$=new Ex(H,S,Fe,gt),dt=new Rx(H,$,S,gt,Fe),ot=new Ax(H,Me,Gt),rt=new fx(Ut),at=new Gy(R,C,ve,Me,gt,rt),mt=new l1(R,Ut),vt=new Xy,st=new Ky(ve),L=new lx(R,C,Et,dt,m,c),xt=new n1(R,dt,Me),Dt=new h1(H,Fe,Me,Et),nt=new ux(H,ve,Fe),yt=new Tx(H,ve,Fe),Fe.programs=at.programs,R.capabilities=Me,R.extensions=ve,R.properties=Ut,R.renderLists=vt,R.shadowMap=xt,R.state=Et,R.info=Fe}_!==ln&&(z=new zx(_,e.width,e.height,a,s,r));let ft=new Ch(R,H);this.xr=ft,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let E=ve.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ve.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(E){E!==void 0&&(q=E,this.setSize(et,F,!1))},this.getSize=function(E){return E.set(et,F)},this.setSize=function(E,U,tt=!0){if(ft.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}et=E,F=U,e.width=Math.floor(E*q),e.height=Math.floor(U*q),tt===!0&&(e.style.width=E+"px",e.style.height=U+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(et*q,F*q).floor()},this.setDrawingBufferSize=function(E,U,tt){et=E,F=U,q=tt,e.width=Math.floor(E*tt),e.height=Math.floor(U*tt),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(_===ln){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(j)},this.getViewport=function(E){return E.copy(it)},this.setViewport=function(E,U,tt,J){E.isVector4?it.set(E.x,E.y,E.z,E.w):it.set(E,U,tt,J),Et.viewport(j.copy(it).multiplyScalar(He()).round())},this.getScissor=function(E){return E.copy(ht)},this.setScissor=function(E,U,tt,J){E.isVector4?ht.set(E.x,E.y,E.z,E.w):ht.set(E,U,tt,J),Et.scissor(lt.copy(ht).multiplyScalar(He()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(E){Et.setScissorTest(wt=E)},this.setOpaqueSort=function(E){k=E},this.setTransparentSort=function(E){ct=E},this.getClearColor=function(E){return E.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,tt=!0){let J=0;if(E){let K=!1;if(G!==null){let Mt=G.texture.format;K=p.has(Mt)}if(K){let Mt=G.texture.type,zt=g.has(Mt),_t=L.getClearColor(),Ct=L.getClearAlpha(),Lt=_t.r,Wt=_t.g,jt=_t.b;zt?(x[0]=Lt,x[1]=Wt,x[2]=jt,x[3]=Ct,H.clearBufferuiv(H.COLOR,0,x)):(M[0]=Lt,M[1]=Wt,M[2]=jt,M[3]=Ct,H.clearBufferiv(H.COLOR,0,M))}else J|=H.COLOR_BUFFER_BIT}U&&(J|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(J|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&H.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),L.dispose(),vt.dispose(),st.dispose(),Gt.dispose(),Ut.dispose(),C.dispose(),dt.dispose(),$.dispose(),gt.dispose(),Dt.dispose(),at.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",qh),ft.removeEventListener("sessionend",Yh),Oi.stop()};function Ft(E){E.preventDefault(),br("WebGLRenderer: Context Lost."),D=!0}function qt(){br("WebGLRenderer: Context Restored."),D=!1;let E=Fe.autoReset,U=xt.enabled,tt=xt.autoUpdate,J=xt.needsUpdate,K=xt.type;Yt(),Fe.autoReset=E,xt.enabled=U,xt.autoUpdate=tt,xt.needsUpdate=J,xt.type=K}function At(E){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function de(E){let U=E.target;U.removeEventListener("dispose",de),ke(U)}function ke(E){xi(E),Ut.remove(E)}function xi(E){let U=Ut.get(E).programs;U!==void 0&&(U.forEach(function(tt){at.releaseProgram(tt)}),E.isShaderMaterial&&at.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,tt,J,K,Mt){U===null&&(U=Ze);let zt=K.isMesh&&K.matrixWorld.determinantAffine()<0,_t=Qf(E,U,tt,J,K);Et.setMaterial(J,zt);let Ct=tt.index,Lt=1;if(J.wireframe===!0){if(Ct=$.getWireframeAttribute(tt),Ct===void 0)return;Lt=2}let Wt=tt.drawRange,jt=tt.attributes.position,It=Wt.start*Lt,Qt=(Wt.start+Wt.count)*Lt;Mt!==null&&(It=Math.max(It,Mt.start*Lt),Qt=Math.min(Qt,(Mt.start+Mt.count)*Lt)),Ct!==null?(It=Math.max(It,0),Qt=Math.min(Qt,Ct.count)):jt!=null&&(It=Math.max(It,0),Qt=Math.min(Qt,jt.count));let ze=Qt-It;if(ze<0||ze===1/0)return;gt.setup(K,J,_t,tt,Ct);let ge,me=nt;if(Ct!==null&&(ge=S.get(Ct),me=yt,me.setIndex(ge)),K.isMesh)J.wireframe===!0?(Et.setLineWidth(J.wireframeLinewidth*He()),me.setMode(H.LINES)):me.setMode(H.TRIANGLES);else if(K.isLine){let Je=J.linewidth;Je===void 0&&(Je=1),Et.setLineWidth(Je*He()),K.isLineSegments?me.setMode(H.LINES):K.isLineLoop?me.setMode(H.LINE_LOOP):me.setMode(H.LINE_STRIP)}else K.isPoints?me.setMode(H.POINTS):K.isSprite&&me.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))me.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Je=K._multiDrawStarts,Pt=K._multiDrawCounts,en=K._multiDrawCount,re=Ct?S.get(Ct).bytesPerElement:1,Bi=Ut.get(J).currentProgram.getUniforms();for(let $e=0;$e<en;$e++)Bi.setValue(H,"_gl_DrawID",$e),me.render(Je[$e]/re,Pt[$e])}else if(K.isInstancedMesh)me.renderInstances(It,ze,K.count);else if(tt.isInstancedBufferGeometry){let Je=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Pt=Math.min(tt.instanceCount,Je);me.renderInstances(It,ze,Pt)}else me.render(It,ze)};function Xh(E,U,tt,J){O!==null&&E.isNodeMaterial&&O.setObject(J,E),Bt===!0&&rt.setState(E,tt,!1),E.transparent===!0&&E.side===Re&&E.forceSinglePass===!1?(E.side=Ne,E.needsUpdate=!0,ir(E,U,J),E.side=zi,E.needsUpdate=!0,ir(E,U,J),E.side=Re):ir(E,U,J)}this.compile=function(E,U,tt=null){tt===null&&(tt=E),O!==null&&O.renderStart(E,U,tt),w=st.get(tt),w.init(U),b.push(w),tt.traverseVisible(function(K){K.isLight&&K.layers.test(U.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),E!==tt&&E.traverseVisible(function(K){K.isLight&&K.layers.test(U.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),oe=this.localClippingEnabled,Bt=rt.init(this.clippingPlanes,oe),Bt===!0&&rt.setGlobalState(this.clippingPlanes,U),O!==null&&xt.render(w.state.shadowsArray,tt,U);let J=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Mt=K.material;if(Mt)if(Array.isArray(Mt))for(let zt=0;zt<Mt.length;zt++){let _t=Mt[zt];Xh(_t,tt,U,K),J.add(_t)}else Xh(Mt,tt,U,K),J.add(Mt)}),w=b.pop(),O!==null&&O.renderEnd(),J},this.compileAsync=function(E,U,tt=null){let J=this.compile(E,U,tt);return new Promise(K=>{function Mt(){if(J.forEach(function(zt){let Ct=Ut.get(zt).currentProgram;(Ct===void 0||Ct.isReady())&&J.delete(zt)}),J.size===0){K(E);return}setTimeout(Mt,10)}ve.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let jc=null;function Kf(E){jc&&jc(E)}function qh(){Oi.stop()}function Yh(){Oi.start()}let Oi=new jd;Oi.setAnimationLoop(Kf),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(E){jc=E,ft.setAnimationLoop(E),E===null?Oi.stop():Oi.start()},ft.addEventListener("sessionstart",qh),ft.addEventListener("sessionend",Yh),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(E,U);let tt=ft.enabled===!0&&ft.isPresenting===!0,J=z!==null&&(G===null||tt)&&z.begin(R,G);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(U),U=ft.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,U,G),w=st.get(E,b.length),w.init(U),w.state.textureUnits=Gt.getTextureUnits(),b.push(w),pe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Xt.setFromArrayCamera(U):bt.setFromProjectionMatrix(pe,vn,U.reversedDepth),oe=this.localClippingEnabled,Bt=rt.init(this.clippingPlanes,oe),T=vt.get(E,y.length),T.init(),y.push(T),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let zt=R.xr.getDepthSensingMesh();zt!==null&&Qc(zt,U,-1/0,R.sortObjects)}Qc(E,U,0,R.sortObjects),T.finish(),O!==null&&O.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(k,ct),Ae=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Ae&&L.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),Bt===!0&&rt.beginShadows();let K=w.state.shadowsArray;if(xt.render(K,E,U),Bt===!0&&rt.endShadows(),(J&&z.hasRenderPass())===!1){let zt=T.opaque,_t=T.transmissive;if(w.setupLights(),U.isArrayCamera){let Ct=U.cameras;if(_t.length>0)for(let Lt=0,Wt=Ct.length;Lt<Wt;Lt++){let jt=Ct[Lt];Jh(zt,_t,E,jt)}Ae&&L.render(E);for(let Lt=0,Wt=Ct.length;Lt<Wt;Lt++){let jt=Ct[Lt];Zh(T,E,jt,jt.viewport)}}else _t.length>0&&Jh(zt,_t,E,U),Ae&&L.render(E),Zh(T,E,U)}G!==null&&N===0&&(Gt.updateMultisampleRenderTarget(G),Gt.updateRenderTargetMipmap(G)),J&&z.end(R),E.isScene===!0&&E.onAfterRender(R,E,U),gt.resetDefaultState(),B=-1,V=null,b.pop(),b.length>0?(w=b[b.length-1],Gt.setTextureUnits(w.state.textureUnits),Bt===!0&&rt.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,O!==null&&O.renderEnd()};function Qc(E,U,tt,J){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)tt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let zt=U.isArrayCamera?Xt:bt;if(!E.frustumCulled||E.intersectsFrustum(zt)){J&&Te.setFromMatrixPosition(E.matrixWorld).applyMatrix4(pe);let _t=dt.update(E),Ct=E.material;Ct.visible&&T.push(E,_t,Ct,tt,Te.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){let zt=U.isArrayCamera?Xt:bt;if(!E.frustumCulled||E.intersectsFrustum(zt)){let _t=dt.update(E),Ct=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Te.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Te.copy(_t.boundingSphere.center)),Te.applyMatrix4(E.matrixWorld).applyMatrix4(pe)),Array.isArray(Ct)){let Lt=_t.groups;for(let Wt=0,jt=Lt.length;Wt<jt;Wt++){let It=Lt[Wt],Qt=Ct[It.materialIndex];Qt&&Qt.visible&&T.push(E,_t,Qt,tt,Te.z,It,U)}}else Ct.visible&&T.push(E,_t,Ct,tt,Te.z,null,U)}}}let Mt=E.children;for(let zt=0,_t=Mt.length;zt<_t;zt++)Qc(Mt[zt],U,tt,J)}function Zh(E,U,tt,J){let{opaque:K,transmissive:Mt,transparent:zt}=E;w.setupLightsView(tt),Bt===!0&&rt.setGlobalState(R.clippingPlanes,tt),J&&Et.viewport(j.copy(J)),K.length>0&&Co(K,U,tt),Mt.length>0&&Co(Mt,U,tt),zt.length>0&&Co(zt,U,tt),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Jh(E,U,tt,J){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[J.id]===void 0){let It=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[J.id]=new fn(1,1,{generateMipmaps:!0,type:It?Nn:ln,minFilter:ui,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let Mt=w.state.transmissionRenderTarget[J.id],zt=J.viewport||j;Mt.setSize(zt.z*R.transmissionResolutionScale,zt.w*R.transmissionResolutionScale);let _t=R.getRenderTarget(),Ct=R.getActiveCubeFace(),Lt=R.getActiveMipmapLevel();R.setRenderTarget(Mt),R.getClearColor(W),Z=R.getClearAlpha(),Z<1&&R.setClearColor(16777215,.5),R.clear(),Ae&&L.render(tt);let Wt=R.toneMapping;R.toneMapping=Yn;let jt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),w.setupLightsView(J),Bt===!0&&rt.setGlobalState(R.clippingPlanes,J),Co(E,tt,J),Gt.updateMultisampleRenderTarget(Mt),Gt.updateRenderTargetMipmap(Mt),ve.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let Qt=0,ze=U.length;Qt<ze;Qt++){let ge=U[Qt],{object:me,geometry:Je,material:Pt,group:en}=ge;if(Pt.side===Re&&me.layers.test(J.layers)){let re=Pt.side;Pt.side=Ne,Pt.needsUpdate=!0,$h(me,tt,J,Je,Pt,en),Pt.side=re,Pt.needsUpdate=!0,It=!0}}It===!0&&(Gt.updateMultisampleRenderTarget(Mt),Gt.updateRenderTargetMipmap(Mt))}R.setRenderTarget(_t,Ct,Lt),R.setClearColor(W,Z),jt!==void 0&&(J.viewport=jt),R.toneMapping=Wt}function Co(E,U,tt){let J=U.isScene===!0?U.overrideMaterial:null;for(let K=0,Mt=E.length;K<Mt;K++){let zt=E[K],{object:_t,geometry:Ct,group:Lt}=zt,Wt=zt.material;Wt.allowOverride===!0&&J!==null&&(Wt=J),_t.layers.test(tt.layers)&&$h(_t,U,tt,Ct,Wt,Lt)}}function $h(E,U,tt,J,K,Mt){O!==null&&K.isNodeMaterial&&O.setObject(E,K),E.onBeforeRender(R,U,tt,J,K,Mt),E.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(R,U,tt,J,E,Mt),K.transparent===!0&&K.side===Re&&K.forceSinglePass===!1?(K.side=Ne,K.needsUpdate=!0,R.renderBufferDirect(tt,U,J,K,E,Mt),K.side=zi,K.needsUpdate=!0,R.renderBufferDirect(tt,U,J,K,E,Mt),K.side=Re):R.renderBufferDirect(tt,U,J,K,E,Mt),E.onAfterRender(R,U,tt,J,K,Mt)}function Kh(E){let U=0;for(let tt of E)tt.texture!==null&&U++;return U}function ir(E,U,tt){U.isScene!==!0&&(U=Ze);let J=Ut.get(E),K=w.state.lights,Mt=w.state.shadowsArray,zt=K.state.version,_t=at.getParameters(E,K.state,Mt,U,tt,w.state.lightProbeGridArray),Ct=at.getProgramCacheKey(_t),Lt=J.programs;J.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,J.fog=U.fog;let Wt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;J.envMap=C.get(E.envMap||J.environment,Wt),J.envMapRotation=J.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Lt===void 0&&(E.addEventListener("dispose",de),Lt=new Map,J.programs=Lt,J.programVariants=new Map);let jt=Lt.get(Ct);if(jt!==void 0){if(J.currentProgram===jt&&J.lightsStateVersion===zt)return Qh(E,_t),jt}else _t.uniforms=at.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,tt,_t),E.onBeforeCompile(_t,R),jt=at.acquireProgram(_t,Ct),Lt.set(Ct,jt),J.uniforms=_t.uniforms;let It=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(It.clippingPlanes=rt.uniform),Qh(E,_t),J.needsLights=ep(E),J.lightsStateVersion=zt,J.needsLights&&(It.ambientLightColor.value=K.state.ambient,It.lightProbe.value=K.state.probe,It.sunLights.value=K.state.sun,It.sunLightShadows.value=K.state.sunShadow,It.directionalLights.value=K.state.directional,It.directionalLightShadows.value=K.state.directionalShadow,It.spotLights.value=K.state.spot,It.spotLightShadows.value=K.state.spotShadow,It.rectAreaLights.value=K.state.rectArea,It.ltc_1.value=K.state.rectAreaLTC1,It.ltc_2.value=K.state.rectAreaLTC2,It.pointLights.value=K.state.point,It.pointLightShadows.value=K.state.pointShadow,It.hemisphereLights.value=K.state.hemi,It.sunShadowMatrix.value=K.state.sunShadowMatrix,It.sunShadowCascade.value=K.state.sunShadowCascade,It.directionalShadowMatrix.value=K.state.directionalShadowMatrix,It.spotLightMatrix.value=K.state.spotLightMatrix,It.spotLightMap.value=K.state.spotLightMap,It.pointShadowMatrix.value=K.state.pointShadowMatrix),J.numLightProbeGrids=Kh(w.state.lightProbeGridArray),J.currentProgram=jt,J.uniformsList=null,jt}function jf(E,U,tt,J,K){let Mt=Ut.get(E),zt=Mt.currentProgram.id+","+J+","+K,_t=Mt.programVariants.get(zt);return _t===void 0?(_t=ir(E,U,tt),Mt.programVariants.set(zt,_t)):(Mt.currentProgram=_t,Mt.uniformsList=null,Mt.outputColorSpace=J,Mt.toneMapping=K),_t}function jh(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=qs.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Qh(E,U){let tt=Ut.get(E);tt.outputColorSpace=U.outputColorSpace,tt.batching=U.batching,tt.batchingColor=U.batchingColor,tt.instancing=U.instancing,tt.instancingColor=U.instancingColor,tt.instancingMorph=U.instancingMorph,tt.skinning=U.skinning,tt.morphTargets=U.morphTargets,tt.morphNormals=U.morphNormals,tt.morphColors=U.morphColors,tt.morphTargetsCount=U.morphTargetsCount,tt.numClippingPlanes=U.numClippingPlanes,tt.numIntersection=U.numClipIntersection,tt.vertexAlphas=U.vertexAlphas,tt.vertexTangents=U.vertexTangents,tt.toneMapping=U.toneMapping}function Qf(E,U,tt,J,K){U.isScene!==!0&&(U=Ze),Gt.resetTextureUnits();let Mt=U.fog,zt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?U.environment:null,_t=G===null?R.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:te.workingColorSpace,Ct=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Lt=C.get(J.envMap||zt,Ct),Wt=J.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,jt=!!tt.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),It=!!tt.morphAttributes.position,Qt=!!tt.morphAttributes.normal,ze=!!tt.morphAttributes.color,ge=Yn;J.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(ge=R.toneMapping);let me=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Je=me!==void 0?me.length:0,Pt=Ut.get(J),en=w.state.lights;if(Bt===!0&&(oe===!0||E!==V)){let be=E===V&&J.id===B;rt.setState(J,E,be)}let re=!1,Bi=!1;J.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==en.state.version||K.isBatchedMesh&&Pt.batching===!1||!K.isBatchedMesh&&Pt.batching===!0||K.isBatchedMesh&&Pt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Pt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Pt.instancing===!1||!K.isInstancedMesh&&Pt.instancing===!0||K.isSkinnedMesh&&Pt.skinning===!1||!K.isSkinnedMesh&&Pt.skinning===!0||K.isInstancedMesh&&Pt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Pt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Pt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Pt.instancingMorph===!1&&K.morphTexture!==null||Pt.envMap!==Lt||J.fog===!0&&Pt.fog!==Mt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==rt.numPlanes||Pt.numIntersection!==rt.numIntersection)||Pt.vertexAlphas!==Wt||Pt.vertexTangents!==jt||Pt.morphTargets!==It||Pt.morphNormals!==Qt||Pt.morphColors!==ze||Pt.morphTargetsCount!==Je||Pt.numLightProbeGrids!==Kh(w.state.lightProbeGridArray)?re=!0:(Pt.outputColorSpace!==_t||Pt.toneMapping!==ge)&&(Bi=!0):(re=!0,Pt.__version=J.version);let $e=Pt.currentProgram;(re===!0||Bi===!0)&&($e=Bi===!0?jf(J,U,K,_t,ge):ir(J,U,K),O&&J.isNodeMaterial&&O.onUpdateProgram(J,$e,Pt));let zo=!1,yi=!1,Hi=!1,ee=$e.getUniforms(),qe=Pt.uniforms;if(Et.useProgram($e.program)&&(zo=!0,yi=!0,Hi=!0),J.id!==B&&(B=J.id,yi=!0),zo||V!==E){Et.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ee.setValue(H,"projectionMatrix",E.projectionMatrix),ee.setValue(H,"viewMatrix",E.matrixWorldInverse);let Ge=ee.map.cameraPosition;Ge!==void 0&&Ge.setValue(H,Ce.setFromMatrixPosition(E.matrixWorld)),Me.logarithmicDepthBuffer&&ee.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ee.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),V!==E&&(V=E,yi=!0,Hi=!0)}if(Pt.needsLights&&(en.state.sunShadowMap.length>0&&ee.setValue(H,"sunShadowMap",en.state.sunShadowMap,Gt),en.state.directionalShadowMap.length>0&&ee.setValue(H,"directionalShadowMap",en.state.directionalShadowMap,Gt),en.state.spotShadowMap.length>0&&ee.setValue(H,"spotShadowMap",en.state.spotShadowMap,Gt),en.state.pointShadowMap.length>0&&ee.setValue(H,"pointShadowMap",en.state.pointShadowMap,Gt)),K.isSkinnedMesh){ee.setOptional(H,K,"bindMatrix"),ee.setOptional(H,K,"bindMatrixInverse");let be=K.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),ee.setValue(H,"boneTexture",be.boneTexture,Gt))}K.isBatchedMesh&&(ee.setOptional(H,K,"batchingTexture"),ee.setValue(H,"batchingTexture",K._matricesTexture,Gt),ee.setOptional(H,K,"batchingIdTexture"),ee.setValue(H,"batchingIdTexture",K._indirectTexture,Gt),ee.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&ee.setValue(H,"batchingColorTexture",K._colorsTexture,Gt));let Rn=tt.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&ot.update(K,tt,$e),(yi||Pt.receiveShadow!==K.receiveShadow)&&(Pt.receiveShadow=K.receiveShadow,ee.setValue(H,"receiveShadow",K.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&U.environment!==null&&(qe.envMapIntensity.value=U.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=d1()),yi){if(ee.setValue(H,"toneMappingExposure",R.toneMappingExposure),Pt.needsLights&&tp(qe,Hi),Mt&&J.fog===!0&&mt.refreshFogUniforms(qe,Mt),mt.refreshMaterialUniforms(qe,J,q,F,w.state.transmissionRenderTarget[E.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let be=v,Ge=0;for(let ti of w.state.lightProbeGridArray)ti.texture!==null&&(be.textures[Ge]=ti.texture,be.min[Ge]=ti.boundingBox.min,be.max[Ge]=ti.boundingBox.max,be.resolution[Ge]=ti.resolution,Ge++);for(let ti in be)be[ti].length=Ge;qe.probesSH.value=be.textures,qe.probesMin.value=be.min,qe.probesMax.value=be.max,qe.probesResolution.value=be.resolution}qs.upload(H,jh(Pt),qe,Gt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(qs.upload(H,jh(Pt),qe,Gt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ee.setValue(H,"center",K.center),ee.setValue(H,"modelViewMatrix",K.modelViewMatrix),ee.setValue(H,"normalMatrix",K.normalMatrix),ee.setValue(H,"modelMatrix",K.matrixWorld),J.uniformsGroups!==void 0){let be=J.uniformsGroups;for(let Ge=0,ti=be.length;Ge<ti;Ge++){let eu=be[Ge];Dt.update(eu,$e),Dt.bind(eu,$e)}}return $e}function tp(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function ep(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(E,U,tt){let J=Ut.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ut.get(E.texture).__webglTexture=U,Ut.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:tt,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let tt=Ut.get(E);tt.__webglFramebuffer=U,tt.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,tt=0){G=E,P=U,N=tt;let J=null,K=!1,Mt=!1;if(E){let _t=Ut.get(E);if(_t.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(H.FRAMEBUFFER,_t.__webglFramebuffer),j.copy(E.viewport),lt.copy(E.scissor),ut=E.scissorTest,Et.viewport(j),Et.scissor(lt),Et.setScissorTest(ut),B=-1;return}else if(_t.__webglFramebuffer===void 0)Gt.setupRenderTarget(E);else if(_t.__hasExternalTextures)Gt.rebindTextures(E,Ut.get(E.texture).__webglTexture,Ut.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Wt=E.depthTexture;if(_t.__boundDepthTexture!==Wt){if(Wt!==null&&Ut.has(Wt)&&(E.width!==Wt.image.width||E.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(E)}}let Ct=E.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(Mt=!0);let Lt=Ut.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Lt[U])?J=Lt[U][tt]:J=Lt[U],K=!0):E.samples>0&&Gt.useMultisampledRTT(E)===!1?J=Ut.get(E).__webglMultisampledFramebuffer:Array.isArray(Lt)?J=Lt[tt]:J=Lt,j.copy(E.viewport),lt.copy(E.scissor),ut=E.scissorTest}else j.copy(it).multiplyScalar(q).floor(),lt.copy(ht).multiplyScalar(q).floor(),ut=wt;if(tt!==0&&(J=Y),Et.bindFramebuffer(H.FRAMEBUFFER,J)&&Et.drawBuffers(E,J),Et.viewport(j),Et.scissor(lt),Et.setScissorTest(ut),K){let _t=Ut.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+U,_t.__webglTexture,tt)}else if(Mt){let _t=U;for(let Ct=0;Ct<E.textures.length;Ct++){let Lt=Ut.get(E.textures[Ct]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ct,Lt.__webglTexture,tt,_t)}}else if(E!==null&&tt!==0){let _t=Ut.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,_t.__webglTexture,tt)}B=-1};function tu(E){let U=Ut.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=Me.textureFormatReadable(E.format),U.__typeReadable=Me.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,tt,J,K,Mt,zt,_t=0){if(!(E&&E.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Ut.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&zt!==void 0&&(Ct=Ct[zt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){Et.bindFramebuffer(H.FRAMEBUFFER,Ct);try{let Lt=E.textures[_t],Wt=Lt.format,jt=Lt.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+_t);let It=tu(Lt);if(It.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-J&&tt>=0&&tt<=E.height-K&&H.readPixels(U,tt,J,K,pt.convert(Wt),pt.convert(jt),Mt)}finally{let Lt=G!==null?Ut.get(G).__webglFramebuffer:null;Et.bindFramebuffer(H.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(E,U,tt,J,K,Mt,zt,_t=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Ut.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&zt!==void 0&&(Ct=Ct[zt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(U>=0&&U<=E.width-J&&tt>=0&&tt<=E.height-K){Et.bindFramebuffer(H.FRAMEBUFFER,Ct);let Lt=E.textures[_t],Wt=Lt.format,jt=Lt.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+_t);let It=tu(Lt);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Qt),H.bufferData(H.PIXEL_PACK_BUFFER,Mt.byteLength,H.STREAM_READ),H.readPixels(U,tt,J,K,pt.convert(Wt),pt.convert(jt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let ze=G!==null?Ut.get(G).__webglFramebuffer:null;Et.bindFramebuffer(H.FRAMEBUFFER,ze);let ge=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await vd(H,ge,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Qt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Mt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Qt),H.deleteSync(ge),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,tt=0){let J=Math.pow(2,-tt),K=Math.floor(E.image.width*J),Mt=Math.floor(E.image.height*J),zt=U!==null?U.x:0,_t=U!==null?U.y:0;Gt.setTexture2D(E,0),H.copyTexSubImage2D(H.TEXTURE_2D,tt,0,0,zt,_t,K,Mt),Et.unbindTexture()},this.copyTextureToTexture=function(E,U,tt=null,J=null,K=0,Mt=0){let zt,_t,Ct,Lt,Wt,jt,It,Qt,ze,ge=E.isCompressedTexture?E.mipmaps[Mt]:E.image;if(tt!==null)zt=tt.max.x-tt.min.x,_t=tt.max.y-tt.min.y,Ct=tt.isBox3?tt.max.z-tt.min.z:1,Lt=tt.min.x,Wt=tt.min.y,jt=tt.isBox3?tt.min.z:0;else{let ee=Math.pow(2,-K);zt=Math.floor(ge.width*ee),_t=Math.floor(ge.height*ee),E.isDataArrayTexture?Ct=ge.depth:E.isData3DTexture?Ct=Math.floor(ge.depth*ee):Ct=1,Lt=0,Wt=0,jt=0}J!==null?(It=J.x,Qt=J.y,ze=J.z):(It=0,Qt=0,ze=0);let me=pt.convert(U.format),Je=pt.convert(U.type),Pt;U.isData3DTexture?(Gt.setTexture3D(U,0),Pt=H.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Gt.setTexture2DArray(U,0),Pt=H.TEXTURE_2D_ARRAY):(Gt.setTexture2D(U,0),Pt=H.TEXTURE_2D),Et.activeTexture(H.TEXTURE0),Et.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,U.flipY),Et.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),Et.pixelStorei(H.UNPACK_ALIGNMENT,U.unpackAlignment);let en=Et.getParameter(H.UNPACK_ROW_LENGTH),re=Et.getParameter(H.UNPACK_IMAGE_HEIGHT),Bi=Et.getParameter(H.UNPACK_SKIP_PIXELS),$e=Et.getParameter(H.UNPACK_SKIP_ROWS),zo=Et.getParameter(H.UNPACK_SKIP_IMAGES);Et.pixelStorei(H.UNPACK_ROW_LENGTH,ge.width),Et.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ge.height),Et.pixelStorei(H.UNPACK_SKIP_PIXELS,Lt),Et.pixelStorei(H.UNPACK_SKIP_ROWS,Wt),Et.pixelStorei(H.UNPACK_SKIP_IMAGES,jt);let yi=E.isDataArrayTexture||E.isData3DTexture,Hi=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let ee=Ut.get(E),qe=Ut.get(U),Rn=Ut.get(ee.__renderTarget),be=Ut.get(qe.__renderTarget);Et.bindFramebuffer(H.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Et.bindFramebuffer(H.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Ge=0;Ge<Ct;Ge++)yi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ut.get(E).__webglTexture,K,jt+Ge),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ut.get(U).__webglTexture,Mt,ze+Ge)),H.blitFramebuffer(Lt,Wt,Lt+zt,Wt+_t,It,Qt,It+zt,Qt+_t,H.DEPTH_BUFFER_BIT,H.NEAREST);Et.bindFramebuffer(H.READ_FRAMEBUFFER,null),Et.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||Ut.has(E)){let ee=Ut.get(E),qe=Ut.get(U);Et.bindFramebuffer(H.READ_FRAMEBUFFER,I),Et.bindFramebuffer(H.DRAW_FRAMEBUFFER,Q);for(let Rn=0;Rn<Ct;Rn++)yi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ee.__webglTexture,K,jt+Rn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ee.__webglTexture,K),Hi?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qe.__webglTexture,Mt,ze+Rn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,qe.__webglTexture,Mt),K!==0?H.blitFramebuffer(Lt,Wt,Lt+zt,Wt+_t,It,Qt,It+zt,Qt+_t,H.COLOR_BUFFER_BIT,H.NEAREST):Hi?H.copyTexSubImage3D(Pt,Mt,It,Qt,ze+Rn,Lt,Wt,zt,_t):H.copyTexSubImage2D(Pt,Mt,It,Qt,Lt,Wt,zt,_t);Et.bindFramebuffer(H.READ_FRAMEBUFFER,null),Et.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Hi?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(Pt,Mt,It,Qt,ze,zt,_t,Ct,me,Je,ge.data):U.isCompressedArrayTexture?H.compressedTexSubImage3D(Pt,Mt,It,Qt,ze,zt,_t,Ct,me,ge.data):H.texSubImage3D(Pt,Mt,It,Qt,ze,zt,_t,Ct,me,Je,ge):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Mt,It,Qt,zt,_t,me,Je,ge.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Mt,It,Qt,ge.width,ge.height,me,ge.data):H.texSubImage2D(H.TEXTURE_2D,Mt,It,Qt,zt,_t,me,Je,ge);Et.pixelStorei(H.UNPACK_ROW_LENGTH,en),Et.pixelStorei(H.UNPACK_IMAGE_HEIGHT,re),Et.pixelStorei(H.UNPACK_SKIP_PIXELS,Bi),Et.pixelStorei(H.UNPACK_SKIP_ROWS,$e),Et.pixelStorei(H.UNPACK_SKIP_IMAGES,zo),Mt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&H.generateMipmap(Pt),Et.unbindTexture()},this.initRenderTarget=function(E){Ut.get(E).__webglFramebuffer===void 0&&Gt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Gt.setTextureCube(E,0):E.isData3DTexture?Gt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Gt.setTexture2DArray(E,0):Gt.setTexture2D(E,0),Et.unbindTexture()},this.resetState=function(){P=0,N=0,G=null,Et.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var Nc=class extends Xi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new _e;t.deleteAttribute("uv");let e=new ce({side:Ne}),n=new ce,s=new eo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Vt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Yi(t,n,6),a=new Pe;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Vt(t,Js(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Vt(t,Js(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Vt(t,Js(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Vt(t,Js(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Vt(t,Js(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Vt(t,Js(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Js(i){return new $r({color:0,emissive:16777215,emissiveIntensity:i})}var le=(i,t,e)=>i<t?t:i>e?e:i;var es=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var $n=(i,t)=>1-Math.exp(-i/Math.max(1e-4,t));function De(i){let t=i>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Kn(i=1){let t=De(i),e=new Uint8Array(256);for(let a=0;a<256;a++)e[a]=a;for(let a=255;a>0;a--){let c=Math.floor(t()*(a+1)),l=e[a];e[a]=e[c],e[c]=l}let n=new Uint8Array(512);for(let a=0;a<512;a++)n[a]=e[a&255];let s=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],r=.5*(Math.sqrt(3)-1),o=(3-Math.sqrt(3))/6;return function(c,l){let h=(c+l)*r,u=Math.floor(c+h),d=Math.floor(l+h),f=(u+d)*o,m=c-(u-f),_=l-(d-f),p=m>_?1:0,g=m>_?0:1,x=m-p+o,M=_-g+o,v=m-1+2*o,T=_-1+2*o,w=u&255,y=d&255,b=0,z=0,R=0,D=.5-m*m-_*_;if(D>0){let I=s[n[w+n[y]]&7];D*=D,b=D*D*(I[0]*m+I[1]*_)}let O=.5-x*x-M*M;if(O>0){let I=s[n[w+p+n[y+g]]&7];O*=O,z=O*O*(I[0]*x+I[1]*M)}let Y=.5-v*v-T*T;if(Y>0){let I=s[n[w+1+n[y+1]]&7];Y*=Y,R=Y*Y*(I[0]*v+I[1]*T)}return 70*(b+z+R)}}function $s(i,t,e,n=4,s=2,r=.5){let o=1,a=1,c=0,l=0;for(let h=0;h<n;h++)c+=o*i(t*a,e*a),l+=o,o*=r,a*=s;return c/l}function vo(i){let t=Math.max(0,Math.floor(i)),e=Math.floor(t/60);return`${String(e).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}function hf(i=7){let t=De(i),e=-11,n=11,s=10,r=[0,1.45,2.95,4.6,6.05,7.6,9.4],o=r.length-1,a=(n-e)/s,c=[];for(let x=0;x<=o;x++){let M=[];for(let v=0;v<=s;v++){let T=e+v*a,w=r[x],y=v===0||v===s,b=x===0||x===o;y||(T+=(t()-.5)*.9),!b&&x!==3&&(w+=(t()-.5)*.5);let z=x===0?0:t()<.3?.02:t()*.3;x===1&&(z*=.5),z+=Math.max(0,w-4.6)*.16,M.push({x:T,y:w,z})}c.push(M)}let l=[],h=[0,0,0,1,1,2,3];for(let x=0;x<o;x++)for(let M=0;M<s;M++){let v=c[x][M],T=c[x][M+1],w=c[x+1][M],y=c[x+1][M+1],b=(M+x)%2===0?[[v,T,y],[v,y,w]]:[[v,T,w],[T,y,w]];for(let z of b){let[R,D,O]=z,Y=D.x-R.x,I=D.y-R.y,Q=D.z-R.z,P=O.x-R.x,N=O.y-R.y,G=O.z-R.z,B=I*G-Q*N,V=Q*P-Y*G,j=Y*N-I*P,lt=Math.hypot(B,V,j)||1;B/=lt,V/=lt,j/=lt,j<0&&(B=-B,V=-V,j=-j),l.push({p:R,q:D,r:O,n:{x:B,y:V,z:j},d:B*R.x+V*R.y+j*R.z,tone:h[Math.floor(t()*h.length)],i:M,j:x})}}let u=(x,M)=>{let v=le(Math.floor((x-e)/a),0,s-1),T=0;for(;T<o-1&&M>r[T+1];)T++;return[v,T]},d=(x,M,v)=>{let{p:T,q:w,r:y}=x,b=(M-w.x)*(T.y-w.y)-(T.x-w.x)*(v-w.y),z=(M-y.x)*(w.y-y.y)-(w.x-y.x)*(v-y.y),R=(M-T.x)*(y.y-T.y)-(y.x-T.x)*(v-T.y),D=b<-1e-9||z<-1e-9||R<-1e-9,O=b>1e-9||z>1e-9||R>1e-9;return!(D&&O)},f=new Map;for(let x of l){let M=x.j*100+x.i;f.has(M)||f.set(M,[]),f.get(M).push(x)}function m(x,M){x=le(x,e+1e-4,n-1e-4),M=le(M,1e-4,r[o]-1e-4);let[v,T]=u(x,M);for(let w=0;w<=1;w++)for(let y of w===0?[0]:[-1,1])for(let b of[0,-1,1]){let z=f.get((T+y)*100+(v+b));if(z){for(let R of z)if(d(R,x,M))return R}}return f.get(T*100+v)[0]}let _=r[o];function p(x,M){if(M>_)return(_-4.6)*.16;let v=m(x,M);return(v.d-v.n.x*x-v.n.y*M)/v.n.z}function g(x,M){return m(x,M).n}return{kind:"gym",z:p,normal:g,tris:l,bounds:{x0:e,x1:n,y0:0,y1:r[o]},top:r[o]}}function uf(i=31){let t=Kn(i),e=Kn(i+11),n=Kn(i+23),s={x0:-3.2,x1:15,y0:0,y1:13.5},r={x0:-7.5,x1:23,y0:-1.2,y1:15.5};function o(c,l){let h=0;c<-3&&(h-=(-3-c)**2*.9+(-3-c)*.3),l>13.2&&(h-=(l-13.2)**2*1.4);let u=.6*$s(t,c/6,l/6,3),d=.2*e(c/1.5,l/1.7),f=1-Math.abs(n(c/2.4+9,l/.95)),m=.07*f*f*f,_=.03*n(c/.38,l/.42),p=.05*Math.sin(l*1.9+.8*t(c/3,l/9)),g=-.085*l;return u+d+m+_+p+g+h}function a(c,l){let u=(o(c+.03,l)-o(c-.03,l))/.06,d=(o(c,l+.03)-o(c,l-.03))/(2*.03),f=Math.hypot(u,d,1);return{x:-u/f,y:-d/f,z:1/f}}return{kind:"crag",z:o,normal:a,bounds:s,mesh:r,top:s.y1}}var mi={ochre:"#d6a43e",terracotta:"#d47b42",coral:"#c9705c",mineral:"#6f92bd",moss:"#7d8f4c",chalk:"#e9e4da"},df=[{id:"gym",name:"The Gym",sub:"Indoor \xB7 morning light"},{id:"crag",name:"Lakeside",sub:"Outdoor \xB7 granite slab"}],f1={jug:0,edge:0,crimp:0,sloper:0,pinch:0,pocket:0},Li=i=>({...f1,...i}),jn=[{id:"1-1",pump:.8,loc:"gym",name:"First Light",grade:"5.6",color:"ochre",seed:1101,x:-7.2,top:5.9,stepMin:.32,stepMax:.5,lateral:.3,wander:.25,wanderFreq:.7,footGap:1,holds:Li({jug:1}),extras:4,tutorial:!0},{id:"1-2",pump:1.1,loc:"gym",name:"Settle",grade:"5.8",color:"mineral",seed:1207,x:-3.2,top:8.1,stepMin:.36,stepMax:.56,lateral:.35,wander:.35,wanderFreq:.55,footGap:1.05,holds:Li({jug:.55,edge:.35,pinch:.1}),extras:5},{id:"1-3",pump:1.3,loc:"gym",name:"Quiet Hands",grade:"5.9",color:"terracotta",seed:1319,x:.8,top:8.3,stepMin:.4,stepMax:.6,lateral:.42,wander:.45,wanderFreq:.5,footGap:1.1,holds:Li({jug:.25,edge:.35,sloper:.2,pinch:.2}),extras:5},{id:"1-4",pump:1.4,loc:"gym",name:"Small Hours",grade:"5.10a",color:"coral",seed:1423,x:4.8,top:8.4,stepMin:.44,stepMax:.64,lateral:.48,wander:.5,wanderFreq:.6,footGap:1.15,holds:Li({jug:.12,edge:.3,crimp:.33,sloper:.15,pocket:.1}),extras:6},{id:"2-1",pump:1.1,loc:"crag",name:"Lakeside",grade:"5.8",color:"ochre",seed:2111,x:.4,top:9.6,stepMin:.36,stepMax:.56,lateral:.38,wander:.4,wanderFreq:.45,footGap:1.05,holds:Li({jug:.45,edge:.4,sloper:.15}),extras:6},{id:"2-2",pump:1.3,loc:"crag",name:"Long Shadow",grade:"5.9",color:"ochre",seed:2203,x:4.4,top:10.2,stepMin:.4,stepMax:.6,lateral:.45,wander:.55,wanderFreq:.4,footGap:1.1,holds:Li({jug:.2,edge:.35,sloper:.3,pinch:.15}),extras:6},{id:"2-3",pump:1.42,loc:"crag",name:"Stillwater",grade:"5.10b",color:"ochre",seed:2309,x:8.6,top:10.6,stepMin:.44,stepMax:.64,lateral:.5,wander:.6,wanderFreq:.5,footGap:1.15,holds:Li({jug:.1,edge:.3,crimp:.3,sloper:.15,pocket:.15}),extras:7}],YM={id:"npc",loc:"gym",name:"",grade:"",color:"moss",seed:9101,x:8.7,top:6.6,stepMin:.34,stepMax:.5,lateral:.3,wander:.2,wanderFreq:.6,footGap:1,holds:Li({jug:.6,edge:.4}),extras:3},zh=i=>jn.find(t=>t.id===i),ff=i=>{let t=jn.findIndex(e=>e.id===i);return jn[(t+1)%jn.length]};var Di={routes:{"1-1":{id:"1-1",holds:[{x:-7.355,y:1.7,z:.035,n:{x:-.0045,y:.0176,z:.9998},type:"jug",size:.185,rot:.131,v:774,start:!0},{x:-6.955,y:1.8,z:.035,n:{x:-.0045,y:.0176,z:.9998},type:"jug",size:.22,rot:.103,v:973,start:!0},{x:-7.582,y:.42,z:.008,n:{x:0,y:-.0187,z:.9998},type:"foot",size:.075,rot:.192,v:672,startFoot:!0},{x:-7.172,y:.36,z:.01,n:{x:-.0093,y:-.0311,z:.9995},type:"foot",size:.089,rot:.027,v:19,startFoot:!0},{x:-6.763,y:1.046,z:.034,n:{x:.0055,y:-.0341,z:.9994},type:"foot",size:.075,rot:-.863,v:60},{x:-7.261,y:2.265,z:.026,n:{x:-.0045,y:.0176,z:.9998},type:"jug",size:.184,rot:-.221,v:321},{x:-7.397,y:1.117,z:.031,n:{x:-.0093,y:-.0311,z:.9995},type:"foot",size:.085,rot:.416,v:376},{x:-6.842,y:2.729,z:.021,n:{x:-3e-4,y:.0081,z:1},type:"jug",size:.183,rot:.059,v:381},{x:-7.331,y:3.1,z:.042,n:{x:.0027,y:-.0796,z:.9968},type:"jug",size:.186,rot:.13,v:697},{x:-6.729,y:3.585,z:.041,n:{x:.0762,y:.0237,z:.9968},type:"jug",size:.184,rot:-.196,v:961},{x:-6.707,y:2.498,z:.024,n:{x:-.0045,y:.0176,z:.9998},type:"foot",size:.068,rot:-.016,v:268},{x:-7.079,y:4.076,z:.056,n:{x:.0762,y:.0237,z:.9968},type:"jug",size:.215,rot:.117,v:583},{x:-6.804,y:4.455,z:.026,n:{x:.0762,y:.0237,z:.9968},type:"jug",size:.183,rot:.108,v:620},{x:-7.241,y:4.935,z:.179,n:{x:.0716,y:-.3446,z:.936},type:"jug",size:.198,rot:-.015,v:262},{x:-7.575,y:3.8,z:.099,n:{x:.0027,y:-.0796,z:.9968},type:"foot",size:.072,rot:.754,v:177},{x:-6.975,y:5.408,z:.333,n:{x:.0716,y:-.3446,z:.936},type:"jug",size:.201,rot:.16,v:52},{x:-7.655,y:4.466,z:.091,n:{x:.0762,y:.0237,z:.9968},type:"foot",size:.079,rot:-.185,v:425},{x:-7.188,y:5.9,z:.452,n:{x:-.038,y:-.1732,z:.9842},type:"top",size:.259,rot:-.102,v:630,finish:!0},{x:-6.744,y:3.927,z:.034,n:{x:.0762,y:.0237,z:.9968},type:"jug",size:.196,rot:-.237,v:362,extra:!0},{x:-6.339,y:3.79,z:.02,n:{x:0,y:0,z:1},type:"jug",size:.215,rot:-.093,v:288,extra:!0},{x:-7.164,y:2.662,z:.021,n:{x:-3e-4,y:.0081,z:1},type:"foot",size:.072,rot:1.318,v:923,extra:!0},{x:-6.804,y:3.164,z:.046,n:{x:.0027,y:-.0796,z:.9968},type:"jug",size:.173,rot:.044,v:855,extra:!0}],beta:[["RF",4],["LH",5],["LF",6],["RH",7],["RF",1],["LH",8],["LF",0],["RH",9],["LF",5],["RF",10],["LH",11],["LF",8],["RH",12],["RF",9],["LH",13],["LF",14],["RH",15],["RF",12],["LF",16],["LH",17],["RH",17]],start:{LH:0,RH:1,LF:2,RF:3},top:17,seed:1101},"1-2":{id:"1-2",holds:[{x:-3.053,y:1.7,z:.069,n:{x:.0087,y:-.1276,z:.9918},type:"jug",size:.175,rot:-.134,v:728,start:!0},{x:-2.653,y:1.8,z:.078,n:{x:.0087,y:-.1276,z:.9918},type:"jug",size:.191,rot:.185,v:285,start:!0},{x:-3.183,y:.42,z:.009,n:{x:0,y:-.0216,z:.9998},type:"foot",size:.083,rot:-1.481,v:284,startFoot:!0},{x:-2.773,y:.36,z:.008,n:{x:0,y:-.0216,z:.9998},type:"foot",size:.065,rot:.14,v:782,startFoot:!0},{x:-2.299,y:1.052,z:.008,n:{x:9e-4,y:-.0075,z:1},type:"foot",size:.077,rot:-1.476,v:634},{x:-3.054,y:2.346,z:.135,n:{x:-.0991,y:-.0144,z:.995},type:"jug",size:.178,rot:.036,v:307},{x:-3.181,y:1.063,z:.018,n:{x:.0128,y:-.0028,z:.9999},type:"foot",size:.07,rot:.705,v:155},{x:-2.706,y:2.88,z:.177,n:{x:-.0991,y:-.0144,z:.995},type:"jug",size:.186,rot:.109,v:715},{x:-3.141,y:3.423,z:.149,n:{x:-.0969,y:-.0314,z:.9948},type:"jug",size:.202,rot:.242,v:286},{x:-2.805,y:3.812,z:.173,n:{x:-.0555,y:.0497,z:.9972},type:"jug",size:.2,rot:.212,v:619},{x:-2.65,y:2.417,z:.158,n:{x:.0087,y:-.1276,z:.9918},type:"foot",size:.082,rot:-.123,v:897},{x:-2.84,y:4.347,z:.144,n:{x:-.0555,y:.0497,z:.9972},type:"jug",size:.21,rot:.008,v:604},{x:-3.213,y:3.009,z:.128,n:{x:-.0969,y:-.0314,z:.9948},type:"foot",size:.089,rot:-.846,v:795},{x:-3.19,y:4.877,z:.147,n:{x:-.0551,y:-.1268,z:.9904},type:"jug",size:.198,rot:-.031,v:200},{x:-3.643,y:3.707,z:.109,n:{x:-.0969,y:-.0314,z:.9948},type:"foot",size:.084,rot:-1.437,v:735},{x:-3.2,y:5.404,z:.232,n:{x:.0344,y:-.3202,z:.9467},type:"jug",size:.171,rot:.149,v:982},{x:-3.467,y:4.399,z:.106,n:{x:-.0555,y:.0497,z:.9972},type:"foot",size:.085,rot:-.009,v:709},{x:-3.518,y:5.801,z:.378,n:{x:.0344,y:-.3202,z:.9467},type:"jug",size:.199,rot:.069,v:876},{x:-3.308,y:6.317,z:.469,n:{x:.0373,y:-.1504,z:.9879},type:"jug",size:.173,rot:-.2,v:957},{x:-3.619,y:6.828,z:.558,n:{x:.0373,y:-.1504,z:.9879},type:"jug",size:.219,rot:-.142,v:322},{x:-3.667,y:5.547,z:.298,n:{x:.0344,y:-.3202,z:.9467},type:"foot",size:.09,rot:-.815,v:301},{x:-3.48,y:7.309,z:.61,n:{x:.0718,y:-.1007,z:.9923},type:"jug",size:.195,rot:.138,v:870},{x:-3.95,y:6.018,z:.447,n:{x:.0373,y:-.1504,z:.9879},type:"foot",size:.073,rot:-.215,v:312},{x:-3.762,y:7.846,z:.711,n:{x:.0549,y:-.2497,z:.9668},type:"edge",size:.158,rot:.398,v:854},{x:-3.879,y:6.679,z:.545,n:{x:.0373,y:-.1504,z:.9879},type:"foot",size:.082,rot:-1.367,v:498},{x:-3.541,y:8.1,z:.764,n:{x:.0549,y:-.2497,z:.9668},type:"top",size:.247,rot:.115,v:576,finish:!0},{x:-2.425,y:1.46,z:.032,n:{x:.0153,y:-.1292,z:.9915},type:"foot",size:.076,rot:-.944,v:720,extra:!0},{x:-3.127,y:6.765,z:.529,n:{x:.0718,y:-.1007,z:.9923},type:"foot",size:.088,rot:.862,v:14,extra:!0},{x:-3.92,y:7.473,z:.658,n:{x:.0718,y:-.1007,z:.9923},type:"jug",size:.188,rot:-.24,v:859,extra:!0},{x:-3.866,y:7.119,z:.612,n:{x:.0373,y:-.1504,z:.9879},type:"foot",size:.083,rot:.987,v:237,extra:!0},{x:-2.226,y:2.295,z:.138,n:{x:.0153,y:-.1292,z:.9915},type:"foot",size:.072,rot:-.386,v:666,extra:!0}],beta:[["RF",4],["LH",5],["LF",6],["RH",7],["RF",1],["LF",0],["LH",8],["LF",5],["LH",9],["RF",10],["RH",11],["LF",12],["RF",7],["LH",13],["RF",9],["LF",14],["RH",15],["LF",16],["LH",17],["RF",13],["RH",18],["LF",13],["LH",19],["LF",20],["RF",15],["RH",21],["RF",18],["LF",22],["LH",23],["LF",24],["RH",25],["LH",25]],start:{LH:0,RH:1,LF:2,RF:3},top:25,seed:1207},"1-3":{id:"1-3",holds:[{x:.151,y:1.7,z:.024,n:{x:-.1273,y:.0015,z:.9919},type:"jug",size:.187,rot:.241,v:761,start:!0},{x:.551,y:1.8,z:.06,n:{x:-.0413,y:-.1284,z:.9909},type:"jug",size:.18,rot:.146,v:529,start:!0},{x:.223,y:.42,z:.003,n:{x:0,y:-.0063,z:1},type:"foot",size:.089,rot:.446,v:387,startFoot:!0},{x:.633,y:.36,z:.002,n:{x:0,y:-.0063,z:1},type:"foot",size:.071,rot:-1.169,v:606,startFoot:!0},{x:.916,y:1.046,z:.013,n:{x:-.0386,y:-.057,z:.9976},type:"foot",size:.082,rot:-1.362,v:388},{x:.253,y:2.384,z:.036,n:{x:-.1273,y:.0015,z:.9919},type:"jug",size:.194,rot:.141,v:360},{x:.25,y:1.101,z:.007,n:{x:0,y:-.0063,z:1},type:"foot",size:.072,rot:-.884,v:30},{x:.752,y:2.98,z:.099,n:{x:-.1273,y:.0015,z:.9919},type:"jug",size:.194,rot:.066,v:103},{x:1.01,y:1.73,z:.07,n:{x:-.0413,y:-.1284,z:.9909},type:"foot",size:.079,rot:.071,v:856},{x:.423,y:3.551,z:.124,n:{x:-.1361,y:-.162,z:.9774},type:"jug",size:.199,rot:.115,v:443},{x:.783,y:2.415,z:.104,n:{x:-.1273,y:.0015,z:.9919},type:"foot",size:.074,rot:1.378,v:418},{x:.818,y:4.137,z:.195,n:{x:.0333,y:.1253,z:.9916},type:"pinch",size:.152,rot:-.076,v:130},{x:.117,y:3.064,z:.021,n:{x:.1043,y:-.0127,z:.9945},type:"foot",size:.077,rot:-1.228,v:25},{x:.717,y:4.717,z:.153,n:{x:.0333,y:-.1094,z:.9934},type:"sloper",size:.212,rot:.021,v:315},{x:1.029,y:3.666,z:.228,n:{x:-.1361,y:-.162,z:.9774},type:"foot",size:.086,rot:-1.252,v:454},{x:.945,y:5.265,z:.205,n:{x:.0333,y:-.1094,z:.9934},type:"pinch",size:.123,rot:-.011,v:947},{x:.476,y:4.247,z:.192,n:{x:.0333,y:.1253,z:.9916},type:"foot",size:.081,rot:.002,v:628},{x:.948,y:5.7,z:.228,n:{x:-.0088,y:-.034,z:.9994},type:"edge",size:.173,rot:.555,v:289},{x:1.231,y:4.331,z:.156,n:{x:.0333,y:.1253,z:.9916},type:"foot",size:.065,rot:-.6,v:506},{x:1.276,y:6.163,z:.281,n:{x:.0041,y:-.2141,z:.9768},type:"pinch",size:.137,rot:-.418,v:546},{x:1.461,y:5.003,z:.159,n:{x:.0333,y:-.1094,z:.9934},type:"foot",size:.072,rot:1.13,v:414},{x:1.046,y:6.732,z:.407,n:{x:.0041,y:-.2141,z:.9768},type:"jug",size:.179,rot:-.069,v:336},{x:1.802,y:5.681,z:.222,n:{x:.0333,y:-.1094,z:.9934},type:"foot",size:.087,rot:.887,v:414},{x:1.478,y:7.325,z:.53,n:{x:.0077,y:-.2091,z:.9779},type:"edge",size:.15,rot:.668,v:351},{x:1.597,y:6.232,z:.295,n:{x:.0041,y:-.2141,z:.9768},type:"foot",size:.065,rot:-1.342,v:205},{x:1.014,y:7.726,z:.612,n:{x:.0069,y:-.1463,z:.9892},type:"pinch",size:.159,rot:-.684,v:686},{x:1.242,y:8.3,z:.695,n:{x:.0069,y:-.1463,z:.9892},type:"top",size:.245,rot:-.084,v:7,finish:!0},{x:.446,y:5.953,z:.238,n:{x:.0041,y:-.2141,z:.9768},type:"jug",size:.173,rot:-.113,v:135,extra:!0},{x:-.419,y:1.51,z:.01,n:{x:9e-4,y:-.0075,z:1},type:"sloper",size:.211,rot:-.671,v:110,extra:!0},{x:1.123,y:4.994,z:.169,n:{x:.0333,y:-.1094,z:.9934},type:"foot",size:.086,rot:-.965,v:516,extra:!0},{x:-.033,y:3.618,z:.072,n:{x:-.1361,y:-.162,z:.9774},type:"foot",size:.068,rot:1.299,v:318,extra:!0},{x:1.021,y:6.4,z:.334,n:{x:.0041,y:-.2141,z:.9768},type:"foot",size:.071,rot:.124,v:868,extra:!0}],beta:[["RF",4],["LH",5],["LF",6],["RH",7],["RF",8],["LF",1],["LH",9],["RF",10],["LF",5],["RH",11],["LF",12],["RF",7],["LH",13],["RF",14],["LF",9],["RH",15],["LF",16],["LH",17],["RF",18],["RH",19],["LF",13],["RF",20],["LH",21],["LF",17],["RF",22],["RH",23],["RF",24],["LH",25],["LF",21],["RF",21],["RH",26],["LH",26]],start:{LH:0,RH:1,LF:2,RF:3},top:26,seed:1420},"1-4":{id:"1-4",holds:[{x:4.484,y:1.7,z:.144,n:{x:-.0079,y:-.1211,z:.9926},type:"jug",size:.175,rot:-.242,v:560,start:!0},{x:4.884,y:1.8,z:.144,n:{x:.1429,y:-.0991,z:.9848},type:"jug",size:.216,rot:-.134,v:218,start:!0},{x:4.159,y:.42,z:.034,n:{x:0,y:-.0818,z:.9966},type:"foot",size:.084,rot:.567,v:185,startFoot:!0},{x:4.569,y:.36,z:.03,n:{x:0,y:-.0818,z:.9966},type:"foot",size:.069,rot:1.365,v:408,startFoot:!0},{x:5.165,y:1.035,z:.085,n:{x:0,y:-.0818,z:.9966},type:"foot",size:.067,rot:-.839,v:856},{x:4.667,y:2.31,z:.213,n:{x:-.0021,y:-.1113,z:.9938},type:"jug",size:.189,rot:.216,v:124},{x:4.345,y:1.115,z:.092,n:{x:0,y:-.0818,z:.9966},type:"foot",size:.067,rot:-.805,v:652},{x:5.227,y:2.915,z:.206,n:{x:.1429,y:-.0991,z:.9848},type:"crimp",size:.106,rot:-.219,v:623},{x:5.252,y:1.7,z:.102,n:{x:.0462,y:.0124,z:.9989},type:"foot",size:.086,rot:-.781,v:921},{x:5.087,y:3.491,z:.228,n:{x:.1369,y:.0187,z:.9904},type:"edge",size:.172,rot:.248,v:245},{x:5.172,y:2.383,z:.161,n:{x:.1429,y:-.0991,z:.9848},type:"foot",size:.079,rot:1.458,v:976},{x:5.488,y:4.092,z:.162,n:{x:.106,y:-.0193,z:.9942},type:"sloper",size:.239,rot:.558,v:799},{x:4.935,y:3.003,z:.257,n:{x:.1429,y:-.0991,z:.9848},type:"foot",size:.069,rot:.587,v:836},{x:5.571,y:3.005,z:.165,n:{x:.1429,y:-.0991,z:.9848},type:"foot",size:.075,rot:-.17,v:275},{x:5.152,y:4.695,z:.219,n:{x:.1053,y:-.1139,z:.9879},type:"sloper",size:.211,rot:-.602,v:551},{x:5.688,y:3.61,z:.143,n:{x:.1369,y:.0187,z:.9904},type:"foot",size:.088,rot:-.642,v:230},{x:5.461,y:5.318,z:.258,n:{x:.1053,y:-.1139,z:.9879},type:"sloper",size:.245,rot:-.666,v:191},{x:4.86,y:5.948,z:.247,n:{x:-.0231,y:-.0037,z:.9997},type:"crimp",size:.11,rot:-.106,v:953},{x:5.147,y:6.576,z:.385,n:{x:.0155,y:-.2507,z:.9679},type:"crimp",size:.122,rot:-.507,v:321},{x:4.876,y:5.381,z:.245,n:{x:-.0231,y:-.0037,z:.9997},type:"foot",size:.069,rot:-.036,v:513},{x:4.717,y:7.174,z:.547,n:{x:.0155,y:-.2507,z:.9679},type:"jug",size:.194,rot:-.002,v:617},{x:5.391,y:6.004,z:.259,n:{x:-.0231,y:-.0037,z:.9997},type:"foot",size:.083,rot:-.427,v:601},{x:4.779,y:7.792,z:.689,n:{x:-.0015,y:-.1793,z:.9838},type:"crimp",size:.125,rot:-.224,v:331},{x:4.758,y:6.641,z:.408,n:{x:.0155,y:-.2507,z:.9679},type:"foot",size:.077,rot:-.774,v:937},{x:4.509,y:8.4,z:.8,n:{x:-.0015,y:-.1793,z:.9838},type:"top",size:.265,rot:.18,v:719,finish:!0},{x:5.969,y:5.194,z:.189,n:{x:.1053,y:-.1139,z:.9879},type:"foot",size:.076,rot:-.511,v:249,extra:!0},{x:6.05,y:4.374,z:.108,n:{x:.106,y:-.0193,z:.9942},type:"jug",size:.209,rot:.037,v:720,extra:!0},{x:4.112,y:2.412,z:.224,n:{x:-.0021,y:-.1113,z:.9938},type:"foot",size:.085,rot:-.304,v:578,extra:!0},{x:3.669,y:.758,z:.062,n:{x:0,y:-.0818,z:.9966},type:"foot",size:.087,rot:-.904,v:610,extra:!0},{x:5.037,y:.545,z:.045,n:{x:0,y:-.0818,z:.9966},type:"foot",size:.07,rot:-1.242,v:569,extra:!0},{x:4.517,y:6.014,z:.25,n:{x:.0155,y:-.2507,z:.9679},type:"edge",size:.147,rot:.668,v:543,extra:!0}],beta:[["RF",4],["LH",5],["LF",6],["RH",7],["RF",8],["LF",1],["LH",9],["RF",10],["LF",5],["RH",11],["LF",12],["RF",13],["LH",14],["LF",9],["RF",15],["RH",16],["LF",11],["RF",11],["LH",17],["LF",14],["RF",14],["RH",18],["LF",19],["RF",16],["LH",20],["RF",21],["LF",17],["RH",22],["LF",23],["RF",18],["LH",24],["RF",20],["RH",24]],start:{LH:0,RH:1,LF:2,RF:3},top:24,seed:1423},"2-1":{id:"2-1",holds:[{x:.468,y:1.7,z:-.258,n:{x:.5566,y:-.1075,z:.8238},type:"jug",size:.201,rot:-.163,v:837,start:!0},{x:.868,y:1.8,z:-.419,n:{x:.1931,y:-.2023,z:.9601},type:"jug",size:.207,rot:-.239,v:664,start:!0},{x:.579,y:.42,z:-.353,n:{x:-.602,y:.1332,z:.7873},type:"foot",size:.083,rot:.319,v:881,startFoot:!0},{x:.989,y:.36,z:-.075,n:{x:-.5381,y:-.4492,z:.7132},type:"foot",size:.085,rot:.013,v:920,startFoot:!0},{x:1.394,y:1.05,z:-.177,n:{x:-.337,y:.2089,z:.918},type:"foot",size:.073,rot:-.545,v:345},{x:.416,y:2.298,z:-.439,n:{x:-.0274,y:.4725,z:.8809},type:"jug",size:.18,rot:-.027,v:17},{x:.544,y:1.114,z:-.621,n:{x:.1247,y:-.0908,z:.988},type:"foot",size:.074,rot:-.199,v:961},{x:.673,y:2.854,z:-.383,n:{x:.2567,y:-.5592,z:.7883},type:"sloper",size:.213,rot:.669,v:332},{x:.151,y:3.374,z:-.101,n:{x:.5223,y:-.2017,z:.8285},type:"jug",size:.189,rot:-.13,v:316},{x:.726,y:3.776,z:-.204,n:{x:-.1033,y:-.4426,z:.8907},type:"jug",size:.19,rot:.091,v:590},{x:.978,y:2.491,z:-.472,n:{x:.127,y:-.0991,z:.9869},type:"foot",size:.068,rot:-.665,v:263},{x:.108,y:4.197,z:-.045,n:{x:.2092,y:.5315,z:.8208},type:"sloper",size:.238,rot:.473,v:716},{x:.508,y:4.562,z:-.332,n:{x:-.0067,y:.6577,z:.7532},type:"edge",size:.166,rot:.127,v:827},{x:.813,y:3.538,z:-.273,n:{x:.2036,y:-.0145,z:.9789},type:"foot",size:.081,rot:-.338,v:38},{x:-.002,y:5.092,z:-.508,n:{x:.6472,y:-.0241,z:.762},type:"edge",size:.168,rot:.276,v:439},{x:.352,y:4.053,z:-.14,n:{x:.4749,y:.2118,z:.8541},type:"foot",size:.085,rot:-1.335,v:481},{x:.145,y:5.642,z:-.466,n:{x:.1435,y:-.2351,z:.9613},type:"sloper",size:.226,rot:-.289,v:394},{x:.05,y:6.02,z:-.344,n:{x:-.309,y:-.4722,z:.8255},type:"jug",size:.181,rot:.227,v:203},{x:.073,y:6.579,z:-.386,n:{x:-.2005,y:-.0336,z:.9791},type:"jug",size:.208,rot:-.18,v:588},{x:-.055,y:7.084,z:-.341,n:{x:-.4389,y:-.4491,z:.7783},type:"sloper",size:.248,rot:.1,v:35},{x:.176,y:7.58,z:-.349,n:{x:.3615,y:.2459,z:.8993},type:"jug",size:.179,rot:-.208,v:586},{x:-.379,y:6.59,z:-.622,n:{x:-.6511,y:.1501,z:.744},type:"foot",size:.083,rot:.86,v:521},{x:-.139,y:8.14,z:-.54,n:{x:-.5221,y:.2328,z:.8205},type:"jug",size:.19,rot:-.04,v:56},{x:.099,y:8.513,z:-.382,n:{x:-.671,y:.3184,z:.6696},type:"edge",size:.156,rot:-.101,v:618},{x:-.44,y:7.258,z:-.564,n:{x:-.3398,y:.3237,z:.883},type:"foot",size:.083,rot:-.478,v:980},{x:.06,y:9.042,z:-.758,n:{x:-.6251,y:.3297,z:.7075},type:"edge",size:.152,rot:.462,v:423},{x:-.267,y:7.923,z:-.567,n:{x:-.4762,y:.4489,z:.7561},type:"foot",size:.086,rot:.825,v:204},{x:.268,y:9.6,z:-.847,n:{x:-.562,y:.2431,z:.7906},type:"top",size:.246,rot:-.214,v:120,finish:!0},{x:-.439,y:6.917,z:-.57,n:{x:-.54,y:-.1735,z:.8236},type:"jug",size:.185,rot:.181,v:12,extra:!0},{x:-.09,y:2.628,z:-.226,n:{x:.579,y:-.3849,z:.7187},type:"foot",size:.082,rot:-1.008,v:833,extra:!0},{x:.728,y:7.106,z:-.514,n:{x:.2081,y:.3593,z:.9097},type:"foot",size:.075,rot:-.914,v:551,extra:!0},{x:.863,y:.695,z:-.254,n:{x:-.5834,y:.4049,z:.7041},type:"foot",size:.083,rot:.607,v:86,extra:!0},{x:.193,y:2.804,z:-.37,n:{x:.2539,y:-.528,z:.8104},type:"jug",size:.194,rot:.039,v:892,extra:!0},{x:1,y:3.004,z:-.424,n:{x:.3201,y:.1746,z:.9311},type:"jug",size:.199,rot:-.238,v:466,extra:!0}],beta:[["RF",4],["LH",5],["LF",6],["RH",7],["RF",1],["LF",0],["LH",8],["LF",5],["RH",9],["RF",10],["LH",11],["LF",7],["RF",7],["RH",12],["LF",8],["RF",13],["LH",14],["LF",15],["RF",15],["RH",16],["LH",17],["LF",14],["RF",14],["RH",18],["LH",19],["LF",17],["RF",17],["RH",20],["LF",21],["RF",18],["LH",22],["RH",23],["RF",20],["LF",24],["LH",25],["LF",26],["RH",27],["RF",23],["LH",27]],start:{LH:0,RH:1,LF:2,RF:3},top:27,seed:2212},"2-2":{id:"2-2",holds:[{x:3.665,y:1.7,z:.163,n:{x:-.5113,y:-.1142,z:.8518},type:"jug",size:.216,rot:.038,v:191,start:!0},{x:4.065,y:1.8,z:.196,n:{x:.1175,y:-.4711,z:.8742},type:"jug",size:.179,rot:.175,v:685,start:!0},{x:3.665,y:.42,z:.151,n:{x:.1439,y:.2966,z:.9441},type:"foot",size:.067,rot:.298,v:477,startFoot:!0},{x:4.075,y:.36,z:.087,n:{x:.0679,y:-.1302,z:.9892},type:"foot",size:.086,rot:.706,v:704,startFoot:!0},{x:3.988,y:1.039,z:.302,n:{x:.1244,y:-.1047,z:.9867},type:"foot",size:.074,rot:.273,v:799},{x:3.793,y:2.283,z:.217,n:{x:-.2727,y:.3458,z:.8978},type:"jug",size:.194,rot:.065,v:605},{x:3.388,y:1.105,z:.11,n:{x:-.3865,y:-.2417,z:.89},type:"foot",size:.068,rot:-.192,v:754},{x:3.663,y:2.703,z:-.066,n:{x:.4676,y:.4965,z:.7313},type:"pinch",size:.147,rot:.687,v:257},{x:4.03,y:1.347,z:.248,n:{x:.1197,y:.2292,z:.966},type:"foot",size:.069,rot:1.219,v:166},{x:3.525,y:1.35,z:.143,n:{x:-.5108,y:.0133,z:.8596},type:"foot",size:.082,rot:.921,v:697},{x:4.16,y:3.177,z:-.175,n:{x:-.572,y:-.2578,z:.7787},type:"edge",size:.142,rot:-.698,v:594},{x:3.976,y:3.624,z:-.244,n:{x:-.3962,y:.1567,z:.9047},type:"pinch",size:.132,rot:-.583,v:935},{x:4.154,y:2.476,z:.034,n:{x:-.1035,y:.838,z:.5358},type:"foot",size:.08,rot:.988,v:531},{x:4.399,y:4.205,z:-.35,n:{x:-.2269,y:.2584,z:.939},type:"sloper",size:.214,rot:-.645,v:710},{x:4.47,y:3.151,z:-.021,n:{x:-.3499,y:.3117,z:.8834},type:"foot",size:.078,rot:.081,v:338},{x:4.326,y:4.605,z:-.454,n:{x:-.5291,y:.2379,z:.8146},type:"sloper",size:.248,rot:-.438,v:877},{x:4.59,y:5.12,z:-.437,n:{x:-.3433,y:.1584,z:.9258},type:"pinch",size:.156,rot:.133,v:4},{x:4.506,y:3.837,z:-.239,n:{x:.1895,y:.2919,z:.9375},type:"foot",size:.081,rot:-.637,v:957},{x:4.18,y:5.574,z:-.738,n:{x:-.0193,y:-.1081,z:.994},type:"jug",size:.207,rot:.156,v:516},{x:3.837,y:4.306,z:-.36,n:{x:.4591,y:.5069,z:.7295},type:"foot",size:.076,rot:-1.414,v:264},{x:4.74,y:6.172,z:-.559,n:{x:-.1473,y:-.1574,z:.9765},type:"edge",size:.163,rot:-.599,v:407},{x:4.373,y:6.698,z:-.363,n:{x:-.2176,y:-.3932,z:.8934},type:"sloper",size:.215,rot:.228,v:358},{x:4.031,y:5.287,z:-.721,n:{x:.0689,y:-.3463,z:.9356},type:"foot",size:.087,rot:-.604,v:740},{x:4.548,y:7.107,z:-.301,n:{x:.3146,y:.0619,z:.9472},type:"sloper",size:.21,rot:.449,v:796},{x:4.049,y:6.228,z:-.52,n:{x:.2693,y:-.4068,z:.8729},type:"foot",size:.087,rot:.639,v:269},{x:4.5,y:7.689,z:-.447,n:{x:-.0563,y:.696,z:.7158},type:"pinch",size:.13,rot:.581,v:208},{x:4.805,y:6.652,z:-.474,n:{x:.4933,y:-.0368,z:.8691},type:"foot",size:.09,rot:.16,v:674},{x:4.118,y:6.653,z:-.402,n:{x:-.0362,y:-.5795,z:.8142},type:"foot",size:.083,rot:.576,v:607},{x:4.95,y:8.264,z:-.738,n:{x:-.4158,y:-.1342,z:.8995},type:"sloper",size:.214,rot:.494,v:788},{x:4.15,y:7.228,z:-.25,n:{x:-.2452,y:-.0662,z:.9672},type:"foot",size:.087,rot:-.486,v:175},{x:4.866,y:8.862,z:-.632,n:{x:.2525,y:-.0233,z:.9673},type:"sloper",size:.256,rot:-.245,v:423},{x:5.078,y:9.368,z:-.764,n:{x:-.1192,y:-.259,z:.9585},type:"pinch",size:.13,rot:-.573,v:660},{x:4.547,y:8.386,z:-.835,n:{x:-.4355,y:-.0625,z:.898},type:"foot",size:.083,rot:-1.113,v:847},{x:4.755,y:9.869,z:-.679,n:{x:-.4013,y:-.3721,z:.837},type:"pinch",size:.136,rot:-.508,v:833},{x:4.889,y:10.2,z:-.691,n:{x:-.2635,y:-.0509,z:.9633},type:"top",size:.27,rot:-.117,v:191,finish:!0},{x:4.767,y:3.311,z:-.096,n:{x:.3694,y:.4453,z:.8156},type:"pinch",size:.141,rot:-.372,v:647,extra:!0},{x:4.832,y:7.44,z:-.441,n:{x:.2048,y:.3546,z:.9123},type:"edge",size:.177,rot:-.569,v:295,extra:!0},{x:3.845,y:4.673,z:-.592,n:{x:.2323,y:.6845,z:.6911},type:"foot",size:.086,rot:-.949,v:844,extra:!0},{x:4.493,y:2.388,z:-.017,n:{x:.401,y:-3e-4,z:.9161},type:"edge",size:.143,rot:.13,v:843,extra:!0},{x:3.665,y:4.001,z:-.282,n:{x:-.0067,y:-.4451,z:.8955},type:"pinch",size:.158,rot:-.143,v:363,extra:!0},{x:5.506,y:6.627,z:-.555,n:{x:.1266,y:-.0252,z:.9916},type:"foot",size:.082,rot:.851,v:252,extra:!0}],beta:[["RF",4],["LH",5],["LF",6],["LH",7],["RF",8],["LF",9],["RH",10],["RF",1],["LF",0],["LH",11],["LF",7],["RF",12],["RH",13],["RF",14],["LH",15],["LF",11],["RH",16],["RF",17],["LH",18],["LF",19],["RF",15],["RH",20],["LF",15],["LH",21],["LF",22],["RF",16],["RH",23],["RF",20],["LF",18],["LF",24],["LH",25],["RF",26],["LF",27],["RH",28],["RF",23],["LF",29],["LH",30],["RF",25],["LF",25],["RH",31],["LF",32],["LH",33],["RF",30],["RH",34],["LH",34]],start:{LH:0,RH:1,LF:2,RF:3},top:34,seed:2304},"2-3":{id:"2-3",holds:[{x:8.78,y:1.7,z:.109,n:{x:.3376,y:.1483,z:.9295},type:"jug",size:.211,rot:-.112,v:269,start:!0},{x:9.18,y:1.8,z:.172,n:{x:.1239,y:-.1541,z:.9803},type:"jug",size:.206,rot:.078,v:528,start:!0},{x:8.4,y:.42,z:-.34,n:{x:-.165,y:.3764,z:.9116},type:"foot",size:.074,rot:-.014,v:327,startFoot:!0},{x:8.81,y:.36,z:-.151,n:{x:-.4489,y:.5239,z:.7239},type:"foot",size:.078,rot:-.263,v:382,startFoot:!0},{x:9.42,y:1.015,z:-.026,n:{x:-.7443,y:-.0666,z:.6646},type:"foot",size:.086,rot:.108,v:708},{x:8.773,y:2.254,z:.014,n:{x:-.576,y:.468,z:.6703},type:"jug",size:.196,rot:.037,v:993},{x:8.356,y:1.116,z:-.098,n:{x:.2387,y:-.6169,z:.75},type:"foot",size:.081,rot:1.176,v:364},{x:9.287,y:2.717,z:-.028,n:{x:.4353,y:-.0174,z:.9001},type:"jug",size:.188,rot:.086,v:128},{x:9.096,y:3.344,z:.125,n:{x:-.2445,y:-.3934,z:.8863},type:"crimp",size:.116,rot:-.234,v:237},{x:9.174,y:3.802,z:.262,n:{x:-.2252,y:.1078,z:.9683},type:"edge",size:.17,rot:-.222,v:882},{x:9.003,y:4.306,z:.162,n:{x:-.1817,y:-.143,z:.9729},type:"sloper",size:.255,rot:-.555,v:744},{x:8.74,y:2.915,z:-.038,n:{x:-.2236,y:.4175,z:.8807},type:"foot",size:.068,rot:.916,v:509},{x:9.46,y:3.341,z:.18,n:{x:.0758,y:-.7515,z:.6554},type:"foot",size:.066,rot:.945,v:711},{x:8.954,y:4.81,z:-.189,n:{x:-.2183,y:.0949,z:.9712},type:"edge",size:.173,rot:-.673,v:387},{x:8.579,y:3.604,z:.003,n:{x:-.2735,y:.0386,z:.9611},type:"foot",size:.075,rot:-.085,v:705},{x:8.924,y:5.366,z:-.554,n:{x:-.2173,y:.7127,z:.667},type:"edge",size:.146,rot:-.366,v:559},{x:8.501,y:4.278,z:-.005,n:{x:-.1085,y:.5669,z:.8166},type:"foot",size:.069,rot:1.018,v:325},{x:9.005,y:5.917,z:-.724,n:{x:-.5399,y:.2783,z:.7943},type:"edge",size:.146,rot:-.417,v:566},{x:8.443,y:6.508,z:-.842,n:{x:.5996,y:.1713,z:.7817},type:"pocket",size:.136,rot:.367,v:477},{x:8.325,y:5.433,z:-.686,n:{x:.4902,y:.4288,z:.7589},type:"foot",size:.074,rot:.629,v:831},{x:8.623,y:7.137,z:-1.015,n:{x:-.251,y:-.2927,z:.9227},type:"crimp",size:.128,rot:.456,v:25},{x:8.208,y:6.047,z:-.761,n:{x:.4574,y:-.134,z:.8791},type:"foot",size:.066,rot:.429,v:731},{x:8.159,y:7.756,z:-.861,n:{x:.2197,y:-.0667,z:.9733},type:"crimp",size:.109,rot:.119,v:402},{x:7.996,y:6.683,z:-.612,n:{x:.422,y:.2838,z:.861},type:"foot",size:.09,rot:-1.139,v:351},{x:8.272,y:8.377,z:-.771,n:{x:.1663,y:-.5213,z:.837},type:"crimp",size:.11,rot:.581,v:774},{x:7.788,y:7.281,z:-.65,n:{x:.2557,y:-.1618,z:.9531},type:"foot",size:.083,rot:.945,v:825},{x:8.185,y:8.972,z:-.908,n:{x:-.2566,y:-.1941,z:.9468},type:"sloper",size:.234,rot:.478,v:761},{x:8.56,y:7.837,z:-.947,n:{x:-.1441,y:-.3557,z:.9234},type:"foot",size:.077,rot:-.571,v:873},{x:7.668,y:7.914,z:-.822,n:{x:-.2499,y:-.2126,z:.9447},type:"foot",size:.081,rot:-.556,v:536},{x:8.157,y:9.59,z:-.981,n:{x:-.077,y:-.109,z:.9911},type:"pocket",size:.128,rot:-.41,v:200},{x:7.528,y:8.483,z:-.885,n:{x:-.2983,y:.1592,z:.9411},type:"foot",size:.081,rot:-.917,v:363},{x:7.874,y:10.17,z:-.8,n:{x:.6003,y:.0685,z:.7969},type:"pocket",size:.14,rot:-.515,v:219},{x:7.562,y:9.122,z:-1.046,n:{x:.5807,y:-.1886,z:.792},type:"foot",size:.069,rot:-1.206,v:495},{x:8.048,y:10.6,z:-1.153,n:{x:.6134,y:.3515,z:.7072},type:"top",size:.261,rot:-.119,v:345,finish:!0},{x:9.706,y:5.728,z:-.581,n:{x:.029,y:.2485,z:.9682},type:"edge",size:.167,rot:.04,v:3,extra:!0},{x:8.562,y:8.68,z:-.668,n:{x:-.5644,y:.3941,z:.7254},type:"foot",size:.077,rot:-.361,v:950,extra:!0},{x:8.702,y:8.33,z:-.72,n:{x:.0075,y:-.3289,z:.9443},type:"crimp",size:.103,rot:.05,v:538,extra:!0},{x:9.629,y:4.11,z:-.062,n:{x:.4678,y:.4628,z:.753},type:"crimp",size:.1,rot:.663,v:33,extra:!0},{x:7.987,y:8.205,z:-.832,n:{x:-.0482,y:.1364,z:.9895},type:"foot",size:.069,rot:-.886,v:305,extra:!0},{x:9.606,y:1.805,z:.115,n:{x:.2311,y:.2497,z:.9404},type:"foot",size:.066,rot:-.277,v:538,extra:!0},{x:8.89,y:6.622,z:-.956,n:{x:-.0616,y:.1418,z:.988},type:"foot",size:.072,rot:.292,v:25,extra:!0}],beta:[["RF",4],["LH",5],["LF",6],["RH",7],["RF",1],["LF",0],["LH",8],["RH",9],["LF",5],["RF",7],["LH",10],["LF",11],["RF",12],["RH",13],["LF",14],["RF",9],["LH",15],["LF",16],["RF",10],["RH",17],["LF",13],["RF",13],["LH",18],["LF",19],["RF",15],["RH",20],["RF",17],["LF",21],["LH",22],["RF",18],["LF",23],["RH",24],["RF",20],["LF",25],["LH",26],["RF",27],["LF",28],["RH",29],["RF",24],["LF",30],["LH",31],["RF",26],["LF",32],["RH",33],["LH",33]],start:{LH:0,RH:1,LF:2,RF:3},top:33,seed:2309}},decor:{gym:[{x:-9.73,y:2.69,z:.051,n:{x:.0385,y:.0022,z:.9993},type:"edge",size:.16,rot:.236,v:287,color:"moss"},{x:-10.16,y:3.722,z:.125,n:{x:-.0157,y:-.0192,z:.9997},type:"crimp",size:.118,rot:.324,v:754,color:"moss"},{x:-9.639,y:8.701,z:.801,n:{x:.1117,y:-.0992,z:.9888},type:"crimp",size:.123,rot:.504,v:200,color:"moss"},{x:-9.587,y:1.249,z:.023,n:{x:-.0103,y:-.0064,z:.9999},type:"edge",size:.149,rot:-.527,v:210,color:"moss"},{x:-10.362,y:2.005,z:.043,n:{x:-.0098,y:-.0599,z:.9982},type:"sloper",size:.226,rot:.092,v:491,color:"moss"},{x:-9.165,y:3.384,z:.077,n:{x:.0268,y:-.083,z:.9962},type:"jug",size:.213,rot:-.21,v:660,color:"moss"},{x:-9.276,y:.549,z:.01,n:{x:0,y:-.0187,z:.9998},type:"edge",size:.144,rot:-.016,v:600,color:"moss"},{x:-9.387,y:4.332,z:.149,n:{x:-.0157,y:-.0192,z:.9997},type:"foot",size:.08,rot:1.337,v:223,color:"moss"},{x:-9.163,y:8.693,z:.746,n:{x:.1117,y:-.0992,z:.9888},type:"jug",size:.188,rot:.134,v:187,color:"moss"},{x:-9.15,y:6.09,z:.39,n:{x:-.0691,y:-.1701,z:.983},type:"foot",size:.07,rot:.906,v:863,color:"moss"},{x:-10.385,y:6.865,z:.438,n:{x:.0232,y:-.2346,z:.9718},type:"foot",size:.076,rot:1.085,v:985,color:"moss"},{x:-9.415,y:5.391,z:.25,n:{x:-.0691,y:-.1701,z:.983},type:"sloper",size:.249,rot:-.664,v:334,color:"moss"},{x:-9.532,y:6.655,z:.411,n:{x:-.0787,y:-.0775,z:.9939},type:"edge",size:.157,rot:.224,v:417,color:"moss"},{x:-10.303,y:6.201,z:.315,n:{x:-.0787,y:-.0775,z:.9939},type:"pinch",size:.122,rot:.179,v:998,color:"moss"},{x:-5.54,y:4.959,z:.141,n:{x:0,y:-.3195,z:.9476},type:"edge",size:.165,rot:-.682,v:638,color:"coral"},{x:-5.473,y:6.642,z:.591,n:{x:.0278,y:-.1515,z:.9881},type:"jug",size:.205,rot:.172,v:862,color:"coral"},{x:-4.913,y:4.799,z:.086,n:{x:.0086,y:-.3128,z:.9498},type:"jug",size:.213,rot:-.033,v:762,color:"coral"},{x:-4.702,y:7.636,z:.721,n:{x:.0278,y:-.1515,z:.9881},type:"edge",size:.149,rot:-.657,v:490,color:"coral"},{x:-5.233,y:7.674,z:.669,n:{x:-.1098,y:-.0248,z:.9936},type:"foot",size:.076,rot:-.474,v:173,color:"coral"},{x:-4.815,y:8.459,z:.806,n:{x:.0472,y:-.0838,z:.9954},type:"jug",size:.189,rot:.023,v:508,color:"coral"},{x:-4.977,y:1.268,z:.032,n:{x:.0055,y:-.0341,z:.9994},type:"edge",size:.146,rot:.538,v:123,color:"coral"},{x:-5.65,y:.82,z:.021,n:{x:.0055,y:-.0341,z:.9994},type:"pinch",size:.122,rot:-.596,v:765,color:"coral"},{x:-5.88,y:7.938,z:.658,n:{x:-.1017,y:-.2906,z:.9514},type:"crimp",size:.104,rot:-.073,v:244,color:"coral"},{x:-5.571,y:2.038,z:.028,n:{x:.0059,y:.0142,z:.9999},type:"sloper",size:.237,rot:-.402,v:120,color:"coral"},{x:-5.861,y:7.131,z:.586,n:{x:-.1098,y:-.0248,z:.9936},type:"sloper",size:.227,rot:.072,v:680,color:"coral"},{x:-5.403,y:1.201,z:.032,n:{x:.0055,y:-.0341,z:.9994},type:"sloper",size:.216,rot:.061,v:50,color:"coral"},{x:-4.502,y:6.388,z:.524,n:{x:.0278,y:-.1515,z:.9881},type:"jug",size:.205,rot:.101,v:218,color:"coral"},{x:-4.934,y:2.599,z:.021,n:{x:0,y:.0056,z:1},type:"edge",size:.162,rot:-.466,v:667,color:"coral"},{x:-4.477,y:.446,z:.01,n:{x:0,y:-.0216,z:.9998},type:"foot",size:.07,rot:-1.375,v:384,color:"coral"},{x:-5.413,y:7.063,z:.634,n:{x:-.1098,y:-.0248,z:.9936},type:"jug",size:.216,rot:-.203,v:153,color:"coral"},{x:-1.338,y:7.506,z:.562,n:{x:-.0223,y:-.1227,z:.9922},type:"edge",size:.155,rot:-.068,v:264,color:"moss"},{x:-.541,y:2.954,z:.089,n:{x:.1043,y:-.0127,z:.9945},type:"foot",size:.082,rot:1.389,v:567,color:"moss"},{x:-1.083,y:5.768,z:.291,n:{x:.0647,y:-.0601,z:.9961},type:"pinch",size:.122,rot:.365,v:618,color:"moss"},{x:-1.189,y:2.301,z:.123,n:{x:.0153,y:-.1292,z:.9915},type:"edge",size:.162,rot:.424,v:761,color:"moss"},{x:-1.004,y:7.15,z:.525,n:{x:-.0223,y:-.1227,z:.9922},type:"pinch",size:.129,rot:.402,v:684,color:"moss"},{x:-1.081,y:1.346,z:.009,n:{x:9e-4,y:-.0075,z:1},type:"jug",size:.184,rot:-.067,v:783,color:"moss"},{x:-1.575,y:4.107,z:.207,n:{x:.0078,y:.0395,z:.9992},type:"pinch",size:.153,rot:.263,v:471,color:"moss"},{x:-1.911,y:6.871,z:.471,n:{x:-.0223,y:-.1227,z:.9922},type:"sloper",size:.22,rot:-.421,v:656,color:"moss"},{x:-.551,y:7.78,z:.643,n:{x:-.0177,y:-.2619,z:.9649},type:"crimp",size:.111,rot:.037,v:301,color:"moss"},{x:-1.044,y:6.67,z:.462,n:{x:.0631,y:-.2088,z:.9759},type:"pinch",size:.129,rot:-.144,v:514,color:"moss"},{x:-.704,y:4.403,z:.188,n:{x:.0078,y:.0395,z:.9992},type:"foot",size:.087,rot:-.683,v:991,color:"moss"},{x:-.598,y:2.257,z:.086,n:{x:.1043,y:-.0127,z:.9945},type:"sloper",size:.239,rot:-.464,v:437,color:"moss"},{x:-1.386,y:4.764,z:.206,n:{x:.0078,y:-.1231,z:.9924},type:"crimp",size:.125,rot:.17,v:277,color:"moss"},{x:-1.894,y:4.845,z:.215,n:{x:-.0551,y:-.1268,z:.9904},type:"sloper",size:.256,rot:.076,v:383,color:"moss"},{x:-1.339,y:3.278,z:.183,n:{x:.104,y:-.0675,z:.9923},type:"foot",size:.079,rot:-.521,v:637,color:"moss"},{x:2.559,y:4.986,z:.143,n:{x:-.0641,y:-.1259,z:.99},type:"edge",size:.158,rot:.117,v:170,color:"mineral"},{x:3.404,y:5.241,z:.23,n:{x:-.0641,y:-.1259,z:.99},type:"crimp",size:.116,rot:-.495,v:521,color:"mineral"},{x:2.879,y:.444,z:.036,n:{x:-.0088,y:-.0662,z:.9978},type:"sloper",size:.213,rot:-.277,v:737,color:"mineral"},{x:2.79,y:3.672,z:.236,n:{x:-.064,y:.1353,z:.9887},type:"edge",size:.149,rot:-.203,v:678,color:"mineral"},{x:2.717,y:1.668,z:.126,n:{x:-.0079,y:-.1211,z:.9926},type:"pinch",size:.155,rot:-.416,v:115,color:"mineral"},{x:2.606,y:.698,z:.051,n:{x:-.0088,y:-.0662,z:.9978},type:"pinch",size:.136,rot:-.636,v:283,color:"mineral"},{x:2.198,y:5.992,z:.248,n:{x:-.0641,y:-.1259,z:.99},type:"edge",size:.163,rot:.157,v:89,color:"mineral"},{x:3.563,y:6.198,z:.301,n:{x:-.0075,y:-.2443,z:.9697},type:"sloper",size:.251,rot:-.35,v:263,color:"mineral"},{x:2.633,y:7.477,z:.556,n:{x:-.0408,y:-.1948,z:.98},type:"foot",size:.083,rot:.194,v:558,color:"mineral"},{x:2.297,y:2.106,z:.172,n:{x:-.0413,y:-.1284,z:.9909},type:"pinch",size:.124,rot:.601,v:147,color:"mineral"},{x:2.184,y:8.113,z:.661,n:{x:.0069,y:-.1463,z:.9892},type:"sloper",size:.243,rot:.551,v:44,color:"mineral"},{x:2.476,y:8.373,z:.703,n:{x:-.0386,y:-.1631,z:.9859},type:"sloper",size:.208,rot:-.29,v:84,color:"mineral"},{x:3.109,y:8.199,z:.699,n:{x:-.0386,y:-.1631,z:.9859},type:"sloper",size:.251,rot:.142,v:359,color:"mineral"},{x:3.176,y:4.692,z:.146,n:{x:-.0641,y:-.1259,z:.99},type:"crimp",size:.107,rot:.05,v:666,color:"mineral"},{x:3.553,y:7.682,z:.631,n:{x:-.0386,y:-.1631,z:.9859},type:"foot",size:.071,rot:1.062,v:564,color:"mineral"},{x:6.142,y:2.465,z:.051,n:{x:.0462,y:.0124,z:.9989},type:"foot",size:.067,rot:-.75,v:581,color:"ochre"},{x:6.335,y:6.745,z:.403,n:{x:.024,y:-.2393,z:.9707},type:"foot",size:.083,rot:-.078,v:986,color:"ochre"},{x:6.876,y:2.007,z:.044,n:{x:.0043,y:.0229,z:.9997},type:"jug",size:.206,rot:-.25,v:994,color:"ochre"},{x:6.115,y:3.049,z:.091,n:{x:.1429,y:-.0991,z:.9848},type:"foot",size:.085,rot:1.082,v:694,color:"ochre"},{x:7.36,y:7.168,z:.518,n:{x:-.032,y:-.2118,z:.9768},type:"edge",size:.147,rot:-.126,v:677,color:"ochre"},{x:7.002,y:7.932,z:.673,n:{x:.0205,y:-.206,z:.9783},type:"foot",size:.066,rot:-.647,v:424,color:"ochre"},{x:7.196,y:2.675,z:.039,n:{x:-.0719,y:-.0475,z:.9963},type:"sloper",size:.248,rot:.593,v:241,color:"ochre"},{x:7.516,y:1.698,z:.049,n:{x:.0043,y:.0229,z:.9997},type:"jug",size:.212,rot:.035,v:817,color:"ochre"},{x:7.479,y:5.384,z:.206,n:{x:-.05,y:-.1577,z:.9862},type:"crimp",size:.114,rot:-.265,v:578,color:"ochre"},{x:7.302,y:2.238,z:.037,n:{x:.0043,y:.0229,z:.9997},type:"edge",size:.159,rot:.197,v:39,color:"ochre"},{x:6.58,y:2.835,z:.027,n:{x:.0043,y:.0229,z:.9997},type:"edge",size:.143,rot:-.042,v:574,color:"ochre"},{x:7.348,y:3.705,z:.063,n:{x:-.0506,y:-.0122,z:.9986},type:"foot",size:.074,rot:-1.174,v:622,color:"ochre"},{x:7.022,y:4.296,z:.054,n:{x:-.0506,y:-.0122,z:.9986},type:"jug",size:.188,rot:.101,v:961,color:"ochre"},{x:7.064,y:5.606,z:.22,n:{x:-.05,y:-.1577,z:.9862},type:"sloper",size:.225,rot:-.36,v:763,color:"ochre"},{x:10.035,y:5.718,z:.399,n:{x:-.0073,y:-.1954,z:.9807},type:"jug",size:.206,rot:-.097,v:338,color:"terracotta"},{x:9.567,y:8.655,z:.804,n:{x:-.0301,y:-.0879,z:.9957},type:"foot",size:.073,rot:1.4,v:490,color:"terracotta"},{x:10.007,y:8.441,z:.783,n:{x:.0363,y:-.1713,z:.9845},type:"jug",size:.192,rot:.182,v:373,color:"terracotta"},{x:9.914,y:4.306,z:.141,n:{x:.0848,y:.0959,z:.9918},type:"pinch",size:.133,rot:.233,v:59,color:"terracotta"},{x:9.9,y:3.634,z:.168,n:{x:-8e-4,y:-.0028,z:1},type:"crimp",size:.12,rot:-.568,v:501,color:"terracotta"},{x:10.559,y:.677,z:.056,n:{x:-.0263,y:-.0999,z:.9947},type:"edge",size:.174,rot:-.599,v:485,color:"terracotta"},{x:10.532,y:3.987,z:.119,n:{x:.0848,y:.0959,z:.9918},type:"crimp",size:.118,rot:.639,v:795,color:"terracotta"},{x:9.633,y:1.664,z:.102,n:{x:-.0319,y:-.0152,z:.9994},type:"sloper",size:.217,rot:-.333,v:192,color:"terracotta"},{x:9.895,y:1.393,z:.106,n:{x:-.0319,y:-.0152,z:.9994},type:"edge",size:.166,rot:-.286,v:683,color:"terracotta"},{x:10.225,y:3.206,z:.167,n:{x:-8e-4,y:-.0028,z:1},type:"foot",size:.08,rot:.375,v:214,color:"terracotta"}],crag:[{x:1.496,y:11.254,z:-.753,n:{x:.3661,y:.5158,z:.7746},type:"foot",size:.076,rot:.174,v:914},{x:10.312,y:4.921,z:-.732,n:{x:-.225,y:-.4659,z:.8558},type:"foot",size:.088,rot:-.285,v:268},{x:5.173,y:1.081,z:.298,n:{x:.3004,y:-.0118,z:.9537},type:"sloper",size:.213,rot:-.58,v:69},{x:3.37,y:7.89,z:-.889,n:{x:-.1416,y:-.2633,z:.9543},type:"edge",size:.152,rot:.451,v:513},{x:-1.873,y:10.38,z:-.787,n:{x:-.2359,y:.01,z:.9717},type:"sloper",size:.251,rot:.178,v:77},{x:1.621,y:10.515,z:-.733,n:{x:.326,y:-.7059,z:.6288},type:"edge",size:.155,rot:.632,v:698},{x:2.153,y:2.539,z:-.497,n:{x:-.3896,y:-.2669,z:.8815},type:"sloper",size:.242,rot:-.2,v:681},{x:5.848,y:8.974,z:-.724,n:{x:-.5187,y:.6147,z:.5942},type:"foot",size:.067,rot:.107,v:484},{x:2.318,y:3.12,z:-.316,n:{x:-.0894,y:-.4362,z:.8954},type:"edge",size:.177,rot:-.063,v:848},{x:1.218,y:3.279,z:-.432,n:{x:.2261,y:-.2605,z:.9386},type:"foot",size:.08,rot:1.185,v:834},{x:-.683,y:2.38,z:-.353,n:{x:-.1219,y:-.392,z:.9118},type:"foot",size:.086,rot:-.582,v:649},{x:.796,y:7.995,z:-.381,n:{x:-.5553,y:.0515,z:.8301},type:"edge",size:.161,rot:.353,v:448},{x:7.424,y:7.485,z:-.704,n:{x:-.07,y:.4595,z:.8854},type:"foot",size:.087,rot:-.536,v:292},{x:2.142,y:5.015,z:-.545,n:{x:.2193,y:-.1681,z:.9611},type:"pocket",size:.122,rot:-.123,v:745},{x:1.197,y:10.199,z:-.96,n:{x:.0582,y:-.3119,z:.9483},type:"sloper",size:.225,rot:-.414,v:557},{x:1.976,y:11.931,z:-.965,n:{x:-.1223,y:-.0195,z:.9923},type:"foot",size:.074,rot:-.433,v:72},{x:12.358,y:4.965,z:-.369,n:{x:-.2175,y:-.0849,z:.9724},type:"foot",size:.081,rot:1.371,v:129},{x:12.422,y:3.376,z:-.296,n:{x:-.1178,y:-.3724,z:.9206},type:"edge",size:.179,rot:.36,v:14},{x:13.656,y:2.171,z:-.304,n:{x:.466,y:.6385,z:.6125},type:"foot",size:.082,rot:1.333,v:233},{x:6.897,y:4.585,z:-.268,n:{x:.2207,y:-.3162,z:.9227},type:"foot",size:.08,rot:-.01,v:992},{x:-2.059,y:1.834,z:-.037,n:{x:-.0941,y:-.0724,z:.9929},type:"foot",size:.066,rot:.497,v:937},{x:7.541,y:4.062,z:-.215,n:{x:-.4539,y:-.2798,z:.846},type:"sloper",size:.234,rot:-.251,v:524},{x:14.217,y:.388,z:-.088,n:{x:.3272,y:.1795,z:.9277},type:"pocket",size:.147,rot:.37,v:238},{x:7.024,y:7.97,z:-.843,n:{x:.4953,y:.2868,z:.82},type:"sloper",size:.229,rot:.324,v:406},{x:-2.535,y:4.775,z:-.292,n:{x:-.0788,y:.6164,z:.7835},type:"pocket",size:.139,rot:.446,v:704},{x:13.317,y:1.91,z:-.173,n:{x:-.1869,y:.2869,z:.9395},type:"foot",size:.072,rot:1.078,v:534},{x:-1.244,y:12.331,z:-.766,n:{x:-.0303,y:.6931,z:.7202},type:"edge",size:.17,rot:-.58,v:761},{x:11.577,y:3.016,z:-.058,n:{x:.0663,y:-.0626,z:.9958},type:"foot",size:.065,rot:-.421,v:791},{x:4.558,y:.355,z:.367,n:{x:-.4724,y:.0154,z:.8813},type:"pocket",size:.141,rot:-.299,v:722},{x:10.139,y:11.915,z:-1.492,n:{x:-.2433,y:.0306,z:.9695},type:"foot",size:.067,rot:.575,v:409},{x:-1.961,y:1.384,z:.026,n:{x:-.2411,y:.0037,z:.9705},type:"edge",size:.179,rot:.079,v:66},{x:13.102,y:5.954,z:-.385,n:{x:-.0183,y:-.0724,z:.9972},type:"edge",size:.151,rot:.575,v:296},{x:-.618,y:3.166,z:-.017,n:{x:-.2674,y:-.1114,z:.9571},type:"foot",size:.071,rot:-.421,v:827},{x:12.048,y:11.809,z:-1.054,n:{x:-.6986,y:-.1034,z:.708},type:"foot",size:.077,rot:-1.114,v:647},{x:9.102,y:12.098,z:-1.142,n:{x:.5525,y:-.6216,z:.5552},type:"foot",size:.08,rot:.998,v:903},{x:7.208,y:10.151,z:-.834,n:{x:-.1706,y:.4277,z:.8877},type:"foot",size:.067,rot:-.752,v:624},{x:-.535,y:1.353,z:-.078,n:{x:.4471,y:.081,z:.8908},type:"pocket",size:.134,rot:-.007,v:75},{x:11.735,y:2.291,z:-.235,n:{x:-.3477,y:.3561,z:.8674},type:"pocket",size:.137,rot:-.32,v:642},{x:3.841,y:8.662,z:-1.027,n:{x:.5268,y:.2313,z:.8179},type:"foot",size:.07,rot:-1.068,v:738},{x:2.707,y:7.244,z:-.459,n:{x:.6962,y:-.0131,z:.7177},type:"edge",size:.145,rot:.541,v:70},{x:6.423,y:12.201,z:-1.149,n:{x:-.2267,y:.5509,z:.8031},type:"pocket",size:.15,rot:-.429,v:980},{x:4.732,y:1.387,z:.273,n:{x:-.0527,y:-.1378,z:.9891},type:"edge",size:.141,rot:.326,v:671},{x:3.548,y:5.695,z:-.54,n:{x:-.3454,y:-.2009,z:.9167},type:"edge",size:.141,rot:-.442,v:540},{x:-1.408,y:2.327,z:-.236,n:{x:.1804,y:-.4098,z:.8942},type:"pocket",size:.13,rot:-.596,v:161},{x:13.325,y:5.153,z:-.055,n:{x:.3113,y:.2558,z:.9152},type:"sloper",size:.232,rot:.195,v:233},{x:5.159,y:11.178,z:-.886,n:{x:.4031,y:.0228,z:.9149},type:"foot",size:.081,rot:1.374,v:388},{x:2.907,y:6.714,z:-.625,n:{x:.4599,y:.5002,z:.7336},type:"sloper",size:.252,rot:-.551,v:500},{x:13.796,y:8.028,z:-.719,n:{x:.2436,y:.0742,z:.967},type:"foot",size:.074,rot:1.248,v:873},{x:1.989,y:7.032,z:-.231,n:{x:.3307,y:-.5798,z:.7446},type:"foot",size:.08,rot:.497,v:726},{x:10.428,y:2.897,z:-.101,n:{x:.4418,y:.0919,z:.8924},type:"foot",size:.088,rot:1.483,v:101},{x:-.417,y:4.086,z:-.224,n:{x:-.6928,y:-.0665,z:.718},type:"edge",size:.155,rot:.326,v:153},{x:6.791,y:5.185,z:-.568,n:{x:.3767,y:.4512,z:.809},type:"edge",size:.171,rot:.556,v:834},{x:13.71,y:5.368,z:-.064,n:{x:.1562,y:.1189,z:.9805},type:"sloper",size:.222,rot:.307,v:504},{x:8.617,y:11.071,z:-1.306,n:{x:.0422,y:-.5121,z:.8579},type:"foot",size:.084,rot:.042,v:996},{x:5.694,y:11.325,z:-.677,n:{x:-.4539,y:-.3471,z:.8207},type:"edge",size:.146,rot:.585,v:444},{x:2.511,y:4.404,z:-.626,n:{x:-.1864,y:-.2011,z:.9617},type:"pocket",size:.135,rot:-.467,v:455},{x:8.985,y:10.215,z:-1.045,n:{x:-.107,y:0,z:.9943},type:"foot",size:.087,rot:.02,v:576},{x:12.145,y:1.143,z:.343,n:{x:.1412,y:.0694,z:.9875},type:"sloper",size:.201,rot:.549,v:230},{x:12.384,y:6.23,z:-.212,n:{x:-.5647,y:.0292,z:.8248},type:"pocket",size:.128,rot:.695,v:85},{x:9.164,y:6.413,z:-.785,n:{x:-.0215,y:.1003,z:.9947},type:"foot",size:.084,rot:-.037,v:889},{x:13.922,y:12.296,z:-.928,n:{x:-.5573,y:-.0857,z:.8258},type:"foot",size:.077,rot:-.057,v:82},{x:14.262,y:8.979,z:-1.021,n:{x:-.1367,y:-.1686,z:.9762},type:"foot",size:.08,rot:1.314,v:264},{x:6.775,y:6.725,z:-.373,n:{x:.3059,y:.4468,z:.8407},type:"edge",size:.17,rot:.59,v:597},{x:13.164,y:11.784,z:-.656,n:{x:-.0695,y:.1422,z:.9874},type:"pocket",size:.132,rot:.107,v:633},{x:6.606,y:3.799,z:-.38,n:{x:.1436,y:-.1185,z:.9825},type:"foot",size:.07,rot:.827,v:117},{x:.085,y:11.945,z:-.541,n:{x:.1625,y:.6275,z:.7615},type:"edge",size:.142,rot:.384,v:160},{x:13.241,y:5.581,z:-.227,n:{x:-.0262,y:.5845,z:.811},type:"edge",size:.179,rot:.684,v:936},{x:5.783,y:2.001,z:-.323,n:{x:-.0224,y:.0822,z:.9964},type:"sloper",size:.229,rot:-.481,v:234},{x:14.055,y:11.03,z:-1.084,n:{x:.3382,y:-.1243,z:.9328},type:"sloper",size:.209,rot:.362,v:450},{x:6.45,y:5.126,z:-.461,n:{x:.1239,y:.3183,z:.9399},type:"foot",size:.072,rot:-.38,v:187},{x:-.83,y:8.928,z:-.798,n:{x:-.1861,y:.5279,z:.8287},type:"sloper",size:.252,rot:-.482,v:491},{x:3.071,y:5.208,z:-.537,n:{x:-.2411,y:.5206,z:.8191},type:"sloper",size:.225,rot:.348,v:201},{x:14.232,y:8.07,z:-.672,n:{x:-.2237,y:.3379,z:.9142},type:"edge",size:.162,rot:-.388,v:540},{x:12.806,y:8.033,z:-.596,n:{x:.6752,y:-.0467,z:.7361},type:"foot",size:.081,rot:1.053,v:174},{x:13.547,y:7.637,z:-.549,n:{x:.1173,y:.4367,z:.8919},type:"foot",size:.067,rot:-.81,v:586},{x:7.988,y:12.375,z:-1.105,n:{x:.5546,y:-.5345,z:.6378},type:"edge",size:.151,rot:-.04,v:136},{x:-1.539,y:7.192,z:-.816,n:{x:.006,y:.0514,z:.9987},type:"foot",size:.089,rot:-.964,v:307},{x:.731,y:9.051,z:-.521,n:{x:-.0601,y:-.0874,z:.9944},type:"pocket",size:.146,rot:.09,v:459},{x:8.301,y:11.459,z:-.962,n:{x:.2617,y:-.134,z:.9558},type:"foot",size:.071,rot:-.167,v:457},{x:13.746,y:6.837,z:-.665,n:{x:.1203,y:-.0561,z:.9911},type:"pocket",size:.13,rot:.314,v:623},{x:-.639,y:4.774,z:-.383,n:{x:-.1973,y:-.1644,z:.9665},type:"foot",size:.081,rot:1.461,v:140},{x:7.248,y:11.17,z:-.585,n:{x:.3276,y:.3335,z:.884},type:"pocket",size:.122,rot:.031,v:278},{x:7.701,y:4.991,z:-.203,n:{x:-.5184,y:.148,z:.8422},type:"edge",size:.155,rot:-.632,v:912},{x:9.919,y:3.899,z:-.075,n:{x:.4647,y:-.0802,z:.8818},type:"foot",size:.069,rot:-.41,v:65},{x:9.533,y:.367,z:-.09,n:{x:-.4536,y:.2104,z:.866},type:"edge",size:.146,rot:.594,v:74},{x:9.615,y:10.318,z:-.842,n:{x:-.2215,y:.3787,z:.8986},type:"foot",size:.072,rot:-.973,v:682},{x:4.569,y:12.495,z:-1.243,n:{x:.5038,y:.4029,z:.7641},type:"foot",size:.081,rot:-.391,v:339},{x:5.746,y:1.303,z:-.024,n:{x:.5167,y:.1879,z:.8353},type:"sloper",size:.244,rot:-.366,v:51},{x:9.859,y:2.811,z:.101,n:{x:-.3479,y:-.0237,z:.9372},type:"edge",size:.154,rot:.409,v:875},{x:9.076,y:9.1,z:-.781,n:{x:-.4367,y:.2884,z:.8521},type:"foot",size:.068,rot:.645,v:225},{x:11.315,y:.377,z:.559,n:{x:.1572,y:.2636,z:.9518},type:"edge",size:.146,rot:.612,v:435},{x:1.855,y:.805,z:-.057,n:{x:-.0215,y:.3875,z:.9216},type:"pocket",size:.134,rot:-.233,v:119},{x:6.661,y:9.731,z:-.515,n:{x:.4653,y:-.121,z:.8769},type:"sloper",size:.232,rot:.485,v:997},{x:10.104,y:6.366,z:-.535,n:{x:-.0559,y:.4478,z:.8924},type:"foot",size:.089,rot:-.66,v:16},{x:6.33,y:3.439,z:-.183,n:{x:.4135,y:.4217,z:.8069},type:"sloper",size:.255,rot:-.336,v:491},{x:7.197,y:9.712,z:-.75,n:{x:-.0107,y:.0965,z:.9953},type:"edge",size:.172,rot:-.515,v:867},{x:9.139,y:9.804,z:-.981,n:{x:-.6329,y:-.011,z:.7742},type:"pocket",size:.122,rot:-.584,v:800},{x:14.029,y:3.513,z:-.176,n:{x:-.1417,y:.6184,z:.773},type:"edge",size:.174,rot:.524,v:749},{x:.537,y:5.353,z:-.584,n:{x:.0797,y:-.1788,z:.9807},type:"sloper",size:.201,rot:-.389,v:358},{x:13.319,y:3.091,z:-.309,n:{x:-.2338,y:.6474,z:.7254},type:"edge",size:.154,rot:-.016,v:895},{x:4.029,y:2.856,z:-.254,n:{x:.0936,y:.2045,z:.9744},type:"pocket",size:.141,rot:.093,v:826},{x:5.037,y:2.521,z:-.023,n:{x:-.0712,y:-.1687,z:.9831},type:"foot",size:.066,rot:.177,v:595},{x:12.136,y:8.096,z:-.44,n:{x:.1276,y:.7416,z:.6586},type:"pocket",size:.123,rot:.464,v:365},{x:10.009,y:7.709,z:-.851,n:{x:.2269,y:-.5552,z:.8002},type:"foot",size:.084,rot:-1.381,v:721},{x:10.432,y:.845,z:.193,n:{x:.6592,y:-.1491,z:.7371},type:"foot",size:.084,rot:1.461,v:106},{x:-1.212,y:4.528,z:-.307,n:{x:.1953,y:.1086,z:.9747},type:"sloper",size:.257,rot:.243,v:821},{x:5.195,y:6.459,z:-.625,n:{x:-.1132,y:.0197,z:.9934},type:"foot",size:.08,rot:1.358,v:688},{x:1.159,y:8.266,z:-.371,n:{x:.4152,y:-.2814,z:.8651},type:"edge",size:.174,rot:-.409,v:578},{x:7.325,y:3.435,z:-.263,n:{x:.4083,y:.2626,z:.8743},type:"pocket",size:.136,rot:.343,v:718},{x:14.28,y:6.521,z:-.556,n:{x:-.1938,y:-.2583,z:.9464},type:"edge",size:.151,rot:.519,v:606},{x:14.186,y:4.516,z:-.437,n:{x:.1643,y:-.3875,z:.9071},type:"sloper",size:.233,rot:-.46,v:117},{x:-2.077,y:7.055,z:-.883,n:{x:-.3551,y:.1004,z:.9294},type:"edge",size:.165,rot:.171,v:924},{x:11.602,y:4.983,z:-.19,n:{x:-.4241,y:-.0277,z:.9052},type:"sloper",size:.252,rot:-.165,v:131},{x:11.313,y:7.883,z:-.36,n:{x:-.0727,y:-.4722,z:.8785},type:"pocket",size:.144,rot:.318,v:39},{x:6.542,y:7.505,z:-.333,n:{x:.0202,y:-.0123,z:.9997},type:"foot",size:.065,rot:.81,v:263},{x:11.279,y:5.609,z:-.78,n:{x:-.6017,y:-.0014,z:.7987},type:"sloper",size:.251,rot:-.333,v:241},{x:10.619,y:6.944,z:-.715,n:{x:.496,y:-.0486,z:.8669},type:"edge",size:.162,rot:.286,v:937},{x:3.387,y:4.317,z:-.354,n:{x:-.6063,y:-.1083,z:.7878},type:"edge",size:.163,rot:.127,v:487},{x:12.726,y:11.439,z:-.861,n:{x:-.4351,y:-.2126,z:.8749},type:"edge",size:.172,rot:-.066,v:35},{x:6.855,y:1.926,z:-.399,n:{x:.6419,y:.3664,z:.6736},type:"sloper",size:.218,rot:.43,v:254},{x:5.338,y:9.696,z:-.58,n:{x:.1703,y:-.1548,z:.9731},type:"edge",size:.146,rot:-.268,v:241},{x:13.332,y:9.323,z:-.748,n:{x:.5421,y:.3161,z:.7786},type:"edge",size:.147,rot:-.105,v:895},{x:2.193,y:7.727,z:-.274,n:{x:.4889,y:.049,z:.871},type:"edge",size:.154,rot:.318,v:205},{x:-2.595,y:11.035,z:-.697,n:{x:.0391,y:-.1304,z:.9907},type:"edge",size:.146,rot:-.072,v:226},{x:11.81,y:5.613,z:-.186,n:{x:-.1126,y:.2259,z:.9676},type:"pocket",size:.148,rot:.125,v:475},{x:2.387,y:8.9,z:-.951,n:{x:.1932,y:.5484,z:.8136},type:"edge",size:.16,rot:.188,v:74},{x:2.9,y:8.97,z:-1.037,n:{x:.0718,y:.4422,z:.894},type:"pocket",size:.123,rot:.461,v:538},{x:14.287,y:3.166,z:-.115,n:{x:-.0301,y:-.6229,z:.7817},type:"edge",size:.18,rot:.546,v:338},{x:-1.781,y:4.38,z:-.364,n:{x:-.2393,y:-.0937,z:.9664},type:"edge",size:.155,rot:-.169,v:694},{x:1.295,y:3.969,z:-.37,n:{x:.4906,y:.1538,z:.8577},type:"pocket",size:.146,rot:.059,v:452},{x:9.274,y:11.735,z:-1.37,n:{x:.0688,y:.037,z:.9969},type:"pocket",size:.134,rot:-.261,v:344},{x:5.683,y:11.846,z:-.975,n:{x:-.1171,y:.8046,z:.5822},type:"sloper",size:.223,rot:-.014,v:346},{x:11.235,y:4.039,z:-.324,n:{x:-.1439,y:-.3758,z:.9155},type:"edge",size:.157,rot:-.056,v:646},{x:10.312,y:7.305,z:-.674,n:{x:-.2401,y:.3957,z:.8864},type:"pocket",size:.121,rot:.197,v:906},{x:-.616,y:9.428,z:-1.005,n:{x:-.37,y:.0493,z:.9277},type:"pocket",size:.135,rot:.189,v:452},{x:2.551,y:8.147,z:-.679,n:{x:.6012,y:.3852,z:.7002},type:"foot",size:.069,rot:1.337,v:184},{x:9.874,y:12.24,z:-1.445,n:{x:.1919,y:-.4539,z:.8701},type:"edge",size:.175,rot:-.18,v:84},{x:-2.513,y:10.231,z:-.797,n:{x:.3847,y:.2378,z:.8919},type:"pocket",size:.146,rot:.311,v:987},{x:1.213,y:6.778,z:-.399,n:{x:-.3528,y:.029,z:.9353},type:"pocket",size:.12,rot:-.095,v:126},{x:9.725,y:5.354,z:-.615,n:{x:-.043,y:.4948,z:.8679},type:"edge",size:.171,rot:.547,v:831},{x:11.617,y:7.371,z:-.611,n:{x:-.2818,y:-.111,z:.953},type:"edge",size:.156,rot:.4,v:152},{x:-.972,y:.507,z:.163,n:{x:.6658,y:-.2245,z:.7115},type:"sloper",size:.2,rot:-.559,v:446},{x:2.187,y:9.803,z:-1.224,n:{x:.2165,y:.0264,z:.9759},type:"sloper",size:.252,rot:-.62,v:353},{x:10.054,y:10.652,z:-.876,n:{x:-.0084,y:.2959,z:.9552},type:"edge",size:.172,rot:.133,v:784},{x:9.57,y:9.043,z:-.744,n:{x:-.0724,y:.1559,z:.9851},type:"foot",size:.077,rot:-.992,v:166},{x:1.639,y:7.662,z:-.282,n:{x:-.422,y:.7136,z:.5592},type:"sloper",size:.231,rot:.074,v:165},{x:6.528,y:11.158,z:-.589,n:{x:-.583,y:.2845,z:.761},type:"edge",size:.142,rot:.123,v:128},{x:5.876,y:.953,z:.015,n:{x:.4273,y:-.3427,z:.8366},type:"edge",size:.154,rot:.305,v:967},{x:3.596,y:9.142,z:-1.118,n:{x:-.126,y:.4488,z:.8847},type:"foot",size:.073,rot:-.13,v:585},{x:1.048,y:5.385,z:-.592,n:{x:.1028,y:-.1965,z:.9751},type:"pocket",size:.126,rot:-.314,v:381},{x:9.062,y:11.288,z:-1.323,n:{x:.2818,y:-.7037,z:.6522},type:"edge",size:.16,rot:-.437,v:202},{x:10.967,y:9.971,z:-.497,n:{x:-.3512,y:-.5023,z:.7901},type:"edge",size:.174,rot:-.255,v:678},{x:10.451,y:1.452,z:.178,n:{x:-.0235,y:.3049,z:.9521},type:"sloper",size:.228,rot:-.668,v:152},{x:7.738,y:1.343,z:-.315,n:{x:-.5906,y:-.2763,z:.7582},type:"foot",size:.069,rot:.96,v:668},{x:11.938,y:3.707,z:-.249,n:{x:.1625,y:.1799,z:.9702},type:"edge",size:.147,rot:-.422,v:724},{x:13.221,y:1.03,z:-.178,n:{x:.4161,y:.2162,z:.8832},type:"edge",size:.172,rot:.129,v:5},{x:12.692,y:5.43,z:-.087,n:{x:.002,y:-.5786,z:.8156},type:"foot",size:.08,rot:-.078,v:396},{x:-2.124,y:.954,z:.09,n:{x:-.0593,y:.4792,z:.8757},type:"pocket",size:.132,rot:-.567,v:719},{x:1.985,y:10.873,z:-.892,n:{x:.6543,y:-.1169,z:.7472},type:"foot",size:.071,rot:-.342,v:91},{x:5.095,y:4.139,z:-.214,n:{x:-.3117,y:.4482,z:.8378},type:"sloper",size:.232,rot:-.003,v:247},{x:6.99,y:7.497,z:-.565,n:{x:.4713,y:.3716,z:.7999},type:"pocket",size:.132,rot:.189,v:361},{x:-1.562,y:8.393,z:-.734,n:{x:-.1071,y:.4225,z:.9},type:"sloper",size:.208,rot:-.482,v:993},{x:1.351,y:4.813,z:-.723,n:{x:-.1045,y:-.2216,z:.9695},type:"foot",size:.068,rot:.606,v:311},{x:1.484,y:12.039,z:-.793,n:{x:.0553,y:-.2617,z:.9636},type:"foot",size:.085,rot:-.404,v:129},{x:10.727,y:1.828,z:.015,n:{x:-.2673,y:.52,z:.8113},type:"pocket",size:.126,rot:-.429,v:995},{x:5.034,y:.728,z:.302,n:{x:.2066,y:.0402,z:.9776},type:"pocket",size:.122,rot:-.369,v:287},{x:13.539,y:8.813,z:-.755,n:{x:.0961,y:.415,z:.9047},type:"foot",size:.089,rot:-.396,v:275},{x:14.471,y:10.185,z:-1.117,n:{x:-.1682,y:.2232,z:.9601},type:"foot",size:.069,rot:-.995,v:943},{x:14.327,y:11.452,z:-.899,n:{x:-.0296,y:-.5914,z:.8058},type:"foot",size:.065,rot:.278,v:905},{x:11.713,y:1.015,z:.224,n:{x:-.6107,y:.0601,z:.7895},type:"edge",size:.154,rot:-.151,v:619}]},npc:{id:"npc",holds:[{x:8.559,y:1.7,z:.086,n:{x:.0056,y:-.069,z:.9976},type:"jug",size:.197,rot:-.159,v:354,start:!0},{x:8.959,y:1.8,z:.09,n:{x:.0056,y:-.069,z:.9976},type:"jug",size:.186,rot:.1,v:536,start:!0},{x:8.393,y:.42,z:.019,n:{x:0,y:-.0444,z:.999},type:"foot",size:.083,rot:-.977,v:779,startFoot:!0},{x:8.803,y:.36,z:.016,n:{x:0,y:-.0444,z:.999},type:"foot",size:.073,rot:-.816,v:662,startFoot:!0},{x:9.33,y:1.048,z:.061,n:{x:-.0263,y:-.0999,z:.9947},type:"foot",size:.083,rot:.807,v:986},{x:8.557,y:2.296,z:.119,n:{x:-.0719,y:-.0475,z:.9963},type:"jug",size:.213,rot:.215,v:487},{x:8.607,y:1.086,z:.048,n:{x:0,y:-.0444,z:.999},type:"foot",size:.068,rot:.172,v:903},{x:8.981,y:2.793,z:.159,n:{x:.0056,y:-.069,z:.9976},type:"edge",size:.17,rot:-.279,v:89},{x:8.766,y:3.27,z:.156,n:{x:-.0651,y:.0131,z:.9978},type:"edge",size:.163,rot:-.358,v:220},{x:9.057,y:3.738,z:.167,n:{x:-8e-4,y:-.0028,z:1},type:"jug",size:.173,rot:-.187,v:370},{x:8.761,y:4.218,z:.144,n:{x:-.0651,y:.0131,z:.9978},type:"jug",size:.179,rot:-.184,v:472},{x:9.149,y:4.708,z:.187,n:{x:-.095,y:-.2388,z:.9664},type:"edge",size:.161,rot:-.548,v:470},{x:8.632,y:5.202,z:.259,n:{x:-.095,y:-.2388,z:.9664},type:"edge",size:.177,rot:.323,v:69},{x:8.987,y:5.675,z:.382,n:{x:-.0073,y:-.1954,z:.9807},type:"jug",size:.21,rot:-.208,v:963},{x:8.515,y:6.161,z:.465,n:{x:-.0846,y:-.1239,z:.9887},type:"edge",size:.161,rot:-.699,v:576},{x:8.686,y:6.6,z:.532,n:{x:-.0069,y:-.1442,z:.9895},type:"top",size:.244,rot:-.074,v:48,finish:!0},{x:8.15,y:1.82,z:.067,n:{x:-.0719,y:-.0475,z:.9963},type:"foot",size:.065,rot:-.431,v:364,extra:!0},{x:8.444,y:3.661,z:.13,n:{x:-.0651,y:.0131,z:.9978},type:"foot",size:.081,rot:.381,v:167,extra:!0},{x:9.245,y:.565,z:.025,n:{x:0,y:-.0444,z:.999},type:"jug",size:.211,rot:.19,v:131,extra:!0}],beta:[["RF",4],["LH",5],["LF",6],["RH",7],["RF",1],["LF",1],["LH",8],["RH",9],["LF",7],["RF",7],["LH",10],["RH",11],["LF",8],["RF",9],["LH",12],["LF",10],["RH",13],["RF",11],["LH",14],["LF",12],["RH",15],["LH",15]],start:{LH:0,RH:1,LF:2,RF:3},top:15,seed:9202}};var Be=["LH","RH","LF","RF"],we=i=>i[1]==="H",js=i=>i[0]==="L"?-1:1,Mo=i=>i==="LH"?"RH":"LH";function Ih(i=1){let t=i;return{scale:t,ps:.465*t,sh:.175*t,hh:.085*t,hipDrop:.05*t,upperArm:.29*t,foreArm:.32*t,thigh:.43*t,shin:.42*t,armMax:.6*t,armMin:.2*t,legMax:.835*t,legMin:.38*t,hipZ:.23,shoulderZ:.3,ankleUp:.055*t,ankleOut:.15*t}}var p1={jug:.15,top:.12,edge:.55,sloper:.8,pinch:.65,pocket:.8,crimp:1,foot:1.7};function Ph(i,t,e){let n=t.n,s=we(i),r=e?js(i)*Math.min(.05,t.size*.3):0,o=s?t.size*.42:t.size*.35,a=s?t.size*.18:t.size*.25;return{x:t.x+n.x*o+r,y:t.y+n.y*o+a,z:t.z+n.z*o}}function Lh(i,t,e){return{x:t.x+e.x*i.ankleOut,y:t.y+e.y*i.ankleOut+i.ankleUp,z:t.z+e.z*i.ankleOut}}function Ks(i,t,e,n,s={}){let u=i.armMax*.93,d=i.legMax*.78,f=0,m=0,_=0,p=0,g=0;for(let V of e){let j=we(V.limb)?.55:1;m+=V.p.x*j,f+=j,we(V.limb)&&(_+=V.p.x,p+=V.p.y,g++)}m=f?m/f:n.x;let x=e.map(V=>js(V.limb)),M=e.map(V=>we(V.limb));function v(V,j,lt){let ut=Math.cos(lt),W=Math.sin(lt),Z=j*1,et=t.z(V,j)+i.hipZ,F=V-W*i.ps,q=j+ut*i.ps,k=t.z(F,q)+i.shoulderZ;for(let it=0;it<e.length;it++){let ht=e[it].p,wt=x[it];if(M[it]){let bt=F+ut*wt*i.sh,Xt=q+W*wt*i.sh,Bt=Math.hypot(ht.x-bt,ht.y-Xt,ht.z-k);Bt>i.armMax&&(Z+=500*(Bt-i.armMax)**2),Bt<i.armMin&&(Z+=500*(i.armMin-Bt)**2),Bt<u&&(Z+=.8*(u-Bt)**2)}else{let bt=V+ut*wt*i.hh+W*i.hipDrop,Xt=j+W*wt*i.hh-ut*i.hipDrop,Bt=Math.hypot(ht.x-bt,ht.y-Xt,ht.z-et);Bt>i.legMax&&(Z+=500*(Bt-i.legMax)**2),Bt<i.legMin&&(Z+=500*(i.legMin-Bt)**2),Bt<d&&(Z+=3*(d-Bt)**2)}}let ct=0;if(g){let it=_/g-V,ht=p/g-j;ct=Math.max(-.55,Math.min(.55,Math.atan2(-it,Math.max(.2,ht))*.7))}return Z+=.5*(lt-ct)**2,Z+=1.6*(V-m)**2,Z}let T=n.x,w=n.y,y=n.th||0,b=v(T,w,y),z=.05,R=1e-4,D=s.iters||160;for(let V=0;V<D;V++){let j=(v(T+R,w,y)-v(T-R,w,y))/(2*R),lt=(v(T,w+R,y)-v(T,w-R,y))/(2*R),ut=(v(T,w,y+R)-v(T,w,y-R))/(2*R),W=Math.hypot(j,lt,ut);if(W<1e-7)break;let Z=T-j/W*z,et=w-lt/W*z,F=y-ut/W*z,q=v(Z,et,F);if(q<b)T=Z,w=et,y=F,b=q,z=Math.min(z*1.35,.25);else if(z*=.45,z<2e-5)break}let O=Math.cos(y),Y=Math.sin(y),I=t.z(T,w)+i.hipZ,Q=T-Y*i.ps,P=w+O*i.ps,N=t.z(Q,P)+i.shoulderZ,G=0,B={};for(let V=0;V<e.length;V++){let j=e[V].p,lt=x[V],ut,W,Z;if(M[V]){let et=Q+O*lt*i.sh,F=P+Y*lt*i.sh;ut=Math.hypot(j.x-et,j.y-F,j.z-N),W=i.armMax,Z=i.armMin}else{let et=T+O*lt*i.hh+Y*i.hipDrop,F=w+Y*lt*i.hh-O*i.hipDrop;ut=Math.hypot(j.x-et,j.y-F,j.z-I),W=i.legMax,Z=i.legMin}B[e[V].limb]=ut/W,G=Math.max(G,ut-W,Z-ut)}return{x:T,y:w,th:y,viol:G,ok:G<.018,ext:B}}function So(i,t,e){let n=[];for(let s of Be){let r=t[s];if(r==null||r<0)continue;let o=e[r],a=!1;for(let l of Be)l!==s&&t[l]===r&&(a=!0);let c=Ph(s,o,a);n.push({limb:s,hold:r,p:we(s)?c:Lh(i,c,o.n),toe:c})}return n}function pf(i,t,e,n,s,r,o){let a=e[r];if(!a)return{ok:!1,reason:"none"};if(n[s]===r)return{ok:!1,reason:"same"};for(let d of Be)if(!(d===s||n[d]!==r)&&we(d)!==we(s))return{ok:!1,reason:"occupied"};if(we(s)&&n[Mo(s)]==null)return{ok:!1,reason:"nohand"};let c={...n,[s]:r},l=d=>c[d]!=null?e[c[d]].x:null;if(l("LH")!=null&&l("RH")!=null&&l("LH")-l("RH")>.32)return{ok:!1,reason:"cross"};if(l("LF")!=null&&l("RF")!=null&&l("LF")-l("RF")>.26)return{ok:!1,reason:"cross"};if(!we(s)){let d=Math.min(...["LH","RH"].filter(f=>c[f]!=null).map(f=>e[c[f]].y));if(a.y>d-.35)return{ok:!1,reason:"high"}}let h=So(i,c,e),u=Ks(i,t,h,o);if(!u.ok){let d=h.filter(p=>we(p.limb)),f=d.reduce((p,g)=>p+g.p.x,0)/Math.max(1,d.length),m=d.reduce((p,g)=>p+g.p.y,0)/Math.max(1,d.length),_=Ks(i,t,h,{x:f,y:m-.9*i.scale,th:0});_.viol<u.viol&&(u=_)}return u.ok?{ok:!0,pose:u,assign:c}:{ok:!1,reason:"reach",pose:u}}function Dh(i,t,e,n,s=0,r=1){let o=0;for(let u of["LF","RF"])e[u]!=null&&o++;let a=["LH","RH"].filter(u=>e[u]!=null);if(!a.length)return-1;let l=(o===2?.45:o===1?.7:1.25)/a.length,h=o===0?.35:0;for(let u of a){let d=t[e[u]],f=p1[d.type]??.6,m=n&&n.ext&&n.ext[u]!=null?n.ext[u]:.9,_=m<.82?1+(.82-m)*1.6:1;h+=f*l*_}return h*=1-.3*s,.05-.11*h*r}var mf={LH:0,RH:1,LF:0,RF:1},bo=class{constructor({wall:t,holds:e,dims:n,model:s,start:r,topId:o,npc:a=!1,pump:c=1,on:l=()=>{}}){this.pump=c,this.wall=t,this.holds=e,this.dims=n,this.model=s,this.startAssign={...r},this.topId=o,this.npc=a,this.on=l,this.eff={};for(let h of Be)this.eff[h]={p:new A,n:new A(0,0,1),goal:new A,attached:!0,anim:null};this.focus=new A,this.back=new A(0,0,1),this._v=new A,this._v2=new A,this.pose={pelvis:new A,pelvisUp:new A(0,1,0),chestUp:new A(0,1,0),back:this.back,twist:0,breath:0,look:this.focus,hands:[0,1].map(()=>({p:new A,n:new A(0,0,1),attached:!0,reaching:!1})),feet:[0,1].map(()=>({toe:new A,ankle:new A,n:new A(0,0,1),attached:!0}))},this.reset()}reset(t=this.startAssign){this.assign={...t};let e=this.holds[t.LF]||this.holds[t.LH],n=Ks(this.dims,this.wall,So(this.dims,this.assign,this.holds),{x:e.x+.2,y:e.y+.55,th:0});this.target=n,this.body={x:n.x,y:n.y,th:n.th,vx:0,vy:0,vth:0},this.mode="climb",this.grip=1,this.chalkBoost=0,this.history=[],this.moves=0,this.slips=0,this.time=0,this.breath=0,this.queued=null,this.twist=0,this.fallT=0,this.tremble=0,this.idleT=0,this.rateCache=null;for(let s of Be){let r=this.eff[s];r.anim=null,r.attached=this.assign[s]!=null,this.contactFor(s,r.p,r.n),r.goal.copy(r.p)}this.focus.set(n.x,n.y+.9,this.wall.z(n.x,n.y+.9)),this.reach=null,this.reachKey="",this.updateBack(1)}contactFor(t,e,n){let s=this.assign[t];if(s==null)return!1;let r=this.holds[s],o=!1;for(let c of Be)c!==t&&this.assign[c]===s&&(o=!0);let a=Ph(t,r,o);return e.set(a.x,a.y,a.z),n&&n.set(r.n.x,r.n.y,r.n.z),!0}bodyZ(t,e){let n=this.wall,s=.3;return(n.z(t,e)*2+n.z(t+s,e)+n.z(t-s,e)+n.z(t,e+s)+n.z(t,e-s))/6}shoulderPos(t,e){let{x:n,y:s,th:r}=this.body,o=this.dims,a=Math.cos(r),c=Math.sin(r),l=n-c*o.ps,h=s+a*o.ps,u=l+a*t*o.sh,d=h+c*t*o.sh;return e.set(u,d,this.bodyZ(u,d)+o.shoulderZ)}hipPos(t,e){let{x:n,y:s,th:r}=this.body,o=this.dims,a=Math.cos(r),c=Math.sin(r),l=n+a*t*o.hh,h=s+c*t*o.hh-.05;return e.set(l,h,this.bodyZ(l,h)+o.hipZ)}danglePos(t,e){let n=js(t);return we(t)?(this.shoulderPos(n,e),e.add(this._v2.set(n*.1,-.55,.16))):(this.hipPos(n,e),e.add(this._v2.set(n*.12,-.8,.05)))}effectiveAssign(){let t={};for(let e of Be)this.assign[e]!=null&&this.eff[e].attached&&(t[e]=this.assign[e]);return t}isBusy(){if(this.mode!=="climb")return!0;for(let t of Be)if(this.eff[t].anim)return!0;return!1}check(t,e){return pf(this.dims,this.wall,this.holds,this.assign,t,e,this.target)}chooseLimb(t){let e=this.holds[t],n=null,s=1/0,r=this.target.y;for(let o of Be){if(this.assign[o]===t)continue;let a=this.check(o,t);if(!a.ok)continue;let c=this.holds[this.assign[o]],l=e.y-r,h=0;if(we(o)){h+=l>.25?0:1.6+(.25-l)*2;let u=this.holds[this.assign[Mo(o)]];u&&(o==="LH"&&e.x>u.x+.06&&(h+=.7),o==="RH"&&e.x<u.x-.06&&(h+=.7),h+=(c.y-u.y)*.8),this.assign[Mo(o)]===t&&(h-=.4)}else{h+=l<-.05?0:1.4+l*2;let u=o==="LF"?"RF":"LF",d=this.holds[this.assign[u]];d&&(o==="LF"&&e.x>d.x+.1&&(h+=.5),o==="RF"&&e.x<d.x-.1&&(h+=.5),h+=(c.y-d.y)*.6)}h+=Math.hypot(e.x-c.x,e.y-c.y)*.5,h-=Dh(this.dims,this.holds,a.assign,a.pose,0,this.pump)*4,h<s&&(s=h,n={limb:o,r:a})}return n}requestMove(t,e,n){if(this.mode!=="climb")return{ok:!1,reason:"mode"};if(this.isBusy())return this.queued={limb:t,holdId:e},{ok:!0,queued:!0};let s=n||this.check(t,e);return s.ok?(this.startMove(t,e,s),s):(this.reject(t,e,s.reason),s)}startMove(t,e,n){let s=this.eff[t],r=s.p.clone();this.assign=n.assign,this.target=n.pose,this.rateCache=null,s.attached=!1;let o=new A,a=new A;this.contactFor(t,o,a);let c=r.distanceTo(o),l=we(t);s.anim={kind:"move",t:0,delay:l?.12:.08,dur:(l?.36:.3)+c*(l?.45:.38),from:r,to:o,toN:a,lift:l?.1+c*.06:.07,hold:e};let h=this.holds[e];this.focus.set(h.x,h.y,h.z),this.idleT=0,this.on("lift",{limb:t,hold:e})}forceMove(t,e){let n={...this.assign,[t]:e},s=Ks(this.dims,this.wall,So(this.dims,n,this.holds),this.target);this.startMove(t,e,{ok:!0,assign:n,pose:s})}reject(t,e,n){if(this.isBusy())return;let s=this.eff[t],r=this.holds[e],o=new A(r.x,r.y,r.z),a=s.p.clone();if(!(n==="reach"||n==="high")){this.on("reject",{limb:t,hold:e,reason:n});return}s.attached=!1,s.anim={kind:"reject",t:0,delay:.05,dur:.75,from:a,to:a.clone().lerp(o,.45),toN:s.n.clone(),lift:.08,hold:this.assign[t]},this.focus.copy(o),this.on("reject",{limb:t,hold:e,reason:n})}chalk(t){if(this.isBusy()||this.assign.LH==null||this.assign.RH==null)return!1;let e=t&&we(t)?t:null;if(!e){let s=o=>this.holds[this.assign[o]].type,r={jug:0,top:0,edge:1,pinch:1.2,sloper:1.5,pocket:1.5,crimp:2,foot:3};e=(r[s("LH")]??1)<=(r[s("RH")]??1)?"RH":"LH"}this.assign[e],this.assign[Mo(e)];let n=this.eff[e];return n.attached=!1,n.anim={kind:"chalk",t:0,delay:.05,dur:1.55,from:n.p.clone(),toN:n.n.clone(),hold:this.assign[e],dipped:!1},this.rateCache=null,this.on("chalkStart",{limb:e}),!0}slip(){if(this.mode==="climb"){this.mode="fall",this.fallT=0,this.slips++;for(let t of Be)this.eff[t].attached=!1,this.eff[t].anim=null;this.fallFrom={x:this.body.x,y:this.body.y},this.body.vy-=.6,this.queued=null,this.on("slip",{})}}recover(){let t=Math.max(0,this.history.length-3),e=this.history.length?this.history[t]:{assign:this.startAssign};this.history.length=t,this.assign={...e.assign},this.target=Ks(this.dims,this.wall,So(this.dims,this.assign,this.holds),{x:this.body.x,y:this.body.y,th:0}),this.mode="recover",this.fallT=0,["LH","RH","LF","RF"].forEach((s,r)=>{let o=this.eff[s],a=new A,c=new A;this.contactFor(s,a,c),o.anim={kind:"move",t:0,delay:.25+r*.22,dur:.7,from:o.p.clone(),to:a,toN:c,lift:.08,hold:this.assign[s],silent:r>1}}),this.grip=Math.max(this.grip,.72),this.rateCache=null,this.on("recover",{})}update(t){this.time+=t;let e=this.body;for(let f of Be){let m=this.eff[f],_=m.anim;if(!_)continue;_.t+=t;let p=le((_.t-_.delay)/_.dur,0,1);if(_.kind==="move"||_.kind==="reject"){if(_.kind==="move")m.p.lerpVectors(_.from,_.to,es(p)).addScaledVector(_.toN,Math.sin(Math.PI*p)*_.lift),we(f)&&(m.p.y+=Math.sin(Math.PI*p)*.03);else{let g=Math.sin(Math.PI*p);m.p.lerpVectors(_.from,_.to,g).addScaledVector(_.toN,g*_.lift)}p>=1&&(m.anim=null,_.kind==="move"?(m.attached=!0,m.n.copy(_.toN),this.rateCache=null,this.mode==="recover"?Be.every(g=>this.eff[g].attached)&&(this.mode="climb",this.on("recovered",{})):(this.moves++,this.history.push({assign:{...this.assign}}),we(f)?e.vy-=.22:e.vy+=.04,this.on("place",{limb:f,hold:_.hold,type:this.holds[_.hold].type,pos:m.p.clone()}),this.topId!=null&&this.assign.LH===this.topId&&this.assign.RH===this.topId&&!this.npc&&(this.mode="top",this.on("top",{})))):(m.attached=!0,this.rateCache=null),this.idleT=0)}else if(_.kind==="chalk"){let g=this.model?this.model.bagPoint(this._v):this._v.set(e.x,e.y,this.bodyZ(e.x,e.y)+.4),x=this._v2;this.contactFor(f,x,null);let M=.3,v=.7;if(p<M)m.p.lerpVectors(x,g,es(p/M));else if(p<v){let T=(p-M)/(v-M);m.p.copy(g).add(this._v2.set(Math.sin(T*18)*.02,Math.sin(T*9)*.015-.02,0)),_.dipped||(_.dipped=!0,this.on("chalkDip",{limb:f,pos:g.clone()}))}else this.contactFor(f,x,null),m.p.lerpVectors(g,x,es((p-v)/(1-v)));p>=1&&(m.anim=null,m.attached=!0,this.grip=Math.min(1,this.grip+.2),this.chalkBoost=1,this.rateCache=null,this.on("chalkDone",{limb:f,pos:m.p.clone()}))}}for(let f of Be){let m=this.eff[f];m.anim||(m.attached?this.contactFor(f,m.goal,null)&&m.p.lerp(m.goal,$n(t,.08)):(this.danglePos(f,m.goal),we(f)||m.goal.add(this._v2.set(0,-.06,-.12)),m.p.lerp(m.goal,$n(t,this.mode==="fall"?.12:.25))))}let n=this.target.x,s=this.target.y,r=this.target.th,o=6.2,a=.62;this.mode==="fall"&&(n=this.fallFrom.x,s=this.fallFrom.y-.45,r=0,o=4.2,a=.32,this.fallT+=t,this.fallT>1.9&&this.recover()),this.mode==="recover"&&(o=3.2,a=.9),this.mode==="top"&&(o=4.5,a=.8);let c=o*o*(n-e.x)-2*a*o*e.vx,l=o*o*(s-e.y)-2*a*o*e.vy,h=o*o*(r-e.th)-2*a*o*e.vth,u=Math.min(t,1/30);if(e.vx+=c*u,e.vy+=l*u,e.vth+=h*u,e.x+=e.vx*u,e.y+=e.vy*u,e.th+=e.vth*u,this.mode==="climb"&&!this.npc){if(!this.rateCache){let m=this.effectiveAssign();this.rateCache={r:Dh(this.dims,this.holds,m,this.target,0,this.pump)}}let f=this.rateCache.r;f<0&&(f*=1-.35*this.chalkBoost),this.grip=le(this.grip+f*t,0,1),this.gripRateNow=f,this.grip<=0&&this.slip()}else this.gripRateNow=0;if(this.chalkBoost=Math.max(0,this.chalkBoost-t/14),this.queued&&!this.isBusy()){let f=this.queued;this.queued=null,this.requestMove(f.limb,f.holdId)}if(this.idleT+=t,this.idleT>1.6){let f=this.eff.LH.p,m=this.eff.RH.p;this._v.set((f.x+m.x)/2,Math.max(f.y,m.y)+.35,(f.z+m.z)/2),this.focus.lerp(this._v,$n(t,1.5))}let d=this.npc?.22:.2+(1-this.grip)*.25;this.breath+=t*Math.PI*2*d,this.tremble=!this.npc&&this.mode==="climb"&&this.grip<.25?(.25-this.grip)*4:0,this.updateBack(t),this.updateRender(t)}updateBack(t){let e=this._v.set(0,0,0),n=0;for(let r of Be){if(this.assign[r]==null)continue;let o=this.holds[this.assign[r]];e.x+=o.n.x,e.y+=o.n.y,e.z+=o.n.z,n++}let s=this.wall.normal(this.body.x,this.body.y);e.x+=s.x*2,e.y+=s.y*2,e.z+=s.z*2,e.y*=.5,e.normalize(),this.back.lerp(e,$n(t,.6)).normalize()}updateRender(t){let e=this.pose,n=this.body,s=this.dims,r=n.x,o=n.y;this.tremble&&(r+=Math.sin(this.time*47)*.004*this.tremble,o+=Math.sin(this.time*39)*.003*this.tremble),e.pelvis.set(r,o,this.bodyZ(r,o)+s.hipZ);let a=n.th*.6;e.pelvisUp.set(-Math.sin(a),Math.cos(a),0);let c=Math.cos(n.th),l=Math.sin(n.th),h=r-l*s.ps,u=o+c*s.ps,d=this.bodyZ(h,u)+s.shoulderZ,f=e.pelvis.x+e.pelvisUp.x*.1,m=e.pelvis.y+e.pelvisUp.y*.1,_=e.pelvis.z;e.chestUp.set(h-f,u-m,d-_).normalize();let p=0;for(let g of["LH","RH"]){let x=this.eff[g].anim;x&&x.kind!=="chalk"&&(p+=-js(g)*.2*Math.sin(Math.PI*le((x.t-x.delay)/x.dur,0,1))),x&&x.kind==="chalk"&&(p+=js(g)*.25*Math.sin(Math.PI*le((x.t-x.delay)/x.dur,0,1)))}this.twist+=(p-this.twist)*$n(t,.15),e.twist=this.twist,e.breath=this.breath;for(let g of["LH","RH"]){let x=this.eff[g],M=e.hands[mf[g]];M.p.copy(x.p),M.n.copy(x.n),M.attached=x.attached,M.reaching=!!x.anim}for(let g of["LF","RF"]){let x=this.eff[g],M=e.feet[mf[g]];if(M.toe.copy(x.p),M.n.copy(x.n),M.attached=x.attached,x.attached||x.anim){let v=Lh(s,x.p,x.attached?x.n:this.back);M.ankle.set(v.x,v.y,v.z)}else M.ankle.copy(x.p).add(this._v2.set(0,.06,.12))}}reachStep(t,e){let n=JSON.stringify(this.assign)+(e||"");if(n!==this.reachKey){this.reachKey=n;let o=[],a=this.target.x,c=this.target.y;this.holds.forEach((l,h)=>{if(!(Math.hypot(l.x-a,l.y-(c+.3))>1.75))for(let u of Be)e&&u!==e||this.assign[u]!==h&&o.push([u,h])}),this.reach={jobs:o,i:0,map:new Map,done:!1}}let s=this.reach;if(!s||s.done)return s;let r=performance.now();for(;s.i<s.jobs.length&&performance.now()-r<t;){let[o,a]=s.jobs[s.i++];this.check(o,a).ok&&(s.map.has(a)||s.map.set(a,new Set),s.map.get(a).add(o))}return s.i>=s.jobs.length&&(s.done=!0),s}progress(){let t=this.holds[this.topId],e=Math.min(this.holds[this.startAssign.LH].y,this.holds[this.startAssign.RH].y),n=Math.max(this.eff.LH.p.y,this.eff.RH.p.y);return le((n-e)/(t.y-e),0,1)}};var En=new St;function Qn(i,{segs:t=20,color:e=16777215,capTop:n=!0,capBottom:s=!0,shape:r}={}){let o=t+1,a=[],c=[],l=[],h=typeof e=="function"?e:()=>e;for(let f=0;f<i.length;f++){let m=i[f],_=f/(i.length-1);for(let p=0;p<o;p++){let g=p/t*Math.PI*2,x=(m.cx||0)+Math.cos(g)*m.rx,M=(m.cz||0)+Math.sin(g)*m.rz,v=m.y;r&&([x,v,M]=r(x,v,M,_,g,m)),a.push(x,v,M),En.set(h(x,v,M,_,g)),c.push(En.r,En.g,En.b)}}for(let f=0;f<i.length-1;f++)for(let m=0;m<t;m++){let _=f*o+m,p=_+1,g=_+o,x=g+1;l.push(_,g,p,p,g,x)}let u=(f,m)=>{let _=i[f],p=a.length/3,g=_.cx||0,x=_.y+(m?.002:-.002),M=_.cz||0;r&&([g,x,M]=r(g,x,M,m?1:0,0,_)),a.push(g,x,M),En.set(h(g,x,M,m?1:0,0)),c.push(En.r,En.g,En.b);for(let v=0;v<t;v++){let T=f*o+v,w=T+1;m?l.push(T,p,w):l.push(T,w,p)}};n&&u(i.length-1,!0),s&&u(0,!1);let d=new ne;return d.setAttribute("position",new Nt(a,3)),d.setAttribute("color",new Nt(c,3)),d.setIndex(l),d.computeVertexNormals(),m1(d,i.length,o),d}function m1(i,t,e){let n=i.attributes.normal;for(let s=0;s<t;s++){let r=s*e,o=s*e+e-1,a=n.getX(r)+n.getX(o),c=n.getY(r)+n.getY(o),l=n.getZ(r)+n.getZ(o),h=Math.hypot(a,c,l)||1;n.setXYZ(r,a/h,c/h,l/h),n.setXYZ(o,a/h,c/h,l/h)}}var Qs=class{constructor({radial:t=12,rows:e=30,profile:n,color:s,flat:r=1}){this.radial=t,this.rows=e,this.profile=n,this.flat=r;let o=t+1,a=e*o;this.pos=new Float32Array(a*3),this.nor=new Float32Array(a*3);let c=new Float32Array(a*3),l=[];for(let u=0;u<e;u++){let d=u/(e-1);En.set(s(d));for(let f=0;f<o;f++){let m=(u*o+f)*3;c[m]=En.r,c[m+1]=En.g,c[m+2]=En.b}}for(let u=0;u<e-1;u++)for(let d=0;d<t;d++){let f=u*o+d,m=f+1,_=f+o,p=_+1;l.push(f,m,_,m,p,_)}let h=new ne;this.posAttr=new fe(this.pos,3).setUsage(Cc),this.norAttr=new fe(this.nor,3).setUsage(Cc),h.setAttribute("position",this.posAttr),h.setAttribute("normal",this.norAttr),h.setAttribute("color",new fe(c,3)),h.setIndex(l),h.boundingSphere=new Ln(new A,10),this.geometry=h,this._c=new A,this._t=new A,this._b=new A,this._n=new A,this._d1=new A,this._d2=new A,this._q0=new A,this._q2=new A,this.center=new A}update(t,e,n,s){let r=this._d1.subVectors(e,t),o=this._d2.subVectors(n,e),a=r.length(),c=o.length(),l=a+c||1;r.divideScalar(a||1),o.divideScalar(c||1);let h=this._b.crossVectors(r,o);h.lengthSq()<1e-6&&(h.crossVectors(r,s||new A(0,0,1)),h.lengthSq()<1e-6&&h.set(1,0,0)),h.normalize();let u=Math.min(.06,a*.3,c*.3),d=this._q0.copy(e).addScaledVector(r,-u),f=this._q2.copy(e).addScaledVector(o,u),m=(a-u)/l,_=(a+u)/l,p=this.radial+1,g=this._c,x=this._t,M=this._n;for(let v=0;v<this.rows;v++){let T=v/(this.rows-1),w=T*l;if(T<=m)g.copy(t).addScaledVector(r,w),x.copy(r);else if(T>=_)g.copy(e).addScaledVector(o,w-a),x.copy(o);else{let R=(T-m)/(_-m),D=1-R;g.set(0,0,0).addScaledVector(d,D*D).addScaledVector(e,2*D*R).addScaledVector(f,R*R),x.copy(r).multiplyScalar(D).addScaledVector(o,R).normalize()}M.crossVectors(h,x).normalize();let y=T*l<a?0:1,b=y===0?w/(a||1):(w-a)/(c||1),z=this.profile(T,y,b);for(let R=0;R<p;R++){let D=R/this.radial*Math.PI*2,O=Math.cos(D),Y=Math.sin(D),I=M.x*O+h.x*Y,Q=M.y*O+h.y*Y,P=M.z*O+h.z*Y,N=(v*p+R)*3,G=z*(1+(this.flat-1)*Y*Y);this.pos[N]=g.x+I*G,this.pos[N+1]=g.y+Q*G,this.pos[N+2]=g.z+P*G,this.nor[N]=I,this.nor[N+1]=Q,this.nor[N+2]=P}}this.center.copy(e),this.posAttr.needsUpdate=!0,this.norAttr.needsUpdate=!0}};function tr(i){return t=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<=i[e][0]){let[n,s]=i[e-1],[r,o]=i[e],a=(t-n)/(r-n),c=a*a*(3-2*a);return s+(o-s)*c}return i[i.length-1][1]}}function On(i,t,e,{repeat:n=!1,srgb:s=!0}={}){let r=document.createElement("canvas");r.width=i,r.height=t;let o=r.getContext("2d");e(o,i,t);let a=new Fr(r);return s&&(a.colorSpace=Ye),n&&(a.wrapS=a.wrapT=Rs),a.anisotropy=4,a}function gf(i=64,t=0,e="255,255,255"){return On(i,i,(n,s)=>{let r=n.createRadialGradient(s/2,s/2,s*t,s/2,s/2,s/2);r.addColorStop(0,`rgba(${e},1)`),r.addColorStop(1,`rgba(${e},0)`),n.fillStyle=r,n.fillRect(0,0,s,s)})}var Eo={a:{scale:1,skin:"#d9b498",top:"#6c6e4d",topStyle:"tank",bottom:"#46464b",bottomStyle:"crop",hair:"#4b3426",hairStyle:"pony",limb:1},b:{scale:1.06,skin:"#d2aa8c",top:"#c9bea7",topStyle:"tee",bottom:"#696849",bottomStyle:"shorts",hair:"#3d2b20",hairStyle:"short",limb:1.12},c:{scale:1.03,skin:"#c49b7d",top:"#8b9273",topStyle:"tee",bottom:"#4a4a4e",bottomStyle:"crop",hair:"#2a2420",hairStyle:"short",limb:1.08},d:{scale:.98,skin:"#e0bea4",top:"#a58f78",topStyle:"tank",bottom:"#59574f",bottomStyle:"crop",hair:"#6b4b34",hairStyle:"pony",limb:.97}},Fh="#575049",g1="#a8865f",x1="#b7ac8f",y1="#4c4843",_1="#3a3938",v1="#ab7a43",M1="#2c2b2b";function Oc(i,t){let e=[];for(let n=0;n<t;n++){let s=n/(t-1),r=i[0].y+(i[i.length-1].y-i[0].y)*s,o=0;for(;o<i.length-2&&i[o+1].y<r;)o++;let a=i[o],c=i[o+1],l=(r-a.y)/(c.y-a.y);l=l*l*(3-2*l)*.5+l*.5;let h=u=>(a[u]||0)+((c[u]||0)-(a[u]||0))*l;e.push({y:r,rx:h("rx"),rz:h("rz"),cx:h("cx"),cz:h("cz")})}return e}var ns=(i,t)=>i.map(e=>({y:e.y*t,rx:e.rx*t,rz:e.rz*t,cx:(e.cx||0)*t,cz:(e.cz||0)*t}));function xf(i,t,e,n,s,r,o){let a=new A().subVectors(t,i),c=a.length(),l=c>1e-6?a.divideScalar(c):a.set(0,-1,0);c=le(c,Math.abs(e-n)+.001,e+n-.001);let h=le((e*e+c*c-n*n)/(2*e*c),-1,1),u=Math.sqrt(1-h*h),d=s.clone().addScaledVector(l,-s.dot(l));d.lengthSq()<1e-8&&d.set(0,0,1),d.normalize(),r.copy(i).addScaledVector(l,e*h).addScaledVector(d,e*u),o.copy(i).addScaledVector(l,c)}var yf=new Kt;function Uc(i,t,e,n){return yf.makeBasis(i,t,e),n.setFromRotationMatrix(yf)}var er=class{constructor(t="a"){let e=Eo[t]||Eo.a;this.look=e;let n=this.S=e.scale;this.group=new xe,this.group.name="climber";let s=this.mat=new ce({vertexColors:!0,roughness:.82,metalness:0}),r=this.skinMat=new ce({vertexColors:!0,roughness:.62,metalness:0}),o=(Z,et=s,F=this.group)=>{let q=new Vt(Z,et);return q.castShadow=!0,q.receiveShadow=!0,F.add(q),q},a=e.skin;this.pelvisG=new xe,this.group.add(this.pelvisG);let l=ns(Oc([{y:-.168,rx:.02,rz:.02,cz:.004},{y:-.15,rx:.065,rz:.05,cz:.006},{y:-.12,rx:.115,rz:.08,cz:.012},{y:-.075,rx:.145,rz:.102,cz:.02},{y:-.03,rx:.152,rz:.104,cz:.016},{y:.03,rx:.145,rz:.096,cz:.006},{y:.09,rx:.124,rz:.084,cz:0},{y:.13,rx:.106,rz:.074,cz:0}],12),n);o(Qn(l,{segs:22,color:e.bottom}),s,this.pelvisG);let h=ns([{y:.035,rx:.152,rz:.104,cz:.008},{y:.045,rx:.156,rz:.108,cz:.008},{y:.095,rx:.144,rz:.098,cz:.002},{y:.105,rx:.14,rz:.095,cz:0}],n);o(Qn(h,{segs:26,capTop:!1,capBottom:!1,color:(Z,et)=>et<.044*n||et>.098*n?g1:Fh}),s,this.pelvisG);for(let Z of[-1,1]){let et=new qn(.032*n,.006*n,6,14,Math.PI),F=o(et,new ce({color:Fh,roughness:.9}),this.pelvisG);F.position.set(Z*.14*n,.035*n,-.02*n),F.rotation.set(Math.PI,Z*1.2,0)}let u=new xe;u.position.set(0,0,.142*n),u.rotation.x=.12,this.pelvisG.add(u);let d=o(new an(.052*n,.06*n,.12*n,18,1),new ce({color:x1,roughness:.95}),u);d.position.y=-.02*n;let f=o(new qn(.052*n,.008*n,8,20),new ce({color:y1,roughness:.9}),u);f.rotation.x=Math.PI/2,f.position.y=.04*n,o(new an(.006*n,.006*n,.07*n,6),new ce({color:"#8b7b62",roughness:.9}),u).position.set(.058*n,0,.01*n),this.hipLocal=[new A(-.085*n,-.05*n,.005*n),new A(.085*n,-.05*n,.005*n)],this.tieInLocal=new A(0,.02*n,-.12*n),this.bagLocal=new A(0,.07*n,.17*n),this.chestG=new xe,this.group.add(this.chestG);let _=[{y:-.08,rx:.128,rz:.09,cz:0},{y:0,rx:.117,rz:.084,cz:0},{y:.08,rx:.123,rz:.087,cz:-.004},{y:.16,rx:.136,rz:.094,cz:-.01},{y:.24,rx:.148,rz:.097,cz:-.012},{y:.3,rx:.157,rz:.091,cz:-.006},{y:.345,rx:.16,rz:.078,cz:.002},{y:.38,rx:.128,rz:.062,cz:.006},{y:.405,rx:.075,rz:.05,cz:.008},{y:.425,rx:.046,rz:.042,cz:.008}],p=(Z,et,F)=>{let q=le((F-Z)/(et-Z),0,1);return q*q*(3-2*q)},g=(Z,et,F)=>{et/=n,Z/=n,F/=n;let q=Math.abs(Z),k=1-p(.255,.285,et),ct=p(.042,.06,q)*(1-p(.09,.108,q))*(1-p(.412,.432,et)),it=Math.max(1-p(.285,.315,et),ct),ht=.034+Math.max(0,.355-et)*.95,wt=(1-p(ht-.014,ht+.014,q))*(1-p(.412,.432,et)),bt=p(-.03,.03,F);return Math.max(k,it+(wt-it)*bt)},x=(Z,et)=>1-p(.398,.41,et/n),M=e.topStyle==="tank"?g:x,v=new St(a),T=new St(e.top),w=new St,y=ns(Oc(_,34),n);if(e.topStyle==="tee")for(let Z of y)Z.y<.39*n&&(Z.rx+=.008*n,Z.rz+=.008*n);y[0].rx+=.012*n,y[0].rz+=.01*n,y[1].rx+=.008*n,y[1].rz+=.007*n,this.torso=o(Qn(y,{segs:44,color:(Z,et,F)=>w.copy(v).lerp(T,M(Z,et,F))}),s,this.chestG),this.shoulderLocal=[new A(-.163*n,.352*n,.006*n),new A(.163*n,.352*n,.006*n)];let b=e.topStyle==="tee"?e.top:a,z=(e.topStyle==="tee"?.0545:.0435)*n*e.limb;this.shoulderCaps=this.shoulderLocal.map(()=>{let Z=new wi(z,18,14);return vf(Z,b),o(Z,e.topStyle==="tee"?s:r)});let R=o(Qn(ns([{y:.38,rx:.05,rz:.047,cz:.012},{y:.43,rx:.046,rz:.045,cz:.012},{y:.49,rx:.044,rz:.043,cz:.008}],n),{segs:18,color:a,capTop:!1}),r,this.chestG);R.castShadow=!0,this.headG=new xe,this.headG.position.set(0,.468*n,.006*n),this.chestG.add(this.headG);let O=ns(Oc([{y:-.012,rx:.02,rz:.025,cz:-.05},{y:0,rx:.044,rz:.055,cz:-.032},{y:.025,rx:.06,rz:.075,cz:-.016},{y:.06,rx:.07,rz:.09,cz:-.004},{y:.1,rx:.075,rz:.097,cz:.004},{y:.14,rx:.077,rz:.098,cz:.008},{y:.175,rx:.071,rz:.088,cz:.01},{y:.2,rx:.055,rz:.069,cz:.01},{y:.216,rx:.03,rz:.04,cz:.01},{y:.222,rx:.008,rz:.01,cz:.01}],22),n);o(Qn(O,{segs:28,color:a,shape:(Z,et,F)=>{let q=et/n,k=Z/n;if(F<0){F*=.94;let ct=Math.exp(-(((q-.112)/.018)**2))*Math.exp(-(((Math.abs(k)-.031)/.02)**2));F+=ct*.006*n}return[Z,et,F]}}),r,this.headG);let I=ns([{y:.07,rx:.002,rz:.003,cz:-.103},{y:.074,rx:.012,rz:.012,cz:-.1},{y:.09,rx:.01,rz:.01,cz:-.098},{y:.115,rx:.006,rz:.006,cz:-.094},{y:.122,rx:.002,rz:.002,cz:-.092}],n);o(Qn(I,{segs:10,color:a}),r,this.headG);for(let Z of[-1,1]){let et=o(new wi(.02*n,10,8),r,this.headG);vf(et.geometry,a),et.position.set(Z*.074*n,.095*n,.012*n),et.scale.set(.45,1.2,.8)}let Q=new ce({vertexColors:!0,roughness:.74,side:Re}),P=e.hairStyle==="pony";if(o(b1(O,n,P?{front:.172,side:.112,back:.028,puff:0,tousle:0}:{front:.176,side:.128,back:.05,puff:.006,tousle:.008},e.hair),Q,this.headG),this.pony=null,e.hairStyle==="pony"){let Z=o(new qn(.018*n,.006*n,6,12),new ce({color:"#2f2d2b",roughness:.8}),this.headG);Z.position.set(0,.135*n,.103*n),Z.rotation.x=.9;let et=new Qs({radial:10,rows:16,color:()=>e.hair,profile:tr([[0,.022*n],[.25,.03*n],[.6,.026*n],[.9,.014*n],[1,.004*n]]),flat:.75});this.ponyMesh=o(et.geometry,Q),this.ponyMesh.frustumCulled=!1,this.pony={tube:et,baseLocal:new A(0,.132*n,.112*n),base:new A,mid:new A,tip:new A,pMid:new A,pTip:new A,init:!1}}let N=e.limb,G=tr([[0,.043],[.14,.046],[.5,.04],[.88,.034],[1,.032]]),B=tr([[0,.032],[.18,.036],[.55,.03],[1,.022]]),V=e.topStyle==="tee";this.arms=[0,1].map(()=>{let Z=new Qs({radial:12,rows:28,profile:(F,q,k)=>n*N*(q===0?G(k)+(V&&k<.42?.011:0):B(k)),color:F=>V&&F<.2?e.top:a}),et=o(Z.geometry,r);return et.frustumCulled=!1,Z}),this.upperArm=.29*n,this.foreArm=.32*n,this.wristAt=.235*n,this.hands=[-1,1].map(Z=>{let et=E1(n*Math.sqrt(N)*1.12,a,Z),F=o(et,r);return F.morphTargetInfluences=[0],F});let j=tr([[0,.082],[.2,.077],[.6,.064],[1,.05]]),lt=tr([[0,.05],[.25,.053],[.6,.042],[1,.03]]),ut=e.bottomStyle==="crop",W=.43+.42;this.legs=[0,1].map(()=>{let Z=new Qs({radial:14,rows:32,profile:(F,q,k)=>{let ct=q===0?j(k):lt(k),it=0;return ut?it=q===0||k<.58?.009:0:it=q===0&&k<.8?.016+(k>.6?(k-.6)*.03:0):0,n*Math.sqrt(N)*(ct+it)},color:F=>{let q=F*W;return ut?q<.6757?e.bottom:a:q<.34615?e.bottom:a}}),et=o(Z.geometry,s);return et.frustumCulled=!1,Z}),this.thigh=.43*n,this.shin=.42*n,this.legLoops=[0,1].map(()=>o(new qn(.088*n*Math.sqrt(N),.011*n,6,22),new ce({color:Fh,roughness:.9}))),this.shoes=[-1,1].map(()=>{let Z=new xe;this.group.add(Z);let et=T1(n),F=o(et,s,Z);return F.rotation.x=Math.atan2(.064,.178),Z}),this._v=Array.from({length:12},()=>new A),this._q=new Xe,this._headQ=new Xe,this.shoulders=[new A,new A],this.hips=[new A,new A],this.elbows=[new A,new A],this.knees=[new A,new A],this.wrists=[new A,new A],this.handEnds=[new A,new A],this.ankles=[new A,new A],this.curl=[.3,.3],this._headM=new Kt}tieIn(t){return t.copy(this.tieInLocal).applyMatrix4(this.pelvisG.matrix)}bagPoint(t){return t.copy(this.bagLocal).applyMatrix4(this.pelvisG.matrix)}update(t,e){let n=this.S,[s,r,o,a,c,l,h,u,d,f,m]=this._v;r.copy(t.pelvisUp).normalize(),o.copy(t.back).addScaledVector(r,-t.back.dot(r)).normalize(),s.crossVectors(r,o).normalize(),Uc(s,r,o,this.pelvisG.quaternion),this.pelvisG.position.copy(t.pelvis),this.pelvisG.updateMatrix(),c.copy(t.chestUp).normalize(),l.copy(t.back).addScaledVector(c,-t.back.dot(c)).normalize(),a.crossVectors(c,l).normalize(),Uc(a,c,l,this.chestG.quaternion),t.twist&&this.chestG.quaternion.multiply(this._q.setFromAxisAngle(h.set(0,1,0),t.twist)),this.chestG.position.copy(t.pelvis).addScaledVector(r,.1*n);let _=Math.sin(t.breath||0);this.chestG.scale.set(1+.008*_,1+.004*_,1+.014*_),this.chestG.updateMatrix();for(let p=0;p<2;p++){let g=p===0?-1:1,x=t.hands[p],M=this.shoulders[p].copy(this.shoulderLocal[p]).applyMatrix4(this.chestG.matrix),v=le((M.y-x.p.y)/.4,-1,1);d.copy(a).multiplyScalar(g*(.75-.35*Math.max(0,v))).addScaledVector(c,-.55+.9*Math.max(0,v)).addScaledVector(l,.55+.3*Math.max(0,v)),t.elbowPole&&(d.copy(t.elbowPole).x*=g),xf(M,x.p,this.upperArm,this.foreArm,d,this.elbows[p],this.handEnds[p]);let T=h.subVectors(this.handEnds[p],this.elbows[p]).normalize();this.wrists[p].copy(this.elbows[p]).addScaledVector(T,this.wristAt),this.arms[p].update(M,this.elbows[p],this.wrists[p],l);let w=u.subVectors(this.elbows[p],M).normalize();this.shoulderCaps[p].position.copy(M).addScaledVector(w,.003*n);let y=this.hands[p],b=u.copy(T);x.attached&&b.lerp(h.set(0,1,0),.35).normalize();let z=f.copy(x.attached?x.n:l);z.addScaledVector(b,-z.dot(b)).normalize();let R=m.crossVectors(b,z).normalize();Uc(R,b,z,y.quaternion),y.position.copy(this.wrists[p]);let D=x.attached?1:x.reaching?.1:.35;this.curl[p]+=(D-this.curl[p])*Math.min(1,e*10),y.morphTargetInfluences[0]=this.curl[p]}for(let p=0;p<2;p++){let g=p===0?-1:1,x=t.feet[p],M=this.hips[p].copy(this.hipLocal[p]).applyMatrix4(this.pelvisG.matrix);d.copy(s).multiplyScalar(g*.6).addScaledVector(o,1).addScaledVector(r,.08),t.kneePole&&(d.copy(t.kneePole).x*=g),xf(M,x.ankle,this.thigh,this.shin,d,this.knees[p],this.ankles[p]),this.legs[p].update(M,this.knees[p],this.ankles[p],o);let v=this.legLoops[p],T=h.subVectors(this.knees[p],M).normalize();v.position.copy(M).addScaledVector(T,.075*n),v.quaternion.setFromUnitVectors(u.set(0,0,1),T);let w=this.shoes[p],y=h.subVectors(x.toe,this.ankles[p]);y.lengthSq()<1e-6&&y.set(0,-.3,-1),y.normalize();let b=u.set(0,1,0).addScaledVector(y,-y.y).normalize(),z=f.copy(y).negate(),R=m.crossVectors(b,z).normalize();b.crossVectors(z,R).normalize(),Uc(R,b,z,w.quaternion),w.position.copy(this.ankles[p])}if(t.look){let p=h.copy(this.headG.position).applyMatrix4(this.chestG.matrix),g=u.subVectors(t.look,p).applyQuaternion(this._q.copy(this.chestG.quaternion).invert()),x=le(-Math.atan2(g.x,-g.z),-.9,.9),M=le(Math.atan2(g.y,Math.hypot(g.x,g.z)),-.45,.55),v=new Mn(M,x,0,"YXZ");this._headQ.setFromEuler(v),this.headG.quaternion.slerp(this._headQ,Math.min(1,e*3.5))}if(this.pony){let p=this.pony;this.headG.updateMatrix();let g=this._headM.multiplyMatrices(this.chestG.matrix,this.headG.matrix);p.base.copy(p.baseLocal).applyMatrix4(g);let x=h.set(0,.1*n,0).applyMatrix4(g);p.init||(p.mid.copy(p.base).add(u.set(0,-.08,.05)),p.tip.copy(p.mid).add(u.set(0,-.12,.01)),p.pMid.copy(p.mid),p.pTip.copy(p.tip),p.init=!0);let M=Math.min(e,1/30);for(let[v,T]of[[p.mid,p.pMid],[p.tip,p.pTip]]){let w=(v.x-T.x)*.93,y=(v.y-T.y)*.93,b=(v.z-T.z)*.93;T.copy(v),v.x+=w,v.y+=y-9.8*M*M,v.z+=b+.6*M*M}for(let v=0;v<3;v++){_f(p.base,p.mid,.09*n,!0),_f(p.mid,p.tip,.12*n,!1);for(let T of[p.mid,p.tip]){let w=u.subVectors(T,x);w.length()<.11*n&&T.copy(x).addScaledVector(w.normalize(),.11*n);let b=u.subVectors(T,this.chestG.position).dot(l);b<.07*n&&T.addScaledVector(l,.07*n-b)}}p.tube.update(p.base,p.mid,p.tip,l)}}},S1=new A;function _f(i,t,e,n){let s=S1.subVectors(t,i),r=s.length()||1e-6,o=(r-e)/r;n?t.addScaledVector(s,-o):(i.addScaledVector(s,o*.3),t.addScaledVector(s,-o*.7))}function vf(i,t){let e=new St(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=e.r,s[r*3+1]=e.g,s[r*3+2]=e.b;i.setAttribute("color",new fe(s,3))}function b1(i,t,e,n){let s=m=>{let _=0;for(;_<i.length-2&&i[_+1].y<m;)_++;let p=i[_],g=i[_+1],x=le((m-p.y)/(g.y-p.y),0,1);return{rx:p.rx+(g.rx-p.rx)*x,rz:p.rz+(g.rz-p.rz)*x,cz:p.cz+(g.cz-p.cz)*x}},r=i[i.length-1].y,o=22,a=40,c=a+1,l=[],h=[],u=[],d=new St(n);for(let m=0;m<o;m++){let _=m/(o-1);for(let p=0;p<c;p++){let g=p/a*Math.PI*2,x=-Math.sin(g),M=(x>0?e.side+(e.front-e.side)*Math.pow(x,1.4):e.side+(e.back-e.side)*Math.pow(-x,1.1))*t,v=r+.004*t-(r+.004*t-M)*Math.pow(_,.85),T=s(Math.min(v,r)),w=e.tousle?e.tousle*t*(.5+.5*Math.sin(g*9+_*7)*Math.cos(g*4-_*11))*(1-_*.6):0,y=1.065+e.puff*t/Math.max(T.rx,.01)*(1-_*.5),b=_>.92?1-(_-.92)*.25:1;l.push(Math.cos(g)*(T.rx*y+.003*t+w)*b,v+(m===0?.004*t:0),T.cz+Math.sin(g)*(T.rz*y+.004*t+w)*b);let z=.92+.08*Math.sin(g*14+_*3);h.push(d.r*z,d.g*z,d.b*z)}}for(let m=0;m<o-1;m++)for(let _=0;_<a;_++){let p=m*c+_,g=p+1,x=p+c,M=x+1;u.push(p,g,x,g,M,x)}let f=new ne;return f.setAttribute("position",new Nt(l,3)),f.setAttribute("color",new Nt(h,3)),f.setIndex(u),f.computeVertexNormals(),f}function E1(i,t,e){let s=ns(Oc([{y:0,rx:.024,rz:.017},{y:.03,rx:.035,rz:.019},{y:.07,rx:.041,rz:.016},{y:.1,rx:.039,rz:.014},{y:.13,rx:.034,rz:.012},{y:.152,rx:.024,rz:.009},{y:.162,rx:.008,rz:.005}],12),i),r=c=>(l,h,u)=>{let d=h/i;if(d>.015&&d<.07&&l*-e>0){let m=Math.sin((d-.015)/.055*Math.PI);l+=-e*.012*i*m,u-=.006*i*m}let f=.075*i;if(h>f){let m=c*((h-f)/(.09*i))*1.4,_=h-f,p=f+_*Math.cos(m)+u*Math.sin(m),g=u*Math.cos(m)-_*Math.sin(m);return[l,p,g]}return[l,h,u]},o=Qn(s,{segs:14,color:t,shape:r(.15)}),a=Qn(s,{segs:14,color:t,shape:r(1)});return o.morphAttributes.position=[a.attributes.position],o.morphAttributes.normal=[a.attributes.normal],o}function T1(i){let t=[{f:-.078,rx:.02,ry:.025,cy:-.035},{f:-.068,rx:.031,ry:.042,cy:-.031},{f:-.04,rx:.037,ry:.052,cy:-.026},{f:0,rx:.039,ry:.05,cy:-.028},{f:.05,rx:.043,ry:.039,cy:-.04},{f:.1,rx:.042,ry:.031,cy:-.05},{f:.14,rx:.034,ry:.023,cy:-.058},{f:.163,rx:.021,ry:.015,cy:-.062},{f:.176,rx:.007,ry:.006,cy:-.064}],e=t.map(s=>({y:s.f*i,rx:s.rx*i,rz:s.ry*i,cz:s.cy*i})),n=Qn(e,{segs:18,color:(s,r,o)=>{let a=r/i,c=o/i,l=t.reduce((u,d)=>Math.abs(d.f-a)<Math.abs(u.f-a)?d:u,t[0]),h=(c-l.cy)/l.ry;return h<-.45||a>.15?v1:a>.02&&a<.07&&h>.55?M1:_1}});return n.rotateX(-Math.PI/2),n}function bf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ne;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Mf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let m=Mf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function Mf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new fe(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){let _=h.getComponent(d,m);a.setComponent(d+u,m,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Ef(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),c=[],l=new Map,h=[],u=["getX","getY","getZ","getW"],d=t*.5,f=Math.log10(1/t),m=Math.pow(10,f),_=d*m;for(let g=0;g<r;g++){let x=n?n.getX(g):g,M="";for(let v=0,T=a.length;v<T;v++){let w=a[v],y=i.getAttribute(w),b=y.itemSize;for(let z=0;z<b;z++)M+=`${Math.trunc(y[u[z]](x)*m+_)},`}M in e?h.push(e[M]):(c.push(x),e[M]=o,h.push(o),o++)}let p=i.clone();for(let g in i.attributes)p.setAttribute(g,Sf(i.attributes[g],c,l));for(let g in i.morphAttributes)p.morphAttributes[g]=i.morphAttributes[g].map(x=>Sf(x,c,l));return p.setIndex(h),p}function Sf(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?e.get(s):void 0;if(o===void 0){let c=new s.array.constructor(t.length*r);for(let l=0;l<t.length;l++)for(let h=0;h<r;h++)c[l*r+h]=s.array[t[l]*r+h];o=n?new s.constructor(c,r,s.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&e.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var Oh={jug:(i,t,e)=>{let n=1,s=.72,r=.72,o=i*n,a=t*s,c=e*r;if(a>.1&&(c+=(a-.1)*.45),a>.38&&(a=.38+(a-.38)*.25),a>.2&&c>.15){let l=Math.max(0,.35-Math.abs(o)*.3);a-=l*.35*(c-.15)}return[o,a,c]},top:(i,t,e)=>Oh.jug(i,t,e),edge:(i,t,e)=>{let n=i,s=t*.34,r=e*.46;return s>.12&&(s=.12+(s-.12)*.2),[n,s,r]},crimp:(i,t,e)=>{let n=i,s=t*.26,r=e*.3;return s>.08&&(s=.08+(s-.08)*.15),[n,s,r]},sloper:(i,t,e)=>[i,t*.72,e*.36],pinch:(i,t,e)=>[i*.34,t,e*.62],pocket:(i,t,e)=>{let n=i,s=t*.8,r=e*.55,o=Math.hypot(n*.9,(s-.05)*1.1);return e>.1&&o<.48&&(r-=(.48-o)*1.2*e),[n,s,r]},foot:(i,t,e)=>[i,t*.78,e*.62]},Nh=new Map;function w1(i,t){let e=i+t;if(Nh.has(e))return Nh.get(e);let n=new hi(1,i==="foot"?1:2);n.deleteAttribute("normal"),n.deleteAttribute("uv");let s=Ef(n,1e-4),r=De(t*977+i.length*31),o=Array.from({length:6},()=>r()*Math.PI*2),a=i==="sloper"?.05:.1,c=s.attributes.position,l=Oh[i]||Oh.jug;for(let h=0;h<c.count;h++){let u=c.getX(h),d=c.getY(h),f=c.getZ(h),m=Math.sin(u*3.1+o[0])*Math.sin(d*2.7+o[1])+Math.sin(f*3.7+o[2]+u*1.3)*.6+Math.sin(d*5.3+o[3])*.25,_=1+a*m*.6;u*=_,d*=_,f*=_;let[p,g,x]=l(u,d,f);x<0&&(x*=.05),c.setXYZ(h,p,g,x)}return s.computeVertexNormals(),Nh.set(e,s),s}var Uh=new Xe,Tf=new Xe,Bc=new Kt,wf=new A,Af=new A,Fi=new A,Hc=new A(0,0,1),is=new St,A1=new St("#f2efe9"),ss=new A,Rf=new A;function R1(i,t=Bc){wf.set(i.n.x,i.n.y,i.n.z).normalize(),Uh.setFromUnitVectors(Hc,wf),Tf.setFromAxisAngle(Hc,i.rot||0),Uh.multiply(Tf);let e=i.size*.5;return Af.set(e,e,e),Fi.set(i.x,i.y,i.z),t.compose(Fi,Uh,Af)}function nr(i,{colorOf:t,chalk:e=.6,rock:n=!1,seed:s=1}){let r=De(s),o=[],a=[],c=[],l=[],h=0;for(let m of i){let _=w1(m.type,(m.v||0)%4);R1(m,Bc);let p=new kt().getNormalMatrix(Bc),g=_.attributes.position,x=_.attributes.normal,M=new St(t(m)),v=.94+r()*.1,T=(m.chalk!=null?m.chalk:e)*(.7+r()*.5);for(let y=0;y<g.count;y++){Fi.set(g.getX(y),g.getY(y),g.getZ(y)).applyMatrix4(Bc),ss.set(x.getX(y),x.getY(y),x.getZ(y)).applyMatrix3(p).normalize(),o.push(Fi.x,Fi.y,Fi.z),a.push(ss.x,ss.y,ss.z);let b=Math.max(0,ss.y-.15)*1.3,z=g.getZ(y),R=Math.min(1,b*T*(.6+z*.6));if(n){let D=Math.sin(Fi.x*37+Fi.y*23)*.5+.5;is.copy(M).multiplyScalar(.92+D*.12)}else is.copy(M).multiplyScalar(v);z<.08&&is.multiplyScalar(.8),is.lerp(A1,R*.85),c.push(is.r,is.g,is.b)}let w=_.index;if(w)for(let y=0;y<w.count;y++)l.push(h+w.getX(y));else for(let y=0;y<g.count;y++)l.push(h+y);h+=g.count}let u=new ne;u.setAttribute("position",new Nt(o,3)),u.setAttribute("normal",new Nt(a,3)),u.setAttribute("color",new Nt(c,3)),u.setIndex(l);let d=new ce({vertexColors:!0,roughness:n?.95:.88,metalness:0}),f=new Vt(u,d);return f.castShadow=!0,f.receiveShadow=!0,f}function Bh(i,t){let e=new xe,n=new ce({color:t,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2}),s=new Le(.075,.018);for(let r of i){if(!r.start&&!r.finish)continue;let o=ss.set(r.n.x,r.n.y,r.n.z).normalize();for(let a of r.finish?[-1,1]:[1]){let c=new Vt(s,n),l=r.size*.5+.05;c.position.set(r.x+a*l,r.y-r.size*.35,r.z).addScaledVector(o,.006),c.quaternion.setFromUnitVectors(Hc,o),c.rotateZ(a*.18),c.receiveShadow=!0,e.add(c)}}return e}function Cf(i){let t=new xe,e=new on({color:"#f1eee8",transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),n=new Le(.06,.012);for(let s of i){if(s.type==="foot"&&!s.startFoot)continue;let r=ss.set(s.n.x,s.n.y,s.n.z).normalize(),o=new Vt(n,e);Rf.set(0,1,0).addScaledVector(r,-r.y).normalize(),o.position.set(s.x,s.y,s.z).addScaledVector(Rf,s.size*.45+.04).addScaledVector(r,.03),o.quaternion.setFromUnitVectors(Hc,r),o.rotateZ((s.rot||0)*.3),t.add(o)}return t}var To=new A;function Tn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;To.copy(t),To[n]=0,To.normalize();let l=.5*o/(o+a),h=1-To.angleTo(i)/c;return Math.sign(To[e])===1?h*l:a/(o+a)+l+l*(1-h)}var rs=class i extends _e{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new A,l=new A,h=new A(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,_=new A,p=.5/o;for(let g=0,x=0;g<u.length;g+=3,x+=2)switch(c.fromArray(u,g),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),u[g+0]=h.x*Math.sign(c.x)+l.x*r,u[g+1]=h.y*Math.sign(c.y)+l.y*r,u[g+2]=h.z*Math.sign(c.z)+l.z*r,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/m)){case 0:_.set(1,0,0),f[x+0]=Tn(_,l,"z","y",r,n),f[x+1]=1-Tn(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),f[x+0]=1-Tn(_,l,"z","y",r,n),f[x+1]=1-Tn(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),f[x+0]=1-Tn(_,l,"x","z",r,t),f[x+1]=Tn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),f[x+0]=1-Tn(_,l,"x","z",r,t),f[x+1]=1-Tn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),f[x+0]=1-Tn(_,l,"x","y",r,t),f[x+1]=1-Tn(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),f[x+0]=Tn(_,l,"x","y",r,t),f[x+1]=1-Tn(_,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var zf="#b48a62",C1="#8f6c4b",z1=["#d2c5b0","#dbd0bd","#a9b0ae","#beb5a8"];function I1(i,t,e,n,s,r=9e3,o=1){let a=De(o);i.fillStyle=n,i.fillRect(0,0,t,e);for(let c=0;c<r;c++){let l=a()<.5?0:255;i.fillStyle=`rgba(${l},${l},${l},${a()*s})`;let h=1+a()*2;i.fillRect(a()*t,a()*e,h,h)}}function If(i){let t=new xe;t.name="gym";let e=F=>new ce({roughness:.9,metalness:0,...F}),n=(F,q,k=0,ct=0,it=0,{cast:ht=!1,receive:wt=!0}={})=>{let bt=new Vt(F,q);return bt.position.set(k,ct,it),bt.castShadow=ht,bt.receiveShadow=wt,t.add(bt),bt},s=On(512,512,(F,q,k)=>{I1(F,q,k,"#ffffff",.05,14e3,3);for(let ct=0;ct<8;ct++)for(let it=0;it<8;it++){let ht=(it+ct%2*.5+.25)*(q/8),wt=(ct+.5)*(k/8);F.fillStyle="rgba(95,88,80,0.55)",F.beginPath(),F.arc(ht,wt,3.2,0,Math.PI*2),F.fill(),F.fillStyle="rgba(255,255,255,0.25)",F.beginPath(),F.arc(ht+.8,wt+1,1.2,0,Math.PI*2),F.fill()}F.fillStyle="rgba(70,60,50,0.12)",F.fillRect(0,0,q,1.5),F.fillRect(0,0,1.5,k)},{repeat:!0});{let F=[],q=[],k=[],ct=[],it=new St;for(let bt of i.tris){let{p:Xt,q:Bt,r:oe}=bt;(Bt.x-Xt.x)*(oe.y-Xt.y)-(Bt.y-Xt.y)*(oe.x-Xt.x)<0&&([Bt,oe]=[oe,Bt]),it.set(z1[bt.tone]);for(let Ce of[Xt,Bt,oe])F.push(Ce.x,Ce.y,Ce.z),q.push(bt.n.x,bt.n.y,bt.n.z),k.push(it.r,it.g,it.b),ct.push(Ce.x/1.6,Ce.y/1.6)}let ht=new ne;ht.setAttribute("position",new Nt(F,3)),ht.setAttribute("normal",new Nt(q,3)),ht.setAttribute("color",new Nt(k,3)),ht.setAttribute("uv",new Nt(ct,2)),n(ht,e({vertexColors:!0,map:s,roughness:.93}));let wt=i.z(0,i.top-.01);n(new _e(22.4,.12,wt+1.2),e({color:zf}),0,i.top+.06,(wt-1.2)/2+.02),n(new Le(22.4,4.4),e({color:"#e5ded3"}),0,i.top+2.2,-1)}let r=On(1024,1024,(F,q,k)=>{let ct=De(5);F.fillStyle="#cbc3b8",F.fillRect(0,0,q,k);for(let it=0;it<70;it++){let ht=ct()*q,wt=ct()*k,bt=60+ct()*200,Xt=F.createRadialGradient(ht,wt,0,ht,wt,bt),Bt=ct()<.5?"150,140,128":"230,225,218";Xt.addColorStop(0,`rgba(${Bt},0.10)`),Xt.addColorStop(1,`rgba(${Bt},0)`),F.fillStyle=Xt,F.fillRect(0,0,q,k)}for(let it=0;it<2e4;it++){let ht=ct()<.5?90:245;F.fillStyle=`rgba(${ht},${ht-4},${ht-8},${ct()*.12})`,F.fillRect(ct()*q,ct()*k,1.5,1.5)}F.strokeStyle="rgba(80,70,60,0.18)",F.lineWidth=2,F.strokeRect(0,0,q,k)},{repeat:!0});r.repeat.set(6,5);let o=n(new Le(26,22),e({map:r,roughness:.88}),0,0,9);o.rotation.x=-Math.PI/2;let a=e({color:"#4e5863",roughness:.97}),c=e({color:"#535e69",roughness:.97});for(let F=0;F<6;F++){let k=-9.08+F*3.64+.01,ct=n(new rs(3.64-.04,.3,2.3,3,.06),F%2?c:a,k,.15,1.2,{receive:!0});ct.receiveShadow=!0}let l=e({color:"#e6dfd4",roughness:.95}),h=On(512,512,(F,q,k)=>{let ct=F.createLinearGradient(0,k,0,0);ct.addColorStop(0,"#e8ebe4"),ct.addColorStop(.35,"#f1f2ee"),ct.addColorStop(1,"#e3eaee"),F.fillStyle=ct,F.fillRect(0,0,q,k);let it=De(9);for(let ht=0;ht<26;ht++){let wt=it()*q,bt=k*(.18+it()*.3),Xt=20+it()*40;F.fillStyle=`rgba(${140+it()*20},${150+it()*20},${130+it()*10},0.35)`,F.beginPath(),F.moveTo(wt,k-bt),F.lineTo(wt-Xt,k),F.lineTo(wt+Xt,k),F.fill()}}),u=new on({map:h}),d=n(new Le(18,9.2),u,-11.05,1.1+4.6,8);d.rotation.y=Math.PI/2,n(new _e(.4,1.1,18.4),l,-11.2,.55,8);let f=e({color:"#55534f",roughness:.7,metalness:.1});for(let F=-1;F<=17.01;F+=2.25)n(new _e(.08,9.2,.07),f,-10.98,5.7,F);for(let F of[1.12,4.2,7.25,10.25])n(new _e(.08,.07,18.2),f,-10.98,F,8);let m=On(512,128,(F,q,k)=>{let ct=De(12);for(let it=0;it<32;it++){let ht=.88+ct()*.18;F.fillStyle=`rgb(${180*ht},${140*ht},${100*ht})`,F.fillRect(it*16,0,14,k),F.fillStyle="rgba(40,30,20,0.55)",F.fillRect(it*16+14,0,2,k)}},{repeat:!0});m.repeat.set(5,1);let _=n(new Le(18,10.2),e({map:m,roughness:.85}),11,5.1,8);_.rotation.y=-Math.PI/2;let p=n(new Le(22.4,10.2),l,0,5.1,18.5);p.rotation.y=Math.PI;let g=10.25,x=13.6,M=-1.05,v=18.5,T=8.7,w=new on({color:"#f2f3ef",side:Re}),y=(F,q,k,ct)=>{let it=Math.hypot(q-F,ct-k),ht=new Le(22.4,it),wt=n(ht,w,0,(k+ct)/2,(F+q)/2);return wt.rotation.x=Math.PI/2-Math.atan2(ct-k,q-F),wt.receiveShadow=!1,{len:it,ang:Math.atan2(ct-k,q-F)}},b=y(M,T,g,x),z=y(v,T,g,x),R=e({color:zf,roughness:.78}),D=e({color:C1,roughness:.8});for(let F=-11;F<=11.01;F+=2.2){for(let[q,k,ct]of[[M,b.ang,b.len],[v,z.ang,z.len]]){let it=T,ht=n(new _e(.18,.42,ct),R,F,(g+x)/2-.22,(q+it)/2);ht.rotation.x=-k}n(new _e(.16,.3,v-M-.4),D,F,g-.1,(M+v)/2)}for(let F=1;F<5;F++){let q=F/5;for(let[k,ct]of[[M,g],[v,g]])n(new _e(22.4,.12,.14),R,0,ct+(x-ct)*q-.12,k+(T-k)*q)}n(new _e(22.4,.36,.26),R,0,x-.35,T);let O=new Os;O.moveTo(M,g),O.lineTo(T,x),O.lineTo(v,g),O.lineTo(M,g);let Y=new Jr(O),I=n(Y,new on({color:"#eef0ec",side:Re}),-11.05,0,0);I.rotation.y=-Math.PI/2;let Q=n(Y,e({color:"#e6dfd4",roughness:.95,side:Re}),11.05,0,0);Q.rotation.y=-Math.PI/2;let P=(F,q,k=1)=>{n(new rs(1*k,.55,1*k,2,.03),R,F,.275,q,{cast:!0}),n(new _e(.92*k,.04,.92*k),e({color:"#5e5446"}),F,.54,q),n(new an(.04,.06,1.9,7),e({color:"#6d5a45"}),F,1.45,q,{cast:!0});let ct=De(Math.floor(F*100+q)),it=[e({color:"#7f8f61",flatShading:!0}),e({color:"#6c7b52",flatShading:!0}),e({color:"#91a073",flatShading:!0})];for(let ht=0;ht<7;ht++){let wt=.35+ct()*.3,bt=n(new hi(wt,1),it[ht%3],F+(ct()-.5)*.9,2.1+ct()*1.3,q+(ct()-.5)*.9,{cast:!0});bt.scale.y=.85}};P(-10.1,4.2),P(-10.1,9.5,1.1),P(10.1,3.4);let N=(F,q,k=0)=>{let ct=n(new rs(2.2,.12,.55,2,.03),R,F,.45,q,{cast:!0});ct.rotation.y=k;for(let it of[-.9,.9]){let ht=n(new _e(.08,.4,.45),D,F+Math.cos(k)*it,.2,q-Math.sin(k)*it);ht.rotation.y=k}};N(8.4,5.2),N(-7.8,7.4);let G=On(256,320,(F,q,k)=>{F.fillStyle="#ece6db",F.fillRect(0,0,q,k),F.strokeStyle="#5b5752",F.lineWidth=5,F.lineJoin="round",F.beginPath(),F.moveTo(70,190),F.lineTo(118,128),F.lineTo(140,156),F.lineTo(158,134),F.lineTo(190,190),F.stroke()}),B=n(new _e(.06,1.7,1.35),e({color:"#3d3833"}),10.95,3.4,7.2),V=n(new Le(1.2,1.55),e({map:G,roughness:.9}),10.91,3.4,7.2);V.rotation.y=-Math.PI/2,B.receiveShadow=!0;for(let[F,q]of[[-6,6],[0,7],[6,6]])n(new an(.006,.006,1.8,4),f,F,g-1.1,q),n(new an(.12,.2,.22,16,1,!0),e({color:"#2f2f30",side:Re}),F,g-2,q);let j=220,lt=new Float32Array(j*3),ut=De(77);for(let F=0;F<j;F++)lt[F*3]=-10+ut()*20,lt[F*3+1]=ut()*9,lt[F*3+2]=.5+ut()*6;let W=new ne;W.setAttribute("position",new fe(lt,3));let Z=new Lr(W,new Ns({color:"#fffaf0",size:.018,transparent:!0,opacity:.45,depthWrite:!1}));t.add(Z),P1(t);function et(F,q){for(let k=0;k<j;k++)lt[k*3]+=Math.sin(q*.13+k)*.012*F,lt[k*3+1]+=(Math.sin(q*.07+k*1.7)*.02-.006)*F,lt[k*3+1]<.2&&(lt[k*3+1]=9);W.attributes.position.needsUpdate=!0}return{group:t,update:et,env:{background:"#e8e3db",fog:{color:"#e7e2da",near:20,far:70},hemi:{sky:"#f4f1ea",ground:"#b9a78e",intensity:.95},sun:{color:"#fff2de",intensity:2.3,dir:new A(-.42,.78,.48).normalize()},envIntensity:.38,exposure:1}}}function P1(i){let t=new Map;for(let e of[...i.children]){if(!e.isMesh||e.isInstancedMesh)continue;let n=e.material.uuid+(e.castShadow?"c":"")+(e.receiveShadow?"r":"");t.has(n)||t.set(n,[]),t.get(n).push(e)}for(let e of t.values()){if(e.length<2)continue;let n=e.map(a=>{a.updateMatrix();let c=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();c.applyMatrix4(a.matrix);for(let l of Object.keys(c.attributes))["position","normal","uv","color"].includes(l)||c.deleteAttribute(l);return c}),s=Object.keys(n[0].attributes).sort().join();if(!n.every(a=>Object.keys(a.attributes).sort().join()===s))continue;let r=bf(n,!1);if(!r)continue;let o=new Vt(r,e[0].material);o.castShadow=e[0].castShadow,o.receiveShadow=e[0].receiveShadow;for(let a of e)i.remove(a);i.add(o)}}function Hh(i,t,e){let n=new xe,s=new Vt(new rs(.32,.42,.22,2,.04),new ce({color:"#4c4d4f",roughness:.6}));s.castShadow=!0,n.add(s);let r=new Vt(new _e(.5,.6,.02),new ce({color:"#77797a",roughness:.6}));return r.position.z=-.12,n.add(r),n.position.set(i,t,e+.13),n}var hn=(i,t,e)=>{let n=le((e-i)/(t-i),0,1);return n*n*(3-2*n)};function Pf(i){let t=new xe;t.name="crag";let e=Kn(101),n=Kn(202),s=Kn(303),r=P=>new ce({roughness:.95,metalness:0,...P}),o=new St,a={gray:new St("#a39e95"),warm:new St("#b1a593"),cool:new St("#8f8c87"),streak:new St("#77736d"),lichen:new St("#8f977a"),olive:new St("#7c8462"),light:new St("#bdb7ab")};{let P=i.mesh,N=210,G=124,B=new Le(P.x1-P.x0,P.y1-P.y0,N,G);B.translate((P.x0+P.x1)/2,(P.y0+P.y1)/2,0);let V=B.attributes.position,j=new Float32Array(V.count*3);for(let k=0;k<V.count;k++){let ct=V.getX(k),it=V.getY(k),ht=i.z(ct,it);V.setZ(k,ht);let wt=$s(e,ct/3.5,it/3.5,3)*.5+.5;o.copy(a.gray).lerp(a.warm,hn(.45,.75,wt)).lerp(a.cool,hn(.5,.2,wt)*.7);let bt=hn(.35,.75,n(ct*2.2,it*.18)*.5+.5)*hn(13,6,it);o.lerp(a.streak,bt*.45);let Xt=hn(.62,.8,s(ct/1.2,it/1.2)*.5+.5);o.lerp(s(ct*3,it*3)>0?a.lichen:a.olive,Xt*.55);let Bt=(i.z(ct+.35,it)+i.z(ct-.35,it)+i.z(ct,it+.35)+i.z(ct,it-.35))/4,oe=le((ht-Bt)*6,-1,1);o.multiplyScalar(1+oe*.12),oe>.3&&o.lerp(a.light,(oe-.3)*.3),j[k*3]=o.r,j[k*3+1]=o.g,j[k*3+2]=o.b}B.setAttribute("color",new fe(j,3)),B.computeVertexNormals();let lt=On(256,256,(k,ct,it)=>{let ht=De(8);k.fillStyle="#808080",k.fillRect(0,0,ct,it);for(let wt=0;wt<14e3;wt++){let bt=ht()<.5?40+ht()*50:170+ht()*80;k.fillStyle=`rgba(${bt},${bt},${bt},${.25+ht()*.5})`;let Xt=.6+ht()*1.8;k.beginPath(),k.arc(ht()*ct,ht()*it,Xt,0,Math.PI*2),k.fill()}},{repeat:!0,srgb:!1});lt.channel=1;let ut=2048,W=1152,Z=On(ut,W,k=>{let ct=De(17);k.fillStyle="#ffffff",k.fillRect(0,0,ut,W);let it=ut/(P.x1-P.x0),ht=(wt,bt,Xt,Bt,oe,pe)=>{let Ce=wt,Te=bt,Ze=[[Ce,Te]];for(let Ae=0;Ae<Xt;Ae++)Ce+=Math.sin(Bt)*6+(ct()-.5)*oe,Te+=Math.cos(Bt)*6+(ct()-.5)*oe*.4,Bt+=(ct()-.5)*.25,Ze.push([Ce,Te]);k.lineCap="round",k.lineJoin="round",k.strokeStyle="rgba(255,255,255,0.22)",k.lineWidth=pe+1,k.beginPath(),Ze.forEach(([Ae,He],H)=>H?k.lineTo(Ae+1.2,He+1):k.moveTo(Ae+1.2,He+1)),k.stroke(),k.strokeStyle="rgba(70,64,58,0.36)",k.lineWidth=pe,k.beginPath(),Ze.forEach(([Ae,He],H)=>H?k.lineTo(Ae,He):k.moveTo(Ae,He)),k.stroke()};for(let wt=0;wt<12;wt++)ht(ct()*ut,ct()*W*.3,40+ct()*120,(ct()-.5)*.5,5,.9+ct()*1.1);for(let wt=0;wt<22;wt++)ht(ct()*ut,ct()*W,6+ct()*22,Math.PI/2+(ct()-.5)*.8,3,.6+ct()*.7);for(let wt=0;wt<5200;wt++){let bt=ct()*ut,Xt=ct()*W,Bt=.5+ct()*1.3,oe=ct();k.fillStyle=oe<.4?`rgba(120,130,95,${.12+ct()*.2})`:oe<.75?`rgba(255,255,250,${.2+ct()*.25})`:`rgba(70,66,60,${.1+ct()*.15})`,k.beginPath(),k.arc(bt,Xt,Bt,0,Math.PI*2),k.fill()}}),et=B.attributes.uv,F=new Float32Array(et.count*2);for(let k=0;k<et.count;k++)et.setXY(k,(V.getX(k)-P.x0)/(P.x1-P.x0),(V.getY(k)-P.y0)/(P.y1-P.y0)),F[k*2]=V.getX(k)/.9,F[k*2+1]=V.getY(k)/.9;B.setAttribute("uv1",new fe(F,2));let q=new Vt(B,r({vertexColors:!0,map:Z,bumpMap:lt,bumpScale:1.6,side:Re}));q.receiveShadow=!0,q.castShadow=!0,t.add(q)}let c=r({vertexColors:!0,flatShading:!0}),l=(P,N,G,B,V,j,lt,ut=3)=>{let W=new hi(1,ut),Z=W.attributes.position,et=Kn(lt),F=new Float32Array(Z.count*3);for(let k=0;k<Z.count;k++){let ct=Z.getX(k),it=Z.getY(k),ht=Z.getZ(k),wt=1+.18*et(ct*1.7+ht,it*1.7)+.07*et(ct*5,it*5+ht*3);Z.setXYZ(k,ct*wt*B+P,it*wt*V+N,ht*wt*j+G);let bt=et(ct*3,ht*3)*.5+.5;o.copy(a.gray).lerp(a.cool,bt*.6),it>.5&&o.lerp(a.olive,hn(.5,.95,it)*.5),F[k*3]=o.r,F[k*3+1]=o.g,F[k*3+2]=o.b}W.setAttribute("color",new fe(F,3)),W.computeVertexNormals();let q=new Vt(W,c);return q.castShadow=!0,q.receiveShadow=!0,t.add(q),q};l(9,-14,-12,17,27,11,5,4),l(-6,-24,-14,9,24,10,6),l(25,-10,-8,10,20,9,7);let h=De(44);for(let P=0;P<9;P++){let N=-4+h()*24,G=2.5+h()*6,B=.3+h()*.8;l(N,B*.3,G,B*1.3,B*.8,B,50+P,2)}let u=(P,N)=>{let G=.12*e(P/3,N/3)+.05*n(P,N);return G-=Math.max(0,N-8.5)**2*.9,G-=Math.max(0,-4.6-P)**2*.7,G-=Math.max(0,P-21)**2*.5,G};{let P=new Le(42,24,120,70);P.rotateX(-Math.PI/2),P.translate(5,0,9.5);let N=P.attributes.position,G=new Float32Array(N.count*3),B=new St("#7f8458"),V=new St("#a29773"),j=new St("#8c7c63"),lt=new St("#6a7449");for(let W=0;W<N.count;W++){let Z=N.getX(W),et=N.getZ(W),F=u(Z,et);N.setY(W,F);let q=s(Z/2.5,et/2.5)*.5+.5;o.copy(B).lerp(V,hn(.4,.8,q)).lerp(lt,hn(.35,.1,q)*.6),et<1.6&&o.lerp(j,hn(1.6,.2,et)*.7),F<-.6&&o.lerp(j,.4),G[W*3]=o.r,G[W*3+1]=o.g,G[W*3+2]=o.b}P.setAttribute("color",new fe(G,3)),P.computeVertexNormals();let ut=new Vt(P,r({vertexColors:!0}));ut.receiveShadow=!0,t.add(ut)}let d={x:-390,z:-430},f=(P,N)=>{let G=Math.hypot((P-d.x)*.9,N-d.z),B=-95+Math.max(0,G-200)*.27+22*$s(n,P/160,N/160,3)*hn(195,320,G);B+=Math.max(0,G-640)*.55;let V=Math.hypot(P-6,N+2);return B-=30*hn(140,25,V),B};{let G=new Le(1800,1800,150,150);G.rotateX(-Math.PI/2),G.translate(-350,0,-380);let B=G.attributes.position,V=new Float32Array(B.count*3),j=new St("#5f6a49"),lt=new St("#87895f"),ut=new St("#9b927a"),W=new St("#8e8b84");for(let Z=0;Z<B.count;Z++){let et=B.getX(Z),F=B.getZ(Z),q=f(et,F);B.setY(Z,q);let k=e(et/90,F/90)*.5+.5;o.copy(j).lerp(lt,hn(.62,.85,k)*.6),o.lerp(ut,hn(-84,-92,q)),o.lerp(W,hn(90,170,q)*.7),V[Z*3]=o.r,V[Z*3+1]=o.g,V[Z*3+2]=o.b}G.setAttribute("color",new fe(V,3)),G.computeVertexNormals(),t.add(new Vt(G,r({vertexColors:!0})))}{let P=new Or(330,64);P.rotateX(-Math.PI/2);let N=new Vt(P,new ce({color:"#7f98a1",roughness:.32,metalness:0,envMapIntensity:.35}));N.position.set(d.x,-92,d.z),N.scale.set(1.15,1,1),t.add(N)}let m=(()=>{let P=[],N=new an(.04,.07,.5,5);N.translate(0,.25,0),P.push([N,"#5a4a3a"]);let G=[[.42,.62,.36],[.31,.52,.68],[.17,.42,.98]];for(let[ut,W,Z]of G){let et=new Br(ut,W,6,1,!0);et.translate(0,Z,0),P.push([et,"#ffffff"])}let B=[],V=[],j=new St;for(let[ut,W]of P){let et=ut.toNonIndexed().attributes.position;j.set(W);for(let F=0;F<et.count;F++){B.push(et.getX(F),et.getY(F),et.getZ(F));let q=W==="#ffffff"?.85+.15*(et.getY(F)%.3)/.3:1;V.push(j.r*q,j.g*q,j.b*q)}}let lt=new ne;return lt.setAttribute("position",new Nt(B,3)),lt.setAttribute("color",new Nt(V,3)),lt.computeVertexNormals(),lt})(),_=r({vertexColors:!0,flatShading:!0,roughness:.9}),p=["#5b6745","#66724c","#4f5b3e","#707b52","#58653f"].map(P=>new St(P)),g=(P,N)=>{let G=new Yi(m,_,P.length),B=new Kt,V=new Xe,j=new A,lt=new A;return P.forEach((ut,W)=>{V.setFromAxisAngle(new A(0,1,0),ut.r),j.set(ut.s*.9,ut.s,ut.s*.9),B.compose(lt.set(ut.x,ut.y,ut.z),V,j),G.setMatrixAt(W,B),G.setColorAt(W,p[W%p.length])}),G.castShadow=N,G.receiveShadow=!0,t.add(G),G},x=De(71),M=[],v=matchMedia("(pointer: coarse)").matches?900:1400;for(let P=0;P<6e3&&M.length<v;P++){let N=-1100+x()*1500,G=-1150+x()*1250;if(Math.hypot(N-6,G+2)<60)continue;let B=f(N,G);B<-86||B>140||e(N/70,G/70)>.45||M.push({x:N,y:B-.5,z:G,s:9+x()*9,r:x()*6})}g(M,!1);let T=[],w=[[-7.5,4],[-9,7],[-10.5,2],[-8.2,-2],[-12,-5],[-6.8,9.5],[21.5,5],[23,1.5],[24,8],[19.5,10.5],[-2,13.5],[4,12.8],[12,13.2],[16,12.4]];for(let[P,N]of w)T.push({x:P,y:u(P,N)-.2,z:N,s:5+x()*4.5,r:x()*6});for(let P=0;P<9;P++){let N=-2+x()*22,G=-6-x()*8;T.push({x:N,y:12.2+x()*.5,z:G,s:4+x()*4,r:x()*6})}for(let P=0;P<40;P++){let N=-14-x()*60,G=-20+x()*50,B=Math.min(f(N,G),u(N,G));T.push({x:N,y:B-.3,z:G,s:6+x()*6,r:x()*6})}g(T,!0);let y=(P,N,G,B,V,j=-3,lt=-.05)=>{let ut=Kn(V),W=220,Z=[],et=[];for(let k=0;k<=W;k++){let ct=j+(lt-j)*(k/W),it=Math.cos(ct)*P,ht=Math.sin(ct)*P,wt=N+G*($s(ut,k/26,.5,4)*.6+.55+.35*Math.abs(ut(k/9,3.1)));if(Z.push(it,-160,ht,it,wt,ht),k<W){let bt=k*2;et.push(bt,bt+2,bt+1,bt+1,bt+2,bt+3)}}let F=new ne;F.setAttribute("position",new Nt(Z,3)),F.setIndex(et),F.computeVertexNormals();let q=new Vt(F,new on({color:B,side:Re,fog:!0}));t.add(q)};y(3200,260,520,"#a3aeb3",9),y(2300,150,420,"#8e9a9f",8),y(1450,60,300,"#76837f",7);let b=new Vt(new wi(4500,32,16),new Sn({side:Ne,depthWrite:!1,fog:!1,uniforms:{top:{value:new St("#9db2c2")},mid:{value:new St("#d6dcdc")},bottom:{value:new St("#e7e3d9")},sunDir:{value:new A(-.55,.45,-.7).normalize()}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 mid; uniform vec3 bottom; uniform vec3 sunDir; varying vec3 vDir;
        void main(){ float h = vDir.y; vec3 c = mix(bottom, mid, smoothstep(-0.02, 0.12, h)); c = mix(c, top, smoothstep(0.1, 0.65, h));
        float s = max(dot(normalize(vDir), sunDir), 0.0); c += vec3(1.0,0.96,0.88) * pow(s, 24.0) * 0.18;
        gl_FragColor = vec4(c, 1.0); }`}));b.frustumCulled=!1,t.add(b);let z=On(256,128,(P,N,G)=>{let B=De(3);for(let V=0;V<24;V++){let j=N*(.2+B()*.6),lt=G*(.45+B()*.2),ut=18+B()*34,W=P.createRadialGradient(j,lt,0,j,lt,ut);W.addColorStop(0,"rgba(255,255,255,0.35)"),W.addColorStop(1,"rgba(255,255,255,0)"),P.fillStyle=W,P.fillRect(0,0,N,G)}}),R=[],D=De(19);for(let P=0;P<7;P++){let N=new qi(new Ei({map:z,transparent:!0,opacity:.55,depthWrite:!1,fog:!1})),G=-2.8+D()*2.6;N.position.set(Math.cos(G)*2600,380+D()*420,Math.sin(G)*2600),N.scale.set(1400+D()*900,500,1),t.add(N),R.push({s:N,a:G,sp:.002+D()*.003})}let O=[],Y=new ne;Y.setAttribute("position",new Nt([-.5,.1,0,0,0,.05,0,0,-.05,.5,.1,0,0,0,-.05,0,0,.05],3));let I=new on({color:"#4a4844",side:Re});for(let P=0;P<4;P++){let N=new Vt(Y,I);N.scale.setScalar(.9),t.add(N),O.push({b:N,r:26+P*9,h:22+P*4,sp:.07+P*.015,ph:P*1.7,c:new A(-70-P*10,0,-50-P*6)})}function Q(P,N){for(let G of R)G.a+=G.sp*P*.02,G.s.position.x=Math.cos(G.a)*2600,G.s.position.z=Math.sin(G.a)*2600;for(let G of O){let B=N*G.sp+G.ph;G.b.position.set(G.c.x+Math.cos(B)*G.r,G.h+Math.sin(B*.7)*3,G.c.z+Math.sin(B)*G.r),G.b.rotation.y=-B;let V=Math.sin(N*7+G.ph)>.6?1:.35;G.b.scale.y=.6+V*.6}}return{group:t,update:Q,groundH:u,env:{background:"#dfe2df",fogExp:{color:"#dde0dc",density:68e-5},hemi:{sky:"#d5dde2",ground:"#8e8b6f",intensity:1},sun:{color:"#fff0d8",intensity:2.6,dir:new A(-.5,.72,.48).normalize()},envIntensity:.28,exposure:1}}}var kc=class{constructor(t){this.tex=gf(64,0),this.pool=[];for(let e=0;e<48;e++){let n=new qi(new Ei({map:this.tex,color:"#f6f3ee",transparent:!0,opacity:0,depthWrite:!1}));n.visible=!1,t.add(n),this.pool.push({s:n,v:new A,life:0,max:1,size:.05})}this.i=0}emit(t,e=5,n=1,s){for(let r=0;r<e;r++){let o=this.pool[this.i++%this.pool.length];o.s.visible=!0,o.s.position.copy(t).add(new A((Math.random()-.5)*.04,(Math.random()-.3)*.04,(Math.random()-.5)*.04)),o.v.set((Math.random()-.5)*.18,.05+Math.random()*.12,Math.random()*.12+.02).multiplyScalar(n),s&&o.v.addScaledVector(s,.08*n),o.life=0,o.max=.9+Math.random()*.8,o.size=(.035+Math.random()*.05)*(.7+n*.3)}}update(t){for(let e of this.pool){if(!e.s.visible)continue;e.life+=t;let n=e.life/e.max;if(n>=1){e.s.visible=!1;continue}e.v.multiplyScalar(1-t*1.8),e.v.y+=t*.02,e.s.position.addScaledVector(e.v,t);let s=e.size*(1+n*2.2);e.s.scale.set(s,s,s),e.s.material.opacity=(1-n)*(1-n)*.55}}},os=class{constructor(t,{color:e="#8f8878",radius:n=.0055,flat:s=!1}={}){let r=s?new _e(.024,1,.003):new an(n,n,1,6,1,!0);r.translate(0,.5,0),this.mesh=new Vt(r,new ce({color:e,roughness:.85})),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh),this._d=new A}set(t,e){let n=this._d.subVectors(e,t),s=n.length();this.mesh.position.copy(t),this.mesh.quaternion.setFromUnitVectors(new A(0,1,0),n.normalize()),this.mesh.scale.set(1,Math.max(.001,s),1)}dispose(){this.mesh.parent?.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},Gc=class{constructor(t){this.group=new xe,t.add(this.group),this.geo=new Zr(.86,1,48),this.pool=[],this.used=0,this._z=new A(0,0,1),this._n=new A}begin(){this.used=0}add(t,{color:e="#ffffff",opacity:n=.6,scale:s=1}={}){let r=this.pool[this.used];r||(r=new Vt(this.geo,new on({transparent:!0,depthWrite:!1,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-4})),r.renderOrder=5,this.group.add(r),this.pool.push(r)),this.used++,r.visible=!0,r.material.color.set(e),r.material.opacity=n;let o=this._n.set(t.n.x,t.n.y,t.n.z).normalize();r.quaternion.setFromUnitVectors(this._z,o);let a=(t.size*.62+.045)*s;return r.scale.set(a,a,a),r.position.set(t.x,t.y,t.z).addScaledVector(o,.012),r}end(){for(let t=this.used;t<this.pool.length;t++)this.pool[t].visible=!1}};var Vc=class{constructor(){this.ctx=null,this.sound=!0,this.music=!0,this.env="gym",this.nextAmb=0,this.nextNote=0,this.nextChord=0,this.chordIdx=0}init(){if(this.ctx){this.ctx.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=.9,this.master.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.master),this.amb=e.createGain(),this.amb.connect(this.master),this.mus=e.createGain(),this.mus.gain.value=this.music?.32:0,this.mus.connect(this.master),this.verb=e.createConvolver(),this.verb.buffer=this.impulse(3.2,2.6),this.verbGain=e.createGain(),this.verbGain.gain.value=.5,this.verb.connect(this.verbGain),this.verbGain.connect(this.master),this.noise=this.noiseBuffer(2,"white"),this.brown=this.noiseBuffer(4,"brown"),this.setSound(this.sound),this.startAmbience()}noiseBuffer(t,e){let n=this.ctx,s=n.createBuffer(1,n.sampleRate*t,n.sampleRate),r=s.getChannelData(0),o=0;for(let a=0;a<r.length;a++){let c=Math.random()*2-1;e==="brown"?(o=(o+.02*c)/1.02,r[a]=o*3.5):r[a]=c}return s}impulse(t,e){let n=this.ctx,s=n.sampleRate*t,r=n.createBuffer(2,s,n.sampleRate);for(let o=0;o<2;o++){let a=r.getChannelData(o);for(let c=0;c<s;c++)a[c]=(Math.random()*2-1)*Math.pow(1-c/s,e)}return r}setSound(t){if(this.sound=t,!this.ctx)return;let e=this.ctx.currentTime;this.sfx.gain.setTargetAtTime(t?1:0,e,.05),this.amb.gain.setTargetAtTime(t?1:0,e,.3)}setMusic(t){this.music=t,this.ctx&&this.mus.gain.setTargetAtTime(t?.32:0,this.ctx.currentTime,.8)}setEnv(t){t===this.env&&this.ambNodes||(this.env=t,this.ctx&&this.startAmbience())}suspend(){this.ctx?.suspend?.()}resume(){this.ctx?.resume?.()}startAmbience(){let t=this.ctx;if(this.ambNodes){let s=this.ambNodes;s.g.gain.setTargetAtTime(0,t.currentTime,.5),setTimeout(()=>s.src.forEach(r=>{try{r.stop()}catch{}}),2500)}let e=t.createGain();e.gain.value=0,e.connect(this.amb);let n=[];if(this.env==="gym"){let s=t.createBufferSource();s.buffer=this.brown,s.loop=!0;let r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=380,s.connect(r),r.connect(e),s.start(),n.push(s),e.gain.setTargetAtTime(.09,t.currentTime,1.5)}else{let s=t.createBufferSource();s.buffer=this.noise,s.loop=!0;let r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=420,r.Q.value=.5;let o=t.createOscillator();o.frequency.value=.07;let a=t.createGain();a.gain.value=180,o.connect(a),a.connect(r.frequency);let c=t.createGain();c.gain.value=.05;let l=t.createOscillator();l.frequency.value=.045;let h=t.createGain();h.gain.value=.025,l.connect(h),h.connect(c.gain),s.connect(r),r.connect(c),c.connect(e),s.start(),o.start(),l.start(),n.push(s,o,l);let u=t.createBufferSource();u.buffer=this.brown,u.loop=!0;let d=t.createBiquadFilter();d.type="lowpass",d.frequency.value=900;let f=t.createGain();f.gain.value=.05,u.connect(d),d.connect(f),f.connect(e),u.start(),n.push(u),e.gain.setTargetAtTime(1,t.currentTime,1.5)}this.ambNodes={g:e,src:n}}update(t){if(!this.ctx||this.ctx.state!=="running")return;let e=this.ctx.currentTime;e>this.nextAmb&&(this.env==="gym"?(Math.random()<.6?this.thud(.02+Math.random()*.02,70):this.click(.008),this.nextAmb=e+6+Math.random()*12):(this.bird(),this.nextAmb=e+3+Math.random()*8)),this.music&&this.updateMusic(e)}updateMusic(t){let e=[[146.83,220,329.63,369.99],[123.47,185,293.66,440],[98,146.83,246.94,369.99],[110,164.81,277.18,329.63]];if(t>this.nextChord){let n=e[this.chordIdx++%e.length];for(let s of n)this.pad(s,t,15);this.nextChord=t+13}if(t>this.nextNote){let n=[293.66,329.63,369.99,440,493.88,587.33,659.25],s=n[Math.floor(Math.random()*n.length)];this.piano(s,t+.05,.045),Math.random()<.3&&this.piano(n[Math.floor(Math.random()*n.length)],t+.7,.03),this.nextNote=t+4+Math.random()*6}}pad(t,e,n){let s=this.ctx,r=s.createGain();r.gain.setValueAtTime(0,e),r.gain.linearRampToValueAtTime(.03,e+4.5),r.gain.setValueAtTime(.03,e+n-5),r.gain.linearRampToValueAtTime(0,e+n);let o=s.createBiquadFilter();o.type="lowpass",o.frequency.value=1100;for(let[c,l]of[["sine",0],["triangle",4]]){let h=s.createOscillator();h.type=c,h.frequency.value=t,h.detune.value=l,h.connect(o),h.start(e),h.stop(e+n+.1)}o.connect(r),r.connect(this.mus);let a=s.createGain();a.gain.value=.6,r.connect(a),a.connect(this.verb)}piano(t,e,n,s){let r=this.ctx,o=r.createGain();o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(n,e+.006),o.gain.exponentialRampToValueAtTime(1e-4,e+3.8);for(let[c,l]of[[1,1],[2,.28],[3,.08]]){let h=r.createOscillator();h.type="sine",h.frequency.value=t*c;let u=r.createGain();u.gain.value=l,h.connect(u),u.connect(o),h.start(e),h.stop(e+4)}o.connect(s||this.mus);let a=r.createGain();a.gain.value=.9,o.connect(a),a.connect(this.verb)}burst({dur:t=.1,vol:e=.1,type:n="bandpass",freq:s=1e3,q:r=1,attack:o=.004,freqEnd:a,dest:c,verb:l=.1,pan:h=0}){if(!this.ctx||!this.sound)return;let u=this.ctx,d=u.currentTime,f=u.createBufferSource();f.buffer=this.noise;let m=u.createBiquadFilter();m.type=n,m.frequency.value=s,m.Q.value=r,a&&m.frequency.exponentialRampToValueAtTime(a,d+t);let _=u.createGain();_.gain.setValueAtTime(0,d),_.gain.linearRampToValueAtTime(e,d+o),_.gain.exponentialRampToValueAtTime(1e-4,d+t);let p=_;if(u.createStereoPanner&&h){let g=u.createStereoPanner();g.pan.value=h,_.connect(g),p=g}if(f.connect(m),m.connect(_),p.connect(c||this.sfx),l){let g=u.createGain();g.gain.value=l,p.connect(g),g.connect(this.verb)}f.start(d,Math.random()*1.5),f.stop(d+t+.05)}tone({f0:t=120,f1:e=70,dur:n=.1,vol:s=.1,type:r="sine",dest:o,verb:a=0}){if(!this.ctx||!this.sound)return;let c=this.ctx,l=c.currentTime,h=c.createOscillator();h.type=r,h.frequency.setValueAtTime(t,l),h.frequency.exponentialRampToValueAtTime(e,l+n);let u=c.createGain();if(u.gain.setValueAtTime(0,l),u.gain.linearRampToValueAtTime(s,l+.005),u.gain.exponentialRampToValueAtTime(1e-4,l+n),h.connect(u),u.connect(o||this.sfx),a){let d=c.createGain();d.gain.value=a,u.connect(d),d.connect(this.verb)}h.start(l),h.stop(l+n+.05)}thud(t,e){this.tone({f0:e,f1:e*.55,dur:.35,vol:t,dest:this.amb,verb:.5})}click(t){this.burst({dur:.05,vol:t,freq:2400,q:3,dest:this.amb,verb:.6,pan:Math.random()-.5})}bird(){if(!this.ctx||!this.sound)return;let t=this.ctx,e=2+Math.floor(Math.random()*3),n=2600+Math.random()*1400,s=Math.random()*1.6-.8;for(let r=0;r<e;r++){let o=t.currentTime+r*(.13+Math.random()*.06),a=t.createOscillator();a.frequency.setValueAtTime(n,o),a.frequency.linearRampToValueAtTime(n*(1.15+Math.random()*.2),o+.05),a.frequency.linearRampToValueAtTime(n*.95,o+.1);let c=t.createGain();c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(.012,o+.01),c.gain.exponentialRampToValueAtTime(1e-4,o+.11);let l=c;if(t.createStereoPanner){let u=t.createStereoPanner();u.pan.value=s,c.connect(u),l=u}a.connect(c),l.connect(this.amb);let h=t.createGain();h.gain.value=.4,l.connect(h),h.connect(this.verb),a.start(o),a.stop(o+.13)}}handPlace(t=.5){this.tone({f0:130,f1:70,dur:.09,vol:.09}),this.burst({dur:.08,vol:.12+t*.04,freq:900+t*400,q:1.1,verb:.08})}footPlace(){this.burst({dur:.13,vol:.12,freq:520,q:1.8,freqEnd:380,verb:.05}),this.tone({f0:1350,f1:1150,dur:.05,vol:.006,type:"triangle"})}lift(){this.burst({dur:.2,vol:.035,type:"bandpass",freq:2800,q:.7,attack:.05,freqEnd:1800,verb:0})}chalk(){for(let t=0;t<3;t++)setTimeout(()=>this.burst({dur:.14,vol:.055,freq:2600,q:.8,attack:.03,verb:.05}),t*120)}breath(t=!0,e=.03){this.burst({dur:t?1.1:.85,vol:e,freq:t?950:700,freqEnd:t?600:1e3,q:.6,attack:t?.15:.3,verb:.05})}slip(){this.burst({dur:.25,vol:.12,freq:700,q:.8,freqEnd:300}),setTimeout(()=>{this.tone({f0:90,f1:60,dur:.3,vol:.12}),this.tone({f0:95,f1:80,dur:.4,vol:.02,type:"sawtooth"})},260),setTimeout(()=>this.breath(!0,.05),700)}reject(){this.burst({dur:.18,vol:.03,freq:1800,q:.7,attack:.04})}top(){if(this.breath(!0,.05),!this.ctx)return;let t=this.ctx.currentTime+.4;if(this.sound)for(let[e,n]of[[587.33,.04],[880,.025],[1174.66,.012]])this.piano(e,t,n,this.sfx)}ui(){this.tone({f0:1250,f1:1200,dur:.035,vol:.012})}};var $t=i=>document.getElementById(i),L1="http://www.w3.org/2000/svg",Bn=(i,t={},e)=>{let n=document.createElementNS(L1,i);for(let s in t)n.setAttribute(s,t[s]);return e&&e.appendChild(n),n},Wc=class{constructor(t){this.h=t,this.screens=["title","menu","pause","done"],this.toastTimer=0,this.lastTimer="",this.lastGrip=-1,this.buildFigure(),this.buildRouteLine(),$t("beginBtn").addEventListener("click",()=>t.begin()),$t("pauseBtn").addEventListener("click",()=>t.pause()),$t("resumeBtn").addEventListener("click",()=>t.resume()),$t("restartBtn").addEventListener("click",()=>t.restart()),$t("routesBtn").addEventListener("click",()=>t.routes()),$t("nextBtn").addEventListener("click",()=>t.next()),$t("againBtn").addEventListener("click",()=>t.restart()),$t("doneRoutesBtn").addEventListener("click",()=>t.routes()),$t("chalkBtn").addEventListener("click",()=>t.chalk());for(let n of document.querySelectorAll("#lookSeg button"))n.addEventListener("click",()=>t.look(n.dataset.look));let e=[["optSound","optSound2","sound"],["optMusic","optMusic2","music"],["optHints","optHints2","hints"]];for(let[n,s,r]of e)for(let o of[n,s])$t(o).addEventListener("change",a=>{$t(n).checked=$t(s).checked=a.target.checked,t.setting(r,a.target.checked)})}setSettings(t){$t("optSound").checked=$t("optSound2").checked=t.sound,$t("optMusic").checked=$t("optMusic2").checked=t.music,$t("optHints").checked=$t("optHints2").checked=t.hints;for(let e of document.querySelectorAll("#lookSeg button")){let n=e.dataset.look===t.look;e.classList.toggle("on",n),e.setAttribute("aria-checked",n)}}show(t){for(let e of this.screens)$t(e).classList.toggle("hidden",e!==t)}hud(t){$t("hud").classList.toggle("hidden",!t)}loaded(){$t("loading").classList.add("gone")}fatal(t){let e=$t("loading");e.classList.add("error"),e.innerHTML=`<span>${t}</span>`}buildRouteList(t){let e=$t("routeList");e.innerHTML="";for(let n of df){let s=document.createElement("div");s.className="loc",s.innerHTML=`<h3>${n.name}</h3><span>${n.sub}</span>`,e.appendChild(s);for(let r of jn.filter(o=>o.loc===n.id)){let o=document.createElement("button");o.className="route";let a=r.loc==="crag"?"#b8ab93":mi[r.color],c=t[r.id];o.innerHTML=`<i class="dot" style="background:${a}"></i><span class="id">${r.id}</span><span>${r.name}</span><span class="grade">${r.grade}</span><span class="best ${c?"done":""}">${c?vo(c):""}</span>`,o.addEventListener("click",()=>this.h.pick(r.id)),e.appendChild(o)}}}setRoute(t){$t("hudRoute").textContent=`Route ${t.id}`,this.lastTimer=""}buildFigure(){let t=$t("figBody");this.fig={spine:Bn("line",{},t),shoulders:Bn("line",{},t),hips:Bn("line",{},t),head:Bn("circle",{r:5.5,class:"head"},t),limbs:{}};for(let e of["LH","RH","LF","RF"]){let n=Bn("line",{},t),s=Bn("circle",{r:3.6,class:"dot"},t),r=Bn("circle",{r:13,class:"end"},t);r.style.cursor="pointer",r.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation(),this.h.selectLimb(e)}),this.fig.limbs[e]={line:n,dot:s,end:r}}this.gripLen=2*Math.PI*55,$t("gripRing").setAttribute("stroke-dasharray",`${this.gripLen} ${this.gripLen}`)}updateFigure(t){let r=v=>60+(v-t.pelvis.x)*37,o=v=>72-(v-t.pelvis.y)*37,a=Math.cos(t.th),c=Math.sin(t.th),l={x:t.pelvis.x-c*t.dims.ps,y:t.pelvis.y+a*t.dims.ps},h=v=>({x:l.x+a*v*t.dims.sh,y:l.y+c*v*t.dims.sh}),u=v=>({x:t.pelvis.x+a*v*t.dims.hh,y:t.pelvis.y+c*v*t.dims.hh-.05}),d=this.fig,f=(v,T)=>{for(let w in T)v.setAttribute(w,T[w].toFixed?T[w].toFixed(1):T[w])},m=h(-1),_=h(1),p=u(-1),g=u(1);f(d.spine,{x1:r(t.pelvis.x),y1:o(t.pelvis.y),x2:r(l.x),y2:o(l.y)}),f(d.shoulders,{x1:r(m.x),y1:o(m.y),x2:r(_.x),y2:o(_.y)}),f(d.hips,{x1:r(p.x),y1:o(p.y),x2:r(g.x),y2:o(g.y)}),f(d.head,{cx:r(l.x-c*.2),cy:o(l.y+a*.2)});let x={LH:m,RH:_,LF:p,RF:g};for(let v in d.limbs){let T=t.ends[v],w=x[v],y=d.limbs[v],b=r(T.x),z=o(T.y),R=b-60,D=z-60,O=Math.hypot(R,D);O>50&&(b=60+R/O*50,z=60+D/O*50),f(y.line,{x1:r(w.x),y1:o(w.y),x2:b,y2:z}),f(y.dot,{cx:b,cy:z}),f(y.end,{cx:b,cy:z});let Y=t.selected===v;y.dot.setAttribute("class","dot"+(Y?" sel":T.attached?"":" free")),y.end.setAttribute("class","end"+(Y?" sel":""))}let M=Math.round(t.grip*200)/200;if(M!==this.lastGrip){this.lastGrip=M;let v=$t("gripRing");v.setAttribute("stroke-dashoffset",(this.gripLen*(1-M)).toFixed(1)),v.classList.toggle("low",M<.3)}}buildRouteLine(){let t=$t("routeLine");Bn("line",{x1:12,y1:26,x2:12,y2:288},t),this.nodes=[];for(let e=0;e<=5;e++){let n=288-e/5*262;this.nodes.push({c:Bn("circle",{cx:12,cy:n,r:e===0?4.5:3.6},t),f:e/5})}Bn("path",{d:"M12 24 V6 L21 9.5 L12 13",class:"flag"},t),this.me=Bn("circle",{cx:12,cy:288,r:5,class:"me"},t)}updateProgress(t,e){$t("hudProg").style.width=`${(t*100).toFixed(1)}%`,this.me.setAttribute("cy",(288-t*262).toFixed(1));for(let s of this.nodes)s.c.classList.toggle("on",t>=s.f-.001);let n=vo(e);n!==this.lastTimer&&($t("hudTimer").textContent=n,this.lastTimer=n)}chalkState(t,e){let n=$t("chalkBtn");n.classList.toggle("nudge",t),n.classList.toggle("dim",e)}toast(t,e=2600){let n=$t("toast");n.textContent=t,n.classList.add("show"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>n.classList.remove("show"),e)}clearToast(){clearTimeout(this.toastTimer),$t("toast").classList.remove("show")}showDone({def:t,time:e,moves:n,slips:s,best:r}){$t("doneRoute").textContent=`Route ${t.id} \xB7 ${t.name}`,$t("doneTime").textContent=vo(e),$t("doneMoves").textContent=n,$t("doneSlips").textContent=s,$t("doneBest").textContent=r?vo(r):"\u2014",this.show("done")}};var Lf="stillpoint.v1",ue={data:{best:{},look:"a",sound:!0,music:!0,hints:!0,tut:0,last:"1-1"},load(){try{Object.assign(this.data,JSON.parse(localStorage.getItem(Lf)||"{}"))}catch{}},save(){try{localStorage.setItem(Lf,JSON.stringify(this.data))}catch{}}};ue.load();var Jc=new URLSearchParams(location.search);Jc.get("look")&&(ue.data.look=Jc.get("look")==="b"?"b":"a");var gi=document.getElementById("scene"),$c=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<560,se=new Wc({begin:()=>{he.init(),Ff(),he.ui(),Nf()},pick:i=>{he.init(),he.ui(),Ui(i)},pause:()=>Kc(),resume:()=>Wf(),restart:()=>{he.ui(),Ui(X.def.id)},routes:()=>{he.ui(),Nf()},next:()=>{he.ui(),Ui(ff(X.def.id).id)},chalk:()=>Xf(),look:i=>{ue.data.look=i,ue.save(),se.setSettings(ue.data),he.ui(),X.def&&Ui(X.def.id,{preview:!1,keepState:!0})},setting:(i,t)=>{ue.data[i]=t,ue.save(),Ff()},selectLimb:i=>{X.state==="climb"&&(Hn(X.selected===i?null:i),he.ui())}});se.setSettings(ue.data);var cn;try{cn=new Lc({canvas:gi,antialias:!0,powerPreference:"high-performance"})}catch(i){throw se.fatal("Stillpoint needs WebGL, which isn\u2019t available in this browser."),i}var Df=Math.min(window.devicePixelRatio||1,2),Ao=$c?Math.min(Df,1.75):Df;cn.setPixelRatio(Ao);cn.setSize(innerWidth,innerHeight,!1);cn.outputColorSpace=Ye;cn.toneMapping=ro;cn.toneMappingExposure=1;cn.shadowMap.enabled=!0;cn.shadowMap.type=Ji;var xn=new Xi,gn=new Qe(48,innerWidth/innerHeight,.05,9e3);{let i=new Ys(cn);xn.environment=i.fromScene(new Nc,.04).texture,i.dispose()}var qc=new jr("#ffffff","#888888",1);xn.add(qc);var An=new io("#ffffff",2);An.castShadow=!0;An.shadow.mapSize.set($c?1024:2048,$c?1024:2048);An.shadow.bias=-3e-4;An.shadow.normalBias=.025;An.shadow.radius=3;var Ni=An.shadow.camera;Ni.near=1;Ni.far=60;xn.add(An,An.target);var Gf=new A(0,1,0),he=new Vc;function Ff(){he.setSound(ue.data.sound),he.setMusic(ue.data.music)}he.sound=ue.data.sound;he.music=ue.data.music;var Yc={gym:hf(7),crag:uf(31)},Ro={},Wh=new xe;xn.add(Wh);var Zc=new kc(Wh),wo=new Gc(Wh);function D1(i){if(Ro[i])return Ro[i];let t=Yc[i],e=i==="gym"?If(t):Pf(t);if(e.loc=i,e.camOff=i==="gym"?.75:2.1,i==="gym"){e.group.add(nr(Di.decor.gym,{colorOf:r=>mi[r.color],chalk:.45,seed:5}));for(let r of jn.filter(o=>o.loc==="gym")){let o=Di.routes[r.id];e.group.add(nr(o.holds,{colorOf:()=>mi[r.color],chalk:.65,seed:r.seed})),e.group.add(Bh(o.holds,mi[r.color]));let a=o.holds[o.top];e.group.add(Hh(a.x,t.top-.3,t.z(a.x,t.top-.3)))}let n=Di.npc;e.group.add(nr(n.holds,{colorOf:()=>mi.moss,chalk:.6,seed:77})),e.group.add(Bh(n.holds,mi.moss));let s=n.holds[n.top];e.group.add(Hh(s.x,t.top-.3,t.z(s.x,t.top-.3))),e.people=N1(e,t)}else{e.group.add(nr(Di.decor.crag,{colorOf:()=>"#928c83",rock:!0,chalk:0,seed:6}));for(let n of jn.filter(s=>s.loc==="crag")){let s=Di.routes[n.id];e.group.add(nr(s.holds,{colorOf:()=>"#a6987f",rock:!0,chalk:.55,seed:n.seed}));let r=s.holds[s.top],o=r.x+.12,a=r.y+.75,c=Yc.crag.normal(o,a);for(let l of[-.12,.12]){let h=new Vt(new qn(.03,.007,6,14),new ce({color:"#8d8f91",roughness:.5,metalness:.4}));h.position.set(o+l,a,Yc.crag.z(o+l,a)+.02),h.lookAt(h.position.clone().add(new A(c.x,c.y,c.z))),e.group.add(h)}}}return e.group.visible=!1,xn.add(e.group),Ro[i]=e,e}function F1(i){let t=D1(i);for(let n in Ro)Ro[n].group.visible=n===i;let e=t.env;return xn.background=new St(e.background),xn.fog=e.fog?new Ar(e.fog.color,e.fog.near,e.fog.far):new wr(e.fogExp.color,e.fogExp.density),qc.color.set(e.hemi.sky),qc.groundColor.set(e.hemi.ground),qc.intensity=e.hemi.intensity,An.color.set(e.sun.color),An.intensity=e.sun.intensity,Gf.copy(e.sun.dir),xn.environmentIntensity=e.envIntensity,cn.toneMappingExposure=e.exposure,he.setEnv(i),X.E=t,t}function N1(i,t){let e=Di.npc,n=new er("c");i.group.add(n.group);let s=new bo({wall:t,holds:e.holds,dims:Ih(Eo.c.scale),model:n,start:e.start,topId:e.top,npc:!0}),r=new os(i.group,{color:"#6f7d86",flat:!0}),o=e.holds[e.top],a=new A(o.x,t.top-.52,t.z(o.x,t.top-.3)+.13),c={i:0,dir:1,wait:2.5,prev:[]},l=new er("d");i.group.add(l.group);let h={pelvis:new A(-8.9,.12,4.3),pelvisUp:new A(0,.96,-.28),chestUp:new A(0,.8,-.6),back:new A(0,.3,1),twist:0,breath:0,look:new A(-8.9,.1,3.2),hands:[-1,1].map(d=>({p:new A(-8.9+d*.11,.2,3.55),n:new A(0,1,0),attached:!1})),feet:[-1,1].map(d=>({toe:new A(-8.9+d*.13,.2,3.38),ankle:new A(-8.9+d*.12,.07,3.5),n:new A(0,0,1),attached:!0})),kneePole:new A(.25,1,.1),elbowPole:new A(.7,-.6,.2)},u=0;return{update(d){if(u+=d,s.update(d),n.update(s.pose,d),n.tieIn(r._tmp||(r._tmp=new A)),r.set(r._tmp,a),!s.isBusy()&&(c.wait-=d,c.wait<=0))if(c.dir>0)if(c.i<e.beta.length){let[m,_]=e.beta[c.i];c.prev[c.i]=s.assign[m],s.forceMove(m,_),c.i++,c.wait=.7+Math.random()*1.6}else c.dir=-1,c.wait=7;else if(c.i>0){c.i--;let[m]=e.beta[c.i];s.forceMove(m,c.prev[c.i]),c.wait=.6+Math.random()*1.2}else c.dir=1,c.wait=9;let f=Math.sin(u*.35)*.5+.5;h.chestUp.set(0,.85-f*.3,-.5-f*.45).normalize();for(let[m,_]of[[0,-1],[1,1]])h.hands[m].p.set(-8.9+_*.12,.24+(1-f)*.12,3.75-f*.3);h.breath+=d*1.3,l.update(h,d)}}}var X={state:"boot",def:null,data:null,wall:null,E:null,C:null,model:null,modelLook:null,timer:0,selected:null,hover:null,previewT:0,doneT:0,strand:null,strand2:null,ticks:null,tutStep:0},ie={pos:new A(0,2.5,9),look:new A(0,2,0),zoom:1,off:new Tt,offHold:0,t:0};function U1(i){return X.model&&X.modelLook===i||(X.model&&X.model.group.parent?.remove(X.model.group),X.model=new er(i),X.modelLook=i,xn.add(X.model.group)),X.model}function Ui(i,{preview:t=!0,keepState:e=!1}={}){let n=zh(i)||jn[0],s=Di.routes[n.id],r=F1(n.loc),o=Yc[n.loc];X.def=n,X.data=s,X.wall=o;let a=ue.data.look,c=U1(a);X.C=new bo({wall:o,holds:s.holds,dims:Ih(Eo[a].scale),model:c,start:s.start,topId:s.top,pump:n.pump||1,on:O1}),c.update(X.C.pose,.016),X.strand?.dispose(),X.strand2?.dispose();let l=s.holds[s.top];if(n.loc==="gym")X.anchor=new A(l.x,o.top-.52,o.z(l.x,o.top-.3)+.13),X.strand=new os(xn,{color:"#6f7d86",flat:!0}),X.strand2=null;else{let h=l.x+.12,u=l.y+.75;X.anchor=new A(h,u-.03,o.z(h,u)+.05),X.strand=new os(xn,{color:"#93876f",radius:.0055}),X.strand2=new os(xn,{color:"#93876f",radius:.0055}),X.strand2.set(X.anchor.clone().add(new A(.05,0,.02)),new A(h+.55,.05,o.z(h+.55,.3)+.55))}X.ticks&&(X.ticks.parent?.remove(X.ticks),X.ticks=null),n.loc==="crag"&&(X.ticks=Cf(s.holds),r.group.add(X.ticks)),X.timer=0,X._ai=0,X.selected=null,X.hover=null,X.matchHinted=!1,ie.off.set(0,0),ie.zoom=1,se.setRoute(n),se.clearToast(),ue.data.last=n.id,ue.save(),!(e&&(X.state==="menu"||X.state==="title"))&&(se.show(null),se.hud(!0),t?(X.state="preview",X.previewT=0,se.toast(`${n.name} \xB7 ${n.grade}`,3200)):Vf())}function Vf(){X.state="climb",se.hud(!0),ue.data.tut<1&&(se.toast("Tap a hold to reach for it.",4200),ue.data.tut=1,ue.save())}function Nf(){X.state="menu",se.buildRouteList(ue.data.best),se.hud(!1),se.show("menu")}function Kc(){X.state!=="climb"&&X.state!=="preview"||(X.prevState=X.state,X.state="paused",se.setSettings(ue.data),se.show("pause"))}function Wf(){X.state==="paused"&&(X.state=X.prevState||"climb",se.show(null),he.ui())}function Hn(i){X.selected=i}function Xf(){X.state==="climb"&&X.C.chalk(X.selected&&we(X.selected)?X.selected:null)&&Hn(null)}function O1(i,t){let e=X.C;switch(i){case"lift":he.lift();break;case"place":{let n={jug:1,top:1,edge:.6,pinch:.5,sloper:.3,pocket:.5,crimp:.2,foot:.1}[t.type]??.5;we(t.limb)?(he.handPlace(n),Zc.emit(t.pos,3,.5)):he.footPlace(),e.moves%4===3&&Math.random()<.6&&setTimeout(()=>he.breath(!0,.022),300),B1(e.moves),!X.matchHinted&&e.topId!=null&&e.assign.LH===e.topId!=(e.assign.RH===e.topId)&&(X.matchHinted=!0,se.toast("Match both hands on the top hold.",3200));break}case"reject":{he.reject();let n={reach:"Out of reach from here.",high:"Feet stay below your hands.",occupied:"That hold is taken.",cross:"Too crossed up.",nohand:"Keep one hand on."}[t.reason];n&&se.toast(n,1800);break}case"chalkDip":he.chalk(),Zc.emit(t.pos,6,.8);break;case"chalkDone":Zc.emit(t.pos,3,.4);break;case"slip":he.slip(),se.toast("The rope catches you. Breathe.",3200),Hn(null);break;case"top":H1();break}}function B1(i){let t=ue.data;t.tut===1&&i>=3?(se.toast("To choose a limb yourself, tap a hand or foot first \u2014 or the little figure.",5200),t.tut=2,ue.save()):t.tut===2&&i>=8?(se.toast("The ring is your grip. Big holds and good feet let it recover.",5200),t.tut=3,ue.save()):t.tut===3&&i>=13&&(se.toast("Chalk up when it runs low. Drag to look around.",5200),t.tut=4,ue.save())}function H1(){X.state="topped",X.doneT=0,he.top();let i=ue.data.best[X.def.id],t=X.timer;(!i||t<i)&&(ue.data.best[X.def.id]=Math.round(t*10)/10),ue.save(),X.result={def:X.def,time:t,moves:X.C.moves,slips:X.C.slips,best:ue.data.best[X.def.id]},Hn(null)}var wn=new Map,kn=null,Xc=new A;function qf(i,t,e){return Xc.set(i,t,e).project(gn),{x:(Xc.x*.5+.5)*innerWidth,y:(-Xc.y*.5+.5)*innerHeight,front:Xc.z<1}}function Yf(i,t,e=34){if(!X.data)return null;let n=null,s=1/0,r=X.data.holds,o=Zf();for(let a=0;a<r.length;a++){let c=r[a],l=qf(c.x+c.n.x*.04,c.y,c.z+c.n.z*.04);if(!l.front)continue;let h=Math.hypot(l.x-i,l.y-t),u=Math.max(e,c.size*.6/o);h<u&&h<s&&(s=h,n=a)}return n}function Zf(){return 2*ie.pos.distanceTo(ie.look)*Math.tan(mo.degToRad(gn.fov/2))/innerHeight}function k1(i,t){if(he.init(),X.state==="preview"){X.previewT=99;return}if(X.state!=="climb")return;let e=X.C,n=Yf(i,t);if(n==null){X.selected&&Hn(null);return}let s=Be.filter(u=>e.assign[u]===n);if(X.selected&&s.includes(X.selected)){Hn(null);return}if(!X.selected&&n===e.topId&&s.length===1&&we(s[0])){let u=s[0]==="LH"?"RH":"LH",d=e.requestMove(u,n);if(d.ok||d.queued)return}if(!X.selected&&s.length===1){Hn(s[0]),he.ui();return}if(!X.selected&&s.length===2){Hn(s[1]),he.ui();return}if(X.selected){let u=e.requestMove(X.selected,n);u.ok?Hn(null):u.reason==="occupied"&&s.length&&Hn(s[0]);return}let r=e.chooseLimb(n);if(r){e.requestMove(r.limb,n,r.r);return}let o=X.data.holds[n],l=(o.y>e.target.y+.1?["LH","RH"]:["LF","RF"]).sort((u,d)=>e.eff[u].p.distanceTo(new A(o.x,o.y,o.z))-e.eff[d].p.distanceTo(new A(o.x,o.y,o.z)))[0],h=e.check(l,n);e.reject(l,n,h.reason==="occupied"||h.reason==="cross"||h.reason==="high"?h.reason:"reach")}gi.addEventListener("pointerdown",i=>{if(gi.setPointerCapture?.(i.pointerId),wn.set(i.pointerId,{x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,t0:performance.now()}),wn.size===2){let[t,e]=[...wn.values()];kn={kind:"pinch",d0:Math.hypot(t.x-e.x,t.y-e.y),z0:ie.zoom}}else wn.size===1&&(kn={kind:"tap"})});gi.addEventListener("pointermove",i=>{let t=wn.get(i.pointerId);if(!t){i.pointerType==="mouse"&&X.state==="climb"&&(X.hover=Yf(i.clientX,i.clientY,26));return}let e=i.clientX-t.x,n=i.clientY-t.y;if(t.x=i.clientX,t.y=i.clientY,kn?.kind==="pinch"&&wn.size>=2){let[s,r]=[...wn.values()],o=Math.hypot(s.x-r.x,s.y-r.y);ie.zoom=le(kn.z0*(kn.d0/Math.max(10,o)),.6,1.7);return}if(kn?.kind==="tap"&&Math.hypot(t.x-t.x0,t.y-t.y0)>10&&(kn.kind="drag"),kn?.kind==="drag"&&(X.state==="climb"||X.state==="topped"||X.state==="paused")){let s=Zf();ie.off.x-=e*s,ie.off.y+=n*s,ie.offHold=1.6}});var G1=i=>{let t=wn.get(i.pointerId);wn.delete(i.pointerId),t&&(kn?.kind==="tap"&&wn.size===0&&performance.now()-t.t0<650&&k1(i.clientX,i.clientY),wn.size===0&&(kn=null))};gi.addEventListener("pointerup",G1);gi.addEventListener("pointercancel",i=>{wn.delete(i.pointerId),kn=null});gi.addEventListener("pointerleave",()=>{X.hover=null});gi.addEventListener("wheel",i=>{i.preventDefault(),ie.zoom=le(ie.zoom*Math.exp(i.deltaY*.0012),.6,1.7)},{passive:!1});gi.addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("gesturestart",i=>i.preventDefault());window.addEventListener("keydown",i=>{if(i.repeat)return;let t=i.key.toLowerCase();if(X.state==="climb"){let e={q:"LH",e:"RH",a:"LF",d:"RF",1:"LH",2:"RH",3:"LF",4:"RF"};e[t]&&(Hn(X.selected===e[t]?null:e[t]),he.ui()),(t===" "||t==="c")&&(i.preventDefault(),Xf()),(t==="escape"||t==="p")&&Kc(),t==="r"&&Ui(X.def.id)}else X.state==="paused"&&(t==="escape"||t==="p")?Wf():X.state==="preview"&&(t===" "||t==="enter")?X.previewT=99:X.state==="preview"&&(t==="escape"||t==="p")&&Kc()});document.addEventListener("visibilitychange",()=>{document.hidden?(he.suspend(),X.state==="climb"&&Kc()):he.resume()});window.addEventListener("resize",V1);function V1(){cn.setSize(innerWidth,innerHeight,!1),gn.aspect=innerWidth/innerHeight,gn.updateProjectionMatrix()}var HS=new A,Uf=new A,Of=new A;function Jf(){let i=2*Math.tan(mo.degToRad(gn.fov/2));return Math.max(3.5/i,2.7/(i*gn.aspect))}function W1(i){ie.t+=i;let t=X.C,e=X.wall;if(!t)return;let n=X.E,s,r,o=Jf()*ie.zoom,a=n.camOff,c=.35,l=.9,h=.55,u=X.data.holds[X.data.start.LH].y-.4,d=X.data.holds[X.data.top].y;switch(ie.offHold>0?ie.offHold-=i:ie.off.multiplyScalar(1-$n(i,1.1)),X.state){case"preview":{let _=es(le(X.previewT/4.2,0,1));s=X.def.x+(t.body.x-X.def.x)*_,r=d-.6+(t.body.y+(gn.aspect<.8?.95:.5)-(d-.6))*_,o*=1.3-.3*_,l=.35,h=.3;break}case"topped":case"done":{let _=es(le(X.doneT/3.5,0,1));s=t.body.x,r=t.body.y+.3+((u+d)/2+.6-(t.body.y+.3))*_,o*=1+1.15*_,a*=1+.8*_,l=1.6,h=1.3;break}case"title":case"menu":{let _=gn.aspect>1.1;s=t.body.x+(_?-1.5:0)+Math.sin(ie.t*.05)*.4,r=_?2.4:1.3,o*=1.55,a=n.camOff+Math.sin(ie.t*.04)*1.8,c=.6,l=1.4,h=1.2;break}default:s=t.body.x,r=t.body.y+(gn.aspect<.8?.95:.5)}(X.state==="climb"||X.state==="topped"||X.state==="paused")&&(ie.off.y=le(ie.off.y,u-1-r,d+1.2-r),ie.off.x=le(ie.off.x,-2.2,2.2),s+=ie.off.x,r+=ie.off.y);let f=e.z(le(s,e.bounds.x0,e.bounds.x1),le(r,.1,e.top-.1));Of.set(s,r,f+.15),Uf.set(s+a*(o/5),r+c,f+o),X.state!=="paused"&&(ie.pos.lerp(Uf,$n(i,l)),ie.look.lerp(Of,$n(i,h))),gn.position.copy(ie.pos),gn.lookAt(ie.look),An.target.position.copy(ie.look),An.position.copy(ie.look).addScaledVector(Gf,25);let m=X.state==="title"||X.state==="menu"||X.state==="done"||X.state==="topped"?8:5.5;Ni.right!==m&&(Ni.left=-m,Ni.right=m,Ni.top=m,Ni.bottom=-m,Ni.updateProjectionMatrix())}var kh=new so,Gh=16,Bf=0,Vh=0,Hf=!0,kf=new A;function $f(){requestAnimationFrame($f),kh.update();let i=kh.getDelta(),t=Math.min(i,1/20),e=X.C,n=X.state!=="paused";if(n&&e&&(X.state==="climb"&&(X.timer+=t),X.state==="preview"&&(X.previewT+=t,X.previewT>4.6&&Vf()),(X.state==="topped"||X.state==="done")&&(X.doneT+=t,X.state==="topped"&&X.doneT>2.4&&(X.state="done",se.hud(!1),se.showDone(X.result))),e.update(t),X.model.update(e.pose,t),X.model.tieIn(kf),X.strand?.set(kf,X.anchor)),n&&X.E&&(X.E.update(t,kh.getElapsed()),X.E.people?.update(t)),Zc.update(t),he.update(t),W1(t),wo.begin(),e&&X.state==="climb"){if(ue.data.hints){let s=e.reachStep($c?2.5:4,X.selected);if(s&&!e.isBusy())for(let[r]of s.map)wo.add(X.data.holds[r],{opacity:X.selected?.75:.5})}X.selected&&e.assign[X.selected]!=null&&wo.add(X.data.holds[e.assign[X.selected]],{color:"#d6a43e",opacity:.95,scale:1.15}),X.hover!=null&&wo.add(X.data.holds[X.hover],{opacity:.95,scale:1.05})}if(wo.end(),e&&(X.state==="climb"||X.state==="preview"||X.state==="topped"||X.state==="paused")){let s=e.body,r={};for(let o of Be)r[o]={x:e.eff[o].p.x,y:e.eff[o].p.y,attached:e.eff[o].attached};se.updateFigure({pelvis:{x:s.x,y:s.y},th:s.th,ends:r,selected:X.selected,grip:e.grip,dims:e.dims}),se.updateProgress(e.progress(),X.timer),se.chalkState(e.grip<.45&&!e.isBusy(),e.isBusy()||e.mode!=="climb"),X.state==="climb"&&e.grip<.5&&e.gripRateNow<-.01&&!X.lowWarned&&(X.lowWarned=!0,se.toast("Grip is fading. Find a bigger hold, get your feet on, or chalk up.",3800)),e.grip>.8&&(X.lowWarned=!1)}cn.render(xn,gn),Hf&&(Hf=!1,se.loaded()),Bf++,Gh+=(i*1e3-Gh)*.05,Vh+=i,Vh>2.5&&Bf>90&&(Vh=0,Gh>26&&Ao>1&&(Ao=Math.max(1,Ao-.25),cn.setPixelRatio(Ao),cn.setSize(innerWidth,innerHeight,!1)))}function X1(){let i=Jc.get("route");i&&zh(i)?(X.state="boot",Ui(i,{preview:Jc.get("skip")!=="1"})):(X.state="title",Ui(ue.data.last||"1-1",{keepState:!0}),se.show("title"),se.hud(!1));let t=X.C;ie.pos.set(t.body.x+2,3,X.wall.z(t.body.x,2)+Jf()*1.6),ie.look.set(t.body.x,2.4,0),$f()}window.stillpoint={get state(){return X.state},get C(){return X.C},G:X,loadRoute:Ui,camera:gn,toScreen:qf,camState:ie,renderer:cn,autoStep(){let i=X.C;if(X.state!=="climb"||i.isBusy())return null;let t=X._ai||0;if(t>=X.data.beta.length)return null;let[e,n]=X.data.beta[t],s=i.requestMove(e,n);return s.ok&&(X._ai=t+1),{i:t,l:e,h:n,ok:s.ok,reason:s.reason}}};try{X1()}catch(i){console.error(i),se.fatal("Something went wrong starting Stillpoint.")}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
